export const id = 180;
export const ids = [180];
export const modules = {
  10080: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => ct,
      d: () => et
    });
    var dt = bt(44),
      qt = bt(19),
      Kt = bt(3518),
      Wt = bt(4656),
      Dt = bt(10087);
    const Qt = 6,
      Ct = 4,
      Jt = ["HudMove-inventory", "HudLocked-inventory"];

    function Vt(tt) {
      let {
        left: jt,
        right: bt,
        height: dt,
        rowTop: qt,
        besideBottom: Kt,
        obstacles: Wt
      } = tt;
      const Dt = Wt.filter((tt => tt.left < bt + Qt && tt.right > jt - Qt));
      let Jt = Kt;
      for (let Qt = 0; Qt <= Dt.length; Qt++) {
        const tt = Dt.filter((tt => tt.top < Jt + Ct && tt.bottom > Jt - dt - Ct));
        if (0 === tt.length) break;
        Jt = Math.min(...tt.map((tt => tt.top))) - Ct
      }
      return Jt === Kt ? null : Math.ceil(qt - Jt)
    }

    function pt(tt) {
      return Array.from(tt.children).filter((tt => !tt.classList.contains("HotBarRow")))
    }

    function It(tt) {
      return function(tt) {
        const jt = [],
          bt = (tt, dt) => {
            const qt = tt.getBoundingClientRect();
            if (qt.width > 0 && qt.height > 0) jt.push(tt);
            else if (dt < 2)
              for (const jt of Array.from(tt.children)) bt(jt, dt + 1)
          };
        for (const dt of tt) bt(dt, 0);
        return jt
      }(pt(tt).flatMap((tt => tt.classList.contains("AuraBarWrapper") ? [] : tt.classList.contains("BottomScreenStatBarList") ? Array.from(tt.children) : [tt]))).filter((tt => !tt.matches(Tt)))
    }
    const Tt = "[data-over-keys]",
      nt = 8;

    function ot(tt, jt, bt) {
      const dt = (tt.top + tt.bottom) / 2;
      let qt = tt.bottom;
      for (let Wt = 0; Wt <= jt.length; Wt++) {
        const bt = qt - (tt.bottom - tt.top),
          Kt = jt.filter((jt => jt.left < tt.right && jt.right > tt.left && jt.top < qt + nt && jt.bottom > bt));
        if (0 === Kt.length) break;
        const Wt = Math.min(...Kt.map((tt => tt.top)));
        if (Wt < dt) return 0;
        qt = Wt - nt
      }
      const Kt = Math.ceil(tt.bottom - qt);
      return tt.top - Kt < bt ? 0 : Kt
    }

    function rt(tt, jt) {
      var bt;
      const dt = null === (bt = tt.querySelector(":scope > .AuraBarWrapper")) || void 0 === bt ? void 0 : bt.getBoundingClientRect();
      return (dt && dt.height > 0 ? dt.top : jt) - Ct
    }
    const it = ".BottomScreenMessage, [role='status']";

    function Rt(tt, jt, bt, dt, qt) {
      const Kt = tt => tt.map((tt => tt.getBoundingClientRect())),
        Wt = Vt({
          ...bt,
          obstacles: Kt(bt.obstacles.filter((tt => !tt.matches(it))))
        }),
        Dt = jt.ownerDocument.defaultView,
        Qt = `${null===Dt||void 0===Dt?void 0:Dt.innerWidth}x${null===Dt||void 0===Dt?void 0:Dt.innerHeight}:${dt}:${Math.round(bt.rowTop)}`,
        Ct = tt.get(jt),
        Jt = (null === Ct || void 0 === Ct ? void 0 : Ct.at) === Qt ? (pt = Ct.rise, It = Wt, null === pt ? It : null === It ? pt : Math.max(pt, It)) : Wt;
      var pt, It;
      const Tt = Vt({
        ...bt,
        besideBottom: null === Jt ? bt.besideBottom : bt.rowTop - Jt,
        obstacles: Kt(bt.obstacles)
      });
      return qt && tt.set(jt, {
        at: Qt,
        rise: Jt
      }), null !== Tt && void 0 !== Tt ? Tt : Jt
    }

    function zt(tt, jt, bt, dt) {
      tt.classList.toggle(jt, null !== dt), null === dt ? tt.style.removeProperty(bt) : tt.style.setProperty(bt, `${dt}px`)
    }
    const lt = new WeakMap,
      Bt = new WeakMap,
      Yt = "(orientation: portrait) and (max-width: 600px)";

    function Nt(tt, jt) {
      const bt = tt.getBoundingClientRect();
      if (0 === bt.width) return null;
      const dt = [bt, ...Array.from(tt.children).filter((tt => !(tt => jt.contains(tt.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(tt))).map((tt => tt.getBoundingClientRect())).filter((tt => tt.width > 0))];
      return {
        left: Math.min(...dt.map((tt => tt.left))),
        top: Math.min(...dt.map((tt => tt.top))),
        right: Math.max(...dt.map((tt => tt.right))),
        bottom: Math.max(...dt.map((tt => tt.bottom)))
      }
    }

    function vt(tt) {
      let {
        slotsLeft: jt,
        slotsRight: bt,
        width: dt,
        zoneRight: qt
      } = tt;
      const Kt = Math.max(0, Math.floor(bt - jt - dt));
      return null === qt ? 0 : Math.min(Kt, Math.max(0, Math.ceil(qt + Qt - jt)))
    }

    function Ot(tt) {
      var jt;
      const bt = tt.getBoundingClientRect();
      if (0 === bt.width) return null;
      const dt = null === (jt = tt.parentElement) || void 0 === jt ? void 0 : jt.getBoundingClientRect();
      return dt && dt.width > 0 ? Math.min(bt.right, dt.left + dt.width * St) : bt.right
    }
    const St = .35,
      Mt = new WeakMap,
      Ht = new WeakMap;

    function ct(tt) {
      st(tt) && st(tt),
        function(tt) {
          var jt, bt;
          const dt = tt.documentElement.classList;
          if (!dt.contains("TouchHotbar") || !dt.contains("TouchHotbarKeysAbove") || Jt.some((tt => dt.contains(tt))) || !1 !== (null === (jt = tt.defaultView) || void 0 === jt || null === (bt = jt.matchMedia) || void 0 === bt ? void 0 : bt.call(jt, Yt).matches)) return;
          const qt = tt.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
            Kt = null === qt || void 0 === qt ? void 0 : qt.closest(".BottomMiddleElements"),
            Wt = null === qt || void 0 === qt ? void 0 : qt.parentElement;
          if (!qt || !Kt || !Wt || Kt.classList.contains("TouchInventoryOpen") || qt.querySelector("[data-pressing]")) return;
          const Dt = Nt(qt, dt),
            Qt = Wt.getBoundingClientRect().top,
            Ct = Dt && Rt(lt, Kt, {
              left: Dt.left,
              right: Dt.right,
              height: Dt.bottom - Dt.top,
              rowTop: Qt,
              besideBottom: rt(Kt, Qt),
              obstacles: It(Kt).filter((tt => !tt.classList.contains("BottomScreenMessage")))
            }, `${Math.round(Dt.left)}:${Math.round(Dt.right-Dt.left)}x${Math.round(Dt.bottom-Dt.top)}`, !0);
          Bt.has(Kt) && Bt.get(Kt) === Ct || (zt(Kt, "KeysAboveUp", "--touch-keys-above-rise", Ct), Bt.set(Kt, Ct))
        }(tt),
        function(tt) {
          const jt = tt.querySelector(".BottomMiddleElements"),
            bt = jt ? Array.from(jt.querySelectorAll(Tt)) : [];
          if (0 === bt.length || tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const dt = Array.from(tt.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Dt.b).filter((tt => null !== tt));
          for (const qt of bt) {
            const tt = qt.getBoundingClientRect(),
              jt = parseFloat(qt.style.getPropertyValue("--over-keys-lift")) || 0,
              bt = tt.width > 0 ? ot({
                left: tt.left,
                top: tt.top + jt,
                right: tt.right,
                bottom: tt.bottom + jt
              }, dt, 0) : 0;
            bt !== jt && (0 === bt ? qt.style.removeProperty("--over-keys-lift") : qt.style.setProperty("--over-keys-lift", `${bt}px`))
          }
        }(tt)
    }

    function st(tt) {
      var jt, bt, dt, qt;
      const Kt = tt.documentElement.classList;
      if (!Kt.contains("TouchHotbar") || Kt.contains("TouchHotbarKeysAbove") || Jt.some((tt => Kt.contains(tt))) || null === (jt = tt.defaultView) || void 0 === jt || null === (bt = jt.matchMedia) || void 0 === bt || !bt.call(jt, mt).matches) return !1;
      const Wt = tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Dt = null === Wt || void 0 === Wt ? void 0 : Wt.parentElement,
        Qt = null === Wt || void 0 === Wt ? void 0 : Wt.closest(".BottomMiddleElements"),
        Ct = null === Qt || void 0 === Qt ? void 0 : Qt.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Wt || !Dt || !Qt || !Ct || Qt.classList.contains("TouchInventoryOpen")) return !1;
      const Vt = Wt.getBoundingClientRect();
      if (0 === Vt.width) return !1;
      const pt = tt.querySelector(".JoystickZone"),
        Tt = Ct.getBoundingClientRect(),
        nt = Dt.getBoundingClientRect().top,
        ot = vt({
          slotsLeft: Tt.left,
          slotsRight: Tt.right,
          width: Vt.width,
          zoneRight: pt ? Ot(pt) : null
        }),
        it = Mt.get(Qt),
        lt = Tt.left + ot,
        Bt = {
          shift: ot,
          rise: Rt(Ht, Qt, {
            left: lt,
            right: lt + Vt.width,
            height: Vt.height,
            rowTop: nt,
            besideBottom: rt(Qt, nt),
            obstacles: It(Qt)
          }, `${ot}:${Math.round(Vt.width)}`, (null !== (dt = null === it || void 0 === it ? void 0 : it.shift) && void 0 !== dt ? dt : 0) === ot)
        };
      return (null === it || void 0 === it ? void 0 : it.shift) !== Bt.shift && Qt.style.setProperty("--touch-shop-above-shift", `${Bt.shift}px`), (null === it || void 0 === it ? void 0 : it.rise) !== Bt.rise && zt(Qt, "ShopAboveUp", "--touch-shop-above-rise", Bt.rise), Mt.set(Qt, Bt), (null !== (qt = null === it || void 0 === it ? void 0 : it.shift) && void 0 !== qt ? qt : 0) !== Bt.shift
    }
    const mt = "(orientation: landscape) and (max-height: 500px)";

    function et(tt, jt, bt) {
      (0, dt.useLayoutEffect)((() => {
        var jt;
        const dt = null === (jt = tt.current) || void 0 === jt ? void 0 : jt.closest(".BottomMiddleElements");
        if (!dt || bt) return;
        const Dt = new ResizeObserver((() => {
            Vt(!1)
          })),
          Qt = () => {
            Dt.disconnect();
            const tt = document.querySelector(".JoystickZone");
            for (const jt of [tt, dt, dt.querySelector(".HotBarGameItemsContainer"), ...It(dt), ...dt.querySelectorAll(Tt)]) jt && Dt.observe(jt)
          };
        let Ct = null,
          Jt = !1;
        const Vt = tt => {
            Jt ||= tt, Ct ??= requestAnimationFrame((() => {
              Ct = null, Jt && (Jt = !1, Qt()), ct(document)
            }))
          },
          nt = new MutationObserver((() => {
            Vt(!0)
          }));
        nt.observe(dt, {
          childList: !0
        });
        for (const tt of pt(dt)) nt.observe(tt, {
          childList: !0,
          subtree: !0
        });
        ct(document), Qt();
        const ot = () => {
            Vt(!0)
          },
          rt = [(0, qt.o)(Kt.g, ot), (0, qt.o)(Wt.e, ot)],
          it = new MutationObserver((() => {
            Vt(!1)
          }));
        return tt.current && it.observe(tt.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          it.disconnect(), null !== Ct && cancelAnimationFrame(Ct), Dt.disconnect(), nt.disconnect();
          for (const tt of rt) tt()
        }
      }), [tt, jt, bt])
    }
  },
  10087: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Vt,
      d: () => ot
    });
    var dt = bt(44),
      qt = bt(19),
      Kt = bt(10064),
      Wt = bt(3518),
      Dt = bt(10077),
      Qt = bt(10069),
      Ct = bt(4656);

    function Jt(tt) {
      const jt = tt.getBoundingClientRect();
      return jt.width > 0 && jt.height > 0 ? (0, Kt.h)(jt) : null
    }

    function Vt(tt) {
      const jt = tt.ownerDocument.documentElement.classList,
        bt = tt.classList.contains("ShopKey") ? "HudHide-shop" : tt.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== bt && (jt.contains(bt) || jt.contains("HudHide-inventory")) ? null : Jt(tt)
    }

    function pt(tt) {
      const jt = Jt(tt),
        bt = tt.firstElementChild;
      if (null === jt) return null;
      const {
        x: dt,
        y: qt
      } = (0, Kt.e)(jt), Wt = bt.offsetWidth / 2, Dt = bt.offsetHeight / 2;
      return {
        left: dt - Wt,
        top: qt - Dt,
        right: dt + Wt,
        bottom: qt + Dt
      }
    }

    function It(tt, jt) {
      const bt = tt.ownerDocument.createElement("div");
      bt.className = `TouchSlotProbe TouchSlot${jt}`, tt.append(bt);
      const dt = Jt(bt);
      return bt.remove(), dt
    }
    const Tt = `.TouchInventoryKey, .TouchSprintKey, ${Wt.e}`;

    function nt(tt, jt) {
      const bt = jt.map((jt => ({
        slot: jt,
        face: It(tt, jt)
      })));
      if (bt.every((tt => {
          let {
            face: jt
          } = tt;
          return null === jt
        }))) return null;
      return function(tt, jt) {
        const bt = [...jt],
          dt = [],
          qt = [];
        for (const {
            face: Dt,
            slot: Ct
          }
          of tt) null !== Dt && (bt.some((tt => (0, Kt.o)(Dt, tt, Qt.d))) ? qt.push(Ct) : (dt.push(Ct), bt.push(Dt)));
        const Wt = [...dt, ...qt];
        return tt.map((tt => {
          let {
            slot: jt,
            face: bt
          } = tt;
          return null === bt ? jt : Wt.shift()
        }))
      }(bt, [...[...tt.querySelectorAll(":scope > .TouchKeyHit")].filter((tt => tt.classList.contains("BoostKey") || !jt.some((jt => tt.classList.contains(`TouchSlot${jt}`))))).map(pt), ...[...tt.ownerDocument.querySelectorAll(Tt)].map(Vt)].filter((tt => null !== tt)))
    }

    function ot(tt, jt) {
      const [bt, Kt] = (0, dt.useState)((() => (0, Dt.m)(tt)));
      return (0, dt.useLayoutEffect)((() => {
        var bt;
        const dt = jt.current;
        if (!dt) return;
        const Qt = (0, Dt.m)(tt),
          Jt = () => {
            const tt = nt(dt, Qt);
            Kt((jt => {
              const bt = null !== tt && void 0 !== tt ? tt : jt.length === Qt.length ? jt : Qt;
              return bt.join() === jt.join() ? jt : bt
            }))
          };
        Jt(), window.addEventListener("resize", Jt);
        const Vt = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Jt);
        null === Vt || void 0 === Vt || Vt.observe(null !== (bt = dt.closest(".BottomRightElements")) && void 0 !== bt ? bt : dt);
        const pt = [(0, qt.o)(Wt.g, Jt), (0, qt.o)(Ct.e, Jt), (0, qt.o)(Wt.u, Jt)];
        return () => {
          window.removeEventListener("resize", Jt), null === Vt || void 0 === Vt || Vt.disconnect();
          for (const tt of pt) tt()
        }
      }), [tt, jt]), bt.length === (0, Dt.m)(tt).length ? bt : (0, Dt.m)(tt)
    }
  },
  10064: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Vt,
      B: () => Qt,
      C: () => pt,
      G: () => Ct,
      K: () => Tt,
      O: () => Kt,
      e: () => qt,
      f: () => Dt,
      h: () => dt,
      l: () => nt,
      o: () => It,
      r: () => Jt,
      u: () => Wt,
      y: () => ot
    });
    const dt = tt => ({
      left: tt.left,
      top: tt.top,
      right: tt.right,
      bottom: tt.bottom
    });

    function qt(tt) {
      return {
        x: (tt.left + tt.right) / 2,
        y: (tt.top + tt.bottom) / 2
      }
    }

    function Kt(tt) {
      return 0 === tt.length ? null : tt.reduce(((tt, jt) => ({
        left: Math.min(tt.left, jt.left),
        top: Math.min(tt.top, jt.top),
        right: Math.max(tt.right, jt.right),
        bottom: Math.max(tt.bottom, jt.bottom)
      })))
    }

    function Wt(tt, jt) {
      const bt = Math.max(0, (jt - (tt.right - tt.left)) / 2),
        dt = Math.max(0, (jt - (tt.bottom - tt.top)) / 2);
      return {
        left: tt.left - bt,
        top: tt.top - dt,
        right: tt.right + bt,
        bottom: tt.bottom + dt
      }
    }

    function Dt(tt, jt) {
      return jt.x >= tt.left && jt.x <= tt.right && jt.y >= tt.top && jt.y <= tt.bottom
    }

    function Qt(tt, jt, bt) {
      let dt = null,
        Kt = 1 / 0;
      for (const {
          id: qt,
          box: Wt
        }
        of jt) {
        const jt = (Wt.right - Wt.left) * (Wt.bottom - Wt.top);
        Dt(Wt, tt) && jt < Kt && (Kt = jt, dt = qt)
      }
      if (null !== dt) return dt;
      let Qt = 1 / 0;
      for (const {
          id: Ct,
          box: Jt
        }
        of jt) {
        if (!Dt(Wt(Jt, bt), tt)) continue;
        const jt = qt(Jt),
          Kt = Math.hypot(tt.x - jt.x, tt.y - jt.y);
        Kt < Qt && (Qt = Kt, dt = Ct)
      }
      return dt
    }

    function Ct(tt, jt, bt) {
      return {
        left: bt.left,
        top: bt.top,
        right: tt - bt.right,
        bottom: jt - bt.bottom
      }
    }

    function Jt(tt, jt, bt, dt) {
      const qt = (tt, jt, bt) => Math.max(Math.min(jt, 0), Math.min(Math.max(bt, 0), tt));
      return {
        x: qt(jt, dt.left - tt.left, dt.right - tt.right),
        y: qt(bt, dt.top - tt.top, dt.bottom - tt.bottom)
      }
    }

    function Vt(tt, jt, bt, dt, qt) {
      const Kt = tt.dx * dt + jt,
        Wt = tt.dy * qt + bt,
        Dt = tt => Math.max(-1, Math.min(1, tt));
      return {
        dx: Dt(Kt / dt),
        dy: Dt(Wt / qt)
      }
    }

    function pt(tt, jt, bt, dt) {
      return jt <= 0 || bt <= 0 ? 1 : Math.max(.05, Math.min(1, tt / jt, dt / bt))
    }

    function It(tt, jt, bt) {
      return Math.min(tt.right, jt.right) - Math.max(tt.left, jt.left) > bt && Math.min(tt.bottom, jt.bottom) - Math.max(tt.top, jt.top) > bt
    }

    function Tt(tt, jt) {
      const bt = (tt, jt, bt, dt) => jt - tt > dt - bt ? bt - tt > jt - dt ? dt - jt : bt - tt : tt < bt ? bt - tt : jt > dt ? dt - jt : 0;
      return {
        x: bt(tt.left, tt.right, jt.left, jt.right),
        y: bt(tt.top, tt.bottom, jt.top, jt.bottom)
      }
    }

    function nt(tt, jt, bt) {
      return It(tt, {
        left: 0,
        top: 0,
        right: jt,
        bottom: bt
      }, 0)
    }

    function ot(tt, jt) {
      let {
        avoid: bt = null,
        bounds: dt = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, qt = 0, Kt = 1 / 0;
      return tt.forEach(((tt, Wt) => {
        const Dt = jt.filter((jt => It(tt, jt, 0))).length,
          Qt = null !== dt && (tt.left < dt.left || tt.top < dt.top || tt.right > dt.right || tt.bottom > dt.bottom),
          Ct = Dt + (bt && It(tt, bt, 0) ? 1e3 : 0) + (Qt ? 1e6 : 0);
        Ct < Kt && (qt = Wt, Kt = Ct)
      })), qt
    }
  },
  10059: (tt, jt, bt) => {
    bt.d(jt, {
      B: () => Ct,
      F: () => It,
      H: () => pt,
      K: () => Vt,
      d: () => Dt,
      g: () => zt,
      j: () => Rt,
      k: () => it,
      m: () => Qt,
      o: () => Tt,
      s: () => Jt,
      v: () => Bt,
      x: () => lt
    });
    var dt = bt(10064),
      qt = bt(3422);
    const Kt = {
        sprint: "joystick",
        quickChat: "chat",
        jump: "cluster",
        crouch: "cluster",
        attack: "cluster",
        use: "cluster",
        extra: "cluster",
        game: "cluster",
        zoom: "cluster",
        drop: "cluster",
        arrows: "hotbar",
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(qt.G.map((tt => [tt, "menu"])))
      },
      Wt = tt => qt.x.filter((jt => Kt[jt] === tt)),
      Dt = new Set(Wt("cluster")),
      Qt = new Set(Wt("inventory")),
      Ct = tt => "inventory" === tt || Qt.has(tt),
      Jt = tt => {
        const jt = Kt[tt];
        return void 0 === jt ? [] : [jt, ...Jt(jt)]
      },
      Vt = tt => [tt, ...Jt(tt)],
      pt = (tt, jt, bt) => "shop" === tt && jt ? bt("inventory") ? ["inventory"] : bt("bag") ? [tt, "bag"] : [tt] : [tt],
      It = (tt, jt, bt, qt) => {
        const Kt = tt => {
          const Kt = jt[tt],
            {
              x: Wt,
              y: Dt
            } = Kt && qt(tt) ? (0, dt.K)(Kt, bt) : {
              x: 0,
              y: 0
            };
          return Kt && {
            left: Kt.left + Wt,
            top: Kt.top + Dt,
            right: Kt.right + Wt,
            bottom: Kt.bottom + Dt
          }
        };
        return tt.flatMap((tt => {
          const Wt = jt[tt];
          if ("inventory" !== tt || !Wt || Wt.right - Wt.left <= bt.right - bt.left && Wt.bottom - Wt.top <= bt.bottom - bt.top) return [tt];
          const [Dt, Qt] = [Kt("shop"), Kt("bag")];
          return Dt && Qt && !(0, dt.o)(Dt, Qt, 0) ? ["shop", "bag"].filter(qt) : [tt]
        }))
      },
      Tt = new Map([
        ["cluster", Dt],
        ["inventory", Qt]
      ]),
      nt = ["cluster"],
      ot = [...nt, ...qt.x.filter((tt => !nt.includes(tt) && !Kt[tt]))],
      rt = tt => [tt, ...Wt(tt).flatMap(rt)],
      it = ot.flatMap(rt).map((tt => ({
        id: tt,
        label: `hudLayout:${tt}`,
        ...qt.v[tt],
        parent: Kt[tt]
      }))),
      Rt = Object.fromEntries(it.map((tt => [tt.id, tt]))),
      zt = "data-hud-el";

    function lt(tt, jt, bt, dt) {
      const qt = bt(function(tt, jt) {
          return "attack" !== tt || jt ? Rt[tt].label : "hudLayout:attackContext"
        }(tt, jt)),
        Kt = dt[tt];
      return Kt ? bt("hudLayout:slotWithKey", {
        slot: qt,
        key: Kt
      }) : qt
    }

    function Bt(tt, jt, bt, dt) {
      return tt.map((tt => lt(tt, jt, bt, dt))).join(", ")
    }
  },
  10077: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Qt,
      e: () => Dt,
      h: () => Kt,
      i: () => qt,
      m: () => Wt,
      p: () => pt,
      r: () => Ct,
      t: () => Vt,
      w: () => Jt
    });
    var dt = bt(3422);
    const qt = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Kt = {
        J: "jump",
        C: "crouch",
        A: "attack",
        P: "attack",
        U: "use",
        X: "extra",
        G: "game",
        Z: "zoom",
        D: "drop"
      };

    function Wt(tt) {
      return tt ? ["X"] : ["P", "X"]
    }
    const Dt = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: dt.G,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function Qt(tt, jt, bt) {
      const dt = tt.querySelector(".InGameUi .TouchComponentsButtons");
      if (!dt) return Dt;
      const Kt = {},
        Wt = {};
      for (const Dt of qt) {
        const tt = dt.querySelector(`.TouchSlot${Dt} > .TouchKey`);
        if (tt) {
          var Qt, Ct;
          Kt[Dt] = tt.cloneNode(!0);
          const jt = (null !== (Qt = null === (Ct = tt.querySelector(".TouchKeyLabel")) || void 0 === Ct ? void 0 : Ct.textContent) && void 0 !== Qt ? Qt : "").split(/\s+/).filter((tt => !/[\d\xd7]/.test(tt))).join(" ");
          jt && (Wt[Dt] = jt)
        }
      }
      const Jt = jt => {
          const bt = tt.querySelector(`.InGameUi ${jt}`);
          return null !== bt && !bt.classList.contains("Hidden")
        },
        Vt = [...tt.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((tt => tt.cloneNode(!0)));
      return {
        faces: Object.keys(Kt).length > 0 ? Kt : null,
        names: Wt,
        shop: Jt(".TouchInventoryKey.ShopKey"),
        bag: Jt(".TouchInventoryKey.BagKey"),
        sprint: Jt(".TouchSprintHit"),
        items: Vt.length > 0 ? Vt : null,
        rowIcons: jt,
        pinnedIcons: bt
      }
    }

    function Ct(tt, jt) {
      const {
        faces: bt
      } = tt;
      return null === bt || qt.some((tt => Kt[tt] === jt && void 0 !== bt[tt]))
    }

    function Jt(tt, jt) {
      const bt = {};
      for (const dt of [...Wt(jt), "G"]) {
        const jt = tt.names[dt];
        jt && (bt[Kt[dt]] = jt)
      }
      return bt
    }

    function Vt(tt, jt) {
      const {
        faces: bt
      } = tt;
      if (null === bt) return [];
      const dt = new Set(Object.keys(bt).map((tt => Kt[tt])));
      return Wt(jt).filter((tt => !dt.has(Kt[tt])))
    }

    function pt(tt, jt) {
      tt.replaceChildren(...[...jt.childNodes].map((tt => tt.cloneNode(!0))))
    }
  },
  10069: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      h: () => Jt
    });
    var dt = bt(10064),
      qt = bt(10059),
      Kt = bt(3422),
      Wt = bt(3495);
    const Dt = 2,
      Qt = new Set(["effects"]),
      Ct = (tt, jt, bt) => {
        const dt = (0, qt.s)(jt).includes(tt) ? tt : (0, qt.s)(tt).includes(jt) ? jt : null;
        if (null === dt || "joystick" === dt || "chat" === dt) return !1;
        const Dt = dt === tt ? jt : tt;
        if ("menu" === dt) return (0, Wt.n)(Dt, bt.hudElements[Dt]);
        if ("hotbar" !== dt || !(0, qt.B)(Dt)) return !0;
        if ((0, Kt.P)(bt.hudElements[Dt]) || (0, Kt.P)(bt.hudElements.inventory)) return !1;
        return !(bt.hudLocked.includes(Dt) || bt.hudLocked.includes("inventory")) || (0, Kt.M)(bt.hudElements.hotbar)
      };

    function Jt(tt, jt, bt, Jt) {
      const Vt = tt => (0, qt.K)(tt).some((tt => (0, Kt.t)(bt.hudElements, tt) || (0, Wt.m)(tt, bt, Jt)));
      if (Vt(tt) || Qt.has(tt)) return [];
      const pt = tt => {
          var jt, dt;
          return "bag" === tt && 1 !== (null !== (jt = null === (dt = bt.hudElements.shop) || void 0 === dt ? void 0 : dt[2]) && void 0 !== jt ? jt : 1) || (0, qt.K)(tt).some((tt => void 0 !== bt.hudElements[tt]))
        },
        It = qt.o.get(tt),
        Tt = jt.filter((jt => {
          let {
            id: bt
          } = jt;
          return It ? It.has(bt) && !Vt(bt) : bt === tt
        })),
        nt = new Set;
      for (const qt of jt) qt.id === tt || null !== It && void 0 !== It && It.has(qt.id) || nt.has(qt.id) || Vt(qt.id) || Qt.has(qt.id) || Tt.some((tt => {
        let {
          id: jt,
          box: Kt
        } = tt;
        return !Ct(jt, qt.id, bt) && (pt(jt) || pt(qt.id)) && (0, dt.o)(Kt, qt.box, Dt)
      })) && nt.add(qt.id);
      return [...nt]
    }
  },
  9820: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt,
      f: () => dt
    });
    const dt = "controllerOpenKeyboard",
      qt = "controllerKeyboardVisible"
  },
  9947: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => rt,
      g: () => lt,
      k: () => zt,
      m: () => Rt,
      p: () => Bt,
      t: () => Yt
    });
    var dt = bt(348),
      qt = bt(44),
      Kt = bt(1539),
      Wt = bt(1204),
      Dt = bt(19),
      Qt = bt(27),
      Ct = bt(9940);
    const Jt = "quickChatPhrases",
      Vt = "quickChatCustomPhrasesChanged",
      pt = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      It = tt => {
        if ("string" !== typeof tt) return null;
        const jt = tt.trim().slice(0, dt.dd).trim();
        return "" === jt || jt.startsWith("/") ? null : jt
      },
      Tt = tt => {
        const jt = {};
        if (!Array.isArray(tt)) return jt;
        for (const bt of tt) {
          if (!Array.isArray(bt)) continue;
          const tt = Ct.i.find((tt => pt[tt] === bt[0])),
            dt = It(bt[1]);
          void 0 !== tt && null !== dt && (jt[tt] = dt)
        }
        return jt
      };
    let nt = Tt(Qt.f.getItem(Jt));
    const ot = () => {
      nt = Tt(Qt.f.getItem(Jt))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (tt => {
      tt.key !== Qt.f.userKeyToStorageKey(Jt) && null !== tt.key || (ot(), Dt.k.kC(Vt, nt))
    }));
    const rt = () => nt,
      it = tt => {
        nt = tt;
        const jt = (tt => Ct.i.flatMap((jt => {
          const bt = tt[jt];
          return void 0 === bt ? [] : [
            [pt[jt], bt]
          ]
        })))(tt);
        0 === jt.length ? Qt.f.removeItem(Jt) : Qt.f.setItem(Jt, jt), Dt.k.kC(Vt, tt)
      },
      Rt = (tt, jt, bt) => {
        const dt = It(jt),
          qt = {
            ...nt
          };
        null === dt || dt === bt ? delete qt[tt] : qt[tt] = dt, qt[tt] !== nt[tt] && it(qt)
      },
      zt = tt => {
        if (void 0 !== nt[tt]) {
          const jt = {
            ...nt
          };
          delete jt[tt], it(jt)
        }
      },
      lt = () => {
        Object.keys(nt).length > 0 && it({})
      },
      Bt = () => (0, Kt.j)(Vt, nt),
      Yt = () => {
        const {
          t: tt
        } = (0, Wt.J)(), jt = Bt();
        return (0, qt.useMemo)((() => Ct.i.map((bt => {
          var dt;
          return null !== (dt = jt[bt]) && void 0 !== dt ? dt : tt(bt)
        }))), [tt, jt])
      }
  },
  9940: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      i: () => dt,
      l: () => qt
    });
    const dt = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const qt = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(tt) {
          return !(tt - this.lastSendMs < 2e3) && (this.lastSendMs = tt, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Kt = (tt, jt, bt) => {
        if (!tt.startsWith("/")) return [];
        const dt = [];
        for (let qt = jt.length - 1; qt >= 0 && dt.length < bt; qt--) {
          const bt = jt[qt].trim();
          bt.startsWith(tt) && bt !== tt && !dt.includes(bt) && dt.push(bt)
        }
        return dt
      }
  },
  10047: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      d: () => Qt
    });
    var dt = bt(16),
      qt = bt(1403),
      Kt = bt(75);
    const Wt = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      }
    };

    function Dt() {
      return (0, Kt.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Qt = new class {
      constructor(tt) {
        this.deps = tt, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(tt, jt) {
        var bt;
        if (!this.deps.enabled()) return;
        const dt = Wt[tt],
          qt = null !== jt && void 0 !== jt ? jt : dt.pattern;
        if (null === qt) return void console.warn("No vibration pattern for", tt);
        const Kt = this.deps.now();
        Kt - this.lastAnyAt < 40 && dt.priority < this.playingPriority || Kt - (null !== (bt = this.lastAt.get(tt)) && void 0 !== bt ? bt : -1 / 0) < dt.minGapMs || Kt < this.playingUntil && dt.priority < this.playingPriority || (this.lastAt.set(tt, Kt), this.lastAnyAt = Kt, this.playingUntil = Kt + qt.reduce(((tt, jt) => tt + jt), 0), this.playingPriority = dt.priority, this.deps.vibrate(qt))
      }
    }({
      vibrate: tt => {
        navigator.vibrate([...tt])
      },
      now: () => performance.now(),
      enabled: () => Dt() && dt.e.get("isTouchScreen") && dt.e.get("clientEscMenuOptions").vibration && !(0, qt.h)()
    })
  },
  10040: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      h: () => Wt,
      i: () => Dt,
      m: () => Qt
    });
    var dt = bt(19);
    const qt = "touchSprintChanged";
    let Kt = !0;

    function Wt() {
      return Kt
    }

    function Dt(tt) {
      tt !== Kt && (Kt = tt, dt.k.kC(qt, tt))
    }

    function Qt(tt, jt) {
      return null !== tt && null !== jt && tt > jt
    }
  },
  9935: (tt, jt, bt) => {
    function dt(tt, jt) {
      return !tt.hidden && (jt || !tt.isRewardedAd)
    }

    function qt(tt) {
      return "object" === typeof tt ? tt.option : tt
    }

    function Kt(tt, jt) {
      var bt;
      if ("dropdown" === (null === (bt = tt.userInput) || void 0 === bt ? void 0 : bt.type) && "object" === typeof tt.userInput.dropdownOptions[0]) {
        for (const bt of tt.userInput.dropdownOptions)
          if (qt(bt) === jt) return "object" === typeof bt ? bt.cost : tt.cost;
        console.error("Didn't find matching option for dropdown item. Item:", tt, "input:", jt)
      }
      return tt.cost
    }

    function Wt(tt, jt, bt) {
      var dt;
      const qt = null !== (dt = bt.excludedPlayers) && void 0 !== dt ? dt : [jt];
      return tt.filter((tt => !qt.includes(tt)))
    }
    bt.d(jt, {
      d: () => Kt,
      f: () => qt,
      i: () => Wt,
      l: () => dt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);