export const id = 30;
export const ids = [30];
export const modules = {
  40774: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      i: () => qt,
      j: () => Ot,
      k: () => It,
      l: () => Tt,
      m: () => ot,
      q: () => it
    });
    var Lt = ht(37430),
      Rt = ht(3981),
      At = ht(3986),
      bt = ht(11320),
      Ut = ht(1760),
      Gt = ht(40267),
      et = ht(64),
      kt = ht(77),
      mt = ht(1504);

    function Tt() {
      var tt;
      return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
        children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ot(tt) {
      var pt;
      let {
        show: ht
      } = tt;
      (0, Ut.i)(Rt.e, (0, Rt.v)());
      const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
      return (0, et.useEffect)((() => {
        var tt;
        ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
      }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
        showing: ht,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gt || void 0 === Gt ? void 0 : Gt.content
      })
    }
    const rt = new Map;

    function ft(tt) {
      let pt = rt.get(tt);
      return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
    }

    function Kt(tt) {
      let {
        placement: pt = "bottom"
      } = tt;
      const ht = (0, et.useRef)(null);
      return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
        ref: ht,
        id: `clientGameHud-${pt}`,
        style: {
          display: "contents"
        }
      })
    }

    function it(tt) {
      return (0, Gt.h)(ft(tt))
    }

    function qt(tt) {
      let {
        children: pt,
        placement: ht = "bottom"
      } = tt;
      const Lt = it(ht);
      return Lt ? (0, kt.createPortal)(pt, Lt) : null
    }
    const ot = new Gt.d;

    function It() {
      const tt = (0, Gt.h)(ot);
      return (0, mt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, mt.jsx)(Kt, {
          placement: "topCentre"
        })
      })
    }
  },
  40550: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => lt,
      g: () => Mt,
      j: () => Ct,
      l: () => Bt,
      n: () => Dt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(4547),
      Ut = ht(424),
      Gt = ht(3941),
      et = ht(5853),
      kt = ht(26),
      mt = ht(2419),
      Tt = ht(39),
      Ot = ht(2444),
      rt = ht(22),
      ft = ht(2357),
      Kt = ht(1702),
      it = ht(11457),
      qt = ht(2378),
      ot = ht(1418),
      It = ht(40559),
      Qt = ht(1504);
    const Yt = 7e3;

    function Bt() {
      const {
        loadingOverlayVisible: tt,
        openInGameMenuName: pt,
        openEverythingMenuName: ht
      } = (0, rt.l)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), Lt = (0, et.i)();
      return tt || null !== pt || null !== ht || Lt
    }

    function Dt(tt, pt, ht) {
      const Rt = (0, Lt.useRef)(ht);
      Rt.current = ht;
      const At = (0, Lt.useRef)({
        card: tt,
        ms: 0
      });
      (0, Lt.useEffect)((() => {
        if (pt || null === tt) return;
        At.current.card !== tt && (At.current = {
          card: tt,
          ms: 0
        });
        const ht = At.current,
          Lt = performance.now(),
          bt = setTimeout((() => {
            Rt.current()
          }), Yt - ht.ms);
        return () => {
          clearTimeout(bt), ht.ms += performance.now() - Lt
        }
      }), [pt, tt])
    }
    const Mt = (0, Lt.memo)((function() {
      const {
        isTouchScreen: tt
      } = (0, rt.l)(["isTouchScreen"]), pt = (0, Kt.v)();
      (0, bt.c)();
      const ht = (0, Gt.j)("showBasicMovementControls"),
        [Rt, et] = (0, Lt.useState)("movement"),
        mt = "movement" === Rt,
        Ot = pt && !1 !== ht;
      (0, Lt.useEffect)((() => {
        "padActions" !== Rt || Ot || et("done")
      }), [Rt, Ot]);
      const ft = Bt();
      Dt("done" === Rt ? null : Rt, ft, (() => {
        et("movement" === Rt && (0, Kt.j)() ? "padActions" : "done")
      }));
      const it = Tt.g.getItem(Ut.Rb) > 2,
        qt = (!tt || pt) && mt && !1 !== ht,
        ot = "padActions" === Rt && Ot,
        Yt = (0, Lt.useRef)(null);
      (0, It.f)(!it && !ft && qt, Yt), (0, It.f)(!it && !ft && ot);
      const Mt = !it && qt;
      return (0, Lt.useEffect)((() => {
        Mt && !ft && kt.m.bm("controlsTutorialShown", "movement")
      }), [Mt, ft]), it ? (0, Qt.jsx)(Xt, {
        showingMovementControls: !1
      }) : (0, Qt.jsxs)(Qt.Fragment, {
        children: [qt ? (0, Qt.jsxs)("div", {
          ref: Yt,
          className: At()("ControlsTutorialDiv", {
            Covered: ft
          }),
          children: [(0, Qt.jsx)(Ct, {}), (0, Qt.jsx)(lt, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Qt.jsx)(lt, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, ot && (0, Qt.jsx)(jt, {
          covered: ft
        }), (0, Qt.jsx)(Xt, {
          showingMovementControls: "done" !== Rt
        })]
      })
    }));

    function Ct() {
      const tt = (0, Kt.v)();
      return (0, Qt.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Qt.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), tt && (0, Qt.jsx)(ft.e, {
          noaAction: "forward"
        }), !tt && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Qt.jsx)(ft.e, {
              noaAction: "forward"
            })
          }), (0, Qt.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Qt.jsx)(ft.e, {
              noaAction: "left"
            }), (0, Qt.jsx)(ft.e, {
              noaAction: "backward"
            }), (0, Qt.jsx)(ft.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function jt(tt) {
      let {
        covered: pt
      } = tt;
      const {
        t: ht
      } = (0, ot.A)(), Lt = (0, Gt.j)("useInventory");
      return (0, Qt.jsxs)("div", {
        className: At()("ControlsTutorialDiv", {
          Covered: pt
        }),
        children: [(0, Qt.jsx)(lt, {
          header: ht("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Qt.jsx)(lt, {
          header: ht("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Lt && (0, Qt.jsx)(lt, {
          header: ht("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Qt.jsx)(lt, {
          header: ht("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function lt(tt) {
      let {
        header: pt,
        noaAction: ht
      } = tt;
      return (0, Qt.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Qt.jsx)("div", {
          className: "KeyHeader",
          children: pt
        }), (0, Qt.jsx)(ft.e, {
          noaAction: ht
        })]
      })
    }

    function Xt(tt) {
      let {
        showingMovementControls: pt
      } = tt;
      const {
        isTouchScreen: ht
      } = (0, rt.l)(["isTouchScreen"]), Rt = (0, Kt.v)(), At = (0, qt.d)("OpenShop"), [bt, Ut] = (0, Lt.useState)(!1), et = `SeenShopControls|${(0,Ot.h)("connectedGame",(tt=>tt.gameNameWithVariation))}`, ft = () => (!(0, Kt.j)() || null !== (0, it.b)("OpenShop")) && !Tt.g.getItem(et) && mt.d.get("shopInfo") && !pt, ot = () => (Ut(!0), Tt.g.setItem(et, !0), (0, Kt.j)() || kt.m.bm("showShopTouchTutorial"), setTimeout((() => {
        Ut(!1)
      }), 7e3));
      (0, Lt.useEffect)((() => {
        let tt;
        const pt = kt.m.subscribe("showShopTutorial", (() => {
          ft() && (tt = ot())
        }));
        return () => {
          clearTimeout(tt), kt.m.unsubscribe(pt)
        }
      }), [pt]);
      const It = (0, Lt.useRef)();
      return (0, Gt.i)("currencyAmounts", (tt => {
        if (ft()) {
          let ht = !1;
          const Lt = mt.d.get("shopInfo");
          for (const Rt in Lt) {
            for (const At in Lt[Rt].items) {
              var pt;
              const bt = Lt[Rt].items[At];
              if (void 0 !== bt.currency && tt[bt.currency] && bt.cost <= tt[bt.currency].amount && (null === (pt = bt.hidden) || void 0 === pt || !pt)) {
                ht = !0;
                break
              }
            }
            if (ht) break
          }
          ht && (It.current = ot())
        }
      })), (0, Lt.useEffect)((() => () => {
        clearTimeout(It.current)
      }), [pt]), !bt || Rt && !At ? null : (0, Qt.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: ht && !Rt ? null : (0, Qt.jsx)(lt, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40765: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => ft,
      g: () => rt,
      k: () => ot,
      l: () => it,
      o: () => qt,
      r: () => Kt,
      v: () => Ot
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(40760),
      Ut = ht(26),
      Gt = ht(3918),
      et = ht(1788),
      kt = ht(5789),
      mt = ht(40768),
      Tt = ht(1504);

    function Ot(tt, pt) {
      const ht = (0, Lt.useRef)(null);
      return (0, Lt.useLayoutEffect)((() => (bt.h.set(tt, ht.current, pt), () => {
        bt.h.set(tt, null)
      })), [tt, pt]), ht
    }
    const rt = {
        Crouch: "C",
        Jump: "J",
        Use: "U",
        Primary: "P",
        Attack: "A",
        Game: "G",
        Context: "X",
        Zoom: "Z",
        Drop: "D"
      },
      ft = (0, Lt.forwardRef)((function(tt, pt) {
        let {
          slot: ht,
          canvasZone: Rt = !1,
          lit: bt = !1,
          label: Gt,
          className: et,
          children: mt,
          ...Ot
        } = tt;
        return (0, Lt.useEffect)((() => (Ut.m.bm(kt.c), () => {
          Ut.m.bm(kt.c)
        })), []), (0, Tt.jsx)("div", {
          ref: pt,
          className: At()("TouchKeyHit", `TouchSlot${ht}`, et, {
            CanvasZone: Rt
          }),
          ...Ot,
          children: (0, Tt.jsxs)("div", {
            className: At()("TouchKey", {
              Lit: bt,
              Labelled: void 0 !== Gt
            }),
            children: [mt, void 0 !== Gt && (0, Tt.jsx)("span", {
              className: "TouchKeyLabel",
              children: Gt
            })]
          })
        })
      }));

    function Kt(tt, pt) {
      (0, Lt.useEffect)((() => () => {
        pt.current && (pt.current = !1, (0, Gt.v)(tt, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function it(tt) {
      const pt = pt => ht => {
        (0, et.i)(ht.currentTarget, pt), tt(pt, ht.nativeEvent)
      };
      return {
        onPointerDown: pt(!0),
        onPointerUp: pt(!1),
        onPointerCancel: pt(!1)
      }
    }

    function qt(tt, pt) {
      const ht = (0, Lt.useRef)(!1);
      Kt(tt, ht);
      const Rt = (0, Lt.useRef)(null),
        At = (pt, Lt) => {
          pt && ht.current && (0, Gt.v)(tt, !1, Lt), ht.current = pt, (0, Gt.v)(tt, pt, Lt)
        },
        bt = () => {
          ht.current && (Rt.current && (0, et.i)(Rt.current, !1), At(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Lt.useEffect)((() => {
        pt || bt()
      }), [pt]);
      const Ut = (0, mt.e)(bt, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Rt,
        handlers: {
          ...Ut,
          ...it(At)
        }
      }
    }

    function ot(tt, pt) {
      return tt.filter((tt => null !== tt)).slice(0, pt.length).map(((tt, ht) => {
        const Rt = pt[ht];
        return (0, Tt.jsx)(Lt.Fragment, {
          children: tt.render(Rt)
        }, `${tt.id}:${Rt}`)
      }))
    }
  },
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  40559: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt,
      f: () => Ut,
      h: () => et
    });
    var Lt = ht(64);
    const Rt = new Set,
      At = new Set;

    function bt() {
      for (const tt of At) tt()
    }

    function Ut(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Lt.useEffect)((() => tt ? function() {
        const tt = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Rt.add(tt), bt(), () => {
          Rt.delete(tt) && bt()
        }
      }(pt) : void 0), [tt, pt]), (0, Lt.useEffect)((() => {
        tt && bt()
      }), [tt, ht])
    }

    function Gt() {
      const tt = [];
      for (const {
          element: ht
        }
        of Rt) {
        var pt;
        if (null === ht) return {
          anywhere: !0,
          boxes: []
        };
        const Lt = null === (pt = ht.current) || void 0 === pt ? void 0 : pt.getBoundingClientRect();
        Lt && Lt.width > 0 && tt.push(Lt)
      }
      return {
        anywhere: !1,
        boxes: tt
      }
    }

    function et(tt) {
      return At.add(tt), () => {
        At.delete(tt)
      }
    }
  },
  40768: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(64);
    const Rt = new Set;

    function At(tt) {
      const pt = new Set(Array.from(tt.touches, (tt => tt.identifier)));
      for (const ht of Rt) {
        for (const tt of ht.ids) pt.has(tt) || ht.ids.delete(tt);
        if (0 === ht.ids.size) {
          Rt.delete(ht);
          ht.pressesOnPointerDown && "touchstart" === tt.type && Array.from(tt.changedTouches).some((tt => tt.target instanceof Node && ht.element.contains(tt.target))) || ht.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Ut of ["touchstart", "touchmove"]) window.addEventListener(Ut, At, {
        capture: !0,
        passive: !0
      });

    function bt(tt) {
      let {
        pressesOnPointerDown: pt = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const ht = (0, Lt.useRef)(tt);
      ht.current = tt;
      const At = (0, Lt.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: pt,
        release: () => {
          ht.current()
        }
      });
      (0, Lt.useEffect)((() => {
        const tt = At.current;
        return () => {
          Rt.delete(tt), tt.ids.clear()
        }
      }), []);
      const bt = tt => {
        const pt = At.current;
        for (const ht of Array.from(tt.changedTouches)) pt.ids.delete(ht.identifier);
        0 === pt.ids.size && Rt.delete(pt)
      };
      return {
        onTouchStart: tt => {
          const pt = At.current;
          pt.element = tt.currentTarget;
          for (const ht of Array.from(tt.changedTouches)) ht.target instanceof Node && tt.currentTarget.contains(ht.target) && pt.ids.add(ht.identifier);
          pt.ids.size > 0 && Rt.add(pt)
        },
        onTouchEnd: bt,
        onTouchCancel: bt
      }
    }
  },
  37614: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => et,
      i: () => kt,
      k: () => mt,
      o: () => Tt,
      r: () => ot
    });
    var Lt = ht(64),
      Rt = ht(4547),
      At = ht(4079),
      bt = ht(26),
      Ut = ht(6046);
    const Gt = 8,
      et = "InGameHeaderContainer",
      kt = "TopRightElements",
      mt = "TopRightAlerts";

    function Tt(tt) {
      const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const pt = document.querySelector(`.${et}`),
          ht = document.querySelector(`.${kt}`),
          Lt = () => {
            const Lt = tt.getBoundingClientRect(),
              Rt = pt ? pt.getBoundingClientRect().right : 0,
              bt = ht ? ht.getBoundingClientRect().left : window.innerWidth,
              Ut = Lt.left < Rt + Gt,
              et = Lt.right > bt - Gt;
            At(Ut || et)
          };
        Lt();
        const Rt = new ResizeObserver(Lt);
        return Rt.observe(tt), pt && Rt.observe(pt), ht && Rt.observe(ht), () => {
          Rt.disconnect()
        }
      }), [tt, pt]), ht
    }
    const Ot = `.InGameUi .${et}`,
      rt = [Ot, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ft = `.InGameUi .${kt}`,
      Kt = `${ft} .${Ut.c}`,
      it = 1e3,
      qt = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ut, et] = (0, Lt.useState)(qt), kt = (0, Lt.useRef)(null);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const Lt = new ResizeObserver((() => {
          It()
        }));
        Lt.observe(tt), pt && pt !== tt && Lt.observe(pt);
        let Ut = [],
          Tt = null;

        function qt(tt, pt, ht) {
          et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
            top: tt,
            bottom: pt,
            belowToasts: ht
          }))
        }

        function ot(tt) {
          var ht, Lt;
          const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
          return Math.ceil(tt + Gt / 2) - Math.round(Rt)
        }

        function It() {
          var pt;
          const At = tt.getBoundingClientRect(),
            bt = Math.ceil(At.bottom),
            et = function() {
              var tt, pt;
              const ht = rt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              Tt = Rt ? document.querySelector(Kt) : null;
              const At = null === (tt = Tt) || void 0 === tt ? void 0 : tt.closest(ft),
                bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
                Gt = Tt && At && bt ? [...ht, Tt, At, bt] : ht;
              for (const Rt of Gt) Ut.includes(Rt) || Lt.observe(Rt);
              for (const Rt of Ut) Gt.includes(Rt) || Lt.unobserve(Rt);
              return Ut = Gt, ht
            }(),
            kt = function(tt) {
              if (!Tt) return null;
              const pt = Tt.getBoundingClientRect();
              return pt.height <= 0 ? null : Array.from(Tt.querySelectorAll(".NotificationToast")).some((pt => {
                const ht = pt.getBoundingClientRect();
                return ht.width > 0 && tt.left < ht.right + Gt && tt.right > ht.left - Gt
              })) ? ot(pt.bottom) : null
            }(At),
            it = et.filter((tt => {
              const pt = tt.getBoundingClientRect();
              return pt.width > 0 && pt.height > 0 && At.left < pt.right + Gt && At.right > pt.left - Gt
            }));
          if (0 === it.length && !ht) return void qt(null, bt, kt);
          const It = et.find((tt => tt.matches(Ot)));
          qt(ot(Math.max(null !== (pt = null === It || void 0 === It ? void 0 : It.getBoundingClientRect().bottom) && void 0 !== pt ? pt : 0, ...it.map((tt => tt.getBoundingClientRect().bottom)))), bt, kt)
        }
        kt.current = It;
        const Qt = setInterval(It, it);
        It(), window.addEventListener("resize", It);
        const Yt = (0, bt.o)(At.f, It);
        return () => {
          kt.current = null, Lt.disconnect(), clearInterval(Qt), window.removeEventListener("resize", It), Yt()
        }
      }), [tt, pt, ht, Rt]), (0, Lt.useLayoutEffect)((() => {
        var tt;
        null === (tt = kt.current) || void 0 === tt || tt.call(kt)
      }), [Ut.top, Ut.belowToasts]), Ut
    }
  },
  40803: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      i: () => Rt,
      l: () => At
    });
    var Lt = ht(64);

    function Rt(tt) {
      return Ut(tt, Gt)
    }

    function At(tt) {
      return Ut(tt, et)
    }

    function bt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Ut(tt, pt) {
      const [, ht] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        if (0 === tt) return;
        const Lt = window.setInterval((() => {
          const Lt = pt(tt);
          ht((pt => (null === pt || void 0 === pt ? void 0 : pt.endsAt) === tt && pt.value === Lt ? pt : {
            endsAt: tt,
            value: Lt
          }))
        }), 250);
        return () => {
          window.clearInterval(Lt)
        }
      }), [tt, pt]), pt(tt)
    }

    function Gt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function et(tt) {
      return Math.max(0, Math.ceil(Gt(tt)))
    }
  },
  11457: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      e: () => et,
      g: () => mt,
      h: () => kt,
      i: () => Gt,
      l: () => Ot
    });
    var Lt = ht(26),
      Rt = ht(2385),
      At = ht(1716),
      bt = ht(1702);
    const Ut = tt => {
        var pt, ht;
        return (0, bt.j)() && null !== (pt = null === (ht = (0, At.g)()) || void 0 === ht ? void 0 : ht.getGlyphForNoaAction(tt)) && void 0 !== pt ? pt : null
      },
      Gt = "controllerGlyph:",
      et = tt => {
        var pt, ht;
        return null !== (pt = null === (ht = (0, At.g)()) || void 0 === ht ? void 0 : ht.getPadGlyphIconName(tt)) && void 0 !== pt ? pt : `${Gt}xbox/${tt}`
      },
      kt = tt => tt.startsWith(Gt),
      mt = tt => {
        var pt, ht;
        return kt(tt) && null !== (pt = null === (ht = (0, At.g)()) || void 0 === ht ? void 0 : ht.getPadGlyphIconUrl(tt)) && void 0 !== pt ? pt : null
      },
      Tt = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", bt.b, Rt.g, Rt.d],
      Ot = tt => {
        const pt = Tt.map((pt => Lt.m.subscribe(pt, tt)));
        return () => {
          for (const tt of pt) Lt.m.unsubscribe(tt)
        }
      }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
      }
  },
  42756: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      g: () => Rt
    });
    var Lt = ht(432);
    const Rt = (0, Lt.Mb)([0, 0, -1]),
      At = [{
        name: "S",
        bearing: (0, Lt.Mb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Lt.Mb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Rt
      }, {
        name: "W",
        bearing: (0, Lt.Mb)([1, 0, 0])
      }]
  },
  42748: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      d: () => At
    });
    var Lt = ht(42756);

    function Rt(tt, pt, ht) {
      return [100 * (ht.mapMaxX - tt) / (ht.mapMaxX - ht.mapMinX), 100 * (pt - ht.mapMinZ) / (ht.mapMaxZ - ht.mapMinZ)]
    }

    function At(tt, pt, ht, At) {
      const [bt, Ut] = Rt(tt, pt, At), Gt = Lt.g - ht;
      return {
        rotation: Gt,
        transform: `rotate(${Gt}rad) translate(-${bt}%, -${Ut}%)`
      }
    }
  },
  42776: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      f: () => At
    });
    const Lt = 1 / .6,
      Rt = {
        kind: "smokePuff"
      };
    class At {
      constructor(tt, pt, ht) {
        this.style = tt, this.capacity = pt, this.half = ht, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(tt, pt, ht) {
        var Lt;
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (ht === this.lastFrame) return !1;
        if (this.lastFrame = ht, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const At = null !== (Lt = this.particles) && void 0 !== Lt ? Lt : this.make(tt, pt, ht);
        return At && (At.moveTo(pt, this.half), At.emit(Rt)), !0
      }
      make(tt, pt, ht) {
        if (ht - this.failedFrame < this.retryFrames && ht >= this.failedFrame) return null;
        const At = tt.createParticles(function(tt, pt) {
          var ht;
          const [
            [At, bt, Ut],
            [Gt, et, kt]
          ] = tt.colours, [mt, Tt] = "number" === typeof tt.alpha ? [tt.alpha, tt.alpha] : tt.alpha;
          return {
            texture: null !== (ht = tt.texture) && void 0 !== ht ? ht : tt.soft ? Rt : "square_particle",
            capacity: pt,
            minLifeTime: tt.life[0] / Lt,
            maxLifeTime: tt.life[1] / Lt,
            minEmitPower: tt.power[0] * Lt,
            maxEmitPower: tt.power[1] * Lt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * Lt * Lt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [At, bt, Ut, mt],
              maxColor: [Gt, et, kt, Tt]
            }, {
              timeFraction: 1,
              minColor: [At, bt, Ut, 0],
              maxColor: [Gt, et, kt, 0]
            }],
            blendMode: tt.blendMode
          }
        }(this.style, this.capacity), {
          pos: pt,
          half: this.half
        });
        return At.isLive() ? (this.retryFrames = 0, this.particles = At, At) : (At.dispose(), this.failedFrame = ht, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43968: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(97);
    class Rt {
      constructor(tt, pt) {
        this.api = tt, this.style = pt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Lt.isMobile)() ? pt.touch : pt.desktop;
        const {
          half: ht,
          low: Rt,
          high: At
        } = pt.box;
        this.boxHalfExtents = [ht, (At - Rt) / 2, ht]
      }
      onAfterRender(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ht = performance.now(),
          Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
        this.lastMs = ht;
        const {
          half: Rt,
          low: At,
          high: bt
        } = this.style.box, Ut = Math.hypot(tt[0] - this.last[0], tt[1] - this.last[1], tt[2] - this.last[2]) > Rt;
        if (this.last[0] = tt[0], this.last[1] = tt[1], this.last[2] = tt[2], Ut && this.dispose(), (Ut || ht >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = ht + 250, this.roofed = this.hasRoof(tt)), !this.api.particlesEnabled()) return void this.dispose();
        const Gt = this.tier.perS * pt;
        if (this.roofed || Gt <= 0) return void(this.budget = 0);
        const et = this.at;
        let kt;
        et[0] = tt[0], et[1] = tt[1] + (At + bt) / 2, et[2] = tt[2], this.system ? (this.budget = Math.min(this.budget + Gt * Lt, Gt / 4), kt = Math.floor(this.budget), this.budget -= kt) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: et,
          half: this.boxHalfExtents
        }), kt = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), kt > 0 && (this.system.moveTo(et, this.boxHalfExtents), this.system.emit(kt))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var tt;
        null === (tt = this.system) || void 0 === tt || tt.dispose(), this.system = null
      }
      hasRoof(tt) {
        let [pt, ht, Lt] = tt;
        const Rt = Math.floor(pt),
          At = Math.floor(Lt);
        let bt = 0;
        for (let Ut = Math.floor(ht) + 1; Ut <= Math.floor(ht) + this.style.box.high; Ut++)
          if (bt = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Rt, Ut, At)) ? bt + 1 : 0, bt >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43974: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => mt,
      h: () => Gt
    });
    var Lt = ht(3658),
      Rt = ht(42776);

    function At(tt, pt, ht, Lt) {
      let [Rt, At, bt] = tt;
      return [{
        timeFraction: 0,
        minColor: [Rt, At, bt, 0]
      }, {
        timeFraction: ht,
        minColor: [Rt, At, bt, pt]
      }, {
        timeFraction: Lt,
        minColor: [Rt, At, bt, pt]
      }, {
        timeFraction: 1,
        minColor: [Rt, At, bt, 0]
      }]
    }
    const bt = [8, 12],
      Ut = .3,
      Gt = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: bt[0] / Rt.c,
          maxLifeTime: bt[1] / Rt.c,
          minEmitPower: 1.1 * Rt.c * .8,
          maxEmitPower: 1.1 * Rt.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Ut, -1, Ut],
          colorGradients: At([245, 250, 255], .9, .12, .85),
          blendMode: Lt.h.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      et = [.9, 1.2],
      kt = [.04, .1],
      mt = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: et[0] / Rt.c,
          maxLifeTime: et[1] / Rt.c,
          minEmitPower: 14 * Rt.c * .9,
          maxEmitPower: 14 * Rt.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [kt[0], -1, kt[0]],
          dir2: [kt[1], -1, kt[1]],
          colorGradients: At([190, 210, 235], .6, .08, .9),
          blendMode: Lt.h.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  },
  40760: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      d: () => Tt,
      h: () => it,
      l: () => et
    });
    var Lt = ht(22),
      Rt = ht(3914),
      At = ht(3918),
      bt = ht(3921),
      Ut = ht(4079),
      Gt = ht(26);

    function et(tt, pt) {
      return (!(0, bt.b)() || 0 === tt && 0 === pt) && (0, At.r)(Rt.f.Joystick, 0, tt, pt, 0)
    }
    const kt = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function mt(tt) {
      return tt.classList.contains("TouchKeyHit") && Ot() ? null : tt.firstElementChild
    }

    function Tt(tt) {
      return tt.classList.contains("TouchKeyHit") && !tt.classList.contains("CanvasZone") ? {
        whole: !Ot(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: rt(mt(tt))
      }
    }

    function Ot() {
      return document.documentElement.classList.contains(Ut.n)
    }

    function rt(tt) {
      return !(tt instanceof HTMLElement) || tt.offsetWidth <= 0 || tt.offsetHeight <= 0 ? null : {
        width: tt.offsetWidth,
        height: tt.offsetHeight
      }
    }

    function ft(tt, pt) {
      const ht = tt => Math.min(65535, Math.round(4 * tt));
      return (ht(tt) | ht(pt) << 16) >>> 0
    }

    function Kt(tt) {
      return {
        x: tt.left + tt.width / 2,
        y: tt.top + tt.height / 2,
        radius: Math.min(tt.width, tt.height) / 2
      }
    }
    const it = new class {
      constructor(tt) {
        this.write = tt, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        pt ? this.elements.set(tt, {
          element: pt,
          hidden: ht
        }) : this.elements.delete(tt), this.measureOne(tt)
      }
      measure() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = tt.left, this.canvasTop = tt.top;
        for (const pt of this.elements.keys()) this.measureOne(pt)
      }
      hitZone(tt, pt) {
        let ht = null,
          Lt = 1;
        for (const Rt of this.elements.keys()) {
          const At = this.shown(Rt);
          if (!At) continue;
          const {
            rect: bt,
            element: Ut
          } = At, Gt = Kt(bt), et = Math.max(0, bt.width / 2 - Gt.radius), kt = Math.max(0, bt.height / 2 - Gt.radius), Tt = Math.max(0, Math.abs(tt - Gt.x) - et), Ot = Math.max(0, Math.abs(pt - Gt.y) - kt), ft = Ut.firstElementChild;
          let it = Math.hypot(Tt, Ot) / Gt.radius;
          const qt = rt(mt(Ut));
          qt && (it = Math.min(it, Math.max(2 * Math.abs(tt - Gt.x) / qt.width, 2 * Math.abs(pt - Gt.y) / qt.height))), it < Lt && (ht = {
            code: Rt,
            element: Ut,
            key: ft,
            ...Gt
          }, Lt = it)
        }
        return ht
      }
      measureOne(tt) {
        const pt = this.shown(tt);
        if (!pt) return void this.write(Rt.f.TouchZone, tt, 0, 0, 0);
        const {
          rect: ht,
          element: Lt
        } = pt, At = Kt(ht);
        this.write(Rt.f.TouchZone, tt, At.x - this.canvasLeft, At.y - this.canvasTop, ft(ht.width, ht.height));
        const bt = rt(mt(Lt));
        this.write(Rt.f.TouchZone, 256 | tt, 0, 0, bt ? ft(bt.width, bt.height) : 0)
      }
      shown(tt) {
        const pt = this.elements.get(tt),
          ht = Lt.b.get("worldPanelHud");
        if (!pt || pt.hidden || "none" === ht) return null;
        const Rt = pt.element.getBoundingClientRect();
        return Rt.width <= 0 || Rt.height <= 0 ? null : {
          rect: Rt,
          element: pt.element
        }
      }
    }(At.r);
    (0, Gt.o)(Ut.f, (() => {
      it.measure()
    }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);