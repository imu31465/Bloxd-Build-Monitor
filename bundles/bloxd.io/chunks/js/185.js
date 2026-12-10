export const id = 185;
export const ids = [185];
export const modules = {
  11483: (ss, ws, Gs) => {
    Gs.d(ws, {
      C: () => Ps,
      D: () => bs,
      H: () => xs,
      I: () => rs,
      M: () => Ds,
      N: () => os,
      e: () => ns,
      i: () => cs,
      k: () => ks,
      m: () => Es,
      q: () => Cs,
      r: () => Zs,
      u: () => gs,
      v: () => Ks,
      w: () => ls,
      y: () => qs
    });
    var us = Gs(11479);
    const ns = 6,
      cs = 4,
      Es = ["HudMove-inventory", "HudLocked-inventory"];

    function Ks(ss) {
      return ss.contains("TouchHotbar") && !ss.contains("TouchHotbarKeysAbove") && !Es.some((ws => ss.contains(ws)))
    }

    function bs(ss) {
      let {
        left: ws,
        right: Gs,
        height: us,
        rowTop: Es,
        besideBottom: Ks,
        obstacles: bs
      } = ss;
      const os = bs.filter((ss => ss.left < Gs + ns && ss.right > ws - ns));
      let Zs = Ks;
      for (let ns = 0; ns <= os.length; ns++) {
        const ss = os.filter((ss => ss.top < Zs + cs && ss.bottom > Zs - us - cs));
        if (0 === ss.length) break;
        Zs = Math.min(...ss.map((ss => ss.top))) - cs
      }
      return Zs === Ks ? null : Math.ceil(Es - Zs)
    }

    function os(ss) {
      let {
        start: ws,
        end: Gs,
        width: us,
        zoneRight: cs
      } = ss;
      const Es = Math.max(0, Math.floor(Gs - ws - us));
      return null === cs ? 0 : Math.min(Es, Math.max(0, Math.ceil(cs + ns - ws)))
    }

    function Zs(ss) {
      var ws;
      const Gs = ss.querySelector(".JoystickZone"),
        us = null === Gs || void 0 === Gs ? void 0 : Gs.getBoundingClientRect();
      if (!Gs || !us || 0 === us.width) return null;
      const ns = null === (ws = Gs.parentElement) || void 0 === ws ? void 0 : ws.getBoundingClientRect();
      return ns && ns.width > 0 ? Math.min(us.right, ns.left + ns.width * Us) : us.right
    }
    const Us = .35;

    function Ps(ss) {
      return Array.from(ss.children).filter((ss => !ss.classList.contains("HotBarRow")))
    }

    function xs(ss, ws, Gs, us) {
      let ns = ss;
      for (let cs = 0; cs < ws.length; cs++) {
        const ss = Gs(ns),
          cs = ws.filter((ws => ws.left < ss.right && ws.right > ss.left && ws.top < ss.bottom && ws.bottom > ss.top));
        if (0 === cs.length) break;
        ns = us(Math.min(...cs.map((ss => ss.top))))
      }
      return ns
    }

    function qs(ss) {
      return function(ss) {
        const ws = [],
          Gs = (ss, us) => {
            const ns = ss.getBoundingClientRect();
            if (ns.width > 0 && ns.height > 0) ws.push(ss);
            else if (us < 2)
              for (const ws of Array.from(ss.children)) Gs(ws, us + 1)
          };
        for (const us of ss) Gs(us, 0);
        return ws
      }(Ps(ss).flatMap((ss => ss.classList.contains("AuraBarWrapper") ? [] : ss.classList.contains("BottomScreenStatBarList") ? Array.from(ss.children) : [ss]))).filter((ss => !ss.matches(ks)))
    }
    const ks = "[data-over-keys]",
      Qs = 8;

    function Ms(ss, ws, Gs) {
      const us = (ss.top + ss.bottom) / 2;
      let ns = ss.bottom;
      for (let Es = 0; Es <= ws.length; Es++) {
        const Gs = ns - (ss.bottom - ss.top),
          cs = ws.filter((ws => ws.left < ss.right && ws.right > ss.left && ws.top < ns + Qs && ws.bottom > Gs));
        if (0 === cs.length) break;
        const Es = cs.reduce(((ss, ws) => ws.top < ss.top ? ws : ss));
        if (Es.top < us && Es.bottom < ss.bottom) return 0;
        ns = Es.top - Qs
      }
      const cs = Math.ceil(ss.bottom - ns);
      return ss.top - cs < Gs ? 0 : cs
    }

    function ls(ss) {
      const ws = ss.querySelector(".BottomMiddleElements"),
        Gs = ws ? Array.from(ws.querySelectorAll(ks)) : [];
      if (0 === Gs.length || ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const ns = Array.from(ss.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(us.e).filter((ss => null !== ss));
      for (const us of Gs) {
        const ss = us.getBoundingClientRect(),
          ws = parseFloat(us.style.getPropertyValue("--over-keys-lift")) || 0,
          Gs = ss.width > 0 ? Ms({
            left: ss.left,
            top: ss.top + ws,
            right: ss.right,
            bottom: ss.bottom + ws
          }, ns, 0) : 0;
        Gs !== ws && (0 === Gs ? us.style.removeProperty("--over-keys-lift") : us.style.setProperty("--over-keys-lift", `${Gs}px`))
      }
    }

    function Cs(ss, ws) {
      var Gs;
      const us = null === (Gs = ss.querySelector(":scope > .AuraBarWrapper")) || void 0 === Gs ? void 0 : Gs.getBoundingClientRect();
      return (us && us.height > 0 ? us.top : ws) - cs
    }
    const ms = ".BottomScreenMessage, [data-passing-over-row]";

    function gs(ss, ws, Gs, us, ns) {
      const cs = ss => ss.map((ss => ss.getBoundingClientRect())),
        Es = bs({
          ...Gs,
          obstacles: cs(Gs.obstacles.filter((ss => !ss.matches(ms))))
        }),
        Ks = ws.ownerDocument.defaultView,
        os = `${null===Ks||void 0===Ks?void 0:Ks.innerWidth}x${null===Ks||void 0===Ks?void 0:Ks.innerHeight}:${us}:${Math.round(Gs.rowTop)}`,
        Zs = ss.get(ws),
        Us = (null === Zs || void 0 === Zs ? void 0 : Zs.at) === os ? (Ps = Zs.rise, xs = Es, null === Ps ? xs : null === xs ? Ps : Math.max(Ps, xs)) : Es;
      var Ps, xs;
      const qs = bs({
        ...Gs,
        besideBottom: null === Us ? Gs.besideBottom : Gs.rowTop - Us,
        obstacles: cs(Gs.obstacles)
      });
      return ns && ss.set(ws, {
        at: os,
        rise: Us
      }), null !== qs && void 0 !== qs ? qs : Us
    }

    function rs(ss, ws, Gs, us) {
      var ns;
      return (null === ws || void 0 === ws ? void 0 : ws.shift) !== Gs.shift && ss.style.setProperty(us.shift, `${Gs.shift}px`), (null === ws || void 0 === ws ? void 0 : ws.rise) !== Gs.rise && Ds(ss, us.riseClass, us.rise, Gs.rise), (null !== (ns = null === ws || void 0 === ws ? void 0 : ws.shift) && void 0 !== ns ? ns : 0) !== Gs.shift
    }

    function Ds(ss, ws, Gs, us) {
      ss.classList.toggle(ws, null !== us), null === us ? ss.style.removeProperty(Gs) : ss.style.setProperty(Gs, `${us}px`)
    }
  },
  11485: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs,
      h: () => Zs
    });
    var us = Gs(11483);
    const ns = new WeakMap,
      cs = new WeakMap,
      Es = new WeakMap,
      Ks = new WeakMap,
      bs = "(orientation: portrait) and (max-width: 600px)";

    function os(ss, ws) {
      const Gs = ss.getBoundingClientRect();
      if (0 === Gs.width) return null;
      const us = [Gs, ...Array.from(ss.children).filter((ss => !(ss => ws.contains(ss.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(ss))).map((ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0))];
      return {
        left: Math.min(...us.map((ss => ss.left))),
        top: Math.min(...us.map((ss => ss.top))),
        right: Math.max(...us.map((ss => ss.right))),
        bottom: Math.max(...us.map((ss => ss.bottom)))
      }
    }

    function Zs(ss) {
      Us(ss) && Us(ss)
    }

    function Us(ss) {
      var ws, Gs, Zs;
      const Us = ss.documentElement.classList;
      if (!Us.contains("TouchHotbar") || !Us.contains("TouchHotbarKeysAbove") || us.m.some((ss => Us.contains(ss))) || !1 !== (null === (ws = ss.defaultView) || void 0 === ws || null === (Gs = ws.matchMedia) || void 0 === Gs ? void 0 : Gs.call(ws, bs).matches)) return !1;
      const Ps = ss.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        xs = null === Ps || void 0 === Ps ? void 0 : Ps.closest(".BottomMiddleElements"),
        qs = null === Ps || void 0 === Ps ? void 0 : Ps.parentElement,
        ks = null === qs || void 0 === qs ? void 0 : qs.querySelector(".HotBarGameItemsContainer");
      if (!Ps || !xs || !qs || !ks || xs.classList.contains("TouchInventoryOpen") || Ps.querySelector("[data-pressing]")) return !1;
      const Qs = os(Ps, Us),
        Ms = Es.get(xs),
        ls = {
          shift: 0,
          rise: null
        };
      let Cs = 0;
      if (Qs) {
        var ms;
        const ws = ks.getBoundingClientRect(),
          Gs = Qs.right - Qs.left,
          Es = Qs.bottom - Qs.top;
        ls.shift = (0, us.N)({
          start: ws.left,
          end: ws.right,
          width: Gs,
          zoneRight: (0, us.r)(ss)
        });
        const Ks = qs.getBoundingClientRect().top,
          bs = (0, us.q)(xs, Ks),
          os = (0, us.y)(xs).filter((ss => !ss.classList.contains("BottomScreenMessage"))),
          Zs = (null !== (ms = null === Ms || void 0 === Ms ? void 0 : Ms.shift) && void 0 !== ms ? ms : 0) === ls.shift,
          Ps = (ss, ns) => {
            const cs = ws.left + ns;
            return (0, us.u)(ss, xs, {
              left: cs,
              right: cs + Gs,
              height: Es,
              rowTop: Ks,
              besideBottom: bs,
              obstacles: os
            }, `${Math.round(ws.left)}+${ns}:${Math.round(Gs)}x${Math.round(Es)}`, Zs)
          };
        if (ls.rise = Ps(ns, ls.shift), 0 !== ls.shift && (Us.contains("HudMove-shop") || Us.contains("HudMove-bag"))) {
          const ss = ss => null === ss ? bs : Ks - ss;
          Cs = Math.round(ss(Ps(cs, 0)) - ss(ls.rise))
        }
      }
      return Es.set(xs, ls), (null !== (Zs = Ks.get(xs)) && void 0 !== Zs ? Zs : 0) !== Cs && (0 === Cs ? xs.style.removeProperty("--touch-keys-above-moved-drop") : xs.style.setProperty("--touch-keys-above-moved-drop", `${Cs}px`), Ks.set(xs, Cs)), (0, us.I)(xs, Ms, ls, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11470: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Fs,
      i: () => Bs
    });
    var us = Gs(67),
      ns = Gs(25),
      cs = Gs(11452),
      Es = Gs(4020),
      Ks = Gs(11479),
      bs = Gs(5733),
      os = Gs(1307),
      Zs = Gs(11483),
      Us = Gs(11485);
    const Ps = 8,
      xs = 10,
      qs = 6.5;

    function ks(ss) {
      var ws, Gs, us, ns;
      const cs = ss.querySelector(".BottomMiddleElements"),
        Es = null === cs || void 0 === cs || null === (ws = cs.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === ws ? void 0 : ws.getBoundingClientRect();
      if (!cs || !Es || 0 === Es.width || cs.classList.contains("TouchInventoryOpen")) return;
      const bs = null === (Gs = cs.querySelector(":scope > .AuraBarWrapper")) || void 0 === Gs ? void 0 : Gs.getBoundingClientRect(),
        os = parseFloat(null !== (us = null === (ns = ss.defaultView) || void 0 === ns ? void 0 : ns.getComputedStyle(ss.documentElement).fontSize) && void 0 !== us ? us : "") || 16,
        Us = [...(0, Zs.y)(cs), ...Array.from(cs.querySelectorAll(Zs.k)), ...Array.from(cs.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((ss => ss.classList.contains("TouchInventoryKey") ? (0, Ks.e)(ss) : ss.getBoundingClientRect())).filter((ss => null !== ss && ss.right > ss.left && ss.bottom > ss.top)),
        ks = bs && bs.height > 0 ? null : function(ss) {
          let {
            slotsLeft: ws,
            slotsRight: Gs,
            slotsTop: us,
            reach: ns,
            minRoom: cs,
            boxes: Es
          } = ss, Ks = Gs + Ps;
          for (const os of Es) os.left < Gs && os.right > ws && os.top < us && os.bottom > us - ns && (Ks = Math.min(Ks, os.left));
          const bs = Math.floor(Ks - Ps - ws);
          return bs >= cs ? bs : null
        }({
          slotsLeft: Es.left,
          slotsRight: Es.right,
          slotsTop: Es.top,
          reach: qs * os,
          minRoom: xs * os,
          boxes: Us
        }),
        Qs = null === ks ? "" : `${ks}px`;
      cs.style.getPropertyValue("--selected-name-room") !== Qs && (0, Zs.M)(cs, "NameOverSlots", "--selected-name-room", ks)
    }
    var Qs = Gs(11487);

    function Ms(ss) {
      var ws, Gs, us, ns;
      let cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws => (0, Zs.D)({
        ...ss,
        ...ws
      });
      if (ss.shopMoved) {
        const ws = (0, Zs.N)({
            start: ss.slotsLeft,
            end: ss.slotsRight,
            width: ss.width,
            zoneRight: ss.zoneRight
          }),
          Gs = ss.slotsLeft + ws;
        return {
          overSlots: !0,
          shift: ws,
          rise: cs({
            overSlots: !0,
            left: Gs,
            right: Gs + ss.width,
            height: ss.height,
            besideBottom: ss.besideBottom
          })
        }
      }
      const Es = null !== (ws = ss.endLift) && void 0 !== ws ? ws : 0,
        Ks = Math.min(null !== (Gs = ss.roomWidth) && void 0 !== Gs ? Gs : ss.width, ss.width),
        bs = Math.min(null !== (us = ss.roomHeight) && void 0 !== us ? us : ss.height, ss.height),
        os = Es > 0 || Ks !== ss.width || bs !== ss.height,
        Us = {
          overSlots: !1,
          left: ss.endRight - Ks,
          right: ss.endRight,
          height: bs,
          besideBottom: ss.endBottom,
          judge: os
        },
        Ps = function(ss, ws, Gs, us) {
          const ns = Zs.e;
          return ms(ss, ws, Gs, us, ss.touchKeys, ns, (ss => ({
            left: ws.left - ns,
            top: ss - ws.height - ns,
            right: ws.right + ns,
            bottom: ss + ns
          })))
        }(ss, Us, cs(Us), cs);
      if (!os) return {
        overSlots: !1,
        shift: 0,
        rise: ls(ss, Cs(ss, Us, Ps, cs))
      };
      const xs = ss.endBottom - Es,
        qs = null === Ps ? xs : Math.min(xs, ss.rowTop - Ps),
        ks = {
          overSlots: !1,
          left: ss.endRight - ss.width,
          right: ss.endRight,
          height: ss.height,
          besideBottom: qs
        },
        Qs = qs === xs ? cs(ks) : null !== (ns = cs(ks)) && void 0 !== ns ? ns : Math.ceil(ss.rowTop - qs);
      return {
        overSlots: !1,
        shift: 0,
        rise: ls(ss, Cs(ss, ks, Qs, cs))
      }
    }

    function ls(ss, ws) {
      return null === ws ? null : Math.min(ws, Math.max(0, Math.floor(ss.rowTop - ss.height)))
    }

    function Cs(ss, ws, Gs, us) {
      var ns;
      const cs = ws.right - Math.max(ss.width, gs);
      return ms(ss, ws, Gs, us, null !== (ns = ss.keyFaces) && void 0 !== ns ? ns : [], Zs.i, (Gs => ({
        left: cs,
        top: Gs - Math.max(ss.height, gs),
        right: ws.right,
        bottom: Gs
      })))
    }

    function ms(ss, ws, Gs, us, ns, cs, Es) {
      return (0, Zs.H)(Gs, ns, (Gs => Es(null === Gs ? ws.besideBottom : ss.rowTop - Gs)), (Gs => {
        var ns;
        const Es = Gs - cs;
        return null !== (ns = us({
          ...ws,
          besideBottom: Es,
          judge: !0
        })) && void 0 !== ns ? ns : Math.ceil(ss.rowTop - Es)
      }))
    }
    const gs = 36,
      rs = 6,
      Ds = new WeakMap,
      ys = new WeakMap;

    function Fs(ss) {
      zs(ss) && zs(ss), (0, Us.h)(ss), (0, Qs.c)(ss), (0, Zs.w)(ss), ks(ss)
    }

    function zs(ss) {
      var ws, Gs, us;
      const ns = ss.documentElement.classList;
      if (!(0, Zs.v)(ns) || ns.contains("HudMove-shop") && (null === (ws = ss.defaultView) || void 0 === ws || null === (Gs = ws.matchMedia) || void 0 === Gs || !Gs.call(ws, os.g).matches)) return !1;
      const cs = ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Es = null === cs || void 0 === cs ? void 0 : cs.parentElement,
        Ks = null === cs || void 0 === cs ? void 0 : cs.closest(".BottomMiddleElements"),
        bs = null === Ks || void 0 === Ks ? void 0 : Ks.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!cs || !Es || !Ks || !bs || Ks.classList.contains("TouchInventoryOpen")) return !1;
      const Us = cs.getBoundingClientRect(),
        Ps = function(ss) {
          const ws = ss.querySelector(".BagKey"),
            Gs = ws.offsetHeight;
          if (0 === Gs) return null;
          const us = ss.getBoundingClientRect(),
            ns = Math.max(0, ws.getBoundingClientRect().height - Gs);
          return {
            right: us.right,
            bottom: us.bottom - Gs - rs,
            lift: ns
          }
        }(Es);
      if (0 === Us.width || null === Ps) return !1;
      const xs = bs.getBoundingClientRect(),
        qs = Es.getBoundingClientRect().top,
        ks = Ds.get(Ks),
        Qs = (0, Zs.y)(Ks),
        ls = Ms({
          slotsLeft: xs.left,
          slotsRight: xs.right,
          width: Us.width,
          height: Us.height,
          roomWidth: cs.offsetWidth || Us.width,
          roomHeight: cs.offsetHeight || Us.height,
          zoneRight: (0, Zs.r)(ss),
          rowTop: qs,
          besideBottom: (0, Zs.q)(Ks, qs),
          obstacles: [],
          endRight: Ps.right,
          endBottom: Ps.bottom,
          endLift: Ps.lift,
          touchKeys: es(ss),
          keyFaces: Os(ss),
          shopMoved: ns.contains("HudMove-shop")
        }, (ss => {
          var ws;
          const {
            overSlots: Gs,
            judge: us = !1
          } = ss, ns = Math.round(ss.left - xs.left);
          return (0, Zs.u)(ys, Ks, {
            ...ss,
            rowTop: qs,
            obstacles: Qs
          }, `${Gs?`slots ${ns}`:`end ${Math.round(Ps.bottom-ss.besideBottom)}`}:${Math.round(ss.right-ss.left)}x${Math.round(ss.height)}`, !us && (null !== (ws = null === ks || void 0 === ks ? void 0 : ks.overSlots) && void 0 !== ws && ws) === Gs && (!Gs || (null === ks || void 0 === ks ? void 0 : ks.shift) === ns))
        }));
      Ds.set(Ks, ls), (null === ks || void 0 === ks ? void 0 : ks.overSlots) !== ls.overSlots && Ks.classList.toggle("ShopOverSlots", ls.overSlots);
      return (0, Zs.I)(Ks, ks, ls, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (us = null === ks || void 0 === ks ? void 0 : ks.overSlots) && void 0 !== us && us) !== ls.overSlots
    }

    function Os(ss) {
      return Array.from(ss.querySelectorAll(Is)).flatMap((ss => {
        const ws = ss.firstElementChild ? (0, Ks.b)(ss) : null;
        return ws && ws.right > ws.left && ws.bottom > ws.top ? [ws] : []
      }))
    }
    const Is = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function es(ss) {
      return Array.from(ss.querySelectorAll(Is)).flatMap((ss => {
        const ws = ss.getBoundingClientRect();
        return ws.width > 0 && ws.height > 0 ? [(0, cs.f)(ws)] : []
      }))
    }

    function Bs(ss, ws, Gs) {
      (0, us.useLayoutEffect)((() => {
        var ws;
        const us = null === (ws = ss.current) || void 0 === ws ? void 0 : ws.closest(".BottomMiddleElements");
        if (!us || Gs) return;
        const cs = new ResizeObserver((() => {
          qs(!1)
        }));
        let Ks = "";
        const os = new MutationObserver((ss => {
            const ws = (0, Qs.g)(ss[0].target);
            ws !== Ks && (Ks = ws, qs(!1))
          })),
          Us = () => {
            cs.disconnect(), os.disconnect();
            const ss = document.querySelector(".JoystickZone"),
              ws = null === ss || void 0 === ss ? void 0 : ss.querySelector(".Joystick");
            ws && (Ks = (0, Qs.g)(ws), os.observe(ws, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const Gs of [ss, document.querySelector(".BottomRightElements"), us, us.querySelector(".HotBarGameItemsContainer"), ...(0, Zs.y)(us), ...us.querySelectorAll(Zs.k)]) Gs && cs.observe(Gs)
          };
        let Ps = null,
          xs = !1;
        const qs = ss => {
            xs ||= ss, Ps ??= requestAnimationFrame((() => {
              Ps = null, xs && (xs = !1, Us()), Fs(document)
            }))
          },
          ks = new MutationObserver((() => {
            qs(!0)
          }));
        ks.observe(us, {
          childList: !0
        });
        for (const ss of (0, Zs.C)(us)) ks.observe(ss, {
          childList: !0,
          subtree: !0
        });
        Fs(document), Us();
        const Ms = () => {
            qs(!0)
          },
          ls = [(0, ns.n)(Es.f, Ms), (0, ns.n)(bs.d, Ms)],
          Cs = new MutationObserver((() => {
            qs(!1)
          }));
        return ss.current && Cs.observe(ss.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          Cs.disconnect(), null !== Ps && cancelAnimationFrame(Ps), cs.disconnect(), os.disconnect(), ks.disconnect();
          for (const ss of ls) ss()
        }
      }), [ss, ws, Gs])
    }
  },
  11487: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ks,
      g: () => qs
    });
    var us = Gs(11452),
      ns = Gs(11483),
      cs = Gs(11485),
      Es = Gs(6184);
    const Ks = 36;

    function bs(ss, ws, Gs, cs) {
      var Es, Ks;
      let bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ns.e;
      if (!ws) return {
        x: 0,
        y: 0
      };
      const os = {
        left: ws.left - bs,
        top: ws.top - bs,
        right: ws.right + bs,
        bottom: ws.bottom + bs
      };
      if (!(0, us.m)(ss, os, 0)) return {
        x: 0,
        y: 0
      };
      const Zs = [{
          x: 0,
          y: os.top - ss.bottom
        }, {
          x: 0,
          y: os.bottom - ss.top
        }, {
          x: os.left - ss.right,
          y: 0
        }, {
          x: os.right - ss.left,
          y: 0
        }].sort(((ss, ws) => Math.abs(ss.x) + Math.abs(ss.y) - (Math.abs(ws.x) + Math.abs(ws.y)))),
        Us = ws => ({
          left: ss.left + ws.x,
          top: ss.top + ws.y,
          right: ss.right + ws.x,
          bottom: ss.bottom + ws.y
        }),
        Ps = ss => {
          const ws = Us(ss);
          return ws.left >= Gs.left && ws.top >= Gs.top && ws.right <= Gs.right && ws.bottom <= Gs.bottom
        },
        xs = null !== (Es = null !== (Ks = Zs.find((ss => Ps(ss) && (ss => !cs.some((ws => (0, us.m)(Us(ss), ws, 0))))(ss)))) && void 0 !== Ks ? Ks : Zs.find(Ps)) && void 0 !== Es ? Es : Zs[0];
      return {
        x: Math.round(xs.x),
        y: Math.round(xs.y)
      }
    }

    function os(ss, ws, Gs, cs) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ns.e;
      if (!ws || !(0, us.m)(ss, {
          left: ws.left - Es,
          top: ws.top - Es,
          right: ws.right + Es,
          bottom: ws.bottom + Es
        }, 0)) return {
        x: 0,
        y: 0
      };
      const Ks = (0, ns.H)(Math.floor(ws.top - Es - ss.bottom), cs, (ws => ({
        left: ss.left,
        top: ss.top + ws,
        right: ss.right,
        bottom: ss.bottom + ws
      })), (ws => Math.floor(ws - Es - ss.bottom)));
      return ss.top + Ks >= Gs.top ? {
        x: 0,
        y: Ks
      } : {
        x: 0,
        y: 0
      }
    }
    const Zs = new WeakMap,
      Us = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Ps(ss, ws) {
      var Gs;
      const us = `${ws.x},${ws.y}`;
      if ((null !== (Gs = Zs.get(ss)) && void 0 !== Gs ? Gs : "0,0") !== us) {
        Zs.set(ss, us);
        for (const [Gs, ns] of [
            [Us[0], 0 === ws.x ? "" : `${ws.x}px`],
            [Us[1], 0 === ws.y ? "" : `${ws.y}px`],
            [Us[2], "0,0" === us ? "" : "1"]
          ]) "" === ns ? ss.style.removeProperty(Gs) : ss.style.setProperty(Gs, ns)
      }
    }
    const xs = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function qs(ss) {
      const {
        classList: ws,
        style: Gs
      } = ss, us = ws.contains("Resting") || ws.contains("AutorunHome");
      return [ws.contains("Resting"), us, Gs.display, Gs.width, us ? Gs.transform : "" !== Gs.transform].join("|")
    }

    function ks(ss) {
      var ws;
      const Gs = ss.documentElement.classList,
        us = ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Zs = null === us || void 0 === us ? void 0 : us.closest(".BottomMiddleElements"),
        Us = null !== Zs && void 0 !== Zs ? Zs : ss.querySelector(".BottomMiddleElements"),
        qs = ss.defaultView,
        ks = (0, ns.v)(Gs) && !Gs.contains("HudMove-shop");
      if (!us || !Zs || !qs || !Gs.contains("TouchHotbar") || !ks && (!Gs.contains("TouchHotbarKeysAbove") || !0 !== (null === (ws = qs.matchMedia) || void 0 === ws ? void 0 : ws.call(qs, cs.e).matches)) || "hidden" === getComputedStyle(us).visibility) return void(Us && Ps(Us, {
        x: 0,
        y: 0
      }));
      if (us.closest(".InventoryOpen") || ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Qs = function(ss, ws) {
        const Gs = ss.querySelector(".JoystickZone .Joystick"),
          us = null === Gs || void 0 === Gs ? void 0 : Gs.closest(".JoystickZone");
        if (!Gs || !us) return null;
        const ns = Gs.classList.contains("Resting"),
          cs = ns && ss.documentElement.classList.contains(Es.d),
          Ks = function(ss) {
            let {
              resting: ws,
              shown: Gs,
              placed: us
            } = ss;
            return ws ? Gs ? "drawn" : "none" : Gs ? us ? "hold" : "drawn" : "placeholder"
          }({
            resting: ns || Gs.classList.contains("AutorunHome"),
            shown: !cs && "none" !== ws.getComputedStyle(Gs).display,
            placed: "" !== Gs.style.transform
          });
        if ("hold" === Ks || "none" === Ks) return "hold" === Ks ? "hold" : null;
        const bs = us.getBoundingClientRect();
        if (0 === bs.width || 0 === bs.height) return null;
        const os = "drawn" === Ks && (ns || Gs.classList.contains("AutorunHome")) ? function(ss, ws) {
          const Gs = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(ss.style.transform),
            us = parseFloat(ss.style.width);
          if (!Gs || !(us > 0)) return null;
          const ns = ws.left + Number(Gs[1]),
            cs = ws.top + Number(Gs[2]);
          return {
            left: ns,
            top: cs,
            right: ns + us,
            bottom: cs + us
          }
        }(Gs, bs) : null;
        if (os) return os;
        if ("drawn" === Ks) {
          var Zs;
          const ss = (null !== (Zs = Gs.querySelector(".JoystickBase")) && void 0 !== Zs ? Zs : Gs).getBoundingClientRect();
          return ss.width > 0 ? {
            left: ss.left,
            top: ss.top,
            right: ss.right,
            bottom: ss.bottom
          } : null
        }
        const Us = parseFloat(Gs.style.width);
        if (!(Us > 0)) return null;
        const Ps = bs.left + .15 * ws.innerWidth,
          xs = bs.top + .5 * ws.innerHeight;
        return {
          left: Ps,
          top: xs,
          right: Ps + Us,
          bottom: xs + Us
        }
      }(ss, qs);
      if ("hold" === Qs) return;
      Ps(Zs, {
        x: 0,
        y: 0
      });
      const Ms = us.getBoundingClientRect();
      if (0 === Ms.width) return;
      const ls = {
          left: Math.min(Ms.left, Ms.right - Ks),
          top: Math.min(Ms.top, Ms.bottom - Ks),
          right: Ms.right,
          bottom: Ms.bottom
        },
        Cs = ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        ms = Cs && "hidden" !== getComputedStyle(Cs).visibility ? Cs.getBoundingClientRect() : null,
        gs = ms && ms.width > 0 && ms.height > 0 ? [{
          left: ms.left,
          top: Math.min(ms.top, ms.bottom - Ks),
          right: Math.max(ms.right, ms.left + Ks),
          bottom: ms.bottom
        }] : [],
        rs = ks ? (0, ns.y)(Zs) : [],
        Ds = gs.concat(Array.from(ss.querySelectorAll(xs)).concat(rs).flatMap((ss => {
          const ws = ss.getBoundingClientRect();
          return ws.width > 0 && ws.height > 0 ? [{
            left: ws.left,
            top: ws.top,
            right: ws.right,
            bottom: ws.bottom
          }] : []
        })));
      Ps(Zs, (ks ? os : bs)(ls, Qs, {
        left: 0,
        top: 0,
        right: qs.innerWidth,
        bottom: qs.innerHeight
      }, Ds))
    }
  },
  11479: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ps,
      e: () => Us,
      g: () => ks
    });
    var us = Gs(67),
      ns = Gs(25),
      cs = Gs(11452),
      Es = Gs(4020),
      Ks = Gs(11462),
      bs = Gs(11454),
      os = Gs(5733);

    function Zs(ss) {
      const ws = ss.getBoundingClientRect();
      return ws.width > 0 && ws.height > 0 ? (0, cs.f)(ws) : null
    }

    function Us(ss) {
      if (ss.classList.contains("TouchInventoryKey") && ss.classList.contains("Hidden")) return null;
      const ws = ss.ownerDocument.documentElement.classList,
        Gs = ss.classList.contains("ShopKey") ? "HudHide-shop" : ss.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Gs && (ws.contains(Gs) || ws.contains("HudHide-inventory")) ? null : Zs(ss)
    }

    function Ps(ss) {
      const ws = Zs(ss),
        Gs = ss.firstElementChild;
      if (null === ws) return null;
      const {
        x: us,
        y: ns
      } = (0, cs.b)(ws), Es = Gs.offsetWidth / 2, Ks = Gs.offsetHeight / 2;
      return {
        left: us - Es,
        top: ns - Ks,
        right: us + Es,
        bottom: ns + Ks
      }
    }
    const xs = `.TouchInventoryKey, .TouchSprintKey, ${Es.e}`;

    function qs(ss, ws) {
      const Gs = ws.map((ws => {
        const Gs = ss.ownerDocument.createElement("div");
        return Gs.className = `TouchSlotProbe TouchSlot${ws}`, {
          slot: ws,
          probe: Gs
        }
      }));
      ss.append(...Gs.map((ss => {
        let {
          probe: ws
        } = ss;
        return ws
      })));
      try {
        const us = Gs.map((ss => {
          let {
            slot: ws,
            probe: Gs
          } = ss;
          return {
            slot: ws,
            face: Zs(Gs)
          }
        }));
        if (us.every((ss => {
            let {
              face: ws
            } = ss;
            return null === ws
          }))) return null;
        const ns = [...ss.querySelectorAll(":scope > .TouchKeyHit")].filter((ss => ss.classList.contains("BoostKey") || !ws.some((ws => ss.classList.contains(`TouchSlot${ws}`))))).map(Ps),
          Es = [...ss.ownerDocument.querySelectorAll(xs)].map(Us);
        return function(ss, ws) {
          const Gs = [...ws],
            us = [],
            ns = [];
          for (const {
              face: Ks,
              slot: os
            }
            of ss) null !== Ks && (Gs.some((ss => (0, cs.m)(Ks, ss, bs.c))) ? ns.push(os) : (us.push(os), Gs.push(Ks)));
          const Es = [...us, ...ns];
          return ss.map((ss => {
            let {
              slot: ws,
              face: Gs
            } = ss;
            return null === Gs ? ws : Es.shift()
          }))
        }(us, [...ns, ...Es].filter((ss => null !== ss)))
      } finally {
        for (const {
            probe: ss
          }
          of Gs) ss.remove()
      }
    }

    function ks(ss, ws) {
      const [Gs, cs] = (0, us.useState)((() => (0, Ks.q)(ss)));
      return (0, us.useLayoutEffect)((() => {
        var Gs;
        const us = ws.current;
        if (!us) return;
        const bs = (0, Ks.q)(ss),
          Zs = () => {
            const ss = qs(us, bs);
            cs((ws => {
              const Gs = null !== ss && void 0 !== ss ? ss : ws.length === bs.length ? ws : bs;
              return Gs.join() === ws.join() ? ws : Gs
            }))
          };
        Zs(), window.addEventListener("resize", Zs);
        const Us = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Zs);
        null === Us || void 0 === Us || Us.observe(null !== (Gs = us.closest(".BottomRightElements")) && void 0 !== Gs ? Gs : us);
        const Ps = [(0, ns.n)(Es.f, Zs), (0, ns.n)(os.d, Zs), (0, ns.n)(Es.t, Zs)];
        return () => {
          window.removeEventListener("resize", Zs), null === Us || void 0 === Us || Us.disconnect();
          for (const ss of Ps) ss()
        }
      }), [ss, ws]), Gs.length === (0, Ks.q)(ss).length ? Gs : (0, Ks.q)(ss)
    }
  },
  11452: (ss, ws, Gs) => {
    Gs.d(ws, {
      D: () => os,
      H: () => qs,
      L: () => cs,
      b: () => ns,
      c: () => Ks,
      f: () => us,
      i: () => ks,
      m: () => xs,
      o: () => Zs,
      s: () => Es,
      u: () => Qs,
      x: () => Us,
      y: () => bs,
      z: () => Ps
    });
    const us = ss => ({
      left: ss.left,
      top: ss.top,
      right: ss.right,
      bottom: ss.bottom
    });

    function ns(ss) {
      return {
        x: (ss.left + ss.right) / 2,
        y: (ss.top + ss.bottom) / 2
      }
    }

    function cs(ss) {
      return 0 === ss.length ? null : ss.reduce(((ss, ws) => ({
        left: Math.min(ss.left, ws.left),
        top: Math.min(ss.top, ws.top),
        right: Math.max(ss.right, ws.right),
        bottom: Math.max(ss.bottom, ws.bottom)
      })))
    }

    function Es(ss, ws) {
      const Gs = Math.max(0, (ws - (ss.right - ss.left)) / 2),
        us = Math.max(0, (ws - (ss.bottom - ss.top)) / 2);
      return {
        left: ss.left - Gs,
        top: ss.top - us,
        right: ss.right + Gs,
        bottom: ss.bottom + us
      }
    }

    function Ks(ss, ws) {
      return ws.x >= ss.left && ws.x <= ss.right && ws.y >= ss.top && ws.y <= ss.bottom
    }

    function bs(ss, ws, Gs) {
      let us = null,
        cs = 1 / 0;
      for (const {
          id: ns,
          box: Es
        }
        of ws) {
        const ws = (Es.right - Es.left) * (Es.bottom - Es.top);
        Ks(Es, ss) && ws < cs && (cs = ws, us = ns)
      }
      if (null !== us) return us;
      let bs = 1 / 0;
      for (const {
          id: os,
          box: Zs
        }
        of ws) {
        if (!Ks(Es(Zs, Gs), ss)) continue;
        const ws = ns(Zs),
          cs = Math.hypot(ss.x - ws.x, ss.y - ws.y);
        cs < bs && (bs = cs, us = os)
      }
      return us
    }

    function os(ss, ws, Gs) {
      return {
        left: Gs.left,
        top: Gs.top,
        right: ss - Gs.right,
        bottom: ws - Gs.bottom
      }
    }

    function Zs(ss, ws, Gs, us) {
      const ns = (ss, ws, Gs) => Math.max(Math.min(ws, 0), Math.min(Math.max(Gs, 0), ss));
      return {
        x: ns(ws, us.left - ss.left, us.right - ss.right),
        y: ns(Gs, us.top - ss.top, us.bottom - ss.bottom)
      }
    }

    function Us(ss, ws, Gs, us, ns) {
      const cs = ss.dx * us + ws,
        Es = ss.dy * ns + Gs,
        Ks = ss => Math.max(-1, Math.min(1, ss));
      return {
        dx: Ks(cs / us),
        dy: Ks(Es / ns)
      }
    }

    function Ps(ss, ws, Gs, us) {
      return ws <= 0 || Gs <= 0 ? 1 : Math.max(.05, Math.min(1, ss / ws, us / Gs))
    }

    function xs(ss, ws, Gs) {
      return Math.min(ss.right, ws.right) - Math.max(ss.left, ws.left) > Gs && Math.min(ss.bottom, ws.bottom) - Math.max(ss.top, ws.top) > Gs
    }

    function qs(ss, ws) {
      const Gs = (ss, ws, Gs, us) => ws - ss > us - Gs ? Gs - ss > ws - us ? us - ws : Gs - ss : ss < Gs ? Gs - ss : ws > us ? us - ws : 0;
      return {
        x: Gs(ss.left, ss.right, ws.left, ws.right),
        y: Gs(ss.top, ss.bottom, ws.top, ws.bottom)
      }
    }

    function ks(ss, ws, Gs) {
      return xs(ss, {
        left: 0,
        top: 0,
        right: ws,
        bottom: Gs
      }, 0)
    }

    function Qs(ss, ws) {
      let {
        avoid: Gs = null,
        bounds: us = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, ns = 0, cs = 1 / 0;
      return ss.forEach(((ss, Es) => {
        const Ks = ws.filter((ws => xs(ss, ws, 0))).length,
          bs = null !== us && (ss.left < us.left || ss.top < us.top || ss.right > us.right || ss.bottom > us.bottom),
          os = Ks + (Gs && xs(ss, Gs, 0) ? 1e3 : 0) + (bs ? 1e6 : 0);
        os < cs && (ns = Es, cs = os)
      })), ns
    }
  },
  11448: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => Us,
      e: () => Ks,
      h: () => ms,
      i: () => Cs,
      j: () => ls,
      k: () => bs,
      m: () => qs,
      n: () => Zs,
      p: () => rs,
      r: () => gs,
      t: () => os,
      u: () => xs,
      y: () => Ps
    });
    var us = Gs(11452),
      ns = Gs(3949);
    const cs = {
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
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(ns.F.map((ss => [ss, "menu"])))
      },
      Es = ss => ns.v.filter((ws => cs[ws] === ss)),
      Ks = new Set(Es("cluster")),
      bs = new Set(Es("inventory")),
      os = ss => "inventory" === ss || bs.has(ss),
      Zs = ss => {
        const ws = cs[ss];
        return void 0 === ws ? [] : [ws, ...Zs(ws)]
      },
      Us = ss => [ss, ...Zs(ss)],
      Ps = (ss, ws, Gs) => "bag" === ss && ws ? Gs("inventory") ? ["inventory"] : Gs("shop") ? [ss, "shop"] : [ss] : [ss],
      xs = (ss, ws, Gs, ns) => {
        const cs = ss => {
          const cs = ws[ss],
            {
              x: Es,
              y: Ks
            } = cs && ns(ss) ? (0, us.H)(cs, Gs) : {
              x: 0,
              y: 0
            };
          return cs && {
            left: cs.left + Es,
            top: cs.top + Ks,
            right: cs.right + Es,
            bottom: cs.bottom + Ks
          }
        };
        return ss.flatMap((ss => {
          const Es = ws[ss];
          if ("inventory" !== ss || !Es || Es.right - Es.left <= Gs.right - Gs.left && Es.bottom - Es.top <= Gs.bottom - Gs.top) return [ss];
          const [Ks, bs] = [cs("shop"), cs("bag")];
          return Ks && bs && !(0, us.m)(Ks, bs, 0) ? ["shop", "bag"].filter(ns) : [ss]
        }))
      },
      qs = new Map([
        ["cluster", Ks],
        ["inventory", bs]
      ]),
      ks = ["cluster"],
      Qs = [...ks, ...ns.v.filter((ss => !ks.includes(ss) && !cs[ss]))],
      Ms = ss => [ss, ...Es(ss).flatMap(Ms)],
      ls = Qs.flatMap(Ms).map((ss => ({
        id: ss,
        label: `hudLayout:${ss}`,
        ...ns.r[ss],
        parent: cs[ss]
      }))),
      Cs = Object.fromEntries(ls.map((ss => [ss.id, ss]))),
      ms = "data-hud-el";

    function gs(ss, ws, Gs, us) {
      const ns = Gs(function(ss, ws) {
          return "attack" !== ss || ws ? Cs[ss].label : "hudLayout:attackContext"
        }(ss, ws)),
        cs = us[ss];
      return cs ? Gs("hudLayout:slotWithKey", {
        slot: ns,
        key: cs
      }) : ns
    }

    function rs(ss, ws, Gs, us) {
      return ss.map((ss => gs(ss, ws, Gs, us))).join(", ")
    }
  },
  11462: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => bs,
      e: () => Ks,
      i: () => cs,
      m: () => ns,
      q: () => Es,
      u: () => Ps,
      w: () => os,
      y: () => Us,
      z: () => Zs
    });
    var us = Gs(3949);
    const ns = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      cs = {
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

    function Es(ss) {
      return ss ? ["X"] : ["P", "X"]
    }
    const Ks = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: us.F,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function bs(ss, ws, Gs) {
      const us = ss.querySelector(".InGameUi .TouchComponentsButtons");
      if (!us) return Ks;
      const cs = {},
        Es = {};
      for (const Ks of ns) {
        const ss = us.querySelector(`.TouchSlot${Ks} > .TouchKey`);
        if (ss) {
          var bs, os;
          cs[Ks] = ss.cloneNode(!0);
          const ws = (null !== (bs = null === (os = ss.querySelector(".TouchKeyLabel")) || void 0 === os ? void 0 : os.textContent) && void 0 !== bs ? bs : "").split(/\s+/).filter((ss => !/[\d\xd7]/.test(ss))).join(" ");
          ws && (Es[Ks] = ws)
        }
      }
      const Zs = ws => {
          const Gs = ss.querySelector(`.InGameUi ${ws}`);
          return null !== Gs && !Gs.classList.contains("Hidden")
        },
        Us = [...ss.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ss => ss.cloneNode(!0)));
      return {
        faces: Object.keys(cs).length > 0 ? cs : null,
        names: Es,
        shop: Zs(".TouchInventoryKey.ShopKey"),
        bag: Zs(".TouchInventoryKey.BagKey"),
        sprint: Zs(".TouchSprintHit"),
        items: Us.length > 0 ? Us : null,
        rowIcons: ws,
        pinnedIcons: Gs
      }
    }

    function os(ss, ws) {
      const {
        faces: Gs
      } = ss;
      return null === Gs || ns.some((ss => cs[ss] === ws && void 0 !== Gs[ss]))
    }

    function Zs(ss, ws) {
      const Gs = {};
      for (const us of [...Es(ws), "G"]) {
        const ws = ss.names[us];
        ws && (Gs[cs[us]] = ws)
      }
      return Gs
    }

    function Us(ss, ws) {
      const {
        faces: Gs
      } = ss;
      if (null === Gs) return [];
      const us = new Set(Object.keys(Gs).map((ss => cs[ss])));
      return Es(ws).filter((ss => !us.has(cs[ss])))
    }

    function Ps(ss, ws) {
      ss.replaceChildren(...[...ws.childNodes].map((ss => ss.cloneNode(!0))))
    }
  },
  11454: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      d: () => Zs
    });
    var us = Gs(11452),
      ns = Gs(11448),
      cs = Gs(3949),
      Es = Gs(4010);
    const Ks = 2,
      bs = new Set(["effects"]),
      os = (ss, ws, Gs) => {
        const us = (0, ns.n)(ws).includes(ss) ? ss : (0, ns.n)(ss).includes(ws) ? ws : null;
        if (null === us || "joystick" === us || "chat" === us) return !1;
        const Ks = us === ss ? ws : ss;
        if ("menu" === us) return (0, Es.y)(Ks, Gs.hudElements[Ks]);
        if ("hotbar" !== us || !(0, ns.t)(Ks)) return !0;
        if ((0, cs.M)(Gs.hudElements[Ks]) || (0, cs.M)(Gs.hudElements.inventory)) return !1;
        return !(Gs.hudLocked.includes(Ks) || Gs.hudLocked.includes("inventory")) || (0, cs.J)(Gs.hudElements.hotbar)
      };

    function Zs(ss, ws, Gs, Zs) {
      const Us = ss => (0, ns.B)(ss).some((ss => (0, cs.o)(Gs.hudElements, ss) || (0, Es.v)(ss, Gs, Zs)));
      if (Us(ss) || bs.has(ss)) return [];
      const Ps = ss => {
          var ws, us;
          return "shop" === ss && 1 !== (null !== (ws = null === (us = Gs.hudElements.bag) || void 0 === us ? void 0 : us[2]) && void 0 !== ws ? ws : 1) || (0, ns.B)(ss).some((ss => void 0 !== Gs.hudElements[ss]))
        },
        xs = ns.m.get(ss),
        qs = ws.filter((ws => {
          let {
            id: Gs
          } = ws;
          return xs ? xs.has(Gs) && !Us(Gs) : Gs === ss
        })),
        ks = new Set;
      for (const ns of ws) ns.id === ss || null !== xs && void 0 !== xs && xs.has(ns.id) || ks.has(ns.id) || Us(ns.id) || bs.has(ns.id) || qs.some((ss => {
        let {
          id: ws,
          box: cs
        } = ss;
        return !os(ws, ns.id, Gs) && (Ps(ws) || Ps(ns.id)) && (0, us.m)(cs, ns.box, Ks)
      })) && ks.add(ns.id);
      return [...ks]
    }
  },
  11204: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      c: () => us
    });
    const us = "controllerOpenKeyboard",
      ns = "controllerKeyboardVisible"
  },
  11317: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ms,
      f: () => gs,
      j: () => ms,
      n: () => Cs,
      q: () => rs,
      t: () => Ds
    });
    var us = Gs(418),
      ns = Gs(67),
      cs = Gs(1730),
      Es = Gs(1389),
      Ks = Gs(25),
      bs = Gs(41),
      os = Gs(11314);
    const Zs = "quickChatPhrases",
      Us = "quickChatCustomPhrasesChanged",
      Ps = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      xs = ss => {
        if ("string" !== typeof ss) return null;
        const ws = ss.trim().slice(0, us.sd).trim();
        return "" === ws || ws.startsWith("/") ? null : ws
      },
      qs = ss => {
        const ws = {};
        if (!Array.isArray(ss)) return ws;
        for (const Gs of ss) {
          if (!Array.isArray(Gs)) continue;
          const ss = os.d.find((ss => Ps[ss] === Gs[0])),
            us = xs(Gs[1]);
          void 0 !== ss && null !== us && (ws[ss] = us)
        }
        return ws
      };
    let ks = qs(bs.f.getItem(Zs));
    const Qs = () => {
      ks = qs(bs.f.getItem(Zs))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ss => {
      ss.key !== bs.f.userKeyToStorageKey(Zs) && null !== ss.key || (Qs(), Ks.j.bo(Us, ks))
    }));
    const Ms = () => ks,
      ls = ss => {
        ks = ss;
        const ws = (ss => os.d.flatMap((ws => {
          const Gs = ss[ws];
          return void 0 === Gs ? [] : [
            [Ps[ws], Gs]
          ]
        })))(ss);
        0 === ws.length ? bs.f.removeItem(Zs) : bs.f.setItem(Zs, ws), Ks.j.bo(Us, ss)
      },
      Cs = (ss, ws, Gs) => {
        const us = xs(ws),
          ns = {
            ...ks
          };
        null === us || us === Gs ? delete ns[ss] : ns[ss] = us, ns[ss] !== ks[ss] && ls(ns)
      },
      ms = ss => {
        if (void 0 !== ks[ss]) {
          const ws = {
            ...ks
          };
          delete ws[ss], ls(ws)
        }
      },
      gs = () => {
        Object.keys(ks).length > 0 && ls({})
      },
      rs = () => (0, cs.k)(Us, ks),
      Ds = () => {
        const {
          t: ss
        } = (0, Es.B)(), ws = rs();
        return (0, ns.useMemo)((() => os.d.map((Gs => {
          var us;
          return null !== (us = ws[Gs]) && void 0 !== us ? us : ss(Gs)
        }))), [ss, ws])
      }
  },
  11314: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => us,
      h: () => ns
    });
    const us = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const ns = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(ss) {
          return !(ss - this.lastSendMs < 2e3) && (this.lastSendMs = ss, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      cs = (ss, ws, Gs) => {
        if (!ss.startsWith("/")) return [];
        const us = [];
        for (let ns = ws.length - 1; ns >= 0 && us.length < Gs; ns--) {
          const Gs = ws[ns].trim();
          Gs.startsWith(ss) && Gs !== ss && !us.includes(Gs) && us.push(Gs)
        }
        return us
      }
  },
  11432: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      e: () => bs
    });
    var us = Gs(22),
      ns = Gs(1593),
      cs = Gs(100);
    const Es = {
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
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function Ks() {
      return (0, cs.isMobile)() && "function" === typeof navigator.vibrate
    }
    const bs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, ws) {
        var Gs;
        if (!this.deps.enabled()) return;
        const us = Es[ss],
          ns = null !== ws && void 0 !== ws ? ws : us.pattern;
        if (null === ns) return void console.warn("No vibration pattern for", ss);
        const cs = this.deps.now();
        cs - this.lastAnyAt < 40 && us.priority < this.playingPriority || cs - (null !== (Gs = this.lastAt.get(ss)) && void 0 !== Gs ? Gs : -1 / 0) < us.minGapMs || cs < this.playingUntil && us.priority < this.playingPriority || (this.lastAt.set(ss, cs), this.lastAnyAt = cs, this.playingUntil = cs + ns.reduce(((ss, ws) => ss + ws), 0), this.playingPriority = us.priority, this.deps.vibrate(ns))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => Ks() && us.e.get("isTouchScreen") && us.e.get("clientEscMenuOptions").vibration && !(0, ns.c)()
    })
  },
  11426: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns,
      g: () => Es,
      i: () => Ks,
      m: () => bs
    });
    var us = Gs(25);
    const ns = "touchSprintChanged";
    let cs = !0;

    function Es() {
      return cs
    }

    function Ks(ss) {
      ss !== cs && (cs = ss, us.j.bo(ns, ss))
    }

    function bs(ss, ws) {
      return null !== ss && null !== ws && ss > ws
    }
  },
  11312: (ss, ws, Gs) => {
    function us(ss, ws) {
      return !ss.hidden && (ws || !ss.isRewardedAd)
    }

    function ns(ss) {
      return "object" === typeof ss ? ss.option : ss
    }

    function cs(ss, ws) {
      var Gs;
      if ("dropdown" === (null === (Gs = ss.userInput) || void 0 === Gs ? void 0 : Gs.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
        for (const Gs of ss.userInput.dropdownOptions)
          if (ns(Gs) === ws) return "object" === typeof Gs ? Gs.cost : ss.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", ws)
      }
      return ss.cost
    }

    function Es(ss, ws, Gs) {
      var us;
      const ns = null !== (us = Gs.excludedPlayers) && void 0 !== us ? us : [ws];
      return ss.filter((ss => !ns.includes(ss)))
    }
    Gs.d(ws, {
      e: () => cs,
      h: () => ns,
      l: () => Es,
      o: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);