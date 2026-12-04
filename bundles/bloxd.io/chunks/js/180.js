export const id = 180;
export const ids = [180];
export const modules = {
  10877: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ls,
      f: () => ls
    });
    var Ps = qs(60),
      as = qs(28),
      Ys = qs(3933),
      bs = qs(5226),
      gs = qs(1359),
      vs = qs(10883);
    const Fs = 6,
      zs = 4,
      Xs = ["HudMove-inventory", "HudLocked-inventory"];

    function ds(ss) {
      let {
        left: Ms,
        right: qs,
        height: Ps,
        rowTop: as,
        besideBottom: Ys,
        obstacles: bs
      } = ss;
      const gs = bs.filter((ss => ss.left < qs + Fs && ss.right > Ms - Fs));
      let vs = Ys;
      for (let Fs = 0; Fs <= gs.length; Fs++) {
        const ss = gs.filter((ss => ss.top < vs + zs && ss.bottom > vs - Ps - zs));
        if (0 === ss.length) break;
        vs = Math.min(...ss.map((ss => ss.top))) - zs
      }
      return vs === Ys ? null : Math.ceil(as - vs)
    }

    function os(ss) {
      let {
        start: Ms,
        end: qs,
        width: Ps,
        zoneRight: as
      } = ss;
      const Ys = Math.max(0, Math.floor(qs - Ms - Ps));
      return null === as ? 0 : Math.min(Ys, Math.max(0, Math.ceil(as + Fs - Ms)))
    }

    function Bs(ss) {
      var Ms;
      const qs = ss.querySelector(".JoystickZone"),
        Ps = null === qs || void 0 === qs ? void 0 : qs.getBoundingClientRect();
      if (!qs || !Ps || 0 === Ps.width) return null;
      const as = null === (Ms = qs.parentElement) || void 0 === Ms ? void 0 : Ms.getBoundingClientRect();
      return as && as.width > 0 ? Math.min(Ps.right, as.left + as.width * Os) : Ps.right
    }
    const Os = .35;

    function is(ss) {
      return Array.from(ss.children).filter((ss => !ss.classList.contains("HotBarRow")))
    }

    function Ds(ss) {
      return function(ss) {
        const Ms = [],
          qs = (ss, Ps) => {
            const as = ss.getBoundingClientRect();
            if (as.width > 0 && as.height > 0) Ms.push(ss);
            else if (Ps < 2)
              for (const Ms of Array.from(ss.children)) qs(Ms, Ps + 1)
          };
        for (const Ps of ss) qs(Ps, 0);
        return Ms
      }(is(ss).flatMap((ss => ss.classList.contains("AuraBarWrapper") ? [] : ss.classList.contains("BottomScreenStatBarList") ? Array.from(ss.children) : [ss]))).filter((ss => !ss.matches(ts)))
    }
    const ts = "[data-over-keys]",
      Gs = 8;

    function Zs(ss, Ms, qs) {
      const Ps = (ss.top + ss.bottom) / 2;
      let as = ss.bottom;
      for (let bs = 0; bs <= Ms.length; bs++) {
        const qs = as - (ss.bottom - ss.top),
          Ys = Ms.filter((Ms => Ms.left < ss.right && Ms.right > ss.left && Ms.top < as + Gs && Ms.bottom > qs));
        if (0 === Ys.length) break;
        const bs = Ys.reduce(((ss, Ms) => Ms.top < ss.top ? Ms : ss));
        if (bs.top < Ps && bs.bottom < ss.bottom) return 0;
        as = bs.top - Gs
      }
      const Ys = Math.ceil(ss.bottom - as);
      return ss.top - Ys < qs ? 0 : Ys
    }

    function Us(ss, Ms) {
      var qs;
      const Ps = null === (qs = ss.querySelector(":scope > .AuraBarWrapper")) || void 0 === qs ? void 0 : qs.getBoundingClientRect();
      return (Ps && Ps.height > 0 ? Ps.top : Ms) - zs
    }
    const Qs = ".BottomScreenMessage, [data-passing-over-row]";

    function Ws(ss, Ms, qs, Ps, as) {
      const Ys = ss => ss.map((ss => ss.getBoundingClientRect())),
        bs = ds({
          ...qs,
          obstacles: Ys(qs.obstacles.filter((ss => !ss.matches(Qs))))
        }),
        gs = Ms.ownerDocument.defaultView,
        vs = `${null===gs||void 0===gs?void 0:gs.innerWidth}x${null===gs||void 0===gs?void 0:gs.innerHeight}:${Ps}:${Math.round(qs.rowTop)}`,
        Fs = ss.get(Ms),
        zs = (null === Fs || void 0 === Fs ? void 0 : Fs.at) === vs ? (Xs = Fs.rise, os = bs, null === Xs ? os : null === os ? Xs : Math.max(Xs, os)) : bs;
      var Xs, os;
      const Bs = ds({
        ...qs,
        besideBottom: null === zs ? qs.besideBottom : qs.rowTop - zs,
        obstacles: Ys(qs.obstacles)
      });
      return as && ss.set(Ms, {
        at: vs,
        rise: zs
      }), null !== Bs && void 0 !== Bs ? Bs : zs
    }

    function Es(ss, Ms, qs, Ps) {
      var as;
      return (null === Ms || void 0 === Ms ? void 0 : Ms.shift) !== qs.shift && ss.style.setProperty(Ps.shift, `${qs.shift}px`), (null === Ms || void 0 === Ms ? void 0 : Ms.rise) !== qs.rise && function(ss, Ms, qs, Ps) {
        ss.classList.toggle(Ms, null !== Ps), null === Ps ? ss.style.removeProperty(qs) : ss.style.setProperty(qs, `${Ps}px`)
      }(ss, Ps.riseClass, Ps.rise, qs.rise), (null !== (as = null === Ms || void 0 === Ms ? void 0 : Ms.shift) && void 0 !== as ? as : 0) !== qs.shift
    }
    const cs = new WeakMap,
      Ss = new WeakMap,
      ps = new WeakMap,
      Hs = new WeakMap,
      Ks = "(orientation: portrait) and (max-width: 600px)";

    function ns(ss, Ms) {
      const qs = ss.getBoundingClientRect();
      if (0 === qs.width) return null;
      const Ps = [qs, ...Array.from(ss.children).filter((ss => !(ss => Ms.contains(ss.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(ss))).map((ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0))];
      return {
        left: Math.min(...Ps.map((ss => ss.left))),
        top: Math.min(...Ps.map((ss => ss.top))),
        right: Math.max(...Ps.map((ss => ss.right))),
        bottom: Math.max(...Ps.map((ss => ss.bottom)))
      }
    }

    function Is(ss) {
      var Ms, qs, Ps;
      const as = ss.documentElement.classList;
      if (!as.contains("TouchHotbar") || !as.contains("TouchHotbarKeysAbove") || Xs.some((ss => as.contains(ss))) || !1 !== (null === (Ms = ss.defaultView) || void 0 === Ms || null === (qs = Ms.matchMedia) || void 0 === qs ? void 0 : qs.call(Ms, Ks).matches)) return !1;
      const Ys = ss.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        bs = null === Ys || void 0 === Ys ? void 0 : Ys.closest(".BottomMiddleElements"),
        gs = null === Ys || void 0 === Ys ? void 0 : Ys.parentElement,
        vs = null === gs || void 0 === gs ? void 0 : gs.querySelector(".HotBarGameItemsContainer");
      if (!Ys || !bs || !gs || !vs || bs.classList.contains("TouchInventoryOpen") || Ys.querySelector("[data-pressing]")) return !1;
      const Fs = ns(Ys, as),
        zs = ps.get(bs),
        ds = {
          shift: 0,
          rise: null
        };
      let Os = 0;
      if (Fs) {
        var is;
        const Ms = vs.getBoundingClientRect(),
          qs = Fs.right - Fs.left,
          Ps = Fs.bottom - Fs.top;
        ds.shift = os({
          start: Ms.left,
          end: Ms.right,
          width: qs,
          zoneRight: Bs(ss)
        });
        const Ys = gs.getBoundingClientRect().top,
          Xs = Us(bs, Ys),
          ts = Ds(bs).filter((ss => !ss.classList.contains("BottomScreenMessage"))),
          Gs = (null !== (is = null === zs || void 0 === zs ? void 0 : zs.shift) && void 0 !== is ? is : 0) === ds.shift,
          Zs = (ss, as) => {
            const gs = Ms.left + as;
            return Ws(ss, bs, {
              left: gs,
              right: gs + qs,
              height: Ps,
              rowTop: Ys,
              besideBottom: Xs,
              obstacles: ts
            }, `${Math.round(Ms.left)}+${as}:${Math.round(qs)}x${Math.round(Ps)}`, Gs)
          };
        if (ds.rise = Zs(cs, ds.shift), 0 !== ds.shift && (as.contains("HudMove-shop") || as.contains("HudMove-bag"))) {
          const ss = ss => null === ss ? Xs : Ys - ss;
          Os = Math.round(ss(Zs(Ss, 0)) - ss(ds.rise))
        }
      }
      return ps.set(bs, ds), (null !== (Ps = Hs.get(bs)) && void 0 !== Ps ? Ps : 0) !== Os && (0 === Os ? bs.style.removeProperty("--touch-keys-above-moved-drop") : bs.style.setProperty("--touch-keys-above-moved-drop", `${Os}px`), Hs.set(bs, Os)), Es(bs, zs, ds, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const ks = new WeakMap,
      xs = new WeakMap;

    function Ls(ss) {
      Ts(ss) && Ts(ss),
        function(ss) {
          Is(ss) && Is(ss)
        }(ss),
        function(ss) {
          const Ms = ss.querySelector(".BottomMiddleElements"),
            qs = Ms ? Array.from(Ms.querySelectorAll(ts)) : [];
          if (0 === qs.length || ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const Ps = Array.from(ss.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(vs.d).filter((ss => null !== ss));
          for (const as of qs) {
            const ss = as.getBoundingClientRect(),
              Ms = parseFloat(as.style.getPropertyValue("--over-keys-lift")) || 0,
              qs = ss.width > 0 ? Zs({
                left: ss.left,
                top: ss.top + Ms,
                right: ss.right,
                bottom: ss.bottom + Ms
              }, Ps, 0) : 0;
            qs !== Ms && (0 === qs ? as.style.removeProperty("--over-keys-lift") : as.style.setProperty("--over-keys-lift", `${qs}px`))
          }
        }(ss)
    }

    function Ts(ss) {
      var Ms, qs, Ps;
      const as = ss.documentElement.classList;
      if (!as.contains("TouchHotbar") || as.contains("TouchHotbarKeysAbove") || Xs.some((ss => as.contains(ss))) || null === (Ms = ss.defaultView) || void 0 === Ms || null === (qs = Ms.matchMedia) || void 0 === qs || !qs.call(Ms, gs.b).matches) return !1;
      const Ys = ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        bs = null === Ys || void 0 === Ys ? void 0 : Ys.parentElement,
        vs = null === Ys || void 0 === Ys ? void 0 : Ys.closest(".BottomMiddleElements"),
        Fs = null === vs || void 0 === vs ? void 0 : vs.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Ys || !bs || !vs || !Fs || vs.classList.contains("TouchInventoryOpen")) return !1;
      const zs = Ys.getBoundingClientRect();
      if (0 === zs.width) return !1;
      const ds = Fs.getBoundingClientRect(),
        Os = bs.getBoundingClientRect().top,
        is = os({
          start: ds.left,
          end: ds.right,
          width: zs.width,
          zoneRight: Bs(ss)
        }),
        ts = ks.get(vs),
        Gs = ds.left + is,
        Zs = {
          shift: is,
          rise: Ws(xs, vs, {
            left: Gs,
            right: Gs + zs.width,
            height: zs.height,
            rowTop: Os,
            besideBottom: Us(vs, Os),
            obstacles: Ds(vs)
          }, `${is}:${Math.round(zs.width)}`, (null !== (Ps = null === ts || void 0 === ts ? void 0 : ts.shift) && void 0 !== Ps ? Ps : 0) === is)
        };
      return ks.set(vs, Zs), Es(vs, ts, Zs, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }

    function ls(ss, Ms, qs) {
      (0, Ps.useLayoutEffect)((() => {
        var Ms;
        const Ps = null === (Ms = ss.current) || void 0 === Ms ? void 0 : Ms.closest(".BottomMiddleElements");
        if (!Ps || qs) return;
        const gs = new ResizeObserver((() => {
            Xs(!1)
          })),
          vs = () => {
            gs.disconnect();
            const ss = document.querySelector(".JoystickZone");
            for (const Ms of [ss, Ps, Ps.querySelector(".HotBarGameItemsContainer"), ...Ds(Ps), ...Ps.querySelectorAll(ts)]) Ms && gs.observe(Ms)
          };
        let Fs = null,
          zs = !1;
        const Xs = ss => {
            zs ||= ss, Fs ??= requestAnimationFrame((() => {
              Fs = null, zs && (zs = !1, vs()), Ls(document)
            }))
          },
          ds = new MutationObserver((() => {
            Xs(!0)
          }));
        ds.observe(Ps, {
          childList: !0
        });
        for (const ss of is(Ps)) ds.observe(ss, {
          childList: !0,
          subtree: !0
        });
        Ls(document), vs();
        const os = () => {
            Xs(!0)
          },
          Bs = [(0, as.o)(Ys.c, os), (0, as.o)(bs.c, os)],
          Os = new MutationObserver((() => {
            Xs(!1)
          }));
        return ss.current && Os.observe(ss.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          Os.disconnect(), null !== Fs && cancelAnimationFrame(Fs), gs.disconnect(), ds.disconnect();
          for (const ss of Bs) ss()
        }
      }), [ss, Ms, qs])
    }
  },
  10883: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Xs,
      e: () => Os
    });
    var Ps = qs(60),
      as = qs(28),
      Ys = qs(10864),
      bs = qs(3933),
      gs = qs(10871),
      vs = qs(10869),
      Fs = qs(5226);

    function zs(ss) {
      const Ms = ss.getBoundingClientRect();
      return Ms.width > 0 && Ms.height > 0 ? (0, Ys.k)(Ms) : null
    }

    function Xs(ss) {
      if (ss.classList.contains("TouchInventoryKey") && ss.classList.contains("Hidden")) return null;
      const Ms = ss.ownerDocument.documentElement.classList,
        qs = ss.classList.contains("ShopKey") ? "HudHide-shop" : ss.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== qs && (Ms.contains(qs) || Ms.contains("HudHide-inventory")) ? null : zs(ss)
    }

    function ds(ss) {
      const Ms = zs(ss),
        qs = ss.firstElementChild;
      if (null === Ms) return null;
      const {
        x: Ps,
        y: as
      } = (0, Ys.e)(Ms), bs = qs.offsetWidth / 2, gs = qs.offsetHeight / 2;
      return {
        left: Ps - bs,
        top: as - gs,
        right: Ps + bs,
        bottom: as + gs
      }
    }
    const os = `.TouchInventoryKey, .TouchSprintKey, ${bs.b}`;

    function Bs(ss, Ms) {
      const qs = Ms.map((Ms => {
        const qs = ss.ownerDocument.createElement("div");
        return qs.className = `TouchSlotProbe TouchSlot${Ms}`, {
          slot: Ms,
          probe: qs
        }
      }));
      ss.append(...qs.map((ss => {
        let {
          probe: Ms
        } = ss;
        return Ms
      })));
      try {
        const Ps = qs.map((ss => {
          let {
            slot: Ms,
            probe: qs
          } = ss;
          return {
            slot: Ms,
            face: zs(qs)
          }
        }));
        if (Ps.every((ss => {
            let {
              face: Ms
            } = ss;
            return null === Ms
          }))) return null;
        const as = [...ss.querySelectorAll(":scope > .TouchKeyHit")].filter((ss => ss.classList.contains("BoostKey") || !Ms.some((Ms => ss.classList.contains(`TouchSlot${Ms}`))))).map(ds),
          bs = [...ss.ownerDocument.querySelectorAll(os)].map(Xs);
        return function(ss, Ms) {
          const qs = [...Ms],
            Ps = [],
            as = [];
          for (const {
              face: gs,
              slot: Fs
            }
            of ss) null !== gs && (qs.some((ss => (0, Ys.o)(gs, ss, vs.c))) ? as.push(Fs) : (Ps.push(Fs), qs.push(gs)));
          const bs = [...Ps, ...as];
          return ss.map((ss => {
            let {
              slot: Ms,
              face: qs
            } = ss;
            return null === qs ? Ms : bs.shift()
          }))
        }(Ps, [...as, ...bs].filter((ss => null !== ss)))
      } finally {
        for (const {
            probe: ss
          }
          of qs) ss.remove()
      }
    }

    function Os(ss, Ms) {
      const [qs, Ys] = (0, Ps.useState)((() => (0, gs.k)(ss)));
      return (0, Ps.useLayoutEffect)((() => {
        var qs;
        const Ps = Ms.current;
        if (!Ps) return;
        const vs = (0, gs.k)(ss),
          zs = () => {
            const ss = Bs(Ps, vs);
            Ys((Ms => {
              const qs = null !== ss && void 0 !== ss ? ss : Ms.length === vs.length ? Ms : vs;
              return qs.join() === Ms.join() ? Ms : qs
            }))
          };
        zs(), window.addEventListener("resize", zs);
        const Xs = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(zs);
        null === Xs || void 0 === Xs || Xs.observe(null !== (qs = Ps.closest(".BottomRightElements")) && void 0 !== qs ? qs : Ps);
        const ds = [(0, as.o)(bs.c, zs), (0, as.o)(Fs.c, zs), (0, as.o)(bs.r, zs)];
        return () => {
          window.removeEventListener("resize", zs), null === Xs || void 0 === Xs || Xs.disconnect();
          for (const ss of ds) ss()
        }
      }), [ss, Ms]), qs.length === (0, gs.k)(ss).length ? qs : (0, gs.k)(ss)
    }
  },
  10864: (ss, Ms, qs) => {
    qs.d(Ms, {
      C: () => Bs,
      D: () => Ys,
      e: () => as,
      h: () => gs,
      k: () => Ps,
      n: () => Os,
      o: () => os,
      r: () => zs,
      s: () => bs,
      t: () => is,
      v: () => Xs,
      w: () => vs,
      y: () => ds,
      z: () => Fs
    });
    const Ps = ss => ({
      left: ss.left,
      top: ss.top,
      right: ss.right,
      bottom: ss.bottom
    });

    function as(ss) {
      return {
        x: (ss.left + ss.right) / 2,
        y: (ss.top + ss.bottom) / 2
      }
    }

    function Ys(ss) {
      return 0 === ss.length ? null : ss.reduce(((ss, Ms) => ({
        left: Math.min(ss.left, Ms.left),
        top: Math.min(ss.top, Ms.top),
        right: Math.max(ss.right, Ms.right),
        bottom: Math.max(ss.bottom, Ms.bottom)
      })))
    }

    function bs(ss, Ms) {
      const qs = Math.max(0, (Ms - (ss.right - ss.left)) / 2),
        Ps = Math.max(0, (Ms - (ss.bottom - ss.top)) / 2);
      return {
        left: ss.left - qs,
        top: ss.top - Ps,
        right: ss.right + qs,
        bottom: ss.bottom + Ps
      }
    }

    function gs(ss, Ms) {
      return Ms.x >= ss.left && Ms.x <= ss.right && Ms.y >= ss.top && Ms.y <= ss.bottom
    }

    function vs(ss, Ms, qs) {
      let Ps = null,
        Ys = 1 / 0;
      for (const {
          id: as,
          box: bs
        }
        of Ms) {
        const Ms = (bs.right - bs.left) * (bs.bottom - bs.top);
        gs(bs, ss) && Ms < Ys && (Ys = Ms, Ps = as)
      }
      if (null !== Ps) return Ps;
      let vs = 1 / 0;
      for (const {
          id: Fs,
          box: zs
        }
        of Ms) {
        if (!gs(bs(zs, qs), ss)) continue;
        const Ms = as(zs),
          Ys = Math.hypot(ss.x - Ms.x, ss.y - Ms.y);
        Ys < vs && (vs = Ys, Ps = Fs)
      }
      return Ps
    }

    function Fs(ss, Ms, qs) {
      return {
        left: qs.left,
        top: qs.top,
        right: ss - qs.right,
        bottom: Ms - qs.bottom
      }
    }

    function zs(ss, Ms, qs, Ps) {
      const as = (ss, Ms, qs) => Math.max(Math.min(Ms, 0), Math.min(Math.max(qs, 0), ss));
      return {
        x: as(Ms, Ps.left - ss.left, Ps.right - ss.right),
        y: as(qs, Ps.top - ss.top, Ps.bottom - ss.bottom)
      }
    }

    function Xs(ss, Ms, qs, Ps, as) {
      const Ys = ss.dx * Ps + Ms,
        bs = ss.dy * as + qs,
        gs = ss => Math.max(-1, Math.min(1, ss));
      return {
        dx: gs(Ys / Ps),
        dy: gs(bs / as)
      }
    }

    function ds(ss, Ms, qs, Ps) {
      return Ms <= 0 || qs <= 0 ? 1 : Math.max(.05, Math.min(1, ss / Ms, Ps / qs))
    }

    function os(ss, Ms, qs) {
      return Math.min(ss.right, Ms.right) - Math.max(ss.left, Ms.left) > qs && Math.min(ss.bottom, Ms.bottom) - Math.max(ss.top, Ms.top) > qs
    }

    function Bs(ss, Ms) {
      const qs = (ss, Ms, qs, Ps) => Ms - ss > Ps - qs ? qs - ss > Ms - Ps ? Ps - Ms : qs - ss : ss < qs ? qs - ss : Ms > Ps ? Ps - Ms : 0;
      return {
        x: qs(ss.left, ss.right, Ms.left, Ms.right),
        y: qs(ss.top, ss.bottom, Ms.top, Ms.bottom)
      }
    }

    function Os(ss, Ms, qs) {
      return os(ss, {
        left: 0,
        top: 0,
        right: Ms,
        bottom: qs
      }, 0)
    }

    function is(ss, Ms) {
      let {
        avoid: qs = null,
        bounds: Ps = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, as = 0, Ys = 1 / 0;
      return ss.forEach(((ss, bs) => {
        const gs = Ms.filter((Ms => os(ss, Ms, 0))).length,
          vs = null !== Ps && (ss.left < Ps.left || ss.top < Ps.top || ss.right > Ps.right || ss.bottom > Ps.bottom),
          Fs = gs + (qs && os(ss, qs, 0) ? 1e3 : 0) + (vs ? 1e6 : 0);
        Fs < Ys && (as = bs, Ys = Fs)
      })), as
    }
  },
  10856: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      c: () => Zs,
      d: () => Gs,
      e: () => ts,
      h: () => vs,
      j: () => Bs,
      k: () => zs,
      m: () => Qs,
      o: () => Us,
      p: () => Fs,
      t: () => os,
      v: () => ds,
      y: () => Xs
    });
    var Ps = qs(10864),
      as = qs(3866);
    const Ys = {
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
        ...Object.fromEntries(as.O.map((ss => [ss, "menu"])))
      },
      bs = ss => as.J.filter((Ms => Ys[Ms] === ss)),
      gs = new Set(bs("cluster")),
      vs = new Set(bs("inventory")),
      Fs = ss => "inventory" === ss || vs.has(ss),
      zs = ss => {
        const Ms = Ys[ss];
        return void 0 === Ms ? [] : [Ms, ...zs(Ms)]
      },
      Xs = ss => [ss, ...zs(ss)],
      ds = (ss, Ms, qs) => "shop" === ss && Ms ? qs("inventory") ? ["inventory"] : qs("bag") ? [ss, "bag"] : [ss] : [ss],
      os = (ss, Ms, qs, as) => {
        const Ys = ss => {
          const Ys = Ms[ss],
            {
              x: bs,
              y: gs
            } = Ys && as(ss) ? (0, Ps.C)(Ys, qs) : {
              x: 0,
              y: 0
            };
          return Ys && {
            left: Ys.left + bs,
            top: Ys.top + gs,
            right: Ys.right + bs,
            bottom: Ys.bottom + gs
          }
        };
        return ss.flatMap((ss => {
          const bs = Ms[ss];
          if ("inventory" !== ss || !bs || bs.right - bs.left <= qs.right - qs.left && bs.bottom - bs.top <= qs.bottom - qs.top) return [ss];
          const [gs, vs] = [Ys("shop"), Ys("bag")];
          return gs && vs && !(0, Ps.o)(gs, vs, 0) ? ["shop", "bag"].filter(as) : [ss]
        }))
      },
      Bs = new Map([
        ["cluster", gs],
        ["inventory", vs]
      ]),
      Os = ["cluster"],
      is = [...Os, ...as.J.filter((ss => !Os.includes(ss) && !Ys[ss]))],
      Ds = ss => [ss, ...bs(ss).flatMap(Ds)],
      ts = is.flatMap(Ds).map((ss => ({
        id: ss,
        label: `hudLayout:${ss}`,
        ...as.H[ss],
        parent: Ys[ss]
      }))),
      Gs = Object.fromEntries(ts.map((ss => [ss.id, ss]))),
      Zs = "data-hud-el";

    function Us(ss, Ms, qs, Ps) {
      const as = qs(function(ss, Ms) {
          return "attack" !== ss || Ms ? Gs[ss].label : "hudLayout:attackContext"
        }(ss, Ms)),
        Ys = Ps[ss];
      return Ys ? qs("hudLayout:slotWithKey", {
        slot: as,
        key: Ys
      }) : as
    }

    function Qs(ss, Ms, qs, Ps) {
      return ss.map((ss => Us(ss, Ms, qs, Ps))).join(", ")
    }
  },
  10871: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      f: () => Ys,
      j: () => as,
      k: () => bs,
      o: () => ds,
      p: () => Fs,
      q: () => Xs,
      t: () => zs,
      u: () => vs
    });
    var Ps = qs(3866);
    const as = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Ys = {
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

    function bs(ss) {
      return ss ? ["X"] : ["P", "X"]
    }
    const gs = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: Ps.O,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function vs(ss, Ms, qs) {
      const Ps = ss.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Ps) return gs;
      const Ys = {},
        bs = {};
      for (const gs of as) {
        const ss = Ps.querySelector(`.TouchSlot${gs} > .TouchKey`);
        if (ss) {
          var vs, Fs;
          Ys[gs] = ss.cloneNode(!0);
          const Ms = (null !== (vs = null === (Fs = ss.querySelector(".TouchKeyLabel")) || void 0 === Fs ? void 0 : Fs.textContent) && void 0 !== vs ? vs : "").split(/\s+/).filter((ss => !/[\d\xd7]/.test(ss))).join(" ");
          Ms && (bs[gs] = Ms)
        }
      }
      const zs = Ms => {
          const qs = ss.querySelector(`.InGameUi ${Ms}`);
          return null !== qs && !qs.classList.contains("Hidden")
        },
        Xs = [...ss.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ss => ss.cloneNode(!0)));
      return {
        faces: Object.keys(Ys).length > 0 ? Ys : null,
        names: bs,
        shop: zs(".TouchInventoryKey.ShopKey"),
        bag: zs(".TouchInventoryKey.BagKey"),
        sprint: zs(".TouchSprintHit"),
        items: Xs.length > 0 ? Xs : null,
        rowIcons: Ms,
        pinnedIcons: qs
      }
    }

    function Fs(ss, Ms) {
      const {
        faces: qs
      } = ss;
      return null === qs || as.some((ss => Ys[ss] === Ms && void 0 !== qs[ss]))
    }

    function zs(ss, Ms) {
      const qs = {};
      for (const Ps of [...bs(Ms), "G"]) {
        const Ms = ss.names[Ps];
        Ms && (qs[Ys[Ps]] = Ms)
      }
      return qs
    }

    function Xs(ss, Ms) {
      const {
        faces: qs
      } = ss;
      if (null === qs) return [];
      const Ps = new Set(Object.keys(qs).map((ss => Ys[ss])));
      return bs(Ms).filter((ss => !Ps.has(Ys[ss])))
    }

    function ds(ss, Ms) {
      ss.replaceChildren(...[...Ms.childNodes].map((ss => ss.cloneNode(!0))))
    }
  },
  10869: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => zs
    });
    var Ps = qs(10864),
      as = qs(10856),
      Ys = qs(3866),
      bs = qs(3921);
    const gs = 2,
      vs = new Set(["effects"]),
      Fs = (ss, Ms, qs) => {
        const Ps = (0, as.k)(Ms).includes(ss) ? ss : (0, as.k)(ss).includes(Ms) ? Ms : null;
        if (null === Ps || "joystick" === Ps || "chat" === Ps) return !1;
        const gs = Ps === ss ? Ms : ss;
        if ("menu" === Ps) return (0, bs.B)(gs, qs.hudElements[gs]);
        if ("hotbar" !== Ps || !(0, as.p)(gs)) return !0;
        if ((0, Ys.Y)(qs.hudElements[gs]) || (0, Ys.Y)(qs.hudElements.inventory)) return !1;
        return !(qs.hudLocked.includes(gs) || qs.hudLocked.includes("inventory")) || (0, Ys.U)(qs.hudElements.hotbar)
      };

    function zs(ss, Ms, qs, zs) {
      const Xs = ss => (0, as.y)(ss).some((ss => (0, Ys.D)(qs.hudElements, ss) || (0, bs.y)(ss, qs, zs)));
      if (Xs(ss) || vs.has(ss)) return [];
      const ds = ss => {
          var Ms, Ps;
          return "bag" === ss && 1 !== (null !== (Ms = null === (Ps = qs.hudElements.shop) || void 0 === Ps ? void 0 : Ps[2]) && void 0 !== Ms ? Ms : 1) || (0, as.y)(ss).some((ss => void 0 !== qs.hudElements[ss]))
        },
        os = as.j.get(ss),
        Bs = Ms.filter((Ms => {
          let {
            id: qs
          } = Ms;
          return os ? os.has(qs) && !Xs(qs) : qs === ss
        })),
        Os = new Set;
      for (const as of Ms) as.id === ss || null !== os && void 0 !== os && os.has(as.id) || Os.has(as.id) || Xs(as.id) || vs.has(as.id) || Bs.some((ss => {
        let {
          id: Ms,
          box: Ys
        } = ss;
        return !Fs(Ms, as.id, qs) && (ds(Ms) || ds(as.id)) && (0, Ps.o)(Ys, as.box, gs)
      })) && Os.add(as.id);
      return [...Os]
    }
  },
  10609: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      h: () => Ps
    });
    const Ps = "controllerOpenKeyboard",
      as = "controllerKeyboardVisible"
  },
  10738: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ds,
      h: () => Us,
      l: () => Zs,
      m: () => Gs,
      n: () => Qs,
      r: () => Ws
    });
    var Ps = qs(450),
      as = qs(60),
      Ys = qs(1777),
      bs = qs(1467),
      gs = qs(28),
      vs = qs(36),
      Fs = qs(10731);
    const zs = "quickChatPhrases",
      Xs = "quickChatCustomPhrasesChanged",
      ds = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      os = ss => {
        if ("string" !== typeof ss) return null;
        const Ms = ss.trim().slice(0, Ps.yd).trim();
        return "" === Ms || Ms.startsWith("/") ? null : Ms
      },
      Bs = ss => {
        const Ms = {};
        if (!Array.isArray(ss)) return Ms;
        for (const qs of ss) {
          if (!Array.isArray(qs)) continue;
          const ss = Fs.f.find((ss => ds[ss] === qs[0])),
            Ps = os(qs[1]);
          void 0 !== ss && null !== Ps && (Ms[ss] = Ps)
        }
        return Ms
      };
    let Os = Bs(vs.h.getItem(zs));
    const is = () => {
      Os = Bs(vs.h.getItem(zs))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ss => {
      ss.key !== vs.h.userKeyToStorageKey(zs) && null !== ss.key || (is(), gs.l.ez(Xs, Os))
    }));
    const Ds = () => Os,
      ts = ss => {
        Os = ss;
        const Ms = (ss => Fs.f.flatMap((Ms => {
          const qs = ss[Ms];
          return void 0 === qs ? [] : [
            [ds[Ms], qs]
          ]
        })))(ss);
        0 === Ms.length ? vs.h.removeItem(zs) : vs.h.setItem(zs, Ms), gs.l.ez(Xs, ss)
      },
      Gs = (ss, Ms, qs) => {
        const Ps = os(Ms),
          as = {
            ...Os
          };
        null === Ps || Ps === qs ? delete as[ss] : as[ss] = Ps, as[ss] !== Os[ss] && ts(as)
      },
      Zs = ss => {
        if (void 0 !== Os[ss]) {
          const Ms = {
            ...Os
          };
          delete Ms[ss], ts(Ms)
        }
      },
      Us = () => {
        Object.keys(Os).length > 0 && ts({})
      },
      Qs = () => (0, Ys.i)(Xs, Os),
      Ws = () => {
        const {
          t: ss
        } = (0, bs.H)(), Ms = Qs();
        return (0, as.useMemo)((() => Fs.f.map((qs => {
          var Ps;
          return null !== (Ps = Ms[qs]) && void 0 !== Ps ? Ps : ss(qs)
        }))), [ss, Ms])
      }
  },
  10731: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      f: () => Ps,
      i: () => as
    });
    const Ps = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const as = new class {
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
      Ys = (ss, Ms, qs) => {
        if (!ss.startsWith("/")) return [];
        const Ps = [];
        for (let as = Ms.length - 1; as >= 0 && Ps.length < qs; as--) {
          const qs = Ms[as].trim();
          qs.startsWith(ss) && qs !== ss && !Ps.includes(qs) && Ps.push(qs)
        }
        return Ps
      }
  },
  10842: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      c: () => vs
    });
    var Ps = qs(25),
      as = qs(1654),
      Ys = qs(90);
    const bs = {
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

    function gs() {
      return (0, Ys.isMobile)() && "function" === typeof navigator.vibrate
    }
    const vs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, Ms) {
        var qs;
        if (!this.deps.enabled()) return;
        const Ps = bs[ss],
          as = null !== Ms && void 0 !== Ms ? Ms : Ps.pattern;
        if (null === as) return void console.warn("No vibration pattern for", ss);
        const Ys = this.deps.now();
        Ys - this.lastAnyAt < 40 && Ps.priority < this.playingPriority || Ys - (null !== (qs = this.lastAt.get(ss)) && void 0 !== qs ? qs : -1 / 0) < Ps.minGapMs || Ys < this.playingUntil && Ps.priority < this.playingPriority || (this.lastAt.set(ss, Ys), this.lastAnyAt = Ys, this.playingUntil = Ys + as.reduce(((ss, Ms) => ss + Ms), 0), this.playingPriority = Ps.priority, this.deps.vibrate(as))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => gs() && Ps.d.get("isTouchScreen") && Ps.d.get("clientEscMenuOptions").vibration && !(0, as.h)()
    })
  },
  10833: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => bs,
      h: () => gs,
      j: () => vs
    });
    var Ps = qs(28);
    const as = "touchSprintChanged";
    let Ys = !0;

    function bs() {
      return Ys
    }

    function gs(ss) {
      ss !== Ys && (Ys = ss, Ps.l.ez(as, ss))
    }

    function vs(ss, Ms) {
      return null !== ss && null !== Ms && ss > Ms
    }
  },
  10728: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return !ss.hidden && (Ms || !ss.isRewardedAd)
    }

    function as(ss) {
      return "object" === typeof ss ? ss.option : ss
    }

    function Ys(ss, Ms) {
      var qs;
      if ("dropdown" === (null === (qs = ss.userInput) || void 0 === qs ? void 0 : qs.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
        for (const qs of ss.userInput.dropdownOptions)
          if (as(qs) === Ms) return "object" === typeof qs ? qs.cost : ss.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", Ms)
      }
      return ss.cost
    }

    function bs(ss, Ms, qs) {
      var Ps;
      const as = null !== (Ps = qs.excludedPlayers) && void 0 !== Ps ? Ps : [Ms];
      return ss.filter((ss => !as.includes(ss)))
    }
    qs.d(Ms, {
      e: () => Ys,
      h: () => as,
      j: () => bs,
      l: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);