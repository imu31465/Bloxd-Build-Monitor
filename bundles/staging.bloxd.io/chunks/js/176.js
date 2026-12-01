export const id = 176;
export const ids = [176];
export const modules = {
  10397: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => sx,
      h: () => ex
    });
    var rx = Ox(64),
      Kx = Ox(21),
      hx = Ox(3735),
      cx = Ox(4945),
      Jx = Ox(10402);
    const tx = 6,
      Sx = 4,
      Dx = ["HudMove-inventory", "HudLocked-inventory"];

    function ox(xx) {
      let {
        left: Hx,
        right: Ox,
        height: rx,
        rowTop: Kx,
        besideBottom: hx,
        obstacles: cx
      } = xx;
      const Jx = cx.filter((xx => xx.left < Ox + tx && xx.right > Hx - tx));
      let Dx = hx;
      for (let tx = 0; tx <= Jx.length; tx++) {
        const xx = Jx.filter((xx => xx.top < Dx + Sx && xx.bottom > Dx - rx - Sx));
        if (0 === xx.length) break;
        Dx = Math.min(...xx.map((xx => xx.top))) - Sx
      }
      return Dx === hx ? null : Math.ceil(Kx - Dx)
    }

    function ix(xx) {
      let {
        start: Hx,
        end: Ox,
        width: rx,
        zoneRight: Kx
      } = xx;
      const hx = Math.max(0, Math.floor(Ox - Hx - rx));
      return null === Kx ? 0 : Math.min(hx, Math.max(0, Math.ceil(Kx + tx - Hx)))
    }

    function Xx(xx) {
      var Hx;
      const Ox = xx.querySelector(".JoystickZone"),
        rx = null === Ox || void 0 === Ox ? void 0 : Ox.getBoundingClientRect();
      if (!Ox || !rx || 0 === rx.width) return null;
      const Kx = null === (Hx = Ox.parentElement) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect();
      return Kx && Kx.width > 0 ? Math.min(rx.right, Kx.left + Kx.width * Ix) : rx.right
    }
    const Ix = .35;

    function jx(xx) {
      return Array.from(xx.children).filter((xx => !xx.classList.contains("HotBarRow")))
    }

    function Nx(xx) {
      return function(xx) {
        const Hx = [],
          Ox = (xx, rx) => {
            const Kx = xx.getBoundingClientRect();
            if (Kx.width > 0 && Kx.height > 0) Hx.push(xx);
            else if (rx < 2)
              for (const Hx of Array.from(xx.children)) Ox(Hx, rx + 1)
          };
        for (const rx of xx) Ox(rx, 0);
        return Hx
      }(jx(xx).flatMap((xx => xx.classList.contains("AuraBarWrapper") ? [] : xx.classList.contains("BottomScreenStatBarList") ? Array.from(xx.children) : [xx]))).filter((xx => !xx.matches(Ax)))
    }
    const Ax = "[data-over-keys]",
      fx = 8;

    function Tx(xx, Hx, Ox) {
      const rx = (xx.top + xx.bottom) / 2;
      let Kx = xx.bottom;
      for (let cx = 0; cx <= Hx.length; cx++) {
        const Ox = Kx - (xx.bottom - xx.top),
          hx = Hx.filter((Hx => Hx.left < xx.right && Hx.right > xx.left && Hx.top < Kx + fx && Hx.bottom > Ox));
        if (0 === hx.length) break;
        const cx = Math.min(...hx.map((xx => xx.top)));
        if (cx < rx) return 0;
        Kx = cx - fx
      }
      const hx = Math.ceil(xx.bottom - Kx);
      return xx.top - hx < Ox ? 0 : hx
    }

    function ax(xx, Hx) {
      var Ox;
      const rx = null === (Ox = xx.querySelector(":scope > .AuraBarWrapper")) || void 0 === Ox ? void 0 : Ox.getBoundingClientRect();
      return (rx && rx.height > 0 ? rx.top : Hx) - Sx
    }
    const Px = ".BottomScreenMessage, [data-passing-over-row]";

    function zx(xx, Hx, Ox, rx, Kx) {
      const hx = xx => xx.map((xx => xx.getBoundingClientRect())),
        cx = ox({
          ...Ox,
          obstacles: hx(Ox.obstacles.filter((xx => !xx.matches(Px))))
        }),
        Jx = Hx.ownerDocument.defaultView,
        tx = `${null===Jx||void 0===Jx?void 0:Jx.innerWidth}x${null===Jx||void 0===Jx?void 0:Jx.innerHeight}:${rx}:${Math.round(Ox.rowTop)}`,
        Sx = xx.get(Hx),
        Dx = (null === Sx || void 0 === Sx ? void 0 : Sx.at) === tx ? (ix = Sx.rise, Xx = cx, null === ix ? Xx : null === Xx ? ix : Math.max(ix, Xx)) : cx;
      var ix, Xx;
      const Ix = ox({
        ...Ox,
        besideBottom: null === Dx ? Ox.besideBottom : Ox.rowTop - Dx,
        obstacles: hx(Ox.obstacles)
      });
      return Kx && xx.set(Hx, {
        at: tx,
        rise: Dx
      }), null !== Ix && void 0 !== Ix ? Ix : Dx
    }

    function Wx(xx, Hx, Ox, rx) {
      var Kx;
      return (null === Hx || void 0 === Hx ? void 0 : Hx.shift) !== Ox.shift && xx.style.setProperty(rx.shift, `${Ox.shift}px`), (null === Hx || void 0 === Hx ? void 0 : Hx.rise) !== Ox.rise && function(xx, Hx, Ox, rx) {
        xx.classList.toggle(Hx, null !== rx), null === rx ? xx.style.removeProperty(Ox) : xx.style.setProperty(Ox, `${rx}px`)
      }(xx, rx.riseClass, rx.rise, Ox.rise), (null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.shift) && void 0 !== Kx ? Kx : 0) !== Ox.shift
    }
    const Yx = new WeakMap,
      Fx = new WeakMap,
      ux = new WeakMap,
      dx = new WeakMap,
      Gx = "(orientation: portrait) and (max-width: 600px)";

    function bx(xx, Hx) {
      const Ox = xx.getBoundingClientRect();
      if (0 === Ox.width) return null;
      const rx = [Ox, ...Array.from(xx.children).filter((xx => !(xx => Hx.contains(xx.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(xx))).map((xx => xx.getBoundingClientRect())).filter((xx => xx.width > 0))];
      return {
        left: Math.min(...rx.map((xx => xx.left))),
        top: Math.min(...rx.map((xx => xx.top))),
        right: Math.max(...rx.map((xx => xx.right))),
        bottom: Math.max(...rx.map((xx => xx.bottom)))
      }
    }

    function Mx(xx) {
      var Hx, Ox, rx;
      const Kx = xx.documentElement.classList;
      if (!Kx.contains("TouchHotbar") || !Kx.contains("TouchHotbarKeysAbove") || Dx.some((xx => Kx.contains(xx))) || !1 !== (null === (Hx = xx.defaultView) || void 0 === Hx || null === (Ox = Hx.matchMedia) || void 0 === Ox ? void 0 : Ox.call(Hx, Gx).matches)) return !1;
      const hx = xx.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        cx = null === hx || void 0 === hx ? void 0 : hx.closest(".BottomMiddleElements"),
        Jx = null === hx || void 0 === hx ? void 0 : hx.parentElement,
        tx = null === Jx || void 0 === Jx ? void 0 : Jx.querySelector(".HotBarGameItemsContainer");
      if (!hx || !cx || !Jx || !tx || cx.classList.contains("TouchInventoryOpen") || hx.querySelector("[data-pressing]")) return !1;
      const Sx = bx(hx, Kx),
        ox = ux.get(cx),
        Ix = {
          shift: 0,
          rise: null
        };
      let jx = 0;
      if (Sx) {
        var Ax;
        const Hx = tx.getBoundingClientRect(),
          Ox = Sx.right - Sx.left,
          rx = Sx.bottom - Sx.top;
        Ix.shift = ix({
          start: Hx.left,
          end: Hx.right,
          width: Ox,
          zoneRight: Xx(xx)
        });
        const hx = Jx.getBoundingClientRect().top,
          Dx = ax(cx, hx),
          fx = Nx(cx).filter((xx => !xx.classList.contains("BottomScreenMessage"))),
          Tx = (null !== (Ax = null === ox || void 0 === ox ? void 0 : ox.shift) && void 0 !== Ax ? Ax : 0) === Ix.shift,
          Px = (xx, Kx) => {
            const Jx = Hx.left + Kx;
            return zx(xx, cx, {
              left: Jx,
              right: Jx + Ox,
              height: rx,
              rowTop: hx,
              besideBottom: Dx,
              obstacles: fx
            }, `${Math.round(Hx.left)}+${Kx}:${Math.round(Ox)}x${Math.round(rx)}`, Tx)
          };
        if (Ix.rise = Px(Yx, Ix.shift), 0 !== Ix.shift && (Kx.contains("HudMove-shop") || Kx.contains("HudMove-bag"))) {
          const xx = xx => null === xx ? Dx : hx - xx;
          jx = Math.round(xx(Px(Fx, 0)) - xx(Ix.rise))
        }
      }
      return ux.set(cx, Ix), (null !== (rx = dx.get(cx)) && void 0 !== rx ? rx : 0) !== jx && (0 === jx ? cx.style.removeProperty("--touch-keys-above-moved-drop") : cx.style.setProperty("--touch-keys-above-moved-drop", `${jx}px`), dx.set(cx, jx)), Wx(cx, ox, Ix, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const Qx = new WeakMap,
      mx = new WeakMap;

    function sx(xx) {
      nx(xx) && nx(xx),
        function(xx) {
          Mx(xx) && Mx(xx)
        }(xx),
        function(xx) {
          const Hx = xx.querySelector(".BottomMiddleElements"),
            Ox = Hx ? Array.from(Hx.querySelectorAll(Ax)) : [];
          if (0 === Ox.length || xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const rx = Array.from(xx.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Jx.e).filter((xx => null !== xx));
          for (const Kx of Ox) {
            const xx = Kx.getBoundingClientRect(),
              Hx = parseFloat(Kx.style.getPropertyValue("--over-keys-lift")) || 0,
              Ox = xx.width > 0 ? Tx({
                left: xx.left,
                top: xx.top + Hx,
                right: xx.right,
                bottom: xx.bottom + Hx
              }, rx, 0) : 0;
            Ox !== Hx && (0 === Ox ? Kx.style.removeProperty("--over-keys-lift") : Kx.style.setProperty("--over-keys-lift", `${Ox}px`))
          }
        }(xx)
    }

    function nx(xx) {
      var Hx, Ox, rx;
      const Kx = xx.documentElement.classList;
      if (!Kx.contains("TouchHotbar") || Kx.contains("TouchHotbarKeysAbove") || Dx.some((xx => Kx.contains(xx))) || null === (Hx = xx.defaultView) || void 0 === Hx || null === (Ox = Hx.matchMedia) || void 0 === Ox || !Ox.call(Hx, lx).matches) return !1;
      const hx = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        cx = null === hx || void 0 === hx ? void 0 : hx.parentElement,
        Jx = null === hx || void 0 === hx ? void 0 : hx.closest(".BottomMiddleElements"),
        tx = null === Jx || void 0 === Jx ? void 0 : Jx.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!hx || !cx || !Jx || !tx || Jx.classList.contains("TouchInventoryOpen")) return !1;
      const Sx = hx.getBoundingClientRect();
      if (0 === Sx.width) return !1;
      const ox = tx.getBoundingClientRect(),
        Ix = cx.getBoundingClientRect().top,
        jx = ix({
          start: ox.left,
          end: ox.right,
          width: Sx.width,
          zoneRight: Xx(xx)
        }),
        Ax = Qx.get(Jx),
        fx = ox.left + jx,
        Tx = {
          shift: jx,
          rise: zx(mx, Jx, {
            left: fx,
            right: fx + Sx.width,
            height: Sx.height,
            rowTop: Ix,
            besideBottom: ax(Jx, Ix),
            obstacles: Nx(Jx)
          }, `${jx}:${Math.round(Sx.width)}`, (null !== (rx = null === Ax || void 0 === Ax ? void 0 : Ax.shift) && void 0 !== rx ? rx : 0) === jx)
        };
      return Qx.set(Jx, Tx), Wx(Jx, Ax, Tx, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }
    const lx = "(orientation: landscape) and (max-height: 500px)";

    function ex(xx, Hx, Ox) {
      (0, rx.useLayoutEffect)((() => {
        var Hx;
        const rx = null === (Hx = xx.current) || void 0 === Hx ? void 0 : Hx.closest(".BottomMiddleElements");
        if (!rx || Ox) return;
        const Jx = new ResizeObserver((() => {
            ox(!1)
          })),
          tx = () => {
            Jx.disconnect();
            const xx = document.querySelector(".JoystickZone");
            for (const Hx of [xx, rx, rx.querySelector(".HotBarGameItemsContainer"), ...Nx(rx), ...rx.querySelectorAll(Ax)]) Hx && Jx.observe(Hx)
          };
        let Sx = null,
          Dx = !1;
        const ox = xx => {
            Dx ||= xx, Sx ??= requestAnimationFrame((() => {
              Sx = null, Dx && (Dx = !1, tx()), sx(document)
            }))
          },
          ix = new MutationObserver((() => {
            ox(!0)
          }));
        ix.observe(rx, {
          childList: !0
        });
        for (const xx of jx(rx)) ix.observe(xx, {
          childList: !0,
          subtree: !0
        });
        sx(document), tx();
        const Xx = () => {
            ox(!0)
          },
          Ix = [(0, Kx.m)(hx.f, Xx), (0, Kx.m)(cx.b, Xx)],
          fx = new MutationObserver((() => {
            ox(!1)
          }));
        return xx.current && fx.observe(xx.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          fx.disconnect(), null !== Sx && cancelAnimationFrame(Sx), Jx.disconnect(), ix.disconnect();
          for (const xx of Ix) xx()
        }
      }), [xx, Hx, Ox])
    }
  },
  10402: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ox,
      h: () => Nx
    });
    var rx = Ox(64),
      Kx = Ox(21),
      hx = Ox(10376),
      cx = Ox(3735),
      Jx = Ox(10390),
      tx = Ox(10384),
      Sx = Ox(4945);

    function Dx(xx) {
      const Hx = xx.getBoundingClientRect();
      return Hx.width > 0 && Hx.height > 0 ? (0, hx.j)(Hx) : null
    }

    function ox(xx) {
      const Hx = xx.ownerDocument.documentElement.classList,
        Ox = xx.classList.contains("ShopKey") ? "HudHide-shop" : xx.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Ox && (Hx.contains(Ox) || Hx.contains("HudHide-inventory")) ? null : Dx(xx)
    }

    function ix(xx) {
      const Hx = Dx(xx),
        Ox = xx.firstElementChild;
      if (null === Hx) return null;
      const {
        x: rx,
        y: Kx
      } = (0, hx.c)(Hx), cx = Ox.offsetWidth / 2, Jx = Ox.offsetHeight / 2;
      return {
        left: rx - cx,
        top: Kx - Jx,
        right: rx + cx,
        bottom: Kx + Jx
      }
    }

    function Xx(xx, Hx) {
      const Ox = xx.ownerDocument.createElement("div");
      Ox.className = `TouchSlotProbe TouchSlot${Hx}`, xx.append(Ox);
      const rx = Dx(Ox);
      return Ox.remove(), rx
    }
    const Ix = `.TouchInventoryKey, .TouchSprintKey, ${cx.c}`;

    function jx(xx, Hx) {
      const Ox = Hx.map((Hx => ({
        slot: Hx,
        face: Xx(xx, Hx)
      })));
      if (Ox.every((xx => {
          let {
            face: Hx
          } = xx;
          return null === Hx
        }))) return null;
      return function(xx, Hx) {
        const Ox = [...Hx],
          rx = [],
          Kx = [];
        for (const {
            face: Jx,
            slot: Sx
          }
          of xx) null !== Jx && (Ox.some((xx => (0, hx.m)(Jx, xx, tx.e))) ? Kx.push(Sx) : (rx.push(Sx), Ox.push(Jx)));
        const cx = [...rx, ...Kx];
        return xx.map((xx => {
          let {
            slot: Hx,
            face: Ox
          } = xx;
          return null === Ox ? Hx : cx.shift()
        }))
      }(Ox, [...[...xx.querySelectorAll(":scope > .TouchKeyHit")].filter((xx => xx.classList.contains("BoostKey") || !Hx.some((Hx => xx.classList.contains(`TouchSlot${Hx}`))))).map(ix), ...[...xx.ownerDocument.querySelectorAll(Ix)].map(ox)].filter((xx => null !== xx)))
    }

    function Nx(xx, Hx) {
      const [Ox, hx] = (0, rx.useState)((() => (0, Jx.o)(xx)));
      return (0, rx.useLayoutEffect)((() => {
        var Ox;
        const rx = Hx.current;
        if (!rx) return;
        const tx = (0, Jx.o)(xx),
          Dx = () => {
            const xx = jx(rx, tx);
            hx((Hx => {
              const Ox = null !== xx && void 0 !== xx ? xx : Hx.length === tx.length ? Hx : tx;
              return Ox.join() === Hx.join() ? Hx : Ox
            }))
          };
        Dx(), window.addEventListener("resize", Dx);
        const ox = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Dx);
        null === ox || void 0 === ox || ox.observe(null !== (Ox = rx.closest(".BottomRightElements")) && void 0 !== Ox ? Ox : rx);
        const ix = [(0, Kx.m)(cx.f, Dx), (0, Kx.m)(Sx.b, Dx), (0, Kx.m)(cx.s, Dx)];
        return () => {
          window.removeEventListener("resize", Dx), null === ox || void 0 === ox || ox.disconnect();
          for (const xx of ix) xx()
        }
      }), [xx, Hx]), Ox.length === (0, Jx.o)(xx).length ? Ox : (0, Jx.o)(xx)
    }
  },
  10376: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      C: () => Ix,
      F: () => hx,
      c: () => Kx,
      f: () => Jx,
      j: () => rx,
      k: () => jx,
      m: () => Xx,
      n: () => Dx,
      p: () => cx,
      r: () => Nx,
      s: () => ox,
      v: () => tx,
      x: () => ix,
      z: () => Sx
    });
    const rx = xx => ({
      left: xx.left,
      top: xx.top,
      right: xx.right,
      bottom: xx.bottom
    });

    function Kx(xx) {
      return {
        x: (xx.left + xx.right) / 2,
        y: (xx.top + xx.bottom) / 2
      }
    }

    function hx(xx) {
      return 0 === xx.length ? null : xx.reduce(((xx, Hx) => ({
        left: Math.min(xx.left, Hx.left),
        top: Math.min(xx.top, Hx.top),
        right: Math.max(xx.right, Hx.right),
        bottom: Math.max(xx.bottom, Hx.bottom)
      })))
    }

    function cx(xx, Hx) {
      const Ox = Math.max(0, (Hx - (xx.right - xx.left)) / 2),
        rx = Math.max(0, (Hx - (xx.bottom - xx.top)) / 2);
      return {
        left: xx.left - Ox,
        top: xx.top - rx,
        right: xx.right + Ox,
        bottom: xx.bottom + rx
      }
    }

    function Jx(xx, Hx) {
      return Hx.x >= xx.left && Hx.x <= xx.right && Hx.y >= xx.top && Hx.y <= xx.bottom
    }

    function tx(xx, Hx, Ox) {
      let rx = null,
        hx = 1 / 0;
      for (const {
          id: Kx,
          box: cx
        }
        of Hx) {
        const Hx = (cx.right - cx.left) * (cx.bottom - cx.top);
        Jx(cx, xx) && Hx < hx && (hx = Hx, rx = Kx)
      }
      if (null !== rx) return rx;
      let tx = 1 / 0;
      for (const {
          id: Sx,
          box: Dx
        }
        of Hx) {
        if (!Jx(cx(Dx, Ox), xx)) continue;
        const Hx = Kx(Dx),
          hx = Math.hypot(xx.x - Hx.x, xx.y - Hx.y);
        hx < tx && (tx = hx, rx = Sx)
      }
      return rx
    }

    function Sx(xx, Hx, Ox) {
      return {
        left: Ox.left,
        top: Ox.top,
        right: xx - Ox.right,
        bottom: Hx - Ox.bottom
      }
    }

    function Dx(xx, Hx, Ox, rx) {
      const Kx = (xx, Hx, Ox) => Math.max(Math.min(Hx, 0), Math.min(Math.max(Ox, 0), xx));
      return {
        x: Kx(Hx, rx.left - xx.left, rx.right - xx.right),
        y: Kx(Ox, rx.top - xx.top, rx.bottom - xx.bottom)
      }
    }

    function ox(xx, Hx, Ox, rx, Kx) {
      const hx = xx.dx * rx + Hx,
        cx = xx.dy * Kx + Ox,
        Jx = xx => Math.max(-1, Math.min(1, xx));
      return {
        dx: Jx(hx / rx),
        dy: Jx(cx / Kx)
      }
    }

    function ix(xx, Hx, Ox, rx) {
      return Hx <= 0 || Ox <= 0 ? 1 : Math.max(.05, Math.min(1, xx / Hx, rx / Ox))
    }

    function Xx(xx, Hx, Ox) {
      return Math.min(xx.right, Hx.right) - Math.max(xx.left, Hx.left) > Ox && Math.min(xx.bottom, Hx.bottom) - Math.max(xx.top, Hx.top) > Ox
    }

    function Ix(xx, Hx) {
      const Ox = (xx, Hx, Ox, rx) => Hx - xx > rx - Ox ? Ox - xx > Hx - rx ? rx - Hx : Ox - xx : xx < Ox ? Ox - xx : Hx > rx ? rx - Hx : 0;
      return {
        x: Ox(xx.left, xx.right, Hx.left, Hx.right),
        y: Ox(xx.top, xx.bottom, Hx.top, Hx.bottom)
      }
    }

    function jx(xx, Hx, Ox) {
      return Xx(xx, {
        left: 0,
        top: 0,
        right: Hx,
        bottom: Ox
      }, 0)
    }

    function Nx(xx, Hx) {
      let {
        avoid: Ox = null,
        bounds: rx = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Kx = 0, hx = 1 / 0;
      return xx.forEach(((xx, cx) => {
        const Jx = Hx.filter((Hx => Xx(xx, Hx, 0))).length,
          tx = null !== rx && (xx.left < rx.left || xx.top < rx.top || xx.right > rx.right || xx.bottom > rx.bottom),
          Sx = Jx + (Ox && Xx(xx, Ox, 0) ? 1e3 : 0) + (tx ? 1e6 : 0);
        Sx < hx && (Kx = cx, hx = Sx)
      })), Kx
    }
  },
  10374: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => Sx,
      D: () => Xx,
      G: () => ix,
      H: () => ox,
      c: () => Jx,
      f: () => ax,
      j: () => Tx,
      k: () => fx,
      l: () => tx,
      o: () => Ix,
      s: () => Dx,
      v: () => zx,
      z: () => Px
    });
    var rx = Ox(10376),
      Kx = Ox(3677);
    const hx = {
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
        ...Object.fromEntries(Kx.J.map((xx => [xx, "menu"])))
      },
      cx = xx => Kx.B.filter((Hx => hx[Hx] === xx)),
      Jx = new Set(cx("cluster")),
      tx = new Set(cx("inventory")),
      Sx = xx => "inventory" === xx || tx.has(xx),
      Dx = xx => {
        const Hx = hx[xx];
        return void 0 === Hx ? [] : [Hx, ...Dx(Hx)]
      },
      ox = xx => [xx, ...Dx(xx)],
      ix = (xx, Hx, Ox) => "shop" === xx && Hx ? Ox("inventory") ? ["inventory"] : Ox("bag") ? [xx, "bag"] : [xx] : [xx],
      Xx = (xx, Hx, Ox, Kx) => {
        const hx = xx => {
          const hx = Hx[xx],
            {
              x: cx,
              y: Jx
            } = hx && Kx(xx) ? (0, rx.C)(hx, Ox) : {
              x: 0,
              y: 0
            };
          return hx && {
            left: hx.left + cx,
            top: hx.top + Jx,
            right: hx.right + cx,
            bottom: hx.bottom + Jx
          }
        };
        return xx.flatMap((xx => {
          const cx = Hx[xx];
          if ("inventory" !== xx || !cx || cx.right - cx.left <= Ox.right - Ox.left && cx.bottom - cx.top <= Ox.bottom - Ox.top) return [xx];
          const [Jx, tx] = [hx("shop"), hx("bag")];
          return Jx && tx && !(0, rx.m)(Jx, tx, 0) ? ["shop", "bag"].filter(Kx) : [xx]
        }))
      },
      Ix = new Map([
        ["cluster", Jx],
        ["inventory", tx]
      ]),
      jx = ["cluster"],
      Nx = [...jx, ...Kx.B.filter((xx => !jx.includes(xx) && !hx[xx]))],
      Ax = xx => [xx, ...cx(xx).flatMap(Ax)],
      fx = Nx.flatMap(Ax).map((xx => ({
        id: xx,
        label: `hudLayout:${xx}`,
        ...Kx.y[xx],
        parent: hx[xx]
      }))),
      Tx = Object.fromEntries(fx.map((xx => [xx.id, xx]))),
      ax = "data-hud-el";

    function Px(xx, Hx, Ox, rx) {
      const Kx = Ox(function(xx, Hx) {
          return "attack" !== xx || Hx ? Tx[xx].label : "hudLayout:attackContext"
        }(xx, Hx)),
        hx = rx[xx];
      return hx ? Ox("hudLayout:slotWithKey", {
        slot: Kx,
        key: hx
      }) : Kx
    }

    function zx(xx, Hx, Ox, rx) {
      return xx.map((xx => Px(xx, Hx, Ox, rx))).join(", ")
    }
  },
  10390: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => Dx,
      B: () => tx,
      e: () => Jx,
      h: () => hx,
      k: () => Kx,
      o: () => cx,
      s: () => ix,
      t: () => Sx,
      x: () => ox
    });
    var rx = Ox(3677);
    const Kx = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      hx = {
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

    function cx(xx) {
      return xx ? ["X"] : ["P", "X"]
    }
    const Jx = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: rx.J,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function tx(xx, Hx, Ox) {
      const rx = xx.querySelector(".InGameUi .TouchComponentsButtons");
      if (!rx) return Jx;
      const hx = {},
        cx = {};
      for (const Jx of Kx) {
        const xx = rx.querySelector(`.TouchSlot${Jx} > .TouchKey`);
        if (xx) {
          var tx, Sx;
          hx[Jx] = xx.cloneNode(!0);
          const Hx = (null !== (tx = null === (Sx = xx.querySelector(".TouchKeyLabel")) || void 0 === Sx ? void 0 : Sx.textContent) && void 0 !== tx ? tx : "").split(/\s+/).filter((xx => !/[\d\xd7]/.test(xx))).join(" ");
          Hx && (cx[Jx] = Hx)
        }
      }
      const Dx = Hx => {
          const Ox = xx.querySelector(`.InGameUi ${Hx}`);
          return null !== Ox && !Ox.classList.contains("Hidden")
        },
        ox = [...xx.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((xx => xx.cloneNode(!0)));
      return {
        faces: Object.keys(hx).length > 0 ? hx : null,
        names: cx,
        shop: Dx(".TouchInventoryKey.ShopKey"),
        bag: Dx(".TouchInventoryKey.BagKey"),
        sprint: Dx(".TouchSprintHit"),
        items: ox.length > 0 ? ox : null,
        rowIcons: Hx,
        pinnedIcons: Ox
      }
    }

    function Sx(xx, Hx) {
      const {
        faces: Ox
      } = xx;
      return null === Ox || Kx.some((xx => hx[xx] === Hx && void 0 !== Ox[xx]))
    }

    function Dx(xx, Hx) {
      const Ox = {};
      for (const rx of [...cx(Hx), "G"]) {
        const Hx = xx.names[rx];
        Hx && (Ox[hx[rx]] = Hx)
      }
      return Ox
    }

    function ox(xx, Hx) {
      const {
        faces: Ox
      } = xx;
      if (null === Ox) return [];
      const rx = new Set(Object.keys(Ox).map((xx => hx[xx])));
      return cx(Hx).filter((xx => !rx.has(hx[xx])))
    }

    function ix(xx, Hx) {
      xx.replaceChildren(...[...Hx.childNodes].map((xx => xx.cloneNode(!0))))
    }
  },
  10384: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      h: () => Dx
    });
    var rx = Ox(10376),
      Kx = Ox(10374),
      hx = Ox(3677),
      cx = Ox(3724);
    const Jx = 2,
      tx = new Set(["effects"]),
      Sx = (xx, Hx, Ox) => {
        const rx = (0, Kx.s)(Hx).includes(xx) ? xx : (0, Kx.s)(xx).includes(Hx) ? Hx : null;
        if (null === rx || "joystick" === rx || "chat" === rx) return !1;
        const Jx = rx === xx ? Hx : xx;
        if ("menu" === rx) return (0, cx.v)(Jx, Ox.hudElements[Jx]);
        if ("hotbar" !== rx || !(0, Kx.A)(Jx)) return !0;
        if ((0, hx.P)(Ox.hudElements[Jx]) || (0, hx.P)(Ox.hudElements.inventory)) return !1;
        return !(Ox.hudLocked.includes(Jx) || Ox.hudLocked.includes("inventory")) || (0, hx.O)(Ox.hudElements.hotbar)
      };

    function Dx(xx, Hx, Ox, Dx) {
      const ox = xx => (0, Kx.H)(xx).some((xx => (0, hx.u)(Ox.hudElements, xx) || (0, cx.r)(xx, Ox, Dx)));
      if (ox(xx) || tx.has(xx)) return [];
      const ix = xx => {
          var Hx, rx;
          return "bag" === xx && 1 !== (null !== (Hx = null === (rx = Ox.hudElements.shop) || void 0 === rx ? void 0 : rx[2]) && void 0 !== Hx ? Hx : 1) || (0, Kx.H)(xx).some((xx => void 0 !== Ox.hudElements[xx]))
        },
        Xx = Kx.o.get(xx),
        Ix = Hx.filter((Hx => {
          let {
            id: Ox
          } = Hx;
          return Xx ? Xx.has(Ox) && !ox(Ox) : Ox === xx
        })),
        jx = new Set;
      for (const Kx of Hx) Kx.id === xx || null !== Xx && void 0 !== Xx && Xx.has(Kx.id) || jx.has(Kx.id) || ox(Kx.id) || tx.has(Kx.id) || Ix.some((xx => {
        let {
          id: Hx,
          box: hx
        } = xx;
        return !Sx(Hx, Kx.id, Ox) && (ix(Hx) || ix(Kx.id)) && (0, rx.m)(hx, Kx.box, Jx)
      })) && jx.add(Kx.id);
      return [...jx]
    }
  },
  10137: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      g: () => rx
    });
    const rx = "controllerOpenKeyboard",
      Kx = "controllerKeyboardVisible"
  },
  10261: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Ax,
      i: () => Px,
      l: () => ax,
      o: () => Tx,
      p: () => zx,
      s: () => Wx
    });
    var rx = Ox(409),
      Kx = Ox(64),
      hx = Ox(1770),
      cx = Ox(1360),
      Jx = Ox(21),
      tx = Ox(29),
      Sx = Ox(10252);
    const Dx = "quickChatPhrases",
      ox = "quickChatCustomPhrasesChanged",
      ix = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Xx = xx => {
        if ("string" !== typeof xx) return null;
        const Hx = xx.trim().slice(0, rx.cd).trim();
        return "" === Hx || Hx.startsWith("/") ? null : Hx
      },
      Ix = xx => {
        const Hx = {};
        if (!Array.isArray(xx)) return Hx;
        for (const Ox of xx) {
          if (!Array.isArray(Ox)) continue;
          const xx = Sx.g.find((xx => ix[xx] === Ox[0])),
            rx = Xx(Ox[1]);
          void 0 !== xx && null !== rx && (Hx[xx] = rx)
        }
        return Hx
      };
    let jx = Ix(tx.g.getItem(Dx));
    const Nx = () => {
      jx = Ix(tx.g.getItem(Dx))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (xx => {
      xx.key !== tx.g.userKeyToStorageKey(Dx) && null !== xx.key || (Nx(), Jx.j.ao(ox, jx))
    }));
    const Ax = () => jx,
      fx = xx => {
        jx = xx;
        const Hx = (xx => Sx.g.flatMap((Hx => {
          const Ox = xx[Hx];
          return void 0 === Ox ? [] : [
            [ix[Hx], Ox]
          ]
        })))(xx);
        0 === Hx.length ? tx.g.removeItem(Dx) : tx.g.setItem(Dx, Hx), Jx.j.ao(ox, xx)
      },
      Tx = (xx, Hx, Ox) => {
        const rx = Xx(Hx),
          Kx = {
            ...jx
          };
        null === rx || rx === Ox ? delete Kx[xx] : Kx[xx] = rx, Kx[xx] !== jx[xx] && fx(Kx)
      },
      ax = xx => {
        if (void 0 !== jx[xx]) {
          const Hx = {
            ...jx
          };
          delete Hx[xx], fx(Hx)
        }
      },
      Px = () => {
        Object.keys(jx).length > 0 && fx({})
      },
      zx = () => (0, hx.i)(ox, jx),
      Wx = () => {
        const {
          t: xx
        } = (0, cx.D)(), Hx = zx();
        return (0, Kx.useMemo)((() => Sx.g.map((Ox => {
          var rx;
          return null !== (rx = Hx[Ox]) && void 0 !== rx ? rx : xx(Ox)
        }))), [xx, Hx])
      }
  },
  10252: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      g: () => rx,
      i: () => Kx
    });
    const rx = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Kx = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(xx) {
          return !(xx - this.lastSendMs < 2e3) && (this.lastSendMs = xx, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      hx = (xx, Hx, Ox) => {
        if (!xx.startsWith("/")) return [];
        const rx = [];
        for (let Kx = Hx.length - 1; Kx >= 0 && rx.length < Ox; Kx--) {
          const Ox = Hx[Kx].trim();
          Ox.startsWith(xx) && Ox !== xx && !rx.includes(Ox) && rx.push(Ox)
        }
        return rx
      }
  },
  10360: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      h: () => tx
    });
    var rx = Ox(17),
      Kx = Ox(1602),
      hx = Ox(99);
    const cx = {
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

    function Jx() {
      return (0, hx.isMobile)() && "function" === typeof navigator.vibrate
    }
    const tx = new class {
      constructor(xx) {
        this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(xx, Hx) {
        var Ox;
        if (!this.deps.enabled()) return;
        const rx = cx[xx],
          Kx = null !== Hx && void 0 !== Hx ? Hx : rx.pattern;
        if (null === Kx) return void console.warn("No vibration pattern for", xx);
        const hx = this.deps.now();
        hx - this.lastAnyAt < 40 && rx.priority < this.playingPriority || hx - (null !== (Ox = this.lastAt.get(xx)) && void 0 !== Ox ? Ox : -1 / 0) < rx.minGapMs || hx < this.playingUntil && rx.priority < this.playingPriority || (this.lastAt.set(xx, hx), this.lastAnyAt = hx, this.playingUntil = hx + Kx.reduce(((xx, Hx) => xx + Hx), 0), this.playingPriority = rx.priority, this.deps.vibrate(Kx))
      }
    }({
      vibrate: xx => {
        navigator.vibrate([...xx])
      },
      now: () => performance.now(),
      enabled: () => Jx() && rx.b.get("isTouchScreen") && rx.b.get("clientEscMenuOptions").vibration && !(0, Kx.f)()
    })
  },
  10354: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      f: () => cx,
      i: () => Jx,
      m: () => tx
    });
    var rx = Ox(21);
    const Kx = "touchSprintChanged";
    let hx = !0;

    function cx() {
      return hx
    }

    function Jx(xx) {
      xx !== hx && (hx = xx, rx.j.ao(Kx, xx))
    }

    function tx(xx, Hx) {
      return null !== xx && null !== Hx && xx > Hx
    }
  },
  10243: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return !xx.hidden && (Hx || !xx.isRewardedAd)
    }

    function Kx(xx) {
      return "object" === typeof xx ? xx.option : xx
    }

    function hx(xx, Hx) {
      var Ox;
      if ("dropdown" === (null === (Ox = xx.userInput) || void 0 === Ox ? void 0 : Ox.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
        for (const Ox of xx.userInput.dropdownOptions)
          if (Kx(Ox) === Hx) return "object" === typeof Ox ? Ox.cost : xx.cost;
        console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", Hx)
      }
      return xx.cost
    }

    function cx(xx, Hx, Ox) {
      var rx;
      const Kx = null !== (rx = Ox.excludedPlayers) && void 0 !== rx ? rx : [Hx];
      return xx.filter((xx => !Kx.includes(xx)))
    }
    Ox.d(Hx, {
      b: () => hx,
      c: () => Kx,
      g: () => cx,
      i: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);