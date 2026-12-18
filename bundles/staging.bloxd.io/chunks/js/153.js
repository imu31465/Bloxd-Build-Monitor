export const id = 153;
export const ids = [153];
export const modules = {
  42319: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Xe,
      g: () => Ze,
      k: () => Se,
      o: () => He,
      s: () => Fe
    });
    var Me = Ne(64),
      qe = Ne(80),
      ye = Ne(4045),
      Ye = Ne(41868),
      te = Ne(12828),
      le = Ne(2640),
      se = Ne(4959),
      Qe = Ne(1723),
      xe = Ne(23),
      Re = Ne(449),
      Le = Ne(1389),
      me = Ne(1966),
      he = Ne(12830),
      ue = (Ne(41852), Ne(1411));
    const He = Object.entries(ye.e),
      Xe = 3e4;

    function de() {
      return null === le.gameBridge.untilState("players") ? le.gameBridge.latest("players") : null
    }

    function Ve(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de();
      if ("all" === ee || le.gameBridge.latest("connectedGame").replay) return He.map((ee => {
        let [Pe] = ee;
        return Pe
      }));
      if (null === Pe) return [];
      const Ne = new Set;
      for (const ye of Pe.ids) {
        var Me, qe;
        Ne.add(null === (Me = Pe.byId[ye]) || void 0 === Me || null === (qe = Me.cosmetics) || void 0 === qe ? void 0 : qe.profileEffect)
      }
      return He.flatMap((ee => {
        let [Pe] = ee;
        return Ne.has(Pe) ? [Pe] : []
      }))
    }

    function Fe(ee) {
      var Pe;
      const Ne = de(),
        Me = Ve(ee, Ne).filter((ee => !(0, se.j)((0, se.b)(ee)))),
        qe = null === Ne ? void 0 : function(ee) {
          var Pe, Ne, Me;
          return null === ee.localId ? void 0 : null !== (Pe = null === (Ne = ee.byId[ee.localId]) || void 0 === Ne || null === (Me = Ne.cosmetics) || void 0 === Me ? void 0 : Me.profileEffect) && void 0 !== Pe ? Pe : void 0
        }(Ne),
        ye = null !== (Pe = Me.find((ee => ee === qe))) && void 0 !== Pe ? Pe : Me[0];
      return void 0 === ye ? void 0 : He.findIndex((ee => {
        let [Pe] = ee;
        return Pe === ye
      }))
    }

    function Se() {
      const [ee, Pe] = (0, Me.useState)(null), Ne = (0, Me.useRef)((() => {})), qe = (0, te.j)("chat effect", (ee => {
        const Me = "all" === (0, Qe.n)("chatWarm") ? "all" : "present",
          qe = (0, te.i)(Object.values(Ye.b), Xe, {
            lowPriority: !0
          });
        let ye = "drew",
          le = null,
          me = !1,
          ue = !1,
          de = !1,
          Se = !1,
          Ze = !1;
        const je = () => {
            var ee;
            if (Se) return;
            Se = !0;
            const Pe = Ze ? ye : 0 === Ve(Me).length ? "found no effect worn" : "drew in the join's waits";
            (0, he.F)("chat effect", Pe, performance.now() - (null !== (ee = le) && void 0 !== ee ? ee : performance.now()))
          },
          Ke = () => {
            de = !1, je()
          },
          ze = () => {
            const ee = Fe(Me);
            if (void 0 !== ee) return {
              index: ee,
              why: "worn"
            };
            const Pe = function() {
              const ee = (0, Le.x)(xe.d.get("menuStack"));
              return ee === Re.k.CUSTOMISATION || ee === Re.k.COSMETIC_SHOP || ee === Re.k.SEASON_PASS
            }() ? function() {
              const ee = He.findIndex((ee => {
                let [Pe] = ee;
                return !(0, se.j)((0, se.b)(Pe)) && !(0, se.j)((0, se.g)(Pe))
              }));
              return -1 === ee ? void 0 : ee
            }() : void 0;
            return void 0 === Pe ? void 0 : {
              index: Pe,
              why: "menu"
            }
          },
          We = () => {
            void 0 !== ze() ? (de = !0, ee.whenIdle((Ne => {
              const Me = ze();
              if (void 0 === Me) return Ne(), void Ke();
              const {
                index: qe,
                why: ye
              } = Me;
              "menu" === ye && je();
              const Ye = He[qe][0],
                te = performance.now();
              Pe(qe);
              const le = (0, se.n)((0, se.b)(Ye));
              ee.afterFrames((() => {
                Pe(null), le(), Ne(), Ze = !0, Se && (0, he.b)(Ye, performance.now() - te, ye), We()
              }))
            }))) : Ke()
          };
        Ne.current = () => {
          !ue || de || ee.over() || ee.paused() || We()
        }, ee.whenShown((() => {
          de = !1, ue = !1, Pe(null), le ??= performance.now(), qe.then((Pe => {
            ee.over() || ee.paused() || ue || (me || (me = !0, ye = "decoded" === Pe ? "drew" : "drew, its pictures timed out", (0, he.f)(Me, Ve("present"))), ue = !0, Ne.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, Me.useEffect)((() => le.gameBridge.subscribe("players", (() => {
        Ne.current()
      }))), []), (0, me.i)("appManagerUpdated|menuStack", (() => {
        Ne.current()
      })), qe && null !== ee ? (0, ue.jsx)(Ze, {
        index: ee
      }) : null
    }

    function Ze(ee) {
      let {
        index: Pe
      } = ee;
      const Ne = He[Pe];
      if (void 0 === Ne) return null;
      const [, Me] = Ne;
      return (0, qe.createPortal)((0, ue.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, ue.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, ue.jsx)(Me, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, ue.jsx)("div", {
            className: "TextFromServer",
            children: (0, ue.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  41868: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ke,
      c: () => ze
    });
    var Me = Ne(64);
    const qe = Ne.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      ye = Ne.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      Ye = Ne.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      te = Ne.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      le = Ne.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      se = Ne.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      Qe = Ne.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      xe = Ne.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      Re = Ne.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      Le = Ne.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      me = Ne.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      he = Ne.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      ue = Ne.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      He = Ne.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      Xe = Ne.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      de = Ne.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      Ve = Ne.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      Fe = Ne.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      Se = Ne.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var Ze = Ne(3258),
      je = Ne(2194);
    const Ke = {
      "aurora-cyan": qe,
      "aurora-green": ye,
      "aurora-ridge": Ye,
      "aurora-violet": te,
      "bee-comb": le,
      "candy-cane": se,
      "halloween-bat-body": Qe,
      "halloween-bat-wing": xe,
      "halloween-bat-wing-right": Re,
      "halloween-hills-far": Le,
      "halloween-hills-near": me,
      "halloween-manor": he,
      "halloween-manor-windows": ue,
      "halloween-tree": He,
      "jingle-bell": Xe,
      "jingle-bow": de,
      "jingle-garland": Ve,
      "jingle-mistletoe": Fe,
      "snowflakes-crystal": Se
    };

    function ze() {
      (0, Me.useEffect)((() => {
        (0, je.e)((() => {
          for (const ee of Object.values(Ke))(0, Ze.j)(ee)
        }))
      }), [])
    }
  },
  41802: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => QH
    });
    Ne(41793);
    var Me = Ne(2513),
      qe = Ne(64),
      ye = Ne(1373),
      Ye = Ne.n(ye),
      te = Ne(3437),
      le = Ne(1966),
      se = Ne(2610),
      Qe = Ne(1411);

    function xe() {
      const ee = 2e3,
        [Pe, Ne] = (0, qe.useState)(null),
        [Me, ye] = (0, qe.useState)(null),
        xe = (0, qe.useRef)(null);
      (0, le.i)("showBottomMessage", (Pe => {
        let {
          message: Ne,
          timeoutLength: Me = ee,
          type: qe
        } = Pe;
        ye({
          message: Ne,
          type: qe
        }), clearTimeout(xe.current), xe.current = setTimeout((() => {
          ye(null)
        }), Me)
      })), (0, le.i)("hideBottomMessage", (ee => {
        ye((Pe => (null === Pe || void 0 === Pe ? void 0 : Pe.message) === ee ? null : Pe))
      })), (0, le.i)("showPermanentBottomMessage", (ee => {
        Ne(ee)
      })), (0, qe.useEffect)((() => ((0, te.e)((() => {
        Ne(null)
      })), () => {
        clearTimeout(xe.current)
      })), []);
      const Re = Me || Pe;
      return Re ? (0, Qe.jsx)("div", {
        className: Ye()("BottomScreenMessage", Re.type),
        children: (0, Qe.jsx)(se.b, {
          text: Re.message
        })
      }) : null
    }
    var Re = Ne(38980),
      Le = Ne(29),
      me = Ne(2640),
      he = Ne(2028),
      ue = Ne(4265);

    function He() {
      let ee;
      const Pe = () => {
          clearTimeout(ee), ee = setTimeout((() => {
            me.gameBridge.latest("connectedGame").replay || (Le.l.Dx("kickedForAfk"), me.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, he.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        Ne = () => {
          clearTimeout(ee)
        };
      return window.addEventListener("focus", Ne), window.addEventListener("blur", Pe), () => {
        window.removeEventListener("blur", Pe), window.removeEventListener("focus", Ne), clearTimeout(ee)
      }
    }
    var Xe = Ne(1458),
      de = Ne(41811),
      Ve = Ne(23),
      Fe = Ne(4262),
      Se = Ne(37),
      Ze = Ne(1535);
    const je = "SeenSurvivalTouchArm";

    function Ke() {
      return (0, Qe.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, Qe.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const ze = (0, qe.memo)((function() {
      const {
        t: ee
      } = (0, Ze.D)(), Pe = (0, de.l)(), [Ne, Me] = (0, qe.useState)((() => !Se.k.getItem(je))), ye = (0, qe.useRef)(0);
      if ((0, qe.useEffect)((() => {
          if (!Ne || Pe) return;
          Se.k.setItem(je, !0);
          const ee = performance.now(),
            qe = setTimeout((() => {
              Me(!1)
            }), 9e3 - ye.current);
          return () => {
            clearTimeout(qe), ye.current += performance.now() - ee
          }
        }), [Ne, Pe]), !Ne) return null;
      const te = [
        ["Stick", ee("controls:touchCardMove")],
        ["Swipe", ee("controls:touchCardLook")],
        ["Hold", ee("controls:touchCardBreak")],
        ["Jump", ee("controls:touchCardJump")]
      ];
      return (0, Qe.jsx)("div", {
        className: Ye()("TouchControlsCard", {
          Covered: Pe
        }),
        children: te.map((ee => {
          let [Pe, Ne] = ee;
          return (0, Qe.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, Qe.jsxs)("div", {
              className: Ye()("TouchCardPicture", Pe),
              children: [(0, Qe.jsx)("div", {
                className: "TouchCardMark"
              }), (0, Qe.jsx)(Ke, {})]
            }), (0, Qe.jsx)("div", {
              children: Ne
            })]
          }, Pe)
        }))
      })
    }));
    var We = Ne(5008),
      ke = Ne(2398),
      De = Ne(4017);

    function Je() {
      var ee;
      const Pe = null === (ee = document.querySelector(".JoystickZone")) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
      return Pe && Pe.width > 0 ? Pe : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const ve = (0, qe.memo)((function() {
        const {
          t: ee
        } = (0, Ze.D)(), Pe = (0, de.l)();
        (0, We.d)();
        const [Ne, Me] = (0, qe.useState)((() => Se.k.getItem(je) ? null : "move")), ye = (0, qe.useRef)({
          step: Ne,
          covered: Pe
        });
        ye.current = {
          step: Ne,
          covered: Pe
        };
        const te = null !== Ne;
        (0, qe.useEffect)((() => {
          if (te) return (0, De.f)()
        }), [te]), (0, qe.useEffect)((() => {
          if (!te) return;
          const ee = new Map,
            Pe = new Map,
            Ne = Ne => {
              if (ye.current.covered) return;
              const qe = Je();
              for (const se of Array.from(Ne.changedTouches)) {
                const Ne = (Ye = qe, te = se.clientX, le = se.clientY, te >= Ye.left && te <= Ye.right && le >= Ye.top && le <= Ye.bottom);
                Pe.set(se.identifier, {
                  x: se.clientX,
                  onStick: Ne
                }), "break" !== ye.current.step || Ne || ee.set(se.identifier, setTimeout((() => {
                  Me("done")
                }), 700))
              }
              var Ye, te, le
            },
            qe = ee => {
              for (const Ne of Array.from(ee.changedTouches)) {
                const ee = Pe.get(Ne.identifier);
                void 0 === ee || ye.current.covered || ("move" === ye.current.step && ee.onStick ? Me("look") : "look" === ye.current.step && !ee.onStick && Math.abs(Ne.clientX - ee.x) > 30 && Me("break"))
              }
            },
            Ye = Ne => {
              for (const Me of Array.from(Ne.changedTouches)) clearTimeout(ee.get(Me.identifier)), ee.delete(Me.identifier), Pe.delete(Me.identifier)
            };
          return document.addEventListener("touchstart", Ne, {
            passive: !0
          }), document.addEventListener("touchmove", qe, {
            passive: !0
          }), document.addEventListener("touchend", Ye, {
            passive: !0
          }), document.addEventListener("touchcancel", Ye, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", Ne), document.removeEventListener("touchmove", qe), document.removeEventListener("touchend", Ye), document.removeEventListener("touchcancel", Ye);
            for (const Pe of ee.values()) clearTimeout(Pe)
          }
        }), [te]), (0, qe.useEffect)((() => {
          te && !Pe && Se.k.setItem(je, !0)
        }), [te, Pe]);
        const [, le] = (0, qe.useState)(0);
        if ((0, qe.useEffect)((() => {
            if ("move" !== Ne) return;
            const ee = setInterval((() => {
              le((ee => ee + 1))
            }), 500);
            return () => {
              clearInterval(ee)
            }
          }), [Ne]), (0, qe.useEffect)((() => {
            if ("done" !== Ne) return;
            const ee = setTimeout((() => {
              Me(null)
            }), 2500);
            return () => {
              clearTimeout(ee)
            }
          }), [Ne]), null === Ne) return null;
        const se = {
            move: ee("controls:touchCoachMove"),
            look: ee("controls:touchCoachLook"),
            break: ee("controls:touchCoachBreak"),
            done: ee("controls:touchCoachDone")
          } [Ne],
          xe = "move" === Ne ? function() {
            var ee;
            const Pe = null === (ee = document.querySelector(".JoystickBase")) || void 0 === ee ? void 0 : ee.getBoundingClientRect(),
              Ne = Pe && Pe.width > 0 ? Pe : Je();
            return {
              left: Ne.right + 4 * (0, ke.getRemInPx)(),
              top: Ne.top + Ne.height / 2
            }
          }() : null;
        return (0, Qe.jsxs)("div", {
          className: Ye()("TouchControlsCoach", `Step-${Ne}`, {
            Covered: Pe
          }),
          children: ["done" !== Ne && (0, Qe.jsxs)("div", {
            className: "TouchCoachTarget",
            style: xe ? {
              left: xe.left,
              top: xe.top
            } : void 0,
            children: ["move" !== Ne && (0, Qe.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, Qe.jsx)(Ke, {})]
          }), (0, Qe.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== Ne && (0, Qe.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(Ne) + 1, "/3"
              ]
            }), se]
          })]
        })
      })),
      pe = (0, qe.memo)((function() {
        const ee = (0, Fe.j)("survivalOnboarding"),
          {
            isTouchScreen: Pe
          } = (0, Ve.m)(["isTouchScreen"]);
        return ee ? (0, Qe.jsxs)(Qe.Fragment, {
          children: [Pe && "coach" === ee.touch && (0, Qe.jsx)(ve, {}), Pe && "card" === ee.touch && (0, Qe.jsx)(ze, {})]
        }) : null
      }));
    var Ae = Ne(2814);

    function ne(ee) {
      let {
        goals: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ze.D)(), {
        steps: Me,
        current: qe
      } = Pe, ye = Me.filter((ee => ee.done)).length, te = Me[qe];
      return (0, Qe.jsxs)("div", {
        className: Ye()("StarterGoalsCard", {
          AllDone: void 0 === te
        }),
        children: [(0, Qe.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, Qe.jsx)("span", {
            children: Ne("classicGame:starterGoalsTitle")
          }), (0, Qe.jsxs)("span", {
            children: [ye, "/", Me.length]
          })]
        }), te && (0, Qe.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, Qe.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, Qe.jsx)(Ae.c, {
              itemName: te.icon,
              amount: 0
            })
          }), (0, Qe.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, Qe.jsx)("div", {
              children: Ne(te.textKey)
            }), (0, Qe.jsx)("div", {
              className: "StarterGoalsHint",
              children: Ne(te.hintKey)
            })]
          })]
        }, te.textKey)]
      })
    }
    var Ue = Ne(1847),
      we = Ne(1874);
    const Ee = (0, qe.memo)((function() {
      return (0, We.d)(), (0, Qe.jsx)(Te, {})
    }));
    class Te extends qe.Component {
      constructor(ee) {
        super(ee), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = Le.l.subscribe("TopRightHelper", (ee => {
          this.showQueue.push(ee), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        Le.l.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(ee, Pe) {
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
        let ee, Pe, Ne, Me, qe, ye = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, ee = "slideIn") : "slideOut" === this.state.currState ? ee = "slideOut" : null === this.currMessage && (ye = !1), this.currMessage) {
          const ye = this.currMessage.color || "rgb(102, 102, 102)";
          Pe = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === ee ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, Ne = {
            backgroundColor: ye
          }, Me = {
            animation: "2s " + ("slideOut" === ee ? "CloseNotification" : "ExpandNotification")
          }, qe = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === ee ? "textDisappear" : "textAppear")
          }
        }
        return ye ? (0, Qe.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...Pe
          },
          children: [(0, Qe.jsx)("div", {
            className: "LeftSide",
            style: Ne,
            children: (0, Qe.jsx)(we.b, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, Qe.jsx)("div", {
            className: "RightSide",
            style: Me,
            children: (0, Qe.jsx)("div", {
              className: "HelperText",
              style: qe,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var oe = Ne(3982),
      ge = Ne(10182),
      Ge = Ne(2888),
      re = Ne(12849),
      Be = Ne(6473),
      Ce = Ne(459),
      fe = Ne(449),
      Ie = Ne(2818),
      ie = Ne(2705);
    const Oe = -2;
    var ce = Ne(38901),
      ae = Ne(1889);
    const be = (ee, Pe) => (null === ee || void 0 === ee ? void 0 : ee.idx) === Pe ? ee.amount : null,
      eP = (ee, Pe) => {
        let Ne = ee,
          Me = !1;
        for (const qe of Pe) null !== qe && (Me = !0, Ne > 0 && (Ne -= qe));
        return {
          displayedAmt: Ne,
          shown: !Me || Ne > 0
        }
      };
    const PP = ee => {
      let {
        idx: Pe
      } = ee;
      return (0, ae.v)() ? null : (0, Qe.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: Pe < 9 ? Pe + 1 : 0
      })
    };

    function NP(ee) {
      let {
        idx: Pe,
        draggedInfo: Ne,
        specialItemInfo: Me,
        craftFlyHoldbackInfo: qe,
        ...ye
      } = ee;
      const Ye = Pe === Oe ? Me : null;
      return (0, Qe.jsx)(MP, {
        idx: Pe,
        draggedHeld: be(Ne, Pe),
        specialHeld: be(Me, Pe),
        craftHeld: be(qe, Pe),
        specialName: null === Ye || void 0 === Ye ? void 0 : Ye.name,
        specialAmount: null === Ye || void 0 === Ye ? void 0 : Ye.amount,
        specialAttributes: null === Ye || void 0 === Ye ? void 0 : Ye.attributes,
        ...ye
      })
    }
    const MP = (0, qe.memo)((function(ee) {
      var Pe, Ne, Me;
      let {
        idx: qe,
        setHovered: ye,
        pointerDown: te,
        pointerUp: le,
        draggedHeld: se,
        specialHeld: xe,
        craftHeld: Re,
        specialName: Le,
        specialAmount: he,
        specialAttributes: ue,
        defaultIconB64: He = null,
        variation: Xe,
        isSelected: de = !1,
        hotbarHighlighted: Ve = !1,
        hoverDisabled: Fe = !1,
        showNumber: Se = !1,
        showNewDot: Ze = !1
      } = ee;
      const je = (0, ie.i)("inventory", (ee => qe === Oe ? null : (0, ce.i)(ee, qe)));
      let Ke, ze, We, ke;
      if (qe === Oe) void 0 !== Le && (Ke = Le, We = he, ke = ue);
      else if (je) {
        var De;
        Ke = je.name, ze = je.icon, We = null !== (De = je.amount) && void 0 !== De ? De : 0, ke = je.attributes
      }
      const Je = null === (Pe = ke) || void 0 === Pe || null === (Ne = Pe.customAttributes) || void 0 === Ne ? void 0 : Ne.enchantmentTier,
        ve = (0, Ie.g)(ke),
        {
          displayedAmt: pe,
          shown: ne
        } = eP(We, [se, xe, Re]),
        Ue = Ke && ne,
        we = void 0 !== Xe && function(ee, Pe) {
          const {
            enchantable: Ne,
            salvageable: Me
          } = me.gameBridge.latest("stationItems");
          return "Enchanting Table" === ee ? !0 === Ne[Pe] : "Salvaging Table" === ee && !0 === Me[Pe]
        }(Xe, Ke);
      return (0, Qe.jsxs)("div", {
        className: Ye()("InvenItem", {
          Highlighted: Ue && we,
          Selected: de,
          HotbarHighlighted: Ve,
          HoverDisabled: Fe
        }),
        onPointerEnter: () => {
          null === ye || void 0 === ye || ye(!0)
        },
        onPointerLeave: () => {
          null === ye || void 0 === ye || ye(!1)
        },
        onPointerDown: te,
        onPointerUp: le,
        "data-inven-idx": qe,
        children: [Ue && (0, Qe.jsx)(Ae.c, {
          itemName: null !== (Me = ze) && void 0 !== Me ? Me : Ke,
          amount: pe,
          enchantmentTier: Je,
          bar: ve
        }), Ue && Ze && (0, Qe.jsx)("div", {
          className: "InvenItemNewDot"
        }), Se && (0, Qe.jsx)(PP, {
          idx: qe
        }), He && !Ue && (0, Qe.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${He})`
          }
        })]
      })
    }));
    var qP = Ne(12655),
      yP = Ne(41820);

    function YP(ee) {
      var Pe, Ne, Me, ye;
      let {
        slotIdx: te
      } = ee;
      const xe = (0, ie.i)("hotbar", (ee => {
          var Pe;
          return null !== (Pe = ee.items[te]) && void 0 !== Pe ? Pe : null
        })),
        Re = (0, ie.i)("hotbar", (ee => ee.ammo)),
        [Le, me] = (0, qe.useState)(!1),
        he = (0, qe.useRef)(null),
        [ue, He] = (0, qe.useState)(null),
        [Xe, de] = (0, qe.useState)(null),
        Ve = (0, Fe.d)("maxAuraLevel"),
        Se = (0, Be.d)(),
        Ze = (0, oe.d)(),
        je = (0, qe.useCallback)((() => {
          if (clearTimeout(he.current), xe) {
            var ee, Pe, Ne, Me;
            const te = xe.displayName,
              le = [],
              se = Array.isArray(te) ? te : [te],
              Qe = {
                fontStyle: null !== (ee = xe.attributes.customAttributes) && void 0 !== ee && ee.author ? "italic" : "normal"
              };
            for (const ee of se) ee.str ? le.push(ee) : le.push({
              str: ee,
              style: Qe
            });
            if (null !== (Pe = xe.attributes.customAttributes) && void 0 !== Pe && Pe.enchantments) {
              le.push(" ");
              const ee = Object.entries(xe.attributes.customAttributes.enchantments).sort(((ee, Pe) => Pe[1] - ee[1])),
                Pe = xe.attributes.customAttributes.enchantmentData;
              for (const [Ne, Me] of ee) {
                var qe, ye;
                const ee = null !== (qe = null === Pe || void 0 === Pe || null === (ye = Pe[Ne]) || void 0 === ye ? void 0 : ye.icon) && void 0 !== qe ? qe : `${Ne} Enchantment`;
                var Ye;
                if (Me < 4)
                  for (let Pe = 0; Pe < Me; Pe++) le.push({
                    icon: ee,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else le.push({
                  icon: ee,
                  style: {
                    fontSize: "1.5em"
                  }
                }), le.push(null !== (Ye = (0, Ce.H)(Me)) && void 0 !== Ye ? Ye : Me.toString())
              }
            }
            He(le), de(null !== (Ne = null === (Me = xe.attributes.customAttributes) || void 0 === Me ? void 0 : Me.enchantmentTier) && void 0 !== Ne ? Ne : null)
          } else He(null), de(null);
          me(!0), Ze();
          const te = null === xe || void 0 === xe ? void 0 : xe.attributes.customAttributes;
          void 0 === (null === te || void 0 === te ? void 0 : te.shotsLeft) && (he.current = setTimeout((() => {
            me(!1)
          }), 2e3))
        }), [null === xe || void 0 === xe ? void 0 : xe.name, te, null === xe || void 0 === xe ? void 0 : xe.instance, null === xe || void 0 === xe ? void 0 : xe.displayName]);
      (0, qe.useEffect)((() => (je(), () => {
        clearTimeout(he.current), me(!1)
      })), [null === xe || void 0 === xe ? void 0 : xe.name, te, null === xe || void 0 === xe ? void 0 : xe.instance, je]);
      const Ke = null === xe || void 0 === xe || null === (Pe = xe.attributes.customAttributes) || void 0 === Pe ? void 0 : Pe.shotsLeft,
        ze = void 0 === Ke ? null : (0, Qe.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${Ke}|${xe.requiresAmmo?`${Re}x${xe.clipSize}`:xe.clipSize}`
        }),
        We = (0, qP.i)();
      (0, le.i)(yP.d, Ze);
      const ke = xe && null !== (Ne = null === (Me = (0, yP.i)()) || void 0 === Me ? void 0 : Me(xe)) && void 0 !== Ne ? Ne : null;
      return (0, Qe.jsx)(Qe.Fragment, {
        children: Le && xe && !We.showing && !Se ? (0, Qe.jsxs)("div", {
          className: Ye()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === Ve,
            Enchanted: null !== Xe
          }),
          style: {
            "--enchantmentColour": null !== (ye = Ce.lb[Xe]) && void 0 !== ye ? ye : Ce.lb.None,
            "--duration": Xe ? (0, Ce.hb)(Xe) + "s" : void 0
          },
          children: [ke, null === ke && Xe && (0, Qe.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, Qe.jsx)(se.b, {
              text: ue
            }), ze]
          }), null === ke && (0, Qe.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, Qe.jsx)(se.b, {
              text: ue
            }), ze]
          })]
        }) : null
      })
    }
    let tP = 0;

    function lP() {
      return tP += 1, tP
    }

    function sP(ee, Pe) {
      let Ne = 0;
      for (const Me of ee) "ingredient" !== Me.kind && Me.el === Pe && (Ne += Me.amount);
      return Ne > 0 ? {
        idx: Pe,
        amount: Ne
      } : null
    }

    function QP(ee) {
      var Pe, Ne;
      let {
        anim: Me,
        onComplete: ye
      } = ee;
      const te = null !== (Pe = Me.delayMs) && void 0 !== Pe ? Pe : 0,
        le = null !== (Ne = Me.durationMs) && void 0 !== Ne ? Ne : 350,
        [se, xe] = (0, qe.useState)(Me.from),
        [Re, Le] = (0, qe.useState)(0 === te),
        [me, he] = (0, qe.useState)(!1),
        ue = (0, qe.useRef)(!1);
      return (0, qe.useEffect)((() => {
        let ee, Pe;
        const Ne = () => {
            ue.current = !0, Le(!0), ee = requestAnimationFrame((() => {
              Pe = requestAnimationFrame((() => {
                xe({
                  x: Me.to.x,
                  y: Me.to.y
                }), he(!0)
              }))
            }))
          },
          qe = ue.current ? 0 : te;
        let Ye;
        qe > 0 ? Ye = setTimeout(Ne, qe) : Ne();
        const se = setTimeout((() => {
          ye(Me.id)
        }), qe + le + 50);
        return () => {
          clearTimeout(Ye), cancelAnimationFrame(ee), cancelAnimationFrame(Pe), clearTimeout(se)
        }
      }), [Me.id, Me.to.x, Me.to.y, ye, te, le]), (0, Qe.jsx)("div", {
        className: Ye()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === Me.kind,
          Waiting: !Re,
          Arrived: me
        }),
        style: {
          left: se.x,
          top: se.y,
          "--fly-duration": `${le}ms`
        },
        children: (0, Qe.jsx)(Ae.c, {
          itemName: Me.itemName,
          amount: Me.amount
        })
      })
    }
    var xP = Ne(1381),
      RP = Ne(1389),
      LP = Ne(755),
      mP = Ne(6419),
      hP = Ne(6426);
    var uP = Ne(12952),
      HP = Ne(4402),
      XP = Ne(12921),
      dP = Ne(12939),
      VP = Ne(12946);
    var FP = Ne(12929),
      SP = Ne(1449);
    const ZP = "--touch-hotbar-moved-keys-reach";

    function jP(ee) {
      var Pe, Ne, Me;
      const qe = ee.documentElement,
        ye = qe.classList,
        Ye = null === (Pe = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === Pe ? void 0 : Pe.closest(".BottomMiddleElements"),
        te = ee.querySelector(".EntireInventoryWrapper"),
        le = null === te || void 0 === te ? void 0 : te.querySelector(".Inventory");
      if (!ye.contains("TouchHotbar") || !ye.contains("TouchHotbarKeysAbove") || !XP.k.some((ee => ye.contains(ee))) || null === Ye || void 0 === Ye || !Ye.classList.contains("TouchInventoryOpen") || !te || !le || !1 !== (null === (Ne = ee.defaultView) || void 0 === Ne || null === (Me = Ne.matchMedia) || void 0 === Me ? void 0 : Me.call(Ne, SP.d).matches)) return void qe.style.removeProperty(ZP);
      const se = qe.style.getPropertyValue(ZP);
      qe.style.setProperty(ZP, "0px");
      const Qe = le.getBoundingClientRect();
      if (0 === Qe.width) return void("" === se ? qe.style.removeProperty(ZP) : qe.style.setProperty(ZP, se));
      const xe = Array.from(Ye.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        Re = xe.filter((ee => ee.hasAttribute("data-pressing"))).map((ee => {
          const Pe = ee.style.transform;
          return ee.style.transform = "none", {
            key: ee,
            own: Pe
          }
        })),
        Le = xe.map(FP.h).filter((ee => null !== ee));
      for (const {
          key: me,
          own: he
        }
        of Re) me.style.transform = he;
      qe.style.setProperty(ZP, `${function(ee,Pe,Ne){const Me=ee.filter((ee=>ee.left<Pe.right+XP.d&&ee.right>Pe.left-XP.d));if(0===Me.length)return 0;const qe=Math.min(...Me.map((ee=>ee.top)));return Math.max(0,Math.ceil(Ne-qe))}(Le,Qe,te.getBoundingClientRect().bottom)}px`)
    }
    var KP = Ne(1632),
      zP = Ne(38942),
      WP = Ne(38918),
      kP = Ne(4286);
    const DP = new Set(["inventory", "ironChestPasskeyInput"]);
    var JP = Ne(6654),
      vP = Ne(2923);
    const pP = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      AP = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let nP = null;

    function UP() {
      var ee, Pe;
      return null !== (ee = null === (Pe = nP) || void 0 === Pe ? void 0 : Pe.state) && void 0 !== ee ? ee : null
    }

    function wP(ee) {
      const Pe = function(ee) {
          return AP.flatMap((Pe => {
            if ("draggedInfo" !== Pe && "specialItemInfo" !== Pe) return [ee[Pe]];
            const Ne = ee[Pe];
            return [Ne, ...pP.map((ee => null === Ne || void 0 === Ne ? void 0 : Ne[ee]))]
          }))
        }(ee),
        Ne = null === nP || (Me = nP.key, qe = Pe, !Me.every(((ee, Pe) => Object.is(ee, qe[Pe]))));
      var Me, qe;
      nP = {
        state: ee,
        key: Pe
      }, Ne && Le.l.Dx("inventoryDraggedItemUpdated", ee)
    }

    function EP() {
      nP = null
    }
    const TP = (0, qe.memo)((function() {
        const [ee, Pe] = (0, qe.useState)(0), Ne = (0, Fe.j)("useFullInventory"), Me = (0, Fe.d)("highlightedHotbarSlots"), {
          isTouchScreen: ye,
          deathScreenShown: te
        } = (0, Ve.m)(["isTouchScreen", "deathScreenShown"]), se = (0, xP.r)(), xe = null !== se && "inventory" !== se, Re = (0, vP.b)(), he = function(ee, Pe, Ne) {
          return ee && !Pe && !Ne
        }(te, Re, (0, JP.j)()), ue = (0, uP.f)(), He = ye && "above" === ue;
        ! function(ee, Pe, Ne) {
          (0, qe.useLayoutEffect)((() => {
            const Me = document.documentElement.classList;
            return ee && (Me.add("TouchHotbar"), Me.toggle("TouchHotbarKeysAbove", "above" === Pe), Me.toggle("TouchHotbarBagOnly", "bagOnly" === Pe), Me.toggle("TouchHotbarHasBag", Ne)), (0, mP.k)(), Le.l.Dx(hP.e), () => {
              Me.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, mP.k)(), Le.l.Dx(hP.e)
            }
          }), [ee, Pe, Ne])
        }(ye, ue, Ne);
        const [Xe, de] = (0, ge.e)("changedHotbarUsingNumkeys", !0), Se = (0, ie.i)("hotbar", (ee => ee.selectedSlot)), Ze = null !== Se && void 0 !== Se ? Se : ee, je = (0, Be.i)(), Ke = (0, oe.d)(), ze = (0, qe.useRef)(UP()), We = (0, le.k)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, le.i)("inventoryDraggedItemUpdated", (ee => {
          ze.current = ee, Ke()
        })), (0, qe.useEffect)((() => {
          const ee = UP();
          ee !== ze.current && (ze.current = ee, Ke())
        }), [Ke]), (0, ie.d)("hotbarScrolled", (ee => {
          null === Se && De(ee)
        })), (0, ie.d)("hotbarSlotRequested", (ee => {
          ke(ee), de(!1)
        })), (0, ie.d)("numberKeyPressed", (() => {
          de(!1)
        })), (0, ie.d)("hotbarDropRequested", (ee => {
          if (je) return;
          const Pe = me.gameBridge.latest("hotbar").items[Ze];
          if (Pe) {
            var Ne;
            const Me = ee && null !== (Ne = Pe.amount) && void 0 !== Ne ? Ne : 1;
            me.gameBridge.send("removeInventoryItem", {
              slot: Ze,
              amount: Me,
              drop: !0
            })
          }
        }));
        const ke = ee => {
            me.gameBridge.send("selectHotbarSlot", ee), Pe(ee)
          },
          De = ee => {
            je || ke((Ze + ee + LP.j) % LP.j)
          };
        let Je, ve = null,
          pe = null,
          Ae = ee => ee => {},
          ne = ee => Pe => {
            je || ke(ee)
          },
          Ue = ee => ee => {},
          we = [];
        if (Re) {
          var Ee;
          const ee = ze.current;
          if (null === ee || void 0 === ee || !ee.setHovered) return (0, Qe.jsx)("div", {
            className: Ye()("HotBarContainer", {
              Touch: ye,
              KeysAbove: He
            }),
            children: (0, Qe.jsx)("div", {
              className: "HotBar"
            })
          });
          ve = ee.draggedInfo, pe = ee.specialItemInfo, Ae = ee.setHovered, ne = ee.pointerDown, Ue = ee.pointerUp, Je = ee.variation, we = null !== (Ee = ee.craftFlyAnims) && void 0 !== Ee ? Ee : []
        }
        return (0, Qe.jsxs)("div", {
          className: Ye()("HotBarContainer", {
            Touch: ye,
            PopupOpen: ye && xe,
            KeysAbove: He
          }),
          children: [(0, Qe.jsxs)("div", {
            className: Ye()("HotBar", {
              HoverDisabled: We
            }),
            children: [ye && (0, Qe.jsx)(oP, {
              useFullInventory: Ne,
              inventoryOpen: Re,
              bagHidden: he
            }), !ye && (0, Qe.jsxs)(Qe.Fragment, {
              children: [(0, Qe.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, Qe.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, Qe.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((ee, Pe) => (0, Qe.jsx)(NP, {
                idx: Pe,
                draggedInfo: ve,
                specialItemInfo: pe,
                craftFlyHoldbackInfo: sP(we, Pe),
                setHovered: Ae(Pe),
                pointerDown: ne(Pe),
                pointerUp: Ue(Pe),
                variation: Je,
                isSelected: Pe === Ze,
                hotbarHighlighted: !0 === (null === Me || void 0 === Me ? void 0 : Me.includes(Pe)),
                hoverDisabled: We,
                showNumber: Xe && !ye
              }, Pe)))
            }), !ye && (0, Qe.jsxs)(Qe.Fragment, {
              children: [(0, Qe.jsx)("div", {
                className: "HotBarFiller"
              }), (0, Qe.jsxs)("div", {
                className: Ye()("HotBarBagStack", {
                  NoBag: !Ne
                }),
                children: [(0, Qe.jsx)(gP, {
                  holdingItem: null !== ve
                }), (0, Qe.jsx)("div", {
                  className: Ye()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !Ne || he
                  }),
                  onPointerDown: () => {
                    xP.h.toggleDialog("inventory")
                  },
                  children: (0, Qe.jsx)(BP, {})
                })]
              })]
            })]
          }), (0, Qe.jsx)(YP, {
            slotIdx: Ze
          })]
        })
      })),
      oP = (0, qe.memo)((function(ee) {
        let {
          useFullInventory: Pe,
          inventoryOpen: Ne,
          bagHidden: Me
        } = ee;
        const ye = (0, Fe.d)("maxAuraLevel"),
          te = (0, qe.useRef)(null),
          le = (0, Be.g)(),
          se = (0, re.c)() && !le;
        return function(ee, Pe, Ne) {
            (0, qe.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", Pe), Le.l.Dx(hP.e), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [Pe]), (0, qe.useLayoutEffect)((() => {
              const Pe = ee.current.closest(".BottomMiddleElements");
              return Pe.classList.toggle("TouchInventoryOpen", Ne), () => {
                Pe.classList.remove("TouchInventoryOpen")
              }
            }), [ee, Ne])
          }(te, se, Ne),
          function(ee, Pe, Ne) {
            (0, qe.useLayoutEffect)((() => {
              var Pe;
              const Me = null === (Pe = ee.current) || void 0 === Pe ? void 0 : Pe.closest(".BottomMiddleElements");
              if (!Me || Ne) return;
              const qe = document.querySelector(VP.i),
                ye = document.querySelector(VP.c),
                Ye = new ResizeObserver((() => {
                  me(!1)
                }));
              let te = "";
              const le = new MutationObserver((ee => {
                  const Pe = (0, VP.p)(ee[0].target);
                  Pe !== te && (te = Pe, me(!1))
                })),
                se = new MutationObserver((() => {
                  me(!1)
                })),
                Qe = () => {
                  Ye.disconnect(), le.disconnect(), se.disconnect();
                  const ee = document.querySelector(VP.g);
                  ee && se.observe(ee, {
                    childList: !0
                  });
                  const Pe = document.querySelector(".JoystickZone"),
                    Ne = null === Pe || void 0 === Pe ? void 0 : Pe.querySelector(".Joystick");
                  Ne && (te = (0, VP.p)(Ne), le.observe(Ne, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const qe of [Pe, document.querySelector(".BottomRightElements"), Me, Me.querySelector(".HotBarGameItemsContainer"), ...(0, XP.B)(Me), ...Me.querySelectorAll(XP.i), ...document.querySelectorAll(VP.l), ee]) qe && Ye.observe(qe)
                };
              let xe = null,
                Re = !1;
              const me = ee => {
                  Re ||= ee, xe ??= requestAnimationFrame((() => {
                    xe = null, Re && (Re = !1, Qe()), (0, dP.e)(document)
                  }))
                },
                he = new MutationObserver((() => {
                  me(!0)
                }));
              he.observe(Me, {
                childList: !0
              });
              for (const ee of (0, XP.E)(Me)) he.observe(ee, {
                childList: !0,
                subtree: !0
              });
              he.observe(qe, {
                childList: !0,
                subtree: !0
              }), he.observe(ye, {
                childList: !0
              }), (0, dP.e)(document), Qe();
              const ue = () => {
                  me(!0)
                },
                He = [(0, Le.m)(HP.f, ue), (0, Le.m)(hP.e, ue)],
                Xe = new MutationObserver((() => {
                  me(!1)
                }));
              return ee.current && Xe.observe(ee.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                Xe.disconnect(), null !== xe && cancelAnimationFrame(xe), Ye.disconnect(), le.disconnect(), se.disconnect(), he.disconnect();
                for (const ee of He) ee()
              }
            }), [ee, Pe, Ne])
          }(te, se, Ne),
          function(ee, Pe) {
            (0, qe.useLayoutEffect)((() => {
              if (!Pe || !ee.current) return;
              const Ne = new ResizeObserver((() => {
                te()
              }));
              let Me = null;
              const qe = () => {
                const ee = document.querySelector(".EntireInventoryWrapper .Inventory");
                return ee && ee !== Me && (Me = ee, Ne.observe(ee)), null !== ee
              };
              let ye = null,
                Ye = 0;
              const te = () => {
                ye ??= requestAnimationFrame((() => {
                  ye = null;
                  const ee = qe();
                  jP(document), !ee && ++Ye < 60 && te()
                }))
              };
              qe(), jP(document), te(), Ne.observe(ee.current), window.addEventListener("resize", te);
              const le = [(0, Le.m)(HP.f, te), (0, Le.m)(hP.e, te)];
              return () => {
                Ne.disconnect(), window.removeEventListener("resize", te);
                for (const ee of le) ee();
                null !== ye && cancelAnimationFrame(ye), document.documentElement.style.removeProperty(ZP)
              }
            }), [ee, Pe])
          }(te, Ne), (0, Qe.jsxs)("div", {
            ref: te,
            className: Ye()("TouchInventoryKeys", {
              NoAuraBar: 0 === ye,
              InventoryOpen: Ne
            }),
            children: [(0, Qe.jsx)(gP, {
              touchKey: !0
            }), (0, Qe.jsx)("div", {
              className: Ye()("TouchInventoryKey BagKey", {
                Hidden: !Pe,
                HiddenByDeathScreen: Me
              }),
              ...KP.f,
              children: (0, Qe.jsx)(BP, {
                touchKey: !0
              })
            })]
          })
      })),
      gP = (0, qe.memo)((function(ee) {
        var Pe, Ne;
        let {
          touchKey: Me = !1,
          holdingItem: qe = !1
        } = ee;
        const ye = (0, re.c)(),
          te = (0, Be.g)(),
          le = (0, zP.f)(),
          se = Me && null !== (Pe = null === le || void 0 === le ? void 0 : le.opens) && void 0 !== Pe ? Pe : null;
        return (0, Qe.jsx)("div", {
          className: Me ? Ye()("TouchInventoryKey ShopKey", {
            Hidden: !ye || te,
            ShopKeyGlow: null !== se
          }) : Ye()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !ye
          }),
          ...Me ? KP.f : {},
          children: (0, Qe.jsx)(Ge.c, {
            icon: (0, Ce.bc)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              qe || (null !== se ? Le.l.Dx(WP.l, se) : ye && xP.h.openPage(fe.k.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (Ne = null === le || void 0 === le ? void 0 : le.goldDot) && void 0 !== Ne ? Ne : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function GP(ee) {
      let {
        player: Pe
      } = ee;
      return Pe.some((ee => null !== ee && Ce.Dc.includes(ee.name)))
    }

    function rP(ee) {
      ee.creative || Se.k.getItem("LogInInventoryRedDotTutorialComplete") || (GP(ee) ? (Le.l.Dx("RedDotOpenInventoryIcon", !0), Le.l.Dx("TouchTutorialOpenInventoryIcon", !0)) : (Le.l.Dx("RedDotOpenInventoryIcon", !1), Le.l.Dx("TouchTutorialOpenInventoryIcon", !1)))
    }
    const BP = (0, qe.memo)((function(ee) {
      let {
        touchKey: Pe = !1
      } = ee;
      return (0, qe.useEffect)((() => {
        (0, Be.b)() || rP(me.gameBridge.latest("inventory"))
      }), []), (0, ie.d)("inventory", (ee => {
        (0, Be.b)() || rP(ee)
      })), (0, le.i)("appManagerUpdated|menuStack", (ee => {
        "inventory" === (0, RP.w)(ee) && !(0, Be.b)() && GP(me.gameBridge.latest("inventory")) && (Se.k.setItem("LogInInventoryRedDotTutorialComplete", !0), Le.l.Dx("RedDotOpenInventoryIcon", !1), Le.l.Dx("TouchTutorialOpenInventoryIcon", !1))
      })), Pe ? (0, Qe.jsx)(Ge.c, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          xP.h.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, Qe.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          xP.h.toggleDialog("inventory")
        },
        children: (0, Qe.jsx)(Ge.c, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: ee => {
            xP.h.toggleDialog("inventory"), ee.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var CP = Ne(5968),
      fP = Ne(1906);
    const IP = (0, fP.e)((ee => ee.PadSneakChip));

    function iP(ee) {
      const [Pe, Ne, Me] = function(ee) {
        const Pe = parseInt(ee.substring(1), 16),
          Ne = (Pe >> 16) / 255,
          Me = (Pe >> 8 & 255) / 255,
          qe = (255 & Pe) / 255,
          ye = Math.max(Ne, Me, qe),
          Ye = Math.min(Ne, Me, qe),
          te = (ye + Ye) / 2,
          le = ye - Ye;
        if (0 === le) return [0, 0, te];
        const se = le / (1 - Math.abs(2 * te - 1));
        let Qe;
        Qe = ye === Ne ? (Me - qe) / le % 6 : ye === Me ? (qe - Ne) / le + 2 : (Ne - Me) / le + 4;
        return [(60 * Qe + 360) % 360, se, te]
      }(ee), qe = 0 === Ne ? 0 : Math.min(.6, Ne + .03), ye = Me > .5 ? -1 : 1, Ye = OP(Me + .09 * ye);
      return {
        panel: ee,
        slot: cP(Pe, qe, Ye),
        slotSelected: cP(Pe, qe, OP(Ye + .2 * ye)),
        slotUnavailable: cP(Pe, qe, OP(Me + -.1 * ye))
      }
    }

    function OP(ee) {
      return Math.min(1, Math.max(0, ee))
    }

    function cP(ee, Pe, Ne) {
      const Me = (1 - Math.abs(2 * Ne - 1)) * Pe,
        qe = Me * (1 - Math.abs(ee / 60 % 2 - 1)),
        ye = Ne - Me / 2;
      let Ye;
      return Ye = ee < 60 ? [Me, qe, 0] : ee < 120 ? [qe, Me, 0] : ee < 180 ? [0, Me, qe] : ee < 240 ? [0, qe, Me] : ee < 300 ? [qe, 0, Me] : [Me, 0, qe], "#" + Ye.map((ee => function(ee) {
        return Math.round(255 * ee).toString(16).padStart(2, "0")
      }(ee + ye))).join("")
    }
    var aP = Ne(4272),
      bP = Ne(38867),
      eN = Ne(38871);

    function PN() {
      (0, qe.useEffect)((() => function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Ne = null,
          Me = -1 / 0,
          qe = null;
        const ye = () => {
          qe = null;
          const ye = (0, bP.f)((0, eN.d)());
          ye !== Ne && (Ne = ye, Me = Pe(), ee(ye))
        };
        ye();
        const Ye = (0, eN.i)((() => {
          null === qe && (qe = setTimeout(ye, Math.max(0, Me + 500 - Pe())))
        }));
        return () => {
          Ye(), null !== qe && (clearTimeout(qe), qe = null)
        }
      }((ee => {
        me.gameBridge.send("setServerCookie", {
          key: aP.e,
          value: ee
        })
      }))), [])
    }
    var NN = Ne(41822),
      MN = Ne.n(NN),
      qN = Ne(7020),
      yN = Ne(99),
      YN = Ne(804),
      tN = Ne(2197),
      lN = Ne(2336),
      sN = Ne(2626),
      QN = Ne(2905),
      xN = Ne(5609),
      RN = Ne(41825),
      LN = Ne(41855),
      mN = Ne(1989);

    function hN(ee, Pe) {
      for (let Ne = 0; Ne < ee.length; Ne++)
        if (ee[Ne].identifier === Pe) return ee[Ne];
      return null
    }

    function uN(ee, Pe) {
      return null !== hN(ee, Pe)
    }
    var HN = Ne(6943),
      XN = Ne(1642);
    const dN = ["touchstart", "touchend", "touchcancel"];
    const VN = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = ee => {
          this.touchesDown = ee.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const ee of dN) window.addEventListener(ee, this.countTouches, {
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
          x: ee,
          y: Pe,
          viewportTop: Ne,
          viewportLeft: Me
        } = this.saved, qe = window.visualViewport;
        if (window.scrollX === ee && window.scrollY === Pe && qe.offsetTop === Ne && qe.offsetLeft === Me || window.scrollTo(ee, Pe), this.settled) {
          this.saved = null, this.settled = !1;
          for (const ee of dN) window.removeEventListener(ee, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    HN.b.onRelease((() => {
      VN.keyboardSettled()
    }));
    var FN = Ne(12779),
      SN = Ne(12772),
      ZN = Ne(1159);

    function jN() {
      const {
        t: ee
      } = (0, Ze.D)(), [Pe, Ne] = (0, qe.useState)(!1), [Me, ye] = (0, qe.useState)(0), [te, le] = (0, qe.useState)(null), se = (0, qe.useRef)(null), xe = (0, qe.useRef)(null), Re = (0, FN.n)(), Le = (0, FN.k)();
      (0, qe.useEffect)((() => {
        if (!Pe) return;
        const ee = ee => {
          var Pe;
          ee.target instanceof Node && null !== (Pe = se.current) && void 0 !== Pe && Pe.contains(ee.target) || Ne(!1)
        };
        return document.addEventListener("pointerdown", ee, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", ee, {
            capture: !0
          })
        }
      }), [Pe]), (0, qe.useEffect)((() => {
        const ee = Me - performance.now();
        if (!Pe || ee <= 0) return;
        const Ne = setTimeout((() => {
          ye(0)
        }), ee);
        return () => {
          clearTimeout(Ne)
        }
      }), [Pe, Me]), (0, qe.useLayoutEffect)((() => {
        var ee;
        const Ne = xe.current,
          Me = se.current;
        if (!Pe || !Ne || !Me) return void le(null);
        const qe = () => {
          const ee = Me.getBoundingClientRect(),
            Pe = window.innerWidth - 8 - ee.left;
          Ne.style.maxWidth = `${Pe>=256?Pe:window.innerWidth-16}px`;
          const qe = Math.max(8, Math.min(ee.left, window.innerWidth - 8 - Ne.offsetWidth));
          le({
            above: ee.bottom + Ne.offsetHeight + 8 > window.innerHeight && ee.top > window.innerHeight - ee.bottom,
            shiftPx: qe - ee.left
          })
        };
        qe();
        const ye = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(qe);
        null === ye || void 0 === ye || ye.observe(null !== (ee = Me.closest(".Chat")) && void 0 !== ee ? ee : Me);
        const Ye = (0, ZN.p)(qe);
        return () => {
          null === ye || void 0 === ye || ye.disconnect(), Ye()
        }
      }), [Pe]);
      const me = Me > performance.now();
      return (0, Qe.jsxs)("div", {
        ref: se,
        className: "QuickChat",
        children: [(0, Qe.jsx)("button", {
          type: "button",
          className: Ye()("QuickChatIconWrapper SmallTextLight", {
            Open: Pe
          }),
          "aria-label": ee("touchKeys:quickChat"),
          "aria-expanded": Pe,
          ...(0, mN.h)((() => {
            Ne(!Pe), ye(SN.i.nextClaimMs())
          }), "pointerup"),
          children: (0, Qe.jsx)(we.b, {
            name: "comment-smile",
            className: "QuickChatIcon"
          })
        }), Pe && (0, Qe.jsx)("div", {
          ref: xe,
          className: Ye()("QuickChatMenu", {
            Above: null === te || void 0 === te ? void 0 : te.above
          }),
          style: {
            left: (null === te || void 0 === te ? void 0 : te.shiftPx) || void 0
          },
          role: "menu",
          children: Re.map(((ee, Pe) => (0, Qe.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: Ye()("QuickChatPhrase SmallTextLight", {
              Waiting: me
            }),
            "data-replay-mask-text": void 0 !== Le[SN.g[Pe]] || void 0,
            "aria-disabled": me,
            ...(0, mN.h)((() => {
              var Pe;
              SN.i.claim(performance.now()) ? (Ne(!1), null === (Pe = (0, lN.d)()) || void 0 === Pe || Pe.sendLine(ee)) : ye(SN.i.nextClaimMs())
            }), "pointerup"),
            children: (0, Qe.jsx)("span", {
              className: "QuickChatPhraseText",
              children: ee
            })
          }, SN.g[Pe])))
        })]
      })
    }
    var KN = Ne(38618),
      zN = Ne(41868),
      WN = Ne(4250);
    const kN = Ne(41965),
      DN = ["enter", "t", "/"];

    function JN() {
      var ee, Pe;
      (0, QN.d)();
      const Ne = null !== (ee = null === (Pe = (0, fP.d)()) || void 0 === Pe ? void 0 : Pe.getBoundButton("keyboardChannel")) && void 0 !== ee ? ee : null;
      return Ne ? (0, Qe.jsx)(sN.d, {
        className: "ChatInputChannelGlyph",
        glyph: Ne
      }) : null
    }

    function vN() {
      const {
        t: ee
      } = (0, Ze.D)(), {
        isTouchScreen: Pe,
        isChatFoldedByPostMatch: Ne
      } = (0, Ve.m)(["isTouchScreen", "isChatFoldedByPostMatch"]), Me = (0, vP.b)(), ye = Pe && Me, te = (0, ae.v)(), [xe, Re] = (0, qe.useState)(!1), Le = (0, qe.useRef)(xe), he = (0, qe.useRef)(null), {
        messages: He,
        reportedPlayers: Xe,
        channel: de
      } = (0, xN.p)(), Fe = (0, qe.useRef)(0), Se = (0, qe.useRef)(""), je = (0, qe.useRef)(null);
      var Ke;
      Ke = je, (0, qe.useEffect)((() => {
        if (!(0, yN.isIOS)()) return;
        const ee = Ke.current;
        let Pe = null;
        const Ne = Ne => {
            const Me = Ne.changedTouches[0];
            Pe = "none" === getComputedStyle(ee).pointerEvents ? {
              id: Me.identifier,
              y: Me.clientY
            } : null
          },
          Me = Ne => {
            const Me = Pe,
              qe = Me && hN(Ne.changedTouches, Me.id);
            qe && (Ne.preventDefault(), ee.scrollBy({
              top: Me.y - qe.clientY,
              behavior: "instant"
            }), Me.y = qe.clientY)
          };
        return ee.addEventListener("touchstart", Ne, {
          passive: !0
        }), ee.addEventListener("touchmove", Me, {
          passive: !1
        }), () => {
          ee.removeEventListener("touchstart", Ne), ee.removeEventListener("touchmove", Me)
        }
      }), [Ke]);
      const [ze, We] = (0, qe.useState)(!1), [De, Je] = (0, qe.useState)(!1), ve = (0, qe.useRef)(ze), pe = (0, qe.useRef)(null), Ae = (0, qe.useRef)(!1), ne = (0, qe.useRef)(null), Ue = (0, qe.useRef)(null), Ee = (0, qe.useRef)(null), Te = (0, qe.useRef)(re);
      Te.current = re;
      const oe = (0, ue.m)();

      function ge() {
        Le.current = !1, Re(!1), Ue.current.blur()
      }

      function Ge(ee) {
        ve.current = ee, We(ee)
      }

      function re() {
        const ee = Ue.current.value;
        Ue.current.value = "", Be(ee)
      }

      function Be(ee) {
        (0, xN.m)(ee), (0, KN.i)(), Fe.current = 0, Ge(!1)
      }

      function fe(ee, Pe) {
        0 === Fe.current && (Se.current = Ue.current.value);
        const Ne = (0, xN.i)(Fe.current + ee, Pe);
        Fe.current = Ne.stepsBack, Ue.current.value = 0 === Ne.stepsBack ? Se.current : Ne.text, setTimeout((() => {
          Ue.current && Ue.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function Ie() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        je.current && (!ee && ve.current || (je.current.scrollTop = 1e5))
      }
      return (0, qN.e)(!0, xe, "ChatComponent", !0), (0, qe.useEffect)((() => ((0, KN.p)(xe), () => {
          (0, KN.p)(!1)
        })), [xe]), (0, zN.c)(), (0, le.i)("appManagerUpdated|menuStack", (() => {
          (0, tN.u)() && Re(!1)
        })), (0, qe.useEffect)((() => {
          Ue.current.addEventListener("blur", (ee => {
            if (null === Ue.current) return;
            Array.from(document.querySelectorAll(":hover")).some((ee => ee.classList.contains("ChatInputChannel") || ee.classList.contains("ChatMsgSelectWrapper"))) || ((0, yN.isMobile)() && Le.current && "" !== Ue.current.value && Te.current(), Re(!1))
          }));
          const ee = ee => {
            he.current.contains(ee.target) || (0, lN.h)(ee.target) || Re(!1)
          };
          document.addEventListener("touchstart", ee, {
            capture: !0
          });
          const Pe = ee => {
            (0, LN.k)(ee.target) && (Le.current = !1, Re(!1))
          };
          document.addEventListener("mousedown", Pe, {
            capture: !0
          });
          const Ne = () => {
              clearTimeout(pe.current), Ge(!0)
            },
            Me = () => {
              clearTimeout(pe.current), pe.current = setTimeout((() => {
                Ge(!1), Ie()
              }), 4e3)
            },
            qe = () => {
              document.pointerLockElement ? (Re(!1), Je(!0), Ae.current = !1, Ge(!1), Ie()) : Je(!1)
            };
          je.current.addEventListener("pointermove", (ee => {
            "touch" === ee.pointerType || Ae.current || document.pointerLockElement || (Ae.current = !0, clearTimeout(pe.current))
          })), je.current.addEventListener("pointerleave", (ee => {
            "touch" !== ee.pointerType && (Ae.current = !1, ve.current && Me())
          })), je.current.addEventListener("pointerdown", (ee => {
            "touch" === ee.pointerType || document.pointerLockElement || (Ae.current = !0, Ne())
          })), je.current.addEventListener("wheel", (ee => {
            document.pointerLockElement || ee.deltaY >= 0 && Math.abs(je.current.scrollTop) < 1 || (Ne(), Ae.current || (pe.current = setTimeout((() => {
              Ge(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), je.current.addEventListener("touchstart", Ne), je.current.addEventListener("touchend", Me), je.current.addEventListener("touchcancel", Me), document.addEventListener("pointerlockchange", qe);
          const ye = ee => {
            if (oe.shown && (Le.current || ! function(ee) {
                if ((0, ke.isTypingInInput)()) return !0;
                const Pe = document.activeElement;
                return (Pe instanceof HTMLButtonElement || "button" === (null === Pe || void 0 === Pe ? void 0 : Pe.getAttribute("role"))) && ["Enter", " "].includes(ee.key)
              }(ee)) && !(0, WN.j)(xP.h.stack()) && !me.gameBridge.latest("connectedGame").replay)
              if (Le.current || !(0, tN.u)()) {
                if (Le.current) {
                  if ("ArrowUp" === ee.code || "ArrowDown" === ee.code) return fe("ArrowUp" === ee.code ? 1 : -1, !1), void ee.stopPropagation();
                  if ("Tab" === ee.code) return xN.d.selectNextChannel(), ee.stopPropagation(), void ee.preventDefault();
                  if (ee.ctrlKey && pN.includes(kN[ee.keyCode])) return ee.preventDefault(), void ee.stopPropagation()
                }
                if ([...DN, "esc"].includes(MN()(ee)))
                  if ("esc" !== MN()(ee)) {
                    if (!Le.current || "/" !== MN()(ee)) {
                      if ("t" === MN()(ee)) {
                        if (Le.current) return void ee.stopPropagation();
                        ee.preventDefault()
                      }
                      Le.current && "" !== Ue.current.value && Te.current(), ee.repeat || (Le.current || "/" === MN()(ee) && (Ue.current.value = "/", ee.preventDefault()), Re(!Le.current))
                    }
                  } else Le.current && (Re(!1), ee.stopPropagation());
                else Le.current && ee.stopPropagation()
              } else DN.includes(MN()(ee)) && !(0, tN.H)() && (ee.preventDefault(), ee.stopPropagation(), (0, tN.c)(ee))
          };
          document.addEventListener("keydown", ye, {
            capture: !0
          });
          const Ye = je.current;
          let te = !1;
          const le = new ResizeObserver((() => {
              te && (te = !1, Ie())
            })),
            se = () => {
              te = !0, le.unobserve(Ye), le.observe(Ye)
            };
          ne.current = se;
          const Qe = new MutationObserver(se);
          return Qe.observe(Ye, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", ye, {
              capture: !0
            }), document.removeEventListener("touchstart", ee, {
              capture: !0
            }), document.removeEventListener("mousedown", Pe, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", qe), ne.current = null, Qe.disconnect(), le.disconnect(), clearTimeout(pe.current)
          }
        }), []), (0, lN.n)(Ue, {
          open: () => {
            Re(!0)
          },
          close: () => {
            ge()
          },
          submit: () => {
            "" !== Ue.current.value && re(), ge()
          },
          stepHistory: () => {
            fe(1, !0)
          },
          sendLine: ee => {
            Be(ee), ge()
          },
          selectNextChannel: () => {
            xN.d.selectNextChannel()
          }
        }), (0, qe.useEffect)((() => {
          var ee;
          (Le.current = xe, Ue.current) && (xe ? (Fe.current = 0, Ue.current.focus()) : (Ue.current.blur(), null === (ee = ne.current) || void 0 === ee || ee.call(ne)))
        }), [xe]),
        function(ee, Pe) {
          (0, qe.useLayoutEffect)((() => {
            if (!Pe) return;
            HN.b.hold(), VN.keyboardUp();
            const Ne = ee.current.closest(".InGameHeaderAndChat"),
              Me = (0, XN.e)((ee => {
                let {
                  top: Pe,
                  height: Me
                } = ee;
                Ne.style.setProperty("--keyboard-top", `${Pe+Me}px`)
              }));
            return () => {
              Me(), Ne.style.removeProperty("--keyboard-top"), HN.b.release(), VN.keyboardDown()
            }
          }), [ee, Pe])
        }(he, xe && Pe), (0, Qe.jsx)(Qe.Fragment, {
          children: (0, Qe.jsxs)("div", {
            ref: he,
            className: Ye()("Chat", {
              Chatting: xe,
              UnderTouchInventory: ye
            }),
            "data-camera-keeper": xe ? "" : void 0,
            children: [(0, Qe.jsx)("div", {
              ref: je,
              className: Ye()("ChatMessages", {
                HideScrollbar: !ze && !xe,
                NoScrolling: !(0, yN.isMobile)() && De
              }),
              children: (0, Qe.jsx)(RN.c, {
                messages: He,
                reportedPlayers: Xe
              })
            }), (Pe || Ne) && !xe && !ye && (0, Qe.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, Qe.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": ee("general:chat"),
                ...(0, mN.h)((() => {
                  Re(!0), Ee.current.style.display = "flex", (0, yN.isIOS)() && Ue.current.focus()
                }), "pointerup"),
                children: (0, Qe.jsx)(we.b, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), Pe && (0, Qe.jsx)(jN, {})]
            }), (0, Qe.jsxs)("div", {
              ref: Ee,
              className: "ChatInputWrapper",
              style: {
                display: "" + (xe ? "flex" : "none")
              },
              children: [de && (0, Qe.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: de.elementBgColor
                },
                onClick: ee => {
                  xN.d.selectNextChannel(), Ue.current.focus()
                },
                children: (0, Qe.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, Qe.jsx)(se.b, {
                    text: de.elementContent
                  })
                })
              }), de && te && (0, Qe.jsx)(JN, {}), (0, Qe.jsx)("input", {
                className: "ChatInput",
                maxLength: Ce.Hc,
                ref: Ue,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": ee("general:chat"),
                placeholder: de ? `${de.channelName} Chat${"touchOnly"===(0,YN.d)()||te?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const pN = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var AN = Ne(4223),
      nN = Ne(4231),
      UN = Ne(41968),
      wN = Ne(7721);
    const EN = "AtFloatingSpot",
      TN = "--floating-stick-size";

    function oN(ee, Pe, Ne, Me) {
      ee.style.display = "";
      const qe = ee.offsetWidth,
        ye = ee.offsetHeight,
        Ye = Math.min(Math.max((Pe.left + Pe.right) / 2 - qe / 2, 8), window.innerWidth - 8 - qe);
      let te = Pe.top - Ne - ye;
      const le = [...Me].sort(((ee, Pe) => Pe.top - ee.top));
      for (const se of le) Ye < se.right && Ye + qe > se.left && te < se.bottom && te + ye > se.top && (te = se.top - 8 - ye);
      return te < 8 ? (ee.style.display = "none", null) : (ee.style.transform = `translate(${Ye-Pe.left}px, ${te-Pe.top}px)`, {
        left: Ye,
        top: te,
        right: Ye + qe,
        bottom: te + ye
      })
    }

    function gN(ee) {
      const Pe = [];
      for (const Ne of document.querySelectorAll(ee)) {
        const ee = Ne.getBoundingClientRect();
        ee.width > 0 && "visible" === getComputedStyle(Ne).visibility && Pe.push(ee)
      }
      return Pe
    }

    function GN(ee, Pe) {
      return ee.clientX >= Pe.left - 8 && ee.clientX <= Pe.right + 8 && ee.clientY >= Pe.top - 8 && ee.clientY <= Pe.bottom + 8
    }
    var rN = Ne(12887);
    const BN = 1e3;
    class CN {
      constructor(ee) {
        this.deps = ee, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(ee) {
        ee && "armed" === this.phase ? this.setPhase("ready") : ee || "ready" !== this.phase || this.setPhase("armed")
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
      hold(ee, Pe) {
        this.suspended || (this.offered ? Pe || this.setPhase("idle") : ee && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), BN)) : ee || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(ee) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const Pe = this.phase;
        this.phase = ee, this.deps.onPhase(ee, Pe)
      }
    }
    const fN = 25 * Math.PI / 180,
      IN = 45 * Math.PI / 180;
    class iN extends CN {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(ee, Pe, Ne) {
        this.speed = Ne;
        const Me = Math.hypot(ee, Pe),
          qe = Me > 0 ? Math.acos(Math.min(1, -Pe / Me)) : Math.PI;
        this.hold(Me >= .8 && qe <= fN, Me >= .5 && qe <= IN)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var ON = Ne(4317);

    function cN(ee) {
      return ee.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const aN = (0, qe.forwardRef)((function(ee, Pe) {
      let {
        className: Ne
      } = ee;
      const Me = "round" === (0, ON.qb)().hudShape;
      return (0, Qe.jsx)("svg", {
        className: Ne,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, Qe.jsx)("rect", {
          ref: Pe,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: Me ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var bN = Ne(1663);

    function eM(ee, Pe) {
      const Ne = (0, qe.useRef)(Pe);
      Ne.current = Pe;
      const Me = (0, qe.useRef)(ee);
      Me.current = ee, (0, qe.useEffect)((() => {
        if (!ee) return;
        const Pe = ee => {
            Ne.current(ee)
          },
          Me = () => {
            "hidden" === document.visibilityState && Pe({
              cause: "hidden"
            })
          },
          qe = () => {
            Pe({
              cause: "blur"
            })
          };
        let ye = window.innerWidth;
        const Ye = () => {
            const ee = window.innerWidth !== ye;
            ye = window.innerWidth, Pe({
              cause: "resize",
              widthChanged: ee
            })
          },
          te = (0, bN.t)((ee => {
            let {
              keepsMovement: Ne
            } = ee;
            Pe({
              cause: "unlock",
              keepsMovement: Ne
            })
          }));
        return document.addEventListener("visibilitychange", Me), window.addEventListener("blur", qe), window.addEventListener("resize", Ye), () => {
          te(), document.removeEventListener("visibilitychange", Me), window.removeEventListener("blur", qe), window.removeEventListener("resize", Ye)
        }
      }), [ee]), (0, ie.d)("localPlayerAliveSet", (() => {
        Me.current && Ne.current({
          cause: "aliveSet"
        })
      }))
    }

    function PM(ee, Pe) {
      const Ne = (0, qe.useRef)(null),
        Me = (0, qe.useRef)(Pe);
      return Me.current = Pe, (0, qe.useEffect)((() => {
        if (!ee) return;
        const {
          create: Pe,
          elementRef: qe,
          ringRef: ye,
          classPrefix: Ye
        } = Me.current, te = {
          charging: `${Ye}Charging`,
          armed: `${Ye}Armed`,
          ready: `${Ye}Ready`,
          locked: `${Ye}Locked`
        };
        let le = null;
        const se = Pe({
          onPhase: (ee, Pe) => {
            const Ne = qe.current;
            if (null !== Ne) {
              for (const [Pe, Me] of Object.entries(te)) Ne.classList.toggle(Me, Pe === ee);
              if ("charging" === ee) le = cN(ye.current);
              else if ("idle" === ee) {
                var Ye;
                null === (Ye = le) || void 0 === Ye || Ye.cancel(), le = null
              }
              var se, Qe;
              if ("armed" === ee && "charging" === Pe && Me.current.onArmed(), "ready" === ee && rN.e.play("lockReady"), "locked" === ee) rN.e.play("lockLocked"), null === (se = (Qe = Me.current).onLocked) || void 0 === se || se.call(Qe);
              "locked" === Pe && Me.current.onUnlocked()
            }
          }
        });
        return Ne.current = se, () => {
          se.cancel(), Ne.current = null
        }
      }), [ee]), eM(ee, (ee => {
        const Pe = Ne.current;
        if (null === Pe) return;
        const {
          keptBehindMovementPanels: qe,
          resizeEnds: ye
        } = Me.current;
        "unlock" === ee.cause && ee.keepsMovement && qe || "resize" === ee.cause && !(ye && ee.widthChanged) ? Pe.suspendArming() : Pe.suspend()
      })), Ne
    }
    const NM = "data-joystick-tap";

    function MM(ee) {
      var Pe, Ne;
      const Me = null === (Pe = (Ne = ee).closest) || void 0 === Pe ? void 0 : Pe.call(Ne, `[${NM}]`);
      return Me instanceof HTMLElement ? Me : null
    }
    class qM {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.tap) || void 0 === Pe ? void 0 : Pe.id) && void 0 !== ee ? ee : null
      }
      land(ee, Pe) {
        null === this.tap && (this.tap = {
          key: ee,
          id: Pe.identifier,
          x: Pe.clientX,
          y: Pe.clientY
        }, (0, KP.g)(ee, !0))
      }
      slidFrom(ee) {
        const Pe = this.tap,
          Ne = Pe ? ee.find((ee => ee.identifier === Pe.id)) : void 0;
        return !Ne || Math.hypot(Ne.clientX - Pe.x, Ne.clientY - Pe.y) <= 12 ? null : (this.end(!1), {
          identifier: Pe.id,
          clientX: Pe.x,
          clientY: Pe.y
        })
      }
      end(ee) {
        const Pe = this.tap;
        Pe && (this.tap = null, (0, KP.g)(Pe.key, !1), ee && Pe.key.click())
      }
    }
    var yM = Ne(4397);

    function YM(ee, Pe, Ne) {
      const Me = function(ee, Pe, Ne) {
        const Me = Ne.map((Ne => ({
            left: Math.max(0, Ne.left),
            top: Math.max(0, Ne.top),
            right: Math.min(ee, Ne.right),
            bottom: Math.min(Pe, Ne.bottom)
          }))).filter((ee => ee.right > ee.left && ee.bottom > ee.top)),
          qe = [...new Set([0, Pe, ...Me.flatMap((ee => [ee.top, ee.bottom]))])].sort(((ee, Pe) => ee - Pe)),
          ye = [];
        for (let Ye = 0; Ye < qe.length - 1; Ye++) {
          const Pe = qe[Ye],
            Ne = qe[Ye + 1],
            te = Me.filter((ee => ee.top <= Pe && ee.bottom >= Ne)).map((ee => [ee.left, ee.right])).sort(((ee, Pe) => ee[0] - Pe[0]));
          let le = 0;
          for (const [ee, Me] of te) ee > le && ye.push({
            left: le,
            top: Pe,
            right: ee,
            bottom: Ne
          }), le = Math.max(le, Me);
          le < ee && ye.push({
            left: le,
            top: Pe,
            right: ee,
            bottom: Ne
          })
        }
        return ye
      }(ee, Pe, Ne);
      if (0 === Me.length) return 'path("M0 0Z")';
      if (1 === Me.length && 0 === Me[0].left && 0 === Me[0].top && Me[0].right === ee && Me[0].bottom === Pe) return "";
      const qe = ee => Math.round(10 * ee) / 10;
      return `path("${Me.map((ee=>`M${qe(ee.left)} ${qe(ee.top)}H${qe(ee.right)}V${qe(ee.bottom)}H${qe(ee.left)}Z`)).join("")}")`
    }

    function tM(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const qe = [],
        ye = 2 * Ne / Me;
      for (let Ye = 0; Ye < Me; Ye++) {
        const Me = Pe - Ne + Ye * ye,
          te = Me + ye,
          le = Math.min(Math.max(Pe, Me), te) - Pe,
          se = Math.sqrt(Math.max(0, Ne * Ne - le * le));
        qe.push({
          left: ee - se,
          top: Me,
          right: ee + se,
          bottom: te
        })
      }
      return qe
    }
    var lM = Ne(12905);

    function sM(ee) {
      const Pe = ee.getBoundingClientRect(),
        Ne = {
          left: Pe.left,
          top: Pe.top,
          right: Pe.right,
          bottom: Pe.bottom
        },
        Me = (0, UN.h)(ee);
      if (Me.whole) return [Ne];
      const qe = function(ee) {
          const Pe = ee.right - ee.left,
            Ne = ee.bottom - ee.top,
            Me = Math.min(Pe, Ne) / 2,
            qe = (ee.left + ee.right) / 2,
            ye = (ee.top + ee.bottom) / 2;
          return Pe >= Ne ? [{
            left: ee.left + Me,
            top: ee.top,
            right: ee.right - Me,
            bottom: ee.bottom
          }, ...tM(ee.left + Me, ye, Me), ...tM(ee.right - Me, ye, Me)] : [{
            left: ee.left,
            top: ee.top + Me,
            right: ee.right,
            bottom: ee.bottom - Me
          }, ...tM(qe, ee.top + Me, Me), ...tM(qe, ee.bottom - Me, Me)]
        }(Ne),
        ye = Me.keyBox;
      if (ye) {
        const ee = (Ne.left + Ne.right) / 2,
          Pe = (Ne.top + Ne.bottom) / 2;
        qe.push({
          left: ee - ye.width / 2,
          top: Pe - ye.height / 2,
          right: ee + ye.width / 2,
          bottom: Pe + ye.height / 2
        })
      }
      return qe
    }

    function QM(ee) {
      const Pe = ee.getBoundingClientRect();
      return 0 === Pe.width && 0 === Pe.height || "visible" !== getComputedStyle(ee).visibility ? [] : [(0, lM.s)(Pe, 44)]
    }

    function xM(ee, Pe) {
      (0, qe.useEffect)((() => {
        const Ne = ee.current;
        if (!Pe || !Ne) return;
        const Me = () => {
          const ee = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            Pe = ee.find((ee => ee.classList.contains("TouchInteractHit")));
          Pe !== qe && (qe && ye.unobserve(qe), qe = Pe, Pe && ye.observe(Pe));
          const Me = Array.from(document.querySelectorAll(HP.e)),
            Ye = [...ee.flatMap((ee => sM(ee))), ...Me.flatMap(QM)],
            te = function(ee, Pe) {
              const Ne = Pe.map((Pe => ({
                left: Pe.left - ee.left,
                top: Pe.top - ee.top,
                right: Pe.right - ee.left,
                bottom: Pe.bottom - ee.top
              })));
              return YM(Math.ceil(ee.width), Math.ceil(ee.height), Ne)
            }(Ne.getBoundingClientRect(), Ye);
          Ne.style.clipPath !== te && (Ne.style.clipPath = te)
        };
        let qe;
        const ye = new ResizeObserver((() => {
          Me()
        }));
        Me(), ye.observe(Ne);
        const Ye = Ne.closest(".InGameUi"),
          te = new MutationObserver(Me);
        Ye && te.observe(Ye, {
          attributes: !0,
          attributeFilter: ["class", LN.h]
        });
        const le = [(0, Le.m)(hP.e, Me), (0, Le.m)(HP.z, Me), (0, Le.m)(HP.f, Me)];
        return () => {
          ye.disconnect(), te.disconnect();
          for (const ee of le) ee();
          Ne.style.clipPath = ""
        }
      }), [ee, Pe])
    }
    var RM = Ne(6924);

    function LM(ee) {
      let {
        onMove: Pe,
        mode: Ne,
        speedCurve: Me,
        autorun: ye = !1,
        keys: Ye
      } = ee;
      const te = (0, qe.useRef)(null),
        le = (0, qe.useRef)(null),
        se = (0, qe.useRef)(null),
        xe = (0, qe.useRef)(null),
        Re = (0, qe.useRef)(null),
        he = (0, qe.useRef)(null),
        ue = (0, qe.useRef)(new qM).current,
        He = (0, qe.useRef)(null),
        Xe = (0, qe.useRef)(null),
        de = (0, qe.useRef)(null),
        Fe = (0, qe.useRef)(!1),
        Se = (0, qe.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: je
        } = (0, Ze.D)(),
        Ke = (0, RM.p)(Ne),
        ze = (0, Ve.m)(["notchSize"]).notchSize,
        We = ze.left,
        ke = (0, qe.useRef)(16),
        De = (0, yM.d)(),
        [Je, ve, pe] = "pinned" === Ne ? (0, ON.r)("joystick") : (0, ON.H)(De.hudElements, "joystick"),
        Ae = "pinned" === Ne ? null : De.hudSafe,
        ne = Math.max(RM.l, RM.o * pe);
      xM(le, "pinned" !== Ne);
      const Ue = function(ee, Pe, Ne, Me, ye) {
        const Ye = (0, qe.useRef)(null),
          te = () => {
            clearInterval(Ye.current), Ye.current = null
          },
          le = PM(ee, {
            create: ee => new iN(ee),
            elementRef: Pe,
            ringRef: Ne,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: ye,
            onLocked: () => {
              Ye.current = setInterval((() => {
                me.gameBridge.lookup("dropAhead", null) && (rN.e.play("autorunLedgeStop"), le.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              te(), Me()
            }
          });
        return (0, qe.useEffect)((() => te), []), le
      }(ye, se, He, (() => {
        fe(), Ce()
      }), (() => {
        Ee(), null === de.current && Ue.current.suspend()
      }));

      function Ee() {
        const ee = se.current.getBoundingClientRect();
        de.current = oN(Xe.current, ee, 80, gN(`.TouchInventoryKey, .TouchSprintKey, ${HP.e}`)), Fe.current = null !== de.current && GN(Se.current, de.current)
      }

      function Te() {
        const {
          innerWidth: ee,
          innerHeight: Pe
        } = window, Ne = (0, HP.Q)(Ae, ee, Pe, (0, HP.U)(ze, ee, Pe), ke.current);
        return {
          left: Ne[3],
          bottom: Ne[2]
        }
      }

      function oe() {
        const {
          innerWidth: ee,
          innerHeight: Pe
        } = window, Ne = Te(), Me = We * ee / 100 + Ne.left, qe = te.current.offsetHeight || Pe, ye = ((0, SP.e)(ee, Pe) ? RM.j : RM.g) + Ne.bottom;
        return {
          x: Math.min(ee - ne, Math.max(ne, Me + RM.k + Je * ee)),
          y: Math.min(qe - ne, Math.max(ne, qe - ye + ve * qe))
        }
      }

      function ge(ee) {
        se.current.style.transform = `translate(${ee.x-ne}px, ${ee.y-ne}px)`
      }

      function Ge(ee) {
        const Pe = se.current;
        Pe.classList.add("Resting"), Pe.classList.remove("AutorunHome"), Pe.classList.toggle("Returning", ee), Pe.style.display = "fixed_hidden" === Ne ? "none" : "block", ge(oe())
      }

      function re() {
        var ee;
        if (null !== (ee = Ue.current) && void 0 !== ee && ee.locked) {
          const ee = se.current;
          ee.classList.remove("Resting", "Returning"), ee.classList.add("AutorunHome"), ee.style.display = "block", ge(oe())
        } else Ge(!1)
      }
      const Be = (0, qe.useRef)({
        rehomeFixed: re,
        release: Ie
      });

      function Ce() {
        Ke ? Ge("fixed_shown" === Ne) : "floating" === Ne && (se.current.style.display = "none"), Pe({
          x: 0,
          y: 0
        })
      }

      function fe() {
        he.current = null, Re.current = null, se.current.classList.remove("Held"), xe.current.style.transform = "translate(-50%, -50%)"
      }

      function Ie(ee) {
        fe();
        const Ne = Ue.current;
        ee && null !== Ne && void 0 !== Ne && Ne.lift() ? Pe({
          x: 0,
          y: -Ne.lockedSpeed
        }) : (null === Ne || void 0 === Ne || Ne.cancel(), Ce())
      }

      function ie(ee) {
        var Pe;
        if (null === (Pe = Ue.current) || void 0 === Pe || Pe.startTouch(), se.current.classList.add("Held"), se.current.classList.remove(EN), "pinned" === Ne) {
          const ee = se.current.getBoundingClientRect();
          Re.current = {
            x: ee.left + ee.width / 2,
            y: ee.top + ee.height / 2
          }
        } else {
          Re.current = {
            x: ee.clientX,
            y: ee.clientY
          }, se.current.classList.remove("Resting", "Returning", "AutorunHome"), se.current.style.display = "block";
          const Pe = te.current.getBoundingClientRect();
          ge({
            x: ee.clientX - Pe.left,
            y: ee.clientY - Pe.top
          }), ye && (Se.current = {
            clientX: ee.clientX,
            clientY: ee.clientY
          }, Ee())
        }
      }

      function Oe(ee) {
        const Ne = ue.slidFrom(Array.from(ee.touches));
        Ne && null === he.current && (he.current = Ne.identifier, ie(Ne));
        const qe = Array.from(ee.touches).find((ee => ee.identifier === he.current));
        if (null === Re.current || null === he.current || (0, LP.B)(qe)) return;
        const ye = Ue.current,
          Ye = qe.clientX - Re.current.x,
          te = qe.clientY - Re.current.y,
          le = Math.hypot(Ye, te),
          se = le > 0 ? Math.min(1, ne / le) : 0,
          Qe = Ye * se,
          Le = te * se,
          me = Math.hypot(Qe, Le) / ne,
          He = Me && me > 0 ? Me(me) / me : 1;
        xe.current.style.transform = `translate(calc(-50% + ${Qe}px), calc(-50% + ${Le}px))`;
        const Xe = Qe / ne,
          Ve = Le / ne;
        if (Pe({
            x: Xe * He,
            y: Ve * He
          }), null !== ye && null !== de.current) {
          ye.move(Xe, Ve, me * He), Se.current = {
            clientX: qe.clientX,
            clientY: qe.clientY
          };
          const ee = Fe.current;
          Fe.current = GN(qe, de.current), Fe.current !== ee && ye.target(Fe.current)
        }
      }
      return Be.current = {
          rehomeFixed: re,
          release: Ie
        }, (0, qe.useLayoutEffect)((() => {
          if (!Ke) return;
          const ee = () => {
            ke.current = (0, HP.Z)(document)
          };
          ee(), null === he.current && Be.current.rehomeFixed();
          const Pe = () => {
              ee(), null === he.current && Be.current.rehomeFixed()
            },
            Ne = new ResizeObserver(Pe);
          Ne.observe(te.current);
          const Me = (0, Le.m)(HP.f, Pe),
            qe = se.current;
          return () => {
            Ne.disconnect(), Me(), qe.classList.remove("Resting", "Returning", "AutorunHome"), null === he.current && (qe.style.display = "", qe.style.transform = "")
          }
        }), [Ke, Ne, ze, Je, ve, ne, Ae]),
        function(ee, Pe, Ne) {
          (0, qe.useLayoutEffect)((() => {
            const Me = ee.current;
            if (Me.classList.toggle(EN, "floating" === Pe && "" === Me.style.display), "floating" !== Pe) return;
            const qe = document.documentElement.style;
            return qe.setProperty(TN, 2 * Ne + "px"), () => {
              qe.removeProperty(TN)
            }
          }), [ee, Pe, Ne])
        }(se, Ne, ne), (0, qe.useEffect)((() => {
          const ee = (ee, Pe) => void 0 === Pe || null === Pe || Array.from(ee.touches).some((ee => ee.identifier === Pe)) ? null : {
              lifted: "touchend" === ee.type && Array.from(ee.changedTouches).some((ee => ee.identifier === Pe))
            },
            Pe = Pe => {
              const Ne = ee(Pe, he.current);
              Ne && Be.current.release(Ne.lifted);
              const Me = ee(Pe, ue.touchId);
              Me && ue.end(Me.lifted)
            },
            Ne = () => {
              null !== he.current && Be.current.release(!1), ue.end(!1)
            },
            Me = () => {
              "hidden" === document.visibilityState && Ne()
            };
          document.addEventListener("touchstart", Pe, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", Pe, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", Pe, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", Pe, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", Ne), document.addEventListener("visibilitychange", Me);
          const qe = (0, bN.t)((ee => {
            let {
              keepsMovement: Pe
            } = ee;
            Pe || Ne()
          }));
          return () => {
            qe(), document.removeEventListener("touchstart", Pe, {
              capture: !0
            }), document.removeEventListener("touchmove", Pe, {
              capture: !0
            }), document.removeEventListener("touchend", Pe, {
              capture: !0
            }), document.removeEventListener("touchcancel", Pe, {
              capture: !0
            }), window.removeEventListener("blur", Ne), document.removeEventListener("visibilitychange", Me)
          }
        }), []), (0, qe.useEffect)((() => {
          const ee = te.current,
            Pe = ee => {
              ee.preventDefault()
            };
          return ee.addEventListener("touchstart", Pe, {
            passive: !1
          }), () => {
            ee.removeEventListener("touchstart", Pe)
          }
        }), []), (0, Qe.jsxs)("div", {
          ref: te,
          className: "JoystickZone",
          style: Ke && (Je > 0 || pe > 1 || Te().left > 0) ? {
            width: `max(35vw, calc(${We+100*Je}vw + ${Te().left+RM.k+ne+24}px))`
          } : void 0,
          onTouchStart: function(ee) {
            const Pe = Array.from(ee.changedTouches).filter((ee => {
              var Pe;
              return null === (Pe = te.current) || void 0 === Pe ? void 0 : Pe.contains(ee.target)
            }));
            for (const Me of Pe) {
              const ee = MM(Me.target);
              ee && ue.land(ee, Me)
            }
            const Ne = Pe.find((ee => null === MM(ee.target)));
            Ne && null === he.current && (he.current = Ne.identifier, ie(Ne), Oe(ee))
          },
          onTouchMove: Oe,
          children: [(0, Qe.jsx)("div", {
            ref: le,
            className: "JoystickTouchLayer"
          }), (0, Qe.jsxs)("div", {
            ref: se,
            className: "Joystick",
            style: {
              width: 2 * ne + "px",
              height: 2 * ne + "px",
              transform: "pinned" === Ne ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, Qe.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * ne + "px",
                height: 2 * ne + "px"
              }
            }), ye && (0, Qe.jsxs)(Qe.Fragment, {
              children: [(0, Qe.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, Qe.jsx)("circle", {
                  ref: He,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, Qe.jsxs)("div", {
                ref: Xe,
                className: "AutorunTarget",
                children: [(0, Qe.jsx)(we.b, {
                  name: "lock"
                }), je("settingsMenu:autoRun")]
              })]
            }), (0, Qe.jsx)("div", {
              ref: xe,
              className: "JoystickKnob",
              style: {
                width: `${ne}px`,
                height: `${ne}px`
              }
            })]
          }), Ye]
        })
    }
    const mM = .35,
      hM = .22;

    function uM(ee) {
      if (ee < .1) return 0;
      if (ee < mM) {
        const Pe = (ee - .1) / (mM - .1);
        return .06 + .16 * Pe * Pe
      }
      return ee < .85 ? hM + .78 * (ee - mM) / .5 : 1
    }
    var HM = Ne(41970);
    class XM extends CN {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(ee, Pe) {
        this.start = {
          x: ee,
          y: Pe
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(ee, Pe, Ne) {
        const Me = Math.hypot(ee - this.start.x, Pe - this.start.y) <= 12;
        this.moved ||= !Me;
        const qe = null !== Ne && Pe < this.start.y - 12 && GN({
          clientX: ee,
          clientY: Pe
        }, Ne);
        this.hold(!this.moved, Me || qe)
      }
    }
    var dM = Ne(41976);

    function VM(ee, Pe) {
      return null === Pe ? null : hN(ee.nativeEvent.changedTouches, Pe.id)
    }

    function FM(ee) {
      let {
        lockable: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ze.D)(), Me = (0, qe.useRef)(!1);
      (0, HM.j)(AN.q.Jump, Me);
      const ye = (0, qe.useRef)(null),
        Ye = (0, qe.useRef)(null),
        te = (0, qe.useRef)(null),
        le = (0, qe.useRef)(null),
        se = (0, qe.useRef)(null),
        xe = (0, qe.useRef)(null),
        Re = (0, qe.useRef)(!1),
        Le = (ee, Pe) => {
          Me.current = ee, (0, nN.x)(AN.q.Jump, ee, Pe)
        },
        me = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          Me.current && (ye.current && (0, KP.g)(ye.current, !1), Le(!1, ee))
        },
        he = PM(Pe, {
          create: ee => new XM(ee),
          elementRef: ye,
          ringRef: Ye,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const ee = ye.current.getBoundingClientRect(),
              Pe = te.current.parentElement,
              Ne = Pe.getBoundingClientRect(),
              Me = {
                left: Ne.left + Pe.clientLeft,
                top: Ne.top + Pe.clientTop,
                right: Ne.right - Pe.clientLeft,
                bottom: Ne.bottom - Pe.clientTop
              };
            if (se.current = oN(te.current, Me, 16, gN(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${HP.e}`)), null === se.current) return void he.current.suspend();
            const qe = se.current;
            xe.current = {
              left: Math.min(ee.left, qe.left),
              top: qe.top,
              right: Math.max(ee.right, qe.right),
              bottom: ee.bottom
            }, Re.current = null !== le.current && GN({
              clientX: le.current.x,
              clientY: le.current.y
            }, qe)
          },
          onUnlocked: () => {
            null === le.current && me()
          }
        }),
        ue = ee => {
          var Pe;
          le.current = null, null === (Pe = he.current) || void 0 === Pe || Pe.cancel(), me(ee)
        },
        He = (0, dM.b)((() => {
          ue()
        })),
        Xe = ee => {
          const Pe = le.current;
          var Ne;
          return null === Pe ? null !== (Ne = he.current) && void 0 !== Ne && Ne.locked ? null : "lifted" : VM(ee, Pe) ? "lifted" : uN(ee.nativeEvent.touches, Pe.id) ? null : "dropped"
        };
      return (0, Qe.jsxs)(HM.b, {
        ref: ye,
        slot: HM.c.Jump,
        className: "JumpKey",
        onTouchStart: ee => {
          He.onTouchStart(ee), (0, KP.g)(ee.currentTarget, !0), null === le.current || uN(ee.nativeEvent.touches, le.current.id) || ue();
          const Pe = ee.changedTouches[0];
          var Ne;
          null === le.current && Pe && (le.current = {
            id: Pe.identifier,
            x: Pe.clientX,
            y: Pe.clientY
          }, null === (Ne = he.current) || void 0 === Ne || Ne.press(Pe.clientX, Pe.clientY));
          Me.current || Le(!0, ee.nativeEvent)
        },
        onTouchMove: ee => {
          const Pe = le.current,
            Ne = VM(ee, Pe);
          if (!Ne) return;
          const Me = he.current;
          if (null === Me || void 0 === Me || Me.move(Ne.clientX, Ne.clientY, xe.current), null !== Me && void 0 !== Me && Me.offered) {
            const ee = GN(Ne, se.current);
            ee !== Re.current && (Re.current = ee, Me.target(ee))
          }
          Pe.x = Ne.clientX, Pe.y = Ne.clientY
        },
        onTouchEnd: ee => {
          var Pe;
          He.onTouchEnd(ee);
          const Ne = Xe(ee);
          null !== Ne && ("dropped" !== Ne ? (le.current = null, null !== (Pe = he.current) && void 0 !== Pe && Pe.lift() ? (0, KP.g)(ee.currentTarget, !1) : me(ee.nativeEvent)) : ue(ee.nativeEvent))
        },
        onTouchCancel: ee => {
          He.onTouchCancel(ee), null !== Xe(ee) && ue(ee.nativeEvent)
        },
        children: [(0, Qe.jsx)(we.b, {
          name: "arrow-up-from-line"
        }), Pe && (0, Qe.jsxs)(Qe.Fragment, {
          children: [(0, Qe.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, Qe.jsx)(we.b, {
              name: "lock"
            })
          }), (0, Qe.jsx)(aN, {
            ref: Ye,
            className: "JumpLockRing"
          }), (0, Qe.jsxs)("div", {
            ref: te,
            className: "JumpLockTarget",
            children: [(0, Qe.jsx)(we.b, {
              name: "lock"
            }), Ne("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var SM = Ne(2318);

    function ZM(ee) {
      let {
        hidden: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ze.D)(), Me = (0, Fe.j)("useInventory"), ye = (0, qe.useRef)(null), Ye = (0, qe.useRef)(null), te = (0, qe.useRef)(null), le = () => {
        var ee;
        const Pe = te.current;
        null !== Pe && (te.current = null, clearTimeout(Pe.timer), Pe.ring.cancel(), Pe.stopWatching(), null === (ee = ye.current) || void 0 === ee || ee.classList.remove("DropKeyCharging"))
      }, se = () => {
        le(), ye.current && (0, KP.g)(ye.current, !1)
      }, xe = ee => {
        null !== te.current && te.current.pointerId !== ee.pointerId || se()
      };
      (0, ie.d)("hotbarSlotRequested", le), (0, ie.d)("hotbarScrolled", le);
      const Re = !1 !== Me;
      eM(Re, se), (0, qe.useEffect)((() => {
        !Pe && Re || se()
      }), [Pe, Re]), (0, qe.useEffect)((() => le), []);
      const Le = (0, dM.b)(se, {
        pressesOnPointerDown: !0
      });
      return Re ? (0, Qe.jsxs)(HM.b, {
        ref: ye,
        slot: HM.c.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": Ne("touchKeys:drop"),
        ...Le,
        onPointerDown: ee => {
          (0, KP.g)(ee.currentTarget, !0), "touch" !== ee.pointerType && (0, SM.c)(ee.currentTarget, ee.pointerId), le();
          const Pe = ee.nativeEvent;
          if (!(0, nN.h)(AN.q.Drop, Pe)) return;
          ee.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: Ne
          } = Pe, Me = ee => {
            ee.pointerId !== Ne && se()
          };
          window.addEventListener("pointerdown", Me, {
            capture: !0
          });
          let qe = () => {};
          if (null === me.gameBridge.untilState("hotbar")) {
            const ee = me.gameBridge.latest("hotbar").selectedSlot;
            qe = me.gameBridge.subscribe("hotbar", (Pe => {
              Pe.selectedSlot !== ee && se()
            }))
          }
          const {
            isTrusted: ye
          } = Pe;
          te.current = {
            pointerId: Ne,
            ring: cN(Ye.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", Me, {
                capture: !0
              }), qe()
            },
            timer: setTimeout((() => {
              le(), (0, nN.h)(AN.q.DropStack, {
                isTrusted: ye,
                timeStamp: performance.now()
              }) && rN.e.play("lockLocked")
            }), BN)
          }
        },
        onPointerUp: xe,
        onPointerCancel: xe,
        onPointerMove: ee => {
          null !== te.current && (te.current.pointerId !== ee.pointerId || GN(ee, ee.currentTarget.getBoundingClientRect()) || se())
        },
        children: [(0, Qe.jsx)(we.b, {
          name: "hand-holding-box"
        }), (0, Qe.jsx)(aN, {
          ref: Ye,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var jM = Ne(12884);

    function KM(ee) {
      let {
        atHome: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ze.D)(), Me = (0, jM.h)((0, Fe.j)("runningSpeed"), (0, Fe.j)("walkingSpeed")), ye = (0, ON.x)((0, yM.d)().hudElements, "sprint"), te = (0, le.k)(jM.b, (0, jM.d)()), se = (0, vP.b)();
      return (0, qe.useEffect)((() => {
        Me && !ye || (0, jM.e)(!0)
      }), [Me, ye]), (0, qe.useEffect)((() => () => {
        (0, jM.e)(!0)
      }), []), !Me || se ? null : (0, Qe.jsx)("div", {
        className: Ye()("TouchSprintHit", {
          AtHome: Pe
        }),
        role: "switch",
        "aria-checked": te,
        "aria-label": Ne("touchKeys:sprint"),
        [NM]: "",
        onClick: () => {
          (0, jM.e)(!(0, jM.d)())
        },
        children: (0, Qe.jsx)("div", {
          className: Ye()("TouchKey TouchSprintKey", {
            Lit: te
          }),
          children: (0, Qe.jsx)(we.b, {
            name: te ? "person-running" : "person-walking"
          })
        })
      })
    }
    const zM = new WeakMap;
    class WM {
      constructor(ee) {
        this.zones = ee, this.followed = new Map, this.onStart = ee => {
          if (this.releaseMissing(ee.touches), ee.target instanceof HTMLCanvasElement)
            for (let Ne = 0; Ne < ee.changedTouches.length; Ne++) {
              var Pe;
              const {
                identifier: Me,
                clientX: qe,
                clientY: ye
              } = ee.changedTouches[Ne];
              this.release(Me);
              const Ye = this.zones.hitZone(qe, ye);
              if (!Ye) continue;
              const {
                key: te
              } = Ye;
              null === (Pe = zM.get(te)) || void 0 === Pe || Pe.cancel();
              const le = {
                hit: Ye.element,
                key: te,
                x: Ye.x,
                y: Ye.y,
                reach: .6 * Ye.radius
              };
              this.followed.set(Me, le), (0, KP.g)(Ye.element, !0), kM(le, qe, ye)
            }
        }, this.onMove = ee => {
          this.releaseMissing(ee.touches);
          for (let Pe = 0; Pe < ee.changedTouches.length; Pe++) {
            const {
              identifier: Ne,
              clientX: Me,
              clientY: qe
            } = ee.changedTouches[Pe], ye = this.followed.get(Ne);
            ye && kM(ye, Me, qe)
          }
        }, this.onEnd = ee => {
          for (let Pe = 0; Pe < ee.changedTouches.length; Pe++) this.release(ee.changedTouches[Pe].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const ee = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, ee), document.addEventListener("touchmove", this.onMove, ee), document.addEventListener("touchend", this.onEnd, ee), document.addEventListener("touchcancel", this.onEnd, ee), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(ee) {
        for (const Pe of [...this.followed.keys()]) uN(ee, Pe) || this.release(Pe)
      }
      releaseAll() {
        for (const ee of [...this.followed.keys()]) this.release(ee)
      }
      release(ee) {
        const Pe = this.followed.get(ee);
        if (!Pe) return;
        this.followed.delete(ee);
        for (const qe of this.followed.values())
          if (qe.key === Pe.key) return;
        (0, KP.g)(Pe.hit, !1);
        const {
          key: Ne
        } = Pe, Me = Ne.style.translate;
        Ne.style.translate = "", Me && zM.set(Ne, Ne.animate({
          translate: [Me, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function kM(ee, Pe, Ne) {
      let {
        key: Me,
        x: qe,
        y: ye,
        reach: Ye
      } = ee;
      const te = Pe - qe,
        le = Ne - ye,
        se = Math.min(1, Ye / (Math.hypot(te, le) || 1));
      Me.style.translate = `${te*se}px ${le*se}px`
    }
    var DM = Ne(1993),
      JM = Ne(1834);
    const vM = "threeFingerHintShown",
      pM = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let AM = 0,
      nM = !1;

    function UM() {
      const ee = new Set;
      let Pe = -1 / 0,
        Ne = -1 / 0,
        Me = null,
        qe = 0;
      const ye = () => {
          ee.clear()
        },
        Ye = ye => {
          if (ye.touches.length > 0) return;
          for (let Pe = 0; Pe < ye.changedTouches.length; Pe++) ee.add(ye.changedTouches[Pe].identifier);
          const Ye = ee.size;
          if (Ye < 3 || !(0, bN.E)()) return;
          if (qe = Ye, null !== Me) return;
          const te = performance.now(),
            le = Pe >= te - 200;
          Me = setTimeout((() => {
            if (Me = null, !(0, bN.E)()) return;
            const ee = Ne >= te - 200 || document.hidden;
            ! function(ee, Pe) {
              var Ne;
              const Me = (0, yN.getOperatingSystem)();
              AM < 5 && (AM++, (0, DM.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === Pe ? `${Me}:${ee}` : `${Me}:${ee}:${Pe}`
              })), null === Pe && (nM || !0 === Se.k.getItem(vM) || (nM = !0, Se.k.setItem(vM, !0), JM.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (Ne = pM[Me]) && void 0 !== Ne ? Ne : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(qe, ee ? "hide" : le ? "blur" : null)
          }), 500)
        },
        te = () => {
          Ne = performance.now()
        },
        le = () => {
          Pe = performance.now()
        },
        se = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", ye, se), document.addEventListener("touchcancel", Ye, se), document.addEventListener("visibilitychange", te), window.addEventListener("blur", le), window.addEventListener("resize", te), window.addEventListener("orientationchange", te), () => {
        document.removeEventListener("touchstart", ye, se), document.removeEventListener("touchcancel", Ye, se), document.removeEventListener("visibilitychange", te), window.removeEventListener("blur", le), window.removeEventListener("resize", te), window.removeEventListener("orientationchange", te), null !== Me && clearTimeout(Me)
      }
    }
    const wM = () => {
      const ee = (0, JP.j)(),
        Pe = (0, ae.w)(),
        Ne = (0, Be.g)();
      return ee || Pe || Ne
    };

    function EM(ee) {
      (0, UN.l)(ee.x, ee.y), 0 === ee.x && 0 === ee.y || Le.l.Dx("stickMoved")
    }
    const TM = (0, qe.memo)((function() {
        const ee = wM(),
          Pe = (0, vP.b)(),
          {
            joystickMode: Ne,
            touchSpeedCurve: Me,
            autorun: ye
          } = (0, Ve.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, qe.useEffect)((() => ((0, wN.i)(AN.u.TouchControls, AN.u.TouchControls), () => {
          (0, wN.i)(AN.u.TouchControls, 0), (0, UN.l)(0, 0)
        })), []), (0, qe.useEffect)(UM, []), (0, Qe.jsx)("div", {
          className: Ye()("TouchMovementWrapper", {
            Hidden: ee,
            UnderInventory: Pe
          }),
          "data-camera-keeper": "",
          children: (0, Qe.jsx)(LM, {
            onMove: EM,
            mode: Ne,
            speedCurve: Me ? uM : void 0,
            autorun: ye,
            keys: (0, Qe.jsx)(KM, {
              atHome: !(0, RM.p)(Ne)
            })
          })
        })
      })),
      oM = (0, qe.memo)((function() {
        const ee = wM(),
          Pe = (0, vP.b)(),
          Ne = ee || Pe,
          {
            clientEscMenuOptions: Me
          } = (0, Ve.m)(["clientEscMenuOptions"]),
          ye = Me.touchActionButtons;
        (0, qe.useEffect)((() => new WM(UN.j).start()), []), (0, qe.useEffect)((() => {
          Le.l.Dx(hP.e)
        }), [Ne]);
        const te = (0, qe.useRef)(null),
          le = (0, FP.k)(ye, te);
        return (0, Qe.jsxs)("div", {
          ref: te,
          className: Ye()("TouchComponentsButtons", {
            Hidden: Ne
          }),
          "data-camera-keeper": "",
          children: [(0, Qe.jsx)(FM, {
            lockable: Me.jumpLock && !Ne
          }), (0, Qe.jsx)(bM, {
            hidden: Ne,
            actionButtons: ye,
            contextSlots: le
          }), (0, Qe.jsx)(gM, {}), (0, Qe.jsx)(GM, {}), (0, Qe.jsx)(ZM, {
            hidden: Ne
          })]
        })
      }));

    function gM() {
      const ee = (0, Fe.j)("canCrouch"),
        Pe = (0, ie.m)("crouching"),
        {
          keyRef: Ne,
          handlers: Me
        } = (0, HM.i)(AN.q.Crouch, !1 !== ee);
      return !1 === ee ? null : (0, Qe.jsx)(HM.b, {
        ref: Ne,
        slot: HM.c.Crouch,
        className: "CrouchKey",
        lit: Pe,
        ...Me,
        children: (0, Qe.jsx)(we.b, {
          name: "arrow-down-to-line"
        })
      })
    }

    function GM() {
      const {
        t: ee
      } = (0, Ze.D)(), Pe = (0, Fe.j)("canUseZoomKey"), {
        keyRef: Ne,
        handlers: Me
      } = (0, HM.i)(AN.q.Zoom, !1 !== Pe);
      return !1 === Pe ? null : (0, Qe.jsx)(HM.b, {
        ref: Ne,
        slot: HM.c.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": ee("touchKeys:zoom"),
        ...Me,
        children: (0, Qe.jsx)(we.b, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const rM = [{
        icon: "arrows-rotate"
      }],
      BM = [{
        icon: "Arrow"
      }],
      CM = [{
        icon: "crosshairs"
      }],
      fM = [{
        icon: "swords"
      }],
      IM = [{
        icon: "hand-back-point-up"
      }],
      iM = [{
        icon: "Firecracker"
      }];

    function OM(ee, Pe, Ne, Me) {
      return {
        id: JSON.stringify(Pe),
        render: qe => (0, Qe.jsx)(eq, {
          code: ee,
          slot: qe,
          icon: Pe,
          label: Me,
          hidden: Ne
        })
      }
    }

    function cM(ee, Pe) {
      return {
        id: "fly",
        render: Ne => (0, Qe.jsx)(aM, {
          slot: Ne,
          flying: ee,
          label: Pe
        })
      }
    }

    function aM(ee) {
      let {
        slot: Pe,
        flying: Ne,
        label: Me
      } = ee;
      return (0, Qe.jsx)(HM.b, {
        slot: Pe,
        className: "FlyKey",
        lit: Ne,
        label: Me,
        ...(0, HM.h)(((ee, Pe) => {
          (0, nN.x)(AN.q.Fly, ee, Pe)
        })),
        children: (0, Qe.jsx)(we.b, {
          name: "feather-pointed"
        })
      })
    }

    function bM(ee) {
      var Pe, Ne, Me, qe, ye, Ye;
      let {
        hidden: te,
        actionButtons: le,
        contextSlots: se
      } = ee;
      const {
        t: xe
      } = (0, Ze.D)(), {
        gun: Re,
        aimable: Le,
        chargeName: me,
        dashName: he
      } = (0, ie.m)("heldItemAim"), ue = (0, ie.m)("gliderBoostFuel"), {
        canFly: He,
        flying: Xe
      } = (0, ie.m)("flight"), de = (0, Fe.j)("touchscreenActionButton"), Ve = (0, ON.x)((0, yM.d)().hudElements, "extra"), Se = Re ? rM : de, je = Le ? {
        icon: BM,
        label: xe("touchKeys:aim")
      } : null, Ke = null !== me ? {
        icon: [{
          icon: me
        }]
      } : null, ze = null !== he ? {
        icon: [{
          icon: he
        }],
        label: xe("touchKeys:dash"),
        zone: UN.d.Use
      } : null, We = Re && je ? {
        icon: fM,
        label: xe("touchKeys:fire")
      } : null, ke = null !== (Pe = null !== (Ne = null !== We && void 0 !== We ? We : je) && void 0 !== Ne ? Ne : Ke) && void 0 !== Pe ? Pe : ze, De = null !== (Me = null === (qe = null !== (ye = null !== Ke && void 0 !== Ke ? Ke : je) && void 0 !== ye ? ye : ze) || void 0 === qe ? void 0 : qe.icon) && void 0 !== Me ? Me : IM, Je = [!le && ke ? OM(null !== (Ye = ke.zone) && void 0 !== Ye ? Ye : UN.d.Action2, ke.icon, te, ke.label) : null, Re ? OM(UN.d.Action3, CM, te, xe("touchKeys:scope")) : null, He ? cM(Xe, xe("touchKeys:fly")) : null];
      return (0, Qe.jsxs)(Qe.Fragment, {
        children: [Se && (0, Qe.jsx)(eq, {
          code: UN.d.Action1,
          slot: HM.c.Game,
          icon: Se,
          label: Re ? xe("touchKeys:reload") : void 0,
          hidden: te
        }, JSON.stringify(Se)), le && (0, Qe.jsxs)(Qe.Fragment, {
          children: [(0, Qe.jsx)(eq, {
            code: UN.d.Attack,
            slot: HM.c.Attack,
            icon: fM,
            name: xe("touchKeys:attack"),
            hidden: te
          }), (!Re || Ve) && (0, Qe.jsx)(eq, {
            code: UN.d.Use,
            slot: HM.c.Use,
            icon: De,
            name: xe("touchKeys:use"),
            hidden: te
          })]
        }), (0, HM.f)(Je, se), ue > 0 && (0, Qe.jsx)(eq, {
          code: UN.d.Boost,
          slot: HM.c.Context,
          className: "BoostKey",
          icon: iM,
          label: xe("touchKeys:boost", {
            fuel: ue > 99 ? "99+" : ue
          }),
          hidden: te
        })]
      })
    }

    function eq(ee) {
      let {
        code: Pe,
        slot: Ne,
        icon: Me,
        label: qe,
        name: ye,
        hidden: te,
        className: le
      } = ee;
      const xe = (0, HM.k)(Pe, te);
      return (0, Qe.jsx)(HM.b, {
        ref: xe,
        slot: Ne,
        className: Ye()("TouchActionKey", le),
        canvasZone: !0,
        label: qe,
        role: void 0 !== ye ? "img" : void 0,
        "aria-label": ye,
        children: (0, Qe.jsx)(se.b, {
          text: Me
        })
      })
    }
    var Pq = Ne(3993),
      Nq = Ne(1133),
      Mq = Ne(41814),
      qq = Ne(1472),
      yq = Ne.n(qq);

    function Yq(ee) {
      return "string" === typeof ee ? ee : "str" in ee && "string" === typeof ee.str ? ee.str : null
    }

    function tq(ee) {
      let Pe = null,
        Ne = !1;
      for (let ye = 0; ye < ee.length; ye++) {
        const Ye = Yq(ee[ye]);
        if (null === Ye) continue;
        const te = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(Ye);
        if (null !== Pe || null === te && /\d/.test(Ye)) return null;
        if (null !== te && (Ne || te[1].includes("+"))) {
          var Me, qe;
          const ee = null !== (Me = null === (qe = te[3]) || void 0 === qe ? void 0 : qe.length) && void 0 !== Me ? Me : 0;
          Pe = {
            part: ye,
            before: te[1],
            amount: Number(0 === ee ? te[2] : `${te[2]}.${te[3]}`),
            decimals: ee
          }
        }
        Ne ||= Ye.includes("+")
      }
      return Pe
    }

    function lq(ee) {
      return "string" === typeof ee ? "" : {
        ...ee,
        str: ""
      }
    }

    function sq(ee, Pe) {
      const Ne = tq(ee),
        Me = tq(Pe);
      if (null === Ne || null === Me || ee.length !== Pe.length || Ne.part !== Me.part || Ne.before !== Me.before) return null;
      if (!ee.every(((ee, Me) => Me === Ne.part ? yq()(lq(ee), lq(Pe[Me])) : yq()(ee, Pe[Me])))) return null;
      const qe = Math.max(Ne.decimals, Me.decimals);
      if (qe > 20) return null;
      const ye = (Ne.amount + Me.amount).toFixed(qe);
      if (Number(ye) > Number.MAX_SAFE_INTEGER) return null;
      const Ye = `${Ne.before}${0===qe?ye:ye.replace(/\.?0+$/,"")} XP`;
      return ee.map(((ee, Pe) => Pe !== Ne.part ? ee : "string" === typeof ee ? Ye : {
        ...ee,
        str: Ye
      }))
    }

    function Qq(ee) {
      return null !== tq(ee)
    }
    const xq = (0, qe.memo)((function() {
      (0, We.d)();
      const ee = (0, qe.useRef)([]),
        Pe = (0, oe.d)(),
        Ne = (0, qe.useRef)(0),
        Me = (0, qe.useRef)(0),
        ye = (0, qe.useRef)([]),
        Ye = (0, qe.useRef)(null);

      function te(Pe) {
        ee.current = ee.current.filter((ee => ee.id !== Pe))
      }

      function xe(Ne, Me, qe, ye, Ye) {
        if (Ye && Qq(Ne)) {
          const Pe = ee.current.filter((ee => ee.isMessage && Qq(ee.content)));
          Pe.length >= 6 && (clearTimeout(Pe[0].removeTimeout), te(Pe[0].id))
        }
        const le = (0, Nq.d)(),
          se = setTimeout((() => {
            te(le), Pe()
          }), ye);
        me.gameBridge.send("recordFlyingMiddleText", {
          content: Ne,
          hP: Me,
          angle: qe,
          uP: ye
        }), ee.current.push({
          id: le,
          content: Ne,
          hP: Me,
          uP: ye,
          removeTimeout: se,
          angle: qe,
          isMessage: Ye
        }), Pe()
      }
      return (0, ie.d)("shotDamageToShow", (ee => {
        let {
          damage: Pe,
          wasCrit: Ne,
          distance: Me
        } = ee;
        const qe = -Math.PI / 4 + Math.random() * Math.PI / 2;
        xe(Ne ? [{
          str: Pe.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [Pe.toString()], Me, qe, 1e3, !1)
      })), (0, le.i)("flyingMiddleMessage", (ee => {
        let {
          content: Pe,
          hP: qe,
          uP: te
        } = ee, le = !1;
        for (let Ne = ye.current.length - 1; Ne >= 0 && !le; Ne--) {
          const ee = ye.current[Ne],
            Me = ee.hP === qe && ee.uP === te ? sq(ee.content, Pe) : null;
          null !== Me && (ee.content = Me, le = !0)
        }
        le || ye.current.push({
          content: Pe,
          hP: qe,
          uP: te
        });
        const se = () => {
          const {
            content: ee,
            hP: Pe,
            uP: qe
          } = ye.current.shift(), Ye = function(ee) {
            const Pe = -Math.PI / 4,
              Ne = Math.PI / 4,
              Me = Ne - Pe,
              qe = (1 + Math.sqrt(5)) / 2,
              ye = 2 * Math.PI / (qe * qe);
            let Ye = ee + ye;
            for (; Ye > Ne;) Ye -= Me;
            for (; Ye < Pe;) Ye += Me;
            const te = Math.PI / 6;
            if (Math.abs(Ye - ee) < te) {
              Ye = ee + (Math.sign(Ye - ee) || 1) * te, Ye > Ne && (Ye = ee - te), Ye < Pe && (Ye = ee + te)
            }
            return Ye
          }(Me.current);
          Me.current = Ye, Ne.current = Date.now(), xe(ee, Pe, Ye, qe, !0)
        };
        if (!Ye.current) {
          const ee = () => {
            ye.current.length > 0 && se(), 0 === ye.current.length && (clearInterval(Ye.current), Ye.current = null)
          };
          Ye.current = setInterval(ee, 200), Ne.current + 200 < Date.now() && ee()
        }
        for (; ye.current.length > 4;) se()
      })), (0, le.i)("forceFlyingMiddleMessage", (ee => {
        let {
          content: Pe,
          hP: Ne,
          angle: Me,
          uP: qe
        } = ee;
        xe(Pe, Ne, Me, qe, !0)
      })), (0, qe.useEffect)((() => () => {
        clearInterval(Ye.current), Ye.current = null;
        for (const Pe of ee.current) clearTimeout(Pe.removeTimeout)
      }), []), (0, Mq.f)(ee.current.some((ee => ee.isMessage))), (0, Qe.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: ee.current.map((ee => {
          const {
            id: Pe,
            content: Ne,
            hP: Me,
            uP: qe,
            angle: ye
          } = ee;
          return ee.pos || (ee.pos = function(ee, Pe) {
            const Ne = 50 / (ee ** .7 * .35);
            return {
              x: Ne * Math.sin(Pe),
              y: -Ne * Math.cos(Pe)
            }
          }(Me, ye)), (0, Qe.jsx)(Rq, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: qe,
            enterActiveStyle: {
              transform: `translate(${ee.pos.x}vw, ${ee.pos.y}vh)`,
              transition: `transform ${qe}ms ease-out`
            },
            children: (0, Qe.jsx)("div", {
              children: (0, Qe.jsx)(se.b, {
                text: Ne
              })
            })
          }, Pe)
        }))
      })
    }));

    function Rq(ee) {
      let {
        children: Pe,
        className: Ne,
        classNames: Me,
        timeout: ye,
        enterActiveStyle: Ye
      } = ee;
      const [te, le] = (0, qe.useState)(!1), [se, xe] = (0, qe.useState)(!1), Re = (0, qe.useRef)(null);
      return (0, qe.useEffect)((() => {
        le(!0)
      }), []), (0, Qe.jsx)(Pq.c, {
        className: Ne,
        classNames: Me || Ne,
        in: te,
        timeout: ye,
        nodeRef: Re,
        onEntering: () => {
          xe(!0)
        },
        children: (0, qe.cloneElement)(Pe, {
          ref: Re,
          style: se && Ye || void 0
        })
      })
    }
    var Lq = Ne(41984);

    function mq() {
      var ee, Pe;
      const Ne = (0, ie.m)("health"),
        Me = null !== (ee = null === (Pe = (0, Fe.j)("_spectatorHud")) || void 0 === Pe ? void 0 : Pe.watchingId) && void 0 !== ee ? ee : null;
      return (0, Qe.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, Qe.jsx)(Lq.c, {
          placement: "statBars"
        }), (0, Qe.jsx)(hq, {
          actualValue: Ne.shield,
          maxValue: Ne.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, Qe.jsx)(hq, {
          actualValue: Ne.health,
          maxValue: Ne.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (qe = Ne.health, ye = Ne.maxHealth, null !== qe && null !== ye && ye > 0 && qe > 0 && Math.ceil(qe) < .2 * ye && (0, Qe.jsx)(uq, {
            health: Ne.health
          }, null !== Me && void 0 !== Me ? Me : ""))
        })]
      });
      var qe, ye
    }

    function hq(ee) {
      let {
        actualValue: Pe,
        maxValue: Ne,
        hideAtValue: Me,
        icon: qe,
        className: ye,
        outline: Ye
      } = ee;
      return (0, We.h)(), null === Pe || null === Ne || Pe === Me || Ne === Me ? null : (0, Qe.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, Qe.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, Qe.jsx)("div", {
            className: `BottomScreenStatBar ${ye}`,
            style: {
              transform: `scaleX(${Math.max(Pe/Ne,0)})`,
              transformOrigin: "left center"
            }
          }), (0, Qe.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, Qe.jsx)(we.b, {
              name: qe
            }), ` ${Math.ceil(Pe)}/${Ne}`]
          })]
        }), Ye]
      })
    }

    function uq(ee) {
      let {
        health: Pe
      } = ee;
      const [Ne, Me] = (0, qe.useState)({
        health: Pe,
        hits: 0
      });
      return Pe !== Ne.health && Me({
        health: Pe,
        hits: Pe < Ne.health ? Ne.hits + 1 : Ne.hits
      }), (0, Qe.jsx)("div", {
        className: "LowHealthOutline"
      }, Ne.hits)
    }
    var Hq = Ne(38885),
      Xq = Ne(7031),
      dq = Ne(120),
      Vq = Ne(1623),
      Fq = Ne(5706),
      Sq = Ne(1974),
      Zq = Ne(1802),
      jq = Ne(6428),
      Kq = Ne(3462),
      zq = Ne(2676),
      Wq = Ne(3044),
      kq = Ne(124),
      Dq = Ne(6541),
      Jq = Ne(846);

    function vq(ee, Pe) {
      let {
        shownName: Ne,
        lifeformType: Me
      } = ee;
      return null !== Ne ? Ne : null !== Me ? Pe(`lifeform:${(0,Ce.td)(Me)}`) : null
    }
    var pq = Ne(5318),
      Aq = Ne(5338),
      nq = Ne(6645),
      Uq = Ne(5154),
      wq = Ne(5174),
      Eq = Ne(39076),
      Tq = Ne(5111);

    function oq(ee) {
      let {
        config: Pe,
        track: Ne,
        xp: Me,
        tileState: qe
      } = ee;
      const {
        t: ye
      } = (0, Ze.D)(), te = (0, Xe.d)().userContext.getOwnedCosmeticPacks(), le = (0, Uq.l)(Pe, Me), se = (0, Uq.m)(Pe, Me), xe = le < Pe.tierCount ? le + 1 : null, Re = Math.min(4, Pe.tierCount), Le = Math.max(1, Math.min(le - 1, Pe.tierCount - Re + 1)), me = null !== xe ? xe - Le : le - Le, he = null !== xe && xe > Le ? xe - Le : me + 1, ue = se.xpForNextTier - se.xpIntoTier, He = se.xpForNextTier > 0 ? se.xpIntoTier / se.xpForNextTier : 1, de = {
        "--road-cols": Re,
        "--road-fill": me,
        "--road-chip": he
      }, Ve = [];
      for (let Ye = 0; Ye < Re; Ye++) Ve.push(Le + Ye);
      return (0, Qe.jsxs)("div", {
        className: "SeasonPassRoad",
        style: de,
        children: [(0, Qe.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, Qe.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, Qe.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), Ve.map((ee => (0, Qe.jsxs)("div", {
            className: Ye()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: ee === xe,
              SeasonPassRoadColumnAhead: null !== xe && ee > xe
            }),
            children: [(0, Qe.jsx)(wq.f, {
              reward: (0, Uq.f)(Pe, {
                tier: ee,
                track: Ne
              }),
              tileState: qe(ee),
              track: Ne,
              size: "small",
              ownedSuperGems: (0, Tq.j)(Pe, {
                tier: ee,
                track: Ne
              }, te)
            }), (0, Qe.jsx)(Eq.c, {
              tier: ee,
              state: ee === xe ? "earning" : ee <= le ? "reached" : "locked",
              progress: He,
              size: "small"
            })]
          }, ee))), null !== xe && (0, Qe.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: ye("seasonPass:xpToGo", {
              xp: ue
            })
          })]
        }), Le + Re - 1 < Pe.tierCount && (0, Qe.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", Pe.tierCount]
        })]
      })
    }
    var gq = Ne(5129);
    const Gq = (0, qe.memo)((function() {
      const {
        t: ee
      } = (0, Ze.D)(), Pe = (0, nq.c)(), Ne = (0, Aq.d)("listen");
      if (null === Pe || Pe.seasonPassRoomXp <= 0) return null;
      const Me = "loaded" === Ne.status ? Ne.view : null,
        qe = Me ? Me.config : (0, gq.c)(),
        ye = Aq.b.getProvisionalXp(Pe),
        Ye = Pe.seasonPassLifeXp > 0 ? ee("seasonPass:xpThisLife", {
          xp: Pe.seasonPassLifeXp
        }) : ee("seasonPass:xpSinceJoined", {
          xp: Pe.seasonPassRoomXp
        }),
        te = Me ? (0, pq.f)(Me) : null;
      return (0, Qe.jsxs)(Vq.e, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, Qe.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [Ye, te && (0, Qe.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, Qe.jsx)(we.b, {
              name: "angles-up"
            }), " ", ee("seasonPass:xpBoostMultiplier", {
              multiplier: te.multiplier
            })]
          })]
        }), qe && null !== ye && (0, Qe.jsx)(rq, {
          config: qe,
          view: Me,
          xp: ye
        })]
      })
    }));

    function rq(ee) {
      var Pe;
      let {
        config: Ne,
        view: Me,
        xp: qe
      } = ee;
      const ye = null !== Me && void 0 !== Me && Me.state.hasHyperRank ? "hyper" : "free",
        Ye = Me ? {
          ...Me.state,
          xp: Math.max(qe, Me.state.xp)
        } : null;
      return (0, Qe.jsx)(oq, {
        config: Ne,
        track: ye,
        xp: null !== (Pe = null === Ye || void 0 === Ye ? void 0 : Ye.xp) && void 0 !== Pe ? Pe : qe,
        tileState: ee => Ye ? (0, pq.j)(Ne, Ye, {
          tier: ee,
          track: ye
        }) : "locked"
      })
    }
    var Bq = Ne(6440),
      Cq = Ne(6445),
      fq = Ne(5991),
      Iq = Ne(6686);

    function iq() {
      const {
        isUiHiddenByPostMatch: ee
      } = (0, Ve.m)(["isUiHiddenByPostMatch"]), Pe = !0 === (0, Iq.n)();
      return ee && Pe && (0, fq.k)()
    }
    const Oq = "postMatchPlayInLobby";

    function cq() {
      Le.l.Dx(Oq, null)
    }
    var aq = Ne(41988);
    const bq = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      ey = (0, qe.memo)((function() {
        var ee, Pe;
        const Ne = (0, We.d)(),
          Me = (0, he.useNavigatePreserveSearch)(),
          {
            t: ye
          } = (0, Ze.D)(),
          {
            loadingOverlayVisible: te
          } = (0, Ve.m)(["loadingOverlayVisible"]),
          se = (0, ae.v)(),
          [xe, Re] = (0, qe.useState)(!1),
          [Le, ue] = (0, qe.useState)(!0),
          [He, Xe] = (0, qe.useState)(null),
          de = (0, oe.d)();
        (0, le.i)(kP.c, de);
        const Se = (0, kP.y)(),
          je = (0, kP.q)(),
          Ke = (0, aq.d)(),
          ze = (0, Fe.j)("respawnButtonText"),
          ke = (0, Fe.j)("usePlayAgainButton"),
          De = (0, Fe.j)("useRespawnButton"),
          {
            gameNameWithVariation: Je
          } = (0, ie.m)("connectedGame"),
          ve = (0, qe.useRef)(zq.b.get("secsToRespawn")),
          pe = (0, qe.useRef)(me.gameBridge.latest("localPlayerAlive")),
          Ae = (0, qe.useRef)(zq.b.get("secsToRespawn")),
          ne = (0, qe.useRef)(zq.b.get("autoRespawn")),
          Ue = (0, qe.useRef)(null);
        (0, qe.useEffect)((() => () => {
          clearInterval(Ue.current)
        }), []);
        const Ee = (0, qe.useRef)(0),
          Te = (0, qe.useRef)(0),
          [ge, Ge] = (0, qe.useState)(!1),
          [re, Be] = (0, qe.useState)(!1),
          Ce = (0, qe.useRef)(!1),
          fe = (0, qe.useRef)(null),
          Ie = ee => {
            Ce.current = ee, Be(ee), ee || (clearTimeout(fe.current), fe.current = null)
          };
        (0, qe.useEffect)((() => () => {
          clearTimeout(fe.current)
        }), []);
        const Oe = (0, qe.useRef)(null),
          ce = (0, qe.useRef)(null),
          be = (0, qe.useRef)(null);
        (0, Fe.h)("secsToRespawn", (ee => {
          console.log("Received new secsToRespawn with", ee, "and current canRespawn value of ", ne.current), Ae.current = ee, MP()
        })), (0, Fe.h)("autoRespawn", (ee => {
          console.log("Received autorespawn", ee, "current canRespawn value of ", ve.current), ne.current = ee, MP()
        }));
        const eP = ee => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", ee), ee || Ee.current++, pe.current = ee, MP()
        };
        (0, ie.d)("localPlayerAliveSet", eP), (0, le.i)(Kq.x, (ee => {
          "connected" === ee && !pe.current && ne.current && ve.current <= 0 && (Te.current = 0, yP())
        })), (0, le.i)(Oq, (() => {
          pe.current || ne.current || !zq.b.get("useRespawnButton") || (Ie(!0), qP(1e3 * Math.max(ve.current, 0)), ve.current <= 0 && yP())
        })), (0, qe.useEffect)((() => {
          const ee = me.gameBridge.latest("localPlayerAlive");
          ee === pe.current ? (console.log("Updating respawn component from initial mount"), MP()) : eP(ee)
        }), []), (0, qe.useEffect)((() => {
          if (xe) return Ve.d.set({
            deathScreenShown: !0
          }), () => {
            Ve.d.set({
              deathScreenShown: !1
            })
          }
        }), [xe]), (0, qe.useEffect)((() => {
          if (xe) {
            Ge(!1);
            const ee = setTimeout((() => {
              Ge(!0)
            }), 600);
            return () => {
              clearTimeout(ee)
            }
          }
          return () => {}
        }), [xe]);
        (0, ie.d)("kill", (ee => {
          let {
            killer: Pe,
            victim: Ne,
            withItem: Me
          } = ee;
          if (!Ne.local) return;
          const qe = ((ee, Pe) => {
            if (ee.local) {
              const ee = bq[Pe];
              return ee ? ye(ee) : null
            }
            const Ne = vq(ee, ye);
            return Ne ? ye("respawnPage:killedBy", {
              name: Ne
            }) : null
          })(Pe, Me);
          qe && Xe({
            text: qe,
            deathCount: pe.current ? Ee.current + 1 : Ee.current
          })
        }));
        const PP = () => {
            xe && ne.current && pe.current && ge && Re(!1)
          },
          NP = xe && ne.current && pe.current && ge && !te;
        (0, le.i)("usedKeyboard", (() => {
          PP()
        })), (0, Cq.c)("respawn", NP, PP);
        const MP = () => {
            ue(Ae.current >= 3 || !ne.current), pe.current ? (clearInterval(Ue.current), Ue.current = null, Ce.current && Ie(!1), ne.current && !(0, kP.f)() ? de() : Re(!1)) : (Re(!0), ve.current = Ae.current, de(), console.log("Running respawn stats updated", ne.current, ve.current), ne.current && ve.current <= 0 && yP(), clearInterval(Ue.current), ve.current > 0 && (Ue.current = setInterval((() => {
              ve.current = Math.max(ve.current - 1, 0), de(), ve.current <= 0 && (clearInterval(Ue.current), Ue.current = null, (zq.b.get("autoRespawn") || Ce.current) && yP())
            }), 1e3)))
          },
          qP = function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            Ce.current && (clearTimeout(fe.current), fe.current = setTimeout((() => {
              Ce.current && !pe.current && Ie(!1)
            }), 5e3 + ee))
          },
          yP = () => {
            if (Date.now() - Te.current > 1e3) {
              const ee = () => {
                me.gameBridge.send("respawn", null), Te.current = Date.now(), qP()
              };
              zq.b.get("autoRespawn") ? ee() : (clearTimeout(fe.current), fe.current = null, (0, Zq.sb)((() => {
                ee()
              }), "video_respawn"))
            } else qP()
          },
          YP = (0, qe.useMemo)((() => {
            var ee;
            return null === (ee = (0, kq.r)(Je)) || void 0 === ee ? void 0 : ee.otherGameLinksOnRespawnPage
          }), [Je]),
          tP = 0 === ve.current,
          lP = (null === He || void 0 === He ? void 0 : He.deathCount) === Ee.current ? He.text : null,
          sP = iq(),
          QP = !1 === (0, Iq.n)(),
          xP = null === (0, Fe.j)("postMatchReport"),
          [RP, LP] = (0, qe.useState)(!1),
          [mP, hP] = (0, qe.useState)(sP);
        mP !== sP ? (hP(sP), LP(!sP && xP)) : RP && xe && LP(!1), (0, qe.useEffect)((() => {
          if (!RP) return;
          const ee = setTimeout((() => {
            LP(!1)
          }), 3e3);
          return () => {
            clearTimeout(ee)
          }
        }), [RP]);
        const uP = sP || RP && !xe && !pe.current || re,
          HP = (xe && Le || uP) && !te,
          XP = function(ee, Pe) {
            const {
              isUiHiddenByPostMatch: Ne
            } = (0, Ve.m)(["isUiHiddenByPostMatch"]), Me = iq(), [ye, Ye] = (0, qe.useState)(!1), [te, le] = (0, qe.useState)(!1);
            !ye && ee && Me && Ye(!0), !te || ye && !Ne ? ye && te && !ee && Ye(!1) : le(!1);
            const se = ye && !Ne && !te && !Pe;
            return (0, qe.useEffect)((() => {
              if (!se) return;
              const ee = setTimeout((() => {
                le(!0)
              }), 1e4);
              return () => {
                clearTimeout(ee)
              }
            }), [se]), ye
          }(HP, te),
          dP = se && NP && null !== (ee = null === (Pe = (0, fP.d)()) || void 0 === Pe ? void 0 : Pe.getBoundButton("menuConfirm")) && void 0 !== ee ? ee : null,
          VP = (ee, Pe) => ye("respawnPage:actionInSeconds", {
            action: ee,
            seconds: Pe
          }),
          FP = ee => tP ? ee : VP(ee, ve.current),
          SP = ee => {
            const Pe = Ae.current;
            return (0, Qe.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": Pe > 0 ? VP(ee, Pe) : ee,
              children: (0, Qe.jsx)("span", {
                children: FP(ee)
              })
            })
          },
          ZP = (0, Qe.jsxs)(Qe.Fragment, {
            children: [null === dP && (pe.current ? ye("respawnPage:pressAnywhereToContinue") : tP ? ye("respawnPage:respawning") : FP(ye("general:respawn"))), null !== dP && (0, Qe.jsx)(Bq.d, {
              text: ye("controller:screensPressToContinue", {
                button: Bq.h
              }),
              glyph: dP,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, Qe.jsx)(Hq.d, {
          showing: xe && !re,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, Qe.jsx)(jq.c, {
            show: xe || uP,
            className: Ye()({
              RespawnFramingPostMatch: uP,
              RespawnBannerTail: uP && !sP,
              RespawnOverGameResults: QP
            }),
            "data-holds-camera-keeper": "",
            children: (0, Qe.jsxs)(Xq.c, {
              close: () => {
                Re(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: ne.current || te || re ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, Jq.is99NightsCrazyGamesBundle)() && (0, Qe.jsx)(Sq.d, {
                onClick: Wq.g,
                children: ye("homePage:backToGames")
              }), (0, Qe.jsxs)("div", {
                className: "RespawnContainer",
                onClick: PP,
                children: [(0, Qe.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, Qe.jsx)("div", {
                    ref: ce,
                    className: "RespawnSideSquareBannerDiv",
                    children: Ne[0] > 925 && (0, fq.k)() && (0, Qe.jsx)(Fq.e, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: ce
                      },
                      showing: HP,
                      keepsAd: XP,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, Qe.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, Qe.jsxs)(Vq.e, {
                      level: 3,
                      surface: "page",
                      className: Ye()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: se
                      }),
                      children: [ne.current && (null === Se || void 0 === Se ? void 0 : Se({
                        secondsLeft: ve.current,
                        totalSeconds: Ae.current,
                        alive: pe.current,
                        showing: xe,
                        status: ZP
                      })), ne.current && !Se && (0, Qe.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, Qe.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, Qe.jsx)(we.b, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), ye("respawnPage:youDied")]
                        }), (0, Qe.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: ZP
                        }), lP && (0, Qe.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: lP
                        })]
                      }), !ne.current && (jP = (0, Qe.jsxs)(Qe.Fragment, {
                        children: [(0, Qe.jsxs)("div", {
                          className: Ye()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !YP
                          }),
                          children: [ke && (0, Qe.jsx)(Sq.m, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: Ke,
                            disabled: !tP || !ge,
                            touchPressOn: "pointerup",
                            children: SP(ye("respawnPage:playAgain"))
                          }), De && (0, Qe.jsx)(Sq.e, {
                            className: "RespawnPageButton",
                            onClick: yP,
                            padDefaultFocus: !ke,
                            padBack: "sessionBasedGame:stayInLobby" === ze,
                            disabled: !tP || !ge,
                            touchPressOn: "pointerup",
                            children: SP(ye(ze))
                          }), !(0, Jq.is99NightsCrazyGamesBundle)() && (0, Qe.jsx)(Sq.R, {
                            className: "RespawnPageButton",
                            onClick: Wq.g,
                            disabled: !tP || !ge,
                            touchPressOn: "pointerup",
                            children: SP(ye("respawnPage:exitGame"))
                          })]
                        }), YP && (0, Qe.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, Qe.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: ye("respawnPage:orTry")
                          }), (0, Qe.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: YP.map((ee => (0, Qe.jsx)(Dq.h, {
                              source: {
                                type: "game",
                                gameNameWithVariation: ee
                              },
                              disabled: !tP || !ge,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, Ve.l)("inGameReplay"), Me((0, dq.c)(ee))
                              }
                            }, ee)))
                          })]
                        })]
                      }), je ? je(jP, xe) : jP), xe && (0, Qe.jsx)(Gq, {})]
                    })
                  }), (0, Qe.jsx)("div", {
                    ref: be,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, Qe.jsx)("div", {
                  ref: Oe,
                  className: "RespawnBottom",
                  children: (0, fq.k)() && (0, Qe.jsx)(Fq.e, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: Oe
                    },
                    showing: HP,
                    keepsAd: XP,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var jP
      }));

    function Py(ee) {
      let {
        children: Pe
      } = ee;
      return (0, ie.i)("connectedGame", (ee => ee.replay)) ? null : (0, qe.createElement)(qe.Fragment, null, Pe)
    }
    var Ny = Ne(39109),
      My = Ne(4915),
      qy = Ne(41997),
      yy = Ne(42006),
      Yy = Ne(4205),
      ty = Ne(42011),
      ly = Ne(7086);

    function sy(ee) {
      let {
        view: Pe
      } = ee;
      const Ne = (0, ie.m)("players"),
        Me = Pe.advanced,
        [ye, te] = (0, qe.useState)((() => new Set)),
        le = Pe.groups.flatMap((ee => ee.rows)),
        xe = (0, qe.useRef)(null),
        {
          after: Re
        } = (0, ly.e)(xe, "x");
      return (0, Qe.jsx)("div", {
        ref: xe,
        className: Ye()("PostMatchAdvanced", {
          MoreRight: Re
        }),
        children: (0, Qe.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, Qe.jsx)("thead", {
            children: (0, Qe.jsxs)("tr", {
              children: [(0, Qe.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), le.map((ee => {
                var Pe;
                const Me = (0, qy.m)(ee, Ne.byId);
                return (0, Qe.jsxs)("th", {
                  className: Ye()("PostMatchAdvancedPlayer", {
                    IsLocal: ee.isLocal,
                    Left: !0 === ee.left
                  }),
                  style: {
                    "--teamColour": null !== (Pe = ee.colour) && void 0 !== Pe ? Pe : void 0
                  },
                  children: [(0, Qe.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: Me && (0, Qe.jsx)(Yy.e, {
                      cosmetics: Me
                    })
                  }), (0, Qe.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: ee.name
                  }), (0, Qe.jsx)(yy.c, {
                    row: ee
                  }), (0, Qe.jsx)(yy.f, {
                    row: ee
                  })]
                }, ee.index)
              }))]
            })
          }), (0, Qe.jsx)("tbody", {
            children: Me.map((ee => {
              const Pe = ye.has(ee.key);
              return (0, Qe.jsxs)(qe.Fragment, {
                children: [(0, Qe.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, Qe.jsx)("th", {
                    colSpan: le.length + 1,
                    children: (0, Qe.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !Pe,
                      onClick: () => {
                        const Ne = new Set(ye);
                        Pe ? Ne.delete(ee.key) : Ne.add(ee.key), te(Ne)
                      },
                      children: [(0, Qe.jsx)(we.b, {
                        name: "angle-down",
                        className: Ye()("PostMatchAdvancedChevron", {
                          Folded: Pe
                        })
                      }), (0, Qe.jsx)(se.b, {
                        text: ee.label
                      })]
                    })
                  })
                }), !Pe && ee.columns.map((ee => (0, Qe.jsxs)("tr", {
                  children: [(0, Qe.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, Qe.jsx)(ty.e, {
                      column: ee
                    })
                  }), le.map((Pe => {
                    var Ne;
                    return (0, Qe.jsx)("td", {
                      className: Ye()({
                        IsLocal: Pe.isLocal,
                        Left: !0 === Pe.left
                      }),
                      children: (null !== (Ne = Pe.stats[ee.key]) && void 0 !== Ne ? Ne : 0).toLocaleString()
                    }, Pe.index)
                  }))]
                }, ee.key)))]
              }, ee.key)
            }))
          })]
        })
      })
    }
    var Qy = Ne(42015),
      xy = Ne(39142),
      Ry = Ne(6692);
    const Ly = (0, qe.lazy)((() => (0, My.c)(Promise.all([Ne.e(328), Ne.e(327)]).then((() => Ne(55044))), (ee => ee.PostMatchWinners)))),
      my = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      hy = (0, qe.memo)((function() {
        var ee;
        const Pe = (0, Fe.j)("postMatchReport"),
          Ne = (0, Iq.n)(),
          Me = (0, Ny.b)(),
          ye = !0 === Ne && !Me,
          [Ye, te] = (0, qe.useState)(null),
          {
            isUiHidden: le
          } = (0, Ve.m)(["isUiHidden"]),
          se = null !== Pe && ye && Ye !== Pe.matchKey && !le,
          xe = null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.matchKey) && void 0 !== ee ? ee : null,
          Re = (0, qe.useRef)({
            key: null,
            at: 0
          });
        null !== xe && Re.current.key !== xe && (Re.current = {
          key: xe,
          at: performance.now()
        });
        const Le = (0, Fe.j)("postMatchLobby"),
          me = (0, qe.useRef)({
            lobby: null,
            at: 0
          });
        return me.current.lobby !== Le && (me.current = {
          lobby: Le,
          at: performance.now()
        }), (0, qe.useEffect)((() => {
          null === xe ? (0, Iq.g)() : (0, Iq.e)(xe)
        }), [xe]), (0, qe.useEffect)((() => {
          null !== xe && void 0 !== Ne && (0, Iq.k)(xe, Ne)
        }), [xe, Ne]), (0, xy.p)(se), (0, xy.c)(se), (0, Qe.jsx)(Hq.d, {
          showing: se,
          globallyUniqueKey: "PostMatchScreen",
          children: se && null !== Pe && (0, Qe.jsx)(Hy, {
            Tx: Pe,
            arrivedAt: Re.current.at,
            lobbyStartsAt: uy(Le, me.current.at),
            close: () => {
              te(Pe.matchKey)
            }
          }, Pe.matchKey)
        })
      }));

    function uy(ee, Pe) {
      if (null !== ee) return ee.neverStarts ? "never" : null === ee.startsInMs ? null : Pe + ee.startsInMs
    }

    function Hy(ee) {
      let {
        Tx: Pe,
        arrivedAt: Ne,
        lobbyStartsAt: Me,
        close: ye
      } = ee;
      const te = (0, ie.m)("players"),
        le = (0, qe.useMemo)((() => {
          var ee;
          return (0, qy.g)(Pe, null !== (ee = te.localId) && void 0 !== ee ? ee : null)
        }), [Pe, te.localId]),
        se = (0, Qy.j)("number" === typeof Me ? Me : Ne + 1e3 * Pe.secsUntilLobby),
        xe = "number" === typeof Me,
        [Re] = (0, qe.useState)((() => performance.now())),
        Le = (0, qe.useRef)({
          soon: xe,
          at: 0
        });
      Le.current.soon !== xe && (Le.current = {
        soon: xe,
        at: performance.now()
      });
      const me = (0, xy.n)(Re),
        he = (0, xy.o)(Le.current.at),
        [ue, He] = (0, qe.useState)(!1),
        Xe = le.advanced.length > 0,
        de = iq(),
        Fe = function() {
          const [ee] = (0, We.d)();
          return ee > 925
        }(),
        {
          isTouchScreen: Se
        } = (0, Ve.m)(["isTouchScreen"]),
        Ze = le.winners.length > 0 && !ue;
      return (0, Qe.jsx)(Xq.c, {
        close: ye,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: Ye()("PostMatchScreen", `Result-${le.result}`, {
          WithBanners: de,
          WithSideBanner: de && Fe,
          TouchScreen: Se
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, Qe.jsxs)("div", {
          className: "PostMatchLayout",
          children: [(0, Qe.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, Qe.jsx)(Vy, {
              view: le
            }), Ze && (0, Qe.jsx)(qe.Suspense, {
              fallback: null,
              children: (0, Qe.jsx)(Ly, {
                view: le
              })
            }), (0, Qe.jsxs)("div", {
              className: "PostMatchHeaderSide",
              children: ["never" !== Me && (0, Qe.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === Me ? (0, Qe.jsx)(dy, {}) : (0, Qe.jsx)(Xy, {
                  seconds: se
                })
              }), (0, Qe.jsx)(Sy, {
                enabled: me,
                settled: he,
                close: ye,
                inLobby: void 0 !== Me,
                startingSoon: xe,
                advancedToggle: Xe ? {
                  open: ue,
                  toggle: () => {
                    He(!ue)
                  }
                } : null
              }), (0, Qe.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: Ry.e
              })]
            })]
          }), (0, Qe.jsxs)("div", {
            className: "PostMatchBody",
            children: [ue && (0, Qe.jsx)(sy, {
              view: le
            }), !ue && Pe.columns.length > 0 && (0, Qe.jsx)(yy.i, {
              view: le
            })]
          })]
        })
      })
    }

    function Xy(ee) {
      let {
        seconds: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ze.D)();
      return (0, Qe.jsx)(Qe.Fragment, {
        children: Ne("postMatch:nextGameIn", {
          seconds: String(Pe)
        })
      })
    }

    function dy() {
      const {
        t: ee
      } = (0, Ze.D)();
      return (0, Qe.jsx)(Qe.Fragment, {
        children: ee("clientGameLobby:waiting")
      })
    }

    function Vy(ee) {
      var Pe;
      let {
        view: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ze.D)(), {
        Tx: qe,
        result: ye
      } = Ne, Ye = Ne.winningGroup;
      return (0, Qe.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, Qe.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: Me(my[ye])
        }), (0, Qe.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== qe.headline && (0, Qe.jsx)(se.b, {
            text: qe.headline
          }), null === qe.headline && void 0 !== Ye && (0, Qe.jsxs)("span", {
            children: [(0, Qe.jsx)(yy.m, {
              Tx: qe,
              group: Ye
            }), " ", Me(void 0 === (null === (Pe = qe.teamLabels) || void 0 === Pe ? void 0 : Pe[Ye.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === qe.headline && void 0 === Ye && !qe.teams && (0, Qe.jsx)(Fy, {
            view: Ne
          })]
        })]
      })
    }

    function Fy(ee) {
      let {
        view: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ze.D)(), {
        local: Me
      } = Pe, qe = Pe.rows.filter((ee => !0 !== ee.left)), ye = qe.find((ee => ee.won)), Ye = qe.filter((ee => !ee.isLocal));
      if (null !== Me && Me.won) {
        var te, le;
        if (2 === qe.length) return (0, Qe.jsx)("span", {
          children: Ne("postMatch:youBeat", {
            name: null !== (te = null === (le = Ye[0]) || void 0 === le ? void 0 : le.name) && void 0 !== te ? te : ""
          })
        });
        if (qe.length < 2) return null
      }
      return null !== Me && qe.length > 2 && (0, qy.i)(Pe.Tx) ? (0, Qe.jsxs)("span", {
        children: [Ne("postMatch:yourPlace", {
          place: String((0, qy.k)(Me)),
          count: String(Pe.rows.length)
        }), !Me.won && void 0 !== ye && ` \xb7 ${Ne("postMatch:playerWins",{name:ye.name})}`]
      }) : void 0 !== ye ? (0, Qe.jsx)("span", {
        children: Ne("postMatch:playerWins", {
          name: ye.name
        })
      }) : null
    }

    function Sy(ee) {
      let {
        enabled: Pe,
        settled: Ne,
        close: Me,
        inLobby: qe,
        startingSoon: ye,
        advancedToggle: Ye
      } = ee;
      const {
        t: te
      } = (0, Ze.D)(), le = (0, aq.d)(), se = (0, Fe.j)("usePlayAgainButton");
      return (0, Qe.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== Ye && (0, Qe.jsxs)(Sq.i, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: Ye.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: Ye.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, Qe.jsx)(we.b, {
            name: Ye.open ? "arrow-left" : "list"
          }), " ", te(Ye.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), ye && (0, Qe.jsx)(Sq.m, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            Ne && (cq(), Me())
          },
          analyticsClick: Ne ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !Pe,
          touchPressOn: "pointerup",
          children: te("postMatch:playInLobby")
        }), !ye && (0, Qe.jsx)(Sq.e, {
          className: "PostMatchAction",
          onClick: () => {
            Ne && (qe && cq(), Me())
          },
          analyticsClick: Ne ? {
            id: "post_match.stay",
            value: qe ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !se,
          padBack: !qe,
          disabled: !Pe,
          touchPressOn: "pointerup",
          children: te("sessionBasedGame:stayInLobby")
        }), !ye && se && (0, Qe.jsx)(Sq.m, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: Ne ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            Ne && le()
          },
          disabled: !Pe,
          touchPressOn: "pointerup",
          children: te("respawnPage:playAgain")
        })]
      })
    }
    var Zy = Ne(42018);
    const jy = [{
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
      Ky = [{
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
      zy = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      Wy = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      ky = (0, qe.memo)((function() {
        const ee = (0, qe.useRef)(null),
          Pe = (0, qe.useRef)(null);

        function Ne(Ne) {
          var Me;
          let {
            QP: qe,
            screenPos: ye
          } = Ne;
          const Ye = ee.current;
          null === (Me = Pe.current) || void 0 === Me || Me.cancel(), Ye.classList.remove("HitmarkerCrit"), ye ? (Ye.style.left = `${ye.x}%`, Ye.style.top = `${ye.y}%`) : (Ye.style.left = "50%", Ye.style.top = "50%"), Ye.style.rotate = 16 * (Math.random() - .5) + "deg", qe && Ye.classList.add("HitmarkerCrit");
          const te = Ye.animate(qe ? Ky : jy, qe ? Wy : zy);
          Pe.current = te, te.onfinish = () => {
            Ye.classList.remove("HitmarkerCrit")
          }
        }
        return (0, le.i)("localGunHitmarker", (ee => {
          let {
            QP: Pe
          } = ee;
          Ne({
            QP: Pe
          })
        })), (0, le.i)("yourAttackHit", (ee => {
          let {
            QP: Pe,
            screenPos: Me
          } = ee;
          Ne({
            QP: Pe,
            screenPos: Ve.d.get("isTouchScreen") ? Me : void 0
          })
        })), (0, le.i)("sendHitmarker", (ee => {
          let {
            QP: Pe,
            screenPos: Me
          } = ee;
          Ne({
            QP: Pe,
            screenPos: Me
          })
        })), (0, Qe.jsxs)("div", {
          ref: ee,
          className: "Hitmarker",
          children: [(0, Qe.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Qe.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Qe.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Qe.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var Dy = Ne(12713);

    function Jy() {
      const ee = (0, qe.useRef)(!0);
      return (0, le.i)("localBlockMined", (() => {
        rN.e.play("blockMined")
      })), (0, le.i)("yourAttackHit", (0, Dy.j)((() => {
        rN.e.play("hitLanded")
      }))), (0, le.i)("localGunHitmarker", (() => {
        rN.e.play("hitLanded")
      })), (0, le.i)("damagedByOtherPlayer", (0, Dy.j)((() => {
        rN.e.play("damageTaken")
      }))), (0, ie.d)("localPlayerAliveSet", (Pe => {
        !Pe && ee.current && rN.e.play("death"), ee.current = Pe
      })), null
    }
    var vy = Ne(4330),
      py = Ne.n(vy),
      Ay = Ne(2710),
      ny = Ne(2693),
      Uy = Ne(6316),
      wy = Ne(38923),
      Ey = Ne(42034);
    const Ty = Ce.ld ? 7e7 : 7e3,
      oy = py()("#ffffff").alpha(.5).string();

    function gy(ee) {
      const Pe = (0, Uy.c)(ee);
      return void 0 !== Pe && "Gun" === (0, wy.itemTypeOf)(Pe)
    }

    function Gy(ee) {
      if (!ee) return console.error(`Killfeed colour was ${ee}`), null;
      try {
        return py()(ee)
      } catch {
        return console.warn(`Killfeed colour ${ee} is not a colour`), null
      }
    }

    function ry(ee) {
      return (0, Dy.e)(ee.id, (() => ee.local))
    }
    const By = "MeasuringRows",
      Cy = "OverTouchKeys";
    const fy = (0, qe.memo)((function() {
      const {
        t: ee
      } = (0, Ze.D)(), Pe = (0, qe.useRef)([]), Ne = (0, oe.d)(), [Me, ye] = (0, qe.useState)(null), te = function(ee) {
        const [Pe, Ne] = (0, qe.useState)(0), Me = (0, qe.useCallback)((ee => {
          const Pe = () => {
              var Pe, Me, qe, ye;
              ee.classList.add(By);
              const Ye = [...ee.querySelectorAll(":scope > .IndividualKillWrapper")].map((ee => ee.getBoundingClientRect()));
              ee.classList.remove(By);
              const te = null !== (Pe = null === (Me = Ye[0]) || void 0 === Me ? void 0 : Me.top) && void 0 !== Pe ? Pe : 0,
                le = null !== (qe = null === (ye = Ye.at(-1)) || void 0 === ye ? void 0 : ye.bottom) && void 0 !== qe ? qe : 0,
                se = [];
              let Qe = 1 / 0,
                xe = -1 / 0;
              for (let ee = Ye.length - 1; ee >= 0; ee--) Qe = Math.min(Qe, Ye[ee].left), xe = Math.max(xe, Ye[ee].right), se[ee] = {
                left: Qe,
                right: xe
              };
              let Re = 0;
              for (; Re < Ye.length;) {
                const ee = (0, hP.l)(se[Re].left, se[Re].right, te);
                if (null === ee || le - (Ye[Re].top - te) <= ee - hP.g) break;
                Re++
              }
              Ne(Re)
            },
            Me = document.querySelector(Ey.h),
            qe = new ResizeObserver(Pe);
          return Me && qe.observe(Me), Pe(), {
            layout: Pe,
            clear: () => {
              qe.disconnect(), Ne(0)
            }
          }
        }), []), ye = (0, hP.q)(ee, Me);
        return (0, qe.useLayoutEffect)((() => {
          ye()
        })), (0, le.i)(Ey.d, ye), Pe
      }(Me);
      (0, le.i)(yP.f, Ne), (0, ie.d)("kill", (function(Me) {
        var qe, ye, Ye, te, le, se, Qe, xe, Re, Le;
        const {
          killer: he,
          victim: ue,
          withItem: He,
          killstreak: Xe
        } = Me, de = Pe.current;
        if (de.length >= 3) {
          const ee = de.shift();
          clearTimeout(ee.timeout)
        }
        const Ve = me.gameBridge.latest("hiddenPlayerNames"),
          Fe = (0, yP.m)(),
          Se = Gy(he.colour),
          Ze = Gy(ue.colour),
          je = {
            deadName: vq(ue, ee),
            killerName: vq(he, ee),
            isFriend: {
              killer: (0, Ay.h)(he.realName, Ve),
              dead: (0, Ay.h)(ue.realName, Ve)
            },
            withItem: He,
            wasHeadshot: null !== he.id && null !== ue.id && null !== (qe = null === Fe || void 0 === Fe || null === (ye = Fe.headshot) || void 0 === ye ? void 0 : ye.call(Fe, he.id, ue.id)) && void 0 !== qe && qe,
            killstreakLabel: Xe >= 2 && null !== (Ye = null === Fe || void 0 === Fe || null === (te = Fe.streakLabel) || void 0 === te ? void 0 : te.call(Fe, Xe)) && void 0 !== Ye ? Ye : null,
            killstreak: Xe,
            isLocal: ry(he) || ry(ue),
            timeout: setTimeout((() => {
              de.shift(), Ne()
            }), Ty),
            reactId: `${null!==(le=he.id)&&void 0!==le?le:he.shownName}|${null!==(se=ue.id)&&void 0!==se?se:ue.shownName}|${Date.now()}`,
            kill: Me,
            arrivedAt: performance.now(),
            killerBackground: null !== (Qe = null === Se || void 0 === Se ? void 0 : Se.alpha(.5).string()) && void 0 !== Qe ? Qe : oy,
            deadBackground: null !== (xe = null === Ze || void 0 === Ze ? void 0 : Ze.alpha(.5).string()) && void 0 !== xe ? xe : oy,
            killerColour: null !== (Re = null === Se || void 0 === Se ? void 0 : Se.string()) && void 0 !== Re ? Re : null,
            deadColour: null !== (Le = null === Ze || void 0 === Ze ? void 0 : Ze.string()) && void 0 !== Le ? Le : null
          };
        de.push(je), Ne()
      })), (0, qe.useEffect)((() => {
        const ee = Pe.current;
        return () => {
          for (; ee.length > 0;) {
            const {
              timeout: Pe
            } = ee.pop();
            clearTimeout(Pe)
          }
        }
      }), []);
      const se = (0, yP.m)(),
        xe = new Set(Pe.current.slice(0, te).map((ee => {
          let {
            reactId: Pe
          } = ee;
          return Pe
        })));
      return (0, Qe.jsx)("div", {
        ref: ye,
        className: "Killfeed",
        children: Pe.current.map((ee => {
          var Pe, Ne, Me;
          let {
            kill: qe,
            arrivedAt: ye,
            deadName: te,
            killerName: le,
            withItem: Re,
            wasHeadshot: Le,
            killstreak: me,
            killstreakLabel: he,
            isLocal: ue,
            killerBackground: He,
            deadBackground: Xe,
            killerColour: de,
            deadColour: Ve,
            reactId: Fe,
            isFriend: Se
          } = ee;
          const Ze = null !== (Pe = null === se || void 0 === se || null === (Ne = se.mark) || void 0 === Ne ? void 0 : Ne.call(se, qe, ye)) && void 0 !== Pe ? Pe : null;
          return (0, Qe.jsxs)(Vq.e, {
            level: 3,
            className: Ye()("IndividualKillWrapper SmallTextLight", null === Ze || void 0 === Ze ? void 0 : Ze.className, {
              Local: ue,
              [Cy]: xe.has(Fe)
            }),
            style: {
              "--killfeedBackground": `linear-gradient(90deg, ${He} calc(100% - 10rem), ${Xe} 100%)`,
              "--killfeedKillerColour": null !== de && void 0 !== de ? de : void 0,
              "--killfeedDeadColour": null !== Ve && void 0 !== Ve ? Ve : void 0
            },
            children: [me >= 2 && null === he && (0, Qe.jsx)("div", {
              className: "KillfeedKillstreak",
              children: (0, Ce.H)(me)
            }), (0, Qe.jsx)("div", {
              className: "KillfeedKillerName",
              children: le
            }), Se.killer && (0, Qe.jsx)(ny.e, {}), null !== he && (0, Qe.jsx)("div", {
              className: "KillfeedKillstreak",
              children: he
            }), (0, Qe.jsx)("div", {
              className: Ye()("KillfeedItem", {
                Gun: gy(Re)
              }),
              children: (0, Qe.jsx)(Ae.c, {
                itemName: Re,
                amount: 0,
                gunTransform: "scaleX(-1)",
                itemMarginTop: 0
              })
            }), Le ? (0, Qe.jsx)(we.b, {
              name: "crosshairs",
              className: "3x KillfeedHeadshotIcon"
            }) : null, (null === Ze || void 0 === Ze ? void 0 : Ze.tag) && (0, Qe.jsx)("div", {
              className: "KillfeedTag",
              children: Ze.tag
            }), (0, Qe.jsx)("div", {
              className: "KillfeedDeadName",
              children: null !== (Me = null === Ze || void 0 === Ze ? void 0 : Ze.victimName) && void 0 !== Me ? Me : te
            }), Se.dead && (0, Qe.jsx)(ny.e, {})]
          }, Fe)
        }))
      })
    }));
    var Iy = Ne(42028);
    const iy = [Oy()];

    function Oy() {
      return {
        source: null,
        direction: null,
        LRe: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function cy(ee) {
      return iy.find((Pe => null !== Pe.source && Pe.source === ee))
    }

    function ay(ee) {
      clearTimeout(ee.timeout), ee.source = null, ee.direction = null, ee.writtenAngle = null, ee.LRe && (ee.LRe.style.rotate = "")
    }
    const by = (0, qe.memo)((function() {
      const [, ee] = (0, qe.useReducer)((ee => ee + 1), 0);
      return (0, le.i)("damagedByOtherPlayer", (Pe => {
        let {
          yP: Ne,
          direction: Me
        } = Pe;
        const qe = Ne || "nonDirectional",
          ye = function(ee) {
            var Pe;
            const Ne = null !== (Pe = cy(ee)) && void 0 !== Pe ? Pe : iy.find((ee => null === ee.source));
            if (Ne) return Ne;
            const Me = {
              source: null,
              direction: null,
              LRe: null,
              timeout: void 0,
              writtenAngle: null
            };
            return iy.push(Me), Me
          }(qe);
        clearTimeout(ye.timeout), ye.source = qe, ye.direction = Me, ye.timeout = setTimeout((() => {
          ay(ye), ee()
        }), 800), ee()
      })), (0, ie.d)("kill", (Pe => {
        let {
          killer: Ne,
          victim: Me
        } = Pe;
        const qe = (0, Dy.e)(Ne.id, (() => Ne.local)) && cy(Me.id);
        qe && (ay(qe), ee())
      })), (0, qe.useEffect)((() => {
        const ee = (0, Iy.e)("turnDamageIndicators", eY);
        return () => {
          ee(), iy.forEach(ay)
        }
      }), []), (0, Qe.jsx)("div", {
        className: "DirectionalDamage",
        children: iy.map(((ee, Pe) => (0, Qe.jsx)("div", {
          ref: Pe => {
            ee.LRe = Pe
          },
          className: Ye()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, LP.B)(ee.direction),
            DamageIndicatorIdle: null === ee.source
          })
        }, Pe)))
      })
    }));

    function eY(ee) {
      for (const Pe of iy) {
        if (null === Pe.source || (0, LP.B)(Pe.direction)) continue;
        const Ne = Pe.direction - ee;
        Ne !== Pe.writtenAngle && (Pe.writtenAngle = Ne, Pe.LRe.style.rotate = `${Ne}rad`)
      }
    }
    var PY = Ne(42040),
      NY = Ne(38526);
    const MY = 20 * Math.PI / 180,
      qY = new Map,
      yY = 25 * Math.PI / 180,
      YY = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        LRe: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let tY = null,
      lY = null,
      sY = [];

    function QY(ee) {
      const Pe = "combat" === ee.kind || "explosion" === ee.kind,
        Ne = null !== lY && null !== ee.writtenAngle && function(ee, Pe, Ne, Me) {
          const qe = Pe.width / 3.8,
            ye = (Me ? .7 : .35) * qe + 1,
            Ye = (Me ? .175 : .1) * qe + 1,
            te = Pe.width / 2 - Ye,
            le = Math.sin(ee),
            se = Math.cos(ee),
            Qe = Pe.left + Pe.width / 2 + le * te,
            xe = Pe.top + Pe.height / 2 - se * te,
            Re = Math.abs(se) * ye + Math.abs(le) * Ye,
            Le = Math.abs(le) * ye + Math.abs(se) * Ye;
          return Ne.some((ee => Qe + Re > ee.left - 2 && Qe - Re < ee.right + 2 && xe + Le > ee.top - 2 && xe - Le < ee.bottom + 2))
        }(ee.writtenAngle, lY, sY, Pe);
      Ne !== ee.away && ee.LRe && (ee.away = Ne, ee.LRe.classList.toggle("SoundCueAway", Ne))
    }
    let xY = 0;

    function RY(ee) {
      var Pe;
      clearTimeout(ee.timeout), null === (Pe = ee.fade) || void 0 === Pe || Pe.cancel(), ee.fade = null, ee.kind = null, ee.writtenAngle = null, ee.away = !1, ee.LRe && (ee.LRe.className = "SoundCue SoundCueIdle", ee.LRe.style.rotate = "")
    }

    function LY(ee, Pe) {
      var Ne, Me, qe;
      const ye = performance.now();
      if (Math.abs((0, PY.A)(xY, Pe)) < MY || ye - (null !== (Ne = qY.get(ee)) && void 0 !== Ne ? Ne : -1 / 0) < 250) return;
      qY.set(ee, ye), null === (Me = tY) || void 0 === Me || Me();
      const Ye = function(ee, Pe) {
          const Ne = YY.find((Ne => Ne.kind === ee && Math.abs((0, PY.A)(Ne.direction, Pe)) < yY));
          if (Ne) return Ne;
          return YY.find((ee => null === ee.kind)) || YY.reduce(((ee, Pe) => Pe.shownAt < ee.shownAt ? Pe : ee))
        }(ee, Pe),
        te = Ye.LRe;
      te && (clearTimeout(Ye.timeout), null === (qe = Ye.fade) || void 0 === qe || qe.cancel(), Ye.kind = ee, Ye.direction = Pe, Ye.shownAt = ye, te.className = `SoundCue SoundCue-${ee}`, Ye.away = !1, mY(Ye, xY), QY(Ye), Ye.fade = te.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Ye.timeout = setTimeout((() => {
        RY(Ye)
      }), 1200))
    }

    function mY(ee, Pe) {
      const Ne = ee.direction - Pe;
      Ne !== ee.writtenAngle && ee.LRe && (ee.writtenAngle = Ne, ee.LRe.style.rotate = `${Ne}rad`, QY(ee))
    }

    function hY(ee) {
      xY = ee;
      for (const Pe of YY) null !== Pe.kind && mY(Pe, ee)
    }
    const uY = (0, qe.memo)((function() {
        const ee = (0, qe.useRef)(null);
        return (0, qe.useEffect)((() => {
          const Pe = ee.current,
            Ne = () => {
              const {
                anywhere: ee,
                boxes: Ne
              } = (0, Mq.b)();
              Pe.classList.toggle("SoundDirectionsHidden", ee), lY = Pe.getBoundingClientRect(), sY = Ne;
              for (const Pe of YY) QY(Pe)
            };
          let Me = 0;
          const qe = () => {
            cancelAnimationFrame(Me), Me = requestAnimationFrame((() => {
              Me = requestAnimationFrame(Ne)
            }))
          };
          Ne(), tY = Ne, window.addEventListener("resize", qe);
          const ye = (0, Mq.g)(Ne),
            Ye = new ResizeObserver(Ne);
          return Ye.observe(Pe), () => {
            Ye.disconnect(), ye(), window.removeEventListener("resize", qe), cancelAnimationFrame(Me), tY = null, lY = null, sY = []
          }
        }), []), (0, qe.useEffect)((() => {
          const ee = (0, Iy.e)("turnSoundCues", hY),
            Pe = (0, NY.b)(LY);
          return () => {
            Pe(), ee(), YY.forEach(RY), qY.clear()
          }
        }), []), (0, Qe.jsx)("div", {
          ref: ee,
          className: "SoundDirections",
          children: YY.map(((ee, Pe) => (0, Qe.jsx)("div", {
            ref: Pe => {
              ee.LRe = Pe
            },
            className: "SoundCue SoundCueIdle"
          }, Pe)))
        })
      })),
      HY = (0, qe.memo)((function() {
        const {
          clientEscMenuOptions: ee
        } = (0, Ve.m)(["clientEscMenuOptions"]);
        return ee.showSoundDirections ? (0, Qe.jsxs)(Qe.Fragment, {
          children: [(0, Qe.jsx)(uY, {}), (0, Qe.jsx)(XY, {})]
        }) : null
      })),
      XY = (0, qe.memo)((function() {
        const [ee, Pe] = (0, qe.useState)((() => {
          var ee;
          return null === (ee = me.gameBridge.latest("localPlayerAlive")) || void 0 === ee || ee
        }));
        return (0, ie.d)("localPlayerAliveSet", Pe), (0, Mq.f)(!ee), null
      }));
    var dY = Ne(41220);
    const VY = (0, qe.memo)((function() {
      const {
        clientEscMenuOptions: ee
      } = (0, Ve.m)(["clientEscMenuOptions"]), Pe = ee.showTeamSymbols;
      return (0, qe.useEffect)((() => {
        (0, dY.h)(Pe)
      }), [Pe]), null
    }));
    var FY = Ne(42049),
      SY = Ne(1668);
    const ZY = {},
      jY = (0, qe.memo)((function() {
        const ee = (0, qe.useRef)({}),
          [, Pe] = (0, qe.useReducer)((ee => ee + 1), 0);
        (0, le.i)("setDirectionArrow", (Ne => {
          let {
            id: Me,
            position: qe,
            style: ye,
            text: Ye,
            Yq: te
          } = Ne;
          const le = ee.current,
            se = ye || ZY,
            Qe = Ye,
            xe = le[Me];
          if (!xe) return le[Me] = {
            position: qe,
            style: se,
            text: Qe,
            shouldShowDistance: te,
            LRe: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void Pe();
          const Re = !yq()(xe.style, se) || !yq()(xe.text, Qe) || xe.shouldShowDistance !== te;
          xe.position = qe, xe.style = se, xe.text = Qe, xe.shouldShowDistance = te, Re && Pe()
        })), (0, le.i)("clearDirectionArrow", (Ne => {
          let {
            id: Me
          } = Ne;
          const qe = ee.current;
          if (null === Me)
            for (const ee in qe) delete qe[ee];
          else delete qe[Me];
          Pe()
        })), (0, qe.useEffect)((() => {
          const Pe = ee.current,
            Ne = (0, SY.$)((() => {
              ! function(ee) {
                const Pe = me.gameBridge.lookup("localPos", null),
                  Ne = mP.e - KY,
                  Me = (0, mP.m)() - KY;
                for (const qe in ee) {
                  const ye = ee[qe];
                  if (!ye.LRe) continue;
                  const Ye = me.gameBridge.lookup("screenPos", ye.position),
                    te = Ye.x - 50,
                    le = Ye.y - 50;
                  Ye.x === ye.lastScreenX && Ye.y === ye.lastScreenY || (ye.lastScreenX = Ye.x, ye.lastScreenY = Ye.y, ye.LRe.style.translate = `${Ye.x}vw ${Ye.y}vh`, ye.chevronElement && (ye.chevronElement.style.rotate = `${Ce.c.fastATan2(le,te)}rad`));
                  const se = Math.abs(te) < Ne && Math.abs(le) < Me;
                  if (se !== ye.onScreen && (ye.onScreen = se, ye.LRe.classList.toggle("DirectionArrowOnScreen", se)), ye.shouldShowDistance && ye.distanceElement) {
                    const ee = ye.position[0] - Pe[0],
                      Ne = ye.position[1] - Pe[1],
                      Me = ye.position[2] - Pe[2],
                      qe = Math.round(Math.sqrt(ee * ee + Ne * Ne + Me * Me));
                    (-1 === ye.lastRenderedDist || (0, FY.e)(qe, ye.lastRenderedDist, ye.lastDistUpdateTime)) && (ye.distanceElement.textContent = `${qe}m`, ye.lastRenderedDist = qe, ye.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(Pe)
            }));
          return () => {
            Ne();
            for (const ee in Pe) delete Pe[ee]
          }
        }), []);
        const Ne = ee.current;
        return (0, Qe.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(Ne).map((ee => {
            var Pe;
            let [Me, qe] = ee;
            const ye = null !== (Pe = (0, fe.Yb)(qe.style)) && void 0 !== Pe ? Pe : "#ffffff";
            return (0, Qe.jsxs)("div", {
              ref: ee => {
                Ne[Me] && (Ne[Me].LRe = ee)
              },
              className: "DirectionArrow",
              style: {
                fontSize: qe.style.fontSize,
                opacity: qe.style.opacity
              },
              children: [(0, Qe.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: ee => {
                  Ne[Me] && (Ne[Me].chevronElement = ee)
                },
                children: [(0, Qe.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, Qe.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, Qe.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, Qe.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, Qe.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: ye
                    }
                  }), (0, Qe.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: ye
                    }
                  })]
                })]
              }), (0, Qe.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: ye,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${ye}`
                }
              }), qe.text && (0, Qe.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: ye,
                  fontWeight: qe.style.fontWeight,
                  fontStyle: qe.style.fontStyle
                },
                children: (0, Qe.jsx)(se.b, {
                  text: qe.text
                })
              }), qe.shouldShowDistance && (0, Qe.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: ee => {
                  Ne[Me] && (Ne[Me].distanceElement = ee)
                },
                style: {
                  color: ye,
                  fontWeight: qe.style.fontWeight,
                  fontStyle: qe.style.fontStyle
                }
              })]
            }, Me)
          }))
        })
      })),
      KY = .5;
    const zY = (0, qe.memo)((function(ee) {
        let {
          isTouchScreen: Pe
        } = ee;
        return (0, Qe.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, Qe.jsx)(JY, {}), Pe && (0, Qe.jsx)(oM, {})]
        })
      })),
      WY = {
        readyForNext: 0,
        running: 1
      },
      kY = 50;

    function DY(ee) {
      console.assert(ee.state.current === WY.readyForNext);
      const Pe = ee.queue.current,
        Ne = ee.foreground.current;
      if (Pe.length > 0 && Ne) {
        const {
          toFraction: Me,
          toDuration: qe
        } = Pe.shift();
        ee.state.current = WY.running, Ne.style.transition = `transform ${Math.max(qe-kY,0)}ms linear`, Ne.classList.remove("Complete"), ee.timeout.current = setTimeout((() => {
          Ne.style.transform = `scaleX(${Me})`, ee.timeout.current = setTimeout((() => {
            1 === Me && Ne.classList.add("Complete"), ee.state.current = WY.readyForNext, DY(ee)
          }), Math.max(qe - kY, 0))
        }), kY)
      }
    }

    function JY() {
      const ee = (0, qe.useRef)([]),
        Pe = (0, qe.useRef)(WY.readyForNext),
        Ne = (0, qe.useRef)(void 0),
        Me = (0, qe.useRef)(null),
        ye = (0, qe.useRef)({
          queue: ee,
          state: Pe,
          timeout: Ne,
          foreground: Me
        }),
        Ye = (0, Fe.d)("showProgressBar");
      if ((0, qe.useLayoutEffect)((() => (Ye && Pe.current === WY.readyForNext && DY(ye.current), () => {
          Pe.current = WY.readyForNext, clearTimeout(Ne.current), Ye && (ee.current.length = 0)
        })), [Ye]), (0, qe.useEffect)((() => (0, Dy.k)((() => {
          clearTimeout(Ne.current), Pe.current = WY.readyForNext, ee.current.length = 0;
          const qe = Me.current;
          qe && (qe.style.transition = "none", qe.style.transform = "scaleX(0)", qe.classList.remove("Complete"))
        }))), []), (0, le.i)("progressBarUpdate", (Ne => {
          let {
            toFraction: Me,
            toDuration: qe
          } = Ne;
          ee.current.push({
            toFraction: Me,
            toDuration: qe
          }), Pe.current === WY.readyForNext && DY(ye.current)
        })), !Ye) return null;
      return (0, Qe.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, Qe.jsx)("div", {
          className: "ProgressBarForeground",
          ref: Me,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var vY = Ne(4389);
    const pY = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function AY() {
      const ee = document.documentElement;
      return ON.L.map(HP.I).filter((Pe => ee.classList.contains(Pe)))
    }

    function nY(ee) {
      const Pe = document.documentElement;
      return Pe.classList.remove(...ee), () => {
        Pe.classList.add(...ee)
      }
    }

    function UY(ee) {
      const {
        isTouchScreen: Pe
      } = (0, Ve.m)(["isTouchScreen"]);
      (0, qe.useLayoutEffect)((() => {
        if (!Pe) return;
        const Ne = ee.current,
          Me = document.querySelector(`.${Ey.m}`),
          qe = ee => {
            const Pe = () => {
              const Pe = ee.querySelector(vY.l),
                Me = AY();
              Pe && (0, vY.C)(Pe, Me.length > 0, (() => nY(Me)));
              const qe = `${Math.floor(function(ee,Pe,Ne){const Me=document.documentElement,qe=Me.classList.contains((0,HP.N)("menu")),ye=Me.style.getPropertyValue((0,HP.S)("menu"));if(!qe&&""===ye)return ee.getBoundingClientRect().left;const Ye=Pe?(0,vY.o)(Pe):()=>{},te=nY(Ne);Me.classList.remove((0,HP.N)("menu")),Me.style.removeProperty((0,HP.S)("menu"));const le=ee.getBoundingClientRect().left;return te(),Ye(),qe&&Me.classList.add((0,HP.N)("menu")),""!==ye&&Me.style.setProperty((0,HP.S)("menu"),ye),le}(ee,Pe,Me)-Ne.getBoundingClientRect().left-4)}px`;
              Ne.style.getPropertyValue("--InGameHeaderMaxWidth") !== qe && Ne.style.setProperty("--InGameHeaderMaxWidth", qe)
            };
            Pe();
            const qe = new ResizeObserver(Pe);
            qe.observe(ee), qe.observe(Me), window.addEventListener("resize", Pe);
            const ye = () => pY.map((ee => document.documentElement.style.getPropertyValue(ee))).join();
            let Ye = ye();
            const te = new MutationObserver((() => {
              const ee = ye();
              ee !== Ye && (Ye = ee, Pe())
            }));
            te.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const le = (0, Le.m)(HP.f, Pe),
              se = new MutationObserver((() => {
                (function(ee) {
                  if (AY().length > 0) return !0;
                  const Pe = ee.querySelector(vY.l);
                  return null !== Pe && (0, vY.q)(Pe)
                })(ee) && Pe()
              }));
            return se.observe(ee, {
              childList: !0,
              subtree: !0
            }), () => {
              qe.disconnect(), te.disconnect(), se.disconnect(), le(), window.removeEventListener("resize", Pe);
              const Ne = ee.querySelector(vY.l);
              Ne && (0, vY.o)(Ne)
            }
          },
          ye = () => Me.querySelector(".TopRightIconsContainer"),
          Ye = ye();
        let te;
        if (Ye) te = qe(Ye);
        else {
          const ee = new MutationObserver((() => {
            const Pe = ye();
            Pe && (ee.disconnect(), te = qe(Pe))
          }));
          ee.observe(Me, {
            childList: !0,
            subtree: !0
          }), te = () => {
            ee.disconnect()
          }
        }
        return () => {
          te(), Ne.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [Pe, ee])
    }
    var wY = Ne(3357),
      EY = Ne(6649),
      TY = Ne(2006),
      oY = Ne(2212),
      gY = Ne(2225),
      GY = Ne(1464),
      rY = Ne(3221),
      BY = Ne(1838);
    const CY = 2e4,
      fY = 6e5,
      IY = new Set;

    function iY() {
      const {
        gameEntrySource: ee,
        loadingOverlayVisible: Pe
      } = (0, Ve.m)(["gameEntrySource", "loadingOverlayVisible"]), Ne = (0, ie.i)("connectedGame", (ee => (0, rY.i)(ee) ? ee.lobbyName : null)), Me = (0, ie.m)("localPlayerAlive"), ye = (0, ie.i)("players", (ee => null !== ee.localId && void 0 !== ee.byId[ee.localId])), [Ye, te] = (0, qe.useState)(null);
      return !Pe && Me && ye && null !== Ne && Ye !== Ne && te(Ne), (0, qe.useEffect)((() => {
        if (!(0, rY.m)(ee) || null === Ye || Ye !== Ne || IY.has(Ye)) return;
        const Pe = setTimeout((() => {
          IY.add(Ye), async function(ee) {
            const Pe = await GY.userContextManager.getCurrentUserContext();
            let Ne;
            try {
              Ne = (await TY.c.getWorldOwnerFriendOffer(Pe)).owner
            } catch (qe) {
              return void console.warn("Couldn't ask who owns this world", qe)
            }
            if (!Ne || (0, rY.s)(Ne.name, Date.now())) return;
            const Me = Ne;
            ! function(ee, Pe) {
              const Ne = Date.now() + fY;
              let Me = Date.now(),
                qe = 0;
              const ye = () => {
                const Ye = Date.now(),
                  te = me.gameBridge.latest("connectedGame");
                te.lobbyName !== ee || Ye > Ne || (null === te.websocketUrl ? Me = 1 / 0 : Me === 1 / 0 && !Ve.d.get("loadingOverlayVisible") && me.gameBridge.latest("localPlayerAlive") && (Me = Ye + CY), qe = Ye < Me || !me.gameBridge.latest("localPlayerAlive") || Ve.d.get("isUiHidden") || Ve.d.get("isUiHiddenByCamera") || (0, ke.isTypingInInput)() || Ve.d.get("loadingOverlayVisible") || (0, tN.r)() || (0, wY.c)() || (0, BY.o)() ? 0 : qe + 1, qe >= 2 ? Pe() : setTimeout(ye, 500))
              };
              ye()
            }(ee, (() => {
              (0, rY.e)(oY.d.getSocialState().friends, Me.name) || ((0, rY.p)(Me.name, Date.now()), gY.g.showWorldOwnerOffer(Me), (0, DM.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(Ye).catch((ee => {
            console.error("Failed to offer the world's owner as a friend", ee)
          }))
        }), CY);
        return () => {
          clearTimeout(Pe)
        }
      }), [ee, Ye, Ne]), null
    }
    Ne(4024);
    var OY = Ne(80),
      cY = Ne(827),
      aY = Ne(2973),
      bY = Ne(42057),
      et = Ne(4548),
      Pt = Ne(3331),
      Nt = Ne(4019),
      Mt = Ne(6720);
    const qt = "dailyDropInGameAnnounced";

    function yt(ee) {
      const Pe = cY.e.save_prompt_where_v1;
      return ee.signIn && ("hud_chip" === Pe || "exit_sheet" === Pe) && (0, aY.e)("signIn")
    }

    function Yt() {
      const {
        userContext: ee
      } = (0, Xe.d)(), Pe = (0, qe.useRef)(ee);
      Pe.current = ee;
      const {
        health: Ne,
        shield: Me
      } = (0, ie.m)("health");
      tt(Ne), tt(Me), (0, bY.b)((() => {
        (0, Pt.F)(Date.now())
      })), (0, qe.useEffect)((() => {
        let ee = 0;
        const Ne = setInterval((() => {
          const Ne = Date.now();
          "inGame" === Ve.d.get("gameState") && me.gameBridge.latest("localPlayerAlive") && !Ve.d.get("loadingOverlayVisible") && !document.hidden && (0, Pt.c)(1e3);
          const Me = (0, Pt.r)();
          Me >= 18e4 && (0, Pt.k)() && async function(ee) {
              var Pe;
              return {
                signIn: !ee.isLoggedIn() && (0, Nt.c)().length > 0 && await (0, aY.i)(),
                appDownload: null !== (0, aY.o)(),
                dailyDrop: "ready" === (null === (Pe = (0, et.g)(ee.dailyDrop, Date.now())) || void 0 === Pe ? void 0 : Pe.kind)
              }
            }(Pe.current).then((ee => {
              (0, Pt.O)(ee),
              function(ee) {
                yt(ee) || ee.dailyDrop && (0, Pt.p)("daily_drop_ingame_v1")
              }(ee)
            }), (ee => {
              console.error("Couldn't read who the in-game prompts may ask", ee)
            })), ee = (0, Pt.A)(Ne) ? 0 : ee + 1,
            function(ee, Pe, Ne, Me) {
              var qe;
              const ye = (0, Pt.q)();
              if (null === ye || (0, Pt.v)()) return;
              const Ye = !ee.isLoggedIn(),
                te = cY.e.save_prompt_where_v1;
              if (ye.signIn && Ye && "hud_chip" === te && Pe >= 3e5 && !(0, Pt.g)() && (0, Pt.h)("signIn", "hud")) return void(0, Pt.Q)(!0);
              if (Ye && yt(ye)) return;
              if (!Ne) return;
              const le = ee.dailyDrop;
              if (null !== le && ye.dailyDrop && "toast" === cY.e.daily_drop_ingame_v1 && Pe >= 18e4 && "ready" === (null === (qe = (0, et.g)(le, Me)) || void 0 === qe ? void 0 : qe.kind) && Se.k.getItem(qt) !== le.collected.length && (0, Pt.l)()) return Se.k.setItem(qt, le.collected.length), (0, et.n)("daily_drop.shown", "toast"), void gY.g.showInGamePrompt("dailyDrop");
              if (Pe < 6e5) return;
              const se = ye.signIn && Ye && (0, aY.e)("signIn");
              se && (0, Pt.p)("save_prompt_where_v1"), se && "in_game" === te && (0, Pt.h)("signIn", "in_game") ? gY.g.showInGamePrompt("signIn") : ye.appDownload && !se && ((0, Pt.p)("app_prompt_ingame_v1"), "in_game" === cY.e.app_prompt_ingame_v1 && (0, Pt.h)("appDownload", "in_game") && gY.g.showInGamePrompt("appDownload"))
            }(Pe.current, Me, ee >= 2, Ne)
        }), 1e3);
        return () => {
          clearInterval(Ne)
        }
      }), []), (0, qe.useEffect)((() => (0, Mt.d)()), []);
      const [ye, Ye] = (0, qe.useState)(Pt.C);
      return (0, qe.useEffect)((() => (Ye((0, Pt.C)()), (0, Pt.J)((() => {
        Ye((0, Pt.C)())
      })))), []), !ye || ee.isLoggedIn() ? null : (0, Qe.jsx)(lt, {})
    }

    function tt(ee) {
      const Pe = (0, qe.useRef)(null),
        Ne = !(0, Dy.g)();
      (0, qe.useEffect)((() => (0, Dy.k)((() => {
        Pe.current = null
      }))), []), (0, qe.useEffect)((() => {
        var Me;
        Ne && null !== ee && !0 === (null === (Me = Pe.current) || void 0 === Me ? void 0 : Me.own) && ee < Pe.current.value && (0, Pt.F)(Date.now()), Pe.current = null === ee ? null : {
          value: ee,
          own: Ne
        }
      }), [ee, Ne])
    }

    function lt() {
      const {
        t: ee
      } = (0, Ze.D)(), {
        menuStack: Pe,
        isTouchScreen: Ne
      } = (0, Ve.m)(["menuStack", "isTouchScreen"]), Me = Pe.length > 0;
      if (Me && Ne) return null;
      const qe = (0, Qe.jsxs)("div", {
        className: Me ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, Qe.jsxs)(Sq.m, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, Pt.n)() && (0, Pt.K)("prompt.accept", "hud", "signIn"), (0, Nt.i)("hud")
          },
          children: [(0, Qe.jsx)(we.b, {
            name: "shield"
          }), ee("savePrompt:chip")]
        }), (0, Qe.jsx)(Sq.Z, {
          className: "SaveProgressChipClose",
          ariaLabel: ee("savePrompt:close"),
          onClick: () => {
            (0, Pt.K)("prompt.dismiss", "hud", "signIn"), (0, Pt.Q)(!1)
          },
          children: (0, Qe.jsx)(we.b, {
            name: "xmark"
          })
        })]
      });
      return Me ? (0, OY.createPortal)(qe, document.body) : qe
    }
    var st = Ne(2799);
    const Qt = (0, qe.memo)((function(ee) {
        let {
          durationMs: Pe,
          endsAtMs: Ne
        } = ee;
        const [, Me] = (0, qe.useReducer)((ee => ee + 1), 0), ye = null === Ne ? Pe : Math.max(Ne - Date.now(), 0);
        return (0, qe.useEffect)((() => {
          if (null === Ne || ye <= 0) return;
          const ee = setTimeout(Me, ye - 1e3 * (Math.ceil(ye / 1e3) - 1));
          return () => {
            clearTimeout(ee)
          }
        })), (0, Qe.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, Ce.fb)(ye)
        })
      })),
      xt = (0, qe.memo)((function() {
        const ee = (0, ie.m)("localEffects");
        return (0, Qe.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(ee).map((ee => {
            let [Pe, {
              icon: Ne,
              displayName: Me,
              durationMs: qe,
              endsAtMs: ye,
              level: te
            }] = ee;
            return (0, Qe.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, Qe.jsx)(st.c, {
                icon: Ne,
                className: "EffectInfoIcon"
              }), (0, Qe.jsxs)("div", {
                className: Ye()("EffectInfoRightSide", {
                  Untimed: null === qe
                }),
                children: [(0, Qe.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, Qe.jsx)(se.b, {
                    text: null !== Me && void 0 !== Me ? Me : Pe,
                    className: "EffectInfoName SmallTextBold"
                  }), te > 1 && (0, Qe.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, Ce.H)(te)
                  })]
                }), null !== qe && (0, Qe.jsx)(Qt, {
                  durationMs: qe,
                  endsAtMs: ye
                })]
              })]
            }, Pe)
          })), (0, Qe.jsx)(Lq.c, {
            placement: "bottomLeft"
          })]
        })
      }));
    var Rt = Ne(2897),
      Lt = Ne(7038);

    function mt(ee) {
      let {
        className: Pe,
        style: Ne,
        vw: Me,
        maxPx: qe,
        children: ye
      } = ee;
      console.assert("number" === typeof Me && "number" === typeof qe, "vw and maxPx passed to Text must be numbers");
      const Ye = window.innerWidth * (Me / 100) > qe ? `${qe}px` : `${Me}vw`;
      return (0, Qe.jsx)("div", {
        className: Pe,
        style: {
          ...Ne,
          fontSize: Ye
        },
        children: ye
      })
    }
    var ht = Ne(42066);

    function ut(ee) {
      let {
        tasks: Pe,
        lastDisplayedTasks: Ne
      } = ee;
      return (0, Qe.jsx)(Qe.Fragment, {
        children: Object.keys(Pe).map((ee => (0, Qe.jsx)(Ht, {
          task: Pe[ee],
          lastDisplayedAs: Ne[ee]
        }, Pe[ee].text)))
      })
    }

    function Ht(ee) {
      let {
        task: Pe,
        lastDisplayedAs: Ne
      } = ee;
      const [Me, ye] = (0, qe.useState)(null !== Ne && void 0 !== Ne && Ne.progress ? Ne.progress / Pe.goal : 0), [Ye, te] = (0, qe.useState)(!1), [le, se] = (0, qe.useState)(Pe.claimed || !1);
      return (0, qe.useEffect)((() => {
        ye(Pe.progress / Pe.goal)
      }), [Pe.progress, Pe.goal]), le ? null : (0, Qe.jsxs)("div", {
        className: "Task",
        children: [(0, Qe.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, Qe.jsx)(mt, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: Pe.text
          })
        }), Pe.progress < Pe.goal ? (0, Qe.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== Me ? (0, Qe.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * Me + "%"
            }
          }) : null, (0, Qe.jsx)("div", {
            className: "TaskProgressText",
            children: `${Pe.progress}/${Pe.goal}`
          })]
        }) : (0, Qe.jsx)(Sq.m, {
          className: "ClaimRewardButton",
          onClick: () => {
            te(!0)
          },
          children: (0, Qe.jsx)(mt, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), Ye ? (0, Qe.jsx)(Xt, {
          task: Pe,
          close: () => {
            Pe.claimed = !0, se(!0), te(!1)
          }
        }) : null]
      })
    }

    function Xt(ee) {
      let {
        task: Pe,
        close: Ne
      } = ee;
      const [Me, ye] = (0, qe.useState)({}), [Ye, te] = (0, qe.useState)("closed");
      (0, qe.useEffect)((() => {
        let ee;
        return "animStart" === Ye && (ee = setTimeout((() => {
          te("animEnd")
        }), 700)), () => {
          clearTimeout(ee)
        }
      }), [Ye]), (0, ht.d)((() => {
        me.gameBridge.send("completeTask", Pe.text)
      }));
      const le = (0, Fe.j)("currencyAmounts");
      return (0, Qe.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === Ye)
            if (0 === Pe.rewards.length) Ne(), me.gameBridge.send("completeTask", Pe.text);
            else {
              const ee = {
                ...zq.b.get("currencyAmounts")
              };
              for (const Pe in Me) ee[Pe] = {
                ...ee[Pe],
                amount: ee[Pe].amount + Me[Pe]
              };
              zq.b.apply({
                currencyAmounts: ee
              }), te("closed")
            }
          else "closed" === Ye && (ye(Pe.rewards.pop()), te("animStart"))
        },
        children: [(0, Qe.jsx)("img", {
          className: "Chest",
          alt: "closed" !== Ye ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==Ye?"open":"closed"}.png`
        }), (0, Qe.jsx)("div", {
          className: "Rewards",
          children: "closed" !== Ye ? Object.keys(Me).map((ee => {
            const Pe = null === le || void 0 === le ? void 0 : le[ee];
            return !Pe || Pe.hidden ? null : (0, Qe.jsxs)("div", {
              className: "Reward",
              children: [(0, Qe.jsx)(we.b, {
                name: Pe.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: Pe.iconColour
                }
              }), (0, Qe.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === Ye ? 0 : Me[ee]
              })]
            }, ee)
          })) : null
        }), "animStart" === Ye ? (0, Qe.jsx)(dt, {}) : null, (0, Qe.jsx)("div", {
          className: "ChestsLeft",
          children: Pe.rewards.length
        })]
      })
    }

    function dt() {
      const [ee, Pe] = (0, qe.useState)(0);
      (0, qe.useEffect)((() => {
        Pe(1)
      }), []);
      return (0, Qe.jsx)(Qe.Fragment, {
        children: Array.from({
          length: 40
        }).map(((Pe, Ne) => (0, Qe.jsx)(we.b, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * ee * Math.cos(Ne / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * ee * Math.sin(Ne / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === ee ? 1 : 0
          }
        }, Ne)))
      })
    }

    function Vt() {
      setTimeout((() => {
        const ee = new Image,
          Pe = new Image;
        ee.src = "/textures/miscImages/Treasure Chest open.png", Pe.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    Ve.d.get("requiredLibrariesLoaded") ? Vt() : Le.l.subscribe("requiredLibrariesLoaded", Vt);
    var Ft = Ne(5255),
      St = Ne(1982);

    function Zt(ee) {
      var Pe, Ne;
      let {
        byId: Me,
        localId: qe
      } = ee;
      return null === qe ? null : null !== (Pe = null === (Ne = Me[qe]) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : null
    }

    function jt(ee) {
      let {
        lbStats: Pe,
        storedState: Ne = {}
      } = ee;
      const {
        userContext: Me
      } = (0, Xe.d)(), ye = (0, ie.i)("players", Zt), [Ye, te] = (0, qe.useState)(Ne.selectedCat || (null === Pe || void 0 === Pe ? void 0 : Pe[0]) || null), [xe, Re] = (0, qe.useState)(Ne.selectedTimeframe || "Today"), [Le, he] = (0, qe.useState)(null);
      (0, qe.useEffect)((() => {
        null === Ye && null !== Pe && Pe.length > 0 && te(Pe[0])
      }), [Pe, Ye]);
      const [ue, He] = (0, qe.useState)(Ne.seeingTop || !1), [de, Ve] = (0, qe.useState)(!1), Fe = (0, qe.useRef)(null), Se = (0, qe.useCallback)((() => {
        null !== Ye && null !== xe && (Fe.current = {
          category: Ye.value,
          timeframe: xe,
          seeTop: ue
        }, me.gameBridge.send("requestLeaderboard", {
          category: Ye.value,
          timeframe: xe,
          seeTop: ue
        }), je(!0), ke && De(null))
      }), [Ye, xe, Ne, ue]);
      (0, qe.useEffect)((() => {
        Se(), Ne.selectedCat = Ye, Ne.selectedTimeframe = xe, Ne.seeingTop = ue
      }), [Ye, xe, Ne, ue, Se]), (0, qe.useEffect)((() => {
        if ((null === Le || void 0 === Le ? void 0 : Le.length) > 0)
          if (ue) ue && Ve(null === Ke(Le));
          else {
            for (const ee of Le)
              if (1 === ee.place) return void Ve(!1);
            Ve(!0)
          }
      }), [Le, ue]), (0, le.i)("leaderboardResponse", (ee => {
        let {
          category: Pe,
          timeframe: Ne,
          seeTop: Me,
          data: qe
        } = ee;
        const ye = Fe.current;
        Pe === (null === ye || void 0 === ye ? void 0 : ye.category) && Ne === ye.timeframe && Me === ye.seeTop && (he(qe), je(!1))
      }));
      const [Ze, je] = (0, qe.useState)(!0);

      function Ke(ee) {
        const Pe = Zt(me.gameBridge.latest("players"));
        for (let Ne = 0; Ne < ee.length; Ne++)
          if (ee[Ne].name === Pe) return ee[Ne].place;
        return null
      }
      const [ze, We] = (0, qe.useState)(!1), [ke, De] = (0, qe.useState)(null);
      (0, qe.useEffect)((() => {
        if (Le && !ze) {
          const ee = Ke(Le);
          null !== ee && ee < (Ne.lastSeenPlayerPlace || 0) && De(Ne.lastSeenPlayerPlace - ee), We(!0)
        }
      }), [Le, Ne, ze]), (0, qe.useEffect)((() => () => {
        (null === Le || void 0 === Le ? void 0 : Le.length) > 0 && (Ne.lastSeenPlayerPlace = Ke(Le))
      }), [Le, Ne]);
      const Je = (0, qe.useRef)(null),
        [ve, pe] = (0, qe.useState)(void 0);
      return (0, qe.useEffect)((() => {
        var ee, Pe;
        ve !== (null === (ee = Je.current) || void 0 === ee ? void 0 : ee.offsetHeight) && pe(null === (Pe = Je.current) || void 0 === Pe ? void 0 : Pe.offsetHeight)
      })), Me.isLoggedIn() ? (0, Qe.jsxs)(Qe.Fragment, {
        children: [(0, Qe.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, Qe.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Qe.jsx)(Ft.d, {
              options: Pe.map((ee => ({
                label: ee.label,
                value: ee.value
              }))),
              value: Ye,
              onChange: ee => {
                te(ee)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, Qe.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Qe.jsx)(Ft.d, {
              options: Ce.Ac.map((ee => ({
                value: ee,
                label: ee,
                className: "LBDropdownMenuItem"
              }))),
              value: xe,
              onChange: ee => {
                Re(ee.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), de ? (0, Qe.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              He(!ue)
            },
            children: ue ? "See Yourself" : "See Top"
          }) : null]
        }), (0, Qe.jsx)("div", {
          className: "LBTableWrapper",
          children: Ze ? (0, Qe.jsx)("div", {
            className: "LoaderContainer",
            children: (0, Qe.jsx)(St.b, {})
          }) : null === ke ? (0, Qe.jsx)(Qe.Fragment, {
            children: (0, Qe.jsxs)("table", {
              className: "LBTable",
              children: [(0, Qe.jsx)("thead", {
                className: "LBTableTHead",
                ref: Je,
                children: (0, Qe.jsxs)("tr", {
                  children: [(0, Qe.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, Qe.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, Qe.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: Ye.label.toUpperCase()
                  })]
                })
              }), (0, Qe.jsx)("tbody", {
                children: Le.map((ee => (0, Qe.jsxs)("tr", {
                  className: "LBTableTR " + (ee.name === ye ? "LBTableTRYou" : ""),
                  children: [(0, Qe.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${ee.place}`
                  }), (0, Qe.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, Qe.jsx)(se.b, {
                      text: [{
                        entityName: ee.name
                      }]
                    })
                  }), (0, Qe.jsx)("td", {
                    className: "LBTableTD",
                    children: ee.stat
                  })]
                }, ee.place)))
              })]
            })
          }) : (0, Qe.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              De(null)
            },
            children: (0, Qe.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, Qe.jsx)("div", {
                className: "TriangleUp"
              }), (0, Qe.jsx)("div", {
                className: "LBIncreaseText",
                children: `${ke} Place${ke>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, Qe.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, Qe.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, Qe.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var Kt = Ne(4425);
    const zt = (0, qe.memo)((function(ee) {
      let {
        show: Pe,
        onClose: Ne
      } = ee;
      (0, We.d)();
      const Me = (0, Fe.j)("_tasks"),
        ye = (0, Fe.j)("_availableLeaderboards"),
        [Ye, te] = (0, qe.useState)({});
      Me && Object.keys(Me).length > 0 && 0 === Object.keys(Ye).length && te(Me);
      const [le] = (0, qe.useState)({
        tasks: {},
        leaderboard: {}
      }), se = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!Me && Object.keys(Me).length > 0,
          content: (0, Qe.jsx)(ut, {
            tasks: Me,
            lastDisplayedTasks: Ye
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === ye || void 0 === ye ? void 0 : ye.length) > 0,
          content: (0, Qe.jsx)(jt, {
            lbStats: ye,
            storedState: le.leaderboard
          })
        }
      };

      function xe() {
        for (const ee in se)
          if (se[ee].getIsDefined()) return ee;
        return null
      }
      const [Re, Le] = (0, qe.useState)(xe());

      function me() {
        te({
          ...Me
        }), Ne()
      }(0, qe.useEffect)((() => {
        Re || Le(xe())
      }), [xe()]), (0, Lt.d)(!0, Re && Pe), (0, qe.useEffect)((() => {
        Pe && !Re && (console.log("CLOSE"), me())
      }), [Pe, Re]);
      const [he, ue] = (0, qe.useState)(!1);
      return (0, qe.useEffect)((() => {
        Pe && Re && !he && ue(!0)
      }), [Pe, he, Re]), (0, qe.useEffect)((() => {
        !he && Me && "tasks" !== Re && Le("tasks")
      }), [he, Me, Re]), (0, Qe.jsx)(Qe.Fragment, {
        children: Re ? (0, Qe.jsx)(jq.c, {
          className: "RetentionFeaturesWrapper",
          show: Pe,
          children: (0, Qe.jsxs)(Xq.c, {
            close: me,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, Qe.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, Qe.jsx)(kt, {}), (0, Qe.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, Qe.jsx)(Wt, {
                  setCategory: Le,
                  menuCategories: se,
                  selectedCat: Re
                }), (0, Qe.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: se[Re].content
                })]
              })]
            }), (0, Qe.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: yN.featureFlags.useDiscord && (0, Qe.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, Qe.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, Qe.jsx)(Dt, {
                    tasks: Me
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function Wt(ee) {
      let {
        selectedCat: Pe,
        setCategory: Ne,
        menuCategories: Me
      } = ee;
      return (0, Qe.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(Me).map((ee => Me[ee].getIsDefined() ? (0, Qe.jsx)(Vq.e, {
          level: 2,
          className: "MenuHeaderCategory " + (ee === Pe ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            Ne(ee)
          },
          children: Me[ee].Title
        }, ee) : null))
      })
    }

    function kt() {
      const ee = (0, Fe.j)("currencyAmounts");
      return (0, Qe.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== ee && void 0 !== ee ? ee : {}).map((Pe => {
          const Ne = ee[Pe];
          return Ne.hidden ? null : (0, Qe.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, Qe.jsx)(we.b, {
              name: Ne.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: Ne.iconColour
              }
            }), (0, Qe.jsx)("div", {
              className: "UiCurrencyAmount",
              children: Ne.amount
            })]
          }, Pe)
        }))
      })
    }

    function Dt(ee) {
      let {
        tasks: Pe
      } = ee;
      return (0, Qe.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Se.k.setItem("DiscordPressed", !0), me.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, Kt.d)("discord_visit"), "joinDiscord" in Pe && Le.l.Dx("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, Qe.jsx)(we.b, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, Qe.jsx)(Rt.d, {})]
      })
    }
    var Jt = Ne(38777),
      vt = Ne(7145),
      pt = Ne(742),
      At = Ne(1568),
      nt = Ne(5531),
      Ut = Ne(3090),
      wt = Ne(3169),
      Et = Ne(2714),
      Tt = Ne(1600),
      ot = Ne(42072),
      gt = Ne(42076),
      Gt = Ne(42084),
      rt = Ne(42086),
      Bt = Ne(42095),
      Ct = Ne(5410);

    function ft(ee) {
      let {
        playersHere: Pe,
        exclude: Ne,
        dW: Me
      } = ee;
      const {
        t: ye
      } = (0, Ze.D)(), Ye = (0, Ct.l)(Ct.i), [te, le] = (0, qe.useState)([]), se = [], xe = (ee, Pe) => {
        const Me = [...Ne, ...se.map((ee => ee.player.name))];
        se.length < 3 && !(0, gt.o)(Me, ee.name) && se.push({
          player: ee,
          status: Pe
        })
      };
      for (const qe of Pe) xe((0, Bt.i)(qe.name, qe.cosmetics, qe.ranks), ye("worldSocial:inThisWorld"));
      if ("loaded" === Ye.state.status)
        for (const qe of Ye.state.recentPlayers) qe.preview.name && !qe.preview.isError && xe({
          ...qe.preview,
          location: {
            status: "offline"
          }
        }, ye("worldSocial:playedWithYou"));
      const Re = ee => {
        le((Pe => [...Pe, ee])), Me(ee).finally((() => {
          le((Pe => Pe.filter((Pe => Pe !== ee))))
        }))
      };
      return (0, Qe.jsx)(Qe.Fragment, {
        children: se.map(((ee, Pe) => {
          let {
            player: Ne,
            status: Me
          } = ee;
          return (0, Qe.jsx)(Bt.e, {
            zIndex: se.length - Pe,
            player: Ne,
            status: Me,
            onSendFriendRequest: () => {
              Re(Ne.name)
            },
            actions: (0, Qe.jsx)(Ue.i, {
              tooltipInner: (0, Qe.jsx)(Qe.Fragment, {
                children: ye("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, Qe.jsx)(Sq.e, {
                className: "FriendRequestButton",
                disabled: te.includes(Ne.name),
                ariaLabel: `${ye("recentPlayers:addFriend")} ${Ne.name}`,
                onClick: () => {
                  Re(Ne.name)
                },
                children: (0, Qe.jsx)(we.b, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${Ne.name}`)
        }))
      })
    }
    var It = Ne(42106),
      it = Ne(3099),
      Ot = Ne(437),
      ct = Ne(7123);
    const bt = ["auto", "auto_existing"];

    function el(ee) {
      return bt.includes(ee)
    }

    function Pl(ee, Pe) {
      const Ne = (0, Ot.fb)(ee);
      return null !== Pe && (0, Ot.fb)(Pe) === Ne || (0, ct.e)().some((ee => (0, Ot.fb)(ee.name) === Ne))
    }
    const Nl = new Set;

    function Ml(ee) {
      return `worldSocialSeen:${ee}`
    }

    function ql(ee) {
      return !ee || Nl.has(ee) || !0 === Se.k.getItem(Ml(ee))
    }

    function yl(ee) {
      ee && !Nl.has(ee) && (Nl.add(ee), Se.k.setItem(Ml(ee), !0))
    }
    var Yl = Ne(4277),
      tl = Ne(4280);

    function ll(ee) {
      let {
        show: Pe,
        onClose: Ne,
        opener: Me
      } = ee;
      const {
        lobbyName: ye,
        shownLobbyName: Ye
      } = (0, ie.m)("connectedGame");
      return (0, qe.useEffect)((() => {
        Pe && (0, DM.reportAnalyticsClick)({
          id: "world_social.open",
          value: Me
        })
      }), [Pe]), (0, Qe.jsx)(Xq.c, {
        show: Pe && null !== ye,
        close: Ne,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== Me,
        children: Pe && null !== ye && (0, Qe.jsx)(sl, {
          lobbyName: ye,
          worldCode: null !== Ye && void 0 !== Ye ? Ye : ye,
          onClose: Ne
        }, ye)
      })
    }

    function sl(ee) {
      var Pe;
      let {
        lobbyName: Ne,
        worldCode: Me,
        onClose: ye
      } = ee;
      const {
        t: Ye
      } = (0, Ze.D)(), te = (0, qe.useRef)(null), {
        settings: le,
        loading: se,
        answered: xe,
        change: Re,
        retry: Le
      } = (0, ot.k)(Ne), me = (0, oY.q)(), he = (0, ie.m)("players"), ue = (0, ie.m)("hiddenPlayerNames"), [He, de] = (0, qe.useState)([]), [Ve, Fe] = (0, qe.useState)([]), [Se, je] = (0, qe.useState)(!1), Ke = (0, Yl.b)(), ze = (0, qe.useMemo)((() => {
        var ee, Pe;
        const Ne = null === he.localId ? null : null !== (ee = null === (Pe = he.byId[he.localId]) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== ee ? ee : null;
        return he.ids.flatMap((ee => {
          const Pe = he.byId[ee];
          return null !== Pe && void 0 !== Pe && Pe.name && Pe.name !== Ne ? [{
            name: Pe.name,
            cosmetics: Pe.cosmetics,
            ranks: Pe.ranks
          }] : []
        }))
      }), [he]), We = (0, qe.useMemo)((() => (0, gt.l)(me.friends, Ne, ze.map((ee => ee.name)))), [me.friends, Ne, ze]), ke = yN.featureFlags.canSeeRealPlayerNames ? ze.filter((ee => null === (0, Tt.e)(ee.name, ue))) : [], De = null !== le && void 0 !== le && le.canManage ? le : null, Je = null !== De, ve = null !== (Pe = null === le || void 0 === le ? void 0 : le.visibility) && void 0 !== Pe ? Pe : null, pe = "whitelist" === (null === De || void 0 === De ? void 0 : De.visibility), Ae = "private" === ve || "whitelist" === ve && !Je, {
        userContext: ne
      } = (0, Xe.d)();
      (0, qe.useEffect)((() => {
        Je && Pl(Ne, ne.getPersonalWorldLobbyName()) && yl(ne.whamm)
      }), [Je, Ne, ne]);
      const Ee = Ae ? Ye("whitelist" === ve ? "socialBar:inviteWorldManagersOnly" : Je ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        Te = null === Ee;
      (0, qe.useEffect)((() => Ae ? void 0 : gY.g.quietFriendAdded()), [Ae]), (0, qe.useEffect)((() => gY.g.quietFriendRequests()), []);
      const oe = (0, qe.useRef)(!1);
      (0, qe.useEffect)((() => {
        const ee = te.current,
          Pe = !oe.current;
        oe.current = !0;
        const Ne = null === document.activeElement || document.activeElement === document.body;
        null !== ee && void 0 !== ee && ee.contains(document.activeElement) || !Pe && !Ne || (0, KN.g)() || null === ee || void 0 === ee || ee.focus({
          preventScroll: !0
        })
      }), [Te]), (0, qe.useEffect)((() => {
        const ee = ee => {
          "Escape" !== ee.key || null !== document.activeElement && document.activeElement !== document.body || ye()
        };
        return document.addEventListener("keydown", ee), () => {
          document.removeEventListener("keydown", ee)
        }
      }), [ye]);
      const ge = null === le && !xe,
        Ge = (se || me.loading) && 0 === me.friends.length,
        re = me.friends.flatMap((ee => ee.name ? [ee.name] : [])),
        Be = He.filter((ee => !(0, gt.o)(re, ee))),
        Ce = We.length + 3,
        fe = Be.length + Ce,
        Ie = Se ? me.requests : me.requests.slice(0, 1),
        Oe = async function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const Ne of (0, gt.r)(ee, vt.x)) {
            if (!await Re({
                whitelistAdd: Ne
              }, (ee => (0, gt.u)(ee, Ne, !0)), {
                quiet: Pe
              })) return !1
          }
          return !0
        }, ce = ee => {
          if (pe && De) return {
            on: (0, gt.o)(De.whitelist, ee),
            onChange: Pe => {
              (0, DM.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: Pe ? "on" : "off"
              }), Re(Pe ? {
                whitelistAdd: [ee]
              } : {
                whitelistRemove: ee
              }, (Ne => (0, gt.u)(Ne, [ee], Pe)))
            }
          }
        }, ae = async (ee, Pe) => {
          (0, DM.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: Pe
          });
          const Ne = await (0, wt.j)(ee, "world_social");
          return (0, wt.e)(Ne, ee, {
            announceSent: !1
          }), "failed" !== Ne.kind && ("sent" === Ne.kind && de((Pe => (0, gt.o)(Pe, ee) ? Pe : [...Pe, ee])), pe && await Oe([ee]), !0)
        };
      return (0, Qe.jsxs)(Vq.e, {
        level: 3,
        surface: "panel",
        ref: te,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: ee => {
          ee.target === ee.currentTarget && " " === ee.key && ee.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, Qe.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, Qe.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: Ye("worldSocial:title")
          }), (0, Qe.jsx)(Sq.l, {
            className: "WorldSocialClose",
            onClick: ye
          })]
        }), ge && (0, Qe.jsx)("div", {
          className: "WorldSocialLoading",
          children: (0, Qe.jsx)(St.b, {})
        }), !ge && (0, Qe.jsxs)(Qe.Fragment, {
          children: [(0, Qe.jsx)(Gt.d, {
            worldCode: Me,
            message: Ee,
            discordInvite: (0, Jq.isDiscordClient)()
          }), null === le && !se && (0, Qe.jsx)("button", {
            type: "button",
            className: "WorldSocialLoadFailed",
            onClick: Le,
            children: Ye("worldSocial:loadFailed")
          }), Je && null !== ve && (0, Qe.jsx)(rt.d, {
            visibility: ve,
            onPick: ee => {
              (async ee => {
                if (ee === ve) return;
                (0, DM.reportAnalyticsClick)({
                  id: "world_social.set_mode",
                  value: ee
                });
                const Pe = [...it.f.getRecentlyInvited(Ne), ...Ve],
                  Me = "whitelist" === ee && le ? (0, gt.i)(We, Pe, le.whitelist) : [];
                await Re({
                  setVisibility: ee
                }, (Pe => ({
                  ...Pe,
                  visibility: ee
                }))) && await Oe(Me)
              })(ee)
            }
          }), me.requests.length > 0 && (0, Qe.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, Qe.jsx)(nt.f, {
              label: (0, Qe.jsxs)(Qe.Fragment, {
                children: [(0, Qe.jsx)(we.b, {
                  name: Et.f
                }), " ", Ye("socialBar:requests")]
              }),
              meta: (0, Qe.jsxs)(Qe.Fragment, {
                children: [me.requests.length, me.requests.length === At.s && (0, Qe.jsx)("span", {
                  className: "SocialSectionTitleLimit",
                  children: Ye("socialBar:limitReached")
                }), !Se && me.requests.length > 1 && (0, Qe.jsx)("button", {
                  type: "button",
                  className: "WorldSocialMoreRequests",
                  onClick: () => {
                    je(!0)
                  },
                  children: Ye("worldSocial:moreRequests", {
                    count: me.requests.length - 1
                  })
                })]
              })
            }), (0, Qe.jsx)("div", {
              className: "PlayerRows",
              children: Ie.map(((ee, Pe) => (0, Qe.jsx)(Bt.e, {
                zIndex: Ie.length - Pe,
                player: ee,
                actions: (0, Qe.jsxs)(Qe.Fragment, {
                  children: [(0, Qe.jsx)(Ue.i, {
                    tooltipInner: (0, Qe.jsx)(Qe.Fragment, {
                      children: Ye("general:accept")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, Qe.jsx)(Sq.e, {
                      className: "FriendRequestButton",
                      ariaLabel: `${Ye("general:accept")} ${ee.name}`,
                      analyticsClick: {
                        id: "social.accept_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, wt.h)(ee.name, !0, {
                          source: "world_social"
                        })
                      },
                      children: (0, Qe.jsx)(we.b, {
                        name: "check"
                      })
                    })
                  }), (0, Qe.jsx)(Ue.i, {
                    tooltipInner: (0, Qe.jsx)(Qe.Fragment, {
                      children: Ye("general:decline")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, Qe.jsx)(Sq.i, {
                      className: "FriendRequestButton",
                      ariaLabel: `${Ye("general:decline")} ${ee.name}`,
                      analyticsClick: {
                        id: "social.decline_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, wt.h)(ee.name, !1, {
                          source: "world_social"
                        })
                      },
                      children: (0, Qe.jsx)(we.b, {
                        name: "xmark"
                      })
                    })
                  })]
                })
              }, `incoming:${ee.name}`)))
            })]
          }), (0, Qe.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, Qe.jsx)(nt.f, {
              label: (0, Qe.jsxs)(Qe.Fragment, {
                children: [(0, Qe.jsx)(we.b, {
                  name: Et.c
                }), " ", Ye("socialBar:friends")]
              }),
              meta: me.loaded && !Ae ? me.friends.length : void 0
            }), (0, Qe.jsx)(It.c, {
              label: Ye("socialBar:sendRequest"),
              icon: "user-plus",
              placeholder: Ye("worldSocial:addFriendPlaceholder"),
              onSubmit: async ee => await ae(ee, "field") ? {
                ok: !0
              } : {
                ok: !1,
                error: null
              }
            }), Ge && (0, Qe.jsx)("div", {
              className: "WorldSocialLoading",
              children: (0, Qe.jsx)(St.b, {})
            }), !Ge && (0, Qe.jsxs)(Qe.Fragment, {
              children: [(0, Qe.jsxs)("div", {
                className: "PlayerRows",
                children: [Be.map(((ee, Pe) => (0, Qe.jsx)(Bt.e, {
                  zIndex: fe - Pe,
                  player: (0, Bt.i)(ee, null),
                  status: Ye("worldSocial:requestSent"),
                  tR: ce(ee)
                }, `request:${ee}`))), !Ae && We.map(((ee, Pe) => (0, Qe.jsx)(Bt.c, {
                  zIndex: Ce - Pe,
                  row: ee,
                  tR: ce(ee.friend.name),
                  canInvite: (0, gt.e)(le) && "here" !== ee.place,
                  invited: Ve.includes(ee.friend.name),
                  onInvite: () => {
                    (async ee => {
                      (0, DM.reportAnalyticsClick)({
                        id: "world_social.invite",
                        value: "friend"
                      });
                      const Pe = () => {
                        Fe((Pe => Pe.filter((Pe => Pe !== ee))))
                      };
                      Fe((Pe => [...Pe, ee]));
                      const Me = (0, gt.s)(le, ee);
                      if ("none" !== Me) {
                        const Ne = Oe([ee], "quiet" === Me);
                        if ("required" === Me && !await Ne) return void Pe()
                      }
                      await (0, Ut.q)(ee, "game", {
                        announceSent: !1,
                        source: "world_social"
                      }) ? (it.f.record(Ne, ee), setTimeout(Pe, pt.x)) : Pe()
                    })(ee.friend.name)
                  }
                }, ee.friend.name))), me.loaded && 0 === me.friends.length && (0, Qe.jsx)(ft, {
                  playersHere: ke,
                  exclude: He,
                  dW: ee => ae(ee, "suggestion")
                })]
              }), pe && me.loaded && 0 === me.friends.length && 0 === Be.length && (0, Qe.jsx)("div", {
                className: "WorldSocialEmpty",
                children: Ye("worldSocial:whitelistNoFriends")
              })]
            })]
          })]
        }), Ke && (0, Qe.jsxs)(Sq.Z, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, tl.i)({
              page: "players",
              source: "invite_popup"
            }), ye()
          },
          children: [(0, Qe.jsx)(we.b, {
            name: "users-gear"
          }), " ", Ye("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var Ql = Ne(4308);

    function xl(ee) {
      let {
        show: Pe,
        onClose: Ne,
        option: Me
      } = ee;
      const ye = (0, ie.i)("connectedGame", (ee => (0, Ql.c)(ee) ? ee.lobbyName : null));
      return function(ee) {
        const {
          gameEntrySource: Pe,
          loadingOverlayVisible: Ne
        } = (0, Ve.m)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: Me
        } = (0, Xe.d)(), ye = (0, ie.m)("localPlayerAlive"), Ye = (0, ie.i)("players", (ee => null !== ee.localId && void 0 !== ee.byId[ee.localId])), te = (0, ue.m)(), le = (0, qe.useRef)(null), se = (0, qe.useRef)(null), Qe = "worldCreation" === Pe, xe = Me.whamm, Re = Me.getPersonalWorldLobbyName();
        (0, qe.useEffect)((() => {
          var Pe;
          null !== ee && (null === (Pe = se.current) || void 0 === Pe ? void 0 : Pe.lobbyName) !== ee && null !== hl(ee, Qe, xe, Re) && (se.current = (0, ot.h)(ee))
        }), [Qe, ee, xe, Re]), (0, qe.useEffect)((() => {
          if (null !== ee && (!Ne && ye && Ye)) return te.whenShown((() => {
            var Pe;
            const Ne = le.current === ee ? null : hl(ee, Qe, xe, Re);
            if (null === Ne) return;
            const Me = (null === (Pe = se.current) || void 0 === Pe ? void 0 : Pe.lobbyName) === ee ? se.current : (0, ot.h)(ee);
            se.current = null, le.current = ee,
              function(ee, Pe, Ne, Me) {
                const {
                  lobbyName: qe
                } = ee, ye = () => {
                  ! function(ee, Pe) {
                    if (!Vl()) return void Pe(!0);
                    const Ne = performance.now() + Xl;
                    let Me = 0;
                    const qe = () => {
                      Me = Vl() ? 0 : Me + 1, Me >= 2 ? Pe(!0) : !dl(ee) || performance.now() > Ne ? Pe(!1) : setTimeout(qe, Hl)
                    };
                    setTimeout(qe, Hl)
                  }(qe, (ye => {
                    var Ye;
                    Me();
                    const te = "auto_existing" === Pe && ql(Ne);
                    ye && dl(qe) && !Ll(qe) && !te && (ul(ee) ? ml(qe) : (ml(qe), yl(Ne), (0, ot.e)(ee), xP.h.toggleDialog("inviteLink", Pe), "inviteLink" !== (null === (Ye = xP.h.topDialog()) || void 0 === Ye ? void 0 : Ye.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === Pe && !ul(ee)) return void ye();
                ee.response.then((ee => {
                  if (!("error" in ee)) return ee.settings.canManage ? void ye() : (ml(qe), void Me());
                  Me()
                }))
              }(Me, Ne, xe, (() => {
                le.current === ee && (le.current = null)
              }))
          }))
        }), [te, Qe, Ne, ee, ye, Ye, xe, Re])
      }(ye), (0, qe.useEffect)((() => {
        Pe && null !== ye && ml(ye)
      }), [Pe, ye]), null !== ye ? (0, Qe.jsx)(ll, {
        show: Pe,
        onClose: Ne,
        opener: el(Me) ? Me : "icon"
      }) : (0, Qe.jsx)(Jt.e, {
        show: Pe,
        onClose: Ne
      })
    }
    const Rl = new Set;

    function Ll(ee) {
      return Rl.has(ee) || !!Se.n.getItem(`worldSocialShown:${ee}`)
    }

    function ml(ee) {
      Rl.add(ee), Se.n.setItem(`worldSocialShown:${ee}`, !0)
    }

    function hl(ee, Pe, Ne, Me) {
      return Ll(ee) ? null : function(ee) {
        let {
          justMade: Pe,
          playerId: Ne,
          lobbyName: Me,
          personalWorld: qe
        } = ee;
        return Pe ? "auto" : !ql(Ne) && Pl(Me, qe) ? "auto_existing" : null
      }({
        justMade: Pe,
        playerId: Ne,
        lobbyName: ee,
        personalWorld: Me
      })
    }

    function ul(ee) {
      let {
        answer: Pe
      } = ee;
      return null !== Pe && "settings" in Pe && !Pe.settings.canManage
    }
    const Hl = 500,
      Xl = 3e4;

    function dl(ee) {
      return "inGame" === Ve.d.get("gameState") && me.gameBridge.latest("connectedGame").lobbyName === ee
    }

    function Vl() {
      return (0, KN.g)() || Ve.d.get("loadingOverlayVisible") || (0, tN.r)()
    }
    var Fl = Ne(41276),
      Sl = Ne(6199),
      Zl = Ne(2617),
      jl = Ne(6197);

    function Kl(ee, Pe, Ne) {
      return jl.d.overridesTexture(ee) ? jl.d.getTexture(ee, Pe).url : Ne
    }
    var zl = Ne(13953);
    const Wl = (ee, Pe) => {
        (0, qe.useEffect)((() => {
          setTimeout((() => {
            ee && ee.current && ee.current.focus()
          }), 1)
        }), [Pe])
      },
      kl = (0, qe.memo)((function(ee) {
        let {
          isInputActive: Pe,
          onClose: Ne,
          onChange: Me,
          textAreaRef: qe,
          fontSize: ye,
          lineHeight: Ye,
          currText: te
        } = ee;
        return (0, Qe.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, Qe.jsx)("img", {
            src: Kl("board_full", Sl.f.BLOCK, zl),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, Qe.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: te,
            ref: qe,
            style: {
              fontSize: `${ye}rem`,
              lineHeight: `${Ye}rem`
            },
            onKeyDown: ee => {
              "Escape" !== ee.key && (ee.stopPropagation(), "Tab" === ee.key && function(ee) {
                ee.preventDefault();
                const Pe = ee.target,
                  {
                    value: Ne
                  } = Pe;
                let Me = Pe.selectionStart,
                  qe = Pe.selectionEnd,
                  ye = Ne.slice(Me, qe);
                if (!ye.includes("\n") && !ee.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; Me > 0 && "\n" !== Ne[Me - 1];) Me--;
                const Ye = "\n" === Ne[qe - 1];
                Ye && qe--;
                ye = Ne.slice(Me, qe);
                const te = ye.split("\n").map((Pe => ee.shiftKey ? Pe.replace(/^\t/, "") : "\t" + Pe)).join("\n");
                if (ee.shiftKey && Ne.slice(Me, qe) === te) return;
                let {
                  selectionStart: le
                } = Pe;
                Pe.setSelectionRange(Me, qe), le > Me && (!ee.shiftKey || "\t" === ye[0]) && (le += ee.shiftKey ? -1 : 1);
                qe = Me + te.length + (Ye ? 1 : 0), document.execCommand("insertText", !1, te), Pe.setSelectionRange(le, qe)
              }(ee), (0, Zl.B)(ee.code) && Ne())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: Me
          })]
        })
      }));

    function Dl(ee) {
      return 1.3 * ee
    }
    const Jl = (0, qe.memo)((function(ee) {
        let {
          show: Pe,
          onOpen: Ne,
          onClose: Me
        } = ee;
        const [ye, Ye] = (0, qe.useState)(null), [te, le] = (0, qe.useState)(""), [se, xe] = (0, qe.useState)(0), [Re, Le] = (0, qe.useState)(null), [he, ue] = (0, qe.useState)({
          text: "",
          textSize: 0
        }), He = (ee, Pe) => Re ? (0, Fl.p)(ee, Pe, Re.width, Re.height) : (0, Fl.i)(ee, Pe), Xe = ee => {
          le(He(te, ee)), xe(ee), Se.k.setItem("lastBoardTextSize", ee)
        }, de = () => {
          Me(), Re && te === he.text && se === he.textSize || me.gameBridge.send("writeOnBoard", {
            pos: ye,
            text: te,
            Ot: (0, Fl.w)(he.text),
            textSize: se
          })
        };
        (0, ie.d)("boardEditRequested", (ee => {
          var qe, ye;
          if (!yN.featureFlags.canSeePlayerWrittenText) return;
          if (null === ee) return Ye(null), void(Pe && Me());
          const {
            pos: te,
            noticeboardSpan: se,
            text: Qe
          } = ee;
          Ye(te), Le(se), le(Qe);
          const Re = null !== (qe = null !== (ye = ee.textSize) && void 0 !== ye ? ye : Se.k.getItem("lastBoardTextSize")) && void 0 !== qe ? qe : 0;
          xe(Re), ue({
            text: Qe,
            textSize: Re
          }), Se.k.setItem("lastBoardTextSize", Re), Ne()
        }));
        const Ve = (0, qe.useRef)(null);
        Wl(Ve, Pe), (0, lN.p)(Ve, {
          kind: "sign",
          submit: de
        });
        const Fe = function(ee, Pe) {
            const Ne = Fl.c[ee];
            if (!Pe) return Ne.uiFontSize;
            const {
              numLines: Me,
              charsPerLine: qe
            } = (0, Fl.A)(Pe.width, Pe.height, ee);
            return Ne.uiFontSize * Math.min(Ne.charsPerLine / qe, Ne.numLines / Me)
          }(se, Re),
          Ze = Dl(Fe);
        return (0, Qe.jsxs)(Xq.c, {
          className: "WriteOnBoardBg",
          close: de,
          escDoesExit: !0,
          show: Pe,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Qe.jsx)(kl, {
            isInputActive: () => Pe,
            onClose: de,
            onChange: ee => {
              le(He(ee.target.value, se))
            },
            textAreaRef: Ve,
            fontSize: Fe,
            lineHeight: Ze,
            currText: te
          }), (0, Qe.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, Qe.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, Qe.jsx)(Sq.e, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Xe(0)
              },
              disabled: 0 === se,
              children: "Small"
            }), (0, Qe.jsx)(Sq.e, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Xe(1)
              },
              disabled: 1 === se,
              children: "Medium"
            }), (0, Qe.jsx)(Sq.e, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                Xe(2)
              },
              disabled: 2 === se,
              children: "Large"
            })]
          })]
        })
      })),
      vl = (0, qe.memo)((function(ee) {
        let {
          show: Pe,
          onOpen: Ne,
          onClose: Me
        } = ee;
        const [ye, Ye] = (0, qe.useState)(""), te = () => {
          Me(), me.gameBridge.send("writeNameTag", ye)
        };
        (0, le.i)("EditNameTag", (ee => {
          yN.featureFlags.canSeePlayerWrittenText && null !== ee && (Ye(ee), Ne())
        }));
        const se = (0, qe.useRef)(null);
        Wl(se, Pe), (0, lN.p)(se, {
          kind: "nameTag",
          submit: te
        });
        const xe = Fl.H.nameTag.uiFontSize,
          Re = Dl(xe);
        return (0, Qe.jsxs)(Xq.c, {
          className: "WriteOnBoardBg",
          close: te,
          escDoesExit: !0,
          show: Pe,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Qe.jsx)("div", {
            className: "NameTagTrim",
            children: (0, Qe.jsx)(kl, {
              isInputActive: () => Pe,
              onClose: te,
              onChange: ee => {
                const Pe = ee.target.value.replaceAll("\n", "");
                Ye((0, Fl.s)(Pe, "nameTag"))
              },
              textAreaRef: se,
              fontSize: xe,
              lineHeight: Re,
              currText: ye
            })
          }), (0, Qe.jsx)(Sq.e, {
            onClick: te,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var pl = Ne(792),
      Al = Ne(22048);

    function nl(ee, Pe, Ne, Me, qe) {
      const ye = (0, pl.L)(ee);
      return ye[Pe] = Ne, {
        pages: ye,
        title: Me,
        published: qe
      }
    }
    class Ul {
      constructor(ee) {
        this.read = ee, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(ee) {
        this.clearTimer(), this.sentKey = JSON.stringify(ee), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(ee) {
        const Pe = this.sentAt + 600 - Date.now();
        Pe <= 0 ? this.sendIfChanged(ee) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), Pe))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(ee) {
        this.clearTimer();
        const Pe = JSON.stringify(ee);
        this.opening || Pe === this.sentKey || (this.sentKey = Pe, this.sentSinceOpen = !0, this.sentAt = Date.now(), me.gameBridge.send("writeBook", ee))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const wl = (0, qe.memo)((function(ee) {
      let {
        show: Pe,
        onOpen: Ne,
        onClose: Me
      } = ee;
      const [ye, Ye] = (0, qe.useState)(""), [te, se] = (0, qe.useState)(0), [xe, Re] = (0, qe.useState)(!1), [Le, me] = (0, qe.useState)((0, pl.L)([])), [he, ue] = (0, qe.useState)("Title"), [He, Xe] = (0, qe.useState)(!0), de = () => nl(Le, te, ye, he, !He), Ve = (0, qe.useRef)(de), [Fe] = (0, qe.useState)((() => new Ul((() => Ve.current()))));
      (0, qe.useLayoutEffect)((() => {
        Ve.current = de, Fe.rendered()
      })), (0, qe.useEffect)((() => {
        if (!Pe) return;
        const ee = () => {
            "hidden" === document.visibilityState && Fe.saveNow()
          },
          Ne = () => {
            Fe.saveNow()
          };
        return document.addEventListener("visibilitychange", ee), window.addEventListener("pagehide", Ne), () => {
          document.removeEventListener("visibilitychange", ee), window.removeEventListener("pagehide", Ne), Fe.saveNow()
        }
      }), [Pe, Fe]);
      (0, le.i)("gameConnectionResumed", (() => {
        Fe.resumed()
      })), (0, le.i)("EditBook", (ee => {
        let {
          pages: Pe,
          title: Me,
          isPublished: qe
        } = ee;
        var ye, te;
        yN.featureFlags.canSeePlayerWrittenText && (null !== Pe ? (Fe.opened(nl(Pe, 0, null !== (ye = Pe[0]) && void 0 !== ye ? ye : "", Me, qe)), me(Pe), Ye(null !== (te = Pe[0]) && void 0 !== te ? te : ""), ue(Me), se(0), Re(!1), Xe(!qe), Ne()) : me((0, pl.L)([])))
      }));
      const Se = (0, qe.useRef)(null),
        Ze = (0, qe.useRef)(null);
      Wl(Se, Pe), (0, lN.p)(Se, {
        kind: "book"
      }), (0, lN.p)(Ze, {
        kind: "Vx"
      });
      const je = Fl.H.book.uiFontSize,
        Ke = Dl(je),
        ze = ee => {
          xe && (Le[te] = ye, Re(!1)), Ye(Le[ee]), se(ee)
        };
      return (0, Qe.jsxs)(Xq.c, {
        className: "WriteOnBoardBg",
        close: () => {
          Fe.saveNow(), Me()
        },
        escDoesExit: !0,
        show: Pe,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, Qe.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, Qe.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: he,
            ref: Ze,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${Ke}rem`
            },
            onKeyDown: ee => {
              He && ee.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: ee => {
              let Pe = ee.target.value;
              Pe = (0, Fl.s)(Pe, "Vx"), ue(Pe)
            },
            readOnly: !He
          }), (0, Qe.jsx)("img", {
            src: Kl("book_page", Sl.f.ITEM, Al),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, Qe.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, Qe.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: ye,
              ref: Se,
              style: {
                fontSize: `${je}rem`,
                lineHeight: `${Ke}rem`
              },
              onKeyDown: ee => {
                He && ee.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: ee => {
                const Pe = ee.target.value;
                Ye((0, Fl.s)(Pe, "book")), Re(!0)
              },
              readOnly: !He
            })
          })]
        }), (0, Qe.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, Qe.jsx)(Sq.e, {
            disabled: 0 === te,
            onClick: () => {
              ze(te - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, Qe.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Qe.jsx)(Sq.e, {
            disabled: 9 === te,
            onClick: () => {
              ze(te + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, Qe.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Qe.jsx)(Sq.e, {
            onClick: () => {
              Xe(!He), Fe.save({
                ...de(),
                published: He
              })
            },
            className: "BookNavButton",
            children: He ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var El = Ne(4295),
      Tl = Ne(12648);

    function ol(ee) {
      let {
        show: Pe,
        buttons: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ze.D)(), ye = (0, qe.useRef)(null);
      return (0, qe.useEffect)((() => {
        var ee, Ne;
        const Me = Pe ? (0, El.x)() : null;
        if (!Me || !(0, ae.j)()) return;
        const qe = (0, El.l)().findIndex((ee => ee.id === Me));
        (0, Tl.p)(null !== (ee = null === (Ne = ye.current) || void 0 === Ne ? void 0 : Ne.children[qe]) && void 0 !== ee ? ee : null)
      }), [Pe]), 0 === Ne.length ? null : (0, Qe.jsx)("div", {
        ref: ye,
        className: "ClientGameInventoryButtons",
        onPointerDown: ee => {
          ee.stopPropagation()
        },
        onPointerUp: ee => {
          ee.stopPropagation()
        },
        children: Ne.map((ee => {
          const Pe = Me(ee.labelKey);
          return (0, Qe.jsxs)(Sq.m, {
            className: ee.className,
            disabled: ee.disabled,
            onClick: () => {
              (0, El.r)(ee)
            },
            ariaLabel: ee.iconOnly ? Pe : void 0,
            title: ee.iconOnly ? Pe : void 0,
            children: [ee.icon && (0, Qe.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === ee.icon.kind && (0, Qe.jsx)(Ae.c, {
                itemName: ee.icon.name,
                amount: 0
              }), "image" === ee.icon.kind && (0, Qe.jsx)("img", {
                src: ee.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === ee.icon.kind && (0, Qe.jsx)(we.b, {
                name: ee.icon.name
              })]
            }), !ee.iconOnly && Pe]
          }, ee.id)
        }))
      })
    }
    var gl = Ne(39093),
      Gl = Ne(38478),
      rl = Ne(1826);
    let Bl = null;
    window.setShowInventoryAdsOverride = ee => {
      Bl = ee
    };
    const Cl = 24e4;

    function fl(ee) {
      var Pe;
      let {
        draggedInfo: {
          name: Ne,
          attributes: Me,
          amount: qe
        },
        toAddRef: ye
      } = ee;
      return (0, Qe.jsx)("div", {
        className: "DraggedInvenItem",
        ref: ye,
        children: (0, Qe.jsx)(Ae.c, {
          itemName: Ne,
          amount: qe,
          enchantmentTier: null === Me || void 0 === Me || null === (Pe = Me.customAttributes) || void 0 === Pe ? void 0 : Pe.enchantmentTier,
          bar: (0, Ie.g)(Me)
        })
      })
    }

    function Il(ee) {
      let {
        className: Pe = "",
        displayInfo: Ne,
        domRef: Me
      } = ee;
      return (0, Qe.jsxs)(Vq.e, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${Pe}`,
        ref: Me,
        children: [(0, Qe.jsx)(se.b, {
          text: (0, Ce.sb)(Ne.name, {
            fontStyle: Ne.fontStyle
          })
        }), (0, Qe.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, Qe.jsx)(se.b, {
            text: Ne.desc
          })
        })]
      })
    }

    function il(ee) {
      let {
        info: Pe,
        draggedInfo: Ne
      } = ee;
      const Me = (0, qe.useRef)(null);
      return (0, qe.useLayoutEffect)((() => {
        const ee = Me.current,
          {
            left: Ne,
            top: qe
          } = function(ee, Pe, Ne, Me) {
            const qe = Me.left * Ne.width / 100 + 4,
              ye = Ne.width - Me.right * Ne.width / 100 - 4 - Pe.width,
              Ye = Me.top * Ne.height / 100 + 4,
              te = Ne.height - 4 - Pe.height;
            return {
              left: Math.max(qe, Math.min(ee.x - Pe.width / 2, ye)),
              top: Math.max(Ye, Math.min(ee.y - 48 - Pe.height, te))
            }
          }({
            x: Pe.initTouchX,
            y: Pe.initTouchY
          }, {
            width: ee.offsetWidth,
            height: ee.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, Ve.d.get("notchSize"));
        ee.style.left = `${Ne}px`, ee.style.top = `${qe}px`
      }), [Pe]), (0, Qe.jsxs)(Vq.e, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: Me,
        children: [(0, Qe.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: Ne.amount / Pe.maxAmount * 100 + "%"
          }
        }), (0, Qe.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [Ne.amount, "/", Pe.maxAmount]
        })]
      })
    }
    var Ol = Ne(923);
    const cl = (0, qe.memo)((function(ee) {
      let {
        show: Pe,
        onOpen: Ne,
        onClose: Me
      } = ee;
      const ye = (0, qe.useRef)({
          pos: null
        }),
        [Ye, te] = (0, qe.useState)([0, 0, 0, 0]),
        {
          userContext: le
        } = (0, Xe.d)();
      (0, ie.d)("ironChestOpenRequested", (ee => {
        let {
          pos: Pe,
          ownerDbId: Me,
          cachedPasskey: qe
        } = ee;
        if (ye.current.pos = Pe, Me !== le.whamm) return null !== qe ? (te(qe), void se(qe)) : void Ne();
        se(Ye)
      })), (0, ie.d)("localEffectUpdated", (ee => {
        "Thief" === ee && Me()
      }));
      const se = ee => {
        const {
          pos: Pe
        } = ye.current;
        me.gameBridge.send("openIronChest", {
          pos: Pe,
          XY: ee
        })
      };
      return (0, Qe.jsx)(Xq.c, {
        className: "IronChestPasskeyInputScreenOuter",
        close: Me,
        escDoesExit: !0,
        show: Pe,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, Qe.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, Qe.jsx)(al, {
            XY: Ye,
            onPasskeyUpdated: te,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              se(Ye)
            }
          })
        })
      })
    }));

    function al(ee) {
      let {
        className: Pe = "",
        XY: Ne,
        onPasskeyUpdated: Me,
        confirmText: qe,
        onConfirm: ye
      } = ee;
      const {
        t: Ye
      } = (0, Ze.D)();
      return (0, Qe.jsxs)("div", {
        className: `${Pe} IronChestPasskeyInput`,
        children: [(0, Qe.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: Ye("ironChest:passkeyInputTitle")
        }), (0, Qe.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(Ol.d.ironChestPasskeyLength).fill(0).map(((ee, Pe) => (0, Qe.jsx)(bl, {
            digit: Ne[Pe],
            onPasskeyDigitUpdated: ee => {
              const qe = [...Ne];
              qe[Pe] = ee, Me(qe)
            }
          }, Pe)))
        }), (0, Qe.jsx)(Sq.m, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: ye,
          children: Ye(qe)
        })]
      })
    }

    function bl(ee) {
      let {
        digit: Pe,
        onPasskeyDigitUpdated: Ne
      } = ee;
      return (0, Qe.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, Qe.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, Qe.jsx)(Sq.m, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Ne(Ce.c.mod(Pe + 1, 10))
            },
            children: (0, Qe.jsx)(we.b, {
              name: "angle-up"
            })
          }), (0, Qe.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: Pe
          }), (0, Qe.jsx)(Sq.m, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Ne(Ce.c.mod(Pe - 1, 10))
            },
            children: (0, Qe.jsx)(we.b, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function es(ee, Pe) {
      return function(ee) {
        return "number" === typeof ee && Number.isFinite(ee) && ee > 0
      }(Pe) ? Math.floor((null !== ee && void 0 !== ee ? ee : 0) / Pe) : null
    }

    function Ps(ee, Pe, Ne) {
      const Me = es(ee, Pe);
      return null === Me ? 0 : Me === Ne ? 100 : (null !== ee && void 0 !== ee ? ee : 0) % Pe / Pe * 100
    }
    var Ns = Ne(38896),
      Ms = Ne(42115);

    function qs(ee) {
      let {
        specialItemInfo: Pe,
        setHovered: Ne,
        pointerDown: Me,
        pointerUp: ye,
        enchantingTablePosition: Ye,
        enchantingTableBlockName: te
      } = ee;
      const {
        t: le
      } = (0, Ze.D)(), [se, xe] = (0, qe.useState)(null), [Re, Le] = (0, qe.useState)(null), he = (0, Fe.j)("auraPerLevel"), ue = es((0, ie.m)("aura"), he);
      (0, qe.useEffect)((() => {
        if (!Pe) return void xe(null);
        let ee = !0;
        return me.gameBridge.query("enchantingOffer", {
          slot: Pe.idx,
          name: Pe.name,
          blockName: te
        }).then((Ne => {
          var Me, qe;
          let {
            perks: ye,
            options: Ye
          } = Ne;
          if (!ee) return;
          const te = {
            isEnchantable: ye.length > 0,
            possibleEnchantments: ye,
            options: Ye.map((ee => {
              let {
                level: Pe,
                odds: Ne
              } = ee;
              return {
                level: Pe,
                possibilities: Object.fromEntries(Ne.map(((ee, Pe) => [`Tier ${Pe+1}`, ee])))
              }
            })),
            isAlreadyEnchanted: ye.length > 0 && void 0 !== (null === (Me = Pe.attributes) || void 0 === Me || null === (qe = Me.customAttributes) || void 0 === qe ? void 0 : qe.enchantmentTier)
          };
          xe(te), (ee => {
            const Pe = ee.options.map((ee => Object.entries(ee.possibilities).map((ee => {
              let [Pe, Ne] = ee;
              return {
                str: `${Pe}: ${Ne>0?Ne<.01?Ne.toPrecision(1):Ne.toFixed(2):0}%\n`,
                style: {
                  color: Ce.lb[Pe]
                }
              }
            }))));
            Le(Pe)
          })(te)
        })), () => {
          ee = !1
        }
      }), [Pe, Ye, te]);
      const He = [];
      for (let qe = 0; qe < Ms.c; qe++) {
        const ee = null === se || void 0 === se ? void 0 : se.options[qe],
          Me = !ee || null === ue || ee.level > ue;
        He.push((0, Qe.jsx)(Sq.e, {
          className: "EnchantmentButton",
          onPointerEnter: ee ? ee => null === Ne || void 0 === Ne ? void 0 : Ne()(!0, {
            name: "",
            desc: Re[qe]
          }, ee) : void 0,
          onPointerLeave: ee ? () => null === Ne || void 0 === Ne ? void 0 : Ne()(!1) : void 0,
          onClick: Me ? void 0 : () => {
            me.gameBridge.send("enchantItem", {
              slot: Pe.idx,
              level: ee.level,
              tablePos: Ye
            }), xe(null)
          },
          disabled: Me,
          children: ee ? (0, Qe.jsxs)(Qe.Fragment, {
            children: [(0, Qe.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [le("enchantments:cost"), ": ", le("enchantments:levels", {
                level: ee.level
              })]
            }), (0, Qe.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, Qe.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Qe.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: le("enchantments:tier")
                }), Object.entries(ee.possibilities).map((ee => {
                  let [Pe, Ne] = ee;
                  return 0 === Ne ? null : (0, Qe.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Ce.lb[Pe]
                    },
                    children: Pe
                  }, Pe)
                }))]
              }), (0, Qe.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Qe.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: le("enchantments:odds")
                }), Object.entries(ee.possibilities).map((ee => {
                  let [Pe, Ne] = ee;
                  return 0 === Ne ? null : (0, Qe.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Ce.lb[Pe]
                    },
                    children: [Ne > 0 && Ne < .1 ? "<0.1" : Ne.toFixed(0 < Ne && Ne < .95 ? 1 : 0), "%"]
                  }, Pe)
                }))]
              })]
            })]
          }) : !1 === (null === se || void 0 === se ? void 0 : se.isEnchantable) ? (0, Qe.jsx)("h1", {
            className: "EnchantmentLevels",
            children: le("enchantments:notEnchantable")
          }) : (0, Qe.jsx)("h1", {
            className: "EnchantmentLevels",
            children: le("enchantments:enterItem")
          })
        }, qe))
      }
      return (0, Qe.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, Qe.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: te
        }), (0, Qe.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, Qe.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, Qe.jsx)(NP, {
              idx: Oe,
              setHovered: ee => {
                null === Ne || void 0 === Ne || Ne(Oe)(ee)
              },
              pointerDown: Me,
              pointerUp: ye,
              draggedInfo: null,
              specialItemInfo: Pe,
              variation: "Enchanting Table"
            }), se && se.possibleEnchantments.length > 0 && (0, Qe.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, Qe.jsx)("h2", {
                children: "Possible Perks:"
              }), se.possibleEnchantments.map((ee => (0, Qe.jsxs)(qe.Fragment, {
                children: [(0, Qe.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, Qe.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, Qe.jsx)(Ae.c, {
                      itemName: `${ee} Enchantment`,
                      amount: 1
                    })
                  }), (0, Qe.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: ee
                  })]
                }), (0, Qe.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: le((0, Ns.f)(ee).translationKey)
                })]
              }, ee)))]
            })]
          }), (0, Qe.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [se && se.isAlreadyEnchanted && (0, Qe.jsx)(Vq.e, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: le("enchantments:alreadyEnchanted")
            }), He]
          })]
        })]
      })
    }
    var ys = Ne(42122);

    function Ys(ee) {
      var Pe;
      let {
        specialItemInfo: Ne,
        setSpecialItemInfo: Me,
        setHovered: ye,
        pointerDown: Ye,
        pointerUp: te
      } = ee;
      const {
        t: le
      } = (0, Ze.D)(), se = (0, ie.i)("inventory", (ee => ee.freeSlots)), [xe, Re] = (0, qe.useState)(null);
      (0, qe.useEffect)((() => {
        if (Ne) {
          const ee = (0, ys.e)(Ne.name, Ne.amount);
          Re({
            salvageable: !!ee,
            produces: ee
          })
        } else Re(null)
      }), [Ne, null === Ne || void 0 === Ne ? void 0 : Ne.name, null === Ne || void 0 === Ne ? void 0 : Ne.amount]);
      const Le = !!Ne && !(null === xe || void 0 === xe || !xe.salvageable) && !(null !== (Pe = xe.produces) && void 0 !== Pe && Pe.some((ee => {
        let {
          amt: Pe
        } = ee;
        return Pe < 1
      })));
      return (0, Qe.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, Qe.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: le("item:salvagingTable")
        }), (0, Qe.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, Qe.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, Qe.jsx)(NP, {
              idx: Oe,
              setHovered: ee => {
                null === ye || void 0 === ye || ye(Oe)(ee)
              },
              pointerDown: Ye,
              pointerUp: te,
              draggedInfo: null,
              specialItemInfo: Ne,
              variation: "Salvaging Table"
            })
          }), (0, Qe.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, Qe.jsx)(Sq.e, {
              className: "SalvageButton",
              onClick: Le ? () => {
                const {
                  idx: ee,
                  name: Pe,
                  amount: qe
                } = Ne;
                me.gameBridge.send("salvageItem", {
                  slot: ee,
                  name: Pe,
                  amount: qe
                }) && (Re(null), Me(null))
              } : void 0,
              disabled: !Le,
              children: xe ? xe.salvageable ? xe.produces.some((ee => {
                let {
                  amt: Pe
                } = ee;
                return Pe < 1
              })) ? (0, Qe.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Qe.jsx)("div", {
                  className: "SalvageText Error",
                  children: le("salvagingTable:notEnoughResources")
                })
              }) : se < xe.produces.length ? (0, Qe.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Qe.jsx)("div", {
                  className: "SalvageText Error",
                  children: le("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, Qe.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, Qe.jsx)("div", {
                  className: "SalvageText",
                  children: le("salvagingTable:salvage")
                }), (0, Qe.jsx)("div", {
                  className: "SalvageIcons",
                  children: xe.produces.map(((ee, Pe) => {
                    let {
                      item: Ne,
                      amt: Me
                    } = ee;
                    return (0, Qe.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, Qe.jsx)(Ae.c, {
                        itemName: Ne,
                        amount: Math.floor(Me)
                      })
                    }, Pe)
                  }))
                })]
              }) : (0, Qe.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Qe.jsx)("div", {
                  className: "SalvageText Error",
                  children: le("salvagingTable:unsalvageable")
                })
              }) : (0, Qe.jsx)(Qe.Fragment, {})
            })
          })]
        })]
      })
    }
    var ts = Ne(141),
      ls = Ne(9736),
      ss = Ne(5523),
      Qs = Ne(2327),
      xs = Ne(12663),
      Rs = Ne(2315);

    function Ls(ee, Pe) {
      const Ne = ee.map((ee => {
          let {
            items: Pe
          } = ee;
          return function(ee) {
            return JSON.stringify([...new Set(ee)].sort())
          }(Pe)
        })),
        Me = new Map;
      for (const Ye of Ne) {
        var qe;
        Me.set(Ye, (null !== (qe = Me.get(Ye)) && void 0 !== qe ? qe : 0) + 1)
      }
      const ye = new Map;
      return ee.map(((ee, qe) => {
        let {
          items: Ye,
          amt: te
        } = ee, le = 0;
        const se = [];
        for (const Ne of new Set(Ye)) {
          const ee = Pe(Ne);
          le += ee, ee > 0 && se.push(Ne)
        }
        0 === se.length && se.push(Ye[0]);
        const Qe = Ne[qe];
        let xe = le;
        if (Me.get(Qe) > 1) {
          var Re;
          const ee = null !== (Re = ye.get(Qe)) && void 0 !== Re ? Re : le;
          xe = Math.max(Math.min(te, ee), 0), ye.set(Qe, ee - xe)
        }
        return {
          shownItems: se,
          need: te,
          have: xe,
          missing: Math.max(te - xe, 0)
        }
      }))
    }

    function ms(ee, Pe, Ne) {
      const Me = ee.trim().toLowerCase();
      if ("" === Me) return 0;
      let qe = null;
      for (const ye of Pe) {
        const ee = ye.toLowerCase().indexOf(Me);
        if (0 === ee) return 0;
        ee > 0 && (qe = 1)
      }
      if (null !== qe) return qe;
      for (const ye of Ne)
        if (ye.toLowerCase().includes(Me)) return 2;
      return null
    }

    function hs(ee) {
      return ee.map((ee => {
        var Pe;
        return ee ? {
          name: ee.name,
          amount: null !== (Pe = ee.amount) && void 0 !== Pe ? Pe : 1
        } : null
      }))
    }

    function us(ee) {
      return ee < 1e3 ? `${ee}` : ee < 1e4 ? Math.floor(ee / 100) / 10 + "k" : `${Math.floor(ee/1e3)}k`
    }
    var Hs = Ne(42124),
      Xs = Ne(4803);
    const ds = Sq.e,
      Vs = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      Fs = () => {
        const ee = (0, fP.d)();
        return ee ? ee.getPadRepeatTiming(Vs) : Vs
      };

    function Ss(ee, Pe, Ne) {
      var Me, qe;
      const ye = (0, ce.t)(Pe, ee);
      let Ye = null === (Me = Pe[ee]) || void 0 === Me ? void 0 : Me.description;
      if (Ne && (null === (qe = (0, Hs.h)().get(ee)) || void 0 === qe || !qe.hideIngredients)) {
        Ye ? (Ye = (0, Ce.sb)(Ye), Ye.push({
          str: "\n"
        })) : Ye = [], Ye.push({
          str: "\n"
        }), Ye.push({
          str: "Can be crafted from:\n"
        });
        for (const ee of Ne) "string" === typeof ee && (Ye.push({
          icon: ee,
          style: {
            fontSize: "1.5em"
          }
        }), Ye.push({
          str: " "
        }), Ye.push(...(0, Ce.sb)((0, ce.t)(Pe, ee))), Ye.push({
          str: "\n"
        }))
      }
      return {
        name: ye,
        desc: Ye
      }
    }

    function Zs(ee) {
      let {
        name: Pe,
        hx: Ne
      } = ee;
      return `${Pe}_${Ne}`
    }

    function Ks(ee) {
      var Pe;
      let {
        onClick: Ne,
        itemName: Me,
        recipeId: ye,
        isSelected: te,
        haveIngredients: le,
        craftable: xe,
        setHovered: Re,
        padActions: Le,
        marked: me,
        lock: he,
        itemInfo: ue
      } = ee;
      const He = (0, qe.useRef)(null);
      return (0, xs.c)(He, {
        press: ee => !le || "secondary" === ee && !xe ? (Le.refuse(), !1) : "primary" === ee ? (Le.choose(), !0) : Le.craft(),
        release: Le.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, Qe.jsxs)("div", {
        ref: He,
        className: Ye()("InvenItem", {
          CraftableItemNotEnoughIngredients: !le && !he,
          CraftableItemMarked: me,
          CraftableItemLocked: void 0 !== he,
          CraftableItemLockedFar: (null !== (Pe = null === he || void 0 === he ? void 0 : he.stepsAway) && void 0 !== Pe ? Pe : 1) > 1
        }),
        "data-recipe-key": ye,
        "data-pad-inventory-default": te ? "" : void 0,
        onClick: Ne,
        style: {
          cursor: te ? null : "pointer"
        },
        onPointerEnter: ee => {
          null === Re || void 0 === Re || Re(!0, Ss(Me, ue)), !te && (0, Rs.o)(ee.nativeEvent) && (0, qP.f)() && Ne()
        },
        onPointerLeave: () => {
          null === Re || void 0 === Re || Re(!1)
        },
        children: [(0, Qe.jsx)(Ae.c, {
          itemName: Me,
          amount: 1
        }), me && (0, Qe.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), he && (0, Qe.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, Qe.jsx)(we.b, {
            name: "lock"
          }), (0, Qe.jsx)(se.b, {
            text: he.tag
          })]
        })]
      })
    }

    function zs(ee) {
      let {
        idx: Pe,
        status: Ne,
        shownItem: Me,
        dim: ye,
        onHoverStart: te,
        onHoverEnd: le,
        onPadBack: se
      } = ee;
      const xe = (0, qe.useRef)(null);
      (0, xs.c)(xe, {
        press: () => !1,
        back: se,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const Re = Ne.need > 0 ? Math.min(Ne.have / Ne.need, 1) : 1;
      return (0, Qe.jsxs)("div", {
        ref: xe,
        className: Ye()("CupTile", {
          Short: Ne.missing > 0
        }),
        style: {
          width: ye,
          height: ye
        },
        "data-craft-ingredient": Pe,
        onPointerEnter: te,
        onPointerLeave: le,
        children: [(0, Qe.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${Re})`
          }
        }), (0, Qe.jsx)(Ae.c, {
          itemName: Me,
          amount: 0
        }), (0, Qe.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [us(Ne.have), "/", us(Ne.need)]
        })]
      })
    }

    function Ws(ee) {
      var Pe, Ne, Me, ye, te;
      let {
        show: le,
        recipeItem: {
          name: xe,
          hx: Re,
          requires: Le,
          produces: he,
          haveIngredients: ue
        },
        detail: He,
        onCraft: Xe,
        setHovered: de,
        craftButtonRef: Ve,
        onPadBack: Fe,
        showPadShortcut: Se,
        refusedCount: je,
        lock: Ke,
        itemInfo: ze
      } = ee;
      const {
        t: We
      } = (0, Ze.D)(), ke = null !== He && !He.roomForOne, De = null !== (Pe = null === He || void 0 === He ? void 0 : He.craftAllTimes) && void 0 !== Pe ? Pe : 0, Je = Ls(Le, (ee => {
        var Pe;
        return null !== (Pe = null === He || void 0 === He ? void 0 : He.amounts[ee]) && void 0 !== Pe ? Pe : 0
      }));
      let ve = "4rem",
        pe = 4;
      3 === Le.length || 4 === Le.length ? ve = "3.75rem" : Le.length >= 5 && (ve = "3rem"), 4 === Le.length ? pe = 2 : Le.length <= 6 && (pe = 3);
      const ne = `calc(${pe} * ${ve} + ${pe-1} * 0.4rem + 1px)`,
        Ue = (0, qe.useRef)(null),
        we = (0, qe.useRef)(null);
      (0, qe.useLayoutEffect)((() => {
        Ue.current.scrollTop = 0
      }), [xe, Re]);
      const Ee = (0, qe.useRef)(je);
      (0, qe.useEffect)((() => {
        if (je === Ee.current) return;
        Ee.current = je;
        const ee = (0, Xs.b)() ? [{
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
        for (const Me of null !== (Pe = null === (Ne = Ue.current) || void 0 === Ne ? void 0 : Ne.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== Pe ? Pe : []) {
          var Pe, Ne;
          Me.animate(ee, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [je]);
      const Te = (ee, Pe, Ne) => {
          var Me;
          if ((0, Hs.h)().has(xe)) return void(Ne && clearInterval(oe.current));
          const qe = null !== (Me = null === He || void 0 === He ? void 0 : He.resultStackable) && void 0 !== Me && Me,
            ye = hs(me.gameBridge.latest("inventory").player),
            {
              ux: Ye,
              el: te,
              amountAddedToSlot: le
            } = me.gameBridge.send("craftRecipe", {
              name: xe,
              hx: Re,
              times: Pe || ee && qe ? null : 1
            });
          if (Ye > 0) {
            const Pe = [],
              Me = new Set(Le.flatMap((ee => {
                let {
                  items: Pe
                } = ee;
                return Pe
              }))),
              Ye = function(ee, Pe, Ne) {
                const Me = [];
                for (let qe = 0; qe < ee.length; qe++) {
                  const ye = ee[qe];
                  if (!ye || !Ne.has(ye.name)) continue;
                  const Ye = Pe[qe],
                    te = (null === Ye || void 0 === Ye ? void 0 : Ye.name) === ye.name ? Ye.amount : 0;
                  te < ye.amount && Me.push({
                    idx: qe,
                    itemName: ye.name,
                    amount: ye.amount - te
                  })
                }
                return Me
              }(ye, hs(me.gameBridge.latest("inventory").player), Me).slice(0, 12),
              Qe = Ne ? 0 : Math.min(50, 400 / Ye.length),
              Re = Ne ? 220 : 320;
            for (const ee of Ye) {
              var se;
              const Ne = Le.findIndex((Pe => {
                  let {
                    items: Ne
                  } = Pe;
                  return Ne.includes(ee.itemName)
                })),
                Me = null === (se = Ue.current) || void 0 === se ? void 0 : se.querySelector(`[data-craft-ingredient="${Ne}"]`),
                qe = (0, ce.g)(ee.idx);
              Me && qe && Pe.push({
                kind: "ingredient",
                itemName: ee.itemName,
                amount: ee.amount,
                el: ee.idx,
                from: qe,
                to: (0, ce.g)(Me),
                delayMs: Math.round(Pe.length * Qe),
                durationMs: Re
              })
            }
            let he;
            if (null !== te && le > 0 && we.current) {
              const ee = Pe.length > 0 ? Pe[Pe.length - 1].delayMs + .6 * Re : 0;
              he = {
                itemName: xe,
                amount: le,
                el: te,
                from: (0, ce.g)(we.current),
                delayMs: Math.round(ee)
              }
            }
            Xe(he, ee && !qe ? te : null, Pe), Gl.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        oe = (0, qe.useRef)(null);
      (0, qe.useEffect)((() => () => {
        clearInterval(oe.current)
      }), []);
      const ge = (ee, Pe) => {
          Te(ee, !1, !1), clearInterval(oe.current), Pe && (oe.current = setTimeout((() => {
            oe.current = setInterval((() => {
              Te(ee, !1, !0)
            }), Pe.intervalMs)
          }), Pe.initialDelayMs))
        },
        Ge = () => {
          clearInterval(oe.current)
        },
        re = !ue || ke || Boolean(Ke),
        Be = (0, qe.useRef)(null),
        Ce = null !== (Ne = null === (Me = (0, QN.d)()) || void 0 === Me ? void 0 : Me.hideButtonHints) && void 0 !== Ne && Ne,
        fe = null !== (ye = null === (te = (0, fP.d)()) || void 0 === te ? void 0 : te.getBoundButton("inventorySecondary")) && void 0 !== ye ? ye : null,
        Ie = () => !re && (Te(!1, !0, !1), !0);
      (0, xs.c)(Ve, {
        press: ee => "secondary" === ee ? Ie() : !re && (ge(!1, Fs()), !0),
        release: Ge,
        back: Fe,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, xs.c)(Be, {
        press: Ie,
        back: Fe,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [ie, Oe] = (0, qe.useState)(0), [ae, be] = (0, qe.useState)(null);
      (0, qe.useEffect)((() => {
        if (!0 === le) {
          Oe(0);
          const ee = setInterval((() => {
            Oe((ee => ee + 1))
          }), 1e3);
          return () => {
            clearInterval(ee)
          }
        }
        return () => {}
      }), [le]);
      const eP = null === He || void 0 === He ? void 0 : He.ingredientsCraftedFrom,
        PP = (0, qe.useRef)(de);
      (0, qe.useEffect)((() => {
        PP.current = de
      }), [de]);
      const NP = !(null === Ke || void 0 === Ke || !Ke.hideIngredients);
      (0, qe.useEffect)((() => {
        var ee, Pe;
        if (!ae) return;
        if (NP) return be(null), void(null === (Pe = PP.current) || void 0 === Pe || Pe.call(PP, !1));
        const Ne = ae[ie % ae.length];
        null === (ee = PP.current) || void 0 === ee || ee.call(PP, !0, Ss(Ne, ze, null === eP || void 0 === eP ? void 0 : eP[Ne]))
      }), [ae, ie, ze, eP, NP]);
      const MP = !!Ke,
        qP = (0, qe.useRef)(!1);
      (0, qe.useEffect)((() => {
        var ee;
        MP && (clearInterval(oe.current), NP && qP.current && (qP.current = !1, null === (ee = PP.current) || void 0 === ee || ee.call(PP, !1)))
      }), [MP, NP]);
      const yP = (0, ce.t)(ze, xe);
      return (0, Qe.jsxs)("div", {
        ref: Ue,
        className: "CraftableInfo SmallTextBold",
        children: [(0, Qe.jsx)("div", {
          className: "CraftableHeader",
          children: (0, Qe.jsx)(se.b, {
            text: yP
          })
        }), !NP && (0, Qe.jsx)("div", {
          className: Ye()("CraftableIngredients", {
            Compact: Le.length >= 5
          }),
          style: {
            maxWidth: ne
          },
          children: Je.map(((ee, Pe) => {
            const Ne = ee.shownItems[ie % ee.shownItems.length];
            return (0, Qe.jsx)(zs, {
              idx: Pe,
              status: ee,
              shownItem: Ne,
              dim: ve,
              onHoverStart: () => {
                be(ee.shownItems)
              },
              onHoverEnd: () => {
                be(null), null === de || void 0 === de || de(!1)
              },
              onPadBack: Fe
            }, Pe)
          }))
        }), Ke && (0, Qe.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, Qe.jsx)(se.b, {
            text: Ke.reason
          })
        }), !Ke && (!ue || ke) && (0, Qe.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!ue && "Missing ingredients", (0, Qe.jsx)("br", {}), ke && "Inventory is full"]
        }), !NP && (0, Qe.jsxs)(Qe.Fragment, {
          children: [(0, Qe.jsxs)(ds, {
            ref: Ve,
            className: "DoCraftButton",
            onPointerDown: ee => {
              ge((0, ce.z)(ee), (0, Rs.o)(ee.nativeEvent) ? Fs() : Vs)
            },
            onPointerUp: Ge,
            onPointerLeave: Ge,
            disabled: re,
            children: [Se && fe && !re && !Ce && (0, Qe.jsx)(sN.d, {
              className: "CraftShortcutGlyph",
              glyph: fe
            }), (0, Qe.jsx)("div", {
              ref: we,
              className: "DoCraftItem",
              onPointerEnter: () => {
                qP.current = !0, null === de || void 0 === de || de(!0, Ss(xe, ze))
              },
              onPointerLeave: () => {
                qP.current = !1, null === de || void 0 === de || de(!1)
              },
              children: (0, Qe.jsx)(Ae.c, {
                itemName: xe,
                amount: he
              })
            })]
          }), (0, Qe.jsxs)(ds, {
            ref: Be,
            className: "DoCraftAllButton",
            onPointerDown: ee => {
              Te((0, ce.z)(ee), !0, !1)
            },
            disabled: re,
            children: [(0, Qe.jsx)("span", {
              className: "CraftAllLabel",
              children: We("general:craftAll")
            }), De > 0 && (0, Qe.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", us(De)]
            })]
          })]
        })]
      })
    }

    function ks(ee) {
      let {
        selectedIdx: Pe,
        hidden: Ne
      } = ee;
      const Me = (0, ae.v)(),
        ye = (0, qe.useRef)(null);
      return (0, qe.useLayoutEffect)((() => {
        const ee = ye.current,
          Me = null === ee || void 0 === ee ? void 0 : ee.parentElement;
        if (!Me || !ee) return;
        const qe = Me.querySelector(".CraftableItems");
        Ne && (ee.style.opacity = "0");
        const Ye = new ResizeObserver((() => {
            var ye, Ye;
            if (Ne) return void(ee.style.opacity = "0");
            const te = null === qe || void 0 === qe ? void 0 : qe.children[Pe],
              le = null === (ye = null !== (Ye = null === te || void 0 === te ? void 0 : te.querySelector(".InvenItem")) && void 0 !== Ye ? Ye : te) || void 0 === ye ? void 0 : ye.getBoundingClientRect();
            if (!le || 0 === le.width) return void(ee.style.opacity = "0");
            const se = Me.getBoundingClientRect();
            ee.style.opacity = "1", ee.style.width = `${le.width}px`, ee.style.height = `${le.height}px`, ee.style.transform = `translate(${le.left-se.left+Me.scrollLeft}px, ${le.top-se.top+Me.scrollTop}px)`
          })),
          te = new MutationObserver((() => {
            Ye.unobserve(Me), Ye.observe(Me)
          }));
        return Ye.observe(Me), qe && (te.observe(qe, {
          childList: !0,
          subtree: !0
        }), Ye.observe(qe)), () => {
          te.disconnect(), Ye.disconnect()
        }
      }), [Pe, Ne]), (0, Qe.jsx)("div", {
        ref: ye,
        className: Ye()("SelectionReticle", {
          Secondary: Me
        })
      })
    }

    function Ds(ee, Pe, Ne) {
      return ee ? (0, ts.e)(ls.e, ee) ? vs(ee, Pe, Ne) : ee : Ne("classicGame:handCrafting")
    }

    function vs(ee, Pe, Ne) {
      var Me;
      const qe = null === (Me = Pe[ee]) || void 0 === Me ? void 0 : Me.displayName;
      if ("string" === typeof qe) return Ne(qe);
      const ye = me.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(qe) ? qe.map((ee => {
        if ("string" === typeof ee) return ee;
        if ("translationKey" in ee) return Ne(ee.translationKey, (0, Ze.t)(ee.params, ye));
        if ("str" in ee) {
          if ("string" === typeof ee.str) return ee.str;
          if ("translationKey" in ee.str) return Ne(ee.str.translationKey, (0, Ze.t)(ee.str.params, ye))
        }
        return ""
      })).join("") : qe && "translationKey" in qe ? Ne(qe.translationKey, (0, Ze.t)(qe.params, ye)) : ee
    }

    function ps(ee, Pe) {
      return ee === Pe || null !== ee && null !== Pe && ee.name === Pe.name && ee.hx === Pe.hx
    }

    function As(ee) {
      var Pe, Ne, Me;
      let {
        show: ye,
        onCraft: Ye,
        dispatchSelectedCraftable: te,
        selectedCraftable: le,
        craftingStation: se,
        setHovered: xe
      } = ee;
      const {
        t: Re
      } = (0, Ze.D)(), [Le, he] = (0, qe.useState)(""), [ue, He] = (0, qe.useState)(0);
      (0, qe.useEffect)((() => {
        ye || (he(""), He((ee => ee + 1)))
      }), [ye]);
      const [Xe, de] = (0, qe.useState)(se);
      Xe !== se && (de(se), "" !== Le && (he(""), He((ee => ee + 1))));
      const Ve = (0, qe.useRef)(null),
        Fe = (0, qe.useRef)(null),
        Se = (0, qP.i)(),
        je = Se.showing && "recipe" === Se.kind,
        [Ke, ze] = (0, qe.useState)(0),
        We = null !== se && void 0 !== se ? se : null,
        ke = (0, qe.useRef)(null),
        De = ee => {
          return !((Pe = ke.current) === (Ne = ee) || null !== Pe && null !== Ne && Pe.station === Ne.station && ps(Pe.recipe, Ne.recipe)) && (ke.current = ee, me.gameBridge.send("focusCrafting", ee), !0);
          var Pe, Ne
        };
      De(ye ? {
        station: We,
        recipe: (null === (Pe = ke.current) || void 0 === Pe ? void 0 : Pe.station) === We ? ke.current.recipe : null
      } : null);
      let Je = me.gameBridge.latest("crafting");
      const ve = (0, ie.m)("itemInfo"),
        pe = "" !== Le.trim(),
        Ae = (0, Hs.D)(),
        ne = (0, Hs.z)(),
        Ue = (0, Hs.F)(),
        we = function(ee, Pe) {
          const [Ne, Me] = (0, qe.useState)(!1);
          (0, qe.useEffect)((() => {
            if (!ee) return void Me(!1);
            const Pe = setTimeout((() => {
              Me(!0)
            }), 0);
            return () => {
              clearTimeout(Pe)
            }
          }), [ee]);
          const ye = ee && Ne,
            Ye = (0, qe.useRef)({
              station: Pe,
              at: new Map
            });
          return (Ye.current.station !== Pe || !ye && Ye.current.at.size > 0) && (Ye.current = {
            station: Pe,
            at: new Map
          }), ye ? Ye.current.at : null
        }(ye, se);
      let Ee = Je.recipes.filter((ee => {
        let {
          listed: Pe
        } = ee;
        return Pe
      }));
      if (pe) {
        const ee = [];
        for (const Pe of Je.recipes) {
          var Te;
          const Ne = null !== (Te = ne.get(Pe.name)) && void 0 !== Te && Te.hideIngredients ? [] : Pe.requires.flatMap((ee => {
              let {
                items: Pe
              } = ee;
              return Pe.flatMap((ee => [ee, vs(ee, ve, Re)]))
            })),
            Me = ms(Le, [Pe.name, vs(Pe.name, ve, Re)], Ne);
          null !== Me && ee.push({
            item: Pe,
            rank: Me
          })
        }
        ee.sort(((ee, Pe) => ee.rank - Pe.rank)), Ee = ee.map((ee => {
          let {
            item: Pe
          } = ee;
          return Pe
        }))
      } else {
        if (we && we.size > 0) {
          const ee = Je.recipes.filter((ee => !ee.listed && we.has(Zs(ee))));
          Ee = Ee.concat(ee)
        }
        Ee = (0, Hs.j)(Ee, Ae, ne, Ue), we && (Ee = (0, Hs.i)(Ee, we, Zs))
      }
      const oe = ee => Ee.find((Pe => Zs(Pe) === ee)),
        ge = `${se}|${Le}`,
        [Ge, re] = (0, qe.useState)(null),
        Be = (null === Ge || void 0 === Ge ? void 0 : Ge.context) === ge ? Ge.key : null,
        Ce = le ? Zs(le) : null,
        fe = null !== (Ne = null !== (Me = oe(Ce)) && void 0 !== Me ? Me : oe(Be)) && void 0 !== Ne ? Ne : Ee[0],
        Ie = fe ? Zs(fe) : null,
        Oe = fe ? {
          name: fe.name,
          hx: fe.hx
        } : null;
      ye && De({
        station: We,
        recipe: Oe
      }) && (Je = me.gameBridge.latest("crafting")), Ie !== Ce && Ie !== Be && re(Ie ? {
        context: ge,
        key: Ie
      } : null), (0, qe.useEffect)((() => () => {
        ke.current = null, me.gameBridge.send("focusCrafting", null)
      }), []);
      const ce = ps(Je.detail, Oe) ? Je.detail : null,
        ae = null !== ce && !ce.roomForOne,
        be = Ee.findIndex((ee => Zs(ee) === Zs(fe))),
        eP = () => Fe.current ? (0, xs.b)(Fe.current) : null,
        PP = (0, qe.useRef)(null),
        NP = (0, qe.useRef)(0);
      NP.current++;
      const MP = NP.current;
      (0, qe.useEffect)((() => {
        const ee = PP.current;
        if (!ee || MP <= ee.afterRender) return;
        if (PP.current = null, ee.key !== Ie) return;
        const Pe = eP();
        var Ne;
        null !== Pe && void 0 !== Pe && Pe.press("primary") && !ee.held && (null === (Ne = Pe.release) || void 0 === Ne || Ne.call(Pe))
      }));
      const yP = ee => {
          const Pe = {
            name: ee.name,
            hx: ee.hx
          };
          return {
            choose: () => {
              te(Pe), (0, Tl.p)(Fe.current)
            },
            craft: () => {
              var ee, Ne;
              return te(Pe), Zs(Pe) !== Zs(fe) ? (PP.current = {
                key: Zs(Pe),
                held: !0,
                afterRender: NP.current
              }, !0) : null !== (ee = null === (Ne = eP()) || void 0 === Ne ? void 0 : Ne.press("primary")) && void 0 !== ee && ee
            },
            stopCraft: () => {
              var ee, Pe;
              PP.current ? PP.current.held = !1 : null === (ee = eP()) || void 0 === ee || null === (Pe = ee.release) || void 0 === Pe || Pe.call(ee)
            },
            refuse: () => {
              Zs(Pe) !== Zs(fe) && te(Pe), ze((ee => ee + 1))
            }
          }
        },
        YP = () => {
          var ee, Pe, Ne;
          (0, Tl.p)(null !== (ee = null === (Pe = Ve.current) || void 0 === Pe || null === (Ne = Pe.querySelector(".CraftableItems")) || void 0 === Ne ? void 0 : Ne.children[be]) && void 0 !== ee ? ee : null)
        },
        tP = Ee.map(Zs).join("|"),
        lP = (0, qe.useRef)(tP);
      return (0, qe.useEffect)((() => {
        lP.current !== tP && (lP.current = tP, je && be >= 0 && (0, qP.f)() && YP())
      })), (0, Qe.jsxs)("div", {
        className: "Craftables",
        children: [(0, Qe.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Ds(se, ve, Re)
        }), (0, Qe.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, Qe.jsx)(Qs.b, {
            className: "CraftingSearch",
            placeholderText: Re("general:searchRecipes"),
            defaultValue: Le,
            maxLength: 100,
            onValueChange: ee => {
              he(ee)
            },
            blurOnEnter: !0
          }, ue), 0 === Ee.length && pe && (0, Qe.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: Re("general:noRecipesMatchSearch")
          }), Ee.length > 0 && (0, Qe.jsxs)(Qe.Fragment, {
            children: [(0, Qe.jsxs)("div", {
              ref: Ve,
              className: "CraftablesLeftSide",
              children: [(0, Qe.jsx)(ss.d, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(Ee.map((ee => {
                  let {
                    name: Pe,
                    hx: Ne,
                    haveIngredients: Me
                  } = ee;
                  return {
                    name: Pe,
                    hx: Ne,
                    haveIngredients: Me
                  }
                })))],
                observing: ye,
                children: Ee.map((ee => {
                  const {
                    name: Pe,
                    hx: Ne,
                    haveIngredients: Me
                  } = ee, qe = Zs(ee);
                  return (0, Qe.jsx)(Ks, {
                    recipeId: qe,
                    itemName: Pe,
                    onClick: () => {
                      te({
                        name: Pe,
                        hx: Ne
                      })
                    },
                    isSelected: Zs(fe) === qe,
                    haveIngredients: Me,
                    craftable: Me && !ne.has(Pe) && !(Zs(fe) === qe && ae),
                    setHovered: xe,
                    padActions: yP(ee),
                    marked: Ae.has(Pe),
                    lock: ne.get(Pe),
                    itemInfo: ve
                  }, qe)
                }))
              }), (0, Qe.jsx)(ks, {
                selectedIdx: be,
                hidden: je && Se.steppingSlots
              })]
            }), (0, Qe.jsx)(Ws, {
              show: ye,
              recipeItem: fe,
              detail: ce,
              onCraft: Ye,
              setHovered: xe,
              craftButtonRef: Fe,
              onPadBack: YP,
              showPadShortcut: je,
              refusedCount: Ke,
              lock: ne.get(fe.name),
              itemInfo: ve
            })]
          })]
        })]
      })
    }
    var ns = Ne(2957),
      Us = Ne(12638);
    class ws {
      constructor(ee, Pe, Ne) {
        this.commit = ee, this.delayMs = Pe, this.defers = Ne, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const ee = this.pending;
          null !== ee && (this.pending = null, this.commit(ee))
        }
      }
      type(ee) {
        this.pending = ee, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(ee) {
        var Pe;
        return null !== (Pe = this.pending) && void 0 !== Pe ? Pe : ee
      }
      isHeld() {
        return this.held
      }
      setHeld(ee) {
        this.held = ee, ee || this.flush()
      }
    }

    function Es(ee, Pe) {
      for (let Ne = ee.indexOf(Pe); - 1 !== Ne; Ne = ee.indexOf(Pe, Ne + 1))
        if (0 === Ne || !/[\p{L}\p{N}]/u.test(ee[Ne - 1])) return !0;
      return !1
    }

    function Ts(ee) {
      return null === ee ? "creativeInventory:all" : `creativeInventory:${ee}`
    }

    function os(ee) {
      let {
        category: Pe
      } = ee;
      return null === Pe ? (0, Qe.jsx)(we.b, {
        name: "layer-group"
      }) : (0, Qe.jsx)(Ae.c, {
        itemName: wy.creativeItemCategoryIcons[Pe],
        amount: 0
      })
    }

    function gs(ee) {
      let {
        labelKey: Pe,
        isSelected: Ne,
        onSelect: Me,
        setHovered: qe,
        children: ye
      } = ee;
      return (0, Qe.jsx)("div", {
        className: Ye()("CreativeCategoryTab", {
          Selected: Ne
        }),
        onClick: Me,
        onPointerEnter: ee => {
          (0, ce.r)(ee) || qe(!0, {
            name: {
              translationKey: Pe
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          qe(!1)
        },
        children: ye
      })
    }

    function Gs(ee) {
      let {
        categories: Pe,
        selectedCategory: Ne,
        onSelect: Me
      } = ee;
      const {
        t: ye
      } = (0, Ze.D)(), [te, le] = (0, qe.useState)(!1), se = (0, qe.useRef)(null), xe = (0, qe.useCallback)((() => {
        le(!1)
      }), []);
      return (0, ns.c)(se, xe), (0, Qe.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: se,
        children: [(0, Qe.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            le(!te)
          },
          children: [(0, Qe.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, Qe.jsx)(os, {
              category: Ne
            })
          }), (0, Qe.jsx)("span", {
            children: ye(Ts(Ne))
          }), (0, Qe.jsx)(we.b, {
            name: te ? "caret-up" : "caret-down"
          })]
        }), te && (0, Qe.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: Pe.map((ee => (0, Qe.jsxs)("div", {
            className: Ye()("CreativeCategoryDropdownOption", {
              Selected: Ne === ee
            }),
            onClick: () => {
              Me(ee), le(!1)
            },
            children: [(0, Qe.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, Qe.jsx)(os, {
                category: ee
              })
            }), (0, Qe.jsx)("span", {
              children: ye(Ts(ee))
            })]
          }, null !== ee && void 0 !== ee ? ee : "all")))
        })]
      })
    }
    const rs = (0, qe.memo)((function(ee) {
      let {
        creativeScrollDiv: Pe,
        playerInvenNumSlots: Ne,
        getSetHoveringForIdx: Me,
        getPointerDownForIdx: ye,
        getPointerUpForIdx: te,
        creativeSearchVal: se,
        setCreativeSearchVal: xe,
        creativeCategory: Re,
        setCreativeCategory: Le,
        show: he
      } = ee;
      const {
        t: ue
      } = (0, Ze.D)(), He = (0, ie.m)("creativeVisibility"), {
        userContext: de
      } = (0, Xe.d)(), Se = (0, Fe.j)("canUseDevCreativeItems"), je = de.playerHasRank("developer") || !!Se, Ke = (0, qe.useMemo)((() => Cs("", He, je)), [He, je]);
      (0, qe.useEffect)((() => {
        const ee = (0, wy.creativeItemIds)();
        me.gameBridge.send("prewarmCreativeIcons", Ke.filter((Pe => !(0, wy.showOnlyInCreativeCategory)(ee[Pe]))).slice(0, 63).map((Pe => String(ee[Pe]))))
      }), [Ke]);
      const ze = (0, qe.useMemo)((() => {
          const ee = (0, wy.creativeItemIds)(),
            Pe = new Set(Ke.map((Pe => (0, wy.creativeCategoryOf)(ee[Pe]))));
          return wy.creativeItemCategories.filter((ee => Pe.has(ee)))
        }), [Ke]),
        We = null !== Re && ze.includes(Re) ? Re : null,
        ke = (0, qe.useMemo)((() => "" === se ? Ke : Cs(se, He, je)), [Ke, se, He, je]),
        De = (0, qe.useMemo)((() => {
          const ee = (0, wy.creativeItemIds)();
          return null !== We ? ke.filter((Pe => (0, wy.creativeCategoryOf)(ee[Pe]) === We)) : "" === se ? ke.filter((Pe => !(0, wy.showOnlyInCreativeCategory)(ee[Pe]))) : ke
        }), [ke, We, se]),
        Je = Me();

      function ve(ee) {
        Le(ee), Pe.current.scrollTop = 0
      }
      const pe = [null, ...ze],
        {
          isTouchScreen: Ae
        } = (0, Ve.m)(["isTouchScreen"]),
        ne = !Ae,
        Ue = (0, qe.useRef)(null),
        [Ee, Te] = (0, qe.useState)(0);
      (0, qe.useEffect)((() => {
        const ee = Ue.current;
        if (!ee) return;
        const Pe = new ResizeObserver((ee => {
          Te(ee[0].contentRect.height)
        }));
        return Pe.observe(ee), () => {
          Pe.disconnect()
        }
      }), [ne]);
      const oe = (0, qe.useRef)(null),
        ge = (0, qe.useCallback)((function ee() {
          "up" === oe.current ? Pe.current.scrollTop -= 10 : "down" === oe.current && (Pe.current.scrollTop += 10), oe.current && requestAnimationFrame(ee)
        }), [Pe]),
        Ge = (0, qe.useCallback)((function(ee) {
          oe.current || (oe.current = ee, ge())
        }), [ge]);

      function re() {
        oe.current = null
      }
      const Be = (0, qe.useRef)({
        creativeSearchVal: se,
        setCreativeSearchVal: xe
      });
      Be.current = {
        creativeSearchVal: se,
        setCreativeSearchVal: xe
      };
      const [Ce] = (0, qe.useState)((() => new ws((ee => {
        Be.current.setCreativeSearchVal(ee)
      }), 250, ae.j))), fe = ee => {
        var Ne;
        null === (Ne = Pe.current) || void 0 === Ne || Ne.classList.toggle("CreativeItemSlotsStale", ee)
      };
      (0, le.i)(Us.b, (ee => {
        Ce.setHeld(ee), ee || fe(!1)
      })), (0, qe.useEffect)((() => Ce.flush), [Ce]);
      const Ie = (0, Qe.jsx)(Qs.b, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: se,
          maxLength: 1e4,
          onValueChange: (ee, Pe) => {
            "" === Ce.getTyped(Be.current.creativeSearchVal) && "" !== ee && Le(null), Ce.type(ee), fe(Ce.isHeld())
          },
          onEnter: Ce.flush,
          blurOnEnter: !0
        }),
        Oe = (0, Qe.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [Ae && (0, Qe.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, Qe.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                Ge("up")
              },
              onPointerLeave: re,
              onPointerUp: re,
              children: (0, Qe.jsx)(we.b, {
                name: "arrow-up"
              })
            }), (0, Qe.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                Ge("down")
              },
              onPointerLeave: re,
              onPointerUp: re,
              children: (0, Qe.jsx)(we.b, {
                name: "arrow-up"
              })
            })]
          }), (0, Qe.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: Pe,
            children: [0 === De.length && "" !== se && (0, Qe.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: ue("general:noResults")
            }), (0, Qe.jsx)(ss.d, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [se, We],
              observerRoot: "CreativeItemSlots",
              observing: he,
              children: De.map((ee => {
                const Pe = Ne + ee;
                return (0, Qe.jsx)(NP, {
                  idx: Pe,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: Me(Pe),
                  pointerDown: ye(Pe),
                  pointerUp: te(Pe)
                }, Pe)
              }))
            })]
          })]
        });
      return (0, Qe.jsxs)("div", {
        className: Ye()("CreativeItemSlotsWrapper", ne ? "WithRail" : "WithDropdown"),
        children: [ne && (0, Qe.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: Ue,
          style: {
            "--rail-height": Ee > 0 ? `${Ee}px` : void 0,
            "--tab-rows": Math.ceil(pe.length / 2)
          },
          children: pe.map((ee => (0, Qe.jsx)(gs, {
            labelKey: Ts(ee),
            isSelected: We === ee,
            onSelect: () => {
              ve(ee)
            },
            setHovered: Je,
            children: (0, Qe.jsx)(os, {
              category: ee
            })
          }, null !== ee && void 0 !== ee ? ee : "all")))
        }), (0, Qe.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, Qe.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [Ie, !ne && (0, Qe.jsx)(Gs, {
              categories: pe,
              selectedCategory: We,
              onSelect: ve
            })]
          }), Oe]
        })]
      })
    }));

    function Bs(ee) {
      var Pe;
      return null !== (Pe = (0, Uy.d)(ee)) && void 0 !== Pe ? Pe : ""
    }

    function Cs(ee, Pe, Ne) {
      let {
        publicLobby: Me,
        shownInGame: qe
      } = Pe;
      const ye = ee.toLowerCase(),
        Ye = (0, wy.creativeItemIds)(),
        te = ee => {
          var Pe;
          const ye = Ye[ee];
          return !(0, wy.itemIsDisabled)(ye, Me, null === (Pe = qe[Bs(ye)]) || void 0 === Pe || Pe, Ne)
        };
      if ("" === ye) return Ye.map(((ee, Pe) => Pe)).filter((ee => !(0, wy.showOnlyInCreativeSearch)(Ye[ee]))).filter(te);
      const le = function(ee, Pe) {
        const Ne = [],
          Me = [],
          qe = [];
        for (const [ye, Ye] of ee.entries()) Ye === Pe ? Ne.push(ye) : Es(Ye, Pe) ? Me.push(ye) : Ye.includes(Pe) && qe.push(ye);
        return [...Ne, ...Me, ...qe]
      }(Ye.map((ee => Bs(ee).toLowerCase())), ye);
      for (const [se, Qe] of(0, wy.creativeAltNames)())
        for (const ee of Qe)
          if (ee.toLowerCase().includes(ye)) {
            const ee = Ye.indexOf(se);
            le.includes(ee) || le.push(ee)
          } return le.filter(te)
    }
    var fs = Ne(38907);

    function Is(ee) {
      return ee > LP.f
    }

    function is(ee) {
      const Pe = ee / 2,
        Ne = [];
      for (let Me = 0; Me < Pe / 6; Me++)
        for (let ee = 0; ee < 12; ee++) {
          const qe = ee < 6 ? 0 : Pe;
          Ne.push(qe + 6 * Me + ee % 6)
        }
      return Ne
    }

    function Os(ee) {
      let {
        numSlots: Pe,
        renderSlot: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ze.D)(), ye = (0, qe.useRef)(null);
      var Ye;
      return Ye = ye, (0, qe.useLayoutEffect)((() => {
        var ee;
        const Pe = null === (ee = Ye.current) || void 0 === ee ? void 0 : ee.closest(".InvenBody");
        if (!Pe) return;
        const Ne = () => {
          Pe.style.zoom = "";
          const ee = parseFloat(getComputedStyle(document.documentElement).fontSize),
            Ne = window.innerWidth - 2 * ee,
            Me = Pe.getBoundingClientRect().width;
          Me > Ne && (Pe.style.zoom = "" + Ne / Me)
        };
        return Ne(), window.addEventListener("resize", Ne), () => {
          window.removeEventListener("resize", Ne), Pe.style.zoom = ""
        }
      }), [Ye]), (0, Qe.jsxs)("div", {
        ref: ye,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, Qe.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Me("doubleChest:title")
        }), (0, Qe.jsx)("div", {
          className: "GridItemSlots",
          children: is(Pe).map((ee => Ne(ee)))
        })]
      })
    }

    function cs(ee) {
      let {
        jP: Pe,
        initialPasskey: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ze.D)(), [ye, Ye] = (0, qe.useState)(Ne), [te, le] = (0, qe.useState)(Ne);
      (0, qe.useEffect)((() => {
        Ye(Ne), le(Ne)
      }), [...Pe]);
      return (0, Qe.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, Qe.jsx)("div", {
          className: "SmallTextBold",
          children: Me("ironChest:currentPasskey", {
            currentPasskey: ye.join("")
          })
        }), (0, Qe.jsx)(al, {
          className: "IronChestPasskeyEditor",
          XY: te,
          onPasskeyUpdated: le,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            me.gameBridge.send("changeIronChestPasskey", {
              pos: [...Pe],
              XY: [...te]
            }), Ye([...te])
          }
        })]
      })
    }

    function as(ee, Pe) {
      return "Iron" === ee.type && ee.ironChest.ownerDbId === Pe
    }

    function bs(ee) {
      let {
        variation: Pe,
        canCraft: Ne,
        show: Me,
        creativeMounted: qe,
        specialItemRef: ye,
        draggedInfo: te,
        getSetHovering: le,
        getPointerDownForIdx: se,
        getPointerUpForIdx: xe,
        enchantingTablePosition: Re,
        enchantingTableBlockName: Le,
        selectedCraftable: me,
        dispatchSelectedCraftable: he,
        creativeScrollDiv: ue,
        creativeSearchVal: He,
        setCreativeSearchVal: de,
        creativeCategory: Ve,
        setCreativeCategory: Fe,
        onCraft: Se
      } = ee;
      const {
        userContext: je
      } = (0, Xe.d)(), {
        t: Ke
      } = (0, Ze.D)(), ze = (0, ie.i)("inventory", (ee => ee.chest)), We = (0, ie.i)("inventory", (ee => ee.player.length)), ke = (0, ie.i)("inventory", (ee => ee.creative));
      if (0 === We) return null;
      let De, Je;
      const ve = ee => {
          const Pe = We + ee;
          return (0, Qe.jsx)(NP, {
            idx: Pe,
            draggedInfo: te,
            specialItemInfo: ye.current,
            setHovered: le(Pe),
            pointerDown: se(Pe),
            pointerUp: xe(Pe)
          }, Pe)
        },
        pe = ze ? (0, fs.c)(ze.type) : null;
      if (pe) De = Ye()("InvenLeftSideChestCustom", pe.className), Je = (0, Qe.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: pe.render({
          jP: ze.pos,
          renderSlot: ve
        })
      });
      else if (ze) {
        const ee = ze.pos,
          Pe = "Iron" === ze.type || "Moonstone" === ze.type ? ze.type : "Standard";
        De = `InvenLeftSideChest${Pe}`;
        const Ne = Is(ze.numSlots);
        Je = (0, Qe.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [as(ze, je.whamm) && (0, Qe.jsx)(cs, {
            jP: ee,
            initialPasskey: ze.ironChest.XY
          }), Ne && (0, Qe.jsx)(Os, {
            numSlots: ze.numSlots,
            renderSlot: ve
          }), !Ne && (0, Qe.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, Qe.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: Ke("Moonstone" === Pe ? "item:moonstoneChest" : "Iron" === Pe ? "item:ironChest" : "item:chest")
            }), (0, Qe.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(ze.numSlots).fill(0).map(((ee, Pe) => ve(Pe)))
            })]
          })]
        })
      } else if (!ke || Pe && Ne)
        if (Ne && "Enchanting Table" === Pe) De = `InvenLeftSide${(null!==Le&&void 0!==Le?Le:"").replace(/ /gi,"")}`, Je = (0, Qe.jsx)(qs, {
          specialItemInfo: ye.current,
          setHovered: le,
          pointerDown: se(Oe),
          pointerUp: xe(Oe),
          enchantingTablePosition: Re,
          enchantingTableBlockName: Le
        });
        else if (Ne && "Salvaging Table" === Pe) De = "InvenLeftSideSalvagingTable", Je = (0, Qe.jsx)(Ys, {
        specialItemInfo: ye.current,
        setSpecialItemInfo: ee => {
          ye.current = ee
        },
        setHovered: le,
        pointerDown: se(Oe),
        pointerUp: xe(Oe)
      });
      else {
        if (!Ne) return null;
        De = `InvenLeftSide${(null!==Pe&&void 0!==Pe?Pe:"HandCrafting").replace(/ /gi,"")}`, Je = (0, Qe.jsx)(As, {
          show: Me,
          onCraft: Se,
          craftingStation: Pe,
          selectedCraftable: me,
          dispatchSelectedCraftable: he,
          setHovered: le()
        })
      } else De = "InvenLeftSideCreative", Je = qe ? (0, Qe.jsx)(rs, {
        creativeScrollDiv: ue,
        playerInvenNumSlots: We,
        getSetHoveringForIdx: le,
        getPointerDownForIdx: se,
        getPointerUpForIdx: xe,
        creativeSearchVal: He,
        setCreativeSearchVal: de,
        creativeCategory: Ve,
        setCreativeCategory: Fe,
        show: Me
      }) : null;
      const Ae = !!ze || Ne && !!Pe;
      return (0, Qe.jsx)(Vq.e, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${De}`,
        "data-pad-inventory-start": Ae ? "" : void 0,
        children: Je
      })
    }
    var eQ = Ne(746),
      PQ = Ne(23959),
      NQ = Ne(23964),
      MQ = Ne(23970);
    const qQ = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: Ne(23978)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: NQ
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: MQ
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: Ne(23982)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: PQ
      }
    };

    function yQ(ee) {
      const {
        sprite: Pe,
        image: Ne
      } = qQ[ee];
      return Kl(Pe, Sl.f.ITEM, Ne)
    }

    function YQ(ee) {
      let {
        draggedInfo: Pe,
        specialItemInfo: Ne,
        craftFlyAnims: Me,
        getSetHovering: qe,
        getPointerDownForIdx: ye,
        getPointerUpForIdx: Ye,
        variation: te,
        canCraft: le,
        isNewSlot: se
      } = ee;
      const xe = (0, ie.i)("inventory", (ee => ee.player.length));
      return 0 === xe ? null : (0, Qe.jsxs)(Vq.e, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, Qe.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(eQ.b.length).fill(0).map(((ee, Re) => {
            const Le = xe - eQ.b.length + Re;
            return (0, Qe.jsx)(NP, {
              idx: Le,
              draggedInfo: Pe,
              specialItemInfo: Ne,
              craftFlyHoldbackInfo: sP(Me, Le),
              setHovered: qe(Le),
              pointerDown: ye(Le),
              pointerUp: Ye(Le),
              defaultIconB64: yQ(eQ.b[Re]),
              variation: le ? te : void 0,
              showNewDot: se(Le)
            }, Le)
          }))
        }), (0, Qe.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(xe - 10 - eQ.b.length).fill(0).map(((ee, Re) => {
            const Le = xe - eQ.b.length - Re - 1;
            return (0, Qe.jsx)(NP, {
              idx: Le,
              draggedInfo: Pe,
              specialItemInfo: Ne,
              craftFlyHoldbackInfo: sP(Me, Le),
              setHovered: qe(Le),
              pointerDown: ye(Le),
              pointerUp: Ye(Le),
              variation: le ? te : void 0,
              showNewDot: se(Le)
            }, Le)
          }))
        })]
      })
    }
    var tQ = Ne(3377),
      lQ = Ne(3362),
      sQ = Ne(5928);
    const QQ = ["Unable to create vertex buffer"];
    let xQ = {};
    (0, lQ.onGameReset)((() => {
      xQ = {}
    }));
    var RQ = Ne(42137);

    function LQ(ee) {
      const {
        e: Pe,
        idx: Ne
      } = ee, Me = (0, ce.i)(ee.readInventory(), Ne), qe = (0, ce.n)(Pe); - 1 === Ne ? function(ee, Pe) {
        const {
          draggedInfoRef: Ne,
          removeItem: Me,
          removeDraggedInfoRef: qe,
          close: ye
        } = ee;
        if (Ne.current) {
          const ee = Pe && Ne.current.amount || 1;
          Me(Ne.current.idx, ee, !0) && (Ne.current.amount -= ee, Ne.current.amount <= 0 && qe())
        } else Pe && ye()
      }(ee, qe) : Ne === Oe ? function(ee, Pe) {
        const {
          e: Ne,
          draggedInfoRef: Me,
          specialItemRef: qe,
          moveAmtIntoSlot: ye,
          removeDraggedInfoRef: Ye
        } = ee;
        if ((0, ce.z)(Ne) && qe.current) qe.current = null;
        else if (Me.current && qe.current && (Me.current.idx === qe.current.idx || (0, RQ.c)(Me.current, qe.current)) && Me.current.amount > 0 && qe.current.amount > 0 && qe.current.amount < Ol.d.maxItemStackSize)
          if (Me.current.idx === qe.current.idx) {
            if (Pe) {
              const ee = Math.min(Me.current.amount, Ol.d.maxItemStackSize - qe.current.amount);
              qe.current.amount += ee, Me.current.amount -= ee
            } else Me.current.amount--, qe.current.amount++;
            Me.current.amount <= 0 && Ye()
          } else if (Pe) {
          const ee = Math.min(Me.current.amount, Ol.d.maxItemStackSize - qe.current.amount);
          ye(qe.current.idx, ee) && (qe.current.amount += ee)
        } else {
          ye(qe.current.idx, 1) && qe.current.amount++
        } else if (Me.current && !qe.current && !Pe && Me.current.amount > 0) Me.current.amount--, qe.current = {
          idx: Me.current.idx,
          name: Me.current.name,
          attributes: Me.current.attributes,
          amount: 1
        }, Me.current.amount <= 0 && Ye();
        else {
          const ee = Me.current;
          Me.current = qe.current, qe.current = ee
        }
      }(ee, qe) : (0, ce.z)(Pe) ? function(ee, Pe) {
        var Ne, Me;
        const {
          idx: qe,
          draggedInfoRef: ye,
          specialItemRef: Ye,
          canCraft: te,
          variation: le,
          swapSlots: se,
          moveIntoSlots: Qe
        } = ee;
        if (!Pe) return;
        let xe = Pe.amount;
        qe === (null === (Ne = ye.current) || void 0 === Ne ? void 0 : Ne.idx) && (xe = ye.current.amount <= 0 ? 0 : Pe.amount - ye.current.amount);
        qe === (null === (Me = Ye.current) || void 0 === Me ? void 0 : Me.idx) && (xe = Ye.current.amount <= 0 ? 0 : Pe.amount - Ye.current.amount);
        if (0 === xe) return;
        const Re = ee.readInventory(),
          Le = Re.player.length,
          me = Re.chest,
          he = Le - eQ.b.length,
          ue = () => {
            if (!(0, ae.j)()) return void Qe(10, he, qe, xe);
            const ee = ee => {
              const Ne = (0, ce.i)(Re, ee);
              return Ne ? {
                amount: Ne.amount,
                stacksWithMoved: (0, RQ.c)(Ne, Pe)
              } : null
            };
            for (const Pe of ((ee, Pe, Ne, Me, qe) => {
                const ye = [];
                let Ye = Me;
                if (null !== Me) {
                  let te = 0;
                  for (let Me = Pe; Me < Ne; Me++) {
                    const Pe = ee(Me);
                    null !== Pe && void 0 !== Pe && Pe.stacksWithMoved && null !== Pe.amount && Pe.amount > 0 && (te += Math.max(0, qe - Pe.amount))
                  }
                  const le = Math.min(Me, te);
                  if (le > 0 && (ye.push({
                      start: Pe,
                      end: Ne,
                      amount: le
                    }), Ye = Me - le), Ye <= 0) return ye
                }
                for (let te = Ne - 1; te >= Pe; te--)
                  if (null === ee(te)) {
                    ye.push({
                      start: te,
                      end: te + 1,
                      amount: Ye
                    });
                    break
                  } return ye
              })(ee, 10, he, xe, Ol.d.maxItemStackSize)) Qe(Pe.start, Pe.end, qe, Pe.amount)
          };
        if (!te || "Enchanting Table" !== le && "Salvaging Table" !== le) {
          const Ne = (0, Ce.xb)(Pe.name),
            Me = Ne ? (0, Ce.vb)(Ne) : null;
          if (!eQ.b.includes(Ne) || qe !== Me && (0, ce.j)(Re, ee.itemInfo, Me, qe))
            if (me) {
              const [ee, Pe] = (0, ce.w)(Re, qe);
              Qe(ee, Pe, qe, xe)
            } else Re.creative ? qe < 10 ? ue() : qe < Le ? Qe(0, 10, qe, xe) : Qe(0, Le - eQ.b.length, qe, null !== Pe.amount ? Ol.d.maxItemStackSize : null) : qe < 10 ? ue() : Qe(0, 10, qe, xe);
          else qe < Le - eQ.b.length || qe >= Le ? se(Me, qe) : (Qe(0, Le - eQ.b.length, Me, xe), Gl.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else Ye.current = {
          idx: qe,
          name: Pe.name,
          attributes: Pe.attributes,
          amount: null !== Pe.amount ? xe : 0
        }
      }(ee, Me) : ee.draggedInfoRef.current ? function(ee, Pe, Ne, Me) {
        const {
          draggedInfoRef: qe,
          specialItemRef: ye,
          moveAmtIntoSlot: Ye,
          swapSlots: te,
          removeItem: le,
          removeDraggedInfoRef: se
        } = ee, Qe = ee.readInventory(), xe = qe.current.idx;
        if (Ne && (Pe === xe || (0, RQ.c)(qe.current, Ne)) && qe.current.amount > 0 && (0, ce.c)(Ne) > 0 && (Ne.amount < Ol.d.maxItemStackSize || Pe === xe)) Me ? Ne.amount + qe.current.amount <= Ol.d.maxItemStackSize || Pe === xe ? Ye(Pe, qe.current.amount) : Ye(Pe, Ol.d.maxItemStackSize - Ne.amount) : Ye(Pe, 1);
        else if (qe.current.amount > 0 && !Ne) Ye(Pe, Me ? qe.current.amount : 1);
        else if (Me || Ne || 0 === qe.current.amount)
          if (Qe.creative && !Qe.chest && Pe >= Qe.player.length) {
            const ee = 0 === qe.current.amount ? 1 : qe.current.amount;
            le(qe.current.idx, ee, !1) && se()
          } else {
            var Re;
            const Ne = (null === (Re = ye.current) || void 0 === Re ? void 0 : Re.idx) === Pe;
            if (te(Pe, qe.current.idx)) {
              const Me = ee.readInventory(),
                Ye = (0, ce.i)(Me, xe),
                te = !Me.chest && Me.creative && qe.current.idx >= Me.player.length;
              if (Ye && qe.current.idx !== Pe && !te) {
                let ee = (0, ce.c)(Ye);
                Ne && (ee -= ye.current.amount), qe.current = Ne && 0 === ee ? null : {
                  idx: qe.current.idx,
                  name: Ye.name,
                  attributes: Ye.attributes,
                  amount: ee
                }
              } else se()
            }
          }
        else Ye(Pe, 1)
      }(ee, Ne, Me, qe) : function(ee, Pe, Ne, Me) {
        var qe;
        const {
          draggedInfoRef: ye,
          specialItemRef: Ye
        } = ee;
        if (!Ne) return;
        let te = (0, ce.c)(Ne);
        const le = (null === (qe = Ye.current) || void 0 === qe ? void 0 : qe.idx) === Pe;
        le && (te -= Ye.current.amount);
        Me || (te = Math.ceil(te / 2));
        ye.current = le && 0 === te ? null : {
          idx: Pe,
          name: Ne.name,
          attributes: Ne.attributes,
          amount: te
        }
      }(ee, Ne, Me, qe)
    }

    function mQ(ee, Pe, Ne) {
      return Math.round((Pe + ee) * Ne) / Ne - Pe
    }
    const hQ = new WeakMap;

    function uQ(ee) {
      const Pe = window.devicePixelRatio || 1,
        Ne = hQ.get(ee);
      if (Ne && Ne.pixelRatio === Pe && Ne.width === window.innerWidth && Ne.height === window.innerHeight) return Ne;
      let Me = 0,
        qe = 0;
      const ye = ee.offsetParent;
      if (ye) {
        const ee = ye.getBoundingClientRect();
        Me = ee.left + ye.clientLeft, qe = ee.top + ye.clientTop
      }
      const Ye = {
        left: Me,
        top: qe,
        pixelRatio: Pe,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, HP.Z)(document)
      };
      return hQ.set(ee, Ye), Ye
    }

    function HQ(ee, Pe, Ne) {
      const {
        left: Me,
        top: qe,
        pixelRatio: ye
      } = uQ(ee);
      return `translate(${mQ(Pe,Me,ye)}px, ${mQ(Ne,qe,ye)}px)`
    }

    function XQ(ee) {
      const {
        halfRem: Pe
      } = uQ(ee);
      return HQ(ee, Pe, Pe)
    }

    function dQ(ee, Pe) {
      return !!Pe && Pe.name === ee.name
    }

    function VQ(ee) {
      return (0, qe.useMemo)((() => {
        const Pe = new Map;
        return function() {
          let Ne = Pe.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === Ne && (Ne = ee(...arguments), Pe.set(arguments.length <= 0 ? void 0 : arguments[0], Ne)), Ne
        }
      }), [ee])
    }
    var FQ = Ne(7832);

    function SQ(ee, Pe, Ne) {
      let Me = 0,
        qe = null;
      const ye = () => {
        const Ne = ee.slice(Me, Me + 12);
        return Me += Ne.length, Pe(Ne) && Me < ee.length
      };
      if (!ye()) return null;
      const Ye = () => {
        qe = function(ee) {
          let Pe = !1;
          const Ne = (0, FQ.x)((() => {
            Ne(), queueMicrotask((() => {
              Pe || ee()
            }))
          }));
          return () => {
            Pe = !0, Ne()
          }
        }((() => {
          qe = null;
          let ee = !1;
          try {
            ee = ye()
          } finally {
            ee ? Ye() : Ne()
          }
        }))
      };
      return Ye(), {
        cancel: () => {
          var ee;
          null === (ee = qe) || void 0 === ee || ee(), qe = null
        }
      }
    }

    function ZQ(ee, Pe) {
      return Math.hypot(ee.x - Pe.x, ee.y - Pe.y) <= 24
    }

    function jQ(ee, Pe) {
      const Ne = ee.player.length;
      return !(Pe < 0) && (Pe < Ne ? Pe < Ne - eQ.b.length : !!ee.chest && Pe < Ne + ee.chest.numSlots)
    }

    function KQ(ee, Pe, Ne) {
      var Me, qe;
      const ye = (0, ce.i)(ee, Pe.idx);
      if (!ye || null === ye.amount || Pe.amount <= 0 || !jQ(ee, Pe.idx)) return null;
      const Ye = ee.player.length,
        te = !!(0, fs.c)(null !== (Me = null === (qe = ee.chest) || void 0 === qe ? void 0 : qe.type) && void 0 !== Me ? Me : null);
      if (Pe.idx >= Ye && te) return null;
      let le = Ol.d.maxItemStackSize - ye.amount;
      const se = function(ee) {
          var Pe, Ne;
          const Me = [],
            qe = ee.player.length + (null !== (Pe = null === (Ne = ee.chest) || void 0 === Ne ? void 0 : Ne.numSlots) && void 0 !== Pe ? Pe : 0);
          for (let ye = 0; ye < qe; ye++) jQ(ee, ye) && Me.push(ye);
          return Me
        }(ee).flatMap((Me => {
          const qe = (0, ce.i)(ee, Me),
            le = Me >= Ye;
          return Me !== Pe.idx && Me !== (null === Ne || void 0 === Ne ? void 0 : Ne.idx) && !(te && le) && !!qe && null !== qe.amount && qe.amount > 0 && (0, RQ.c)(qe, ye) ? [{
            idx: Me,
            amount: qe.amount
          }] : []
        })),
        Qe = ee => ee >= Ol.d.maxItemStackSize ? 1 : 0;
      se.sort(((ee, Pe) => Qe(ee.amount) - Qe(Pe.amount)));
      const xe = [];
      for (const Le of se) {
        if (le <= 0) break;
        const ee = Math.min(Le.amount, le);
        xe.push({
          from: Le.idx,
          amount: ee
        }), le -= ee
      }
      if (0 === xe.length) return null;
      const Re = (null === Ne || void 0 === Ne ? void 0 : Ne.idx) === Pe.idx ? Ne.amount : 0;
      return {
        moves: xe,
        heldBase: ye.amount - Re
      }
    }

    function zQ(ee, Pe, Ne, Me) {
      if (Pe.amount <= 0 || Ne === (null === Me || void 0 === Me ? void 0 : Me.idx) || !jQ(ee, Ne) || function(ee, Pe) {
          return ee.creative && !ee.chest && Pe >= ee.player.length
        }(ee, Pe.idx)) return null;
      const qe = (0, ce.i)(ee, Ne);
      var ye;
      if (Ne === Pe.idx) return Ol.d.maxItemStackSize - (qe ? (null !== (ye = qe.amount) && void 0 !== ye ? ye : 0) - Pe.amount : 0);
      if (!qe) return Ol.d.maxItemStackSize;
      if (null === qe.amount || !(0, RQ.c)(qe, Pe)) return null;
      const Ye = Ol.d.maxItemStackSize - qe.amount;
      return Ye > 0 ? Ye : null
    }
    const WQ = "data-spread-amount";

    function kQ() {
      return me.gameBridge.latest("inventory")
    }
    const DQ = new WeakSet;

    function JQ(ee, Pe, Ne) {
      if (!dQ(ee, Pe)) return null;
      const Me = Pe.amount - ((null === Ne || void 0 === Ne ? void 0 : Ne.idx) === ee.idx ? Ne.amount : 0);
      return function(ee) {
        return DQ.has(ee)
      }(ee) && Me < ee.amount ? Me > 0 ? Me : null : Pe.amount < ee.amount ? null : ee.amount
    }

    function vQ(ee) {
      return "mouse" === ee.pointerType && void 0 !== ee.pointerId && !(0, ce.z)(ee)
    }

    function pQ(ee) {
      return document.querySelectorAll(`[data-inven-idx="${ee}"]`)
    }

    function AQ(ee) {
      for (const Pe of ee) pQ(Pe).forEach((ee => {
        ee.removeAttribute(WQ)
      }))
    }

    function nQ(ee) {
      const {
        show: Pe
      } = ee, Ne = (0, qe.useRef)(ee);
      Ne.current = ee;
      const Me = (0, qe.useRef)(null),
        ye = (0, qe.useRef)(null),
        Ye = (0, qe.useRef)(null),
        te = (0, qe.useRef)(function() {
          let ee = null;
          return {
            bx: Pe => {
              ee = {
                ...Pe,
                lifted: !1
              }
            },
            lift: (Pe, Ne, Me, qe) => {
              var ye;
              (null === (ye = ee) || void 0 === ye ? void 0 : ye.pointerId) === Pe && (qe === ee.idx && ZQ(ee, {
                x: Ne,
                y: Me
              }) ? ee.lifted = !0 : ee = null)
            },
            take: Pe => {
              const Ne = ee;
              if (ee = null, null === Ne || void 0 === Ne || !Ne.lifted || Ne.idx !== Pe.idx) return !1;
              const Me = Pe.timeStamp - Ne.timeStamp;
              return Me >= 0 && Me <= 400 && ZQ(Ne, Pe)
            },
            forget: () => {
              ee = null
            }
          }
        }()),
        le = (0, qe.useRef)([]),
        se = (0, qe.useRef)(null),
        Qe = (0, qe.useRef)(null),
        xe = (ee, Pe) => function(ee, Pe, Ne, Me, qe) {
          if (0 === Ne.length) return [];
          const ye = "even" === Me ? Math.floor(Pe.amount / Ne.length) : 1;
          return Ne.map((Ne => {
            var Me;
            return {
              idx: Ne,
              amount: Math.min(ye, null !== (Me = zQ(ee, Pe, Ne, qe)) && void 0 !== Me ? Me : 0)
            }
          })).filter((ee => ee.amount > 0))
        }(kQ(), Pe, ee.slots, ee.mode, Ne.current.specialItemRef.current),
        Re = (0, qe.useCallback)((() => {
          var ee;
          const Pe = ye.current;
          return ye.current = null, null === (ee = Ye.current) || void 0 === ee || ee.remove(), Ye.current = null, AQ(le.current), le.current = [], Pe
        }), []),
        Le = () => {
          Qe.current = null
        },
        he = (0, qe.useCallback)((() => {
          var ee;
          null === (ee = Qe.current) || void 0 === ee || ee.cancel(), Qe.current = null
        }), []),
        ue = () => {
          const ee = Re();
          null !== ee && void 0 !== ee && ee.touch && (se.current = ee.pointerId);
          const {
            draggedInfoRef: Pe,
            click: Me,
            itemsMoveable: qe,
            moveAmtIntoSlot: ye,
            rerender: Ye
          } = Ne.current, te = Pe.current;
          if (!ee || !te || !qe) return;
          if (1 === ee.slots.length) return void Me(ee.press, ee.slots[0]);
          const le = xe(ee, te).sort(((ee, Pe) => Number(ee.idx === te.idx) - Number(Pe.idx === te.idx)));
          Qe.current = SQ(le, (ee => {
            if (Pe.current !== te || !Ne.current.itemsMoveable) return !1;
            for (const Ne of ee) Pe.current && ye(Ne.idx, Ne.amount);
            return Ye(), Pe.current === te
          }), Le)
        },
        He = ee => {
          ye.current = ee;
          const Pe = ee => {
              var Pe;
              const Me = ye.current;
              if (!Me || ee.pointerId !== Me.pointerId || (0, Rs.o)(ee)) return;
              if (0 === (ee.buttons & (0 === Me.button ? 1 : 2))) return void ue();
              const {
                draggedInfoRef: qe,
                specialItemRef: Ye
              } = Ne.current, te = qe.current, se = null === (Pe = document.elementFromPoint(ee.clientX, ee.clientY)) || void 0 === Pe ? void 0 : Pe.closest("[data-inven-idx]"), Qe = se ? parseInt(se.getAttribute("data-inven-idx")) : NaN;
              te && !Number.isNaN(Qe) && function(ee, Pe, Ne, Me, qe) {
                return !Ne.includes(Me) && Ne.length < Pe.amount && null !== zQ(ee, Pe, Me, qe)
              }(kQ(), te, Me.slots, Qe, Ye.current) && (Me.slots.push(Qe), (ee => {
                AQ(le.current);
                const Pe = Ne.current.draggedInfoRef.current,
                  Me = Pe && ee.slots.length >= 2 ? xe(ee, Pe) : [];
                for (const Ne of Me) pQ(Ne.idx).forEach((ee => {
                  ee.setAttribute(WQ, String(Ne.amount))
                }));
                le.current = Me.map((ee => ee.idx))
              })(Me))
            },
            Me = ee => {
              const Pe = ye.current;
              ee.pointerId === (null === Pe || void 0 === Pe ? void 0 : Pe.pointerId) && (Pe.touch && "pointercancel" === ee.type ? Re() : ue())
            },
            qe = () => {
              var ee;
              if (null !== (ee = ye.current) && void 0 !== ee && ee.touch) return se.current = ye.current.pointerId, void Re();
              ue()
            },
            te = ee => {
              ee.preventDefault()
            };
          document.addEventListener("pointermove", Pe, !0), document.addEventListener("pointerup", Me, !0), document.addEventListener("pointercancel", Me, !0), document.addEventListener("dragstart", te, !0), window.addEventListener("blur", qe), Ye.current = {
            remove: () => {
              document.removeEventListener("pointermove", Pe, !0), document.removeEventListener("pointerup", Me, !0), document.removeEventListener("pointercancel", Me, !0), document.removeEventListener("dragstart", te, !0), window.removeEventListener("blur", qe)
            }
          }
        },
        Xe = ee => {
          var Pe, Me;
          const {
            draggedInfoRef: qe,
            specialItemRef: ye,
            rerender: Ye
          } = Ne.current, te = qe.current;
          if (!te || te.idx !== ee) return !1;
          const le = KQ(kQ(), te, ye.current);
          if (!le) return !1;
          let se = 0;
          const xe = (null !== (Pe = null === (Me = (0, ce.i)(kQ(), ee)) || void 0 === Me ? void 0 : Me.amount) && void 0 !== Pe ? Pe : 0) - le.heldBase;
          return Qe.current = SQ(le.moves, (Pe => {
            if (qe.current !== te || !Ne.current.itemsMoveable) return !1;
            const Me = se;
            for (const Ne of Pe) ye = ee, Qe = Ne.from, Re = Ne.amount, me.gameBridge.send("moveInventoryItem", {
              from: Qe,
              to: ye,
              amount: Re
            }) && (se += Ne.amount);
            var ye, Qe, Re, Le, he;
            se > Me && (te.amount = (null !== (Le = null === (he = (0, ce.i)(kQ(), ee)) || void 0 === he ? void 0 : he.amount) && void 0 !== Le ? Le : le.heldBase + se) - xe, DQ.add(te), Ye());
            return se > Me
          }), Le), se > 0
        },
        de = (ee, Pe) => !!Xe(Pe) && (se.current = ee.pointerId, !0),
        Ve = (ee, Pe) => {
          var qe;
          const {
            draggedInfoRef: Ye,
            specialItemRef: le,
            click: xe
          } = Ne.current, Re = function(ee) {
            return (0, ce.r)(ee) && void 0 !== ee.pointerId && !(0, ce.z)(ee)
          }(ee);
          if (se.current = null, Qe.current && (vQ(ee) || Re)) return void(Re && (se.current = ee.pointerId));
          if (!vQ(ee) && !Re || Pe < 0 || ye.current) return Me.current = null, te.current.forget(), void xe(ee, Pe);
          const Le = Me.current;
          Me.current = null;
          const me = Re && 0 === ee.button ? {
              pointerId: ee.pointerId,
              idx: Pe,
              x: ee.clientX,
              y: ee.clientY,
              timeStamp: ee.timeStamp
            } : null,
            he = null !== me && te.current.take(me);
          if (me || te.current.forget(), !Re && 0 === ee.button && (null === Le || void 0 === Le ? void 0 : Le.idx) === Pe && ee.timeStamp - Le.timeStamp <= 500 && Xe(Pe)) return;
          const ue = Ye.current;
          if (he && (null === ue || void 0 === ue ? void 0 : ue.idx) === Pe && de(ee, Pe)) return;
          if (ue && (Re ? 0 === ee.button : 0 === ee.button || 2 === ee.button) && null !== zQ(kQ(), ue, Pe, le.current)) return void He({
            pointerId: ee.pointerId,
            button: ee.button,
            mode: 0 === ee.button ? "even" : "one",
            slots: [Pe],
            press: ee,
            touch: Re
          });
          xe(ee, Pe);
          const Ve = !ue && (null === (qe = Ye.current) || void 0 === qe ? void 0 : qe.idx) === Pe;
          if (!Re && Ve && 0 === ee.button && (Me.current = {
              idx: Pe,
              timeStamp: ee.timeStamp
            }), me && Ve) {
            if (he && de(ee, Pe)) return;
            te.current.bx(me)
          }
        },
        Fe = (0, qe.useRef)(Ve);
      Fe.current = Ve;
      const Se = (0, qe.useCallback)(((ee, Pe) => {
        Fe.current(ee, Pe)
      }), []);
      (0, qe.useEffect)((() => {
        if (!Pe) return;
        const ee = te.current,
          Ne = Pe => {
            var Ne;
            const Me = null === (Ne = document.elementFromPoint(Pe.clientX, Pe.clientY)) || void 0 === Ne ? void 0 : Ne.closest("[data-inven-idx]");
            ee.lift(Pe.pointerId, Pe.clientX, Pe.clientY, Me ? parseInt(Me.getAttribute("data-inven-idx")) : NaN)
          },
          Me = () => {
            ee.forget()
          };
        return document.addEventListener("pointerup", Ne, !0), document.addEventListener("pointercancel", Me, !0), () => {
          document.removeEventListener("pointerup", Ne, !0), document.removeEventListener("pointercancel", Me, !0)
        }
      }), [Pe]), (0, qe.useEffect)((() => (Pe || (Re(), he(), Me.current = null, te.current.forget()), () => {
        Re(), he()
      })), [Pe, Re, he]);
      const Ze = (0, qe.useCallback)((() => null !== ye.current || null !== Qe.current), []),
        je = (0, qe.useCallback)((ee => se.current === ee), []);
      return {
        slotPress: Se,
        spreadPending: Ze,
        consumeSpreadRelease: (0, qe.useCallback)((ee => {
          const Pe = se.current === ee;
          return Pe && (se.current = null), Pe
        }), []),
        touchPressConsumed: je
      }
    }

    function UQ() {
      return me.gameBridge.latest("inventory")
    }

    function wQ(ee, Pe, Ne) {
      return me.gameBridge.send("removeInventoryItem", {
        slot: ee,
        amount: Pe,
        drop: Ne
      })
    }

    function EQ(ee) {
      return (0, ce.h)(ee, me.gameBridge.latest("itemInfo"), me.gameBridge.latest("stationItems").enchantable)
    }

    function TQ(ee) {
      let {
        show: Pe,
        close: Ne,
        canCraft: Me,
        variation: ye,
        inventoryItemsMoveable: Ye,
        setCraftFlyAnims: te
      } = ee;
      (0, ie.m)("itemInfo");
      const [le, se] = (0, qe.useState)(null), [Qe, xe] = (0, qe.useState)(null), [Re, Le] = (0, qe.useState)(!1), he = (0, qe.useRef)(null), ue = (0, qe.useRef)(null), He = (0, qe.useRef)(null), Xe = (0, qe.useRef)(null), [de, Ve] = (0, qe.useReducer)((ee => ee + 1), 0), Fe = (0, qe.useCallback)((() => {
        Pe && Ve()
      }), [Pe, Ve]), Se = (0, qe.useCallback)((() => {
        ue.current = null, Te.current = null, Fe()
      }), [Fe]), Ze = (0, qe.useCallback)(((ee, Pe) => {
        te((Ne => Ne.map((Ne => "ingredient" === Ne.kind ? Ne : Ne.el === ee ? {
          ...Ne,
          el: Pe,
          to: (0, ce.g)(Pe)
        } : Ne.el === Pe ? {
          ...Ne,
          el: ee,
          to: (0, ce.g)(ee)
        } : Ne))))
      }), [te]), je = (0, qe.useCallback)(((ee, Pe) => {
        const Ne = Ge.current;
        if (Ne.x = ee, Ne.y = Pe, he.current) !re.current.isTouch || re.current.itemBeingDragged && !Te.current ? (he.current.style.transform = HQ(he.current, Ne.x, Ne.y), Le(re.current.isTouch && !Te.current)) : (he.current.style.transform = XQ(he.current), Le(!0));
        else if (Xe.current) {
          const Ne = Xe.current;
          let Me = ee + 10,
            qe = Pe + 10;
          const ye = Ne.offsetWidth,
            Ye = Ne.offsetHeight;
          Me + ye > window.innerWidth && (Me = ee - ye - 10), qe + Ye > window.innerHeight && (qe = Pe - Ye - 10), Me < 0 && (Me = 0), qe < 0 && (qe = 0), Xe.current.style.transform = `translate(${Me}px, ${qe}px)`
        }
      }), []), Ke = (0, qe.useCallback)((ee => (Pe, Ne, Me) => {
        if (se(Pe && void 0 !== ee ? ee : null), Pe) {
          if (void 0 === ee && !Ne) return void
          function(ee, Pe) {
            const Ne = new Date;
            console.error(`${Ne.getUTCHours()}:${Ne.getUTCMinutes()}:${Ne.getUTCSeconds()}`, ee, Pe, null === Pe || void 0 === Pe ? void 0 : Pe.stack), QQ.includes(null === Pe || void 0 === Pe ? void 0 : Pe.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, tQ.d)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${Pe.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, sQ.logError)("warning", `${ee}\n ${Pe} "\n" ${null===Pe||void 0===Pe?void 0:Pe.stack}`);
            const Me = ee + Pe + (null === Pe || void 0 === Pe ? void 0 : Pe.stack);
            Me in xQ || ((0, sQ.logError)("error", `${ee}\n ${Pe} "\n" ${null===Pe||void 0===Pe?void 0:Pe.stack}`), xQ[Me] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== ee) {
            var qe;
            const Pe = UQ();
            let Ne;
            if (Ne = ee === Oe ? He.current ? (0, ce.i)(Pe, He.current.idx) : null : (0, ce.i)(Pe, ee), !Ne) return void xe(null);
            if ((null === (qe = He.current) || void 0 === qe ? void 0 : qe.idx) === ee) {
              if (0 === (0, ce.c)(Ne) - He.current.amount) return void xe(null)
            }
            xe(EQ(Ne))
          } else xe({
            name: Ne.name,
            desc: Ne.desc,
            fontStyle: "normal"
          })
        } else xe(null);
        Me && setTimeout((() => {
          je(Me.pageX, Me.pageY)
        }), 0)
      }), [je]), ze = VQ(Ke), We = (0, qe.useCallback)(((ee, Pe) => {
        const Ne = me.gameBridge.send("moveInventoryItem", {
          from: ue.current.idx,
          to: ee,
          amount: Pe
        });
        return Ne ? (ue.current.amount -= Pe, ue.current.amount <= 0 && Se()) : console.error("moveInventoryItem failed"), Ne
      }), [Se]), ke = (0, qe.useCallback)(((ee, Pe) => {
        const Ne = He.current,
          Me = null === Ne || void 0 === Ne ? void 0 : Ne.idx;
        Ne && (Ne.idx = function(ee, Pe, Ne) {
          return ee === Pe ? Ne : ee === Ne ? Pe : ee
        }(Me, ee, Pe));
        const qe = me.gameBridge.send("swapInventorySlots", {
          a: ee,
          b: Pe
        });
        return qe ? Ze(ee, Pe) : Ne && (Ne.idx = Me), qe
      }), [Ze]), De = (0, qe.useCallback)(((ee, Pe, Ne, Me) => {
        const qe = me.gameBridge.send("quickMoveInventoryItem", {
          slot: Ne,
          start: ee,
          end: Pe,
          amount: Me
        });
        null !== qe && Ze(Ne, qe)
      }), [Ze]), Je = (0, qe.useCallback)(((ee, Pe) => {
        var qe;
        ((ee, Pe, Ne) => {
          const Me = ee - (Ne - eQ.b.length);
          return !(!Pe || Me < 0 || Me >= eQ.b.length) && (0, Ce.xb)(Pe) !== eQ.b[Me]
        })(Pe, null === (qe = ue.current) || void 0 === qe ? void 0 : qe.name, UQ().player.length) || (LQ({
          e: ee,
          idx: Pe,
          readInventory: UQ,
          itemInfo: me.gameBridge.latest("itemInfo"),
          draggedInfoRef: ue,
          specialItemRef: He,
          moveAmtIntoSlot: We,
          swapSlots: ke,
          moveIntoSlots: De,
          removeItem: wQ,
          removeDraggedInfoRef: Se,
          close: Ne,
          canCraft: Me,
          variation: ye
        }), Fe())
      }), [Me, Ne, We, De, Se, ke, ye, Fe]), ve = {
        show: Pe,
        draggedInfoRef: ue,
        specialItemRef: He,
        click: Je,
        itemsMoveable: Ye,
        moveAmtIntoSlot: We
      }, {
        slotPress: pe,
        spreadPending: Ae,
        consumeSpreadRelease: ne,
        touchPressConsumed: Ue
      } = nQ({
        ...ve,
        rerender: Fe
      }), we = (0, qe.useRef)(0), Ee = (0, qe.useRef)(null), Te = (0, qe.useRef)(null), oe = (0, qe.useRef)(null), ge = (0, qe.useRef)(new Set), Ge = (0, qe.useRef)({
        x: 0,
        y: 0
      }), re = (0, qe.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), Be = (0, qe.useCallback)((() => (oe.current = null, re.current.itemBeingDragged = !1, clearTimeout(Ee.current), !!Te.current && (Te.current = null, Fe(), !0))), [Fe]);
      (0, qe.useEffect)((() => {
        Be(), ge.current.clear()
      }), [Pe]);
      const fe = ee => void 0 !== ee && (ge.current.has(ee) || null !== oe.current && ee !== oe.current),
        Ie = ee => {
          re.current.isTouch = (0, ce.r)(ee)
        },
        ae = VQ((0, qe.useCallback)((ee => Pe => {
          const Me = (0, ce.r)(Pe);
          if (Me || je(Pe.pageX, Pe.pageY), Ye)
            if (fe(Pe.pointerId)) void 0 !== Pe.pointerId && ge.current.add(Pe.pointerId);
            else {
              if (Ie(Pe), Me) {
                we.current = Pe.timeStamp, re.current.itemBeingDragged = !0, oe.current = Pe.pointerId;
                const Ne = (0, ce.i)(UQ(), ee);
                if (Ne && Ne.amount && Ne.amount > 0) {
                  const Ne = Pe.pageX,
                    Me = Pe.pageY,
                    qe = Ge.current.x,
                    ye = Ge.current.y;
                  clearTimeout(Ee.current), Ee.current = setTimeout((() => {
                    if (ue.current && ue.current.idx === ee && (Math.abs(Ne - Ge.current.x) < 20 && Math.abs(Me - Ge.current.y) < 20 || qe === Ge.current.x && ye === Ge.current.y) && re.current.itemBeingDragged && !Ae() && !Ue(Pe.pointerId)) {
                      const ee = UQ(),
                        Ne = ee.creative && !ee.chest && ue.current.idx >= Ol.d.numInvenSlots && null !== (0, ce.i)(ee, ue.current.idx).amount ? Ol.d.maxItemStackSize : ue.current.amount;
                      Te.current = {
                        initTouchX: Pe.pageX,
                        initTouchY: Pe.pageY,
                        maxAmount: Ne
                      }, ue.current.amount = Math.ceil(ue.current.amount / 2), he.current.style.transform = XQ(he.current), Le(!0), Fe()
                    }
                  }), 500)
                }
              }
              pe(Pe, ee)
            }
          else - 1 === ee && (0, ce.n)(Pe) && Ne()
        }), [je, Je, pe, Ae, Ue, Ye, Ne, Fe])),
        be = VQ((0, qe.useCallback)((ee => ee => {
          if (fe(ee.pointerId)) return;
          const Pe = (0, ce.r)(ee);
          if (Ie(ee), Be()) return;
          const Ne = Pe && ne(ee.pointerId);
          if (Pe && !Ne && Ye && ue.current && ee.timeStamp - we.current > 150) {
            const Pe = document.elementFromPoint(ee.clientX, ee.clientY);
            if (null !== Pe) {
              const Ne = Pe.getAttribute("data-inven-idx");
              null !== Ne ? Je(ee, parseInt(Ne)) : Pe.classList.contains("InventoryBackgroundScreen") && Je(ee, -1)
            }
          }
          je(ee.pageX, ee.pageY)
        }), [je, Je, Be, ne, Ye]));
      (0, qe.useEffect)((() => {
        let ee;
        const Ne = ["pointerup", "pointercancel"],
          Me = ee => {
            ge.current.has(ee.pointerId) ? setTimeout((() => {
              ge.current.delete(ee.pointerId)
            }), 0) : ee.pointerId === oe.current && setTimeout((() => {
              oe.current === ee.pointerId && Be()
            }), 0)
          };
        if (Pe) {
          for (const ee of Ne) document.addEventListener(ee, Me, !0);
          if (!re.current.isTouch) {
            const ee = Ge.current;
            je(ee.x, ee.y)
          }
          ee = ee => {
            ee.preventDefault(), fe(ee.pointerId) || (Ie(ee), je(ee.pageX, ee.pageY), Te.current && ee.pointerId === oe.current && (ee => {
              if (!ue.current) return Te.current = null, void Fe();
              const {
                initTouchX: Pe,
                maxAmount: Ne
              } = Te.current, Me = (ee.pageX - Pe) * Te.current.maxAmount / 160, qe = Math.ceil(Ne / 2) + Math.ceil(Me);
              ue.current.amount = Math.min(Ne, Math.max(1, qe)), Fe()
            })(ee))
          }, document.addEventListener("pointermove", ee, !0)
        }
        return () => {
          document.removeEventListener("pointermove", ee, !0);
          for (const ee of Ne) document.removeEventListener(ee, Me, !0)
        }
      }));
      const eP = (0, qe.useCallback)((() => {
          const ee = ue.current;
          if (ee) {
            const Pe = JQ(ee, (0, ce.i)(UQ(), ee.idx), He.current);
            null === Pe ? Se() : ee.amount = Pe
          }
        }), [Se]),
        PP = (0, qe.useCallback)((() => {
          const ee = ue.current;
          if (ee) {
            const Pe = (0, ce.i)(UQ(), ee.idx);
            dQ(ee, Pe) && (ee.attributes = Pe.attributes)
          }
        }), []);
      return {
        draggedDomRef: he,
        draggedInfoRef: ue,
        specialItemRef: He,
        hoverInfoDomRef: Xe,
        longHoldSplitInfoRef: Te,
        currHoveredIdx: le,
        currHoveredDisplayInfo: Qe,
        displayDraggedItemName: Re,
        forceRerenderIfVisible: Fe,
        removeDraggedInfoRef: Se,
        checkDraggedItemConsistencyWithInven: eP,
        refreshDraggedAttributes: PP,
        swapSlots: ke,
        getPointerDownForIdx: ae,
        getPointerUpForIdx: be,
        getSetHovering: ze,
        setCurrHoveredDisplayInfo: xe,
        moveFollowerTo: je
      }
    }
    class oQ {
      constructor(ee) {
        this.snapshot = [], this.newSlots = new Set, this.update(ee, !1)
      }
      update(ee, Pe) {
        const Ne = ee.map((ee => {
          var Pe;
          return ee ? {
            name: ee.name,
            amount: null !== (Pe = ee.amount) && void 0 !== Pe ? Pe : 1
          } : null
        }));
        Ne.forEach(((ee, Ne) => {
          const Me = this.snapshot[Ne],
            qe = (null === ee || void 0 === ee ? void 0 : ee.name) !== (null === Me || void 0 === Me ? void 0 : Me.name);
          (!ee || qe || ee.amount < Me.amount) && this.newSlots.delete(Ne), Pe && ee && (qe || ee.amount > Me.amount) && this.newSlots.add(Ne)
        })), this.snapshot = Ne
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(ee) {
        return this.newSlots.has(ee)
      }
    }
    const gQ = (ee, Pe, Ne) => ({
        button: Pe,
        shiftKey: Ne,
        pageX: ee.clientX,
        pageY: ee.clientY,
        clientX: ee.clientX,
        clientY: ee.clientY,
        pointerType: "mouse"
      }),
      GQ = ee => {
        const Pe = (0, qe.useRef)(ee);
        Pe.current = ee, (0, qe.useEffect)((() => {
          if (!ee.show) return;
          const Ne = (ee, Ne, Me, qe) => {
              const {
                getPointerDownForIdx: ye,
                getPointerUpForIdx: Ye
              } = Pe.current;
              ye(ee)(gQ(Ne, Me, qe)), Ye(ee)(gQ(Ne, Me, qe))
            },
            Me = {
              primary: (ee, Pe) => {
                Ne(ee, Pe, 0, !1)
              },
              secondary: (ee, Pe) => {
                Ne(ee, Pe, 2, !1)
              },
              quickMove: (ee, Pe) => {
                Ne(ee, Pe, 0, !0)
              },
              dropHeld: (ee, Ne) => {
                Pe.current.getPointerDownForIdx(-1)(gQ(Ne, ee ? 0 : 2, !1))
              },
              dropSlot: (ee, Ne) => {
                Pe.current.dropFromIdx(ee, Ne)
              },
              swapWithHotbar: (ee, Ne) => {
                Pe.current.swapWithHotbar(ee, Ne)
              },
              cancel: () => {
                Pe.current.removeDraggedInfoRef()
              },
              isHolding: () => !!Pe.current.draggedInfoRef.current,
              hasItemAt: ee => {
                const {
                  draggedInfoRef: Ne,
                  specialItemRef: Me
                } = Pe.current;
                if (ee === Oe) return !!Me.current;
                const qe = (0, ce.i)(me.gameBridge.latest("inventory"), ee);
                return !!qe && ((ee, Pe, Ne) => eP(Pe, Ne.map((Pe => be(Pe, ee)))))(ee, (0, ce.c)(qe), [Ne.current, Me.current]).shown
              },
              hover: (ee, Ne) => {
                const {
                  moveFollowerTo: Me,
                  getSetHovering: qe
                } = Pe.current;
                Me(Ne.clientX, Ne.clientY), qe(null !== ee && void 0 !== ee ? ee : void 0)(null !== ee, void 0, {
                  pageX: Ne.clientX,
                  pageY: Ne.clientY
                })
              },
              moveTo: ee => {
                Pe.current.moveFollowerTo(ee.clientX, ee.clientY)
              },
              close: () => {
                Pe.current.close()
              }
            };
          return (0, Tl.o)(Me)
        }), [ee.show])
      };

    function rQ(ee, Pe) {
      return !!ee.chest && !!(0, ce.i)(ee, Pe) && jQ(ee, Pe)
    }

    function BQ(ee, Pe, Ne) {
      const Me = ee.chest,
        qe = (0, ce.i)(ee, Pe);
      if (!Me || !qe || !rQ(ee, Pe)) return null;
      if (Ne) {
        const [Ne, Me] = (0, ce.w)(ee, Pe);
        return {
          kind: "push",
          slot: Pe,
          start: Ne,
          end: Me,
          amount: null === qe.amount ? null : 1
        }
      }
      if (null === qe.amount || qe.amount >= Ol.d.maxItemStackSize || (0, fs.c)(Me.type)) return null;
      const ye = ee.player.length,
        Ye = Pe < ye ? (te = ye, (Is(le = Me.numSlots) ? is(le) : Array.from({
          length: le
        }, ((ee, Pe) => Pe))).reverse().map((ee => te + ee))) : function(ee) {
          const Pe = ee - eQ.b.length,
            Ne = [];
          for (let Me = 9; Me >= 0; Me--) Ne.push(Me);
          for (let Me = 10; Me < Pe; Me++) Ne.push(Me);
          return Ne
        }(ye);
      var te, le;
      const se = Ye.find((Pe => {
        const Ne = (0, ce.i)(ee, Pe);
        return null !== Ne && null !== Ne.amount && Ne.amount > 0 && (0, RQ.c)(Ne, qe)
      }));
      return void 0 === se ? null : {
        kind: "pull",
        from: se,
        to: Pe
      }
    }
    class CQ {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(ee, Pe, Ne, Me) {
        if (0 === ee) return 0;
        const qe = ee > 0 ? 1 : -1;
        let ye = null;
        const Ye = Math.abs(ee) >= 1;
        return 1 === Pe && Ye ? (this.notchLines = Math.min(this.notchLines, Math.abs(ee)), ye = Math.abs(ee) / this.notchLines) : 0 !== Pe && 1 !== Pe && Ye ? ye = Math.abs(ee) : 0 === Pe && Ne && Ne % 120 === 0 && Ne !== -3 * ee && (ye = Math.abs(Ne) / 120), null !== ye ? qe * Math.min(10, Math.max(1, Math.round(ye))) : Me - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = Me, qe)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function fQ(ee) {
      return "push" === ee.kind ? null !== me.gameBridge.send("quickMoveInventoryItem", {
        slot: ee.slot,
        start: ee.start,
        end: ee.end,
        amount: ee.amount
      }) : me.gameBridge.send("moveInventoryItem", {
        from: ee.from,
        to: ee.to,
        amount: 1
      })
    }

    function IQ(ee) {
      let {
        show: Pe,
        itemsMoveable: Ne,
        draggedInfoRef: Me,
        specialItemRef: ye
      } = ee;
      const Ye = (0, qe.useRef)(null);
      (0, qe.useEffect)((() => {
        if (!Pe || !Ne) return;
        Ye.current ??= new CQ;
        const ee = Ye.current,
          qe = Pe => {
            if (Pe.shiftKey || Pe.ctrlKey || Pe.altKey || Pe.metaKey || (0, Rs.o)(Pe)) return;
            const Ne = function(ee) {
              const Pe = ee instanceof Element ? ee.closest("[data-inven-idx]") : null;
              return Pe ? Number(Pe.getAttribute("data-inven-idx")) : null
            }(Pe.target);
            if (null === Ne || !rQ(me.gameBridge.latest("inventory"), Ne) || Me.current || ye.current) return void ee.reset();
            const qe = Pe.deltaMode;
            if (0 === Pe.deltaY) return;
            Pe.preventDefault();
            const Ye = Pe.wheelDeltaY,
              te = ee.take(Pe.deltaY, qe, Ye, Pe.timeStamp);
            for (let ee = 0; ee < Math.abs(te); ee++) {
              const ee = BQ(me.gameBridge.latest("inventory"), Ne, te > 0);
              if (!ee || !fQ(ee)) break
            }
          };
        return window.addEventListener("wheel", qe, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", qe, {
            capture: !0
          })
        }
      }), [Pe, Ne, Me, ye])
    }

    function iQ(ee) {
      const [Pe, Ne] = (0, qe.useState)(ee);
      return ee && !Pe && Ne(!0), (0, qe.useEffect)((() => {
        if (Pe) return;
        let ee = !0;
        const Me = () => {
            ee && (ee = !1, Ne(!0))
          },
          qe = "function" === typeof window.requestIdleCallback,
          ye = qe ? window.requestIdleCallback(Me, {
            timeout: 2e3
          }) : void 0,
          Ye = setTimeout(Me, qe ? 2e3 : 1e3);
        return () => {
          ee = !1, clearTimeout(Ye), void 0 !== ye && window.cancelIdleCallback(ye)
        }
      }), [Pe]), Pe
    }
    var OQ = Ne(4578),
      cQ = Ne(38992),
      aQ = Ne(41129),
      bQ = Ne(6479),
      ex = Ne(38959);
    new URLSearchParams(window.location.search);
    const Px = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var Nx = Ne(42146);
    var Mx = Ne(1670),
      qx = Ne(41307);
    let yx = 0;

    function Yx(ee, Pe) {
      (0, qe.useEffect)((() => ee ? function(ee) {
        const Pe = performance.now(),
          Ne = (0, aQ.g)();
        let Me = !1;
        const qe = () => {
            var qe;
            if (Me) return;
            Me = !0, document.removeEventListener("visibilitychange", ye);
            const Ye = Ne(),
              te = performance.now() - Pe;
            if (te < 1e3 || yx >= 10) return;
            yx++;
            const le = te / 1e3;
            (0, Mx.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * le) / 10,
              draws: Ye.draws,
              draws_per_s: Math.round(Ye.draws / le * 10) / 10,
              draw_ms: 0 === Ye.draws ? 0 : Math.round(Ye.costMs / Ye.draws * 100) / 100,
              draw_max_ms: Math.round(100 * Ye.maxMs) / 100,
              main_ms_per_s: Math.round(Ye.costMs / le * 10) / 10
            }, {
              mode: ee,
              backend: null !== (qe = (0, qx.Q)()) && void 0 !== qe ? qe : "none",
              cost: "pass"
            })
          },
          ye = () => {
            "hidden" === document.visibilityState && qe()
          };
        return document.addEventListener("visibilitychange", ye), qe
      }(Pe) : void 0), [ee, Pe])
    }
    var tx = Ne(4883);
    const lx = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${HP.e}`,
      sx = ".EffectInfosWrapper, .ChatIcons",
      Qx = {
        height: 0,
        top: 0
      };

    function xx(ee) {
      let {
        show: Pe
      } = ee;
      const Ne = (0, qe.useRef)(null),
        {
          isTouchScreen: Me
        } = (0, Ve.m)(["isTouchScreen"]),
        {
          height: ye,
          top: te
        } = function(ee, Pe, Ne) {
          const [Me, ye] = (0, qe.useState)(Qx), Ye = (0, qe.useCallback)((ee => {
            (0, OY.flushSync)((() => {
              ye((Pe => Pe.height === ee.height && Pe.top === ee.top ? Pe : ee))
            }))
          }), []);
          return (0, qe.useLayoutEffect)((() => {
            var Me;
            const qe = null === (Me = ee.current) || void 0 === Me ? void 0 : Me.parentElement,
              ye = null === qe || void 0 === qe ? void 0 : qe.querySelector(".InvenBody"),
              te = null === qe || void 0 === qe ? void 0 : qe.closest(".EntireInventoryWrapper");
            if (!qe || !(ye instanceof HTMLElement) || !(te instanceof HTMLElement)) return;
            const le = () => {
                if ("column" === getComputedStyle(ye).flexDirection) return void Ye(Qx);
                const ee = qe.getBoundingClientRect().left,
                  Pe = ye.getBoundingClientRect(),
                  Me = te.getBoundingClientRect().left + (parseFloat(getComputedStyle(te).paddingLeft) || 0),
                  le = Ne ? function() {
                    const ee = document.querySelector(".InGameHeaderAndChat");
                    if (!(ee instanceof HTMLElement) || null === ee.querySelector(".Chat")) return null;
                    const Pe = ee.getBoundingClientRect();
                    if (0 === Pe.width) return null;
                    const Ne = parseFloat(getComputedStyle(ee).maxHeight),
                      Me = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      qe = Number.isFinite(Ne) ? Ne : Math.min(22 * Me, .4 * window.innerHeight);
                    return {
                      floor: Pe.top + qe,
                      right: Pe.right
                    }
                  }() : null,
                  se = qe.getBoundingClientRect().top,
                  Qe = Ne => {
                    const Me = ee - ex.l - Ne * bQ.d,
                      qe = null !== le && le.right > Me ? le.floor : -1 / 0,
                      ye = Math.ceil(Math.max(Pe.top + (Pe.height - Ne * (1 - ex.h)) / 2, qe) - se);
                    return {
                      top: ye,
                      height: Math.min(Ne, Math.floor((Pe.bottom - se - ye) / (1 - ex.h)))
                    }
                  },
                  xe = (0, ex.t)(ee - Me, Pe.height);
                if (0 === xe) return void Ye(Qx);
                const Re = Pe.top + (Pe.height - xe * (1 - ex.h)) / 2,
                  Le = null !== le && le.floor > Re ? Pe.bottom : Re + xe * (1 - ex.h);
                let me = Me;
                for (const Ne of document.querySelectorAll(lx)) {
                  const Pe = Ne.getBoundingClientRect();
                  Pe.width > 0 && Pe.height > 0 && Pe.left < ee && Pe.top < Le && Pe.bottom > Re && "visible" === getComputedStyle(Ne).visibility && (me = Math.max(me, Pe.right))
                }
                const he = (0, ex.t)(ee - me, Pe.height);
                let ue = Qe(he);
                if (null !== le) {
                  const Pe = Qe(Math.min(he, Math.floor((ee - ex.l - le.right) / bQ.d)));
                  ue = Pe.height >= ue.height ? Pe : ue
                }
                Ye(ue.height < ex.n ? Qx : ue)
              },
              se = new ResizeObserver(le);
            se.observe(qe), se.observe(ye), se.observe(te);
            for (const ee of document.querySelectorAll(sx)) se.observe(ee);
            const Qe = document.querySelector(".TopLeftElements");
            Pe && Ne && null !== Qe && se.observe(Qe);
            const xe = new MutationObserver(le),
              Re = document.querySelector(".InGameUi");
            return null !== Re && xe.observe(Re, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              se.disconnect(), xe.disconnect()
            }
          }), [ee, Pe, Ne, Ye]), Me
        }(Ne, Pe, !Me),
        le = ye > 0,
        se = Pe && le,
        [xe, Re] = (0, qe.useState)((() => (0, ex.p)(Rx(me.gameBridge.latest("inventory").player)))),
        {
          rig: Le,
          warmed: he,
          wornNow: He
        } = function(ee, Pe, Ne, Me) {
          var ye;
          const Ye = (0, qe.useRef)(null),
            [te, le] = (0, qe.useState)(!1),
            [se, Qe] = (0, qe.useState)(!1),
            xe = (0, ue.m)(),
            {
              userContext: Re
            } = (0, Xe.d)(),
            Le = (0, ie.i)("players", (ee => {
              var Pe, Ne;
              const Me = null === ee.localId ? null : null !== (Pe = null === (Ne = ee.byId[ee.localId]) || void 0 === Ne ? void 0 : Ne.cosmetics) && void 0 !== Pe ? Pe : null;
              return null === Me ? null : JSON.stringify(Me)
            })),
            he = (0, qe.useMemo)((() => ({
              ...null === Le ? Re.getPlayerCosmetics() : JSON.parse(Le),
              ...Px.wear
            })), [Le, Re]),
            He = (0, qe.useRef)(he),
            de = (0, qe.useRef)(new Map),
            Ve = (0, qe.useCallback)((() => {
              const ee = Ye.current;
              if (null !== ee)
                for (const Ne of pl.p) {
                  var Pe;
                  const Me = null !== (Pe = He.current[Ne]) && void 0 !== Pe ? Pe : (0, OQ.b)(Ne);
                  de.current.get(Ne) !== Me && (de.current.set(Ne, Me), ee.setCosmetic(Ne, Me))
                }
            }), []);
          (0, qe.useEffect)((() => {
            if (!se && Ne) {
              if (!Pe) return xe.whenShown((() => function(ee) {
                let Pe, Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nx.d,
                  Me = 0,
                  qe = 0;
                const ye = () => {
                  const Ye = Ne();
                  null !== Ye ? (qe ||= performance.now() + 9e4, Me = Ye ? Me + 1 : 0, Me >= 4 || performance.now() >= qe ? ee() : Pe = setTimeout(ye, 500)) : 0 === qe && ee()
                };
                return Pe = setTimeout(ye, 6e3), () => {
                  clearTimeout(Pe)
                }
              }((() => {
                Qe(!0)
              }))));
              Qe(!0)
            }
          }), [se, Ne, Pe, xe]), (0, qe.useEffect)((() => {
            const Pe = ee.current;
            if (!se || null === Pe) return;
            const Ne = cQ.f.openCharacter(Pe, "player");
            Ye.current = Ne, Ne.setStill(!0), de.current.clear(), Ve(), Ne.setArmour(Rx(me.gameBridge.latest("inventory").player));
            const Me = (0, aQ.s)();
            let qe = !1;
            const ye = Ne.ready.then((() => {
              if (!qe) return Promise.all(pl.p.map((ee => Ne.untilDrawn(ee))))
            }));
            let te;
            const Qe = new Promise((ee => {
              te = setTimeout(ee, 1e4)
            }));
            return Promise.race([ye, Qe]).catch((ee => {
              console.warn("[inventory-character] the character couldn't draw", ee)
            })).finally((() => {
              Me(), qe || le(!0)
            })), () => {
              qe = !0, clearTimeout(te), Me(), Ye.current = null, Ne.close()
            }
          }), [se, ee, Ve]), (0, qe.useEffect)((() => {
            He.current = he;
            const ee = Ye.current;
            if (null === ee) return;
            if (Ve(), !Pe) return void ee.setParked(te);
            let Ne = requestAnimationFrame((() => {
              Ne = requestAnimationFrame((() => {
                ee.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(Ne)
            }
          }), [Pe, te, he, Ve]);
          const Fe = null !== (ye = Px.fps) && void 0 !== ye ? ye : ex.d,
            Se = "still" === Fe ? null : Fe,
            Ze = (0, ex.x)(Me, (0, ex.y)(he), null === Se),
            je = "still" !== Ze;
          return (0, qe.useEffect)((() => {
            const ee = Ye.current;
            if (!se || null === ee || !je || null === Se) return;
            ee.setStill(!1);
            const Ne = Pe && Se > 0 ? (0, aQ.s)(Se, {
              costAware: Px.costAware
            }) : void 0;
            return () => {
              null === Ne || void 0 === Ne || Ne(), ee.setStill(!0)
            }
          }), [se, Pe, je, Se]), Yx(se && Pe, Ze), (0, qe.useEffect)((() => {
            const Pe = ee.current;
            if (!se || null === Pe) return;
            const Ne = new ResizeObserver((ee => {
              let [Pe] = ee;
              const {
                width: Ne,
                height: Me
              } = Pe.contentRect;
              var qe;
              Ne > 0 && Me > 0 && (null === (qe = Ye.current) || void 0 === qe || qe.resize(Ne, Me))
            }));
            return Ne.observe(Pe), () => {
              Ne.disconnect()
            }
          }), [se, ee]), {
            rig: Ye,
            warmed: te,
            wornNow: he
          }
        }(Ne, se, le, xe),
        de = se && !he;
      (0, ie.d)("inventory", (ee => {
        var Pe;
        let {
          player: Ne
        } = ee;
        const Me = Rx(Ne);
        null === (Pe = Le.current) || void 0 === Pe || Pe.setArmour(Me), Re((0, ex.p)(Me))
      }));
      const Fe = Math.round(ye * bQ.d);
      return (0, Qe.jsx)("div", {
        ref: Ne,
        className: Ye()("InventoryCharacter", {
          InventoryCharacterHidden: !se,
          InventoryCharacterLoading: de
        }),
        style: {
          height: ye,
          width: Fe,
          right: `calc(100% + ${ex.l}px)`,
          top: te
        },
        "aria-hidden": !0,
        children: de && (0, Qe.jsx)(tx.c, {
          outfit: He
        })
      })
    }

    function Rx(ee) {
      var Pe;
      return null !== (Pe = function(ee) {
        const Pe = Px.armour;
        return null === Pe ? null : Uint32Array.from(eQ.b, (Ne => {
          const Me = ee(`${Pe.material} ${Ne}`);
          return void 0 === Me ? 0 : Me | Pe.tier << 16
        }))
      }(Uy.c)) && void 0 !== Pe ? Pe : (0, ex.r)(ee, Uy.c)
    }
    const Lx = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      mx = Lx || "beside" === cY.e.inventory_character_v1;
    const hx = (0, qe.memo)((function(ee) {
      var Pe;
      let {
        show: Ne,
        onOpen: Me,
        onClose: ye,
        variation: te
      } = ee;
      const se = (0, qe.useRef)(null),
        xe = (0, qe.useRef)(null),
        Re = function(ee) {
          const [Pe, Ne] = (0, qe.useState)(!0), [Me, ye] = (0, qe.useState)(!1), Ye = (0, qe.useRef)(null), te = (0, qe.useRef)(null), le = (0, Fe.j)("_shield"), se = (0, qe.useRef)(null), Qe = (0, Fe.j)("_health"), xe = (0, qe.useRef)(null);

          function Re(ee) {
            const Pe = Date.now() + ee;
            Pe < te.current || (Ne(!1), clearTimeout(Ye.current), te.current = Pe, Ye.current = setTimeout((() => {
              Ne(!0)
            }), ee))
          }
          return (0, qe.useEffect)((() => {
            Re(Cl);
            const ee = rl.c.subscribe("requestingPlayVideoAd", (() => {
              Re(Cl)
            }));
            return () => {
              clearTimeout(Ye.current), rl.c.unsubscribe(ee)
            }
          }), []), (0, qe.useEffect)((() => {
            (se.current > le || xe.current > Qe) && Re(6e4), se.current = le, xe.current = Qe
          }), [le, Qe]), (0, qe.useEffect)((() => {
            let Pe = null;
            return ee ? Pe = setTimeout((() => {
              ye(!0)
            }), 250) : ye(!1), () => {
              clearTimeout(Pe)
            }
          }), [ee]), Pe && Me
        }(Ne);
      (0, le.k)(El.b, null);
      const Le = (0, El.l)(),
        he = Le.some((ee => ee.panel)),
        {
          userContext: He
        } = (0, Xe.d)(),
        de = (0, ie.i)("inventory", (ee => {
          const Pe = ee.chest;
          return null !== Pe && (Is(Pe.numSlots) || as(Pe, He.whamm))
        })),
        Se = iQ(Ne),
        Ze = (0, gl.e)(Ne && Se),
        je = iQ(Ne);
      (0, qe.useEffect)((() => {
        Ne && (Lx || (0, cY.m)("inventory_character_v1"))
      }), [Ne]);
      const [Ke, ze] = (0, qe.useState)([]), We = (0, qe.useCallback)((ee => {
        ze((Pe => Pe.filter((Pe => Pe.id !== ee))))
      }), []), ke = (0, qe.useRef)(null), De = (0, qe.useRef)(0), Je = (0, qe.useCallback)((() => {
        ke.current && (De.current = ke.current.scrollTop), ye()
      }), [ye]), ve = (0, Be.i)(), pe = (0, Fe.j)("inventoryItemsMoveable") && !ve, Ae = (0, Fe.j)("canCraft"), {
        clientEscMenuOptions: ne
      } = (0, Ve.m)(["clientEscMenuOptions"]), Ue = (0, qe.useRef)(null);
      Ue.current || (Ue.current = new oQ(me.gameBridge.latest("inventory").player));
      const we = Ue.current,
        {
          draggedDomRef: Ee,
          draggedInfoRef: Te,
          specialItemRef: oe,
          hoverInfoDomRef: ge,
          longHoldSplitInfoRef: Ge,
          currHoveredIdx: re,
          currHoveredDisplayInfo: fe,
          displayDraggedItemName: Ie,
          forceRerenderIfVisible: ae,
          removeDraggedInfoRef: be,
          checkDraggedItemConsistencyWithInven: eP,
          refreshDraggedAttributes: PP,
          swapSlots: NP,
          getPointerDownForIdx: MP,
          getPointerUpForIdx: qP,
          getSetHovering: yP,
          setCurrHoveredDisplayInfo: YP,
          moveFollowerTo: tP
        } = TQ({
          show: Ne,
          close: Je,
          canCraft: Ae,
          variation: te,
          inventoryItemsMoveable: pe,
          setCraftFlyAnims: ze
        });
      (0, qe.useEffect)((() => {
        const ee = !Ne && null !== me.gameBridge.latest("inventory").chest;
        if (ee && me.gameBridge.send("closeChest", null), Ne || (we.clearMarks(), yP(null)(!1)), ee) {
          Gl.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [Ne]), (0, ie.d)("chestToggled", (ee => {
        if (ee ? Me() : Ne && Je(), ee) {
          Gl.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const sP = (0, ue.m)(),
        xP = (0, qe.useRef)(!1);
      (0, ie.d)("inventory", (ee => {
        let {
          player: Pe
        } = ee;
        const Me = (0, Be.b)();
        var qe, ye, Ye;
        (Me && !xP.current && we.clearMarks(), we.update(Pe, !Ne && sP.shown && !Me && !xP.current), xP.current = Me, oe.current) && (oe.current = (ye = oe.current, Ye = null !== (qe = Pe[oe.current.idx]) && void 0 !== qe ? qe : null, dQ(ye, Ye) ? (ye.attributes = Ye.attributes, null !== Ye.amount && ye.amount > Ye.amount && (ye.amount = Ye.amount), ye) : null));
        PP(), null !== re && yP(re)(!0), ae()
      })), (0, qe.useEffect)((() => (me.gameBridge.send("setInventoryOpen", Ne), () => {
        me.gameBridge.send("setInventoryOpen", !1)
      })), [Ne]);
      const RP = (ee, Pe) => {
        if (ve) return;
        if (ee === Oe) return void(ee => {
          const Pe = oe.current;
          if (!Pe || null === (0, ce.i)(me.gameBridge.latest("inventory"), Pe.idx)) return;
          const Ne = ee ? Math.max(Pe.amount, 1) : 1,
            Me = Pe.amount - Ne;
          if (!me.gameBridge.send("removeInventoryItem", {
              slot: Pe.idx,
              amount: Ne,
              drop: !0
            })) return;
          const qe = oe.current;
          qe && (qe.amount = Math.min(qe.amount, Me), qe.amount <= 0 && (oe.current = null)), ae()
        })(Pe);
        const Ne = null === ee ? null : (0, ce.i)(me.gameBridge.latest("inventory"), ee);
        if (null !== Ne) {
          var Me, qe, ye;
          const Ye = Pe && null !== (Me = Ne.amount) && void 0 !== Me ? Me : 1;
          me.gameBridge.send("removeInventoryItem", {
            slot: ee,
            amount: Ye,
            drop: !0
          }), ee === (null === (qe = Te.current) || void 0 === qe ? void 0 : qe.idx) && (Te.current.amount -= Ye, Te.current.amount <= 0 && be(), ae()), ee === (null === (ye = oe.current) || void 0 === ye ? void 0 : ye.idx) && (oe.current = null, ae())
        }
      };
      (0, ie.d)("inventoryDropRequested", (ee => {
        Ne && re !== Oe && RP(re, ee)
      }));
      const LP = (ee, Pe) => {
        if (!pe) return;
        let Ne = Pe;
        if (Pe === Oe) {
          if (!oe.current) return;
          Ne = oe.current.idx
        }
        const Me = NP(ee, Ne);
        if (Me && Te.current && (Te.current.idx === Ne ? Te.current.idx = ee : Te.current.idx === ee && (Te.current.idx = Ne)), Me && Pe === Oe) {
          const ee = (0, ce.i)(me.gameBridge.latest("inventory"), Ne);
          oe.current = ee ? {
            idx: Ne,
            name: ee.name,
            attributes: ee.attributes,
            amount: (0, ce.c)(ee)
          } : null
        }
        ae()
      };
      (0, ie.d)("numberKeyPressed", (ee => {
        null !== re && Ne && LP(ee - 1, re)
      })), (0, qe.useEffect)((() => {
        Ne || (oe.current = null, be(), YP(null))
      }), [Ne, be, YP, oe]), (0, qe.useEffect)((() => {
        ve && (oe.current = null, be())
      }), [ve, be, oe]);
      const mP = oe.current;
      (0, qe.useEffect)((() => {
        re === Oe && yP(Oe)(!0)
      }), [mP, re, yP]);
      const hP = () => {
        eP(), PP(), ae()
      };
      (0, ie.d)("chestRefreshed", hP), (0, ie.d)("inventorySynced", hP);
      const [uP, HP] = (0, qe.useState)(new Map), XP = null !== (Pe = uP.get(te)) && void 0 !== Pe ? Pe : null, dP = (ee, Pe) => {
        HP((Ne => {
          const Me = Ne.get(ee);
          return Me && Me.name === Pe.name && Me.hx === Pe.hx ? Ne : new Map(Ne).set(ee, Pe)
        }))
      };
      (0, le.i)("craftingRecipesEdited", (() => {
        ae()
      })), (0, le.i)(Hs.d, (ee => {
        let {
          variation: Pe,
          itemName: Ne
        } = ee;
        dP(Pe, {
          name: Ne,
          hx: 0
        })
      }));
      const [VP, FP] = (0, qe.useState)(null), [SP, ZP] = (0, qe.useState)(null);
      (0, ie.d)("enchantingTableOpened", (ee => {
        let {
          position: Pe,
          blockName: Ne
        } = ee;
        FP(Pe), ZP(Ne)
      }));
      const [jP, KP] = (0, qe.useState)(""), [zP, WP] = (0, qe.useState)(null);
      (0, qe.useEffect)((() => {
        Ne && ke.current && (ke.current.scrollTop = De.current)
      }), [Ne]);
      return IQ({
        show: Ne,
        itemsMoveable: pe,
        draggedInfoRef: Te,
        specialItemRef: oe
      }), GQ({
        show: Ne,
        close: Je,
        draggedInfoRef: Te,
        specialItemRef: oe,
        getPointerDownForIdx: MP,
        getPointerUpForIdx: qP,
        getSetHovering: yP,
        moveFollowerTo: tP,
        removeDraggedInfoRef: be,
        dropFromIdx: RP,
        swapWithHotbar: LP
      }), (0, qe.useEffect)((() => {
        wP({
          draggedInfo: Te.current,
          specialItemInfo: oe.current,
          setHovered: yP,
          pointerDown: MP,
          pointerUp: qP,
          variation: Ae ? te : void 0,
          craftFlyAnims: Ke
        })
      })), (0, qe.useEffect)((() => EP), []), (0, Qe.jsxs)(jq.c, {
        show: Ne,
        style: {
          touchAction: Ne ? "none" : void 0
        },
        children: [Te.current && (0, Qe.jsx)(fl, {
          draggedInfo: Te.current,
          toAddRef: Ee
        }), Te.current && Ie && (0, Qe.jsx)(Il, {
          className: "DraggedInvenItemName",
          displayInfo: EQ(Te.current),
          domRef: null
        }), !Te.current && fe && (0, Qe.jsx)(Il, {
          displayInfo: fe,
          domRef: ge
        }), Ge.current && Te.current && (0, Qe.jsx)(il, {
          info: Ge.current,
          draggedInfo: Te.current
        }), Ke.map((ee => (0, Qe.jsx)(QP, {
          anim: ee,
          onComplete: We
        }, ee.id))), (0, Qe.jsx)(Xq.c, {
          show: Ne,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: Je,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: MP(-1),
          pointerUp: qP(-1),
          doGameplayStartStopOnShow: !0
        }), Se && (0, Qe.jsxs)("div", {
          ref: Ze,
          className: "EntireInventoryWrapper",
          children: [(0, Qe.jsx)("div", {
            ref: se,
            className: "InventoryAdOuter",
            children: (0, fq.k)() && (0, Qe.jsx)(Fq.e, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: se
              },
              verticalAlign: "start",
              showing: Ne && Re,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, Qe.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, Qe.jsxs)("div", {
              className: Ye()("Inventory", {
                WithGameButtons: Le.length > 0,
                WithPanelButtons: he,
                WideChestOpen: de
              }),
              children: [(0, Qe.jsx)("div", {
                className: "InventoryFiller"
              }), (0, Qe.jsx)(ol, {
                show: Ne,
                buttons: Le
              }), (0, Qe.jsxs)("div", {
                className: "InvenBody",
                children: [(0, Qe.jsx)(bs, {
                  variation: te,
                  canCraft: Ae,
                  show: Ne,
                  creativeMounted: je,
                  specialItemRef: oe,
                  draggedInfo: Te.current,
                  getSetHovering: yP,
                  getPointerDownForIdx: MP,
                  getPointerUpForIdx: qP,
                  enchantingTablePosition: VP,
                  enchantingTableBlockName: SP,
                  selectedCraftable: XP,
                  dispatchSelectedCraftable: ee => {
                    dP(te, ee)
                  },
                  creativeScrollDiv: ke,
                  creativeSearchVal: jP,
                  setCreativeSearchVal: KP,
                  creativeCategory: zP,
                  setCreativeCategory: WP,
                  onCraft: function(ee, Pe) {
                    let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (eP(), (ee || Ne.length > 0) && ze((Pe => {
                        const Me = [...Pe],
                          qe = Pe.filter((ee => "ingredient" === ee.kind)).length;
                        for (const ee of Ne.slice(0, Math.max(0, 24 - qe))) Me.push({
                          id: lP(),
                          ...ee,
                          to: ee.to
                        });
                        return ee && Me.push({
                          id: lP(),
                          ...ee,
                          to: (0, ce.g)(ee.el)
                        }), Me
                      })), null !== Pe && pe) {
                      var Me;
                      const ee = me.gameBridge.latest("inventory");
                      (0, Ce.xb)(null === (Me = (0, ce.i)(ee, Pe)) || void 0 === Me ? void 0 : Me.name) ? MP(Pe)({
                        button: 0,
                        shiftKey: !0
                      }): NP(Pe, ee.selectedSlot)
                    }
                  }
                }), (0, Qe.jsx)(YQ, {
                  draggedInfo: Te.current,
                  specialItemInfo: oe.current,
                  craftFlyAnims: Ke,
                  getSetHovering: yP,
                  getPointerDownForIdx: MP,
                  getPointerUpForIdx: qP,
                  variation: te,
                  canCraft: Ae,
                  isNewSlot: ee => ne.showNewItemIndicator && we.isNew(ee)
                })]
              }), mx && (0, Qe.jsx)(xx, {
                show: Ne && !ve
              })]
            }), (0, Qe.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, Qe.jsx)("div", {
                ref: xe,
                className: "InventoryAd",
                children: (0, Qe.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var ux = Ne(1955);
    const Hx = (0, qe.memo)((function(ee) {
      let {
        show: Pe,
        onOpen: Ne,
        onClose: Me
      } = ee;
      const ye = (0, qe.useRef)(0),
        Ye = () => (0, ux.m)() && !(0, ux.u)() && ye.current <= 2;
      Pe = Ye() && Pe;
      const te = () => {
        ye.current++, Me()
      };
      (0, le.i)("ctrlCrouchWithoutFullscreen", (() => {
        Ye() && Ne()
      })), (0, le.i)("displaymodeFullscreenChange", (ee => {
        Pe && ee && te()
      }));
      const se = "crazygames" === Jq.siteUsed;
      return (0, Qe.jsx)(Xq.c, {
        close: te,
        escDoesExit: !0,
        show: Pe,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, Qe.jsxs)(Vq.e, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, Qe.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), se && (0, Qe.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, Qe.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, Qe.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!se && (0, Qe.jsx)(Sq.m, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, ux.C)(), te()
              },
              children: (0, Qe.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, Qe.jsx)(Sq.R, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                te()
              },
              children: (0, Qe.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var Xx = Ne(5584),
      dx = Ne(5600),
      Vx = Ne(5402),
      Fx = Ne(5535),
      Sx = Ne(6636),
      Zx = Ne(6639);

    function jx(ee, Pe) {
      return (0, Fx.k)(!0, ee, Pe) ? () => {
        !async function(ee) {
          await Vx.c.refresh();
          const {
            data: Pe,
            failed: Ne
          } = Vx.c.getState();
          if (null === Pe || Ne) return;
          const Me = Vx.c.getExclusion(ee);
          if ("blocked" === Me) return;
          const qe = null === Me;
          JM.NotificationProvider.showCustomPopup({
            body: Pe => {
              const Ne = Ne => ({
                text: Sx.m[Ne].text,
                onClick: () => {
                  Pe(), (0, Zx.f)(Ne, ee, null)
                }
              });
              return (0, Qe.jsx)(BY.m, {
                title: qe ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: ee
                  }
                },
                secondary: qe ? Ne("ignore") : void 0,
                confirm: Ne("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: Pe
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(ee)
      } : null
    }
    Ne(5596);
    const Kx = (0, qe.memo)((function(ee) {
      let {
        show: Pe,
        onOpen: Ne,
        onClose: Me
      } = ee;
      const [ye, Ye] = (0, qe.useState)(""), [te, se] = (0, qe.useState)(""), [xe, Re] = (0, qe.useState)(null), [Le, he] = (0, qe.useState)(null), ue = (0, ie.m)("hiddenPlayerNames"), He = {
        kind: "worldCodeLine",
        onSubmit: (ee, Pe) => {
          Me(), me.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: Le,
            policy: ee,
            details: Pe
          })
        }
      }, Xe = {
        kind: "player",
        shownPlayerName: (0, Tt.g)(ye, ue),
        onSubmit: (ee, Pe) => {
          Me(), (0, dx.d)({
            playerId: te,
            playerName: ye,
            chatMsgId: Le,
            policyId: ee,
            details: Pe,
            onAccepted: jx(ye, ue)
          })
        }
      };
      return (0, le.i)("OpenReportMenu", (ee => {
        let {
          playerEId: Pe,
          playerName: Me,
          Rt: qe,
          serverChatMsgId: ye
        } = ee;
        se(Pe), Ye(Me), Re(qe), he(ye), Ne()
      })), (0, Qe.jsx)(Xq.c, {
        show: Pe,
        close: Me,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, Qe.jsx)(Vq.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: Pe && (0, Qe.jsx)(Xx.b, {
            reported: null === te ? He : Xe,
            chatMessage: xe,
            inGame: !0,
            onCancel: Me
          })
        })
      })
    }));
    var zx = Ne(41575),
      Wx = Ne(5592);
    const kx = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      Dx = (0, qe.memo)((function(ee) {
        var Pe, Ne;
        let {
          show: Me,
          onOpen: ye,
          onClose: Ye
        } = ee;
        const {
          t: te
        } = (0, Ze.D)(), [se, xe] = (0, qe.useState)(null), [Re, Le] = (0, qe.useState)(0);
        (0, le.i)("OpenDiscordReportBox", (ee => {
          me.gameBridge.send("requestDiscordReportKey", ee), xe(null), Le(0), ye()
        })), (0, le.i)("setDiscordReportKey", xe);
        const he = Me && null === se;
        (0, qe.useEffect)((() => {
          if (!he) return;
          const ee = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), xe({
              HP: null,
              XP: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(ee)
          }
        }), [he]);
        const ue = null !== (Pe = null === se || void 0 === se ? void 0 : se.HP) && void 0 !== Pe ? Pe : null,
          He = null !== (Ne = null === se || void 0 === se ? void 0 : se.XP) && void 0 !== Ne ? Ne : null;
        return (0, Qe.jsx)(Xq.c, {
          show: Me,
          close: Ye,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, Qe.jsx)(Vq.e, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, Qe.jsxs)(BY.m, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === He ? "report:discordReportDescription" : void 0,
              confirm: null === He ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(zx.d, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === He ? "general:cancel" : "general:ok",
                onClick: Ye
              },
              padStartsOn: "cancel",
              children: [null !== He && (0, Qe.jsx)(Wx.d, {
                children: te(kx[He])
              }), null === He && (0, Qe.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, Qe.jsx)(Vq.e, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== ue && void 0 !== ue ? ue : te("report:loadingReportKey")
                }), (0, Qe.jsx)(Sq.e, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(ue).catch((ee => {
                      console.error("Failed to copy report key:", ee)
                    })), Le(Date.now())
                  },
                  disabled: Date.now() - Re < 1e3 || !ue,
                  children: Date.now() - Re < 1e3 ? te("general:copied") : te("general:copy")
                })]
              })]
            })
          })
        })
      })),
      Jx = {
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
      vx = (0, qe.memo)((function(ee) {
        let {
          show: Pe,
          onOpen: Ne,
          onClose: Me
        } = ee;
        const [ye, Ye] = (0, qe.useState)(null), te = (0, qe.useRef)(0), se = (0, qe.useRef)(null), {
          t: xe
        } = (0, Ze.D)();
        (0, le.i)("EditCustomLobbyBlock", (ee => {
          let {
            pos: Pe
          } = ee;
          Ye(Pe), null !== Pe && Ne(), se.current.scrollTo(0, te.current)
        }));
        const Re = ee => {
          me.gameBridge.send("setCustomLobbyBlock", {
            pos: ye,
            blockName: ee
          }), Me()
        };
        return (0, Qe.jsx)(Xq.c, {
          className: "CustomLobbyBlockEditorOuter",
          close: Me,
          escDoesExit: !0,
          show: Pe,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, Qe.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: se,
            onScroll: () => {
              te.current = se.current.scrollTop
            },
            children: (0, Qe.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(Jx).map((ee => {
                let [Pe, Ne] = ee;
                return (0, Qe.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, Qe.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: xe(Pe)
                  }), (0, Qe.jsx)(Vq.e, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(Ne).map((ee => {
                      let [Pe, {
                        tooltip: Ne,
                        blocks: Me
                      }] = ee;
                      return (0, Qe.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, Qe.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [xe(Pe), (0, Qe.jsx)(Ue.e, {
                            hoverInfo: xe(Ne),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, Qe.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: Me.map((ee => (0, Qe.jsx)(px, {
                            blockName: ee,
                            selectBlock: Re
                          }, ee)))
                        })]
                      }, Pe)
                    }))
                  })]
                }, Pe)
              }))
            })
          })
        })
      })),
      px = (0, qe.memo)((function(ee) {
        var Pe;
        let {
          blockName: Ne,
          selectBlock: Me
        } = ee;
        const qe = (0, Uy.c)(Ne),
          ye = null !== (Pe = void 0 === qe ? void 0 : (0, wy.displayNameOf)(qe)) && void 0 !== Pe ? Pe : Ne,
          Ye = void 0 === qe ? void 0 : (0, wy.descriptionOf)(qe);
        return (0, Qe.jsx)(Ue.i, {
          tooltipInner: (0, Qe.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, Qe.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, Qe.jsx)(se.b, {
                text: ye
              })
            }), Ye && (0, Qe.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, Qe.jsx)(se.b, {
                text: Ye
              })
            })]
          }),
          children: (0, Qe.jsx)(Vq.e, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => Me(Ne),
            children: (0, Qe.jsx)(Ae.c, {
              itemName: Ne,
              amount: 1
            })
          })
        }, Ne)
      }));
    var Ax = Ne(3946);

    function nx() {
      const ee = (0, ie.m)("itemInfo");
      return (0, qe.useMemo)((() => function(ee) {
        return {
          getDefaultItemStat(Pe, Ne) {
            var Me;
            const qe = ee[Pe];
            return "description" === Ne ? null === qe || void 0 === qe ? void 0 : qe.description : null !== (Me = null === qe || void 0 === qe ? void 0 : qe.displayName) && void 0 !== Me ? Me : Pe
          }
        }
      }(ee)), [ee])
    }
    const Ux = (0, qe.memo)((function(ee) {
        var Pe, Ne, Me, ye, te, se, xe, Re, Le, me, he, ue, He, Xe, de, Ve, Fe, Se, je, Ke, ze, We, ke;
        let {
          togglePointerLock: De,
          show: Je,
          onOpen: ve,
          onClose: pe
        } = ee;
        const {
          t: ne
        } = (0, Ze.D)(), Ee = nx(), Te = (0, qe.useRef)(null), ge = (0, qe.useRef)(Ax.c.MobHungerLevel.Hungry), Ge = (0, qe.useRef)(null), re = (0, oe.d)(), Be = (0, qe.useRef)(null), Ce = (0, qe.useRef)(null), fe = Te.current;
        (0, qe.useEffect)((() => {
          if (!Je) return;
          const ee = cQ.f.openPet(Be.current);
          return Ce.current = ee, () => {
            ee.close(), Ce.current = null
          }
        }), [Je]), (0, qe.useEffect)((() => {
          Je && fe && Ce.current.show(function(ee) {
            var Pe;
            let {
              mobType: Ne,
              mobSettings: Me
            } = ee;
            return {
              mobType: Ne,
              variation: null !== (Pe = Me.variation) && void 0 !== Pe ? Pe : "default",
              metaInfo: Me.metaInfo,
              tamed: !(0, LP.B)(Me.ownerDbId)
            }
          }(fe))
        }), [Je, fe]), (0, qe.useEffect)((() => {
          const ee = () => {
            var ee;
            const Pe = Ax.c.getMobHungerLevel(null === (ee = Te.current) || void 0 === ee ? void 0 : ee.mobSettings.petInfo.lastFedAt);
            if (Pe !== ge.current && (ge.current = Pe, re()), Ge.current) {
              var Ne;
              const ee = Date.now(),
                Pe = Ax.c.getNextStateAt(null === (Ne = Te.current) || void 0 === Ne ? void 0 : Ne.mobSettings.petInfo.lastFedAt);
              let Me = Math.floor((Pe - ee) / 1e3),
                qe = "";
              if (Me > 3600) {
                qe += Math.floor(Me / 60 / 60).toString().padStart(2, "0"), qe += ":", Me %= 3600
              }
              const ye = Me % 60;
              qe += Math.floor(Me / 60).toString().padStart(2, "0"), qe += ":", qe += ye.toString().padStart(2, "0"), Ge.current.textContent = qe
            }
          };
          ee();
          const Pe = setInterval(ee, 250);
          return () => {
            clearInterval(Pe)
          }
        }), [fe, re]), (0, le.i)("showPetUi", (ee => {
          let {
            mobType: Pe,
            mobSettings: Ne
          } = ee;
          Te.current = {
            mobType: Pe,
            mobSettings: Ne
          }, Je || ve()
        }));
        const Ie = null === (Pe = Te.current) || void 0 === Pe ? void 0 : Pe.mobSettings.health,
          ie = null === (Ne = Te.current) || void 0 === Ne ? void 0 : Ne.mobSettings.maxHealth,
          Oe = Ax.c.getFriendshipLevelInfo(null !== (Me = null === (ye = Te.current) || void 0 === ye ? void 0 : ye.mobSettings.petInfo.friendshipPoints) && void 0 !== Me ? Me : 0);
        return (0, Qe.jsx)(Xq.c, {
          className: "PetUIOuter",
          close: pe,
          escDoesExit: !0,
          show: Je,
          togglePointerLock: De,
          forcePointerUnlock: Je,
          globallyUniqueKey: "PetUI",
          children: (0, Qe.jsx)("div", {
            className: "PetUI",
            children: (0, Qe.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, Qe.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, Qe.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (te = null === (se = Te.current) || void 0 === se ? void 0 : se.mobSettings.name) && void 0 !== te ? te : "Your Pet"
                }), (0, Qe.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: Be
                })]
              }), (0, Qe.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, LP.B)(null === (xe = Te.current) || void 0 === xe ? void 0 : xe.mobSettings.petInfo.friendshipPoints) && (0, Qe.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, Qe.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: ne("mobAiPlugin:friendshipTitle")
                  }), (0, Qe.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: Ax.c.getIconsFromFriendshipPoints(null !== (Re = Te.current.mobSettings.petInfo.friendshipPoints) && void 0 !== Re ? Re : 0).map(((ee, Pe) => (0, Qe.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, Qe.jsx)(Ae.c, {
                        itemName: ee,
                        amount: 1
                      })
                    }, Pe)))
                  }), (0, Qe.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, Qe.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, Qe.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${Oe.totalPointsForNextLevel>0?Math.max(Oe.pointsIntoCurrentLevel/Oe.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, Qe.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: Ax.c.getFriendshipBarText(Oe)
                      })]
                    })
                  })]
                }), (0, Qe.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, Qe.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: ne("mobAiPlugin:hungerTitle")
                  }), (0, Qe.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: Ax.c.hungerLevelIcons[ge.current].map(((ee, Pe) => (0, Qe.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, Qe.jsx)(Ae.c, {
                        itemName: ee,
                        amount: 1
                      })
                    }, Pe)))
                  }), (0, Qe.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [ne(Ax.c.hungerLevelTranslations[ge.current].translationKey), ge.current !== Ax.c.MobHungerLevel.Starving && !(0, LP.B)(null === (Le = Te.current) || void 0 === Le ? void 0 : Le.mobSettings.petInfo.lastFedAt) && (0, Qe.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [ne("mobAiPlugin:nextFeedIn", {
                        state: ne(Ax.c.hungerLevelTranslations[ge.current + 1].translationKey)
                      }), ":", " ", (0, Qe.jsx)("span", {
                        ref: Ge
                      })]
                    })]
                  })]
                }), (0, Qe.jsx)(Ue.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Qe.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ne("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, Qe.jsxs)("div", {
                    className: Ye()("PetUIQuickStatsItem", {
                      Disabled: (0, LP.B)(Ie) || (0, LP.B)(ie)
                    }),
                    children: [(0, Qe.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Qe.jsx)(Ae.c, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, Qe.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, LP.B)(Ie) || (0, LP.B)(ie) ? "" : (0, Qe.jsxs)(Qe.Fragment, {
                        children: [Math.ceil(Ie), (0, Qe.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(ie)]
                        })]
                      })
                    })]
                  })
                }), (0, Qe.jsx)(Ue.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Qe.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ne("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, Qe.jsxs)("div", {
                    className: Ye()("PetUIQuickStatsItem", {
                      Disabled: (0, LP.B)(null === (me = Te.current) || void 0 === me ? void 0 : me.mobSettings.attackDamage) || Te.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, Qe.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Qe.jsx)(Ae.c, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, Qe.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (he = Te.current) || void 0 === he ? void 0 : he.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, Qe.jsx)(Ue.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Qe.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ne("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, Qe.jsxs)("div", {
                    className: Ye()("PetUIQuickStatsItem", {
                      Disabled: (0, LP.B)(null === (ue = Te.current) || void 0 === ue ? void 0 : ue.mobSettings.secondaryAttackDamage) || Te.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, Qe.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Qe.jsx)(Ae.c, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, Qe.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (He = Te.current) || void 0 === He ? void 0 : He.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, Qe.jsx)(Ue.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Qe.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ne("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, Qe.jsxs)("div", {
                    className: Ye()("PetUIQuickStatsItem", {
                      Disabled: (0, LP.B)(null === (Xe = Te.current) || void 0 === Xe ? void 0 : Xe.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, Qe.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Qe.jsx)(Ae.c, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, Qe.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (de = null === (Ve = Te.current) || void 0 === Ve || null === (Fe = Ve.mobSettings.baseRunningSpeed) || void 0 === Fe ? void 0 : Fe.toFixed(2)) && void 0 !== de ? de : ""
                    })]
                  })
                }), (0, Qe.jsx)(Ue.i, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Qe.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ne("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, Qe.jsxs)("div", {
                    className: Ye()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (Se = Te.current) || void 0 === Se ? void 0 : Se.mobSettings.metaInfo)
                    }),
                    children: [(0, Qe.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Qe.jsx)(Ae.c, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, Qe.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (je = Te.current) || void 0 === je ? void 0 : je.mobSettings.metaInfo) ? (0, Qe.jsx)(we.b, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, LP.B)(null === (Ke = Te.current) || void 0 === Ke ? void 0 : Ke.mobSettings.tameInfo) && (0, Qe.jsxs)(Qe.Fragment, {
                  children: [(0, Qe.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, Qe.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Qe.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Qe.jsx)(Ex, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: Ax.c.feedTextColours[Ax.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Qe.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, Qe.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: Te.current.mobSettings.petInfo.superlikedFoodKnown ? (0, Qe.jsx)(wx, {
                            food: Te.current.mobSettings.petInfo.superlikedFood
                          }) : (0, Qe.jsx)(Ex, {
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
                    }), (0, Qe.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Qe.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Qe.jsx)(Ex, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: Ax.c.feedTextColours[Ax.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Qe.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (ze = Te.current.mobSettings.tameInfo.likedFoods) || void 0 === ze ? void 0 : ze.filter((ee => !Te.current.mobSettings.petInfo.superlikedFoodKnown || ee !== Te.current.mobSettings.petInfo.superlikedFood)).map((ee => (0, Qe.jsx)(wx, {
                          food: ee
                        }, ee)))
                      })]
                    }), (0, Qe.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Qe.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Qe.jsx)(Ex, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: Ax.c.feedTextColours[Ax.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Qe.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (We = Te.current.mobSettings.tameInfo.neutralFoods) || void 0 === We ? void 0 : We.map((ee => (0, Qe.jsx)(wx, {
                          food: ee
                        }, ee)))
                      })]
                    }), (0, Qe.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Qe.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Qe.jsx)(Ex, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: Ax.c.feedTextColours[Ax.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Qe.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (ke = Te.current.mobSettings.tameInfo.dislikedFoods) || void 0 === ke ? void 0 : ke.map((ee => (0, Qe.jsx)(wx, {
                          food: ee
                        }, ee)))
                      })]
                    })]
                  }), Te.current.mobSettings.tameInfo.levelUpBonuses && (0, Qe.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: Ax.c.MAX_LEVEL + 1
                    }).map(((ee, Pe) => {
                      const Ne = Pe;
                      if (0 === Ne) return null;
                      const Me = Te.current.mobSettings.tameInfo.levelUpBonuses[Ne],
                        qe = Ax.c.getBonusDisplayInfo(Ee, Te.current.mobSettings, Te.current.mobType, Me);
                      return (0, Qe.jsxs)("div", {
                        className: Ye()("PetUIFeedDropContainer", {
                          Selected: Ne === Ax.c.getFriendshipLevelInfo(Te.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, Qe.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: Ne
                          }).map(((ee, Pe) => (0, Qe.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, Qe.jsx)(Ae.c, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${Ne}-${Pe}`)))
                        }), (0, Qe.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: qe && (0, Qe.jsx)(Ex, {
                            icon: qe.icon,
                            displayName: qe.displayName,
                            description: qe.description
                          })
                        })]
                      }, Ne)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      wx = (0, qe.memo)((function(ee) {
        let {
          food: Pe,
          includeDescription: Ne = !1
        } = ee;
        const Me = nx(),
          qe = Me.getDefaultItemStat(Pe, "displayName"),
          ye = Me.getDefaultItemStat(Pe, "description");
        return (0, Qe.jsx)(Ex, {
          icon: Pe,
          displayName: qe,
          description: Ne ? ye : null
        })
      })),
      Ex = (0, qe.memo)((function(ee) {
        let {
          icon: Pe,
          displayName: Ne,
          description: Me,
          tintColor: qe,
          className: ye = "PetUIFoodItem"
        } = ee;
        return (0, Qe.jsx)(Ue.i, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, Qe.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, Qe.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, Qe.jsx)(se.b, {
                text: Ne
              })
            }), Me && (0, Qe.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, Qe.jsx)(se.b, {
                text: Me
              })
            })]
          }),
          children: (0, Qe.jsx)("div", {
            className: ye,
            children: (0, Qe.jsx)(Ae.c, {
              itemName: Pe,
              amount: 1,
              tintColor: qe
            })
          })
        })
      }));
    var Tx = Ne(42155);

    function ox(ee) {
      return "inventory" === ee
    }

    function gx(ee) {
      return () => {
        xP.h.toggleDialog(ee)
      }
    }

    function Gx() {
      xP.h.closeDialog()
    }
    const rx = {
        cantCrouchIfNotFullscreen: gx("cantCrouchIfNotFullscreen"),
        makeReport: gx("makeReport"),
        makeDiscordReport: gx("makeDiscordReport"),
        editBook: gx("editBook"),
        editNameTag: gx("editNameTag"),
        inventory: () => {
          if (!me.gameBridge.latest("localPlayerAlive")) return void me.gameBridge.send("closeChest", null);
          const ee = xP.h.topDialog();
          "inventory" === (null === ee || void 0 === ee ? void 0 : ee.menu) && null === ee.opt || xP.h.toggleDialog("inventory")
        },
        writeOnBoard: gx("writeOnBoard"),
        codeEditor: gx("codeEditor"),
        customLobbyBlockEditor: gx("customLobbyBlockEditor"),
        ironChestPasskeyInput: gx("ironChestPasskeyInput"),
        petUi: gx("petUi")
      },
      Bx = (0, qe.memo)((function() {
        var ee, Pe;
        const Ne = (0, xP.v)(),
          Me = null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.menu) && void 0 !== ee ? ee : null,
          ye = null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.opt) && void 0 !== Pe ? Pe : null,
          Ye = (0, ie.m)("fullInventory"),
          te = (0, ue.m)();
        return (0, qe.useEffect)((() => te.whenShown((() => xP.h.registerDialogGate((ee => ! function(ee, Pe) {
          return ee && "ironChestPasskeyInput" === Pe
        }(!me.gameBridge.latest("localPlayerAlive"), ee)))))), [te]), (0, le.i)("appManagerUpdated|menuStack", (ee => {
          const Pe = (0, RP.I)(ee);
          null !== Pe && (0, bN.A)(bN.i, {
            keepsMovement: ox(Pe.menu)
          })
        })), (0, qe.useEffect)((() => {
          null === Me && (0, bN.w)(bN.i)
        }), [Me]), (0, ie.d)("localPlayerAliveSet", (ee => {
          ee || function() {
            (0, kP.j)();
            const ee = xP.h.topDialog();
            null !== ee && DP.has(ee.menu) && xP.h.closeDialog()
          }()
        })), (0, Qe.jsxs)(Qe.Fragment, {
          children: [(0, Qe.jsx)(Lq.h, {
            show: "clientGame" === Me
          }), (0, Qe.jsx)(Hx, {
            show: "cantCrouchIfNotFullscreen" === Me,
            onOpen: rx.cantCrouchIfNotFullscreen,
            onClose: Gx
          }), (0, Qe.jsx)(Kx, {
            show: "makeReport" === Me,
            onOpen: rx.makeReport,
            onClose: Gx
          }), (0, Qe.jsx)(Dx, {
            show: "makeDiscordReport" === Me,
            onOpen: rx.makeDiscordReport,
            onClose: Gx
          }), (0, Qe.jsx)(wl, {
            show: "editBook" === Me,
            onOpen: rx.editBook,
            onClose: Gx
          }), (0, Qe.jsx)(vl, {
            show: "editNameTag" === Me,
            onOpen: rx.editNameTag,
            onClose: Gx
          }), Ye && (0, Qe.jsx)(hx, {
            show: "inventory" === Me,
            onOpen: rx.inventory,
            onClose: Gx,
            variation: "inventory" === Me ? ye : null
          }), (0, Qe.jsx)(xl, {
            show: "inviteLink" === Me,
            onClose: Gx,
            option: "inviteLink" === Me ? ye : null
          }), (0, Qe.jsx)(zt, {
            show: "retentionFeatures" === Me,
            onClose: Gx
          }), (0, Qe.jsx)(Jl, {
            show: "writeOnBoard" === Me,
            onOpen: rx.writeOnBoard,
            onClose: Gx
          }), (0, Qe.jsx)(Tx.CodeEditor, {
            show: "codeEditor" === Me,
            onOpen: rx.codeEditor,
            onClose: Gx,
            isLobbyCode: !1
          }), (0, Qe.jsx)(vx, {
            show: "customLobbyBlockEditor" === Me,
            onOpen: rx.customLobbyBlockEditor,
            onClose: Gx
          }), (0, Qe.jsx)(cl, {
            show: "ironChestPasskeyInput" === Me,
            onOpen: rx.ironChestPasskeyInput,
            onClose: Gx
          }), (0, Qe.jsx)(Ux, {
            togglePointerLock: !0,
            show: "petUi" === Me,
            onOpen: rx.petUi,
            onClose: Gx
          })]
        })
      }));
    var Cx = Ne(38792),
      fx = Ne(5748);
    var Ix = Ne(5951);

    function ix(ee, Pe) {
      (0, qe.useLayoutEffect)((() => {
        let Pe, Ne;
        const Me = requestAnimationFrame((() => {
          Ne = setTimeout((() => {
            Ne = void 0;
            const Me = ee();
            Pe = "function" === typeof Me ? Me : void 0
          }), 0)
        }));
        return () => {
          var ee;
          cancelAnimationFrame(Me), clearTimeout(Ne), null === (ee = Pe) || void 0 === ee || ee()
        }
      }), Pe)
    }

    function Ox(ee, Pe) {
      const Ne = Math.max(1, Math.round(ee));
      return {
        width: Math.max(1, Math.round(Ne * Pe)),
        height: Ne,
        fontSizePx: Ne
      }
    }
    const cx = [5, 5, 5],
      ax = [7, 4, 4, 4];

    function bx(ee) {
      return ee.reduce(((ee, Pe) => ee + Pe), 0)
    }

    function eR(ee, Pe, Ne, Me) {
      const qe = ee.getContext("2d");
      if (!qe) return null;
      const ye = Pe.color,
        Ye = Pe.fontWeight,
        te = Pe.fontFamily;
      let le = Ox(parseFloat(Pe.fontSize) * (window.devicePixelRatio || 1), Ne);
      const se = () => {
        ee.width = le.width, ee.height = le.height, qe.fillStyle = ye, qe.textAlign = "center", qe.textBaseline = "middle", qe.font = `${Ye} ${le.fontSizePx}px ${te}`
      };
      se();
      const Qe = function(ee, Pe) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const Ne = new ResizeObserver((ee => {
            var Ne, Me;
            const qe = ee[ee.length - 1],
              ye = null === (Ne = qe.devicePixelContentBoxSize) || void 0 === Ne || null === (Me = Ne[0]) || void 0 === Me ? void 0 : Me.blockSize,
              Ye = null !== ye && void 0 !== ye ? ye : qe.contentRect.height * (window.devicePixelRatio || 1);
            Ye > 0 && Pe(Ye)
          })),
          Me = () => {
            try {
              Ne.observe(ee, {
                box: "device-pixel-content-box"
              })
            } catch {
              Ne.observe(ee)
            }
          };
        Me();
        let qe = null;
        const ye = () => {
            Ye(), Ne.unobserve(ee), Me()
          },
          Ye = () => {
            var ee, Pe;
            null === (ee = qe) || void 0 === ee || ee.removeEventListener("change", ye), qe = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (Pe = qe) || void 0 === Pe || Pe.addEventListener("change", ye)
          };
        return Ye(), () => {
          var ee;
          Ne.disconnect(), null === (ee = qe) || void 0 === ee || ee.removeEventListener("change", ye)
        }
      }(ee, (ee => {
        const Pe = Ox(ee, Ne);
        Pe.width === le.width && Pe.height === le.height && Pe.fontSizePx === le.fontSizePx || (le = Pe, se(), Me())
      }));
      return {
        ctx: qe,
        reset: se,
        fontSizePx: () => le.fontSizePx,
        stop: Qe
      }
    }

    function PR(ee) {
      var Pe;
      null === (Pe = ee.current) || void 0 === Pe || Pe.call(ee), ee.current = null
    }
    const NR = (0, qe.memo)((function(ee) {
      let {
        show: Pe,
        asText: Ne
      } = ee;
      const Me = (0, qe.useRef)(null),
        ye = (0, qe.useRef)(null),
        Ye = (0, qe.useRef)(null),
        te = (0, qe.useRef)(null),
        le = (0, qe.useRef)(null);
      (0, qe.useEffect)((() => () => {
        PR(le)
      }), []);
      const se = (0, ue.m)();
      return (0, qe.useEffect)((() => se.whenShown((() => {
        let ee = 0,
          Pe = 0,
          Ne = performance.now(),
          Me = 0;
        const qe = (0, SY.$)((() => {
          var qe, ye, le;
          ee++, Pe++;
          const se = performance.now();
          if (se - Ne < 1e3) return;
          const Qe = Math.round(ee / (se - Ne) * 1e3);
          if (Ye.current = Qe, null === (qe = te.current) || void 0 === qe || qe.call(te, Qe), ee = 0, Ne = se, Qe >= 55) return void(Me = 0);
          if (Me += 1, Me < 15) return;
          const xe = null !== (ye = Se.k.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== ye ? ye : 0,
            [Re, he] = zq.b.get("minChunkAddDist");
          if (function(ee, Pe) {
              const Ne = me.gameBridge.lookup("SF", null);
              return null !== Ne && (Ne.horizontal > ee || Ne.vertical > Pe)
            }(Re, he) && (null !== (le = Se.k.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== le ? le : 0) + 432e5 < Date.now() && xe < 3) {
            Se.k.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            JM.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((ee => {
              "notificationTornDown" !== ee && (ee ? (me.gameBridge.send("setChunkAddDistance", {
                horizontal: Re,
                vertical: he
              }), Se.k.setItem("chunkHorizAddDist", Re), Se.k.setItem("chunkVertAddDist", he), Le.l.Dx("updatedChunkLoadDist"), Se.k.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Se.k.setItem("decreaseLoadDistPromptDeniedCount", xe + 1))
            }))
          }
        }));
        let ye = performance.now();
        Pe = 0;
        let le = null,
          se = !document.hidden,
          Qe = !1;

        function xe() {
          const ee = performance.now() - ye,
            Ne = 1e3 * Pe / ee;
          se && !Qe && (null === le && (le = Ne), fx.e.setFps(Ne, le)), Pe = 0, ye = performance.now()
        }
        let Re = setInterval(xe, Ix.e);

        function he() {
          Pe = 0, ye = performance.now(), clearInterval(Re), Re = setInterval(xe, Ix.e)
        }

        function ue() {
          const ee = se;
          se = !document.hidden, !ee && se && he()
        }
        document.addEventListener("visibilitychange", ue);
        const He = (0, Le.m)(Kq.x, (ee => {
          const Pe = Qe;
          Qe = (0, Kq.E)(ee), Pe && !Qe && he()
        }));
        return () => {
          qe(), document.removeEventListener("visibilitychange", ue), He(), clearInterval(Re)
        }
      }))), [se]), ix((() => {
        if (Ne) {
          PR(le);
          const ee = document.createTextNode("");
          ye.current.appendChild(ee);
          const Pe = function(ee) {
            return Pe => {
              const Ne = Pe.toString();
              ee.data !== Ne && (ee.data = Ne)
            }
          }(ee);
          return te.current = Pe, null !== Ye.current && Pe(Ye.current), () => {
            ee.remove(), te.current = null
          }
        }
        if (!Pe || te.current) return;
        const ee = Me.current,
          qe = window.getComputedStyle(ee.parentElement),
          se = eR(ee, qe, 3, (() => {
            var ee;
            null !== Ye.current && (null === (ee = te.current) || void 0 === ee || ee.call(te, Ye.current))
          }));
        if (!se) return;
        PR(le), le.current = se.stop;
        const {
          ctx: Qe,
          reset: xe
        } = se, Re = Pe => {
          xe(), Qe.fillText(Pe.toString(), ee.width / 2, ee.height / 2)
        };
        te.current = Re, null !== Ye.current && Re(Ye.current)
      }), [Pe, Ne]), (0, Qe.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: Pe ? "flex" : "none"
        },
        children: [(0, Qe.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), Ne && (0, Qe.jsx)("span", {
          className: "FpsText",
          ref: ye
        }), !Ne && (0, Qe.jsx)("canvas", {
          className: "FpsCanvas",
          ref: Me,
          width: 48,
          height: 16
        })]
      })
    }));

    function MR(ee) {
      return Math.sign(ee) * Math.round(100 * Math.abs(ee))
    }

    function qR(ee) {
      let {
        getCoordinates: Pe,
        showChunkCoords: Ne,
        columns: Me
      } = ee;
      const ye = (0, qe.useRef)(null);
      return ix((() => {
        const ee = ye.current,
          qe = window.getComputedStyle(ee.parentElement);
        let Ye = !0,
          te = null;
        const le = eR(ee, qe, bx(Me), (() => {
          var ee;
          Ye = !0, null === (ee = te) || void 0 === ee || ee()
        }));
        if (!le) return;
        const {
          ctx: se,
          reset: Qe
        } = le;
        let xe = 0,
          Re = 0,
          Le = 0,
          he = 0,
          ue = 0,
          He = 0;
        const Xe = () => {
          Ye = !0
        };
        document.fonts.load(se.font).then(Xe, Xe);
        const de = () => {
          Qe(), Xe()
        };
        ee.addEventListener("contextrestored", de);
        let Ve = performance.now();
        const Fe = () => {
          var qe, ye, te, de, Fe, Se;
          const Ze = performance.now();
          Ze - Ve >= 1e3 && (Ve = Ze, Qe(), Xe());
          const [je, Ke, ze] = Pe(), We = MR(je), ke = MR(Ke), De = MR(ze);
          let Je = null;
          if (Ne) {
            const ee = me.gameBridge.lookup("localPos", null);
            Je = (0, LP.P)(ee[0], ee[1], ee[2])
          }
          const ve = null !== (qe = null === (ye = Je) || void 0 === ye ? void 0 : ye[0]) && void 0 !== qe ? qe : 0,
            pe = null !== (te = null === (de = Je) || void 0 === de ? void 0 : de[1]) && void 0 !== te ? te : 0,
            Ae = null !== (Fe = null === (Se = Je) || void 0 === Se ? void 0 : Se[2]) && void 0 !== Fe ? Fe : 0;
          if (!Ye && We === xe && ke === Re && De === Le && ve === he && pe === ue && Ae === He) return;
          Ye = !1, xe = We, Re = ke, Le = De, he = ve, ue = pe, He = Ae;
          const ne = [(We / 100).toFixed(2), (ke / 100).toFixed(2), (De / 100).toFixed(2)];
          Je && ne.unshift(`${ve} ${pe} ${Ae}`), se.clearRect(0, 0, ee.width, ee.height);
          const Ue = ee.height / 2;
          let we = 0;
          const Ee = le.fontSizePx();
          for (let ee = 0; ee < ne.length; ee++) {
            const Pe = Ee * Me[ee];
            se.fillText(ne[ee], we + Pe / 2, Ue, Pe), we += Pe
          }
        };
        te = Fe;
        const Se = (0, SY.cb)(Fe);
        return () => {
          Se(), le.stop(), ee.removeEventListener("contextrestored", de)
        }
      }), [Pe, Ne, Me]), (0, Qe.jsx)("div", {
        className: "CoordinateUI",
        children: (0, Qe.jsx)("canvas", {
          ref: ye,
          className: "CoordinateCanvas",
          width: 16 * bx(Me),
          height: 16
        })
      })
    }
    const yR = (0, qe.memo)((function() {
        const ee = (0, qe.useCallback)((() => {
          const ee = me.gameBridge.lookup("localPos", null);
          return [ee[0], ee[1], ee[2]]
        }), []);
        return (0, Qe.jsx)(qR, {
          getCoordinates: ee,
          showChunkCoords: !1,
          columns: cx
        })
      })),
      YR = (0, qe.memo)((function() {
        const ee = (0, qe.useCallback)((() => {
          const ee = me.gameBridge.lookup("localPos", null),
            Pe = Ol.d.ix;
          let Ne = ee[0] % Pe,
            Me = ee[1] % Pe,
            qe = ee[2] % Pe;
          return Ne < 0 && (Ne += Pe), Me < 0 && (Me += Pe), qe < 0 && (qe += Pe), [Ne, Me, qe]
        }), []);
        return (0, Qe.jsx)(qR, {
          getCoordinates: ee,
          showChunkCoords: !0,
          columns: ax
        })
      }));
    var tR = Ne(2882),
      lR = Ne(1979);
    const sR = (0, qe.memo)((function() {
      const ee = (0, Fe.d)("maxAuraLevel");
      return 0 === ee ? null : (0, Qe.jsx)(QR, {
        maxLevel: ee
      })
    }));

    function QR(ee) {
      let {
        maxLevel: Pe
      } = ee;
      const Ne = (0, Fe.d)("auraPerLevel"),
        Me = (0, qe.useRef)(Ne);
      Me.current = Ne;
      const [ye, Ye] = (0, qe.useState)((() => {
        var ee;
        return null !== (ee = me.gameBridge.latest("aura")) && void 0 !== ee ? ee : void 0
      })), [te, le] = (0, qe.useState)((() => Ps(ye, Ne, Pe))), [se, xe] = (0, qe.useReducer)((ee => ee + 1), 0), Re = (0, qe.useRef)(null), Le = (0, qe.useRef)([]), he = (0, qe.useRef)({
        width: 0,
        level: 0
      }), ue = (0, qe.useRef)(null), He = (0, qe.useRef)(null), Xe = (0, qe.useRef)(!1);

      function de() {
        clearTimeout(He.current), clearTimeout(ue.current), He.current = null, ue.current = null, Le.current = [], he.current = {
          width: 0,
          level: 0
        }, Xe.current = !0, Ye(void 0), le(0)
      }

      function Ve(ee) {
        He.current && clearTimeout(He.current), He.current = setTimeout((() => {
          const Ne = Xe.current ? void 0 : ye;
          Xe.current = !1;
          const qe = Me.current,
            te = es(ee, qe);
          if (null === te) return He.current = null, void Ye(ee);
          const le = Math.floor(Ne / qe),
            se = Ps(ee, qe, Pe);
          ee > Ne && Gl.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), te > le ? (te % 5 === 0 && Gl.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), xe(), Le.current.push({
            width: 100,
            level: le
          })) : te < le && Le.current.push({
            width: 0,
            level: le
          }), ee === Ne && te === le || Le.current.push({
            width: se,
            level: te
          }), Ye(ee), Ze()
        }), 50)
      }(0, qe.useEffect)((() => () => {
        je(), clearTimeout(He.current), He.current = null
      }), []), (0, ie.d)("aura", (ee => {
        null !== ee ? Ve(ee) : de()
      }));
      const Se = (0, qe.useRef)(Ve);

      function Ze() {
        if (null !== ue.current) return;
        if (0 === Le.current.length) return;
        const {
          width: ee,
          level: Pe
        } = Le.current.shift();
        let Ne;
        if (Pe !== he.current.level && Pe > he.current.level !== ee > he.current.width) {
          const Me = Pe > he.current.level;
          Ne = Me ? ee : 100 - ee, Re.current.style.transition = "none", Re.current.style.width = Me ? "0%" : "100%", Re.current.offsetWidth
        } else Ne = Math.abs(ee - he.current.width);
        const Me = 100 * Ne / 20;
        Re.current.style.transition = `width ${Me}ms linear`, le(ee), he.current = {
          width: ee,
          level: Pe
        }, Le.current.length > 0 && (ue.current = setTimeout((() => {
          ue.current = null, Ze()
        }), Me))
      }

      function je() {
        clearTimeout(ue.current), ue.current = null, Le.current = []
      }
      Se.current = Ve, (0, qe.useEffect)((() => (0, Dy.k)((() => {
        de();
        const ee = me.gameBridge.latest("aura");
        null !== ee && Se.current(ee)
      }))), []);
      const Ke = es(ye, Ne),
        ze = null !== Ke;
      return (0, qe.useLayoutEffect)((() => {
        if (je(), !ze) return;
        const ee = Ps(ye, Ne, Pe);
        he.current = {
          width: ee,
          level: Ke
        }, le(ee)
      }), [ze]), (0, We.h)(), ze ? (0, Qe.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, Qe.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, Qe.jsx)(lR.c, {
            showSignal: se,
            particleElement: (0, Qe.jsx)("img", {
              src: (0, jl.g)("glint"),
              alt: ""
            })
          }), (0, Qe.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, jl.g)("glint"),
            alt: "aura"
          }), (0, Qe.jsx)("div", {
            className: "AuraBarLabelText",
            children: Ke
          })]
        }), (0, Qe.jsx)(Vq.e, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, Qe.jsx)("div", {
            ref: Re,
            className: "AuraBarBackground",
            style: {
              width: `${te}%`
            }
          })
        })]
      }) : null
    }
    var xR = Ne(5347);

    function RR(ee) {
      ee.timed && (ee.endedAnimation = ee.timed.animation, ee.timed = null)
    }
    const LR = (0, qe.memo)((function() {
      const ee = (0, qe.useRef)(null),
        Pe = (0, qe.useRef)(null),
        Ne = (0, qe.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, le.i)("middleScreenBarInitiate", (ee => {
        var Me;
        let {
          duration: qe,
          lP: ye,
          horizBarRemOffset: Ye
        } = ee;
        const te = Ne.current;
        RR(te);
        const le = Pe.current;
        if (!(qe >= 0) || !le) return;
        null === (Me = te.endedAnimation) || void 0 === Me || Me.cancel(), te.endedAnimation = null;
        const se = le.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: qe,
          fill: "forwards"
        });
        te.timed = {
          lP: ye,
          horizBarRemOffset: Ye,
          animation: se
        }
      })), (0, le.i)("middleScreenBarRemove", (() => {
        RR(Ne.current)
      })), (0, qe.useEffect)((() => {
        const Me = Ne.current;
        let qe = Number.NaN,
          ye = Number.NaN,
          Ye = Number.NaN;
        return (0, SY.X)((() => {
          var Ne, te, le, se;
          const Qe = ee.current,
            xe = Pe.current;
          if (!Qe || !xe) return;
          null !== (Ne = Me.timed) && void 0 !== Ne && Ne.lP && "finished" === Me.timed.animation.playState && RR(Me), null === (te = Me.endedAnimation) || void 0 === te || te.cancel(), Me.endedAnimation = null;
          let Re = Me.timed ? 1 : 0;
          if (!Me.timed) {
            const ee = me.gameBridge.lookup("momentumFrac", null);
            Re = ee > 0 ? 1 : 0, ee !== Ye && (Ye = ee, xe.style.transform = `scaleX(${ee})`)
          }
          const Le = null !== (le = null === (se = Me.timed) || void 0 === se ? void 0 : se.horizBarRemOffset) && void 0 !== le ? le : 0;
          Le === qe && Re === ye || (qe = Le, ye = Re, Qe.style.transform = `translateX(calc(-50% + ${Le}rem)) scaleX(${Re})`)
        }))
      }), []), (0, Qe.jsx)("div", {
        className: "MiddleScreenBar",
        ref: ee,
        children: (0, Qe.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: Pe
        })
      })
    }));
    var mR = Ne(7378),
      hR = Ne(5704);

    function uR() {
      const {
        t: ee
      } = (0, Ze.D)(), Pe = (0, le.k)("serverUpdating", null), Ne = (0, hR.d)(250, null !== Pe);
      return null === Pe || Ne - Pe > 3e4 ? null : (0, Qe.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, Qe.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: ee("updateWaiting:updatingIn", {
            countdown: (0, mR.l)(Pe - Ne)
          })
        }), (0, Qe.jsx)("div", {
          children: ee("updateWaiting:bringYouBack")
        })]
      })
    }
    var HR = Ne(42301),
      XR = Ne(2632),
      dR = Ne(2614);
    const VR = [{
        translationKey: "general:interact"
      }],
      FR = (0, qe.memo)((function() {
        var ee;
        const Pe = (0, Fe.d)("crosshairText"),
          {
            interactPrompt: Ne,
            blockText: Me,
            neededTool: ye
          } = (0, ie.m)("crosshairTarget"),
          {
            isTouchScreen: Ye
          } = (0, Ve.m)(["isTouchScreen"]),
          te = (0, ae.v)(),
          xe = (0, XR.c)("alt-fire");
        (0, qe.useEffect)((() => {
          me.gameBridge.send("setCrosshairInteractPrompt", !Ye || te ? "key" : "touch")
        }), [Ye, te]);
        const [Re, Le] = (0, qe.useReducer)((ee => ee + 1), 0);
        (0, le.i)("customBindingsChanged", Le);
        const he = null !== Ne && (te && null !== xe || !Ye && null !== (0, Zl.u)("alt-fire"));
        let ue = null;
        null !== Me ? ue = Me : null !== Pe && "" !== Pe ? ue = Pe : null !== ye && (ue = [{
          icon: ye,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const He = (0, qe.useRef)(null),
          Xe = JSON.stringify(he ? null !== (ee = Ne.label) && void 0 !== ee ? ee : VR : ue);
        var de;
        return (0, Mq.f)(he || !!ue, He, Xe), he ? (0, Qe.jsxs)("div", {
          ref: He,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, Qe.jsx)(dR.e, {
            noaAction: "alt-fire"
          }), (0, Qe.jsx)(se.b, {
            text: null !== (de = Ne.label) && void 0 !== de ? de : VR
          })]
        }) : ue ? (0, Qe.jsx)("div", {
          ref: He,
          className: "CrosshairText SmallTextBold",
          children: (0, Qe.jsx)(se.b, {
            text: ue
          })
        }) : null
      }));
    var SR = Ne(5353);
    const ZR = (0, qe.memo)((function() {
      var ee;
      const {
        interactPrompt: Pe
      } = (0, ie.m)("crosshairTarget"), {
        menuStack: Ne
      } = (0, Ve.m)(["menuStack"]), Me = (0, le.k)("aimingOverlay", "none"), qe = (0, JP.j)(), ye = (0, SR.b)();
      return null === Pe || Ne.length > 0 || "sniper" === Me || qe || ye ? null : (0, Qe.jsx)(jR, {
        label: null !== (ee = Pe.label) && void 0 !== ee ? ee : VR
      })
    }));

    function jR(ee) {
      let {
        label: Pe
      } = ee;
      const Ne = (0, HM.k)(UN.d.Interact, !1);
      return (0, qe.useEffect)((() => (Le.l.Dx(HP.z), () => {
        Le.l.Dx(HP.z)
      })), []), (0, Qe.jsx)("div", {
        ref: Ne,
        className: "TouchInteractHit",
        children: (0, Qe.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, Qe.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, Qe.jsx)(we.b, {
              name: "hand-back-point-up"
            })
          }), (0, Qe.jsx)(se.b, {
            text: Pe
          })]
        })
      })
    }
    var KR = Ne(38795),
      zR = Ne(2408),
      WR = Ne(38809);
    const kR = "ScreenshotMode";
    let DR = [];
    const JR = new Set;

    function vR(ee) {
      DR = ee;
      for (const Pe of JR) Pe(ee)
    }
    const pR = (0, qe.memo)((function() {
      const {
        screenshotMode: ee,
        isTouchScreen: Pe,
        menuStack: Ne
      } = (0, Ve.m)(["screenshotMode", "isTouchScreen", "menuStack"]), Me = Ne.length > 0, ye = (0, ie.m)("localPlayerAlive");
      return (0, qe.useEffect)((() => {
        !ee || !Me && Pe && ye || (0, KR.h)()
      }), [ee, Me, Pe, ye]), (0, qe.useEffect)((() => KR.h), []), (0, qe.useEffect)((() => {
        if (ee) return document.documentElement.classList.add(kR), (0, wN.i)(AN.u.ScreenshotMode, AN.u.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(kR), (0, wN.i)(AN.u.ScreenshotMode, 0, "screenshotMode")
        }
      }), [ee]), ee ? (0, OY.createPortal)((0, Qe.jsx)(AR, {}), document.body) : null
    }));

    function AR() {
      const {
        t: ee
      } = (0, Ze.D)(), [Pe, Ne] = (0, qe.useState)(!1), [Me, ye] = (0, qe.useState)(0), [Ye, te] = (0, qe.useState)(null), le = function() {
        const [ee, Pe] = (0, qe.useState)(DR);
        return (0, qe.useEffect)((() => (JR.add(Pe), Pe(DR), () => {
          JR.delete(Pe)
        })), []), ee
      }(), se = (0, qe.useRef)(), xe = (0, qe.useRef)(!1);
      (0, qe.useEffect)((() => () => {
        clearTimeout(se.current)
      }), []);
      const Re = ee => {
          clearTimeout(se.current), te(ee), ee && (se.current = setTimeout((() => {
            te(null)
          }), 2e3))
        },
        Le = (Pe, Ne) => {
          switch (Pe) {
            case "saved":
              Re(ee("screenshotMode:saved"));
              break;
            case "denied":
              Re(ee("screenshotMode:denied"));
              break;
            case "needsTap":
              DR.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), Re(ee("screenshotMode:saveWaitingFirst"))) : vR([...DR, Ne])
          }
        },
        me = Pe => {
          console.error("Screenshot mode: the photo wasn't saved", Pe), Re(ee(Pe instanceof KR.b ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, Qe.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, Qe.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, Qe.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), Me > 0 && (0, Qe.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, Me), (0, Qe.jsx)(Vq.e, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": ee("screenshotMode:back"),
          onClick: KR.h,
          children: (0, Qe.jsx)(we.b, {
            name: "arrow-left"
          })
        }), (0, Qe.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": ee("screenshotMode:takePhoto"),
          "aria-busy": Pe,
          onClick: () => {
            (async () => {
              if (!Pe) {
                Ne(!0), Re(null);
                try {
                  const ee = await (0, KR.k)();
                  ye((ee => ee + 1)), Le(await (0, WR.d)(ee), ee)
                } catch (ee) {
                  me(ee)
                } finally {
                  Ne(!1)
                }
              }
            })()
          },
          children: (0, Qe.jsx)(we.b, {
            name: "camera-alt"
          })
        }), null !== Ye ? (0, Qe.jsx)(Vq.e, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: Ye
        }) : le.length > 0 && (0, Qe.jsxs)(Vq.e, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (xe.current) return;
            xe.current = !0;
            const [ee] = DR;
            vR(DR.slice(1));
            const Pe = Pe => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", Pe), (0, zR.b)(ee, ee.name), Le("saved", ee)
            };
            (0, WR.g)(ee).then((Ne => {
              "needsTap" === Ne ? Pe(Ne) : Le(Ne, ee)
            }), Pe).catch(me).finally((() => {
              xe.current = !1
            }))
          },
          children: [(0, Qe.jsx)(we.b, {
            name: "image"
          }), ee("screenshotMode:savePhoto"), le.length > 1 && ` (${le.length})`]
        })]
      })
    }
    var nR = Ne(7819),
      UR = Ne(7889);
    const wR = (0, qe.forwardRef)((function(ee, Pe) {
        let {
          text: Ne,
          className: Me,
          children: qe
        } = ee;
        return Ne.hasText ? (0, Qe.jsx)("div", {
          ref: Pe,
          className: Ye()("HudTextPanel", Me, {
            NoBackground: !Ne.showBackground
          }),
          children: null !== qe && void 0 !== qe ? qe : (0, Qe.jsx)(se.b, {
            text: Ne.content
          })
        }) : null
      })),
      ER = (0, qe.memo)((function() {
        const ee = (0, Fe.m)("middleTextTop"),
          [Pe, Ne] = (0, qe.useState)(null),
          Me = (0, Ey.D)(Pe);
        return ee.hasText ? (0, Qe.jsx)("div", {
          className: Ye()("MiddleTextTopContainer", {
            MiddleTextTopBelow: Me
          }),
          children: (0, Qe.jsx)(wR, {
            ref: Ne,
            className: "MiddleTextTop",
            text: ee
          })
        }) : null
      })),
      TR = (0, qe.memo)((function() {
        const ee = (0, Fe.c)();
        return (0, Qe.jsx)(Qe.Fragment, {
          children: ee.map(((ee, Pe) => (0, Qe.jsx)(wR, {
            className: "HeaderChip",
            text: ee
          }, Pe)))
        })
      }));
    var oR = Ne(767),
      gR = Ne(7114);
    const GR = (0, qe.memo)((function() {
      const {
        t: ee
      } = (0, Ze.D)(), [Pe, Ne] = (0, qe.useState)(!1), Me = (0, qe.useRef)(!1), ye = function(ee) {
        let {
          gameNameWithVariation: Pe,
          lobbyName: Ne
        } = ee;
        if ((0, oR.h)(Pe)) return "customGame";
        if ((0, Ot.t)(Ne)) return "lobby";
        return null
      }((0, ie.m)("connectedGame"));
      if (!ye || Pe) return null;
      const Ye = gR.b[ye];
      return (0, Qe.jsx)(Ue.i, {
        tooltipInner: (0, Qe.jsx)("div", {
          children: ee(Ye.reportButtonTooltip)
        }),
        children: (0, Qe.jsx)("div", {
          children: (0, Qe.jsx)(Sq.X, {
            onClick: () => {
              Me.current || (Me.current = !0, (0, gR.c)(Ye).then((ee => {
                null !== ee && void 0 !== ee && ee.selectedPolicyId && (me.gameBridge.send("reportLobbyOrGame", {
                  target: ye,
                  policy: ee.selectedPolicyId,
                  details: ee.sY
                }), Ne(!0))
              })).finally((() => {
                Me.current = !1
              })))
            }
          })
        })
      })
    }));
    var rR = Ne(12781),
      BR = Ne(42319),
      CR = Ne(39121),
      fR = Ne(42323),
      IR = Ne(38880),
      iR = Ne(3955),
      OR = Ne(3443),
      cR = Ne(3474),
      aR = Ne.n(cR);
    const bR = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      eL = "EV_boolean",
      PL = "EV_double",
      NL = "EV_string",
      ML = "EV_doubleArr",
      qL = "EV_armour",
      yL = "EV_other",
      YL = "EV_cosmetics",
      tL = "OEV_boolean",
      lL = "OEV_int",
      sL = "OEV_double",
      QL = "OEV_string",
      xL = "OEV_stringArr",
      RL = "OEV_meshScaling",
      LL = "IV_int",
      mL = "IV_string",
      hL = "IV_doubleArr",
      uL = "IV_double",
      HL = "HV_int",
      XL = "HV_slots",
      dL = "EnvV_string",
      VL = "EnvV_double",
      FL = "EnvV_doubleArr",
      SL = "EnvV_boolean",
      ZL = {
        type: NL,
        name: NL,
        position: ML,
        rotation: ML,
        scale: PL,
        speed: PL,
        jumping: eL,
        crouching: eL,
        cameraPitch: PL,
        armSwinging: eL,
        heldItemName: NL,
        heldItemEnchantmentTier: NL,
        pose: NL,
        followingEId: NL,
        ridingVehicleEId: NL,
        leaderboardTop: NL,
        meshKind: NL,
        meshOpts: NL,
        followingOffset: ML,
        shouldMatchFollowingEntityRotation: eL,
        meshOffset: ML,
        baseRenderHeading: PL,
        armour: qL,
        jR: yL,
        playerCustomisations: YL,
        variation: NL,
        metaInfo: NL,
        soundName: NL,
        volume: PL,
        refDistance: PL,
        maxHearDist: PL,
        rate: PL,
        aiState: NL,
        meshAttachments: NL,
        meshParticleSystems: NL
      },
      jL = {
        opacity: sL,
        zIndex: lL,
        overlayColour: QL,
        canSee: tL,
        meshScaling: RL,
        nameTagInfo: QL,
        multilineTextBox: QL,
        hasPriorityNametag: tL,
        ranks: xL,
        nameColour: QL,
        _isAlive: tL,
        _invisibleEffect: tL,
        _invincible: tL,
        killfeedColour: QL,
        hideNameSeed: lL,
        _glowingEffect: tL,
        lockHeadToBody: tL
      },
      KL = {
        itemName: mL,
        amount: LL,
        position: hL,
        size: uL,
        attributes: mL
      },
      zL = {
        skyBox: dL,
        fogColourOverride: dL,
        fogChunkDistanceOverride: VL,
        cameraTint: FL,
        fogOnSkybox: SL,
        fogBlockDistanceOverride: VL
      },
      WL = {
        type: "array",
        items: "double"
      },
      kL = {
        type: "array",
        items: "int"
      },
      DL = {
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
      JL = {
        type: "map",
        values: WL
      };

    function vL(ee, Pe) {
      return {
        type: "record",
        name: ee,
        fields: [{
          name: "x",
          type: Pe
        }]
      }
    }
    const pL = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", vL(tL, "boolean"), vL(lL, "int"), vL(sL, "double"), vL(QL, "string"), vL(xL, {
              type: "array",
              items: "string"
            }), vL(RL, JL)]
          }]
        }
      },
      AL = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", vL(eL, "boolean"), vL(PL, "double"), vL(NL, "string"), vL(ML, WL), vL(qL, DL), vL(yL, pL), vL(YL, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      nL = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", vL(LL, "int"), vL(mL, "string"), vL(uL, "double"), vL(hL, WL)]
          }]
        }
      },
      UL = {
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
      wL = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", vL(HL, "int"), vL(XL, UL)]
        }]
      },
      EL = {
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
      TL = {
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
      oL = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", vL(dL, "string"), vL(VL, "double"), vL(FL, WL), vL(SL, "boolean")]
          }]
        }
      },
      gL = [{
        name: "KR",
        type: "record",
        fields: [{
          name: "pos",
          type: kL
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
          type: kL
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
      GL = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "de",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "Se",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "Ze",
              type: ["null", "string", WL],
              default: null
            }, {
              name: "je",
              type: ["null", "double"],
              default: null
            }, {
              name: "Ke",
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
          name: "Ay",
          type: "string"
        }, {
          name: "ny",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "Uy",
          type: "double"
        }, {
          name: "wy",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "yP",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: WL
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "FM",
          type: "string"
        }, {
          name: "yY",
          type: ["null", "double"],
          default: null
        }, {
          name: "YY",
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
          name: "hP",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "uP",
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
      rL = [{
        name: "position",
        type: WL
      }, {
        name: "direction",
        type: WL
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

    function BL() {
      const ee = [{
        name: "entities",
        type: {
          type: "map",
          values: AL
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: nL
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: rL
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
              items: wL
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", EL],
        default: null
      }];
      return ee.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "FM",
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
      }), ee.push({
        name: "uiElements",
        type: TL
      }, {
        name: "environment",
        type: oL
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: gL
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: GL
        }
      }), ee
    }
    const CL = {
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
                name: "tR",
                type: "int"
              }, {
                name: "position",
                type: WL
              }, {
                name: "direction",
                type: WL
              }, {
                name: "easing",
                type: WL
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
    let fL;

    function IL(ee) {
      if (9 === ee) return fL ??= (Pe = [{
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
            name: "zR",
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
              type: kL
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
            fields: BL()
          }
        }
      }, CL], aR().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: Pe
      }, {
        gx: Object.create(null)
      })), fL;
      var Pe
    }
    var iL = Ne(5876);
    let OL, cL, aL, bL;
    const em = 12;
    var Pm, Nm;
    const Mm = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 127, 128, 16, 512, 129, 15, 3, 2, 4, 1023, 31, 18, 32, 5, 24, 10, 19, 64, 65535, null, 33554432, 67108864, 151, 152, 153, !0, 148, 9, 11];

    function qm(ee) {
      return typeof Qh !== Mm[5] && Qh ? (new Qh).decode(new xh(ee)) : typeof Rh !== Mm[5] && Rh ? Rh.from(ee).toString("utf-8") : hh(ee)
    }

    function ym() {}

    function Ym() {
      Ym = function() {}
    }
    var tm, lm;
    Ym(Pm = {}, Nm = ["}E2fs(.o;Au_TQvwLE7", "31XVa#@*nF;*%WRdSLbHC`4}QkL28@vSI_TpiYfz", 'pCy">glm.iDk^vZ+,"K|l;wmA9"KQ7L{f!W!j3">S9C', "g&Zr)Wj*<}R2K#5lREw*vf4[S2!aKQ?wi7Agd(NYD", 'JP+($QoIMjFeGiw>R{PpG"}J', 'gRj"|)HDGK', "re/|r=y}]_2{0xid*GnfM", "^5&V^m=:F_tZ#i(>", '("MrgO/56>,,W#NSY^~k7WJY;APjU3WEo%R%', "rnLD@eTXU}|v*7", "=Bq%g3(XX_eL2WY.0UI,4=!)TiyAt7", "@={%obDzjkMfI@nS$&`=xgAQ45)0t7uS2z", "pCEMbgnE`u65I`1Zv%J", "7{G(Gwko|^cFei~lG_/fV", 'mp2DFxgjN2>mlSh1E=LD{*wI9u3^IJiQ`9?k7oW">!`z$IP.:9~(Iw]zu2g&z', '`^vM]i)Y;F]`4x=r8`x.H)QY^}te"ULdZG$!&(/m0Lcj3;GV#"]A`Qt', '2S{<tn:6%qn2!,T>H!u||5<X0PRDwSzMp95"z[{DK>il2ZpdlZU*9Eg**5TPz', "Ajt!J4C5ToU?iYBQ]w_!&@aQ9qS#Za?SJlr(bgvY3!^^2Hk", '{n!D*T<>nPf(aQq{jP0%eo?"^y&fCb=@N1]!cn5.wq3jy&sh"1MDl;UzH', "@_+(fnD&;ANy%Z5.dEha23#%59", "/ST)!`YJ~u@G4lar~t", "B_8(~IN*lknaw2V{(^^!TG9*IyeL]$uw", '/59."n%ABP7viYlZ,_XV_nz8^PM_AU4EJaV0C`3j59~Q_GZr[7z!5#vJ', '`d>0Cl1jTi7IExXr4"3#T)Tz', '|{|:93b}:AHYF@<Qv}"#DQ"lF_2__L)&GCA!{mUXnF)lz', "N^mrQgEMa51mpGJMj=z", 'w{G%YL1MtP7:hWA@2PLTp6"l,j4R1ZaC:ZeokGCuDfZ', "w9C0G4p+OAyl*UB{w_C09mk&*kLTy2`&", '#G)"4*@Jt5w(IUJ{X9or`)2nE9', 'r1^MC:IDGk[cZvc+S="065TDR_vG#=}9M_af:Wn}IUPyFbk', "V=m3j53EBoxH3,H&a5:)u3[nWkiRa=]vct", 'a)w(YoS*"L)aV3^V?/OSv)#+vk', "F)|:]@kW&^e(]&O&Jlq%W5YJlqGKQxP^F5HOX!e%a", "g9~,QlYMNorB(+Djie}T(W^lxLd$Cbzr@BvkPn9J", '7}`ru)ou(_ZD5LdS^=5"H1c.<U*O)2+1N^bA{5E}nU!rLx}9]_J', "mBa.:)!*)^E?wxSQl!8!8@1Mx}NB!&zr3Sp)aft", ":ihORPG[j!nm|2A", "g&T3*YmDuj|uU@MM1}FTSitdMK", "95rk6x6XG5XGm+;{2=P!gWxmDu)$mm!Xe7H3fw|n2i7bf2s{.nX!_n=ua", "0eP!SiYnBjFbym0QtPG(a#*Y8YZ(mmy+mBrp&", "jnT=xiFW_5*(I`a@!=MaKxdMC2", "=7nrC,aM|_,2WG[1t.9.$B|AuBabOxq{(/A%_LhYm>;pNI%Z.UT)S!.:njV", 'ka7HPo78ty(,SW}>j"&gD3<>D', "zP6pv)Vo7", "Mn!([@*n9!lr?2Vl3rZ|(W_5rPXlVJ", "O_h*l!envP{Bi2)rE=xTUf(mPP!", ";_i0`#czC2nfrS2wm^Ma", 'taEMj@"ITRZ^W$~hWr"oh@aQUj%ewVb12z', 'Lr2rNPPXOAD7u4oX!}cT;LenjPF_Xv[X|P4.54W"lkRa%H;df_yA#1t', "Ykfk^xVlBAU{.a6hunt<}mdYzjv?#+Vl_EW!w!wWtye&TGzCw5$!&", "UjIpX;1}!qY", "D}Ekj@dj}^=n73Aje{/fkmClCBE", "CC7#xB^Xi9504IPZw_Za>W+*NKJgl28lPi7", '+e^M^f8zA_N$^WFSg"Y"83Gj(_F:;u4V01Mr9*6X7', "KeOTj3**SiiD|HE>HeX!zQ0JWj7#<v~h*_y.jWfXHuJ:d@r./S?a", "%SaTr*p$LAyP,G/VjLMk", "KSC#<EUukY%Md,k", 'H}F.J)XDAugP(#]l8/hk4=bYm>i03&/>"_*|8/xm;o0+oGgEb"z%', "x&[=kB4*d_k75aA@V)e3)54}@udmKv+1CCcA;L2+Kq;Pc`=rWt", "@Bzga17>U}U173~dQe7", "v=uOQ$i{2yDe:`bE9PaD>iu>aq&|%H/wun9T5ot", 'TFd"TWu&vKTU97YX&Lj.PnB%X_OFz', ']/rM25=u|2e0lbV.B9pTT5Yn^!"rYuMdlke3d;1[6u>:`S|', 'A5P,Ox0MgFLlrb~vWZwO!`">F_5$;uAjTBHOJ1P515oDz', "]o?(:)j*`uE?H#{l}Ub0d`NjnPlfOiPMd5v:&E/uH", "bp7HUQWuE^NyI2XjE.S0pxQ+8u", "XG|#EIPPS9fr_+b1bierk[czBP2?^;H+0GTpeB8X4!~h{2}&nS$!p", "Djw(OGb1)Bq(^;ArQLu|E(`[WP*(kvSXN18a.lTz", "W(oD2QJ$S93psWGERe8(^", '?_!rW*]6TFQmViKlzy[D@R?.0KEB5a,S~_g,I">.y!}Mz', "f_tgkmpQj>q(Yu(S%5na})k:zPqAz", ')d,"=LNY}B8zM;QjgBLfl:!$$j*(vLBdx9zMBY0*MPf$FS5{u}iT9', 'J0rOf"jJ', "S!w(*bE+zUtgz&|&6_v:PwqnA9(hEx;l~t", 'UjcH25H&$5A#{3KV0UcH9guI^yTU0iop?1>."TjJ|fuY:@B+{eLD', "jnAVqYHPEYq$lJ", '$rE!)WMQ"5[TV7LMvz', "V_oDLwt", "S!6OZ,cu%qbTkQ?S>k4H(fQj6qea82*1xGa3z[>oEY7?TQnE", "HPz!T/k>_!hujHar}5y0})VmbLyPKLYQ=t", 'S)`*oY"6sB]n4U|Sk=OD""B+Zu:,z', "ME=pDmD>xLcPHv=+{ngD6mcX7", "r{,V71h$muAYy&w+", 'K%JV*"<lhY(z]GES52d0jOGYX_mjs&:w3G:A!1H>IAZ+%W?S', "T/*DZ:y[7k])6,O@tKIpL4EE;A*Oz", '>=o|[O".0y0Oc`0dsiFTiov*i2bFvx[1&L5%zw1[">ueNvw>C=xoKEBY{qJ"z', "Fnx.~5~ECA<_aw>11kW!~It", "{_MfS*l:75p_9=#SVe>|^xt", '+=ZO":iX!>8&z', "c{t<@!%*8uXGGIsp/=:H", "sda)NZh*8q$hOxm>$F=(v", 'N=I(t[vQMy)z821Z=B")mo:"H', ')%A<"nc"Wk0Vax1+SnKaS(?5GK+uyuc+Rt', "QU!ruGzWy}(pO=X>7!l)mGb1muS#$7", "3%eSdbzlX9_(L#0+!_[=%?,>k_MBVS=j+_Ba", "P7Paw!I5S_>#82US8BI%", "ck|0K6Hz", '*rk">3T6UP)0>SGw)%I*OQf.C96jT+2Ew9xH&gdJGU6H,ayrb9G,Mg"I>}5', "Sn3AbOvJ^}t:xUCw/5Y.ALoDvK!mvV.Q;^+%", 'pk9.N"PI%', 'siu|tY6mDu%!l3{l*=s"UQ1}y>S_pI~h1G6pEPg+f9', "$rk%%?P{(BJ;Z#<^M5?Oh6Ojd96Uz", '0"9|6xg1+_om5#0+#ee|$=6md2]Tc2[l^%}THGwz', "&L^gJn;uj>PFaU9p,5g*,T8Dp_qnoG}S0GrOBYw5=u),Li`@", "a.#k[O`Yq}[z%H~dKnC0Hov+*5=hS,VdA)L|w6X52iJ!jZA>`/wMp", 'Wi3.@E1+qkrDxJoE$(raJo_XL25$Wmu9+U@rr=DP;o"mlbyjQ{8af4TzBF3', ":eNDE,MJ;j{||WC&^k?*F[6{yLZKjW9V~%=*mLuPH>]5z", '%=r*9iS+FB&9CY[h0"vV,4^lpiCKHv>pg/{p}f7:?U*ixS/>vk`D`Lt', 'JL^MER3$c5((j229s^XMd("{3}kuUS5X9z', '[`&!OfHz#_O0TaqZ3E1"W5CluigzL7l&~/e.<eUo?L#,ov_+T1F#int', 'B^}.XIuD<P"$EvVl<.q(43?ux>,', ";^2fh*tM[qf,5Q#@", "8_mr/,f.oY1mliaCN%O)!Zt", "75#,_nPXbUIi}V1jQUgp{mk&(YyRG7@+DCC0hm9QyP3$]a%", '{nXVT/4E7}zbnu_+md2*ZI"uaul7.a', "i=,AeoPIV_=$&aR1JaC0RwAMrL1OPV%", 'aLc.5":"d^972HiX%LC0moY[sB;zcY[X:_o|>@]X2iu;Qxu9Sz', "O9p.%GJM&2EpNx!p%leTI:kXyU524i#rf^`pVllD%fj7Zv1{Jk]!D)t", 'g&,%a)XzCB2%KQ^wQ")oS!,IIjga/G6V]o`,(?rW3Ld+"bA', "XG)HU)*)tybc47T>9LOH$OmXEuHbvIQM(7A!lI=m~9~QgmWV2n7", '#9;f?)]zS^xLI2)>YSTrXe?"7', "cG!(w($*;o<_Xa`ZgRarC$!Mq}keP22SwG<0xmJAr}]c47", "KEHDJLrINKKuB&Xr3570=3=XZ>3rUS=>", "/R&6V6b*", "(s?q", "CGLnr&UbI}!~&XR&x|;q", "AEqYWA;#a$j_.t2xx;[n", 'q"0:h`Wsn3iajR]zA:2q', ",cDnL:IA%qCwhNYxAG9q", "P80)!tBR", "D^>DzhAR", "#OUxV", "D^>D%9aY", "Zo0jJ", "M*yEQa?IQn:Vra0qEjES", "a@rSN<dh$<E,7v[OffBU", "_9dG$4F4(;.z)qGI~<,P", "4zg2bOLoBUl5e=kTXMeD", "RSNLRVJ*", ",h2WzvZ*", "B/TCW", "W6FK^EZQ", "drqfVc@Q", "II>gB", "3L9h&w~E", ")%QBDUR5", ";@a1B]J*", "Md`Hh)^^", "Zr/3%RX:", "~Rn<2HB:", "o3y7F", "5TxV", "MTn<d60:", "Q3~`", "eTU)h&(:", "X2=xau5V", "|x<6s=IU`FO*mX=u", "v`lnV7c[|wTqtO;#", "!(48*<vQQxDe$3u", "[2iP)%)zq~^bH", "}>;,1UvOc`+VG", "Rd(qx}v!X)YeG", "V>E6O4v!4$feH", "vCb+89?VGBwvH", "X<|6wev!;fVjG", "R0k+J|{Ohl.1e(d+,C7#&rD*y]", ":!*nD@5*[3<Th4S+d0*nI^;yn8", 'e>E=W}H";`^^5|u+m%F;9}vz8c', "Rnn6o^a~,`s~T|+BA<hAk}Cu8c", "@nn6sbGvr)d*AL#`Ze:#<P;yG8", "e>E=QU_sC`u}5}i$A<1AM^i2z`", 'zn>4h^DCSY0}FOi$"(5x}PfC]8', ",n{B", "UeMC", "OnPw>/eV"]), Ym(sh = function() {
      var ee, Pe, Ne, Me = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      Ym(ee = void 0, Pe = []);
      try {
        Ym(ee = Object, Pe[Mm[11]]("".__proto__.constructor.name))
      } catch (xh) {}
      ee: for (Ne = Mm[0]; Ne < Me[Mm[4]]; Ne++) try {
        var qe;
        for (ee = Me[Ne](), qe = Mm[0]; qe < Pe[Mm[4]]; qe++)
          if (typeof ee[Pe[qe]] === Mm[5]) continue ee;
        return ee
      } catch (xh) {}
      return ee || this
    }() || {}, Qh = sh.TextDecoder, xh = sh.Uint8Array, Rh = sh.Jx, Lh = sh.String || String, mh = sh.Array || Array, hh = function() {
      var ee, Pe, Ne = new mh(Mm[18]);
      return Ym(ee = Lh[Mm[8]] || Lh.fromCharCode, Pe = []),
        function(Me) {
          var qe, ye, Ye, te;
          for (Ym(ye = void 0, Ye = Me[Mm[4]], Pe[Mm[4]] = Mm[0]), te = Mm[0]; te < Ye;) Ym(ye = Me[te++], ye <= Mm[17] ? qe = ye : ye <= 223 ? qe = (ye & Mm[27]) << Mm[7] | Me[te++] & Mm[6] : ye <= 239 ? qe = (ye & Mm[22]) << Mm[10] | (Me[te++] & Mm[6]) << Mm[7] | Me[te++] & Mm[6] : Lh[Mm[8]] ? qe = (ye & Mm[9]) << Mm[28] | (Me[te++] & Mm[6]) << Mm[10] | (Me[te++] & Mm[6]) << Mm[7] | Me[te++] & Mm[6] : (qe = Mm[6], te += Mm[23]), Pe[Mm[11]](Ne[qe] || (Ne[qe] = ee(qe))));
          return Pe.join("")
        }
    }()), (() => {
      function ee(ee) {
        return typeof Pm[ee] === Mm[5] ? Pm[ee] = function(ee) {
          var Pe, Ne, Me, qe, ye, Ye, te;
          for (Ym(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Mm[0], ye = Mm[0], Ye = -Mm[1]), te = Mm[0]; te < Ne; te++) {
            var le = '95*"z`7&MtX_j|a/.<J{QFExG=WHmeqBLT(N[A4@+cO^bp?P>1l$khgUfR#%Z}:o0yuISvC]D,~n6Vd!8;Y2)3iwsKr'.indexOf(Pe[te]);
            if (le !== -Mm[1])
              if (Ye < Mm[0]) Ye = le;
              else {
                Ym(Ye += le * Mm[12], qe |= Ye << ye, ye += (Ye & Mm[13]) > Mm[14] ? Mm[15] : Mm[16]);
                do {
                  Ym(Me.push(qe & Mm[3]), qe >>= Mm[2], ye -= Mm[2])
                } while (ye > Mm[9]);
                Ye = -Mm[1]
              }
          }
          return Ye > -Mm[1] && Me.push((qe | Ye << ye) & Mm[3]), qm(Me)
        }(Nm[ee]) : Pm[ee]
      }
      ee(123) in ym && function() {
        var ee = function() {
          var ee, Pe, Ne = Mm[0];

          function Me(ee) {
            return se(te(Re(ee)))
          }

          function qe(ee, Pe) {
            return se(le(Re(ee), Re(Pe)))
          }

          function ye(ee, Pe) {
            return Qe(le(Re(ee), Re(Pe)))
          }

          function Ye(ee, Pe, Ne) {
            return xe(le(Re(ee), Re(Pe)), Ne)
          }

          function te(ee) {
            return me(Ze(Le(ee), ee.length * Mm[2]))
          }

          function le(ee, Pe) {
            var Ne, Me, qe = Le(ee);
            qe.length > Mm[19] && (qe = Ze(qe, ee.length * Mm[2]));
            var ye = Array(Mm[19]),
              Ye = Array(Mm[19]);
            for (Ne = Mm[0]; Ne < Mm[19]; Ne++) Ym(ye[Ne] = 909522486 ^ qe[Ne], Ye[Ne] = 1549556828 ^ qe[Ne]);
            return Me = Ze(ye.concat(Le(Pe)), Mm[20] + Pe.length * Mm[2]), me(Ze(Ye.concat(Me), Mm[20] + 256))
          }

          function se(ee) {
            var Pe, Me, qe, ye;

            function Ye(ee) {
              var Pe, Ne, Me, qe, ye, Ye, te, le = 'nRY5XlQbNUdOoHaBkVisfcGrLJgDSeWZPF%?t=,/>AEy{hIC8"mx$jKTMpq&7(.[!^+49*w)`v|:3]uz}6~<01;@2_#';
              for (Ym(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Mm[0], ye = Mm[0], Ye = -Mm[1]), te = Mm[0]; te < Ne; te++) {
                var se = le.indexOf(Pe[te]);
                if (se !== -Mm[1])
                  if (Ye < Mm[0]) Ye = se;
                  else {
                    Ym(Ye += se * Mm[12], qe |= Ye << ye, ye += (Ye & Mm[13]) > Mm[14] ? Mm[15] : Mm[16]);
                    do {
                      Ym(Me.push(qe & Mm[3]), qe >>= Mm[2], ye -= Mm[2])
                    } while (ye > Mm[9]);
                    Ye = -Mm[1]
                  }
              }
              return Ye > -Mm[1] && Me.push((qe | Ye << ye) & Mm[3]), qm(Me)
            }

            function te(ee) {
              return typeof Pm[ee] === Mm[5] ? Pm[ee] = Ye(Nm[ee]) : Pm[ee]
            }
            for (Ym(Pe = Ne ? te(Mm[21]) + te(130) + te(131) : te(Mm[21]) + te(132) + te(133), Me = "", qe = void 0), ye = Mm[0]; ye < ee.length; ye++) Ym(qe = ee.charCodeAt(ye), Me += Pe.charAt(qe >>> Mm[25] & Mm[22]) + Pe.charAt(qe & Mm[22]));
            return Me
          }

          function Qe(Pe) {
            var Ne, Me, qe, ye;

            function Ye(ee) {
              var Pe, Ne, Me, qe, ye, Ye, te, le = 'BNR`DE*SbUP.oeVf0>mTZHC9udvq/rLM~sO]!,(^Ih:j)YJFa$K@XxG2in_t<Ag8;Q+"zk|7%W54l3c}w=#y?{[1&p6';
              for (Ym(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Mm[0], ye = Mm[0], Ye = -Mm[1]), te = Mm[0]; te < Ne; te++) {
                var se = le.indexOf(Pe[te]);
                if (se !== -Mm[1])
                  if (Ye < Mm[0]) Ye = se;
                  else {
                    Ym(Ye += se * Mm[12], qe |= Ye << ye, ye += (Ye & Mm[13]) > Mm[14] ? Mm[15] : Mm[16]);
                    do {
                      Ym(Me.push(qe & Mm[3]), qe >>= Mm[2], ye -= Mm[2])
                    } while (ye > Mm[9]);
                    Ye = -Mm[1]
                  }
              }
              return Ye > -Mm[1] && Me.push((qe | Ye << ye) & Mm[3]), qm(Me)
            }

            function te(ee) {
              return typeof Pm[ee] === Mm[5] ? Pm[ee] = Ye(Nm[ee]) : Pm[ee]
            }
            for (Ym(Ne = te(134) + te(135) + te(136) + te(137), Me = "", qe = Pe.length), ye = Mm[0]; ye < qe; ye += Mm[23]) {
              var le, se = Pe.charCodeAt(ye) << Mm[19] | (ye + Mm[1] < qe ? Pe.charCodeAt(ye + Mm[1]) << Mm[2] : Mm[0]) | (ye + Mm[24] < qe ? Pe.charCodeAt(ye + Mm[24]) : Mm[0]);
              for (le = Mm[0]; le < Mm[25]; le++) ye * Mm[2] + le * Mm[7] > Pe.length * Mm[2] ? Me += ee : Me += Ne.charAt(se >>> Mm[7] * (Mm[23] - le) & Mm[6])
            }
            return Me
          }

          function xe(ee, Pe) {
            var Ne, Me, qe, ye, Ye, te, le, se, Qe = Pe.length;
            for (Ne = Array(), Me = Array(Math.ceil(ee.length / Mm[24])), Ye = Mm[0]; Ye < Me.length; Ye++) Me[Ye] = ee.charCodeAt(Ye * Mm[24]) << Mm[2] | ee.charCodeAt(Ye * Mm[24] + Mm[1]);
            for (; Me.length > Mm[0];) {
              for (Ym(se = Array(), le = Mm[0]), Ye = Mm[0]; Ye < Me.length; Ye++) Ym(le = (le << Mm[19]) + Me[Ye], te = Math.floor(le / Qe), le -= te * Qe), (se.length > Mm[0] || te > Mm[0]) && (se[se.length] = te);
              Ym(Ne[Ne.length] = le, Me = se)
            }
            for (qe = "", Ye = Ne.length - Mm[1]; Ye >= Mm[0]; Ye--) qe += Pe.charAt(Ne[Ye]);
            for (ye = Math.ceil(ee.length * Mm[2] / (Math.log(Pe.length) / Math.log(Mm[24]))), Ye = qe.length; Ye < ye; Ye++) qe = Pe[Mm[0]] + qe;
            return qe
          }

          function Re(ee) {
            var Pe, Ne, Me, qe = "";
            for (Pe = -Mm[1]; ++Pe < ee.length;) Ym(Ne = ee.charCodeAt(Pe), Me = Pe + Mm[1] < ee.length ? ee.charCodeAt(Pe + Mm[1]) : Mm[0]), 55296 <= Ne && Ne <= 56319 && 56320 <= Me && Me <= 57343 && Ym(Ne = 65536 + ((Ne & Mm[26]) << Mm[32]) + (Me & Mm[26]), Pe++), Ne <= Mm[17] ? qe += String.fromCharCode(Ne) : Ne <= 2047 ? qe += String.fromCharCode(192 | Ne >>> Mm[7] & Mm[27], Mm[18] | Ne & Mm[6]) : Ne <= Mm[35] ? qe += String.fromCharCode(224 | Ne >>> Mm[10] & Mm[22], Mm[18] | Ne >>> Mm[7] & Mm[6], Mm[18] | Ne & Mm[6]) : Ne <= 2097151 && (qe += String.fromCharCode(240 | Ne >>> Mm[28] & Mm[9], Mm[18] | Ne >>> Mm[10] & Mm[6], Mm[18] | Ne >>> Mm[7] & Mm[6], Mm[18] | Ne & Mm[6]));
            return qe
          }

          function Le(ee) {
            var Pe, Ne = Array(ee.length >> Mm[24]);
            for (Pe = Mm[0]; Pe < Ne.length; Pe++) Ne[Pe] = Mm[0];
            for (Pe = Mm[0]; Pe < ee.length * Mm[2]; Pe += Mm[2]) Ne[Pe >> Mm[30]] |= (ee.charCodeAt(Pe / Mm[2]) & Mm[3]) << Mm[31] - Pe % Mm[29];
            return Ne
          }

          function me(ee) {
            var Pe, Ne = "";
            for (Pe = Mm[0]; Pe < ee.length * Mm[29]; Pe += Mm[2]) Ne += String.fromCharCode(ee[Pe >> Mm[30]] >>> Mm[31] - Pe % Mm[29] & Mm[3]);
            return Ne
          }

          function he(ee, Pe) {
            return ee >>> Pe | ee << Mm[29] - Pe
          }

          function ue(ee, Pe) {
            return ee >>> Pe
          }

          function He(ee, Pe, Ne) {
            return ee & Pe ^ ~ee & Ne
          }

          function Xe(ee, Pe, Ne) {
            return ee & Pe ^ ee & Ne ^ Pe & Ne
          }

          function de(ee) {
            return he(ee, Mm[24]) ^ he(ee, Mm[15]) ^ he(ee, 22)
          }

          function Ve(ee) {
            return he(ee, Mm[7]) ^ he(ee, Mm[45]) ^ he(ee, 25)
          }

          function Fe(ee) {
            return he(ee, Mm[9]) ^ he(ee, Mm[28]) ^ ue(ee, Mm[23])
          }

          function Se(ee) {
            return he(ee, 17) ^ he(ee, Mm[33]) ^ ue(ee, Mm[32])
          }

          function Ze(ee, Ne) {
            var Me, qe, ye, Ye, te, le, se, Qe, xe, Re, Le, me, he, ue = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
            for (Me = new Array(Mm[34]), Ym(ee[Ne >> Mm[30]] |= Mm[18] << Mm[31] - Ne % Mm[29], ee[(Ne + Mm[34] >> Mm[44] << Mm[25]) + Mm[22]] = Ne), Re = Mm[0]; Re < ee.length; Re += Mm[19]) {
              for (Ym(qe = ue[Mm[0]], ye = ue[Mm[1]], Ye = ue[Mm[24]], te = ue[Mm[23]], le = ue[Mm[25]], se = ue[Mm[30]], Qe = ue[Mm[7]], xe = ue[Mm[9]]), Le = Mm[0]; Le < Mm[34]; Le++) Ym(Le < Mm[19] ? Me[Le] = ee[Le + Re] : Me[Le] = je(je(je(Se(Me[Le - Mm[24]]), Me[Le - Mm[9]]), Fe(Me[Le - Mm[22]])), Me[Le - Mm[19]]), me = je(je(je(je(xe, Ve(le)), He(le, se, Qe)), Pe[Le]), Me[Le]), he = je(de(qe), Xe(qe, ye, Ye)), xe = Qe, Qe = se, se = le, le = je(te, me), te = Ye, Ye = ye, ye = qe, qe = je(me, he));
              Ym(ue[Mm[0]] = je(qe, ue[Mm[0]]), ue[Mm[1]] = je(ye, ue[Mm[1]]), ue[Mm[24]] = je(Ye, ue[Mm[24]]), ue[Mm[23]] = je(te, ue[Mm[23]]), ue[Mm[25]] = je(le, ue[Mm[25]]), ue[Mm[30]] = je(se, ue[Mm[30]]), ue[Mm[7]] = je(Qe, ue[Mm[7]]), ue[Mm[9]] = je(xe, ue[Mm[9]]))
            }
            return ue
          }

          function je(ee, Pe) {
            var Ne = (ee & Mm[35]) + (Pe & Mm[35]);
            return (ee >> Mm[19]) + (Pe >> Mm[19]) + (Ne >> Mm[19]) << Mm[19] | Ne & Mm[35]
          }
          return ee = "", Pe = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
            hex: Me,
            b64: ye,
            any: Ye,
            hex_hmac: qe,
            b64_hmac: ye,
            any_hmac: Ye
          }
        }();
        console.log(ee)
      }();
      const Pe = Mm[19],
        Ne = ee(138) + ee(139) + ee(140),
        Me = [Mm[0], Mm[1], Mm[24], Mm[23]].map((ee => {
          let Pe = Mm[0];
          for (let Me = Mm[23]; Me >= Mm[0]; Me--) {
            function qe(ee) {
              var Pe, Ne, Me, qe, ye, Ye, te;
              for (Ym(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Mm[0], ye = Mm[0], Ye = -Mm[1]), te = Mm[0]; te < Ne; te++) {
                var le = 'HNQ~TgSAyW=YpDRI;U,*x(srnt1<!BjKL5z]EFGV@bX8eaOc9CZJqfd&{o|li4h3km_`>Mw?:u[$^%#7}.0)+2/v6P"'.indexOf(Pe[te]);
                if (le !== -Mm[1])
                  if (Ye < Mm[0]) Ye = le;
                  else {
                    Ym(Ye += le * Mm[12], qe |= Ye << ye, ye += (Ye & Mm[13]) > Mm[14] ? Mm[15] : Mm[16]);
                    do {
                      Ym(Me.push(qe & Mm[3]), qe >>= Mm[2], ye -= Mm[2])
                    } while (ye > Mm[9]);
                    Ye = -Mm[1]
                  }
              }
              return Ye > -Mm[1] && Me.push((qe | Ye << ye) & Mm[3]), qm(Me)
            }

            function ye(ee) {
              return typeof Pm[ee] === Mm[5] ? Pm[ee] = qe(Nm[ee]) : Pm[ee]
            }
            ye(141), Pe = Pe << Mm[2] | Ne[ye(142) + ye(143)](ee * Mm[25] + Me)
          }
          return Pe >>> Mm[0]
        })),
        qe = (ee, Pe) => (function(ee) {
          return typeof Pm[ee] === Mm[5] ? Pm[ee] = function(ee) {
            var Pe, Ne, Me, qe, ye, Ye, te;
            for (Ym(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Mm[0], ye = Mm[0], Ye = -Mm[1]), te = Mm[0]; te < Ne; te++) {
              var le = 'PEdJIAVkNmtGWpHZFXfjacqiDeKYOsUrhlgR6S=n@7b*|:;BL>{w?MQTvo&"!`z^u[x8}%+y01294$_~(</),#.3]5C'.indexOf(Pe[te]);
              if (le !== -Mm[1])
                if (Ye < Mm[0]) Ye = le;
                else {
                  Ym(Ye += le * Mm[12], qe |= Ye << ye, ye += (Ye & Mm[13]) > Mm[14] ? Mm[15] : Mm[16]);
                  do {
                    Ym(Me.push(qe & Mm[3]), qe >>= Mm[2], ye -= Mm[2])
                  } while (ye > Mm[9]);
                  Ye = -Mm[1]
                }
            }
            return Ye > -Mm[1] && Me.push((qe | Ye << ye) & Mm[3]), qm(Me)
          }(Nm[ee]) : Pm[ee]
        }(144) in ym && function() {
          function ee(ee) {
            return ee[Mm[1]] * Mm[38] + (ee[Mm[0]] < Mm[0] ? Mm[37] | ee[Mm[0]] : ee[Mm[0]])
          }

          function Pe(ee) {
            switch (((ee & Mm[37]) !== Mm[0]) * Mm[1] + (ee < Mm[0]) * Mm[24]) {
              case Mm[0]:
                return [ee % Mm[37], Math.trunc(ee / Mm[38])];
              case Mm[1]:
                return [ee % Mm[37] - Mm[37], Math.trunc(ee / Mm[38]) + Mm[1]];
              case Mm[24]:
                return [((ee + Mm[37]) % Mm[37] + Mm[37]) % Mm[37], Math.round(ee / Mm[38])];
              case Mm[23]:
                return [ee % Mm[37], Math.trunc(ee / Mm[38])]
            }
          }
          let Ne = ee([Mm[24], Mm[25]]),
            Me = ee([Mm[1], Mm[24]]),
            qe = Ne + Me,
            ye = qe - Me,
            Ye = ye * Mm[24],
            te = Ye / Mm[24];
          Ym(console.log(Pe(qe)), console.log(Pe(ye)), console.log(Pe(Ye)), console.log(Pe(te)))
        }(), ee << Pe | ee >>> Mm[29] - Pe),
        ye = (ee, Pe, Ne, Me, ye) => {
          Ym(ee[Pe] += ee[Ne], ee[ye] = qe(ee[ye] ^ ee[Pe], Mm[19]), ee[Me] += ee[ye], ee[Ne] = qe(ee[Ne] ^ ee[Me], Mm[10]), ee[Pe] += ee[Ne], ee[ye] = qe(ee[ye] ^ ee[Pe], Mm[2]), ee[Me] += ee[ye], ee[Ne] = qe(ee[Ne] ^ ee[Me], Mm[9]))
        };
      bL = (Ne, qe, Ye, te) => {
        function le(ee) {
          return typeof Pm[ee] === Mm[5] ? Pm[ee] = function(ee) {
            var Pe, Ne, Me, qe, ye, Ye, te;
            for (Ym(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Mm[0], ye = Mm[0], Ye = -Mm[1]), te = Mm[0]; te < Ne; te++) {
              var le = 't/:P`>Ad7IVG|{ZTNmMuUxBekS(J%F59<gOpY~0[Wa1CsqXbL,l+o=3Hc$8}rf;iDjQn.!vR?E6#2)h@*&wy]_"^4zK'.indexOf(Pe[te]);
              if (le !== -Mm[1])
                if (Ye < Mm[0]) Ye = le;
                else {
                  Ym(Ye += le * Mm[12], qe |= Ye << ye, ye += (Ye & Mm[13]) > Mm[14] ? Mm[15] : Mm[16]);
                  do {
                    Ym(Me.push(qe & Mm[3]), qe >>= Mm[2], ye -= Mm[2])
                  } while (ye > Mm[9]);
                  Ye = -Mm[1]
                }
            }
            return Ye > -Mm[1] && Me.push((qe | Ye << ye) & Mm[3]), qm(Me)
          }(Nm[ee]) : Pm[ee]
        }
        ee(145) + "Y" in ym && function() {
          function Pe(ee) {
            var Pe, Ne, Me, qe, ye, Ye, te, le = 'o^ULTesYNdAaw@fC$7P4girlqk}0FcE*HB~;32&(/I:mnDMQtS+ZOJ[hGK.p1|"<W]X`Vx)R6zb{j,v9=%#u?y8!>_5';
            for (Ym(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Mm[0], ye = Mm[0], Ye = -Mm[1]), te = Mm[0]; te < Ne; te++) {
              var se = le.indexOf(Pe[te]);
              if (se !== -Mm[1])
                if (Ye < Mm[0]) Ye = se;
                else {
                  Ym(Ye += se * Mm[12], qe |= Ye << ye, ye += (Ye & Mm[13]) > Mm[14] ? Mm[15] : Mm[16]);
                  do {
                    Ym(Me.push(qe & Mm[3]), qe >>= Mm[2], ye -= Mm[2])
                  } while (ye > Mm[9]);
                  Ye = -Mm[1]
                }
            }
            return Ye > -Mm[1] && Me.push((qe | Ye << ye) & Mm[3]), qm(Me)
          }

          function Ne(ee) {
            return typeof Pm[ee] === Mm[5] ? Pm[ee] = Pe(Nm[ee]) : Pm[ee]
          }
          const Me = require("path"),
            {
              version: qe
            } = require("../../package"),
            {
              version: ye
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: Ye
            } = require("@redacted/components/package"),
            {
              sdkVersion: te
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Me.resolve(__dirname, ee(146) + Ne(147) + "js")
        }();
        const se = new DataView(qe[le(Mm[43])], qe[le(149) + le(150)], em),
          Qe = new Uint32Array(Pe);
        Ym(Qe[le(Mm[39])](Me), Qe[le(Mm[39])](Ne, Mm[25]), Qe[Mm[15]] = se[le(Mm[40]) + le(Mm[41])](Mm[0], Mm[42]), Qe[Mm[16]] = se[le(Mm[40]) + le(Mm[41])](Mm[25], Mm[42]), Qe[Mm[22]] = se[le(Mm[40]) + le(Mm[41])](Mm[2], Mm[42]));
        const xe = new Uint32Array(Pe),
          Re = new Uint8Array(xe[le(Mm[43])]);
        for (let Le = Mm[0], me = Ye; Le < te[le(154)]; Le += Pe * Mm[25], me++) {
          function he(ee) {
            var Pe, Ne, Me, qe, ye, Ye, te;
            for (Ym(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Mm[0], ye = Mm[0], Ye = -Mm[1]), te = Mm[0]; te < Ne; te++) {
              var le = 'RNVtDaIgmCBHA$GnQEh4P{YOJTe+81,z!c}`oy.j2:Z#[lrU|?X]&3)<5f~S=i6sMqvK0dp@WLx*bw>uF/^;9"7_k(%'.indexOf(Pe[te]);
              if (le !== -Mm[1])
                if (Ye < Mm[0]) Ye = le;
                else {
                  Ym(Ye += le * Mm[12], qe |= Ye << ye, ye += (Ye & Mm[13]) > Mm[14] ? Mm[15] : Mm[16]);
                  do {
                    Ym(Me.push(qe & Mm[3]), qe >>= Mm[2], ye -= Mm[2])
                  } while (ye > Mm[9]);
                  Ye = -Mm[1]
                }
            }
            return Ye > -Mm[1] && Me.push((qe | Ye << ye) & Mm[3]), qm(Me)
          }

          function ue(ee) {
            return typeof Pm[ee] === Mm[5] ? Pm[ee] = he(Nm[ee]) : Pm[ee]
          }

          function He() {
            var ee, Pe, Ne;

            function Me(ee) {
              return typeof Pm[ee] === Mm[5] ? Pm[ee] = function(ee) {
                var Pe, Ne, Me, qe, ye, Ye, te;
                for (Ym(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = Mm[0], ye = Mm[0], Ye = -Mm[1]), te = Mm[0]; te < Ne; te++) {
                  var le = 'GHOAmp!cx8S:du$0]`B"&_FCz>#6^RQP+@y[I({/rKN7iJvsn1q*Yfw,?jLlX3)~Eb.kU}eW452=;%g9|D<tTaVZMho'.indexOf(Pe[te]);
                  if (le !== -Mm[1])
                    if (Ye < Mm[0]) Ye = le;
                    else {
                      Ym(Ye += le * Mm[12], qe |= Ye << ye, ye += (Ye & Mm[13]) > Mm[14] ? Mm[15] : Mm[16]);
                      do {
                        Ym(Me.push(qe & Mm[3]), qe >>= Mm[2], ye -= Mm[2])
                      } while (ye > Mm[9]);
                      Ye = -Mm[1]
                    }
                }
                return Ye > -Mm[1] && Me.push((qe | Ye << ye) & Mm[3]), qm(Me)
              }(Nm[ee]) : Pm[ee]
            }
            Ym(ee = Me(156) + Me(157) + Me(158), Pe = Me(159) + Me(160) + Me(161) + Me(162) + Me(163) + Me(164) + "?", Ne = Me(165) + Me(166) + Me(167) + Me(168) + Me(169) + Me(170) + Me(171) + ")", ee.match(Pe + Ne))
          }
          ue(155) + "C" in ym && He(), Ym(Qe[Mm[10]] = me, xe[ue(172)](Qe));
          for (let de = Mm[0]; de < Mm[32]; de++) Ym(ye(xe, Mm[0], Mm[25], Mm[2], Mm[10]), ye(xe, Mm[1], Mm[30], Mm[44], Mm[15]), ye(xe, Mm[24], Mm[7], Mm[32], Mm[16]), ye(xe, Mm[23], Mm[9], Mm[45], Mm[22]), ye(xe, Mm[0], Mm[30], Mm[32], Mm[22]), ye(xe, Mm[1], Mm[7], Mm[45], Mm[10]), ye(xe, Mm[24], Mm[9], Mm[2], Mm[15]), ye(xe, Mm[23], Mm[25], Mm[44], Mm[16]));
          for (let Ve = Mm[0]; Ve < Pe; Ve++) xe[Ve] += Qe[Ve];
          const Xe = Math[ue(173)](Pe * Mm[25], te[ue(174)] - Le);
          for (let Fe = Mm[0]; Fe < Xe; Fe++) te[Le + Fe] ^= Re[Fe]
        }
      }
    })();
    const sm = [1, 167, 0, 8, 22, "i", 7, "e", 6, "d", 255, "length", "c", 3, 67, 4, "undefined", void 0, 200, 226, 2, "a", 63, "fromCodePoint", 12, "push", "b", 19, 9, "g", 91, 119, "f", 8191, 88, 13, 14, 38, 43, 54, 131, "h", 87, 111, 102, 113, 243, 78, 231, 84, 124, 5, 149, 64, 125, 202, !1, !0, 59, 170, 138, 130, 112, 72, 16, "X", 512, 127, 128, 15, 33, 34, 146, 48, 10, 1023, 238, 31, 18, 108, 32, 24, 249, 65535, 166, 160, 206, 20, 21, 184, 55, 159, 55296, 56319, 56320, 65536, 99, 57343, 39, 40, 192, 224, 240, 65, 98, 205, 162, 29, 70, 93, 118, 117, 73, 26, 103, 27, 168];

    function Qm(...ee) {
      return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = function(...ee) {
        for (mm(ee[sm[11]] = sm[0], ee[sm[0]] = '_/@<[6"0uNG%+YvBz8Tb.M#]nWP3KtVR!Ushg:;9$QoHckSLq`p&>~2l5dD,efiF}(ZAOm)Ea=ry?{|J^CI1wX*jx74', ee[-sm[1]] = "" + (ee[sm[2]] || ""), ee[-sm[4]] = ee[-sm[1]].length, ee[sm[9]] = [], ee[sm[7]] = sm[2], ee[sm[8]] = sm[2], ee[sm[6]] = -sm[0]), ee[sm[3]] = sm[2]; ee[sm[3]] < ee[-sm[4]]; ee[sm[3]]++)
          if (ee[sm[5]] = ee[sm[0]].indexOf(ee[-sm[1]][ee[sm[3]]]), ee[sm[5]] !== -sm[0])
            if (ee[sm[6]] < sm[2]) ee[sm[6]] = ee[sm[5]];
            else {
              mm(ee[sm[6]] += ee[sm[5]] * sm[30], ee[sm[7]] |= ee[sm[6]] << ee[sm[8]], ee[sm[8]] += (ee[sm[6]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
              do {
                mm(ee[sm[9]].push(ee[sm[7]] & sm[10]), ee[sm[7]] >>= sm[3], ee[sm[8]] -= sm[3])
              } while (ee[sm[8]] > sm[6]);
              ee[sm[6]] = -sm[0]
            } return ee[sm[6]] > -sm[0] && ee[sm[9]].push((ee[sm[7]] | ee[sm[6]] << ee[sm[8]]) & sm[10]), xm(ee[sm[9]])
      }(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
    }

    function xm(...ee) {
      return ee[sm[11]] = sm[0], typeof Qh !== sm[16] && Qh ? (new Qh).decode(new xh(ee[sm[2]])) : typeof Rh !== sm[16] && Rh ? Rh.from(ee[sm[2]]).toString("utf-8") : hh(ee[sm[2]])
    }

    function Rm(...ee) {
      if (ee[sm[11]] = sm[13], ee[sm[2]] === Qm(sm[104]) + sm[65]) return ee[sm[0]] + ee[sm[20]]
    }

    function Lm() {}

    function mm() {
      mm = function() {}
    }
    mm(tm = {}, lm = [";(wr{grSUBHmbvO8|K83*E@VK,kK_EUgt(G&r;C0bd,T+97K7~/", '}q+0deiV/T0O~ar;0r#[Ep`Lgd^grC*QbSR>~&8CEYpR{n1$[d!"', "PNhaZrj0H,F[:q!nYEA6]m9h?vs?DDX3R/", "5&y{+lJ0XY", "!eMKZ~ZOSu0D?Bs]WS46zCx^hd2hS:*KUr>rDs%~38:m_", "`ky~`:/b#Y", '2PmRpO_gyu4{#6*Q:H_2iaDTmbiMMzdop.("v?G)riGDMewKIksaUOTu"', "k$VlS5A]9.eM/", "R2{R|CQY0", "6Fq&]E^Sd8TVH@tV<M9[C>QLS~x!Nz8$Vs!VD~_", "7%[6qF!}/FHh/", "GtYREJ}nC+Klh@@]=%F>NlvgkTL%9Iv", 'MB!"i{,QzZd{E13o8ep~k`tL4%c[RPA83r6Gb1_', 'O8E`wEJYpF_O*v_oP(|RagwS(NT3V6[;/!?PpDu*"', "XqG&jUAQ>}m`SWHWgrmlaio^[", "ksl=rp<by.?{cz,8t:>~7dV@", "):MR>S$nKMe", "@BG&?r@VS~,,6zWtHtd&]L?>Id=uq1z$Ldv?mC?SdD=/T6", "}:n|fwI**}l=H)jh[]5`V>mYZ2GV{e%Py&&r%;3L{,EFIW,QH$9N", "<F#`;=Utu8,5Dm$RZNp&CU3bZdQ", "zB2lzpw$!B!sh@DK", "rqytZqs^bN", 'A:|?K>Qb:YaKme%b"EGy];jmD.{^zeZgYPXP;2?"JT.?1;5h0EE`#', 'J.Yl<lUyH,r)91Onl$nV"itb{uCAn3m:lEF"', '"Oc{$2N0=vw%:z[TZq|`Gq0~Gv%3xBq9`2~r"r$>ZBUaF1URy_', "m])[fex+YM?g[99W4.LN", 's]uVzp(Q>d>m+g#Q;istxEuVLueMXg:b`d/aK1#g^F!.2`"', "h+SKoIL0sB:JbIdha%VR^r=YkiQmj1Vo>21!lS_", "dE[pGeGS<d[zICW]xv[{h,a+xYE#/", ")qZuz1NFZedvW[[;@!{rSDFY=DFvmnwK9:;lh=jdfuG]/", ";t!=!2OSTeQnYqOT8P@", "9q|Kx;tb6", "i$z|zi3tN8uV]p7QtO<", "rq52ie0Y]}JW)Yx#DN[t&Fr>wbrt^E2$!s@", '#EHa#E9y"GTsxhoWG]y!"mS>YiIt6zJPlE?{&ya"s29<e<', 'R"82(Ju>y5s', "?%]>BCIs[bglW[sg}<k0B;[DqM", ".]N3`{9YgNQl#:th0EL>|pFhM2<Dc3et", "{8ha=iD*I+Ah(a3t", 'r"T3c&srW8l^rWG', "]enV[qTu|uKa1;Y", "gE{[|kaVH5URX[", 'NHl[a?vD`eP<a33oKHFKg|"Spe;s%IIKO&]2#', ']"u"zC+gxDcKdn~sd,5NVEm/J5B3P6sR7.<', 'p"S>{rn>[', "p&nyai$VND{{(Y{9miRK@wb~h2H^]1):n2[ptXUF|uKq+EdhSsmPaq~L6", "(&n3ICGuqZtaB3/8ks8&iw_o&d[DiY/:n2@", 'C,P&8>thUeu3bv)b.FW"W', "NE+RZeo>lDZ)~W$b[Ok0<*yy:Y|gx<7#3H?t}SeV0", ';OV=Datd8dA{4PQ9q2|0|gy0|%/3f[6b@+L=8?HL4.G"{[5tvP@', '[+zU:O#>e%Y(P68.l,8"deug_Mi[S`4K', '="}`8g,QD("I|CXKLsytF{S@<', 'nO9`>)ZS6D]"/z/g~"tlo=<y&dOK?3]KNE}`BpW0Nl>^ee+', "7kM?o2z>4iVaG@", 'We>tUfI>"}"J)PB96PZu', "!dw{{pfYLZT:[EG", 'fK!"h=80IdAMz3dh9+JN', "L.u|dSq@aYk`+,$T:ts!f9:h?5)^*Wz$t2vUNgk/]D3", "qNS>~FxrnDd%o`G.C,O0=l_", '78H{W>E&`dknz3Y9L+T!R|z@A+D^jB}V<r.GXE"o?~=u=aHb3/', "xk|0<Cp$}e.abP/]oEs3S)q>kiYfg1K]B+!VaCWLbe_O,,&sfsru", "zHRKqOX]G,|Be,r;[[vlcfPg|u$iYwz9[NF=1;2@", "~(t?|rZ^`Bwe[BN", "9dp~!>#@J5W.l)rPx..rKEWtHin<2YV8)k=&P=e@", "IRR[b,9mYMclUzB.r,)l]1AQi5uz2W4zi<Qy`y}Of~SZFvuTpN_V]d`b[", '=o,!Yl&t,u%sNzxK|&|`[e4^se.n`e3tW.j>0J"n7iH', "W2Oloh>S$DJB&;<:B`U&SFYCeina5<ZR9Hy!3EQ/", 'YeL"_D_Vt,LM/', 'j8jK9:DT1ebyPpY9#N)lypfQW.L8nLOV"eKl&:$$RZ}/}3,o1oh!y12VFB', "/N$2o^80[Y)=V@etTEpaNmA&seLh^3LPUsTa/eRtIeV>e33hq$!`7k_", ':HC"3h_', "@FrtW?eTL+{`k[", ":EA~m~_", "lki0eSMhBTk", "$r_Nf&hd(dJC$,~Kor]Kv", "lv829=nuFe5", "@!XEfqH0>dE#Wg!]{s,tP,A&*bvIK<tgn&syH&JY|5h<:zHb", ">q9Vt1b0{ujTMauTl8VKbmugO}$^4vv", "i,Xp@s=0gdl=a3Y;/MLK@a|Tfv5)mnXQ>.83]1z>C+kiz<", "w(O02{6CH,/U,I!]EiP{<*}nc5jetaM3qE*E4dAdmYjr#@OV|OYli99Y0Yn?_", "sdY0!=6bdvL?Zm#KU27!b", 'cr0U%;r"#}h0KLnK?.Htv?cTyia[bPN', 'IvO6wE,hM}6J!Exh%T]Kc&Rb{viW1;":;r"?6~g@', 'ud/"N?5T6G<I=qs81(Na@q&]d(/|H@', "8Sbrd~UQA+}[8a1QRdOl#", ',(O6&&$+&bwWrmI$9+="s>3yp+7b=nioIs_"Zav>T+', "ji9`/J9m!+MmAIvP7o1!jmVgBBf^c3eol&r&YdGS}Tc8Yq0T2Py6", "X(+G~F{Y4v>K^Bd]=i]NK2Fd,%wADC?;3.JNSftd1N", "dOV>5S]QY,U,YgTKz$XRe{,tnDN.3PJ3]O723", 'r(83M1k0zTpi`qf8]eQ2QyK@VBbsEvv.M]A6"gonXDbG3;:R', '@d:K/*2>pbbG;Y89o.et4U3m_+>F.BMs."n"@*D^evkvQ[:V^)otP', "oOr6,s`/QicmICETlOn|H^PgpNSR%@", '!OT&yphF=(M"xE_]$tyuqD^$kuOhMe/g', '!q0|2w#r@+%s$,$R3B?Pew1hC2CWj;fhm.kReesT<d3s{g*z/!R[riRb"', "IqMl7dLQc8VJ`[", '8HtR}r=Yx(PmzeaR0HMl~ymtdD+Dc3"T8eG!Bd_', "kOr!@iCYBBk", "BEG!q5F/", "1&v?`{o@", "Jw{exn.Z", "xv^NLOe@", "M8nNVE}_", "9mHV*R1]", "*J(a7DY]", 'i"F9mh^]', "h%Gw9V=", "}?Kb^n)!&mU/$Cm[H%|dsQ0tR:", 'HBQ/6k4B"Wx({;d!$!i&FYZQo:', ",Au|w`h[@o&,~b+>JE`kbn$[Y!", "L`Qz2af4", "iW~,t!Xf", "UA@jt&mf", "EkS8W=[U", "MWyH,v>f", '>yp"AXF5', "}*?unnd2_H{", "V$&{D+@e", ":S%d", "xI3g7WoLXr@6nE", ";diKHy2SN1m`5E", "UU:gHyF)#dw*Gg", "ZHiZ0WwkT5V@RE", "RI}*N@2SFdw1OE", "RNqgxpkDdNz", "%M+7;*kU", "!8H7wL6.", "vwkv4njc", "#Ti2(", "6_Y,!N?c", "vwkvyP$M", "7EY.A", "G=E~48Hy4[L", "vG1h=_r.2@X", "FV~^%h^^Oq7", "ynz{eJ,y7A}", "54V<dpYYI3V", '[qPg3PPH7}"', "G<Y8a%t~Lx2", "/[J7I|:1", "jVZLb?@G", "fp=d_?nG", '"VOk', "VVlB!?qG", "?KS4z", 'RV("t4l', "RVU{5)NG", "~Vtk", 'TJ|~Ukk"', "Th[9z~jw", "r*bE<Rfw", "eK9xh,/", 'PxA"@Eiw', "x}ZL6!Ww", "lkbUp~sw", "lkl9x", "/D@>cz0EhZ9HuyTfFDljyA|", "OE0*>4chykBM_w18)t;gpc^PFD<%!9:", "!YqwF3SUWuz([lQAbY*.lN=", "ok!UC>5S1x_|[]tZb9&eM5h8#l7:K)R", "!YqwF3SUK|EpRbtnCJP:<S>;Wuz([lB", "!YqwF3SUK|mTwE`>9Aq:wkoU3!|", "IFtxOp0", "_N/b(4.K", "gWsL", "2qI6*w9J", "ftZ8c.,M", "`&er)+E;", "iaWUQ]==", "4Yx4k]7Z4u", "akK`dj0J", "onUW", "VYlW9", "j|hW", "Ukt4m,K", "Aq$egv0J"]), mm(sh = function(...ee) {
      mm(ee[sm[11]] = sm[2], ee[sm[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ee[sm[0]] = sm[17], ee[sm[12]] = []);
      try {
        mm(ee[sm[0]] = Object, ee[sm[12]][sm[25]]("".__proto__.constructor.name))
      } catch (lm) {}
      ee: for (ee[sm[13]] = sm[2]; ee[sm[13]] < ee[sm[14]][sm[11]]; ee[sm[13]]++) try {
        for (ee[sm[0]] = ee[sm[14]][ee[sm[13]]](), ee[sm[15]] = sm[2]; ee[sm[15]] < ee[sm[12]][sm[11]]; ee[sm[15]]++)
          if (typeof ee[sm[0]][ee[sm[12]][ee[sm[15]]]] === sm[16]) continue ee;
        return ee[sm[0]]
      } catch (lm) {}
      return ee[sm[0]] || this
    }() || {}, Qh = sh.TextDecoder, xh = sh.Uint8Array, Rh = sh.Jx, Lh = sh.String || String, mh = sh.Array || Array, hh = function() {
      var ee, Pe, Ne = new mh(sm[68]);
      return mm(ee = Lh[sm[23]] || Lh.fromCharCode, Pe = []),
        function(...Me) {
          for (mm(Me[sm[11]] = sm[0], Me[sm[21]] = sm[17], Me[sm[20]] = sm[17], Me[-sm[19]] = Me[sm[2]][sm[11]], Pe[sm[11]] = sm[2]), Me[-sm[18]] = sm[2]; Me[-sm[18]] < Me[-sm[19]];) mm(Me[sm[20]] = Me[sm[2]][Me[-sm[18]]++], Me[sm[20]] <= sm[67] ? Me[sm[21]] = Me[sm[20]] : Me[sm[20]] <= 223 ? Me[sm[21]] = (Me[sm[20]] & sm[77]) << sm[8] | Me[sm[2]][Me[-sm[18]]++] & sm[22] : Me[sm[20]] <= 239 ? Me[sm[21]] = (Me[sm[20]] & sm[69]) << sm[24] | (Me[sm[2]][Me[-sm[18]]++] & sm[22]) << sm[8] | Me[sm[2]][Me[-sm[18]]++] & sm[22] : Lh[sm[23]] ? Me[sm[21]] = (Me[sm[20]] & sm[6]) << sm[78] | (Me[sm[2]][Me[-sm[18]]++] & sm[22]) << sm[24] | (Me[sm[2]][Me[-sm[18]]++] & sm[22]) << sm[8] | Me[sm[2]][Me[-sm[18]]++] & sm[22] : (Me[sm[21]] = sm[22], Me[-sm[18]] += sm[13]), Pe[sm[25]](Ne[Me[sm[21]]] || (Ne[Me[sm[21]]] = ee(Me[sm[21]]))));
          return Pe.join("")
        }
    }()), (() => {
      function ee(...ee) {
        return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = function(...ee) {
          for (mm(ee[sm[11]] = sm[0], ee[sm[0]] = '="]%&uvt:aMABL?<6!f>FODiU{CdT~*.wH[Qgn^sYx4+Xj1#yb|Pc8m92@}EJloWKzpG`eVk/IS730R,(;hqNZ$)_r5', ee[sm[20]] = "" + (ee[sm[2]] || ""), ee[sm[12]] = ee[sm[20]].length, ee[sm[15]] = [], ee[sm[7]] = sm[2], ee[sm[43]] = sm[2], ee[-sm[42]] = -sm[0]), ee[sm[41]] = sm[2]; ee[sm[41]] < ee[sm[12]]; ee[sm[41]]++)
            if (ee[sm[5]] = ee[sm[0]].indexOf(ee[sm[20]][ee[sm[41]]]), ee[sm[5]] !== -sm[0])
              if (ee[-sm[42]] < sm[2]) ee[-sm[42]] = ee[sm[5]];
              else {
                mm(ee[-sm[42]] += ee[sm[5]] * sm[30], ee[sm[7]] |= ee[-sm[42]] << ee[sm[43]], ee[sm[43]] += (ee[-sm[42]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                do {
                  mm(ee[sm[15]].push(ee[sm[7]] & sm[10]), ee[sm[7]] >>= sm[3], ee[sm[43]] -= sm[3])
                } while (ee[sm[43]] > sm[6]);
                ee[-sm[42]] = -sm[0]
              } return ee[-sm[42]] > -sm[0] && ee[sm[15]].push((ee[sm[7]] | ee[-sm[42]] << ee[sm[43]]) & sm[10]), xm(ee[sm[15]])
        }(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
      }
      const Pe = sm[28],
        Ne = Qm(100) + Qm(101) + ee(sm[44]) + ee(sm[114]) + ee(104) + ee(105),
        Me = {
          [sm[28]]: ee(106) + ee(107) + ee(sm[79]) + "1"
        },
        qe = (...ee) => {
          ee[sm[11]] = sm[0],
            function(ee) {
              return typeof tm[ee] === sm[16] ? tm[ee] = function(...ee) {
                for (mm(ee[sm[11]] = sm[0], ee[sm[0]] = 'U{4u><653"29|*1:OPs%&dqVo)LXEJHDe,]I;`vhk[Y8(_mSpNK^?C!ZB.Mi@$fnT7laxtwzFgb}y#QA0c+W=jG/Rr~', ee[sm[26]] = "" + (ee[sm[2]] || ""), ee[sm[12]] = ee[sm[26]].length, ee[-sm[46]] = [], ee[sm[7]] = sm[2], ee[-sm[44]] = sm[2], ee[sm[6]] = -sm[0]), ee[-sm[45]] = sm[2]; ee[-sm[45]] < ee[sm[12]]; ee[-sm[45]]++)
                  if (ee[sm[5]] = ee[sm[0]].indexOf(ee[sm[26]][ee[-sm[45]]]), ee[sm[5]] !== -sm[0])
                    if (ee[sm[6]] < sm[2]) ee[sm[6]] = ee[sm[5]];
                    else {
                      mm(ee[sm[6]] += ee[sm[5]] * sm[30], ee[sm[7]] |= ee[sm[6]] << ee[-sm[44]], ee[-sm[44]] += (ee[sm[6]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                      do {
                        mm(ee[-sm[46]].push(ee[sm[7]] & sm[10]), ee[sm[7]] >>= sm[3], ee[-sm[44]] -= sm[3])
                      } while (ee[-sm[44]] > sm[6]);
                      ee[sm[6]] = -sm[0]
                    } return ee[sm[6]] > -sm[0] && ee[-sm[46]].push((ee[sm[7]] | ee[sm[6]] << ee[-sm[44]]) & sm[10]), xm(ee[-sm[46]])
              }(lm[ee]) : tm[ee]
            }(109) in Lm && function(...ee) {
              ee[sm[11]] = sm[2]
            }();
          const Pe = Me[ee[sm[2]]];
          if (!Pe) {
            function Ne(...ee) {
              for (mm(ee[sm[11]] = sm[0], ee[-sm[48]] = 'UkfgAidPZTjGYVLonFJhmcQspDNaBMEtHbqOKrleCRXWISz,x/>y6u.9w*?#^@<|[":+v(1!3%;&80~_=]`{2$4)5}7', ee[-sm[4]] = "" + (ee[sm[2]] || ""), ee[sm[13]] = ee[-sm[4]].length, ee[-sm[22]] = [], ee[sm[51]] = sm[2], ee[sm[32]] = sm[2], ee[sm[50]] = -sm[0]), ee[-sm[47]] = sm[2]; ee[-sm[47]] < ee[sm[13]]; ee[-sm[47]]++)
                if (ee[sm[49]] = ee[-sm[48]].indexOf(ee[-sm[4]][ee[-sm[47]]]), ee[sm[49]] !== -sm[0])
                  if (ee[sm[50]] < sm[2]) ee[sm[50]] = ee[sm[49]];
                  else {
                    mm(ee[sm[50]] += ee[sm[49]] * sm[30], ee[sm[51]] |= ee[sm[50]] << ee[sm[32]], ee[sm[32]] += (ee[sm[50]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                    do {
                      mm(ee[-sm[22]].push(ee[sm[51]] & sm[10]), ee[sm[51]] >>= sm[3], ee[sm[32]] -= sm[3])
                    } while (ee[sm[32]] > sm[6]);
                    ee[sm[50]] = -sm[0]
                  } return ee[sm[50]] > -sm[0] && ee[-sm[22]].push((ee[sm[51]] | ee[sm[50]] << ee[sm[32]]) & sm[10]), xm(ee[-sm[22]])
            }

            function qe(...ee) {
              return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = Ne(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
            }
            throw new Error(qe(110) + qe(sm[43]) + qe(sm[62]) + qe(sm[45]) + " v" + ee[sm[2]])
          }
          return [sm[2], sm[0], sm[20], sm[13], sm[15], sm[51], sm[8], sm[6]].map(((...ee) => {
            function Ne(...ee) {
              return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = function(...ee) {
                for (mm(ee[sm[11]] = sm[0], ee[sm[44]] = 'M5wN"T:$0`D3rdA?j>LmS|pgRIZo,.<}v]a~V1_J6!4Plt^xX%+{Y2yQ([i9*#8UHGbBKE;7=z&/u@)qenCfWsOhkFc', ee[sm[20]] = "" + (ee[sm[2]] || ""), ee[-sm[53]] = ee[sm[20]].length, ee[sm[55]] = [], ee[sm[51]] = sm[2], ee[sm[8]] = sm[2], ee[sm[6]] = -sm[0]), ee[-sm[52]] = sm[2]; ee[-sm[52]] < ee[-sm[53]]; ee[-sm[52]]++)
                  if (ee[-sm[54]] = ee[sm[44]].indexOf(ee[sm[20]][ee[-sm[52]]]), ee[-sm[54]] !== -sm[0])
                    if (ee[sm[6]] < sm[2]) ee[sm[6]] = ee[-sm[54]];
                    else {
                      mm(ee[sm[6]] += ee[-sm[54]] * sm[30], ee[sm[51]] |= ee[sm[6]] << ee[sm[8]], ee[sm[8]] += (ee[sm[6]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                      do {
                        mm(ee[sm[55]].push(ee[sm[51]] & sm[10]), ee[sm[51]] >>= sm[3], ee[sm[8]] -= sm[3])
                      } while (ee[sm[8]] > sm[6]);
                      ee[sm[6]] = -sm[0]
                    } return ee[sm[6]] > -sm[0] && ee[sm[55]].push((ee[sm[51]] | ee[sm[6]] << ee[sm[8]]) & sm[10]), xm(ee[sm[55]])
              }(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
            }
            return ee[sm[11]] = sm[0], Ne(114) + sm[12] in Lm && function(...ee) {
              mm(ee[sm[11]] = sm[2], ee[-sm[58]] = function(...Pe) {
                return Pe[sm[11]] = sm[20], ee[sm[0]]({}, Pe[sm[2]], Pe[sm[0]])
              }, ee[sm[0]] = function(Pe, Ne, Me) {
                var qe, ye, Ye, te = {};
                if (Pe[Ne + Me] !== sm[17]) return Pe[Ne + Me];
                if (Ne === Me) return sm[57];
                for (qe = sm[2]; qe < Ne.length; qe++) te[Ne[qe]] === sm[17] && (te[Ne[qe]] = sm[2]), te[Me[qe]] === sm[17] && (te[Me[qe]] = sm[2]), mm(te[Ne[qe]]++, te[Me[qe]]--);
                for (ye in te)
                  if (te[ye] !== sm[2]) return Pe[Ne + Me] = sm[56], sm[56];
                for (Ye = sm[0]; Ye < Ne.length; Ye++)
                  if (ee[sm[0]](Pe, Ne.substr(sm[2], Ye), Me.substr(sm[2], Ye)) && ee[sm[0]](Pe, Ne.substr(Ye), Me.substr(Ye)) || ee[sm[0]](Pe, Ne.substr(sm[2], Ye), Me.substr(Me.length - Ye)) && ee[sm[0]](Pe, Ne.substr(Ye), Me.substr(sm[2], Me.length - Ye))) return Pe[Ne + Me] = sm[57], sm[57];
                return Pe[Ne + Me] = sm[56], sm[56]
              }, console.log(ee[-sm[58]]))
            }(), parseInt(Pe[Ne(115)](ee[sm[2]] * sm[3], ee[sm[2]] * sm[3] + sm[3]), sm[64])
          }))
        };
      mm(OL = ee => {
        function Ne(...ee) {
          return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = function(...ee) {
            for (mm(ee[sm[11]] = sm[0], ee[sm[21]] = 'O.eQz~=S5njl$}@6g;I1CVbd/pU2Ah#G!&DiL9^kyXc3,?tR8ZN<F*K_f[uP"+mxw4Yravo7(Tq{J>B0|W)EHM]:s`%', ee[sm[59]] = "" + (ee[sm[2]] || ""), ee[sm[12]] = ee[sm[59]].length, ee[-sm[55]] = [], ee[sm[7]] = sm[2], ee[-sm[60]] = sm[2], ee[sm[29]] = -sm[0]), ee[sm[52]] = sm[2]; ee[sm[52]] < ee[sm[12]]; ee[sm[52]]++)
              if (ee[sm[28]] = ee[sm[21]].indexOf(ee[sm[59]][ee[sm[52]]]), ee[sm[28]] !== -sm[0])
                if (ee[sm[29]] < sm[2]) ee[sm[29]] = ee[sm[28]];
                else {
                  mm(ee[sm[29]] += ee[sm[28]] * sm[30], ee[sm[7]] |= ee[sm[29]] << ee[-sm[60]], ee[-sm[60]] += (ee[sm[29]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                  do {
                    mm(ee[-sm[55]].push(ee[sm[7]] & sm[10]), ee[sm[7]] >>= sm[3], ee[-sm[60]] -= sm[3])
                  } while (ee[-sm[60]] > sm[6]);
                  ee[sm[29]] = -sm[0]
                } return ee[sm[29]] > -sm[0] && ee[-sm[55]].push((ee[sm[7]] | ee[sm[29]] << ee[-sm[60]]) & sm[10]), xm(ee[-sm[55]])
          }(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
        }
        return Ne(116) in Lm && function(...ee) {
          mm(ee[sm[11]] = sm[2], ee[sm[21]] = function(...ee) {
            function Pe(...ee) {
              return ee[sm[11]] = sm[0], le(Ye(xe(ee[sm[2]])))
            }

            function Me(ee, Pe) {
              return le(te(xe(ee), xe(Pe)))
            }

            function qe(...ee) {
              return ee[sm[11]] = sm[20], se(te(xe(ee[sm[2]]), xe(ee[sm[0]])))
            }

            function ye(...ee) {
              return ee[sm[11]] = sm[13], Qe(te(xe(ee[sm[2]]), xe(ee[sm[0]])), ee[sm[20]])
            }

            function Ye(...ee) {
              return ee[sm[11]] = sm[0], Le(Se(Re(ee[sm[2]]), ee[sm[2]].length * sm[3]))
            }

            function te(...ee) {
              function Pe(...ee) {
                for (mm(ee[sm[11]] = sm[0], ee[sm[21]] = 'qCUEGjKXTPFWdZ+1p)lI^0zmbaL[R_yBr:]V=#e3nikfD2{>@;~MtscxAJ(Ng"}Sw/HO<Y|ov&?Q7*`,865%4u$9.!h', ee[sm[20]] = "" + (ee[sm[2]] || ""), ee[sm[12]] = ee[sm[20]].length, ee[sm[9]] = [], ee[sm[51]] = sm[2], ee[sm[32]] = sm[2], ee[-sm[62]] = -sm[0]), ee[sm[41]] = sm[2]; ee[sm[41]] < ee[sm[12]]; ee[sm[41]]++)
                  if (ee[sm[5]] = ee[sm[21]].indexOf(ee[sm[20]][ee[sm[41]]]), ee[sm[5]] !== -sm[0])
                    if (ee[-sm[62]] < sm[2]) ee[-sm[62]] = ee[sm[5]];
                    else {
                      mm(ee[-sm[62]] += ee[sm[5]] * sm[30], ee[sm[51]] |= ee[-sm[62]] << ee[sm[32]], ee[sm[32]] += (ee[-sm[62]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                      do {
                        mm(ee[sm[9]].push(ee[sm[51]] & sm[10]), ee[sm[51]] >>= sm[3], ee[sm[32]] -= sm[3])
                      } while (ee[sm[32]] > sm[6]);
                      ee[-sm[62]] = -sm[0]
                    } return ee[-sm[62]] > -sm[0] && ee[sm[9]].push((ee[sm[51]] | ee[-sm[62]] << ee[sm[32]]) & sm[10]), xm(ee[sm[9]])
              }

              function Ne(...ee) {
                return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = Pe(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
              }
              ee[sm[11]] = sm[20], ee[-sm[63]] = Re(ee[sm[2]]), ee[-sm[63]].length > sm[64] && (ee[-sm[63]] = Se(ee[-sm[63]], ee[sm[2]].length * sm[3]));
              var Me = Array(sm[64]),
                qe = Array(sm[64]);
              for (ee[sm[26]] = sm[2]; ee[sm[26]] < sm[64]; ee[sm[26]]++) mm(Me[ee[sm[26]]] = 909522486 ^ ee[-sm[63]][ee[sm[26]]], qe[ee[sm[26]]] = 1549556828 ^ ee[-sm[63]][ee[sm[26]]]);
              return ee[sm[15]] = Se(Me.concat(Re(ee[sm[0]])), sm[66] + ee[sm[0]].length * sm[3]), Le(Se(qe.concat(ee[sm[15]]), Rm(Ne(sm[50]) + sm[65], sm[66], 256)))
            }

            function le(...Pe) {
              function Me(ee) {
                var Pe, Ne, Me, qe, ye, Ye, te, le = 'ocMlJZfSBi9TE/$?x(L&XF^{uA]vGI:76Hy}Ntr;kj~"bn`D_3)2h.>pOW<%*URC!w+aP0=,e1zqQ8m4s[V@YKd5|g#';
                for (mm(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = sm[2], ye = sm[2], Ye = -sm[0]), te = sm[2]; te < Ne; te++) {
                  var se = le.indexOf(Pe[te]);
                  if (se !== -sm[0])
                    if (Ye < sm[2]) Ye = se;
                    else {
                      mm(Ye += se * sm[30], qe |= Ye << ye, ye += (Ye & sm[33]) > sm[34] ? sm[35] : sm[36]);
                      do {
                        mm(Me.push(qe & sm[10]), qe >>= sm[3], ye -= sm[3])
                      } while (ye > sm[6]);
                      Ye = -sm[0]
                    }
                }
                return Ye > -sm[0] && Me.push((qe | Ye << ye) & sm[10]), xm(Me)
              }

              function qe(...ee) {
                return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = Me(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
              }
              Pe[sm[11]] = sm[0];
              try {
                ee[sm[21]]
              } catch (ye) {
                ee[sm[21]] = sm[2]
              }
              for (mm(Pe[sm[21]] = ee[sm[21]] ? Ne(sm[54]) + qe(126) + qe(sm[67]) : qe(sm[68]) + qe(129) + qe(sm[61]), Pe[sm[26]] = "", Pe[sm[12]] = sm[17]), Pe[sm[9]] = sm[2]; Pe[sm[9]] < Pe[sm[2]].length; Pe[sm[9]]++) mm(Pe[sm[12]] = Pe[sm[2]].charCodeAt(Pe[sm[9]]), Pe[sm[26]] += Pe[sm[21]].charAt(Pe[sm[12]] >>> sm[15] & sm[69]) + Pe[sm[21]].charAt(Pe[sm[12]] & sm[69]));
              return Pe[sm[26]]
            }

            function se(...Pe) {
              function Me(...ee) {
                for (mm(ee[sm[11]] = sm[0], ee[sm[21]] = 'GeokflLDYnKaIUWEFSAbt2u@",#8v(z{[d4?=0%!|)iT.;~y7*]+^}<xNVHMqhZ>c3$BCj`&JX19:gpswO6QP5R_r/m', ee[sm[26]] = "" + (ee[sm[2]] || ""), ee[sm[12]] = ee[sm[26]].length, ee[sm[15]] = [], ee[sm[70]] = sm[2], ee[sm[44]] = sm[2], ee[sm[29]] = -sm[0]), ee[sm[41]] = sm[2]; ee[sm[41]] < ee[sm[12]]; ee[sm[41]]++)
                  if (ee[sm[28]] = ee[sm[21]].indexOf(ee[sm[26]][ee[sm[41]]]), ee[sm[28]] !== -sm[0])
                    if (ee[sm[29]] < sm[2]) ee[sm[29]] = ee[sm[28]];
                    else {
                      mm(ee[sm[29]] += ee[sm[28]] * sm[30], ee[sm[70]] |= ee[sm[29]] << ee[sm[44]], ee[sm[44]] += (ee[sm[29]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                      do {
                        mm(ee[sm[15]].push(ee[sm[70]] & sm[10]), ee[sm[70]] >>= sm[3], ee[sm[44]] -= sm[3])
                      } while (ee[sm[44]] > sm[6]);
                      ee[sm[29]] = -sm[0]
                    } return ee[sm[29]] > -sm[0] && ee[sm[15]].push((ee[sm[70]] | ee[sm[29]] << ee[sm[44]]) & sm[10]), xm(ee[sm[15]])
              }

              function qe(...ee) {
                return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = Me(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
              }
              Pe[sm[11]] = sm[0];
              try {
                ee[sm[42]]
              } catch (ye) {
                ee[sm[42]] = ""
              }
              for (mm(Pe[sm[21]] = Ne(sm[40]) + Ne(132) + qe(133) + qe(134) + qe(135) + qe(136) + qe(137) + "/", Pe[sm[26]] = "", Pe[-sm[71]] = Pe[sm[2]].length), Pe[sm[9]] = sm[2]; Pe[sm[9]] < Pe[-sm[71]]; Pe[sm[9]] += sm[13])
                for (Pe[sm[7]] = Pe[sm[2]].charCodeAt(Pe[sm[9]]) << sm[64] | (Pe[sm[9]] + sm[0] < Pe[-sm[71]] ? Pe[sm[2]].charCodeAt(Pe[sm[9]] + sm[0]) << sm[3] : sm[2]) | (Pe[sm[9]] + sm[20] < Pe[-sm[71]] ? Pe[sm[2]].charCodeAt(Pe[sm[9]] + sm[20]) : sm[2]), Pe[sm[72]] = sm[2]; Pe[sm[72]] < sm[15]; Pe[sm[72]]++) Pe[sm[9]] * sm[3] + Pe[sm[72]] * sm[8] > Pe[sm[2]].length * sm[3] ? Pe[sm[26]] += ee[sm[42]] : Pe[sm[26]] += Pe[sm[21]].charAt(Pe[sm[7]] >>> sm[8] * (sm[13] - Pe[sm[72]]) & sm[22]);
              return Pe[sm[26]]
            }

            function Qe(...ee) {
              var Pe, Ne, Me, qe;
              for (mm(ee[sm[11]] = sm[20], ee[-sm[73]] = ee[sm[0]].length, ee[sm[13]] = Array()), ee[sm[12]] = Array(Math.ceil(ee[sm[2]].length / sm[20])), Pe = sm[2]; Pe < ee[sm[12]].length; Pe++) ee[sm[12]][Pe] = ee[sm[2]].charCodeAt(Pe * sm[20]) << sm[3] | ee[sm[2]].charCodeAt(Pe * sm[20] + sm[0]);
              for (; ee[sm[12]].length > sm[2];) {
                for (mm(qe = Array(), Me = sm[2]), Pe = sm[2]; Pe < ee[sm[12]].length; Pe++) mm(Me = (Me << sm[64]) + ee[sm[12]][Pe], Ne = Math.floor(Me / ee[-sm[73]]), Me -= Ne * ee[-sm[73]]), (qe.length > sm[2] || Ne > sm[2]) && (qe[qe.length] = Ne);
                mm(ee[sm[13]][ee[sm[13]].length] = Me, ee[sm[12]] = qe)
              }
              for (ee[sm[74]] = "", Pe = ee[sm[13]].length - sm[0]; Pe >= sm[2]; Pe--) ee[sm[74]] += ee[sm[0]].charAt(ee[sm[13]][Pe]);
              for (ee[sm[7]] = Math.ceil(ee[sm[2]].length * sm[3] / (Math.log(ee[sm[0]].length) / Math.log(sm[20]))), Pe = ee[sm[74]].length; Pe < ee[sm[7]]; Pe++) ee[sm[74]] = ee[sm[0]][sm[2]] + ee[sm[74]];
              return ee[sm[74]]
            }

            function xe(...ee) {
              var Pe, Ne;
              for (mm(ee[sm[11]] = sm[0], ee[sm[76]] = "", ee[sm[26]] = -sm[0]); ++ee[sm[26]] < ee[sm[2]].length;) mm(Pe = ee[sm[2]].charCodeAt(ee[sm[26]]), Ne = ee[sm[26]] + sm[0] < ee[sm[2]].length ? ee[sm[2]].charCodeAt(ee[sm[26]] + sm[0]) : sm[2]), sm[92] <= Pe && Pe <= sm[93] && sm[94] <= Ne && Ne <= sm[97] && mm(Pe = sm[95] + ((Pe & sm[75]) << sm[74]) + (Ne & sm[75]), ee[sm[26]]++), Pe <= sm[67] ? ee[sm[76]] += String.fromCharCode(Pe) : Pe <= 2047 ? ee[sm[76]] += String.fromCharCode(sm[100] | Pe >>> sm[8] & sm[77], sm[68] | Pe & sm[22]) : Pe <= sm[83] ? ee[sm[76]] += String.fromCharCode(sm[101] | Pe >>> sm[24] & sm[69], sm[68] | Pe >>> sm[8] & sm[22], sm[68] | Pe & sm[22]) : Pe <= 2097151 && (ee[sm[76]] += String.fromCharCode(sm[102] | Pe >>> sm[78] & sm[6], sm[68] | Pe >>> sm[24] & sm[22], sm[68] | Pe >>> sm[8] & sm[22], sm[68] | Pe & sm[22]));
              return ee[sm[76]]
            }

            function Re(...ee) {
              for (mm(ee[sm[11]] = sm[0], ee[sm[21]] = Array(ee[sm[2]].length >> sm[20])), ee[sm[26]] = sm[2]; ee[sm[26]] < ee[sm[21]].length; ee[sm[26]]++) ee[sm[21]][ee[sm[26]]] = sm[2];
              for (ee[sm[26]] = sm[2]; ee[sm[26]] < ee[sm[2]].length * sm[3]; ee[sm[26]] += sm[3]) ee[sm[21]][ee[sm[26]] >> sm[51]] |= (ee[sm[2]].charCodeAt(ee[sm[26]] / sm[3]) & sm[10]) << sm[81] - ee[sm[26]] % sm[80];
              return ee[sm[21]]
            }

            function Le(ee) {
              var Pe, Ne = "";
              for (Pe = sm[2]; Pe < ee.length * sm[80]; Pe += sm[3]) Ne += String.fromCharCode(ee[Pe >> sm[51]] >>> sm[81] - Pe % sm[80] & sm[10]);
              return Ne
            }

            function me(...ee) {
              return ee[sm[11]] = sm[20], ee[sm[2]] >>> ee[sm[0]] | ee[sm[2]] << sm[80] - ee[sm[0]]
            }

            function he(...ee) {
              return ee[sm[11]] = sm[20], ee[sm[2]] >>> ee[sm[0]]
            }

            function ue(ee, Pe, Ne) {
              return ee & Pe ^ ~ee & Ne
            }

            function He(...ee) {
              return ee[sm[11]] = sm[13], ee[sm[2]] & ee[sm[0]] ^ ee[sm[2]] & ee[sm[20]] ^ ee[sm[0]] & ee[sm[20]]
            }

            function Xe(...ee) {
              return ee[sm[11]] = sm[0], me(ee[sm[2]], sm[20]) ^ me(ee[sm[2]], sm[35]) ^ me(ee[sm[2]], sm[4])
            }

            function de(...ee) {
              return ee[sm[11]] = sm[0], me(ee[sm[2]], sm[8]) ^ me(ee[sm[2]], 11) ^ me(ee[sm[2]], 25)
            }

            function Ve(...ee) {
              return ee[sm[11]] = sm[0], me(ee[sm[2]], sm[6]) ^ me(ee[sm[2]], sm[78]) ^ he(ee[sm[2]], sm[13])
            }

            function Fe(...ee) {
              return ee[sm[11]] = sm[0], me(ee[sm[2]], 17) ^ me(ee[sm[2]], sm[27]) ^ he(ee[sm[2]], sm[74])
            }

            function Se(...Pe) {
              var Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re, Le;
              for (mm(Pe[sm[11]] = sm[20], Pe[-sm[82]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Pe[sm[26]] = new Array(sm[53])), mm(Pe[sm[2]][Pe[sm[0]] >> sm[51]] |= sm[68] << sm[81] - Pe[sm[0]] % sm[80], Pe[sm[2]][(Pe[sm[0]] + sm[53] >> sm[28] << sm[15]) + sm[69]] = Pe[sm[0]]), Qe = sm[2]; Qe < Pe[sm[2]].length; Qe += sm[64]) {
                for (mm(Ne = Pe[-sm[82]][sm[2]], Me = Pe[-sm[82]][sm[0]], qe = Pe[-sm[82]][sm[20]], ye = Pe[-sm[82]][sm[13]], Ye = Pe[-sm[82]][sm[15]], te = Pe[-sm[82]][sm[51]], le = Pe[-sm[82]][sm[8]], se = Pe[-sm[82]][sm[6]]), xe = sm[2]; xe < sm[53]; xe++) mm(xe < sm[64] ? Pe[sm[26]][xe] = Pe[sm[2]][xe + Qe] : Pe[sm[26]][xe] = Ze(Ze(Ze(Fe(Pe[sm[26]][xe - sm[20]]), Pe[sm[26]][xe - sm[6]]), Ve(Pe[sm[26]][xe - sm[69]])), Pe[sm[26]][xe - sm[64]]), Re = Ze(Ze(Ze(Ze(se, de(Ye)), ue(Ye, te, le)), ee[-sm[13]][xe]), Pe[sm[26]][xe]), Le = Ze(Xe(Ne), He(Ne, Me, qe)), se = le, le = te, te = Ye, Ye = Ze(ye, Re), ye = qe, qe = Me, Me = Ne, Ne = Ze(Re, Le));
                mm(Pe[-sm[82]][sm[2]] = Ze(Ne, Pe[-sm[82]][sm[2]]), Pe[-sm[82]][sm[0]] = Ze(Me, Pe[-sm[82]][sm[0]]), Pe[-sm[82]][sm[20]] = Ze(qe, Pe[-sm[82]][sm[20]]), Pe[-sm[82]][sm[13]] = Ze(ye, Pe[-sm[82]][sm[13]]), Pe[-sm[82]][sm[15]] = Ze(Ye, Pe[-sm[82]][sm[15]]), Pe[-sm[82]][sm[51]] = Ze(te, Pe[-sm[82]][sm[51]]), Pe[-sm[82]][sm[8]] = Ze(le, Pe[-sm[82]][sm[8]]), Pe[-sm[82]][sm[6]] = Ze(se, Pe[-sm[82]][sm[6]]))
              }
              return Pe[-sm[82]]
            }

            function Ze(ee, Pe) {
              var Ne = (ee & sm[83]) + (Pe & sm[83]);
              return (ee >> sm[64]) + (Pe >> sm[64]) + (Ne >> sm[64]) << sm[64] | Ne & sm[83]
            }
            return mm(ee[sm[11]] = sm[2], ee[sm[21]] = sm[2], ee[sm[42]] = ""), ee[-sm[13]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: Pe,
              b64: qe,
              any: ye,
              hex_hmac: Me,
              b64_hmac: qe,
              any_hmac: ye
            }
          }(), console.log(ee[sm[21]]))
        }(), ee >= Pe
      }, cL = (...ee) => {
        function Pe(...ee) {
          return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = function(...ee) {
            for (mm(ee[sm[11]] = sm[0], ee[-sm[85]] = 'l1GDHWSAQBkTgOeVXFjaUtZRYmNfMz~o"rn/][@^b_cpi:h!>EqK7<dL0=uICPJ},s;x?wv&|9*$4{583)`(26y.+#%', ee[-sm[84]] = "" + (ee[sm[2]] || ""), ee[sm[13]] = ee[-sm[84]].length, ee[sm[9]] = [], ee[sm[51]] = sm[2], ee[sm[8]] = sm[2], ee[sm[29]] = -sm[0]), ee[sm[3]] = sm[2]; ee[sm[3]] < ee[sm[13]]; ee[sm[3]]++)
              if (ee[sm[86]] = ee[-sm[85]].indexOf(ee[-sm[84]][ee[sm[3]]]), ee[sm[86]] !== -sm[0])
                if (ee[sm[29]] < sm[2]) ee[sm[29]] = ee[sm[86]];
                else {
                  mm(ee[sm[29]] += ee[sm[86]] * sm[30], ee[sm[51]] |= ee[sm[29]] << ee[sm[8]], ee[sm[8]] += (ee[sm[29]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                  do {
                    mm(ee[sm[9]].push(ee[sm[51]] & sm[10]), ee[sm[51]] >>= sm[3], ee[sm[8]] -= sm[3])
                  } while (ee[sm[8]] > sm[6]);
                  ee[sm[29]] = -sm[0]
                } return ee[sm[29]] > -sm[0] && ee[sm[9]].push((ee[sm[51]] | ee[sm[29]] << ee[sm[8]]) & sm[10]), xm(ee[sm[9]])
          }(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
        }
        ee[sm[11]] = sm[20], Pe(sm[60]) in Lm && function(...ee) {
          mm(ee[sm[11]] = sm[2], ee[sm[26]] = function(...Pe) {
            return mm(Pe[sm[11]] = sm[20], Pe[sm[21]] = [], Pe[-sm[87]] = Pe[sm[2]].length, Pe[sm[2]].sort(((ee, Pe) => ee - Pe)), ee[sm[12]](Pe[sm[21]], [], sm[2], Pe[-sm[87]], Pe[sm[2]], Pe[sm[0]])), Pe[sm[21]]
          }, ee[sm[12]] = function(...Pe) {
            if (mm(Pe[sm[11]] = sm[8], Pe[sm[21]] = null), !(Pe[sm[51]] < sm[2])) {
              if (Pe[sm[51]] === sm[2]) return Pe[sm[2]].push(Pe[sm[0]]);
              for (Pe[sm[6]] = Pe[sm[20]]; Pe[sm[6]] < Pe[sm[13]] && !(Pe[sm[15]][Pe[sm[6]]] > Pe[sm[51]]); Pe[sm[6]]++) Pe[sm[6]] > Pe[sm[20]] && Pe[sm[15]][Pe[sm[6]]] === Pe[sm[15]][Pe[sm[6]] - sm[0]] || mm(Pe[sm[21]] = Array.from(Pe[sm[0]]), Pe[sm[21]].push(Pe[sm[15]][Pe[sm[6]]]), ee[sm[12]](Pe[sm[2]], Pe[sm[21]], Pe[sm[6]] + sm[0], Pe[sm[13]], Pe[sm[15]], Pe[sm[51]] - Pe[sm[15]][Pe[sm[6]]]))
            }
          }, console.log(ee[sm[26]]))
        }();
        const Ne = crypto[Pe(139) + Pe(140) + Pe(141)](new Uint8Array(em)),
          Me = iL[sm[12]][Pe(142) + Pe(143)](ee[sm[0]], {
            [Pe(144)]: sm[0]
          });
        bL(qe(ee[sm[2]]), Ne, sm[0], Me);
        const ye = new Uint8Array(em + Me[Pe(145)]);
        return mm(ye[Pe(sm[72])](Ne), ye[Pe(sm[72])](Me, em)), ye
      }, aL = (...Pe) => {
        function Me(...ee) {
          return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = function(ee) {
            var Pe, Ne, Me, qe, ye, Ye, te;
            for (mm(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = sm[2], ye = sm[2], Ye = -sm[0]), te = sm[2]; te < Ne; te++) {
              var le = 'KiJbnho)Z`W:7lxqNa%#Iu12+g9DVAt4e5(@FRzGk~HMyUrd3L0|T!}mB&X$Y?fP;<EOj{,ScQsCv6*[]w/"_8>.^=p'.indexOf(Pe[te]);
              if (le !== -sm[0])
                if (Ye < sm[2]) Ye = le;
                else {
                  mm(Ye += le * sm[30], qe |= Ye << ye, ye += (Ye & sm[33]) > sm[34] ? sm[35] : sm[36]);
                  do {
                    mm(Me.push(qe & sm[10]), qe >>= sm[3], ye -= sm[3])
                  } while (ye > sm[6]);
                  Ye = -sm[0]
                }
            }
            return Ye > -sm[0] && Me.push((qe | Ye << ye) & sm[10]), xm(Me)
          }(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
        }
        if (Pe[sm[11]] = sm[20], ee(147) in Lm && function(...Pe) {
            function Ne(...ee) {
              for (mm(ee[sm[11]] = sm[0], ee[sm[88]] = 'E(KOQPrALaTh)B0WnVfGt2#]kgJ[.C/b"yY}?=D8N,^i9&{`mF;15x+weZoRz_:dqI7v3!Hu4>*s<pXU$|j@6~lMSc%', ee[sm[20]] = "" + (ee[sm[2]] || ""), ee[sm[13]] = ee[sm[20]].length, ee[sm[89]] = [], ee[sm[51]] = sm[2], ee[sm[8]] = sm[2], ee[sm[29]] = -sm[0]), ee[sm[3]] = sm[2]; ee[sm[3]] < ee[sm[13]]; ee[sm[3]]++)
                if (ee[sm[5]] = ee[sm[88]].indexOf(ee[sm[20]][ee[sm[3]]]), ee[sm[5]] !== -sm[0])
                  if (ee[sm[29]] < sm[2]) ee[sm[29]] = ee[sm[5]];
                  else {
                    mm(ee[sm[29]] += ee[sm[5]] * sm[30], ee[sm[51]] |= ee[sm[29]] << ee[sm[8]], ee[sm[8]] += (ee[sm[29]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                    do {
                      mm(ee[sm[89]].push(ee[sm[51]] & sm[10]), ee[sm[51]] >>= sm[3], ee[sm[8]] -= sm[3])
                    } while (ee[sm[8]] > sm[6]);
                    ee[sm[29]] = -sm[0]
                  } return ee[sm[29]] > -sm[0] && ee[sm[89]].push((ee[sm[51]] | ee[sm[29]] << ee[sm[8]]) & sm[10]), xm(ee[sm[89]])
            }

            function Me(...ee) {
              return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = Ne(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
            }
            Pe[sm[11]] = sm[2],
              function(Pe) {
                var Ne, Me, qe, ye;

                function Ye(...ee) {
                  for (mm(ee[sm[11]] = sm[0], ee[sm[0]] = '0JWPhVmY1)@ylg{!s%;C:Qt^TA?&*qMD$p3R.(kFwzB#6rcS/x=9X+}58Non<eU|f>ji4b,Z27E[vG]LOHKa_`I~d"u', ee[sm[55]] = "" + (ee[sm[2]] || ""), ee[sm[13]] = ee[sm[55]].length, ee[sm[15]] = [], ee[sm[7]] = sm[2], ee[sm[32]] = sm[2], ee[sm[91]] = -sm[0]), ee[-sm[90]] = sm[2]; ee[-sm[90]] < ee[sm[13]]; ee[-sm[90]]++)
                    if (ee[sm[5]] = ee[sm[0]].indexOf(ee[sm[55]][ee[-sm[90]]]), ee[sm[5]] !== -sm[0])
                      if (ee[sm[91]] < sm[2]) ee[sm[91]] = ee[sm[5]];
                      else {
                        mm(ee[sm[91]] += ee[sm[5]] * sm[30], ee[sm[7]] |= ee[sm[91]] << ee[sm[32]], ee[sm[32]] += (ee[sm[91]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                        do {
                          mm(ee[sm[15]].push(ee[sm[7]] & sm[10]), ee[sm[7]] >>= sm[3], ee[sm[32]] -= sm[3])
                        } while (ee[sm[32]] > sm[6]);
                        ee[sm[91]] = -sm[0]
                      } return ee[sm[91]] > -sm[0] && ee[sm[15]].push((ee[sm[7]] | ee[sm[91]] << ee[sm[32]]) & sm[10]), xm(ee[sm[15]])
                }

                function te(...ee) {
                  return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = Ye(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
                }

                function le(...ee) {
                  for (mm(ee[sm[11]] = sm[0], ee[sm[0]] = [], ee[sm[20]] = sm[2], ee[sm[13]] = ee[sm[2]].length, ee[sm[9]] = sm[17], ee[sm[51]] = sm[17]); ee[sm[20]] < ee[sm[13]];) mm(ee[sm[9]] = ee[sm[2]].charCodeAt(ee[sm[20]]++), ee[sm[9]] >= sm[92] && ee[sm[9]] <= sm[93] && ee[sm[20]] < ee[sm[13]] ? (ee[sm[51]] = ee[sm[2]].charCodeAt(ee[sm[20]]++), (64512 & ee[sm[51]]) == sm[94] ? ee[sm[0]].push(((ee[sm[9]] & sm[75]) << sm[74]) + (ee[sm[51]] & sm[75]) + sm[95]) : (ee[sm[0]].push(ee[sm[9]]), ee[sm[20]]--)) : ee[sm[0]].push(ee[sm[9]]));
                  return ee[sm[0]]
                }

                function se(...ee) {
                  for (mm(ee[sm[11]] = sm[0], ee[sm[21]] = ee[sm[2]].length, ee[sm[26]] = -sm[0], ee[sm[13]] = sm[17], ee[-sm[96]] = ""); ++ee[sm[26]] < ee[sm[21]];) ee[sm[13]] = ee[sm[2]][ee[sm[26]]], ee[sm[13]] > sm[83] && mm(ee[sm[13]] -= sm[95], ee[-sm[96]] += Ne(ee[sm[13]] >>> sm[74] & sm[75] | sm[92]), ee[sm[13]] = sm[94] | ee[sm[13]] & sm[75]), ee[-sm[96]] += Ne(ee[sm[13]]);
                  return ee[-sm[96]]
                }

                function Qe(...ee) {
                  if (ee[sm[11]] = sm[0], ee[sm[2]] >= sm[92] && ee[sm[2]] <= sm[97]) {
                    function Pe(...ee) {
                      for (mm(ee[sm[11]] = sm[0], ee[sm[21]] = '/}wTJX>1L$"3fAVKW:`[%M~=]x.O8n,e9vk4;_q#i@+hBYumjZN*bUsDd(Sg5PFy{7C<?oQzR|pl0Eat!cIHr2)&6^G', ee[sm[20]] = "" + (ee[sm[2]] || ""), ee[-sm[80]] = ee[sm[20]].length, ee[sm[9]] = [], ee[-sm[6]] = sm[2], ee[sm[98]] = sm[2], ee[sm[6]] = -sm[0]), ee[sm[3]] = sm[2]; ee[sm[3]] < ee[-sm[80]]; ee[sm[3]]++)
                        if (ee[-sm[99]] = ee[sm[21]].indexOf(ee[sm[20]][ee[sm[3]]]), ee[-sm[99]] !== -sm[0])
                          if (ee[sm[6]] < sm[2]) ee[sm[6]] = ee[-sm[99]];
                          else {
                            mm(ee[sm[6]] += ee[-sm[99]] * sm[30], ee[-sm[6]] |= ee[sm[6]] << ee[sm[98]], ee[sm[98]] += (ee[sm[6]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                            do {
                              mm(ee[sm[9]].push(ee[-sm[6]] & sm[10]), ee[-sm[6]] >>= sm[3], ee[sm[98]] -= sm[3])
                            } while (ee[sm[98]] > sm[6]);
                            ee[sm[6]] = -sm[0]
                          } return ee[sm[6]] > -sm[0] && ee[sm[9]].push((ee[-sm[6]] | ee[sm[6]] << ee[sm[98]]) & sm[10]), xm(ee[sm[9]])
                    }

                    function Ne(...ee) {
                      return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = Pe(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
                    }
                    throw Error(Ne(148) + Ne(sm[52]) + Ne(150) + ee[sm[2]].toString(sm[64]).toUpperCase() + (Ne(151) + Ne(152) + Ne(153) + Ne(154)))
                  }
                }

                function xe(ee, Pe) {
                  return Ne(ee >> Pe & sm[22] | sm[68])
                }

                function Re(ee) {
                  var Pe;
                  return (4294967168 & ee) == sm[2] ? Ne(ee) : (Pe = "", (4294965248 & ee) == sm[2] ? Pe = Ne(ee >> sm[8] & sm[77] | sm[100]) : (4294901760 & ee) == sm[2] ? mm(Qe(ee), Pe = Ne(ee >> sm[24] & sm[69] | sm[101]), Pe += xe(ee, sm[8])) : (4292870144 & ee) == sm[2] && mm(Pe = Ne(ee >> sm[78] & sm[6] | sm[102]), Pe += xe(ee, sm[24]), Pe += xe(ee, sm[8])), Pe += Ne(ee & sm[22] | sm[68]))
                }

                function Le(...ee) {
                  for (mm(ee[sm[11]] = sm[0], ee[sm[21]] = le(ee[sm[2]]), ee[sm[26]] = ee[sm[21]].length, ee[sm[12]] = -sm[0], ee[sm[15]] = sm[17], ee[-sm[103]] = ""); ++ee[sm[12]] < ee[sm[26]];) mm(ee[sm[15]] = ee[sm[21]][ee[sm[12]]], ee[-sm[103]] += Re(ee[sm[15]]));
                  return ee[-sm[103]]
                }

                function me(...ee) {
                  function Pe(...ee) {
                    for (mm(ee[sm[11]] = sm[0], ee[sm[0]] = 'u7.?]DH1gQK[:#}pSOs^>qCzhG)v+TN|*j!UJ8bIELf~`WlRrwk;x=(6d$oBt9&Fy<M"X/32nYce4@_{%Pm0Z,ai5AV', ee[sm[20]] = "" + (ee[sm[2]] || ""), ee[sm[13]] = ee[sm[20]].length, ee[sm[4]] = [], ee[sm[105]] = sm[2], ee[sm[32]] = sm[2], ee[sm[29]] = -sm[0]), ee[sm[104]] = sm[2]; ee[sm[104]] < ee[sm[13]]; ee[sm[104]]++)
                      if (ee[sm[5]] = ee[sm[0]].indexOf(ee[sm[20]][ee[sm[104]]]), ee[sm[5]] !== -sm[0])
                        if (ee[sm[29]] < sm[2]) ee[sm[29]] = ee[sm[5]];
                        else {
                          mm(ee[sm[29]] += ee[sm[5]] * sm[30], ee[sm[105]] |= ee[sm[29]] << ee[sm[32]], ee[sm[32]] += (ee[sm[29]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                          do {
                            mm(ee[sm[4]].push(ee[sm[105]] & sm[10]), ee[sm[105]] >>= sm[3], ee[sm[32]] -= sm[3])
                          } while (ee[sm[32]] > sm[6]);
                          ee[sm[29]] = -sm[0]
                        } return ee[sm[29]] > -sm[0] && ee[sm[4]].push((ee[sm[105]] | ee[sm[29]] << ee[sm[32]]) & sm[10]), xm(ee[sm[4]])
                  }

                  function Ne(...ee) {
                    return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = Pe(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
                  }
                  if (ee[sm[11]] = sm[2], ye >= qe) {
                    function Ye(...ee) {
                      for (mm(ee[sm[11]] = sm[0], ee[sm[21]] = '|OKBCZ]Qx8:f}w62_/LYc!t`Edv[balj>=uT+piRD&54kq.?{F3P#V<*m%nMWyGh~9r^se"7$N0XzI(oHS1@A;,UgJ)', ee[-sm[106]] = "" + (ee[sm[2]] || ""), ee[sm[13]] = ee[-sm[106]].length, ee[sm[15]] = [], ee[sm[7]] = sm[2], ee[sm[32]] = sm[2], ee[sm[6]] = -sm[0]), ee[-sm[107]] = sm[2]; ee[-sm[107]] < ee[sm[13]]; ee[-sm[107]]++)
                        if (ee[-sm[108]] = ee[sm[21]].indexOf(ee[-sm[106]][ee[-sm[107]]]), ee[-sm[108]] !== -sm[0])
                          if (ee[sm[6]] < sm[2]) ee[sm[6]] = ee[-sm[108]];
                          else {
                            mm(ee[sm[6]] += ee[-sm[108]] * sm[30], ee[sm[7]] |= ee[sm[6]] << ee[sm[32]], ee[sm[32]] += (ee[sm[6]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                            do {
                              mm(ee[sm[15]].push(ee[sm[7]] & sm[10]), ee[sm[7]] >>= sm[3], ee[sm[32]] -= sm[3])
                            } while (ee[sm[32]] > sm[6]);
                            ee[sm[6]] = -sm[0]
                          } return ee[sm[6]] > -sm[0] && ee[sm[15]].push((ee[sm[7]] | ee[sm[6]] << ee[sm[32]]) & sm[10]), xm(ee[sm[15]])
                    }

                    function te(...ee) {
                      return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = Ye(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
                    }
                    throw Error(te(155))
                  }
                  if (mm(ee[sm[109]] = Me[ye] & sm[10], ye++), (ee[sm[109]] & sm[100]) == sm[68]) return ee[sm[109]] & sm[22];
                  throw Error(Ne(156))
                }

                function he() {
                  var Pe, Ne, Ye, te, le;
                  if (mm(Ne = void 0, Ye = void 0, te = void 0, le = void 0), ye > qe) throw Error(ee(157));
                  if (ye == qe) return sm[56];
                  if (mm(Pe = Me[ye] & sm[10], ye++), (Pe & sm[68]) == sm[2]) return Pe;
                  if ((Pe & sm[101]) == sm[100]) {
                    if (mm(Ne = me(), le = (Pe & sm[77]) << sm[8] | Ne), le >= sm[68]) return le;
                    {
                      function se(...ee) {
                        for (mm(ee[sm[11]] = sm[0], ee[sm[0]] = 'DFaPdlGteVNTRnYMroXhCHfWSBbjcpQLUsKOmZJAkqg(EIz2=]x&.~,;{v}_9)u#17|w<36^%@5y>+[":8/!0*4?`$i', ee[sm[26]] = "" + (ee[sm[2]] || ""), ee[sm[12]] = ee[sm[26]].length, ee[sm[9]] = [], ee[sm[7]] = sm[2], ee[sm[110]] = sm[2], ee[sm[111]] = -sm[0]), ee[-sm[112]] = sm[2]; ee[-sm[112]] < ee[sm[12]]; ee[-sm[112]]++)
                          if (ee[sm[45]] = ee[sm[0]].indexOf(ee[sm[26]][ee[-sm[112]]]), ee[sm[45]] !== -sm[0])
                            if (ee[sm[111]] < sm[2]) ee[sm[111]] = ee[sm[45]];
                            else {
                              mm(ee[sm[111]] += ee[sm[45]] * sm[30], ee[sm[7]] |= ee[sm[111]] << ee[sm[110]], ee[sm[110]] += (ee[sm[111]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                              do {
                                mm(ee[sm[9]].push(ee[sm[7]] & sm[10]), ee[sm[7]] >>= sm[3], ee[sm[110]] -= sm[3])
                              } while (ee[sm[110]] > sm[6]);
                              ee[sm[111]] = -sm[0]
                            } return ee[sm[111]] > -sm[0] && ee[sm[9]].push((ee[sm[7]] | ee[sm[111]] << ee[sm[110]]) & sm[10]), xm(ee[sm[9]])
                      }

                      function xe(...ee) {
                        return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = se(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
                      }
                      throw Error(xe(158))
                    }
                  }
                  if ((Pe & sm[102]) == sm[101]) {
                    if (mm(Ne = me(), Ye = me(), le = (Pe & sm[69]) << sm[24] | Ne << sm[8] | Ye), le >= 2048) return Qe(le), le;
                    throw Error(ee(sm[91]))
                  }
                  if ((248 & Pe) == sm[102] && (mm(Ne = me(), Ye = me(), te = me(), le = (Pe & sm[6]) << sm[78] | Ne << sm[24] | Ye << sm[8] | te), le >= sm[95] && le <= 1114111)) return le;
                  throw Error(ee(sm[85]))
                }

                function ue(...ee) {
                  for (mm(ee[sm[11]] = sm[0], Me = le(ee[sm[2]]), qe = Me.length, ye = sm[2], ee[sm[0]] = [], ee[sm[20]] = sm[17]);
                    (ee[sm[20]] = he()) !== sm[56];) ee[sm[0]].push(ee[sm[20]]);
                  return se(ee[sm[0]])
                }
                Ne = String.fromCharCode, mm(Me = void 0, qe = void 0, ye = void 0), mm(Pe.version = te(161), Pe.encode = Le, Pe.decode = ue)
              }(typeof exports === Me(sm[106]) + Me(163) ? this.utf8 = {} : exports)
          }(), Pe[sm[0]][Me(164)] < em) {
          function te(ee) {
            var Pe, Ne, Me, qe, ye, Ye, te;
            for (mm(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = sm[2], ye = sm[2], Ye = -sm[0]), te = sm[2]; te < Ne; te++) {
              var le = 'JMdpY3T!ig5wv^2DPxG}6%VA&rbZ$tc"~*(+?n4fyzXFo[#Qe01K./aCh9uE){LWslqB><jI8=UNO,kHmS7`:@;|_R]'.indexOf(Pe[te]);
              if (le !== -sm[0])
                if (Ye < sm[2]) Ye = le;
                else {
                  mm(Ye += le * sm[30], qe |= Ye << ye, ye += (Ye & sm[33]) > sm[34] ? sm[35] : sm[36]);
                  do {
                    mm(Me.push(qe & sm[10]), qe >>= sm[3], ye -= sm[3])
                  } while (ye > sm[6]);
                  Ye = -sm[0]
                }
            }
            return Ye > -sm[0] && Me.push((qe | Ye << ye) & sm[10]), xm(Me)
          }

          function le(...ee) {
            return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = te(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
          }

          function se(...ee) {
            function Pe(...ee) {
              return ee[sm[11]] = sm[0], typeof tm[ee[sm[2]]] === sm[16] ? tm[ee[sm[2]]] = function(...ee) {
                for (mm(ee[sm[11]] = sm[0], ee[sm[21]] = 'X=;_4@N9/aC%VYeZBkEA>Hv3n"dL8cM)Uqtu|[y&<}:FDhiGlrfsROIQgpPbJoKSjTmW#5]+x76?,!(1z`^2w$.{~*0', ee[-sm[113]] = "" + (ee[sm[2]] || ""), ee[sm[13]] = ee[-sm[113]].length, ee[sm[15]] = [], ee[sm[7]] = sm[2], ee[sm[114]] = sm[2], ee[sm[29]] = -sm[0]), ee[sm[115]] = sm[2]; ee[sm[115]] < ee[sm[13]]; ee[sm[115]]++)
                  if (ee[sm[5]] = ee[sm[21]].indexOf(ee[-sm[113]][ee[sm[115]]]), ee[sm[5]] !== -sm[0])
                    if (ee[sm[29]] < sm[2]) ee[sm[29]] = ee[sm[5]];
                    else {
                      mm(ee[sm[29]] += ee[sm[5]] * sm[30], ee[sm[7]] |= ee[sm[29]] << ee[sm[114]], ee[sm[114]] += (ee[sm[29]] & sm[33]) > sm[34] ? sm[35] : sm[36]);
                      do {
                        mm(ee[sm[15]].push(ee[sm[7]] & sm[10]), ee[sm[7]] >>= sm[3], ee[sm[114]] -= sm[3])
                      } while (ee[sm[114]] > sm[6]);
                      ee[sm[29]] = -sm[0]
                    } return ee[sm[29]] > -sm[0] && ee[sm[15]].push((ee[sm[7]] | ee[sm[29]] << ee[sm[114]]) & sm[10]), xm(ee[sm[15]])
              }(lm[ee[sm[2]]]) : tm[ee[sm[2]]]
            }
            ee[sm[11]] = sm[2];
            const Ne = require("path"),
              {
                version: Me
              } = require("../../package"),
              {
                version: qe
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: ye
              } = require("@redacted/components/package"),
              {
                sdkVersion: Ye
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Ne.resolve(__dirname, Pe(sm[84]) + Pe(sm[1]) + "js")
          }
          throw le(165) in Lm && se(), new Error(Ne)
        }
        const ye = new Uint8Array(Pe[sm[0]][Me(sm[116])](em));
        bL(qe(Pe[sm[2]]), Pe[sm[0]][Me(sm[116])](sm[2], em), sm[0], ye);
        const Ye = new(iL[sm[12]][Me(169) + sm[7]])({
          [Me(sm[59])]: sm[57]
        });
        if (Ye[Me(171)](ye), Ye[Me(172)] || !Ye[Me(173)]) throw new Error(Ne);
        return Ye[Me(174)]
      })
    })();
    var hm = Ne(42326);
    let um;
    var Hm, Xm;
    const dm = ["b", 0, 1, 8, 3, "a", "i", 7, 116, 247, 45, 255, "length", 113, 223, "d", "e", "undefined", void 0, "c", 202, 180, 63, 6, "fromCodePoint", 18, 12, "push", 193, 137, 215, 91, 103, 8191, 88, 13, 14, 4, 2, 154, 5, 148, 58, 157, "g", 187, 89, 199, "f", "k", 9, 10, 177, 213, 49, 179, "Jx", 117, 118, null, 31, 35, 122, 60, 114, 115, 127, 128, "version"];

    function Vm(...ee) {
      return ee[dm[12]] = dm[2], typeof Qh !== dm[17] && Qh ? (new Qh).decode(new xh(ee[dm[1]])) : typeof Rh !== dm[17] && Rh ? Rh.from(ee[dm[1]]).toString("utf-8") : hh(ee[dm[1]])
    }

    function Fm() {}

    function Sm() {
      Sm = function() {}
    }

    function Zm(ee) {
      const Pe = [];
      for (const Ne of Object.keys(ee)) {
        const Me = ee[Ne];
        for (const ee of Object.keys(Me)) Pe.push({
          FM: Ne,
          name: ee,
          ...Me[ee]
        })
      }
      return Pe
    }
    Sm(Hm = {}, Xm = ["m(EQUBSvUgu.pq*/#|h@;gSS[zV8H|97)%z[", 'g|9t.WUD!x>CEWWe%Dh@yi3Wui*dC6Qc$D"8RNJdKZ_26;', "i?tha+DM6E^PKqw6fUL3%2]R_iqw=zMe@F#Gr.4i5X=]1C", ">Rd%Pmwzir%N`TgNTp18wSjNp)lI?;X", "xRJ3gW;K{<tXuTU|_/*FB+1A0g}7jBx", '4}";05!l(x$I#/KReS(oWoXwazA@j', "6RdV3or*fU@UU.`G<vEQ~A<zir@L`d|0=#luC=W=1(C7gX48a<e[N1bj", 'cRTx5]RR0Dl(sgKP`#|@"Fb0k>{C$EQ*2}_Aho()8b:!OXN|sEq', "[p=orFoj}0Kgj", "0gB6_+oz,Z9tN7JRf}(8i}(=i,4<q|L6U.+[V*lc~X}7rC6Nzj", 'oSMTf9+IbZU^ZZ,@J&"Q^#smzbGEO77c>imGFDd+3', 'wlQI`g"N&Dgtg7m@"#lx', '?iIoU21zu>=?>;b7##$7!}hz5XBt8;"dtO', "7{t~@NVMt?ft=q.}PX2o9Ei14EdldC:6X6zooLJJEE!NL?z", "%xpVy^P^3", "4VHA&o#=n(0T%YgI~l/IMwhjvbVt23", "w}8H)o78t#r4$C!dGpkGF]p0Lgn+O7I&k#]~&#hDCD6", "~DXu8+lcd&jxUTI&n.qQ59r>QgJ56;b@vDC", "!S7H}S*q", "NX$xB~x0vb9W[_u&Vc|H", "7RrkZtl),(l%j.#&SAq", "H3S2aDip/&!>f5nGb8rxoilckiR?u.@cbiW3x#O", "Xxe@S#WFE<92o_e|<{?]smX5$gk5RC", "e{Ok[#Flhz[xYgUdD&e]|SaR:&3LI6,NV?%G(hDwvUyb?|w7!Ar1rLGi2z7", "lpR%_uf+$XbHSXW0Jni3%T%ZwiXl16e|QCx%X#.R#2%", "x>9QULy[HUwN};", ">g#[cW[0S0%b43i*@U2HiZ=q", "oA)V|R<[dz/CREQcAO", "`S^xdEm[S08]b$Mn!%2G|VU8MU,^U/4&:|MlmyYz;)&#Q7H", '0XNQ$+^v^v"td7{0W#3Hem<[HUA^<6z', "U&o3_`evZUdC7?fpaC{QUgmzA0[%tgu*PR3Fin/[:&", "UGaVdD*IZ?P.fYR6kUEFm`Hd9x$1)XO*", "{lZAk`KN~i.EH|!&`Vl]?DkRA%/`V.W/alvH", "7g]GXhO", '7X|GKy"DIbrUi_8NCpAQRYf+X>StO', "3%f80eC0D(O%j", "(%#@ZTr*gU<Av7?", "eD/7m~G`&X|oTEBR>x$xA,/1Q>#iS7z6e6_Q@", "Glh3j5o8j>nHj", "FAn]uRPr`0atczN&&A][&hI+kEp&c/07a.%o{Vnj$i;S(7}ILy(FZ2D8^2R", 'C6CQG%lW2zo]tYD@jD=oHF9D!i1"]7l/vDj', "6}aV+Bz/e0@Ttg{elgNtH.3cQ>2>z*,Naypl,nkv`z7", "m}>Tni*dX!.?x$$6F.iVCLkRj>q}ThIcGg619~gFH?c&6;9}_(+F`5Hr4r", "iE`h&eQ>E&f2aXI8Ml%]MS<2Uv|[;B#c", '#."6_]/2mZS3,EldM.P]feO', "Z.t]M15jSx;|YTZ*@h83", "!#;FQN$=5vL2[~{6]AATu%2w|0oW0XpRAA.76]3dlz^>Eev", "LyI]_DL8D#KtAWx", "7=jQwnj2M(OkACKMCgolM^ENFUrpE?a$2Dr13gEj&!bH_`>@hO", '(ij%WL+Z)2D+yTu*7g[udhk>F<]*F5Y7%})%QwFZCD5"Cezn7{tG~ZO', "bve@$*!v`)`t0?@NJ?3H7NXM>D@#$Xj*a<}AUT=>)gr7u3", ",%sl)nad,ZdoVdf8vYyF(", "9y;FCLf+QDxTXC", 'ugG%AZRRwr+VJWe/uD]tgZ2[M?UE(h16z{#+4nwj"g#?~48NTUSHS2Mj', "SCw3H5gITz#=F`c6Ix(8.A@+3DUVt*upPpE8Yt,^&XMoA?:eWA/Qwix2<(", 'Z%%+AnF=:#M^C6U&],^x2nBvmZ1^9W|G4pt[*1y0M#_"AZ2MDO', "hCyob93W]#07e/cGRhp3b`Vj", "c#`]D=3IsZP#,77c<j", "x|oV_5FR;0O7]XIpn.9Q{A#>w,e@7_>@8}z[(Rr+wi7AREZ@7%/At]#q", "w}/kDTb`r(Q]~?88b%#[", "E#r1M,+q", "TA*[{%y0.iiVO", "u|vFV5j/*)i/BhOp!SP]c|a+rU!!TE78F?cQ_#I>i>]Y96fc{|C", "|F`G{A3>:bz1Hq", 'm?cT"FO', "S%lxk`KL_gyH#5W>!GR%/kj5Yxj7bg?6JVrk6", "(DGYyijzvEeC<_,}#V(H>`&z!i?|<q`IF<uAjJ,IezzSKCz7tGL+)nSFk,c", "sETlO*A1=>$U16UpXv<TgtA1y2e]_/x", "[igo`Tg=%)/(!5@N~GQlb9L8*0h^]Cu*nUZ2kF_}{(hg.wwnc&iYr5O", 'Kn}7l*[2qg~]T3ZpvFq7<eMND&">:9Ic4&j%WgpwXic`g*Qd%62H', "BEjQ>#<5#>z1OC.7NgRV`o)dYxNHi_X66}%o{1b[.!WttT}IM(e@+iiATZo", "o#<TCoH*iiPLb.q&>>C", "exSHfmN0v&316~SGeUfAMwp8ZE3p9?7@&x=GV#N[#<PAj", "=lRliZ(qUgAb=43Ie8WhgZ|1pz_8Z4C>cA;G7wtj<#6dvXknUO", ",%0FqJsM,Uq4tT^7eD,%&", "=AZ2@9~>(xgtb;", 'olgF3omj/Z"@gX.7{vZrv.[1"xZWI4PMZSsr^9O', "[ix%,B(r)v~#2$ZMF&M1HekRf&:`G6KM4Go3t`H>W)~Va3VG?6[uto;j", 'U#|++ZBF.>~d~zn>}FmFeY,>$b_"O', "xRk[x.O", "6(x%32ywkEY<}|V/Gp+2QR81/U_,x.gNER_rcY0N*Dz}9q7@9c9tt]m8GgTtj", "9Ek]q.lc1UQ`NeENliUr", "]yEHy4$dXg<Cl47&764G}R;2!iU?!z$(;FZQ#T{m$>Z", "$g^xYigq&>", "bADrl**I.!3_c/h>s#<8HF!dR(/(4*}>&A9;@eE8ugf~QEl", "_G[ujBl)=>5Y9ec6[{Ar^omz(zqk$XRGaO", "0in+e^]d>xaF2/uc", 'FS&7l2j/2)`iuT`d;%rln4%+l05>"e/pE6L]y^u5F(t=W`&7~RdIGVQq', "Kyex*%,F;06", "kl&%&9Yjg&z1.3", "j%2+$*^+;HY`J`)dmy=]iF7[2z.Nt*/8@6C", "o({THJ$qoZ)!=/Z@anTlUB=R{Et3&*9M2O", "K(7TySo1xUf8p~8pdhk[+_**3", "M#&T@9|DwbZ,`*U|7x/lKh/[L>CznWE8i#|@L]M0g?{dj", "IFP@uY78Y>Y`_`U|v=kh;53>=!0T;;O|?R]~~,;2gU`Qmg*>FpE8YSO", "#VTl(ksM:U[zvnA}iE8GEZM[QgkW~W+}l{9rU5/w|0;Lj", "Z%{Hw4KM#iv1^CT/_W_A8RzzjivTahPM{UhVGE&z3D%/!`.n:lnx#nO", "XiyG~Sc>Ho8UTCi8f<kh3*_+dUPGx*78rNnVE}yDE?#Y.90}BUMAqJow[", "b6w@h*O", "?hfQJh^F42q}3CjcZppxGh_ZCD5;/3[|4#3;ewG8D&D,H|GpG=f8ro_dt<", "`A&kEA;20x=Vp?wR3{#+s]/1dZJX.7@pNS,Vg}owdUT^Y$|/cAzHe^O", "VU]GGNfdnzU,dhm7{v}AEA]++0b_tT:e78bo.AO", "!C`o3T^ve01^9qyeZhMIf]pwFE`W!?)df.+[LFZZ=E)@v7h/s.=[v#Rq", "gC$u:Ax2dUz1ggmNw6C8k~p2O!77VT6*~%p3", "cvY7CTcdir", "vR=+3Fmzg?1WO", "rYr1>58N6#>#0~:ne.,VtynNFUlSEC`>Ng9~b]xz)g{^9wa@U&$l", "GDGxt`c>b)L2#`^n&6YAkoj5.>Dtg7P}@pJ+{,O", ";6/1W}cRcU9tq_Wd2DZALeEjM(l|!zeG@j", "ADolKe>r(x?SK?&6/Rd%z.MjIE*b<?|0*C>Q(`@qYgw?]E8&1|>1>", "e<q0py5V", "i38q$2Dr", "P4G1/,sr", "5]w`w", "yi=vqUb,", "{Uu`*s<,", "Gv7JM", "{Uu`:jg,", "Sga?_", "M@]J0is=", "pK&cjj>=", "xq=m^K*F", "Q6.t$&BH", "/,cW$<aF", "a/&GL0ZH", "anxW", "ziyz%3lJza", "zi3T|Hb,", "z@kJ", "trGA4bi,", "z@m?"]), Sm(sh = function(...ee) {
      Sm(ee[dm[12]] = dm[1], ee[dm[5]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ee[-dm[13]] = dm[18], ee[dm[14]] = []);
      try {
        Sm(ee[-dm[13]] = Object, ee[dm[14]][dm[27]]("".__proto__.constructor.name))
      } catch (Xm) {}
      ee: for (ee[dm[15]] = dm[1]; ee[dm[15]] < ee[dm[5]][dm[12]]; ee[dm[15]]++) try {
        for (ee[-dm[13]] = ee[dm[5]][ee[dm[15]]](), ee[dm[16]] = dm[1]; ee[dm[16]] < ee[dm[14]][dm[12]]; ee[dm[16]]++)
          if (typeof ee[-dm[13]][ee[dm[14]][ee[dm[16]]]] === dm[17]) continue ee;
        return ee[-dm[13]]
      } catch (Xm) {}
      return ee[-dm[13]] || this
    }() || {}, Qh = sh.TextDecoder, xh = sh.Uint8Array, Rh = sh[dm[56]], Lh = sh.String || String, mh = sh.Array || Array, hh = function(...ee) {
      return Sm(ee[dm[12]] = dm[1], ee[dm[25]] = new mh(dm[67]), ee[-dm[28]] = Lh[dm[24]] || Lh.fromCharCode, ee[dm[19]] = []),
        function(...Pe) {
          for (Sm(Pe[dm[12]] = dm[2], Pe[dm[21]] = dm[18], Pe[dm[20]] = dm[18], Pe[dm[19]] = Pe[dm[1]][dm[12]], ee[dm[19]][dm[12]] = dm[1]), Pe[dm[15]] = dm[1]; Pe[dm[15]] < Pe[dm[19]];) Sm(Pe[dm[20]] = Pe[dm[1]][Pe[dm[15]]++], Pe[dm[20]] <= dm[66] ? Pe[dm[21]] = Pe[dm[20]] : Pe[dm[20]] <= dm[14] ? Pe[dm[21]] = (Pe[dm[20]] & dm[60]) << dm[23] | Pe[dm[1]][Pe[dm[15]]++] & dm[22] : Pe[dm[20]] <= 239 ? Pe[dm[21]] = (15 & Pe[dm[20]]) << dm[26] | (Pe[dm[1]][Pe[dm[15]]++] & dm[22]) << dm[23] | Pe[dm[1]][Pe[dm[15]]++] & dm[22] : Lh[dm[24]] ? Pe[dm[21]] = (Pe[dm[20]] & dm[7]) << dm[25] | (Pe[dm[1]][Pe[dm[15]]++] & dm[22]) << dm[26] | (Pe[dm[1]][Pe[dm[15]]++] & dm[22]) << dm[23] | Pe[dm[1]][Pe[dm[15]]++] & dm[22] : (Pe[dm[21]] = dm[22], Pe[dm[15]] += dm[4]), ee[dm[19]][dm[27]](ee[dm[25]][Pe[dm[21]]] || (ee[dm[25]][Pe[dm[21]]] = ee[-dm[28]](Pe[dm[21]]))));
          return ee[dm[19]].join("")
        }
    }()), (() => {
      function ee(...ee) {
        return ee[dm[12]] = dm[2], typeof Hm[ee[dm[1]]] === dm[17] ? Hm[ee[dm[1]]] = function(...ee) {
          for (Sm(ee[dm[12]] = dm[2], ee[dm[2]] = 'myrQjUbVIPThDlnoHJGAsEYBfLpXCFqkiWOcNRtvK~MgZ|4Sewa1d)^<}>z6&:$u_@.+0#%,2`3x7!;(58{*="?[]/9', ee[dm[0]] = "" + (ee[dm[1]] || ""), ee[dm[4]] = ee[dm[0]].length, ee[dm[37]] = [], ee[dm[16]] = dm[1], ee[dm[45]] = dm[1], ee[dm[44]] = -dm[2]), ee[dm[3]] = dm[1]; ee[dm[3]] < ee[dm[4]]; ee[dm[3]]++)
            if (ee[dm[6]] = ee[dm[2]].indexOf(ee[dm[0]][ee[dm[3]]]), ee[dm[6]] !== -dm[2])
              if (ee[dm[44]] < dm[1]) ee[dm[44]] = ee[dm[6]];
              else {
                Sm(ee[dm[44]] += ee[dm[6]] * dm[31], ee[dm[16]] |= ee[dm[44]] << ee[dm[45]], ee[dm[45]] += (ee[dm[44]] & dm[33]) > dm[34] ? dm[35] : dm[36]);
                do {
                  Sm(ee[dm[37]].push(ee[dm[16]] & dm[11]), ee[dm[16]] >>= dm[3], ee[dm[45]] -= dm[3])
                } while (ee[dm[45]] > dm[7]);
                ee[dm[44]] = -dm[2]
              } return ee[dm[44]] > -dm[2] && ee[dm[37]].push((ee[dm[16]] | ee[dm[44]] << ee[dm[45]]) & dm[11]), Vm(ee[dm[37]])
        }(Xm[ee[dm[1]]]) : Hm[ee[dm[1]]]
      }
      ee(111) in Fm && function() {
        var ee = function(...ee) {
          if (Sm(ee[dm[12]] = dm[2], ee[dm[46]] = ee[dm[1]].length), ee[dm[46]] < dm[38]) return dm[1];
          if (Sm(ee[-dm[47]] = Math.max(...ee[dm[1]]), ee[dm[4]] = Math.min(...ee[dm[1]])), ee[-dm[47]] === ee[dm[4]]) return dm[1];
          for (Sm(ee[-dm[39]] = Array(ee[dm[46]] - dm[2]).fill(Number.MAX_SAFE_INTEGER), ee[dm[40]] = Array(ee[dm[46]] - dm[2]).fill(Number.MIN_SAFE_INTEGER), ee[dm[48]] = Math.ceil((ee[-dm[47]] - ee[dm[4]]) / (ee[dm[46]] - dm[2])), ee[dm[44]] = dm[1]), ee[dm[3]] = dm[1]; ee[dm[3]] < ee[dm[46]]; ee[dm[3]]++) ee[dm[1]][ee[dm[3]]] !== ee[dm[4]] && ee[dm[1]][ee[dm[3]]] !== ee[-dm[47]] && Sm(ee[dm[44]] = Math.floor((ee[dm[1]][ee[dm[3]]] - ee[dm[4]]) / ee[dm[48]]), ee[-dm[39]][ee[dm[44]]] = Math.min(ee[-dm[39]][ee[dm[44]]], ee[dm[1]][ee[dm[3]]]), ee[dm[40]][ee[dm[44]]] = Math.max(ee[dm[40]][ee[dm[44]]], ee[dm[1]][ee[dm[3]]]));
          for (Sm(ee[dm[50]] = Number.MIN_SAFE_INTEGER, ee[dm[51]] = ee[dm[4]]), ee[dm[49]] = dm[1]; ee[dm[49]] < ee[dm[46]] - dm[2]; ee[dm[49]]++) ee[-dm[39]][ee[dm[49]]] === Number.MAX_SAFE_INTEGER && ee[dm[40]][ee[dm[49]]] === Number.MIN_SAFE_INTEGER || Sm(ee[dm[50]] = Math.max(ee[dm[50]], ee[-dm[39]][ee[dm[49]]] - ee[dm[51]]), ee[dm[51]] = ee[dm[40]][ee[dm[49]]]);
          return ee[dm[50]] = Math.max(ee[dm[50]], ee[-dm[47]] - ee[dm[51]]), ee[dm[50]]
        };
        console.log(ee)
      }(), um = Pe => {
        function Ne(ee) {
          return typeof Hm[ee] === dm[17] ? Hm[ee] = function(...ee) {
            for (Sm(ee[dm[12]] = dm[2], ee[-dm[38]] = '1=,Fe0BPJT?flmy@R!6.ga<+N^_wqM$z`O|"o{/h%QLp9Ib>&c(]Gjvs)KW8i~r;24:ud5DUX}Yk*AH[3ZS7E#VtxCn', ee[dm[38]] = "" + (ee[dm[1]] || ""), ee[dm[52]] = ee[dm[38]].length, ee[dm[37]] = [], ee[dm[40]] = dm[1], ee[dm[23]] = dm[1], ee[-dm[53]] = -dm[2]), ee[dm[3]] = dm[1]; ee[dm[3]] < ee[dm[52]]; ee[dm[3]]++)
              if (ee[dm[50]] = ee[-dm[38]].indexOf(ee[dm[38]][ee[dm[3]]]), ee[dm[50]] !== -dm[2])
                if (ee[-dm[53]] < dm[1]) ee[-dm[53]] = ee[dm[50]];
                else {
                  Sm(ee[-dm[53]] += ee[dm[50]] * dm[31], ee[dm[40]] |= ee[-dm[53]] << ee[dm[23]], ee[dm[23]] += (ee[-dm[53]] & dm[33]) > dm[34] ? dm[35] : dm[36]);
                  do {
                    Sm(ee[dm[37]].push(ee[dm[40]] & dm[11]), ee[dm[40]] >>= dm[3], ee[dm[23]] -= dm[3])
                  } while (ee[dm[23]] > dm[7]);
                  ee[-dm[53]] = -dm[2]
                } return ee[-dm[53]] > -dm[2] && ee[dm[37]].push((ee[dm[40]] | ee[-dm[53]] << ee[dm[23]]) & dm[11]), Vm(ee[dm[37]])
          }(Xm[ee]) : Hm[ee]
        }
        ee(112) in Fm && function(...ee) {
          Sm(ee[dm[12]] = dm[1], ee[dm[5]] = function(...ee) {
            for (Sm(ee[dm[12]] = dm[2], ee[dm[5]] = ee[dm[1]].length, ee[dm[38]] = [], ee[-dm[55]] = dm[1], ee[dm[15]] = dm[1], ee[dm[1]].sort(((ee, Pe) => ee - Pe))), ee[dm[54]] = dm[1]; ee[dm[54]] < ee[dm[5]]; ee[dm[54]]++)
              if (!(ee[dm[54]] > dm[1] && ee[dm[1]][ee[dm[54]]] === ee[dm[1]][ee[dm[54]] - dm[2]]))
                for (Sm(ee[-dm[55]] = ee[dm[54]] + dm[2], ee[dm[15]] = ee[dm[5]] - dm[2]); ee[-dm[55]] < ee[dm[15]];)
                  if (ee[dm[1]][ee[dm[54]]] + ee[dm[1]][ee[-dm[55]]] + ee[dm[1]][ee[dm[15]]] < dm[1]) ee[-dm[55]]++;
                  else if (ee[dm[1]][ee[dm[54]]] + ee[dm[1]][ee[-dm[55]]] + ee[dm[1]][ee[dm[15]]] > dm[1]) ee[dm[15]]--;
            else {
              for (ee[dm[38]].push([ee[dm[1]][ee[dm[54]]], ee[dm[1]][ee[-dm[55]]], ee[dm[1]][ee[dm[15]]]]); ee[-dm[55]] < ee[dm[15]] && ee[dm[1]][ee[-dm[55]]] === ee[dm[1]][ee[-dm[55]] + dm[2]];) ee[-dm[55]]++;
              for (; ee[-dm[55]] < ee[dm[15]] && ee[dm[1]][ee[dm[15]]] === ee[dm[1]][ee[dm[15]] - dm[2]];) ee[dm[15]]--;
              Sm(ee[-dm[55]]++, ee[dm[15]]--)
            }
            return ee[dm[38]]
          }, console.log(ee[dm[5]]))
        }();
        const Me = OR[dm[56]][Ne(dm[13])](Pe[Ne(dm[64])], Pe[Ne(dm[65]) + Ne(dm[8])], Pe[Ne(dm[57]) + Ne(dm[58])]),
          qe = Me[Ne(dm[57]) + Ne(dm[58])] >= dm[37] ? Me[Ne(119) + Ne(120)](dm[1]) : dm[59];
        if (qe === dm[59] || !(0, hm[dm[49]])(qe)) {
          function le(...ee) {
            for (Sm(ee[dm[12]] = dm[2], ee[dm[60]] = 'JFHerRpVWGfyhDIn5v`YB:jX1!OAdgiatwL.CE2[UP$uT,Z)o>scKSmk]QN}/bM;+q876~#={<zx3*04&?_%9(^@|"l', ee[-dm[61]] = "" + (ee[dm[1]] || ""), ee[dm[34]] = ee[-dm[61]].length, ee[dm[37]] = [], ee[dm[16]] = dm[1], ee[dm[23]] = dm[1], ee[dm[44]] = -dm[2]), ee[-dm[62]] = dm[1]; ee[-dm[62]] < ee[dm[34]]; ee[-dm[62]]++)
              if (ee[dm[50]] = ee[dm[60]].indexOf(ee[-dm[61]][ee[-dm[62]]]), ee[dm[50]] !== -dm[2])
                if (ee[dm[44]] < dm[1]) ee[dm[44]] = ee[dm[50]];
                else {
                  Sm(ee[dm[44]] += ee[dm[50]] * dm[31], ee[dm[16]] |= ee[dm[44]] << ee[dm[23]], ee[dm[23]] += (ee[dm[44]] & dm[33]) > dm[34] ? dm[35] : dm[36]);
                  do {
                    Sm(ee[dm[37]].push(ee[dm[16]] & dm[11]), ee[dm[16]] >>= dm[3], ee[dm[23]] -= dm[3])
                  } while (ee[dm[23]] > dm[7]);
                  ee[dm[44]] = -dm[2]
                } return ee[dm[44]] > -dm[2] && ee[dm[37]].push((ee[dm[16]] | ee[dm[44]] << ee[dm[23]]) & dm[11]), Vm(ee[dm[37]])
          }

          function se(...ee) {
            return ee[dm[12]] = dm[2], typeof Hm[ee[dm[1]]] === dm[17] ? Hm[ee[dm[1]]] = le(Xm[ee[dm[1]]]) : Hm[ee[dm[1]]]
          }

          function Qe(...ee) {
            ee[dm[12]] = dm[1]
          }
          return se(121) + "A" in Fm && Qe(), {
            [se(124) + se(125)]: !1,
            [dm[68]]: qe
          }
        }
        const ye = Me[Ne(126)](dm[37]),
          Ye = OL(qe) ? aL(qe, ye) : ye,
          te = OR[dm[56]][Ne(dm[13])](Ye[Ne(dm[64])], Ye[Ne(dm[65]) + Ne(dm[8])], Ye[Ne(dm[57]) + Ne(dm[58])]);
        return {
          [Ne(dm[66]) + Ne(dm[67])]: !0,
          [dm[68]]: qe,
          [Ne(129) + Ne(130)]: te
        }
      }
    })();
    class jm extends Error {
      constructor(ee) {
        super(`Unsupported recording format: header ${null!==ee&&void 0!==ee?ee:"missing"}, reading v${hm.d.join(", v")}`), this.older = void 0, this.older = (0, hm.h)(ee)
      }
    }
    const Km = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      zm = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      Wm = ["itemName", "amount", "position", "size", "attributes"],
      km = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      Dm = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "jR", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems"],
      Jm = ["selectedSlotIndex", "slots"],
      pm = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function Am(ee) {
      return OR.Jx.from(Uint8Array.from(ee))
    }

    function nm(ee) {
      return Array.from(ee)
    }

    function Um(ee, Pe) {
      return {
        [ee]: {
          x: Pe
        }
      }
    }

    function wm(ee) {
      if (null === ee || "object" !== typeof ee || Array.isArray(ee)) return ee;
      const Pe = Object.keys(ee);
      if (1 !== Pe.length) return ee;
      const Ne = ee[Pe[0]];
      return null !== Ne && "object" === typeof Ne && !Array.isArray(Ne) && "x" in Ne ? Ne.x : ee
    }

    function Em(ee, Pe) {
      return void 0 === Pe ? null : bR.has(ee) ? null === Pe ? null : JSON.stringify(Pe) : Pe
    }

    function Tm(ee, Pe) {
      return null === Pe && bR.has(ee) ? null : "string" === typeof Pe && bR.has(ee) ? JSON.parse(Pe) : Pe
    }

    function om(ee, Pe, Ne) {
      return (0, LP.B)(Ne) ? null : Um(ee, Em(Pe, Ne))
    }

    function gm(ee, Pe) {
      return (0, LP.B)(Pe) ? null : Tm(ee, wm(Pe))
    }

    function Gm(ee) {
      const Pe = {};
      for (const Ne in ee) {
        const Me = ee[Ne];
        Pe[Ne] = void 0 === Me ? null : Me
      }
      return Pe
    }

    function rm(ee) {
      const Pe = {};
      for (const Ne in ee) {
        const Me = ee[Ne];
        null !== Me && void 0 !== Me && (Pe[Ne] = Me)
      }
      return Pe
    }

    function Bm(ee, Pe) {
      return Object.prototype.hasOwnProperty.call(ee, Pe)
    }

    function Cm(ee, Pe) {
      const Ne = {};
      for (const Me in ee) {
        const qe = ee[Me];
        Ne[Me] = Pe(qe)
      }
      return Ne
    }

    function fm(ee, Pe, Ne) {
      const Me = [];
      for (let qe = 0; qe < Pe.length; qe++) {
        const ye = Pe[qe];
        Bm(ee, ye) && Me.push({
          i: qe,
          v: Ne(ye, ee[ye])
        })
      }
      return Me
    }

    function Im(ee, Pe, Ne) {
      const Me = {};
      for (const qe of ee) {
        const ee = Pe[qe.i];
        void 0 !== ee ? Me[ee] = Ne(ee, qe.v) : console.error(`Unknown Partial field index ${qe.i}`)
      }
      return Me
    }

    function im(ee, Pe) {
      return (0, LP.B)(Pe) ? null : "jR" === ee ? function(ee) {
        return Um(yL, fm(ee, km, ((ee, Pe) => om(jL[ee], ee, Pe))))
      }(Pe) : om(ZL[ee], ee, Pe)
    }

    function Om(ee, Pe) {
      return (0, LP.B)(Pe) ? null : "jR" === ee ? function(ee) {
        return (0, LP.B)(ee) ? null : Im(ee, km, gm)
      }(wm(Pe)) : gm(ee, Pe)
    }

    function cm(ee) {
      const {
        type: Pe,
        ...Ne
      } = ee, Me = {};
      for (const Ye in Ne) {
        const ee = Ne[Ye];
        Me[Ye] = Em(Ye, ee)
      }
      if ("chunkAdded" === Pe || "chunkRemoved" === Pe) Me.rle = Am(Me.rle);
      else if ("playSound" === Pe) {
        const ee = Me.Se;
        Me.Se = (0, LP.B)(ee) ? null : Gm(ee)
      } else if ("customKillfeed" === Pe) {
        var qe, ye;
        Me.killer = Gm(null !== (qe = Me.killer) && void 0 !== qe ? qe : {}), Me.victim = Gm(null !== (ye = Me.victim) && void 0 !== ye ? ye : {})
      }
      return {
        [Pe]: Me
      }
    }

    function am(ee) {
      const Pe = Object.keys(ee)[0],
        Ne = ee[Pe],
        Me = {};
      for (const Ye in Ne) {
        const ee = Ne[Ye];
        Me[Ye] = Tm(Ye, ee)
      }
      if ("chunkAdded" === Pe || "chunkRemoved" === Pe) Me.rle = nm(Me.rle);
      else if ("playSound" === Pe) {
        const ee = Me.Se;
        Me.Se = (0, LP.B)(ee) ? null : rm(ee)
      } else if ("customKillfeed" === Pe) {
        var qe, ye;
        Me.killer = rm(null !== (qe = Me.killer) && void 0 !== qe ? qe : {}), Me.victim = rm(null !== (ye = Me.victim) && void 0 !== ye ? ye : {})
      } else "animateEntity" === Pe && function(ee) {
        const Pe = null === ee || void 0 === ee ? void 0 : ee.By;
        if ((0, LP.B)(Pe)) return;
        for (const Ne in Pe) Pe[Ne].scale ??= []
      }(Me.animationScript);
      return {
        type: Pe,
        ...Me
      }
    }

    function bm(ee) {
      var Pe, Ne;
      return (0, LP.B)(ee) ? null : {
        name: ee.name,
        amount: null !== (Pe = ee.amount) && void 0 !== Pe ? Pe : null,
        attributes: JSON.stringify(null !== (Ne = ee.attributes) && void 0 !== Ne ? Ne : {})
      }
    }

    function eh(ee) {
      if ((0, LP.B)(ee)) return null;
      const Pe = ee;
      return {
        name: Pe.name,
        amount: Pe.amount,
        attributes: JSON.parse(Pe.attributes)
      }
    }

    function Ph(ee) {
      if ((0, LP.B)(ee)) return null;
      const Pe = Array.isArray(ee.slots),
        Ne = fm(ee, Jm, ((ee, Pe) => {
          if ((0, LP.B)(Pe)) return null;
          if ("slots" === ee) {
            const ee = Array.isArray(Pe) ? function(ee) {
              const Pe = {};
              for (let Ne = 0; Ne < ee.length; Ne++) Pe[Ne] = ee[Ne];
              return Pe
            }(Pe) : Pe;
            return Um(XL, function(ee) {
              const Pe = {};
              for (const Ne in ee) {
                const Me = ee[Ne];
                Pe[Ne] = bm(Me)
              }
              return Pe
            }(ee))
          }
          return Um(HL, Pe)
        }));
      return {
        fullSlotsArray: Pe,
        entries: Ne
      }
    }

    function Nh(ee) {
      if ((0, LP.B)(ee)) return;
      const Pe = ee.fullSlotsArray;
      return Im(ee.entries, Jm, ((ee, Ne) => {
        if ((0, LP.B)(Ne)) return null;
        if ("slots" === ee) {
          const ee = function(ee) {
            const Pe = {};
            for (const Ne in ee) {
              const Me = ee[Ne];
              Pe[Number(Ne)] = eh(Me)
            }
            return Pe
          }(wm(Ne));
          return Pe ? function(ee) {
            const Pe = [];
            for (let Ne = 0; Ne < LP.j; Ne++) Pe.push(Ne in ee ? ee[Ne] : null);
            return Pe
          }(ee) : ee
        }
        return wm(Ne)
      }))
    }

    function Mh(ee) {
      return {
        entities: Cm(ee.entities, (ee => fm(ee, Dm, im))),
        items: Cm(ee.items, (ee => fm(ee, Wm, ((ee, Pe) => om(KL[ee], ee, Pe))))),
        camera: ee.camera,
        hotbar: Ph(ee.hotbar),
        playerHud: (0, LP.B)(ee.playerHud) ? null : fm(ee.playerHud, pm, ((ee, Pe) => (0, LP.B)(Pe) ? null : function(ee, Pe) {
          return {
            [ee]: Pe
          }
        }("double", Pe))),
        effects: (0, LP.B)(ee.effects) ? null : Zm(ee.effects),
        uiElements: fm(ee.uiElements, Km, ((ee, Pe) => (0, LP.B)(Pe) ? null : JSON.stringify(Pe))),
        environment: fm(ee.environment, zm, ((ee, Pe) => om(zL[ee], ee, Pe))),
        structuralEvents: ee.structuralEvents.map(cm),
        ephemeralEvents: ee.ephemeralEvents.map(cm)
      }
    }

    function qh(ee) {
      var Pe;
      const Ne = {
          entities: Cm(ee.entities, (ee => {
            const Pe = Im(ee, Dm, Om),
              Ne = Pe.type ? (0, iR.u)(Pe.type) : null;
            return Ne && (Pe.type = "Mesh", Pe.meshKind = Ne.meshKind, Pe.meshOpts = Ne.meshOpts), Pe
          })),
          items: Cm(ee.items, (ee => Im(ee, Wm, gm))),
          camera: {
            ...ee.camera,
            charging: null !== (Pe = ee.camera.charging) && void 0 !== Pe && Pe
          },
          uiElements: Im(ee.uiElements, Km, ((ee, Pe) => "string" === typeof Pe ? JSON.parse(Pe) : Pe)),
          environment: Im(ee.environment, zm, gm),
          structuralEvents: ee.structuralEvents.map((ee => {
            const Pe = am(ee);
            return "KR" === Pe.type ? (Pe.fromBlockData ??= null, Pe.toBlockData ??= null) : "chunkAdded" !== Pe.type && "chunkRemoved" !== Pe.type || (Pe.sharedBlockData ??= []), Pe
          })),
          ephemeralEvents: ee.ephemeralEvents.map((ee => am(ee)))
        },
        Me = Nh(ee.hotbar);
      return void 0 !== Me && (Ne.hotbar = Me), (0, LP.B)(ee.playerHud) || (Ne.playerHud = Im(ee.playerHud, pm, ((ee, Pe) => (0, LP.B)(Pe) ? null : function(ee) {
        if (null === ee || "object" !== typeof ee || Array.isArray(ee)) return ee;
        const Pe = Object.keys(ee);
        return 1 !== Pe.length || "int" !== Pe[0] && "double" !== Pe[0] ? ee : ee[Pe[0]]
      }(Pe)))), (0, LP.B)(ee.effects) || (Ne.effects = function(ee) {
        const Pe = {};
        for (const ye of ee) {
          var Ne, Me, qe;
          Pe[ye.FM] || (Pe[ye.FM] = {}), Pe[ye.FM][ye.name] = {
            icon: ye.icon,
            level: ye.level,
            displayName: null !== (Ne = ye.displayName) && void 0 !== Ne ? Ne : null,
            endTick: null !== (Me = ye.endTick) && void 0 !== Me ? Me : null,
            showInNametag: null === (qe = ye.showInNametag) || void 0 === qe || qe
          }
        }
        return Pe
      }(ee.effects)), Ne
    }
    let yh, Yh;
    var th, lh, sh, Qh, xh, Rh, Lh, mh, hh;
    const uh = ["b", 0, 1, 8, 3, "a", 9, 224, 5, "f", 4, 255, "length", "c", "d", 68, "undefined", void 0, 2, 23, 112, 63, 6, "fromCodePoint", 7, 12, "push", 154, 33554432, 67108864, 91, 8191, 88, 13, 14, 85, 222, 185, 166, 81, 157, "i", "g", "e", 177, 80, 79, 201, 203, 204, 132, 101, 146, 84, 40, 111, 219, 47, "h", 151, 100, 175, !1, 125, 152, 241, "Jx", 172, 147, 52, 53, 127, null, 128, "version"];

    function Hh(...ee) {
      return ee[uh[12]] = uh[2], typeof Qh !== uh[16] && Qh ? (new Qh).decode(new xh(ee[uh[1]])) : typeof Rh !== uh[16] && Rh ? Rh.from(ee[uh[1]]).toString("utf-8") : hh(ee[uh[1]])
    }

    function Xh() {}

    function dh() {
      dh = function() {}
    }
    dh(th = {}, lh = ['$72HLEChS~!0neWzGP<58byIGg2x`S9e>&A>/qiX0~d/`K417Dk"]ZsnWHv', "{,*WZGRT_FRRXPLe><CKR/2wSf", "6uP)>cnx7X@W{&{&h71WY<`k1Rg7q<AFc[.W+;&O0mcxgb,;M3J!{d%", "z(Fe?<lxcokWcqrI4Cx(1YLVZ7&B_ZwzSPqBt!%", ";RCYAw!FG9}5?E0nNCz)rb(;{+H/o?N1>%", "C&s$bZJZX9C(<?S&qRhBm*xagC]}C@AOlC!/G.`p|C", "gh&e_vG1FR,,8+RvR&87tzPZ|_pUmS],7iBY_*.kEm+{=S0|$h6[_aItQD<10", "!gtWRkMqjT0!e]3n`~n5A_yj~y~TS?xvs0", "(&FezxBcF~{#f+.n),/Hbd/n/D55g]8s+fL[f", "27|h+/EIqXcJ2y:1..[Rx_YV.MGqC;!&l>A><*+t{F", "zfI>B<!nq79eoeC&17A", "ew!bZm}>lth{gj@C7(/d3jHhcMS?7P[C3ic$7PBp.R", 'J`$wW<[h{H;{r;d$?&=7.<htOTa_fb"ih`o5;j:I&D<u0', ")7#5]zAO6MtY,]OOzPthqZ{h4`!pSbyhJ.W&R<*fg`W~UzB", "%L<R7H(;+f}xx1?C$&kb&", "K(Y3xE%", "J`;BaT^t[+[K2<1C}_?", 'gai(I"%|`RXgAJJh*GKRt!&2hFbs<?', "E|WV/din4`Zg6*F`p1J(Wd9;jL$n:~I[V3Ou!Z8aXg!;?d7,", "89}W+Z<FuRx}%*.[Xba/^PW0", 'uTv$oK6MGyqJ*1rIq.|>4jIrHM)9ZnBJ#./dHH+qF~_"nek,Lh![7c%', "[(=O)W+Mlm1LzMNsky]>$E=T5DWu%bcJ", "_5^KdcTU676{|]v[Vuj$J!~xu7xpf+gzATyB2Txai`fM0", "PmO51!)Mm`", 'rJm>n27XfDuP0<ai`b7"j"b>FRp?5ue|KG.We1YM]t8ha"1Ph~p7?ktME~}10', 'O.JY?kj0[~PLquWvrD!"NzLV>mJe7@zn.$0O#~/ad+W~ez;FN_c"5myU6', "s..W%k0tJ9/hUd`$a^j5=yehu", "WPBYg)/F$LOKIP:hI^6wF!ia>ROqx+n|8|@)yW=h!yP", 'T<whcH3OQC*J0S8,Of<5WqWhZ+J)(@<eA"*[gE%', "*y(/G.ImB)AY;y`i,i$B", "PbM[}_qV6", '"m13|"f23m={DMvn*Df[k!OOIXpU[&EI?mHu', ":H+/i#jM>mP5|cf", "EJ%7fwwi6X@V>zh;<?<(XH_AJ_$,9Z[O", "iD`W~vJYu", "%T3OTH5M59rp~e*,pTc2JzL1dm_0+9VPR0", "/C}HgE:m;mi2x+VPGD/dq)D1=+c~L~&$%uS7M", "Jin=%{z2(BB.*1>,x$ehx)}1gD;{L@1[Q[()EG(na+KgBPH12<$))>!,zo>", "4?1KIxmMsXq5f~],u~mp%k%", "x(d3T{@1g`Hl+AvJ8<j/oa0tBDDaij=Pt0", "{>den!=j~gA]EA", "2bf[xmU0", '&wj"AK%', 'Y>9)i"iAYpjC,J4$v<c)u;WI()TuqKs,67[(K/JIm9dF]J7i2D?h~KbM]R', "kJvuUb(2:_?AY&|tVb(RZ/gt]fcLdMbP!_)$p~IV3FiCkq&|TC.HGWGtu", 'o<"eP.bV%lcu.+Q&,m?', "bCcVy,waltO`C<i[qP!2{qtZhy5#_Z<efu{2/;LI!+QyY9d,N%", "Wy=OJ2po^y[C:~n|&,]pE_&w1m7", "Ev@B!dA;zttn>z}Je0", '.?bR,7b>Lt$K<<jv9T3el<8a^ypD19c[1P{u!qVqSF.Ww"(', "Iis$359pUM2qSK/zdb*&K~%", "Q^FKy{caWpXg+]S&8G0", "/P~Wz]+V?mg>S?Mvoyw3o~<Fy9.cQu", "D.Yd@X&;tReMfbF`Jwj5//Ap6", "F~iOR~,2R9{~ij>,fuPw@,%O}~d5Ubp", "s&eW^c+HhL,_n?%hj7}&Gx!kR)K3E&~UN$4R?,/f3L$B^zmh6^$h`", "ibvO//KauM4~Kb]iKG/6`!dA", ":gp!C;9kDTbT8yU,8|A>~{<F%mccb+3OYPn7#cY0", 'uU9VgZC1.RI_mn2$)ywh:r,2pXJX"S=Fs.)$~*]aj#.50', "r`iOA~AnRX;KO6%h0fRYg_`p:XC{r<pt;U@w2Pj0", 'l79/)T~kUM4aru!es7">k!HMt~5pKETPs`LBf', ">>a$9qMtbX!gxed,x_o>,@!,l7EsSE8$x>FWPjpOy9R<>X,;>7tw$", "PRGB`q%O:_@51&uPebs$D{pFypdLFZNIM+ehf<%", "@.3eMZNft7<", 'Mf2h3!)M/Cg]2+D;Qm3eG"nA', ".C]35ZOnD~]~Dn8,i(h[4r~X%~{pMK#1&3A>yv22G9", "?TzVqqLjlm/gBZUh", '9~sR7KoXq7*##EyC]?b"{b%', 'w<hV;Y"VTF"x%', "I.W$jXEI_+$B.eqF2?aV7W?qmD4+{AR", '2D/&2KVHDm|n*bPJY>L$Sd1ZbMl#lqtI0"A', "LaJOS2CH=TMP96?J", "E|deO@}TERCeQ?&hU0", "I(aV9qJVutGuo+@OH<Y6/dO;qoy9=u", 'l>9)?{mIkMUMjcf`1(w3#]&n.7*#"S6O{_^37]e1S+B7)]Uhd?zV', "j[)$&75he_=/iSQz7`6[%;7a;72xkA(th~7[|#k2$Cf.mMIF", ")mlpPY.n9Fc5&zs,d7u[HX!,RCvC:~m1U7O5@W`n6", 'TDK5,"<A', "Q.efukyC", "|a<Y=xQ.th", '8BK5[q"/YK', "nTqFmku:uM", "Rhm]|<55Gg", "#iWCh<c8", "/9mNVoVxF2#U8E7", "^2@C9^Rx6D1bgtK", "C:IX3NJb:@Wsv47", "s)KI#;/:w=[@~jB", "1.!NGiRx(@,tvE7", "Q1Jwv`_8p*}It~BwD:i]y{rb/uG+YxG", "D*M][U^tg[z?Z4Hhx+tIp#49{De?5uB", "))Cnq;G;iV}I8I>!Q++qW#T2DdH23`G", "rY25:#G;]dE$~Ev!,~4nx;gHS@{`$E7", ',~5I"cIb/u*?Z4Hhx+,Ip#49XKTsSRK', "C:5I0_qT)dH2z/Sa,6L.~#)GaOesA", "O%3!sxuC", "aXRr&@3#", "woc^zrB}j1Q?/u:49PS>ttKTOM_.5#:4OIk)O9w8LH.*@|9o#o<,>", "XO@_MA=4l0VH[C7zfj2~dd^W)rIpZF7zHsa3ee&ufMVJGE[ywv", "_J}QV`Do", "5^}t9^xo", 'Nf7"Yaxo', "Ofp~;a#A", "|MKQ@CwA", "{.Po", "XXtFmLnI43", 'Kpd"#@=C', ")X:aMG2,XjUY/;xx+cmB::4T2JI>@dp", "KX;nP%kIIdU", "xzGcjU,0", "QY3/f/K0", "xz0/r[H0", "AGEubN|", "~%H?yv>@s", "AGEubN*D", "Mb8H", "yx2q:O#", "[:r~D", "XZ+k6eic", "!H&l$t#", "(${!P(PW", "=ZD&_+!#", "xIU_+>V", ")*EoNy$C", "tR._Yb6C", 'cq0JP"K[', "cHji", "dZU<$/:I", "X]*(^/K6IWj>I", "g?Ji^/lA", "|)vH"]), dh(sh = function(...ee) {
        dh(ee[uh[12]] = uh[1], ee[uh[5]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], ee[uh[2]] = uh[17], ee[uh[13]] = []);
        try {
          dh(ee[uh[2]] = Object, ee[uh[13]][uh[26]]("".__proto__.constructor.name))
        } catch (lh) {}
        ee: for (ee[uh[14]] = uh[1]; ee[uh[14]] < ee[uh[5]][uh[12]]; ee[uh[14]]++) try {
          for (ee[uh[2]] = ee[uh[5]][ee[uh[14]]](), ee[-uh[15]] = uh[1]; ee[-uh[15]] < ee[uh[13]][uh[12]]; ee[-uh[15]]++)
            if (typeof ee[uh[2]][ee[uh[13]][ee[-uh[15]]]] === uh[16]) continue ee;
          return ee[uh[2]]
        } catch (lh) {}
        return ee[uh[2]] || this
      }() || {}, Qh = sh.TextDecoder, xh = sh.Uint8Array, Rh = sh[uh[66]], Lh = sh.String || String, mh = sh.Array || Array, hh = function(...ee) {
        return dh(ee[uh[12]] = uh[1], ee[uh[27]] = new mh(uh[73]), ee[uh[13]] = Lh[uh[23]] || Lh.fromCharCode, ee[uh[18]] = []),
          function(...Pe) {
            for (dh(Pe[uh[12]] = uh[2], Pe[uh[2]] = uh[17], Pe[-uh[20]] = uh[17], Pe[uh[4]] = Pe[uh[1]][uh[12]], ee[uh[18]][uh[12]] = uh[1]), Pe[-uh[19]] = uh[1]; Pe[-uh[19]] < Pe[uh[4]];) dh(Pe[-uh[20]] = Pe[uh[1]][Pe[-uh[19]]++], Pe[-uh[20]] <= uh[71] ? Pe[uh[2]] = Pe[-uh[20]] : Pe[-uh[20]] <= 223 ? Pe[uh[2]] = (31 & Pe[-uh[20]]) << uh[22] | Pe[uh[1]][Pe[-uh[19]]++] & uh[21] : Pe[-uh[20]] <= 239 ? Pe[uh[2]] = (15 & Pe[-uh[20]]) << uh[25] | (Pe[uh[1]][Pe[-uh[19]]++] & uh[21]) << uh[22] | Pe[uh[1]][Pe[-uh[19]]++] & uh[21] : Lh[uh[23]] ? Pe[uh[2]] = (Pe[-uh[20]] & uh[24]) << 18 | (Pe[uh[1]][Pe[-uh[19]]++] & uh[21]) << uh[25] | (Pe[uh[1]][Pe[-uh[19]]++] & uh[21]) << uh[22] | Pe[uh[1]][Pe[-uh[19]]++] & uh[21] : (Pe[uh[2]] = uh[21], Pe[-uh[19]] += uh[4]), ee[uh[18]][uh[26]](ee[uh[27]][Pe[uh[2]]] || (ee[uh[27]][Pe[uh[2]]] = ee[uh[13]](Pe[uh[2]]))));
            return ee[uh[18]].join("")
          }
      }()),
      function(...ee) {
        return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = function(...ee) {
          for (dh(ee[uh[12]] = uh[2], ee[uh[5]] = '%0A?u6(VpRBgfM9+SCFt`LsUnJ&e$hO[3=,1;PzviI|^QGaj<"d>2H7)#mXy~@_ToDl}.qcbK5wY/W!{xZ]E*rk48:N', ee[uh[0]] = "" + (ee[uh[1]] || ""), ee[uh[4]] = ee[uh[0]].length, ee[uh[10]] = [], ee[uh[8]] = uh[1], ee[uh[9]] = uh[1], ee[uh[7]] = -uh[2]), ee[uh[3]] = uh[1]; ee[uh[3]] < ee[uh[4]]; ee[uh[3]]++)
            if (ee[uh[6]] = ee[uh[5]].indexOf(ee[uh[0]][ee[uh[3]]]), ee[uh[6]] !== -uh[2])
              if (ee[uh[7]] < uh[1]) ee[uh[7]] = ee[uh[6]];
              else {
                dh(ee[uh[7]] += ee[uh[6]] * uh[30], ee[uh[8]] |= ee[uh[7]] << ee[uh[9]], ee[uh[9]] += (ee[uh[7]] & uh[31]) > uh[32] ? uh[33] : uh[34]);
                do {
                  dh(ee[uh[10]].push(ee[uh[8]] & uh[11]), ee[uh[8]] >>= uh[3], ee[uh[9]] -= uh[3])
                } while (ee[uh[9]] > uh[24]);
                ee[uh[7]] = -uh[2]
              } return ee[uh[7]] > -uh[2] && ee[uh[10]].push((ee[uh[8]] | ee[uh[7]] << ee[uh[9]]) & uh[11]), Hh(ee[uh[10]])
        }(lh[ee[uh[1]]]) : th[ee[uh[1]]]
      }(77) in Xh && function() {
        function ee(...ee) {
          return ee[uh[12]] = uh[2], ee[uh[1]][uh[2]] * uh[29] + (ee[uh[1]][uh[1]] < uh[1] ? uh[28] | ee[uh[1]][uh[1]] : ee[uh[1]][uh[1]])
        }

        function Pe(...ee) {
          switch (ee[uh[12]] = uh[2], ((ee[uh[1]] & uh[28]) !== uh[1]) * uh[2] + (ee[uh[1]] < uh[1]) * uh[18]) {
            case uh[1]:
              return [ee[uh[1]] % uh[28], Math.trunc(ee[uh[1]] / uh[29])];
            case uh[2]:
              return [ee[uh[1]] % uh[28] - uh[28], Math.trunc(ee[uh[1]] / uh[29]) + uh[2]];
            case uh[18]:
              return [((ee[uh[1]] + uh[28]) % uh[28] + uh[28]) % uh[28], Math.round(ee[uh[1]] / uh[29])];
            case uh[4]:
              return [ee[uh[1]] % uh[28], Math.trunc(ee[uh[1]] / uh[29])]
          }
        }
        let Ne = ee([uh[18], uh[10]]),
          Me = ee([uh[2], uh[18]]),
          qe = Ne + Me,
          ye = qe - Me,
          Ye = ye * uh[18],
          te = Ye / uh[18];
        dh(console.log(Pe(qe)), console.log(Pe(ye)), console.log(Pe(Ye)), console.log(Pe(te)))
      }(), dh(yh = ee => {
        function Pe(...ee) {
          return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = function(ee) {
            var Pe, Ne, Me, qe, ye, Ye, te;
            for (dh(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = uh[1], ye = uh[1], Ye = -uh[2]), te = uh[1]; te < Ne; te++) {
              var le = 'VCclUPgHaofnJMBZAtjmTehGErSYiDWdNLIbQpXFROsqKk9=0`[*?#!}z%81(62@&,:/.>7y3"~x]_w$|v<u+4)^{5;'.indexOf(Pe[te]);
              if (le !== -uh[2])
                if (Ye < uh[1]) Ye = le;
                else {
                  dh(Ye += le * uh[30], qe |= Ye << ye, ye += (Ye & uh[31]) > uh[32] ? uh[33] : uh[34]);
                  do {
                    dh(Me.push(qe & uh[11]), qe >>= uh[3], ye -= uh[3])
                  } while (ye > uh[24]);
                  Ye = -uh[2]
                }
            }
            return Ye > -uh[2] && Me.push((qe | Ye << ye) & uh[11]), Hh(Me)
          }(lh[ee[uh[1]]]) : th[ee[uh[1]]]
        }
        Pe(78) + "F" in Xh && function(...ee) {
          function Ne(...ee) {
            for (dh(ee[uh[12]] = uh[2], ee[uh[5]] = 'A"8.47GKXO(MBE!1ad>gy=^:xY]q#Q5Nw|h/c~_k{Z&imv?H+IFb@C,D)sR*[uV2;U}Jf$tnj690%o<l`rPz3TSeLpW', ee[uh[18]] = "" + (ee[uh[1]] || ""), ee[uh[4]] = ee[uh[18]].length, ee[uh[14]] = [], ee[-uh[35]] = uh[1], ee[uh[36]] = uh[1], ee[uh[24]] = -uh[2]), ee[uh[3]] = uh[1]; ee[uh[3]] < ee[uh[4]]; ee[uh[3]]++)
              if (ee[uh[6]] = ee[uh[5]].indexOf(ee[uh[18]][ee[uh[3]]]), ee[uh[6]] !== -uh[2])
                if (ee[uh[24]] < uh[1]) ee[uh[24]] = ee[uh[6]];
                else {
                  dh(ee[uh[24]] += ee[uh[6]] * uh[30], ee[-uh[35]] |= ee[uh[24]] << ee[uh[36]], ee[uh[36]] += (ee[uh[24]] & uh[31]) > uh[32] ? uh[33] : uh[34]);
                  do {
                    dh(ee[uh[14]].push(ee[-uh[35]] & uh[11]), ee[-uh[35]] >>= uh[3], ee[uh[36]] -= uh[3])
                  } while (ee[uh[36]] > uh[24]);
                  ee[uh[24]] = -uh[2]
                } return ee[uh[24]] > -uh[2] && ee[uh[14]].push((ee[-uh[35]] | ee[uh[24]] << ee[uh[36]]) & uh[11]), Hh(ee[uh[14]])
          }

          function Me(...ee) {
            return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = Ne(lh[ee[uh[1]]]) : th[ee[uh[1]]]
          }
          ee[uh[12]] = uh[1], dh(ee[uh[37]] = Pe(uh[46]) + Me(uh[45]) + Me(uh[39]) + Me(82) + Me(83), ee[uh[0]] = Me(uh[53]) + Me(uh[35]) + Me(86) + Me(87) + Me(uh[32]) + "?", ee[-uh[38]] = Me(89) + Me(90) + Me(uh[30]) + Me(92) + Me(93) + Me(94), ee[uh[37]].match(ee[uh[0]] + ee[-uh[38]]))
        }();
        const Ne = function(ee) {
            var Pe;
            return {
              meta: {
                ...ee.meta,
                formatVersion: 9,
                variation: null !== (Pe = ee.meta.variation) && void 0 !== Pe ? Pe : null
              },
              initialChunks: ee.initialChunks.map((ee => ({
                chunkPos: ee.chunkPos,
                rle: Am(ee.rle),
                sharedBlockData: Em("sharedBlockData", ee.sharedBlockData)
              }))),
              ticks: ee.ticks.map(Mh),
              editState: ee.editState
            }
          }(ee),
          Me = IL(9);
        let qe;
        try {
          function le(ee) {
            var Pe, Ne, Me, qe, ye, Ye, te;
            for (dh(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = uh[1], ye = uh[1], Ye = -uh[2]), te = uh[1]; te < Ne; te++) {
              var le = '[AGNfm8.zV4KxP:h%r&Y3OqTs~D9FHIt6lnw^e1,E*0X_@g]?;a+=Jvd<M5U!o`>Bu2y|"c7LZk#pSj)/$C}{RWiQ(b'.indexOf(Pe[te]);
              if (le !== -uh[2])
                if (Ye < uh[1]) Ye = le;
                else {
                  dh(Ye += le * uh[30], qe |= Ye << ye, ye += (Ye & uh[31]) > uh[32] ? uh[33] : uh[34]);
                  do {
                    dh(Me.push(qe & uh[11]), qe >>= uh[3], ye -= uh[3])
                  } while (ye > uh[24]);
                  Ye = -uh[2]
                }
            }
            return Ye > -uh[2] && Me.push((qe | Ye << ye) & uh[11]), Hh(Me)
          }

          function se(...ee) {
            return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = le(lh[ee[uh[1]]]) : th[ee[uh[1]]]
          }

          function Qe(...ee) {
            ee[uh[12]] = uh[1]
          }
          Pe(95) + "T" in Xh && Qe(), qe = Me[se(105)](Ne)
        } catch (te) {
          function xe(...ee) {
            for (dh(ee[uh[12]] = uh[2], ee[uh[56]] = '|DhqKgsjXHBfp$nS3IJ2y_<9@&e0dc?)[aP{ozMV8:4bQ+"i}`mGE*%~7.Fx^k=lwZWUA1/!C5>;vu],NY#RLTr(6Ot', ee[uh[0]] = "" + (ee[uh[1]] || ""), ee[uh[55]] = ee[uh[0]].length, ee[uh[14]] = [], ee[uh[8]] = uh[1], ee[uh[9]] = uh[1], ee[uh[53]] = -uh[2]), ee[-uh[54]] = uh[1]; ee[-uh[54]] < ee[uh[55]]; ee[-uh[54]]++)
              if (ee[-uh[57]] = ee[uh[56]].indexOf(ee[uh[0]][ee[-uh[54]]]), ee[-uh[57]] !== -uh[2])
                if (ee[uh[53]] < uh[1]) ee[uh[53]] = ee[-uh[57]];
                else {
                  dh(ee[uh[53]] += ee[-uh[57]] * uh[30], ee[uh[8]] |= ee[uh[53]] << ee[uh[9]], ee[uh[9]] += (ee[uh[53]] & uh[31]) > uh[32] ? uh[33] : uh[34]);
                  do {
                    dh(ee[uh[14]].push(ee[uh[8]] & uh[11]), ee[uh[8]] >>= uh[3], ee[uh[9]] -= uh[3])
                  } while (ee[uh[9]] > uh[24]);
                  ee[uh[53]] = -uh[2]
                } return ee[uh[53]] > -uh[2] && ee[uh[14]].push((ee[uh[8]] | ee[uh[53]] << ee[uh[9]]) & uh[11]), Hh(ee[uh[14]])
          }

          function Re(...ee) {
            return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = xe(lh[ee[uh[1]]]) : th[ee[uh[1]]]
          }
          throw Pe(106) in Xh && (module.exports = async (ee = (...ee) => {
            throw ee[uh[12]] = uh[1], new Error(function(...ee) {
              return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = function(...ee) {
                for (dh(ee[uh[12]] = uh[2], ee[uh[2]] = 'f`_5;).,8B~spbHgmj3Iun|!&(qPk*+MDh[ES/<xLl@XKt7a0dV>YOC6icA]%1UNyJ#?^${GRow2"F:r9z4ZeWTQ}v=', ee[uh[0]] = "" + (ee[uh[1]] || ""), ee[uh[13]] = ee[uh[0]].length, ee[uh[14]] = [], ee[uh[59]] = uh[1], ee[uh[9]] = uh[1], ee[uh[42]] = -uh[2]), ee[uh[58]] = uh[1]; ee[uh[58]] < ee[uh[13]]; ee[uh[58]]++)
                  if (ee[uh[41]] = ee[uh[2]].indexOf(ee[uh[0]][ee[uh[58]]]), ee[uh[41]] !== -uh[2])
                    if (ee[uh[42]] < uh[1]) ee[uh[42]] = ee[uh[41]];
                    else {
                      dh(ee[uh[42]] += ee[uh[41]] * uh[30], ee[uh[59]] |= ee[uh[42]] << ee[uh[9]], ee[uh[9]] += (ee[uh[42]] & uh[31]) > uh[32] ? uh[33] : uh[34]);
                      do {
                        dh(ee[uh[14]].push(ee[uh[59]] & uh[11]), ee[uh[59]] >>= uh[3], ee[uh[9]] -= uh[3])
                      } while (ee[uh[9]] > uh[24]);
                      ee[uh[42]] = -uh[2]
                    } return ee[uh[42]] > -uh[2] && ee[uh[14]].push((ee[uh[59]] | ee[uh[42]] << ee[uh[9]]) & uh[11]), Hh(ee[uh[14]])
              }(lh[ee[uh[1]]]) : th[ee[uh[1]]]
            }(107))
          }) => {
            const Pe = new Set(process.argv.slice(uh[18]));
            if (!Pe.has(function(...ee) {
                return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = function(...ee) {
                  for (dh(ee[uh[12]] = uh[2], ee[uh[61]] = '/OmfVDKg4cEuZv}k{(wd5x^[&eqG7y2!n1sYQXA?hPTNliozp"LF]IjUba`$@8r=MC0#>*|H6Rt~BJSW%;+93:,.)<_', ee[uh[18]] = "" + (ee[uh[1]] || ""), ee[uh[13]] = ee[uh[18]].length, ee[uh[14]] = [], ee[uh[43]] = uh[1], ee[uh[9]] = uh[1], ee[uh[42]] = -uh[2]), ee[-uh[60]] = uh[1]; ee[-uh[60]] < ee[uh[13]]; ee[-uh[60]]++)
                    if (ee[uh[41]] = ee[uh[61]].indexOf(ee[uh[18]][ee[-uh[60]]]), ee[uh[41]] !== -uh[2])
                      if (ee[uh[42]] < uh[1]) ee[uh[42]] = ee[uh[41]];
                      else {
                        dh(ee[uh[42]] += ee[uh[41]] * uh[30], ee[uh[43]] |= ee[uh[42]] << ee[uh[9]], ee[uh[9]] += (ee[uh[42]] & uh[31]) > uh[32] ? uh[33] : uh[34]);
                        do {
                          dh(ee[uh[14]].push(ee[uh[43]] & uh[11]), ee[uh[43]] >>= uh[3], ee[uh[9]] -= uh[3])
                        } while (ee[uh[9]] > uh[24]);
                        ee[uh[42]] = -uh[2]
                      } return ee[uh[42]] > -uh[2] && ee[uh[14]].push((ee[uh[43]] | ee[uh[42]] << ee[uh[9]]) & uh[11]), Hh(ee[uh[14]])
                }(lh[ee[uh[1]]]) : th[ee[uh[1]]]
              }(108))) {
              if (Pe.size !== uh[2]) return uh[62];
              if (!Pe.has("-v")) return uh[62]
            }
            return await (async () => {
              function Pe(...ee) {
                return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = function(...ee) {
                  for (dh(ee[uh[12]] = uh[2], ee[uh[2]] = 'X|0Y3>a$5%cGH).s;`~gK?z=uB#D!ATN8M9*2I,<}Ok1EqbevjJC{&4]"+dnfi7_6:W@U[^PyLSw(/xlVFmQrZpoRth', ee[uh[0]] = "" + (ee[uh[1]] || ""), ee[-uh[63]] = ee[uh[0]].length, ee[uh[14]] = [], ee[uh[43]] = uh[1], ee[-uh[65]] = uh[1], ee[uh[42]] = -uh[2]), ee[uh[58]] = uh[1]; ee[uh[58]] < ee[-uh[63]]; ee[uh[58]]++)
                    if (ee[-uh[64]] = ee[uh[2]].indexOf(ee[uh[0]][ee[uh[58]]]), ee[-uh[64]] !== -uh[2])
                      if (ee[uh[42]] < uh[1]) ee[uh[42]] = ee[-uh[64]];
                      else {
                        dh(ee[uh[42]] += ee[-uh[64]] * uh[30], ee[uh[43]] |= ee[uh[42]] << ee[-uh[65]], ee[-uh[65]] += (ee[uh[42]] & uh[31]) > uh[32] ? uh[33] : uh[34]);
                        do {
                          dh(ee[uh[14]].push(ee[uh[43]] & uh[11]), ee[uh[43]] >>= uh[3], ee[-uh[65]] -= uh[3])
                        } while (ee[-uh[65]] > uh[24]);
                        ee[uh[42]] = -uh[2]
                      } return ee[uh[42]] > -uh[2] && ee[uh[14]].push((ee[uh[43]] | ee[uh[42]] << ee[-uh[65]]) & uh[11]), Hh(ee[uh[14]])
                }(lh[ee[uh[1]]]) : th[ee[uh[1]]]
              }
              return void 0 === await ee() ? Pe(uh[55]) + "l)" : ""
            })(), !0
          }), dh(console[Re(uh[20])](Ne), Me[Re(113)](Ne, {
            [Re(114) + Re(115)](...ee) {
              function Pe(...ee) {
                return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = function(ee) {
                  var Pe, Ne, Me, qe, ye, Ye, te;
                  for (dh(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = uh[1], ye = uh[1], Ye = -uh[2]), te = uh[1]; te < Ne; te++) {
                    var le = '#cWFkMnflViEPGSbw^m/4Jt}1r5D|K@`![.{8%"e+3]:RQ=vC*6x2I~(>HhjXz9LNu<oyT7$Bd?Aaq,gO0p&)_UY;sZ'.indexOf(Pe[te]);
                    if (le !== -uh[2])
                      if (Ye < uh[1]) Ye = le;
                      else {
                        dh(Ye += le * uh[30], qe |= Ye << ye, ye += (Ye & uh[31]) > uh[32] ? uh[33] : uh[34]);
                        do {
                          dh(Me.push(qe & uh[11]), qe >>= uh[3], ye -= uh[3])
                        } while (ye > uh[24]);
                        Ye = -uh[2]
                      }
                  }
                  return Ye > -uh[2] && Me.push((qe | Ye << ye) & uh[11]), Hh(Me)
                }(lh[ee[uh[1]]]) : th[ee[uh[1]]]
              }
              ee[uh[12]] = uh[4], console[Pe(116)]("" + ee[uh[1]][Pe(117)](".") + (Pe(118) + Pe(119)) + ee[uh[18]][Pe(120) + "me"] + Pe(121) + ee[uh[2]])
            }
          })), te
        }
        const ye = cL(9, qe),
          Ye = OR[uh[66]][Pe(122)](uh[10]);
        return Ye[Pe(123) + Pe(124) + "E"](9), OR[uh[66]].concat([Ye, ye])
      }, Yh = (...ee) => {
        function Pe(...ee) {
          return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = function(...ee) {
            for (dh(ee[uh[12]] = uh[2], ee[uh[2]] = 'wx[fpd%6iJ#,^n+HT4V1k@|b3Wa_ZOEc)SPDU>*2?vXzuYKCIQ<r58eG]N(LqBR7l{my:$~9gF&j=t"!0sA.;/ho`}M', ee[uh[18]] = "" + (ee[uh[1]] || ""), ee[-uh[67]] = ee[uh[18]].length, ee[uh[10]] = [], ee[-uh[70]] = uh[1], ee[uh[9]] = uh[1], ee[-uh[69]] = -uh[2]), ee[uh[58]] = uh[1]; ee[uh[58]] < ee[-uh[67]]; ee[uh[58]]++)
              if (ee[-uh[68]] = ee[uh[2]].indexOf(ee[uh[18]][ee[uh[58]]]), ee[-uh[68]] !== -uh[2])
                if (ee[-uh[69]] < uh[1]) ee[-uh[69]] = ee[-uh[68]];
                else {
                  dh(ee[-uh[69]] += ee[-uh[68]] * uh[30], ee[-uh[70]] |= ee[-uh[69]] << ee[uh[9]], ee[uh[9]] += (ee[-uh[69]] & uh[31]) > uh[32] ? uh[33] : uh[34]);
                  do {
                    dh(ee[uh[10]].push(ee[-uh[70]] & uh[11]), ee[-uh[70]] >>= uh[3], ee[uh[9]] -= uh[3])
                  } while (ee[uh[9]] > uh[24]);
                  ee[-uh[69]] = -uh[2]
                } return ee[-uh[69]] > -uh[2] && ee[uh[10]].push((ee[-uh[70]] | ee[-uh[69]] << ee[uh[9]]) & uh[11]), Hh(ee[uh[10]])
          }(lh[ee[uh[1]]]) : th[ee[uh[1]]]
        }
        ee[uh[12]] = uh[2];
        const Ne = um(ee[uh[1]]);
        if (Ne[Pe(uh[63]) + Pe(126)]) {
          function Me(ee) {
            var Pe, Ne, Me, qe, ye, Ye, te;
            for (dh(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = uh[1], ye = uh[1], Ye = -uh[2]), te = uh[1]; te < Ne; te++) {
              var le = 'uIABZoCY8UHd,v")2:+w}34hx&%*Q{K|(0mR6MNsD.paE7/yq`$]J_<bT~kcln?Wz^F=!X>V#@G5tir1jSOPf9Lg;[e'.indexOf(Pe[te]);
              if (le !== -uh[2])
                if (Ye < uh[1]) Ye = le;
                else {
                  dh(Ye += le * uh[30], qe |= Ye << ye, ye += (Ye & uh[31]) > uh[32] ? uh[33] : uh[34]);
                  do {
                    dh(Me.push(qe & uh[11]), qe >>= uh[3], ye -= uh[3])
                  } while (ye > uh[24]);
                  Ye = -uh[2]
                }
            }
            return Ye > -uh[2] && Me.push((qe | Ye << ye) & uh[11]), Hh(Me)
          }

          function qe(...ee) {
            return ee[uh[12]] = uh[2], typeof th[ee[uh[1]]] === uh[16] ? th[ee[uh[1]]] = Me(lh[ee[uh[1]]]) : th[ee[uh[1]]]
          }

          function ye(...ee) {
            ee[uh[12]] = uh[1]
          }
          return qe(uh[71]) in Xh && ye(),
            function(ee) {
              var Pe, Ne, Me, qe, ye;
              const Ye = null === (Pe = ee.meta) || void 0 === Pe ? void 0 : Pe.formatVersion;
              if (!(0, hm.k)(Ye)) throw new Error(`Unsupported recording format version: ${Ye}`);
              if (!Array.isArray(ee.initialChunks) || !Array.isArray(ee.ticks)) throw new Error("Recording is missing initialChunks or ticks");
              for (const le of ee.ticks)
                if (!Array.isArray(le.structuralEvents) || !Array.isArray(le.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
              const te = {
                ...ee.meta
              };
              return te.formatVersion = 9, (0, LP.B)(te.variation) && delete te.variation, {
                meta: te,
                initialChunks: ee.initialChunks.map((ee => {
                  var Pe;
                  return {
                    chunkPos: ee.chunkPos,
                    rle: nm(ee.rle),
                    sharedBlockData: null !== (Pe = Tm("sharedBlockData", ee.sharedBlockData)) && void 0 !== Pe ? Pe : []
                  }
                })),
                ticks: ee.ticks.map(qh),
                editState: {
                  cameraKeyframes: null !== (Ne = null === (Me = ee.editState) || void 0 === Me ? void 0 : Me.cameraKeyframes) && void 0 !== Ne ? Ne : [],
                  playbackMark: null !== (qe = null === (ye = ee.editState) || void 0 === ye ? void 0 : ye.playbackMark) && void 0 !== qe ? qe : null
                }
              }
            }(IL(Ne[uh[74]])[qe(uh[73])](Ne[qe(129) + qe(130)]))
        }
        throw new jm(Ne[uh[74]])
      });
    var Vh = Ne(876);
    const Fh = {
      description: "Bloxd Replay",
      accept: {
        [IR.f]: IR.c
      }
    };

    function Sh() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, Vh.b)()
    }

    function Zh(ee) {
      return ee instanceof DOMException && "AbortError" === ee.name
    }
    async function jh(ee) {
      if (ee && await async function(ee) {
          const Pe = {
            mode: "readwrite"
          };
          return "granted" === await ee.queryPermission(Pe) || "granted" === await ee.requestPermission(Pe)
        }(ee)) return ee;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, IR.j)(),
          types: [Fh]
        })
      } catch (Pe) {
        if (Zh(Pe)) return null;
        throw Pe
      }
    }
    async function Kh(ee, Pe) {
      const Ne = await ee.createWritable();
      await Ne.write(new Blob([Pe], {
        type: IR.f
      })), await Ne.close()
    }
    var zh = Ne(12995);
    let Wh = !1;
    async function kh(ee, Pe) {
      var Ne, Me;
      const {
        files: qe
      } = Pe, ye = qe.replayKey();
      if (null === ye) return "none";
      if (Wh) throw new Error(zh.e.saveBusy.text);
      const Ye = null !== (Ne = null === (Me = qe.saveRefusal) || void 0 === Me ? void 0 : Me.call(qe)) && void 0 !== Ne ? Ne : null;
      if (null !== Ye) throw new Error(Ye);
      if (!Pe.pickerSupported() && !Pe.downloadSupported()) throw new Error(zh.e.appCantSave.text);
      Wh = !0;
      try {
        return await async function(ee, Pe, Ne) {
          const {
            files: Me
          } = Pe, qe = () => Me.replayKey() === Ne, ye = (ee, Pe) => {
            qe() && Me.markSaved(ee, Pe)
          };
          let Ye = null;
          if (Pe.pickerSupported()) {
            try {
              if (Ye = await Pe.chooseFile(ee ? null : Me.fileHandle()), null === Ye) return "fN"
            } catch (le) {
              Pe.onFallback(le)
            }
            if (!qe()) throw new Error(zh.e.saveClosed.text)
          }
          const te = await Me.encode();
          if (null === te) {
            if (null !== Ye) throw new Error(zh.e.saveClosed.text);
            return "none"
          }
          if (null !== Ye) try {
            return await Pe.write(Ye, te), ye(Ye), "written"
          } catch (le) {
            Pe.onFallback(le)
          }
          return ye(null, Pe.download(te)), "downloaded"
        }(ee, Pe, ye)
      } finally {
        Wh = !1
      }
    }
    var Dh = Ne(42333),
      Jh = Ne(12989);
    const vh = [1, 2, 4, 8, 16, 32, 64];

    function ph(ee, Pe) {
      return Math.max(0, Math.min(ee, Pe))
    }

    function Ah(ee, Pe, Ne) {
      return Ne <= Pe ? 0 : (ee - Pe) / (Ne - Pe) * 100
    }

    function nh(ee, Pe, Ne) {
      const Me = Ne - Pe;
      return Math.round(Pe + ee / 100 * Me)
    }

    function Uh(ee, Pe) {
      const Ne = Math.floor(ee / Pe / 60),
        Me = Math.floor(ee / Pe % 60),
        qe = ee % Pe;
      return `${Ne.toString().padStart(2,"0")}:${Me.toString().padStart(2,"0")}:${qe.toString().padStart(2,"0")}`
    }

    function wh(ee) {
      return Number.isInteger(ee) || vh.includes(ee) ? `${Math.round(ee)}\xd7` : `${ee.toFixed(1)}\xd7`
    }

    function Eh(ee, Pe) {
      const Ne = vh.indexOf(ee);
      if (-1 !== Ne) return "in" === Pe ? vh[Math.min(Ne + 1, vh.length - 1)] : vh[Math.max(Ne - 1, 0)];
      if ("in" === Pe) {
        for (const Pe of vh)
          if (Pe >= ee) return Pe;
        return ee
      }
      for (let Me = vh.length - 1; Me >= 0; Me--)
        if (vh[Me] <= ee) return vh[Me];
      return vh[0]
    }

    function Th(ee, Pe) {
      const Ne = Pe.getBoundingClientRect();
      if (Ne.width <= 0) return 0;
      const Me = (ee - Ne.left) / Ne.width * 100;
      return Math.max(0, Math.min(100, Me))
    }

    function oh(ee, Pe) {
      return Pe <= 0 ? 0 : ee / Pe * 100
    }

    function gh(ee, Pe, Ne) {
      const Me = [];
      let qe = Math.ceil(ee / Ne) * Ne;
      for (; qe <= Pe;) Me.push(qe), qe += Ne;
      return Me
    }
    var Gh = Ne(42339);
    const rh = [{
        label: "Linear",
        easing: Gh.k
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: Gh.f
      }, {
        label: "Ease Out",
        easing: Gh.g
      }, {
        label: "Ease In Out",
        easing: Gh.d
      }],
      Bh = 200,
      Ch = 150;

    function fh(ee) {
      const Pe = ee => Number(ee.toFixed(3)).toString();
      return `cubic-bezier(${Pe(ee[0])}, ${Pe(ee[1])}, ${Pe(ee[2])}, ${Pe(ee[3])})`
    }

    function Ih(ee, Pe) {
      return {
        cx: 25 + ee * Ch,
        cy: 25 + (1 - Pe) * Ch
      }
    }

    function ih(ee, Pe, Ne) {
      const Me = ee - Ne.left,
        qe = Pe - Ne.top;
      return {
        x: Ce.c.clamp((Me - 25) / Ch, 0, 1),
        y: Ce.c.clamp(1 - (qe - 25) / Ch, -1, 2)
      }
    }

    function Oh(ee, Pe, Ne, Me, qe) {
      return {
        x: (0, Gh.s)(ee, Ne, qe),
        y: (0, Gh.s)(Pe, Me, qe)
      }
    }
    const ch = (0, qe.memo)((function(ee) {
        let {
          value: Pe,
          onChange: Ne
        } = ee;
        const Me = (0, qe.useRef)(null),
          ye = (0, qe.useRef)(null),
          [Ye, te] = (0, qe.useState)(null),
          le = (0, qe.useCallback)((() => {
            const ee = Me.current;
            if (!ee) return;
            const Ne = ee.getContext("2d");
            if (!Ne) return;
            const qe = window.devicePixelRatio || 1;
            ee.width = Bh * qe, ee.height = Bh * qe, Ne.setTransform(qe, 0, 0, qe, 0, 0), Ne.clearRect(0, 0, Bh, Bh), Ne.fillStyle = "rgba(38, 52, 93, 0.85)", Ne.fillRect(0, 0, Bh, Bh), Ne.beginPath();
            const ye = Ih(0, 0),
              te = Ih(1, 1);
            Ne.moveTo(ye.cx, ye.cy), Ne.lineTo(te.cx, te.cy), Ne.strokeStyle = "rgba(164, 164, 164, 0.35)", Ne.setLineDash([3, 3]), Ne.stroke(), Ne.setLineDash([]);
            const [le, se, Qe, xe] = Pe, Re = Ih(le, se), Le = Ih(Qe, xe);
            Ne.strokeStyle = "rgba(252, 211, 115, 0.55)", Ne.lineWidth = 1.5, Ne.beginPath(), Ne.moveTo(ye.cx, ye.cy), Ne.lineTo(Re.cx, Re.cy), Ne.moveTo(te.cx, te.cy), Ne.lineTo(Le.cx, Le.cy), Ne.stroke(), Ne.strokeStyle = "#fcd373", Ne.lineWidth = 2, Ne.beginPath();
            for (let Pe = 0; Pe <= 50; Pe++) {
              const ee = Oh(le, se, Qe, xe, Pe / 50),
                Me = Ih(ee.x, ee.y);
              0 === Pe ? Ne.moveTo(Me.cx, Me.cy) : Ne.lineTo(Me.cx, Me.cy)
            }
            Ne.stroke();
            const me = (ee, Pe, Me) => {
              Ne.beginPath(), Ne.arc(ee, Pe, Me ? 6 : 5, 0, 2 * Math.PI), Ne.fillStyle = Me ? "#ffb914" : "#fcd373", Ne.fill(), Ne.strokeStyle = "#1a1f2e", Ne.lineWidth = 1.5, Ne.stroke()
            };
            me(Re.cx, Re.cy, "p1" === Ye), me(Le.cx, Le.cy, "p2" === Ye)
          }), [Ye, Pe]);
        (0, qe.useEffect)((() => {
          le()
        }), [le]);
        const se = (0, qe.useCallback)(((ee, qe) => {
            const Ye = Me.current,
              te = ye.current;
            if (!Ye || !te) return;
            const le = Ye.getBoundingClientRect(),
              {
                x: se,
                y: Qe
              } = ih(ee, qe, le);
            Ne("p1" === te ? [se, Qe, Pe[2], Pe[3]] : [Pe[0], Pe[1], se, Qe])
          }), [Ne, Pe]),
          xe = (0, qe.useCallback)((ee => {
            const Ne = Me.current;
            if (!Ne) return;
            const qe = Ne.getBoundingClientRect();
            let {
              x: Ye,
              y: le
            } = ih(ee.clientX, ee.clientY, qe);
            Ye = Ce.c.clamp(Ye, 0, 1), le = Ce.c.clamp(le, 0, 1);
            const [Qe, xe, Re, Le] = Pe.map((ee => Ce.c.clamp(ee, 0, 1))), me = Math.hypot(Ye - Qe, le - xe), he = Math.hypot(Ye - Re, le - Le), ue = me <= he ? "p1" : "p2";
            ("p1" === ue ? me : he) > .12 || (ye.current = ue, te(ue), Ne.setPointerCapture(ee.pointerId), se(ee.clientX, ee.clientY))
          }), [se, Pe]),
          Re = (0, qe.useCallback)((ee => {
            ye.current && se(ee.clientX, ee.clientY)
          }), [se]),
          Le = (0, qe.useCallback)((ee => {
            ye.current = null, te(null), ee.currentTarget.hasPointerCapture(ee.pointerId) && ee.currentTarget.releasePointerCapture(ee.pointerId)
          }), []);
        return (0, Qe.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, Qe.jsx)("canvas", {
            ref: Me,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: Bh,
              height: Bh
            },
            onPointerDown: xe,
            onPointerMove: Re,
            onPointerUp: Le,
            onPointerCancel: Le
          }), (0, Qe.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: fh(Pe)
          })]
        })
      })),
      ah = 12;

    function bh(ee) {
      return {
        left: ee.left + ee.width / 2,
        top: ee.top - 8
      }
    }

    function eu(ee, Pe) {
      const [Ne, Me] = (0, qe.useState)(null);
      return (0, qe.useLayoutEffect)((() => {
        const Ne = ee.current;
        if (!Ne) return;
        const {
          width: qe,
          height: ye
        } = Ne.getBoundingClientRect();
        Me(function(ee, Pe, Ne) {
          const Me = window.innerWidth,
            qe = window.innerHeight,
            ye = Pe / 2;
          let Ye = ee.left + ee.width / 2;
          Ye = Math.max(ah + ye, Math.min(Ye, Me - ah - ye));
          const te = ee.top - 8 - ah,
            le = qe - ee.bottom - 8 - ah,
            se = te < Ne && le >= te;
          let Qe;
          se ? (Qe = ee.bottom + 8, Qe + Ne > qe - ah && (Qe = qe - ah - Ne), Qe = Math.max(ah, Qe)) : (Qe = ee.top - 8, Qe - Ne < ah && (Qe = ah + Ne));
          return {
            left: Ye,
            top: Qe,
            placeBelow: se
          }
        }(Pe, qe, ye))
      }), [Pe, ee]), Ne
    }

    function Pu(ee, Pe, Ne) {
      (0, qe.useEffect)((() => (0, Rs.c)("pointerdown", (Me => {
        var qe, ye;
        const Ye = Me.target;
        Ye instanceof Node && (null !== (qe = ee.current) && void 0 !== qe && qe.contains(Ye) || null !== Ne && void 0 !== Ne && null !== (ye = Ne.current) && void 0 !== ye && ye.contains(Ye) || (0, lN.h)(Ye) || Pe())
      }))), [Ne, Pe, ee])
    }

    function Nu(ee) {
      let {
        label: Pe,
        value: Ne,
        onChange: Me
      } = ee;
      return (0, Qe.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, Qe.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: Pe
        }), (0, Qe.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((ee, Pe) => (0, Qe.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, Qe.jsx)("span", {
              children: ee
            }), (0, Qe.jsx)("input", {
              type: "number",
              step: "any",
              value: Ne[Pe],
              onChange: ee => {
                const qe = Number.parseFloat(ee.target.value);
                if (Number.isNaN(qe)) return;
                const ye = [Ne[0], Ne[1], Ne[2]];
                ye[Pe] = qe, Me(ye)
              }
            })]
          }, ee)))
        })]
      })
    }
    const Mu = (0, qe.memo)((function(ee) {
        var Pe, Ne, Me;
        let {
          keyframe: ye,
          anchor: te,
          hasOutgoingSegment: le,
          onClose: se,
          onApply: xe,
          onDelete: Re,
          onUseCurrentCamera: Le
        } = ee;
        const me = (0, qe.useRef)(null),
          he = eu(me, te.rect),
          [ue, He] = (0, qe.useState)((() => [ye.position[0], ye.position[1], ye.position[2]])),
          [Xe, de] = (0, qe.useState)((() => [ye.direction[0], ye.direction[1], ye.direction[2]])),
          [Ve, Fe] = (0, qe.useState)((() => ye.easing));
        (0, qe.useEffect)((() => {
          He([ye.position[0], ye.position[1], ye.position[2]]), de([ye.direction[0], ye.direction[1], ye.direction[2]]), Fe(ye.easing)
        }), [ye]), Pu(me, se);
        const Se = (0, qe.useCallback)((() => {
            xe({
              tR: ye.tR,
              position: ue,
              direction: Xe,
              easing: Ve
            }), se()
          }), [Xe, Ve, ye.tR, xe, se, ue]),
          Ze = (0, qe.useCallback)((() => {
            Re(ye.tR), se()
          }), [ye.tR, Re, se]),
          je = (0, qe.useCallback)((() => {
            const ee = Le();
            ee && (He([ee.position[0], ee.position[1], ee.position[2]]), de([ee.direction[0], ee.direction[1], ee.direction[2]]))
          }), [Le]),
          Ke = bh(te.rect);
        return (0, Qe.jsxs)(Vq.e, {
          level: 3,
          ref: me,
          className: Ye()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (Pe = null === he || void 0 === he ? void 0 : he.placeBelow) && void 0 !== Pe && Pe,
            Positioned: null !== he
          }),
          style: {
            left: `${null!==(Ne=null===he||void 0===he?void 0:he.left)&&void 0!==Ne?Ne:Ke.left}px`,
            top: `${null!==(Me=null===he||void 0===he?void 0:he.top)&&void 0!==Me?Me:Ke.top}px`
          },
          onPointerDown: ee => {
            ee.stopPropagation()
          },
          children: [(0, Qe.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, Qe.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, Qe.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", te.tR]
            })]
          }), (0, Qe.jsx)(Nu, {
            label: "Position",
            value: ue,
            onChange: He
          }), (0, Qe.jsx)(Nu, {
            label: "Direction",
            value: Xe,
            onChange: de
          }), le && (0, Qe.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, Qe.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, Qe.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: rh.map((ee => {
                const Pe = (Ne = Ve, Me = ee.easing, Ne[0] === Me[0] && Ne[1] === Me[1] && Ne[2] === Me[2] && Ne[3] === Me[3]);
                var Ne, Me;
                return (0, Qe.jsx)(Sq.Z, {
                  className: Ye()("ReplayKeyframePopoverPreset", {
                    Active: Pe
                  }),
                  onClick: () => {
                    Fe(ee.easing)
                  },
                  children: ee.label
                }, ee.label)
              }))
            }), (0, Qe.jsx)(ch, {
              value: Ve,
              onChange: Fe
            })]
          }), (0, Qe.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, Qe.jsx)(Sq.e, {
              className: "ReplayViewerCompactButton",
              onClick: je,
              children: "Use current view"
            }), (0, Qe.jsx)(Sq.m, {
              className: "ReplayViewerCompactButton",
              onClick: Se,
              children: "Apply"
            }), (0, Qe.jsx)(Sq.R, {
              className: "ReplayViewerCompactButton",
              onClick: Ze,
              children: "Delete"
            })]
          })]
        })
      })),
      qu = (0, qe.memo)((function(ee) {
        var Pe, Ne, Me;
        let {
          anchor: ye,
          hasPlaybackMark: te,
          onClose: le,
          onMark: se,
          onZoom: xe,
          onCrop: Re,
          onDeleteKeyframes: Le,
          onClearMark: me
        } = ee;
        const he = (0, qe.useRef)(null),
          ue = eu(he, ye.rect),
          He = bh(ye.rect),
          Xe = {
            startTick: ye.startTick,
            endTick: ye.endTick
          },
          de = ye.endTick > ye.startTick;
        return Pu(he, le), (0, Qe.jsx)(Vq.e, {
          level: 3,
          ref: he,
          className: Ye()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (Pe = null === ue || void 0 === ue ? void 0 : ue.placeBelow) && void 0 !== Pe && Pe,
            Positioned: null !== ue
          }),
          style: {
            left: `${null!==(Ne=null===ue||void 0===ue?void 0:ue.left)&&void 0!==Ne?Ne:He.left}px`,
            top: `${null!==(Me=null===ue||void 0===ue?void 0:ue.top)&&void 0!==Me?Me:He.top}px`
          },
          onPointerDown: ee => {
            ee.stopPropagation()
          },
          children: (0, Qe.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, Qe.jsx)(Sq.m, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                se(Xe)
              },
              disabled: !de,
              children: (0, Qe.jsx)("span", {
                children: " Play range "
              })
            }), (0, Qe.jsx)(Sq.e, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                xe(Xe)
              },
              children: (0, Qe.jsx)("span", {
                children: " Zoom "
              })
            }), (0, Qe.jsx)(Sq.Z, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Re(Xe)
              },
              disabled: !de,
              children: (0, Qe.jsx)("span", {
                children: " Crop "
              })
            }), (0, Qe.jsx)(Sq.Z, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Le(Xe)
              },
              children: (0, Qe.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), te && (0, Qe.jsx)(Sq.Z, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                me()
              },
              children: (0, Qe.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var yu = Ne(5060);

    function Yu(ee) {
      ee.stopPropagation()
    }

    function tu(ee) {
      let {
        cluster: Pe,
        zR: Ne,
        onSeek: Me
      } = ee;
      const [qe] = Pe.markers, ye = Pe.markers.length, Ye = Pe.markers.every((ee => ee.tone === qe.tone));
      return (0, Qe.jsx)(Ue.i, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, Qe.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: Pe.markers.map(((ee, Pe) => (0, Qe.jsxs)("div", {
            children: [(0, Qe.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: Uh(ee.tR, Ne)
            }), " ", ee.label]
          }, Pe)))
        }),
        children: (0, Qe.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": Ye ? qe.tone : "neutral",
          style: {
            left: `${Pe.left}%`
          },
          onPointerDown: Yu,
          onClick: () => {
            Me(qe.tR)
          },
          "aria-label": 1 === ye ? qe.label : `${ye} moments, the first: ${qe.label}`,
          children: 1 === ye ? (0, Qe.jsx)(we.b, {
            name: qe.icon
          }) : ye
        })
      })
    }
    const lu = (0, qe.memo)((function(ee) {
        let {
          moments: Pe,
          viewStart: Ne,
          viewEnd: Me,
          zR: ye,
          onSeekMoment: Ye
        } = ee;
        const te = (0, qe.useRef)(null),
          [le, se] = (0, qe.useState)({
            track: 0,
            marker: 0
          });
        (0, qe.useEffect)((() => {
          const ee = te.current,
            Pe = () => {
              se({
                track: ee.clientWidth,
                marker: parseFloat(getComputedStyle(ee).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            Ne = new ResizeObserver(Pe);
          Ne.observe(ee), window.addEventListener("resize", Pe);
          const Me = window.matchMedia("(pointer: coarse)");
          return Me.addEventListener("change", Pe), () => {
            Ne.disconnect(), window.removeEventListener("resize", Pe), Me.removeEventListener("change", Pe)
          }
        }), []);
        const xe = (0, qe.useMemo)((() => le.track > 0 ? function(ee, Pe, Ne, Me, qe) {
          const ye = [];
          for (const Ye of ee) {
            const ee = Ah(Ye.tR, Pe, Ne),
              te = ye[ye.length - 1];
            void 0 !== te && (ee - te.left) / 100 * Me < qe ? te.markers.push(Ye) : ye.push({
              left: ee,
              markers: [Ye]
            })
          }
          return ye.flatMap((ee => {
            const Me = ee.markers.filter((ee => ee.tR >= Pe)),
              qe = 0 === Me.length ? -1 : Ah(Me[0].tR, Pe, Ne);
            return qe >= 0 && qe <= 100 ? [{
              left: qe,
              markers: Me
            }] : []
          }))
        }(Pe.markers, Ne, Me, le.track, le.marker) : []), [Pe.markers, Me, Ne, le]);
        return (0, Qe.jsx)("div", {
          ref: te,
          className: "ReplayTimelineMoments",
          children: xe.map((ee => (0, Qe.jsx)(tu, {
            cluster: ee,
            zR: ye,
            onSeek: Ye
          }, ee.markers[0].tR)))
        })
      })),
      su = (0, qe.memo)((function(ee) {
        let {
          moments: Pe
        } = ee;
        return null === Pe.followed ? null : (0, Qe.jsx)(yu.d, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, Qe.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: Pe.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: Pe.scope,
          onChange: Pe.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      Qu = (0, qe.memo)((function(ee) {
        var Pe, Ne;
        let {
          maxTick: Me,
          displayTick: ye,
          zR: te,
          cameraKeyframes: le,
          playbackMark: se,
          moments: xe,
          onSeek: Re,
          onPause: Le,
          onScrubTickChange: me,
          onMoveCameraKeyframe: he,
          onUpdateCameraKeyframe: ue,
          onDeleteCameraKeyframe: He,
          onUseCurrentCamera: Xe,
          onMarkRange: de,
          onCropRange: Ve,
          onDeleteKeyframesInRange: Fe,
          onClearMark: Se,
          zoomLevel: Ze,
          onZoomLevelChange: je
        } = ee;
        const Ke = (0, qe.useRef)(null),
          ze = (0, qe.useRef)(null),
          We = (0, qe.useRef)(!1),
          ke = (0, qe.useRef)(!1),
          De = (0, qe.useRef)(Ze),
          Je = (0, qe.useRef)(null),
          ve = (0, qe.useRef)(null),
          pe = (0, qe.useRef)(null),
          Ae = (0, qe.useRef)(null),
          [ne, Ue] = (0, qe.useState)(null),
          [we, Ee] = (0, qe.useState)(ye),
          [Te, oe] = (0, qe.useState)(null),
          [ge, Ge] = (0, qe.useState)(null),
          [re, Be] = (0, qe.useState)(null),
          [Ce, fe] = (0, qe.useState)(null),
          Ie = (0, qe.useMemo)((() => le.map((ee => ee.tR))), [le]),
          ie = null !== ne && void 0 !== ne ? ne : ye,
          {
            viewStart: Oe,
            viewEnd: ce
          } = (0, qe.useMemo)((() => function(ee) {
            const Pe = ee.maxTick + 1,
              Ne = Math.max(1, Math.ceil(Pe / ee.zoomLevel)),
              Me = Math.floor(Ne / 2);
            let qe = ee.centerTick - Me;
            return qe = Math.max(0, Math.min(qe, ee.maxTick - Ne + 1)), {
              viewStart: qe,
              viewEnd: Math.min(ee.maxTick, qe + Ne - 1)
            }
          }({
            maxTick: Me,
            zoomLevel: Ze,
            centerTick: we
          })), [Me, Ze, we]);
        (0, qe.useEffect)((() => {
          if (null !== ne || null !== ve.current || null !== pe.current || null !== Ae.current) return;
          if (We.current) return void(We.current = !1);
          if (ke.current) return void(ke.current = !1);
          const ee = De.current !== Ze;
          De.current = Ze, ee && Ee(ye)
        }), [Ze, ye, ne]);
        const ae = (0, qe.useCallback)((ee => {
            let Pe = ph(ee, Me);
            return se && (Pe = Math.max(se.inTick, Math.min(Pe, se.outTick))), Pe
          }), [Me, se]),
          be = (0, qe.useCallback)((ee => {
            var Pe;
            const Ne = function(ee, Pe, Ne, Me) {
              const qe = null !== Ne && (ee < Ne.inTick || ee > Ne.outTick),
                ye = null !== Ne && null !== Me && Ne.inTick === Me.inTick && Ne.outTick === Me.outTick;
              return {
                tR: Math.max(0, ee - 3 * Pe),
                clearMark: qe && ye,
                pastMark: qe && !ye
              }
            }(ee, te, se, null !== (Pe = null === xe || void 0 === xe ? void 0 : xe.gameMark) && void 0 !== Pe ? Pe : null);
            Ne.clearMark && Se(), Ne.pastMark ? (Le(), Re(Ne.tR, {
              ignorePlaybackMark: !0
            })) : Re(Ne.tR)
          }), [null === xe || void 0 === xe ? void 0 : xe.gameMark, Se, Le, Re, se, te]),
          eP = (0, qe.useCallback)(((ee, Pe) => {
            const Ne = ae(ee);
            Re(Ne), Pe && Ee(Ne)
          }), [ae, Re]),
          PP = (0, qe.useCallback)(((ee, Pe) => {
            const Ne = ae(ee);
            Ue(Ne), me(Ne), eP(Ne, Pe)
          }), [ae, eP, me]),
          NP = (0, qe.useCallback)((() => {
            Ue((ee => (null !== ee && Ee(ee), null))), me(null)
          }), [me]),
          MP = (0, qe.useCallback)((() => {
            Be(null), fe(null)
          }), []),
          qP = (0, qe.useCallback)((ee => {
            const Pe = Ke.current;
            if (!Pe) return 0;
            return ph(nh(Th(ee, Pe), Oe, ce), Me)
          }), [Me, ce, Oe]),
          yP = (0, qe.useCallback)((ee => {
            const Pe = ze.current;
            if (!Pe) return 0;
            return ph(nh(Th(ee, Pe), 0, Me), Me)
          }), [Me]),
          YP = (0, qe.useMemo)((() => {
            if (!Te) return [...Ie];
            const ee = Ie.filter((ee => ee !== Te.fromTick));
            return ee.push(Te.previewTick), ee.sort(((ee, Pe) => ee - Pe)), ee
          }), [Ie, Te]),
          tP = (0, qe.useMemo)((() => {
            var ee;
            return ge && null !== (ee = le.find((ee => ee.tR === ge.tR))) && void 0 !== ee ? ee : null
          }), [le, ge]),
          lP = (0, qe.useMemo)((() => !!tP && le.some((ee => ee.tR > tP.tR))), [le, tP]);
        (0, qe.useEffect)((() => {
          ge && !tP && Ge(null)
        }), [ge, tP]), (0, qe.useEffect)((() => {
          if (!Ce) return () => {};
          const ee = ee => {
            "Escape" === ee.key && MP()
          };
          return window.addEventListener("keydown", ee), () => {
            window.removeEventListener("keydown", ee)
          }
        }), [MP, Ce]);
        const sP = (0, qe.useCallback)(((ee, Pe) => {
            MP(), Le(), Re(ee, {
              ignorePlaybackMark: !0
            }), Ge({
              tR: ee,
              rect: Pe.getBoundingClientRect()
            })
          }), [MP, Le, Re]),
          QP = (0, qe.useCallback)(((ee, Pe) => Ne => {
            0 === Ne.button && (Ne.stopPropagation(), Ge(null), MP(), Le(), Je.current = {
              fromTick: ee,
              startX: Ne.clientX,
              startY: Ne.clientY,
              didDrag: !1,
              track: Pe
            }, oe({
              fromTick: ee,
              previewTick: ee,
              track: Pe
            }), Ne.currentTarget.setPointerCapture(Ne.pointerId))
          }), [MP, Le]),
          xP = (0, qe.useCallback)((ee => {
            if (!Te) return;
            ee.stopPropagation();
            const Pe = Je.current;
            if (Pe && !Pe.didDrag) {
              const Ne = ee.clientX - Pe.startX,
                Me = ee.clientY - Pe.startY;
              Math.hypot(Ne, Me) > 5 && (Pe.didDrag = !0)
            }
            const Ne = "detail" === Te.track ? qP(ee.clientX) : yP(ee.clientX);
            Ne !== Te.previewTick && oe({
              ...Te,
              previewTick: Ne
            })
          }), [Te, qP, yP]),
          RP = (0, qe.useCallback)((ee => {
            if (!Te) return;
            ee.stopPropagation();
            const Pe = Je.current,
              Ne = "detail" === Te.track ? qP(ee.clientX) : yP(ee.clientX);
            Pe && !Pe.didDrag ? sP(Pe.fromTick, ee.currentTarget) : Ne !== Te.fromTick && he(Te.fromTick, Ne), oe(null), Je.current = null, ee.currentTarget.releasePointerCapture(ee.pointerId)
          }), [Te, he, sP, qP, yP]),
          LP = (0, qe.useCallback)((ee => {
            if (0 !== ee.button) return;
            Ge(null), Le();
            const Pe = qP(ee.clientX);
            ve.current = {
              pointerId: ee.pointerId,
              startX: ee.clientX,
              startY: ee.clientY,
              startTick: Pe,
              currentTick: Pe,
              didSelect: !1
            }, Be(null), fe(null), ee.currentTarget.setPointerCapture(ee.pointerId)
          }), [Le, qP]),
          mP = (0, qe.useCallback)((ee => {
            const Pe = ve.current;
            if (!Pe || Pe.pointerId !== ee.pointerId) return;
            const Ne = qP(ee.clientX);
            if (Pe.currentTick = Ne, !Pe.didSelect) {
              const Ne = ee.clientX - Pe.startX,
                Me = ee.clientY - Pe.startY;
              if (Math.hypot(Ne, Me) <= 5) return;
              Pe.didSelect = !0
            }
            const Me = Math.min(Pe.startTick, Ne),
              qe = Math.max(Pe.startTick, Ne);
            Be({
              startTick: Me,
              endTick: qe
            })
          }), [qP]),
          hP = (0, qe.useCallback)((ee => {
            const Pe = ve.current;
            if (!Pe || Pe.pointerId !== ee.pointerId) return;
            if (ve.current = null, ee.currentTarget.releasePointerCapture(ee.pointerId), !Pe.didSelect) return MP(), void eP(Pe.startTick, !0);
            const Ne = qP(ee.clientX),
              Me = Math.min(Pe.startTick, Ne),
              qe = Math.max(Pe.startTick, Ne),
              ye = {
                startTick: Me,
                endTick: qe
              };
            Be(ye);
            const Ye = Ke.current;
            if (!Ye) return;
            const te = Ye.getBoundingClientRect(),
              le = Ah(Me, Oe, ce) / 100,
              se = Ah(qe, Oe, ce) / 100,
              Qe = te.left + le * te.width,
              xe = te.left + se * te.width;
            fe({
              ...ye,
              rect: new DOMRect(Qe, te.top, Math.max(xe - Qe, 1), te.height)
            })
          }), [MP, eP, qP, ce, Oe]),
          uP = (0, qe.useCallback)((ee => Pe => {
            if (0 !== Pe.button) return;
            Pe.stopPropagation(), Ge(null), MP(), Le(), pe.current = {
              pointerId: Pe.pointerId,
              track: ee
            }, Pe.currentTarget.setPointerCapture(Pe.pointerId);
            const Ne = "detail" === ee ? qP(Pe.clientX) : yP(Pe.clientX);
            PP(Ne, !1)
          }), [MP, Le, PP, qP, yP]),
          HP = (0, qe.useCallback)((ee => {
            const Pe = pe.current;
            if (!Pe || Pe.pointerId !== ee.pointerId) return;
            ee.stopPropagation();
            const Ne = "detail" === Pe.track ? qP(ee.clientX) : yP(ee.clientX);
            PP(Ne, !1)
          }), [PP, qP, yP]),
          XP = (0, qe.useCallback)((ee => {
            const Pe = pe.current;
            Pe && Pe.pointerId === ee.pointerId && (ee.stopPropagation(), pe.current = null, ee.currentTarget.releasePointerCapture(ee.pointerId), NP())
          }), [NP]),
          dP = (0, qe.useCallback)((ee => {
            0 === ee.button && (MP(), Le(), Ae.current = {
              pointerId: ee.pointerId
            }, ee.currentTarget.setPointerCapture(ee.pointerId), PP(yP(ee.clientX), !0))
          }), [MP, Le, PP, yP]),
          VP = (0, qe.useCallback)((ee => {
            const Pe = Ae.current;
            Pe && Pe.pointerId === ee.pointerId && PP(yP(ee.clientX), !0)
          }), [PP, yP]),
          FP = (0, qe.useCallback)((ee => {
            const Pe = Ae.current;
            Pe && Pe.pointerId === ee.pointerId && (Ae.current = null, ee.currentTarget.releasePointerCapture(ee.pointerId), NP())
          }), [NP]),
          SP = (0, qe.useCallback)((ee => {
            const Pe = Math.max(1, ee.endTick - ee.startTick + 1),
              Ne = Me + 1,
              qe = Ne / Pe,
              ye = Math.max(1, Math.ceil(Ne / qe)),
              Ye = ee.startTick + Math.floor((ye - 1) / 2);
            ke.current = !0, De.current = qe, Ee(ph(Ye, Me)), je(qe), MP()
          }), [MP, Me, je]),
          ZP = (0, qe.useCallback)((ee => {
            de(ee), MP()
          }), [MP, de]),
          jP = (0, qe.useCallback)((ee => {
            Ve(ee), MP()
          }), [MP, Ve]),
          KP = (0, qe.useCallback)((ee => {
            Fe(ee), MP()
          }), [MP, Fe]),
          zP = (0, qe.useCallback)((() => {
            Se(), MP()
          }), [MP, Se]);
        (0, qe.useEffect)((() => {
          const ee = Ke.current;
          if (!ee) return () => {};
          const Pe = Pe => {
            Pe.preventDefault();
            const Ne = ph(nh(Th(Pe.clientX, ee), Oe, ce), Me),
              qe = Pe.deltaY < 0 ? "in" : "out",
              ye = Eh(Ze, qe);
            ye !== Ze && (We.current = !0, Ee(Ne), je(ye))
          };
          return ee.addEventListener("wheel", Pe, {
            passive: !1
          }), () => {
            ee.removeEventListener("wheel", Pe)
          }
        }), [Me, je, ce, Oe, Ze]);
        const WP = Ah(ie, Oe, ce),
          kP = oh(ie, Me),
          DP = oh(Oe, Me),
          JP = Me > 0 ? oh(ce, Me) : 100,
          vP = null !== se,
          pP = null !== (Pe = null === se || void 0 === se ? void 0 : se.inTick) && void 0 !== Pe ? Pe : 0,
          AP = null !== (Ne = null === se || void 0 === se ? void 0 : se.outTick) && void 0 !== Ne ? Ne : Me,
          nP = oh(pP, Me),
          UP = Math.max(oh(AP, Me) - nP, 0),
          wP = Ah(Math.max(pP, Oe), Oe, ce),
          EP = Ah(Math.min(AP, ce), Oe, ce),
          TP = Math.max(EP - wP, 0),
          oP = vP && AP >= Oe && pP <= ce,
          gP = Ah(pP, Oe, ce),
          GP = Ah(AP, Oe, ce),
          rP = vP && pP >= Oe && pP <= ce,
          BP = vP && AP >= Oe && AP <= ce,
          CP = oh(pP, Me),
          fP = oh(AP, Me),
          IP = null !== re && void 0 !== re ? re : Ce ? {
            startTick: Ce.startTick,
            endTick: Ce.endTick
          } : null,
          iP = IP ? Ah(Math.max(IP.startTick, Oe), Oe, ce) : 0,
          OP = IP ? Ah(Math.min(IP.endTick, ce), Oe, ce) : 0,
          cP = Math.max(OP - iP, 0),
          aP = null !== IP && IP.endTick >= Oe && IP.startTick <= ce,
          bP = (0, qe.useMemo)((() => gh(0, Me, te)), [Me, te]),
          eN = (0, qe.useMemo)((() => gh(Oe, ce, te)), [Oe, ce, te]),
          PN = (0, qe.useMemo)((() => YP.filter((ee => ee >= Oe && ee <= ce))), [YP, ce, Oe]),
          NN = (0, qe.useCallback)(((ee, Pe, Ne) => {
            const qe = "detail" === Pe ? Ah(ee, Oe, ce) : oh(ee, Me),
              ye = null !== Te && Ne === Te.fromTick,
              te = null !== ge && ge.tR === Ne;
            return (0, Qe.jsx)("button", {
              type: "button",
              className: Ye()("ReplayTimelineCameraKeyframeMarker", "detail" === Pe ? "Detail" : "Overview", {
                Dragging: ye,
                Selected: te
              }),
              style: {
                left: `${qe}%`
              },
              onPointerDown: QP(Ne, Pe),
              onPointerMove: xP,
              onPointerUp: RP,
              onPointerCancel: RP,
              "aria-label": `Camera keyframe at tick ${Ne}`
            }, `cam-${Pe}-${Ne}`)
          }), [QP, ge, RP, Te, Me, xP, ce, Oe]),
          MN = (0, qe.useCallback)((ee => Te && ee === Te.previewTick ? Te.fromTick : ee), [Te]);
        return Me <= 0 ? null : (0, Qe.jsxs)("div", {
          className: "ReplayTimeline",
          children: [ge && tP && (0, OY.createPortal)((0, Qe.jsx)(Mu, {
            keyframe: tP,
            anchor: ge,
            hasOutgoingSegment: lP,
            onClose: () => {
              Ge(null)
            },
            onApply: ue,
            onDelete: He,
            onUseCurrentCamera: Xe
          }), document.body), Ce && (0, OY.createPortal)((0, Qe.jsx)(qu, {
            anchor: Ce,
            hasPlaybackMark: vP,
            onClose: MP,
            onMark: ZP,
            onZoom: SP,
            onCrop: jP,
            onDeleteKeyframes: KP,
            onClearMark: zP
          }), document.body), (0, Qe.jsxs)("div", {
            className: Ye()("ReplayTimelineOverviewSection", {
              Hidden: Ze <= 1
            }),
            children: [(0, Qe.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, Qe.jsxs)("div", {
              ref: ze,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: dP,
              onPointerMove: VP,
              onPointerUp: FP,
              onPointerCancel: FP,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": Me,
              "aria-valuenow": ie,
              tabIndex: 0,
              children: [bP.map((ee => {
                const Pe = oh(ee, Me);
                return (0, Qe.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${Pe}%`
                  }
                }, ee)
              })), vP && (0, Qe.jsxs)(Qe.Fragment, {
                children: [(0, Qe.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${nP}%`,
                    width: `${UP}%`
                  }
                }), (0, Qe.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${CP}%`
                  },
                  "aria-hidden": !0
                }), (0, Qe.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${fP}%`
                  },
                  "aria-hidden": !0
                })]
              }), YP.map((ee => NN(ee, "overview", MN(ee)))), (0, Qe.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${DP}%`,
                  width: `${Math.max(JP-DP,.5)}%`
                }
              }), (0, Qe.jsx)("button", {
                type: "button",
                className: Ye()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== ne
                }),
                style: {
                  left: `${kP}%`
                },
                onPointerDown: uP("overview"),
                onPointerMove: HP,
                onPointerUp: XP,
                onPointerCancel: XP,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, Qe.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, Qe.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, Qe.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), xe && (0, Qe.jsx)(su, {
                moments: xe
              }), (0, Qe.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [Uh(Oe, te), " \u2013 ", Uh(ce, te), Ze > 1 && (0, Qe.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: wh(Ze)
                })]
              })]
            }), (0, Qe.jsxs)("div", {
              ref: Ke,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: LP,
              onPointerMove: mP,
              onPointerUp: hP,
              onPointerCancel: hP,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": Oe,
              "aria-valuemax": ce,
              "aria-valuenow": ie,
              tabIndex: 0,
              children: [eN.map((ee => {
                const Pe = Ah(ee, Oe, ce);
                return (0, Qe.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${Pe}%`
                  }
                }, ee)
              })), oP && (0, Qe.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${wP}%`,
                  width: `${TP}%`
                }
              }), rP && (0, Qe.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${gP}%`
                },
                "aria-label": `Play range start at tick ${pP}`
              }), BP && (0, Qe.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${GP}%`
                },
                "aria-label": `Play range end at tick ${AP}`
              }), aP && IP && (0, Qe.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${iP}%`,
                  width: `${cP}%`
                }
              }), xe && (0, Qe.jsx)(lu, {
                moments: xe,
                viewStart: Oe,
                viewEnd: ce,
                zR: te,
                onSeekMoment: be
              }), PN.map((ee => NN(ee, "detail", MN(ee)))), (0, Qe.jsx)("button", {
                type: "button",
                className: Ye()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== ne
                }),
                style: {
                  left: `${WP}%`
                },
                onPointerDown: uP("detail"),
                onPointerMove: HP,
                onPointerUp: XP,
                onPointerCancel: XP,
                "aria-label": "Scrub playhead"
              })]
            }), (0, Qe.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, Qe.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var xu = Ne(39114);
    const Ru = (0, qe.memo)((function(ee) {
      let {
        enabled: Pe
      } = ee;
      const Ne = (0, qe.useRef)(!1),
        Me = (0, qe.useRef)(null),
        [ye, te] = (0, qe.useState)(!1),
        le = (0, qe.useCallback)((ee => {
          Pe && 0 === ee.button && (Ne.current = !0, te(!0), Me.current = {
            x: ee.clientX,
            y: ee.clientY
          }, ee.currentTarget.setPointerCapture(ee.pointerId))
        }), [Pe]),
        se = (0, qe.useCallback)((ee => {
          if (!Pe || !Ne.current || !Me.current) return;
          const qe = ee.clientX - Me.current.x,
            ye = ee.clientY - Me.current.y;
          Me.current = {
            x: ee.clientX,
            y: ee.clientY
          }, me.gameBridge.send("dragReplayCamera", {
            dx: qe,
            dy: ye
          })
        }), [Pe]),
        xe = (0, qe.useCallback)((ee => {
          Ne.current && (Ne.current = !1, te(!1), Me.current = null, ee.currentTarget.releasePointerCapture(ee.pointerId))
        }), []);
      return Pe ? (0, Qe.jsx)("div", {
        className: Ye()("ReplayViewerCameraDragSurface", {
          Dragging: ye
        }),
        onPointerDown: le,
        onPointerMove: se,
        onPointerUp: xe,
        onPointerCancel: xe,
        "aria-hidden": !0
      }) : null
    }));
    var Lu = Ne(7295),
      mu = Ne(7286),
      hu = Ne(6840);
    const uu = (0, qe.memo)((function(ee) {
        var Pe, Ne, Me;
        let {
          anchorRect: ye,
          anchorRef: te,
          onClose: se
        } = ee;
        const xe = (0, qe.useRef)(null),
          Re = eu(xe, ye),
          [Le, me] = (0, qe.useState)(mu.c),
          he = (0, qe.useMemo)((() => Object.values(Le).every((ee => ee))), [Le]);
        (0, le.i)("replayViewer|uiVisibilityChanged", (() => {
          me((0, mu.c)())
        })), Pu(xe, se, te);
        const ue = (0, qe.useCallback)(((ee, Pe) => {
            (0, mu.f)(ee, Pe), me((0, mu.c)())
          }), []),
          He = (0, qe.useCallback)((ee => {
            for (const {
                group: Pe
              }
              of Lu.h)(0, mu.f)(Pe, ee);
            me((0, mu.c)())
          }), []),
          Xe = bh(ye);
        return (0, OY.createPortal)((0, Qe.jsxs)(Vq.e, {
          level: 3,
          ref: xe,
          className: Ye()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (Pe = null === Re || void 0 === Re ? void 0 : Re.placeBelow) && void 0 !== Pe && Pe,
            Positioned: null !== Re
          }),
          style: {
            left: `${null!==(Ne=null===Re||void 0===Re?void 0:Re.left)&&void 0!==Ne?Ne:Xe.left}px`,
            top: `${null!==(Me=null===Re||void 0===Re?void 0:Re.top)&&void 0!==Me?Me:Xe.top}px`
          },
          onPointerDown: ee => {
            ee.stopPropagation()
          },
          children: [(0, Qe.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, Qe.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, Qe.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, Qe.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, Qe.jsx)(hu.e, {
                checked: he,
                onChange: ee => {
                  He(ee.target.checked)
                }
              }), (0, Qe.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), Lu.h.map((ee => {
              let {
                group: Pe,
                label: Ne
              } = ee;
              return (0, Qe.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, Qe.jsx)(hu.e, {
                  checked: Le[Pe],
                  onChange: ee => {
                    ue(Pe, ee.target.checked)
                  }
                }), (0, Qe.jsx)("span", {
                  children: Ne
                })]
              }, Pe)
            }))]
          })]
        }), document.body)
      })),
      Hu = (0, qe.memo)((function(ee) {
        let {
          disabled: Pe
        } = ee;
        const Ne = (0, qe.useRef)(null),
          [Me, ye] = (0, qe.useState)(!1),
          [Ye, te] = (0, qe.useState)(null),
          le = (0, qe.useCallback)((() => {
            Ne.current && (te(Ne.current.getBoundingClientRect()), ye((ee => !ee)))
          }), []),
          se = (0, qe.useCallback)((() => {
            ye(!1)
          }), []);
        return (0, Qe.jsxs)(Qe.Fragment, {
          children: [(0, Qe.jsx)("div", {
            ref: Ne,
            children: (0, Qe.jsx)(Sq.e, {
              className: "ReplayViewerActionButton",
              onClick: le,
              disabled: Pe,
              children: (0, Qe.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), Me && Ye && (0, Qe.jsx)(uu, {
            anchorRect: Ye,
            anchorRef: Ne,
            onClose: se
          })]
        })
      })),
      Xu = ["freeCamUp", "freeCamDown"];

    function du(ee, Pe) {
      me.gameBridge.send("holdReplayFreecamVertical", {
        action: ee,
        held: Pe
      })
    }
    const Vu = (0, qe.memo)((function() {
      (0, qe.useEffect)((() => () => {
        ! function() {
          me.gameBridge.send("moveReplayFreecam", null);
          for (const ee of Xu) du(ee, !1)
        }()
      }), []);
      const ee = (0, qe.useCallback)((ee => {
          me.gameBridge.send("moveReplayFreecam", ee)
        }), []),
        Pe = (0, qe.useCallback)((ee => ({
          onTouchStart: Pe => {
            Pe.preventDefault(), Pe.stopPropagation(), du(ee, !0)
          },
          onTouchEnd: Pe => {
            Pe.preventDefault(), Pe.stopPropagation(), du(ee, !1)
          },
          onTouchCancel: Pe => {
            Pe.preventDefault(), Pe.stopPropagation(), du(ee, !1)
          }
        })), []);
      return (0, Qe.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, Qe.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, Qe.jsx)(LM, {
            onMove: ee,
            mode: "pinned"
          })
        }), (0, Qe.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, Qe.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...Pe("freeCamUp"),
            children: (0, Qe.jsx)(we.b, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, Qe.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...Pe("freeCamDown"),
            children: (0, Qe.jsx)(we.b, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var Fu = Ne(6143),
      Su = Ne(39135),
      Zu = Ne(39111),
      ju = Ne(39123),
      Ku = Ne(39132);
    const zu = [],
      Wu = (0, qe.memo)((function() {
        const ee = (0, JP.j)(),
          {
            gameState: Pe
          } = (0, Ve.m)(["gameState"]),
          Ne = "inGame" === Pe;
        return (0, ie.d)("replayViewerRequested", (ee => {
          (0, JP.h)("toggle" === ee ? !(0, JP.e)() : "open" === ee)
        })), (0, qe.useEffect)((() => {
          if (!Ne) return;
          const ee = (0, Jh.l)();
          (0, Dh.e)().then((Pe => null !== Pe ? ((0, JP.h)(!0), (0, xu.e)(Pe.bytes, Pe.source)) : null === ee ? void 0 : (0, Zu.g)(ee))).catch((ee => {
            (0, JP.h)(!0), (0, Su.f)(ee)
          }))
        }), [Ne]), ee ? (0, Qe.jsx)(ku, {}) : null
      })),
      ku = (0, qe.memo)((function() {
        var ee, Pe, Ne, Me, ye, te, le, se, xe, Re, Le, he, ue;
        const He = qe.useRef(null),
          [Xe, de] = (0, qe.useState)(1),
          [Fe, Se] = (0, qe.useState)(null),
          [Ze, je] = (0, qe.useState)(!1),
          {
            isTouchScreen: Ke
          } = (0, Ve.m)(["isTouchScreen"]),
          ze = (0, ie.m)("replay"),
          We = (0, ie.m)("replayEdits"),
          ke = null !== ze,
          De = null !== (ee = null === ze || void 0 === ze ? void 0 : ze.tR) && void 0 !== ee ? ee : 0,
          Je = null !== (Pe = null === ze || void 0 === ze ? void 0 : ze.totalTicks) && void 0 !== Pe ? Pe : 0,
          ve = Math.max(0, Je - 1),
          pe = null !== (Ne = null === ze || void 0 === ze ? void 0 : ze.playing) && void 0 !== Ne && Ne,
          Ae = null !== (Me = null === ze || void 0 === ze ? void 0 : ze.speed) && void 0 !== Me ? Me : 1,
          ne = null !== (ye = null === ze || void 0 === ze ? void 0 : ze.zR) && void 0 !== ye ? ye : 20,
          Ee = null !== Fe && void 0 !== Fe ? Fe : De,
          Te = null !== (te = null === ze || void 0 === ze ? void 0 : ze.freecam) && void 0 !== te && te,
          oe = null !== (le = null === ze || void 0 === ze ? void 0 : ze.cameraMode) && void 0 !== le ? le : "recording",
          ge = null !== (se = null === We || void 0 === We ? void 0 : We.cameraKeyframes) && void 0 !== se ? se : zu,
          Ge = null !== (xe = null === We || void 0 === We ? void 0 : We.playbackMark) && void 0 !== xe ? xe : null,
          re = (0, xu.h)(null !== (Re = null === ze || void 0 === ze ? void 0 : ze.id) && void 0 !== Re ? Re : null),
          Be = null !== (Le = null === We || void 0 === We ? void 0 : We.fileName) && void 0 !== Le ? Le : null,
          Ce = null !== (he = null === We || void 0 === We ? void 0 : We.unsavedChanges) && void 0 !== he && he,
          fe = null !== (ue = null === We || void 0 === We ? void 0 : We.suggestSaveAs) && void 0 !== ue && ue,
          Ie = (0, ie.m)("replayVideoExporting"),
          Oe = !Ie && ke && ("freecam" === oe || ("recording" === oe || "keyframe" === oe) && !pe),
          ce = Ke && ke && "freecam" === oe && !Ie && !Ze;
        (0, qN.e)(!0, !0, "ReplayViewerOverlay"), (0, qe.useEffect)((() => {
          me.gameBridge.send("syncReplayCameraMode", null)
        }), [Te]);
        const ae = (0, qe.useCallback)(((ee, Pe) => {
            me.gameBridge.send("seekReplay", {
              tR: ee,
              ignorePlaybackMark: null === Pe || void 0 === Pe ? void 0 : Pe.ignorePlaybackMark
            })
          }), []),
          be = (0, qe.useCallback)((() => {
            me.gameBridge.send("setReplayPlaying", !1)
          }), []),
          eP = (0, qe.useCallback)(((ee, Pe) => {
            me.gameBridge.send("moveReplayCameraKeyframe", {
              from: ee,
              to: Pe
            })
          }), []),
          PP = (0, qe.useCallback)((ee => {
            me.gameBridge.send("setReplayCameraKeyframe", ee)
          }), []),
          NP = (0, qe.useCallback)((ee => {
            me.gameBridge.send("deleteReplayCameraKeyframes", {
              start: ee,
              end: ee
            })
          }), []),
          MP = (0, qe.useCallback)((ee => {
            me.gameBridge.send("deleteReplayCameraKeyframes", {
              start: ee.startTick,
              end: ee.endTick
            })
          }), []),
          qP = (0, qe.useCallback)((() => me.gameBridge.lookup("replayCamera", null)), []),
          yP = (0, qe.useCallback)((ee => {
            Se(ee)
          }), []),
          YP = (0, qe.useCallback)((ee => {
            me.gameBridge.send("setReplayPlaybackMark", {
              inTick: ee.startTick,
              outTick: ee.endTick
            })
          }), []),
          tP = (0, qe.useCallback)((() => {
            me.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          lP = (0, qe.useCallback)((ee => {
            const Pe = me.gameBridge.latest("replay");
            if (null === Pe || ee.endTick <= ee.startTick) return;
            const Ne = ee.startTick,
              Me = ee.endTick;
            JM.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((ee => {
              var qe;
              if (!0 !== ee) return;
              if ((null === (qe = me.gameBridge.latest("replay")) || void 0 === qe ? void 0 : qe.id) !== Pe.id) return;
              me.gameBridge.send("cropReplay", {
                start: Ne,
                end: Me
              }) && ((0, xu.b)(Pe.id, Ne, Me), Se(null), de(1))
            }))
          }), []),
          sP = (0, qe.useCallback)(((ee, Pe) => {
            de(1), Se(null), (0, xu.e)(ee, Pe).catch(Su.f)
          }), []),
          QP = (0, qe.useCallback)(((ee, Pe) => {
            (0, ju.c)().then((Ne => {
              Ne && sP(ee, Pe)
            }))
          }), [sP]),
          xP = (0, qe.useCallback)((ee => {
            var Pe;
            const Ne = null === (Pe = ee.target.files) || void 0 === Pe ? void 0 : Pe[0];
            if (ee.target.value = "", !Ne) return;
            const Me = new FileReader;
            Me.onload = () => {
              QP(new Uint8Array(Me.result), {
                fileName: Ne.name
              })
            }, Me.onerror = () => {
              (0, Su.f)(Me.error)
            }, Me.readAsArrayBuffer(Ne)
          }), [QP]),
          RP = (0, qe.useCallback)((() => {
            const ee = () => {
              null !== He.current && (0, Fu.g)(He.current)
            };
            Sh() ? async function() {
              try {
                const [ee] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [Fh]
                }), Pe = await ee.getFile();
                return {
                  handle: ee,
                  bytes: new Uint8Array(await Pe.arrayBuffer())
                }
              } catch (ee) {
                if (Zh(ee)) return null;
                throw ee
              }
            }().then((ee => {
              ee && QP(ee.bytes, {
                fileHandle: ee.handle
              })
            })).catch((Pe => {
              console.error(Pe), JM.NotificationProvider.showPromptPopup({
                title: Su.c,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((Pe => {
                !0 === Pe && ee()
              }))
            })): ee()
          }), [QP]),
          LP = (0, qe.useCallback)((async function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let Pe;
            try {
              Pe = await kh(ee, {
                files: (0, CR.c)(),
                pickerSupported: Sh,
                chooseFile: jh,
                write: Kh,
                downloadSupported: IR.g,
                download: IR.i,
                onFallback: console.error
              })
            } catch (Ne) {
              return void(0, Su.g)("Failed to save recording", Ne)
            }
            "written" !== Pe && "downloaded" !== Pe || (() => {
              const ee = JM.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                ee.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          mP = (0, qe.useCallback)((ee => {
            me.gameBridge.send("replayAction", ee)
          }), []),
          hP = (0, qe.useCallback)((ee => {
            de((Pe => Eh(Pe, ee)))
          }), []),
          uP = (0, qe.useCallback)((ee => {
            if (!me.gameBridge.latest("replayVideoExporting")) switch (ee) {
              case "replayLoad":
                RP();
                break;
              case "replaySave":
                LP(!1);
                break;
              case "replaySaveAs":
                LP(!0);
                break;
              case "replayTimelineZoomIn":
                hP("in");
                break;
              case "replayTimelineZoomOut":
                hP("out")
            }
          }), [RP, LP, hP]);
        (0, ie.d)("replayUiActionRequested", uP);
        const HP = (0, qe.useCallback)((ee => {
            me.gameBridge.send("setReplayCameraMode", ee)
          }), []),
          XP = ke ? Sq.e : Sq.m,
          dP = Ce && !fe ? Sq.m : Sq.e,
          VP = Ce && fe ? Sq.m : Sq.e;
        return (0, Qe.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, Qe.jsx)(Ru, {
            enabled: Oe
          }), ce && (0, Qe.jsx)(Vu, {}), (0, Qe.jsx)("input", {
            ref: He,
            type: "file",
            accept: IR.c,
            className: "ReplayViewerFileInput",
            onChange: xP
          }), (0, Qe.jsxs)("div", {
            className: Ye()("ReplayViewerBar", {
              Collapsed: Ze
            }),
            children: [(0, Qe.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                Ze ? je(!1) : ke ? je(!0) : (0, JP.d)()
              },
              "aria-expanded": !Ze,
              "aria-label": Ze ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, Qe.jsx)(we.b, {
                name: Ze ? "angle-up" : "angle-down"
              })
            }), !Ze && (0, Qe.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [ke && Je > 0 && (0, Qe.jsx)(Qu, {
                maxTick: ve,
                displayTick: Ee,
                zR: ne,
                cameraKeyframes: ge,
                playbackMark: Ge,
                moments: re,
                onSeek: ae,
                onPause: be,
                onScrubTickChange: yP,
                onMoveCameraKeyframe: eP,
                onUpdateCameraKeyframe: PP,
                onDeleteCameraKeyframe: NP,
                onUseCurrentCamera: qP,
                onMarkRange: YP,
                onCropRange: lP,
                onDeleteKeyframesInRange: MP,
                onClearMark: tP,
                zoomLevel: Xe,
                onZoomLevelChange: de
              }, ve), (0, Qe.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, Qe.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, Qe.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [ke && (0, Qe.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== Be && void 0 !== Be ? Be : "Unsaved recording", Ce ? " *" : ""]
                    }), (0, Qe.jsxs)(XP, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        uP("replayLoad")
                      },
                      children: [(0, Qe.jsx)(dR.e, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, Qe.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, Qe.jsxs)(Sq.e, {
                      className: "ReplayViewerActionButton",
                      onClick: JP.d,
                      children: [(0, Qe.jsx)(dR.e, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, Qe.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, Qe.jsxs)(dP, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        uP("replaySave")
                      },
                      disabled: !ke,
                      children: [(0, Qe.jsx)(dR.e, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, Qe.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, Qe.jsxs)(Sq.e, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        me.gameBridge.send("leaveGame", {
                          reloadPath: (0, Ku.e)()
                        })
                      },
                      disabled: !ke,
                      children: [(0, Qe.jsx)(dR.e, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, Qe.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, Qe.jsxs)(VP, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        uP("replaySaveAs")
                      },
                      disabled: !ke,
                      children: [(0, Qe.jsx)(dR.e, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, Qe.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, Qe.jsxs)(Sq.e, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        me.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !ke || 0 === Je || Ie,
                      children: [(0, Qe.jsx)(dR.e, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, Qe.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, Qe.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Qe.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, Qe.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, Qe.jsx)(dR.e, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, Qe.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, Qe.jsx)(Ue.i, {
                        tooltipInner: (0, Qe.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, Qe.jsxs)(Sq.Z, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === oe,
                          onClick: () => {
                            HP("recording")
                          },
                          disabled: !ke,
                          children: ["Recorded ", (0, Qe.jsx)(we.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Qe.jsx)(Ue.i, {
                        tooltipInner: (0, Qe.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, Qe.jsxs)(Sq.Z, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === oe,
                          onClick: () => {
                            HP("freecam")
                          },
                          disabled: !ke,
                          children: ["Free ", (0, Qe.jsx)(we.b, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Qe.jsx)(Ue.i, {
                        tooltipInner: (0, Qe.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, Qe.jsxs)(Sq.Z, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === oe,
                          onClick: () => {
                            HP("keyframe")
                          },
                          disabled: !ke,
                          children: ["Preview ", (0, Qe.jsx)(we.b, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, Qe.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, Qe.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, Qe.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, Qe.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: Uh(Ee, ne)
                      }), (0, Qe.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, Qe.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: Uh(ve, ne)
                      })]
                    }), (0, Qe.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", Ee, " / ", ve]
                    })]
                  }), (0, Qe.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, Qe.jsxs)(Sq.e, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        mP("replaySkipBack")
                      },
                      disabled: !ke,
                      children: [(0, Qe.jsxs)("span", {
                        children: [" ", (0, Qe.jsx)(we.b, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, Qe.jsx)(dR.e, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, Qe.jsxs)(Sq.m, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        me.gameBridge.send("setReplayPlaying", !pe)
                      },
                      disabled: !ke,
                      children: [(0, Qe.jsxs)("span", {
                        children: [" ", pe ? (0, Qe.jsx)(we.b, {
                          name: "pause"
                        }) : (0, Qe.jsx)(we.b, {
                          name: "play"
                        }), " "]
                      }), (0, Qe.jsx)(dR.e, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, Qe.jsxs)(Sq.e, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        mP("replaySkipForward")
                      },
                      disabled: !ke,
                      children: [(0, Qe.jsxs)("span", {
                        children: [" ", (0, Qe.jsx)(we.b, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, Qe.jsx)(dR.e, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, Qe.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, Qe.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, Qe.jsxs)(Sq.m, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        mP("replayRecordKeyframe")
                      },
                      disabled: !ke,
                      children: [(0, Qe.jsx)(dR.e, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, Qe.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, Qe.jsx)(Hu, {
                      disabled: !ke
                    }), Ge && (0, Qe.jsx)(Sq.Z, {
                      className: "ReplayViewerActionButton",
                      onClick: tP,
                      disabled: !ke,
                      children: (0, Qe.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, Qe.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Qe.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, Qe.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Qe.jsx)(Sq.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          mP("replaySpeedDown")
                        },
                        disabled: !ke || (0, fR.g)(Ae),
                        children: (0, Qe.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, Qe.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [Ae, "\xd7"]
                      }), (0, Qe.jsx)(Sq.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          mP("replaySpeedUp")
                        },
                        disabled: !ke || (0, fR.d)(Ae),
                        children: (0, Qe.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, Qe.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Qe.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, Qe.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Qe.jsxs)(Sq.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          uP("replayTimelineZoomOut")
                        },
                        disabled: !ke || Xe <= vh[0],
                        children: [(0, Qe.jsx)("span", {
                          children: " \u2212 "
                        }), (0, Qe.jsx)(dR.e, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, Qe.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: wh(Xe)
                      }), (0, Qe.jsxs)(Sq.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          uP("replayTimelineZoomIn")
                        },
                        disabled: !ke || Xe >= vh[vh.length - 1],
                        children: [(0, Qe.jsx)("span", {
                          children: " + "
                        }), (0, Qe.jsx)(dR.e, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, Qe.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !ke && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var Du = Ne(1818);

    function Ju() {
      const [, ee] = (0, qe.useState)(0);
      return (0, le.i)("replayViewer|uiVisibilityChanged", (() => {
          ee((ee => ee + 1))
        })), (0, le.i)("replayViewer|replayLoaded", (() => {
          ee((ee => ee + 1))
        })),
        function() {
          if (!(0, Du.f)()) return {};
          const ee = {
              [Lu.d]: "true"
            },
            Pe = (0, mu.c)();
          for (const {
              group: Ne,
              dataAttr: Me
            }
            of Lu.h) Me && !Pe[Ne] && (ee[Me] = "true");
          return ee
        }()
    }
    var vu = Ne(38875),
      pu = Ne(12741);
    const Au = new Set(Object.values(fe.o));

    function nu(ee) {
      me.gameBridge.send("pressCustomButton", {
        id: ee,
        down: !0
      }), me.gameBridge.send("pressCustomButton", {
        id: ee,
        down: !1
      })
    }
    var Uu = Ne(12725);
    const wu = (0, qe.memo)((function() {
      var ee, Pe, Ne;
      const Me = (0, Fe.j)("customButtons");
      (0, qe.useEffect)((() => Me ? (me.gameBridge.send("bindCustomButtonKeys", Me.filter(pu.g).map((ee => {
        let {
          id: Pe,
          keycode: Ne
        } = ee;
        return {
          id: Pe,
          keycode: Ne
        }
      }))), () => {
        me.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [Me]);
      const ye = (0, Be.d)(),
        Ye = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.filter((ee => {
          return (0, pu.g)(ee) && !(ye && (Pe = ee.id, Au.has(Pe)));
          var Pe
        }))) && void 0 !== ee ? ee : [],
        te = (0, Uu.m)(),
        le = null !== (Pe = null === (Ne = (0, QN.d)()) || void 0 === Ne ? void 0 : Ne.hideButtonHints) && void 0 !== Pe && Pe,
        se = "customButton" !== (null === te || void 0 === te ? void 0 : te.kind) || le ? null : te.id,
        xe = Ye.length > 0,
        Re = (0, qe.useRef)(null);
      return (0, qe.useLayoutEffect)((() => {
        if (!xe) return () => {};
        const ee = Re.current,
          Pe = ee.closest(".InGameUi"),
          Ne = () => {
            Pe.style.setProperty("--custom-buttons-top", `${ee.offsetTop}px`)
          };
        Ne();
        const Me = new ResizeObserver(Ne);
        return Me.observe(ee), Me.observe(ee.parentElement), () => {
          Me.disconnect(), Pe.style.removeProperty("--custom-buttons-top")
        }
      }), [xe]), (0, Qe.jsx)("div", {
        ref: Re,
        className: "" + ((0, yN.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: Ye.map((ee => {
          var Pe, Ne;
          return (0, Qe.jsx)(Eu, {
            button: ee,
            padGlyph: ee.id === se && null !== (Pe = null === (Ne = (0, fP.d)()) || void 0 === Ne ? void 0 : Ne.getBoundButton("actionButton")) && void 0 !== Pe ? Pe : null
          }, ee.id)
        }))
      })
    }));

    function Eu(ee) {
      let {
        button: Pe,
        padGlyph: Ne
      } = ee;
      const Me = (0, qe.useRef)(null),
        ye = () => {
          null !== Me.current && (Me.current = null, me.gameBridge.send("pressCustomButton", {
            id: Pe.id,
            down: !1
          }))
        };
      (0, qe.useEffect)((() => ye), []);
      const Ye = (0, dM.b)(ye, {
          pressesOnPointerDown: !0
        }),
        te = ee => {
          Me.current === ee.pointerId && ye()
        };
      return (0, Qe.jsxs)("div", {
        className: "CustomIcon",
        ...Ye,
        onLostPointerCapture: te,
        children: [(0, Qe.jsx)(Ge.c, {
          icon: Pe.icon,
          keyboardHint: (0, pu.e)(Pe.keycode),
          padGlyph: Ne,
          onPointerDown: ee => {
            try {
              ee.currentTarget.setPointerCapture(ee.pointerId)
            } catch {
              return
            }
            null === Me.current && me.gameBridge.send("pressCustomButton", {
              id: Pe.id,
              down: !0
            }), Me.current = ee.pointerId
          },
          onPointerUp: te,
          onPointerCancel: te,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), Pe.description && (0, Qe.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: Pe.description
        })]
      })
    }
    const Tu = {
        [fe.o.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [fe.o.next]: "sessionBasedGame:spectatorNextPlayer",
        [fe.o.swapView]: "sessionBasedGame:spectatorSwapView",
        [fe.o.flyFree]: "sessionBasedGame:spectatorFreecam",
        [fe.o.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [fe.o.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      ou = new Set([fe.o.previous, fe.o.next, fe.o.swapView]);

    function gu(ee, Pe) {
      return [...document.querySelectorAll(ee)].flatMap((ee => {
        const Ne = ee.getBoundingClientRect();
        return Ne.width > 0 && Pe(Ne) && "hidden" !== getComputedStyle(ee).visibility ? [Ne] : []
      }))
    }

    function Gu(ee) {
      return null === ee.watching ? "flying" : ee.close ? "close" : "chase"
    }
    const ru = (0, qe.memo)((function() {
        const ee = (0, Fe.j)("_spectatorHud"),
          {
            t: Pe
          } = (0, Ze.D)();
        return ee ? (0, Qe.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": Gu(ee),
          children: (0, Qe.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, Qe.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, Qe.jsx)(we.b, {
                name: "eye"
              }), Pe("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      Bu = (0, qe.memo)((function() {
        const ee = (0, Fe.j)("_spectatorHud"),
          Pe = (0, Fe.j)("customButtons"),
          {
            t: Ne
          } = (0, Ze.D)();
        if (!ee) return null;
        const Me = (null !== Pe && void 0 !== Pe ? Pe : []).filter((ee => void 0 !== Tu[ee.id]));
        return 0 === Me.length ? null : (0, Qe.jsx)(Cu, {
          children: Me.map((ee => (0, Qe.jsx)(fu, {
            button: ee,
            label: Ne(Tu[ee.id])
          }, ee.id)))
        })
      }));

    function Cu(ee) {
      let {
        children: Pe
      } = ee;
      const Ne = (0, qe.useRef)(null),
        {
          isTouchScreen: Me
        } = (0, Ve.m)(["isTouchScreen"]),
        ye = (0, qe.useRef)(null);
      return (0, le.i)(hP.e, (() => {
        var ee;
        null === (ee = ye.current) || void 0 === ee || ee.call(ye)
      })), (0, qe.useLayoutEffect)((() => {
        const ee = Ne.current;
        if (!Me || !ee) return;
        const Pe = () => {
          ee.style.removeProperty("translate");
          const Pe = ee.getBoundingClientRect(),
            Ne = gu(".JoystickBase, .TouchSprintHit", (ee => ee.left < Pe.right && ee.right > Pe.left && ee.bottom > Pe.top)).map((ee => ee.top)),
            Me = (0, hP.m)(Pe.left, Pe.right, -1 / 0);
          null !== Me && Ne.push(Me);
          let qe = 0 === Ne.length ? 0 : Pe.bottom + 6 - Math.min(...Ne);
          for (let ee = 0; qe > 0 && ee < 3; ee++) {
            const ee = Pe.top - qe,
              Ne = Pe.bottom - qe,
              Me = gu(".Joystick.Resting .JoystickBase, .TouchSprintHit", (Me => Me.left < Pe.right && Me.right > Pe.left && Me.top < Ne + 6 && Me.bottom > ee)).map((ee => ee.top));
            if (0 === Me.length) break;
            qe = Pe.bottom + 6 - Math.min(...Me)
          }
          qe > 0 && ee.style.setProperty("translate", `0 ${-Math.ceil(qe)}px`)
        };
        ye.current = Pe, Pe();
        const qe = new ResizeObserver(Pe);
        return qe.observe(ee), qe.observe(ee.parentElement), window.addEventListener("resize", Pe), () => {
          ye.current = null, qe.disconnect(), window.removeEventListener("resize", Pe), ee.style.removeProperty("translate")
        }
      }), [Me]), (0, Qe.jsx)("div", {
        ref: Ne,
        className: "SpectatorControlsBar",
        children: Pe
      })
    }

    function fu(ee) {
      let {
        button: Pe,
        label: Ne
      } = ee;
      const Me = Pe.id === fe.o.playAgain,
        qe = ou.has(Pe.id),
        ye = Me ? Sq.m : Sq.e,
        te = (0, pu.e)(Pe.keycode);
      return (0, Qe.jsx)(ye, {
        className: Ye()("SpectatorButton", {
          SpectatorIconButton: qe,
          SpectatorPlayAgain: Me
        }),
        onClick: () => {
          nu(Pe.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: qe ? Ne : void 0,
        title: qe ? void 0 === te ? Ne : `${Ne} (${te})` : void 0,
        children: (0, Qe.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, Qe.jsx)(we.b, {
            name: Pe.icon
          }), !qe && (0, Qe.jsxs)(Qe.Fragment, {
            children: [(0, Qe.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: Ne
            }), (0, Qe.jsx)(dR.e, {
              className: "SpectatorButtonKey",
              keyCode: Pe.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var Iu = Ne(42347),
      iu = Ne(1150);

    function Ou(ee) {
      const Pe = Ve.d.get("clientEscMenuOptions");
      return "mouse" === ee ? Pe.mouseSensitivity : (0, iu.p)(Pe)
    }
    const cu = (0, qe.memo)((function() {
      const ee = (0, Fe.j)("_spectatorHud");
      return ee && null !== ee.watching ? (0, Qe.jsx)(au, {}) : null
    }));

    function au() {
      const ee = (0, qe.useRef)(null);
      return (0, qe.useEffect)((() => {
        const Pe = ee.current,
          Ne = (0, LN.o)(Pe);
        let Me = null;
        const qe = ee => {
            if (null !== Me && Me.pointerId !== ee.pointerId) return;
            const Ne = 0 === ee.button || 2 === ee.button && "mouse" === ee.pointerType;
            if (Me = Ne ? {
                pointerId: ee.pointerId,
                button: ee.button,
                x: ee.clientX,
                y: ee.clientY,
                dragging: !1,
                lastX: ee.clientX,
                lastY: ee.clientY,
                sensitivity: Ou(ee.pointerType)
              } : null, null !== Me) try {
              Pe.setPointerCapture(ee.pointerId)
            } catch {}
          },
          ye = (ee, Pe) => {
            if (ee.dragging)(0, Iu.d)(Pe.clientX - ee.lastX, Pe.clientY - ee.lastY, ee.sensitivity);
            else {
              if (Math.hypot(Pe.clientX - ee.x, Pe.clientY - ee.y) <= 12) return;
              ee.dragging = !0
            }
            ee.lastX = Pe.clientX, ee.lastY = Pe.clientY
          },
          Ye = ee => {
            var Pe;
            (null === (Pe = Me) || void 0 === Pe ? void 0 : Pe.pointerId) === ee.pointerId && ye(Me, ee)
          },
          te = ee => {
            var Pe;
            if ((null === (Pe = Me) || void 0 === Pe ? void 0 : Pe.pointerId) !== ee.pointerId) return;
            const Ne = Me;
            Me = null, Ne.dragging ? ye(Ne, ee) : Ne.button === ee.button && Math.hypot(ee.clientX - Ne.x, ee.clientY - Ne.y) <= 12 && nu(2 === Ne.button ? fe.o.previous : fe.o.view)
          },
          le = ee => {
            var Pe;
            (null === (Pe = Me) || void 0 === Pe ? void 0 : Pe.pointerId) === ee.pointerId && (Me = null)
          };
        return Pe.addEventListener("pointerdown", qe), Pe.addEventListener("pointermove", Ye), Pe.addEventListener("pointerup", te), Pe.addEventListener("pointercancel", le), Pe.addEventListener("lostpointercapture", le), () => {
          Ne(), Pe.removeEventListener("pointerdown", qe), Pe.removeEventListener("pointermove", Ye), Pe.removeEventListener("pointerup", te), Pe.removeEventListener("pointercancel", le), Pe.removeEventListener("lostpointercapture", le), (0, Iu.f)()
        }
      }), []), (0, Qe.jsx)("div", {
        ref: ee,
        className: "SpectatorViewCatcher"
      })
    }
    var bu = Ne(4247);
    const eH = function(ee) {
        const Pe = new URLSearchParams(ee).get("prepaint");
        return "zero" === Pe || "near" === Pe || "off" === Pe ? Pe : null
      }("undefined" === typeof window ? "" : window.location.search),
      PH = (NH = eH, MH = cY.e.prepaint_near_v1, "off" === NH ? null : null !== NH && void 0 !== NH ? NH : "near" === MH ? "near" : null);
    var NH, MH;

    function qH(ee) {
      null !== eH && "off" !== eH && console.log(`[prepaint] ${ee} at ${Math.round(performance.now())} ms`)
    }
    var yH = Ne(42351),
      YH = Ne(12828);

    function tH(ee) {
      return function(ee) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return ee("hidden"), () => {};
        let Pe, Ne = !1;
        const Me = Me => {
            Ne || (Ne = !0, cancelAnimationFrame(qe), clearTimeout(Pe), clearTimeout(ye), ee(Me))
          },
          qe = requestAnimationFrame((() => {
            Pe = setTimeout((() => {
              Me("frame")
            }), 0)
          })),
          ye = setTimeout((() => {
            Me("backstop")
          }), 1e3);
        return () => {
          Ne = !0, cancelAnimationFrame(qe), clearTimeout(Pe), clearTimeout(ye)
        }
      }((Pe => {
        qH(`starting what waited for the show (${Pe})`), (0, OY.unstable_batchedUpdates)(ee)
      }))
    }
    const lH = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    const sH = (0, Ne(4464).c)() ? (0, qe.lazy)((() => Promise.all([Ne.e(275), Ne.e(320), Ne.e(273), Ne.e(306)]).then((() => Ne(55042))))) : null,
      QH = (0, qe.memo)((function(ee) {
        let {
          shown: Pe
        } = ee;
        const Ne = function(ee) {
            const [Pe] = (0, qe.useState)((() => new ue.g(ee, null === PH || ee ? null : tH)));
            return (0, qe.useEffect)((() => () => {
              Pe.dispose()
            }), [Pe]), Pe
          }(Pe),
          [ye] = (0, qe.useState)((() => Pe ? null : new yH.e(void 0, void 0, (ee => {
            Me.b.noteWorkDuringAdmissionWait(ee)
          }))));
        return (0, qe.useEffect)((() => null === ye ? void 0 : (0, yH.m)(ye)), [ye]), (0, qe.useLayoutEffect)((() => {
          Pe && (null === ye || void 0 === ye || ye.show(), Ne.show())
        }), [Pe, Ne, ye]), (0, Qe.jsx)(ue.d.Provider, {
          value: Ne,
          children: (0, Qe.jsx)(yH.b.Provider, {
            value: ye,
            children: (0, Qe.jsx)(xH, {})
          })
        })
      })),
      xH = (0, qe.memo)((function() {
        const {
          isUiHidden: ee,
          isUiHiddenByCamera: Pe,
          isUiHiddenByPostMatch: Ne,
          isChatFoldedByPostMatch: Me,
          worldPanelHud: ye,
          isTouchScreen: te
        } = (0, Ve.m)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), le = (0, Cx.d)(), se = Ju(), xe = (0, ue.m)(), Re = (0, qe.useRef)(null), Le = (0, Fe.j)("showKillfeed");
        return function() {
            const ee = (0, ue.m)();
            (0, qe.useEffect)((() => ee.whenShown(He)), [ee])
          }(),
          function() {
            const ee = (0, Fe.j)("inventoryColourOverride");
            (0, qe.useEffect)((() => {
              if (!ee) return;
              const {
                panel: Pe,
                slot: Ne,
                slotSelected: Me,
                slotUnavailable: qe
              } = iP(ee), ye = document.documentElement.style;
              return ye.setProperty("--InventoryPanelColour", Pe), ye.setProperty("--InventorySlotColour", Ne), ye.setProperty("--InventorySlotSelectedColour", Me), ye.setProperty("--InventorySlotUnavailableColour", qe), () => {
                ye.removeProperty("--InventoryPanelColour"), ye.removeProperty("--InventorySlotColour"), ye.removeProperty("--InventorySlotSelectedColour"), ye.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [ee])
          }(), PN(), (0, qe.useLayoutEffect)((() => xe.atShow((() => {
            var ee;
            null === (ee = Re.current) || void 0 === ee || ee.classList.remove("PreMounted")
          }))), [xe]),
          function(ee, Pe) {
            const Ne = (0, qe.useContext)(yH.b);
            (0, qe.useEffect)((() => {
              const Me = PH;
              if (null === Me || null === Ne || Pe.shown) return;
              let qe = !1,
                ye = null;
              const Ye = () => {
                  var Pe, Ne, qe;
                  null === (Pe = ye) || void 0 === Pe || Pe(), ye = null, null === (Ne = ee.current) || void 0 === Ne || Ne.classList.remove(lH[Me]), null === (qe = ee.current) || void 0 === qe || qe.removeAttribute("inert")
                },
                te = Ne.whenAllMounted((() => {
                  const Pe = ee.current;
                  null === Pe || Ve.d.get("isAppSkipped") ? qH(null === Pe ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (qe = !0, Pe.setAttribute("inert", ""), Pe.classList.add(lH[Me]), qH(`drawing ${Me}`), ye = (0, YH.e)((() => {
                    ye = null, Ye(), qH("drawn")
                  })))
                })),
                le = Pe.atShow((() => {
                  null !== ye ? (Ye(), qH("cut short as the UI showed")) : qe || qH("not drawn before the UI showed")
                }));
              return () => {
                te(), le(), Ye()
              }
            }), [ee, Pe, Ne])
          }(Re, xe), (0, Qe.jsxs)(Qe.Fragment, {
            children: [(0, Qe.jsxs)("div", {
              ref: Re,
              className: Ye()("InGameUi", {
                PreMounted: !xe.shown,
                Hidden: ee,
                HiddenByCamera: Pe,
                HiddenByPostMatch: Ne,
                ChatFoldedByPostMatch: Me,
                HiddenByWorldPanel: null !== ye,
                WorldPanelTouchControl: "touchControls" === ye
              }),
              ...se,
              children: [(0, Qe.jsxs)(yH.f, {
                children: [(0, Qe.jsx)(cu, {}), (0, Qe.jsx)(Zy.c, {}), (0, Qe.jsx)(ky, {})]
              }), (0, Qe.jsx)(ue.j, {
                children: (0, Qe.jsx)(Jy, {})
              }), (0, Qe.jsxs)(yH.f, {
                children: [(0, Qe.jsx)(LR, {}), (0, Qe.jsx)(FR, {}), te && (0, Qe.jsx)(ZR, {})]
              }), (0, Qe.jsxs)(yH.f, {
                children: [(0, Qe.jsx)(xq, {}), (0, Qe.jsx)(by, {}), (0, Qe.jsx)(HY, {}), (0, Qe.jsx)(VY, {}), (0, Qe.jsx)(jY, {})]
              }), (0, Qe.jsx)(ue.j, {
                children: (0, Qe.jsx)(Py, {
                  children: (0, Qe.jsx)(ey, {})
                })
              }), (0, Qe.jsx)(ue.j, {
                children: (0, Qe.jsx)(hy, {})
              }), (0, Qe.jsxs)(yH.f, {
                children: [(0, Qe.jsx)(HR.c, {}), (0, Qe.jsx)(Wu, {})]
              }), null, (0, Qe.jsxs)(yH.f, {
                children: [(0, Qe.jsx)(nR.c, {}), (0, Qe.jsx)(UR.e, {})]
              }), (0, Qe.jsx)(yH.f, {
                children: (0, Qe.jsx)(Lq.p, {})
              }), (0, Qe.jsx)(yH.f, {
                children: (0, Qe.jsx)(XH, {
                  showChat: le
                })
              }), (0, Qe.jsxs)(yH.f, {
                children: [(0, Qe.jsx)(ER, {}), (0, Qe.jsx)(uR, {}), (0, Qe.jsx)(ru, {}), (0, Qe.jsx)(Lq.l, {})]
              }), (0, Qe.jsxs)("div", {
                className: Ye()("RightElements", {
                  RightElementsTouchscreen: te
                }),
                "data-camera-keeper-host": "",
                children: [(0, Qe.jsxs)("div", {
                  className: Ey.m,
                  "data-holds-camera-keeper": "",
                  children: [(0, Qe.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, Qe.jsx)(yH.f, {
                      children: (0, Qe.jsx)(tR.c, {})
                    }), (0, Qe.jsx)(yH.f, {
                      children: (0, Qe.jsx)(Ee, {})
                    }), (0, Qe.jsxs)("div", {
                      className: Ey.q,
                      "data-holds-camera-keeper": "",
                      children: [(0, Qe.jsx)(yH.f, {
                        children: (0, Qe.jsx)(wY.b, {})
                      }), yN.featureFlags.useSocialFeatures && (0, Qe.jsx)(ue.j, {
                        children: (0, Qe.jsx)(EY.d, {
                          placement: "inGame"
                        })
                      })]
                    }), yN.featureFlags.useSocialFeatures && (0, Qe.jsx)(ue.j, {
                      children: (0, Qe.jsx)(iY, {})
                    }), yN.featureFlags.useSocialFeatures && (0, Qe.jsx)(ue.j, {
                      children: (0, Qe.jsx)(Yt, {})
                    }), Le && (0, Qe.jsx)(ue.j, {
                      children: (0, Qe.jsx)(fy, {})
                    }), (0, Qe.jsx)(yH.f, {
                      children: (0, Qe.jsx)(vu.c, {})
                    })]
                  }), yN.featureFlags.useSocialFeatures && (0, Qe.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, Qe.jsx)(yH.f, {
                      children: (0, Qe.jsx)(xR.c, {})
                    })
                  })]
                }), (0, Qe.jsxs)(yH.f, {
                  children: [(0, Qe.jsx)(Lq.c, {
                    placement: "topRight"
                  }), (0, Qe.jsx)(dH, {})]
                })]
              }), sH && (0, Qe.jsx)(qe.Suspense, {
                fallback: null,
                children: (0, Qe.jsx)(sH, {})
              }), (0, Qe.jsx)("div", {
                className: "LeftCentre",
                children: (0, Qe.jsx)(yH.f, {
                  children: (0, Qe.jsx)(wu, {})
                })
              }), (0, Qe.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": te ? "" : void 0,
                children: [(0, Qe.jsxs)(ue.j, {
                  children: [(0, Qe.jsx)(de.f, {}), (0, Qe.jsx)(pe, {})]
                }), (0, Qe.jsx)(yH.f, {
                  children: (0, Qe.jsx)(LH, {})
                }), (0, Qe.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": te ? "" : void 0,
                  children: [(0, Qe.jsx)("div", {
                    className: Ye()("BottomLeftElements", {
                      Touch: te
                    }),
                    children: (0, Qe.jsxs)(yH.f, {
                      children: [(0, Qe.jsx)(xt, {}), !te && (0, Qe.jsx)(bu.d, {})]
                    })
                  }), (0, Qe.jsx)(yH.f, {
                    children: (0, Qe.jsx)(HH, {
                      isTouchScreen: te
                    })
                  }), (0, Qe.jsx)(yH.f, {
                    children: (0, Qe.jsx)(zY, {
                      isTouchScreen: te
                    })
                  })]
                })]
              }), (0, Qe.jsx)("div", {
                className: "MiddleLeft"
              }), te && (0, Qe.jsx)(yH.f, {
                children: (0, Qe.jsx)(TM, {})
              }), (0, Qe.jsx)("div", {
                className: "CameraFadeHost",
                ref: LN.n
              })]
            }), (0, Qe.jsx)(ue.j, {
              children: (0, Qe.jsx)(rR.b, {})
            }), (0, Qe.jsx)(ue.j, {
              children: (0, Qe.jsx)(pR, {})
            }), (0, Qe.jsx)(yH.f, {
              first: !0,
              children: (0, Qe.jsx)(Bx, {})
            }), (0, Qe.jsx)(yH.f, {
              first: !0,
              children: (0, Qe.jsx)(BR.k, {})
            }), (0, Qe.jsx)(ue.j, {
              children: (0, Qe.jsx)(RH, {})
            })]
          })
      }));

    function RH() {
      return (0, qe.useEffect)((() => {
        const ee = setTimeout((() => {
          (0, Le.h)()
        }), 0);
        return () => {
          clearTimeout(ee), Le.l.JH(!1)
        }
      }), []), null
    }
    const LH = (0, qe.memo)((function() {
        const ee = (0, le.k)("aimingOverlay", "none");
        (0, We.d)();
        const Pe = (0, Fe.m)("middleTextUpper"),
          Ne = (0, Fe.m)("middleTextLower"),
          Me = "sniper" === ee;
        return (0, Qe.jsxs)("div", {
          className: "MiddleTextBottom",
          style: Me ? {
            visibility: "hidden"
          } : {},
          children: [(0, Qe.jsx)(uH, {
            text: Pe,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: mH,
            shown: !Me
          }), (0, Qe.jsx)(uH, {
            text: Ne,
            className: "MiddleText",
            maxHeightFraction: hH,
            shown: !Me
          })]
        })
      })),
      mH = .3,
      hH = .2;

    function uH(ee) {
      let {
        text: Pe,
        className: Ne,
        maxHeightFraction: Me,
        shown: ye
      } = ee;
      const Ye = (0, qe.useRef)(null),
        te = (0, qe.useRef)(null);
      return function(ee, Pe, Ne, Me) {
        (0, qe.useLayoutEffect)((() => {
          const Me = ee.current,
            qe = Pe.current;
          if (!Me || !qe) return;
          let ye = -1,
            Ye = -1;
          const te = ee => (qe.style.setProperty("zoom", String(ee)), Me.getBoundingClientRect().height),
            le = () => {
              const ee = document.documentElement.clientHeight * Ne;
              let Pe = 1;
              if (te(1) > ee) {
                let Ne = .5,
                  Me = 1;
                for (let Pe = 0; Pe < 6; Pe++) {
                  const Pe = (Ne + Me) / 2;
                  te(Pe) <= ee ? Ne = Pe : Me = Pe
                }
                Pe = Ne
              }
              Ye = te(Pe), ye = Me.getBoundingClientRect().width
            };
          le();
          let se = 0;
          const Qe = () => {
              cancelAnimationFrame(se), se = requestAnimationFrame(le)
            },
            xe = new ResizeObserver((() => {
              const {
                width: ee,
                height: Pe
              } = Me.getBoundingClientRect();
              ee === ye && Pe === Ye || Qe()
            }));
          return xe.observe(Me), window.addEventListener("resize", Qe), () => {
            xe.disconnect(), window.removeEventListener("resize", Qe), cancelAnimationFrame(se), qe.style.removeProperty("zoom")
          }
        }), [ee, Pe, Ne, Me])
      }(Ye, te, Me, Pe.content), (0, Mq.f)(ye && Pe.hasText, te, Pe.content), (0, Qe.jsx)("div", {
        ref: Ye,
        className: "MiddleTextFit",
        children: (0, Qe.jsx)(wR, {
          ref: te,
          text: Pe,
          className: Ne
        })
      })
    }
    const HH = (0, qe.memo)((function(ee) {
        let {
          isTouchScreen: Pe
        } = ee;
        const Ne = (0, le.k)("aimingOverlay", "none");
        (0, We.d)();
        const Me = (0, Fe.j)("useInventory"),
          qe = Pe ? 1 : CP.e.scale();
        return (0, Qe.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === Ne ? "hidden" : void 0,
            zoom: 1 === qe ? void 0 : qe
          },
          children: [(0, Qe.jsx)(xe, {}), (0, Qe.jsx)(Lq.c, {}), (0, Qe.jsx)(Bu, {}), (0, Qe.jsx)(mq, {}), (0, Qe.jsx)(ue.j, {
            children: (0, Qe.jsx)(sR, {})
          }), (0, Qe.jsxs)("div", {
            className: "HotBarRow",
            children: [Me ? (0, Qe.jsx)(TP, {}) : (0, Qe.jsx)(gP, {}), (0, Qe.jsx)(IP, {})]
          })]
        })
      })),
      XH = (0, qe.memo)((function(ee) {
        let {
          showChat: Pe
        } = ee;
        const {
          t: Ne
        } = (0, Ze.D)(), {
          clientEscMenuOptions: Me,
          sessionReplayRecording: ye,
          isTouchScreen: te
        } = (0, Ve.m)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, We.d)();
        const {
          userContext: le,
          isUserContextUpdating: se
        } = (0, Xe.d)(), xe = (0, Fe.j)("hideCoordinates"), {
          lobbyName: Le,
          shownLobbyName: me
        } = (0, ie.m)("connectedGame"), he = (0, Re.d)(), [ue, He] = (0, qe.useState)(null);
        (0, qe.useEffect)((() => {
          se || TY.c.getFavouriteLobbies(le).then((ee => {
            console.log("Got favourite lobbies", ee), He(ee)
          }))
        }), [se, le]);
        const de = (0, qe.useRef)(null);
        return (0, qe.useLayoutEffect)((() => {
          const ee = de.current,
            Pe = document.documentElement,
            Ne = new ResizeObserver((() => {
              Pe.style.setProperty("--InGameHeaderRowsHeight", `${ee.offsetHeight}px`)
            }));
          return Ne.observe(ee), () => {
            Ne.disconnect(), Pe.style.removeProperty("--InGameHeaderRowsHeight")
          }
        }), []), UY(de), (0, Qe.jsxs)(Qe.Fragment, {
          children: [(0, Qe.jsxs)("div", {
            className: Ye()(Ey.k, {
              Touchscreen: te
            }),
            ref: de,
            children: [(0, Qe.jsxs)("div", {
              className: "InGameHeader",
              children: [(0, Qe.jsxs)("div", {
                className: "InGameHeaderLogo",
                onMouseDown: ee => {
                  ee.stopPropagation(), ee.preventDefault()
                },
                onClick: () => {
                  xP.h.toggleFromKey(RP.E)
                },
                children: [(0, Qe.jsx)(St.b, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), (0, Qe.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, Qe.jsxs)("div", {
                className: "InGameHeaderGameName",
                children: [null === he && (0, Qe.jsx)(St.b, {}), he]
              }), (0, Qe.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, Qe.jsx)("div", {
                className: "InGameHeaderLobbyName",
                children: me
              }), (0, Ot.t)(Le) && (0, Qe.jsx)(Ue.i, {
                tooltipInner: (0, Qe.jsx)("div", {
                  children: Ne(null !== ue && ue.includes(Le) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
                }),
                children: (0, Qe.jsx)("div", {
                  children: (0, Qe.jsx)(Sq.x, {
                    isLiked: null !== ue && ue.includes(Le),
                    onClick: () => {
                      try {
                        if (!ue) return;
                        ue.includes(Le) ? (TY.c.unfavouriteLobby(le, Le).catch((ee => {
                          console.error("Failed to favourite lobby", ee)
                        })), He(ue.filter((ee => ee !== Le)))) : (TY.c.favouriteLobby(le, Le).catch((ee => {
                          console.error("Failed to favourite lobby", ee)
                        })), He([...ue, Le]))
                      } catch (ee) {
                        console.error("Failed to like lobby", ee)
                      }
                    },
                    isLoading: null === ue
                  })
                })
              }), (0, Qe.jsx)(GR, {})]
            }), (0, Qe.jsx)(NR, {
              show: Me.showFPS,
              asText: ye
            }), !xe && Me.showCoordinates && (0, Qe.jsx)(yR, {}), !xe && Me.showChunkCoordinates && (0, Qe.jsx)(YR, {}), (0, Qe.jsx)(TR, {})]
          }), (0, Qe.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, Qe.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: Pe && (0, Qe.jsx)(vN, {})
            })
          })]
        })
      })),
      dH = (0, qe.memo)((function() {
        var ee, Pe;
        (0, We.d)();
        const Ne = (0, Fe.m)("RightInfoText"),
          Me = null !== (ee = null === (Pe = (0, Fe.j)("survivalOnboarding")) || void 0 === Pe ? void 0 : Pe.goals) && void 0 !== ee ? ee : null,
          [ye, te] = (0, qe.useState)(null);
        (0, hP.n)(ye, ".RightElements");
        const le = (0, qe.useRef)(null),
          xe = (0, ly.e)(le, "y", String(Ne.hasText)),
          {
            isTouchScreen: Re
          } = (0, Ve.m)(["isTouchScreen"]);
        return Ne.hasText || Me ? (0, Qe.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, Qe.jsxs)("div", {
            ref: te,
            className: "RightInfoStack",
            children: [Me && (0, Qe.jsx)(ne, {
              goals: Me
            }), (0, Qe.jsx)(wR, {
              ref: le,
              text: Ne,
              className: Ye()("RightInfoDiv", {
                Scrollable: Re && (xe.before || xe.after)
              }),
              children: (0, Qe.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, Qe.jsx)(se.b, {
                  text: Ne.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  42368: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => je
    });
    var Me = Ne(64),
      qe = Ne(80),
      ye = Ne(1373),
      Ye = Ne.n(ye),
      te = Ne(23),
      le = Ne(6197),
      se = Ne(29),
      Qe = Ne(1535),
      xe = Ne(41770),
      Re = Ne(12830),
      Le = Ne(1458),
      me = Ne(4552),
      he = Ne(12787),
      ue = Ne(12818),
      He = Ne(42319),
      Xe = Ne(41868),
      de = Ne(12828),
      Ve = Ne(4959),
      Fe = Ne(1723),
      Se = Ne(827);
    Ne(12841);
    var Ze = Ne(1411);

    function je() {
      const {
        t: ee
      } = (0, Qe.D)(), {
        userContext: Pe
      } = (0, Le.d)(), Ne = (0, Me.useMemo)((() => (0, he.s)((0, me.t)(Pe))), [Pe, Pe.getOwnedCosmeticPacks(), Pe.dailyDrop]), ye = (0, Me.useRef)(Ne);
      ye.current = Ne;
      const [Ye, je] = (0, Me.useState)(null), [ze, We] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        (0, Ve.i)();
        const ee = function() {
          return ee = (0, Fe.n)("joinWarm"), Pe = Se.e.join_wait_prewarm_v1, "on" === ee ? null : "off" === ee ? "joinWarm=off" : "join_waits" === Pe ? null : "control arm";
          var ee, Pe
        }();
        if (null !== ee) return void(0, Re.D)(ee);
        const Pe = "nearZero" === (0, ue.g)();
        let Ne, Me = !1,
          qe = !1,
          Ye = () => {},
          Qe = null,
          Le = !1,
          me = "pending",
          Ze = null;
        const Ke = () => !Me && (0, xe.g)() && !te.d.get("isAppSkipped"),
          ze = () => {
            const ee = (0, he.h)(ye.current),
              Pe = ee.join(" ");
            if (null === Ze || Ze.urls !== Pe) {
              const Ne = {
                urls: Pe,
                decoded: "pending"
              };
              Ze = Ne, (0, de.i)(ee, de.b, {
                lowPriority: !0
              }).then((ee => {
                Ne.decoded = ee, Je()
              }))
            }
            return "decoded" === Ze.decoded
          },
          ke = () => {
            let ee = !1;
            if (Pe) {
              const Pe = (0, he.r)(ye.current),
                Me = Pe >= 0 && !(0, Ve.j)("emote wheel highlight");
              if (!(0, Ve.j)("emote wheel closed") || Me && !Le) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (Me) {
                var Ne;
                if (ze()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: Pe
                };
                ee = "pending" === (null === (Ne = Ze) || void 0 === Ne ? void 0 : Ne.decoded)
              }
            }
            const Me = (0, He.s)("all");
            if (void 0 !== Me) {
              if ("decoded" === me) return {
                kind: "line",
                look: (0, Ve.b)(He.o[Me][0]),
                line: Me
              };
              ee = ee || "pending" === me
            }
            return ee ? "wait" : null
          },
          De = (ee, Pe) => {
            const Ne = performance.now(),
              ye = (0, Ve.n)(ee.look),
              te = Ye => {
                Qe = null, Me || ("line" === ee.kind ? We(null) : je({
                  PR: !1,
                  highlightSlotIdx: null
                })), Ye && ye(), (0, Re.z)(ee.look, Ye ? "drawn" : "cut short as the join's waits closed", performance.now() - Ne), Pe(), qe = !1
              };
            Qe = () => {
              Ye(), te(!1)
            }, "line" === ee.kind ? We(ee.line) : (Le = !0, je({
              PR: !0,
              highlightSlotIdx: ee.highlightSlotIdx
            })), Ye = (0, de.e)((() => {
              if ("emote wheel highlight" !== ee.look) return te(!0), void Je();
              const Pe = setTimeout((() => {
                te(!0), Je()
              }), ue.e);
              Ye = () => {
                clearTimeout(Pe)
              }
            }))
          };

        function Je() {
          if (qe || !Ke()) return;
          const ee = ke();
          if ("wait" !== ee) {
            if (null === ee) return Le = !1, void je(null);
            qe = !0, Ye = (0, de.q)(de.l, (ee => {
              const Pe = Ke() ? ke() : null;
              if ("wait" === Pe || null === Pe) return ee(), qe = !1, void Je();
              De(Pe, ee)
            }))
          }
        }
        const ve = () => {
            null !== Qe ? Qe() : (Ye(), qe = !1)
          },
          pe = () => {
            ve(), Le = !1, je(null)
          };
        (0, de.i)(Object.values(Xe.b), He.e, {
          lowPriority: !0
        }).then((ee => {
          me = ee, Je()
        })), ze();
        const Ae = (0, xe.i)((() => {
            clearTimeout(Ne), (0, xe.g)() ? Je() : Ne = setTimeout((() => {
              (0, xe.g)() || pe()
            }), 0)
          })),
          ne = le.d.onShownPackChange(Ve.i),
          Ue = se.l.subscribe("appManagerUpdated|isAppSkipped", (ee => {
            ee ? pe() : Je()
          }));
        return Je(), () => {
          Me = !0, clearTimeout(Ne), Ae(), ne(), se.l.unsubscribe(Ue), ve()
        }
      }), []), (0, Ze.jsxs)(Ze.Fragment, {
        children: [null !== Ye && (0, qe.createPortal)((0, Ze.jsx)(Ke, {
          slots: Ne,
          look: Ye,
          centreLabel: (0, he.l)(Ne, Ye.highlightSlotIdx, ee)
        }), document.body), null !== ze && (0, Ze.jsx)(He.g, {
          index: ze
        })]
      })
    }

    function Ke(ee) {
      let {
        slots: Pe,
        look: Ne,
        centreLabel: qe
      } = ee;
      const ye = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        var ee;
        null === (ee = ye.current) || void 0 === ee || ee.toggleAttribute("inert", !0)
      }), []), (0, Ze.jsx)("div", {
        ref: ye,
        className: Ye()((0, he.o)({
          closed: !0,
          closedDrawing: Ne.PR,
          closedHighlight: null !== Ne.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, Ze.jsx)(he.e, {
          slots: Pe,
          highlightedSlotIdx: Ne.highlightSlotIdx,
          centreLabel: qe
        })
      })
    }
  },
  42354: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ze
    });
    var Me = Ne(64),
      qe = Ne(42361),
      ye = Ne(2610),
      Ye = Ne(2851),
      te = Ne(738),
      le = Ne(29),
      se = Ne(1373),
      Qe = Ne.n(se),
      xe = Ne(41834),
      Re = Ne(4930),
      Le = Ne(5535),
      me = Ne(4947),
      he = Ne(4932),
      ue = Ne(6639),
      He = Ne(41836),
      Xe = Ne(23),
      de = Ne(2710),
      Ve = Ne(4205),
      Fe = Ne(437),
      Se = Ne(7982),
      Ze = Ne(2705),
      je = Ne(99),
      Ke = Ne(1411);
    const ze = (0, Me.memo)((function() {
      const ee = (0, qe.c)(),
        Pe = (0, Ze.m)("players"),
        Ne = (0, Ze.m)("lobbyLeaderboardRows"),
        Ye = (0, Ze.m)("hiddenPlayerNames"),
        le = (0, Me.useRef)(null),
        [se, xe] = (0, Me.useReducer)((ee => ee + 1), 0);
      if ((0, Me.useEffect)((() => (0, de.d)((() => {
          xe()
        }))), []), !ee) return null;
      const Re = [...Pe.ids],
        me = {},
        he = {};
      for (const Me of Re) {
        var ue, He;
        me[Me] = null === (ue = Ne[Me]) || void 0 === ue ? void 0 : ue.colour;
        const ee = null === (He = Ne[Me]) || void 0 === He ? void 0 : He.values;
        ee && (he[Me] = {
          ...ee
        })
      }
      const Xe = Object.keys(ee);
      Xe.sort(((Pe, Ne) => ee[Pe].sortPriority - ee[Ne].sortPriority)), Re.sort(((Pe, Ne) => {
        if (!he[Pe] || !he[Ne]) return 0;
        for (const Me of Xe) {
          const qe = he[Pe][Me],
            ye = he[Ne][Me];
          let Ye = 0;
          if ("string" == typeof qe && "string" == typeof ye ? Ye = qe.localeCompare(ye) : "number" == typeof qe && "number" == typeof ye ? Ye = qe - ye : "number" == typeof qe && "string" == typeof ye ? Ye = 1 : "string" == typeof qe && "number" == typeof ye && (Ye = -1), Ye) return Ye * ("ascending" === ee[Me].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const Me of Re) {
        var je, ze, ke;
        const {
          name: ee,
          ranks: qe,
          cosmetics: ye
        } = Pe.byId[Me], Ye = [], le = null !== (je = null === (ze = Ne[Me]) || void 0 === ze || null === (ke = ze.tags) || void 0 === ke ? void 0 : ke.flatMap((ee => 0 === ee.length ? ee : [...ee, String.fromCharCode(8198)]))) && void 0 !== je ? je : [];
        Ye.push(...le), Ye.push(...(0, Fe.l)(qe, ee, (null === ye || void 0 === ye ? void 0 : ye.nameColour) === te.c || null === ye || void 0 === ye ? void 0 : ye.nameColour)), he[Me] ??= {}, he[Me].name = Ye
      }

      function De(ee, Ne) {
        if (he[ee] && void 0 !== he[ee][Ne]) {
          if ("name" === Ne) {
            const {
              name: Me,
              cosmetics: qe
            } = Pe.byId[ee];
            return (0, Ke.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [qe && (0, Ke.jsx)(Ve.e, {
                cosmetics: qe
              }), " ", (0, Ke.jsx)(ye.b, {
                text: he[ee][Ne],
                friendBadgeFor: (0, de.h)(Me, Ye) ? Me : void 0
              })]
            })
          }
          return (0, Ke.jsx)(ye.b, {
            text: he[ee][Ne]
          })
        }
        return ""
      }
      const Je = Object.keys(ee).filter((Pe => !0 !== ee[Pe].hidden)).map((Pe => {
        var Ne;
        return {
          key: Pe,
          header: (0, Ke.jsx)("div", {
            className: Qe()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === Pe
            }),
            children: (0, Ke.jsx)(ye.b, {
              text: null !== (Ne = ee[Pe].displayName) && void 0 !== Ne ? Ne : ""
            })
          })
        }
      }));
      return (0, Ke.jsx)("div", {
        ref: le,
        className: "LobbyLeaderboard",
        children: (0, Ke.jsx)(Se.b, {
          columns: Je,
          rows: Re,
          getRowKey: ee => ee,
          renderRow: Ne => {
            const Me = Ne !== Pe.localId;
            return (0, Ke.jsx)(We, {
              playerId: Ne,
              playerName: Pe.byId[Ne].name,
              isOtherPlayer: Me,
              opensProfileCard: (0, Le.k)(Me, Pe.byId[Ne].name, Ye),
              lobbyLeaderboardInfo: ee,
              getPlayerValue: De,
              playerColors: me
            })
          }
        })
      })
    }));

    function We(ee) {
      let {
        playerId: Pe,
        playerName: Ne,
        isOtherPlayer: qe,
        opensProfileCard: ye,
        lobbyLeaderboardInfo: te,
        getPlayerValue: se,
        playerColors: de
      } = ee;
      const Ve = (0, Me.useRef)(null),
        Fe = de[Pe],
        Se = (0, Me.useMemo)((() => (0, Ye.b)(Fe, (ee => CSS.supports("color", ee)))), [Fe]),
        Ze = Object.keys(te).filter((ee => !0 !== te[ee].hidden));
      var ze, We, ke;
      ze = Ve, We = Se.backgroundImage, ke = Ze.join("\n"), (0, Me.useLayoutEffect)((() => {
        const ee = ze.current;
        if (!We || !ee) return;
        const Pe = [...ee.querySelectorAll(".LobbyLeaderboardValueBg")],
          Ne = Pe.map((ee => ee.parentElement)),
          Me = () => {
            const Me = ee.offsetWidth,
              qe = Ne.map((ee => ee.offsetLeft + ee.clientLeft));
            Pe.forEach(((ee, Pe) => {
              ee.style.backgroundSize = `${Me}px 100%`, ee.style.backgroundPosition = qe[0] - qe[Pe] + "px 0"
            }))
          };
        Me();
        const qe = new ResizeObserver(Me);
        for (const ye of Ne) qe.observe(ye);
        return () => {
          qe.disconnect();
          for (const ee of Pe) ee.style.backgroundSize = "", ee.style.backgroundPosition = ""
        }
      }), [ze, We, ke]), (0, Me.useEffect)((() => () => {
        Re.c.closeIfOwner(Ve)
      }), []);
      const De = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            le.l.Dx("OpenReportMenu", {
              playerEId: Pe,
              playerName: Ne,
              Rt: null,
              serverChatMsgId: null
            })
          }
        },
        Je = () => ({
          ...(0, Le.i)(Pe, Ne),
          showLocation: !1,
          status: null,
          extraActions: [De],
          moderationActions: null === Ne ? [] : (0, He.e)(Ne),
          friendRequestSource: "leaderboard"
        });
      return (0, Ke.jsxs)("tr", {
        ref: Ve,
        className: Qe()({
          LobbyLeaderboardOwnRow: !qe
        }),
        "data-pad-focusable": ye || void 0,
        [Re.d]: ye || void 0,
        onClick: ye ? () => {
          var ee;
          Re.c.toggle(Ve, {
            ...Je(),
            anchor: null !== (ee = Ve.current.querySelector(".PlayerPfpAndName")) && void 0 !== ee ? ee : Ve.current
          })
        } : void 0,
        onContextMenu: ye ? ee => {
          (0, me.g)(Ve, ee, Je(), Xe.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: ye ? ee => {
          (0, he.b)(ee, (() => (0, Le.i)(Pe, Ne).playerSocialPreview))
        } : void 0,
        children: [Ze.map((ee => (0, Ke.jsxs)("td", {
          className: Qe()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === ee,
            LobbyLeaderboardValueHighlighted: !qe
          }),
          children: [(0, Ke.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: se(Pe, ee)
          }), (0, Ke.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: Se
          })]
        }, ee))), qe && !ye && (0, Ke.jsx)(xe.b, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: Ve,
          options: [{
            icon: De.icon,
            text: De.text,
            onPointerDown: De.onClick
          }, ...null === Ne || je.featureFlags.useSocialFeatures ? [] : (0, ue.e)(null, Ne)]
        })]
      })
    }
  },
  42006: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ve,
      f: () => Fe,
      i: () => Ze,
      m: () => de
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1535),
      Ye = Ne(2705),
      te = Ne(1874),
      le = Ne(4205),
      se = Ne(2610),
      Qe = Ne(41997),
      xe = Ne(42011),
      Re = Ne(7876);
    const Le = 3,
      me = He((0, Re.c)("#35436e"));

    function he(ee) {
      const Pe = (0, Re.c)(ee);
      if (ue(Pe)) return ee;
      for (let Ne = 5; Ne < 100; Ne += 5) {
        const ee = (0, Re.c)((0, Re.g)(Pe.map((ee => ee + (255 - ee) * Ne / 100))));
        if (ue(ee)) return (0, Re.g)(ee)
      }
      return "#ffffff"
    }

    function ue(ee) {
      return Pe = He(ee), Ne = me, (Math.max(Pe, Ne) + .05) / (Math.min(Pe, Ne) + .05) >= Le;
      var Pe, Ne
    }

    function He(ee) {
      const [Pe, Ne, Me] = ee.map((ee => {
        const Pe = ee / 255;
        return Pe <= .03928 ? Pe / 12.92 : ((Pe + .055) / 1.055) ** 2.4
      }));
      return .2126 * Pe + .7152 * Ne + .0722 * Me
    }
    var Xe = Ne(1411);

    function de(ee) {
      var Pe;
      let {
        Tx: Ne,
        group: Me
      } = ee;
      const qe = null === (Pe = Ne.teamLabels) || void 0 === Pe ? void 0 : Pe[Me.team];
      return (0, Xe.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === Me.colour ? void 0 : he(Me.colour)
        },
        children: [void 0 !== qe && (0, Xe.jsx)(se.b, {
          text: qe
        }), void 0 === qe && Me.team]
      })
    }

    function Ve(ee) {
      let {
        row: Pe
      } = ee;
      const {
        t: Ne
      } = (0, ye.D)();
      return Pe.isMvp || Pe.isSvp ? (0, Xe.jsx)("span", {
        className: qe()("PostMatchTag", Pe.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: Ne(Pe.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function Fe(ee) {
      let {
        row: Pe
      } = ee;
      const {
        t: Ne
      } = (0, ye.D)();
      return !0 !== Pe.left ? null : (0, Xe.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: Ne("postMatch:left")
      })
    }
    const Se = 6;

    function Ze(ee) {
      let {
        view: Pe
      } = ee;
      const Ne = Pe.groups.flatMap((ee => {
        if (Pe.Tx.teams || ee.rows.length <= Se) return [{
          key: ee.team,
          group: ee
        }];
        const Ne = Math.ceil(ee.rows.length / 2);
        return [{
          key: `${ee.team}-1`,
          group: {
            ...ee,
            rows: ee.rows.slice(0, Ne)
          }
        }, {
          key: `${ee.team}-2`,
          group: {
            ...ee,
            rows: ee.rows.slice(Ne)
          }
        }]
      }));
      return (0, Xe.jsx)("div", {
        className: qe()("PostMatchScoreboard", {
          SingleTable: 1 === Ne.length
        }),
        children: Ne.map((ee => (0, Xe.jsx)(je, {
          view: Pe,
          group: ee.group
        }, ee.key)))
      })
    }

    function je(ee) {
      var Pe;
      let {
        view: Ne,
        group: Me
      } = ee;
      const {
        t: se
      } = (0, ye.D)(), Re = (0, Ye.m)("players"), {
        columns: Le
      } = Ne.Tx, me = !Ne.Tx.teams;
      return (0, Xe.jsxs)("table", {
        className: qe()("PostMatchTable", {
          Won: Me.won
        }),
        style: {
          "--teamColour": null !== (Pe = Me.colour) && void 0 !== Pe ? Pe : void 0
        },
        children: [(0, Xe.jsx)("thead", {
          children: (0, Xe.jsxs)("tr", {
            children: [(0, Xe.jsxs)("th", {
              className: "PostMatchTableName",
              children: [me && se("postMatch:player"), !me && (0, Xe.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, Xe.jsx)(de, {
                  Tx: Ne.Tx,
                  group: Me
                }), Me.won && (0, Xe.jsx)(te.b, {
                  name: "trophy"
                })]
              })]
            }), Le.map((ee => (0, Xe.jsx)("th", {
              children: (0, Xe.jsx)(xe.e, {
                column: ee
              })
            }, ee.key)))]
          })
        }), (0, Xe.jsx)("tbody", {
          children: Me.rows.map((ee => {
            const Pe = (0, Qe.m)(ee, Re.byId);
            return (0, Xe.jsxs)("tr", {
              className: qe()({
                IsLocal: ee.isLocal,
                Won: ee.won,
                Left: !0 === ee.left
              }),
              children: [(0, Xe.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, Xe.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [me && (0, Xe.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: !0 === ee.left ? null : (0, Qe.k)(ee)
                  }), (0, Xe.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: Pe && (0, Xe.jsx)(le.e, {
                      cosmetics: Pe
                    })
                  }), (0, Xe.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: ee.name
                  }), (0, Xe.jsx)(Ve, {
                    row: ee
                  }), (0, Xe.jsx)(Fe, {
                    row: ee
                  })]
                })
              }), Le.map((Pe => {
                var Ne;
                return (0, Xe.jsx)("td", {
                  children: null !== (Ne = ee.stats[Pe.key]) && void 0 !== Ne ? Ne : 0
                }, Pe.key)
              }))]
            }, ee.index)
          }))
        })]
      })
    }
  },
  42011: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le
    });
    var Me = Ne(1874),
      qe = Ne(2814),
      ye = Ne(2610),
      Ye = Ne(1411);

    function te(ee) {
      let {
        column: Pe
      } = ee;
      const Ne = Pe.icon;
      return void 0 === Ne ? null : "item" in Ne ? (0, Ye.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, Ye.jsx)(qe.c, {
          itemName: Ne.item,
          amount: 0
        })
      }) : (0, Ye.jsx)(Me.b, {
        className: "PostMatchStatIcon",
        name: Ne.icon
      })
    }

    function le(ee) {
      let {
        column: Pe
      } = ee;
      return (0, Ye.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, Ye.jsx)(te, {
          column: Pe
        }), (0, Ye.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, Ye.jsx)(ye.b, {
            text: Pe.label
          })
        })]
      })
    }
  },
  41997: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe,
      g: () => te,
      i: () => se,
      k: () => Qe,
      m: () => Re,
      n: () => Ye
    });
    var Me = Ne(459),
      qe = Ne(7263);
    const ye = 4;

    function Ye(ee) {
      return Math.min(ee.winners.length, ye)
    }

    function te(ee, Pe) {
      var Ne;
      const qe = new Set(ee.winnerIndices),
        ye = new Set(ee.svpIndices),
        Ye = ee.players.map(((Ne, Ye) => {
          var te;
          return {
            ...Ne,
            index: Ye,
            isLocal: null !== Pe && Ne.id === Pe,
            won: qe.has(Ye),
            isMvp: ee.mvpIndex === Ye,
            isSvp: ye.has(Ye),
            colour: ee.teams && null !== Ne.team && null !== (te = (0, Me.ob)(Ne.team)) && void 0 !== te ? te : null
          }
        })),
        te = null !== (Ne = Ye.find((ee => ee.isLocal))) && void 0 !== Ne ? Ne : null,
        se = ee.teams ? function(ee) {
          const Pe = new Map;
          for (const Me of ee) {
            var Ne;
            const ee = null !== (Ne = Me.team) && void 0 !== Ne ? Ne : "";
            let qe = Pe.get(ee);
            void 0 === qe && (qe = {
              team: ee,
              colour: Me.colour,
              won: !1,
              rows: []
            }, Pe.set(ee, qe)), qe.won ||= Me.won, qe.rows.push(Me)
          }
          return [...Pe.values()]
        }(Ye) : [{
          team: "",
          colour: null,
          won: !1,
          rows: Ye
        }];
      return {
        Tx: ee,
        result: le(ee, te),
        rows: Ye,
        local: te,
        groups: se,
        winners: Ye.filter((ee => ee.won && !0 !== ee.left)),
        winningGroup: ee.teams ? se.find((ee => ee.won)) : void 0,
        advanced: Le(ee, Ye)
      }
    }

    function le(ee, Pe) {
      switch (ee.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === Pe ? "over" : Pe.won ? "victory" : "defeat"
      }
    }

    function se(ee) {
      return ee.players.some((ee => null !== ee.place))
    }

    function Qe(ee) {
      var Pe;
      return null !== (Pe = ee.place) && void 0 !== Pe ? Pe : ee.index + 1
    }

    function xe(ee, Pe) {
      var Ne, Me;
      const ye = null === (Ne = Pe[ee.id]) || void 0 === Ne ? void 0 : Ne.cosmetics;
      return ye ? Object.entries((0, qe.p)(ye)) : null !== (Me = ee.cosmetics) && void 0 !== Me ? Me : []
    }

    function Re(ee, Pe) {
      var Ne;
      const Me = null === (Ne = Pe[ee.id]) || void 0 === Ne ? void 0 : Ne.cosmetics;
      return Me || (void 0 !== ee.cosmetics ? Object.fromEntries(ee.cosmetics) : void 0)
    }

    function Le(ee, Pe) {
      return ee.advanced.map((ee => ({
        ...ee,
        columns: ee.columns.filter((ee => Pe.some((Pe => {
          var Ne;
          return 0 !== (null !== (Ne = Pe.stats[ee.key]) && void 0 !== Ne ? Ne : 0)
        }))))
      }))).filter((ee => ee.columns.length > 0))
    }
  },
  42301: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Fe,
      g: () => Ve
    });
    var Me = Ne(3993),
      qe = Ne(1966),
      ye = Ne(64),
      Ye = Ne(9560),
      te = Ne(3963),
      le = Ne(1663),
      se = Ne(2640),
      Qe = Ne(2610),
      xe = Ne(1974),
      Re = Ne(1535),
      Le = Ne(42305),
      me = Ne(1373),
      he = Ne.n(me),
      ue = Ne(1802),
      He = Ne(1874),
      Xe = Ne(1639),
      de = Ne(1411);
    const Ve = "SleepingOverlay";

    function Fe() {
      const {
        t: ee
      } = (0, Re.D)(), [Pe, Ne] = (0, ye.useState)(!1), [me, Fe] = (0, ye.useState)(null), [Ze, je] = (0, ye.useState)(1), [Ke, ze] = (0, ye.useState)(!1), [We, ke] = (0, ye.useState)(!1), De = (0, ye.useRef)(0), Je = (0, ye.useRef)(!1), ve = (0, ye.useRef)(!1), pe = (0, ye.useRef)(), Ae = (0, ye.useRef)(null);

      function ne() {
        const ee = null !== me && void 0 !== me ? me : "Rested Speed";
        se.gameBridge.send("wakeUp", We ? ee : null), Ae.current = null, Ne(!1), Fe(null), je(1), ze(!1), ke(!1)
      }

      function Ue() {
        return !Ke && (ne(), !0)
      }
      return (0, qe.i)("PlayerPhysicsTypeUpdate", (ee => {
        ee !== Ae.current && (Ae.current = ee, ee === Ye.n.SLEEPING ? (ve.current || (De.current = se.gameBridge.lookup("cameraZoom", null), ve.current = !0), Je.current = !0, se.gameBridge.send("setCameraZoom", 3), Ne(!0), je(function() {
          for (const ee of se.gameBridge.lookup("blocksStandingOn", null)) {
            if (Le.c.leafBeds.includes(ee)) return console.log(`Found leaf bed: ${ee}`), 1;
            if (Le.c.woolBeds.includes(ee)) return console.log(`Found woold bed: ${ee}`), 2;
            if (Le.c.strongBeds.includes(ee)) return console.log(`Found strong bed ${ee}`), 3
          }
          return 1
        }())) : (ve.current = !1, Ne(!1), Fe(null), je(1)))
      })), (0, ye.useEffect)((() => () => {
        (0, le.w)(Ve)
      }), []), (0, ye.useEffect)((() => {
        Pe ? (0, le.A)(Ve) : ((0, le.w)(Ve), Je.current && (se.gameBridge.send("setCameraZoom", De.current), Je.current = !1))
      }), [Pe]), (0, Xe.m)("overlay", pe, Ue, Pe), (0, de.jsx)(Me.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Pe,
        timeout: 300,
        nodeRef: pe,
        unmountOnExit: !0,
        children: (0, de.jsx)("div", {
          ref: pe,
          onClick: ee => {
            Ue() && ee.stopPropagation()
          },
          children: (0, de.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, de.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: te.l.map((Pe => (0, de.jsxs)(Se, {
                restedEffect: Pe,
                TQ: me,
                setChosenRestedEffect: Fe,
                children: [(0, de.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, de.jsx)(Qe.b, {
                    text: [{
                      icon: Pe
                    }]
                  }), te.i[Pe].shortName]
                }), (0, de.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ee(te.i[Pe].description, {
                    time: te.i[Pe].effectLevelDurations[Ze] / 6e4
                  })
                })]
              }, Pe)))
            }), (0, de.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, de.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, de.jsxs)(xe.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ee => {
                  We ? ne() : (ze(!0), (0, ue.ob)((() => {
                    ze(!1), ke(!0)
                  }), !0)), ee.stopPropagation()
                },
                loading: Ke,
                children: [!We && (0, de.jsxs)(de.Fragment, {
                  children: [(0, de.jsx)(He.b, {
                    name: "film"
                  }), " ", ee("classicGame:watchAdToGetRestedPerk")]
                }), We && ee("classicGame:wakeUp")]
              }), (0, de.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, de.jsx)("div", {
                  className: he()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Ze
                  }),
                  children: (0, de.jsx)(Qe.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, de.jsx)("div", {
                  className: he()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Ze
                  }),
                  children: (0, de.jsx)(Qe.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, de.jsx)("div", {
                  className: he()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Ze
                  }),
                  children: (0, de.jsx)(Qe.b, {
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
    const Se = (0, ye.memo)((function(ee) {
      let {
        children: Pe,
        restedEffect: Ne,
        TQ: Me,
        setChosenRestedEffect: qe
      } = ee;
      return Ne === Me ? (0, de.jsx)(xe.m, {
        onClick: ee => {
          ee.stopPropagation()
        },
        children: Pe
      }) : (0, de.jsx)(xe.i, {
        onClick: ee => {
          qe(Ne), ee.stopPropagation()
        },
        children: Pe
      })
    }))
  },
  7982: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1411);

    function te(ee) {
      let {
        columns: Pe,
        rows: Ne,
        getRowKey: qe,
        renderRow: te,
        className: le
      } = ee;
      return (0, Ye.jsxs)("table", {
        className: ye()("Table", le),
        children: [(0, Ye.jsx)("thead", {
          children: (0, Ye.jsx)("tr", {
            children: Pe.map((ee => (0, Ye.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Ye.jsx)("tbody", {
          children: Ne.map(((ee, Pe) => (0, Ye.jsx)(Me.Fragment, {
            children: te(ee, Pe)
          }, qe(ee))))
        })]
      })
    }
  },
  42057: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye
    });
    var Me = Ne(12713),
      qe = Ne(2705),
      ye = Ne(1966);

    function Ye(ee) {
      (0, qe.d)("shotDamageToShow", ee);
      const Pe = (0, Me.j)(ee);
      (0, ye.i)("yourAttackHit", Pe), (0, ye.i)("localGunHitmarker", ee), (0, ye.i)("damagedByOtherPlayer", Pe)
    }
  },
  42106: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(2327),
      te = Ne(1974),
      le = Ne(1982),
      se = Ne(1874),
      Qe = Ne(1411);

    function xe(ee) {
      let {
        label: Pe,
        icon: Ne,
        placeholder: qe,
        onSubmit: xe
      } = ee;
      const Re = (0, Me.useRef)(null),
        [Le, me] = (0, Me.useState)(""),
        [he, ue] = (0, Me.useState)("Enter"),
        [He, Xe] = (0, Me.useState)(null);
      (0, Me.useEffect)((() => {
        if ("Success" !== he && "Error" !== he) return;
        const ee = setTimeout((() => {
          "Success" === he && Re.current && (Re.current.value = "", me("")), ue("Enter")
        }), "Success" === he ? 1e3 : 4e3);
        return () => {
          clearTimeout(ee)
        }
      }), [he]);
      const de = () => {
        const ee = Le.trim();
        "" !== ee && "Enter" === he && (ue("Loading"), xe(ee).then((ee => {
          Re.current && ("error" in ee ? null === ee.error ? ue("Enter") : (Xe(ee.error), ue("Error")) : ue("Success"))
        })))
      };
      return (0, Qe.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: ee => {
          ee.target === Re.current && "Escape" !== ee.key && ee.stopPropagation()
        },
        children: [(0, Qe.jsxs)("div", {
          className: ye()("AddFriendBodyOverlay", `AddFriendBodyOverlay${he}`),
          children: ["Loading" === he && (0, Qe.jsx)(le.b, {}), "Success" === he && (0, Qe.jsx)(se.b, {
            name: "check"
          }), "Error" === he && He]
        }), (0, Qe.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Qe.jsx)(Ye.b, {
            className: "PlayerSearchInput",
            domRef: Re,
            maxLength: 32,
            placeholderText: qe,
            ariaLabel: qe,
            stopPropagation: !1,
            onValueChange: ee => {
              me(ee)
            },
            onEnter: de
          }), (0, Qe.jsxs)(te.e, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== he || "" === Le.trim(),
            onClick: de,
            children: [(0, Qe.jsx)(se.b, {
              name: Ne
            }), " ", Pe]
          })]
        })]
      })
    }
  },
  42086: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(1874),
      le = Ne(1411);
    const se = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Qe = ["unlisted", "public", "whitelist", "private"];

    function xe(ee) {
      let {
        visibility: Pe,
        onPick: Ne
      } = ee;
      const {
        t: qe
      } = (0, Ye.D)(), xe = (0, Me.useRef)([]);
      return (0, le.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": qe("worldSocial:whoCanJoin"),
        children: Qe.map(((ee, Me) => {
          const Ye = ee === Pe;
          return (0, le.jsxs)("button", {
            ref: ee => {
              xe.current[Me] = ee
            },
            type: "button",
            className: ye()("WorldSocialTile", {
              WorldSocialTileSelected: Ye
            }),
            "aria-pressed": Ye,
            tabIndex: Ye ? 0 : -1,
            onKeyDown: ee => {
              ((ee, Pe) => {
                const Ne = "ArrowRight" === ee.key || "ArrowDown" === ee.key ? 1 : "ArrowLeft" === ee.key || "ArrowUp" === ee.key ? -1 : 0;
                var Me;
                0 !== Ne && (ee.preventDefault(), null === (Me = xe.current[(Pe + Ne + Qe.length) % Qe.length]) || void 0 === Me || Me.focus())
              })(ee, Me)
            },
            onClick: () => {
              Ne(ee)
            },
            children: [(0, le.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, le.jsx)(te.b, {
                name: se[ee]
              })
            }), (0, le.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, le.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: qe(`worldSocial:${ee}`)
              }), (0, le.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: qe(`worldSocial:${ee}Description`)
              })]
            })]
          }, ee)
        }))
      })
    }
  },
  42104: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(1535),
      qe = Ne(5388),
      ye = Ne(6840),
      Ye = Ne(1411);

    function te(ee) {
      let {
        tR: Pe,
        children: Ne,
        ...te
      } = ee;
      const {
        t: le
      } = (0, Me.D)();
      return (0, Ye.jsx)("div", {
        className: "WhitelistTickRow",
        onClick: () => {
          Pe.onChange(!Pe.on)
        },
        children: (0, Ye.jsx)(qe.i, {
          ...te,
          opensProfileCard: !1,
          children: (0, Ye.jsxs)("div", {
            className: "WhitelistTickRowActions",
            onClick: ee => {
              ee.stopPropagation()
            },
            children: [Ne, (0, Ye.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, Ye.jsx)(ye.e, {
                checked: Pe.on,
                disabled: !1,
                ariaLabel: le("worldSocial:letJoin", {
                  playerName: te.playerSocialPreview.name
                }),
                onChange: ee => {
                  Pe.onChange(ee.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  42084: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ue
    });
    var Me = Ne(64),
      qe = Ne(1535),
      ye = Ne(2225),
      Ye = Ne(99),
      te = Ne(23),
      le = Ne(1993),
      se = Ne(5437),
      Qe = Ne(6760),
      xe = Ne(38777),
      Re = Ne(1974),
      Le = Ne(1874),
      me = Ne(1623),
      he = Ne(1411);

    function ue(ee) {
      let {
        worldCode: Pe,
        message: Ne,
        discordInvite: ue
      } = ee;
      const {
        t: He
      } = (0, qe.D)(), {
        isTouchScreen: Xe
      } = (0, te.m)(["isTouchScreen"]), de = Ye.featureFlags.canUseInviteLinks || (0, se.b)(), Ve = (0, xe.i)(de && null === Ne), [Fe, Se] = (0, se.k)(), Ze = (0, Me.useRef)(null);
      if (null !== Ne) return (0, he.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, he.jsx)(Le.b, {
          name: "lock"
        }), (0, he.jsx)("span", {
          children: Ne
        })]
      });
      const je = de ? Ve : Pe,
        Ke = Xe && de && (0, se.f)();
      return (0, he.jsxs)("div", {
        className: "WorldSocialLinkRow",
        children: [!de && (0, he.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: He("worldSocial:worldCode")
        }), (0, he.jsx)(me.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: Ze,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== je && void 0 !== je ? je : "",
          "aria-label": He(de ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: ee => {
            ee.currentTarget.select()
          }
        }), (0, he.jsxs)(Re.e, {
          className: "WorldSocialCopy",
          disabled: null === je,
          onClick: () => {
            null !== je && (0, se.h)(je, {
              useShareSheet: Ke,
              onOutcome: ee => {
                if ((0, le.reportAnalyticsClick)({
                    id: "world_social.copy_link",
                    value: "copied" !== ee || de ? ee : "code"
                  }), "copied" === ee) Se();
                else if ("failed" === ee) {
                  var Pe;
                  null === (Pe = Ze.current) || void 0 === Pe || Pe.focus(), ye.g.showMessage({
                    translationKey: "partyBar:copyFailed"
                  })
                }
              }
            })
          },
          children: [(0, he.jsx)(Le.b, {
            name: Fe ? "check" : Ke ? "up-from-bracket" : "copy"
          }), " ", He(Fe ? "general:copied" : Ke ? "worldSocial:share" : "general:copy")]
        }), ue && (0, he.jsxs)(Re.e, {
          className: "WorldSocialCopy",
          onClick: Qe.openDiscordInvite,
          children: [(0, he.jsx)(Le.b, {
            name: "user-plus"
          }), " ", He("general:invite")]
        })]
      })
    }
  },
  42095: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Le,
      e: () => Re,
      i: () => xe
    });
    var Me = Ne(738),
      qe = Ne(1535),
      ye = Ne(2212),
      Ye = Ne(5388),
      te = Ne(4928),
      le = Ne(1974),
      se = Ne(42104),
      Qe = Ne(1411);

    function xe(ee, Pe) {
      var Ne;
      return {
        isError: !1,
        name: ee,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== Pe && void 0 !== Pe ? Pe : {},
        nameColour: null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.nameColour) && void 0 !== Ne ? Ne : Me.c,
        location: {
          status: "offline"
        }
      }
    }

    function Re(ee) {
      let {
        player: Pe,
        isFriend: Ne = !1,
        status: Me,
        showLocation: le = void 0 === Me,
        tR: xe,
        onSendFriendRequest: Re,
        actions: Le,
        zIndex: me
      } = ee;
      const {
        t: he
      } = (0, qe.D)();
      let ue = Me;
      null !== xe && void 0 !== xe && xe.on && (ue = (0, Qe.jsxs)(Qe.Fragment, {
        children: [null !== Me && void 0 !== Me ? Me : (0, Qe.jsx)(te.b, {
          socialPreview: Pe
        }), (0, Qe.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", he("worldSocial:canJoin")]
        })]
      }));
      const He = {
        playerSocialPreview: Pe,
        isFriend: Ne,
        hideFriendBadge: !0,
        onFriendRemoved: Ne ? ee => {
          ye.d.removeFriendFromState(ee)
        } : void 0,
        status: ue,
        showLocation: le,
        onSendFriendRequest: Re,
        zIndex: me
      };
      return xe ? (0, Qe.jsx)(se.b, {
        ...He,
        tR: xe,
        children: Le
      }) : (0, Qe.jsx)(Ye.i, {
        ...He,
        opensProfileCard: !1,
        children: Le || void 0
      })
    }

    function Le(ee) {
      let {
        row: Pe,
        tR: Ne,
        canInvite: Me,
        invited: ye,
        onInvite: Ye,
        zIndex: te
      } = ee;
      const {
        t: se
      } = (0, qe.D)(), xe = "online" === Pe.place ? le.e : le.i;
      return (0, Qe.jsx)(Re, {
        player: Pe.friend,
        isFriend: !0,
        status: "here" === Pe.place ? se("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        tR: Ne,
        zIndex: te,
        actions: Me && (0, Qe.jsx)(xe, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: ye,
          onClick: Ye,
          ariaLabel: `${se("worldSocial:invite")} ${Pe.friend.name}`,
          children: se(ye ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  42072: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      h: () => Ye,
      k: () => se
    });
    var Me = Ne(64),
      qe = Ne(3112),
      ye = Ne(2225);

    function Ye(ee) {
      const Pe = {
        lobbyName: ee,
        answer: null,
        response: qe.c.getSocialSettings(ee)
      };
      return Pe.response.then((ee => {
        Pe.answer = ee
      })), Pe
    }
    const te = new Map;

    function le(ee) {
      te.set(ee.lobbyName, ee)
    }

    function se(ee) {
      const [Pe] = (0, Me.useState)((() => function(ee) {
        var Pe;
        const Ne = null !== (Pe = te.get(ee)) && void 0 !== Pe ? Pe : null;
        return null !== Ne && void 0 !== Ne && Ne.answer && "error" in Ne.answer ? null : Ne
      }(ee))), [Ne, Ye] = (0, Me.useState)((() => null !== Pe && void 0 !== Pe && Pe.answer && "settings" in Pe.answer ? Pe.answer.settings : null)), [le, se] = (0, Me.useState)(!0), [Qe, xe] = (0, Me.useState)(null !== Ne), Re = (0, Me.useRef)(Ne);
      Re.current = Ne;
      const Le = (0, Me.useRef)(0),
        me = (0, Me.useRef)(0),
        he = (0, Me.useRef)(!1),
        ue = (0, Me.useRef)(!0),
        He = (0, Me.useCallback)((async Pe => {
          const Ne = ++Le.current,
            Me = await (null !== Pe && void 0 !== Pe ? Pe : qe.c.getSocialSettings(ee));
          ue.current && Ne === Le.current && (xe(!0), se(!1), "error" in Me || Ye(Me.settings))
        }), [ee]),
        Xe = (0, Me.useCallback)((() => {
          se(!0), He()
        }), [He]),
        de = (0, Me.useCallback)((() => {
          me.current > 0 ? he.current = !0 : He()
        }), [He]);
      (0, Me.useEffect)((() => (ue.current = !0, te.delete(ee), se(!0), He(null === Pe || void 0 === Pe ? void 0 : Pe.response), () => {
        ue.current = !1
      })), [He, ee, Pe]);
      const Ve = ee => {
        Le.current++, se(!1), Re.current = ee, Ye(ee)
      };
      return {
        settings: Ne,
        loading: le,
        answered: Qe,
        retry: Xe,
        refresh: de,
        change: async function(Pe, Ne) {
          let {
            quiet: Me = !1,
            onAnswer: Ye
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const te = Re.current;
          if (null === te) return !1;
          Ve(Ne(te)), me.current > 0 && (he.current = !0), me.current++;
          const le = await qe.c.setSocialSettings(ee, Pe);
          me.current--;
          const se = !("error" in le);
          if (!ue.current) return se;
          if (null === Ye || void 0 === Ye || Ye(le), Me);
          else if ("error" in le) ye.g.showMessage({
            translationKey: le.error
          });
          else
            for (const ee of le.notFound) ye.g.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: ee
              }
            });
          if (me.current > 0) return se;
          const Qe = he.current;
          return he.current = !1, !Qe && "settings" in le ? Ve(le.settings) : (Qe || Ve(te), He()), se
        }
      }
    }
  },
  42076: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      const Ne = Pe.toLowerCase();
      for (const Me of ee)
        if (Me.toLowerCase() === Ne) return !0;
      return !1
    }

    function qe(ee, Pe, Ne) {
      const qe = [],
        ye = [],
        Ye = [];
      for (const te of ee) !te.isError && te.name && ("inGame" === te.location.status && te.location.inLobbyName === Pe || Me(Ne, te.name) ? ye.push({
        friend: te,
        place: "here"
      }) : "offline" === te.location.status ? Ye.push({
        friend: te,
        place: "offline"
      }) : qe.push({
        friend: te,
        place: "online"
      }));
      return [...qe, ...ye, ...Ye]
    }

    function ye(ee, Pe, Ne) {
      const qe = [],
        ye = ee.flatMap((ee => "here" === ee.place ? [ee.friend.name] : []));
      for (const Ye of [...ye, ...Pe]) Me(qe, Ye) || Me(Ne, Ye) || qe.push(Ye);
      return qe
    }

    function Ye(ee, Pe) {
      return null === ee || void 0 === ee || !ee.canManage || Me(ee.whitelist, Pe) ? "none" : "whitelist" === ee.visibility ? "required" : "quiet"
    }

    function te(ee) {
      if (null === ee) return !0;
      const {
        visibility: Pe
      } = ee;
      return "public" === Pe || "unlisted" === Pe || "whitelist" === Pe && ee.canManage
    }

    function le(ee, Pe, Ne) {
      if (Ne) {
        const Ne = Pe.filter((Pe => !Me(ee.whitelist, Pe)));
        return {
          ...ee,
          whitelist: [...ee.whitelist, ...Ne]
        }
      }
      return {
        ...ee,
        whitelist: ee.whitelist.filter((ee => !Me(Pe, ee)))
      }
    }

    function se(ee, Pe) {
      const Ne = [];
      for (let Me = 0; Me < ee.length; Me += Pe) Ne.push(ee.slice(Me, Me + Pe));
      return Ne
    }
    Ne.d(Pe, {
      e: () => te,
      i: () => ye,
      l: () => qe,
      o: () => Me,
      r: () => se,
      s: () => Ye,
      u: () => le
    })
  },
  38618: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le,
      g: () => Re,
      i: () => Qe,
      j: () => te,
      m: () => xe,
      p: () => Ye
    });
    var Me = Ne(2398);
    let qe = !1;
    const ye = [];

    function Ye(ee) {
      if (ee !== qe) {
        qe = ee;
        for (const ee of ye) ee()
      }
    }

    function te(ee) {
      ye.push(ee)
    }

    function le() {
      return qe
    }
    const se = [];

    function Qe() {
      for (const ee of se) ee()
    }

    function xe(ee) {
      se.push(ee)
    }

    function Re() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return qe || (0, Me.isTextEntry)(ee)
    }
  },
  42361: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye
    });
    var Me = Ne(64),
      qe = Ne(4262);

    function ye() {
      const ee = (0, qe.j)("lobbyLeaderboardInfo");
      return (0, Me.useMemo)((() => function(ee) {
        if (null === ee) return null;
        const Pe = Object.entries(ee),
          Ne = Pe.filter((ee => {
            let [, Pe] = ee;
            return void 0 !== Pe
          }));
        if (Ne.length === Pe.length) return ee;
        const Me = Object.fromEntries(Ne),
          qe = Object.keys(ee).filter((ee => !Object.hasOwn(Me, ee)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${qe.join(", ")}`), Me
      }(ee)), [ee])
    }
  },
  41988: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le
    });
    var Me = Ne(120),
      qe = Ne(23),
      ye = Ne(2705),
      Ye = Ne(1802),
      te = Ne(2028);

    function le() {
      const ee = (0, te.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Pe,
          review: Ne
        } = (0, ye.m)("connectedGame");
      return () => {
        Ne ? (0, te.navigateToHomePage)() : (0, Ye.sb)((() => {
          (0, qe.l)("inGameReplay"), ee((0, Me.c)(Pe))
        }), "video_start")
      }
    }
  },
  42049: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe
    });
    const Me = [{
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

    function qe(ee, Pe, Ne) {
      const qe = Math.abs(ee - Pe),
        ye = Date.now() - Ne;
      for (const Ye of Me)
        if (ee < Ye.maxDist) return qe >= Ye.hardUpdateDist || ye > Ye.timeBetweenSoftChecks && qe >= Ye.softUpdateDist;
      return !1
    }
  },
  42333: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => xe,
      e: () => Re
    });
    var Me = Ne(755),
      qe = Ne(37),
      ye = Ne(12995);
    const Ye = "replayFileKeptForReload",
      te = "replayFileKeptForReloadAt",
      le = "replayFileKeptForReloadTab",
      se = 3e5,
      Qe = 5e3;
    async function xe(ee, Pe) {
      const Ne = Date.now(),
        ye = {
          at: Ne,
          bytes: ee,
          source: Pe
        },
        se = await Promise.race([(async () => await qe.i.setItem(te, Ne) && qe.i.setItem(Ye, ye))(), (0, Me.E)(Qe).then((() => !1))]);
      se || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xe = {
        at: Ne,
        Ax: se
      };
      qe.n.setItem(le, xe)
    }
    async function Re() {
      var ee;
      const Pe = qe.n.getItem(le);
      null !== Pe && qe.n.removeItem(le);
      const Ne = Date.now(),
        Me = await qe.i.getItem(te),
        Qe = null !== Pe && Ne - Pe.at <= se,
        xe = null !== Pe && Me === Pe.at;
      let Re = null;
      if (null !== Me && (xe || ("number" !== typeof Me || Ne - Me > se)) && (Re = Qe && xe && Pe.Ax ? await qe.i.getItem(Ye) : null, await Promise.all([qe.i.removeItem(te), qe.i.removeItem(Ye)])), !Qe) return null;
      if ((null === (ee = Re) || void 0 === ee ? void 0 : ee.at) !== Pe.at) throw new Error(ye.e.replayNotKept.text);
      return {
        bytes: Re.bytes,
        source: Re.source
      }
    }
  },
  42326: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me,
      h: () => ye,
      k: () => qe
    });
    const Me = [9];

    function qe(ee) {
      return Me.includes(ee)
    }

    function ye(ee) {
      return null !== ee && ee >= 3 && ee < Me[0]
    }
  },
  42323: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => ye,
      j: () => qe
    });
    const Me = [.25, .5, 1, 2, 4, 8, 16];

    function qe(ee, Pe) {
      const Ne = Me;
      let qe = Ne.indexOf(ee);
      return -1 === qe && (qe = Ne.findIndex((Pe => Pe >= ee)), -1 === qe && (qe = Ne.length - 1)), "up" === Pe ? Ne[Math.min(qe + 1, Ne.length - 1)] : Ne[Math.max(qe - 1, 0)]
    }

    function ye(ee) {
      return ee <= Me[0]
    }

    function Ye(ee) {
      return ee >= Me[Me.length - 1]
    }
  },
  41820: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Qe,
      f: () => ye,
      i: () => Re,
      m: () => te,
      p: () => le,
      t: () => Le,
      w: () => se
    });
    var Me = Ne(29),
      qe = Ne(1818);
    const ye = "clientGameKillfeedChanged";
    let Ye = null;

    function te() {
      return (0, qe.f)() ? null : Ye
    }

    function le() {
      Me.l.Dx(ye)
    }

    function se(ee) {
      return Ye = ee, le(), () => {
        Ye === ee && (Ye = null, le())
      }
    }
    const Qe = "clientGameHeldItemLabelChanged";
    let xe = null;

    function Re() {
      return (0, qe.f)() ? null : xe
    }

    function Le(ee) {
      return xe = ee, Me.l.Dx(Qe), () => {
        xe === ee && (xe = null, Me.l.Dx(Qe))
      }
    }
  },
  41220: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Se,
      h: () => We,
      k: () => ke,
      n: () => De
    });
    var Me = Ne(41225),
      qe = Ne(10578),
      ye = Ne(10673),
      Ye = Ne(41232),
      te = Ne(41238),
      le = Ne(41246),
      se = Ne(11007),
      Qe = Ne(11142),
      xe = Ne(41250),
      Re = Ne(11367),
      Le = Ne(10440),
      me = Ne(11607),
      he = Ne(41256),
      ue = Ne(41263),
      He = Ne(11639),
      Xe = Ne(41265),
      de = Ne(41273),
      Ve = Ne(459);
    const Fe = {
        redTeam: ye.h,
        blueTeam: ue.h,
        greenTeam: de.d,
        yellowTeam: He.e,
        cyanTeam: le.f,
        whiteTeam: Le.faPlus,
        pinkTeam: Qe.e,
        grayTeam: xe.e,
        blackTeam: he.c,
        orangeTeam: Xe.d,
        lilacTeam: Ye.e,
        purpleTeam: Re.f,
        magentaTeam: te.e,
        brownTeam: Me.g,
        limeTeam: qe.faBolt,
        lightGrayTeam: se.e,
        lightBlueTeam: me.d
      },
      Se = Object.fromEntries(Object.values(Fe).map((ee => [Ze(ee), ee])));

    function Ze(ee) {
      return `team-${ee.iconName}`
    }
    const je = new Map;
    for (const [Je, ve] of Object.entries(Fe)) {
      const ee = Ze(ve),
        Pe = Ve.x[Je];
      Pe && je.set(Pe.toLowerCase(), {
        icon: ee,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Ke = !1;
    const ze = new Set;

    function We(ee) {
      if (ee !== Ke) {
        Ke = ee;
        for (const ee of ze) ee()
      }
    }

    function ke(ee) {
      var Pe;
      return "string" === typeof ee && Ke && null !== (Pe = je.get(ee.toLowerCase())) && void 0 !== Pe ? Pe : null
    }

    function De(ee) {
      return ze.add(ee), () => {
        ze.delete(ee)
      }
    }
  },
  13953: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  22048: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23959: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  23964: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  23970: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  23978: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  23982: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);