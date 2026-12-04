export const id = 180;
export const ids = [180];
export const modules = {
  10962: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Cs,
      f: () => zs
    });
    var fs = xs(66),
      Bs = xs(19),
      Gs = xs(3953),
      Ys = xs(5282),
      Xs = xs(1325),
      rs = xs(10965);
    const Es = 6,
      qs = 4,
      Ns = ["HudMove-inventory", "HudLocked-inventory"];

    function Ks(ss) {
      let {
        left: ds,
        right: xs,
        height: fs,
        rowTop: Bs,
        besideBottom: Gs,
        obstacles: Ys
      } = ss;
      const Xs = Ys.filter((ss => ss.left < xs + Es && ss.right > ds - Es));
      let rs = Gs;
      for (let Es = 0; Es <= Xs.length; Es++) {
        const ss = Xs.filter((ss => ss.top < rs + qs && ss.bottom > rs - fs - qs));
        if (0 === ss.length) break;
        rs = Math.min(...ss.map((ss => ss.top))) - qs
      }
      return rs === Gs ? null : Math.ceil(Bs - rs)
    }

    function ws(ss) {
      let {
        start: ds,
        end: xs,
        width: fs,
        zoneRight: Bs
      } = ss;
      const Gs = Math.max(0, Math.floor(xs - ds - fs));
      return null === Bs ? 0 : Math.min(Gs, Math.max(0, Math.ceil(Bs + Es - ds)))
    }

    function Ls(ss) {
      var ds;
      const xs = ss.querySelector(".JoystickZone"),
        fs = null === xs || void 0 === xs ? void 0 : xs.getBoundingClientRect();
      if (!xs || !fs || 0 === fs.width) return null;
      const Bs = null === (ds = xs.parentElement) || void 0 === ds ? void 0 : ds.getBoundingClientRect();
      return Bs && Bs.width > 0 ? Math.min(fs.right, Bs.left + Bs.width * Vs) : fs.right
    }
    const Vs = .35;

    function Fs(ss) {
      return Array.from(ss.children).filter((ss => !ss.classList.contains("HotBarRow")))
    }

    function is(ss) {
      return function(ss) {
        const ds = [],
          xs = (ss, fs) => {
            const Bs = ss.getBoundingClientRect();
            if (Bs.width > 0 && Bs.height > 0) ds.push(ss);
            else if (fs < 2)
              for (const ds of Array.from(ss.children)) xs(ds, fs + 1)
          };
        for (const fs of ss) xs(fs, 0);
        return ds
      }(Fs(ss).flatMap((ss => ss.classList.contains("AuraBarWrapper") ? [] : ss.classList.contains("BottomScreenStatBarList") ? Array.from(ss.children) : [ss]))).filter((ss => !ss.matches(Os)))
    }
    const Os = "[data-over-keys]",
      ps = 8;

    function us(ss, ds, xs) {
      const fs = (ss.top + ss.bottom) / 2;
      let Bs = ss.bottom;
      for (let Ys = 0; Ys <= ds.length; Ys++) {
        const xs = Bs - (ss.bottom - ss.top),
          Gs = ds.filter((ds => ds.left < ss.right && ds.right > ss.left && ds.top < Bs + ps && ds.bottom > xs));
        if (0 === Gs.length) break;
        const Ys = Gs.reduce(((ss, ds) => ds.top < ss.top ? ds : ss));
        if (Ys.top < fs && Ys.bottom < ss.bottom) return 0;
        Bs = Ys.top - ps
      }
      const Gs = Math.ceil(ss.bottom - Bs);
      return ss.top - Gs < xs ? 0 : Gs
    }

    function gs(ss, ds) {
      var xs;
      const fs = null === (xs = ss.querySelector(":scope > .AuraBarWrapper")) || void 0 === xs ? void 0 : xs.getBoundingClientRect();
      return (fs && fs.height > 0 ? fs.top : ds) - qs
    }
    const es = ".BottomScreenMessage, [data-passing-over-row]";

    function Rs(ss, ds, xs, fs, Bs) {
      const Gs = ss => ss.map((ss => ss.getBoundingClientRect())),
        Ys = Ks({
          ...xs,
          obstacles: Gs(xs.obstacles.filter((ss => !ss.matches(es))))
        }),
        Xs = ds.ownerDocument.defaultView,
        rs = `${null===Xs||void 0===Xs?void 0:Xs.innerWidth}x${null===Xs||void 0===Xs?void 0:Xs.innerHeight}:${fs}:${Math.round(xs.rowTop)}`,
        Es = ss.get(ds),
        qs = (null === Es || void 0 === Es ? void 0 : Es.at) === rs ? (Ns = Es.rise, ws = Ys, null === Ns ? ws : null === ws ? Ns : Math.max(Ns, ws)) : Ys;
      var Ns, ws;
      const Ls = Ks({
        ...xs,
        besideBottom: null === qs ? xs.besideBottom : xs.rowTop - qs,
        obstacles: Gs(xs.obstacles)
      });
      return Bs && ss.set(ds, {
        at: rs,
        rise: qs
      }), null !== Ls && void 0 !== Ls ? Ls : qs
    }

    function Ss(ss, ds, xs, fs) {
      var Bs;
      return (null === ds || void 0 === ds ? void 0 : ds.shift) !== xs.shift && ss.style.setProperty(fs.shift, `${xs.shift}px`), (null === ds || void 0 === ds ? void 0 : ds.rise) !== xs.rise && function(ss, ds, xs, fs) {
        ss.classList.toggle(ds, null !== fs), null === fs ? ss.style.removeProperty(xs) : ss.style.setProperty(xs, `${fs}px`)
      }(ss, fs.riseClass, fs.rise, xs.rise), (null !== (Bs = null === ds || void 0 === ds ? void 0 : ds.shift) && void 0 !== Bs ? Bs : 0) !== xs.shift
    }
    const bs = new WeakMap,
      Ws = new WeakMap,
      cs = new WeakMap,
      Hs = new WeakMap,
      vs = "(orientation: portrait) and (max-width: 600px)";

    function Us(ss, ds) {
      const xs = ss.getBoundingClientRect();
      if (0 === xs.width) return null;
      const fs = [xs, ...Array.from(ss.children).filter((ss => !(ss => ds.contains(ss.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(ss))).map((ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0))];
      return {
        left: Math.min(...fs.map((ss => ss.left))),
        top: Math.min(...fs.map((ss => ss.top))),
        right: Math.max(...fs.map((ss => ss.right))),
        bottom: Math.max(...fs.map((ss => ss.bottom)))
      }
    }

    function Ts(ss) {
      var ds, xs, fs;
      const Bs = ss.documentElement.classList;
      if (!Bs.contains("TouchHotbar") || !Bs.contains("TouchHotbarKeysAbove") || Ns.some((ss => Bs.contains(ss))) || !1 !== (null === (ds = ss.defaultView) || void 0 === ds || null === (xs = ds.matchMedia) || void 0 === xs ? void 0 : xs.call(ds, vs).matches)) return !1;
      const Gs = ss.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Ys = null === Gs || void 0 === Gs ? void 0 : Gs.closest(".BottomMiddleElements"),
        Xs = null === Gs || void 0 === Gs ? void 0 : Gs.parentElement,
        rs = null === Xs || void 0 === Xs ? void 0 : Xs.querySelector(".HotBarGameItemsContainer");
      if (!Gs || !Ys || !Xs || !rs || Ys.classList.contains("TouchInventoryOpen") || Gs.querySelector("[data-pressing]")) return !1;
      const Es = Us(Gs, Bs),
        qs = cs.get(Ys),
        Ks = {
          shift: 0,
          rise: null
        };
      let Vs = 0;
      if (Es) {
        var Fs;
        const ds = rs.getBoundingClientRect(),
          xs = Es.right - Es.left,
          fs = Es.bottom - Es.top;
        Ks.shift = ws({
          start: ds.left,
          end: ds.right,
          width: xs,
          zoneRight: Ls(ss)
        });
        const Gs = Xs.getBoundingClientRect().top,
          Ns = gs(Ys, Gs),
          Os = is(Ys).filter((ss => !ss.classList.contains("BottomScreenMessage"))),
          ps = (null !== (Fs = null === qs || void 0 === qs ? void 0 : qs.shift) && void 0 !== Fs ? Fs : 0) === Ks.shift,
          us = (ss, Bs) => {
            const Xs = ds.left + Bs;
            return Rs(ss, Ys, {
              left: Xs,
              right: Xs + xs,
              height: fs,
              rowTop: Gs,
              besideBottom: Ns,
              obstacles: Os
            }, `${Math.round(ds.left)}+${Bs}:${Math.round(xs)}x${Math.round(fs)}`, ps)
          };
        if (Ks.rise = us(bs, Ks.shift), 0 !== Ks.shift && (Bs.contains("HudMove-shop") || Bs.contains("HudMove-bag"))) {
          const ss = ss => null === ss ? Ns : Gs - ss;
          Vs = Math.round(ss(us(Ws, 0)) - ss(Ks.rise))
        }
      }
      return cs.set(Ys, Ks), (null !== (fs = Hs.get(Ys)) && void 0 !== fs ? fs : 0) !== Vs && (0 === Vs ? Ys.style.removeProperty("--touch-keys-above-moved-drop") : Ys.style.setProperty("--touch-keys-above-moved-drop", `${Vs}px`), Hs.set(Ys, Vs)), Ss(Ys, qs, Ks, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const ys = new WeakMap,
      Zs = new WeakMap;

    function Cs(ss) {
      As(ss) && As(ss),
        function(ss) {
          Ts(ss) && Ts(ss)
        }(ss),
        function(ss) {
          const ds = ss.querySelector(".BottomMiddleElements"),
            xs = ds ? Array.from(ds.querySelectorAll(Os)) : [];
          if (0 === xs.length || ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const fs = Array.from(ss.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(rs.d).filter((ss => null !== ss));
          for (const Bs of xs) {
            const ss = Bs.getBoundingClientRect(),
              ds = parseFloat(Bs.style.getPropertyValue("--over-keys-lift")) || 0,
              xs = ss.width > 0 ? us({
                left: ss.left,
                top: ss.top + ds,
                right: ss.right,
                bottom: ss.bottom + ds
              }, fs, 0) : 0;
            xs !== ds && (0 === xs ? Bs.style.removeProperty("--over-keys-lift") : Bs.style.setProperty("--over-keys-lift", `${xs}px`))
          }
        }(ss)
    }

    function As(ss) {
      var ds, xs, fs;
      const Bs = ss.documentElement.classList;
      if (!Bs.contains("TouchHotbar") || Bs.contains("TouchHotbarKeysAbove") || Ns.some((ss => Bs.contains(ss))) || null === (ds = ss.defaultView) || void 0 === ds || null === (xs = ds.matchMedia) || void 0 === xs || !xs.call(ds, Xs.d).matches) return !1;
      const Gs = ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Ys = null === Gs || void 0 === Gs ? void 0 : Gs.parentElement,
        rs = null === Gs || void 0 === Gs ? void 0 : Gs.closest(".BottomMiddleElements"),
        Es = null === rs || void 0 === rs ? void 0 : rs.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Gs || !Ys || !rs || !Es || rs.classList.contains("TouchInventoryOpen")) return !1;
      const qs = Gs.getBoundingClientRect();
      if (0 === qs.width) return !1;
      const Ks = Es.getBoundingClientRect(),
        Vs = Ys.getBoundingClientRect().top,
        Fs = ws({
          start: Ks.left,
          end: Ks.right,
          width: qs.width,
          zoneRight: Ls(ss)
        }),
        Os = ys.get(rs),
        ps = Ks.left + Fs,
        us = {
          shift: Fs,
          rise: Rs(Zs, rs, {
            left: ps,
            right: ps + qs.width,
            height: qs.height,
            rowTop: Vs,
            besideBottom: gs(rs, Vs),
            obstacles: is(rs)
          }, `${Fs}:${Math.round(qs.width)}`, (null !== (fs = null === Os || void 0 === Os ? void 0 : Os.shift) && void 0 !== fs ? fs : 0) === Fs)
        };
      return ys.set(rs, us), Ss(rs, Os, us, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }

    function zs(ss, ds, xs) {
      (0, fs.useLayoutEffect)((() => {
        var ds;
        const fs = null === (ds = ss.current) || void 0 === ds ? void 0 : ds.closest(".BottomMiddleElements");
        if (!fs || xs) return;
        const Xs = new ResizeObserver((() => {
            Ns(!1)
          })),
          rs = () => {
            Xs.disconnect();
            const ss = document.querySelector(".JoystickZone");
            for (const ds of [ss, fs, fs.querySelector(".HotBarGameItemsContainer"), ...is(fs), ...fs.querySelectorAll(Os)]) ds && Xs.observe(ds)
          };
        let Es = null,
          qs = !1;
        const Ns = ss => {
            qs ||= ss, Es ??= requestAnimationFrame((() => {
              Es = null, qs && (qs = !1, rs()), Cs(document)
            }))
          },
          Ks = new MutationObserver((() => {
            Ns(!0)
          }));
        Ks.observe(fs, {
          childList: !0
        });
        for (const ss of Fs(fs)) Ks.observe(ss, {
          childList: !0,
          subtree: !0
        });
        Cs(document), rs();
        const ws = () => {
            Ns(!0)
          },
          Ls = [(0, Bs.m)(Gs.e, ws), (0, Bs.m)(Ys.b, ws)],
          Vs = new MutationObserver((() => {
            Ns(!1)
          }));
        return ss.current && Vs.observe(ss.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          Vs.disconnect(), null !== Es && cancelAnimationFrame(Es), Xs.disconnect(), Ks.disconnect();
          for (const ss of Ls) ss()
        }
      }), [ss, ds, xs])
    }
  },
  10965: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ns,
      g: () => Vs
    });
    var fs = xs(66),
      Bs = xs(19),
      Gs = xs(10951),
      Ys = xs(3953),
      Xs = xs(10955),
      rs = xs(10953),
      Es = xs(5282);

    function qs(ss) {
      const ds = ss.getBoundingClientRect();
      return ds.width > 0 && ds.height > 0 ? (0, Gs.j)(ds) : null
    }

    function Ns(ss) {
      if (ss.classList.contains("TouchInventoryKey") && ss.classList.contains("Hidden")) return null;
      const ds = ss.ownerDocument.documentElement.classList,
        xs = ss.classList.contains("ShopKey") ? "HudHide-shop" : ss.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== xs && (ds.contains(xs) || ds.contains("HudHide-inventory")) ? null : qs(ss)
    }

    function Ks(ss) {
      const ds = qs(ss),
        xs = ss.firstElementChild;
      if (null === ds) return null;
      const {
        x: fs,
        y: Bs
      } = (0, Gs.d)(ds), Ys = xs.offsetWidth / 2, Xs = xs.offsetHeight / 2;
      return {
        left: fs - Ys,
        top: Bs - Xs,
        right: fs + Ys,
        bottom: Bs + Xs
      }
    }
    const ws = `.TouchInventoryKey, .TouchSprintKey, ${Ys.b}`;

    function Ls(ss, ds) {
      const xs = ds.map((ds => {
        const xs = ss.ownerDocument.createElement("div");
        return xs.className = `TouchSlotProbe TouchSlot${ds}`, {
          slot: ds,
          probe: xs
        }
      }));
      ss.append(...xs.map((ss => {
        let {
          probe: ds
        } = ss;
        return ds
      })));
      try {
        const fs = xs.map((ss => {
          let {
            slot: ds,
            probe: xs
          } = ss;
          return {
            slot: ds,
            face: qs(xs)
          }
        }));
        if (fs.every((ss => {
            let {
              face: ds
            } = ss;
            return null === ds
          }))) return null;
        const Bs = [...ss.querySelectorAll(":scope > .TouchKeyHit")].filter((ss => ss.classList.contains("BoostKey") || !ds.some((ds => ss.classList.contains(`TouchSlot${ds}`))))).map(Ks),
          Ys = [...ss.ownerDocument.querySelectorAll(ws)].map(Ns);
        return function(ss, ds) {
          const xs = [...ds],
            fs = [],
            Bs = [];
          for (const {
              face: Xs,
              slot: Es
            }
            of ss) null !== Xs && (xs.some((ss => (0, Gs.r)(Xs, ss, rs.b))) ? Bs.push(Es) : (fs.push(Es), xs.push(Xs)));
          const Ys = [...fs, ...Bs];
          return ss.map((ss => {
            let {
              slot: ds,
              face: xs
            } = ss;
            return null === xs ? ds : Ys.shift()
          }))
        }(fs, [...Bs, ...Ys].filter((ss => null !== ss)))
      } finally {
        for (const {
            probe: ss
          }
          of xs) ss.remove()
      }
    }

    function Vs(ss, ds) {
      const [xs, Gs] = (0, fs.useState)((() => (0, Xs.m)(ss)));
      return (0, fs.useLayoutEffect)((() => {
        var xs;
        const fs = ds.current;
        if (!fs) return;
        const rs = (0, Xs.m)(ss),
          qs = () => {
            const ss = Ls(fs, rs);
            Gs((ds => {
              const xs = null !== ss && void 0 !== ss ? ss : ds.length === rs.length ? ds : rs;
              return xs.join() === ds.join() ? ds : xs
            }))
          };
        qs(), window.addEventListener("resize", qs);
        const Ns = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(qs);
        null === Ns || void 0 === Ns || Ns.observe(null !== (xs = fs.closest(".BottomRightElements")) && void 0 !== xs ? xs : fs);
        const Ks = [(0, Bs.m)(Ys.e, qs), (0, Bs.m)(Es.b, qs), (0, Bs.m)(Ys.t, qs)];
        return () => {
          window.removeEventListener("resize", qs), null === Ns || void 0 === Ns || Ns.disconnect();
          for (const ss of Ks) ss()
        }
      }), [ss, ds]), xs.length === (0, Xs.m)(ss).length ? xs : (0, Xs.m)(ss)
    }
  },
  10951: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Fs,
      C: () => Ns,
      D: () => rs,
      G: () => Ks,
      I: () => Es,
      J: () => Ls,
      L: () => Gs,
      d: () => Bs,
      f: () => Xs,
      j: () => fs,
      n: () => Vs,
      r: () => ws,
      v: () => qs,
      y: () => Ys
    });
    const fs = ss => ({
      left: ss.left,
      top: ss.top,
      right: ss.right,
      bottom: ss.bottom
    });

    function Bs(ss) {
      return {
        x: (ss.left + ss.right) / 2,
        y: (ss.top + ss.bottom) / 2
      }
    }

    function Gs(ss) {
      return 0 === ss.length ? null : ss.reduce(((ss, ds) => ({
        left: Math.min(ss.left, ds.left),
        top: Math.min(ss.top, ds.top),
        right: Math.max(ss.right, ds.right),
        bottom: Math.max(ss.bottom, ds.bottom)
      })))
    }

    function Ys(ss, ds) {
      const xs = Math.max(0, (ds - (ss.right - ss.left)) / 2),
        fs = Math.max(0, (ds - (ss.bottom - ss.top)) / 2);
      return {
        left: ss.left - xs,
        top: ss.top - fs,
        right: ss.right + xs,
        bottom: ss.bottom + fs
      }
    }

    function Xs(ss, ds) {
      return ds.x >= ss.left && ds.x <= ss.right && ds.y >= ss.top && ds.y <= ss.bottom
    }

    function rs(ss, ds, xs) {
      let fs = null,
        Gs = 1 / 0;
      for (const {
          id: Bs,
          box: Ys
        }
        of ds) {
        const ds = (Ys.right - Ys.left) * (Ys.bottom - Ys.top);
        Xs(Ys, ss) && ds < Gs && (Gs = ds, fs = Bs)
      }
      if (null !== fs) return fs;
      let rs = 1 / 0;
      for (const {
          id: Es,
          box: qs
        }
        of ds) {
        if (!Xs(Ys(qs, xs), ss)) continue;
        const ds = Bs(qs),
          Gs = Math.hypot(ss.x - ds.x, ss.y - ds.y);
        Gs < rs && (rs = Gs, fs = Es)
      }
      return fs
    }

    function Es(ss, ds, xs) {
      return {
        left: xs.left,
        top: xs.top,
        right: ss - xs.right,
        bottom: ds - xs.bottom
      }
    }

    function qs(ss, ds, xs, fs) {
      const Bs = (ss, ds, xs) => Math.max(Math.min(ds, 0), Math.min(Math.max(xs, 0), ss));
      return {
        x: Bs(ds, fs.left - ss.left, fs.right - ss.right),
        y: Bs(xs, fs.top - ss.top, fs.bottom - ss.bottom)
      }
    }

    function Ns(ss, ds, xs, fs, Bs) {
      const Gs = ss.dx * fs + ds,
        Ys = ss.dy * Bs + xs,
        Xs = ss => Math.max(-1, Math.min(1, ss));
      return {
        dx: Xs(Gs / fs),
        dy: Xs(Ys / Bs)
      }
    }

    function Ks(ss, ds, xs, fs) {
      return ds <= 0 || xs <= 0 ? 1 : Math.max(.05, Math.min(1, ss / ds, fs / xs))
    }

    function ws(ss, ds, xs) {
      return Math.min(ss.right, ds.right) - Math.max(ss.left, ds.left) > xs && Math.min(ss.bottom, ds.bottom) - Math.max(ss.top, ds.top) > xs
    }

    function Ls(ss, ds) {
      const xs = (ss, ds, xs, fs) => ds - ss > fs - xs ? xs - ss > ds - fs ? fs - ds : xs - ss : ss < xs ? xs - ss : ds > fs ? fs - ds : 0;
      return {
        x: xs(ss.left, ss.right, ds.left, ds.right),
        y: xs(ss.top, ss.bottom, ds.top, ds.bottom)
      }
    }

    function Vs(ss, ds, xs) {
      return ws(ss, {
        left: 0,
        top: 0,
        right: ds,
        bottom: xs
      }, 0)
    }

    function Fs(ss, ds) {
      let {
        avoid: xs = null,
        bounds: fs = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Bs = 0, Gs = 1 / 0;
      return ss.forEach(((ss, Ys) => {
        const Xs = ds.filter((ds => ws(ss, ds, 0))).length,
          rs = null !== fs && (ss.left < fs.left || ss.top < fs.top || ss.right > fs.right || ss.bottom > fs.bottom),
          Es = Xs + (xs && ws(ss, xs, 0) ? 1e3 : 0) + (rs ? 1e6 : 0);
        Es < Gs && (Bs = Ys, Gs = Es)
      })), Bs
    }
  },
  10947: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Ks,
      C: () => Ns,
      c: () => Xs,
      f: () => us,
      j: () => ps,
      k: () => Os,
      o: () => rs,
      s: () => Ls,
      t: () => qs,
      u: () => es,
      v: () => gs,
      y: () => Es,
      z: () => ws
    });
    var fs = xs(10951),
      Bs = xs(3887);
    const Gs = {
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
        ...Object.fromEntries(Bs.J.map((ss => [ss, "menu"])))
      },
      Ys = ss => Bs.z.filter((ds => Gs[ds] === ss)),
      Xs = new Set(Ys("cluster")),
      rs = new Set(Ys("inventory")),
      Es = ss => "inventory" === ss || rs.has(ss),
      qs = ss => {
        const ds = Gs[ss];
        return void 0 === ds ? [] : [ds, ...qs(ds)]
      },
      Ns = ss => [ss, ...qs(ss)],
      Ks = (ss, ds, xs) => "shop" === ss && ds ? xs("inventory") ? ["inventory"] : xs("bag") ? [ss, "bag"] : [ss] : [ss],
      ws = (ss, ds, xs, Bs) => {
        const Gs = ss => {
          const Gs = ds[ss],
            {
              x: Ys,
              y: Xs
            } = Gs && Bs(ss) ? (0, fs.J)(Gs, xs) : {
              x: 0,
              y: 0
            };
          return Gs && {
            left: Gs.left + Ys,
            top: Gs.top + Xs,
            right: Gs.right + Ys,
            bottom: Gs.bottom + Xs
          }
        };
        return ss.flatMap((ss => {
          const Ys = ds[ss];
          if ("inventory" !== ss || !Ys || Ys.right - Ys.left <= xs.right - xs.left && Ys.bottom - Ys.top <= xs.bottom - xs.top) return [ss];
          const [Xs, rs] = [Gs("shop"), Gs("bag")];
          return Xs && rs && !(0, fs.r)(Xs, rs, 0) ? ["shop", "bag"].filter(Bs) : [ss]
        }))
      },
      Ls = new Map([
        ["cluster", Xs],
        ["inventory", rs]
      ]),
      Vs = ["cluster"],
      Fs = [...Vs, ...Bs.z.filter((ss => !Vs.includes(ss) && !Gs[ss]))],
      is = ss => [ss, ...Ys(ss).flatMap(is)],
      Os = Fs.flatMap(is).map((ss => ({
        id: ss,
        label: `hudLayout:${ss}`,
        ...Bs.w[ss],
        parent: Gs[ss]
      }))),
      ps = Object.fromEntries(Os.map((ss => [ss.id, ss]))),
      us = "data-hud-el";

    function gs(ss, ds, xs, fs) {
      const Bs = xs(function(ss, ds) {
          return "attack" !== ss || ds ? ps[ss].label : "hudLayout:attackContext"
        }(ss, ds)),
        Gs = fs[ss];
      return Gs ? xs("hudLayout:slotWithKey", {
        slot: Bs,
        key: Gs
      }) : Bs
    }

    function es(ss, ds, xs, fs) {
      return ss.map((ss => gs(ss, ds, xs, fs))).join(", ")
    }
  },
  10955: (ss, ds, xs) => {
    xs.d(ds, {
      C: () => rs,
      d: () => Xs,
      h: () => Gs,
      k: () => Bs,
      m: () => Ys,
      q: () => Ks,
      u: () => Es,
      v: () => Ns,
      y: () => qs
    });
    var fs = xs(3887);
    const Bs = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Gs = {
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

    function Ys(ss) {
      return ss ? ["X"] : ["P", "X"]
    }
    const Xs = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: fs.J,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function rs(ss, ds, xs) {
      const fs = ss.querySelector(".InGameUi .TouchComponentsButtons");
      if (!fs) return Xs;
      const Gs = {},
        Ys = {};
      for (const Xs of Bs) {
        const ss = fs.querySelector(`.TouchSlot${Xs} > .TouchKey`);
        if (ss) {
          var rs, Es;
          Gs[Xs] = ss.cloneNode(!0);
          const ds = (null !== (rs = null === (Es = ss.querySelector(".TouchKeyLabel")) || void 0 === Es ? void 0 : Es.textContent) && void 0 !== rs ? rs : "").split(/\s+/).filter((ss => !/[\d\xd7]/.test(ss))).join(" ");
          ds && (Ys[Xs] = ds)
        }
      }
      const qs = ds => {
          const xs = ss.querySelector(`.InGameUi ${ds}`);
          return null !== xs && !xs.classList.contains("Hidden")
        },
        Ns = [...ss.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ss => ss.cloneNode(!0)));
      return {
        faces: Object.keys(Gs).length > 0 ? Gs : null,
        names: Ys,
        shop: qs(".TouchInventoryKey.ShopKey"),
        bag: qs(".TouchInventoryKey.BagKey"),
        sprint: qs(".TouchSprintHit"),
        items: Ns.length > 0 ? Ns : null,
        rowIcons: ds,
        pinnedIcons: xs
      }
    }

    function Es(ss, ds) {
      const {
        faces: xs
      } = ss;
      return null === xs || Bs.some((ss => Gs[ss] === ds && void 0 !== xs[ss]))
    }

    function qs(ss, ds) {
      const xs = {};
      for (const fs of [...Ys(ds), "G"]) {
        const ds = ss.names[fs];
        ds && (xs[Gs[fs]] = ds)
      }
      return xs
    }

    function Ns(ss, ds) {
      const {
        faces: xs
      } = ss;
      if (null === xs) return [];
      const fs = new Set(Object.keys(xs).map((ss => Gs[ss])));
      return Ys(ds).filter((ss => !fs.has(Gs[ss])))
    }

    function Ks(ss, ds) {
      ss.replaceChildren(...[...ds.childNodes].map((ss => ss.cloneNode(!0))))
    }
  },
  10953: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      c: () => qs
    });
    var fs = xs(10951),
      Bs = xs(10947),
      Gs = xs(3887),
      Ys = xs(3948);
    const Xs = 2,
      rs = new Set(["effects"]),
      Es = (ss, ds, xs) => {
        const fs = (0, Bs.t)(ds).includes(ss) ? ss : (0, Bs.t)(ss).includes(ds) ? ds : null;
        if (null === fs || "joystick" === fs || "chat" === fs) return !1;
        const Xs = fs === ss ? ds : ss;
        if ("menu" === fs) return (0, Ys.D)(Xs, xs.hudElements[Xs]);
        if ("hotbar" !== fs || !(0, Bs.y)(Xs)) return !0;
        if ((0, Gs.T)(xs.hudElements[Xs]) || (0, Gs.T)(xs.hudElements.inventory)) return !1;
        return !(xs.hudLocked.includes(Xs) || xs.hudLocked.includes("inventory")) || (0, Gs.P)(xs.hudElements.hotbar)
      };

    function qs(ss, ds, xs, qs) {
      const Ns = ss => (0, Bs.C)(ss).some((ss => (0, Gs.u)(xs.hudElements, ss) || (0, Ys.z)(ss, xs, qs)));
      if (Ns(ss) || rs.has(ss)) return [];
      const Ks = ss => {
          var ds, fs;
          return "bag" === ss && 1 !== (null !== (ds = null === (fs = xs.hudElements.shop) || void 0 === fs ? void 0 : fs[2]) && void 0 !== ds ? ds : 1) || (0, Bs.C)(ss).some((ss => void 0 !== xs.hudElements[ss]))
        },
        ws = Bs.s.get(ss),
        Ls = ds.filter((ds => {
          let {
            id: xs
          } = ds;
          return ws ? ws.has(xs) && !Ns(xs) : xs === ss
        })),
        Vs = new Set;
      for (const Bs of ds) Bs.id === ss || null !== ws && void 0 !== ws && ws.has(Bs.id) || Vs.has(Bs.id) || Ns(Bs.id) || rs.has(Bs.id) || Ls.some((ss => {
        let {
          id: ds,
          box: Gs
        } = ss;
        return !Es(ds, Bs.id, xs) && (Ks(ds) || Ks(Bs.id)) && (0, fs.r)(Gs, Bs.box, Xs)
      })) && Vs.add(Bs.id);
      return [...Vs]
    }
  },
  10733: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      g: () => fs
    });
    const fs = "controllerOpenKeyboard",
      Bs = "controllerKeyboardVisible"
  },
  10849: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => is,
      d: () => gs,
      h: () => us,
      k: () => ps,
      o: () => es,
      r: () => Rs
    });
    var fs = xs(456),
      Bs = xs(66),
      Gs = xs(1765),
      Ys = xs(1418),
      Xs = xs(19),
      rs = xs(31),
      Es = xs(10842);
    const qs = "quickChatPhrases",
      Ns = "quickChatCustomPhrasesChanged",
      Ks = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      ws = ss => {
        if ("string" !== typeof ss) return null;
        const ds = ss.trim().slice(0, fs.Dd).trim();
        return "" === ds || ds.startsWith("/") ? null : ds
      },
      Ls = ss => {
        const ds = {};
        if (!Array.isArray(ss)) return ds;
        for (const xs of ss) {
          if (!Array.isArray(xs)) continue;
          const ss = Es.i.find((ss => Ks[ss] === xs[0])),
            fs = ws(xs[1]);
          void 0 !== ss && null !== fs && (ds[ss] = fs)
        }
        return ds
      };
    let Vs = Ls(rs.i.getItem(qs));
    const Fs = () => {
      Vs = Ls(rs.i.getItem(qs))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ss => {
      ss.key !== rs.i.userKeyToStorageKey(qs) && null !== ss.key || (Fs(), Xs.k.EE(Ns, Vs))
    }));
    const is = () => Vs,
      Os = ss => {
        Vs = ss;
        const ds = (ss => Es.i.flatMap((ds => {
          const xs = ss[ds];
          return void 0 === xs ? [] : [
            [Ks[ds], xs]
          ]
        })))(ss);
        0 === ds.length ? rs.i.removeItem(qs) : rs.i.setItem(qs, ds), Xs.k.EE(Ns, ss)
      },
      ps = (ss, ds, xs) => {
        const fs = ws(ds),
          Bs = {
            ...Vs
          };
        null === fs || fs === xs ? delete Bs[ss] : Bs[ss] = fs, Bs[ss] !== Vs[ss] && Os(Bs)
      },
      us = ss => {
        if (void 0 !== Vs[ss]) {
          const ds = {
            ...Vs
          };
          delete ds[ss], Os(ds)
        }
      },
      gs = () => {
        Object.keys(Vs).length > 0 && Os({})
      },
      es = () => (0, Gs.f)(Ns, Vs),
      Rs = () => {
        const {
          t: ss
        } = (0, Ys.I)(), ds = es();
        return (0, Bs.useMemo)((() => Es.i.map((xs => {
          var fs;
          return null !== (fs = ds[xs]) && void 0 !== fs ? fs : ss(xs)
        }))), [ss, ds])
      }
  },
  10842: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => fs,
      j: () => Bs
    });
    const fs = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Bs = new class {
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
      Gs = (ss, ds, xs) => {
        if (!ss.startsWith("/")) return [];
        const fs = [];
        for (let Bs = ds.length - 1; Bs >= 0 && fs.length < xs; Bs--) {
          const xs = ds[Bs].trim();
          xs.startsWith(ss) && xs !== ss && !fs.includes(xs) && fs.push(xs)
        }
        return fs
      }
  },
  10929: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      f: () => rs
    });
    var fs = xs(16),
      Bs = xs(1621),
      Gs = xs(117);
    const Ys = {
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

    function Xs() {
      return (0, Gs.isMobile)() && "function" === typeof navigator.vibrate
    }
    const rs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, ds) {
        var xs;
        if (!this.deps.enabled()) return;
        const fs = Ys[ss],
          Bs = null !== ds && void 0 !== ds ? ds : fs.pattern;
        if (null === Bs) return void console.warn("No vibration pattern for", ss);
        const Gs = this.deps.now();
        Gs - this.lastAnyAt < 40 && fs.priority < this.playingPriority || Gs - (null !== (xs = this.lastAt.get(ss)) && void 0 !== xs ? xs : -1 / 0) < fs.minGapMs || Gs < this.playingUntil && fs.priority < this.playingPriority || (this.lastAt.set(ss, Gs), this.lastAnyAt = Gs, this.playingUntil = Gs + Bs.reduce(((ss, ds) => ss + ds), 0), this.playingPriority = fs.priority, this.deps.vibrate(Bs))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => Xs() && fs.c.get("isTouchScreen") && fs.c.get("clientEscMenuOptions").vibration && !(0, Bs.e)()
    })
  },
  10927: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      f: () => Ys,
      h: () => Xs,
      l: () => rs
    });
    var fs = xs(19);
    const Bs = "touchSprintChanged";
    let Gs = !0;

    function Ys() {
      return Gs
    }

    function Xs(ss) {
      ss !== Gs && (Gs = ss, fs.k.EE(Bs, ss))
    }

    function rs(ss, ds) {
      return null !== ss && null !== ds && ss > ds
    }
  },
  10837: (ss, ds, xs) => {
    function fs(ss, ds) {
      return !ss.hidden && (ds || !ss.isRewardedAd)
    }

    function Bs(ss) {
      return "object" === typeof ss ? ss.option : ss
    }

    function Gs(ss, ds) {
      var xs;
      if ("dropdown" === (null === (xs = ss.userInput) || void 0 === xs ? void 0 : xs.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
        for (const xs of ss.userInput.dropdownOptions)
          if (Bs(xs) === ds) return "object" === typeof xs ? xs.cost : ss.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", ds)
      }
      return ss.cost
    }

    function Ys(ss, ds, xs) {
      var fs;
      const Bs = null !== (fs = xs.excludedPlayers) && void 0 !== fs ? fs : [ds];
      return ss.filter((ss => !Bs.includes(ss)))
    }
    xs.d(ds, {
      e: () => Gs,
      f: () => Bs,
      g: () => Ys,
      j: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);