export const id = 332;
export const ids = [332];
export const modules = {
  42236: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk,
      f: () => Bk,
      j: () => Ek,
      l: () => dk,
      m: () => Ck,
      o: () => Ik,
      p: () => bk
    });
    var rk = jk(39079),
      Yk = jk(4343),
      Qk = jk(4349),
      wk = jk(12575),
      Tk = jk(1963),
      ck = jk(6672),
      yk = jk(76),
      Uk = jk(94),
      Ak = jk(1413);

    function Ck() {
      var kk;
      return (0, Tk.h)(Yk.d, (0, Yk.D)()), (0, Ak.jsx)(Ak.Fragment, {
        children: null === (kk = (0, Yk.D)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function Ek(kk) {
      var Rk;
      let {
        show: jk
      } = kk;
      (0, Tk.h)(Yk.d, (0, Yk.D)());
      const ck = null === (Rk = (0, Yk.D)()) || void 0 === Rk ? void 0 : Rk.menu;
      return (0, yk.useEffect)((() => {
        var kk;
        jk || (null === ck || void 0 === ck || null === (kk = ck.onClose) || void 0 === kk || kk.call(ck), (0, Qk.s)())
      }), [jk, ck]), (0, yk.useEffect)((() => jk ? (0, wk.g)(Qk.z, Qk.f) : void 0), [jk]), (0, Ak.jsx)(rk.b, {
        showing: jk,
        globallyUniqueKey: "clientGameMenu",
        children: null === ck || void 0 === ck ? void 0 : ck.content
      })
    }
    const Gk = new Map;

    function Lk(kk) {
      let Rk = Gk.get(kk);
      return Rk || (Rk = new ck.e, Gk.set(kk, Rk)), Rk
    }

    function Dk(kk) {
      let {
        placement: Rk = "bottom"
      } = kk;
      const jk = (0, yk.useRef)(null);
      return (0, yk.useLayoutEffect)((() => Lk(Rk).claim(jk.current)), [Rk]), (0, Ak.jsx)("div", {
        ref: jk,
        id: `clientGameHud-${Rk}`,
        style: {
          display: "contents"
        }
      })
    }

    function bk(kk) {
      return (0, ck.g)(Lk(kk))
    }

    function Bk(kk) {
      let {
        children: Rk,
        placement: jk = "bottom"
      } = kk;
      const rk = bk(jk);
      return rk ? (0, Uk.createPortal)(Rk, rk) : null
    }
    const Ik = new ck.e;

    function dk() {
      const kk = (0, ck.g)(Ik);
      return (0, Ak.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, Ak.jsx)(Dk, {
          placement: "topCentre"
        })
      })
    }
  },
  42032: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => zk,
      h: () => Kk,
      j: () => ak,
      l: () => qk,
      m: () => nk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(5015),
      Tk = jk(460),
      ck = jk(4311),
      yk = jk(6465),
      Uk = jk(29),
      Ak = jk(2633),
      Ck = jk(39),
      Ek = jk(2663),
      Gk = jk(21),
      Lk = jk(2575),
      Dk = jk(1888),
      bk = jk(12741),
      Bk = jk(2596),
      Ik = jk(1528),
      dk = jk(42040),
      lk = jk(1413);
    const Sk = 7e3;

    function qk() {
      const {
        loadingOverlayVisible: kk,
        menuStack: Rk
      } = (0, Gk.p)(["loadingOverlayVisible", "menuStack"]), jk = (0, yk.f)();
      return kk || Rk.length > 0 || jk
    }

    function nk(kk, Rk, jk) {
      const Yk = (0, rk.useRef)(jk);
      Yk.current = jk;
      const Qk = (0, rk.useRef)({
        card: kk,
        ms: 0
      });
      (0, rk.useEffect)((() => {
        if (Rk || null === kk) return;
        Qk.current.card !== kk && (Qk.current = {
          card: kk,
          ms: 0
        });
        const jk = Qk.current,
          rk = performance.now(),
          wk = setTimeout((() => {
            Yk.current()
          }), Sk - jk.ms);
        return () => {
          clearTimeout(wk), jk.ms += performance.now() - rk
        }
      }), [Rk, kk])
    }
    const Kk = (0, rk.memo)((function() {
      const {
        isTouchScreen: kk
      } = (0, Gk.p)(["isTouchScreen"]), Rk = (0, Dk.z)();
      (0, wk.c)();
      const jk = (0, ck.i)("showBasicMovementControls"),
        [Yk, yk] = (0, rk.useState)("movement"),
        Ak = "movement" === Yk,
        Ek = Rk && !1 !== jk;
      (0, rk.useEffect)((() => {
        "padActions" !== Yk || Ek || yk("done")
      }), [Yk, Ek]);
      const Lk = qk();
      nk("done" === Yk ? null : Yk, Lk, (() => {
        yk("movement" === Yk && (0, Dk.l)() ? "padActions" : "done")
      }));
      const bk = Ck.k.getItem(Tk.Ub) > 2,
        Bk = (!kk || Rk) && Ak && !1 !== jk,
        Ik = "padActions" === Yk && Ek,
        Sk = (0, rk.useRef)(null);
      (0, dk.e)(!bk && !Lk && Bk, Sk), (0, dk.e)(!bk && !Lk && Ik);
      const Kk = !bk && Bk;
      return (0, rk.useEffect)((() => {
        Kk && !Lk && Uk.l.EA("controlsTutorialShown", "movement")
      }), [Kk, Lk]), bk ? (0, lk.jsx)(Fk, {
        showingMovementControls: !1
      }) : (0, lk.jsxs)(lk.Fragment, {
        children: [Bk ? (0, lk.jsxs)("div", {
          ref: Sk,
          className: Qk()("ControlsTutorialDiv", {
            Covered: Lk
          }),
          children: [(0, lk.jsx)(ak, {}), (0, lk.jsx)(zk, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, lk.jsx)(zk, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Ik && (0, lk.jsx)(pk, {
          covered: Lk
        }), (0, lk.jsx)(Fk, {
          showingMovementControls: "done" !== Yk
        })]
      })
    }));

    function ak() {
      const kk = (0, Dk.z)();
      return (0, lk.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, lk.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), kk && (0, lk.jsx)(Lk.e, {
          noaAction: "forward"
        }), !kk && (0, lk.jsxs)(lk.Fragment, {
          children: [(0, lk.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, lk.jsx)(Lk.e, {
              noaAction: "forward"
            })
          }), (0, lk.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, lk.jsx)(Lk.e, {
              noaAction: "left"
            }), (0, lk.jsx)(Lk.e, {
              noaAction: "backward"
            }), (0, lk.jsx)(Lk.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function pk(kk) {
      let {
        covered: Rk
      } = kk;
      const {
        t: jk
      } = (0, Ik.D)(), rk = (0, ck.i)("useInventory");
      return (0, lk.jsxs)("div", {
        className: Qk()("ControlsTutorialDiv", {
          Covered: Rk
        }),
        children: [(0, lk.jsx)(zk, {
          header: jk("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, lk.jsx)(zk, {
          header: jk("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== rk && (0, lk.jsx)(zk, {
          header: jk("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, lk.jsx)(zk, {
          header: jk("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function zk(kk) {
      let {
        header: Rk,
        noaAction: jk
      } = kk;
      return (0, lk.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, lk.jsx)("div", {
          className: "KeyHeader",
          children: Rk
        }), (0, lk.jsx)(Lk.e, {
          noaAction: jk
        })]
      })
    }

    function Fk(kk) {
      let {
        showingMovementControls: Rk
      } = kk;
      const {
        isTouchScreen: jk
      } = (0, Gk.p)(["isTouchScreen"]), Yk = (0, Dk.z)(), Qk = (0, Bk.e)("OpenShop"), [wk, Tk] = (0, rk.useState)(!1), yk = `SeenShopControls|${(0,Ek.h)("connectedGame",(kk=>kk.gameNameWithVariation))}`, Lk = () => (!(0, Dk.l)() || null !== (0, bk.d)("OpenShop")) && !Ck.k.getItem(yk) && Ak.c.get("shopInfo") && !Rk, Ik = () => (Tk(!0), Ck.k.setItem(yk, !0), (0, Dk.l)() || Uk.l.EA("showShopTouchTutorial"), setTimeout((() => {
        Tk(!1)
      }), 7e3));
      (0, rk.useEffect)((() => {
        let kk;
        const Rk = Uk.l.subscribe("showShopTutorial", (() => {
          Lk() && (kk = Ik())
        }));
        return () => {
          clearTimeout(kk), Uk.l.unsubscribe(Rk)
        }
      }), [Rk]);
      const dk = (0, rk.useRef)();
      return (0, ck.h)("currencyAmounts", (kk => {
        if (Lk()) {
          let jk = !1;
          const rk = Ak.c.get("shopInfo");
          for (const Yk in rk) {
            for (const Qk in rk[Yk].items) {
              var Rk;
              const wk = rk[Yk].items[Qk];
              if (void 0 !== wk.currency && kk[wk.currency] && wk.cost <= kk[wk.currency].amount && (null === (Rk = wk.hidden) || void 0 === Rk || !Rk)) {
                jk = !0;
                break
              }
            }
            if (jk) break
          }
          jk && (dk.current = Ik())
        }
      })), (0, rk.useEffect)((() => () => {
        clearTimeout(dk.current)
      }), [Rk]), !wk || Yk && !Qk ? null : (0, lk.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: jk && !Yk ? null : (0, lk.jsx)(zk, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42221: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Lk,
      g: () => Gk,
      h: () => Ik,
      k: () => bk,
      l: () => Bk,
      p: () => Dk,
      q: () => Ek
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(42216),
      Tk = jk(29),
      ck = jk(4290),
      yk = jk(1612),
      Uk = jk(6423),
      Ak = jk(42229),
      Ck = jk(1413);

    function Ek(kk, Rk) {
      const jk = (0, rk.useRef)(null);
      return (0, rk.useLayoutEffect)((() => (wk.f.set(kk, jk.current, Rk), () => {
        wk.f.set(kk, null)
      })), [kk, Rk]), jk
    }
    const Gk = {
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
      Lk = (0, rk.forwardRef)((function(kk, Rk) {
        let {
          slot: jk,
          canvasZone: Yk = !1,
          lit: wk = !1,
          label: ck,
          className: yk,
          children: Ak,
          ...Ek
        } = kk;
        return (0, rk.useEffect)((() => (Tk.l.EA(Uk.c), () => {
          Tk.l.EA(Uk.c)
        })), []), (0, Ck.jsx)("div", {
          ref: Rk,
          className: Qk()("TouchKeyHit", `TouchSlot${jk}`, yk, {
            CanvasZone: Yk
          }),
          ...Ek,
          children: (0, Ck.jsxs)("div", {
            className: Qk()("TouchKey", {
              Lit: wk,
              Labelled: void 0 !== ck
            }),
            children: [Ak, void 0 !== ck && (0, Ck.jsx)("span", {
              className: "TouchKeyLabel",
              children: ck
            })]
          })
        })
      }));

    function Dk(kk, Rk) {
      (0, rk.useEffect)((() => () => {
        Rk.current && (Rk.current = !1, (0, ck.x)(kk, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function bk(kk) {
      const Rk = Rk => jk => {
        (0, yk.h)(jk.currentTarget, Rk), kk(Rk, jk.nativeEvent)
      };
      return {
        onPointerDown: Rk(!0),
        onPointerUp: Rk(!1),
        onPointerCancel: Rk(!1)
      }
    }

    function Bk(kk, Rk) {
      const jk = (0, rk.useRef)(!1);
      Dk(kk, jk);
      const Yk = (0, rk.useRef)(null),
        Qk = (Rk, rk) => {
          Rk && jk.current && (0, ck.x)(kk, !1, rk), jk.current = Rk, (0, ck.x)(kk, Rk, rk)
        },
        wk = () => {
          jk.current && (Yk.current && (0, yk.h)(Yk.current, !1), Qk(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, rk.useEffect)((() => {
        Rk || wk()
      }), [Rk]);
      const Tk = (0, Ak.b)(wk, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Yk,
        handlers: {
          ...Tk,
          ...bk(Qk)
        }
      }
    }

    function Ik(kk, Rk) {
      return kk.filter((kk => null !== kk)).slice(0, Rk.length).map(((kk, jk) => {
        const Yk = Rk[jk];
        return (0, Ck.jsx)(rk.Fragment, {
          children: kk.render(Yk)
        }, `${kk.id}:${Yk}`)
      }))
    }
  },
  42040: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck,
      e: () => Tk,
      g: () => yk
    });
    var rk = jk(76);
    const Yk = new Set,
      Qk = new Set;

    function wk() {
      for (const kk of Qk) kk()
    }

    function Tk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, rk.useEffect)((() => kk ? function() {
        const kk = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Yk.add(kk), wk(), () => {
          Yk.delete(kk) && wk()
        }
      }(Rk) : void 0), [kk, Rk]), (0, rk.useEffect)((() => {
        kk && wk()
      }), [kk, jk])
    }

    function ck() {
      const kk = [];
      for (const {
          element: jk
        }
        of Yk) {
        var Rk;
        if (null === jk) return {
          anywhere: !0,
          boxes: []
        };
        const rk = null === (Rk = jk.current) || void 0 === Rk ? void 0 : Rk.getBoundingClientRect();
        rk && rk.width > 0 && kk.push(rk)
      }
      return {
        anywhere: !1,
        boxes: kk
      }
    }

    function yk(kk) {
      return Qk.add(kk), () => {
        Qk.delete(kk)
      }
    }
  },
  42229: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(76);
    const Yk = new Set;

    function Qk(kk) {
      const Rk = new Set(Array.from(kk.touches, (kk => kk.identifier)));
      for (const jk of Yk) {
        for (const kk of jk.ids) Rk.has(kk) || jk.ids.delete(kk);
        if (0 === jk.ids.size) {
          Yk.delete(jk);
          jk.pressesOnPointerDown && "touchstart" === kk.type && Array.from(kk.changedTouches).some((kk => kk.target instanceof Node && jk.element.contains(kk.target))) || jk.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Tk of ["touchstart", "touchmove"]) window.addEventListener(Tk, Qk, {
        capture: !0,
        passive: !0
      });

    function wk(kk) {
      let {
        pressesOnPointerDown: Rk = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const jk = (0, rk.useRef)(kk);
      jk.current = kk;
      const Qk = (0, rk.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Rk,
        release: () => {
          jk.current()
        }
      });
      (0, rk.useEffect)((() => {
        const kk = Qk.current;
        return () => {
          Yk.delete(kk), kk.ids.clear()
        }
      }), []);
      const wk = kk => {
        const Rk = Qk.current;
        for (const jk of Array.from(kk.changedTouches)) Rk.ids.delete(jk.identifier);
        0 === Rk.ids.size && Yk.delete(Rk)
      };
      return {
        onTouchStart: kk => {
          const Rk = Qk.current;
          Rk.element = kk.currentTarget;
          for (const jk of Array.from(kk.changedTouches)) jk.target instanceof Node && kk.currentTarget.contains(jk.target) && Rk.ids.add(jk.identifier);
          Rk.ids.size > 0 && Yk.add(Rk)
        },
        onTouchEnd: wk,
        onTouchCancel: wk
      }
    }
  },
  42278: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Bk,
      c: () => bk,
      g: () => Lk,
      i: () => Dk,
      k: () => ck,
      l: () => yk,
      n: () => Uk,
      q: () => Ak,
      r: () => Ik,
      s: () => dk,
      v: () => lk,
      x: () => Ck,
      y: () => Kk
    });
    var rk = jk(76),
      Yk = jk(5015),
      Qk = jk(4435),
      wk = jk(29),
      Tk = jk(6657);
    const ck = 8,
      yk = "InGameHeaderContainer",
      Uk = "TopRightElements",
      Ak = "TopRightAlerts";

    function Ck(kk) {
      const [Rk] = (0, Yk.c)(), [jk, Qk] = (0, rk.useState)(!1);
      return (0, rk.useLayoutEffect)((() => {
        if (!kk) return;
        const Rk = document.querySelector(`.${yk}`),
          jk = document.querySelector(`.${Uk}`),
          rk = () => {
            const rk = kk.getBoundingClientRect(),
              Yk = Rk ? Rk.getBoundingClientRect().right : 0,
              wk = jk ? jk.getBoundingClientRect().left : window.innerWidth,
              Tk = rk.left < Yk + ck,
              yk = rk.right > wk - ck;
            Qk(Tk || yk)
          };
        rk();
        const Yk = new ResizeObserver(rk);
        return Yk.observe(kk), Rk && Yk.observe(Rk), jk && Yk.observe(jk), () => {
          Yk.disconnect()
        }
      }), [kk, Rk]), jk
    }
    const Ek = `.InGameUi .${yk}`,
      Gk = [Ek, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Lk = `.InGameUi .${Uk}`,
      Dk = `${Lk} .${Tk.b}`,
      bk = "cornerPushed",
      Bk = 1e3;

    function Ik(kk, Rk, jk) {
      for (const rk of jk) Rk.includes(rk) || kk.observe(rk);
      for (const rk of Rk) jk.includes(rk) || kk.unobserve(rk);
      return jk
    }

    function dk(kk, Rk) {
      return Sk(kk).some((kk => qk(kk, Rk)))
    }

    function lk(kk, Rk) {
      return Sk(kk).some((kk => {
        var jk;
        return kk.getBoundingClientRect().bottom > Rk.top && 0 !== (null === (jk = kk.closest(`.${Tk.g}-exit`)) || void 0 === jk ? void 0 : jk.getBoundingClientRect().height) && qk(kk, Rk)
      }))
    }

    function Sk(kk) {
      return Array.from(kk.querySelectorAll(`:scope > .${Tk.g} .NotificationToast`))
    }

    function qk(kk, Rk) {
      const jk = kk.getBoundingClientRect(),
        rk = new DOMMatrixReadOnly(getComputedStyle(kk).transform).m41;
      return jk.width > 0 && Rk.left < jk.right - rk + ck && Rk.right > jk.left - rk - ck
    }
    const nk = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Kk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
        jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Yk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Tk, yk] = (0, rk.useState)(nk), Uk = (0, rk.useRef)(null);
      return (0, rk.useLayoutEffect)((() => {
        if (!kk) return;
        const rk = new ResizeObserver((() => {
          Sk()
        }));
        rk.observe(kk), Rk && Rk !== kk && rk.observe(Rk);
        let Tk = [],
          Ck = null;

        function bk(kk, Rk, jk) {
          yk((rk => rk.top === kk && rk.bottom === Rk && rk.belowToasts === jk ? rk : {
            top: kk,
            bottom: Rk,
            belowToasts: jk
          }))
        }

        function lk(kk) {
          var jk, rk;
          const Yk = null !== (jk = null === Rk || void 0 === Rk || null === (rk = Rk.offsetParent) || void 0 === rk ? void 0 : rk.getBoundingClientRect().top) && void 0 !== jk ? jk : 0;
          return Math.ceil(kk + ck / 2) - Math.round(Yk)
        }

        function Sk() {
          var Rk;
          const Qk = kk.getBoundingClientRect(),
            wk = Math.ceil(Qk.bottom),
            yk = function() {
              var kk, Rk;
              const jk = Gk.map((kk => document.querySelector(kk))).filter((kk => null !== kk));
              Ck = Yk ? document.querySelector(Dk) : null;
              const Qk = null === (kk = Ck) || void 0 === kk ? void 0 : kk.closest(Lk),
                wk = null === (Rk = Ck) || void 0 === Rk ? void 0 : Rk.closest(`.${Ak}`);
              return Tk = Ik(rk, Tk, Ck && Qk && wk ? [...jk, Ck, Qk, wk] : jk), jk
            }(),
            Uk = function(kk) {
              if (!Ck) return null;
              const Rk = Ck.getBoundingClientRect();
              return Rk.height <= 0 ? null : dk(Ck, kk) ? lk(Rk.bottom) : null
            }(Qk),
            Bk = yk.filter((kk => {
              const Rk = kk.getBoundingClientRect();
              return Rk.width > 0 && Rk.height > 0 && Qk.left < Rk.right + ck && Qk.right > Rk.left - ck
            }));
          if (0 === Bk.length && !jk) return void bk(null, wk, Uk);
          const Sk = yk.find((kk => kk.matches(Ek)));
          bk(lk(Math.max(null !== (Rk = null === Sk || void 0 === Sk ? void 0 : Sk.getBoundingClientRect().bottom) && void 0 !== Rk ? Rk : 0, ...Bk.map((kk => kk.getBoundingClientRect().bottom)))), wk, Uk)
        }
        Uk.current = Sk;
        const qk = setInterval(Sk, Bk);
        Sk(), window.addEventListener("resize", Sk);
        const nk = (0, wk.p)(Qk.i, Sk);
        return () => {
          Uk.current = null, rk.disconnect(), clearInterval(qk), window.removeEventListener("resize", Sk), nk()
        }
      }), [kk, Rk, jk, Yk]), (0, rk.useLayoutEffect)((() => {
        var kk;
        null === (kk = Uk.current) || void 0 === kk || kk.call(Uk)
      }), [Tk.top, Tk.belowToasts]), Tk
    }
  },
  42260: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Yk,
      h: () => Qk
    });
    var rk = jk(76);

    function Yk(kk) {
      return Tk(kk, ck)
    }

    function Qk(kk) {
      return Tk(kk, yk)
    }

    function wk(kk) {
      return `${Math.floor(kk/60)}:${String(kk%60).padStart(2,"0")}`
    }

    function Tk(kk, Rk) {
      const [, jk] = (0, rk.useState)(null);
      return (0, rk.useEffect)((() => {
        if (0 === kk) return;
        const rk = window.setInterval((() => {
          const rk = Rk(kk);
          jk((Rk => (null === Rk || void 0 === Rk ? void 0 : Rk.endsAt) === kk && Rk.value === rk ? Rk : {
            endsAt: kk,
            value: rk
          }))
        }), 250);
        return () => {
          window.clearInterval(rk)
        }
      }), [kk, Rk]), Rk(kk)
    }

    function ck(kk) {
      return (kk - performance.now()) / 1e3
    }

    function yk(kk) {
      return Math.max(0, Math.ceil(ck(kk)))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);