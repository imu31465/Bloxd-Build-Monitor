export const id = 30;
export const ids = [30];
export const modules = {
  40172: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => ab,
      g: () => Xb,
      k: () => Nb,
      n: () => wb,
      r: () => lb,
      u: () => ib
    });
    var Yb = Qb(36801),
      Vb = Qb(3852),
      Hb = Qb(3861),
      Sb = Qb(10909),
      rb = Qb(1804),
      fb = Qb(39712),
      mb = Qb(73),
      Ab = Qb(90),
      Fb = Qb(1569);

    function wb() {
      var bb;
      return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
        children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        show: Qb
      } = bb;
      (0, rb.h)(Vb.h, (0, Vb.x)());
      const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
      return (0, mb.useEffect)((() => {
        var bb;
        Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
      }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
        showing: Qb,
        globallyUniqueKey: "clientGameMenu",
        children: null === fb || void 0 === fb ? void 0 : fb.content
      })
    }
    const Gb = new Map;

    function Tb(bb) {
      let Lb = Gb.get(bb);
      return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
    }

    function kb(bb) {
      let {
        placement: Lb = "bottom"
      } = bb;
      const Qb = (0, mb.useRef)(null);
      return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
        ref: Qb,
        id: `clientGameHud-${Lb}`,
        style: {
          display: "contents"
        }
      })
    }

    function ib(bb) {
      return (0, fb.f)(Tb(bb))
    }

    function ab(bb) {
      let {
        children: Lb,
        placement: Qb = "bottom"
      } = bb;
      const Yb = ib(Qb);
      return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
    }
    const lb = new fb.d;

    function Nb() {
      const bb = (0, fb.f)(lb);
      return (0, Fb.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === bb ? void 0 : {
          "--top-hud-floor": `${bb}px`
        },
        children: (0, Fb.jsx)(kb, {
          placement: "topCentre"
        })
      })
    }
  },
  39963: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Kb,
      f: () => gb,
      j: () => Jb,
      n: () => zb,
      o: () => Pb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(4409),
      rb = Qb(430),
      fb = Qb(3813),
      mb = Qb(5521),
      Ab = Qb(30),
      Fb = Qb(2454),
      wb = Qb(40),
      Xb = Qb(2476),
      Gb = Qb(23),
      Tb = Qb(2370),
      kb = Qb(1744),
      ib = Qb(11011),
      ab = Qb(2407),
      lb = Qb(1477),
      Nb = Qb(39968),
      sb = Qb(1569);
    const xb = 7e3;

    function zb() {
      const {
        loadingOverlayVisible: bb,
        openInGameMenuName: Lb,
        openEverythingMenuName: Qb
      } = (0, Gb.m)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), Yb = (0, mb.e)();
      return bb || null !== Lb || null !== Qb || Yb
    }

    function Pb(bb, Lb, Qb) {
      const Vb = (0, Yb.useRef)(Qb);
      Vb.current = Qb;
      const Hb = (0, Yb.useRef)({
        card: bb,
        ms: 0
      });
      (0, Yb.useEffect)((() => {
        if (Lb || null === bb) return;
        Hb.current.card !== bb && (Hb.current = {
          card: bb,
          ms: 0
        });
        const Qb = Hb.current,
          Yb = performance.now(),
          Sb = setTimeout((() => {
            Vb.current()
          }), xb - Qb.ms);
        return () => {
          clearTimeout(Sb), Qb.ms += performance.now() - Yb
        }
      }), [Lb, bb])
    }
    const gb = (0, Yb.memo)((function() {
      const {
        isTouchScreen: bb
      } = (0, Gb.m)(["isTouchScreen"]), Lb = (0, kb.v)();
      (0, Sb.e)();
      const Qb = (0, fb.j)("showBasicMovementControls"),
        [Vb, mb] = (0, Yb.useState)("movement"),
        Fb = "movement" === Vb,
        Xb = Lb && !1 !== Qb;
      (0, Yb.useEffect)((() => {
        "padActions" !== Vb || Xb || mb("done")
      }), [Vb, Xb]);
      const Tb = zb();
      Pb("done" === Vb ? null : Vb, Tb, (() => {
        mb("movement" === Vb && (0, kb.m)() ? "padActions" : "done")
      }));
      const ib = wb.j.getItem(rb.Ob) > 2,
        ab = (!bb || Lb) && Fb && !1 !== Qb,
        lb = "padActions" === Vb && Xb,
        xb = (0, Yb.useRef)(null);
      (0, Nb.g)(!ib && !Tb && ab, xb), (0, Nb.g)(!ib && !Tb && lb);
      const gb = !ib && ab;
      return (0, Yb.useEffect)((() => {
        gb && !Tb && Ab.i.YF("controlsTutorialShown", "movement")
      }), [gb, Tb]), ib ? (0, sb.jsx)(pb, {
        showingMovementControls: !1
      }) : (0, sb.jsxs)(sb.Fragment, {
        children: [ab ? (0, sb.jsxs)("div", {
          ref: xb,
          className: Hb()("ControlsTutorialDiv", {
            Covered: Tb
          }),
          children: [(0, sb.jsx)(Jb, {}), (0, sb.jsx)(Kb, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, sb.jsx)(Kb, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, lb && (0, sb.jsx)(eb, {
          covered: Tb
        }), (0, sb.jsx)(pb, {
          showingMovementControls: "done" !== Vb
        })]
      })
    }));

    function Jb() {
      const bb = (0, kb.v)();
      return (0, sb.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, sb.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), bb && (0, sb.jsx)(Tb.b, {
          noaAction: "forward"
        }), !bb && (0, sb.jsxs)(sb.Fragment, {
          children: [(0, sb.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, sb.jsx)(Tb.b, {
              noaAction: "forward"
            })
          }), (0, sb.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, sb.jsx)(Tb.b, {
              noaAction: "left"
            }), (0, sb.jsx)(Tb.b, {
              noaAction: "backward"
            }), (0, sb.jsx)(Tb.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function eb(bb) {
      let {
        covered: Lb
      } = bb;
      const {
        t: Qb
      } = (0, lb.F)(), Yb = (0, fb.j)("useInventory");
      return (0, sb.jsxs)("div", {
        className: Hb()("ControlsTutorialDiv", {
          Covered: Lb
        }),
        children: [(0, sb.jsx)(Kb, {
          header: Qb("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, sb.jsx)(Kb, {
          header: Qb("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Yb && (0, sb.jsx)(Kb, {
          header: Qb("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, sb.jsx)(Kb, {
          header: Qb("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Kb(bb) {
      let {
        header: Lb,
        noaAction: Qb
      } = bb;
      return (0, sb.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, sb.jsx)("div", {
          className: "KeyHeader",
          children: Lb
        }), (0, sb.jsx)(Tb.b, {
          noaAction: Qb
        })]
      })
    }

    function pb(bb) {
      let {
        showingMovementControls: Lb
      } = bb;
      const {
        isTouchScreen: Qb
      } = (0, Gb.m)(["isTouchScreen"]), Vb = (0, kb.v)(), Hb = (0, ab.c)("OpenShop"), [Sb, rb] = (0, Yb.useState)(!1), mb = `SeenShopControls|${(0,Xb.f)("connectedGame",(bb=>bb.gameNameWithVariation))}`, Tb = () => (!(0, kb.m)() || null !== (0, ib.e)("OpenShop")) && !wb.j.getItem(mb) && Fb.b.get("shopInfo") && !Lb, lb = () => (rb(!0), wb.j.setItem(mb, !0), (0, kb.m)() || Ab.i.YF("showShopTouchTutorial"), setTimeout((() => {
        rb(!1)
      }), 7e3));
      (0, Yb.useEffect)((() => {
        let bb;
        const Lb = Ab.i.subscribe("showShopTutorial", (() => {
          Tb() && (bb = lb())
        }));
        return () => {
          clearTimeout(bb), Ab.i.unsubscribe(Lb)
        }
      }), [Lb]);
      const Nb = (0, Yb.useRef)();
      return (0, fb.i)("currencyAmounts", (bb => {
        if (Tb()) {
          let Qb = !1;
          const Yb = Fb.b.get("shopInfo");
          for (const Vb in Yb) {
            for (const Hb in Yb[Vb].items) {
              var Lb;
              const Sb = Yb[Vb].items[Hb];
              if (void 0 !== Sb.currency && bb[Sb.currency] && Sb.cost <= bb[Sb.currency].amount && (null === (Lb = Sb.hidden) || void 0 === Lb || !Lb)) {
                Qb = !0;
                break
              }
            }
            if (Qb) break
          }
          Qb && (Nb.current = lb())
        }
      })), (0, Yb.useEffect)((() => () => {
        clearTimeout(Nb.current)
      }), [Lb]), !Sb || Vb && !Hb ? null : (0, sb.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Qb && !Vb ? null : (0, sb.jsx)(Kb, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40160: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Tb,
      f: () => Gb,
      h: () => lb,
      i: () => ib,
      m: () => ab,
      n: () => kb,
      q: () => Xb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(40156),
      rb = Qb(30),
      fb = Qb(3796),
      mb = Qb(1840),
      Ab = Qb(5472),
      Fb = Qb(40169),
      wb = Qb(1569);

    function Xb(bb, Lb) {
      const Qb = (0, Yb.useRef)(null);
      return (0, Yb.useLayoutEffect)((() => (Sb.g.set(bb, Qb.current, Lb), () => {
        Sb.g.set(bb, null)
      })), [bb, Lb]), Qb
    }
    const Gb = {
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
      Tb = (0, Yb.forwardRef)((function(bb, Lb) {
        let {
          slot: Qb,
          canvasZone: Vb = !1,
          lit: Sb = !1,
          label: fb,
          className: mb,
          children: Fb,
          ...Xb
        } = bb;
        return (0, Yb.useEffect)((() => (rb.i.YF(Ab.e), () => {
          rb.i.YF(Ab.e)
        })), []), (0, wb.jsx)("div", {
          ref: Lb,
          className: Hb()("TouchKeyHit", `TouchSlot${Qb}`, mb, {
            CanvasZone: Vb
          }),
          ...Xb,
          children: (0, wb.jsxs)("div", {
            className: Hb()("TouchKey", {
              Lit: Sb,
              Labelled: void 0 !== fb
            }),
            children: [Fb, void 0 !== fb && (0, wb.jsx)("span", {
              className: "TouchKeyLabel",
              children: fb
            })]
          })
        })
      }));

    function kb(bb, Lb) {
      (0, Yb.useEffect)((() => () => {
        Lb.current && (Lb.current = !1, (0, fb.t)(bb, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function ib(bb) {
      const Lb = Lb => Qb => {
        (0, mb.i)(Qb.currentTarget, Lb), bb(Lb, Qb.nativeEvent)
      };
      return {
        onPointerDown: Lb(!0),
        onPointerUp: Lb(!1),
        onPointerCancel: Lb(!1)
      }
    }

    function ab(bb, Lb) {
      const Qb = (0, Yb.useRef)(!1);
      kb(bb, Qb);
      const Vb = (0, Yb.useRef)(null),
        Hb = (Lb, Yb) => {
          Lb && Qb.current && (0, fb.t)(bb, !1, Yb), Qb.current = Lb, (0, fb.t)(bb, Lb, Yb)
        },
        Sb = () => {
          Qb.current && (Vb.current && (0, mb.i)(Vb.current, !1), Hb(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Yb.useEffect)((() => {
        Lb || Sb()
      }), [Lb]);
      const rb = (0, Fb.c)(Sb, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Vb,
        handlers: {
          ...rb,
          ...ib(Hb)
        }
      }
    }

    function lb(bb, Lb) {
      return bb.filter((bb => null !== bb)).slice(0, Lb.length).map(((bb, Qb) => {
        const Vb = Lb[Qb];
        return (0, wb.jsx)(Yb.Fragment, {
          children: bb.render(Vb)
        }, `${bb.id}:${Vb}`)
      }))
    }
  },
  36801: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(6108),
      Vb = Qb(6116);

    function Hb(bb) {
      let {
        children: Lb,
        showing: Qb,
        globallyUniqueKey: Hb,
        alwaysMountChildren: Sb = !1,
        doGameplayStartStopOnShow: rb = !0,
        keepsMovement: fb = !1
      } = bb;
      return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
    }
  },
  39968: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      g: () => rb,
      k: () => mb
    });
    var Yb = Qb(73);
    const Vb = new Set,
      Hb = new Set;

    function Sb() {
      for (const bb of Hb) bb()
    }

    function rb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Yb.useEffect)((() => bb ? function() {
        const bb = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Vb.add(bb), Sb(), () => {
          Vb.delete(bb) && Sb()
        }
      }(Lb) : void 0), [bb, Lb]), (0, Yb.useEffect)((() => {
        bb && Sb()
      }), [bb, Qb])
    }

    function fb() {
      const bb = [];
      for (const {
          element: Qb
        }
        of Vb) {
        var Lb;
        if (null === Qb) return {
          anywhere: !0,
          boxes: []
        };
        const Yb = null === (Lb = Qb.current) || void 0 === Lb ? void 0 : Lb.getBoundingClientRect();
        Yb && Yb.width > 0 && bb.push(Yb)
      }
      return {
        anywhere: !1,
        boxes: bb
      }
    }

    function mb(bb) {
      return Hb.add(bb), () => {
        Hb.delete(bb)
      }
    }
  },
  40169: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(73);
    const Vb = new Set;

    function Hb(bb) {
      const Lb = new Set(Array.from(bb.touches, (bb => bb.identifier)));
      for (const Qb of Vb) {
        for (const bb of Qb.ids) Lb.has(bb) || Qb.ids.delete(bb);
        if (0 === Qb.ids.size) {
          Vb.delete(Qb);
          Qb.pressesOnPointerDown && "touchstart" === bb.type && Array.from(bb.changedTouches).some((bb => bb.target instanceof Node && Qb.element.contains(bb.target))) || Qb.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const rb of ["touchstart", "touchmove"]) window.addEventListener(rb, Hb, {
        capture: !0,
        passive: !0
      });

    function Sb(bb) {
      let {
        pressesOnPointerDown: Lb = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qb = (0, Yb.useRef)(bb);
      Qb.current = bb;
      const Hb = (0, Yb.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Lb,
        release: () => {
          Qb.current()
        }
      });
      (0, Yb.useEffect)((() => {
        const bb = Hb.current;
        return () => {
          Vb.delete(bb), bb.ids.clear()
        }
      }), []);
      const Sb = bb => {
        const Lb = Hb.current;
        for (const Qb of Array.from(bb.changedTouches)) Lb.ids.delete(Qb.identifier);
        0 === Lb.ids.size && Vb.delete(Lb)
      };
      return {
        onTouchStart: bb => {
          const Lb = Hb.current;
          Lb.element = bb.currentTarget;
          for (const Qb of Array.from(bb.changedTouches)) Qb.target instanceof Node && bb.currentTarget.contains(Qb.target) && Lb.ids.add(Qb.identifier);
          Lb.ids.size > 0 && Vb.add(Lb)
        },
        onTouchEnd: Sb,
        onTouchCancel: Sb
      }
    }
  },
  37009: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      h: () => mb,
      i: () => Ab,
      k: () => Fb,
      l: () => wb,
      m: () => lb
    });
    var Yb = Qb(73),
      Vb = Qb(4409),
      Hb = Qb(3961),
      Sb = Qb(30),
      rb = Qb(5724);
    const fb = 8,
      mb = "InGameHeaderContainer",
      Ab = "TopRightElements",
      Fb = "TopRightAlerts";

    function wb(bb) {
      const [Lb] = (0, Vb.e)(), [Qb, Hb] = (0, Yb.useState)(!1);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Lb = document.querySelector(`.${mb}`),
          Qb = document.querySelector(`.${Ab}`),
          Yb = () => {
            const Yb = bb.getBoundingClientRect(),
              Vb = Lb ? Lb.getBoundingClientRect().right : 0,
              Sb = Qb ? Qb.getBoundingClientRect().left : window.innerWidth,
              rb = Yb.left < Vb + fb,
              mb = Yb.right > Sb - fb;
            Hb(rb || mb)
          };
        Yb();
        const Vb = new ResizeObserver(Yb);
        return Vb.observe(bb), Lb && Vb.observe(Lb), Qb && Vb.observe(Qb), () => {
          Vb.disconnect()
        }
      }), [bb, Lb]), Qb
    }
    const Xb = `.InGameUi .${mb}`,
      Gb = [Xb, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Tb = `.InGameUi .${Ab}`,
      kb = `${Tb} .${rb.e}`,
      ib = 1e3,
      ab = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function lb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb,
        Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [rb, mb] = (0, Yb.useState)(ab), Ab = (0, Yb.useRef)(null);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Yb = new ResizeObserver((() => {
          Nb()
        }));
        Yb.observe(bb), Lb && Lb !== bb && Yb.observe(Lb);
        let rb = [],
          wb = null;

        function ab(bb, Lb, Qb) {
          mb((Yb => Yb.top === bb && Yb.bottom === Lb && Yb.belowToasts === Qb ? Yb : {
            top: bb,
            bottom: Lb,
            belowToasts: Qb
          }))
        }

        function lb(bb) {
          var Qb, Yb;
          const Vb = null !== (Qb = null === Lb || void 0 === Lb || null === (Yb = Lb.offsetParent) || void 0 === Yb ? void 0 : Yb.getBoundingClientRect().top) && void 0 !== Qb ? Qb : 0;
          return Math.ceil(bb + fb / 2) - Math.round(Vb)
        }

        function Nb() {
          var Lb;
          const Hb = bb.getBoundingClientRect(),
            Sb = Math.ceil(Hb.bottom),
            mb = function() {
              var bb, Lb;
              const Qb = Gb.map((bb => document.querySelector(bb))).filter((bb => null !== bb));
              wb = Vb ? document.querySelector(kb) : null;
              const Hb = null === (bb = wb) || void 0 === bb ? void 0 : bb.closest(Tb),
                Sb = null === (Lb = wb) || void 0 === Lb ? void 0 : Lb.closest(`.${Fb}`),
                fb = wb && Hb && Sb ? [...Qb, wb, Hb, Sb] : Qb;
              for (const Vb of fb) rb.includes(Vb) || Yb.observe(Vb);
              for (const Vb of rb) fb.includes(Vb) || Yb.unobserve(Vb);
              return rb = fb, Qb
            }(),
            Ab = function(bb) {
              if (!wb) return null;
              const Lb = wb.getBoundingClientRect();
              return Lb.height <= 0 ? null : Array.from(wb.querySelectorAll(".NotificationToast")).some((Lb => {
                const Qb = Lb.getBoundingClientRect();
                return Qb.width > 0 && bb.left < Qb.right + fb && bb.right > Qb.left - fb
              })) ? lb(Lb.bottom) : null
            }(Hb),
            ib = mb.filter((bb => {
              const Lb = bb.getBoundingClientRect();
              return Lb.width > 0 && Lb.height > 0 && Hb.left < Lb.right + fb && Hb.right > Lb.left - fb
            }));
          if (0 === ib.length && !Qb) return void ab(null, Sb, Ab);
          const Nb = mb.find((bb => bb.matches(Xb)));
          ab(lb(Math.max(null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.getBoundingClientRect().bottom) && void 0 !== Lb ? Lb : 0, ...ib.map((bb => bb.getBoundingClientRect().bottom)))), Sb, Ab)
        }
        Ab.current = Nb;
        const sb = setInterval(Nb, ib);
        Nb(), window.addEventListener("resize", Nb);
        const xb = (0, Sb.j)(Hb.f, Nb);
        return () => {
          Ab.current = null, Yb.disconnect(), clearInterval(sb), window.removeEventListener("resize", Nb), xb()
        }
      }), [bb, Lb, Qb, Vb]), (0, Yb.useLayoutEffect)((() => {
        var bb;
        null === (bb = Ab.current) || void 0 === bb || bb.call(Ab)
      }), [rb.top, rb.belowToasts]), rb
    }
  },
  40198: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      g: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(73);

    function Vb(bb) {
      return rb(bb, fb)
    }

    function Hb(bb) {
      return rb(bb, mb)
    }

    function Sb(bb) {
      return `${Math.floor(bb/60)}:${String(bb%60).padStart(2,"0")}`
    }

    function rb(bb, Lb) {
      const [, Qb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        if (0 === bb) return;
        const Yb = window.setInterval((() => {
          const Yb = Lb(bb);
          Qb((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.endsAt) === bb && Lb.value === Yb ? Lb : {
            endsAt: bb,
            value: Yb
          }))
        }), 250);
        return () => {
          window.clearInterval(Yb)
        }
      }), [bb, Lb]), Lb(bb)
    }

    function fb(bb) {
      return (bb - performance.now()) / 1e3
    }

    function mb(bb) {
      return Math.max(0, Math.ceil(fb(bb)))
    }
  },
  11011: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      f: () => mb,
      h: () => Fb,
      k: () => Ab,
      l: () => fb,
      n: () => Xb
    });
    var Yb = Qb(30),
      Vb = Qb(2412),
      Hb = Qb(1763),
      Sb = Qb(1744);
    const rb = bb => {
        var Lb, Qb;
        return (0, Sb.m)() && null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getGlyphForNoaAction(bb)) && void 0 !== Lb ? Lb : null
      },
      fb = "controllerGlyph:",
      mb = bb => {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getPadGlyphIconName(bb)) && void 0 !== Lb ? Lb : `${fb}xbox/${bb}`
      },
      Ab = bb => bb.startsWith(fb),
      Fb = bb => {
        var Lb, Qb;
        return Ab(bb) && null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getPadGlyphIconUrl(bb)) && void 0 !== Lb ? Lb : null
      },
      wb = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Sb.d, Vb.f, Vb.c],
      Xb = bb => {
        const Lb = wb.map((Lb => Yb.i.subscribe(Lb, bb)));
        return () => {
          for (const bb of Lb) Yb.i.unsubscribe(bb)
        }
      }
  },
  10909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    let Yb = null;
    const Vb = function(bb) {
        const Lb = {
          cycle: bb,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Yb = Lb, () => {
          Yb === Lb && (Yb = null)
        }
      },
      Hb = () => {
        var bb;
        return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
      }
  },
  42160: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      f: () => Vb
    });
    var Yb = Qb(445);
    const Vb = (0, Yb.Nb)([0, 0, -1]),
      Hb = [{
        name: "S",
        bearing: (0, Yb.Nb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Yb.Nb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Vb
      }, {
        name: "W",
        bearing: (0, Yb.Nb)([1, 0, 0])
      }]
  },
  42156: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      g: () => Hb
    });
    var Yb = Qb(42160);

    function Vb(bb, Lb, Qb) {
      return [100 * (Qb.mapMaxX - bb) / (Qb.mapMaxX - Qb.mapMinX), 100 * (Lb - Qb.mapMinZ) / (Qb.mapMaxZ - Qb.mapMinZ)]
    }

    function Hb(bb, Lb, Qb, Hb) {
      const [Sb, rb] = Vb(bb, Lb, Hb), fb = Yb.f - Qb;
      return {
        rotation: fb,
        transform: `rotate(${fb}rad) translate(-${Sb}%, -${rb}%)`
      }
    }
  },
  42176: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      e: () => Hb
    });
    const Yb = 1 / .6,
      Vb = {
        kind: "smokePuff"
      };
    class Hb {
      constructor(bb, Lb, Qb) {
        this.style = bb, this.capacity = Lb, this.half = Qb, this.particles = null, this.lastFrame = -1, this.hidden = !1
      }
      emit(bb, Lb, Qb) {
        let Hb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return Qb !== this.lastFrame && (this.lastFrame = Qb, this.hidden || (this.particles || (this.particles = bb.createParticles(function(bb, Lb) {
          var Qb;
          const [
            [Hb, Sb, rb],
            [fb, mb, Ab]
          ] = bb.colours, [Fb, wb] = "number" === typeof bb.alpha ? [bb.alpha, bb.alpha] : bb.alpha;
          return {
            texture: null !== (Qb = bb.texture) && void 0 !== Qb ? Qb : bb.soft ? Vb : "square_particle",
            capacity: Lb,
            minLifeTime: bb.life[0] / Yb,
            maxLifeTime: bb.life[1] / Yb,
            minEmitPower: bb.power[0] * Yb,
            maxEmitPower: bb.power[1] * Yb,
            minSize: bb.size[0],
            maxSize: bb.size[1],
            emitRate: 0,
            gravity: [0, bb.lift * Yb * Yb, 0],
            dir1: [-bb.spread, 1, -bb.spread],
            dir2: [bb.spread, 1, bb.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Hb, Sb, rb, Fb],
              maxColor: [fb, mb, Ab, wb]
            }, {
              timeFraction: 1,
              minColor: [Hb, Sb, rb, 0],
              maxColor: [fb, mb, Ab, 0]
            }],
            blendMode: bb.blendMode
          }
        }(this.style, this.capacity), {
          pos: Lb,
          half: this.half
        })), this.particles.moveTo(Lb, this.half), this.particles.emit(Hb)), !0)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var bb;
        null === (bb = this.particles) || void 0 === bb || bb.stop(), this.particles = null
      }
    }
  },
  43295: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb
    });
    var Yb = Qb(111);
    class Vb {
      constructor(bb, Lb) {
        this.api = bb, this.style = Lb, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Yb.isMobile)() ? Lb.touch : Lb.desktop;
        const {
          half: Qb,
          low: Vb,
          high: Hb
        } = Lb.box;
        this.boxHalfExtents = [Qb, (Hb - Vb) / 2, Qb]
      }
      onAfterRender(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Qb = performance.now(),
          Yb = 0 === this.lastMs ? 0 : Math.min(Qb - this.lastMs, 250) / 1e3;
        this.lastMs = Qb;
        const {
          half: Vb,
          low: Hb,
          high: Sb
        } = this.style.box, rb = Math.hypot(bb[0] - this.last[0], bb[1] - this.last[1], bb[2] - this.last[2]) > Vb;
        if (this.last[0] = bb[0], this.last[1] = bb[1], this.last[2] = bb[2], rb && this.dispose(), (rb || Qb >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Qb + 250, this.roofed = this.hasRoof(bb)), !this.api.particlesEnabled()) return void this.dispose();
        const fb = this.tier.perS * Lb;
        if (this.roofed || fb <= 0) return void(this.budget = 0);
        const mb = this.at;
        let Ab;
        mb[0] = bb[0], mb[1] = bb[1] + (Hb + Sb) / 2, mb[2] = bb[2], this.system ? (this.budget = Math.min(this.budget + fb * Yb, fb / 4), Ab = Math.floor(this.budget), this.budget -= Ab) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: mb,
          half: this.boxHalfExtents
        }), Ab = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Ab > 0 && (this.system.moveTo(mb, this.boxHalfExtents), this.system.emit(Ab))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var bb;
        null === (bb = this.system) || void 0 === bb || bb.dispose(), this.system = null
      }
      hasRoof(bb) {
        let [Lb, Qb, Yb] = bb;
        const Vb = Math.floor(Lb),
          Hb = Math.floor(Yb);
        let Sb = 0;
        for (let rb = Math.floor(Qb) + 1; rb <= Math.floor(Qb) + this.style.box.high; rb++)
          if (Sb = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Vb, rb, Hb)) ? Sb + 1 : 0, Sb >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43303: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb,
      f: () => fb
    });
    var Yb = Qb(3524),
      Vb = Qb(42176);

    function Hb(bb, Lb, Qb, Yb) {
      let [Vb, Hb, Sb] = bb;
      return [{
        timeFraction: 0,
        minColor: [Vb, Hb, Sb, 0]
      }, {
        timeFraction: Qb,
        minColor: [Vb, Hb, Sb, Lb]
      }, {
        timeFraction: Yb,
        minColor: [Vb, Hb, Sb, Lb]
      }, {
        timeFraction: 1,
        minColor: [Vb, Hb, Sb, 0]
      }]
    }
    const Sb = [8, 12],
      rb = .3,
      fb = {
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
          minLifeTime: Sb[0] / Vb.d,
          maxLifeTime: Sb[1] / Vb.d,
          minEmitPower: 1.1 * Vb.d * .8,
          maxEmitPower: 1.1 * Vb.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [rb, -1, rb],
          colorGradients: Hb([245, 250, 255], .9, .12, .85),
          blendMode: Yb.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      mb = [.9, 1.2],
      Ab = [.04, .1],
      Fb = {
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
          minLifeTime: mb[0] / Vb.d,
          maxLifeTime: mb[1] / Vb.d,
          minEmitPower: 14 * Vb.d * .9,
          maxEmitPower: 14 * Vb.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Ab[0], -1, Ab[0]],
          dir2: [Ab[1], -1, Ab[1]],
          colorGradients: Hb([190, 210, 235], .6, .08, .9),
          blendMode: Yb.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  39712: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    var Yb = Qb(73);
    class Vb {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(bb) {
        if (bb !== this.value) {
          this.value = bb;
          for (const bb of this.listeners) bb()
        }
      }
      claim(bb) {
        return this.set(bb), () => {
          this.value === bb && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function Hb(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }
  },
  40156: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Ab,
      f: () => wb,
      g: () => ib,
      k: () => mb
    });
    var Yb = Qb(23),
      Vb = Qb(3789),
      Hb = Qb(3796),
      Sb = Qb(3798),
      rb = Qb(3961),
      fb = Qb(30);

    function mb(bb, Lb) {
      return (!(0, Sb.e)() || 0 === bb && 0 === Lb) && (0, Hb.s)(Vb.f.Joystick, 0, bb, Lb, 0)
    }
    const Ab = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Fb(bb) {
      return bb.classList.contains("TouchKeyHit") && Xb() ? null : bb.firstElementChild
    }

    function wb(bb) {
      return bb.classList.contains("TouchKeyHit") && !bb.classList.contains("CanvasZone") ? {
        whole: !Xb(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Gb(Fb(bb))
      }
    }

    function Xb() {
      return document.documentElement.classList.contains(rb.h)
    }

    function Gb(bb) {
      return !(bb instanceof HTMLElement) || bb.offsetWidth <= 0 || bb.offsetHeight <= 0 ? null : {
        width: bb.offsetWidth,
        height: bb.offsetHeight
      }
    }

    function Tb(bb, Lb) {
      const Qb = bb => Math.min(65535, Math.round(4 * bb));
      return (Qb(bb) | Qb(Lb) << 16) >>> 0
    }

    function kb(bb) {
      return {
        x: bb.left + bb.width / 2,
        y: bb.top + bb.height / 2,
        radius: Math.min(bb.width, bb.height) / 2
      }
    }
    const ib = new class {
      constructor(bb) {
        this.write = bb, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Lb ? this.elements.set(bb, {
          element: Lb,
          hidden: Qb
        }) : this.elements.delete(bb), this.measureOne(bb)
      }
      measure() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = bb.left, this.canvasTop = bb.top;
        for (const Lb of this.elements.keys()) this.measureOne(Lb)
      }
      hitZone(bb, Lb) {
        let Qb = null,
          Yb = 1;
        for (const Vb of this.elements.keys()) {
          const Hb = this.shown(Vb);
          if (!Hb) continue;
          const {
            rect: Sb,
            element: rb
          } = Hb, fb = kb(Sb), mb = Math.max(0, Sb.width / 2 - fb.radius), Ab = Math.max(0, Sb.height / 2 - fb.radius), wb = Math.max(0, Math.abs(bb - fb.x) - mb), Xb = Math.max(0, Math.abs(Lb - fb.y) - Ab), Tb = rb.firstElementChild;
          let ib = Math.hypot(wb, Xb) / fb.radius;
          const ab = Gb(Fb(rb));
          ab && (ib = Math.min(ib, Math.max(2 * Math.abs(bb - fb.x) / ab.width, 2 * Math.abs(Lb - fb.y) / ab.height))), ib < Yb && (Qb = {
            code: Vb,
            element: rb,
            key: Tb,
            ...fb
          }, Yb = ib)
        }
        return Qb
      }
      measureOne(bb) {
        const Lb = this.shown(bb);
        if (!Lb) return void this.write(Vb.f.TouchZone, bb, 0, 0, 0);
        const {
          rect: Qb,
          element: Yb
        } = Lb, Hb = kb(Qb);
        this.write(Vb.f.TouchZone, bb, Hb.x - this.canvasLeft, Hb.y - this.canvasTop, Tb(Qb.width, Qb.height));
        const Sb = Gb(Fb(Yb));
        this.write(Vb.f.TouchZone, 256 | bb, 0, 0, Sb ? Tb(Sb.width, Sb.height) : 0)
      }
      shown(bb) {
        const Lb = this.elements.get(bb),
          Qb = Yb.c.get("worldPanelHud");
        if (!Lb || Lb.hidden || "none" === Qb) return null;
        const Vb = Lb.element.getBoundingClientRect();
        return Vb.width <= 0 || Vb.height <= 0 ? null : {
          rect: Vb,
          element: Lb.element
        }
      }
    }(Hb.s);
    (0, fb.j)(rb.f, (() => {
      ib.measure()
    }))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);