export const id = 30;
export const ids = [30];
export const modules = {
  43062: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      f: () => ck,
      g: () => Kk,
      h: () => yk,
      k: () => uk,
      m: () => Ak,
      p: () => xk
    });
    var Xk = Ck(40088),
      Sk = Ck(4791),
      Tk = Ck(4796),
      wk = Ck(13606),
      ik = Ck(1994),
      Gk = Ck(7345),
      Vk = Ck(62),
      Yk = Ck(83),
      dk = Ck(1402);

    function uk() {
      var kk;
      return (0, ik.i)(Sk.e, (0, Sk.x)()), (0, dk.jsx)(dk.Fragment, {
        children: null === (kk = (0, Sk.x)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function Kk(kk) {
      var ek;
      let {
        show: Ck
      } = kk;
      (0, ik.i)(Sk.e, (0, Sk.x)());
      const Gk = null === (ek = (0, Sk.x)()) || void 0 === ek ? void 0 : ek.menu;
      return (0, Vk.useEffect)((() => {
        var kk;
        Ck || (null === Gk || void 0 === Gk || null === (kk = Gk.onClose) || void 0 === kk || kk.call(Gk), (0, Tk.n)())
      }), [Ck, Gk]), (0, Vk.useEffect)((() => Ck ? (0, wk.f)(Tk.s, Tk.e) : void 0), [Ck]), (0, dk.jsx)(Xk.d, {
        showing: Ck,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gk || void 0 === Gk ? void 0 : Gk.content
      })
    }
    const Qk = new Map;

    function Jk(kk) {
      let ek = Qk.get(kk);
      return ek || (ek = new Gk.d, Qk.set(kk, ek)), ek
    }

    function Pk(kk) {
      let {
        placement: ek = "bottom"
      } = kk;
      const Ck = (0, Vk.useRef)(null);
      return (0, Vk.useLayoutEffect)((() => Jk(ek).claim(Ck.current)), [ek]), (0, dk.jsx)("div", {
        ref: Ck,
        id: `clientGameHud-${ek}`,
        style: {
          display: "contents"
        }
      })
    }

    function xk(kk) {
      return (0, Gk.f)(Jk(kk))
    }

    function ck(kk) {
      let {
        children: ek,
        placement: Ck = "bottom"
      } = kk;
      const Xk = xk(Ck);
      return Xk ? (0, Yk.createPortal)(ek, Xk) : null
    }
    const Ak = new Gk.d;

    function yk() {
      const kk = (0, Gk.f)(Ak);
      return (0, dk.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, dk.jsx)(Pk, {
          placement: "topCentre"
        })
      })
    }
  },
  42977: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ak,
      f: () => nk,
      g: () => fk,
      j: () => lk,
      m: () => pk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(5620),
      ik = Ck(447),
      Gk = Ck(4762),
      Vk = Ck(7110),
      Yk = Ck(26),
      dk = Ck(2792),
      uk = Ck(34),
      Kk = Ck(2816),
      Qk = Ck(21),
      Jk = Ck(2725),
      Pk = Ck(1935),
      xk = Ck(13780),
      ck = Ck(2748),
      Ak = Ck(1510),
      yk = Ck(42985),
      Uk = Ck(1402);
    const Rk = 7e3;

    function lk() {
      const {
        loadingOverlayVisible: kk,
        menuStack: ek
      } = (0, Qk.r)(["loadingOverlayVisible", "menuStack"]), Ck = (0, Vk.c)();
      return kk || ek.length > 0 || Ck
    }

    function pk(kk, ek, Ck) {
      const Sk = (0, Xk.useRef)(Ck);
      Sk.current = Ck;
      const Tk = (0, Xk.useRef)({
        card: kk,
        ms: 0
      });
      (0, Xk.useEffect)((() => {
        if (ek || null === kk) return;
        Tk.current.card !== kk && (Tk.current = {
          card: kk,
          ms: 0
        });
        const Ck = Tk.current,
          Xk = performance.now(),
          wk = setTimeout((() => {
            Sk.current()
          }), Rk - Ck.ms);
        return () => {
          clearTimeout(wk), Ck.ms += performance.now() - Xk
        }
      }), [ek, kk])
    }
    const nk = (0, Xk.memo)((function() {
      const {
        isTouchScreen: kk
      } = (0, Qk.r)(["isTouchScreen"]), ek = (0, Pk.y)();
      (0, wk.d)();
      const Ck = (0, Gk.i)("showBasicMovementControls"),
        [Sk, Vk] = (0, Xk.useState)("movement"),
        dk = "movement" === Sk,
        Kk = ek && !1 !== Ck;
      (0, Xk.useEffect)((() => {
        "padActions" !== Sk || Kk || Vk("done")
      }), [Sk, Kk]);
      const Jk = lk();
      pk("done" === Sk ? null : Sk, Jk, (() => {
        Vk("movement" === Sk && (0, Pk.m)() ? "padActions" : "done")
      }));
      const xk = uk.f.getItem(ik.gc) > 2,
        ck = (!kk || ek) && dk && !1 !== Ck,
        Ak = "padActions" === Sk && Kk,
        Rk = (0, Xk.useRef)(null);
      (0, yk.f)(!xk && !Jk && ck, Rk), (0, yk.f)(!xk && !Jk && Ak);
      const nk = !xk && ck;
      return (0, Xk.useEffect)((() => {
        nk && !Jk && Yk.k.Xd("controlsTutorialShown", "movement")
      }), [nk, Jk]), xk ? (0, Uk.jsx)(qk, {
        showingMovementControls: !1
      }) : (0, Uk.jsxs)(Uk.Fragment, {
        children: [ck ? (0, Uk.jsxs)("div", {
          ref: Rk,
          className: Tk()("ControlsTutorialDiv", {
            Covered: Jk
          }),
          children: [(0, Uk.jsx)(fk, {}), (0, Uk.jsx)(ak, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Uk.jsx)(ak, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Ak && (0, Uk.jsx)(Zk, {
          covered: Jk
        }), (0, Uk.jsx)(qk, {
          showingMovementControls: "done" !== Sk
        })]
      })
    }));

    function fk() {
      const kk = (0, Pk.y)();
      return (0, Uk.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Uk.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), kk && (0, Uk.jsx)(Jk.c, {
          noaAction: "forward"
        }), !kk && (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Uk.jsx)(Jk.c, {
              noaAction: "forward"
            })
          }), (0, Uk.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Uk.jsx)(Jk.c, {
              noaAction: "left"
            }), (0, Uk.jsx)(Jk.c, {
              noaAction: "backward"
            }), (0, Uk.jsx)(Jk.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Zk(kk) {
      let {
        covered: ek
      } = kk;
      const {
        t: Ck
      } = (0, Ak.D)(), Xk = (0, Gk.i)("useInventory");
      return (0, Uk.jsxs)("div", {
        className: Tk()("ControlsTutorialDiv", {
          Covered: ek
        }),
        children: [(0, Uk.jsx)(ak, {
          header: Ck("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Uk.jsx)(ak, {
          header: Ck("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Xk && (0, Uk.jsx)(ak, {
          header: Ck("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Uk.jsx)(ak, {
          header: Ck("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function ak(kk) {
      let {
        header: ek,
        noaAction: Ck
      } = kk;
      return (0, Uk.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Uk.jsx)("div", {
          className: "KeyHeader",
          children: ek
        }), (0, Uk.jsx)(Jk.c, {
          noaAction: Ck
        })]
      })
    }

    function qk(kk) {
      let {
        showingMovementControls: ek
      } = kk;
      const {
        isTouchScreen: Ck
      } = (0, Qk.r)(["isTouchScreen"]), Sk = (0, Pk.y)(), Tk = (0, ck.e)("OpenShop"), [wk, ik] = (0, Xk.useState)(!1), Vk = `SeenShopControls|${(0,Kk.h)("connectedGame",(kk=>kk.gameNameWithVariation))}`, Jk = () => (!(0, Pk.m)() || null !== (0, xk.e)("OpenShop")) && !uk.f.getItem(Vk) && dk.c.get("shopInfo") && !ek, Ak = () => (ik(!0), uk.f.setItem(Vk, !0), (0, Pk.m)() || Yk.k.Xd("showShopTouchTutorial"), setTimeout((() => {
        ik(!1)
      }), 7e3));
      (0, Xk.useEffect)((() => {
        let kk;
        const ek = Yk.k.subscribe("showShopTutorial", (() => {
          Jk() && (kk = Ak())
        }));
        return () => {
          clearTimeout(kk), Yk.k.unsubscribe(ek)
        }
      }), [ek]);
      const yk = (0, Xk.useRef)();
      return (0, Gk.g)("currencyAmounts", (kk => {
        if (Jk()) {
          let Ck = !1;
          const Xk = dk.c.get("shopInfo");
          for (const Sk in Xk) {
            for (const Tk in Xk[Sk].items) {
              var ek;
              const wk = Xk[Sk].items[Tk];
              if (void 0 !== wk.currency && kk[wk.currency] && wk.cost <= kk[wk.currency].amount && (null === (ek = wk.hidden) || void 0 === ek || !ek)) {
                Ck = !0;
                break
              }
            }
            if (Ck) break
          }
          Ck && (yk.current = Ak())
        }
      })), (0, Xk.useEffect)((() => () => {
        clearTimeout(yk.current)
      }), [ek]), !wk || Sk && !Tk ? null : (0, Uk.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Ck && !Sk ? null : (0, Uk.jsx)(ak, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  43051: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      f: () => Qk,
      h: () => Ak,
      i: () => xk,
      m: () => ck,
      n: () => Pk,
      r: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(43048),
      ik = Ck(26),
      Gk = Ck(4737),
      Vk = Ck(1588),
      Yk = Ck(7059),
      dk = Ck(43054),
      uk = Ck(1402);

    function Kk(kk, ek) {
      const Ck = (0, Xk.useRef)(null);
      return (0, Xk.useLayoutEffect)((() => (wk.l.set(kk, Ck.current, ek), () => {
        wk.l.set(kk, null)
      })), [kk, ek]), Ck
    }
    const Qk = {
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
      Jk = (0, Xk.forwardRef)((function(kk, ek) {
        let {
          slot: Ck,
          canvasZone: Sk = !1,
          lit: wk = !1,
          label: Gk,
          className: Vk,
          children: dk,
          ...Kk
        } = kk;
        return (0, Xk.useEffect)((() => (ik.k.Xd(Yk.b), Yk.r)), []), (0, uk.jsx)("div", {
          ref: ek,
          className: Tk()("TouchKeyHit", `TouchSlot${Ck}`, Vk, {
            CanvasZone: Sk
          }),
          ...Kk,
          children: (0, uk.jsxs)("div", {
            className: Tk()("TouchKey", {
              Lit: wk,
              Labelled: void 0 !== Gk
            }),
            children: [dk, void 0 !== Gk && (0, uk.jsx)("span", {
              className: "TouchKeyLabel",
              children: Gk
            })]
          })
        })
      }));

    function Pk(kk, ek) {
      (0, Xk.useEffect)((() => () => {
        ek.current && (ek.current = !1, (0, Gk.s)(kk, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function xk(kk) {
      const ek = ek => Ck => {
        (0, Vk.h)(Ck.currentTarget, ek), kk(ek, Ck.nativeEvent)
      };
      return {
        onPointerDown: ek(!0),
        onPointerUp: ek(!1),
        onPointerCancel: ek(!1)
      }
    }

    function ck(kk, ek) {
      const Ck = (0, Xk.useRef)(!1);
      Pk(kk, Ck);
      const Sk = (0, Xk.useRef)(null),
        Tk = (ek, Xk) => {
          ek && Ck.current && (0, Gk.s)(kk, !1, Xk), Ck.current = ek, (0, Gk.s)(kk, ek, Xk)
        },
        wk = () => {
          Ck.current && (Sk.current && (0, Vk.h)(Sk.current, !1), Tk(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Xk.useEffect)((() => {
        ek || wk()
      }), [ek]);
      const ik = (0, dk.e)(wk, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Sk,
        handlers: {
          ...ik,
          ...xk(Tk)
        }
      }
    }

    function Ak(kk, ek) {
      return kk.filter((kk => null !== kk)).slice(0, ek.length).map(((kk, Ck) => {
        const Sk = ek[Ck];
        return (0, uk.jsx)(Xk.Fragment, {
          children: kk.render(Sk)
        }, `${kk.id}:${Sk}`)
      }))
    }
  },
  40088: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk
    });
    var Xk = Ck(7716),
      Sk = Ck(7706);

    function Tk(kk) {
      let {
        children: ek,
        showing: Ck,
        globallyUniqueKey: Tk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: ik = !0,
        keepsMovement: Gk = !1
      } = kk;
      return (0, Sk.e)(!0, Ck, Tk, Gk), (0, Xk.e)(ik, Ck), Ck || wk ? ek : null
    }
  },
  42985: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      f: () => ik,
      h: () => Vk
    });
    var Xk = Ck(62);
    const Sk = new Set,
      Tk = new Set;

    function wk() {
      for (const kk of Tk) kk()
    }

    function ik(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Xk.useEffect)((() => kk ? function() {
        const kk = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Sk.add(kk), wk(), () => {
          Sk.delete(kk) && wk()
        }
      }(ek) : void 0), [kk, ek]), (0, Xk.useEffect)((() => {
        kk && wk()
      }), [kk, Ck])
    }

    function Gk() {
      const kk = [];
      for (const {
          element: Ck
        }
        of Sk) {
        var ek;
        if (null === Ck) return {
          anywhere: !0,
          boxes: []
        };
        const Xk = null === (ek = Ck.current) || void 0 === ek ? void 0 : ek.getBoundingClientRect();
        Xk && Xk.width > 0 && kk.push(Xk)
      }
      return {
        anywhere: !1,
        boxes: kk
      }
    }

    function Vk(kk) {
      return Tk.add(kk), () => {
        Tk.delete(kk)
      }
    }
  },
  43054: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(62);
    const Sk = new Set;

    function Tk(kk) {
      const ek = new Set(Array.from(kk.touches, (kk => kk.identifier)));
      for (const Ck of Sk) {
        for (const kk of Ck.ids) ek.has(kk) || Ck.ids.delete(kk);
        if (0 === Ck.ids.size) {
          Sk.delete(Ck);
          Ck.pressesOnPointerDown && "touchstart" === kk.type && Array.from(kk.changedTouches).some((kk => kk.target instanceof Node && Ck.element.contains(kk.target))) || Ck.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const ik of ["touchstart", "touchmove"]) window.addEventListener(ik, Tk, {
        capture: !0,
        passive: !0
      });

    function wk(kk) {
      let {
        pressesOnPointerDown: ek = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ck = (0, Xk.useRef)(kk);
      Ck.current = kk;
      const Tk = (0, Xk.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: ek,
        release: () => {
          Ck.current()
        }
      });
      (0, Xk.useEffect)((() => {
        const kk = Tk.current;
        return () => {
          Sk.delete(kk), kk.ids.clear()
        }
      }), []);
      const wk = kk => {
        const ek = Tk.current;
        for (const Ck of Array.from(kk.changedTouches)) ek.ids.delete(Ck.identifier);
        0 === ek.ids.size && Sk.delete(ek)
      };
      return {
        onTouchStart: kk => {
          const ek = Tk.current;
          ek.element = kk.currentTarget;
          for (const Ck of Array.from(kk.changedTouches)) Ck.target instanceof Node && kk.currentTarget.contains(Ck.target) && ek.ids.add(Ck.identifier);
          ek.ids.size > 0 && Sk.add(ek)
        },
        onTouchEnd: wk,
        onTouchCancel: wk
      }
    }
  },
  43072: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      e: () => Sk,
      g: () => Tk
    });
    var Xk = Ck(62);

    function Sk(kk) {
      return ik(kk, Gk)
    }

    function Tk(kk) {
      return ik(kk, Vk)
    }

    function wk(kk) {
      return `${Math.floor(kk/60)}:${String(kk%60).padStart(2,"0")}`
    }

    function ik(kk, ek) {
      const [, Ck] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        if (0 === kk) return;
        const Xk = window.setInterval((() => {
          const Xk = ek(kk);
          Ck((ek => (null === ek || void 0 === ek ? void 0 : ek.endsAt) === kk && ek.value === Xk ? ek : {
            endsAt: kk,
            value: Xk
          }))
        }), 250);
        return () => {
          window.clearInterval(Xk)
        }
      }), [kk, ek]), ek(kk)
    }

    function Gk(kk) {
      return (kk - performance.now()) / 1e3
    }

    function Vk(kk) {
      return Math.max(0, Math.ceil(Gk(kk)))
    }
  },
  13780: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      f: () => Gk,
      h: () => ik
    });
    Ck(26);
    var Xk = Ck(2754),
      Sk = Ck(1954),
      Tk = Ck(1935);
    const wk = kk => {
        var ek, Ck;
        return (0, Tk.m)() && null !== (ek = null === (Ck = (0, Sk.e)()) || void 0 === Ck ? void 0 : Ck.getGlyphForNoaAction(kk)) && void 0 !== ek ? ek : null
      },
      ik = "controllerGlyph:",
      Gk = kk => kk.startsWith(ik);
    Tk.c, Xk.f, Xk.c
  },
  13606: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => Sk
    });
    let Xk = null;
    const Sk = function(kk) {
        const ek = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Xk = ek, () => {
          Xk === ek && (Xk = null)
        }
      },
      Tk = () => {
        var kk;
        return null !== (kk = Xk) && void 0 !== kk && kk.canCycle() ? Xk.cycle : null
      }
  },
  66840: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => NC
    });
    const Xk = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Sk = Ck(62),
      Tk = Ck(4791),
      wk = Ck(1363),
      ik = Ck.n(wk),
      Gk = Ck(21),
      Vk = Ck(1935),
      Yk = Ck(34),
      dk = Ck(1510),
      uk = Ck(42977),
      Kk = Ck(1994),
      Qk = Ck(26);
    var Jk = Ck(66847),
      Pk = Ck(66855);
    const xk = 2 * Math.PI * 17;

    function ck(kk, ek, Ck) {
      const {
        santaMarketMinX: Xk,
        santaMarketMinZ: Sk,
        santaMarketSize: Tk
      } = kk;
      return (0, Pk.d)(ek, Ck, {
        mapMinX: Xk,
        mapMaxX: Xk + Tk,
        mapMinZ: Sk,
        mapMaxZ: Sk + Tk
      })
    }

    function Ak(kk) {
      const ek = 100 / 3;
      return [kk % 3 * ek, Math.floor(kk / 3) * ek]
    }

    function yk(kk, ek, Ck) {
      return function(kk, ek, Ck, Xk, Sk) {
        const Tk = Ck / 3,
          wk = kk => Math.min(2, Math.max(0, Math.floor(kk / Tk)));
        return 3 * wk(Sk - ek) + 2 - wk(Xk - kk)
      }(kk.santaMarketMinX, kk.santaMarketMinZ, kk.santaMarketSize, ek, Ck)
    }
    const Uk = "secretSantaDistrictEntered",
      Rk = "data-here";
    class lk {
      constructor() {
        this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
      }
      reset() {
        this.here = -1, this.bannerAt = [], this.setBanner(null)
      }
      unbind() {
        this.drawnHere = -1, this.drawnCell = null
      }
      getBanner() {
        return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
      }
      update(kk, ek, Ck, Xk, Sk) {
        const Tk = performance.now(),
          wk = 100 / kk.santaMarketSize,
          ik = 4 + .008 * Math.min(1e3, Tk - this.lastAt),
          Gk = Math.hypot(ek - this.lastLeft, Ck - this.lastTop) > ik * wk;
        this.lastLeft = ek, this.lastTop = Ck, this.lastAt = Tk;
        const Vk = Gk ? -1 : this.here,
          Yk = function(kk, ek, Ck, Xk, Sk) {
            if (kk >= 0) {
              const ek = 100 / 3,
                [Tk, wk] = Ak(kk);
              if (Ck >= Tk - Sk && Ck <= Tk + ek + Sk && Xk >= wk - Sk && Xk <= wk + ek + Sk) return kk
            }
            return ek
          }(Vk, Xk, ek, Ck, 1.5 * wk);
        if (Yk !== this.here) {
          var dk, uk, Kk;
          this.here = Yk;
          const ek = kk.santaMarketDistricts[Yk];
          Vk >= 0 && Tk - (null !== (dk = this.bannerAt[Yk]) && void 0 !== dk ? dk : -1 / 0) >= 8e3 ? (this.bannerAt[Yk] = Tk, this.bannerSeq++, this.setBanner({
            key: ek,
            seq: this.bannerSeq,
            at: Tk
          })) : (null !== (uk = null === (Kk = this.getBanner()) || void 0 === Kk ? void 0 : Kk.key) && void 0 !== uk ? uk : ek) !== ek && this.setBanner(null)
        }
        var Qk, Jk;
        this.here !== this.drawnHere && (null === (Qk = this.drawnCell) || void 0 === Qk || Qk.removeAttribute(Rk), this.drawnCell = Sk.querySelector(`[data-district="${this.here}"]`), null === (Jk = this.drawnCell) || void 0 === Jk || Jk.setAttribute(Rk, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(kk) {
        null === kk && null === this.banner || (this.banner = kk, Qk.k.Xd(Uk, kk))
      }
    }

    function pk(kk, ek) {
      if (!kk || "none" === kk.santaHintState || null === kk.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === kk.santaHintState) return {
        kind: "lost"
      };
      var Ck;
      if (null !== kk.santaHintScarf) return {
        kind: "look",
        scarf: kk.santaHintScarf,
        hat: null !== (Ck = kk.santaHintHat) && void 0 !== Ck ? Ck : null
      };
      const Xk = null === ek || void 0 === ek ? void 0 : ek.santaMarketDistricts[kk.santaHintDistrict];
      return Xk ? {
        kind: "district",
        district: Xk
      } : {
        kind: "hunting"
      }
    }
    const nk = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift",
        naughty: "ban"
      },
      fk = ["blend", "clues", "bells", "tree", "coal"],
      Zk = "secretSantaGiftedTipNext";
    const ak = "secretSantaTipChanged";
    class qk {
      constructor() {
        this.shown = null, this.count = 0, this.jS = null, this.hideTimer = null
      }
      Rd(kk) {
        this.clearTimers(), this.jS = setTimeout((() => {
          var ek;
          this.jS = null;
          const {
            tip: Ck,
            next: Xk
          } = function(kk, ek) {
            if ("caught" === kk || "coaled" === kk) return {
              tip: kk,
              next: ek
            };
            const Ck = ek % fk.length;
            return {
              tip: fk[Ck],
              next: Ck + 1
            }
          }(kk, null !== (ek = Yk.f.getItem(Zk)) && void 0 !== ek ? ek : 0);
          "gifted" === kk && Yk.f.setItem(Zk, Xk), this.showNow({
            tip: Ck,
            id: ++this.count
          })
        }), 700)
      }
      show(kk) {
        this.clearTimers(), this.showNow({
          tip: kk,
          id: ++this.count
        })
      }
      showNaughty(kk, ek) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: pk(kk, ek)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(kk) {
        this.set(kk), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(kk) {
        kk !== this.shown && (this.shown = kk, Qk.k.Xd(ak, kk))
      }
      clearTimers() {
        this.jS && (clearTimeout(this.jS), this.jS = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class bk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = kk, this.minSpanMs = ek, this.element = null, this.animation = null
      }
      bind(kk, ek, Ck) {
        this.element = kk, this.run(ek, Ck)
      }
      run(kk) {
        var ek;
        let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (ek = this.animation) || void 0 === ek || ek.cancel(), this.animation = null, !this.element || null === kk) return;
        const Xk = Math.max(1, Ck, this.minSpanMs),
          Sk = Xk - Ck,
          Tk = kk => Math.max(0, Math.min(1, kk / Xk));
        this.animation = this.element.animate([this.at(Tk(Math.max(0, kk) + Sk)), this.at(Tk(Sk))], {
          duration: Math.max(1, kk),
          fill: "forwards"
        })
      }
    }

    function rk() {
      return new bk((kk => ({
        opacity: .5 + .5 * kk
      })), 5e3)
    }
    class Mk {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(kk, ek, Ck) {
        var Xk, Sk;
        this.forgetOldRoundTrips(kk);
        const Tk = kk - this.lastPressAt;
        if (this.lastPressAt = kk, Tk < this.quietMs() || this.awaitingTimedOut(kk) || "idle" !== this.state || Ck || kk < this.cooldownUntil || null === ek) return 0;
        const wk = Math.max(0, ek.awaySpeed) * ((null !== (Xk = this.averageRoundTrip) && void 0 !== Xk ? Xk : 300) / 1e3);
        return ek.distance + wk > 5 ? 0 : (this.state = "predicted", this.predictedAt = kk, 500 + (null !== (Sk = this.averageRoundTrip) && void 0 !== Sk ? Sk : 0))
      }
      Rd(kk, ek, Ck) {
        const Xk = ek > 0 || !Ck,
          Sk = "predicted" === this.state;
        return Ck && (this.cooldownUntil = kk + 1e3), Xk && Sk ? this.learnRoundTrip(kk, kk - this.predictedAt) : Xk && this.awaitingTimedOut(kk) && (this.timedOutPressAt = null), ek > 0 ? (this.state = "confirmed", Sk ? null : {
          kind: "start",
          ms: ek
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Ck
        })
      }
      expired(kk) {
        var ek;
        return !("predicted" !== this.state || kk - this.predictedAt < 1200 + (null !== (ek = this.averageRoundTrip) && void 0 !== ek ? ek : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(kk, kk - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var kk;
        const ek = this.recentRoundTrips.reduce(((kk, ek) => {
          let {
            ms: Ck
          } = ek;
          return Math.max(kk, Ck)
        }), null !== (kk = this.averageRoundTrip) && void 0 !== kk ? kk : 0);
        return Math.max(300, ek > 0 ? 1.5 * ek + 300 : 1e3)
      }
      awaitingTimedOut(kk) {
        return null !== this.timedOutPressAt && kk - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(kk) {
        for (; this.recentRoundTrips.length > 0 && kk - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(kk, ek) {
        const Ck = Math.min(2e3, Math.max(0, ek));
        this.averageRoundTrip = null === this.averageRoundTrip ? Ck : this.averageRoundTrip + .3 * (Ck - this.averageRoundTrip), this.recentRoundTrips.push({
          at: kk,
          ms: Ck
        })
      }
    }
    const jk = "secretSantaHudChanged",
      Lk = "SecretSantaHudShown",
      zk = "SecretSantaMatchOrFinish",
      hk = "SecretSantaNaughtyLock",
      Dk = ["Wrapping", "Naughty", "Cancelled"],
      Ek = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0,
        rush: !1,
        rushBannerAt: 0
      };
    class sk {
      constructor(kk) {
        this.onWrapStart = kk, this.view = Ek, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new bk((kk => ({
          strokeDashoffset: 1 - kk
        }))), this.targetGlow = rk(), this.circleFade = rk(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Mk, this.district = new lk, this.tips = new qk, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = kk => {
          this.map = kk, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = kk => {
          this.arrow = kk, this.drawnArrow = ""
        }, this.bindCountdown = kk => {
          this.countdown.bind(kk, this.hintMsLeft())
        }, this.bindTargetGlow = kk => {
          this.targetGlow.bind(kk, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = kk => {
          this.circleFade.bind(kk, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = kk => {
          var ek;
          this.stopRing(), this.ring = kk, this.ringFill = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.querySelector(".SecretSantaRingFill")) && void 0 !== ek ? ek : null;
          const Ck = this.view.naughtyEndsAt - performance.now();
          kk && Ck > 0 && this.runRing("Naughty", Ck)
        }, this.bindFlash = kk => {
          var ek;
          null === (ek = this.flashAnimation) || void 0 === ek || ek.cancel(), this.flashAnimation = null, this.flash = kk
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(kk) {
        this.district.reset(), this.tips.clear(), this.Xd({
          ...this.view,
          market: kk,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(kk) {
        kk !== this.view.bells && this.Xd({
          ...this.view,
          bells: kk
        })
      }
      receiveHint(kk) {
        const ek = this.view.hint,
          Ck = Ik(this.view.nextHintAt, performance.now() + kk.santaHintNextInMs, 1e3),
          Xk = Ck > this.view.nextHintAt,
          Sk = !ek || ek.santaHintContract !== kk.santaHintContract || ek.santaHintDistrict !== kk.santaHintDistrict || ek.santaHintCircleX !== kk.santaHintCircleX || ek.santaHintCircleZ !== kk.santaHintCircleZ,
          Tk = "hunting" === kk.santaHintState && (Xk || Sk) ? this.view.pulse + 1 : this.view.pulse;
        Tk !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Xd({
          ...this.view,
          hint: kk,
          nextHintAt: Ck,
          pulse: Tk
        }), this.restartCountdown()
      }
      receiveStatus(kk) {
        var ek, Ck;
        const Xk = performance.now(),
          Sk = Ik(this.view.endsAt, Xk + kk.santaStatusMsLeft),
          Tk = kk.santaStatusNaughtyMs > 0 ? Ik(this.view.naughtyEndsAt, Xk + kk.santaStatusNaughtyMs) : 0,
          wk = 0 !== Tk && 0 === this.view.naughtyEndsAt,
          ik = null !== (ek = kk.santaStatusTreeLitInMs) && void 0 !== ek ? ek : null,
          Gk = null === ik ? 0 : Ik(this.view.treeLitAt, Xk + ik),
          Vk = !0 === kk.santaStatusRush,
          Yk = Vk && 0 === this.view.rushBannerAt ? Xk : this.view.rushBannerAt;
        this.Xd({
          ...this.view,
          status: kk,
          endsAt: Sk,
          naughtyEndsAt: Tk,
          treeLitAt: Gk,
          rush: Vk,
          rushBannerAt: Yk,
          shown: kk.santaStatusMsLeft > 0
        }), this.scheduleEnd(Sk - Xk), wk ? (this.runRing("Naughty", kk.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === Tk && null !== (Ck = this.ring) && void 0 !== Ck && Ck.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(kk, ek) {
        if (!this.view.shown) return;
        const Ck = this.wrap.press(kk, ek, this.view.naughtyEndsAt > kk);
        Ck > 0 && this.startWrapRing(Math.max(1, Ck - (performance.now() - kk)))
      }
      receiveWrap(kk, ek) {
        const Ck = this.wrap.Rd(performance.now(), kk, ek);
        "start" === (null === Ck || void 0 === Ck ? void 0 : Ck.kind) ? this.startWrapRing(Ck.ms): "end" === (null === Ck || void 0 === Ck ? void 0 : Ck.kind) && this.endWrapRing(Ck.done)
      }
      snowBlink() {
        var kk, ek, Ck;
        null === (kk = this.flashAnimation) || void 0 === kk || kk.cancel();
        this.flashAnimation = null !== (ek = null === (Ck = this.flash) || void 0 === Ck ? void 0 : Ck.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== ek ? ek : null
      }
      frame(kk, ek) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Ck,
          hint: Xk
        } = this.view;
        if (!this.view.shown || !Ck || !ek || !this.arrow || !this.map) return;
        const [Sk, Tk] = ck(Ck, ek[0], ek[2]), wk = Math.min(100, Math.max(0, Sk)), ik = Math.min(100, Math.max(0, Tk)), Gk = Math.min(95, Math.max(5, wk)), Vk = Math.min(95, Math.max(5, ik)), Yk = Math.round(180 * function(kk) {
          return kk - Jk.f
        }(kk) / Math.PI), dk = `${Gk.toFixed(1)}% ${Vk.toFixed(1)}% ${Yk}`;
        dk !== this.drawnArrow && (this.drawnArrow = dk, this.arrow.style.left = `${Gk.toFixed(1)}%`, this.arrow.style.top = `${Vk.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Yk}deg)`), this.district.update(Ck, wk, ik, yk(Ck, ek[0], ek[2]), this.map);
        const uk = "hunting" === (null === Xk || void 0 === Xk ? void 0 : Xk.santaHintState) ? Xk : null,
          Kk = null !== uk && function(kk, ek) {
            let [Ck, , Xk] = ek;
            const {
              santaHintCircleX: Sk,
              santaHintCircleZ: Tk,
              santaHintCircleR: wk
            } = kk;
            return null !== Sk && null !== Tk && wk > 0 && Math.hypot(Ck - Sk, Xk - Tk) <= wk
          }(uk, ek);
        Kk !== this.drawnInCircle && (this.drawnInCircle = Kk, this.map.toggleAttribute("data-in-circle", Kk))
      }
      dispose() {
        var kk;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(zk), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (kk = this.flashAnimation) || void 0 === kk || kk.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Lk, hk), this.view = Ek
      }
      Xd(kk) {
        this.view = kk, document.body.classList.toggle(Lk, kk.shown), document.body.classList.toggle(hk, kk.shown && 0 !== kk.naughtyEndsAt), kk.shown && (this.clearFinishEnd(), document.body.classList.add(zk)), Qk.k.Xd(jk, kk, !0)
      }
      scheduleEnd(kk) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Xd({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(zk)
          }), 13e3)
        }), kk)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var kk;
        return "hunting" === (null === (kk = this.view.hint) || void 0 === kk ? void 0 : kk.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const kk = this.hintMsLeft();
        this.countdown.run(kk), this.targetGlow.run(kk, this.targetFadeMs()), this.circleFade.run(kk, this.targetFadeMs())
      }
      runRing(kk, ek) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(kk);
        const [Ck, Xk] = "Wrapping" === kk ? [xk, 0] : [0, xk], Sk = [{
          strokeDashoffset: Ck
        }, {
          strokeDashoffset: Xk
        }], Tk = this.ringFill.animate(Sk, {
          duration: ek,
          fill: "forwards"
        });
        this.ringAnimation = Tk, "Naughty" === kk && (Tk.onfinish = () => {
          this.ringAnimation === Tk && this.stopRing()
        })
      }
      startWrapRing(kk) {
        this.runRing("Wrapping", kk), this.onWrapStart()
      }
      endWrapRing(kk) {
        const ek = this.ring;
        if (null === ek || void 0 === ek || !ek.classList.contains("Wrapping")) return;
        var Ck, Xk;
        kk ? null === (Ck = this.ringAnimation) || void 0 === Ck || Ck.finish() : null === (Xk = this.ringAnimation) || void 0 === Xk || Xk.pause();
        ek.classList.toggle("Cancelled", !kk);
        const Sk = ek.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: kk ? 1.6 : .8
        }], {
          duration: kk ? 350 : 300,
          easing: kk ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Sk, Sk.onfinish = () => {
          this.ringEndAnimation === Sk && this.stopRing()
        }
      }
      stopRing() {
        var kk, ek, Ck;
        null === (kk = this.ringAnimation) || void 0 === kk || kk.cancel(), null === (ek = this.ringEndAnimation) || void 0 === ek || ek.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Ck = this.ring) || void 0 === Ck || Ck.classList.remove(...Dk)
      }
    }

    function Ik(kk, ek) {
      return 0 === kk || ek - kk > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? ek : Math.min(kk, ek)
    }
    var tk = Ck(1402);
    const Wk = "secretSantaControlsShown",
      Hk = (0, Sk.memo)((function(kk) {
        let {
          controller: ek
        } = kk;
        const {
          isTouchScreen: Ck
        } = (0, Gk.r)(["isTouchScreen"]), Xk = (0, Vk.y)(), {
          t: Tk
        } = (0, dk.D)(), wk = (0, Kk.i)(jk, ek.getView()).shown, Qk = (0, uk.j)(), [Jk] = (0, Sk.useState)((() => {
          var kk;
          return null !== (kk = Yk.f.getItem(Wk)) && void 0 !== kk ? kk : 0
        })), [Pk, xk] = (0, Sk.useState)(Jk >= 2), [ck, Ak] = (0, Sk.useState)(!1), yk = (0, Sk.useRef)(!1), Uk = Ck && !Xk, Rk = !Pk && ck && wk && !Uk;
        return (0, Sk.useEffect)((() => {
          if (!wk || ck || Pk) return;
          const kk = setTimeout((() => {
            Ak(!0)
          }), 16500);
          return () => {
            clearTimeout(kk)
          }
        }), [wk, ck, Pk]), (0, Sk.useEffect)((() => {
          !Rk || Qk || yk.current || (yk.current = !0, Yk.f.setItem(Wk, Jk + 1))
        }), [Rk, Qk, Jk]), (0, Sk.useEffect)((() => {
          !Pk && ck && wk && Uk && (ek.tips.show("give"), Yk.f.setItem(Wk, Jk + 1), xk(!0))
        }), [Pk, ck, wk, Uk, ek, Jk]), (0, uk.m)(Rk ? "secretSanta" : null, Qk, (() => {
          xk(!0)
        })), Rk ? (0, tk.jsxs)("div", {
          className: ik()("ControlsTutorialDiv", {
            Covered: Qk
          }),
          children: [(0, tk.jsx)(uk.g, {}), (0, tk.jsx)(uk.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, tk.jsx)(uk.c, {
            header: Tk("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Xk && (0, tk.jsx)(uk.c, {
            header: Tk("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var vk = Ck(83),
      mk = Ck(1917),
      Ok = Ck(43051),
      gk = Ck(7059);

    function Nk() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Bk = (0, Sk.memo)((function(kk) {
      let {
        controller: ek,
        aim: Ck
      } = kk;
      const Xk = (0, Kk.i)(jk, ek.getView()).shown,
        {
          clientEscMenuOptions: Tk
        } = (0, Gk.r)(["clientEscMenuOptions"]),
        wk = Tk.touchActionButtons ? Ok.f.Context : Ok.f.Primary,
        [ik, Vk] = (0, Sk.useState)(Nk);
      return (0, Kk.h)(gk.b, (() => {
        Vk(Nk())
      })), Xk && null !== ik && void 0 !== ik && ik.isConnected ? (0, vk.createPortal)((0, tk.jsx)(Fk, {
        aim: Ck,
        slot: wk
      }, wk), ik) : null
    }));

    function Fk(kk) {
      let {
        aim: ek,
        slot: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)();
      return (0, tk.jsx)(Ok.b, {
        ref: ek.bindKey,
        slot: Ck,
        className: "SecretSantaGiveKey",
        label: Xk("secretSantaHud:giveKey"),
        ...(0, Ok.i)((kk => {
          kk && ek.press()
        })),
        children: (0, tk.jsx)(mk.c, {
          name: "gift"
        })
      })
    }
    var ke = Ck(900);

    function ee(kk, ek, Ck) {
      const Xk = Ck[0] - kk[0],
        Sk = Ck[2] - kk[2],
        Tk = Math.hypot(ek[0], ek[2]);
      let wk = kk[1];
      const ik = Tk > 0 ? (Xk * ek[0] + Sk * ek[2]) / Tk : 0;
      ik > 0 && (wk += ek[1] / Tk * ik), wk = Math.max(Ck[1], Math.min(Ck[1] + 1.8, wk));
      const Gk = [Xk, wk - kk[1], Sk],
        Vk = Math.hypot(Gk[0], Gk[1], Gk[2]),
        Yk = Math.hypot(ek[0], ek[1], ek[2]);
      if (0 === Vk || 0 === Yk) return 0;
      const dk = (Gk[0] * ek[0] + Gk[1] * ek[1] + Gk[2] * ek[2]) / (Vk * Yk);
      return 180 * Math.acos(Math.max(-1, Math.min(1, dk))) / Math.PI
    }
    const Ce = [1, .82, .3],
      Xe = ke.k.AK * ke.k.playerEyeToHeightRatio;
    class Se {
      constructor(kk, ek) {
        this.api = kk, this.give = ek, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = kk => {
          this.key = kk, this.shownCheckedAt = -1 / 0, kk || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(kk, ek, Ck) {
        this.refreshShown();
        const Xk = this.shown && ek && !Ck ? this.nK(kk, ek) : null;
        this.setPicked(Xk), null !== Xk && this.drawRing(Xk)
      }
      press() {
        const kk = performance.now();
        null === this.picked || kk - this.lastSentAt < 300 || (this.lastSentAt = kk, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const kk = performance.now();
        if (kk - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = kk;
          const ek = this.key;
          this.setShown(null !== ek && null !== ek.offsetParent && "visible" === getComputedStyle(ek).visibility)
        }
      }
      setShown(kk) {
        kk !== this.shown && (this.shown = kk, document.body.classList.toggle("SecretSantaGiveKeyOn", kk))
      }
      nK(kk, ek) {
        const {
          api: Ck,
          drawn: Xk,
          eye: Sk
        } = this;
        return Sk[0] = ek[0], Sk[1] = ek[1] + Xe, Sk[2] = ek[2], this.candidates.length = 0, Ck.forEachEntity((Tk => {
            if (Ck.isLocalPlayer(Tk) || !Ck.isEntityInteractable(Tk) || !Ck.isEntityDrawn(Tk) || !Ck.readDrawnPosition(Tk, Xk)) return;
            const wk = Math.hypot(Xk[0] - ek[0], Xk[1] - ek[1], Xk[2] - ek[2]);
            if (wk > 5 || ee(Sk, kk.cameraDirection, Xk) > 90) return;
            const ik = this.feet[this.candidates.length] ??= [0, 0, 0];
            ik[0] = Xk[0], ik[1] = Xk[1], ik[2] = Xk[2], this.candidates.push({
              id: Tk,
              feet: ik,
              distance: wk
            })
          })),
          function(kk, ek, Ck, Xk) {
            var Sk, Tk;
            let wk = null,
              ik = 1 / 0;
            for (const Gk of Ck) {
              const Ck = ee(kk, ek, Gk.feet);
              Ck > 20 || (Ck < ik || Ck === ik && null !== wk && Gk.distance < wk.distance) && Xk(Gk) && (wk = Gk, ik = Ck)
            }
            return null !== (Sk = null === (Tk = wk) || void 0 === Tk ? void 0 : Tk.id) && void 0 !== Sk ? Sk : null
          }(kk.cameraPosition, kk.cameraDirection, this.candidates, (kk => this.canSee(Sk, kk.feet)))
      }
      canSee(kk, ek) {
        const {
          api: Ck
        } = this, Xk = ek[0] - kk[0], Sk = ek[1] + 1.2 - kk[1], Tk = ek[2] - kk[2], wk = Math.ceil(Math.hypot(Xk, Sk, Tk) / .25);
        for (let ik = 1; ik < wk; ik++) {
          const ek = ik / wk;
          if (Ck.isSolidToPlayerBlockId(Ck.getBlockId(Math.floor(kk[0] + Xk * ek), Math.floor(kk[1] + Sk * ek), Math.floor(kk[2] + Tk * ek)))) return !1
        }
        return !0
      }
      setPicked(kk) {
        var ek, Ck;
        kk !== this.picked && (this.picked = kk, null === (ek = this.key) || void 0 === ek || null === (Ck = ek.firstElementChild) || void 0 === Ck || Ck.classList.toggle("Lit", null !== kk), null === kk && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(kk) {
        const {
          anchor: ek
        } = this;
        if (!this.api.readDrawnPosition(kk, ek)) return;
        ek[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const kk = [],
            ek = [];
          for (let Ck = 0; Ck < 40; Ck++) {
            const Xk = Ck / 40 * Math.PI * 2,
              [Sk, Tk] = [Math.cos(Xk), Math.sin(Xk)];
            kk.push(.48 * Sk, 0, .48 * Tk, .66 * Sk, 0, .66 * Tk);
            const [wk, ik] = [2 * Ck, 2 * Ck + 1], [Gk, Vk] = [(Ck + 1) % 40 * 2, (Ck + 1) % 40 * 2 + 1];
            ek.push(wk, ik, Vk, wk, Vk, Gk, wk, Vk, ik, wk, Gk, Vk)
          }
          return {
            positions: kk,
            indices: ek
          }
        }(), {
          rgb: Ce,
          alpha: .9
        }, ek));
        const Ck = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Ck, this.ringScale[2] = Ck, this.api.setGameMesh(this.ring, {
          anchor: ek,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var oe = Ck(43062),
      Te = Ck(7323),
      we = Ck(1411),
      ie = Ck(1579),
      Ge = Ck(43072);
    const Ve = (0, Sk.memo)((function(kk) {
      let {
        controller: ek,
        naughtyEndsAt: Ck
      } = kk;
      return (0, tk.jsxs)("div", {
        ref: ek.bindRing,
        className: "SecretSantaRing",
        children: [(0, tk.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, tk.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, tk.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: xk,
              strokeDashoffset: xk
            }
          })]
        }), Ck > 0 && (0, tk.jsx)(Ye, {
          endsAt: Ck
        })]
      })
    }));

    function Ye(kk) {
      let {
        endsAt: ek
      } = kk;
      const {
        t: Ck
      } = (0, dk.D)(), Xk = (0, Ge.g)(ek);
      return Xk <= 0 ? null : (0, tk.jsxs)(ie.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, tk.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, tk.jsx)(mk.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Ck("secretSantaHud:naughty")]
        }), (0, tk.jsx)("span", {
          children: Ck("secretSantaHud:naughtyWait", {
            seconds: Xk
          })
        })]
      })
    }
    const de = "user-magnifying-glass",
      ue = "eyes",
      Ke = "tree-christmas",
      Qe = {
        gingerbreadLane: "gingerbread-man",
        toyRow: "teddy-bear",
        iceRink: "ice-skate",
        carousel: "horse-saddle",
        greatTree: "tree-christmas",
        cocoaCorner: "mug-hot",
        lanternWalk: "lamp-street",
        marketGate: "archway",
        santasGrotto: "hat-santa"
      };

    function Je(kk) {
      return kk && Qe[kk] || "snowflake"
    }
    const Pe = "SecretSantaDistrictBanner",
      xe = {
        animationDuration: "2200ms"
      },
      ce = (0, Sk.memo)((function(kk) {
        let {
          controller: ek
        } = kk;
        const {
          t: Ck
        } = (0, dk.D)(), Xk = (0, Kk.i)(Uk, ek.district.getBanner()), [Tk, wk] = (0, Sk.useState)(null), Gk = function(kk) {
          const [ek, Ck] = (0, Sk.useState)(-1);
          return (0, Sk.useEffect)((() => {
            if (!kk) return;
            const {
              seq: ek,
              element: Xk
            } = kk, Sk = () => {
              const kk = null === Xk.nextElementSibling;
              return kk && Ck(ek), kk
            };
            if (Sk() || !Xk.parentElement) return;
            const Tk = new MutationObserver((() => {
              Sk() && Tk.disconnect()
            }));
            return Tk.observe(Xk.parentElement, {
              childList: !0
            }), () => {
              Tk.disconnect()
            }
          }), [kk]), ek
        }(Tk);
        return Xk && Xk.seq !== Gk ? (0, tk.jsxs)(ie.e, {
          level: 3,
          surface: "hud",
          className: ik()(Pe, `District-${Xk.key}`),
          style: xe,
          onAnimationEnd: kk => {
            kk.target === kk.currentTarget && wk({
              seq: Xk.seq,
              element: kk.currentTarget
            })
          },
          children: [(0, tk.jsx)(ie.e, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, tk.jsx)(mk.c, {
              name: Je(Xk.key)
            })
          }), Ck(`secretSantaHud:district_${Xk.key}`)]
        }, Xk.seq) : null
      }));
    var Ae = Ck(2816),
      ye = Ck(1566);
    const Ue = "\x01",
      Re = "\x02";

    function le(kk) {
      let {
        scarf: ek,
        className: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)();
      return (0, tk.jsxs)("span", {
        className: ik()("SecretSantaScarf", `Scarf-${ek}`, Ck),
        children: [(0, tk.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Xk(`secretSantaHud:scarfName_${ek}`)]
      })
    }
    const pe = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function ne(kk) {
      let {
        hat: ek,
        className: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)();
      return (0, tk.jsxs)("span", {
        className: ik()("SecretSantaHat", `Hat-${ek}`, Ck),
        children: [(0, tk.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: pe[ek],
          alt: "",
          draggable: !1
        }), Xk(`secretSantaHud:hatName_${ek}`)]
      })
    }

    function fe(kk) {
      let {
        district: ek,
        className: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)();
      return (0, tk.jsxs)("span", {
        className: ik()("SecretSantaDistrictName", void 0 !== ek && `District-${ek}`, Ck),
        children: [(0, tk.jsx)(mk.c, {
          name: Je(ek)
        }), " ", void 0 !== ek ? Xk(`secretSantaHud:district_${ek}`) : "?"]
      })
    }

    function Ze(kk) {
      let {
        scarf: ek,
        hat: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)();
      return (0, tk.jsx)(tk.Fragment, {
        children: ae(Xk("secretSantaHud:lookName", {
          scarf: Ue,
          hat: Re
        }), (0, tk.jsx)(le, {
          scarf: ek
        }), (0, tk.jsx)(ne, {
          hat: Ck
        }))
      })
    }

    function ae(kk) {
      for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
      const Tk = [];
      return kk.split(Ue).forEach(((kk, ek) => {
        ek > 0 && Tk.push(Ck[0]), kk.split(Re).forEach(((kk, ek) => {
          ek > 0 && Tk.push(Ck[1]), Tk.push(kk)
        }))
      })), Tk.map(((kk, ek) => (0, tk.jsx)(Sk.Fragment, {
        children: kk
      }, ek)))
    }
    const qe = {
        circle: {
          icon: de,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: de,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Ke,
          text: "secretSantaHud:targetLit"
        }
      },
      be = (0, Sk.memo)((function(kk) {
        var ek, Ck, Xk;
        let {
          controller: Tk,
          market: wk,
          hint: Gk,
          nextHintAt: Vk,
          pulse: Yk,
          rush: uk
        } = kk;
        const {
          t: Kk
        } = (0, dk.D)(), Qk = (0, Ae.i)("hiddenPlayerNames"), Jk = null !== (ek = null === Gk || void 0 === Gk ? void 0 : Gk.santaHintState) && void 0 !== ek ? ek : "none", Pk = null !== (Ck = null === Gk || void 0 === Gk ? void 0 : Gk.santaHintTargetName) && void 0 !== Ck ? Ck : null, xk = null !== Pk && (0, tk.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, ye.e)(Pk, Qk)
        }), ck = "hunting" === Jk && null !== Gk, Ak = ck && !0 === Gk.santaHintTreeLit, yk = function(kk, ek) {
          const [Ck, Xk] = (0, Sk.useState)(null);
          ek && (null === Ck || void 0 === Ck ? void 0 : Ck.contract) !== kk && Xk({
            contract: kk,
            until: performance.now() + 1e4
          });
          const Tk = (null === Ck || void 0 === Ck ? void 0 : Ck.contract) === kk ? Ck.until : 0,
            wk = (0, Ge.g)(Tk);
          0 !== Tk && 0 === wk && Xk({
            contract: kk,
            until: 0
          });
          return ek && wk > 0
        }(null !== (Xk = null === Gk || void 0 === Gk ? void 0 : Gk.santaHintContract) && void 0 !== Xk ? Xk : 0, ck && Gk.santaHintCircleR > 0 && !Ak && !uk), Uk = ck && !0 === Gk.santaHintCatchUp, Rk = pk(Gk, wk);
        let lk, nk = `${Jk}-${null!==Pk&&void 0!==Pk?Pk:""}`;
        if ("noGiftee" === Rk.kind) lk = Kk("secretSantaHud:finding");
        else if ("lost" === Rk.kind) lk = (0, tk.jsxs)(tk.Fragment, {
          children: [(0, tk.jsx)(mk.c, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", ae(Kk("secretSantaHud:lostLine", {
            name: Ue
          }), xk)]
        });
        else if ("look" === Rk.kind) {
          var fk;
          nk += `-scarf-${Rk.scarf}-${null!==(fk=Rk.hat)&&void 0!==fk?fk:""}`, lk = ae(Kk("secretSantaHud:lookingFor", {
            name: Ue,
            clue: Re
          }), xk, (0, tk.jsx)(Me, {
            scarf: Rk.scarf,
            hat: Rk.hat
          }))
        } else {
          const kk = "district" === Rk.kind ? Rk.district : void 0;
          nk += `-district-${null!==kk&&void 0!==kk?kk:"?"}`, lk = ae(Kk("secretSantaHud:findIn", {
            name: Ue,
            district: Re
          }), xk, (0, tk.jsx)(fe, {
            district: kk,
            className: "SecretSantaClueChip"
          }))
        }
        const [Zk, ak] = (0, Sk.useState)({
          key: nk,
          pulse: Yk
        });
        Zk.key !== nk && ak({
          key: nk,
          pulse: Yk
        });
        const qk = Zk.key === nk && Yk !== Zk.pulse;
        return (0, tk.jsxs)(ie.e, {
          level: 3,
          surface: "hud",
          className: ik()("SecretSantaTarget", `State-${Jk}`),
          children: [lk, "hunting" === Jk && (0, tk.jsxs)(tk.Fragment, {
            children: [(0, tk.jsx)(re, {
              controller: Tk,
              nextHintAt: Vk,
              note: Ak ? "lit" : yk ? Uk ? "catchUp" : "circle" : null
            }), qk && (0, tk.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Yk)]
          })]
        }, nk)
      }));

    function re(kk) {
      let {
        controller: ek,
        nextHintAt: Ck,
        note: Xk
      } = kk;
      const {
        t: Tk
      } = (0, dk.D)(), wk = (0, Ge.g)(Ck), [ik, Gk] = (0, Sk.useState)(null), [Vk, Yk] = (0, Sk.useState)(null);
      (0, Sk.useLayoutEffect)((() => {
        if (!ik) return;
        const kk = () => {
          const kk = ik.offsetWidth,
            ek = ik.offsetHeight;
          Yk((Ck => Ck && Ck.width === kk && Ck.height === ek ? Ck : {
            width: kk,
            height: ek
          }))
        };
        kk();
        const ek = new ResizeObserver(kk);
        return ek.observe(ik), () => {
          ek.disconnect()
        }
      }), [ik]);
      return (0, tk.jsxs)(tk.Fragment, {
        children: [(0, tk.jsx)("div", {
          ref: Gk,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Vk && Vk.width > 8 && Vk.height > 8 && (0, tk.jsx)("svg", {
            viewBox: `0 0 ${Vk.width} ${Vk.height}`,
            children: (0, tk.jsx)("path", {
              ref: ek.bindCountdown,
              d: `M${Vk.width/2} 2H${Vk.width-2}V${Vk.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Xk ? (0, tk.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, tk.jsx)(mk.c, {
            name: "arrows-rotate"
          }), " ", Tk("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, wk)
          })]
        }) : (0, tk.jsx)(je, {
          kind: Xk
        }, Xk)]
      })
    }

    function Me(kk) {
      let {
        scarf: ek,
        hat: Ck
      } = kk;
      return (0, tk.jsxs)(tk.Fragment, {
        children: [(0, tk.jsx)(le, {
          scarf: ek,
          className: "SecretSantaClueChip"
        }), null !== Ck && (0, tk.jsxs)(tk.Fragment, {
          children: [(0, tk.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, tk.jsx)(ne, {
            hat: Ck,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function je(kk) {
      let {
        kind: ek
      } = kk;
      const {
        t: Ck
      } = (0, dk.D)(), {
        icon: Xk,
        text: Sk
      } = qe[ek];
      return (0, tk.jsxs)("div", {
        className: ik()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${ek}`),
        children: [(0, tk.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, tk.jsx)(mk.c, {
            name: Xk
          })
        }), " ", Ck(Sk)]
      })
    }
    const Le = "SecretSantaTip",
      ze = (0, Sk.memo)((function(kk) {
        let {
          controller: ek
        } = kk;
        const {
          t: Ck
        } = (0, dk.D)(), Xk = (0, Kk.i)(ak, ek.tips.getShown());
        return Xk ? (0, tk.jsxs)(ie.e, {
          level: 3,
          surface: "panel",
          className: ik()(Le, {
            Naughty: "naughty" === Xk.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, tk.jsx)(ie.e, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, tk.jsx)(mk.c, {
              name: nk[Xk.tip]
            })
          }), (0, tk.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === Xk.tip ? (0, tk.jsxs)(tk.Fragment, {
              children: [(0, tk.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: Ck("secretSantaHud:naughty")
              }), (0, tk.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, tk.jsx)(he, {
                  clue: Xk.clue
                })
              }), (0, tk.jsx)("span", {
                className: "SecretSantaTipRule",
                children: Ck("secretSantaHud:naughtyRule")
              })]
            }) : (0, tk.jsxs)(tk.Fragment, {
              children: [(0, tk.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, tk.jsx)(mk.c, {
                  name: "lightbulb"
                }), " ", Ck("secretSantaHud:tipTitle")]
              }), (0, tk.jsx)("span", {
                className: "SecretSantaTipLine",
                children: Ck(`secretSantaHud:tip_${Xk.tip}`)
              })]
            })
          })]
        }, Xk.id) : null
      }));

    function he(kk) {
      let {
        clue: ek
      } = kk;
      const {
        t: Ck
      } = (0, dk.D)();
      switch (ek.kind) {
        case "look":
          return (0, tk.jsx)(tk.Fragment, {
            children: ae(Ck("secretSantaHud:naughtyLook", {
              clue: Ue
            }), null === ek.hat ? (0, tk.jsx)(le, {
              scarf: ek.scarf
            }) : (0, tk.jsx)(Ze, {
              scarf: ek.scarf,
              hat: ek.hat
            }))
          });
        case "district":
          return (0, tk.jsx)(tk.Fragment, {
            children: ae(Ck("secretSantaHud:naughtyDistrict", {
              district: Ue
            }), (0, tk.jsx)(fe, {
              district: ek.district
            }))
          });
        case "hunting":
          return (0, tk.jsx)(tk.Fragment, {
            children: Ck("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, tk.jsx)(tk.Fragment, {
            children: Ck("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, tk.jsx)(tk.Fragment, {
            children: Ck("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return ek
      }
    }
    var De = Ck(2725);
    const Ee = "SecretSantaNextStep",
      se = (0, Sk.memo)((function(kk) {
        let {
          controller: ek
        } = kk;
        const {
          status: Ck,
          hint: Xk,
          market: Sk,
          bells: Tk
        } = (0, Kk.i)(jk, ek.getView()), wk = function(kk, ek, Ck, Xk) {
          if (!0 !== (null === kk || void 0 === kk ? void 0 : kk.santaStatusFirstMatch)) return null;
          if (0 !== Xk) return {
            kind: "santaClose"
          };
          if ("lost" === (null === ek || void 0 === ek ? void 0 : ek.santaHintState)) return {
            kind: "lost"
          };
          if (!ek || "hunting" !== ek.santaHintState || null === ek.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== ek.santaHintScarf) return {
            kind: "look",
            scarf: ek.santaHintScarf
          };
          const Sk = null === Ck || void 0 === Ck ? void 0 : Ck.santaMarketDistricts[ek.santaHintDistrict];
          return Sk ? {
            kind: "district",
            district: Sk
          } : {
            kind: "blend"
          }
        }(Ck, Xk, Sk, Tk);
        return wk ? (0, tk.jsxs)(ie.e, {
          level: 3,
          surface: "hud",
          className: ik()(Ee, {
            Danger: "santaClose" === wk.kind
          }),
          children: [(0, tk.jsx)(mk.c, {
            name: "santaClose" === wk.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, tk.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, tk.jsx)(Ie, {
              step: wk
            })
          })]
        }) : null
      }));

    function Ie(kk) {
      let {
        step: ek
      } = kk;
      const {
        t: Ck
      } = (0, dk.D)(), {
        isTouchScreen: Xk
      } = (0, Gk.r)(["isTouchScreen"]), Sk = (0, Vk.y)();
      switch (ek.kind) {
        case "santaClose":
          return (0, tk.jsx)(tk.Fragment, {
            children: Ck("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, tk.jsx)(tk.Fragment, {
            children: Ck("secretSantaHud:stepLost")
          });
        case "district":
          return (0, tk.jsx)(tk.Fragment, {
            children: ae(Ck("secretSantaHud:stepDistrict", {
              district: Ue
            }), (0, tk.jsxs)("span", {
              className: ik()("SecretSantaDistrictName", `District-${ek.district}`),
              children: [(0, tk.jsx)(mk.c, {
                name: Je(ek.district)
              }), " ", Ck(`secretSantaHud:district_${ek.district}`)]
            }))
          });
        case "look":
          return Xk && !Sk ? (0, tk.jsx)(tk.Fragment, {
            children: ae(Ck("secretSantaHud:stepLookTouch", {
              clue: Ue,
              give: Ck("secretSantaHud:giveKey")
            }), (0, tk.jsx)(le, {
              scarf: ek.scarf
            }))
          }) : (0, tk.jsx)(tk.Fragment, {
            children: ae(Ck("secretSantaHud:stepLookKey", {
              clue: Ue,
              key: Re
            }), (0, tk.jsx)(le, {
              scarf: ek.scarf
            }), (0, tk.jsx)(De.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, tk.jsx)(tk.Fragment, {
            children: Ck("secretSantaHud:stepBlend")
          });
        default:
          return ek
      }
    }
    const te = "SecretSantaRushBanner",
      We = {
        animationDuration: "4500ms"
      },
      He = (0, Sk.memo)((function(kk) {
        let {
          shownAt: ek
        } = kk;
        const {
          t: Ck
        } = (0, dk.D)(), Xk = (0, Ge.g)(0 === ek ? 0 : ek + 4500);
        return 0 === ek || 0 === Xk ? null : (0, tk.jsxs)(ie.e, {
          level: 3,
          className: te,
          style: We,
          children: [(0, tk.jsx)(ie.e, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, tk.jsx)(mk.c, {
              name: "bells"
            })
          }), (0, tk.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, tk.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Ck("secretSantaHud:rushTitle")
            }), (0, tk.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Ck("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function ve(kk) {
      let {
        litAt: ek,
        hunters: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)(), Sk = (0, Ge.g)(ek);
      return (0, tk.jsxs)("span", {
        className: ik()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Sk <= 0
        }),
        children: [(0, tk.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, tk.jsx)(mk.c, {
            name: Ke
          })
        }), " ", Sk > 0 ? Xk("secretSantaHud:treeLightsOn", {
          seconds: Sk
        }) : Xk(Ck > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function me(kk) {
      let {
        on: ek
      } = kk;
      return (0, tk.jsx)("span", {
        className: ik()("SecretSantaTreeLightString", {
          On: ek
        }),
        "aria-hidden": "true"
      })
    }
    const Oe = (0, Sk.memo)((function(kk) {
      var ek, Ck;
      let {
        controller: Sk,
        market: Tk,
        hint: wk,
        pulse: Gk,
        treeLightsOn: Vk,
        santaDistricts: Yk
      } = kk;
      const {
        t: uk
      } = (0, dk.D)(), Kk = null !== (ek = null === wk || void 0 === wk ? void 0 : wk.santaHintState) && void 0 !== ek ? ek : "none", Qk = "hunting" === Kk && wk ? wk.santaHintDistrict : -1, Jk = null !== (Ck = null === Tk || void 0 === Tk ? void 0 : Tk.santaMarketDistricts) && void 0 !== Ck ? Ck : Xk, Pk = "hunting" === Kk && Tk && wk ? function(kk, ek) {
        const {
          santaHintCircleX: Ck,
          santaHintCircleZ: Xk,
          santaHintCircleR: Sk,
          santaHintContract: Tk
        } = ek;
        if (null === Ck || null === Xk || Sk <= 0) return null;
        const [wk, ik] = ck(kk, Ck, Xk), Gk = 200 * Sk / kk.santaMarketSize, Vk = Ne(wk), Yk = Math.sqrt(Math.max(0, (Gk / 2) ** 2 - (Vk - wk) ** 2)), dk = Ne(ik - Yk >= 9 ? ik - Yk : ik + Yk);
        return {
          left: wk,
          top: ik,
          size: Gk,
          contract: Tk,
          badgeLeft: Vk,
          badgeTop: dk
        }
      }(Tk, wk) : null;
      return (0, tk.jsxs)(ie.e, {
        level: 3,
        ref: Sk.bindMap,
        className: ik()("SecretSantaMinimap", `State-${Kk}`, {
          WithCircle: null !== Pk
        }),
        children: [(0, tk.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, tk.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Jk.map(((kk, ek) => (0, tk.jsxs)("div", {
            className: ik()("SecretSantaDistrict", `District-${kk}`, {
              Target: ek === Qk
            }),
            "data-district": ek,
            children: [(0, tk.jsx)(ie.e, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, tk.jsx)(mk.c, {
                name: Je(kk)
              })
            }), (0, tk.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: uk(`secretSantaHud:district_${kk}`)
            }), "greatTree" === kk && (0, tk.jsx)(me, {
              on: Vk
            })]
          }, kk)))
        }), Qk >= 0 && (0, tk.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: ge(Qk),
          children: [(0, tk.jsx)("div", {
            ref: Sk.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, tk.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Gk)]
        }), Yk.map((kk => (0, tk.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: ge(kk),
          "aria-label": uk("secretSantaHud:santaArea"),
          children: (0, tk.jsx)(ie.e, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, tk.jsx)(mk.c, {
              name: ue
            })
          })
        }, kk))), Pk && (0, tk.jsxs)("div", {
          ref: Sk.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, tk.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Pk.left}%`,
              top: `${Pk.top}%`,
              width: `${Pk.size}%`,
              height: `${Pk.size}%`
            }
          }, Pk.contract), (0, tk.jsx)(ie.e, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Pk.badgeLeft}%`,
              top: `${Pk.badgeTop}%`
            },
            children: (0, tk.jsx)(mk.c, {
              name: de
            })
          }, `badge-${Pk.contract}`)]
        }), (0, tk.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, tk.jsx)("div", {
            ref: Sk.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, tk.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, tk.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, tk.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, tk.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Kk && (0, tk.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, tk.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, tk.jsx)(mk.c, {
              name: "snowflake"
            })
          }), (0, tk.jsx)("span", {
            className: "SmallTextBold",
            children: uk("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function ge(kk) {
      const [ek, Ck] = Ak(kk);
      return {
        left: `${ek}%`,
        top: `${Ck}%`
      }
    }

    function Ne(kk) {
      return Math.min(91, Math.max(9, kk))
    }

    function Be(kk) {
      let {
        bells: ek
      } = kk;
      return (0, tk.jsx)("div", {
        className: ik()("SecretSantaFrost", `Bells-${ek}`),
        "aria-hidden": "true",
        children: (0, tk.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Fe(kk) {
      let {
        bells: ek
      } = kk;
      const {
        t: Ck
      } = (0, dk.D)();
      return (0, tk.jsxs)("span", {
        className: ik()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${ek}`),
        children: [(0, tk.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, tk.jsx)(mk.c, {
            name: "bell"
          })
        }), " ", Ck(2 === ek ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const kC = [],
      eC = [Pe, te, Le, Ee];

    function CC(kk) {
      var ek, Ck;
      let {
        controller: Xk
      } = kk;
      const Sk = (0, Kk.i)(jk, Xk.getView());
      return (0, tk.jsxs)(tk.Fragment, {
        children: [Sk.shown && (0, tk.jsx)(Be, {
          bells: Sk.bells
        }), (0, tk.jsx)("div", {
          ref: Xk.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, tk.jsx)(Ve, {
          controller: Xk,
          naughtyEndsAt: Sk.naughtyEndsAt
        }), Sk.shown && (0, tk.jsxs)(tk.Fragment, {
          children: [(0, tk.jsx)(iC, {
            controller: Xk,
            status: Sk.status,
            endsAt: Sk.endsAt,
            bells: Sk.bells,
            treeLitAt: Sk.treeLitAt,
            rush: Sk.rush,
            rushBannerAt: Sk.rushBannerAt
          }), (0, tk.jsx)(XC, {
            controller: Xk,
            market: Sk.market,
            hint: Sk.hint,
            pulse: Sk.pulse,
            treeLightsOn: 0 !== Sk.treeLitAt,
            rush: Sk.rush,
            santaDistricts: null !== (ek = null === (Ck = Sk.status) || void 0 === Ck ? void 0 : Ck.santaStatusSantaDistricts) && void 0 !== ek ? ek : kC
          }), (0, tk.jsx)(oe.f, {
            children: (0, tk.jsx)(be, {
              controller: Xk,
              market: Sk.market,
              hint: Sk.hint,
              nextHintAt: Sk.nextHintAt,
              pulse: Sk.pulse,
              rush: Sk.rush
            })
          })]
        })]
      })
    }

    function XC(kk) {
      let {
        controller: ek,
        market: Ck,
        hint: Xk,
        pulse: Tk,
        treeLightsOn: wk,
        rush: Gk,
        santaDistricts: Vk
      } = kk;
      const {
        t: Yk
      } = (0, dk.D)(), [uk, Kk] = (0, Sk.useState)(null);
      (0, gk.v)(uk, SC);
      const Qk = Gk ? Vk : kC;
      return (0, tk.jsx)("div", {
        ref: Kk,
        className: ik()("SecretSantaMapPanel", {
          WithLegendRoom: Gk
        }),
        children: (0, tk.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, tk.jsx)(Oe, {
            controller: ek,
            market: Ck,
            hint: Xk,
            pulse: Tk,
            treeLightsOn: wk,
            santaDistricts: Qk
          }), Gk && (0, tk.jsxs)(ie.e, {
            level: 3,
            surface: "hud",
            className: ik()("SecretSantaMapLegend", {
              Empty: 0 === Qk.length
            }),
            children: [(0, tk.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, tk.jsx)(mk.c, {
                name: ue
              })
            }), (0, tk.jsx)("span", {
              children: Yk("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function SC(kk) {
      const ek = () => {
        const ek = kk.getBoundingClientRect();
        let Ck = 0;
        for (const kk of wC()) kk.left < ek.right && kk.right > ek.left && (Ck = Math.max(Ck, kk.bottom));
        const Xk = (0, gk.o)(ek.left, ek.right, Ck);
        oC(kk, "--ss-map-top", Ck + 6), oC(kk, "--ss-map-bottom", null === Xk ? null : (0, gk.j)(kk) - Xk + 6)
      };
      ek();
      const Ck = TC(ek);
      return {
        layout: ek,
        clear: () => {
          Ck(), kk.style.removeProperty("--ss-map-top"), kk.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function oC(kk, ek, Ck) {
      const Xk = null === Ck ? "" : `${Math.ceil(Ck)}px`;
      kk.style.getPropertyValue(ek) !== Xk && kk.style.setProperty(ek, Xk)
    }

    function TC(kk) {
      const ek = document.querySelector(`.${Te.x}`),
        Ck = new ResizeObserver(kk);
      for (const Tk of [document.querySelector(Te.v), ek]) Tk && Ck.observe(Tk);
      const Xk = new MutationObserver(kk),
        Sk = null === ek || void 0 === ek ? void 0 : ek.querySelector(".TopRightElementsRight");
      return Sk && Xk.observe(Sk, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Ck.disconnect(), Xk.disconnect()
      }
    }

    function wC() {
      const kk = `.${Te.x}`,
        ek = document.querySelectorAll(`${Te.v}, ${kk} .TopRightIcon, ${kk} .CondensedSocialBarInner`);
      return Array.from(ek, (kk => kk.getBoundingClientRect())).filter((kk => kk.width > 0 && kk.height > 0))
    }
    const iC = (0, Sk.memo)((function(kk) {
      let {
        controller: ek,
        status: Ck,
        endsAt: Xk,
        bells: Tk,
        treeLitAt: wk,
        rush: ik,
        rushBannerAt: Gk
      } = kk;
      const {
        t: Vk
      } = (0, dk.D)(), [Yk, uk] = (0, Sk.useState)(null);
      return function(kk) {
        (0, Sk.useLayoutEffect)((() => {
          if (!kk) return;
          const ek = document.documentElement;
          let Ck = 0,
            Xk = window.innerWidth;
          const Sk = () => {
              kk.style.removeProperty("top");
              const Xk = wC(),
                Sk = Array.from(kk.children).filter((kk => kk instanceof HTMLElement && !eC.some((ek => kk.classList.contains(ek))))),
                Tk = kk.getBoundingClientRect(),
                wk = kk => {
                  const ek = Tk.left + kk.offsetLeft,
                    Ck = Tk.top + kk.offsetTop;
                  return {
                    left: ek,
                    right: ek + kk.offsetWidth,
                    top: Ck,
                    bottom: Ck + kk.offsetHeight
                  }
                },
                ik = Sk.map(wk);
              let Gk = 0;
              for (let kk = 0; kk < Xk.length; kk++) {
                let kk = Gk;
                for (const ek of ik)
                  for (const Ck of Xk) {
                    ek.left < Ck.right + Te.r && ek.right > Ck.left - Te.r && ek.top + Gk < Ck.bottom + 4 && ek.bottom + Gk > Ck.top && (kk = Math.max(kk, Math.ceil(Ck.bottom + 4 - ek.top)))
                  }
                if (kk === Gk) break;
                Gk = kk
              }
              Gk > 0 && (kk.style.top = `${kk.getBoundingClientRect().top+Gk}px`);
              const Vk = kk.querySelector(`:scope > .${Ee}`),
                Yk = Math.max(0, ...[...ik, ...Vk ? [wk(Vk)] : []].map((kk => kk.bottom - Tk.top)));
              (0, we.o)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Ck = Math.max(Ck, Math.ceil(kk.getBoundingClientRect().top + Yk)), ek.style.setProperty("--ss-top-bar-bottom", `${Ck}px`))
            },
            Tk = () => {
              window.innerWidth !== Xk && (Xk = window.innerWidth, Ck = 0), Sk()
            };
          Sk();
          const wk = new ResizeObserver(Sk);
          wk.observe(kk);
          const ik = TC(Sk),
            Gk = new MutationObserver((kk => {
              kk.some((kk => {
                const ek = kk.target instanceof Element ? kk.target : kk.target.parentElement;
                return !(null !== ek && void 0 !== ek && ek.closest(".SecretSantaClock"))
              })) && Sk()
            }));
          Gk.observe(kk, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Vk = new MutationObserver((kk => {
              kk.some((kk => kk.target instanceof Element && kk.target.classList.contains("Chat"))) && Sk()
            })),
            Yk = document.querySelector(".TopLeftElements");
          return Yk && Vk.observe(Yk, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Tk), () => {
            wk.disconnect(), ik(), Gk.disconnect(), Vk.disconnect(), window.removeEventListener("resize", Tk), ek.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [kk])
      }(Yk), (0, tk.jsxs)("div", {
        ref: uk,
        className: "SecretSantaTop",
        children: [(0, tk.jsxs)(ie.e, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, tk.jsx)(GC, {
            endsAt: Xk,
            rush: ik
          }), Ck && (0, tk.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, tk.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, tk.jsx)(mk.c, {
                name: "star"
              }), " ", Ck.santaStatusPoints]
            }, Ck.santaStatusPoints), (0, tk.jsx)("span", {
              className: "SecretSantaRank",
              children: Vk("secretSantaHud:rank", {
                rank: Ck.santaStatusRank,
                players: Ck.santaStatusPlayers
              })
            })]
          })]
        }), Ck && (0, tk.jsx)(VC, {
          status: Ck,
          bells: Tk,
          treeLitAt: wk
        }), (0, tk.jsx)(se, {
          controller: ek
        }), (0, tk.jsx)(ce, {
          controller: ek
        }), (0, tk.jsx)(He, {
          shownAt: Gk
        }), (0, tk.jsx)(ze, {
          controller: ek
        })]
      })
    }));

    function GC(kk) {
      let {
        endsAt: ek,
        rush: Ck
      } = kk;
      const Xk = (0, Ge.g)(ek);
      return 0 === ek ? (0, tk.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, tk.jsxs)("span", {
        className: ik()("SecretSantaClock", {
          Rush: Ck,
          Urgent: Xk <= 30
        }),
        children: [(0, tk.jsx)(mk.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, tk.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Ge.c)(Xk)
        }, Ck ? Xk : void 0)]
      })
    }
    const VC = (0, Sk.memo)((function(kk) {
      let {
        status: ek,
        bells: Ck,
        treeLitAt: Xk
      } = kk;
      const {
        t: Sk
      } = (0, dk.D)(), Tk = Math.min(2, Math.max(0, ek.santaStatusHunters)), wk = ek.santaStatusScarf, ik = (0, tk.jsx)(Ze, {
        scarf: wk,
        hat: ek.santaStatusHat
      });
      let Gk = (0, tk.jsx)("span", {
        children: ae(Sk("secretSantaHud:youWearLook", {
          look: Ue
        }), ik)
      });
      if (ek.santaStatusKnown) {
        const kk = ek.santaStatusHatKnown ? ae(Sk("secretSantaHud:spottedLook", {
          look: Ue
        }), ik) : ae(Sk("secretSantaHud:spottedScarf", {
          scarf: Ue
        }), (0, tk.jsx)(le, {
          scarf: wk
        }));
        Gk = (0, tk.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, tk.jsx)(mk.c, {
            name: "eye"
          }), " ", kk]
        })
      }
      let Vk = null;
      return 0 !== Xk ? Vk = (0, tk.jsx)(ve, {
        litAt: Xk,
        hunters: Tk
      }) : 0 !== Ck ? Vk = (0, tk.jsx)(Fe, {
        bells: Ck
      }) : Tk > 0 && (Vk = (0, tk.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, tk.jsx)(mk.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Sk(1 === Tk ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, tk.jsxs)(ie.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [Vk, Gk]
      }, Tk)
    }));
    var YC = Ck(4162);
    const dC = [226, 36, 52],
      uC = [246, 250, 255],
      KC = [168, 214, 255],
      QC = [24, 24, 28],
      JC = [44, 44, 50],
      PC = [112, 112, 122],
      xC = [255, 112, 36];

    function cC(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [kk[0], kk[1], kk[2], Ck],
        maxColor: [ek[0], ek[1], ek[2], Ck]
      }, {
        timeFraction: 1,
        minColor: [kk[0], kk[1], kk[2], 0],
        maxColor: [ek[0], ek[1], ek[2], 0]
      }]
    }

    function AC(kk, ek, Ck) {
      let [Xk, Sk, Tk] = kk;
      return {
        pos1: [Xk - ek, Sk, Tk - ek],
        pos2: [Xk + ek, Sk + Ck, Tk + ek]
      }
    }

    function yC(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ck = .45 * ek;
      return [{
        texture: "square_particle",
        ...AC(kk, Ck, 1.4 * ek),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * ek,
        maxSize: .34 * ek,
        manualEmitCount: Math.round(26 * ek),
        gravity: [0, .6, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }, {
          timeFraction: 1,
          factor: .2,
          factor2: .3
        }],
        colorGradients: cC(JC, PC, .95),
        hideDist: 48,
        blendMode: YC.c.Standard
      }, {
        texture: "square_particle",
        ...AC(kk, .6 * Ck, 1.2 * ek),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * ek),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [QC[0], QC[1], QC[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [QC[0], QC[1], QC[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: YC.c.Standard
      }, {
        texture: "glint",
        ...AC(kk, .7 * Ck, 1.2 * ek),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * ek),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: cC(xC, dC),
        hideDist: 48,
        blendMode: YC.c.Add
      }]
    }

    function UC(kk, ek) {
      return {
        texture: "glint",
        ...AC(kk, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: ek,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: cC(uC, KC),
        hideDist: 16,
        blendMode: YC.c.Add
      }
    }
    var RC = Ck(116);
    const lC = "harp_pling",
      pC = "cloth1",
      nC = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      fC = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      ZC = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      aC = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      qC = "keysJingle",
      bC = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      rC = [.6, 1.35],
      MC = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function jC(kk, ek) {
      return 1 === ek ? kk : {
        ...kk,
        manualEmitCount: Math.max(1, Math.round(kk.manualEmitCount * ek))
      }
    }
    class LC {
      constructor(kk, ek) {
        this.api = kk, this.localPlayerId = ek, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, RC.isMobile)() ? .6 : 1, kk.preloadSounds([lC, qC, pC])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(kk) {
        const ek = this.hint;
        this.hint = kk, "none" !== kk.santaHintState && (ek && ek.santaHintContract === kk.santaHintContract ? null === ek.santaHintScarf && null !== kk.santaHintScarf ? this.play(fC) : null === ek.santaHintHat && null !== kk.santaHintHat && this.play(ZC) : this.play(nC))
      }
      receiveStatus(kk) {
        (kk.santaStatusKnown && !this.spotted || kk.santaStatusHatKnown && !this.hatSpotted) && this.play(aC), this.spotted = kk.santaStatusKnown, this.hatSpotted = kk.santaStatusHatKnown;
        const ek = !0 === kk.santaStatusRush;
        if (ek !== this.rush) {
          if (this.rush = ek, ek) {
            const [kk, ek] = rC;
            this.api.playSound(this.localPlayerId, qC, kk, ek), this.play(MC)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, pC, .5, 1.2)
      }
      setBells(kk) {
        this.bells = kk;
        const ek = bC[kk],
          [Ck, Xk] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((kk, Sk) => {
          var Tk;
          const [wk, ik] = null !== (Tk = ek[Sk]) && void 0 !== Tk ? Tk : [0, 1], Gk = Math.min(1, wk * Ck), Vk = ik * Xk;
          var Yk;
          (0 === Gk && kk.target > 0 && kk.sound && this.stopLater(kk), kk.target = Gk, Gk > 0 && Vk !== kk.rate) && (kk.rate = Vk, null === (Yk = kk.sound) || void 0 === Yk || Yk.rate(Vk))
        }))
      }
      receiveFx(kk) {
        let {
          santaFxKind: ek,
          santaFxAt: Ck
        } = kk;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === ek) Ck && this.burst(yC(Ck));
          else if ("toTunnel" === ek) this.later(300, (() => {
          const [kk, ek, Ck] = this.ahead();
          this.burst([UC([kk, ek - 1, Ck], 36)])
        }));
        else {
          const [kk, ek, Ck] = this.ahead();
          this.burst(yC([kk, ek - .6, Ck], .8))
        }
      }
      frame(kk) {
        const {
          cameraPosition: ek,
          cameraDirection: Ck
        } = kk;
        this.camera[0] = ek[0], this.camera[1] = ek[1], this.camera[2] = ek[2], this.look[0] = Ck[0], this.look[1] = Ck[1], this.look[2] = Ck[2];
        const Xk = performance.now(),
          Sk = Math.min(.1, (Xk - (this.lastFrameAt || Xk)) / 1e3);
        this.lastFrameAt = Xk;
        for (const wk of this.layers) {
          if (0 === wk.volume && 0 === wk.target && !wk.sound) continue;
          wk.target > 0 && !wk.sound && (wk.sound = this.api.playSound(this.localPlayerId, qC, 0, wk.rate, void 0, !0));
          const kk = (wk.target > wk.volume ? 3 : 1.2) * Sk;
          var Tk;
          if (wk.volume = wk.target > wk.volume ? Math.min(wk.target, wk.volume + kk) : Math.max(wk.target, wk.volume - kk), wk.volume <= 0 && 0 === wk.target) this.silence(wk);
          else null === (Tk = wk.sound) || void 0 === Tk || Tk.setRelativeVolume(wk.volume)
        }
      }
      dispose() {
        for (const kk of this.timers) window.clearTimeout(kk);
        this.timers.clear();
        for (const kk of this.layers) kk.target = 0, this.silence(kk)
      }
      silence(kk) {
        var ek;
        null === (ek = kk.sound) || void 0 === ek || ek.stop(), kk.sound = null, kk.volume = 0
      }
      stopLater(kk) {
        const ek = kk.sound,
          Ck = window.setTimeout((() => {
            this.timers.delete(Ck), kk.sound === ek && 0 === kk.target && this.silence(kk)
          }), kk.volume / 1.2 * 1e3 + 150);
        this.timers.add(Ck)
      }
      ahead() {
        const [kk, ek, Ck] = this.camera, [Xk, Sk, Tk] = this.look;
        return [kk + 1.8 * Xk, ek + 1.8 * Sk - .35, Ck + 1.8 * Tk]
      }
      later(kk, ek) {
        const Ck = window.setTimeout((() => {
          this.timers.delete(Ck), ek()
        }), kk);
        this.timers.add(Ck)
      }
      play(kk) {
        for (const [ek, Ck, Xk] of kk) 0 === ek ? this.api.playSound(this.localPlayerId, lC, Ck, Xk) : this.later(ek, (() => {
          this.api.playSound(this.localPlayerId, lC, Ck, Xk)
        }))
      }
      burst(kk) {
        for (const ek of kk) this.api.playParticleEffect(jC(ek, this.particleShare))
      }
    }
    class zC {
      constructor(kk) {
        this.api = kk, this.wait = null
      }
      Rd(kk) {
        const ek = performance.now();
        this.wait = {
          min: kk.santaFlyoverMin,
          max: kk.santaFlyoverMax,
          start: kk.santaFlyoverStart,
          until: ek + kk.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: ek
        }
      }
      frame(kk) {
        const ek = this.wait;
        if (!ek) return;
        const Ck = performance.now(),
          Xk = Ck - ek.lastFrameAt;
        ek.lastFrameAt = Ck, Ck > ek.until ? this.wait = null : null !== ek.loadedAt ? (ek.settledFrames = Xk <= 60 ? ek.settledFrames + 1 : 0, ek.settledFrames >= 6 && Ck - ek.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : kk && this.isLoaded(ek, kk) && (ek.loadedAt = Ck)
      }
      isLoaded(kk, ek) {
        let {
          min: Ck,
          max: Xk,
          start: Sk
        } = kk;
        if (ek[0] < Ck[0] || ek[0] > Xk[0] || ek[2] < Ck[2] || ek[2] > Xk[2]) return !1;
        const Tk = ke.k.Jd,
          wk = kk => kk.map((kk => Math.floor(kk / Tk))),
          ik = [wk(ek), wk(Sk)],
          [Gk, Vk] = [wk(Ck), wk(Xk)];
        for (let Yk = Gk[0]; Yk <= Vk[0]; Yk++)
          for (let kk = Gk[1]; kk <= Vk[1]; kk++)
            for (let ek = Gk[2]; ek <= Vk[2]; ek++) {
              if (ik.some((Ck => {
                  let [Xk, Sk, Tk] = Ck;
                  return (Yk - Xk) ** 2 + (kk - Sk) ** 2 + (ek - Tk) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Yk * Tk, kk * Tk, ek * Tk)) return !1
            }
        return !0
      }
    }
    var hC = Ck(1635);
    class DC {
      constructor(kk) {
        this.api = kk, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.report()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.report()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.report()
      }
      resend() {
        this.sent = null, this.report()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      report() {
        var kk, ek, Ck;
        const Xk = (0, hC.sb)().gameRender(),
          Sk = null !== (kk = null === Xk || void 0 === Xk ? void 0 : Xk.backing) && void 0 !== kk ? kk : null === Xk || void 0 === Xk ? void 0 : Xk.canvas,
          Tk = null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.width) && void 0 !== ek ? ek : 0,
          wk = null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.height) && void 0 !== Ck ? Ck : 0;
        if (Tk <= 0 || wk <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const ik = window.innerWidth / window.innerHeight,
          Gk = function(kk, ek) {
            const Ck = Math.max(kk, ek);
            return Ck < 1400 ? Math.pow(1400 / Ck, .45) : 1
          }(Tk, wk),
          Vk = this.sent;
        if (Vk && Math.abs(ik / Vk.aspect - 1) < .02 && Math.abs(Gk / Vk.tagScale - 1) < .02) return;
        this.sent = {
          aspect: ik,
          tagScale: Gk
        };
        const Yk = {
          santaViewAspect: ik,
          santaTagScale: Gk
        };
        this.api.sendMessageToServer("secretSantaView", Yk)
      }
    }
    var EC = Ck(66701),
      sC = Ck(66710),
      IC = Ck(4191);
    const tC = [{
        icon: "user-secret",
        title: "secretSantaHud:introHideTitle",
        line: "secretSantaHud:introHide"
      }, {
        icon: "gift",
        title: "secretSantaHud:introFindTitle",
        line: "secretSantaHud:introFind"
      }, {
        icon: "eyes",
        title: "secretSantaHud:introWatchTitle",
        line: "secretSantaHud:introWatch",
        points: 100
      }],
      WC = (0, Sk.memo)((function() {
        const {
          t: kk
        } = (0, dk.D)();
        return (0, tk.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [tC.map((ek => {
            let {
              icon: Ck,
              title: Xk,
              line: Sk,
              points: Tk
            } = ek;
            return (0, tk.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, tk.jsx)(ie.e, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, tk.jsx)(mk.c, {
                  name: Ck
                })
              }), (0, tk.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, tk.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: kk(Xk)
                }), (0, tk.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: kk(Sk, {
                    points: Tk
                  })
                })]
              })]
            }, Xk)
          })), (0, tk.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, tk.jsx)(mk.c, {
              name: "coins",
              fixedWidth: !0
            }), (0, tk.jsx)("span", {
              children: kk("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      HC = "secretSantaIntroShown";
    class vC {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = kk => {
          this.element = kk, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(kk) {
        this.armedUntil = performance.now() + kk + 3e3
      }
      close() {
        const kk = performance.now();
        this.closable(kk) && this.fadeOut(kk, 1)
      }
      frame(kk) {
        const ek = performance.now(),
          Ck = this.snowAlpha(ek);
        if ("off" === this.stage) {
          if (!(Ck >= 1 && (!kk || ek < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", ek)
        }
        const Xk = Math.min(1, (ek - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Ck >= 1) return void this.draw(Xk);
          if (!(ek < this.armedUntil)) return Ck > 0 ? void this.draw(Xk * Ck) : (this.setStage("off", ek), void this.draw(0));
          this.armedUntil = 0, this.startIntro(ek, Xk)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(ek)), this.snowCleared ||= Ck <= 0, !(ek >= this.introUntil || this.snowCleared && Ck > 0)) return void this.draw(Xk);
          this.fadeOut(ek, this.drawn)
        }
        const Sk = this.outFrom * (1 - (ek - this.stageAt) / 200);
        Sk <= 0 && this.setStage("off", ek), this.draw(Math.max(0, Sk))
      }
      closable(kk) {
        return "intro" === this.stage && kk - this.stageAt >= 1e3
      }
      setStage(kk, ek) {
        this.stage = kk, this.stageAt = ek, this.drawClosable(!1)
      }
      startIntro(kk, ek) {
        const Ck = this.introCount();
        Yk.f.setItem(HC, Ck + 1), this.introUntil = kk + (Ck < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", kk), this.stageAt = kk - 300 * ek
      }
      fadeOut(kk, ek) {
        this.outFrom = Math.max(0, ek), this.setStage("out", kk)
      }
      introCount() {
        var kk;
        return null !== (kk = Yk.f.getItem(HC)) && void 0 !== kk ? kk : 0
      }
      snowAlpha(kk) {
        var ek, Ck, Xk, Sk;
        (null === (ek = this.fade) || void 0 === ek || !ek.isConnected) && kk - this.fadeLookedAt >= 250 && (this.fadeLookedAt = kk, this.fade = document.querySelector(`[${IC.c}]`));
        const Tk = null === (Ck = this.fade) || void 0 === Ck ? void 0 : Ck.style;
        if (!Tk || "none" === Tk.display) return 0;
        const wk = null !== (Xk = null === (Sk = Tk.backgroundColor.match(/\d+/g)) || void 0 === Sk ? void 0 : Sk.slice(0, 3).map(Number)) && void 0 !== Xk ? Xk : [];
        return 3 === wk.length && wk.every((kk => kk >= 200)) && Number(Tk.opacity) || 0
      }
      draw(kk) {
        const ek = Math.round(100 * kk) / 100;
        this.element && ek !== this.drawn && (this.drawn = ek, this.element.style.opacity = String(ek), this.element.style.display = ek > 0 ? "flex" : "none")
      }
      drawClosable(kk) {
        this.element && kk !== this.drawnClosable && (this.drawnClosable = kk, this.element.classList.toggle("Closable", kk))
      }
    }
    const mC = (0, Sk.memo)((function(kk) {
        let {
          controller: ek
        } = kk;
        const {
          t: Ck
        } = (0, dk.D)(), {
          isTouchScreen: Xk
        } = (0, Gk.r)(["isTouchScreen"]), Tk = (0, Vk.y)();
        return (0, Sk.useEffect)((() => {
          const kk = () => {
            ek.close()
          };
          return window.addEventListener("pointerdown", kk, !0), () => {
            window.removeEventListener("pointerdown", kk, !0)
          }
        }), [ek]), (0, tk.jsx)("div", {
          ref: ek.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, tk.jsxs)(ie.e, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, tk.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, tk.jsx)(mk.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Ck("secretSantaHud:titleName")]
            }), (0, tk.jsx)(WC, {}), !Tk && (0, tk.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, tk.jsx)(mk.c, {
                name: Xk ? "hand-back-point-up" : "computer-mouse"
              }), Ck(Xk ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      OC = "SecretSantaMode";

    function gC(kk) {
      document.body.classList.toggle("SecretSantaPodium", kk)
    }
    const NC = function(kk, ek, Ck, Xk) {
      let {
        localPlayerId: wk
      } = Xk;
      const ik = new sk((() => {
          var kk;
          null === (kk = uk) || void 0 === kk || kk.wrapStarted()
        })),
        Gk = new vC,
        Vk = [0, 0, 0];
      let Yk = null,
        dk = null,
        uk = null,
        Kk = null,
        Qk = null,
        Jk = null,
        Pk = null,
        xk = null;
      const ck = kk => {
          Yk && null !== kk && kk !== wk && !xk && (xk = {
            target: kk,
            at: performance.now(),
            first: null
          })
        },
        Ak = (kk, ek) => {
          xk = null, ik.pressGift(kk.at, ek)
        },
        yk = (kk, ek, Ck) => {
          const Xk = [0, 0, 0];
          Ck && kk.readDrawnPosition(ek.target, Xk) ? ek.first ? Ak(ek, function(kk, ek, Ck, Xk) {
            const Sk = Ck[0] - kk[0],
              Tk = Ck[1] - kk[1],
              wk = Ck[2] - kk[2],
              ik = Math.hypot(Sk, Tk, wk);
            return 0 === ik || Xk <= 0 ? {
              distance: ik,
              awaySpeed: 0
            } : {
              distance: ik,
              awaySpeed: (Sk * (Ck[0] - ek[0]) + Tk * (Ck[1] - ek[1]) + wk * (Ck[2] - ek[2])) / ik / Xk
            }
          }(Ck, ek.first.pos, Xk, (performance.now() - ek.first.at) / 1e3)) : ek.first = {
            pos: Xk,
            at: performance.now()
          } : Ak(ek, null)
        };
      return {
        onCreate: kk => {
          Yk = kk, document.body.classList.add(OC), uk = new LC(kk, wk), Kk = new EC.b(kk, sC.e), Qk = new zC(kk), Jk = new DC(kk);
          const ek = new Se(kk, (ek => {
            const Ck = {
              santaGiveTarget: ek
            };
            kk.sendMessageToServer("secretSantaGive", Ck), ck(ek)
          }));
          Pk = ek, dk = (0, Tk.P)((0, Sk.createElement)(Sk.Fragment, null, (0, Sk.createElement)(CC, {
            controller: ik
          }), (0, Sk.createElement)(Bk, {
            controller: ik,
            aim: ek
          }), (0, Sk.createElement)(Hk, {
            controller: ik
          }), (0, Sk.createElement)(mC, {
            controller: Gk
          })))
        },
        onClose: () => {
          var kk, ek, Ck, Xk, Sk;
          document.body.classList.remove(OC), gC(!1), null === (kk = dk) || void 0 === kk || kk(), dk = null, ik.dispose(), null === (ek = uk) || void 0 === ek || ek.dispose(), uk = null, null === (Ck = Kk) || void 0 === Ck || Ck.dispose(), Kk = null, Qk = null, null === (Xk = Jk) || void 0 === Xk || Xk.dispose(), Jk = null, null === (Sk = Pk) || void 0 === Sk || Sk.dispose(), Pk = null, Yk = null
        },
        onPlayerAltAction: (kk, ek, Ck, Xk, Sk, Tk) => {
          ck(Tk)
        },
        onPlayerAttackEntity: (kk, ek) => {
          ck(ek)
        },
        onAfterRender: (kk, ek) => {
          var Ck, Xk, Sk, Tk, dk;
          const Jk = null !== (Ck = Yk) && void 0 !== Ck && Ck.readDrawnPosition(wk, Vk) ? Vk : null;
          xk && Yk && yk(Yk, xk, Jk), null === (Xk = Pk) || void 0 === Xk || Xk.frame(ek, Jk, ik.getView().naughtyEndsAt > performance.now()), ik.frame(ek.cameraHeading, Jk), null === (Sk = uk) || void 0 === Sk || Sk.frame(ek), null === (Tk = Kk) || void 0 === Tk || Tk.onAfterRender(ek.cameraPosition), null === (dk = Qk) || void 0 === dk || dk.frame(Jk), Gk.frame(ik.getView().shown)
        },
        onReceivedMessageFromServer: (kk, ek) => {
          var Ck;
          if ("secretSantaHint" === kk) ik.receiveHint(ek), null === (Ck = uk) || void 0 === Ck || Ck.receiveHint(ek);
          else if ("secretSantaStatus" === kk) {
            var Xk;
            ik.receiveStatus(ek), null === (Xk = uk) || void 0 === Xk || Xk.receiveStatus(ek)
          } else if ("secretSantaWrap" === kk) {
            xk && Ak(xk, null);
            const {
              santaWrapMs: kk,
              santaWrapDone: Ck
            } = ek;
            ik.receiveWrap(kk, Ck)
          } else if ("secretSantaMarket" === kk) {
            var Sk;
            null === (Sk = uk) || void 0 === Sk || Sk.reset(), ik.receiveMarket(ek)
          } else if ("secretSantaBells" === kk) {
            var Tk;
            const {
              santaBellsLevel: kk
            } = ek;
            ik.receiveBells(kk), null === (Tk = uk) || void 0 === Tk || Tk.setBells(kk)
          } else if ("secretSantaFx" === kk) {
            var wk;
            const kk = ek;
            "toTunnel" === kk.santaFxKind && ik.snowBlink(), null === (wk = uk) || void 0 === wk || wk.receiveFx(kk)
          } else if ("secretSantaTip" === kk) ik.tips.Rd(ek.santaTipMoment);
          else if ("secretSantaFlyover" === kk) {
            var Vk, dk;
            if (null === (Vk = Qk) || void 0 === Vk || Vk.Rd(ek), Gk.receiveFlyover(ek.santaFlyoverWaitMs), Gk.isFirstMatches()) null === (dk = Yk) || void 0 === dk || dk.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === kk) {
            const {
              santaPodiumShown: kk
            } = ek;
            var Kk;
            if (gC(kk), !kk) null === (Kk = Jk) || void 0 === Kk || Kk.resend()
          }
        }
      }
    }
  },
  66847: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => Sk
    });
    var Xk = Ck(156);
    const Sk = (0, Xk.xb)([0, 0, -1]),
      Tk = [{
        name: "S",
        bearing: (0, Xk.xb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Xk.xb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Sk
      }, {
        name: "W",
        bearing: (0, Xk.xb)([1, 0, 0])
      }]
  },
  66855: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => Tk,
      h: () => wk
    });
    var Xk = Ck(66847);

    function Sk(kk, ek, Ck) {
      return [100 * (Ck.mapMaxX - kk) / (Ck.mapMaxX - Ck.mapMinX), 100 * (ek - Ck.mapMinZ) / (Ck.mapMaxZ - Ck.mapMinZ)]
    }

    function Tk(kk) {
      return Xk.f - kk
    }

    function wk(kk) {
      let {
        left: ek,
        top: Ck,
        rotation: Xk
      } = kk;
      return `rotate(${Xk}rad) translate(-${ek}%, -${Ck}%)`
    }
  },
  66135: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk,
      e: () => ik,
      g: () => Sk
    });
    const Xk = 1 / .6;

    function Sk(kk, ek, Ck) {
      return {
        at: kk,
        colours: [ek, Ck],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Tk = {
      kind: "smokePuff"
    };

    function wk(kk) {
      const [
        [ek, Ck, Xk],
        [Sk, Tk, wk]
      ] = kk.colours, [ik, Gk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, Vk = {
        minColor: [ek, Ck, Xk, ik],
        maxColor: [Sk, Tk, wk, Gk]
      }, Yk = [{
        timeFraction: 0,
        ...Vk
      }];
      return kk.hold && Yk.push({
        timeFraction: kk.hold,
        ...Vk
      }), Yk.push({
        timeFraction: 1,
        minColor: [ek, Ck, Xk, 0],
        maxColor: [Sk, Tk, wk, 0]
      }), Yk
    }
    class ik {
      constructor(kk, ek, Ck) {
        this.style = kk, this.capacity = ek, this.half = Ck, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, ek, Ck) {
        var Xk;
        let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ck === this.lastFrame) return !1;
        if (this.lastFrame = Ck, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Tk = null !== (Xk = this.particles) && void 0 !== Xk ? Xk : this.make(kk, ek, Ck);
        return Tk && (Tk.moveTo(ek, this.half), Tk.emit(Sk)), !0
      }
      make(kk, ek, Ck) {
        if (Ck - this.failedFrame < this.retryFrames && Ck >= this.failedFrame) return null;
        const Sk = kk.createParticles(function(kk, ek) {
          var Ck, Sk;
          return {
            texture: null !== (Ck = kk.texture) && void 0 !== Ck ? Ck : kk.soft ? Tk : "square_particle",
            capacity: ek,
            minLifeTime: kk.life[0] / Xk,
            maxLifeTime: kk.life[1] / Xk,
            minEmitPower: kk.power[0] * Xk,
            maxEmitPower: kk.power[1] * Xk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * Xk * Xk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: kk.ramp ? (Sk = kk.ramp, Sk.map((kk => {
              let {
                at: ek,
                colours: [
                  [Ck, Xk, Sk],
                  [Tk, wk, ik]
                ],
                alpha: Gk
              } = kk;
              return {
                timeFraction: ek,
                minColor: [Ck, Xk, Sk, Gk],
                maxColor: [Tk, wk, ik, Gk]
              }
            }))) : wk(kk),
            blendMode: kk.blendMode,
            shrinkFrom: kk.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ek,
          half: this.half
        });
        return Sk.isLive() ? (this.retryFrames = 0, this.particles = Sk, Sk) : (Sk.dispose(), this.failedFrame = Ck, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66701: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk
    });
    var Xk = Ck(116);
    class Sk {
      constructor(kk, ek) {
        this.api = kk, this.style = ek, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Xk.isMobile)() ? ek.touch : ek.desktop;
        const {
          half: Ck,
          low: Sk,
          high: Tk
        } = ek.box;
        this.boxHalfExtents = [Ck, (Tk - Sk) / 2, Ck]
      }
      onAfterRender(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ck = performance.now(),
          Xk = 0 === this.lastMs ? 0 : Math.min(Ck - this.lastMs, 250) / 1e3;
        this.lastMs = Ck;
        const {
          half: Sk,
          low: Tk,
          high: wk
        } = this.style.box, ik = Math.hypot(kk[0] - this.last[0], kk[1] - this.last[1], kk[2] - this.last[2]) > Sk;
        if (this.last[0] = kk[0], this.last[1] = kk[1], this.last[2] = kk[2], ik && this.dispose(), (ik || Ck >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Ck + 250, this.roofed = this.hasRoof(kk)), !this.api.particlesEnabled()) return void this.dispose();
        const Gk = this.tier.perS * ek;
        if (this.roofed || Gk <= 0) return void(this.budget = 0);
        const Vk = this.at;
        let Yk;
        Vk[0] = kk[0], Vk[1] = kk[1] + (Tk + wk) / 2, Vk[2] = kk[2], this.system ? (this.budget = Math.min(this.budget + Gk * Xk, Gk / 4), Yk = Math.floor(this.budget), this.budget -= Yk) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Vk,
          half: this.boxHalfExtents
        }), Yk = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Yk > 0 && (this.system.moveTo(Vk, this.boxHalfExtents), this.system.emit(Yk))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var kk;
        null === (kk = this.system) || void 0 === kk || kk.dispose(), this.system = null
      }
      hasRoof(kk) {
        let [ek, Ck, Xk] = kk;
        const Sk = Math.floor(ek),
          Tk = Math.floor(Xk);
        let wk = 0;
        for (let ik = Math.floor(Ck) + 1; ik <= Math.floor(Ck) + this.style.box.high; ik++)
          if (wk = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Sk, ik, Tk)) ? wk + 1 : 0, wk >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66710: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => dk,
      e: () => Gk
    });
    var Xk = Ck(4162),
      Sk = Ck(66135);

    function Tk(kk, ek, Ck, Xk) {
      let [Sk, Tk, wk] = kk;
      return [{
        timeFraction: 0,
        minColor: [Sk, Tk, wk, 0]
      }, {
        timeFraction: Ck,
        minColor: [Sk, Tk, wk, ek]
      }, {
        timeFraction: Xk,
        minColor: [Sk, Tk, wk, ek]
      }, {
        timeFraction: 1,
        minColor: [Sk, Tk, wk, 0]
      }]
    }
    const wk = [8, 12],
      ik = .3,
      Gk = {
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
          minLifeTime: wk[0] / Sk.b,
          maxLifeTime: wk[1] / Sk.b,
          minEmitPower: 1.1 * Sk.b * .8,
          maxEmitPower: 1.1 * Sk.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [ik, -1, ik],
          colorGradients: Tk([245, 250, 255], .9, .12, .85),
          blendMode: Xk.c.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Vk = [.9, 1.2],
      Yk = [.04, .1],
      dk = {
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
          minLifeTime: Vk[0] / Sk.b,
          maxLifeTime: Vk[1] / Sk.b,
          minEmitPower: 14 * Sk.b * .9,
          maxEmitPower: 14 * Sk.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Yk[0], -1, Yk[0]],
          dir2: [Yk[1], -1, Yk[1]],
          colorGradients: Tk([190, 210, 235], .6, .08, .9),
          blendMode: Xk.c.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);