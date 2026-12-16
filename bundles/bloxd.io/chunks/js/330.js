export const id = 330;
export const ids = [330];
export const modules = {
  41992: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw,
      f: () => Ww,
      g: () => Qw,
      k: () => sw,
      m: () => ew,
      q: () => nw,
      u: () => gw
    });
    var Fw = Uw(38667),
      Dw = Uw(4349),
      uw = Uw(4355),
      jw = Uw(12061),
      pw = Uw(1938),
      ow = Uw(6620),
      Lw = Uw(76),
      Kw = Uw(97),
      tw = Uw(1428);

    function ew() {
      var ww;
      return (0, pw.m)(Dw.h, (0, Dw.I)()), (0, tw.jsx)(tw.Fragment, {
        children: null === (ww = (0, Dw.I)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function Qw(ww) {
      var Pw;
      let {
        show: Uw
      } = ww;
      (0, pw.m)(Dw.h, (0, Dw.I)());
      const ow = null === (Pw = (0, Dw.I)()) || void 0 === Pw ? void 0 : Pw.menu;
      return (0, Lw.useEffect)((() => {
        var ww;
        Uw || (null === ow || void 0 === ow || null === (ww = ow.onClose) || void 0 === ww || ww.call(ow), (0, uw.n)())
      }), [Uw, ow]), (0, Lw.useEffect)((() => Uw ? (0, jw.h)(uw.v, uw.f) : void 0), [Uw]), (0, tw.jsx)(Fw.d, {
        showing: Uw,
        globallyUniqueKey: "clientGameMenu",
        children: null === ow || void 0 === ow ? void 0 : ow.content
      })
    }
    const hw = new Map;

    function Ew(ww) {
      let Pw = hw.get(ww);
      return Pw || (Pw = new ow.c, hw.set(ww, Pw)), Pw
    }

    function Zw(ww) {
      let {
        placement: Pw = "bottom"
      } = ww;
      const Uw = (0, Lw.useRef)(null);
      return (0, Lw.useLayoutEffect)((() => Ew(Pw).claim(Uw.current)), [Pw]), (0, tw.jsx)("div", {
        ref: Uw,
        id: `clientGameHud-${Pw}`,
        style: {
          display: "contents"
        }
      })
    }

    function gw(ww) {
      return (0, ow.e)(Ew(ww))
    }

    function Ww(ww) {
      let {
        children: Pw,
        placement: Uw = "bottom"
      } = ww;
      const Fw = gw(Uw);
      return Fw ? (0, Kw.createPortal)(Pw, Fw) : null
    }
    const nw = new ow.c;

    function sw() {
      const ww = (0, ow.e)(nw);
      return (0, tw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, tw.jsx)(Zw, {
          placement: "topCentre"
        })
      })
    }
  },
  41788: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => mw,
      e: () => Hw,
      f: () => qw,
      j: () => lw,
      k: () => dw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(5033),
      pw = Uw(459),
      ow = Uw(4325),
      Lw = Uw(6373),
      Kw = Uw(25),
      tw = Uw(2654),
      ew = Uw(36),
      Qw = Uw(2683),
      hw = Uw(18),
      Ew = Uw(2590),
      Zw = Uw(1869),
      gw = Uw(12218),
      Ww = Uw(2612),
      nw = Uw(1527),
      sw = Uw(41796),
      aw = Uw(1428);
    const Aw = 7e3;

    function lw() {
      const {
        loadingOverlayVisible: ww,
        menuStack: Pw
      } = (0, hw.p)(["loadingOverlayVisible", "menuStack"]), Uw = (0, Lw.g)();
      return ww || Pw.length > 0 || Uw
    }

    function dw(ww, Pw, Uw) {
      const Dw = (0, Fw.useRef)(Uw);
      Dw.current = Uw;
      const uw = (0, Fw.useRef)({
        card: ww,
        ms: 0
      });
      (0, Fw.useEffect)((() => {
        if (Pw || null === ww) return;
        uw.current.card !== ww && (uw.current = {
          card: ww,
          ms: 0
        });
        const Uw = uw.current,
          Fw = performance.now(),
          jw = setTimeout((() => {
            Dw.current()
          }), Aw - Uw.ms);
        return () => {
          clearTimeout(jw), Uw.ms += performance.now() - Fw
        }
      }), [Pw, ww])
    }
    const Hw = (0, Fw.memo)((function() {
      const {
        isTouchScreen: ww
      } = (0, hw.p)(["isTouchScreen"]), Pw = (0, Zw.u)();
      (0, jw.d)();
      const Uw = (0, ow.n)("showBasicMovementControls"),
        [Dw, Lw] = (0, Fw.useState)("movement"),
        tw = "movement" === Dw,
        Qw = Pw && !1 !== Uw;
      (0, Fw.useEffect)((() => {
        "padActions" !== Dw || Qw || Lw("done")
      }), [Dw, Qw]);
      const Ew = lw();
      dw("done" === Dw ? null : Dw, Ew, (() => {
        Lw("movement" === Dw && (0, Zw.j)() ? "padActions" : "done")
      }));
      const gw = ew.h.getItem(pw.Vb) > 2,
        Ww = (!ww || Pw) && tw && !1 !== Uw,
        nw = "padActions" === Dw && Qw,
        Aw = (0, Fw.useRef)(null);
      (0, sw.g)(!gw && !Ew && Ww, Aw), (0, sw.g)(!gw && !Ew && nw);
      const Hw = !gw && Ww;
      return (0, Fw.useEffect)((() => {
        Hw && !Ew && Kw.l.Kt("controlsTutorialShown", "movement")
      }), [Hw, Ew]), gw ? (0, aw.jsx)(fw, {
        showingMovementControls: !1
      }) : (0, aw.jsxs)(aw.Fragment, {
        children: [Ww ? (0, aw.jsxs)("div", {
          ref: Aw,
          className: uw()("ControlsTutorialDiv", {
            Covered: Ew
          }),
          children: [(0, aw.jsx)(qw, {}), (0, aw.jsx)(mw, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, aw.jsx)(mw, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, nw && (0, aw.jsx)(Mw, {
          covered: Ew
        }), (0, aw.jsx)(fw, {
          showingMovementControls: "done" !== Dw
        })]
      })
    }));

    function qw() {
      const ww = (0, Zw.u)();
      return (0, aw.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, aw.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ww && (0, aw.jsx)(Ew.e, {
          noaAction: "forward"
        }), !ww && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, aw.jsx)(Ew.e, {
              noaAction: "forward"
            })
          }), (0, aw.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, aw.jsx)(Ew.e, {
              noaAction: "left"
            }), (0, aw.jsx)(Ew.e, {
              noaAction: "backward"
            }), (0, aw.jsx)(Ew.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Mw(ww) {
      let {
        covered: Pw
      } = ww;
      const {
        t: Uw
      } = (0, nw.F)(), Fw = (0, ow.n)("useInventory");
      return (0, aw.jsxs)("div", {
        className: uw()("ControlsTutorialDiv", {
          Covered: Pw
        }),
        children: [(0, aw.jsx)(mw, {
          header: Uw("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, aw.jsx)(mw, {
          header: Uw("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Fw && (0, aw.jsx)(mw, {
          header: Uw("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, aw.jsx)(mw, {
          header: Uw("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function mw(ww) {
      let {
        header: Pw,
        noaAction: Uw
      } = ww;
      return (0, aw.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, aw.jsx)("div", {
          className: "KeyHeader",
          children: Pw
        }), (0, aw.jsx)(Ew.e, {
          noaAction: Uw
        })]
      })
    }

    function fw(ww) {
      let {
        showingMovementControls: Pw
      } = ww;
      const {
        isTouchScreen: Uw
      } = (0, hw.p)(["isTouchScreen"]), Dw = (0, Zw.u)(), uw = (0, Ww.e)("OpenShop"), [jw, pw] = (0, Fw.useState)(!1), Lw = `SeenShopControls|${(0,Qw.h)("connectedGame",(ww=>ww.gameNameWithVariation))}`, Ew = () => (!(0, Zw.j)() || null !== (0, gw.c)("OpenShop")) && !ew.h.getItem(Lw) && tw.b.get("shopInfo") && !Pw, nw = () => (pw(!0), ew.h.setItem(Lw, !0), (0, Zw.j)() || Kw.l.Kt("showShopTouchTutorial"), setTimeout((() => {
        pw(!1)
      }), 7e3));
      (0, Fw.useEffect)((() => {
        let ww;
        const Pw = Kw.l.subscribe("showShopTutorial", (() => {
          Ew() && (ww = nw())
        }));
        return () => {
          clearTimeout(ww), Kw.l.unsubscribe(Pw)
        }
      }), [Pw]);
      const sw = (0, Fw.useRef)();
      return (0, ow.j)("currencyAmounts", (ww => {
        if (Ew()) {
          let Uw = !1;
          const Fw = tw.b.get("shopInfo");
          for (const Dw in Fw) {
            for (const uw in Fw[Dw].items) {
              var Pw;
              const jw = Fw[Dw].items[uw];
              if (void 0 !== jw.currency && ww[jw.currency] && jw.cost <= ww[jw.currency].amount && (null === (Pw = jw.hidden) || void 0 === Pw || !Pw)) {
                Uw = !0;
                break
              }
            }
            if (Uw) break
          }
          Uw && (sw.current = nw())
        }
      })), (0, Fw.useEffect)((() => () => {
        clearTimeout(sw.current)
      }), [Pw]), !jw || Dw && !uw ? null : (0, aw.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Uw && !Dw ? null : (0, aw.jsx)(mw, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  41984: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ew,
      e: () => hw,
      f: () => nw,
      i: () => gw,
      l: () => Ww,
      p: () => Zw,
      s: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(41976),
      pw = Uw(25),
      ow = Uw(4308),
      Lw = Uw(1604),
      Kw = Uw(6312),
      tw = Uw(41989),
      ew = Uw(1428);

    function Qw(ww, Pw) {
      const Uw = (0, Fw.useRef)(null);
      return (0, Fw.useLayoutEffect)((() => (jw.j.set(ww, Uw.current, Pw), () => {
        jw.j.set(ww, null)
      })), [ww, Pw]), Uw
    }
    const hw = {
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
      Ew = (0, Fw.forwardRef)((function(ww, Pw) {
        let {
          slot: Uw,
          canvasZone: Dw = !1,
          lit: jw = !1,
          label: ow,
          className: Lw,
          children: tw,
          ...Qw
        } = ww;
        return (0, Fw.useEffect)((() => (pw.l.Kt(Kw.b), () => {
          pw.l.Kt(Kw.b)
        })), []), (0, ew.jsx)("div", {
          ref: Pw,
          className: uw()("TouchKeyHit", `TouchSlot${Uw}`, Lw, {
            CanvasZone: Dw
          }),
          ...Qw,
          children: (0, ew.jsxs)("div", {
            className: uw()("TouchKey", {
              Lit: jw,
              Labelled: void 0 !== ow
            }),
            children: [tw, void 0 !== ow && (0, ew.jsx)("span", {
              className: "TouchKeyLabel",
              children: ow
            })]
          })
        })
      }));

    function Zw(ww, Pw) {
      (0, Fw.useEffect)((() => () => {
        Pw.current && (Pw.current = !1, (0, ow.n)(ww, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function gw(ww) {
      const Pw = Pw => Uw => {
        (0, Lw.j)(Uw.currentTarget, Pw), ww(Pw, Uw.nativeEvent)
      };
      return {
        onPointerDown: Pw(!0),
        onPointerUp: Pw(!1),
        onPointerCancel: Pw(!1)
      }
    }

    function Ww(ww, Pw) {
      const Uw = (0, Fw.useRef)(!1);
      Zw(ww, Uw);
      const Dw = (0, Fw.useRef)(null),
        uw = (Pw, Fw) => {
          Pw && Uw.current && (0, ow.n)(ww, !1, Fw), Uw.current = Pw, (0, ow.n)(ww, Pw, Fw)
        },
        jw = () => {
          Uw.current && (Dw.current && (0, Lw.j)(Dw.current, !1), uw(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Fw.useEffect)((() => {
        Pw || jw()
      }), [Pw]);
      const pw = (0, tw.d)(jw, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Dw,
        handlers: {
          ...pw,
          ...gw(uw)
        }
      }
    }

    function nw(ww, Pw) {
      return ww.filter((ww => null !== ww)).slice(0, Pw.length).map(((ww, Uw) => {
        const Dw = Pw[Uw];
        return (0, ew.jsx)(Fw.Fragment, {
          children: ww.render(Dw)
        }, `${ww.id}:${Dw}`)
      }))
    }
  },
  41796: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      g: () => pw,
      i: () => Lw
    });
    var Fw = Uw(76);
    const Dw = new Set,
      uw = new Set;

    function jw() {
      for (const ww of uw) ww()
    }

    function pw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Fw.useEffect)((() => ww ? function() {
        const ww = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Dw.add(ww), jw(), () => {
          Dw.delete(ww) && jw()
        }
      }(Pw) : void 0), [ww, Pw]), (0, Fw.useEffect)((() => {
        ww && jw()
      }), [ww, Uw])
    }

    function ow() {
      const ww = [];
      for (const {
          element: Uw
        }
        of Dw) {
        var Pw;
        if (null === Uw) return {
          anywhere: !0,
          boxes: []
        };
        const Fw = null === (Pw = Uw.current) || void 0 === Pw ? void 0 : Pw.getBoundingClientRect();
        Fw && Fw.width > 0 && ww.push(Fw)
      }
      return {
        anywhere: !1,
        boxes: ww
      }
    }

    function Lw(ww) {
      return uw.add(ww), () => {
        uw.delete(ww)
      }
    }
  },
  41989: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(76);
    const Dw = new Set;

    function uw(ww) {
      const Pw = new Set(Array.from(ww.touches, (ww => ww.identifier)));
      for (const Uw of Dw) {
        for (const ww of Uw.ids) Pw.has(ww) || Uw.ids.delete(ww);
        if (0 === Uw.ids.size) {
          Dw.delete(Uw);
          Uw.pressesOnPointerDown && "touchstart" === ww.type && Array.from(ww.changedTouches).some((ww => ww.target instanceof Node && Uw.element.contains(ww.target))) || Uw.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const pw of ["touchstart", "touchmove"]) window.addEventListener(pw, uw, {
        capture: !0,
        passive: !0
      });

    function jw(ww) {
      let {
        pressesOnPointerDown: Pw = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Uw = (0, Fw.useRef)(ww);
      Uw.current = ww;
      const uw = (0, Fw.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Pw,
        release: () => {
          Uw.current()
        }
      });
      (0, Fw.useEffect)((() => {
        const ww = uw.current;
        return () => {
          Dw.delete(ww), ww.ids.clear()
        }
      }), []);
      const jw = ww => {
        const Pw = uw.current;
        for (const Uw of Array.from(ww.changedTouches)) Pw.ids.delete(Uw.identifier);
        0 === Pw.ids.size && Dw.delete(Pw)
      };
      return {
        onTouchStart: ww => {
          const Pw = uw.current;
          Pw.element = ww.currentTarget;
          for (const Uw of Array.from(ww.changedTouches)) Uw.target instanceof Node && ww.currentTarget.contains(Uw.target) && Pw.ids.add(Uw.identifier);
          Pw.ids.size > 0 && Dw.add(Pw)
        },
        onTouchEnd: jw,
        onTouchCancel: jw
      }
    }
  },
  42038: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => Hw,
      b: () => Ww,
      d: () => gw,
      h: () => Ew,
      i: () => Zw,
      j: () => ow,
      l: () => Lw,
      o: () => Kw,
      p: () => tw,
      s: () => nw,
      t: () => sw,
      x: () => aw,
      y: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(5033),
      uw = Uw(4447),
      jw = Uw(25),
      pw = Uw(6600);
    const ow = 8,
      Lw = "InGameHeaderContainer",
      Kw = "TopRightElements",
      tw = "TopRightAlerts";

    function ew(ww) {
      const [Pw] = (0, Dw.d)(), [Uw, uw] = (0, Fw.useState)(!1);
      return (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const Pw = document.querySelector(`.${Lw}`),
          Uw = document.querySelector(`.${Kw}`),
          Fw = () => {
            const Fw = ww.getBoundingClientRect(),
              Dw = Pw ? Pw.getBoundingClientRect().right : 0,
              jw = Uw ? Uw.getBoundingClientRect().left : window.innerWidth,
              pw = Fw.left < Dw + ow,
              Lw = Fw.right > jw - ow;
            uw(pw || Lw)
          };
        Fw();
        const Dw = new ResizeObserver(Fw);
        return Dw.observe(ww), Pw && Dw.observe(Pw), Uw && Dw.observe(Uw), () => {
          Dw.disconnect()
        }
      }), [ww, Pw]), Uw
    }
    const Qw = `.InGameUi .${Lw}`,
      hw = [Qw, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Ew = `.InGameUi .${Kw}`,
      Zw = `${Ew} .${pw.e}`,
      gw = "cornerPushed",
      Ww = 1e3;

    function nw(ww, Pw, Uw) {
      for (const Fw of Uw) Pw.includes(Fw) || ww.observe(Fw);
      for (const Fw of Pw) Uw.includes(Fw) || ww.unobserve(Fw);
      return Uw
    }

    function sw(ww, Pw) {
      return Aw(ww).some((ww => lw(ww, Pw)))
    }

    function aw(ww, Pw) {
      return Aw(ww).some((ww => {
        var Uw;
        return ww.getBoundingClientRect().bottom > Pw.top && 0 !== (null === (Uw = ww.closest(`.${pw.k}-exit`)) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect().height) && lw(ww, Pw)
      }))
    }

    function Aw(ww) {
      return Array.from(ww.querySelectorAll(`:scope > .${pw.k} .NotificationToast`))
    }

    function lw(ww, Pw) {
      const Uw = ww.getBoundingClientRect(),
        Fw = new DOMMatrixReadOnly(getComputedStyle(ww).transform).m41;
      return Uw.width > 0 && Pw.left < Uw.right - Fw + ow && Pw.right > Uw.left - Fw - ow
    }
    const dw = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Hw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww,
        Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Dw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pw, Lw] = (0, Fw.useState)(dw), Kw = (0, Fw.useRef)(null);
      return (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const Fw = new ResizeObserver((() => {
          Aw()
        }));
        Fw.observe(ww), Pw && Pw !== ww && Fw.observe(Pw);
        let pw = [],
          ew = null;

        function gw(ww, Pw, Uw) {
          Lw((Fw => Fw.top === ww && Fw.bottom === Pw && Fw.belowToasts === Uw ? Fw : {
            top: ww,
            bottom: Pw,
            belowToasts: Uw
          }))
        }

        function aw(ww) {
          var Uw, Fw;
          const Dw = null !== (Uw = null === Pw || void 0 === Pw || null === (Fw = Pw.offsetParent) || void 0 === Fw ? void 0 : Fw.getBoundingClientRect().top) && void 0 !== Uw ? Uw : 0;
          return Math.ceil(ww + ow / 2) - Math.round(Dw)
        }

        function Aw() {
          var Pw;
          const uw = ww.getBoundingClientRect(),
            jw = Math.ceil(uw.bottom),
            Lw = function() {
              var ww, Pw;
              const Uw = hw.map((ww => document.querySelector(ww))).filter((ww => null !== ww));
              ew = Dw ? document.querySelector(Zw) : null;
              const uw = null === (ww = ew) || void 0 === ww ? void 0 : ww.closest(Ew),
                jw = null === (Pw = ew) || void 0 === Pw ? void 0 : Pw.closest(`.${tw}`);
              return pw = nw(Fw, pw, ew && uw && jw ? [...Uw, ew, uw, jw] : Uw), Uw
            }(),
            Kw = function(ww) {
              if (!ew) return null;
              const Pw = ew.getBoundingClientRect();
              return Pw.height <= 0 ? null : sw(ew, ww) ? aw(Pw.bottom) : null
            }(uw),
            Ww = Lw.filter((ww => {
              const Pw = ww.getBoundingClientRect();
              return Pw.width > 0 && Pw.height > 0 && uw.left < Pw.right + ow && uw.right > Pw.left - ow
            }));
          if (0 === Ww.length && !Uw) return void gw(null, jw, Kw);
          const Aw = Lw.find((ww => ww.matches(Qw)));
          gw(aw(Math.max(null !== (Pw = null === Aw || void 0 === Aw ? void 0 : Aw.getBoundingClientRect().bottom) && void 0 !== Pw ? Pw : 0, ...Ww.map((ww => ww.getBoundingClientRect().bottom)))), jw, Kw)
        }
        Kw.current = Aw;
        const lw = setInterval(Aw, Ww);
        Aw(), window.addEventListener("resize", Aw);
        const dw = (0, jw.o)(uw.f, Aw);
        return () => {
          Kw.current = null, Fw.disconnect(), clearInterval(lw), window.removeEventListener("resize", Aw), dw()
        }
      }), [ww, Pw, Uw, Dw]), (0, Fw.useLayoutEffect)((() => {
        var ww;
        null === (ww = Kw.current) || void 0 === ww || ww.call(Kw)
      }), [pw.top, pw.belowToasts]), pw
    }
  },
  42019: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      e: () => Dw,
      f: () => uw
    });
    var Fw = Uw(76);

    function Dw(ww) {
      return pw(ww, ow)
    }

    function uw(ww) {
      return pw(ww, Lw)
    }

    function jw(ww) {
      return `${Math.floor(ww/60)}:${String(ww%60).padStart(2,"0")}`
    }

    function pw(ww, Pw) {
      const [, Uw] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        if (0 === ww) return;
        const Fw = window.setInterval((() => {
          const Fw = Pw(ww);
          Uw((Pw => (null === Pw || void 0 === Pw ? void 0 : Pw.endsAt) === ww && Pw.value === Fw ? Pw : {
            endsAt: ww,
            value: Fw
          }))
        }), 250);
        return () => {
          window.clearInterval(Fw)
        }
      }), [ww, Pw]), Pw(ww)
    }

    function ow(ww) {
      return (ww - performance.now()) / 1e3
    }

    function Lw(ww) {
      return Math.max(0, Math.ceil(ow(ww)))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);