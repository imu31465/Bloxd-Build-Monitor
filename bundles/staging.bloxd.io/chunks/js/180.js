export const id = 180;
export const ids = [180];
export const modules = {
  11118: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Rs,
      c: () => gs
    });
    var ks = ts(49),
      os = ts(14),
      Es = ts(3959),
      Ps = ts(5334),
      Os = ts(1334),
      zs = ts(11127);
    const hs = 6,
      ps = 4,
      xs = ["HudMove-inventory", "HudLocked-inventory"];

    function Ds(ss) {
      let {
        left: Cs,
        right: ts,
        height: ks,
        rowTop: os,
        besideBottom: Es,
        obstacles: Ps
      } = ss;
      const Os = Ps.filter((ss => ss.left < ts + hs && ss.right > Cs - hs));
      let zs = Es;
      for (let hs = 0; hs <= Os.length; hs++) {
        const ss = Os.filter((ss => ss.top < zs + ps && ss.bottom > zs - ks - ps));
        if (0 === ss.length) break;
        zs = Math.min(...ss.map((ss => ss.top))) - ps
      }
      return zs === Es ? null : Math.ceil(os - zs)
    }

    function qs(ss) {
      let {
        start: Cs,
        end: ts,
        width: ks,
        zoneRight: os
      } = ss;
      const Es = Math.max(0, Math.floor(ts - Cs - ks));
      return null === os ? 0 : Math.min(Es, Math.max(0, Math.ceil(os + hs - Cs)))
    }

    function fs(ss) {
      var Cs;
      const ts = ss.querySelector(".JoystickZone"),
        ks = null === ts || void 0 === ts ? void 0 : ts.getBoundingClientRect();
      if (!ts || !ks || 0 === ks.width) return null;
      const os = null === (Cs = ts.parentElement) || void 0 === Cs ? void 0 : Cs.getBoundingClientRect();
      return os && os.width > 0 ? Math.min(ks.right, os.left + os.width * Hs) : ks.right
    }
    const Hs = .35;

    function Ts(ss) {
      return Array.from(ss.children).filter((ss => !ss.classList.contains("HotBarRow")))
    }

    function Ms(ss) {
      return function(ss) {
        const Cs = [],
          ts = (ss, ks) => {
            const os = ss.getBoundingClientRect();
            if (os.width > 0 && os.height > 0) Cs.push(ss);
            else if (ks < 2)
              for (const Cs of Array.from(ss.children)) ts(Cs, ks + 1)
          };
        for (const ks of ss) ts(ks, 0);
        return Cs
      }(Ts(ss).flatMap((ss => ss.classList.contains("AuraBarWrapper") ? [] : ss.classList.contains("BottomScreenStatBarList") ? Array.from(ss.children) : [ss]))).filter((ss => !ss.matches(ws)))
    }
    const ws = "[data-over-keys]",
      Xs = 8;

    function As(ss, Cs, ts) {
      const ks = (ss.top + ss.bottom) / 2;
      let os = ss.bottom;
      for (let Ps = 0; Ps <= Cs.length; Ps++) {
        const ts = os - (ss.bottom - ss.top),
          Es = Cs.filter((Cs => Cs.left < ss.right && Cs.right > ss.left && Cs.top < os + Xs && Cs.bottom > ts));
        if (0 === Es.length) break;
        const Ps = Es.reduce(((ss, Cs) => Cs.top < ss.top ? Cs : ss));
        if (Ps.top < ks && Ps.bottom < ss.bottom) return 0;
        os = Ps.top - Xs
      }
      const Es = Math.ceil(ss.bottom - os);
      return ss.top - Es < ts ? 0 : Es
    }

    function Ss(ss, Cs) {
      var ts;
      const ks = null === (ts = ss.querySelector(":scope > .AuraBarWrapper")) || void 0 === ts ? void 0 : ts.getBoundingClientRect();
      return (ks && ks.height > 0 ? ks.top : Cs) - ps
    }
    const us = ".BottomScreenMessage, [data-passing-over-row]";

    function ns(ss, Cs, ts, ks, os) {
      const Es = ss => ss.map((ss => ss.getBoundingClientRect())),
        Ps = Ds({
          ...ts,
          obstacles: Es(ts.obstacles.filter((ss => !ss.matches(us))))
        }),
        Os = Cs.ownerDocument.defaultView,
        zs = `${null===Os||void 0===Os?void 0:Os.innerWidth}x${null===Os||void 0===Os?void 0:Os.innerHeight}:${ks}:${Math.round(ts.rowTop)}`,
        hs = ss.get(Cs),
        ps = (null === hs || void 0 === hs ? void 0 : hs.at) === zs ? (xs = hs.rise, qs = Ps, null === xs ? qs : null === qs ? xs : Math.max(xs, qs)) : Ps;
      var xs, qs;
      const fs = Ds({
        ...ts,
        besideBottom: null === ps ? ts.besideBottom : ts.rowTop - ps,
        obstacles: Es(ts.obstacles)
      });
      return os && ss.set(Cs, {
        at: zs,
        rise: ps
      }), null !== fs && void 0 !== fs ? fs : ps
    }

    function vs(ss, Cs, ts, ks) {
      var os;
      return (null === Cs || void 0 === Cs ? void 0 : Cs.shift) !== ts.shift && ss.style.setProperty(ks.shift, `${ts.shift}px`), (null === Cs || void 0 === Cs ? void 0 : Cs.rise) !== ts.rise && function(ss, Cs, ts, ks) {
        ss.classList.toggle(Cs, null !== ks), null === ks ? ss.style.removeProperty(ts) : ss.style.setProperty(ts, `${ks}px`)
      }(ss, ks.riseClass, ks.rise, ts.rise), (null !== (os = null === Cs || void 0 === Cs ? void 0 : Cs.shift) && void 0 !== os ? os : 0) !== ts.shift
    }
    const ls = new WeakMap,
      Vs = new WeakMap,
      Gs = new WeakMap,
      as = new WeakMap,
      Fs = "(orientation: portrait) and (max-width: 600px)";

    function Bs(ss, Cs) {
      const ts = ss.getBoundingClientRect();
      if (0 === ts.width) return null;
      const ks = [ts, ...Array.from(ss.children).filter((ss => !(ss => Cs.contains(ss.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(ss))).map((ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0))];
      return {
        left: Math.min(...ks.map((ss => ss.left))),
        top: Math.min(...ks.map((ss => ss.top))),
        right: Math.max(...ks.map((ss => ss.right))),
        bottom: Math.max(...ks.map((ss => ss.bottom)))
      }
    }

    function bs(ss) {
      var Cs, ts, ks;
      const os = ss.documentElement.classList;
      if (!os.contains("TouchHotbar") || !os.contains("TouchHotbarKeysAbove") || xs.some((ss => os.contains(ss))) || !1 !== (null === (Cs = ss.defaultView) || void 0 === Cs || null === (ts = Cs.matchMedia) || void 0 === ts ? void 0 : ts.call(Cs, Fs).matches)) return !1;
      const Es = ss.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Ps = null === Es || void 0 === Es ? void 0 : Es.closest(".BottomMiddleElements"),
        Os = null === Es || void 0 === Es ? void 0 : Es.parentElement,
        zs = null === Os || void 0 === Os ? void 0 : Os.querySelector(".HotBarGameItemsContainer");
      if (!Es || !Ps || !Os || !zs || Ps.classList.contains("TouchInventoryOpen") || Es.querySelector("[data-pressing]")) return !1;
      const hs = Bs(Es, os),
        ps = Gs.get(Ps),
        Ds = {
          shift: 0,
          rise: null
        };
      let Hs = 0;
      if (hs) {
        var Ts;
        const Cs = zs.getBoundingClientRect(),
          ts = hs.right - hs.left,
          ks = hs.bottom - hs.top;
        Ds.shift = qs({
          start: Cs.left,
          end: Cs.right,
          width: ts,
          zoneRight: fs(ss)
        });
        const Es = Os.getBoundingClientRect().top,
          xs = Ss(Ps, Es),
          ws = Ms(Ps).filter((ss => !ss.classList.contains("BottomScreenMessage"))),
          Xs = (null !== (Ts = null === ps || void 0 === ps ? void 0 : ps.shift) && void 0 !== Ts ? Ts : 0) === Ds.shift,
          As = (ss, os) => {
            const Os = Cs.left + os;
            return ns(ss, Ps, {
              left: Os,
              right: Os + ts,
              height: ks,
              rowTop: Es,
              besideBottom: xs,
              obstacles: ws
            }, `${Math.round(Cs.left)}+${os}:${Math.round(ts)}x${Math.round(ks)}`, Xs)
          };
        if (Ds.rise = As(ls, Ds.shift), 0 !== Ds.shift && (os.contains("HudMove-shop") || os.contains("HudMove-bag"))) {
          const ss = ss => null === ss ? xs : Es - ss;
          Hs = Math.round(ss(As(Vs, 0)) - ss(Ds.rise))
        }
      }
      return Gs.set(Ps, Ds), (null !== (ks = as.get(Ps)) && void 0 !== ks ? ks : 0) !== Hs && (0 === Hs ? Ps.style.removeProperty("--touch-keys-above-moved-drop") : Ps.style.setProperty("--touch-keys-above-moved-drop", `${Hs}px`), as.set(Ps, Hs)), vs(Ps, ps, Ds, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const cs = new WeakMap,
      Ks = new WeakMap;

    function Rs(ss) {
      Ls(ss) && Ls(ss),
        function(ss) {
          bs(ss) && bs(ss)
        }(ss),
        function(ss) {
          const Cs = ss.querySelector(".BottomMiddleElements"),
            ts = Cs ? Array.from(Cs.querySelectorAll(ws)) : [];
          if (0 === ts.length || ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const ks = Array.from(ss.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(zs.b).filter((ss => null !== ss));
          for (const os of ts) {
            const ss = os.getBoundingClientRect(),
              Cs = parseFloat(os.style.getPropertyValue("--over-keys-lift")) || 0,
              ts = ss.width > 0 ? As({
                left: ss.left,
                top: ss.top + Cs,
                right: ss.right,
                bottom: ss.bottom + Cs
              }, ks, 0) : 0;
            ts !== Cs && (0 === ts ? os.style.removeProperty("--over-keys-lift") : os.style.setProperty("--over-keys-lift", `${ts}px`))
          }
        }(ss)
    }

    function Ls(ss) {
      var Cs, ts, ks;
      const os = ss.documentElement.classList;
      if (!os.contains("TouchHotbar") || os.contains("TouchHotbarKeysAbove") || xs.some((ss => os.contains(ss))) || null === (Cs = ss.defaultView) || void 0 === Cs || null === (ts = Cs.matchMedia) || void 0 === ts || !ts.call(Cs, Os.c).matches) return !1;
      const Es = ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Ps = null === Es || void 0 === Es ? void 0 : Es.parentElement,
        zs = null === Es || void 0 === Es ? void 0 : Es.closest(".BottomMiddleElements"),
        hs = null === zs || void 0 === zs ? void 0 : zs.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Es || !Ps || !zs || !hs || zs.classList.contains("TouchInventoryOpen")) return !1;
      const ps = Es.getBoundingClientRect();
      if (0 === ps.width) return !1;
      const Ds = hs.getBoundingClientRect(),
        Hs = Ps.getBoundingClientRect().top,
        Ts = qs({
          start: Ds.left,
          end: Ds.right,
          width: ps.width,
          zoneRight: fs(ss)
        }),
        ws = cs.get(zs),
        Xs = Ds.left + Ts,
        As = {
          shift: Ts,
          rise: ns(Ks, zs, {
            left: Xs,
            right: Xs + ps.width,
            height: ps.height,
            rowTop: Hs,
            besideBottom: Ss(zs, Hs),
            obstacles: Ms(zs)
          }, `${Ts}:${Math.round(ps.width)}`, (null !== (ks = null === ws || void 0 === ws ? void 0 : ws.shift) && void 0 !== ks ? ks : 0) === Ts)
        };
      return cs.set(zs, As), vs(zs, ws, As, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }

    function gs(ss, Cs, ts) {
      (0, ks.useLayoutEffect)((() => {
        var Cs;
        const ks = null === (Cs = ss.current) || void 0 === Cs ? void 0 : Cs.closest(".BottomMiddleElements");
        if (!ks || ts) return;
        const Os = new ResizeObserver((() => {
            xs(!1)
          })),
          zs = () => {
            Os.disconnect();
            const ss = document.querySelector(".JoystickZone");
            for (const Cs of [ss, ks, ks.querySelector(".HotBarGameItemsContainer"), ...Ms(ks), ...ks.querySelectorAll(ws)]) Cs && Os.observe(Cs)
          };
        let hs = null,
          ps = !1;
        const xs = ss => {
            ps ||= ss, hs ??= requestAnimationFrame((() => {
              hs = null, ps && (ps = !1, zs()), Rs(document)
            }))
          },
          Ds = new MutationObserver((() => {
            xs(!0)
          }));
        Ds.observe(ks, {
          childList: !0
        });
        for (const ss of Ts(ks)) Ds.observe(ss, {
          childList: !0,
          subtree: !0
        });
        Rs(document), zs();
        const qs = () => {
            xs(!0)
          },
          fs = [(0, os.l)(Es.g, qs), (0, os.l)(Ps.d, qs)],
          Hs = new MutationObserver((() => {
            xs(!1)
          }));
        return ss.current && Hs.observe(ss.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          Hs.disconnect(), null !== hs && cancelAnimationFrame(hs), Os.disconnect(), Ds.disconnect();
          for (const ss of fs) ss()
        }
      }), [ss, Cs, ts])
    }
  },
  11127: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => xs,
      c: () => Hs
    });
    var ks = ts(49),
      os = ts(14),
      Es = ts(11101),
      Ps = ts(3959),
      Os = ts(11114),
      zs = ts(11105),
      hs = ts(5334);

    function ps(ss) {
      const Cs = ss.getBoundingClientRect();
      return Cs.width > 0 && Cs.height > 0 ? (0, Es.j)(Cs) : null
    }

    function xs(ss) {
      if (ss.classList.contains("TouchInventoryKey") && ss.classList.contains("Hidden")) return null;
      const Cs = ss.ownerDocument.documentElement.classList,
        ts = ss.classList.contains("ShopKey") ? "HudHide-shop" : ss.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== ts && (Cs.contains(ts) || Cs.contains("HudHide-inventory")) ? null : ps(ss)
    }

    function Ds(ss) {
      const Cs = ps(ss),
        ts = ss.firstElementChild;
      if (null === Cs) return null;
      const {
        x: ks,
        y: os
      } = (0, Es.c)(Cs), Ps = ts.offsetWidth / 2, Os = ts.offsetHeight / 2;
      return {
        left: ks - Ps,
        top: os - Os,
        right: ks + Ps,
        bottom: os + Os
      }
    }
    const qs = `.TouchInventoryKey, .TouchSprintKey, ${Ps.c}`;

    function fs(ss, Cs) {
      const ts = Cs.map((Cs => {
        const ts = ss.ownerDocument.createElement("div");
        return ts.className = `TouchSlotProbe TouchSlot${Cs}`, {
          slot: Cs,
          probe: ts
        }
      }));
      ss.append(...ts.map((ss => {
        let {
          probe: Cs
        } = ss;
        return Cs
      })));
      try {
        const ks = ts.map((ss => {
          let {
            slot: Cs,
            probe: ts
          } = ss;
          return {
            slot: Cs,
            face: ps(ts)
          }
        }));
        if (ks.every((ss => {
            let {
              face: Cs
            } = ss;
            return null === Cs
          }))) return null;
        const os = [...ss.querySelectorAll(":scope > .TouchKeyHit")].filter((ss => ss.classList.contains("BoostKey") || !Cs.some((Cs => ss.classList.contains(`TouchSlot${Cs}`))))).map(Ds),
          Ps = [...ss.ownerDocument.querySelectorAll(qs)].map(xs);
        return function(ss, Cs) {
          const ts = [...Cs],
            ks = [],
            os = [];
          for (const {
              face: Os,
              slot: hs
            }
            of ss) null !== Os && (ts.some((ss => (0, Es.q)(Os, ss, zs.d))) ? os.push(hs) : (ks.push(hs), ts.push(Os)));
          const Ps = [...ks, ...os];
          return ss.map((ss => {
            let {
              slot: Cs,
              face: ts
            } = ss;
            return null === ts ? Cs : Ps.shift()
          }))
        }(ks, [...os, ...Ps].filter((ss => null !== ss)))
      } finally {
        for (const {
            probe: ss
          }
          of ts) ss.remove()
      }
    }

    function Hs(ss, Cs) {
      const [ts, Es] = (0, ks.useState)((() => (0, Os.g)(ss)));
      return (0, ks.useLayoutEffect)((() => {
        var ts;
        const ks = Cs.current;
        if (!ks) return;
        const zs = (0, Os.g)(ss),
          ps = () => {
            const ss = fs(ks, zs);
            Es((Cs => {
              const ts = null !== ss && void 0 !== ss ? ss : Cs.length === zs.length ? Cs : zs;
              return ts.join() === Cs.join() ? Cs : ts
            }))
          };
        ps(), window.addEventListener("resize", ps);
        const xs = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(ps);
        null === xs || void 0 === xs || xs.observe(null !== (ts = ks.closest(".BottomRightElements")) && void 0 !== ts ? ts : ks);
        const Ds = [(0, os.l)(Ps.g, ps), (0, os.l)(hs.d, ps), (0, os.l)(Ps.v, ps)];
        return () => {
          window.removeEventListener("resize", ps), null === xs || void 0 === xs || xs.disconnect();
          for (const ss of Ds) ss()
        }
      }), [ss, Cs]), ts.length === (0, Os.g)(ss).length ? ts : (0, Os.g)(ss)
    }
  },
  11101: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => Ts,
      D: () => xs,
      G: () => zs,
      J: () => Ds,
      L: () => hs,
      M: () => fs,
      P: () => Es,
      c: () => os,
      g: () => Os,
      j: () => ks,
      m: () => Hs,
      q: () => qs,
      t: () => ps,
      x: () => Ps
    });
    const ks = ss => ({
      left: ss.left,
      top: ss.top,
      right: ss.right,
      bottom: ss.bottom
    });

    function os(ss) {
      return {
        x: (ss.left + ss.right) / 2,
        y: (ss.top + ss.bottom) / 2
      }
    }

    function Es(ss) {
      return 0 === ss.length ? null : ss.reduce(((ss, Cs) => ({
        left: Math.min(ss.left, Cs.left),
        top: Math.min(ss.top, Cs.top),
        right: Math.max(ss.right, Cs.right),
        bottom: Math.max(ss.bottom, Cs.bottom)
      })))
    }

    function Ps(ss, Cs) {
      const ts = Math.max(0, (Cs - (ss.right - ss.left)) / 2),
        ks = Math.max(0, (Cs - (ss.bottom - ss.top)) / 2);
      return {
        left: ss.left - ts,
        top: ss.top - ks,
        right: ss.right + ts,
        bottom: ss.bottom + ks
      }
    }

    function Os(ss, Cs) {
      return Cs.x >= ss.left && Cs.x <= ss.right && Cs.y >= ss.top && Cs.y <= ss.bottom
    }

    function zs(ss, Cs, ts) {
      let ks = null,
        Es = 1 / 0;
      for (const {
          id: os,
          box: Ps
        }
        of Cs) {
        const Cs = (Ps.right - Ps.left) * (Ps.bottom - Ps.top);
        Os(Ps, ss) && Cs < Es && (Es = Cs, ks = os)
      }
      if (null !== ks) return ks;
      let zs = 1 / 0;
      for (const {
          id: hs,
          box: ps
        }
        of Cs) {
        if (!Os(Ps(ps, ts), ss)) continue;
        const Cs = os(ps),
          Es = Math.hypot(ss.x - Cs.x, ss.y - Cs.y);
        Es < zs && (zs = Es, ks = hs)
      }
      return ks
    }

    function hs(ss, Cs, ts) {
      return {
        left: ts.left,
        top: ts.top,
        right: ss - ts.right,
        bottom: Cs - ts.bottom
      }
    }

    function ps(ss, Cs, ts, ks) {
      const os = (ss, Cs, ts) => Math.max(Math.min(Cs, 0), Math.min(Math.max(ts, 0), ss));
      return {
        x: os(Cs, ks.left - ss.left, ks.right - ss.right),
        y: os(ts, ks.top - ss.top, ks.bottom - ss.bottom)
      }
    }

    function xs(ss, Cs, ts, ks, os) {
      const Es = ss.dx * ks + Cs,
        Ps = ss.dy * os + ts,
        Os = ss => Math.max(-1, Math.min(1, ss));
      return {
        dx: Os(Es / ks),
        dy: Os(Ps / os)
      }
    }

    function Ds(ss, Cs, ts, ks) {
      return Cs <= 0 || ts <= 0 ? 1 : Math.max(.05, Math.min(1, ss / Cs, ks / ts))
    }

    function qs(ss, Cs, ts) {
      return Math.min(ss.right, Cs.right) - Math.max(ss.left, Cs.left) > ts && Math.min(ss.bottom, Cs.bottom) - Math.max(ss.top, Cs.top) > ts
    }

    function fs(ss, Cs) {
      const ts = (ss, Cs, ts, ks) => Cs - ss > ks - ts ? ts - ss > Cs - ks ? ks - Cs : ts - ss : ss < ts ? ts - ss : Cs > ks ? ks - Cs : 0;
      return {
        x: ts(ss.left, ss.right, Cs.left, Cs.right),
        y: ts(ss.top, ss.bottom, Cs.top, Cs.bottom)
      }
    }

    function Hs(ss, Cs, ts) {
      return qs(ss, {
        left: 0,
        top: 0,
        right: Cs,
        bottom: ts
      }, 0)
    }

    function Ts(ss, Cs) {
      let {
        avoid: ts = null,
        bounds: ks = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, os = 0, Es = 1 / 0;
      return ss.forEach(((ss, Ps) => {
        const Os = Cs.filter((Cs => qs(ss, Cs, 0))).length,
          zs = null !== ks && (ss.left < ks.left || ss.top < ks.top || ss.right > ks.right || ss.bottom > ks.bottom),
          hs = Os + (ts && qs(ss, ts, 0) ? 1e3 : 0) + (zs ? 1e6 : 0);
        hs < Es && (os = Ps, Es = hs)
      })), os
    }
  },
  11098: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => hs,
      E: () => qs,
      H: () => Ds,
      J: () => xs,
      b: () => Os,
      c: () => As,
      f: () => Xs,
      h: () => ws,
      j: () => zs,
      n: () => fs,
      r: () => ps,
      t: () => us,
      x: () => Ss
    });
    var ks = ts(11101),
      os = ts(3892);
    const Es = {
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
        ...Object.fromEntries(os.I.map((ss => [ss, "menu"])))
      },
      Ps = ss => os.A.filter((Cs => Es[Cs] === ss)),
      Os = new Set(Ps("cluster")),
      zs = new Set(Ps("inventory")),
      hs = ss => "inventory" === ss || zs.has(ss),
      ps = ss => {
        const Cs = Es[ss];
        return void 0 === Cs ? [] : [Cs, ...ps(Cs)]
      },
      xs = ss => [ss, ...ps(ss)],
      Ds = (ss, Cs, ts) => "shop" === ss && Cs ? ts("inventory") ? ["inventory"] : ts("bag") ? [ss, "bag"] : [ss] : [ss],
      qs = (ss, Cs, ts, os) => {
        const Es = ss => {
          const Es = Cs[ss],
            {
              x: Ps,
              y: Os
            } = Es && os(ss) ? (0, ks.M)(Es, ts) : {
              x: 0,
              y: 0
            };
          return Es && {
            left: Es.left + Ps,
            top: Es.top + Os,
            right: Es.right + Ps,
            bottom: Es.bottom + Os
          }
        };
        return ss.flatMap((ss => {
          const Ps = Cs[ss];
          if ("inventory" !== ss || !Ps || Ps.right - Ps.left <= ts.right - ts.left && Ps.bottom - Ps.top <= ts.bottom - ts.top) return [ss];
          const [Os, zs] = [Es("shop"), Es("bag")];
          return Os && zs && !(0, ks.q)(Os, zs, 0) ? ["shop", "bag"].filter(os) : [ss]
        }))
      },
      fs = new Map([
        ["cluster", Os],
        ["inventory", zs]
      ]),
      Hs = ["cluster"],
      Ts = [...Hs, ...os.A.filter((ss => !Hs.includes(ss) && !Es[ss]))],
      Ms = ss => [ss, ...Ps(ss).flatMap(Ms)],
      ws = Ts.flatMap(Ms).map((ss => ({
        id: ss,
        label: `hudLayout:${ss}`,
        ...os.y[ss],
        parent: Es[ss]
      }))),
      Xs = Object.fromEntries(ws.map((ss => [ss.id, ss]))),
      As = "data-hud-el";

    function Ss(ss, Cs, ts, ks) {
      const os = ts(function(ss, Cs) {
          return "attack" !== ss || Cs ? Xs[ss].label : "hudLayout:attackContext"
        }(ss, Cs)),
        Es = ks[ss];
      return Es ? ts("hudLayout:slotWithKey", {
        slot: os,
        key: Es
      }) : os
    }

    function us(ss, Cs, ts, ks) {
      return ss.map((ss => Ss(ss, Cs, ts, ks))).join(", ")
    }
  },
  11114: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      c: () => Es,
      e: () => os,
      g: () => Ps,
      i: () => Ds,
      m: () => hs,
      n: () => xs,
      r: () => ps,
      v: () => zs
    });
    var ks = ts(3892);
    const os = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Es = {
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

    function Ps(ss) {
      return ss ? ["X"] : ["P", "X"]
    }
    const Os = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: ks.I,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function zs(ss, Cs, ts) {
      const ks = ss.querySelector(".InGameUi .TouchComponentsButtons");
      if (!ks) return Os;
      const Es = {},
        Ps = {};
      for (const Os of os) {
        const ss = ks.querySelector(`.TouchSlot${Os} > .TouchKey`);
        if (ss) {
          var zs, hs;
          Es[Os] = ss.cloneNode(!0);
          const Cs = (null !== (zs = null === (hs = ss.querySelector(".TouchKeyLabel")) || void 0 === hs ? void 0 : hs.textContent) && void 0 !== zs ? zs : "").split(/\s+/).filter((ss => !/[\d\xd7]/.test(ss))).join(" ");
          Cs && (Ps[Os] = Cs)
        }
      }
      const ps = Cs => {
          const ts = ss.querySelector(`.InGameUi ${Cs}`);
          return null !== ts && !ts.classList.contains("Hidden")
        },
        xs = [...ss.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ss => ss.cloneNode(!0)));
      return {
        faces: Object.keys(Es).length > 0 ? Es : null,
        names: Ps,
        shop: ps(".TouchInventoryKey.ShopKey"),
        bag: ps(".TouchInventoryKey.BagKey"),
        sprint: ps(".TouchSprintHit"),
        items: xs.length > 0 ? xs : null,
        rowIcons: Cs,
        pinnedIcons: ts
      }
    }

    function hs(ss, Cs) {
      const {
        faces: ts
      } = ss;
      return null === ts || os.some((ss => Es[ss] === Cs && void 0 !== ts[ss]))
    }

    function ps(ss, Cs) {
      const ts = {};
      for (const ks of [...Ps(Cs), "G"]) {
        const Cs = ss.names[ks];
        Cs && (ts[Es[ks]] = Cs)
      }
      return ts
    }

    function xs(ss, Cs) {
      const {
        faces: ts
      } = ss;
      if (null === ts) return [];
      const ks = new Set(Object.keys(ts).map((ss => Es[ss])));
      return Ps(Cs).filter((ss => !ks.has(Es[ss])))
    }

    function Ds(ss, Cs) {
      ss.replaceChildren(...[...Cs.childNodes].map((ss => ss.cloneNode(!0))))
    }
  },
  11105: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      h: () => ps
    });
    var ks = ts(11101),
      os = ts(11098),
      Es = ts(3892),
      Ps = ts(3952);
    const Os = 2,
      zs = new Set(["effects"]),
      hs = (ss, Cs, ts) => {
        const ks = (0, os.r)(Cs).includes(ss) ? ss : (0, os.r)(ss).includes(Cs) ? Cs : null;
        if (null === ks || "joystick" === ks || "chat" === ks) return !1;
        const Os = ks === ss ? Cs : ss;
        if ("menu" === ks) return (0, Ps.w)(Os, ts.hudElements[Os]);
        if ("hotbar" !== ks || !(0, os.A)(Os)) return !0;
        if ((0, Es.O)(ts.hudElements[Os]) || (0, Es.O)(ts.hudElements.inventory)) return !1;
        return !(ts.hudLocked.includes(Os) || ts.hudLocked.includes("inventory")) || (0, Es.L)(ts.hudElements.hotbar)
      };

    function ps(ss, Cs, ts, ps) {
      const xs = ss => (0, os.J)(ss).some((ss => (0, Es.u)(ts.hudElements, ss) || (0, Ps.s)(ss, ts, ps)));
      if (xs(ss) || zs.has(ss)) return [];
      const Ds = ss => {
          var Cs, ks;
          return "bag" === ss && 1 !== (null !== (Cs = null === (ks = ts.hudElements.shop) || void 0 === ks ? void 0 : ks[2]) && void 0 !== Cs ? Cs : 1) || (0, os.J)(ss).some((ss => void 0 !== ts.hudElements[ss]))
        },
        qs = os.n.get(ss),
        fs = Cs.filter((Cs => {
          let {
            id: ts
          } = Cs;
          return qs ? qs.has(ts) && !xs(ts) : ts === ss
        })),
        Hs = new Set;
      for (const os of Cs) os.id === ss || null !== qs && void 0 !== qs && qs.has(os.id) || Hs.has(os.id) || xs(os.id) || zs.has(os.id) || fs.some((ss => {
        let {
          id: Cs,
          box: Es
        } = ss;
        return !hs(Cs, os.id, ts) && (Ds(Cs) || Ds(os.id)) && (0, ks.q)(Es, os.box, Os)
      })) && Hs.add(os.id);
      return [...Hs]
    }
  },
  10855: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      h: () => ks
    });
    const ks = "controllerOpenKeyboard",
      os = "controllerKeyboardVisible"
  },
  10974: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ms,
      h: () => Ss,
      j: () => As,
      l: () => Xs,
      p: () => us,
      s: () => ns
    });
    var ks = ts(404),
      os = ts(49),
      Es = ts(1762),
      Ps = ts(1428),
      Os = ts(14),
      zs = ts(21),
      hs = ts(10967);
    const ps = "quickChatPhrases",
      xs = "quickChatCustomPhrasesChanged",
      Ds = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      qs = ss => {
        if ("string" !== typeof ss) return null;
        const Cs = ss.trim().slice(0, ks.Bd).trim();
        return "" === Cs || Cs.startsWith("/") ? null : Cs
      },
      fs = ss => {
        const Cs = {};
        if (!Array.isArray(ss)) return Cs;
        for (const ts of ss) {
          if (!Array.isArray(ts)) continue;
          const ss = hs.f.find((ss => Ds[ss] === ts[0])),
            ks = qs(ts[1]);
          void 0 !== ss && null !== ks && (Cs[ss] = ks)
        }
        return Cs
      };
    let Hs = fs(zs.i.getItem(ps));
    const Ts = () => {
      Hs = fs(zs.i.getItem(ps))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ss => {
      ss.key !== zs.i.userKeyToStorageKey(ps) && null !== ss.key || (Ts(), Os.j.vx(xs, Hs))
    }));
    const Ms = () => Hs,
      ws = ss => {
        Hs = ss;
        const Cs = (ss => hs.f.flatMap((Cs => {
          const ts = ss[Cs];
          return void 0 === ts ? [] : [
            [Ds[Cs], ts]
          ]
        })))(ss);
        0 === Cs.length ? zs.i.removeItem(ps) : zs.i.setItem(ps, Cs), Os.j.vx(xs, ss)
      },
      Xs = (ss, Cs, ts) => {
        const ks = qs(Cs),
          os = {
            ...Hs
          };
        null === ks || ks === ts ? delete os[ss] : os[ss] = ks, os[ss] !== Hs[ss] && ws(os)
      },
      As = ss => {
        if (void 0 !== Hs[ss]) {
          const Cs = {
            ...Hs
          };
          delete Cs[ss], ws(Cs)
        }
      },
      Ss = () => {
        Object.keys(Hs).length > 0 && ws({})
      },
      us = () => (0, Es.g)(xs, Hs),
      ns = () => {
        const {
          t: ss
        } = (0, Ps.F)(), Cs = us();
        return (0, os.useMemo)((() => hs.f.map((ts => {
          var ks;
          return null !== (ks = Cs[ts]) && void 0 !== ks ? ks : ss(ts)
        }))), [ss, Cs])
      }
  },
  10967: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      f: () => ks,
      g: () => os
    });
    const ks = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const os = new class {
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
      Es = (ss, Cs, ts) => {
        if (!ss.startsWith("/")) return [];
        const ks = [];
        for (let os = Cs.length - 1; os >= 0 && ks.length < ts; os--) {
          const ts = Cs[os].trim();
          ts.startsWith(ss) && ts !== ss && !ks.includes(ts) && ks.push(ts)
        }
        return ks
      }
  },
  11087: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      e: () => zs
    });
    var ks = ts(12),
      os = ts(1619),
      Es = ts(91);
    const Ps = {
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

    function Os() {
      return (0, Es.isMobile)() && "function" === typeof navigator.vibrate
    }
    const zs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, Cs) {
        var ts;
        if (!this.deps.enabled()) return;
        const ks = Ps[ss],
          os = null !== Cs && void 0 !== Cs ? Cs : ks.pattern;
        if (null === os) return void console.warn("No vibration pattern for", ss);
        const Es = this.deps.now();
        Es - this.lastAnyAt < 40 && ks.priority < this.playingPriority || Es - (null !== (ts = this.lastAt.get(ss)) && void 0 !== ts ? ts : -1 / 0) < ks.minGapMs || Es < this.playingUntil && ks.priority < this.playingPriority || (this.lastAt.set(ss, Es), this.lastAnyAt = Es, this.playingUntil = Es + os.reduce(((ss, Cs) => ss + Cs), 0), this.playingPriority = ks.priority, this.deps.vibrate(os))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => Os() && ks.c.get("isTouchScreen") && ks.c.get("clientEscMenuOptions").vibration && !(0, os.d)()
    })
  },
  11079: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      h: () => Ps,
      i: () => Os,
      l: () => zs
    });
    var ks = ts(14);
    const os = "touchSprintChanged";
    let Es = !0;

    function Ps() {
      return Es
    }

    function Os(ss) {
      ss !== Es && (Es = ss, ks.j.vx(os, ss))
    }

    function zs(ss, Cs) {
      return null !== ss && null !== Cs && ss > Cs
    }
  },
  10961: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return !ss.hidden && (Cs || !ss.isRewardedAd)
    }

    function os(ss) {
      return "object" === typeof ss ? ss.option : ss
    }

    function Es(ss, Cs) {
      var ts;
      if ("dropdown" === (null === (ts = ss.userInput) || void 0 === ts ? void 0 : ts.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
        for (const ts of ss.userInput.dropdownOptions)
          if (os(ts) === Cs) return "object" === typeof ts ? ts.cost : ss.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", Cs)
      }
      return ss.cost
    }

    function Ps(ss, Cs, ts) {
      var ks;
      const os = null !== (ks = ts.excludedPlayers) && void 0 !== ks ? ks : [Cs];
      return ss.filter((ss => !os.includes(ss)))
    }
    ts.d(Cs, {
      d: () => Es,
      f: () => os,
      j: () => Ps,
      m: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);