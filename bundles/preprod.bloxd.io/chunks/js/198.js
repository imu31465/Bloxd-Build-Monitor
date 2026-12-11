export const id = 198;
export const ids = [198];
export const modules = {
  11652: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => cx,
      f: () => fx,
      g: () => Px,
      j: () => Tx
    });
    var Kx = Hx(11622),
      rx = Hx(4149);
    const vx = [{
        id: "shop",
        key: ".TouchInventoryKey.ShopKey",
        x: "--touch-shop-onscreen-x",
        y: "--touch-shop-onscreen-y",
        on: "--touch-shop-onscreen-on"
      }, {
        id: "bag",
        key: ".TouchInventoryKey.BagKey",
        x: "--touch-bag-onscreen-x",
        y: "--touch-bag-onscreen-y",
        on: null
      }],
      Bx = ".HotBarContainer.Touch .TouchInventoryKeys";

    function ox(xx) {
      return vx.find((Ex => xx.matches(Ex.key)))
    }

    function fx(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = ox(xx)) || void 0 === Hx ? void 0 : Hx.id) && void 0 !== Ex ? Ex : null
    }

    function cx(xx) {
      const Ex = xx.getBoundingClientRect(),
        Hx = function(xx) {
          var Ex;
          const Hx = ox(xx),
            Kx = null === (Ex = xx.parentElement) || void 0 === Ex ? void 0 : Ex.style;
          return Hx && Kx ? {
            x: parseFloat(Kx.getPropertyValue(Hx.x)) || 0,
            y: parseFloat(Kx.getPropertyValue(Hx.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(xx);
      return {
        left: Ex.left - Hx.x,
        top: Ex.top - Hx.y,
        right: Ex.right - Hx.x,
        bottom: Ex.bottom - Hx.y,
        width: Ex.width,
        height: Ex.height,
        move: Hx
      }
    }

    function Tx(xx, Ex) {
      return xx.classList.contains((0, rx.J)(Ex))
    }

    function px(xx, Ex) {
      return ["hotbar", "inventory", Ex].some((Ex => xx.classList.contains((0, rx.J)(Ex)) || "" !== xx.style.getPropertyValue((0, rx.P)(Ex))))
    }

    function hx(xx) {
      return Math.abs(xx) < 1 ? 0 : Math.round(xx)
    }

    function Px(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(xx) {
        var Ex;
        const Hx = xx.defaultView;
        if (!Hx || !xx.body) return null;
        let Kx = Zx.get(xx);
        null !== (Ex = Kx) && void 0 !== Ex && Ex.isConnected || (Kx = xx.createElement("div"), Kx.setAttribute("aria-hidden", "true"), Kx.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", xx.body.appendChild(Kx), Zx.set(xx, Kx));
        const rx = Kx.getBoundingClientRect();
        if (rx.width <= 0 || rx.height <= 0) return null;
        return {
          top: rx.top,
          right: Hx.innerWidth - rx.right,
          bottom: Hx.innerHeight - rx.bottom,
          left: rx.left
        }
      }(xx);
      const Hx = xx.querySelector(Bx),
        rx = xx.defaultView;
      if (!Hx || !rx || null === Ex || Hx.classList.contains("InventoryOpen") || Hx.closest(".TouchInventoryOpen") || Hx.querySelector("[data-pressing]")) return;
      const ox = (0, Kx.D)(rx.innerWidth, rx.innerHeight, Ex),
        fx = vx.map((Ex => {
          var Kx;
          const rx = Hx.querySelector(Ex.key),
            vx = rx ? cx(rx) : null;
          return {
            vars: Ex,
            was: null !== (Kx = null === vx || void 0 === vx ? void 0 : vx.move) && void 0 !== Kx ? Kx : {
              x: 0,
              y: 0
            },
            box: vx && vx.width > 0 && vx.height > 0 ? vx : null,
            placed: px(xx.documentElement, Ex.id),
            ownMove: Tx(xx.documentElement, Ex.id)
          }
        })),
        [Px, jx] = fx,
        Yx = Px.box && jx.box && !Px.ownMove && !jx.ownMove && (Px.placed || jx.placed) && Px.box.left < jx.box.right && jx.box.left < Px.box.right ? (0, Kx.H)([Px.box, jx.box]) : null;
      for (const {
          vars: vx,
          was: Bx,
          box: cx,
          placed: Tx
        }
        of fx) {
        let xx = {
          x: 0,
          y: 0
        };
        if (Tx && !cx) continue;
        const Ex = null !== Yx && void 0 !== Yx ? Yx : Tx ? cx : null;
        if (Ex) {
          const Hx = (0, Kx.F)(Ex, ox);
          xx = {
            x: hx(Hx.x),
            y: hx(Hx.y)
          }
        }
        xx.x === Bx.x && xx.y === Bx.y || (0 === xx.x && 0 === xx.y ? (Hx.style.removeProperty(vx.x), Hx.style.removeProperty(vx.y), vx.on && Hx.style.removeProperty(vx.on)) : (Hx.style.setProperty(vx.x, `${xx.x}px`), Hx.style.setProperty(vx.y, `${xx.y}px`), vx.on && Hx.style.setProperty(vx.on, "1")))
      }
    }
    const Zx = new WeakMap
  },
  11645: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => jx,
      E: () => Px,
      I: () => cx,
      M: () => Zx,
      Q: () => tx,
      S: () => Ax,
      W: () => Tx,
      c: () => rx,
      d: () => vx,
      e: () => Yx,
      h: () => ox,
      k: () => Bx,
      o: () => ux,
      p: () => px,
      s: () => Rx,
      v: () => fx,
      x: () => Gx
    });
    var Kx = Hx(11649);
    const rx = 6,
      vx = 4,
      Bx = ["HudMove-inventory", "HudLocked-inventory"],
      ox = [...Bx, "HudMove-shop", "HudMove-bag"];

    function fx(xx) {
      return xx.contains("TouchHotbar") && !xx.contains("TouchHotbarKeysAbove") && !Bx.some((Ex => xx.contains(Ex)))
    }

    function cx(xx) {
      let {
        left: Ex,
        right: Hx,
        height: Kx,
        rowTop: Bx,
        besideBottom: ox,
        obstacles: fx
      } = xx;
      const cx = fx.filter((xx => xx.left < Hx + rx && xx.right > Ex - rx));
      let Tx = ox;
      for (let rx = 0; rx <= cx.length; rx++) {
        const xx = cx.filter((xx => xx.top < Tx + vx && xx.bottom > Tx - Kx - vx));
        if (0 === xx.length) break;
        Tx = Math.min(...xx.map((xx => xx.top))) - vx
      }
      return Tx === ox ? null : Math.ceil(Bx - Tx)
    }

    function Tx(xx) {
      let {
        start: Ex,
        end: Hx,
        width: Kx,
        zoneRight: vx
      } = xx;
      const Bx = Math.max(0, Math.floor(Hx - Ex - Kx));
      return null === vx ? 0 : Math.min(Bx, Math.max(0, Math.ceil(vx + rx - Ex)))
    }

    function px(xx) {
      var Ex;
      const Hx = xx.querySelector(".JoystickZone"),
        Kx = null === Hx || void 0 === Hx ? void 0 : Hx.getBoundingClientRect();
      if (!Hx || !Kx || 0 === Kx.width) return null;
      const rx = null === (Ex = Hx.parentElement) || void 0 === Ex ? void 0 : Ex.getBoundingClientRect();
      return rx && rx.width > 0 ? Math.min(Kx.right, rx.left + rx.width * hx) : Kx.right
    }
    const hx = .35;

    function Px(xx) {
      return Array.from(xx.children).filter((xx => !xx.classList.contains("HotBarRow")))
    }

    function Zx(xx, Ex, Hx, Kx) {
      let rx = xx;
      for (let vx = 0; vx < Ex.length; vx++) {
        const xx = Hx(rx),
          vx = Ex.filter((Ex => Ex.left < xx.right && Ex.right > xx.left && Ex.top < xx.bottom && Ex.bottom > xx.top));
        if (0 === vx.length) break;
        rx = Kx(Math.min(...vx.map((xx => xx.top))))
      }
      return rx
    }

    function jx(xx) {
      return function(xx) {
        const Ex = [],
          Hx = (xx, Kx) => {
            const rx = xx.getBoundingClientRect();
            if (rx.width > 0 && rx.height > 0) Ex.push(xx);
            else if (Kx < 2)
              for (const Ex of Array.from(xx.children)) Hx(Ex, Kx + 1)
          };
        for (const Kx of xx) Hx(Kx, 0);
        return Ex
      }(Px(xx).flatMap((xx => xx.classList.contains("AuraBarWrapper") ? [] : xx.classList.contains("BottomScreenStatBarList") ? Array.from(xx.children) : [xx]))).filter((xx => !xx.matches(Yx)))
    }
    const Yx = "[data-over-keys]",
      Sx = 8;

    function dx(xx, Ex, Hx) {
      const Kx = (xx.top + xx.bottom) / 2;
      let rx = xx.bottom;
      for (let Bx = 0; Bx <= Ex.length; Bx++) {
        const Hx = rx - (xx.bottom - xx.top),
          vx = Ex.filter((Ex => Ex.left < xx.right && Ex.right > xx.left && Ex.top < rx + Sx && Ex.bottom > Hx));
        if (0 === vx.length) break;
        const Bx = vx.reduce(((xx, Ex) => Ex.top < xx.top ? Ex : xx));
        if (Bx.top < Kx && Bx.bottom < xx.bottom) return 0;
        rx = Bx.top - Sx
      }
      const vx = Math.ceil(xx.bottom - rx);
      return xx.top - vx < Hx ? 0 : vx
    }

    function Gx(xx) {
      const Ex = xx.querySelector(".BottomMiddleElements"),
        Hx = Ex ? Array.from(Ex.querySelectorAll(Yx)) : [];
      if (0 === Hx.length || xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const rx = Array.from(xx.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Kx.f).filter((xx => null !== xx));
      for (const Kx of Hx) {
        const xx = Kx.getBoundingClientRect(),
          Ex = parseFloat(Kx.style.getPropertyValue("--over-keys-lift")) || 0,
          Hx = xx.width > 0 ? dx({
            left: xx.left,
            top: xx.top + Ex,
            right: xx.right,
            bottom: xx.bottom + Ex
          }, rx, 0) : 0;
        Hx !== Ex && (0 === Hx ? Kx.style.removeProperty("--over-keys-lift") : Kx.style.setProperty("--over-keys-lift", `${Hx}px`))
      }
    }

    function ux(xx, Ex) {
      var Hx;
      const Kx = null === (Hx = xx.querySelector(":scope > .AuraBarWrapper")) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect();
      return (Kx && Kx.height > 0 ? Kx.top : Ex) - vx
    }
    const ax = ".BottomScreenMessage, [data-passing-over-row]";

    function Rx(xx, Ex, Hx, Kx, rx) {
      const vx = xx => xx.map((xx => xx.getBoundingClientRect())),
        Bx = cx({
          ...Hx,
          obstacles: vx(Hx.obstacles.filter((xx => !xx.matches(ax))))
        }),
        ox = Ex.ownerDocument.defaultView,
        fx = `${null===ox||void 0===ox?void 0:ox.innerWidth}x${null===ox||void 0===ox?void 0:ox.innerHeight}:${Kx}:${Math.round(Hx.rowTop)}`,
        Tx = xx.get(Ex),
        px = (null === Tx || void 0 === Tx ? void 0 : Tx.at) === fx ? (hx = Tx.rise, Px = Bx, null === hx ? Px : null === Px ? hx : Math.max(hx, Px)) : Bx;
      var hx, Px;
      const Zx = cx({
        ...Hx,
        besideBottom: null === px ? Hx.besideBottom : Hx.rowTop - px,
        obstacles: vx(Hx.obstacles)
      });
      return rx && xx.set(Ex, {
        at: fx,
        rise: px
      }), null !== Zx && void 0 !== Zx ? Zx : px
    }

    function tx(xx, Ex, Hx, Kx) {
      var rx;
      return (null === Ex || void 0 === Ex ? void 0 : Ex.shift) !== Hx.shift && xx.style.setProperty(Kx.shift, `${Hx.shift}px`), (null === Ex || void 0 === Ex ? void 0 : Ex.rise) !== Hx.rise && Ax(xx, Kx.riseClass, Kx.rise, Hx.rise), (null !== (rx = null === Ex || void 0 === Ex ? void 0 : Ex.shift) && void 0 !== rx ? rx : 0) !== Hx.shift
    }

    function Ax(xx, Ex, Hx, Kx) {
      xx.classList.toggle(Ex, null !== Kx), null === Kx ? xx.style.removeProperty(Hx) : xx.style.setProperty(Hx, `${Kx}px`)
    }
  },
  11640: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx,
      f: () => px
    });
    var Kx = Hx(11645),
      rx = Hx(4149),
      vx = Hx(11652);
    const Bx = new WeakMap,
      ox = new WeakMap,
      fx = new WeakMap,
      cx = 1.9,
      Tx = "(orientation: portrait) and (max-width: 600px)";

    function px(xx) {
      hx(xx) && hx(xx)
    }

    function hx(xx) {
      var Ex, Hx, px;
      const hx = xx.documentElement,
        Px = hx.classList;
      if (!Px.contains("TouchHotbar") || !Px.contains("TouchHotbarKeysAbove") || Kx.k.some((xx => Px.contains(xx))) || !1 !== (null === (Ex = xx.defaultView) || void 0 === Ex || null === (Hx = Ex.matchMedia) || void 0 === Hx ? void 0 : Hx.call(Ex, Tx).matches)) return !1;
      const Zx = xx.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        jx = null === Zx || void 0 === Zx ? void 0 : Zx.closest(".BottomMiddleElements"),
        Yx = null === Zx || void 0 === Zx ? void 0 : Zx.parentElement,
        Sx = null === Yx || void 0 === Yx ? void 0 : Yx.querySelector(".HotBarGameItemsContainer");
      if (!Zx || !jx || !Yx || !Sx || jx.classList.contains("TouchInventoryOpen") || Zx.querySelector("[data-pressing]")) return !1;
      const dx = function(xx, Ex) {
          const Hx = xx.getBoundingClientRect();
          if (0 === Hx.width) return null;
          const Kx = [Hx, ...Array.from(xx.children).filter((xx => {
            const Hx = (0, vx.f)(xx);
            return null !== Hx && !(0, vx.j)(Ex, Hx)
          })).map((xx => (0, vx.b)(xx))).filter((xx => xx.width > 0))];
          return {
            left: Math.min(...Kx.map((xx => xx.left))),
            top: Math.min(...Kx.map((xx => xx.top))),
            right: Math.max(...Kx.map((xx => xx.right))),
            bottom: Math.max(...Kx.map((xx => xx.bottom)))
          }
        }(Zx, hx),
        Gx = ox.get(jx),
        ux = {
          shift: 0,
          rise: null
        };
      let ax = 0;
      if (dx) {
        var Rx;
        const Ex = Sx.getBoundingClientRect(),
          Hx = dx.right - dx.left,
          ox = dx.bottom - dx.top;
        ux.shift = (0, Kx.W)({
          start: Ex.left,
          end: Ex.right,
          width: Hx,
          zoneRight: (0, Kx.p)(xx)
        });
        const fx = Yx.getBoundingClientRect().top,
          Tx = (0, Kx.o)(jx, fx),
          px = (0, Kx.B)(jx).filter((xx => !xx.classList.contains("BottomScreenMessage"))),
          Px = Ex.left + ux.shift;
        if (ux.rise = (0, Kx.s)(Bx, jx, {
            left: Px,
            right: Px + Hx,
            height: ox,
            rowTop: fx,
            besideBottom: Tx,
            obstacles: px
          }, `${Math.round(Ex.left)}+${ux.shift}:${Math.round(Hx)}x${Math.round(ox)}`, (null !== (Rx = null === Gx || void 0 === Gx ? void 0 : Gx.shift) && void 0 !== Rx ? Rx : 0) === ux.shift), (0, vx.j)(hx, "shop") || (0, vx.j)(hx, "bag")) {
          const Ex = cx * (0, rx.V)(xx),
            Hx = null !== ux.rise ? fx - ux.rise : fx - Kx.d - (Zx.classList.contains("NoAuraBar") ? 0 : Ex);
          ax = Math.round(fx - Kx.d - Ex - Hx)
        }
      }
      return ox.set(jx, ux), (null !== (px = fx.get(jx)) && void 0 !== px ? px : 0) !== ax && (0 === ax ? jx.style.removeProperty("--touch-keys-above-moved-drop") : jx.style.setProperty("--touch-keys-above-moved-drop", `${ax}px`), fx.set(jx, ax)), (0, Kx.Q)(jx, Gx, ux, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11659: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Qx,
      f: () => Xx
    });
    var Kx = Hx(76),
      rx = Hx(30),
      vx = Hx(11622),
      Bx = Hx(4149),
      ox = Hx(11649),
      fx = Hx(5866),
      cx = Hx(1319),
      Tx = Hx(11645),
      px = Hx(11652),
      hx = Hx(11640);
    const Px = 8,
      Zx = 10,
      jx = 6.5;

    function Yx(xx) {
      var Ex, Hx, Kx, rx;
      const vx = xx.querySelector(".BottomMiddleElements"),
        Bx = null === vx || void 0 === vx || null === (Ex = vx.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === Ex ? void 0 : Ex.getBoundingClientRect();
      if (!vx || !Bx || 0 === Bx.width || vx.classList.contains("TouchInventoryOpen")) return;
      const fx = null === (Hx = vx.querySelector(":scope > .AuraBarWrapper")) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect(),
        cx = parseFloat(null !== (Kx = null === (rx = xx.defaultView) || void 0 === rx ? void 0 : rx.getComputedStyle(xx.documentElement).fontSize) && void 0 !== Kx ? Kx : "") || 16,
        px = [...(0, Tx.B)(vx), ...Array.from(vx.querySelectorAll(Tx.e)), ...Array.from(vx.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((xx => xx.classList.contains("TouchInventoryKey") ? (0, ox.f)(xx) : xx.getBoundingClientRect())).filter((xx => null !== xx && xx.right > xx.left && xx.bottom > xx.top)),
        hx = fx && fx.height > 0 ? null : function(xx) {
          let {
            slotsLeft: Ex,
            slotsRight: Hx,
            slotsTop: Kx,
            reach: rx,
            minRoom: vx,
            boxes: Bx
          } = xx, ox = Hx + Px;
          for (const cx of Bx) cx.left < Hx && cx.right > Ex && cx.top < Kx && cx.bottom > Kx - rx && (ox = Math.min(ox, cx.left));
          const fx = Math.floor(ox - Px - Ex);
          return fx >= vx ? fx : null
        }({
          slotsLeft: Bx.left,
          slotsRight: Bx.right,
          slotsTop: Bx.top,
          reach: jx * cx,
          minRoom: Zx * cx,
          boxes: px
        }),
        Yx = null === hx ? "" : `${hx}px`;
      vx.style.getPropertyValue("--selected-name-room") !== Yx && (0, Tx.S)(vx, "NameOverSlots", "--selected-name-room", hx)
    }
    var Sx = Hx(11662);

    function dx(xx) {
      var Ex, Hx, Kx, rx;
      let vx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ex => (0, Tx.I)({
        ...xx,
        ...Ex
      });
      if (xx.shopMoved) return {
        overSlots: !0,
        shift: (0, Tx.W)({
          start: xx.slotsLeft,
          end: xx.slotsRight,
          width: xx.width,
          zoneRight: xx.zoneRight
        }),
        rise: null
      };
      const Bx = null !== (Ex = xx.endLift) && void 0 !== Ex ? Ex : 0,
        ox = Math.min(null !== (Hx = xx.roomWidth) && void 0 !== Hx ? Hx : xx.width, xx.width),
        fx = Math.min(null !== (Kx = xx.roomHeight) && void 0 !== Kx ? Kx : xx.height, xx.height),
        cx = Bx > 0 || ox !== xx.width || fx !== xx.height,
        px = {
          left: xx.endRight - ox,
          right: xx.endRight,
          height: fx,
          besideBottom: xx.endBottom,
          judge: cx
        },
        hx = function(xx, Ex, Hx, Kx) {
          const rx = Tx.c;
          return ax(xx, Ex, Hx, Kx, xx.touchKeys, rx, (xx => ({
            left: Ex.left - rx,
            top: xx - Ex.height - rx,
            right: Ex.right + rx,
            bottom: xx + rx
          })))
        }(xx, px, vx(px), vx);
      if (!cx) return {
        overSlots: !1,
        shift: 0,
        rise: Gx(xx, ux(xx, px, hx, vx))
      };
      const Px = xx.endBottom - Bx,
        Zx = null === hx ? Px : Math.min(Px, xx.rowTop - hx),
        jx = {
          left: xx.endRight - xx.width,
          right: xx.endRight,
          height: xx.height,
          besideBottom: Zx
        },
        Yx = Zx === Px ? vx(jx) : null !== (rx = vx(jx)) && void 0 !== rx ? rx : Math.ceil(xx.rowTop - Zx);
      return {
        overSlots: !1,
        shift: 0,
        rise: Gx(xx, ux(xx, jx, Yx, vx))
      }
    }

    function Gx(xx, Ex) {
      return null === Ex ? null : Math.min(Ex, Math.max(0, Math.floor(xx.rowTop - xx.height)))
    }

    function ux(xx, Ex, Hx, Kx) {
      var rx;
      const vx = Ex.right - Math.max(xx.width, Rx);
      return ax(xx, Ex, Hx, Kx, null !== (rx = xx.keyFaces) && void 0 !== rx ? rx : [], Tx.d, (Hx => ({
        left: vx,
        top: Hx - Math.max(xx.height, Rx),
        right: Ex.right,
        bottom: Hx
      })))
    }

    function ax(xx, Ex, Hx, Kx, rx, vx, Bx) {
      return (0, Tx.M)(Hx, rx, (Hx => Bx(null === Hx ? Ex.besideBottom : xx.rowTop - Hx)), (Hx => {
        var rx;
        const Bx = Hx - vx;
        return null !== (rx = Kx({
          ...Ex,
          besideBottom: Bx,
          judge: !0
        })) && void 0 !== rx ? rx : Math.ceil(xx.rowTop - Bx)
      }))
    }
    const Rx = 36,
      tx = 6,
      Ax = new WeakMap,
      bx = new WeakMap;

    function Qx(xx) {
      let {
        inGame: Ex = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      nx(xx) && nx(xx), (0, hx.f)(xx), (0, Sx.e)(xx), Ex && (0, px.g)(xx), (0, Tx.x)(xx), Yx(xx)
    }

    function nx(xx) {
      var Ex, Hx, Kx;
      const rx = xx.documentElement.classList,
        vx = (0, px.j)(xx.documentElement, "shop");
      if (!(0, Tx.v)(rx) || vx && (null === (Ex = xx.defaultView) || void 0 === Ex || null === (Hx = Ex.matchMedia) || void 0 === Hx || !Hx.call(Ex, cx.d).matches)) return !1;
      const Bx = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        ox = null === Bx || void 0 === Bx ? void 0 : Bx.parentElement,
        fx = null === Bx || void 0 === Bx ? void 0 : Bx.closest(".BottomMiddleElements"),
        hx = null === fx || void 0 === fx ? void 0 : fx.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Bx || !ox || !fx || !hx || fx.classList.contains("TouchInventoryOpen")) return !1;
      const Px = Bx.getBoundingClientRect(),
        Zx = function(xx) {
          const Ex = xx.querySelector(".BagKey"),
            Hx = Ex.offsetHeight;
          if (0 === Hx) return null;
          const Kx = xx.getBoundingClientRect(),
            rx = Math.max(0, Ex.getBoundingClientRect().height - Hx);
          return {
            right: Kx.right,
            bottom: Kx.bottom - Hx - tx,
            lift: rx
          }
        }(ox);
      if (0 === Px.width || null === Zx) return !1;
      const jx = hx.getBoundingClientRect(),
        Yx = ox.getBoundingClientRect().top,
        Sx = Ax.get(fx),
        Gx = (0, Tx.B)(fx),
        ux = dx({
          slotsLeft: jx.left,
          slotsRight: jx.right,
          width: Px.width,
          height: Px.height,
          roomWidth: Bx.offsetWidth || Px.width,
          roomHeight: Bx.offsetHeight || Px.height,
          zoneRight: (0, Tx.p)(xx),
          rowTop: Yx,
          obstacles: [],
          endRight: Zx.right,
          endBottom: Zx.bottom,
          endLift: Zx.lift,
          touchKeys: Fx(xx),
          keyFaces: wx(xx),
          shopMoved: vx
        }, (xx => {
          var Ex, Hx;
          return (0, Tx.s)(bx, fx, {
            ...xx,
            rowTop: Yx,
            obstacles: Gx
          }, `end ${Math.round(Zx.bottom-xx.besideBottom)}:${Math.round(xx.right-xx.left)}x${Math.round(xx.height)}`, !(null !== (Ex = xx.judge) && void 0 !== Ex && Ex) && !(null !== (Hx = null === Sx || void 0 === Sx ? void 0 : Sx.overSlots) && void 0 !== Hx && Hx))
        }));
      Ax.set(fx, ux), (null === Sx || void 0 === Sx ? void 0 : Sx.overSlots) !== ux.overSlots && fx.classList.toggle("ShopOverSlots", ux.overSlots);
      return (0, Tx.Q)(fx, Sx, ux, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (Kx = null === Sx || void 0 === Sx ? void 0 : Sx.overSlots) && void 0 !== Kx && Kx) !== ux.overSlots
    }

    function wx(xx) {
      return Array.from(xx.querySelectorAll(Dx)).flatMap((xx => {
        const Ex = xx.firstElementChild ? (0, ox.c)(xx) : null;
        return Ex && Ex.right > Ex.left && Ex.bottom > Ex.top ? [Ex] : []
      }))
    }
    const Dx = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function Fx(xx) {
      return Array.from(xx.querySelectorAll(Dx)).flatMap((xx => {
        const Ex = xx.getBoundingClientRect();
        return Ex.width > 0 && Ex.height > 0 ? [(0, vx.f)(Ex)] : []
      }))
    }

    function Xx(xx, Ex, Hx) {
      (0, Kx.useLayoutEffect)((() => {
        var Ex;
        const Kx = null === (Ex = xx.current) || void 0 === Ex ? void 0 : Ex.closest(".BottomMiddleElements");
        if (!Kx || Hx) return;
        const vx = new ResizeObserver((() => {
          Zx(!1)
        }));
        let ox = "";
        const cx = new MutationObserver((xx => {
            const Ex = (0, Sx.g)(xx[0].target);
            Ex !== ox && (ox = Ex, Zx(!1))
          })),
          px = () => {
            vx.disconnect(), cx.disconnect();
            const xx = document.querySelector(".JoystickZone"),
              Ex = null === xx || void 0 === xx ? void 0 : xx.querySelector(".Joystick");
            Ex && (ox = (0, Sx.g)(Ex), cx.observe(Ex, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const Hx of [xx, document.querySelector(".BottomRightElements"), Kx, Kx.querySelector(".HotBarGameItemsContainer"), ...(0, Tx.B)(Kx), ...Kx.querySelectorAll(Tx.e)]) Hx && vx.observe(Hx)
          };
        let hx = null,
          Px = !1;
        const Zx = xx => {
            Px ||= xx, hx ??= requestAnimationFrame((() => {
              hx = null, Px && (Px = !1, px()), Qx(document)
            }))
          },
          jx = new MutationObserver((() => {
            Zx(!0)
          }));
        jx.observe(Kx, {
          childList: !0
        });
        for (const xx of (0, Tx.E)(Kx)) jx.observe(xx, {
          childList: !0,
          subtree: !0
        });
        Qx(document), px();
        const Yx = () => {
            Zx(!0)
          },
          dx = [(0, rx.p)(Bx.h, Yx), (0, rx.p)(fx.c, Yx)],
          Gx = new MutationObserver((() => {
            Zx(!1)
          }));
        return xx.current && Gx.observe(xx.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          Gx.disconnect(), null !== hx && cancelAnimationFrame(hx), vx.disconnect(), cx.disconnect(), jx.disconnect();
          for (const xx of dx) xx()
        }
      }), [xx, Ex, Hx])
    }
  },
  11662: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Yx,
      g: () => jx
    });
    var Kx = Hx(11622),
      rx = Hx(11645),
      vx = Hx(11652),
      Bx = Hx(11640),
      ox = Hx(6345);
    const fx = 36;

    function cx(xx, Ex, Hx, vx) {
      var Bx, ox;
      let fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rx.c;
      if (!Ex) return {
        x: 0,
        y: 0
      };
      const cx = {
        left: Ex.left - fx,
        top: Ex.top - fx,
        right: Ex.right + fx,
        bottom: Ex.bottom + fx
      };
      if (!(0, Kx.h)(xx, cx, 0)) return {
        x: 0,
        y: 0
      };
      const Tx = [{
          x: 0,
          y: cx.top - xx.bottom
        }, {
          x: 0,
          y: cx.bottom - xx.top
        }, {
          x: cx.left - xx.right,
          y: 0
        }, {
          x: cx.right - xx.left,
          y: 0
        }].sort(((xx, Ex) => Math.abs(xx.x) + Math.abs(xx.y) - (Math.abs(Ex.x) + Math.abs(Ex.y)))),
        px = Ex => ({
          left: xx.left + Ex.x,
          top: xx.top + Ex.y,
          right: xx.right + Ex.x,
          bottom: xx.bottom + Ex.y
        }),
        hx = xx => {
          const Ex = px(xx);
          return Ex.left >= Hx.left && Ex.top >= Hx.top && Ex.right <= Hx.right && Ex.bottom <= Hx.bottom
        },
        Px = null !== (Bx = null !== (ox = Tx.find((xx => hx(xx) && (xx => !vx.some((Ex => (0, Kx.h)(px(xx), Ex, 0))))(xx)))) && void 0 !== ox ? ox : Tx.find(hx)) && void 0 !== Bx ? Bx : Tx[0];
      return {
        x: Math.round(Px.x),
        y: Math.round(Px.y)
      }
    }

    function Tx(xx, Ex, Hx, vx) {
      let Bx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rx.c;
      if (!Ex || !(0, Kx.h)(xx, {
          left: Ex.left - Bx,
          top: Ex.top - Bx,
          right: Ex.right + Bx,
          bottom: Ex.bottom + Bx
        }, 0)) return {
        x: 0,
        y: 0
      };
      const ox = (0, rx.M)(Math.floor(Ex.top - Bx - xx.bottom), vx, (Ex => ({
        left: xx.left,
        top: xx.top + Ex,
        right: xx.right,
        bottom: xx.bottom + Ex
      })), (Ex => Math.floor(Ex - Bx - xx.bottom)));
      return xx.top + ox >= Hx.top ? {
        x: 0,
        y: ox
      } : {
        x: 0,
        y: 0
      }
    }
    const px = new WeakMap,
      hx = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Px(xx, Ex) {
      var Hx;
      const Kx = `${Ex.x},${Ex.y}`;
      if ((null !== (Hx = px.get(xx)) && void 0 !== Hx ? Hx : "0,0") !== Kx) {
        px.set(xx, Kx);
        for (const [Hx, rx] of [
            [hx[0], 0 === Ex.x ? "" : `${Ex.x}px`],
            [hx[1], 0 === Ex.y ? "" : `${Ex.y}px`],
            [hx[2], "0,0" === Kx ? "" : "1"]
          ]) "" === rx ? xx.style.removeProperty(Hx) : xx.style.setProperty(Hx, rx)
      }
    }
    const Zx = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function jx(xx) {
      const {
        classList: Ex,
        style: Hx
      } = xx, Kx = Ex.contains("Resting") || Ex.contains("AutorunHome");
      return [Ex.contains("Resting"), Kx, Hx.display, Hx.width, Kx ? Hx.transform : "" !== Hx.transform].join("|")
    }

    function Yx(xx) {
      var Ex;
      const Hx = xx.documentElement.classList,
        Kx = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        px = null === Kx || void 0 === Kx ? void 0 : Kx.closest(".BottomMiddleElements"),
        hx = null !== px && void 0 !== px ? px : xx.querySelector(".BottomMiddleElements"),
        jx = xx.defaultView,
        Yx = (0, vx.j)(xx.documentElement, "shop"),
        Sx = (0, rx.v)(Hx) && !Yx;
      if (!Kx || !px || !jx || !Hx.contains("TouchHotbar") || Yx || !Sx && (!Hx.contains("TouchHotbarKeysAbove") || !0 !== (null === (Ex = jx.matchMedia) || void 0 === Ex ? void 0 : Ex.call(jx, Bx.d).matches)) || "hidden" === getComputedStyle(Kx).visibility) return void(hx && Px(hx, {
        x: 0,
        y: 0
      }));
      if (Kx.closest(".InventoryOpen") || xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const dx = function(xx, Ex) {
        const Hx = xx.querySelector(".JoystickZone .Joystick"),
          Kx = null === Hx || void 0 === Hx ? void 0 : Hx.closest(".JoystickZone");
        if (!Hx || !Kx) return null;
        const rx = Hx.classList.contains("Resting"),
          vx = rx && xx.documentElement.classList.contains(ox.d),
          Bx = function(xx) {
            let {
              resting: Ex,
              shown: Hx,
              placed: Kx
            } = xx;
            return Ex ? Hx ? "drawn" : "none" : Hx ? Kx ? "hold" : "drawn" : "placeholder"
          }({
            resting: rx || Hx.classList.contains("AutorunHome"),
            shown: !vx && "none" !== Ex.getComputedStyle(Hx).display,
            placed: "" !== Hx.style.transform
          });
        if ("hold" === Bx || "none" === Bx) return "hold" === Bx ? "hold" : null;
        const fx = Kx.getBoundingClientRect();
        if (0 === fx.width || 0 === fx.height) return null;
        const cx = "drawn" === Bx && (rx || Hx.classList.contains("AutorunHome")) ? function(xx, Ex) {
          const Hx = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(xx.style.transform),
            Kx = parseFloat(xx.style.width);
          if (!Hx || !(Kx > 0)) return null;
          const rx = Ex.left + Number(Hx[1]),
            vx = Ex.top + Number(Hx[2]);
          return {
            left: rx,
            top: vx,
            right: rx + Kx,
            bottom: vx + Kx
          }
        }(Hx, fx) : null;
        if (cx) return cx;
        if ("drawn" === Bx) {
          var Tx;
          const xx = (null !== (Tx = Hx.querySelector(".JoystickBase")) && void 0 !== Tx ? Tx : Hx).getBoundingClientRect();
          return xx.width > 0 ? {
            left: xx.left,
            top: xx.top,
            right: xx.right,
            bottom: xx.bottom
          } : null
        }
        const px = parseFloat(Hx.style.width);
        if (!(px > 0)) return null;
        const hx = fx.left + .15 * Ex.innerWidth,
          Px = fx.top + .5 * Ex.innerHeight;
        return {
          left: hx,
          top: Px,
          right: hx + px,
          bottom: Px + px
        }
      }(xx, jx);
      if ("hold" === dx) return;
      Px(px, {
        x: 0,
        y: 0
      });
      const Gx = (0, vx.b)(Kx);
      if (0 === Gx.width) return;
      const ux = {
          left: Math.min(Gx.left, Gx.right - fx),
          top: Math.min(Gx.top, Gx.bottom - fx),
          right: Gx.right,
          bottom: Gx.bottom
        },
        ax = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        Rx = ax && "hidden" !== getComputedStyle(ax).visibility ? (0, vx.b)(ax) : null,
        tx = Rx && Rx.width > 0 && Rx.height > 0 ? [{
          left: Rx.left,
          top: Math.min(Rx.top, Rx.bottom - fx),
          right: Math.max(Rx.right, Rx.left + fx),
          bottom: Rx.bottom
        }] : [],
        Ax = Sx ? (0, rx.B)(px) : [],
        bx = tx.concat(Array.from(xx.querySelectorAll(Zx)).concat(Ax).flatMap((xx => {
          const Ex = xx.getBoundingClientRect();
          return Ex.width > 0 && Ex.height > 0 ? [{
            left: Ex.left,
            top: Ex.top,
            right: Ex.right,
            bottom: Ex.bottom
          }] : []
        })));
      Px(px, (Sx ? Tx : cx)(ux, dx, {
        left: 0,
        top: 0,
        right: jx.innerWidth,
        bottom: jx.innerHeight
      }, bx))
    }
  },
  11649: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx,
      f: () => px,
      i: () => jx
    });
    var Kx = Hx(76),
      rx = Hx(30),
      vx = Hx(11622),
      Bx = Hx(4149),
      ox = Hx(11634),
      fx = Hx(11631),
      cx = Hx(5866);

    function Tx(xx) {
      const Ex = xx.getBoundingClientRect();
      return Ex.width > 0 && Ex.height > 0 ? (0, vx.f)(Ex) : null
    }

    function px(xx) {
      if (xx.classList.contains("TouchInventoryKey") && xx.classList.contains("Hidden")) return null;
      const Ex = xx.ownerDocument.documentElement.classList,
        Hx = xx.classList.contains("ShopKey") ? "HudHide-shop" : xx.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Hx && (Ex.contains(Hx) || Ex.contains("HudHide-inventory")) ? null : Tx(xx)
    }

    function hx(xx) {
      const Ex = Tx(xx),
        Hx = xx.firstElementChild;
      if (null === Ex) return null;
      const {
        x: Kx,
        y: rx
      } = (0, vx.b)(Ex), Bx = Hx.offsetWidth / 2, ox = Hx.offsetHeight / 2;
      return {
        left: Kx - Bx,
        top: rx - ox,
        right: Kx + Bx,
        bottom: rx + ox
      }
    }
    const Px = `.TouchInventoryKey, .TouchSprintKey, ${Bx.d}`;

    function Zx(xx, Ex) {
      const Hx = Ex.map((Ex => {
        const Hx = xx.ownerDocument.createElement("div");
        return Hx.className = `TouchSlotProbe TouchSlot${Ex}`, {
          slot: Ex,
          probe: Hx
        }
      }));
      xx.append(...Hx.map((xx => {
        let {
          probe: Ex
        } = xx;
        return Ex
      })));
      try {
        const Kx = Hx.map((xx => {
          let {
            slot: Ex,
            probe: Hx
          } = xx;
          return {
            slot: Ex,
            face: Tx(Hx)
          }
        }));
        if (Kx.every((xx => {
            let {
              face: Ex
            } = xx;
            return null === Ex
          }))) return null;
        const rx = [...xx.querySelectorAll(":scope > .TouchKeyHit")].filter((xx => xx.classList.contains("BoostKey") || !Ex.some((Ex => xx.classList.contains(`TouchSlot${Ex}`))))).map(hx),
          Bx = [...xx.ownerDocument.querySelectorAll(Px)].map(px);
        return function(xx, Ex) {
          const Hx = [...Ex],
            Kx = [],
            rx = [];
          for (const {
              face: ox,
              slot: cx
            }
            of xx) null !== ox && (Hx.some((xx => (0, vx.h)(ox, xx, fx.e))) ? rx.push(cx) : (Kx.push(cx), Hx.push(ox)));
          const Bx = [...Kx, ...rx];
          return xx.map((xx => {
            let {
              slot: Ex,
              face: Hx
            } = xx;
            return null === Hx ? Ex : Bx.shift()
          }))
        }(Kx, [...rx, ...Bx].filter((xx => null !== xx)))
      } finally {
        for (const {
            probe: xx
          }
          of Hx) xx.remove()
      }
    }

    function jx(xx, Ex) {
      const [Hx, vx] = (0, Kx.useState)((() => (0, ox.j)(xx)));
      return (0, Kx.useLayoutEffect)((() => {
        var Hx;
        const Kx = Ex.current;
        if (!Kx) return;
        const fx = (0, ox.j)(xx),
          Tx = () => {
            const xx = Zx(Kx, fx);
            vx((Ex => {
              const Hx = null !== xx && void 0 !== xx ? xx : Ex.length === fx.length ? Ex : fx;
              return Hx.join() === Ex.join() ? Ex : Hx
            }))
          };
        Tx(), window.addEventListener("resize", Tx);
        const px = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Tx);
        null === px || void 0 === px || px.observe(null !== (Hx = Kx.closest(".BottomRightElements")) && void 0 !== Hx ? Hx : Kx);
        const hx = [(0, rx.p)(Bx.h, Tx), (0, rx.p)(cx.c, Tx), (0, rx.p)(Bx.x, Tx)];
        return () => {
          window.removeEventListener("resize", Tx), null === px || void 0 === px || px.disconnect();
          for (const xx of hx) xx()
        }
      }), [xx, Ex]), Hx.length === (0, ox.j)(xx).length ? Hx : (0, ox.j)(xx)
    }
  },
  11622: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      D: () => cx,
      F: () => Zx,
      H: () => vx,
      b: () => rx,
      c: () => ox,
      f: () => Kx,
      g: () => jx,
      h: () => Px,
      i: () => Tx,
      m: () => Bx,
      p: () => Yx,
      t: () => px,
      v: () => fx,
      z: () => hx
    });
    const Kx = xx => ({
      left: xx.left,
      top: xx.top,
      right: xx.right,
      bottom: xx.bottom
    });

    function rx(xx) {
      return {
        x: (xx.left + xx.right) / 2,
        y: (xx.top + xx.bottom) / 2
      }
    }

    function vx(xx) {
      return 0 === xx.length ? null : xx.reduce(((xx, Ex) => ({
        left: Math.min(xx.left, Ex.left),
        top: Math.min(xx.top, Ex.top),
        right: Math.max(xx.right, Ex.right),
        bottom: Math.max(xx.bottom, Ex.bottom)
      })))
    }

    function Bx(xx, Ex) {
      const Hx = Math.max(0, (Ex - (xx.right - xx.left)) / 2),
        Kx = Math.max(0, (Ex - (xx.bottom - xx.top)) / 2);
      return {
        left: xx.left - Hx,
        top: xx.top - Kx,
        right: xx.right + Hx,
        bottom: xx.bottom + Kx
      }
    }

    function ox(xx, Ex) {
      return Ex.x >= xx.left && Ex.x <= xx.right && Ex.y >= xx.top && Ex.y <= xx.bottom
    }

    function fx(xx, Ex, Hx) {
      let Kx = null,
        vx = 1 / 0;
      for (const {
          id: rx,
          box: Bx
        }
        of Ex) {
        const Ex = (Bx.right - Bx.left) * (Bx.bottom - Bx.top);
        ox(Bx, xx) && Ex < vx && (vx = Ex, Kx = rx)
      }
      if (null !== Kx) return Kx;
      let fx = 1 / 0;
      for (const {
          id: cx,
          box: Tx
        }
        of Ex) {
        if (!ox(Bx(Tx, Hx), xx)) continue;
        const Ex = rx(Tx),
          vx = Math.hypot(xx.x - Ex.x, xx.y - Ex.y);
        vx < fx && (fx = vx, Kx = cx)
      }
      return Kx
    }

    function cx(xx, Ex, Hx) {
      return {
        left: Hx.left,
        top: Hx.top,
        right: xx - Hx.right,
        bottom: Ex - Hx.bottom
      }
    }

    function Tx(xx, Ex, Hx, Kx) {
      const rx = (xx, Ex, Hx) => Math.max(Math.min(Ex, 0), Math.min(Math.max(Hx, 0), xx));
      return {
        x: rx(Ex, Kx.left - xx.left, Kx.right - xx.right),
        y: rx(Hx, Kx.top - xx.top, Kx.bottom - xx.bottom)
      }
    }

    function px(xx, Ex, Hx, Kx, rx) {
      const vx = xx.dx * Kx + Ex,
        Bx = xx.dy * rx + Hx,
        ox = xx => Math.max(-1, Math.min(1, xx));
      return {
        dx: ox(vx / Kx),
        dy: ox(Bx / rx)
      }
    }

    function hx(xx, Ex, Hx, Kx) {
      return Ex <= 0 || Hx <= 0 ? 1 : Math.max(.05, Math.min(1, xx / Ex, Kx / Hx))
    }

    function Px(xx, Ex, Hx) {
      return Math.min(xx.right, Ex.right) - Math.max(xx.left, Ex.left) > Hx && Math.min(xx.bottom, Ex.bottom) - Math.max(xx.top, Ex.top) > Hx
    }

    function Zx(xx, Ex) {
      const Hx = (xx, Ex, Hx, Kx) => Ex - xx > Kx - Hx ? Hx - xx > Ex - Kx ? Kx - Ex : Hx - xx : xx < Hx ? Hx - xx : Ex > Kx ? Kx - Ex : 0;
      return {
        x: Hx(xx.left, xx.right, Ex.left, Ex.right),
        y: Hx(xx.top, xx.bottom, Ex.top, Ex.bottom)
      }
    }

    function jx(xx, Ex, Hx) {
      return Px(xx, {
        left: 0,
        top: 0,
        right: Ex,
        bottom: Hx
      }, 0)
    }

    function Yx(xx, Ex) {
      let {
        avoid: Hx = null,
        bounds: Kx = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, rx = 0, vx = 1 / 0;
      return xx.forEach(((xx, Bx) => {
        const ox = Ex.filter((Ex => Px(xx, Ex, 0))).length,
          fx = null !== Kx && (xx.left < Kx.left || xx.top < Kx.top || xx.right > Kx.right || xx.bottom > Kx.bottom),
          cx = ox + (Hx && Px(xx, Hx, 0) ? 1e3 : 0) + (fx ? 1e6 : 0);
        cx < vx && (rx = Bx, vx = cx)
      })), rx
    }
  },
  11614: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => ax,
      E: () => cx,
      H: () => Px,
      L: () => hx,
      P: () => px,
      d: () => ox,
      f: () => ux,
      i: () => Gx,
      l: () => dx,
      p: () => fx,
      q: () => Zx,
      u: () => Tx,
      x: () => Rx
    });
    var Kx = Hx(11622),
      rx = Hx(4088);
    const vx = {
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
        ...Object.fromEntries(rx.J.map((xx => [xx, "menu"])))
      },
      Bx = xx => rx.B.filter((Ex => vx[Ex] === xx)),
      ox = new Set(Bx("cluster")),
      fx = new Set(Bx("inventory")),
      cx = xx => "inventory" === xx || fx.has(xx),
      Tx = xx => {
        const Ex = vx[xx];
        return void 0 === Ex ? [] : [Ex, ...Tx(Ex)]
      },
      px = xx => [xx, ...Tx(xx)],
      hx = (xx, Ex, Hx) => "bag" === xx && Ex ? Hx("inventory") ? ["inventory"] : Hx("shop") ? [xx, "shop"] : [xx] : [xx],
      Px = (xx, Ex, Hx, rx) => {
        const vx = xx => {
          const vx = Ex[xx],
            {
              x: Bx,
              y: ox
            } = vx && rx(xx) ? (0, Kx.F)(vx, Hx) : {
              x: 0,
              y: 0
            };
          return vx && {
            left: vx.left + Bx,
            top: vx.top + ox,
            right: vx.right + Bx,
            bottom: vx.bottom + ox
          }
        };
        return xx.flatMap((xx => {
          const Bx = Ex[xx];
          if ("inventory" !== xx || !Bx || Bx.right - Bx.left <= Hx.right - Hx.left && Bx.bottom - Bx.top <= Hx.bottom - Hx.top) return [xx];
          const [ox, fx] = [vx("shop"), vx("bag")];
          return ox && fx && !(0, Kx.h)(ox, fx, 0) ? ["shop", "bag"].filter(rx) : [xx]
        }))
      },
      Zx = new Map([
        ["cluster", ox],
        ["inventory", fx]
      ]),
      jx = ["cluster"],
      Yx = [...jx, ...rx.B.filter((xx => !jx.includes(xx) && !vx[xx]))],
      Sx = xx => [xx, ...Bx(xx).flatMap(Sx)],
      dx = Yx.flatMap(Sx).map((xx => ({
        id: xx,
        label: `hudLayout:${xx}`,
        ...rx.z[xx],
        parent: vx[xx]
      }))),
      Gx = Object.fromEntries(dx.map((xx => [xx.id, xx]))),
      ux = "data-hud-el";

    function ax(xx, Ex, Hx, Kx) {
      const rx = Hx(function(xx, Ex) {
          return "attack" !== xx || Ex ? Gx[xx].label : "hudLayout:attackContext"
        }(xx, Ex)),
        vx = Kx[xx];
      return vx ? Hx("hudLayout:slotWithKey", {
        slot: rx,
        key: vx
      }) : rx
    }

    function Rx(xx, Ex, Hx, Kx) {
      return xx.map((xx => ax(xx, Ex, Hx, Kx))).join(", ")
    }
  },
  11634: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      d: () => vx,
      g: () => rx,
      j: () => Bx,
      m: () => hx,
      n: () => cx,
      o: () => px,
      q: () => Tx,
      t: () => fx
    });
    var Kx = Hx(4088);
    const rx = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      vx = {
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

    function Bx(xx) {
      return xx ? ["X"] : ["P", "X"]
    }
    const ox = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: Kx.J,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function fx(xx, Ex, Hx) {
      const Kx = xx.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Kx) return ox;
      const vx = {},
        Bx = {};
      for (const ox of rx) {
        const xx = Kx.querySelector(`.TouchSlot${ox} > .TouchKey`);
        if (xx) {
          var fx, cx;
          vx[ox] = xx.cloneNode(!0);
          const Ex = (null !== (fx = null === (cx = xx.querySelector(".TouchKeyLabel")) || void 0 === cx ? void 0 : cx.textContent) && void 0 !== fx ? fx : "").split(/\s+/).filter((xx => !/[\d\xd7]/.test(xx))).join(" ");
          Ex && (Bx[ox] = Ex)
        }
      }
      const Tx = Ex => {
          const Hx = xx.querySelector(`.InGameUi ${Ex}`);
          return null !== Hx && !Hx.classList.contains("Hidden")
        },
        px = [...xx.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((xx => xx.cloneNode(!0)));
      return {
        faces: Object.keys(vx).length > 0 ? vx : null,
        names: Bx,
        shop: Tx(".TouchInventoryKey.ShopKey"),
        bag: Tx(".TouchInventoryKey.BagKey"),
        sprint: Tx(".TouchSprintHit"),
        items: px.length > 0 ? px : null,
        rowIcons: Ex,
        pinnedIcons: Hx
      }
    }

    function cx(xx, Ex) {
      const {
        faces: Hx
      } = xx;
      return null === Hx || rx.some((xx => vx[xx] === Ex && void 0 !== Hx[xx]))
    }

    function Tx(xx, Ex) {
      const Hx = {};
      for (const Kx of [...Bx(Ex), "G"]) {
        const Ex = xx.names[Kx];
        Ex && (Hx[vx[Kx]] = Ex)
      }
      return Hx
    }

    function px(xx, Ex) {
      const {
        faces: Hx
      } = xx;
      if (null === Hx) return [];
      const Kx = new Set(Object.keys(Hx).map((xx => vx[xx])));
      return Bx(Ex).filter((xx => !Kx.has(vx[xx])))
    }

    function hx(xx, Ex) {
      xx.replaceChildren(...[...Ex.childNodes].map((xx => xx.cloneNode(!0))))
    }
  },
  11631: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      g: () => Tx
    });
    var Kx = Hx(11622),
      rx = Hx(11614),
      vx = Hx(4088),
      Bx = Hx(4133);
    const ox = 2,
      fx = new Set(["effects"]),
      cx = (xx, Ex, Hx) => {
        const Kx = (0, rx.u)(Ex).includes(xx) ? xx : (0, rx.u)(xx).includes(Ex) ? Ex : null;
        if (null === Kx || "joystick" === Kx || "chat" === Kx) return !1;
        const ox = Kx === xx ? Ex : xx;
        if ("menu" === Kx) return (0, Bx.G)(ox, Hx.hudElements[ox]);
        if ("hotbar" !== Kx || !(0, rx.E)(ox)) return !0;
        if ((0, vx.U)(Hx.hudElements[ox]) || (0, vx.U)(Hx.hudElements.inventory)) return !1;
        return !(Hx.hudLocked.includes(ox) || Hx.hudLocked.includes("inventory")) || (0, vx.R)(Hx.hudElements.hotbar)
      };

    function Tx(xx, Ex, Hx, Tx) {
      const px = xx => (0, rx.P)(xx).some((xx => (0, vx.v)(Hx.hudElements, xx) || (0, Bx.C)(xx, Hx, Tx)));
      if (px(xx) || fx.has(xx)) return [];
      const hx = xx => {
          var Ex, Kx;
          return "shop" === xx && 1 !== (null !== (Ex = null === (Kx = Hx.hudElements.bag) || void 0 === Kx ? void 0 : Kx[2]) && void 0 !== Ex ? Ex : 1) || (0, rx.P)(xx).some((xx => void 0 !== Hx.hudElements[xx]))
        },
        Px = rx.q.get(xx),
        Zx = Ex.filter((Ex => {
          let {
            id: Hx
          } = Ex;
          return Px ? Px.has(Hx) && !px(Hx) : Hx === xx
        })),
        jx = new Set;
      for (const rx of Ex) rx.id === xx || null !== Px && void 0 !== Px && Px.has(rx.id) || jx.has(rx.id) || px(rx.id) || fx.has(rx.id) || Zx.some((xx => {
        let {
          id: Ex,
          box: vx
        } = xx;
        return !cx(Ex, rx.id, Hx) && (hx(Ex) || hx(rx.id)) && (0, Kx.h)(vx, rx.box, ox)
      })) && jx.add(rx.id);
      return [...jx]
    }
  },
  11324: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      h: () => Kx
    });
    const Kx = "controllerOpenKeyboard",
      rx = "controllerKeyboardVisible"
  },
  11464: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Sx,
      e: () => ax,
      i: () => ux,
      m: () => Gx,
      q: () => Rx,
      u: () => tx
    });
    var Kx = Hx(468),
      rx = Hx(76),
      vx = Hx(1766),
      Bx = Hx(1391),
      ox = Hx(30),
      fx = Hx(42),
      cx = Hx(11460);
    const Tx = "quickChatPhrases",
      px = "quickChatCustomPhrasesChanged",
      hx = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Px = xx => {
        if ("string" !== typeof xx) return null;
        const Ex = xx.trim().slice(0, Kx.ed).trim();
        return "" === Ex || Ex.startsWith("/") ? null : Ex
      },
      Zx = xx => {
        const Ex = {};
        if (!Array.isArray(xx)) return Ex;
        for (const Hx of xx) {
          if (!Array.isArray(Hx)) continue;
          const xx = cx.d.find((xx => hx[xx] === Hx[0])),
            Kx = Px(Hx[1]);
          void 0 !== xx && null !== Kx && (Ex[xx] = Kx)
        }
        return Ex
      };
    let jx = Zx(fx.j.getItem(Tx));
    const Yx = () => {
      jx = Zx(fx.j.getItem(Tx))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (xx => {
      xx.key !== fx.j.userKeyToStorageKey(Tx) && null !== xx.key || (Yx(), ox.l.ap(px, jx))
    }));
    const Sx = () => jx,
      dx = xx => {
        jx = xx;
        const Ex = (xx => cx.d.flatMap((Ex => {
          const Hx = xx[Ex];
          return void 0 === Hx ? [] : [
            [hx[Ex], Hx]
          ]
        })))(xx);
        0 === Ex.length ? fx.j.removeItem(Tx) : fx.j.setItem(Tx, Ex), ox.l.ap(px, xx)
      },
      Gx = (xx, Ex, Hx) => {
        const Kx = Px(Ex),
          rx = {
            ...jx
          };
        null === Kx || Kx === Hx ? delete rx[xx] : rx[xx] = Kx, rx[xx] !== jx[xx] && dx(rx)
      },
      ux = xx => {
        if (void 0 !== jx[xx]) {
          const Ex = {
            ...jx
          };
          delete Ex[xx], dx(Ex)
        }
      },
      ax = () => {
        Object.keys(jx).length > 0 && dx({})
      },
      Rx = () => (0, vx.j)(px, jx),
      tx = () => {
        const {
          t: xx
        } = (0, Bx.J)(), Ex = Rx();
        return (0, rx.useMemo)((() => cx.d.map((Hx => {
          var Kx;
          return null !== (Kx = Ex[Hx]) && void 0 !== Kx ? Kx : xx(Hx)
        }))), [xx, Ex])
      }
  },
  11460: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      d: () => Kx,
      g: () => rx
    });
    const Kx = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const rx = new class {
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
      vx = (xx, Ex, Hx) => {
        if (!xx.startsWith("/")) return [];
        const Kx = [];
        for (let rx = Ex.length - 1; rx >= 0 && Kx.length < Hx; rx--) {
          const Hx = Ex[rx].trim();
          Hx.startsWith(xx) && Hx !== xx && !Kx.includes(Hx) && Kx.push(Hx)
        }
        return Kx
      }
  },
  11604: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      g: () => fx
    });
    var Kx = Hx(25),
      rx = Hx(1646),
      vx = Hx(113);
    const Bx = {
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

    function ox() {
      return (0, vx.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fx = new class {
      constructor(xx) {
        this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(xx, Ex) {
        var Hx;
        if (!this.deps.enabled()) return;
        const Kx = Bx[xx],
          rx = null !== Ex && void 0 !== Ex ? Ex : Kx.pattern;
        if (null === rx) return void console.warn("No vibration pattern for", xx);
        const vx = this.deps.now();
        vx - this.lastAnyAt < 40 && Kx.priority < this.playingPriority || vx - (null !== (Hx = this.lastAt.get(xx)) && void 0 !== Hx ? Hx : -1 / 0) < Kx.minGapMs || vx < this.playingUntil && Kx.priority < this.playingPriority || (this.lastAt.set(xx, vx), this.lastAnyAt = vx, this.playingUntil = vx + rx.reduce(((xx, Ex) => xx + Ex), 0), this.playingPriority = Kx.priority, this.deps.vibrate(rx))
      }
    }({
      vibrate: xx => {
        navigator.vibrate([...xx])
      },
      now: () => performance.now(),
      enabled: () => ox() && Kx.d.get("isTouchScreen") && Kx.d.get("clientEscMenuOptions").vibration && !(0, rx.e)()
    })
  },
  11598: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      d: () => Bx,
      e: () => ox,
      f: () => fx
    });
    var Kx = Hx(30);
    const rx = "touchSprintChanged";
    let vx = !0;

    function Bx() {
      return vx
    }

    function ox(xx) {
      xx !== vx && (vx = xx, Kx.l.ap(rx, xx))
    }

    function fx(xx, Ex) {
      return null !== xx && null !== Ex && xx > Ex
    }
  },
  11457: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return !xx.hidden && (Ex || !xx.isRewardedAd)
    }

    function rx(xx) {
      return "object" === typeof xx ? xx.option : xx
    }

    function vx(xx, Ex) {
      var Hx;
      if ("dropdown" === (null === (Hx = xx.userInput) || void 0 === Hx ? void 0 : Hx.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
        for (const Hx of xx.userInput.dropdownOptions)
          if (rx(Hx) === Ex) return "object" === typeof Hx ? Hx.cost : xx.cost;
        console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", Ex)
      }
      return xx.cost
    }

    function Bx(xx, Ex, Hx) {
      var Kx;
      const rx = null !== (Kx = Hx.excludedPlayers) && void 0 !== Kx ? Kx : [Ex];
      return xx.filter((xx => !rx.includes(xx)))
    }
    Hx.d(Ex, {
      c: () => vx,
      f: () => rx,
      j: () => Bx,
      m: () => Kx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);