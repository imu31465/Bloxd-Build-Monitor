export const id = 153;
export const ids = [153];
export const modules = {
  42376: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => pO,
      g: () => UO,
      j: () => KO,
      l: () => XO,
      m: () => ZO
    });
    var TO = MO(63),
      SO = MO(80),
      HO = MO(3994),
      IO = MO(41934),
      uO = MO(12684),
      kO = MO(2601),
      aO = MO(4882),
      QO = MO(1687),
      LO = MO(13),
      gO = MO(383),
      zO = MO(1372),
      EO = MO(1926),
      PO = MO(12691),
      xO = (MO(41912), MO(1386));
    const XO = Object.entries(HO.f),
      pO = 3e4;

    function wO() {
      return null === kO.gameBridge.untilState("players") ? kO.gameBridge.latest("players") : null
    }

    function CO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO();
      if ("all" === OO || kO.gameBridge.latest("connectedGame").replay) return XO.map((OO => {
        let [DO] = OO;
        return DO
      }));
      if (null === DO) return [];
      const MO = new Set;
      for (const HO of DO.ids) {
        var TO, SO;
        MO.add(null === (TO = DO.byId[HO]) || void 0 === TO || null === (SO = TO.cosmetics) || void 0 === SO ? void 0 : SO.profileEffect)
      }
      return XO.flatMap((OO => {
        let [DO] = OO;
        return MO.has(DO) ? [DO] : []
      }))
    }

    function ZO(OO) {
      var DO;
      const MO = wO(),
        TO = CO(OO, MO).filter((OO => !(0, aO.n)((0, aO.e)(OO)))),
        SO = null === MO ? void 0 : function(OO) {
          var DO, MO, TO;
          return null === OO.localId ? void 0 : null !== (DO = null === (MO = OO.byId[OO.localId]) || void 0 === MO || null === (TO = MO.cosmetics) || void 0 === TO ? void 0 : TO.profileEffect) && void 0 !== DO ? DO : void 0
        }(MO),
        HO = null !== (DO = TO.find((OO => OO === SO))) && void 0 !== DO ? DO : TO[0];
      return void 0 === HO ? void 0 : XO.findIndex((OO => {
        let [DO] = OO;
        return DO === HO
      }))
    }

    function KO() {
      const [OO, DO] = (0, TO.useState)(null), MO = (0, TO.useRef)((() => {})), SO = (0, uO.f)("chat effect", (OO => {
        const TO = "all" === (0, QO.i)("chatWarm") ? "all" : "present",
          SO = (0, uO.e)(Object.values(IO.b), pO, {
            lowPriority: !0
          });
        let HO = "drew",
          kO = null,
          EO = !1,
          xO = !1,
          wO = !1,
          KO = !1,
          UO = !1;
        const sO = () => {
            var OO;
            if (KO) return;
            KO = !0;
            const DO = UO ? HO : 0 === CO(TO).length ? "found no effect worn" : "drew in the join's waits";
            (0, PO.E)("chat effect", DO, performance.now() - (null !== (OO = kO) && void 0 !== OO ? OO : performance.now()))
          },
          AO = () => {
            wO = !1, sO()
          },
          RO = () => {
            const OO = ZO(TO);
            if (void 0 !== OO) return {
              index: OO,
              why: "worn"
            };
            const DO = function() {
              const OO = (0, zO.q)(LO.e.get("menuStack"));
              return OO === gO.s.CUSTOMISATION || OO === gO.s.COSMETIC_SHOP || OO === gO.s.SEASON_PASS
            }() ? function() {
              const OO = XO.findIndex((OO => {
                let [DO] = OO;
                return !(0, aO.n)((0, aO.e)(DO)) && !(0, aO.n)((0, aO.j)(DO))
              }));
              return -1 === OO ? void 0 : OO
            }() : void 0;
            return void 0 === DO ? void 0 : {
              index: DO,
              why: "menu"
            }
          },
          jO = () => {
            void 0 !== RO() ? (wO = !0, OO.whenIdle((MO => {
              const TO = RO();
              if (void 0 === TO) return MO(), void AO();
              const {
                index: SO,
                why: HO
              } = TO;
              "menu" === HO && sO();
              const IO = XO[SO][0],
                uO = performance.now();
              DO(SO);
              const kO = (0, aO.o)((0, aO.e)(IO));
              OO.afterFrames((() => {
                DO(null), kO(), MO(), UO = !0, KO && (0, PO.b)(IO, performance.now() - uO, HO), jO()
              }))
            }))) : AO()
          };
        MO.current = () => {
          !xO || wO || OO.over() || OO.paused() || jO()
        }, OO.whenShown((() => {
          wO = !1, xO = !1, DO(null), kO ??= performance.now(), SO.then((DO => {
            OO.over() || OO.paused() || xO || (EO || (EO = !0, HO = "decoded" === DO ? "drew" : "drew, its pictures timed out", (0, PO.c)(TO, CO("present"))), xO = !0, MO.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, TO.useEffect)((() => kO.gameBridge.subscribe("players", (() => {
        MO.current()
      }))), []), (0, EO.f)("appManagerUpdated|menuStack", (() => {
        MO.current()
      })), SO && null !== OO ? (0, xO.jsx)(UO, {
        index: OO
      }) : null
    }

    function UO(OO) {
      let {
        index: DO
      } = OO;
      const MO = XO[DO];
      if (void 0 === MO) return null;
      const [, TO] = MO;
      return (0, SO.createPortal)((0, xO.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, xO.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, xO.jsx)(TO, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, xO.jsx)("div", {
            className: "TextFromServer",
            children: (0, xO.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  41934: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => AO,
      d: () => RO
    });
    var TO = MO(63);
    const SO = MO.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      HO = MO.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      IO = MO.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      uO = MO.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      kO = MO.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      aO = MO.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      QO = MO.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      LO = MO.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      gO = MO.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      zO = MO.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      EO = MO.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      PO = MO.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      xO = MO.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      XO = MO.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      pO = MO.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      wO = MO.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      CO = MO.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      ZO = MO.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      KO = MO.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var UO = MO(3223),
      sO = MO(2143);
    const AO = {
      "aurora-cyan": SO,
      "aurora-green": HO,
      "aurora-ridge": IO,
      "aurora-violet": uO,
      "bee-comb": kO,
      "candy-cane": aO,
      "halloween-bat-body": QO,
      "halloween-bat-wing": LO,
      "halloween-bat-wing-right": gO,
      "halloween-hills-far": zO,
      "halloween-hills-near": EO,
      "halloween-manor": PO,
      "halloween-manor-windows": xO,
      "halloween-tree": XO,
      "jingle-bell": pO,
      "jingle-bow": wO,
      "jingle-garland": CO,
      "jingle-mistletoe": ZO,
      "snowflakes-crystal": KO
    };

    function RO() {
      (0, TO.useEffect)((() => {
        (0, sO.f)((() => {
          for (const OO of Object.values(AO))(0, UO.g)(OO)
        }))
      }), [])
    }
  },
  41842: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IX
    });
    MO(41836);
    var TO = MO(2466),
      SO = MO(63),
      HO = MO(1348),
      IO = MO.n(HO),
      uO = MO(3372),
      kO = MO(1926),
      aO = MO(2558),
      QO = MO(1386);

    function LO() {
      const OO = 2e3,
        [DO, MO] = (0, SO.useState)(null),
        [TO, HO] = (0, SO.useState)(null),
        LO = (0, SO.useRef)(null);
      (0, kO.f)("showBottomMessage", (DO => {
        let {
          message: MO,
          timeoutLength: TO = OO,
          type: SO
        } = DO;
        HO({
          message: MO,
          type: SO
        }), clearTimeout(LO.current), LO.current = setTimeout((() => {
          HO(null)
        }), TO)
      })), (0, kO.f)("hideBottomMessage", (OO => {
        HO((DO => (null === DO || void 0 === DO ? void 0 : DO.message) === OO ? null : DO))
      })), (0, kO.f)("showPermanentBottomMessage", (OO => {
        MO(OO)
      })), (0, SO.useEffect)((() => ((0, uO.c)((() => {
        MO(null)
      })), () => {
        clearTimeout(LO.current)
      })), []);
      const gO = TO || DO;
      return gO ? (0, QO.jsx)("div", {
        className: IO()("BottomScreenMessage", gO.type),
        children: (0, QO.jsx)(aO.d, {
          text: gO.message
        })
      }) : null
    }
    var gO = MO(39039),
      zO = MO(18),
      EO = MO(2601),
      PO = MO(2005),
      xO = MO(4241);

    function XO() {
      let OO;
      const DO = () => {
          clearTimeout(OO), OO = setTimeout((() => {
            EO.gameBridge.latest("connectedGame").replay || (zO.k.kL("kickedForAfk"), EO.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, PO.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        MO = () => {
          clearTimeout(OO)
        };
      return window.addEventListener("focus", MO), window.addEventListener("blur", DO), () => {
        window.removeEventListener("blur", DO), window.removeEventListener("focus", MO), clearTimeout(OO)
      }
    }
    var pO = MO(1410),
      wO = MO(41851),
      CO = MO(13),
      ZO = MO(4238),
      KO = MO(27),
      UO = MO(1489);
    const sO = "SeenSurvivalTouchArm";

    function AO() {
      return (0, QO.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, QO.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const RO = (0, SO.memo)((function() {
      const {
        t: OO
      } = (0, UO.E)(), DO = (0, wO.n)(), [MO, TO] = (0, SO.useState)((() => !KO.g.getItem(sO))), HO = (0, SO.useRef)(0);
      if ((0, SO.useEffect)((() => {
          if (!MO || DO) return;
          KO.g.setItem(sO, !0);
          const OO = performance.now(),
            SO = setTimeout((() => {
              TO(!1)
            }), 9e3 - HO.current);
          return () => {
            clearTimeout(SO), HO.current += performance.now() - OO
          }
        }), [MO, DO]), !MO) return null;
      const uO = [
        ["Stick", OO("controls:touchCardMove")],
        ["Swipe", OO("controls:touchCardLook")],
        ["Hold", OO("controls:touchCardBreak")],
        ["Jump", OO("controls:touchCardJump")]
      ];
      return (0, QO.jsx)("div", {
        className: IO()("TouchControlsCard", {
          Covered: DO
        }),
        children: uO.map((OO => {
          let [DO, MO] = OO;
          return (0, QO.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, QO.jsxs)("div", {
              className: IO()("TouchCardPicture", DO),
              children: [(0, QO.jsx)("div", {
                className: "TouchCardMark"
              }), (0, QO.jsx)(AO, {})]
            }), (0, QO.jsx)("div", {
              children: MO
            })]
          }, DO)
        }))
      })
    }));
    var jO = MO(4935),
      eO = MO(2341),
      yO = MO(3966);

    function iO() {
      var OO;
      const DO = null === (OO = document.querySelector(".JoystickZone")) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
      return DO && DO.width > 0 ? DO : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const YO = (0, SO.memo)((function() {
        const {
          t: OO
        } = (0, UO.E)(), DO = (0, wO.n)();
        (0, jO.b)();
        const [MO, TO] = (0, SO.useState)((() => KO.g.getItem(sO) ? null : "move")), HO = (0, SO.useRef)({
          step: MO,
          covered: DO
        });
        HO.current = {
          step: MO,
          covered: DO
        };
        const uO = null !== MO;
        (0, SO.useEffect)((() => {
          if (uO) return (0, yO.e)()
        }), [uO]), (0, SO.useEffect)((() => {
          if (!uO) return;
          const OO = new Map,
            DO = new Map,
            MO = MO => {
              if (HO.current.covered) return;
              const SO = iO();
              for (const aO of Array.from(MO.changedTouches)) {
                const MO = (IO = SO, uO = aO.clientX, kO = aO.clientY, uO >= IO.left && uO <= IO.right && kO >= IO.top && kO <= IO.bottom);
                DO.set(aO.identifier, {
                  x: aO.clientX,
                  onStick: MO
                }), "break" !== HO.current.step || MO || OO.set(aO.identifier, setTimeout((() => {
                  TO("done")
                }), 700))
              }
              var IO, uO, kO
            },
            SO = OO => {
              for (const MO of Array.from(OO.changedTouches)) {
                const OO = DO.get(MO.identifier);
                void 0 === OO || HO.current.covered || ("move" === HO.current.step && OO.onStick ? TO("look") : "look" === HO.current.step && !OO.onStick && Math.abs(MO.clientX - OO.x) > 30 && TO("break"))
              }
            },
            IO = MO => {
              for (const TO of Array.from(MO.changedTouches)) clearTimeout(OO.get(TO.identifier)), OO.delete(TO.identifier), DO.delete(TO.identifier)
            };
          return document.addEventListener("touchstart", MO, {
            passive: !0
          }), document.addEventListener("touchmove", SO, {
            passive: !0
          }), document.addEventListener("touchend", IO, {
            passive: !0
          }), document.addEventListener("touchcancel", IO, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", MO), document.removeEventListener("touchmove", SO), document.removeEventListener("touchend", IO), document.removeEventListener("touchcancel", IO);
            for (const DO of OO.values()) clearTimeout(DO)
          }
        }), [uO]), (0, SO.useEffect)((() => {
          uO && !DO && KO.g.setItem(sO, !0)
        }), [uO, DO]);
        const [, kO] = (0, SO.useState)(0);
        if ((0, SO.useEffect)((() => {
            if ("move" !== MO) return;
            const OO = setInterval((() => {
              kO((OO => OO + 1))
            }), 500);
            return () => {
              clearInterval(OO)
            }
          }), [MO]), (0, SO.useEffect)((() => {
            if ("done" !== MO) return;
            const OO = setTimeout((() => {
              TO(null)
            }), 2500);
            return () => {
              clearTimeout(OO)
            }
          }), [MO]), null === MO) return null;
        const aO = {
            move: OO("controls:touchCoachMove"),
            look: OO("controls:touchCoachLook"),
            break: OO("controls:touchCoachBreak"),
            done: OO("controls:touchCoachDone")
          } [MO],
          LO = "move" === MO ? function() {
            var OO;
            const DO = null === (OO = document.querySelector(".JoystickBase")) || void 0 === OO ? void 0 : OO.getBoundingClientRect(),
              MO = DO && DO.width > 0 ? DO : iO();
            return {
              left: MO.right + 4 * (0, eO.getRemInPx)(),
              top: MO.top + MO.height / 2
            }
          }() : null;
        return (0, QO.jsxs)("div", {
          className: IO()("TouchControlsCoach", `Step-${MO}`, {
            Covered: DO
          }),
          children: ["done" !== MO && (0, QO.jsxs)("div", {
            className: "TouchCoachTarget",
            style: LO ? {
              left: LO.left,
              top: LO.top
            } : void 0,
            children: ["move" !== MO && (0, QO.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, QO.jsx)(AO, {})]
          }), (0, QO.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== MO && (0, QO.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(MO) + 1, "/3"
              ]
            }), aO]
          })]
        })
      })),
      WO = (0, SO.memo)((function() {
        const OO = (0, ZO.i)("survivalOnboarding"),
          {
            isTouchScreen: DO
          } = (0, CO.n)(["isTouchScreen"]);
        return OO ? (0, QO.jsxs)(QO.Fragment, {
          children: [DO && "coach" === OO.touch && (0, QO.jsx)(YO, {}), DO && "card" === OO.touch && (0, QO.jsx)(RO, {})]
        }) : null
      }));
    var fO = MO(2743);

    function NO(OO) {
      let {
        goals: DO
      } = OO;
      const {
        t: MO
      } = (0, UO.E)(), {
        steps: TO,
        current: SO
      } = DO, HO = TO.filter((OO => OO.done)).length, uO = TO[SO];
      return (0, QO.jsxs)("div", {
        className: IO()("StarterGoalsCard", {
          AllDone: void 0 === uO
        }),
        children: [(0, QO.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, QO.jsx)("span", {
            children: MO("classicGame:starterGoalsTitle")
          }), (0, QO.jsxs)("span", {
            children: [HO, "/", TO.length]
          })]
        }), uO && (0, QO.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, QO.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, QO.jsx)(fO.e, {
              itemName: uO.icon,
              amount: 0
            })
          }), (0, QO.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, QO.jsx)("div", {
              children: MO(uO.textKey)
            }), (0, QO.jsx)("div", {
              className: "StarterGoalsHint",
              children: MO(uO.hintKey)
            })]
          })]
        }, uO.textKey)]
      })
    }
    var lO = MO(1812),
      dO = MO(1844);
    const qO = (0, SO.memo)((function() {
      return (0, jO.b)(), (0, QO.jsx)(hO, {})
    }));
    class hO extends SO.Component {
      constructor(OO) {
        super(OO), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = zO.k.subscribe("TopRightHelper", (OO => {
          this.showQueue.push(OO), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        zO.k.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(OO, DO) {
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
        let OO, DO, MO, TO, SO, HO = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, OO = "slideIn") : "slideOut" === this.state.currState ? OO = "slideOut" : null === this.currMessage && (HO = !1), this.currMessage) {
          const HO = this.currMessage.color || "rgb(102, 102, 102)";
          DO = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === OO ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, MO = {
            backgroundColor: HO
          }, TO = {
            animation: "2s " + ("slideOut" === OO ? "CloseNotification" : "ExpandNotification")
          }, SO = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === OO ? "textDisappear" : "textAppear")
          }
        }
        return HO ? (0, QO.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...DO
          },
          children: [(0, QO.jsx)("div", {
            className: "LeftSide",
            style: MO,
            children: (0, QO.jsx)(dO.b, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, QO.jsx)("div", {
            className: "RightSide",
            style: TO,
            children: (0, QO.jsx)("div", {
              className: "HelperText",
              style: SO,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var rO = MO(3928),
      cO = MO(10020),
      JO = MO(2820),
      BO = MO(12726),
      mO = MO(6394),
      FO = MO(390),
      tO = MO(383),
      oO = MO(2750),
      vO = MO(2654);
    const VO = -2;
    var bO = MO(38958),
      GO = MO(1856);
    const nO = (OO, DO) => (null === OO || void 0 === OO ? void 0 : OO.idx) === DO ? OO.amount : null,
      OD = (OO, DO) => {
        let MO = OO,
          TO = !1;
        for (const SO of DO) null !== SO && (TO = !0, MO > 0 && (MO -= SO));
        return {
          displayedAmt: MO,
          shown: !TO || MO > 0
        }
      };
    const DD = OO => {
      let {
        idx: DO
      } = OO;
      return (0, GO.u)() ? null : (0, QO.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: DO < 9 ? DO + 1 : 0
      })
    };

    function MD(OO) {
      let {
        idx: DO,
        draggedInfo: MO,
        specialItemInfo: TO,
        craftFlyHoldbackInfo: SO,
        ...HO
      } = OO;
      const IO = DO === VO ? TO : null;
      return (0, QO.jsx)(TD, {
        idx: DO,
        draggedHeld: nO(MO, DO),
        specialHeld: nO(TO, DO),
        craftHeld: nO(SO, DO),
        specialName: null === IO || void 0 === IO ? void 0 : IO.name,
        specialAmount: null === IO || void 0 === IO ? void 0 : IO.amount,
        specialAttributes: null === IO || void 0 === IO ? void 0 : IO.attributes,
        ...HO
      })
    }
    const TD = (0, SO.memo)((function(OO) {
      var DO, MO, TO;
      let {
        idx: SO,
        setHovered: HO,
        pointerDown: uO,
        pointerUp: kO,
        draggedHeld: aO,
        specialHeld: LO,
        craftHeld: gO,
        specialName: zO,
        specialAmount: PO,
        specialAttributes: xO,
        defaultIconB64: XO = null,
        variation: pO,
        isSelected: wO = !1,
        hotbarHighlighted: CO = !1,
        hoverDisabled: ZO = !1,
        showNumber: KO = !1,
        showNewDot: UO = !1
      } = OO;
      const sO = (0, vO.e)("inventory", (OO => SO === VO ? null : (0, bO.j)(OO, SO)));
      let AO, RO, jO, eO;
      if (SO === VO) void 0 !== zO && (AO = zO, jO = PO, eO = xO);
      else if (sO) {
        var yO;
        AO = sO.name, RO = sO.icon, jO = null !== (yO = sO.amount) && void 0 !== yO ? yO : 0, eO = sO.attributes
      }
      const iO = null === (DO = eO) || void 0 === DO || null === (MO = DO.customAttributes) || void 0 === MO ? void 0 : MO.enchantmentTier,
        YO = (0, oO.i)(eO),
        {
          displayedAmt: WO,
          shown: NO
        } = OD(jO, [aO, LO, gO]),
        lO = AO && NO,
        dO = void 0 !== pO && function(OO, DO) {
          const {
            enchantable: MO,
            salvageable: TO
          } = EO.gameBridge.latest("stationItems");
          return "Enchanting Table" === OO ? !0 === MO[DO] : "Salvaging Table" === OO && !0 === TO[DO]
        }(pO, AO);
      return (0, QO.jsxs)("div", {
        className: IO()("InvenItem", {
          Highlighted: lO && dO,
          Selected: wO,
          HotbarHighlighted: CO,
          HoverDisabled: ZO
        }),
        onPointerEnter: () => {
          null === HO || void 0 === HO || HO(!0)
        },
        onPointerLeave: () => {
          null === HO || void 0 === HO || HO(!1)
        },
        onPointerDown: uO,
        onPointerUp: kO,
        "data-inven-idx": SO,
        children: [lO && (0, QO.jsx)(fO.e, {
          itemName: null !== (TO = RO) && void 0 !== TO ? TO : AO,
          amount: WO,
          enchantmentTier: iO,
          bar: YO
        }), lO && UO && (0, QO.jsx)("div", {
          className: "InvenItemNewDot"
        }), KO && (0, QO.jsx)(DD, {
          idx: SO
        }), XO && !lO && (0, QO.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${XO})`
          }
        })]
      })
    }));
    var SD = MO(12499),
      HD = MO(41864);

    function ID(OO) {
      var DO, MO, TO, HO;
      let {
        slotIdx: uO
      } = OO;
      const LO = (0, vO.e)("hotbar", (OO => {
          var DO;
          return null !== (DO = OO.items[uO]) && void 0 !== DO ? DO : null
        })),
        gO = (0, vO.e)("hotbar", (OO => OO.ammo)),
        [zO, EO] = (0, SO.useState)(!1),
        PO = (0, SO.useRef)(null),
        [xO, XO] = (0, SO.useState)(null),
        [pO, wO] = (0, SO.useState)(null),
        CO = (0, ZO.d)("maxAuraLevel"),
        KO = (0, mO.c)(),
        UO = (0, rO.e)(),
        sO = (0, SO.useCallback)((() => {
          if (clearTimeout(PO.current), LO) {
            var OO, DO, MO, TO;
            const uO = LO.displayName,
              kO = [],
              aO = Array.isArray(uO) ? uO : [uO],
              QO = {
                fontStyle: null !== (OO = LO.attributes.customAttributes) && void 0 !== OO && OO.author ? "italic" : "normal"
              };
            for (const OO of aO) OO.str ? kO.push(OO) : kO.push({
              str: OO,
              style: QO
            });
            if (null !== (DO = LO.attributes.customAttributes) && void 0 !== DO && DO.enchantments) {
              kO.push(" ");
              const OO = Object.entries(LO.attributes.customAttributes.enchantments).sort(((OO, DO) => DO[1] - OO[1])),
                DO = LO.attributes.customAttributes.enchantmentData;
              for (const [MO, TO] of OO) {
                var SO, HO;
                const OO = null !== (SO = null === DO || void 0 === DO || null === (HO = DO[MO]) || void 0 === HO ? void 0 : HO.icon) && void 0 !== SO ? SO : `${MO} Enchantment`;
                var IO;
                if (TO < 4)
                  for (let DO = 0; DO < TO; DO++) kO.push({
                    icon: OO,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else kO.push({
                  icon: OO,
                  style: {
                    fontSize: "1.5em"
                  }
                }), kO.push(null !== (IO = (0, FO.R)(TO)) && void 0 !== IO ? IO : TO.toString())
              }
            }
            XO(kO), wO(null !== (MO = null === (TO = LO.attributes.customAttributes) || void 0 === TO ? void 0 : TO.enchantmentTier) && void 0 !== MO ? MO : null)
          } else XO(null), wO(null);
          EO(!0), UO();
          const uO = null === LO || void 0 === LO ? void 0 : LO.attributes.customAttributes;
          void 0 === (null === uO || void 0 === uO ? void 0 : uO.shotsLeft) && (PO.current = setTimeout((() => {
            EO(!1)
          }), 2e3))
        }), [null === LO || void 0 === LO ? void 0 : LO.name, uO, null === LO || void 0 === LO ? void 0 : LO.instance, null === LO || void 0 === LO ? void 0 : LO.displayName]);
      (0, SO.useEffect)((() => (sO(), () => {
        clearTimeout(PO.current), EO(!1)
      })), [null === LO || void 0 === LO ? void 0 : LO.name, uO, null === LO || void 0 === LO ? void 0 : LO.instance, sO]);
      const AO = null === LO || void 0 === LO || null === (DO = LO.attributes.customAttributes) || void 0 === DO ? void 0 : DO.shotsLeft,
        RO = void 0 === AO ? null : (0, QO.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${AO}|${LO.requiresAmmo?`${gO}x${LO.clipSize}`:LO.clipSize}`
        }),
        jO = (0, SD.n)();
      (0, kO.f)(HD.c, UO);
      const eO = LO && null !== (MO = null === (TO = (0, HD.i)()) || void 0 === TO ? void 0 : TO(LO)) && void 0 !== MO ? MO : null;
      return (0, QO.jsx)(QO.Fragment, {
        children: zO && LO && !jO.showing && !KO ? (0, QO.jsxs)("div", {
          className: IO()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === CO,
            Enchanted: null !== pO
          }),
          style: {
            "--enchantmentColour": null !== (HO = FO.sb[pO]) && void 0 !== HO ? HO : FO.sb.None,
            "--duration": pO ? (0, FO.pb)(pO) + "s" : void 0
          },
          children: [eO, null === eO && pO && (0, QO.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, QO.jsx)(aO.d, {
              text: xO
            }), RO]
          }), null === eO && (0, QO.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, QO.jsx)(aO.d, {
              text: xO
            }), RO]
          })]
        }) : null
      })
    }
    let uD = 0;

    function kD() {
      return uD += 1, uD
    }

    function aD(OO, DO) {
      let MO = 0;
      for (const TO of OO) "ingredient" !== TO.kind && TO.ca === DO && (MO += TO.amount);
      return MO > 0 ? {
        idx: DO,
        amount: MO
      } : null
    }

    function QD(OO) {
      var DO, MO;
      let {
        anim: TO,
        onComplete: HO
      } = OO;
      const uO = null !== (DO = TO.delayMs) && void 0 !== DO ? DO : 0,
        kO = null !== (MO = TO.durationMs) && void 0 !== MO ? MO : 350,
        [aO, LO] = (0, SO.useState)(TO.from),
        [gO, zO] = (0, SO.useState)(0 === uO),
        [EO, PO] = (0, SO.useState)(!1),
        xO = (0, SO.useRef)(!1);
      return (0, SO.useEffect)((() => {
        let OO, DO;
        const MO = () => {
            xO.current = !0, zO(!0), OO = requestAnimationFrame((() => {
              DO = requestAnimationFrame((() => {
                LO({
                  x: TO.to.x,
                  y: TO.to.y
                }), PO(!0)
              }))
            }))
          },
          SO = xO.current ? 0 : uO;
        let IO;
        SO > 0 ? IO = setTimeout(MO, SO) : MO();
        const aO = setTimeout((() => {
          HO(TO.id)
        }), SO + kO + 50);
        return () => {
          clearTimeout(IO), cancelAnimationFrame(OO), cancelAnimationFrame(DO), clearTimeout(aO)
        }
      }), [TO.id, TO.to.x, TO.to.y, HO, uO, kO]), (0, QO.jsx)("div", {
        className: IO()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === TO.kind,
          Waiting: !gO,
          Arrived: EO
        }),
        style: {
          left: aO.x,
          top: aO.y,
          "--fly-duration": `${kO}ms`
        },
        children: (0, QO.jsx)(fO.e, {
          itemName: TO.itemName,
          amount: TO.amount
        })
      })
    }
    var LD = MO(1357),
      gD = MO(1372),
      zD = MO(675),
      ED = MO(6326),
      PD = MO(6329);
    var xD = MO(12852),
      XD = MO(4370),
      pD = MO(12820),
      wD = MO(12839),
      CD = MO(12848);
    var ZD = MO(12826),
      KD = MO(1407);
    const UD = "--touch-hotbar-moved-keys-reach";

    function sD(OO) {
      var DO, MO, TO;
      const SO = OO.documentElement,
        HO = SO.classList,
        IO = null === (DO = OO.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === DO ? void 0 : DO.closest(".BottomMiddleElements"),
        uO = OO.querySelector(".EntireInventoryWrapper"),
        kO = null === uO || void 0 === uO ? void 0 : uO.querySelector(".Inventory");
      if (!HO.contains("TouchHotbar") || !HO.contains("TouchHotbarKeysAbove") || !pD.l.some((OO => HO.contains(OO))) || null === IO || void 0 === IO || !IO.classList.contains("TouchInventoryOpen") || !uO || !kO || !1 !== (null === (MO = OO.defaultView) || void 0 === MO || null === (TO = MO.matchMedia) || void 0 === TO ? void 0 : TO.call(MO, KD.g).matches)) return void SO.style.removeProperty(UD);
      const aO = SO.style.getPropertyValue(UD);
      SO.style.setProperty(UD, "0px");
      const QO = kO.getBoundingClientRect();
      if (0 === QO.width) return void("" === aO ? SO.style.removeProperty(UD) : SO.style.setProperty(UD, aO));
      const LO = Array.from(IO.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        gO = LO.filter((OO => OO.hasAttribute("data-pressing"))).map((OO => {
          const DO = OO.style.transform;
          return OO.style.transform = "none", {
            key: OO,
            own: DO
          }
        })),
        zO = LO.map(ZD.g).filter((OO => null !== OO));
      for (const {
          key: EO,
          own: PO
        }
        of gO) EO.style.transform = PO;
      SO.style.setProperty(UD, `${function(OO,DO,MO){const TO=OO.filter((OO=>OO.left<DO.right+pD.c&&OO.right>DO.left-pD.c));if(0===TO.length)return 0;const SO=Math.min(...TO.map((OO=>OO.top)));return Math.max(0,Math.ceil(MO-SO))}(zO,QO,uO.getBoundingClientRect().bottom)}px`)
    }
    var AD = MO(1570),
      RD = MO(39e3),
      jD = MO(38976),
      eD = MO(4260);
    const yD = new Set(["inventory", "ironChestPasskeyInput"]);
    var iD = MO(6610),
      YD = MO(2845);
    const WD = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      fD = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let ND = null;

    function lD() {
      var OO, DO;
      return null !== (OO = null === (DO = ND) || void 0 === DO ? void 0 : DO.state) && void 0 !== OO ? OO : null
    }

    function dD(OO) {
      const DO = function(OO) {
          return fD.flatMap((DO => {
            if ("draggedInfo" !== DO && "specialItemInfo" !== DO) return [OO[DO]];
            const MO = OO[DO];
            return [MO, ...WD.map((OO => null === MO || void 0 === MO ? void 0 : MO[OO]))]
          }))
        }(OO),
        MO = null === ND || (TO = ND.key, SO = DO, !TO.every(((OO, DO) => Object.is(OO, SO[DO]))));
      var TO, SO;
      ND = {
        state: OO,
        key: DO
      }, MO && zO.k.kL("inventoryDraggedItemUpdated", OO)
    }

    function qD() {
      ND = null
    }
    const hD = (0, SO.memo)((function() {
        const [OO, DO] = (0, SO.useState)(0), MO = (0, ZO.i)("useFullInventory"), TO = (0, ZO.d)("highlightedHotbarSlots"), {
          isTouchScreen: HO,
          deathScreenShown: uO
        } = (0, CO.n)(["isTouchScreen", "deathScreenShown"]), aO = (0, LD.r)(), LO = null !== aO && "inventory" !== aO, gO = (0, YD.d)(), PO = function(OO, DO, MO) {
          return OO && !DO && !MO
        }(uO, gO, (0, iD.k)()), xO = (0, xD.g)(), XO = HO && "above" === xO;
        ! function(OO, DO, MO) {
          (0, SO.useLayoutEffect)((() => {
            const TO = document.documentElement.classList;
            return OO && (TO.add("TouchHotbar"), TO.toggle("TouchHotbarKeysAbove", "above" === DO), TO.toggle("TouchHotbarBagOnly", "bagOnly" === DO), TO.toggle("TouchHotbarHasBag", MO)), (0, ED.i)(), zO.k.kL(PD.e), () => {
              TO.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, ED.i)(), zO.k.kL(PD.e)
            }
          }), [OO, DO, MO])
        }(HO, xO, MO);
        const [pO, wO] = (0, cO.c)("changedHotbarUsingNumkeys", !0), KO = (0, vO.e)("hotbar", (OO => OO.selectedSlot)), UO = null !== KO && void 0 !== KO ? KO : OO, sO = (0, mO.i)(), AO = (0, rO.e)(), RO = (0, SO.useRef)(lD()), jO = (0, kO.g)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, kO.f)("inventoryDraggedItemUpdated", (OO => {
          RO.current = OO, AO()
        })), (0, SO.useEffect)((() => {
          const OO = lD();
          OO !== RO.current && (RO.current = OO, AO())
        }), [AO]), (0, vO.b)("hotbarScrolled", (OO => {
          null === KO && yO(OO)
        })), (0, vO.b)("hotbarSlotRequested", (OO => {
          eO(OO), wO(!1)
        })), (0, vO.b)("numberKeyPressed", (() => {
          wO(!1)
        })), (0, vO.b)("hotbarDropRequested", (OO => {
          if (sO) return;
          const DO = EO.gameBridge.latest("hotbar").items[UO];
          if (DO) {
            var MO;
            const TO = OO && null !== (MO = DO.amount) && void 0 !== MO ? MO : 1;
            EO.gameBridge.send("removeInventoryItem", {
              slot: UO,
              amount: TO,
              drop: !0
            })
          }
        }));
        const eO = OO => {
            EO.gameBridge.send("selectHotbarSlot", OO), DO(OO)
          },
          yO = OO => {
            sO || eO((UO + OO + zD.i) % zD.i)
          };
        let iO, YO = null,
          WO = null,
          fO = OO => OO => {},
          NO = OO => DO => {
            sO || eO(OO)
          },
          lO = OO => OO => {},
          dO = [];
        if (gO) {
          var qO;
          const OO = RO.current;
          if (null === OO || void 0 === OO || !OO.setHovered) return (0, QO.jsx)("div", {
            className: IO()("HotBarContainer", {
              Touch: HO,
              KeysAbove: XO
            }),
            children: (0, QO.jsx)("div", {
              className: "HotBar"
            })
          });
          YO = OO.draggedInfo, WO = OO.specialItemInfo, fO = OO.setHovered, NO = OO.pointerDown, lO = OO.pointerUp, iO = OO.variation, dO = null !== (qO = OO.craftFlyAnims) && void 0 !== qO ? qO : []
        }
        return (0, QO.jsxs)("div", {
          className: IO()("HotBarContainer", {
            Touch: HO,
            PopupOpen: HO && LO,
            KeysAbove: XO
          }),
          children: [(0, QO.jsxs)("div", {
            className: IO()("HotBar", {
              HoverDisabled: jO
            }),
            children: [HO && (0, QO.jsx)(rD, {
              useFullInventory: MO,
              inventoryOpen: gO,
              bagHidden: PO
            }), !HO && (0, QO.jsxs)(QO.Fragment, {
              children: [(0, QO.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, QO.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, QO.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((OO, DO) => (0, QO.jsx)(MD, {
                idx: DO,
                draggedInfo: YO,
                specialItemInfo: WO,
                craftFlyHoldbackInfo: aD(dO, DO),
                setHovered: fO(DO),
                pointerDown: NO(DO),
                pointerUp: lO(DO),
                variation: iO,
                isSelected: DO === UO,
                hotbarHighlighted: !0 === (null === TO || void 0 === TO ? void 0 : TO.includes(DO)),
                hoverDisabled: jO,
                showNumber: pO && !HO
              }, DO)))
            }), !HO && (0, QO.jsxs)(QO.Fragment, {
              children: [(0, QO.jsx)("div", {
                className: "HotBarFiller"
              }), (0, QO.jsxs)("div", {
                className: IO()("HotBarBagStack", {
                  NoBag: !MO
                }),
                children: [(0, QO.jsx)(cD, {
                  holdingItem: null !== YO
                }), (0, QO.jsx)("div", {
                  className: IO()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !MO || PO
                  }),
                  onPointerDown: () => {
                    LD.i.toggleDialog("inventory")
                  },
                  children: (0, QO.jsx)(mD, {})
                })]
              })]
            })]
          }), (0, QO.jsx)(ID, {
            slotIdx: UO
          })]
        })
      })),
      rD = (0, SO.memo)((function(OO) {
        let {
          useFullInventory: DO,
          inventoryOpen: MO,
          bagHidden: TO
        } = OO;
        const HO = (0, ZO.d)("maxAuraLevel"),
          uO = (0, SO.useRef)(null),
          kO = (0, mO.g)(),
          aO = (0, BO.c)() && !kO;
        return function(OO, DO, MO) {
            (0, SO.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", DO), zO.k.kL(PD.e), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [DO]), (0, SO.useLayoutEffect)((() => {
              const DO = OO.current.closest(".BottomMiddleElements");
              return DO.classList.toggle("TouchInventoryOpen", MO), () => {
                DO.classList.remove("TouchInventoryOpen")
              }
            }), [OO, MO])
          }(uO, aO, MO),
          function(OO, DO, MO) {
            (0, SO.useLayoutEffect)((() => {
              var DO;
              const TO = null === (DO = OO.current) || void 0 === DO ? void 0 : DO.closest(".BottomMiddleElements");
              if (!TO || MO) return;
              const SO = document.querySelector(CD.e),
                HO = document.querySelector(CD.c),
                IO = new ResizeObserver((() => {
                  EO(!1)
                }));
              let uO = "";
              const kO = new MutationObserver((OO => {
                  const DO = (0, CD.l)(OO[0].target);
                  DO !== uO && (uO = DO, EO(!1))
                })),
                aO = new MutationObserver((() => {
                  EO(!1)
                })),
                QO = () => {
                  IO.disconnect(), kO.disconnect(), aO.disconnect();
                  const OO = document.querySelector(CD.d);
                  OO && aO.observe(OO, {
                    childList: !0
                  });
                  const DO = document.querySelector(".JoystickZone"),
                    MO = null === DO || void 0 === DO ? void 0 : DO.querySelector(".Joystick");
                  MO && (uO = (0, CD.l)(MO), kO.observe(MO, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const SO of [DO, document.querySelector(".BottomRightElements"), TO, TO.querySelector(".HotBarGameItemsContainer"), ...(0, pD.C)(TO), ...TO.querySelectorAll(pD.i), ...document.querySelectorAll(CD.h), OO]) SO && IO.observe(SO)
                };
              let LO = null,
                gO = !1;
              const EO = OO => {
                  gO ||= OO, LO ??= requestAnimationFrame((() => {
                    LO = null, gO && (gO = !1, QO()), (0, wD.d)(document)
                  }))
                },
                PO = new MutationObserver((() => {
                  EO(!0)
                }));
              PO.observe(TO, {
                childList: !0
              });
              for (const OO of (0, pD.F)(TO)) PO.observe(OO, {
                childList: !0,
                subtree: !0
              });
              PO.observe(SO, {
                childList: !0,
                subtree: !0
              }), PO.observe(HO, {
                childList: !0
              }), (0, wD.d)(document), QO();
              const xO = () => {
                  EO(!0)
                },
                XO = [(0, zO.o)(XD.f, xO), (0, zO.o)(PD.e, xO)],
                pO = new MutationObserver((() => {
                  EO(!1)
                }));
              return OO.current && pO.observe(OO.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                pO.disconnect(), null !== LO && cancelAnimationFrame(LO), IO.disconnect(), kO.disconnect(), aO.disconnect(), PO.disconnect();
                for (const OO of XO) OO()
              }
            }), [OO, DO, MO])
          }(uO, aO, MO),
          function(OO, DO) {
            (0, SO.useLayoutEffect)((() => {
              if (!DO || !OO.current) return;
              const MO = new ResizeObserver((() => {
                uO()
              }));
              let TO = null;
              const SO = () => {
                const OO = document.querySelector(".EntireInventoryWrapper .Inventory");
                return OO && OO !== TO && (TO = OO, MO.observe(OO)), null !== OO
              };
              let HO = null,
                IO = 0;
              const uO = () => {
                HO ??= requestAnimationFrame((() => {
                  HO = null;
                  const OO = SO();
                  sD(document), !OO && ++IO < 60 && uO()
                }))
              };
              SO(), sD(document), uO(), MO.observe(OO.current), window.addEventListener("resize", uO);
              const kO = [(0, zO.o)(XD.f, uO), (0, zO.o)(PD.e, uO)];
              return () => {
                MO.disconnect(), window.removeEventListener("resize", uO);
                for (const OO of kO) OO();
                null !== HO && cancelAnimationFrame(HO), document.documentElement.style.removeProperty(UD)
              }
            }), [OO, DO])
          }(uO, MO), (0, QO.jsxs)("div", {
            ref: uO,
            className: IO()("TouchInventoryKeys", {
              NoAuraBar: 0 === HO,
              InventoryOpen: MO
            }),
            children: [(0, QO.jsx)(cD, {
              touchKey: !0
            }), (0, QO.jsx)("div", {
              className: IO()("TouchInventoryKey BagKey", {
                Hidden: !DO,
                HiddenByDeathScreen: TO
              }),
              ...AD.e,
              children: (0, QO.jsx)(mD, {
                touchKey: !0
              })
            })]
          })
      })),
      cD = (0, SO.memo)((function(OO) {
        var DO, MO;
        let {
          touchKey: TO = !1,
          holdingItem: SO = !1
        } = OO;
        const HO = (0, BO.c)(),
          uO = (0, mO.g)(),
          kO = (0, RD.c)(),
          aO = TO && null !== (DO = null === kO || void 0 === kO ? void 0 : kO.opens) && void 0 !== DO ? DO : null;
        return (0, QO.jsx)("div", {
          className: TO ? IO()("TouchInventoryKey ShopKey", {
            Hidden: !HO || uO,
            ShopKeyGlow: null !== aO
          }) : IO()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !HO
          }),
          ...TO ? AD.e : {},
          children: (0, QO.jsx)(JO.c, {
            icon: (0, FO.oc)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              SO || (null !== aO ? zO.k.kL(jD.m, aO) : HO && LD.i.openPage(tO.s.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (MO = null === kO || void 0 === kO ? void 0 : kO.goldDot) && void 0 !== MO ? MO : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function JD(OO) {
      let {
        player: DO
      } = OO;
      return DO.some((OO => null !== OO && FO._c.includes(OO.name)))
    }

    function BD(OO) {
      OO.creative || KO.g.getItem("LogInInventoryRedDotTutorialComplete") || (JD(OO) ? (zO.k.kL("RedDotOpenInventoryIcon", !0), zO.k.kL("TouchTutorialOpenInventoryIcon", !0)) : (zO.k.kL("RedDotOpenInventoryIcon", !1), zO.k.kL("TouchTutorialOpenInventoryIcon", !1)))
    }
    const mD = (0, SO.memo)((function(OO) {
      let {
        touchKey: DO = !1
      } = OO;
      return (0, SO.useEffect)((() => {
        (0, mO.b)() || BD(EO.gameBridge.latest("inventory"))
      }), []), (0, vO.b)("inventory", (OO => {
        (0, mO.b)() || BD(OO)
      })), (0, kO.f)("appManagerUpdated|menuStack", (OO => {
        "inventory" === (0, gD.p)(OO) && !(0, mO.b)() && JD(EO.gameBridge.latest("inventory")) && (KO.g.setItem("LogInInventoryRedDotTutorialComplete", !0), zO.k.kL("RedDotOpenInventoryIcon", !1), zO.k.kL("TouchTutorialOpenInventoryIcon", !1))
      })), DO ? (0, QO.jsx)(JO.c, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          LD.i.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, QO.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          LD.i.toggleDialog("inventory")
        },
        children: (0, QO.jsx)(JO.c, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: OO => {
            LD.i.toggleDialog("inventory"), OO.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var FD = MO(5848),
      tD = MO(1873);
    const oD = (0, tD.e)((OO => OO.PadSneakChip));

    function vD(OO) {
      const [DO, MO, TO] = function(OO) {
        const DO = parseInt(OO.substring(1), 16),
          MO = (DO >> 16) / 255,
          TO = (DO >> 8 & 255) / 255,
          SO = (255 & DO) / 255,
          HO = Math.max(MO, TO, SO),
          IO = Math.min(MO, TO, SO),
          uO = (HO + IO) / 2,
          kO = HO - IO;
        if (0 === kO) return [0, 0, uO];
        const aO = kO / (1 - Math.abs(2 * uO - 1));
        let QO;
        QO = HO === MO ? (TO - SO) / kO % 6 : HO === TO ? (SO - MO) / kO + 2 : (MO - TO) / kO + 4;
        return [(60 * QO + 360) % 360, aO, uO]
      }(OO), SO = 0 === MO ? 0 : Math.min(.6, MO + .03), HO = TO > .5 ? -1 : 1, IO = VD(TO + .09 * HO);
      return {
        panel: OO,
        slot: bD(DO, SO, IO),
        slotSelected: bD(DO, SO, VD(IO + .2 * HO)),
        slotUnavailable: bD(DO, SO, VD(TO + -.1 * HO))
      }
    }

    function VD(OO) {
      return Math.min(1, Math.max(0, OO))
    }

    function bD(OO, DO, MO) {
      const TO = (1 - Math.abs(2 * MO - 1)) * DO,
        SO = TO * (1 - Math.abs(OO / 60 % 2 - 1)),
        HO = MO - TO / 2;
      let IO;
      return IO = OO < 60 ? [TO, SO, 0] : OO < 120 ? [SO, TO, 0] : OO < 180 ? [0, TO, SO] : OO < 240 ? [0, SO, TO] : OO < 300 ? [SO, 0, TO] : [TO, 0, SO], "#" + IO.map((OO => function(OO) {
        return Math.round(255 * OO).toString(16).padStart(2, "0")
      }(OO + HO))).join("")
    }
    var GD = MO(4245),
      nD = MO(38917),
      OM = MO(38926);

    function DM() {
      (0, SO.useEffect)((() => function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          MO = null,
          TO = -1 / 0,
          SO = null;
        const HO = () => {
          SO = null;
          const HO = (0, nD.l)((0, OM.b)());
          HO !== MO && (MO = HO, TO = DO(), OO(HO))
        };
        HO();
        const IO = (0, OM.f)((() => {
          null === SO && (SO = setTimeout(HO, Math.max(0, TO + 500 - DO())))
        }));
        return () => {
          IO(), null !== SO && (clearTimeout(SO), SO = null)
        }
      }((OO => {
        EO.gameBridge.send("setServerCookie", {
          key: GD.b,
          value: OO
        })
      }))), [])
    }
    var MM = MO(41870),
      TM = MO.n(MM),
      SM = MO(6963),
      HM = MO(96),
      IM = MO(718),
      uM = MO(2146),
      kM = MO(2240),
      aM = MO(2585),
      QM = MO(2836),
      LM = MO(5492),
      gM = MO(41874),
      zM = MO(41918),
      EM = MO(1957);

    function PM(OO, DO) {
      for (let MO = 0; MO < OO.length; MO++)
        if (OO[MO].identifier === DO) return OO[MO];
      return null
    }

    function xM(OO, DO) {
      return null !== PM(OO, DO)
    }
    var XM = MO(6899),
      pM = MO(1583);
    const wM = ["touchstart", "touchend", "touchcancel"];
    const CM = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = OO => {
          this.touchesDown = OO.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const OO of wM) window.addEventListener(OO, this.countTouches, {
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
          x: OO,
          y: DO,
          viewportTop: MO,
          viewportLeft: TO
        } = this.saved, SO = window.visualViewport;
        if (window.scrollX === OO && window.scrollY === DO && SO.offsetTop === MO && SO.offsetLeft === TO || window.scrollTo(OO, DO), this.settled) {
          this.saved = null, this.settled = !1;
          for (const OO of wM) window.removeEventListener(OO, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    XM.c.onRelease((() => {
      CM.keyboardSettled()
    }));
    var ZM = MO(12627),
      KM = MO(12624),
      UM = MO(1109);

    function sM() {
      const {
        t: OO
      } = (0, UO.E)(), [DO, MO] = (0, SO.useState)(!1), [TO, HO] = (0, SO.useState)(0), [uO, kO] = (0, SO.useState)(null), aO = (0, SO.useRef)(null), LO = (0, SO.useRef)(null), gO = (0, ZM.n)(), zO = (0, ZM.k)();
      (0, SO.useEffect)((() => {
        if (!DO) return;
        const OO = OO => {
          var DO;
          OO.target instanceof Node && null !== (DO = aO.current) && void 0 !== DO && DO.contains(OO.target) || MO(!1)
        };
        return document.addEventListener("pointerdown", OO, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", OO, {
            capture: !0
          })
        }
      }), [DO]), (0, SO.useEffect)((() => {
        const OO = TO - performance.now();
        if (!DO || OO <= 0) return;
        const MO = setTimeout((() => {
          HO(0)
        }), OO);
        return () => {
          clearTimeout(MO)
        }
      }), [DO, TO]), (0, SO.useLayoutEffect)((() => {
        var OO;
        const MO = LO.current,
          TO = aO.current;
        if (!DO || !MO || !TO) return void kO(null);
        const SO = () => {
          const OO = TO.getBoundingClientRect(),
            DO = window.innerWidth - 8 - OO.left;
          MO.style.maxWidth = `${DO>=256?DO:window.innerWidth-16}px`;
          const SO = Math.max(8, Math.min(OO.left, window.innerWidth - 8 - MO.offsetWidth));
          kO({
            above: OO.bottom + MO.offsetHeight + 8 > window.innerHeight && OO.top > window.innerHeight - OO.bottom,
            shiftPx: SO - OO.left
          })
        };
        SO();
        const HO = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(SO);
        null === HO || void 0 === HO || HO.observe(null !== (OO = TO.closest(".Chat")) && void 0 !== OO ? OO : TO);
        const IO = (0, UM.u)(SO);
        return () => {
          null === HO || void 0 === HO || HO.disconnect(), IO()
        }
      }), [DO]);
      const EO = TO > performance.now();
      return (0, QO.jsxs)("div", {
        ref: aO,
        className: "QuickChat",
        children: [(0, QO.jsx)("button", {
          type: "button",
          className: IO()("QuickChatIconWrapper SmallTextLight", {
            Open: DO
          }),
          "aria-label": OO("touchKeys:quickChat"),
          "aria-expanded": DO,
          ...(0, EM.d)((() => {
            MO(!DO), HO(KM.i.nextClaimMs())
          }), "pointerup"),
          children: (0, QO.jsx)(dO.b, {
            name: "comment-smile",
            className: "QuickChatIcon"
          })
        }), DO && (0, QO.jsx)("div", {
          ref: LO,
          className: IO()("QuickChatMenu", {
            Above: null === uO || void 0 === uO ? void 0 : uO.above
          }),
          style: {
            left: (null === uO || void 0 === uO ? void 0 : uO.shiftPx) || void 0
          },
          role: "menu",
          children: gO.map(((OO, DO) => (0, QO.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: IO()("QuickChatPhrase SmallTextLight", {
              Waiting: EO
            }),
            "data-replay-mask-text": void 0 !== zO[KM.f[DO]] || void 0,
            "aria-disabled": EO,
            ...(0, EM.d)((() => {
              var DO;
              KM.i.claim(performance.now()) ? (MO(!1), null === (DO = (0, kM.c)()) || void 0 === DO || DO.sendLine(OO)) : HO(KM.i.nextClaimMs())
            }), "pointerup"),
            children: (0, QO.jsx)("span", {
              className: "QuickChatPhraseText",
              children: OO
            })
          }, KM.f[DO])))
        })]
      })
    }
    var AM = MO(38667),
      RM = MO(41934),
      jM = MO(4228);
    const eM = MO(42036),
      yM = ["enter", "t", "/"];

    function iM() {
      var OO, DO;
      (0, QM.c)();
      const MO = null !== (OO = null === (DO = (0, tD.d)()) || void 0 === DO ? void 0 : DO.getBoundButton("keyboardChannel")) && void 0 !== OO ? OO : null;
      return MO ? (0, QO.jsx)(aM.b, {
        className: "ChatInputChannelGlyph",
        glyph: MO
      }) : null
    }

    function YM() {
      const {
        t: OO
      } = (0, UO.E)(), {
        isTouchScreen: DO,
        isChatFoldedByPostMatch: MO
      } = (0, CO.n)(["isTouchScreen", "isChatFoldedByPostMatch"]), TO = (0, YD.d)(), HO = DO && TO, uO = (0, GO.u)(), [LO, gO] = (0, SO.useState)(!1), zO = (0, SO.useRef)(LO), PO = (0, SO.useRef)(null), {
        messages: XO,
        reportedPlayers: pO,
        channel: wO
      } = (0, LM.t)(), ZO = (0, SO.useRef)(0), KO = (0, SO.useRef)(""), sO = (0, SO.useRef)(null);
      var AO;
      AO = sO, (0, SO.useEffect)((() => {
        if (!(0, HM.isIOS)()) return;
        const OO = AO.current;
        let DO = null;
        const MO = MO => {
            const TO = MO.changedTouches[0];
            DO = "none" === getComputedStyle(OO).pointerEvents ? {
              id: TO.identifier,
              y: TO.clientY
            } : null
          },
          TO = MO => {
            const TO = DO,
              SO = TO && PM(MO.changedTouches, TO.id);
            SO && (MO.preventDefault(), OO.scrollBy({
              top: TO.y - SO.clientY,
              behavior: "instant"
            }), TO.y = SO.clientY)
          };
        return OO.addEventListener("touchstart", MO, {
          passive: !0
        }), OO.addEventListener("touchmove", TO, {
          passive: !1
        }), () => {
          OO.removeEventListener("touchstart", MO), OO.removeEventListener("touchmove", TO)
        }
      }), [AO]);
      const [RO, jO] = (0, SO.useState)(!1), [yO, iO] = (0, SO.useState)(!1), YO = (0, SO.useRef)(RO), WO = (0, SO.useRef)(null), fO = (0, SO.useRef)(!1), NO = (0, SO.useRef)(null), lO = (0, SO.useRef)(null), qO = (0, SO.useRef)(null), hO = (0, SO.useRef)(BO);
      hO.current = BO;
      const rO = (0, xO.l)();

      function cO() {
        zO.current = !1, gO(!1), lO.current.blur()
      }

      function JO(OO) {
        YO.current = OO, jO(OO)
      }

      function BO() {
        const OO = lO.current.value;
        lO.current.value = "", mO(OO)
      }

      function mO(OO) {
        (0, LM.p)(OO), (0, AM.e)(), ZO.current = 0, JO(!1)
      }

      function tO(OO, DO) {
        0 === ZO.current && (KO.current = lO.current.value);
        const MO = (0, LM.l)(ZO.current + OO, DO);
        ZO.current = MO.stepsBack, lO.current.value = 0 === MO.stepsBack ? KO.current : MO.text, setTimeout((() => {
          lO.current && lO.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function oO() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        sO.current && (!OO && YO.current || (sO.current.scrollTop = 1e5))
      }
      return (0, SM.e)(!0, LO, "ChatComponent", !0), (0, SO.useEffect)((() => ((0, AM.j)(LO), () => {
          (0, AM.j)(!1)
        })), [LO]), (0, RM.d)(), (0, kO.f)("appManagerUpdated|menuStack", (() => {
          (0, uM.w)() && gO(!1)
        })), (0, SO.useEffect)((() => {
          lO.current.addEventListener("blur", (OO => {
            if (null === lO.current) return;
            Array.from(document.querySelectorAll(":hover")).some((OO => OO.classList.contains("ChatInputChannel") || OO.classList.contains("ChatMsgSelectWrapper"))) || ((0, HM.isMobile)() && zO.current && "" !== lO.current.value && hO.current(), gO(!1))
          }));
          const OO = OO => {
            PO.current.contains(OO.target) || (0, kM.k)(OO.target) || gO(!1)
          };
          document.addEventListener("touchstart", OO, {
            capture: !0
          });
          const DO = OO => {
            (0, zM.j)(OO.target) && (zO.current = !1, gO(!1))
          };
          document.addEventListener("mousedown", DO, {
            capture: !0
          });
          const MO = () => {
              clearTimeout(WO.current), JO(!0)
            },
            TO = () => {
              clearTimeout(WO.current), WO.current = setTimeout((() => {
                JO(!1), oO()
              }), 4e3)
            },
            SO = () => {
              document.pointerLockElement ? (gO(!1), iO(!0), fO.current = !1, JO(!1), oO()) : iO(!1)
            };
          sO.current.addEventListener("pointermove", (OO => {
            "touch" === OO.pointerType || fO.current || document.pointerLockElement || (fO.current = !0, clearTimeout(WO.current))
          })), sO.current.addEventListener("pointerleave", (OO => {
            "touch" !== OO.pointerType && (fO.current = !1, YO.current && TO())
          })), sO.current.addEventListener("pointerdown", (OO => {
            "touch" === OO.pointerType || document.pointerLockElement || (fO.current = !0, MO())
          })), sO.current.addEventListener("wheel", (OO => {
            document.pointerLockElement || OO.deltaY >= 0 && Math.abs(sO.current.scrollTop) < 1 || (MO(), fO.current || (WO.current = setTimeout((() => {
              JO(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), sO.current.addEventListener("touchstart", MO), sO.current.addEventListener("touchend", TO), sO.current.addEventListener("touchcancel", TO), document.addEventListener("pointerlockchange", SO);
          const HO = OO => {
            if (rO.shown && (zO.current || ! function(OO) {
                if ((0, eO.isTypingInInput)()) return !0;
                const DO = document.activeElement;
                return (DO instanceof HTMLButtonElement || "button" === (null === DO || void 0 === DO ? void 0 : DO.getAttribute("role"))) && ["Enter", " "].includes(OO.key)
              }(OO)) && !(0, jM.i)(LD.i.stack()) && !EO.gameBridge.latest("connectedGame").replay)
              if (zO.current || !(0, uM.w)()) {
                if (zO.current) {
                  if ("ArrowUp" === OO.code || "ArrowDown" === OO.code) return tO("ArrowUp" === OO.code ? 1 : -1, !1), void OO.stopPropagation();
                  if ("Tab" === OO.code) return LM.d.selectNextChannel(), OO.stopPropagation(), void OO.preventDefault();
                  if (OO.ctrlKey && WM.includes(eM[OO.keyCode])) return OO.preventDefault(), void OO.stopPropagation()
                }
                if ([...yM, "esc"].includes(TM()(OO)))
                  if ("esc" !== TM()(OO)) {
                    if (!zO.current || "/" !== TM()(OO)) {
                      if ("t" === TM()(OO)) {
                        if (zO.current) return void OO.stopPropagation();
                        OO.preventDefault()
                      }
                      zO.current && "" !== lO.current.value && hO.current(), OO.repeat || (zO.current || "/" === TM()(OO) && (lO.current.value = "/", OO.preventDefault()), gO(!zO.current))
                    }
                  } else zO.current && (gO(!1), OO.stopPropagation());
                else zO.current && OO.stopPropagation()
              } else yM.includes(TM()(OO)) && !(0, uM.I)() && (OO.preventDefault(), OO.stopPropagation(), (0, uM.f)(OO))
          };
          document.addEventListener("keydown", HO, {
            capture: !0
          });
          const IO = sO.current;
          let uO = !1;
          const kO = new ResizeObserver((() => {
              uO && (uO = !1, oO())
            })),
            aO = () => {
              uO = !0, kO.unobserve(IO), kO.observe(IO)
            };
          NO.current = aO;
          const QO = new MutationObserver(aO);
          return QO.observe(IO, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", HO, {
              capture: !0
            }), document.removeEventListener("touchstart", OO, {
              capture: !0
            }), document.removeEventListener("mousedown", DO, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", SO), NO.current = null, QO.disconnect(), kO.disconnect(), clearTimeout(WO.current)
          }
        }), []), (0, kM.s)(lO, {
          open: () => {
            gO(!0)
          },
          close: () => {
            cO()
          },
          submit: () => {
            "" !== lO.current.value && BO(), cO()
          },
          stepHistory: () => {
            tO(1, !0)
          },
          sendLine: OO => {
            mO(OO), cO()
          },
          selectNextChannel: () => {
            LM.d.selectNextChannel()
          }
        }), (0, SO.useEffect)((() => {
          var OO;
          (zO.current = LO, lO.current) && (LO ? (ZO.current = 0, lO.current.focus()) : (lO.current.blur(), null === (OO = NO.current) || void 0 === OO || OO.call(NO)))
        }), [LO]),
        function(OO, DO) {
          (0, SO.useLayoutEffect)((() => {
            if (!DO) return;
            XM.c.hold(), CM.keyboardUp();
            const MO = OO.current.closest(".InGameHeaderAndChat"),
              TO = (0, pM.d)((OO => {
                let {
                  top: DO,
                  height: TO
                } = OO;
                MO.style.setProperty("--keyboard-top", `${DO+TO}px`)
              }));
            return () => {
              TO(), MO.style.removeProperty("--keyboard-top"), XM.c.release(), CM.keyboardDown()
            }
          }), [OO, DO])
        }(PO, LO && DO), (0, QO.jsx)(QO.Fragment, {
          children: (0, QO.jsxs)("div", {
            ref: PO,
            className: IO()("Chat", {
              Chatting: LO,
              UnderTouchInventory: HO
            }),
            "data-camera-keeper": LO ? "" : void 0,
            children: [(0, QO.jsx)("div", {
              ref: sO,
              className: IO()("ChatMessages", {
                HideScrollbar: !RO && !LO,
                NoScrolling: !(0, HM.isMobile)() && yO
              }),
              children: (0, QO.jsx)(gM.b, {
                messages: XO,
                reportedPlayers: pO
              })
            }), (DO || MO) && !LO && !HO && (0, QO.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, QO.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": OO("general:chat"),
                ...(0, EM.d)((() => {
                  gO(!0), qO.current.style.display = "flex", (0, HM.isIOS)() && lO.current.focus()
                }), "pointerup"),
                children: (0, QO.jsx)(dO.b, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), DO && (0, QO.jsx)(sM, {})]
            }), (0, QO.jsxs)("div", {
              ref: qO,
              className: "ChatInputWrapper",
              style: {
                display: "" + (LO ? "flex" : "none")
              },
              children: [wO && (0, QO.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: wO.elementBgColor
                },
                onClick: OO => {
                  LM.d.selectNextChannel(), lO.current.focus()
                },
                children: (0, QO.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, QO.jsx)(aO.d, {
                    text: wO.elementContent
                  })
                })
              }), wO && uO && (0, QO.jsx)(iM, {}), (0, QO.jsx)("input", {
                className: "ChatInput",
                maxLength: FO.ad,
                ref: lO,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": OO("general:chat"),
                placeholder: wO ? `${wO.channelName} Chat${"touchOnly"===(0,IM.c)()||uO?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const WM = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var fM = MO(4205),
      NM = MO(4209),
      lM = MO(42042),
      dM = MO(7615);
    const qM = "AtFloatingSpot",
      hM = "--floating-stick-size";

    function rM(OO, DO, MO, TO) {
      OO.style.display = "";
      const SO = OO.offsetWidth,
        HO = OO.offsetHeight,
        IO = Math.min(Math.max((DO.left + DO.right) / 2 - SO / 2, 8), window.innerWidth - 8 - SO);
      let uO = DO.top - MO - HO;
      const kO = [...TO].sort(((OO, DO) => DO.top - OO.top));
      for (const aO of kO) IO < aO.right && IO + SO > aO.left && uO < aO.bottom && uO + HO > aO.top && (uO = aO.top - 8 - HO);
      return uO < 8 ? (OO.style.display = "none", null) : (OO.style.transform = `translate(${IO-DO.left}px, ${uO-DO.top}px)`, {
        left: IO,
        top: uO,
        right: IO + SO,
        bottom: uO + HO
      })
    }

    function cM(OO) {
      const DO = [];
      for (const MO of document.querySelectorAll(OO)) {
        const OO = MO.getBoundingClientRect();
        OO.width > 0 && "visible" === getComputedStyle(MO).visibility && DO.push(OO)
      }
      return DO
    }

    function JM(OO, DO) {
      return OO.clientX >= DO.left - 8 && OO.clientX <= DO.right + 8 && OO.clientY >= DO.top - 8 && OO.clientY <= DO.bottom + 8
    }
    var BM = MO(12777);
    const mM = 1e3;
    class FM {
      constructor(OO) {
        this.deps = OO, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(OO) {
        OO && "armed" === this.phase ? this.setPhase("ready") : OO || "ready" !== this.phase || this.setPhase("armed")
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
      hold(OO, DO) {
        this.suspended || (this.offered ? DO || this.setPhase("idle") : OO && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), mM)) : OO || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(OO) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const DO = this.phase;
        this.phase = OO, this.deps.onPhase(OO, DO)
      }
    }
    const tM = 25 * Math.PI / 180,
      oM = 45 * Math.PI / 180;
    class vM extends FM {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(OO, DO, MO) {
        this.speed = MO;
        const TO = Math.hypot(OO, DO),
          SO = TO > 0 ? Math.acos(Math.min(1, -DO / TO)) : Math.PI;
        this.hold(TO >= .8 && SO <= tM, TO >= .5 && SO <= oM)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var VM = MO(4278);

    function bM(OO) {
      return OO.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const GM = (0, SO.forwardRef)((function(OO, DO) {
      let {
        className: MO
      } = OO;
      const TO = "round" === (0, VM.W)().hudShape;
      return (0, QO.jsx)("svg", {
        className: MO,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, QO.jsx)("rect", {
          ref: DO,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: TO ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var nM = MO(1609);

    function OT(OO, DO) {
      const MO = (0, SO.useRef)(DO);
      MO.current = DO;
      const TO = (0, SO.useRef)(OO);
      TO.current = OO, (0, SO.useEffect)((() => {
        if (!OO) return;
        const DO = OO => {
            MO.current(OO)
          },
          TO = () => {
            "hidden" === document.visibilityState && DO({
              cause: "hidden"
            })
          },
          SO = () => {
            DO({
              cause: "blur"
            })
          };
        let HO = window.innerWidth;
        const IO = () => {
            const OO = window.innerWidth !== HO;
            HO = window.innerWidth, DO({
              cause: "resize",
              widthChanged: OO
            })
          },
          uO = (0, nM.m)((OO => {
            let {
              keepsMovement: MO
            } = OO;
            DO({
              cause: "unlock",
              keepsMovement: MO
            })
          }));
        return document.addEventListener("visibilitychange", TO), window.addEventListener("blur", SO), window.addEventListener("resize", IO), () => {
          uO(), document.removeEventListener("visibilitychange", TO), window.removeEventListener("blur", SO), window.removeEventListener("resize", IO)
        }
      }), [OO]), (0, vO.b)("localPlayerAliveSet", (() => {
        TO.current && MO.current({
          cause: "aliveSet"
        })
      }))
    }

    function DT(OO, DO) {
      const MO = (0, SO.useRef)(null),
        TO = (0, SO.useRef)(DO);
      return TO.current = DO, (0, SO.useEffect)((() => {
        if (!OO) return;
        const {
          create: DO,
          elementRef: SO,
          ringRef: HO,
          classPrefix: IO
        } = TO.current, uO = {
          charging: `${IO}Charging`,
          armed: `${IO}Armed`,
          ready: `${IO}Ready`,
          locked: `${IO}Locked`
        };
        let kO = null;
        const aO = DO({
          onPhase: (OO, DO) => {
            const MO = SO.current;
            if (null !== MO) {
              for (const [DO, TO] of Object.entries(uO)) MO.classList.toggle(TO, DO === OO);
              if ("charging" === OO) kO = bM(HO.current);
              else if ("idle" === OO) {
                var IO;
                null === (IO = kO) || void 0 === IO || IO.cancel(), kO = null
              }
              var aO, QO;
              if ("armed" === OO && "charging" === DO && TO.current.onArmed(), "ready" === OO && BM.f.play("lockReady"), "locked" === OO) BM.f.play("lockLocked"), null === (aO = (QO = TO.current).onLocked) || void 0 === aO || aO.call(QO);
              "locked" === DO && TO.current.onUnlocked()
            }
          }
        });
        return MO.current = aO, () => {
          aO.cancel(), MO.current = null
        }
      }), [OO]), OT(OO, (OO => {
        const DO = MO.current;
        if (null === DO) return;
        const {
          keptBehindMovementPanels: SO,
          resizeEnds: HO
        } = TO.current;
        "unlock" === OO.cause && OO.keepsMovement && SO || "resize" === OO.cause && !(HO && OO.widthChanged) ? DO.suspendArming() : DO.suspend()
      })), MO
    }
    const MT = "data-joystick-tap";

    function TT(OO) {
      var DO, MO;
      const TO = null === (DO = (MO = OO).closest) || void 0 === DO ? void 0 : DO.call(MO, `[${MT}]`);
      return TO instanceof HTMLElement ? TO : null
    }
    class ST {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var OO, DO;
        return null !== (OO = null === (DO = this.tap) || void 0 === DO ? void 0 : DO.id) && void 0 !== OO ? OO : null
      }
      land(OO, DO) {
        null === this.tap && (this.tap = {
          key: OO,
          id: DO.identifier,
          x: DO.clientX,
          y: DO.clientY
        }, (0, AD.g)(OO, !0))
      }
      slidFrom(OO) {
        const DO = this.tap,
          MO = DO ? OO.find((OO => OO.identifier === DO.id)) : void 0;
        return !MO || Math.hypot(MO.clientX - DO.x, MO.clientY - DO.y) <= 12 ? null : (this.end(!1), {
          identifier: DO.id,
          clientX: DO.x,
          clientY: DO.y
        })
      }
      end(OO) {
        const DO = this.tap;
        DO && (this.tap = null, (0, AD.g)(DO.key, !1), OO && DO.key.click())
      }
    }
    var HT = MO(4361);

    function IT(OO, DO, MO) {
      const TO = function(OO, DO, MO) {
        const TO = MO.map((MO => ({
            left: Math.max(0, MO.left),
            top: Math.max(0, MO.top),
            right: Math.min(OO, MO.right),
            bottom: Math.min(DO, MO.bottom)
          }))).filter((OO => OO.right > OO.left && OO.bottom > OO.top)),
          SO = [...new Set([0, DO, ...TO.flatMap((OO => [OO.top, OO.bottom]))])].sort(((OO, DO) => OO - DO)),
          HO = [];
        for (let IO = 0; IO < SO.length - 1; IO++) {
          const DO = SO[IO],
            MO = SO[IO + 1],
            uO = TO.filter((OO => OO.top <= DO && OO.bottom >= MO)).map((OO => [OO.left, OO.right])).sort(((OO, DO) => OO[0] - DO[0]));
          let kO = 0;
          for (const [OO, TO] of uO) OO > kO && HO.push({
            left: kO,
            top: DO,
            right: OO,
            bottom: MO
          }), kO = Math.max(kO, TO);
          kO < OO && HO.push({
            left: kO,
            top: DO,
            right: OO,
            bottom: MO
          })
        }
        return HO
      }(OO, DO, MO);
      if (0 === TO.length) return 'path("M0 0Z")';
      if (1 === TO.length && 0 === TO[0].left && 0 === TO[0].top && TO[0].right === OO && TO[0].bottom === DO) return "";
      const SO = OO => Math.round(10 * OO) / 10;
      return `path("${TO.map((OO=>`M${SO(OO.left)} ${SO(OO.top)}H${SO(OO.right)}V${SO(OO.bottom)}H${SO(OO.left)}Z`)).join("")}")`
    }

    function uT(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const SO = [],
        HO = 2 * MO / TO;
      for (let IO = 0; IO < TO; IO++) {
        const TO = DO - MO + IO * HO,
          uO = TO + HO,
          kO = Math.min(Math.max(DO, TO), uO) - DO,
          aO = Math.sqrt(Math.max(0, MO * MO - kO * kO));
        SO.push({
          left: OO - aO,
          top: TO,
          right: OO + aO,
          bottom: uO
        })
      }
      return SO
    }
    var kT = MO(12792);

    function aT(OO) {
      const DO = OO.getBoundingClientRect(),
        MO = {
          left: DO.left,
          top: DO.top,
          right: DO.right,
          bottom: DO.bottom
        },
        TO = (0, lM.h)(OO);
      if (TO.whole) return [MO];
      const SO = function(OO) {
          const DO = OO.right - OO.left,
            MO = OO.bottom - OO.top,
            TO = Math.min(DO, MO) / 2,
            SO = (OO.left + OO.right) / 2,
            HO = (OO.top + OO.bottom) / 2;
          return DO >= MO ? [{
            left: OO.left + TO,
            top: OO.top,
            right: OO.right - TO,
            bottom: OO.bottom
          }, ...uT(OO.left + TO, HO, TO), ...uT(OO.right - TO, HO, TO)] : [{
            left: OO.left,
            top: OO.top + TO,
            right: OO.right,
            bottom: OO.bottom - TO
          }, ...uT(SO, OO.top + TO, TO), ...uT(SO, OO.bottom - TO, TO)]
        }(MO),
        HO = TO.keyBox;
      if (HO) {
        const OO = (MO.left + MO.right) / 2,
          DO = (MO.top + MO.bottom) / 2;
        SO.push({
          left: OO - HO.width / 2,
          top: DO - HO.height / 2,
          right: OO + HO.width / 2,
          bottom: DO + HO.height / 2
        })
      }
      return SO
    }

    function QT(OO) {
      const DO = OO.getBoundingClientRect();
      return 0 === DO.width && 0 === DO.height || "visible" !== getComputedStyle(OO).visibility ? [] : [(0, kT.p)(DO, 44)]
    }

    function LT(OO, DO) {
      (0, SO.useEffect)((() => {
        const MO = OO.current;
        if (!DO || !MO) return;
        const TO = () => {
          const OO = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            DO = OO.find((OO => OO.classList.contains("TouchInteractHit")));
          DO !== SO && (SO && HO.unobserve(SO), SO = DO, DO && HO.observe(DO));
          const TO = Array.from(document.querySelectorAll(XD.c)),
            IO = [...OO.flatMap((OO => aT(OO))), ...TO.flatMap(QT)],
            uO = function(OO, DO) {
              const MO = DO.map((DO => ({
                left: DO.left - OO.left,
                top: DO.top - OO.top,
                right: DO.right - OO.left,
                bottom: DO.bottom - OO.top
              })));
              return IT(Math.ceil(OO.width), Math.ceil(OO.height), MO)
            }(MO.getBoundingClientRect(), IO);
          MO.style.clipPath !== uO && (MO.style.clipPath = uO)
        };
        let SO;
        const HO = new ResizeObserver((() => {
          TO()
        }));
        TO(), HO.observe(MO);
        const IO = MO.closest(".InGameUi"),
          uO = new MutationObserver(TO);
        IO && uO.observe(IO, {
          attributes: !0,
          attributeFilter: ["class", zM.i]
        });
        const kO = [(0, zO.o)(PD.e, TO), (0, zO.o)(XD.x, TO), (0, zO.o)(XD.f, TO)];
        return () => {
          HO.disconnect(), uO.disconnect();
          for (const OO of kO) OO();
          MO.style.clipPath = ""
        }
      }), [OO, DO])
    }
    var gT = MO(6882);

    function zT(OO) {
      let {
        onMove: DO,
        mode: MO,
        speedCurve: TO,
        autorun: HO = !1,
        keys: IO
      } = OO;
      const uO = (0, SO.useRef)(null),
        kO = (0, SO.useRef)(null),
        aO = (0, SO.useRef)(null),
        LO = (0, SO.useRef)(null),
        gO = (0, SO.useRef)(null),
        PO = (0, SO.useRef)(null),
        xO = (0, SO.useRef)(new ST).current,
        XO = (0, SO.useRef)(null),
        pO = (0, SO.useRef)(null),
        wO = (0, SO.useRef)(null),
        ZO = (0, SO.useRef)(!1),
        KO = (0, SO.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: sO
        } = (0, UO.E)(),
        AO = (0, gT.u)(MO),
        RO = (0, CO.n)(["notchSize"]).notchSize,
        jO = RO.left,
        eO = (0, SO.useRef)(16),
        yO = (0, HT.f)(),
        [iO, YO, WO] = "pinned" === MO ? (0, VM.m)("joystick") : (0, VM.x)(yO.hudElements, "joystick"),
        fO = "pinned" === MO ? null : yO.hudSafe,
        NO = Math.max(gT.n, gT.r * WO);
      LT(kO, "pinned" !== MO);
      const lO = function(OO, DO, MO, TO, HO) {
        const IO = (0, SO.useRef)(null),
          uO = () => {
            clearInterval(IO.current), IO.current = null
          },
          kO = DT(OO, {
            create: OO => new vM(OO),
            elementRef: DO,
            ringRef: MO,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: HO,
            onLocked: () => {
              IO.current = setInterval((() => {
                EO.gameBridge.lookup("dropAhead", null) && (BM.f.play("autorunLedgeStop"), kO.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              uO(), TO()
            }
          });
        return (0, SO.useEffect)((() => uO), []), kO
      }(HO, aO, XO, (() => {
        tO(), FO()
      }), (() => {
        qO(), null === wO.current && lO.current.suspend()
      }));

      function qO() {
        const OO = aO.current.getBoundingClientRect();
        wO.current = rM(pO.current, OO, 80, cM(`.TouchInventoryKey, .TouchSprintKey, ${XD.c}`)), ZO.current = null !== wO.current && JM(KO.current, wO.current)
      }

      function hO() {
        const {
          innerWidth: OO,
          innerHeight: DO
        } = window, MO = (0, XD.P)(fO, OO, DO, (0, XD.W)(RO, OO, DO), eO.current);
        return {
          left: MO[3],
          bottom: MO[2]
        }
      }

      function rO() {
        const {
          innerWidth: OO,
          innerHeight: DO
        } = window, MO = hO(), TO = jO * OO / 100 + MO.left, SO = uO.current.offsetHeight || DO, HO = ((0, KD.k)(OO, DO) ? gT.g : gT.f) + MO.bottom;
        return {
          x: Math.min(OO - NO, Math.max(NO, TO + gT.j + iO * OO)),
          y: Math.min(SO - NO, Math.max(NO, SO - HO + YO * SO))
        }
      }

      function cO(OO) {
        aO.current.style.transform = `translate(${OO.x-NO}px, ${OO.y-NO}px)`
      }

      function JO(OO) {
        const DO = aO.current;
        DO.classList.add("Resting"), DO.classList.remove("AutorunHome"), DO.classList.toggle("Returning", OO), DO.style.display = "fixed_hidden" === MO ? "none" : "block", cO(rO())
      }

      function BO() {
        var OO;
        if (null !== (OO = lO.current) && void 0 !== OO && OO.locked) {
          const OO = aO.current;
          OO.classList.remove("Resting", "Returning"), OO.classList.add("AutorunHome"), OO.style.display = "block", cO(rO())
        } else JO(!1)
      }
      const mO = (0, SO.useRef)({
        rehomeFixed: BO,
        release: oO
      });

      function FO() {
        AO ? JO("fixed_shown" === MO) : "floating" === MO && (aO.current.style.display = "none"), DO({
          x: 0,
          y: 0
        })
      }

      function tO() {
        PO.current = null, gO.current = null, aO.current.classList.remove("Held"), LO.current.style.transform = "translate(-50%, -50%)"
      }

      function oO(OO) {
        tO();
        const MO = lO.current;
        OO && null !== MO && void 0 !== MO && MO.lift() ? DO({
          x: 0,
          y: -MO.lockedSpeed
        }) : (null === MO || void 0 === MO || MO.cancel(), FO())
      }

      function vO(OO) {
        var DO;
        if (null === (DO = lO.current) || void 0 === DO || DO.startTouch(), aO.current.classList.add("Held"), aO.current.classList.remove(qM), "pinned" === MO) {
          const OO = aO.current.getBoundingClientRect();
          gO.current = {
            x: OO.left + OO.width / 2,
            y: OO.top + OO.height / 2
          }
        } else {
          gO.current = {
            x: OO.clientX,
            y: OO.clientY
          }, aO.current.classList.remove("Resting", "Returning", "AutorunHome"), aO.current.style.display = "block";
          const DO = uO.current.getBoundingClientRect();
          cO({
            x: OO.clientX - DO.left,
            y: OO.clientY - DO.top
          }), HO && (KO.current = {
            clientX: OO.clientX,
            clientY: OO.clientY
          }, qO())
        }
      }

      function VO(OO) {
        const MO = xO.slidFrom(Array.from(OO.touches));
        MO && null === PO.current && (PO.current = MO.identifier, vO(MO));
        const SO = Array.from(OO.touches).find((OO => OO.identifier === PO.current));
        if (null === gO.current || null === PO.current || (0, zD.B)(SO)) return;
        const HO = lO.current,
          IO = SO.clientX - gO.current.x,
          uO = SO.clientY - gO.current.y,
          kO = Math.hypot(IO, uO),
          aO = kO > 0 ? Math.min(1, NO / kO) : 0,
          QO = IO * aO,
          zO = uO * aO,
          EO = Math.hypot(QO, zO) / NO,
          XO = TO && EO > 0 ? TO(EO) / EO : 1;
        LO.current.style.transform = `translate(calc(-50% + ${QO}px), calc(-50% + ${zO}px))`;
        const pO = QO / NO,
          CO = zO / NO;
        if (DO({
            x: pO * XO,
            y: CO * XO
          }), null !== HO && null !== wO.current) {
          HO.move(pO, CO, EO * XO), KO.current = {
            clientX: SO.clientX,
            clientY: SO.clientY
          };
          const OO = ZO.current;
          ZO.current = JM(SO, wO.current), ZO.current !== OO && HO.target(ZO.current)
        }
      }
      return mO.current = {
          rehomeFixed: BO,
          release: oO
        }, (0, SO.useLayoutEffect)((() => {
          if (!AO) return;
          const OO = () => {
            eO.current = (0, XD.bb)(document)
          };
          OO(), null === PO.current && mO.current.rehomeFixed();
          const DO = () => {
              OO(), null === PO.current && mO.current.rehomeFixed()
            },
            MO = new ResizeObserver(DO);
          MO.observe(uO.current);
          const TO = (0, zO.o)(XD.f, DO),
            SO = aO.current;
          return () => {
            MO.disconnect(), TO(), SO.classList.remove("Resting", "Returning", "AutorunHome"), null === PO.current && (SO.style.display = "", SO.style.transform = "")
          }
        }), [AO, MO, RO, iO, YO, NO, fO]),
        function(OO, DO, MO) {
          (0, SO.useLayoutEffect)((() => {
            const TO = OO.current;
            if (TO.classList.toggle(qM, "floating" === DO && "" === TO.style.display), "floating" !== DO) return;
            const SO = document.documentElement.style;
            return SO.setProperty(hM, 2 * MO + "px"), () => {
              SO.removeProperty(hM)
            }
          }), [OO, DO, MO])
        }(aO, MO, NO), (0, SO.useEffect)((() => {
          const OO = (OO, DO) => void 0 === DO || null === DO || Array.from(OO.touches).some((OO => OO.identifier === DO)) ? null : {
              lifted: "touchend" === OO.type && Array.from(OO.changedTouches).some((OO => OO.identifier === DO))
            },
            DO = DO => {
              const MO = OO(DO, PO.current);
              MO && mO.current.release(MO.lifted);
              const TO = OO(DO, xO.touchId);
              TO && xO.end(TO.lifted)
            },
            MO = () => {
              null !== PO.current && mO.current.release(!1), xO.end(!1)
            },
            TO = () => {
              "hidden" === document.visibilityState && MO()
            };
          document.addEventListener("touchstart", DO, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", DO, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", DO, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", DO, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", MO), document.addEventListener("visibilitychange", TO);
          const SO = (0, nM.m)((OO => {
            let {
              keepsMovement: DO
            } = OO;
            DO || MO()
          }));
          return () => {
            SO(), document.removeEventListener("touchstart", DO, {
              capture: !0
            }), document.removeEventListener("touchmove", DO, {
              capture: !0
            }), document.removeEventListener("touchend", DO, {
              capture: !0
            }), document.removeEventListener("touchcancel", DO, {
              capture: !0
            }), window.removeEventListener("blur", MO), document.removeEventListener("visibilitychange", TO)
          }
        }), []), (0, SO.useEffect)((() => {
          const OO = uO.current,
            DO = OO => {
              OO.preventDefault()
            };
          return OO.addEventListener("touchstart", DO, {
            passive: !1
          }), () => {
            OO.removeEventListener("touchstart", DO)
          }
        }), []), (0, QO.jsxs)("div", {
          ref: uO,
          className: "JoystickZone",
          style: AO && (iO > 0 || WO > 1 || hO().left > 0) ? {
            width: `max(35vw, calc(${jO+100*iO}vw + ${hO().left+gT.j+NO+24}px))`
          } : void 0,
          onTouchStart: function(OO) {
            const DO = Array.from(OO.changedTouches).filter((OO => {
              var DO;
              return null === (DO = uO.current) || void 0 === DO ? void 0 : DO.contains(OO.target)
            }));
            for (const TO of DO) {
              const OO = TT(TO.target);
              OO && xO.land(OO, TO)
            }
            const MO = DO.find((OO => null === TT(OO.target)));
            MO && null === PO.current && (PO.current = MO.identifier, vO(MO), VO(OO))
          },
          onTouchMove: VO,
          children: [(0, QO.jsx)("div", {
            ref: kO,
            className: "JoystickTouchLayer"
          }), (0, QO.jsxs)("div", {
            ref: aO,
            className: "Joystick",
            style: {
              width: 2 * NO + "px",
              height: 2 * NO + "px",
              transform: "pinned" === MO ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, QO.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * NO + "px",
                height: 2 * NO + "px"
              }
            }), HO && (0, QO.jsxs)(QO.Fragment, {
              children: [(0, QO.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, QO.jsx)("circle", {
                  ref: XO,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, QO.jsxs)("div", {
                ref: pO,
                className: "AutorunTarget",
                children: [(0, QO.jsx)(dO.b, {
                  name: "lock"
                }), sO("settingsMenu:autoRun")]
              })]
            }), (0, QO.jsx)("div", {
              ref: LO,
              className: "JoystickKnob",
              style: {
                width: `${NO}px`,
                height: `${NO}px`
              }
            })]
          }), IO]
        })
    }
    const ET = .35,
      PT = .22;

    function xT(OO) {
      if (OO < .1) return 0;
      if (OO < ET) {
        const DO = (OO - .1) / (ET - .1);
        return .06 + .16 * DO * DO
      }
      return OO < .85 ? PT + .78 * (OO - ET) / .5 : 1
    }
    var XT = MO(42044);
    class pT extends FM {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(OO, DO) {
        this.start = {
          x: OO,
          y: DO
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(OO, DO, MO) {
        const TO = Math.hypot(OO - this.start.x, DO - this.start.y) <= 12;
        this.moved ||= !TO;
        const SO = null !== MO && DO < this.start.y - 12 && JM({
          clientX: OO,
          clientY: DO
        }, MO);
        this.hold(!this.moved, TO || SO)
      }
    }
    var wT = MO(42053);

    function CT(OO, DO) {
      return null === DO ? null : PM(OO.nativeEvent.changedTouches, DO.id)
    }

    function ZT(OO) {
      let {
        lockable: DO
      } = OO;
      const {
        t: MO
      } = (0, UO.E)(), TO = (0, SO.useRef)(!1);
      (0, XT.m)(fM.t.Jump, TO);
      const HO = (0, SO.useRef)(null),
        IO = (0, SO.useRef)(null),
        uO = (0, SO.useRef)(null),
        kO = (0, SO.useRef)(null),
        aO = (0, SO.useRef)(null),
        LO = (0, SO.useRef)(null),
        gO = (0, SO.useRef)(!1),
        zO = (OO, DO) => {
          TO.current = OO, (0, NM.u)(fM.t.Jump, OO, DO)
        },
        EO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          TO.current && (HO.current && (0, AD.g)(HO.current, !1), zO(!1, OO))
        },
        PO = DT(DO, {
          create: OO => new pT(OO),
          elementRef: HO,
          ringRef: IO,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const OO = HO.current.getBoundingClientRect(),
              DO = uO.current.parentElement,
              MO = DO.getBoundingClientRect(),
              TO = {
                left: MO.left + DO.clientLeft,
                top: MO.top + DO.clientTop,
                right: MO.right - DO.clientLeft,
                bottom: MO.bottom - DO.clientTop
              };
            if (aO.current = rM(uO.current, TO, 16, cM(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${XD.c}`)), null === aO.current) return void PO.current.suspend();
            const SO = aO.current;
            LO.current = {
              left: Math.min(OO.left, SO.left),
              top: SO.top,
              right: Math.max(OO.right, SO.right),
              bottom: OO.bottom
            }, gO.current = null !== kO.current && JM({
              clientX: kO.current.x,
              clientY: kO.current.y
            }, SO)
          },
          onUnlocked: () => {
            null === kO.current && EO()
          }
        }),
        xO = OO => {
          var DO;
          kO.current = null, null === (DO = PO.current) || void 0 === DO || DO.cancel(), EO(OO)
        },
        XO = (0, wT.d)((() => {
          xO()
        })),
        pO = OO => {
          const DO = kO.current;
          var MO;
          return null === DO ? null !== (MO = PO.current) && void 0 !== MO && MO.locked ? null : "lifted" : CT(OO, DO) ? "lifted" : xM(OO.nativeEvent.touches, DO.id) ? null : "dropped"
        };
      return (0, QO.jsxs)(XT.b, {
        ref: HO,
        slot: XT.c.Jump,
        className: "JumpKey",
        onTouchStart: OO => {
          XO.onTouchStart(OO), (0, AD.g)(OO.currentTarget, !0), null === kO.current || xM(OO.nativeEvent.touches, kO.current.id) || xO();
          const DO = OO.changedTouches[0];
          var MO;
          null === kO.current && DO && (kO.current = {
            id: DO.identifier,
            x: DO.clientX,
            y: DO.clientY
          }, null === (MO = PO.current) || void 0 === MO || MO.press(DO.clientX, DO.clientY));
          TO.current || zO(!0, OO.nativeEvent)
        },
        onTouchMove: OO => {
          const DO = kO.current,
            MO = CT(OO, DO);
          if (!MO) return;
          const TO = PO.current;
          if (null === TO || void 0 === TO || TO.move(MO.clientX, MO.clientY, LO.current), null !== TO && void 0 !== TO && TO.offered) {
            const OO = JM(MO, aO.current);
            OO !== gO.current && (gO.current = OO, TO.target(OO))
          }
          DO.x = MO.clientX, DO.y = MO.clientY
        },
        onTouchEnd: OO => {
          var DO;
          XO.onTouchEnd(OO);
          const MO = pO(OO);
          null !== MO && ("dropped" !== MO ? (kO.current = null, null !== (DO = PO.current) && void 0 !== DO && DO.lift() ? (0, AD.g)(OO.currentTarget, !1) : EO(OO.nativeEvent)) : xO(OO.nativeEvent))
        },
        onTouchCancel: OO => {
          XO.onTouchCancel(OO), null !== pO(OO) && xO(OO.nativeEvent)
        },
        children: [(0, QO.jsx)(dO.b, {
          name: "arrow-up-from-line"
        }), DO && (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, QO.jsx)(dO.b, {
              name: "lock"
            })
          }), (0, QO.jsx)(GM, {
            ref: IO,
            className: "JumpLockRing"
          }), (0, QO.jsxs)("div", {
            ref: uO,
            className: "JumpLockTarget",
            children: [(0, QO.jsx)(dO.b, {
              name: "lock"
            }), MO("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var KT = MO(2226);

    function UT(OO) {
      let {
        hidden: DO
      } = OO;
      const {
        t: MO
      } = (0, UO.E)(), TO = (0, ZO.i)("useInventory"), HO = (0, SO.useRef)(null), IO = (0, SO.useRef)(null), uO = (0, SO.useRef)(null), kO = () => {
        var OO;
        const DO = uO.current;
        null !== DO && (uO.current = null, clearTimeout(DO.timer), DO.ring.cancel(), DO.stopWatching(), null === (OO = HO.current) || void 0 === OO || OO.classList.remove("DropKeyCharging"))
      }, aO = () => {
        kO(), HO.current && (0, AD.g)(HO.current, !1)
      }, LO = OO => {
        null !== uO.current && uO.current.pointerId !== OO.pointerId || aO()
      };
      (0, vO.b)("hotbarSlotRequested", kO), (0, vO.b)("hotbarScrolled", kO);
      const gO = !1 !== TO;
      OT(gO, aO), (0, SO.useEffect)((() => {
        !DO && gO || aO()
      }), [DO, gO]), (0, SO.useEffect)((() => kO), []);
      const zO = (0, wT.d)(aO, {
        pressesOnPointerDown: !0
      });
      return gO ? (0, QO.jsxs)(XT.b, {
        ref: HO,
        slot: XT.c.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": MO("touchKeys:drop"),
        ...zO,
        onPointerDown: OO => {
          (0, AD.g)(OO.currentTarget, !0), "touch" !== OO.pointerType && (0, KT.d)(OO.currentTarget, OO.pointerId), kO();
          const DO = OO.nativeEvent;
          if (!(0, NM.h)(fM.t.Drop, DO)) return;
          OO.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: MO
          } = DO, TO = OO => {
            OO.pointerId !== MO && aO()
          };
          window.addEventListener("pointerdown", TO, {
            capture: !0
          });
          let SO = () => {};
          if (null === EO.gameBridge.untilState("hotbar")) {
            const OO = EO.gameBridge.latest("hotbar").selectedSlot;
            SO = EO.gameBridge.subscribe("hotbar", (DO => {
              DO.selectedSlot !== OO && aO()
            }))
          }
          const {
            isTrusted: HO
          } = DO;
          uO.current = {
            pointerId: MO,
            ring: bM(IO.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", TO, {
                capture: !0
              }), SO()
            },
            timer: setTimeout((() => {
              kO(), (0, NM.h)(fM.t.DropStack, {
                isTrusted: HO,
                timeStamp: performance.now()
              }) && BM.f.play("lockLocked")
            }), mM)
          }
        },
        onPointerUp: LO,
        onPointerCancel: LO,
        onPointerMove: OO => {
          null !== uO.current && (uO.current.pointerId !== OO.pointerId || JM(OO, OO.currentTarget.getBoundingClientRect()) || aO())
        },
        children: [(0, QO.jsx)(dO.b, {
          name: "hand-holding-box"
        }), (0, QO.jsx)(GM, {
          ref: IO,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var sT = MO(12768);

    function AT(OO) {
      let {
        atHome: DO
      } = OO;
      const {
        t: MO
      } = (0, UO.E)(), TO = (0, sT.g)((0, ZO.i)("runningSpeed"), (0, ZO.i)("walkingSpeed")), HO = (0, VM.p)((0, HT.f)().hudElements, "sprint"), uO = (0, kO.g)(sT.b, (0, sT.d)()), aO = (0, YD.d)();
      return (0, SO.useEffect)((() => {
        TO && !HO || (0, sT.e)(!0)
      }), [TO, HO]), (0, SO.useEffect)((() => () => {
        (0, sT.e)(!0)
      }), []), !TO || aO ? null : (0, QO.jsx)("div", {
        className: IO()("TouchSprintHit", {
          AtHome: DO
        }),
        role: "switch",
        "aria-checked": uO,
        "aria-label": MO("touchKeys:sprint"),
        [MT]: "",
        onClick: () => {
          (0, sT.e)(!(0, sT.d)())
        },
        children: (0, QO.jsx)("div", {
          className: IO()("TouchKey TouchSprintKey", {
            Lit: uO
          }),
          children: (0, QO.jsx)(dO.b, {
            name: uO ? "person-running" : "person-walking"
          })
        })
      })
    }
    const RT = new WeakMap;
    class jT {
      constructor(OO) {
        this.zones = OO, this.followed = new Map, this.onStart = OO => {
          if (this.releaseMissing(OO.touches), OO.target instanceof HTMLCanvasElement)
            for (let MO = 0; MO < OO.changedTouches.length; MO++) {
              var DO;
              const {
                identifier: TO,
                clientX: SO,
                clientY: HO
              } = OO.changedTouches[MO];
              this.release(TO);
              const IO = this.zones.hitZone(SO, HO);
              if (!IO) continue;
              const {
                key: uO
              } = IO;
              null === (DO = RT.get(uO)) || void 0 === DO || DO.cancel();
              const kO = {
                hit: IO.element,
                key: uO,
                x: IO.x,
                y: IO.y,
                reach: .6 * IO.radius
              };
              this.followed.set(TO, kO), (0, AD.g)(IO.element, !0), eT(kO, SO, HO)
            }
        }, this.onMove = OO => {
          this.releaseMissing(OO.touches);
          for (let DO = 0; DO < OO.changedTouches.length; DO++) {
            const {
              identifier: MO,
              clientX: TO,
              clientY: SO
            } = OO.changedTouches[DO], HO = this.followed.get(MO);
            HO && eT(HO, TO, SO)
          }
        }, this.onEnd = OO => {
          for (let DO = 0; DO < OO.changedTouches.length; DO++) this.release(OO.changedTouches[DO].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const OO = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, OO), document.addEventListener("touchmove", this.onMove, OO), document.addEventListener("touchend", this.onEnd, OO), document.addEventListener("touchcancel", this.onEnd, OO), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(OO) {
        for (const DO of [...this.followed.keys()]) xM(OO, DO) || this.release(DO)
      }
      releaseAll() {
        for (const OO of [...this.followed.keys()]) this.release(OO)
      }
      release(OO) {
        const DO = this.followed.get(OO);
        if (!DO) return;
        this.followed.delete(OO);
        for (const SO of this.followed.values())
          if (SO.key === DO.key) return;
        (0, AD.g)(DO.hit, !1);
        const {
          key: MO
        } = DO, TO = MO.style.translate;
        MO.style.translate = "", TO && RT.set(MO, MO.animate({
          translate: [TO, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function eT(OO, DO, MO) {
      let {
        key: TO,
        x: SO,
        y: HO,
        reach: IO
      } = OO;
      const uO = DO - SO,
        kO = MO - HO,
        aO = Math.min(1, IO / (Math.hypot(uO, kO) || 1));
      TO.style.translate = `${uO*aO}px ${kO*aO}px`
    }
    var yT = MO(1960),
      iT = MO(1804);
    const YT = "threeFingerHintShown",
      WT = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let fT = 0,
      NT = !1;

    function lT() {
      const OO = new Set;
      let DO = -1 / 0,
        MO = -1 / 0,
        TO = null,
        SO = 0;
      const HO = () => {
          OO.clear()
        },
        IO = HO => {
          if (HO.touches.length > 0) return;
          for (let DO = 0; DO < HO.changedTouches.length; DO++) OO.add(HO.changedTouches[DO].identifier);
          const IO = OO.size;
          if (IO < 3 || !(0, nM.t)()) return;
          if (SO = IO, null !== TO) return;
          const uO = performance.now(),
            kO = DO >= uO - 200;
          TO = setTimeout((() => {
            if (TO = null, !(0, nM.t)()) return;
            const OO = MO >= uO - 200 || document.hidden;
            ! function(OO, DO) {
              var MO;
              const TO = (0, HM.getOperatingSystem)();
              fT < 5 && (fT++, (0, yT.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === DO ? `${TO}:${OO}` : `${TO}:${OO}:${DO}`
              })), null === DO && (NT || !0 === KO.g.getItem(YT) || (NT = !0, KO.g.setItem(YT, !0), iT.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (MO = WT[TO]) && void 0 !== MO ? MO : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(SO, OO ? "hide" : kO ? "blur" : null)
          }), 500)
        },
        uO = () => {
          MO = performance.now()
        },
        kO = () => {
          DO = performance.now()
        },
        aO = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", HO, aO), document.addEventListener("touchcancel", IO, aO), document.addEventListener("visibilitychange", uO), window.addEventListener("blur", kO), window.addEventListener("resize", uO), window.addEventListener("orientationchange", uO), () => {
        document.removeEventListener("touchstart", HO, aO), document.removeEventListener("touchcancel", IO, aO), document.removeEventListener("visibilitychange", uO), window.removeEventListener("blur", kO), window.removeEventListener("resize", uO), window.removeEventListener("orientationchange", uO), null !== TO && clearTimeout(TO)
      }
    }
    const dT = () => {
      const OO = (0, iD.k)(),
        DO = (0, GO.w)(),
        MO = (0, mO.g)();
      return OO || DO || MO
    };

    function qT(OO) {
      (0, lM.m)(OO.x, OO.y), 0 === OO.x && 0 === OO.y || zO.k.kL("stickMoved")
    }
    const hT = (0, SO.memo)((function() {
        const OO = dT(),
          DO = (0, YD.d)(),
          {
            joystickMode: MO,
            touchSpeedCurve: TO,
            autorun: HO
          } = (0, CO.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, SO.useEffect)((() => ((0, dM.k)(fM.w.TouchControls, fM.w.TouchControls), () => {
          (0, dM.k)(fM.w.TouchControls, 0), (0, lM.m)(0, 0)
        })), []), (0, SO.useEffect)(lT, []), (0, QO.jsx)("div", {
          className: IO()("TouchMovementWrapper", {
            Hidden: OO,
            UnderInventory: DO
          }),
          "data-camera-keeper": "",
          children: (0, QO.jsx)(zT, {
            onMove: qT,
            mode: MO,
            speedCurve: TO ? xT : void 0,
            autorun: HO,
            keys: (0, QO.jsx)(AT, {
              atHome: !(0, gT.u)(MO)
            })
          })
        })
      })),
      rT = (0, SO.memo)((function() {
        const OO = dT(),
          DO = (0, YD.d)(),
          MO = OO || DO,
          {
            clientEscMenuOptions: TO
          } = (0, CO.n)(["clientEscMenuOptions"]),
          HO = TO.touchActionButtons;
        (0, SO.useEffect)((() => new jT(lM.i).start()), []), (0, SO.useEffect)((() => {
          zO.k.kL(PD.e)
        }), [MO]);
        const uO = (0, SO.useRef)(null),
          kO = (0, ZD.i)(HO, uO);
        return (0, QO.jsxs)("div", {
          ref: uO,
          className: IO()("TouchComponentsButtons", {
            Hidden: MO
          }),
          "data-camera-keeper": "",
          children: [(0, QO.jsx)(ZT, {
            lockable: TO.jumpLock && !MO
          }), (0, QO.jsx)(nT, {
            hidden: MO,
            actionButtons: HO,
            contextSlots: kO
          }), (0, QO.jsx)(cT, {}), (0, QO.jsx)(JT, {}), (0, QO.jsx)(UT, {
            hidden: MO
          })]
        })
      }));

    function cT() {
      const OO = (0, ZO.i)("canCrouch"),
        DO = (0, vO.i)("crouching"),
        {
          keyRef: MO,
          handlers: TO
        } = (0, XT.i)(fM.t.Crouch, !1 !== OO);
      return !1 === OO ? null : (0, QO.jsx)(XT.b, {
        ref: MO,
        slot: XT.c.Crouch,
        className: "CrouchKey",
        lit: DO,
        ...TO,
        children: (0, QO.jsx)(dO.b, {
          name: "arrow-down-to-line"
        })
      })
    }

    function JT() {
      const {
        t: OO
      } = (0, UO.E)(), DO = (0, ZO.i)("canUseZoomKey"), {
        keyRef: MO,
        handlers: TO
      } = (0, XT.i)(fM.t.Zoom, !1 !== DO);
      return !1 === DO ? null : (0, QO.jsx)(XT.b, {
        ref: MO,
        slot: XT.c.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": OO("touchKeys:zoom"),
        ...TO,
        children: (0, QO.jsx)(dO.b, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const BT = [{
        icon: "arrows-rotate"
      }],
      mT = [{
        icon: "Arrow"
      }],
      FT = [{
        icon: "crosshairs"
      }],
      tT = [{
        icon: "swords"
      }],
      oT = [{
        icon: "hand-back-point-up"
      }],
      vT = [{
        icon: "Firecracker"
      }];

    function VT(OO, DO, MO, TO) {
      return {
        id: JSON.stringify(DO),
        render: SO => (0, QO.jsx)(OS, {
          code: OO,
          slot: SO,
          icon: DO,
          label: TO,
          hidden: MO
        })
      }
    }

    function bT(OO, DO) {
      return {
        id: "fly",
        render: MO => (0, QO.jsx)(GT, {
          slot: MO,
          flying: OO,
          label: DO
        })
      }
    }

    function GT(OO) {
      let {
        slot: DO,
        flying: MO,
        label: TO
      } = OO;
      return (0, QO.jsx)(XT.b, {
        slot: DO,
        className: "FlyKey",
        lit: MO,
        label: TO,
        ...(0, XT.f)(((OO, DO) => {
          (0, NM.u)(fM.t.Fly, OO, DO)
        })),
        children: (0, QO.jsx)(dO.b, {
          name: "feather-pointed"
        })
      })
    }

    function nT(OO) {
      var DO, MO, TO, SO, HO, IO;
      let {
        hidden: uO,
        actionButtons: kO,
        contextSlots: aO
      } = OO;
      const {
        t: LO
      } = (0, UO.E)(), {
        gun: gO,
        aimable: zO,
        chargeName: EO,
        dashName: PO
      } = (0, vO.i)("heldItemAim"), xO = (0, vO.i)("gliderBoostFuel"), {
        canFly: XO,
        flying: pO
      } = (0, vO.i)("flight"), wO = (0, ZO.i)("touchscreenActionButton"), CO = (0, VM.p)((0, HT.f)().hudElements, "extra"), KO = gO ? BT : wO, sO = zO ? {
        icon: mT,
        label: LO("touchKeys:aim")
      } : null, AO = null !== EO ? {
        icon: [{
          icon: EO
        }]
      } : null, RO = null !== PO ? {
        icon: [{
          icon: PO
        }],
        label: LO("touchKeys:dash"),
        zone: lM.c.Use
      } : null, jO = gO && sO ? {
        icon: tT,
        label: LO("touchKeys:fire")
      } : null, eO = null !== (DO = null !== (MO = null !== jO && void 0 !== jO ? jO : sO) && void 0 !== MO ? MO : AO) && void 0 !== DO ? DO : RO, yO = null !== (TO = null === (SO = null !== (HO = null !== AO && void 0 !== AO ? AO : sO) && void 0 !== HO ? HO : RO) || void 0 === SO ? void 0 : SO.icon) && void 0 !== TO ? TO : oT, iO = [!kO && eO ? VT(null !== (IO = eO.zone) && void 0 !== IO ? IO : lM.c.Action2, eO.icon, uO, eO.label) : null, gO ? VT(lM.c.Action3, FT, uO, LO("touchKeys:scope")) : null, XO ? bT(pO, LO("touchKeys:fly")) : null];
      return (0, QO.jsxs)(QO.Fragment, {
        children: [KO && (0, QO.jsx)(OS, {
          code: lM.c.Action1,
          slot: XT.c.Game,
          icon: KO,
          label: gO ? LO("touchKeys:reload") : void 0,
          hidden: uO
        }, JSON.stringify(KO)), kO && (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)(OS, {
            code: lM.c.Attack,
            slot: XT.c.Attack,
            icon: tT,
            name: LO("touchKeys:attack"),
            hidden: uO
          }), (!gO || CO) && (0, QO.jsx)(OS, {
            code: lM.c.Use,
            slot: XT.c.Use,
            icon: yO,
            name: LO("touchKeys:use"),
            hidden: uO
          })]
        }), (0, XT.d)(iO, aO), xO > 0 && (0, QO.jsx)(OS, {
          code: lM.c.Boost,
          slot: XT.c.Context,
          className: "BoostKey",
          icon: vT,
          label: LO("touchKeys:boost", {
            fuel: xO > 99 ? "99+" : xO
          }),
          hidden: uO
        })]
      })
    }

    function OS(OO) {
      let {
        code: DO,
        slot: MO,
        icon: TO,
        label: SO,
        name: HO,
        hidden: uO,
        className: kO
      } = OO;
      const LO = (0, XT.n)(DO, uO);
      return (0, QO.jsx)(XT.b, {
        ref: LO,
        slot: MO,
        className: IO()("TouchActionKey", kO),
        canvasZone: !0,
        label: SO,
        role: void 0 !== HO ? "img" : void 0,
        "aria-label": HO,
        children: (0, QO.jsx)(aO.d, {
          text: TO
        })
      })
    }
    var DS = MO(3944),
      MS = MO(1086),
      TS = MO(41858),
      SS = MO(1421),
      HS = MO.n(SS);

    function IS(OO) {
      return "string" === typeof OO ? OO : "str" in OO && "string" === typeof OO.str ? OO.str : null
    }

    function uS(OO) {
      let DO = null,
        MO = !1;
      for (let HO = 0; HO < OO.length; HO++) {
        const IO = IS(OO[HO]);
        if (null === IO) continue;
        const uO = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(IO);
        if (null !== DO || null === uO && /\d/.test(IO)) return null;
        if (null !== uO && (MO || uO[1].includes("+"))) {
          var TO, SO;
          const OO = null !== (TO = null === (SO = uO[3]) || void 0 === SO ? void 0 : SO.length) && void 0 !== TO ? TO : 0;
          DO = {
            part: HO,
            before: uO[1],
            amount: Number(0 === OO ? uO[2] : `${uO[2]}.${uO[3]}`),
            decimals: OO
          }
        }
        MO ||= IO.includes("+")
      }
      return DO
    }

    function kS(OO) {
      return "string" === typeof OO ? "" : {
        ...OO,
        str: ""
      }
    }

    function aS(OO, DO) {
      const MO = uS(OO),
        TO = uS(DO);
      if (null === MO || null === TO || OO.length !== DO.length || MO.part !== TO.part || MO.before !== TO.before) return null;
      if (!OO.every(((OO, TO) => TO === MO.part ? HS()(kS(OO), kS(DO[TO])) : HS()(OO, DO[TO])))) return null;
      const SO = Math.max(MO.decimals, TO.decimals);
      if (SO > 20) return null;
      const HO = (MO.amount + TO.amount).toFixed(SO);
      if (Number(HO) > Number.MAX_SAFE_INTEGER) return null;
      const IO = `${MO.before}${0===SO?HO:HO.replace(/\.?0+$/,"")} XP`;
      return OO.map(((OO, DO) => DO !== MO.part ? OO : "string" === typeof OO ? IO : {
        ...OO,
        str: IO
      }))
    }

    function QS(OO) {
      return null !== uS(OO)
    }
    const LS = (0, SO.memo)((function() {
      (0, jO.b)();
      const OO = (0, SO.useRef)([]),
        DO = (0, rO.e)(),
        MO = (0, SO.useRef)(0),
        TO = (0, SO.useRef)(0),
        HO = (0, SO.useRef)([]),
        IO = (0, SO.useRef)(null);

      function uO(DO) {
        OO.current = OO.current.filter((OO => OO.id !== DO))
      }

      function LO(MO, TO, SO, HO, IO) {
        if (IO && QS(MO)) {
          const DO = OO.current.filter((OO => OO.isMessage && QS(OO.content)));
          DO.length >= 6 && (clearTimeout(DO[0].removeTimeout), uO(DO[0].id))
        }
        const kO = (0, MS.d)(),
          aO = setTimeout((() => {
            uO(kO), DO()
          }), HO);
        EO.gameBridge.send("recordFlyingMiddleText", {
          content: MO,
          GD: TO,
          angle: SO,
          nD: HO
        }), OO.current.push({
          id: kO,
          content: MO,
          GD: TO,
          nD: HO,
          removeTimeout: aO,
          angle: SO,
          isMessage: IO
        }), DO()
      }
      return (0, vO.b)("shotDamageToShow", (OO => {
        let {
          damage: DO,
          wasCrit: MO,
          distance: TO
        } = OO;
        const SO = -Math.PI / 4 + Math.random() * Math.PI / 2;
        LO(MO ? [{
          str: DO.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [DO.toString()], TO, SO, 1e3, !1)
      })), (0, kO.f)("flyingMiddleMessage", (OO => {
        let {
          content: DO,
          GD: SO,
          nD: uO
        } = OO, kO = !1;
        for (let MO = HO.current.length - 1; MO >= 0 && !kO; MO--) {
          const OO = HO.current[MO],
            TO = OO.GD === SO && OO.nD === uO ? aS(OO.content, DO) : null;
          null !== TO && (OO.content = TO, kO = !0)
        }
        kO || HO.current.push({
          content: DO,
          GD: SO,
          nD: uO
        });
        const aO = () => {
          const {
            content: OO,
            GD: DO,
            nD: SO
          } = HO.current.shift(), IO = function(OO) {
            const DO = -Math.PI / 4,
              MO = Math.PI / 4,
              TO = MO - DO,
              SO = (1 + Math.sqrt(5)) / 2,
              HO = 2 * Math.PI / (SO * SO);
            let IO = OO + HO;
            for (; IO > MO;) IO -= TO;
            for (; IO < DO;) IO += TO;
            const uO = Math.PI / 6;
            if (Math.abs(IO - OO) < uO) {
              IO = OO + (Math.sign(IO - OO) || 1) * uO, IO > MO && (IO = OO - uO), IO < DO && (IO = OO + uO)
            }
            return IO
          }(TO.current);
          TO.current = IO, MO.current = Date.now(), LO(OO, DO, IO, SO, !0)
        };
        if (!IO.current) {
          const OO = () => {
            HO.current.length > 0 && aO(), 0 === HO.current.length && (clearInterval(IO.current), IO.current = null)
          };
          IO.current = setInterval(OO, 200), MO.current + 200 < Date.now() && OO()
        }
        for (; HO.current.length > 4;) aO()
      })), (0, kO.f)("forceFlyingMiddleMessage", (OO => {
        let {
          content: DO,
          GD: MO,
          angle: TO,
          nD: SO
        } = OO;
        LO(DO, MO, TO, SO, !0)
      })), (0, SO.useEffect)((() => () => {
        clearInterval(IO.current), IO.current = null;
        for (const DO of OO.current) clearTimeout(DO.removeTimeout)
      }), []), (0, TS.e)(OO.current.some((OO => OO.isMessage))), (0, QO.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: OO.current.map((OO => {
          const {
            id: DO,
            content: MO,
            GD: TO,
            nD: SO,
            angle: HO
          } = OO;
          return OO.pos || (OO.pos = function(OO, DO) {
            const MO = 50 / (OO ** .7 * .35);
            return {
              x: MO * Math.sin(DO),
              y: -MO * Math.cos(DO)
            }
          }(TO, HO)), (0, QO.jsx)(gS, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: SO,
            enterActiveStyle: {
              transform: `translate(${OO.pos.x}vw, ${OO.pos.y}vh)`,
              transition: `transform ${SO}ms ease-out`
            },
            children: (0, QO.jsx)("div", {
              children: (0, QO.jsx)(aO.d, {
                text: MO
              })
            })
          }, DO)
        }))
      })
    }));

    function gS(OO) {
      let {
        children: DO,
        className: MO,
        classNames: TO,
        timeout: HO,
        enterActiveStyle: IO
      } = OO;
      const [uO, kO] = (0, SO.useState)(!1), [aO, LO] = (0, SO.useState)(!1), gO = (0, SO.useRef)(null);
      return (0, SO.useEffect)((() => {
        kO(!0)
      }), []), (0, QO.jsx)(DS.b, {
        className: MO,
        classNames: TO || MO,
        in: uO,
        timeout: HO,
        nodeRef: gO,
        onEntering: () => {
          LO(!0)
        },
        children: (0, SO.cloneElement)(DO, {
          ref: gO,
          style: aO && IO || void 0
        })
      })
    }
    var zS = MO(42057);

    function ES() {
      var OO, DO;
      const MO = (0, vO.i)("health"),
        TO = null !== (OO = null === (DO = (0, ZO.i)("_spectatorHud")) || void 0 === DO ? void 0 : DO.watchingId) && void 0 !== OO ? OO : null;
      return (0, QO.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, QO.jsx)(zS.e, {
          placement: "statBars"
        }), (0, QO.jsx)(PS, {
          actualValue: MO.shield,
          maxValue: MO.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, QO.jsx)(PS, {
          actualValue: MO.health,
          maxValue: MO.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (SO = MO.health, HO = MO.maxHealth, null !== SO && null !== HO && HO > 0 && SO > 0 && Math.ceil(SO) < .2 * HO && (0, QO.jsx)(xS, {
            health: MO.health
          }, null !== TO && void 0 !== TO ? TO : ""))
        })]
      });
      var SO, HO
    }

    function PS(OO) {
      let {
        actualValue: DO,
        maxValue: MO,
        hideAtValue: TO,
        icon: SO,
        className: HO,
        outline: IO
      } = OO;
      return (0, jO.d)(), null === DO || null === MO || DO === TO || MO === TO ? null : (0, QO.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, QO.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, QO.jsx)("div", {
            className: `BottomScreenStatBar ${HO}`,
            style: {
              transform: `scaleX(${Math.max(DO/MO,0)})`,
              transformOrigin: "left center"
            }
          }), (0, QO.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, QO.jsx)(dO.b, {
              name: SO
            }), ` ${Math.ceil(DO)}/${MO}`]
          })]
        }), IO]
      })
    }

    function xS(OO) {
      let {
        health: DO
      } = OO;
      const [MO, TO] = (0, SO.useState)({
        health: DO,
        hits: 0
      });
      return DO !== MO.health && TO({
        health: DO,
        hits: DO < MO.health ? MO.hits + 1 : MO.hits
      }), (0, QO.jsx)("div", {
        className: "LowHealthOutline"
      }, MO.hits)
    }
    var XS = MO(38945),
      pS = MO(6974),
      wS = MO(107),
      CS = MO(1564),
      ZS = MO(5585),
      KS = MO(1940),
      US = MO(1770),
      sS = MO(6345),
      AS = MO(3392),
      RS = MO(2627),
      jS = MO(2969),
      eS = MO(111),
      yS = MO(6472),
      iS = MO(761);

    function YS(OO, DO) {
      let {
        shownName: MO,
        lifeformType: TO
      } = OO;
      return null !== MO ? MO : null !== TO ? DO(`lifeform:${(0,FO.Qd)(TO)}`) : null
    }
    var WS = MO(5237),
      fS = MO(5257),
      NS = MO(6596),
      lS = MO(5064),
      dS = MO(5086),
      qS = MO(39132),
      hS = MO(5034);

    function rS(OO) {
      let {
        config: DO,
        track: MO,
        xp: TO,
        tileState: SO
      } = OO;
      const {
        t: HO
      } = (0, UO.E)(), uO = (0, pO.d)().userContext.getOwnedCosmeticPacks(), kO = (0, lS.i)(DO, TO), aO = (0, lS.m)(DO, TO), LO = kO < DO.tierCount ? kO + 1 : null, gO = Math.min(4, DO.tierCount), zO = Math.max(1, Math.min(kO - 1, DO.tierCount - gO + 1)), EO = null !== LO ? LO - zO : kO - zO, PO = null !== LO && LO > zO ? LO - zO : EO + 1, xO = aO.xpForNextTier - aO.xpIntoTier, XO = aO.xpForNextTier > 0 ? aO.xpIntoTier / aO.xpForNextTier : 1, wO = {
        "--road-cols": gO,
        "--road-fill": EO,
        "--road-chip": PO
      }, CO = [];
      for (let IO = 0; IO < gO; IO++) CO.push(zO + IO);
      return (0, QO.jsxs)("div", {
        className: "SeasonPassRoad",
        style: wO,
        children: [(0, QO.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, QO.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, QO.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), CO.map((OO => (0, QO.jsxs)("div", {
            className: IO()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: OO === LO,
              SeasonPassRoadColumnAhead: null !== LO && OO > LO
            }),
            children: [(0, QO.jsx)(dS.e, {
              reward: (0, lS.d)(DO, {
                tier: OO,
                track: MO
              }),
              tileState: SO(OO),
              track: MO,
              size: "small",
              ownedSuperGems: (0, hS.i)(DO, {
                tier: OO,
                track: MO
              }, uO)
            }), (0, QO.jsx)(qS.d, {
              tier: OO,
              state: OO === LO ? "earning" : OO <= kO ? "reached" : "locked",
              progress: XO,
              size: "small"
            })]
          }, OO))), null !== LO && (0, QO.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: HO("seasonPass:xpToGo", {
              xp: xO
            })
          })]
        }), zO + gO - 1 < DO.tierCount && (0, QO.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", DO.tierCount]
        })]
      })
    }
    var cS = MO(5044);
    const JS = (0, SO.memo)((function() {
      const {
        t: OO
      } = (0, UO.E)(), DO = (0, NS.c)(), MO = (0, fS.g)("listen");
      if (null === DO || DO.seasonPassRoomXp <= 0) return null;
      const TO = "loaded" === MO.status ? MO.view : null,
        SO = TO ? TO.config : (0, cS.e)(),
        HO = fS.c.getProvisionalXp(DO),
        IO = DO.seasonPassLifeXp > 0 ? OO("seasonPass:xpThisLife", {
          xp: DO.seasonPassLifeXp
        }) : OO("seasonPass:xpSinceJoined", {
          xp: DO.seasonPassRoomXp
        }),
        uO = TO ? (0, WS.j)(TO) : null;
      return (0, QO.jsxs)(CS.b, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, QO.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [IO, uO && (0, QO.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, QO.jsx)(dO.b, {
              name: "angles-up"
            }), " ", OO("seasonPass:xpBoostMultiplier", {
              multiplier: uO.multiplier
            })]
          })]
        }), SO && null !== HO && (0, QO.jsx)(BS, {
          config: SO,
          view: TO,
          xp: HO
        })]
      })
    }));

    function BS(OO) {
      var DO;
      let {
        config: MO,
        view: TO,
        xp: SO
      } = OO;
      const HO = null !== TO && void 0 !== TO && TO.state.hasHyperRank ? "hyper" : "free",
        IO = TO ? {
          ...TO.state,
          xp: Math.max(SO, TO.state.xp)
        } : null;
      return (0, QO.jsx)(rS, {
        config: MO,
        track: HO,
        xp: null !== (DO = null === IO || void 0 === IO ? void 0 : IO.xp) && void 0 !== DO ? DO : SO,
        tileState: OO => IO ? (0, WS.n)(MO, IO, {
          tier: OO,
          track: HO
        }) : "locked"
      })
    }
    var mS = MO(6362),
      FS = MO(6366),
      tS = MO(5863),
      oS = MO(6629);

    function vS() {
      const {
        isUiHiddenByPostMatch: OO
      } = (0, CO.n)(["isUiHiddenByPostMatch"]), DO = !0 === (0, oS.n)();
      return OO && DO && (0, tS.i)()
    }
    const VS = "postMatchPlayInLobby";

    function bS() {
      zO.k.kL(VS, null)
    }
    var GS = MO(42066);
    const nS = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      OH = (0, SO.memo)((function() {
        var OO, DO;
        const MO = (0, jO.b)(),
          TO = (0, PO.useNavigatePreserveSearch)(),
          {
            t: HO
          } = (0, UO.E)(),
          {
            loadingOverlayVisible: uO
          } = (0, CO.n)(["loadingOverlayVisible"]),
          aO = (0, GO.u)(),
          [LO, gO] = (0, SO.useState)(!1),
          [zO, xO] = (0, SO.useState)(!0),
          [XO, pO] = (0, SO.useState)(null),
          wO = (0, rO.e)();
        (0, kO.f)(eD.b, wO);
        const KO = (0, eD.z)(),
          sO = (0, eD.r)(),
          AO = (0, GS.e)(),
          RO = (0, ZO.i)("respawnButtonText"),
          eO = (0, ZO.i)("usePlayAgainButton"),
          yO = (0, ZO.i)("useRespawnButton"),
          {
            gameNameWithVariation: iO
          } = (0, vO.i)("connectedGame"),
          YO = (0, SO.useRef)(RS.c.get("secsToRespawn")),
          WO = (0, SO.useRef)(EO.gameBridge.latest("localPlayerAlive")),
          fO = (0, SO.useRef)(RS.c.get("secsToRespawn")),
          NO = (0, SO.useRef)(RS.c.get("autoRespawn")),
          lO = (0, SO.useRef)(null);
        (0, SO.useEffect)((() => () => {
          clearInterval(lO.current)
        }), []);
        const qO = (0, SO.useRef)(0),
          hO = (0, SO.useRef)(0),
          [cO, JO] = (0, SO.useState)(!1),
          [BO, mO] = (0, SO.useState)(!1),
          FO = (0, SO.useRef)(!1),
          tO = (0, SO.useRef)(null),
          oO = OO => {
            FO.current = OO, mO(OO), OO || (clearTimeout(tO.current), tO.current = null)
          };
        (0, SO.useEffect)((() => () => {
          clearTimeout(tO.current)
        }), []);
        const VO = (0, SO.useRef)(null),
          bO = (0, SO.useRef)(null),
          nO = (0, SO.useRef)(null);
        (0, ZO.g)("secsToRespawn", (OO => {
          console.log("Received new secsToRespawn with", OO, "and current canRespawn value of ", NO.current), fO.current = OO, TD()
        })), (0, ZO.g)("autoRespawn", (OO => {
          console.log("Received autorespawn", OO, "current canRespawn value of ", YO.current), NO.current = OO, TD()
        }));
        const OD = OO => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", OO), OO || qO.current++, WO.current = OO, TD()
        };
        (0, vO.b)("localPlayerAliveSet", OD), (0, kO.f)(AS.y, (OO => {
          "connected" === OO && !WO.current && NO.current && YO.current <= 0 && (hO.current = 0, HD())
        })), (0, kO.f)(VS, (() => {
          WO.current || NO.current || !RS.c.get("useRespawnButton") || (oO(!0), SD(1e3 * Math.max(YO.current, 0)), YO.current <= 0 && HD())
        })), (0, SO.useEffect)((() => {
          const OO = EO.gameBridge.latest("localPlayerAlive");
          OO === WO.current ? (console.log("Updating respawn component from initial mount"), TD()) : OD(OO)
        }), []), (0, SO.useEffect)((() => {
          if (LO) return CO.e.set({
            deathScreenShown: !0
          }), () => {
            CO.e.set({
              deathScreenShown: !1
            })
          }
        }), [LO]), (0, SO.useEffect)((() => {
          if (LO) {
            JO(!1);
            const OO = setTimeout((() => {
              JO(!0)
            }), 600);
            return () => {
              clearTimeout(OO)
            }
          }
          return () => {}
        }), [LO]);
        (0, vO.b)("kill", (OO => {
          let {
            killer: DO,
            victim: MO,
            withItem: TO
          } = OO;
          if (!MO.local) return;
          const SO = ((OO, DO) => {
            if (OO.local) {
              const OO = nS[DO];
              return OO ? HO(OO) : null
            }
            const MO = YS(OO, HO);
            return MO ? HO("respawnPage:killedBy", {
              name: MO
            }) : null
          })(DO, TO);
          SO && pO({
            text: SO,
            deathCount: WO.current ? qO.current + 1 : qO.current
          })
        }));
        const DD = () => {
            LO && NO.current && WO.current && cO && gO(!1)
          },
          MD = LO && NO.current && WO.current && cO && !uO;
        (0, kO.f)("usedKeyboard", (() => {
          DD()
        })), (0, FS.c)("respawn", MD, DD);
        const TD = () => {
            xO(fO.current >= 3 || !NO.current), WO.current ? (clearInterval(lO.current), lO.current = null, FO.current && oO(!1), NO.current && !(0, eD.h)() ? wO() : gO(!1)) : (gO(!0), YO.current = fO.current, wO(), console.log("Running respawn stats updated", NO.current, YO.current), NO.current && YO.current <= 0 && HD(), clearInterval(lO.current), YO.current > 0 && (lO.current = setInterval((() => {
              YO.current = Math.max(YO.current - 1, 0), wO(), YO.current <= 0 && (clearInterval(lO.current), lO.current = null, (RS.c.get("autoRespawn") || FO.current) && HD())
            }), 1e3)))
          },
          SD = function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            FO.current && (clearTimeout(tO.current), tO.current = setTimeout((() => {
              FO.current && !WO.current && oO(!1)
            }), 5e3 + OO))
          },
          HD = () => {
            if (Date.now() - hO.current > 1e3) {
              const OO = () => {
                EO.gameBridge.send("respawn", null), hO.current = Date.now(), SD()
              };
              RS.c.get("autoRespawn") ? OO() : (clearTimeout(tO.current), tO.current = null, (0, US.mb)((() => {
                OO()
              }), "video_respawn"))
            } else SD()
          },
          ID = (0, SO.useMemo)((() => {
            var OO;
            return null === (OO = (0, eS.k)(iO)) || void 0 === OO ? void 0 : OO.otherGameLinksOnRespawnPage
          }), [iO]),
          uD = 0 === YO.current,
          kD = (null === XO || void 0 === XO ? void 0 : XO.deathCount) === qO.current ? XO.text : null,
          aD = vS(),
          QD = !1 === (0, oS.n)(),
          LD = null === (0, ZO.i)("postMatchReport"),
          [gD, zD] = (0, SO.useState)(!1),
          [ED, PD] = (0, SO.useState)(aD);
        ED !== aD ? (PD(aD), zD(!aD && LD)) : gD && LO && zD(!1), (0, SO.useEffect)((() => {
          if (!gD) return;
          const OO = setTimeout((() => {
            zD(!1)
          }), 3e3);
          return () => {
            clearTimeout(OO)
          }
        }), [gD]);
        const xD = aD || gD && !LO && !WO.current || BO,
          XD = (LO && zO || xD) && !uO,
          pD = function(OO, DO) {
            const {
              isUiHiddenByPostMatch: MO
            } = (0, CO.n)(["isUiHiddenByPostMatch"]), TO = vS(), [HO, IO] = (0, SO.useState)(!1), [uO, kO] = (0, SO.useState)(!1);
            !HO && OO && TO && IO(!0), !uO || HO && !MO ? HO && uO && !OO && IO(!1) : kO(!1);
            const aO = HO && !MO && !uO && !DO;
            return (0, SO.useEffect)((() => {
              if (!aO) return;
              const OO = setTimeout((() => {
                kO(!0)
              }), 1e4);
              return () => {
                clearTimeout(OO)
              }
            }), [aO]), HO
          }(XD, uO),
          wD = aO && MD && null !== (OO = null === (DO = (0, tD.d)()) || void 0 === DO ? void 0 : DO.getBoundButton("menuConfirm")) && void 0 !== OO ? OO : null,
          CD = (OO, DO) => HO("respawnPage:actionInSeconds", {
            action: OO,
            seconds: DO
          }),
          ZD = OO => uD ? OO : CD(OO, YO.current),
          KD = OO => {
            const DO = fO.current;
            return (0, QO.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": DO > 0 ? CD(OO, DO) : OO,
              children: (0, QO.jsx)("span", {
                children: ZD(OO)
              })
            })
          },
          UD = (0, QO.jsxs)(QO.Fragment, {
            children: [null === wD && (WO.current ? HO("respawnPage:pressAnywhereToContinue") : uD ? HO("respawnPage:respawning") : ZD(HO("general:respawn"))), null !== wD && (0, QO.jsx)(mS.e, {
              text: HO("controller:screensPressToContinue", {
                button: mS.g
              }),
              glyph: wD,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, QO.jsx)(XS.b, {
          showing: LO && !BO,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, QO.jsx)(sS.d, {
            show: LO || xD,
            className: IO()({
              RespawnFramingPostMatch: xD,
              RespawnBannerTail: xD && !aD,
              RespawnOverGameResults: QD
            }),
            "data-holds-camera-keeper": "",
            children: (0, QO.jsxs)(pS.b, {
              close: () => {
                gO(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: NO.current || uO || BO ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, iS.is99NightsCrazyGamesBundle)() && (0, QO.jsx)(KS.b, {
                onClick: jS.f,
                children: HO("homePage:backToGames")
              }), (0, QO.jsxs)("div", {
                className: "RespawnContainer",
                onClick: DD,
                children: [(0, QO.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, QO.jsx)("div", {
                    ref: bO,
                    className: "RespawnSideSquareBannerDiv",
                    children: MO[0] > 925 && (0, tS.i)() && (0, QO.jsx)(ZS.b, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: bO
                      },
                      showing: XD,
                      keepsAd: pD,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, QO.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, QO.jsxs)(CS.b, {
                      level: 3,
                      surface: "page",
                      className: IO()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: aO
                      }),
                      children: [NO.current && (null === KO || void 0 === KO ? void 0 : KO({
                        secondsLeft: YO.current,
                        totalSeconds: fO.current,
                        alive: WO.current,
                        showing: LO,
                        status: UD
                      })), NO.current && !KO && (0, QO.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, QO.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, QO.jsx)(dO.b, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), HO("respawnPage:youDied")]
                        }), (0, QO.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: UD
                        }), kD && (0, QO.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: kD
                        })]
                      }), !NO.current && (sD = (0, QO.jsxs)(QO.Fragment, {
                        children: [(0, QO.jsxs)("div", {
                          className: IO()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !ID
                          }),
                          children: [eO && (0, QO.jsx)(KS.m, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: AO,
                            disabled: !uD || !cO,
                            touchPressOn: "pointerup",
                            children: KD(HO("respawnPage:playAgain"))
                          }), yO && (0, QO.jsx)(KS.f, {
                            className: "RespawnPageButton",
                            onClick: HD,
                            padDefaultFocus: !eO,
                            padBack: "sessionBasedGame:stayInLobby" === RO,
                            disabled: !uD || !cO,
                            touchPressOn: "pointerup",
                            children: KD(HO(RO))
                          }), !(0, iS.is99NightsCrazyGamesBundle)() && (0, QO.jsx)(KS.R, {
                            className: "RespawnPageButton",
                            onClick: jS.f,
                            disabled: !uD || !cO,
                            touchPressOn: "pointerup",
                            children: KD(HO("respawnPage:exitGame"))
                          })]
                        }), ID && (0, QO.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, QO.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: HO("respawnPage:orTry")
                          }), (0, QO.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: ID.map((OO => (0, QO.jsx)(yS.h, {
                              source: {
                                type: "game",
                                gameNameWithVariation: OO
                              },
                              disabled: !uD || !cO,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, CO.l)("inGameReplay"), TO((0, wS.b)(OO))
                              }
                            }, OO)))
                          })]
                        })]
                      }), sO ? sO(sD, LO) : sD), LO && (0, QO.jsx)(JS, {})]
                    })
                  }), (0, QO.jsx)("div", {
                    ref: nO,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, QO.jsx)("div", {
                  ref: VO,
                  className: "RespawnBottom",
                  children: (0, tS.i)() && (0, QO.jsx)(ZS.b, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: VO
                    },
                    showing: XD,
                    keepsAd: pD,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var sD
      }));

    function DH(OO) {
      let {
        children: DO
      } = OO;
      return (0, vO.e)("connectedGame", (OO => OO.replay)) ? null : (0, SO.createElement)(SO.Fragment, null, DO)
    }
    var MH = MO(39166),
      TH = MO(4832),
      SH = MO(42068),
      HH = MO(42071),
      IH = MO(4189),
      uH = MO(42078),
      kH = MO(7035);

    function aH(OO) {
      let {
        view: DO
      } = OO;
      const MO = (0, vO.i)("players"),
        TO = DO.advanced,
        [HO, uO] = (0, SO.useState)((() => new Set)),
        kO = DO.groups.flatMap((OO => OO.rows)),
        LO = (0, SO.useRef)(null),
        {
          after: gO
        } = (0, kH.e)(LO, "x");
      return (0, QO.jsx)("div", {
        ref: LO,
        className: IO()("PostMatchAdvanced", {
          MoreRight: gO
        }),
        children: (0, QO.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, QO.jsx)("thead", {
            children: (0, QO.jsxs)("tr", {
              children: [(0, QO.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), kO.map((OO => {
                var DO;
                const TO = (0, SH.i)(OO, MO.byId);
                return (0, QO.jsxs)("th", {
                  className: IO()("PostMatchAdvancedPlayer", {
                    IsLocal: OO.isLocal,
                    Left: !0 === OO.left
                  }),
                  style: {
                    "--teamColour": null !== (DO = OO.colour) && void 0 !== DO ? DO : void 0
                  },
                  children: [(0, QO.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: TO && (0, QO.jsx)(IH.e, {
                      cosmetics: TO
                    })
                  }), (0, QO.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: OO.name
                  }), (0, QO.jsx)(HH.c, {
                    row: OO
                  }), (0, QO.jsx)(HH.d, {
                    row: OO
                  })]
                }, OO.index)
              }))]
            })
          }), (0, QO.jsx)("tbody", {
            children: TO.map((OO => {
              const DO = HO.has(OO.key);
              return (0, QO.jsxs)(SO.Fragment, {
                children: [(0, QO.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, QO.jsx)("th", {
                    colSpan: kO.length + 1,
                    children: (0, QO.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !DO,
                      onClick: () => {
                        const MO = new Set(HO);
                        DO ? MO.delete(OO.key) : MO.add(OO.key), uO(MO)
                      },
                      children: [(0, QO.jsx)(dO.b, {
                        name: "angle-down",
                        className: IO()("PostMatchAdvancedChevron", {
                          Folded: DO
                        })
                      }), (0, QO.jsx)(aO.d, {
                        text: OO.label
                      })]
                    })
                  })
                }), !DO && OO.columns.map((OO => (0, QO.jsxs)("tr", {
                  children: [(0, QO.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, QO.jsx)(uH.d, {
                      column: OO
                    })
                  }), kO.map((DO => {
                    var MO;
                    return (0, QO.jsx)("td", {
                      className: IO()({
                        IsLocal: DO.isLocal,
                        Left: !0 === DO.left
                      }),
                      children: (null !== (MO = DO.stats[OO.key]) && void 0 !== MO ? MO : 0).toLocaleString()
                    }, DO.index)
                  }))]
                }, OO.key)))]
              }, OO.key)
            }))
          })]
        })
      })
    }
    var QH = MO(42081),
      LH = MO(39203),
      gH = MO(6635);
    const zH = (0, SO.lazy)((() => (0, TH.e)(Promise.all([MO.e(328), MO.e(327)]).then((() => MO(55463))), (OO => OO.PostMatchWinners)))),
      EH = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      PH = (0, SO.memo)((function() {
        var OO;
        const DO = (0, ZO.i)("postMatchReport"),
          MO = (0, oS.n)(),
          TO = (0, MH.d)(),
          HO = !0 === MO && !TO,
          [IO, uO] = (0, SO.useState)(null),
          {
            isUiHidden: kO
          } = (0, CO.n)(["isUiHidden"]),
          aO = null !== DO && HO && IO !== DO.matchKey && !kO,
          LO = null !== (OO = null === DO || void 0 === DO ? void 0 : DO.matchKey) && void 0 !== OO ? OO : null,
          gO = (0, SO.useRef)({
            key: null,
            at: 0
          });
        null !== LO && gO.current.key !== LO && (gO.current = {
          key: LO,
          at: performance.now()
        });
        const zO = (0, ZO.i)("postMatchLobby"),
          EO = (0, SO.useRef)({
            lobby: null,
            at: 0
          });
        return EO.current.lobby !== zO && (EO.current = {
          lobby: zO,
          at: performance.now()
        }), (0, SO.useEffect)((() => {
          null === LO ? (0, oS.f)() : (0, oS.d)(LO)
        }), [LO]), (0, SO.useEffect)((() => {
          null !== LO && void 0 !== MO && (0, oS.j)(LO, MO)
        }), [LO, MO]), (0, LH.t)(aO), (0, LH.e)(aO), (0, QO.jsx)(XS.b, {
          showing: aO,
          globallyUniqueKey: "PostMatchScreen",
          children: aO && null !== DO && (0, QO.jsx)(XH, {
            xL: DO,
            arrivedAt: gO.current.at,
            lobbyStartsAt: xH(zO, EO.current.at),
            close: () => {
              uO(DO.matchKey)
            }
          }, DO.matchKey)
        })
      }));

    function xH(OO, DO) {
      if (null !== OO) return OO.neverStarts ? "never" : null === OO.startsInMs ? null : DO + OO.startsInMs
    }

    function XH(OO) {
      let {
        xL: DO,
        arrivedAt: MO,
        lobbyStartsAt: TO,
        close: HO
      } = OO;
      const uO = (0, vO.i)("players"),
        kO = (0, SO.useMemo)((() => {
          var OO;
          return (0, SH.d)(DO, null !== (OO = uO.localId) && void 0 !== OO ? OO : null)
        }), [DO, uO.localId]),
        aO = (0, QH.i)("number" === typeof TO ? TO : MO + 1e3 * DO.secsUntilLobby),
        LO = "number" === typeof TO,
        [gO] = (0, SO.useState)((() => performance.now())),
        zO = (0, SO.useRef)({
          soon: LO,
          at: 0
        });
      zO.current.soon !== LO && (zO.current = {
        soon: LO,
        at: performance.now()
      });
      const EO = (0, LH.n)(gO),
        PO = (0, LH.q)(zO.current.at),
        [xO, XO] = (0, SO.useState)(!1),
        pO = kO.advanced.length > 0,
        wO = vS(),
        ZO = function() {
          const [OO] = (0, jO.b)();
          return OO > 925
        }(),
        {
          isTouchScreen: KO
        } = (0, CO.n)(["isTouchScreen"]),
        UO = kO.winners.length > 0 && !xO;
      return (0, QO.jsx)(pS.b, {
        close: HO,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: IO()("PostMatchScreen", `Result-${kO.result}`, {
          WithBanners: wO,
          WithSideBanner: wO && ZO,
          TouchScreen: KO
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, QO.jsxs)("div", {
          className: "PostMatchLayout",
          children: [(0, QO.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, QO.jsx)(CH, {
              view: kO
            }), UO && (0, QO.jsx)(SO.Suspense, {
              fallback: null,
              children: (0, QO.jsx)(zH, {
                view: kO
              })
            }), (0, QO.jsxs)("div", {
              className: "PostMatchHeaderSide",
              children: ["never" !== TO && (0, QO.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === TO ? (0, QO.jsx)(wH, {}) : (0, QO.jsx)(pH, {
                  seconds: aO
                })
              }), (0, QO.jsx)(KH, {
                enabled: EO,
                settled: PO,
                close: HO,
                inLobby: void 0 !== TO,
                startingSoon: LO,
                advancedToggle: pO ? {
                  open: xO,
                  toggle: () => {
                    XO(!xO)
                  }
                } : null
              }), (0, QO.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: gH.d
              })]
            })]
          }), (0, QO.jsxs)("div", {
            className: "PostMatchBody",
            children: [xO && (0, QO.jsx)(aH, {
              view: kO
            }), !xO && DO.columns.length > 0 && (0, QO.jsx)(HH.g, {
              view: kO
            })]
          })]
        })
      })
    }

    function pH(OO) {
      let {
        seconds: DO
      } = OO;
      const {
        t: MO
      } = (0, UO.E)();
      return (0, QO.jsx)(QO.Fragment, {
        children: MO("postMatch:nextGameIn", {
          seconds: String(DO)
        })
      })
    }

    function wH() {
      const {
        t: OO
      } = (0, UO.E)();
      return (0, QO.jsx)(QO.Fragment, {
        children: OO("clientGameLobby:waiting")
      })
    }

    function CH(OO) {
      var DO;
      let {
        view: MO
      } = OO;
      const {
        t: TO
      } = (0, UO.E)(), {
        xL: SO,
        result: HO
      } = MO, IO = MO.winningGroup;
      return (0, QO.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, QO.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: TO(EH[HO])
        }), (0, QO.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== SO.headline && (0, QO.jsx)(aO.d, {
            text: SO.headline
          }), null === SO.headline && void 0 !== IO && (0, QO.jsxs)("span", {
            children: [(0, QO.jsx)(HH.h, {
              xL: SO,
              group: IO
            }), " ", TO(void 0 === (null === (DO = SO.teamLabels) || void 0 === DO ? void 0 : DO[IO.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === SO.headline && void 0 === IO && !SO.teams && (0, QO.jsx)(ZH, {
            view: MO
          })]
        })]
      })
    }

    function ZH(OO) {
      let {
        view: DO
      } = OO;
      const {
        t: MO
      } = (0, UO.E)(), {
        local: TO
      } = DO, SO = DO.rows.filter((OO => !0 !== OO.left)), HO = SO.find((OO => OO.won)), IO = SO.filter((OO => !OO.isLocal));
      if (null !== TO && TO.won) {
        var uO, kO;
        if (2 === SO.length) return (0, QO.jsx)("span", {
          children: MO("postMatch:youBeat", {
            name: null !== (uO = null === (kO = IO[0]) || void 0 === kO ? void 0 : kO.name) && void 0 !== uO ? uO : ""
          })
        });
        if (SO.length < 2) return null
      }
      return null !== TO && SO.length > 2 && (0, SH.e)(DO.xL) ? (0, QO.jsxs)("span", {
        children: [MO("postMatch:yourPlace", {
          place: String((0, SH.g)(TO)),
          count: String(DO.rows.length)
        }), !TO.won && void 0 !== HO && ` \xb7 ${MO("postMatch:playerWins",{name:HO.name})}`]
      }) : void 0 !== HO ? (0, QO.jsx)("span", {
        children: MO("postMatch:playerWins", {
          name: HO.name
        })
      }) : null
    }

    function KH(OO) {
      let {
        enabled: DO,
        settled: MO,
        close: TO,
        inLobby: SO,
        startingSoon: HO,
        advancedToggle: IO
      } = OO;
      const {
        t: uO
      } = (0, UO.E)(), kO = (0, GS.e)(), aO = (0, ZO.i)("usePlayAgainButton");
      return (0, QO.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== IO && (0, QO.jsxs)(KS.i, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: IO.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: IO.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, QO.jsx)(dO.b, {
            name: IO.open ? "arrow-left" : "list"
          }), " ", uO(IO.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), HO && (0, QO.jsx)(KS.m, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            MO && (bS(), TO())
          },
          analyticsClick: MO ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !DO,
          touchPressOn: "pointerup",
          children: uO("postMatch:playInLobby")
        }), !HO && (0, QO.jsx)(KS.f, {
          className: "PostMatchAction",
          onClick: () => {
            MO && (SO && bS(), TO())
          },
          analyticsClick: MO ? {
            id: "post_match.stay",
            value: SO ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !aO,
          padBack: !SO,
          disabled: !DO,
          touchPressOn: "pointerup",
          children: uO("sessionBasedGame:stayInLobby")
        }), !HO && aO && (0, QO.jsx)(KS.m, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: MO ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            MO && kO()
          },
          disabled: !DO,
          touchPressOn: "pointerup",
          children: uO("respawnPage:playAgain")
        })]
      })
    }
    var UH = MO(42084);
    const sH = [{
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
      AH = [{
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
      RH = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      jH = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      eH = (0, SO.memo)((function() {
        const OO = (0, SO.useRef)(null),
          DO = (0, SO.useRef)(null);

        function MO(MO) {
          var TO;
          let {
            SO: SO,
            screenPos: HO
          } = MO;
          const IO = OO.current;
          null === (TO = DO.current) || void 0 === TO || TO.cancel(), IO.classList.remove("HitmarkerCrit"), HO ? (IO.style.left = `${HO.x}%`, IO.style.top = `${HO.y}%`) : (IO.style.left = "50%", IO.style.top = "50%"), IO.style.rotate = 16 * (Math.random() - .5) + "deg", SO && IO.classList.add("HitmarkerCrit");
          const uO = IO.animate(SO ? AH : sH, SO ? jH : RH);
          DO.current = uO, uO.onfinish = () => {
            IO.classList.remove("HitmarkerCrit")
          }
        }
        return (0, kO.f)("localGunHitmarker", (OO => {
          let {
            SO: DO
          } = OO;
          MO({
            SO: DO
          })
        })), (0, kO.f)("yourAttackHit", (OO => {
          let {
            SO: DO,
            screenPos: TO
          } = OO;
          MO({
            SO: DO,
            screenPos: CO.e.get("isTouchScreen") ? TO : void 0
          })
        })), (0, kO.f)("sendHitmarker", (OO => {
          let {
            SO: DO,
            screenPos: TO
          } = OO;
          MO({
            SO: DO,
            screenPos: TO
          })
        })), (0, QO.jsxs)("div", {
          ref: OO,
          className: "Hitmarker",
          children: [(0, QO.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, QO.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, QO.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, QO.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var yH = MO(12559);

    function iH() {
      const OO = (0, SO.useRef)(!0);
      return (0, kO.f)("localBlockMined", (() => {
        BM.f.play("blockMined")
      })), (0, kO.f)("yourAttackHit", (0, yH.h)((() => {
        BM.f.play("hitLanded")
      }))), (0, kO.f)("localGunHitmarker", (() => {
        BM.f.play("hitLanded")
      })), (0, kO.f)("damagedByOtherPlayer", (0, yH.h)((() => {
        BM.f.play("damageTaken")
      }))), (0, vO.b)("localPlayerAliveSet", (DO => {
        !DO && OO.current && BM.f.play("death"), OO.current = DO
      })), null
    }
    var YH = MO(4294),
      WH = MO.n(YH),
      fH = MO(2661),
      NH = MO(2642),
      lH = MO(6199),
      dH = MO(38979),
      qH = MO(42099);
    const hH = FO.Gd ? 7e7 : 7e3,
      rH = WH()("#ffffff").alpha(.5).string();

    function cH(OO) {
      const DO = (0, lH.e)(OO);
      return void 0 !== DO && "Gun" === (0, dH.itemTypeOf)(DO)
    }

    function JH(OO) {
      if (!OO) return console.error(`Killfeed colour was ${OO}`), null;
      try {
        return WH()(OO)
      } catch {
        return console.warn(`Killfeed colour ${OO} is not a colour`), null
      }
    }

    function BH(OO) {
      return (0, yH.c)(OO.id, (() => OO.local))
    }
    const mH = "MeasuringRows",
      FH = "OverTouchKeys";
    const tH = (0, SO.memo)((function() {
      const {
        t: OO
      } = (0, UO.E)(), DO = (0, SO.useRef)([]), MO = (0, rO.e)(), [TO, HO] = (0, SO.useState)(null), uO = function(OO) {
        const [DO, MO] = (0, SO.useState)(0), TO = (0, SO.useCallback)((OO => {
          const DO = () => {
              var DO, TO, SO, HO;
              OO.classList.add(mH);
              const IO = [...OO.querySelectorAll(":scope > .IndividualKillWrapper")].map((OO => OO.getBoundingClientRect()));
              OO.classList.remove(mH);
              const uO = null !== (DO = null === (TO = IO[0]) || void 0 === TO ? void 0 : TO.top) && void 0 !== DO ? DO : 0,
                kO = null !== (SO = null === (HO = IO.at(-1)) || void 0 === HO ? void 0 : HO.bottom) && void 0 !== SO ? SO : 0,
                aO = [];
              let QO = 1 / 0,
                LO = -1 / 0;
              for (let OO = IO.length - 1; OO >= 0; OO--) QO = Math.min(QO, IO[OO].left), LO = Math.max(LO, IO[OO].right), aO[OO] = {
                left: QO,
                right: LO
              };
              let gO = 0;
              for (; gO < IO.length;) {
                const OO = (0, PD.n)(aO[gO].left, aO[gO].right, uO);
                if (null === OO || kO - (IO[gO].top - uO) <= OO - PD.i) break;
                gO++
              }
              MO(gO)
            },
            TO = document.querySelector(qH.j),
            SO = new ResizeObserver(DO);
          return TO && SO.observe(TO), DO(), {
            layout: DO,
            clear: () => {
              SO.disconnect(), MO(0)
            }
          }
        }), []), HO = (0, PD.s)(OO, TO);
        return (0, SO.useLayoutEffect)((() => {
          HO()
        })), (0, kO.f)(qH.i, HO), DO
      }(TO);
      (0, kO.f)(HD.e, MO), (0, vO.b)("kill", (function(TO) {
        var SO, HO, IO, uO, kO, aO, QO, LO, gO, zO;
        const {
          killer: PO,
          victim: xO,
          withItem: XO,
          killstreak: pO
        } = TO, wO = DO.current;
        if (wO.length >= 3) {
          const OO = wO.shift();
          clearTimeout(OO.timeout)
        }
        const CO = EO.gameBridge.latest("hiddenPlayerNames"),
          ZO = (0, HD.m)(),
          KO = JH(PO.colour),
          UO = JH(xO.colour),
          sO = {
            deadName: YS(xO, OO),
            killerName: YS(PO, OO),
            isFriend: {
              killer: (0, fH.d)(PO.realName, CO),
              dead: (0, fH.d)(xO.realName, CO)
            },
            withItem: XO,
            wasHeadshot: null !== PO.id && null !== xO.id && null !== (SO = null === ZO || void 0 === ZO || null === (HO = ZO.headshot) || void 0 === HO ? void 0 : HO.call(ZO, PO.id, xO.id)) && void 0 !== SO && SO,
            killstreakLabel: pO >= 2 && null !== (IO = null === ZO || void 0 === ZO || null === (uO = ZO.streakLabel) || void 0 === uO ? void 0 : uO.call(ZO, pO)) && void 0 !== IO ? IO : null,
            killstreak: pO,
            isLocal: BH(PO) || BH(xO),
            timeout: setTimeout((() => {
              wO.shift(), MO()
            }), hH),
            reactId: `${null!==(kO=PO.id)&&void 0!==kO?kO:PO.shownName}|${null!==(aO=xO.id)&&void 0!==aO?aO:xO.shownName}|${Date.now()}`,
            kill: TO,
            arrivedAt: performance.now(),
            killerBackground: null !== (QO = null === KO || void 0 === KO ? void 0 : KO.alpha(.5).string()) && void 0 !== QO ? QO : rH,
            deadBackground: null !== (LO = null === UO || void 0 === UO ? void 0 : UO.alpha(.5).string()) && void 0 !== LO ? LO : rH,
            killerColour: null !== (gO = null === KO || void 0 === KO ? void 0 : KO.string()) && void 0 !== gO ? gO : null,
            deadColour: null !== (zO = null === UO || void 0 === UO ? void 0 : UO.string()) && void 0 !== zO ? zO : null
          };
        wO.push(sO), MO()
      })), (0, SO.useEffect)((() => {
        const OO = DO.current;
        return () => {
          for (; OO.length > 0;) {
            const {
              timeout: DO
            } = OO.pop();
            clearTimeout(DO)
          }
        }
      }), []);
      const aO = (0, HD.m)(),
        LO = new Set(DO.current.slice(0, uO).map((OO => {
          let {
            reactId: DO
          } = OO;
          return DO
        })));
      return (0, QO.jsx)("div", {
        ref: HO,
        className: "Killfeed",
        children: DO.current.map((OO => {
          var DO, MO, TO;
          let {
            kill: SO,
            arrivedAt: HO,
            deadName: uO,
            killerName: kO,
            withItem: gO,
            wasHeadshot: zO,
            killstreak: EO,
            killstreakLabel: PO,
            isLocal: xO,
            killerBackground: XO,
            deadBackground: pO,
            killerColour: wO,
            deadColour: CO,
            reactId: ZO,
            isFriend: KO
          } = OO;
          const UO = null !== (DO = null === aO || void 0 === aO || null === (MO = aO.mark) || void 0 === MO ? void 0 : MO.call(aO, SO, HO)) && void 0 !== DO ? DO : null;
          return (0, QO.jsxs)(CS.b, {
            level: 3,
            className: IO()("IndividualKillWrapper SmallTextLight", null === UO || void 0 === UO ? void 0 : UO.className, {
              Local: xO,
              [FH]: LO.has(ZO)
            }),
            style: {
              "--killfeedBackground": `linear-gradient(90deg, ${XO} calc(100% - 10rem), ${pO} 100%)`,
              "--killfeedKillerColour": null !== wO && void 0 !== wO ? wO : void 0,
              "--killfeedDeadColour": null !== CO && void 0 !== CO ? CO : void 0
            },
            children: [EO >= 2 && null === PO && (0, QO.jsx)("div", {
              className: "KillfeedKillstreak",
              children: (0, FO.R)(EO)
            }), (0, QO.jsx)("div", {
              className: "KillfeedKillerName",
              children: kO
            }), KO.killer && (0, QO.jsx)(NH.c, {}), null !== PO && (0, QO.jsx)("div", {
              className: "KillfeedKillstreak",
              children: PO
            }), (0, QO.jsx)("div", {
              className: IO()("KillfeedItem", {
                Gun: cH(gO)
              }),
              children: (0, QO.jsx)(fO.e, {
                itemName: gO,
                amount: 0,
                gunTransform: "scaleX(-1)",
                itemMarginTop: 0
              })
            }), zO ? (0, QO.jsx)(dO.b, {
              name: "crosshairs",
              className: "3x KillfeedHeadshotIcon"
            }) : null, (null === UO || void 0 === UO ? void 0 : UO.tag) && (0, QO.jsx)("div", {
              className: "KillfeedTag",
              children: UO.tag
            }), (0, QO.jsx)("div", {
              className: "KillfeedDeadName",
              children: null !== (TO = null === UO || void 0 === UO ? void 0 : UO.victimName) && void 0 !== TO ? TO : uO
            }), KO.dead && (0, QO.jsx)(NH.c, {})]
          }, ZO)
        }))
      })
    }));
    var oH = MO(42095);
    const vH = [VH()];

    function VH() {
      return {
        source: null,
        direction: null,
        dLO: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function bH(OO) {
      return vH.find((DO => null !== DO.source && DO.source === OO))
    }

    function GH(OO) {
      clearTimeout(OO.timeout), OO.source = null, OO.direction = null, OO.writtenAngle = null, OO.dLO && (OO.dLO.style.rotate = "")
    }
    const nH = (0, SO.memo)((function() {
      const [, OO] = (0, SO.useReducer)((OO => OO + 1), 0);
      return (0, kO.f)("damagedByOtherPlayer", (DO => {
        let {
          pD: MO,
          direction: TO
        } = DO;
        const SO = MO || "nonDirectional",
          HO = function(OO) {
            var DO;
            const MO = null !== (DO = bH(OO)) && void 0 !== DO ? DO : vH.find((OO => null === OO.source));
            if (MO) return MO;
            const TO = {
              source: null,
              direction: null,
              dLO: null,
              timeout: void 0,
              writtenAngle: null
            };
            return vH.push(TO), TO
          }(SO);
        clearTimeout(HO.timeout), HO.source = SO, HO.direction = TO, HO.timeout = setTimeout((() => {
          GH(HO), OO()
        }), 800), OO()
      })), (0, vO.b)("kill", (DO => {
        let {
          killer: MO,
          victim: TO
        } = DO;
        const SO = (0, yH.c)(MO.id, (() => MO.local)) && bH(TO.id);
        SO && (GH(SO), OO())
      })), (0, SO.useEffect)((() => {
        const OO = (0, oH.f)("turnDamageIndicators", OI);
        return () => {
          OO(), vH.forEach(GH)
        }
      }), []), (0, QO.jsx)("div", {
        className: "DirectionalDamage",
        children: vH.map(((OO, DO) => (0, QO.jsx)("div", {
          ref: DO => {
            OO.dLO = DO
          },
          className: IO()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, zD.B)(OO.direction),
            DamageIndicatorIdle: null === OO.source
          })
        }, DO)))
      })
    }));

    function OI(OO) {
      for (const DO of vH) {
        if (null === DO.source || (0, zD.B)(DO.direction)) continue;
        const MO = DO.direction - OO;
        MO !== DO.writtenAngle && (DO.writtenAngle = MO, DO.dLO.style.rotate = `${MO}rad`)
      }
    }
    var DI = MO(42106),
      MI = MO(38572);
    const TI = 20 * Math.PI / 180,
      SI = new Map,
      HI = 25 * Math.PI / 180,
      II = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        dLO: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let uI = null,
      kI = null,
      aI = [];

    function QI(OO) {
      const DO = "combat" === OO.kind || "explosion" === OO.kind,
        MO = null !== kI && null !== OO.writtenAngle && function(OO, DO, MO, TO) {
          const SO = DO.width / 3.8,
            HO = (TO ? .7 : .35) * SO + 1,
            IO = (TO ? .175 : .1) * SO + 1,
            uO = DO.width / 2 - IO,
            kO = Math.sin(OO),
            aO = Math.cos(OO),
            QO = DO.left + DO.width / 2 + kO * uO,
            LO = DO.top + DO.height / 2 - aO * uO,
            gO = Math.abs(aO) * HO + Math.abs(kO) * IO,
            zO = Math.abs(kO) * HO + Math.abs(aO) * IO;
          return MO.some((OO => QO + gO > OO.left - 2 && QO - gO < OO.right + 2 && LO + zO > OO.top - 2 && LO - zO < OO.bottom + 2))
        }(OO.writtenAngle, kI, aI, DO);
      MO !== OO.away && OO.dLO && (OO.away = MO, OO.dLO.classList.toggle("SoundCueAway", MO))
    }
    let LI = 0;

    function gI(OO) {
      var DO;
      clearTimeout(OO.timeout), null === (DO = OO.fade) || void 0 === DO || DO.cancel(), OO.fade = null, OO.kind = null, OO.writtenAngle = null, OO.away = !1, OO.dLO && (OO.dLO.className = "SoundCue SoundCueIdle", OO.dLO.style.rotate = "")
    }

    function zI(OO, DO) {
      var MO, TO, SO;
      const HO = performance.now();
      if (Math.abs((0, DI.x)(LI, DO)) < TI || HO - (null !== (MO = SI.get(OO)) && void 0 !== MO ? MO : -1 / 0) < 250) return;
      SI.set(OO, HO), null === (TO = uI) || void 0 === TO || TO();
      const IO = function(OO, DO) {
          const MO = II.find((MO => MO.kind === OO && Math.abs((0, DI.x)(MO.direction, DO)) < HI));
          if (MO) return MO;
          return II.find((OO => null === OO.kind)) || II.reduce(((OO, DO) => DO.shownAt < OO.shownAt ? DO : OO))
        }(OO, DO),
        uO = IO.dLO;
      uO && (clearTimeout(IO.timeout), null === (SO = IO.fade) || void 0 === SO || SO.cancel(), IO.kind = OO, IO.direction = DO, IO.shownAt = HO, uO.className = `SoundCue SoundCue-${OO}`, IO.away = !1, EI(IO, LI), QI(IO), IO.fade = uO.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), IO.timeout = setTimeout((() => {
        gI(IO)
      }), 1200))
    }

    function EI(OO, DO) {
      const MO = OO.direction - DO;
      MO !== OO.writtenAngle && OO.dLO && (OO.writtenAngle = MO, OO.dLO.style.rotate = `${MO}rad`, QI(OO))
    }

    function PI(OO) {
      LI = OO;
      for (const DO of II) null !== DO.kind && EI(DO, OO)
    }
    const xI = (0, SO.memo)((function() {
        const OO = (0, SO.useRef)(null);
        return (0, SO.useEffect)((() => {
          const DO = OO.current,
            MO = () => {
              const {
                anywhere: OO,
                boxes: MO
              } = (0, TS.b)();
              DO.classList.toggle("SoundDirectionsHidden", OO), kI = DO.getBoundingClientRect(), aI = MO;
              for (const DO of II) QI(DO)
            };
          let TO = 0;
          const SO = () => {
            cancelAnimationFrame(TO), TO = requestAnimationFrame((() => {
              TO = requestAnimationFrame(MO)
            }))
          };
          MO(), uI = MO, window.addEventListener("resize", SO);
          const HO = (0, TS.i)(MO),
            IO = new ResizeObserver(MO);
          return IO.observe(DO), () => {
            IO.disconnect(), HO(), window.removeEventListener("resize", SO), cancelAnimationFrame(TO), uI = null, kI = null, aI = []
          }
        }), []), (0, SO.useEffect)((() => {
          const OO = (0, oH.f)("turnSoundCues", PI),
            DO = (0, MI.e)(zI);
          return () => {
            DO(), OO(), II.forEach(gI), SI.clear()
          }
        }), []), (0, QO.jsx)("div", {
          ref: OO,
          className: "SoundDirections",
          children: II.map(((OO, DO) => (0, QO.jsx)("div", {
            ref: DO => {
              OO.dLO = DO
            },
            className: "SoundCue SoundCueIdle"
          }, DO)))
        })
      })),
      XI = (0, SO.memo)((function() {
        const {
          clientEscMenuOptions: OO
        } = (0, CO.n)(["clientEscMenuOptions"]);
        return OO.showSoundDirections ? (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)(xI, {}), (0, QO.jsx)(pI, {})]
        }) : null
      })),
      pI = (0, SO.memo)((function() {
        const [OO, DO] = (0, SO.useState)((() => {
          var OO;
          return null === (OO = EO.gameBridge.latest("localPlayerAlive")) || void 0 === OO || OO
        }));
        return (0, vO.b)("localPlayerAliveSet", DO), (0, TS.e)(!OO), null
      }));
    var wI = MO(41268);
    const CI = (0, SO.memo)((function() {
      const {
        clientEscMenuOptions: OO
      } = (0, CO.n)(["clientEscMenuOptions"]), DO = OO.showTeamSymbols;
      return (0, SO.useEffect)((() => {
        (0, wI.h)(DO)
      }), [DO]), null
    }));
    var ZI = MO(42115),
      KI = MO(1624);
    const UI = {},
      sI = (0, SO.memo)((function() {
        const OO = (0, SO.useRef)({}),
          [, DO] = (0, SO.useReducer)((OO => OO + 1), 0);
        (0, kO.f)("setDirectionArrow", (MO => {
          let {
            id: TO,
            position: SO,
            style: HO,
            text: IO,
            HI: uO
          } = MO;
          const kO = OO.current,
            aO = HO || UI,
            QO = IO,
            LO = kO[TO];
          if (!LO) return kO[TO] = {
            position: SO,
            style: aO,
            text: QO,
            shouldShowDistance: uO,
            dLO: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void DO();
          const gO = !HS()(LO.style, aO) || !HS()(LO.text, QO) || LO.shouldShowDistance !== uO;
          LO.position = SO, LO.style = aO, LO.text = QO, LO.shouldShowDistance = uO, gO && DO()
        })), (0, kO.f)("clearDirectionArrow", (MO => {
          let {
            id: TO
          } = MO;
          const SO = OO.current;
          if (null === TO)
            for (const OO in SO) delete SO[OO];
          else delete SO[TO];
          DO()
        })), (0, SO.useEffect)((() => {
          const DO = OO.current,
            MO = (0, KI.W)((() => {
              ! function(OO) {
                const DO = EO.gameBridge.lookup("localPos", null),
                  MO = ED.d - AI,
                  TO = (0, ED.m)() - AI;
                for (const SO in OO) {
                  const HO = OO[SO];
                  if (!HO.dLO) continue;
                  const IO = EO.gameBridge.lookup("screenPos", HO.position),
                    uO = IO.x - 50,
                    kO = IO.y - 50;
                  IO.x === HO.lastScreenX && IO.y === HO.lastScreenY || (HO.lastScreenX = IO.x, HO.lastScreenY = IO.y, HO.dLO.style.translate = `${IO.x}vw ${IO.y}vh`, HO.chevronElement && (HO.chevronElement.style.rotate = `${FO.e.fastATan2(kO,uO)}rad`));
                  const aO = Math.abs(uO) < MO && Math.abs(kO) < TO;
                  if (aO !== HO.onScreen && (HO.onScreen = aO, HO.dLO.classList.toggle("DirectionArrowOnScreen", aO)), HO.shouldShowDistance && HO.distanceElement) {
                    const OO = HO.position[0] - DO[0],
                      MO = HO.position[1] - DO[1],
                      TO = HO.position[2] - DO[2],
                      SO = Math.round(Math.sqrt(OO * OO + MO * MO + TO * TO));
                    (-1 === HO.lastRenderedDist || (0, ZI.e)(SO, HO.lastRenderedDist, HO.lastDistUpdateTime)) && (HO.distanceElement.textContent = `${SO}m`, HO.lastRenderedDist = SO, HO.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(DO)
            }));
          return () => {
            MO();
            for (const OO in DO) delete DO[OO]
          }
        }), []);
        const MO = OO.current;
        return (0, QO.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(MO).map((OO => {
            var DO;
            let [TO, SO] = OO;
            const HO = null !== (DO = (0, tO.sc)(SO.style)) && void 0 !== DO ? DO : "#ffffff";
            return (0, QO.jsxs)("div", {
              ref: OO => {
                MO[TO] && (MO[TO].dLO = OO)
              },
              className: "DirectionArrow",
              style: {
                fontSize: SO.style.fontSize,
                opacity: SO.style.opacity
              },
              children: [(0, QO.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: OO => {
                  MO[TO] && (MO[TO].chevronElement = OO)
                },
                children: [(0, QO.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, QO.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, QO.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, QO.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, QO.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: HO
                    }
                  }), (0, QO.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: HO
                    }
                  })]
                })]
              }), (0, QO.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: HO,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${HO}`
                }
              }), SO.text && (0, QO.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: HO,
                  fontWeight: SO.style.fontWeight,
                  fontStyle: SO.style.fontStyle
                },
                children: (0, QO.jsx)(aO.d, {
                  text: SO.text
                })
              }), SO.shouldShowDistance && (0, QO.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: OO => {
                  MO[TO] && (MO[TO].distanceElement = OO)
                },
                style: {
                  color: HO,
                  fontWeight: SO.style.fontWeight,
                  fontStyle: SO.style.fontStyle
                }
              })]
            }, TO)
          }))
        })
      })),
      AI = .5;
    const RI = (0, SO.memo)((function(OO) {
        let {
          isTouchScreen: DO
        } = OO;
        return (0, QO.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, QO.jsx)(iI, {}), DO && (0, QO.jsx)(rT, {})]
        })
      })),
      jI = {
        readyForNext: 0,
        running: 1
      },
      eI = 50;

    function yI(OO) {
      console.assert(OO.state.current === jI.readyForNext);
      const DO = OO.queue.current,
        MO = OO.foreground.current;
      if (DO.length > 0 && MO) {
        const {
          toFraction: TO,
          toDuration: SO
        } = DO.shift();
        OO.state.current = jI.running, MO.style.transition = `transform ${Math.max(SO-eI,0)}ms linear`, MO.classList.remove("Complete"), OO.timeout.current = setTimeout((() => {
          MO.style.transform = `scaleX(${TO})`, OO.timeout.current = setTimeout((() => {
            1 === TO && MO.classList.add("Complete"), OO.state.current = jI.readyForNext, yI(OO)
          }), Math.max(SO - eI, 0))
        }), eI)
      }
    }

    function iI() {
      const OO = (0, SO.useRef)([]),
        DO = (0, SO.useRef)(jI.readyForNext),
        MO = (0, SO.useRef)(void 0),
        TO = (0, SO.useRef)(null),
        HO = (0, SO.useRef)({
          queue: OO,
          state: DO,
          timeout: MO,
          foreground: TO
        }),
        IO = (0, ZO.d)("showProgressBar");
      if ((0, SO.useLayoutEffect)((() => (IO && DO.current === jI.readyForNext && yI(HO.current), () => {
          DO.current = jI.readyForNext, clearTimeout(MO.current), IO && (OO.current.length = 0)
        })), [IO]), (0, SO.useEffect)((() => (0, yH.k)((() => {
          clearTimeout(MO.current), DO.current = jI.readyForNext, OO.current.length = 0;
          const SO = TO.current;
          SO && (SO.style.transition = "none", SO.style.transform = "scaleX(0)", SO.classList.remove("Complete"))
        }))), []), (0, kO.f)("progressBarUpdate", (MO => {
          let {
            toFraction: TO,
            toDuration: SO
          } = MO;
          OO.current.push({
            toFraction: TO,
            toDuration: SO
          }), DO.current === jI.readyForNext && yI(HO.current)
        })), !IO) return null;
      return (0, QO.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, QO.jsx)("div", {
          className: "ProgressBarForeground",
          ref: TO,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var YI = MO(4358);
    const WI = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function fI() {
      const OO = document.documentElement;
      return VM.A.map(XD.G).filter((DO => OO.classList.contains(DO)))
    }

    function NI(OO) {
      const DO = document.documentElement;
      return DO.classList.remove(...OO), () => {
        DO.classList.add(...OO)
      }
    }

    function lI(OO) {
      const {
        isTouchScreen: DO
      } = (0, CO.n)(["isTouchScreen"]);
      (0, SO.useLayoutEffect)((() => {
        if (!DO) return;
        const MO = OO.current,
          TO = document.querySelector(`.${qH.o}`),
          SO = OO => {
            const DO = () => {
              const DO = OO.querySelector(YI.i),
                TO = fI();
              DO && (0, YI.u)(DO, TO.length > 0, (() => NI(TO)));
              const SO = `${Math.floor(function(OO,DO,MO){const TO=document.documentElement,SO=TO.classList.contains((0,XD.M)("menu")),HO=TO.style.getPropertyValue((0,XD.T)("menu"));if(!SO&&""===HO)return OO.getBoundingClientRect().left;const IO=DO?(0,YI.j)(DO):()=>{},uO=NI(MO);TO.classList.remove((0,XD.M)("menu")),TO.style.removeProperty((0,XD.T)("menu"));const kO=OO.getBoundingClientRect().left;return uO(),IO(),SO&&TO.classList.add((0,XD.M)("menu")),""!==HO&&TO.style.setProperty((0,XD.T)("menu"),HO),kO}(OO,DO,TO)-MO.getBoundingClientRect().left-4)}px`;
              MO.style.getPropertyValue("--InGameHeaderMaxWidth") !== SO && MO.style.setProperty("--InGameHeaderMaxWidth", SO)
            };
            DO();
            const SO = new ResizeObserver(DO);
            SO.observe(OO), SO.observe(TO), window.addEventListener("resize", DO);
            const HO = () => WI.map((OO => document.documentElement.style.getPropertyValue(OO))).join();
            let IO = HO();
            const uO = new MutationObserver((() => {
              const OO = HO();
              OO !== IO && (IO = OO, DO())
            }));
            uO.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const kO = (0, zO.o)(XD.f, DO),
              aO = new MutationObserver((() => {
                (function(OO) {
                  if (fI().length > 0) return !0;
                  const DO = OO.querySelector(YI.i);
                  return null !== DO && (0, YI.k)(DO)
                })(OO) && DO()
              }));
            return aO.observe(OO, {
              childList: !0,
              subtree: !0
            }), () => {
              SO.disconnect(), uO.disconnect(), aO.disconnect(), kO(), window.removeEventListener("resize", DO);
              const MO = OO.querySelector(YI.i);
              MO && (0, YI.j)(MO)
            }
          },
          HO = () => TO.querySelector(".TopRightIconsContainer"),
          IO = HO();
        let uO;
        if (IO) uO = SO(IO);
        else {
          const OO = new MutationObserver((() => {
            const DO = HO();
            DO && (OO.disconnect(), uO = SO(DO))
          }));
          OO.observe(TO, {
            childList: !0,
            subtree: !0
          }), uO = () => {
            OO.disconnect()
          }
        }
        return () => {
          uO(), MO.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [DO, OO])
    }
    var dI = MO(3308),
      qI = MO(6608),
      hI = MO(1989),
      rI = MO(2153),
      cI = MO(2160),
      JI = MO(1415),
      BI = MO(3177),
      mI = MO(1809);
    const FI = 2e4,
      tI = 6e5,
      oI = new Set;

    function vI() {
      const {
        gameEntrySource: OO,
        loadingOverlayVisible: DO
      } = (0, CO.n)(["gameEntrySource", "loadingOverlayVisible"]), MO = (0, vO.e)("connectedGame", (OO => (0, BI.g)(OO) ? OO.lobbyName : null)), TO = (0, vO.i)("localPlayerAlive"), HO = (0, vO.e)("players", (OO => null !== OO.localId && void 0 !== OO.byId[OO.localId])), [IO, uO] = (0, SO.useState)(null);
      return !DO && TO && HO && null !== MO && IO !== MO && uO(MO), (0, SO.useEffect)((() => {
        if (!(0, BI.k)(OO) || null === IO || IO !== MO || oI.has(IO)) return;
        const DO = setTimeout((() => {
          oI.add(IO), async function(OO) {
            const DO = await JI.userContextManager.getCurrentUserContext();
            let MO;
            try {
              MO = (await hI.d.getWorldOwnerFriendOffer(DO)).owner
            } catch (SO) {
              return void console.warn("Couldn't ask who owns this world", SO)
            }
            if (!MO || (0, BI.p)(MO.name, Date.now())) return;
            const TO = MO;
            ! function(OO, DO) {
              const MO = Date.now() + tI;
              let TO = Date.now(),
                SO = 0;
              const HO = () => {
                const IO = Date.now(),
                  uO = EO.gameBridge.latest("connectedGame");
                uO.lobbyName !== OO || IO > MO || (null === uO.websocketUrl ? TO = 1 / 0 : TO === 1 / 0 && !CO.e.get("loadingOverlayVisible") && EO.gameBridge.latest("localPlayerAlive") && (TO = IO + FI), SO = IO < TO || !EO.gameBridge.latest("localPlayerAlive") || CO.e.get("isUiHidden") || CO.e.get("isUiHiddenByCamera") || (0, eO.isTypingInInput)() || CO.e.get("loadingOverlayVisible") || (0, uM.v)() || (0, dI.i)() || (0, mI.k)() ? 0 : SO + 1, SO >= 2 ? DO() : setTimeout(HO, 500))
              };
              HO()
            }(OO, (() => {
              (0, BI.f)(rI.b.getSocialState().friends, TO.name) || ((0, BI.n)(TO.name, Date.now()), cI.g.showWorldOwnerOffer(TO), (0, yT.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(IO).catch((OO => {
            console.error("Failed to offer the world's owner as a friend", OO)
          }))
        }), FI);
        return () => {
          clearTimeout(DO)
        }
      }), [OO, IO, MO]), null
    }
    MO(3973);
    var VI = MO(80),
      bI = MO(748),
      GI = MO(2881),
      nI = MO(42124),
      Ou = MO(4479),
      Du = MO(3292),
      Mu = MO(3969),
      Tu = MO(6657);
    const Su = "dailyDropInGameAnnounced";

    function Hu(OO) {
      const DO = bI.b.save_prompt_where_v1;
      return OO.signIn && ("hud_chip" === DO || "exit_sheet" === DO) && (0, GI.d)("signIn")
    }

    function Iu() {
      const {
        userContext: OO
      } = (0, pO.d)(), DO = (0, SO.useRef)(OO);
      DO.current = OO;
      const {
        health: MO,
        shield: TO
      } = (0, vO.i)("health");
      uu(MO), uu(TO), (0, nI.d)((() => {
        (0, Du.M)(Date.now())
      })), (0, SO.useEffect)((() => {
        let OO = 0;
        const MO = setInterval((() => {
          const MO = Date.now();
          "inGame" === CO.e.get("gameState") && EO.gameBridge.latest("localPlayerAlive") && !CO.e.get("loadingOverlayVisible") && !document.hidden && (0, Du.d)(1e3);
          const TO = (0, Du.v)();
          TO >= 18e4 && (0, Du.j)() && async function(OO) {
              var DO;
              return {
                signIn: !OO.isLoggedIn() && (0, Mu.f)().length > 0 && await (0, GI.g)(),
                appDownload: null !== (0, GI.l)(),
                dailyDrop: "ready" === (null === (DO = (0, Ou.j)(OO.dailyDrop, Date.now())) || void 0 === DO ? void 0 : DO.kind)
              }
            }(DO.current).then((OO => {
              (0, Du.X)(OO),
              function(OO) {
                Hu(OO) || OO.dailyDrop && (0, Du.r)("daily_drop_ingame_v1")
              }(OO)
            }), (OO => {
              console.error("Couldn't read who the in-game prompts may ask", OO)
            })), OO = (0, Du.H)(MO) ? 0 : OO + 1,
            function(OO, DO, MO, TO) {
              var SO;
              const HO = (0, Du.u)();
              if (null === HO || (0, Du.z)()) return;
              const IO = !OO.isLoggedIn(),
                uO = bI.b.save_prompt_where_v1;
              if (HO.signIn && IO && "hud_chip" === uO && DO >= 3e5 && !(0, Du.h)() && (0, Du.i)("signIn", "hud")) return void(0, Du.$)(!0);
              if (IO && Hu(HO)) return;
              if (!MO) return;
              const kO = OO.dailyDrop;
              if (null !== kO && HO.dailyDrop && "toast" === bI.b.daily_drop_ingame_v1 && DO >= 18e4 && "ready" === (null === (SO = (0, Ou.j)(kO, TO)) || void 0 === SO ? void 0 : SO.kind) && KO.g.getItem(Su) !== kO.collected.length && (0, Du.m)()) return KO.g.setItem(Su, kO.collected.length), (0, Ou.q)("daily_drop.shown", "toast"), void cI.g.showInGamePrompt("dailyDrop");
              if (DO < 6e5) return;
              const aO = HO.signIn && IO && (0, GI.d)("signIn");
              aO && (0, Du.r)("save_prompt_where_v1"), aO && "in_game" === uO && (0, Du.i)("signIn", "in_game") ? cI.g.showInGamePrompt("signIn") : HO.appDownload && !aO && ((0, Du.r)("app_prompt_ingame_v1"), "in_game" === bI.b.app_prompt_ingame_v1 && (0, Du.i)("appDownload", "in_game") && cI.g.showInGamePrompt("appDownload"))
            }(DO.current, TO, OO >= 2, MO)
        }), 1e3);
        return () => {
          clearInterval(MO)
        }
      }), []), (0, SO.useEffect)((() => (0, Tu.f)()), []);
      const [HO, IO] = (0, SO.useState)(Du.I);
      return (0, SO.useEffect)((() => (IO((0, Du.I)()), (0, Du.Q)((() => {
        IO((0, Du.I)())
      })))), []), !HO || OO.isLoggedIn() ? null : (0, QO.jsx)(ku, {})
    }

    function uu(OO) {
      const DO = (0, SO.useRef)(null),
        MO = !(0, yH.f)();
      (0, SO.useEffect)((() => (0, yH.k)((() => {
        DO.current = null
      }))), []), (0, SO.useEffect)((() => {
        var TO;
        MO && null !== OO && !0 === (null === (TO = DO.current) || void 0 === TO ? void 0 : TO.own) && OO < DO.current.value && (0, Du.M)(Date.now()), DO.current = null === OO ? null : {
          value: OO,
          own: MO
        }
      }), [OO, MO])
    }

    function ku() {
      const {
        t: OO
      } = (0, UO.E)(), {
        menuStack: DO,
        isTouchScreen: MO
      } = (0, CO.n)(["menuStack", "isTouchScreen"]), TO = DO.length > 0;
      if (TO && MO) return null;
      const SO = (0, QO.jsxs)("div", {
        className: TO ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, QO.jsxs)(KS.m, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, Du.n)() && (0, Du.U)("prompt.accept", "hud", "signIn"), (0, Mu.m)("hud")
          },
          children: [(0, QO.jsx)(dO.b, {
            name: "shield"
          }), OO("savePrompt:chip")]
        }), (0, QO.jsx)(KS.X, {
          className: "SaveProgressChipClose",
          ariaLabel: OO("savePrompt:close"),
          onClick: () => {
            (0, Du.U)("prompt.dismiss", "hud", "signIn"), (0, Du.$)(!1)
          },
          children: (0, QO.jsx)(dO.b, {
            name: "xmark"
          })
        })]
      });
      return TO ? (0, VI.createPortal)(SO, document.body) : SO
    }
    var au = MO(2736);
    const Qu = (0, SO.memo)((function(OO) {
        let {
          durationMs: DO,
          endsAtMs: MO
        } = OO;
        const [, TO] = (0, SO.useReducer)((OO => OO + 1), 0), HO = null === MO ? DO : Math.max(MO - Date.now(), 0);
        return (0, SO.useEffect)((() => {
          if (null === MO || HO <= 0) return;
          const OO = setTimeout(TO, HO - 1e3 * (Math.ceil(HO / 1e3) - 1));
          return () => {
            clearTimeout(OO)
          }
        })), (0, QO.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, FO.lb)(HO)
        })
      })),
      Lu = (0, SO.memo)((function() {
        const OO = (0, vO.i)("localEffects");
        return (0, QO.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(OO).map((OO => {
            let [DO, {
              icon: MO,
              displayName: TO,
              durationMs: SO,
              endsAtMs: HO,
              level: uO
            }] = OO;
            return (0, QO.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, QO.jsx)(au.b, {
                icon: MO,
                className: "EffectInfoIcon"
              }), (0, QO.jsxs)("div", {
                className: IO()("EffectInfoRightSide", {
                  Untimed: null === SO
                }),
                children: [(0, QO.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, QO.jsx)(aO.d, {
                    text: null !== TO && void 0 !== TO ? TO : DO,
                    className: "EffectInfoName SmallTextBold"
                  }), uO > 1 && (0, QO.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, FO.R)(uO)
                  })]
                }), null !== SO && (0, QO.jsx)(Qu, {
                  durationMs: SO,
                  endsAtMs: HO
                })]
              })]
            }, DO)
          })), (0, QO.jsx)(zS.e, {
            placement: "bottomLeft"
          })]
        })
      }));
    var gu = MO(2828),
      zu = MO(6977);

    function Eu(OO) {
      let {
        className: DO,
        style: MO,
        vw: TO,
        maxPx: SO,
        children: HO
      } = OO;
      console.assert("number" === typeof TO && "number" === typeof SO, "vw and maxPx passed to Text must be numbers");
      const IO = window.innerWidth * (TO / 100) > SO ? `${SO}px` : `${TO}vw`;
      return (0, QO.jsx)("div", {
        className: DO,
        style: {
          ...MO,
          fontSize: IO
        },
        children: HO
      })
    }
    var Pu = MO(42129);

    function xu(OO) {
      let {
        tasks: DO,
        lastDisplayedTasks: MO
      } = OO;
      return (0, QO.jsx)(QO.Fragment, {
        children: Object.keys(DO).map((OO => (0, QO.jsx)(Xu, {
          task: DO[OO],
          lastDisplayedAs: MO[OO]
        }, DO[OO].text)))
      })
    }

    function Xu(OO) {
      let {
        task: DO,
        lastDisplayedAs: MO
      } = OO;
      const [TO, HO] = (0, SO.useState)(null !== MO && void 0 !== MO && MO.progress ? MO.progress / DO.goal : 0), [IO, uO] = (0, SO.useState)(!1), [kO, aO] = (0, SO.useState)(DO.claimed || !1);
      return (0, SO.useEffect)((() => {
        HO(DO.progress / DO.goal)
      }), [DO.progress, DO.goal]), kO ? null : (0, QO.jsxs)("div", {
        className: "Task",
        children: [(0, QO.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, QO.jsx)(Eu, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: DO.text
          })
        }), DO.progress < DO.goal ? (0, QO.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== TO ? (0, QO.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * TO + "%"
            }
          }) : null, (0, QO.jsx)("div", {
            className: "TaskProgressText",
            children: `${DO.progress}/${DO.goal}`
          })]
        }) : (0, QO.jsx)(KS.m, {
          className: "ClaimRewardButton",
          onClick: () => {
            uO(!0)
          },
          children: (0, QO.jsx)(Eu, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), IO ? (0, QO.jsx)(pu, {
          task: DO,
          close: () => {
            DO.claimed = !0, aO(!0), uO(!1)
          }
        }) : null]
      })
    }

    function pu(OO) {
      let {
        task: DO,
        close: MO
      } = OO;
      const [TO, HO] = (0, SO.useState)({}), [IO, uO] = (0, SO.useState)("closed");
      (0, SO.useEffect)((() => {
        let OO;
        return "animStart" === IO && (OO = setTimeout((() => {
          uO("animEnd")
        }), 700)), () => {
          clearTimeout(OO)
        }
      }), [IO]), (0, Pu.b)((() => {
        EO.gameBridge.send("completeTask", DO.text)
      }));
      const kO = (0, ZO.i)("currencyAmounts");
      return (0, QO.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === IO)
            if (0 === DO.rewards.length) MO(), EO.gameBridge.send("completeTask", DO.text);
            else {
              const OO = {
                ...RS.c.get("currencyAmounts")
              };
              for (const DO in TO) OO[DO] = {
                ...OO[DO],
                amount: OO[DO].amount + TO[DO]
              };
              RS.c.apply({
                currencyAmounts: OO
              }), uO("closed")
            }
          else "closed" === IO && (HO(DO.rewards.pop()), uO("animStart"))
        },
        children: [(0, QO.jsx)("img", {
          className: "Chest",
          alt: "closed" !== IO ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==IO?"open":"closed"}.png`
        }), (0, QO.jsx)("div", {
          className: "Rewards",
          children: "closed" !== IO ? Object.keys(TO).map((OO => {
            const DO = null === kO || void 0 === kO ? void 0 : kO[OO];
            return !DO || DO.hidden ? null : (0, QO.jsxs)("div", {
              className: "Reward",
              children: [(0, QO.jsx)(dO.b, {
                name: DO.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: DO.iconColour
                }
              }), (0, QO.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === IO ? 0 : TO[OO]
              })]
            }, OO)
          })) : null
        }), "animStart" === IO ? (0, QO.jsx)(wu, {}) : null, (0, QO.jsx)("div", {
          className: "ChestsLeft",
          children: DO.rewards.length
        })]
      })
    }

    function wu() {
      const [OO, DO] = (0, SO.useState)(0);
      (0, SO.useEffect)((() => {
        DO(1)
      }), []);
      return (0, QO.jsx)(QO.Fragment, {
        children: Array.from({
          length: 40
        }).map(((DO, MO) => (0, QO.jsx)(dO.b, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * OO * Math.cos(MO / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * OO * Math.sin(MO / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === OO ? 1 : 0
          }
        }, MO)))
      })
    }

    function Cu() {
      setTimeout((() => {
        const OO = new Image,
          DO = new Image;
        OO.src = "/textures/miscImages/Treasure Chest open.png", DO.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    CO.e.get("requiredLibrariesLoaded") ? Cu() : zO.k.subscribe("requiredLibrariesLoaded", Cu);
    var Zu = MO(5173),
      Ku = MO(1951);

    function Uu(OO) {
      var DO, MO;
      let {
        byId: TO,
        localId: SO
      } = OO;
      return null === SO ? null : null !== (DO = null === (MO = TO[SO]) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : null
    }

    function su(OO) {
      let {
        lbStats: DO,
        storedState: MO = {}
      } = OO;
      const {
        userContext: TO
      } = (0, pO.d)(), HO = (0, vO.e)("players", Uu), [IO, uO] = (0, SO.useState)(MO.selectedCat || (null === DO || void 0 === DO ? void 0 : DO[0]) || null), [LO, gO] = (0, SO.useState)(MO.selectedTimeframe || "Today"), [zO, PO] = (0, SO.useState)(null);
      (0, SO.useEffect)((() => {
        null === IO && null !== DO && DO.length > 0 && uO(DO[0])
      }), [DO, IO]);
      const [xO, XO] = (0, SO.useState)(MO.seeingTop || !1), [wO, CO] = (0, SO.useState)(!1), ZO = (0, SO.useRef)(null), KO = (0, SO.useCallback)((() => {
        null !== IO && null !== LO && (ZO.current = {
          category: IO.value,
          timeframe: LO,
          seeTop: xO
        }, EO.gameBridge.send("requestLeaderboard", {
          category: IO.value,
          timeframe: LO,
          seeTop: xO
        }), sO(!0), eO && yO(null))
      }), [IO, LO, MO, xO]);
      (0, SO.useEffect)((() => {
        KO(), MO.selectedCat = IO, MO.selectedTimeframe = LO, MO.seeingTop = xO
      }), [IO, LO, MO, xO, KO]), (0, SO.useEffect)((() => {
        if ((null === zO || void 0 === zO ? void 0 : zO.length) > 0)
          if (xO) xO && CO(null === AO(zO));
          else {
            for (const OO of zO)
              if (1 === OO.place) return void CO(!1);
            CO(!0)
          }
      }), [zO, xO]), (0, kO.f)("leaderboardResponse", (OO => {
        let {
          category: DO,
          timeframe: MO,
          seeTop: TO,
          data: SO
        } = OO;
        const HO = ZO.current;
        DO === (null === HO || void 0 === HO ? void 0 : HO.category) && MO === HO.timeframe && TO === HO.seeTop && (PO(SO), sO(!1))
      }));
      const [UO, sO] = (0, SO.useState)(!0);

      function AO(OO) {
        const DO = Uu(EO.gameBridge.latest("players"));
        for (let MO = 0; MO < OO.length; MO++)
          if (OO[MO].name === DO) return OO[MO].place;
        return null
      }
      const [RO, jO] = (0, SO.useState)(!1), [eO, yO] = (0, SO.useState)(null);
      (0, SO.useEffect)((() => {
        if (zO && !RO) {
          const OO = AO(zO);
          null !== OO && OO < (MO.lastSeenPlayerPlace || 0) && yO(MO.lastSeenPlayerPlace - OO), jO(!0)
        }
      }), [zO, MO, RO]), (0, SO.useEffect)((() => () => {
        (null === zO || void 0 === zO ? void 0 : zO.length) > 0 && (MO.lastSeenPlayerPlace = AO(zO))
      }), [zO, MO]);
      const iO = (0, SO.useRef)(null),
        [YO, WO] = (0, SO.useState)(void 0);
      return (0, SO.useEffect)((() => {
        var OO, DO;
        YO !== (null === (OO = iO.current) || void 0 === OO ? void 0 : OO.offsetHeight) && WO(null === (DO = iO.current) || void 0 === DO ? void 0 : DO.offsetHeight)
      })), TO.isLoggedIn() ? (0, QO.jsxs)(QO.Fragment, {
        children: [(0, QO.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, QO.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, QO.jsx)(Zu.d, {
              options: DO.map((OO => ({
                label: OO.label,
                value: OO.value
              }))),
              value: IO,
              onChange: OO => {
                uO(OO)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, QO.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, QO.jsx)(Zu.d, {
              options: FO.Wc.map((OO => ({
                value: OO,
                label: OO,
                className: "LBDropdownMenuItem"
              }))),
              value: LO,
              onChange: OO => {
                gO(OO.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), wO ? (0, QO.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              XO(!xO)
            },
            children: xO ? "See Yourself" : "See Top"
          }) : null]
        }), (0, QO.jsx)("div", {
          className: "LBTableWrapper",
          children: UO ? (0, QO.jsx)("div", {
            className: "LoaderContainer",
            children: (0, QO.jsx)(Ku.c, {})
          }) : null === eO ? (0, QO.jsx)(QO.Fragment, {
            children: (0, QO.jsxs)("table", {
              className: "LBTable",
              children: [(0, QO.jsx)("thead", {
                className: "LBTableTHead",
                ref: iO,
                children: (0, QO.jsxs)("tr", {
                  children: [(0, QO.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, QO.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, QO.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: IO.label.toUpperCase()
                  })]
                })
              }), (0, QO.jsx)("tbody", {
                children: zO.map((OO => (0, QO.jsxs)("tr", {
                  className: "LBTableTR " + (OO.name === HO ? "LBTableTRYou" : ""),
                  children: [(0, QO.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${OO.place}`
                  }), (0, QO.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, QO.jsx)(aO.d, {
                      text: [{
                        entityName: OO.name
                      }]
                    })
                  }), (0, QO.jsx)("td", {
                    className: "LBTableTD",
                    children: OO.stat
                  })]
                }, OO.place)))
              })]
            })
          }) : (0, QO.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              yO(null)
            },
            children: (0, QO.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, QO.jsx)("div", {
                className: "TriangleUp"
              }), (0, QO.jsx)("div", {
                className: "LBIncreaseText",
                children: `${eO} Place${eO>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, QO.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, QO.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, QO.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var Au = MO(4396);
    const Ru = (0, SO.memo)((function(OO) {
      let {
        show: DO,
        onClose: MO
      } = OO;
      (0, jO.b)();
      const TO = (0, ZO.i)("_tasks"),
        HO = (0, ZO.i)("_availableLeaderboards"),
        [IO, uO] = (0, SO.useState)({});
      TO && Object.keys(TO).length > 0 && 0 === Object.keys(IO).length && uO(TO);
      const [kO] = (0, SO.useState)({
        tasks: {},
        leaderboard: {}
      }), aO = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!TO && Object.keys(TO).length > 0,
          content: (0, QO.jsx)(xu, {
            tasks: TO,
            lastDisplayedTasks: IO
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === HO || void 0 === HO ? void 0 : HO.length) > 0,
          content: (0, QO.jsx)(su, {
            lbStats: HO,
            storedState: kO.leaderboard
          })
        }
      };

      function LO() {
        for (const OO in aO)
          if (aO[OO].getIsDefined()) return OO;
        return null
      }
      const [gO, zO] = (0, SO.useState)(LO());

      function EO() {
        uO({
          ...TO
        }), MO()
      }(0, SO.useEffect)((() => {
        gO || zO(LO())
      }), [LO()]), (0, zu.d)(!0, gO && DO), (0, SO.useEffect)((() => {
        DO && !gO && (console.log("CLOSE"), EO())
      }), [DO, gO]);
      const [PO, xO] = (0, SO.useState)(!1);
      return (0, SO.useEffect)((() => {
        DO && gO && !PO && xO(!0)
      }), [DO, PO, gO]), (0, SO.useEffect)((() => {
        !PO && TO && "tasks" !== gO && zO("tasks")
      }), [PO, TO, gO]), (0, QO.jsx)(QO.Fragment, {
        children: gO ? (0, QO.jsx)(sS.d, {
          className: "RetentionFeaturesWrapper",
          show: DO,
          children: (0, QO.jsxs)(pS.b, {
            close: EO,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, QO.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, QO.jsx)(eu, {}), (0, QO.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, QO.jsx)(ju, {
                  setCategory: zO,
                  menuCategories: aO,
                  selectedCat: gO
                }), (0, QO.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: aO[gO].content
                })]
              })]
            }), (0, QO.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: HM.featureFlags.useDiscord && (0, QO.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, QO.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, QO.jsx)(yu, {
                    tasks: TO
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function ju(OO) {
      let {
        selectedCat: DO,
        setCategory: MO,
        menuCategories: TO
      } = OO;
      return (0, QO.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(TO).map((OO => TO[OO].getIsDefined() ? (0, QO.jsx)(CS.b, {
          level: 2,
          className: "MenuHeaderCategory " + (OO === DO ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            MO(OO)
          },
          children: TO[OO].Title
        }, OO) : null))
      })
    }

    function eu() {
      const OO = (0, ZO.i)("currencyAmounts");
      return (0, QO.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== OO && void 0 !== OO ? OO : {}).map((DO => {
          const MO = OO[DO];
          return MO.hidden ? null : (0, QO.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, QO.jsx)(dO.b, {
              name: MO.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: MO.iconColour
              }
            }), (0, QO.jsx)("div", {
              className: "UiCurrencyAmount",
              children: MO.amount
            })]
          }, DO)
        }))
      })
    }

    function yu(OO) {
      let {
        tasks: DO
      } = OO;
      return (0, QO.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          KO.g.setItem("DiscordPressed", !0), EO.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, Au.e)("discord_visit"), "joinDiscord" in DO && zO.k.kL("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, QO.jsx)(dO.b, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, QO.jsx)(gu.c, {})]
      })
    }
    var iu = MO(38822),
      Yu = MO(7078),
      Wu = MO(662),
      fu = MO(1525),
      Nu = MO(5438),
      lu = MO(3020),
      du = MO(3119),
      qu = MO(2665),
      hu = MO(1548),
      ru = MO(42133),
      cu = MO(42138),
      Ju = MO(42147),
      Bu = MO(42152),
      mu = MO(42160),
      Fu = MO(5319);

    function tu(OO) {
      let {
        playersHere: DO,
        exclude: MO,
        GK: TO
      } = OO;
      const {
        t: HO
      } = (0, UO.E)(), IO = (0, Fu.i)(Fu.g), [uO, kO] = (0, SO.useState)([]), aO = [], LO = (OO, DO) => {
        const TO = [...MO, ...aO.map((OO => OO.player.name))];
        aO.length < 3 && !(0, cu.h)(TO, OO.name) && aO.push({
          player: OO,
          status: DO
        })
      };
      for (const SO of DO) LO((0, mu.i)(SO.name, SO.cosmetics, SO.ranks), HO("worldSocial:inThisWorld"));
      if ("loaded" === IO.state.status)
        for (const SO of IO.state.recentPlayers) SO.preview.name && !SO.preview.isError && LO({
          ...SO.preview,
          location: {
            status: "offline"
          }
        }, HO("worldSocial:playedWithYou"));
      const gO = OO => {
        kO((DO => [...DO, OO])), TO(OO).finally((() => {
          kO((DO => DO.filter((DO => DO !== OO))))
        }))
      };
      return (0, QO.jsx)(QO.Fragment, {
        children: aO.map(((OO, DO) => {
          let {
            player: MO,
            status: TO
          } = OO;
          return (0, QO.jsx)(mu.f, {
            zIndex: aO.length - DO,
            player: MO,
            status: TO,
            onSendFriendRequest: () => {
              gO(MO.name)
            },
            actions: (0, QO.jsx)(lO.d, {
              tooltipInner: (0, QO.jsx)(QO.Fragment, {
                children: HO("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, QO.jsx)(KS.f, {
                className: "FriendRequestButton",
                disabled: uO.includes(MO.name),
                ariaLabel: `${HO("recentPlayers:addFriend")} ${MO.name}`,
                onClick: () => {
                  gO(MO.name)
                },
                children: (0, QO.jsx)(dO.b, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${MO.name}`)
        }))
      })
    }
    var ou = MO(42173),
      vu = MO(3031),
      Vu = MO(372),
      bu = MO(7060);
    const Gu = ["auto", "auto_existing"];

    function nu(OO) {
      return Gu.includes(OO)
    }

    function Ok(OO, DO) {
      const MO = (0, Vu.nb)(OO);
      return null !== DO && (0, Vu.nb)(DO) === MO || (0, bu.d)().some((OO => (0, Vu.nb)(OO.name) === MO))
    }
    const Dk = new Set;

    function Mk(OO) {
      return `worldSocialSeen:${OO}`
    }

    function Tk(OO) {
      return !OO || Dk.has(OO) || !0 === KO.g.getItem(Mk(OO))
    }

    function Sk(OO) {
      OO && !Dk.has(OO) && (Dk.add(OO), KO.g.setItem(Mk(OO), !0))
    }
    var Hk = MO(4248),
      Ik = MO(4256);

    function uk(OO) {
      let {
        show: DO,
        onClose: MO,
        opener: TO
      } = OO;
      const {
        lobbyName: HO,
        shownLobbyName: IO
      } = (0, vO.i)("connectedGame");
      return (0, SO.useEffect)((() => {
        DO && (0, yT.reportAnalyticsClick)({
          id: "world_social.open",
          value: TO
        })
      }), [DO]), (0, QO.jsx)(pS.b, {
        show: DO && null !== HO,
        close: MO,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== TO,
        children: DO && null !== HO && (0, QO.jsx)(kk, {
          lobbyName: HO,
          worldCode: null !== IO && void 0 !== IO ? IO : HO,
          onClose: MO
        }, HO)
      })
    }

    function kk(OO) {
      var DO;
      let {
        lobbyName: MO,
        worldCode: TO,
        onClose: HO
      } = OO;
      const {
        t: IO
      } = (0, UO.E)(), uO = (0, SO.useRef)(null), {
        settings: kO,
        loading: aO,
        answered: LO,
        change: gO,
        retry: zO
      } = (0, ru.k)(MO), EO = (0, rI.l)(), PO = (0, vO.i)("players"), xO = (0, vO.i)("hiddenPlayerNames"), [XO, wO] = (0, SO.useState)([]), [CO, ZO] = (0, SO.useState)([]), [KO, sO] = (0, SO.useState)(!1), AO = (0, Hk.b)(), RO = (0, SO.useMemo)((() => {
        var OO, DO;
        const MO = null === PO.localId ? null : null !== (OO = null === (DO = PO.byId[PO.localId]) || void 0 === DO ? void 0 : DO.name) && void 0 !== OO ? OO : null;
        return PO.ids.flatMap((OO => {
          const DO = PO.byId[OO];
          return null !== DO && void 0 !== DO && DO.name && DO.name !== MO ? [{
            name: DO.name,
            cosmetics: DO.cosmetics,
            ranks: DO.ranks
          }] : []
        }))
      }), [PO]), jO = (0, SO.useMemo)((() => (0, cu.g)(EO.friends, MO, RO.map((OO => OO.name)))), [EO.friends, MO, RO]), eO = HM.featureFlags.canSeeRealPlayerNames ? RO.filter((OO => null === (0, hu.d)(OO.name, xO))) : [], yO = null !== kO && void 0 !== kO && kO.canManage ? kO : null, iO = null !== yO, YO = null !== (DO = null === kO || void 0 === kO ? void 0 : kO.visibility) && void 0 !== DO ? DO : null, WO = "whitelist" === (null === yO || void 0 === yO ? void 0 : yO.visibility), fO = "private" === YO || "whitelist" === YO && !iO, {
        userContext: NO
      } = (0, pO.d)();
      (0, SO.useEffect)((() => {
        iO && Ok(MO, NO.getPersonalWorldLobbyName()) && Sk(NO.whamm)
      }), [iO, MO, NO]);
      const qO = fO ? IO("whitelist" === YO ? "socialBar:inviteWorldManagersOnly" : iO ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        hO = null === qO;
      (0, SO.useEffect)((() => fO ? void 0 : cI.g.quietFriendAdded()), [fO]), (0, SO.useEffect)((() => cI.g.quietFriendRequests()), []);
      const rO = (0, SO.useRef)(!1);
      (0, SO.useEffect)((() => {
        const OO = uO.current,
          DO = !rO.current;
        rO.current = !0;
        const MO = null === document.activeElement || document.activeElement === document.body;
        null !== OO && void 0 !== OO && OO.contains(document.activeElement) || !DO && !MO || (0, AM.d)() || null === OO || void 0 === OO || OO.focus({
          preventScroll: !0
        })
      }), [hO]), (0, SO.useEffect)((() => {
        const OO = OO => {
          "Escape" !== OO.key || null !== document.activeElement && document.activeElement !== document.body || HO()
        };
        return document.addEventListener("keydown", OO), () => {
          document.removeEventListener("keydown", OO)
        }
      }), [HO]);
      const cO = null === kO && !LO,
        JO = (aO || EO.loading) && 0 === EO.friends.length,
        BO = EO.friends.flatMap((OO => OO.name ? [OO.name] : [])),
        mO = XO.filter((OO => !(0, cu.h)(BO, OO))),
        FO = jO.length + 3,
        tO = mO.length + FO,
        oO = KO ? EO.requests : EO.requests.slice(0, 1),
        VO = async function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const MO of (0, cu.i)(OO, Yu.K)) {
            if (!await gO({
                whitelistAdd: MO
              }, (OO => (0, cu.n)(OO, MO, !0)), {
                quiet: DO
              })) return !1
          }
          return !0
        }, bO = OO => {
          if (WO && yO) return {
            on: (0, cu.h)(yO.whitelist, OO),
            onChange: DO => {
              (0, yT.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: DO ? "on" : "off"
              }), gO(DO ? {
                whitelistAdd: [OO]
              } : {
                whitelistRemove: OO
              }, (MO => (0, cu.n)(MO, [OO], DO)))
            }
          }
        }, GO = async (OO, DO) => {
          (0, yT.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: DO
          });
          const MO = await (0, du.k)(OO, "world_social");
          return (0, du.e)(MO, OO, {
            announceSent: !1
          }), "failed" !== MO.kind && ("sent" === MO.kind && wO((DO => (0, cu.h)(DO, OO) ? DO : [...DO, OO])), WO && await VO([OO]), !0)
        };
      return (0, QO.jsxs)(CS.b, {
        level: 3,
        surface: "panel",
        ref: uO,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: OO => {
          OO.target === OO.currentTarget && " " === OO.key && OO.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, QO.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, QO.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: IO("worldSocial:title")
          }), (0, QO.jsx)(KS.k, {
            className: "WorldSocialClose",
            onClick: HO
          })]
        }), cO && (0, QO.jsx)("div", {
          className: "WorldSocialLoading",
          children: (0, QO.jsx)(Ku.c, {})
        }), !cO && (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)(Ju.e, {
            worldCode: TO,
            message: qO,
            discordInvite: (0, iS.isDiscordClient)()
          }), null === kO && !aO && (0, QO.jsx)("button", {
            type: "button",
            className: "WorldSocialLoadFailed",
            onClick: zO,
            children: IO("worldSocial:loadFailed")
          }), iO && null !== YO && (0, QO.jsx)(Bu.e, {
            visibility: YO,
            onPick: OO => {
              (async OO => {
                if (OO === YO) return;
                (0, yT.reportAnalyticsClick)({
                  id: "world_social.set_mode",
                  value: OO
                });
                const DO = [...vu.g.getRecentlyInvited(MO), ...CO],
                  TO = "whitelist" === OO && kO ? (0, cu.f)(jO, DO, kO.whitelist) : [];
                await gO({
                  setVisibility: OO
                }, (DO => ({
                  ...DO,
                  visibility: OO
                }))) && await VO(TO)
              })(OO)
            }
          }), EO.requests.length > 0 && (0, QO.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, QO.jsx)(Nu.d, {
              label: (0, QO.jsxs)(QO.Fragment, {
                children: [(0, QO.jsx)(dO.b, {
                  name: qu.f
                }), " ", IO("socialBar:requests")]
              }),
              meta: (0, QO.jsxs)(QO.Fragment, {
                children: [EO.requests.length, EO.requests.length === fu.o && (0, QO.jsx)("span", {
                  className: "SocialSectionTitleLimit",
                  children: IO("socialBar:limitReached")
                }), !KO && EO.requests.length > 1 && (0, QO.jsx)("button", {
                  type: "button",
                  className: "WorldSocialMoreRequests",
                  onClick: () => {
                    sO(!0)
                  },
                  children: IO("worldSocial:moreRequests", {
                    count: EO.requests.length - 1
                  })
                })]
              })
            }), (0, QO.jsx)("div", {
              className: "PlayerRows",
              children: oO.map(((OO, DO) => (0, QO.jsx)(mu.f, {
                zIndex: oO.length - DO,
                player: OO,
                actions: (0, QO.jsxs)(QO.Fragment, {
                  children: [(0, QO.jsx)(lO.d, {
                    tooltipInner: (0, QO.jsx)(QO.Fragment, {
                      children: IO("general:accept")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, QO.jsx)(KS.f, {
                      className: "FriendRequestButton",
                      ariaLabel: `${IO("general:accept")} ${OO.name}`,
                      analyticsClick: {
                        id: "social.accept_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, du.i)(OO.name, !0, {
                          source: "world_social"
                        })
                      },
                      children: (0, QO.jsx)(dO.b, {
                        name: "check"
                      })
                    })
                  }), (0, QO.jsx)(lO.d, {
                    tooltipInner: (0, QO.jsx)(QO.Fragment, {
                      children: IO("general:decline")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, QO.jsx)(KS.i, {
                      className: "FriendRequestButton",
                      ariaLabel: `${IO("general:decline")} ${OO.name}`,
                      analyticsClick: {
                        id: "social.decline_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, du.i)(OO.name, !1, {
                          source: "world_social"
                        })
                      },
                      children: (0, QO.jsx)(dO.b, {
                        name: "xmark"
                      })
                    })
                  })]
                })
              }, `incoming:${OO.name}`)))
            })]
          }), (0, QO.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, QO.jsx)(Nu.d, {
              label: (0, QO.jsxs)(QO.Fragment, {
                children: [(0, QO.jsx)(dO.b, {
                  name: qu.c
                }), " ", IO("socialBar:friends")]
              }),
              meta: EO.loaded && !fO ? EO.friends.length : void 0
            }), (0, QO.jsx)(ou.d, {
              label: IO("socialBar:sendRequest"),
              icon: "user-plus",
              placeholder: IO("worldSocial:addFriendPlaceholder"),
              onSubmit: async OO => await GO(OO, "field") ? {
                ok: !0
              } : {
                ok: !1,
                error: null
              }
            }), JO && (0, QO.jsx)("div", {
              className: "WorldSocialLoading",
              children: (0, QO.jsx)(Ku.c, {})
            }), !JO && (0, QO.jsxs)(QO.Fragment, {
              children: [(0, QO.jsxs)("div", {
                className: "PlayerRows",
                children: [mO.map(((OO, DO) => (0, QO.jsx)(mu.f, {
                  zIndex: tO - DO,
                  player: (0, mu.i)(OO, null),
                  status: IO("worldSocial:requestSent"),
                  fL: bO(OO)
                }, `request:${OO}`))), !fO && jO.map(((OO, DO) => (0, QO.jsx)(mu.c, {
                  zIndex: FO - DO,
                  row: OO,
                  fL: bO(OO.friend.name),
                  canInvite: (0, cu.b)(kO) && "here" !== OO.place,
                  invited: CO.includes(OO.friend.name),
                  onInvite: () => {
                    (async OO => {
                      (0, yT.reportAnalyticsClick)({
                        id: "world_social.invite",
                        value: "friend"
                      });
                      const DO = () => {
                        ZO((DO => DO.filter((DO => DO !== OO))))
                      };
                      ZO((DO => [...DO, OO]));
                      const TO = (0, cu.m)(kO, OO);
                      if ("none" !== TO) {
                        const MO = VO([OO], "quiet" === TO);
                        if ("required" === TO && !await MO) return void DO()
                      }
                      await (0, lu.l)(OO, "game", {
                        announceSent: !1,
                        source: "world_social"
                      }) ? (vu.g.record(MO, OO), setTimeout(DO, Wu.u)) : DO()
                    })(OO.friend.name)
                  }
                }, OO.friend.name))), EO.loaded && 0 === EO.friends.length && (0, QO.jsx)(tu, {
                  playersHere: eO,
                  exclude: XO,
                  GK: OO => GO(OO, "suggestion")
                })]
              }), WO && EO.loaded && 0 === EO.friends.length && 0 === mO.length && (0, QO.jsx)("div", {
                className: "WorldSocialEmpty",
                children: IO("worldSocial:whitelistNoFriends")
              })]
            })]
          })]
        }), AO && (0, QO.jsxs)(KS.X, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, Ik.h)({
              page: "players",
              source: "invite_popup"
            }), HO()
          },
          children: [(0, QO.jsx)(dO.b, {
            name: "users-gear"
          }), " ", IO("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var ak = MO(4275);

    function Qk(OO) {
      let {
        show: DO,
        onClose: MO,
        option: TO
      } = OO;
      const HO = (0, vO.e)("connectedGame", (OO => (0, ak.d)(OO) ? OO.lobbyName : null));
      return function(OO) {
        const {
          gameEntrySource: DO,
          loadingOverlayVisible: MO
        } = (0, CO.n)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: TO
        } = (0, pO.d)(), HO = (0, vO.i)("localPlayerAlive"), IO = (0, vO.e)("players", (OO => null !== OO.localId && void 0 !== OO.byId[OO.localId])), uO = (0, xO.l)(), kO = (0, SO.useRef)(null), aO = (0, SO.useRef)(null), QO = "worldCreation" === DO, LO = TO.whamm, gO = TO.getPersonalWorldLobbyName();
        (0, SO.useEffect)((() => {
          var DO;
          null !== OO && (null === (DO = aO.current) || void 0 === DO ? void 0 : DO.lobbyName) !== OO && null !== Ek(OO, QO, LO, gO) && (aO.current = (0, ru.g)(OO))
        }), [QO, OO, LO, gO]), (0, SO.useEffect)((() => {
          if (null !== OO && (!MO && HO && IO)) return uO.whenShown((() => {
            var DO;
            const MO = kO.current === OO ? null : Ek(OO, QO, LO, gO);
            if (null === MO) return;
            const TO = (null === (DO = aO.current) || void 0 === DO ? void 0 : DO.lobbyName) === OO ? aO.current : (0, ru.g)(OO);
            aO.current = null, kO.current = OO,
              function(OO, DO, MO, TO) {
                const {
                  lobbyName: SO
                } = OO, HO = () => {
                  ! function(OO, DO) {
                    if (!wk()) return void DO(!0);
                    const MO = performance.now() + Xk;
                    let TO = 0;
                    const SO = () => {
                      TO = wk() ? 0 : TO + 1, TO >= 2 ? DO(!0) : !pk(OO) || performance.now() > MO ? DO(!1) : setTimeout(SO, xk)
                    };
                    setTimeout(SO, xk)
                  }(SO, (HO => {
                    var IO;
                    TO();
                    const uO = "auto_existing" === DO && Tk(MO);
                    HO && pk(SO) && !gk(SO) && !uO && (Pk(OO) ? zk(SO) : (zk(SO), Sk(MO), (0, ru.d)(OO), LD.i.toggleDialog("inviteLink", DO), "inviteLink" !== (null === (IO = LD.i.topDialog()) || void 0 === IO ? void 0 : IO.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === DO && !Pk(OO)) return void HO();
                OO.response.then((OO => {
                  if (!("error" in OO)) return OO.settings.canManage ? void HO() : (zk(SO), void TO());
                  TO()
                }))
              }(TO, MO, LO, (() => {
                kO.current === OO && (kO.current = null)
              }))
          }))
        }), [uO, QO, MO, OO, HO, IO, LO, gO])
      }(HO), (0, SO.useEffect)((() => {
        DO && null !== HO && zk(HO)
      }), [DO, HO]), null !== HO ? (0, QO.jsx)(uk, {
        show: DO,
        onClose: MO,
        opener: nu(TO) ? TO : "icon"
      }) : (0, QO.jsx)(iu.b, {
        show: DO,
        onClose: MO
      })
    }
    const Lk = new Set;

    function gk(OO) {
      return Lk.has(OO) || !!KO.i.getItem(`worldSocialShown:${OO}`)
    }

    function zk(OO) {
      Lk.add(OO), KO.i.setItem(`worldSocialShown:${OO}`, !0)
    }

    function Ek(OO, DO, MO, TO) {
      return gk(OO) ? null : function(OO) {
        let {
          justMade: DO,
          playerId: MO,
          lobbyName: TO,
          personalWorld: SO
        } = OO;
        return DO ? "auto" : !Tk(MO) && Ok(TO, SO) ? "auto_existing" : null
      }({
        justMade: DO,
        playerId: MO,
        lobbyName: OO,
        personalWorld: TO
      })
    }

    function Pk(OO) {
      let {
        answer: DO
      } = OO;
      return null !== DO && "settings" in DO && !DO.settings.canManage
    }
    const xk = 500,
      Xk = 3e4;

    function pk(OO) {
      return "inGame" === CO.e.get("gameState") && EO.gameBridge.latest("connectedGame").lobbyName === OO
    }

    function wk() {
      return (0, AM.d)() || CO.e.get("loadingOverlayVisible") || (0, uM.v)()
    }
    var Ck = MO(41313),
      Zk = MO(6067),
      Kk = MO(2573),
      Uk = MO(6065);

    function sk(OO, DO, MO) {
      return Uk.b.overridesTexture(OO) ? Uk.b.getTexture(OO, DO).url : MO
    }
    var Ak = MO(13921);
    const Rk = (OO, DO) => {
        (0, SO.useEffect)((() => {
          setTimeout((() => {
            OO && OO.current && OO.current.focus()
          }), 1)
        }), [DO])
      },
      jk = (0, SO.memo)((function(OO) {
        let {
          isInputActive: DO,
          onClose: MO,
          onChange: TO,
          textAreaRef: SO,
          fontSize: HO,
          lineHeight: IO,
          currText: uO
        } = OO;
        return (0, QO.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, QO.jsx)("img", {
            src: sk("board_full", Zk.k.BLOCK, Ak),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, QO.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: uO,
            ref: SO,
            style: {
              fontSize: `${HO}rem`,
              lineHeight: `${IO}rem`
            },
            onKeyDown: OO => {
              "Escape" !== OO.key && (OO.stopPropagation(), "Tab" === OO.key && function(OO) {
                OO.preventDefault();
                const DO = OO.target,
                  {
                    value: MO
                  } = DO;
                let TO = DO.selectionStart,
                  SO = DO.selectionEnd,
                  HO = MO.slice(TO, SO);
                if (!HO.includes("\n") && !OO.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; TO > 0 && "\n" !== MO[TO - 1];) TO--;
                const IO = "\n" === MO[SO - 1];
                IO && SO--;
                HO = MO.slice(TO, SO);
                const uO = HO.split("\n").map((DO => OO.shiftKey ? DO.replace(/^\t/, "") : "\t" + DO)).join("\n");
                if (OO.shiftKey && MO.slice(TO, SO) === uO) return;
                let {
                  selectionStart: kO
                } = DO;
                DO.setSelectionRange(TO, SO), kO > TO && (!OO.shiftKey || "\t" === HO[0]) && (kO += OO.shiftKey ? -1 : 1);
                SO = TO + uO.length + (IO ? 1 : 0), document.execCommand("insertText", !1, uO), DO.setSelectionRange(kO, SO)
              }(OO), (0, Kk.t)(OO.code) && MO())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: TO
          })]
        })
      }));

    function ek(OO) {
      return 1.3 * OO
    }
    const yk = (0, SO.memo)((function(OO) {
        let {
          show: DO,
          onOpen: MO,
          onClose: TO
        } = OO;
        const [HO, IO] = (0, SO.useState)(null), [uO, kO] = (0, SO.useState)(""), [aO, LO] = (0, SO.useState)(0), [gO, zO] = (0, SO.useState)(null), [PO, xO] = (0, SO.useState)({
          text: "",
          textSize: 0
        }), XO = (OO, DO) => gO ? (0, Ck.r)(OO, DO, gO.width, gO.height) : (0, Ck.j)(OO, DO), pO = OO => {
          kO(XO(uO, OO)), LO(OO), KO.g.setItem("lastBoardTextSize", OO)
        }, wO = () => {
          TO(), gO && uO === PO.text && aO === PO.textSize || EO.gameBridge.send("writeOnBoard", {
            pos: HO,
            text: uO,
            Iu: (0, Ck.y)(PO.text),
            textSize: aO
          })
        };
        (0, vO.b)("boardEditRequested", (OO => {
          var SO, HO;
          if (!HM.featureFlags.canSeePlayerWrittenText) return;
          if (null === OO) return IO(null), void(DO && TO());
          const {
            pos: uO,
            noticeboardSpan: aO,
            text: QO
          } = OO;
          IO(uO), zO(aO), kO(QO);
          const gO = null !== (SO = null !== (HO = OO.textSize) && void 0 !== HO ? HO : KO.g.getItem("lastBoardTextSize")) && void 0 !== SO ? SO : 0;
          LO(gO), xO({
            text: QO,
            textSize: gO
          }), KO.g.setItem("lastBoardTextSize", gO), MO()
        }));
        const CO = (0, SO.useRef)(null);
        Rk(CO, DO), (0, kM.t)(CO, {
          kind: "sign",
          submit: wO
        });
        const ZO = function(OO, DO) {
            const MO = Ck.b[OO];
            if (!DO) return MO.uiFontSize;
            const {
              numLines: TO,
              charsPerLine: SO
            } = (0, Ck.E)(DO.width, DO.height, OO);
            return MO.uiFontSize * Math.min(MO.charsPerLine / SO, MO.numLines / TO)
          }(aO, gO),
          UO = ek(ZO);
        return (0, QO.jsxs)(pS.b, {
          className: "WriteOnBoardBg",
          close: wO,
          escDoesExit: !0,
          show: DO,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, QO.jsx)(jk, {
            isInputActive: () => DO,
            onClose: wO,
            onChange: OO => {
              kO(XO(OO.target.value, aO))
            },
            textAreaRef: CO,
            fontSize: ZO,
            lineHeight: UO,
            currText: uO
          }), (0, QO.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, QO.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, QO.jsx)(KS.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                pO(0)
              },
              disabled: 0 === aO,
              children: "Small"
            }), (0, QO.jsx)(KS.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                pO(1)
              },
              disabled: 1 === aO,
              children: "Medium"
            }), (0, QO.jsx)(KS.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                pO(2)
              },
              disabled: 2 === aO,
              children: "Large"
            })]
          })]
        })
      })),
      ik = (0, SO.memo)((function(OO) {
        let {
          show: DO,
          onOpen: MO,
          onClose: TO
        } = OO;
        const [HO, IO] = (0, SO.useState)(""), uO = () => {
          TO(), EO.gameBridge.send("writeNameTag", HO)
        };
        (0, kO.f)("EditNameTag", (OO => {
          HM.featureFlags.canSeePlayerWrittenText && null !== OO && (IO(OO), MO())
        }));
        const aO = (0, SO.useRef)(null);
        Rk(aO, DO), (0, kM.t)(aO, {
          kind: "nameTag",
          submit: uO
        });
        const LO = Ck.S.nameTag.uiFontSize,
          gO = ek(LO);
        return (0, QO.jsxs)(pS.b, {
          className: "WriteOnBoardBg",
          close: uO,
          escDoesExit: !0,
          show: DO,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, QO.jsx)("div", {
            className: "NameTagTrim",
            children: (0, QO.jsx)(jk, {
              isInputActive: () => DO,
              onClose: uO,
              onChange: OO => {
                const DO = OO.target.value.replaceAll("\n", "");
                IO((0, Ck.u)(DO, "nameTag"))
              },
              textAreaRef: aO,
              fontSize: LO,
              lineHeight: gO,
              currText: HO
            })
          }), (0, QO.jsx)(KS.f, {
            onClick: uO,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var Yk = MO(706),
      Wk = MO(22029);

    function fk(OO, DO, MO, TO, SO) {
      const HO = (0, Yk.W)(OO);
      return HO[DO] = MO, {
        pages: HO,
        title: TO,
        published: SO
      }
    }
    class Nk {
      constructor(OO) {
        this.read = OO, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(OO) {
        this.clearTimer(), this.sentKey = JSON.stringify(OO), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(OO) {
        const DO = this.sentAt + 600 - Date.now();
        DO <= 0 ? this.sendIfChanged(OO) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), DO))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(OO) {
        this.clearTimer();
        const DO = JSON.stringify(OO);
        this.opening || DO === this.sentKey || (this.sentKey = DO, this.sentSinceOpen = !0, this.sentAt = Date.now(), EO.gameBridge.send("writeBook", OO))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const lk = (0, SO.memo)((function(OO) {
      let {
        show: DO,
        onOpen: MO,
        onClose: TO
      } = OO;
      const [HO, IO] = (0, SO.useState)(""), [uO, aO] = (0, SO.useState)(0), [LO, gO] = (0, SO.useState)(!1), [zO, EO] = (0, SO.useState)((0, Yk.W)([])), [PO, xO] = (0, SO.useState)("Title"), [XO, pO] = (0, SO.useState)(!0), wO = () => fk(zO, uO, HO, PO, !XO), CO = (0, SO.useRef)(wO), [ZO] = (0, SO.useState)((() => new Nk((() => CO.current()))));
      (0, SO.useLayoutEffect)((() => {
        CO.current = wO, ZO.rendered()
      })), (0, SO.useEffect)((() => {
        if (!DO) return;
        const OO = () => {
            "hidden" === document.visibilityState && ZO.saveNow()
          },
          MO = () => {
            ZO.saveNow()
          };
        return document.addEventListener("visibilitychange", OO), window.addEventListener("pagehide", MO), () => {
          document.removeEventListener("visibilitychange", OO), window.removeEventListener("pagehide", MO), ZO.saveNow()
        }
      }), [DO, ZO]);
      (0, kO.f)("gameConnectionResumed", (() => {
        ZO.resumed()
      })), (0, kO.f)("EditBook", (OO => {
        let {
          pages: DO,
          title: TO,
          isPublished: SO
        } = OO;
        var HO, uO;
        HM.featureFlags.canSeePlayerWrittenText && (null !== DO ? (ZO.opened(fk(DO, 0, null !== (HO = DO[0]) && void 0 !== HO ? HO : "", TO, SO)), EO(DO), IO(null !== (uO = DO[0]) && void 0 !== uO ? uO : ""), xO(TO), aO(0), gO(!1), pO(!SO), MO()) : EO((0, Yk.W)([])))
      }));
      const KO = (0, SO.useRef)(null),
        UO = (0, SO.useRef)(null);
      Rk(KO, DO), (0, kM.t)(KO, {
        kind: "book"
      }), (0, kM.t)(UO, {
        kind: "pI"
      });
      const sO = Ck.S.book.uiFontSize,
        AO = ek(sO),
        RO = OO => {
          LO && (zO[uO] = HO, gO(!1)), IO(zO[OO]), aO(OO)
        };
      return (0, QO.jsxs)(pS.b, {
        className: "WriteOnBoardBg",
        close: () => {
          ZO.saveNow(), TO()
        },
        escDoesExit: !0,
        show: DO,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, QO.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, QO.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: PO,
            ref: UO,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${AO}rem`
            },
            onKeyDown: OO => {
              XO && OO.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: OO => {
              let DO = OO.target.value;
              DO = (0, Ck.u)(DO, "pI"), xO(DO)
            },
            readOnly: !XO
          }), (0, QO.jsx)("img", {
            src: sk("book_page", Zk.k.ITEM, Wk),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, QO.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, QO.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: HO,
              ref: KO,
              style: {
                fontSize: `${sO}rem`,
                lineHeight: `${AO}rem`
              },
              onKeyDown: OO => {
                XO && OO.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: OO => {
                const DO = OO.target.value;
                IO((0, Ck.u)(DO, "book")), gO(!0)
              },
              readOnly: !XO
            })
          })]
        }), (0, QO.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, QO.jsx)(KS.f, {
            disabled: 0 === uO,
            onClick: () => {
              RO(uO - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, QO.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, QO.jsx)(KS.f, {
            disabled: 9 === uO,
            onClick: () => {
              RO(uO + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, QO.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, QO.jsx)(KS.f, {
            onClick: () => {
              pO(!XO), ZO.save({
                ...wO(),
                published: XO
              })
            },
            className: "BookNavButton",
            children: XO ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var dk = MO(4269),
      qk = MO(12493);

    function hk(OO) {
      let {
        show: DO,
        buttons: MO
      } = OO;
      const {
        t: TO
      } = (0, UO.E)(), HO = (0, SO.useRef)(null);
      return (0, SO.useEffect)((() => {
        var OO, MO;
        const TO = DO ? (0, dk.w)() : null;
        if (!TO || !(0, GO.m)()) return;
        const SO = (0, dk.m)().findIndex((OO => OO.id === TO));
        (0, qk.s)(null !== (OO = null === (MO = HO.current) || void 0 === MO ? void 0 : MO.children[SO]) && void 0 !== OO ? OO : null)
      }), [DO]), 0 === MO.length ? null : (0, QO.jsx)("div", {
        ref: HO,
        className: "ClientGameInventoryButtons",
        onPointerDown: OO => {
          OO.stopPropagation()
        },
        onPointerUp: OO => {
          OO.stopPropagation()
        },
        children: MO.map((OO => {
          const DO = TO(OO.labelKey);
          return (0, QO.jsxs)(KS.m, {
            className: OO.className,
            disabled: OO.disabled,
            onClick: () => {
              (0, dk.s)(OO)
            },
            ariaLabel: OO.iconOnly ? DO : void 0,
            title: OO.iconOnly ? DO : void 0,
            children: [OO.icon && (0, QO.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === OO.icon.kind && (0, QO.jsx)(fO.e, {
                itemName: OO.icon.name,
                amount: 0
              }), "image" === OO.icon.kind && (0, QO.jsx)("img", {
                src: OO.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === OO.icon.kind && (0, QO.jsx)(dO.b, {
                name: OO.icon.name
              })]
            }), !OO.iconOnly && DO]
          }, OO.id)
        }))
      })
    }
    var rk = MO(39155),
      ck = MO(38521),
      Jk = MO(1793);
    let Bk = null;
    window.setShowInventoryAdsOverride = OO => {
      Bk = OO
    };
    const mk = 24e4;

    function Fk(OO) {
      var DO;
      let {
        draggedInfo: {
          name: MO,
          attributes: TO,
          amount: SO
        },
        toAddRef: HO
      } = OO;
      return (0, QO.jsx)("div", {
        className: "DraggedInvenItem",
        ref: HO,
        children: (0, QO.jsx)(fO.e, {
          itemName: MO,
          amount: SO,
          enchantmentTier: null === TO || void 0 === TO || null === (DO = TO.customAttributes) || void 0 === DO ? void 0 : DO.enchantmentTier,
          bar: (0, oO.i)(TO)
        })
      })
    }

    function tk(OO) {
      let {
        className: DO = "",
        displayInfo: MO,
        domRef: TO
      } = OO;
      return (0, QO.jsxs)(CS.b, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${DO}`,
        ref: TO,
        children: [(0, QO.jsx)(aO.d, {
          text: (0, FO.zb)(MO.name, {
            fontStyle: MO.fontStyle
          })
        }), (0, QO.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, QO.jsx)(aO.d, {
            text: MO.desc
          })
        })]
      })
    }

    function vk(OO) {
      let {
        info: DO,
        draggedInfo: MO
      } = OO;
      const TO = (0, SO.useRef)(null);
      return (0, SO.useLayoutEffect)((() => {
        const OO = TO.current,
          {
            left: MO,
            top: SO
          } = function(OO, DO, MO, TO) {
            const SO = TO.left * MO.width / 100 + 4,
              HO = MO.width - TO.right * MO.width / 100 - 4 - DO.width,
              IO = TO.top * MO.height / 100 + 4,
              uO = MO.height - 4 - DO.height;
            return {
              left: Math.max(SO, Math.min(OO.x - DO.width / 2, HO)),
              top: Math.max(IO, Math.min(OO.y - 48 - DO.height, uO))
            }
          }({
            x: DO.initTouchX,
            y: DO.initTouchY
          }, {
            width: OO.offsetWidth,
            height: OO.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, CO.e.get("notchSize"));
        OO.style.left = `${MO}px`, OO.style.top = `${SO}px`
      }), [DO]), (0, QO.jsxs)(CS.b, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: TO,
        children: [(0, QO.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: MO.amount / DO.maxAmount * 100 + "%"
          }
        }), (0, QO.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [MO.amount, "/", DO.maxAmount]
        })]
      })
    }
    var Vk = MO(861);
    const bk = (0, SO.memo)((function(OO) {
      let {
        show: DO,
        onOpen: MO,
        onClose: TO
      } = OO;
      const HO = (0, SO.useRef)({
          pos: null
        }),
        [IO, uO] = (0, SO.useState)([0, 0, 0, 0]),
        {
          userContext: kO
        } = (0, pO.d)();
      (0, vO.b)("ironChestOpenRequested", (OO => {
        let {
          pos: DO,
          ownerDbId: TO,
          cachedPasskey: SO
        } = OO;
        if (HO.current.pos = DO, TO !== kO.whamm) return null !== SO ? (uO(SO), void aO(SO)) : void MO();
        aO(IO)
      })), (0, vO.b)("localEffectUpdated", (OO => {
        "Thief" === OO && TO()
      }));
      const aO = OO => {
        const {
          pos: DO
        } = HO.current;
        EO.gameBridge.send("openIronChest", {
          pos: DO,
          AI: OO
        })
      };
      return (0, QO.jsx)(pS.b, {
        className: "IronChestPasskeyInputScreenOuter",
        close: TO,
        escDoesExit: !0,
        show: DO,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, QO.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, QO.jsx)(Gk, {
            AI: IO,
            onPasskeyUpdated: uO,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              aO(IO)
            }
          })
        })
      })
    }));

    function Gk(OO) {
      let {
        className: DO = "",
        AI: MO,
        onPasskeyUpdated: TO,
        confirmText: SO,
        onConfirm: HO
      } = OO;
      const {
        t: IO
      } = (0, UO.E)();
      return (0, QO.jsxs)("div", {
        className: `${DO} IronChestPasskeyInput`,
        children: [(0, QO.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: IO("ironChest:passkeyInputTitle")
        }), (0, QO.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(Vk.g.ironChestPasskeyLength).fill(0).map(((OO, DO) => (0, QO.jsx)(nk, {
            digit: MO[DO],
            onPasskeyDigitUpdated: OO => {
              const SO = [...MO];
              SO[DO] = OO, TO(SO)
            }
          }, DO)))
        }), (0, QO.jsx)(KS.m, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: HO,
          children: IO(SO)
        })]
      })
    }

    function nk(OO) {
      let {
        digit: DO,
        onPasskeyDigitUpdated: MO
      } = OO;
      return (0, QO.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, QO.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, QO.jsx)(KS.m, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              MO(FO.e.mod(DO + 1, 10))
            },
            children: (0, QO.jsx)(dO.b, {
              name: "angle-up"
            })
          }), (0, QO.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: DO
          }), (0, QO.jsx)(KS.m, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              MO(FO.e.mod(DO - 1, 10))
            },
            children: (0, QO.jsx)(dO.b, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function Oa(OO, DO) {
      return function(OO) {
        return "number" === typeof OO && Number.isFinite(OO) && OO > 0
      }(DO) ? Math.floor((null !== OO && void 0 !== OO ? OO : 0) / DO) : null
    }

    function Da(OO, DO, MO) {
      const TO = Oa(OO, DO);
      return null === TO ? 0 : TO === MO ? 100 : (null !== OO && void 0 !== OO ? OO : 0) % DO / DO * 100
    }
    var Ma = MO(38950),
      Ta = MO(42182);

    function Sa(OO) {
      let {
        specialItemInfo: DO,
        setHovered: MO,
        pointerDown: TO,
        pointerUp: HO,
        enchantingTablePosition: IO,
        enchantingTableBlockName: uO
      } = OO;
      const {
        t: kO
      } = (0, UO.E)(), [aO, LO] = (0, SO.useState)(null), [gO, zO] = (0, SO.useState)(null), PO = (0, ZO.i)("auraPerLevel"), xO = Oa((0, vO.i)("aura"), PO);
      (0, SO.useEffect)((() => {
        if (!DO) return void LO(null);
        let OO = !0;
        return EO.gameBridge.query("enchantingOffer", {
          slot: DO.idx,
          name: DO.name,
          blockName: uO
        }).then((MO => {
          var TO, SO;
          let {
            perks: HO,
            options: IO
          } = MO;
          if (!OO) return;
          const uO = {
            isEnchantable: HO.length > 0,
            possibleEnchantments: HO,
            options: IO.map((OO => {
              let {
                level: DO,
                odds: MO
              } = OO;
              return {
                level: DO,
                possibilities: Object.fromEntries(MO.map(((OO, DO) => [`Tier ${DO+1}`, OO])))
              }
            })),
            isAlreadyEnchanted: HO.length > 0 && void 0 !== (null === (TO = DO.attributes) || void 0 === TO || null === (SO = TO.customAttributes) || void 0 === SO ? void 0 : SO.enchantmentTier)
          };
          LO(uO), (OO => {
            const DO = OO.options.map((OO => Object.entries(OO.possibilities).map((OO => {
              let [DO, MO] = OO;
              return {
                str: `${DO}: ${MO>0?MO<.01?MO.toPrecision(1):MO.toFixed(2):0}%\n`,
                style: {
                  color: FO.sb[DO]
                }
              }
            }))));
            zO(DO)
          })(uO)
        })), () => {
          OO = !1
        }
      }), [DO, IO, uO]);
      const XO = [];
      for (let SO = 0; SO < Ta.c; SO++) {
        const OO = null === aO || void 0 === aO ? void 0 : aO.options[SO],
          TO = !OO || null === xO || OO.level > xO;
        XO.push((0, QO.jsx)(KS.f, {
          className: "EnchantmentButton",
          onPointerEnter: OO ? OO => null === MO || void 0 === MO ? void 0 : MO()(!0, {
            name: "",
            desc: gO[SO]
          }, OO) : void 0,
          onPointerLeave: OO ? () => null === MO || void 0 === MO ? void 0 : MO()(!1) : void 0,
          onClick: TO ? void 0 : () => {
            EO.gameBridge.send("enchantItem", {
              slot: DO.idx,
              level: OO.level,
              tablePos: IO
            }), LO(null)
          },
          disabled: TO,
          children: OO ? (0, QO.jsxs)(QO.Fragment, {
            children: [(0, QO.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [kO("enchantments:cost"), ": ", kO("enchantments:levels", {
                level: OO.level
              })]
            }), (0, QO.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, QO.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, QO.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: kO("enchantments:tier")
                }), Object.entries(OO.possibilities).map((OO => {
                  let [DO, MO] = OO;
                  return 0 === MO ? null : (0, QO.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: FO.sb[DO]
                    },
                    children: DO
                  }, DO)
                }))]
              }), (0, QO.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, QO.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: kO("enchantments:odds")
                }), Object.entries(OO.possibilities).map((OO => {
                  let [DO, MO] = OO;
                  return 0 === MO ? null : (0, QO.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: FO.sb[DO]
                    },
                    children: [MO > 0 && MO < .1 ? "<0.1" : MO.toFixed(0 < MO && MO < .95 ? 1 : 0), "%"]
                  }, DO)
                }))]
              })]
            })]
          }) : !1 === (null === aO || void 0 === aO ? void 0 : aO.isEnchantable) ? (0, QO.jsx)("h1", {
            className: "EnchantmentLevels",
            children: kO("enchantments:notEnchantable")
          }) : (0, QO.jsx)("h1", {
            className: "EnchantmentLevels",
            children: kO("enchantments:enterItem")
          })
        }, SO))
      }
      return (0, QO.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, QO.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: uO
        }), (0, QO.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, QO.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, QO.jsx)(MD, {
              idx: VO,
              setHovered: OO => {
                null === MO || void 0 === MO || MO(VO)(OO)
              },
              pointerDown: TO,
              pointerUp: HO,
              draggedInfo: null,
              specialItemInfo: DO,
              variation: "Enchanting Table"
            }), aO && aO.possibleEnchantments.length > 0 && (0, QO.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, QO.jsx)("h2", {
                children: "Possible Perks:"
              }), aO.possibleEnchantments.map((OO => (0, QO.jsxs)(SO.Fragment, {
                children: [(0, QO.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, QO.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, QO.jsx)(fO.e, {
                      itemName: `${OO} Enchantment`,
                      amount: 1
                    })
                  }), (0, QO.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: OO
                  })]
                }), (0, QO.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: kO((0, Ma.i)(OO).translationKey)
                })]
              }, OO)))]
            })]
          }), (0, QO.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [aO && aO.isAlreadyEnchanted && (0, QO.jsx)(CS.b, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: kO("enchantments:alreadyEnchanted")
            }), XO]
          })]
        })]
      })
    }
    var Ha = MO(42190);

    function Ia(OO) {
      var DO;
      let {
        specialItemInfo: MO,
        setSpecialItemInfo: TO,
        setHovered: HO,
        pointerDown: IO,
        pointerUp: uO
      } = OO;
      const {
        t: kO
      } = (0, UO.E)(), aO = (0, vO.e)("inventory", (OO => OO.freeSlots)), [LO, gO] = (0, SO.useState)(null);
      (0, SO.useEffect)((() => {
        if (MO) {
          const OO = (0, Ha.c)(MO.name, MO.amount);
          gO({
            salvageable: !!OO,
            produces: OO
          })
        } else gO(null)
      }), [MO, null === MO || void 0 === MO ? void 0 : MO.name, null === MO || void 0 === MO ? void 0 : MO.amount]);
      const zO = !!MO && !(null === LO || void 0 === LO || !LO.salvageable) && !(null !== (DO = LO.produces) && void 0 !== DO && DO.some((OO => {
        let {
          amt: DO
        } = OO;
        return DO < 1
      })));
      return (0, QO.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, QO.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: kO("item:salvagingTable")
        }), (0, QO.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, QO.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, QO.jsx)(MD, {
              idx: VO,
              setHovered: OO => {
                null === HO || void 0 === HO || HO(VO)(OO)
              },
              pointerDown: IO,
              pointerUp: uO,
              draggedInfo: null,
              specialItemInfo: MO,
              variation: "Salvaging Table"
            })
          }), (0, QO.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, QO.jsx)(KS.f, {
              className: "SalvageButton",
              onClick: zO ? () => {
                const {
                  idx: OO,
                  name: DO,
                  amount: SO
                } = MO;
                EO.gameBridge.send("salvageItem", {
                  slot: OO,
                  name: DO,
                  amount: SO
                }) && (gO(null), TO(null))
              } : void 0,
              disabled: !zO,
              children: LO ? LO.salvageable ? LO.produces.some((OO => {
                let {
                  amt: DO
                } = OO;
                return DO < 1
              })) ? (0, QO.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, QO.jsx)("div", {
                  className: "SalvageText Error",
                  children: kO("salvagingTable:notEnoughResources")
                })
              }) : aO < LO.produces.length ? (0, QO.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, QO.jsx)("div", {
                  className: "SalvageText Error",
                  children: kO("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, QO.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, QO.jsx)("div", {
                  className: "SalvageText",
                  children: kO("salvagingTable:salvage")
                }), (0, QO.jsx)("div", {
                  className: "SalvageIcons",
                  children: LO.produces.map(((OO, DO) => {
                    let {
                      item: MO,
                      amt: TO
                    } = OO;
                    return (0, QO.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, QO.jsx)(fO.e, {
                        itemName: MO,
                        amount: Math.floor(TO)
                      })
                    }, DO)
                  }))
                })]
              }) : (0, QO.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, QO.jsx)("div", {
                  className: "SalvageText Error",
                  children: kO("salvagingTable:unsalvageable")
                })
              }) : (0, QO.jsx)(QO.Fragment, {})
            })
          })]
        })]
      })
    }
    var ua = MO(115),
      ka = MO(9579),
      aa = MO(5430),
      Qa = MO(2236),
      La = MO(12505),
      ga = MO(2222);

    function za(OO, DO) {
      const MO = OO.map((OO => {
          let {
            items: DO
          } = OO;
          return function(OO) {
            return JSON.stringify([...new Set(OO)].sort())
          }(DO)
        })),
        TO = new Map;
      for (const IO of MO) {
        var SO;
        TO.set(IO, (null !== (SO = TO.get(IO)) && void 0 !== SO ? SO : 0) + 1)
      }
      const HO = new Map;
      return OO.map(((OO, SO) => {
        let {
          items: IO,
          amt: uO
        } = OO, kO = 0;
        const aO = [];
        for (const MO of new Set(IO)) {
          const OO = DO(MO);
          kO += OO, OO > 0 && aO.push(MO)
        }
        0 === aO.length && aO.push(IO[0]);
        const QO = MO[SO];
        let LO = kO;
        if (TO.get(QO) > 1) {
          var gO;
          const OO = null !== (gO = HO.get(QO)) && void 0 !== gO ? gO : kO;
          LO = Math.max(Math.min(uO, OO), 0), HO.set(QO, OO - LO)
        }
        return {
          shownItems: aO,
          need: uO,
          have: LO,
          missing: Math.max(uO - LO, 0)
        }
      }))
    }

    function Ea(OO, DO, MO) {
      const TO = OO.trim().toLowerCase();
      if ("" === TO) return 0;
      let SO = null;
      for (const HO of DO) {
        const OO = HO.toLowerCase().indexOf(TO);
        if (0 === OO) return 0;
        OO > 0 && (SO = 1)
      }
      if (null !== SO) return SO;
      for (const HO of MO)
        if (HO.toLowerCase().includes(TO)) return 2;
      return null
    }

    function Pa(OO) {
      return OO.map((OO => {
        var DO;
        return OO ? {
          name: OO.name,
          amount: null !== (DO = OO.amount) && void 0 !== DO ? DO : 1
        } : null
      }))
    }

    function xa(OO) {
      return OO < 1e3 ? `${OO}` : OO < 1e4 ? Math.floor(OO / 100) / 10 + "k" : `${Math.floor(OO/1e3)}k`
    }
    var Xa = MO(42199),
      pa = MO(4733);
    const wa = KS.f,
      Ca = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      Za = () => {
        const OO = (0, tD.d)();
        return OO ? OO.getPadRepeatTiming(Ca) : Ca
      };

    function Ka(OO, DO, MO) {
      var TO, SO;
      const HO = (0, bO.u)(DO, OO);
      let IO = null === (TO = DO[OO]) || void 0 === TO ? void 0 : TO.description;
      if (MO && (null === (SO = (0, Xa.e)().get(OO)) || void 0 === SO || !SO.hideIngredients)) {
        IO ? (IO = (0, FO.zb)(IO), IO.push({
          str: "\n"
        })) : IO = [], IO.push({
          str: "\n"
        }), IO.push({
          str: "Can be crafted from:\n"
        });
        for (const OO of MO) "string" === typeof OO && (IO.push({
          icon: OO,
          style: {
            fontSize: "1.5em"
          }
        }), IO.push({
          str: " "
        }), IO.push(...(0, FO.zb)((0, bO.u)(DO, OO))), IO.push({
          str: "\n"
        }))
      }
      return {
        name: HO,
        desc: IO
      }
    }

    function Ua(OO) {
      let {
        name: DO,
        BI: MO
      } = OO;
      return `${DO}_${MO}`
    }

    function sa(OO) {
      var DO;
      let {
        onClick: MO,
        itemName: TO,
        recipeId: HO,
        isSelected: uO,
        haveIngredients: kO,
        craftable: LO,
        setHovered: gO,
        padActions: zO,
        marked: EO,
        lock: PO,
        itemInfo: xO
      } = OO;
      const XO = (0, SO.useRef)(null);
      return (0, La.d)(XO, {
        press: OO => !kO || "secondary" === OO && !LO ? (zO.refuse(), !1) : "primary" === OO ? (zO.choose(), !0) : zO.craft(),
        release: zO.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, QO.jsxs)("div", {
        ref: XO,
        className: IO()("InvenItem", {
          CraftableItemNotEnoughIngredients: !kO && !PO,
          CraftableItemMarked: EO,
          CraftableItemLocked: void 0 !== PO,
          CraftableItemLockedFar: (null !== (DO = null === PO || void 0 === PO ? void 0 : PO.stepsAway) && void 0 !== DO ? DO : 1) > 1
        }),
        "data-recipe-key": HO,
        "data-pad-inventory-default": uO ? "" : void 0,
        onClick: MO,
        style: {
          cursor: uO ? null : "pointer"
        },
        onPointerEnter: OO => {
          null === gO || void 0 === gO || gO(!0, Ka(TO, xO)), !uO && (0, ga.p)(OO.nativeEvent) && (0, SD.m)() && MO()
        },
        onPointerLeave: () => {
          null === gO || void 0 === gO || gO(!1)
        },
        children: [(0, QO.jsx)(fO.e, {
          itemName: TO,
          amount: 1
        }), EO && (0, QO.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), PO && (0, QO.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, QO.jsx)(dO.b, {
            name: "lock"
          }), (0, QO.jsx)(aO.d, {
            text: PO.tag
          })]
        })]
      })
    }

    function Aa(OO) {
      let {
        idx: DO,
        status: MO,
        shownItem: TO,
        dim: HO,
        onHoverStart: uO,
        onHoverEnd: kO,
        onPadBack: aO
      } = OO;
      const LO = (0, SO.useRef)(null);
      (0, La.d)(LO, {
        press: () => !1,
        back: aO,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const gO = MO.need > 0 ? Math.min(MO.have / MO.need, 1) : 1;
      return (0, QO.jsxs)("div", {
        ref: LO,
        className: IO()("CupTile", {
          Short: MO.missing > 0
        }),
        style: {
          width: HO,
          height: HO
        },
        "data-craft-ingredient": DO,
        onPointerEnter: uO,
        onPointerLeave: kO,
        children: [(0, QO.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${gO})`
          }
        }), (0, QO.jsx)(fO.e, {
          itemName: TO,
          amount: 0
        }), (0, QO.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [xa(MO.have), "/", xa(MO.need)]
        })]
      })
    }

    function Ra(OO) {
      var DO, MO, TO, HO, uO;
      let {
        show: kO,
        recipeItem: {
          name: LO,
          BI: gO,
          requires: zO,
          produces: PO,
          haveIngredients: xO
        },
        detail: XO,
        onCraft: pO,
        setHovered: wO,
        craftButtonRef: CO,
        onPadBack: ZO,
        showPadShortcut: KO,
        refusedCount: sO,
        lock: AO,
        itemInfo: RO
      } = OO;
      const {
        t: jO
      } = (0, UO.E)(), eO = null !== XO && !XO.roomForOne, yO = null !== (DO = null === XO || void 0 === XO ? void 0 : XO.craftAllTimes) && void 0 !== DO ? DO : 0, iO = za(zO, (OO => {
        var DO;
        return null !== (DO = null === XO || void 0 === XO ? void 0 : XO.amounts[OO]) && void 0 !== DO ? DO : 0
      }));
      let YO = "4rem",
        WO = 4;
      3 === zO.length || 4 === zO.length ? YO = "3.75rem" : zO.length >= 5 && (YO = "3rem"), 4 === zO.length ? WO = 2 : zO.length <= 6 && (WO = 3);
      const NO = `calc(${WO} * ${YO} + ${WO-1} * 0.4rem + 1px)`,
        lO = (0, SO.useRef)(null),
        dO = (0, SO.useRef)(null);
      (0, SO.useLayoutEffect)((() => {
        lO.current.scrollTop = 0
      }), [LO, gO]);
      const qO = (0, SO.useRef)(sO);
      (0, SO.useEffect)((() => {
        if (sO === qO.current) return;
        qO.current = sO;
        const OO = (0, pa.c)() ? [{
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
        for (const TO of null !== (DO = null === (MO = lO.current) || void 0 === MO ? void 0 : MO.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== DO ? DO : []) {
          var DO, MO;
          TO.animate(OO, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [sO]);
      const hO = (OO, DO, MO) => {
          var TO;
          if ((0, Xa.e)().has(LO)) return void(MO && clearInterval(rO.current));
          const SO = null !== (TO = null === XO || void 0 === XO ? void 0 : XO.resultStackable) && void 0 !== TO && TO,
            HO = Pa(EO.gameBridge.latest("inventory").player),
            {
              mI: IO,
              ca: uO,
              amountAddedToSlot: kO
            } = EO.gameBridge.send("craftRecipe", {
              name: LO,
              BI: gO,
              times: DO || OO && SO ? null : 1
            });
          if (IO > 0) {
            const DO = [],
              TO = new Set(zO.flatMap((OO => {
                let {
                  items: DO
                } = OO;
                return DO
              }))),
              IO = function(OO, DO, MO) {
                const TO = [];
                for (let SO = 0; SO < OO.length; SO++) {
                  const HO = OO[SO];
                  if (!HO || !MO.has(HO.name)) continue;
                  const IO = DO[SO],
                    uO = (null === IO || void 0 === IO ? void 0 : IO.name) === HO.name ? IO.amount : 0;
                  uO < HO.amount && TO.push({
                    idx: SO,
                    itemName: HO.name,
                    amount: HO.amount - uO
                  })
                }
                return TO
              }(HO, Pa(EO.gameBridge.latest("inventory").player), TO).slice(0, 12),
              QO = MO ? 0 : Math.min(50, 400 / IO.length),
              gO = MO ? 220 : 320;
            for (const OO of IO) {
              var aO;
              const MO = zO.findIndex((DO => {
                  let {
                    items: MO
                  } = DO;
                  return MO.includes(OO.itemName)
                })),
                TO = null === (aO = lO.current) || void 0 === aO ? void 0 : aO.querySelector(`[data-craft-ingredient="${MO}"]`),
                SO = (0, bO.c)(OO.idx);
              TO && SO && DO.push({
                kind: "ingredient",
                itemName: OO.itemName,
                amount: OO.amount,
                ca: OO.idx,
                from: SO,
                to: (0, bO.c)(TO),
                delayMs: Math.round(DO.length * QO),
                durationMs: gO
              })
            }
            let PO;
            if (null !== uO && kO > 0 && dO.current) {
              const OO = DO.length > 0 ? DO[DO.length - 1].delayMs + .6 * gO : 0;
              PO = {
                itemName: LO,
                amount: kO,
                ca: uO,
                from: (0, bO.c)(dO.current),
                delayMs: Math.round(OO)
              }
            }
            pO(PO, OO && !SO ? uO : null, DO), ck.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        rO = (0, SO.useRef)(null);
      (0, SO.useEffect)((() => () => {
        clearInterval(rO.current)
      }), []);
      const cO = (OO, DO) => {
          hO(OO, !1, !1), clearInterval(rO.current), DO && (rO.current = setTimeout((() => {
            rO.current = setInterval((() => {
              hO(OO, !1, !0)
            }), DO.intervalMs)
          }), DO.initialDelayMs))
        },
        JO = () => {
          clearInterval(rO.current)
        },
        BO = !xO || eO || Boolean(AO),
        mO = (0, SO.useRef)(null),
        FO = null !== (MO = null === (TO = (0, QM.c)()) || void 0 === TO ? void 0 : TO.hideButtonHints) && void 0 !== MO && MO,
        tO = null !== (HO = null === (uO = (0, tD.d)()) || void 0 === uO ? void 0 : uO.getBoundButton("inventorySecondary")) && void 0 !== HO ? HO : null,
        oO = () => !BO && (hO(!1, !0, !1), !0);
      (0, La.d)(CO, {
        press: OO => "secondary" === OO ? oO() : !BO && (cO(!1, Za()), !0),
        release: JO,
        back: ZO,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, La.d)(mO, {
        press: oO,
        back: ZO,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [vO, VO] = (0, SO.useState)(0), [GO, nO] = (0, SO.useState)(null);
      (0, SO.useEffect)((() => {
        if (!0 === kO) {
          VO(0);
          const OO = setInterval((() => {
            VO((OO => OO + 1))
          }), 1e3);
          return () => {
            clearInterval(OO)
          }
        }
        return () => {}
      }), [kO]);
      const OD = null === XO || void 0 === XO ? void 0 : XO.ingredientsCraftedFrom,
        DD = (0, SO.useRef)(wO);
      (0, SO.useEffect)((() => {
        DD.current = wO
      }), [wO]);
      const MD = !(null === AO || void 0 === AO || !AO.hideIngredients);
      (0, SO.useEffect)((() => {
        var OO, DO;
        if (!GO) return;
        if (MD) return nO(null), void(null === (DO = DD.current) || void 0 === DO || DO.call(DD, !1));
        const MO = GO[vO % GO.length];
        null === (OO = DD.current) || void 0 === OO || OO.call(DD, !0, Ka(MO, RO, null === OD || void 0 === OD ? void 0 : OD[MO]))
      }), [GO, vO, RO, OD, MD]);
      const TD = !!AO,
        SD = (0, SO.useRef)(!1);
      (0, SO.useEffect)((() => {
        var OO;
        TD && (clearInterval(rO.current), MD && SD.current && (SD.current = !1, null === (OO = DD.current) || void 0 === OO || OO.call(DD, !1)))
      }), [TD, MD]);
      const HD = (0, bO.u)(RO, LO);
      return (0, QO.jsxs)("div", {
        ref: lO,
        className: "CraftableInfo SmallTextBold",
        children: [(0, QO.jsx)("div", {
          className: "CraftableHeader",
          children: (0, QO.jsx)(aO.d, {
            text: HD
          })
        }), !MD && (0, QO.jsx)("div", {
          className: IO()("CraftableIngredients", {
            Compact: zO.length >= 5
          }),
          style: {
            maxWidth: NO
          },
          children: iO.map(((OO, DO) => {
            const MO = OO.shownItems[vO % OO.shownItems.length];
            return (0, QO.jsx)(Aa, {
              idx: DO,
              status: OO,
              shownItem: MO,
              dim: YO,
              onHoverStart: () => {
                nO(OO.shownItems)
              },
              onHoverEnd: () => {
                nO(null), null === wO || void 0 === wO || wO(!1)
              },
              onPadBack: ZO
            }, DO)
          }))
        }), AO && (0, QO.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, QO.jsx)(aO.d, {
            text: AO.reason
          })
        }), !AO && (!xO || eO) && (0, QO.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!xO && "Missing ingredients", (0, QO.jsx)("br", {}), eO && "Inventory is full"]
        }), !MD && (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsxs)(wa, {
            ref: CO,
            className: "DoCraftButton",
            onPointerDown: OO => {
              cO((0, bO.z)(OO), (0, ga.p)(OO.nativeEvent) ? Za() : Ca)
            },
            onPointerUp: JO,
            onPointerLeave: JO,
            disabled: BO,
            children: [KO && tO && !BO && !FO && (0, QO.jsx)(aM.b, {
              className: "CraftShortcutGlyph",
              glyph: tO
            }), (0, QO.jsx)("div", {
              ref: dO,
              className: "DoCraftItem",
              onPointerEnter: () => {
                SD.current = !0, null === wO || void 0 === wO || wO(!0, Ka(LO, RO))
              },
              onPointerLeave: () => {
                SD.current = !1, null === wO || void 0 === wO || wO(!1)
              },
              children: (0, QO.jsx)(fO.e, {
                itemName: LO,
                amount: PO
              })
            })]
          }), (0, QO.jsxs)(wa, {
            ref: mO,
            className: "DoCraftAllButton",
            onPointerDown: OO => {
              hO((0, bO.z)(OO), !0, !1)
            },
            disabled: BO,
            children: [(0, QO.jsx)("span", {
              className: "CraftAllLabel",
              children: jO("general:craftAll")
            }), yO > 0 && (0, QO.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", xa(yO)]
            })]
          })]
        })]
      })
    }

    function ja(OO) {
      let {
        selectedIdx: DO,
        hidden: MO
      } = OO;
      const TO = (0, GO.u)(),
        HO = (0, SO.useRef)(null);
      return (0, SO.useLayoutEffect)((() => {
        const OO = HO.current,
          TO = null === OO || void 0 === OO ? void 0 : OO.parentElement;
        if (!TO || !OO) return;
        const SO = TO.querySelector(".CraftableItems"),
          IO = () => {
            var HO, IO;
            if (MO) return void(OO.style.opacity = "0");
            const uO = null === SO || void 0 === SO ? void 0 : SO.children[DO],
              kO = null === (HO = null !== (IO = null === uO || void 0 === uO ? void 0 : uO.querySelector(".InvenItem")) && void 0 !== IO ? IO : uO) || void 0 === HO ? void 0 : HO.getBoundingClientRect();
            if (!kO || 0 === kO.width) return void(OO.style.opacity = "0");
            const aO = TO.getBoundingClientRect();
            OO.style.opacity = "1", OO.style.width = `${kO.width}px`, OO.style.height = `${kO.height}px`, OO.style.transform = `translate(${kO.left-aO.left+TO.scrollLeft}px, ${kO.top-aO.top+TO.scrollTop}px)`
          };
        IO();
        const uO = new MutationObserver(IO),
          kO = new ResizeObserver(IO);
        return kO.observe(TO), SO && (uO.observe(SO, {
          childList: !0,
          subtree: !0
        }), kO.observe(SO)), () => {
          uO.disconnect(), kO.disconnect()
        }
      }), [DO, MO]), (0, QO.jsx)("div", {
        ref: HO,
        className: IO()("SelectionReticle", {
          Secondary: TO
        })
      })
    }

    function ea(OO, DO, MO) {
      return OO ? (0, ua.e)(ka.j, OO) ? ya(OO, DO, MO) : OO : MO("classicGame:handCrafting")
    }

    function ya(OO, DO, MO) {
      var TO;
      const SO = null === (TO = DO[OO]) || void 0 === TO ? void 0 : TO.displayName;
      if ("string" === typeof SO) return MO(SO);
      const HO = EO.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(SO) ? SO.map((OO => {
        if ("string" === typeof OO) return OO;
        if ("translationKey" in OO) return MO(OO.translationKey, (0, UO.r)(OO.params, HO));
        if ("str" in OO) {
          if ("string" === typeof OO.str) return OO.str;
          if ("translationKey" in OO.str) return MO(OO.str.translationKey, (0, UO.r)(OO.str.params, HO))
        }
        return ""
      })).join("") : SO && "translationKey" in SO ? MO(SO.translationKey, (0, UO.r)(SO.params, HO)) : OO
    }

    function ia(OO, DO) {
      return OO === DO || null !== OO && null !== DO && OO.name === DO.name && OO.BI === DO.BI
    }

    function Ya(OO) {
      var DO, MO, TO;
      let {
        show: HO,
        onCraft: IO,
        dispatchSelectedCraftable: uO,
        selectedCraftable: kO,
        craftingStation: aO,
        setHovered: LO
      } = OO;
      const {
        t: gO
      } = (0, UO.E)(), [zO, PO] = (0, SO.useState)(""), [xO, XO] = (0, SO.useState)(0);
      (0, SO.useEffect)((() => {
        HO || (PO(""), XO((OO => OO + 1)))
      }), [HO]);
      const [pO, wO] = (0, SO.useState)(aO);
      pO !== aO && (wO(aO), "" !== zO && (PO(""), XO((OO => OO + 1))));
      const CO = (0, SO.useRef)(null),
        ZO = (0, SO.useRef)(null),
        KO = (0, SD.n)(),
        sO = KO.showing && "recipe" === KO.kind,
        [AO, RO] = (0, SO.useState)(0),
        jO = null !== aO && void 0 !== aO ? aO : null,
        eO = (0, SO.useRef)(null),
        yO = OO => {
          return !((DO = eO.current) === (MO = OO) || null !== DO && null !== MO && DO.station === MO.station && ia(DO.recipe, MO.recipe)) && (eO.current = OO, EO.gameBridge.send("focusCrafting", OO), !0);
          var DO, MO
        };
      yO(HO ? {
        station: jO,
        recipe: (null === (DO = eO.current) || void 0 === DO ? void 0 : DO.station) === jO ? eO.current.recipe : null
      } : null);
      let iO = EO.gameBridge.latest("crafting");
      const YO = (0, vO.i)("itemInfo"),
        WO = "" !== zO.trim(),
        fO = (0, Xa.E)(),
        NO = (0, Xa.C)(),
        lO = (0, Xa.F)(),
        dO = function(OO, DO) {
          const [MO, TO] = (0, SO.useState)(!1);
          (0, SO.useEffect)((() => {
            if (!OO) return void TO(!1);
            const DO = setTimeout((() => {
              TO(!0)
            }), 0);
            return () => {
              clearTimeout(DO)
            }
          }), [OO]);
          const HO = OO && MO,
            IO = (0, SO.useRef)({
              station: DO,
              at: new Map
            });
          return (IO.current.station !== DO || !HO && IO.current.at.size > 0) && (IO.current = {
            station: DO,
            at: new Map
          }), HO ? IO.current.at : null
        }(HO, aO);
      let qO = iO.recipes.filter((OO => {
        let {
          listed: DO
        } = OO;
        return DO
      }));
      if (WO) {
        const OO = [];
        for (const DO of iO.recipes) {
          var hO;
          const MO = null !== (hO = NO.get(DO.name)) && void 0 !== hO && hO.hideIngredients ? [] : DO.requires.flatMap((OO => {
              let {
                items: DO
              } = OO;
              return DO.flatMap((OO => [OO, ya(OO, YO, gO)]))
            })),
            TO = Ea(zO, [DO.name, ya(DO.name, YO, gO)], MO);
          null !== TO && OO.push({
            item: DO,
            rank: TO
          })
        }
        OO.sort(((OO, DO) => OO.rank - DO.rank)), qO = OO.map((OO => {
          let {
            item: DO
          } = OO;
          return DO
        }))
      } else {
        if (dO && dO.size > 0) {
          const OO = iO.recipes.filter((OO => !OO.listed && dO.has(Ua(OO))));
          qO = qO.concat(OO)
        }
        qO = (0, Xa.j)(qO, fO, NO, lO), dO && (qO = (0, Xa.i)(qO, dO, Ua))
      }
      const rO = OO => qO.find((DO => Ua(DO) === OO)),
        cO = `${aO}|${zO}`,
        [JO, BO] = (0, SO.useState)(null),
        mO = (null === JO || void 0 === JO ? void 0 : JO.context) === cO ? JO.key : null,
        FO = kO ? Ua(kO) : null,
        tO = null !== (MO = null !== (TO = rO(FO)) && void 0 !== TO ? TO : rO(mO)) && void 0 !== MO ? MO : qO[0],
        oO = tO ? Ua(tO) : null,
        VO = tO ? {
          name: tO.name,
          BI: tO.BI
        } : null;
      HO && yO({
        station: jO,
        recipe: VO
      }) && (iO = EO.gameBridge.latest("crafting")), oO !== FO && oO !== mO && BO(oO ? {
        context: cO,
        key: oO
      } : null), (0, SO.useEffect)((() => () => {
        eO.current = null, EO.gameBridge.send("focusCrafting", null)
      }), []);
      const bO = ia(iO.detail, VO) ? iO.detail : null,
        GO = null !== bO && !bO.roomForOne,
        nO = qO.findIndex((OO => Ua(OO) === Ua(tO))),
        OD = () => ZO.current ? (0, La.b)(ZO.current) : null,
        DD = (0, SO.useRef)(null),
        MD = (0, SO.useRef)(0);
      MD.current++;
      const TD = MD.current;
      (0, SO.useEffect)((() => {
        const OO = DD.current;
        if (!OO || TD <= OO.afterRender) return;
        if (DD.current = null, OO.key !== oO) return;
        const DO = OD();
        var MO;
        null !== DO && void 0 !== DO && DO.press("primary") && !OO.held && (null === (MO = DO.release) || void 0 === MO || MO.call(DO))
      }));
      const HD = OO => {
          const DO = {
            name: OO.name,
            BI: OO.BI
          };
          return {
            choose: () => {
              uO(DO), (0, qk.s)(ZO.current)
            },
            craft: () => {
              var OO, MO;
              return uO(DO), Ua(DO) !== Ua(tO) ? (DD.current = {
                key: Ua(DO),
                held: !0,
                afterRender: MD.current
              }, !0) : null !== (OO = null === (MO = OD()) || void 0 === MO ? void 0 : MO.press("primary")) && void 0 !== OO && OO
            },
            stopCraft: () => {
              var OO, DO;
              DD.current ? DD.current.held = !1 : null === (OO = OD()) || void 0 === OO || null === (DO = OO.release) || void 0 === DO || DO.call(OO)
            },
            refuse: () => {
              Ua(DO) !== Ua(tO) && uO(DO), RO((OO => OO + 1))
            }
          }
        },
        ID = () => {
          var OO, DO, MO;
          (0, qk.s)(null !== (OO = null === (DO = CO.current) || void 0 === DO || null === (MO = DO.querySelector(".CraftableItems")) || void 0 === MO ? void 0 : MO.children[nO]) && void 0 !== OO ? OO : null)
        },
        uD = qO.map(Ua).join("|"),
        kD = (0, SO.useRef)(uD);
      return (0, SO.useEffect)((() => {
        kD.current !== uD && (kD.current = uD, sO && nO >= 0 && (0, SD.m)() && ID())
      })), (0, QO.jsxs)("div", {
        className: "Craftables",
        children: [(0, QO.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: ea(aO, YO, gO)
        }), (0, QO.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, QO.jsx)(Qa.b, {
            className: "CraftingSearch",
            placeholderText: gO("general:searchRecipes"),
            defaultValue: zO,
            maxLength: 100,
            onValueChange: OO => {
              PO(OO)
            },
            blurOnEnter: !0
          }, xO), 0 === qO.length && WO && (0, QO.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: gO("general:noRecipesMatchSearch")
          }), qO.length > 0 && (0, QO.jsxs)(QO.Fragment, {
            children: [(0, QO.jsxs)("div", {
              ref: CO,
              className: "CraftablesLeftSide",
              children: [(0, QO.jsx)(aa.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(qO.map((OO => {
                  let {
                    name: DO,
                    BI: MO,
                    haveIngredients: TO
                  } = OO;
                  return {
                    name: DO,
                    BI: MO,
                    haveIngredients: TO
                  }
                })))],
                observing: HO,
                children: qO.map((OO => {
                  const {
                    name: DO,
                    BI: MO,
                    haveIngredients: TO
                  } = OO, SO = Ua(OO);
                  return (0, QO.jsx)(sa, {
                    recipeId: SO,
                    itemName: DO,
                    onClick: () => {
                      uO({
                        name: DO,
                        BI: MO
                      })
                    },
                    isSelected: Ua(tO) === SO,
                    haveIngredients: TO,
                    craftable: TO && !NO.has(DO) && !(Ua(tO) === SO && GO),
                    setHovered: LO,
                    padActions: HD(OO),
                    marked: fO.has(DO),
                    lock: NO.get(DO),
                    itemInfo: YO
                  }, SO)
                }))
              }), (0, QO.jsx)(ja, {
                selectedIdx: nO,
                hidden: sO && KO.steppingSlots
              })]
            }), (0, QO.jsx)(Ra, {
              show: HO,
              recipeItem: tO,
              detail: bO,
              onCraft: IO,
              setHovered: LO,
              craftButtonRef: ZO,
              onPadBack: ID,
              showPadShortcut: sO,
              refusedCount: AO,
              lock: NO.get(tO.name),
              itemInfo: YO
            })]
          })]
        })]
      })
    }
    var Wa = MO(2872),
      fa = MO(12477);
    class Na {
      constructor(OO, DO, MO) {
        this.commit = OO, this.delayMs = DO, this.defers = MO, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const OO = this.pending;
          null !== OO && (this.pending = null, this.commit(OO))
        }
      }
      type(OO) {
        this.pending = OO, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(OO) {
        var DO;
        return null !== (DO = this.pending) && void 0 !== DO ? DO : OO
      }
      isHeld() {
        return this.held
      }
      setHeld(OO) {
        this.held = OO, OO || this.flush()
      }
    }

    function la(OO, DO) {
      for (let MO = OO.indexOf(DO); - 1 !== MO; MO = OO.indexOf(DO, MO + 1))
        if (0 === MO || !/[\p{L}\p{N}]/u.test(OO[MO - 1])) return !0;
      return !1
    }

    function da(OO) {
      return null === OO ? "creativeInventory:all" : `creativeInventory:${OO}`
    }

    function qa(OO) {
      let {
        category: DO
      } = OO;
      return null === DO ? (0, QO.jsx)(dO.b, {
        name: "layer-group"
      }) : (0, QO.jsx)(fO.e, {
        itemName: dH.creativeItemCategoryIcons[DO],
        amount: 0
      })
    }

    function ha(OO) {
      let {
        labelKey: DO,
        isSelected: MO,
        onSelect: TO,
        setHovered: SO,
        children: HO
      } = OO;
      return (0, QO.jsx)("div", {
        className: IO()("CreativeCategoryTab", {
          Selected: MO
        }),
        onClick: TO,
        onPointerEnter: OO => {
          (0, bO.r)(OO) || SO(!0, {
            name: {
              translationKey: DO
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          SO(!1)
        },
        children: HO
      })
    }

    function ra(OO) {
      let {
        categories: DO,
        selectedCategory: MO,
        onSelect: TO
      } = OO;
      const {
        t: HO
      } = (0, UO.E)(), [uO, kO] = (0, SO.useState)(!1), aO = (0, SO.useRef)(null), LO = (0, SO.useCallback)((() => {
        kO(!1)
      }), []);
      return (0, Wa.e)(aO, LO), (0, QO.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: aO,
        children: [(0, QO.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            kO(!uO)
          },
          children: [(0, QO.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, QO.jsx)(qa, {
              category: MO
            })
          }), (0, QO.jsx)("span", {
            children: HO(da(MO))
          }), (0, QO.jsx)(dO.b, {
            name: uO ? "caret-up" : "caret-down"
          })]
        }), uO && (0, QO.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: DO.map((OO => (0, QO.jsxs)("div", {
            className: IO()("CreativeCategoryDropdownOption", {
              Selected: MO === OO
            }),
            onClick: () => {
              TO(OO), kO(!1)
            },
            children: [(0, QO.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, QO.jsx)(qa, {
                category: OO
              })
            }), (0, QO.jsx)("span", {
              children: HO(da(OO))
            })]
          }, null !== OO && void 0 !== OO ? OO : "all")))
        })]
      })
    }
    const ca = (0, SO.memo)((function(OO) {
      let {
        creativeScrollDiv: DO,
        playerInvenNumSlots: MO,
        getSetHoveringForIdx: TO,
        getPointerDownForIdx: HO,
        getPointerUpForIdx: uO,
        creativeSearchVal: aO,
        setCreativeSearchVal: LO,
        creativeCategory: gO,
        setCreativeCategory: zO,
        show: PO
      } = OO;
      const {
        t: xO
      } = (0, UO.E)(), XO = (0, vO.i)("creativeVisibility"), {
        userContext: wO
      } = (0, pO.d)(), KO = (0, ZO.i)("canUseDevCreativeItems"), sO = wO.playerHasRank("developer") || !!KO, AO = (0, SO.useMemo)((() => Ba("", XO, sO)), [XO, sO]);
      (0, SO.useEffect)((() => {
        const OO = (0, dH.creativeItemIds)();
        EO.gameBridge.send("prewarmCreativeIcons", AO.filter((DO => !(0, dH.showOnlyInCreativeCategory)(OO[DO]))).slice(0, 63).map((DO => String(OO[DO]))))
      }), [AO]);
      const RO = (0, SO.useMemo)((() => {
          const OO = (0, dH.creativeItemIds)(),
            DO = new Set(AO.map((DO => (0, dH.creativeCategoryOf)(OO[DO]))));
          return dH.creativeItemCategories.filter((OO => DO.has(OO)))
        }), [AO]),
        jO = null !== gO && RO.includes(gO) ? gO : null,
        eO = (0, SO.useMemo)((() => "" === aO ? AO : Ba(aO, XO, sO)), [AO, aO, XO, sO]),
        yO = (0, SO.useMemo)((() => {
          const OO = (0, dH.creativeItemIds)();
          return null !== jO ? eO.filter((DO => (0, dH.creativeCategoryOf)(OO[DO]) === jO)) : "" === aO ? eO.filter((DO => !(0, dH.showOnlyInCreativeCategory)(OO[DO]))) : eO
        }), [eO, jO, aO]),
        iO = TO();

      function YO(OO) {
        zO(OO), DO.current.scrollTop = 0
      }
      const WO = [null, ...RO],
        {
          isTouchScreen: fO
        } = (0, CO.n)(["isTouchScreen"]),
        NO = !fO,
        lO = (0, SO.useRef)(null),
        [qO, hO] = (0, SO.useState)(0);
      (0, SO.useEffect)((() => {
        const OO = lO.current;
        if (!OO) return;
        const DO = new ResizeObserver((OO => {
          hO(OO[0].contentRect.height)
        }));
        return DO.observe(OO), () => {
          DO.disconnect()
        }
      }), [NO]);
      const rO = (0, SO.useRef)(null),
        cO = (0, SO.useCallback)((function OO() {
          "up" === rO.current ? DO.current.scrollTop -= 10 : "down" === rO.current && (DO.current.scrollTop += 10), rO.current && requestAnimationFrame(OO)
        }), [DO]),
        JO = (0, SO.useCallback)((function(OO) {
          rO.current || (rO.current = OO, cO())
        }), [cO]);

      function BO() {
        rO.current = null
      }
      const mO = (0, SO.useRef)({
        creativeSearchVal: aO,
        setCreativeSearchVal: LO
      });
      mO.current = {
        creativeSearchVal: aO,
        setCreativeSearchVal: LO
      };
      const [FO] = (0, SO.useState)((() => new Na((OO => {
        mO.current.setCreativeSearchVal(OO)
      }), 250, GO.m))), tO = OO => {
        var MO;
        null === (MO = DO.current) || void 0 === MO || MO.classList.toggle("CreativeItemSlotsStale", OO)
      };
      (0, kO.f)(fa.e, (OO => {
        FO.setHeld(OO), OO || tO(!1)
      })), (0, SO.useEffect)((() => FO.flush), [FO]);
      const oO = (0, QO.jsx)(Qa.b, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: aO,
          maxLength: 1e4,
          onValueChange: (OO, DO) => {
            "" === FO.getTyped(mO.current.creativeSearchVal) && "" !== OO && zO(null), FO.type(OO), tO(FO.isHeld())
          },
          onEnter: FO.flush,
          blurOnEnter: !0
        }),
        VO = (0, QO.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [fO && (0, QO.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, QO.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                JO("up")
              },
              onPointerLeave: BO,
              onPointerUp: BO,
              children: (0, QO.jsx)(dO.b, {
                name: "arrow-up"
              })
            }), (0, QO.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                JO("down")
              },
              onPointerLeave: BO,
              onPointerUp: BO,
              children: (0, QO.jsx)(dO.b, {
                name: "arrow-up"
              })
            })]
          }), (0, QO.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: DO,
            children: [0 === yO.length && "" !== aO && (0, QO.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: xO("general:noResults")
            }), (0, QO.jsx)(aa.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [aO, jO],
              observerRoot: "CreativeItemSlots",
              observing: PO,
              children: yO.map((OO => {
                const DO = MO + OO;
                return (0, QO.jsx)(MD, {
                  idx: DO,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: TO(DO),
                  pointerDown: HO(DO),
                  pointerUp: uO(DO)
                }, DO)
              }))
            })]
          })]
        });
      return (0, QO.jsxs)("div", {
        className: IO()("CreativeItemSlotsWrapper", NO ? "WithRail" : "WithDropdown"),
        children: [NO && (0, QO.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: lO,
          style: {
            "--rail-height": qO > 0 ? `${qO}px` : void 0,
            "--tab-rows": Math.ceil(WO.length / 2)
          },
          children: WO.map((OO => (0, QO.jsx)(ha, {
            labelKey: da(OO),
            isSelected: jO === OO,
            onSelect: () => {
              YO(OO)
            },
            setHovered: iO,
            children: (0, QO.jsx)(qa, {
              category: OO
            })
          }, null !== OO && void 0 !== OO ? OO : "all")))
        }), (0, QO.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, QO.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [oO, !NO && (0, QO.jsx)(ra, {
              categories: WO,
              selectedCategory: jO,
              onSelect: YO
            })]
          }), VO]
        })]
      })
    }));

    function Ja(OO) {
      var DO;
      return null !== (DO = (0, lH.i)(OO)) && void 0 !== DO ? DO : ""
    }

    function Ba(OO, DO, MO) {
      let {
        publicLobby: TO,
        shownInGame: SO
      } = DO;
      const HO = OO.toLowerCase(),
        IO = (0, dH.creativeItemIds)(),
        uO = OO => {
          var DO;
          const HO = IO[OO];
          return !(0, dH.itemIsDisabled)(HO, TO, null === (DO = SO[Ja(HO)]) || void 0 === DO || DO, MO)
        };
      if ("" === HO) return IO.map(((OO, DO) => DO)).filter((OO => !(0, dH.showOnlyInCreativeSearch)(IO[OO]))).filter(uO);
      const kO = function(OO, DO) {
        const MO = [],
          TO = [],
          SO = [];
        for (const [HO, IO] of OO.entries()) IO === DO ? MO.push(HO) : la(IO, DO) ? TO.push(HO) : IO.includes(DO) && SO.push(HO);
        return [...MO, ...TO, ...SO]
      }(IO.map((OO => Ja(OO).toLowerCase())), HO);
      for (const [aO, QO] of(0, dH.creativeAltNames)())
        for (const OO of QO)
          if (OO.toLowerCase().includes(HO)) {
            const OO = IO.indexOf(aO);
            kO.includes(OO) || kO.push(OO)
          } return kO.filter(uO)
    }
    var ma = MO(38963);

    function Fa(OO) {
      return OO > zD.e
    }

    function ta(OO) {
      const DO = OO / 2,
        MO = [];
      for (let TO = 0; TO < DO / 6; TO++)
        for (let OO = 0; OO < 12; OO++) {
          const SO = OO < 6 ? 0 : DO;
          MO.push(SO + 6 * TO + OO % 6)
        }
      return MO
    }

    function oa(OO) {
      let {
        numSlots: DO,
        renderSlot: MO
      } = OO;
      const {
        t: TO
      } = (0, UO.E)(), HO = (0, SO.useRef)(null);
      var IO;
      return IO = HO, (0, SO.useLayoutEffect)((() => {
        var OO;
        const DO = null === (OO = IO.current) || void 0 === OO ? void 0 : OO.closest(".InvenBody");
        if (!DO) return;
        const MO = () => {
          DO.style.zoom = "";
          const OO = parseFloat(getComputedStyle(document.documentElement).fontSize),
            MO = window.innerWidth - 2 * OO,
            TO = DO.getBoundingClientRect().width;
          TO > MO && (DO.style.zoom = "" + MO / TO)
        };
        return MO(), window.addEventListener("resize", MO), () => {
          window.removeEventListener("resize", MO), DO.style.zoom = ""
        }
      }), [IO]), (0, QO.jsxs)("div", {
        ref: HO,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, QO.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: TO("doubleChest:title")
        }), (0, QO.jsx)("div", {
          className: "GridItemSlots",
          children: ta(DO).map((OO => MO(OO)))
        })]
      })
    }

    function va(OO) {
      let {
        WM: DO,
        initialPasskey: MO
      } = OO;
      const {
        t: TO
      } = (0, UO.E)(), [HO, IO] = (0, SO.useState)(MO), [uO, kO] = (0, SO.useState)(MO);
      (0, SO.useEffect)((() => {
        IO(MO), kO(MO)
      }), [...DO]);
      return (0, QO.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, QO.jsx)("div", {
          className: "SmallTextBold",
          children: TO("ironChest:currentPasskey", {
            currentPasskey: HO.join("")
          })
        }), (0, QO.jsx)(Gk, {
          className: "IronChestPasskeyEditor",
          AI: uO,
          onPasskeyUpdated: kO,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            EO.gameBridge.send("changeIronChestPasskey", {
              pos: [...DO],
              AI: [...uO]
            }), IO([...uO])
          }
        })]
      })
    }

    function Va(OO, DO) {
      return "Iron" === OO.type && OO.ironChest.ownerDbId === DO
    }

    function ba(OO) {
      let {
        variation: DO,
        canCraft: MO,
        show: TO,
        creativeMounted: SO,
        specialItemRef: HO,
        draggedInfo: uO,
        getSetHovering: kO,
        getPointerDownForIdx: aO,
        getPointerUpForIdx: LO,
        enchantingTablePosition: gO,
        enchantingTableBlockName: zO,
        selectedCraftable: EO,
        dispatchSelectedCraftable: PO,
        creativeScrollDiv: xO,
        creativeSearchVal: XO,
        setCreativeSearchVal: wO,
        creativeCategory: CO,
        setCreativeCategory: ZO,
        onCraft: KO
      } = OO;
      const {
        userContext: sO
      } = (0, pO.d)(), {
        t: AO
      } = (0, UO.E)(), RO = (0, vO.e)("inventory", (OO => OO.chest)), jO = (0, vO.e)("inventory", (OO => OO.player.length)), eO = (0, vO.e)("inventory", (OO => OO.creative));
      if (0 === jO) return null;
      let yO, iO;
      const YO = OO => {
          const DO = jO + OO;
          return (0, QO.jsx)(MD, {
            idx: DO,
            draggedInfo: uO,
            specialItemInfo: HO.current,
            setHovered: kO(DO),
            pointerDown: aO(DO),
            pointerUp: LO(DO)
          }, DO)
        },
        WO = RO ? (0, ma.c)(RO.type) : null;
      if (WO) yO = IO()("InvenLeftSideChestCustom", WO.className), iO = (0, QO.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: WO.render({
          WM: RO.pos,
          renderSlot: YO
        })
      });
      else if (RO) {
        const OO = RO.pos,
          DO = "Iron" === RO.type || "Moonstone" === RO.type ? RO.type : "Standard";
        yO = `InvenLeftSideChest${DO}`;
        const MO = Fa(RO.numSlots);
        iO = (0, QO.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [Va(RO, sO.whamm) && (0, QO.jsx)(va, {
            WM: OO,
            initialPasskey: RO.ironChest.AI
          }), MO && (0, QO.jsx)(oa, {
            numSlots: RO.numSlots,
            renderSlot: YO
          }), !MO && (0, QO.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, QO.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: AO("Moonstone" === DO ? "item:moonstoneChest" : "Iron" === DO ? "item:ironChest" : "item:chest")
            }), (0, QO.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(RO.numSlots).fill(0).map(((OO, DO) => YO(DO)))
            })]
          })]
        })
      } else if (!eO || DO && MO)
        if (MO && "Enchanting Table" === DO) yO = `InvenLeftSide${(null!==zO&&void 0!==zO?zO:"").replace(/ /gi,"")}`, iO = (0, QO.jsx)(Sa, {
          specialItemInfo: HO.current,
          setHovered: kO,
          pointerDown: aO(VO),
          pointerUp: LO(VO),
          enchantingTablePosition: gO,
          enchantingTableBlockName: zO
        });
        else if (MO && "Salvaging Table" === DO) yO = "InvenLeftSideSalvagingTable", iO = (0, QO.jsx)(Ia, {
        specialItemInfo: HO.current,
        setSpecialItemInfo: OO => {
          HO.current = OO
        },
        setHovered: kO,
        pointerDown: aO(VO),
        pointerUp: LO(VO)
      });
      else {
        if (!MO) return null;
        yO = `InvenLeftSide${(null!==DO&&void 0!==DO?DO:"HandCrafting").replace(/ /gi,"")}`, iO = (0, QO.jsx)(Ya, {
          show: TO,
          onCraft: KO,
          craftingStation: DO,
          selectedCraftable: EO,
          dispatchSelectedCraftable: PO,
          setHovered: kO()
        })
      } else yO = "InvenLeftSideCreative", iO = SO ? (0, QO.jsx)(ca, {
        creativeScrollDiv: xO,
        playerInvenNumSlots: jO,
        getSetHoveringForIdx: kO,
        getPointerDownForIdx: aO,
        getPointerUpForIdx: LO,
        creativeSearchVal: XO,
        setCreativeSearchVal: wO,
        creativeCategory: CO,
        setCreativeCategory: ZO,
        show: TO
      }) : null;
      const fO = !!RO || MO && !!DO;
      return (0, QO.jsx)(CS.b, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${yO}`,
        "data-pad-inventory-start": fO ? "" : void 0,
        children: iO
      })
    }
    var Ga = MO(664),
      na = MO(23971),
      OQ = MO(23978),
      DQ = MO(23984);
    const MQ = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: MO(23991)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: OQ
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: DQ
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: MO(23994)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: na
      }
    };

    function TQ(OO) {
      const {
        sprite: DO,
        image: MO
      } = MQ[OO];
      return sk(DO, Zk.k.ITEM, MO)
    }

    function SQ(OO) {
      let {
        draggedInfo: DO,
        specialItemInfo: MO,
        craftFlyAnims: TO,
        getSetHovering: SO,
        getPointerDownForIdx: HO,
        getPointerUpForIdx: IO,
        variation: uO,
        canCraft: kO,
        isNewSlot: aO
      } = OO;
      const LO = (0, vO.e)("inventory", (OO => OO.player.length));
      return 0 === LO ? null : (0, QO.jsxs)(CS.b, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, QO.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(Ga.e.length).fill(0).map(((OO, gO) => {
            const zO = LO - Ga.e.length + gO;
            return (0, QO.jsx)(MD, {
              idx: zO,
              draggedInfo: DO,
              specialItemInfo: MO,
              craftFlyHoldbackInfo: aD(TO, zO),
              setHovered: SO(zO),
              pointerDown: HO(zO),
              pointerUp: IO(zO),
              defaultIconB64: TQ(Ga.e[gO]),
              variation: kO ? uO : void 0,
              showNewDot: aO(zO)
            }, zO)
          }))
        }), (0, QO.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(LO - 10 - Ga.e.length).fill(0).map(((OO, gO) => {
            const zO = LO - Ga.e.length - gO - 1;
            return (0, QO.jsx)(MD, {
              idx: zO,
              draggedInfo: DO,
              specialItemInfo: MO,
              craftFlyHoldbackInfo: aD(TO, zO),
              setHovered: SO(zO),
              pointerDown: HO(zO),
              pointerUp: IO(zO),
              variation: kO ? uO : void 0,
              showNewDot: aO(zO)
            }, zO)
          }))
        })]
      })
    }
    var HQ = MO(3320),
      IQ = MO(3311),
      uQ = MO(5791);
    const kQ = ["Unable to create vertex buffer"];
    let aQ = {};
    (0, IQ.onGameReset)((() => {
      aQ = {}
    }));
    var QQ = MO(42206);

    function LQ(OO) {
      const {
        e: DO,
        idx: MO
      } = OO, TO = (0, bO.j)(OO.readInventory(), MO), SO = (0, bO.p)(DO); - 1 === MO ? function(OO, DO) {
        const {
          draggedInfoRef: MO,
          removeItem: TO,
          removeDraggedInfoRef: SO,
          close: HO
        } = OO;
        if (MO.current) {
          const OO = DO && MO.current.amount || 1;
          TO(MO.current.idx, OO, !0) && (MO.current.amount -= OO, MO.current.amount <= 0 && SO())
        } else DO && HO()
      }(OO, SO) : MO === VO ? function(OO, DO) {
        const {
          e: MO,
          draggedInfoRef: TO,
          specialItemRef: SO,
          moveAmtIntoSlot: HO,
          removeDraggedInfoRef: IO
        } = OO;
        if ((0, bO.z)(MO) && SO.current) SO.current = null;
        else if (TO.current && SO.current && (TO.current.idx === SO.current.idx || (0, QQ.b)(TO.current, SO.current)) && TO.current.amount > 0 && SO.current.amount > 0 && SO.current.amount < Vk.g.maxItemStackSize)
          if (TO.current.idx === SO.current.idx) {
            if (DO) {
              const OO = Math.min(TO.current.amount, Vk.g.maxItemStackSize - SO.current.amount);
              SO.current.amount += OO, TO.current.amount -= OO
            } else TO.current.amount--, SO.current.amount++;
            TO.current.amount <= 0 && IO()
          } else if (DO) {
          const OO = Math.min(TO.current.amount, Vk.g.maxItemStackSize - SO.current.amount);
          HO(SO.current.idx, OO) && (SO.current.amount += OO)
        } else {
          HO(SO.current.idx, 1) && SO.current.amount++
        } else if (TO.current && !SO.current && !DO && TO.current.amount > 0) TO.current.amount--, SO.current = {
          idx: TO.current.idx,
          name: TO.current.name,
          attributes: TO.current.attributes,
          amount: 1
        }, TO.current.amount <= 0 && IO();
        else {
          const OO = TO.current;
          TO.current = SO.current, SO.current = OO
        }
      }(OO, SO) : (0, bO.z)(DO) ? function(OO, DO) {
        var MO, TO;
        const {
          idx: SO,
          draggedInfoRef: HO,
          specialItemRef: IO,
          canCraft: uO,
          variation: kO,
          swapSlots: aO,
          moveIntoSlots: QO
        } = OO;
        if (!DO) return;
        let LO = DO.amount;
        SO === (null === (MO = HO.current) || void 0 === MO ? void 0 : MO.idx) && (LO = HO.current.amount <= 0 ? 0 : DO.amount - HO.current.amount);
        SO === (null === (TO = IO.current) || void 0 === TO ? void 0 : TO.idx) && (LO = IO.current.amount <= 0 ? 0 : DO.amount - IO.current.amount);
        if (0 === LO) return;
        const gO = OO.readInventory(),
          zO = gO.player.length,
          EO = gO.chest,
          PO = zO - Ga.e.length,
          xO = () => {
            if (!(0, GO.m)()) return void QO(10, PO, SO, LO);
            const OO = OO => {
              const MO = (0, bO.j)(gO, OO);
              return MO ? {
                amount: MO.amount,
                stacksWithMoved: (0, QQ.b)(MO, DO)
              } : null
            };
            for (const DO of ((OO, DO, MO, TO, SO) => {
                const HO = [];
                let IO = TO;
                if (null !== TO) {
                  let uO = 0;
                  for (let TO = DO; TO < MO; TO++) {
                    const DO = OO(TO);
                    null !== DO && void 0 !== DO && DO.stacksWithMoved && null !== DO.amount && DO.amount > 0 && (uO += Math.max(0, SO - DO.amount))
                  }
                  const kO = Math.min(TO, uO);
                  if (kO > 0 && (HO.push({
                      start: DO,
                      end: MO,
                      amount: kO
                    }), IO = TO - kO), IO <= 0) return HO
                }
                for (let uO = MO - 1; uO >= DO; uO--)
                  if (null === OO(uO)) {
                    HO.push({
                      start: uO,
                      end: uO + 1,
                      amount: IO
                    });
                    break
                  } return HO
              })(OO, 10, PO, LO, Vk.g.maxItemStackSize)) QO(DO.start, DO.end, SO, DO.amount)
          };
        if (!uO || "Enchanting Table" !== kO && "Salvaging Table" !== kO) {
          const MO = (0, FO.Gb)(DO.name),
            TO = MO ? (0, FO.Db)(MO) : null;
          if (!Ga.e.includes(MO) || SO !== TO && (0, bO.l)(gO, OO.itemInfo, TO, SO))
            if (EO) {
              const [OO, DO] = (0, bO.x)(gO, SO);
              QO(OO, DO, SO, LO)
            } else gO.creative ? SO < 10 ? xO() : SO < zO ? QO(0, 10, SO, LO) : QO(0, zO - Ga.e.length, SO, null !== DO.amount ? Vk.g.maxItemStackSize : null) : SO < 10 ? xO() : QO(0, 10, SO, LO);
          else SO < zO - Ga.e.length || SO >= zO ? aO(TO, SO) : (QO(0, zO - Ga.e.length, TO, LO), ck.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else IO.current = {
          idx: SO,
          name: DO.name,
          attributes: DO.attributes,
          amount: null !== DO.amount ? LO : 0
        }
      }(OO, TO) : OO.draggedInfoRef.current ? function(OO, DO, MO, TO) {
        const {
          draggedInfoRef: SO,
          specialItemRef: HO,
          moveAmtIntoSlot: IO,
          swapSlots: uO,
          removeItem: kO,
          removeDraggedInfoRef: aO
        } = OO, QO = OO.readInventory(), LO = SO.current.idx;
        if (MO && (DO === LO || (0, QQ.b)(SO.current, MO)) && SO.current.amount > 0 && (0, bO.b)(MO) > 0 && (MO.amount < Vk.g.maxItemStackSize || DO === LO)) TO ? MO.amount + SO.current.amount <= Vk.g.maxItemStackSize || DO === LO ? IO(DO, SO.current.amount) : IO(DO, Vk.g.maxItemStackSize - MO.amount) : IO(DO, 1);
        else if (SO.current.amount > 0 && !MO) IO(DO, TO ? SO.current.amount : 1);
        else if (TO || MO || 0 === SO.current.amount)
          if (QO.creative && !QO.chest && DO >= QO.player.length) {
            const OO = 0 === SO.current.amount ? 1 : SO.current.amount;
            kO(SO.current.idx, OO, !1) && aO()
          } else {
            var gO;
            const MO = (null === (gO = HO.current) || void 0 === gO ? void 0 : gO.idx) === DO;
            if (uO(DO, SO.current.idx)) {
              const TO = OO.readInventory(),
                IO = (0, bO.j)(TO, LO),
                uO = !TO.chest && TO.creative && SO.current.idx >= TO.player.length;
              if (IO && SO.current.idx !== DO && !uO) {
                let OO = (0, bO.b)(IO);
                MO && (OO -= HO.current.amount), SO.current = MO && 0 === OO ? null : {
                  idx: SO.current.idx,
                  name: IO.name,
                  attributes: IO.attributes,
                  amount: OO
                }
              } else aO()
            }
          }
        else IO(DO, 1)
      }(OO, MO, TO, SO) : function(OO, DO, MO, TO) {
        var SO;
        const {
          draggedInfoRef: HO,
          specialItemRef: IO
        } = OO;
        if (!MO) return;
        let uO = (0, bO.b)(MO);
        const kO = (null === (SO = IO.current) || void 0 === SO ? void 0 : SO.idx) === DO;
        kO && (uO -= IO.current.amount);
        TO || (uO = Math.ceil(uO / 2));
        HO.current = kO && 0 === uO ? null : {
          idx: DO,
          name: MO.name,
          attributes: MO.attributes,
          amount: uO
        }
      }(OO, MO, TO, SO)
    }

    function gQ(OO, DO, MO) {
      return Math.round((DO + OO) * MO) / MO - DO
    }
    const zQ = new WeakMap;

    function EQ(OO) {
      const DO = window.devicePixelRatio || 1,
        MO = zQ.get(OO);
      if (MO && MO.pixelRatio === DO && MO.width === window.innerWidth && MO.height === window.innerHeight) return MO;
      let TO = 0,
        SO = 0;
      const HO = OO.offsetParent;
      if (HO) {
        const OO = HO.getBoundingClientRect();
        TO = OO.left + HO.clientLeft, SO = OO.top + HO.clientTop
      }
      const IO = {
        left: TO,
        top: SO,
        pixelRatio: DO,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, XD.bb)(document)
      };
      return zQ.set(OO, IO), IO
    }

    function PQ(OO, DO, MO) {
      const {
        left: TO,
        top: SO,
        pixelRatio: HO
      } = EQ(OO);
      return `translate(${gQ(DO,TO,HO)}px, ${gQ(MO,SO,HO)}px)`
    }

    function xQ(OO) {
      const {
        halfRem: DO
      } = EQ(OO);
      return PQ(OO, DO, DO)
    }

    function XQ(OO, DO) {
      return !!DO && DO.name === OO.name
    }

    function pQ(OO) {
      return (0, SO.useMemo)((() => {
        const DO = new Map;
        return function() {
          let MO = DO.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === MO && (MO = OO(...arguments), DO.set(arguments.length <= 0 ? void 0 : arguments[0], MO)), MO
        }
      }), [OO])
    }
    var wQ = MO(7725);

    function CQ(OO, DO, MO) {
      let TO = 0,
        SO = null;
      const HO = () => {
        const MO = OO.slice(TO, TO + 12);
        return TO += MO.length, DO(MO) && TO < OO.length
      };
      if (!HO()) return null;
      const IO = () => {
        SO = function(OO) {
          let DO = !1;
          const MO = (0, wQ.v)((() => {
            MO(), queueMicrotask((() => {
              DO || OO()
            }))
          }));
          return () => {
            DO = !0, MO()
          }
        }((() => {
          SO = null;
          let OO = !1;
          try {
            OO = HO()
          } finally {
            OO ? IO() : MO()
          }
        }))
      };
      return IO(), {
        cancel: () => {
          var OO;
          null === (OO = SO) || void 0 === OO || OO(), SO = null
        }
      }
    }

    function ZQ(OO, DO) {
      return Math.hypot(OO.x - DO.x, OO.y - DO.y) <= 24
    }

    function KQ(OO, DO) {
      const MO = OO.player.length;
      return !(DO < 0) && (DO < MO ? DO < MO - Ga.e.length : !!OO.chest && DO < MO + OO.chest.numSlots)
    }

    function UQ(OO, DO, MO) {
      var TO, SO;
      const HO = (0, bO.j)(OO, DO.idx);
      if (!HO || null === HO.amount || DO.amount <= 0 || !KQ(OO, DO.idx)) return null;
      const IO = OO.player.length,
        uO = !!(0, ma.c)(null !== (TO = null === (SO = OO.chest) || void 0 === SO ? void 0 : SO.type) && void 0 !== TO ? TO : null);
      if (DO.idx >= IO && uO) return null;
      let kO = Vk.g.maxItemStackSize - HO.amount;
      const aO = function(OO) {
          var DO, MO;
          const TO = [],
            SO = OO.player.length + (null !== (DO = null === (MO = OO.chest) || void 0 === MO ? void 0 : MO.numSlots) && void 0 !== DO ? DO : 0);
          for (let HO = 0; HO < SO; HO++) KQ(OO, HO) && TO.push(HO);
          return TO
        }(OO).flatMap((TO => {
          const SO = (0, bO.j)(OO, TO),
            kO = TO >= IO;
          return TO !== DO.idx && TO !== (null === MO || void 0 === MO ? void 0 : MO.idx) && !(uO && kO) && !!SO && null !== SO.amount && SO.amount > 0 && (0, QQ.b)(SO, HO) ? [{
            idx: TO,
            amount: SO.amount
          }] : []
        })),
        QO = OO => OO >= Vk.g.maxItemStackSize ? 1 : 0;
      aO.sort(((OO, DO) => QO(OO.amount) - QO(DO.amount)));
      const LO = [];
      for (const zO of aO) {
        if (kO <= 0) break;
        const OO = Math.min(zO.amount, kO);
        LO.push({
          from: zO.idx,
          amount: OO
        }), kO -= OO
      }
      if (0 === LO.length) return null;
      const gO = (null === MO || void 0 === MO ? void 0 : MO.idx) === DO.idx ? MO.amount : 0;
      return {
        moves: LO,
        heldBase: HO.amount - gO
      }
    }

    function sQ(OO, DO, MO, TO) {
      if (DO.amount <= 0 || MO === (null === TO || void 0 === TO ? void 0 : TO.idx) || !KQ(OO, MO) || function(OO, DO) {
          return OO.creative && !OO.chest && DO >= OO.player.length
        }(OO, DO.idx)) return null;
      const SO = (0, bO.j)(OO, MO);
      var HO;
      if (MO === DO.idx) return Vk.g.maxItemStackSize - (SO ? (null !== (HO = SO.amount) && void 0 !== HO ? HO : 0) - DO.amount : 0);
      if (!SO) return Vk.g.maxItemStackSize;
      if (null === SO.amount || !(0, QQ.b)(SO, DO)) return null;
      const IO = Vk.g.maxItemStackSize - SO.amount;
      return IO > 0 ? IO : null
    }
    const AQ = "data-spread-amount";

    function RQ() {
      return EO.gameBridge.latest("inventory")
    }
    const jQ = new WeakSet;

    function eQ(OO, DO, MO) {
      if (!XQ(OO, DO)) return null;
      const TO = DO.amount - ((null === MO || void 0 === MO ? void 0 : MO.idx) === OO.idx ? MO.amount : 0);
      return function(OO) {
        return jQ.has(OO)
      }(OO) && TO < OO.amount ? TO > 0 ? TO : null : DO.amount < OO.amount ? null : OO.amount
    }

    function yQ(OO) {
      return "mouse" === OO.pointerType && void 0 !== OO.pointerId && !(0, bO.z)(OO)
    }

    function iQ(OO) {
      return document.querySelectorAll(`[data-inven-idx="${OO}"]`)
    }

    function YQ(OO) {
      for (const DO of OO) iQ(DO).forEach((OO => {
        OO.removeAttribute(AQ)
      }))
    }

    function WQ(OO) {
      const {
        show: DO
      } = OO, MO = (0, SO.useRef)(OO);
      MO.current = OO;
      const TO = (0, SO.useRef)(null),
        HO = (0, SO.useRef)(null),
        IO = (0, SO.useRef)(null),
        uO = (0, SO.useRef)(function() {
          let OO = null;
          return {
            AL: DO => {
              OO = {
                ...DO,
                lifted: !1
              }
            },
            lift: (DO, MO, TO, SO) => {
              var HO;
              (null === (HO = OO) || void 0 === HO ? void 0 : HO.pointerId) === DO && (SO === OO.idx && ZQ(OO, {
                x: MO,
                y: TO
              }) ? OO.lifted = !0 : OO = null)
            },
            take: DO => {
              const MO = OO;
              if (OO = null, null === MO || void 0 === MO || !MO.lifted || MO.idx !== DO.idx) return !1;
              const TO = DO.timeStamp - MO.timeStamp;
              return TO >= 0 && TO <= 400 && ZQ(MO, DO)
            },
            forget: () => {
              OO = null
            }
          }
        }()),
        kO = (0, SO.useRef)([]),
        aO = (0, SO.useRef)(null),
        QO = (0, SO.useRef)(null),
        LO = (OO, DO) => function(OO, DO, MO, TO, SO) {
          if (0 === MO.length) return [];
          const HO = "even" === TO ? Math.floor(DO.amount / MO.length) : 1;
          return MO.map((MO => {
            var TO;
            return {
              idx: MO,
              amount: Math.min(HO, null !== (TO = sQ(OO, DO, MO, SO)) && void 0 !== TO ? TO : 0)
            }
          })).filter((OO => OO.amount > 0))
        }(RQ(), DO, OO.slots, OO.mode, MO.current.specialItemRef.current),
        gO = (0, SO.useCallback)((() => {
          var OO;
          const DO = HO.current;
          return HO.current = null, null === (OO = IO.current) || void 0 === OO || OO.remove(), IO.current = null, YQ(kO.current), kO.current = [], DO
        }), []),
        zO = () => {
          QO.current = null
        },
        PO = (0, SO.useCallback)((() => {
          var OO;
          null === (OO = QO.current) || void 0 === OO || OO.cancel(), QO.current = null
        }), []),
        xO = () => {
          const OO = gO();
          null !== OO && void 0 !== OO && OO.touch && (aO.current = OO.pointerId);
          const {
            draggedInfoRef: DO,
            click: TO,
            itemsMoveable: SO,
            moveAmtIntoSlot: HO,
            rerender: IO
          } = MO.current, uO = DO.current;
          if (!OO || !uO || !SO) return;
          if (1 === OO.slots.length) return void TO(OO.press, OO.slots[0]);
          const kO = LO(OO, uO).sort(((OO, DO) => Number(OO.idx === uO.idx) - Number(DO.idx === uO.idx)));
          QO.current = CQ(kO, (OO => {
            if (DO.current !== uO || !MO.current.itemsMoveable) return !1;
            for (const MO of OO) DO.current && HO(MO.idx, MO.amount);
            return IO(), DO.current === uO
          }), zO)
        },
        XO = OO => {
          HO.current = OO;
          const DO = OO => {
              var DO;
              const TO = HO.current;
              if (!TO || OO.pointerId !== TO.pointerId || (0, ga.p)(OO)) return;
              if (0 === (OO.buttons & (0 === TO.button ? 1 : 2))) return void xO();
              const {
                draggedInfoRef: SO,
                specialItemRef: IO
              } = MO.current, uO = SO.current, aO = null === (DO = document.elementFromPoint(OO.clientX, OO.clientY)) || void 0 === DO ? void 0 : DO.closest("[data-inven-idx]"), QO = aO ? parseInt(aO.getAttribute("data-inven-idx")) : NaN;
              uO && !Number.isNaN(QO) && function(OO, DO, MO, TO, SO) {
                return !MO.includes(TO) && MO.length < DO.amount && null !== sQ(OO, DO, TO, SO)
              }(RQ(), uO, TO.slots, QO, IO.current) && (TO.slots.push(QO), (OO => {
                YQ(kO.current);
                const DO = MO.current.draggedInfoRef.current,
                  TO = DO && OO.slots.length >= 2 ? LO(OO, DO) : [];
                for (const MO of TO) iQ(MO.idx).forEach((OO => {
                  OO.setAttribute(AQ, String(MO.amount))
                }));
                kO.current = TO.map((OO => OO.idx))
              })(TO))
            },
            TO = OO => {
              const DO = HO.current;
              OO.pointerId === (null === DO || void 0 === DO ? void 0 : DO.pointerId) && (DO.touch && "pointercancel" === OO.type ? gO() : xO())
            },
            SO = () => {
              var OO;
              if (null !== (OO = HO.current) && void 0 !== OO && OO.touch) return aO.current = HO.current.pointerId, void gO();
              xO()
            },
            uO = OO => {
              OO.preventDefault()
            };
          document.addEventListener("pointermove", DO, !0), document.addEventListener("pointerup", TO, !0), document.addEventListener("pointercancel", TO, !0), document.addEventListener("dragstart", uO, !0), window.addEventListener("blur", SO), IO.current = {
            remove: () => {
              document.removeEventListener("pointermove", DO, !0), document.removeEventListener("pointerup", TO, !0), document.removeEventListener("pointercancel", TO, !0), document.removeEventListener("dragstart", uO, !0), window.removeEventListener("blur", SO)
            }
          }
        },
        pO = OO => {
          var DO, TO;
          const {
            draggedInfoRef: SO,
            specialItemRef: HO,
            rerender: IO
          } = MO.current, uO = SO.current;
          if (!uO || uO.idx !== OO) return !1;
          const kO = UQ(RQ(), uO, HO.current);
          if (!kO) return !1;
          let aO = 0;
          const LO = (null !== (DO = null === (TO = (0, bO.j)(RQ(), OO)) || void 0 === TO ? void 0 : TO.amount) && void 0 !== DO ? DO : 0) - kO.heldBase;
          return QO.current = CQ(kO.moves, (DO => {
            if (SO.current !== uO || !MO.current.itemsMoveable) return !1;
            const TO = aO;
            for (const MO of DO) HO = OO, QO = MO.from, gO = MO.amount, EO.gameBridge.send("moveInventoryItem", {
              from: QO,
              to: HO,
              amount: gO
            }) && (aO += MO.amount);
            var HO, QO, gO, zO, PO;
            aO > TO && (uO.amount = (null !== (zO = null === (PO = (0, bO.j)(RQ(), OO)) || void 0 === PO ? void 0 : PO.amount) && void 0 !== zO ? zO : kO.heldBase + aO) - LO, jQ.add(uO), IO());
            return aO > TO
          }), zO), aO > 0
        },
        wO = (OO, DO) => !!pO(DO) && (aO.current = OO.pointerId, !0),
        CO = (OO, DO) => {
          var SO;
          const {
            draggedInfoRef: IO,
            specialItemRef: kO,
            click: LO
          } = MO.current, gO = function(OO) {
            return (0, bO.r)(OO) && void 0 !== OO.pointerId && !(0, bO.z)(OO)
          }(OO);
          if (aO.current = null, QO.current && (yQ(OO) || gO)) return void(gO && (aO.current = OO.pointerId));
          if (!yQ(OO) && !gO || DO < 0 || HO.current) return TO.current = null, uO.current.forget(), void LO(OO, DO);
          const zO = TO.current;
          TO.current = null;
          const EO = gO && 0 === OO.button ? {
              pointerId: OO.pointerId,
              idx: DO,
              x: OO.clientX,
              y: OO.clientY,
              timeStamp: OO.timeStamp
            } : null,
            PO = null !== EO && uO.current.take(EO);
          if (EO || uO.current.forget(), !gO && 0 === OO.button && (null === zO || void 0 === zO ? void 0 : zO.idx) === DO && OO.timeStamp - zO.timeStamp <= 500 && pO(DO)) return;
          const xO = IO.current;
          if (PO && (null === xO || void 0 === xO ? void 0 : xO.idx) === DO && wO(OO, DO)) return;
          if (xO && (gO ? 0 === OO.button : 0 === OO.button || 2 === OO.button) && null !== sQ(RQ(), xO, DO, kO.current)) return void XO({
            pointerId: OO.pointerId,
            button: OO.button,
            mode: 0 === OO.button ? "even" : "one",
            slots: [DO],
            press: OO,
            touch: gO
          });
          LO(OO, DO);
          const CO = !xO && (null === (SO = IO.current) || void 0 === SO ? void 0 : SO.idx) === DO;
          if (!gO && CO && 0 === OO.button && (TO.current = {
              idx: DO,
              timeStamp: OO.timeStamp
            }), EO && CO) {
            if (PO && wO(OO, DO)) return;
            uO.current.AL(EO)
          }
        },
        ZO = (0, SO.useRef)(CO);
      ZO.current = CO;
      const KO = (0, SO.useCallback)(((OO, DO) => {
        ZO.current(OO, DO)
      }), []);
      (0, SO.useEffect)((() => {
        if (!DO) return;
        const OO = uO.current,
          MO = DO => {
            var MO;
            const TO = null === (MO = document.elementFromPoint(DO.clientX, DO.clientY)) || void 0 === MO ? void 0 : MO.closest("[data-inven-idx]");
            OO.lift(DO.pointerId, DO.clientX, DO.clientY, TO ? parseInt(TO.getAttribute("data-inven-idx")) : NaN)
          },
          TO = () => {
            OO.forget()
          };
        return document.addEventListener("pointerup", MO, !0), document.addEventListener("pointercancel", TO, !0), () => {
          document.removeEventListener("pointerup", MO, !0), document.removeEventListener("pointercancel", TO, !0)
        }
      }), [DO]), (0, SO.useEffect)((() => (DO || (gO(), PO(), TO.current = null, uO.current.forget()), () => {
        gO(), PO()
      })), [DO, gO, PO]);
      const UO = (0, SO.useCallback)((() => null !== HO.current || null !== QO.current), []),
        sO = (0, SO.useCallback)((OO => aO.current === OO), []);
      return {
        slotPress: KO,
        spreadPending: UO,
        consumeSpreadRelease: (0, SO.useCallback)((OO => {
          const DO = aO.current === OO;
          return DO && (aO.current = null), DO
        }), []),
        touchPressConsumed: sO
      }
    }

    function fQ() {
      return EO.gameBridge.latest("inventory")
    }

    function NQ(OO, DO, MO) {
      return EO.gameBridge.send("removeInventoryItem", {
        slot: OO,
        amount: DO,
        drop: MO
      })
    }

    function lQ(OO) {
      return (0, bO.g)(OO, EO.gameBridge.latest("itemInfo"), EO.gameBridge.latest("stationItems").enchantable)
    }

    function dQ(OO) {
      let {
        show: DO,
        close: MO,
        canCraft: TO,
        variation: HO,
        inventoryItemsMoveable: IO,
        setCraftFlyAnims: uO
      } = OO;
      (0, vO.i)("itemInfo");
      const [kO, aO] = (0, SO.useState)(null), [QO, LO] = (0, SO.useState)(null), [gO, zO] = (0, SO.useState)(!1), PO = (0, SO.useRef)(null), xO = (0, SO.useRef)(null), XO = (0, SO.useRef)(null), pO = (0, SO.useRef)(null), [wO, CO] = (0, SO.useReducer)((OO => OO + 1), 0), ZO = (0, SO.useCallback)((() => {
        DO && CO()
      }), [DO, CO]), KO = (0, SO.useCallback)((() => {
        xO.current = null, hO.current = null, ZO()
      }), [ZO]), UO = (0, SO.useCallback)(((OO, DO) => {
        uO((MO => MO.map((MO => "ingredient" === MO.kind ? MO : MO.ca === OO ? {
          ...MO,
          ca: DO,
          to: (0, bO.c)(DO)
        } : MO.ca === DO ? {
          ...MO,
          ca: OO,
          to: (0, bO.c)(OO)
        } : MO))))
      }), [uO]), sO = (0, SO.useCallback)(((OO, DO) => {
        const MO = JO.current;
        if (MO.x = OO, MO.y = DO, PO.current) !BO.current.isTouch || BO.current.itemBeingDragged && !hO.current ? (PO.current.style.transform = PQ(PO.current, MO.x, MO.y), zO(BO.current.isTouch && !hO.current)) : (PO.current.style.transform = xQ(PO.current), zO(!0));
        else if (pO.current) {
          const MO = pO.current;
          let TO = OO + 10,
            SO = DO + 10;
          const HO = MO.offsetWidth,
            IO = MO.offsetHeight;
          TO + HO > window.innerWidth && (TO = OO - HO - 10), SO + IO > window.innerHeight && (SO = DO - IO - 10), TO < 0 && (TO = 0), SO < 0 && (SO = 0), pO.current.style.transform = `translate(${TO}px, ${SO}px)`
        }
      }), []), AO = (0, SO.useCallback)((OO => (DO, MO, TO) => {
        if (aO(DO && void 0 !== OO ? OO : null), DO) {
          if (void 0 === OO && !MO) return void
          function(OO, DO) {
            const MO = new Date;
            console.error(`${MO.getUTCHours()}:${MO.getUTCMinutes()}:${MO.getUTCSeconds()}`, OO, DO, null === DO || void 0 === DO ? void 0 : DO.stack), kQ.includes(null === DO || void 0 === DO ? void 0 : DO.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, HQ.e)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${DO.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, uQ.logError)("warning", `${OO}\n ${DO} "\n" ${null===DO||void 0===DO?void 0:DO.stack}`);
            const TO = OO + DO + (null === DO || void 0 === DO ? void 0 : DO.stack);
            TO in aQ || ((0, uQ.logError)("error", `${OO}\n ${DO} "\n" ${null===DO||void 0===DO?void 0:DO.stack}`), aQ[TO] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== OO) {
            var SO;
            const DO = fQ();
            let MO;
            if (MO = OO === VO ? XO.current ? (0, bO.j)(DO, XO.current.idx) : null : (0, bO.j)(DO, OO), !MO) return void LO(null);
            if ((null === (SO = XO.current) || void 0 === SO ? void 0 : SO.idx) === OO) {
              if (0 === (0, bO.b)(MO) - XO.current.amount) return void LO(null)
            }
            LO(lQ(MO))
          } else LO({
            name: MO.name,
            desc: MO.desc,
            fontStyle: "normal"
          })
        } else LO(null);
        TO && setTimeout((() => {
          sO(TO.pageX, TO.pageY)
        }), 0)
      }), [sO]), RO = pQ(AO), jO = (0, SO.useCallback)(((OO, DO) => {
        const MO = EO.gameBridge.send("moveInventoryItem", {
          from: xO.current.idx,
          to: OO,
          amount: DO
        });
        return MO ? (xO.current.amount -= DO, xO.current.amount <= 0 && KO()) : console.error("moveInventoryItem failed"), MO
      }), [KO]), eO = (0, SO.useCallback)(((OO, DO) => {
        const MO = XO.current,
          TO = null === MO || void 0 === MO ? void 0 : MO.idx;
        MO && (MO.idx = function(OO, DO, MO) {
          return OO === DO ? MO : OO === MO ? DO : OO
        }(TO, OO, DO));
        const SO = EO.gameBridge.send("swapInventorySlots", {
          a: OO,
          b: DO
        });
        return SO ? UO(OO, DO) : MO && (MO.idx = TO), SO
      }), [UO]), yO = (0, SO.useCallback)(((OO, DO, MO, TO) => {
        const SO = EO.gameBridge.send("quickMoveInventoryItem", {
          slot: MO,
          start: OO,
          end: DO,
          amount: TO
        });
        null !== SO && UO(MO, SO)
      }), [UO]), iO = (0, SO.useCallback)(((OO, DO) => {
        var SO;
        ((OO, DO, MO) => {
          const TO = OO - (MO - Ga.e.length);
          return !(!DO || TO < 0 || TO >= Ga.e.length) && (0, FO.Gb)(DO) !== Ga.e[TO]
        })(DO, null === (SO = xO.current) || void 0 === SO ? void 0 : SO.name, fQ().player.length) || (LQ({
          e: OO,
          idx: DO,
          readInventory: fQ,
          itemInfo: EO.gameBridge.latest("itemInfo"),
          draggedInfoRef: xO,
          specialItemRef: XO,
          moveAmtIntoSlot: jO,
          swapSlots: eO,
          moveIntoSlots: yO,
          removeItem: NQ,
          removeDraggedInfoRef: KO,
          close: MO,
          canCraft: TO,
          variation: HO
        }), ZO())
      }), [TO, MO, jO, yO, KO, eO, HO, ZO]), YO = {
        show: DO,
        draggedInfoRef: xO,
        specialItemRef: XO,
        click: iO,
        itemsMoveable: IO,
        moveAmtIntoSlot: jO
      }, {
        slotPress: WO,
        spreadPending: fO,
        consumeSpreadRelease: NO,
        touchPressConsumed: lO
      } = WQ({
        ...YO,
        rerender: ZO
      }), dO = (0, SO.useRef)(0), qO = (0, SO.useRef)(null), hO = (0, SO.useRef)(null), rO = (0, SO.useRef)(null), cO = (0, SO.useRef)(new Set), JO = (0, SO.useRef)({
        x: 0,
        y: 0
      }), BO = (0, SO.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), mO = (0, SO.useCallback)((() => (rO.current = null, BO.current.itemBeingDragged = !1, clearTimeout(qO.current), !!hO.current && (hO.current = null, ZO(), !0))), [ZO]);
      (0, SO.useEffect)((() => {
        mO(), cO.current.clear()
      }), [DO]);
      const tO = OO => void 0 !== OO && (cO.current.has(OO) || null !== rO.current && OO !== rO.current),
        oO = OO => {
          BO.current.isTouch = (0, bO.r)(OO)
        },
        GO = pQ((0, SO.useCallback)((OO => DO => {
          const TO = (0, bO.r)(DO);
          if (TO || sO(DO.pageX, DO.pageY), IO)
            if (tO(DO.pointerId)) void 0 !== DO.pointerId && cO.current.add(DO.pointerId);
            else {
              if (oO(DO), TO) {
                dO.current = DO.timeStamp, BO.current.itemBeingDragged = !0, rO.current = DO.pointerId;
                const MO = (0, bO.j)(fQ(), OO);
                if (MO && MO.amount && MO.amount > 0) {
                  const MO = DO.pageX,
                    TO = DO.pageY,
                    SO = JO.current.x,
                    HO = JO.current.y;
                  clearTimeout(qO.current), qO.current = setTimeout((() => {
                    if (xO.current && xO.current.idx === OO && (Math.abs(MO - JO.current.x) < 20 && Math.abs(TO - JO.current.y) < 20 || SO === JO.current.x && HO === JO.current.y) && BO.current.itemBeingDragged && !fO() && !lO(DO.pointerId)) {
                      const OO = fQ(),
                        MO = OO.creative && !OO.chest && xO.current.idx >= Vk.g.numInvenSlots && null !== (0, bO.j)(OO, xO.current.idx).amount ? Vk.g.maxItemStackSize : xO.current.amount;
                      hO.current = {
                        initTouchX: DO.pageX,
                        initTouchY: DO.pageY,
                        maxAmount: MO
                      }, xO.current.amount = Math.ceil(xO.current.amount / 2), PO.current.style.transform = xQ(PO.current), zO(!0), ZO()
                    }
                  }), 500)
                }
              }
              WO(DO, OO)
            }
          else - 1 === OO && (0, bO.p)(DO) && MO()
        }), [sO, iO, WO, fO, lO, IO, MO, ZO])),
        nO = pQ((0, SO.useCallback)((OO => OO => {
          if (tO(OO.pointerId)) return;
          const DO = (0, bO.r)(OO);
          if (oO(OO), mO()) return;
          const MO = DO && NO(OO.pointerId);
          if (DO && !MO && IO && xO.current && OO.timeStamp - dO.current > 150) {
            const DO = document.elementFromPoint(OO.clientX, OO.clientY);
            if (null !== DO) {
              const MO = DO.getAttribute("data-inven-idx");
              null !== MO ? iO(OO, parseInt(MO)) : DO.classList.contains("InventoryBackgroundScreen") && iO(OO, -1)
            }
          }
          sO(OO.pageX, OO.pageY)
        }), [sO, iO, mO, NO, IO]));
      (0, SO.useEffect)((() => {
        let OO;
        const MO = ["pointerup", "pointercancel"],
          TO = OO => {
            cO.current.has(OO.pointerId) ? setTimeout((() => {
              cO.current.delete(OO.pointerId)
            }), 0) : OO.pointerId === rO.current && setTimeout((() => {
              rO.current === OO.pointerId && mO()
            }), 0)
          };
        if (DO) {
          for (const OO of MO) document.addEventListener(OO, TO, !0);
          if (!BO.current.isTouch) {
            const OO = JO.current;
            sO(OO.x, OO.y)
          }
          OO = OO => {
            OO.preventDefault(), tO(OO.pointerId) || (oO(OO), sO(OO.pageX, OO.pageY), hO.current && OO.pointerId === rO.current && (OO => {
              if (!xO.current) return hO.current = null, void ZO();
              const {
                initTouchX: DO,
                maxAmount: MO
              } = hO.current, TO = (OO.pageX - DO) * hO.current.maxAmount / 160, SO = Math.ceil(MO / 2) + Math.ceil(TO);
              xO.current.amount = Math.min(MO, Math.max(1, SO)), ZO()
            })(OO))
          }, document.addEventListener("pointermove", OO, !0)
        }
        return () => {
          document.removeEventListener("pointermove", OO, !0);
          for (const OO of MO) document.removeEventListener(OO, TO, !0)
        }
      }));
      const OD = (0, SO.useCallback)((() => {
          const OO = xO.current;
          if (OO) {
            const DO = eQ(OO, (0, bO.j)(fQ(), OO.idx), XO.current);
            null === DO ? KO() : OO.amount = DO
          }
        }), [KO]),
        DD = (0, SO.useCallback)((() => {
          const OO = xO.current;
          if (OO) {
            const DO = (0, bO.j)(fQ(), OO.idx);
            XQ(OO, DO) && (OO.attributes = DO.attributes)
          }
        }), []);
      return {
        draggedDomRef: PO,
        draggedInfoRef: xO,
        specialItemRef: XO,
        hoverInfoDomRef: pO,
        longHoldSplitInfoRef: hO,
        currHoveredIdx: kO,
        currHoveredDisplayInfo: QO,
        displayDraggedItemName: gO,
        forceRerenderIfVisible: ZO,
        removeDraggedInfoRef: KO,
        checkDraggedItemConsistencyWithInven: OD,
        refreshDraggedAttributes: DD,
        swapSlots: eO,
        getPointerDownForIdx: GO,
        getPointerUpForIdx: nO,
        getSetHovering: RO,
        setCurrHoveredDisplayInfo: LO,
        moveFollowerTo: sO
      }
    }
    class qQ {
      constructor(OO) {
        this.snapshot = [], this.newSlots = new Set, this.update(OO, !1)
      }
      update(OO, DO) {
        const MO = OO.map((OO => {
          var DO;
          return OO ? {
            name: OO.name,
            amount: null !== (DO = OO.amount) && void 0 !== DO ? DO : 1
          } : null
        }));
        MO.forEach(((OO, MO) => {
          const TO = this.snapshot[MO],
            SO = (null === OO || void 0 === OO ? void 0 : OO.name) !== (null === TO || void 0 === TO ? void 0 : TO.name);
          (!OO || SO || OO.amount < TO.amount) && this.newSlots.delete(MO), DO && OO && (SO || OO.amount > TO.amount) && this.newSlots.add(MO)
        })), this.snapshot = MO
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(OO) {
        return this.newSlots.has(OO)
      }
    }
    const hQ = (OO, DO, MO) => ({
        button: DO,
        shiftKey: MO,
        pageX: OO.clientX,
        pageY: OO.clientY,
        clientX: OO.clientX,
        clientY: OO.clientY,
        pointerType: "mouse"
      }),
      rQ = OO => {
        const DO = (0, SO.useRef)(OO);
        DO.current = OO, (0, SO.useEffect)((() => {
          if (!OO.show) return;
          const MO = (OO, MO, TO, SO) => {
              const {
                getPointerDownForIdx: HO,
                getPointerUpForIdx: IO
              } = DO.current;
              HO(OO)(hQ(MO, TO, SO)), IO(OO)(hQ(MO, TO, SO))
            },
            TO = {
              primary: (OO, DO) => {
                MO(OO, DO, 0, !1)
              },
              secondary: (OO, DO) => {
                MO(OO, DO, 2, !1)
              },
              quickMove: (OO, DO) => {
                MO(OO, DO, 0, !0)
              },
              dropHeld: (OO, MO) => {
                DO.current.getPointerDownForIdx(-1)(hQ(MO, OO ? 0 : 2, !1))
              },
              dropSlot: (OO, MO) => {
                DO.current.dropFromIdx(OO, MO)
              },
              swapWithHotbar: (OO, MO) => {
                DO.current.swapWithHotbar(OO, MO)
              },
              cancel: () => {
                DO.current.removeDraggedInfoRef()
              },
              isHolding: () => !!DO.current.draggedInfoRef.current,
              hasItemAt: OO => {
                const {
                  draggedInfoRef: MO,
                  specialItemRef: TO
                } = DO.current;
                if (OO === VO) return !!TO.current;
                const SO = (0, bO.j)(EO.gameBridge.latest("inventory"), OO);
                return !!SO && ((OO, DO, MO) => OD(DO, MO.map((DO => nO(DO, OO)))))(OO, (0, bO.b)(SO), [MO.current, TO.current]).shown
              },
              hover: (OO, MO) => {
                const {
                  moveFollowerTo: TO,
                  getSetHovering: SO
                } = DO.current;
                TO(MO.clientX, MO.clientY), SO(null !== OO && void 0 !== OO ? OO : void 0)(null !== OO, void 0, {
                  pageX: MO.clientX,
                  pageY: MO.clientY
                })
              },
              moveTo: OO => {
                DO.current.moveFollowerTo(OO.clientX, OO.clientY)
              },
              close: () => {
                DO.current.close()
              }
            };
          return (0, qk.o)(TO)
        }), [OO.show])
      };

    function cQ(OO, DO) {
      return !!OO.chest && !!(0, bO.j)(OO, DO) && KQ(OO, DO)
    }

    function JQ(OO, DO, MO) {
      const TO = OO.chest,
        SO = (0, bO.j)(OO, DO);
      if (!TO || !SO || !cQ(OO, DO)) return null;
      if (MO) {
        const [MO, TO] = (0, bO.x)(OO, DO);
        return {
          kind: "push",
          slot: DO,
          start: MO,
          end: TO,
          amount: null === SO.amount ? null : 1
        }
      }
      if (null === SO.amount || SO.amount >= Vk.g.maxItemStackSize || (0, ma.c)(TO.type)) return null;
      const HO = OO.player.length,
        IO = DO < HO ? (uO = HO, (Fa(kO = TO.numSlots) ? ta(kO) : Array.from({
          length: kO
        }, ((OO, DO) => DO))).reverse().map((OO => uO + OO))) : function(OO) {
          const DO = OO - Ga.e.length,
            MO = [];
          for (let TO = 9; TO >= 0; TO--) MO.push(TO);
          for (let TO = 10; TO < DO; TO++) MO.push(TO);
          return MO
        }(HO);
      var uO, kO;
      const aO = IO.find((DO => {
        const MO = (0, bO.j)(OO, DO);
        return null !== MO && null !== MO.amount && MO.amount > 0 && (0, QQ.b)(MO, SO)
      }));
      return void 0 === aO ? null : {
        kind: "pull",
        from: aO,
        to: DO
      }
    }
    class BQ {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(OO, DO, MO, TO) {
        if (0 === OO) return 0;
        const SO = OO > 0 ? 1 : -1;
        let HO = null;
        const IO = Math.abs(OO) >= 1;
        return 1 === DO && IO ? (this.notchLines = Math.min(this.notchLines, Math.abs(OO)), HO = Math.abs(OO) / this.notchLines) : 0 !== DO && 1 !== DO && IO ? HO = Math.abs(OO) : 0 === DO && MO && MO % 120 === 0 && MO !== -3 * OO && (HO = Math.abs(MO) / 120), null !== HO ? SO * Math.min(10, Math.max(1, Math.round(HO))) : TO - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = TO, SO)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function mQ(OO) {
      return "push" === OO.kind ? null !== EO.gameBridge.send("quickMoveInventoryItem", {
        slot: OO.slot,
        start: OO.start,
        end: OO.end,
        amount: OO.amount
      }) : EO.gameBridge.send("moveInventoryItem", {
        from: OO.from,
        to: OO.to,
        amount: 1
      })
    }

    function FQ(OO) {
      let {
        show: DO,
        itemsMoveable: MO,
        draggedInfoRef: TO,
        specialItemRef: HO
      } = OO;
      const IO = (0, SO.useRef)(null);
      (0, SO.useEffect)((() => {
        if (!DO || !MO) return;
        IO.current ??= new BQ;
        const OO = IO.current,
          SO = DO => {
            if (DO.shiftKey || DO.ctrlKey || DO.altKey || DO.metaKey || (0, ga.p)(DO)) return;
            const MO = function(OO) {
              const DO = OO instanceof Element ? OO.closest("[data-inven-idx]") : null;
              return DO ? Number(DO.getAttribute("data-inven-idx")) : null
            }(DO.target);
            if (null === MO || !cQ(EO.gameBridge.latest("inventory"), MO) || TO.current || HO.current) return void OO.reset();
            const SO = DO.deltaMode;
            if (0 === DO.deltaY) return;
            DO.preventDefault();
            const IO = DO.wheelDeltaY,
              uO = OO.take(DO.deltaY, SO, IO, DO.timeStamp);
            for (let OO = 0; OO < Math.abs(uO); OO++) {
              const OO = JQ(EO.gameBridge.latest("inventory"), MO, uO > 0);
              if (!OO || !mQ(OO)) break
            }
          };
        return window.addEventListener("wheel", SO, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", SO, {
            capture: !0
          })
        }
      }), [DO, MO, TO, HO])
    }

    function tQ(OO) {
      const [DO, MO] = (0, SO.useState)(OO);
      return OO && !DO && MO(!0), (0, SO.useEffect)((() => {
        if (DO) return;
        let OO = !0;
        const TO = () => {
            OO && (OO = !1, MO(!0))
          },
          SO = "function" === typeof window.requestIdleCallback,
          HO = SO ? window.requestIdleCallback(TO, {
            timeout: 2e3
          }) : void 0,
          IO = setTimeout(TO, SO ? 2e3 : 1e3);
        return () => {
          OO = !1, clearTimeout(IO), void 0 !== HO && window.cancelIdleCallback(HO)
        }
      }), [DO]), DO
    }
    var oQ = MO(4513),
      vQ = MO(39046),
      VQ = MO(41194),
      bQ = MO(6402),
      GQ = MO(39030);
    new URLSearchParams(window.location.search);
    const nQ = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var OL = MO(42209);
    var DL = MO(1627),
      ML = MO(41369);
    let TL = 0;

    function SL(OO, DO) {
      (0, SO.useEffect)((() => OO ? function(OO) {
        const DO = performance.now(),
          MO = (0, VQ.j)();
        let TO = !1;
        const SO = () => {
            var SO;
            if (TO) return;
            TO = !0, document.removeEventListener("visibilitychange", HO);
            const IO = MO(),
              uO = performance.now() - DO;
            if (uO < 1e3 || TL >= 10) return;
            TL++;
            const kO = uO / 1e3;
            (0, DL.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * kO) / 10,
              draws: IO.draws,
              draws_per_s: Math.round(IO.draws / kO * 10) / 10,
              draw_ms: 0 === IO.draws ? 0 : Math.round(IO.costMs / IO.draws * 100) / 100,
              draw_max_ms: Math.round(100 * IO.maxMs) / 100,
              main_ms_per_s: Math.round(IO.costMs / kO * 10) / 10
            }, {
              mode: OO,
              backend: null !== (SO = (0, ML.C)()) && void 0 !== SO ? SO : "none",
              cost: "pass"
            })
          },
          HO = () => {
            "hidden" === document.visibilityState && SO()
          };
        return document.addEventListener("visibilitychange", HO), SO
      }(DO) : void 0), [OO, DO])
    }
    var HL = MO(4803);
    const IL = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${XD.c}`,
      uL = ".EffectInfosWrapper, .ChatIcons",
      kL = {
        height: 0,
        top: 0
      };

    function aL(OO) {
      let {
        show: DO
      } = OO;
      const MO = (0, SO.useRef)(null),
        {
          isTouchScreen: TO
        } = (0, CO.n)(["isTouchScreen"]),
        {
          height: HO,
          top: uO
        } = function(OO, DO, MO) {
          const [TO, HO] = (0, SO.useState)(kL), IO = (0, SO.useCallback)((OO => {
            (0, VI.flushSync)((() => {
              HO((DO => DO.height === OO.height && DO.top === OO.top ? DO : OO))
            }))
          }), []);
          return (0, SO.useLayoutEffect)((() => {
            var TO;
            const SO = null === (TO = OO.current) || void 0 === TO ? void 0 : TO.parentElement,
              HO = null === SO || void 0 === SO ? void 0 : SO.querySelector(".InvenBody"),
              uO = null === SO || void 0 === SO ? void 0 : SO.closest(".EntireInventoryWrapper");
            if (!SO || !(HO instanceof HTMLElement) || !(uO instanceof HTMLElement)) return;
            const kO = () => {
                if ("column" === getComputedStyle(HO).flexDirection) return void IO(kL);
                const OO = SO.getBoundingClientRect().left,
                  DO = HO.getBoundingClientRect(),
                  TO = uO.getBoundingClientRect().left + (parseFloat(getComputedStyle(uO).paddingLeft) || 0),
                  kO = MO ? function() {
                    const OO = document.querySelector(".InGameHeaderAndChat");
                    if (!(OO instanceof HTMLElement) || null === OO.querySelector(".Chat")) return null;
                    const DO = OO.getBoundingClientRect();
                    if (0 === DO.width) return null;
                    const MO = parseFloat(getComputedStyle(OO).maxHeight),
                      TO = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      SO = Number.isFinite(MO) ? MO : Math.min(22 * TO, .4 * window.innerHeight);
                    return {
                      floor: DO.top + SO,
                      right: DO.right
                    }
                  }() : null,
                  aO = SO.getBoundingClientRect().top,
                  QO = MO => {
                    const TO = OO - GQ.h - MO * bQ.b,
                      SO = null !== kO && kO.right > TO ? kO.floor : -1 / 0,
                      HO = Math.ceil(Math.max(DO.top + (DO.height - MO * (1 - GQ.e)) / 2, SO) - aO);
                    return {
                      top: HO,
                      height: Math.min(MO, Math.floor((DO.bottom - aO - HO) / (1 - GQ.e)))
                    }
                  },
                  LO = (0, GQ.r)(OO - TO, DO.height);
                if (0 === LO) return void IO(kL);
                const gO = DO.top + (DO.height - LO * (1 - GQ.e)) / 2,
                  zO = null !== kO && kO.floor > gO ? DO.bottom : gO + LO * (1 - GQ.e);
                let EO = TO;
                for (const MO of document.querySelectorAll(IL)) {
                  const DO = MO.getBoundingClientRect();
                  DO.width > 0 && DO.height > 0 && DO.left < OO && DO.top < zO && DO.bottom > gO && "visible" === getComputedStyle(MO).visibility && (EO = Math.max(EO, DO.right))
                }
                const PO = (0, GQ.r)(OO - EO, DO.height);
                let xO = QO(PO);
                if (null !== kO) {
                  const DO = QO(Math.min(PO, Math.floor((OO - GQ.h - kO.right) / bQ.b)));
                  xO = DO.height >= xO.height ? DO : xO
                }
                IO(xO.height < GQ.i ? kL : xO)
              },
              aO = new ResizeObserver(kO);
            aO.observe(SO), aO.observe(HO), aO.observe(uO);
            for (const OO of document.querySelectorAll(uL)) aO.observe(OO);
            const QO = document.querySelector(".TopLeftElements");
            DO && MO && null !== QO && aO.observe(QO);
            const LO = new MutationObserver(kO),
              gO = document.querySelector(".InGameUi");
            return null !== gO && LO.observe(gO, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              aO.disconnect(), LO.disconnect()
            }
          }), [OO, DO, MO, IO]), TO
        }(MO, DO, !TO),
        kO = HO > 0,
        aO = DO && kO,
        [LO, gO] = (0, SO.useState)((() => (0, GQ.m)(QL(EO.gameBridge.latest("inventory").player)))),
        {
          rig: zO,
          warmed: PO,
          wornNow: XO
        } = function(OO, DO, MO, TO) {
          var HO;
          const IO = (0, SO.useRef)(null),
            [uO, kO] = (0, SO.useState)(!1),
            [aO, QO] = (0, SO.useState)(!1),
            LO = (0, xO.l)(),
            {
              userContext: gO
            } = (0, pO.d)(),
            zO = (0, vO.e)("players", (OO => {
              var DO, MO;
              const TO = null === OO.localId ? null : null !== (DO = null === (MO = OO.byId[OO.localId]) || void 0 === MO ? void 0 : MO.cosmetics) && void 0 !== DO ? DO : null;
              return null === TO ? null : JSON.stringify(TO)
            })),
            PO = (0, SO.useMemo)((() => ({
              ...null === zO ? gO.getPlayerCosmetics() : JSON.parse(zO),
              ...nQ.wear
            })), [zO, gO]),
            XO = (0, SO.useRef)(PO),
            wO = (0, SO.useRef)(new Map),
            CO = (0, SO.useCallback)((() => {
              const OO = IO.current;
              if (null !== OO)
                for (const MO of Yk.s) {
                  var DO;
                  const TO = null !== (DO = XO.current[MO]) && void 0 !== DO ? DO : (0, oQ.e)(MO);
                  wO.current.get(MO) !== TO && (wO.current.set(MO, TO), OO.setCosmetic(MO, TO))
                }
            }), []);
          (0, SO.useEffect)((() => {
            if (!aO && MO) {
              if (!DO) return LO.whenShown((() => function(OO) {
                let DO, MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OL.e,
                  TO = 0,
                  SO = 0;
                const HO = () => {
                  const IO = MO();
                  null !== IO ? (SO ||= performance.now() + 9e4, TO = IO ? TO + 1 : 0, TO >= 4 || performance.now() >= SO ? OO() : DO = setTimeout(HO, 500)) : 0 === SO && OO()
                };
                return DO = setTimeout(HO, 6e3), () => {
                  clearTimeout(DO)
                }
              }((() => {
                QO(!0)
              }))));
              QO(!0)
            }
          }), [aO, MO, DO, LO]), (0, SO.useEffect)((() => {
            const DO = OO.current;
            if (!aO || null === DO) return;
            const MO = vQ.i.openCharacter(DO, "player");
            IO.current = MO, MO.setStill(!0), wO.current.clear(), CO(), MO.setArmour(QL(EO.gameBridge.latest("inventory").player));
            const TO = (0, VQ.r)();
            let SO = !1;
            const HO = MO.ready.then((() => {
              if (!SO) return Promise.all(Yk.s.map((OO => MO.untilDrawn(OO))))
            }));
            let uO;
            const QO = new Promise((OO => {
              uO = setTimeout(OO, 1e4)
            }));
            return Promise.race([HO, QO]).catch((OO => {
              console.warn("[inventory-character] the character couldn't draw", OO)
            })).finally((() => {
              TO(), SO || kO(!0)
            })), () => {
              SO = !0, clearTimeout(uO), TO(), IO.current = null, MO.close()
            }
          }), [aO, OO, CO]), (0, SO.useEffect)((() => {
            XO.current = PO;
            const OO = IO.current;
            if (null === OO) return;
            if (CO(), !DO) return void OO.setParked(uO);
            let MO = requestAnimationFrame((() => {
              MO = requestAnimationFrame((() => {
                OO.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(MO)
            }
          }), [DO, uO, PO, CO]);
          const ZO = null !== (HO = nQ.fps) && void 0 !== HO ? HO : GQ.c,
            KO = "still" === ZO ? null : ZO,
            UO = (0, GQ.u)(TO, (0, GQ.w)(PO), null === KO),
            sO = "still" !== UO;
          return (0, SO.useEffect)((() => {
            const OO = IO.current;
            if (!aO || null === OO || !sO || null === KO) return;
            OO.setStill(!1);
            const MO = DO && KO > 0 ? (0, VQ.r)(KO, {
              costAware: nQ.costAware
            }) : void 0;
            return () => {
              null === MO || void 0 === MO || MO(), OO.setStill(!0)
            }
          }), [aO, DO, sO, KO]), SL(aO && DO, UO), (0, SO.useEffect)((() => {
            const DO = OO.current;
            if (!aO || null === DO) return;
            const MO = new ResizeObserver((OO => {
              let [DO] = OO;
              const {
                width: MO,
                height: TO
              } = DO.contentRect;
              var SO;
              MO > 0 && TO > 0 && (null === (SO = IO.current) || void 0 === SO || SO.resize(MO, TO))
            }));
            return MO.observe(DO), () => {
              MO.disconnect()
            }
          }), [aO, OO]), {
            rig: IO,
            warmed: uO,
            wornNow: PO
          }
        }(MO, aO, kO, LO),
        wO = aO && !PO;
      (0, vO.b)("inventory", (OO => {
        var DO;
        let {
          player: MO
        } = OO;
        const TO = QL(MO);
        null === (DO = zO.current) || void 0 === DO || DO.setArmour(TO), gO((0, GQ.m)(TO))
      }));
      const ZO = Math.round(HO * bQ.b);
      return (0, QO.jsx)("div", {
        ref: MO,
        className: IO()("InventoryCharacter", {
          InventoryCharacterHidden: !aO,
          InventoryCharacterLoading: wO
        }),
        style: {
          height: HO,
          width: ZO,
          right: `calc(100% + ${GQ.h}px)`,
          top: uO
        },
        "aria-hidden": !0,
        children: wO && (0, QO.jsx)(HL.d, {
          outfit: XO
        })
      })
    }

    function QL(OO) {
      var DO;
      return null !== (DO = function(OO) {
        const DO = nQ.armour;
        return null === DO ? null : Uint32Array.from(Ga.e, (MO => {
          const TO = OO(`${DO.material} ${MO}`);
          return void 0 === TO ? 0 : TO | DO.tier << 16
        }))
      }(lH.e)) && void 0 !== DO ? DO : (0, GQ.o)(OO, lH.e)
    }
    const LL = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      gL = LL || "beside" === bI.b.inventory_character_v1;
    const zL = (0, SO.memo)((function(OO) {
      var DO;
      let {
        show: MO,
        onOpen: TO,
        onClose: HO,
        variation: uO
      } = OO;
      const aO = (0, SO.useRef)(null),
        LO = (0, SO.useRef)(null),
        gO = function(OO) {
          const [DO, MO] = (0, SO.useState)(!0), [TO, HO] = (0, SO.useState)(!1), IO = (0, SO.useRef)(null), uO = (0, SO.useRef)(null), kO = (0, ZO.i)("_shield"), aO = (0, SO.useRef)(null), QO = (0, ZO.i)("_health"), LO = (0, SO.useRef)(null);

          function gO(OO) {
            const DO = Date.now() + OO;
            DO < uO.current || (MO(!1), clearTimeout(IO.current), uO.current = DO, IO.current = setTimeout((() => {
              MO(!0)
            }), OO))
          }
          return (0, SO.useEffect)((() => {
            gO(mk);
            const OO = Jk.b.subscribe("requestingPlayVideoAd", (() => {
              gO(mk)
            }));
            return () => {
              clearTimeout(IO.current), Jk.b.unsubscribe(OO)
            }
          }), []), (0, SO.useEffect)((() => {
            (aO.current > kO || LO.current > QO) && gO(6e4), aO.current = kO, LO.current = QO
          }), [kO, QO]), (0, SO.useEffect)((() => {
            let DO = null;
            return OO ? DO = setTimeout((() => {
              HO(!0)
            }), 250) : HO(!1), () => {
              clearTimeout(DO)
            }
          }), [OO]), DO && TO
        }(MO);
      (0, kO.g)(dk.e, null);
      const zO = (0, dk.m)(),
        PO = zO.some((OO => OO.panel)),
        {
          userContext: XO
        } = (0, pO.d)(),
        wO = (0, vO.e)("inventory", (OO => {
          const DO = OO.chest;
          return null !== DO && (Fa(DO.numSlots) || Va(DO, XO.whamm))
        })),
        KO = tQ(MO),
        UO = (0, rk.b)(MO && KO),
        sO = tQ(MO);
      (0, SO.useEffect)((() => {
        MO && (LL || (0, bI.j)("inventory_character_v1"))
      }), [MO]);
      const [AO, RO] = (0, SO.useState)([]), jO = (0, SO.useCallback)((OO => {
        RO((DO => DO.filter((DO => DO.id !== OO))))
      }), []), eO = (0, SO.useRef)(null), yO = (0, SO.useRef)(0), iO = (0, SO.useCallback)((() => {
        eO.current && (yO.current = eO.current.scrollTop), HO()
      }), [HO]), YO = (0, mO.i)(), WO = (0, ZO.i)("inventoryItemsMoveable") && !YO, fO = (0, ZO.i)("canCraft"), {
        clientEscMenuOptions: NO
      } = (0, CO.n)(["clientEscMenuOptions"]), lO = (0, SO.useRef)(null);
      lO.current || (lO.current = new qQ(EO.gameBridge.latest("inventory").player));
      const dO = lO.current,
        {
          draggedDomRef: qO,
          draggedInfoRef: hO,
          specialItemRef: rO,
          hoverInfoDomRef: cO,
          longHoldSplitInfoRef: JO,
          currHoveredIdx: BO,
          currHoveredDisplayInfo: tO,
          displayDraggedItemName: oO,
          forceRerenderIfVisible: GO,
          removeDraggedInfoRef: nO,
          checkDraggedItemConsistencyWithInven: OD,
          refreshDraggedAttributes: DD,
          swapSlots: MD,
          getPointerDownForIdx: TD,
          getPointerUpForIdx: SD,
          getSetHovering: HD,
          setCurrHoveredDisplayInfo: ID,
          moveFollowerTo: uD
        } = dQ({
          show: MO,
          close: iO,
          canCraft: fO,
          variation: uO,
          inventoryItemsMoveable: WO,
          setCraftFlyAnims: RO
        });
      (0, SO.useEffect)((() => {
        const OO = !MO && null !== EO.gameBridge.latest("inventory").chest;
        if (OO && EO.gameBridge.send("closeChest", null), MO || (dO.clearMarks(), HD(null)(!1)), OO) {
          ck.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [MO]), (0, vO.b)("chestToggled", (OO => {
        if (OO ? TO() : MO && iO(), OO) {
          ck.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const aD = (0, xO.l)(),
        LD = (0, SO.useRef)(!1);
      (0, vO.b)("inventory", (OO => {
        let {
          player: DO
        } = OO;
        const TO = (0, mO.b)();
        var SO, HO, IO;
        (TO && !LD.current && dO.clearMarks(), dO.update(DO, !MO && aD.shown && !TO && !LD.current), LD.current = TO, rO.current) && (rO.current = (HO = rO.current, IO = null !== (SO = DO[rO.current.idx]) && void 0 !== SO ? SO : null, XQ(HO, IO) ? (HO.attributes = IO.attributes, null !== IO.amount && HO.amount > IO.amount && (HO.amount = IO.amount), HO) : null));
        DD(), null !== BO && HD(BO)(!0), GO()
      })), (0, SO.useEffect)((() => (EO.gameBridge.send("setInventoryOpen", MO), () => {
        EO.gameBridge.send("setInventoryOpen", !1)
      })), [MO]);
      const gD = (OO, DO) => {
        if (YO) return;
        if (OO === VO) return void(OO => {
          const DO = rO.current;
          if (!DO || null === (0, bO.j)(EO.gameBridge.latest("inventory"), DO.idx)) return;
          const MO = OO ? Math.max(DO.amount, 1) : 1,
            TO = DO.amount - MO;
          if (!EO.gameBridge.send("removeInventoryItem", {
              slot: DO.idx,
              amount: MO,
              drop: !0
            })) return;
          const SO = rO.current;
          SO && (SO.amount = Math.min(SO.amount, TO), SO.amount <= 0 && (rO.current = null)), GO()
        })(DO);
        const MO = null === OO ? null : (0, bO.j)(EO.gameBridge.latest("inventory"), OO);
        if (null !== MO) {
          var TO, SO, HO;
          const IO = DO && null !== (TO = MO.amount) && void 0 !== TO ? TO : 1;
          EO.gameBridge.send("removeInventoryItem", {
            slot: OO,
            amount: IO,
            drop: !0
          }), OO === (null === (SO = hO.current) || void 0 === SO ? void 0 : SO.idx) && (hO.current.amount -= IO, hO.current.amount <= 0 && nO(), GO()), OO === (null === (HO = rO.current) || void 0 === HO ? void 0 : HO.idx) && (rO.current = null, GO())
        }
      };
      (0, vO.b)("inventoryDropRequested", (OO => {
        MO && BO !== VO && gD(BO, OO)
      }));
      const zD = (OO, DO) => {
        if (!WO) return;
        let MO = DO;
        if (DO === VO) {
          if (!rO.current) return;
          MO = rO.current.idx
        }
        const TO = MD(OO, MO);
        if (TO && hO.current && (hO.current.idx === MO ? hO.current.idx = OO : hO.current.idx === OO && (hO.current.idx = MO)), TO && DO === VO) {
          const OO = (0, bO.j)(EO.gameBridge.latest("inventory"), MO);
          rO.current = OO ? {
            idx: MO,
            name: OO.name,
            attributes: OO.attributes,
            amount: (0, bO.b)(OO)
          } : null
        }
        GO()
      };
      (0, vO.b)("numberKeyPressed", (OO => {
        null !== BO && MO && zD(OO - 1, BO)
      })), (0, SO.useEffect)((() => {
        MO || (rO.current = null, nO(), ID(null))
      }), [MO, nO, ID, rO]), (0, SO.useEffect)((() => {
        YO && (rO.current = null, nO())
      }), [YO, nO, rO]);
      const ED = rO.current;
      (0, SO.useEffect)((() => {
        BO === VO && HD(VO)(!0)
      }), [ED, BO, HD]);
      const PD = () => {
        OD(), DD(), GO()
      };
      (0, vO.b)("chestRefreshed", PD), (0, vO.b)("inventorySynced", PD);
      const [xD, XD] = (0, SO.useState)(new Map), pD = null !== (DO = xD.get(uO)) && void 0 !== DO ? DO : null, wD = (OO, DO) => {
        XD((MO => {
          const TO = MO.get(OO);
          return TO && TO.name === DO.name && TO.BI === DO.BI ? MO : new Map(MO).set(OO, DO)
        }))
      };
      (0, kO.f)("craftingRecipesEdited", (() => {
        GO()
      })), (0, kO.f)(Xa.b, (OO => {
        let {
          variation: DO,
          itemName: MO
        } = OO;
        wD(DO, {
          name: MO,
          BI: 0
        })
      }));
      const [CD, ZD] = (0, SO.useState)(null), [KD, UD] = (0, SO.useState)(null);
      (0, vO.b)("enchantingTableOpened", (OO => {
        let {
          position: DO,
          blockName: MO
        } = OO;
        ZD(DO), UD(MO)
      }));
      const [sD, AD] = (0, SO.useState)(""), [RD, jD] = (0, SO.useState)(null);
      (0, SO.useEffect)((() => {
        MO && eO.current && (eO.current.scrollTop = yO.current)
      }), [MO]);
      return FQ({
        show: MO,
        itemsMoveable: WO,
        draggedInfoRef: hO,
        specialItemRef: rO
      }), rQ({
        show: MO,
        close: iO,
        draggedInfoRef: hO,
        specialItemRef: rO,
        getPointerDownForIdx: TD,
        getPointerUpForIdx: SD,
        getSetHovering: HD,
        moveFollowerTo: uD,
        removeDraggedInfoRef: nO,
        dropFromIdx: gD,
        swapWithHotbar: zD
      }), (0, SO.useEffect)((() => {
        dD({
          draggedInfo: hO.current,
          specialItemInfo: rO.current,
          setHovered: HD,
          pointerDown: TD,
          pointerUp: SD,
          variation: fO ? uO : void 0,
          craftFlyAnims: AO
        })
      })), (0, SO.useEffect)((() => qD), []), (0, QO.jsxs)(sS.d, {
        show: MO,
        style: {
          touchAction: MO ? "none" : void 0
        },
        children: [hO.current && (0, QO.jsx)(Fk, {
          draggedInfo: hO.current,
          toAddRef: qO
        }), hO.current && oO && (0, QO.jsx)(tk, {
          className: "DraggedInvenItemName",
          displayInfo: lQ(hO.current),
          domRef: null
        }), !hO.current && tO && (0, QO.jsx)(tk, {
          displayInfo: tO,
          domRef: cO
        }), JO.current && hO.current && (0, QO.jsx)(vk, {
          info: JO.current,
          draggedInfo: hO.current
        }), AO.map((OO => (0, QO.jsx)(QD, {
          anim: OO,
          onComplete: jO
        }, OO.id))), (0, QO.jsx)(pS.b, {
          show: MO,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: iO,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: TD(-1),
          pointerUp: SD(-1),
          doGameplayStartStopOnShow: !0
        }), KO && (0, QO.jsxs)("div", {
          ref: UO,
          className: "EntireInventoryWrapper",
          children: [(0, QO.jsx)("div", {
            ref: aO,
            className: "InventoryAdOuter",
            children: (0, tS.i)() && (0, QO.jsx)(ZS.b, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: aO
              },
              verticalAlign: "start",
              showing: MO && gO,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, QO.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, QO.jsxs)("div", {
              className: IO()("Inventory", {
                WithGameButtons: zO.length > 0,
                WithPanelButtons: PO,
                WideChestOpen: wO
              }),
              children: [(0, QO.jsx)("div", {
                className: "InventoryFiller"
              }), (0, QO.jsx)(hk, {
                show: MO,
                buttons: zO
              }), (0, QO.jsxs)("div", {
                className: "InvenBody",
                children: [(0, QO.jsx)(ba, {
                  variation: uO,
                  canCraft: fO,
                  show: MO,
                  creativeMounted: sO,
                  specialItemRef: rO,
                  draggedInfo: hO.current,
                  getSetHovering: HD,
                  getPointerDownForIdx: TD,
                  getPointerUpForIdx: SD,
                  enchantingTablePosition: CD,
                  enchantingTableBlockName: KD,
                  selectedCraftable: pD,
                  dispatchSelectedCraftable: OO => {
                    wD(uO, OO)
                  },
                  creativeScrollDiv: eO,
                  creativeSearchVal: sD,
                  setCreativeSearchVal: AD,
                  creativeCategory: RD,
                  setCreativeCategory: jD,
                  onCraft: function(OO, DO) {
                    let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (OD(), (OO || MO.length > 0) && RO((DO => {
                        const TO = [...DO],
                          SO = DO.filter((OO => "ingredient" === OO.kind)).length;
                        for (const OO of MO.slice(0, Math.max(0, 24 - SO))) TO.push({
                          id: kD(),
                          ...OO,
                          to: OO.to
                        });
                        return OO && TO.push({
                          id: kD(),
                          ...OO,
                          to: (0, bO.c)(OO.ca)
                        }), TO
                      })), null !== DO && WO) {
                      var TO;
                      const OO = EO.gameBridge.latest("inventory");
                      (0, FO.Gb)(null === (TO = (0, bO.j)(OO, DO)) || void 0 === TO ? void 0 : TO.name) ? TD(DO)({
                        button: 0,
                        shiftKey: !0
                      }): MD(DO, OO.selectedSlot)
                    }
                  }
                }), (0, QO.jsx)(SQ, {
                  draggedInfo: hO.current,
                  specialItemInfo: rO.current,
                  craftFlyAnims: AO,
                  getSetHovering: HD,
                  getPointerDownForIdx: TD,
                  getPointerUpForIdx: SD,
                  variation: uO,
                  canCraft: fO,
                  isNewSlot: OO => NO.showNewItemIndicator && dO.isNew(OO)
                })]
              }), gL && (0, QO.jsx)(aL, {
                show: MO && !YO
              })]
            }), (0, QO.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, QO.jsx)("div", {
                ref: LO,
                className: "InventoryAd",
                children: (0, QO.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var EL = MO(1913);
    const PL = (0, SO.memo)((function(OO) {
      let {
        show: DO,
        onOpen: MO,
        onClose: TO
      } = OO;
      const HO = (0, SO.useRef)(0),
        IO = () => (0, EL.m)() && !(0, EL.r)() && HO.current <= 2;
      DO = IO() && DO;
      const uO = () => {
        HO.current++, TO()
      };
      (0, kO.f)("ctrlCrouchWithoutFullscreen", (() => {
        IO() && MO()
      })), (0, kO.f)("displaymodeFullscreenChange", (OO => {
        DO && OO && uO()
      }));
      const aO = "crazygames" === iS.siteUsed;
      return (0, QO.jsx)(pS.b, {
        close: uO,
        escDoesExit: !0,
        show: DO,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, QO.jsxs)(CS.b, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, QO.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), aO && (0, QO.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, QO.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, QO.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!aO && (0, QO.jsx)(KS.m, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, EL.v)(), uO()
              },
              children: (0, QO.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, QO.jsx)(KS.R, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                uO()
              },
              children: (0, QO.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var xL = MO(5472),
      XL = MO(5484),
      pL = MO(5316),
      wL = MO(5443),
      CL = MO(6585),
      ZL = MO(6593);

    function KL(OO, DO) {
      return (0, wL.m)(!0, OO, DO) ? () => {
        !async function(OO) {
          await pL.d.refresh();
          const {
            data: DO,
            failed: MO
          } = pL.d.getState();
          if (null === DO || MO) return;
          const TO = pL.d.getExclusion(OO);
          if ("blocked" === TO) return;
          const SO = null === TO;
          iT.NotificationProvider.showCustomPopup({
            body: DO => {
              const MO = MO => ({
                text: CL.g[MO].text,
                onClick: () => {
                  DO(), (0, ZL.h)(MO, OO, null)
                }
              });
              return (0, QO.jsx)(mI.h, {
                title: SO ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: OO
                  }
                },
                secondary: SO ? MO("ignore") : void 0,
                confirm: MO("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: DO
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(OO)
      } : null
    }
    MO(5479);
    const UL = (0, SO.memo)((function(OO) {
      let {
        show: DO,
        onOpen: MO,
        onClose: TO
      } = OO;
      const [HO, IO] = (0, SO.useState)(""), [uO, aO] = (0, SO.useState)(""), [LO, gO] = (0, SO.useState)(null), [zO, PO] = (0, SO.useState)(null), xO = (0, vO.i)("hiddenPlayerNames"), XO = {
        kind: "worldCodeLine",
        onSubmit: (OO, DO) => {
          TO(), EO.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: zO,
            policy: OO,
            details: DO
          })
        }
      }, pO = {
        kind: "player",
        shownPlayerName: (0, hu.h)(HO, xO),
        onSubmit: (OO, DO) => {
          TO(), (0, XL.d)({
            playerId: uO,
            playerName: HO,
            chatMsgId: zO,
            policyId: OO,
            details: DO,
            onAccepted: KL(HO, xO)
          })
        }
      };
      return (0, kO.f)("OpenReportMenu", (OO => {
        let {
          playerEId: DO,
          playerName: TO,
          xu: SO,
          serverChatMsgId: HO
        } = OO;
        aO(DO), IO(TO), gO(SO), PO(HO), MO()
      })), (0, QO.jsx)(pS.b, {
        show: DO,
        close: TO,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, QO.jsx)(CS.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: DO && (0, QO.jsx)(xL.b, {
            reported: null === uO ? XO : pO,
            chatMessage: LO,
            inGame: !0,
            onCancel: TO
          })
        })
      })
    }));
    var sL = MO(41615),
      AL = MO(5476);
    const RL = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      jL = (0, SO.memo)((function(OO) {
        var DO, MO;
        let {
          show: TO,
          onOpen: HO,
          onClose: IO
        } = OO;
        const {
          t: uO
        } = (0, UO.E)(), [aO, LO] = (0, SO.useState)(null), [gO, zO] = (0, SO.useState)(0);
        (0, kO.f)("OpenDiscordReportBox", (OO => {
          EO.gameBridge.send("requestDiscordReportKey", OO), LO(null), zO(0), HO()
        })), (0, kO.f)("setDiscordReportKey", LO);
        const PO = TO && null === aO;
        (0, SO.useEffect)((() => {
          if (!PO) return;
          const OO = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), LO({
              jD: null,
              eD: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(OO)
          }
        }), [PO]);
        const xO = null !== (DO = null === aO || void 0 === aO ? void 0 : aO.jD) && void 0 !== DO ? DO : null,
          XO = null !== (MO = null === aO || void 0 === aO ? void 0 : aO.eD) && void 0 !== MO ? MO : null;
        return (0, QO.jsx)(pS.b, {
          show: TO,
          close: IO,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, QO.jsx)(CS.b, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, QO.jsxs)(mI.h, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === XO ? "report:discordReportDescription" : void 0,
              confirm: null === XO ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(sL.d, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === XO ? "general:cancel" : "general:ok",
                onClick: IO
              },
              padStartsOn: "cancel",
              children: [null !== XO && (0, QO.jsx)(AL.d, {
                children: uO(RL[XO])
              }), null === XO && (0, QO.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, QO.jsx)(CS.b, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== xO && void 0 !== xO ? xO : uO("report:loadingReportKey")
                }), (0, QO.jsx)(KS.f, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(xO).catch((OO => {
                      console.error("Failed to copy report key:", OO)
                    })), zO(Date.now())
                  },
                  disabled: Date.now() - gO < 1e3 || !xO,
                  children: Date.now() - gO < 1e3 ? uO("general:copied") : uO("general:copy")
                })]
              })]
            })
          })
        })
      })),
      eL = {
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
      yL = (0, SO.memo)((function(OO) {
        let {
          show: DO,
          onOpen: MO,
          onClose: TO
        } = OO;
        const [HO, IO] = (0, SO.useState)(null), uO = (0, SO.useRef)(0), aO = (0, SO.useRef)(null), {
          t: LO
        } = (0, UO.E)();
        (0, kO.f)("EditCustomLobbyBlock", (OO => {
          let {
            pos: DO
          } = OO;
          IO(DO), null !== DO && MO(), aO.current.scrollTo(0, uO.current)
        }));
        const gO = OO => {
          EO.gameBridge.send("setCustomLobbyBlock", {
            pos: HO,
            blockName: OO
          }), TO()
        };
        return (0, QO.jsx)(pS.b, {
          className: "CustomLobbyBlockEditorOuter",
          close: TO,
          escDoesExit: !0,
          show: DO,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, QO.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: aO,
            onScroll: () => {
              uO.current = aO.current.scrollTop
            },
            children: (0, QO.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(eL).map((OO => {
                let [DO, MO] = OO;
                return (0, QO.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, QO.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: LO(DO)
                  }), (0, QO.jsx)(CS.b, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(MO).map((OO => {
                      let [DO, {
                        tooltip: MO,
                        blocks: TO
                      }] = OO;
                      return (0, QO.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, QO.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [LO(DO), (0, QO.jsx)(lO.c, {
                            hoverInfo: LO(MO),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, QO.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: TO.map((OO => (0, QO.jsx)(iL, {
                            blockName: OO,
                            selectBlock: gO
                          }, OO)))
                        })]
                      }, DO)
                    }))
                  })]
                }, DO)
              }))
            })
          })
        })
      })),
      iL = (0, SO.memo)((function(OO) {
        var DO;
        let {
          blockName: MO,
          selectBlock: TO
        } = OO;
        const SO = (0, lH.e)(MO),
          HO = null !== (DO = void 0 === SO ? void 0 : (0, dH.displayNameOf)(SO)) && void 0 !== DO ? DO : MO,
          IO = void 0 === SO ? void 0 : (0, dH.descriptionOf)(SO);
        return (0, QO.jsx)(lO.d, {
          tooltipInner: (0, QO.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, QO.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, QO.jsx)(aO.d, {
                text: HO
              })
            }), IO && (0, QO.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, QO.jsx)(aO.d, {
                text: IO
              })
            })]
          }),
          children: (0, QO.jsx)(CS.b, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => TO(MO),
            children: (0, QO.jsx)(fO.e, {
              itemName: MO,
              amount: 1
            })
          })
        }, MO)
      }));
    var YL = MO(3901);

    function WL() {
      const OO = (0, vO.i)("itemInfo");
      return (0, SO.useMemo)((() => function(OO) {
        return {
          getDefaultItemStat(DO, MO) {
            var TO;
            const SO = OO[DO];
            return "description" === MO ? null === SO || void 0 === SO ? void 0 : SO.description : null !== (TO = null === SO || void 0 === SO ? void 0 : SO.displayName) && void 0 !== TO ? TO : DO
          }
        }
      }(OO)), [OO])
    }
    const fL = (0, SO.memo)((function(OO) {
        var DO, MO, TO, HO, uO, aO, LO, gO, zO, EO, PO, xO, XO, pO, wO, CO, ZO, KO, sO, AO, RO, jO, eO;
        let {
          togglePointerLock: yO,
          show: iO,
          onOpen: YO,
          onClose: WO
        } = OO;
        const {
          t: NO
        } = (0, UO.E)(), qO = WL(), hO = (0, SO.useRef)(null), cO = (0, SO.useRef)(YL.b.MobHungerLevel.Hungry), JO = (0, SO.useRef)(null), BO = (0, rO.e)(), mO = (0, SO.useRef)(null), FO = (0, SO.useRef)(null), tO = hO.current;
        (0, SO.useEffect)((() => {
          if (!iO) return;
          const OO = vQ.i.openPet(mO.current);
          return FO.current = OO, () => {
            OO.close(), FO.current = null
          }
        }), [iO]), (0, SO.useEffect)((() => {
          iO && tO && FO.current.show(function(OO) {
            var DO;
            let {
              mobType: MO,
              mobSettings: TO
            } = OO;
            return {
              mobType: MO,
              variation: null !== (DO = TO.variation) && void 0 !== DO ? DO : "default",
              metaInfo: TO.metaInfo,
              tamed: !(0, zD.B)(TO.ownerDbId)
            }
          }(tO))
        }), [iO, tO]), (0, SO.useEffect)((() => {
          const OO = () => {
            var OO;
            const DO = YL.b.getMobHungerLevel(null === (OO = hO.current) || void 0 === OO ? void 0 : OO.mobSettings.petInfo.lastFedAt);
            if (DO !== cO.current && (cO.current = DO, BO()), JO.current) {
              var MO;
              const OO = Date.now(),
                DO = YL.b.getNextStateAt(null === (MO = hO.current) || void 0 === MO ? void 0 : MO.mobSettings.petInfo.lastFedAt);
              let TO = Math.floor((DO - OO) / 1e3),
                SO = "";
              if (TO > 3600) {
                SO += Math.floor(TO / 60 / 60).toString().padStart(2, "0"), SO += ":", TO %= 3600
              }
              const HO = TO % 60;
              SO += Math.floor(TO / 60).toString().padStart(2, "0"), SO += ":", SO += HO.toString().padStart(2, "0"), JO.current.textContent = SO
            }
          };
          OO();
          const DO = setInterval(OO, 250);
          return () => {
            clearInterval(DO)
          }
        }), [tO, BO]), (0, kO.f)("showPetUi", (OO => {
          let {
            mobType: DO,
            mobSettings: MO
          } = OO;
          hO.current = {
            mobType: DO,
            mobSettings: MO
          }, iO || YO()
        }));
        const oO = null === (DO = hO.current) || void 0 === DO ? void 0 : DO.mobSettings.health,
          vO = null === (MO = hO.current) || void 0 === MO ? void 0 : MO.mobSettings.maxHealth,
          VO = YL.b.getFriendshipLevelInfo(null !== (TO = null === (HO = hO.current) || void 0 === HO ? void 0 : HO.mobSettings.petInfo.friendshipPoints) && void 0 !== TO ? TO : 0);
        return (0, QO.jsx)(pS.b, {
          className: "PetUIOuter",
          close: WO,
          escDoesExit: !0,
          show: iO,
          togglePointerLock: yO,
          forcePointerUnlock: iO,
          globallyUniqueKey: "PetUI",
          children: (0, QO.jsx)("div", {
            className: "PetUI",
            children: (0, QO.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, QO.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, QO.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (uO = null === (aO = hO.current) || void 0 === aO ? void 0 : aO.mobSettings.name) && void 0 !== uO ? uO : "Your Pet"
                }), (0, QO.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: mO
                })]
              }), (0, QO.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, zD.B)(null === (LO = hO.current) || void 0 === LO ? void 0 : LO.mobSettings.petInfo.friendshipPoints) && (0, QO.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, QO.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: NO("mobAiPlugin:friendshipTitle")
                  }), (0, QO.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: YL.b.getIconsFromFriendshipPoints(null !== (gO = hO.current.mobSettings.petInfo.friendshipPoints) && void 0 !== gO ? gO : 0).map(((OO, DO) => (0, QO.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, QO.jsx)(fO.e, {
                        itemName: OO,
                        amount: 1
                      })
                    }, DO)))
                  }), (0, QO.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, QO.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, QO.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${VO.totalPointsForNextLevel>0?Math.max(VO.pointsIntoCurrentLevel/VO.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, QO.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: YL.b.getFriendshipBarText(VO)
                      })]
                    })
                  })]
                }), (0, QO.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, QO.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: NO("mobAiPlugin:hungerTitle")
                  }), (0, QO.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: YL.b.hungerLevelIcons[cO.current].map(((OO, DO) => (0, QO.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, QO.jsx)(fO.e, {
                        itemName: OO,
                        amount: 1
                      })
                    }, DO)))
                  }), (0, QO.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [NO(YL.b.hungerLevelTranslations[cO.current].translationKey), cO.current !== YL.b.MobHungerLevel.Starving && !(0, zD.B)(null === (zO = hO.current) || void 0 === zO ? void 0 : zO.mobSettings.petInfo.lastFedAt) && (0, QO.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [NO("mobAiPlugin:nextFeedIn", {
                        state: NO(YL.b.hungerLevelTranslations[cO.current + 1].translationKey)
                      }), ":", " ", (0, QO.jsx)("span", {
                        ref: JO
                      })]
                    })]
                  })]
                }), (0, QO.jsx)(lO.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, QO.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: NO("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, QO.jsxs)("div", {
                    className: IO()("PetUIQuickStatsItem", {
                      Disabled: (0, zD.B)(oO) || (0, zD.B)(vO)
                    }),
                    children: [(0, QO.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, QO.jsx)(fO.e, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, QO.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, zD.B)(oO) || (0, zD.B)(vO) ? "" : (0, QO.jsxs)(QO.Fragment, {
                        children: [Math.ceil(oO), (0, QO.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(vO)]
                        })]
                      })
                    })]
                  })
                }), (0, QO.jsx)(lO.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, QO.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: NO("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, QO.jsxs)("div", {
                    className: IO()("PetUIQuickStatsItem", {
                      Disabled: (0, zD.B)(null === (EO = hO.current) || void 0 === EO ? void 0 : EO.mobSettings.attackDamage) || hO.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, QO.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, QO.jsx)(fO.e, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, QO.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (PO = hO.current) || void 0 === PO ? void 0 : PO.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, QO.jsx)(lO.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, QO.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: NO("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, QO.jsxs)("div", {
                    className: IO()("PetUIQuickStatsItem", {
                      Disabled: (0, zD.B)(null === (xO = hO.current) || void 0 === xO ? void 0 : xO.mobSettings.secondaryAttackDamage) || hO.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, QO.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, QO.jsx)(fO.e, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, QO.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (XO = hO.current) || void 0 === XO ? void 0 : XO.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, QO.jsx)(lO.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, QO.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: NO("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, QO.jsxs)("div", {
                    className: IO()("PetUIQuickStatsItem", {
                      Disabled: (0, zD.B)(null === (pO = hO.current) || void 0 === pO ? void 0 : pO.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, QO.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, QO.jsx)(fO.e, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, QO.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (wO = null === (CO = hO.current) || void 0 === CO || null === (ZO = CO.mobSettings.baseRunningSpeed) || void 0 === ZO ? void 0 : ZO.toFixed(2)) && void 0 !== wO ? wO : ""
                    })]
                  })
                }), (0, QO.jsx)(lO.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, QO.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: NO("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, QO.jsxs)("div", {
                    className: IO()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (KO = hO.current) || void 0 === KO ? void 0 : KO.mobSettings.metaInfo)
                    }),
                    children: [(0, QO.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, QO.jsx)(fO.e, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, QO.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (sO = hO.current) || void 0 === sO ? void 0 : sO.mobSettings.metaInfo) ? (0, QO.jsx)(dO.b, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, zD.B)(null === (AO = hO.current) || void 0 === AO ? void 0 : AO.mobSettings.tameInfo) && (0, QO.jsxs)(QO.Fragment, {
                  children: [(0, QO.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, QO.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, QO.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, QO.jsx)(lL, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: YL.b.feedTextColours[YL.b.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, QO.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, QO.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: hO.current.mobSettings.petInfo.superlikedFoodKnown ? (0, QO.jsx)(NL, {
                            food: hO.current.mobSettings.petInfo.superlikedFood
                          }) : (0, QO.jsx)(lL, {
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
                    }), (0, QO.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, QO.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, QO.jsx)(lL, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: YL.b.feedTextColours[YL.b.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, QO.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (RO = hO.current.mobSettings.tameInfo.likedFoods) || void 0 === RO ? void 0 : RO.filter((OO => !hO.current.mobSettings.petInfo.superlikedFoodKnown || OO !== hO.current.mobSettings.petInfo.superlikedFood)).map((OO => (0, QO.jsx)(NL, {
                          food: OO
                        }, OO)))
                      })]
                    }), (0, QO.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, QO.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, QO.jsx)(lL, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: YL.b.feedTextColours[YL.b.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, QO.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (jO = hO.current.mobSettings.tameInfo.neutralFoods) || void 0 === jO ? void 0 : jO.map((OO => (0, QO.jsx)(NL, {
                          food: OO
                        }, OO)))
                      })]
                    }), (0, QO.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, QO.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, QO.jsx)(lL, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: YL.b.feedTextColours[YL.b.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, QO.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (eO = hO.current.mobSettings.tameInfo.dislikedFoods) || void 0 === eO ? void 0 : eO.map((OO => (0, QO.jsx)(NL, {
                          food: OO
                        }, OO)))
                      })]
                    })]
                  }), hO.current.mobSettings.tameInfo.levelUpBonuses && (0, QO.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: YL.b.MAX_LEVEL + 1
                    }).map(((OO, DO) => {
                      const MO = DO;
                      if (0 === MO) return null;
                      const TO = hO.current.mobSettings.tameInfo.levelUpBonuses[MO],
                        SO = YL.b.getBonusDisplayInfo(qO, hO.current.mobSettings, hO.current.mobType, TO);
                      return (0, QO.jsxs)("div", {
                        className: IO()("PetUIFeedDropContainer", {
                          Selected: MO === YL.b.getFriendshipLevelInfo(hO.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, QO.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: MO
                          }).map(((OO, DO) => (0, QO.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, QO.jsx)(fO.e, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${MO}-${DO}`)))
                        }), (0, QO.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: SO && (0, QO.jsx)(lL, {
                            icon: SO.icon,
                            displayName: SO.displayName,
                            description: SO.description
                          })
                        })]
                      }, MO)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      NL = (0, SO.memo)((function(OO) {
        let {
          food: DO,
          includeDescription: MO = !1
        } = OO;
        const TO = WL(),
          SO = TO.getDefaultItemStat(DO, "displayName"),
          HO = TO.getDefaultItemStat(DO, "description");
        return (0, QO.jsx)(lL, {
          icon: DO,
          displayName: SO,
          description: MO ? HO : null
        })
      })),
      lL = (0, SO.memo)((function(OO) {
        let {
          icon: DO,
          displayName: MO,
          description: TO,
          tintColor: SO,
          className: HO = "PetUIFoodItem"
        } = OO;
        return (0, QO.jsx)(lO.d, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, QO.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, QO.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, QO.jsx)(aO.d, {
                text: MO
              })
            }), TO && (0, QO.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, QO.jsx)(aO.d, {
                text: TO
              })
            })]
          }),
          children: (0, QO.jsx)("div", {
            className: HO,
            children: (0, QO.jsx)(fO.e, {
              itemName: DO,
              amount: 1,
              tintColor: SO
            })
          })
        })
      }));
    var dL = MO(42218);

    function qL(OO) {
      return "inventory" === OO
    }

    function hL(OO) {
      return () => {
        LD.i.toggleDialog(OO)
      }
    }

    function rL() {
      LD.i.closeDialog()
    }
    const cL = {
        cantCrouchIfNotFullscreen: hL("cantCrouchIfNotFullscreen"),
        makeReport: hL("makeReport"),
        makeDiscordReport: hL("makeDiscordReport"),
        editBook: hL("editBook"),
        editNameTag: hL("editNameTag"),
        inventory: () => {
          if (!EO.gameBridge.latest("localPlayerAlive")) return void EO.gameBridge.send("closeChest", null);
          const OO = LD.i.topDialog();
          "inventory" === (null === OO || void 0 === OO ? void 0 : OO.menu) && null === OO.opt || LD.i.toggleDialog("inventory")
        },
        writeOnBoard: hL("writeOnBoard"),
        codeEditor: hL("codeEditor"),
        customLobbyBlockEditor: hL("customLobbyBlockEditor"),
        ironChestPasskeyInput: hL("ironChestPasskeyInput"),
        petUi: hL("petUi")
      },
      JL = (0, SO.memo)((function() {
        var OO, DO;
        const MO = (0, LD.u)(),
          TO = null !== (OO = null === MO || void 0 === MO ? void 0 : MO.menu) && void 0 !== OO ? OO : null,
          HO = null !== (DO = null === MO || void 0 === MO ? void 0 : MO.opt) && void 0 !== DO ? DO : null,
          IO = (0, vO.i)("fullInventory"),
          uO = (0, xO.l)();
        return (0, SO.useEffect)((() => uO.whenShown((() => LD.i.registerDialogGate((OO => ! function(OO, DO) {
          return OO && "ironChestPasskeyInput" === DO
        }(!EO.gameBridge.latest("localPlayerAlive"), OO)))))), [uO]), (0, kO.f)("appManagerUpdated|menuStack", (OO => {
          const DO = (0, gD.y)(OO);
          null !== DO && (0, nM.s)(nM.f, {
            keepsMovement: qL(DO.menu)
          })
        })), (0, SO.useEffect)((() => {
          null === TO && (0, nM.p)(nM.f)
        }), [TO]), (0, vO.b)("localPlayerAliveSet", (OO => {
          OO || function() {
            (0, eD.i)();
            const OO = LD.i.topDialog();
            null !== OO && yD.has(OO.menu) && LD.i.closeDialog()
          }()
        })), (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)(zS.j, {
            show: "clientGame" === TO
          }), (0, QO.jsx)(PL, {
            show: "cantCrouchIfNotFullscreen" === TO,
            onOpen: cL.cantCrouchIfNotFullscreen,
            onClose: rL
          }), (0, QO.jsx)(UL, {
            show: "makeReport" === TO,
            onOpen: cL.makeReport,
            onClose: rL
          }), (0, QO.jsx)(jL, {
            show: "makeDiscordReport" === TO,
            onOpen: cL.makeDiscordReport,
            onClose: rL
          }), (0, QO.jsx)(lk, {
            show: "editBook" === TO,
            onOpen: cL.editBook,
            onClose: rL
          }), (0, QO.jsx)(ik, {
            show: "editNameTag" === TO,
            onOpen: cL.editNameTag,
            onClose: rL
          }), IO && (0, QO.jsx)(zL, {
            show: "inventory" === TO,
            onOpen: cL.inventory,
            onClose: rL,
            variation: "inventory" === TO ? HO : null
          }), (0, QO.jsx)(Qk, {
            show: "inviteLink" === TO,
            onClose: rL,
            option: "inviteLink" === TO ? HO : null
          }), (0, QO.jsx)(Ru, {
            show: "retentionFeatures" === TO,
            onClose: rL
          }), (0, QO.jsx)(yk, {
            show: "writeOnBoard" === TO,
            onOpen: cL.writeOnBoard,
            onClose: rL
          }), (0, QO.jsx)(dL.CodeEditor, {
            show: "codeEditor" === TO,
            onOpen: cL.codeEditor,
            onClose: rL,
            isLobbyCode: !1
          }), (0, QO.jsx)(yL, {
            show: "customLobbyBlockEditor" === TO,
            onOpen: cL.customLobbyBlockEditor,
            onClose: rL
          }), (0, QO.jsx)(bk, {
            show: "ironChestPasskeyInput" === TO,
            onOpen: cL.ironChestPasskeyInput,
            onClose: rL
          }), (0, QO.jsx)(fL, {
            togglePointerLock: !0,
            show: "petUi" === TO,
            onOpen: cL.petUi,
            onClose: rL
          })]
        })
      }));
    var BL = MO(38834),
      mL = MO(5617);
    var FL = MO(5827);

    function tL(OO, DO) {
      (0, SO.useLayoutEffect)((() => {
        let DO, MO;
        const TO = requestAnimationFrame((() => {
          MO = setTimeout((() => {
            MO = void 0;
            const TO = OO();
            DO = "function" === typeof TO ? TO : void 0
          }), 0)
        }));
        return () => {
          var OO;
          cancelAnimationFrame(TO), clearTimeout(MO), null === (OO = DO) || void 0 === OO || OO()
        }
      }), DO)
    }
    const oL = [5, 5, 5],
      vL = [7, 4, 4, 4];

    function VL(OO) {
      return OO.reduce(((OO, DO) => OO + DO), 0)
    }

    function bL(OO, DO, MO, TO, SO) {
      const HO = OO.getContext("2d");
      if (!HO) return null;
      const IO = DO.color,
        uO = `${DO.fontWeight} ${SO}px ${DO.fontFamily}`,
        kO = () => {
          OO.width = MO, OO.height = TO, HO.fillStyle = IO, HO.textAlign = "center", HO.textBaseline = "middle", HO.font = uO
        };
      return kO(), {
        ctx: HO,
        reset: kO
      }
    }
    const GL = (0, SO.memo)((function(OO) {
      let {
        show: DO,
        asText: MO
      } = OO;
      const TO = (0, SO.useRef)(null),
        HO = (0, SO.useRef)(null),
        IO = (0, SO.useRef)(null),
        uO = (0, SO.useRef)(null),
        kO = (0, xO.l)();
      return (0, SO.useEffect)((() => kO.whenShown((() => {
        let OO = 0,
          DO = 0,
          MO = performance.now(),
          TO = 0;
        const SO = (0, KI.W)((() => {
          var SO, HO, kO;
          OO++, DO++;
          const aO = performance.now();
          if (aO - MO < 1e3) return;
          const QO = Math.round(OO / (aO - MO) * 1e3);
          if (IO.current = QO, null === (SO = uO.current) || void 0 === SO || SO.call(uO, QO), OO = 0, MO = aO, QO >= 55) return void(TO = 0);
          if (TO += 1, TO < 15) return;
          const LO = null !== (HO = KO.g.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== HO ? HO : 0,
            [gO, PO] = RS.c.get("minChunkAddDist");
          if (function(OO, DO) {
              const MO = EO.gameBridge.lookup("hC", null);
              return null !== MO && (MO.horizontal > OO || MO.vertical > DO)
            }(gO, PO) && (null !== (kO = KO.g.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== kO ? kO : 0) + 432e5 < Date.now() && LO < 3) {
            KO.g.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            iT.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((OO => {
              "notificationTornDown" !== OO && (OO ? (EO.gameBridge.send("setChunkAddDistance", {
                horizontal: gO,
                vertical: PO
              }), KO.g.setItem("chunkHorizAddDist", gO), KO.g.setItem("chunkVertAddDist", PO), zO.k.kL("updatedChunkLoadDist"), KO.g.setItem("decreaseLoadDistPromptDeniedCount", 0)) : KO.g.setItem("decreaseLoadDistPromptDeniedCount", LO + 1))
            }))
          }
        }));
        let HO = performance.now();
        DO = 0;
        let kO = null,
          aO = !document.hidden,
          QO = !1;

        function LO() {
          const OO = performance.now() - HO,
            MO = 1e3 * DO / OO;
          aO && !QO && (null === kO && (kO = MO), mL.b.setFps(MO, kO)), DO = 0, HO = performance.now()
        }
        let gO = setInterval(LO, FL.e);

        function PO() {
          DO = 0, HO = performance.now(), clearInterval(gO), gO = setInterval(LO, FL.e)
        }

        function xO() {
          const OO = aO;
          aO = !document.hidden, !OO && aO && PO()
        }
        document.addEventListener("visibilitychange", xO);
        const XO = (0, zO.o)(AS.y, (OO => {
          const DO = QO;
          QO = (0, AS.E)(OO), DO && !QO && PO()
        }));
        return () => {
          SO(), document.removeEventListener("visibilitychange", xO), XO(), clearInterval(gO)
        }
      }))), [kO]), tL((() => {
        var OO;
        if (MO) {
          const OO = document.createTextNode("");
          HO.current.appendChild(OO);
          const DO = function(OO) {
            return DO => {
              const MO = DO.toString();
              OO.data !== MO && (OO.data = MO)
            }
          }(OO);
          return uO.current = DO, null !== IO.current && DO(IO.current), () => {
            OO.remove(), uO.current = null
          }
        }
        if (!DO || uO.current) return;
        const SO = TO.current,
          kO = window.getComputedStyle(SO.parentElement),
          aO = null !== (OO = window.devicePixelRatio) && void 0 !== OO ? OO : 1,
          QO = parseFloat(kO.fontSize) * aO,
          LO = Math.round(3 * QO),
          gO = Math.round(QO),
          zO = bL(SO, kO, LO, gO, QO);
        if (!zO) return;
        const {
          ctx: EO,
          reset: PO
        } = zO, xO = OO => {
          PO(), EO.fillText(OO.toString(), SO.width / 2, SO.height / 2)
        };
        uO.current = xO, null !== IO.current && xO(IO.current)
      }), [DO, MO]), (0, QO.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: DO ? "flex" : "none"
        },
        children: [(0, QO.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), MO && (0, QO.jsx)("span", {
          className: "FpsText",
          ref: HO
        }), !MO && (0, QO.jsx)("canvas", {
          className: "FpsCanvas",
          ref: TO,
          width: 48,
          height: 16
        })]
      })
    }));

    function nL(OO) {
      return Math.sign(OO) * Math.round(100 * Math.abs(OO))
    }

    function Og(OO) {
      let {
        getCoordinates: DO,
        showChunkCoords: MO,
        columns: TO
      } = OO;
      const HO = (0, SO.useRef)(null);
      return tL((() => {
        var OO;
        const SO = HO.current,
          IO = window.getComputedStyle(SO.parentElement),
          uO = null !== (OO = window.devicePixelRatio) && void 0 !== OO ? OO : 1,
          kO = parseFloat(IO.fontSize) * uO,
          aO = Math.round(kO * VL(TO)),
          QO = Math.round(kO),
          LO = bL(SO, IO, aO, QO, kO);
        if (!LO) return;
        const {
          ctx: gO,
          reset: zO
        } = LO;
        let PO = !0,
          xO = 0,
          XO = 0,
          pO = 0,
          wO = 0,
          CO = 0,
          ZO = 0;
        const KO = () => {
          PO = !0
        };
        document.fonts.load(gO.font).then(KO, KO);
        const UO = () => {
          zO(), KO()
        };
        SO.addEventListener("contextrestored", UO);
        let sO = performance.now();
        const AO = (0, KI._)((() => {
          var OO, HO, IO, uO, aO, QO;
          const LO = performance.now();
          LO - sO >= 1e3 && (sO = LO, zO(), KO());
          const [UO, AO, RO] = DO(), jO = nL(UO), eO = nL(AO), yO = nL(RO);
          let iO = null;
          if (MO) {
            const OO = EO.gameBridge.lookup("localPos", null);
            iO = (0, zD.R)(OO[0], OO[1], OO[2])
          }
          const YO = null !== (OO = null === (HO = iO) || void 0 === HO ? void 0 : HO[0]) && void 0 !== OO ? OO : 0,
            WO = null !== (IO = null === (uO = iO) || void 0 === uO ? void 0 : uO[1]) && void 0 !== IO ? IO : 0,
            fO = null !== (aO = null === (QO = iO) || void 0 === QO ? void 0 : QO[2]) && void 0 !== aO ? aO : 0;
          if (!PO && jO === xO && eO === XO && yO === pO && YO === wO && WO === CO && fO === ZO) return;
          PO = !1, xO = jO, XO = eO, pO = yO, wO = YO, CO = WO, ZO = fO;
          const NO = [(jO / 100).toFixed(2), (eO / 100).toFixed(2), (yO / 100).toFixed(2)];
          iO && NO.unshift(`${YO} ${WO} ${fO}`), gO.clearRect(0, 0, SO.width, SO.height);
          const lO = SO.height / 2;
          let dO = 0;
          for (let DO = 0; DO < NO.length; DO++) {
            const OO = kO * TO[DO];
            gO.fillText(NO[DO], dO + OO / 2, lO, OO), dO += OO
          }
        }));
        return () => {
          AO(), SO.removeEventListener("contextrestored", UO)
        }
      }), [DO, MO, TO]), (0, QO.jsx)("div", {
        className: "CoordinateUI",
        children: (0, QO.jsx)("canvas", {
          ref: HO,
          className: "CoordinateCanvas",
          width: 16 * VL(TO),
          height: 16
        })
      })
    }
    const Dg = (0, SO.memo)((function() {
        const OO = (0, SO.useCallback)((() => {
          const OO = EO.gameBridge.lookup("localPos", null);
          return [OO[0], OO[1], OO[2]]
        }), []);
        return (0, QO.jsx)(Og, {
          getCoordinates: OO,
          showChunkCoords: !1,
          columns: oL
        })
      })),
      Mg = (0, SO.memo)((function() {
        const OO = (0, SO.useCallback)((() => {
          const OO = EO.gameBridge.lookup("localPos", null),
            DO = Vk.g.UL;
          let MO = OO[0] % DO,
            TO = OO[1] % DO,
            SO = OO[2] % DO;
          return MO < 0 && (MO += DO), TO < 0 && (TO += DO), SO < 0 && (SO += DO), [MO, TO, SO]
        }), []);
        return (0, QO.jsx)(Og, {
          getCoordinates: OO,
          showChunkCoords: !0,
          columns: vL
        })
      }));
    var Tg = MO(2816),
      Sg = MO(1943);
    const Hg = (0, SO.memo)((function() {
      const OO = (0, ZO.d)("maxAuraLevel");
      return 0 === OO ? null : (0, QO.jsx)(Ig, {
        maxLevel: OO
      })
    }));

    function Ig(OO) {
      let {
        maxLevel: DO
      } = OO;
      const MO = (0, ZO.d)("auraPerLevel"),
        TO = (0, SO.useRef)(MO);
      TO.current = MO;
      const [HO, IO] = (0, SO.useState)((() => {
        var OO;
        return null !== (OO = EO.gameBridge.latest("aura")) && void 0 !== OO ? OO : void 0
      })), [uO, kO] = (0, SO.useState)((() => Da(HO, MO, DO))), [aO, LO] = (0, SO.useReducer)((OO => OO + 1), 0), gO = (0, SO.useRef)(null), zO = (0, SO.useRef)([]), PO = (0, SO.useRef)({
        width: 0,
        level: 0
      }), xO = (0, SO.useRef)(null), XO = (0, SO.useRef)(null), pO = (0, SO.useRef)(!1);

      function wO() {
        clearTimeout(XO.current), clearTimeout(xO.current), XO.current = null, xO.current = null, zO.current = [], PO.current = {
          width: 0,
          level: 0
        }, pO.current = !0, IO(void 0), kO(0)
      }

      function CO(OO) {
        XO.current && clearTimeout(XO.current), XO.current = setTimeout((() => {
          const MO = pO.current ? void 0 : HO;
          pO.current = !1;
          const SO = TO.current,
            uO = Oa(OO, SO);
          if (null === uO) return XO.current = null, void IO(OO);
          const kO = Math.floor(MO / SO),
            aO = Da(OO, SO, DO);
          OO > MO && ck.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), uO > kO ? (uO % 5 === 0 && ck.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), LO(), zO.current.push({
            width: 100,
            level: kO
          })) : uO < kO && zO.current.push({
            width: 0,
            level: kO
          }), OO === MO && uO === kO || zO.current.push({
            width: aO,
            level: uO
          }), IO(OO), UO()
        }), 50)
      }(0, SO.useEffect)((() => () => {
        sO(), clearTimeout(XO.current), XO.current = null
      }), []), (0, vO.b)("aura", (OO => {
        null !== OO ? CO(OO) : wO()
      }));
      const KO = (0, SO.useRef)(CO);

      function UO() {
        if (null !== xO.current) return;
        if (0 === zO.current.length) return;
        const {
          width: OO,
          level: DO
        } = zO.current.shift();
        let MO;
        if (DO !== PO.current.level && DO > PO.current.level !== OO > PO.current.width) {
          const TO = DO > PO.current.level;
          MO = TO ? OO : 100 - OO, gO.current.style.transition = "none", gO.current.style.width = TO ? "0%" : "100%", gO.current.offsetWidth
        } else MO = Math.abs(OO - PO.current.width);
        const TO = 100 * MO / 20;
        gO.current.style.transition = `width ${TO}ms linear`, kO(OO), PO.current = {
          width: OO,
          level: DO
        }, zO.current.length > 0 && (xO.current = setTimeout((() => {
          xO.current = null, UO()
        }), TO))
      }

      function sO() {
        clearTimeout(xO.current), xO.current = null, zO.current = []
      }
      KO.current = CO, (0, SO.useEffect)((() => (0, yH.k)((() => {
        wO();
        const OO = EO.gameBridge.latest("aura");
        null !== OO && KO.current(OO)
      }))), []);
      const AO = Oa(HO, MO),
        RO = null !== AO;
      return (0, SO.useLayoutEffect)((() => {
        if (sO(), !RO) return;
        const OO = Da(HO, MO, DO);
        PO.current = {
          width: OO,
          level: AO
        }, kO(OO)
      }), [RO]), (0, jO.d)(), RO ? (0, QO.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, QO.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, QO.jsx)(Sg.b, {
            showSignal: aO,
            particleElement: (0, QO.jsx)("img", {
              src: (0, Uk.c)("glint"),
              alt: ""
            })
          }), (0, QO.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, Uk.c)("glint"),
            alt: "aura"
          }), (0, QO.jsx)("div", {
            className: "AuraBarLabelText",
            children: AO
          })]
        }), (0, QO.jsx)(CS.b, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, QO.jsx)("div", {
            ref: gO,
            className: "AuraBarBackground",
            style: {
              width: `${uO}%`
            }
          })
        })]
      }) : null
    }
    var ug = MO(5263);

    function kg(OO) {
      OO.timed && (OO.endedAnimation = OO.timed.animation, OO.timed = null)
    }
    const ag = (0, SO.memo)((function() {
      const OO = (0, SO.useRef)(null),
        DO = (0, SO.useRef)(null),
        MO = (0, SO.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, kO.f)("middleScreenBarInitiate", (OO => {
        var TO;
        let {
          duration: SO,
          WH: HO,
          horizBarRemOffset: IO
        } = OO;
        const uO = MO.current;
        kg(uO);
        const kO = DO.current;
        if (!(SO >= 0) || !kO) return;
        null === (TO = uO.endedAnimation) || void 0 === TO || TO.cancel(), uO.endedAnimation = null;
        const aO = kO.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: SO,
          fill: "forwards"
        });
        uO.timed = {
          WH: HO,
          horizBarRemOffset: IO,
          animation: aO
        }
      })), (0, kO.f)("middleScreenBarRemove", (() => {
        kg(MO.current)
      })), (0, SO.useEffect)((() => {
        const TO = MO.current;
        let SO = Number.NaN,
          HO = Number.NaN,
          IO = Number.NaN;
        return (0, KI.U)((() => {
          var MO, uO, kO, aO;
          const QO = OO.current,
            LO = DO.current;
          if (!QO || !LO) return;
          null !== (MO = TO.timed) && void 0 !== MO && MO.WH && "finished" === TO.timed.animation.playState && kg(TO), null === (uO = TO.endedAnimation) || void 0 === uO || uO.cancel(), TO.endedAnimation = null;
          let gO = TO.timed ? 1 : 0;
          if (!TO.timed) {
            const OO = EO.gameBridge.lookup("momentumFrac", null);
            gO = OO > 0 ? 1 : 0, OO !== IO && (IO = OO, LO.style.transform = `scaleX(${OO})`)
          }
          const zO = null !== (kO = null === (aO = TO.timed) || void 0 === aO ? void 0 : aO.horizBarRemOffset) && void 0 !== kO ? kO : 0;
          zO === SO && gO === HO || (SO = zO, HO = gO, QO.style.transform = `translateX(calc(-50% + ${zO}rem)) scaleX(${gO})`)
        }))
      }), []), (0, QO.jsx)("div", {
        className: "MiddleScreenBar",
        ref: OO,
        children: (0, QO.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: DO
        })
      })
    }));
    var Qg = MO(7298),
      Lg = MO(5581);

    function gg() {
      const {
        t: OO
      } = (0, UO.E)(), DO = (0, kO.g)("serverUpdating", null), MO = (0, Lg.d)(250, null !== DO);
      return null === DO || MO - DO > 3e4 ? null : (0, QO.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, QO.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: OO("updateWaiting:updatingIn", {
            countdown: (0, Qg.k)(DO - MO)
          })
        }), (0, QO.jsx)("div", {
          children: OO("updateWaiting:bringYouBack")
        })]
      })
    }
    var zg = MO(42363),
      Eg = MO(2589),
      Pg = MO(2564);
    const xg = [{
        translationKey: "general:interact"
      }],
      Xg = (0, SO.memo)((function() {
        var OO;
        const DO = (0, ZO.d)("crosshairText"),
          {
            interactPrompt: MO,
            blockText: TO,
            neededTool: HO
          } = (0, vO.i)("crosshairTarget"),
          {
            isTouchScreen: IO
          } = (0, CO.n)(["isTouchScreen"]),
          uO = (0, GO.u)(),
          LO = (0, Eg.d)("alt-fire");
        (0, SO.useEffect)((() => {
          EO.gameBridge.send("setCrosshairInteractPrompt", !IO || uO ? "key" : "touch")
        }), [IO, uO]);
        const [gO, zO] = (0, SO.useReducer)((OO => OO + 1), 0);
        (0, kO.f)("customBindingsChanged", zO);
        const PO = null !== MO && (uO && null !== LO || !IO && null !== (0, Kk.q)("alt-fire"));
        let xO = null;
        null !== TO ? xO = TO : null !== DO && "" !== DO ? xO = DO : null !== HO && (xO = [{
          icon: HO,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const XO = (0, SO.useRef)(null),
          pO = JSON.stringify(PO ? null !== (OO = MO.label) && void 0 !== OO ? OO : xg : xO);
        var wO;
        return (0, TS.e)(PO || !!xO, XO, pO), PO ? (0, QO.jsxs)("div", {
          ref: XO,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, QO.jsx)(Pg.c, {
            noaAction: "alt-fire"
          }), (0, QO.jsx)(aO.d, {
            text: null !== (wO = MO.label) && void 0 !== wO ? wO : xg
          })]
        }) : xO ? (0, QO.jsx)("div", {
          ref: XO,
          className: "CrosshairText SmallTextBold",
          children: (0, QO.jsx)(aO.d, {
            text: xO
          })
        }) : null
      }));
    var pg = MO(5266);
    const wg = (0, SO.memo)((function() {
      var OO;
      const {
        interactPrompt: DO
      } = (0, vO.i)("crosshairTarget"), {
        menuStack: MO
      } = (0, CO.n)(["menuStack"]), TO = (0, kO.g)("aimingOverlay", "none"), SO = (0, iD.k)(), HO = (0, pg.c)();
      return null === DO || MO.length > 0 || "sniper" === TO || SO || HO ? null : (0, QO.jsx)(Cg, {
        label: null !== (OO = DO.label) && void 0 !== OO ? OO : xg
      })
    }));

    function Cg(OO) {
      let {
        label: DO
      } = OO;
      const MO = (0, XT.n)(lM.c.Interact, !1);
      return (0, SO.useEffect)((() => (zO.k.kL(XD.x), () => {
        zO.k.kL(XD.x)
      })), []), (0, QO.jsx)("div", {
        ref: MO,
        className: "TouchInteractHit",
        children: (0, QO.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, QO.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, QO.jsx)(dO.b, {
              name: "hand-back-point-up"
            })
          }), (0, QO.jsx)(aO.d, {
            text: DO
          })]
        })
      })
    }
    var Zg = MO(38842),
      Kg = MO(2349),
      Ug = MO(38853);
    const sg = "ScreenshotMode";
    let Ag = [];
    const Rg = new Set;

    function jg(OO) {
      Ag = OO;
      for (const DO of Rg) DO(OO)
    }
    const eg = (0, SO.memo)((function() {
      const {
        screenshotMode: OO,
        isTouchScreen: DO,
        menuStack: MO
      } = (0, CO.n)(["screenshotMode", "isTouchScreen", "menuStack"]), TO = MO.length > 0, HO = (0, vO.i)("localPlayerAlive");
      return (0, SO.useEffect)((() => {
        !OO || !TO && DO && HO || (0, Zg.f)()
      }), [OO, TO, DO, HO]), (0, SO.useEffect)((() => Zg.f), []), (0, SO.useEffect)((() => {
        if (OO) return document.documentElement.classList.add(sg), (0, dM.k)(fM.w.ScreenshotMode, fM.w.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(sg), (0, dM.k)(fM.w.ScreenshotMode, 0, "screenshotMode")
        }
      }), [OO]), OO ? (0, VI.createPortal)((0, QO.jsx)(yg, {}), document.body) : null
    }));

    function yg() {
      const {
        t: OO
      } = (0, UO.E)(), [DO, MO] = (0, SO.useState)(!1), [TO, HO] = (0, SO.useState)(0), [IO, uO] = (0, SO.useState)(null), kO = function() {
        const [OO, DO] = (0, SO.useState)(Ag);
        return (0, SO.useEffect)((() => (Rg.add(DO), DO(Ag), () => {
          Rg.delete(DO)
        })), []), OO
      }(), aO = (0, SO.useRef)(), LO = (0, SO.useRef)(!1);
      (0, SO.useEffect)((() => () => {
        clearTimeout(aO.current)
      }), []);
      const gO = OO => {
          clearTimeout(aO.current), uO(OO), OO && (aO.current = setTimeout((() => {
            uO(null)
          }), 2e3))
        },
        zO = (DO, MO) => {
          switch (DO) {
            case "saved":
              gO(OO("screenshotMode:saved"));
              break;
            case "denied":
              gO(OO("screenshotMode:denied"));
              break;
            case "needsTap":
              Ag.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), gO(OO("screenshotMode:saveWaitingFirst"))) : jg([...Ag, MO])
          }
        },
        EO = DO => {
          console.error("Screenshot mode: the photo wasn't saved", DO), gO(OO(DO instanceof Zg.c ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, QO.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, QO.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, QO.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), TO > 0 && (0, QO.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, TO), (0, QO.jsx)(CS.b, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": OO("screenshotMode:back"),
          onClick: Zg.f,
          children: (0, QO.jsx)(dO.b, {
            name: "arrow-left"
          })
        }), (0, QO.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": OO("screenshotMode:takePhoto"),
          "aria-busy": DO,
          onClick: () => {
            (async () => {
              if (!DO) {
                MO(!0), gO(null);
                try {
                  const OO = await (0, Zg.j)();
                  HO((OO => OO + 1)), zO(await (0, Ug.e)(OO), OO)
                } catch (OO) {
                  EO(OO)
                } finally {
                  MO(!1)
                }
              }
            })()
          },
          children: (0, QO.jsx)(dO.b, {
            name: "camera-alt"
          })
        }), null !== IO ? (0, QO.jsx)(CS.b, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: IO
        }) : kO.length > 0 && (0, QO.jsxs)(CS.b, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (LO.current) return;
            LO.current = !0;
            const [OO] = Ag;
            jg(Ag.slice(1));
            const DO = DO => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", DO), (0, Kg.d)(OO, OO.name), zO("saved", OO)
            };
            (0, Ug.i)(OO).then((MO => {
              "needsTap" === MO ? DO(MO) : zO(MO, OO)
            }), DO).catch(EO).finally((() => {
              LO.current = !1
            }))
          },
          children: [(0, QO.jsx)(dO.b, {
            name: "image"
          }), OO("screenshotMode:savePhoto"), kO.length > 1 && ` (${kO.length})`]
        })]
      })
    }
    var ig = MO(7705),
      Yg = MO(7774);
    const Wg = (0, SO.forwardRef)((function(OO, DO) {
        let {
          text: MO,
          className: TO,
          children: SO
        } = OO;
        return MO.hasText ? (0, QO.jsx)("div", {
          ref: DO,
          className: IO()("HudTextPanel", TO, {
            NoBackground: !MO.showBackground
          }),
          children: null !== SO && void 0 !== SO ? SO : (0, QO.jsx)(aO.d, {
            text: MO.content
          })
        }) : null
      })),
      fg = (0, SO.memo)((function() {
        const OO = (0, ZO.l)("middleTextTop"),
          [DO, MO] = (0, SO.useState)(null),
          TO = (0, qH.B)(DO);
        return OO.hasText ? (0, QO.jsx)("div", {
          className: IO()("MiddleTextTopContainer", {
            MiddleTextTopBelow: TO
          }),
          children: (0, QO.jsx)(Wg, {
            ref: MO,
            className: "MiddleTextTop",
            text: OO
          })
        }) : null
      })),
      Ng = (0, SO.memo)((function() {
        const OO = (0, ZO.b)();
        return (0, QO.jsx)(QO.Fragment, {
          children: OO.map(((OO, DO) => (0, QO.jsx)(Wg, {
            className: "HeaderChip",
            text: OO
          }, DO)))
        })
      }));
    var lg = MO(685),
      dg = MO(7057);
    const qg = (0, SO.memo)((function() {
      const {
        t: OO
      } = (0, UO.E)(), [DO, MO] = (0, SO.useState)(!1), TO = (0, SO.useRef)(!1), HO = function(OO) {
        let {
          gameNameWithVariation: DO,
          lobbyName: MO
        } = OO;
        if ((0, lg.m)(DO)) return "customGame";
        if ((0, Vu.C)(MO)) return "lobby";
        return null
      }((0, vO.i)("connectedGame"));
      if (!HO || DO) return null;
      const IO = dg.c[HO];
      return (0, QO.jsx)(lO.d, {
        tooltipInner: (0, QO.jsx)("div", {
          children: OO(IO.reportButtonTooltip)
        }),
        children: (0, QO.jsx)("div", {
          children: (0, QO.jsx)(KS.V, {
            onClick: () => {
              TO.current || (TO.current = !0, (0, dg.f)(IO).then((OO => {
                null !== OO && void 0 !== OO && OO.selectedPolicyId && (EO.gameBridge.send("reportLobbyOrGame", {
                  target: HO,
                  policy: OO.selectedPolicyId,
                  details: OO.Ku
                }), MO(!0))
              })).finally((() => {
                TO.current = !1
              })))
            }
          })
        })
      })
    }));
    var hg = MO(12632),
      rg = MO(42376),
      cg = MO(39177),
      Jg = MO(42384),
      Bg = MO(38938),
      mg = MO(3911),
      Fg = MO(3374),
      tg = MO(3419),
      og = MO.n(tg);
    const vg = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      Vg = "EV_boolean",
      bg = "EV_double",
      Gg = "EV_string",
      ng = "EV_doubleArr",
      Oz = "EV_armour",
      Dz = "EV_other",
      Mz = "EV_cosmetics",
      Tz = "OEV_boolean",
      Sz = "OEV_int",
      Hz = "OEV_double",
      Iz = "OEV_string",
      uz = "OEV_stringArr",
      kz = "OEV_meshScaling",
      az = "IV_int",
      Qz = "IV_string",
      Lz = "IV_doubleArr",
      gz = "IV_double",
      zz = "HV_int",
      Ez = "HV_slots",
      Pz = "EnvV_string",
      xz = "EnvV_double",
      Xz = "EnvV_doubleArr",
      pz = "EnvV_boolean",
      wz = {
        type: Gg,
        name: Gg,
        position: ng,
        rotation: ng,
        scale: bg,
        speed: bg,
        jumping: Vg,
        crouching: Vg,
        cameraPitch: bg,
        armSwinging: Vg,
        heldItemName: Gg,
        heldItemEnchantmentTier: Gg,
        pose: Gg,
        followingEId: Gg,
        ridingVehicleEId: Gg,
        leaderboardTop: Gg,
        meshKind: Gg,
        meshOpts: Gg,
        followingOffset: ng,
        shouldMatchFollowingEntityRotation: Vg,
        meshOffset: ng,
        baseRenderHeading: bg,
        armour: Oz,
        Mg: Dz,
        playerCustomisations: Mz,
        variation: Gg,
        metaInfo: Gg,
        soundName: Gg,
        volume: bg,
        refDistance: bg,
        maxHearDist: bg,
        rate: bg,
        aiState: Gg,
        meshAttachments: Gg,
        meshParticleSystems: Gg
      },
      Cz = {
        opacity: Hz,
        zIndex: Sz,
        overlayColour: Iz,
        canSee: Tz,
        meshScaling: kz,
        nameTagInfo: Iz,
        multilineTextBox: Iz,
        hasPriorityNametag: Tz,
        ranks: uz,
        nameColour: Iz,
        _isAlive: Tz,
        _invisibleEffect: Tz,
        _invincible: Tz,
        killfeedColour: Iz,
        hideNameSeed: Sz,
        _glowingEffect: Tz,
        lockHeadToBody: Tz
      },
      Zz = {
        itemName: Qz,
        amount: az,
        position: Lz,
        size: gz,
        attributes: Qz
      },
      Kz = {
        skyBox: Pz,
        fogColourOverride: Pz,
        fogChunkDistanceOverride: xz,
        cameraTint: Xz,
        fogOnSkybox: pz,
        fogBlockDistanceOverride: xz
      },
      Uz = {
        type: "array",
        items: "double"
      },
      sz = {
        type: "array",
        items: "int"
      },
      Az = {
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
      Rz = {
        type: "map",
        values: Uz
      };

    function jz(OO, DO) {
      return {
        type: "record",
        name: OO,
        fields: [{
          name: "x",
          type: DO
        }]
      }
    }
    const ez = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", jz(Tz, "boolean"), jz(Sz, "int"), jz(Hz, "double"), jz(Iz, "string"), jz(uz, {
              type: "array",
              items: "string"
            }), jz(kz, Rz)]
          }]
        }
      },
      yz = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", jz(Vg, "boolean"), jz(bg, "double"), jz(Gg, "string"), jz(ng, Uz), jz(Oz, Az), jz(Dz, ez), jz(Mz, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      iz = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", jz(az, "int"), jz(Qz, "string"), jz(gz, "double"), jz(Lz, Uz)]
          }]
        }
      },
      Yz = {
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
      Wz = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", jz(zz, "int"), jz(Ez, Yz)]
        }]
      },
      fz = {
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
      Nz = {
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
      lz = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", jz(Pz, "string"), jz(xz, "double"), jz(Xz, Uz), jz(pz, "boolean")]
          }]
        }
      },
      dz = [{
        name: "Tg",
        type: "record",
        fields: [{
          name: "pos",
          type: sz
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
          type: sz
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
      qz = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "rD",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "BD",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "mD",
              type: ["null", "string", Uz],
              default: null
            }, {
              name: "tD",
              type: ["null", "double"],
              default: null
            }, {
              name: "oD",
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
          name: "OT",
          type: "string"
        }, {
          name: "DT",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "MT",
          type: "double"
        }, {
          name: "TT",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "pD",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: Uz
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "pO",
          type: "string"
        }, {
          name: "lO",
          type: ["null", "double"],
          default: null
        }, {
          name: "dO",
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
          name: "GD",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "nD",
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
      hz = [{
        name: "position",
        type: Uz
      }, {
        name: "direction",
        type: Uz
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

    function rz() {
      const OO = [{
        name: "entities",
        type: {
          type: "map",
          values: yz
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: iz
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: hz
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
              items: Wz
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", fz],
        default: null
      }];
      return OO.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "pO",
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
      }), OO.push({
        name: "uiElements",
        type: Nz
      }, {
        name: "environment",
        type: lz
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: dz
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: qz
        }
      }), OO
    }
    const cz = {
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
                name: "fL",
                type: "int"
              }, {
                name: "position",
                type: Uz
              }, {
                name: "direction",
                type: Uz
              }, {
                name: "easing",
                type: Uz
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
    let Jz;

    function Bz(OO) {
      if (9 === OO) return Jz ??= (DO = [{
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
            name: "Sg",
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
              type: sz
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
            fields: rz()
          }
        }
      }, cz], og().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: DO
      }, {
        pL: Object.create(null)
      })), Jz;
      var DO
    }
    var mz = MO(5755);
    let Fz, tz, oz, vz;
    const Vz = 12;
    var bz, Gz;
    const nz = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, void 0, !1, !0, null, 10, 60, "=", ";", 16, 127, 4, 128, 129, 15, 124, 1023, 65536, 55296, 56320, 31, 18, 192, 140, 224, 240, 2, 5, 11, 9, 24, 1e3, "s=", "/", "c"];

    function OE(OO) {
      return typeof HP !== nz[5] && HP ? (new HP).decode(new IP(OO)) : typeof uP !== nz[5] && uP ? uP.from(OO).toString("utf-8") : QP(OO)
    }

    function DE() {}

    function ME() {
      ME = function() {}
    }
    var TE, SE;
    ME(bz = {}, Gz = ['8%y[1;w._v%*n8BNK"0O+JkD"cF:N(D{dk)Y"l)]Fc`&ERZ[', "7A:59BO{Fx!jKeU4na;28;qC4(6*QqJ+?!k~#<i#6DmG+(5{m4]", 'b`Oco;ou/{"p]aH*@h?~60YY%s|yb^r{nyKn', "k44O:FeYB|CQ;;Sr8OF[}y^@LsC7d", "z35Fz^FjY.k,8e)*gnW#1GG[*{P*<~%{9P]z0g&D!1G7oGz?", "v$r/CMd@oD=", "=,{i!aAUIJn`fU;+(/GiI!3j|vp,*4ah#n;3}KE", "]%$[t;pU(P6jI((", "5fEJ=&1U^WDf=u}prOci~", 'D4P2j#m)j|lim8za,fL~.!WO8W*f2~/q"5Kb4', "zny[=:/h^vxQEfW[E_ozwk_*c.8O,aG?e5:4k0qjm|x)D$", "vJwTqHj>F2OKk$F{@BdJ_yNjl`Z^K;7*6`Y}M6Qd", "ufJb>vi+{Be)_BokZ$8}U:)DfWRc4aWNTfW7PcQYIv7~+HRk|nRz~", "Z(p_vBI@z{chReHCQE", ';&Y#fW{@#{m1~]}Aay@YM#N)3BOpF~!4M"3_YTrdWB`KO=]a~!WFh', "i|?V/+T*=27<O&tr", 'g/}l>"22Ue3+lq]awDbJ0Qmj%=U7DeF4DeW9g_Yd', '@W5_@T"Y@1"f8eMwyJY/)', "xi3JpbW@q{m,d", "EWv2%Hi#1ub*Lz)CC$57aa8>nT>:QUv*(k_/R6UU[,?", "yn$:0R7h.nibuoyj(D]", "K7`Jwv[[,h(<j~@gm%i2", "M&3)$f&/Y", "hDp7rb|r=2)s.=%{4y>5A6>#N($lE", "&NzLrU|d>{n<lqYp", "u4zp5B;r_W@+tf_~}kRzvRgvoDNKX=|sW,p7e5Ej*DS!d", "^0Xb0Rg@*n^0@C7NX/1pdTE", "6D5#7;)#5usFh(9%7JXn&Q*Ym2!(2$khB=S2", "dhvO{=C]@,Lsq_dC|e|li6kDbu0Y4HQ4_fa#ry%l!h)+A4d)xd", ")kfJ|G/!&@MiE", "zWmYpb|*vsX&s=T*w5+OVC,D6B2<k<mgfajbJg[*S|n)F$~|`+$", 'Sc>p}k[rM.2<C8Ij^=ozQ"0#?(`Py=3jED$', 'iOGL[k8&fP{j<$y|o">b2,t*J.Ibd', "q5Z7QG/h%`1`7;<{P/59$ck]auUPFee~{4Wb>FeY8hZ:Kf=*", "=,3_#&.Dfn", "r4j_Lv:d", "85_Oc:;vB`?T9gyjR+1Ygazrn|.=7;~AX$=[fWavY", "`aO:;qL)WcOYe]hs7+O34M8C|e$825*)", 'msA#]fs2y{<du?g{^bcLM6erX@`?,_)N,=,7!0"vw@o!~]', "75TJ9!>Du`iiH<W|#$HipJvrePes6_d%_52nM;Td3e&:xe<a", "~B=c%O&ipWg#n8|4>OY)VC8CAsy&zHQghJJpR#s!@Pv3!HF4{!l4]CUv/", '/nV7|CtGCJ(l3=%g%+F:yBH*@(A`5(>7^$"T~;ZrUhpFu^}a8/o3(', "ROqnj#z^dn", "VOA#b,k]", "GNyc1Fr*F=b3{47rwOr/4VzY=({/B~>7eB%Lu&lWLsTPu?)Cm5Z7;5/jy.k", '(%VpHg"{9@g7uHL4Kx!Tj6edsn=1%4pa4e7L0&_*"=>&V^Rk]n2}Tu(]', "Z(tOBRHGO{wQD5+aL5M68v7CYTL/Aq{+43Xn", "K7623*Zrl0h<>]]Cs4x:z<E", '<,FYn^IGV2{@fUGaOar~O!3]k@"p$qD42_q7Yc~^;{', '5N(TgUy!P{+|DgSrb"n/$i8uov,(r9|kwJN[^T>jD(qGM?;kPE', "%DDipbP!}nObY$", 'n4E/HBzcX`X:J_P|J5g)dQ?[ru8y"H]|U5]', "H(KJ?=Xj}hPPd", '`+qY^v:[pevx"9_~)e)#&i&ugur#Q4&?I/wY', "9Az6%OA[H,r14z", '+e=:?k{*~,Y~Uu.jip8n$,cdF|GW"9L?#JZn}K,]', 'u"_OcuaU|JfPe(IC>7{<X=w#4sOKV&g{*$g7s', ']B%:m*1{8hJhRe~AtNyzfW8j~`F!d8}a$3j)Z"v*B==', 'H7J#&QN#N=Xi8B~|Y!1T"aAc(PwQTeB*v,d~9Bq#I{wQ{6"~AB)#1', "UvM78vG@,2=", "3A./R;*U)P^?NaT[", "Pf/}!WjCS,T(R$]|GbRcE>edL|>:l=WA>7./)M7#$BCFh6,)[5}~$i{d", 'uy"YgysK^vZ^W(5j$hPOJWS+A.5B_97){5:#dcq]zuz+4z', "%i[L@;E", 'Z/ycHOmuy{?<z8.C"4!#4b>ui(C79;MkE9]3[U!h=x7,m~:~9v3_1', "k%y[`^:[2Toh?fdAR/!Yak(uG{}Ge;7)5f3~Wgu)hn*fQ(Y", "[%Q#Y6;rM.E)uG@{JJp7.C7#V=<KPqzjGnA_Q^tr8h_juHqjQE", "Lva7V^ihZsxJdfwk&Jci.!=Mee", "?ny[{6|c]JKIM91+", "25{[Di{^5@xye]BNWy7::^0!_J2`j~yq_5jbGCLufe9QK*/", '6">bzG#!RvxT]z9p^O:5p#4>oJv&55));E', "BkkJyTTdBxNLqH(", 'X`T/Oou!~,@s$4{+d_3b"aj!Y.8fTuT*r%$', "EvDL%_x@w{znKUX*Q&U_,uh]", '`$1TTuj#UeX:MK,[r`)pt#"G!2&3sU@sOn+<;V"UZs8ldR]|FOQJD', "5$)7<,eUIJw`0$", '+fy4"05r6J)|q_v7q|]lETM@%x6*3;/', "5s;:C=Qv`h+feoF4(9<_4b+j,0)GL(A7MO:Y", "L!L3WRN#PJrb;](s*fa#A;td", "TyCp;5|Y<@/H.eH)b`xi,Q*lF((+ua?r9%w9dB=**n{Qj~Z*<A+~nGQ@>.nad", '3ntJxGaU(h>&p59pCv,#QCgU7`7L6_Z[JyA_^#aY"c@|2;|~wscT;6E', "|D.J{VT@$.ch&G_kKal[OOmK`e1p)_i4se<nf&+)3eqQN](~5([YUald", "7Jq9I!G@ls_=Q(/?=aWb:T$ZO{:!K~/", "bN^O]<ou.coh8=.hGpYncasC@hJ#Q4;+>|9:Y^l[B`hjG9", "e3[Y4Fdlx|MC}81k:`i2bCMYpD@<NuL4@k}l,BE", "rkWFx,ENF0hj6?~*F`[YpUgd", "B,A735kCfWu", "f4fJCU@Un,U,W&~rw5c7aM(&U1rbi_.A@a63f_GWNseA~6Vkt+*3Liuum|&:d", "9JL:xq$?dv#G[z*a&Ji3XVc@0slIT$", "WAnl%l:r_PMW:f;+?5|JGBmkw@UTd", "9PAV(^d^!hOKBjga(hk_9>C#3h6(d", "(h1TM6l@{{Scv89)k5a#9Qu)#v^I7<h7g[nJ~;QrZu^z]HD", "<f1pER<h!e(`N?5?IE", "+BT/dT5v]nA|3;Ug7[>7rHe@H,2<XB.htfc#60Si6Bl3Q42p0OW7Olf]", ".O#iWgmuheQe^CT+Ibcih,.jPvFd{(I|EB^39,I*UhNYbjqqI7]", "1J<_$TA^V2O7GBdChn./vW/N9", "E_d)!K`r(P3,;4!4O5_~zQD#i`%1s;wksJWF!HvWB(T", "D5A#)HY?Y", "s5o37Vw]$DIbW;`pee8nkUdW/", "{kCL5,#iI{o?.e,[", "ba._+Vrlg@h,jU&j;E", "&fwpNH.i(POPHfXw4396v<zZ}nnH9gK~lO:41=xr^J5*c<v[.=G#<+)]", "|/0JLq$@/@b9goyjD_Gi{=Z|gu+<J@khuJf/~bk!hvW7p]{r8v$", "bal3TWKj9{~|a9", "HA%<NlOl;nW1k~3)1BcpJ<T@D(G7CUM*v,>7+bfu^WI2A(|gOE", "|5d3.+y!,0EVd", '[!Pc]f~GF2eQ"@}jf+.JS#e?*BDTKeFqtg|J2>XKt|GeKe2', "uJ1p:T[v$DT&V(&?X/i3~*%dH2;3De<?S`M69iB)*..bL6.C*OO2", '?s/YT&b@|n_*"<T+.pB[|', "F+[p5+)DN(sTdCL", "~k!7|;GdY", "L_o:nv]hF2FhR$Z80|p_9QNhY", "l=IcZq)C^W/QS]", "EMt{Ex`#", '<m6"NrQ#', 'BAzW"', "PcFM+gV8", "7,CUd.K(", "!HDek?l(", "::f&J", "PMz_OIL#", "0Gf<Ubv#", "}./tN52v", "MPxENzCU", "N!$:_=.s", '/=or<%"s', "X:MRu", "vSWe", "YSorTy`s", "?:/C", "~S{af|cs", "flj<ml8$", "!n^D", 'AZ`:$9!"', ",F$HvnWz", "sE5>Gv1X", "=$cb2u`", "Db0K|>yBq", "$dL};SOSW", "tEYgmh@uq", "^c%H[0ilm_Za5fbX3cNJfwu", "^c%H[0ilU>y*93G}|q`:Ei$em_Za5f+", "Xa,<{WZK}GmOH31uihR2yZtTj*>d?S:", 'bi6E1Pa&B"jQe>C8N%,5$aVzl_AZp=r', "^c%H[0ilU>?&Hyo$DX%:HvMl0^>", "ty6Xi1G", 'fcNJ"V&z', "VY`,", "W~w>dM{A", "2{V[]mRM", "bY=h]UcH", "m%Al", "/nk]y`%X", '.zJYI"[X']), ME(SP = function() {
      var OO, DO, MO, TO = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      ME(OO = void 0, DO = []);
      try {
        ME(OO = Object, DO[nz[11]]("".__proto__.constructor.name))
      } catch (IP) {}
      OO: for (MO = nz[0]; MO < TO[nz[4]]; MO++) try {
        var SO;
        for (OO = TO[MO](), SO = nz[0]; SO < DO[nz[4]]; SO++)
          if (typeof OO[DO[SO]] === nz[5]) continue OO;
        return OO
      } catch (IP) {}
      return OO || this
    }() || {}, HP = SP.TextDecoder, IP = SP.Uint8Array, uP = SP.aL, kP = SP.String || String, aP = SP.Array || Array, QP = function() {
      var OO, DO, MO = new aP(nz[29]);
      return ME(OO = kP[nz[8]] || kP.fromCharCode, DO = []),
        function(TO) {
          var SO, HO, IO, uO;
          for (ME(HO = void 0, IO = TO[nz[4]], DO[nz[4]] = nz[0]), uO = nz[0]; uO < IO;) ME(HO = TO[uO++], HO <= nz[27] ? SO = HO : HO <= 223 ? SO = (HO & nz[37]) << nz[7] | TO[uO++] & nz[6] : HO <= 239 ? SO = (HO & nz[31]) << nz[10] | (TO[uO++] & nz[6]) << nz[7] | TO[uO++] & nz[6] : kP[nz[8]] ? SO = (HO & nz[9]) << nz[38] | (TO[uO++] & nz[6]) << nz[10] | (TO[uO++] & nz[6]) << nz[7] | TO[uO++] & nz[6] : (SO = nz[6], uO += nz[17]), DO[nz[11]](MO[SO] || (MO[SO] = OO(SO))));
          return DO.join("")
        }
    }()), (() => {
      function OO(OO) {
        return typeof bz[OO] === nz[5] ? bz[OO] = function(OO) {
          var DO, MO, TO, SO, HO, IO, uO;
          for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
            var kO = ';0#SNqn4_@%1>evA!)`JZwL28u"&lp,B{zcts*PCy.R}75gVDO(I[m?b$Ek~QHXfjF=]MrW+T<Gd|xU9hY36K/^aoi:'.indexOf(DO[uO]);
            if (kO !== -nz[1])
              if (IO < nz[0]) IO = kO;
              else {
                ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                do {
                  ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                } while (HO > nz[9]);
                IO = -nz[1]
              }
          }
          return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
        }(Gz[OO]) : bz[OO]
      }
      const DO = nz[26],
        MO = OO(113) + OO(114) + OO(115),
        TO = [nz[0], nz[1], nz[43], nz[17]].map((OO => {
          (function(OO) {
            return typeof bz[OO] === nz[5] ? bz[OO] = function(OO) {
              var DO, MO, TO, SO, HO, IO, uO;
              for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
                var kO = 'K8EmDI>CBn`=5)tG,1y;x0]H6Fl{<*eofPzU@"XSdw~2ak3&g!#%49jNvAhucrspR7Y.}[i+|^WMJqOT_LZV$b?/(:Q'.indexOf(DO[uO]);
                if (kO !== -nz[1])
                  if (IO < nz[0]) IO = kO;
                  else {
                    ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                    do {
                      ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                    } while (HO > nz[9]);
                    IO = -nz[1]
                  }
              }
              return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
            }(Gz[OO]) : bz[OO]
          })(116) in DE && function() {
            var OO, DO = function(DO, MO) {
              return OO({}, DO, MO)
            };
            ME(OO = function(DO, MO, TO) {
              var SO, HO, IO, uO = {};
              if (DO[MO + TO] !== nz[18]) return DO[MO + TO];
              if (MO === TO) return nz[20];
              for (SO = nz[0]; SO < MO.length; SO++) uO[MO[SO]] === nz[18] && (uO[MO[SO]] = nz[0]), uO[TO[SO]] === nz[18] && (uO[TO[SO]] = nz[0]), ME(uO[MO[SO]]++, uO[TO[SO]]--);
              for (HO in uO)
                if (uO[HO] !== nz[0]) return DO[MO + TO] = nz[19], nz[19];
              for (IO = nz[1]; IO < MO.length; IO++)
                if (OO(DO, MO.substr(nz[0], IO), TO.substr(nz[0], IO)) && OO(DO, MO.substr(IO), TO.substr(IO)) || OO(DO, MO.substr(nz[0], IO), TO.substr(TO.length - IO)) && OO(DO, MO.substr(IO), TO.substr(nz[0], TO.length - IO))) return DO[MO + TO] = nz[20], nz[20];
              return DO[MO + TO] = nz[19], nz[19]
            }, console.log(DO))
          }();
          let DO = nz[0];
          for (let TO = nz[17]; TO >= nz[0]; TO--) {
            function SO(OO) {
              var DO, MO, TO, SO, HO, IO, uO;
              for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
                var kO = 'v}(x2&*_%|z59)w:8O1@;yAH=EGM3JruIdT$[<7kl#6/NsS?{.jCDe!WPg^ZLnK"+`]pfi0,U4mhYbQc>qV~aoBFXRt'.indexOf(DO[uO]);
                if (kO !== -nz[1])
                  if (IO < nz[0]) IO = kO;
                  else {
                    ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                    do {
                      ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                    } while (HO > nz[9]);
                    IO = -nz[1]
                  }
              }
              return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
            }

            function HO(OO) {
              return typeof bz[OO] === nz[5] ? bz[OO] = SO(Gz[OO]) : bz[OO]
            }

            function IO() {
              var OO;

              function DO() {}
              ME(OO = function(OO, MO) {
                var TO, SO, HO, IO, uO, kO = nz[0];
                for (ME(TO = nz[0], SO = new DO(nz[0]), HO = SO, IO = OO, uO = MO); IO !== nz[21] || uO !== nz[21];) ME(TO = (IO ? IO.val : nz[0]) + (uO ? uO.val : nz[0]) + kO, kO = Math.floor(TO / nz[22]), HO.next = new DO(TO % nz[22]), HO = HO.next, IO = IO ? IO.next : nz[21], uO = uO ? uO.next : nz[21]);
                return kO && (HO.next = new DO(kO)), SO.next
              }, console.log(OO))
            }
            HO(117) + "2" in DE && IO(), DO = DO << nz[2] | MO[HO(118) + HO(119)](OO * nz[28] + TO)
          }
          return DO >>> nz[0]
        })),
        SO = (DO, MO) => (OO(120), nz[51], DO << MO | DO >>> 32 - MO),
        HO = (DO, MO, TO, HO, IO) => {
          OO(121), ME(DO[MO] += DO[TO], DO[IO] = SO(DO[IO] ^ DO[MO], nz[26]), DO[HO] += DO[IO], DO[TO] = SO(DO[TO] ^ DO[HO], nz[10]), DO[MO] += DO[TO], DO[IO] = SO(DO[IO] ^ DO[MO], nz[2]), DO[HO] += DO[IO], DO[TO] = SO(DO[TO] ^ DO[HO], nz[9]))
        };
      vz = (OO, MO, SO, IO) => {
        function uO(OO) {
          return typeof bz[OO] === nz[5] ? bz[OO] = function(OO) {
            var DO, MO, TO, SO, HO, IO, uO;
            for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
              var kO = 'D$skCjnTRgeIt}NSdPYm{W"~@JcE_uvZrQ#1h/`2L49]A>.30,F7Xi:%xO;l!&z6B*?o[G)=+KyH<af5p|^MUVqb(8w'.indexOf(DO[uO]);
              if (kO !== -nz[1])
                if (IO < nz[0]) IO = kO;
                else {
                  ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                  do {
                    ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                  } while (HO > nz[9]);
                  IO = -nz[1]
                }
            }
            return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
          }(Gz[OO]) : bz[OO]
        }
        const kO = new DataView(MO[uO(nz[32])], MO[uO(125) + uO(126)], Vz),
          aO = new Uint32Array(DO);
        ME(aO[uO(nz[27])](TO), aO[uO(nz[27])](OO, nz[28]), aO[nz[15]] = kO[uO(nz[29]) + uO(nz[30])](nz[0], nz[20]), aO[nz[16]] = kO[uO(nz[29]) + uO(nz[30])](nz[28], nz[20]), aO[nz[31]] = kO[uO(nz[29]) + uO(nz[30])](nz[2], nz[20]));
        const QO = new Uint32Array(DO),
          LO = new Uint8Array(QO[uO(nz[32])]);
        for (let gO = nz[0], zO = SO; gO < IO[uO(130)]; gO += DO * nz[28], zO++) {
          function EO(OO) {
            var DO, MO, TO, SO, HO, IO, uO;
            for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
              var kO = 'LCXVSOGh*lD53Nxncr)jk^F/ZW%iBp!9<.Eq7HPwgt;K?~#m2Yo,@{[1a_Tsz4IJAdfvR+UMeb:(=]y"8`>}$60&uQ|'.indexOf(DO[uO]);
              if (kO !== -nz[1])
                if (IO < nz[0]) IO = kO;
                else {
                  ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                  do {
                    ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                  } while (HO > nz[9]);
                  IO = -nz[1]
                }
            }
            return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
          }

          function PO(OO) {
            return typeof bz[OO] === nz[5] ? bz[OO] = EO(Gz[OO]) : bz[OO]
          }

          function xO() {
            var OO, DO, MO;
            ME(OO = function(TO, SO, HO, IO) {
              var uO;
              for (uO = IO; uO < HO; uO++) {
                var kO;
                if (SO.length !== uO) return;
                for (kO = nz[0]; kO < HO; kO++) MO(SO, [uO, kO]) && (ME(SO.push([uO, kO]), OO(TO, SO, HO, uO + nz[1])), SO.length === HO && TO.push(DO(SO)), SO.pop())
              }
            }, DO = function(OO) {
              var DO, MO, TO = [];
              for (DO = OO.length, MO = nz[0]; MO < DO; MO++) {
                var SO;
                for (TO[MO] = "", SO = nz[0]; SO < DO; SO++) TO[MO] += OO[MO][nz[1]] === SO ? "Q" : "."
              }
              return TO
            }, MO = function(OO, DO) {
              var MO, TO = OO.length;
              for (MO = nz[0]; MO < TO; MO++) {
                if (OO[MO][nz[0]] === DO[nz[0]] || OO[MO][nz[1]] === DO[nz[1]]) return nz[19];
                if (Math.abs((OO[MO][nz[0]] - DO[nz[0]]) / (OO[MO][nz[1]] - DO[nz[1]])) === nz[1]) return nz[19]
              }
              return nz[20]
            }, console.log((function(DO) {
              var MO = [];
              return (DO === nz[1] || DO >= nz[28]) && OO(MO, [], DO, nz[0]), MO
            })))
          }
          uO(131) in DE && xO(), ME(aO[nz[10]] = zO, QO[PO(132)](aO));
          for (let pO = nz[0]; pO < nz[22]; pO++) {
            function wO(OO) {
              var DO, MO, TO, SO, HO, IO, uO;
              for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
                var kO = 'u"z,/_KG:k;X+~@Er^)$[QndlI|Y&{NJHj5b=}(4cgSFR7t6W3>`82?Dxp.yqfMmUZ*hoT#vV!iL0C9BaeA%w]P1O<s'.indexOf(DO[uO]);
                if (kO !== -nz[1])
                  if (IO < nz[0]) IO = kO;
                  else {
                    ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                    do {
                      ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                    } while (HO > nz[9]);
                    IO = -nz[1]
                  }
              }
              return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
            }

            function CO(OO) {
              return typeof bz[OO] === nz[5] ? bz[OO] = wO(Gz[OO]) : bz[OO]
            }

            function ZO() {
              ! function(OO) {
                var DO, MO, TO, SO;

                function HO(OO) {
                  var DO, MO, TO, SO, HO = [];
                  for (ME(DO = nz[0], MO = OO.length, TO = void 0, SO = void 0); DO < MO;) ME(TO = OO.charCodeAt(DO++), TO >= nz[35] && TO <= 56319 && DO < MO ? (64512 & (SO = OO.charCodeAt(DO++))) == nz[36] ? HO.push(((TO & nz[33]) << nz[22]) + (SO & nz[33]) + nz[34]) : (HO.push(TO), DO--) : HO.push(TO));
                  return HO
                }

                function IO(OO) {
                  var MO, TO, SO, HO = OO.length;
                  for (ME(MO = -nz[1], TO = void 0, SO = ""); ++MO < HO;)(TO = OO[MO]) > 65535 && ME(TO -= nz[34], SO += DO(TO >>> nz[22] & nz[33] | nz[35]), TO = nz[36] | TO & nz[33]), SO += DO(TO);
                  return SO
                }

                function uO(OO) {
                  if (OO >= nz[35] && OO <= 57343) {
                    function DO(OO) {
                      var DO, MO, TO, SO, HO, IO, uO;
                      for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
                        var kO = '`HXdAVWqTPKI10a$%Z!8]^)CBbj3*ru=cL:<ni{(f|R2U_@g[m?E56/~"&+O,DF.tNeGhS}#vwz9J>YQloxMs;yk7p4'.indexOf(DO[uO]);
                        if (kO !== -nz[1])
                          if (IO < nz[0]) IO = kO;
                          else {
                            ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                            do {
                              ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                            } while (HO > nz[9]);
                            IO = -nz[1]
                          }
                      }
                      return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
                    }

                    function MO(OO) {
                      return typeof bz[OO] === nz[5] ? bz[OO] = DO(Gz[OO]) : bz[OO]
                    }
                    throw Error(CO(134) + MO(135) + MO(136) + OO.toString(nz[26]).toUpperCase() + (MO(137) + MO(138) + MO(139) + "e"))
                  }
                }

                function kO(OO, MO) {
                  return DO(OO >> MO & nz[6] | nz[29])
                }

                function aO(OO) {
                  var MO;
                  return (4294967168 & OO) == nz[0] ? DO(OO) : (MO = "", (4294965248 & OO) == nz[0] ? MO = DO(OO >> nz[7] & nz[37] | nz[39]) : (4294901760 & OO) == nz[0] ? ME(uO(OO), MO = DO(OO >> nz[10] & nz[31] | nz[41]), MO += kO(OO, nz[7])) : (4292870144 & OO) == nz[0] && ME(MO = DO(OO >> nz[38] & nz[9] | nz[42]), MO += kO(OO, nz[10]), MO += kO(OO, nz[7])), MO += DO(OO & nz[6] | nz[29]))
                }

                function QO() {
                  var OO;
                  if (SO >= TO) throw Error(CO(nz[40]));
                  if (ME(OO = MO[SO] & nz[3], SO++), (OO & nz[39]) == nz[29]) return OO & nz[6];
                  throw Error(CO(141))
                }

                function LO() {
                  var OO, DO, HO, IO, kO;
                  if (ME(DO = void 0, HO = void 0, IO = void 0, kO = void 0), SO > TO) throw Error(CO(nz[40]));
                  if (SO == TO) return nz[19];
                  if (ME(OO = MO[SO] & nz[3], SO++), (OO & nz[29]) == nz[0]) return OO;
                  if ((OO & nz[41]) == nz[39]) {
                    if (ME(DO = QO(), kO = (OO & nz[37]) << nz[7] | DO), kO >= nz[29]) return kO;
                    {
                      function aO(OO) {
                        var DO, MO, TO, SO, HO, IO, uO;
                        for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
                          var kO = 'w8v+^*z129=":$6yeX)t{JABKsin%@|q<V?lxufCa~#4oN0U[3GR/cpbg]`mhS.j}>ODQYk7&!ZPW;H_dTr,EMI(5FL'.indexOf(DO[uO]);
                          if (kO !== -nz[1])
                            if (IO < nz[0]) IO = kO;
                            else {
                              ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                              do {
                                ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                              } while (HO > nz[9]);
                              IO = -nz[1]
                            }
                        }
                        return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
                      }

                      function LO(OO) {
                        return typeof bz[OO] === nz[5] ? bz[OO] = aO(Gz[OO]) : bz[OO]
                      }
                      throw Error(LO(142))
                    }
                  }
                  if ((OO & nz[42]) == nz[41]) {
                    if (ME(DO = QO(), HO = QO(), kO = (OO & nz[31]) << nz[10] | DO << nz[7] | HO), kO >= 2048) return uO(kO), kO;
                    {
                      function gO(OO) {
                        var DO, MO, TO, SO, HO, IO, uO;
                        for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
                          var kO = 'TnXDG_hC5F@+rKd$sb.V1*SW&LN{fJH)E:p7u8cYiq39Uy<g^>",v?kxI!#j%=wlBAQ|02[MtOa4PRemZz}6](`/~;o'.indexOf(DO[uO]);
                          if (kO !== -nz[1])
                            if (IO < nz[0]) IO = kO;
                            else {
                              ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                              do {
                                ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                              } while (HO > nz[9]);
                              IO = -nz[1]
                            }
                        }
                        return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
                      }

                      function zO(OO) {
                        return typeof bz[OO] === nz[5] ? bz[OO] = gO(Gz[OO]) : bz[OO]
                      }
                      throw Error(zO(143))
                    }
                  }
                  if ((248 & OO) == nz[42] && (ME(DO = QO(), HO = QO(), IO = QO(), kO = (OO & nz[9]) << nz[38] | DO << nz[10] | HO << nz[7] | IO), kO >= nz[34] && kO <= 1114111)) return kO;
                  throw Error(CO(144))
                }
                DO = String.fromCharCode, ME(MO = void 0, TO = void 0, SO = void 0), ME(OO.version = function(OO) {
                  return typeof bz[OO] === nz[5] ? bz[OO] = function(OO) {
                    var DO, MO, TO, SO, HO, IO, uO;
                    for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
                      var kO = 'Ghp3A;uW^"@$jQ([k/vwI`6x:YHVDT*)O1LZ{Rey}2=c%Js7lXS5,M~n]U#fF.B?4>q&+mz|8EK!CgPridNoabt<09_'.indexOf(DO[uO]);
                      if (kO !== -nz[1])
                        if (IO < nz[0]) IO = kO;
                        else {
                          ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                          do {
                            ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                          } while (HO > nz[9]);
                          IO = -nz[1]
                        }
                    }
                    return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
                  }(Gz[OO]) : bz[OO]
                }(145), OO.encode = function(OO) {
                  var DO, MO, TO, SO, IO = HO(OO);
                  for (ME(DO = IO.length, MO = -nz[1], TO = void 0, SO = ""); ++MO < DO;) ME(TO = IO[MO], SO += aO(TO));
                  return SO
                }, OO.decode = function(OO) {
                  var DO, uO;
                  for (ME(MO = HO(OO), TO = MO.length, SO = nz[0], DO = [], uO = void 0);
                    (uO = LO()) !== nz[19];) DO.push(uO);
                  return IO(DO)
                })
              }(typeof exports === CO(146) + function(OO) {
                return typeof bz[OO] === nz[5] ? bz[OO] = function(OO) {
                  var DO, MO, TO, SO, HO, IO, uO;
                  for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
                    var kO = 'aHcJGiAu,/e)oQ@Y5(0XB*r%vV|m=&zL"f9?l^b;nhwg[CkUD+7d$t!{ZMT:I_p6#EN8~3x2<W>`SKFRPO}jq1.4ys]'.indexOf(DO[uO]);
                    if (kO !== -nz[1])
                      if (IO < nz[0]) IO = kO;
                      else {
                        ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                        do {
                          ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                        } while (HO > nz[9]);
                        IO = -nz[1]
                      }
                  }
                  return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
                }(Gz[OO]) : bz[OO]
              }(147) ? this.utf8 = {} : exports)
            }
            CO(133) in DE && ZO(), ME(HO(QO, nz[0], nz[28], nz[2], nz[10]), HO(QO, nz[1], nz[44], nz[46], nz[15]), HO(QO, nz[43], nz[7], nz[22], nz[16]), HO(QO, nz[17], nz[9], nz[45], nz[31]), HO(QO, nz[0], nz[44], nz[22], nz[31]), HO(QO, nz[1], nz[7], nz[45], nz[10]), HO(QO, nz[43], nz[9], nz[2], nz[15]), HO(QO, nz[17], nz[28], nz[46], nz[16]))
          }
          for (let KO = nz[0]; KO < DO; KO++) {
            function UO(OO) {
              var DO, MO, TO, SO, HO, IO, uO;
              for (ME(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = nz[0], HO = nz[0], IO = -nz[1]), uO = nz[0]; uO < MO; uO++) {
                var kO = ')AOxvJ^QN[&h6B}n<CHkD*o4UsEi:>jPau0zmFG{71=fRe52]I+Kt|SgL/b"$!cY.TZ#~r3`?WpwlX8@(MVd%9_yq,;'.indexOf(DO[uO]);
                if (kO !== -nz[1])
                  if (IO < nz[0]) IO = kO;
                  else {
                    ME(IO += kO * nz[12], SO |= IO << HO, HO += (IO & nz[13]) > nz[14] ? nz[15] : nz[16]);
                    do {
                      ME(TO.push(SO & nz[3]), SO >>= nz[2], HO -= nz[2])
                    } while (HO > nz[9]);
                    IO = -nz[1]
                  }
              }
              return IO > -nz[1] && TO.push((SO | IO << HO) & nz[3]), OE(TO)
            }

            function sO(OO) {
              return typeof bz[OO] === nz[5] ? bz[OO] = UO(Gz[OO]) : bz[OO]
            }
            sO(148), QO[KO] += aO[KO]
          }
          const XO = Math[PO(151)](DO * nz[28], IO[PO(152)] - gO);
          for (let AO = nz[0]; AO < XO; AO++) {
            function RO() {
              console.log((function(OO) {
                var DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO = OO.length;
                if (LO < nz[43]) return nz[0];
                if (ME(DO = Math.max(...OO), MO = Math.min(...OO)), DO === MO) return nz[0];
                for (ME(TO = Array(LO - nz[1]).fill(Number.MAX_SAFE_INTEGER), SO = Array(LO - nz[1]).fill(Number.MIN_SAFE_INTEGER), HO = Math.ceil((DO - MO) / (LO - nz[1])), IO = nz[0]), uO = nz[0]; uO < LO; uO++) OO[uO] !== MO && OO[uO] !== DO && ME(IO = Math.floor((OO[uO] - MO) / HO), TO[IO] = Math.min(TO[IO], OO[uO]), SO[IO] = Math.max(SO[IO], OO[uO]));
                for (ME(kO = Number.MIN_SAFE_INTEGER, aO = MO), QO = nz[0]; QO < LO - nz[1]; QO++) TO[QO] === Number.MAX_SAFE_INTEGER && SO[QO] === Number.MIN_SAFE_INTEGER || ME(kO = Math.max(kO, TO[QO] - aO), aO = SO[QO]);
                return kO = Math.max(kO, DO - aO)
              }))
            }
            PO(153) + nz[51] in DE && RO(), IO[gO + AO] ^= LO[AO]
          }
        }
      }
    })();
    const HE = [1, 214, 0, 65, 20, 113, "g", "e", 191, "d", 8, 255, "length", "undefined", 145, 63, 6, "fromCodePoint", 7, 12, "push", 137, "c", 3, 2, void 0, "b", 166, "h", 101, 9, "j", 106, 142, 221, 91, 39, 64, 8191, 88, 13, 14, 84, 189, 104, 177, "f", 4, "a", 46, 182, "i", 167, 17, 197, 127, 128, 223, 5, 82, 45, 208, 139, 173, 203, 213, 141, !0, 47, 55, 187];

    function IE(...OO) {
      return OO[HE[12]] = HE[0], typeof TE[OO[HE[2]]] === HE[13] ? TE[OO[HE[2]]] = function(...OO) {
        for (aE(OO[HE[12]] = HE[0], OO[HE[0]] = 'u08x{w9,31DFb%yZT@/pK(=~?$lqEMJL<+d5.Y!GWQmX*)2trOCvj;RsiH#7Ne_}zg>ac`oB"VAIhk|4^fS[&PUn]6:', OO[HE[1]] = "" + (OO[HE[2]] || ""), OO[-HE[4]] = OO[HE[1]].length, OO[HE[9]] = [], OO[HE[7]] = HE[2], OO[-HE[8]] = HE[2], OO[HE[6]] = -HE[0]), OO[HE[3]] = HE[2]; OO[HE[3]] < OO[-HE[4]]; OO[HE[3]]++)
          if (OO[-HE[5]] = OO[HE[0]].indexOf(OO[HE[1]][OO[HE[3]]]), OO[-HE[5]] !== -HE[0])
            if (OO[HE[6]] < HE[2]) OO[HE[6]] = OO[-HE[5]];
            else {
              aE(OO[HE[6]] += OO[-HE[5]] * HE[35], OO[HE[7]] |= OO[HE[6]] << OO[-HE[8]], OO[-HE[8]] += (OO[HE[6]] & HE[38]) > HE[39] ? HE[40] : HE[41]);
              do {
                aE(OO[HE[9]].push(OO[HE[7]] & HE[11]), OO[HE[7]] >>= HE[10], OO[-HE[8]] -= HE[10])
              } while (OO[-HE[8]] > HE[18]);
              OO[HE[6]] = -HE[0]
            } return OO[HE[6]] > -HE[0] && OO[HE[9]].push((OO[HE[7]] | OO[HE[6]] << OO[-HE[8]]) & HE[11]), uE(OO[HE[9]])
      }(SE[OO[HE[2]]]) : TE[OO[HE[2]]]
    }

    function uE(...OO) {
      return OO[HE[12]] = HE[0], typeof HP !== HE[13] && HP ? (new HP).decode(new IP(OO[HE[2]])) : typeof uP !== HE[13] && uP ? uP.from(OO[HE[2]]).toString("utf-8") : QP(OO[HE[2]])
    }

    function kE() {}

    function aE() {
      aE = function() {}
    }
    aE(TE = {}, SE = [':E"R:P##uN3cz?uM}7!h4Hj87KE', "@Wos824,>}rh77>?hcED", "pNPl4)O%OZe^HNx@P)LEWR`v0}fFF8", "u}(L`N|9{", "4y]RMea0zH@Y<qbp", 'Rb&M@_NJFyLK5yVlp9vk6P%0Mys}?[]5Vg`B%.D?X3ygf"tGNc.kq', "jB~|P`:?.%>EJwEMqc1vBsAj+1d?Wx_?or8", "yO#vDUg~7KW@N[8?,22hxA5%BKPZzZ_@Bu", "CBRVro$5FK89<tlQjgT9TC|?CbY4yl:5!cc,N4/23#so9fD", 'JX;sB_Qphiak>$}@}_|O%HSb2}Pw"Z<.n@N;([}HaN6zROCd[7@qy', 'ogZJ%r|?HKu+xS=EN_qAwr"bPRH^E[:mFH><mi<.xz)`kNl.i_0', "nV4V8;F$3%{4:`qMi@oEtc%;[byqi[3LNL_{#vl3bgFJ7yB/;b*D9`%pr/", '?~osOO|A!z01[y!LAg]1w;$5g}y"wT8/aEVvx";~THwT{G>?blKMp[X0', '*~:3".dJN@6fFl@GYB[CPhq,vRK`6$c@#rBjC2G`@}vEdYc?P$%,AH+Q%7s', "ac5M]CAd_ZL@(N0XD2<IUCZ;*yPkZlx@9b_EekSb]@", "+Na3krf%u1vhIlUQ2lDIZ_$t=zj59f2ly2Lhy`;%)y+_W[z/$<fRY^o#K1Ws0", "ZRjk74x;dZK`<x", '>m(AjGW.D@kiDwu/|E*D&|^d~zr_kN*pa_ivhhVv"#w4kfg?', "3ARs$j<.(%n<9Y}YNYxw=j+M}/k^t[]T$1B{aArJ&Hg7&5TGy2]v/.k0", '<Y+IQOIQ:7I}wNM~vgtRj}F%"@', "L9cDHoxp!p", "9}nh;ixQcHw#Dwtl5Z)Al", 'lAQ9JPZp<}*`ZZ`Lj9m"%hD2u1q#qCL~{5REpf,Q*i?s[yTKT<x', "Px[wQ}8J#_h^tSMMoK/v+j108Hak0", "=M@JXO22V@h^F[4G", "@R>v|!#2_7;E8$9/Hx}hyA|A5Ha7T[s5j9uJL5ic51d", 'ac{,nC}}v1"0R$UWzR:3(B>J"@E`2$>~[K`,XIh2[N4O~S+?fu', "x>oBRG4`WKKL1.X!WMQq57ttey", "Z/31`.$f`pO_T7UQsvS3ZH^d{%JDmYgLrHWJ<BrJ`R4N_Oid~1~+l", ',5)A+W+t:FlDyf</Ecp"u2y3KRUkdY8/%}*LedG%%/39/wl~30', "IYs{9.=^CbC5uZw?kL{MiN(%3D6=5#5J^9kLj}N#%_DxZ83Lq~x", "gE$I.^44U#qv(NkpCBjkr&AW_ZMgg.o$Yr8", "4gS<yAMp^1/vX!B/$2:3", "e7Gj?Wi8;Rd4?TlEF0", "RK@|`dBQd1:A?x@dw~2L|h{#B%yJExcY~2d<f`[Q[N(@towX@lY,eve0", 'OBQ<>r3zjRv(;TY$N@0J7"!/r;FK4l:EL2cD', "EZ?9Ar.JF7z0rqpQuWQvMBgHk7pIxB%", "WBMjKha5t>,IuG}MYB>3", 'Xg]R<RG%>RZ"EBSEcma<~|@,K1oVExnM|FnO;;<JSH7', "QgnOvOXt)_6owelQD2!1CIdj+N1vEqqEnx$Jg.y2Z(AiwNOq,<4EmR)0", "fYM,c4Q,e/O", 'k9tOMW./m_O7`N}M5lDI^B[0tNv>Or?mnG/<XOeQeF"<0":Qiu', "Srhlmcu", '"F9LOiVMX3AOyw', 'H)cAS+QPlK/"yY:.(KhAa;a~.R5"(TNmOB_1)iT?>N40M"(5MXnVYVgM|3', "eywLVrh9uZ+4oy[EJc1<;}`0kipsgrsM!KcCi}@,;Rx%?[Zl//PL`.k0", "4gCq(Po?3%}o`?(Eo@klK_R8w", 'sB[3%.i2gH&A[l_?(<?|wN;PF@G4rNDKVc@"[[z?rHsoL[y', "g~Rs$W%`=z@%XyHme_0", "MAWJ@_u/x1Ks2%LJ30", "XH/q%.u", 'HR.k$[b32/Fe[o"LkF[w|.dU;p:kLxYJvLt{PC6~fZ@r>YD$NR~Vl', 'FX2,jS%;J7.`/w0~"r!V|!7IX7hMm%aY@NTJ8;u', "[$u9{;O07_$xv#~d)KyL0f$Iwp8|Nx@Gkd9Lg;$`[1|{zx", "+cwjS.w%5Hj5[yJJfg.ADCzbqge0YTOdZ2G1`dum+ZJs`{", "{}NL/[mJw", ".c?I57%$4N5`&rm!I7cwTj`~U#DgLSZl]rY{/|b//Nl`W{", "/ZpM}G}0tbj/c[MM8<$Rj&iW/1vE,lU=iy3JG5%%vp", '1{<9c"cJFK', 'EZwASH64771"&x#~8(uRjkJ.!%0IJ!qm|K,h#"Uj:@tLme{Jsu', "M~W1,;..pHB=6?<J!HpAS`0fL}lK:O_.]gtEb", "gEL1XRG,fNeyJOb!b/eD3C,;ly_VcZZ", 'scd"[_To#y~S/f$~,R6vm5a}{zK"4Z6TgLqky`8mnKs}"[.LIcP,6hW8', "u1cDZ.w`Z}B<e{vQL~{k:VCWNFOhHY&dj9dqa_>^8RsE0", '2buJ:[mJ_3$"c7{LSYS<fHl8&%[}Pr3/i)g<pC5M*;T@0', 'b}h,h_8?THi7`.xLe_0vg"K#$KS/wN"LrgUBS_)%+HH<0', "%b/<&[T3{", "JHs9n`X}h_PC^5gY&d}j+^P0n#Zc[t<mT9[M{NW8dp(99wPEDH}h@", '"c~j~jm^7gii3ZnT<R~+q[2z?#19]7pq:m={;#kP9', "|YiOp7m8uZyIVNAl", 'fd[<RdF;)y0"O$CGuHlv=jWzSb[/O{I$wc&w', ".rsEEB.J/N@Iz[,!~vnV&j(,pzno$Tgm&xo,Cc=..1E4?t3", '")`C=!M,"g.4/w', "@YX<o`[0", "<AGO74u", "GXIM&j3J1K:;b[o!jKjM7;u", '[y~Ei"A2S}ucRohp0<8', "5dbMZ.=2fH|oW7,!`EwC&)x%QK){0", "?WKAHkkH2F{1uxw!yBcMZA^d}N&o{q,YVF]Vs&LtN@a}h[7QkKeD", "#_4R8d=#t/", 'Lx$qzNy.u/co<qRWZXlqLj`}#KBkCY"pr9]O14Jbv1Yhu', '&o/k94O5j1N,LC&Esv<qji;0`Rqr"[i5_7mMpHQ,eF', "iK(APHj/e3&/7o6Q#_UhsGt,^b}Vh{m$@vN;T!D#L>Y`?t.L/H;hl", "Aywsk`Mp8pQyqyIlZO=stvk0", "Ig73;kum0No=<xOlDBL1", "HW&lW^(pb@EvON8?&mCvtOMQ1yb4].75%HPC!t^?ly|07oHEb<N;BN&b}N7,0", "&o+vO&AWZbddn8DG5H<JgfD.J}AF~8Td=MnjV`Dzzb)", '"FRsqPqQn#.`.x', "=B>wzGFQu}jE[y8LUgOR:+W.pHTK>${X", 'pZ={0"oce7pS_OqM>V&M/Ct%8bX`aqCEoLx', "%BJL[C|#(pK`qCL@;BRj:7<U</A0sSP59R0", 'I@Zjd7T21s/I=yTG6F;sCOhbNy%"|8REb}!jkfu', "yHgv7v..FgQs4lV$~N*Ab`]b7iiVeO<J^E}VnjYHjpe}+TNMZZ!s$hK#h@", 'qBbs?j4P4;w%g?+~,{g9H"^WB#zony>Jou', '"yHv;G8mkieOplRQi7[C[`o2D7J"Dw,/q~s14BwQabk;*[rGHc0', "lBJh,4L}7@@dLyRd3c`A4[zb9", '*@ysev%tqKTd=w]=[L3J*}"2*_lK`.kpfL}hw`zcq@', "Q_.kzGh#Z>nA&5TlQBwLtI~Qt/V2m%|qZBa<>dC#s%DYlw", "GB={&7r#NyAAPN6~MW~h|AtQe3g0Bl^Wgu", 'gEl"jv4%t}b~48}.dNP,', "^vJ1vo0p|F!", "2lWJ%[4%3g~L5yuJ*B|j;kD/7iG", "i7@I}A641sL`n5;WqZv3~t@pU%N^G#GpNy2{of>99", "+1;,Wtz9:7E`^{b!d9}ECi_JSNZ~F8EJ(l|L7o.bvH)L&7y", 'UrBj:H./X@`/("$~[u', '9~jM;}ZQ23Z"GBEJ%WRsb', 'u2bL]t"?LNBNt#Ip*_eA,fT?aH77VrGpx(lv,d<.*_,tfrN.L0', 'tH~ESH^9h34O5yidXYPCH}:dT}~L"xrGK1v;6[O0', "K2*k3U~;);#kk`P5(A,1s2_8n#62&[6Ej1U,", "(ZmvNvsQ|3fO}#xY)lDq(`44%(:f1Tx?Hu", "8]9hc4,0", 'Xg"O[7X0', "+VOI_GWZ", "V)(=mOUZ", "4is=,;@b", "537^,8:Z", ",U(=q_wZ", "?CW53`>Z", "`Yv~5^b", "/)@x>NHi|3sRg.3f7Y|j", "@X]%T*hsO3%{csb]o^Zj", "TPLBYfyXwi}nDmzW7Y5|", "S0m|6nB&73rv$UjJY=%|", 'L1`y"<~F', "$Ua2DSjG", "Yuw&zhHH", "L(c76$J?I", '8#iPL#"uu', "Lq3CA#b!+", "41<C+GU", '6o#"xxD`V}t', "VM%!:m`Z", "GvPwNQUf", "ds_ikQmf", "Cv+[", 'vv.Y?Q"f', "Qhjz1", "5vKCtz.", "5v7rO)Bf", "cvt[", "?kWS8o.Z", "]jJ]IGbQ]U", "WIAmrRLH", "FN~f", "$jMfu", "RaOf", "~I/]Y7A", "jv)H>ltW", "!2Sp6dLH"]), aE(SP = function() {
      var OO, DO, MO, TO = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      aE(OO = void 0, DO = []);
      try {
        aE(OO = Object, DO[HE[20]]("".__proto__.constructor.name))
      } catch (IP) {}
      OO: for (MO = HE[2]; MO < TO[HE[12]]; MO++) try {
        var SO;
        for (OO = TO[MO](), SO = HE[2]; SO < DO[HE[12]]; SO++)
          if (typeof OO[DO[SO]] === HE[13]) continue OO;
        return OO
      } catch (IP) {}
      return OO || this
    }() || {}, HP = SP.TextDecoder, IP = SP.Uint8Array, uP = SP.aL, kP = SP.String || String, aP = SP.Array || Array, QP = function(...OO) {
      return aE(OO[HE[12]] = HE[2], OO[HE[21]] = new aP(HE[56]), OO[HE[22]] = kP[HE[17]] || kP.fromCharCode, OO[-HE[14]] = []),
        function(DO) {
          var MO, TO, SO, HO;
          for (aE(TO = void 0, SO = DO[HE[12]], OO[-HE[14]][HE[12]] = HE[2]), HO = HE[2]; HO < SO;) aE(TO = DO[HO++], TO <= HE[55] ? MO = TO : TO <= HE[57] ? MO = (31 & TO) << HE[16] | DO[HO++] & HE[15] : TO <= 239 ? MO = (15 & TO) << HE[19] | (DO[HO++] & HE[15]) << HE[16] | DO[HO++] & HE[15] : kP[HE[17]] ? MO = (TO & HE[18]) << 18 | (DO[HO++] & HE[15]) << HE[19] | (DO[HO++] & HE[15]) << HE[16] | DO[HO++] & HE[15] : (MO = HE[15], HO += HE[23]), OO[-HE[14]][HE[20]](OO[HE[21]][MO] || (OO[HE[21]][MO] = OO[HE[22]](MO))));
          return OO[-HE[14]].join("")
        }
    }()), IE(110) in kE && function(...OO) {
      OO[HE[12]] = HE[2]
    }(), (() => {
      function OO(...OO) {
        return OO[HE[12]] = HE[0], typeof TE[OO[HE[2]]] === HE[13] ? TE[OO[HE[2]]] = function(...OO) {
          for (aE(OO[HE[12]] = HE[0], OO[HE[0]] = 'bCZY|ja6[=K0!#)kzitJW4_?sM.l+9,%~7f*]N>Tw&<D}E:mPxLX{B35$A/FU"uy@dhvOn^;RrIqGS82(o`1pcgHVQe', OO[HE[33]] = "" + (OO[HE[2]] || ""), OO[HE[23]] = OO[HE[33]].length, OO[HE[9]] = [], OO[-HE[36]] = HE[2], OO[HE[37]] = HE[2], OO[HE[6]] = -HE[0]), OO[-HE[34]] = HE[2]; OO[-HE[34]] < OO[HE[23]]; OO[-HE[34]]++)
            if (OO[HE[30]] = OO[HE[0]].indexOf(OO[HE[33]][OO[-HE[34]]]), OO[HE[30]] !== -HE[0])
              if (OO[HE[6]] < HE[2]) OO[HE[6]] = OO[HE[30]];
              else {
                aE(OO[HE[6]] += OO[HE[30]] * HE[35], OO[-HE[36]] |= OO[HE[6]] << OO[HE[37]], OO[HE[37]] += (OO[HE[6]] & HE[38]) > HE[39] ? HE[40] : HE[41]);
                do {
                  aE(OO[HE[9]].push(OO[-HE[36]] & HE[11]), OO[-HE[36]] >>= HE[10], OO[HE[37]] -= HE[10])
                } while (OO[HE[37]] > HE[18]);
                OO[HE[6]] = -HE[0]
              } return OO[HE[6]] > -HE[0] && OO[HE[9]].push((OO[-HE[36]] | OO[HE[6]] << OO[HE[37]]) & HE[11]), uE(OO[HE[9]])
        }(SE[OO[HE[2]]]) : TE[OO[HE[2]]]
      } [][HE[12]] = HE[2], OO(112) + "7" in kE && function(...OO) {
        OO[HE[12]] = HE[2];
        const DO = require("big-integer");
        aE(OO[-HE[43]] = class {
          static randomPrime(...OO) {
            OO[HE[12]] = HE[0];
            const MO = DO.one.shiftLeft(OO[HE[2]] - HE[0]),
              TO = DO.one.shiftLeft(OO[HE[2]]).prev();
            for (; HE[67];) {
              let OO = DO.randBetween(MO, TO);
              if (OO.isProbablePrime(256)) return OO
            }
          }
          static generate(...OO) {
            OO[HE[12]] = HE[0];
            const MO = DO(65537);
            let TO, SO;
            OO[HE[0]] = HE[25];
            do {
              aE(TO = this.randomPrime(OO[HE[2]] / HE[24]), SO = this.randomPrime(OO[HE[2]] / HE[24]), OO[HE[0]] = DO.lcm(TO.prev(), SO.prev()))
            } while (DO.gcd(MO, OO[HE[0]]).notEquals(HE[0]) || TO.minus(SO).abs().shiftRight(OO[HE[2]] / HE[24] - 100).isZero());
            return {
              e: MO,
              n: TO.multiply(SO),
              d: MO.modInv(OO[HE[0]])
            }
          }
          static encrypt(...OO) {
            return OO[HE[12]] = HE[23], DO(OO[HE[2]]).modPow(OO[HE[24]], OO[HE[0]])
          }
          static decrypt(...OO) {
            return OO[HE[12]] = HE[23], DO(OO[HE[2]]).modPow(OO[HE[0]], OO[HE[24]])
          }
          static encode(...OO) {
            OO[HE[12]] = HE[0];
            const MO = OO[HE[2]].split("").map((OO => OO.charCodeAt())).join("");
            return DO(MO)
          }
          static decode(...OO) {
            OO[HE[12]] = HE[0];
            const DO = OO[HE[2]].toString();
            OO[HE[42]] = "";
            for (let MO = HE[2]; MO < DO.length; MO += HE[24]) {
              let TO = Number(DO.substr(MO, HE[24]));
              TO <= 30 ? (OO[HE[42]] += String.fromCharCode(Number(DO.substr(MO, HE[23]))), MO++) : OO[HE[42]] += String.fromCharCode(TO)
            }
            return OO[HE[42]]
          }
        }, module.exports = OO[-HE[43]])
      }();
      const DO = HE[30],
        MO = OO(HE[5]) + OO(114) + OO(115) + OO(116) + OO(117) + OO(118),
        TO = {
          [HE[30]]: OO(119) + OO(120) + OO(121) + OO(122)
        },
        SO = (...OO) => {
          function DO(...OO) {
            return OO[HE[12]] = HE[0], typeof TE[OO[HE[2]]] === HE[13] ? TE[OO[HE[2]]] = function(...OO) {
              for (aE(OO[HE[12]] = HE[0], OO[HE[0]] = 'wFWryLIH9Z:)zDQ#@nv[5;pXA^{ufdi6N&h>38VlYMG(2=e7/KRtE`b<_!sPojm1}+a|S?B$]kg4"0c.TxC~,UO%qJ*', OO[HE[24]] = "" + (OO[HE[2]] || ""), OO[-HE[45]] = OO[HE[24]].length, OO[HE[47]] = [], OO[HE[7]] = HE[2], OO[HE[46]] = HE[2], OO[HE[6]] = -HE[0]), OO[-HE[44]] = HE[2]; OO[-HE[44]] < OO[-HE[45]]; OO[-HE[44]]++)
                if (OO[HE[30]] = OO[HE[0]].indexOf(OO[HE[24]][OO[-HE[44]]]), OO[HE[30]] !== -HE[0])
                  if (OO[HE[6]] < HE[2]) OO[HE[6]] = OO[HE[30]];
                  else {
                    aE(OO[HE[6]] += OO[HE[30]] * HE[35], OO[HE[7]] |= OO[HE[6]] << OO[HE[46]], OO[HE[46]] += (OO[HE[6]] & HE[38]) > HE[39] ? HE[40] : HE[41]);
                    do {
                      aE(OO[HE[47]].push(OO[HE[7]] & HE[11]), OO[HE[7]] >>= HE[10], OO[HE[46]] -= HE[10])
                    } while (OO[HE[46]] > HE[18]);
                    OO[HE[6]] = -HE[0]
                  } return OO[HE[6]] > -HE[0] && OO[HE[47]].push((OO[HE[7]] | OO[HE[6]] << OO[HE[46]]) & HE[11]), uE(OO[HE[47]])
            }(SE[OO[HE[2]]]) : TE[OO[HE[2]]]
          }
          OO[HE[12]] = HE[0], DO(123) in kE && function(...OO) {
            function DO(...OO) {
              for (aE(OO[HE[12]] = HE[0], OO[HE[48]] = 'vHGrplnt:u`.>La5VTjFZRJ?E@m7i3QD&!^c[|xUf)"M+WYsN2~#;(qz<6IC%ek]BOywA}hSP{*d89g40$/,_KoX=b1', OO[HE[24]] = "" + (OO[HE[2]] || ""), OO[HE[23]] = OO[HE[24]].length, OO[HE[47]] = [], OO[HE[50]] = HE[2], OO[HE[46]] = HE[2], OO[HE[49]] = -HE[0]), OO[HE[28]] = HE[2]; OO[HE[28]] < OO[HE[23]]; OO[HE[28]]++)
                if (OO[HE[30]] = OO[HE[48]].indexOf(OO[HE[24]][OO[HE[28]]]), OO[HE[30]] !== -HE[0])
                  if (OO[HE[49]] < HE[2]) OO[HE[49]] = OO[HE[30]];
                  else {
                    aE(OO[HE[49]] += OO[HE[30]] * HE[35], OO[HE[50]] |= OO[HE[49]] << OO[HE[46]], OO[HE[46]] += (OO[HE[49]] & HE[38]) > HE[39] ? HE[40] : HE[41]);
                    do {
                      aE(OO[HE[47]].push(OO[HE[50]] & HE[11]), OO[HE[50]] >>= HE[10], OO[HE[46]] -= HE[10])
                    } while (OO[HE[46]] > HE[18]);
                    OO[HE[49]] = -HE[0]
                  } return OO[HE[49]] > -HE[0] && OO[HE[47]].push((OO[HE[50]] | OO[HE[49]] << OO[HE[46]]) & HE[11]), uE(OO[HE[47]])
            }

            function MO(...OO) {
              return OO[HE[12]] = HE[0], typeof TE[OO[HE[2]]] === HE[13] ? TE[OO[HE[2]]] = DO(SE[OO[HE[2]]]) : TE[OO[HE[2]]]
            }
            OO[HE[12]] = HE[2];
            const TO = require("path"),
              {
                version: SO
              } = require("../../package"),
              {
                version: HO
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: IO
              } = require("@redacted/components/package"),
              {
                sdkVersion: uO
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), TO.resolve(__dirname, MO(124) + MO(125) + "js")
          }();
          const MO = TO[OO[HE[2]]];
          if (!MO) {
            function SO(...OO) {
              for (aE(OO[HE[12]] = HE[0], OO[HE[48]] = 'U4u_13.+/)Cgf!vn9S%FJ<XyIRhdOL|pxi>&8(MNTl,qQewmcztEs27r:;[?"{0bYD}HjoP#*VBA@`^$kW5Ga6~=KZ]', OO[HE[24]] = "" + (OO[HE[2]] || ""), OO[HE[22]] = OO[HE[24]].length, OO[HE[54]] = [], OO[-HE[53]] = HE[2], OO[HE[16]] = HE[2], OO[-HE[52]] = -HE[0]), OO[HE[10]] = HE[2]; OO[HE[10]] < OO[HE[22]]; OO[HE[10]]++)
                if (OO[HE[51]] = OO[HE[48]].indexOf(OO[HE[24]][OO[HE[10]]]), OO[HE[51]] !== -HE[0])
                  if (OO[-HE[52]] < HE[2]) OO[-HE[52]] = OO[HE[51]];
                  else {
                    aE(OO[-HE[52]] += OO[HE[51]] * HE[35], OO[-HE[53]] |= OO[-HE[52]] << OO[HE[16]], OO[HE[16]] += (OO[-HE[52]] & HE[38]) > HE[39] ? HE[40] : HE[41]);
                    do {
                      aE(OO[HE[54]].push(OO[-HE[53]] & HE[11]), OO[-HE[53]] >>= HE[10], OO[HE[16]] -= HE[10])
                    } while (OO[HE[16]] > HE[18]);
                    OO[-HE[52]] = -HE[0]
                  } return OO[-HE[52]] > -HE[0] && OO[HE[54]].push((OO[-HE[53]] | OO[-HE[52]] << OO[HE[16]]) & HE[11]), uE(OO[HE[54]])
            }

            function HO(...OO) {
              return OO[HE[12]] = HE[0], typeof TE[OO[HE[2]]] === HE[13] ? TE[OO[HE[2]]] = SO(SE[OO[HE[2]]]) : TE[OO[HE[2]]]
            }
            throw new Error(DO(126) + HO(HE[55]) + HO(HE[56]) + HO(129) + OO[HE[2]])
          }
          return [HE[2], HE[0], HE[24], HE[23], HE[47], HE[58], HE[16], HE[18]].map(((...OO) => (OO[HE[12]] = HE[0], parseInt(MO[DO(130)](OO[HE[2]] * HE[10], OO[HE[2]] * HE[10] + HE[10]), 16))))
        };
      aE(Fz = (...OO) => (OO[HE[12]] = HE[0], OO[HE[2]] >= DO), tz = (...OO) => {
        function DO(...OO) {
          return OO[HE[12]] = HE[0], typeof TE[OO[HE[2]]] === HE[13] ? TE[OO[HE[2]]] = function(...OO) {
            for (aE(OO[HE[12]] = HE[0], OO[-HE[57]] = '.Zf(J=jT*Y[Xp+uvAeG/7tP5S}BdL1c]CRm;b|U<Nkls>n%?M`"h!$iwF_DE@98Va,g^QH:ox~64zrO#3)2Ky0WI&{q', OO[HE[26]] = "" + (OO[HE[2]] || ""), OO[-HE[60]] = OO[HE[26]].length, OO[HE[61]] = [], OO[HE[58]] = HE[2], OO[HE[46]] = HE[2], OO[HE[28]] = -HE[0]), OO[-HE[59]] = HE[2]; OO[-HE[59]] < OO[-HE[60]]; OO[-HE[59]]++)
              if (OO[HE[31]] = OO[-HE[57]].indexOf(OO[HE[26]][OO[-HE[59]]]), OO[HE[31]] !== -HE[0])
                if (OO[HE[28]] < HE[2]) OO[HE[28]] = OO[HE[31]];
                else {
                  aE(OO[HE[28]] += OO[HE[31]] * HE[35], OO[HE[58]] |= OO[HE[28]] << OO[HE[46]], OO[HE[46]] += (OO[HE[28]] & HE[38]) > HE[39] ? HE[40] : HE[41]);
                  do {
                    aE(OO[HE[61]].push(OO[HE[58]] & HE[11]), OO[HE[58]] >>= HE[10], OO[HE[46]] -= HE[10])
                  } while (OO[HE[46]] > HE[18]);
                  OO[HE[28]] = -HE[0]
                } return OO[HE[28]] > -HE[0] && OO[HE[61]].push((OO[HE[58]] | OO[HE[28]] << OO[HE[46]]) & HE[11]), uE(OO[HE[61]])
          }(SE[OO[HE[2]]]) : TE[OO[HE[2]]]
        }
        OO[HE[12]] = HE[24], DO(131) in kE && function(...OO) {
          aE(OO[HE[12]] = HE[2], OO[HE[48]] = function(...OO) {
            for (aE(OO[HE[12]] = HE[0], OO[HE[0]] = OO[HE[2]].length, OO[HE[58]] = [], OO[HE[22]] = HE[2]), OO[HE[9]] = HE[2]; OO[HE[9]] < OO[HE[0]]; OO[HE[9]]++) OO[HE[58]].push(OO[HE[9]] !== HE[2] && OO[HE[2]][OO[HE[9]]] > OO[HE[2]][OO[HE[9]] - HE[0]] ? OO[HE[58]][OO[HE[9]] - HE[0]] + HE[0] : HE[0]);
            for (OO[HE[7]] = OO[HE[0]] - HE[0]; OO[HE[7]] >= HE[2]; OO[HE[7]]--) OO[HE[7]] !== OO[HE[0]] - HE[0] && OO[HE[2]][OO[HE[7]]] > OO[HE[2]][OO[HE[7]] + HE[0]] && (OO[HE[58]][OO[HE[7]]] = Math.max(OO[HE[58]][OO[HE[7]]], OO[HE[58]][OO[HE[7]] + HE[0]] + HE[0])), OO[HE[22]] += OO[HE[58]][OO[HE[7]]];
            return OO[HE[22]]
          }, console.log(OO[HE[48]]))
        }();
        const MO = crypto[DO(132) + DO(133) + DO(134)](new Uint8Array(Vz)),
          TO = mz[HE[7]][DO(135) + DO(136)](OO[HE[0]], {
            [DO(HE[21])]: HE[0]
          });
        vz(SO(OO[HE[2]]), MO, HE[0], TO);
        const HO = new Uint8Array(Vz + TO[DO(138)]);
        return aE(HO[DO(HE[62])](MO), HO[DO(HE[62])](TO, Vz)), HO
      }, oz = (...DO) => {
        function TO(...OO) {
          return OO[HE[12]] = HE[0], typeof TE[OO[HE[2]]] === HE[13] ? TE[OO[HE[2]]] = function(...OO) {
            for (aE(OO[HE[12]] = HE[0], OO[HE[48]] = 'A=HXNOFBQmfcbMJ2,W03eUxs#6uD$!/]p|5`C:o_Iy>zV~+rT?LaltqYg1{SjvEiP)K.R(7hk}%<dn89GZ^w[&;4"*@', OO[HE[26]] = "" + (OO[HE[2]] || ""), OO[HE[63]] = OO[HE[26]].length, OO[HE[47]] = [], OO[-HE[65]] = HE[2], OO[HE[16]] = HE[2], OO[-HE[64]] = -HE[0]), OO[HE[10]] = HE[2]; OO[HE[10]] < OO[HE[63]]; OO[HE[10]]++)
              if (OO[HE[51]] = OO[HE[48]].indexOf(OO[HE[26]][OO[HE[10]]]), OO[HE[51]] !== -HE[0])
                if (OO[-HE[64]] < HE[2]) OO[-HE[64]] = OO[HE[51]];
                else {
                  aE(OO[-HE[64]] += OO[HE[51]] * HE[35], OO[-HE[65]] |= OO[-HE[64]] << OO[HE[16]], OO[HE[16]] += (OO[-HE[64]] & HE[38]) > HE[39] ? HE[40] : HE[41]);
                  do {
                    aE(OO[HE[47]].push(OO[-HE[65]] & HE[11]), OO[-HE[65]] >>= HE[10], OO[HE[16]] -= HE[10])
                  } while (OO[HE[16]] > HE[18]);
                  OO[-HE[64]] = -HE[0]
                } return OO[-HE[64]] > -HE[0] && OO[HE[47]].push((OO[-HE[65]] | OO[-HE[64]] << OO[HE[16]]) & HE[11]), uE(OO[HE[47]])
          }(SE[OO[HE[2]]]) : TE[OO[HE[2]]]
        }
        if (DO[HE[12]] = HE[24], DO[HE[0]][OO(140)] < Vz) throw new Error(MO);
        const HO = new Uint8Array(DO[HE[0]][TO(HE[66])](Vz));
        vz(SO(DO[HE[2]]), DO[HE[0]][TO(HE[66])](HE[2], Vz), HE[0], HO);
        const IO = new(mz[HE[7]][TO(HE[33]) + HE[7]])({
          [TO(143)]: HE[67]
        });
        if (IO[TO(144)](HO), IO[TO(HE[14])] || !IO[TO(146)]) {
          function uO(...OO) {
            for (aE(OO[HE[12]] = HE[0], OO[HE[0]] = ':1Wyi.fA72/>V]$jTN(E~eZc9=nhtD;xYUBQXbR%&Ik8`KdMw"l*5Hvo3{+}0!m@?uLFSCP4zJ^O<,Gaq6_p)[r#gs|', OO[HE[26]] = "" + (OO[HE[2]] || ""), OO[-HE[68]] = OO[HE[26]].length, OO[HE[47]] = [], OO[HE[69]] = HE[2], OO[HE[16]] = HE[2], OO[HE[6]] = -HE[0]), OO[HE[10]] = HE[2]; OO[HE[10]] < OO[-HE[68]]; OO[HE[10]]++)
              if (OO[HE[51]] = OO[HE[0]].indexOf(OO[HE[26]][OO[HE[10]]]), OO[HE[51]] !== -HE[0])
                if (OO[HE[6]] < HE[2]) OO[HE[6]] = OO[HE[51]];
                else {
                  aE(OO[HE[6]] += OO[HE[51]] * HE[35], OO[HE[69]] |= OO[HE[6]] << OO[HE[16]], OO[HE[16]] += (OO[HE[6]] & HE[38]) > HE[39] ? HE[40] : HE[41]);
                  do {
                    aE(OO[HE[47]].push(OO[HE[69]] & HE[11]), OO[HE[69]] >>= HE[10], OO[HE[16]] -= HE[10])
                  } while (OO[HE[16]] > HE[18]);
                  OO[HE[6]] = -HE[0]
                } return OO[HE[6]] > -HE[0] && OO[HE[47]].push((OO[HE[69]] | OO[HE[6]] << OO[HE[16]]) & HE[11]), uE(OO[HE[47]])
          }

          function kO(...OO) {
            return OO[HE[12]] = HE[0], typeof TE[OO[HE[2]]] === HE[13] ? TE[OO[HE[2]]] = uO(SE[OO[HE[2]]]) : TE[OO[HE[2]]]
          }

          function aO(...OO) {
            OO[HE[12]] = HE[2]
          }
          throw kO(147) + "K" in kE && aO(), new Error(MO)
        }
        return IO[TO(148)]
      })
    })();
    var QE = MO(42387);
    let LE;
    var gE, zE;
    const EE = [2, 0, 1, 8, "c", "a", 9, 89, "e", 96, 168, 255, "length", "b", 170, 77, 227, 4, "undefined", void 0, "d", 63, 6, "fromCodePoint", 7, 12, "push", 95, 3, 92, 213, "i", "g", 91, 54, 70, 8191, 88, 13, 14, 237, 157, "h", 173, 5, 139, 244, 133, 119, 16, 247, 204, 512, 184, "f", 38, 99, 15, 154, 243, 46, 215, 148, 1023, 127, 189, 31, 128, 18, 167, 35, 32, 24, 19, 10, 64, 201, 65535, 79, 147, 190, 68, "aL", 115, 116, null, 211, 65, 111, 112, 113, 114, "version"];

    function PE(...OO) {
      return OO[EE[12]] = EE[2], typeof HP !== EE[18] && HP ? (new HP).decode(new IP(OO[EE[1]])) : typeof uP !== EE[18] && uP ? uP.from(OO[EE[1]]).toString("utf-8") : QP(OO[EE[1]])
    }

    function xE(...OO) {
      if (OO[EE[12]] = EE[28], OO[EE[1]] === function(...OO) {
          return OO[EE[12]] = EE[2], typeof gE[OO[EE[1]]] === EE[18] ? gE[OO[EE[1]]] = function(...OO) {
            for (pE(OO[EE[12]] = EE[2], OO[-EE[30]] = 'A!90JD]/xzf$kR?m^,+ws*2&Lithl:;{oy."8B@qZ}M_6|vjd[O<4u5pPVY~Gb(QXK1SHE=3>%7#reI`)NWCaTcgnFU', OO[EE[13]] = "" + (OO[EE[1]] || ""), OO[-EE[29]] = OO[EE[13]].length, OO[-EE[40]] = [], OO[-EE[34]] = EE[1], OO[EE[35]] = EE[1], OO[EE[32]] = -EE[2]), OO[EE[3]] = EE[1]; OO[EE[3]] < OO[-EE[29]]; OO[EE[3]]++)
              if (OO[EE[31]] = OO[-EE[30]].indexOf(OO[EE[13]][OO[EE[3]]]), OO[EE[31]] !== -EE[2])
                if (OO[EE[32]] < EE[1]) OO[EE[32]] = OO[EE[31]];
                else {
                  pE(OO[EE[32]] += OO[EE[31]] * EE[33], OO[-EE[34]] |= OO[EE[32]] << OO[EE[35]], OO[EE[35]] += (OO[EE[32]] & EE[36]) > EE[37] ? EE[38] : EE[39]);
                  do {
                    pE(OO[-EE[40]].push(OO[-EE[34]] & EE[11]), OO[-EE[34]] >>= EE[3], OO[EE[35]] -= EE[3])
                  } while (OO[EE[35]] > EE[24]);
                  OO[EE[32]] = -EE[2]
                } return OO[EE[32]] > -EE[2] && OO[-EE[40]].push((OO[-EE[34]] | OO[EE[32]] << OO[EE[35]]) & EE[11]), PE(OO[-EE[40]])
          }(zE[OO[EE[1]]]) : gE[OO[EE[1]]]
        }(76)) return OO[EE[2]] + OO[EE[0]]
    }

    function XE() {}

    function pE() {
      pE = function() {}
    }

    function wE(OO) {
      const DO = [];
      for (const MO of Object.keys(OO)) {
        const TO = OO[MO];
        for (const OO of Object.keys(TO)) DO.push({
          pO: MO,
          name: OO,
          ...TO[OO]
        })
      }
      return DO
    }
    pE(gE = {}, zE = ['HYZ?fW!ZWZ:">kX}%w,C%:)4*q', "@?}QMXE|HZ6h[K120C,cCpGU=1Jr[Nj){?ya;7B*hLjI5d1.uU7<7/s{I{", "esqYLh3zX45j}D(sW&|t", 'Zb"!AQ%D5b[:6*#`NkAda)u7cQ6r)WDiKm4?L"Y2v*_"xT]mUTNY)QmNV', "5pypi;$i@M]dsDp}+E", "S&<Q(1($hvm,gj64", "f?i_Lh~Mq4Z2E", "P.KY/Z(", "}Z]Cr)zD!bI,u+?ymX$>N9v.SbZI7[um>mAdwvlRoQzi)`2@mQkQ~RzD", 'Y&@%EXs{&MKIJD#yMhK86d*zgjYTtXx)|0$cqXq"t8)1cO12sQE', 'XT}t(p(4>Lv:Mkt}u&s<Y!#=?wPCMWW57oCREd/"TZs,;Az{}0CROH(', 'n0u?Aj6sqjc/MOL&o"s<Izz"V', "&X4]*aV{3{", "E<o8l29x`0jrk;8o", "WTtQv*WE", '|!m8gb/RjLP,FNl}y"b!8KqB>gC++jf2V<uC7<|5,v+ick1ymOi!dH}Zq4S[(', "abo=H1;%PxL[5cx^n0;Yq;oBT", "QOla;Q_$z*`KE", 'ooY!aH&%]h"1]O6@c.$yM', 'Z?P1JQK."4V?EX(izs[=m:#Nuko?.c', ",CA]d,/MEQhE0dJ;Pp[YY_o*%I|4E", "}Ac.TpN5?Z[adjOm<ZT", ">bsRF2?#m{Be7DZs1Tcp+1MB$N1:QNw51z8S9mqDKx&bE", "uT7yY2mZTt/h#w6n8p8drv<=Nbp.Y;h%G?fCo", "[CASZ?`2EMw]/KD4$0mY4Kq)]tUr#:()>ge8GR<{RZW4|AEi8ZDV", "!oM.w*(^746vvX12jb8.aK{NB8EUYW}nzU?vR/R$`@Vm0c", "wy}R4KENJo<j|DE)lZYy1*p4doa<37a}1OD", 'ay@?"[o*Rt&', "uza9`Z5=f@V?g9Iz(Q7!5284G0`,{A;YGbM=MKk{}NaccT", "??KRr3yBwLK:vd3y)U(`2#I5eBC7JDcJ;bmY[&yMqIN%WD%@", "n.D?E}@{&hFy.Xc;CwW9{jzD", ">mR.SHYh(MCmlW/&%0Ma)z9D", "DhsCZ[W.#*W.oW:`sCbY:;~M<kX!PVv&crvRqZVN&QtC*H1&_!T", "10[>J?=5]Mrg3kO{H[.pWWtNFj2iY;f.POM1y2[$c", "i];1#uvs~0ecI+!{vO^`xd6.Q*OhkAxsChc=", "a@8dKvR*DQfnXkF`(h`][w(", '2T3Ay7|,(M#M!d%ixy:!1[R"Rt', "ay4?Gu=h%r]d1`(%EQzS5:=hoQg?xT", ">j,<UvH=kra.lWb))A}c`Z])wgN10iv5mmD", 'zMK1%e=SGo5Xck]),[~vZ"(', "6Q>v8Z9zt@X<,DY^I.T", "dU?B#9.=T", "UQ&]lS#=egBTS;#25z_y}7|K,h8SE", ",L#=zQI7dNAiQn$+>0ktQ}+BT", "o?;=v3yD>0bhUkSn<M[R/utE", '+"Mp#ZUpNIH6nm3PmXYRIW(', 'r!y8[)<{TZ"YwT$zQFPyNpbpZ0Q[>`0s$@,>"[hNT', "eUs%8Z&DV", "fTYy1[K5_BN`<cC", ":mdtN9g=so$]Z+G+QzbYlQr*~0y", "?QOclmj.V", 'spQcC,tv#N5TbHd;/?R1()lMt11!>dy)L?XQh3FNTM%&Y/zY]txQ0H>"_4', "sz6VEd:pNj/6l+kA", 'g"NR!>"R(Z^R/nm{A&wvMK2Z04"bF+Hz9Z(C', 'NcE_;<Ai.4{&cOmiE<;c%#bi0k0I2DX`t"Kp>pARn0Wh4VqzcMUVo_aE', "khKc)_p&M0.Kg;j2_CT", "%Mg]aKiR]I{S#nJAiUxtYRTN|ovRRk%iKT=>CH5{]4", 'pj4]8$HZhk(Q"mTmpmSaDpp&kI@@(O0)i?4.{_/M_B$nHdozu.y8', '}Q0B=KBBxvJR|DmYNAi<r">R=', "D<Ct4b77hMeIck`)`t?.[,)RWZmI6/A^,(", "3CbYC)%phhhqx`w.=E", "MJ$=*a%%{Z^q&e#5MJ`d(,0Z:vWnQ<Oma@FpYR>RoZ:gcT", "1@H?mzE2*o}@PVt}!Y@`5L)MfbvIT9ui?Zja8H~bybby!iZ&L0?pA", 'Yw9.2:k{6Q34Mj{`%p4`{KC"2wrvxjmY[QR8;LB)lB)&dOEJ4QeYaW0E', "/qga;<tK?t~.LW[4]X9?nZ3Rtb8T`9esjXu?~Z7=^qx<Wqt{3FT", '!q.pZ"8*7k', "J&syYR;D", "uwW.XL+)hkL[[Kl{r&0C6HHE/heaYT@zZ0;tN", "(2<Qm!F{<4[ag9%.0U5]jd[%:k)KDV", "yOD?jvv=<44%J[qz@4iQE)}2qh=UlT8Y2&g.y2*ic", "{w,CPzVKFjMS2A8naF?p*[KN*0HECV", '+Q"1SW~MA0y>ow};@OR8)S~M(w4*9e=;Zj&aQ}^RwBb!"nmnzpby.', "amQc(38im*&dS;3y#}e1CHy4gou,j`^AhQfB/R;%B8W[)T]@/FT", '3?Y<9S6?"LBt^<Y.xU_Yj&PpT{@CT9>;wyG<8w#s_kR>gqys3y7tq', 'EI1<Sb8[8opE|D`yYw%yKwgn:v"I@XtY>@n_)#A)t*G{k;us$(', "Qzwp9[mN_L}R>Wj@NJ?B", "*HX]Rdx9", "IsK=l2<E", ":B/`7S)U@P", "DM=%w`E2n=", "O#`9l}eseg", "`lE*{@XXxD", "fa;#l@bK", "J}Enphp94!f^KYfaBk/BfcnR2", 'Nwj4AF"xWpoHFYz,23/*6C9w]', '"0^Q+Oe5S3d"#W$vNw/*VJF_K', "N6TQgtIK(C~)HjwQL0a*,q?_J%x$s95>:s!XirEbx%oos931mp9V5fZ![p97U", "BUjoy@t3]%GI.I*JUjR*&qk}e]}evYjD?s!X0fxu*yYFjYg1djk=9uDG5oqtS", '5s!X#lx30oU[1YCJxx/*ubR_&oHe{Y"vVx/*BIh_+.}evYS3hseV[HK}`AmzS', '#oq"cj2|', "h03i", ".Aw!e*m?O8p", "?l/XO&zt=U(", ">Du!CkVHF+D", "IfR<O>)WGuS", "RDY/=mM0nUx", ">X:u/>t^9%f", "RDcu.q+0qUD", "T@{ruU7G", "aB8`T4t&", "^5h^{F~&", 'gx:"k', "^5h^]Ir=", "Sp8Ny", "~E6]zTH7z^bSRW", "QQ*4Y>WrkS._hW", "YLunbLWU0O.X5l", "b?}<B<+/MU5{[]", "T^_)8HqMT1I{V[", "v>O5vf}`)n|", "G4*gSt:G", "gN&~&", "kM:F8l3J", "Tlu~q>OJ", 'bFv"9', "Tlu~B.iJ", "Ri)[K", '9eN"/M>:', "UX0*..?:", "^ML}$r3J", "~sj&", '^Mk^_L,"^)', '^e+"', "2Hbhx3MJ", "^ep["]), pE(SP = function(...OO) {
      pE(OO[EE[12]] = EE[1], OO[-EE[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], OO[EE[13]] = EE[19], OO[EE[14]] = []);
      try {
        pE(OO[EE[13]] = Object, OO[EE[14]][EE[26]]("".__proto__.constructor.name))
      } catch (zE) {}
      OO: for (OO[EE[15]] = EE[1]; OO[EE[15]] < OO[-EE[16]][EE[12]]; OO[EE[15]]++) try {
        for (OO[EE[13]] = OO[-EE[16]][OO[EE[15]]](), OO[EE[17]] = EE[1]; OO[EE[17]] < OO[EE[14]][EE[12]]; OO[EE[17]]++)
          if (typeof OO[EE[13]][OO[EE[14]][OO[EE[17]]]] === EE[18]) continue OO;
        return OO[EE[13]]
      } catch (zE) {}
      return OO[EE[13]] || this
    }() || {}, HP = SP.TextDecoder, IP = SP.Uint8Array, uP = SP[EE[82]], kP = SP.String || String, aP = SP.Array || Array, QP = function(...OO) {
      return pE(OO[EE[12]] = EE[1], OO[-EE[27]] = new aP(EE[67]), OO[EE[13]] = kP[EE[23]] || kP.fromCharCode, OO[EE[0]] = []),
        function(...DO) {
          for (pE(DO[EE[12]] = EE[2], DO[EE[2]] = EE[19], DO[EE[13]] = EE[19], DO[EE[4]] = DO[EE[1]][EE[12]], OO[EE[0]][EE[12]] = EE[1]), DO[EE[20]] = EE[1]; DO[EE[20]] < DO[EE[4]];) pE(DO[EE[13]] = DO[EE[1]][DO[EE[20]]++], DO[EE[13]] <= EE[64] ? DO[EE[2]] = DO[EE[13]] : DO[EE[13]] <= 223 ? DO[EE[2]] = (DO[EE[13]] & EE[66]) << EE[22] | DO[EE[1]][DO[EE[20]]++] & EE[21] : DO[EE[13]] <= 239 ? DO[EE[2]] = (DO[EE[13]] & EE[57]) << EE[25] | (DO[EE[1]][DO[EE[20]]++] & EE[21]) << EE[22] | DO[EE[1]][DO[EE[20]]++] & EE[21] : kP[EE[23]] ? DO[EE[2]] = (DO[EE[13]] & EE[24]) << EE[68] | (DO[EE[1]][DO[EE[20]]++] & EE[21]) << EE[25] | (DO[EE[1]][DO[EE[20]]++] & EE[21]) << EE[22] | DO[EE[1]][DO[EE[20]]++] & EE[21] : (DO[EE[2]] = EE[21], DO[EE[20]] += EE[28]), OO[EE[0]][EE[26]](OO[-EE[27]][DO[EE[2]]] || (OO[-EE[27]][DO[EE[2]]] = OO[EE[13]](DO[EE[2]]))));
          return OO[EE[0]].join("")
        }
    }()), (() => {
      function OO(...OO) {
        return OO[EE[12]] = EE[2], typeof gE[OO[EE[1]]] === EE[18] ? gE[OO[EE[1]]] = function(...OO) {
          for (pE(OO[EE[12]] = EE[2], OO[EE[46]] = '$|GpIArS7^QyWu<X:5M=?T)oYN".v!#~3cVFtiBmL/Kex,P6Uj[+nbgE]CR2wfJs{Z48@&k*a>HzqOd0_`1Dl;(9%}h', OO[EE[0]] = "" + (OO[EE[1]] || ""), OO[EE[4]] = OO[EE[0]].length, OO[EE[17]] = [], OO[EE[8]] = EE[1], OO[EE[22]] = EE[1], OO[EE[24]] = -EE[2]), OO[EE[42]] = EE[1]; OO[EE[42]] < OO[EE[4]]; OO[EE[42]]++)
            if (OO[EE[6]] = OO[EE[46]].indexOf(OO[EE[0]][OO[EE[42]]]), OO[EE[6]] !== -EE[2])
              if (OO[EE[24]] < EE[1]) OO[EE[24]] = OO[EE[6]];
              else {
                pE(OO[EE[24]] += OO[EE[6]] * EE[33], OO[EE[8]] |= OO[EE[24]] << OO[EE[22]], OO[EE[22]] += (OO[EE[24]] & EE[36]) > EE[37] ? EE[38] : EE[39]);
                do {
                  pE(OO[EE[17]].push(OO[EE[8]] & EE[11]), OO[EE[8]] >>= EE[3], OO[EE[22]] -= EE[3])
                } while (OO[EE[22]] > EE[24]);
                OO[EE[24]] = -EE[2]
              } return OO[EE[24]] > -EE[2] && OO[EE[17]].push((OO[EE[8]] | OO[EE[24]] << OO[EE[22]]) & EE[11]), PE(OO[EE[17]])
        }(zE[OO[EE[1]]]) : gE[OO[EE[1]]]
      }
      OO(EE[7]) + "G" in XE && function(...DO) {
        pE(DO[EE[12]] = EE[1], DO[-EE[73]] = function(...DO) {
          function MO(...OO) {
            return OO[EE[12]] = EE[2], kO(IO(LO(OO[EE[1]])))
          }

          function TO(...OO) {
            return OO[EE[12]] = EE[0], kO(uO(LO(OO[EE[1]]), LO(OO[EE[2]])))
          }

          function SO(...OO) {
            return OO[EE[12]] = EE[0], aO(uO(LO(OO[EE[1]]), LO(OO[EE[2]])))
          }

          function HO(...OO) {
            return OO[EE[12]] = EE[28], QO(uO(LO(OO[EE[1]]), LO(OO[EE[2]])), OO[EE[0]])
          }

          function IO(...OO) {
            return OO[EE[12]] = EE[2], zO(KO(gO(OO[EE[1]]), OO[EE[1]].length * EE[3]))
          }

          function uO(...DO) {
            pE(DO[EE[12]] = EE[0], DO[EE[5]] = gO(DO[EE[1]])), DO[EE[5]].length > EE[49] && (DO[EE[5]] = KO(DO[EE[5]], DO[EE[1]].length * EE[3]));
            var MO = Array(EE[49]),
              TO = Array(EE[49]);
            for (DO[-EE[50]] = EE[1]; DO[-EE[50]] < EE[49]; DO[-EE[50]]++) pE(MO[DO[-EE[50]]] = 909522486 ^ DO[EE[5]][DO[-EE[50]]], TO[DO[-EE[50]]] = 1549556828 ^ DO[EE[5]][DO[-EE[50]]]);
            return DO[EE[51]] = KO(MO.concat(gO(DO[EE[2]])), EE[52] + DO[EE[2]].length * EE[3]), zO(KO(TO.concat(DO[EE[51]]), xE(OO(98), EE[52], 256)))
          }

          function kO(...OO) {
            function MO(...OO) {
              for (pE(OO[EE[12]] = EE[2], OO[EE[2]] = '9&=_>}(d/:0xpLrtekYVC)6wby@^W*JSaR]c4AjEh~MOUFQKBv,"HN+m2PZ1sGXnT5?uI3!`;q#|oz[{7if$8D%.<lg', OO[EE[0]] = "" + (OO[EE[1]] || ""), OO[EE[28]] = OO[EE[0]].length, OO[EE[17]] = [], OO[EE[44]] = EE[1], OO[EE[54]] = EE[1], OO[EE[24]] = -EE[2]), OO[EE[53]] = EE[1]; OO[EE[53]] < OO[EE[28]]; OO[EE[53]]++)
                if (OO[EE[31]] = OO[EE[2]].indexOf(OO[EE[0]][OO[EE[53]]]), OO[EE[31]] !== -EE[2])
                  if (OO[EE[24]] < EE[1]) OO[EE[24]] = OO[EE[31]];
                  else {
                    pE(OO[EE[24]] += OO[EE[31]] * EE[33], OO[EE[44]] |= OO[EE[24]] << OO[EE[54]], OO[EE[54]] += (OO[EE[24]] & EE[36]) > EE[37] ? EE[38] : EE[39]);
                    do {
                      pE(OO[EE[17]].push(OO[EE[44]] & EE[11]), OO[EE[44]] >>= EE[3], OO[EE[54]] -= EE[3])
                    } while (OO[EE[54]] > EE[24]);
                    OO[EE[24]] = -EE[2]
                  } return OO[EE[24]] > -EE[2] && OO[EE[17]].push((OO[EE[44]] | OO[EE[24]] << OO[EE[54]]) & EE[11]), PE(OO[EE[17]])
            }

            function TO(...OO) {
              return OO[EE[12]] = EE[2], typeof gE[OO[EE[1]]] === EE[18] ? gE[OO[EE[1]]] = MO(zE[OO[EE[1]]]) : gE[OO[EE[1]]]
            }
            OO[EE[12]] = EE[2];
            try {
              DO[EE[55]]
            } catch (HO) {
              DO[EE[55]] = EE[1]
            }
            for (pE(OO[EE[2]] = DO[EE[55]] ? TO(EE[56]) + TO(100) + TO(101) : TO(EE[56]) + TO(102) + TO(103), OO[EE[0]] = "", OO[EE[4]] = EE[19]), OO[EE[20]] = EE[1]; OO[EE[20]] < OO[EE[1]].length; OO[EE[20]]++) pE(OO[EE[4]] = OO[EE[1]].charCodeAt(OO[EE[20]]), OO[EE[0]] += OO[EE[2]].charAt(OO[EE[4]] >>> EE[17] & EE[57]) + OO[EE[2]].charAt(OO[EE[4]] & EE[57]));
            return OO[EE[0]]
          }

          function aO(...OO) {
            function MO(...OO) {
              for (pE(OO[EE[12]] = EE[2], OO[EE[2]] = '.8[Wl]EcFsA=xrS+&IVUw1B|oq?;RK_~pjd$*QfZ7ybYtGC%T5N`nMX)>^#k0aO9izJ3L{:2hP4v<,u}!/D6He"m(@g', OO[-EE[58]] = "" + (OO[EE[1]] || ""), OO[EE[4]] = OO[-EE[58]].length, OO[EE[17]] = [], OO[EE[8]] = EE[1], OO[EE[22]] = EE[1], OO[EE[32]] = -EE[2]), OO[EE[3]] = EE[1]; OO[EE[3]] < OO[EE[4]]; OO[EE[3]]++)
                if (OO[EE[6]] = OO[EE[2]].indexOf(OO[-EE[58]][OO[EE[3]]]), OO[EE[6]] !== -EE[2])
                  if (OO[EE[32]] < EE[1]) OO[EE[32]] = OO[EE[6]];
                  else {
                    pE(OO[EE[32]] += OO[EE[6]] * EE[33], OO[EE[8]] |= OO[EE[32]] << OO[EE[22]], OO[EE[22]] += (OO[EE[32]] & EE[36]) > EE[37] ? EE[38] : EE[39]);
                    do {
                      pE(OO[EE[17]].push(OO[EE[8]] & EE[11]), OO[EE[8]] >>= EE[3], OO[EE[22]] -= EE[3])
                    } while (OO[EE[22]] > EE[24]);
                    OO[EE[32]] = -EE[2]
                  } return OO[EE[32]] > -EE[2] && OO[EE[17]].push((OO[EE[8]] | OO[EE[32]] << OO[EE[22]]) & EE[11]), PE(OO[EE[17]])
            }

            function TO(...OO) {
              return OO[EE[12]] = EE[2], typeof gE[OO[EE[1]]] === EE[18] ? gE[OO[EE[1]]] = MO(zE[OO[EE[1]]]) : gE[OO[EE[1]]]
            }
            OO[EE[12]] = EE[2];
            try {
              DO[EE[4]]
            } catch (HO) {
              DO[EE[4]] = ""
            }
            for (pE(OO[EE[5]] = TO(104) + TO(105) + TO(106) + TO(107) + TO(108) + TO(109), OO[EE[60]] = "", OO[EE[4]] = OO[EE[1]].length), OO[-EE[59]] = EE[1]; OO[-EE[59]] < OO[EE[4]]; OO[-EE[59]] += EE[28])
              for (OO[EE[44]] = OO[EE[1]].charCodeAt(OO[-EE[59]]) << EE[49] | (OO[-EE[59]] + EE[2] < OO[EE[4]] ? OO[EE[1]].charCodeAt(OO[-EE[59]] + EE[2]) << EE[3] : EE[1]) | (OO[-EE[59]] + EE[0] < OO[EE[4]] ? OO[EE[1]].charCodeAt(OO[-EE[59]] + EE[0]) : EE[1]), OO[EE[22]] = EE[1]; OO[EE[22]] < EE[17]; OO[EE[22]]++) OO[-EE[59]] * EE[3] + OO[EE[22]] * EE[22] > OO[EE[1]].length * EE[3] ? OO[EE[60]] += DO[EE[4]] : OO[EE[60]] += OO[EE[5]].charAt(OO[EE[44]] >>> EE[22] * (EE[28] - OO[EE[22]]) & EE[21]);
            return OO[EE[60]]
          }

          function QO(...OO) {
            var DO, MO, TO, SO;
            for (pE(OO[EE[12]] = EE[0], OO[EE[0]] = OO[EE[2]].length, OO[EE[28]] = Array()), OO[EE[17]] = Array(Math.ceil(OO[EE[1]].length / EE[0])), DO = EE[1]; DO < OO[EE[17]].length; DO++) OO[EE[17]][DO] = OO[EE[1]].charCodeAt(DO * EE[0]) << EE[3] | OO[EE[1]].charCodeAt(DO * EE[0] + EE[2]);
            for (; OO[EE[17]].length > EE[1];) {
              for (pE(SO = Array(), TO = EE[1]), DO = EE[1]; DO < OO[EE[17]].length; DO++) pE(TO = (TO << EE[49]) + OO[EE[17]][DO], MO = Math.floor(TO / OO[EE[0]]), TO -= MO * OO[EE[0]]), (SO.length > EE[1] || MO > EE[1]) && (SO[SO.length] = MO);
              pE(OO[EE[28]][OO[EE[28]].length] = TO, OO[EE[17]] = SO)
            }
            for (OO[-EE[61]] = "", DO = OO[EE[28]].length - EE[2]; DO >= EE[1]; DO--) OO[-EE[61]] += OO[EE[2]].charAt(OO[EE[28]][DO]);
            for (OO[EE[8]] = Math.ceil(OO[EE[1]].length * EE[3] / (Math.log(OO[EE[2]].length) / Math.log(EE[0]))), DO = OO[-EE[61]].length; DO < OO[EE[8]]; DO++) OO[-EE[61]] = OO[EE[2]][EE[1]] + OO[-EE[61]];
            return OO[-EE[61]]
          }

          function LO(...OO) {
            var DO, MO;
            for (pE(OO[EE[12]] = EE[2], OO[EE[65]] = "", OO[EE[62]] = -EE[2]); ++OO[EE[62]] < OO[EE[1]].length;) pE(DO = OO[EE[1]].charCodeAt(OO[EE[62]]), MO = OO[EE[62]] + EE[2] < OO[EE[1]].length ? OO[EE[1]].charCodeAt(OO[EE[62]] + EE[2]) : EE[1]), 55296 <= DO && DO <= 56319 && 56320 <= MO && MO <= 57343 && pE(DO = 65536 + ((DO & EE[63]) << EE[74]) + (MO & EE[63]), OO[EE[62]]++), DO <= EE[64] ? OO[EE[65]] += String.fromCharCode(DO) : DO <= 2047 ? OO[EE[65]] += String.fromCharCode(192 | DO >>> EE[22] & EE[66], EE[67] | DO & EE[21]) : DO <= EE[77] ? OO[EE[65]] += String.fromCharCode(224 | DO >>> EE[25] & EE[57], EE[67] | DO >>> EE[22] & EE[21], EE[67] | DO & EE[21]) : DO <= 2097151 && (OO[EE[65]] += String.fromCharCode(240 | DO >>> EE[68] & EE[24], EE[67] | DO >>> EE[25] & EE[21], EE[67] | DO >>> EE[22] & EE[21], EE[67] | DO & EE[21]));
            return OO[EE[65]]
          }

          function gO(...OO) {
            for (pE(OO[EE[12]] = EE[2], OO[EE[69]] = Array(OO[EE[1]].length >> EE[0])), OO[EE[0]] = EE[1]; OO[EE[0]] < OO[EE[69]].length; OO[EE[0]]++) OO[EE[69]][OO[EE[0]]] = EE[1];
            for (OO[EE[0]] = EE[1]; OO[EE[0]] < OO[EE[1]].length * EE[3]; OO[EE[0]] += EE[3]) OO[EE[69]][OO[EE[0]] >> EE[44]] |= (OO[EE[1]].charCodeAt(OO[EE[0]] / EE[3]) & EE[11]) << EE[72] - OO[EE[0]] % EE[71];
            return OO[EE[69]]
          }

          function zO(...OO) {
            for (pE(OO[EE[12]] = EE[2], OO[-EE[40]] = ""), OO[EE[70]] = EE[1]; OO[EE[70]] < OO[EE[1]].length * EE[71]; OO[EE[70]] += EE[3]) OO[-EE[40]] += String.fromCharCode(OO[EE[1]][OO[EE[70]] >> EE[44]] >>> EE[72] - OO[EE[70]] % EE[71] & EE[11]);
            return OO[-EE[40]]
          }

          function EO(...OO) {
            return OO[EE[12]] = EE[0], OO[EE[1]] >>> OO[EE[2]] | OO[EE[1]] << EE[71] - OO[EE[2]]
          }

          function PO(...OO) {
            return OO[EE[12]] = EE[0], OO[EE[1]] >>> OO[EE[2]]
          }

          function xO(...OO) {
            return OO[EE[12]] = EE[28], OO[EE[1]] & OO[EE[2]] ^ ~OO[EE[1]] & OO[EE[0]]
          }

          function XO(...OO) {
            return OO[EE[12]] = EE[28], OO[EE[1]] & OO[EE[2]] ^ OO[EE[1]] & OO[EE[0]] ^ OO[EE[2]] & OO[EE[0]]
          }

          function pO(...OO) {
            return OO[EE[12]] = EE[2], EO(OO[EE[1]], EE[0]) ^ EO(OO[EE[1]], EE[38]) ^ EO(OO[EE[1]], 22)
          }

          function wO(...OO) {
            return OO[EE[12]] = EE[2], EO(OO[EE[1]], EE[22]) ^ EO(OO[EE[1]], 11) ^ EO(OO[EE[1]], 25)
          }

          function CO(OO) {
            return EO(OO, EE[24]) ^ EO(OO, EE[68]) ^ PO(OO, EE[28])
          }

          function ZO(...OO) {
            return OO[EE[12]] = EE[2], EO(OO[EE[1]], 17) ^ EO(OO[EE[1]], EE[73]) ^ PO(OO[EE[1]], EE[74])
          }

          function KO(...OO) {
            var MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO, zO;
            for (pE(OO[EE[12]] = EE[0], OO[-EE[76]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), OO[EE[28]] = new Array(EE[75])), pE(OO[EE[1]][OO[EE[2]] >> EE[44]] |= EE[67] << EE[72] - OO[EE[2]] % EE[71], OO[EE[1]][(OO[EE[2]] + EE[75] >> EE[6] << EE[17]) + EE[57]] = OO[EE[2]]), QO = EE[1]; QO < OO[EE[1]].length; QO += EE[49]) {
              for (pE(MO = OO[-EE[76]][EE[1]], TO = OO[-EE[76]][EE[2]], SO = OO[-EE[76]][EE[0]], HO = OO[-EE[76]][EE[28]], IO = OO[-EE[76]][EE[17]], uO = OO[-EE[76]][EE[44]], kO = OO[-EE[76]][EE[22]], aO = OO[-EE[76]][EE[24]]), LO = EE[1]; LO < EE[75]; LO++) pE(OO[EE[28]][LO] = LO < EE[49] ? OO[EE[1]][LO + QO] : UO(UO(UO(ZO(OO[EE[28]][LO - EE[0]]), OO[EE[28]][LO - EE[24]]), CO(OO[EE[28]][LO - EE[57]])), OO[EE[28]][LO - EE[49]]), gO = UO(UO(UO(UO(aO, wO(IO)), xO(IO, uO, kO)), DO[EE[0]][LO]), OO[EE[28]][LO]), zO = UO(pO(MO), XO(MO, TO, SO)), aO = kO, kO = uO, uO = IO, IO = UO(HO, gO), HO = SO, SO = TO, TO = MO, MO = UO(gO, zO));
              pE(OO[-EE[76]][EE[1]] = UO(MO, OO[-EE[76]][EE[1]]), OO[-EE[76]][EE[2]] = UO(TO, OO[-EE[76]][EE[2]]), OO[-EE[76]][EE[0]] = UO(SO, OO[-EE[76]][EE[0]]), OO[-EE[76]][EE[28]] = UO(HO, OO[-EE[76]][EE[28]]), OO[-EE[76]][EE[17]] = UO(IO, OO[-EE[76]][EE[17]]), OO[-EE[76]][EE[44]] = UO(uO, OO[-EE[76]][EE[44]]), OO[-EE[76]][EE[22]] = UO(kO, OO[-EE[76]][EE[22]]), OO[-EE[76]][EE[24]] = UO(aO, OO[-EE[76]][EE[24]]))
            }
            return OO[-EE[76]]
          }

          function UO(...OO) {
            return pE(OO[EE[12]] = EE[0], OO[EE[0]] = (OO[EE[1]] & EE[77]) + (OO[EE[2]] & EE[77]), OO[EE[28]] = (OO[EE[1]] >> EE[49]) + (OO[EE[2]] >> EE[49]) + (OO[EE[0]] >> EE[49])), OO[EE[28]] << EE[49] | OO[EE[0]] & EE[77]
          }
          return pE(DO[EE[12]] = EE[1], DO[EE[55]] = EE[1], DO[EE[4]] = ""), DO[EE[0]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
            hex: MO,
            b64: SO,
            any: HO,
            hex_hmac: TO,
            b64_hmac: SO,
            any_hmac: HO
          }
        }(), console.log(DO[-EE[73]]))
      }(), LE = (...DO) => {
        function MO(...OO) {
          return OO[EE[12]] = EE[2], typeof gE[OO[EE[1]]] === EE[18] ? gE[OO[EE[1]]] = function(...OO) {
            for (pE(OO[EE[12]] = EE[2], OO[-EE[79]] = 'V:Js]/Ej"}[d,pkey5%Si)OYmWK&89D^~t$ocTI;_wQUfZ3?0*aNb.F><XC@M#H|nxBuAg`l1(!+qhrGL4Rv{7z2=6P', OO[EE[13]] = "" + (OO[EE[1]] || ""), OO[EE[28]] = OO[EE[13]].length, OO[EE[20]] = [], OO[-EE[30]] = EE[1], OO[EE[22]] = EE[1], OO[-EE[0]] = -EE[2]), OO[EE[3]] = EE[1]; OO[EE[3]] < OO[EE[28]]; OO[EE[3]]++)
              if (OO[EE[78]] = OO[-EE[79]].indexOf(OO[EE[13]][OO[EE[3]]]), OO[EE[78]] !== -EE[2])
                if (OO[-EE[0]] < EE[1]) OO[-EE[0]] = OO[EE[78]];
                else {
                  pE(OO[-EE[0]] += OO[EE[78]] * EE[33], OO[-EE[30]] |= OO[-EE[0]] << OO[EE[22]], OO[EE[22]] += (OO[-EE[0]] & EE[36]) > EE[37] ? EE[38] : EE[39]);
                  do {
                    pE(OO[EE[20]].push(OO[-EE[30]] & EE[11]), OO[-EE[30]] >>= EE[3], OO[EE[22]] -= EE[3])
                  } while (OO[EE[22]] > EE[24]);
                  OO[-EE[0]] = -EE[2]
                } return OO[-EE[0]] > -EE[2] && OO[EE[20]].push((OO[-EE[30]] | OO[-EE[0]] << OO[EE[22]]) & EE[11]), PE(OO[EE[20]])
          }(zE[OO[EE[1]]]) : gE[OO[EE[1]]]
        }
        DO[EE[12]] = EE[2], OO(110) + "z" in XE && function(...OO) {
          pE(OO[EE[12]] = EE[1], OO[-EE[29]] = function(...OO) {
            for (pE(OO[EE[12]] = EE[2], OO[EE[5]] = EE[1], OO[EE[13]] = {}, OO[EE[4]] = EE[1], OO[EE[17]] = EE[1], OO[-EE[81]] = EE[1], OO[EE[57]] = OO[EE[1]].length), OO[EE[80]] = EE[1]; OO[EE[80]] < OO[EE[57]]; OO[EE[80]]++) {
              for (pE(OO[EE[13]] = {}, OO[EE[4]] = EE[1], OO[EE[17]] = EE[2]), OO[-EE[39]] = OO[EE[80]] + EE[2]; OO[-EE[39]] < OO[EE[57]]; OO[-EE[39]]++) OO[EE[1]][OO[EE[80]]].x !== OO[EE[1]][OO[-EE[39]]].x || OO[EE[1]][OO[EE[80]]].y !== OO[EE[1]][OO[-EE[39]]].y ? (OO[EE[1]][OO[EE[80]]].y === OO[EE[1]][OO[-EE[39]]].y ? OO[-EE[81]] = Number.MAX_SAFE_INTEGER : OO[-EE[81]] = (OO[EE[1]][OO[EE[80]]].x - OO[EE[1]][OO[-EE[39]]].x) / (OO[EE[1]][OO[EE[80]]].y - OO[EE[1]][OO[-EE[39]]].y), OO[EE[13]][OO[-EE[81]]] || (OO[EE[13]][OO[-EE[81]]] = EE[1]), pE(OO[EE[13]][OO[-EE[81]]]++, OO[EE[4]] = Math.max(OO[EE[4]], OO[EE[13]][OO[-EE[81]]]))) : OO[EE[17]]++;
              pE(OO[EE[4]] += OO[EE[17]], OO[EE[5]] = Math.max(OO[EE[5]], OO[EE[4]]))
            }
            return OO[EE[5]]
          }, console.log(OO[-EE[29]]))
        }();
        const TO = Fg[EE[82]][MO(EE[88])](DO[EE[1]][MO(EE[89])], DO[EE[1]][MO(EE[90]) + MO(EE[91])], DO[EE[1]][MO(EE[83]) + MO(EE[84])]),
          SO = TO[MO(EE[83]) + MO(EE[84])] >= EE[17] ? TO[MO(117) + MO(118)](EE[1]) : EE[85];
        if (SO === EE[85] || !(0, QE[EE[42]])(SO)) {
          function kO(...OO) {
            for (pE(OO[EE[12]] = EE[2], OO[EE[2]] = 'JY}Cv"lx&.AD`)Hs|qnTI^m5d*EU{z[~(@ab<7p0!#PBf8$i,%/L>wo+yNMg?]r9:2S=t3_1KhFjZcWX6eG4kuO;QRV', OO[EE[13]] = "" + (OO[EE[1]] || ""), OO[EE[55]] = OO[EE[13]].length, OO[EE[87]] = [], OO[EE[8]] = EE[1], OO[EE[54]] = EE[1], OO[EE[32]] = -EE[2]), OO[EE[86]] = EE[1]; OO[EE[86]] < OO[EE[55]]; OO[EE[86]]++)
              if (OO[EE[31]] = OO[EE[2]].indexOf(OO[EE[13]][OO[EE[86]]]), OO[EE[31]] !== -EE[2])
                if (OO[EE[32]] < EE[1]) OO[EE[32]] = OO[EE[31]];
                else {
                  pE(OO[EE[32]] += OO[EE[31]] * EE[33], OO[EE[8]] |= OO[EE[32]] << OO[EE[54]], OO[EE[54]] += (OO[EE[32]] & EE[36]) > EE[37] ? EE[38] : EE[39]);
                  do {
                    pE(OO[EE[87]].push(OO[EE[8]] & EE[11]), OO[EE[8]] >>= EE[3], OO[EE[54]] -= EE[3])
                  } while (OO[EE[54]] > EE[24]);
                  OO[EE[32]] = -EE[2]
                } return OO[EE[32]] > -EE[2] && OO[EE[87]].push((OO[EE[8]] | OO[EE[32]] << OO[EE[54]]) & EE[11]), PE(OO[EE[87]])
          }

          function aO(...OO) {
            return OO[EE[12]] = EE[2], typeof gE[OO[EE[1]]] === EE[18] ? gE[OO[EE[1]]] = kO(zE[OO[EE[1]]]) : gE[OO[EE[1]]]
          }
          return {
            [MO(EE[48]) + aO(120)]: !1,
            [EE[92]]: SO
          }
        }
        const HO = TO[MO(121)](EE[17]),
          IO = Fz(SO) ? oz(SO, HO) : HO,
          uO = Fg[EE[82]][MO(EE[88])](IO[MO(EE[89])], IO[MO(EE[90]) + MO(EE[91])], IO[MO(EE[83]) + MO(EE[84])]);
        return {
          [MO(EE[48]) + MO(122)]: !0,
          [EE[92]]: SO,
          [MO(123) + MO(124)]: uO
        }
      }
    })();
    class CE extends Error {
      constructor(OO) {
        super(`Unsupported recording format: header ${null!==OO&&void 0!==OO?OO:"missing"}, reading v${QE.d.join(", v")}`), this.older = void 0, this.older = (0, QE.e)(OO)
      }
    }
    const ZE = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      KE = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      UE = ["itemName", "amount", "position", "size", "attributes"],
      sE = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      AE = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "Mg", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems"],
      RE = ["selectedSlotIndex", "slots"],
      jE = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function eE(OO) {
      return Fg.aL.from(Uint8Array.from(OO))
    }

    function yE(OO) {
      return Array.from(OO)
    }

    function iE(OO, DO) {
      return {
        [OO]: {
          x: DO
        }
      }
    }

    function YE(OO) {
      if (null === OO || "object" !== typeof OO || Array.isArray(OO)) return OO;
      const DO = Object.keys(OO);
      if (1 !== DO.length) return OO;
      const MO = OO[DO[0]];
      return null !== MO && "object" === typeof MO && !Array.isArray(MO) && "x" in MO ? MO.x : OO
    }

    function WE(OO, DO) {
      return void 0 === DO ? null : vg.has(OO) ? null === DO ? null : JSON.stringify(DO) : DO
    }

    function fE(OO, DO) {
      return null === DO && vg.has(OO) ? null : "string" === typeof DO && vg.has(OO) ? JSON.parse(DO) : DO
    }

    function NE(OO, DO, MO) {
      return (0, zD.B)(MO) ? null : iE(OO, WE(DO, MO))
    }

    function lE(OO, DO) {
      return (0, zD.B)(DO) ? null : fE(OO, YE(DO))
    }

    function dE(OO) {
      const DO = {};
      for (const MO in OO) {
        const TO = OO[MO];
        DO[MO] = void 0 === TO ? null : TO
      }
      return DO
    }

    function qE(OO) {
      const DO = {};
      for (const MO in OO) {
        const TO = OO[MO];
        null !== TO && void 0 !== TO && (DO[MO] = TO)
      }
      return DO
    }

    function hE(OO, DO) {
      return Object.prototype.hasOwnProperty.call(OO, DO)
    }

    function rE(OO, DO) {
      const MO = {};
      for (const TO in OO) {
        const SO = OO[TO];
        MO[TO] = DO(SO)
      }
      return MO
    }

    function cE(OO, DO, MO) {
      const TO = [];
      for (let SO = 0; SO < DO.length; SO++) {
        const HO = DO[SO];
        hE(OO, HO) && TO.push({
          i: SO,
          v: MO(HO, OO[HO])
        })
      }
      return TO
    }

    function JE(OO, DO, MO) {
      const TO = {};
      for (const SO of OO) {
        const OO = DO[SO.i];
        void 0 !== OO ? TO[OO] = MO(OO, SO.v) : console.error(`Unknown Partial field index ${SO.i}`)
      }
      return TO
    }

    function BE(OO, DO) {
      return (0, zD.B)(DO) ? null : "Mg" === OO ? function(OO) {
        return iE(Dz, cE(OO, sE, ((OO, DO) => NE(Cz[OO], OO, DO))))
      }(DO) : NE(wz[OO], OO, DO)
    }

    function mE(OO, DO) {
      return (0, zD.B)(DO) ? null : "Mg" === OO ? function(OO) {
        return (0, zD.B)(OO) ? null : JE(OO, sE, lE)
      }(YE(DO)) : lE(OO, DO)
    }

    function FE(OO) {
      const {
        type: DO,
        ...MO
      } = OO, TO = {};
      for (const IO in MO) {
        const OO = MO[IO];
        TO[IO] = WE(IO, OO)
      }
      if ("chunkAdded" === DO || "chunkRemoved" === DO) TO.rle = eE(TO.rle);
      else if ("playSound" === DO) {
        const OO = TO.BD;
        TO.BD = (0, zD.B)(OO) ? null : dE(OO)
      } else if ("customKillfeed" === DO) {
        var SO, HO;
        TO.killer = dE(null !== (SO = TO.killer) && void 0 !== SO ? SO : {}), TO.victim = dE(null !== (HO = TO.victim) && void 0 !== HO ? HO : {})
      }
      return {
        [DO]: TO
      }
    }

    function tE(OO) {
      const DO = Object.keys(OO)[0],
        MO = OO[DO],
        TO = {};
      for (const IO in MO) {
        const OO = MO[IO];
        TO[IO] = fE(IO, OO)
      }
      if ("chunkAdded" === DO || "chunkRemoved" === DO) TO.rle = yE(TO.rle);
      else if ("playSound" === DO) {
        const OO = TO.BD;
        TO.BD = (0, zD.B)(OO) ? null : qE(OO)
      } else if ("customKillfeed" === DO) {
        var SO, HO;
        TO.killer = qE(null !== (SO = TO.killer) && void 0 !== SO ? SO : {}), TO.victim = qE(null !== (HO = TO.victim) && void 0 !== HO ? HO : {})
      } else "animateEntity" === DO && function(OO) {
        const DO = null === OO || void 0 === OO ? void 0 : OO.aT;
        if ((0, zD.B)(DO)) return;
        for (const MO in DO) DO[MO].scale ??= []
      }(TO.animationScript);
      return {
        type: DO,
        ...TO
      }
    }

    function oE(OO) {
      var DO, MO;
      return (0, zD.B)(OO) ? null : {
        name: OO.name,
        amount: null !== (DO = OO.amount) && void 0 !== DO ? DO : null,
        attributes: JSON.stringify(null !== (MO = OO.attributes) && void 0 !== MO ? MO : {})
      }
    }

    function vE(OO) {
      if ((0, zD.B)(OO)) return null;
      const DO = OO;
      return {
        name: DO.name,
        amount: DO.amount,
        attributes: JSON.parse(DO.attributes)
      }
    }

    function VE(OO) {
      if ((0, zD.B)(OO)) return null;
      const DO = Array.isArray(OO.slots),
        MO = cE(OO, RE, ((OO, DO) => {
          if ((0, zD.B)(DO)) return null;
          if ("slots" === OO) {
            const OO = Array.isArray(DO) ? function(OO) {
              const DO = {};
              for (let MO = 0; MO < OO.length; MO++) DO[MO] = OO[MO];
              return DO
            }(DO) : DO;
            return iE(Ez, function(OO) {
              const DO = {};
              for (const MO in OO) {
                const TO = OO[MO];
                DO[MO] = oE(TO)
              }
              return DO
            }(OO))
          }
          return iE(zz, DO)
        }));
      return {
        fullSlotsArray: DO,
        entries: MO
      }
    }

    function bE(OO) {
      if ((0, zD.B)(OO)) return;
      const DO = OO.fullSlotsArray;
      return JE(OO.entries, RE, ((OO, MO) => {
        if ((0, zD.B)(MO)) return null;
        if ("slots" === OO) {
          const OO = function(OO) {
            const DO = {};
            for (const MO in OO) {
              const TO = OO[MO];
              DO[Number(MO)] = vE(TO)
            }
            return DO
          }(YE(MO));
          return DO ? function(OO) {
            const DO = [];
            for (let MO = 0; MO < zD.i; MO++) DO.push(MO in OO ? OO[MO] : null);
            return DO
          }(OO) : OO
        }
        return YE(MO)
      }))
    }

    function GE(OO) {
      return {
        entities: rE(OO.entities, (OO => cE(OO, AE, BE))),
        items: rE(OO.items, (OO => cE(OO, UE, ((OO, DO) => NE(Zz[OO], OO, DO))))),
        camera: OO.camera,
        hotbar: VE(OO.hotbar),
        playerHud: (0, zD.B)(OO.playerHud) ? null : cE(OO.playerHud, jE, ((OO, DO) => (0, zD.B)(DO) ? null : function(OO, DO) {
          return {
            [OO]: DO
          }
        }("double", DO))),
        effects: (0, zD.B)(OO.effects) ? null : wE(OO.effects),
        uiElements: cE(OO.uiElements, ZE, ((OO, DO) => (0, zD.B)(DO) ? null : JSON.stringify(DO))),
        environment: cE(OO.environment, KE, ((OO, DO) => NE(Kz[OO], OO, DO))),
        structuralEvents: OO.structuralEvents.map(FE),
        ephemeralEvents: OO.ephemeralEvents.map(FE)
      }
    }

    function nE(OO) {
      var DO;
      const MO = {
          entities: rE(OO.entities, (OO => {
            const DO = JE(OO, AE, mE),
              MO = DO.type ? (0, mg.z)(DO.type) : null;
            return MO && (DO.type = "Mesh", DO.meshKind = MO.meshKind, DO.meshOpts = MO.meshOpts), DO
          })),
          items: rE(OO.items, (OO => JE(OO, UE, lE))),
          camera: {
            ...OO.camera,
            charging: null !== (DO = OO.camera.charging) && void 0 !== DO && DO
          },
          uiElements: JE(OO.uiElements, ZE, ((OO, DO) => "string" === typeof DO ? JSON.parse(DO) : DO)),
          environment: JE(OO.environment, KE, lE),
          structuralEvents: OO.structuralEvents.map((OO => {
            const DO = tE(OO);
            return "Tg" === DO.type ? (DO.fromBlockData ??= null, DO.toBlockData ??= null) : "chunkAdded" !== DO.type && "chunkRemoved" !== DO.type || (DO.sharedBlockData ??= []), DO
          })),
          ephemeralEvents: OO.ephemeralEvents.map((OO => tE(OO)))
        },
        TO = bE(OO.hotbar);
      return void 0 !== TO && (MO.hotbar = TO), (0, zD.B)(OO.playerHud) || (MO.playerHud = JE(OO.playerHud, jE, ((OO, DO) => (0, zD.B)(DO) ? null : function(OO) {
        if (null === OO || "object" !== typeof OO || Array.isArray(OO)) return OO;
        const DO = Object.keys(OO);
        return 1 !== DO.length || "int" !== DO[0] && "double" !== DO[0] ? OO : OO[DO[0]]
      }(DO)))), (0, zD.B)(OO.effects) || (MO.effects = function(OO) {
        const DO = {};
        for (const HO of OO) {
          var MO, TO, SO;
          DO[HO.pO] || (DO[HO.pO] = {}), DO[HO.pO][HO.name] = {
            icon: HO.icon,
            level: HO.level,
            displayName: null !== (MO = HO.displayName) && void 0 !== MO ? MO : null,
            endTick: null !== (TO = HO.endTick) && void 0 !== TO ? TO : null,
            showInNametag: null === (SO = HO.showInNametag) || void 0 === SO || SO
          }
        }
        return DO
      }(OO.effects)), MO
    }
    let OP, DP;
    var MP, TP, SP, HP, IP, uP, kP, aP, QP;
    const LP = ["b", 0, 1, "h", 98, "a", "i", 7, 218, 145, 32, 8, 255, "length", "c", 167, 217, 5, 4, "undefined", void 0, 84, 191, 198, 16, 63, 6, "fromCodePoint", 12, "push", 103, 52, 45, 91, "e", "f", 8191, 88, 13, 14, 229, 86, 89, 15, "g", "d", 219, 93, 78, 239, 3, 127, 2, 1023, 65536, 10, 55296, 56320, 234, 168, 100, 62, 26, 181, 128, 31, 18, 95, 153, 140, 211, 74, 9, 41, 242, 192, 177, 225, 222, 94, 139, 109, 224, 188, 54, 51, 149, 240, 81, 130, 243, !1, 97, 110, 206, 179, 42, 39, null, 138, 164, 185, 122, "aL", "E", 64, 59, 220, 23, "version"];

    function gP(...OO) {
      return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = function(...OO) {
        for (PP(OO[LP[13]] = LP[2], OO[LP[5]] = '}eMqikpLg8xPjlAh:X`Dy*m7[@rKFVZNROSza1H#<%5>"]u/T_&9QJ6f^vWs$|Yc3BEIw0;CGU{b,.=2!+(o?t4)~nd', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[4]] = OO[LP[0]].length, OO[-LP[10]] = [], OO[-LP[8]] = LP[1], OO[LP[9]] = LP[1], OO[LP[7]] = -LP[2]), OO[LP[3]] = LP[1]; OO[LP[3]] < OO[LP[4]]; OO[LP[3]]++)
          if (OO[LP[6]] = OO[LP[5]].indexOf(OO[LP[0]][OO[LP[3]]]), OO[LP[6]] !== -LP[2])
            if (OO[LP[7]] < LP[1]) OO[LP[7]] = OO[LP[6]];
            else {
              PP(OO[LP[7]] += OO[LP[6]] * LP[33], OO[-LP[8]] |= OO[LP[7]] << OO[LP[9]], OO[LP[9]] += (OO[LP[7]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
              do {
                PP(OO[-LP[10]].push(OO[-LP[8]] & LP[12]), OO[-LP[8]] >>= LP[11], OO[LP[9]] -= LP[11])
              } while (OO[LP[9]] > LP[7]);
              OO[LP[7]] = -LP[2]
            } return OO[LP[7]] > -LP[2] && OO[-LP[10]].push((OO[-LP[8]] | OO[LP[7]] << OO[LP[9]]) & LP[12]), zP(OO[-LP[10]])
      }(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
    }

    function zP(...OO) {
      return OO[LP[13]] = LP[2], typeof HP !== LP[19] && HP ? (new HP).decode(new IP(OO[LP[1]])) : typeof uP !== LP[19] && uP ? uP.from(OO[LP[1]]).toString("utf-8") : QP(OO[LP[1]])
    }

    function EP() {}

    function PP() {
      PP = function() {}
    }
    PP(MP = {}, TP = ['x{zVH|[!T$1,,[sz3sk,g2ezKB"!hH#Hu<MKMGjMB6;h51iHhe', "%wu8;$gZ!hz2GG0@C12i7&9Le`", 'G12FA{Q4:`V0sAPHFwk,RUp`@W.@M@pN)#[OXoRMB`+;U_"D19e', "_6[KlfHZ}vHUxADFFC$NNz}", "LvRK7sVbrY[WS|k@awwfq27ze6(uz;,H7{=CL$f7>yhBs(Y[", "jc?&asJeFXO", "!12_o]Kzo6?Ix|}50N8=ZQgWev=P2rS1^}", '"r`9o+neFX0iQq}7^S0&@oOD|PPZA|nFKBV,=YHQpf*22KBXSjFV[Q"`jA', "6v]N>|*DC3s!^a6FsBH,$?fz}8Zxr_e1^X9JBa)e", "wY{k3aIz~WlyW@t%kC)p^(C%$g", ",pJN6Wce", 'Dc>V"zD/X`aKFKR5zj@=5|9/RvHN{0MX6}', "t]Ffro_L_jR0oo5H3XZ,7sKLAs;UM+OaZhYQ?Hez#ywJ3qK5]<6L", "a$1{Ss8@Tvs.X+ZVxw/,y&DeeEq82AZX:C*QT#@/PBAbgK@S_vsg2C}", "<XfFwY!WMh4.oo@Vb]VxZ/VDEh", '"BQ{Y{v%jsUi}qZ[}ia{<!}5E6);cHBah8U6a/[M:vq8BT^F', "7{Fx|JM[Ij", '?;"Lk{VJRvGe>rWVFu:9_.3!^W89SkL', "[C4,O|.l<yQ^Zk.HHy%p[=]z&8;c+[]KT9g85!vbbPhZ0aVXLi]{#bYuuEy0e", "kr1{.a6u_cr[aKwHmux.Sz29T`csWlhKx<bV<!NVGB.@~CFZsw4,K", "Eql{+O#DWXK9Qq", "1>Rp]c8e=JAx&lra", "77qV=Y+0u^i(orfVpzq", "S9pO|J7+Vs($i#QFtUkLoY2%5X+;/M}X^BIRiuxWI${_v[W%o9FVg$R3gW!I}", "hpwJc.Cl%A", "v6+giG<aD$qb0l,Hq7qk`af/QvNS_i", "|<=C6u^M{B<[U[QFOw>Gp0p;WYfic(0[W]s.wa%L,^b!DM=K", "Y1Hi8vN/MjqGcoONK1N8oo?SN$%", "O6.,X,Cv+$)ujs0@H9WJZQYM", "6]:8dQ5W~l<!=AP@h$m_V", "Ku@6o]80p3;;);l#8vYQovXz^X", ".BOZlvJV2jt{A&;[tN28y&{<KYZY&1}5_rLO70WMlYxTJG1@vwM", "gwsR5!0%5BDl<ob@M6?k4&}", 'i8oVnvy[c$K2v|RatsG8ds^<>y"T!/g', "ssE.j0B%9j>ftawH_pn6}a?[ThvP!s8", "X<epr<`!vB6UuH*FZwtNb+#+w3=$!si`}*3_zU)e", "$CzxOCqJUXfUTsy<?T.Q2YyM", "57OK9(;p?Da0>M9S_CeGC+he^BqGEHkDKVTpsJ{p@yIszM", "i6Ix8fV/9$Ab)o(<ss/,DsiWDjMS8$nF", "b1/,_w]l:`)@D&|Vv7fQPfeDecp7{+$5x<TUj", "k>7U6S]tI8IRW0E1C1w&]!^!$gk1WlPDqEY8", "`VL,E{Jz(8;FPM9Fvq)ipJ9zsXC_hMjD%{bRm=*VT*S[4+*<I]cQkTdQ:*", "yR,k5!M`$A*pE_~z4S4F~vp5!J}yPM$V5{>V~oDDA*eGe", "F1jxd,)%XhafwK<N:6mU>69e_jep1:vSE1cU;S9DJWB``k", '`r#FYJBzNjuUr|4SKy)_eu@Vfl&z}#"rk8q.g4}Wh`QN%:x', "_>`GuwT4?39", "b5ER#6dut3sQn$NXjC4U{H^!vXh1Ts0[|6OR]^MaxAHNIWR7[BSR`", '"pwxBaFjq3hB~qx', ";pSKEY#lN$mT7r6FEF*L__z/gyn@:oJ<)9|{zz?j&D{{rrK7l>ikC0L%q", "GPgpj{JLh$J", '9B?rv;_l5Yl7I(vzoSZ,hY8%,Ba2}#vV,7%9QG"`&j', "OS0&eG4w2hD1^o!#$wk{EG*Di8$P+!:<zhIg", "/v$f2+#e", ">V6FF/Aa!vtINCc1Ov]f;+l%i8rGvlOZ2p>RN=l@13u_W0x", 'CNZinH"W9$,_1:`yPcYUx+>LS8.!^:$a@wG9uw9bvX{.dMP', "<>np/_DJ(8mpX$?<k8=iv;}", '!YG_l+(ut6Xq`1ur`c.&0S5QB8buiofzd#".yQnV^X|e?q', "KS4QhYd!]JF[$onFNe", "^XkNvGAMq", "EX]{;+n7TE3;yq", ",pkNrUkLq", ";8QJ&Wm[E$rxyCmF)B]Lo+!<mDu,2MUNyu!U2v0liD", "R17ia6_%.`", "{pXK84E!HWfURT|zk{=L,f$ukl<QwsE1Q]_G_wUe", "5Bk&cSte", "~Bi{z!.vIjMbjs3ZI5;L0Sa[Ws9", "yyR_o=j`zvIUH_J%Y1|NjHpQ+`>Liop@", '1rik,TmQml"f;+=r7Ry.5;5ZKA@f1i#@=Fwr/cA[vX8BhM', "Nj6Qc#%z.Y&*{0Jz$r4LXvia?vH,rk", "h6%b0a22NcrlFo!Kh$Ni{+neCy/Q$o0DnTDGs.0e", "81)UiS[Qw3DS?zH@w9c,7,;[tl5sm|Fz,S6f!+^Wojw!W_<Dns0iPY}", 'CTfQawSj"^4Ie:w1DVsJoHJek3I`e', "F7<8?&G`.`Cmhr3aV6{g9;ce%Ab`v$[F^A9Ry0}", "Lr!_G$slID2;]G;1zpzR7,)%ZsRyi#O[<CyLC&_e", "L`y.VCO+1Dn3*a+K", "qz}Okf)7$P3;yG3`6p3U_b5uw8L/{@{@l_~9Z", "pCmOC{/ew84@?CL1=^28m<6``DiG4Ms%", "FBw{KCB%Zc4Il$B12;8bv$zz,J`1zMU#{NyV0+M`4l}bcsh#", '[9gZkfB0Xha2yK;NMR7i^WzL}h)D=_yFl<c,YW6<~X1Tm|`F"S8Zr', "jw7Z8$(j_EXGl:n:YS$.h&nXCl_QJ:+<K6CUJ#_Dm3ZxDAr%4;q", ")5y.t]oz^W?j+aH`~T;FZ", "}z9Ju^R[)3aLNA/#G1VfC&NV?6s!A&f%Z8N,F<tzTh);>Ww[2ylLPo%e", "p$*QYJH!/cV0a:Y[XctF)vclk", "$Y9{[=Zacju*:K8`hcWR9;<`$^}byqFZ3FxGHwa3{Y)Iea4m=s8GC+Z`<X%", "Av@Z>_:uFsW`ysPHmVuLF", "w9Q.>!}", ">w{24", "m~5GE;vh", "x#Yf:|k", "L:px.L.D", "A~4Y&5xk", "3SwE|%/1", "aZilH%1c", "z&2}:Pvc", "_ClfZqw", "[f|T5}dc", "fe7k8I]c", "?W20K%,c", "?W?lf", '(`MxD!wbeoEf4I^"a`+lI1K', "W],yKv!e;jHR|#<tQ`U@0!~Ow?g.Tb:", "W=[.Z;xiTuI,:7Gb0=DK7+a", "&_q2SNaQH5#z!dIClK6tuan=^3Ej4m<", "R`O&e,diZjW~C3Xx2E_k{dq*TQ0Nr@a", ")mI/b<yTDY3`/MAuwqI^/(LT<)Y", "_^oas.i", "ID3dA$!H", "F|%J", "=zh5l.>F", "99#5O)@]CW", "thl6S`!", 'p"&KBw?ZM', "Di4sBxM=", ">B`o", "Fr}MWLp!", "u@=6e9!", "0hZ&o]k3", "}/t6#Ni3", "N$!8S=uM", "nUz;", "o_6O)WCf", "#6;r2@l`f15tf", "]yxV2@qb", "G0Ci"]), PP(SP = function(...OO) {
      PP(OO[LP[13]] = LP[1], OO[-LP[17]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], OO[LP[14]] = LP[20], OO[-LP[15]] = []);
      try {
        PP(OO[LP[14]] = Object, OO[-LP[15]][LP[29]]("".__proto__.constructor.name))
      } catch (TP) {}
      OO: for (OO[LP[16]] = LP[1]; OO[LP[16]] < OO[-LP[17]][LP[13]]; OO[LP[16]]++) try {
        for (OO[LP[14]] = OO[-LP[17]][OO[LP[16]]](), OO[LP[18]] = LP[1]; OO[LP[18]] < OO[-LP[15]][LP[13]]; OO[LP[18]]++)
          if (typeof OO[LP[14]][OO[-LP[15]][OO[LP[18]]]] === LP[19]) continue OO;
        return OO[LP[14]]
      } catch (TP) {}
      return OO[LP[14]] || this
    }() || {}, HP = SP.TextDecoder, IP = SP.Uint8Array, uP = SP[LP[103]], kP = SP.String || String, aP = SP.Array || Array, QP = function(...OO) {
      return PP(OO[LP[13]] = LP[1], OO[LP[30]] = new aP(LP[64]), OO[LP[2]] = kP[LP[27]] || kP.fromCharCode, OO[LP[21]] = []),
        function(...DO) {
          for (PP(DO[LP[13]] = LP[2], DO[LP[24]] = LP[20], DO[LP[0]] = LP[20], DO[-LP[23]] = DO[LP[1]][LP[13]], OO[LP[21]][LP[13]] = LP[1]), DO[LP[22]] = LP[1]; DO[LP[22]] < DO[-LP[23]];) PP(DO[LP[0]] = DO[LP[1]][DO[LP[22]]++], DO[LP[0]] <= LP[51] ? DO[LP[24]] = DO[LP[0]] : DO[LP[0]] <= 223 ? DO[LP[24]] = (DO[LP[0]] & LP[65]) << LP[26] | DO[LP[1]][DO[LP[22]]++] & LP[25] : DO[LP[0]] <= LP[49] ? DO[LP[24]] = (DO[LP[0]] & LP[43]) << LP[28] | (DO[LP[1]][DO[LP[22]]++] & LP[25]) << LP[26] | DO[LP[1]][DO[LP[22]]++] & LP[25] : kP[LP[27]] ? DO[LP[24]] = (DO[LP[0]] & LP[7]) << LP[66] | (DO[LP[1]][DO[LP[22]]++] & LP[25]) << LP[28] | (DO[LP[1]][DO[LP[22]]++] & LP[25]) << LP[26] | DO[LP[1]][DO[LP[22]]++] & LP[25] : (DO[LP[24]] = LP[25], DO[LP[22]] += LP[50]), OO[LP[21]][LP[29]](OO[LP[30]][DO[LP[24]]] || (OO[LP[30]][DO[LP[24]]] = OO[LP[2]](DO[LP[24]]))));
          return OO[LP[21]].join("")
        }
    }()), PP(OP = (...OO) => {
      function DO(...OO) {
        return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = function(...OO) {
          for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = '!31<=OMbD&)C,Gj5~}zmB*IrZ7T#;vKJo+@N_L(Q/nHSsAyPg>$hlE"p{:qaci.UVW%[t98]XR?uw6dk`24fex0|F^Y', OO[-LP[40]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[-LP[40]].length, OO[LP[18]] = [], OO[LP[17]] = LP[1], OO[LP[26]] = LP[1], OO[-LP[41]] = -LP[2]), OO[LP[3]] = LP[1]; OO[LP[3]] < OO[LP[14]]; OO[LP[3]]++)
            if (OO[LP[42]] = OO[LP[2]].indexOf(OO[-LP[40]][OO[LP[3]]]), OO[LP[42]] !== -LP[2])
              if (OO[-LP[41]] < LP[1]) OO[-LP[41]] = OO[LP[42]];
              else {
                PP(OO[-LP[41]] += OO[LP[42]] * LP[33], OO[LP[17]] |= OO[-LP[41]] << OO[LP[26]], OO[LP[26]] += (OO[-LP[41]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                do {
                  PP(OO[LP[18]].push(OO[LP[17]] & LP[12]), OO[LP[17]] >>= LP[11], OO[LP[26]] -= LP[11])
                } while (OO[LP[26]] > LP[7]);
                OO[-LP[41]] = -LP[2]
              } return OO[-LP[41]] > -LP[2] && OO[LP[18]].push((OO[LP[17]] | OO[-LP[41]] << OO[LP[26]]) & LP[12]), zP(OO[LP[18]])
        }(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
      }
      OO[LP[13]] = LP[2], DO(LP[33]) + LP[104] in EP && function(...OO) {
        function DO(...OO) {
          for (PP(OO[LP[13]] = LP[2], OO[LP[5]] = 'uAHmMsSiJfYWO_R|"y1XQ^]lcF9:!*3d2~xTvpK,DGVP7no0`gBhba>?r=6qCIt(L/w5<Z+k$U@%j{zE;[.}#N8e)&4', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[LP[0]].length, OO[LP[45]] = [], OO[LP[17]] = LP[1], OO[LP[26]] = LP[1], OO[LP[44]] = -LP[2]), OO[LP[43]] = LP[1]; OO[LP[43]] < OO[LP[14]]; OO[LP[43]]++)
            if (OO[LP[6]] = OO[LP[5]].indexOf(OO[LP[0]][OO[LP[43]]]), OO[LP[6]] !== -LP[2])
              if (OO[LP[44]] < LP[1]) OO[LP[44]] = OO[LP[6]];
              else {
                PP(OO[LP[44]] += OO[LP[6]] * LP[33], OO[LP[17]] |= OO[LP[44]] << OO[LP[26]], OO[LP[26]] += (OO[LP[44]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                do {
                  PP(OO[LP[45]].push(OO[LP[17]] & LP[12]), OO[LP[17]] >>= LP[11], OO[LP[26]] -= LP[11])
                } while (OO[LP[26]] > LP[7]);
                OO[LP[44]] = -LP[2]
              } return OO[LP[44]] > -LP[2] && OO[LP[45]].push((OO[LP[17]] | OO[LP[44]] << OO[LP[26]]) & LP[12]), zP(OO[LP[45]])
        }

        function MO(...OO) {
          return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = DO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
        }
        OO[LP[13]] = LP[1],
          function(...OO) {
            function DO(...OO) {
              for (PP(OO[LP[13]] = LP[2], OO[-LP[46]] = 'iABlCtrDEjXFpYGwv@c$69oxHIzJ7<V/K.{5"gL^M`,>8NZ[|aefb0unm}O#&)+?P:WQ(RhS!kT2;3qUs=4%1y_]*~d', OO[-LP[4]] = "" + (OO[LP[1]] || ""), OO[-LP[16]] = OO[-LP[4]].length, OO[LP[48]] = [], OO[LP[34]] = LP[1], OO[LP[47]] = LP[1], OO[LP[7]] = -LP[2]), OO[LP[3]] = LP[1]; OO[LP[3]] < OO[-LP[16]]; OO[LP[3]]++)
                if (OO[LP[6]] = OO[-LP[46]].indexOf(OO[-LP[4]][OO[LP[3]]]), OO[LP[6]] !== -LP[2])
                  if (OO[LP[7]] < LP[1]) OO[LP[7]] = OO[LP[6]];
                  else {
                    PP(OO[LP[7]] += OO[LP[6]] * LP[33], OO[LP[34]] |= OO[LP[7]] << OO[LP[47]], OO[LP[47]] += (OO[LP[7]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                    do {
                      PP(OO[LP[48]].push(OO[LP[34]] & LP[12]), OO[LP[34]] >>= LP[11], OO[LP[47]] -= LP[11])
                    } while (OO[LP[47]] > LP[7]);
                    OO[LP[7]] = -LP[2]
                  } return OO[LP[7]] > -LP[2] && OO[LP[48]].push((OO[LP[34]] | OO[LP[7]] << OO[LP[47]]) & LP[12]), zP(OO[LP[48]])
            }

            function MO(...OO) {
              return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = DO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
            }

            function TO(...OO) {
              for (PP(OO[LP[13]] = LP[2], OO[LP[5]] = [], OO[LP[52]] = LP[1], OO[LP[50]] = OO[LP[1]].length, OO[LP[45]] = LP[20], OO[LP[51]] = LP[20]); OO[LP[52]] < OO[LP[50]];) PP(OO[LP[45]] = OO[LP[1]].charCodeAt(OO[LP[52]]++), OO[LP[45]] >= LP[56] && OO[LP[45]] <= 56319 && OO[LP[52]] < OO[LP[50]] ? (OO[LP[51]] = OO[LP[1]].charCodeAt(OO[LP[52]]++), (64512 & OO[LP[51]]) == LP[57] ? OO[LP[5]].push(((OO[LP[45]] & LP[53]) << LP[55]) + (OO[LP[51]] & LP[53]) + LP[54]) : (OO[LP[5]].push(OO[LP[45]]), OO[LP[52]]--)) : OO[LP[5]].push(OO[LP[45]]));
              return OO[LP[5]]
            }

            function SO(...DO) {
              for (PP(DO[LP[13]] = LP[2], DO[LP[2]] = DO[LP[1]].length, DO[LP[23]] = -LP[2], DO[LP[50]] = LP[20], DO[LP[18]] = ""); ++DO[LP[23]] < DO[LP[2]];) DO[LP[50]] = DO[LP[1]][DO[LP[23]]], DO[LP[50]] > 65535 && PP(DO[LP[50]] -= LP[54], DO[LP[18]] += OO[-LP[49]](DO[LP[50]] >>> LP[55] & LP[53] | LP[56]), DO[LP[50]] = LP[57] | DO[LP[50]] & LP[53]), DO[LP[18]] += OO[-LP[49]](DO[LP[50]]);
              return DO[LP[18]]
            }

            function HO(...OO) {
              if (OO[LP[13]] = LP[2], OO[LP[1]] >= LP[56] && OO[LP[1]] <= 57343) {
                function DO(...OO) {
                  for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = 'wecaQMDFkNTtv|VC]<*i{h%n;fb"^`q_l)W6m+o>d59ZYG.317g&20,u#pj(4[BXEsU:~!@HP=K?O}xyIArJzSR$8/L', OO[LP[58]] = "" + (OO[LP[1]] || ""), OO[-LP[60]] = OO[LP[58]].length, OO[LP[45]] = [], OO[LP[34]] = LP[1], OO[-LP[63]] = LP[1], OO[-LP[62]] = -LP[2]), OO[LP[59]] = LP[1]; OO[LP[59]] < OO[-LP[60]]; OO[LP[59]]++)
                    if (OO[LP[61]] = OO[LP[2]].indexOf(OO[LP[58]][OO[LP[59]]]), OO[LP[61]] !== -LP[2])
                      if (OO[-LP[62]] < LP[1]) OO[-LP[62]] = OO[LP[61]];
                      else {
                        PP(OO[-LP[62]] += OO[LP[61]] * LP[33], OO[LP[34]] |= OO[-LP[62]] << OO[-LP[63]], OO[-LP[63]] += (OO[-LP[62]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                        do {
                          PP(OO[LP[45]].push(OO[LP[34]] & LP[12]), OO[LP[34]] >>= LP[11], OO[-LP[63]] -= LP[11])
                        } while (OO[-LP[63]] > LP[7]);
                        OO[-LP[62]] = -LP[2]
                      } return OO[-LP[62]] > -LP[2] && OO[LP[45]].push((OO[LP[34]] | OO[-LP[62]] << OO[-LP[63]]) & LP[12]), zP(OO[LP[45]])
                }

                function MO(...OO) {
                  return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = DO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
                }
                throw Error(MO(92) + MO(LP[47]) + MO(LP[79]) + OO[LP[1]].toString(LP[24]).toUpperCase() + (MO(LP[67]) + MO(96) + MO(LP[92]) + MO(LP[4])))
              }
            }

            function IO(...DO) {
              return DO[LP[13]] = LP[52], OO[-LP[49]](DO[LP[1]] >> DO[LP[2]] & LP[25] | LP[64])
            }

            function uO(...DO) {
              return DO[LP[13]] = LP[2], (4294967168 & DO[LP[1]]) == LP[1] ? OO[-LP[49]](DO[LP[1]]) : (DO[LP[2]] = "", (4294965248 & DO[LP[1]]) == LP[1] ? DO[LP[2]] = OO[-LP[49]](DO[LP[1]] >> LP[26] & LP[65] | LP[75]) : (4294901760 & DO[LP[1]]) == LP[1] ? PP(HO(DO[LP[1]]), DO[LP[2]] = OO[-LP[49]](DO[LP[1]] >> LP[28] & LP[43] | LP[82]), DO[LP[2]] += IO(DO[LP[1]], LP[26])) : (4292870144 & DO[LP[1]]) == LP[1] && PP(DO[LP[2]] = OO[-LP[49]](DO[LP[1]] >> LP[66] & LP[7] | LP[87]), DO[LP[2]] += IO(DO[LP[1]], LP[28]), DO[LP[2]] += IO(DO[LP[1]], LP[26])), DO[LP[2]] += OO[-LP[49]](DO[LP[1]] & LP[25] | LP[64]), DO[LP[2]])
            }

            function kO(...OO) {
              for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = TO(OO[LP[1]]), OO[LP[67]] = OO[LP[2]].length, OO[LP[40]] = -LP[2], OO[LP[18]] = LP[20], OO[LP[17]] = ""); ++OO[LP[40]] < OO[LP[67]];) PP(OO[LP[18]] = OO[LP[2]][OO[LP[40]]], OO[LP[17]] += uO(OO[LP[18]]));
              return OO[LP[17]]
            }

            function aO(...DO) {
              function MO(...OO) {
                for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = '^28)x?"<@AFs:Bu0MW5~KVS[eoQ9ZNrqyJTYCtf+]mGl1{I*%#jUhL3z=>$H`b6w;gR}iXa&(d!kvD|P.O_,cnE4/7p', OO[LP[52]] = "" + (OO[LP[1]] || ""), OO[LP[68]] = OO[LP[52]].length, OO[LP[45]] = [], OO[-LP[69]] = LP[1], OO[LP[70]] = LP[1], OO[LP[44]] = -LP[2]), OO[-LP[68]] = LP[1]; OO[-LP[68]] < OO[LP[68]]; OO[-LP[68]]++)
                  if (OO[LP[6]] = OO[LP[2]].indexOf(OO[LP[52]][OO[-LP[68]]]), OO[LP[6]] !== -LP[2])
                    if (OO[LP[44]] < LP[1]) OO[LP[44]] = OO[LP[6]];
                    else {
                      PP(OO[LP[44]] += OO[LP[6]] * LP[33], OO[-LP[69]] |= OO[LP[44]] << OO[LP[70]], OO[LP[70]] += (OO[LP[44]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                      do {
                        PP(OO[LP[45]].push(OO[-LP[69]] & LP[12]), OO[-LP[69]] >>= LP[11], OO[LP[70]] -= LP[11])
                      } while (OO[LP[70]] > LP[7]);
                      OO[LP[44]] = -LP[2]
                    } return OO[LP[44]] > -LP[2] && OO[LP[45]].push((OO[-LP[69]] | OO[LP[44]] << OO[LP[70]]) & LP[12]), zP(OO[LP[45]])
              }

              function TO(...OO) {
                return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = MO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
              }
              if (DO[LP[13]] = LP[1], OO[-LP[73]] >= OO[LP[14]]) {
                function SO(...OO) {
                  for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = 'K<BgTorZdX$"LU}?[(2.DJ>]b~*/8Y+lxh4^9A|G`R=;F,tW#a_SHq3zcvPp)I7emEuN5QCijOwn!:@kfVsM1y6%&{0', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[LP[0]].length, OO[LP[45]] = [], OO[LP[17]] = LP[1], OO[LP[26]] = LP[1], OO[LP[7]] = -LP[2]), OO[-LP[71]] = LP[1]; OO[-LP[71]] < OO[LP[14]]; OO[-LP[71]]++)
                    if (OO[LP[72]] = OO[LP[2]].indexOf(OO[LP[0]][OO[-LP[71]]]), OO[LP[72]] !== -LP[2])
                      if (OO[LP[7]] < LP[1]) OO[LP[7]] = OO[LP[72]];
                      else {
                        PP(OO[LP[7]] += OO[LP[72]] * LP[33], OO[LP[17]] |= OO[LP[7]] << OO[LP[26]], OO[LP[26]] += (OO[LP[7]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                        do {
                          PP(OO[LP[45]].push(OO[LP[17]] & LP[12]), OO[LP[17]] >>= LP[11], OO[LP[26]] -= LP[11])
                        } while (OO[LP[26]] > LP[7]);
                        OO[LP[7]] = -LP[2]
                      } return OO[LP[7]] > -LP[2] && OO[LP[45]].push((OO[LP[17]] | OO[LP[7]] << OO[LP[26]]) & LP[12]), zP(OO[LP[45]])
                }

                function HO(...OO) {
                  return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = SO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
                }
                throw Error(HO(99))
              }
              if (PP(DO[LP[74]] = OO[LP[45]][OO[-LP[73]]] & LP[12], OO[-LP[73]]++), (DO[LP[74]] & LP[75]) == LP[64]) return DO[LP[74]] & LP[25];
              throw Error(TO(LP[60]))
            }

            function QO(...DO) {
              function MO(...OO) {
                for (PP(OO[LP[13]] = LP[2], OO[LP[5]] = '&UgdXEs+^HJqOK{Rh)|ub~%:Tjze`k#8/pv!i95_m47PrG,fS6Y}*l3w"o$MN]LnDVcWA.a(t0yQ<2F?xBCI;Z@1=[>', OO[-LP[61]] = "" + (OO[LP[1]] || ""), OO[LP[50]] = OO[-LP[61]].length, OO[-LP[78]] = [], OO[-LP[77]] = LP[1], OO[LP[35]] = LP[1], OO[-LP[76]] = -LP[2]), OO[LP[3]] = LP[1]; OO[LP[3]] < OO[LP[50]]; OO[LP[3]]++)
                  if (OO[LP[6]] = OO[LP[5]].indexOf(OO[-LP[61]][OO[LP[3]]]), OO[LP[6]] !== -LP[2])
                    if (OO[-LP[76]] < LP[1]) OO[-LP[76]] = OO[LP[6]];
                    else {
                      PP(OO[-LP[76]] += OO[LP[6]] * LP[33], OO[-LP[77]] |= OO[-LP[76]] << OO[LP[35]], OO[LP[35]] += (OO[-LP[76]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                      do {
                        PP(OO[-LP[78]].push(OO[-LP[77]] & LP[12]), OO[-LP[77]] >>= LP[11], OO[LP[35]] -= LP[11])
                      } while (OO[LP[35]] > LP[7]);
                      OO[-LP[76]] = -LP[2]
                    } return OO[-LP[76]] > -LP[2] && OO[-LP[78]].push((OO[-LP[77]] | OO[-LP[76]] << OO[LP[35]]) & LP[12]), zP(OO[-LP[78]])
              }

              function TO(...OO) {
                return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = MO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
              }
              if (DO[LP[13]] = LP[1], PP(DO[LP[45]] = LP[20], DO[LP[33]] = LP[20], DO[-LP[88]] = LP[20], DO[LP[50]] = LP[20], DO[-LP[66]] = LP[20]), OO[-LP[73]] > OO[LP[14]]) {
                function SO(...OO) {
                  for (PP(OO[LP[13]] = LP[2], OO[LP[5]] = 'aMHmAunQBhlbjFCoeWOgZVS}idv*YLDK.1:GzpRs=E`c"_@%{0k5<Xq9)/fP$7&T8IJNr4yU2tx!;6(#,>3[+^|]?~w', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[LP[0]].length, OO[-LP[81]] = [], OO[LP[17]] = LP[1], OO[-LP[80]] = LP[1], OO[LP[7]] = -LP[2]), OO[LP[79]] = LP[1]; OO[LP[79]] < OO[LP[14]]; OO[LP[79]]++)
                    if (OO[LP[6]] = OO[LP[5]].indexOf(OO[LP[0]][OO[LP[79]]]), OO[LP[6]] !== -LP[2])
                      if (OO[LP[7]] < LP[1]) OO[LP[7]] = OO[LP[6]];
                      else {
                        PP(OO[LP[7]] += OO[LP[6]] * LP[33], OO[LP[17]] |= OO[LP[7]] << OO[-LP[80]], OO[-LP[80]] += (OO[LP[7]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                        do {
                          PP(OO[-LP[81]].push(OO[LP[17]] & LP[12]), OO[LP[17]] >>= LP[11], OO[-LP[80]] -= LP[11])
                        } while (OO[-LP[80]] > LP[7]);
                        OO[LP[7]] = -LP[2]
                      } return OO[LP[7]] > -LP[2] && OO[-LP[81]].push((OO[LP[17]] | OO[LP[7]] << OO[-LP[80]]) & LP[12]), zP(OO[-LP[81]])
                }

                function IO(...OO) {
                  return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = SO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
                }
                throw Error(IO(101))
              }
              if (OO[-LP[73]] == OO[LP[14]]) return LP[91];
              if (PP(DO[LP[45]] = OO[LP[45]][OO[-LP[73]]] & LP[12], OO[-LP[73]]++), (DO[LP[45]] & LP[64]) == LP[1]) return DO[LP[45]];
              if ((DO[LP[45]] & LP[82]) == LP[75]) {
                if (PP(DO[LP[33]] = aO(), DO[-LP[66]] = (DO[LP[45]] & LP[65]) << LP[26] | DO[LP[33]]), DO[-LP[66]] >= LP[64]) return DO[-LP[66]];
                {
                  function uO(...OO) {
                    for (PP(OO[LP[13]] = LP[2], OO[LP[84]] = 'Z>+Bf3bIt0?h<p@uX&TnS.v~QWl`gUPo2]4i:C1%_($w|k*sOd56{A}8y;,#KmF^HEz7r9JRY)aMNL!/j=xq"[DecVG', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[LP[0]].length, OO[LP[32]] = [], OO[LP[17]] = LP[1], OO[LP[35]] = LP[1], OO[LP[86]] = -LP[2]), OO[LP[83]] = LP[1]; OO[LP[83]] < OO[LP[14]]; OO[LP[83]]++)
                      if (OO[LP[85]] = OO[LP[84]].indexOf(OO[LP[0]][OO[LP[83]]]), OO[LP[85]] !== -LP[2])
                        if (OO[LP[86]] < LP[1]) OO[LP[86]] = OO[LP[85]];
                        else {
                          PP(OO[LP[86]] += OO[LP[85]] * LP[33], OO[LP[17]] |= OO[LP[86]] << OO[LP[35]], OO[LP[35]] += (OO[LP[86]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                          do {
                            PP(OO[LP[32]].push(OO[LP[17]] & LP[12]), OO[LP[17]] >>= LP[11], OO[LP[35]] -= LP[11])
                          } while (OO[LP[35]] > LP[7]);
                          OO[LP[86]] = -LP[2]
                        } return OO[LP[86]] > -LP[2] && OO[LP[32]].push((OO[LP[17]] | OO[LP[86]] << OO[LP[35]]) & LP[12]), zP(OO[LP[32]])
                  }

                  function kO(...OO) {
                    return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = uO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
                  }
                  throw Error(kO(102))
                }
              }
              if ((DO[LP[45]] & LP[87]) == LP[82]) {
                if (PP(DO[LP[33]] = aO(), DO[-LP[88]] = aO(), DO[-LP[66]] = (DO[LP[45]] & LP[43]) << LP[28] | DO[LP[33]] << LP[26] | DO[-LP[88]]), DO[-LP[66]] >= 2048) return HO(DO[-LP[66]]), DO[-LP[66]];
                {
                  function QO(...OO) {
                    for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = 'Lv=u>Q9Xk5%<aV^{}R+qe?Uzi"2Hw#]l&Ir$|xKm`PhBA(sSf3j_M!y68bpWE@4TZ0~c1Jg)7Yd/,.CDN*:On;[FGto', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[50]] = OO[LP[0]].length, OO[LP[18]] = [], OO[LP[90]] = LP[1], OO[LP[35]] = LP[1], OO[LP[89]] = -LP[2]), OO[LP[3]] = LP[1]; OO[LP[3]] < OO[LP[50]]; OO[LP[3]]++)
                      if (OO[LP[72]] = OO[LP[2]].indexOf(OO[LP[0]][OO[LP[3]]]), OO[LP[72]] !== -LP[2])
                        if (OO[LP[89]] < LP[1]) OO[LP[89]] = OO[LP[72]];
                        else {
                          PP(OO[LP[89]] += OO[LP[72]] * LP[33], OO[LP[90]] |= OO[LP[89]] << OO[LP[35]], OO[LP[35]] += (OO[LP[89]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                          do {
                            PP(OO[LP[18]].push(OO[LP[90]] & LP[12]), OO[LP[90]] >>= LP[11], OO[LP[35]] -= LP[11])
                          } while (OO[LP[35]] > LP[7]);
                          OO[LP[89]] = -LP[2]
                        } return OO[LP[89]] > -LP[2] && OO[LP[18]].push((OO[LP[90]] | OO[LP[89]] << OO[LP[35]]) & LP[12]), zP(OO[LP[18]])
                  }

                  function LO(...OO) {
                    return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = QO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
                  }
                  throw Error(LO(LP[30]))
                }
              }
              if ((248 & DO[LP[45]]) == LP[87] && (PP(DO[LP[33]] = aO(), DO[-LP[88]] = aO(), DO[LP[50]] = aO(), DO[-LP[66]] = (DO[LP[45]] & LP[7]) << LP[66] | DO[LP[33]] << LP[28] | DO[-LP[88]] << LP[26] | DO[LP[50]]), DO[-LP[66]] >= LP[54] && DO[-LP[66]] <= 1114111)) return DO[-LP[66]];
              throw Error(TO(104))
            }

            function LO(...DO) {
              for (PP(DO[LP[13]] = LP[2], OO[LP[45]] = TO(DO[LP[1]]), OO[LP[14]] = OO[LP[45]].length, OO[-LP[73]] = LP[1], DO[-LP[88]] = [], DO[LP[52]] = LP[20]);
                (DO[LP[52]] = QO()) !== LP[91];) DO[-LP[88]].push(DO[LP[52]]);
              return SO(DO[-LP[88]])
            }
            OO[LP[13]] = LP[2], OO[-LP[49]] = String.fromCharCode, PP(OO[LP[45]] = LP[20], OO[LP[14]] = LP[20], OO[-LP[73]] = LP[20]), PP(OO[LP[1]].version = MO(105), OO[LP[1]].encode = kO, OO[LP[1]].decode = LO)
          }(typeof exports === MO(106) + MO(107) ? this.utf8 = {} : exports)
      }();
      const MO = function(OO) {
          var DO;
          return {
            meta: {
              ...OO.meta,
              formatVersion: 9,
              variation: null !== (DO = OO.meta.variation) && void 0 !== DO ? DO : null
            },
            initialChunks: OO.initialChunks.map((OO => ({
              chunkPos: OO.chunkPos,
              rle: eE(OO.rle),
              sharedBlockData: WE("sharedBlockData", OO.sharedBlockData)
            }))),
            ticks: OO.ticks.map(GE),
            editState: OO.editState
          }
        }(OO[LP[1]]),
        TO = Bz(9);
      OO[LP[2]] = LP[20];
      try {
        function uO(...OO) {
          for (PP(OO[LP[13]] = LP[2], OO[LP[5]] = 'GFrKaOj;IuC2|Nqig1/JWM[f^kQv5%]#$*@{D!~=Tts9BwP8LoRzA+S_,bypUhxZ:d7e0X3?)"m(.>Yc}4<HV6nl&E`', OO[-LP[92]] = "" + (OO[LP[1]] || ""), OO[-LP[94]] = OO[-LP[92]].length, OO[LP[97]] = [], OO[LP[17]] = LP[1], OO[-LP[96]] = LP[1], OO[LP[44]] = -LP[2]), OO[LP[93]] = LP[1]; OO[LP[93]] < OO[-LP[94]]; OO[LP[93]]++)
            if (OO[-LP[95]] = OO[LP[5]].indexOf(OO[-LP[92]][OO[LP[93]]]), OO[-LP[95]] !== -LP[2])
              if (OO[LP[44]] < LP[1]) OO[LP[44]] = OO[-LP[95]];
              else {
                PP(OO[LP[44]] += OO[-LP[95]] * LP[33], OO[LP[17]] |= OO[LP[44]] << OO[-LP[96]], OO[-LP[96]] += (OO[LP[44]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                do {
                  PP(OO[LP[97]].push(OO[LP[17]] & LP[12]), OO[LP[17]] >>= LP[11], OO[-LP[96]] -= LP[11])
                } while (OO[-LP[96]] > LP[7]);
                OO[LP[44]] = -LP[2]
              } return OO[LP[44]] > -LP[2] && OO[LP[97]].push((OO[LP[17]] | OO[LP[44]] << OO[-LP[96]]) & LP[12]), zP(OO[LP[97]])
        }

        function kO(...OO) {
          return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = uO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
        }

        function aO(...OO) {
          OO[LP[13]] = LP[1]
        }
        kO(108) in EP && aO(), OO[LP[2]] = TO[kO(LP[81])](MO)
      } catch (IO) {
        function QO(...OO) {
          for (PP(OO[LP[13]] = LP[2], OO[-LP[99]] = '/=!CuI9ONo8<yq~3RvctHjh:w2,Kp{Y%*d?7[@>b`(QBf1#)"5Li4MZT.0|+k$A^JPz6DgVWXr_}nseSxU&lE]GmF;a', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[LP[0]].length, OO[LP[18]] = [], OO[LP[102]] = LP[1], OO[LP[35]] = LP[1], OO[LP[101]] = -LP[2]), OO[LP[3]] = LP[1]; OO[LP[3]] < OO[LP[14]]; OO[LP[3]]++)
            if (OO[-LP[100]] = OO[-LP[99]].indexOf(OO[LP[0]][OO[LP[3]]]), OO[-LP[100]] !== -LP[2])
              if (OO[LP[101]] < LP[1]) OO[LP[101]] = OO[-LP[100]];
              else {
                PP(OO[LP[101]] += OO[-LP[100]] * LP[33], OO[LP[102]] |= OO[LP[101]] << OO[LP[35]], OO[LP[35]] += (OO[LP[101]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                do {
                  PP(OO[LP[18]].push(OO[LP[102]] & LP[12]), OO[LP[102]] >>= LP[11], OO[LP[35]] -= LP[11])
                } while (OO[LP[35]] > LP[7]);
                OO[LP[101]] = -LP[2]
              } return OO[LP[101]] > -LP[2] && OO[LP[18]].push((OO[LP[102]] | OO[LP[101]] << OO[LP[35]]) & LP[12]), zP(OO[LP[18]])
        }

        function LO(...OO) {
          return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = QO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
        }
        throw PP(console[DO(LP[93])](MO), TO[DO(111)](MO, {
          [LO(112) + LO(113)]: (...OO) => (LO(114) + "9" in EP && function(...OO) {
            PP(OO[LP[13]] = LP[1], OO[LP[5]] = function(...OO) {
              for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = OO[LP[1]].length, OO[LP[0]] = [], OO[LP[14]] = LP[1]), OO[LP[18]] = LP[1]; OO[LP[18]] < OO[LP[2]]; OO[LP[18]]++) OO[LP[0]].push(OO[LP[18]] !== LP[1] && OO[LP[1]][OO[LP[18]]] > OO[LP[1]][OO[LP[18]] - LP[2]] ? OO[LP[0]][OO[LP[18]] - LP[2]] + LP[2] : LP[2]);
              for (OO[-LP[92]] = OO[LP[2]] - LP[2]; OO[-LP[92]] >= LP[1]; OO[-LP[92]]--) OO[-LP[92]] !== OO[LP[2]] - LP[2] && OO[LP[1]][OO[-LP[92]]] > OO[LP[1]][OO[-LP[92]] + LP[2]] && (OO[LP[0]][OO[-LP[92]]] = Math.max(OO[LP[0]][OO[-LP[92]]], OO[LP[0]][OO[-LP[92]] + LP[2]] + LP[2])), OO[LP[14]] += OO[LP[0]][OO[-LP[92]]];
              return OO[LP[14]]
            }, console.log(OO[LP[5]]))
          }(), function([OO, DO, MO], TO, SO, HO) {
            HO || (HO = function(...OO) {
              return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = SO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
            }), SO || (SO = function(...OO) {
              for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = 'khDCGUtIf0vJ.F/7q3$BS9|}j{H4MWP`x>rpynN;5dowu,Ae)QER%V2Lb#g[mTailc1KZ^6:Xs@"]O!+z(<Y*&=_8?~', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[LP[0]].length, OO[LP[18]] = [], OO[LP[34]] = LP[1], OO[LP[35]] = LP[1], OO[-LP[32]] = -LP[2]), OO[LP[3]] = LP[1]; OO[LP[3]] < OO[LP[14]]; OO[LP[3]]++)
                if (OO[-LP[31]] = OO[LP[2]].indexOf(OO[LP[0]][OO[LP[3]]]), OO[-LP[31]] !== -LP[2])
                  if (OO[-LP[32]] < LP[1]) OO[-LP[32]] = OO[-LP[31]];
                  else {
                    PP(OO[-LP[32]] += OO[-LP[31]] * LP[33], OO[LP[34]] |= OO[-LP[32]] << OO[LP[35]], OO[LP[35]] += (OO[-LP[32]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                    do {
                      PP(OO[LP[18]].push(OO[LP[34]] & LP[12]), OO[LP[34]] >>= LP[11], OO[LP[35]] -= LP[11])
                    } while (OO[LP[35]] > LP[7]);
                    OO[-LP[32]] = -LP[2]
                  } return OO[-LP[32]] > -LP[2] && OO[LP[18]].push((OO[LP[34]] | OO[-LP[32]] << OO[LP[35]]) & LP[12]), zP(OO[LP[18]])
            }), console[gP(85)]("" + OO[HO(LP[41])](".") + (HO(87) + HO(LP[37])) + MO[HO(LP[42]) + "me"] + HO(90) + DO)
          }(OO))
        })), IO
      }
      const SO = tz(9, OO[LP[2]]),
        HO = Fg[LP[103]][DO(115)](LP[18]);
      return HO[DO(116) + DO(117) + LP[104]](9), Fg[LP[103]].concat([HO, SO])
    }, DP = (...OO) => {
      OO[LP[13]] = LP[2];
      const DO = LE(OO[LP[1]]);
      if (DO[gP(118) + function(...OO) {
          return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = function(...OO) {
            for (PP(OO[LP[13]] = LP[2], OO[LP[5]] = 'qX81DowA;E#@TOdU}FGgcBLI3W20`hSn^$V"u96PN>Z.x!Js/{M_[~i|%)+:ka?mlH=tKC]fr<ezv4&y,jY(p57b*RQ', OO[LP[52]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[LP[52]].length, OO[LP[45]] = [], OO[LP[34]] = LP[1], OO[LP[35]] = LP[1], OO[LP[105]] = -LP[2]), OO[LP[11]] = LP[1]; OO[LP[11]] < OO[LP[14]]; OO[LP[11]]++)
              if (OO[LP[72]] = OO[LP[5]].indexOf(OO[LP[52]][OO[LP[11]]]), OO[LP[72]] !== -LP[2])
                if (OO[LP[105]] < LP[1]) OO[LP[105]] = OO[LP[72]];
                else {
                  PP(OO[LP[105]] += OO[LP[72]] * LP[33], OO[LP[34]] |= OO[LP[105]] << OO[LP[35]], OO[LP[35]] += (OO[LP[105]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                  do {
                    PP(OO[LP[45]].push(OO[LP[34]] & LP[12]), OO[LP[34]] >>= LP[11], OO[LP[35]] -= LP[11])
                  } while (OO[LP[35]] > LP[7]);
                  OO[LP[105]] = -LP[2]
                } return OO[LP[105]] > -LP[2] && OO[LP[45]].push((OO[LP[34]] | OO[LP[105]] << OO[LP[35]]) & LP[12]), zP(OO[LP[45]])
          }(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
        }(119)]) {
        function MO(...OO) {
          for (PP(OO[LP[13]] = LP[2], OO[LP[5]] = 'cfb,uhDL<jiv!CR0BwUmnFQ_=o4;*OlGrZa3`d.gPKN+XI@/T"A6xsE:H8&?q[y1^2J~%#tY)9MSeVkW5{}$|>7]zp(', OO[LP[105]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[LP[105]].length, OO[-LP[107]] = [], OO[LP[17]] = LP[1], OO[LP[26]] = LP[1], OO[LP[106]] = -LP[2]), OO[LP[11]] = LP[1]; OO[LP[11]] < OO[LP[14]]; OO[LP[11]]++)
            if (OO[-LP[31]] = OO[LP[5]].indexOf(OO[LP[105]][OO[LP[11]]]), OO[-LP[31]] !== -LP[2])
              if (OO[LP[106]] < LP[1]) OO[LP[106]] = OO[-LP[31]];
              else {
                PP(OO[LP[106]] += OO[-LP[31]] * LP[33], OO[LP[17]] |= OO[LP[106]] << OO[LP[26]], OO[LP[26]] += (OO[LP[106]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
                do {
                  PP(OO[-LP[107]].push(OO[LP[17]] & LP[12]), OO[LP[17]] >>= LP[11], OO[LP[26]] -= LP[11])
                } while (OO[LP[26]] > LP[7]);
                OO[LP[106]] = -LP[2]
              } return OO[LP[106]] > -LP[2] && OO[-LP[107]].push((OO[LP[17]] | OO[LP[106]] << OO[LP[26]]) & LP[12]), zP(OO[-LP[107]])
        }

        function TO(...OO) {
          return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = MO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
        }

        function SO(...OO) {
          PP(OO[LP[13]] = LP[1], OO[LP[5]] = function(DO, MO, TO) {
            return TO.length !== DO.length + MO.length ? LP[91] : OO[LP[2]](DO, MO, TO, LP[1], LP[1], LP[1], {})
          }, OO[LP[2]] = function(...DO) {
            return PP(DO[LP[13]] = LP[7], DO[LP[108]] = LP[91]), DO[LP[17]] >= DO[LP[52]].length || (DO[LP[26]]["" + DO[LP[50]] + DO[LP[18]] + DO[LP[17]]] !== LP[20] ? DO[LP[26]]["" + DO[LP[50]] + DO[LP[18]] + DO[LP[17]]] : (DO[LP[52]][DO[LP[17]]] === DO[LP[1]][DO[LP[50]]] && DO[LP[52]][DO[LP[17]]] === DO[LP[2]][DO[LP[18]]] ? DO[LP[108]] = OO[LP[2]](DO[LP[1]], DO[LP[2]], DO[LP[52]], DO[LP[50]] + LP[2], DO[LP[18]], DO[LP[17]] + LP[2], DO[LP[26]]) || OO[LP[2]](DO[LP[1]], DO[LP[2]], DO[LP[52]], DO[LP[50]], DO[LP[18]] + LP[2], DO[LP[17]] + LP[2], DO[LP[26]]) : DO[LP[52]][DO[LP[17]]] === DO[LP[1]][DO[LP[50]]] ? DO[LP[108]] = OO[LP[2]](DO[LP[1]], DO[LP[2]], DO[LP[52]], DO[LP[50]] + LP[2], DO[LP[18]], DO[LP[17]] + LP[2], DO[LP[26]]) : DO[LP[52]][DO[LP[17]]] === DO[LP[2]][DO[LP[18]]] && (DO[LP[108]] = OO[LP[2]](DO[LP[1]], DO[LP[2]], DO[LP[52]], DO[LP[50]], DO[LP[18]] + LP[2], DO[LP[17]] + LP[2], DO[LP[26]])), DO[LP[26]]["" + DO[LP[50]] + DO[LP[18]] + DO[LP[17]]] = DO[LP[108]], DO[LP[108]]))
          }, console.log(OO[LP[5]]))
        }
        return TO(120) + "L" in EP && SO(),
          function(OO) {
            var DO, MO, TO, SO, HO;
            const IO = null === (DO = OO.meta) || void 0 === DO ? void 0 : DO.formatVersion;
            if (!(0, QE.h)(IO)) throw new Error(`Unsupported recording format version: ${IO}`);
            if (!Array.isArray(OO.initialChunks) || !Array.isArray(OO.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const kO of OO.ticks)
              if (!Array.isArray(kO.structuralEvents) || !Array.isArray(kO.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const uO = {
              ...OO.meta
            };
            return uO.formatVersion = 9, (0, zD.B)(uO.variation) && delete uO.variation, {
              meta: uO,
              initialChunks: OO.initialChunks.map((OO => {
                var DO;
                return {
                  chunkPos: OO.chunkPos,
                  rle: yE(OO.rle),
                  sharedBlockData: null !== (DO = fE("sharedBlockData", OO.sharedBlockData)) && void 0 !== DO ? DO : []
                }
              })),
              ticks: OO.ticks.map(nE),
              editState: {
                cameraKeyframes: null !== (MO = null === (TO = OO.editState) || void 0 === TO ? void 0 : TO.cameraKeyframes) && void 0 !== MO ? MO : [],
                playbackMark: null !== (SO = null === (HO = OO.editState) || void 0 === HO ? void 0 : HO.playbackMark) && void 0 !== SO ? SO : null
              }
            }
          }(Bz(DO[LP[109]])[TO(121)](DO[TO(LP[102]) + TO(123)]))
      }
      throw new CE(DO[LP[109]])
    });
    var xP = MO(809);
    const XP = {
      description: "Bloxd Replay",
      accept: {
        [Bg.f]: Bg.c
      }
    };

    function pP() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, xP.d)()
    }

    function wP(OO) {
      return OO instanceof DOMException && "AbortError" === OO.name
    }
    async function CP(OO) {
      if (OO && await async function(OO) {
          const DO = {
            mode: "readwrite"
          };
          return "granted" === await OO.queryPermission(DO) || "granted" === await OO.requestPermission(DO)
        }(OO)) return OO;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, Bg.m)(),
          types: [XP]
        })
      } catch (DO) {
        if (wP(DO)) return null;
        throw DO
      }
    }
    async function ZP(OO, DO) {
      const MO = await OO.createWritable();
      await MO.write(new Blob([DO], {
        type: Bg.f
      })), await MO.close()
    }
    var KP = MO(12899);
    let UP = !1;
    async function sP(OO, DO) {
      var MO, TO;
      const {
        files: SO
      } = DO, HO = SO.replayKey();
      if (null === HO) return "none";
      if (UP) throw new Error(KP.e.saveBusy.text);
      const IO = null !== (MO = null === (TO = SO.saveRefusal) || void 0 === TO ? void 0 : TO.call(SO)) && void 0 !== MO ? MO : null;
      if (null !== IO) throw new Error(IO);
      if (!DO.pickerSupported() && !DO.downloadSupported()) throw new Error(KP.e.appCantSave.text);
      UP = !0;
      try {
        return await async function(OO, DO, MO) {
          const {
            files: TO
          } = DO, SO = () => TO.replayKey() === MO, HO = (OO, DO) => {
            SO() && TO.markSaved(OO, DO)
          };
          let IO = null;
          if (DO.pickerSupported()) {
            try {
              if (IO = await DO.chooseFile(OO ? null : TO.fileHandle()), null === IO) return "WO"
            } catch (kO) {
              DO.onFallback(kO)
            }
            if (!SO()) throw new Error(KP.e.saveClosed.text)
          }
          const uO = await TO.encode();
          if (null === uO) {
            if (null !== IO) throw new Error(KP.e.saveClosed.text);
            return "none"
          }
          if (null !== IO) try {
            return await DO.write(IO, uO), HO(IO), "written"
          } catch (kO) {
            DO.onFallback(kO)
          }
          return HO(null, DO.download(uO)), "downloaded"
        }(OO, DO, HO)
      } finally {
        UP = !1
      }
    }
    var AP = MO(42394),
      RP = MO(12892);
    const jP = [1, 2, 4, 8, 16, 32, 64];

    function eP(OO, DO) {
      return Math.max(0, Math.min(OO, DO))
    }

    function yP(OO, DO, MO) {
      return MO <= DO ? 0 : (OO - DO) / (MO - DO) * 100
    }

    function iP(OO, DO, MO) {
      const TO = MO - DO;
      return Math.round(DO + OO / 100 * TO)
    }

    function YP(OO, DO) {
      const MO = Math.floor(OO / DO / 60),
        TO = Math.floor(OO / DO % 60),
        SO = OO % DO;
      return `${MO.toString().padStart(2,"0")}:${TO.toString().padStart(2,"0")}:${SO.toString().padStart(2,"0")}`
    }

    function WP(OO) {
      return Number.isInteger(OO) || jP.includes(OO) ? `${Math.round(OO)}\xd7` : `${OO.toFixed(1)}\xd7`
    }

    function fP(OO, DO) {
      const MO = jP.indexOf(OO);
      if (-1 !== MO) return "in" === DO ? jP[Math.min(MO + 1, jP.length - 1)] : jP[Math.max(MO - 1, 0)];
      if ("in" === DO) {
        for (const DO of jP)
          if (DO >= OO) return DO;
        return OO
      }
      for (let TO = jP.length - 1; TO >= 0; TO--)
        if (jP[TO] <= OO) return jP[TO];
      return jP[0]
    }

    function NP(OO, DO) {
      const MO = DO.getBoundingClientRect();
      if (MO.width <= 0) return 0;
      const TO = (OO - MO.left) / MO.width * 100;
      return Math.max(0, Math.min(100, TO))
    }

    function lP(OO, DO) {
      return DO <= 0 ? 0 : OO / DO * 100
    }

    function dP(OO, DO, MO) {
      const TO = [];
      let SO = Math.ceil(OO / MO) * MO;
      for (; SO <= DO;) TO.push(SO), SO += MO;
      return TO
    }
    var qP = MO(42397);
    const hP = [{
        label: "Linear",
        easing: qP.n
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: qP.g
      }, {
        label: "Ease Out",
        easing: qP.k
      }, {
        label: "Ease In Out",
        easing: qP.e
      }],
      rP = 200,
      cP = 150;

    function JP(OO) {
      const DO = OO => Number(OO.toFixed(3)).toString();
      return `cubic-bezier(${DO(OO[0])}, ${DO(OO[1])}, ${DO(OO[2])}, ${DO(OO[3])})`
    }

    function BP(OO, DO) {
      return {
        cx: 25 + OO * cP,
        cy: 25 + (1 - DO) * cP
      }
    }

    function mP(OO, DO, MO) {
      const TO = OO - MO.left,
        SO = DO - MO.top;
      return {
        x: FO.e.clamp((TO - 25) / cP, 0, 1),
        y: FO.e.clamp(1 - (SO - 25) / cP, -1, 2)
      }
    }

    function FP(OO, DO, MO, TO, SO) {
      return {
        x: (0, qP.t)(OO, MO, SO),
        y: (0, qP.t)(DO, TO, SO)
      }
    }
    const tP = (0, SO.memo)((function(OO) {
        let {
          value: DO,
          onChange: MO
        } = OO;
        const TO = (0, SO.useRef)(null),
          HO = (0, SO.useRef)(null),
          [IO, uO] = (0, SO.useState)(null),
          kO = (0, SO.useCallback)((() => {
            const OO = TO.current;
            if (!OO) return;
            const MO = OO.getContext("2d");
            if (!MO) return;
            const SO = window.devicePixelRatio || 1;
            OO.width = rP * SO, OO.height = rP * SO, MO.setTransform(SO, 0, 0, SO, 0, 0), MO.clearRect(0, 0, rP, rP), MO.fillStyle = "rgba(38, 52, 93, 0.85)", MO.fillRect(0, 0, rP, rP), MO.beginPath();
            const HO = BP(0, 0),
              uO = BP(1, 1);
            MO.moveTo(HO.cx, HO.cy), MO.lineTo(uO.cx, uO.cy), MO.strokeStyle = "rgba(164, 164, 164, 0.35)", MO.setLineDash([3, 3]), MO.stroke(), MO.setLineDash([]);
            const [kO, aO, QO, LO] = DO, gO = BP(kO, aO), zO = BP(QO, LO);
            MO.strokeStyle = "rgba(252, 211, 115, 0.55)", MO.lineWidth = 1.5, MO.beginPath(), MO.moveTo(HO.cx, HO.cy), MO.lineTo(gO.cx, gO.cy), MO.moveTo(uO.cx, uO.cy), MO.lineTo(zO.cx, zO.cy), MO.stroke(), MO.strokeStyle = "#fcd373", MO.lineWidth = 2, MO.beginPath();
            for (let DO = 0; DO <= 50; DO++) {
              const OO = FP(kO, aO, QO, LO, DO / 50),
                TO = BP(OO.x, OO.y);
              0 === DO ? MO.moveTo(TO.cx, TO.cy) : MO.lineTo(TO.cx, TO.cy)
            }
            MO.stroke();
            const EO = (OO, DO, TO) => {
              MO.beginPath(), MO.arc(OO, DO, TO ? 6 : 5, 0, 2 * Math.PI), MO.fillStyle = TO ? "#ffb914" : "#fcd373", MO.fill(), MO.strokeStyle = "#1a1f2e", MO.lineWidth = 1.5, MO.stroke()
            };
            EO(gO.cx, gO.cy, "p1" === IO), EO(zO.cx, zO.cy, "p2" === IO)
          }), [IO, DO]);
        (0, SO.useEffect)((() => {
          kO()
        }), [kO]);
        const aO = (0, SO.useCallback)(((OO, SO) => {
            const IO = TO.current,
              uO = HO.current;
            if (!IO || !uO) return;
            const kO = IO.getBoundingClientRect(),
              {
                x: aO,
                y: QO
              } = mP(OO, SO, kO);
            MO("p1" === uO ? [aO, QO, DO[2], DO[3]] : [DO[0], DO[1], aO, QO])
          }), [MO, DO]),
          LO = (0, SO.useCallback)((OO => {
            const MO = TO.current;
            if (!MO) return;
            const SO = MO.getBoundingClientRect();
            let {
              x: IO,
              y: kO
            } = mP(OO.clientX, OO.clientY, SO);
            IO = FO.e.clamp(IO, 0, 1), kO = FO.e.clamp(kO, 0, 1);
            const [QO, LO, gO, zO] = DO.map((OO => FO.e.clamp(OO, 0, 1))), EO = Math.hypot(IO - QO, kO - LO), PO = Math.hypot(IO - gO, kO - zO), xO = EO <= PO ? "p1" : "p2";
            ("p1" === xO ? EO : PO) > .12 || (HO.current = xO, uO(xO), MO.setPointerCapture(OO.pointerId), aO(OO.clientX, OO.clientY))
          }), [aO, DO]),
          gO = (0, SO.useCallback)((OO => {
            HO.current && aO(OO.clientX, OO.clientY)
          }), [aO]),
          zO = (0, SO.useCallback)((OO => {
            HO.current = null, uO(null), OO.currentTarget.hasPointerCapture(OO.pointerId) && OO.currentTarget.releasePointerCapture(OO.pointerId)
          }), []);
        return (0, QO.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, QO.jsx)("canvas", {
            ref: TO,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: rP,
              height: rP
            },
            onPointerDown: LO,
            onPointerMove: gO,
            onPointerUp: zO,
            onPointerCancel: zO
          }), (0, QO.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: JP(DO)
          })]
        })
      })),
      oP = 12;

    function vP(OO) {
      return {
        left: OO.left + OO.width / 2,
        top: OO.top - 8
      }
    }

    function VP(OO, DO) {
      const [MO, TO] = (0, SO.useState)(null);
      return (0, SO.useLayoutEffect)((() => {
        const MO = OO.current;
        if (!MO) return;
        const {
          width: SO,
          height: HO
        } = MO.getBoundingClientRect();
        TO(function(OO, DO, MO) {
          const TO = window.innerWidth,
            SO = window.innerHeight,
            HO = DO / 2;
          let IO = OO.left + OO.width / 2;
          IO = Math.max(oP + HO, Math.min(IO, TO - oP - HO));
          const uO = OO.top - 8 - oP,
            kO = SO - OO.bottom - 8 - oP,
            aO = uO < MO && kO >= uO;
          let QO;
          aO ? (QO = OO.bottom + 8, QO + MO > SO - oP && (QO = SO - oP - MO), QO = Math.max(oP, QO)) : (QO = OO.top - 8, QO - MO < oP && (QO = oP + MO));
          return {
            left: IO,
            top: QO,
            placeBelow: aO
          }
        }(DO, SO, HO))
      }), [DO, OO]), MO
    }

    function bP(OO, DO, MO) {
      (0, SO.useEffect)((() => (0, ga.b)("pointerdown", (TO => {
        var SO, HO;
        const IO = TO.target;
        IO instanceof Node && (null !== (SO = OO.current) && void 0 !== SO && SO.contains(IO) || null !== MO && void 0 !== MO && null !== (HO = MO.current) && void 0 !== HO && HO.contains(IO) || (0, kM.k)(IO) || DO())
      }))), [MO, DO, OO])
    }

    function GP(OO) {
      let {
        label: DO,
        value: MO,
        onChange: TO
      } = OO;
      return (0, QO.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, QO.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: DO
        }), (0, QO.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((OO, DO) => (0, QO.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, QO.jsx)("span", {
              children: OO
            }), (0, QO.jsx)("input", {
              type: "number",
              step: "any",
              value: MO[DO],
              onChange: OO => {
                const SO = Number.parseFloat(OO.target.value);
                if (Number.isNaN(SO)) return;
                const HO = [MO[0], MO[1], MO[2]];
                HO[DO] = SO, TO(HO)
              }
            })]
          }, OO)))
        })]
      })
    }
    const nP = (0, SO.memo)((function(OO) {
        var DO, MO, TO;
        let {
          keyframe: HO,
          anchor: uO,
          hasOutgoingSegment: kO,
          onClose: aO,
          onApply: LO,
          onDelete: gO,
          onUseCurrentCamera: zO
        } = OO;
        const EO = (0, SO.useRef)(null),
          PO = VP(EO, uO.rect),
          [xO, XO] = (0, SO.useState)((() => [HO.position[0], HO.position[1], HO.position[2]])),
          [pO, wO] = (0, SO.useState)((() => [HO.direction[0], HO.direction[1], HO.direction[2]])),
          [CO, ZO] = (0, SO.useState)((() => HO.easing));
        (0, SO.useEffect)((() => {
          XO([HO.position[0], HO.position[1], HO.position[2]]), wO([HO.direction[0], HO.direction[1], HO.direction[2]]), ZO(HO.easing)
        }), [HO]), bP(EO, aO);
        const KO = (0, SO.useCallback)((() => {
            LO({
              fL: HO.fL,
              position: xO,
              direction: pO,
              easing: CO
            }), aO()
          }), [pO, CO, HO.fL, LO, aO, xO]),
          UO = (0, SO.useCallback)((() => {
            gO(HO.fL), aO()
          }), [HO.fL, gO, aO]),
          sO = (0, SO.useCallback)((() => {
            const OO = zO();
            OO && (XO([OO.position[0], OO.position[1], OO.position[2]]), wO([OO.direction[0], OO.direction[1], OO.direction[2]]))
          }), [zO]),
          AO = vP(uO.rect);
        return (0, QO.jsxs)(CS.b, {
          level: 3,
          ref: EO,
          className: IO()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (DO = null === PO || void 0 === PO ? void 0 : PO.placeBelow) && void 0 !== DO && DO,
            Positioned: null !== PO
          }),
          style: {
            left: `${null!==(MO=null===PO||void 0===PO?void 0:PO.left)&&void 0!==MO?MO:AO.left}px`,
            top: `${null!==(TO=null===PO||void 0===PO?void 0:PO.top)&&void 0!==TO?TO:AO.top}px`
          },
          onPointerDown: OO => {
            OO.stopPropagation()
          },
          children: [(0, QO.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, QO.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, QO.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", uO.fL]
            })]
          }), (0, QO.jsx)(GP, {
            label: "Position",
            value: xO,
            onChange: XO
          }), (0, QO.jsx)(GP, {
            label: "Direction",
            value: pO,
            onChange: wO
          }), kO && (0, QO.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, QO.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, QO.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: hP.map((OO => {
                const DO = (MO = CO, TO = OO.easing, MO[0] === TO[0] && MO[1] === TO[1] && MO[2] === TO[2] && MO[3] === TO[3]);
                var MO, TO;
                return (0, QO.jsx)(KS.X, {
                  className: IO()("ReplayKeyframePopoverPreset", {
                    Active: DO
                  }),
                  onClick: () => {
                    ZO(OO.easing)
                  },
                  children: OO.label
                }, OO.label)
              }))
            }), (0, QO.jsx)(tP, {
              value: CO,
              onChange: ZO
            })]
          }), (0, QO.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, QO.jsx)(KS.f, {
              className: "ReplayViewerCompactButton",
              onClick: sO,
              children: "Use current view"
            }), (0, QO.jsx)(KS.m, {
              className: "ReplayViewerCompactButton",
              onClick: KO,
              children: "Apply"
            }), (0, QO.jsx)(KS.R, {
              className: "ReplayViewerCompactButton",
              onClick: UO,
              children: "Delete"
            })]
          })]
        })
      })),
      Ox = (0, SO.memo)((function(OO) {
        var DO, MO, TO;
        let {
          anchor: HO,
          hasPlaybackMark: uO,
          onClose: kO,
          onMark: aO,
          onZoom: LO,
          onCrop: gO,
          onDeleteKeyframes: zO,
          onClearMark: EO
        } = OO;
        const PO = (0, SO.useRef)(null),
          xO = VP(PO, HO.rect),
          XO = vP(HO.rect),
          pO = {
            startTick: HO.startTick,
            endTick: HO.endTick
          },
          wO = HO.endTick > HO.startTick;
        return bP(PO, kO), (0, QO.jsx)(CS.b, {
          level: 3,
          ref: PO,
          className: IO()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (DO = null === xO || void 0 === xO ? void 0 : xO.placeBelow) && void 0 !== DO && DO,
            Positioned: null !== xO
          }),
          style: {
            left: `${null!==(MO=null===xO||void 0===xO?void 0:xO.left)&&void 0!==MO?MO:XO.left}px`,
            top: `${null!==(TO=null===xO||void 0===xO?void 0:xO.top)&&void 0!==TO?TO:XO.top}px`
          },
          onPointerDown: OO => {
            OO.stopPropagation()
          },
          children: (0, QO.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, QO.jsx)(KS.m, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                aO(pO)
              },
              disabled: !wO,
              children: (0, QO.jsx)("span", {
                children: " Play range "
              })
            }), (0, QO.jsx)(KS.f, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                LO(pO)
              },
              children: (0, QO.jsx)("span", {
                children: " Zoom "
              })
            }), (0, QO.jsx)(KS.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                gO(pO)
              },
              disabled: !wO,
              children: (0, QO.jsx)("span", {
                children: " Crop "
              })
            }), (0, QO.jsx)(KS.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                zO(pO)
              },
              children: (0, QO.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), uO && (0, QO.jsx)(KS.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                EO()
              },
              children: (0, QO.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var Dx = MO(4987);

    function Mx(OO) {
      OO.stopPropagation()
    }

    function Tx(OO) {
      let {
        cluster: DO,
        Sg: MO,
        onSeek: TO
      } = OO;
      const [SO] = DO.markers, HO = DO.markers.length, IO = DO.markers.every((OO => OO.tone === SO.tone));
      return (0, QO.jsx)(lO.d, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, QO.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: DO.markers.map(((OO, DO) => (0, QO.jsxs)("div", {
            children: [(0, QO.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: YP(OO.fL, MO)
            }), " ", OO.label]
          }, DO)))
        }),
        children: (0, QO.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": IO ? SO.tone : "neutral",
          style: {
            left: `${DO.left}%`
          },
          onPointerDown: Mx,
          onClick: () => {
            TO(SO.fL)
          },
          "aria-label": 1 === HO ? SO.label : `${HO} moments, the first: ${SO.label}`,
          children: 1 === HO ? (0, QO.jsx)(dO.b, {
            name: SO.icon
          }) : HO
        })
      })
    }
    const Sx = (0, SO.memo)((function(OO) {
        let {
          moments: DO,
          viewStart: MO,
          viewEnd: TO,
          Sg: HO,
          onSeekMoment: IO
        } = OO;
        const uO = (0, SO.useRef)(null),
          [kO, aO] = (0, SO.useState)({
            track: 0,
            marker: 0
          });
        (0, SO.useEffect)((() => {
          const OO = uO.current,
            DO = () => {
              aO({
                track: OO.clientWidth,
                marker: parseFloat(getComputedStyle(OO).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            MO = new ResizeObserver(DO);
          MO.observe(OO), window.addEventListener("resize", DO);
          const TO = window.matchMedia("(pointer: coarse)");
          return TO.addEventListener("change", DO), () => {
            MO.disconnect(), window.removeEventListener("resize", DO), TO.removeEventListener("change", DO)
          }
        }), []);
        const LO = (0, SO.useMemo)((() => kO.track > 0 ? function(OO, DO, MO, TO, SO) {
          const HO = [];
          for (const IO of OO) {
            const OO = yP(IO.fL, DO, MO),
              uO = HO[HO.length - 1];
            void 0 !== uO && (OO - uO.left) / 100 * TO < SO ? uO.markers.push(IO) : HO.push({
              left: OO,
              markers: [IO]
            })
          }
          return HO.flatMap((OO => {
            const TO = OO.markers.filter((OO => OO.fL >= DO)),
              SO = 0 === TO.length ? -1 : yP(TO[0].fL, DO, MO);
            return SO >= 0 && SO <= 100 ? [{
              left: SO,
              markers: TO
            }] : []
          }))
        }(DO.markers, MO, TO, kO.track, kO.marker) : []), [DO.markers, TO, MO, kO]);
        return (0, QO.jsx)("div", {
          ref: uO,
          className: "ReplayTimelineMoments",
          children: LO.map((OO => (0, QO.jsx)(Tx, {
            cluster: OO,
            Sg: HO,
            onSeek: IO
          }, OO.markers[0].fL)))
        })
      })),
      Hx = (0, SO.memo)((function(OO) {
        let {
          moments: DO
        } = OO;
        return null === DO.followed ? null : (0, QO.jsx)(Dx.c, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, QO.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: DO.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: DO.scope,
          onChange: DO.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      Ix = (0, SO.memo)((function(OO) {
        var DO, MO;
        let {
          maxTick: TO,
          displayTick: HO,
          Sg: uO,
          cameraKeyframes: kO,
          playbackMark: aO,
          moments: LO,
          onSeek: gO,
          onPause: zO,
          onScrubTickChange: EO,
          onMoveCameraKeyframe: PO,
          onUpdateCameraKeyframe: xO,
          onDeleteCameraKeyframe: XO,
          onUseCurrentCamera: pO,
          onMarkRange: wO,
          onCropRange: CO,
          onDeleteKeyframesInRange: ZO,
          onClearMark: KO,
          zoomLevel: UO,
          onZoomLevelChange: sO
        } = OO;
        const AO = (0, SO.useRef)(null),
          RO = (0, SO.useRef)(null),
          jO = (0, SO.useRef)(!1),
          eO = (0, SO.useRef)(!1),
          yO = (0, SO.useRef)(UO),
          iO = (0, SO.useRef)(null),
          YO = (0, SO.useRef)(null),
          WO = (0, SO.useRef)(null),
          fO = (0, SO.useRef)(null),
          [NO, lO] = (0, SO.useState)(null),
          [dO, qO] = (0, SO.useState)(HO),
          [hO, rO] = (0, SO.useState)(null),
          [cO, JO] = (0, SO.useState)(null),
          [BO, mO] = (0, SO.useState)(null),
          [FO, tO] = (0, SO.useState)(null),
          oO = (0, SO.useMemo)((() => kO.map((OO => OO.fL))), [kO]),
          vO = null !== NO && void 0 !== NO ? NO : HO,
          {
            viewStart: VO,
            viewEnd: bO
          } = (0, SO.useMemo)((() => function(OO) {
            const DO = OO.maxTick + 1,
              MO = Math.max(1, Math.ceil(DO / OO.zoomLevel)),
              TO = Math.floor(MO / 2);
            let SO = OO.centerTick - TO;
            return SO = Math.max(0, Math.min(SO, OO.maxTick - MO + 1)), {
              viewStart: SO,
              viewEnd: Math.min(OO.maxTick, SO + MO - 1)
            }
          }({
            maxTick: TO,
            zoomLevel: UO,
            centerTick: dO
          })), [TO, UO, dO]);
        (0, SO.useEffect)((() => {
          if (null !== NO || null !== YO.current || null !== WO.current || null !== fO.current) return;
          if (jO.current) return void(jO.current = !1);
          if (eO.current) return void(eO.current = !1);
          const OO = yO.current !== UO;
          yO.current = UO, OO && qO(HO)
        }), [UO, HO, NO]);
        const GO = (0, SO.useCallback)((OO => {
            let DO = eP(OO, TO);
            return aO && (DO = Math.max(aO.inTick, Math.min(DO, aO.outTick))), DO
          }), [TO, aO]),
          nO = (0, SO.useCallback)((OO => {
            var DO;
            const MO = function(OO, DO, MO, TO) {
              const SO = null !== MO && (OO < MO.inTick || OO > MO.outTick),
                HO = null !== MO && null !== TO && MO.inTick === TO.inTick && MO.outTick === TO.outTick;
              return {
                fL: Math.max(0, OO - 3 * DO),
                clearMark: SO && HO,
                pastMark: SO && !HO
              }
            }(OO, uO, aO, null !== (DO = null === LO || void 0 === LO ? void 0 : LO.gameMark) && void 0 !== DO ? DO : null);
            MO.clearMark && KO(), MO.pastMark ? (zO(), gO(MO.fL, {
              ignorePlaybackMark: !0
            })) : gO(MO.fL)
          }), [null === LO || void 0 === LO ? void 0 : LO.gameMark, KO, zO, gO, aO, uO]),
          OD = (0, SO.useCallback)(((OO, DO) => {
            const MO = GO(OO);
            gO(MO), DO && qO(MO)
          }), [GO, gO]),
          DD = (0, SO.useCallback)(((OO, DO) => {
            const MO = GO(OO);
            lO(MO), EO(MO), OD(MO, DO)
          }), [GO, OD, EO]),
          MD = (0, SO.useCallback)((() => {
            lO((OO => (null !== OO && qO(OO), null))), EO(null)
          }), [EO]),
          TD = (0, SO.useCallback)((() => {
            mO(null), tO(null)
          }), []),
          SD = (0, SO.useCallback)((OO => {
            const DO = AO.current;
            if (!DO) return 0;
            return eP(iP(NP(OO, DO), VO, bO), TO)
          }), [TO, bO, VO]),
          HD = (0, SO.useCallback)((OO => {
            const DO = RO.current;
            if (!DO) return 0;
            return eP(iP(NP(OO, DO), 0, TO), TO)
          }), [TO]),
          ID = (0, SO.useMemo)((() => {
            if (!hO) return [...oO];
            const OO = oO.filter((OO => OO !== hO.fromTick));
            return OO.push(hO.previewTick), OO.sort(((OO, DO) => OO - DO)), OO
          }), [oO, hO]),
          uD = (0, SO.useMemo)((() => {
            var OO;
            return cO && null !== (OO = kO.find((OO => OO.fL === cO.fL))) && void 0 !== OO ? OO : null
          }), [kO, cO]),
          kD = (0, SO.useMemo)((() => !!uD && kO.some((OO => OO.fL > uD.fL))), [kO, uD]);
        (0, SO.useEffect)((() => {
          cO && !uD && JO(null)
        }), [cO, uD]), (0, SO.useEffect)((() => {
          if (!FO) return () => {};
          const OO = OO => {
            "Escape" === OO.key && TD()
          };
          return window.addEventListener("keydown", OO), () => {
            window.removeEventListener("keydown", OO)
          }
        }), [TD, FO]);
        const aD = (0, SO.useCallback)(((OO, DO) => {
            TD(), zO(), gO(OO, {
              ignorePlaybackMark: !0
            }), JO({
              fL: OO,
              rect: DO.getBoundingClientRect()
            })
          }), [TD, zO, gO]),
          QD = (0, SO.useCallback)(((OO, DO) => MO => {
            0 === MO.button && (MO.stopPropagation(), JO(null), TD(), zO(), iO.current = {
              fromTick: OO,
              startX: MO.clientX,
              startY: MO.clientY,
              didDrag: !1,
              track: DO
            }, rO({
              fromTick: OO,
              previewTick: OO,
              track: DO
            }), MO.currentTarget.setPointerCapture(MO.pointerId))
          }), [TD, zO]),
          LD = (0, SO.useCallback)((OO => {
            if (!hO) return;
            OO.stopPropagation();
            const DO = iO.current;
            if (DO && !DO.didDrag) {
              const MO = OO.clientX - DO.startX,
                TO = OO.clientY - DO.startY;
              Math.hypot(MO, TO) > 5 && (DO.didDrag = !0)
            }
            const MO = "detail" === hO.track ? SD(OO.clientX) : HD(OO.clientX);
            MO !== hO.previewTick && rO({
              ...hO,
              previewTick: MO
            })
          }), [hO, SD, HD]),
          gD = (0, SO.useCallback)((OO => {
            if (!hO) return;
            OO.stopPropagation();
            const DO = iO.current,
              MO = "detail" === hO.track ? SD(OO.clientX) : HD(OO.clientX);
            DO && !DO.didDrag ? aD(DO.fromTick, OO.currentTarget) : MO !== hO.fromTick && PO(hO.fromTick, MO), rO(null), iO.current = null, OO.currentTarget.releasePointerCapture(OO.pointerId)
          }), [hO, PO, aD, SD, HD]),
          zD = (0, SO.useCallback)((OO => {
            if (0 !== OO.button) return;
            JO(null), zO();
            const DO = SD(OO.clientX);
            YO.current = {
              pointerId: OO.pointerId,
              startX: OO.clientX,
              startY: OO.clientY,
              startTick: DO,
              currentTick: DO,
              didSelect: !1
            }, mO(null), tO(null), OO.currentTarget.setPointerCapture(OO.pointerId)
          }), [zO, SD]),
          ED = (0, SO.useCallback)((OO => {
            const DO = YO.current;
            if (!DO || DO.pointerId !== OO.pointerId) return;
            const MO = SD(OO.clientX);
            if (DO.currentTick = MO, !DO.didSelect) {
              const MO = OO.clientX - DO.startX,
                TO = OO.clientY - DO.startY;
              if (Math.hypot(MO, TO) <= 5) return;
              DO.didSelect = !0
            }
            const TO = Math.min(DO.startTick, MO),
              SO = Math.max(DO.startTick, MO);
            mO({
              startTick: TO,
              endTick: SO
            })
          }), [SD]),
          PD = (0, SO.useCallback)((OO => {
            const DO = YO.current;
            if (!DO || DO.pointerId !== OO.pointerId) return;
            if (YO.current = null, OO.currentTarget.releasePointerCapture(OO.pointerId), !DO.didSelect) return TD(), void OD(DO.startTick, !0);
            const MO = SD(OO.clientX),
              TO = Math.min(DO.startTick, MO),
              SO = Math.max(DO.startTick, MO),
              HO = {
                startTick: TO,
                endTick: SO
              };
            mO(HO);
            const IO = AO.current;
            if (!IO) return;
            const uO = IO.getBoundingClientRect(),
              kO = yP(TO, VO, bO) / 100,
              aO = yP(SO, VO, bO) / 100,
              QO = uO.left + kO * uO.width,
              LO = uO.left + aO * uO.width;
            tO({
              ...HO,
              rect: new DOMRect(QO, uO.top, Math.max(LO - QO, 1), uO.height)
            })
          }), [TD, OD, SD, bO, VO]),
          xD = (0, SO.useCallback)((OO => DO => {
            if (0 !== DO.button) return;
            DO.stopPropagation(), JO(null), TD(), zO(), WO.current = {
              pointerId: DO.pointerId,
              track: OO
            }, DO.currentTarget.setPointerCapture(DO.pointerId);
            const MO = "detail" === OO ? SD(DO.clientX) : HD(DO.clientX);
            DD(MO, !1)
          }), [TD, zO, DD, SD, HD]),
          XD = (0, SO.useCallback)((OO => {
            const DO = WO.current;
            if (!DO || DO.pointerId !== OO.pointerId) return;
            OO.stopPropagation();
            const MO = "detail" === DO.track ? SD(OO.clientX) : HD(OO.clientX);
            DD(MO, !1)
          }), [DD, SD, HD]),
          pD = (0, SO.useCallback)((OO => {
            const DO = WO.current;
            DO && DO.pointerId === OO.pointerId && (OO.stopPropagation(), WO.current = null, OO.currentTarget.releasePointerCapture(OO.pointerId), MD())
          }), [MD]),
          wD = (0, SO.useCallback)((OO => {
            0 === OO.button && (TD(), zO(), fO.current = {
              pointerId: OO.pointerId
            }, OO.currentTarget.setPointerCapture(OO.pointerId), DD(HD(OO.clientX), !0))
          }), [TD, zO, DD, HD]),
          CD = (0, SO.useCallback)((OO => {
            const DO = fO.current;
            DO && DO.pointerId === OO.pointerId && DD(HD(OO.clientX), !0)
          }), [DD, HD]),
          ZD = (0, SO.useCallback)((OO => {
            const DO = fO.current;
            DO && DO.pointerId === OO.pointerId && (fO.current = null, OO.currentTarget.releasePointerCapture(OO.pointerId), MD())
          }), [MD]),
          KD = (0, SO.useCallback)((OO => {
            const DO = Math.max(1, OO.endTick - OO.startTick + 1),
              MO = TO + 1,
              SO = MO / DO,
              HO = Math.max(1, Math.ceil(MO / SO)),
              IO = OO.startTick + Math.floor((HO - 1) / 2);
            eO.current = !0, yO.current = SO, qO(eP(IO, TO)), sO(SO), TD()
          }), [TD, TO, sO]),
          UD = (0, SO.useCallback)((OO => {
            wO(OO), TD()
          }), [TD, wO]),
          sD = (0, SO.useCallback)((OO => {
            CO(OO), TD()
          }), [TD, CO]),
          AD = (0, SO.useCallback)((OO => {
            ZO(OO), TD()
          }), [TD, ZO]),
          RD = (0, SO.useCallback)((() => {
            KO(), TD()
          }), [TD, KO]);
        (0, SO.useEffect)((() => {
          const OO = AO.current;
          if (!OO) return () => {};
          const DO = DO => {
            DO.preventDefault();
            const MO = eP(iP(NP(DO.clientX, OO), VO, bO), TO),
              SO = DO.deltaY < 0 ? "in" : "out",
              HO = fP(UO, SO);
            HO !== UO && (jO.current = !0, qO(MO), sO(HO))
          };
          return OO.addEventListener("wheel", DO, {
            passive: !1
          }), () => {
            OO.removeEventListener("wheel", DO)
          }
        }), [TO, sO, bO, VO, UO]);
        const jD = yP(vO, VO, bO),
          eD = lP(vO, TO),
          yD = lP(VO, TO),
          iD = TO > 0 ? lP(bO, TO) : 100,
          YD = null !== aO,
          WD = null !== (DO = null === aO || void 0 === aO ? void 0 : aO.inTick) && void 0 !== DO ? DO : 0,
          fD = null !== (MO = null === aO || void 0 === aO ? void 0 : aO.outTick) && void 0 !== MO ? MO : TO,
          ND = lP(WD, TO),
          lD = Math.max(lP(fD, TO) - ND, 0),
          dD = yP(Math.max(WD, VO), VO, bO),
          qD = yP(Math.min(fD, bO), VO, bO),
          hD = Math.max(qD - dD, 0),
          rD = YD && fD >= VO && WD <= bO,
          cD = yP(WD, VO, bO),
          JD = yP(fD, VO, bO),
          BD = YD && WD >= VO && WD <= bO,
          mD = YD && fD >= VO && fD <= bO,
          FD = lP(WD, TO),
          tD = lP(fD, TO),
          oD = null !== BO && void 0 !== BO ? BO : FO ? {
            startTick: FO.startTick,
            endTick: FO.endTick
          } : null,
          vD = oD ? yP(Math.max(oD.startTick, VO), VO, bO) : 0,
          VD = oD ? yP(Math.min(oD.endTick, bO), VO, bO) : 0,
          bD = Math.max(VD - vD, 0),
          GD = null !== oD && oD.endTick >= VO && oD.startTick <= bO,
          nD = (0, SO.useMemo)((() => dP(0, TO, uO)), [TO, uO]),
          OM = (0, SO.useMemo)((() => dP(VO, bO, uO)), [VO, bO, uO]),
          DM = (0, SO.useMemo)((() => ID.filter((OO => OO >= VO && OO <= bO))), [ID, bO, VO]),
          MM = (0, SO.useCallback)(((OO, DO, MO) => {
            const SO = "detail" === DO ? yP(OO, VO, bO) : lP(OO, TO),
              HO = null !== hO && MO === hO.fromTick,
              uO = null !== cO && cO.fL === MO;
            return (0, QO.jsx)("button", {
              type: "button",
              className: IO()("ReplayTimelineCameraKeyframeMarker", "detail" === DO ? "Detail" : "Overview", {
                Dragging: HO,
                Selected: uO
              }),
              style: {
                left: `${SO}%`
              },
              onPointerDown: QD(MO, DO),
              onPointerMove: LD,
              onPointerUp: gD,
              onPointerCancel: gD,
              "aria-label": `Camera keyframe at tick ${MO}`
            }, `cam-${DO}-${MO}`)
          }), [QD, cO, gD, hO, TO, LD, bO, VO]),
          TM = (0, SO.useCallback)((OO => hO && OO === hO.previewTick ? hO.fromTick : OO), [hO]);
        return TO <= 0 ? null : (0, QO.jsxs)("div", {
          className: "ReplayTimeline",
          children: [cO && uD && (0, VI.createPortal)((0, QO.jsx)(nP, {
            keyframe: uD,
            anchor: cO,
            hasOutgoingSegment: kD,
            onClose: () => {
              JO(null)
            },
            onApply: xO,
            onDelete: XO,
            onUseCurrentCamera: pO
          }), document.body), FO && (0, VI.createPortal)((0, QO.jsx)(Ox, {
            anchor: FO,
            hasPlaybackMark: YD,
            onClose: TD,
            onMark: UD,
            onZoom: KD,
            onCrop: sD,
            onDeleteKeyframes: AD,
            onClearMark: RD
          }), document.body), (0, QO.jsxs)("div", {
            className: IO()("ReplayTimelineOverviewSection", {
              Hidden: UO <= 1
            }),
            children: [(0, QO.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, QO.jsxs)("div", {
              ref: RO,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: wD,
              onPointerMove: CD,
              onPointerUp: ZD,
              onPointerCancel: ZD,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": TO,
              "aria-valuenow": vO,
              tabIndex: 0,
              children: [nD.map((OO => {
                const DO = lP(OO, TO);
                return (0, QO.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${DO}%`
                  }
                }, OO)
              })), YD && (0, QO.jsxs)(QO.Fragment, {
                children: [(0, QO.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${ND}%`,
                    width: `${lD}%`
                  }
                }), (0, QO.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${FD}%`
                  },
                  "aria-hidden": !0
                }), (0, QO.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${tD}%`
                  },
                  "aria-hidden": !0
                })]
              }), ID.map((OO => MM(OO, "overview", TM(OO)))), (0, QO.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${yD}%`,
                  width: `${Math.max(iD-yD,.5)}%`
                }
              }), (0, QO.jsx)("button", {
                type: "button",
                className: IO()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== NO
                }),
                style: {
                  left: `${eD}%`
                },
                onPointerDown: xD("overview"),
                onPointerMove: XD,
                onPointerUp: pD,
                onPointerCancel: pD,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, QO.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, QO.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, QO.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), LO && (0, QO.jsx)(Hx, {
                moments: LO
              }), (0, QO.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [YP(VO, uO), " \u2013 ", YP(bO, uO), UO > 1 && (0, QO.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: WP(UO)
                })]
              })]
            }), (0, QO.jsxs)("div", {
              ref: AO,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: zD,
              onPointerMove: ED,
              onPointerUp: PD,
              onPointerCancel: PD,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": VO,
              "aria-valuemax": bO,
              "aria-valuenow": vO,
              tabIndex: 0,
              children: [OM.map((OO => {
                const DO = yP(OO, VO, bO);
                return (0, QO.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${DO}%`
                  }
                }, OO)
              })), rD && (0, QO.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${dD}%`,
                  width: `${hD}%`
                }
              }), BD && (0, QO.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${cD}%`
                },
                "aria-label": `Play range start at tick ${WD}`
              }), mD && (0, QO.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${JD}%`
                },
                "aria-label": `Play range end at tick ${fD}`
              }), GD && oD && (0, QO.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${vD}%`,
                  width: `${bD}%`
                }
              }), LO && (0, QO.jsx)(Sx, {
                moments: LO,
                viewStart: VO,
                viewEnd: bO,
                Sg: uO,
                onSeekMoment: nO
              }), DM.map((OO => MM(OO, "detail", TM(OO)))), (0, QO.jsx)("button", {
                type: "button",
                className: IO()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== NO
                }),
                style: {
                  left: `${jD}%`
                },
                onPointerDown: xD("detail"),
                onPointerMove: XD,
                onPointerUp: pD,
                onPointerCancel: pD,
                "aria-label": "Scrub playhead"
              })]
            }), (0, QO.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, QO.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var ux = MO(39173);
    const kx = (0, SO.memo)((function(OO) {
      let {
        enabled: DO
      } = OO;
      const MO = (0, SO.useRef)(!1),
        TO = (0, SO.useRef)(null),
        [HO, uO] = (0, SO.useState)(!1),
        kO = (0, SO.useCallback)((OO => {
          DO && 0 === OO.button && (MO.current = !0, uO(!0), TO.current = {
            x: OO.clientX,
            y: OO.clientY
          }, OO.currentTarget.setPointerCapture(OO.pointerId))
        }), [DO]),
        aO = (0, SO.useCallback)((OO => {
          if (!DO || !MO.current || !TO.current) return;
          const SO = OO.clientX - TO.current.x,
            HO = OO.clientY - TO.current.y;
          TO.current = {
            x: OO.clientX,
            y: OO.clientY
          }, EO.gameBridge.send("dragReplayCamera", {
            dx: SO,
            dy: HO
          })
        }), [DO]),
        LO = (0, SO.useCallback)((OO => {
          MO.current && (MO.current = !1, uO(!1), TO.current = null, OO.currentTarget.releasePointerCapture(OO.pointerId))
        }), []);
      return DO ? (0, QO.jsx)("div", {
        className: IO()("ReplayViewerCameraDragSurface", {
          Dragging: HO
        }),
        onPointerDown: kO,
        onPointerMove: aO,
        onPointerUp: LO,
        onPointerCancel: LO,
        "aria-hidden": !0
      }) : null
    }));
    var ax = MO(7221),
      Qx = MO(7215),
      Lx = MO(6797);
    const gx = (0, SO.memo)((function(OO) {
        var DO, MO, TO;
        let {
          anchorRect: HO,
          anchorRef: uO,
          onClose: aO
        } = OO;
        const LO = (0, SO.useRef)(null),
          gO = VP(LO, HO),
          [zO, EO] = (0, SO.useState)(Qx.b),
          PO = (0, SO.useMemo)((() => Object.values(zO).every((OO => OO))), [zO]);
        (0, kO.f)("replayViewer|uiVisibilityChanged", (() => {
          EO((0, Qx.b)())
        })), bP(LO, aO, uO);
        const xO = (0, SO.useCallback)(((OO, DO) => {
            (0, Qx.j)(OO, DO), EO((0, Qx.b)())
          }), []),
          XO = (0, SO.useCallback)((OO => {
            for (const {
                group: DO
              }
              of ax.f)(0, Qx.j)(DO, OO);
            EO((0, Qx.b)())
          }), []),
          pO = vP(HO);
        return (0, VI.createPortal)((0, QO.jsxs)(CS.b, {
          level: 3,
          ref: LO,
          className: IO()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (DO = null === gO || void 0 === gO ? void 0 : gO.placeBelow) && void 0 !== DO && DO,
            Positioned: null !== gO
          }),
          style: {
            left: `${null!==(MO=null===gO||void 0===gO?void 0:gO.left)&&void 0!==MO?MO:pO.left}px`,
            top: `${null!==(TO=null===gO||void 0===gO?void 0:gO.top)&&void 0!==TO?TO:pO.top}px`
          },
          onPointerDown: OO => {
            OO.stopPropagation()
          },
          children: [(0, QO.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, QO.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, QO.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, QO.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, QO.jsx)(Lx.c, {
                checked: PO,
                onChange: OO => {
                  XO(OO.target.checked)
                }
              }), (0, QO.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), ax.f.map((OO => {
              let {
                group: DO,
                label: MO
              } = OO;
              return (0, QO.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, QO.jsx)(Lx.c, {
                  checked: zO[DO],
                  onChange: OO => {
                    xO(DO, OO.target.checked)
                  }
                }), (0, QO.jsx)("span", {
                  children: MO
                })]
              }, DO)
            }))]
          })]
        }), document.body)
      })),
      zx = (0, SO.memo)((function(OO) {
        let {
          disabled: DO
        } = OO;
        const MO = (0, SO.useRef)(null),
          [TO, HO] = (0, SO.useState)(!1),
          [IO, uO] = (0, SO.useState)(null),
          kO = (0, SO.useCallback)((() => {
            MO.current && (uO(MO.current.getBoundingClientRect()), HO((OO => !OO)))
          }), []),
          aO = (0, SO.useCallback)((() => {
            HO(!1)
          }), []);
        return (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)("div", {
            ref: MO,
            children: (0, QO.jsx)(KS.f, {
              className: "ReplayViewerActionButton",
              onClick: kO,
              disabled: DO,
              children: (0, QO.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), TO && IO && (0, QO.jsx)(gx, {
            anchorRect: IO,
            anchorRef: MO,
            onClose: aO
          })]
        })
      })),
      Ex = ["freeCamUp", "freeCamDown"];

    function Px(OO, DO) {
      EO.gameBridge.send("holdReplayFreecamVertical", {
        action: OO,
        held: DO
      })
    }
    const xx = (0, SO.memo)((function() {
      (0, SO.useEffect)((() => () => {
        ! function() {
          EO.gameBridge.send("moveReplayFreecam", null);
          for (const OO of Ex) Px(OO, !1)
        }()
      }), []);
      const OO = (0, SO.useCallback)((OO => {
          EO.gameBridge.send("moveReplayFreecam", OO)
        }), []),
        DO = (0, SO.useCallback)((OO => ({
          onTouchStart: DO => {
            DO.preventDefault(), DO.stopPropagation(), Px(OO, !0)
          },
          onTouchEnd: DO => {
            DO.preventDefault(), DO.stopPropagation(), Px(OO, !1)
          },
          onTouchCancel: DO => {
            DO.preventDefault(), DO.stopPropagation(), Px(OO, !1)
          }
        })), []);
      return (0, QO.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, QO.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, QO.jsx)(zT, {
            onMove: OO,
            mode: "pinned"
          })
        }), (0, QO.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, QO.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...DO("freeCamUp"),
            children: (0, QO.jsx)(dO.b, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, QO.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...DO("freeCamDown"),
            children: (0, QO.jsx)(dO.b, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var Xx = MO(6020),
      px = MO(39197),
      wx = MO(39171),
      Cx = MO(39184),
      Zx = MO(39193);
    const Kx = [],
      Ux = (0, SO.memo)((function() {
        const OO = (0, iD.k)(),
          {
            gameState: DO
          } = (0, CO.n)(["gameState"]),
          MO = "inGame" === DO;
        return (0, vO.b)("replayViewerRequested", (OO => {
          (0, iD.j)("toggle" === OO ? !(0, iD.h)() : "open" === OO)
        })), (0, SO.useEffect)((() => {
          if (!MO) return;
          const OO = (0, RP.i)();
          (0, AP.d)().then((DO => null !== DO ? ((0, iD.j)(!0), (0, ux.e)(DO.bytes, DO.source)) : null === OO ? void 0 : (0, wx.g)(OO))).catch((OO => {
            (0, iD.j)(!0), (0, px.g)(OO)
          }))
        }), [MO]), OO ? (0, QO.jsx)(sx, {}) : null
      })),
      sx = (0, SO.memo)((function() {
        var OO, DO, MO, TO, HO, uO, kO, aO, LO, gO, zO, PO, xO;
        const XO = SO.useRef(null),
          [pO, wO] = (0, SO.useState)(1),
          [ZO, KO] = (0, SO.useState)(null),
          [UO, sO] = (0, SO.useState)(!1),
          {
            isTouchScreen: AO
          } = (0, CO.n)(["isTouchScreen"]),
          RO = (0, vO.i)("replay"),
          jO = (0, vO.i)("replayEdits"),
          eO = null !== RO,
          yO = null !== (OO = null === RO || void 0 === RO ? void 0 : RO.fL) && void 0 !== OO ? OO : 0,
          iO = null !== (DO = null === RO || void 0 === RO ? void 0 : RO.totalTicks) && void 0 !== DO ? DO : 0,
          YO = Math.max(0, iO - 1),
          WO = null !== (MO = null === RO || void 0 === RO ? void 0 : RO.playing) && void 0 !== MO && MO,
          fO = null !== (TO = null === RO || void 0 === RO ? void 0 : RO.speed) && void 0 !== TO ? TO : 1,
          NO = null !== (HO = null === RO || void 0 === RO ? void 0 : RO.Sg) && void 0 !== HO ? HO : 20,
          qO = null !== ZO && void 0 !== ZO ? ZO : yO,
          hO = null !== (uO = null === RO || void 0 === RO ? void 0 : RO.freecam) && void 0 !== uO && uO,
          rO = null !== (kO = null === RO || void 0 === RO ? void 0 : RO.cameraMode) && void 0 !== kO ? kO : "recording",
          cO = null !== (aO = null === jO || void 0 === jO ? void 0 : jO.cameraKeyframes) && void 0 !== aO ? aO : Kx,
          JO = null !== (LO = null === jO || void 0 === jO ? void 0 : jO.playbackMark) && void 0 !== LO ? LO : null,
          BO = (0, ux.g)(null !== (gO = null === RO || void 0 === RO ? void 0 : RO.id) && void 0 !== gO ? gO : null),
          mO = null !== (zO = null === jO || void 0 === jO ? void 0 : jO.fileName) && void 0 !== zO ? zO : null,
          FO = null !== (PO = null === jO || void 0 === jO ? void 0 : jO.unsavedChanges) && void 0 !== PO && PO,
          tO = null !== (xO = null === jO || void 0 === jO ? void 0 : jO.suggestSaveAs) && void 0 !== xO && xO,
          oO = (0, vO.i)("replayVideoExporting"),
          VO = !oO && eO && ("freecam" === rO || ("recording" === rO || "keyframe" === rO) && !WO),
          bO = AO && eO && "freecam" === rO && !oO && !UO;
        (0, SM.e)(!0, !0, "ReplayViewerOverlay"), (0, SO.useEffect)((() => {
          EO.gameBridge.send("syncReplayCameraMode", null)
        }), [hO]);
        const GO = (0, SO.useCallback)(((OO, DO) => {
            EO.gameBridge.send("seekReplay", {
              fL: OO,
              ignorePlaybackMark: null === DO || void 0 === DO ? void 0 : DO.ignorePlaybackMark
            })
          }), []),
          nO = (0, SO.useCallback)((() => {
            EO.gameBridge.send("setReplayPlaying", !1)
          }), []),
          OD = (0, SO.useCallback)(((OO, DO) => {
            EO.gameBridge.send("moveReplayCameraKeyframe", {
              from: OO,
              to: DO
            })
          }), []),
          DD = (0, SO.useCallback)((OO => {
            EO.gameBridge.send("setReplayCameraKeyframe", OO)
          }), []),
          MD = (0, SO.useCallback)((OO => {
            EO.gameBridge.send("deleteReplayCameraKeyframes", {
              start: OO,
              end: OO
            })
          }), []),
          TD = (0, SO.useCallback)((OO => {
            EO.gameBridge.send("deleteReplayCameraKeyframes", {
              start: OO.startTick,
              end: OO.endTick
            })
          }), []),
          SD = (0, SO.useCallback)((() => EO.gameBridge.lookup("replayCamera", null)), []),
          HD = (0, SO.useCallback)((OO => {
            KO(OO)
          }), []),
          ID = (0, SO.useCallback)((OO => {
            EO.gameBridge.send("setReplayPlaybackMark", {
              inTick: OO.startTick,
              outTick: OO.endTick
            })
          }), []),
          uD = (0, SO.useCallback)((() => {
            EO.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          kD = (0, SO.useCallback)((OO => {
            const DO = EO.gameBridge.latest("replay");
            if (null === DO || OO.endTick <= OO.startTick) return;
            const MO = OO.startTick,
              TO = OO.endTick;
            iT.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((OO => {
              var SO;
              if (!0 !== OO) return;
              if ((null === (SO = EO.gameBridge.latest("replay")) || void 0 === SO ? void 0 : SO.id) !== DO.id) return;
              EO.gameBridge.send("cropReplay", {
                start: MO,
                end: TO
              }) && ((0, ux.d)(DO.id, MO, TO), KO(null), wO(1))
            }))
          }), []),
          aD = (0, SO.useCallback)(((OO, DO) => {
            wO(1), KO(null), (0, ux.e)(OO, DO).catch(px.g)
          }), []),
          QD = (0, SO.useCallback)(((OO, DO) => {
            (0, Cx.c)().then((MO => {
              MO && aD(OO, DO)
            }))
          }), [aD]),
          LD = (0, SO.useCallback)((OO => {
            var DO;
            const MO = null === (DO = OO.target.files) || void 0 === DO ? void 0 : DO[0];
            if (OO.target.value = "", !MO) return;
            const TO = new FileReader;
            TO.onload = () => {
              QD(new Uint8Array(TO.result), {
                fileName: MO.name
              })
            }, TO.onerror = () => {
              (0, px.g)(TO.error)
            }, TO.readAsArrayBuffer(MO)
          }), [QD]),
          gD = (0, SO.useCallback)((() => {
            const OO = () => {
              null !== XO.current && (0, Xx.e)(XO.current)
            };
            pP() ? async function() {
              try {
                const [OO] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [XP]
                }), DO = await OO.getFile();
                return {
                  handle: OO,
                  bytes: new Uint8Array(await DO.arrayBuffer())
                }
              } catch (OO) {
                if (wP(OO)) return null;
                throw OO
              }
            }().then((OO => {
              OO && QD(OO.bytes, {
                fileHandle: OO.handle
              })
            })).catch((DO => {
              console.error(DO), iT.NotificationProvider.showPromptPopup({
                title: px.c,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((DO => {
                !0 === DO && OO()
              }))
            })): OO()
          }), [QD]),
          zD = (0, SO.useCallback)((async function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let DO;
            try {
              DO = await sP(OO, {
                files: (0, cg.c)(),
                pickerSupported: pP,
                chooseFile: CP,
                write: ZP,
                downloadSupported: Bg.h,
                download: Bg.k,
                onFallback: console.error
              })
            } catch (MO) {
              return void(0, px.i)("Failed to save recording", MO)
            }
            "written" !== DO && "downloaded" !== DO || (() => {
              const OO = iT.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                OO.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          ED = (0, SO.useCallback)((OO => {
            EO.gameBridge.send("replayAction", OO)
          }), []),
          PD = (0, SO.useCallback)((OO => {
            wO((DO => fP(DO, OO)))
          }), []),
          xD = (0, SO.useCallback)((OO => {
            if (!EO.gameBridge.latest("replayVideoExporting")) switch (OO) {
              case "replayLoad":
                gD();
                break;
              case "replaySave":
                zD(!1);
                break;
              case "replaySaveAs":
                zD(!0);
                break;
              case "replayTimelineZoomIn":
                PD("in");
                break;
              case "replayTimelineZoomOut":
                PD("out")
            }
          }), [gD, zD, PD]);
        (0, vO.b)("replayUiActionRequested", xD);
        const XD = (0, SO.useCallback)((OO => {
            EO.gameBridge.send("setReplayCameraMode", OO)
          }), []),
          pD = eO ? KS.f : KS.m,
          wD = FO && !tO ? KS.m : KS.f,
          CD = FO && tO ? KS.m : KS.f;
        return (0, QO.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, QO.jsx)(kx, {
            enabled: VO
          }), bO && (0, QO.jsx)(xx, {}), (0, QO.jsx)("input", {
            ref: XO,
            type: "file",
            accept: Bg.c,
            className: "ReplayViewerFileInput",
            onChange: LD
          }), (0, QO.jsxs)("div", {
            className: IO()("ReplayViewerBar", {
              Collapsed: UO
            }),
            children: [(0, QO.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                UO ? sO(!1) : eO ? sO(!0) : (0, iD.e)()
              },
              "aria-expanded": !UO,
              "aria-label": UO ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, QO.jsx)(dO.b, {
                name: UO ? "angle-up" : "angle-down"
              })
            }), !UO && (0, QO.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [eO && iO > 0 && (0, QO.jsx)(Ix, {
                maxTick: YO,
                displayTick: qO,
                Sg: NO,
                cameraKeyframes: cO,
                playbackMark: JO,
                moments: BO,
                onSeek: GO,
                onPause: nO,
                onScrubTickChange: HD,
                onMoveCameraKeyframe: OD,
                onUpdateCameraKeyframe: DD,
                onDeleteCameraKeyframe: MD,
                onUseCurrentCamera: SD,
                onMarkRange: ID,
                onCropRange: kD,
                onDeleteKeyframesInRange: TD,
                onClearMark: uD,
                zoomLevel: pO,
                onZoomLevelChange: wO
              }, YO), (0, QO.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, QO.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, QO.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [eO && (0, QO.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== mO && void 0 !== mO ? mO : "Unsaved recording", FO ? " *" : ""]
                    }), (0, QO.jsxs)(pD, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        xD("replayLoad")
                      },
                      children: [(0, QO.jsx)(Pg.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, QO.jsxs)(KS.f, {
                      className: "ReplayViewerActionButton",
                      onClick: iD.e,
                      children: [(0, QO.jsx)(Pg.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, QO.jsxs)(wD, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        xD("replaySave")
                      },
                      disabled: !eO,
                      children: [(0, QO.jsx)(Pg.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, QO.jsxs)(KS.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        EO.gameBridge.send("leaveGame", {
                          reloadPath: (0, Zx.e)()
                        })
                      },
                      disabled: !eO,
                      children: [(0, QO.jsx)(Pg.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, QO.jsxs)(CD, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        xD("replaySaveAs")
                      },
                      disabled: !eO,
                      children: [(0, QO.jsx)(Pg.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, QO.jsxs)(KS.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        EO.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !eO || 0 === iO || oO,
                      children: [(0, QO.jsx)(Pg.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, QO.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, QO.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, QO.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, QO.jsx)(Pg.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, QO.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, QO.jsx)(lO.d, {
                        tooltipInner: (0, QO.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, QO.jsxs)(KS.X, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === rO,
                          onClick: () => {
                            XD("recording")
                          },
                          disabled: !eO,
                          children: ["Recorded ", (0, QO.jsx)(dO.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, QO.jsx)(lO.d, {
                        tooltipInner: (0, QO.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, QO.jsxs)(KS.X, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === rO,
                          onClick: () => {
                            XD("freecam")
                          },
                          disabled: !eO,
                          children: ["Free ", (0, QO.jsx)(dO.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, QO.jsx)(lO.d, {
                        tooltipInner: (0, QO.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, QO.jsxs)(KS.X, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === rO,
                          onClick: () => {
                            XD("keyframe")
                          },
                          disabled: !eO,
                          children: ["Preview ", (0, QO.jsx)(dO.b, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, QO.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, QO.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, QO.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, QO.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: YP(qO, NO)
                      }), (0, QO.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, QO.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: YP(YO, NO)
                      })]
                    }), (0, QO.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", qO, " / ", YO]
                    })]
                  }), (0, QO.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, QO.jsxs)(KS.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        ED("replaySkipBack")
                      },
                      disabled: !eO,
                      children: [(0, QO.jsxs)("span", {
                        children: [" ", (0, QO.jsx)(dO.b, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, QO.jsx)(Pg.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, QO.jsxs)(KS.m, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        EO.gameBridge.send("setReplayPlaying", !WO)
                      },
                      disabled: !eO,
                      children: [(0, QO.jsxs)("span", {
                        children: [" ", WO ? (0, QO.jsx)(dO.b, {
                          name: "pause"
                        }) : (0, QO.jsx)(dO.b, {
                          name: "play"
                        }), " "]
                      }), (0, QO.jsx)(Pg.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, QO.jsxs)(KS.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        ED("replaySkipForward")
                      },
                      disabled: !eO,
                      children: [(0, QO.jsxs)("span", {
                        children: [" ", (0, QO.jsx)(dO.b, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, QO.jsx)(Pg.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, QO.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, QO.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, QO.jsxs)(KS.m, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        ED("replayRecordKeyframe")
                      },
                      disabled: !eO,
                      children: [(0, QO.jsx)(Pg.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, QO.jsx)(zx, {
                      disabled: !eO
                    }), JO && (0, QO.jsx)(KS.X, {
                      className: "ReplayViewerActionButton",
                      onClick: uD,
                      disabled: !eO,
                      children: (0, QO.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, QO.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, QO.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, QO.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, QO.jsx)(KS.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          ED("replaySpeedDown")
                        },
                        disabled: !eO || (0, Jg.d)(fO),
                        children: (0, QO.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, QO.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [fO, "\xd7"]
                      }), (0, QO.jsx)(KS.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          ED("replaySpeedUp")
                        },
                        disabled: !eO || (0, Jg.c)(fO),
                        children: (0, QO.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, QO.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, QO.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, QO.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, QO.jsxs)(KS.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          xD("replayTimelineZoomOut")
                        },
                        disabled: !eO || pO <= jP[0],
                        children: [(0, QO.jsx)("span", {
                          children: " \u2212 "
                        }), (0, QO.jsx)(Pg.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, QO.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: WP(pO)
                      }), (0, QO.jsxs)(KS.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          xD("replayTimelineZoomIn")
                        },
                        disabled: !eO || pO >= jP[jP.length - 1],
                        children: [(0, QO.jsx)("span", {
                          children: " + "
                        }), (0, QO.jsx)(Pg.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, QO.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !eO && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var Ax = MO(1779);

    function Rx() {
      const [, OO] = (0, SO.useState)(0);
      return (0, kO.f)("replayViewer|uiVisibilityChanged", (() => {
          OO((OO => OO + 1))
        })), (0, kO.f)("replayViewer|replayLoaded", (() => {
          OO((OO => OO + 1))
        })),
        function() {
          if (!(0, Ax.c)()) return {};
          const OO = {
              [ax.c]: "true"
            },
            DO = (0, Qx.b)();
          for (const {
              group: MO,
              dataAttr: TO
            }
            of ax.f) TO && !DO[MO] && (OO[TO] = "true");
          return OO
        }()
    }
    var jx = MO(38931),
      ex = MO(12580);
    const yx = new Set(Object.values(tO.w));

    function ix(OO) {
      EO.gameBridge.send("pressCustomButton", {
        id: OO,
        down: !0
      }), EO.gameBridge.send("pressCustomButton", {
        id: OO,
        down: !1
      })
    }
    var Yx = MO(12567);
    const Wx = (0, SO.memo)((function() {
      var OO, DO, MO;
      const TO = (0, ZO.i)("customButtons");
      (0, SO.useEffect)((() => TO ? (EO.gameBridge.send("bindCustomButtonKeys", TO.filter(ex.i).map((OO => {
        let {
          id: DO,
          keycode: MO
        } = OO;
        return {
          id: DO,
          keycode: MO
        }
      }))), () => {
        EO.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [TO]);
      const HO = (0, mO.c)(),
        IO = null !== (OO = null === TO || void 0 === TO ? void 0 : TO.filter((OO => {
          return (0, ex.i)(OO) && !(HO && (DO = OO.id, yx.has(DO)));
          var DO
        }))) && void 0 !== OO ? OO : [],
        uO = (0, Yx.g)(),
        kO = null !== (DO = null === (MO = (0, QM.c)()) || void 0 === MO ? void 0 : MO.hideButtonHints) && void 0 !== DO && DO,
        aO = "customButton" !== (null === uO || void 0 === uO ? void 0 : uO.kind) || kO ? null : uO.id,
        LO = IO.length > 0,
        gO = (0, SO.useRef)(null);
      return (0, SO.useLayoutEffect)((() => {
        if (!LO) return () => {};
        const OO = gO.current,
          DO = OO.closest(".InGameUi"),
          MO = () => {
            DO.style.setProperty("--custom-buttons-top", `${OO.offsetTop}px`)
          };
        MO();
        const TO = new ResizeObserver(MO);
        return TO.observe(OO), TO.observe(OO.parentElement), () => {
          TO.disconnect(), DO.style.removeProperty("--custom-buttons-top")
        }
      }), [LO]), (0, QO.jsx)("div", {
        ref: gO,
        className: "" + ((0, HM.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: IO.map((OO => {
          var DO, MO;
          return (0, QO.jsx)(fx, {
            button: OO,
            padGlyph: OO.id === aO && null !== (DO = null === (MO = (0, tD.d)()) || void 0 === MO ? void 0 : MO.getBoundButton("actionButton")) && void 0 !== DO ? DO : null
          }, OO.id)
        }))
      })
    }));

    function fx(OO) {
      let {
        button: DO,
        padGlyph: MO
      } = OO;
      const TO = (0, SO.useRef)(null),
        HO = () => {
          null !== TO.current && (TO.current = null, EO.gameBridge.send("pressCustomButton", {
            id: DO.id,
            down: !1
          }))
        };
      (0, SO.useEffect)((() => HO), []);
      const IO = (0, wT.d)(HO, {
          pressesOnPointerDown: !0
        }),
        uO = OO => {
          TO.current === OO.pointerId && HO()
        };
      return (0, QO.jsxs)("div", {
        className: "CustomIcon",
        ...IO,
        onLostPointerCapture: uO,
        children: [(0, QO.jsx)(JO.c, {
          icon: DO.icon,
          keyboardHint: (0, ex.e)(DO.keycode),
          padGlyph: MO,
          onPointerDown: OO => {
            try {
              OO.currentTarget.setPointerCapture(OO.pointerId)
            } catch {
              return
            }
            null === TO.current && EO.gameBridge.send("pressCustomButton", {
              id: DO.id,
              down: !0
            }), TO.current = OO.pointerId
          },
          onPointerUp: uO,
          onPointerCancel: uO,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), DO.description && (0, QO.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: DO.description
        })]
      })
    }
    const Nx = {
        [tO.w.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [tO.w.next]: "sessionBasedGame:spectatorNextPlayer",
        [tO.w.swapView]: "sessionBasedGame:spectatorSwapView",
        [tO.w.flyFree]: "sessionBasedGame:spectatorFreecam",
        [tO.w.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [tO.w.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      lx = new Set([tO.w.previous, tO.w.next, tO.w.swapView]);

    function dx(OO, DO) {
      return [...document.querySelectorAll(OO)].flatMap((OO => {
        const MO = OO.getBoundingClientRect();
        return MO.width > 0 && DO(MO) && "hidden" !== getComputedStyle(OO).visibility ? [MO] : []
      }))
    }

    function qx(OO) {
      return null === OO.watching ? "flying" : OO.close ? "close" : "chase"
    }
    const hx = (0, SO.memo)((function() {
        const OO = (0, ZO.i)("_spectatorHud"),
          {
            t: DO
          } = (0, UO.E)();
        return OO ? (0, QO.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": qx(OO),
          children: (0, QO.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, QO.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, QO.jsx)(dO.b, {
                name: "eye"
              }), DO("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      rx = (0, SO.memo)((function() {
        const OO = (0, ZO.i)("_spectatorHud"),
          DO = (0, ZO.i)("customButtons"),
          {
            t: MO
          } = (0, UO.E)();
        if (!OO) return null;
        const TO = (null !== DO && void 0 !== DO ? DO : []).filter((OO => void 0 !== Nx[OO.id]));
        return 0 === TO.length ? null : (0, QO.jsx)(cx, {
          children: TO.map((OO => (0, QO.jsx)(Jx, {
            button: OO,
            label: MO(Nx[OO.id])
          }, OO.id)))
        })
      }));

    function cx(OO) {
      let {
        children: DO
      } = OO;
      const MO = (0, SO.useRef)(null),
        {
          isTouchScreen: TO
        } = (0, CO.n)(["isTouchScreen"]),
        HO = (0, SO.useRef)(null);
      return (0, kO.f)(PD.e, (() => {
        var OO;
        null === (OO = HO.current) || void 0 === OO || OO.call(HO)
      })), (0, SO.useLayoutEffect)((() => {
        const OO = MO.current;
        if (!TO || !OO) return;
        const DO = () => {
          OO.style.removeProperty("translate");
          const DO = OO.getBoundingClientRect(),
            MO = dx(".JoystickBase, .TouchSprintHit", (OO => OO.left < DO.right && OO.right > DO.left && OO.bottom > DO.top)).map((OO => OO.top)),
            TO = (0, PD.o)(DO.left, DO.right, -1 / 0);
          null !== TO && MO.push(TO);
          let SO = 0 === MO.length ? 0 : DO.bottom + 6 - Math.min(...MO);
          for (let OO = 0; SO > 0 && OO < 3; OO++) {
            const OO = DO.top - SO,
              MO = DO.bottom - SO,
              TO = dx(".Joystick.Resting .JoystickBase, .TouchSprintHit", (TO => TO.left < DO.right && TO.right > DO.left && TO.top < MO + 6 && TO.bottom > OO)).map((OO => OO.top));
            if (0 === TO.length) break;
            SO = DO.bottom + 6 - Math.min(...TO)
          }
          SO > 0 && OO.style.setProperty("translate", `0 ${-Math.ceil(SO)}px`)
        };
        HO.current = DO, DO();
        const SO = new ResizeObserver(DO);
        return SO.observe(OO), SO.observe(OO.parentElement), window.addEventListener("resize", DO), () => {
          HO.current = null, SO.disconnect(), window.removeEventListener("resize", DO), OO.style.removeProperty("translate")
        }
      }), [TO]), (0, QO.jsx)("div", {
        ref: MO,
        className: "SpectatorControlsBar",
        children: DO
      })
    }

    function Jx(OO) {
      let {
        button: DO,
        label: MO
      } = OO;
      const TO = DO.id === tO.w.playAgain,
        SO = lx.has(DO.id),
        HO = TO ? KS.m : KS.f,
        uO = (0, ex.e)(DO.keycode);
      return (0, QO.jsx)(HO, {
        className: IO()("SpectatorButton", {
          SpectatorIconButton: SO,
          SpectatorPlayAgain: TO
        }),
        onClick: () => {
          ix(DO.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: SO ? MO : void 0,
        title: SO ? void 0 === uO ? MO : `${MO} (${uO})` : void 0,
        children: (0, QO.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, QO.jsx)(dO.b, {
            name: DO.icon
          }), !SO && (0, QO.jsxs)(QO.Fragment, {
            children: [(0, QO.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: MO
            }), (0, QO.jsx)(Pg.c, {
              className: "SpectatorButtonKey",
              keyCode: DO.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var Bx = MO(42403),
      mx = MO(1105);

    function Fx(OO) {
      const DO = CO.e.get("clientEscMenuOptions");
      return "mouse" === OO ? DO.mouseSensitivity : (0, mx.l)(DO)
    }
    const tx = (0, SO.memo)((function() {
      const OO = (0, ZO.i)("_spectatorHud");
      return OO && null !== OO.watching ? (0, QO.jsx)(ox, {}) : null
    }));

    function ox() {
      const OO = (0, SO.useRef)(null);
      return (0, SO.useEffect)((() => {
        const DO = OO.current,
          MO = (0, zM.l)(DO);
        let TO = null;
        const SO = OO => {
            if (null !== TO && TO.pointerId !== OO.pointerId) return;
            const MO = 0 === OO.button || 2 === OO.button && "mouse" === OO.pointerType;
            if (TO = MO ? {
                pointerId: OO.pointerId,
                button: OO.button,
                x: OO.clientX,
                y: OO.clientY,
                dragging: !1,
                lastX: OO.clientX,
                lastY: OO.clientY,
                sensitivity: Fx(OO.pointerType)
              } : null, null !== TO) try {
              DO.setPointerCapture(OO.pointerId)
            } catch {}
          },
          HO = (OO, DO) => {
            if (OO.dragging)(0, Bx.e)(DO.clientX - OO.lastX, DO.clientY - OO.lastY, OO.sensitivity);
            else {
              if (Math.hypot(DO.clientX - OO.x, DO.clientY - OO.y) <= 12) return;
              OO.dragging = !0
            }
            OO.lastX = DO.clientX, OO.lastY = DO.clientY
          },
          IO = OO => {
            var DO;
            (null === (DO = TO) || void 0 === DO ? void 0 : DO.pointerId) === OO.pointerId && HO(TO, OO)
          },
          uO = OO => {
            var DO;
            if ((null === (DO = TO) || void 0 === DO ? void 0 : DO.pointerId) !== OO.pointerId) return;
            const MO = TO;
            TO = null, MO.dragging ? HO(MO, OO) : MO.button === OO.button && Math.hypot(OO.clientX - MO.x, OO.clientY - MO.y) <= 12 && ix(2 === MO.button ? tO.w.previous : tO.w.view)
          },
          kO = OO => {
            var DO;
            (null === (DO = TO) || void 0 === DO ? void 0 : DO.pointerId) === OO.pointerId && (TO = null)
          };
        return DO.addEventListener("pointerdown", SO), DO.addEventListener("pointermove", IO), DO.addEventListener("pointerup", uO), DO.addEventListener("pointercancel", kO), DO.addEventListener("lostpointercapture", kO), () => {
          MO(), DO.removeEventListener("pointerdown", SO), DO.removeEventListener("pointermove", IO), DO.removeEventListener("pointerup", uO), DO.removeEventListener("pointercancel", kO), DO.removeEventListener("lostpointercapture", kO), (0, Bx.g)()
        }
      }), []), (0, QO.jsx)("div", {
        ref: OO,
        className: "SpectatorViewCatcher"
      })
    }
    var vx = MO(4224);
    const Vx = function(OO) {
        const DO = new URLSearchParams(OO).get("prepaint");
        return "zero" === DO || "near" === DO || "off" === DO ? DO : null
      }("undefined" === typeof window ? "" : window.location.search),
      bx = (Gx = Vx, nx = bI.b.prepaint_near_v1, "off" === Gx ? null : null !== Gx && void 0 !== Gx ? Gx : "near" === nx ? "near" : null);
    var Gx, nx;

    function OX(OO) {
      null !== Vx && "off" !== Vx && console.log(`[prepaint] ${OO} at ${Math.round(performance.now())} ms`)
    }
    var DX = MO(42409),
      MX = MO(12684);

    function TX(OO) {
      return function(OO) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return OO("hidden"), () => {};
        let DO, MO = !1;
        const TO = TO => {
            MO || (MO = !0, cancelAnimationFrame(SO), clearTimeout(DO), clearTimeout(HO), OO(TO))
          },
          SO = requestAnimationFrame((() => {
            DO = setTimeout((() => {
              TO("frame")
            }), 0)
          })),
          HO = setTimeout((() => {
            TO("backstop")
          }), 1e3);
        return () => {
          MO = !0, cancelAnimationFrame(SO), clearTimeout(DO), clearTimeout(HO)
        }
      }((DO => {
        OX(`starting what waited for the show (${DO})`), (0, VI.unstable_batchedUpdates)(OO)
      }))
    }
    const SX = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    const HX = (0, MO(4418).e)() ? (0, SO.lazy)((() => Promise.all([MO.e(275), MO.e(320), MO.e(273), MO.e(305)]).then((() => MO(55461))))) : null,
      IX = (0, SO.memo)((function(OO) {
        let {
          shown: DO
        } = OO;
        const MO = function(OO) {
            const [DO] = (0, SO.useState)((() => new xO.h(OO, null === bx || OO ? null : TX)));
            return (0, SO.useEffect)((() => () => {
              DO.dispose()
            }), [DO]), DO
          }(DO),
          [HO] = (0, SO.useState)((() => DO ? null : new DX.e(void 0, void 0, (OO => {
            TO.d.noteWorkDuringAdmissionWait(OO)
          }))));
        return (0, SO.useEffect)((() => null === HO ? void 0 : (0, DX.q)(HO)), [HO]), (0, SO.useLayoutEffect)((() => {
          DO && (null === HO || void 0 === HO || HO.show(), MO.show())
        }), [DO, MO, HO]), (0, QO.jsx)(xO.e.Provider, {
          value: MO,
          children: (0, QO.jsx)(DX.b.Provider, {
            value: HO,
            children: (0, QO.jsx)(uX, {})
          })
        })
      })),
      uX = (0, SO.memo)((function() {
        const {
          isUiHidden: OO,
          isUiHiddenByCamera: DO,
          isUiHiddenByPostMatch: MO,
          isChatFoldedByPostMatch: TO,
          worldPanelHud: HO,
          isTouchScreen: uO
        } = (0, CO.n)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), kO = (0, BL.d)(), aO = Rx(), LO = (0, xO.l)(), gO = (0, SO.useRef)(null), zO = (0, ZO.i)("showKillfeed");
        return function() {
            const OO = (0, xO.l)();
            (0, SO.useEffect)((() => OO.whenShown(XO)), [OO])
          }(),
          function() {
            const OO = (0, ZO.i)("inventoryColourOverride");
            (0, SO.useEffect)((() => {
              if (!OO) return;
              const {
                panel: DO,
                slot: MO,
                slotSelected: TO,
                slotUnavailable: SO
              } = vD(OO), HO = document.documentElement.style;
              return HO.setProperty("--InventoryPanelColour", DO), HO.setProperty("--InventorySlotColour", MO), HO.setProperty("--InventorySlotSelectedColour", TO), HO.setProperty("--InventorySlotUnavailableColour", SO), () => {
                HO.removeProperty("--InventoryPanelColour"), HO.removeProperty("--InventorySlotColour"), HO.removeProperty("--InventorySlotSelectedColour"), HO.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [OO])
          }(), DM(), (0, SO.useLayoutEffect)((() => LO.atShow((() => {
            var OO;
            null === (OO = gO.current) || void 0 === OO || OO.classList.remove("PreMounted")
          }))), [LO]),
          function(OO, DO) {
            const MO = (0, SO.useContext)(DX.b);
            (0, SO.useEffect)((() => {
              const TO = bx;
              if (null === TO || null === MO || DO.shown) return;
              let SO = !1,
                HO = null;
              const IO = () => {
                  var DO, MO, SO;
                  null === (DO = HO) || void 0 === DO || DO(), HO = null, null === (MO = OO.current) || void 0 === MO || MO.classList.remove(SX[TO]), null === (SO = OO.current) || void 0 === SO || SO.removeAttribute("inert")
                },
                uO = MO.whenAllMounted((() => {
                  const DO = OO.current;
                  null === DO || CO.e.get("isAppSkipped") ? OX(null === DO ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (SO = !0, DO.setAttribute("inert", ""), DO.classList.add(SX[TO]), OX(`drawing ${TO}`), HO = (0, MX.d)((() => {
                    HO = null, IO(), OX("drawn")
                  })))
                })),
                kO = DO.atShow((() => {
                  null !== HO ? (IO(), OX("cut short as the UI showed")) : SO || OX("not drawn before the UI showed")
                }));
              return () => {
                uO(), kO(), IO()
              }
            }), [OO, DO, MO])
          }(gO, LO), (0, QO.jsxs)(QO.Fragment, {
            children: [(0, QO.jsxs)("div", {
              ref: gO,
              className: IO()("InGameUi", {
                PreMounted: !LO.shown,
                Hidden: OO,
                HiddenByCamera: DO,
                HiddenByPostMatch: MO,
                ChatFoldedByPostMatch: TO,
                HiddenByWorldPanel: null !== HO,
                WorldPanelTouchControl: "touchControls" === HO
              }),
              ...aO,
              children: [(0, QO.jsxs)(DX.i, {
                children: [(0, QO.jsx)(tx, {}), (0, QO.jsx)(UH.d, {}), (0, QO.jsx)(eH, {})]
              }), (0, QO.jsx)(xO.k, {
                children: (0, QO.jsx)(iH, {})
              }), (0, QO.jsxs)(DX.i, {
                children: [(0, QO.jsx)(ag, {}), (0, QO.jsx)(Xg, {}), uO && (0, QO.jsx)(wg, {})]
              }), (0, QO.jsxs)(DX.i, {
                children: [(0, QO.jsx)(LS, {}), (0, QO.jsx)(nH, {}), (0, QO.jsx)(XI, {}), (0, QO.jsx)(CI, {}), (0, QO.jsx)(sI, {})]
              }), (0, QO.jsx)(xO.k, {
                children: (0, QO.jsx)(DH, {
                  children: (0, QO.jsx)(OH, {})
                })
              }), (0, QO.jsx)(xO.k, {
                children: (0, QO.jsx)(PH, {})
              }), (0, QO.jsxs)(DX.i, {
                children: [(0, QO.jsx)(zg.c, {}), (0, QO.jsx)(Ux, {})]
              }), null, (0, QO.jsxs)(DX.i, {
                children: [(0, QO.jsx)(ig.e, {}), (0, QO.jsx)(Yg.g, {})]
              }), (0, QO.jsx)(DX.i, {
                children: (0, QO.jsx)(zS.m, {})
              }), (0, QO.jsx)(DX.i, {
                children: (0, QO.jsx)(EX, {
                  showChat: kO
                })
              }), (0, QO.jsxs)(DX.i, {
                children: [(0, QO.jsx)(fg, {}), (0, QO.jsx)(gg, {}), (0, QO.jsx)(hx, {}), (0, QO.jsx)(zS.l, {})]
              }), (0, QO.jsxs)("div", {
                className: IO()("RightElements", {
                  RightElementsTouchscreen: uO
                }),
                "data-camera-keeper-host": "",
                children: [(0, QO.jsxs)("div", {
                  className: qH.o,
                  "data-holds-camera-keeper": "",
                  children: [(0, QO.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, QO.jsx)(DX.i, {
                      children: (0, QO.jsx)(Tg.d, {})
                    }), (0, QO.jsx)(DX.i, {
                      children: (0, QO.jsx)(qO, {})
                    }), (0, QO.jsxs)("div", {
                      className: qH.q,
                      "data-holds-camera-keeper": "",
                      children: [(0, QO.jsx)(DX.i, {
                        children: (0, QO.jsx)(dI.e, {})
                      }), HM.featureFlags.useSocialFeatures && (0, QO.jsx)(xO.k, {
                        children: (0, QO.jsx)(qI.c, {
                          placement: "inGame"
                        })
                      })]
                    }), HM.featureFlags.useSocialFeatures && (0, QO.jsx)(xO.k, {
                      children: (0, QO.jsx)(vI, {})
                    }), HM.featureFlags.useSocialFeatures && (0, QO.jsx)(xO.k, {
                      children: (0, QO.jsx)(Iu, {})
                    }), zO && (0, QO.jsx)(xO.k, {
                      children: (0, QO.jsx)(tH, {})
                    }), (0, QO.jsx)(DX.i, {
                      children: (0, QO.jsx)(jx.c, {})
                    })]
                  }), HM.featureFlags.useSocialFeatures && (0, QO.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, QO.jsx)(DX.i, {
                      children: (0, QO.jsx)(ug.c, {})
                    })
                  })]
                }), (0, QO.jsxs)(DX.i, {
                  children: [(0, QO.jsx)(zS.e, {
                    placement: "topRight"
                  }), (0, QO.jsx)(PX, {})]
                })]
              }), HX && (0, QO.jsx)(SO.Suspense, {
                fallback: null,
                children: (0, QO.jsx)(HX, {})
              }), (0, QO.jsx)("div", {
                className: "LeftCentre",
                children: (0, QO.jsx)(DX.i, {
                  children: (0, QO.jsx)(Wx, {})
                })
              }), (0, QO.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": uO ? "" : void 0,
                children: [(0, QO.jsxs)(xO.k, {
                  children: [(0, QO.jsx)(wO.h, {}), (0, QO.jsx)(WO, {})]
                }), (0, QO.jsx)(DX.i, {
                  children: (0, QO.jsx)(aX, {})
                }), (0, QO.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": uO ? "" : void 0,
                  children: [(0, QO.jsx)("div", {
                    className: IO()("BottomLeftElements", {
                      Touch: uO
                    }),
                    children: (0, QO.jsxs)(DX.i, {
                      children: [(0, QO.jsx)(Lu, {}), !uO && (0, QO.jsx)(vx.e, {})]
                    })
                  }), (0, QO.jsx)(DX.i, {
                    children: (0, QO.jsx)(zX, {
                      isTouchScreen: uO
                    })
                  }), (0, QO.jsx)(DX.i, {
                    children: (0, QO.jsx)(RI, {
                      isTouchScreen: uO
                    })
                  })]
                })]
              }), (0, QO.jsx)("div", {
                className: "MiddleLeft"
              }), uO && (0, QO.jsx)(DX.i, {
                children: (0, QO.jsx)(hT, {})
              }), (0, QO.jsx)("div", {
                className: "CameraFadeHost",
                ref: zM.k
              })]
            }), (0, QO.jsx)(xO.k, {
              children: (0, QO.jsx)(hg.e, {})
            }), (0, QO.jsx)(xO.k, {
              children: (0, QO.jsx)(eg, {})
            }), (0, QO.jsx)(DX.i, {
              first: !0,
              children: (0, QO.jsx)(JL, {})
            }), (0, QO.jsx)(DX.i, {
              first: !0,
              children: (0, QO.jsx)(rg.j, {})
            }), (0, QO.jsx)(xO.k, {
              children: (0, QO.jsx)(kX, {})
            })]
          })
      }));

    function kX() {
      return (0, SO.useEffect)((() => {
        const OO = setTimeout((() => {
          (0, zO.h)()
        }), 0);
        return () => {
          clearTimeout(OO), zO.k.vx(!1)
        }
      }), []), null
    }
    const aX = (0, SO.memo)((function() {
        const OO = (0, kO.g)("aimingOverlay", "none");
        (0, jO.b)();
        const DO = (0, ZO.l)("middleTextUpper"),
          MO = (0, ZO.l)("middleTextLower"),
          TO = "sniper" === OO;
        return (0, QO.jsxs)("div", {
          className: "MiddleTextBottom",
          style: TO ? {
            visibility: "hidden"
          } : {},
          children: [(0, QO.jsx)(gX, {
            text: DO,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: QX,
            shown: !TO
          }), (0, QO.jsx)(gX, {
            text: MO,
            className: "MiddleText",
            maxHeightFraction: LX,
            shown: !TO
          })]
        })
      })),
      QX = .3,
      LX = .2;

    function gX(OO) {
      let {
        text: DO,
        className: MO,
        maxHeightFraction: TO,
        shown: HO
      } = OO;
      const IO = (0, SO.useRef)(null),
        uO = (0, SO.useRef)(null);
      return function(OO, DO, MO, TO) {
        (0, SO.useLayoutEffect)((() => {
          const TO = OO.current,
            SO = DO.current;
          if (!TO || !SO) return;
          let HO = -1,
            IO = -1;
          const uO = OO => (SO.style.setProperty("zoom", String(OO)), TO.getBoundingClientRect().height),
            kO = () => {
              const OO = document.documentElement.clientHeight * MO;
              let DO = 1;
              if (uO(1) > OO) {
                let MO = .5,
                  TO = 1;
                for (let DO = 0; DO < 6; DO++) {
                  const DO = (MO + TO) / 2;
                  uO(DO) <= OO ? MO = DO : TO = DO
                }
                DO = MO
              }
              IO = uO(DO), HO = TO.getBoundingClientRect().width
            };
          kO();
          let aO = 0;
          const QO = () => {
              cancelAnimationFrame(aO), aO = requestAnimationFrame(kO)
            },
            LO = new ResizeObserver((() => {
              const {
                width: OO,
                height: DO
              } = TO.getBoundingClientRect();
              OO === HO && DO === IO || QO()
            }));
          return LO.observe(TO), window.addEventListener("resize", QO), () => {
            LO.disconnect(), window.removeEventListener("resize", QO), cancelAnimationFrame(aO), SO.style.removeProperty("zoom")
          }
        }), [OO, DO, MO, TO])
      }(IO, uO, TO, DO.content), (0, TS.e)(HO && DO.hasText, uO, DO.content), (0, QO.jsx)("div", {
        ref: IO,
        className: "MiddleTextFit",
        children: (0, QO.jsx)(Wg, {
          ref: uO,
          text: DO,
          className: MO
        })
      })
    }
    const zX = (0, SO.memo)((function(OO) {
        let {
          isTouchScreen: DO
        } = OO;
        const MO = (0, kO.g)("aimingOverlay", "none");
        (0, jO.b)();
        const TO = (0, ZO.i)("useInventory"),
          SO = DO ? 1 : FD.c.scale();
        return (0, QO.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === MO ? "hidden" : void 0,
            zoom: 1 === SO ? void 0 : SO
          },
          children: [(0, QO.jsx)(LO, {}), (0, QO.jsx)(zS.e, {}), (0, QO.jsx)(rx, {}), (0, QO.jsx)(ES, {}), (0, QO.jsx)(xO.k, {
            children: (0, QO.jsx)(Hg, {})
          }), (0, QO.jsxs)("div", {
            className: "HotBarRow",
            children: [TO ? (0, QO.jsx)(hD, {}) : (0, QO.jsx)(cD, {}), (0, QO.jsx)(oD, {})]
          })]
        })
      })),
      EX = (0, SO.memo)((function(OO) {
        let {
          showChat: DO
        } = OO;
        const {
          t: MO
        } = (0, UO.E)(), {
          clientEscMenuOptions: TO,
          sessionReplayRecording: HO,
          isTouchScreen: uO
        } = (0, CO.n)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, jO.b)();
        const {
          userContext: kO,
          isUserContextUpdating: aO
        } = (0, pO.d)(), LO = (0, ZO.i)("hideCoordinates"), {
          lobbyName: zO,
          shownLobbyName: EO
        } = (0, vO.i)("connectedGame"), PO = (0, gO.b)(), [xO, XO] = (0, SO.useState)(null);
        (0, SO.useEffect)((() => {
          aO || hI.d.getFavouriteLobbies(kO).then((OO => {
            console.log("Got favourite lobbies", OO), XO(OO)
          }))
        }), [aO, kO]);
        const wO = (0, SO.useRef)(null);
        return (0, SO.useLayoutEffect)((() => {
          const OO = wO.current,
            DO = document.documentElement,
            MO = new ResizeObserver((() => {
              DO.style.setProperty("--InGameHeaderRowsHeight", `${OO.offsetHeight}px`)
            }));
          return MO.observe(OO), () => {
            MO.disconnect(), DO.style.removeProperty("--InGameHeaderRowsHeight")
          }
        }), []), lI(wO), (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsxs)("div", {
            className: IO()(qH.n, {
              Touchscreen: uO
            }),
            ref: wO,
            children: [(0, QO.jsxs)("div", {
              className: "InGameHeader",
              children: [(0, QO.jsxs)("div", {
                className: "InGameHeaderLogo",
                onMouseDown: OO => {
                  OO.stopPropagation(), OO.preventDefault()
                },
                onClick: () => {
                  LD.i.toggleFromKey(gD.u)
                },
                children: [(0, QO.jsx)(Ku.c, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), (0, QO.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, QO.jsxs)("div", {
                className: "InGameHeaderGameName",
                children: [null === PO && (0, QO.jsx)(Ku.c, {}), PO]
              }), (0, QO.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, QO.jsx)("div", {
                className: "InGameHeaderLobbyName",
                children: EO
              }), (0, Vu.C)(zO) && (0, QO.jsx)(lO.d, {
                tooltipInner: (0, QO.jsx)("div", {
                  children: MO(null !== xO && xO.includes(zO) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
                }),
                children: (0, QO.jsx)("div", {
                  children: (0, QO.jsx)(KS.y, {
                    isLiked: null !== xO && xO.includes(zO),
                    onClick: () => {
                      try {
                        if (!xO) return;
                        xO.includes(zO) ? (hI.d.unfavouriteLobby(kO, zO).catch((OO => {
                          console.error("Failed to favourite lobby", OO)
                        })), XO(xO.filter((OO => OO !== zO)))) : (hI.d.favouriteLobby(kO, zO).catch((OO => {
                          console.error("Failed to favourite lobby", OO)
                        })), XO([...xO, zO]))
                      } catch (OO) {
                        console.error("Failed to like lobby", OO)
                      }
                    },
                    isLoading: null === xO
                  })
                })
              }), (0, QO.jsx)(qg, {})]
            }), (0, QO.jsx)(GL, {
              show: TO.showFPS,
              asText: HO
            }), !LO && TO.showCoordinates && (0, QO.jsx)(Dg, {}), !LO && TO.showChunkCoordinates && (0, QO.jsx)(Mg, {}), (0, QO.jsx)(Ng, {})]
          }), (0, QO.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, QO.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: DO && (0, QO.jsx)(YM, {})
            })
          })]
        })
      })),
      PX = (0, SO.memo)((function() {
        var OO, DO;
        (0, jO.b)();
        const MO = (0, ZO.l)("RightInfoText"),
          TO = null !== (OO = null === (DO = (0, ZO.i)("survivalOnboarding")) || void 0 === DO ? void 0 : DO.goals) && void 0 !== OO ? OO : null,
          [HO, uO] = (0, SO.useState)(null);
        (0, PD.r)(HO, ".RightElements");
        const kO = (0, SO.useRef)(null),
          LO = (0, kH.e)(kO, "y", String(MO.hasText)),
          {
            isTouchScreen: gO
          } = (0, CO.n)(["isTouchScreen"]);
        return MO.hasText || TO ? (0, QO.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, QO.jsxs)("div", {
            ref: uO,
            className: "RightInfoStack",
            children: [TO && (0, QO.jsx)(NO, {
              goals: TO
            }), (0, QO.jsx)(Wg, {
              ref: kO,
              text: MO,
              className: IO()("RightInfoDiv", {
                Scrollable: gO && (LO.before || LO.after)
              }),
              children: (0, QO.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, QO.jsx)(aO.d, {
                  text: MO.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  42427: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => sO
    });
    var TO = MO(63),
      SO = MO(80),
      HO = MO(1348),
      IO = MO.n(HO),
      uO = MO(13),
      kO = MO(6065),
      aO = MO(18),
      QO = MO(1489),
      LO = MO(41813),
      gO = MO(12691),
      zO = MO(1410),
      EO = MO(4486),
      PO = MO(12639),
      xO = MO(12669),
      XO = MO(42376),
      pO = MO(41934),
      wO = MO(12684),
      CO = MO(4882),
      ZO = MO(1687),
      KO = MO(748);
    MO(12711);
    var UO = MO(1386);

    function sO() {
      const {
        t: OO
      } = (0, QO.E)(), {
        userContext: DO
      } = (0, zO.d)(), MO = (0, TO.useMemo)((() => (0, PO.m)((0, EO.v)(DO))), [DO, DO.getOwnedCosmeticPacks(), DO.dailyDrop]), HO = (0, TO.useRef)(MO);
      HO.current = MO;
      const [IO, sO] = (0, TO.useState)(null), [RO, jO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        (0, CO.m)();
        const OO = function() {
          return OO = (0, ZO.i)("joinWarm"), DO = KO.b.join_wait_prewarm_v1, "on" === OO ? null : "off" === OO ? "joinWarm=off" : "join_waits" === DO ? null : "control arm";
          var OO, DO
        }();
        if (null !== OO) return void(0, gO.A)(OO);
        const DO = "nearZero" === (0, xO.c)();
        let MO, TO = !1,
          SO = !1,
          IO = () => {},
          QO = null,
          zO = !1,
          EO = "pending",
          UO = null;
        const AO = () => !TO && (0, LO.i)() && !uO.e.get("isAppSkipped"),
          RO = () => {
            const OO = (0, PO.h)(HO.current),
              DO = OO.join(" ");
            if (null === UO || UO.urls !== DO) {
              const MO = {
                urls: DO,
                decoded: "pending"
              };
              UO = MO, (0, wO.e)(OO, wO.b, {
                lowPriority: !0
              }).then((OO => {
                MO.decoded = OO, iO()
              }))
            }
            return "decoded" === UO.decoded
          },
          eO = () => {
            let OO = !1;
            if (DO) {
              const DO = (0, PO.k)(HO.current),
                TO = DO >= 0 && !(0, CO.n)("emote wheel highlight");
              if (!(0, CO.n)("emote wheel closed") || TO && !zO) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (TO) {
                var MO;
                if (RO()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: DO
                };
                OO = "pending" === (null === (MO = UO) || void 0 === MO ? void 0 : MO.decoded)
              }
            }
            const TO = (0, XO.m)("all");
            if (void 0 !== TO) {
              if ("decoded" === EO) return {
                kind: "line",
                look: (0, CO.e)(XO.l[TO][0]),
                line: TO
              };
              OO = OO || "pending" === EO
            }
            return OO ? "wait" : null
          },
          yO = (OO, DO) => {
            const MO = performance.now(),
              HO = (0, CO.o)(OO.look),
              uO = IO => {
                QO = null, TO || ("line" === OO.kind ? jO(null) : sO({
                  jL: !1,
                  highlightSlotIdx: null
                })), IO && HO(), (0, gO.y)(OO.look, IO ? "drawn" : "cut short as the join's waits closed", performance.now() - MO), DO(), SO = !1
              };
            QO = () => {
              IO(), uO(!1)
            }, "line" === OO.kind ? jO(OO.line) : (zO = !0, sO({
              jL: !0,
              highlightSlotIdx: OO.highlightSlotIdx
            })), IO = (0, wO.d)((() => {
              if ("emote wheel highlight" !== OO.look) return uO(!0), void iO();
              const DO = setTimeout((() => {
                uO(!0), iO()
              }), xO.b);
              IO = () => {
                clearTimeout(DO)
              }
            }))
          };

        function iO() {
          if (SO || !AO()) return;
          const OO = eO();
          if ("wait" !== OO) {
            if (null === OO) return zO = !1, void sO(null);
            SO = !0, IO = (0, wO.k)(wO.i, (OO => {
              const DO = AO() ? eO() : null;
              if ("wait" === DO || null === DO) return OO(), SO = !1, void iO();
              yO(DO, OO)
            }))
          }
        }
        const YO = () => {
            null !== QO ? QO() : (IO(), SO = !1)
          },
          WO = () => {
            YO(), zO = !1, sO(null)
          };
        (0, wO.e)(Object.values(pO.b), XO.d, {
          lowPriority: !0
        }).then((OO => {
          EO = OO, iO()
        })), RO();
        const fO = (0, LO.l)((() => {
            clearTimeout(MO), (0, LO.i)() ? iO() : MO = setTimeout((() => {
              (0, LO.i)() || WO()
            }), 0)
          })),
          NO = kO.b.onShownPackChange(CO.m),
          lO = aO.k.subscribe("appManagerUpdated|isAppSkipped", (OO => {
            OO ? WO() : iO()
          }));
        return iO(), () => {
          TO = !0, clearTimeout(MO), fO(), NO(), aO.k.unsubscribe(lO), YO()
        }
      }), []), (0, UO.jsxs)(UO.Fragment, {
        children: [null !== IO && (0, SO.createPortal)((0, UO.jsx)(AO, {
          slots: MO,
          look: IO,
          centreLabel: (0, PO.i)(MO, IO.highlightSlotIdx, OO)
        }), document.body), null !== RO && (0, UO.jsx)(XO.g, {
          index: RO
        })]
      })
    }

    function AO(OO) {
      let {
        slots: DO,
        look: MO,
        centreLabel: SO
      } = OO;
      const HO = (0, TO.useRef)(null);
      return (0, TO.useLayoutEffect)((() => {
        var OO;
        null === (OO = HO.current) || void 0 === OO || OO.toggleAttribute("inert", !0)
      }), []), (0, UO.jsx)("div", {
        ref: HO,
        className: IO()((0, PO.j)({
          closed: !0,
          closedDrawing: MO.jL,
          closedHighlight: null !== MO.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, UO.jsx)(PO.e, {
          slots: DO,
          highlightedSlotIdx: MO.highlightSlotIdx,
          centreLabel: SO
        })
      })
    }
  },
  42416: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => RO
    });
    var TO = MO(63),
      SO = MO(42424),
      HO = MO(2558),
      IO = MO(2783),
      uO = MO(654),
      kO = MO(18),
      aO = MO(1348),
      QO = MO.n(aO),
      LO = MO(41879),
      gO = MO(4853),
      zO = MO(5443),
      EO = MO(4872),
      PO = MO(4860),
      xO = MO(6593),
      XO = MO(41887),
      pO = MO(13),
      wO = MO(2661),
      CO = MO(4189),
      ZO = MO(372),
      KO = MO(7851),
      UO = MO(2654),
      sO = MO(96),
      AO = MO(1386);
    const RO = (0, TO.memo)((function() {
      const OO = (0, SO.e)(),
        DO = (0, UO.i)("players"),
        MO = (0, UO.i)("lobbyLeaderboardRows"),
        IO = (0, UO.i)("hiddenPlayerNames"),
        kO = (0, TO.useRef)(null),
        [aO, LO] = (0, TO.useReducer)((OO => OO + 1), 0);
      if ((0, TO.useEffect)((() => (0, wO.b)((() => {
          LO()
        }))), []), !OO) return null;
      const gO = [...DO.ids],
        EO = {},
        PO = {};
      for (const TO of gO) {
        var xO, XO;
        EO[TO] = null === (xO = MO[TO]) || void 0 === xO ? void 0 : xO.colour;
        const OO = null === (XO = MO[TO]) || void 0 === XO ? void 0 : XO.values;
        OO && (PO[TO] = {
          ...OO
        })
      }
      const pO = Object.keys(OO);
      pO.sort(((DO, MO) => OO[DO].sortPriority - OO[MO].sortPriority)), gO.sort(((DO, MO) => {
        if (!PO[DO] || !PO[MO]) return 0;
        for (const TO of pO) {
          const SO = PO[DO][TO],
            HO = PO[MO][TO];
          let IO = 0;
          if ("string" == typeof SO && "string" == typeof HO ? IO = SO.localeCompare(HO) : "number" == typeof SO && "number" == typeof HO ? IO = SO - HO : "number" == typeof SO && "string" == typeof HO ? IO = 1 : "string" == typeof SO && "number" == typeof HO && (IO = -1), IO) return IO * ("ascending" === OO[TO].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const TO of gO) {
        var sO, RO, eO;
        const {
          name: OO,
          ranks: SO,
          cosmetics: HO
        } = DO.byId[TO], IO = [], kO = null !== (sO = null === (RO = MO[TO]) || void 0 === RO || null === (eO = RO.tags) || void 0 === eO ? void 0 : eO.flatMap((OO => 0 === OO.length ? OO : [...OO, String.fromCharCode(8198)]))) && void 0 !== sO ? sO : [];
        IO.push(...kO), IO.push(...(0, ZO.s)(SO, OO, (null === HO || void 0 === HO ? void 0 : HO.nameColour) === uO.c || null === HO || void 0 === HO ? void 0 : HO.nameColour)), PO[TO] ??= {}, PO[TO].name = IO
      }

      function yO(OO, MO) {
        if (PO[OO] && void 0 !== PO[OO][MO]) {
          if ("name" === MO) {
            const {
              name: TO,
              cosmetics: SO
            } = DO.byId[OO];
            return (0, AO.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [SO && (0, AO.jsx)(CO.e, {
                cosmetics: SO
              }), " ", (0, AO.jsx)(HO.d, {
                text: PO[OO][MO],
                friendBadgeFor: (0, wO.d)(TO, IO) ? TO : void 0
              })]
            })
          }
          return (0, AO.jsx)(HO.d, {
            text: PO[OO][MO]
          })
        }
        return ""
      }
      const iO = Object.keys(OO).filter((DO => !0 !== OO[DO].hidden)).map((DO => {
        var MO;
        return {
          key: DO,
          header: (0, AO.jsx)("div", {
            className: QO()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === DO
            }),
            children: (0, AO.jsx)(HO.d, {
              text: null !== (MO = OO[DO].displayName) && void 0 !== MO ? MO : ""
            })
          })
        }
      }));
      return (0, AO.jsx)("div", {
        ref: kO,
        className: "LobbyLeaderboard",
        children: (0, AO.jsx)(KO.b, {
          columns: iO,
          rows: gO,
          getRowKey: OO => OO,
          renderRow: MO => {
            const TO = MO !== DO.localId;
            return (0, AO.jsx)(jO, {
              playerId: MO,
              playerName: DO.byId[MO].name,
              isOtherPlayer: TO,
              opensProfileCard: (0, zO.m)(TO, DO.byId[MO].name, IO),
              lobbyLeaderboardInfo: OO,
              getPlayerValue: yO,
              playerColors: EO
            })
          }
        })
      })
    }));

    function jO(OO) {
      let {
        playerId: DO,
        playerName: MO,
        isOtherPlayer: SO,
        opensProfileCard: HO,
        lobbyLeaderboardInfo: uO,
        getPlayerValue: aO,
        playerColors: wO
      } = OO;
      const CO = (0, TO.useRef)(null),
        ZO = wO[DO],
        KO = (0, TO.useMemo)((() => (0, IO.c)(ZO, (OO => CSS.supports("color", OO)))), [ZO]),
        UO = Object.keys(uO).filter((OO => !0 !== uO[OO].hidden));
      var RO, jO, eO;
      RO = CO, jO = KO.backgroundImage, eO = UO.join("\n"), (0, TO.useLayoutEffect)((() => {
        const OO = RO.current;
        if (!jO || !OO) return;
        const DO = [...OO.querySelectorAll(".LobbyLeaderboardValueBg")],
          MO = DO.map((OO => OO.parentElement)),
          TO = () => {
            const TO = OO.offsetWidth,
              SO = MO.map((OO => OO.offsetLeft + OO.clientLeft));
            DO.forEach(((OO, DO) => {
              OO.style.backgroundSize = `${TO}px 100%`, OO.style.backgroundPosition = SO[0] - SO[DO] + "px 0"
            }))
          };
        TO();
        const SO = new ResizeObserver(TO);
        for (const HO of MO) SO.observe(HO);
        return () => {
          SO.disconnect();
          for (const OO of DO) OO.style.backgroundSize = "", OO.style.backgroundPosition = ""
        }
      }), [RO, jO, eO]), (0, TO.useEffect)((() => () => {
        gO.c.closeIfOwner(CO)
      }), []);
      const yO = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            kO.k.kL("OpenReportMenu", {
              playerEId: DO,
              playerName: MO,
              xu: null,
              serverChatMsgId: null
            })
          }
        },
        iO = () => ({
          ...(0, zO.j)(DO, MO),
          showLocation: !1,
          status: null,
          extraActions: [yO],
          moderationActions: null === MO ? [] : (0, XO.b)(MO),
          friendRequestSource: "leaderboard"
        });
      return (0, AO.jsxs)("tr", {
        ref: CO,
        className: QO()({
          LobbyLeaderboardOwnRow: !SO
        }),
        "data-pad-focusable": HO || void 0,
        [gO.g]: HO || void 0,
        onClick: HO ? () => {
          var OO;
          gO.c.toggle(CO, {
            ...iO(),
            anchor: null !== (OO = CO.current.querySelector(".PlayerPfpAndName")) && void 0 !== OO ? OO : CO.current
          })
        } : void 0,
        onContextMenu: HO ? OO => {
          (0, EO.h)(CO, OO, iO(), pO.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: HO ? OO => {
          (0, PO.e)(OO, (() => (0, zO.j)(DO, MO).playerSocialPreview))
        } : void 0,
        children: [UO.map((OO => (0, AO.jsxs)("td", {
          className: QO()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === OO,
            LobbyLeaderboardValueHighlighted: !SO
          }),
          children: [(0, AO.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: aO(DO, OO)
          }), (0, AO.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: KO
          })]
        }, OO))), SO && !HO && (0, AO.jsx)(LO.e, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: CO,
          options: [{
            icon: yO.icon,
            text: yO.text,
            onPointerDown: yO.onClick
          }, ...null === MO || sO.featureFlags.useSocialFeatures ? [] : (0, xO.d)(null, MO)]
        })]
      })
    }
  },
  42071: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => CO,
      d: () => ZO,
      g: () => UO,
      h: () => wO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1489),
      IO = MO(2654),
      uO = MO(1844),
      kO = MO(4189),
      aO = MO(2558),
      QO = MO(42068),
      LO = MO(42078),
      gO = MO(7765);
    const zO = 3,
      EO = XO((0, gO.b)("#35436e"));

    function PO(OO) {
      const DO = (0, gO.b)(OO);
      if (xO(DO)) return OO;
      for (let MO = 5; MO < 100; MO += 5) {
        const OO = (0, gO.b)((0, gO.d)(DO.map((OO => OO + (255 - OO) * MO / 100))));
        if (xO(OO)) return (0, gO.d)(OO)
      }
      return "#ffffff"
    }

    function xO(OO) {
      return DO = XO(OO), MO = EO, (Math.max(DO, MO) + .05) / (Math.min(DO, MO) + .05) >= zO;
      var DO, MO
    }

    function XO(OO) {
      const [DO, MO, TO] = OO.map((OO => {
        const DO = OO / 255;
        return DO <= .03928 ? DO / 12.92 : ((DO + .055) / 1.055) ** 2.4
      }));
      return .2126 * DO + .7152 * MO + .0722 * TO
    }
    var pO = MO(1386);

    function wO(OO) {
      var DO;
      let {
        xL: MO,
        group: TO
      } = OO;
      const SO = null === (DO = MO.teamLabels) || void 0 === DO ? void 0 : DO[TO.team];
      return (0, pO.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === TO.colour ? void 0 : PO(TO.colour)
        },
        children: [void 0 !== SO && (0, pO.jsx)(aO.d, {
          text: SO
        }), void 0 === SO && TO.team]
      })
    }

    function CO(OO) {
      let {
        row: DO
      } = OO;
      const {
        t: MO
      } = (0, HO.E)();
      return DO.isMvp || DO.isSvp ? (0, pO.jsx)("span", {
        className: SO()("PostMatchTag", DO.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: MO(DO.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function ZO(OO) {
      let {
        row: DO
      } = OO;
      const {
        t: MO
      } = (0, HO.E)();
      return !0 !== DO.left ? null : (0, pO.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: MO("postMatch:left")
      })
    }
    const KO = 6;

    function UO(OO) {
      let {
        view: DO
      } = OO;
      const MO = DO.groups.flatMap((OO => {
        if (DO.xL.teams || OO.rows.length <= KO) return [{
          key: OO.team,
          group: OO
        }];
        const MO = Math.ceil(OO.rows.length / 2);
        return [{
          key: `${OO.team}-1`,
          group: {
            ...OO,
            rows: OO.rows.slice(0, MO)
          }
        }, {
          key: `${OO.team}-2`,
          group: {
            ...OO,
            rows: OO.rows.slice(MO)
          }
        }]
      }));
      return (0, pO.jsx)("div", {
        className: SO()("PostMatchScoreboard", {
          SingleTable: 1 === MO.length
        }),
        children: MO.map((OO => (0, pO.jsx)(sO, {
          view: DO,
          group: OO.group
        }, OO.key)))
      })
    }

    function sO(OO) {
      var DO;
      let {
        view: MO,
        group: TO
      } = OO;
      const {
        t: aO
      } = (0, HO.E)(), gO = (0, IO.i)("players"), {
        columns: zO
      } = MO.xL, EO = !MO.xL.teams;
      return (0, pO.jsxs)("table", {
        className: SO()("PostMatchTable", {
          Won: TO.won
        }),
        style: {
          "--teamColour": null !== (DO = TO.colour) && void 0 !== DO ? DO : void 0
        },
        children: [(0, pO.jsx)("thead", {
          children: (0, pO.jsxs)("tr", {
            children: [(0, pO.jsxs)("th", {
              className: "PostMatchTableName",
              children: [EO && aO("postMatch:player"), !EO && (0, pO.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, pO.jsx)(wO, {
                  xL: MO.xL,
                  group: TO
                }), TO.won && (0, pO.jsx)(uO.b, {
                  name: "trophy"
                })]
              })]
            }), zO.map((OO => (0, pO.jsx)("th", {
              children: (0, pO.jsx)(LO.d, {
                column: OO
              })
            }, OO.key)))]
          })
        }), (0, pO.jsx)("tbody", {
          children: TO.rows.map((OO => {
            const DO = (0, QO.i)(OO, gO.byId);
            return (0, pO.jsxs)("tr", {
              className: SO()({
                IsLocal: OO.isLocal,
                Won: OO.won,
                Left: !0 === OO.left
              }),
              children: [(0, pO.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, pO.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [EO && (0, pO.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: !0 === OO.left ? null : (0, QO.g)(OO)
                  }), (0, pO.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: DO && (0, pO.jsx)(kO.e, {
                      cosmetics: DO
                    })
                  }), (0, pO.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: OO.name
                  }), (0, pO.jsx)(CO, {
                    row: OO
                  }), (0, pO.jsx)(ZO, {
                    row: OO
                  })]
                })
              }), zO.map((DO => {
                var MO;
                return (0, pO.jsx)("td", {
                  children: null !== (MO = OO.stats[DO.key]) && void 0 !== MO ? MO : 0
                }, DO.key)
              }))]
            }, OO.index)
          }))
        })]
      })
    }
  },
  42078: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO
    });
    var TO = MO(1844),
      SO = MO(2743),
      HO = MO(2558),
      IO = MO(1386);

    function uO(OO) {
      let {
        column: DO
      } = OO;
      const MO = DO.icon;
      return void 0 === MO ? null : "item" in MO ? (0, IO.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, IO.jsx)(SO.e, {
          itemName: MO.item,
          amount: 0
        })
      }) : (0, IO.jsx)(TO.b, {
        className: "PostMatchStatIcon",
        name: MO.icon
      })
    }

    function kO(OO) {
      let {
        column: DO
      } = OO;
      return (0, IO.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, IO.jsx)(uO, {
          column: DO
        }), (0, IO.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, IO.jsx)(HO.d, {
            text: DO.label
          })
        })]
      })
    }
  },
  42068: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => LO,
      d: () => uO,
      e: () => aO,
      g: () => QO,
      i: () => gO,
      k: () => IO
    });
    var TO = MO(390),
      SO = MO(7195);
    const HO = 4;

    function IO(OO) {
      return Math.min(OO.winners.length, HO)
    }

    function uO(OO, DO) {
      var MO;
      const SO = new Set(OO.winnerIndices),
        HO = new Set(OO.svpIndices),
        IO = OO.players.map(((MO, IO) => {
          var uO;
          return {
            ...MO,
            index: IO,
            isLocal: null !== DO && MO.id === DO,
            won: SO.has(IO),
            isMvp: OO.mvpIndex === IO,
            isSvp: HO.has(IO),
            colour: OO.teams && null !== MO.team && null !== (uO = (0, TO.wb)(MO.team)) && void 0 !== uO ? uO : null
          }
        })),
        uO = null !== (MO = IO.find((OO => OO.isLocal))) && void 0 !== MO ? MO : null,
        aO = OO.teams ? function(OO) {
          const DO = new Map;
          for (const TO of OO) {
            var MO;
            const OO = null !== (MO = TO.team) && void 0 !== MO ? MO : "";
            let SO = DO.get(OO);
            void 0 === SO && (SO = {
              team: OO,
              colour: TO.colour,
              won: !1,
              rows: []
            }, DO.set(OO, SO)), SO.won ||= TO.won, SO.rows.push(TO)
          }
          return [...DO.values()]
        }(IO) : [{
          team: "",
          colour: null,
          won: !1,
          rows: IO
        }];
      return {
        xL: OO,
        result: kO(OO, uO),
        rows: IO,
        local: uO,
        groups: aO,
        winners: IO.filter((OO => OO.won && !0 !== OO.left)),
        winningGroup: OO.teams ? aO.find((OO => OO.won)) : void 0,
        advanced: zO(OO, IO)
      }
    }

    function kO(OO, DO) {
      switch (OO.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === DO ? "over" : DO.won ? "victory" : "defeat"
      }
    }

    function aO(OO) {
      return OO.players.some((OO => null !== OO.place))
    }

    function QO(OO) {
      var DO;
      return null !== (DO = OO.place) && void 0 !== DO ? DO : OO.index + 1
    }

    function LO(OO, DO) {
      var MO, TO;
      const HO = null === (MO = DO[OO.id]) || void 0 === MO ? void 0 : MO.cosmetics;
      return HO ? Object.entries((0, SO.j)(HO)) : null !== (TO = OO.cosmetics) && void 0 !== TO ? TO : []
    }

    function gO(OO, DO) {
      var MO;
      const TO = null === (MO = DO[OO.id]) || void 0 === MO ? void 0 : MO.cosmetics;
      return TO || (void 0 !== OO.cosmetics ? Object.fromEntries(OO.cosmetics) : void 0)
    }

    function zO(OO, DO) {
      return OO.advanced.map((OO => ({
        ...OO,
        columns: OO.columns.filter((OO => DO.some((DO => {
          var MO;
          return 0 !== (null !== (MO = DO.stats[OO.key]) && void 0 !== MO ? MO : 0)
        }))))
      }))).filter((OO => OO.columns.length > 0))
    }
  },
  42363: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => ZO,
      g: () => CO
    });
    var TO = MO(3944),
      SO = MO(1926),
      HO = MO(63),
      IO = MO(9426),
      uO = MO(3913),
      kO = MO(1609),
      aO = MO(2601),
      QO = MO(2558),
      LO = MO(1940),
      gO = MO(1489),
      zO = MO(42365),
      EO = MO(1348),
      PO = MO.n(EO),
      xO = MO(1770),
      XO = MO(1844),
      pO = MO(1579),
      wO = MO(1386);
    const CO = "SleepingOverlay";

    function ZO() {
      const {
        t: OO
      } = (0, gO.E)(), [DO, MO] = (0, HO.useState)(!1), [EO, ZO] = (0, HO.useState)(null), [UO, sO] = (0, HO.useState)(1), [AO, RO] = (0, HO.useState)(!1), [jO, eO] = (0, HO.useState)(!1), yO = (0, HO.useRef)(0), iO = (0, HO.useRef)(!1), YO = (0, HO.useRef)(!1), WO = (0, HO.useRef)(), fO = (0, HO.useRef)(null);

      function NO() {
        const OO = null !== EO && void 0 !== EO ? EO : "Rested Speed";
        aO.gameBridge.send("wakeUp", jO ? OO : null), fO.current = null, MO(!1), ZO(null), sO(1), RO(!1), eO(!1)
      }

      function lO() {
        return !AO && (NO(), !0)
      }
      return (0, SO.f)("PlayerPhysicsTypeUpdate", (OO => {
        OO !== fO.current && (fO.current = OO, OO === IO.q.SLEEPING ? (YO.current || (yO.current = aO.gameBridge.lookup("cameraZoom", null), YO.current = !0), iO.current = !0, aO.gameBridge.send("setCameraZoom", 3), MO(!0), sO(function() {
          for (const OO of aO.gameBridge.lookup("blocksStandingOn", null)) {
            if (zO.c.leafBeds.includes(OO)) return console.log(`Found leaf bed: ${OO}`), 1;
            if (zO.c.woolBeds.includes(OO)) return console.log(`Found woold bed: ${OO}`), 2;
            if (zO.c.strongBeds.includes(OO)) return console.log(`Found strong bed ${OO}`), 3
          }
          return 1
        }())) : (YO.current = !1, MO(!1), ZO(null), sO(1)))
      })), (0, HO.useEffect)((() => () => {
        (0, kO.p)(CO)
      }), []), (0, HO.useEffect)((() => {
        DO ? (0, kO.s)(CO) : ((0, kO.p)(CO), iO.current && (aO.gameBridge.send("setCameraZoom", yO.current), iO.current = !1))
      }), [DO]), (0, pO.r)("overlay", WO, lO, DO), (0, wO.jsx)(TO.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: DO,
        timeout: 300,
        nodeRef: WO,
        unmountOnExit: !0,
        children: (0, wO.jsx)("div", {
          ref: WO,
          onClick: OO => {
            lO() && OO.stopPropagation()
          },
          children: (0, wO.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, wO.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: uO.h.map((DO => (0, wO.jsxs)(KO, {
                restedEffect: DO,
                ha: EO,
                setChosenRestedEffect: ZO,
                children: [(0, wO.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, wO.jsx)(QO.d, {
                    text: [{
                      icon: DO
                    }]
                  }), uO.g[DO].shortName]
                }), (0, wO.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: OO(uO.g[DO].description, {
                    time: uO.g[DO].effectLevelDurations[UO] / 6e4
                  })
                })]
              }, DO)))
            }), (0, wO.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, wO.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, wO.jsxs)(LO.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: OO => {
                  jO ? NO() : (RO(!0), (0, xO.ib)((() => {
                    RO(!1), eO(!0)
                  }), !0)), OO.stopPropagation()
                },
                loading: AO,
                children: [!jO && (0, wO.jsxs)(wO.Fragment, {
                  children: [(0, wO.jsx)(XO.b, {
                    name: "film"
                  }), " ", OO("classicGame:watchAdToGetRestedPerk")]
                }), jO && OO("classicGame:wakeUp")]
              }), (0, wO.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, wO.jsx)("div", {
                  className: PO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === UO
                  }),
                  children: (0, wO.jsx)(QO.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, wO.jsx)("div", {
                  className: PO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === UO
                  }),
                  children: (0, wO.jsx)(QO.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, wO.jsx)("div", {
                  className: PO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === UO
                  }),
                  children: (0, wO.jsx)(QO.d, {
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
    const KO = (0, HO.memo)((function(OO) {
      let {
        children: DO,
        restedEffect: MO,
        ha: TO,
        setChosenRestedEffect: SO
      } = OO;
      return MO === TO ? (0, wO.jsx)(LO.m, {
        onClick: OO => {
          OO.stopPropagation()
        },
        children: DO
      }) : (0, wO.jsx)(LO.i, {
        onClick: OO => {
          SO(MO), OO.stopPropagation()
        },
        children: DO
      })
    }))
  },
  7851: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1386);

    function uO(OO) {
      let {
        columns: DO,
        rows: MO,
        getRowKey: SO,
        renderRow: uO,
        className: kO
      } = OO;
      return (0, IO.jsxs)("table", {
        className: HO()("Table", kO),
        children: [(0, IO.jsx)("thead", {
          children: (0, IO.jsx)("tr", {
            children: DO.map((OO => (0, IO.jsx)("th", {
              children: OO.header
            }, OO.key)))
          })
        }), (0, IO.jsx)("tbody", {
          children: MO.map(((OO, DO) => (0, IO.jsx)(TO.Fragment, {
            children: uO(OO, DO)
          }, SO(OO))))
        })]
      })
    }
  },
  42124: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO
    });
    var TO = MO(12559),
      SO = MO(2654),
      HO = MO(1926);

    function IO(OO) {
      (0, SO.b)("shotDamageToShow", OO);
      const DO = (0, TO.h)(OO);
      (0, HO.f)("yourAttackHit", DO), (0, HO.f)("localGunHitmarker", OO), (0, HO.f)("damagedByOtherPlayer", DO)
    }
  },
  42173: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => LO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(2236),
      uO = MO(1940),
      kO = MO(1951),
      aO = MO(1844),
      QO = MO(1386);

    function LO(OO) {
      let {
        label: DO,
        icon: MO,
        placeholder: SO,
        onSubmit: LO
      } = OO;
      const gO = (0, TO.useRef)(null),
        [zO, EO] = (0, TO.useState)(""),
        [PO, xO] = (0, TO.useState)("Enter"),
        [XO, pO] = (0, TO.useState)(null);
      (0, TO.useEffect)((() => {
        if ("Success" !== PO && "Error" !== PO) return;
        const OO = setTimeout((() => {
          "Success" === PO && gO.current && (gO.current.value = "", EO("")), xO("Enter")
        }), "Success" === PO ? 1e3 : 4e3);
        return () => {
          clearTimeout(OO)
        }
      }), [PO]);
      const wO = () => {
        const OO = zO.trim();
        "" !== OO && "Enter" === PO && (xO("Loading"), LO(OO).then((OO => {
          gO.current && ("error" in OO ? null === OO.error ? xO("Enter") : (pO(OO.error), xO("Error")) : xO("Success"))
        })))
      };
      return (0, QO.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: OO => {
          OO.target === gO.current && "Escape" !== OO.key && OO.stopPropagation()
        },
        children: [(0, QO.jsxs)("div", {
          className: HO()("AddFriendBodyOverlay", `AddFriendBodyOverlay${PO}`),
          children: ["Loading" === PO && (0, QO.jsx)(kO.c, {}), "Success" === PO && (0, QO.jsx)(aO.b, {
            name: "check"
          }), "Error" === PO && XO]
        }), (0, QO.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, QO.jsx)(IO.b, {
            className: "PlayerSearchInput",
            domRef: gO,
            maxLength: 32,
            placeholderText: SO,
            ariaLabel: SO,
            stopPropagation: !1,
            onValueChange: OO => {
              EO(OO)
            },
            onEnter: wO
          }), (0, QO.jsxs)(uO.f, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== PO || "" === zO.trim(),
            onClick: wO,
            children: [(0, QO.jsx)(aO.b, {
              name: MO
            }), " ", DO]
          })]
        })]
      })
    }
  },
  42152: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(1844),
      kO = MO(1386);
    const aO = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      QO = ["unlisted", "public", "whitelist", "private"];

    function LO(OO) {
      let {
        visibility: DO,
        onPick: MO
      } = OO;
      const {
        t: SO
      } = (0, IO.E)(), LO = (0, TO.useRef)([]);
      return (0, kO.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": SO("worldSocial:whoCanJoin"),
        children: QO.map(((OO, TO) => {
          const IO = OO === DO;
          return (0, kO.jsxs)("button", {
            ref: OO => {
              LO.current[TO] = OO
            },
            type: "button",
            className: HO()("WorldSocialTile", {
              WorldSocialTileSelected: IO
            }),
            "aria-pressed": IO,
            tabIndex: IO ? 0 : -1,
            onKeyDown: OO => {
              ((OO, DO) => {
                const MO = "ArrowRight" === OO.key || "ArrowDown" === OO.key ? 1 : "ArrowLeft" === OO.key || "ArrowUp" === OO.key ? -1 : 0;
                var TO;
                0 !== MO && (OO.preventDefault(), null === (TO = LO.current[(DO + MO + QO.length) % QO.length]) || void 0 === TO || TO.focus())
              })(OO, TO)
            },
            onClick: () => {
              MO(OO)
            },
            children: [(0, kO.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, kO.jsx)(uO.b, {
                name: aO[OO]
              })
            }), (0, kO.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, kO.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: SO(`worldSocial:${OO}`)
              }), (0, kO.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: SO(`worldSocial:${OO}Description`)
              })]
            })]
          }, OO)
        }))
      })
    }
  },
  42169: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO
    });
    var TO = MO(1489),
      SO = MO(5299),
      HO = MO(6797),
      IO = MO(1386);

    function uO(OO) {
      let {
        fL: DO,
        children: MO,
        ...uO
      } = OO;
      const {
        t: kO
      } = (0, TO.E)();
      return (0, IO.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          DO.onChange(!DO.on)
        },
        children: (0, IO.jsx)(SO.i, {
          ...uO,
          opensProfileCard: !1,
          children: (0, IO.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: OO => {
              OO.stopPropagation()
            },
            children: [MO, (0, IO.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, IO.jsx)(HO.c, {
                checked: DO.on,
                disabled: !1,
                ariaLabel: kO("worldSocial:letJoin", {
                  playerName: uO.playerSocialPreview.name
                }),
                onChange: OO => {
                  DO.onChange(OO.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42147: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => xO
    });
    var TO = MO(63),
      SO = MO(1489),
      HO = MO(2160),
      IO = MO(96),
      uO = MO(13),
      kO = MO(1960),
      aO = MO(5342),
      QO = MO(6701),
      LO = MO(38822),
      gO = MO(1940),
      zO = MO(1844),
      EO = MO(1564),
      PO = MO(1386);

    function xO(OO) {
      let {
        worldCode: DO,
        message: MO,
        discordInvite: xO
      } = OO;
      const {
        t: XO
      } = (0, SO.E)(), {
        isTouchScreen: pO
      } = (0, uO.n)(["isTouchScreen"]), wO = IO.featureFlags.canUseInviteLinks, CO = (0, LO.i)(wO && null === MO), [ZO, KO] = (0, aO.k)(), UO = (0, TO.useRef)(null);
      if (null !== MO) return (0, PO.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, PO.jsx)(zO.b, {
          name: "lock"
        }), (0, PO.jsx)("span", {
          children: MO
        })]
      });
      const sO = wO ? CO : DO,
        AO = pO && wO && (0, aO.e)();
      return (0, PO.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!wO && (0, PO.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: XO("worldSocial:worldCode")
        }), (0, PO.jsx)(EO.b, {
          as: "input",
          level: 2,
          surface: "input",
          ref: UO,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== sO && void 0 !== sO ? sO : "",
          "aria-label": XO(wO ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: OO => {
            OO.currentTarget.select()
          }
        }), (0, PO.jsxs)(gO.f, {
          className: "WorldSocialCopy",
          disabled: null === sO,
          onClick: () => {
            null !== sO && (0, aO.i)(sO, {
              useShareSheet: AO,
              onOutcome: OO => {
                if ((0, kO.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== OO || wO ? OO : "code"
                  }), "copied" === OO) KO();
                else if ("failed" === OO) {
                  var DO;
                  null === (DO = UO.current) || void 0 === DO || DO.focus(), HO.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, PO.jsx)(zO.b, {
            name: ZO ? "check" : AO ? "up-from-bracket" : "copy"
          }), " ", XO(ZO ? "general:copied" : AO ? "worldSocial:share" : "general:copy")]
        }), xO && (0, PO.jsxs)(gO.f, {
          className: "WorldSocialCopy",
          onClick: QO.openDiscordInvite,
          children: [(0, PO.jsx)(zO.b, {
            name: "user-plus"
          }), " ", XO("general:invite")]
        })]
      })
    }
  },
  42160: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => zO,
      f: () => gO,
      i: () => LO
    });
    var TO = MO(654),
      SO = MO(1489),
      HO = MO(2153),
      IO = MO(5299),
      uO = MO(4848),
      kO = MO(1940),
      aO = MO(42169),
      QO = MO(1386);

    function LO(OO, DO) {
      var MO;
      return {
        isError: !1,
        name: OO,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== DO && void 0 !== DO ? DO : {},
        nameColour: null !== (MO = null === DO || void 0 === DO ? void 0 : DO.nameColour) && void 0 !== MO ? MO : TO.c,
        location: {
          status: "offline"
        }
      }
    }

    function gO(OO) {
      let {
        player: DO,
        isFriend: MO = !1,
        status: TO,
        showLocation: kO = void 0 === TO,
        fL: LO,
        onSendFriendRequest: gO,
        actions: zO,
        zIndex: EO
      } = OO;
      const {
        t: PO
      } = (0, SO.E)();
      let xO = TO;
      null !== LO && void 0 !== LO && LO.on && (xO = (0, QO.jsxs)(QO.Fragment, {
        children: [null !== TO && void 0 !== TO ? TO : (0, QO.jsx)(uO.d, {
          socialPreview: DO
        }), (0, QO.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", PO("worldSocial:canJoin")]
        })]
      }));
      const XO = {
        playerSocialPreview: DO,
        isFriend: MO,
        hideFriendBadge: !0,
        onFriendRemoved: MO ? OO => {
          HO.b.removeFriendFromState(OO)
        } : void 0,
        status: xO,
        showLocation: kO,
        onSendFriendRequest: gO,
        zIndex: EO
      };
      return LO ? (0, QO.jsx)(aO.e, {
        ...XO,
        fL: LO,
        children: zO
      }) : (0, QO.jsx)(IO.i, {
        ...XO,
        opensProfileCard: !1,
        children: zO || void 0
      })
    }

    function zO(OO) {
      let {
        row: DO,
        fL: MO,
        canInvite: TO,
        invited: HO,
        onInvite: IO,
        zIndex: uO
      } = OO;
      const {
        t: aO
      } = (0, SO.E)(), LO = "online" === DO.place ? kO.f : kO.i;
      return (0, QO.jsx)(gO, {
        player: DO.friend,
        isFriend: !0,
        status: "here" === DO.place ? aO("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        fL: MO,
        zIndex: uO,
        actions: TO && (0, QO.jsx)(LO, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: HO,
          onClick: IO,
          ariaLabel: `${aO("worldSocial:invite")} ${DO.friend.name}`,
          children: aO(HO ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42133: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      g: () => IO,
      k: () => aO
    });
    var TO = MO(63),
      SO = MO(3053),
      HO = MO(2160);

    function IO(OO) {
      const DO = {
        lobbyName: OO,
        answer: null,
        response: SO.e.getSocialSettings(OO)
      };
      return DO.response.then((OO => {
        DO.answer = OO
      })), DO
    }
    const uO = new Map;

    function kO(OO) {
      uO.set(OO.lobbyName, OO)
    }

    function aO(OO) {
      const [DO] = (0, TO.useState)((() => function(OO) {
        var DO;
        const MO = null !== (DO = uO.get(OO)) && void 0 !== DO ? DO : null;
        return null !== MO && void 0 !== MO && MO.answer && "error" in MO.answer ? null : MO
      }(OO))), [MO, IO] = (0, TO.useState)((() => null !== DO && void 0 !== DO && DO.answer && "settings" in DO.answer ? DO.answer.settings : null)), [kO, aO] = (0, TO.useState)(!0), [QO, LO] = (0, TO.useState)(null !== MO), gO = (0, TO.useRef)(MO);
      gO.current = MO;
      const zO = (0, TO.useRef)(0),
        EO = (0, TO.useRef)(0),
        PO = (0, TO.useRef)(!1),
        xO = (0, TO.useRef)(!0),
        XO = (0, TO.useCallback)((async DO => {
          const MO = ++zO.current,
            TO = await (null !== DO && void 0 !== DO ? DO : SO.e.getSocialSettings(OO));
          xO.current && MO === zO.current && (LO(!0), aO(!1), "error" in TO || IO(TO.settings))
        }), [OO]),
        pO = (0, TO.useCallback)((() => {
          aO(!0), XO()
        }), [XO]),
        wO = (0, TO.useCallback)((() => {
          EO.current > 0 ? PO.current = !0 : XO()
        }), [XO]);
      (0, TO.useEffect)((() => (xO.current = !0, uO.delete(OO), aO(!0), XO(null === DO || void 0 === DO ? void 0 : DO.response), () => {
        xO.current = !1
      })), [XO, OO, DO]);
      const CO = OO => {
        zO.current++, aO(!1), gO.current = OO, IO(OO)
      };
      return {
        settings: MO,
        loading: kO,
        answered: QO,
        retry: pO,
        refresh: wO,
        change: async function(DO, MO) {
          let {
            quiet: TO = !1,
            onAnswer: IO
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const uO = gO.current;
          if (null === uO) return !1;
          CO(MO(uO)), EO.current > 0 && (PO.current = !0), EO.current++;
          const kO = await SO.e.setSocialSettings(OO, DO);
          EO.current--;
          const aO = !("error" in kO);
          if (!xO.current) return aO;
          if (null === IO || void 0 === IO || IO(kO), TO);
          else if ("error" in kO) HO.g.showMessage({
            translationKey: kO.error
          });
          else
            for (const OO of kO.notFound) HO.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: OO
              }
            });
          if (EO.current > 0) return aO;
          const QO = PO.current;
          return PO.current = !1, !QO && "settings" in kO ? CO(kO.settings) : (QO || CO(uO), XO()), aO
        }
      }
    }
  },
  42138: (OO, DO, MO) => {
    function TO(OO, DO) {
      const MO = DO.toLowerCase();
      for (const TO of OO)
        if (TO.toLowerCase() === MO) return !0;
      return !1
    }

    function SO(OO, DO, MO) {
      const SO = [],
        HO = [],
        IO = [];
      for (const uO of OO) !uO.isError && uO.name && ("inGame" === uO.location.status && uO.location.inLobbyName === DO || TO(MO, uO.name) ? HO.push({
        friend: uO,
        place: "here"
      }) : "offline" === uO.location.status ? IO.push({
        friend: uO,
        place: "offline"
      }) : SO.push({
        friend: uO,
        place: "online"
      }));
      return [...SO, ...HO, ...IO]
    }

    function HO(OO, DO, MO) {
      const SO = [],
        HO = OO.flatMap((OO => "here" === OO.place ? [OO.friend.name] : []));
      for (const IO of [...HO, ...DO]) TO(SO, IO) || TO(MO, IO) || SO.push(IO);
      return SO
    }

    function IO(OO, DO) {
      return null === OO || void 0 === OO || !OO.canManage || TO(OO.whitelist, DO) ? "none" : "whitelist" === OO.visibility ? "required" : "quiet"
    }

    function uO(OO) {
      if (null === OO) return !0;
      const {
        visibility: DO
      } = OO;
      return "public" === DO || "unlisted" === DO || "whitelist" === DO && OO.canManage
    }

    function kO(OO, DO, MO) {
      if (MO) {
        const MO = DO.filter((DO => !TO(OO.whitelist, DO)));
        return {
          ...OO,
          whitelist: [...OO.whitelist, ...MO]
        }
      }
      return {
        ...OO,
        whitelist: OO.whitelist.filter((OO => !TO(DO, OO)))
      }
    }

    function aO(OO, DO) {
      const MO = [];
      for (let TO = 0; TO < OO.length; TO += DO) MO.push(OO.slice(TO, TO + DO));
      return MO
    }
    MO.d(DO, {
      b: () => uO,
      f: () => HO,
      g: () => SO,
      h: () => TO,
      i: () => aO,
      m: () => IO,
      n: () => kO
    })
  },
  38667: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      d: () => gO,
      e: () => QO,
      h: () => uO,
      i: () => LO,
      j: () => IO
    });
    var TO = MO(2341);
    let SO = !1;
    const HO = [];

    function IO(OO) {
      if (OO !== SO) {
        SO = OO;
        for (const OO of HO) OO()
      }
    }

    function uO(OO) {
      HO.push(OO)
    }

    function kO() {
      return SO
    }
    const aO = [];

    function QO() {
      for (const OO of aO) OO()
    }

    function LO(OO) {
      aO.push(OO)
    }

    function gO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return SO || (0, TO.isTextEntry)(OO)
    }
  },
  42424: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(63),
      SO = MO(4238);

    function HO() {
      const OO = (0, SO.i)("lobbyLeaderboardInfo");
      return (0, TO.useMemo)((() => function(OO) {
        if (null === OO) return null;
        const DO = Object.entries(OO),
          MO = DO.filter((OO => {
            let [, DO] = OO;
            return void 0 !== DO
          }));
        if (MO.length === DO.length) return OO;
        const TO = Object.fromEntries(MO),
          SO = Object.keys(OO).filter((OO => !Object.hasOwn(TO, OO)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${SO.join(", ")}`), TO
      }(OO)), [OO])
    }
  },
  42066: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO
    });
    var TO = MO(107),
      SO = MO(13),
      HO = MO(2654),
      IO = MO(1770),
      uO = MO(2005);

    function kO() {
      const OO = (0, uO.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: DO,
          review: MO
        } = (0, HO.i)("connectedGame");
      return () => {
        MO ? (0, uO.navigateToHomePage)() : (0, IO.mb)((() => {
          (0, SO.l)("inGameReplay"), OO((0, TO.b)(DO))
        }), "video_start")
      }
    }
  },
  42115: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    const TO = [{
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

    function SO(OO, DO, MO) {
      const SO = Math.abs(OO - DO),
        HO = Date.now() - MO;
      for (const IO of TO)
        if (OO < IO.maxDist) return SO >= IO.hardUpdateDist || HO > IO.timeBetweenSoftChecks && SO >= IO.softUpdateDist;
      return !1
    }
  },
  42394: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => LO,
      d: () => gO
    });
    var TO = MO(675),
      SO = MO(27),
      HO = MO(12899);
    const IO = "replayFileKeptForReload",
      uO = "replayFileKeptForReloadAt",
      kO = "replayFileKeptForReloadTab",
      aO = 3e5,
      QO = 5e3;
    async function LO(OO, DO) {
      const MO = Date.now(),
        HO = {
          at: MO,
          bytes: OO,
          source: DO
        },
        aO = await Promise.race([(async () => await SO.f.setItem(uO, MO) && SO.f.setItem(IO, HO))(), (0, TO.G)(QO).then((() => !1))]);
      aO || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const LO = {
        at: MO,
        LL: aO
      };
      SO.i.setItem(kO, LO)
    }
    async function gO() {
      var OO;
      const DO = SO.i.getItem(kO);
      null !== DO && SO.i.removeItem(kO);
      const MO = Date.now(),
        TO = await SO.f.getItem(uO),
        QO = null !== DO && MO - DO.at <= aO,
        LO = null !== DO && TO === DO.at;
      let gO = null;
      if (null !== TO && (LO || ("number" !== typeof TO || MO - TO > aO)) && (gO = QO && LO && DO.LL ? await SO.f.getItem(IO) : null, await Promise.all([SO.f.removeItem(uO), SO.f.removeItem(IO)])), !QO) return null;
      if ((null === (OO = gO) || void 0 === OO ? void 0 : OO.at) !== DO.at) throw new Error(HO.e.replayNotKept.text);
      return {
        bytes: gO.bytes,
        source: gO.source
      }
    }
  },
  42387: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      e: () => HO,
      h: () => SO
    });
    const TO = [9];

    function SO(OO) {
      return TO.includes(OO)
    }

    function HO(OO) {
      return null !== OO && OO >= 3 && OO < TO[0]
    }
  },
  42384: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      d: () => HO,
      e: () => SO
    });
    const TO = [.25, .5, 1, 2, 4, 8, 16];

    function SO(OO, DO) {
      const MO = TO;
      let SO = MO.indexOf(OO);
      return -1 === SO && (SO = MO.findIndex((DO => DO >= OO)), -1 === SO && (SO = MO.length - 1)), "up" === DO ? MO[Math.min(SO + 1, MO.length - 1)] : MO[Math.max(SO - 1, 0)]
    }

    function HO(OO) {
      return OO <= TO[0]
    }

    function IO(OO) {
      return OO >= TO[TO.length - 1]
    }
  },
  41864: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      e: () => HO,
      i: () => gO,
      m: () => uO,
      p: () => kO,
      r: () => zO,
      t: () => aO
    });
    var TO = MO(18),
      SO = MO(1779);
    const HO = "clientGameKillfeedChanged";
    let IO = null;

    function uO() {
      return (0, SO.c)() ? null : IO
    }

    function kO() {
      TO.k.kL(HO)
    }

    function aO(OO) {
      return IO = OO, kO(), () => {
        IO === OO && (IO = null, kO())
      }
    }
    const QO = "clientGameHeldItemLabelChanged";
    let LO = null;

    function gO() {
      return (0, SO.c)() ? null : LO
    }

    function zO(OO) {
      return LO = OO, TO.k.kL(QO), () => {
        LO === OO && (LO = null, TO.k.kL(QO))
      }
    }
  },
  41268: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => KO,
      h: () => jO,
      l: () => eO,
      m: () => yO
    });
    var TO = MO(41275),
      SO = MO(10445),
      HO = MO(10535),
      IO = MO(41281),
      uO = MO(41289),
      kO = MO(41298),
      aO = MO(10884),
      QO = MO(11019),
      LO = MO(41302),
      gO = MO(11241),
      zO = MO(10270),
      EO = MO(11524),
      PO = MO(41304),
      xO = MO(41306),
      XO = MO(11550),
      pO = MO(41309),
      wO = MO(41311),
      CO = MO(390);
    const ZO = {
        redTeam: HO.f,
        blueTeam: xO.f,
        greenTeam: wO.i,
        yellowTeam: XO.h,
        cyanTeam: kO.h,
        whiteTeam: zO.faPlus,
        pinkTeam: QO.f,
        grayTeam: LO.h,
        blackTeam: PO.h,
        orangeTeam: pO.e,
        lilacTeam: IO.f,
        purpleTeam: gO.f,
        magentaTeam: uO.h,
        brownTeam: TO.e,
        limeTeam: SO.faBolt,
        lightGrayTeam: aO.d,
        lightBlueTeam: EO.c
      },
      KO = Object.fromEntries(Object.values(ZO).map((OO => [UO(OO), OO])));

    function UO(OO) {
      return `team-${OO.iconName}`
    }
    const sO = new Map;
    for (const [iO, YO] of Object.entries(ZO)) {
      const OO = UO(YO),
        DO = CO.H[iO];
      DO && sO.set(DO.toLowerCase(), {
        icon: OO,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let AO = !1;
    const RO = new Set;

    function jO(OO) {
      if (OO !== AO) {
        AO = OO;
        for (const OO of RO) OO()
      }
    }

    function eO(OO) {
      var DO;
      return "string" === typeof OO && AO && null !== (DO = sO.get(OO.toLowerCase())) && void 0 !== DO ? DO : null
    }

    function yO(OO) {
      return RO.add(OO), () => {
        RO.delete(OO)
      }
    }
  },
  13921: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22029: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23971: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  23978: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  23984: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  23991: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  23994: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);