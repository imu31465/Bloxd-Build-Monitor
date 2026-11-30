export const id = 176;
export const ids = [176];
export const modules = {
  10313: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ps,
      f: () => ms
    });
    var Ts = fs(53),
      ws = fs(28),
      Ds = fs(3648),
      Ks = fs(4898),
      ls = fs(10315);
    const Fs = 6,
      vs = 4,
      Us = ["HudMove-inventory", "HudLocked-inventory"];

    function Hs(ss) {
      let {
        left: Qs,
        right: fs,
        height: Ts,
        rowTop: ws,
        besideBottom: Ds,
        obstacles: Ks
      } = ss;
      const ls = Ks.filter((ss => ss.left < fs + Fs && ss.right > Qs - Fs));
      let Us = Ds;
      for (let Fs = 0; Fs <= ls.length; Fs++) {
        const ss = ls.filter((ss => ss.top < Us + vs && ss.bottom > Us - Ts - vs));
        if (0 === ss.length) break;
        Us = Math.min(...ss.map((ss => ss.top))) - vs
      }
      return Us === Ds ? null : Math.ceil(ws - Us)
    }

    function as(ss) {
      let {
        start: Qs,
        end: fs,
        width: Ts,
        zoneRight: ws
      } = ss;
      const Ds = Math.max(0, Math.floor(fs - Qs - Ts));
      return null === ws ? 0 : Math.min(Ds, Math.max(0, Math.ceil(ws + Fs - Qs)))
    }

    function Bs(ss) {
      var Qs;
      const fs = ss.querySelector(".JoystickZone"),
        Ts = null === fs || void 0 === fs ? void 0 : fs.getBoundingClientRect();
      if (!fs || !Ts || 0 === Ts.width) return null;
      const ws = null === (Qs = fs.parentElement) || void 0 === Qs ? void 0 : Qs.getBoundingClientRect();
      return ws && ws.width > 0 ? Math.min(Ts.right, ws.left + ws.width * Os) : Ts.right
    }
    const Os = .35;

    function As(ss) {
      return Array.from(ss.children).filter((ss => !ss.classList.contains("HotBarRow")))
    }

    function Ms(ss) {
      return function(ss) {
        const Qs = [],
          fs = (ss, Ts) => {
            const ws = ss.getBoundingClientRect();
            if (ws.width > 0 && ws.height > 0) Qs.push(ss);
            else if (Ts < 2)
              for (const Qs of Array.from(ss.children)) fs(Qs, Ts + 1)
          };
        for (const Ts of ss) fs(Ts, 0);
        return Qs
      }(As(ss).flatMap((ss => ss.classList.contains("AuraBarWrapper") ? [] : ss.classList.contains("BottomScreenStatBarList") ? Array.from(ss.children) : [ss]))).filter((ss => !ss.matches(ys)))
    }
    const ys = "[data-over-keys]",
      es = 8;

    function ns(ss, Qs, fs) {
      const Ts = (ss.top + ss.bottom) / 2;
      let ws = ss.bottom;
      for (let Ks = 0; Ks <= Qs.length; Ks++) {
        const fs = ws - (ss.bottom - ss.top),
          Ds = Qs.filter((Qs => Qs.left < ss.right && Qs.right > ss.left && Qs.top < ws + es && Qs.bottom > fs));
        if (0 === Ds.length) break;
        const Ks = Math.min(...Ds.map((ss => ss.top)));
        if (Ks < Ts) return 0;
        ws = Ks - es
      }
      const Ds = Math.ceil(ss.bottom - ws);
      return ss.top - Ds < fs ? 0 : Ds
    }

    function Ns(ss, Qs) {
      var fs;
      const Ts = null === (fs = ss.querySelector(":scope > .AuraBarWrapper")) || void 0 === fs ? void 0 : fs.getBoundingClientRect();
      return (Ts && Ts.height > 0 ? Ts.top : Qs) - vs
    }
    const cs = ".BottomScreenMessage, [data-passing-over-row]";

    function Gs(ss, Qs, fs, Ts, ws) {
      const Ds = ss => ss.map((ss => ss.getBoundingClientRect())),
        Ks = Hs({
          ...fs,
          obstacles: Ds(fs.obstacles.filter((ss => !ss.matches(cs))))
        }),
        ls = Qs.ownerDocument.defaultView,
        Fs = `${null===ls||void 0===ls?void 0:ls.innerWidth}x${null===ls||void 0===ls?void 0:ls.innerHeight}:${Ts}:${Math.round(fs.rowTop)}`,
        vs = ss.get(Qs),
        Us = (null === vs || void 0 === vs ? void 0 : vs.at) === Fs ? (as = vs.rise, Bs = Ks, null === as ? Bs : null === Bs ? as : Math.max(as, Bs)) : Ks;
      var as, Bs;
      const Os = Hs({
        ...fs,
        besideBottom: null === Us ? fs.besideBottom : fs.rowTop - Us,
        obstacles: Ds(fs.obstacles)
      });
      return ws && ss.set(Qs, {
        at: Fs,
        rise: Us
      }), null !== Os && void 0 !== Os ? Os : Us
    }

    function Cs(ss, Qs, fs, Ts) {
      var ws;
      return (null === Qs || void 0 === Qs ? void 0 : Qs.shift) !== fs.shift && ss.style.setProperty(Ts.shift, `${fs.shift}px`), (null === Qs || void 0 === Qs ? void 0 : Qs.rise) !== fs.rise && function(ss, Qs, fs, Ts) {
        ss.classList.toggle(Qs, null !== Ts), null === Ts ? ss.style.removeProperty(fs) : ss.style.setProperty(fs, `${Ts}px`)
      }(ss, Ts.riseClass, Ts.rise, fs.rise), (null !== (ws = null === Qs || void 0 === Qs ? void 0 : Qs.shift) && void 0 !== ws ? ws : 0) !== fs.shift
    }
    const ks = new WeakMap,
      hs = new WeakMap,
      Zs = new WeakMap,
      Ls = new WeakMap,
      ds = "(orientation: portrait) and (max-width: 600px)";

    function ts(ss, Qs) {
      const fs = ss.getBoundingClientRect();
      if (0 === fs.width) return null;
      const Ts = [fs, ...Array.from(ss.children).filter((ss => !(ss => Qs.contains(ss.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(ss))).map((ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0))];
      return {
        left: Math.min(...Ts.map((ss => ss.left))),
        top: Math.min(...Ts.map((ss => ss.top))),
        right: Math.max(...Ts.map((ss => ss.right))),
        bottom: Math.max(...Ts.map((ss => ss.bottom)))
      }
    }

    function rs(ss) {
      var Qs, fs, Ts;
      const ws = ss.documentElement.classList;
      if (!ws.contains("TouchHotbar") || !ws.contains("TouchHotbarKeysAbove") || Us.some((ss => ws.contains(ss))) || !1 !== (null === (Qs = ss.defaultView) || void 0 === Qs || null === (fs = Qs.matchMedia) || void 0 === fs ? void 0 : fs.call(Qs, ds).matches)) return !1;
      const Ds = ss.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Ks = null === Ds || void 0 === Ds ? void 0 : Ds.closest(".BottomMiddleElements"),
        ls = null === Ds || void 0 === Ds ? void 0 : Ds.parentElement,
        Fs = null === ls || void 0 === ls ? void 0 : ls.querySelector(".HotBarGameItemsContainer");
      if (!Ds || !Ks || !ls || !Fs || Ks.classList.contains("TouchInventoryOpen") || Ds.querySelector("[data-pressing]")) return !1;
      const vs = ts(Ds, ws),
        Hs = Zs.get(Ks),
        Os = {
          shift: 0,
          rise: null
        };
      let As = 0;
      if (vs) {
        var ys;
        const Qs = Fs.getBoundingClientRect(),
          fs = vs.right - vs.left,
          Ts = vs.bottom - vs.top;
        Os.shift = as({
          start: Qs.left,
          end: Qs.right,
          width: fs,
          zoneRight: Bs(ss)
        });
        const Ds = ls.getBoundingClientRect().top,
          Us = Ns(Ks, Ds),
          es = Ms(Ks).filter((ss => !ss.classList.contains("BottomScreenMessage"))),
          ns = (null !== (ys = null === Hs || void 0 === Hs ? void 0 : Hs.shift) && void 0 !== ys ? ys : 0) === Os.shift,
          cs = (ss, ws) => {
            const ls = Qs.left + ws;
            return Gs(ss, Ks, {
              left: ls,
              right: ls + fs,
              height: Ts,
              rowTop: Ds,
              besideBottom: Us,
              obstacles: es
            }, `${Math.round(Qs.left)}+${ws}:${Math.round(fs)}x${Math.round(Ts)}`, ns)
          };
        if (Os.rise = cs(ks, Os.shift), 0 !== Os.shift && (ws.contains("HudMove-shop") || ws.contains("HudMove-bag"))) {
          const ss = ss => null === ss ? Us : Ds - ss;
          As = Math.round(ss(cs(hs, 0)) - ss(Os.rise))
        }
      }
      return Zs.set(Ks, Os), (null !== (Ts = Ls.get(Ks)) && void 0 !== Ts ? Ts : 0) !== As && (0 === As ? Ks.style.removeProperty("--touch-keys-above-moved-drop") : Ks.style.setProperty("--touch-keys-above-moved-drop", `${As}px`), Ls.set(Ks, As)), Cs(Ks, Hs, Os, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const us = new WeakMap,
      Is = new WeakMap;

    function ps(ss) {
      xs(ss) && xs(ss),
        function(ss) {
          rs(ss) && rs(ss)
        }(ss),
        function(ss) {
          const Qs = ss.querySelector(".BottomMiddleElements"),
            fs = Qs ? Array.from(Qs.querySelectorAll(ys)) : [];
          if (0 === fs.length || ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const Ts = Array.from(ss.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(ls.c).filter((ss => null !== ss));
          for (const ws of fs) {
            const ss = ws.getBoundingClientRect(),
              Qs = parseFloat(ws.style.getPropertyValue("--over-keys-lift")) || 0,
              fs = ss.width > 0 ? ns({
                left: ss.left,
                top: ss.top + Qs,
                right: ss.right,
                bottom: ss.bottom + Qs
              }, Ts, 0) : 0;
            fs !== Qs && (0 === fs ? ws.style.removeProperty("--over-keys-lift") : ws.style.setProperty("--over-keys-lift", `${fs}px`))
          }
        }(ss)
    }

    function xs(ss) {
      var Qs, fs, Ts;
      const ws = ss.documentElement.classList;
      if (!ws.contains("TouchHotbar") || ws.contains("TouchHotbarKeysAbove") || Us.some((ss => ws.contains(ss))) || null === (Qs = ss.defaultView) || void 0 === Qs || null === (fs = Qs.matchMedia) || void 0 === fs || !fs.call(Qs, qs).matches) return !1;
      const Ds = ss.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Ks = null === Ds || void 0 === Ds ? void 0 : Ds.parentElement,
        ls = null === Ds || void 0 === Ds ? void 0 : Ds.closest(".BottomMiddleElements"),
        Fs = null === ls || void 0 === ls ? void 0 : ls.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Ds || !Ks || !ls || !Fs || ls.classList.contains("TouchInventoryOpen")) return !1;
      const vs = Ds.getBoundingClientRect();
      if (0 === vs.width) return !1;
      const Hs = Fs.getBoundingClientRect(),
        Os = Ks.getBoundingClientRect().top,
        As = as({
          start: Hs.left,
          end: Hs.right,
          width: vs.width,
          zoneRight: Bs(ss)
        }),
        ys = us.get(ls),
        es = Hs.left + As,
        ns = {
          shift: As,
          rise: Gs(Is, ls, {
            left: es,
            right: es + vs.width,
            height: vs.height,
            rowTop: Os,
            besideBottom: Ns(ls, Os),
            obstacles: Ms(ls)
          }, `${As}:${Math.round(vs.width)}`, (null !== (Ts = null === ys || void 0 === ys ? void 0 : ys.shift) && void 0 !== Ts ? Ts : 0) === As)
        };
      return us.set(ls, ns), Cs(ls, ys, ns, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }
    const qs = "(orientation: landscape) and (max-height: 500px)";

    function ms(ss, Qs, fs) {
      (0, Ts.useLayoutEffect)((() => {
        var Qs;
        const Ts = null === (Qs = ss.current) || void 0 === Qs ? void 0 : Qs.closest(".BottomMiddleElements");
        if (!Ts || fs) return;
        const ls = new ResizeObserver((() => {
            Hs(!1)
          })),
          Fs = () => {
            ls.disconnect();
            const ss = document.querySelector(".JoystickZone");
            for (const Qs of [ss, Ts, Ts.querySelector(".HotBarGameItemsContainer"), ...Ms(Ts), ...Ts.querySelectorAll(ys)]) Qs && ls.observe(Qs)
          };
        let vs = null,
          Us = !1;
        const Hs = ss => {
            Us ||= ss, vs ??= requestAnimationFrame((() => {
              vs = null, Us && (Us = !1, Fs()), ps(document)
            }))
          },
          as = new MutationObserver((() => {
            Hs(!0)
          }));
        as.observe(Ts, {
          childList: !0
        });
        for (const ss of As(Ts)) as.observe(ss, {
          childList: !0,
          subtree: !0
        });
        ps(document), Fs();
        const Bs = () => {
            Hs(!0)
          },
          Os = [(0, ws.m)(Ds.f, Bs), (0, ws.m)(Ks.d, Bs)],
          es = new MutationObserver((() => {
            Hs(!1)
          }));
        return ss.current && es.observe(ss.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          es.disconnect(), null !== vs && cancelAnimationFrame(vs), ls.disconnect(), as.disconnect();
          for (const ss of Os) ss()
        }
      }), [ss, Qs, fs])
    }
  },
  10315: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Hs,
      f: () => Ms
    });
    var Ts = fs(53),
      ws = fs(28),
      Ds = fs(10292),
      Ks = fs(3648),
      ls = fs(10306),
      Fs = fs(10298),
      vs = fs(4898);

    function Us(ss) {
      const Qs = ss.getBoundingClientRect();
      return Qs.width > 0 && Qs.height > 0 ? (0, Ds.h)(Qs) : null
    }

    function Hs(ss) {
      const Qs = ss.ownerDocument.documentElement.classList,
        fs = ss.classList.contains("ShopKey") ? "HudHide-shop" : ss.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== fs && (Qs.contains(fs) || Qs.contains("HudHide-inventory")) ? null : Us(ss)
    }

    function as(ss) {
      const Qs = Us(ss),
        fs = ss.firstElementChild;
      if (null === Qs) return null;
      const {
        x: Ts,
        y: ws
      } = (0, Ds.b)(Qs), Ks = fs.offsetWidth / 2, ls = fs.offsetHeight / 2;
      return {
        left: Ts - Ks,
        top: ws - ls,
        right: Ts + Ks,
        bottom: ws + ls
      }
    }

    function Bs(ss, Qs) {
      const fs = ss.ownerDocument.createElement("div");
      fs.className = `TouchSlotProbe TouchSlot${Qs}`, ss.append(fs);
      const Ts = Us(fs);
      return fs.remove(), Ts
    }
    const Os = `.TouchInventoryKey, .TouchSprintKey, ${Ks.e}`;

    function As(ss, Qs) {
      const fs = Qs.map((Qs => ({
        slot: Qs,
        face: Bs(ss, Qs)
      })));
      if (fs.every((ss => {
          let {
            face: Qs
          } = ss;
          return null === Qs
        }))) return null;
      return function(ss, Qs) {
        const fs = [...Qs],
          Ts = [],
          ws = [];
        for (const {
            face: ls,
            slot: vs
          }
          of ss) null !== ls && (fs.some((ss => (0, Ds.m)(ls, ss, Fs.b))) ? ws.push(vs) : (Ts.push(vs), fs.push(ls)));
        const Ks = [...Ts, ...ws];
        return ss.map((ss => {
          let {
            slot: Qs,
            face: fs
          } = ss;
          return null === fs ? Qs : Ks.shift()
        }))
      }(fs, [...[...ss.querySelectorAll(":scope > .TouchKeyHit")].filter((ss => ss.classList.contains("BoostKey") || !Qs.some((Qs => ss.classList.contains(`TouchSlot${Qs}`))))).map(as), ...[...ss.ownerDocument.querySelectorAll(Os)].map(Hs)].filter((ss => null !== ss)))
    }

    function Ms(ss, Qs) {
      const [fs, Ds] = (0, Ts.useState)((() => (0, ls.l)(ss)));
      return (0, Ts.useLayoutEffect)((() => {
        var fs;
        const Ts = Qs.current;
        if (!Ts) return;
        const Fs = (0, ls.l)(ss),
          Us = () => {
            const ss = As(Ts, Fs);
            Ds((Qs => {
              const fs = null !== ss && void 0 !== ss ? ss : Qs.length === Fs.length ? Qs : Fs;
              return fs.join() === Qs.join() ? Qs : fs
            }))
          };
        Us(), window.addEventListener("resize", Us);
        const Hs = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Us);
        null === Hs || void 0 === Hs || Hs.observe(null !== (fs = Ts.closest(".BottomRightElements")) && void 0 !== fs ? fs : Ts);
        const as = [(0, ws.m)(Ks.f, Us), (0, ws.m)(vs.d, Us), (0, ws.m)(Ks.r, Us)];
        return () => {
          window.removeEventListener("resize", Us), null === Hs || void 0 === Hs || Hs.disconnect();
          for (const ss of as) ss()
        }
      }), [ss, Qs]), fs.length === (0, ls.l)(ss).length ? fs : (0, ls.l)(ss)
    }
  },
  10292: (ss, Qs, fs) => {
    fs.d(Qs, {
      D: () => vs,
      G: () => Os,
      J: () => Ds,
      b: () => ws,
      d: () => ls,
      h: () => Ts,
      i: () => As,
      m: () => Bs,
      p: () => Us,
      r: () => Ks,
      t: () => Ms,
      x: () => Hs,
      y: () => Fs,
      z: () => as
    });
    const Ts = ss => ({
      left: ss.left,
      top: ss.top,
      right: ss.right,
      bottom: ss.bottom
    });

    function ws(ss) {
      return {
        x: (ss.left + ss.right) / 2,
        y: (ss.top + ss.bottom) / 2
      }
    }

    function Ds(ss) {
      return 0 === ss.length ? null : ss.reduce(((ss, Qs) => ({
        left: Math.min(ss.left, Qs.left),
        top: Math.min(ss.top, Qs.top),
        right: Math.max(ss.right, Qs.right),
        bottom: Math.max(ss.bottom, Qs.bottom)
      })))
    }

    function Ks(ss, Qs) {
      const fs = Math.max(0, (Qs - (ss.right - ss.left)) / 2),
        Ts = Math.max(0, (Qs - (ss.bottom - ss.top)) / 2);
      return {
        left: ss.left - fs,
        top: ss.top - Ts,
        right: ss.right + fs,
        bottom: ss.bottom + Ts
      }
    }

    function ls(ss, Qs) {
      return Qs.x >= ss.left && Qs.x <= ss.right && Qs.y >= ss.top && Qs.y <= ss.bottom
    }

    function Fs(ss, Qs, fs) {
      let Ts = null,
        Ds = 1 / 0;
      for (const {
          id: ws,
          box: Ks
        }
        of Qs) {
        const Qs = (Ks.right - Ks.left) * (Ks.bottom - Ks.top);
        ls(Ks, ss) && Qs < Ds && (Ds = Qs, Ts = ws)
      }
      if (null !== Ts) return Ts;
      let Fs = 1 / 0;
      for (const {
          id: vs,
          box: Us
        }
        of Qs) {
        if (!ls(Ks(Us, fs), ss)) continue;
        const Qs = ws(Us),
          Ds = Math.hypot(ss.x - Qs.x, ss.y - Qs.y);
        Ds < Fs && (Fs = Ds, Ts = vs)
      }
      return Ts
    }

    function vs(ss, Qs, fs) {
      return {
        left: fs.left,
        top: fs.top,
        right: ss - fs.right,
        bottom: Qs - fs.bottom
      }
    }

    function Us(ss, Qs, fs, Ts) {
      const ws = (ss, Qs, fs) => Math.max(Math.min(Qs, 0), Math.min(Math.max(fs, 0), ss));
      return {
        x: ws(Qs, Ts.left - ss.left, Ts.right - ss.right),
        y: ws(fs, Ts.top - ss.top, Ts.bottom - ss.bottom)
      }
    }

    function Hs(ss, Qs, fs, Ts, ws) {
      const Ds = ss.dx * Ts + Qs,
        Ks = ss.dy * ws + fs,
        ls = ss => Math.max(-1, Math.min(1, ss));
      return {
        dx: ls(Ds / Ts),
        dy: ls(Ks / ws)
      }
    }

    function as(ss, Qs, fs, Ts) {
      return Qs <= 0 || fs <= 0 ? 1 : Math.max(.05, Math.min(1, ss / Qs, Ts / fs))
    }

    function Bs(ss, Qs, fs) {
      return Math.min(ss.right, Qs.right) - Math.max(ss.left, Qs.left) > fs && Math.min(ss.bottom, Qs.bottom) - Math.max(ss.top, Qs.top) > fs
    }

    function Os(ss, Qs) {
      const fs = (ss, Qs, fs, Ts) => Qs - ss > Ts - fs ? fs - ss > Qs - Ts ? Ts - Qs : fs - ss : ss < fs ? fs - ss : Qs > Ts ? Ts - Qs : 0;
      return {
        x: fs(ss.left, ss.right, Qs.left, Qs.right),
        y: fs(ss.top, ss.bottom, Qs.top, Qs.bottom)
      }
    }

    function As(ss, Qs, fs) {
      return Bs(ss, {
        left: 0,
        top: 0,
        right: Qs,
        bottom: fs
      }, 0)
    }

    function Ms(ss, Qs) {
      let {
        avoid: fs = null,
        bounds: Ts = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, ws = 0, Ds = 1 / 0;
      return ss.forEach(((ss, Ks) => {
        const ls = Qs.filter((Qs => Bs(ss, Qs, 0))).length,
          Fs = null !== Ts && (ss.left < Ts.left || ss.top < Ts.top || ss.right > Ts.right || ss.bottom > Ts.bottom),
          vs = ls + (fs && Bs(ss, fs, 0) ? 1e3 : 0) + (Fs ? 1e6 : 0);
        vs < Ds && (ws = Ks, Ds = vs)
      })), ws
    }
  },
  10284: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => vs,
      D: () => Bs,
      G: () => as,
      K: () => Hs,
      e: () => ls,
      f: () => Ns,
      j: () => ns,
      n: () => es,
      q: () => Fs,
      r: () => Os,
      s: () => Us,
      w: () => Gs,
      z: () => cs
    });
    var Ts = fs(10292),
      ws = fs(3574);
    const Ds = {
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
        ...Object.fromEntries(ws.D.map((ss => [ss, "menu"])))
      },
      Ks = ss => ws.v.filter((Qs => Ds[Qs] === ss)),
      ls = new Set(Ks("cluster")),
      Fs = new Set(Ks("inventory")),
      vs = ss => "inventory" === ss || Fs.has(ss),
      Us = ss => {
        const Qs = Ds[ss];
        return void 0 === Qs ? [] : [Qs, ...Us(Qs)]
      },
      Hs = ss => [ss, ...Us(ss)],
      as = (ss, Qs, fs) => "shop" === ss && Qs ? fs("inventory") ? ["inventory"] : fs("bag") ? [ss, "bag"] : [ss] : [ss],
      Bs = (ss, Qs, fs, ws) => {
        const Ds = ss => {
          const Ds = Qs[ss],
            {
              x: Ks,
              y: ls
            } = Ds && ws(ss) ? (0, Ts.G)(Ds, fs) : {
              x: 0,
              y: 0
            };
          return Ds && {
            left: Ds.left + Ks,
            top: Ds.top + ls,
            right: Ds.right + Ks,
            bottom: Ds.bottom + ls
          }
        };
        return ss.flatMap((ss => {
          const Ks = Qs[ss];
          if ("inventory" !== ss || !Ks || Ks.right - Ks.left <= fs.right - fs.left && Ks.bottom - Ks.top <= fs.bottom - fs.top) return [ss];
          const [ls, Fs] = [Ds("shop"), Ds("bag")];
          return ls && Fs && !(0, Ts.m)(ls, Fs, 0) ? ["shop", "bag"].filter(ws) : [ss]
        }))
      },
      Os = new Map([
        ["cluster", ls],
        ["inventory", Fs]
      ]),
      As = ["cluster"],
      Ms = [...As, ...ws.v.filter((ss => !As.includes(ss) && !Ds[ss]))],
      ys = ss => [ss, ...Ks(ss).flatMap(ys)],
      es = Ms.flatMap(ys).map((ss => ({
        id: ss,
        label: `hudLayout:${ss}`,
        ...ws.s[ss],
        parent: Ds[ss]
      }))),
      ns = Object.fromEntries(es.map((ss => [ss.id, ss]))),
      Ns = "data-hud-el";

    function cs(ss, Qs, fs, Ts) {
      const ws = fs(function(ss, Qs) {
          return "attack" !== ss || Qs ? ns[ss].label : "hudLayout:attackContext"
        }(ss, Qs)),
        Ds = Ts[ss];
      return Ds ? fs("hudLayout:slotWithKey", {
        slot: ws,
        key: Ds
      }) : ws
    }

    function Gs(ss, Qs, fs, Ts) {
      return ss.map((ss => cs(ss, Qs, fs, Ts))).join(", ")
    }
  },
  10306: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      e: () => Ds,
      h: () => ws,
      l: () => Ks,
      m: () => as,
      o: () => vs,
      s: () => Hs,
      u: () => Us,
      v: () => Fs
    });
    var Ts = fs(3574);
    const ws = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Ds = {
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

    function Ks(ss) {
      return ss ? ["X"] : ["P", "X"]
    }
    const ls = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: Ts.D,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function Fs(ss, Qs, fs) {
      const Ts = ss.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Ts) return ls;
      const Ds = {},
        Ks = {};
      for (const ls of ws) {
        const ss = Ts.querySelector(`.TouchSlot${ls} > .TouchKey`);
        if (ss) {
          var Fs, vs;
          Ds[ls] = ss.cloneNode(!0);
          const Qs = (null !== (Fs = null === (vs = ss.querySelector(".TouchKeyLabel")) || void 0 === vs ? void 0 : vs.textContent) && void 0 !== Fs ? Fs : "").split(/\s+/).filter((ss => !/[\d\xd7]/.test(ss))).join(" ");
          Qs && (Ks[ls] = Qs)
        }
      }
      const Us = Qs => {
          const fs = ss.querySelector(`.InGameUi ${Qs}`);
          return null !== fs && !fs.classList.contains("Hidden")
        },
        Hs = [...ss.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ss => ss.cloneNode(!0)));
      return {
        faces: Object.keys(Ds).length > 0 ? Ds : null,
        names: Ks,
        shop: Us(".TouchInventoryKey.ShopKey"),
        bag: Us(".TouchInventoryKey.BagKey"),
        sprint: Us(".TouchSprintHit"),
        items: Hs.length > 0 ? Hs : null,
        rowIcons: Qs,
        pinnedIcons: fs
      }
    }

    function vs(ss, Qs) {
      const {
        faces: fs
      } = ss;
      return null === fs || ws.some((ss => Ds[ss] === Qs && void 0 !== fs[ss]))
    }

    function Us(ss, Qs) {
      const fs = {};
      for (const Ts of [...Ks(Qs), "G"]) {
        const Qs = ss.names[Ts];
        Qs && (fs[Ds[Ts]] = Qs)
      }
      return fs
    }

    function Hs(ss, Qs) {
      const {
        faces: fs
      } = ss;
      if (null === fs) return [];
      const Ts = new Set(Object.keys(fs).map((ss => Ds[ss])));
      return Ks(Qs).filter((ss => !Ts.has(Ds[ss])))
    }

    function as(ss, Qs) {
      ss.replaceChildren(...[...Qs.childNodes].map((ss => ss.cloneNode(!0))))
    }
  },
  10298: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      e: () => Us
    });
    var Ts = fs(10292),
      ws = fs(10284),
      Ds = fs(3574),
      Ks = fs(3632);
    const ls = 2,
      Fs = new Set(["effects"]),
      vs = (ss, Qs, fs) => {
        const Ts = (0, ws.s)(Qs).includes(ss) ? ss : (0, ws.s)(ss).includes(Qs) ? Qs : null;
        if (null === Ts || "joystick" === Ts || "chat" === Ts) return !1;
        const ls = Ts === ss ? Qs : ss;
        if ("menu" === Ts) return (0, Ks.w)(ls, fs.hudElements[ls]);
        if ("hotbar" !== Ts || !(0, ws.C)(ls)) return !0;
        if ((0, Ds.J)(fs.hudElements[ls]) || (0, Ds.J)(fs.hudElements.inventory)) return !1;
        return !(fs.hudLocked.includes(ls) || fs.hudLocked.includes("inventory")) || (0, Ds.I)(fs.hudElements.hotbar)
      };

    function Us(ss, Qs, fs, Us) {
      const Hs = ss => (0, ws.K)(ss).some((ss => (0, Ds.r)(fs.hudElements, ss) || (0, Ks.u)(ss, fs, Us)));
      if (Hs(ss) || Fs.has(ss)) return [];
      const as = ss => {
          var Qs, Ts;
          return "bag" === ss && 1 !== (null !== (Qs = null === (Ts = fs.hudElements.shop) || void 0 === Ts ? void 0 : Ts[2]) && void 0 !== Qs ? Qs : 1) || (0, ws.K)(ss).some((ss => void 0 !== fs.hudElements[ss]))
        },
        Bs = ws.r.get(ss),
        Os = Qs.filter((Qs => {
          let {
            id: fs
          } = Qs;
          return Bs ? Bs.has(fs) && !Hs(fs) : fs === ss
        })),
        As = new Set;
      for (const ws of Qs) ws.id === ss || null !== Bs && void 0 !== Bs && Bs.has(ws.id) || As.has(ws.id) || Hs(ws.id) || Fs.has(ws.id) || Os.some((ss => {
        let {
          id: Qs,
          box: Ds
        } = ss;
        return !vs(Qs, ws.id, fs) && (as(Qs) || as(ws.id)) && (0, Ts.m)(Ds, ws.box, ls)
      })) && As.add(ws.id);
      return [...As]
    }
  },
  10044: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      f: () => Ts
    });
    const Ts = "controllerOpenKeyboard",
      ws = "controllerKeyboardVisible"
  },
  10162: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ys,
      g: () => cs,
      i: () => Ns,
      k: () => ns,
      n: () => Gs,
      o: () => Cs
    });
    var Ts = fs(351),
      ws = fs(53),
      Ds = fs(1600),
      Ks = fs(1260),
      ls = fs(28),
      Fs = fs(34),
      vs = fs(10158);
    const Us = "quickChatPhrases",
      Hs = "quickChatCustomPhrasesChanged",
      as = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Bs = ss => {
        if ("string" !== typeof ss) return null;
        const Qs = ss.trim().slice(0, Ts.td).trim();
        return "" === Qs || Qs.startsWith("/") ? null : Qs
      },
      Os = ss => {
        const Qs = {};
        if (!Array.isArray(ss)) return Qs;
        for (const fs of ss) {
          if (!Array.isArray(fs)) continue;
          const ss = vs.h.find((ss => as[ss] === fs[0])),
            Ts = Bs(fs[1]);
          void 0 !== ss && null !== Ts && (Qs[ss] = Ts)
        }
        return Qs
      };
    let As = Os(Fs.k.getItem(Us));
    const Ms = () => {
      As = Os(Fs.k.getItem(Us))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ss => {
      ss.key !== Fs.k.userKeyToStorageKey(Us) && null !== ss.key || (Ms(), ls.k.oU(Hs, As))
    }));
    const ys = () => As,
      es = ss => {
        As = ss;
        const Qs = (ss => vs.h.flatMap((Qs => {
          const fs = ss[Qs];
          return void 0 === fs ? [] : [
            [as[Qs], fs]
          ]
        })))(ss);
        0 === Qs.length ? Fs.k.removeItem(Us) : Fs.k.setItem(Us, Qs), ls.k.oU(Hs, ss)
      },
      ns = (ss, Qs, fs) => {
        const Ts = Bs(Qs),
          ws = {
            ...As
          };
        null === Ts || Ts === fs ? delete ws[ss] : ws[ss] = Ts, ws[ss] !== As[ss] && es(ws)
      },
      Ns = ss => {
        if (void 0 !== As[ss]) {
          const Qs = {
            ...As
          };
          delete Qs[ss], es(Qs)
        }
      },
      cs = () => {
        Object.keys(As).length > 0 && es({})
      },
      Gs = () => (0, Ds.i)(Hs, As),
      Cs = () => {
        const {
          t: ss
        } = (0, Ks.D)(), Qs = Gs();
        return (0, ws.useMemo)((() => vs.h.map((fs => {
          var Ts;
          return null !== (Ts = Qs[fs]) && void 0 !== Ts ? Ts : ss(fs)
        }))), [ss, Qs])
      }
  },
  10158: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      h: () => Ts,
      j: () => ws
    });
    const Ts = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const ws = new class {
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
      Ds = (ss, Qs, fs) => {
        if (!ss.startsWith("/")) return [];
        const Ts = [];
        for (let ws = Qs.length - 1; ws >= 0 && Ts.length < fs; ws--) {
          const fs = Qs[ws].trim();
          fs.startsWith(ss) && fs !== ss && !Ts.includes(fs) && Ts.push(fs)
        }
        return Ts
      }
  },
  10270: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => Fs
    });
    var Ts = fs(20),
      ws = fs(1461),
      Ds = fs(101);
    const Ks = {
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

    function ls() {
      return (0, Ds.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Fs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, Qs) {
        var fs;
        if (!this.deps.enabled()) return;
        const Ts = Ks[ss],
          ws = null !== Qs && void 0 !== Qs ? Qs : Ts.pattern;
        if (null === ws) return void console.warn("No vibration pattern for", ss);
        const Ds = this.deps.now();
        Ds - this.lastAnyAt < 40 && Ts.priority < this.playingPriority || Ds - (null !== (fs = this.lastAt.get(ss)) && void 0 !== fs ? fs : -1 / 0) < Ts.minGapMs || Ds < this.playingUntil && Ts.priority < this.playingPriority || (this.lastAt.set(ss, Ds), this.lastAnyAt = Ds, this.playingUntil = Ds + ws.reduce(((ss, Qs) => ss + Qs), 0), this.playingPriority = Ts.priority, this.deps.vibrate(ws))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => ls() && Ts.d.get("isTouchScreen") && Ts.d.get("clientEscMenuOptions").vibration && !(0, ws.f)()
    })
  },
  10266: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      g: () => Ks,
      h: () => ls,
      l: () => Fs
    });
    var Ts = fs(28);
    const ws = "touchSprintChanged";
    let Ds = !0;

    function Ks() {
      return Ds
    }

    function ls(ss) {
      ss !== Ds && (Ds = ss, Ts.k.oU(ws, ss))
    }

    function Fs(ss, Qs) {
      return null !== ss && null !== Qs && ss > Qs
    }
  },
  10155: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return !ss.hidden && (Qs || !ss.isRewardedAd)
    }

    function ws(ss) {
      return "object" === typeof ss ? ss.option : ss
    }

    function Ds(ss, Qs) {
      var fs;
      if ("dropdown" === (null === (fs = ss.userInput) || void 0 === fs ? void 0 : fs.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
        for (const fs of ss.userInput.dropdownOptions)
          if (ws(fs) === Qs) return "object" === typeof fs ? fs.cost : ss.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", Qs)
      }
      return ss.cost
    }

    function Ks(ss, Qs, fs) {
      var Ts;
      const ws = null !== (Ts = fs.excludedPlayers) && void 0 !== Ts ? Ts : [Qs];
      return ss.filter((ss => !ws.includes(ss)))
    }
    fs.d(Qs, {
      c: () => Ds,
      g: () => ws,
      k: () => Ks,
      l: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);