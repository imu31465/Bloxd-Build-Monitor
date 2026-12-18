export const id = 220;
export const ids = [220];
export const modules = {
  12787: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => He,
      h: () => he,
      l: () => ue,
      o: () => me,
      r: () => Le,
      s: () => Re
    });
    Ne(64);
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(792),
      Ye = Ne(3309),
      te = Ne(1535),
      le = Ne(4996),
      se = Ne(12792),
      Qe = Ne(1411);

    function xe(ee) {
      return (0, se.t)(ee, ye.j, se.e, se.h, se.k)
    }

    function Re(ee) {
      const Pe = [];
      for (let Me = 0; Me < ye.j; Me++) {
        var Ne;
        Pe.push(null !== (Ne = ee[Me]) && void 0 !== Ne ? Ne : null)
      }
      return Pe
    }

    function Le(ee) {
      return ee.findIndex((ee => null !== ee))
    }

    function me(ee) {
      let {
        closed: Pe,
        closedDrawing: Ne,
        closedHighlight: Me,
        pad: ye = !1
      } = ee;
      return qe()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: ye,
        EmoteWheelOverlayClosed: Pe,
        EmoteWheelOverlayClosedDrawing: Pe && Ne,
        EmoteWheelOverlayClosedHighlight: Pe && Me
      })
    }

    function he(ee) {
      return ee.flatMap((ee => {
        const Pe = null !== ee ? (0, le.g)("emote", ee) : null;
        return null !== Pe ? [Pe] : []
      }))
    }

    function ue(ee, Pe, Ne) {
      const Me = null !== Pe ? ee[Pe] : null;
      return null !== Me ? (0, Ye.e)(Me).displayName : Ne("emotes:pickEmote")
    }

    function He(ee) {
      let {
        slots: Pe,
        highlightedSlotIdx: Ne,
        centreLabel: Me,
        onSelect: Re
      } = ee;
      const {
        t: Le
      } = (0, te.D)();
      return (0, Qe.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * se.q + "rem",
          height: 2 * se.q + "rem"
        },
        children: [(0, Qe.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${se.n} ${se.n}`,
          children: [Pe.map(((ee, Pe) => (0, Qe.jsx)("path", {
            d: xe(Pe),
            className: qe()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: Pe === Ne,
              EmoteWheelWedgeDisabled: null === ee
            }),
            onClick: Pe => {
              Pe.stopPropagation(), null !== ee && (null === Re || void 0 === Re || Re(ee))
            },
            "aria-label": null !== ee ? (0, Ye.e)(ee).displayName : Le("emotes:emptySlot")
          }, Pe))), (0, Qe.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: se.e,
            cy: se.e,
            r: se.k
          }), (0, Qe.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: se.e,
            cy: se.e,
            r: se.h
          }), null !== Ne && (0, Qe.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: xe(Ne)
          })]
        }), Pe.map(((ee, Pe) => {
          const Me = (0, se.y)(Pe, ye.j),
            Ye = se.d * Math.cos(Me),
            te = se.d * Math.sin(Me);
          return (0, Qe.jsx)("div", {
            className: qe()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: Pe === Ne,
              EmoteWheelSlotIconDisabled: null === ee
            }),
            style: {
              left: `calc(50% + ${Ye}rem)`,
              top: `calc(50% + ${te}rem)`,
              backgroundImage: null !== ee ? `url(${(0,le.g)("emote",ee)})` : void 0
            },
            "aria-hidden": !0
          }, Pe)
        })), (0, Qe.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: Me
        })]
      })
    }
  },
  12781: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => De,
      d: () => ze,
      g: () => We
    });
    var Me = Ne(64),
      qe = Ne(7020),
      ye = Ne(1458),
      Ye = Ne(1966),
      te = Ne(29),
      le = Ne(6436),
      se = Ne(3309),
      Qe = Ne(792),
      xe = Ne(2640),
      Re = Ne(2705),
      Le = Ne(1535),
      me = Ne(23),
      he = Ne(2197),
      ue = Ne(12787),
      He = Ne(12801),
      Xe = Ne(12792),
      de = Ne(12808),
      Ve = Ne(12685),
      Fe = Ne(12812),
      Se = Ne(4552),
      Ze = Ne(12818),
      je = (Ne(12841), Ne(1411));
    let Ke = null;

    function ze() {
      return null !== Ke
    }

    function We() {
      return "pad" === Ke
    }

    function ke() {
      return "inGame" === me.d.get("gameState") && !(0, he.r)()
    }
    const De = (0, Me.memo)((function() {
      const {
        t: ee
      } = (0, Le.D)(), {
        userContext: Pe
      } = (0, ye.d)(), [Ne, me] = (0, Me.useState)(null), [We, De] = (0, Me.useState)(null), Je = (0, Me.useRef)(null), ve = (0, Me.useCallback)((ee => {
        Je.current = ee, De(ee)
      }), []), pe = (0, Me.useRef)(0), Ae = (0, Me.useRef)(null), ne = (0, Me.useRef)({
        x: 0,
        y: 0
      }), Ue = (0, Me.useRef)(null), [we, Ee] = (0, Me.useState)(0), Te = (0, Me.useMemo)((() => {
        const ee = (0, Se.t)(Pe);
        return (0, ue.s)(ee)
      }), [Pe, we, Pe.getOwnedCosmeticPacks(), Pe.dailyDrop]), {
        keptInPlace: oe,
        closedDrawing: ge,
        closedHighlightSlotIdx: Ge,
        faceKey: re,
        noteOpen: Be,
        noteClose: Ce
      } = (0, Ze.k)(Te, ze);
      (0, Re.d)("cosmeticsUpdated", (ee => {
        ee.some((ee => ee.local && "emote" === ee.KN)) && Ee((ee => ee + 1))
      }));
      const fe = (0, Me.useRef)(!1),
        Ie = (0, Me.useCallback)((function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ee && (0, de.h)(), fe.current = Pe, Be(ee), ne.current = {
            x: 0,
            y: 0
          }, ve(null), me(ee)
        }), [ve, Be]),
        ie = (0, Me.useCallback)((() => {
          Ce(), me(null), ve(null), ne.current = {
            x: 0,
            y: 0
          }
        }), [ve, Ce]),
        Oe = (0, Me.useCallback)((ee => {
          if (Date.now() < pe.current) return;
          const Pe = (0, se.e)(ee),
            Ne = !!Pe.holdUntilMove,
            Me = Ne ? 600 : Math.ceil(1e3 * Pe.animation.animation_length / se.c) + 200;
          pe.current = Date.now() + Me, Ae.current = ee, xe.gameBridge.send("playEmote", ee), xe.gameBridge.send("applyTemporaryThirdPerson", Ne ? {} : {
            durationMs: Me
          })
        }), []);
      (0, Ye.i)("requestToggleEmoteWheel", (() => {
        null === Ne ? ke() && Ie("click") : ie()
      })), (0, Ye.i)("requestEmoteWheelHoldOpen", (() => {
        null === Ne && ke() && Ie((0, He.b)() ? "hold" : "click")
      })), (0, Ye.i)("requestEmoteWheelPadOpen", (ee => {
        null !== Ne || !ke() || (0, Ve.b)() || (0, Fe.n)() || Ie("pad", ee)
      })), (0, Ye.i)("requestEmoteRepeatLast", (() => {
        if (null !== Ne || !ke() || (0, Ve.b)() || (0, Fe.n)()) return;
        const ee = Ae.current;
        null !== ee && Te.includes(ee) ? Oe(ee) : Ie("pad", !0)
      }));
      const ce = () => {
        const ee = Je.current,
          Pe = null !== ee ? Te[ee] : null;
        null !== Pe && "pad" === Ne && Date.now() < pe.current || (ie(), null !== Pe && Oe(Pe))
      };
      (0, Ye.i)("emoteWheelPadAim", (ee => {
        if ("pad" !== Ne) return;
        const Pe = (0, Xe.E)(ee, Qe.j, Je.current);
        ve(null !== Pe && null !== Te[Pe] ? Pe : null)
      })), (0, Ye.i)("requestEmoteWheelPadCommit", (ee => {
        "pad" !== Ne || ee && fe.current || ce()
      })), (0, Ye.i)("appManagerUpdated|activeInputDevice", (ee => {
        null !== Ne && "pad" === Ne !== ("gamepad" === ee) && ie()
      })), (0, Me.useLayoutEffect)((() => (Ke = Ne, (0, le.u)("emoteWheel", "pad" === Ne), te.l.Dx(le.m), () => {
        Ke = null, (0, le.u)("emoteWheel", !1), te.l.Dx(le.m)
      })), [Ne]), (0, Ye.i)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Ne && ce()
      })), (0, Ye.i)("requestEmoteWheelClose", (() => {
        null !== Ne && ie()
      })), (0, Ye.i)("appManagerUpdated|gameState", (ee => {
        "inGame" !== ee && ie()
      })), (0, Ye.i)("appManagerUpdated|menuStack", (() => {
        (0, he.r)() && ie()
      })), (0, Ye.i)("pointerLockUpdate", (ee => {
        ee || "hold" !== Ne || ie()
      })), (0, Me.useEffect)((() => {
        if (null === Ne) return;
        const ee = ee => {
          "Escape" === ee.key && (ee.stopImmediatePropagation(), ee.preventDefault(), ie())
        };
        return document.addEventListener("keydown", ee, !0), () => {
          document.removeEventListener("keydown", ee, !0)
        }
      }), [Ne, ie]), (0, qe.e)(!0, "click" === Ne, "EmoteWheelOverlay"), (0, Me.useEffect)((() => {
        if ("hold" === Ne) return xe.gameBridge.send("holdEmoteWheel", !0), () => {
          xe.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Ne]), (0, Me.useEffect)((() => {
        if ("hold" !== Ne) return;
        const ee = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          Pe = Xe.q * ee,
          Me = Xe.p * ee,
          qe = ee => {
            let Ne = ne.current.x + ee.movementX,
              qe = ne.current.y + ee.movementY;
            const ye = Math.hypot(Ne, qe);
            if (ye > Pe) {
              const ee = Pe / ye;
              Ne *= ee, qe *= ee
            }
            ne.current = {
              x: Ne,
              y: qe
            }, ve(function(ee, Pe, Ne, Me) {
              if (Math.hypot(ee, Pe) < Ne) return null;
              const qe = (0, Xe.x)(ee, Pe, Qe.j);
              return null === Me[qe] ? null : qe
            }(Ne, qe, Me, Te))
          };
        return document.addEventListener("mousemove", qe), () => {
          document.removeEventListener("mousemove", qe)
        }
      }), [Ne, Te, ve]);
      const ae = null === Ne,
        be = !ae || oe;
      if ((0, Me.useLayoutEffect)((() => {
          var ee;
          null === (ee = Ue.current) || void 0 === ee || ee.toggleAttribute("inert", ae)
        }), [ae, be]), !be) return null;
      const eP = ae ? Ge : "hold" === Ne || "pad" === Ne ? We : null,
        PP = (0, ue.l)(Te, ae ? Ge : We, ee);
      return (0, je.jsx)("div", {
        ref: Ue,
        className: (0, ue.o)({
          closed: ae,
          closedDrawing: ge,
          closedHighlight: null !== Ge,
          pad: "pad" === Ne
        }),
        "aria-hidden": !!ae || void 0,
        onMouseDown: ae ? void 0 : ee => {
          ee.target === ee.currentTarget && ie()
        },
        children: (0, je.jsx)(ue.e, {
          slots: Te,
          highlightedSlotIdx: eP,
          centreLabel: PP,
          onSelect: ae ? void 0 : ee => {
            ie(), Oe(ee)
          }
        }, re)
      })
    }))
  },
  12741: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => ye
    });
    var Me = Ne(2624);
    const qe = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      ye = ee => "string" === typeof ee.icon && "" !== ee.icon && "string" === typeof ee.keycode && qe.test(ee.keycode),
      Ye = ee => "Space" === ee ? "_" : Me.i[ee]
  },
  12801: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    var Me = Ne(23);

    function qe() {
      return !Me.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12828: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => xe,
      e: () => he,
      i: () => me,
      j: () => de,
      l: () => ue,
      n: () => Xe,
      q: () => He
    });
    var Me = Ne(64),
      qe = Ne(4265),
      ye = Ne(29),
      Ye = Ne(23),
      te = Ne(12830),
      le = Ne(12826),
      se = Ne(948),
      Qe = Ne(4959);
    const xe = 2e3,
      Re = 2,
      Le = 8;

    function me(ee, Pe) {
      let {
        lowPriority: Ne = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Me = ee.map((ee => {
        const Pe = new Image;
        return Ne && (Pe.fetchPriority = "low"), Pe.src = ee, Pe.decode().catch((() => {}))
      }));
      return new Promise((ee => {
        const Ne = setTimeout((() => {
          ee("timed out")
        }), Pe);
        Promise.all(Me).then((() => {
          clearTimeout(Ne), ee("decoded")
        }))
      }))
    }

    function he(ee) {
      let Pe = 0,
        Ne = 0;
      const Me = () => {
        Pe++, Pe > Re ? ee() : Ne = requestAnimationFrame(Me)
      };
      return Ne = requestAnimationFrame(Me), () => {
        cancelAnimationFrame(Ne)
      }
    }

    function ue(ee) {
      let Pe = () => {};
      const Ne = () => {
        Pe = (0, se.d)((Pe => {
          Pe.timeRemaining() < Le ? Ne() : ee()
        }))
      };
      return Ne(), () => {
        Pe()
      }
    }

    function He(ee, Pe) {
      let Ne = () => {},
        Me = null;
      const qe = () => {
        Ne = ee((() => {
          const ee = (0, Qe.d)();
          null !== ee ? (Me = ee, Pe(ee)) : Ne = (0, Qe.s)(qe)
        }))
      };
      return qe(), () => {
        var ee;
        Ne(), null === (ee = Me) || void 0 === ee || ee()
      }
    }

    function Xe(ee, Pe) {
      return He((Pe => function(ee, Pe) {
        let Ne, Me = !1,
          qe = () => {};
        const ye = () => {
          if (Me) return;
          const Ye = ee.pollMsUntilIdle();
          Ye > 0 ? Ne = setTimeout(ye, Ye) : qe = (0, se.d)((Ne => {
            Me || (Ne.timeRemaining() < Le || ee.pollMsUntilIdle() > 0 ? ye() : Pe())
          }))
        };
        return ye(), () => {
          Me = !0, clearTimeout(Ne), qe()
        }
      }(ee, Pe)), Pe)
    }

    function de(ee, Pe) {
      let {
        drawsOnShow: Ne = !1,
        keepsWatching: se = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Qe = Ne || se,
        xe = (0, qe.m)(),
        [Re, Le] = (0, Me.useState)((() => xe.shown || !Qe && Ye.d.get("isAppSkipped"))),
        [me, ue] = (0, Me.useState)(!1);
      return (0, Me.useEffect)((() => {
        if (Re) return;
        let Ne, Me = !1,
          qe = () => {},
          me = performance.now(),
          He = () => {},
          de = !Qe,
          Ve = null,
          Fe = null,
          Se = !1,
          Ze = null,
          je = () => {};
        const Ke = () => {
            var ee;
            je(), null === (ee = Ze) || void 0 === ee || ee.stop(), Ze = null
          },
          ze = Pe => {
            Me || (Me = !0, Ke(), Le(!0), (0, te.F)(ee, Pe, performance.now() - me))
          },
          We = Qe ? () => {} : xe.whenShown((() => {
            ze("cut short as the in-game UI showed")
          })),
          ke = ye.l.subscribe("appManagerUpdated|isAppSkipped", (Pe => {
            if (Pe && de && se && null !== Fe) Ne = Fe, de = !1, Se = !0, qe(), qe = () => {}, Ke(), je = () => {}, ue(!0), Ve = Ne, (0, te.F)(ee, "paused by a full-screen prompt", performance.now() - me);
            else if (Pe && de) ze("cut short by a full-screen prompt");
            else if (!Pe && null !== Ve) {
              const ee = Ve;
              Ve = null, ee()
            }
            var Ne
          }));
        return de && Ye.d.get("isAppSkipped") && ze("cut short by a full-screen prompt"), Me || Pe({
          over: () => Me,
          paused: () => Se,
          afterFrames: ee => {
            Se || (qe = he((() => {
              Me || Se || ee()
            })))
          },
          whenShown: ee => {
            const Pe = () => {
              Me || (de = !0, Se ? (Se = !1, ee(), ue(!1)) : (me = performance.now(), ee()))
            };
            se && (Fe = Pe), He = xe.whenShown((() => {
              Ye.d.get("isAppSkipped") ? Ve = Pe : Pe()
            }))
          },
          whenIdle: ee => {
            Se || (je = Xe(Ze ??= (0, le.e)(), (Pe => {
              Me || Se ? Pe() : ee(Pe)
            })))
          },
          after: (ee, Pe) => {
            Ne = setTimeout((() => {
              Me || Pe()
            }), ee)
          },
          finish: ze
        }), () => {
          Me = !0, clearTimeout(Ne), qe(), Ke(), We(), He(), ye.l.unsubscribe(ke)
        }
      }), []), !Re && !me
    }
  },
  12792: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => Re,
      E: () => Le,
      d: () => ye,
      e: () => te,
      h: () => se,
      k: () => le,
      n: () => Ye,
      p: () => qe,
      q: () => Me,
      t: () => me,
      x: () => xe,
      y: () => Qe
    });
    const Me = 14,
      qe = 6,
      ye = (Me + qe) / 2,
      Ye = 200,
      te = Ye / 2,
      le = Ye / 2 - 1,
      se = qe / Me * (Ye / 2),
      Qe = (ee, Pe) => -Math.PI / 2 + 2 * ee * Math.PI / Pe,
      xe = (ee, Pe, Ne) => {
        const Me = 2 * Math.PI / Ne;
        return (Math.round((Math.atan2(Pe, ee) + Math.PI / 2) / Me) % Ne + Ne) % Ne
      },
      Re = .5,
      Le = (ee, Pe, Ne) => Math.hypot(ee.x, ee.y) < Re ? Ne : xe(ee.x, ee.y, Pe),
      me = (ee, Pe, Ne, Me, qe) => {
        const ye = Math.PI / Pe,
          Ye = Qe(ee, Pe),
          te = Ye - ye,
          le = Ye + ye,
          se = (ee, Pe) => `${Ne+ee*Math.cos(Pe)} ${Ne+ee*Math.sin(Pe)}`;
        return [`M ${se(Me,te)}`, `L ${se(qe,te)}`, `A ${qe} ${qe} 0 0 1 ${se(qe,le)}`, `L ${se(Me,le)}`, `A ${Me} ${Me} 0 0 0 ${se(Me,te)}`, "Z"].join(" ")
      }
  },
  12818: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => xe,
      g: () => Le,
      k: () => me
    });
    var Me = Ne(64),
      qe = Ne(23),
      ye = Ne(12826),
      Ye = Ne(12828),
      te = Ne(4959),
      le = Ne(12787),
      se = Ne(12830),
      Qe = Ne(1723);
    const xe = 150,
      Re = 1e3;

    function Le() {
      const ee = (0, Qe.n)("wheelClosedDraw");
      return "zero" === ee || "off" === ee ? ee : "nearZero"
    }

    function me(ee, Pe) {
      const [Ne, Qe] = (0, Me.useState)(!1), [me, he] = (0, Me.useState)(!1), [ue, He] = (0, Me.useState)(null), [Xe, de] = (0, Me.useState)(0), Ve = (0, Me.useRef)(null), Fe = (0, Me.useRef)(ee);
      Fe.current = ee;
      const Se = (0, Me.useRef)(Pe);
      Se.current = Pe;
      const Ze = (0, Me.useRef)(!1),
        je = (0, Me.useCallback)((() => {
          Ze.current && (Ze.current = !1, (0, se.j)(Fe.current))
        }), []);
      (0, Me.useEffect)((() => je), [je]);
      const Ke = (0, Me.useCallback)((ee => {
        const Pe = Ve.current;
        Ze.current = !0, (0, se.s)(ee, Fe.current, null !== Pe), null !== Pe && (Pe(), de((ee => ee + 1))), Qe(!0)
      }), []);
      return (0, Me.useEffect)((() => {
        const ee = Le();
        if ("off" === ee) return void(0, se.g)();
        const Pe = "nearZero" === ee,
          Ne = Pe ? "closed draw" : "closed raster at opacity 0",
          Me = (0, ye.e)(),
          me = performance.now();
        let ue, Xe = !1,
          de = () => {},
          Ze = () => {};
        const je = () => {
            de(), Ze(), clearTimeout(ue)
          },
          Ke = ee => {
            Xe = !0, Me.stop(), (0, se.m)(ee, performance.now() - me, Pe ? .004 : 0)
          },
          ze = ee => {
            de = (0, Ye.n)(Me, (Pe => {
              if (Se.current() || qe.d.get("isAppSkipped")) return Pe(), void(ue = setTimeout((() => {
                ze(ee)
              }), Re));
              ee(Pe)
            }))
          },
          We = () => {
            ze((ee => {
              if ((0, te.j)("emote wheel highlight")) return ee(), void Ke("its highlight drawn in the join's waits");
              const Me = (0, le.r)(Fe.current);
              if (Me < 0) return ee(), void Ke("with no emote to highlight");
              const qe = () => {
                Ve.current = null, He(null), he(!1)
              };
              Ve.current = () => {
                je(), qe(), We()
              }, he(Pe), He(Me);
              const ye = (0, te.n)("emote wheel highlight");
              Ze = (0, Ye.e)((() => {
                ue = setTimeout((() => {
                  qe(), (0, se.q)(Ne, Fe.current), Pe && ye(), ee(), Ke("with its highlight")
                }), xe)
              }))
            }))
          };
        return ze((ee => {
          Qe(!0), he(Pe);
          const Me = (0, te.n)("emote wheel closed");
          Ze = (0, Ye.e)((() => {
            he(!1), (0, se.q)(Ne, Fe.current), Pe && Me(), ee(), (0, te.j)("emote wheel highlight") ? Ke("its highlight drawn in the join's waits") : (0, Ye.i)((0, le.h)(Fe.current), Ye.b).then((() => {
              Xe || We()
            }))
          }))
        })), () => {
          Xe = !0, je(), Me.stop(), Ve.current = null
        }
      }), []), {
        keptInPlace: Ne,
        closedDrawing: me,
        closedHighlightSlotIdx: ue,
        faceKey: Xe,
        noteOpen: Ke,
        noteClose: je
      }
    }
  },
  12849: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye
    });
    var Me = Ne(64),
      qe = Ne(12760),
      ye = Ne(4262);

    function Ye() {
      const ee = (0, ye.j)("shopInfo"),
        [, Pe] = (0, Me.useState)((() => (0, qe.e)(ee)));
      return (0, ye.h)("shopInfo", (ee => {
        Pe((0, qe.e)(ee))
      })), !(0, qe.e)(ee)
    }
  },
  12733: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      g: () => Ye,
      h: () => te,
      k: () => qe
    });
    var Me = Ne(12741);
    const qe = ee => {
        const Pe = [];
        ee.holdingGun && Pe.push({
          kind: "reload"
        }), ee.touchscreenActionButton && Pe.push({
          kind: "touchButton",
          label: ee.touchscreenActionButton
        });
        for (const ye of null !== (Ne = null === (qe = ee.customButtons) || void 0 === qe ? void 0 : qe.filter(Me.g)) && void 0 !== Ne ? Ne : []) {
          var Ne, qe;
          Pe.push({
            kind: "customButton",
            id: ye.id,
            icon: ye.icon,
            description: ye.description
          })
        }
        return Pe
      },
      ye = ee => ee.length >= 2,
      Ye = ee => "specialAction" !== ee.kind,
      te = (ee, Pe) => {
        if (null === ee || null === Pe) return ee === Pe;
        if (ee.kind !== Pe.kind) return !1;
        switch (ee.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ee.action === Pe.action;
          case "customButton":
            return ee.id === Pe.id && ee.icon === Pe.icon;
          case "touchButton":
            return ee.label === Pe.label
        }
      }
  },
  12725: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      i: () => Le,
      m: () => xe,
      q: () => me
    });
    var Me = Ne(64),
      qe = Ne(29),
      ye = Ne(1966),
      Ye = Ne(12733),
      te = Ne(12743);
    let le = null;
    const se = () => le,
      Qe = ee => {
        (0, Ye.h)(le, ee) || (le = ee, qe.l.Dx(te.g, le))
      },
      xe = () => {
        const [ee, Pe] = (0, Me.useState)(se);
        return (0, ye.i)(te.g, Pe), ee
      };
    let Re = !1;
    const Le = ee => {
        ee !== Re && (Re = ee, qe.l.Dx(te.k, ee))
      },
      me = () => {
        const [ee, Pe] = (0, Me.useState)(Re);
        return (0, ye.i)(te.k, Pe), ee
      }
  },
  12743: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      g: () => Me,
      k: () => qe,
      n: () => te,
      r: () => le,
      u: () => se,
      y: () => Ye
    });
    const Me = "controllerActionHintChanged",
      qe = "controllerActionWheelHintChanged",
      ye = "controllerOpenChat",
      Ye = "controllerSneakToggledChanged",
      te = "controllerAttackLatchedChanged",
      le = "controllerDropStackHoldChanged",
      se = "controllerPickBlockHintChanged"
  },
  12655: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      c: () => ye,
      f: () => le,
      i: () => te
    });
    var Me = Ne(1966),
      qe = Ne(1906);
    const ye = "controllerInventoryCursorChanged",
      Ye = {
        showing: !1,
        kind: null,
        holding: !1,
        slotHasItem: !1,
        pressHints: null,
        hasCategories: !1,
        hasList: !1,
        openButtonCloses: !1,
        steppingSlots: !1,
        quickMoveToHotbar: !1,
        dropStackHold: null,
        hotbarPicking: !1
      },
      te = () => {
        var ee, Pe;
        return (0, Me.k)(ye, null !== (ee = null === (Pe = (0, qe.d)()) || void 0 === Pe ? void 0 : Pe.getInventoryCursorState()) && void 0 !== ee ? ee : Ye)
      },
      le = () => {
        var ee, Pe;
        return null !== (ee = null === (Pe = (0, qe.d)()) || void 0 === Pe ? void 0 : Pe.isPadSteppingSlots()) && void 0 !== ee && ee
      }
  },
  12648: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Re,
      f: () => te,
      j: () => le,
      m: () => Ye,
      o: () => ye,
      p: () => Qe,
      t: () => xe
    });
    let Me = null;
    const qe = new Set,
      ye = ee => (Me = ee, () => {
        if (Me === ee) {
          Me = null;
          for (const ee of qe) ee()
        }
      }),
      Ye = ee => (qe.add(ee), () => {
        qe.delete(ee)
      }),
      te = () => Me,
      le = () => null !== Me;
    let se = null;
    const Qe = ee => {
        se = ee
      },
      xe = () => {
        const ee = se;
        return se = null, ee
      },
      Re = (ee, Pe) => {
        var Ne, Me;
        return null !== (Ne = null !== (Me = ee.find((ee => ee.element === Pe))) && void 0 !== Me ? Me : ee.find((ee => ee.element.contains(Pe)))) && void 0 !== Ne ? Ne : null
      }
  },
  12663: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      c: () => Ye
    });
    var Me = Ne(64);
    const qe = new WeakMap,
      ye = ee => {
        var Pe, Ne;
        return null !== (Pe = null === (Ne = qe.get(ee)) || void 0 === Ne ? void 0 : Ne.current) && void 0 !== Pe ? Pe : null
      },
      Ye = (ee, Pe) => {
        const Ne = (0, Me.useRef)(Pe);
        Ne.current = Pe;
        const ye = (0, Me.useRef)(null);
        (0, Me.useEffect)((() => {
          const Pe = ee.current,
            Me = ye.current;
          Pe !== Me && (Me && qe.get(Me) === Ne && qe.delete(Me), ye.current = Pe, Pe && qe.set(Pe, Ne))
        })), (0, Me.useEffect)((() => () => {
          const ee = ye.current;
          ee && qe.get(ee) === Ne && qe.delete(ee), ye.current = null
        }), [])
      }
  },
  12843: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => le,
      h: () => te
    });
    Ne(29);
    var Me = Ne(2638),
      qe = Ne(1906),
      ye = Ne(1889);
    const Ye = ee => {
        var Pe, Ne;
        return (0, ye.j)() && null !== (Pe = null === (Ne = (0, qe.d)()) || void 0 === Ne ? void 0 : Ne.getGlyphForNoaAction(ee)) && void 0 !== Pe ? Pe : null
      },
      te = "controllerGlyph:",
      le = ee => ee.startsWith(te);
    ye.b, Me.h, Me.d
  },
  12130: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      i: () => le,
      m: () => ye
    });
    const Me = (ee, Pe) => {
        var Ne, Me;
        return null !== (Ne = ee && (null === (Me = Object.getOwnPropertyDescriptor(ee, Pe)) || void 0 === Me ? void 0 : Me.get)) && void 0 !== Ne ? Ne : null
      },
      qe = ee => {
        const Pe = ee.vendorName;
        return "string" === typeof Pe ? Pe : void 0
      },
      ye = ee => {
        const Pe = ee;
        return {
          index: Pe.index,
          id: Pe.id,
          connected: Pe.connected,
          mapping: Pe.mapping,
          buttons: Array.from(Pe.buttons, (ee => ({
            pressed: ee.pressed,
            value: ee.value
          }))),
          axes: Array.from(Pe.axes),
          vendorName: qe(ee)
        }
      },
      Ye = ((ee, Pe) => {
        const Ne = Me(ee, "index"),
          ye = Me(ee, "id"),
          Ye = Me(ee, "connected"),
          te = Me(ee, "mapping"),
          le = Me(ee, "buttons"),
          se = Me(ee, "axes"),
          Qe = Me(Pe, "pressed"),
          xe = Me(Pe, "value");
        return Ne && ye && Ye && te && le && se && Qe && xe ? ee => {
          const Pe = le.call(ee),
            Me = se.call(ee),
            Re = {
              index: Number(Ne.call(ee)),
              id: String(ye.call(ee)),
              connected: !0 === Ye.call(ee),
              mapping: String(te.call(ee)),
              buttons: [],
              axes: [],
              vendorName: qe(ee)
            };
          for (let Ne = 0; Ne < Pe.length; Ne++) Re.buttons.push({
            pressed: !0 === Qe.call(Pe[Ne]),
            value: Number(xe.call(Pe[Ne]))
          });
          for (let Ne = 0; Ne < Me.length; Ne++) Re.axes.push(Number(Me[Ne]));
          return Re
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      te = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      le = () => te ? te.call(navigator) : []
  },
  12121: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => Me,
      i: () => ye,
      j: () => qe
    });
    const Me = {
        min: .1,
        max: .3
      },
      qe = 1e3,
      ye = 100;
    class Ye {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ee, Pe) {
        const Ne = null === this.lastMs ? 0 : Math.min(Math.max(0, Pe - this.lastMs), ye);
        this.lastMs = Pe;
        const Ye = Math.hypot(ee.x, ee.y);
        if (Ye >= Me.max) return this.anchor = null, void(this.returning = !0);
        Ye >= Me.min || (this.returning = !1);
        const te = this.anchor;
        if (!te || Math.hypot(ee.x - te.x, ee.y - te.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ee.x,
          y: ee.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Ne, this.steadyMs < qe) return;
        const le = Math.max(Ye, Math.hypot(te.x, te.y));
        le < Me.min ? this.deadzone = 0 : this.returning && (this.deadzone = le + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(ee) {
        return Math.hypot(ee.x, ee.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : ee
      }
    }
  },
  12135: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    const Me = ee => ({
        pressed: ee,
        value: ee ? 1 : 0
      }),
      qe = ee => {
        const Pe = Pe => {
            var Ne;
            return null !== (Ne = ee.buttons[Pe]) && void 0 !== Ne ? Ne : Me(!1)
          },
          Ne = Pe => {
            var Ne;
            return null !== (Ne = ee.axes[Pe]) && void 0 !== Ne ? Ne : 0
          },
          qe = ee.axes.length > 9,
          ye = qe ? (ee => {
            const Pe = 0 !== ee;
            return {
              up: Pe && (ee >= -1 && ee < -.7 || ee >= .95 && ee <= 1),
              right: Pe && ee >= -.75 && ee < -.1,
              down: Pe && ee >= -.2 && ee < .45,
              left: Pe && ee >= .4 && ee <= 1
            }
          })(Ne(9)) : {
            up: Ne(5) < -.5,
            down: Ne(5) > .5,
            left: Ne(4) < -.5,
            right: Ne(4) > .5
          };
        return {
          ...ee,
          mapping: "standard",
          buttons: [Pe(1), Pe(2), Pe(0), Pe(3), Pe(4), Pe(5), Pe(6), Pe(7), Pe(8), Pe(9), Pe(10), Pe(11), Me(ye.up), Me(ye.down), Me(ye.left), Me(ye.right), Pe(12)],
          axes: [Ne(0), Ne(1), Ne(2), Ne(qe ? 5 : 3)]
        }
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
  12812: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      e: () => Ye,
      i: () => ye,
      j: () => Me,
      k: () => te,
      n: () => se,
      o: () => Qe
    });
    const Me = "controllerActionWheelOpen",
      qe = "controllerActionWheelAim",
      ye = "controllerActionWheelCommit",
      Ye = "controllerActionWheelClose",
      te = "controllerActionWheelPick";
    let le = !1;
    const se = () => le,
      Qe = ee => {
        le = ee
      }
  },
  12808: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      h: () => qe
    });
    let Me = 0;
    const qe = () => {
        Me++
      },
      ye = () => Me
  },
  12685: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      e: () => qe,
      g: () => Ye,
      k: () => ye,
      o: () => Me,
      q: () => se
    });
    const Me = "controllerQuickChatWheelOpen",
      qe = "controllerQuickChatWheelAim",
      ye = "controllerQuickChatWheelCommit",
      Ye = "controllerQuickChatWheelClose";
    let te = !1;
    const le = () => te,
      se = ee => {
        te = ee
      }
  },
  12830: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => de,
      F: () => me,
      J: () => De,
      K: () => Le,
      b: () => ue,
      f: () => he,
      g: () => Ve,
      j: () => ne,
      m: () => He,
      q: () => ve,
      s: () => Ae,
      w: () => je,
      z: () => Xe
    });
    var Me = Ne(29),
      qe = Ne(12835),
      ye = Ne(12838),
      Ye = Ne(1723);
    const te = 40;
    let le = !1,
      se = null,
      Qe = null,
      xe = 0;

    function Re() {
      let ee = 0;
      return Pe => {
        ee >= te || (ee++, (0, Ye.l)("frame", `${Pe} at ${(0,ye.d)(performance.now())} ms${ee===te?" (last of these lines)":""}`))
      }
    }

    function Le() {
      if (xe = 0, le) return;
      le = !0, document.hidden && (se = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (se = performance.now(), Qe = null) : Qe = performance.now()
      }));
      const ee = Re();
      Me.l.subscribe("cameraZoomSet", (Pe => {
        0 === xe && Pe > 0 ? ee(`zoom left first person (to ${Pe.toFixed(1)})`) : xe > 0 && 0 === Pe && ee("zoom back to first person"), xe = Pe
      }));
      const Pe = Re(),
        Ne = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [qe, ye] of Object.entries(Ne)) Me.l.subscribe(qe, (() => {
        Pe(`emote wheel asked for (${ye})`)
      }))
    }

    function me(ee, Pe, Ne) {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `${ee} prewarm ${Pe} after ${Math.round(Ne)} ms, at ${(0,ye.d)(performance.now())} ms`)
    }

    function he(ee, Pe) {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `chat effect prewarm scope ${ee}, worn in the room: [${Pe.join(", ")}], at ${(0,ye.d)(performance.now())} ms`)
    }

    function ue(ee, Pe, Ne) {
      if ((0, Ye.p)("frame")) {
        const Me = "menu" === Ne ? "for the menu's tiles" : "for a player present";
        (0, Ye.l)("frame", `chat effect prewarm drew ${ee} ${Me} after ${Math.round(Pe)} ms, at ${(0,ye.d)(performance.now())} ms`)
      }
    }

    function He(ee, Pe, Ne) {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `emote wheel drawn closed (opacity ${Ne}) ${ee} after ${Math.round(Pe)} ms, at ${(0,ye.d)(performance.now())} ms`)
    }

    function Xe(ee, Pe, Ne) {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `join wait prewarm ${ee} ${Pe} after ${Math.round(Ne)} ms, at ${(0,ye.d)(performance.now())} ms`)
    }

    function de(ee) {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `join wait prewarm off (${ee}), at ${(0,ye.d)(performance.now())} ms`)
    }

    function Ve() {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ye.d)(performance.now())} ms`)
    }
    const Fe = 1e3,
      Se = 5e3,
      Ze = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function je(ee) {
      var Pe;
      Ze.watching && (Ze.frames++, Ze.longestMs = Math.max(Ze.longestMs, ee), null !== (Pe = We) && void 0 !== Pe && Pe.tailOver && pe())
    }
    let Ke = "unknown",
      ze = null,
      We = null,
      ke = 0;

    function De(ee) {
      Ke = ee
    }

    function Je(ee) {
      return ee.join(",")
    }

    function ve(ee, Pe) {
      ze = {
        atMs: performance.now(),
        by: ee,
        slots: Je(Pe)
      }
    }

    function pe() {
      var ee;
      const Pe = We;
      if (null === Pe) return;
      We = null, null !== Pe.timer && clearTimeout(Pe.timer);
      const {
        longestMs: Ne,
        frames: Me
      } = Ze;
      Ze.watching = !1;
      const qe = performance.now(),
        le = null !== (ee = Pe.closedMs) && void 0 !== ee ? ee : qe,
        se = `to ${Math.round(qe-le)} ms after its close ${Math.round(le-Pe.openedMs)} ms in`,
        Qe = 0 === Me ? "no drawn frames counted" : `longest frame ${(0,ye.d)(Ne)} ms of ${Me}`;
      ke++, (0, Ye.l)("frame", `${Pe.text}; ${Qe} ${se}${ke===te?" (last of these lines)":""}`)
    }

    function Ae(ee, Pe, Ne) {
      if (null !== We && null === We.closedMs) return;
      if (pe(), !(0, Ye.p)("frame") || ke >= te) return;
      const Me = performance.now(),
        le = (0, qe.e)(),
        xe = [`emote wheel opened (${ee}) at ${(0,ye.d)(Me)} ms`];
      null === ze ? xe.push("never drawn before", null === le ? "no render loss" : "a render loss before") : xe.push(`last drawn ${Math.round(Me-ze.atMs)} ms before (${ze.by})`, ze.slots === Je(Pe) ? "slots same" : "slots changed", null !== le && le >= ze.atMs ? "a render loss since" : "no render loss since"), xe.push(Ne ? "face drawn afresh" : "face same", function(ee) {
        return null === se ? "page not hidden since the frame topic started" : null === Qe ? `page hidden ${Math.round(ee-se)} ms before, not shown since` : `page last hidden ${Math.round(ee-se)} ms before (for ${Math.round(Qe-se)} ms)`
      }(Me), `backend ${Ke}`), We = {
        openedMs: Me,
        closedMs: null,
        tailOver: !1,
        text: xe.join(", "),
        timer: null
      }, Ze.longestMs = 0, Ze.frames = 0, Ze.watching = !0
    }

    function ne(ee) {
      ve("open", ee);
      const Pe = We;
      null !== Pe && null === Pe.closedMs && (Pe.closedMs = performance.now(), Pe.timer = setTimeout((() => {
        Pe.tailOver = !0, Pe.timer = setTimeout(pe, Se)
      }), Fe))
    }
  },
  12826: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => me
    });
    var Me = Ne(1663),
      qe = Ne(2405),
      ye = Ne(12130),
      Ye = Ne(1913),
      te = Ne(12121),
      le = Ne(1930),
      se = Ne(12135);
    const Qe = 2e3,
      xe = 300,
      Re = .25,
      Le = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function me() {
      let ee = performance.now();
      const Pe = function(ee) {
          const Pe = new Map,
            Ne = (Ne, Me, qe) => {
              var ye;
              if ("standard" === Ne.mapping) return Ne.axes.slice(0, 4);
              if (!(0, Ye.b)(Ne, ee)) return [];
              const le = `${Me}:${Ne.id}`,
                se = null !== (ye = Pe.get(le)) && void 0 !== ye ? ye : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return Pe.set(le, se), Ne.axes.slice(0, 4).map(((ee, Pe) => {
                if (!se.counts[Pe]) {
                  var Ne;
                  const Me = Math.abs(ee) <= Re ? null !== (Ne = se.sinceMs[Pe]) && void 0 !== Ne ? Ne : qe : null;
                  se.sinceMs[Pe] = Me, se.counts[Pe] = null !== Me && qe - Me >= te.j
                }
                return se.counts[Pe] ? ee : 0
              }))
            };
          return () => function(ee) {
            let Pe = [];
            try {
              Pe = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const Ne = performance.now();
            for (const [Me, qe] of Array.from(Pe).entries()) {
              if (!qe) continue;
              const Pe = (0, ye.m)(qe),
                Ye = (0, le.i)(Pe) ? (0, se.b)(Pe) : Pe,
                te = ee(Ye, Me, Ne);
              if (Ye.buttons.some((ee => ee.pressed)) || te.some((ee => Math.abs(ee) > Re))) return !0
            }
            return !1
          }(Ne)
        }((0, Ye.d)()),
        Ne = new Set,
        me = new Set,
        he = Pe => {
          ee = performance.now(), Pe instanceof KeyboardEvent ? "keyup" === Pe.type ? ("Meta" === Pe.key && Ne.clear(), Ne.delete(Pe.code)) : Pe.metaKey || Ne.add(Pe.code) : "pointerdown" === Pe.type ? me.add(Pe.pointerId) : "pointerup" !== Pe.type && "pointercancel" !== Pe.type || me.delete(Pe.pointerId)
        },
        ue = () => {
          Ne.clear(), me.clear()
        };
      for (const Me of Le) window.addEventListener(Me, he, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", ue), {
        pollMsUntilIdle: () => {
          const ye = performance.now();
          return (Ne.size > 0 || me.size > 0 || "visible" !== document.visibilityState || (0, qe.h)(document.activeElement) || Pe()) && (ee = ye), Math.max(0, ee + ((0, Me.o)() ? xe : Qe) - ye)
        },
        stop: () => {
          for (const ee of Le) window.removeEventListener(ee, he, {
            capture: !0
          });
          window.removeEventListener("blur", ue)
        }
      }
    }
  },
  12760: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(12764),
      qe = Ne(755),
      ye = Ne(846);

    function Ye(ee) {
      var Pe, Ne;
      if ((0, qe.B)(ee)) return !0;
      const Ye = null !== (Pe = null === (Ne = ye.siteUsedData[ye.siteUsed]) || void 0 === Ne ? void 0 : Ne.adConfig.showRewardedAds) && void 0 !== Pe && Pe;
      for (const qe in ee) {
        const Pe = ee[qe];
        if (null !== Pe && void 0 !== Pe && Pe.items)
          for (const ee in Pe.items)
            if ((0, Me.j)(Pe.items[ee], Ye)) return !1
      }
      return !0
    }
  },
  12841: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);