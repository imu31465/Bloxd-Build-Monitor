export const id = 149;
export const ids = [92, 149];
export const modules = {
  42757: (II, JI, iI) => {
    iI.d(JI, {
      d: () => HI,
      g: () => yI,
      j: () => KI,
      l: () => XI,
      o: () => ZI
    });
    var pI = iI(66),
      rI = iI(88),
      mI = iI(4122),
      EI = iI(42328),
      gI = iI(12401),
      wI = iI(2679),
      MI = iI(5064),
      uI = iI(1746),
      xI = iI(12),
      kI = iI(453),
      eI = iI(1441),
      PI = iI(2002),
      DI = iI(12410),
      LI = (iI(42311), iI(1453));
    const XI = Object.entries(mI.g),
      HI = 3e4;

    function qI() {
      return null === wI.gameBridge.untilState("players") ? wI.gameBridge.latest("players") : null
    }

    function hI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI();
      if ("all" === II || wI.gameBridge.latest("connectedGame").replay) return XI.map((II => {
        let [JI] = II;
        return JI
      }));
      if (null === JI) return [];
      const iI = new Set;
      for (const mI of JI.ids) {
        var pI, rI;
        iI.add(null === (pI = JI.byId[mI]) || void 0 === pI || null === (rI = pI.cosmetics) || void 0 === rI ? void 0 : rI.profileEffect)
      }
      return XI.flatMap((II => {
        let [JI] = II;
        return iI.has(JI) ? [JI] : []
      }))
    }

    function ZI(II) {
      var JI;
      const iI = qI(),
        pI = hI(II, iI).filter((II => !(0, MI.k)((0, MI.c)(II)))),
        rI = null === iI ? void 0 : function(II) {
          var JI, iI, pI;
          return null === II.localId ? void 0 : null !== (JI = null === (iI = II.byId[II.localId]) || void 0 === iI || null === (pI = iI.cosmetics) || void 0 === pI ? void 0 : pI.profileEffect) && void 0 !== JI ? JI : void 0
        }(iI),
        mI = null !== (JI = pI.find((II => II === rI))) && void 0 !== JI ? JI : pI[0];
      return void 0 === mI ? void 0 : XI.findIndex((II => {
        let [JI] = II;
        return JI === mI
      }))
    }

    function KI() {
      const [II, JI] = (0, pI.useState)(null), iI = (0, pI.useRef)((() => {})), rI = (0, gI.k)("chat effect", (II => {
        const pI = "all" === (0, uI.n)("chatWarm") ? "all" : "present",
          rI = (0, gI.i)(Object.values(EI.e), HI, {
            lowPriority: !0
          });
        let mI = "drew",
          wI = null,
          PI = !1,
          LI = !1,
          qI = !1,
          KI = !1,
          yI = !1;
        const cI = () => {
            var II;
            if (KI) return;
            KI = !0;
            const JI = yI ? mI : 0 === hI(pI).length ? "found no effect worn" : "drew in the join's waits";
            (0, DI.E)("chat effect", JI, performance.now() - (null !== (II = wI) && void 0 !== II ? II : performance.now()))
          },
          nI = () => {
            qI = !1, cI()
          },
          CI = () => {
            const II = ZI(pI);
            if (void 0 !== II) return {
              index: II,
              why: "worn"
            };
            const JI = function() {
              const II = (0, eI.r)(xI.d.get("menuStack"));
              return II === kI.r.CUSTOMISATION || II === kI.r.COSMETIC_SHOP || II === kI.r.SEASON_PASS
            }() ? function() {
              const II = XI.findIndex((II => {
                let [JI] = II;
                return !(0, MI.k)((0, MI.c)(JI)) && !(0, MI.k)((0, MI.h)(JI))
              }));
              return -1 === II ? void 0 : II
            }() : void 0;
            return void 0 === JI ? void 0 : {
              index: JI,
              why: "menu"
            }
          },
          FI = () => {
            void 0 !== CI() ? (qI = !0, II.whenIdle((iI => {
              const pI = CI();
              if (void 0 === pI) return iI(), void nI();
              const {
                index: rI,
                why: mI
              } = pI;
              "menu" === mI && cI();
              const EI = XI[rI][0],
                gI = performance.now();
              JI(rI);
              const wI = (0, MI.m)((0, MI.c)(EI));
              II.afterFrames((() => {
                JI(null), wI(), iI(), yI = !0, KI && (0, DI.b)(EI, performance.now() - gI, mI), FI()
              }))
            }))) : nI()
          };
        iI.current = () => {
          !LI || qI || II.over() || II.paused() || FI()
        }, II.whenShown((() => {
          qI = !1, LI = !1, JI(null), wI ??= performance.now(), rI.then((JI => {
            II.over() || II.paused() || LI || (PI || (PI = !0, mI = "decoded" === JI ? "drew" : "drew, its pictures timed out", (0, DI.d)(pI, hI("present"))), LI = !0, iI.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, pI.useEffect)((() => wI.gameBridge.subscribe("players", (() => {
        iI.current()
      }))), []), (0, PI.d)("appManagerUpdated|menuStack", (() => {
        iI.current()
      })), rI && null !== II ? (0, LI.jsx)(yI, {
        index: II
      }) : null
    }

    function yI(II) {
      let {
        index: JI
      } = II;
      const iI = XI[JI];
      if (void 0 === iI) return null;
      const [, pI] = iI;
      return (0, rI.createPortal)((0, LI.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, LI.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, LI.jsx)(pI, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, LI.jsx)("div", {
            className: "TextFromServer",
            children: (0, LI.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  42328: (II, JI, iI) => {
    iI.d(JI, {
      e: () => nI,
      i: () => CI
    });
    var pI = iI(66);
    const rI = iI.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      mI = iI.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      EI = iI.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      gI = iI.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      wI = iI.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      MI = iI.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      uI = iI.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      xI = iI.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      kI = iI.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      eI = iI.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      PI = iI.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      DI = iI.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      LI = iI.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      XI = iI.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      HI = iI.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      qI = iI.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      hI = iI.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      ZI = iI.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      KI = iI.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var yI = iI(3302),
      cI = iI(6603);
    const nI = {
      "aurora-cyan": rI,
      "aurora-green": mI,
      "aurora-ridge": EI,
      "aurora-violet": gI,
      "bee-comb": wI,
      "candy-cane": MI,
      "halloween-bat-body": uI,
      "halloween-bat-wing": xI,
      "halloween-bat-wing-right": kI,
      "halloween-hills-far": eI,
      "halloween-hills-near": PI,
      "halloween-manor": DI,
      "halloween-manor-windows": LI,
      "halloween-tree": XI,
      "jingle-bell": HI,
      "jingle-bow": qI,
      "jingle-garland": hI,
      "jingle-mistletoe": ZI,
      "snowflakes-crystal": KI
    };

    function CI() {
      (0, pI.useEffect)((() => {
        (0, cI.g)((() => {
          for (const II of Object.values(nI))(0, yI.l)(II)
        }))
      }), [])
    }
  },
  42245: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EX
    });
    iI(42238);
    var pI = iI(2536),
      rI = iI(66),
      mI = iI(1427),
      EI = iI.n(mI),
      gI = iI(3487),
      wI = iI(2002),
      MI = iI(2640),
      uI = iI(1453);

    function xI() {
      const II = 2e3,
        [JI, iI] = (0, rI.useState)(null),
        [pI, mI] = (0, rI.useState)(null),
        xI = (0, rI.useRef)(null);
      (0, wI.d)("showBottomMessage", (JI => {
        let {
          message: iI,
          timeoutLength: pI = II,
          type: rI
        } = JI;
        mI({
          message: iI,
          type: rI
        }), clearTimeout(xI.current), xI.current = setTimeout((() => {
          mI(null)
        }), pI)
      })), (0, wI.d)("hideBottomMessage", (II => {
        mI((JI => (null === JI || void 0 === JI ? void 0 : JI.message) === II ? null : JI))
      })), (0, wI.d)("showPermanentBottomMessage", (II => {
        iI(II)
      })), (0, rI.useEffect)((() => ((0, gI.c)((() => {
        iI(null)
      })), () => {
        clearTimeout(xI.current)
      })), []);
      const kI = pI || JI;
      return kI ? (0, uI.jsx)("div", {
        className: EI()("BottomScreenMessage", kI.type),
        children: (0, uI.jsx)(MI.c, {
          text: kI.message
        })
      }) : null
    }
    var kI = iI(39158),
      eI = iI(19),
      PI = iI(2679),
      DI = iI(2083),
      LI = iI(4383);

    function XI() {
      let II;
      const JI = () => {
          clearTimeout(II), II = setTimeout((() => {
            PI.gameBridge.latest("connectedGame").replay || (eI.p.Mx("kickedForAfk"), PI.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, DI.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        iI = () => {
          clearTimeout(II)
        };
      return window.addEventListener("focus", iI), window.addEventListener("blur", JI), () => {
        window.removeEventListener("blur", JI), window.removeEventListener("focus", iI), clearTimeout(II)
      }
    }
    var HI = iI(1481),
      qI = iI(42251),
      hI = iI(12),
      ZI = iI(4376),
      KI = iI(32),
      yI = iI(1566);
    const cI = "SeenSurvivalTouchArm";

    function nI() {
      return (0, uI.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, uI.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const CI = (0, rI.memo)((function() {
      const {
        t: II
      } = (0, yI.D)(), JI = (0, qI.l)(), [iI, pI] = (0, rI.useState)((() => !KI.g.getItem(cI))), mI = (0, rI.useRef)(0);
      if ((0, rI.useEffect)((() => {
          if (!iI || JI) return;
          KI.g.setItem(cI, !0);
          const II = performance.now(),
            rI = setTimeout((() => {
              pI(!1)
            }), 9e3 - mI.current);
          return () => {
            clearTimeout(rI), mI.current += performance.now() - II
          }
        }), [iI, JI]), !iI) return null;
      const gI = [
        ["Stick", II("controls:touchCardMove")],
        ["Swipe", II("controls:touchCardLook")],
        ["Hold", II("controls:touchCardBreak")],
        ["Jump", II("controls:touchCardJump")]
      ];
      return (0, uI.jsx)("div", {
        className: EI()("TouchControlsCard", {
          Covered: JI
        }),
        children: gI.map((II => {
          let [JI, iI] = II;
          return (0, uI.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, uI.jsxs)("div", {
              className: EI()("TouchCardPicture", JI),
              children: [(0, uI.jsx)("div", {
                className: "TouchCardMark"
              }), (0, uI.jsx)(nI, {})]
            }), (0, uI.jsx)("div", {
              children: iI
            })]
          }, JI)
        }))
      })
    }));
    var FI = iI(5109),
      NI = iI(2421),
      AI = iI(4096);

    function VI() {
      var II;
      const JI = null === (II = document.querySelector(".JoystickZone")) || void 0 === II ? void 0 : II.getBoundingClientRect();
      return JI && JI.width > 0 ? JI : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const bI = (0, rI.memo)((function() {
        const {
          t: II
        } = (0, yI.D)(), JI = (0, qI.l)();
        (0, FI.e)();
        const [iI, pI] = (0, rI.useState)((() => KI.g.getItem(cI) ? null : "move")), mI = (0, rI.useRef)({
          step: iI,
          covered: JI
        });
        mI.current = {
          step: iI,
          covered: JI
        };
        const gI = null !== iI;
        (0, rI.useEffect)((() => {
          if (gI) return (0, AI.d)()
        }), [gI]), (0, rI.useEffect)((() => {
          if (!gI) return;
          const II = new Map,
            JI = new Map,
            iI = iI => {
              if (mI.current.covered) return;
              const rI = VI();
              for (const MI of Array.from(iI.changedTouches)) {
                const iI = (EI = rI, gI = MI.clientX, wI = MI.clientY, gI >= EI.left && gI <= EI.right && wI >= EI.top && wI <= EI.bottom);
                JI.set(MI.identifier, {
                  x: MI.clientX,
                  onStick: iI
                }), "break" !== mI.current.step || iI || II.set(MI.identifier, setTimeout((() => {
                  pI("done")
                }), 700))
              }
              var EI, gI, wI
            },
            rI = II => {
              for (const iI of Array.from(II.changedTouches)) {
                const II = JI.get(iI.identifier);
                void 0 === II || mI.current.covered || ("move" === mI.current.step && II.onStick ? pI("look") : "look" === mI.current.step && !II.onStick && Math.abs(iI.clientX - II.x) > 30 && pI("break"))
              }
            },
            EI = iI => {
              for (const pI of Array.from(iI.changedTouches)) clearTimeout(II.get(pI.identifier)), II.delete(pI.identifier), JI.delete(pI.identifier)
            };
          return document.addEventListener("touchstart", iI, {
            passive: !0
          }), document.addEventListener("touchmove", rI, {
            passive: !0
          }), document.addEventListener("touchend", EI, {
            passive: !0
          }), document.addEventListener("touchcancel", EI, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", iI), document.removeEventListener("touchmove", rI), document.removeEventListener("touchend", EI), document.removeEventListener("touchcancel", EI);
            for (const JI of II.values()) clearTimeout(JI)
          }
        }), [gI]), (0, rI.useEffect)((() => {
          gI && !JI && KI.g.setItem(cI, !0)
        }), [gI, JI]);
        const [, wI] = (0, rI.useState)(0);
        if ((0, rI.useEffect)((() => {
            if ("move" !== iI) return;
            const II = setInterval((() => {
              wI((II => II + 1))
            }), 500);
            return () => {
              clearInterval(II)
            }
          }), [iI]), (0, rI.useEffect)((() => {
            if ("done" !== iI) return;
            const II = setTimeout((() => {
              pI(null)
            }), 2500);
            return () => {
              clearTimeout(II)
            }
          }), [iI]), null === iI) return null;
        const MI = {
            move: II("controls:touchCoachMove"),
            look: II("controls:touchCoachLook"),
            break: II("controls:touchCoachBreak"),
            done: II("controls:touchCoachDone")
          } [iI],
          xI = "move" === iI ? function() {
            var II;
            const JI = null === (II = document.querySelector(".JoystickBase")) || void 0 === II ? void 0 : II.getBoundingClientRect(),
              iI = JI && JI.width > 0 ? JI : VI();
            return {
              left: iI.right + 4 * (0, NI.getRemInPx)(),
              top: iI.top + iI.height / 2
            }
          }() : null;
        return (0, uI.jsxs)("div", {
          className: EI()("TouchControlsCoach", `Step-${iI}`, {
            Covered: JI
          }),
          children: ["done" !== iI && (0, uI.jsxs)("div", {
            className: "TouchCoachTarget",
            style: xI ? {
              left: xI.left,
              top: xI.top
            } : void 0,
            children: ["move" !== iI && (0, uI.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, uI.jsx)(nI, {})]
          }), (0, uI.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== iI && (0, uI.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(iI) + 1, "/3"
              ]
            }), MI]
          })]
        })
      })),
      WI = (0, rI.memo)((function() {
        const II = (0, ZI.m)("survivalOnboarding"),
          {
            isTouchScreen: JI
          } = (0, hI.o)(["isTouchScreen"]);
        return II ? (0, uI.jsxs)(uI.Fragment, {
          children: [JI && "coach" === II.touch && (0, uI.jsx)(bI, {}), JI && "card" === II.touch && (0, uI.jsx)(CI, {})]
        }) : null
      }));
    var GI = iI(2821);

    function jI(II) {
      let {
        goals: JI
      } = II;
      const {
        t: iI
      } = (0, yI.D)(), {
        steps: pI,
        current: rI
      } = JI, mI = pI.filter((II => II.done)).length, gI = pI[rI];
      return (0, uI.jsxs)("div", {
        className: EI()("StarterGoalsCard", {
          AllDone: void 0 === gI
        }),
        children: [(0, uI.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, uI.jsx)("span", {
            children: iI("classicGame:starterGoalsTitle")
          }), (0, uI.jsxs)("span", {
            children: [mI, "/", pI.length]
          })]
        }), gI && (0, uI.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, uI.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, uI.jsx)(GI.e, {
              itemName: gI.icon,
              amount: 0
            })
          }), (0, uI.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, uI.jsx)("div", {
              children: iI(gI.textKey)
            }), (0, uI.jsx)("div", {
              className: "StarterGoalsHint",
              children: iI(gI.hintKey)
            })]
          })]
        }, gI.textKey)]
      })
    }
    var oI = iI(1868),
      fI = iI(1908);
    const sI = (0, rI.memo)((function() {
      return (0, FI.e)(), (0, uI.jsx)(tI, {})
    }));
    class tI extends rI.Component {
      constructor(II) {
        super(II), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = eI.p.subscribe("TopRightHelper", (II => {
          this.showQueue.push(II), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        eI.p.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(II, JI) {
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
        let II, JI, iI, pI, rI, mI = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, II = "slideIn") : "slideOut" === this.state.currState ? II = "slideOut" : null === this.currMessage && (mI = !1), this.currMessage) {
          const mI = this.currMessage.color || "rgb(102, 102, 102)";
          JI = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === II ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, iI = {
            backgroundColor: mI
          }, pI = {
            animation: "2s " + ("slideOut" === II ? "CloseNotification" : "ExpandNotification")
          }, rI = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === II ? "textDisappear" : "textAppear")
          }
        }
        return mI ? (0, uI.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...JI
          },
          children: [(0, uI.jsx)("div", {
            className: "LeftSide",
            style: iI,
            children: (0, uI.jsx)(fI.d, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, uI.jsx)("div", {
            className: "RightSide",
            style: pI,
            children: (0, uI.jsx)("div", {
              className: "HelperText",
              style: rI,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var SI = iI(4056),
      TI = iI(9826),
      dI = iI(2895),
      aI = iI(12442),
      OI = iI(6497),
      YI = iI(468),
      RI = iI(453),
      QI = iI(2825),
      UI = iI(2734);
    const lI = -2;
    var vI = iI(39059),
      zI = iI(1928);
    const BI = (II, JI) => (null === II || void 0 === II ? void 0 : II.idx) === JI ? II.amount : null,
      IJ = (II, JI) => {
        let iI = II,
          pI = !1;
        for (const rI of JI) null !== rI && (pI = !0, iI > 0 && (iI -= rI));
        return {
          displayedAmt: iI,
          shown: !pI || iI > 0
        }
      };
    const JJ = II => {
      let {
        idx: JI
      } = II;
      return (0, zI.D)() ? null : (0, uI.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: JI < 9 ? JI + 1 : 0
      })
    };

    function iJ(II) {
      let {
        idx: JI,
        draggedInfo: iI,
        specialItemInfo: pI,
        craftFlyHoldbackInfo: rI,
        ...mI
      } = II;
      const EI = JI === lI ? pI : null;
      return (0, uI.jsx)(pJ, {
        idx: JI,
        draggedHeld: BI(iI, JI),
        specialHeld: BI(pI, JI),
        craftHeld: BI(rI, JI),
        specialName: null === EI || void 0 === EI ? void 0 : EI.name,
        specialAmount: null === EI || void 0 === EI ? void 0 : EI.amount,
        specialAttributes: null === EI || void 0 === EI ? void 0 : EI.attributes,
        ...mI
      })
    }
    const pJ = (0, rI.memo)((function(II) {
      var JI, iI, pI;
      let {
        idx: rI,
        setHovered: mI,
        pointerDown: gI,
        pointerUp: wI,
        draggedHeld: MI,
        specialHeld: xI,
        craftHeld: kI,
        specialName: eI,
        specialAmount: DI,
        specialAttributes: LI,
        defaultIconB64: XI = null,
        variation: HI,
        isSelected: qI = !1,
        hotbarHighlighted: hI = !1,
        hoverDisabled: ZI = !1,
        showNumber: KI = !1,
        showNewDot: yI = !1
      } = II;
      const cI = (0, UI.l)("inventory", (II => rI === lI ? null : (0, vI.i)(II, rI)));
      let nI, CI, FI, NI;
      if (rI === lI) void 0 !== eI && (nI = eI, FI = DI, NI = LI);
      else if (cI) {
        var AI;
        nI = cI.name, CI = cI.icon, FI = null !== (AI = cI.amount) && void 0 !== AI ? AI : 0, NI = cI.attributes
      }
      const VI = null === (JI = NI) || void 0 === JI || null === (iI = JI.customAttributes) || void 0 === iI ? void 0 : iI.enchantmentTier,
        bI = (0, QI.d)(NI),
        {
          displayedAmt: WI,
          shown: jI
        } = IJ(FI, [MI, xI, kI]),
        oI = nI && jI,
        fI = void 0 !== HI && function(II, JI) {
          const {
            enchantable: iI,
            salvageable: pI
          } = PI.gameBridge.latest("stationItems");
          return "Enchanting Table" === II ? !0 === iI[JI] : "Salvaging Table" === II && !0 === pI[JI]
        }(HI, nI);
      return (0, uI.jsxs)("div", {
        className: EI()("InvenItem", {
          Highlighted: oI && fI,
          Selected: qI,
          HotbarHighlighted: hI,
          HoverDisabled: ZI
        }),
        onPointerEnter: () => {
          null === mI || void 0 === mI || mI(!0)
        },
        onPointerLeave: () => {
          null === mI || void 0 === mI || mI(!1)
        },
        onPointerDown: gI,
        onPointerUp: wI,
        "data-inven-idx": rI,
        children: [oI && (0, uI.jsx)(GI.e, {
          itemName: null !== (pI = CI) && void 0 !== pI ? pI : nI,
          amount: WI,
          enchantmentTier: VI,
          bar: bI
        }), oI && yI && (0, uI.jsx)("div", {
          className: "InvenItemNewDot"
        }), KI && (0, uI.jsx)(JJ, {
          idx: rI
        }), XI && !oI && (0, uI.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${XI})`
          }
        })]
      })
    }));
    var rJ = iI(12239),
      mJ = iI(42262);

    function EJ(II) {
      var JI, iI, pI, mI;
      let {
        slotIdx: gI
      } = II;
      const xI = (0, UI.l)("hotbar", (II => {
          var JI;
          return null !== (JI = II.items[gI]) && void 0 !== JI ? JI : null
        })),
        kI = (0, UI.l)("hotbar", (II => II.ammo)),
        [eI, PI] = (0, rI.useState)(!1),
        DI = (0, rI.useRef)(null),
        [LI, XI] = (0, rI.useState)(null),
        [HI, qI] = (0, rI.useState)(null),
        hI = (0, ZI.e)("maxAuraLevel"),
        KI = (0, OI.g)(),
        yI = (0, SI.b)(),
        cI = (0, rI.useCallback)((() => {
          if (clearTimeout(DI.current), xI) {
            var II, JI, iI, pI;
            const gI = xI.displayName,
              wI = [],
              MI = Array.isArray(gI) ? gI : [gI],
              uI = {
                fontStyle: null !== (II = xI.attributes.customAttributes) && void 0 !== II && II.author ? "italic" : "normal"
              };
            for (const II of MI) II.str ? wI.push(II) : wI.push({
              str: II,
              style: uI
            });
            if (null !== (JI = xI.attributes.customAttributes) && void 0 !== JI && JI.enchantments) {
              wI.push(" ");
              const II = Object.entries(xI.attributes.customAttributes.enchantments).sort(((II, JI) => JI[1] - II[1])),
                JI = xI.attributes.customAttributes.enchantmentData;
              for (const [iI, pI] of II) {
                var rI, mI;
                const II = null !== (rI = null === JI || void 0 === JI || null === (mI = JI[iI]) || void 0 === mI ? void 0 : mI.icon) && void 0 !== rI ? rI : `${iI} Enchantment`;
                var EI;
                if (pI < 4)
                  for (let JI = 0; JI < pI; JI++) wI.push({
                    icon: II,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else wI.push({
                  icon: II,
                  style: {
                    fontSize: "1.5em"
                  }
                }), wI.push(null !== (EI = (0, YI.M)(pI)) && void 0 !== EI ? EI : pI.toString())
              }
            }
            XI(wI), qI(null !== (iI = null === (pI = xI.attributes.customAttributes) || void 0 === pI ? void 0 : pI.enchantmentTier) && void 0 !== iI ? iI : null)
          } else XI(null), qI(null);
          PI(!0), yI();
          const gI = null === xI || void 0 === xI ? void 0 : xI.attributes.customAttributes;
          void 0 === (null === gI || void 0 === gI ? void 0 : gI.shotsLeft) && (DI.current = setTimeout((() => {
            PI(!1)
          }), 2e3))
        }), [null === xI || void 0 === xI ? void 0 : xI.name, gI, null === xI || void 0 === xI ? void 0 : xI.instance, null === xI || void 0 === xI ? void 0 : xI.displayName]);
      (0, rI.useEffect)((() => (cI(), () => {
        clearTimeout(DI.current), PI(!1)
      })), [null === xI || void 0 === xI ? void 0 : xI.name, gI, null === xI || void 0 === xI ? void 0 : xI.instance, cI]);
      const nI = null === xI || void 0 === xI || null === (JI = xI.attributes.customAttributes) || void 0 === JI ? void 0 : JI.shotsLeft,
        CI = void 0 === nI ? null : (0, uI.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${nI}|${xI.requiresAmmo?`${kI}x${xI.clipSize}`:xI.clipSize}`
        }),
        FI = (0, rJ.m)();
      (0, wI.d)(mJ.d, yI);
      const NI = xI && null !== (iI = null === (pI = (0, mJ.h)()) || void 0 === pI ? void 0 : pI(xI)) && void 0 !== iI ? iI : null;
      return (0, uI.jsx)(uI.Fragment, {
        children: eI && xI && !FI.showing && !KI ? (0, uI.jsxs)("div", {
          className: EI()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === hI,
            Enchanted: null !== HI
          }),
          style: {
            "--enchantmentColour": null !== (mI = YI.vb[HI]) && void 0 !== mI ? mI : YI.vb.None,
            "--duration": HI ? (0, YI.pb)(HI) + "s" : void 0
          },
          children: [NI, null === NI && HI && (0, uI.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, uI.jsx)(MI.c, {
              text: LI
            }), CI]
          }), null === NI && (0, uI.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, uI.jsx)(MI.c, {
              text: LI
            }), CI]
          })]
        }) : null
      })
    }
    let gJ = 0;

    function wJ() {
      return gJ += 1, gJ
    }

    function MJ(II, JI) {
      let iI = 0;
      for (const pI of II) "ingredient" !== pI.kind && pI.Du === JI && (iI += pI.amount);
      return iI > 0 ? {
        idx: JI,
        amount: iI
      } : null
    }

    function uJ(II) {
      var JI, iI;
      let {
        anim: pI,
        onComplete: mI
      } = II;
      const gI = null !== (JI = pI.delayMs) && void 0 !== JI ? JI : 0,
        wI = null !== (iI = pI.durationMs) && void 0 !== iI ? iI : 350,
        [MI, xI] = (0, rI.useState)(pI.from),
        [kI, eI] = (0, rI.useState)(0 === gI),
        [PI, DI] = (0, rI.useState)(!1),
        LI = (0, rI.useRef)(!1);
      return (0, rI.useEffect)((() => {
        let II, JI;
        const iI = () => {
            LI.current = !0, eI(!0), II = requestAnimationFrame((() => {
              JI = requestAnimationFrame((() => {
                xI({
                  x: pI.to.x,
                  y: pI.to.y
                }), DI(!0)
              }))
            }))
          },
          rI = LI.current ? 0 : gI;
        let EI;
        rI > 0 ? EI = setTimeout(iI, rI) : iI();
        const MI = setTimeout((() => {
          mI(pI.id)
        }), rI + wI + 50);
        return () => {
          clearTimeout(EI), cancelAnimationFrame(II), cancelAnimationFrame(JI), clearTimeout(MI)
        }
      }), [pI.id, pI.to.x, pI.to.y, mI, gI, wI]), (0, uI.jsx)("div", {
        className: EI()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === pI.kind,
          Waiting: !kI,
          Arrived: PI
        }),
        style: {
          left: MI.x,
          top: MI.y,
          "--fly-duration": `${wI}ms`
        },
        children: (0, uI.jsx)(GI.e, {
          itemName: pI.itemName,
          amount: pI.amount
        })
      })
    }
    var xJ = iI(1429),
      kJ = iI(1441),
      eJ = iI(784),
      PJ = iI(6440),
      DJ = iI(6446);
    var LJ = iI(12609),
      XJ = iI(12598),
      HJ = iI(12581),
      qJ = iI(4523),
      hJ = iI(12573),
      ZJ = iI(1477);
    const KJ = "--touch-hotbar-moved-keys-reach";

    function yJ(II) {
      var JI, iI, pI;
      const rI = II.documentElement,
        mI = rI.classList,
        EI = null === (JI = II.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === JI ? void 0 : JI.closest(".BottomMiddleElements"),
        gI = II.querySelector(".EntireInventoryWrapper"),
        wI = null === gI || void 0 === gI ? void 0 : gI.querySelector(".Inventory");
      if (!mI.contains("TouchHotbar") || !mI.contains("TouchHotbarKeysAbove") || !hJ.n.some((II => mI.contains(II))) || null === EI || void 0 === EI || !EI.classList.contains("TouchInventoryOpen") || !gI || !wI || !1 !== (null === (iI = II.defaultView) || void 0 === iI || null === (pI = iI.matchMedia) || void 0 === pI ? void 0 : pI.call(iI, ZJ.g).matches)) return void rI.style.removeProperty(KJ);
      const MI = rI.style.getPropertyValue(KJ);
      rI.style.setProperty(KJ, "0px");
      const uI = wI.getBoundingClientRect();
      if (0 === uI.width) return void("" === MI ? rI.style.removeProperty(KJ) : rI.style.setProperty(KJ, MI));
      const xI = Array.from(EI.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        kI = xI.filter((II => II.hasAttribute("data-pressing"))).map((II => {
          const JI = II.style.transform;
          return II.style.transform = "none", {
            key: II,
            own: JI
          }
        })),
        eI = xI.map(HJ.e).filter((II => null !== II));
      for (const {
          key: PI,
          own: DI
        }
        of kI) PI.style.transform = DI;
      rI.style.setProperty(KJ, `${function(II,JI,iI){const pI=II.filter((II=>II.left<JI.right+hJ.c&&II.right>JI.left-hJ.c));if(0===pI.length)return 0;const rI=Math.min(...pI.map((II=>II.top)));return Math.max(0,Math.ceil(iI-rI))}(eI,uI,gI.getBoundingClientRect().bottom)}px`)
    }
    var cJ = iI(1645),
      nJ = iI(39109),
      CJ = iI(39075),
      FJ = iI(4411);
    const NJ = new Set(["inventory", "ironChestPasskeyInput"]);
    var AJ = iI(6684),
      VJ = iI(2917),
      bJ = iI(7044);
    const WJ = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      GJ = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let jJ = null;

    function oJ() {
      var II, JI;
      return null !== (II = null === (JI = jJ) || void 0 === JI ? void 0 : JI.state) && void 0 !== II ? II : null
    }

    function fJ(II) {
      if (!(0, bJ.c)()) return void eI.p.Mx("inventoryDraggedItemUpdated", II);
      const JI = function(II) {
          return GJ.flatMap((JI => {
            if ("draggedInfo" !== JI && "specialItemInfo" !== JI) return [II[JI]];
            const iI = II[JI];
            return [iI, ...WJ.map((II => null === iI || void 0 === iI ? void 0 : iI[II]))]
          }))
        }(II),
        iI = null === jJ || (pI = jJ.key, rI = JI, !pI.every(((II, JI) => Object.is(II, rI[JI]))));
      var pI, rI;
      jJ = {
        state: II,
        key: JI
      }, iI && eI.p.Mx("inventoryDraggedItemUpdated", II)
    }

    function sJ() {
      jJ = null
    }
    var tJ = iI(7037);
    const SJ = (0, rI.memo)((function() {
        (0, tJ.j)();
        const [II, JI] = (0, rI.useState)(0), iI = (0, ZI.m)("useFullInventory"), pI = (0, ZI.e)("highlightedHotbarSlots"), {
          isTouchScreen: mI,
          deathScreenShown: gI
        } = (0, hI.o)(["isTouchScreen", "deathScreenShown"]), MI = (0, xJ.g)(), xI = null !== MI && "inventory" !== MI, kI = (0, VJ.e)(), DI = function(II, JI, iI) {
          return II && !JI && !iI
        }(gI, kI, (0, AJ.l)()), LI = (0, LJ.h)(kI), XI = mI && "above" === LI;
        ! function(II, JI, iI) {
          (0, rI.useLayoutEffect)((() => {
            const pI = document.documentElement.classList;
            return II && (pI.add("TouchHotbar"), pI.toggle("TouchHotbarKeysAbove", "above" === JI), pI.toggle("TouchHotbarBagOnly", "bagOnly" === JI), pI.toggle("TouchHotbarHasBag", iI)), (0, PJ.g)(), eI.p.Mx(DJ.e), () => {
              pI.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, PJ.g)(), eI.p.Mx(DJ.e)
            }
          }), [II, JI, iI])
        }(mI, LI, iI);
        const [HI, qI] = (0, TI.b)("changedHotbarUsingNumkeys", !0), KI = (0, UI.l)("hotbar", (II => II.selectedSlot)), yI = null !== KI && void 0 !== KI ? KI : II, cI = (0, OI.n)(), nI = (0, SI.b)(), CI = (0, rI.useRef)((0, bJ.c)() ? oJ() : null), FI = (0, wI.h)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, wI.d)("inventoryDraggedItemUpdated", (II => {
          CI.current = II, nI()
        })), (0, rI.useEffect)((() => {
          const II = (0, bJ.c)() ? oJ() : null;
          II !== CI.current && (CI.current = II, nI())
        }), [nI]), (0, UI.e)("hotbarScrolled", (II => {
          null === KI && AI(II)
        })), (0, UI.e)("hotbarSlotRequested", (II => {
          NI(II), qI(!1)
        })), (0, UI.e)("numberKeyPressed", (() => {
          qI(!1)
        })), (0, UI.e)("hotbarDropRequested", (II => {
          if (cI) return;
          const JI = PI.gameBridge.latest("hotbar").items[yI];
          if (JI) {
            var iI;
            const pI = II && null !== (iI = JI.amount) && void 0 !== iI ? iI : 1;
            PI.gameBridge.send("removeInventoryItem", {
              slot: yI,
              amount: pI,
              drop: !0
            })
          }
        }));
        const NI = II => {
            PI.gameBridge.send("selectHotbarSlot", II), JI(II)
          },
          AI = II => {
            cI || NI((yI + II + eJ.j) % eJ.j)
          };
        let VI, bI = null,
          WI = null,
          GI = II => II => {},
          jI = II => JI => {
            cI || NI(II)
          },
          oI = II => II => {},
          fI = [];
        if (kI) {
          var sI;
          const II = CI.current;
          if (null === II || void 0 === II || !II.setHovered) return (0, uI.jsx)("div", {
            className: EI()("HotBarContainer", {
              Touch: mI,
              KeysAbove: XI
            }),
            children: (0, uI.jsx)("div", {
              className: "HotBar"
            })
          });
          bI = II.draggedInfo, WI = II.specialItemInfo, GI = II.setHovered, jI = II.pointerDown, oI = II.pointerUp, VI = II.variation, fI = null !== (sI = II.craftFlyAnims) && void 0 !== sI ? sI : []
        }
        return (0, uI.jsxs)("div", {
          className: EI()("HotBarContainer", {
            Touch: mI,
            PopupOpen: mI && xI,
            KeysAbove: XI
          }),
          children: [(0, uI.jsxs)("div", {
            className: EI()("HotBar", {
              HoverDisabled: FI
            }),
            children: [mI && (0, uI.jsx)(TJ, {
              useFullInventory: iI,
              inventoryOpen: kI,
              bagHidden: DI
            }), !mI && (0, uI.jsxs)(uI.Fragment, {
              children: [(0, uI.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, uI.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, uI.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((II, JI) => (0, uI.jsx)(iJ, {
                idx: JI,
                draggedInfo: bI,
                specialItemInfo: WI,
                craftFlyHoldbackInfo: MJ(fI, JI),
                setHovered: GI(JI),
                pointerDown: jI(JI),
                pointerUp: oI(JI),
                variation: VI,
                isSelected: JI === yI,
                hotbarHighlighted: !0 === (null === pI || void 0 === pI ? void 0 : pI.includes(JI)),
                hoverDisabled: FI,
                showNumber: HI && !mI
              }, JI)))
            }), !mI && (0, uI.jsxs)(uI.Fragment, {
              children: [(0, uI.jsx)("div", {
                className: "HotBarFiller"
              }), (0, uI.jsxs)("div", {
                className: EI()("HotBarBagStack", {
                  NoBag: !iI
                }),
                children: [(0, uI.jsx)(dJ, {
                  holdingItem: null !== bI
                }), (0, uI.jsx)("div", {
                  className: EI()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !iI || DI
                  }),
                  onPointerDown: () => {
                    xJ.b.toggleDialog("inventory")
                  },
                  children: (0, uI.jsx)(YJ, {})
                })]
              })]
            })]
          }), (0, uI.jsx)(EJ, {
            slotIdx: yI
          })]
        })
      })),
      TJ = (0, rI.memo)((function(II) {
        let {
          useFullInventory: JI,
          inventoryOpen: iI,
          bagHidden: pI
        } = II;
        const mI = (0, ZI.e)("maxAuraLevel"),
          gI = (0, rI.useRef)(null),
          wI = (0, OI.j)(),
          MI = (0, aI.c)() && !wI;
        return function(II, JI, iI) {
            (0, rI.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", JI), eI.p.Mx(DJ.e), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [JI]), (0, rI.useLayoutEffect)((() => {
              const JI = II.current.closest(".BottomMiddleElements");
              return JI.classList.toggle("TouchInventoryOpen", iI), () => {
                JI.classList.remove("TouchInventoryOpen")
              }
            }), [II, iI])
          }(gI, MI, iI), (0, XJ.i)(gI, MI, iI),
          function(II, JI) {
            (0, rI.useLayoutEffect)((() => {
              if (!JI || !II.current) return;
              const iI = new ResizeObserver((() => {
                gI()
              }));
              let pI = null;
              const rI = () => {
                const II = document.querySelector(".EntireInventoryWrapper .Inventory");
                return II && II !== pI && (pI = II, iI.observe(II)), null !== II
              };
              let mI = null,
                EI = 0;
              const gI = () => {
                mI ??= requestAnimationFrame((() => {
                  mI = null;
                  const II = rI();
                  yJ(document), !II && ++EI < 60 && gI()
                }))
              };
              rI(), yJ(document), gI(), iI.observe(II.current), window.addEventListener("resize", gI);
              const wI = [(0, eI.r)(qJ.g, gI), (0, eI.r)(DJ.e, gI)];
              return () => {
                iI.disconnect(), window.removeEventListener("resize", gI);
                for (const II of wI) II();
                null !== mI && cancelAnimationFrame(mI), document.documentElement.style.removeProperty(KJ)
              }
            }), [II, JI])
          }(gI, iI), (0, uI.jsxs)("div", {
            ref: gI,
            className: EI()("TouchInventoryKeys", {
              NoAuraBar: 0 === mI,
              InventoryOpen: iI
            }),
            children: [(0, uI.jsx)(dJ, {
              touchKey: !0
            }), (0, uI.jsx)("div", {
              className: EI()("TouchInventoryKey BagKey", {
                Hidden: !JI,
                HiddenByDeathScreen: pI
              }),
              ...cJ.i,
              children: (0, uI.jsx)(YJ, {
                touchKey: !0
              })
            })]
          })
      })),
      dJ = (0, rI.memo)((function(II) {
        var JI, iI;
        let {
          touchKey: pI = !1,
          holdingItem: rI = !1
        } = II;
        const mI = (0, aI.c)(),
          gI = (0, OI.j)(),
          wI = (0, nJ.h)(),
          MI = pI && null !== (JI = null === wI || void 0 === wI ? void 0 : wI.opens) && void 0 !== JI ? JI : null;
        return (0, uI.jsx)("div", {
          className: pI ? EI()("TouchInventoryKey ShopKey", {
            Hidden: !mI || gI,
            ShopKeyGlow: null !== MI
          }) : EI()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !mI
          }),
          ...pI ? cJ.i : {},
          children: (0, uI.jsx)(dI.e, {
            icon: (0, YI.pc)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              rI || (null !== MI ? eI.p.Mx(CJ.k, MI) : mI && xJ.b.openPage(RI.r.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (iI = null === wI || void 0 === wI ? void 0 : wI.goldDot) && void 0 !== iI ? iI : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function aJ(II) {
      let {
        player: JI
      } = II;
      return JI.some((II => null !== II && YI.Xc.includes(II.name)))
    }

    function OJ(II) {
      II.creative || KI.g.getItem("LogInInventoryRedDotTutorialComplete") || (aJ(II) ? (eI.p.Mx("RedDotOpenInventoryIcon", !0), eI.p.Mx("TouchTutorialOpenInventoryIcon", !0)) : (eI.p.Mx("RedDotOpenInventoryIcon", !1), eI.p.Mx("TouchTutorialOpenInventoryIcon", !1)))
    }
    const YJ = (0, rI.memo)((function(II) {
      let {
        touchKey: JI = !1
      } = II;
      return (0, rI.useEffect)((() => {
        (0, OI.d)() || OJ(PI.gameBridge.latest("inventory"))
      }), []), (0, UI.e)("inventory", (II => {
        (0, OI.d)() || OJ(II)
      })), (0, wI.d)("appManagerUpdated|menuStack", (II => {
        "inventory" === (0, kJ.n)(II) && !(0, OI.d)() && aJ(PI.gameBridge.latest("inventory")) && (KI.g.setItem("LogInInventoryRedDotTutorialComplete", !0), eI.p.Mx("RedDotOpenInventoryIcon", !1), eI.p.Mx("TouchTutorialOpenInventoryIcon", !1))
      })), JI ? (0, uI.jsx)(dI.e, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          xJ.b.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, uI.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          xJ.b.toggleDialog("inventory")
        },
        children: (0, uI.jsx)(dI.e, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: II => {
            xJ.b.toggleDialog("inventory"), II.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var RJ = iI(5987),
      QJ = iI(1946);
    const UJ = (0, QJ.k)((II => II.PadSneakChip));

    function lJ(II) {
      const [JI, iI, pI] = function(II) {
        const JI = parseInt(II.substring(1), 16),
          iI = (JI >> 16) / 255,
          pI = (JI >> 8 & 255) / 255,
          rI = (255 & JI) / 255,
          mI = Math.max(iI, pI, rI),
          EI = Math.min(iI, pI, rI),
          gI = (mI + EI) / 2,
          wI = mI - EI;
        if (0 === wI) return [0, 0, gI];
        const MI = wI / (1 - Math.abs(2 * gI - 1));
        let uI;
        uI = mI === iI ? (pI - rI) / wI % 6 : mI === pI ? (rI - iI) / wI + 2 : (iI - pI) / wI + 4;
        return [(60 * uI + 360) % 360, MI, gI]
      }(II), rI = 0 === iI ? 0 : Math.min(.6, iI + .03), mI = pI > .5 ? -1 : 1, EI = vJ(pI + .09 * mI);
      return {
        panel: II,
        slot: zJ(JI, rI, EI),
        slotSelected: zJ(JI, rI, vJ(EI + .2 * mI)),
        slotUnavailable: zJ(JI, rI, vJ(pI + -.1 * mI))
      }
    }

    function vJ(II) {
      return Math.min(1, Math.max(0, II))
    }

    function zJ(II, JI, iI) {
      const pI = (1 - Math.abs(2 * iI - 1)) * JI,
        rI = pI * (1 - Math.abs(II / 60 % 2 - 1)),
        mI = iI - pI / 2;
      let EI;
      return EI = II < 60 ? [pI, rI, 0] : II < 120 ? [rI, pI, 0] : II < 180 ? [0, pI, rI] : II < 240 ? [0, rI, pI] : II < 300 ? [rI, 0, pI] : [pI, 0, rI], "#" + EI.map((II => function(II) {
        return Math.round(255 * II).toString(16).padStart(2, "0")
      }(II + mI))).join("")
    }
    var BJ = iI(4389),
      Ii = iI(38968),
      Ji = iI(38971);

    function ii() {
      (0, rI.useEffect)((() => function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          iI = null,
          pI = -1 / 0,
          rI = null;
        const mI = () => {
          rI = null;
          const mI = (0, Ii.i)((0, Ji.c)());
          mI !== iI && (iI = mI, pI = JI(), II(mI))
        };
        mI();
        const EI = (0, Ji.f)((() => {
          null === rI && (rI = setTimeout(mI, Math.max(0, pI + 500 - JI())))
        }));
        return () => {
          EI(), null !== rI && (clearTimeout(rI), rI = null)
        }
      }((II => {
        PI.gameBridge.send("setServerCookie", {
          key: BJ.b,
          value: II
        })
      }))), [])
    }
    var ri = iI(42269),
      mi = iI.n(ri),
      Ei = iI(7064),
      gi = iI(114),
      wi = iI(822),
      Mi = iI(2228),
      ui = iI(2350),
      xi = iI(2661),
      ki = iI(2907),
      ei = iI(5678),
      Pi = iI(42278),
      Di = iI(42316),
      Li = iI(2046);

    function Xi(II, JI) {
      for (let iI = 0; iI < II.length; iI++)
        if (II[iI].identifier === JI) return II[iI];
      return null
    }

    function Hi(II, JI) {
      return null !== Xi(II, JI)
    }
    var qi = iI(6964),
      Zi = iI(1658);
    const Ki = ["touchstart", "touchend", "touchcancel"];
    const yi = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = II => {
          this.touchesDown = II.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const II of Ki) window.addEventListener(II, this.countTouches, {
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
          x: II,
          y: JI,
          viewportTop: iI,
          viewportLeft: pI
        } = this.saved, rI = window.visualViewport;
        if (window.scrollX === II && window.scrollY === JI && rI.offsetTop === iI && rI.offsetLeft === pI || window.scrollTo(II, JI), this.settled) {
          this.saved = null, this.settled = !1;
          for (const II of Ki) window.removeEventListener(II, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    qi.e.onRelease((() => {
      yi.keyboardSettled()
    }));
    var ci = iI(12353),
      ni = iI(12351),
      Ci = iI(1182);

    function Fi() {
      const {
        t: II
      } = (0, yI.D)(), [JI, iI] = (0, rI.useState)(!1), [pI, mI] = (0, rI.useState)(0), [gI, wI] = (0, rI.useState)(null), MI = (0, rI.useRef)(null), xI = (0, rI.useRef)(null), kI = (0, ci.t)(), eI = (0, ci.s)();
      (0, rI.useEffect)((() => {
        if (!JI) return;
        const II = II => {
          var JI;
          II.target instanceof Node && null !== (JI = MI.current) && void 0 !== JI && JI.contains(II.target) || iI(!1)
        };
        return document.addEventListener("pointerdown", II, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", II, {
            capture: !0
          })
        }
      }), [JI]), (0, rI.useEffect)((() => {
        const II = pI - performance.now();
        if (!JI || II <= 0) return;
        const iI = setTimeout((() => {
          mI(0)
        }), II);
        return () => {
          clearTimeout(iI)
        }
      }), [JI, pI]), (0, rI.useLayoutEffect)((() => {
        var II;
        const iI = xI.current,
          pI = MI.current;
        if (!JI || !iI || !pI) return void wI(null);
        const rI = () => {
          const II = pI.getBoundingClientRect(),
            JI = window.innerWidth - 8 - II.left;
          iI.style.maxWidth = `${JI>=256?JI:window.innerWidth-16}px`;
          const rI = Math.max(8, Math.min(II.left, window.innerWidth - 8 - iI.offsetWidth));
          wI({
            above: II.bottom + iI.offsetHeight + 8 > window.innerHeight && II.top > window.innerHeight - II.bottom,
            shiftPx: rI - II.left
          })
        };
        rI();
        const mI = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(rI);
        null === mI || void 0 === mI || mI.observe(null !== (II = pI.closest(".Chat")) && void 0 !== II ? II : pI);
        const EI = (0, Ci.r)(rI);
        return () => {
          null === mI || void 0 === mI || mI.disconnect(), EI()
        }
      }), [JI]);
      const PI = pI > performance.now();
      return (0, uI.jsxs)("div", {
        ref: MI,
        className: "QuickChat",
        children: [(0, uI.jsx)("button", {
          type: "button",
          className: EI()("QuickChatIconWrapper SmallTextLight", {
            Open: JI
          }),
          "aria-label": II("touchKeys:quickChat"),
          "aria-expanded": JI,
          ...(0, Li.h)((() => {
            iI(!JI), mI(ni.j.nextClaimMs())
          }), "pointerup"),
          children: (0, uI.jsx)(fI.d, {
            name: "comment-smile",
            className: "QuickChatIcon"
          })
        }), JI && (0, uI.jsx)("div", {
          ref: xI,
          className: EI()("QuickChatMenu", {
            Above: null === gI || void 0 === gI ? void 0 : gI.above
          }),
          style: {
            left: (null === gI || void 0 === gI ? void 0 : gI.shiftPx) || void 0
          },
          role: "menu",
          children: kI.map(((II, JI) => (0, uI.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: EI()("QuickChatPhrase SmallTextLight", {
              Waiting: PI
            }),
            "data-replay-mask-text": void 0 !== eI[ni.h[JI]] || void 0,
            "aria-disabled": PI,
            ...(0, Li.h)((() => {
              var JI;
              ni.j.claim(performance.now()) ? (iI(!1), null === (JI = (0, ui.d)()) || void 0 === JI || JI.sendLine(II)) : mI(ni.j.nextClaimMs())
            }), "pointerup"),
            children: (0, uI.jsx)("span", {
              className: "QuickChatPhraseText",
              children: II
            })
          }, ni.h[JI])))
        })]
      })
    }
    var Ni = iI(38552),
      Ai = iI(42328),
      Vi = iI(4370);
    const bi = iI(42429),
      Wi = ["enter", "t", "/"];

    function Gi() {
      var II, JI;
      (0, ki.d)();
      const iI = null !== (II = null === (JI = (0, QJ.g)()) || void 0 === JI ? void 0 : JI.getBoundButton("keyboardChannel")) && void 0 !== II ? II : null;
      return iI ? (0, uI.jsx)(xi.b, {
        className: "ChatInputChannelGlyph",
        glyph: iI
      }) : null
    }

    function ji() {
      const {
        t: II
      } = (0, yI.D)(), {
        isTouchScreen: JI,
        isChatFoldedByPostMatch: iI
      } = (0, hI.o)(["isTouchScreen", "isChatFoldedByPostMatch"]), pI = (0, VJ.e)(), mI = JI && pI, gI = (0, zI.D)(), [xI, kI] = (0, rI.useState)(!1), eI = (0, rI.useRef)(xI), DI = (0, rI.useRef)(null), {
        messages: XI,
        reportedPlayers: HI,
        channel: qI
      } = (0, ei.m)(), ZI = (0, rI.useRef)(0), KI = (0, rI.useRef)(""), cI = (0, rI.useRef)(null);
      var nI;
      nI = cI, (0, rI.useEffect)((() => {
        if (!(0, gi.isIOS)()) return;
        const II = nI.current;
        let JI = null;
        const iI = iI => {
            const pI = iI.changedTouches[0];
            JI = "none" === getComputedStyle(II).pointerEvents ? {
              id: pI.identifier,
              y: pI.clientY
            } : null
          },
          pI = iI => {
            const pI = JI,
              rI = pI && Xi(iI.changedTouches, pI.id);
            rI && (iI.preventDefault(), II.scrollBy({
              top: pI.y - rI.clientY,
              behavior: "instant"
            }), pI.y = rI.clientY)
          };
        return II.addEventListener("touchstart", iI, {
          passive: !0
        }), II.addEventListener("touchmove", pI, {
          passive: !1
        }), () => {
          II.removeEventListener("touchstart", iI), II.removeEventListener("touchmove", pI)
        }
      }), [nI]);
      const [CI, FI] = (0, rI.useState)(!1), [AI, VI] = (0, rI.useState)(!1), bI = (0, rI.useRef)(CI), WI = (0, rI.useRef)(null), GI = (0, rI.useRef)(!1), jI = (0, rI.useRef)(null), oI = (0, rI.useRef)(null), sI = (0, rI.useRef)(null), tI = (0, rI.useRef)(aI);
      tI.current = aI;
      const SI = (0, LI.n)();

      function TI() {
        eI.current = !1, kI(!1), oI.current.blur()
      }

      function dI(II) {
        bI.current = II, FI(II)
      }

      function aI() {
        const II = oI.current.value;
        oI.current.value = "", OI(II)
      }

      function OI(II) {
        (0, ei.k)(II), (0, Ni.f)(), ZI.current = 0, dI(!1)
      }

      function RI(II, JI) {
        0 === ZI.current && (KI.current = oI.current.value);
        const iI = (0, ei.h)(ZI.current + II, JI);
        ZI.current = iI.stepsBack, oI.current.value = 0 === iI.stepsBack ? KI.current : iI.text, setTimeout((() => {
          oI.current && oI.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function QI() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        cI.current && (!II && bI.current || (cI.current.scrollTop = 1e5))
      }
      return (0, Ei.e)(!0, xI, "ChatComponent", !0), (0, rI.useEffect)((() => ((0, Ni.k)(xI), () => {
          (0, Ni.k)(!1)
        })), [xI]), (0, Ai.i)(), (0, wI.d)("appManagerUpdated|menuStack", (() => {
          (0, Mi.w)() && kI(!1)
        })), (0, rI.useEffect)((() => {
          oI.current.addEventListener("blur", (II => {
            if (null === oI.current) return;
            Array.from(document.querySelectorAll(":hover")).some((II => II.classList.contains("ChatInputChannel") || II.classList.contains("ChatMsgSelectWrapper"))) || ((0, gi.isMobile)() && eI.current && "" !== oI.current.value && tI.current(), kI(!1))
          }));
          const II = II => {
            DI.current.contains(II.target) || (0, ui.l)(II.target) || kI(!1)
          };
          document.addEventListener("touchstart", II, {
            capture: !0
          });
          const JI = II => {
            (0, Di.k)(II.target) && (eI.current = !1, kI(!1))
          };
          document.addEventListener("mousedown", JI, {
            capture: !0
          });
          const iI = () => {
              clearTimeout(WI.current), dI(!0)
            },
            pI = () => {
              clearTimeout(WI.current), WI.current = setTimeout((() => {
                dI(!1), QI()
              }), 4e3)
            },
            rI = () => {
              document.pointerLockElement ? (kI(!1), VI(!0), GI.current = !1, dI(!1), QI()) : VI(!1)
            };
          cI.current.addEventListener("pointermove", (II => {
            "touch" === II.pointerType || GI.current || document.pointerLockElement || (GI.current = !0, clearTimeout(WI.current))
          })), cI.current.addEventListener("pointerleave", (II => {
            "touch" !== II.pointerType && (GI.current = !1, bI.current && pI())
          })), cI.current.addEventListener("pointerdown", (II => {
            "touch" === II.pointerType || document.pointerLockElement || (GI.current = !0, iI())
          })), cI.current.addEventListener("wheel", (II => {
            document.pointerLockElement || II.deltaY >= 0 && Math.abs(cI.current.scrollTop) < 1 || (iI(), GI.current || (WI.current = setTimeout((() => {
              dI(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), cI.current.addEventListener("touchstart", iI), cI.current.addEventListener("touchend", pI), cI.current.addEventListener("touchcancel", pI), document.addEventListener("pointerlockchange", rI);
          const mI = II => {
            if (SI.shown && (eI.current || ! function(II) {
                if ((0, NI.isTypingInInput)()) return !0;
                const JI = document.activeElement;
                return (JI instanceof HTMLButtonElement || "button" === (null === JI || void 0 === JI ? void 0 : JI.getAttribute("role"))) && ["Enter", " "].includes(II.key)
              }(II)) && !(0, Vi.g)(xJ.b.stack()) && !PI.gameBridge.latest("connectedGame").replay)
              if (eI.current || !(0, Mi.w)()) {
                if (eI.current) {
                  if ("ArrowUp" === II.code || "ArrowDown" === II.code) return RI("ArrowUp" === II.code ? 1 : -1, !1), void II.stopPropagation();
                  if ("Tab" === II.code) return ei.c.selectNextChannel(), II.stopPropagation(), void II.preventDefault();
                  if (II.ctrlKey && oi.includes(bi[II.keyCode])) return II.preventDefault(), void II.stopPropagation()
                }
                if ([...Wi, "esc"].includes(mi()(II)))
                  if ("esc" !== mi()(II)) {
                    if (!eI.current || "/" !== mi()(II)) {
                      if ("t" === mi()(II)) {
                        if (eI.current) return void II.stopPropagation();
                        II.preventDefault()
                      }
                      eI.current && "" !== oI.current.value && tI.current(), II.repeat || (eI.current || "/" === mi()(II) && (oI.current.value = "/", II.preventDefault()), kI(!eI.current))
                    }
                  } else eI.current && (kI(!1), II.stopPropagation());
                else eI.current && II.stopPropagation()
              } else Wi.includes(mi()(II)) && !(0, Mi.K)() && (II.preventDefault(), II.stopPropagation(), (0, Mi.d)(II))
          };
          document.addEventListener("keydown", mI, {
            capture: !0
          });
          const EI = cI.current;
          let gI = !1;
          const wI = new ResizeObserver((() => {
              gI && (gI = !1, QI())
            })),
            MI = () => {
              gI = !0, wI.unobserve(EI), wI.observe(EI)
            };
          jI.current = MI;
          const uI = new MutationObserver(MI);
          return uI.observe(EI, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", mI, {
              capture: !0
            }), document.removeEventListener("touchstart", II, {
              capture: !0
            }), document.removeEventListener("mousedown", JI, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", rI), jI.current = null, uI.disconnect(), wI.disconnect(), clearTimeout(WI.current)
          }
        }), []), (0, ui.s)(oI, {
          open: () => {
            kI(!0)
          },
          close: () => {
            TI()
          },
          submit: () => {
            "" !== oI.current.value && aI(), TI()
          },
          stepHistory: () => {
            RI(1, !0)
          },
          sendLine: II => {
            OI(II), TI()
          },
          selectNextChannel: () => {
            ei.c.selectNextChannel()
          }
        }), (0, rI.useEffect)((() => {
          var II;
          (eI.current = xI, oI.current) && (xI ? (ZI.current = 0, oI.current.focus()) : (oI.current.blur(), null === (II = jI.current) || void 0 === II || II.call(jI)))
        }), [xI]),
        function(II, JI) {
          (0, rI.useLayoutEffect)((() => {
            if (!JI) return;
            qi.e.hold(), yi.keyboardUp();
            const iI = II.current.closest(".InGameHeaderAndChat"),
              pI = (0, Zi.e)((II => {
                let {
                  top: JI,
                  height: pI
                } = II;
                iI.style.setProperty("--keyboard-top", `${JI+pI}px`)
              }));
            return () => {
              pI(), iI.style.removeProperty("--keyboard-top"), qi.e.release(), yi.keyboardDown()
            }
          }), [II, JI])
        }(DI, xI && JI), (0, uI.jsx)(uI.Fragment, {
          children: (0, uI.jsxs)("div", {
            ref: DI,
            className: EI()("Chat", {
              Chatting: xI,
              UnderTouchInventory: mI
            }),
            "data-camera-keeper": xI ? "" : void 0,
            children: [(0, uI.jsx)("div", {
              ref: cI,
              className: EI()("ChatMessages", {
                HideScrollbar: !CI && !xI,
                NoScrolling: !(0, gi.isMobile)() && AI
              }),
              children: (0, uI.jsx)(Pi.d, {
                messages: XI,
                reportedPlayers: HI
              })
            }), (JI || iI) && !xI && !mI && (0, uI.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, uI.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": II("general:chat"),
                ...(0, Li.h)((() => {
                  kI(!0), sI.current.style.display = "flex", (0, gi.isIOS)() && oI.current.focus()
                }), "pointerup"),
                children: (0, uI.jsx)(fI.d, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), JI && (0, uI.jsx)(Fi, {})]
            }), (0, uI.jsxs)("div", {
              ref: sI,
              className: "ChatInputWrapper",
              style: {
                display: "" + (xI ? "flex" : "none")
              },
              children: [qI && (0, uI.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: qI.elementBgColor
                },
                onClick: II => {
                  ei.c.selectNextChannel(), oI.current.focus()
                },
                children: (0, uI.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, uI.jsx)(MI.c, {
                    text: qI.elementContent
                  })
                })
              }), qI && gI && (0, uI.jsx)(Gi, {}), (0, uI.jsx)("input", {
                className: "ChatInput",
                maxLength: YI._c,
                ref: oI,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": II("general:chat"),
                placeholder: qI ? `${qI.channelName} Chat${"touchOnly"===(0,wi.b)()||gI?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const oi = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var fi = iI(4343),
      si = iI(4349),
      ti = iI(42437),
      Si = iI(7724);
    const Ti = "AtFloatingSpot",
      di = "--floating-stick-size";

    function ai(II, JI, iI, pI) {
      II.style.display = "";
      const rI = II.offsetWidth,
        mI = II.offsetHeight,
        EI = Math.min(Math.max((JI.left + JI.right) / 2 - rI / 2, 8), window.innerWidth - 8 - rI);
      let gI = JI.top - iI - mI;
      const wI = [...pI].sort(((II, JI) => JI.top - II.top));
      for (const MI of wI) EI < MI.right && EI + rI > MI.left && gI < MI.bottom && gI + mI > MI.top && (gI = MI.top - 8 - mI);
      return gI < 8 ? (II.style.display = "none", null) : (II.style.transform = `translate(${EI-JI.left}px, ${gI-JI.top}px)`, {
        left: EI,
        top: gI,
        right: EI + rI,
        bottom: gI + mI
      })
    }

    function Oi(II) {
      const JI = [];
      for (const iI of document.querySelectorAll(II)) {
        const II = iI.getBoundingClientRect();
        II.width > 0 && "visible" === getComputedStyle(iI).visibility && JI.push(II)
      }
      return JI
    }

    function Yi(II, JI) {
      return II.clientX >= JI.left - 8 && II.clientX <= JI.right + 8 && II.clientY >= JI.top - 8 && II.clientY <= JI.bottom + 8
    }
    var Ri = iI(12527);
    const Qi = 1e3;
    class Ui {
      constructor(II) {
        this.deps = II, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(II) {
        II && "armed" === this.phase ? this.setPhase("ready") : II || "ready" !== this.phase || this.setPhase("armed")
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
      hold(II, JI) {
        this.suspended || (this.offered ? JI || this.setPhase("idle") : II && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), Qi)) : II || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(II) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const JI = this.phase;
        this.phase = II, this.deps.onPhase(II, JI)
      }
    }
    const li = 25 * Math.PI / 180,
      vi = 45 * Math.PI / 180;
    class zi extends Ui {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(II, JI, iI) {
        this.speed = iI;
        const pI = Math.hypot(II, JI),
          rI = pI > 0 ? Math.acos(Math.min(1, -JI / pI)) : Math.PI;
        this.hold(pI >= .8 && rI <= li, pI >= .5 && rI <= vi)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var Bi = iI(4437);

    function Ip(II) {
      return II.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const Jp = (0, rI.forwardRef)((function(II, JI) {
      let {
        className: iI
      } = II;
      const pI = "round" === (0, Bi.db)().hudShape;
      return (0, uI.jsx)("svg", {
        className: iI,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, uI.jsx)("rect", {
          ref: JI,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: pI ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var ip = iI(1680);

    function pp(II, JI) {
      const iI = (0, rI.useRef)(JI);
      iI.current = JI;
      const pI = (0, rI.useRef)(II);
      pI.current = II, (0, rI.useEffect)((() => {
        if (!II) return;
        const JI = II => {
            iI.current(II)
          },
          pI = () => {
            "hidden" === document.visibilityState && JI({
              cause: "hidden"
            })
          },
          rI = () => {
            JI({
              cause: "blur"
            })
          };
        let mI = window.innerWidth;
        const EI = () => {
            const II = window.innerWidth !== mI;
            mI = window.innerWidth, JI({
              cause: "resize",
              widthChanged: II
            })
          },
          gI = (0, ip.o)((II => {
            let {
              keepsMovement: iI
            } = II;
            JI({
              cause: "unlock",
              keepsMovement: iI
            })
          }));
        return document.addEventListener("visibilitychange", pI), window.addEventListener("blur", rI), window.addEventListener("resize", EI), () => {
          gI(), document.removeEventListener("visibilitychange", pI), window.removeEventListener("blur", rI), window.removeEventListener("resize", EI)
        }
      }), [II]), (0, UI.e)("localPlayerAliveSet", (() => {
        pI.current && iI.current({
          cause: "aliveSet"
        })
      }))
    }

    function rp(II, JI) {
      const iI = (0, rI.useRef)(null),
        pI = (0, rI.useRef)(JI);
      return pI.current = JI, (0, rI.useEffect)((() => {
        if (!II) return;
        const {
          create: JI,
          elementRef: rI,
          ringRef: mI,
          classPrefix: EI
        } = pI.current, gI = {
          charging: `${EI}Charging`,
          armed: `${EI}Armed`,
          ready: `${EI}Ready`,
          locked: `${EI}Locked`
        };
        let wI = null;
        const MI = JI({
          onPhase: (II, JI) => {
            const iI = rI.current;
            if (null !== iI) {
              for (const [JI, pI] of Object.entries(gI)) iI.classList.toggle(pI, JI === II);
              if ("charging" === II) wI = Ip(mI.current);
              else if ("idle" === II) {
                var EI;
                null === (EI = wI) || void 0 === EI || EI.cancel(), wI = null
              }
              var MI, uI;
              if ("armed" === II && "charging" === JI && pI.current.onArmed(), "ready" === II && Ri.e.play("lockReady"), "locked" === II) Ri.e.play("lockLocked"), null === (MI = (uI = pI.current).onLocked) || void 0 === MI || MI.call(uI);
              "locked" === JI && pI.current.onUnlocked()
            }
          }
        });
        return iI.current = MI, () => {
          MI.cancel(), iI.current = null
        }
      }), [II]), pp(II, (II => {
        const JI = iI.current;
        if (null === JI) return;
        const {
          keptBehindMovementPanels: rI,
          resizeEnds: mI
        } = pI.current;
        "unlock" === II.cause && II.keepsMovement && rI || "resize" === II.cause && !(mI && II.widthChanged) ? JI.suspendArming() : JI.suspend()
      })), iI
    }
    const mp = "data-joystick-tap";

    function Ep(II) {
      var JI, iI;
      const pI = null === (JI = (iI = II).closest) || void 0 === JI ? void 0 : JI.call(iI, `[${mp}]`);
      return pI instanceof HTMLElement ? pI : null
    }
    class gp {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var II, JI;
        return null !== (II = null === (JI = this.tap) || void 0 === JI ? void 0 : JI.id) && void 0 !== II ? II : null
      }
      land(II, JI) {
        null === this.tap && (this.tap = {
          key: II,
          id: JI.identifier,
          x: JI.clientX,
          y: JI.clientY
        }, (0, cJ.m)(II, !0))
      }
      slidFrom(II) {
        const JI = this.tap,
          iI = JI ? II.find((II => II.identifier === JI.id)) : void 0;
        return !iI || Math.hypot(iI.clientX - JI.x, iI.clientY - JI.y) <= 12 ? null : (this.end(!1), {
          identifier: JI.id,
          clientX: JI.x,
          clientY: JI.y
        })
      }
      end(II) {
        const JI = this.tap;
        JI && (this.tap = null, (0, cJ.m)(JI.key, !1), II && JI.key.click())
      }
    }
    var wp = iI(4515);

    function Mp(II, JI, iI) {
      const pI = function(II, JI, iI) {
        const pI = iI.map((iI => ({
            left: Math.max(0, iI.left),
            top: Math.max(0, iI.top),
            right: Math.min(II, iI.right),
            bottom: Math.min(JI, iI.bottom)
          }))).filter((II => II.right > II.left && II.bottom > II.top)),
          rI = [...new Set([0, JI, ...pI.flatMap((II => [II.top, II.bottom]))])].sort(((II, JI) => II - JI)),
          mI = [];
        for (let EI = 0; EI < rI.length - 1; EI++) {
          const JI = rI[EI],
            iI = rI[EI + 1],
            gI = pI.filter((II => II.top <= JI && II.bottom >= iI)).map((II => [II.left, II.right])).sort(((II, JI) => II[0] - JI[0]));
          let wI = 0;
          for (const [II, pI] of gI) II > wI && mI.push({
            left: wI,
            top: JI,
            right: II,
            bottom: iI
          }), wI = Math.max(wI, pI);
          wI < II && mI.push({
            left: wI,
            top: JI,
            right: II,
            bottom: iI
          })
        }
        return mI
      }(II, JI, iI);
      if (0 === pI.length) return 'path("M0 0Z")';
      if (1 === pI.length && 0 === pI[0].left && 0 === pI[0].top && pI[0].right === II && pI[0].bottom === JI) return "";
      const rI = II => Math.round(10 * II) / 10;
      return `path("${pI.map((II=>`M${rI(II.left)} ${rI(II.top)}H${rI(II.right)}V${rI(II.bottom)}H${rI(II.left)}Z`)).join("")}")`
    }

    function xp(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const rI = [],
        mI = 2 * iI / pI;
      for (let EI = 0; EI < pI; EI++) {
        const pI = JI - iI + EI * mI,
          gI = pI + mI,
          wI = Math.min(Math.max(JI, pI), gI) - JI,
          MI = Math.sqrt(Math.max(0, iI * iI - wI * wI));
        rI.push({
          left: II - MI,
          top: pI,
          right: II + MI,
          bottom: gI
        })
      }
      return rI
    }
    var kp = iI(12556);

    function ep(II) {
      const JI = II.getBoundingClientRect(),
        iI = {
          left: JI.left,
          top: JI.top,
          right: JI.right,
          bottom: JI.bottom
        },
        pI = (0, ti.k)(II);
      if (pI.whole) return [iI];
      const rI = function(II) {
          const JI = II.right - II.left,
            iI = II.bottom - II.top,
            pI = Math.min(JI, iI) / 2,
            rI = (II.left + II.right) / 2,
            mI = (II.top + II.bottom) / 2;
          return JI >= iI ? [{
            left: II.left + pI,
            top: II.top,
            right: II.right - pI,
            bottom: II.bottom
          }, ...xp(II.left + pI, mI, pI), ...xp(II.right - pI, mI, pI)] : [{
            left: II.left,
            top: II.top + pI,
            right: II.right,
            bottom: II.bottom - pI
          }, ...xp(rI, II.top + pI, pI), ...xp(rI, II.bottom - pI, pI)]
        }(iI),
        mI = pI.keyBox;
      if (mI) {
        const II = (iI.left + iI.right) / 2,
          JI = (iI.top + iI.bottom) / 2;
        rI.push({
          left: II - mI.width / 2,
          top: JI - mI.height / 2,
          right: II + mI.width / 2,
          bottom: JI + mI.height / 2
        })
      }
      return rI
    }

    function Pp(II) {
      const JI = II.getBoundingClientRect();
      return 0 === JI.width && 0 === JI.height || "visible" !== getComputedStyle(II).visibility ? [] : [(0, kp.t)(JI, 44)]
    }

    function Dp(II, JI) {
      (0, rI.useEffect)((() => {
        const iI = II.current;
        if (!JI || !iI) return;
        const pI = () => {
          const II = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            JI = II.find((II => II.classList.contains("TouchInteractHit")));
          JI !== rI && (rI && mI.unobserve(rI), rI = JI, JI && mI.observe(JI));
          const pI = Array.from(document.querySelectorAll(qJ.c)),
            EI = [...II.flatMap((II => ep(II))), ...pI.flatMap(Pp)],
            gI = function(II, JI) {
              const iI = JI.map((JI => ({
                left: JI.left - II.left,
                top: JI.top - II.top,
                right: JI.right - II.left,
                bottom: JI.bottom - II.top
              })));
              return Mp(Math.ceil(II.width), Math.ceil(II.height), iI)
            }(iI.getBoundingClientRect(), EI);
          iI.style.clipPath !== gI && (iI.style.clipPath = gI)
        };
        let rI;
        const mI = new ResizeObserver((() => {
          pI()
        }));
        pI(), mI.observe(iI);
        const EI = iI.closest(".InGameUi"),
          gI = new MutationObserver(pI);
        EI && gI.observe(EI, {
          attributes: !0,
          attributeFilter: ["class", Di.h]
        });
        const wI = [(0, eI.r)(DJ.e, pI), (0, eI.r)(qJ.t, pI), (0, eI.r)(qJ.g, pI)];
        return () => {
          mI.disconnect(), gI.disconnect();
          for (const II of wI) II();
          iI.style.clipPath = ""
        }
      }), [II, JI])
    }
    var Lp = iI(6945);

    function Xp(II) {
      let {
        onMove: JI,
        mode: iI,
        speedCurve: pI,
        autorun: mI = !1,
        keys: EI
      } = II;
      const gI = (0, rI.useRef)(null),
        wI = (0, rI.useRef)(null),
        MI = (0, rI.useRef)(null),
        xI = (0, rI.useRef)(null),
        kI = (0, rI.useRef)(null),
        DI = (0, rI.useRef)(null),
        LI = (0, rI.useRef)(new gp).current,
        XI = (0, rI.useRef)(null),
        HI = (0, rI.useRef)(null),
        qI = (0, rI.useRef)(null),
        ZI = (0, rI.useRef)(!1),
        KI = (0, rI.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: cI
        } = (0, yI.D)(),
        nI = (0, Lp.u)(iI),
        CI = (0, hI.o)(["notchSize"]).notchSize,
        FI = CI.left,
        NI = (0, rI.useRef)(16),
        AI = (0, wp.e)(),
        [VI, bI, WI] = "pinned" === iI ? (0, Bi.n)("joystick") : (0, Bi.F)(AI.hudElements, "joystick"),
        GI = "pinned" === iI ? null : AI.hudSafe,
        jI = Math.max(Lp.m, Lp.q * WI);
      Dp(wI, "pinned" !== iI);
      const oI = function(II, JI, iI, pI, mI) {
        const EI = (0, rI.useRef)(null),
          gI = () => {
            clearInterval(EI.current), EI.current = null
          },
          wI = rp(II, {
            create: II => new zi(II),
            elementRef: JI,
            ringRef: iI,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: mI,
            onLocked: () => {
              EI.current = setInterval((() => {
                PI.gameBridge.lookup("dropAhead", null) && (Ri.e.play("autorunLedgeStop"), wI.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              gI(), pI()
            }
          });
        return (0, rI.useEffect)((() => gI), []), wI
      }(mI, MI, XI, (() => {
        RI(), YI()
      }), (() => {
        sI(), null === qI.current && oI.current.suspend()
      }));

      function sI() {
        const II = MI.current.getBoundingClientRect();
        qI.current = ai(HI.current, II, 80, Oi(`.TouchInventoryKey, .TouchSprintKey, ${qJ.c}`)), ZI.current = null !== qI.current && Yi(KI.current, qI.current)
      }

      function tI() {
        const {
          innerWidth: II,
          innerHeight: JI
        } = window, iI = (0, qJ.F)(GI, II, JI, (0, qJ.J)(CI, II, JI), NI.current);
        return {
          left: iI[3],
          bottom: iI[2]
        }
      }

      function SI() {
        const {
          innerWidth: II,
          innerHeight: JI
        } = window, iI = tI(), pI = FI * II / 100 + iI.left, rI = gI.current.offsetHeight || JI, mI = ((0, ZJ.j)(II, JI) ? Lp.h : Lp.d) + iI.bottom;
        return {
          x: Math.min(II - jI, Math.max(jI, pI + Lp.l + VI * II)),
          y: Math.min(rI - jI, Math.max(jI, rI - mI + bI * rI))
        }
      }

      function TI(II) {
        MI.current.style.transform = `translate(${II.x-jI}px, ${II.y-jI}px)`
      }

      function dI(II) {
        const JI = MI.current;
        JI.classList.add("Resting"), JI.classList.remove("AutorunHome"), JI.classList.toggle("Returning", II), JI.style.display = "fixed_hidden" === iI ? "none" : "block", TI(SI())
      }

      function aI() {
        var II;
        if (null !== (II = oI.current) && void 0 !== II && II.locked) {
          const II = MI.current;
          II.classList.remove("Resting", "Returning"), II.classList.add("AutorunHome"), II.style.display = "block", TI(SI())
        } else dI(!1)
      }
      const OI = (0, rI.useRef)({
        rehomeFixed: aI,
        release: QI
      });

      function YI() {
        nI ? dI("fixed_shown" === iI) : "floating" === iI && (MI.current.style.display = "none"), JI({
          x: 0,
          y: 0
        })
      }

      function RI() {
        DI.current = null, kI.current = null, MI.current.classList.remove("Held"), xI.current.style.transform = "translate(-50%, -50%)"
      }

      function QI(II) {
        RI();
        const iI = oI.current;
        II && null !== iI && void 0 !== iI && iI.lift() ? JI({
          x: 0,
          y: -iI.lockedSpeed
        }) : (null === iI || void 0 === iI || iI.cancel(), YI())
      }

      function UI(II) {
        var JI;
        if (null === (JI = oI.current) || void 0 === JI || JI.startTouch(), MI.current.classList.add("Held"), MI.current.classList.remove(Ti), "pinned" === iI) {
          const II = MI.current.getBoundingClientRect();
          kI.current = {
            x: II.left + II.width / 2,
            y: II.top + II.height / 2
          }
        } else {
          kI.current = {
            x: II.clientX,
            y: II.clientY
          }, MI.current.classList.remove("Resting", "Returning", "AutorunHome"), MI.current.style.display = "block";
          const JI = gI.current.getBoundingClientRect();
          TI({
            x: II.clientX - JI.left,
            y: II.clientY - JI.top
          }), mI && (KI.current = {
            clientX: II.clientX,
            clientY: II.clientY
          }, sI())
        }
      }

      function lI(II) {
        const iI = LI.slidFrom(Array.from(II.touches));
        iI && null === DI.current && (DI.current = iI.identifier, UI(iI));
        const rI = Array.from(II.touches).find((II => II.identifier === DI.current));
        if (null === kI.current || null === DI.current || (0, eJ.G)(rI)) return;
        const mI = oI.current,
          EI = rI.clientX - kI.current.x,
          gI = rI.clientY - kI.current.y,
          wI = Math.hypot(EI, gI),
          MI = wI > 0 ? Math.min(1, jI / wI) : 0,
          uI = EI * MI,
          eI = gI * MI,
          PI = Math.hypot(uI, eI) / jI,
          XI = pI && PI > 0 ? pI(PI) / PI : 1;
        xI.current.style.transform = `translate(calc(-50% + ${uI}px), calc(-50% + ${eI}px))`;
        const HI = uI / jI,
          hI = eI / jI;
        if (JI({
            x: HI * XI,
            y: hI * XI
          }), null !== mI && null !== qI.current) {
          mI.move(HI, hI, PI * XI), KI.current = {
            clientX: rI.clientX,
            clientY: rI.clientY
          };
          const II = ZI.current;
          ZI.current = Yi(rI, qI.current), ZI.current !== II && mI.target(ZI.current)
        }
      }
      return OI.current = {
          rehomeFixed: aI,
          release: QI
        }, (0, rI.useLayoutEffect)((() => {
          if (!nI) return;
          const II = () => {
            NI.current = (0, qJ.O)(document)
          };
          II(), null === DI.current && OI.current.rehomeFixed();
          const JI = () => {
              II(), null === DI.current && OI.current.rehomeFixed()
            },
            iI = new ResizeObserver(JI);
          iI.observe(gI.current);
          const pI = (0, eI.r)(qJ.g, JI),
            rI = MI.current;
          return () => {
            iI.disconnect(), pI(), rI.classList.remove("Resting", "Returning", "AutorunHome"), null === DI.current && (rI.style.display = "", rI.style.transform = "")
          }
        }), [nI, iI, CI, VI, bI, jI, GI]),
        function(II, JI, iI) {
          (0, rI.useLayoutEffect)((() => {
            const pI = II.current;
            if (pI.classList.toggle(Ti, "floating" === JI && "" === pI.style.display), "floating" !== JI) return;
            const rI = document.documentElement.style;
            return rI.setProperty(di, 2 * iI + "px"), () => {
              rI.removeProperty(di)
            }
          }), [II, JI, iI])
        }(MI, iI, jI), (0, rI.useEffect)((() => {
          const II = (II, JI) => void 0 === JI || null === JI || Array.from(II.touches).some((II => II.identifier === JI)) ? null : {
              lifted: "touchend" === II.type && Array.from(II.changedTouches).some((II => II.identifier === JI))
            },
            JI = JI => {
              const iI = II(JI, DI.current);
              iI && OI.current.release(iI.lifted);
              const pI = II(JI, LI.touchId);
              pI && LI.end(pI.lifted)
            },
            iI = () => {
              null !== DI.current && OI.current.release(!1), LI.end(!1)
            },
            pI = () => {
              "hidden" === document.visibilityState && iI()
            };
          document.addEventListener("touchstart", JI, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", JI, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", JI, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", JI, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", iI), document.addEventListener("visibilitychange", pI);
          const rI = (0, ip.o)((II => {
            let {
              keepsMovement: JI
            } = II;
            JI || iI()
          }));
          return () => {
            rI(), document.removeEventListener("touchstart", JI, {
              capture: !0
            }), document.removeEventListener("touchmove", JI, {
              capture: !0
            }), document.removeEventListener("touchend", JI, {
              capture: !0
            }), document.removeEventListener("touchcancel", JI, {
              capture: !0
            }), window.removeEventListener("blur", iI), document.removeEventListener("visibilitychange", pI)
          }
        }), []), (0, rI.useEffect)((() => {
          const II = gI.current,
            JI = II => {
              II.preventDefault()
            };
          return II.addEventListener("touchstart", JI, {
            passive: !1
          }), () => {
            II.removeEventListener("touchstart", JI)
          }
        }), []), (0, uI.jsxs)("div", {
          ref: gI,
          className: "JoystickZone",
          style: nI && (VI > 0 || WI > 1 || tI().left > 0) ? {
            width: `max(35vw, calc(${FI+100*VI}vw + ${tI().left+Lp.l+jI+24}px))`
          } : void 0,
          onTouchStart: function(II) {
            const JI = Array.from(II.changedTouches).filter((II => {
              var JI;
              return null === (JI = gI.current) || void 0 === JI ? void 0 : JI.contains(II.target)
            }));
            for (const pI of JI) {
              const II = Ep(pI.target);
              II && LI.land(II, pI)
            }
            const iI = JI.find((II => null === Ep(II.target)));
            iI && null === DI.current && (DI.current = iI.identifier, UI(iI), lI(II))
          },
          onTouchMove: lI,
          children: [(0, uI.jsx)("div", {
            ref: wI,
            className: "JoystickTouchLayer"
          }), (0, uI.jsxs)("div", {
            ref: MI,
            className: "Joystick",
            style: {
              width: 2 * jI + "px",
              height: 2 * jI + "px",
              transform: "pinned" === iI ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, uI.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * jI + "px",
                height: 2 * jI + "px"
              }
            }), mI && (0, uI.jsxs)(uI.Fragment, {
              children: [(0, uI.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, uI.jsx)("circle", {
                  ref: XI,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, uI.jsxs)("div", {
                ref: HI,
                className: "AutorunTarget",
                children: [(0, uI.jsx)(fI.d, {
                  name: "lock"
                }), cI("settingsMenu:autoRun")]
              })]
            }), (0, uI.jsx)("div", {
              ref: xI,
              className: "JoystickKnob",
              style: {
                width: `${jI}px`,
                height: `${jI}px`
              }
            })]
          }), EI]
        })
    }
    const Hp = .35,
      qp = .22;

    function hp(II) {
      if (II < .1) return 0;
      if (II < Hp) {
        const JI = (II - .1) / (Hp - .1);
        return .06 + .16 * JI * JI
      }
      return II < .85 ? qp + .78 * (II - Hp) / .5 : 1
    }
    var Zp = iI(42442);
    class Kp extends Ui {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(II, JI) {
        this.start = {
          x: II,
          y: JI
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(II, JI, iI) {
        const pI = Math.hypot(II - this.start.x, JI - this.start.y) <= 12;
        this.moved ||= !pI;
        const rI = null !== iI && JI < this.start.y - 12 && Yi({
          clientX: II,
          clientY: JI
        }, iI);
        this.hold(!this.moved, pI || rI)
      }
    }
    var yp = iI(42450);

    function cp(II, JI) {
      return null === JI ? null : Xi(II.nativeEvent.changedTouches, JI.id)
    }

    function np(II) {
      let {
        lockable: JI
      } = II;
      const {
        t: iI
      } = (0, yI.D)(), pI = (0, rI.useRef)(!1);
      (0, Zp.n)(fi.r.Jump, pI);
      const mI = (0, rI.useRef)(null),
        EI = (0, rI.useRef)(null),
        gI = (0, rI.useRef)(null),
        wI = (0, rI.useRef)(null),
        MI = (0, rI.useRef)(null),
        xI = (0, rI.useRef)(null),
        kI = (0, rI.useRef)(!1),
        eI = (II, JI) => {
          pI.current = II, (0, si.z)(fi.r.Jump, II, JI)
        },
        PI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          pI.current && (mI.current && (0, cJ.m)(mI.current, !1), eI(!1, II))
        },
        DI = rp(JI, {
          create: II => new Kp(II),
          elementRef: mI,
          ringRef: EI,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const II = mI.current.getBoundingClientRect(),
              JI = gI.current.parentElement,
              iI = JI.getBoundingClientRect(),
              pI = {
                left: iI.left + JI.clientLeft,
                top: iI.top + JI.clientTop,
                right: iI.right - JI.clientLeft,
                bottom: iI.bottom - JI.clientTop
              };
            if (MI.current = ai(gI.current, pI, 16, Oi(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${qJ.c}`)), null === MI.current) return void DI.current.suspend();
            const rI = MI.current;
            xI.current = {
              left: Math.min(II.left, rI.left),
              top: rI.top,
              right: Math.max(II.right, rI.right),
              bottom: II.bottom
            }, kI.current = null !== wI.current && Yi({
              clientX: wI.current.x,
              clientY: wI.current.y
            }, rI)
          },
          onUnlocked: () => {
            null === wI.current && PI()
          }
        }),
        LI = II => {
          var JI;
          wI.current = null, null === (JI = DI.current) || void 0 === JI || JI.cancel(), PI(II)
        },
        XI = (0, yp.d)((() => {
          LI()
        })),
        HI = II => {
          const JI = wI.current;
          var iI;
          return null === JI ? null !== (iI = DI.current) && void 0 !== iI && iI.locked ? null : "lifted" : cp(II, JI) ? "lifted" : Hi(II.nativeEvent.touches, JI.id) ? null : "dropped"
        };
      return (0, uI.jsxs)(Zp.e, {
        ref: mI,
        slot: Zp.f.Jump,
        className: "JumpKey",
        onTouchStart: II => {
          XI.onTouchStart(II), (0, cJ.m)(II.currentTarget, !0), null === wI.current || Hi(II.nativeEvent.touches, wI.current.id) || LI();
          const JI = II.changedTouches[0];
          var iI;
          null === wI.current && JI && (wI.current = {
            id: JI.identifier,
            x: JI.clientX,
            y: JI.clientY
          }, null === (iI = DI.current) || void 0 === iI || iI.press(JI.clientX, JI.clientY));
          pI.current || eI(!0, II.nativeEvent)
        },
        onTouchMove: II => {
          const JI = wI.current,
            iI = cp(II, JI);
          if (!iI) return;
          const pI = DI.current;
          if (null === pI || void 0 === pI || pI.move(iI.clientX, iI.clientY, xI.current), null !== pI && void 0 !== pI && pI.offered) {
            const II = Yi(iI, MI.current);
            II !== kI.current && (kI.current = II, pI.target(II))
          }
          JI.x = iI.clientX, JI.y = iI.clientY
        },
        onTouchEnd: II => {
          var JI;
          XI.onTouchEnd(II);
          const iI = HI(II);
          null !== iI && ("dropped" !== iI ? (wI.current = null, null !== (JI = DI.current) && void 0 !== JI && JI.lift() ? (0, cJ.m)(II.currentTarget, !1) : PI(II.nativeEvent)) : LI(II.nativeEvent))
        },
        onTouchCancel: II => {
          XI.onTouchCancel(II), null !== HI(II) && LI(II.nativeEvent)
        },
        children: [(0, uI.jsx)(fI.d, {
          name: "arrow-up-from-line"
        }), JI && (0, uI.jsxs)(uI.Fragment, {
          children: [(0, uI.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, uI.jsx)(fI.d, {
              name: "lock"
            })
          }), (0, uI.jsx)(Jp, {
            ref: EI,
            className: "JumpLockRing"
          }), (0, uI.jsxs)("div", {
            ref: gI,
            className: "JumpLockTarget",
            children: [(0, uI.jsx)(fI.d, {
              name: "lock"
            }), iI("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var Cp = iI(2334);

    function Fp(II) {
      let {
        hidden: JI
      } = II;
      const {
        t: iI
      } = (0, yI.D)(), pI = (0, ZI.m)("useInventory"), mI = (0, rI.useRef)(null), EI = (0, rI.useRef)(null), gI = (0, rI.useRef)(null), wI = () => {
        var II;
        const JI = gI.current;
        null !== JI && (gI.current = null, clearTimeout(JI.timer), JI.ring.cancel(), JI.stopWatching(), null === (II = mI.current) || void 0 === II || II.classList.remove("DropKeyCharging"))
      }, MI = () => {
        wI(), mI.current && (0, cJ.m)(mI.current, !1)
      }, xI = II => {
        null !== gI.current && gI.current.pointerId !== II.pointerId || MI()
      };
      (0, UI.e)("hotbarSlotRequested", wI), (0, UI.e)("hotbarScrolled", wI);
      const kI = !1 !== pI;
      pp(kI, MI), (0, rI.useEffect)((() => {
        !JI && kI || MI()
      }), [JI, kI]), (0, rI.useEffect)((() => wI), []);
      const eI = (0, yp.d)(MI, {
        pressesOnPointerDown: !0
      });
      return kI ? (0, uI.jsxs)(Zp.e, {
        ref: mI,
        slot: Zp.f.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": iI("touchKeys:drop"),
        ...eI,
        onPointerDown: II => {
          (0, cJ.m)(II.currentTarget, !0), "touch" !== II.pointerType && (0, Cp.c)(II.currentTarget, II.pointerId), wI();
          const JI = II.nativeEvent;
          if (!(0, si.g)(fi.r.Drop, JI)) return;
          II.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: iI
          } = JI, pI = II => {
            II.pointerId !== iI && MI()
          };
          window.addEventListener("pointerdown", pI, {
            capture: !0
          });
          let rI = () => {};
          if (null === PI.gameBridge.untilState("hotbar")) {
            const II = PI.gameBridge.latest("hotbar").selectedSlot;
            rI = PI.gameBridge.subscribe("hotbar", (JI => {
              JI.selectedSlot !== II && MI()
            }))
          }
          const {
            isTrusted: mI
          } = JI;
          gI.current = {
            pointerId: iI,
            ring: Ip(EI.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", pI, {
                capture: !0
              }), rI()
            },
            timer: setTimeout((() => {
              wI(), (0, si.g)(fi.r.DropStack, {
                isTrusted: mI,
                timeStamp: performance.now()
              }) && Ri.e.play("lockLocked")
            }), Qi)
          }
        },
        onPointerUp: xI,
        onPointerCancel: xI,
        onPointerMove: II => {
          null !== gI.current && (gI.current.pointerId !== II.pointerId || Yi(II, II.currentTarget.getBoundingClientRect()) || MI())
        },
        children: [(0, uI.jsx)(fI.d, {
          name: "hand-holding-box"
        }), (0, uI.jsx)(Jp, {
          ref: EI,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Np = iI(12516);

    function Ap(II) {
      let {
        atHome: JI
      } = II;
      const {
        t: iI
      } = (0, yI.D)(), pI = (0, Np.m)((0, ZI.m)("runningSpeed"), (0, ZI.m)("walkingSpeed")), mI = (0, Bi.v)((0, wp.e)().hudElements, "sprint"), gI = (0, wI.h)(Np.e, (0, Np.i)()), MI = (0, VJ.e)();
      return (0, rI.useEffect)((() => {
        pI && !mI || (0, Np.j)(!0)
      }), [pI, mI]), (0, rI.useEffect)((() => () => {
        (0, Np.j)(!0)
      }), []), !pI || MI ? null : (0, uI.jsx)("div", {
        className: EI()("TouchSprintHit", {
          AtHome: JI
        }),
        role: "switch",
        "aria-checked": gI,
        "aria-label": iI("touchKeys:sprint"),
        [mp]: "",
        onClick: () => {
          (0, Np.j)(!(0, Np.i)())
        },
        children: (0, uI.jsx)("div", {
          className: EI()("TouchKey TouchSprintKey", {
            Lit: gI
          }),
          children: (0, uI.jsx)(fI.d, {
            name: gI ? "person-running" : "person-walking"
          })
        })
      })
    }
    const Vp = new WeakMap;
    class bp {
      constructor(II) {
        this.zones = II, this.followed = new Map, this.onStart = II => {
          if (this.releaseMissing(II.touches), II.target instanceof HTMLCanvasElement)
            for (let iI = 0; iI < II.changedTouches.length; iI++) {
              var JI;
              const {
                identifier: pI,
                clientX: rI,
                clientY: mI
              } = II.changedTouches[iI];
              this.release(pI);
              const EI = this.zones.hitZone(rI, mI);
              if (!EI) continue;
              const {
                key: gI
              } = EI;
              null === (JI = Vp.get(gI)) || void 0 === JI || JI.cancel();
              const wI = {
                hit: EI.element,
                key: gI,
                x: EI.x,
                y: EI.y,
                reach: .6 * EI.radius
              };
              this.followed.set(pI, wI), (0, cJ.m)(EI.element, !0), Wp(wI, rI, mI)
            }
        }, this.onMove = II => {
          this.releaseMissing(II.touches);
          for (let JI = 0; JI < II.changedTouches.length; JI++) {
            const {
              identifier: iI,
              clientX: pI,
              clientY: rI
            } = II.changedTouches[JI], mI = this.followed.get(iI);
            mI && Wp(mI, pI, rI)
          }
        }, this.onEnd = II => {
          for (let JI = 0; JI < II.changedTouches.length; JI++) this.release(II.changedTouches[JI].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const II = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, II), document.addEventListener("touchmove", this.onMove, II), document.addEventListener("touchend", this.onEnd, II), document.addEventListener("touchcancel", this.onEnd, II), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(II) {
        for (const JI of [...this.followed.keys()]) Hi(II, JI) || this.release(JI)
      }
      releaseAll() {
        for (const II of [...this.followed.keys()]) this.release(II)
      }
      release(II) {
        const JI = this.followed.get(II);
        if (!JI) return;
        this.followed.delete(II);
        for (const rI of this.followed.values())
          if (rI.key === JI.key) return;
        (0, cJ.m)(JI.hit, !1);
        const {
          key: iI
        } = JI, pI = iI.style.translate;
        iI.style.translate = "", pI && Vp.set(iI, iI.animate({
          translate: [pI, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function Wp(II, JI, iI) {
      let {
        key: pI,
        x: rI,
        y: mI,
        reach: EI
      } = II;
      const gI = JI - rI,
        wI = iI - mI,
        MI = Math.min(1, EI / (Math.hypot(gI, wI) || 1));
      pI.style.translate = `${gI*MI}px ${wI*MI}px`
    }
    var Gp = iI(2048),
      jp = iI(1857);
    const op = "threeFingerHintShown",
      fp = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let sp = 0,
      tp = !1;

    function Sp() {
      const II = new Set;
      let JI = -1 / 0,
        iI = -1 / 0,
        pI = null,
        rI = 0;
      const mI = () => {
          II.clear()
        },
        EI = mI => {
          if (mI.touches.length > 0) return;
          for (let JI = 0; JI < mI.changedTouches.length; JI++) II.add(mI.changedTouches[JI].identifier);
          const EI = II.size;
          if (EI < 3 || !(0, ip.y)()) return;
          if (rI = EI, null !== pI) return;
          const gI = performance.now(),
            wI = JI >= gI - 200;
          pI = setTimeout((() => {
            if (pI = null, !(0, ip.y)()) return;
            const II = iI >= gI - 200 || document.hidden;
            ! function(II, JI) {
              var iI;
              const pI = (0, gi.getOperatingSystem)();
              sp < 5 && (sp++, (0, Gp.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === JI ? `${pI}:${II}` : `${pI}:${II}:${JI}`
              })), null === JI && (tp || !0 === KI.g.getItem(op) || (tp = !0, KI.g.setItem(op, !0), jp.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (iI = fp[pI]) && void 0 !== iI ? iI : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(rI, II ? "hide" : wI ? "blur" : null)
          }), 500)
        },
        gI = () => {
          iI = performance.now()
        },
        wI = () => {
          JI = performance.now()
        },
        MI = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", mI, MI), document.addEventListener("touchcancel", EI, MI), document.addEventListener("visibilitychange", gI), window.addEventListener("blur", wI), window.addEventListener("resize", gI), window.addEventListener("orientationchange", gI), () => {
        document.removeEventListener("touchstart", mI, MI), document.removeEventListener("touchcancel", EI, MI), document.removeEventListener("visibilitychange", gI), window.removeEventListener("blur", wI), window.removeEventListener("resize", gI), window.removeEventListener("orientationchange", gI), null !== pI && clearTimeout(pI)
      }
    }
    const Tp = () => {
      const II = (0, AJ.l)(),
        JI = (0, zI.E)(),
        iI = (0, OI.j)();
      return II || JI || iI
    };

    function dp(II) {
      (0, ti.s)(II.x, II.y), 0 === II.x && 0 === II.y || eI.p.Mx("stickMoved")
    }
    const ap = (0, rI.memo)((function() {
        const II = Tp(),
          JI = (0, VJ.e)(),
          {
            joystickMode: iI,
            touchSpeedCurve: pI,
            autorun: mI
          } = (0, hI.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, rI.useEffect)((() => ((0, Si.i)(fi.t.TouchControls, fi.t.TouchControls), () => {
          (0, Si.i)(fi.t.TouchControls, 0), (0, ti.s)(0, 0)
        })), []), (0, rI.useEffect)(Sp, []), (0, uI.jsx)("div", {
          className: EI()("TouchMovementWrapper", {
            Hidden: II,
            UnderInventory: JI
          }),
          "data-camera-keeper": "",
          children: (0, uI.jsx)(Xp, {
            onMove: dp,
            mode: iI,
            speedCurve: pI ? hp : void 0,
            autorun: mI,
            keys: (0, uI.jsx)(Ap, {
              atHome: !(0, Lp.u)(iI)
            })
          })
        })
      })),
      Op = (0, rI.memo)((function() {
        const II = Tp(),
          JI = (0, VJ.e)(),
          iI = II || JI,
          {
            clientEscMenuOptions: pI
          } = (0, hI.o)(["clientEscMenuOptions"]),
          mI = pI.touchActionButtons;
        (0, rI.useEffect)((() => new bp(ti.o).start()), []), (0, rI.useEffect)((() => {
          eI.p.Mx(DJ.e)
        }), [iI]);
        const gI = (0, rI.useRef)(null),
          wI = (0, HJ.g)(mI, gI);
        return (0, uI.jsxs)("div", {
          ref: gI,
          className: EI()("TouchComponentsButtons", {
            Hidden: iI
          }),
          "data-camera-keeper": "",
          children: [(0, uI.jsx)(np, {
            lockable: pI.jumpLock && !iI
          }), (0, uI.jsx)(pr, {
            hidden: iI,
            actionButtons: mI,
            contextSlots: wI
          }), (0, uI.jsx)(Yp, {}), (0, uI.jsx)(Rp, {}), (0, uI.jsx)(Fp, {
            hidden: iI
          })]
        })
      }));

    function Yp() {
      const II = (0, ZI.m)("canCrouch"),
        JI = (0, UI.n)("crouching"),
        {
          keyRef: iI,
          handlers: pI
        } = (0, Zp.l)(fi.r.Crouch, !1 !== II);
      return !1 === II ? null : (0, uI.jsx)(Zp.e, {
        ref: iI,
        slot: Zp.f.Crouch,
        className: "CrouchKey",
        lit: JI,
        ...pI,
        children: (0, uI.jsx)(fI.d, {
          name: "arrow-down-to-line"
        })
      })
    }

    function Rp() {
      const {
        t: II
      } = (0, yI.D)(), JI = (0, ZI.m)("canUseZoomKey"), {
        keyRef: iI,
        handlers: pI
      } = (0, Zp.l)(fi.r.Zoom, !1 !== JI);
      return !1 === JI ? null : (0, uI.jsx)(Zp.e, {
        ref: iI,
        slot: Zp.f.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": II("touchKeys:zoom"),
        ...pI,
        children: (0, uI.jsx)(fI.d, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const Qp = [{
        icon: "arrows-rotate"
      }],
      Up = [{
        icon: "Arrow"
      }],
      lp = [{
        icon: "crosshairs"
      }],
      vp = [{
        icon: "swords"
      }],
      zp = [{
        icon: "hand-back-point-up"
      }],
      Bp = [{
        icon: "Firecracker"
      }];

    function Ir(II, JI, iI, pI) {
      return {
        id: JSON.stringify(JI),
        render: rI => (0, uI.jsx)(rr, {
          code: II,
          slot: rI,
          icon: JI,
          label: pI,
          hidden: iI
        })
      }
    }

    function Jr(II, JI) {
      return {
        id: "fly",
        render: iI => (0, uI.jsx)(ir, {
          slot: iI,
          flying: II,
          label: JI
        })
      }
    }

    function ir(II) {
      let {
        slot: JI,
        flying: iI,
        label: pI
      } = II;
      return (0, uI.jsx)(Zp.e, {
        slot: JI,
        className: "FlyKey",
        lit: iI,
        label: pI,
        ...(0, Zp.k)(((II, JI) => {
          (0, si.z)(fi.r.Fly, II, JI)
        })),
        children: (0, uI.jsx)(fI.d, {
          name: "feather-pointed"
        })
      })
    }

    function pr(II) {
      var JI, iI, pI, rI, mI, EI;
      let {
        hidden: gI,
        actionButtons: wI,
        contextSlots: MI
      } = II;
      const {
        t: xI
      } = (0, yI.D)(), {
        gun: kI,
        aimable: eI,
        chargeName: PI,
        dashName: DI
      } = (0, UI.n)("heldItemAim"), LI = (0, UI.n)("gliderBoostFuel"), {
        canFly: XI,
        flying: HI
      } = (0, UI.n)("flight"), qI = (0, ZI.m)("touchscreenActionButton"), hI = (0, Bi.v)((0, wp.e)().hudElements, "extra"), KI = kI ? Qp : qI, cI = eI ? {
        icon: Up,
        label: xI("touchKeys:aim")
      } : null, nI = null !== PI ? {
        icon: [{
          icon: PI
        }]
      } : null, CI = null !== DI ? {
        icon: [{
          icon: DI
        }],
        label: xI("touchKeys:dash"),
        zone: ti.d.Use
      } : null, FI = kI && cI ? {
        icon: vp,
        label: xI("touchKeys:fire")
      } : null, NI = null !== (JI = null !== (iI = null !== FI && void 0 !== FI ? FI : cI) && void 0 !== iI ? iI : nI) && void 0 !== JI ? JI : CI, AI = null !== (pI = null === (rI = null !== (mI = null !== nI && void 0 !== nI ? nI : cI) && void 0 !== mI ? mI : CI) || void 0 === rI ? void 0 : rI.icon) && void 0 !== pI ? pI : zp, VI = [!wI && NI ? Ir(null !== (EI = NI.zone) && void 0 !== EI ? EI : ti.d.Action2, NI.icon, gI, NI.label) : null, kI ? Ir(ti.d.Action3, lp, gI, xI("touchKeys:scope")) : null, XI ? Jr(HI, xI("touchKeys:fly")) : null];
      return (0, uI.jsxs)(uI.Fragment, {
        children: [KI && (0, uI.jsx)(rr, {
          code: ti.d.Action1,
          slot: Zp.f.Game,
          icon: KI,
          label: kI ? xI("touchKeys:reload") : void 0,
          hidden: gI
        }, JSON.stringify(KI)), wI && (0, uI.jsxs)(uI.Fragment, {
          children: [(0, uI.jsx)(rr, {
            code: ti.d.Attack,
            slot: Zp.f.Attack,
            icon: vp,
            name: xI("touchKeys:attack"),
            hidden: gI
          }), (!kI || hI) && (0, uI.jsx)(rr, {
            code: ti.d.Use,
            slot: Zp.f.Use,
            icon: AI,
            name: xI("touchKeys:use"),
            hidden: gI
          })]
        }), (0, Zp.j)(VI, MI), LI > 0 && (0, uI.jsx)(rr, {
          code: ti.d.Boost,
          slot: Zp.f.Context,
          className: "BoostKey",
          icon: Bp,
          label: xI("touchKeys:boost", {
            fuel: LI > 99 ? "99+" : LI
          }),
          hidden: gI
        })]
      })
    }

    function rr(II) {
      let {
        code: JI,
        slot: iI,
        icon: pI,
        label: rI,
        name: mI,
        hidden: gI,
        className: wI
      } = II;
      const xI = (0, Zp.p)(JI, gI);
      return (0, uI.jsx)(Zp.e, {
        ref: xI,
        slot: iI,
        className: EI()("TouchActionKey", wI),
        canvasZone: !0,
        label: rI,
        role: void 0 !== mI ? "img" : void 0,
        "aria-label": mI,
        children: (0, uI.jsx)(MI.c, {
          text: pI
        })
      })
    }
    var mr = iI(4076),
      Er = iI(1167),
      gr = iI(42257),
      wr = iI(1497),
      Mr = iI.n(wr);

    function ur(II) {
      return "string" === typeof II ? II : "str" in II && "string" === typeof II.str ? II.str : null
    }

    function xr(II) {
      let JI = null,
        iI = !1;
      for (let mI = 0; mI < II.length; mI++) {
        const EI = ur(II[mI]);
        if (null === EI) continue;
        const gI = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(EI);
        if (null !== JI || null === gI && /\d/.test(EI)) return null;
        if (null !== gI && (iI || gI[1].includes("+"))) {
          var pI, rI;
          const II = null !== (pI = null === (rI = gI[3]) || void 0 === rI ? void 0 : rI.length) && void 0 !== pI ? pI : 0;
          JI = {
            part: mI,
            before: gI[1],
            amount: Number(0 === II ? gI[2] : `${gI[2]}.${gI[3]}`),
            decimals: II
          }
        }
        iI ||= EI.includes("+")
      }
      return JI
    }

    function kr(II) {
      return "string" === typeof II ? "" : {
        ...II,
        str: ""
      }
    }

    function er(II, JI) {
      const iI = xr(II),
        pI = xr(JI);
      if (null === iI || null === pI || II.length !== JI.length || iI.part !== pI.part || iI.before !== pI.before) return null;
      if (!II.every(((II, pI) => pI === iI.part ? Mr()(kr(II), kr(JI[pI])) : Mr()(II, JI[pI])))) return null;
      const rI = Math.max(iI.decimals, pI.decimals);
      if (rI > 20) return null;
      const mI = (iI.amount + pI.amount).toFixed(rI);
      if (Number(mI) > Number.MAX_SAFE_INTEGER) return null;
      const EI = `${iI.before}${0===rI?mI:mI.replace(/\.?0+$/,"")} XP`;
      return II.map(((II, JI) => JI !== iI.part ? II : "string" === typeof II ? EI : {
        ...II,
        str: EI
      }))
    }

    function Pr(II) {
      return null !== xr(II)
    }
    const Dr = (0, rI.memo)((function() {
      (0, FI.e)();
      const II = (0, rI.useRef)([]),
        JI = (0, SI.b)(),
        iI = (0, rI.useRef)(0),
        pI = (0, rI.useRef)(0),
        mI = (0, rI.useRef)([]),
        EI = (0, rI.useRef)(null);

      function gI(JI) {
        II.current = II.current.filter((II => II.id !== JI))
      }

      function xI(iI, pI, rI, mI, EI) {
        if (EI && Pr(iI)) {
          const JI = II.current.filter((II => II.isMessage && Pr(II.content)));
          JI.length >= 6 && (clearTimeout(JI[0].removeTimeout), gI(JI[0].id))
        }
        const wI = (0, Er.e)(),
          MI = setTimeout((() => {
            gI(wI), JI()
          }), mI);
        PI.gameBridge.send("recordFlyingMiddleText", {
          content: iI,
          pI: pI,
          angle: rI,
          rI: mI
        }), II.current.push({
          id: wI,
          content: iI,
          pI: pI,
          rI: mI,
          removeTimeout: MI,
          angle: rI,
          isMessage: EI
        }), JI()
      }
      return (0, UI.e)("shotDamageToShow", (II => {
        let {
          damage: JI,
          wasCrit: iI,
          distance: pI
        } = II;
        const rI = -Math.PI / 4 + Math.random() * Math.PI / 2;
        xI(iI ? [{
          str: JI.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [JI.toString()], pI, rI, 1e3, !1)
      })), (0, wI.d)("flyingMiddleMessage", (II => {
        let {
          content: JI,
          pI: rI,
          rI: gI
        } = II, wI = !1;
        for (let iI = mI.current.length - 1; iI >= 0 && !wI; iI--) {
          const II = mI.current[iI],
            pI = II.pI === rI && II.rI === gI ? er(II.content, JI) : null;
          null !== pI && (II.content = pI, wI = !0)
        }
        wI || mI.current.push({
          content: JI,
          pI: rI,
          rI: gI
        });
        const MI = () => {
          const {
            content: II,
            pI: JI,
            rI: rI
          } = mI.current.shift(), EI = function(II) {
            const JI = -Math.PI / 4,
              iI = Math.PI / 4,
              pI = iI - JI,
              rI = (1 + Math.sqrt(5)) / 2,
              mI = 2 * Math.PI / (rI * rI);
            let EI = II + mI;
            for (; EI > iI;) EI -= pI;
            for (; EI < JI;) EI += pI;
            const gI = Math.PI / 6;
            if (Math.abs(EI - II) < gI) {
              EI = II + (Math.sign(EI - II) || 1) * gI, EI > iI && (EI = II - gI), EI < JI && (EI = II + gI)
            }
            return EI
          }(pI.current);
          pI.current = EI, iI.current = Date.now(), xI(II, JI, EI, rI, !0)
        };
        if (!EI.current) {
          const II = () => {
            mI.current.length > 0 && MI(), 0 === mI.current.length && (clearInterval(EI.current), EI.current = null)
          };
          EI.current = setInterval(II, 200), iI.current + 200 < Date.now() && II()
        }
        for (; mI.current.length > 4;) MI()
      })), (0, wI.d)("forceFlyingMiddleMessage", (II => {
        let {
          content: JI,
          pI: iI,
          angle: pI,
          rI: rI
        } = II;
        xI(JI, iI, pI, rI, !0)
      })), (0, rI.useEffect)((() => () => {
        clearInterval(EI.current), EI.current = null;
        for (const JI of II.current) clearTimeout(JI.removeTimeout)
      }), []), (0, gr.f)(II.current.some((II => II.isMessage))), (0, uI.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: II.current.map((II => {
          const {
            id: JI,
            content: iI,
            pI: pI,
            rI: rI,
            angle: mI
          } = II;
          return II.pos || (II.pos = function(II, JI) {
            const iI = 50 / (II ** .7 * .35);
            return {
              x: iI * Math.sin(JI),
              y: -iI * Math.cos(JI)
            }
          }(pI, mI)), (0, uI.jsx)(Lr, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: rI,
            enterActiveStyle: {
              transform: `translate(${II.pos.x}vw, ${II.pos.y}vh)`,
              transition: `transform ${rI}ms ease-out`
            },
            children: (0, uI.jsx)("div", {
              children: (0, uI.jsx)(MI.c, {
                text: iI
              })
            })
          }, JI)
        }))
      })
    }));

    function Lr(II) {
      let {
        children: JI,
        className: iI,
        classNames: pI,
        timeout: mI,
        enterActiveStyle: EI
      } = II;
      const [gI, wI] = (0, rI.useState)(!1), [MI, xI] = (0, rI.useState)(!1), kI = (0, rI.useRef)(null);
      return (0, rI.useEffect)((() => {
        wI(!0)
      }), []), (0, uI.jsx)(mr.c, {
        className: iI,
        classNames: pI || iI,
        in: gI,
        timeout: mI,
        nodeRef: kI,
        onEntering: () => {
          xI(!0)
        },
        children: (0, rI.cloneElement)(JI, {
          ref: kI,
          style: MI && EI || void 0
        })
      })
    }
    var Xr = iI(42458);

    function Hr() {
      var II, JI;
      const iI = (0, UI.n)("health"),
        pI = null !== (II = null === (JI = (0, ZI.m)("_spectatorHud")) || void 0 === JI ? void 0 : JI.watchingId) && void 0 !== II ? II : null;
      return (0, uI.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, uI.jsx)(Xr.d, {
          placement: "statBars"
        }), (0, uI.jsx)(qr, {
          actualValue: iI.shield,
          maxValue: iI.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, uI.jsx)(qr, {
          actualValue: iI.health,
          maxValue: iI.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (rI = iI.health, mI = iI.maxHealth, null !== rI && null !== mI && mI > 0 && rI > 0 && Math.ceil(rI) < .2 * mI && (0, uI.jsx)(hr, {
            health: iI.health
          }, null !== pI && void 0 !== pI ? pI : ""))
        })]
      });
      var rI, mI
    }

    function qr(II) {
      let {
        actualValue: JI,
        maxValue: iI,
        hideAtValue: pI,
        icon: rI,
        className: mI,
        outline: EI
      } = II;
      return (0, FI.h)(), null === JI || null === iI || JI === pI || iI === pI ? null : (0, uI.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, uI.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, uI.jsx)("div", {
            className: `BottomScreenStatBar ${mI}`,
            style: {
              transform: `scaleX(${Math.max(JI/iI,0)})`,
              transformOrigin: "left center"
            }
          }), (0, uI.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, uI.jsx)(fI.d, {
              name: rI
            }), ` ${Math.ceil(JI)}/${iI}`]
          })]
        }), EI]
      })
    }

    function hr(II) {
      let {
        health: JI
      } = II;
      const [iI, pI] = (0, rI.useState)({
        health: JI,
        hits: 0
      });
      return JI !== iI.health && pI({
        health: JI,
        hits: JI < iI.health ? iI.hits + 1 : iI.hits
      }), (0, uI.jsx)("div", {
        className: "LowHealthOutline"
      }, iI.hits)
    }
    var Zr = iI(39038),
      Kr = iI(7080),
      yr = iI(128),
      cr = iI(1639),
      nr = iI(5775),
      Cr = iI(2008),
      Fr = iI(1821),
      Nr = iI(6452),
      Ar = iI(3507),
      Vr = iI(2706),
      br = iI(3044),
      Wr = iI(134),
      Gr = iI(6557),
      jr = iI(870);

    function or(II, JI) {
      let {
        shownName: iI,
        lifeformType: pI
      } = II;
      return null !== iI ? iI : null !== pI ? JI(`lifeform:${(0,YI.Od)(pI)}`) : null
    }
    var fr = iI(5405),
      sr = iI(5426),
      tr = iI(6670),
      Sr = iI(5251),
      Tr = iI(5273),
      dr = iI(39366),
      ar = iI(5218);

    function Or(II) {
      let {
        config: JI,
        track: iI,
        xp: pI,
        tileState: rI
      } = II;
      const {
        t: mI
      } = (0, yI.D)(), gI = (0, HI.b)().userContext.getOwnedCosmeticPacks(), wI = (0, Sr.j)(JI, pI), MI = (0, Sr.n)(JI, pI), xI = wI < JI.tierCount ? wI + 1 : null, kI = Math.min(4, JI.tierCount), eI = Math.max(1, Math.min(wI - 1, JI.tierCount - kI + 1)), PI = null !== xI ? xI - eI : wI - eI, DI = null !== xI && xI > eI ? xI - eI : PI + 1, LI = MI.xpForNextTier - MI.xpIntoTier, XI = MI.xpForNextTier > 0 ? MI.xpIntoTier / MI.xpForNextTier : 1, qI = {
        "--road-cols": kI,
        "--road-fill": PI,
        "--road-chip": DI
      }, hI = [];
      for (let EI = 0; EI < kI; EI++) hI.push(eI + EI);
      return (0, uI.jsxs)("div", {
        className: "SeasonPassRoad",
        style: qI,
        children: [(0, uI.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, uI.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, uI.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), hI.map((II => (0, uI.jsxs)("div", {
            className: EI()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: II === xI,
              SeasonPassRoadColumnAhead: null !== xI && II > xI
            }),
            children: [(0, uI.jsx)(Tr.c, {
              reward: (0, Sr.f)(JI, {
                tier: II,
                track: iI
              }),
              tileState: rI(II),
              track: iI,
              size: "small",
              ownedSuperGems: (0, ar.i)(JI, {
                tier: II,
                track: iI
              }, gI)
            }), (0, uI.jsx)(dr.d, {
              tier: II,
              state: II === xI ? "earning" : II <= wI ? "reached" : "locked",
              progress: XI,
              size: "small"
            })]
          }, II))), null !== xI && (0, uI.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: mI("seasonPass:xpToGo", {
              xp: LI
            })
          })]
        }), eI + kI - 1 < JI.tierCount && (0, uI.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", JI.tierCount]
        })]
      })
    }
    var Yr = iI(5231);
    const Rr = (0, rI.memo)((function() {
      const {
        t: II
      } = (0, yI.D)(), JI = (0, tr.d)(), iI = (0, sr.d)("listen");
      if (null === JI || JI.seasonPassRoomXp <= 0) return null;
      const pI = "loaded" === iI.status ? iI.view : null,
        rI = pI ? pI.config : (0, Yr.b)(),
        mI = sr.c.getProvisionalXp(JI),
        EI = JI.seasonPassLifeXp > 0 ? II("seasonPass:xpThisLife", {
          xp: JI.seasonPassLifeXp
        }) : II("seasonPass:xpSinceJoined", {
          xp: JI.seasonPassRoomXp
        }),
        gI = pI ? (0, fr.i)(pI) : null;
      return (0, uI.jsxs)(cr.d, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, uI.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [EI, gI && (0, uI.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, uI.jsx)(fI.d, {
              name: "angles-up"
            }), " ", II("seasonPass:xpBoostMultiplier", {
              multiplier: gI.multiplier
            })]
          })]
        }), rI && null !== mI && (0, uI.jsx)(Qr, {
          config: rI,
          view: pI,
          xp: mI
        })]
      })
    }));

    function Qr(II) {
      var JI;
      let {
        config: iI,
        view: pI,
        xp: rI
      } = II;
      const mI = null !== pI && void 0 !== pI && pI.state.hasHyperRank ? "hyper" : "free",
        EI = pI ? {
          ...pI.state,
          xp: Math.max(rI, pI.state.xp)
        } : null;
      return (0, uI.jsx)(Or, {
        config: iI,
        track: mI,
        xp: null !== (JI = null === EI || void 0 === EI ? void 0 : EI.xp) && void 0 !== JI ? JI : rI,
        tileState: II => EI ? (0, fr.q)(iI, EI, {
          tier: II,
          track: mI
        }) : "locked"
      })
    }
    var Ur = iI(6457),
      lr = iI(6466),
      vr = iI(6003),
      zr = iI(6712);

    function Br() {
      const {
        isUiHiddenByPostMatch: II
      } = (0, hI.o)(["isUiHiddenByPostMatch"]), JI = !0 === (0, zr.i)();
      return II && JI && (0, vr.p)()
    }
    const Im = "postMatchPlayInLobby";

    function Jm() {
      eI.p.Mx(Im, null)
    }
    var im = iI(42463);
    const pm = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      rm = (0, rI.memo)((function() {
        var II, JI;
        const iI = (0, FI.e)(),
          pI = (0, DI.useNavigatePreserveSearch)(),
          {
            t: mI
          } = (0, yI.D)(),
          {
            loadingOverlayVisible: gI
          } = (0, hI.o)(["loadingOverlayVisible"]),
          MI = (0, zI.D)(),
          [xI, kI] = (0, rI.useState)(!1),
          [eI, LI] = (0, rI.useState)(!0),
          [XI, HI] = (0, rI.useState)(null),
          qI = (0, SI.b)();
        (0, wI.d)(FJ.b, qI);
        const KI = (0, FJ.y)(),
          cI = (0, FJ.s)(),
          nI = (0, im.c)(),
          CI = (0, ZI.m)("respawnButtonText"),
          NI = (0, ZI.m)("usePlayAgainButton"),
          AI = (0, ZI.m)("useRespawnButton"),
          {
            gameNameWithVariation: VI
          } = (0, UI.n)("connectedGame"),
          bI = (0, rI.useRef)(Vr.d.get("secsToRespawn")),
          WI = (0, rI.useRef)(PI.gameBridge.latest("localPlayerAlive")),
          GI = (0, rI.useRef)(Vr.d.get("secsToRespawn")),
          jI = (0, rI.useRef)(Vr.d.get("autoRespawn")),
          oI = (0, rI.useRef)(null);
        (0, rI.useEffect)((() => () => {
          clearInterval(oI.current)
        }), []);
        const sI = (0, rI.useRef)(0),
          tI = (0, rI.useRef)(0),
          [TI, dI] = (0, rI.useState)(!1),
          [aI, OI] = (0, rI.useState)(!1),
          YI = (0, rI.useRef)(!1),
          RI = (0, rI.useRef)(null),
          QI = II => {
            YI.current = II, OI(II), II || (clearTimeout(RI.current), RI.current = null)
          };
        (0, rI.useEffect)((() => () => {
          clearTimeout(RI.current)
        }), []);
        const lI = (0, rI.useRef)(null),
          vI = (0, rI.useRef)(null),
          BI = (0, rI.useRef)(null);
        (0, ZI.i)("secsToRespawn", (II => {
          console.log("Received new secsToRespawn with", II, "and current canRespawn value of ", jI.current), GI.current = II, pJ()
        })), (0, ZI.i)("autoRespawn", (II => {
          console.log("Received autorespawn", II, "current canRespawn value of ", bI.current), jI.current = II, pJ()
        }));
        const IJ = II => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", II), II || sI.current++, WI.current = II, pJ()
        };
        (0, UI.e)("localPlayerAliveSet", IJ), (0, wI.d)(Ar.A, (II => {
          "connected" === II && !WI.current && jI.current && bI.current <= 0 && (tI.current = 0, mJ())
        })), (0, wI.d)(Im, (() => {
          WI.current || jI.current || !Vr.d.get("useRespawnButton") || (QI(!0), rJ(1e3 * Math.max(bI.current, 0)), bI.current <= 0 && mJ())
        })), (0, rI.useEffect)((() => {
          const II = PI.gameBridge.latest("localPlayerAlive");
          II === WI.current ? (console.log("Updating respawn component from initial mount"), pJ()) : IJ(II)
        }), []), (0, rI.useEffect)((() => {
          if (xI) return hI.d.set({
            deathScreenShown: !0
          }), () => {
            hI.d.set({
              deathScreenShown: !1
            })
          }
        }), [xI]), (0, rI.useEffect)((() => {
          if (xI) {
            dI(!1);
            const II = setTimeout((() => {
              dI(!0)
            }), 600);
            return () => {
              clearTimeout(II)
            }
          }
          return () => {}
        }), [xI]);
        (0, UI.e)("kill", (II => {
          let {
            killer: JI,
            victim: iI,
            withItem: pI
          } = II;
          if (!iI.local) return;
          const rI = ((II, JI) => {
            if (II.local) {
              const II = pm[JI];
              return II ? mI(II) : null
            }
            const iI = or(II, mI);
            return iI ? mI("respawnPage:killedBy", {
              name: iI
            }) : null
          })(JI, pI);
          rI && HI({
            text: rI,
            deathCount: WI.current ? sI.current + 1 : sI.current
          })
        }));
        const JJ = () => {
            xI && jI.current && WI.current && TI && kI(!1)
          },
          iJ = xI && jI.current && WI.current && TI && !gI;
        (0, wI.d)("usedKeyboard", (() => {
          JJ()
        })), (0, lr.d)("respawn", iJ, JJ);
        const pJ = () => {
            LI(GI.current >= 3 || !jI.current), WI.current ? (clearInterval(oI.current), oI.current = null, YI.current && QI(!1), jI.current && !(0, FJ.h)() ? qI() : kI(!1)) : (kI(!0), bI.current = GI.current, qI(), console.log("Running respawn stats updated", jI.current, bI.current), jI.current && bI.current <= 0 && mJ(), clearInterval(oI.current), bI.current > 0 && (oI.current = setInterval((() => {
              bI.current = Math.max(bI.current - 1, 0), qI(), bI.current <= 0 && (clearInterval(oI.current), oI.current = null, (Vr.d.get("autoRespawn") || YI.current) && mJ())
            }), 1e3)))
          },
          rJ = function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            YI.current && (clearTimeout(RI.current), RI.current = setTimeout((() => {
              YI.current && !WI.current && QI(!1)
            }), 5e3 + II))
          },
          mJ = () => {
            if (Date.now() - tI.current > 1e3) {
              const II = () => {
                PI.gameBridge.send("respawn", null), tI.current = Date.now(), rJ()
              };
              Vr.d.get("autoRespawn") ? II() : (clearTimeout(RI.current), RI.current = null, (0, Fr.db)((() => {
                II()
              }), "video_respawn"))
            } else rJ()
          },
          EJ = (0, rI.useMemo)((() => {
            var II;
            return null === (II = (0, Wr.m)(VI)) || void 0 === II ? void 0 : II.otherGameLinksOnRespawnPage
          }), [VI]),
          gJ = 0 === bI.current,
          wJ = (null === XI || void 0 === XI ? void 0 : XI.deathCount) === sI.current ? XI.text : null,
          MJ = Br(),
          uJ = !1 === (0, zr.i)(),
          xJ = null === (0, ZI.m)("postMatchReport"),
          [kJ, eJ] = (0, rI.useState)(!1),
          [PJ, DJ] = (0, rI.useState)(MJ);
        PJ !== MJ ? (DJ(MJ), eJ(!MJ && xJ)) : kJ && xI && eJ(!1), (0, rI.useEffect)((() => {
          if (!kJ) return;
          const II = setTimeout((() => {
            eJ(!1)
          }), 3e3);
          return () => {
            clearTimeout(II)
          }
        }), [kJ]);
        const LJ = MJ || kJ && !xI && !WI.current || aI,
          XJ = (xI && eI || LJ) && !gI,
          HJ = function(II, JI) {
            const {
              isUiHiddenByPostMatch: iI
            } = (0, hI.o)(["isUiHiddenByPostMatch"]), pI = Br(), [mI, EI] = (0, rI.useState)(!1), [gI, wI] = (0, rI.useState)(!1);
            !mI && II && pI && EI(!0), !gI || mI && !iI ? mI && gI && !II && EI(!1) : wI(!1);
            const MI = mI && !iI && !gI && !JI;
            return (0, rI.useEffect)((() => {
              if (!MI) return;
              const II = setTimeout((() => {
                wI(!0)
              }), 1e4);
              return () => {
                clearTimeout(II)
              }
            }), [MI]), mI
          }(XJ, gI),
          qJ = MI && iJ && null !== (II = null === (JI = (0, QJ.g)()) || void 0 === JI ? void 0 : JI.getBoundButton("menuConfirm")) && void 0 !== II ? II : null,
          hJ = (II, JI) => mI("respawnPage:actionInSeconds", {
            action: II,
            seconds: JI
          }),
          ZJ = II => gJ ? II : hJ(II, bI.current),
          KJ = II => {
            const JI = GI.current;
            return (0, uI.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": JI > 0 ? hJ(II, JI) : II,
              children: (0, uI.jsx)("span", {
                children: ZJ(II)
              })
            })
          },
          yJ = (0, uI.jsxs)(uI.Fragment, {
            children: [null === qJ && (WI.current ? mI("respawnPage:pressAnywhereToContinue") : gJ ? mI("respawnPage:respawning") : ZJ(mI("general:respawn"))), null !== qJ && (0, uI.jsx)(Ur.d, {
              text: mI("controller:screensPressToContinue", {
                button: Ur.g
              }),
              glyph: qJ,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, uI.jsx)(Zr.e, {
          showing: xI && !aI,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, uI.jsx)(Nr.d, {
            show: xI || LJ,
            className: EI()({
              RespawnFramingPostMatch: LJ,
              RespawnBannerTail: LJ && !MJ,
              RespawnOverGameResults: uJ
            }),
            "data-holds-camera-keeper": "",
            children: (0, uI.jsxs)(Kr.c, {
              close: () => {
                kI(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: jI.current || gI || aI ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, jr.is99NightsCrazyGamesBundle)() && (0, uI.jsx)(Cr.e, {
                onClick: br.e,
                children: mI("homePage:backToGames")
              }), (0, uI.jsxs)("div", {
                className: "RespawnContainer",
                onClick: JJ,
                children: [(0, uI.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, uI.jsx)("div", {
                    ref: vI,
                    className: "RespawnSideSquareBannerDiv",
                    children: iI[0] > 925 && (0, vr.p)() && (0, uI.jsx)(nr.b, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: vI
                      },
                      showing: XJ,
                      keepsAd: HJ,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, uI.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, uI.jsxs)(cr.d, {
                      level: 3,
                      surface: "page",
                      className: EI()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: MI
                      }),
                      children: [jI.current && (null === KI || void 0 === KI ? void 0 : KI({
                        secondsLeft: bI.current,
                        totalSeconds: GI.current,
                        alive: WI.current,
                        showing: xI,
                        status: yJ
                      })), jI.current && !KI && (0, uI.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, uI.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, uI.jsx)(fI.d, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), mI("respawnPage:youDied")]
                        }), (0, uI.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: yJ
                        }), wJ && (0, uI.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: wJ
                        })]
                      }), !jI.current && (cJ = (0, uI.jsxs)(uI.Fragment, {
                        children: [(0, uI.jsxs)("div", {
                          className: EI()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !EJ
                          }),
                          children: [NI && (0, uI.jsx)(Cr.p, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: nI,
                            disabled: !gJ || !TI,
                            touchPressOn: "pointerup",
                            children: KJ(mI("respawnPage:playAgain"))
                          }), AI && (0, uI.jsx)(Cr.g, {
                            className: "RespawnPageButton",
                            onClick: mJ,
                            padDefaultFocus: !NI,
                            padBack: "sessionBasedGame:stayInLobby" === CI,
                            disabled: !gJ || !TI,
                            touchPressOn: "pointerup",
                            children: KJ(mI(CI))
                          }), !(0, jr.is99NightsCrazyGamesBundle)() && (0, uI.jsx)(Cr.Q, {
                            className: "RespawnPageButton",
                            onClick: br.e,
                            disabled: !gJ || !TI,
                            touchPressOn: "pointerup",
                            children: KJ(mI("respawnPage:exitGame"))
                          })]
                        }), EJ && (0, uI.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, uI.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: mI("respawnPage:orTry")
                          }), (0, uI.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: EJ.map((II => (0, uI.jsx)(Gr.f, {
                              source: {
                                type: "game",
                                gameNameWithVariation: II
                              },
                              disabled: !gJ || !TI,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, hI.k)("inGameReplay"), pI((0, yr.d)(II))
                              }
                            }, II)))
                          })]
                        })]
                      }), cI ? cI(cJ, xI) : cJ), xI && (0, uI.jsx)(Rr, {})]
                    })
                  }), (0, uI.jsx)("div", {
                    ref: BI,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, uI.jsx)("div", {
                  ref: lI,
                  className: "RespawnBottom",
                  children: (0, vr.p)() && (0, uI.jsx)(nr.b, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: lI
                    },
                    showing: XJ,
                    keepsAd: HJ,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var cJ
      }));

    function mm(II) {
      let {
        children: JI
      } = II;
      return (0, UI.l)("connectedGame", (II => II.replay)) ? null : (0, rI.createElement)(rI.Fragment, null, JI)
    }
    var Em = iI(39422),
      gm = iI(5022),
      wm = iI(42465),
      Mm = iI(42468),
      um = iI(4325),
      xm = iI(42472),
      km = iI(7136);

    function em(II) {
      let {
        view: JI
      } = II;
      const iI = (0, UI.n)("players"),
        pI = JI.advanced,
        [mI, gI] = (0, rI.useState)((() => new Set)),
        wI = JI.groups.flatMap((II => II.rows)),
        xI = (0, rI.useRef)(null),
        {
          after: kI
        } = (0, km.e)(xI, "x");
      return (0, uI.jsx)("div", {
        ref: xI,
        className: EI()("PostMatchAdvanced", {
          MoreRight: kI
        }),
        children: (0, uI.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, uI.jsx)("thead", {
            children: (0, uI.jsxs)("tr", {
              children: [(0, uI.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), wI.map((II => {
                var JI;
                const pI = (0, wm.m)(II, iI.byId);
                return (0, uI.jsxs)("th", {
                  className: EI()("PostMatchAdvancedPlayer", {
                    IsLocal: II.isLocal,
                    Left: !0 === II.left
                  }),
                  style: {
                    "--teamColour": null !== (JI = II.colour) && void 0 !== JI ? JI : void 0
                  },
                  children: [(0, uI.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: pI && (0, uI.jsx)(um.b, {
                      cosmetics: pI
                    })
                  }), (0, uI.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: II.name
                  }), (0, uI.jsx)(Mm.e, {
                    row: II
                  }), (0, uI.jsx)(Mm.h, {
                    row: II
                  })]
                }, II.index)
              }))]
            })
          }), (0, uI.jsx)("tbody", {
            children: pI.map((II => {
              const JI = mI.has(II.key);
              return (0, uI.jsxs)(rI.Fragment, {
                children: [(0, uI.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, uI.jsx)("th", {
                    colSpan: wI.length + 1,
                    children: (0, uI.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !JI,
                      onClick: () => {
                        const iI = new Set(mI);
                        JI ? iI.delete(II.key) : iI.add(II.key), gI(iI)
                      },
                      children: [(0, uI.jsx)(fI.d, {
                        name: "angle-down",
                        className: EI()("PostMatchAdvancedChevron", {
                          Folded: JI
                        })
                      }), (0, uI.jsx)(MI.c, {
                        text: II.label
                      })]
                    })
                  })
                }), !JI && II.columns.map((II => (0, uI.jsxs)("tr", {
                  children: [(0, uI.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, uI.jsx)(xm.b, {
                      column: II
                    })
                  }), wI.map((JI => {
                    var iI;
                    return (0, uI.jsx)("td", {
                      className: EI()({
                        IsLocal: JI.isLocal,
                        Left: !0 === JI.left
                      }),
                      children: (null !== (iI = JI.stats[II.key]) && void 0 !== iI ? iI : 0).toLocaleString()
                    }, JI.index)
                  }))]
                }, II.key)))]
              }, II.key)
            }))
          })]
        })
      })
    }
    var Pm = iI(42480),
      Dm = iI(39471),
      Lm = iI(6721);
    const Xm = (0, rI.lazy)((() => (0, gm.b)(Promise.all([iI.e(325), iI.e(324)]).then((() => iI(56131))), (II => II.PostMatchWinners)))),
      Hm = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      qm = (0, rI.memo)((function() {
        var II;
        const JI = (0, ZI.m)("postMatchReport"),
          iI = (0, zr.i)(),
          pI = (0, Em.c)(),
          mI = !0 === iI && !pI,
          [EI, gI] = (0, rI.useState)(null),
          {
            isUiHidden: wI
          } = (0, hI.o)(["isUiHidden"]),
          MI = null !== JI && mI && EI !== JI.matchKey && !wI,
          xI = null !== (II = null === JI || void 0 === JI ? void 0 : JI.matchKey) && void 0 !== II ? II : null,
          kI = (0, rI.useRef)({
            key: null,
            at: 0
          });
        null !== xI && kI.current.key !== xI && (kI.current = {
          key: xI,
          at: performance.now()
        });
        const eI = (0, ZI.m)("postMatchLobby"),
          PI = (0, rI.useRef)({
            lobby: null,
            at: 0
          });
        return PI.current.lobby !== eI && (PI.current = {
          lobby: eI,
          at: performance.now()
        }), (0, rI.useEffect)((() => {
          null === xI ? (0, zr.c)() : (0, zr.b)(xI)
        }), [xI]), (0, rI.useEffect)((() => {
          null !== xI && void 0 !== iI && (0, zr.e)(xI, iI)
        }), [xI, iI]), (0, Dm.t)(MI), (0, Dm.e)(MI), (0, uI.jsx)(Zr.e, {
          showing: MI,
          globallyUniqueKey: "PostMatchScreen",
          children: MI && null !== JI && (0, uI.jsx)(Zm, {
            qx: JI,
            arrivedAt: kI.current.at,
            lobbyStartsAt: hm(eI, PI.current.at),
            close: () => {
              gI(JI.matchKey)
            }
          }, JI.matchKey)
        })
      }));

    function hm(II, JI) {
      if (null !== II) return II.neverStarts ? "never" : null === II.startsInMs ? null : JI + II.startsInMs
    }

    function Zm(II) {
      let {
        qx: JI,
        arrivedAt: iI,
        lobbyStartsAt: pI,
        close: mI
      } = II;
      const gI = (0, UI.n)("players"),
        wI = (0, rI.useMemo)((() => {
          var II;
          return (0, wm.g)(JI, null !== (II = gI.localId) && void 0 !== II ? II : null)
        }), [JI, gI.localId]),
        MI = (0, Pm.i)("number" === typeof pI ? pI : iI + 1e3 * JI.secsUntilLobby),
        xI = "number" === typeof pI,
        [kI] = (0, rI.useState)((() => performance.now())),
        eI = (0, rI.useRef)({
          soon: xI,
          at: 0
        });
      eI.current.soon !== xI && (eI.current = {
        soon: xI,
        at: performance.now()
      });
      const PI = (0, Dm.m)(kI),
        DI = (0, Dm.p)(eI.current.at),
        [LI, XI] = (0, rI.useState)(!1),
        HI = wI.advanced.length > 0,
        qI = Br(),
        ZI = function() {
          const [II] = (0, FI.e)();
          return II > 925
        }(),
        {
          isTouchScreen: KI
        } = (0, hI.o)(["isTouchScreen"]),
        yI = wI.winners.length > 0 && !LI;
      return (0, uI.jsx)(Kr.c, {
        close: mI,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: EI()("PostMatchScreen", `Result-${wI.result}`, {
          WithBanners: qI,
          WithSideBanner: qI && ZI,
          TouchScreen: KI
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, uI.jsxs)("div", {
          className: "PostMatchLayout",
          children: [(0, uI.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, uI.jsx)(cm, {
              view: wI
            }), yI && (0, uI.jsx)(rI.Suspense, {
              fallback: null,
              children: (0, uI.jsx)(Xm, {
                view: wI
              })
            }), (0, uI.jsxs)("div", {
              className: "PostMatchHeaderSide",
              children: ["never" !== pI && (0, uI.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === pI ? (0, uI.jsx)(ym, {}) : (0, uI.jsx)(Km, {
                  seconds: MI
                })
              }), (0, uI.jsx)(Cm, {
                enabled: PI,
                settled: DI,
                close: mI,
                inLobby: void 0 !== pI,
                startingSoon: xI,
                advancedToggle: HI ? {
                  open: LI,
                  toggle: () => {
                    XI(!LI)
                  }
                } : null
              }), (0, uI.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: Lm.c
              })]
            })]
          }), (0, uI.jsxs)("div", {
            className: "PostMatchBody",
            children: [LI && (0, uI.jsx)(em, {
              view: wI
            }), !LI && JI.columns.length > 0 && (0, uI.jsx)(Mm.k, {
              view: wI
            })]
          })]
        })
      })
    }

    function Km(II) {
      let {
        seconds: JI
      } = II;
      const {
        t: iI
      } = (0, yI.D)();
      return (0, uI.jsx)(uI.Fragment, {
        children: iI("postMatch:nextGameIn", {
          seconds: String(JI)
        })
      })
    }

    function ym() {
      const {
        t: II
      } = (0, yI.D)();
      return (0, uI.jsx)(uI.Fragment, {
        children: II("clientGameLobby:waiting")
      })
    }

    function cm(II) {
      var JI;
      let {
        view: iI
      } = II;
      const {
        t: pI
      } = (0, yI.D)(), {
        qx: rI,
        result: mI
      } = iI, EI = iI.winningGroup;
      return (0, uI.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, uI.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: pI(Hm[mI])
        }), (0, uI.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== rI.headline && (0, uI.jsx)(MI.c, {
            text: rI.headline
          }), null === rI.headline && void 0 !== EI && (0, uI.jsxs)("span", {
            children: [(0, uI.jsx)(Mm.l, {
              qx: rI,
              group: EI
            }), " ", pI(void 0 === (null === (JI = rI.teamLabels) || void 0 === JI ? void 0 : JI[EI.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === rI.headline && void 0 === EI && !rI.teams && (0, uI.jsx)(nm, {
            view: iI
          })]
        })]
      })
    }

    function nm(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI
      } = (0, yI.D)(), {
        local: pI
      } = JI, rI = JI.rows.filter((II => !0 !== II.left)), mI = rI.find((II => II.won)), EI = rI.filter((II => !II.isLocal));
      if (null !== pI && pI.won) {
        var gI, wI;
        if (2 === rI.length) return (0, uI.jsx)("span", {
          children: iI("postMatch:youBeat", {
            name: null !== (gI = null === (wI = EI[0]) || void 0 === wI ? void 0 : wI.name) && void 0 !== gI ? gI : ""
          })
        });
        if (rI.length < 2) return null
      }
      return null !== pI && rI.length > 2 && (0, wm.j)(JI.qx) ? (0, uI.jsxs)("span", {
        children: [iI("postMatch:yourPlace", {
          place: String((0, wm.l)(pI)),
          count: String(JI.rows.length)
        }), !pI.won && void 0 !== mI && ` \xb7 ${iI("postMatch:playerWins",{name:mI.name})}`]
      }) : void 0 !== mI ? (0, uI.jsx)("span", {
        children: iI("postMatch:playerWins", {
          name: mI.name
        })
      }) : null
    }

    function Cm(II) {
      let {
        enabled: JI,
        settled: iI,
        close: pI,
        inLobby: rI,
        startingSoon: mI,
        advancedToggle: EI
      } = II;
      const {
        t: gI
      } = (0, yI.D)(), wI = (0, im.c)(), MI = (0, ZI.m)("usePlayAgainButton");
      return (0, uI.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== EI && (0, uI.jsxs)(Cr.k, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: EI.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: EI.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, uI.jsx)(fI.d, {
            name: EI.open ? "arrow-left" : "list"
          }), " ", gI(EI.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), mI && (0, uI.jsx)(Cr.p, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            iI && (Jm(), pI())
          },
          analyticsClick: iI ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !JI,
          touchPressOn: "pointerup",
          children: gI("postMatch:playInLobby")
        }), !mI && (0, uI.jsx)(Cr.g, {
          className: "PostMatchAction",
          onClick: () => {
            iI && (rI && Jm(), pI())
          },
          analyticsClick: iI ? {
            id: "post_match.stay",
            value: rI ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !MI,
          padBack: !rI,
          disabled: !JI,
          touchPressOn: "pointerup",
          children: gI("sessionBasedGame:stayInLobby")
        }), !mI && MI && (0, uI.jsx)(Cr.p, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: iI ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            iI && wI()
          },
          disabled: !JI,
          touchPressOn: "pointerup",
          children: gI("respawnPage:playAgain")
        })]
      })
    }
    var Fm = iI(42489);
    const Nm = [{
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
      Am = [{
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
      Vm = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      bm = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      Wm = (0, rI.memo)((function() {
        const II = (0, rI.useRef)(null),
          JI = (0, rI.useRef)(null);

        function iI(iI) {
          var pI;
          let {
            Er: rI,
            screenPos: mI
          } = iI;
          const EI = II.current;
          null === (pI = JI.current) || void 0 === pI || pI.cancel(), EI.classList.remove("HitmarkerCrit"), mI ? (EI.style.left = `${mI.x}%`, EI.style.top = `${mI.y}%`) : (EI.style.left = "50%", EI.style.top = "50%"), EI.style.rotate = 16 * (Math.random() - .5) + "deg", rI && EI.classList.add("HitmarkerCrit");
          const gI = EI.animate(rI ? Am : Nm, rI ? bm : Vm);
          JI.current = gI, gI.onfinish = () => {
            EI.classList.remove("HitmarkerCrit")
          }
        }
        return (0, wI.d)("localGunHitmarker", (II => {
          let {
            Er: JI
          } = II;
          iI({
            Er: JI
          })
        })), (0, wI.d)("yourAttackHit", (II => {
          let {
            Er: JI,
            screenPos: pI
          } = II;
          iI({
            Er: JI,
            screenPos: hI.d.get("isTouchScreen") ? pI : void 0
          })
        })), (0, wI.d)("sendHitmarker", (II => {
          let {
            Er: JI,
            screenPos: pI
          } = II;
          iI({
            Er: JI,
            screenPos: pI
          })
        })), (0, uI.jsxs)("div", {
          ref: II,
          className: "Hitmarker",
          children: [(0, uI.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, uI.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, uI.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, uI.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var Gm = iI(12286);

    function jm() {
      const II = (0, rI.useRef)(!0);
      return (0, wI.d)("localBlockMined", (() => {
        Ri.e.play("blockMined")
      })), (0, wI.d)("yourAttackHit", (0, Gm.j)((() => {
        Ri.e.play("hitLanded")
      }))), (0, wI.d)("localGunHitmarker", (() => {
        Ri.e.play("hitLanded")
      })), (0, wI.d)("damagedByOtherPlayer", (0, Gm.j)((() => {
        Ri.e.play("damageTaken")
      }))), (0, UI.e)("localPlayerAliveSet", (JI => {
        !JI && II.current && Ri.e.play("death"), II.current = JI
      })), null
    }
    var om = iI(4448),
      fm = iI.n(om),
      sm = iI(2740),
      tm = iI(2723),
      Sm = iI(6334),
      Tm = iI(39084),
      dm = iI(42503);
    const am = YI.Dd ? 7e7 : 7e3,
      Om = fm()("#ffffff").alpha(.5).string();

    function Ym(II) {
      const JI = (0, Sm.e)(II);
      return void 0 !== JI && "Gun" === (0, Tm.itemTypeOf)(JI)
    }

    function Rm(II) {
      if (!II) return console.error(`Killfeed colour was ${II}`), null;
      try {
        return fm()(II)
      } catch {
        return console.warn(`Killfeed colour ${II} is not a colour`), null
      }
    }

    function Qm(II) {
      return (0, Gm.d)(II.id, (() => II.local))
    }
    const Um = "MeasuringRows",
      lm = "OverTouchKeys";
    const zm = (0, rI.memo)((function() {
      const {
        t: II
      } = (0, yI.D)(), JI = (0, rI.useRef)([]), iI = (0, SI.b)(), [pI, mI] = (0, rI.useState)(null), gI = function(II) {
        const [JI, iI] = (0, rI.useState)(0), pI = (0, rI.useCallback)((II => {
          const JI = () => {
              var JI, pI, rI, mI;
              II.classList.add(Um);
              const EI = [...II.querySelectorAll(":scope > .IndividualKillWrapper")].map((II => II.getBoundingClientRect()));
              II.classList.remove(Um);
              const gI = null !== (JI = null === (pI = EI[0]) || void 0 === pI ? void 0 : pI.top) && void 0 !== JI ? JI : 0,
                wI = null !== (rI = null === (mI = EI.at(-1)) || void 0 === mI ? void 0 : mI.bottom) && void 0 !== rI ? rI : 0,
                MI = [];
              let uI = 1 / 0,
                xI = -1 / 0;
              for (let II = EI.length - 1; II >= 0; II--) uI = Math.min(uI, EI[II].left), xI = Math.max(xI, EI[II].right), MI[II] = {
                left: uI,
                right: xI
              };
              let kI = 0;
              for (; kI < EI.length;) {
                const II = (0, DJ.k)(MI[kI].left, MI[kI].right, gI);
                if (null === II || wI - (EI[kI].top - gI) <= II - DJ.f) break;
                kI++
              }
              iI(kI)
            },
            pI = document.querySelector(dm.i),
            rI = new ResizeObserver(JI);
          return pI && rI.observe(pI), JI(), {
            layout: JI,
            clear: () => {
              rI.disconnect(), iI(0)
            }
          }
        }), []), mI = (0, DJ.t)(II, pI);
        return (0, rI.useLayoutEffect)((() => {
          mI()
        })), (0, wI.d)(dm.e, mI), JI
      }(pI);
      (0, wI.d)(mJ.e, iI), (0, UI.e)("kill", (function(pI) {
        var rI, mI, EI, gI, wI, MI, uI, xI, kI, eI;
        const {
          killer: DI,
          victim: LI,
          withItem: XI,
          killstreak: HI
        } = pI, qI = JI.current;
        if (qI.length >= 3) {
          const II = qI.shift();
          clearTimeout(II.timeout)
        }
        const hI = PI.gameBridge.latest("hiddenPlayerNames"),
          ZI = (0, mJ.j)(),
          KI = Rm(DI.colour),
          yI = Rm(LI.colour),
          cI = {
            deadName: or(LI, II),
            killerName: or(DI, II),
            isFriend: {
              killer: (0, sm.f)(DI.realName, hI),
              dead: (0, sm.f)(LI.realName, hI)
            },
            withItem: XI,
            wasHeadshot: null !== DI.id && null !== LI.id && null !== (rI = null === ZI || void 0 === ZI || null === (mI = ZI.headshot) || void 0 === mI ? void 0 : mI.call(ZI, DI.id, LI.id)) && void 0 !== rI && rI,
            killstreakLabel: HI >= 2 && null !== (EI = null === ZI || void 0 === ZI || null === (gI = ZI.streakLabel) || void 0 === gI ? void 0 : gI.call(ZI, HI)) && void 0 !== EI ? EI : null,
            killstreak: HI,
            isLocal: Qm(DI) || Qm(LI),
            timeout: setTimeout((() => {
              qI.shift(), iI()
            }), am),
            reactId: `${null!==(wI=DI.id)&&void 0!==wI?wI:DI.shownName}|${null!==(MI=LI.id)&&void 0!==MI?MI:LI.shownName}|${Date.now()}`,
            kill: pI,
            arrivedAt: performance.now(),
            killerBackground: null !== (uI = null === KI || void 0 === KI ? void 0 : KI.alpha(.5).string()) && void 0 !== uI ? uI : Om,
            deadBackground: null !== (xI = null === yI || void 0 === yI ? void 0 : yI.alpha(.5).string()) && void 0 !== xI ? xI : Om,
            killerColour: null !== (kI = null === KI || void 0 === KI ? void 0 : KI.string()) && void 0 !== kI ? kI : null,
            deadColour: null !== (eI = null === yI || void 0 === yI ? void 0 : yI.string()) && void 0 !== eI ? eI : null
          };
        qI.push(cI), iI()
      })), (0, rI.useEffect)((() => {
        const II = JI.current;
        return () => {
          for (; II.length > 0;) {
            const {
              timeout: JI
            } = II.pop();
            clearTimeout(JI)
          }
        }
      }), []);
      const MI = (0, mJ.j)(),
        xI = new Set(JI.current.slice(0, gI).map((II => {
          let {
            reactId: JI
          } = II;
          return JI
        })));
      return (0, uI.jsx)("div", {
        ref: mI,
        className: "Killfeed",
        children: JI.current.map((II => {
          var JI, iI, pI;
          let {
            kill: rI,
            arrivedAt: mI,
            deadName: gI,
            killerName: wI,
            withItem: kI,
            wasHeadshot: eI,
            killstreak: PI,
            killstreakLabel: DI,
            isLocal: LI,
            killerBackground: XI,
            deadBackground: HI,
            killerColour: qI,
            deadColour: hI,
            reactId: ZI,
            isFriend: KI
          } = II;
          const yI = null !== (JI = null === MI || void 0 === MI || null === (iI = MI.mark) || void 0 === iI ? void 0 : iI.call(MI, rI, mI)) && void 0 !== JI ? JI : null;
          return (0, uI.jsxs)(cr.d, {
            level: 3,
            className: EI()("IndividualKillWrapper SmallTextLight", null === yI || void 0 === yI ? void 0 : yI.className, {
              Local: LI,
              [lm]: xI.has(ZI)
            }),
            style: {
              "--killfeedBackground": `linear-gradient(90deg, ${XI} calc(100% - 10rem), ${HI} 100%)`,
              "--killfeedKillerColour": null !== qI && void 0 !== qI ? qI : void 0,
              "--killfeedDeadColour": null !== hI && void 0 !== hI ? hI : void 0
            },
            children: [PI >= 2 && null === DI && (0, uI.jsx)("div", {
              className: "KillfeedKillstreak",
              children: (0, YI.M)(PI)
            }), (0, uI.jsx)("div", {
              className: "KillfeedKillerName",
              children: wI
            }), KI.killer && (0, uI.jsx)(tm.e, {}), null !== DI && (0, uI.jsx)("div", {
              className: "KillfeedKillstreak",
              children: DI
            }), (0, uI.jsx)("div", {
              className: EI()("KillfeedItem", {
                Gun: Ym(kI)
              }),
              children: (0, uI.jsx)(GI.e, {
                itemName: kI,
                amount: 0,
                gunTransform: "scaleX(-1)",
                itemMarginTop: 0
              })
            }), eI ? (0, uI.jsx)(fI.d, {
              name: "crosshairs",
              className: "3x KillfeedHeadshotIcon"
            }) : null, (null === yI || void 0 === yI ? void 0 : yI.tag) && (0, uI.jsx)("div", {
              className: "KillfeedTag",
              children: yI.tag
            }), (0, uI.jsx)("div", {
              className: "KillfeedDeadName",
              children: null !== (pI = null === yI || void 0 === yI ? void 0 : yI.victimName) && void 0 !== pI ? pI : gI
            }), KI.dead && (0, uI.jsx)(tm.e, {})]
          }, ZI)
        }))
      })
    }));
    var Bm = iI(42500);
    const IE = [JE()];

    function JE() {
      return {
        source: null,
        direction: null,
        sxI: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function iE(II) {
      return IE.find((JI => null !== JI.source && JI.source === II))
    }

    function pE(II) {
      clearTimeout(II.timeout), II.source = null, II.direction = null, II.writtenAngle = null, II.sxI && (II.sxI.style.rotate = "")
    }
    const rE = (0, rI.memo)((function() {
      const [, II] = (0, rI.useReducer)((II => II + 1), 0);
      return (0, wI.d)("damagedByOtherPlayer", (JI => {
        let {
          dp: iI,
          direction: pI
        } = JI;
        const rI = iI || "nonDirectional",
          mI = function(II) {
            var JI;
            const iI = null !== (JI = iE(II)) && void 0 !== JI ? JI : IE.find((II => null === II.source));
            if (iI) return iI;
            const pI = {
              source: null,
              direction: null,
              sxI: null,
              timeout: void 0,
              writtenAngle: null
            };
            return IE.push(pI), pI
          }(rI);
        clearTimeout(mI.timeout), mI.source = rI, mI.direction = pI, mI.timeout = setTimeout((() => {
          pE(mI), II()
        }), 800), II()
      })), (0, UI.e)("kill", (JI => {
        let {
          killer: iI,
          victim: pI
        } = JI;
        const rI = (0, Gm.d)(iI.id, (() => iI.local)) && iE(pI.id);
        rI && (pE(rI), II())
      })), (0, rI.useEffect)((() => {
        const II = (0, Bm.h)("turnDamageIndicators", mE);
        return () => {
          II(), IE.forEach(pE)
        }
      }), []), (0, uI.jsx)("div", {
        className: "DirectionalDamage",
        children: IE.map(((II, JI) => (0, uI.jsx)("div", {
          ref: JI => {
            II.sxI = JI
          },
          className: EI()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, eJ.G)(II.direction),
            DamageIndicatorIdle: null === II.source
          })
        }, JI)))
      })
    }));

    function mE(II) {
      for (const JI of IE) {
        if (null === JI.source || (0, eJ.G)(JI.direction)) continue;
        const iI = JI.direction - II;
        iI !== JI.writtenAngle && (JI.writtenAngle = iI, JI.sxI.style.rotate = `${iI}rad`)
      }
    }
    var EE = iI(42509),
      gE = iI(38449);
    const wE = 20 * Math.PI / 180,
      ME = new Map,
      uE = 25 * Math.PI / 180,
      xE = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        sxI: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let kE = null,
      eE = null,
      PE = [];

    function DE(II) {
      const JI = "combat" === II.kind || "explosion" === II.kind,
        iI = null !== eE && null !== II.writtenAngle && function(II, JI, iI, pI) {
          const rI = JI.width / 3.8,
            mI = (pI ? .7 : .35) * rI + 1,
            EI = (pI ? .175 : .1) * rI + 1,
            gI = JI.width / 2 - EI,
            wI = Math.sin(II),
            MI = Math.cos(II),
            uI = JI.left + JI.width / 2 + wI * gI,
            xI = JI.top + JI.height / 2 - MI * gI,
            kI = Math.abs(MI) * mI + Math.abs(wI) * EI,
            eI = Math.abs(wI) * mI + Math.abs(MI) * EI;
          return iI.some((II => uI + kI > II.left - 2 && uI - kI < II.right + 2 && xI + eI > II.top - 2 && xI - eI < II.bottom + 2))
        }(II.writtenAngle, eE, PE, JI);
      iI !== II.away && II.sxI && (II.away = iI, II.sxI.classList.toggle("SoundCueAway", iI))
    }
    let LE = 0;

    function XE(II) {
      var JI;
      clearTimeout(II.timeout), null === (JI = II.fade) || void 0 === JI || JI.cancel(), II.fade = null, II.kind = null, II.writtenAngle = null, II.away = !1, II.sxI && (II.sxI.className = "SoundCue SoundCueIdle", II.sxI.style.rotate = "")
    }

    function HE(II, JI) {
      var iI, pI, rI;
      const mI = performance.now();
      if (Math.abs((0, EE.y)(LE, JI)) < wE || mI - (null !== (iI = ME.get(II)) && void 0 !== iI ? iI : -1 / 0) < 250) return;
      ME.set(II, mI), null === (pI = kE) || void 0 === pI || pI();
      const EI = function(II, JI) {
          const iI = xE.find((iI => iI.kind === II && Math.abs((0, EE.y)(iI.direction, JI)) < uE));
          if (iI) return iI;
          return xE.find((II => null === II.kind)) || xE.reduce(((II, JI) => JI.shownAt < II.shownAt ? JI : II))
        }(II, JI),
        gI = EI.sxI;
      gI && (clearTimeout(EI.timeout), null === (rI = EI.fade) || void 0 === rI || rI.cancel(), EI.kind = II, EI.direction = JI, EI.shownAt = mI, gI.className = `SoundCue SoundCue-${II}`, EI.away = !1, qE(EI, LE), DE(EI), EI.fade = gI.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), EI.timeout = setTimeout((() => {
        XE(EI)
      }), 1200))
    }

    function qE(II, JI) {
      const iI = II.direction - JI;
      iI !== II.writtenAngle && II.sxI && (II.writtenAngle = iI, II.sxI.style.rotate = `${iI}rad`, DE(II))
    }

    function hE(II) {
      LE = II;
      for (const JI of xE) null !== JI.kind && qE(JI, II)
    }
    const ZE = (0, rI.memo)((function() {
        const II = (0, rI.useRef)(null);
        return (0, rI.useEffect)((() => {
          const JI = II.current,
            iI = () => {
              const {
                anywhere: II,
                boxes: iI
              } = (0, gr.d)();
              JI.classList.toggle("SoundDirectionsHidden", II), eE = JI.getBoundingClientRect(), PE = iI;
              for (const JI of xE) DE(JI)
            };
          let pI = 0;
          const rI = () => {
            cancelAnimationFrame(pI), pI = requestAnimationFrame((() => {
              pI = requestAnimationFrame(iI)
            }))
          };
          iI(), kE = iI, window.addEventListener("resize", rI);
          const mI = (0, gr.i)(iI),
            EI = new ResizeObserver(iI);
          return EI.observe(JI), () => {
            EI.disconnect(), mI(), window.removeEventListener("resize", rI), cancelAnimationFrame(pI), kE = null, eE = null, PE = []
          }
        }), []), (0, rI.useEffect)((() => {
          const II = (0, Bm.h)("turnSoundCues", hE),
            JI = (0, gE.d)(HE);
          return () => {
            JI(), II(), xE.forEach(XE), ME.clear()
          }
        }), []), (0, uI.jsx)("div", {
          ref: II,
          className: "SoundDirections",
          children: xE.map(((II, JI) => (0, uI.jsx)("div", {
            ref: JI => {
              II.sxI = JI
            },
            className: "SoundCue SoundCueIdle"
          }, JI)))
        })
      })),
      KE = (0, rI.memo)((function() {
        const {
          clientEscMenuOptions: II
        } = (0, hI.o)(["clientEscMenuOptions"]);
        return II.showSoundDirections ? (0, uI.jsxs)(uI.Fragment, {
          children: [(0, uI.jsx)(ZE, {}), (0, uI.jsx)(yE, {})]
        }) : null
      })),
      yE = (0, rI.memo)((function() {
        const [II, JI] = (0, rI.useState)((() => {
          var II;
          return null === (II = PI.gameBridge.latest("localPlayerAlive")) || void 0 === II || II
        }));
        return (0, UI.e)("localPlayerAliveSet", JI), (0, gr.f)(!II), null
      }));
    var cE = iI(41669);
    const nE = (0, rI.memo)((function() {
      const {
        clientEscMenuOptions: II
      } = (0, hI.o)(["clientEscMenuOptions"]), JI = II.showTeamSymbols;
      return (0, rI.useEffect)((() => {
        (0, cE.f)(JI)
      }), [JI]), null
    }));
    var CE = iI(42515),
      FE = iI(1689);
    const NE = {},
      AE = (0, rI.memo)((function() {
        const II = (0, rI.useRef)({}),
          [, JI] = (0, rI.useReducer)((II => II + 1), 0);
        (0, wI.d)("setDirectionArrow", (iI => {
          let {
            id: pI,
            position: rI,
            style: mI,
            text: EI,
            SJ: gI
          } = iI;
          const wI = II.current,
            MI = mI || NE,
            uI = EI,
            xI = wI[pI];
          if (!xI) return wI[pI] = {
            position: rI,
            style: MI,
            text: uI,
            shouldShowDistance: gI,
            sxI: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void JI();
          const kI = !Mr()(xI.style, MI) || !Mr()(xI.text, uI) || xI.shouldShowDistance !== gI;
          xI.position = rI, xI.style = MI, xI.text = uI, xI.shouldShowDistance = gI, kI && JI()
        })), (0, wI.d)("clearDirectionArrow", (iI => {
          let {
            id: pI
          } = iI;
          const rI = II.current;
          if (null === pI)
            for (const II in rI) delete rI[II];
          else delete rI[pI];
          JI()
        })), (0, rI.useEffect)((() => {
          const JI = II.current,
            iI = (0, FE.P)((() => {
              ! function(II) {
                const JI = PI.gameBridge.lookup("localPos", null),
                  iI = PJ.d - VE,
                  pI = (0, PJ.h)() - VE;
                for (const rI in II) {
                  const mI = II[rI];
                  if (!mI.sxI) continue;
                  const EI = PI.gameBridge.lookup("screenPos", mI.position),
                    gI = EI.x - 50,
                    wI = EI.y - 50;
                  EI.x === mI.lastScreenX && EI.y === mI.lastScreenY || (mI.lastScreenX = EI.x, mI.lastScreenY = EI.y, mI.sxI.style.translate = `${EI.x}vw ${EI.y}vh`, mI.chevronElement && (mI.chevronElement.style.rotate = `${YI.d.fastATan2(wI,gI)}rad`));
                  const MI = Math.abs(gI) < iI && Math.abs(wI) < pI;
                  if (MI !== mI.onScreen && (mI.onScreen = MI, mI.sxI.classList.toggle("DirectionArrowOnScreen", MI)), mI.shouldShowDistance && mI.distanceElement) {
                    const II = mI.position[0] - JI[0],
                      iI = mI.position[1] - JI[1],
                      pI = mI.position[2] - JI[2],
                      rI = Math.round(Math.sqrt(II * II + iI * iI + pI * pI));
                    (-1 === mI.lastRenderedDist || (0, CE.e)(rI, mI.lastRenderedDist, mI.lastDistUpdateTime)) && (mI.distanceElement.textContent = `${rI}m`, mI.lastRenderedDist = rI, mI.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(JI)
            }));
          return () => {
            iI();
            for (const II in JI) delete JI[II]
          }
        }), []);
        const iI = II.current;
        return (0, uI.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(iI).map((II => {
            var JI;
            let [pI, rI] = II;
            const mI = null !== (JI = (0, RI.Dc)(rI.style)) && void 0 !== JI ? JI : "#ffffff";
            return (0, uI.jsxs)("div", {
              ref: II => {
                iI[pI] && (iI[pI].sxI = II)
              },
              className: "DirectionArrow",
              style: {
                fontSize: rI.style.fontSize,
                opacity: rI.style.opacity
              },
              children: [(0, uI.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: II => {
                  iI[pI] && (iI[pI].chevronElement = II)
                },
                children: [(0, uI.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, uI.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, uI.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, uI.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, uI.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: mI
                    }
                  }), (0, uI.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: mI
                    }
                  })]
                })]
              }), (0, uI.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: mI,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${mI}`
                }
              }), rI.text && (0, uI.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: mI,
                  fontWeight: rI.style.fontWeight,
                  fontStyle: rI.style.fontStyle
                },
                children: (0, uI.jsx)(MI.c, {
                  text: rI.text
                })
              }), rI.shouldShowDistance && (0, uI.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: II => {
                  iI[pI] && (iI[pI].distanceElement = II)
                },
                style: {
                  color: mI,
                  fontWeight: rI.style.fontWeight,
                  fontStyle: rI.style.fontStyle
                }
              })]
            }, pI)
          }))
        })
      })),
      VE = .5;
    const bE = (0, rI.memo)((function(II) {
        let {
          isTouchScreen: JI
        } = II;
        return (0, uI.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, uI.jsx)(oE, {}), JI && (0, uI.jsx)(Op, {})]
        })
      })),
      WE = {
        readyForNext: 0,
        running: 1
      },
      GE = 50;

    function jE(II) {
      console.assert(II.state.current === WE.readyForNext);
      const JI = II.queue.current,
        iI = II.foreground.current;
      if (JI.length > 0 && iI) {
        const {
          toFraction: pI,
          toDuration: rI
        } = JI.shift();
        II.state.current = WE.running, iI.style.transition = `transform ${Math.max(rI-GE,0)}ms linear`, iI.classList.remove("Complete"), II.timeout.current = setTimeout((() => {
          iI.style.transform = `scaleX(${pI})`, II.timeout.current = setTimeout((() => {
            1 === pI && iI.classList.add("Complete"), II.state.current = WE.readyForNext, jE(II)
          }), Math.max(rI - GE, 0))
        }), GE)
      }
    }

    function oE() {
      const II = (0, rI.useRef)([]),
        JI = (0, rI.useRef)(WE.readyForNext),
        iI = (0, rI.useRef)(void 0),
        pI = (0, rI.useRef)(null),
        mI = (0, rI.useRef)({
          queue: II,
          state: JI,
          timeout: iI,
          foreground: pI
        }),
        EI = (0, ZI.e)("showProgressBar");
      if ((0, rI.useLayoutEffect)((() => (EI && JI.current === WE.readyForNext && jE(mI.current), () => {
          JI.current = WE.readyForNext, clearTimeout(iI.current), EI && (II.current.length = 0)
        })), [EI]), (0, rI.useEffect)((() => (0, Gm.k)((() => {
          clearTimeout(iI.current), JI.current = WE.readyForNext, II.current.length = 0;
          const rI = pI.current;
          rI && (rI.style.transition = "none", rI.style.transform = "scaleX(0)", rI.classList.remove("Complete"))
        }))), []), (0, wI.d)("progressBarUpdate", (iI => {
          let {
            toFraction: pI,
            toDuration: rI
          } = iI;
          II.current.push({
            toFraction: pI,
            toDuration: rI
          }), JI.current === WE.readyForNext && jE(mI.current)
        })), !EI) return null;
      return (0, uI.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, uI.jsx)("div", {
          className: "ProgressBarForeground",
          ref: pI,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var fE = iI(1432),
      sE = iI(4511);
    const tE = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function SE(II) {
      const JI = document.documentElement;
      return {
        classes: Bi.I.map(qJ.y).filter((II => JI.classList.contains(II))),
        gone: fE.b ? [] : [...II.querySelectorAll(`.TopRightTrayToggle.${sE.o}`)]
      }
    }

    function TE(II) {
      let {
        classes: JI,
        gone: iI
      } = II;
      return JI.length > 0 || iI.length > 0
    }

    function dE(II) {
      let {
        classes: JI,
        gone: iI
      } = II;
      const pI = document.documentElement;
      pI.classList.remove(...JI);
      for (const rI of iI) rI.style.display = "block";
      return () => {
        pI.classList.add(...JI);
        for (const II of iI) II.style.display = ""
      }
    }

    function aE(II) {
      const {
        isTouchScreen: JI
      } = (0, hI.o)(["isTouchScreen"]);
      (0, rI.useLayoutEffect)((() => {
        if (!JI) return;
        const iI = II.current,
          pI = document.querySelector(`.${dm.q}`),
          rI = II => {
            const JI = () => {
              const JI = II.querySelector(sE.k),
                pI = SE(II);
              JI && function(II, JI) {
                (0, sE.H)(II, TE(JI), (() => dE(JI)))
              }(JI, pI);
              const rI = `${Math.floor(function(II,JI,iI){const pI=document.documentElement,rI=pI.classList.contains((0,qJ.E)("menu")),mI=pI.style.getPropertyValue((0,qJ.I)("menu"));if(!rI&&""===mI)return II.getBoundingClientRect().left;const EI=JI?(0,sE.s)(JI):()=>{},gI=dE(iI);pI.classList.remove((0,qJ.E)("menu")),pI.style.removeProperty((0,qJ.I)("menu"));const wI=II.getBoundingClientRect().left;return gI(),EI(),rI&&pI.classList.add((0,qJ.E)("menu")),""!==mI&&pI.style.setProperty((0,qJ.I)("menu"),mI),wI}(II,JI,pI)-iI.getBoundingClientRect().left-4)}px`;
              iI.style.getPropertyValue("--InGameHeaderMaxWidth") !== rI && iI.style.setProperty("--InGameHeaderMaxWidth", rI)
            };
            JI();
            const rI = new ResizeObserver(JI);
            rI.observe(II), rI.observe(pI), window.addEventListener("resize", JI);
            const mI = () => tE.map((II => document.documentElement.style.getPropertyValue(II))).join();
            let EI = mI();
            const gI = new MutationObserver((() => {
              const II = mI();
              II !== EI && (EI = II, JI())
            }));
            gI.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const wI = (0, eI.r)(qJ.g, JI),
              MI = new MutationObserver((() => {
                (function(II) {
                  if (TE(SE(II))) return !0;
                  const JI = II.querySelector(sE.k);
                  return null !== JI && (0, sE.v)(JI)
                })(II) && JI()
              }));
            return MI.observe(II, {
              childList: !0,
              subtree: !0
            }), () => {
              rI.disconnect(), gI.disconnect(), MI.disconnect(), wI(), window.removeEventListener("resize", JI);
              const iI = II.querySelector(sE.k);
              iI && (0, sE.s)(iI)
            }
          },
          mI = () => pI.querySelector(".TopRightIconsContainer"),
          EI = mI();
        let gI;
        if (EI) gI = rI(EI);
        else {
          const II = new MutationObserver((() => {
            const JI = mI();
            JI && (II.disconnect(), gI = rI(JI))
          }));
          II.observe(pI, {
            childList: !0,
            subtree: !0
          }), gI = () => {
            II.disconnect()
          }
        }
        return () => {
          gI(), iI.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [JI, II])
    }
    var OE = iI(3419),
      YE = iI(6682),
      RE = iI(2066),
      QE = iI(2243),
      UE = iI(2253),
      lE = iI(1488),
      vE = iI(3256),
      zE = iI(1866);
    const BE = 2e4,
      Ig = 6e5,
      Jg = new Set;

    function ig() {
      const {
        gameEntrySource: II,
        loadingOverlayVisible: JI
      } = (0, hI.o)(["gameEntrySource", "loadingOverlayVisible"]), iI = (0, UI.l)("connectedGame", (II => (0, vE.g)(II) ? II.lobbyName : null)), pI = (0, UI.n)("localPlayerAlive"), mI = (0, UI.l)("players", (II => null !== II.localId && void 0 !== II.byId[II.localId])), [EI, gI] = (0, rI.useState)(null);
      return !JI && pI && mI && null !== iI && EI !== iI && gI(iI), (0, rI.useEffect)((() => {
        if (!(0, vE.j)(II) || null === EI || EI !== iI || Jg.has(EI)) return;
        const JI = setTimeout((() => {
          Jg.add(EI), async function(II) {
            const JI = await lE.userContextManager.getCurrentUserContext();
            let iI;
            try {
              iI = (await RE.e.getWorldOwnerFriendOffer(JI)).owner
            } catch (rI) {
              return void console.warn("Couldn't ask who owns this world", rI)
            }
            if (!iI || (0, vE.o)(iI.name, Date.now())) return;
            const pI = iI;
            ! function(II, JI) {
              const iI = Date.now() + Ig;
              let pI = Date.now(),
                rI = 0;
              const mI = () => {
                const EI = Date.now(),
                  gI = PI.gameBridge.latest("connectedGame");
                gI.lobbyName !== II || EI > iI || (null === gI.websocketUrl ? pI = 1 / 0 : pI === 1 / 0 && !hI.d.get("loadingOverlayVisible") && PI.gameBridge.latest("localPlayerAlive") && (pI = EI + BE), rI = EI < pI || !PI.gameBridge.latest("localPlayerAlive") || hI.d.get("isUiHidden") || hI.d.get("isUiHiddenByCamera") || (0, NI.isTypingInInput)() || hI.d.get("loadingOverlayVisible") || (0, Mi.v)() || (0, OE.e)() || (0, zE.i)() ? 0 : rI + 1, rI >= 2 ? JI() : setTimeout(mI, 500))
              };
              mI()
            }(II, (() => {
              (0, vE.f)(QE.d.getSocialState().friends, pI.name) || ((0, vE.m)(pI.name, Date.now()), UE.k.showWorldOwnerOffer(pI), (0, Gp.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(EI).catch((II => {
            console.error("Failed to offer the world's owner as a friend", II)
          }))
        }), BE);
        return () => {
          clearTimeout(JI)
        }
      }), [II, EI, iI]), null
    }
    iI(4105);
    var pg = iI(88),
      rg = iI(853),
      mg = iI(2963),
      Eg = iI(42517),
      gg = iI(4667),
      wg = iI(3391),
      Mg = iI(4101),
      ug = iI(6735);
    const xg = "dailyDropInGameAnnounced";

    function kg(II) {
      const JI = rg.c.save_prompt_where_v1;
      return II.signIn && ("hud_chip" === JI || "exit_sheet" === JI) && (0, mg.c)("signIn")
    }

    function eg() {
      const {
        userContext: II
      } = (0, HI.b)(), JI = (0, rI.useRef)(II);
      JI.current = II;
      const {
        health: iI,
        shield: pI
      } = (0, UI.n)("health");
      Pg(iI), Pg(pI), (0, Eg.c)((() => {
        (0, wg.E)(Date.now())
      })), (0, rI.useEffect)((() => {
        let II = 0;
        const iI = setInterval((() => {
          const iI = Date.now();
          "inGame" === hI.d.get("gameState") && PI.gameBridge.latest("localPlayerAlive") && !hI.d.get("loadingOverlayVisible") && !document.hidden && (0, wg.e)(1e3);
          const pI = (0, wg.u)();
          pI >= 18e4 && (0, wg.k)() && async function(II) {
              var JI;
              return {
                signIn: !II.isLoggedIn() && (0, Mg.f)().length > 0 && await (0, mg.f)(),
                appDownload: null !== (0, mg.m)(),
                dailyDrop: "ready" === (null === (JI = (0, gg.j)(II.dailyDrop, Date.now())) || void 0 === JI ? void 0 : JI.kind)
              }
            }(JI.current).then((II => {
              (0, wg.K)(II),
              function(II) {
                kg(II) || II.dailyDrop && (0, wg.q)("daily_drop_ingame_v1")
              }(II)
            }), (II => {
              console.error("Couldn't read who the in-game prompts may ask", II)
            })), II = (0, wg.B)(iI) ? 0 : II + 1,
            function(II, JI, iI, pI) {
              var rI;
              const mI = (0, wg.s)();
              if (null === mI || (0, wg.w)()) return;
              const EI = !II.isLoggedIn(),
                gI = rg.c.save_prompt_where_v1;
              if (mI.signIn && EI && "hud_chip" === gI && JI >= 3e5 && !(0, wg.g)() && (0, wg.h)("signIn", "hud")) return void(0, wg.N)(!0);
              if (EI && kg(mI)) return;
              if (!iI) return;
              const wI = II.dailyDrop;
              if (null !== wI && mI.dailyDrop && "toast" === rg.c.daily_drop_ingame_v1 && JI >= 18e4 && "ready" === (null === (rI = (0, gg.j)(wI, pI)) || void 0 === rI ? void 0 : rI.kind) && KI.g.getItem(xg) !== wI.collected.length && (0, wg.o)()) return KI.g.setItem(xg, wI.collected.length), (0, gg.r)("daily_drop.shown", "toast"), void UE.k.showInGamePrompt("dailyDrop");
              if (JI < 6e5) return;
              const MI = mI.signIn && EI && (0, mg.c)("signIn");
              MI && (0, wg.q)("save_prompt_where_v1"), MI && "in_game" === gI && (0, wg.h)("signIn", "in_game") ? UE.k.showInGamePrompt("signIn") : mI.appDownload && !MI && ((0, wg.q)("app_prompt_ingame_v1"), "in_game" === rg.c.app_prompt_ingame_v1 && (0, wg.h)("appDownload", "in_game") && UE.k.showInGamePrompt("appDownload"))
            }(JI.current, pI, II >= 2, iI)
        }), 1e3);
        return () => {
          clearInterval(iI)
        }
      }), []), (0, rI.useEffect)((() => (0, ug.h)()), []);
      const [mI, EI] = (0, rI.useState)(wg.D);
      return (0, rI.useEffect)((() => (EI((0, wg.D)()), (0, wg.F)((() => {
        EI((0, wg.D)())
      })))), []), !mI || II.isLoggedIn() ? null : (0, uI.jsx)(Dg, {})
    }

    function Pg(II) {
      const JI = (0, rI.useRef)(null),
        iI = !(0, Gm.f)();
      (0, rI.useEffect)((() => (0, Gm.k)((() => {
        JI.current = null
      }))), []), (0, rI.useEffect)((() => {
        var pI;
        iI && null !== II && !0 === (null === (pI = JI.current) || void 0 === pI ? void 0 : pI.own) && II < JI.current.value && (0, wg.E)(Date.now()), JI.current = null === II ? null : {
          value: II,
          own: iI
        }
      }), [II, iI])
    }

    function Dg() {
      const {
        t: II
      } = (0, yI.D)(), {
        menuStack: JI,
        isTouchScreen: iI
      } = (0, hI.o)(["menuStack", "isTouchScreen"]), pI = JI.length > 0;
      if (pI && iI) return null;
      const rI = (0, uI.jsxs)("div", {
        className: pI ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, uI.jsxs)(Cr.p, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, wg.p)() && (0, wg.I)("prompt.accept", "hud", "signIn"), (0, Mg.l)("hud")
          },
          children: [(0, uI.jsx)(fI.d, {
            name: "shield"
          }), II("savePrompt:chip")]
        }), (0, uI.jsx)(Cr.V, {
          className: "SaveProgressChipClose",
          ariaLabel: II("savePrompt:close"),
          onClick: () => {
            (0, wg.I)("prompt.dismiss", "hud", "signIn"), (0, wg.N)(!1)
          },
          children: (0, uI.jsx)(fI.d, {
            name: "xmark"
          })
        })]
      });
      return pI ? (0, pg.createPortal)(rI, document.body) : rI
    }
    var Lg = iI(2808);
    const Xg = (0, rI.memo)((function(II) {
        let {
          durationMs: JI,
          endsAtMs: iI
        } = II;
        const [, pI] = (0, rI.useReducer)((II => II + 1), 0), mI = null === iI ? JI : Math.max(iI - Date.now(), 0);
        return (0, rI.useEffect)((() => {
          if (null === iI || mI <= 0) return;
          const II = setTimeout(pI, mI - 1e3 * (Math.ceil(mI / 1e3) - 1));
          return () => {
            clearTimeout(II)
          }
        })), (0, uI.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, YI.kb)(mI)
        })
      })),
      Hg = (0, rI.memo)((function() {
        const II = (0, UI.n)("localEffects");
        return (0, uI.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(II).map((II => {
            let [JI, {
              icon: iI,
              displayName: pI,
              durationMs: rI,
              endsAtMs: mI,
              level: gI
            }] = II;
            return (0, uI.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, uI.jsx)(Lg.d, {
                icon: iI,
                className: "EffectInfoIcon"
              }), (0, uI.jsxs)("div", {
                className: EI()("EffectInfoRightSide", {
                  Untimed: null === rI
                }),
                children: [(0, uI.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, uI.jsx)(MI.c, {
                    text: null !== pI && void 0 !== pI ? pI : JI,
                    className: "EffectInfoName SmallTextBold"
                  }), gI > 1 && (0, uI.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, YI.M)(gI)
                  })]
                }), null !== rI && (0, uI.jsx)(Xg, {
                  durationMs: rI,
                  endsAtMs: mI
                })]
              })]
            }, JI)
          })), (0, uI.jsx)(Xr.d, {
            placement: "bottomLeft"
          })]
        })
      }));
    var qg = iI(2904),
      hg = iI(7082);

    function Zg(II) {
      let {
        className: JI,
        style: iI,
        vw: pI,
        maxPx: rI,
        children: mI
      } = II;
      console.assert("number" === typeof pI && "number" === typeof rI, "vw and maxPx passed to Text must be numbers");
      const EI = window.innerWidth * (pI / 100) > rI ? `${rI}px` : `${pI}vw`;
      return (0, uI.jsx)("div", {
        className: JI,
        style: {
          ...iI,
          fontSize: EI
        },
        children: mI
      })
    }
    var Kg = iI(42520);

    function yg(II) {
      let {
        tasks: JI,
        lastDisplayedTasks: iI
      } = II;
      return (0, uI.jsx)(uI.Fragment, {
        children: Object.keys(JI).map((II => (0, uI.jsx)(cg, {
          task: JI[II],
          lastDisplayedAs: iI[II]
        }, JI[II].text)))
      })
    }

    function cg(II) {
      let {
        task: JI,
        lastDisplayedAs: iI
      } = II;
      const [pI, mI] = (0, rI.useState)(null !== iI && void 0 !== iI && iI.progress ? iI.progress / JI.goal : 0), [EI, gI] = (0, rI.useState)(!1), [wI, MI] = (0, rI.useState)(JI.claimed || !1);
      return (0, rI.useEffect)((() => {
        mI(JI.progress / JI.goal)
      }), [JI.progress, JI.goal]), wI ? null : (0, uI.jsxs)("div", {
        className: "Task",
        children: [(0, uI.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, uI.jsx)(Zg, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: JI.text
          })
        }), JI.progress < JI.goal ? (0, uI.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== pI ? (0, uI.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * pI + "%"
            }
          }) : null, (0, uI.jsx)("div", {
            className: "TaskProgressText",
            children: `${JI.progress}/${JI.goal}`
          })]
        }) : (0, uI.jsx)(Cr.p, {
          className: "ClaimRewardButton",
          onClick: () => {
            gI(!0)
          },
          children: (0, uI.jsx)(Zg, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), EI ? (0, uI.jsx)(ng, {
          task: JI,
          close: () => {
            JI.claimed = !0, MI(!0), gI(!1)
          }
        }) : null]
      })
    }

    function ng(II) {
      let {
        task: JI,
        close: iI
      } = II;
      const [pI, mI] = (0, rI.useState)({}), [EI, gI] = (0, rI.useState)("closed");
      (0, rI.useEffect)((() => {
        let II;
        return "animStart" === EI && (II = setTimeout((() => {
          gI("animEnd")
        }), 700)), () => {
          clearTimeout(II)
        }
      }), [EI]), (0, Kg.c)((() => {
        PI.gameBridge.send("completeTask", JI.text)
      }));
      const wI = (0, ZI.m)("currencyAmounts");
      return (0, uI.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === EI)
            if (0 === JI.rewards.length) iI(), PI.gameBridge.send("completeTask", JI.text);
            else {
              const II = {
                ...Vr.d.get("currencyAmounts")
              };
              for (const JI in pI) II[JI] = {
                ...II[JI],
                amount: II[JI].amount + pI[JI]
              };
              Vr.d.apply({
                currencyAmounts: II
              }), gI("closed")
            }
          else "closed" === EI && (mI(JI.rewards.pop()), gI("animStart"))
        },
        children: [(0, uI.jsx)("img", {
          className: "Chest",
          alt: "closed" !== EI ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==EI?"open":"closed"}.png`
        }), (0, uI.jsx)("div", {
          className: "Rewards",
          children: "closed" !== EI ? Object.keys(pI).map((II => {
            const JI = null === wI || void 0 === wI ? void 0 : wI[II];
            return !JI || JI.hidden ? null : (0, uI.jsxs)("div", {
              className: "Reward",
              children: [(0, uI.jsx)(fI.d, {
                name: JI.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: JI.iconColour
                }
              }), (0, uI.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === EI ? 0 : pI[II]
              })]
            }, II)
          })) : null
        }), "animStart" === EI ? (0, uI.jsx)(Cg, {}) : null, (0, uI.jsx)("div", {
          className: "ChestsLeft",
          children: JI.rewards.length
        })]
      })
    }

    function Cg() {
      const [II, JI] = (0, rI.useState)(0);
      (0, rI.useEffect)((() => {
        JI(1)
      }), []);
      return (0, uI.jsx)(uI.Fragment, {
        children: Array.from({
          length: 40
        }).map(((JI, iI) => (0, uI.jsx)(fI.d, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * II * Math.cos(iI / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * II * Math.sin(iI / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === II ? 1 : 0
          }
        }, iI)))
      })
    }

    function Fg() {
      setTimeout((() => {
        const II = new Image,
          JI = new Image;
        II.src = "/textures/miscImages/Treasure Chest open.png", JI.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    hI.d.get("requiredLibrariesLoaded") ? Fg() : eI.p.subscribe("requiredLibrariesLoaded", Fg);
    var Ng = iI(5349),
      Ag = iI(2021);

    function Vg(II) {
      var JI, iI;
      let {
        byId: pI,
        localId: rI
      } = II;
      return null === rI ? null : null !== (JI = null === (iI = pI[rI]) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : null
    }

    function bg(II) {
      let {
        lbStats: JI,
        storedState: iI = {}
      } = II;
      const {
        userContext: pI
      } = (0, HI.b)(), mI = (0, UI.l)("players", Vg), [EI, gI] = (0, rI.useState)(iI.selectedCat || (null === JI || void 0 === JI ? void 0 : JI[0]) || null), [xI, kI] = (0, rI.useState)(iI.selectedTimeframe || "Today"), [eI, DI] = (0, rI.useState)(null);
      (0, rI.useEffect)((() => {
        null === EI && null !== JI && JI.length > 0 && gI(JI[0])
      }), [JI, EI]);
      const [LI, XI] = (0, rI.useState)(iI.seeingTop || !1), [qI, hI] = (0, rI.useState)(!1), ZI = (0, rI.useRef)(null), KI = (0, rI.useCallback)((() => {
        null !== EI && null !== xI && (ZI.current = {
          category: EI.value,
          timeframe: xI,
          seeTop: LI
        }, PI.gameBridge.send("requestLeaderboard", {
          category: EI.value,
          timeframe: xI,
          seeTop: LI
        }), cI(!0), NI && AI(null))
      }), [EI, xI, iI, LI]);
      (0, rI.useEffect)((() => {
        KI(), iI.selectedCat = EI, iI.selectedTimeframe = xI, iI.seeingTop = LI
      }), [EI, xI, iI, LI, KI]), (0, rI.useEffect)((() => {
        if ((null === eI || void 0 === eI ? void 0 : eI.length) > 0)
          if (LI) LI && hI(null === nI(eI));
          else {
            for (const II of eI)
              if (1 === II.place) return void hI(!1);
            hI(!0)
          }
      }), [eI, LI]), (0, wI.d)("leaderboardResponse", (II => {
        let {
          category: JI,
          timeframe: iI,
          seeTop: pI,
          data: rI
        } = II;
        const mI = ZI.current;
        JI === (null === mI || void 0 === mI ? void 0 : mI.category) && iI === mI.timeframe && pI === mI.seeTop && (DI(rI), cI(!1))
      }));
      const [yI, cI] = (0, rI.useState)(!0);

      function nI(II) {
        const JI = Vg(PI.gameBridge.latest("players"));
        for (let iI = 0; iI < II.length; iI++)
          if (II[iI].name === JI) return II[iI].place;
        return null
      }
      const [CI, FI] = (0, rI.useState)(!1), [NI, AI] = (0, rI.useState)(null);
      (0, rI.useEffect)((() => {
        if (eI && !CI) {
          const II = nI(eI);
          null !== II && II < (iI.lastSeenPlayerPlace || 0) && AI(iI.lastSeenPlayerPlace - II), FI(!0)
        }
      }), [eI, iI, CI]), (0, rI.useEffect)((() => () => {
        (null === eI || void 0 === eI ? void 0 : eI.length) > 0 && (iI.lastSeenPlayerPlace = nI(eI))
      }), [eI, iI]);
      const VI = (0, rI.useRef)(null),
        [bI, WI] = (0, rI.useState)(void 0);
      return (0, rI.useEffect)((() => {
        var II, JI;
        bI !== (null === (II = VI.current) || void 0 === II ? void 0 : II.offsetHeight) && WI(null === (JI = VI.current) || void 0 === JI ? void 0 : JI.offsetHeight)
      })), pI.isLoggedIn() ? (0, uI.jsxs)(uI.Fragment, {
        children: [(0, uI.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, uI.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, uI.jsx)(Ng.e, {
              options: JI.map((II => ({
                label: II.label,
                value: II.value
              }))),
              value: EI,
              onChange: II => {
                gI(II)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, uI.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, uI.jsx)(Ng.e, {
              options: YI.Sc.map((II => ({
                value: II,
                label: II,
                className: "LBDropdownMenuItem"
              }))),
              value: xI,
              onChange: II => {
                kI(II.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), qI ? (0, uI.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              XI(!LI)
            },
            children: LI ? "See Yourself" : "See Top"
          }) : null]
        }), (0, uI.jsx)("div", {
          className: "LBTableWrapper",
          children: yI ? (0, uI.jsx)("div", {
            className: "LoaderContainer",
            children: (0, uI.jsx)(Ag.d, {})
          }) : null === NI ? (0, uI.jsx)(uI.Fragment, {
            children: (0, uI.jsxs)("table", {
              className: "LBTable",
              children: [(0, uI.jsx)("thead", {
                className: "LBTableTHead",
                ref: VI,
                children: (0, uI.jsxs)("tr", {
                  children: [(0, uI.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, uI.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, uI.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: EI.label.toUpperCase()
                  })]
                })
              }), (0, uI.jsx)("tbody", {
                children: eI.map((II => (0, uI.jsxs)("tr", {
                  className: "LBTableTR " + (II.name === mI ? "LBTableTRYou" : ""),
                  children: [(0, uI.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${II.place}`
                  }), (0, uI.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, uI.jsx)(MI.c, {
                      text: [{
                        entityName: II.name
                      }]
                    })
                  }), (0, uI.jsx)("td", {
                    className: "LBTableTD",
                    children: II.stat
                  })]
                }, II.place)))
              })]
            })
          }) : (0, uI.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              AI(null)
            },
            children: (0, uI.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, uI.jsx)("div", {
                className: "TriangleUp"
              }), (0, uI.jsx)("div", {
                className: "LBIncreaseText",
                children: `${NI} Place${NI>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, uI.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, uI.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, uI.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var Wg = iI(4544);
    const Gg = (0, rI.memo)((function(II) {
      let {
        show: JI,
        onClose: iI
      } = II;
      (0, FI.e)();
      const pI = (0, ZI.m)("_tasks"),
        mI = (0, ZI.m)("_availableLeaderboards"),
        [EI, gI] = (0, rI.useState)({});
      pI && Object.keys(pI).length > 0 && 0 === Object.keys(EI).length && gI(pI);
      const [wI] = (0, rI.useState)({
        tasks: {},
        leaderboard: {}
      }), MI = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!pI && Object.keys(pI).length > 0,
          content: (0, uI.jsx)(yg, {
            tasks: pI,
            lastDisplayedTasks: EI
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === mI || void 0 === mI ? void 0 : mI.length) > 0,
          content: (0, uI.jsx)(bg, {
            lbStats: mI,
            storedState: wI.leaderboard
          })
        }
      };

      function xI() {
        for (const II in MI)
          if (MI[II].getIsDefined()) return II;
        return null
      }
      const [kI, eI] = (0, rI.useState)(xI());

      function PI() {
        gI({
          ...pI
        }), iI()
      }(0, rI.useEffect)((() => {
        kI || eI(xI())
      }), [xI()]), (0, hg.b)(!0, kI && JI), (0, rI.useEffect)((() => {
        JI && !kI && (console.log("CLOSE"), PI())
      }), [JI, kI]);
      const [DI, LI] = (0, rI.useState)(!1);
      return (0, rI.useEffect)((() => {
        JI && kI && !DI && LI(!0)
      }), [JI, DI, kI]), (0, rI.useEffect)((() => {
        !DI && pI && "tasks" !== kI && eI("tasks")
      }), [DI, pI, kI]), (0, uI.jsx)(uI.Fragment, {
        children: kI ? (0, uI.jsx)(Nr.d, {
          className: "RetentionFeaturesWrapper",
          show: JI,
          children: (0, uI.jsxs)(Kr.c, {
            close: PI,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, uI.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, uI.jsx)(og, {}), (0, uI.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, uI.jsx)(jg, {
                  setCategory: eI,
                  menuCategories: MI,
                  selectedCat: kI
                }), (0, uI.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: MI[kI].content
                })]
              })]
            }), (0, uI.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: gi.featureFlags.useDiscord && (0, uI.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, uI.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, uI.jsx)(fg, {
                    tasks: pI
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function jg(II) {
      let {
        selectedCat: JI,
        setCategory: iI,
        menuCategories: pI
      } = II;
      return (0, uI.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(pI).map((II => pI[II].getIsDefined() ? (0, uI.jsx)(cr.d, {
          level: 2,
          className: "MenuHeaderCategory " + (II === JI ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            iI(II)
          },
          children: pI[II].Title
        }, II) : null))
      })
    }

    function og() {
      const II = (0, ZI.m)("currencyAmounts");
      return (0, uI.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== II && void 0 !== II ? II : {}).map((JI => {
          const iI = II[JI];
          return iI.hidden ? null : (0, uI.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, uI.jsx)(fI.d, {
              name: iI.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: iI.iconColour
              }
            }), (0, uI.jsx)("div", {
              className: "UiCurrencyAmount",
              children: iI.amount
            })]
          }, JI)
        }))
      })
    }

    function fg(II) {
      let {
        tasks: JI
      } = II;
      return (0, uI.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          KI.g.setItem("DiscordPressed", !0), PI.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, Wg.e)("discord_visit"), "joinDiscord" in JI && eI.p.Mx("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, uI.jsx)(fI.d, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, uI.jsx)(qg.e, {})]
      })
    }
    var sg = iI(38810),
      tg = iI(7172),
      Sg = iI(765),
      Tg = iI(1596),
      dg = iI(5605),
      ag = iI(3098),
      Og = iI(3205),
      Yg = iI(2748),
      Rg = iI(1622),
      Qg = iI(42526),
      Ug = iI(42530),
      lg = iI(42538),
      vg = iI(42542),
      zg = iI(42547),
      Bg = iI(5496);

    function Iw(II) {
      let {
        playersHere: JI,
        exclude: iI,
        mC: pI
      } = II;
      const {
        t: mI
      } = (0, yI.D)(), EI = (0, Bg.i)(Bg.h), [gI, wI] = (0, rI.useState)([]), MI = [], xI = (II, JI) => {
        const pI = [...iI, ...MI.map((II => II.player.name))];
        MI.length < 3 && !(0, Ug.j)(pI, II.name) && MI.push({
          player: II,
          status: JI
        })
      };
      for (const rI of JI) xI((0, zg.h)(rI.name, rI.cosmetics, rI.ranks), mI("worldSocial:inThisWorld"));
      if ("loaded" === EI.state.status)
        for (const rI of EI.state.recentPlayers) rI.preview.name && !rI.preview.isError && xI({
          ...rI.preview,
          location: {
            status: "offline"
          }
        }, mI("worldSocial:playedWithYou"));
      const kI = II => {
        wI((JI => [...JI, II])), pI(II).finally((() => {
          wI((JI => JI.filter((JI => JI !== II))))
        }))
      };
      return (0, uI.jsx)(uI.Fragment, {
        children: MI.map(((II, JI) => {
          let {
            player: iI,
            status: pI
          } = II;
          return (0, uI.jsx)(zg.e, {
            zIndex: MI.length - JI,
            player: iI,
            status: pI,
            onSendFriendRequest: () => {
              kI(iI.name)
            },
            actions: (0, uI.jsx)(oI.g, {
              tooltipInner: (0, uI.jsx)(uI.Fragment, {
                children: mI("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, uI.jsx)(Cr.g, {
                className: "FriendRequestButton",
                disabled: gI.includes(iI.name),
                ariaLabel: `${mI("recentPlayers:addFriend")} ${iI.name}`,
                onClick: () => {
                  kI(iI.name)
                },
                children: (0, uI.jsx)(fI.d, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${iI.name}`)
        }))
      })
    }
    var Jw = iI(42558),
      iw = iI(3112),
      pw = iI(441),
      rw = iI(2063),
      mw = iI(3411),
      Ew = iI(7157);
    const gw = ["auto", "auto_existing"];

    function ww(II) {
      return gw.includes(II)
    }

    function Mw(II, JI) {
      const iI = (0, pw.$)(II);
      return null !== JI && (0, pw.$)(JI) === iI || (0, Ew.c)().some((II => (0, pw.$)(II.name) === iI))
    }
    const uw = new Set;

    function xw(II) {
      return `worldSocialSeen:${II}`
    }

    function kw(II) {
      return !II || uw.has(II) || !0 === KI.g.getItem(xw(II))
    }

    function ew(II) {
      II && !uw.has(II) && (uw.add(II), KI.g.setItem(xw(II), !0))
    }
    var Pw = iI(4394),
      Dw = iI(4398);

    function Lw(II) {
      let {
        show: JI,
        onClose: iI,
        opener: pI
      } = II;
      const {
        lobbyName: mI,
        shownLobbyName: EI
      } = (0, UI.n)("connectedGame");
      return (0, rI.useEffect)((() => {
        JI && (0, Gp.reportAnalyticsClick)({
          id: "world_social.open",
          value: pI
        })
      }), [JI]), (0, uI.jsx)(Kr.c, {
        show: JI && null !== mI,
        close: iI,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== pI,
        children: JI && null !== mI && (0, uI.jsx)(Xw, {
          lobbyName: mI,
          worldCode: null !== EI && void 0 !== EI ? EI : mI,
          onClose: iI
        }, mI)
      })
    }

    function Xw(II) {
      var JI;
      let {
        lobbyName: iI,
        worldCode: pI,
        onClose: mI
      } = II;
      const {
        t: EI
      } = (0, yI.D)(), gI = (0, rI.useRef)(null), {
        settings: wI,
        loading: MI,
        answered: xI,
        change: kI,
        retry: eI
      } = (0, Qg.l)(iI), PI = (0, QE.l)(), DI = (0, UI.n)("players"), LI = (0, UI.n)("hiddenPlayerNames"), [XI, qI] = (0, rI.useState)([]), [hI, ZI] = (0, rI.useState)([]), [KI, cI] = (0, rI.useState)(!1), nI = (0, Pw.b)(), CI = (0, rI.useMemo)((() => {
        var II, JI;
        const iI = null === DI.localId ? null : null !== (II = null === (JI = DI.byId[DI.localId]) || void 0 === JI ? void 0 : JI.name) && void 0 !== II ? II : null;
        return DI.ids.flatMap((II => {
          const JI = DI.byId[II];
          return null !== JI && void 0 !== JI && JI.name && JI.name !== iI ? [{
            name: JI.name,
            cosmetics: JI.cosmetics,
            ranks: JI.ranks
          }] : []
        }))
      }), [DI]), FI = (0, rI.useMemo)((() => (0, Ug.h)(PI.friends, iI, CI.map((II => II.name)))), [PI.friends, iI, CI]), NI = gi.featureFlags.canSeeRealPlayerNames ? CI.filter((II => null === (0, Rg.c)(II.name, LI))) : [], AI = null !== wI && void 0 !== wI && wI.canManage ? wI : null, VI = null !== AI, bI = null !== (JI = null === wI || void 0 === wI ? void 0 : wI.visibility) && void 0 !== JI ? JI : null, WI = "whitelist" === (null === AI || void 0 === AI ? void 0 : AI.visibility), GI = "private" === bI || "whitelist" === bI && !VI, {
        userContext: jI
      } = (0, HI.b)();
      (0, rI.useEffect)((() => {
        VI && Mw(iI, jI.getPersonalWorldLobbyName()) && ew(jI.whamm)
      }), [VI, iI, jI]);
      const sI = GI ? EI("whitelist" === bI ? "socialBar:inviteWorldManagersOnly" : VI ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        tI = null === sI;
      (0, rI.useEffect)((() => GI ? void 0 : UE.k.quietFriendAdded()), [GI]), (0, rI.useEffect)((() => UE.k.quietFriendRequests()), []);
      const SI = (0, rI.useRef)(!1);
      (0, rI.useEffect)((() => {
        const II = gI.current,
          JI = !SI.current;
        SI.current = !0;
        const iI = null === document.activeElement || document.activeElement === document.body;
        null !== II && void 0 !== II && II.contains(document.activeElement) || !JI && !iI || (0, Ni.e)() || null === II || void 0 === II || II.focus({
          preventScroll: !0
        })
      }), [tI]), (0, rI.useEffect)((() => {
        const II = II => {
          "Escape" !== II.key || null !== document.activeElement && document.activeElement !== document.body || mI()
        };
        return document.addEventListener("keydown", II), () => {
          document.removeEventListener("keydown", II)
        }
      }), [mI]);
      const TI = null === wI && !xI,
        dI = (MI || PI.loading) && 0 === PI.friends.length,
        aI = PI.friends.flatMap((II => II.name ? [II.name] : [])),
        OI = XI.filter((II => !(0, Ug.j)(aI, II))),
        YI = FI.length + 3,
        RI = OI.length + YI,
        QI = KI ? PI.requests : PI.requests.slice(0, 1),
        lI = async function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const iI of (0, Ug.l)(II, tg.B)) {
            if (!await kI({
                whitelistAdd: iI
              }, (II => (0, Ug.t)(II, iI, !0)), {
                quiet: JI
              })) return !1
          }
          return !0
        }, vI = II => {
          if (WI && AI) return {
            on: (0, Ug.j)(AI.whitelist, II),
            onChange: JI => {
              (0, Gp.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: JI ? "on" : "off"
              }), kI(JI ? {
                whitelistAdd: [II]
              } : {
                whitelistRemove: II
              }, (iI => (0, Ug.t)(iI, [II], JI)))
            }
          }
        }, zI = async (II, JI) => {
          (0, Gp.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: JI
          });
          const iI = await (0, Og.h)(II, "world_social");
          return (0, Og.c)(iI, II, {
            announceSent: !1
          }), "failed" !== iI.kind && ("sent" === iI.kind && qI((JI => (0, Ug.j)(JI, II) ? JI : [...JI, II])), WI && await lI([II]), !0)
        };
      return (0, uI.jsxs)(cr.d, {
        level: 3,
        surface: "panel",
        ref: gI,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: II => {
          II.target === II.currentTarget && " " === II.key && II.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, uI.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, uI.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: EI("worldSocial:title")
          }), (0, uI.jsx)(Cr.l, {
            className: "WorldSocialClose",
            onClick: mI
          })]
        }), TI && (0, uI.jsx)("div", {
          className: "WorldSocialLoading",
          children: (0, uI.jsx)(Ag.d, {})
        }), !TI && (0, uI.jsxs)(uI.Fragment, {
          children: [(0, uI.jsx)(lg.e, {
            worldCode: pI,
            message: sI,
            discordInvite: (0, jr.isDiscordClient)()
          }), null === wI && !MI && (0, uI.jsx)("button", {
            type: "button",
            className: "WorldSocialLoadFailed",
            onClick: eI,
            children: EI("worldSocial:loadFailed")
          }), VI && null !== bI && (0, uI.jsx)(vg.b, {
            visibility: bI,
            onPick: II => {
              (async II => {
                if (II === bI) return;
                (0, Gp.reportAnalyticsClick)({
                  id: "world_social.set_mode",
                  value: II
                });
                const JI = [...iw.f.getRecentlyInvited(iI), ...hI],
                  pI = "whitelist" === II && wI ? (0, Ug.e)(FI, JI, wI.whitelist) : [];
                await kI({
                  setVisibility: II
                }, (JI => ({
                  ...JI,
                  visibility: II
                }))) && await lI(pI)
              })(II)
            }
          }), PI.requests.length > 0 && (0, uI.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, uI.jsx)(dg.e, {
              label: (0, uI.jsxs)(uI.Fragment, {
                children: [(0, uI.jsx)(fI.d, {
                  name: Yg.i
                }), " ", EI("socialBar:requests")]
              }),
              meta: (0, uI.jsxs)(uI.Fragment, {
                children: [PI.requests.length, PI.requests.length === Tg.q && (0, uI.jsx)("span", {
                  className: "SocialSectionTitleLimit",
                  children: EI("socialBar:limitReached")
                }), !KI && PI.requests.length > 1 && (0, uI.jsx)("button", {
                  type: "button",
                  className: "WorldSocialMoreRequests",
                  onClick: () => {
                    cI(!0)
                  },
                  children: EI("worldSocial:moreRequests", {
                    count: PI.requests.length - 1
                  })
                })]
              })
            }), (0, uI.jsx)("div", {
              className: "PlayerRows",
              children: QI.map(((II, JI) => (0, uI.jsx)(zg.e, {
                zIndex: QI.length - JI,
                player: II,
                actions: (0, uI.jsxs)(uI.Fragment, {
                  children: [(0, uI.jsx)(oI.g, {
                    tooltipInner: (0, uI.jsx)(uI.Fragment, {
                      children: EI("general:accept")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, uI.jsx)(Cr.g, {
                      className: "FriendRequestButton",
                      ariaLabel: `${EI("general:accept")} ${II.name}`,
                      analyticsClick: {
                        id: "social.accept_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, Og.f)(II.name, !0, {
                          source: "world_social"
                        })
                      },
                      children: (0, uI.jsx)(fI.d, {
                        name: "check"
                      })
                    })
                  }), (0, uI.jsx)(oI.g, {
                    tooltipInner: (0, uI.jsx)(uI.Fragment, {
                      children: EI("general:decline")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, uI.jsx)(Cr.k, {
                      className: "FriendRequestButton",
                      ariaLabel: `${EI("general:decline")} ${II.name}`,
                      analyticsClick: {
                        id: "social.decline_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, Og.f)(II.name, !1, {
                          source: "world_social"
                        })
                      },
                      children: (0, uI.jsx)(fI.d, {
                        name: "xmark"
                      })
                    })
                  })]
                })
              }, `incoming:${II.name}`)))
            })]
          }), (0, uI.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, uI.jsx)(dg.e, {
              label: (0, uI.jsxs)(uI.Fragment, {
                children: [(0, uI.jsx)(fI.d, {
                  name: Yg.e
                }), " ", EI("socialBar:friends")]
              }),
              meta: PI.loaded && !GI ? PI.friends.length : void 0
            }), (0, uI.jsx)(Jw.c, {
              label: EI("socialBar:sendRequest"),
              icon: "user-plus",
              placeholder: EI("worldSocial:addFriendPlaceholder"),
              onSubmit: async II => await zI(II, "field") ? {
                ok: !0
              } : {
                ok: !1,
                error: null
              }
            }), dI && (0, uI.jsx)("div", {
              className: "WorldSocialLoading",
              children: (0, uI.jsx)(Ag.d, {})
            }), !dI && (0, uI.jsxs)(uI.Fragment, {
              children: [(0, uI.jsxs)("div", {
                className: "PlayerRows",
                children: [OI.map(((II, JI) => (0, uI.jsx)(zg.e, {
                  zIndex: RI - JI,
                  player: (0, zg.h)(II, null),
                  status: EI("worldSocial:requestSent"),
                  Tx: vI(II)
                }, `request:${II}`))), !GI && FI.map(((II, JI) => (0, uI.jsx)(zg.c, {
                  zIndex: YI - JI,
                  row: II,
                  Tx: vI(II.friend.name),
                  canInvite: (0, Ug.d)(wI) && "here" !== II.place,
                  invited: hI.includes(II.friend.name),
                  onInvite: () => {
                    (async II => {
                      (0, Gp.reportAnalyticsClick)({
                        id: "world_social.invite",
                        value: "friend"
                      });
                      const JI = () => {
                        ZI((JI => JI.filter((JI => JI !== II))))
                      };
                      ZI((JI => [...JI, II]));
                      const pI = (0, Ug.p)(wI, II);
                      if ("none" !== pI) {
                        const iI = lI([II], "quiet" === pI);
                        if ("required" === pI && !await iI) return void JI()
                      }
                      await (0, ag.l)(II, "game", {
                        announceSent: !1,
                        source: "world_social"
                      }) ? (iw.f.record(iI, II), setTimeout(JI, Sg.x)) : JI()
                    })(II.friend.name)
                  }
                }, II.friend.name))), PI.loaded && 0 === PI.friends.length && (0, uI.jsx)(Iw, {
                  playersHere: NI,
                  exclude: XI,
                  mC: II => zI(II, "suggestion")
                })]
              }), WI && PI.loaded && 0 === PI.friends.length && 0 === OI.length && (0, uI.jsx)("div", {
                className: "WorldSocialEmpty",
                children: EI("worldSocial:whitelistNoFriends")
              })]
            })]
          })]
        }), nI && (0, uI.jsxs)(Cr.V, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, Dw.e)({
              page: "players",
              source: "invite_popup"
            }), mI()
          },
          children: [(0, uI.jsx)(fI.d, {
            name: "users-gear"
          }), " ", EI("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var Hw = iI(4433);

    function qw(II) {
      let {
        show: JI,
        onClose: iI,
        option: pI
      } = II;
      const mI = (0, UI.l)("connectedGame", (II => (0, Hw.e)(II) ? II.lobbyName : null));
      return function(II) {
        const {
          gameEntrySource: JI,
          loadingOverlayVisible: iI
        } = (0, hI.o)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: pI
        } = (0, HI.b)(), mI = (0, UI.n)("localPlayerAlive"), EI = (0, UI.l)("players", (II => null !== II.localId && void 0 !== II.byId[II.localId])), gI = (0, LI.n)(), wI = (0, rI.useRef)(null), MI = (0, rI.useRef)(null), uI = "worldCreation" === JI, xI = pI.whamm, kI = pI.getPersonalWorldLobbyName();
        (0, rI.useEffect)((() => {
          var JI;
          null !== II && (null === (JI = MI.current) || void 0 === JI ? void 0 : JI.lobbyName) !== II && null !== yw(II, uI, xI, kI) && (MI.current = (0, Qg.h)(II))
        }), [uI, II, xI, kI]), (0, rI.useEffect)((() => {
          if (null !== II && (!iI && mI && EI)) return gI.whenShown((() => {
            var JI;
            const iI = wI.current === II ? null : yw(II, uI, xI, kI);
            if (null === iI) return;
            const pI = (null === (JI = MI.current) || void 0 === JI ? void 0 : JI.lobbyName) === II ? MI.current : (0, Qg.h)(II);
            MI.current = null, wI.current = II,
              function(II, JI, iI, pI) {
                const {
                  lobbyName: rI
                } = II, mI = () => {
                  ! function(II, JI) {
                    if (!Aw()) return void JI(!0);
                    const iI = performance.now() + Fw;
                    let pI = 0;
                    const rI = () => {
                      pI = Aw() ? 0 : pI + 1, pI >= 2 ? JI(!0) : !Nw(II) || performance.now() > iI ? JI(!1) : setTimeout(rI, Cw)
                    };
                    setTimeout(rI, Cw)
                  }(rI, (mI => {
                    var EI;
                    pI();
                    const gI = "auto_existing" === JI && kw(iI);
                    mI && Nw(rI) && !Zw(rI) && !gI && (nw(II) ? Kw(rI) : (Kw(rI), ew(iI), function(II) {
                      const JI = rg.c.world_social_popup_v1;
                      return (0, rg.k)("world_social_popup_v1"), (0, Gp.reportAnalyticsClick)({
                        id: "world_social.auto_open",
                        value: `${JI}:${(0,mw.b)()}:${II}`
                      }), (0, rw.flushClientAnalyticsEvents)(), "auto_open" === JI
                    }(JI) && ((0, Qg.e)(II), xJ.b.toggleDialog("inviteLink", JI), "inviteLink" !== (null === (EI = xJ.b.topDialog()) || void 0 === EI ? void 0 : EI.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open"))))
                  }))
                };
                if ("auto" === JI && !nw(II)) return void mI();
                II.response.then((II => {
                  if (!("error" in II)) return II.settings.canManage ? void mI() : (Kw(rI), void pI());
                  pI()
                }))
              }(pI, iI, xI, (() => {
                wI.current === II && (wI.current = null)
              }))
          }))
        }), [gI, uI, iI, II, mI, EI, xI, kI])
      }(mI), (0, rI.useEffect)((() => {
        JI && null !== mI && Kw(mI)
      }), [JI, mI]), null !== mI ? (0, uI.jsx)(Lw, {
        show: JI,
        onClose: iI,
        opener: ww(pI) ? pI : "icon"
      }) : (0, uI.jsx)(sg.e, {
        show: JI,
        onClose: iI
      })
    }
    const hw = new Set;

    function Zw(II) {
      return hw.has(II) || !!KI.k.getItem(`worldSocialShown:${II}`)
    }

    function Kw(II) {
      hw.add(II), KI.k.setItem(`worldSocialShown:${II}`, !0)
    }

    function yw(II, JI, iI, pI) {
      return Zw(II) ? null : function(II) {
        let {
          justMade: JI,
          playerId: iI,
          lobbyName: pI,
          personalWorld: rI
        } = II;
        return JI ? "auto" : !kw(iI) && Mw(pI, rI) ? "auto_existing" : null
      }({
        justMade: JI,
        playerId: iI,
        lobbyName: II,
        personalWorld: pI
      })
    }

    function nw(II) {
      let {
        answer: JI
      } = II;
      return null !== JI && "settings" in JI && !JI.settings.canManage
    }
    const Cw = 500,
      Fw = 3e4;

    function Nw(II) {
      return "inGame" === hI.d.get("gameState") && PI.gameBridge.latest("connectedGame").lobbyName === II
    }

    function Aw() {
      return (0, Ni.e)() || hI.d.get("loadingOverlayVisible") || (0, Mi.v)()
    }
    var Vw = iI(41729),
      bw = iI(6179),
      Ww = iI(2651),
      Gw = iI(6171);

    function jw(II, JI, iI) {
      return Gw.c.overridesTexture(II) ? Gw.c.getTexture(II, JI).url : iI
    }
    var ow = iI(13795);
    const fw = (II, JI) => {
        (0, rI.useEffect)((() => {
          setTimeout((() => {
            II && II.current && II.current.focus()
          }), 1)
        }), [JI])
      },
      sw = (0, rI.memo)((function(II) {
        let {
          isInputActive: JI,
          onClose: iI,
          onChange: pI,
          textAreaRef: rI,
          fontSize: mI,
          lineHeight: EI,
          currText: gI
        } = II;
        return (0, uI.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, uI.jsx)("img", {
            src: jw("board_full", bw.g.BLOCK, ow),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, uI.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: gI,
            ref: rI,
            style: {
              fontSize: `${mI}rem`,
              lineHeight: `${EI}rem`
            },
            onKeyDown: II => {
              "Escape" !== II.key && (II.stopPropagation(), "Tab" === II.key && function(II) {
                II.preventDefault();
                const JI = II.target,
                  {
                    value: iI
                  } = JI;
                let pI = JI.selectionStart,
                  rI = JI.selectionEnd,
                  mI = iI.slice(pI, rI);
                if (!mI.includes("\n") && !II.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; pI > 0 && "\n" !== iI[pI - 1];) pI--;
                const EI = "\n" === iI[rI - 1];
                EI && rI--;
                mI = iI.slice(pI, rI);
                const gI = mI.split("\n").map((JI => II.shiftKey ? JI.replace(/^\t/, "") : "\t" + JI)).join("\n");
                if (II.shiftKey && iI.slice(pI, rI) === gI) return;
                let {
                  selectionStart: wI
                } = JI;
                JI.setSelectionRange(pI, rI), wI > pI && (!II.shiftKey || "\t" === mI[0]) && (wI += II.shiftKey ? -1 : 1);
                rI = pI + gI.length + (EI ? 1 : 0), document.execCommand("insertText", !1, gI), JI.setSelectionRange(wI, rI)
              }(II), (0, Ww.x)(II.code) && iI())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: pI
          })]
        })
      }));

    function tw(II) {
      return 1.3 * II
    }
    const Sw = (0, rI.memo)((function(II) {
        let {
          show: JI,
          onOpen: iI,
          onClose: pI
        } = II;
        const [mI, EI] = (0, rI.useState)(null), [gI, wI] = (0, rI.useState)(""), [MI, xI] = (0, rI.useState)(0), [kI, eI] = (0, rI.useState)(null), [DI, LI] = (0, rI.useState)({
          text: "",
          textSize: 0
        }), XI = (II, JI) => kI ? (0, Vw.l)(II, JI, kI.width, kI.height) : (0, Vw.e)(II, JI), HI = II => {
          wI(XI(gI, II)), xI(II), KI.g.setItem("lastBoardTextSize", II)
        }, qI = () => {
          pI(), kI && gI === DI.text && MI === DI.textSize || PI.gameBridge.send("writeOnBoard", {
            pos: mI,
            text: gI,
            jE: (0, Vw.q)(DI.text),
            textSize: MI
          })
        };
        (0, UI.e)("boardEditRequested", (II => {
          var rI, mI;
          if (!gi.featureFlags.canSeePlayerWrittenText) return;
          if (null === II) return EI(null), void(JI && pI());
          const {
            pos: gI,
            noticeboardSpan: MI,
            text: uI
          } = II;
          EI(gI), eI(MI), wI(uI);
          const kI = null !== (rI = null !== (mI = II.textSize) && void 0 !== mI ? mI : KI.g.getItem("lastBoardTextSize")) && void 0 !== rI ? rI : 0;
          xI(kI), LI({
            text: uI,
            textSize: kI
          }), KI.g.setItem("lastBoardTextSize", kI), iI()
        }));
        const hI = (0, rI.useRef)(null);
        fw(hI, JI), (0, ui.u)(hI, {
          kind: "sign",
          submit: qI
        });
        const ZI = function(II, JI) {
            const iI = Vw.b[II];
            if (!JI) return iI.uiFontSize;
            const {
              numLines: pI,
              charsPerLine: rI
            } = (0, Vw.t)(JI.width, JI.height, II);
            return iI.uiFontSize * Math.min(iI.charsPerLine / rI, iI.numLines / pI)
          }(MI, kI),
          yI = tw(ZI);
        return (0, uI.jsxs)(Kr.c, {
          className: "WriteOnBoardBg",
          close: qI,
          escDoesExit: !0,
          show: JI,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, uI.jsx)(sw, {
            isInputActive: () => JI,
            onClose: qI,
            onChange: II => {
              wI(XI(II.target.value, MI))
            },
            textAreaRef: hI,
            fontSize: ZI,
            lineHeight: yI,
            currText: gI
          }), (0, uI.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, uI.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, uI.jsx)(Cr.g, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                HI(0)
              },
              disabled: 0 === MI,
              children: "Small"
            }), (0, uI.jsx)(Cr.g, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                HI(1)
              },
              disabled: 1 === MI,
              children: "Medium"
            }), (0, uI.jsx)(Cr.g, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                HI(2)
              },
              disabled: 2 === MI,
              children: "Large"
            })]
          })]
        })
      })),
      Tw = (0, rI.memo)((function(II) {
        let {
          show: JI,
          onOpen: iI,
          onClose: pI
        } = II;
        const [mI, EI] = (0, rI.useState)(""), gI = () => {
          pI(), PI.gameBridge.send("writeNameTag", mI)
        };
        (0, wI.d)("EditNameTag", (II => {
          gi.featureFlags.canSeePlayerWrittenText && null !== II && (EI(II), iI())
        }));
        const MI = (0, rI.useRef)(null);
        fw(MI, JI), (0, ui.u)(MI, {
          kind: "nameTag",
          submit: gI
        });
        const xI = Vw.B.nameTag.uiFontSize,
          kI = tw(xI);
        return (0, uI.jsxs)(Kr.c, {
          className: "WriteOnBoardBg",
          close: gI,
          escDoesExit: !0,
          show: JI,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, uI.jsx)("div", {
            className: "NameTagTrim",
            children: (0, uI.jsx)(sw, {
              isInputActive: () => JI,
              onClose: gI,
              onChange: II => {
                const JI = II.target.value.replaceAll("\n", "");
                EI((0, Vw.o)(JI, "nameTag"))
              },
              textAreaRef: MI,
              fontSize: xI,
              lineHeight: kI,
              currText: mI
            })
          }), (0, uI.jsx)(Cr.g, {
            onClick: gI,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var dw = iI(813),
      aw = iI(21850);

    function Ow(II, JI, iI, pI, rI) {
      const mI = (0, dw.Y)(II);
      return mI[JI] = iI, {
        pages: mI,
        title: pI,
        published: rI
      }
    }
    class Yw {
      constructor(II) {
        this.read = II, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(II) {
        this.clearTimer(), this.sentKey = JSON.stringify(II), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(II) {
        const JI = this.sentAt + 600 - Date.now();
        JI <= 0 ? this.sendIfChanged(II) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), JI))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(II) {
        this.clearTimer();
        const JI = JSON.stringify(II);
        this.opening || JI === this.sentKey || (this.sentKey = JI, this.sentSinceOpen = !0, this.sentAt = Date.now(), PI.gameBridge.send("writeBook", II))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const Rw = (0, rI.memo)((function(II) {
      let {
        show: JI,
        onOpen: iI,
        onClose: pI
      } = II;
      const [mI, EI] = (0, rI.useState)(""), [gI, MI] = (0, rI.useState)(0), [xI, kI] = (0, rI.useState)(!1), [eI, PI] = (0, rI.useState)((0, dw.Y)([])), [DI, LI] = (0, rI.useState)("Title"), [XI, HI] = (0, rI.useState)(!0), qI = () => Ow(eI, gI, mI, DI, !XI), hI = (0, rI.useRef)(qI), [ZI] = (0, rI.useState)((() => new Yw((() => hI.current()))));
      (0, rI.useLayoutEffect)((() => {
        hI.current = qI, ZI.rendered()
      })), (0, rI.useEffect)((() => {
        if (!JI) return;
        const II = () => {
            "hidden" === document.visibilityState && ZI.saveNow()
          },
          iI = () => {
            ZI.saveNow()
          };
        return document.addEventListener("visibilitychange", II), window.addEventListener("pagehide", iI), () => {
          document.removeEventListener("visibilitychange", II), window.removeEventListener("pagehide", iI), ZI.saveNow()
        }
      }), [JI, ZI]);
      (0, wI.d)("gameConnectionResumed", (() => {
        ZI.resumed()
      })), (0, wI.d)("EditBook", (II => {
        let {
          pages: JI,
          title: pI,
          isPublished: rI
        } = II;
        var mI, gI;
        gi.featureFlags.canSeePlayerWrittenText && (null !== JI ? (ZI.opened(Ow(JI, 0, null !== (mI = JI[0]) && void 0 !== mI ? mI : "", pI, rI)), PI(JI), EI(null !== (gI = JI[0]) && void 0 !== gI ? gI : ""), LI(pI), MI(0), kI(!1), HI(!rI), iI()) : PI((0, dw.Y)([])))
      }));
      const KI = (0, rI.useRef)(null),
        yI = (0, rI.useRef)(null);
      fw(KI, JI), (0, ui.u)(KI, {
        kind: "book"
      }), (0, ui.u)(yI, {
        kind: "gE"
      });
      const cI = Vw.B.book.uiFontSize,
        nI = tw(cI),
        CI = II => {
          xI && (eI[gI] = mI, kI(!1)), EI(eI[II]), MI(II)
        };
      return (0, uI.jsxs)(Kr.c, {
        className: "WriteOnBoardBg",
        close: () => {
          ZI.saveNow(), pI()
        },
        escDoesExit: !0,
        show: JI,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, uI.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, uI.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: DI,
            ref: yI,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${nI}rem`
            },
            onKeyDown: II => {
              XI && II.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: II => {
              let JI = II.target.value;
              JI = (0, Vw.o)(JI, "gE"), LI(JI)
            },
            readOnly: !XI
          }), (0, uI.jsx)("img", {
            src: jw("book_page", bw.g.ITEM, aw),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, uI.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, uI.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: mI,
              ref: KI,
              style: {
                fontSize: `${cI}rem`,
                lineHeight: `${nI}rem`
              },
              onKeyDown: II => {
                XI && II.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: II => {
                const JI = II.target.value;
                EI((0, Vw.o)(JI, "book")), kI(!0)
              },
              readOnly: !XI
            })
          })]
        }), (0, uI.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, uI.jsx)(Cr.g, {
            disabled: 0 === gI,
            onClick: () => {
              CI(gI - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, uI.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, uI.jsx)(Cr.g, {
            disabled: 9 === gI,
            onClick: () => {
              CI(gI + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, uI.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, uI.jsx)(Cr.g, {
            onClick: () => {
              HI(!XI), ZI.save({
                ...qI(),
                published: XI
              })
            },
            className: "BookNavButton",
            children: XI ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var Qw = iI(4420),
      Uw = iI(12237);

    function lw(II) {
      let {
        show: JI,
        buttons: iI
      } = II;
      const {
        t: pI
      } = (0, yI.D)(), mI = (0, rI.useRef)(null);
      return (0, rI.useEffect)((() => {
        var II, iI;
        const pI = JI ? (0, Qw.C)() : null;
        if (!pI || !(0, zI.l)()) return;
        const rI = (0, Qw.j)().findIndex((II => II.id === pI));
        (0, Uw.s)(null !== (II = null === (iI = mI.current) || void 0 === iI ? void 0 : iI.children[rI]) && void 0 !== II ? II : null)
      }), [JI]), 0 === iI.length ? null : (0, uI.jsx)("div", {
        ref: mI,
        className: "ClientGameInventoryButtons",
        onPointerDown: II => {
          II.stopPropagation()
        },
        onPointerUp: II => {
          II.stopPropagation()
        },
        children: iI.map((II => {
          const JI = pI(II.labelKey);
          return (0, uI.jsxs)(Cr.p, {
            className: II.className,
            disabled: II.disabled,
            onClick: () => {
              (0, Qw.t)(II)
            },
            ariaLabel: II.iconOnly ? JI : void 0,
            title: II.iconOnly ? JI : void 0,
            children: [II.icon && (0, uI.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === II.icon.kind && (0, uI.jsx)(GI.e, {
                itemName: II.icon.name,
                amount: 0
              }), "image" === II.icon.kind && (0, uI.jsx)("img", {
                src: II.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === II.icon.kind && (0, uI.jsx)(fI.d, {
                name: II.icon.name
              })]
            }), !II.iconOnly && JI]
          }, II.id)
        }))
      })
    }
    var vw = iI(39406),
      zw = iI(38398),
      Bw = iI(1841);
    let IM = null;
    window.setShowInventoryAdsOverride = II => {
      IM = II
    };
    const JM = 24e4;

    function iM(II) {
      var JI;
      let {
        draggedInfo: {
          name: iI,
          attributes: pI,
          amount: rI
        },
        toAddRef: mI
      } = II;
      return (0, uI.jsx)("div", {
        className: "DraggedInvenItem",
        ref: mI,
        children: (0, uI.jsx)(GI.e, {
          itemName: iI,
          amount: rI,
          enchantmentTier: null === pI || void 0 === pI || null === (JI = pI.customAttributes) || void 0 === JI ? void 0 : JI.enchantmentTier,
          bar: (0, QI.d)(pI)
        })
      })
    }

    function pM(II) {
      let {
        className: JI = "",
        displayInfo: iI,
        domRef: pI
      } = II;
      return (0, uI.jsxs)(cr.d, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${JI}`,
        ref: pI,
        children: [(0, uI.jsx)(MI.c, {
          text: (0, YI.Eb)(iI.name, {
            fontStyle: iI.fontStyle
          })
        }), (0, uI.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, uI.jsx)(MI.c, {
            text: iI.desc
          })
        })]
      })
    }

    function rM(II) {
      let {
        info: JI,
        draggedInfo: iI
      } = II;
      const pI = (0, rI.useRef)(null);
      return (0, rI.useLayoutEffect)((() => {
        const II = pI.current,
          {
            left: iI,
            top: rI
          } = function(II, JI, iI, pI) {
            const rI = pI.left * iI.width / 100 + 4,
              mI = iI.width - pI.right * iI.width / 100 - 4 - JI.width,
              EI = pI.top * iI.height / 100 + 4,
              gI = iI.height - 4 - JI.height;
            return {
              left: Math.max(rI, Math.min(II.x - JI.width / 2, mI)),
              top: Math.max(EI, Math.min(II.y - 48 - JI.height, gI))
            }
          }({
            x: JI.initTouchX,
            y: JI.initTouchY
          }, {
            width: II.offsetWidth,
            height: II.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, hI.d.get("notchSize"));
        II.style.left = `${iI}px`, II.style.top = `${rI}px`
      }), [JI]), (0, uI.jsxs)(cr.d, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: pI,
        children: [(0, uI.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: iI.amount / JI.maxAmount * 100 + "%"
          }
        }), (0, uI.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [iI.amount, "/", JI.maxAmount]
        })]
      })
    }
    var mM = iI(955);
    const EM = (0, rI.memo)((function(II) {
      let {
        show: JI,
        onOpen: iI,
        onClose: pI
      } = II;
      const mI = (0, rI.useRef)({
          pos: null
        }),
        [EI, gI] = (0, rI.useState)([0, 0, 0, 0]),
        {
          userContext: wI
        } = (0, HI.b)();
      (0, UI.e)("ironChestOpenRequested", (II => {
        let {
          pos: JI,
          ownerDbId: pI,
          cachedPasskey: rI
        } = II;
        if (mI.current.pos = JI, pI !== wI.whamm) return null !== rI ? (gI(rI), void MI(rI)) : void iI();
        MI(EI)
      })), (0, UI.e)("localEffectUpdated", (II => {
        "Thief" === II && pI()
      }));
      const MI = II => {
        const {
          pos: JI
        } = mI.current;
        PI.gameBridge.send("openIronChest", {
          pos: JI,
          mu: II
        })
      };
      return (0, uI.jsx)(Kr.c, {
        className: "IronChestPasskeyInputScreenOuter",
        close: pI,
        escDoesExit: !0,
        show: JI,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, uI.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, uI.jsx)(gM, {
            mu: EI,
            onPasskeyUpdated: gI,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              MI(EI)
            }
          })
        })
      })
    }));

    function gM(II) {
      let {
        className: JI = "",
        mu: iI,
        onPasskeyUpdated: pI,
        confirmText: rI,
        onConfirm: mI
      } = II;
      const {
        t: EI
      } = (0, yI.D)();
      return (0, uI.jsxs)("div", {
        className: `${JI} IronChestPasskeyInput`,
        children: [(0, uI.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: EI("ironChest:passkeyInputTitle")
        }), (0, uI.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(mM.g.ironChestPasskeyLength).fill(0).map(((II, JI) => (0, uI.jsx)(wM, {
            digit: iI[JI],
            onPasskeyDigitUpdated: II => {
              const rI = [...iI];
              rI[JI] = II, pI(rI)
            }
          }, JI)))
        }), (0, uI.jsx)(Cr.p, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: mI,
          children: EI(rI)
        })]
      })
    }

    function wM(II) {
      let {
        digit: JI,
        onPasskeyDigitUpdated: iI
      } = II;
      return (0, uI.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, uI.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, uI.jsx)(Cr.p, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              iI(YI.d.mod(JI + 1, 10))
            },
            children: (0, uI.jsx)(fI.d, {
              name: "angle-up"
            })
          }), (0, uI.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: JI
          }), (0, uI.jsx)(Cr.p, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              iI(YI.d.mod(JI - 1, 10))
            },
            children: (0, uI.jsx)(fI.d, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function MM(II, JI) {
      return function(II) {
        return "number" === typeof II && Number.isFinite(II) && II > 0
      }(JI) ? Math.floor((null !== II && void 0 !== II ? II : 0) / JI) : null
    }

    function uM(II, JI, iI) {
      const pI = MM(II, JI);
      return null === pI ? 0 : pI === iI ? 100 : (null !== II && void 0 !== II ? II : 0) % JI / JI * 100
    }
    var xM = iI(39057),
      kM = iI(42566);

    function eM(II) {
      let {
        specialItemInfo: JI,
        setHovered: iI,
        pointerDown: pI,
        pointerUp: mI,
        enchantingTablePosition: EI,
        enchantingTableBlockName: gI
      } = II;
      const {
        t: wI
      } = (0, yI.D)(), [MI, xI] = (0, rI.useState)(null), [kI, eI] = (0, rI.useState)(null), DI = (0, ZI.m)("auraPerLevel"), LI = MM((0, UI.n)("aura"), DI);
      (0, rI.useEffect)((() => {
        if (!JI) return void xI(null);
        let II = !0;
        return PI.gameBridge.query("enchantingOffer", {
          slot: JI.idx,
          name: JI.name,
          blockName: gI
        }).then((iI => {
          var pI, rI;
          let {
            perks: mI,
            options: EI
          } = iI;
          if (!II) return;
          const gI = {
            isEnchantable: mI.length > 0,
            possibleEnchantments: mI,
            options: EI.map((II => {
              let {
                level: JI,
                odds: iI
              } = II;
              return {
                level: JI,
                possibilities: Object.fromEntries(iI.map(((II, JI) => [`Tier ${JI+1}`, II])))
              }
            })),
            isAlreadyEnchanted: mI.length > 0 && void 0 !== (null === (pI = JI.attributes) || void 0 === pI || null === (rI = pI.customAttributes) || void 0 === rI ? void 0 : rI.enchantmentTier)
          };
          xI(gI), (II => {
            const JI = II.options.map((II => Object.entries(II.possibilities).map((II => {
              let [JI, iI] = II;
              return {
                str: `${JI}: ${iI>0?iI<.01?iI.toPrecision(1):iI.toFixed(2):0}%\n`,
                style: {
                  color: YI.vb[JI]
                }
              }
            }))));
            eI(JI)
          })(gI)
        })), () => {
          II = !1
        }
      }), [JI, EI, gI]);
      const XI = [];
      for (let rI = 0; rI < kM.h; rI++) {
        const II = null === MI || void 0 === MI ? void 0 : MI.options[rI],
          pI = !II || null === LI || II.level > LI;
        XI.push((0, uI.jsx)(Cr.g, {
          className: "EnchantmentButton",
          onPointerEnter: II ? II => null === iI || void 0 === iI ? void 0 : iI()(!0, {
            name: "",
            desc: kI[rI]
          }, II) : void 0,
          onPointerLeave: II ? () => null === iI || void 0 === iI ? void 0 : iI()(!1) : void 0,
          onClick: pI ? void 0 : () => {
            PI.gameBridge.send("enchantItem", {
              slot: JI.idx,
              level: II.level,
              tablePos: EI
            }), xI(null)
          },
          disabled: pI,
          children: II ? (0, uI.jsxs)(uI.Fragment, {
            children: [(0, uI.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [wI("enchantments:cost"), ": ", wI("enchantments:levels", {
                level: II.level
              })]
            }), (0, uI.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, uI.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, uI.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: wI("enchantments:tier")
                }), Object.entries(II.possibilities).map((II => {
                  let [JI, iI] = II;
                  return 0 === iI ? null : (0, uI.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: YI.vb[JI]
                    },
                    children: JI
                  }, JI)
                }))]
              }), (0, uI.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, uI.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: wI("enchantments:odds")
                }), Object.entries(II.possibilities).map((II => {
                  let [JI, iI] = II;
                  return 0 === iI ? null : (0, uI.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: YI.vb[JI]
                    },
                    children: [iI > 0 && iI < .1 ? "<0.1" : iI.toFixed(0 < iI && iI < .95 ? 1 : 0), "%"]
                  }, JI)
                }))]
              })]
            })]
          }) : !1 === (null === MI || void 0 === MI ? void 0 : MI.isEnchantable) ? (0, uI.jsx)("h1", {
            className: "EnchantmentLevels",
            children: wI("enchantments:notEnchantable")
          }) : (0, uI.jsx)("h1", {
            className: "EnchantmentLevels",
            children: wI("enchantments:enterItem")
          })
        }, rI))
      }
      return (0, uI.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, uI.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: gI
        }), (0, uI.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, uI.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, uI.jsx)(iJ, {
              idx: lI,
              setHovered: II => {
                null === iI || void 0 === iI || iI(lI)(II)
              },
              pointerDown: pI,
              pointerUp: mI,
              draggedInfo: null,
              specialItemInfo: JI,
              variation: "Enchanting Table"
            }), MI && MI.possibleEnchantments.length > 0 && (0, uI.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, uI.jsx)("h2", {
                children: "Possible Perks:"
              }), MI.possibleEnchantments.map((II => (0, uI.jsxs)(rI.Fragment, {
                children: [(0, uI.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, uI.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, uI.jsx)(GI.e, {
                      itemName: `${II} Enchantment`,
                      amount: 1
                    })
                  }), (0, uI.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: II
                  })]
                }), (0, uI.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: wI((0, xM.d)(II).translationKey)
                })]
              }, II)))]
            })]
          }), (0, uI.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [MI && MI.isAlreadyEnchanted && (0, uI.jsx)(cr.d, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: wI("enchantments:alreadyEnchanted")
            }), XI]
          })]
        })]
      })
    }
    var PM = iI(42570);

    function DM(II) {
      var JI;
      let {
        specialItemInfo: iI,
        setSpecialItemInfo: pI,
        setHovered: mI,
        pointerDown: EI,
        pointerUp: gI
      } = II;
      const {
        t: wI
      } = (0, yI.D)(), MI = (0, UI.l)("inventory", (II => II.freeSlots)), [xI, kI] = (0, rI.useState)(null);
      (0, rI.useEffect)((() => {
        if (iI) {
          const II = (0, PM.e)(iI.name, iI.amount);
          kI({
            salvageable: !!II,
            produces: II
          })
        } else kI(null)
      }), [iI, null === iI || void 0 === iI ? void 0 : iI.name, null === iI || void 0 === iI ? void 0 : iI.amount]);
      const eI = !!iI && !(null === xI || void 0 === xI || !xI.salvageable) && !(null !== (JI = xI.produces) && void 0 !== JI && JI.some((II => {
        let {
          amt: JI
        } = II;
        return JI < 1
      })));
      return (0, uI.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, uI.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: wI("item:salvagingTable")
        }), (0, uI.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, uI.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, uI.jsx)(iJ, {
              idx: lI,
              setHovered: II => {
                null === mI || void 0 === mI || mI(lI)(II)
              },
              pointerDown: EI,
              pointerUp: gI,
              draggedInfo: null,
              specialItemInfo: iI,
              variation: "Salvaging Table"
            })
          }), (0, uI.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, uI.jsx)(Cr.g, {
              className: "SalvageButton",
              onClick: eI ? () => {
                const {
                  idx: II,
                  name: JI,
                  amount: rI
                } = iI;
                PI.gameBridge.send("salvageItem", {
                  slot: II,
                  name: JI,
                  amount: rI
                }) && (kI(null), pI(null))
              } : void 0,
              disabled: !eI,
              children: xI ? xI.salvageable ? xI.produces.some((II => {
                let {
                  amt: JI
                } = II;
                return JI < 1
              })) ? (0, uI.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, uI.jsx)("div", {
                  className: "SalvageText Error",
                  children: wI("salvagingTable:notEnoughResources")
                })
              }) : MI < xI.produces.length ? (0, uI.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, uI.jsx)("div", {
                  className: "SalvageText Error",
                  children: wI("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, uI.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, uI.jsx)("div", {
                  className: "SalvageText",
                  children: wI("salvagingTable:salvage")
                }), (0, uI.jsx)("div", {
                  className: "SalvageIcons",
                  children: xI.produces.map(((II, JI) => {
                    let {
                      item: iI,
                      amt: pI
                    } = II;
                    return (0, uI.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, uI.jsx)(GI.e, {
                        itemName: iI,
                        amount: Math.floor(pI)
                      })
                    }, JI)
                  }))
                })]
              }) : (0, uI.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, uI.jsx)("div", {
                  className: "SalvageText Error",
                  children: wI("salvagingTable:unsalvageable")
                })
              }) : (0, uI.jsx)(uI.Fragment, {})
            })
          })]
        })]
      })
    }
    var LM = iI(139),
      XM = iI(12989),
      HM = iI(5600),
      qM = iI(2346),
      hM = iI(12243),
      ZM = iI(2327);

    function KM(II, JI) {
      const iI = II.map((II => {
          let {
            items: JI
          } = II;
          return function(II) {
            return JSON.stringify([...new Set(II)].sort())
          }(JI)
        })),
        pI = new Map;
      for (const EI of iI) {
        var rI;
        pI.set(EI, (null !== (rI = pI.get(EI)) && void 0 !== rI ? rI : 0) + 1)
      }
      const mI = new Map;
      return II.map(((II, rI) => {
        let {
          items: EI,
          amt: gI
        } = II, wI = 0;
        const MI = [];
        for (const iI of new Set(EI)) {
          const II = JI(iI);
          wI += II, II > 0 && MI.push(iI)
        }
        0 === MI.length && MI.push(EI[0]);
        const uI = iI[rI];
        let xI = wI;
        if (pI.get(uI) > 1) {
          var kI;
          const II = null !== (kI = mI.get(uI)) && void 0 !== kI ? kI : wI;
          xI = Math.max(Math.min(gI, II), 0), mI.set(uI, II - xI)
        }
        return {
          shownItems: MI,
          need: gI,
          have: xI,
          missing: Math.max(gI - xI, 0)
        }
      }))
    }

    function yM(II, JI, iI) {
      const pI = II.trim().toLowerCase();
      if ("" === pI) return 0;
      let rI = null;
      for (const mI of JI) {
        const II = mI.toLowerCase().indexOf(pI);
        if (0 === II) return 0;
        II > 0 && (rI = 1)
      }
      if (null !== rI) return rI;
      for (const mI of iI)
        if (mI.toLowerCase().includes(pI)) return 2;
      return null
    }

    function cM(II) {
      return II.map((II => {
        var JI;
        return II ? {
          name: II.name,
          amount: null !== (JI = II.amount) && void 0 !== JI ? JI : 1
        } : null
      }))
    }

    function nM(II) {
      return II < 1e3 ? `${II}` : II < 1e4 ? Math.floor(II / 100) / 10 + "k" : `${Math.floor(II/1e3)}k`
    }
    var CM = iI(42578),
      FM = iI(4891);
    const NM = Cr.g,
      AM = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      VM = () => {
        const II = (0, QJ.g)();
        return II ? II.getPadRepeatTiming(AM) : AM
      };

    function bM(II, JI, iI) {
      var pI, rI;
      const mI = (0, vI.t)(JI, II);
      let EI = null === (pI = JI[II]) || void 0 === pI ? void 0 : pI.description;
      if (iI && (null === (rI = (0, CM.e)().get(II)) || void 0 === rI || !rI.hideIngredients)) {
        EI ? (EI = (0, YI.Eb)(EI), EI.push({
          str: "\n"
        })) : EI = [], EI.push({
          str: "\n"
        }), EI.push({
          str: "Can be crafted from:\n"
        });
        for (const II of iI) "string" === typeof II && (EI.push({
          icon: II,
          style: {
            fontSize: "1.5em"
          }
        }), EI.push({
          str: " "
        }), EI.push(...(0, YI.Eb)((0, vI.t)(JI, II))), EI.push({
          str: "\n"
        }))
      }
      return {
        name: mI,
        desc: EI
      }
    }

    function WM(II) {
      let {
        name: JI,
        aE: iI
      } = II;
      return `${JI}_${iI}`
    }

    function GM(II) {
      var JI;
      let {
        onClick: iI,
        itemName: pI,
        recipeId: mI,
        isSelected: gI,
        haveIngredients: wI,
        craftable: xI,
        setHovered: kI,
        padActions: eI,
        marked: PI,
        lock: DI,
        itemInfo: LI
      } = II;
      const XI = (0, rI.useRef)(null);
      return (0, hM.h)(XI, {
        press: II => !wI || "secondary" === II && !xI ? (eI.refuse(), !1) : "primary" === II ? (eI.choose(), !0) : eI.craft(),
        release: eI.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, uI.jsxs)("div", {
        ref: XI,
        className: EI()("InvenItem", {
          CraftableItemNotEnoughIngredients: !wI && !DI,
          CraftableItemMarked: PI,
          CraftableItemLocked: void 0 !== DI,
          CraftableItemLockedFar: (null !== (JI = null === DI || void 0 === DI ? void 0 : DI.stepsAway) && void 0 !== JI ? JI : 1) > 1
        }),
        "data-recipe-key": mI,
        "data-pad-inventory-default": gI ? "" : void 0,
        onClick: iI,
        style: {
          cursor: gI ? null : "pointer"
        },
        onPointerEnter: II => {
          null === kI || void 0 === kI || kI(!0, bM(pI, LI)), !gI && (0, ZM.q)(II.nativeEvent) && (0, rJ.i)() && iI()
        },
        onPointerLeave: () => {
          null === kI || void 0 === kI || kI(!1)
        },
        children: [(0, uI.jsx)(GI.e, {
          itemName: pI,
          amount: 1
        }), PI && (0, uI.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), DI && (0, uI.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, uI.jsx)(fI.d, {
            name: "lock"
          }), (0, uI.jsx)(MI.c, {
            text: DI.tag
          })]
        })]
      })
    }

    function jM(II) {
      let {
        idx: JI,
        status: iI,
        shownItem: pI,
        dim: mI,
        onHoverStart: gI,
        onHoverEnd: wI,
        onPadBack: MI
      } = II;
      const xI = (0, rI.useRef)(null);
      (0, hM.h)(xI, {
        press: () => !1,
        back: MI,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const kI = iI.need > 0 ? Math.min(iI.have / iI.need, 1) : 1;
      return (0, uI.jsxs)("div", {
        ref: xI,
        className: EI()("CupTile", {
          Short: iI.missing > 0
        }),
        style: {
          width: mI,
          height: mI
        },
        "data-craft-ingredient": JI,
        onPointerEnter: gI,
        onPointerLeave: wI,
        children: [(0, uI.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${kI})`
          }
        }), (0, uI.jsx)(GI.e, {
          itemName: pI,
          amount: 0
        }), (0, uI.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [nM(iI.have), "/", nM(iI.need)]
        })]
      })
    }

    function oM(II) {
      var JI, iI, pI, mI, gI;
      let {
        show: wI,
        recipeItem: {
          name: xI,
          aE: kI,
          requires: eI,
          produces: DI,
          haveIngredients: LI
        },
        detail: XI,
        onCraft: HI,
        setHovered: qI,
        craftButtonRef: hI,
        onPadBack: ZI,
        showPadShortcut: KI,
        refusedCount: cI,
        lock: nI,
        itemInfo: CI
      } = II;
      const {
        t: FI
      } = (0, yI.D)(), NI = null !== XI && !XI.roomForOne, AI = null !== (JI = null === XI || void 0 === XI ? void 0 : XI.craftAllTimes) && void 0 !== JI ? JI : 0, VI = KM(eI, (II => {
        var JI;
        return null !== (JI = null === XI || void 0 === XI ? void 0 : XI.amounts[II]) && void 0 !== JI ? JI : 0
      }));
      let bI = "4rem",
        WI = 4;
      3 === eI.length || 4 === eI.length ? bI = "3.75rem" : eI.length >= 5 && (bI = "3rem"), 4 === eI.length ? WI = 2 : eI.length <= 6 && (WI = 3);
      const jI = `calc(${WI} * ${bI} + ${WI-1} * 0.4rem + 1px)`,
        oI = (0, rI.useRef)(null),
        fI = (0, rI.useRef)(null);
      (0, rI.useLayoutEffect)((() => {
        oI.current.scrollTop = 0
      }), [xI, kI]);
      const sI = (0, rI.useRef)(cI);
      (0, rI.useEffect)((() => {
        if (cI === sI.current) return;
        sI.current = cI;
        const II = (0, FM.b)() ? [{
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
        for (const pI of null !== (JI = null === (iI = oI.current) || void 0 === iI ? void 0 : iI.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== JI ? JI : []) {
          var JI, iI;
          pI.animate(II, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [cI]);
      const tI = (II, JI, iI) => {
          var pI;
          if ((0, CM.e)().has(xI)) return void(iI && clearInterval(SI.current));
          const rI = null !== (pI = null === XI || void 0 === XI ? void 0 : XI.resultStackable) && void 0 !== pI && pI,
            mI = cM(PI.gameBridge.latest("inventory").player),
            {
              OE: EI,
              Du: gI,
              amountAddedToSlot: wI
            } = PI.gameBridge.send("craftRecipe", {
              name: xI,
              aE: kI,
              times: JI || II && rI ? null : 1
            });
          if (EI > 0) {
            const JI = [],
              pI = new Set(eI.flatMap((II => {
                let {
                  items: JI
                } = II;
                return JI
              }))),
              EI = function(II, JI, iI) {
                const pI = [];
                for (let rI = 0; rI < II.length; rI++) {
                  const mI = II[rI];
                  if (!mI || !iI.has(mI.name)) continue;
                  const EI = JI[rI],
                    gI = (null === EI || void 0 === EI ? void 0 : EI.name) === mI.name ? EI.amount : 0;
                  gI < mI.amount && pI.push({
                    idx: rI,
                    itemName: mI.name,
                    amount: mI.amount - gI
                  })
                }
                return pI
              }(mI, cM(PI.gameBridge.latest("inventory").player), pI).slice(0, 12),
              uI = iI ? 0 : Math.min(50, 400 / EI.length),
              kI = iI ? 220 : 320;
            for (const II of EI) {
              var MI;
              const iI = eI.findIndex((JI => {
                  let {
                    items: iI
                  } = JI;
                  return iI.includes(II.itemName)
                })),
                pI = null === (MI = oI.current) || void 0 === MI ? void 0 : MI.querySelector(`[data-craft-ingredient="${iI}"]`),
                rI = (0, vI.f)(II.idx);
              pI && rI && JI.push({
                kind: "ingredient",
                itemName: II.itemName,
                amount: II.amount,
                Du: II.idx,
                from: rI,
                to: (0, vI.f)(pI),
                delayMs: Math.round(JI.length * uI),
                durationMs: kI
              })
            }
            let DI;
            if (null !== gI && wI > 0 && fI.current) {
              const II = JI.length > 0 ? JI[JI.length - 1].delayMs + .6 * kI : 0;
              DI = {
                itemName: xI,
                amount: wI,
                Du: gI,
                from: (0, vI.f)(fI.current),
                delayMs: Math.round(II)
              }
            }
            HI(DI, II && !rI ? gI : null, JI), zw.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        SI = (0, rI.useRef)(null);
      (0, rI.useEffect)((() => () => {
        clearInterval(SI.current)
      }), []);
      const TI = (II, JI) => {
          tI(II, !1, !1), clearInterval(SI.current), JI && (SI.current = setTimeout((() => {
            SI.current = setInterval((() => {
              tI(II, !1, !0)
            }), JI.intervalMs)
          }), JI.initialDelayMs))
        },
        dI = () => {
          clearInterval(SI.current)
        },
        aI = !LI || NI || Boolean(nI),
        OI = (0, rI.useRef)(null),
        YI = null !== (iI = null === (pI = (0, ki.d)()) || void 0 === pI ? void 0 : pI.hideButtonHints) && void 0 !== iI && iI,
        RI = null !== (mI = null === (gI = (0, QJ.g)()) || void 0 === gI ? void 0 : gI.getBoundButton("inventorySecondary")) && void 0 !== mI ? mI : null,
        QI = () => !aI && (tI(!1, !0, !1), !0);
      (0, hM.h)(hI, {
        press: II => "secondary" === II ? QI() : !aI && (TI(!1, VM()), !0),
        release: dI,
        back: ZI,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, hM.h)(OI, {
        press: QI,
        back: ZI,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [UI, lI] = (0, rI.useState)(0), [zI, BI] = (0, rI.useState)(null);
      (0, rI.useEffect)((() => {
        if (!0 === wI) {
          lI(0);
          const II = setInterval((() => {
            lI((II => II + 1))
          }), 1e3);
          return () => {
            clearInterval(II)
          }
        }
        return () => {}
      }), [wI]);
      const IJ = null === XI || void 0 === XI ? void 0 : XI.ingredientsCraftedFrom,
        JJ = (0, rI.useRef)(qI);
      (0, rI.useEffect)((() => {
        JJ.current = qI
      }), [qI]);
      const iJ = !(null === nI || void 0 === nI || !nI.hideIngredients);
      (0, rI.useEffect)((() => {
        var II, JI;
        if (!zI) return;
        if (iJ) return BI(null), void(null === (JI = JJ.current) || void 0 === JI || JI.call(JJ, !1));
        const iI = zI[UI % zI.length];
        null === (II = JJ.current) || void 0 === II || II.call(JJ, !0, bM(iI, CI, null === IJ || void 0 === IJ ? void 0 : IJ[iI]))
      }), [zI, UI, CI, IJ, iJ]);
      const pJ = !!nI,
        rJ = (0, rI.useRef)(!1);
      (0, rI.useEffect)((() => {
        var II;
        pJ && (clearInterval(SI.current), iJ && rJ.current && (rJ.current = !1, null === (II = JJ.current) || void 0 === II || II.call(JJ, !1)))
      }), [pJ, iJ]);
      const mJ = (0, vI.t)(CI, xI);
      return (0, uI.jsxs)("div", {
        ref: oI,
        className: "CraftableInfo SmallTextBold",
        children: [(0, uI.jsx)("div", {
          className: "CraftableHeader",
          children: (0, uI.jsx)(MI.c, {
            text: mJ
          })
        }), !iJ && (0, uI.jsx)("div", {
          className: EI()("CraftableIngredients", {
            Compact: eI.length >= 5
          }),
          style: {
            maxWidth: jI
          },
          children: VI.map(((II, JI) => {
            const iI = II.shownItems[UI % II.shownItems.length];
            return (0, uI.jsx)(jM, {
              idx: JI,
              status: II,
              shownItem: iI,
              dim: bI,
              onHoverStart: () => {
                BI(II.shownItems)
              },
              onHoverEnd: () => {
                BI(null), null === qI || void 0 === qI || qI(!1)
              },
              onPadBack: ZI
            }, JI)
          }))
        }), nI && (0, uI.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, uI.jsx)(MI.c, {
            text: nI.reason
          })
        }), !nI && (!LI || NI) && (0, uI.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!LI && "Missing ingredients", (0, uI.jsx)("br", {}), NI && "Inventory is full"]
        }), !iJ && (0, uI.jsxs)(uI.Fragment, {
          children: [(0, uI.jsxs)(NM, {
            ref: hI,
            className: "DoCraftButton",
            onPointerDown: II => {
              TI((0, vI.A)(II), (0, ZM.q)(II.nativeEvent) ? VM() : AM)
            },
            onPointerUp: dI,
            onPointerLeave: dI,
            disabled: aI,
            children: [KI && RI && !aI && !YI && (0, uI.jsx)(xi.b, {
              className: "CraftShortcutGlyph",
              glyph: RI
            }), (0, uI.jsx)("div", {
              ref: fI,
              className: "DoCraftItem",
              onPointerEnter: () => {
                rJ.current = !0, null === qI || void 0 === qI || qI(!0, bM(xI, CI))
              },
              onPointerLeave: () => {
                rJ.current = !1, null === qI || void 0 === qI || qI(!1)
              },
              children: (0, uI.jsx)(GI.e, {
                itemName: xI,
                amount: DI
              })
            })]
          }), (0, uI.jsxs)(NM, {
            ref: OI,
            className: "DoCraftAllButton",
            onPointerDown: II => {
              tI((0, vI.A)(II), !0, !1)
            },
            disabled: aI,
            children: [(0, uI.jsx)("span", {
              className: "CraftAllLabel",
              children: FI("general:craftAll")
            }), AI > 0 && (0, uI.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", nM(AI)]
            })]
          })]
        })]
      })
    }

    function fM(II) {
      let {
        selectedIdx: JI,
        hidden: iI
      } = II;
      const pI = (0, zI.D)(),
        mI = (0, rI.useRef)(null);
      return (0, rI.useLayoutEffect)((() => {
        const II = mI.current,
          pI = null === II || void 0 === II ? void 0 : II.parentElement;
        if (!pI || !II) return;
        const rI = pI.querySelector(".CraftableItems"),
          EI = () => {
            var mI, EI;
            if (iI) return void(II.style.opacity = "0");
            const gI = null === rI || void 0 === rI ? void 0 : rI.children[JI],
              wI = null === (mI = null !== (EI = null === gI || void 0 === gI ? void 0 : gI.querySelector(".InvenItem")) && void 0 !== EI ? EI : gI) || void 0 === mI ? void 0 : mI.getBoundingClientRect();
            if (!wI || 0 === wI.width) return void(II.style.opacity = "0");
            const MI = pI.getBoundingClientRect();
            II.style.opacity = "1", II.style.width = `${wI.width}px`, II.style.height = `${wI.height}px`, II.style.transform = `translate(${wI.left-MI.left+pI.scrollLeft}px, ${wI.top-MI.top+pI.scrollTop}px)`
          };
        EI();
        const gI = new MutationObserver(EI),
          wI = new ResizeObserver(EI);
        return wI.observe(pI), rI && (gI.observe(rI, {
          childList: !0,
          subtree: !0
        }), wI.observe(rI)), () => {
          gI.disconnect(), wI.disconnect()
        }
      }), [JI, iI]), (0, uI.jsx)("div", {
        ref: mI,
        className: EI()("SelectionReticle", {
          Secondary: pI
        })
      })
    }

    function sM(II, JI, iI) {
      return II ? (0, LM.b)(XM.e, II) ? tM(II, JI, iI) : II : iI("classicGame:handCrafting")
    }

    function tM(II, JI, iI) {
      var pI;
      const rI = null === (pI = JI[II]) || void 0 === pI ? void 0 : pI.displayName;
      if ("string" === typeof rI) return iI(rI);
      const mI = PI.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(rI) ? rI.map((II => {
        if ("string" === typeof II) return II;
        if ("translationKey" in II) return iI(II.translationKey, (0, yI.o)(II.params, mI));
        if ("str" in II) {
          if ("string" === typeof II.str) return II.str;
          if ("translationKey" in II.str) return iI(II.str.translationKey, (0, yI.o)(II.str.params, mI))
        }
        return ""
      })).join("") : rI && "translationKey" in rI ? iI(rI.translationKey, (0, yI.o)(rI.params, mI)) : II
    }

    function SM(II, JI) {
      return II === JI || null !== II && null !== JI && II.name === JI.name && II.aE === JI.aE
    }

    function TM(II) {
      var JI, iI, pI;
      let {
        show: mI,
        onCraft: EI,
        dispatchSelectedCraftable: gI,
        selectedCraftable: wI,
        craftingStation: MI,
        setHovered: xI
      } = II;
      const {
        t: kI
      } = (0, yI.D)(), [eI, DI] = (0, rI.useState)(""), [LI, XI] = (0, rI.useState)(0);
      (0, rI.useEffect)((() => {
        mI || (DI(""), XI((II => II + 1)))
      }), [mI]);
      const [HI, qI] = (0, rI.useState)(MI);
      HI !== MI && (qI(MI), "" !== eI && (DI(""), XI((II => II + 1))));
      const hI = (0, rI.useRef)(null),
        ZI = (0, rI.useRef)(null),
        KI = (0, rJ.m)(),
        cI = KI.showing && "recipe" === KI.kind,
        [nI, CI] = (0, rI.useState)(0),
        FI = null !== MI && void 0 !== MI ? MI : null,
        NI = (0, rI.useRef)(null),
        AI = II => {
          return !((JI = NI.current) === (iI = II) || null !== JI && null !== iI && JI.station === iI.station && SM(JI.recipe, iI.recipe)) && (NI.current = II, PI.gameBridge.send("focusCrafting", II), !0);
          var JI, iI
        };
      AI(mI ? {
        station: FI,
        recipe: (null === (JI = NI.current) || void 0 === JI ? void 0 : JI.station) === FI ? NI.current.recipe : null
      } : null);
      let VI = PI.gameBridge.latest("crafting");
      const bI = (0, UI.n)("itemInfo"),
        WI = "" !== eI.trim(),
        GI = (0, CM.y)(),
        jI = (0, CM.x)(),
        oI = (0, CM.B)(),
        fI = function(II, JI) {
          const [iI, pI] = (0, rI.useState)(!1);
          (0, rI.useEffect)((() => {
            if (!II) return void pI(!1);
            const JI = setTimeout((() => {
              pI(!0)
            }), 0);
            return () => {
              clearTimeout(JI)
            }
          }), [II]);
          const mI = II && iI,
            EI = (0, rI.useRef)({
              station: JI,
              at: new Map
            });
          return (EI.current.station !== JI || !mI && EI.current.at.size > 0) && (EI.current = {
            station: JI,
            at: new Map
          }), mI ? EI.current.at : null
        }(mI, MI);
      let sI = VI.recipes.filter((II => {
        let {
          listed: JI
        } = II;
        return JI
      }));
      if (WI) {
        const II = [];
        for (const JI of VI.recipes) {
          var tI;
          const iI = null !== (tI = jI.get(JI.name)) && void 0 !== tI && tI.hideIngredients ? [] : JI.requires.flatMap((II => {
              let {
                items: JI
              } = II;
              return JI.flatMap((II => [II, tM(II, bI, kI)]))
            })),
            pI = yM(eI, [JI.name, tM(JI.name, bI, kI)], iI);
          null !== pI && II.push({
            item: JI,
            rank: pI
          })
        }
        II.sort(((II, JI) => II.rank - JI.rank)), sI = II.map((II => {
          let {
            item: JI
          } = II;
          return JI
        }))
      } else {
        if (fI && fI.size > 0) {
          const II = VI.recipes.filter((II => !II.listed && fI.has(WM(II))));
          sI = sI.concat(II)
        }
        sI = (0, CM.j)(sI, GI, jI, oI), fI && (sI = (0, CM.g)(sI, fI, WM))
      }
      const SI = II => sI.find((JI => WM(JI) === II)),
        TI = `${MI}|${eI}`,
        [dI, aI] = (0, rI.useState)(null),
        OI = (null === dI || void 0 === dI ? void 0 : dI.context) === TI ? dI.key : null,
        YI = wI ? WM(wI) : null,
        RI = null !== (iI = null !== (pI = SI(YI)) && void 0 !== pI ? pI : SI(OI)) && void 0 !== iI ? iI : sI[0],
        QI = RI ? WM(RI) : null,
        lI = RI ? {
          name: RI.name,
          aE: RI.aE
        } : null;
      mI && AI({
        station: FI,
        recipe: lI
      }) && (VI = PI.gameBridge.latest("crafting")), QI !== YI && QI !== OI && aI(QI ? {
        context: TI,
        key: QI
      } : null), (0, rI.useEffect)((() => () => {
        NI.current = null, PI.gameBridge.send("focusCrafting", null)
      }), []);
      const vI = SM(VI.detail, lI) ? VI.detail : null,
        zI = null !== vI && !vI.roomForOne,
        BI = sI.findIndex((II => WM(II) === WM(RI))),
        IJ = () => ZI.current ? (0, hM.d)(ZI.current) : null,
        JJ = (0, rI.useRef)(null),
        iJ = (0, rI.useRef)(0);
      iJ.current++;
      const pJ = iJ.current;
      (0, rI.useEffect)((() => {
        const II = JJ.current;
        if (!II || pJ <= II.afterRender) return;
        if (JJ.current = null, II.key !== QI) return;
        const JI = IJ();
        var iI;
        null !== JI && void 0 !== JI && JI.press("primary") && !II.held && (null === (iI = JI.release) || void 0 === iI || iI.call(JI))
      }));
      const mJ = II => {
          const JI = {
            name: II.name,
            aE: II.aE
          };
          return {
            choose: () => {
              gI(JI), (0, Uw.s)(ZI.current)
            },
            craft: () => {
              var II, iI;
              return gI(JI), WM(JI) !== WM(RI) ? (JJ.current = {
                key: WM(JI),
                held: !0,
                afterRender: iJ.current
              }, !0) : null !== (II = null === (iI = IJ()) || void 0 === iI ? void 0 : iI.press("primary")) && void 0 !== II && II
            },
            stopCraft: () => {
              var II, JI;
              JJ.current ? JJ.current.held = !1 : null === (II = IJ()) || void 0 === II || null === (JI = II.release) || void 0 === JI || JI.call(II)
            },
            refuse: () => {
              WM(JI) !== WM(RI) && gI(JI), CI((II => II + 1))
            }
          }
        },
        EJ = () => {
          var II, JI, iI;
          (0, Uw.s)(null !== (II = null === (JI = hI.current) || void 0 === JI || null === (iI = JI.querySelector(".CraftableItems")) || void 0 === iI ? void 0 : iI.children[BI]) && void 0 !== II ? II : null)
        },
        gJ = sI.map(WM).join("|"),
        wJ = (0, rI.useRef)(gJ);
      return (0, rI.useEffect)((() => {
        wJ.current !== gJ && (wJ.current = gJ, cI && BI >= 0 && (0, rJ.i)() && EJ())
      })), (0, uI.jsxs)("div", {
        className: "Craftables",
        children: [(0, uI.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: sM(MI, bI, kI)
        }), (0, uI.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, uI.jsx)(qM.e, {
            className: "CraftingSearch",
            placeholderText: kI("general:searchRecipes"),
            defaultValue: eI,
            maxLength: 100,
            onValueChange: II => {
              DI(II)
            },
            blurOnEnter: !0
          }, LI), 0 === sI.length && WI && (0, uI.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: kI("general:noRecipesMatchSearch")
          }), sI.length > 0 && (0, uI.jsxs)(uI.Fragment, {
            children: [(0, uI.jsxs)("div", {
              ref: hI,
              className: "CraftablesLeftSide",
              children: [(0, uI.jsx)(HM.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(sI.map((II => {
                  let {
                    name: JI,
                    aE: iI,
                    haveIngredients: pI
                  } = II;
                  return {
                    name: JI,
                    aE: iI,
                    haveIngredients: pI
                  }
                })))],
                observing: mI,
                children: sI.map((II => {
                  const {
                    name: JI,
                    aE: iI,
                    haveIngredients: pI
                  } = II, rI = WM(II);
                  return (0, uI.jsx)(GM, {
                    recipeId: rI,
                    itemName: JI,
                    onClick: () => {
                      gI({
                        name: JI,
                        aE: iI
                      })
                    },
                    isSelected: WM(RI) === rI,
                    haveIngredients: pI,
                    craftable: pI && !jI.has(JI) && !(WM(RI) === rI && zI),
                    setHovered: xI,
                    padActions: mJ(II),
                    marked: GI.has(JI),
                    lock: jI.get(JI),
                    itemInfo: bI
                  }, rI)
                }))
              }), (0, uI.jsx)(fM, {
                selectedIdx: BI,
                hidden: cI && KI.steppingSlots
              })]
            }), (0, uI.jsx)(oM, {
              show: mI,
              recipeItem: RI,
              detail: vI,
              onCraft: EI,
              setHovered: xI,
              craftButtonRef: ZI,
              onPadBack: EJ,
              showPadShortcut: cI,
              refusedCount: nI,
              lock: jI.get(RI.name),
              itemInfo: bI
            })]
          })]
        })]
      })
    }
    var dM = iI(2945),
      aM = iI(12222);
    class OM {
      constructor(II, JI, iI) {
        this.commit = II, this.delayMs = JI, this.defers = iI, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const II = this.pending;
          null !== II && (this.pending = null, this.commit(II))
        }
      }
      type(II) {
        this.pending = II, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(II) {
        var JI;
        return null !== (JI = this.pending) && void 0 !== JI ? JI : II
      }
      isHeld() {
        return this.held
      }
      setHeld(II) {
        this.held = II, II || this.flush()
      }
    }

    function YM(II, JI) {
      for (let iI = II.indexOf(JI); - 1 !== iI; iI = II.indexOf(JI, iI + 1))
        if (0 === iI || !/[\p{L}\p{N}]/u.test(II[iI - 1])) return !0;
      return !1
    }

    function RM(II) {
      return null === II ? "creativeInventory:all" : `creativeInventory:${II}`
    }

    function QM(II) {
      let {
        category: JI
      } = II;
      return null === JI ? (0, uI.jsx)(fI.d, {
        name: "layer-group"
      }) : (0, uI.jsx)(GI.e, {
        itemName: Tm.creativeItemCategoryIcons[JI],
        amount: 0
      })
    }

    function UM(II) {
      let {
        labelKey: JI,
        isSelected: iI,
        onSelect: pI,
        setHovered: rI,
        children: mI
      } = II;
      return (0, uI.jsx)("div", {
        className: EI()("CreativeCategoryTab", {
          Selected: iI
        }),
        onClick: pI,
        onPointerEnter: II => {
          (0, vI.p)(II) || rI(!0, {
            name: {
              translationKey: JI
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          rI(!1)
        },
        children: mI
      })
    }

    function lM(II) {
      let {
        categories: JI,
        selectedCategory: iI,
        onSelect: pI
      } = II;
      const {
        t: mI
      } = (0, yI.D)(), [gI, wI] = (0, rI.useState)(!1), MI = (0, rI.useRef)(null), xI = (0, rI.useCallback)((() => {
        wI(!1)
      }), []);
      return (0, dM.b)(MI, xI), (0, uI.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: MI,
        children: [(0, uI.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            wI(!gI)
          },
          children: [(0, uI.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, uI.jsx)(QM, {
              category: iI
            })
          }), (0, uI.jsx)("span", {
            children: mI(RM(iI))
          }), (0, uI.jsx)(fI.d, {
            name: gI ? "caret-up" : "caret-down"
          })]
        }), gI && (0, uI.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: JI.map((II => (0, uI.jsxs)("div", {
            className: EI()("CreativeCategoryDropdownOption", {
              Selected: iI === II
            }),
            onClick: () => {
              pI(II), wI(!1)
            },
            children: [(0, uI.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, uI.jsx)(QM, {
                category: II
              })
            }), (0, uI.jsx)("span", {
              children: mI(RM(II))
            })]
          }, null !== II && void 0 !== II ? II : "all")))
        })]
      })
    }
    const vM = (0, rI.memo)((function(II) {
      let {
        creativeScrollDiv: JI,
        playerInvenNumSlots: iI,
        getSetHoveringForIdx: pI,
        getPointerDownForIdx: mI,
        getPointerUpForIdx: gI,
        creativeSearchVal: MI,
        setCreativeSearchVal: xI,
        creativeCategory: kI,
        setCreativeCategory: eI,
        show: DI
      } = II;
      const {
        t: LI
      } = (0, yI.D)(), XI = (0, UI.n)("creativeVisibility"), {
        userContext: qI
      } = (0, HI.b)(), KI = (0, ZI.m)("canUseDevCreativeItems"), cI = qI.playerHasRank("developer") || !!KI, nI = (0, rI.useMemo)((() => BM("", XI, cI)), [XI, cI]);
      (0, rI.useEffect)((() => {
        const II = (0, Tm.creativeItemIds)();
        PI.gameBridge.send("prewarmCreativeIcons", nI.filter((JI => !(0, Tm.showOnlyInCreativeCategory)(II[JI]))).slice(0, 63).map((JI => String(II[JI]))))
      }), [nI]);
      const CI = (0, rI.useMemo)((() => {
          const II = (0, Tm.creativeItemIds)(),
            JI = new Set(nI.map((JI => (0, Tm.creativeCategoryOf)(II[JI]))));
          return Tm.creativeItemCategories.filter((II => JI.has(II)))
        }), [nI]),
        FI = null !== kI && CI.includes(kI) ? kI : null,
        NI = (0, rI.useMemo)((() => "" === MI ? nI : BM(MI, XI, cI)), [nI, MI, XI, cI]),
        AI = (0, rI.useMemo)((() => {
          const II = (0, Tm.creativeItemIds)();
          return null !== FI ? NI.filter((JI => (0, Tm.creativeCategoryOf)(II[JI]) === FI)) : "" === MI ? NI.filter((JI => !(0, Tm.showOnlyInCreativeCategory)(II[JI]))) : NI
        }), [NI, FI, MI]),
        VI = pI();

      function bI(II) {
        eI(II), JI.current.scrollTop = 0
      }
      const WI = [null, ...CI],
        {
          isTouchScreen: GI
        } = (0, hI.o)(["isTouchScreen"]),
        jI = !GI,
        oI = (0, rI.useRef)(null),
        [sI, tI] = (0, rI.useState)(0);
      (0, rI.useEffect)((() => {
        const II = oI.current;
        if (!II) return;
        const JI = new ResizeObserver((II => {
          tI(II[0].contentRect.height)
        }));
        return JI.observe(II), () => {
          JI.disconnect()
        }
      }), [jI]);
      const SI = (0, rI.useRef)(null),
        TI = (0, rI.useCallback)((function II() {
          "up" === SI.current ? JI.current.scrollTop -= 10 : "down" === SI.current && (JI.current.scrollTop += 10), SI.current && requestAnimationFrame(II)
        }), [JI]),
        dI = (0, rI.useCallback)((function(II) {
          SI.current || (SI.current = II, TI())
        }), [TI]);

      function aI() {
        SI.current = null
      }
      const OI = (0, rI.useRef)({
        creativeSearchVal: MI,
        setCreativeSearchVal: xI
      });
      OI.current = {
        creativeSearchVal: MI,
        setCreativeSearchVal: xI
      };
      const [YI] = (0, rI.useState)((() => new OM((II => {
        OI.current.setCreativeSearchVal(II)
      }), 250, zI.l))), RI = II => {
        var iI;
        null === (iI = JI.current) || void 0 === iI || iI.classList.toggle("CreativeItemSlotsStale", II)
      };
      (0, wI.d)(aM.d, (II => {
        YI.setHeld(II), II || RI(!1)
      })), (0, rI.useEffect)((() => YI.flush), [YI]);
      const QI = (0, uI.jsx)(qM.e, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: MI,
          maxLength: 1e4,
          onValueChange: (II, JI) => {
            "" === YI.getTyped(OI.current.creativeSearchVal) && "" !== II && eI(null), YI.type(II), RI(YI.isHeld())
          },
          onEnter: YI.flush,
          blurOnEnter: !0
        }),
        lI = (0, uI.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [GI && (0, uI.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, uI.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                dI("up")
              },
              onPointerLeave: aI,
              onPointerUp: aI,
              children: (0, uI.jsx)(fI.d, {
                name: "arrow-up"
              })
            }), (0, uI.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                dI("down")
              },
              onPointerLeave: aI,
              onPointerUp: aI,
              children: (0, uI.jsx)(fI.d, {
                name: "arrow-up"
              })
            })]
          }), (0, uI.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: JI,
            children: [0 === AI.length && "" !== MI && (0, uI.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: LI("general:noResults")
            }), (0, uI.jsx)(HM.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [MI, FI],
              observerRoot: "CreativeItemSlots",
              observing: DI,
              children: AI.map((II => {
                const JI = iI + II;
                return (0, uI.jsx)(iJ, {
                  idx: JI,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: pI(JI),
                  pointerDown: mI(JI),
                  pointerUp: gI(JI)
                }, JI)
              }))
            })]
          })]
        });
      return (0, uI.jsxs)("div", {
        className: EI()("CreativeItemSlotsWrapper", jI ? "WithRail" : "WithDropdown"),
        children: [jI && (0, uI.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: oI,
          style: {
            "--rail-height": sI > 0 ? `${sI}px` : void 0,
            "--tab-rows": Math.ceil(WI.length / 2)
          },
          children: WI.map((II => (0, uI.jsx)(UM, {
            labelKey: RM(II),
            isSelected: FI === II,
            onSelect: () => {
              bI(II)
            },
            setHovered: VI,
            children: (0, uI.jsx)(QM, {
              category: II
            })
          }, null !== II && void 0 !== II ? II : "all")))
        }), (0, uI.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, uI.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [QI, !jI && (0, uI.jsx)(lM, {
              categories: WI,
              selectedCategory: FI,
              onSelect: bI
            })]
          }), lI]
        })]
      })
    }));

    function zM(II) {
      var JI;
      return null !== (JI = (0, Sm.f)(II)) && void 0 !== JI ? JI : ""
    }

    function BM(II, JI, iI) {
      let {
        publicLobby: pI,
        shownInGame: rI
      } = JI;
      const mI = II.toLowerCase(),
        EI = (0, Tm.creativeItemIds)(),
        gI = II => {
          var JI;
          const mI = EI[II];
          return !(0, Tm.itemIsDisabled)(mI, pI, null === (JI = rI[zM(mI)]) || void 0 === JI || JI, iI)
        };
      if ("" === mI) return EI.map(((II, JI) => JI)).filter((II => !(0, Tm.showOnlyInCreativeSearch)(EI[II]))).filter(gI);
      const wI = function(II, JI) {
        const iI = [],
          pI = [],
          rI = [];
        for (const [mI, EI] of II.entries()) EI === JI ? iI.push(mI) : YM(EI, JI) ? pI.push(mI) : EI.includes(JI) && rI.push(mI);
        return [...iI, ...pI, ...rI]
      }(EI.map((II => zM(II).toLowerCase())), mI);
      for (const [MI, uI] of(0, Tm.creativeAltNames)())
        for (const II of uI)
          if (II.toLowerCase().includes(mI)) {
            const II = EI.indexOf(MI);
            wI.includes(II) || wI.push(II)
          } return wI.filter(gI)
    }
    var Iu = iI(39066);

    function Ju(II) {
      return II > eJ.h
    }

    function iu(II) {
      const JI = II / 2,
        iI = [];
      for (let pI = 0; pI < JI / 6; pI++)
        for (let II = 0; II < 12; II++) {
          const rI = II < 6 ? 0 : JI;
          iI.push(rI + 6 * pI + II % 6)
        }
      return iI
    }

    function pu(II) {
      let {
        numSlots: JI,
        renderSlot: iI
      } = II;
      const {
        t: pI
      } = (0, yI.D)(), mI = (0, rI.useRef)(null);
      var EI;
      return EI = mI, (0, rI.useLayoutEffect)((() => {
        var II;
        const JI = null === (II = EI.current) || void 0 === II ? void 0 : II.closest(".InvenBody");
        if (!JI) return;
        const iI = () => {
          JI.style.zoom = "";
          const II = parseFloat(getComputedStyle(document.documentElement).fontSize),
            iI = window.innerWidth - 2 * II,
            pI = JI.getBoundingClientRect().width;
          pI > iI && (JI.style.zoom = "" + iI / pI)
        };
        return iI(), window.addEventListener("resize", iI), () => {
          window.removeEventListener("resize", iI), JI.style.zoom = ""
        }
      }), [EI]), (0, uI.jsxs)("div", {
        ref: mI,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, uI.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: pI("doubleChest:title")
        }), (0, uI.jsx)("div", {
          className: "GridItemSlots",
          children: iu(JI).map((II => iI(II)))
        })]
      })
    }

    function ru(II) {
      let {
        LI: JI,
        initialPasskey: iI
      } = II;
      const {
        t: pI
      } = (0, yI.D)(), [mI, EI] = (0, rI.useState)(iI), [gI, wI] = (0, rI.useState)(iI);
      (0, rI.useEffect)((() => {
        EI(iI), wI(iI)
      }), [...JI]);
      return (0, uI.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, uI.jsx)("div", {
          className: "SmallTextBold",
          children: pI("ironChest:currentPasskey", {
            currentPasskey: mI.join("")
          })
        }), (0, uI.jsx)(gM, {
          className: "IronChestPasskeyEditor",
          mu: gI,
          onPasskeyUpdated: wI,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            PI.gameBridge.send("changeIronChestPasskey", {
              pos: [...JI],
              mu: [...gI]
            }), EI([...gI])
          }
        })]
      })
    }

    function mu(II, JI) {
      return "Iron" === II.type && II.ironChest.ownerDbId === JI
    }

    function Eu(II) {
      let {
        variation: JI,
        canCraft: iI,
        show: pI,
        creativeMounted: rI,
        specialItemRef: mI,
        draggedInfo: gI,
        getSetHovering: wI,
        getPointerDownForIdx: MI,
        getPointerUpForIdx: xI,
        enchantingTablePosition: kI,
        enchantingTableBlockName: eI,
        selectedCraftable: PI,
        dispatchSelectedCraftable: DI,
        creativeScrollDiv: LI,
        creativeSearchVal: XI,
        setCreativeSearchVal: qI,
        creativeCategory: hI,
        setCreativeCategory: ZI,
        onCraft: KI
      } = II;
      const {
        userContext: cI
      } = (0, HI.b)(), {
        t: nI
      } = (0, yI.D)(), CI = (0, UI.l)("inventory", (II => II.chest)), FI = (0, UI.l)("inventory", (II => II.player.length)), NI = (0, UI.l)("inventory", (II => II.creative));
      if (0 === FI) return null;
      let AI, VI;
      const bI = II => {
          const JI = FI + II;
          return (0, uI.jsx)(iJ, {
            idx: JI,
            draggedInfo: gI,
            specialItemInfo: mI.current,
            setHovered: wI(JI),
            pointerDown: MI(JI),
            pointerUp: xI(JI)
          }, JI)
        },
        WI = CI ? (0, Iu.d)(CI.type) : null;
      if (WI) AI = EI()("InvenLeftSideChestCustom", WI.className), VI = (0, uI.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: WI.render({
          LI: CI.pos,
          renderSlot: bI
        })
      });
      else if (CI) {
        const II = CI.pos,
          JI = "Iron" === CI.type || "Moonstone" === CI.type ? CI.type : "Standard";
        AI = `InvenLeftSideChest${JI}`;
        const iI = Ju(CI.numSlots);
        VI = (0, uI.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [mu(CI, cI.whamm) && (0, uI.jsx)(ru, {
            LI: II,
            initialPasskey: CI.ironChest.mu
          }), iI && (0, uI.jsx)(pu, {
            numSlots: CI.numSlots,
            renderSlot: bI
          }), !iI && (0, uI.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, uI.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: nI("Moonstone" === JI ? "item:moonstoneChest" : "Iron" === JI ? "item:ironChest" : "item:chest")
            }), (0, uI.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(CI.numSlots).fill(0).map(((II, JI) => bI(JI)))
            })]
          })]
        })
      } else if (!NI || JI && iI)
        if (iI && "Enchanting Table" === JI) AI = `InvenLeftSide${(null!==eI&&void 0!==eI?eI:"").replace(/ /gi,"")}`, VI = (0, uI.jsx)(eM, {
          specialItemInfo: mI.current,
          setHovered: wI,
          pointerDown: MI(lI),
          pointerUp: xI(lI),
          enchantingTablePosition: kI,
          enchantingTableBlockName: eI
        });
        else if (iI && "Salvaging Table" === JI) AI = "InvenLeftSideSalvagingTable", VI = (0, uI.jsx)(DM, {
        specialItemInfo: mI.current,
        setSpecialItemInfo: II => {
          mI.current = II
        },
        setHovered: wI,
        pointerDown: MI(lI),
        pointerUp: xI(lI)
      });
      else {
        if (!iI) return null;
        AI = `InvenLeftSide${(null!==JI&&void 0!==JI?JI:"HandCrafting").replace(/ /gi,"")}`, VI = (0, uI.jsx)(TM, {
          show: pI,
          onCraft: KI,
          craftingStation: JI,
          selectedCraftable: PI,
          dispatchSelectedCraftable: DI,
          setHovered: wI()
        })
      } else AI = "InvenLeftSideCreative", VI = rI ? (0, uI.jsx)(vM, {
        creativeScrollDiv: LI,
        playerInvenNumSlots: FI,
        getSetHoveringForIdx: wI,
        getPointerDownForIdx: MI,
        getPointerUpForIdx: xI,
        creativeSearchVal: XI,
        setCreativeSearchVal: qI,
        creativeCategory: hI,
        setCreativeCategory: ZI,
        show: pI
      }) : null;
      const GI = !!CI || iI && !!JI;
      return (0, uI.jsx)(cr.d, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${AI}`,
        "data-pad-inventory-start": GI ? "" : void 0,
        children: VI
      })
    }
    var gu = iI(773),
      wu = iI(23846),
      Mu = iI(23848),
      uu = iI(23852);
    const xu = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: iI(23855)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: Mu
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: uu
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: iI(23862)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: wu
      }
    };

    function ku(II) {
      const {
        sprite: JI,
        image: iI
      } = xu[II];
      return jw(JI, bw.g.ITEM, iI)
    }

    function eu(II) {
      let {
        draggedInfo: JI,
        specialItemInfo: iI,
        craftFlyAnims: pI,
        getSetHovering: rI,
        getPointerDownForIdx: mI,
        getPointerUpForIdx: EI,
        variation: gI,
        canCraft: wI,
        isNewSlot: MI
      } = II;
      const xI = (0, UI.l)("inventory", (II => II.player.length));
      return 0 === xI ? null : (0, uI.jsxs)(cr.d, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, uI.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(gu.b.length).fill(0).map(((II, kI) => {
            const eI = xI - gu.b.length + kI;
            return (0, uI.jsx)(iJ, {
              idx: eI,
              draggedInfo: JI,
              specialItemInfo: iI,
              craftFlyHoldbackInfo: MJ(pI, eI),
              setHovered: rI(eI),
              pointerDown: mI(eI),
              pointerUp: EI(eI),
              defaultIconB64: ku(gu.b[kI]),
              variation: wI ? gI : void 0,
              showNewDot: MI(eI)
            }, eI)
          }))
        }), (0, uI.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(xI - 10 - gu.b.length).fill(0).map(((II, kI) => {
            const eI = xI - gu.b.length - kI - 1;
            return (0, uI.jsx)(iJ, {
              idx: eI,
              draggedInfo: JI,
              specialItemInfo: iI,
              craftFlyHoldbackInfo: MJ(pI, eI),
              setHovered: rI(eI),
              pointerDown: mI(eI),
              pointerUp: EI(eI),
              variation: wI ? gI : void 0,
              showNewDot: MI(eI)
            }, eI)
          }))
        })]
      })
    }
    var Pu = iI(3445),
      Du = iI(3426),
      Lu = iI(5944);
    const Xu = ["Unable to create vertex buffer"];
    let Hu = {};
    (0, Du.onGameReset)((() => {
      Hu = {}
    }));
    var qu = iI(42591);

    function hu(II) {
      const {
        e: JI,
        idx: iI
      } = II, pI = (0, vI.i)(II.readInventory(), iI), rI = (0, vI.n)(JI); - 1 === iI ? function(II, JI) {
        const {
          draggedInfoRef: iI,
          removeItem: pI,
          removeDraggedInfoRef: rI,
          close: mI
        } = II;
        if (iI.current) {
          const II = JI && iI.current.amount || 1;
          pI(iI.current.idx, II, !0) && (iI.current.amount -= II, iI.current.amount <= 0 && rI())
        } else JI && mI()
      }(II, rI) : iI === lI ? function(II, JI) {
        const {
          e: iI,
          draggedInfoRef: pI,
          specialItemRef: rI,
          moveAmtIntoSlot: mI,
          removeDraggedInfoRef: EI
        } = II;
        if ((0, vI.A)(iI) && rI.current) rI.current = null;
        else if (pI.current && rI.current && (pI.current.idx === rI.current.idx || (0, qu.e)(pI.current, rI.current)) && pI.current.amount > 0 && rI.current.amount > 0 && rI.current.amount < mM.g.maxItemStackSize)
          if (pI.current.idx === rI.current.idx) {
            if (JI) {
              const II = Math.min(pI.current.amount, mM.g.maxItemStackSize - rI.current.amount);
              rI.current.amount += II, pI.current.amount -= II
            } else pI.current.amount--, rI.current.amount++;
            pI.current.amount <= 0 && EI()
          } else if (JI) {
          const II = Math.min(pI.current.amount, mM.g.maxItemStackSize - rI.current.amount);
          mI(rI.current.idx, II) && (rI.current.amount += II)
        } else {
          mI(rI.current.idx, 1) && rI.current.amount++
        } else if (pI.current && !rI.current && !JI && pI.current.amount > 0) pI.current.amount--, rI.current = {
          idx: pI.current.idx,
          name: pI.current.name,
          attributes: pI.current.attributes,
          amount: 1
        }, pI.current.amount <= 0 && EI();
        else {
          const II = pI.current;
          pI.current = rI.current, rI.current = II
        }
      }(II, rI) : (0, vI.A)(JI) ? function(II, JI) {
        var iI, pI;
        const {
          idx: rI,
          draggedInfoRef: mI,
          specialItemRef: EI,
          canCraft: gI,
          variation: wI,
          swapSlots: MI,
          moveIntoSlots: uI
        } = II;
        if (!JI) return;
        let xI = JI.amount;
        rI === (null === (iI = mI.current) || void 0 === iI ? void 0 : iI.idx) && (xI = mI.current.amount <= 0 ? 0 : JI.amount - mI.current.amount);
        rI === (null === (pI = EI.current) || void 0 === pI ? void 0 : pI.idx) && (xI = EI.current.amount <= 0 ? 0 : JI.amount - EI.current.amount);
        if (0 === xI) return;
        const kI = II.readInventory(),
          eI = kI.player.length,
          PI = kI.chest,
          DI = eI - gu.b.length,
          LI = () => {
            if (!(0, zI.l)()) return void uI(10, DI, rI, xI);
            const II = II => {
              const iI = (0, vI.i)(kI, II);
              return iI ? {
                amount: iI.amount,
                stacksWithMoved: (0, qu.e)(iI, JI)
              } : null
            };
            for (const JI of ((II, JI, iI, pI, rI) => {
                const mI = [];
                let EI = pI;
                if (null !== pI) {
                  let gI = 0;
                  for (let pI = JI; pI < iI; pI++) {
                    const JI = II(pI);
                    null !== JI && void 0 !== JI && JI.stacksWithMoved && null !== JI.amount && JI.amount > 0 && (gI += Math.max(0, rI - JI.amount))
                  }
                  const wI = Math.min(pI, gI);
                  if (wI > 0 && (mI.push({
                      start: JI,
                      end: iI,
                      amount: wI
                    }), EI = pI - wI), EI <= 0) return mI
                }
                for (let gI = iI - 1; gI >= JI; gI--)
                  if (null === II(gI)) {
                    mI.push({
                      start: gI,
                      end: gI + 1,
                      amount: EI
                    });
                    break
                  } return mI
              })(II, 10, DI, xI, mM.g.maxItemStackSize)) uI(JI.start, JI.end, rI, JI.amount)
          };
        if (!gI || "Enchanting Table" !== wI && "Salvaging Table" !== wI) {
          const iI = (0, YI.Ib)(JI.name),
            pI = iI ? (0, YI.Hb)(iI) : null;
          if (!gu.b.includes(iI) || rI !== pI && (0, vI.l)(kI, II.itemInfo, pI, rI))
            if (PI) {
              const [II, JI] = (0, vI.x)(kI, rI);
              uI(II, JI, rI, xI)
            } else kI.creative ? rI < 10 ? LI() : rI < eI ? uI(0, 10, rI, xI) : uI(0, eI - gu.b.length, rI, null !== JI.amount ? mM.g.maxItemStackSize : null) : rI < 10 ? LI() : uI(0, 10, rI, xI);
          else rI < eI - gu.b.length || rI >= eI ? MI(pI, rI) : (uI(0, eI - gu.b.length, pI, xI), zw.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else EI.current = {
          idx: rI,
          name: JI.name,
          attributes: JI.attributes,
          amount: null !== JI.amount ? xI : 0
        }
      }(II, pI) : II.draggedInfoRef.current ? function(II, JI, iI, pI) {
        const {
          draggedInfoRef: rI,
          specialItemRef: mI,
          moveAmtIntoSlot: EI,
          swapSlots: gI,
          removeItem: wI,
          removeDraggedInfoRef: MI
        } = II, uI = II.readInventory(), xI = rI.current.idx;
        if (iI && (JI === xI || (0, qu.e)(rI.current, iI)) && rI.current.amount > 0 && (0, vI.b)(iI) > 0 && (iI.amount < mM.g.maxItemStackSize || JI === xI)) pI ? iI.amount + rI.current.amount <= mM.g.maxItemStackSize || JI === xI ? EI(JI, rI.current.amount) : EI(JI, mM.g.maxItemStackSize - iI.amount) : EI(JI, 1);
        else if (rI.current.amount > 0 && !iI) EI(JI, pI ? rI.current.amount : 1);
        else if (pI || iI || 0 === rI.current.amount)
          if (uI.creative && !uI.chest && JI >= uI.player.length) {
            const II = 0 === rI.current.amount ? 1 : rI.current.amount;
            wI(rI.current.idx, II, !1) && MI()
          } else {
            var kI;
            const iI = (null === (kI = mI.current) || void 0 === kI ? void 0 : kI.idx) === JI;
            if (gI(JI, rI.current.idx)) {
              const pI = II.readInventory(),
                EI = (0, vI.i)(pI, xI),
                gI = !pI.chest && pI.creative && rI.current.idx >= pI.player.length;
              if (EI && rI.current.idx !== JI && !gI) {
                let II = (0, vI.b)(EI);
                iI && (II -= mI.current.amount), rI.current = iI && 0 === II ? null : {
                  idx: rI.current.idx,
                  name: EI.name,
                  attributes: EI.attributes,
                  amount: II
                }
              } else MI()
            }
          }
        else EI(JI, 1)
      }(II, iI, pI, rI) : function(II, JI, iI, pI) {
        var rI;
        const {
          draggedInfoRef: mI,
          specialItemRef: EI
        } = II;
        if (!iI) return;
        let gI = (0, vI.b)(iI);
        const wI = (null === (rI = EI.current) || void 0 === rI ? void 0 : rI.idx) === JI;
        wI && (gI -= EI.current.amount);
        pI || (gI = Math.ceil(gI / 2));
        mI.current = wI && 0 === gI ? null : {
          idx: JI,
          name: iI.name,
          attributes: iI.attributes,
          amount: gI
        }
      }(II, iI, pI, rI)
    }

    function Zu(II, JI, iI) {
      return Math.round((JI + II) * iI) / iI - JI
    }
    const Ku = new WeakMap;

    function yu(II) {
      const JI = window.devicePixelRatio || 1,
        iI = Ku.get(II);
      if (iI && iI.pixelRatio === JI && iI.width === window.innerWidth && iI.height === window.innerHeight) return iI;
      let pI = 0,
        rI = 0;
      const mI = II.offsetParent;
      if (mI) {
        const II = mI.getBoundingClientRect();
        pI = II.left + mI.clientLeft, rI = II.top + mI.clientTop
      }
      const EI = {
        left: pI,
        top: rI,
        pixelRatio: JI,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, qJ.O)(document)
      };
      return Ku.set(II, EI), EI
    }

    function cu(II, JI, iI) {
      const {
        left: pI,
        top: rI,
        pixelRatio: mI
      } = yu(II);
      return `translate(${Zu(JI,pI,mI)}px, ${Zu(iI,rI,mI)}px)`
    }

    function nu(II) {
      const {
        halfRem: JI
      } = yu(II);
      return cu(II, JI, JI)
    }

    function Cu(II, JI) {
      return !!JI && JI.name === II.name
    }

    function Fu(II) {
      return (0, rI.useMemo)((() => {
        const JI = new Map;
        return function() {
          if (!(0, bJ.c)()) return II(...arguments);
          let iI = JI.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === iI && (iI = II(...arguments), JI.set(arguments.length <= 0 ? void 0 : arguments[0], iI)), iI
        }
      }), [II])
    }

    function Nu(II, JI) {
      const iI = II.player.length;
      return !(JI < 0) && (JI < iI ? JI < iI - gu.b.length : !!II.chest && JI < iI + II.chest.numSlots)
    }

    function Au(II, JI, iI) {
      var pI, rI;
      const mI = (0, vI.i)(II, JI.idx);
      if (!mI || null === mI.amount || JI.amount <= 0 || !Nu(II, JI.idx)) return null;
      const EI = II.player.length,
        gI = JI.idx >= EI,
        wI = !!(0, Iu.d)(null !== (pI = null === (rI = II.chest) || void 0 === rI ? void 0 : rI.type) && void 0 !== pI ? pI : null);
      if (gI && wI) return null;
      let MI = mM.g.maxItemStackSize - mI.amount;
      const uI = function(II) {
          var JI, iI;
          const pI = [],
            rI = II.player.length + (null !== (JI = null === (iI = II.chest) || void 0 === iI ? void 0 : iI.numSlots) && void 0 !== JI ? JI : 0);
          for (let mI = 0; mI < rI; mI++) Nu(II, mI) && pI.push(mI);
          return pI
        }(II).flatMap((pI => {
          const rI = (0, vI.i)(II, pI),
            MI = pI >= EI;
          return pI !== JI.idx && pI !== (null === iI || void 0 === iI ? void 0 : iI.idx) && !(wI && MI) && (!gI || MI) && !!rI && null !== rI.amount && rI.amount > 0 && (0, qu.e)(rI, mI) ? [{
            idx: pI,
            amount: rI.amount
          }] : []
        })),
        xI = II => II >= mM.g.maxItemStackSize ? 1 : 0;
      uI.sort(((II, JI) => xI(II.amount) - xI(JI.amount)));
      const kI = [];
      for (const PI of uI) {
        if (MI <= 0) break;
        const II = Math.min(PI.amount, MI);
        kI.push({
          from: PI.idx,
          amount: II
        }), MI -= II
      }
      if (0 === kI.length) return null;
      const eI = (null === iI || void 0 === iI ? void 0 : iI.idx) === JI.idx ? iI.amount : 0;
      return {
        moves: kI,
        heldBase: mI.amount - eI
      }
    }

    function Vu(II, JI, iI, pI) {
      if (JI.amount <= 0 || iI === (null === pI || void 0 === pI ? void 0 : pI.idx) || !Nu(II, iI) || function(II, JI) {
          return II.creative && !II.chest && JI >= II.player.length
        }(II, JI.idx)) return null;
      const rI = (0, vI.i)(II, iI);
      var mI;
      if (iI === JI.idx) return mM.g.maxItemStackSize - (rI ? (null !== (mI = rI.amount) && void 0 !== mI ? mI : 0) - JI.amount : 0);
      if (!rI) return mM.g.maxItemStackSize;
      if (null === rI.amount || !(0, qu.e)(rI, JI)) return null;
      const EI = mM.g.maxItemStackSize - rI.amount;
      return EI > 0 ? EI : null
    }
    const bu = "data-spread-amount";

    function Wu() {
      return PI.gameBridge.latest("inventory")
    }
    const Gu = new WeakSet;

    function ju(II, JI, iI) {
      if (!Cu(II, JI)) return null;
      const pI = JI.amount - ((null === iI || void 0 === iI ? void 0 : iI.idx) === II.idx ? iI.amount : 0);
      return function(II) {
        return Gu.has(II)
      }(II) && pI < II.amount ? pI > 0 ? pI : null : JI.amount < II.amount ? null : II.amount
    }

    function ou(II) {
      return document.querySelectorAll(`[data-inven-idx="${II}"]`)
    }

    function fu(II) {
      for (const JI of II) ou(JI).forEach((II => {
        II.removeAttribute(bu)
      }))
    }

    function su(II) {
      const {
        show: JI
      } = II, iI = (0, rI.useRef)(II);
      iI.current = II;
      const pI = (0, rI.useRef)(null),
        mI = (0, rI.useRef)(null),
        EI = (0, rI.useRef)(null),
        gI = (0, rI.useRef)([]),
        wI = (II, JI) => function(II, JI, iI, pI, rI) {
          if (0 === iI.length) return [];
          const mI = "even" === pI ? Math.floor(JI.amount / iI.length) : 1;
          return iI.map((iI => {
            var pI;
            return {
              idx: iI,
              amount: Math.min(mI, null !== (pI = Vu(II, JI, iI, rI)) && void 0 !== pI ? pI : 0)
            }
          })).filter((II => II.amount > 0))
        }(Wu(), JI, II.slots, II.mode, iI.current.specialItemRef.current),
        MI = (0, rI.useCallback)((() => {
          var II;
          const JI = mI.current;
          return mI.current = null, null === (II = EI.current) || void 0 === II || II.remove(), EI.current = null, fu(gI.current), gI.current = [], JI
        }), []),
        uI = () => {
          const II = MI(),
            {
              draggedInfoRef: JI,
              click: pI,
              itemsMoveable: rI,
              moveAmtIntoSlot: mI,
              rerender: EI
            } = iI.current,
            gI = JI.current;
          if (!II || !gI || !rI) return;
          if (1 === II.slots.length) return void pI(II.press, II.slots[0]);
          const uI = wI(II, gI).sort(((II, JI) => Number(II.idx === gI.idx) - Number(JI.idx === gI.idx)));
          for (const iI of uI) JI.current && mI(iI.idx, iI.amount);
          EI()
        },
        xI = II => {
          mI.current = II;
          const JI = II => {
              var JI;
              const pI = mI.current;
              if (!pI || II.pointerId !== pI.pointerId || (0, ZM.q)(II)) return;
              if (0 === (II.buttons & (0 === pI.button ? 1 : 2))) return void uI();
              const {
                draggedInfoRef: rI,
                specialItemRef: EI
              } = iI.current, MI = rI.current, xI = null === (JI = document.elementFromPoint(II.clientX, II.clientY)) || void 0 === JI ? void 0 : JI.closest("[data-inven-idx]"), kI = xI ? parseInt(xI.getAttribute("data-inven-idx")) : NaN;
              MI && !Number.isNaN(kI) && function(II, JI, iI, pI, rI) {
                return !iI.includes(pI) && iI.length < JI.amount && null !== Vu(II, JI, pI, rI)
              }(Wu(), MI, pI.slots, kI, EI.current) && (pI.slots.push(kI), (II => {
                fu(gI.current);
                const JI = iI.current.draggedInfoRef.current,
                  pI = JI && II.slots.length >= 2 ? wI(II, JI) : [];
                for (const iI of pI) ou(iI.idx).forEach((II => {
                  II.setAttribute(bu, String(iI.amount))
                }));
                gI.current = pI.map((II => II.idx))
              })(pI))
            },
            pI = II => {
              var JI;
              II.pointerId === (null === (JI = mI.current) || void 0 === JI ? void 0 : JI.pointerId) && uI()
            },
            rI = () => {
              uI()
            },
            MI = II => {
              II.preventDefault()
            };
          document.addEventListener("pointermove", JI, !0), document.addEventListener("pointerup", pI, !0), document.addEventListener("pointercancel", pI, !0), document.addEventListener("dragstart", MI, !0), window.addEventListener("blur", rI), EI.current = {
            remove: () => {
              document.removeEventListener("pointermove", JI, !0), document.removeEventListener("pointerup", pI, !0), document.removeEventListener("pointercancel", pI, !0), document.removeEventListener("dragstart", MI, !0), window.removeEventListener("blur", rI)
            }
          }
        },
        kI = (II, JI) => {
          var rI;
          const {
            draggedInfoRef: EI,
            specialItemRef: gI,
            click: wI
          } = iI.current;
          if (! function(II) {
              return "mouse" === II.pointerType && void 0 !== II.pointerId && !(0, vI.A)(II)
            }(II) || JI < 0 || mI.current) return pI.current = null, void wI(II, JI);
          const MI = pI.current;
          if (pI.current = null, 0 === II.button && (null === MI || void 0 === MI ? void 0 : MI.idx) === JI && II.timeStamp - MI.timeStamp <= 500 && (II => {
              const {
                draggedInfoRef: JI,
                specialItemRef: pI,
                rerender: rI
              } = iI.current, mI = JI.current;
              if (!mI || mI.idx !== II) return !1;
              const EI = Au(Wu(), mI, pI.current);
              if (!EI) return !1;
              let gI = 0;
              for (const iI of EI.moves) wI = II, MI = iI.from, uI = iI.amount, PI.gameBridge.send("moveInventoryItem", {
                from: MI,
                to: wI,
                amount: uI
              }) && (gI += iI.amount);
              var wI, MI, uI;
              return 0 !== gI && (mI.amount = EI.heldBase + gI, Gu.add(mI), rI(), !0)
            })(JI)) return;
          const uI = EI.current;
          !uI || 0 !== II.button && 2 !== II.button || null === Vu(Wu(), uI, JI, gI.current) ? (wI(II, JI), uI || 0 !== II.button || (null === (rI = EI.current) || void 0 === rI ? void 0 : rI.idx) !== JI || (pI.current = {
            idx: JI,
            timeStamp: II.timeStamp
          })) : xI({
            pointerId: II.pointerId,
            button: II.button,
            mode: 0 === II.button ? "even" : "one",
            slots: [JI],
            press: II
          })
        },
        eI = (0, rI.useRef)(kI);
      eI.current = kI;
      const DI = (0, rI.useCallback)(((II, JI) => {
        eI.current(II, JI)
      }), []);
      return (0, rI.useEffect)((() => (JI || (MI(), pI.current = null), () => {
        MI()
      })), [JI, MI]), {
        slotPress: DI
      }
    }

    function tu() {
      return PI.gameBridge.latest("inventory")
    }

    function Su(II, JI, iI) {
      return PI.gameBridge.send("removeInventoryItem", {
        slot: II,
        amount: JI,
        drop: iI
      })
    }

    function Tu(II) {
      return (0, vI.h)(II, PI.gameBridge.latest("itemInfo"), PI.gameBridge.latest("stationItems").enchantable)
    }

    function du(II) {
      let {
        show: JI,
        close: iI,
        canCraft: pI,
        variation: mI,
        inventoryItemsMoveable: EI,
        setCraftFlyAnims: gI
      } = II;
      (0, UI.n)("itemInfo");
      const [wI, MI] = (0, rI.useState)(null), [uI, xI] = (0, rI.useState)(null), [kI, eI] = (0, rI.useState)(!1), DI = (0, rI.useRef)(null), LI = (0, rI.useRef)(null), XI = (0, rI.useRef)(null), HI = (0, rI.useRef)(null), [qI, hI] = (0, rI.useReducer)((II => II + 1), 0), ZI = (0, rI.useCallback)((() => {
        JI && hI()
      }), [JI, hI]), KI = (0, rI.useCallback)((() => {
        LI.current = null, oI.current = null, ZI()
      }), [ZI]), yI = (0, rI.useCallback)(((II, JI) => {
        gI((iI => iI.map((iI => "ingredient" === iI.kind ? iI : iI.Du === II ? {
          ...iI,
          Du: JI,
          to: (0, vI.f)(JI)
        } : iI.Du === JI ? {
          ...iI,
          Du: II,
          to: (0, vI.f)(II)
        } : iI))))
      }), [gI]), cI = (0, rI.useCallback)(((II, JI) => {
        const iI = tI.current;
        if (iI.x = II, iI.y = JI, DI.current) !SI.current.isTouch || SI.current.itemBeingDragged && !oI.current ? (DI.current.style.transform = cu(DI.current, iI.x, iI.y), eI(SI.current.isTouch && !oI.current)) : (DI.current.style.transform = nu(DI.current), eI(!0));
        else if (HI.current) {
          const iI = HI.current;
          let pI = II + 10,
            rI = JI + 10;
          const mI = iI.offsetWidth,
            EI = iI.offsetHeight;
          pI + mI > window.innerWidth && (pI = II - mI - 10), rI + EI > window.innerHeight && (rI = JI - EI - 10), pI < 0 && (pI = 0), rI < 0 && (rI = 0), HI.current.style.transform = `translate(${pI}px, ${rI}px)`
        }
      }), []), nI = (0, rI.useCallback)((II => (JI, iI, pI) => {
        if (MI(JI && void 0 !== II ? II : null), JI) {
          if (void 0 === II && !iI) return void
          function(II, JI) {
            const iI = new Date;
            console.error(`${iI.getUTCHours()}:${iI.getUTCMinutes()}:${iI.getUTCSeconds()}`, II, JI, null === JI || void 0 === JI ? void 0 : JI.stack), Xu.includes(null === JI || void 0 === JI ? void 0 : JI.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, Pu.e)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${JI.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, Lu.logError)("warning", `${II}\n ${JI} "\n" ${null===JI||void 0===JI?void 0:JI.stack}`);
            const pI = II + JI + (null === JI || void 0 === JI ? void 0 : JI.stack);
            pI in Hu || ((0, Lu.logError)("error", `${II}\n ${JI} "\n" ${null===JI||void 0===JI?void 0:JI.stack}`), Hu[pI] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== II) {
            var rI;
            const JI = tu();
            let iI;
            if (iI = II === lI ? XI.current ? (0, vI.i)(JI, XI.current.idx) : null : (0, vI.i)(JI, II), !iI) return void xI(null);
            if ((null === (rI = XI.current) || void 0 === rI ? void 0 : rI.idx) === II) {
              if (0 === (0, vI.b)(iI) - XI.current.amount) return void xI(null)
            }
            xI(Tu(iI))
          } else xI({
            name: iI.name,
            desc: iI.desc,
            fontStyle: "normal"
          })
        } else xI(null);
        pI && setTimeout((() => {
          cI(pI.pageX, pI.pageY)
        }), 0)
      }), [cI]), CI = Fu(nI), FI = (0, rI.useCallback)(((II, JI) => {
        const iI = PI.gameBridge.send("moveInventoryItem", {
          from: LI.current.idx,
          to: II,
          amount: JI
        });
        return iI ? (LI.current.amount -= JI, LI.current.amount <= 0 && KI()) : console.error("moveInventoryItem failed"), iI
      }), [KI]), NI = (0, rI.useCallback)(((II, JI) => {
        const iI = XI.current,
          pI = null === iI || void 0 === iI ? void 0 : iI.idx;
        iI && (iI.idx = function(II, JI, iI) {
          return II === JI ? iI : II === iI ? JI : II
        }(pI, II, JI));
        const rI = PI.gameBridge.send("swapInventorySlots", {
          a: II,
          b: JI
        });
        return rI ? yI(II, JI) : iI && (iI.idx = pI), rI
      }), [yI]), AI = (0, rI.useCallback)(((II, JI, iI, pI) => {
        const rI = PI.gameBridge.send("quickMoveInventoryItem", {
          slot: iI,
          start: II,
          end: JI,
          amount: pI
        });
        null !== rI && yI(iI, rI)
      }), [yI]), VI = (0, rI.useCallback)(((II, JI) => {
        var rI;
        ((II, JI, iI) => {
          const pI = II - (iI - gu.b.length);
          return !(!JI || pI < 0 || pI >= gu.b.length) && (0, YI.Ib)(JI) !== gu.b[pI]
        })(JI, null === (rI = LI.current) || void 0 === rI ? void 0 : rI.name, tu().player.length) || (hu({
          e: II,
          idx: JI,
          readInventory: tu,
          itemInfo: PI.gameBridge.latest("itemInfo"),
          draggedInfoRef: LI,
          specialItemRef: XI,
          moveAmtIntoSlot: FI,
          swapSlots: NI,
          moveIntoSlots: AI,
          removeItem: Su,
          removeDraggedInfoRef: KI,
          close: iI,
          canCraft: pI,
          variation: mI
        }), ZI())
      }), [pI, iI, FI, AI, KI, NI, mI, ZI]), bI = {
        show: JI,
        draggedInfoRef: LI,
        specialItemRef: XI,
        click: VI,
        itemsMoveable: EI,
        moveAmtIntoSlot: FI
      }, {
        slotPress: WI
      } = su({
        ...bI,
        rerender: ZI
      }), GI = (0, rI.useRef)(0), jI = (0, rI.useRef)(null), oI = (0, rI.useRef)(null), fI = (0, rI.useRef)(null), sI = (0, rI.useRef)(new Set), tI = (0, rI.useRef)({
        x: 0,
        y: 0
      }), SI = (0, rI.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), TI = (0, rI.useCallback)((() => (fI.current = null, SI.current.itemBeingDragged = !1, clearTimeout(jI.current), !!oI.current && (oI.current = null, ZI(), !0))), [ZI]);
      (0, rI.useEffect)((() => {
        TI(), sI.current.clear()
      }), [JI]);
      const dI = II => void 0 !== II && (sI.current.has(II) || null !== fI.current && II !== fI.current),
        aI = II => {
          SI.current.isTouch = (0, vI.p)(II)
        },
        OI = Fu((0, rI.useCallback)((II => JI => {
          const pI = (0, vI.p)(JI);
          if (pI || cI(JI.pageX, JI.pageY), EI)
            if (dI(JI.pointerId)) void 0 !== JI.pointerId && sI.current.add(JI.pointerId);
            else {
              if (aI(JI), pI) {
                GI.current = JI.timeStamp, SI.current.itemBeingDragged = !0, fI.current = JI.pointerId;
                const iI = (0, vI.i)(tu(), II);
                if (iI && iI.amount && iI.amount > 0) {
                  const iI = JI.pageX,
                    pI = JI.pageY,
                    rI = tI.current.x,
                    mI = tI.current.y;
                  clearTimeout(jI.current), jI.current = setTimeout((() => {
                    if (LI.current && LI.current.idx === II && (Math.abs(iI - tI.current.x) < 20 && Math.abs(pI - tI.current.y) < 20 || rI === tI.current.x && mI === tI.current.y) && SI.current.itemBeingDragged) {
                      const II = tu(),
                        iI = II.creative && !II.chest && LI.current.idx >= mM.g.numInvenSlots && null !== (0, vI.i)(II, LI.current.idx).amount ? mM.g.maxItemStackSize : LI.current.amount;
                      oI.current = {
                        initTouchX: JI.pageX,
                        initTouchY: JI.pageY,
                        maxAmount: iI
                      }, LI.current.amount = Math.ceil(LI.current.amount / 2), DI.current.style.transform = nu(DI.current), eI(!0), ZI()
                    }
                  }), 500)
                }
              }
              WI(JI, II)
            }
          else - 1 === II && (0, vI.n)(JI) && iI()
        }), [cI, VI, WI, EI, iI, ZI])),
        RI = Fu((0, rI.useCallback)((II => II => {
          if (dI(II.pointerId)) return;
          const JI = (0, vI.p)(II);
          if (aI(II), !TI()) {
            if (JI && EI && LI.current && II.timeStamp - GI.current > 150) {
              const JI = document.elementFromPoint(II.clientX, II.clientY);
              if (null !== JI) {
                const iI = JI.getAttribute("data-inven-idx");
                null !== iI ? VI(II, parseInt(iI)) : JI.classList.contains("InventoryBackgroundScreen") && VI(II, -1)
              }
            }
            cI(II.pageX, II.pageY)
          }
        }), [cI, VI, TI, EI]));
      (0, rI.useEffect)((() => {
        let II;
        const iI = ["pointerup", "pointercancel"],
          pI = II => {
            sI.current.has(II.pointerId) ? setTimeout((() => {
              sI.current.delete(II.pointerId)
            }), 0) : II.pointerId === fI.current && setTimeout((() => {
              fI.current === II.pointerId && TI()
            }), 0)
          };
        if (JI) {
          for (const II of iI) document.addEventListener(II, pI, !0);
          if (!SI.current.isTouch) {
            const II = tI.current;
            cI(II.x, II.y)
          }
          II = II => {
            II.preventDefault(), dI(II.pointerId) || ((0, tJ.d)(II.pointerType), aI(II), cI(II.pageX, II.pageY), oI.current && II.pointerId === fI.current && (II => {
              if (!LI.current) return oI.current = null, void ZI();
              const {
                initTouchX: JI,
                maxAmount: iI
              } = oI.current, pI = (II.pageX - JI) * oI.current.maxAmount / 160, rI = Math.ceil(iI / 2) + Math.ceil(pI);
              LI.current.amount = Math.min(iI, Math.max(1, rI)), ZI()
            })(II))
          }, document.addEventListener("pointermove", II, !0)
        }
        return () => {
          document.removeEventListener("pointermove", II, !0);
          for (const II of iI) document.removeEventListener(II, pI, !0)
        }
      }));
      const QI = (0, rI.useCallback)((() => {
          const II = LI.current;
          if (II) {
            const JI = ju(II, (0, vI.i)(tu(), II.idx), XI.current);
            null === JI ? KI() : II.amount = JI
          }
        }), [KI]),
        zI = (0, rI.useCallback)((() => {
          const II = LI.current;
          if (II) {
            const JI = (0, vI.i)(tu(), II.idx);
            Cu(II, JI) && (II.attributes = JI.attributes)
          }
        }), []);
      return {
        draggedDomRef: DI,
        draggedInfoRef: LI,
        specialItemRef: XI,
        hoverInfoDomRef: HI,
        longHoldSplitInfoRef: oI,
        currHoveredIdx: wI,
        currHoveredDisplayInfo: uI,
        displayDraggedItemName: kI,
        forceRerenderIfVisible: ZI,
        removeDraggedInfoRef: KI,
        checkDraggedItemConsistencyWithInven: QI,
        refreshDraggedAttributes: zI,
        swapSlots: NI,
        getPointerDownForIdx: OI,
        getPointerUpForIdx: RI,
        getSetHovering: CI,
        setCurrHoveredDisplayInfo: xI,
        moveFollowerTo: cI
      }
    }
    class au {
      constructor(II) {
        this.snapshot = [], this.newSlots = new Set, this.update(II, !1)
      }
      update(II, JI) {
        const iI = II.map((II => {
          var JI;
          return II ? {
            name: II.name,
            amount: null !== (JI = II.amount) && void 0 !== JI ? JI : 1
          } : null
        }));
        iI.forEach(((II, iI) => {
          const pI = this.snapshot[iI],
            rI = (null === II || void 0 === II ? void 0 : II.name) !== (null === pI || void 0 === pI ? void 0 : pI.name);
          (!II || rI || II.amount < pI.amount) && this.newSlots.delete(iI), JI && II && (rI || II.amount > pI.amount) && this.newSlots.add(iI)
        })), this.snapshot = iI
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(II) {
        return this.newSlots.has(II)
      }
    }
    const Ou = (II, JI, iI) => ({
        button: JI,
        shiftKey: iI,
        pageX: II.clientX,
        pageY: II.clientY,
        clientX: II.clientX,
        clientY: II.clientY,
        pointerType: "mouse"
      }),
      Yu = II => {
        const JI = (0, rI.useRef)(II);
        JI.current = II, (0, rI.useEffect)((() => {
          if (!II.show) return;
          const iI = (II, iI, pI, rI) => {
              const {
                getPointerDownForIdx: mI,
                getPointerUpForIdx: EI
              } = JI.current;
              mI(II)(Ou(iI, pI, rI)), EI(II)(Ou(iI, pI, rI))
            },
            pI = {
              primary: (II, JI) => {
                iI(II, JI, 0, !1)
              },
              secondary: (II, JI) => {
                iI(II, JI, 2, !1)
              },
              quickMove: (II, JI) => {
                iI(II, JI, 0, !0)
              },
              dropHeld: (II, iI) => {
                JI.current.getPointerDownForIdx(-1)(Ou(iI, II ? 0 : 2, !1))
              },
              dropSlot: (II, iI) => {
                JI.current.dropFromIdx(II, iI)
              },
              swapWithHotbar: (II, iI) => {
                JI.current.swapWithHotbar(II, iI)
              },
              cancel: () => {
                JI.current.removeDraggedInfoRef()
              },
              isHolding: () => !!JI.current.draggedInfoRef.current,
              hasItemAt: II => {
                const {
                  draggedInfoRef: iI,
                  specialItemRef: pI
                } = JI.current;
                if (II === lI) return !!pI.current;
                const rI = (0, vI.i)(PI.gameBridge.latest("inventory"), II);
                return !!rI && ((II, JI, iI) => IJ(JI, iI.map((JI => BI(JI, II)))))(II, (0, vI.b)(rI), [iI.current, pI.current]).shown
              },
              hover: (II, iI) => {
                const {
                  moveFollowerTo: pI,
                  getSetHovering: rI
                } = JI.current;
                pI(iI.clientX, iI.clientY), rI(null !== II && void 0 !== II ? II : void 0)(null !== II, void 0, {
                  pageX: iI.clientX,
                  pageY: iI.clientY
                })
              },
              moveTo: II => {
                JI.current.moveFollowerTo(II.clientX, II.clientY)
              },
              close: () => {
                JI.current.close()
              }
            };
          return (0, Uw.q)(pI)
        }), [II.show])
      };

    function Ru(II, JI) {
      return !!II.chest && !!(0, vI.i)(II, JI) && Nu(II, JI)
    }

    function Qu(II, JI, iI) {
      const pI = II.chest,
        rI = (0, vI.i)(II, JI);
      if (!pI || !rI || !Ru(II, JI)) return null;
      if (iI) {
        const [iI, pI] = (0, vI.x)(II, JI);
        return {
          kind: "push",
          slot: JI,
          start: iI,
          end: pI,
          amount: null === rI.amount ? null : 1
        }
      }
      if (null === rI.amount || rI.amount >= mM.g.maxItemStackSize || (0, Iu.d)(pI.type)) return null;
      const mI = II.player.length,
        EI = JI < mI ? (gI = mI, (Ju(wI = pI.numSlots) ? iu(wI) : Array.from({
          length: wI
        }, ((II, JI) => JI))).reverse().map((II => gI + II))) : function(II) {
          const JI = II - gu.b.length,
            iI = [];
          for (let pI = 9; pI >= 0; pI--) iI.push(pI);
          for (let pI = 10; pI < JI; pI++) iI.push(pI);
          return iI
        }(mI);
      var gI, wI;
      const MI = EI.find((JI => {
        const iI = (0, vI.i)(II, JI);
        return null !== iI && null !== iI.amount && iI.amount > 0 && (0, qu.e)(iI, rI)
      }));
      return void 0 === MI ? null : {
        kind: "pull",
        from: MI,
        to: JI
      }
    }
    class Uu {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(II, JI, iI, pI) {
        if (0 === II) return 0;
        const rI = II > 0 ? 1 : -1;
        let mI = null;
        const EI = Math.abs(II) >= 1;
        return 1 === JI && EI ? (this.notchLines = Math.min(this.notchLines, Math.abs(II)), mI = Math.abs(II) / this.notchLines) : 0 !== JI && 1 !== JI && EI ? mI = Math.abs(II) : 0 === JI && iI && iI % 120 === 0 && iI !== -3 * II && (mI = Math.abs(iI) / 120), null !== mI ? rI * Math.min(10, Math.max(1, Math.round(mI))) : pI - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = pI, rI)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function lu(II) {
      return "push" === II.kind ? null !== PI.gameBridge.send("quickMoveInventoryItem", {
        slot: II.slot,
        start: II.start,
        end: II.end,
        amount: II.amount
      }) : PI.gameBridge.send("moveInventoryItem", {
        from: II.from,
        to: II.to,
        amount: 1
      })
    }

    function vu(II) {
      let {
        show: JI,
        itemsMoveable: iI,
        draggedInfoRef: pI,
        specialItemRef: mI
      } = II;
      const EI = (0, rI.useRef)(null);
      (0, rI.useEffect)((() => {
        if (!JI || !iI) return;
        EI.current ??= new Uu;
        const II = EI.current,
          rI = JI => {
            if (JI.shiftKey || JI.ctrlKey || JI.altKey || JI.metaKey || (0, ZM.q)(JI)) return;
            const iI = function(II) {
              const JI = II instanceof Element ? II.closest("[data-inven-idx]") : null;
              return JI ? Number(JI.getAttribute("data-inven-idx")) : null
            }(JI.target);
            if (null === iI || !Ru(PI.gameBridge.latest("inventory"), iI) || pI.current || mI.current) return void II.reset();
            const rI = JI.deltaMode;
            if (0 === JI.deltaY) return;
            JI.preventDefault();
            const EI = JI.wheelDeltaY,
              gI = II.take(JI.deltaY, rI, EI, JI.timeStamp);
            for (let II = 0; II < Math.abs(gI); II++) {
              const II = Qu(PI.gameBridge.latest("inventory"), iI, gI > 0);
              if (!II || !lu(II)) break
            }
          };
        return window.addEventListener("wheel", rI, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", rI, {
            capture: !0
          })
        }
      }), [JI, iI, pI, mI])
    }

    function zu(II) {
      const [JI, iI] = (0, rI.useState)(II);
      return II && !JI && iI(!0), (0, rI.useEffect)((() => {
        if (JI) return;
        let II = !0;
        const pI = () => {
            II && (II = !1, iI(!0))
          },
          rI = "function" === typeof window.requestIdleCallback,
          mI = rI ? window.requestIdleCallback(pI, {
            timeout: 2e3
          }) : void 0,
          EI = setTimeout(pI, rI ? 2e3 : 1e3);
        return () => {
          II = !1, clearTimeout(EI), void 0 !== mI && window.cancelIdleCallback(mI)
        }
      }), [JI]), JI
    }
    var Bu = iI(4702),
      Ix = iI(39196),
      Jx = iI(41604),
      ix = iI(6500),
      px = iI(39144);
    new URLSearchParams(window.location.search);
    const rx = {
      wear: {},
      armour: null,
      fps: null
    };
    var mx = iI(42596);
    var Ex = iI(4977);
    const gx = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${qJ.c}`,
      wx = ".EffectInfosWrapper, .ChatIcons",
      Mx = {
        height: 0,
        top: 0
      };

    function ux(II) {
      let {
        show: JI
      } = II;
      const iI = (0, rI.useRef)(null),
        {
          isTouchScreen: pI
        } = (0, hI.o)(["isTouchScreen"]),
        {
          height: mI,
          top: gI
        } = function(II, JI, iI) {
          const [pI, mI] = (0, rI.useState)(Mx), EI = (0, rI.useCallback)((II => {
            (0, pg.flushSync)((() => {
              mI((JI => JI.height === II.height && JI.top === II.top ? JI : II))
            }))
          }), []);
          return (0, rI.useLayoutEffect)((() => {
            var pI;
            const rI = null === (pI = II.current) || void 0 === pI ? void 0 : pI.parentElement,
              mI = null === rI || void 0 === rI ? void 0 : rI.querySelector(".InvenBody"),
              gI = null === rI || void 0 === rI ? void 0 : rI.closest(".EntireInventoryWrapper");
            if (!rI || !(mI instanceof HTMLElement) || !(gI instanceof HTMLElement)) return;
            const wI = () => {
                if ("column" === getComputedStyle(mI).flexDirection) return void EI(Mx);
                const II = rI.getBoundingClientRect().left,
                  JI = mI.getBoundingClientRect(),
                  pI = gI.getBoundingClientRect().left + (parseFloat(getComputedStyle(gI).paddingLeft) || 0),
                  wI = iI ? function() {
                    const II = document.querySelector(".InGameHeaderAndChat");
                    if (!(II instanceof HTMLElement) || null === II.querySelector(".Chat")) return null;
                    const JI = II.getBoundingClientRect();
                    if (0 === JI.width) return null;
                    const iI = parseFloat(getComputedStyle(II).maxHeight),
                      pI = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      rI = Number.isFinite(iI) ? iI : Math.min(22 * pI, .4 * window.innerHeight);
                    return {
                      floor: JI.top + rI,
                      right: JI.right
                    }
                  }() : null,
                  MI = rI.getBoundingClientRect().top,
                  uI = iI => {
                    const pI = II - px.f - iI * ix.d,
                      rI = null !== wI && wI.right > pI ? wI.floor : -1 / 0,
                      mI = Math.ceil(Math.max(JI.top + (JI.height - iI * (1 - px.c)) / 2, rI) - MI);
                    return {
                      top: mI,
                      height: Math.min(iI, Math.floor((JI.bottom - MI - mI) / (1 - px.c)))
                    }
                  },
                  xI = (0, px.n)(II - pI, JI.height);
                if (0 === xI) return void EI(Mx);
                const kI = JI.top + (JI.height - xI * (1 - px.c)) / 2,
                  eI = null !== wI && wI.floor > kI ? JI.bottom : kI + xI * (1 - px.c);
                let PI = pI;
                for (const iI of document.querySelectorAll(gx)) {
                  const JI = iI.getBoundingClientRect();
                  JI.width > 0 && JI.height > 0 && JI.left < II && JI.top < eI && JI.bottom > kI && "visible" === getComputedStyle(iI).visibility && (PI = Math.max(PI, JI.right))
                }
                const DI = (0, px.n)(II - PI, JI.height);
                let LI = uI(DI);
                if (null !== wI) {
                  const JI = uI(Math.min(DI, Math.floor((II - px.f - wI.right) / ix.d)));
                  LI = JI.height >= LI.height ? JI : LI
                }
                EI(LI.height < px.g ? Mx : LI)
              },
              MI = new ResizeObserver(wI);
            MI.observe(rI), MI.observe(mI), MI.observe(gI);
            for (const II of document.querySelectorAll(wx)) MI.observe(II);
            const uI = document.querySelector(".TopLeftElements");
            JI && iI && null !== uI && MI.observe(uI);
            const xI = new MutationObserver(wI),
              kI = document.querySelector(".InGameUi");
            return null !== kI && xI.observe(kI, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              MI.disconnect(), xI.disconnect()
            }
          }), [II, JI, iI, EI]), pI
        }(iI, JI, !pI),
        wI = mI > 0,
        MI = JI && wI,
        [xI, kI] = (0, rI.useState)((() => (0, px.i)(xx(PI.gameBridge.latest("inventory").player)))),
        {
          rig: eI,
          warmed: DI,
          wornNow: XI
        } = function(II, JI, iI, pI) {
          var mI;
          const EI = (0, rI.useRef)(null),
            [gI, wI] = (0, rI.useState)(!1),
            [MI, uI] = (0, rI.useState)(!1),
            xI = (0, LI.n)(),
            {
              userContext: kI
            } = (0, HI.b)(),
            eI = (0, UI.l)("players", (II => {
              var JI, iI;
              const pI = null === II.localId ? null : null !== (JI = null === (iI = II.byId[II.localId]) || void 0 === iI ? void 0 : iI.cosmetics) && void 0 !== JI ? JI : null;
              return null === pI ? null : JSON.stringify(pI)
            })),
            DI = (0, rI.useMemo)((() => ({
              ...null === eI ? kI.getPlayerCosmetics() : JSON.parse(eI),
              ...rx.wear
            })), [eI, kI]),
            XI = (0, rI.useRef)(DI),
            qI = (0, rI.useRef)(new Map),
            hI = (0, rI.useCallback)((() => {
              const II = EI.current;
              if (null !== II)
                for (const iI of dw.s) {
                  var JI;
                  const pI = null !== (JI = XI.current[iI]) && void 0 !== JI ? JI : (0, Bu.e)(iI);
                  qI.current.get(iI) !== pI && (qI.current.set(iI, pI), II.setCosmetic(iI, pI))
                }
            }), []);
          (0, rI.useEffect)((() => {
            if (!MI && iI) {
              if (!JI) return xI.whenShown((() => function(II) {
                let JI, iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mx.c,
                  pI = 0,
                  rI = 0;
                const mI = () => {
                  const EI = iI();
                  null !== EI ? (rI ||= performance.now() + 9e4, pI = EI ? pI + 1 : 0, pI >= 4 || performance.now() >= rI ? II() : JI = setTimeout(mI, 500)) : 0 === rI && II()
                };
                return JI = setTimeout(mI, 6e3), () => {
                  clearTimeout(JI)
                }
              }((() => {
                uI(!0)
              }))));
              uI(!0)
            }
          }), [MI, iI, JI, xI]), (0, rI.useEffect)((() => {
            const JI = II.current;
            if (!MI || null === JI) return;
            const iI = Ix.g.openCharacter(JI, "player");
            EI.current = iI, iI.setStill(!0), qI.current.clear(), hI(), iI.setArmour(xx(PI.gameBridge.latest("inventory").player));
            const pI = (0, Jx.t)();
            let rI = !1;
            const mI = iI.ready.then((() => {
              if (!rI) return Promise.all(dw.s.map((II => iI.untilDrawn(II))))
            }));
            let gI;
            const uI = new Promise((II => {
              gI = setTimeout(II, 1e4)
            }));
            return Promise.race([mI, uI]).catch((II => {
              console.warn("[inventory-character] the character couldn't draw", II)
            })).finally((() => {
              pI(), rI || wI(!0)
            })), () => {
              rI = !0, clearTimeout(gI), pI(), EI.current = null, iI.close()
            }
          }), [MI, II, hI]), (0, rI.useEffect)((() => {
            XI.current = DI;
            const II = EI.current;
            if (null === II) return;
            if (hI(), !JI) return void II.setParked(gI);
            let iI = requestAnimationFrame((() => {
              iI = requestAnimationFrame((() => {
                II.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(iI)
            }
          }), [JI, gI, DI, hI]);
          const ZI = null !== (mI = rx.fps) && void 0 !== mI ? mI : px.b,
            KI = "still" === ZI ? null : ZI,
            yI = null !== KI && (pI || (0, px.p)(DI));
          return (0, rI.useEffect)((() => {
            const II = EI.current;
            if (!MI || null === II || !yI || null === KI) return;
            II.setStill(!1);
            const iI = JI && KI > 0 ? (0, Jx.t)(KI) : void 0;
            return () => {
              null === iI || void 0 === iI || iI(), II.setStill(!0)
            }
          }), [MI, JI, yI, KI]), (0, rI.useEffect)((() => {
            const JI = II.current;
            if (!MI || null === JI) return;
            const iI = new ResizeObserver((II => {
              let [JI] = II;
              const {
                width: iI,
                height: pI
              } = JI.contentRect;
              var rI;
              iI > 0 && pI > 0 && (null === (rI = EI.current) || void 0 === rI || rI.resize(iI, pI))
            }));
            return iI.observe(JI), () => {
              iI.disconnect()
            }
          }), [MI, II]), {
            rig: EI,
            warmed: gI,
            wornNow: DI
          }
        }(iI, MI, wI, xI),
        qI = MI && !DI;
      (0, UI.e)("inventory", (II => {
        var JI;
        let {
          player: iI
        } = II;
        const pI = xx(iI);
        null === (JI = eI.current) || void 0 === JI || JI.setArmour(pI), kI((0, px.i)(pI))
      }));
      const ZI = Math.round(mI * ix.d);
      return (0, uI.jsx)("div", {
        ref: iI,
        className: EI()("InventoryCharacter", {
          InventoryCharacterHidden: !MI,
          InventoryCharacterLoading: qI
        }),
        style: {
          height: mI,
          width: ZI,
          right: `calc(100% + ${px.f}px)`,
          top: gI
        },
        "aria-hidden": !0,
        children: qI && (0, uI.jsx)(Ex.e, {
          outfit: XI
        })
      })
    }

    function xx(II) {
      var JI;
      return null !== (JI = function(II) {
        const JI = rx.armour;
        return null === JI ? null : Uint32Array.from(gu.b, (iI => {
          const pI = II(`${JI.material} ${iI}`);
          return void 0 === pI ? 0 : pI | JI.tier << 16
        }))
      }(Sm.e)) && void 0 !== JI ? JI : (0, px.m)(II, Sm.e)
    }
    const kx = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      ex = kx || "beside" === rg.c.inventory_character_v1;
    const Px = (0, rI.memo)((function(II) {
      var JI;
      let {
        show: iI,
        onOpen: pI,
        onClose: mI,
        variation: gI
      } = II;
      (0, tJ.j)(), (0, tJ.h)(iI);
      const MI = (0, rI.useRef)(null),
        xI = (0, rI.useRef)(null),
        kI = function(II) {
          const [JI, iI] = (0, rI.useState)(!0), [pI, mI] = (0, rI.useState)(!1), EI = (0, rI.useRef)(null), gI = (0, rI.useRef)(null), wI = (0, ZI.m)("_shield"), MI = (0, rI.useRef)(null), uI = (0, ZI.m)("_health"), xI = (0, rI.useRef)(null);

          function kI(II) {
            const JI = Date.now() + II;
            JI < gI.current || (iI(!1), clearTimeout(EI.current), gI.current = JI, EI.current = setTimeout((() => {
              iI(!0)
            }), II))
          }
          return (0, rI.useEffect)((() => {
            kI(JM);
            const II = Bw.b.subscribe("requestingPlayVideoAd", (() => {
              kI(JM)
            }));
            return () => {
              clearTimeout(EI.current), Bw.b.unsubscribe(II)
            }
          }), []), (0, rI.useEffect)((() => {
            (MI.current > wI || xI.current > uI) && kI(6e4), MI.current = wI, xI.current = uI
          }), [wI, uI]), (0, rI.useEffect)((() => {
            let JI = null;
            return II ? JI = setTimeout((() => {
              mI(!0)
            }), 250) : mI(!1), () => {
              clearTimeout(JI)
            }
          }), [II]), JI && pI
        }(iI);
      (0, wI.h)(Qw.d, null);
      const eI = (0, Qw.j)(),
        DI = eI.some((II => II.panel)),
        {
          userContext: XI
        } = (0, HI.b)(),
        qI = (0, UI.l)("inventory", (II => {
          const JI = II.chest;
          return null !== JI && (Ju(JI.numSlots) || mu(JI, XI.whamm))
        })),
        KI = zu(iI),
        yI = (0, vw.c)(iI && KI),
        cI = zu(iI);
      (0, rI.useEffect)((() => {
        iI && (kx || (0, rg.k)("inventory_character_v1"), (0, bJ.e)())
      }), [iI]);
      const [nI, CI] = (0, rI.useState)([]), FI = (0, rI.useCallback)((II => {
        CI((JI => JI.filter((JI => JI.id !== II))))
      }), []), NI = (0, rI.useRef)(null), AI = (0, rI.useRef)(0), VI = (0, rI.useCallback)((() => {
        NI.current && (AI.current = NI.current.scrollTop), mI()
      }), [mI]), bI = (0, OI.n)(), WI = (0, ZI.m)("inventoryItemsMoveable") && !bI, GI = (0, ZI.m)("canCraft"), {
        clientEscMenuOptions: jI
      } = (0, hI.o)(["clientEscMenuOptions"]), oI = (0, rI.useRef)(null);
      oI.current || (oI.current = new au(PI.gameBridge.latest("inventory").player));
      const fI = oI.current,
        {
          draggedDomRef: sI,
          draggedInfoRef: tI,
          specialItemRef: SI,
          hoverInfoDomRef: TI,
          longHoldSplitInfoRef: dI,
          currHoveredIdx: aI,
          currHoveredDisplayInfo: RI,
          displayDraggedItemName: QI,
          forceRerenderIfVisible: zI,
          removeDraggedInfoRef: BI,
          checkDraggedItemConsistencyWithInven: IJ,
          refreshDraggedAttributes: JJ,
          swapSlots: iJ,
          getPointerDownForIdx: pJ,
          getPointerUpForIdx: rJ,
          getSetHovering: mJ,
          setCurrHoveredDisplayInfo: EJ,
          moveFollowerTo: gJ
        } = du({
          show: iI,
          close: VI,
          canCraft: GI,
          variation: gI,
          inventoryItemsMoveable: WI,
          setCraftFlyAnims: CI
        });
      (0, rI.useEffect)((() => {
        const II = !iI && null !== PI.gameBridge.latest("inventory").chest;
        if (II && PI.gameBridge.send("closeChest", null), iI || (fI.clearMarks(), mJ(null)(!1)), II) {
          zw.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [iI]), (0, UI.e)("chestToggled", (II => {
        if (II ? pI() : iI && VI(), II) {
          zw.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const MJ = (0, LI.n)(),
        xJ = (0, rI.useRef)(!1);
      (0, UI.e)("inventory", (II => {
        let {
          player: JI
        } = II;
        const pI = (0, OI.d)();
        var rI, mI, EI;
        (pI && !xJ.current && fI.clearMarks(), fI.update(JI, !iI && MJ.shown && !pI && !xJ.current), xJ.current = pI, SI.current) && (SI.current = (mI = SI.current, EI = null !== (rI = JI[SI.current.idx]) && void 0 !== rI ? rI : null, Cu(mI, EI) ? (mI.attributes = EI.attributes, null !== EI.amount && mI.amount > EI.amount && (mI.amount = EI.amount), mI) : null));
        JJ(), null !== aI && mJ(aI)(!0), zI()
      })), (0, rI.useEffect)((() => (PI.gameBridge.send("setInventoryOpen", iI), () => {
        PI.gameBridge.send("setInventoryOpen", !1)
      })), [iI]);
      const kJ = (II, JI) => {
        if (bI) return;
        if (II === lI) return void(II => {
          const JI = SI.current;
          if (!JI || null === (0, vI.i)(PI.gameBridge.latest("inventory"), JI.idx)) return;
          const iI = II ? Math.max(JI.amount, 1) : 1,
            pI = JI.amount - iI;
          if (!PI.gameBridge.send("removeInventoryItem", {
              slot: JI.idx,
              amount: iI,
              drop: !0
            })) return;
          const rI = SI.current;
          rI && (rI.amount = Math.min(rI.amount, pI), rI.amount <= 0 && (SI.current = null)), zI()
        })(JI);
        const iI = null === II ? null : (0, vI.i)(PI.gameBridge.latest("inventory"), II);
        if (null !== iI) {
          var pI, rI, mI;
          const EI = JI && null !== (pI = iI.amount) && void 0 !== pI ? pI : 1;
          PI.gameBridge.send("removeInventoryItem", {
            slot: II,
            amount: EI,
            drop: !0
          }), II === (null === (rI = tI.current) || void 0 === rI ? void 0 : rI.idx) && (tI.current.amount -= EI, tI.current.amount <= 0 && BI(), zI()), II === (null === (mI = SI.current) || void 0 === mI ? void 0 : mI.idx) && (SI.current = null, zI())
        }
      };
      (0, UI.e)("inventoryDropRequested", (II => {
        iI && aI !== lI && kJ(aI, II)
      }));
      const eJ = (II, JI) => {
        if (!WI) return;
        let iI = JI;
        if (JI === lI) {
          if (!SI.current) return;
          iI = SI.current.idx
        }
        const pI = iJ(II, iI);
        if (pI && tI.current && (tI.current.idx === iI ? tI.current.idx = II : tI.current.idx === II && (tI.current.idx = iI)), pI && JI === lI) {
          const II = (0, vI.i)(PI.gameBridge.latest("inventory"), iI);
          SI.current = II ? {
            idx: iI,
            name: II.name,
            attributes: II.attributes,
            amount: (0, vI.b)(II)
          } : null
        }
        zI()
      };
      (0, UI.e)("numberKeyPressed", (II => {
        null !== aI && iI && eJ(II - 1, aI)
      })), (0, rI.useEffect)((() => {
        iI || (SI.current = null, BI(), EJ(null))
      }), [iI, BI, EJ, SI]), (0, rI.useEffect)((() => {
        bI && (SI.current = null, BI())
      }), [bI, BI, SI]);
      const PJ = SI.current;
      (0, rI.useEffect)((() => {
        aI === lI && mJ(lI)(!0)
      }), [PJ, aI, mJ]);
      const DJ = () => {
        IJ(), JJ(), zI()
      };
      (0, UI.e)("chestRefreshed", DJ), (0, UI.e)("inventorySynced", DJ);
      const [LJ, XJ] = (0, rI.useState)(new Map), HJ = null !== (JI = LJ.get(gI)) && void 0 !== JI ? JI : null, qJ = (II, JI) => {
        XJ((iI => {
          const pI = iI.get(II);
          return pI && pI.name === JI.name && pI.aE === JI.aE ? iI : new Map(iI).set(II, JI)
        }))
      };
      (0, wI.d)("craftingRecipesEdited", (() => {
        zI()
      })), (0, wI.d)(CM.c, (II => {
        let {
          variation: JI,
          itemName: iI
        } = II;
        qJ(JI, {
          name: iI,
          aE: 0
        })
      }));
      const [hJ, ZJ] = (0, rI.useState)(null), [KJ, yJ] = (0, rI.useState)(null);
      (0, UI.e)("enchantingTableOpened", (II => {
        let {
          position: JI,
          blockName: iI
        } = II;
        ZJ(JI), yJ(iI)
      }));
      const [cJ, nJ] = (0, rI.useState)(""), [CJ, FJ] = (0, rI.useState)(null);
      (0, rI.useEffect)((() => {
        iI && NI.current && (NI.current.scrollTop = AI.current)
      }), [iI]);
      return vu({
        show: iI,
        itemsMoveable: WI,
        draggedInfoRef: tI,
        specialItemRef: SI
      }), Yu({
        show: iI,
        close: VI,
        draggedInfoRef: tI,
        specialItemRef: SI,
        getPointerDownForIdx: pJ,
        getPointerUpForIdx: rJ,
        getSetHovering: mJ,
        moveFollowerTo: gJ,
        removeDraggedInfoRef: BI,
        dropFromIdx: kJ,
        swapWithHotbar: eJ
      }), (0, rI.useEffect)((() => {
        fJ({
          draggedInfo: tI.current,
          specialItemInfo: SI.current,
          setHovered: mJ,
          pointerDown: pJ,
          pointerUp: rJ,
          variation: GI ? gI : void 0,
          craftFlyAnims: nI
        })
      })), (0, rI.useEffect)((() => sJ), []), (0, uI.jsxs)(Nr.d, {
        show: iI,
        style: {
          touchAction: iI ? "none" : void 0
        },
        children: [tI.current && (0, uI.jsx)(iM, {
          draggedInfo: tI.current,
          toAddRef: sI
        }), tI.current && QI && (0, uI.jsx)(pM, {
          className: "DraggedInvenItemName",
          displayInfo: Tu(tI.current),
          domRef: null
        }), !tI.current && RI && (0, uI.jsx)(pM, {
          displayInfo: RI,
          domRef: TI
        }), dI.current && tI.current && (0, uI.jsx)(rM, {
          info: dI.current,
          draggedInfo: tI.current
        }), nI.map((II => (0, uI.jsx)(uJ, {
          anim: II,
          onComplete: FI
        }, II.id))), (0, uI.jsx)(Kr.c, {
          show: iI,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: VI,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: pJ(-1),
          pointerUp: rJ(-1),
          doGameplayStartStopOnShow: !0
        }), KI && (0, uI.jsxs)("div", {
          ref: yI,
          className: "EntireInventoryWrapper",
          children: [(0, uI.jsx)("div", {
            ref: MI,
            className: "InventoryAdOuter",
            children: (0, vr.p)() && (0, uI.jsx)(nr.b, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: MI
              },
              verticalAlign: "start",
              showing: iI && kI,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, uI.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, uI.jsxs)("div", {
              className: EI()("Inventory", {
                WithGameButtons: eI.length > 0,
                WithPanelButtons: DI,
                WideChestOpen: qI
              }),
              children: [(0, uI.jsx)("div", {
                className: "InventoryFiller"
              }), (0, uI.jsx)(lw, {
                show: iI,
                buttons: eI
              }), (0, uI.jsxs)("div", {
                className: "InvenBody",
                children: [(0, uI.jsx)(Eu, {
                  variation: gI,
                  canCraft: GI,
                  show: iI,
                  creativeMounted: cI,
                  specialItemRef: SI,
                  draggedInfo: tI.current,
                  getSetHovering: mJ,
                  getPointerDownForIdx: pJ,
                  getPointerUpForIdx: rJ,
                  enchantingTablePosition: hJ,
                  enchantingTableBlockName: KJ,
                  selectedCraftable: HJ,
                  dispatchSelectedCraftable: II => {
                    qJ(gI, II)
                  },
                  creativeScrollDiv: NI,
                  creativeSearchVal: cJ,
                  setCreativeSearchVal: nJ,
                  creativeCategory: CJ,
                  setCreativeCategory: FJ,
                  onCraft: function(II, JI) {
                    let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (IJ(), (II || iI.length > 0) && CI((JI => {
                        const pI = [...JI],
                          rI = JI.filter((II => "ingredient" === II.kind)).length;
                        for (const II of iI.slice(0, Math.max(0, 24 - rI))) pI.push({
                          id: wJ(),
                          ...II,
                          to: II.to
                        });
                        return II && pI.push({
                          id: wJ(),
                          ...II,
                          to: (0, vI.f)(II.Du)
                        }), pI
                      })), null !== JI && WI) {
                      var pI;
                      const II = PI.gameBridge.latest("inventory");
                      (0, YI.Ib)(null === (pI = (0, vI.i)(II, JI)) || void 0 === pI ? void 0 : pI.name) ? pJ(JI)({
                        button: 0,
                        shiftKey: !0
                      }): iJ(JI, II.selectedSlot)
                    }
                  }
                }), (0, uI.jsx)(eu, {
                  draggedInfo: tI.current,
                  specialItemInfo: SI.current,
                  craftFlyAnims: nI,
                  getSetHovering: mJ,
                  getPointerDownForIdx: pJ,
                  getPointerUpForIdx: rJ,
                  variation: gI,
                  canCraft: GI,
                  isNewSlot: II => jI.showNewItemIndicator && fI.isNew(II)
                })]
              }), ex && (0, uI.jsx)(ux, {
                show: iI && !bI
              })]
            }), (0, uI.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, uI.jsx)("div", {
                ref: xI,
                className: "InventoryAd",
                children: (0, uI.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var Dx = iI(1991);
    const Lx = (0, rI.memo)((function(II) {
      let {
        show: JI,
        onOpen: iI,
        onClose: pI
      } = II;
      const mI = (0, rI.useRef)(0),
        EI = () => (0, Dx.j)() && !(0, Dx.m)() && mI.current <= 2;
      JI = EI() && JI;
      const gI = () => {
        mI.current++, pI()
      };
      (0, wI.d)("ctrlCrouchWithoutFullscreen", (() => {
        EI() && iI()
      })), (0, wI.d)("displaymodeFullscreenChange", (II => {
        JI && II && gI()
      }));
      const MI = "crazygames" === jr.siteUsed;
      return (0, uI.jsx)(Kr.c, {
        close: gI,
        escDoesExit: !0,
        show: JI,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, uI.jsxs)(cr.d, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, uI.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), MI && (0, uI.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, uI.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, uI.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!MI && (0, uI.jsx)(Cr.p, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, Dx.u)(), gI()
              },
              children: (0, uI.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, uI.jsx)(Cr.Q, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                gI()
              },
              children: (0, uI.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var Xx = iI(5658),
      Hx = iI(5670),
      qx = iI(5489),
      hx = iI(5608),
      Zx = iI(6660),
      Kx = iI(6662);

    function yx(II, JI) {
      return (0, hx.l)(!0, II, JI) ? () => {
        !async function(II) {
          await qx.c.refresh();
          const {
            data: JI,
            failed: iI
          } = qx.c.getState();
          if (null === JI || iI) return;
          const pI = qx.c.getExclusion(II);
          if ("blocked" === pI) return;
          const rI = null === pI;
          jp.NotificationProvider.showCustomPopup({
            body: JI => {
              const iI = iI => ({
                text: Zx.i[iI].text,
                onClick: () => {
                  JI(), (0, Kx.e)(iI, II, null)
                }
              });
              return (0, uI.jsx)(zE.f, {
                title: rI ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: II
                  }
                },
                secondary: rI ? iI("ignore") : void 0,
                confirm: iI("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: JI
                },
                destructive: !0
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(II)
      } : null
    }
    iI(5668);
    const cx = (0, rI.memo)((function(II) {
      let {
        show: JI,
        onOpen: iI,
        onClose: pI
      } = II;
      const [mI, EI] = (0, rI.useState)(""), [gI, MI] = (0, rI.useState)(""), [xI, kI] = (0, rI.useState)(null), [eI, DI] = (0, rI.useState)(null), LI = (0, UI.n)("hiddenPlayerNames"), XI = {
        kind: "worldCodeLine",
        onSubmit: (II, JI) => {
          pI(), PI.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: eI,
            policy: II,
            details: JI
          })
        }
      }, HI = {
        kind: "player",
        shownPlayerName: (0, Rg.d)(mI, LI),
        onSubmit: (II, JI) => {
          pI(), (0, Hx.d)({
            playerId: gI,
            playerName: mI,
            chatMsgId: eI,
            policyId: II,
            details: JI,
            onAccepted: yx(mI, LI)
          })
        }
      };
      return (0, wI.d)("OpenReportMenu", (II => {
        let {
          playerEId: JI,
          playerName: pI,
          ME: rI,
          serverChatMsgId: mI
        } = II;
        MI(JI), EI(pI), kI(rI), DI(mI), iI()
      })), (0, uI.jsx)(Kr.c, {
        show: JI,
        close: pI,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, uI.jsx)(cr.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: JI && (0, uI.jsx)(Xx.d, {
            reported: null === gI ? XI : HI,
            chatMessage: xI,
            inGame: !0,
            onCancel: pI
          })
        })
      })
    }));
    var nx = iI(42023),
      Cx = iI(5663);
    const Fx = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      Nx = (0, rI.memo)((function(II) {
        var JI, iI;
        let {
          show: pI,
          onOpen: mI,
          onClose: EI
        } = II;
        const {
          t: gI
        } = (0, yI.D)(), [MI, xI] = (0, rI.useState)(null), [kI, eI] = (0, rI.useState)(0);
        (0, wI.d)("OpenDiscordReportBox", (II => {
          PI.gameBridge.send("requestDiscordReportKey", II), xI(null), eI(0), mI()
        })), (0, wI.d)("setDiscordReportKey", xI);
        const DI = pI && null === MI;
        (0, rI.useEffect)((() => {
          if (!DI) return;
          const II = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), xI({
              Vi: null,
              bi: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(II)
          }
        }), [DI]);
        const LI = null !== (JI = null === MI || void 0 === MI ? void 0 : MI.Vi) && void 0 !== JI ? JI : null,
          XI = null !== (iI = null === MI || void 0 === MI ? void 0 : MI.bi) && void 0 !== iI ? iI : null;
        return (0, uI.jsx)(Kr.c, {
          show: pI,
          close: EI,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, uI.jsx)(cr.d, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, uI.jsxs)(zE.f, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === XI ? "report:discordReportDescription" : void 0,
              confirm: null === XI ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(nx.b, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === XI ? "general:cancel" : "general:ok",
                onClick: EI
              },
              padStartsOn: "cancel",
              children: [null !== XI && (0, uI.jsx)(Cx.e, {
                children: gI(Fx[XI])
              }), null === XI && (0, uI.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, uI.jsx)(cr.d, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== LI && void 0 !== LI ? LI : gI("report:loadingReportKey")
                }), (0, uI.jsx)(Cr.g, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(LI).catch((II => {
                      console.error("Failed to copy report key:", II)
                    })), eI(Date.now())
                  },
                  disabled: Date.now() - kI < 1e3 || !LI,
                  children: Date.now() - kI < 1e3 ? gI("general:copied") : gI("general:copy")
                })]
              })]
            })
          })
        })
      })),
      Ax = {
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
      Vx = (0, rI.memo)((function(II) {
        let {
          show: JI,
          onOpen: iI,
          onClose: pI
        } = II;
        const [mI, EI] = (0, rI.useState)(null), gI = (0, rI.useRef)(0), MI = (0, rI.useRef)(null), {
          t: xI
        } = (0, yI.D)();
        (0, wI.d)("EditCustomLobbyBlock", (II => {
          let {
            pos: JI
          } = II;
          EI(JI), null !== JI && iI(), MI.current.scrollTo(0, gI.current)
        }));
        const kI = II => {
          PI.gameBridge.send("setCustomLobbyBlock", {
            pos: mI,
            blockName: II
          }), pI()
        };
        return (0, uI.jsx)(Kr.c, {
          className: "CustomLobbyBlockEditorOuter",
          close: pI,
          escDoesExit: !0,
          show: JI,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, uI.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: MI,
            onScroll: () => {
              gI.current = MI.current.scrollTop
            },
            children: (0, uI.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(Ax).map((II => {
                let [JI, iI] = II;
                return (0, uI.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, uI.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: xI(JI)
                  }), (0, uI.jsx)(cr.d, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(iI).map((II => {
                      let [JI, {
                        tooltip: iI,
                        blocks: pI
                      }] = II;
                      return (0, uI.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, uI.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [xI(JI), (0, uI.jsx)(oI.c, {
                            hoverInfo: xI(iI),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, uI.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: pI.map((II => (0, uI.jsx)(bx, {
                            blockName: II,
                            selectBlock: kI
                          }, II)))
                        })]
                      }, JI)
                    }))
                  })]
                }, JI)
              }))
            })
          })
        })
      })),
      bx = (0, rI.memo)((function(II) {
        var JI;
        let {
          blockName: iI,
          selectBlock: pI
        } = II;
        const rI = (0, Sm.e)(iI),
          mI = null !== (JI = void 0 === rI ? void 0 : (0, Tm.displayNameOf)(rI)) && void 0 !== JI ? JI : iI,
          EI = void 0 === rI ? void 0 : (0, Tm.descriptionOf)(rI);
        return (0, uI.jsx)(oI.g, {
          tooltipInner: (0, uI.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, uI.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, uI.jsx)(MI.c, {
                text: mI
              })
            }), EI && (0, uI.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, uI.jsx)(MI.c, {
                text: EI
              })
            })]
          }),
          children: (0, uI.jsx)(cr.d, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => pI(iI),
            children: (0, uI.jsx)(GI.e, {
              itemName: iI,
              amount: 1
            })
          })
        }, iI)
      }));
    var Wx = iI(4018);

    function Gx() {
      const II = (0, UI.n)("itemInfo");
      return (0, rI.useMemo)((() => function(II) {
        return {
          getDefaultItemStat(JI, iI) {
            var pI;
            const rI = II[JI];
            return "description" === iI ? null === rI || void 0 === rI ? void 0 : rI.description : null !== (pI = null === rI || void 0 === rI ? void 0 : rI.displayName) && void 0 !== pI ? pI : JI
          }
        }
      }(II)), [II])
    }
    const jx = (0, rI.memo)((function(II) {
        var JI, iI, pI, mI, gI, MI, xI, kI, eI, PI, DI, LI, XI, HI, qI, hI, ZI, KI, cI, nI, CI, FI, NI;
        let {
          togglePointerLock: AI,
          show: VI,
          onOpen: bI,
          onClose: WI
        } = II;
        const {
          t: jI
        } = (0, yI.D)(), sI = Gx(), tI = (0, rI.useRef)(null), TI = (0, rI.useRef)(Wx.d.MobHungerLevel.Hungry), dI = (0, rI.useRef)(null), aI = (0, SI.b)(), OI = (0, rI.useRef)(null), YI = (0, rI.useRef)(null), RI = tI.current;
        (0, rI.useEffect)((() => {
          if (!VI) return;
          const II = Ix.g.openPet(OI.current);
          return YI.current = II, () => {
            II.close(), YI.current = null
          }
        }), [VI]), (0, rI.useEffect)((() => {
          VI && RI && YI.current.show(function(II) {
            var JI;
            let {
              mobType: iI,
              mobSettings: pI
            } = II;
            return {
              mobType: iI,
              variation: null !== (JI = pI.variation) && void 0 !== JI ? JI : "default",
              metaInfo: pI.metaInfo,
              tamed: !(0, eJ.G)(pI.ownerDbId)
            }
          }(RI))
        }), [VI, RI]), (0, rI.useEffect)((() => {
          const II = () => {
            var II;
            const JI = Wx.d.getMobHungerLevel(null === (II = tI.current) || void 0 === II ? void 0 : II.mobSettings.petInfo.lastFedAt);
            if (JI !== TI.current && (TI.current = JI, aI()), dI.current) {
              var iI;
              const II = Date.now(),
                JI = Wx.d.getNextStateAt(null === (iI = tI.current) || void 0 === iI ? void 0 : iI.mobSettings.petInfo.lastFedAt);
              let pI = Math.floor((JI - II) / 1e3),
                rI = "";
              if (pI > 3600) {
                rI += Math.floor(pI / 60 / 60).toString().padStart(2, "0"), rI += ":", pI %= 3600
              }
              const mI = pI % 60;
              rI += Math.floor(pI / 60).toString().padStart(2, "0"), rI += ":", rI += mI.toString().padStart(2, "0"), dI.current.textContent = rI
            }
          };
          II();
          const JI = setInterval(II, 250);
          return () => {
            clearInterval(JI)
          }
        }), [RI, aI]), (0, wI.d)("showPetUi", (II => {
          let {
            mobType: JI,
            mobSettings: iI
          } = II;
          tI.current = {
            mobType: JI,
            mobSettings: iI
          }, VI || bI()
        }));
        const QI = null === (JI = tI.current) || void 0 === JI ? void 0 : JI.mobSettings.health,
          UI = null === (iI = tI.current) || void 0 === iI ? void 0 : iI.mobSettings.maxHealth,
          lI = Wx.d.getFriendshipLevelInfo(null !== (pI = null === (mI = tI.current) || void 0 === mI ? void 0 : mI.mobSettings.petInfo.friendshipPoints) && void 0 !== pI ? pI : 0);
        return (0, uI.jsx)(Kr.c, {
          className: "PetUIOuter",
          close: WI,
          escDoesExit: !0,
          show: VI,
          togglePointerLock: AI,
          forcePointerUnlock: VI,
          globallyUniqueKey: "PetUI",
          children: (0, uI.jsx)("div", {
            className: "PetUI",
            children: (0, uI.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, uI.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, uI.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (gI = null === (MI = tI.current) || void 0 === MI ? void 0 : MI.mobSettings.name) && void 0 !== gI ? gI : "Your Pet"
                }), (0, uI.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: OI
                })]
              }), (0, uI.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, eJ.G)(null === (xI = tI.current) || void 0 === xI ? void 0 : xI.mobSettings.petInfo.friendshipPoints) && (0, uI.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, uI.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: jI("mobAiPlugin:friendshipTitle")
                  }), (0, uI.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: Wx.d.getIconsFromFriendshipPoints(null !== (kI = tI.current.mobSettings.petInfo.friendshipPoints) && void 0 !== kI ? kI : 0).map(((II, JI) => (0, uI.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, uI.jsx)(GI.e, {
                        itemName: II,
                        amount: 1
                      })
                    }, JI)))
                  }), (0, uI.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, uI.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, uI.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${lI.totalPointsForNextLevel>0?Math.max(lI.pointsIntoCurrentLevel/lI.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, uI.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: Wx.d.getFriendshipBarText(lI)
                      })]
                    })
                  })]
                }), (0, uI.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, uI.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: jI("mobAiPlugin:hungerTitle")
                  }), (0, uI.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: Wx.d.hungerLevelIcons[TI.current].map(((II, JI) => (0, uI.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, uI.jsx)(GI.e, {
                        itemName: II,
                        amount: 1
                      })
                    }, JI)))
                  }), (0, uI.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [jI(Wx.d.hungerLevelTranslations[TI.current].translationKey), TI.current !== Wx.d.MobHungerLevel.Starving && !(0, eJ.G)(null === (eI = tI.current) || void 0 === eI ? void 0 : eI.mobSettings.petInfo.lastFedAt) && (0, uI.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [jI("mobAiPlugin:nextFeedIn", {
                        state: jI(Wx.d.hungerLevelTranslations[TI.current + 1].translationKey)
                      }), ":", " ", (0, uI.jsx)("span", {
                        ref: dI
                      })]
                    })]
                  })]
                }), (0, uI.jsx)(oI.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, uI.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: jI("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, uI.jsxs)("div", {
                    className: EI()("PetUIQuickStatsItem", {
                      Disabled: (0, eJ.G)(QI) || (0, eJ.G)(UI)
                    }),
                    children: [(0, uI.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, uI.jsx)(GI.e, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, uI.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, eJ.G)(QI) || (0, eJ.G)(UI) ? "" : (0, uI.jsxs)(uI.Fragment, {
                        children: [Math.ceil(QI), (0, uI.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(UI)]
                        })]
                      })
                    })]
                  })
                }), (0, uI.jsx)(oI.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, uI.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: jI("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, uI.jsxs)("div", {
                    className: EI()("PetUIQuickStatsItem", {
                      Disabled: (0, eJ.G)(null === (PI = tI.current) || void 0 === PI ? void 0 : PI.mobSettings.attackDamage) || tI.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, uI.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, uI.jsx)(GI.e, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, uI.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (DI = tI.current) || void 0 === DI ? void 0 : DI.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, uI.jsx)(oI.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, uI.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: jI("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, uI.jsxs)("div", {
                    className: EI()("PetUIQuickStatsItem", {
                      Disabled: (0, eJ.G)(null === (LI = tI.current) || void 0 === LI ? void 0 : LI.mobSettings.secondaryAttackDamage) || tI.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, uI.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, uI.jsx)(GI.e, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, uI.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (XI = tI.current) || void 0 === XI ? void 0 : XI.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, uI.jsx)(oI.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, uI.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: jI("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, uI.jsxs)("div", {
                    className: EI()("PetUIQuickStatsItem", {
                      Disabled: (0, eJ.G)(null === (HI = tI.current) || void 0 === HI ? void 0 : HI.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, uI.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, uI.jsx)(GI.e, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, uI.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (qI = null === (hI = tI.current) || void 0 === hI || null === (ZI = hI.mobSettings.baseRunningSpeed) || void 0 === ZI ? void 0 : ZI.toFixed(2)) && void 0 !== qI ? qI : ""
                    })]
                  })
                }), (0, uI.jsx)(oI.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, uI.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: jI("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, uI.jsxs)("div", {
                    className: EI()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (KI = tI.current) || void 0 === KI ? void 0 : KI.mobSettings.metaInfo)
                    }),
                    children: [(0, uI.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, uI.jsx)(GI.e, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, uI.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (cI = tI.current) || void 0 === cI ? void 0 : cI.mobSettings.metaInfo) ? (0, uI.jsx)(fI.d, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, eJ.G)(null === (nI = tI.current) || void 0 === nI ? void 0 : nI.mobSettings.tameInfo) && (0, uI.jsxs)(uI.Fragment, {
                  children: [(0, uI.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, uI.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, uI.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, uI.jsx)(fx, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: Wx.d.feedTextColours[Wx.d.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, uI.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, uI.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: tI.current.mobSettings.petInfo.superlikedFoodKnown ? (0, uI.jsx)(ox, {
                            food: tI.current.mobSettings.petInfo.superlikedFood
                          }) : (0, uI.jsx)(fx, {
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
                    }), (0, uI.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, uI.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, uI.jsx)(fx, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: Wx.d.feedTextColours[Wx.d.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, uI.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (CI = tI.current.mobSettings.tameInfo.likedFoods) || void 0 === CI ? void 0 : CI.filter((II => !tI.current.mobSettings.petInfo.superlikedFoodKnown || II !== tI.current.mobSettings.petInfo.superlikedFood)).map((II => (0, uI.jsx)(ox, {
                          food: II
                        }, II)))
                      })]
                    }), (0, uI.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, uI.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, uI.jsx)(fx, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: Wx.d.feedTextColours[Wx.d.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, uI.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (FI = tI.current.mobSettings.tameInfo.neutralFoods) || void 0 === FI ? void 0 : FI.map((II => (0, uI.jsx)(ox, {
                          food: II
                        }, II)))
                      })]
                    }), (0, uI.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, uI.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, uI.jsx)(fx, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: Wx.d.feedTextColours[Wx.d.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, uI.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (NI = tI.current.mobSettings.tameInfo.dislikedFoods) || void 0 === NI ? void 0 : NI.map((II => (0, uI.jsx)(ox, {
                          food: II
                        }, II)))
                      })]
                    })]
                  }), tI.current.mobSettings.tameInfo.levelUpBonuses && (0, uI.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: Wx.d.MAX_LEVEL + 1
                    }).map(((II, JI) => {
                      const iI = JI;
                      if (0 === iI) return null;
                      const pI = tI.current.mobSettings.tameInfo.levelUpBonuses[iI],
                        rI = Wx.d.getBonusDisplayInfo(sI, tI.current.mobSettings, tI.current.mobType, pI);
                      return (0, uI.jsxs)("div", {
                        className: EI()("PetUIFeedDropContainer", {
                          Selected: iI === Wx.d.getFriendshipLevelInfo(tI.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, uI.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: iI
                          }).map(((II, JI) => (0, uI.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, uI.jsx)(GI.e, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${iI}-${JI}`)))
                        }), (0, uI.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: rI && (0, uI.jsx)(fx, {
                            icon: rI.icon,
                            displayName: rI.displayName,
                            description: rI.description
                          })
                        })]
                      }, iI)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      ox = (0, rI.memo)((function(II) {
        let {
          food: JI,
          includeDescription: iI = !1
        } = II;
        const pI = Gx(),
          rI = pI.getDefaultItemStat(JI, "displayName"),
          mI = pI.getDefaultItemStat(JI, "description");
        return (0, uI.jsx)(fx, {
          icon: JI,
          displayName: rI,
          description: iI ? mI : null
        })
      })),
      fx = (0, rI.memo)((function(II) {
        let {
          icon: JI,
          displayName: iI,
          description: pI,
          tintColor: rI,
          className: mI = "PetUIFoodItem"
        } = II;
        return (0, uI.jsx)(oI.g, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, uI.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, uI.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, uI.jsx)(MI.c, {
                text: iI
              })
            }), pI && (0, uI.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, uI.jsx)(MI.c, {
                text: pI
              })
            })]
          }),
          children: (0, uI.jsx)("div", {
            className: mI,
            children: (0, uI.jsx)(GI.e, {
              itemName: JI,
              amount: 1,
              tintColor: rI
            })
          })
        })
      }));
    var sx = iI(42605);

    function tx(II) {
      return "inventory" === II
    }

    function Sx(II) {
      return () => {
        xJ.b.toggleDialog(II)
      }
    }

    function Tx() {
      xJ.b.closeDialog()
    }
    const dx = {
        cantCrouchIfNotFullscreen: Sx("cantCrouchIfNotFullscreen"),
        makeReport: Sx("makeReport"),
        makeDiscordReport: Sx("makeDiscordReport"),
        editBook: Sx("editBook"),
        editNameTag: Sx("editNameTag"),
        inventory: () => {
          if (!PI.gameBridge.latest("localPlayerAlive")) return void PI.gameBridge.send("closeChest", null);
          const II = xJ.b.topDialog();
          "inventory" === (null === II || void 0 === II ? void 0 : II.menu) && null === II.opt || xJ.b.toggleDialog("inventory")
        },
        writeOnBoard: Sx("writeOnBoard"),
        codeEditor: Sx("codeEditor"),
        lobbyCodeEditor: Sx("lobbyCodeEditor"),
        customLobbyBlockEditor: Sx("customLobbyBlockEditor"),
        ironChestPasskeyInput: Sx("ironChestPasskeyInput"),
        petUi: Sx("petUi")
      },
      ax = (0, rI.memo)((function() {
        var II, JI;
        const iI = (0, xJ.j)(),
          pI = null !== (II = null === iI || void 0 === iI ? void 0 : iI.menu) && void 0 !== II ? II : null,
          mI = null !== (JI = null === iI || void 0 === iI ? void 0 : iI.opt) && void 0 !== JI ? JI : null,
          EI = (0, UI.n)("fullInventory"),
          gI = (0, LI.n)();
        return (0, rI.useEffect)((() => gI.whenShown((() => xJ.b.registerDialogGate((II => ! function(II, JI) {
          return II && "ironChestPasskeyInput" === JI
        }(!PI.gameBridge.latest("localPlayerAlive"), II)))))), [gI]), (0, wI.d)("appManagerUpdated|menuStack", (II => {
          const JI = (0, kJ.A)(II);
          null !== JI && (0, ip.u)(ip.e, {
            keepsMovement: tx(JI.menu)
          })
        })), (0, rI.useEffect)((() => {
          null === pI && (0, ip.r)(ip.e)
        }), [pI]), (0, UI.e)("localPlayerAliveSet", (II => {
          II || function() {
            (0, FJ.l)();
            const II = xJ.b.topDialog();
            null !== II && NJ.has(II.menu) && xJ.b.closeDialog()
          }()
        })), (0, uI.jsxs)(uI.Fragment, {
          children: [(0, uI.jsx)(Xr.i, {
            show: "clientGame" === pI
          }), (0, uI.jsx)(Lx, {
            show: "cantCrouchIfNotFullscreen" === pI,
            onOpen: dx.cantCrouchIfNotFullscreen,
            onClose: Tx
          }), (0, uI.jsx)(cx, {
            show: "makeReport" === pI,
            onOpen: dx.makeReport,
            onClose: Tx
          }), (0, uI.jsx)(Nx, {
            show: "makeDiscordReport" === pI,
            onOpen: dx.makeDiscordReport,
            onClose: Tx
          }), (0, uI.jsx)(Rw, {
            show: "editBook" === pI,
            onOpen: dx.editBook,
            onClose: Tx
          }), (0, uI.jsx)(Tw, {
            show: "editNameTag" === pI,
            onOpen: dx.editNameTag,
            onClose: Tx
          }), EI && (0, uI.jsx)(Px, {
            show: "inventory" === pI,
            onOpen: dx.inventory,
            onClose: Tx,
            variation: "inventory" === pI ? mI : null
          }), (0, uI.jsx)(qw, {
            show: "inviteLink" === pI,
            onClose: Tx,
            option: "inviteLink" === pI ? mI : null
          }), (0, uI.jsx)(Gg, {
            show: "retentionFeatures" === pI,
            onClose: Tx
          }), (0, uI.jsx)(Sw, {
            show: "writeOnBoard" === pI,
            onOpen: dx.writeOnBoard,
            onClose: Tx
          }), !fE.b && (0, uI.jsx)(sx.CodeEditor, {
            show: "lobbyCodeEditor" === pI,
            onOpen: dx.lobbyCodeEditor,
            onClose: Tx,
            isLobbyCode: !0
          }), (0, uI.jsx)(sx.CodeEditor, {
            show: "codeEditor" === pI,
            onOpen: dx.codeEditor,
            onClose: Tx,
            isLobbyCode: !1
          }), (0, uI.jsx)(Vx, {
            show: "customLobbyBlockEditor" === pI,
            onOpen: dx.customLobbyBlockEditor,
            onClose: Tx
          }), (0, uI.jsx)(EM, {
            show: "ironChestPasskeyInput" === pI,
            onOpen: dx.ironChestPasskeyInput,
            onClose: Tx
          }), (0, uI.jsx)(jx, {
            togglePointerLock: !0,
            show: "petUi" === pI,
            onOpen: dx.petUi,
            onClose: Tx
          })]
        })
      }));
    var Ox = iI(38822),
      Yx = iI(5792);
    var Rx = iI(5974);

    function Qx(II, JI) {
      (0, rI.useLayoutEffect)((() => {
        let JI, iI;
        const pI = requestAnimationFrame((() => {
          iI = setTimeout((() => {
            iI = void 0;
            const pI = II();
            JI = "function" === typeof pI ? pI : void 0
          }), 0)
        }));
        return () => {
          var II;
          cancelAnimationFrame(pI), clearTimeout(iI), null === (II = JI) || void 0 === II || II()
        }
      }), JI)
    }
    const Ux = [5, 5, 5],
      lx = [7, 4, 4, 4];

    function vx(II) {
      return II.reduce(((II, JI) => II + JI), 0)
    }

    function zx(II, JI, iI, pI, rI) {
      const mI = II.getContext("2d");
      if (!mI) return null;
      const EI = JI.color,
        gI = `${JI.fontWeight} ${rI}px ${JI.fontFamily}`,
        wI = () => {
          II.width = iI, II.height = pI, mI.fillStyle = EI, mI.textAlign = "center", mI.textBaseline = "middle", mI.font = gI
        };
      return wI(), {
        ctx: mI,
        reset: wI
      }
    }
    const Bx = (0, rI.memo)((function(II) {
      let {
        show: JI,
        asText: iI
      } = II;
      const pI = (0, rI.useRef)(null),
        mI = (0, rI.useRef)(null),
        EI = (0, rI.useRef)(null),
        gI = (0, rI.useRef)(null),
        wI = (0, LI.n)();
      return (0, rI.useEffect)((() => wI.whenShown((() => {
        let II = 0,
          JI = 0,
          iI = performance.now(),
          pI = 0;
        const rI = (0, FE.P)((() => {
          var rI, mI, wI;
          II++, JI++;
          const MI = performance.now();
          if (MI - iI < 1e3) return;
          const uI = Math.round(II / (MI - iI) * 1e3);
          if (EI.current = uI, null === (rI = gI.current) || void 0 === rI || rI.call(gI, uI), II = 0, iI = MI, uI >= 55) return void(pI = 0);
          if (pI += 1, pI < 15) return;
          const xI = null !== (mI = KI.g.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== mI ? mI : 0,
            [kI, DI] = Vr.d.get("minChunkAddDist");
          if (function(II, JI) {
              const iI = PI.gameBridge.lookup("iK", null);
              return null !== iI && (iI.horizontal > II || iI.vertical > JI)
            }(kI, DI) && (null !== (wI = KI.g.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== wI ? wI : 0) + 432e5 < Date.now() && xI < 3) {
            KI.g.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            jp.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((II => {
              "notificationTornDown" !== II && (II ? (PI.gameBridge.send("setChunkAddDistance", {
                horizontal: kI,
                vertical: DI
              }), KI.g.setItem("chunkHorizAddDist", kI), KI.g.setItem("chunkVertAddDist", DI), eI.p.Mx("updatedChunkLoadDist"), KI.g.setItem("decreaseLoadDistPromptDeniedCount", 0)) : KI.g.setItem("decreaseLoadDistPromptDeniedCount", xI + 1))
            }))
          }
        }));
        let mI = performance.now();
        JI = 0;
        let wI = null,
          MI = !document.hidden,
          uI = !1;

        function xI() {
          const II = performance.now() - mI,
            iI = 1e3 * JI / II;
          MI && !uI && (null === wI && (wI = iI), Yx.d.setFps(iI, wI)), JI = 0, mI = performance.now()
        }
        let kI = setInterval(xI, Rx.e);

        function DI() {
          JI = 0, mI = performance.now(), clearInterval(kI), kI = setInterval(xI, Rx.e)
        }

        function LI() {
          const II = MI;
          MI = !document.hidden, !II && MI && DI()
        }
        document.addEventListener("visibilitychange", LI);
        const XI = (0, eI.r)(Ar.A, (II => {
          const JI = uI;
          uI = (0, Ar.H)(II), JI && !uI && DI()
        }));
        return () => {
          rI(), document.removeEventListener("visibilitychange", LI), XI(), clearInterval(kI)
        }
      }))), [wI]), Qx((() => {
        var II;
        if (iI) {
          const II = document.createTextNode("");
          mI.current.appendChild(II);
          const JI = function(II) {
            return JI => {
              const iI = JI.toString();
              II.data !== iI && (II.data = iI)
            }
          }(II);
          return gI.current = JI, null !== EI.current && JI(EI.current), () => {
            II.remove(), gI.current = null
          }
        }
        if (!JI || gI.current) return;
        const rI = pI.current,
          wI = window.getComputedStyle(rI.parentElement),
          MI = null !== (II = window.devicePixelRatio) && void 0 !== II ? II : 1,
          uI = parseFloat(wI.fontSize) * MI,
          xI = Math.round(3 * uI),
          kI = Math.round(uI),
          eI = zx(rI, wI, xI, kI, uI);
        if (!eI) return;
        const {
          ctx: PI,
          reset: DI
        } = eI, LI = II => {
          DI(), PI.fillText(II.toString(), rI.width / 2, rI.height / 2)
        };
        gI.current = LI, null !== EI.current && LI(EI.current)
      }), [JI, iI]), (0, uI.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: JI ? "flex" : "none"
        },
        children: [(0, uI.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), iI && (0, uI.jsx)("span", {
          className: "FpsText",
          ref: mI
        }), !iI && (0, uI.jsx)("canvas", {
          className: "FpsCanvas",
          ref: pI,
          width: 48,
          height: 16
        })]
      })
    }));

    function Ik(II) {
      return Math.sign(II) * Math.round(100 * Math.abs(II))
    }

    function Jk(II) {
      let {
        getCoordinates: JI,
        showChunkCoords: iI,
        columns: pI
      } = II;
      const mI = (0, rI.useRef)(null);
      return Qx((() => {
        var II;
        const rI = mI.current,
          EI = window.getComputedStyle(rI.parentElement),
          gI = null !== (II = window.devicePixelRatio) && void 0 !== II ? II : 1,
          wI = parseFloat(EI.fontSize) * gI,
          MI = Math.round(wI * vx(pI)),
          uI = Math.round(wI),
          xI = zx(rI, EI, MI, uI, wI);
        if (!xI) return;
        const {
          ctx: kI,
          reset: eI
        } = xI;
        let DI = !0,
          LI = 0,
          XI = 0,
          HI = 0,
          qI = 0,
          hI = 0,
          ZI = 0;
        const KI = () => {
          DI = !0
        };
        document.fonts.load(kI.font).then(KI, KI);
        const yI = () => {
          eI(), KI()
        };
        rI.addEventListener("contextrestored", yI);
        let cI = performance.now();
        const nI = (0, FE.U)((() => {
          var II, mI, EI, gI, MI, uI;
          const xI = performance.now();
          xI - cI >= 1e3 && (cI = xI, eI(), KI());
          const [yI, nI, CI] = JI(), FI = Ik(yI), NI = Ik(nI), AI = Ik(CI);
          let VI = null;
          if (iI) {
            const II = PI.gameBridge.lookup("localPos", null);
            VI = (0, eJ.V)(II[0], II[1], II[2])
          }
          const bI = null !== (II = null === (mI = VI) || void 0 === mI ? void 0 : mI[0]) && void 0 !== II ? II : 0,
            WI = null !== (EI = null === (gI = VI) || void 0 === gI ? void 0 : gI[1]) && void 0 !== EI ? EI : 0,
            GI = null !== (MI = null === (uI = VI) || void 0 === uI ? void 0 : uI[2]) && void 0 !== MI ? MI : 0;
          if (!DI && FI === LI && NI === XI && AI === HI && bI === qI && WI === hI && GI === ZI) return;
          DI = !1, LI = FI, XI = NI, HI = AI, qI = bI, hI = WI, ZI = GI;
          const jI = [(FI / 100).toFixed(2), (NI / 100).toFixed(2), (AI / 100).toFixed(2)];
          VI && jI.unshift(`${bI} ${WI} ${GI}`), kI.clearRect(0, 0, rI.width, rI.height);
          const oI = rI.height / 2;
          let fI = 0;
          for (let JI = 0; JI < jI.length; JI++) {
            const II = wI * pI[JI];
            kI.fillText(jI[JI], fI + II / 2, oI, II), fI += II
          }
        }));
        return () => {
          nI(), rI.removeEventListener("contextrestored", yI)
        }
      }), [JI, iI, pI]), (0, uI.jsx)("div", {
        className: "CoordinateUI",
        children: (0, uI.jsx)("canvas", {
          ref: mI,
          className: "CoordinateCanvas",
          width: 16 * vx(pI),
          height: 16
        })
      })
    }
    const ik = (0, rI.memo)((function() {
        const II = (0, rI.useCallback)((() => {
          const II = PI.gameBridge.lookup("localPos", null);
          return [II[0], II[1], II[2]]
        }), []);
        return (0, uI.jsx)(Jk, {
          getCoordinates: II,
          showChunkCoords: !1,
          columns: Ux
        })
      })),
      pk = (0, rI.memo)((function() {
        const II = (0, rI.useCallback)((() => {
          const II = PI.gameBridge.lookup("localPos", null),
            JI = mM.g.Fx;
          let iI = II[0] % JI,
            pI = II[1] % JI,
            rI = II[2] % JI;
          return iI < 0 && (iI += JI), pI < 0 && (pI += JI), rI < 0 && (rI += JI), [iI, pI, rI]
        }), []);
        return (0, uI.jsx)(Jk, {
          getCoordinates: II,
          showChunkCoords: !0,
          columns: lx
        })
      }));
    var rk = iI(2889),
      mk = iI(2014);
    const Ek = (0, rI.memo)((function() {
      const II = (0, ZI.e)("maxAuraLevel");
      return 0 === II ? null : (0, uI.jsx)(gk, {
        maxLevel: II
      })
    }));

    function gk(II) {
      let {
        maxLevel: JI
      } = II;
      const iI = (0, ZI.e)("auraPerLevel"),
        pI = (0, rI.useRef)(iI);
      pI.current = iI;
      const [mI, EI] = (0, rI.useState)((() => {
        var II;
        return null !== (II = PI.gameBridge.latest("aura")) && void 0 !== II ? II : void 0
      })), [gI, wI] = (0, rI.useState)((() => uM(mI, iI, JI))), [MI, xI] = (0, rI.useReducer)((II => II + 1), 0), kI = (0, rI.useRef)(null), eI = (0, rI.useRef)([]), DI = (0, rI.useRef)({
        width: 0,
        level: 0
      }), LI = (0, rI.useRef)(null), XI = (0, rI.useRef)(null), HI = (0, rI.useRef)(!1);

      function qI() {
        clearTimeout(XI.current), clearTimeout(LI.current), XI.current = null, LI.current = null, eI.current = [], DI.current = {
          width: 0,
          level: 0
        }, HI.current = !0, EI(void 0), wI(0)
      }

      function hI(II) {
        XI.current && clearTimeout(XI.current), XI.current = setTimeout((() => {
          const iI = HI.current ? void 0 : mI;
          HI.current = !1;
          const rI = pI.current,
            gI = MM(II, rI);
          if (null === gI) return XI.current = null, void EI(II);
          const wI = Math.floor(iI / rI),
            MI = uM(II, rI, JI);
          II > iI && zw.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), gI > wI ? (gI % 5 === 0 && zw.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), xI(), eI.current.push({
            width: 100,
            level: wI
          })) : gI < wI && eI.current.push({
            width: 0,
            level: wI
          }), II === iI && gI === wI || eI.current.push({
            width: MI,
            level: gI
          }), EI(II), yI()
        }), 50)
      }(0, rI.useEffect)((() => () => {
        cI(), clearTimeout(XI.current), XI.current = null
      }), []), (0, UI.e)("aura", (II => {
        null !== II ? hI(II) : qI()
      }));
      const KI = (0, rI.useRef)(hI);

      function yI() {
        if (null !== LI.current) return;
        if (0 === eI.current.length) return;
        const {
          width: II,
          level: JI
        } = eI.current.shift();
        let iI;
        if (JI !== DI.current.level && JI > DI.current.level !== II > DI.current.width) {
          const pI = JI > DI.current.level;
          iI = pI ? II : 100 - II, kI.current.style.transition = "none", kI.current.style.width = pI ? "0%" : "100%", kI.current.offsetWidth
        } else iI = Math.abs(II - DI.current.width);
        const pI = 100 * iI / 20;
        kI.current.style.transition = `width ${pI}ms linear`, wI(II), DI.current = {
          width: II,
          level: JI
        }, eI.current.length > 0 && (LI.current = setTimeout((() => {
          LI.current = null, yI()
        }), pI))
      }

      function cI() {
        clearTimeout(LI.current), LI.current = null, eI.current = []
      }
      KI.current = hI, (0, rI.useEffect)((() => (0, Gm.k)((() => {
        qI();
        const II = PI.gameBridge.latest("aura");
        null !== II && KI.current(II)
      }))), []);
      const nI = MM(mI, iI),
        CI = null !== nI;
      return (0, rI.useLayoutEffect)((() => {
        if (cI(), !CI) return;
        const II = uM(mI, iI, JI);
        DI.current = {
          width: II,
          level: nI
        }, wI(II)
      }), [CI]), (0, FI.h)(), CI ? (0, uI.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, uI.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, uI.jsx)(mk.c, {
            showSignal: MI,
            particleElement: (0, uI.jsx)("img", {
              src: (0, Gw.g)("glint"),
              alt: ""
            })
          }), (0, uI.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, Gw.g)("glint"),
            alt: "aura"
          }), (0, uI.jsx)("div", {
            className: "AuraBarLabelText",
            children: nI
          })]
        }), (0, uI.jsx)(cr.d, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, uI.jsx)("div", {
            ref: kI,
            className: "AuraBarBackground",
            style: {
              width: `${gI}%`
            }
          })
        })]
      }) : null
    }
    var wk = iI(5432);

    function Mk(II) {
      II.timed && (II.endedAnimation = II.timed.animation, II.timed = null)
    }
    const uk = (0, rI.memo)((function() {
      const II = (0, rI.useRef)(null),
        JI = (0, rI.useRef)(null),
        iI = (0, rI.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, wI.d)("middleScreenBarInitiate", (II => {
        var pI;
        let {
          duration: rI,
          Zp: mI,
          horizBarRemOffset: EI
        } = II;
        const gI = iI.current;
        Mk(gI);
        const wI = JI.current;
        if (!(rI >= 0) || !wI) return;
        null === (pI = gI.endedAnimation) || void 0 === pI || pI.cancel(), gI.endedAnimation = null;
        const MI = wI.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: rI,
          fill: "forwards"
        });
        gI.timed = {
          Zp: mI,
          horizBarRemOffset: EI,
          animation: MI
        }
      })), (0, wI.d)("middleScreenBarRemove", (() => {
        Mk(iI.current)
      })), (0, rI.useEffect)((() => {
        const pI = iI.current;
        let rI = Number.NaN,
          mI = Number.NaN,
          EI = Number.NaN;
        return (0, FE.N)((() => {
          var iI, gI, wI, MI;
          const uI = II.current,
            xI = JI.current;
          if (!uI || !xI) return;
          null !== (iI = pI.timed) && void 0 !== iI && iI.Zp && "finished" === pI.timed.animation.playState && Mk(pI), null === (gI = pI.endedAnimation) || void 0 === gI || gI.cancel(), pI.endedAnimation = null;
          let kI = pI.timed ? 1 : 0;
          if (!pI.timed) {
            const II = PI.gameBridge.lookup("momentumFrac", null);
            kI = II > 0 ? 1 : 0, II !== EI && (EI = II, xI.style.transform = `scaleX(${II})`)
          }
          const eI = null !== (wI = null === (MI = pI.timed) || void 0 === MI ? void 0 : MI.horizBarRemOffset) && void 0 !== wI ? wI : 0;
          eI === rI && kI === mI || (rI = eI, mI = kI, uI.style.transform = `translateX(calc(-50% + ${eI}rem)) scaleX(${kI})`)
        }))
      }), []), (0, uI.jsx)("div", {
        className: "MiddleScreenBar",
        ref: II,
        children: (0, uI.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: JI
        })
      })
    }));
    var xk = iI(7385),
      kk = iI(5767);

    function ek() {
      const {
        t: II
      } = (0, yI.D)(), JI = (0, wI.h)("serverUpdating", null), iI = (0, kk.c)(250, null !== JI);
      return null === JI || iI - JI > 3e4 ? null : (0, uI.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, uI.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: II("updateWaiting:updatingIn", {
            countdown: (0, xk.k)(JI - iI)
          })
        }), (0, uI.jsx)("div", {
          children: II("updateWaiting:bringYouBack")
        })]
      })
    }
    var Pk = iI(42740),
      Dk = iI(2668),
      Lk = iI(2648);
    const Xk = [{
        translationKey: "general:interact"
      }],
      Hk = (0, rI.memo)((function() {
        var II;
        const JI = (0, ZI.e)("crosshairText"),
          {
            interactPrompt: iI,
            blockText: pI,
            neededTool: mI
          } = (0, UI.n)("crosshairTarget"),
          {
            isTouchScreen: EI
          } = (0, hI.o)(["isTouchScreen"]),
          gI = (0, zI.D)(),
          xI = (0, Dk.d)("alt-fire");
        (0, rI.useEffect)((() => {
          PI.gameBridge.send("setCrosshairInteractPrompt", !EI || gI ? "key" : "touch")
        }), [EI, gI]);
        const [kI, eI] = (0, rI.useReducer)((II => II + 1), 0);
        (0, wI.d)("customBindingsChanged", eI);
        const DI = null !== iI && (gI && null !== xI || !EI && null !== (0, Ww.p)("alt-fire"));
        let LI = null;
        null !== pI ? LI = pI : null !== JI && "" !== JI ? LI = JI : null !== mI && (LI = [{
          icon: mI,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const XI = (0, rI.useRef)(null),
          HI = JSON.stringify(DI ? null !== (II = iI.label) && void 0 !== II ? II : Xk : LI);
        var qI;
        return (0, gr.f)(DI || !!LI, XI, HI), DI ? (0, uI.jsxs)("div", {
          ref: XI,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, uI.jsx)(Lk.d, {
            noaAction: "alt-fire"
          }), (0, uI.jsx)(MI.c, {
            text: null !== (qI = iI.label) && void 0 !== qI ? qI : Xk
          })]
        }) : LI ? (0, uI.jsx)("div", {
          ref: XI,
          className: "CrosshairText SmallTextBold",
          children: (0, uI.jsx)(MI.c, {
            text: LI
          })
        }) : null
      }));
    var qk = iI(5438);
    const hk = (0, rI.memo)((function() {
      var II;
      const {
        interactPrompt: JI
      } = (0, UI.n)("crosshairTarget"), {
        menuStack: iI
      } = (0, hI.o)(["menuStack"]), pI = (0, wI.h)("aimingOverlay", "none"), rI = (0, AJ.l)(), mI = (0, qk.c)();
      return null === JI || iI.length > 0 || "sniper" === pI || rI || mI ? null : (0, uI.jsx)(Zk, {
        label: null !== (II = JI.label) && void 0 !== II ? II : Xk
      })
    }));

    function Zk(II) {
      let {
        label: JI
      } = II;
      const iI = (0, Zp.p)(ti.d.Interact, !1);
      return (0, rI.useEffect)((() => (eI.p.Mx(qJ.t), () => {
        eI.p.Mx(qJ.t)
      })), []), (0, uI.jsx)("div", {
        ref: iI,
        className: "TouchInteractHit",
        children: (0, uI.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, uI.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, uI.jsx)(fI.d, {
              name: "hand-back-point-up"
            })
          }), (0, uI.jsx)(MI.c, {
            text: JI
          })]
        })
      })
    }
    var Kk = iI(38835),
      yk = iI(2428),
      ck = iI(38844);
    const nk = "ScreenshotMode";
    let Ck = [];
    const Fk = new Set;

    function Nk(II) {
      Ck = II;
      for (const JI of Fk) JI(II)
    }
    const Ak = (0, rI.memo)((function() {
      const {
        screenshotMode: II,
        isTouchScreen: JI,
        menuStack: iI
      } = (0, hI.o)(["screenshotMode", "isTouchScreen", "menuStack"]), pI = iI.length > 0, mI = (0, UI.n)("localPlayerAlive");
      return (0, rI.useEffect)((() => {
        !II || !pI && JI && mI || (0, Kk.e)()
      }), [II, pI, JI, mI]), (0, rI.useEffect)((() => Kk.e), []), (0, rI.useEffect)((() => {
        if (II) return document.documentElement.classList.add(nk), (0, Si.i)(fi.t.ScreenshotMode, fi.t.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(nk), (0, Si.i)(fi.t.ScreenshotMode, 0, "screenshotMode")
        }
      }), [II]), II ? (0, pg.createPortal)((0, uI.jsx)(Vk, {}), document.body) : null
    }));

    function Vk() {
      const {
        t: II
      } = (0, yI.D)(), [JI, iI] = (0, rI.useState)(!1), [pI, mI] = (0, rI.useState)(0), [EI, gI] = (0, rI.useState)(null), wI = function() {
        const [II, JI] = (0, rI.useState)(Ck);
        return (0, rI.useEffect)((() => (Fk.add(JI), JI(Ck), () => {
          Fk.delete(JI)
        })), []), II
      }(), MI = (0, rI.useRef)(), xI = (0, rI.useRef)(!1);
      (0, rI.useEffect)((() => () => {
        clearTimeout(MI.current)
      }), []);
      const kI = II => {
          clearTimeout(MI.current), gI(II), II && (MI.current = setTimeout((() => {
            gI(null)
          }), 2e3))
        },
        eI = (JI, iI) => {
          switch (JI) {
            case "saved":
              kI(II("screenshotMode:saved"));
              break;
            case "denied":
              kI(II("screenshotMode:denied"));
              break;
            case "needsTap":
              Ck.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), kI(II("screenshotMode:saveWaitingFirst"))) : Nk([...Ck, iI])
          }
        },
        PI = JI => {
          console.error("Screenshot mode: the photo wasn't saved", JI), kI(II(JI instanceof Kk.c ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, uI.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, uI.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, uI.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), pI > 0 && (0, uI.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, pI), (0, uI.jsx)(cr.d, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": II("screenshotMode:back"),
          onClick: Kk.e,
          children: (0, uI.jsx)(fI.d, {
            name: "arrow-left"
          })
        }), (0, uI.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": II("screenshotMode:takePhoto"),
          "aria-busy": JI,
          onClick: () => {
            (async () => {
              if (!JI) {
                iI(!0), kI(null);
                try {
                  const II = await (0, Kk.f)();
                  mI((II => II + 1)), eI(await (0, ck.c)(II), II)
                } catch (II) {
                  PI(II)
                } finally {
                  iI(!1)
                }
              }
            })()
          },
          children: (0, uI.jsx)(fI.d, {
            name: "camera-alt"
          })
        }), null !== EI ? (0, uI.jsx)(cr.d, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: EI
        }) : wI.length > 0 && (0, uI.jsxs)(cr.d, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (xI.current) return;
            xI.current = !0;
            const [II] = Ck;
            Nk(Ck.slice(1));
            const JI = JI => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", JI), (0, yk.e)(II, II.name), eI("saved", II)
            };
            (0, ck.g)(II).then((iI => {
              "needsTap" === iI ? JI(iI) : eI(iI, II)
            }), JI).catch(PI).finally((() => {
              xI.current = !1
            }))
          },
          children: [(0, uI.jsx)(fI.d, {
            name: "image"
          }), II("screenshotMode:savePhoto"), wI.length > 1 && ` (${wI.length})`]
        })]
      })
    }
    var bk = iI(7822),
      Wk = iI(7900);
    const Gk = (0, rI.forwardRef)((function(II, JI) {
        let {
          text: iI,
          className: pI,
          children: rI
        } = II;
        return iI.hasText ? (0, uI.jsx)("div", {
          ref: JI,
          className: EI()("HudTextPanel", pI, {
            NoBackground: !iI.showBackground
          }),
          children: null !== rI && void 0 !== rI ? rI : (0, uI.jsx)(MI.c, {
            text: iI.content
          })
        }) : null
      })),
      jk = (0, rI.memo)((function() {
        const II = (0, ZI.o)("middleTextTop"),
          [JI, iI] = (0, rI.useState)(null),
          pI = (0, dm.B)(JI);
        return II.hasText ? (0, uI.jsx)("div", {
          className: EI()("MiddleTextTopContainer", {
            MiddleTextTopBelow: pI
          }),
          children: (0, uI.jsx)(Gk, {
            ref: iI,
            className: "MiddleTextTop",
            text: II
          })
        }) : null
      })),
      fk = (0, rI.memo)((function() {
        const II = (0, ZI.b)();
        return (0, uI.jsx)(uI.Fragment, {
          children: II.map(((II, JI) => (0, uI.jsx)(Gk, {
            className: "HeaderChip",
            text: II
          }, JI)))
        })
      }));
    var sk = iI(792),
      tk = iI(7155);
    const Sk = (0, rI.memo)((function() {
      const {
        t: II
      } = (0, yI.D)(), [JI, iI] = (0, rI.useState)(!1), pI = (0, rI.useRef)(!1), mI = function(II) {
        let {
          gameNameWithVariation: JI,
          lobbyName: iI
        } = II;
        if ((0, sk.k)(JI)) return "customGame";
        if ((0, pw.s)(iI)) return "lobby";
        return null
      }((0, UI.n)("connectedGame"));
      if (!mI || JI) return null;
      const EI = tk.e[mI];
      return (0, uI.jsx)(oI.g, {
        tooltipInner: (0, uI.jsx)("div", {
          children: II(EI.reportButtonTooltip)
        }),
        children: (0, uI.jsx)("div", {
          children: (0, uI.jsx)(Cr.T, {
            onClick: () => {
              pI.current || (pI.current = !0, (0, tk.h)(EI).then((II => {
                null !== II && void 0 !== II && II.selectedPolicyId && (PI.gameBridge.send("reportLobbyOrGame", {
                  target: mI,
                  policy: II.selectedPolicyId,
                  details: II.SE
                }), iI(!0))
              })).finally((() => {
                pI.current = !1
              })))
            }
          })
        })
      })
    }));
    var Tk = iI(12358),
      dk = iI(42757),
      ak = iI(39440),
      Ok = iI(42760),
      Yk = iI(38988),
      Rk = iI(4034),
      Qk = iI(3492),
      Uk = iI(3527),
      lk = iI.n(Uk);
    const vk = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      zk = "EV_boolean",
      Bk = "EV_double",
      Ie = "EV_string",
      Je = "EV_doubleArr",
      ie = "EV_armour",
      pe = "EV_other",
      re = "EV_cosmetics",
      me = "OEV_boolean",
      Ee = "OEV_int",
      ge = "OEV_double",
      we = "OEV_string",
      Me = "OEV_stringArr",
      ue = "OEV_meshScaling",
      xe = "IV_int",
      ke = "IV_string",
      ee = "IV_doubleArr",
      Pe = "IV_double",
      De = "HV_int",
      Le = "HV_slots",
      Xe = "EnvV_string",
      He = "EnvV_double",
      qe = "EnvV_doubleArr",
      he = "EnvV_boolean",
      Ze = {
        type: Ie,
        name: Ie,
        position: Je,
        rotation: Je,
        scale: Bk,
        speed: Bk,
        jumping: zk,
        crouching: zk,
        cameraPitch: Bk,
        armSwinging: zk,
        heldItemName: Ie,
        heldItemEnchantmentTier: Ie,
        pose: Ie,
        followingEId: Ie,
        ridingVehicleEId: Ie,
        leaderboardTop: Ie,
        meshKind: Ie,
        meshOpts: Ie,
        followingOffset: Je,
        shouldMatchFollowingEntityRotation: zk,
        meshOffset: Je,
        baseRenderHeading: Bk,
        armour: ie,
        qk: pe,
        playerCustomisations: re,
        variation: Ie,
        metaInfo: Ie,
        soundName: Ie,
        volume: Bk,
        refDistance: Bk,
        maxHearDist: Bk,
        rate: Bk,
        aiState: Ie,
        meshAttachments: Ie,
        meshParticleSystems: Ie
      },
      Ke = {
        opacity: ge,
        zIndex: Ee,
        overlayColour: we,
        canSee: me,
        meshScaling: ue,
        nameTagInfo: we,
        multilineTextBox: we,
        hasPriorityNametag: me,
        ranks: Me,
        nameColour: we,
        _isAlive: me,
        _invisibleEffect: me,
        _invincible: me,
        killfeedColour: we,
        hideNameSeed: Ee,
        _glowingEffect: me,
        lockHeadToBody: me
      },
      ye = {
        itemName: ke,
        amount: xe,
        position: ee,
        size: Pe,
        attributes: ke
      },
      ce = {
        skyBox: Xe,
        fogColourOverride: Xe,
        fogChunkDistanceOverride: He,
        cameraTint: qe,
        fogOnSkybox: he,
        fogBlockDistanceOverride: He
      },
      ne = {
        type: "array",
        items: "double"
      },
      Ce = {
        type: "array",
        items: "int"
      },
      Fe = {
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
      Ne = {
        type: "map",
        values: ne
      };

    function Ae(II, JI) {
      return {
        type: "record",
        name: II,
        fields: [{
          name: "x",
          type: JI
        }]
      }
    }
    const Ve = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ae(me, "boolean"), Ae(Ee, "int"), Ae(ge, "double"), Ae(we, "string"), Ae(Me, {
              type: "array",
              items: "string"
            }), Ae(ue, Ne)]
          }]
        }
      },
      be = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ae(zk, "boolean"), Ae(Bk, "double"), Ae(Ie, "string"), Ae(Je, ne), Ae(ie, Fe), Ae(pe, Ve), Ae(re, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      We = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ae(xe, "int"), Ae(ke, "string"), Ae(Pe, "double"), Ae(ee, ne)]
          }]
        }
      },
      Ge = {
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
      je = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", Ae(De, "int"), Ae(Le, Ge)]
        }]
      },
      oe = {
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
      fe = {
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
      se = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ae(Xe, "string"), Ae(He, "double"), Ae(qe, ne), Ae(he, "boolean")]
          }]
        }
      },
      te = [{
        name: "hk",
        type: "record",
        fields: [{
          name: "pos",
          type: Ce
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
          type: Ce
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
      Se = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "Op",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "Qp",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "Up",
              type: ["null", "string", ne],
              default: null
            }, {
              name: "lp",
              type: ["null", "double"],
              default: null
            }, {
              name: "vp",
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
          name: "xi",
          type: "string"
        }, {
          name: "ki",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "ei",
          type: "double"
        }, {
          name: "Pi",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "dp",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: ne
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "Gi",
          type: "string"
        }, {
          name: "lI",
          type: ["null", "double"],
          default: null
        }, {
          name: "vI",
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
          name: "pI",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "rI",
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
      Te = [{
        name: "position",
        type: ne
      }, {
        name: "direction",
        type: ne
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

    function de() {
      const II = [{
        name: "entities",
        type: {
          type: "map",
          values: be
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: We
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Te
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
              items: je
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", oe],
        default: null
      }];
      return II.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "Gi",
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
      }), II.push({
        name: "uiElements",
        type: fe
      }, {
        name: "environment",
        type: se
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: te
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: Se
        }
      }), II
    }
    const ae = {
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
                name: "Tx",
                type: "int"
              }, {
                name: "position",
                type: ne
              }, {
                name: "direction",
                type: ne
              }, {
                name: "easing",
                type: ne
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
    let Oe;

    function Ye(II) {
      if (9 === II) return Oe ??= (JI = [{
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
            name: "Zk",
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
              type: Ce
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
            fields: de()
          }
        }
      }, ae], lk().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: JI
      }, {
        Zx: Object.create(null)
      })), Oe;
      var JI
    }
    var Re = iI(5904);
    let Qe, Ue, le, ve;
    const ze = 12;
    var Be, IP;
    const JP = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", void 0, !1, !0, 91, 8191, 88, 13, 14, 3, 16, 87, 4, 89, 15, 84, 2, 10, 5, 11, 9];

    function iP(II) {
      return typeof mD !== JP[5] && mD ? (new mD).decode(new ED(II)) : typeof gD !== JP[5] && gD ? gD.from(II).toString("utf-8") : uD(II)
    }

    function pP() {}

    function rP() {
      rP = function() {}
    }
    var mP, EP;
    rP(Be = {}, IP = ["C7B,k>[>qfVfNvh5?Q;Xelp~&HX5@q}_7@;O)>CDy[eCs1B^b[U:nB07?%qyo", "V&,#bguh#f|0oPu", "8xG&uCIae[_&hCGiUmmxY]u?~M![;bJWh$t#RgDj,c6ro", 'Qij;7{]D~"!|0gWhzx~bMCaQ.ROt|1&', "xvFOK1e>t$v{/GP9^G*0}I^4*$t;~ER,", "e3zF#>B(5V!", "lpN,B3H&?c#{$rXW0pZ&5l`N$n|ugaDp<5S>=m#~@]dYfq5DO6LXGR^o", "QG};64${&", 'y@U#u]$%!{=vAU?_1Az,j;m%UQ*Lc{Ip:R:>?F~_J"~v%O', "0Rg><8[T`?@chqi%S[Hu/$x7e[kg{?]!,N3;&aLTGj", "DNbV;a@QB{mXo", 'kr#|68pI[uWA4U@svxw0?BSC9pj5"hCW3mc3eZT&#cxXo', "DWi&Xxf?zH|y,UJCR*", '!}h0ibGL;c@Fa4UJD}WJeZY?Z"(?3$&', "i}oVPcG%OVI(:GxJC}g>N8Oh].9y99J#h$z,kE2=`?h{{b=iV*", "iNtXf+tj4u|?It$I9ur#>tx0nc{>BEZNHVzDg;.QFR7", "^NoVl8.QCu1", '[jd&mBF&"j1:1yzWl*', "k,m#_aaNGjB", "q=E(ZAPi!p}B{h49QGI#sQ*wxHw({?^ss#r", "T@I|^T2T3_`;zs^zZGY:?", "=i89*yboA],J/$oN{pSF*2dT&", '6b57=1z0="r&M6h5"ma;Et.^Xf+;.+o!,;Z&', "L%Hu!lQ^;/ppzt,w4Ju9h", "p%(>_Q9_W_xIdI*NrU1(w1j!8V@pkCr%xwtMqB=LT6;=T6S9/u*Vk@(o", "sia;|8S{7Q[apW/N55T&^AhIBH|y1h|_NQZ9WcJIw[a$M9{^],8X|$xo", "U}>#`+wHLj[ay9E!", "LbtOkx<7pjwc!cP5", "*.@J,lmj%$GJRcnsy7/&?8sLNH#!c{!5nU1BB5|C([/f#U", "+r2U=WZ^b.RXTI?", "GW#Jr]pocMxb{h^%#mh9Cc{%4Q@|_sp9TnF3v;[L", '4Au7?Fbo#%Y::4HD>Q"7#c__bjDB]b69&o', "s/[|`c%LJ%ThIEWJPgtXyB*", 'oINu"=kN7jn079FE9}O8G7a#_QvW,92,?jms+]jC9pi<:U1w"5RbKm3I$v', "mpq&si*", 'HVN,]G#3a?kHpq*NHAP#t@8H="Ag[~uh1past]>;f?QF*', ":mO8$gl!IH]fH6MJiG]bSaDHZ69]4U,IyR&B)@a7i{4S5O/NB5|9{{PTrQBbo", "8@hDTQ6^Ij.Uo", "%.Vb,lqHO?7F/$eC^/MlQy|=o$4nV?IDAW`J6FV=Cu{fVh.#i7cXT4__J.h", "~]EUQzl%k]#/:!piS/PsVto)+Q<=f$cw9$9;7RzI1%8,w1Ih", "YVSAn85jQvh[T~pz{s1;a5Bo<MC(Qq2S+,7M=.X2YQIJ4CF_vo", "X#C|U;X!i{AT}giJF[J>,", 'y]d7sl_?YH!ymUW_Y]AXFF|M|]3("ans}WzF+l*', '2,>:dE[Cv"28o', ":RXDIT^I>H%rcty%8[>3kAW0;[,>&OxEpo", "qi^&<4M>A/q[4U", '=p^&eVc`UHN?Oq8,@]uy$5~Qq.5]!rS^~&J,.zCH*"zGU675BV*7W1*', 'IGoV|4l{{/RT"bX%(UgBB.Z_$vOL6LtilABAU5UwU', 'l5!u[xiD%j`:fqnzcu"XWW$T>HftoP"%r$_;1:zI0n6{P6]CbuE(', "^sy&naH2D%lC5b]wN;2(_cjM)?.=o", "lhY:K1t{(", "V7^D]58D`H|9zsO%krb9K7lj_j[|j9}E!;HAq", '0W}XOBUwTu)g"h`IXQNDwgz~@]nmZbKz', "D#i&<xbo", ")5Nb_ly!H%", "(Qf||F|=PQ|m9t_9#N|7@0=%CVmT~+|sd/&u.Bw{~6nD1CD#+*", '47*Ddx[L@M%]+s8iMm?J"]"j{cUmyC7^1,iDm<7NI$U7qra_9o', "VV~F2F*", '$moXX~0#%.gh"W{,~V<>;Co36.JpWGYDlWw0?Qc?Xu|qRr', "f=J>r3{ifVfr~LICx*", "MU(u3t~QP_z5y69Ns$NVPc9({v@", "9$V(yCYQT6wc&4G9g&s7dQN(A[T%OPZWJ67:9V[{EH=bMxbz8WUO{yno", "ZNm|FG!!<67", "usJb>PH%z{W5Krps!u(>&$QIj/.v&4%i$x1>1Gw!m_n72hY!T/+MBgao.%h", '"@!0uGLwP?5FM+9#%%~b]57#[u#aaGGiA&=Je`2!L.PY*', '7[:xB7S;t$4g8{N#Ssj|@77I/$UywL;h!/~U>{h#mQdg`a"%H708UBf?vfE<o', "FpZ&ZI*", 'tG=>TQq!l6AS"?.DM=VJy8;{h{{>q~/!@/gJ5V%;sv', "8jEBFa631%>", "3jB,IAsM6$(u?y69c5W(F+aQQ{/:%L&_", "|;{M%>A(h]9JKr`,oIu&R56(j]gIQ$t,", "95`(&<z4U", "9Vu&aytijvf7M9o}1J(F&<:o", "Cu59V{s2/uwI.E9I}sL", "eGVFb:6^pj[Jj9(WThL", "D#<AT4J_:v)hIstz0R=U", "mp[#@1??^]q7O$(_9m)>q;m&#]7F+Lbiy&I:Q7ZICHCf`Geqe@r", '"pa;[i+o', "*QBT*pb]", ":vYu|EF]", "%#!Du", ">bze(Kl1", "QQ0FJ", "4*d8Xc$0", ",R0Cfsr`", "ustz~8G`", "(C=/P", "[TU}", "DTtz1xi`", "QCu*", "&T.#S5Y`", "mbQecK[v", "/mGs", 'ZR0l"<mB']), rP(rD = function() {
        var II, JI, iI, pI = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        rP(II = void 0, JI = []);
        try {
          rP(II = Object, JI[JP[11]]("".__proto__.constructor.name))
        } catch (ED) {}
        II: for (iI = JP[0]; iI < pI[JP[4]]; iI++) try {
          var rI;
          for (II = pI[iI](), rI = JP[0]; rI < JI[JP[4]]; rI++)
            if (typeof II[JI[rI]] === JP[5]) continue II;
          return II
        } catch (ED) {}
        return II || this
      }() || {}, mD = rD.TextDecoder, ED = rD.Uint8Array, gD = rD.ux, wD = rD.String || String, MD = rD.Array || Array, uD = function() {
        var II, JI, iI = new MD(128);
        return rP(II = wD[JP[8]] || wD.fromCharCode, JI = []),
          function(pI) {
            var rI, mI, EI, gI;
            for (rP(mI = void 0, EI = pI[JP[4]], JI[JP[4]] = JP[0]), gI = JP[0]; gI < EI;) rP(mI = pI[gI++], mI <= 127 ? rI = mI : mI <= 223 ? rI = (31 & mI) << JP[7] | pI[gI++] & JP[6] : mI <= 239 ? rI = (mI & JP[25]) << JP[10] | (pI[gI++] & JP[6]) << JP[7] | pI[gI++] & JP[6] : wD[JP[8]] ? rI = (mI & JP[9]) << 18 | (pI[gI++] & JP[6]) << JP[10] | (pI[gI++] & JP[6]) << JP[7] | pI[gI++] & JP[6] : (rI = JP[6], gI += JP[20]), JI[JP[11]](iI[rI] || (iI[rI] = II(rI))));
            return JI.join("")
          }
      }()),
      function(II) {
        return typeof Be[II] === JP[5] ? Be[II] = function(II) {
          var JI, iI, pI, rI, mI, EI, gI;
          for (rP(JI = "" + (II || ""), iI = JI.length, pI = [], rI = JP[0], mI = JP[0], EI = -JP[1]), gI = JP[0]; gI < iI; gI++) {
            var wI = '*oLrUO&(Mu|nj?v6qp%_[fSN!hs9,#DJXZ5ICWEzi^w}K@=~Gb87>3VBRQ{c$1].H/"YmagxyA;0F:l<T4t+P`2)dke'.indexOf(JI[gI]);
            if (wI !== -JP[1])
              if (EI < JP[0]) EI = wI;
              else {
                rP(EI += wI * JP[15], rI |= EI << mI, mI += (EI & JP[16]) > JP[17] ? JP[18] : JP[19]);
                do {
                  rP(pI.push(rI & JP[3]), rI >>= JP[2], mI -= JP[2])
                } while (mI > JP[9]);
                EI = -JP[1]
              }
          }
          return EI > -JP[1] && pI.push((rI | EI << mI) & JP[3]), iP(pI)
        }(IP[II]) : Be[II]
      }(77) in pP && function() {
        var II, JI = function(JI, iI) {
          return II({}, JI, iI)
        };
        rP(II = function(JI, iI, pI) {
          var rI, mI, EI, gI = {};
          if (JI[iI + pI] !== JP[12]) return JI[iI + pI];
          if (iI === pI) return JP[14];
          for (rI = JP[0]; rI < iI.length; rI++) gI[iI[rI]] === JP[12] && (gI[iI[rI]] = JP[0]), gI[pI[rI]] === JP[12] && (gI[pI[rI]] = JP[0]), rP(gI[iI[rI]]++, gI[pI[rI]]--);
          for (mI in gI)
            if (gI[mI] !== JP[0]) return JI[iI + pI] = JP[13], JP[13];
          for (EI = JP[1]; EI < iI.length; EI++)
            if (II(JI, iI.substr(JP[0], EI), pI.substr(JP[0], EI)) && II(JI, iI.substr(EI), pI.substr(EI)) || II(JI, iI.substr(JP[0], EI), pI.substr(pI.length - EI)) && II(JI, iI.substr(EI), pI.substr(JP[0], pI.length - EI))) return JI[iI + pI] = JP[14], JP[14];
          return JI[iI + pI] = JP[13], JP[13]
        }, console.log(JI))
      }(), (() => {
        function II(II) {
          return typeof Be[II] === JP[5] ? Be[II] = function(II) {
            var JI, iI, pI, rI, mI, EI, gI;
            for (rP(JI = "" + (II || ""), iI = JI.length, pI = [], rI = JP[0], mI = JP[0], EI = -JP[1]), gI = JP[0]; gI < iI; gI++) {
              var wI = 'KN](|hyVc})&x64#tZbAd{@j3`uIz81%T!2B~R>wHLs79,"^=;?0MvW$_*XlF/.+[C5OQEDri:<gGpkoUeaYmqPnSfJ'.indexOf(JI[gI]);
              if (wI !== -JP[1])
                if (EI < JP[0]) EI = wI;
                else {
                  rP(EI += wI * JP[15], rI |= EI << mI, mI += (EI & JP[16]) > JP[17] ? JP[18] : JP[19]);
                  do {
                    rP(pI.push(rI & JP[3]), rI >>= JP[2], mI -= JP[2])
                  } while (mI > JP[9]);
                  EI = -JP[1]
                }
            }
            return EI > -JP[1] && pI.push((rI | EI << mI) & JP[3]), iP(pI)
          }(IP[II]) : Be[II]
        }
        const JI = JP[21],
          iI = II(78) + II(79) + II(80),
          pI = [JP[0], JP[1], JP[27], JP[20]].map((II => {
            let JI = JP[0];
            for (let pI = JP[20]; pI >= JP[0]; pI--) {
              function rI(II) {
                var JI, iI, pI, rI, mI, EI, gI;
                for (rP(JI = "" + (II || ""), iI = JI.length, pI = [], rI = JP[0], mI = JP[0], EI = -JP[1]), gI = JP[0]; gI < iI; gI++) {
                  var wI = 'c}1WqF+na@/j[=YQ4]oHU67b.dCywJ2A,NT5X"*(l<fVt`:K8iSrze>u3Lg$xp&_OkPM0^R);#E!Z9D~Bv{|Gh%?Ims'.indexOf(JI[gI]);
                  if (wI !== -JP[1])
                    if (EI < JP[0]) EI = wI;
                    else {
                      rP(EI += wI * JP[15], rI |= EI << mI, mI += (EI & JP[16]) > JP[17] ? JP[18] : JP[19]);
                      do {
                        rP(pI.push(rI & JP[3]), rI >>= JP[2], mI -= JP[2])
                      } while (mI > JP[9]);
                      EI = -JP[1]
                    }
                }
                return EI > -JP[1] && pI.push((rI | EI << mI) & JP[3]), iP(pI)
              }

              function mI(II) {
                return typeof Be[II] === JP[5] ? Be[II] = rI(IP[II]) : Be[II]
              }
              JI = JI << JP[2] | iI[mI(81) + mI(82)](II * JP[23] + pI)
            }
            return JI >>> JP[0]
          })),
          rI = (II, JI) => II << JI | II >>> 32 - JI,
          mI = (II, JI, iI, pI, mI) => {
            rP(II[JI] += II[iI], II[mI] = rI(II[mI] ^ II[JI], JP[21]), II[pI] += II[mI], II[iI] = rI(II[iI] ^ II[pI], JP[10]), II[JI] += II[iI], II[mI] = rI(II[mI] ^ II[JI], JP[2]), II[pI] += II[mI], II[iI] = rI(II[iI] ^ II[pI], JP[9]))
          };
        ve = (II, iI, rI, EI) => {
          function gI(II) {
            return typeof Be[II] === JP[5] ? Be[II] = function(II) {
              var JI, iI, pI, rI, mI, EI, gI;
              for (rP(JI = "" + (II || ""), iI = JI.length, pI = [], rI = JP[0], mI = JP[0], EI = -JP[1]), gI = JP[0]; gI < iI; gI++) {
                var wI = '{0`4*^F1/L}Bk:,T>KDa.UG&9JY"fP[Hzq_Z]uiAX+7?ldrv2mb;(nC8@oVwR!WcypQtg|IsehxM~#S$65)=3E<N%Oj'.indexOf(JI[gI]);
                if (wI !== -JP[1])
                  if (EI < JP[0]) EI = wI;
                  else {
                    rP(EI += wI * JP[15], rI |= EI << mI, mI += (EI & JP[16]) > JP[17] ? JP[18] : JP[19]);
                    do {
                      rP(pI.push(rI & JP[3]), rI >>= JP[2], mI -= JP[2])
                    } while (mI > JP[9]);
                    EI = -JP[1]
                  }
              }
              return EI > -JP[1] && pI.push((rI | EI << mI) & JP[3]), iP(pI)
            }(IP[II]) : Be[II]
          }
          gI(83) in pP && function() {
            var II = function(II) {
              var JI, iI, pI, rI, mI = II.length;
              for (rP(JI = [], iI = JP[0]), pI = JP[0]; pI < mI; pI++) JI.push(pI !== JP[0] && II[pI] > II[pI - JP[1]] ? JI[pI - JP[1]] + JP[1] : JP[1]);
              for (rI = mI - JP[1]; rI >= JP[0]; rI--) rI !== mI - JP[1] && II[rI] > II[rI + JP[1]] && (JI[rI] = Math.max(JI[rI], JI[rI + JP[1]] + JP[1])), iI += JI[rI];
              return iI
            };
            console.log(II)
          }();
          const wI = new DataView(iI[gI(JP[26])], iI[gI(85) + gI(86)], ze),
            MI = new Uint32Array(JI);
          rP(MI[gI(JP[22])](pI), MI[gI(JP[22])](II, JP[23]), MI[JP[18]] = wI[gI(JP[17]) + gI(JP[24])](JP[0], JP[14]), MI[JP[19]] = wI[gI(JP[17]) + gI(JP[24])](JP[23], JP[14]), MI[JP[25]] = wI[gI(JP[17]) + gI(JP[24])](JP[2], JP[14]));
          const uI = new Uint32Array(JI),
            xI = new Uint8Array(uI[gI(JP[26])]);
          for (let kI = JP[0], eI = rI; kI < EI[gI(90)]; kI += JI * JP[23], eI++) {
            function PI(II) {
              var JI, iI, pI, rI, mI, EI, gI;
              for (rP(JI = "" + (II || ""), iI = JI.length, pI = [], rI = JP[0], mI = JP[0], EI = -JP[1]), gI = JP[0]; gI < iI; gI++) {
                var wI = 'C%BaATqLUsNJr~,RyoIu0f!Z[pmb?)x1j4K:7VceOh]d2vn/Sg=W`Pi_YX+3*FD(G6twH8Ek.|MQ{l"z9<>;$^#}&@5'.indexOf(JI[gI]);
                if (wI !== -JP[1])
                  if (EI < JP[0]) EI = wI;
                  else {
                    rP(EI += wI * JP[15], rI |= EI << mI, mI += (EI & JP[16]) > JP[17] ? JP[18] : JP[19]);
                    do {
                      rP(pI.push(rI & JP[3]), rI >>= JP[2], mI -= JP[2])
                    } while (mI > JP[9]);
                    EI = -JP[1]
                  }
              }
              return EI > -JP[1] && pI.push((rI | EI << mI) & JP[3]), iP(pI)
            }

            function DI(II) {
              return typeof Be[II] === JP[5] ? Be[II] = PI(IP[II]) : Be[II]
            }
            rP(MI[JP[10]] = eI, uI[gI(JP[22])](MI));
            for (let XI = JP[0]; XI < JP[28]; XI++) {
              function HI(II) {
                var JI, iI, pI, rI, mI, EI, gI;
                for (rP(JI = "" + (II || ""), iI = JI.length, pI = [], rI = JP[0], mI = JP[0], EI = -JP[1]), gI = JP[0]; gI < iI; gI++) {
                  var wI = 'Mv;{]u^/BdX*Hmr9D34fRQTE:a1<|nAe`k#=U%+Y~8gbN"2$Zqx[0WC&,_}(6pzjS.!LF?JKl7IwV>@OPtiohGcy)s5'.indexOf(JI[gI]);
                  if (wI !== -JP[1])
                    if (EI < JP[0]) EI = wI;
                    else {
                      rP(EI += wI * JP[15], rI |= EI << mI, mI += (EI & JP[16]) > JP[17] ? JP[18] : JP[19]);
                      do {
                        rP(pI.push(rI & JP[3]), rI >>= JP[2], mI -= JP[2])
                      } while (mI > JP[9]);
                      EI = -JP[1]
                    }
                }
                return EI > -JP[1] && pI.push((rI | EI << mI) & JP[3]), iP(pI)
              }

              function qI(II) {
                return typeof Be[II] === JP[5] ? Be[II] = HI(IP[II]) : Be[II]
              }

              function hI() {
                console.log((function(II) {
                  var JI, iI, pI, rI, mI = II.length;
                  for (rP(JI = [], iI = JP[0], pI = JP[0], II.sort(((II, JI) => II - JI))), rI = JP[0]; rI < mI; rI++)
                    if (!(rI > JP[0] && II[rI] === II[rI - JP[1]]))
                      for (rP(iI = rI + JP[1], pI = mI - JP[1]); iI < pI;)
                        if (II[rI] + II[iI] + II[pI] < JP[0]) iI++;
                        else if (II[rI] + II[iI] + II[pI] > JP[0]) pI--;
                  else {
                    for (JI.push([II[rI], II[iI], II[pI]]); iI < pI && II[iI] === II[iI + JP[1]];) iI++;
                    for (; iI < pI && II[pI] === II[pI - JP[1]];) pI--;
                    rP(iI++, pI--)
                  }
                  return JI
                }))
              }
              qI(JP[15]) in pP && hI(), rP(mI(uI, JP[0], JP[23], JP[2], JP[10]), mI(uI, JP[1], JP[29], JP[31], JP[18]), mI(uI, JP[27], JP[7], JP[28], JP[19]), mI(uI, JP[20], JP[9], JP[30], JP[25]), mI(uI, JP[0], JP[29], JP[28], JP[25]), mI(uI, JP[1], JP[7], JP[30], JP[10]), mI(uI, JP[27], JP[9], JP[2], JP[18]), mI(uI, JP[20], JP[23], JP[31], JP[19]))
            }
            for (let ZI = JP[0]; ZI < JI; ZI++) uI[ZI] += MI[ZI];
            const LI = Math[DI(92)](JI * JP[23], EI[DI(93)] - kI);
            for (let KI = JP[0]; KI < LI; KI++) EI[kI + KI] ^= xI[KI]
          }
        }
      })();
    const gP = ["b", 0, 1, 136, "c", 22, 186, 7, "e", 11, "d", 8, 255, "length", 2, "a", 160, "undefined", void 0, 96, 63, 6, "fromCodePoint", 12, "push", 60, 140, 91, 139, "f", 8191, 88, 13, 14, 4, 3, 73, 43, 207, "g", 83, 5, 219, 1023, 164, 65536, 70, 10, 55296, 56320, 172, 9, 184, 34, 128, 31, 15, 18, 80, 86, 81, "h", "i", 53, 192, 197, 40, 101, 222, 224, 229, 23, 48, 46, 240, 162, 30, 141, 56, !1, 127, 142, 211, 146, 95, 67, 49, 47, 195, 244, 225, 102, 124, 56319, 64512, 78, 65535, 57343, "j", 16, 4294967168, 4294965248, 4294901760, 4292870144, 191, 243, 168, 206, 85, 39, 245, 196, 2048, 143, 248, 1114111, 100, 157, 159, !0];

    function wP(...II) {
      return II[gP[13]] = gP[2], typeof mD !== gP[17] && mD ? (new mD).decode(new ED(II[gP[1]])) : typeof gD !== gP[17] && gD ? gD.from(II[gP[1]]).toString("utf-8") : uD(II[gP[1]])
    }

    function MP() {}

    function uP() {
      uP = function() {}
    }
    uP(mP = {}, EP = ["G(YTTH:Jlbn4:nWh/IW}}7rJP#84UP@V2faXnr|5@LeqFpa", "q(R}<Cg/1CUNEHTB]##.CC1Psfo[{LOg9ok.i", "y#RV~D67r#/tULOV>Eh^>uRmt{|[j(F8s(lW28oNbf`]j3Og@{4,.OIcdF", "_Q&}9$%g%bmfMPNA|im.h(qhLGksl(,y=!KIqIqe_i}jKWn", "V{9CWE:m6AtHLr:UC#RVr5arsR|B<]9~BbKa", "oi!JkDbm:O+e[Y", "YbgaqI{qGFDHKWR+k~i7y5myrE:EJnyU7X.tW5ZB>EbSAr!yZ2v^OqHPQ", "c(Xan(KiNbE?XP", "la;Wtbn%fAmXpHs", ',{Zy.4YZ|{nan~8y8"BaxC]ORM', "GEEZ{wWchL0k|O_yVR}(7[gccS:bN~F86d", "zU~W@v9242re/", 'nqJ."+,zFi8W0bXUhK<ZF^Q;C#^rS)=~?o}Xjzz+WA4I0rpVihda', "+E2#@DL2a_eO0=:N3qqCY)+Odi", 'H(IaD=OP,S]xJf_h#R(J<8c2CMLAo)/"u#Zt9[]aci', "cE+IdOgN^G[CAH`Bht@Jz(KBp!fedQm+k``>1N1BLG),mpiRw7;Wcwd", "cR(tWv#yr_)uIY", "mR<K2w.g=ETPcD~rKE@#yJ7mHF,[n$BUkbQ", '!A@t.}RZ0O2FpHc~;n^C"f[9a', "JqbCCqq/}F.eh~,y?Uh?_bT;s.5b)$sD?j?#+cd", "?Q<ZL$fhif|.BW_hxd", "9{?#*fUO9REY/", "Ca4J,v<98#ny]L?XY`Ts9$JF9j1", 'G"9TMfsOMtye,WsM({_a0v%EQbY`(Q[MQYX,)bsz0{IGOpARKEp^$DRP', "e2z?Qz9qTM.]{L1D$]nJk55hO!me_n|MtF&~A", 'Vmv?`bQM^{{?"Y', 'jFxKkvtLiSX4~D"BD(G*}EmOT', "1EM}YbBzORzEOI]B", 'aNjV*IlZ8nQ)g"dBBb/v^7ryof,W|]jM=!7V/C=me', 'kayYC&nMy25T:ciDNqA#>`fN[LM"*lC81E}e1]c/', "a#9CL%kza", "2!$KK(Vei!|J2G1Mw|MK%!syif+=|Q_Vf!/Wvrar(LS^WQ", 'ut5>J]}ecC`]EYfryh<}5(PBts1Q~pcW"Aoe3vu=Xn&7@GEgj+l#Eb_yPiJ', "u8/v/b|EcnO?jPEN9fzJv!azlbfYL)C,_XaJI2geFi&]=W~U7uca`HC/", '9f2#>`}[:O*!0r6,g{*Wp&s_`#SXunLMGm}^=EEVBRL9~"dhRFtvL', "M#beK(q9^G", "l~b}#&d", 'iFKI,D"M|A4Y2GG+t|Byv>xBQ', 'b"ltcO>yfA0}s"eDmi=aG[1m]Lb2Fp@8]`>}q"#FXxCJG%B,Mn$}>}xF/28', "w#`V[b*NQ", "6!8KW(uO2ny)EbrD*`G*+3CNCL^Kc]s", 'z?|)=.j;bu;R#"%+T(A#3Ek_mxMaFT%+NqqV?4Lc;{5rJnM8b#ae', "1(tK;?ELcb$F>L~gbQ|}v^d", "=8&7y?LM=C|S9]Pr{,e*X5=aS_weZW+~7{QsJ}d", "YNj)f}lZfGC=M~{XvXFW6f}gOG0kx[xy,npX?%1_;A|x&Q", "uf@J|pf9%2X)PDyy7`].$%;C%F+", 'i2SYQ)=B~!]m5b8"+~bVl$EVqiFQF"RWraYVNv4qd2*Wgl&gM#j}%J{LQ', "1`+#1#nC;!1[}bVVa2!YD5@5di", 's"lvS>VcMiXJ)Wtw%,<Kb&Gz1!+QN>FRrn!Y=!2/', '`"6Zpw0EIiNX&QPh4,pXU"T/xt?]Z$|;){3TS', 'FVutC"Ie0RWR(OYXVm5ecO*%e.I[fWv~"7_ad&d', "eiP)$(yP", "R2yXw2oN=tx=dnq,+E5J3E2cUf5<1WR+~V+#l", "9f<K3$X2*nz7`Ye", '7a]JKv6B[_yWs"8FraGe', 'n"<}F$wLVxZ)/H,h4q?#][mOS_&7:Bm+Q79V%[nCv2SLf3F8"hD.X(jLvu1', 'zQ!Xq3@/&E{ZQ3;hI{SJOq1BiA7;treDRa6K!H_yIEiHa"i', '0Z}es!l_Hx8^4Na"<Atyxr8PmS1HG"Z', "(a|}/%1P8n;Byp.VA~o7e%}g8n.", "]h.JwI3idtR[))TXxH@Y;", "q(Han.Sct.|SQ~OU", "D`C.=.,P9ZepqGs~C~5el%U+Pi}bNDq8MFtq:$n/", "bhe*D+l_|{{;DLUM~(oJhfBmp!WXW>q8W{!tg2nCY", 'y"<V=>)F=n~qHcU;7!<C!C$EHnE;:$WAs7H?)4D=:R=uP%dUa7Q', "F#PTP)$/", '4;;ys!xm]OB!X>i~f~wI^[1iqE{}y"^D9qaX@57ywRD^OODBVRkeg#f[a', "<tvX?4?Ee.%j^Wi;W8G^OC>+AxyW0=|wO!`.0orrHt", "n(/qYm/;pZw?d", "0GC7O}!FHtW)_HeD,+y^2O?VT", "dt$V%JsZd23]iw.8Xtta5>d", "+VT>,DIgci{/R(RW>+<TBc~ZEGr.EB;N", ";b/9>Id", "jVByI`]B[LPvaT", "/xyYqIE/", "ah*q3oA/^jHIL)<yVbc^V+~J)R7C9G=w2#5(QH+F+Rzn$Gm+5d", "M(RXM%%/", "D([>d8$/BL?KN]Q;zf5~pHby7R", 'JEA9jzlm>b)ku$4Wx`.^k(oer_"4uHbyI#rVH3qN1CLhs"YB1`+t', "QY89u2Wc._N.$~tXl~<Z", '1A~Kl7U+,{u=JlugEHwY$E"L.R', '"|_Ik[44.LM4+fk+U7M)a!W9Pb=<XW?Ma2+q~f54gApG:nVU&q9~k5d', "`o:q?HMMqMO?|WrB0wHt]7AVQEPl+Q", "T#rsMf?/Z{HG;Yr;+`*9G71yKx:Kw~8hufB?trFzAn3Zl(3+O8&CbCs]a", "Bb4t(%pLZ{)=9$2VDhB#h$NcHFyWB(MghRzJ`4(ex#:7yp@Nb#+W%%BJT", "Wn2I%^VNyf2;>;oD", 'pQy^q"!=$MDA,QLRf`fKMf:`%26/wPxhXhK?)rNE5M=YNDjwf`yY', "O(>CArtLdFTh5B3,{hV.~fd", "Y(Z#?HTLC#/P|~dr&Ukeb8++`_ih/", "LIxKwc$/", '[a]^I},BJLyOnD{"TnosQm1FI2_IS)AWN`5Y5>./N_KGjDeDcq/', 'xA|}jHu+Ki^rT)<"', 'aiW}#"9eRMJ?D"phi/', "[`MKi^95]_eW?)_r6fJe", '"tu#"fK7xiI?1W2VYht#x70h<#<,[b,Ua(v^L', "F#CYcw!FZsIu<].N4q:q)!;M0!2SoYZX8a:tR!d", 'U`Ms289Elb&>W~$+Ab+WS5L%}C*8=nZ"TIaXX(^JQ', "8i~WNNxO9Rb}dlVr>{!J6vhNQ", 'GEKIU"vFxn1[;Y', '<q]X`H8r(_M[E"QXT`}^5*j;gR$j7%*X/28K_w1F*ErBTHIw5d', "x+8)LE~zFb8", "%_!3PXln", "Z=Ya_O2o", "G.*e:7>o", "rAaj=qc", "wj&%#eQ9F", "AZ}!V{~{k", "u.S4$)yqF", "nmc!@,5eixfP~*$+>m)y*;s", "5J(wW9PdpnIbm!Bx~Z[*}PHltDXVfkC", "^w}/5.+]zLQShYyplwkRY89", "%#5pe7=VI]CW*xo_r+Jfg=vQEl/jb}^", "j&.^bqSJu2k>ZvV3#h_!US6LF)l(D9t", '($jw+=}v4zhDwAF?#UjBw"rv=(z', "*g;7>GA", "6jW^n`{G", "I4a~", "$shSxBvGG", "jYMyT+dgR", "`~EUOhZGR", "InTU;+E)R", "6j+^37i&_", "@sQXC#tdoUN", "csvwkAeZ~dI", "8MmYVeUjEr9", "tdG9+j%_~dp", "XHX`2`~/cr{", "KMDXleq/&d0", "r!6o]]8PXUX", 'J,.z"2yG', '3h?R"YPG', "wL8>,$f3", "[,1SzI0G", "s%D$%ss6", "P,d1zRIs", "H6?+x$Ys", "wZ1;,&u", ":;NBe+Ws", ";LSjQ_fs", "aM?AiRKs", "aMa1;", '4|p/i_lW"eEkbmF~8|T{myr', 'Kn[gZ9zMy|{)+/Dha%dYIzJ(.G<3L"Q', "|#E_FShf=i~p4mH$.#:6m*1", '4|p/i_lWoPC+Q8!L)&xRhl}j"eEkbmZ', "~ZlAdG^S:%}CA)Rm+{luA#@SG~%", "bPGJF#L", "m|T{Y$<6", ",hcR", "{&h_jjv?7ox", "HnhO3>W/", ":c%+^QS=", "EK;>FQ7=", "3c9*", "ccxviQ!=", "QVNCp", "jcB3zCx", "jcmb{8R=", "fcz*", "{qkp[bo5", "Y3EYXS)6YD", "|XTrO4a5", "^Pci", "+3sio", "4Q_i", 'cX"Yh8T', "Lq2BC$a5"]), uP(rD = function(...II) {
      uP(II[gP[13]] = gP[1], II[gP[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], II[gP[2]] = gP[18], II[gP[14]] = []);
      try {
        uP(II[gP[2]] = Object, II[gP[14]][gP[24]]("".__proto__.constructor.name))
      } catch (EP) {}
      II: for (II[gP[10]] = gP[1]; II[gP[10]] < II[gP[15]][gP[13]]; II[gP[10]]++) try {
        for (II[gP[2]] = II[gP[15]][II[gP[10]]](), II[-gP[16]] = gP[1]; II[-gP[16]] < II[gP[14]][gP[13]]; II[-gP[16]]++)
          if (typeof II[gP[2]][II[gP[14]][II[-gP[16]]]] === gP[17]) continue II;
        return II[gP[2]]
      } catch (EP) {}
      return II[gP[2]] || this
    }() || {}, mD = rD.TextDecoder, ED = rD.Uint8Array, gD = rD.ux, wD = rD.String || String, MD = rD.Array || Array, uD = function() {
      var II, JI, iI = new MD(gP[54]);
      return uP(II = wD[gP[22]] || wD.fromCharCode, JI = []),
        function(...pI) {
          for (uP(pI[gP[13]] = gP[2], pI[gP[2]] = gP[18], pI[gP[14]] = gP[18], pI[-gP[19]] = pI[gP[1]][gP[13]], JI[gP[13]] = gP[1]), pI[gP[10]] = gP[1]; pI[gP[10]] < pI[-gP[19]];) uP(pI[gP[14]] = pI[gP[1]][pI[gP[10]]++], pI[gP[14]] <= gP[80] ? pI[gP[2]] = pI[gP[14]] : pI[gP[14]] <= 223 ? pI[gP[2]] = (pI[gP[14]] & gP[55]) << gP[21] | pI[gP[1]][pI[gP[10]]++] & gP[20] : pI[gP[14]] <= 239 ? pI[gP[2]] = (pI[gP[14]] & gP[56]) << gP[23] | (pI[gP[1]][pI[gP[10]]++] & gP[20]) << gP[21] | pI[gP[1]][pI[gP[10]]++] & gP[20] : wD[gP[22]] ? pI[gP[2]] = (pI[gP[14]] & gP[7]) << gP[57] | (pI[gP[1]][pI[gP[10]]++] & gP[20]) << gP[23] | (pI[gP[1]][pI[gP[10]]++] & gP[20]) << gP[21] | pI[gP[1]][pI[gP[10]]++] & gP[20] : (pI[gP[2]] = gP[20], pI[gP[10]] += gP[35]), JI[gP[24]](iI[pI[gP[2]]] || (iI[pI[gP[2]]] = II(pI[gP[2]]))));
          return JI.join("")
        }
    }()), (() => {
      function II(...II) {
        return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = function(...II) {
          for (uP(II[gP[13]] = gP[2], II[gP[15]] = '2nGMoz_R~S*Fq)s4>dbg:5+[&IY9{?W^yKPA(#Ckj<,lOH/xNX0pZwUVDc@!v6rfQJi|B]eT`E;a%3u1h7L=8m"t$}.', II[-gP[25]] = "" + (II[gP[1]] || ""), II[gP[4]] = II[-gP[25]].length, II[gP[34]] = [], II[-gP[28]] = gP[1], II[gP[29]] = gP[1], II[gP[7]] = -gP[2]), II[gP[11]] = gP[1]; II[gP[11]] < II[gP[4]]; II[gP[11]]++)
            if (II[-gP[26]] = II[gP[15]].indexOf(II[-gP[25]][II[gP[11]]]), II[-gP[26]] !== -gP[2])
              if (II[gP[7]] < gP[1]) II[gP[7]] = II[-gP[26]];
              else {
                uP(II[gP[7]] += II[-gP[26]] * gP[27], II[-gP[28]] |= II[gP[7]] << II[gP[29]], II[gP[29]] += (II[gP[7]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                do {
                  uP(II[gP[34]].push(II[-gP[28]] & gP[12]), II[-gP[28]] >>= gP[11], II[gP[29]] -= gP[11])
                } while (II[gP[29]] > gP[7]);
                II[gP[7]] = -gP[2]
              } return II[gP[7]] > -gP[2] && II[gP[34]].push((II[-gP[28]] | II[gP[7]] << II[gP[29]]) & gP[12]), wP(II[gP[34]])
        }(EP[II[gP[1]]]) : mP[II[gP[1]]]
      } [][gP[13]] = gP[1], II(gP[116]) in MP && function() {
        ! function(...II) {
          function JI(...II) {
            for (uP(II[gP[13]] = gP[2], II[gP[15]] = 'Afl5,<Quv"nt2BLCS%w3(+;6HJ!TxsR_}G$/XWPgyU.zpeYc&7I{b8kD#=)]h9`Mo4iq:r0ZKd^j1mOa>FN[~V*?@|E', II[gP[36]] = "" + (II[gP[1]] || ""), II[gP[35]] = II[gP[36]].length, II[gP[10]] = [], II[gP[40]] = gP[1], II[gP[21]] = gP[1], II[gP[39]] = -gP[2]), II[gP[37]] = gP[1]; II[gP[37]] < II[gP[35]]; II[gP[37]]++)
              if (II[-gP[38]] = II[gP[15]].indexOf(II[gP[36]][II[gP[37]]]), II[-gP[38]] !== -gP[2])
                if (II[gP[39]] < gP[1]) II[gP[39]] = II[-gP[38]];
                else {
                  uP(II[gP[39]] += II[-gP[38]] * gP[27], II[gP[40]] |= II[gP[39]] << II[gP[21]], II[gP[21]] += (II[gP[39]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                  do {
                    uP(II[gP[10]].push(II[gP[40]] & gP[12]), II[gP[40]] >>= gP[11], II[gP[21]] -= gP[11])
                  } while (II[gP[21]] > gP[7]);
                  II[gP[39]] = -gP[2]
                } return II[gP[39]] > -gP[2] && II[gP[10]].push((II[gP[40]] | II[gP[39]] << II[gP[21]]) & gP[12]), wP(II[gP[10]])
          }

          function iI(...II) {
            return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = JI(EP[II[gP[1]]]) : mP[II[gP[1]]]
          }

          function pI(...II) {
            for (uP(II[gP[13]] = gP[2], II[-gP[42]] = [], II[gP[14]] = gP[1], II[gP[4]] = II[gP[1]].length, II[gP[10]] = gP[18], II[gP[41]] = gP[18]); II[gP[14]] < II[gP[4]];) uP(II[gP[10]] = II[gP[1]].charCodeAt(II[gP[14]]++), II[gP[10]] >= gP[48] && II[gP[10]] <= gP[93] && II[gP[14]] < II[gP[4]] ? (II[gP[41]] = II[gP[1]].charCodeAt(II[gP[14]]++), (II[gP[41]] & gP[94]) == gP[49] ? II[-gP[42]].push(((II[gP[10]] & gP[43]) << gP[47]) + (II[gP[41]] & gP[43]) + gP[45]) : (II[-gP[42]].push(II[gP[10]]), II[gP[14]]--)) : II[-gP[42]].push(II[gP[10]]));
            return II[-gP[42]]
          }

          function rI(...JI) {
            for (uP(JI[gP[13]] = gP[2], JI[gP[2]] = JI[gP[1]].length, JI[gP[14]] = -gP[2], JI[gP[44]] = gP[18], JI[gP[34]] = ""); ++JI[gP[14]] < JI[gP[2]];) JI[gP[44]] = JI[gP[1]][JI[gP[14]]], JI[gP[44]] > gP[96] && uP(JI[gP[44]] -= gP[45], JI[gP[34]] += II[gP[46]](JI[gP[44]] >>> gP[47] & gP[43] | gP[48]), JI[gP[44]] = gP[49] | JI[gP[44]] & gP[43]), JI[gP[34]] += II[gP[46]](JI[gP[44]]);
            return JI[gP[34]]
          }

          function mI(II) {
            if (II >= gP[48] && II <= gP[97]) {
              function JI(...II) {
                for (uP(II[gP[13]] = gP[2], II[gP[50]] = 'c/oZ+xkFlE%L>&JANp5YvUOh9jT0B|qra}PgW(3;R#b=H1y42$`.*z,]"6<~?w^8u[@:){!_7dDineSfKItMGVQCmsX', II[gP[14]] = "" + (II[gP[1]] || ""), II[gP[35]] = II[gP[14]].length, II[-gP[53]] = [], II[gP[41]] = gP[1], II[gP[21]] = gP[1], II[-gP[52]] = -gP[2]), II[gP[11]] = gP[1]; II[gP[11]] < II[gP[35]]; II[gP[11]]++)
                  if (II[gP[51]] = II[gP[50]].indexOf(II[gP[14]][II[gP[11]]]), II[gP[51]] !== -gP[2])
                    if (II[-gP[52]] < gP[1]) II[-gP[52]] = II[gP[51]];
                    else {
                      uP(II[-gP[52]] += II[gP[51]] * gP[27], II[gP[41]] |= II[-gP[52]] << II[gP[21]], II[gP[21]] += (II[-gP[52]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                      do {
                        uP(II[-gP[53]].push(II[gP[41]] & gP[12]), II[gP[41]] >>= gP[11], II[gP[21]] -= gP[11])
                      } while (II[gP[21]] > gP[7]);
                      II[-gP[52]] = -gP[2]
                    } return II[-gP[52]] > -gP[2] && II[-gP[53]].push((II[gP[41]] | II[-gP[52]] << II[gP[21]]) & gP[12]), wP(II[-gP[53]])
              }

              function iI(...II) {
                return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = JI(EP[II[gP[1]]]) : mP[II[gP[1]]]
              }
              throw Error(iI(gP[67]) + iI(gP[91]) + iI(103) + II.toString(gP[99]).toUpperCase() + (iI(104) + iI(105) + iI(106) + gP[8]))
            }
          }

          function EI(...JI) {
            return JI[gP[13]] = gP[14], II[gP[46]](JI[gP[1]] >> JI[gP[2]] & gP[20] | gP[54])
          }

          function gI(...JI) {
            return JI[gP[13]] = gP[2], (JI[gP[1]] & gP[100]) == gP[1] ? II[gP[46]](JI[gP[1]]) : (JI[gP[15]] = "", (JI[gP[1]] & gP[101]) == gP[1] ? JI[gP[15]] = II[gP[46]](JI[gP[1]] >> gP[21] & gP[55] | gP[64]) : (JI[gP[1]] & gP[102]) == gP[1] ? uP(mI(JI[gP[1]]), JI[gP[15]] = II[gP[46]](JI[gP[1]] >> gP[23] & gP[56] | gP[69]), JI[gP[15]] += EI(JI[gP[1]], gP[21])) : (JI[gP[1]] & gP[103]) == gP[1] && uP(JI[gP[15]] = II[gP[46]](JI[gP[1]] >> gP[57] & gP[7] | gP[74]), JI[gP[15]] += EI(JI[gP[1]], gP[23]), JI[gP[15]] += EI(JI[gP[1]], gP[21])), JI[gP[15]] += II[gP[46]](JI[gP[1]] & gP[20] | gP[54]), JI[gP[15]])
          }

          function wI(...II) {
            for (uP(II[gP[13]] = gP[2], II[gP[15]] = pI(II[gP[1]]), II[gP[14]] = II[gP[15]].length, II[-gP[6]] = -gP[2], II[-gP[58]] = gP[18], II[gP[41]] = ""); ++II[-gP[6]] < II[gP[14]];) uP(II[-gP[58]] = II[gP[15]][II[-gP[6]]], II[gP[41]] += gI(II[-gP[58]]));
            return II[gP[41]]
          }

          function MI(...JI) {
            function iI(...II) {
              for (uP(II[gP[13]] = gP[2], II[gP[2]] = '1A]caDFB*j#?CLQ}r5EHWui/d,~v)GYOwyf>RxqNJze+T.^32!n[$_`7"oKIZkStpXbshgU4{<P09%m:VlM(@=&6;|8', II[-gP[59]] = "" + (II[gP[1]] || ""), II[gP[35]] = II[-gP[59]].length, II[gP[10]] = [], II[gP[56]] = gP[1], II[gP[21]] = gP[1], II[gP[39]] = -gP[2]), II[gP[11]] = gP[1]; II[gP[11]] < II[gP[35]]; II[gP[11]]++)
                if (II[-gP[60]] = II[gP[2]].indexOf(II[-gP[59]][II[gP[11]]]), II[-gP[60]] !== -gP[2])
                  if (II[gP[39]] < gP[1]) II[gP[39]] = II[-gP[60]];
                  else {
                    uP(II[gP[39]] += II[-gP[60]] * gP[27], II[gP[56]] |= II[gP[39]] << II[gP[21]], II[gP[21]] += (II[gP[39]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                    do {
                      uP(II[gP[10]].push(II[gP[56]] & gP[12]), II[gP[56]] >>= gP[11], II[gP[21]] -= gP[11])
                    } while (II[gP[21]] > gP[7]);
                    II[gP[39]] = -gP[2]
                  } return II[gP[39]] > -gP[2] && II[gP[10]].push((II[gP[56]] | II[gP[39]] << II[gP[21]]) & gP[12]), wP(II[gP[10]])
            }

            function pI(...II) {
              return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = iI(EP[II[gP[1]]]) : mP[II[gP[1]]]
            }
            if (JI[gP[13]] = gP[1], II[-gP[9]] >= II[gP[4]]) {
              function rI(...II) {
                for (uP(II[gP[13]] = gP[2], II[gP[15]] = 'sMlv"xTYj0V+Gg(K:n6{@7D#ehI&oA)y!J~$}</QmuZ3F1Wd9>|_HpwOaqNb2*kiUf[8E^SRC.5?,LtXPr=c;z4]%`B', II[gP[0]] = "" + (II[gP[1]] || ""), II[gP[4]] = II[gP[0]].length, II[gP[10]] = [], II[gP[8]] = gP[1], II[gP[21]] = gP[1], II[gP[63]] = -gP[2]), II[gP[61]] = gP[1]; II[gP[61]] < II[gP[4]]; II[gP[61]]++)
                  if (II[gP[62]] = II[gP[15]].indexOf(II[gP[0]][II[gP[61]]]), II[gP[62]] !== -gP[2])
                    if (II[gP[63]] < gP[1]) II[gP[63]] = II[gP[62]];
                    else {
                      uP(II[gP[63]] += II[gP[62]] * gP[27], II[gP[8]] |= II[gP[63]] << II[gP[21]], II[gP[21]] += (II[gP[63]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                      do {
                        uP(II[gP[10]].push(II[gP[8]] & gP[12]), II[gP[8]] >>= gP[11], II[gP[21]] -= gP[11])
                      } while (II[gP[21]] > gP[7]);
                      II[gP[63]] = -gP[2]
                    } return II[gP[63]] > -gP[2] && II[gP[10]].push((II[gP[8]] | II[gP[63]] << II[gP[21]]) & gP[12]), wP(II[gP[10]])
              }

              function mI(...II) {
                return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = rI(EP[II[gP[1]]]) : mP[II[gP[1]]]
              }
              throw Error(mI(107))
            }
            if (uP(JI[gP[15]] = II[gP[68]][II[-gP[9]]] & gP[12], II[-gP[9]]++), (JI[gP[15]] & gP[64]) == gP[54]) return JI[gP[15]] & gP[20];
            throw Error(pI(108))
          }

          function uI(...JI) {
            function iI(...II) {
              for (uP(II[gP[13]] = gP[2], II[gP[66]] = '!pCaRdGEBseUlqu5m(~?+iZ,vo`^D8tLw3QM{@Nx$fySn*V&X]zg0%h#2T;A.cr64/O>F9Y"P)}H=JW|b1kj7I:[_<K', II[gP[26]] = "" + (II[gP[1]] || ""), II[gP[65]] = II[gP[26]].length, II[gP[10]] = [], II[gP[41]] = gP[1], II[gP[21]] = gP[1], II[gP[7]] = -gP[2]), II[gP[11]] = gP[1]; II[gP[11]] < II[gP[65]]; II[gP[11]]++)
                if (II[gP[51]] = II[gP[66]].indexOf(II[gP[26]][II[gP[11]]]), II[gP[51]] !== -gP[2])
                  if (II[gP[7]] < gP[1]) II[gP[7]] = II[gP[51]];
                  else {
                    uP(II[gP[7]] += II[gP[51]] * gP[27], II[gP[41]] |= II[gP[7]] << II[gP[21]], II[gP[21]] += (II[gP[7]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                    do {
                      uP(II[gP[10]].push(II[gP[41]] & gP[12]), II[gP[41]] >>= gP[11], II[gP[21]] -= gP[11])
                    } while (II[gP[21]] > gP[7]);
                    II[gP[7]] = -gP[2]
                  } return II[gP[7]] > -gP[2] && II[gP[10]].push((II[gP[41]] | II[gP[7]] << II[gP[21]]) & gP[12]), wP(II[gP[10]])
            }

            function pI(II) {
              return typeof mP[II] === gP[17] ? mP[II] = iI(EP[II]) : mP[II]
            }
            if (JI[gP[13]] = gP[1], uP(JI[-gP[67]] = gP[18], JI[-gP[70]] = gP[18], JI[gP[14]] = gP[18], JI[gP[78]] = gP[18], JI[gP[21]] = gP[18]), II[-gP[9]] > II[gP[4]]) {
              function rI(II) {
                var JI, iI, pI, rI, mI, EI, gI, wI = '9PnXfLjsoAVp<0Br`^a=56%O]1$:!&kR/~hyi2Kgwq"@Jmbdvl(E4FHe)M,I7YxzTQ#Z3tc{_>+[.uCDSUN}8W*;?G|';
                for (uP(JI = "" + (II || ""), iI = JI.length, pI = [], rI = gP[1], mI = gP[1], EI = -gP[2]), gI = gP[1]; gI < iI; gI++) {
                  var MI = wI.indexOf(JI[gI]);
                  if (MI !== -gP[2])
                    if (EI < gP[1]) EI = MI;
                    else {
                      uP(EI += MI * gP[27], rI |= EI << mI, mI += (EI & gP[30]) > gP[31] ? gP[32] : gP[33]);
                      do {
                        uP(pI.push(rI & gP[12]), rI >>= gP[11], mI -= gP[11])
                      } while (mI > gP[7]);
                      EI = -gP[2]
                    }
                }
                return EI > -gP[2] && pI.push((rI | EI << mI) & gP[12]), wP(pI)
              }

              function EI(II) {
                return typeof mP[II] === gP[17] ? mP[II] = rI(EP[II]) : mP[II]
              }
              throw Error(EI(109))
            }
            if (II[-gP[9]] == II[gP[4]]) return gP[79];
            if (uP(JI[-gP[67]] = II[gP[68]][II[-gP[9]]] & gP[12], II[-gP[9]]++), (JI[-gP[67]] & gP[54]) == gP[1]) return JI[-gP[67]];
            if ((JI[-gP[67]] & gP[69]) == gP[64]) {
              if (uP(JI[-gP[70]] = MI(), JI[gP[21]] = (JI[-gP[67]] & gP[55]) << gP[21] | JI[-gP[70]]), JI[gP[21]] >= gP[54]) return JI[gP[21]];
              {
                function gI(...II) {
                  for (uP(II[gP[13]] = gP[2], II[gP[15]] = 'sOkTalFofDtU^$qg.%hve0u3VBr?L2zXpnbM:_`Z#69>HdwcSx]Jy&)P<!AC+}4EI/W|RiKY;m=[7G*NjQ@5~{8(,1"', II[-gP[71]] = "" + (II[gP[1]] || ""), II[-gP[72]] = II[-gP[71]].length, II[gP[73]] = [], II[gP[8]] = gP[1], II[-gP[44]] = gP[1], II[gP[39]] = -gP[2]), II[gP[61]] = gP[1]; II[gP[61]] < II[-gP[72]]; II[gP[61]]++)
                    if (II[gP[62]] = II[gP[15]].indexOf(II[-gP[71]][II[gP[61]]]), II[gP[62]] !== -gP[2])
                      if (II[gP[39]] < gP[1]) II[gP[39]] = II[gP[62]];
                      else {
                        uP(II[gP[39]] += II[gP[62]] * gP[27], II[gP[8]] |= II[gP[39]] << II[-gP[44]], II[-gP[44]] += (II[gP[39]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                        do {
                          uP(II[gP[73]].push(II[gP[8]] & gP[12]), II[gP[8]] >>= gP[11], II[-gP[44]] -= gP[11])
                        } while (II[-gP[44]] > gP[7]);
                        II[gP[39]] = -gP[2]
                      } return II[gP[39]] > -gP[2] && II[gP[73]].push((II[gP[8]] | II[gP[39]] << II[-gP[44]]) & gP[12]), wP(II[gP[73]])
                }

                function wI(...II) {
                  return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = gI(EP[II[gP[1]]]) : mP[II[gP[1]]]
                }
                throw Error(wI(110))
              }
            }
            if ((JI[-gP[67]] & gP[74]) == gP[69]) {
              if (uP(JI[-gP[70]] = MI(), JI[gP[14]] = MI(), JI[gP[21]] = (JI[-gP[67]] & gP[56]) << gP[23] | JI[-gP[70]] << gP[21] | JI[gP[14]]), JI[gP[21]] >= gP[112]) return mI(JI[gP[21]]), JI[gP[21]];
              {
                function uI(...II) {
                  for (uP(II[gP[13]] = gP[2], II[gP[77]] = '1BHyo)wV!p~gtA|UXj?6bs*xJQ#$NcdE^MDme3,]&=/5;<fI{v2_a`YPK"8kh9@Ful>r+[R:OiSnqCZ0(Lz.7W}T%G4', II[gP[75]] = "" + (II[gP[1]] || ""), II[gP[35]] = II[gP[75]].length, II[gP[10]] = [], II[gP[8]] = gP[1], II[gP[21]] = gP[1], II[gP[39]] = -gP[2]), II[-gP[76]] = gP[1]; II[-gP[76]] < II[gP[35]]; II[-gP[76]]++)
                    if (II[gP[62]] = II[gP[77]].indexOf(II[gP[75]][II[-gP[76]]]), II[gP[62]] !== -gP[2])
                      if (II[gP[39]] < gP[1]) II[gP[39]] = II[gP[62]];
                      else {
                        uP(II[gP[39]] += II[gP[62]] * gP[27], II[gP[8]] |= II[gP[39]] << II[gP[21]], II[gP[21]] += (II[gP[39]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                        do {
                          uP(II[gP[10]].push(II[gP[8]] & gP[12]), II[gP[8]] >>= gP[11], II[gP[21]] -= gP[11])
                        } while (II[gP[21]] > gP[7]);
                        II[gP[39]] = -gP[2]
                      } return II[gP[39]] > -gP[2] && II[gP[10]].push((II[gP[8]] | II[gP[39]] << II[gP[21]]) & gP[12]), wP(II[gP[10]])
                }

                function xI(...II) {
                  return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = uI(EP[II[gP[1]]]) : mP[II[gP[1]]]
                }
                throw Error(xI(111))
              }
            }
            if ((JI[-gP[67]] & gP[114]) == gP[74] && (uP(JI[-gP[70]] = MI(), JI[gP[14]] = MI(), JI[gP[78]] = MI(), JI[gP[21]] = (JI[-gP[67]] & gP[7]) << gP[57] | JI[-gP[70]] << gP[23] | JI[gP[14]] << gP[21] | JI[gP[78]]), JI[gP[21]] >= gP[45] && JI[gP[21]] <= gP[115])) return JI[gP[21]];
            throw Error(pI(112))
          }

          function xI(...JI) {
            for (uP(JI[gP[13]] = gP[2], II[gP[68]] = pI(JI[gP[1]]), II[gP[4]] = II[gP[68]].length, II[-gP[9]] = gP[1], JI[gP[2]] = [], JI[gP[14]] = gP[18]);
              (JI[gP[14]] = uI()) !== gP[79];) JI[gP[2]].push(JI[gP[14]]);
            return rI(JI[gP[2]])
          }
          II[gP[13]] = gP[2], II[gP[46]] = String.fromCharCode, uP(II[gP[68]] = gP[18], II[gP[4]] = gP[18], II[-gP[9]] = gP[18]), uP(II[gP[1]].version = iI(113), II[gP[1]].encode = wI, II[gP[1]].decode = xI)
        }(typeof exports === II(114) + II(115) ? this.utf8 = {} : exports)
      }();
      const JI = gP[51],
        iI = II(116) + II(117) + II(118) + II(119) + II(120),
        pI = {
          [gP[51]]: II(121) + II(122) + II(123) + II(gP[92]) + II(125) + II(126) + II(gP[80]) + "1"
        },
        rI = (...II) => {
          II[gP[13]] = gP[2];
          const JI = pI[II[gP[1]]];
          if (!JI) {
            function iI(...II) {
              for (uP(II[gP[13]] = gP[2], II[gP[82]] = '3LGChJ:=dBRa6&tFuv9|Pi]Uo/+H7[w"SNVc_x@;n%y,m8Qz<r01}5X!DKTg*?A`fbk)IMj2{4qY>~.p$EslOZ^#(eW', II[gP[14]] = "" + (II[gP[1]] || ""), II[gP[35]] = II[gP[14]].length, II[gP[10]] = [], II[gP[8]] = gP[1], II[-gP[84]] = gP[1], II[gP[39]] = -gP[2]), II[-gP[81]] = gP[1]; II[-gP[81]] < II[gP[35]]; II[-gP[81]]++)
                if (II[-gP[83]] = II[gP[82]].indexOf(II[gP[14]][II[-gP[81]]]), II[-gP[83]] !== -gP[2])
                  if (II[gP[39]] < gP[1]) II[gP[39]] = II[-gP[83]];
                  else {
                    uP(II[gP[39]] += II[-gP[83]] * gP[27], II[gP[8]] |= II[gP[39]] << II[-gP[84]], II[-gP[84]] += (II[gP[39]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                    do {
                      uP(II[gP[10]].push(II[gP[8]] & gP[12]), II[gP[8]] >>= gP[11], II[-gP[84]] -= gP[11])
                    } while (II[-gP[84]] > gP[7]);
                    II[gP[39]] = -gP[2]
                  } return II[gP[39]] > -gP[2] && II[gP[10]].push((II[gP[8]] | II[gP[39]] << II[-gP[84]]) & gP[12]), wP(II[gP[10]])
            }

            function rI(II) {
              return typeof mP[II] === gP[17] ? mP[II] = iI(EP[II]) : mP[II]
            }
            throw new Error(rI(gP[54]) + rI(129) + rI(130) + rI(131) + " v" + II[gP[1]])
          }
          return [gP[1], gP[2], gP[14], gP[35], gP[34], gP[41], gP[21], gP[7]].map(((...II) => {
            function iI(II) {
              return typeof mP[II] === gP[17] ? mP[II] = function(...II) {
                for (uP(II[gP[13]] = gP[2], II[gP[85]] = 'rY6DSeJ!RHn~ZvXhK4U}i=gGW,)B<AT{/(bF5L7u|#>z^:dM]8Px;?q.wVsC&m%"oE+f@3I*$2lc_NQtkj[pya91`O0', II[gP[0]] = "" + (II[gP[1]] || ""), II[gP[4]] = II[gP[0]].length, II[gP[65]] = [], II[gP[8]] = gP[1], II[-gP[47]] = gP[1], II[gP[7]] = -gP[2]), II[gP[11]] = gP[1]; II[gP[11]] < II[gP[4]]; II[gP[11]]++)
                  if (II[gP[86]] = II[gP[85]].indexOf(II[gP[0]][II[gP[11]]]), II[gP[86]] !== -gP[2])
                    if (II[gP[7]] < gP[1]) II[gP[7]] = II[gP[86]];
                    else {
                      uP(II[gP[7]] += II[gP[86]] * gP[27], II[gP[8]] |= II[gP[7]] << II[-gP[47]], II[-gP[47]] += (II[gP[7]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                      do {
                        uP(II[gP[65]].push(II[gP[8]] & gP[12]), II[gP[8]] >>= gP[11], II[-gP[47]] -= gP[11])
                      } while (II[-gP[47]] > gP[7]);
                      II[gP[7]] = -gP[2]
                    } return II[gP[7]] > -gP[2] && II[gP[65]].push((II[gP[8]] | II[gP[7]] << II[-gP[47]]) & gP[12]), wP(II[gP[65]])
              }(EP[II]) : mP[II]
            }
            return II[gP[13]] = gP[2], iI(132) in MP && function() {
              ! function(...II) {
                function JI(...II) {
                  for (uP(II[gP[13]] = gP[2], II[gP[88]] = 'Lw(?KeC"QDTZy_^$f%m1:pG}r.qh,`@B~#S;4NMPv/|698!i&JHVW]x+*u[RsYEz=j>lnkU{a37<2)0tF5dcXIbgoAO', II[-gP[87]] = "" + (II[gP[1]] || ""), II[gP[35]] = II[-gP[87]].length, II[gP[10]] = [], II[-gP[89]] = gP[1], II[gP[90]] = gP[1], II[gP[39]] = -gP[2]), II[gP[61]] = gP[1]; II[gP[61]] < II[gP[35]]; II[gP[61]]++)
                    if (II[gP[51]] = II[gP[88]].indexOf(II[-gP[87]][II[gP[61]]]), II[gP[51]] !== -gP[2])
                      if (II[gP[39]] < gP[1]) II[gP[39]] = II[gP[51]];
                      else {
                        uP(II[gP[39]] += II[gP[51]] * gP[27], II[-gP[89]] |= II[gP[39]] << II[gP[90]], II[gP[90]] += (II[gP[39]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                        do {
                          uP(II[gP[10]].push(II[-gP[89]] & gP[12]), II[-gP[89]] >>= gP[11], II[gP[90]] -= gP[11])
                        } while (II[gP[90]] > gP[7]);
                        II[gP[39]] = -gP[2]
                      } return II[gP[39]] > -gP[2] && II[gP[10]].push((II[-gP[89]] | II[gP[39]] << II[gP[90]]) & gP[12]), wP(II[gP[10]])
                }

                function pI(...II) {
                  return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = JI(EP[II[gP[1]]]) : mP[II[gP[1]]]
                }

                function rI(...II) {
                  for (uP(II[gP[13]] = gP[2], II[gP[95]] = [], II[-gP[91]] = gP[1], II[gP[26]] = II[gP[1]].length, II[-gP[92]] = gP[18], II[gP[41]] = gP[18]); II[-gP[91]] < II[gP[26]];) uP(II[-gP[92]] = II[gP[1]].charCodeAt(II[-gP[91]]++), II[-gP[92]] >= gP[48] && II[-gP[92]] <= gP[93] && II[-gP[91]] < II[gP[26]] ? (II[gP[41]] = II[gP[1]].charCodeAt(II[-gP[91]]++), (II[gP[41]] & gP[94]) == gP[49] ? II[gP[95]].push(((II[-gP[92]] & gP[43]) << gP[47]) + (II[gP[41]] & gP[43]) + gP[45]) : (II[gP[95]].push(II[-gP[92]]), II[-gP[91]]--)) : II[gP[95]].push(II[-gP[92]]));
                  return II[gP[95]]
                }

                function mI(...JI) {
                  for (uP(JI[gP[13]] = gP[2], JI[gP[73]] = JI[gP[1]].length, JI[gP[0]] = -gP[2], JI[-gP[84]] = gP[18], JI[gP[10]] = ""); ++JI[gP[0]] < JI[gP[73]];) JI[-gP[84]] = JI[gP[1]][JI[gP[0]]], JI[-gP[84]] > gP[96] && uP(JI[-gP[84]] -= gP[45], JI[gP[10]] += II[gP[2]](JI[-gP[84]] >>> gP[47] & gP[43] | gP[48]), JI[-gP[84]] = gP[49] | JI[-gP[84]] & gP[43]), JI[gP[10]] += II[gP[2]](JI[-gP[84]]);
                  return JI[gP[10]]
                }

                function EI(...II) {
                  if (II[gP[13]] = gP[2], II[gP[1]] >= gP[48] && II[gP[1]] <= gP[97]) {
                    function JI(...II) {
                      for (uP(II[gP[13]] = gP[2], II[gP[15]] = 'uLsPotUmjCBXYNkZfpJdg<Rv5;/G>n&w1FM%27})We!,blD^IS]6?AK"c|T0@:O`{9qx#yEz$4ia3+r._~h[H*V=Q(8', II[gP[51]] = "" + (II[gP[1]] || ""), II[gP[4]] = II[gP[51]].length, II[gP[10]] = [], II[gP[8]] = gP[1], II[gP[21]] = gP[1], II[gP[7]] = -gP[2]), II[gP[11]] = gP[1]; II[gP[11]] < II[gP[4]]; II[gP[11]]++)
                        if (II[gP[98]] = II[gP[15]].indexOf(II[gP[51]][II[gP[11]]]), II[gP[98]] !== -gP[2])
                          if (II[gP[7]] < gP[1]) II[gP[7]] = II[gP[98]];
                          else {
                            uP(II[gP[7]] += II[gP[98]] * gP[27], II[gP[8]] |= II[gP[7]] << II[gP[21]], II[gP[21]] += (II[gP[7]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                            do {
                              uP(II[gP[10]].push(II[gP[8]] & gP[12]), II[gP[8]] >>= gP[11], II[gP[21]] -= gP[11])
                            } while (II[gP[21]] > gP[7]);
                            II[gP[7]] = -gP[2]
                          } return II[gP[7]] > -gP[2] && II[gP[10]].push((II[gP[8]] | II[gP[7]] << II[gP[21]]) & gP[12]), wP(II[gP[10]])
                    }

                    function iI(...II) {
                      return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = JI(EP[II[gP[1]]]) : mP[II[gP[1]]]
                    }
                    throw Error(iI(133) + iI(134) + iI(135) + II[gP[1]].toString(gP[99]).toUpperCase() + (iI(gP[3]) + iI(137) + iI(138) + iI(gP[28])))
                  }
                }

                function gI(...JI) {
                  return JI[gP[13]] = gP[14], II[gP[2]](JI[gP[1]] >> JI[gP[2]] & gP[20] | gP[54])
                }

                function wI(...JI) {
                  return JI[gP[13]] = gP[2], (JI[gP[1]] & gP[100]) == gP[1] ? II[gP[2]](JI[gP[1]]) : (JI[gP[15]] = "", (JI[gP[1]] & gP[101]) == gP[1] ? JI[gP[15]] = II[gP[2]](JI[gP[1]] >> gP[21] & gP[55] | gP[64]) : (JI[gP[1]] & gP[102]) == gP[1] ? uP(EI(JI[gP[1]]), JI[gP[15]] = II[gP[2]](JI[gP[1]] >> gP[23] & gP[56] | gP[69]), JI[gP[15]] += gI(JI[gP[1]], gP[21])) : (JI[gP[1]] & gP[103]) == gP[1] && uP(JI[gP[15]] = II[gP[2]](JI[gP[1]] >> gP[57] & gP[7] | gP[74]), JI[gP[15]] += gI(JI[gP[1]], gP[23]), JI[gP[15]] += gI(JI[gP[1]], gP[21])), JI[gP[15]] += II[gP[2]](JI[gP[1]] & gP[20] | gP[54]), JI[gP[15]])
                }

                function MI(...II) {
                  for (uP(II[gP[13]] = gP[2], II[gP[2]] = rI(II[gP[1]]), II[-gP[104]] = II[gP[2]].length, II[-gP[44]] = -gP[2], II[gP[10]] = gP[18], II[gP[105]] = ""); ++II[-gP[44]] < II[-gP[104]];) uP(II[gP[10]] = II[gP[2]][II[-gP[44]]], II[gP[105]] += wI(II[gP[10]]));
                  return II[gP[105]]
                }

                function uI() {
                  var JI;

                  function pI(...II) {
                    for (uP(II[gP[13]] = gP[2], II[gP[15]] = '2CjNWGODYmHoQVlITKFJZRESMqaBAkPtgULfphbinrXw>c&=s/|d?e}_!v;{%"1.y<)]5u*~60z897+,3(x[@4`#:$^', II[gP[0]] = "" + (II[gP[1]] || ""), II[gP[35]] = II[gP[0]].length, II[gP[34]] = [], II[-gP[107]] = gP[1], II[gP[29]] = gP[1], II[gP[39]] = -gP[2]), II[-gP[106]] = gP[1]; II[-gP[106]] < II[gP[35]]; II[-gP[106]]++)
                      if (II[gP[51]] = II[gP[15]].indexOf(II[gP[0]][II[-gP[106]]]), II[gP[51]] !== -gP[2])
                        if (II[gP[39]] < gP[1]) II[gP[39]] = II[gP[51]];
                        else {
                          uP(II[gP[39]] += II[gP[51]] * gP[27], II[-gP[107]] |= II[gP[39]] << II[gP[29]], II[gP[29]] += (II[gP[39]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                          do {
                            uP(II[gP[34]].push(II[-gP[107]] & gP[12]), II[-gP[107]] >>= gP[11], II[gP[29]] -= gP[11])
                          } while (II[gP[29]] > gP[7]);
                          II[gP[39]] = -gP[2]
                        } return II[gP[39]] > -gP[2] && II[gP[34]].push((II[-gP[107]] | II[gP[39]] << II[gP[29]]) & gP[12]), wP(II[gP[34]])
                  }

                  function rI(...II) {
                    return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = pI(EP[II[gP[1]]]) : mP[II[gP[1]]]
                  }
                  if (II[-gP[108]] >= II[gP[4]]) throw Error(iI(gP[26]));
                  if (uP(JI = II[gP[34]][II[-gP[108]]] & gP[12], II[-gP[108]]++), (JI & gP[64]) == gP[54]) return JI & gP[20];
                  throw Error(rI(gP[77]))
                }

                function xI() {
                  var JI, pI, rI, mI, gI;

                  function wI(...II) {
                    for (uP(II[gP[13]] = gP[2], II[gP[2]] = '3[(1&_,8u5x{7>4c!~9mdgIzSQynCNKBArX|aq"$Z?EM6TtYb/%]Ow}+os0)H2@D:kU.Rvj#=i^*GVF<fhel`JLW;Pp', II[-gP[109]] = "" + (II[gP[1]] || ""), II[gP[4]] = II[-gP[109]].length, II[gP[34]] = [], II[gP[110]] = gP[1], II[gP[29]] = gP[1], II[gP[7]] = -gP[2]), II[-gP[55]] = gP[1]; II[-gP[55]] < II[gP[4]]; II[-gP[55]]++)
                      if (II[gP[98]] = II[gP[2]].indexOf(II[-gP[109]][II[-gP[55]]]), II[gP[98]] !== -gP[2])
                        if (II[gP[7]] < gP[1]) II[gP[7]] = II[gP[98]];
                        else {
                          uP(II[gP[7]] += II[gP[98]] * gP[27], II[gP[110]] |= II[gP[7]] << II[gP[29]], II[gP[29]] += (II[gP[7]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                          do {
                            uP(II[gP[34]].push(II[gP[110]] & gP[12]), II[gP[110]] >>= gP[11], II[gP[29]] -= gP[11])
                          } while (II[gP[29]] > gP[7]);
                          II[gP[7]] = -gP[2]
                        } return II[gP[7]] > -gP[2] && II[gP[34]].push((II[gP[110]] | II[gP[7]] << II[gP[29]]) & gP[12]), wP(II[gP[34]])
                  }

                  function MI(II) {
                    return typeof mP[II] === gP[17] ? mP[II] = wI(EP[II]) : mP[II]
                  }
                  if (uP(JI = void 0, pI = void 0, rI = void 0, mI = void 0, gI = void 0), II[-gP[108]] > II[gP[4]]) {
                    function xI(...II) {
                      for (uP(II[gP[13]] = gP[2], II[gP[15]] = '1sGMUiTJOwz$x03(I|gaFcudf^PXo":6_W4Ht{N&#]n9VeY5v.yA,l+`8}!Zkm)=2~@B/CLRr>h%Sb<7pQjE*;DK?q[', II[gP[14]] = "" + (II[gP[1]] || ""), II[gP[35]] = II[gP[14]].length, II[gP[34]] = [], II[-gP[56]] = gP[1], II[gP[29]] = gP[1], II[gP[7]] = -gP[2]), II[-gP[111]] = gP[1]; II[-gP[111]] < II[gP[35]]; II[-gP[111]]++)
                        if (II[gP[89]] = II[gP[15]].indexOf(II[gP[14]][II[-gP[111]]]), II[gP[89]] !== -gP[2])
                          if (II[gP[7]] < gP[1]) II[gP[7]] = II[gP[89]];
                          else {
                            uP(II[gP[7]] += II[gP[89]] * gP[27], II[-gP[56]] |= II[gP[7]] << II[gP[29]], II[gP[29]] += (II[gP[7]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                            do {
                              uP(II[gP[34]].push(II[-gP[56]] & gP[12]), II[-gP[56]] >>= gP[11], II[gP[29]] -= gP[11])
                            } while (II[gP[29]] > gP[7]);
                            II[gP[7]] = -gP[2]
                          } return II[gP[7]] > -gP[2] && II[gP[34]].push((II[-gP[56]] | II[gP[7]] << II[gP[29]]) & gP[12]), wP(II[gP[34]])
                    }

                    function kI(...II) {
                      return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = xI(EP[II[gP[1]]]) : mP[II[gP[1]]]
                    }
                    throw Error(kI(gP[81]))
                  }
                  if (II[-gP[108]] == II[gP[4]]) return gP[79];
                  if (uP(JI = II[gP[34]][II[-gP[108]]] & gP[12], II[-gP[108]]++), (JI & gP[54]) == gP[1]) return JI;
                  if ((JI & gP[69]) == gP[64]) {
                    if (uP(pI = uI(), gI = (JI & gP[55]) << gP[21] | pI), gI >= gP[54]) return gI;
                    throw Error(iI(gP[113]))
                  }
                  if ((JI & gP[74]) == gP[69]) {
                    if (uP(pI = uI(), rI = uI(), gI = (JI & gP[56]) << gP[23] | pI << gP[21] | rI), gI >= gP[112]) return EI(gI), gI;
                    throw Error(iI(gP[113]))
                  }
                  if ((JI & gP[114]) == gP[74] && (uP(pI = uI(), rI = uI(), mI = uI(), gI = (JI & gP[7]) << gP[57] | pI << gP[23] | rI << gP[21] | mI), gI >= gP[45] && gI <= gP[115])) return gI;
                  throw Error(MI(144))
                }

                function kI(JI) {
                  var iI, pI;
                  for (uP(II[gP[34]] = rI(JI), II[gP[4]] = II[gP[34]].length, II[-gP[108]] = gP[1], iI = [], pI = void 0);
                    (pI = xI()) !== gP[79];) iI.push(pI);
                  return mI(iI)
                }
                II[gP[13]] = gP[2], II[gP[2]] = String.fromCharCode, uP(II[gP[34]] = gP[18], II[gP[4]] = gP[18], II[-gP[108]] = gP[18]), uP(II[gP[1]].version = pI(145), II[gP[1]].encode = MI, II[gP[1]].decode = kI)
              }(typeof exports === iI(gP[83]) + iI(147) ? this.utf8 = {} : exports)
            }(), parseInt(JI[iI(148)](II[gP[1]] * gP[11], II[gP[1]] * gP[11] + gP[11]), gP[99])
          }))
        };
      uP(Qe = (...II) => (II[gP[13]] = gP[2], II[gP[1]] >= JI), Ue = (...II) => {
        function JI(...II) {
          return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = function(II) {
            var JI, iI, pI, rI, mI, EI, gI;
            for (uP(JI = "" + (II || ""), iI = JI.length, pI = [], rI = gP[1], mI = gP[1], EI = -gP[2]), gI = gP[1]; gI < iI; gI++) {
              var wI = 'x/=.L`N}wv*h~9uc50:lmz%j2ZRE#pf<3o74t&S,^FUK$ygi6@!Vqe>+X;[as1(WGn?IQ]kDOHJMCb{PY8_BrA|"dT)'.indexOf(JI[gI]);
              if (wI !== -gP[2])
                if (EI < gP[1]) EI = wI;
                else {
                  uP(EI += wI * gP[27], rI |= EI << mI, mI += (EI & gP[30]) > gP[31] ? gP[32] : gP[33]);
                  do {
                    uP(pI.push(rI & gP[12]), rI >>= gP[11], mI -= gP[11])
                  } while (mI > gP[7]);
                  EI = -gP[2]
                }
            }
            return EI > -gP[2] && pI.push((rI | EI << mI) & gP[12]), wP(pI)
          }(EP[II[gP[1]]]) : mP[II[gP[1]]]
        }
        II[gP[13]] = gP[14], JI(149) in MP && function(...II) {
          II[gP[13]] = gP[1];
          const JI = require("big-integer");
          uP(II[gP[0]] = class {
            static randomPrime(II) {
              const iI = JI.one.shiftLeft(II - gP[2]),
                pI = JI.one.shiftLeft(II).prev();
              for (; gP[119];) {
                let II = JI.randBetween(iI, pI);
                if (II.isProbablePrime(256)) return II
              }
            }
            static generate(...II) {
              II[gP[13]] = gP[2];
              const iI = JI(65537);
              let pI, rI;
              II[gP[15]] = gP[18];
              do {
                uP(pI = this.randomPrime(II[gP[1]] / gP[14]), rI = this.randomPrime(II[gP[1]] / gP[14]), II[gP[15]] = JI.lcm(pI.prev(), rI.prev()))
              } while (JI.gcd(iI, II[gP[15]]).notEquals(gP[2]) || pI.minus(rI).abs().shiftRight(II[gP[1]] / gP[14] - gP[116]).isZero());
              return {
                e: iI,
                n: pI.multiply(rI),
                d: iI.modInv(II[gP[15]])
              }
            }
            static encrypt(...II) {
              return II[gP[13]] = gP[35], JI(II[gP[1]]).modPow(II[gP[14]], II[gP[2]])
            }
            static decrypt(...II) {
              return II[gP[13]] = gP[35], JI(II[gP[1]]).modPow(II[gP[2]], II[gP[14]])
            }
            static encode(...II) {
              II[gP[13]] = gP[2];
              const iI = II[gP[1]].split("").map((II => II.charCodeAt())).join("");
              return JI(iI)
            }
            static decode(...II) {
              II[gP[13]] = gP[2];
              const JI = II[gP[1]].toString();
              II[gP[2]] = "";
              for (let iI = gP[1]; iI < JI.length; iI += gP[14]) {
                let pI = Number(JI.substr(iI, gP[14]));
                pI <= gP[76] ? (II[gP[2]] += String.fromCharCode(Number(JI.substr(iI, gP[35]))), iI++) : II[gP[2]] += String.fromCharCode(pI)
              }
              return II[gP[2]]
            }
          }, module.exports = II[gP[0]])
        }();
        const iI = crypto[JI(150) + JI(151) + JI(152)](new Uint8Array(ze)),
          pI = Re[gP[10]][JI(153) + JI(154)](II[gP[2]], {
            [JI(155)]: gP[2]
          });
        ve(rI(II[gP[1]]), iI, gP[2], pI);
        const mI = new Uint8Array(ze + pI[JI(156)]);
        return uP(mI[JI(gP[117])](iI), mI[JI(gP[117])](pI, ze)), mI
      }, le = (...II) => {
        function JI(...II) {
          return II[gP[13]] = gP[2], typeof mP[II[gP[1]]] === gP[17] ? mP[II[gP[1]]] = function(...II) {
            for (uP(II[gP[13]] = gP[2], II[gP[2]] = 'Tx5*P_^u6riW)sEqt|dekDM{mCo.+L"YB&G#fzHyX:I=lc(O91aQjRFh>v<23`,7!%J04U8?g]ZA$p[~Sbwn/@K};NV', II[gP[0]] = "" + (II[gP[1]] || ""), II[gP[35]] = II[gP[0]].length, II[gP[34]] = [], II[gP[41]] = gP[1], II[gP[67]] = gP[1], II[gP[95]] = -gP[2]), II[gP[61]] = gP[1]; II[gP[61]] < II[gP[35]]; II[gP[61]]++)
              if (II[gP[62]] = II[gP[2]].indexOf(II[gP[0]][II[gP[61]]]), II[gP[62]] !== -gP[2])
                if (II[gP[95]] < gP[1]) II[gP[95]] = II[gP[62]];
                else {
                  uP(II[gP[95]] += II[gP[62]] * gP[27], II[gP[41]] |= II[gP[95]] << II[gP[67]], II[gP[67]] += (II[gP[95]] & gP[30]) > gP[31] ? gP[32] : gP[33]);
                  do {
                    uP(II[gP[34]].push(II[gP[41]] & gP[12]), II[gP[41]] >>= gP[11], II[gP[67]] -= gP[11])
                  } while (II[gP[67]] > gP[7]);
                  II[gP[95]] = -gP[2]
                } return II[gP[95]] > -gP[2] && II[gP[34]].push((II[gP[41]] | II[gP[95]] << II[gP[67]]) & gP[12]), wP(II[gP[34]])
          }(EP[II[gP[1]]]) : mP[II[gP[1]]]
        }
        if (II[gP[13]] = gP[14], II[gP[2]][JI(158)] < ze) throw new Error(iI);
        const pI = new Uint8Array(II[gP[2]][JI(gP[118])](ze));
        ve(rI(II[gP[1]]), II[gP[2]][JI(gP[118])](gP[1], ze), gP[2], pI);
        const mI = new(Re[gP[10]][JI(gP[16]) + gP[8]])({
          [JI(161)]: gP[119]
        });
        if (mI[JI(gP[75])](pI), mI[JI(163)] || !mI[JI(gP[44])]) throw new Error(iI);
        return mI[JI(165)]
      })
    })();
    var xP = iI(42762);
    let kP;
    var eP, PP;
    const DP = [1, 2, 0, "h", 124, "i", 112, 5, 6, 4, 8, 255, "length", "b", 176, 3, 236, "e", "undefined", void 0, "d", 79, "a", 63, "fromCodePoint", 7, 12, "push", 53, 37, 169, 91, "c", 219, 188, 62, 8191, 88, 13, 14, 231, 128, 111, !1, !0, 108, 9, 80, 47, null, 170, 135, "ux", 109, 110, 186, 45, 86, "f", 105, 106, 107, "version"];

    function LP(...II) {
      return II[DP[12]] = DP[0], typeof mD !== DP[18] && mD ? (new mD).decode(new ED(II[DP[2]])) : typeof gD !== DP[18] && gD ? gD.from(II[DP[2]]).toString("utf-8") : uD(II[DP[2]])
    }

    function XP() {}

    function HP() {
      HP = function() {}
    }

    function qP(II) {
      const JI = [];
      for (const iI of Object.keys(II)) {
        const pI = II[iI];
        for (const II of Object.keys(pI)) JI.push({
          Gi: iI,
          name: II,
          ...pI[II]
        })
      }
      return JI
    }
    HP(eP = {}, PP = ['(2V9oVArJCd@|OJ_bnA",Io8x?Y<Hy?U,BBo]tK+>j_oaaCriIAv__:', "rVLo]2ZiygkNi", "%)h2J|:G7f&7/W%au6bBec.3Gg,GAwou:.|zU", "50&^g%wiE5((YL,@^GGJVNWP<5(", "<$7Tr<M+;T", '5Vtv|b/s6hQ=Va"uJVrU+<Y*ZVdSyO0ve6PzZn:', "v8rPI|Jj3?@(WJxr5lVzyScQqhPo>(D", "M8OZ>56II.m+e4Ba?hkJ)o7f|T}I4!}QSmV]m%_S2hz(i", '`2y[V8!!?fs~EU[Ajf=F"yp{#.=3V9q@L5;]=!$j"6#)Tm', "u0;NdJ:kTXWO@4hdF1mZ(", '4FO%Bq7(vYS$+yd_ynpXL~H3i~hBqw@PLf#Pg@vHz)"8zU"a{1LqzcxO', "P6mXoy.+AYE=QleA3Cj]e^$S%*{S.J@(!_#Fp@+IRFJ9|1Qdlm+h", "D<CH}5E`ugH*%yJdSn.E)o)i", "&J6F68Rf~6=pZW0@:FLo_,}0K,i2rmv{zhSHxSQI~,y4M!Y", "s$Wv|SRfd~uoL&F{L[0z<@1TR.dY*4L?", "11:hzFI{ujY*Q&I_,JGWA<:", "knodqt~Pgh%xAj/z._62[rzTPc<=qjvAA0Y]0cQ{ADk4HaeAz~K[Co}i", "F6(B@=BEHj", "WFdhG~&g6hu@uO*v$DZqU+:", ",C[B.!03c6}NkGa4^Db2_sTE8.&C>.A1QJ}EnZ><{?l]QW", 'h8`v:*v5"6uz#%]{uCT#!c,rpgb.YL', "wYqTXSdb$)gzRjQ?0h+$XSNkeY", "Id}hQ<<f3?gTi", "#KUvenv{g~sG2yg!eD[h", "b4S]lI#v+`z|aYh4)1.Ed^trL", "YI!N7ya(wcY%qjMzalYde$<PiI`(84g!D5Sq,G]v$)/p>m=1tc3N&y;(W", "|GO2XNg(6.b3{75zL`7T)a_+Q)w", "vJh%D]H}Kc<Gg.6P:FsWe^:", "c64[%!|jx?XU?Y]{:.3XL!XP25f]T.R!ZV{vW!?3=`", "W5BHoy^*Jj+zEU(@Afovard+PI]Ie4z0<2#[(", "X8e3NV:k:~/4I7<P", "K_vXD5r*bf&|e1ZaW<cX|NQ{+.m7x_H4]nUX", "[5t3,7t@{f/g*4?UEBnXH3TTpgR{NStU#l]zZl_{,6$$)!ua+dc[oV|QB?~", "QC)FlI7().P]0O", "?809uF&O.`q`gU6A!lvXVlt*rCvldqev35>B/+dv*Yz", "L5jN)5%88R+RHaaaAfJW", "!0tqcu_+KDtN)&sUQ_fXv", "LW~vikW!,*zobb]vH`uW", "o)%$Ll;O7?rlM~j", 'A2}9A""vhY*D>{P)5l1[jSR=zYbDH7"4d8Y#W]wSwc|3s!T', "F)72n_rr[~sND.CzR0<L{=&T:M", "<0jXr<x*hCGGU+B_;@ENM50vrCr{9%*z,6sW4", "iInHF@03,*j|,%Ku&i", '|Vuh3ZvQbFAS=W%1hvvHxS"i', "empT{c9Quji2|G+ug2dFQ,(PHC*", '3lS]c@aEI,/TUa4{0NB]U{I"w39oPwTdd5qv@^tN{5cWKGezS)8W', '2JO"@rDQ25Q', 'I@K[u{#"wcZi9W', "96p1q2yHg`4", '7clFh~Q?4)L7<Ugvp2sJp|mQV3H2S!#!z6[h(J?{Bj"GgUdAihi^awv"M?', '<h"v$]?3V`P%8GFr', '^DvH[En?Xc<3|YGa8@!X`E_+RI~ZV_j?SndEW8N@a*oia_MU"@sHYl>Ncc3', '[_&hA,n+eYj")wo?x1PWN!zg;Yz*F_?U=VsJsq?3833', "4hL]Z]Y8tg7ZV*mP_0&F4oS0&MlR=J[`uh+$37XE#~xd07Mz%<}9}n:", '6mIEq"0Hg5kZ.Yj?JYK%k#yiRhhlZ%p`9hd9I8z`o)_', "]mLHH|2?K65", "T9}$6~[O", "<2wHP$%NcD^8)&hu2mOU(", "[B8Hn7RfH", "mhOUS~,EAC`_t{xQO5.o3tqrqh]", "tm$2d{;gh]$=!U{(yz72DqD4^`CUDY<)~VcNdEIv.fnl~.V!o)fvVt.i", "_2[U?br*W", "Vh12EII+Ej?m27CUZ4+Eg%20<h", 'cVIWn"Gk3j]Y={w0p@|W]|N8*Y+(S%V)', '"<[F4sb5kgVHly[(xrKZJqR8SF@SW%9u4v,F>EwvxjbLKa[`xFX[ssGfn3@oi', "r0kWDNG(*C", 'tm#2pNm"c60|&m2zdrQB28N@?gTwYL#d<<Bh', ")~LoPsaPqfvj@wg!|YCZe^]{~D2,Z%xz3B4UYoZQ<?", "9fSHuwqk+M7py.L_", "5)QBp%RB;3<IwWEUv.O", "^D*T?b5{O~sq<m", '?81v"ygk2?', ")8,hR!n5QCgDb~?@qlKNi8]j`F3$i", "[mVHXV**6hRTd1,Qk$xzB!f(gIrlTmTajrT#p]/s7~9$=+`CkA~X", "Y~2[%~X`nc2(_&Y", "WR8$Old{&.%8Da_?BJ?NB|h3Bgj_octzf9Zz32g8ccWh)%Y", 'T[yZ;7w{wc*[uO~{"cO2Ps]0ND6zH1]@5laW@Fu?Ac1m<UXa=4!X,|svo,[', "JAqUuF9?!gXX)!ez6Vah3%CEN6JD|OP{%:", 'wl3WsEc{i`ep!m$1EB:h~8W(w3Y]nWu(Kv*2Ps=B9If"jl7@Ci', "I<:UI@R8c)=xqj{P9_FH(a:", '[K|EA=L"46`jObg!L9zv4rBG9.', "ldwH@=ef8If7B_3{+58H*tr8)~Jipa[!:rO", "=Ym[cGQ{nTf<*95vBJ+z4yn{]*@|ucR)E:", "rFIE75H3H*l$qwRP|4vHfyzgagSzi", "mWI$rId5b~>Z+y]vBNQP&o2QYRJxi!Fz@h|z*~]+WhE$t+(z", "P<tZ|JsQ2hOUK740kn{v|!K{HjF`&Jkx0i", "5cm[INgf^`2{h%Ez)2Md.bni2F3W*jm)18r$wuLQ&MCSM_{dCJIo<%/0&`", '~1"T+_}H,*+(Xbz0r2ovi!oE^`pIWySd@F52.]Z2w3!l?Oc!:~U[a7AO', "m5{N:kqOeD<4?Of16ljo1s+Im?", "ecWdho++Z`i6D1[v10!X.o:", 'oBazb#d+(Cs4DYDaXfhP1E,`@h",[c9r)2RTJSLi', 'rmCXXaL3?g5{U1u4D`0E0EA(ZV"{=+6_60#B1o[(A)bD;mb1>:', "w6;]2I1(hV@mG4X?c1Sd@wzPl3;HI7t@$_=FCaBEQY1", 'I_(Fi%|Hq?Xwry"1Avm', ")F*Zh5#5LFhFrcN1%:", "]VcT5~cj*Y!RH1]v<V`[_c}H^cc", 'w)aH9tK{SF:"#9Jdl2<qh]o8&.*9p7>Asn?v+u8O=5j0K1T', 'dF(Pj]=kV`dSa9p`pAh"%bYEh*NZ"y4zg$_X4$q*c6"NFwfa,@IWLN%*ACNpi', "Z0cT)y2QdfEH4%f13FpLd^zkU)2=~(h`~JpqV3#QG*_EgUbu", 'Sd^Er$.3QV6$D.I0IrA"tn/inYKmi', '/C@"H|/i', "FPsa=cuS", "H8]>t[77", "e.*~%Cyi", 'Ih.K"%7i', "_iZ:Z", "Y8f/}Q<J", "kQ9:y13J", "?/+Tw", "kQ9:R%XJ", "vXoUz", "w(iTj81f", "q>~P%%Gf", "v8uBDI>N", "v9jn", "{8Y{@4mT{o", "{84t|]<J", "{(!T", ";[?aO<8J", "{(7U"]), HP(rD = function(...II) {
      HP(II[DP[12]] = DP[2], II[DP[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], II[DP[13]] = DP[19], II[DP[14]] = []);
      try {
        HP(II[DP[13]] = Object, II[DP[14]][DP[27]]("".__proto__.constructor.name))
      } catch (PP) {}
      II: for (II[DP[15]] = DP[2]; II[DP[15]] < II[DP[16]][DP[12]]; II[DP[15]]++) try {
        for (II[DP[13]] = II[DP[16]][II[DP[15]]](), II[DP[17]] = DP[2]; II[DP[17]] < II[DP[14]][DP[12]]; II[DP[17]]++)
          if (typeof II[DP[13]][II[DP[14]][II[DP[17]]]] === DP[18]) continue II;
        return II[DP[13]]
      } catch (PP) {}
      return II[DP[13]] || this
    }() || {}, mD = rD.TextDecoder, ED = rD.Uint8Array, gD = rD[DP[52]], wD = rD.String || String, MD = rD.Array || Array, uD = function(...II) {
      return HP(II[DP[12]] = DP[2], II[DP[28]] = new MD(DP[41]), II[DP[29]] = wD[DP[24]] || wD.fromCharCode, II[DP[1]] = []),
        function(...JI) {
          for (HP(JI[DP[12]] = DP[0], JI[DP[22]] = DP[19], JI[-DP[21]] = DP[19], JI[DP[15]] = JI[DP[2]][DP[12]], II[DP[1]][DP[12]] = DP[2]), JI[DP[20]] = DP[2]; JI[DP[20]] < JI[DP[15]];) HP(JI[-DP[21]] = JI[DP[2]][JI[DP[20]]++], JI[-DP[21]] <= 127 ? JI[DP[22]] = JI[-DP[21]] : JI[-DP[21]] <= 223 ? JI[DP[22]] = (31 & JI[-DP[21]]) << DP[8] | JI[DP[2]][JI[DP[20]]++] & DP[23] : JI[-DP[21]] <= 239 ? JI[DP[22]] = (15 & JI[-DP[21]]) << DP[26] | (JI[DP[2]][JI[DP[20]]++] & DP[23]) << DP[8] | JI[DP[2]][JI[DP[20]]++] & DP[23] : wD[DP[24]] ? JI[DP[22]] = (JI[-DP[21]] & DP[25]) << 18 | (JI[DP[2]][JI[DP[20]]++] & DP[23]) << DP[26] | (JI[DP[2]][JI[DP[20]]++] & DP[23]) << DP[8] | JI[DP[2]][JI[DP[20]]++] & DP[23] : (JI[DP[22]] = DP[23], JI[DP[20]] += DP[15]), II[DP[1]][DP[27]](II[DP[28]][JI[DP[22]]] || (II[DP[28]][JI[DP[22]]] = II[DP[29]](JI[DP[22]]))));
          return II[DP[1]].join("")
        }
    }()), (() => {
      function II(...II) {
        return II[DP[12]] = DP[0], typeof eP[II[DP[2]]] === DP[18] ? eP[II[DP[2]]] = function(...II) {
          for (HP(II[DP[12]] = DP[0], II[DP[22]] = 'uiPEgXKRGov4|6jA:cFUh]5+Dsk[(a<p/8SZ_Tn).fd"*3IYWBbL>7$r&`?e@x2y!wtMqV=0Hm~z#lC}ON%,Q;^{19J', II[DP[40]] = "" + (II[DP[2]] || ""), II[-DP[10]] = II[DP[40]].length, II[DP[9]] = [], II[DP[17]] = DP[2], II[DP[8]] = DP[2], II[DP[41]] = -DP[0]), II[DP[10]] = DP[2]; II[DP[10]] < II[-DP[10]]; II[DP[10]]++)
            if (II[DP[0]] = II[DP[22]].indexOf(II[DP[40]][II[DP[10]]]), II[DP[0]] !== -DP[0])
              if (II[DP[41]] < DP[2]) II[DP[41]] = II[DP[0]];
              else {
                HP(II[DP[41]] += II[DP[0]] * DP[31], II[DP[17]] |= II[DP[41]] << II[DP[8]], II[DP[8]] += (II[DP[41]] & DP[36]) > DP[37] ? DP[38] : DP[39]);
                do {
                  HP(II[DP[9]].push(II[DP[17]] & DP[11]), II[DP[17]] >>= DP[10], II[DP[8]] -= DP[10])
                } while (II[DP[8]] > DP[25]);
                II[DP[41]] = -DP[0]
              } return II[DP[41]] > -DP[0] && II[DP[9]].push((II[DP[17]] | II[DP[41]] << II[DP[8]]) & DP[11]), LP(II[DP[9]])
        }(PP[II[DP[2]]]) : eP[II[DP[2]]]
      }
      II(103) in XP && function(...II) {
        HP(II[DP[12]] = DP[2], II[DP[20]] = function(...JI) {
          return JI[DP[12]] = DP[1], II[-DP[42]]({}, JI[DP[2]], JI[DP[0]])
        }, II[-DP[42]] = function(JI, iI, pI) {
          var rI, mI, EI, gI = {};
          if (JI[iI + pI] !== DP[19]) return JI[iI + pI];
          if (iI === pI) return DP[44];
          for (rI = DP[2]; rI < iI.length; rI++) gI[iI[rI]] === DP[19] && (gI[iI[rI]] = DP[2]), gI[pI[rI]] === DP[19] && (gI[pI[rI]] = DP[2]), HP(gI[iI[rI]]++, gI[pI[rI]]--);
          for (mI in gI)
            if (gI[mI] !== DP[2]) return JI[iI + pI] = DP[43], DP[43];
          for (EI = DP[0]; EI < iI.length; EI++)
            if (II[-DP[42]](JI, iI.substr(DP[2], EI), pI.substr(DP[2], EI)) && II[-DP[42]](JI, iI.substr(EI), pI.substr(EI)) || II[-DP[42]](JI, iI.substr(DP[2], EI), pI.substr(pI.length - EI)) && II[-DP[42]](JI, iI.substr(EI), pI.substr(DP[2], pI.length - EI))) return JI[iI + pI] = DP[44], DP[44];
          return JI[iI + pI] = DP[43], DP[43]
        }, console.log(II[DP[20]]))
      }(), kP = (...JI) => {
        function iI(...II) {
          return II[DP[12]] = DP[0], typeof eP[II[DP[2]]] === DP[18] ? eP[II[DP[2]]] = function(...II) {
            for (HP(II[DP[12]] = DP[0], II[DP[0]] = 'xfJHljpWTtUKm7Y(0^=CXo32euzZ}wL{:6|N.kB`@F#qc)<G~Pgi?%/1M>"$8D[nsOR9*_bQ5S&!ya],4dv+AVh;IEr', II[-DP[45]] = "" + (II[DP[2]] || ""), II[DP[32]] = II[-DP[45]].length, II[DP[20]] = [], II[DP[48]] = DP[2], II[DP[8]] = DP[2], II[DP[47]] = -DP[0]), II[DP[3]] = DP[2]; II[DP[3]] < II[DP[32]]; II[DP[3]]++)
              if (II[DP[46]] = II[DP[0]].indexOf(II[-DP[45]][II[DP[3]]]), II[DP[46]] !== -DP[0])
                if (II[DP[47]] < DP[2]) II[DP[47]] = II[DP[46]];
                else {
                  HP(II[DP[47]] += II[DP[46]] * DP[31], II[DP[48]] |= II[DP[47]] << II[DP[8]], II[DP[8]] += (II[DP[47]] & DP[36]) > DP[37] ? DP[38] : DP[39]);
                  do {
                    HP(II[DP[20]].push(II[DP[48]] & DP[11]), II[DP[48]] >>= DP[10], II[DP[8]] -= DP[10])
                  } while (II[DP[8]] > DP[25]);
                  II[DP[47]] = -DP[0]
                } return II[DP[47]] > -DP[0] && II[DP[20]].push((II[DP[48]] | II[DP[47]] << II[DP[8]]) & DP[11]), LP(II[DP[20]])
          }(PP[II[DP[2]]]) : eP[II[DP[2]]]
        }
        JI[DP[12]] = DP[0], II(104) in XP && function(...II) {
          var JI;
          HP(II[DP[12]] = DP[2], JI = function(...II) {
            HP(II[DP[12]] = DP[0], this.capacity = II[DP[2]], this.length = DP[2], this.map = {}, this.head = DP[49], this.tail = DP[49])
          }, JI.prototype.get = function(...II) {
            var JI;
            return HP(II[DP[12]] = DP[0], JI = this.map[II[DP[2]]]), JI ? (this.remove(JI), this.insert(JI.key, JI.val), JI.val) : -DP[0]
          }, JI.prototype.put = function(...II) {
            HP(II[DP[12]] = DP[1], this.map[II[DP[2]]] ? (this.remove(this.map[II[DP[2]]]), this.insert(II[DP[2]], II[DP[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(II[DP[2]], II[DP[0]])) : (this.insert(II[DP[2]], II[DP[0]]), this.length++))
          }, JI.prototype.remove = function(...II) {
            HP(II[DP[12]] = DP[0], II[DP[50]] = II[DP[2]].prev, II[DP[13]] = II[DP[2]].next), II[DP[13]] && (II[DP[13]].prev = II[DP[50]]), II[DP[50]] && (II[DP[50]].next = II[DP[13]]), this.head === II[DP[2]] && (this.head = II[DP[13]]), this.tail === II[DP[2]] && (this.tail = II[DP[50]]), delete this.map[II[DP[2]].key]
          }, JI.prototype.insert = function(...II) {
            HP(II[DP[12]] = DP[1], II[-DP[51]] = new List(II[DP[2]], II[DP[0]]), this.tail ? (this.tail.next = II[-DP[51]], II[-DP[51]].prev = this.tail, this.tail = II[-DP[51]]) : (this.tail = II[-DP[51]], this.head = II[-DP[51]]), this.map[II[DP[2]]] = II[-DP[51]])
          }, console.log(JI))
        }();
        const pI = Qk[DP[52]][iI(DP[59])](JI[DP[2]][iI(DP[60])], JI[DP[2]][iI(DP[61]) + iI(DP[45])], JI[DP[2]][iI(DP[53]) + iI(DP[54])]),
          rI = pI[iI(DP[53]) + iI(DP[54])] >= DP[9] ? pI[iI(DP[42]) + iI(DP[6])](DP[2]) : DP[49];
        if (rI === DP[49] || !(0, xP[DP[17]])(rI)) {
          function wI(...II) {
            for (HP(II[DP[12]] = DP[0], II[DP[22]] = '"cNJgUlTnB(|y;W9Ox+]5,QL@hw.R?6v}oDVK:$^ZF)`dA>b&X*mE#t~Sr{78_YPq%Ha=Ci4e[sj/0I!ukGzf3p12M<', II[DP[1]] = "" + (II[DP[2]] || ""), II[DP[15]] = II[DP[1]].length, II[DP[20]] = [], II[DP[7]] = DP[2], II[DP[58]] = DP[2], II[DP[57]] = -DP[0]), II[DP[55]] = DP[2]; II[DP[55]] < II[DP[15]]; II[DP[55]]++)
              if (II[-DP[56]] = II[DP[22]].indexOf(II[DP[1]][II[DP[55]]]), II[-DP[56]] !== -DP[0])
                if (II[DP[57]] < DP[2]) II[DP[57]] = II[-DP[56]];
                else {
                  HP(II[DP[57]] += II[-DP[56]] * DP[31], II[DP[7]] |= II[DP[57]] << II[DP[58]], II[DP[58]] += (II[DP[57]] & DP[36]) > DP[37] ? DP[38] : DP[39]);
                  do {
                    HP(II[DP[20]].push(II[DP[7]] & DP[11]), II[DP[7]] >>= DP[10], II[DP[58]] -= DP[10])
                  } while (II[DP[58]] > DP[25]);
                  II[DP[57]] = -DP[0]
                } return II[DP[57]] > -DP[0] && II[DP[20]].push((II[DP[7]] | II[DP[57]] << II[DP[58]]) & DP[11]), LP(II[DP[20]])
          }

          function MI(...II) {
            return II[DP[12]] = DP[0], typeof eP[II[DP[2]]] === DP[18] ? eP[II[DP[2]]] = wI(PP[II[DP[2]]]) : eP[II[DP[2]]]
          }
          return {
            [MI(113) + MI(114)]: DP[43],
            [DP[62]]: rI
          }
        }
        const mI = pI[iI(115)](DP[9]),
          EI = Qe(rI) ? le(rI, mI) : mI,
          gI = Qk[DP[52]][iI(DP[59])](EI[iI(DP[60])], EI[iI(DP[61]) + iI(DP[45])], EI[iI(DP[53]) + iI(DP[54])]);
        return {
          [iI(116) + iI(117)]: DP[44],
          [DP[62]]: rI,
          [iI(118) + iI(119)]: gI
        }
      }
    })();
    class hP extends Error {
      constructor(II) {
        super(`Unsupported recording format: header ${null!==II&&void 0!==II?II:"missing"}, reading v${xP.b.join(", v")}`), this.older = void 0, this.older = (0, xP.d)(II)
      }
    }
    const ZP = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      KP = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      yP = ["itemName", "amount", "position", "size", "attributes"],
      cP = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      nP = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "qk", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems"],
      CP = ["selectedSlotIndex", "slots"],
      FP = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function NP(II) {
      return Qk.ux.from(Uint8Array.from(II))
    }

    function AP(II) {
      return Array.from(II)
    }

    function VP(II, JI) {
      return {
        [II]: {
          x: JI
        }
      }
    }

    function bP(II) {
      if (null === II || "object" !== typeof II || Array.isArray(II)) return II;
      const JI = Object.keys(II);
      if (1 !== JI.length) return II;
      const iI = II[JI[0]];
      return null !== iI && "object" === typeof iI && !Array.isArray(iI) && "x" in iI ? iI.x : II
    }

    function WP(II, JI) {
      return void 0 === JI ? null : vk.has(II) ? null === JI ? null : JSON.stringify(JI) : JI
    }

    function GP(II, JI) {
      return null === JI && vk.has(II) ? null : "string" === typeof JI && vk.has(II) ? JSON.parse(JI) : JI
    }

    function jP(II, JI, iI) {
      return (0, eJ.G)(iI) ? null : VP(II, WP(JI, iI))
    }

    function oP(II, JI) {
      return (0, eJ.G)(JI) ? null : GP(II, bP(JI))
    }

    function fP(II) {
      const JI = {};
      for (const iI in II) {
        const pI = II[iI];
        JI[iI] = void 0 === pI ? null : pI
      }
      return JI
    }

    function sP(II) {
      const JI = {};
      for (const iI in II) {
        const pI = II[iI];
        null !== pI && void 0 !== pI && (JI[iI] = pI)
      }
      return JI
    }

    function tP(II, JI) {
      return Object.prototype.hasOwnProperty.call(II, JI)
    }

    function SP(II, JI) {
      const iI = {};
      for (const pI in II) {
        const rI = II[pI];
        iI[pI] = JI(rI)
      }
      return iI
    }

    function TP(II, JI, iI) {
      const pI = [];
      for (let rI = 0; rI < JI.length; rI++) {
        const mI = JI[rI];
        tP(II, mI) && pI.push({
          i: rI,
          v: iI(mI, II[mI])
        })
      }
      return pI
    }

    function dP(II, JI, iI) {
      const pI = {};
      for (const rI of II) {
        const II = JI[rI.i];
        void 0 !== II ? pI[II] = iI(II, rI.v) : console.error(`Unknown Partial field index ${rI.i}`)
      }
      return pI
    }

    function aP(II, JI) {
      return (0, eJ.G)(JI) ? null : "qk" === II ? function(II) {
        return VP(pe, TP(II, cP, ((II, JI) => jP(Ke[II], II, JI))))
      }(JI) : jP(Ze[II], II, JI)
    }

    function OP(II, JI) {
      return (0, eJ.G)(JI) ? null : "qk" === II ? function(II) {
        return (0, eJ.G)(II) ? null : dP(II, cP, oP)
      }(bP(JI)) : oP(II, JI)
    }

    function YP(II) {
      const {
        type: JI,
        ...iI
      } = II, pI = {};
      for (const EI in iI) {
        const II = iI[EI];
        pI[EI] = WP(EI, II)
      }
      if ("chunkAdded" === JI || "chunkRemoved" === JI) pI.rle = NP(pI.rle);
      else if ("playSound" === JI) {
        const II = pI.Qp;
        pI.Qp = (0, eJ.G)(II) ? null : fP(II)
      } else if ("customKillfeed" === JI) {
        var rI, mI;
        pI.killer = fP(null !== (rI = pI.killer) && void 0 !== rI ? rI : {}), pI.victim = fP(null !== (mI = pI.victim) && void 0 !== mI ? mI : {})
      }
      return {
        [JI]: pI
      }
    }

    function RP(II) {
      const JI = Object.keys(II)[0],
        iI = II[JI],
        pI = {};
      for (const EI in iI) {
        const II = iI[EI];
        pI[EI] = GP(EI, II)
      }
      if ("chunkAdded" === JI || "chunkRemoved" === JI) pI.rle = AP(pI.rle);
      else if ("playSound" === JI) {
        const II = pI.Qp;
        pI.Qp = (0, eJ.G)(II) ? null : sP(II)
      } else if ("customKillfeed" === JI) {
        var rI, mI;
        pI.killer = sP(null !== (rI = pI.killer) && void 0 !== rI ? rI : {}), pI.victim = sP(null !== (mI = pI.victim) && void 0 !== mI ? mI : {})
      } else "animateEntity" === JI && function(II) {
        const JI = null === II || void 0 === II ? void 0 : II.Zi;
        if ((0, eJ.G)(JI)) return;
        for (const iI in JI) JI[iI].scale ??= []
      }(pI.animationScript);
      return {
        type: JI,
        ...pI
      }
    }

    function QP(II) {
      var JI, iI;
      return (0, eJ.G)(II) ? null : {
        name: II.name,
        amount: null !== (JI = II.amount) && void 0 !== JI ? JI : null,
        attributes: JSON.stringify(null !== (iI = II.attributes) && void 0 !== iI ? iI : {})
      }
    }

    function UP(II) {
      if ((0, eJ.G)(II)) return null;
      const JI = II;
      return {
        name: JI.name,
        amount: JI.amount,
        attributes: JSON.parse(JI.attributes)
      }
    }

    function lP(II) {
      if ((0, eJ.G)(II)) return null;
      const JI = Array.isArray(II.slots),
        iI = TP(II, CP, ((II, JI) => {
          if ((0, eJ.G)(JI)) return null;
          if ("slots" === II) {
            const II = Array.isArray(JI) ? function(II) {
              const JI = {};
              for (let iI = 0; iI < II.length; iI++) JI[iI] = II[iI];
              return JI
            }(JI) : JI;
            return VP(Le, function(II) {
              const JI = {};
              for (const iI in II) {
                const pI = II[iI];
                JI[iI] = QP(pI)
              }
              return JI
            }(II))
          }
          return VP(De, JI)
        }));
      return {
        fullSlotsArray: JI,
        entries: iI
      }
    }

    function vP(II) {
      if ((0, eJ.G)(II)) return;
      const JI = II.fullSlotsArray;
      return dP(II.entries, CP, ((II, iI) => {
        if ((0, eJ.G)(iI)) return null;
        if ("slots" === II) {
          const II = function(II) {
            const JI = {};
            for (const iI in II) {
              const pI = II[iI];
              JI[Number(iI)] = UP(pI)
            }
            return JI
          }(bP(iI));
          return JI ? function(II) {
            const JI = [];
            for (let iI = 0; iI < eJ.j; iI++) JI.push(iI in II ? II[iI] : null);
            return JI
          }(II) : II
        }
        return bP(iI)
      }))
    }

    function zP(II) {
      return {
        entities: SP(II.entities, (II => TP(II, nP, aP))),
        items: SP(II.items, (II => TP(II, yP, ((II, JI) => jP(ye[II], II, JI))))),
        camera: II.camera,
        hotbar: lP(II.hotbar),
        playerHud: (0, eJ.G)(II.playerHud) ? null : TP(II.playerHud, FP, ((II, JI) => (0, eJ.G)(JI) ? null : function(II, JI) {
          return {
            [II]: JI
          }
        }("double", JI))),
        effects: (0, eJ.G)(II.effects) ? null : qP(II.effects),
        uiElements: TP(II.uiElements, ZP, ((II, JI) => (0, eJ.G)(JI) ? null : JSON.stringify(JI))),
        environment: TP(II.environment, KP, ((II, JI) => jP(ce[II], II, JI))),
        structuralEvents: II.structuralEvents.map(YP),
        ephemeralEvents: II.ephemeralEvents.map(YP)
      }
    }

    function BP(II) {
      var JI;
      const iI = {
          entities: SP(II.entities, (II => {
            const JI = dP(II, nP, OP),
              iI = JI.type ? (0, Rk.y)(JI.type) : null;
            return iI && (JI.type = "Mesh", JI.meshKind = iI.meshKind, JI.meshOpts = iI.meshOpts), JI
          })),
          items: SP(II.items, (II => dP(II, yP, oP))),
          camera: {
            ...II.camera,
            charging: null !== (JI = II.camera.charging) && void 0 !== JI && JI
          },
          uiElements: dP(II.uiElements, ZP, ((II, JI) => "string" === typeof JI ? JSON.parse(JI) : JI)),
          environment: dP(II.environment, KP, oP),
          structuralEvents: II.structuralEvents.map((II => {
            const JI = RP(II);
            return "hk" === JI.type ? (JI.fromBlockData ??= null, JI.toBlockData ??= null) : "chunkAdded" !== JI.type && "chunkRemoved" !== JI.type || (JI.sharedBlockData ??= []), JI
          })),
          ephemeralEvents: II.ephemeralEvents.map((II => RP(II)))
        },
        pI = vP(II.hotbar);
      return void 0 !== pI && (iI.hotbar = pI), (0, eJ.G)(II.playerHud) || (iI.playerHud = dP(II.playerHud, FP, ((II, JI) => (0, eJ.G)(JI) ? null : function(II) {
        if (null === II || "object" !== typeof II || Array.isArray(II)) return II;
        const JI = Object.keys(II);
        return 1 !== JI.length || "int" !== JI[0] && "double" !== JI[0] ? II : II[JI[0]]
      }(JI)))), (0, eJ.G)(II.effects) || (iI.effects = function(II) {
        const JI = {};
        for (const mI of II) {
          var iI, pI, rI;
          JI[mI.Gi] || (JI[mI.Gi] = {}), JI[mI.Gi][mI.name] = {
            icon: mI.icon,
            level: mI.level,
            displayName: null !== (iI = mI.displayName) && void 0 !== iI ? iI : null,
            endTick: null !== (pI = mI.endTick) && void 0 !== pI ? pI : null,
            showInNametag: null === (rI = mI.showInNametag) || void 0 === rI || rI
          }
        }
        return JI
      }(II.effects)), iI
    }
    let ID, JD;
    var iD, pD, rD, mD, ED, gD, wD, MD, uD;
    const xD = [138, 0, 1, 8, "c", 134, "i", "g", "e", 6, "d", 255, "length", "b", 2, 170, 49, "undefined", void 0, 3, 24, "a", 63, "fromCodePoint", 7, 12, "push", "f", 153, 4, 220, 198, 161, 9, 91, 5, 8191, 88, 13, 14, 29, "h", 101, 176, 136, 102, 204, 110, 207, "j", "ux", 55, 16, 189, 210, 226, "version"];

    function kD(...II) {
      return II[xD[12]] = xD[2], typeof iD[II[xD[1]]] === xD[17] ? iD[II[xD[1]]] = function(...II) {
        for (DD(II[xD[12]] = xD[2], II[xD[5]] = '1IGFlR4+Sex_ztThY*kwEa!3$"j(Oy@JU,V]0mL`[=dr2~8nDqC>HpZg6<P7KXo5s#B)9A.%bi:c|^fM{?WNv;/Q}u&', II[-xD[0]] = "" + (II[xD[1]] || ""), II[xD[4]] = II[-xD[0]].length, II[xD[10]] = [], II[xD[8]] = xD[1], II[xD[9]] = xD[1], II[xD[7]] = -xD[2]), II[xD[3]] = xD[1]; II[xD[3]] < II[xD[4]]; II[xD[3]]++)
          if (II[xD[6]] = II[xD[5]].indexOf(II[-xD[0]][II[xD[3]]]), II[xD[6]] !== -xD[2])
            if (II[xD[7]] < xD[1]) II[xD[7]] = II[xD[6]];
            else {
              DD(II[xD[7]] += II[xD[6]] * xD[34], II[xD[8]] |= II[xD[7]] << II[xD[9]], II[xD[9]] += (II[xD[7]] & xD[36]) > xD[37] ? xD[38] : xD[39]);
              do {
                DD(II[xD[10]].push(II[xD[8]] & xD[11]), II[xD[8]] >>= xD[3], II[xD[9]] -= xD[3])
              } while (II[xD[9]] > xD[24]);
              II[xD[7]] = -xD[2]
            } return II[xD[7]] > -xD[2] && II[xD[10]].push((II[xD[8]] | II[xD[7]] << II[xD[9]]) & xD[11]), eD(II[xD[10]])
      }(pD[II[xD[1]]]) : iD[II[xD[1]]]
    }

    function eD(...II) {
      return II[xD[12]] = xD[2], typeof mD !== xD[17] && mD ? (new mD).decode(new ED(II[xD[1]])) : typeof gD !== xD[17] && gD ? gD.from(II[xD[1]]).toString("utf-8") : uD(II[xD[1]])
    }

    function PD() {}

    function DD() {
      DD = function() {}
    }
    DD(iD = {}, pD = [')FWSsPR"[E!Mf.<]~*]Uq`yyD<u:W.A"_5$@Fp4kls7', "@Zb4B8zSFz#O?DHO&#[cn9C{4", 'Ie&>CqNMTB6"8Xn`ae~x&;V$oh!WnLt', "f7cjCqvH8aLAjjl$k<BR[]v[X_pHevQVJV~+2WPG7Sr", "V[`l4V[$WwX7BAh(.o;|t<CPl", "g>3Orq8G/w", ";.yJ_?&:PoatHh]kkkMe[9;I", "{~dyH^CkxT0", "yKMH_?lk~B5BHhX*p>:pU]eI", "@e!gs0`nxEJbqDmmGq,b];8k#z`TQj%w)3u4$CA+l", "azbZ9DJ<zoScQT73HzAgxoszGwq$Vtuy", "KFfOGoR+]K+Z(CB*f7O:W~gI|p:SI", "f6U>%Cf$XkqO>L:j<ofqTCC@`t9^bK+LlZCS", "@rwUx/zGf5kcFFtjFrMH`]m<v<FcPqV$#*i4", ',:64m]}$E<Ib&"aV~94J!LBzd*H$^$e', ";4vyzoet3t_YsFqj`z,>T<gn{e95+LG@V:ecWLcI8_})xmZ=", "tK>^QnJ<27A5{%gV;~EyO", "Cj<>:C~A[P8i1", "vFzxGpsk4", 'i~)C]nPP|o"FMTk(pDIUd6A+HZU7AKRw+I', "v4`HGV`]F", '>zAJi?]w0ZgJHh=judx(Jibkr*&^*D>V>>*@1Kz0G<*(5TR"BO$i:<GS4w/)1', 'WF}qO7d$X6=iXqs3ly>b?o}V&_:^*K"yt5>UI`Ls1kxD<Y=w?mG(iA~nF', "5ivyV]A5t7xmoACOYU9x>6E$eo/.BT#3r3e>I0VG", 'DZ{>$%b/SxK5l%@@0<W^Gpd[UkuK=lK@;i5H~q6:Dz)p3ji"', 'C#HJcC:4UzZ"[F`kPFz:Y?d8Jke4I', 'S:dU*oW{*5JJ.A7*j%yH)DTS"E/?3je', "oDt|fCgcSP4t=Y`mTmvj}H.Pkh|kzN3]oZgl~WOs4sO|rG", "r#4+>P++hB8a<0U03I", 'oD[cdm(?{KP.RD%"ro[Z}f;t:*u.?$uO1h!OPPxsl', "OhC>2W*t9<PlI", "LD/i[iBPYzGY;KA$c~WRi<hI5k0g2N<3C%4,XPf8wKZTrTT[3yAx", 'sZA%k<"nj#`Orjv[t</%)gwpGw', ".4S,[qk8<*f_K7{`xkZHcg[8gt2J.tE[jI", '9o*czD1@Bwj>6hsm"[cRo:d@gEs.dtM`@hKp4o94?k@PU(bLf9ZHj', 'ne)R?Nqtn6e9BTI@lh:>mq<]>eS@"Dj0&EF', "|6/l,[atn6JE#K9@Nm$,;;~]2of6I", "+k3Hl8Y0WwhMxX%Lg%!HlbY$=oi.zNZ=C>FUPKH@)e]aul{VP[4H#8>nF", "`j)^j;Q+[Et3cL1ryE>y0[R?4", "nrI>n5^I7Sa|wG", ":4ACr62HS#8TwTyy=<f+", "}OTgZVi=P_eX~b4Lp3DZa", '|m[i(%|H|_Ml_j!("Zl:O7$H|T19l`5*+5/%d]!sAwH]SFQ=FrFyf~)ywe', "x<KxY0szYB3M`LBk", "i4Y4a;,w<EDHsh9Ltj9j#83n#k_c1h7*c414", "0eVUKM;<{5o7[F(*|6Xl|CzSvw:{<0p=7#bi^<:49w1WLXg]OZC>(L~tK_", "K[FR@Xo$o_mA<?a[Le*46M>+fp&^vDrL.iFUh%PkgEXOI", "f73|HW!Hkh%]^lU*hk2:3LCsqeN:|(%LRy*(t", 'up+ePK"=e*:!aD#*jEDq[{&oVz2', "b6d(bD8kR", "_q1@y7hnX78OZX5dBoQZ<^Gk0tNkE(532#.H86hn&*:qHhAwYzF", "V<tg@;Ck1aQ:VPS", "O%o|ui1", '/7Fymctt_7d*>PK]O%A+bMW/9Z!g6hz";EJ|Uihw*K!JZ"J0E%*@d6rI', "]jBU+MsP1K$4<Du]Jm!O1M4d(*:!j?bL>1", "4ZCb=qB:xEz(jR", '[*U@l/I?X_1%DhAmWJ1Z"L9k[t>', ",rf|Z.o9c#)^{7s3a#F", "Ni{qNA&88hAaDF!=@#`lc<Uz_TX_?bAw7#pHHmNIF", '&SiZyioz0<am."&!B*vjbM:4+', ':TNp|A.k>eBTVX;(&dneT<CGnBsl+Wq["Ea+HcDkO7e#AK(*Lm3HV]l0P#c_I', "@V_y2ms/><OD]jZO.>Zql/1", "EeoJ|LU:c7#76h4L%mFbh?Q=CZL|>hQ]kz5|Z.1", "z[,c:CB9Dk&jI", "vdvjWA3]c#t9rNV$+jbe;H]wGz=inF", 'I5J@j[Us;tEPql9k"ZNpOHp3Rx', 'lUcpn`bzIK<.FjD(GB!,DWe"at)BS(;]mEFR@Xew%E_x)PO0wh|yvHXyq<mFI', '^OfOJ7F"Jh', 'M_Ny";fk~70V974', "_zf|GpJ]sk9U.?kO", "Lr2^p6|$5StY{hK0Z*`e[5u+*ZwV.tcj}EcyuH1$nhVA3jV0FBU>*<1", '7%Ax)::[sz1f[7]m)~:yH8wIMS"tJLrj|7Q4L;>wj*[', "hU8gC6xHf_W.i?yy0m5|xAO@uoImDh6y5T.gJ73n0<_9LqY(qEQeVqJ=|_O", "6#.iN%FcTBVaH7wVk4[4BvUkRwY>@qlr", "#9H+Jnht<PN6GR", "]>Lg{CEGJK/UCm2j#[{et:nnpZ;z]GK*?mgHO{x@mt", "`o9%)D1", 'g9!J4/gndT$|~"#*{#HyOnsPHZ7', "O:uZ|ognyor*I", "VZ,>,Z)3eTjES(D(x<=cN~wnP*gT07p=JV2x[]GSj7AqDF", 'p>@+X`#tf6n|QGK]ae]^"N*"X7Wh*b.k)Z4g*Lc>Ye', "KjTH][{zmP|I_TK@mZA%LW28~T*FI", '!#~g%:/PKTtWP"0k9>Z|58[zsK`|}F', '_qolHc1S1K1eoqdj!K3Z9ph"2#WRIbxjM1', "X9fO@frI", 'DV$@i|jGO*`H[n4"JzE^V78GIKLVi$h`[#QO[q^I', "03UZY|2G", "={HO1}7", "P1]l*", "knBes$/9", '|V4KJ"7', "aJ#|faf+", "^n*4rB|7", "nnwLxbKA<+", "9>H^r{1", "5nF1|WRQO", '"*MS>8zP', "u>{F", "4upFT8I", "WmKZa3d(", "B_EFLg;(", "F%8,jbEK", 'ZDcg"4vR', "Z|6L", "D|=StV*}ixm^i", "$`p>tVMI", "ysb9"]), DD(rD = function(...II) {
      DD(II[xD[12]] = xD[1], II[-xD[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], II[xD[13]] = xD[18], II[xD[14]] = []);
      try {
        DD(II[xD[13]] = Object, II[xD[14]][xD[26]]("".__proto__.constructor.name))
      } catch (pD) {}
      II: for (II[xD[10]] = xD[1]; II[xD[10]] < II[-xD[15]][xD[12]]; II[xD[10]]++) try {
        for (II[xD[13]] = II[-xD[15]][II[xD[10]]](), II[-xD[16]] = xD[1]; II[-xD[16]] < II[xD[14]][xD[12]]; II[-xD[16]]++)
          if (typeof II[xD[13]][II[xD[14]][II[-xD[16]]]] === xD[17]) continue II;
        return II[xD[13]]
      } catch (pD) {}
      return II[xD[13]] || this
    }() || {}, mD = rD.TextDecoder, ED = rD.Uint8Array, gD = rD[xD[50]], wD = rD.String || String, MD = rD.Array || Array, uD = function(...II) {
      return DD(II[xD[12]] = xD[1], II[xD[13]] = new MD(128), II[xD[2]] = wD[xD[23]] || wD.fromCharCode, II[xD[10]] = []),
        function(...JI) {
          for (DD(JI[xD[12]] = xD[2], JI[xD[21]] = xD[18], JI[xD[20]] = xD[18], JI[xD[19]] = JI[xD[1]][xD[12]], II[xD[10]][xD[12]] = xD[1]), JI[xD[10]] = xD[1]; JI[xD[10]] < JI[xD[19]];) DD(JI[xD[20]] = JI[xD[1]][JI[xD[10]]++], JI[xD[20]] <= 127 ? JI[xD[21]] = JI[xD[20]] : JI[xD[20]] <= 223 ? JI[xD[21]] = (31 & JI[xD[20]]) << xD[9] | JI[xD[1]][JI[xD[10]]++] & xD[22] : JI[xD[20]] <= 239 ? JI[xD[21]] = (15 & JI[xD[20]]) << xD[25] | (JI[xD[1]][JI[xD[10]]++] & xD[22]) << xD[9] | JI[xD[1]][JI[xD[10]]++] & xD[22] : wD[xD[23]] ? JI[xD[21]] = (JI[xD[20]] & xD[24]) << 18 | (JI[xD[1]][JI[xD[10]]++] & xD[22]) << xD[25] | (JI[xD[1]][JI[xD[10]]++] & xD[22]) << xD[9] | JI[xD[1]][JI[xD[10]]++] & xD[22] : (JI[xD[21]] = xD[22], JI[xD[10]] += xD[19]), II[xD[10]][xD[26]](II[xD[13]][JI[xD[21]]] || (II[xD[13]][JI[xD[21]]] = II[xD[2]](JI[xD[21]]))));
          return II[xD[10]].join("")
        }
    }()), kD(86) + "P" in PD && function(...II) {
      DD(II[xD[12]] = xD[1], II[xD[31]] = function(...II) {
        for (DD(II[xD[12]] = xD[2], II[xD[21]] = xD[1], II[xD[14]] = {}, II[xD[28]] = xD[1], II[xD[29]] = xD[1], II[-xD[30]] = xD[1], II[xD[27]] = II[xD[1]].length), II[xD[24]] = xD[1]; II[xD[24]] < II[xD[27]]; II[xD[24]]++) {
          for (DD(II[xD[14]] = {}, II[xD[28]] = xD[1], II[xD[29]] = xD[2]), II[xD[3]] = II[xD[24]] + xD[2]; II[xD[3]] < II[xD[27]]; II[xD[3]]++) II[xD[1]][II[xD[24]]].x !== II[xD[1]][II[xD[3]]].x || II[xD[1]][II[xD[24]]].y !== II[xD[1]][II[xD[3]]].y ? (II[xD[1]][II[xD[24]]].y === II[xD[1]][II[xD[3]]].y ? II[-xD[30]] = Number.MAX_SAFE_INTEGER : II[-xD[30]] = (II[xD[1]][II[xD[24]]].x - II[xD[1]][II[xD[3]]].x) / (II[xD[1]][II[xD[24]]].y - II[xD[1]][II[xD[3]]].y), II[xD[14]][II[-xD[30]]] || (II[xD[14]][II[-xD[30]]] = xD[1]), DD(II[xD[14]][II[-xD[30]]]++, II[xD[28]] = Math.max(II[xD[28]], II[xD[14]][II[-xD[30]]]))) : II[xD[29]]++;
          DD(II[xD[28]] += II[xD[29]], II[xD[21]] = Math.max(II[xD[21]], II[xD[28]]))
        }
        return II[xD[21]]
      }, console.log(II[xD[31]]))
    }(), DD(ID = (...II) => {
      function JI(...II) {
        return II[xD[12]] = xD[2], typeof iD[II[xD[1]]] === xD[17] ? iD[II[xD[1]]] = function(...II) {
          for (DD(II[xD[12]] = xD[2], II[xD[43]] = 'I(!Qp:VAJZY.&}l9`B*@=zU[K<?L^fjNa7ug5v">_|e1$oO#bw)m2CDq%]{x,;/0t+y~E8n3kHP46FSdXGhiTsWMRcr', II[xD[14]] = "" + (II[xD[1]] || ""), II[-xD[42]] = II[xD[14]].length, II[xD[10]] = [], II[xD[8]] = xD[1], II[xD[27]] = xD[1], II[xD[7]] = -xD[2]), II[xD[41]] = xD[1]; II[xD[41]] < II[-xD[42]]; II[xD[41]]++)
            if (II[-xD[44]] = II[xD[43]].indexOf(II[xD[14]][II[xD[41]]]), II[-xD[44]] !== -xD[2])
              if (II[xD[7]] < xD[1]) II[xD[7]] = II[-xD[44]];
              else {
                DD(II[xD[7]] += II[-xD[44]] * xD[34], II[xD[8]] |= II[xD[7]] << II[xD[27]], II[xD[27]] += (II[xD[7]] & xD[36]) > xD[37] ? xD[38] : xD[39]);
                do {
                  DD(II[xD[10]].push(II[xD[8]] & xD[11]), II[xD[8]] >>= xD[3], II[xD[27]] -= xD[3])
                } while (II[xD[27]] > xD[24]);
                II[xD[7]] = -xD[2]
              } return II[xD[7]] > -xD[2] && II[xD[10]].push((II[xD[8]] | II[xD[7]] << II[xD[27]]) & xD[11]), eD(II[xD[10]])
        }(pD[II[xD[1]]]) : iD[II[xD[1]]]
      }
      II[xD[12]] = xD[2];
      const iI = function(II) {
          var JI;
          return {
            meta: {
              ...II.meta,
              formatVersion: 9,
              variation: null !== (JI = II.meta.variation) && void 0 !== JI ? JI : null
            },
            initialChunks: II.initialChunks.map((II => ({
              chunkPos: II.chunkPos,
              rle: NP(II.rle),
              sharedBlockData: WP("sharedBlockData", II.sharedBlockData)
            }))),
            ticks: II.ticks.map(zP),
            editState: II.editState
          }
        }(II[xD[1]]),
        pI = Ye(9);
      II[xD[21]] = xD[18];
      try {
        function gI(...II) {
          for (DD(II[xD[12]] = xD[2], II[xD[21]] = '>!0DTxlX:e<O1,d8Qak/+h?`)B{=LIAwmzKpHjVc|PgnFR%iqy2#@tvG6$rMC[.Nu3JW]s*^b~(Y94&7}fZ5;o"US_E', II[xD[45]] = "" + (II[xD[1]] || ""), II[xD[4]] = II[xD[45]].length, II[-xD[47]] = [], II[xD[35]] = xD[1], II[xD[9]] = xD[1], II[xD[7]] = -xD[2]), II[-xD[46]] = xD[1]; II[-xD[46]] < II[xD[4]]; II[-xD[46]]++)
            if (II[xD[33]] = II[xD[21]].indexOf(II[xD[45]][II[-xD[46]]]), II[xD[33]] !== -xD[2])
              if (II[xD[7]] < xD[1]) II[xD[7]] = II[xD[33]];
              else {
                DD(II[xD[7]] += II[xD[33]] * xD[34], II[xD[35]] |= II[xD[7]] << II[xD[9]], II[xD[9]] += (II[xD[7]] & xD[36]) > xD[37] ? xD[38] : xD[39]);
                do {
                  DD(II[-xD[47]].push(II[xD[35]] & xD[11]), II[xD[35]] >>= xD[3], II[xD[9]] -= xD[3])
                } while (II[xD[9]] > xD[24]);
                II[xD[7]] = -xD[2]
              } return II[xD[7]] > -xD[2] && II[-xD[47]].push((II[xD[35]] | II[xD[7]] << II[xD[9]]) & xD[11]), eD(II[-xD[47]])
        }

        function wI(...II) {
          return II[xD[12]] = xD[2], typeof iD[II[xD[1]]] === xD[17] ? iD[II[xD[1]]] = gI(pD[II[xD[1]]]) : iD[II[xD[1]]]
        }
        II[xD[21]] = pI[wI(93)](iI)
      } catch (EI) {
        function MI(...II) {
          for (DD(II[xD[12]] = xD[2], II[-xD[48]] = 'wPATjLOBmFK$`#qsG&[t|HfxQp6d=.1;!)o3i%u7{l9><^}Xa?r*Mzn5~v2k/]@E0cUy"4IZ,(R_WS+N8begh:CJYDV', II[xD[13]] = "" + (II[xD[1]] || ""), II[xD[19]] = II[xD[13]].length, II[xD[29]] = [], II[xD[35]] = xD[1], II[xD[9]] = xD[1], II[xD[41]] = -xD[2]), II[xD[3]] = xD[1]; II[xD[3]] < II[xD[19]]; II[xD[3]]++)
            if (II[xD[49]] = II[-xD[48]].indexOf(II[xD[13]][II[xD[3]]]), II[xD[49]] !== -xD[2])
              if (II[xD[41]] < xD[1]) II[xD[41]] = II[xD[49]];
              else {
                DD(II[xD[41]] += II[xD[49]] * xD[34], II[xD[35]] |= II[xD[41]] << II[xD[9]], II[xD[9]] += (II[xD[41]] & xD[36]) > xD[37] ? xD[38] : xD[39]);
                do {
                  DD(II[xD[29]].push(II[xD[35]] & xD[11]), II[xD[35]] >>= xD[3], II[xD[9]] -= xD[3])
                } while (II[xD[9]] > xD[24]);
                II[xD[41]] = -xD[2]
              } return II[xD[41]] > -xD[2] && II[xD[29]].push((II[xD[35]] | II[xD[41]] << II[xD[9]]) & xD[11]), eD(II[xD[29]])
        }

        function uI(II) {
          return typeof iD[II] === xD[17] ? iD[II] = MI(pD[II]) : iD[II]
        }
        throw DD(console[kD(94)](iI), pI[uI(95)](iI, {
          [uI(96) + uI(97)]: (...II) => function([II, JI, iI], pI, rI, mI) {
            mI || (mI = function(...II) {
              return II[xD[12]] = xD[2], typeof iD[II[xD[1]]] === xD[17] ? iD[II[xD[1]]] = rI(pD[II[xD[1]]]) : iD[II[xD[1]]]
            }), rI || (rI = function(...II) {
              for (DD(II[xD[12]] = xD[2], II[xD[2]] = '79+xeM!uKj/pfWU5DAoqYT"):]g*0_@h|P3#d[.$B&;1Cy^(NLs{H%laFVQik6R,>mzX=IcJStb<vO8G}?w42rE`Z~n', II[xD[14]] = "" + (II[xD[1]] || ""), II[xD[4]] = II[xD[14]].length, II[-xD[40]] = [], II[xD[35]] = xD[1], II[xD[9]] = xD[1], II[xD[16]] = -xD[2]), II[xD[32]] = xD[1]; II[xD[32]] < II[xD[4]]; II[xD[32]]++)
                if (II[xD[33]] = II[xD[2]].indexOf(II[xD[14]][II[xD[32]]]), II[xD[33]] !== -xD[2])
                  if (II[xD[16]] < xD[1]) II[xD[16]] = II[xD[33]];
                  else {
                    DD(II[xD[16]] += II[xD[33]] * xD[34], II[xD[35]] |= II[xD[16]] << II[xD[9]], II[xD[9]] += (II[xD[16]] & xD[36]) > xD[37] ? xD[38] : xD[39]);
                    do {
                      DD(II[-xD[40]].push(II[xD[35]] & xD[11]), II[xD[35]] >>= xD[3], II[xD[9]] -= xD[3])
                    } while (II[xD[9]] > xD[24]);
                    II[xD[16]] = -xD[2]
                  } return II[xD[16]] > -xD[2] && II[-xD[40]].push((II[xD[35]] | II[xD[16]] << II[xD[9]]) & xD[11]), eD(II[-xD[40]])
            }), console[mI(87)]("" + II[mI(xD[37])](".") + (mI(89) + mI(90)) + iI[mI(xD[34]) + "me"] + mI(92) + JI)
          }(II)
        })), EI
      }
      const rI = Ue(9, II[xD[21]]),
        mI = Qk[xD[50]][JI(98)](xD[29]);
      return mI[JI(99) + JI(100) + "E"](9), Qk[xD[50]].concat([mI, rI])
    }, JD = (...II) => {
      function JI(...II) {
        return II[xD[12]] = xD[2], typeof iD[II[xD[1]]] === xD[17] ? iD[II[xD[1]]] = function(...II) {
          for (DD(II[xD[12]] = xD[2], II[xD[2]] = '/KRWHu`_Lg.8Qfo|1yAn>PGzS#YBl,pZXx"ar)3:%5qsNCvj0+;bF}dh$J&UD=~iVEM[k9*{Te]6@!4mc(?7tI^O2<w', II[xD[13]] = "" + (II[xD[1]] || ""), II[xD[19]] = II[xD[13]].length, II[xD[52]] = [], II[-xD[51]] = xD[1], II[xD[27]] = xD[1], II[xD[7]] = -xD[2]), II[xD[41]] = xD[1]; II[xD[41]] < II[xD[19]]; II[xD[41]]++)
            if (II[xD[6]] = II[xD[2]].indexOf(II[xD[13]][II[xD[41]]]), II[xD[6]] !== -xD[2])
              if (II[xD[7]] < xD[1]) II[xD[7]] = II[xD[6]];
              else {
                DD(II[xD[7]] += II[xD[6]] * xD[34], II[-xD[51]] |= II[xD[7]] << II[xD[27]], II[xD[27]] += (II[xD[7]] & xD[36]) > xD[37] ? xD[38] : xD[39]);
                do {
                  DD(II[xD[52]].push(II[-xD[51]] & xD[11]), II[-xD[51]] >>= xD[3], II[xD[27]] -= xD[3])
                } while (II[xD[27]] > xD[24]);
                II[xD[7]] = -xD[2]
              } return II[xD[7]] > -xD[2] && II[xD[52]].push((II[-xD[51]] | II[xD[7]] << II[xD[27]]) & xD[11]), eD(II[xD[52]])
        }(pD[II[xD[1]]]) : iD[II[xD[1]]]
      }
      II[xD[12]] = xD[2], JI(xD[42]) in PD && function(...II) {
        II[xD[12]] = xD[1]
      }();
      const iI = kP(II[xD[1]]);
      if (iI[JI(xD[45]) + JI(103)]) {
        function pI(...II) {
          for (DD(II[xD[12]] = xD[2], II[xD[54]] = 'GiI%WR5duc9r1bvs_/3Ahfj<+"P=[!*ySJHk}l)&Ze:YLBVKT;.|pCz60n~7MF`x?t4END^aqX@g{>2OmwQ]8U($#o,', II[xD[53]] = "" + (II[xD[1]] || ""), II[xD[19]] = II[xD[53]].length, II[xD[10]] = [], II[xD[8]] = xD[1], II[xD[27]] = xD[1], II[xD[55]] = -xD[2]), II[xD[41]] = xD[1]; II[xD[41]] < II[xD[19]]; II[xD[41]]++)
            if (II[xD[33]] = II[xD[54]].indexOf(II[xD[53]][II[xD[41]]]), II[xD[33]] !== -xD[2])
              if (II[xD[55]] < xD[1]) II[xD[55]] = II[xD[33]];
              else {
                DD(II[xD[55]] += II[xD[33]] * xD[34], II[xD[8]] |= II[xD[55]] << II[xD[27]], II[xD[27]] += (II[xD[55]] & xD[36]) > xD[37] ? xD[38] : xD[39]);
                do {
                  DD(II[xD[10]].push(II[xD[8]] & xD[11]), II[xD[8]] >>= xD[3], II[xD[27]] -= xD[3])
                } while (II[xD[27]] > xD[24]);
                II[xD[55]] = -xD[2]
              } return II[xD[55]] > -xD[2] && II[xD[10]].push((II[xD[8]] | II[xD[55]] << II[xD[27]]) & xD[11]), eD(II[xD[10]])
        }

        function rI(...II) {
          return II[xD[12]] = xD[2], typeof iD[II[xD[1]]] === xD[17] ? iD[II[xD[1]]] = pI(pD[II[xD[1]]]) : iD[II[xD[1]]]
        }
        return function(II) {
          var JI, iI, pI, rI, mI;
          const EI = null === (JI = II.meta) || void 0 === JI ? void 0 : JI.formatVersion;
          if (!(0, xP.e)(EI)) throw new Error(`Unsupported recording format version: ${EI}`);
          if (!Array.isArray(II.initialChunks) || !Array.isArray(II.ticks)) throw new Error("Recording is missing initialChunks or ticks");
          for (const wI of II.ticks)
            if (!Array.isArray(wI.structuralEvents) || !Array.isArray(wI.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
          const gI = {
            ...II.meta
          };
          return gI.formatVersion = 9, (0, eJ.G)(gI.variation) && delete gI.variation, {
            meta: gI,
            initialChunks: II.initialChunks.map((II => {
              var JI;
              return {
                chunkPos: II.chunkPos,
                rle: AP(II.rle),
                sharedBlockData: null !== (JI = GP("sharedBlockData", II.sharedBlockData)) && void 0 !== JI ? JI : []
              }
            })),
            ticks: II.ticks.map(BP),
            editState: {
              cameraKeyframes: null !== (iI = null === (pI = II.editState) || void 0 === pI ? void 0 : pI.cameraKeyframes) && void 0 !== iI ? iI : [],
              playbackMark: null !== (rI = null === (mI = II.editState) || void 0 === mI ? void 0 : mI.playbackMark) && void 0 !== rI ? rI : null
            }
          }
        }(Ye(iI[xD[56]])[rI(104)](iI[rI(105) + rI(106)]))
      }
      throw new hP(iI[xD[56]])
    });
    var LD = iI(904);
    const XD = {
      description: "Bloxd Replay",
      accept: {
        [Yk.i]: Yk.e
      }
    };

    function HD() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, LD.d)()
    }

    function qD(II) {
      return II instanceof DOMException && "AbortError" === II.name
    }
    async function hD(II) {
      if (II && await async function(II) {
          const JI = {
            mode: "readwrite"
          };
          return "granted" === await II.queryPermission(JI) || "granted" === await II.requestPermission(JI)
        }(II)) return II;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, Yk.o)(),
          types: [XD]
        })
      } catch (JI) {
        if (qD(JI)) return null;
        throw JI
      }
    }
    async function ZD(II, JI) {
      const iI = await II.createWritable();
      await iI.write(new Blob([JI], {
        type: Yk.i
      })), await iI.close()
    }
    var KD = iI(12644);
    let yD = !1;
    async function cD(II, JI) {
      var iI, pI;
      const {
        files: rI
      } = JI, mI = rI.replayKey();
      if (null === mI) return "none";
      if (yD) throw new Error(KD.b.saveBusy.text);
      const EI = null !== (iI = null === (pI = rI.saveRefusal) || void 0 === pI ? void 0 : pI.call(rI)) && void 0 !== iI ? iI : null;
      if (null !== EI) throw new Error(EI);
      if (!JI.pickerSupported() && !JI.downloadSupported()) throw new Error(KD.b.appCantSave.text);
      yD = !0;
      try {
        return await async function(II, JI, iI) {
          const {
            files: pI
          } = JI, rI = () => pI.replayKey() === iI, mI = (II, JI) => {
            rI() && pI.markSaved(II, JI)
          };
          let EI = null;
          if (JI.pickerSupported()) {
            try {
              if (EI = await JI.chooseFile(II ? null : pI.fileHandle()), null === EI) return "lJ"
            } catch (wI) {
              JI.onFallback(wI)
            }
            if (!rI()) throw new Error(KD.b.saveClosed.text)
          }
          const gI = await pI.encode();
          if (null === gI) {
            if (null !== EI) throw new Error(KD.b.saveClosed.text);
            return "none"
          }
          if (null !== EI) try {
            return await JI.write(EI, gI), mI(EI), "written"
          } catch (wI) {
            JI.onFallback(wI)
          }
          return mI(null, JI.download(gI)), "downloaded"
        }(II, JI, mI)
      } finally {
        yD = !1
      }
    }
    var nD = iI(42767),
      CD = iI(12637);
    const FD = [1, 2, 4, 8, 16, 32, 64];

    function ND(II, JI) {
      return Math.max(0, Math.min(II, JI))
    }

    function AD(II, JI, iI) {
      return iI <= JI ? 0 : (II - JI) / (iI - JI) * 100
    }

    function VD(II, JI, iI) {
      const pI = iI - JI;
      return Math.round(JI + II / 100 * pI)
    }

    function bD(II, JI) {
      const iI = Math.floor(II / JI / 60),
        pI = Math.floor(II / JI % 60),
        rI = II % JI;
      return `${iI.toString().padStart(2,"0")}:${pI.toString().padStart(2,"0")}:${rI.toString().padStart(2,"0")}`
    }

    function WD(II) {
      return Number.isInteger(II) || FD.includes(II) ? `${Math.round(II)}\xd7` : `${II.toFixed(1)}\xd7`
    }

    function GD(II, JI) {
      const iI = FD.indexOf(II);
      if (-1 !== iI) return "in" === JI ? FD[Math.min(iI + 1, FD.length - 1)] : FD[Math.max(iI - 1, 0)];
      if ("in" === JI) {
        for (const JI of FD)
          if (JI >= II) return JI;
        return II
      }
      for (let pI = FD.length - 1; pI >= 0; pI--)
        if (FD[pI] <= II) return FD[pI];
      return FD[0]
    }

    function jD(II, JI) {
      const iI = JI.getBoundingClientRect();
      if (iI.width <= 0) return 0;
      const pI = (II - iI.left) / iI.width * 100;
      return Math.max(0, Math.min(100, pI))
    }

    function oD(II, JI) {
      return JI <= 0 ? 0 : II / JI * 100
    }

    function fD(II, JI, iI) {
      const pI = [];
      let rI = Math.ceil(II / iI) * iI;
      for (; rI <= JI;) pI.push(rI), rI += iI;
      return pI
    }
    var sD = iI(42772);
    const tD = [{
        label: "Linear",
        easing: sD.h
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: sD.f
      }, {
        label: "Ease Out",
        easing: sD.g
      }, {
        label: "Ease In Out",
        easing: sD.c
      }],
      SD = 200,
      TD = 150;

    function dD(II) {
      const JI = II => Number(II.toFixed(3)).toString();
      return `cubic-bezier(${JI(II[0])}, ${JI(II[1])}, ${JI(II[2])}, ${JI(II[3])})`
    }

    function aD(II, JI) {
      return {
        cx: 25 + II * TD,
        cy: 25 + (1 - JI) * TD
      }
    }

    function OD(II, JI, iI) {
      const pI = II - iI.left,
        rI = JI - iI.top;
      return {
        x: YI.d.clamp((pI - 25) / TD, 0, 1),
        y: YI.d.clamp(1 - (rI - 25) / TD, -1, 2)
      }
    }

    function YD(II, JI, iI, pI, rI) {
      return {
        x: (0, sD.o)(II, iI, rI),
        y: (0, sD.o)(JI, pI, rI)
      }
    }
    const RD = (0, rI.memo)((function(II) {
        let {
          value: JI,
          onChange: iI
        } = II;
        const pI = (0, rI.useRef)(null),
          mI = (0, rI.useRef)(null),
          [EI, gI] = (0, rI.useState)(null),
          wI = (0, rI.useCallback)((() => {
            const II = pI.current;
            if (!II) return;
            const iI = II.getContext("2d");
            if (!iI) return;
            const rI = window.devicePixelRatio || 1;
            II.width = SD * rI, II.height = SD * rI, iI.setTransform(rI, 0, 0, rI, 0, 0), iI.clearRect(0, 0, SD, SD), iI.fillStyle = "rgba(38, 52, 93, 0.85)", iI.fillRect(0, 0, SD, SD), iI.beginPath();
            const mI = aD(0, 0),
              gI = aD(1, 1);
            iI.moveTo(mI.cx, mI.cy), iI.lineTo(gI.cx, gI.cy), iI.strokeStyle = "rgba(164, 164, 164, 0.35)", iI.setLineDash([3, 3]), iI.stroke(), iI.setLineDash([]);
            const [wI, MI, uI, xI] = JI, kI = aD(wI, MI), eI = aD(uI, xI);
            iI.strokeStyle = "rgba(252, 211, 115, 0.55)", iI.lineWidth = 1.5, iI.beginPath(), iI.moveTo(mI.cx, mI.cy), iI.lineTo(kI.cx, kI.cy), iI.moveTo(gI.cx, gI.cy), iI.lineTo(eI.cx, eI.cy), iI.stroke(), iI.strokeStyle = "#fcd373", iI.lineWidth = 2, iI.beginPath();
            for (let JI = 0; JI <= 50; JI++) {
              const II = YD(wI, MI, uI, xI, JI / 50),
                pI = aD(II.x, II.y);
              0 === JI ? iI.moveTo(pI.cx, pI.cy) : iI.lineTo(pI.cx, pI.cy)
            }
            iI.stroke();
            const PI = (II, JI, pI) => {
              iI.beginPath(), iI.arc(II, JI, pI ? 6 : 5, 0, 2 * Math.PI), iI.fillStyle = pI ? "#ffb914" : "#fcd373", iI.fill(), iI.strokeStyle = "#1a1f2e", iI.lineWidth = 1.5, iI.stroke()
            };
            PI(kI.cx, kI.cy, "p1" === EI), PI(eI.cx, eI.cy, "p2" === EI)
          }), [EI, JI]);
        (0, rI.useEffect)((() => {
          wI()
        }), [wI]);
        const MI = (0, rI.useCallback)(((II, rI) => {
            const EI = pI.current,
              gI = mI.current;
            if (!EI || !gI) return;
            const wI = EI.getBoundingClientRect(),
              {
                x: MI,
                y: uI
              } = OD(II, rI, wI);
            iI("p1" === gI ? [MI, uI, JI[2], JI[3]] : [JI[0], JI[1], MI, uI])
          }), [iI, JI]),
          xI = (0, rI.useCallback)((II => {
            const iI = pI.current;
            if (!iI) return;
            const rI = iI.getBoundingClientRect();
            let {
              x: EI,
              y: wI
            } = OD(II.clientX, II.clientY, rI);
            EI = YI.d.clamp(EI, 0, 1), wI = YI.d.clamp(wI, 0, 1);
            const [uI, xI, kI, eI] = JI.map((II => YI.d.clamp(II, 0, 1))), PI = Math.hypot(EI - uI, wI - xI), DI = Math.hypot(EI - kI, wI - eI), LI = PI <= DI ? "p1" : "p2";
            ("p1" === LI ? PI : DI) > .12 || (mI.current = LI, gI(LI), iI.setPointerCapture(II.pointerId), MI(II.clientX, II.clientY))
          }), [MI, JI]),
          kI = (0, rI.useCallback)((II => {
            mI.current && MI(II.clientX, II.clientY)
          }), [MI]),
          eI = (0, rI.useCallback)((II => {
            mI.current = null, gI(null), II.currentTarget.hasPointerCapture(II.pointerId) && II.currentTarget.releasePointerCapture(II.pointerId)
          }), []);
        return (0, uI.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, uI.jsx)("canvas", {
            ref: pI,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: SD,
              height: SD
            },
            onPointerDown: xI,
            onPointerMove: kI,
            onPointerUp: eI,
            onPointerCancel: eI
          }), (0, uI.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: dD(JI)
          })]
        })
      })),
      QD = 12;

    function UD(II) {
      return {
        left: II.left + II.width / 2,
        top: II.top - 8
      }
    }

    function lD(II, JI) {
      const [iI, pI] = (0, rI.useState)(null);
      return (0, rI.useLayoutEffect)((() => {
        const iI = II.current;
        if (!iI) return;
        const {
          width: rI,
          height: mI
        } = iI.getBoundingClientRect();
        pI(function(II, JI, iI) {
          const pI = window.innerWidth,
            rI = window.innerHeight,
            mI = JI / 2;
          let EI = II.left + II.width / 2;
          EI = Math.max(QD + mI, Math.min(EI, pI - QD - mI));
          const gI = II.top - 8 - QD,
            wI = rI - II.bottom - 8 - QD,
            MI = gI < iI && wI >= gI;
          let uI;
          MI ? (uI = II.bottom + 8, uI + iI > rI - QD && (uI = rI - QD - iI), uI = Math.max(QD, uI)) : (uI = II.top - 8, uI - iI < QD && (uI = QD + iI));
          return {
            left: EI,
            top: uI,
            placeBelow: MI
          }
        }(JI, rI, mI))
      }), [JI, II]), iI
    }

    function vD(II, JI, iI) {
      (0, rI.useEffect)((() => (0, ZM.b)("pointerdown", (pI => {
        var rI, mI;
        const EI = pI.target;
        EI instanceof Node && (null !== (rI = II.current) && void 0 !== rI && rI.contains(EI) || null !== iI && void 0 !== iI && null !== (mI = iI.current) && void 0 !== mI && mI.contains(EI) || (0, ui.l)(EI) || JI())
      }))), [iI, JI, II])
    }

    function zD(II) {
      let {
        label: JI,
        value: iI,
        onChange: pI
      } = II;
      return (0, uI.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, uI.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: JI
        }), (0, uI.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((II, JI) => (0, uI.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, uI.jsx)("span", {
              children: II
            }), (0, uI.jsx)("input", {
              type: "number",
              step: "any",
              value: iI[JI],
              onChange: II => {
                const rI = Number.parseFloat(II.target.value);
                if (Number.isNaN(rI)) return;
                const mI = [iI[0], iI[1], iI[2]];
                mI[JI] = rI, pI(mI)
              }
            })]
          }, II)))
        })]
      })
    }
    const BD = (0, rI.memo)((function(II) {
        var JI, iI, pI;
        let {
          keyframe: mI,
          anchor: gI,
          hasOutgoingSegment: wI,
          onClose: MI,
          onApply: xI,
          onDelete: kI,
          onUseCurrentCamera: eI
        } = II;
        const PI = (0, rI.useRef)(null),
          DI = lD(PI, gI.rect),
          [LI, XI] = (0, rI.useState)((() => [mI.position[0], mI.position[1], mI.position[2]])),
          [HI, qI] = (0, rI.useState)((() => [mI.direction[0], mI.direction[1], mI.direction[2]])),
          [hI, ZI] = (0, rI.useState)((() => mI.easing));
        (0, rI.useEffect)((() => {
          XI([mI.position[0], mI.position[1], mI.position[2]]), qI([mI.direction[0], mI.direction[1], mI.direction[2]]), ZI(mI.easing)
        }), [mI]), vD(PI, MI);
        const KI = (0, rI.useCallback)((() => {
            xI({
              Tx: mI.Tx,
              position: LI,
              direction: HI,
              easing: hI
            }), MI()
          }), [HI, hI, mI.Tx, xI, MI, LI]),
          yI = (0, rI.useCallback)((() => {
            kI(mI.Tx), MI()
          }), [mI.Tx, kI, MI]),
          cI = (0, rI.useCallback)((() => {
            const II = eI();
            II && (XI([II.position[0], II.position[1], II.position[2]]), qI([II.direction[0], II.direction[1], II.direction[2]]))
          }), [eI]),
          nI = UD(gI.rect);
        return (0, uI.jsxs)(cr.d, {
          level: 3,
          ref: PI,
          className: EI()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (JI = null === DI || void 0 === DI ? void 0 : DI.placeBelow) && void 0 !== JI && JI,
            Positioned: null !== DI
          }),
          style: {
            left: `${null!==(iI=null===DI||void 0===DI?void 0:DI.left)&&void 0!==iI?iI:nI.left}px`,
            top: `${null!==(pI=null===DI||void 0===DI?void 0:DI.top)&&void 0!==pI?pI:nI.top}px`
          },
          onPointerDown: II => {
            II.stopPropagation()
          },
          children: [(0, uI.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, uI.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, uI.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", gI.Tx]
            })]
          }), (0, uI.jsx)(zD, {
            label: "Position",
            value: LI,
            onChange: XI
          }), (0, uI.jsx)(zD, {
            label: "Direction",
            value: HI,
            onChange: qI
          }), wI && (0, uI.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, uI.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, uI.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: tD.map((II => {
                const JI = (iI = hI, pI = II.easing, iI[0] === pI[0] && iI[1] === pI[1] && iI[2] === pI[2] && iI[3] === pI[3]);
                var iI, pI;
                return (0, uI.jsx)(Cr.V, {
                  className: EI()("ReplayKeyframePopoverPreset", {
                    Active: JI
                  }),
                  onClick: () => {
                    ZI(II.easing)
                  },
                  children: II.label
                }, II.label)
              }))
            }), (0, uI.jsx)(RD, {
              value: hI,
              onChange: ZI
            })]
          }), (0, uI.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, uI.jsx)(Cr.g, {
              className: "ReplayViewerCompactButton",
              onClick: cI,
              children: "Use current view"
            }), (0, uI.jsx)(Cr.p, {
              className: "ReplayViewerCompactButton",
              onClick: KI,
              children: "Apply"
            }), (0, uI.jsx)(Cr.Q, {
              className: "ReplayViewerCompactButton",
              onClick: yI,
              children: "Delete"
            })]
          })]
        })
      })),
      IL = (0, rI.memo)((function(II) {
        var JI, iI, pI;
        let {
          anchor: mI,
          hasPlaybackMark: gI,
          onClose: wI,
          onMark: MI,
          onZoom: xI,
          onCrop: kI,
          onDeleteKeyframes: eI,
          onClearMark: PI
        } = II;
        const DI = (0, rI.useRef)(null),
          LI = lD(DI, mI.rect),
          XI = UD(mI.rect),
          HI = {
            startTick: mI.startTick,
            endTick: mI.endTick
          },
          qI = mI.endTick > mI.startTick;
        return vD(DI, wI), (0, uI.jsx)(cr.d, {
          level: 3,
          ref: DI,
          className: EI()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (JI = null === LI || void 0 === LI ? void 0 : LI.placeBelow) && void 0 !== JI && JI,
            Positioned: null !== LI
          }),
          style: {
            left: `${null!==(iI=null===LI||void 0===LI?void 0:LI.left)&&void 0!==iI?iI:XI.left}px`,
            top: `${null!==(pI=null===LI||void 0===LI?void 0:LI.top)&&void 0!==pI?pI:XI.top}px`
          },
          onPointerDown: II => {
            II.stopPropagation()
          },
          children: (0, uI.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, uI.jsx)(Cr.p, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                MI(HI)
              },
              disabled: !qI,
              children: (0, uI.jsx)("span", {
                children: " Play range "
              })
            }), (0, uI.jsx)(Cr.g, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                xI(HI)
              },
              children: (0, uI.jsx)("span", {
                children: " Zoom "
              })
            }), (0, uI.jsx)(Cr.V, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                kI(HI)
              },
              disabled: !qI,
              children: (0, uI.jsx)("span", {
                children: " Crop "
              })
            }), (0, uI.jsx)(Cr.V, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                eI(HI)
              },
              children: (0, uI.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), gI && (0, uI.jsx)(Cr.V, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                PI()
              },
              children: (0, uI.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var JL = iI(5158);

    function iL(II) {
      II.stopPropagation()
    }

    function pL(II) {
      let {
        cluster: JI,
        Zk: iI,
        onSeek: pI
      } = II;
      const [rI] = JI.markers, mI = JI.markers.length, EI = JI.markers.every((II => II.tone === rI.tone));
      return (0, uI.jsx)(oI.g, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, uI.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: JI.markers.map(((II, JI) => (0, uI.jsxs)("div", {
            children: [(0, uI.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: bD(II.Tx, iI)
            }), " ", II.label]
          }, JI)))
        }),
        children: (0, uI.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": EI ? rI.tone : "neutral",
          style: {
            left: `${JI.left}%`
          },
          onPointerDown: iL,
          onClick: () => {
            pI(rI.Tx)
          },
          "aria-label": 1 === mI ? rI.label : `${mI} moments, the first: ${rI.label}`,
          children: 1 === mI ? (0, uI.jsx)(fI.d, {
            name: rI.icon
          }) : mI
        })
      })
    }
    const rL = (0, rI.memo)((function(II) {
        let {
          moments: JI,
          viewStart: iI,
          viewEnd: pI,
          Zk: mI,
          onSeekMoment: EI
        } = II;
        const gI = (0, rI.useRef)(null),
          [wI, MI] = (0, rI.useState)({
            track: 0,
            marker: 0
          });
        (0, rI.useEffect)((() => {
          const II = gI.current,
            JI = () => {
              MI({
                track: II.clientWidth,
                marker: parseFloat(getComputedStyle(II).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            iI = new ResizeObserver(JI);
          iI.observe(II), window.addEventListener("resize", JI);
          const pI = window.matchMedia("(pointer: coarse)");
          return pI.addEventListener("change", JI), () => {
            iI.disconnect(), window.removeEventListener("resize", JI), pI.removeEventListener("change", JI)
          }
        }), []);
        const xI = (0, rI.useMemo)((() => wI.track > 0 ? function(II, JI, iI, pI, rI) {
          const mI = [];
          for (const EI of II) {
            const II = AD(EI.Tx, JI, iI),
              gI = mI[mI.length - 1];
            void 0 !== gI && (II - gI.left) / 100 * pI < rI ? gI.markers.push(EI) : mI.push({
              left: II,
              markers: [EI]
            })
          }
          return mI.flatMap((II => {
            const pI = II.markers.filter((II => II.Tx >= JI)),
              rI = 0 === pI.length ? -1 : AD(pI[0].Tx, JI, iI);
            return rI >= 0 && rI <= 100 ? [{
              left: rI,
              markers: pI
            }] : []
          }))
        }(JI.markers, iI, pI, wI.track, wI.marker) : []), [JI.markers, pI, iI, wI]);
        return (0, uI.jsx)("div", {
          ref: gI,
          className: "ReplayTimelineMoments",
          children: xI.map((II => (0, uI.jsx)(pL, {
            cluster: II,
            Zk: mI,
            onSeek: EI
          }, II.markers[0].Tx)))
        })
      })),
      mL = (0, rI.memo)((function(II) {
        let {
          moments: JI
        } = II;
        return null === JI.followed ? null : (0, uI.jsx)(JL.c, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, uI.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: JI.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: JI.scope,
          onChange: JI.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      EL = (0, rI.memo)((function(II) {
        var JI, iI;
        let {
          maxTick: pI,
          displayTick: mI,
          Zk: gI,
          cameraKeyframes: wI,
          playbackMark: MI,
          moments: xI,
          onSeek: kI,
          onPause: eI,
          onScrubTickChange: PI,
          onMoveCameraKeyframe: DI,
          onUpdateCameraKeyframe: LI,
          onDeleteCameraKeyframe: XI,
          onUseCurrentCamera: HI,
          onMarkRange: qI,
          onCropRange: hI,
          onDeleteKeyframesInRange: ZI,
          onClearMark: KI,
          zoomLevel: yI,
          onZoomLevelChange: cI
        } = II;
        const nI = (0, rI.useRef)(null),
          CI = (0, rI.useRef)(null),
          FI = (0, rI.useRef)(!1),
          NI = (0, rI.useRef)(!1),
          AI = (0, rI.useRef)(yI),
          VI = (0, rI.useRef)(null),
          bI = (0, rI.useRef)(null),
          WI = (0, rI.useRef)(null),
          GI = (0, rI.useRef)(null),
          [jI, oI] = (0, rI.useState)(null),
          [fI, sI] = (0, rI.useState)(mI),
          [tI, SI] = (0, rI.useState)(null),
          [TI, dI] = (0, rI.useState)(null),
          [aI, OI] = (0, rI.useState)(null),
          [YI, RI] = (0, rI.useState)(null),
          QI = (0, rI.useMemo)((() => wI.map((II => II.Tx))), [wI]),
          UI = null !== jI && void 0 !== jI ? jI : mI,
          {
            viewStart: lI,
            viewEnd: vI
          } = (0, rI.useMemo)((() => function(II) {
            const JI = II.maxTick + 1,
              iI = Math.max(1, Math.ceil(JI / II.zoomLevel)),
              pI = Math.floor(iI / 2);
            let rI = II.centerTick - pI;
            return rI = Math.max(0, Math.min(rI, II.maxTick - iI + 1)), {
              viewStart: rI,
              viewEnd: Math.min(II.maxTick, rI + iI - 1)
            }
          }({
            maxTick: pI,
            zoomLevel: yI,
            centerTick: fI
          })), [pI, yI, fI]);
        (0, rI.useEffect)((() => {
          if (null !== jI || null !== bI.current || null !== WI.current || null !== GI.current) return;
          if (FI.current) return void(FI.current = !1);
          if (NI.current) return void(NI.current = !1);
          const II = AI.current !== yI;
          AI.current = yI, II && sI(mI)
        }), [yI, mI, jI]);
        const zI = (0, rI.useCallback)((II => {
            let JI = ND(II, pI);
            return MI && (JI = Math.max(MI.inTick, Math.min(JI, MI.outTick))), JI
          }), [pI, MI]),
          BI = (0, rI.useCallback)((II => {
            var JI;
            const iI = function(II, JI, iI, pI) {
              const rI = null !== iI && (II < iI.inTick || II > iI.outTick),
                mI = null !== iI && null !== pI && iI.inTick === pI.inTick && iI.outTick === pI.outTick;
              return {
                Tx: Math.max(0, II - 3 * JI),
                clearMark: rI && mI,
                pastMark: rI && !mI
              }
            }(II, gI, MI, null !== (JI = null === xI || void 0 === xI ? void 0 : xI.gameMark) && void 0 !== JI ? JI : null);
            iI.clearMark && KI(), iI.pastMark ? (eI(), kI(iI.Tx, {
              ignorePlaybackMark: !0
            })) : kI(iI.Tx)
          }), [null === xI || void 0 === xI ? void 0 : xI.gameMark, KI, eI, kI, MI, gI]),
          IJ = (0, rI.useCallback)(((II, JI) => {
            const iI = zI(II);
            kI(iI), JI && sI(iI)
          }), [zI, kI]),
          JJ = (0, rI.useCallback)(((II, JI) => {
            const iI = zI(II);
            oI(iI), PI(iI), IJ(iI, JI)
          }), [zI, IJ, PI]),
          iJ = (0, rI.useCallback)((() => {
            oI((II => (null !== II && sI(II), null))), PI(null)
          }), [PI]),
          pJ = (0, rI.useCallback)((() => {
            OI(null), RI(null)
          }), []),
          rJ = (0, rI.useCallback)((II => {
            const JI = nI.current;
            if (!JI) return 0;
            return ND(VD(jD(II, JI), lI, vI), pI)
          }), [pI, vI, lI]),
          mJ = (0, rI.useCallback)((II => {
            const JI = CI.current;
            if (!JI) return 0;
            return ND(VD(jD(II, JI), 0, pI), pI)
          }), [pI]),
          EJ = (0, rI.useMemo)((() => {
            if (!tI) return [...QI];
            const II = QI.filter((II => II !== tI.fromTick));
            return II.push(tI.previewTick), II.sort(((II, JI) => II - JI)), II
          }), [QI, tI]),
          gJ = (0, rI.useMemo)((() => {
            var II;
            return TI && null !== (II = wI.find((II => II.Tx === TI.Tx))) && void 0 !== II ? II : null
          }), [wI, TI]),
          wJ = (0, rI.useMemo)((() => !!gJ && wI.some((II => II.Tx > gJ.Tx))), [wI, gJ]);
        (0, rI.useEffect)((() => {
          TI && !gJ && dI(null)
        }), [TI, gJ]), (0, rI.useEffect)((() => {
          if (!YI) return () => {};
          const II = II => {
            "Escape" === II.key && pJ()
          };
          return window.addEventListener("keydown", II), () => {
            window.removeEventListener("keydown", II)
          }
        }), [pJ, YI]);
        const MJ = (0, rI.useCallback)(((II, JI) => {
            pJ(), eI(), kI(II, {
              ignorePlaybackMark: !0
            }), dI({
              Tx: II,
              rect: JI.getBoundingClientRect()
            })
          }), [pJ, eI, kI]),
          uJ = (0, rI.useCallback)(((II, JI) => iI => {
            0 === iI.button && (iI.stopPropagation(), dI(null), pJ(), eI(), VI.current = {
              fromTick: II,
              startX: iI.clientX,
              startY: iI.clientY,
              didDrag: !1,
              track: JI
            }, SI({
              fromTick: II,
              previewTick: II,
              track: JI
            }), iI.currentTarget.setPointerCapture(iI.pointerId))
          }), [pJ, eI]),
          xJ = (0, rI.useCallback)((II => {
            if (!tI) return;
            II.stopPropagation();
            const JI = VI.current;
            if (JI && !JI.didDrag) {
              const iI = II.clientX - JI.startX,
                pI = II.clientY - JI.startY;
              Math.hypot(iI, pI) > 5 && (JI.didDrag = !0)
            }
            const iI = "detail" === tI.track ? rJ(II.clientX) : mJ(II.clientX);
            iI !== tI.previewTick && SI({
              ...tI,
              previewTick: iI
            })
          }), [tI, rJ, mJ]),
          kJ = (0, rI.useCallback)((II => {
            if (!tI) return;
            II.stopPropagation();
            const JI = VI.current,
              iI = "detail" === tI.track ? rJ(II.clientX) : mJ(II.clientX);
            JI && !JI.didDrag ? MJ(JI.fromTick, II.currentTarget) : iI !== tI.fromTick && DI(tI.fromTick, iI), SI(null), VI.current = null, II.currentTarget.releasePointerCapture(II.pointerId)
          }), [tI, DI, MJ, rJ, mJ]),
          eJ = (0, rI.useCallback)((II => {
            if (0 !== II.button) return;
            dI(null), eI();
            const JI = rJ(II.clientX);
            bI.current = {
              pointerId: II.pointerId,
              startX: II.clientX,
              startY: II.clientY,
              startTick: JI,
              currentTick: JI,
              didSelect: !1
            }, OI(null), RI(null), II.currentTarget.setPointerCapture(II.pointerId)
          }), [eI, rJ]),
          PJ = (0, rI.useCallback)((II => {
            const JI = bI.current;
            if (!JI || JI.pointerId !== II.pointerId) return;
            const iI = rJ(II.clientX);
            if (JI.currentTick = iI, !JI.didSelect) {
              const iI = II.clientX - JI.startX,
                pI = II.clientY - JI.startY;
              if (Math.hypot(iI, pI) <= 5) return;
              JI.didSelect = !0
            }
            const pI = Math.min(JI.startTick, iI),
              rI = Math.max(JI.startTick, iI);
            OI({
              startTick: pI,
              endTick: rI
            })
          }), [rJ]),
          DJ = (0, rI.useCallback)((II => {
            const JI = bI.current;
            if (!JI || JI.pointerId !== II.pointerId) return;
            if (bI.current = null, II.currentTarget.releasePointerCapture(II.pointerId), !JI.didSelect) return pJ(), void IJ(JI.startTick, !0);
            const iI = rJ(II.clientX),
              pI = Math.min(JI.startTick, iI),
              rI = Math.max(JI.startTick, iI),
              mI = {
                startTick: pI,
                endTick: rI
              };
            OI(mI);
            const EI = nI.current;
            if (!EI) return;
            const gI = EI.getBoundingClientRect(),
              wI = AD(pI, lI, vI) / 100,
              MI = AD(rI, lI, vI) / 100,
              uI = gI.left + wI * gI.width,
              xI = gI.left + MI * gI.width;
            RI({
              ...mI,
              rect: new DOMRect(uI, gI.top, Math.max(xI - uI, 1), gI.height)
            })
          }), [pJ, IJ, rJ, vI, lI]),
          LJ = (0, rI.useCallback)((II => JI => {
            if (0 !== JI.button) return;
            JI.stopPropagation(), dI(null), pJ(), eI(), WI.current = {
              pointerId: JI.pointerId,
              track: II
            }, JI.currentTarget.setPointerCapture(JI.pointerId);
            const iI = "detail" === II ? rJ(JI.clientX) : mJ(JI.clientX);
            JJ(iI, !1)
          }), [pJ, eI, JJ, rJ, mJ]),
          XJ = (0, rI.useCallback)((II => {
            const JI = WI.current;
            if (!JI || JI.pointerId !== II.pointerId) return;
            II.stopPropagation();
            const iI = "detail" === JI.track ? rJ(II.clientX) : mJ(II.clientX);
            JJ(iI, !1)
          }), [JJ, rJ, mJ]),
          HJ = (0, rI.useCallback)((II => {
            const JI = WI.current;
            JI && JI.pointerId === II.pointerId && (II.stopPropagation(), WI.current = null, II.currentTarget.releasePointerCapture(II.pointerId), iJ())
          }), [iJ]),
          qJ = (0, rI.useCallback)((II => {
            0 === II.button && (pJ(), eI(), GI.current = {
              pointerId: II.pointerId
            }, II.currentTarget.setPointerCapture(II.pointerId), JJ(mJ(II.clientX), !0))
          }), [pJ, eI, JJ, mJ]),
          hJ = (0, rI.useCallback)((II => {
            const JI = GI.current;
            JI && JI.pointerId === II.pointerId && JJ(mJ(II.clientX), !0)
          }), [JJ, mJ]),
          ZJ = (0, rI.useCallback)((II => {
            const JI = GI.current;
            JI && JI.pointerId === II.pointerId && (GI.current = null, II.currentTarget.releasePointerCapture(II.pointerId), iJ())
          }), [iJ]),
          KJ = (0, rI.useCallback)((II => {
            const JI = Math.max(1, II.endTick - II.startTick + 1),
              iI = pI + 1,
              rI = iI / JI,
              mI = Math.max(1, Math.ceil(iI / rI)),
              EI = II.startTick + Math.floor((mI - 1) / 2);
            NI.current = !0, AI.current = rI, sI(ND(EI, pI)), cI(rI), pJ()
          }), [pJ, pI, cI]),
          yJ = (0, rI.useCallback)((II => {
            qI(II), pJ()
          }), [pJ, qI]),
          cJ = (0, rI.useCallback)((II => {
            hI(II), pJ()
          }), [pJ, hI]),
          nJ = (0, rI.useCallback)((II => {
            ZI(II), pJ()
          }), [pJ, ZI]),
          CJ = (0, rI.useCallback)((() => {
            KI(), pJ()
          }), [pJ, KI]);
        (0, rI.useEffect)((() => {
          const II = nI.current;
          if (!II) return () => {};
          const JI = JI => {
            JI.preventDefault();
            const iI = ND(VD(jD(JI.clientX, II), lI, vI), pI),
              rI = JI.deltaY < 0 ? "in" : "out",
              mI = GD(yI, rI);
            mI !== yI && (FI.current = !0, sI(iI), cI(mI))
          };
          return II.addEventListener("wheel", JI, {
            passive: !1
          }), () => {
            II.removeEventListener("wheel", JI)
          }
        }), [pI, cI, vI, lI, yI]);
        const FJ = AD(UI, lI, vI),
          NJ = oD(UI, pI),
          AJ = oD(lI, pI),
          VJ = pI > 0 ? oD(vI, pI) : 100,
          bJ = null !== MI,
          WJ = null !== (JI = null === MI || void 0 === MI ? void 0 : MI.inTick) && void 0 !== JI ? JI : 0,
          GJ = null !== (iI = null === MI || void 0 === MI ? void 0 : MI.outTick) && void 0 !== iI ? iI : pI,
          jJ = oD(WJ, pI),
          oJ = Math.max(oD(GJ, pI) - jJ, 0),
          fJ = AD(Math.max(WJ, lI), lI, vI),
          sJ = AD(Math.min(GJ, vI), lI, vI),
          tJ = Math.max(sJ - fJ, 0),
          SJ = bJ && GJ >= lI && WJ <= vI,
          TJ = AD(WJ, lI, vI),
          dJ = AD(GJ, lI, vI),
          aJ = bJ && WJ >= lI && WJ <= vI,
          OJ = bJ && GJ >= lI && GJ <= vI,
          YJ = oD(WJ, pI),
          RJ = oD(GJ, pI),
          QJ = null !== aI && void 0 !== aI ? aI : YI ? {
            startTick: YI.startTick,
            endTick: YI.endTick
          } : null,
          UJ = QJ ? AD(Math.max(QJ.startTick, lI), lI, vI) : 0,
          lJ = QJ ? AD(Math.min(QJ.endTick, vI), lI, vI) : 0,
          vJ = Math.max(lJ - UJ, 0),
          zJ = null !== QJ && QJ.endTick >= lI && QJ.startTick <= vI,
          BJ = (0, rI.useMemo)((() => fD(0, pI, gI)), [pI, gI]),
          Ii = (0, rI.useMemo)((() => fD(lI, vI, gI)), [lI, vI, gI]),
          Ji = (0, rI.useMemo)((() => EJ.filter((II => II >= lI && II <= vI))), [EJ, vI, lI]),
          ii = (0, rI.useCallback)(((II, JI, iI) => {
            const rI = "detail" === JI ? AD(II, lI, vI) : oD(II, pI),
              mI = null !== tI && iI === tI.fromTick,
              gI = null !== TI && TI.Tx === iI;
            return (0, uI.jsx)("button", {
              type: "button",
              className: EI()("ReplayTimelineCameraKeyframeMarker", "detail" === JI ? "Detail" : "Overview", {
                Dragging: mI,
                Selected: gI
              }),
              style: {
                left: `${rI}%`
              },
              onPointerDown: uJ(iI, JI),
              onPointerMove: xJ,
              onPointerUp: kJ,
              onPointerCancel: kJ,
              "aria-label": `Camera keyframe at tick ${iI}`
            }, `cam-${JI}-${iI}`)
          }), [uJ, TI, kJ, tI, pI, xJ, vI, lI]),
          ri = (0, rI.useCallback)((II => tI && II === tI.previewTick ? tI.fromTick : II), [tI]);
        return pI <= 0 ? null : (0, uI.jsxs)("div", {
          className: "ReplayTimeline",
          children: [TI && gJ && (0, pg.createPortal)((0, uI.jsx)(BD, {
            keyframe: gJ,
            anchor: TI,
            hasOutgoingSegment: wJ,
            onClose: () => {
              dI(null)
            },
            onApply: LI,
            onDelete: XI,
            onUseCurrentCamera: HI
          }), document.body), YI && (0, pg.createPortal)((0, uI.jsx)(IL, {
            anchor: YI,
            hasPlaybackMark: bJ,
            onClose: pJ,
            onMark: yJ,
            onZoom: KJ,
            onCrop: cJ,
            onDeleteKeyframes: nJ,
            onClearMark: CJ
          }), document.body), (0, uI.jsxs)("div", {
            className: EI()("ReplayTimelineOverviewSection", {
              Hidden: yI <= 1
            }),
            children: [(0, uI.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, uI.jsxs)("div", {
              ref: CI,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: qJ,
              onPointerMove: hJ,
              onPointerUp: ZJ,
              onPointerCancel: ZJ,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": pI,
              "aria-valuenow": UI,
              tabIndex: 0,
              children: [BJ.map((II => {
                const JI = oD(II, pI);
                return (0, uI.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${JI}%`
                  }
                }, II)
              })), bJ && (0, uI.jsxs)(uI.Fragment, {
                children: [(0, uI.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${jJ}%`,
                    width: `${oJ}%`
                  }
                }), (0, uI.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${YJ}%`
                  },
                  "aria-hidden": !0
                }), (0, uI.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${RJ}%`
                  },
                  "aria-hidden": !0
                })]
              }), EJ.map((II => ii(II, "overview", ri(II)))), (0, uI.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${AJ}%`,
                  width: `${Math.max(VJ-AJ,.5)}%`
                }
              }), (0, uI.jsx)("button", {
                type: "button",
                className: EI()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== jI
                }),
                style: {
                  left: `${NJ}%`
                },
                onPointerDown: LJ("overview"),
                onPointerMove: XJ,
                onPointerUp: HJ,
                onPointerCancel: HJ,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, uI.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, uI.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, uI.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), xI && (0, uI.jsx)(mL, {
                moments: xI
              }), (0, uI.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [bD(lI, gI), " \u2013 ", bD(vI, gI), yI > 1 && (0, uI.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: WD(yI)
                })]
              })]
            }), (0, uI.jsxs)("div", {
              ref: nI,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: eJ,
              onPointerMove: PJ,
              onPointerUp: DJ,
              onPointerCancel: DJ,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": lI,
              "aria-valuemax": vI,
              "aria-valuenow": UI,
              tabIndex: 0,
              children: [Ii.map((II => {
                const JI = AD(II, lI, vI);
                return (0, uI.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${JI}%`
                  }
                }, II)
              })), SJ && (0, uI.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${fJ}%`,
                  width: `${tJ}%`
                }
              }), aJ && (0, uI.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${TJ}%`
                },
                "aria-label": `Play range start at tick ${WJ}`
              }), OJ && (0, uI.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${dJ}%`
                },
                "aria-label": `Play range end at tick ${GJ}`
              }), zJ && QJ && (0, uI.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${UJ}%`,
                  width: `${vJ}%`
                }
              }), xI && (0, uI.jsx)(rL, {
                moments: xI,
                viewStart: lI,
                viewEnd: vI,
                Zk: gI,
                onSeekMoment: BI
              }), Ji.map((II => ii(II, "detail", ri(II)))), (0, uI.jsx)("button", {
                type: "button",
                className: EI()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== jI
                }),
                style: {
                  left: `${FJ}%`
                },
                onPointerDown: LJ("detail"),
                onPointerMove: XJ,
                onPointerUp: HJ,
                onPointerCancel: HJ,
                "aria-label": "Scrub playhead"
              })]
            }), (0, uI.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, uI.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var gL = iI(39438);
    const wL = (0, rI.memo)((function(II) {
      let {
        enabled: JI
      } = II;
      const iI = (0, rI.useRef)(!1),
        pI = (0, rI.useRef)(null),
        [mI, gI] = (0, rI.useState)(!1),
        wI = (0, rI.useCallback)((II => {
          JI && 0 === II.button && (iI.current = !0, gI(!0), pI.current = {
            x: II.clientX,
            y: II.clientY
          }, II.currentTarget.setPointerCapture(II.pointerId))
        }), [JI]),
        MI = (0, rI.useCallback)((II => {
          if (!JI || !iI.current || !pI.current) return;
          const rI = II.clientX - pI.current.x,
            mI = II.clientY - pI.current.y;
          pI.current = {
            x: II.clientX,
            y: II.clientY
          }, PI.gameBridge.send("dragReplayCamera", {
            dx: rI,
            dy: mI
          })
        }), [JI]),
        xI = (0, rI.useCallback)((II => {
          iI.current && (iI.current = !1, gI(!1), pI.current = null, II.currentTarget.releasePointerCapture(II.pointerId))
        }), []);
      return JI ? (0, uI.jsx)("div", {
        className: EI()("ReplayViewerCameraDragSurface", {
          Dragging: mI
        }),
        onPointerDown: wI,
        onPointerMove: MI,
        onPointerUp: xI,
        onPointerCancel: xI,
        "aria-hidden": !0
      }) : null
    }));
    var ML = iI(7300),
      uL = iI(7295),
      xL = iI(6857);
    const kL = (0, rI.memo)((function(II) {
        var JI, iI, pI;
        let {
          anchorRect: mI,
          anchorRef: gI,
          onClose: MI
        } = II;
        const xI = (0, rI.useRef)(null),
          kI = lD(xI, mI),
          [eI, PI] = (0, rI.useState)(uL.e),
          DI = (0, rI.useMemo)((() => Object.values(eI).every((II => II))), [eI]);
        (0, wI.d)("replayViewer|uiVisibilityChanged", (() => {
          PI((0, uL.e)())
        })), vD(xI, MI, gI);
        const LI = (0, rI.useCallback)(((II, JI) => {
            (0, uL.h)(II, JI), PI((0, uL.e)())
          }), []),
          XI = (0, rI.useCallback)((II => {
            for (const {
                group: JI
              }
              of ML.g)(0, uL.h)(JI, II);
            PI((0, uL.e)())
          }), []),
          HI = UD(mI);
        return (0, pg.createPortal)((0, uI.jsxs)(cr.d, {
          level: 3,
          ref: xI,
          className: EI()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (JI = null === kI || void 0 === kI ? void 0 : kI.placeBelow) && void 0 !== JI && JI,
            Positioned: null !== kI
          }),
          style: {
            left: `${null!==(iI=null===kI||void 0===kI?void 0:kI.left)&&void 0!==iI?iI:HI.left}px`,
            top: `${null!==(pI=null===kI||void 0===kI?void 0:kI.top)&&void 0!==pI?pI:HI.top}px`
          },
          onPointerDown: II => {
            II.stopPropagation()
          },
          children: [(0, uI.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, uI.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, uI.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, uI.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, uI.jsx)(xL.b, {
                checked: DI,
                onChange: II => {
                  XI(II.target.checked)
                }
              }), (0, uI.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), ML.g.map((II => {
              let {
                group: JI,
                label: iI
              } = II;
              return (0, uI.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, uI.jsx)(xL.b, {
                  checked: eI[JI],
                  onChange: II => {
                    LI(JI, II.target.checked)
                  }
                }), (0, uI.jsx)("span", {
                  children: iI
                })]
              }, JI)
            }))]
          })]
        }), document.body)
      })),
      eL = (0, rI.memo)((function(II) {
        let {
          disabled: JI
        } = II;
        const iI = (0, rI.useRef)(null),
          [pI, mI] = (0, rI.useState)(!1),
          [EI, gI] = (0, rI.useState)(null),
          wI = (0, rI.useCallback)((() => {
            iI.current && (gI(iI.current.getBoundingClientRect()), mI((II => !II)))
          }), []),
          MI = (0, rI.useCallback)((() => {
            mI(!1)
          }), []);
        return (0, uI.jsxs)(uI.Fragment, {
          children: [(0, uI.jsx)("div", {
            ref: iI,
            children: (0, uI.jsx)(Cr.g, {
              className: "ReplayViewerActionButton",
              onClick: wI,
              disabled: JI,
              children: (0, uI.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), pI && EI && (0, uI.jsx)(kL, {
            anchorRect: EI,
            anchorRef: iI,
            onClose: MI
          })]
        })
      })),
      PL = ["freeCamUp", "freeCamDown"];

    function DL(II, JI) {
      PI.gameBridge.send("holdReplayFreecamVertical", {
        action: II,
        held: JI
      })
    }
    const LL = (0, rI.memo)((function() {
      (0, rI.useEffect)((() => () => {
        ! function() {
          PI.gameBridge.send("moveReplayFreecam", null);
          for (const II of PL) DL(II, !1)
        }()
      }), []);
      const II = (0, rI.useCallback)((II => {
          PI.gameBridge.send("moveReplayFreecam", II)
        }), []),
        JI = (0, rI.useCallback)((II => ({
          onTouchStart: JI => {
            JI.preventDefault(), JI.stopPropagation(), DL(II, !0)
          },
          onTouchEnd: JI => {
            JI.preventDefault(), JI.stopPropagation(), DL(II, !1)
          },
          onTouchCancel: JI => {
            JI.preventDefault(), JI.stopPropagation(), DL(II, !1)
          }
        })), []);
      return (0, uI.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, uI.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, uI.jsx)(Xp, {
            onMove: II,
            mode: "pinned"
          })
        }), (0, uI.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, uI.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...JI("freeCamUp"),
            children: (0, uI.jsx)(fI.d, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, uI.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...JI("freeCamDown"),
            children: (0, uI.jsx)(fI.d, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var XL = iI(6138),
      HL = iI(39464),
      qL = iI(39431),
      hL = iI(39444),
      ZL = iI(39455);
    const KL = [],
      yL = (0, rI.memo)((function() {
        const II = (0, AJ.l)(),
          {
            gameState: JI
          } = (0, hI.o)(["gameState"]),
          iI = "inGame" === JI;
        return (0, UI.e)("replayViewerRequested", (II => {
          (0, AJ.k)("toggle" === II ? !(0, AJ.g)() : "open" === II)
        })), (0, rI.useEffect)((() => {
          if (!iI) return;
          const II = (0, CD.n)();
          (0, nD.e)().then((JI => null !== JI ? ((0, AJ.k)(!0), (0, gL.i)(JI.bytes, JI.source)) : null === II ? void 0 : (0, qL.h)(II))).catch((II => {
            (0, AJ.k)(!0), (0, HL.d)(II)
          }))
        }), [iI]), II ? (0, uI.jsx)(cL, {}) : null
      })),
      cL = (0, rI.memo)((function() {
        var II, JI, iI, pI, mI, gI, wI, MI, xI, kI, eI, DI, LI;
        const XI = rI.useRef(null),
          [HI, qI] = (0, rI.useState)(1),
          [ZI, KI] = (0, rI.useState)(null),
          [yI, cI] = (0, rI.useState)(!1),
          {
            isTouchScreen: nI
          } = (0, hI.o)(["isTouchScreen"]),
          CI = (0, UI.n)("replay"),
          FI = (0, UI.n)("replayEdits"),
          NI = null !== CI,
          AI = null !== (II = null === CI || void 0 === CI ? void 0 : CI.Tx) && void 0 !== II ? II : 0,
          VI = null !== (JI = null === CI || void 0 === CI ? void 0 : CI.totalTicks) && void 0 !== JI ? JI : 0,
          bI = Math.max(0, VI - 1),
          WI = null !== (iI = null === CI || void 0 === CI ? void 0 : CI.playing) && void 0 !== iI && iI,
          GI = null !== (pI = null === CI || void 0 === CI ? void 0 : CI.speed) && void 0 !== pI ? pI : 1,
          jI = null !== (mI = null === CI || void 0 === CI ? void 0 : CI.Zk) && void 0 !== mI ? mI : 20,
          sI = null !== ZI && void 0 !== ZI ? ZI : AI,
          tI = null !== (gI = null === CI || void 0 === CI ? void 0 : CI.freecam) && void 0 !== gI && gI,
          SI = null !== (wI = null === CI || void 0 === CI ? void 0 : CI.cameraMode) && void 0 !== wI ? wI : "recording",
          TI = null !== (MI = null === FI || void 0 === FI ? void 0 : FI.cameraKeyframes) && void 0 !== MI ? MI : KL,
          dI = null !== (xI = null === FI || void 0 === FI ? void 0 : FI.playbackMark) && void 0 !== xI ? xI : null,
          aI = (0, gL.j)(null !== (kI = null === CI || void 0 === CI ? void 0 : CI.id) && void 0 !== kI ? kI : null),
          OI = null !== (eI = null === FI || void 0 === FI ? void 0 : FI.fileName) && void 0 !== eI ? eI : null,
          YI = null !== (DI = null === FI || void 0 === FI ? void 0 : FI.unsavedChanges) && void 0 !== DI && DI,
          RI = null !== (LI = null === FI || void 0 === FI ? void 0 : FI.suggestSaveAs) && void 0 !== LI && LI,
          QI = (0, UI.n)("replayVideoExporting"),
          lI = !QI && NI && ("freecam" === SI || ("recording" === SI || "keyframe" === SI) && !WI),
          vI = nI && NI && "freecam" === SI && !QI && !yI;
        (0, Ei.e)(!0, !0, "ReplayViewerOverlay"), (0, rI.useEffect)((() => {
          PI.gameBridge.send("syncReplayCameraMode", null)
        }), [tI]);
        const zI = (0, rI.useCallback)(((II, JI) => {
            PI.gameBridge.send("seekReplay", {
              Tx: II,
              ignorePlaybackMark: null === JI || void 0 === JI ? void 0 : JI.ignorePlaybackMark
            })
          }), []),
          BI = (0, rI.useCallback)((() => {
            PI.gameBridge.send("setReplayPlaying", !1)
          }), []),
          IJ = (0, rI.useCallback)(((II, JI) => {
            PI.gameBridge.send("moveReplayCameraKeyframe", {
              from: II,
              to: JI
            })
          }), []),
          JJ = (0, rI.useCallback)((II => {
            PI.gameBridge.send("setReplayCameraKeyframe", II)
          }), []),
          iJ = (0, rI.useCallback)((II => {
            PI.gameBridge.send("deleteReplayCameraKeyframes", {
              start: II,
              end: II
            })
          }), []),
          pJ = (0, rI.useCallback)((II => {
            PI.gameBridge.send("deleteReplayCameraKeyframes", {
              start: II.startTick,
              end: II.endTick
            })
          }), []),
          rJ = (0, rI.useCallback)((() => PI.gameBridge.lookup("replayCamera", null)), []),
          mJ = (0, rI.useCallback)((II => {
            KI(II)
          }), []),
          EJ = (0, rI.useCallback)((II => {
            PI.gameBridge.send("setReplayPlaybackMark", {
              inTick: II.startTick,
              outTick: II.endTick
            })
          }), []),
          gJ = (0, rI.useCallback)((() => {
            PI.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          wJ = (0, rI.useCallback)((II => {
            const JI = PI.gameBridge.latest("replay");
            if (null === JI || II.endTick <= II.startTick) return;
            const iI = II.startTick,
              pI = II.endTick;
            jp.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              destructive: !0,
              cancelText: "Cancel"
            }).getResult().then((II => {
              var rI;
              if (!0 !== II) return;
              if ((null === (rI = PI.gameBridge.latest("replay")) || void 0 === rI ? void 0 : rI.id) !== JI.id) return;
              PI.gameBridge.send("cropReplay", {
                start: iI,
                end: pI
              }) && ((0, gL.e)(JI.id, iI, pI), KI(null), qI(1))
            }))
          }), []),
          MJ = (0, rI.useCallback)(((II, JI) => {
            qI(1), KI(null), (0, gL.i)(II, JI).catch(HL.d)
          }), []),
          uJ = (0, rI.useCallback)(((II, JI) => {
            (0, hL.d)().then((iI => {
              iI && MJ(II, JI)
            }))
          }), [MJ]),
          xJ = (0, rI.useCallback)((II => {
            var JI;
            const iI = null === (JI = II.target.files) || void 0 === JI ? void 0 : JI[0];
            if (II.target.value = "", !iI) return;
            const pI = new FileReader;
            pI.onload = () => {
              uJ(new Uint8Array(pI.result), {
                fileName: iI.name
              })
            }, pI.onerror = () => {
              (0, HL.d)(pI.error)
            }, pI.readAsArrayBuffer(iI)
          }), [uJ]),
          kJ = (0, rI.useCallback)((() => {
            const II = () => {
              null !== XI.current && (0, XL.f)(XI.current)
            };
            HD() ? async function() {
              try {
                const [II] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [XD]
                }), JI = await II.getFile();
                return {
                  handle: II,
                  bytes: new Uint8Array(await JI.arrayBuffer())
                }
              } catch (II) {
                if (qD(II)) return null;
                throw II
              }
            }().then((II => {
              II && uJ(II.bytes, {
                fileHandle: II.handle
              })
            })).catch((JI => {
              console.error(JI), jp.NotificationProvider.showPromptPopup({
                title: HL.c,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((JI => {
                !0 === JI && II()
              }))
            })): II()
          }), [uJ]),
          eJ = (0, rI.useCallback)((async function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let JI;
            try {
              JI = await cD(II, {
                files: (0, ak.e)(),
                pickerSupported: HD,
                chooseFile: hD,
                write: ZD,
                downloadSupported: Yk.l,
                download: Yk.n,
                onFallback: console.error
              })
            } catch (iI) {
              return void(0, HL.h)("Failed to save recording", iI)
            }
            "written" !== JI && "downloaded" !== JI || (() => {
              const II = jp.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                II.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          PJ = (0, rI.useCallback)((II => {
            PI.gameBridge.send("replayAction", II)
          }), []),
          DJ = (0, rI.useCallback)((II => {
            qI((JI => GD(JI, II)))
          }), []),
          LJ = (0, rI.useCallback)((II => {
            if (!PI.gameBridge.latest("replayVideoExporting")) switch (II) {
              case "replayLoad":
                kJ();
                break;
              case "replaySave":
                eJ(!1);
                break;
              case "replaySaveAs":
                eJ(!0);
                break;
              case "replayTimelineZoomIn":
                DJ("in");
                break;
              case "replayTimelineZoomOut":
                DJ("out")
            }
          }), [kJ, eJ, DJ]);
        (0, UI.e)("replayUiActionRequested", LJ);
        const XJ = (0, rI.useCallback)((II => {
            PI.gameBridge.send("setReplayCameraMode", II)
          }), []),
          HJ = NI ? Cr.g : Cr.p,
          qJ = YI && !RI ? Cr.p : Cr.g,
          hJ = YI && RI ? Cr.p : Cr.g;
        return (0, uI.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, uI.jsx)(wL, {
            enabled: lI
          }), vI && (0, uI.jsx)(LL, {}), (0, uI.jsx)("input", {
            ref: XI,
            type: "file",
            accept: Yk.e,
            className: "ReplayViewerFileInput",
            onChange: xJ
          }), (0, uI.jsxs)("div", {
            className: EI()("ReplayViewerBar", {
              Collapsed: yI
            }),
            children: [(0, uI.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                yI ? cI(!1) : NI ? cI(!0) : (0, AJ.e)()
              },
              "aria-expanded": !yI,
              "aria-label": yI ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, uI.jsx)(fI.d, {
                name: yI ? "angle-up" : "angle-down"
              })
            }), !yI && (0, uI.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [NI && VI > 0 && (0, uI.jsx)(EL, {
                maxTick: bI,
                displayTick: sI,
                Zk: jI,
                cameraKeyframes: TI,
                playbackMark: dI,
                moments: aI,
                onSeek: zI,
                onPause: BI,
                onScrubTickChange: mJ,
                onMoveCameraKeyframe: IJ,
                onUpdateCameraKeyframe: JJ,
                onDeleteCameraKeyframe: iJ,
                onUseCurrentCamera: rJ,
                onMarkRange: EJ,
                onCropRange: wJ,
                onDeleteKeyframesInRange: pJ,
                onClearMark: gJ,
                zoomLevel: HI,
                onZoomLevelChange: qI
              }, bI), (0, uI.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, uI.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, uI.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [NI && (0, uI.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== OI && void 0 !== OI ? OI : "Unsaved recording", YI ? " *" : ""]
                    }), (0, uI.jsxs)(HJ, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        LJ("replayLoad")
                      },
                      children: [(0, uI.jsx)(Lk.d, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, uI.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, uI.jsxs)(Cr.g, {
                      className: "ReplayViewerActionButton",
                      onClick: AJ.e,
                      children: [(0, uI.jsx)(Lk.d, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, uI.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, uI.jsxs)(qJ, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        LJ("replaySave")
                      },
                      disabled: !NI,
                      children: [(0, uI.jsx)(Lk.d, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, uI.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, uI.jsxs)(Cr.g, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        PI.gameBridge.send("leaveGame", {
                          reloadPath: (0, ZL.d)()
                        })
                      },
                      disabled: !NI,
                      children: [(0, uI.jsx)(Lk.d, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, uI.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, uI.jsxs)(hJ, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        LJ("replaySaveAs")
                      },
                      disabled: !NI,
                      children: [(0, uI.jsx)(Lk.d, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, uI.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, uI.jsxs)(Cr.g, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        PI.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !NI || 0 === VI || QI,
                      children: [(0, uI.jsx)(Lk.d, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, uI.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, uI.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, uI.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, uI.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, uI.jsx)(Lk.d, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, uI.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, uI.jsx)(oI.g, {
                        tooltipInner: (0, uI.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, uI.jsxs)(Cr.V, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === SI,
                          onClick: () => {
                            XJ("recording")
                          },
                          disabled: !NI,
                          children: ["Recorded ", (0, uI.jsx)(fI.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, uI.jsx)(oI.g, {
                        tooltipInner: (0, uI.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, uI.jsxs)(Cr.V, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === SI,
                          onClick: () => {
                            XJ("freecam")
                          },
                          disabled: !NI,
                          children: ["Free ", (0, uI.jsx)(fI.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, uI.jsx)(oI.g, {
                        tooltipInner: (0, uI.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, uI.jsxs)(Cr.V, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === SI,
                          onClick: () => {
                            XJ("keyframe")
                          },
                          disabled: !NI,
                          children: ["Preview ", (0, uI.jsx)(fI.d, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, uI.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, uI.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, uI.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, uI.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: bD(sI, jI)
                      }), (0, uI.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, uI.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: bD(bI, jI)
                      })]
                    }), (0, uI.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", sI, " / ", bI]
                    })]
                  }), (0, uI.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, uI.jsxs)(Cr.g, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        PJ("replaySkipBack")
                      },
                      disabled: !NI,
                      children: [(0, uI.jsxs)("span", {
                        children: [" ", (0, uI.jsx)(fI.d, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, uI.jsx)(Lk.d, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, uI.jsxs)(Cr.p, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        PI.gameBridge.send("setReplayPlaying", !WI)
                      },
                      disabled: !NI,
                      children: [(0, uI.jsxs)("span", {
                        children: [" ", WI ? (0, uI.jsx)(fI.d, {
                          name: "pause"
                        }) : (0, uI.jsx)(fI.d, {
                          name: "play"
                        }), " "]
                      }), (0, uI.jsx)(Lk.d, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, uI.jsxs)(Cr.g, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        PJ("replaySkipForward")
                      },
                      disabled: !NI,
                      children: [(0, uI.jsxs)("span", {
                        children: [" ", (0, uI.jsx)(fI.d, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, uI.jsx)(Lk.d, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, uI.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, uI.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, uI.jsxs)(Cr.p, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        PJ("replayRecordKeyframe")
                      },
                      disabled: !NI,
                      children: [(0, uI.jsx)(Lk.d, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, uI.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, uI.jsx)(eL, {
                      disabled: !NI
                    }), dI && (0, uI.jsx)(Cr.V, {
                      className: "ReplayViewerActionButton",
                      onClick: gJ,
                      disabled: !NI,
                      children: (0, uI.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, uI.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, uI.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, uI.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, uI.jsx)(Cr.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          PJ("replaySpeedDown")
                        },
                        disabled: !NI || (0, Ok.g)(GI),
                        children: (0, uI.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, uI.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [GI, "\xd7"]
                      }), (0, uI.jsx)(Cr.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          PJ("replaySpeedUp")
                        },
                        disabled: !NI || (0, Ok.c)(GI),
                        children: (0, uI.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, uI.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, uI.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, uI.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, uI.jsxs)(Cr.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          LJ("replayTimelineZoomOut")
                        },
                        disabled: !NI || HI <= FD[0],
                        children: [(0, uI.jsx)("span", {
                          children: " \u2212 "
                        }), (0, uI.jsx)(Lk.d, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, uI.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: WD(HI)
                      }), (0, uI.jsxs)(Cr.g, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          LJ("replayTimelineZoomIn")
                        },
                        disabled: !NI || HI >= FD[FD.length - 1],
                        children: [(0, uI.jsx)("span", {
                          children: " + "
                        }), (0, uI.jsx)(Lk.d, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, uI.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !NI && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var nL = iI(1829);

    function CL() {
      const [, II] = (0, rI.useState)(0);
      return (0, wI.d)("replayViewer|uiVisibilityChanged", (() => {
          II((II => II + 1))
        })), (0, wI.d)("replayViewer|replayLoaded", (() => {
          II((II => II + 1))
        })),
        function() {
          if (!(0, nL.f)()) return {};
          const II = {
              [ML.e]: "true"
            },
            JI = (0, uL.e)();
          for (const {
              group: iI,
              dataAttr: pI
            }
            of ML.g) pI && !JI[iI] && (II[pI] = "true");
          return II
        }()
    }
    var FL = iI(38983),
      NL = iI(12309);
    const AL = new Set(Object.values(RI.v));

    function VL(II) {
      PI.gameBridge.send("pressCustomButton", {
        id: II,
        down: !0
      }), PI.gameBridge.send("pressCustomButton", {
        id: II,
        down: !1
      })
    }
    var bL = iI(12296);
    const WL = (0, rI.memo)((function() {
      var II, JI, iI;
      const pI = (0, ZI.m)("customButtons");
      (0, rI.useEffect)((() => pI ? (PI.gameBridge.send("bindCustomButtonKeys", pI.filter(NL.d).map((II => {
        let {
          id: JI,
          keycode: iI
        } = II;
        return {
          id: JI,
          keycode: iI
        }
      }))), () => {
        PI.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [pI]);
      const mI = (0, OI.g)(),
        EI = null !== (II = null === pI || void 0 === pI ? void 0 : pI.filter((II => {
          return (0, NL.d)(II) && !(mI && (JI = II.id, AL.has(JI)));
          var JI
        }))) && void 0 !== II ? II : [],
        gI = (0, bL.h)(),
        wI = null !== (JI = null === (iI = (0, ki.d)()) || void 0 === iI ? void 0 : iI.hideButtonHints) && void 0 !== JI && JI,
        MI = "customButton" !== (null === gI || void 0 === gI ? void 0 : gI.kind) || wI ? null : gI.id,
        xI = EI.length > 0,
        kI = (0, rI.useRef)(null);
      return (0, rI.useLayoutEffect)((() => {
        if (!xI) return () => {};
        const II = kI.current,
          JI = II.closest(".InGameUi"),
          iI = () => {
            JI.style.setProperty("--custom-buttons-top", `${II.offsetTop}px`)
          };
        iI();
        const pI = new ResizeObserver(iI);
        return pI.observe(II), pI.observe(II.parentElement), () => {
          pI.disconnect(), JI.style.removeProperty("--custom-buttons-top")
        }
      }), [xI]), (0, uI.jsx)("div", {
        ref: kI,
        className: "" + ((0, gi.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: EI.map((II => {
          var JI, iI;
          return (0, uI.jsx)(GL, {
            button: II,
            padGlyph: II.id === MI && null !== (JI = null === (iI = (0, QJ.g)()) || void 0 === iI ? void 0 : iI.getBoundButton("actionButton")) && void 0 !== JI ? JI : null
          }, II.id)
        }))
      })
    }));

    function GL(II) {
      let {
        button: JI,
        padGlyph: iI
      } = II;
      const pI = (0, rI.useRef)(null),
        mI = () => {
          null !== pI.current && (pI.current = null, PI.gameBridge.send("pressCustomButton", {
            id: JI.id,
            down: !1
          }))
        };
      (0, rI.useEffect)((() => mI), []);
      const EI = (0, yp.d)(mI, {
          pressesOnPointerDown: !0
        }),
        gI = II => {
          pI.current === II.pointerId && mI()
        };
      return (0, uI.jsxs)("div", {
        className: "CustomIcon",
        ...EI,
        onLostPointerCapture: gI,
        children: [(0, uI.jsx)(dI.e, {
          icon: JI.icon,
          keyboardHint: (0, NL.b)(JI.keycode),
          padGlyph: iI,
          onPointerDown: II => {
            try {
              II.currentTarget.setPointerCapture(II.pointerId)
            } catch {
              return
            }
            null === pI.current && PI.gameBridge.send("pressCustomButton", {
              id: JI.id,
              down: !0
            }), pI.current = II.pointerId
          },
          onPointerUp: gI,
          onPointerCancel: gI,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), JI.description && (0, uI.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: JI.description
        })]
      })
    }
    const jL = {
        [RI.v.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [RI.v.next]: "sessionBasedGame:spectatorNextPlayer",
        [RI.v.swapView]: "sessionBasedGame:spectatorSwapView",
        [RI.v.flyFree]: "sessionBasedGame:spectatorFreecam",
        [RI.v.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [RI.v.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      oL = new Set([RI.v.previous, RI.v.next, RI.v.swapView]);

    function fL(II, JI) {
      return [...document.querySelectorAll(II)].flatMap((II => {
        const iI = II.getBoundingClientRect();
        return iI.width > 0 && JI(iI) && "hidden" !== getComputedStyle(II).visibility ? [iI] : []
      }))
    }

    function sL(II) {
      return null === II.watching ? "flying" : II.close ? "close" : "chase"
    }
    const tL = (0, rI.memo)((function() {
        const II = (0, ZI.m)("_spectatorHud"),
          {
            t: JI
          } = (0, yI.D)();
        return II ? (0, uI.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": sL(II),
          children: (0, uI.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, uI.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, uI.jsx)(fI.d, {
                name: "eye"
              }), JI("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      SL = (0, rI.memo)((function() {
        const II = (0, ZI.m)("_spectatorHud"),
          JI = (0, ZI.m)("customButtons"),
          {
            t: iI
          } = (0, yI.D)();
        if (!II) return null;
        const pI = (null !== JI && void 0 !== JI ? JI : []).filter((II => void 0 !== jL[II.id]));
        return 0 === pI.length ? null : (0, uI.jsx)(TL, {
          children: pI.map((II => (0, uI.jsx)(dL, {
            button: II,
            label: iI(jL[II.id])
          }, II.id)))
        })
      }));

    function TL(II) {
      let {
        children: JI
      } = II;
      const iI = (0, rI.useRef)(null),
        {
          isTouchScreen: pI
        } = (0, hI.o)(["isTouchScreen"]),
        mI = (0, rI.useRef)(null);
      return (0, wI.d)(DJ.e, (() => {
        var II;
        null === (II = mI.current) || void 0 === II || II.call(mI)
      })), (0, rI.useLayoutEffect)((() => {
        const II = iI.current;
        if (!pI || !II) return;
        const JI = () => {
          II.style.removeProperty("translate");
          const JI = II.getBoundingClientRect(),
            iI = fL(".JoystickBase, .TouchSprintHit", (II => II.left < JI.right && II.right > JI.left && II.bottom > JI.top)).map((II => II.top)),
            pI = (0, DJ.l)(JI.left, JI.right, -1 / 0);
          null !== pI && iI.push(pI);
          let rI = 0 === iI.length ? 0 : JI.bottom + 6 - Math.min(...iI);
          for (let II = 0; rI > 0 && II < 3; II++) {
            const II = JI.top - rI,
              iI = JI.bottom - rI,
              pI = fL(".Joystick.Resting .JoystickBase, .TouchSprintHit", (pI => pI.left < JI.right && pI.right > JI.left && pI.top < iI + 6 && pI.bottom > II)).map((II => II.top));
            if (0 === pI.length) break;
            rI = JI.bottom + 6 - Math.min(...pI)
          }
          rI > 0 && II.style.setProperty("translate", `0 ${-Math.ceil(rI)}px`)
        };
        mI.current = JI, JI();
        const rI = new ResizeObserver(JI);
        return rI.observe(II), rI.observe(II.parentElement), window.addEventListener("resize", JI), () => {
          mI.current = null, rI.disconnect(), window.removeEventListener("resize", JI), II.style.removeProperty("translate")
        }
      }), [pI]), (0, uI.jsx)("div", {
        ref: iI,
        className: "SpectatorControlsBar",
        children: JI
      })
    }

    function dL(II) {
      let {
        button: JI,
        label: iI
      } = II;
      const pI = JI.id === RI.v.playAgain,
        rI = oL.has(JI.id),
        mI = pI ? Cr.p : Cr.g,
        gI = (0, NL.b)(JI.keycode);
      return (0, uI.jsx)(mI, {
        className: EI()("SpectatorButton", {
          SpectatorIconButton: rI,
          SpectatorPlayAgain: pI
        }),
        onClick: () => {
          VL(JI.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: rI ? iI : void 0,
        title: rI ? void 0 === gI ? iI : `${iI} (${gI})` : void 0,
        children: (0, uI.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, uI.jsx)(fI.d, {
            name: JI.icon
          }), !rI && (0, uI.jsxs)(uI.Fragment, {
            children: [(0, uI.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: iI
            }), (0, uI.jsx)(Lk.d, {
              className: "SpectatorButtonKey",
              keyCode: JI.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var aL = iI(42780),
      OL = iI(1177);

    function YL(II) {
      const JI = hI.d.get("clientEscMenuOptions");
      return "mouse" === II ? JI.mouseSensitivity : (0, OL.u)(JI)
    }
    const RL = (0, rI.memo)((function() {
      const II = (0, ZI.m)("_spectatorHud");
      return II && null !== II.watching ? (0, uI.jsx)(QL, {}) : null
    }));

    function QL() {
      const II = (0, rI.useRef)(null);
      return (0, rI.useEffect)((() => {
        const JI = II.current,
          iI = (0, Di.n)(JI);
        let pI = null;
        const rI = II => {
            if (null !== pI && pI.pointerId !== II.pointerId) return;
            const iI = 0 === II.button || 2 === II.button && "mouse" === II.pointerType;
            if (pI = iI ? {
                pointerId: II.pointerId,
                button: II.button,
                x: II.clientX,
                y: II.clientY,
                dragging: !1,
                lastX: II.clientX,
                lastY: II.clientY,
                sensitivity: YL(II.pointerType)
              } : null, null !== pI) try {
              JI.setPointerCapture(II.pointerId)
            } catch {}
          },
          mI = (II, JI) => {
            if (II.dragging)(0, aL.f)(JI.clientX - II.lastX, JI.clientY - II.lastY, II.sensitivity);
            else {
              if (Math.hypot(JI.clientX - II.x, JI.clientY - II.y) <= 12) return;
              II.dragging = !0
            }
            II.lastX = JI.clientX, II.lastY = JI.clientY
          },
          EI = II => {
            var JI;
            (null === (JI = pI) || void 0 === JI ? void 0 : JI.pointerId) === II.pointerId && mI(pI, II)
          },
          gI = II => {
            var JI;
            if ((null === (JI = pI) || void 0 === JI ? void 0 : JI.pointerId) !== II.pointerId) return;
            const iI = pI;
            pI = null, iI.dragging ? mI(iI, II) : iI.button === II.button && Math.hypot(II.clientX - iI.x, II.clientY - iI.y) <= 12 && VL(2 === iI.button ? RI.v.previous : RI.v.view)
          },
          wI = II => {
            var JI;
            (null === (JI = pI) || void 0 === JI ? void 0 : JI.pointerId) === II.pointerId && (pI = null)
          };
        return JI.addEventListener("pointerdown", rI), JI.addEventListener("pointermove", EI), JI.addEventListener("pointerup", gI), JI.addEventListener("pointercancel", wI), JI.addEventListener("lostpointercapture", wI), () => {
          iI(), JI.removeEventListener("pointerdown", rI), JI.removeEventListener("pointermove", EI), JI.removeEventListener("pointerup", gI), JI.removeEventListener("pointercancel", wI), JI.removeEventListener("lostpointercapture", wI), (0, aL.h)()
        }
      }), []), (0, uI.jsx)("div", {
        ref: II,
        className: "SpectatorViewCatcher"
      })
    }
    var UL = iI(4366);
    const lL = function(II) {
        const JI = new URLSearchParams(II).get("prepaint");
        return "zero" === JI || "near" === JI || "off" === JI ? JI : null
      }("undefined" === typeof window ? "" : window.location.search),
      vL = (zL = lL, BL = rg.c.prepaint_near_v1, "off" === zL ? null : null !== zL && void 0 !== zL ? zL : "near" === BL ? "near" : null);
    var zL, BL;

    function IX(II) {
      null !== lL && "off" !== lL && console.log(`[prepaint] ${II} at ${Math.round(performance.now())} ms`)
    }
    var JX = iI(42782),
      iX = iI(12401);

    function pX(II) {
      return function(II) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return II("hidden"), () => {};
        let JI, iI = !1;
        const pI = pI => {
            iI || (iI = !0, cancelAnimationFrame(rI), clearTimeout(JI), clearTimeout(mI), II(pI))
          },
          rI = requestAnimationFrame((() => {
            JI = setTimeout((() => {
              pI("frame")
            }), 0)
          })),
          mI = setTimeout((() => {
            pI("backstop")
          }), 1e3);
        return () => {
          iI = !0, cancelAnimationFrame(rI), clearTimeout(JI), clearTimeout(mI)
        }
      }((JI => {
        IX(`starting what waited for the show (${JI})`), (0, pg.unstable_batchedUpdates)(II)
      }))
    }
    const rX = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    const mX = (0, iI(4581).c)() ? (0, rI.lazy)((() => Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(300)]).then((() => iI(56124))))) : null,
      EX = (0, rI.memo)((function(II) {
        let {
          shown: JI
        } = II;
        const iI = function(II) {
            const [JI] = (0, rI.useState)((() => new LI.h(II, null === vL || II ? null : pX)));
            return (0, rI.useEffect)((() => () => {
              JI.dispose()
            }), [JI]), JI
          }(JI),
          [mI] = (0, rI.useState)((() => JI ? null : new JX.h(void 0, void 0, (II => {
            pI.b.noteWorkDuringAdmissionWait(II)
          }))));
        return (0, rI.useEffect)((() => null === mI ? void 0 : (0, JX.r)(mI)), [mI]), (0, rI.useLayoutEffect)((() => {
          JI && (null === mI || void 0 === mI || mI.show(), iI.show())
        }), [JI, iI, mI]), (0, uI.jsx)(LI.d.Provider, {
          value: iI,
          children: (0, uI.jsx)(JX.e.Provider, {
            value: mI,
            children: (0, uI.jsx)(gX, {})
          })
        })
      })),
      gX = (0, rI.memo)((function() {
        const {
          isUiHidden: II,
          isUiHiddenByCamera: JI,
          isUiHiddenByPostMatch: iI,
          isChatFoldedByPostMatch: pI,
          worldPanelHud: mI,
          isTouchScreen: gI
        } = (0, hI.o)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), wI = (0, Ox.e)(), MI = CL(), xI = (0, LI.n)(), kI = (0, rI.useRef)(null), eI = (0, ZI.m)("showKillfeed");
        return function() {
            const II = (0, LI.n)();
            (0, rI.useEffect)((() => II.whenShown(XI)), [II])
          }(),
          function() {
            const II = (0, ZI.m)("inventoryColourOverride");
            (0, rI.useEffect)((() => {
              if (!II) return;
              const {
                panel: JI,
                slot: iI,
                slotSelected: pI,
                slotUnavailable: rI
              } = lJ(II), mI = document.documentElement.style;
              return mI.setProperty("--InventoryPanelColour", JI), mI.setProperty("--InventorySlotColour", iI), mI.setProperty("--InventorySlotSelectedColour", pI), mI.setProperty("--InventorySlotUnavailableColour", rI), () => {
                mI.removeProperty("--InventoryPanelColour"), mI.removeProperty("--InventorySlotColour"), mI.removeProperty("--InventorySlotSelectedColour"), mI.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [II])
          }(), ii(), (0, rI.useLayoutEffect)((() => xI.atShow((() => {
            var II;
            null === (II = kI.current) || void 0 === II || II.classList.remove("PreMounted")
          }))), [xI]),
          function(II, JI) {
            const iI = (0, rI.useContext)(JX.e);
            (0, rI.useEffect)((() => {
              const pI = vL;
              if (null === pI || null === iI || JI.shown) return;
              let rI = !1,
                mI = null;
              const EI = () => {
                  var JI, iI, rI;
                  null === (JI = mI) || void 0 === JI || JI(), mI = null, null === (iI = II.current) || void 0 === iI || iI.classList.remove(rX[pI]), null === (rI = II.current) || void 0 === rI || rI.removeAttribute("inert")
                },
                gI = iI.whenAllMounted((() => {
                  const JI = II.current;
                  null === JI || hI.d.get("isAppSkipped") ? IX(null === JI ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (rI = !0, JI.setAttribute("inert", ""), JI.classList.add(rX[pI]), IX(`drawing ${pI}`), mI = (0, iX.f)((() => {
                    mI = null, EI(), IX("drawn")
                  })))
                })),
                wI = JI.atShow((() => {
                  null !== mI ? (EI(), IX("cut short as the UI showed")) : rI || IX("not drawn before the UI showed")
                }));
              return () => {
                gI(), wI(), EI()
              }
            }), [II, JI, iI])
          }(kI, xI), (0, uI.jsxs)(uI.Fragment, {
            children: [(0, uI.jsxs)("div", {
              ref: kI,
              className: EI()("InGameUi", {
                PreMounted: !xI.shown,
                Hidden: II,
                HiddenByCamera: JI,
                HiddenByPostMatch: iI,
                ChatFoldedByPostMatch: pI,
                HiddenByWorldPanel: null !== mI,
                WorldPanelTouchControl: "touchControls" === mI
              }),
              ...MI,
              children: [(0, uI.jsxs)(JX.l, {
                children: [(0, uI.jsx)(RL, {}), (0, uI.jsx)(Fm.b, {}), (0, uI.jsx)(Wm, {})]
              }), (0, uI.jsx)(LI.j, {
                children: (0, uI.jsx)(jm, {})
              }), (0, uI.jsxs)(JX.l, {
                children: [(0, uI.jsx)(uk, {}), (0, uI.jsx)(Hk, {}), gI && (0, uI.jsx)(hk, {})]
              }), (0, uI.jsxs)(JX.l, {
                children: [(0, uI.jsx)(Dr, {}), (0, uI.jsx)(rE, {}), (0, uI.jsx)(KE, {}), (0, uI.jsx)(nE, {}), (0, uI.jsx)(AE, {})]
              }), (0, uI.jsx)(LI.j, {
                children: (0, uI.jsx)(mm, {
                  children: (0, uI.jsx)(rm, {})
                })
              }), (0, uI.jsx)(LI.j, {
                children: (0, uI.jsx)(qm, {})
              }), (0, uI.jsxs)(JX.l, {
                children: [(0, uI.jsx)(Pk.d, {}), (0, uI.jsx)(yL, {})]
              }), null, (0, uI.jsxs)(JX.l, {
                children: [(0, uI.jsx)(bk.d, {}), (0, uI.jsx)(Wk.e, {})]
              }), (0, uI.jsx)(JX.l, {
                children: (0, uI.jsx)(Xr.p, {})
              }), (0, uI.jsx)(JX.l, {
                children: (0, uI.jsx)(PX, {
                  showChat: wI
                })
              }), (0, uI.jsxs)(JX.l, {
                children: [(0, uI.jsx)(jk, {}), (0, uI.jsx)(ek, {}), (0, uI.jsx)(tL, {}), (0, uI.jsx)(Xr.l, {})]
              }), (0, uI.jsxs)("div", {
                className: EI()("RightElements", {
                  RightElementsTouchscreen: gI
                }),
                "data-camera-keeper-host": "",
                children: [(0, uI.jsxs)("div", {
                  className: dm.q,
                  "data-holds-camera-keeper": "",
                  children: [(0, uI.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, uI.jsx)(JX.l, {
                      children: (0, uI.jsx)(rk.d, {})
                    }), (0, uI.jsx)(JX.l, {
                      children: (0, uI.jsx)(sI, {})
                    }), (0, uI.jsxs)("div", {
                      className: dm.s,
                      "data-holds-camera-keeper": "",
                      children: [(0, uI.jsx)(JX.l, {
                        children: (0, uI.jsx)(OE.b, {})
                      }), gi.featureFlags.useSocialFeatures && (0, uI.jsx)(LI.j, {
                        children: (0, uI.jsx)(YE.e, {
                          placement: "inGame"
                        })
                      })]
                    }), gi.featureFlags.useSocialFeatures && (0, uI.jsx)(LI.j, {
                      children: (0, uI.jsx)(ig, {})
                    }), gi.featureFlags.useSocialFeatures && (0, uI.jsx)(LI.j, {
                      children: (0, uI.jsx)(eg, {})
                    }), eI && (0, uI.jsx)(LI.j, {
                      children: (0, uI.jsx)(zm, {})
                    }), (0, uI.jsx)(JX.l, {
                      children: (0, uI.jsx)(FL.c, {})
                    })]
                  }), gi.featureFlags.useSocialFeatures && (0, uI.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, uI.jsx)(JX.l, {
                      children: (0, uI.jsx)(wk.d, {})
                    })
                  })]
                }), (0, uI.jsxs)(JX.l, {
                  children: [(0, uI.jsx)(Xr.d, {
                    placement: "topRight"
                  }), (0, uI.jsx)(DX, {})]
                })]
              }), mX && (0, uI.jsx)(rI.Suspense, {
                fallback: null,
                children: (0, uI.jsx)(mX, {})
              }), (0, uI.jsx)("div", {
                className: "LeftCentre",
                children: (0, uI.jsx)(JX.l, {
                  children: (0, uI.jsx)(WL, {})
                })
              }), (0, uI.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": gI ? "" : void 0,
                children: [(0, uI.jsxs)(LI.j, {
                  children: [(0, uI.jsx)(qI.e, {}), (0, uI.jsx)(WI, {})]
                }), (0, uI.jsx)(JX.l, {
                  children: (0, uI.jsx)(MX, {})
                }), (0, uI.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": gI ? "" : void 0,
                  children: [(0, uI.jsx)("div", {
                    className: EI()("BottomLeftElements", {
                      Touch: gI
                    }),
                    children: (0, uI.jsxs)(JX.l, {
                      children: [(0, uI.jsx)(Hg, {}), !gI && (0, uI.jsx)(UL.c, {})]
                    })
                  }), (0, uI.jsx)(JX.l, {
                    children: (0, uI.jsx)(eX, {
                      isTouchScreen: gI
                    })
                  }), (0, uI.jsx)(JX.l, {
                    children: (0, uI.jsx)(bE, {
                      isTouchScreen: gI
                    })
                  })]
                })]
              }), (0, uI.jsx)("div", {
                className: "MiddleLeft"
              }), gI && (0, uI.jsx)(JX.l, {
                children: (0, uI.jsx)(ap, {})
              }), (0, uI.jsx)("div", {
                className: "CameraFadeHost",
                ref: Di.l
              })]
            }), (0, uI.jsx)(LI.j, {
              children: (0, uI.jsx)(Tk.e, {})
            }), (0, uI.jsx)(LI.j, {
              children: (0, uI.jsx)(Ak, {})
            }), (0, uI.jsx)(JX.l, {
              first: !0,
              children: (0, uI.jsx)(ax, {})
            }), (0, uI.jsx)(JX.l, {
              first: !0,
              children: (0, uI.jsx)(dk.j, {})
            }), (0, uI.jsx)(LI.j, {
              children: (0, uI.jsx)(wX, {})
            })]
          })
      }));

    function wX() {
      return (0, rI.useEffect)((() => {
        const II = setTimeout((() => {
          (0, eI.m)()
        }), 0);
        return () => {
          clearTimeout(II), eI.p.BX(!1)
        }
      }), []), null
    }
    const MX = (0, rI.memo)((function() {
        const II = (0, wI.h)("aimingOverlay", "none");
        (0, FI.e)();
        const JI = (0, ZI.o)("middleTextUpper"),
          iI = (0, ZI.o)("middleTextLower"),
          pI = "sniper" === II;
        return (0, uI.jsxs)("div", {
          className: "MiddleTextBottom",
          style: pI ? {
            visibility: "hidden"
          } : {},
          children: [(0, uI.jsx)(kX, {
            text: JI,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: uX,
            shown: !pI
          }), (0, uI.jsx)(kX, {
            text: iI,
            className: "MiddleText",
            maxHeightFraction: xX,
            shown: !pI
          })]
        })
      })),
      uX = .3,
      xX = .2;

    function kX(II) {
      let {
        text: JI,
        className: iI,
        maxHeightFraction: pI,
        shown: mI
      } = II;
      const EI = (0, rI.useRef)(null),
        gI = (0, rI.useRef)(null);
      return function(II, JI, iI, pI) {
        (0, rI.useLayoutEffect)((() => {
          const pI = II.current,
            rI = JI.current;
          if (!pI || !rI) return;
          let mI = -1,
            EI = -1;
          const gI = II => (rI.style.setProperty("zoom", String(II)), pI.getBoundingClientRect().height),
            wI = () => {
              const II = document.documentElement.clientHeight * iI;
              let JI = 1;
              if (gI(1) > II) {
                let iI = .5,
                  pI = 1;
                for (let JI = 0; JI < 6; JI++) {
                  const JI = (iI + pI) / 2;
                  gI(JI) <= II ? iI = JI : pI = JI
                }
                JI = iI
              }
              EI = gI(JI), mI = pI.getBoundingClientRect().width
            };
          wI();
          let MI = 0;
          const uI = () => {
              cancelAnimationFrame(MI), MI = requestAnimationFrame(wI)
            },
            xI = new ResizeObserver((() => {
              const {
                width: II,
                height: JI
              } = pI.getBoundingClientRect();
              II === mI && JI === EI || uI()
            }));
          return xI.observe(pI), window.addEventListener("resize", uI), () => {
            xI.disconnect(), window.removeEventListener("resize", uI), cancelAnimationFrame(MI), rI.style.removeProperty("zoom")
          }
        }), [II, JI, iI, pI])
      }(EI, gI, pI, JI.content), (0, gr.f)(mI && JI.hasText, gI, JI.content), (0, uI.jsx)("div", {
        ref: EI,
        className: "MiddleTextFit",
        children: (0, uI.jsx)(Gk, {
          ref: gI,
          text: JI,
          className: iI
        })
      })
    }
    const eX = (0, rI.memo)((function(II) {
        let {
          isTouchScreen: JI
        } = II;
        const iI = (0, wI.h)("aimingOverlay", "none");
        (0, FI.e)();
        const pI = (0, ZI.m)("useInventory"),
          rI = JI ? 1 : RJ.b.scale();
        return (0, uI.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === iI ? "hidden" : void 0,
            zoom: 1 === rI ? void 0 : rI
          },
          children: [(0, uI.jsx)(xI, {}), (0, uI.jsx)(Xr.d, {}), (0, uI.jsx)(SL, {}), (0, uI.jsx)(Hr, {}), (0, uI.jsx)(LI.j, {
            children: (0, uI.jsx)(Ek, {})
          }), (0, uI.jsxs)("div", {
            className: "HotBarRow",
            children: [pI ? (0, uI.jsx)(SJ, {}) : (0, uI.jsx)(dJ, {}), (0, uI.jsx)(UJ, {})]
          })]
        })
      })),
      PX = (0, rI.memo)((function(II) {
        let {
          showChat: JI
        } = II;
        const {
          t: iI
        } = (0, yI.D)(), {
          clientEscMenuOptions: pI,
          sessionReplayRecording: mI,
          isTouchScreen: gI
        } = (0, hI.o)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, FI.e)();
        const {
          userContext: wI,
          isUserContextUpdating: MI
        } = (0, HI.b)(), xI = (0, ZI.m)("hideCoordinates"), {
          lobbyName: eI,
          shownLobbyName: PI
        } = (0, UI.n)("connectedGame"), DI = (0, kI.d)(), [LI, XI] = (0, rI.useState)(null);
        (0, rI.useEffect)((() => {
          MI || RE.e.getFavouriteLobbies(wI).then((II => {
            console.log("Got favourite lobbies", II), XI(II)
          }))
        }), [MI, wI]);
        const qI = (0, rI.useRef)(null);
        return (0, rI.useLayoutEffect)((() => {
          const II = qI.current,
            JI = document.documentElement,
            iI = new ResizeObserver((() => {
              JI.style.setProperty("--InGameHeaderRowsHeight", `${II.offsetHeight}px`)
            }));
          return iI.observe(II), () => {
            iI.disconnect(), JI.style.removeProperty("--InGameHeaderRowsHeight")
          }
        }), []), aE(qI), (0, uI.jsxs)(uI.Fragment, {
          children: [(0, uI.jsxs)("div", {
            className: EI()(dm.p, {
              Touchscreen: gI
            }),
            ref: qI,
            children: [(0, uI.jsxs)("div", {
              className: "InGameHeader",
              children: [(0, uI.jsxs)("div", {
                className: "InGameHeaderLogo",
                onMouseDown: II => {
                  II.stopPropagation(), II.preventDefault()
                },
                onClick: () => {
                  xJ.b.toggleFromKey(kJ.w)
                },
                children: [(0, uI.jsx)(Ag.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), (0, uI.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, uI.jsxs)("div", {
                className: "InGameHeaderGameName",
                children: [null === DI && (0, uI.jsx)(Ag.d, {}), DI]
              }), (0, uI.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, uI.jsx)("div", {
                className: "InGameHeaderLobbyName",
                children: PI
              }), (0, pw.s)(eI) && (0, uI.jsx)(oI.g, {
                tooltipInner: (0, uI.jsx)("div", {
                  children: iI(null !== LI && LI.includes(eI) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
                }),
                children: (0, uI.jsx)("div", {
                  children: (0, uI.jsx)(Cr.B, {
                    isLiked: null !== LI && LI.includes(eI),
                    onClick: () => {
                      try {
                        if (!LI) return;
                        LI.includes(eI) ? (RE.e.unfavouriteLobby(wI, eI).catch((II => {
                          console.error("Failed to favourite lobby", II)
                        })), XI(LI.filter((II => II !== eI)))) : (RE.e.favouriteLobby(wI, eI).catch((II => {
                          console.error("Failed to favourite lobby", II)
                        })), XI([...LI, eI]))
                      } catch (II) {
                        console.error("Failed to like lobby", II)
                      }
                    },
                    isLoading: null === LI
                  })
                })
              }), (0, uI.jsx)(Sk, {})]
            }), (0, uI.jsx)(Bx, {
              show: pI.showFPS,
              asText: mI
            }), !xI && pI.showCoordinates && (0, uI.jsx)(ik, {}), !xI && pI.showChunkCoordinates && (0, uI.jsx)(pk, {}), (0, uI.jsx)(fk, {})]
          }), (0, uI.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, uI.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: JI && (0, uI.jsx)(ji, {})
            })
          })]
        })
      })),
      DX = (0, rI.memo)((function() {
        var II, JI;
        (0, FI.e)();
        const iI = (0, ZI.o)("RightInfoText"),
          pI = null !== (II = null === (JI = (0, ZI.m)("survivalOnboarding")) || void 0 === JI ? void 0 : JI.goals) && void 0 !== II ? II : null,
          [mI, gI] = (0, rI.useState)(null);
        (0, DJ.p)(mI, ".RightElements");
        const wI = (0, rI.useRef)(null),
          xI = (0, km.e)(wI, "y", String(iI.hasText)),
          {
            isTouchScreen: kI
          } = (0, hI.o)(["isTouchScreen"]);
        return iI.hasText || pI ? (0, uI.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, uI.jsxs)("div", {
            ref: gI,
            className: "RightInfoStack",
            children: [pI && (0, uI.jsx)(jI, {
              goals: pI
            }), (0, uI.jsx)(Gk, {
              ref: wI,
              text: iI,
              className: EI()("RightInfoDiv", {
                Scrollable: kI && (xI.before || xI.after)
              }),
              children: (0, uI.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, uI.jsx)(MI.c, {
                  text: iI.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  39144: (II, JI, iI) => {
    iI.d(JI, {
      b: () => PI,
      c: () => uI,
      f: () => xI,
      g: () => MI,
      i: () => DI,
      m: () => eI,
      n: () => kI,
      p: () => LI
    });
    var pI = iI(773),
      rI = iI(813),
      mI = iI(3366),
      EI = iI(39151),
      gI = iI(6500);
    const wI = 420,
      MI = 200,
      uI = .146,
      xI = 16;

    function kI(II, JI) {
      const iI = (II - 2 * xI) / gI.d,
        pI = Math.floor(Math.min(JI, wI, iI));
      return pI >= MI ? pI : 0
    }

    function eI(II, JI) {
      const iI = II.slice(-pI.b.length),
        rI = new Uint32Array(pI.b.length);
      for (let EI = 0; EI < pI.b.length; EI++) {
        var mI;
        const II = null !== (mI = iI[EI]) && void 0 !== mI ? mI : null,
          pI = null === II ? void 0 : JI(II.name);
        void 0 !== pI && (rI[EI] = pI | XI(II) << 16)
      }
      return rI
    }
    const PI = 15;

    function DI(II) {
      return II.some((II => II >>> 16 > 0))
    }

    function LI(II) {
      return rI.s.some((JI => {
        var iI, pI;
        const rI = II[JI],
          gI = void 0 === rI || null === (iI = (0, mI.k)(JI, rI)) || void 0 === iI ? void 0 : iI.attachments;
        return null !== (pI = null === gI || void 0 === gI ? void 0 : gI.some((II => {
          var JI;
          return void 0 !== II.animation || void 0 !== (0, EI.c)(null !== (JI = II.texture) && void 0 !== JI ? JI : II.modelGlb)
        }))) && void 0 !== pI && pI
      }))
    }

    function XI(II) {
      var JI, iI;
      const pI = null === II || void 0 === II || null === (JI = II.attributes) || void 0 === JI || null === (iI = JI.customAttributes) || void 0 === iI ? void 0 : iI.enchantmentTier,
        rI = "string" === typeof pI ? /^Tier ([1-5])$/.exec(pI) : null;
      return null === rI ? 0 : Number(rI[1])
    }
  },
  42799: (II, JI, iI) => {
    iI.d(JI, {
      c: () => cI
    });
    var pI = iI(66),
      rI = iI(88),
      mI = iI(1427),
      EI = iI.n(mI),
      gI = iI(12),
      wI = iI(6171),
      MI = iI(19),
      uI = iI(1566),
      xI = iI(42210),
      kI = iI(12410),
      eI = iI(1481),
      PI = iI(4672),
      DI = iI(12360),
      LI = iI(12392),
      XI = iI(42757),
      HI = iI(42328),
      qI = iI(12401),
      hI = iI(5064),
      ZI = iI(1746),
      KI = iI(853);
    iI(12420);
    var yI = iI(1453);

    function cI() {
      const {
        t: II
      } = (0, uI.D)(), {
        userContext: JI
      } = (0, eI.b)(), iI = (0, pI.useMemo)((() => (0, DI.p)((0, PI.y)(JI))), [JI, JI.getOwnedCosmeticPacks(), JI.dailyDrop]), mI = (0, pI.useRef)(iI);
      mI.current = iI;
      const [EI, cI] = (0, pI.useState)(null), [CI, FI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        (0, hI.i)();
        const II = function() {
          return II = (0, ZI.n)("joinWarm"), JI = KI.c.join_wait_prewarm_v1, "on" === II ? null : "off" === II ? "joinWarm=off" : "join_waits" === JI ? null : "control arm";
          var II, JI
        }();
        if (null !== II) return void(0, kI.A)(II);
        const JI = "nearZero" === (0, LI.c)();
        let iI, pI = !1,
          rI = !1,
          EI = () => {},
          uI = null,
          eI = !1,
          PI = "pending",
          yI = null;
        const nI = () => !pI && (0, xI.h)() && !gI.d.get("isAppSkipped"),
          CI = () => {
            const II = (0, DI.e)(mI.current),
              JI = II.join(" ");
            if (null === yI || yI.urls !== JI) {
              const iI = {
                urls: JI,
                decoded: "pending"
              };
              yI = iI, (0, qI.i)(II, qI.b, {
                lowPriority: !0
              }).then((II => {
                iI.decoded = II, VI()
              }))
            }
            return "decoded" === yI.decoded
          },
          NI = () => {
            let II = !1;
            if (JI) {
              const JI = (0, DI.m)(mI.current),
                pI = JI >= 0 && !(0, hI.k)("emote wheel highlight");
              if (!(0, hI.k)("emote wheel closed") || pI && !eI) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (pI) {
                var iI;
                if (CI()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: JI
                };
                II = "pending" === (null === (iI = yI) || void 0 === iI ? void 0 : iI.decoded)
              }
            }
            const pI = (0, XI.o)("all");
            if (void 0 !== pI) {
              if ("decoded" === PI) return {
                kind: "line",
                look: (0, hI.c)(XI.l[pI][0]),
                line: pI
              };
              II = II || "pending" === PI
            }
            return II ? "wait" : null
          },
          AI = (II, JI) => {
            const iI = performance.now(),
              mI = (0, hI.m)(II.look),
              gI = EI => {
                uI = null, pI || ("line" === II.kind ? FI(null) : cI({
                  bx: !1,
                  highlightSlotIdx: null
                })), EI && mI(), (0, kI.w)(II.look, EI ? "drawn" : "cut short as the join's waits closed", performance.now() - iI), JI(), rI = !1
              };
            uI = () => {
              EI(), gI(!1)
            }, "line" === II.kind ? FI(II.line) : (eI = !0, cI({
              bx: !0,
              highlightSlotIdx: II.highlightSlotIdx
            })), EI = (0, qI.f)((() => {
              if ("emote wheel highlight" !== II.look) return gI(!0), void VI();
              const JI = setTimeout((() => {
                gI(!0), VI()
              }), LI.b);
              EI = () => {
                clearTimeout(JI)
              }
            }))
          };

        function VI() {
          if (rI || !nI()) return;
          const II = NI();
          if ("wait" !== II) {
            if (null === II) return eI = !1, void cI(null);
            rI = !0, EI = (0, qI.s)(qI.o, (II => {
              const JI = nI() ? NI() : null;
              if ("wait" === JI || null === JI) return II(), rI = !1, void VI();
              AI(JI, II)
            }))
          }
        }
        const bI = () => {
            null !== uI ? uI() : (EI(), rI = !1)
          },
          WI = () => {
            bI(), eI = !1, cI(null)
          };
        (0, qI.i)(Object.values(HI.e), XI.d, {
          lowPriority: !0
        }).then((II => {
          PI = II, VI()
        })), CI();
        const GI = (0, xI.k)((() => {
            clearTimeout(iI), (0, xI.h)() ? VI() : iI = setTimeout((() => {
              (0, xI.h)() || WI()
            }), 0)
          })),
          jI = wI.c.onShownPackChange(hI.i),
          oI = MI.p.subscribe("appManagerUpdated|isAppSkipped", (II => {
            II ? WI() : VI()
          }));
        return VI(), () => {
          pI = !0, clearTimeout(iI), GI(), jI(), MI.p.unsubscribe(oI), bI()
        }
      }), []), (0, yI.jsxs)(yI.Fragment, {
        children: [null !== EI && (0, rI.createPortal)((0, yI.jsx)(nI, {
          slots: iI,
          look: EI,
          centreLabel: (0, DI.h)(iI, EI.highlightSlotIdx, II)
        }), document.body), null !== CI && (0, yI.jsx)(XI.g, {
          index: CI
        })]
      })
    }

    function nI(II) {
      let {
        slots: JI,
        look: iI,
        centreLabel: rI
      } = II;
      const mI = (0, pI.useRef)(null);
      return (0, pI.useLayoutEffect)((() => {
        var II;
        null === (II = mI.current) || void 0 === II || II.toggleAttribute("inert", !0)
      }), []), (0, yI.jsx)("div", {
        ref: mI,
        className: EI()((0, DI.k)({
          closed: !0,
          closedDrawing: iI.bx,
          closedHighlight: null !== iI.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, yI.jsx)(DI.c, {
          slots: JI,
          highlightedSlotIdx: iI.highlightSlotIdx,
          centreLabel: rI
        })
      })
    }
  },
  42790: (II, JI, iI) => {
    iI.d(JI, {
      e: () => nI
    });
    var pI = iI(66),
      rI = iI(42792),
      mI = iI(2640),
      EI = iI(756),
      gI = iI(19),
      wI = iI(1427),
      MI = iI.n(wI),
      uI = iI(42286),
      xI = iI(5038),
      kI = iI(5608),
      eI = iI(5060),
      PI = iI(5046),
      DI = iI(6662),
      LI = iI(42293),
      XI = iI(12),
      HI = iI(2740),
      qI = iI(4325),
      hI = iI(441),
      ZI = iI(7976),
      KI = iI(2734),
      yI = iI(114),
      cI = iI(1453);
    const nI = (0, pI.memo)((function() {
      const II = (0, rI.d)(),
        JI = (0, KI.n)("players"),
        iI = (0, KI.n)("lobbyLeaderboardRows"),
        gI = (0, KI.n)("hiddenPlayerNames"),
        wI = (0, pI.useRef)(null),
        [uI, xI] = (0, pI.useReducer)((II => II + 1), 0);
      if ((0, pI.useEffect)((() => (0, HI.c)((() => {
          xI()
        }))), []), !II) return null;
      const eI = [...JI.ids],
        PI = {},
        DI = {};
      for (const pI of eI) {
        var LI, XI;
        PI[pI] = null === (LI = iI[pI]) || void 0 === LI ? void 0 : LI.colour;
        const II = null === (XI = iI[pI]) || void 0 === XI ? void 0 : XI.values;
        II && (DI[pI] = {
          ...II
        })
      }
      const yI = Object.keys(II);
      yI.sort(((JI, iI) => II[JI].sortPriority - II[iI].sortPriority)), eI.sort(((JI, iI) => {
        if (!DI[JI] || !DI[iI]) return 0;
        for (const pI of yI) {
          const rI = DI[JI][pI],
            mI = DI[iI][pI];
          let EI = 0;
          if ("string" == typeof rI && "string" == typeof mI ? EI = rI.localeCompare(mI) : "number" == typeof rI && "number" == typeof mI ? EI = rI - mI : "number" == typeof rI && "string" == typeof mI ? EI = 1 : "string" == typeof rI && "number" == typeof mI && (EI = -1), EI) return EI * ("ascending" === II[pI].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const pI of eI) {
        var nI, FI, NI;
        const {
          name: II,
          ranks: rI,
          cosmetics: mI
        } = JI.byId[pI], gI = [], wI = null !== (nI = null === (FI = iI[pI]) || void 0 === FI || null === (NI = FI.tags) || void 0 === NI ? void 0 : NI.flatMap((II => 0 === II.length ? II : [...II, String.fromCharCode(8198)]))) && void 0 !== nI ? nI : [];
        gI.push(...wI), gI.push(...(0, hI.n)(rI, II, (null === mI || void 0 === mI ? void 0 : mI.nameColour) === EI.e || null === mI || void 0 === mI ? void 0 : mI.nameColour)), DI[pI] ??= {}, DI[pI].name = gI
      }

      function AI(II, iI) {
        if (DI[II] && void 0 !== DI[II][iI]) {
          if ("name" === iI) {
            const {
              name: pI,
              cosmetics: rI
            } = JI.byId[II];
            return (0, cI.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [rI && (0, cI.jsx)(qI.b, {
                cosmetics: rI
              }), " ", (0, cI.jsx)(mI.c, {
                text: DI[II][iI],
                friendBadgeFor: (0, HI.f)(pI, gI) ? pI : void 0
              })]
            })
          }
          return (0, cI.jsx)(mI.c, {
            text: DI[II][iI]
          })
        }
        return ""
      }
      const VI = Object.keys(II).filter((JI => !0 !== II[JI].hidden)).map((JI => {
        var iI;
        return {
          key: JI,
          header: (0, cI.jsx)("div", {
            className: MI()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === JI
            }),
            children: (0, cI.jsx)(mI.c, {
              text: null !== (iI = II[JI].displayName) && void 0 !== iI ? iI : ""
            })
          })
        }
      }));
      return (0, cI.jsx)("div", {
        ref: wI,
        className: "LobbyLeaderboard",
        children: (0, cI.jsx)(ZI.d, {
          columns: VI,
          rows: eI,
          getRowKey: II => II,
          renderRow: iI => {
            const pI = iI !== JI.localId;
            return (0, cI.jsx)(CI, {
              playerId: iI,
              playerName: JI.byId[iI].name,
              isOtherPlayer: pI,
              opensProfileCard: (0, kI.l)(pI, JI.byId[iI].name, gI),
              lobbyLeaderboardInfo: II,
              getPlayerValue: AI,
              playerColors: PI
            })
          }
        })
      })
    }));

    function CI(II) {
      let {
        playerId: JI,
        playerName: iI,
        isOtherPlayer: rI,
        opensProfileCard: mI,
        lobbyLeaderboardInfo: EI,
        getPlayerValue: wI,
        playerColors: HI
      } = II;
      const qI = (0, pI.useRef)(null);
      (0, pI.useEffect)((() => () => {
        xI.b.closeIfOwner(qI)
      }), []);
      const hI = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            gI.p.Mx("OpenReportMenu", {
              playerEId: JI,
              playerName: iI,
              ME: null,
              serverChatMsgId: null
            })
          }
        },
        ZI = () => ({
          ...(0, kI.i)(JI, iI),
          showLocation: !1,
          status: null,
          extraActions: [hI],
          moderationActions: null === iI ? [] : (0, LI.c)(iI),
          friendRequestSource: "leaderboard"
        });
      return (0, cI.jsxs)("tr", {
        ref: qI,
        className: MI()({
          LobbyLeaderboardOwnRow: !rI
        }),
        "data-pad-focusable": mI || void 0,
        [xI.f]: mI || void 0,
        onClick: mI ? () => {
          var II;
          xI.b.toggle(qI, {
            ...ZI(),
            anchor: null !== (II = qI.current.querySelector(".PlayerPfpAndName")) && void 0 !== II ? II : qI.current
          })
        } : void 0,
        onContextMenu: mI ? II => {
          (0, eI.f)(qI, II, ZI(), XI.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: mI ? II => {
          (0, PI.c)(II, (() => (0, kI.i)(JI, iI).playerSocialPreview))
        } : void 0,
        children: [Object.keys(EI).map((II => !0 === EI[II].hidden ? null : (0, cI.jsxs)("td", {
          className: MI()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === II,
            LobbyLeaderboardValueHighlighted: !rI
          }),
          children: [(0, cI.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: wI(JI, II)
          }), (0, cI.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: HI[JI]
            }
          })]
        }, II))), rI && !mI && (0, cI.jsx)(uI.d, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: qI,
          options: [{
            icon: hI.icon,
            text: hI.text,
            onPointerDown: hI.onClick
          }, ...null === iI || yI.featureFlags.useSocialFeatures ? [] : (0, DI.b)(null, iI)]
        })]
      })
    }
  },
  42468: (II, JI, iI) => {
    iI.d(JI, {
      e: () => hI,
      h: () => ZI,
      k: () => yI,
      l: () => qI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1566),
      EI = iI(2734),
      gI = iI(1908),
      wI = iI(4325),
      MI = iI(2640),
      uI = iI(42465),
      xI = iI(42472),
      kI = iI(7886);
    const eI = 3,
      PI = XI((0, kI.b)("#35436e"));

    function DI(II) {
      const JI = (0, kI.b)(II);
      if (LI(JI)) return II;
      for (let iI = 5; iI < 100; iI += 5) {
        const II = (0, kI.b)((0, kI.c)(JI.map((II => II + (255 - II) * iI / 100))));
        if (LI(II)) return (0, kI.c)(II)
      }
      return "#ffffff"
    }

    function LI(II) {
      return JI = XI(II), iI = PI, (Math.max(JI, iI) + .05) / (Math.min(JI, iI) + .05) >= eI;
      var JI, iI
    }

    function XI(II) {
      const [JI, iI, pI] = II.map((II => {
        const JI = II / 255;
        return JI <= .03928 ? JI / 12.92 : ((JI + .055) / 1.055) ** 2.4
      }));
      return .2126 * JI + .7152 * iI + .0722 * pI
    }
    var HI = iI(1453);

    function qI(II) {
      var JI;
      let {
        qx: iI,
        group: pI
      } = II;
      const rI = null === (JI = iI.teamLabels) || void 0 === JI ? void 0 : JI[pI.team];
      return (0, HI.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === pI.colour ? void 0 : DI(pI.colour)
        },
        children: [void 0 !== rI && (0, HI.jsx)(MI.c, {
          text: rI
        }), void 0 === rI && pI.team]
      })
    }

    function hI(II) {
      let {
        row: JI
      } = II;
      const {
        t: iI
      } = (0, mI.D)();
      return JI.isMvp || JI.isSvp ? (0, HI.jsx)("span", {
        className: rI()("PostMatchTag", JI.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: iI(JI.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function ZI(II) {
      let {
        row: JI
      } = II;
      const {
        t: iI
      } = (0, mI.D)();
      return !0 !== JI.left ? null : (0, HI.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: iI("postMatch:left")
      })
    }
    const KI = 6;

    function yI(II) {
      let {
        view: JI
      } = II;
      const iI = JI.groups.flatMap((II => {
        if (JI.qx.teams || II.rows.length <= KI) return [{
          key: II.team,
          group: II
        }];
        const iI = Math.ceil(II.rows.length / 2);
        return [{
          key: `${II.team}-1`,
          group: {
            ...II,
            rows: II.rows.slice(0, iI)
          }
        }, {
          key: `${II.team}-2`,
          group: {
            ...II,
            rows: II.rows.slice(iI)
          }
        }]
      }));
      return (0, HI.jsx)("div", {
        className: rI()("PostMatchScoreboard", {
          SingleTable: 1 === iI.length
        }),
        children: iI.map((II => (0, HI.jsx)(cI, {
          view: JI,
          group: II.group
        }, II.key)))
      })
    }

    function cI(II) {
      var JI;
      let {
        view: iI,
        group: pI
      } = II;
      const {
        t: MI
      } = (0, mI.D)(), kI = (0, EI.n)("players"), {
        columns: eI
      } = iI.qx, PI = !iI.qx.teams;
      return (0, HI.jsxs)("table", {
        className: rI()("PostMatchTable", {
          Won: pI.won
        }),
        style: {
          "--teamColour": null !== (JI = pI.colour) && void 0 !== JI ? JI : void 0
        },
        children: [(0, HI.jsx)("thead", {
          children: (0, HI.jsxs)("tr", {
            children: [(0, HI.jsxs)("th", {
              className: "PostMatchTableName",
              children: [PI && MI("postMatch:player"), !PI && (0, HI.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, HI.jsx)(qI, {
                  qx: iI.qx,
                  group: pI
                }), pI.won && (0, HI.jsx)(gI.d, {
                  name: "trophy"
                })]
              })]
            }), eI.map((II => (0, HI.jsx)("th", {
              children: (0, HI.jsx)(xI.b, {
                column: II
              })
            }, II.key)))]
          })
        }), (0, HI.jsx)("tbody", {
          children: pI.rows.map((II => {
            const JI = (0, uI.m)(II, kI.byId);
            return (0, HI.jsxs)("tr", {
              className: rI()({
                IsLocal: II.isLocal,
                Won: II.won,
                Left: !0 === II.left
              }),
              children: [(0, HI.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, HI.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [PI && (0, HI.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: !0 === II.left ? null : (0, uI.l)(II)
                  }), (0, HI.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: JI && (0, HI.jsx)(wI.b, {
                      cosmetics: JI
                    })
                  }), (0, HI.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: II.name
                  }), (0, HI.jsx)(hI, {
                    row: II
                  }), (0, HI.jsx)(ZI, {
                    row: II
                  })]
                })
              }), eI.map((JI => {
                var iI;
                return (0, HI.jsx)("td", {
                  children: null !== (iI = II.stats[JI.key]) && void 0 !== iI ? iI : 0
                }, JI.key)
              }))]
            }, II.index)
          }))
        })]
      })
    }
  },
  42472: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI
    });
    var pI = iI(1908),
      rI = iI(2821),
      mI = iI(2640),
      EI = iI(1453);

    function gI(II) {
      let {
        column: JI
      } = II;
      const iI = JI.icon;
      return void 0 === iI ? null : "item" in iI ? (0, EI.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, EI.jsx)(rI.e, {
          itemName: iI.item,
          amount: 0
        })
      }) : (0, EI.jsx)(pI.d, {
        className: "PostMatchStatIcon",
        name: iI.icon
      })
    }

    function wI(II) {
      let {
        column: JI
      } = II;
      return (0, EI.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, EI.jsx)(gI, {
          column: JI
        }), (0, EI.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, EI.jsx)(mI.c, {
            text: JI.label
          })
        })]
      })
    }
  },
  42465: (II, JI, iI) => {
    iI.d(JI, {
      d: () => xI,
      g: () => gI,
      j: () => MI,
      l: () => uI,
      m: () => kI,
      p: () => EI
    });
    var pI = iI(468),
      rI = iI(7271);
    const mI = 4;

    function EI(II) {
      return Math.min(II.winners.length, mI)
    }

    function gI(II, JI) {
      var iI;
      const rI = new Set(II.winnerIndices),
        mI = new Set(II.svpIndices),
        EI = II.players.map(((iI, EI) => {
          var gI;
          return {
            ...iI,
            index: EI,
            isLocal: null !== JI && iI.id === JI,
            won: rI.has(EI),
            isMvp: II.mvpIndex === EI,
            isSvp: mI.has(EI),
            colour: II.teams && null !== iI.team && null !== (gI = (0, pI.yb)(iI.team)) && void 0 !== gI ? gI : null
          }
        })),
        gI = null !== (iI = EI.find((II => II.isLocal))) && void 0 !== iI ? iI : null,
        MI = II.teams ? function(II) {
          const JI = new Map;
          for (const pI of II) {
            var iI;
            const II = null !== (iI = pI.team) && void 0 !== iI ? iI : "";
            let rI = JI.get(II);
            void 0 === rI && (rI = {
              team: II,
              colour: pI.colour,
              won: !1,
              rows: []
            }, JI.set(II, rI)), rI.won ||= pI.won, rI.rows.push(pI)
          }
          return [...JI.values()]
        }(EI) : [{
          team: "",
          colour: null,
          won: !1,
          rows: EI
        }];
      return {
        qx: II,
        result: wI(II, gI),
        rows: EI,
        local: gI,
        groups: MI,
        winners: EI.filter((II => II.won && !0 !== II.left)),
        winningGroup: II.teams ? MI.find((II => II.won)) : void 0,
        advanced: eI(II, EI)
      }
    }

    function wI(II, JI) {
      switch (II.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === JI ? "over" : JI.won ? "victory" : "defeat"
      }
    }

    function MI(II) {
      return II.players.some((II => null !== II.place))
    }

    function uI(II) {
      var JI;
      return null !== (JI = II.place) && void 0 !== JI ? JI : II.index + 1
    }

    function xI(II, JI) {
      var iI, pI;
      const mI = null === (iI = JI[II.id]) || void 0 === iI ? void 0 : iI.cosmetics;
      return mI ? Object.entries((0, rI.k)(mI)) : null !== (pI = II.cosmetics) && void 0 !== pI ? pI : []
    }

    function kI(II, JI) {
      var iI;
      const pI = null === (iI = JI[II.id]) || void 0 === iI ? void 0 : iI.cosmetics;
      return pI || (void 0 !== II.cosmetics ? Object.fromEntries(II.cosmetics) : void 0)
    }

    function eI(II, JI) {
      return II.advanced.map((II => ({
        ...II,
        columns: II.columns.filter((II => JI.some((JI => {
          var iI;
          return 0 !== (null !== (iI = JI.stats[II.key]) && void 0 !== iI ? iI : 0)
        }))))
      }))).filter((II => II.columns.length > 0))
    }
  },
  42740: (II, JI, iI) => {
    iI.d(JI, {
      d: () => ZI,
      h: () => hI
    });
    var pI = iI(4076),
      rI = iI(2002),
      mI = iI(66),
      EI = iI(9606),
      gI = iI(4037),
      wI = iI(1680),
      MI = iI(2679),
      uI = iI(2640),
      xI = iI(2008),
      kI = iI(1566),
      eI = iI(42747),
      PI = iI(1427),
      DI = iI.n(PI),
      LI = iI(1821),
      XI = iI(1908),
      HI = iI(1653),
      qI = iI(1453);
    const hI = "SleepingOverlay";

    function ZI() {
      const {
        t: II
      } = (0, kI.D)(), [JI, iI] = (0, mI.useState)(!1), [PI, ZI] = (0, mI.useState)(null), [yI, cI] = (0, mI.useState)(1), [nI, CI] = (0, mI.useState)(!1), [FI, NI] = (0, mI.useState)(!1), AI = (0, mI.useRef)(0), VI = (0, mI.useRef)(!1), bI = (0, mI.useRef)(!1), WI = (0, mI.useRef)(), GI = (0, mI.useRef)(null);

      function jI() {
        const II = null !== PI && void 0 !== PI ? PI : "Rested Speed";
        MI.gameBridge.send("wakeUp", FI ? II : null), GI.current = null, iI(!1), ZI(null), cI(1), CI(!1), NI(!1)
      }

      function oI() {
        return !nI && (jI(), !0)
      }
      return (0, rI.d)("PlayerPhysicsTypeUpdate", (II => {
        II !== GI.current && (GI.current = II, II === EI.o.SLEEPING ? (bI.current || (AI.current = MI.gameBridge.lookup("cameraZoom", null), bI.current = !0), VI.current = !0, MI.gameBridge.send("setCameraZoom", 3), iI(!0), cI(function() {
          for (const II of MI.gameBridge.lookup("blocksStandingOn", null)) {
            if (eI.b.leafBeds.includes(II)) return console.log(`Found leaf bed: ${II}`), 1;
            if (eI.b.woolBeds.includes(II)) return console.log(`Found woold bed: ${II}`), 2;
            if (eI.b.strongBeds.includes(II)) return console.log(`Found strong bed ${II}`), 3
          }
          return 1
        }())) : (bI.current = !1, iI(!1), ZI(null), cI(1)))
      })), (0, mI.useEffect)((() => () => {
        (0, wI.r)(hI)
      }), []), (0, mI.useEffect)((() => {
        JI ? (0, wI.u)(hI) : ((0, wI.r)(hI), VI.current && (MI.gameBridge.send("setCameraZoom", AI.current), VI.current = !1))
      }), [JI]), (0, HI.m)("overlay", WI, oI, JI), (0, qI.jsx)(pI.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: JI,
        timeout: 300,
        nodeRef: WI,
        unmountOnExit: !0,
        children: (0, qI.jsx)("div", {
          ref: WI,
          onClick: II => {
            oI() && II.stopPropagation()
          },
          children: (0, qI.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, qI.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: gI.i.map((JI => (0, qI.jsxs)(KI, {
                restedEffect: JI,
                ru: PI,
                setChosenRestedEffect: ZI,
                children: [(0, qI.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, qI.jsx)(uI.c, {
                    text: [{
                      icon: JI
                    }]
                  }), gI.g[JI].shortName]
                }), (0, qI.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: II(gI.g[JI].description, {
                    time: gI.g[JI].effectLevelDurations[yI] / 6e4
                  })
                })]
              }, JI)))
            }), (0, qI.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, qI.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, qI.jsxs)(xI.g, {
                className: "SleepingOverlayWakeUpButton",
                onClick: II => {
                  FI ? jI() : (CI(!0), (0, LI.cb)((() => {
                    CI(!1), NI(!0)
                  }), !0)), II.stopPropagation()
                },
                loading: nI,
                children: [!FI && (0, qI.jsxs)(qI.Fragment, {
                  children: [(0, qI.jsx)(XI.d, {
                    name: "film"
                  }), " ", II("classicGame:watchAdToGetRestedPerk")]
                }), FI && II("classicGame:wakeUp")]
              }), (0, qI.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, qI.jsx)("div", {
                  className: DI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === yI
                  }),
                  children: (0, qI.jsx)(uI.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, qI.jsx)("div", {
                  className: DI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === yI
                  }),
                  children: (0, qI.jsx)(uI.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, qI.jsx)("div", {
                  className: DI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === yI
                  }),
                  children: (0, qI.jsx)(uI.c, {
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
    const KI = (0, mI.memo)((function(II) {
      let {
        children: JI,
        restedEffect: iI,
        ru: pI,
        setChosenRestedEffect: rI
      } = II;
      return iI === pI ? (0, qI.jsx)(xI.p, {
        onClick: II => {
          II.stopPropagation()
        },
        children: JI
      }) : (0, qI.jsx)(xI.k, {
        onClick: II => {
          rI(iI), II.stopPropagation()
        },
        children: JI
      })
    }))
  },
  7976: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1453);

    function gI(II) {
      let {
        columns: JI,
        rows: iI,
        getRowKey: rI,
        renderRow: gI,
        className: wI
      } = II;
      return (0, EI.jsxs)("table", {
        className: mI()("Table", wI),
        children: [(0, EI.jsx)("thead", {
          children: (0, EI.jsx)("tr", {
            children: JI.map((II => (0, EI.jsx)("th", {
              children: II.header
            }, II.key)))
          })
        }), (0, EI.jsx)("tbody", {
          children: iI.map(((II, JI) => (0, EI.jsx)(pI.Fragment, {
            children: gI(II, JI)
          }, rI(II))))
        })]
      })
    }
  },
  42517: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(12286),
      rI = iI(2734),
      mI = iI(2002);

    function EI(II) {
      (0, rI.e)("shotDamageToShow", II);
      const JI = (0, pI.j)(II);
      (0, mI.d)("yourAttackHit", JI), (0, mI.d)("localGunHitmarker", II), (0, mI.d)("damagedByOtherPlayer", JI)
    }
  },
  39158: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI
    });
    var pI = iI(792),
      rI = iI(2734),
      mI = iI(4376),
      EI = iI(4317);

    function gI() {
      const {
        requestedGameNameWithVariation: II,
        gameNameWithVariation: JI,
        lobbyName: iI
      } = (0, rI.n)("connectedGame"), gI = (0, EI.d)(II, iI, !1), wI = (0, mI.m)("customVariationTitle") || (0, pI.u)(JI || II || "");
      return null !== gI && wI ? `${gI} ${wI}` : gI
    }
  },
  38552: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      e: () => kI,
      f: () => uI,
      h: () => gI,
      i: () => xI,
      k: () => EI
    });
    var pI = iI(2421);
    let rI = !1;
    const mI = [];

    function EI(II) {
      if (II !== rI) {
        rI = II;
        for (const II of mI) II()
      }
    }

    function gI(II) {
      mI.push(II)
    }

    function wI() {
      return rI
    }
    const MI = [];

    function uI() {
      for (const II of MI) II()
    }

    function xI(II) {
      MI.push(II)
    }

    function kI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return rI || (0, pI.isTextEntry)(II)
    }
  },
  42782: (II, JI, iI) => {
    iI.d(JI, {
      e: () => xI,
      h: () => EI,
      l: () => kI,
      n: () => uI,
      o: () => MI,
      r: () => wI
    });
    var pI = iI(66),
      rI = iI(976);
    const mI = {
      frame: II => {
        const JI = requestAnimationFrame((() => {
          II()
        }));
        return () => {
          cancelAnimationFrame(JI)
        }
      },
      afterFrame: II => {
        const JI = setTimeout(II, 0);
        return () => {
          clearTimeout(JI)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class EI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI.b,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = II, this.page = JI, this.onHiddenMount = iI, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (II(), () => {}) : (JI ? this.waiting.unshift(II) : this.waiting.push(II), this.schedule(), () => {
          const JI = this.waiting.indexOf(II);
          JI >= 0 && (this.waiting.splice(JI, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(II) {
        this.finishing = !0, this.allMounted.length = 0;
        const JI = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? II() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(JI))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? JI() : this.page.afterFrame(JI)
      }
      whenAllMounted(II) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (II(), () => {}) : (this.allMounted.push(II), () => {
          const JI = this.allMounted.indexOf(II);
          JI >= 0 && this.allMounted.splice(JI, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const JI = performance.now();
        for (; this.waiting.length > 0 && II() && (this.mountNext(), !(performance.now() - JI >= 30)););
      }
      mountWhile(II) {
        for (; this.waiting.length > 0 && II();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((II => {
          this.cancelIdle = null, this.mountForTask((() => II.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const II = this.waiting.shift(),
          JI = !this.shown,
          iI = performance.now();
        try {
          II()
        } finally {
          JI && this.onHiddenMount(performance.now() - iI), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const II of this.allMounted.splice(0)) II()
        }
      }
      stop() {
        var II, JI, iI;
        null === (II = this.cancelIdle) || void 0 === II || II.call(this), this.cancelIdle = null, null === (JI = this.cancelFrame) || void 0 === JI || JI.call(this), this.cancelFrame = null, null === (iI = this.cancelAfterFrame) || void 0 === iI || iI.call(this), this.cancelAfterFrame = null
      }
    }
    let gI = null;

    function wI(II) {
      return gI = II, () => {
        gI === II && (gI = null)
      }
    }

    function MI() {
      var II;
      null === (II = gI) || void 0 === II || II.hurry()
    }

    function uI(II) {
      null !== gI ? gI.finish(II) : II()
    }
    const xI = (0, pI.createContext)(null);

    function kI(II) {
      let {
        children: JI,
        first: iI = !1
      } = II;
      const rI = (0, pI.useContext)(xI),
        [mI, EI] = (0, pI.useState)(null === rI);
      return (0, pI.useEffect)((() => {
        if (!mI && null !== rI) return rI.request((() => {
          EI(!0)
        }), iI)
      }), [iI, mI, rI]), mI ? (0, pI.createElement)(pI.Fragment, null, JI) : null
    }
  },
  42463: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI
    });
    var pI = iI(128),
      rI = iI(12),
      mI = iI(2734),
      EI = iI(1821),
      gI = iI(2083);

    function wI() {
      const II = (0, gI.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: JI,
          review: iI
        } = (0, mI.n)("connectedGame");
      return () => {
        iI ? (0, gI.navigateToHomePage)() : (0, EI.db)((() => {
          (0, rI.k)("inGameReplay"), II((0, pI.d)(JI))
        }), "video_start")
      }
    }
  },
  42515: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    const pI = [{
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

    function rI(II, JI, iI) {
      const rI = Math.abs(II - JI),
        mI = Date.now() - iI;
      for (const EI of pI)
        if (II < EI.maxDist) return rI >= EI.hardUpdateDist || mI > EI.timeBetweenSoftChecks && rI >= EI.softUpdateDist;
      return !1
    }
  },
  42767: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      e: () => kI
    });
    var pI = iI(784),
      rI = iI(32),
      mI = iI(12644);
    const EI = "replayFileKeptForReload",
      gI = "replayFileKeptForReloadAt",
      wI = "replayFileKeptForReloadTab",
      MI = 3e5,
      uI = 5e3;
    async function xI(II, JI) {
      const iI = Date.now(),
        mI = {
          at: iI,
          bytes: II,
          source: JI
        },
        MI = await Promise.race([(async () => await rI.d.setItem(gI, iI) && rI.d.setItem(EI, mI))(), (0, pI.L)(uI).then((() => !1))]);
      MI || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xI = {
        at: iI,
        Px: MI
      };
      rI.k.setItem(wI, xI)
    }
    async function kI() {
      var II;
      const JI = rI.k.getItem(wI);
      null !== JI && rI.k.removeItem(wI);
      const iI = Date.now(),
        pI = await rI.d.getItem(gI),
        uI = null !== JI && iI - JI.at <= MI,
        xI = null !== JI && pI === JI.at;
      let kI = null;
      if (null !== pI && (xI || ("number" !== typeof pI || iI - pI > MI)) && (kI = uI && xI && JI.Px ? await rI.d.getItem(EI) : null, await Promise.all([rI.d.removeItem(gI), rI.d.removeItem(EI)])), !uI) return null;
      if ((null === (II = kI) || void 0 === II ? void 0 : II.at) !== JI.at) throw new Error(mI.b.replayNotKept.text);
      return {
        bytes: kI.bytes,
        source: kI.source
      }
    }
  },
  42762: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      d: () => mI,
      e: () => rI
    });
    const pI = [9];

    function rI(II) {
      return pI.includes(II)
    }

    function mI(II) {
      return null !== II && II >= 3 && II < pI[0]
    }
  },
  42760: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => mI,
      k: () => rI
    });
    const pI = [.25, .5, 1, 2, 4, 8, 16];

    function rI(II, JI) {
      const iI = pI;
      let rI = iI.indexOf(II);
      return -1 === rI && (rI = iI.findIndex((JI => JI >= II)), -1 === rI && (rI = iI.length - 1)), "up" === JI ? iI[Math.min(rI + 1, iI.length - 1)] : iI[Math.max(rI - 1, 0)]
    }

    function mI(II) {
      return II <= pI[0]
    }

    function EI(II) {
      return II >= pI[pI.length - 1]
    }
  },
  42262: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      e: () => mI,
      h: () => kI,
      j: () => gI,
      l: () => wI,
      p: () => eI,
      s: () => MI
    });
    var pI = iI(19),
      rI = iI(1829);
    const mI = "clientGameKillfeedChanged";
    let EI = null;

    function gI() {
      return (0, rI.f)() ? null : EI
    }

    function wI() {
      pI.p.Mx(mI)
    }

    function MI(II) {
      return EI = II, wI(), () => {
        EI === II && (EI = null, wI())
      }
    }
    const uI = "clientGameHeldItemLabelChanged";
    let xI = null;

    function kI() {
      return (0, rI.f)() ? null : xI
    }

    function eI(II) {
      return xI = II, pI.p.Mx(uI), () => {
        xI === II && (xI = null, pI.p.Mx(uI))
      }
    }
  },
  42210: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      f: () => EI,
      h: () => wI,
      k: () => MI
    });
    let pI = 0;
    const rI = new Set;

    function mI() {
      for (const II of [...rI]) II()
    }

    function EI(II) {
      let JI = !0;
      pI++, 1 === pI && mI();
      const iI = () => {
        JI && (JI = !1, null === II || void 0 === II || II.removeEventListener("abort", iI), pI--, 0 === pI && mI())
      };
      return null !== II && void 0 !== II && II.aborted ? iI() : null === II || void 0 === II || II.addEventListener("abort", iI, {
        once: !0
      }), iI
    }

    function gI(II, JI) {
      const iI = EI(JI);
      return II.then(iI, iI), II
    }

    function wI() {
      return pI > 0
    }

    function MI(II) {
      return rI.add(II), () => {
        rI.delete(II)
      }
    }
  },
  41669: (II, JI, iI) => {
    iI.d(JI, {
      d: () => KI,
      f: () => FI,
      g: () => NI,
      h: () => AI
    });
    var pI = iI(41673),
      rI = iI(10254),
      mI = iI(10335),
      EI = iI(41677),
      gI = iI(41681),
      wI = iI(41690),
      MI = iI(10689),
      uI = iI(10803),
      xI = iI(41693),
      kI = iI(11008),
      eI = iI(10089),
      PI = iI(11270),
      DI = iI(41696),
      LI = iI(41705),
      XI = iI(11308),
      HI = iI(41713),
      qI = iI(41722),
      hI = iI(468);
    const ZI = {
        redTeam: mI.h,
        blueTeam: LI.e,
        greenTeam: qI.c,
        yellowTeam: XI.h,
        cyanTeam: wI.f,
        whiteTeam: eI.faPlus,
        pinkTeam: uI.e,
        grayTeam: xI.d,
        blackTeam: DI.f,
        orangeTeam: HI.f,
        lilacTeam: EI.g,
        purpleTeam: kI.c,
        magentaTeam: gI.g,
        brownTeam: pI.f,
        limeTeam: rI.faBolt,
        lightGrayTeam: MI.f,
        lightBlueTeam: PI.e
      },
      KI = Object.fromEntries(Object.values(ZI).map((II => [yI(II), II])));

    function yI(II) {
      return `team-${II.iconName}`
    }
    const cI = new Map;
    for (const [VI, bI] of Object.entries(ZI)) {
      const II = yI(bI),
        JI = hI.D[VI];
      JI && cI.set(JI.toLowerCase(), {
        icon: II,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let nI = !1;
    const CI = new Set;

    function FI(II) {
      if (II !== nI) {
        nI = II;
        for (const II of CI) II()
      }
    }

    function NI(II) {
      var JI;
      return "string" === typeof II && nI && null !== (JI = cI.get(II.toLowerCase())) && void 0 !== JI ? JI : null
    }

    function AI(II) {
      return CI.add(II), () => {
        CI.delete(II)
      }
    }
  },
  42596: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => mI
    });
    var pI = iI(41810);
    let rI = null;

    function mI(II) {
      rI = II
    }

    function EI() {
      const II = rI;
      if (void 0 === (null === II || void 0 === II ? void 0 : II.pR)) return null;
      if ((0, pI.i)(II)) return !1;
      try {
        return II.pR()
      } catch (JI) {
        return (0, pI.l)(II, JI), !1
      }
    }
  },
  41810: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      g: () => uI,
      i: () => EI,
      l: () => wI
    });
    var pI = iI(41570);
    class rI extends Error {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${II}: the module trapped${iI?" in an earlier call":""}: ${String(JI)}`, {
          cause: JI
        }), this.site = II, this.trap = JI, this.earlier = iI, this.name = "ModuleTrapError", JI instanceof Error && void 0 !== JI.stack && (this.stack = `${this.name}: ${this.message}\n${JI.stack}`)
      }
    }
    const mI = new WeakMap;

    function EI(II) {
      return mI.has(II)
    }

    function gI(II, JI) {
      mI.has(II) || mI.set(II, JI)
    }

    function wI(II, JI) {
      return !!(0, pI.h)(JI) && (gI(II, JI), !0)
    }
    const MI = [
      ["error", II => II.error],
      ["unhandledrejection", II => II.reason]
    ];

    function uI(II, JI, iI) {
      let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return mI.has(II) ? Promise.reject(new rI(JI, mI.get(II), !0)) : new Promise(((mI, wI) => {
        const uI = iI => {
            gI(II, iI), eI(), wI(new rI(JI, iI))
          },
          xI = II => {
            II instanceof WebAssembly.RuntimeError ? uI(II) : (eI(), wI(II))
          },
          kI = MI.map((II => {
            let [JI, iI] = II;
            return [JI, II => {
              const JI = iI(II);
              (0, pI.h)(JI) && uI(JI)
            }]
          })),
          eI = () => {
            for (const [II, JI] of kI) null === EI || void 0 === EI || EI.removeEventListener(II, JI)
          };
        for (const [II, JI] of kI) null === EI || void 0 === EI || EI.addEventListener(II, JI);
        let PI;
        try {
          PI = iI()
        } catch (DI) {
          return void xI(DI)
        }
        PI.then((II => {
          eI(), mI(II)
        }), xI)
      }))
    }
  },
  41604: (II, JI, iI) => {
    iI.d(JI, {
      A: () => KI,
      B: () => XI,
      C: () => qI,
      e: () => yI,
      h: () => PI,
      j: () => hI,
      n: () => LI,
      r: () => HI,
      t: () => DI,
      u: () => cI,
      w: () => ZI
    });
    var pI = iI(7244);
    const rI = 30,
      mI = 4;
    let EI = 0,
      gI = [],
      wI = !1,
      MI = !1,
      uI = null,
      xI = !1,
      kI = Number.NEGATIVE_INFINITY,
      eI = [];

    function PI() {
      0 === EI && (wI = !1, MI = !1, uI = null, xI = !1), EI++;
      let II = !1;
      return () => {
        II || (II = !0, EI--)
      }
    }

    function DI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI;
      EI + gI.length === 0 && (wI = !1);
      const JI = {
        fps: II
      };
      return gI.push(JI), () => {
        const II = gI.indexOf(JI);
        II >= 0 && gI.splice(II, 1)
      }
    }

    function LI(II) {
      II && !MI && (MI = !0, uI = performance.now())
    }

    function XI() {
      return uI
    }

    function HI(II) {
      xI = II
    }

    function qI() {
      return xI
    }

    function hI(II) {
      wI = II
    }

    function ZI() {
      return EI > 0
    }

    function KI(II) {
      return (0, pI.d)(II), !(EI + gI.length > 0 && (wI || II - kI < 1e3 / Math.min(EI > 0 ? rI : 1 / 0, ...gI.map((II => II.fps))) - mI)) && (kI = II, !0)
    }

    function yI(II) {
      return eI.push(II), () => {
        eI = eI.filter((JI => JI !== II))
      }
    }

    function cI() {
      if (0 === eI.length) return;
      const II = eI;
      eI = [];
      for (const iI of II) try {
        iI()
      } catch (JI) {
        console.warn("[bloxd-previews] an after-draw callback threw", JI)
      }
    }
  },
  42023: (II, JI, iI) => {
    function pI(II) {
      return "fetch" === II || "timeout" === II || "integrity" === II ? "download" : "browser"
    }
    iI.d(JI, {
      b: () => rI,
      e: () => wI,
      i: () => uI,
      m: () => gI,
      o: () => EI,
      s: () => MI,
      u: () => pI,
      x: () => mI
    });
    const rI = "https://discord.gg/playbloxd";

    function mI(II, JI) {
      return "download" === II ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === II || "noContext" === II || "graphicsLost" === II ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${II}Title`,
        help: `wasmUnsupported:${II}Help${JI?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: JI ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: JI ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === II ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function EI(II, JI) {
      return {
        ...mI(II, JI),
        help: JI ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${II}StillHelp`
      }
    }

    function gI(II) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${II}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function wI(II, JI) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: JI ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: II.code
        },
        discordLink: JI,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function MI() {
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

    function uI(II, JI, iI) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: iI ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: II.reason
        },
        discordLink: null === II.name,
        confirm: JI ? "general:reconnect" : II.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41570: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      h: () => mI,
      j: () => MI
    });
    var pI = iI(4);
    const rI = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function mI(II) {
      if (II instanceof WebAssembly.RuntimeError) return !0;
      const JI = II instanceof Error ? II.stack : void 0;
      return "string" === typeof JI && rI.test(JI)
    }
    const EI = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function gI(II) {
      var JI;
      let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(II instanceof Error) || !EI.test(II.message)) return {};
      if (!("detached" in iI)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, pI.X)(null === (JI = (0, pI.P)(iI, "detached")) || void 0 === JI ? void 0 : JI.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const wI = 500;

    function MI(II) {
      let JI = "[object Object]";
      try {
        JI = String(II)
      } catch {}
      if ("[object Object]" !== JI) return JI;
      try {
        var iI, pI;
        return null !== (iI = null === (pI = JSON.stringify(II)) || void 0 === pI ? void 0 : pI.slice(0, wI)) && void 0 !== iI ? iI : JI
      } catch {
        return JI
      }
    }
  },
  13795: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  21850: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23846: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  23848: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  23852: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  23855: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  23862: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);