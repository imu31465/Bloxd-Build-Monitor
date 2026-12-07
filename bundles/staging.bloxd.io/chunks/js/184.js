export const id = 184;
export const ids = [184];
export const modules = {
  11270: (xx, px, gx) => {
    gx.d(px, {
      A: () => Nx,
      B: () => ax,
      D: () => fx,
      G: () => wx,
      H: () => hx,
      K: () => nx,
      L: () => zx,
      c: () => Px,
      g: () => Ux,
      k: () => lx,
      l: () => bx,
      p: () => dx,
      s: () => kx,
      u: () => qx,
      v: () => Fx,
      z: () => vx
    });
    var Zx = gx(11264);
    const Px = 6,
      Ux = 4,
      bx = ["HudMove-inventory", "HudLocked-inventory"];

    function Fx(xx) {
      return xx.contains("TouchHotbar") && !xx.contains("TouchHotbarKeysAbove") && !bx.some((px => xx.contains(px)))
    }

    function fx(xx) {
      let {
        left: px,
        right: gx,
        height: Zx,
        rowTop: bx,
        besideBottom: Fx,
        obstacles: fx
      } = xx;
      const zx = fx.filter((xx => xx.left < gx + Px && xx.right > px - Px));
      let kx = Fx;
      for (let Px = 0; Px <= zx.length; Px++) {
        const xx = zx.filter((xx => xx.top < kx + Ux && xx.bottom > kx - Zx - Ux));
        if (0 === xx.length) break;
        kx = Math.min(...xx.map((xx => xx.top))) - Ux
      }
      return kx === Fx ? null : Math.ceil(bx - kx)
    }

    function zx(xx) {
      let {
        start: px,
        end: gx,
        width: Zx,
        zoneRight: Ux
      } = xx;
      const bx = Math.max(0, Math.floor(gx - px - Zx));
      return null === Ux ? 0 : Math.min(bx, Math.max(0, Math.ceil(Ux + Px - px)))
    }

    function kx(xx) {
      var px;
      const gx = xx.querySelector(".JoystickZone"),
        Zx = null === gx || void 0 === gx ? void 0 : gx.getBoundingClientRect();
      if (!gx || !Zx || 0 === Zx.width) return null;
      const Px = null === (px = gx.parentElement) || void 0 === px ? void 0 : px.getBoundingClientRect();
      return Px && Px.width > 0 ? Math.min(Zx.right, Px.left + Px.width * sx) : Zx.right
    }
    const sx = .35;

    function ax(xx) {
      return Array.from(xx.children).filter((xx => !xx.classList.contains("HotBarRow")))
    }

    function wx(xx, px, gx, Zx) {
      let Px = xx;
      for (let Ux = 0; Ux < px.length; Ux++) {
        const xx = gx(Px),
          Ux = px.filter((px => px.left < xx.right && px.right > xx.left && px.top < xx.bottom && px.bottom > xx.top));
        if (0 === Ux.length) break;
        Px = Zx(Math.min(...Ux.map((xx => xx.top))))
      }
      return Px
    }

    function Nx(xx) {
      return function(xx) {
        const px = [],
          gx = (xx, Zx) => {
            const Px = xx.getBoundingClientRect();
            if (Px.width > 0 && Px.height > 0) px.push(xx);
            else if (Zx < 2)
              for (const px of Array.from(xx.children)) gx(px, Zx + 1)
          };
        for (const Zx of xx) gx(Zx, 0);
        return px
      }(ax(xx).flatMap((xx => xx.classList.contains("AuraBarWrapper") ? [] : xx.classList.contains("BottomScreenStatBarList") ? Array.from(xx.children) : [xx]))).filter((xx => !xx.matches(lx)))
    }
    const lx = "[data-over-keys]",
      Ix = 8;

    function cx(xx, px, gx) {
      const Zx = (xx.top + xx.bottom) / 2;
      let Px = xx.bottom;
      for (let bx = 0; bx <= px.length; bx++) {
        const gx = Px - (xx.bottom - xx.top),
          Ux = px.filter((px => px.left < xx.right && px.right > xx.left && px.top < Px + Ix && px.bottom > gx));
        if (0 === Ux.length) break;
        const bx = Ux.reduce(((xx, px) => px.top < xx.top ? px : xx));
        if (bx.top < Zx && bx.bottom < xx.bottom) return 0;
        Px = bx.top - Ix
      }
      const Ux = Math.ceil(xx.bottom - Px);
      return xx.top - Ux < gx ? 0 : Ux
    }

    function vx(xx) {
      const px = xx.querySelector(".BottomMiddleElements"),
        gx = px ? Array.from(px.querySelectorAll(lx)) : [];
      if (0 === gx.length || xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Px = Array.from(xx.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Zx.e).filter((xx => null !== xx));
      for (const Zx of gx) {
        const xx = Zx.getBoundingClientRect(),
          px = parseFloat(Zx.style.getPropertyValue("--over-keys-lift")) || 0,
          gx = xx.width > 0 ? cx({
            left: xx.left,
            top: xx.top + px,
            right: xx.right,
            bottom: xx.bottom + px
          }, Px, 0) : 0;
        gx !== px && (0 === gx ? Zx.style.removeProperty("--over-keys-lift") : Zx.style.setProperty("--over-keys-lift", `${gx}px`))
      }
    }

    function dx(xx, px) {
      var gx;
      const Zx = null === (gx = xx.querySelector(":scope > .AuraBarWrapper")) || void 0 === gx ? void 0 : gx.getBoundingClientRect();
      return (Zx && Zx.height > 0 ? Zx.top : px) - Ux
    }
    const Yx = ".BottomScreenMessage, [data-passing-over-row]";

    function qx(xx, px, gx, Zx, Px) {
      const Ux = xx => xx.map((xx => xx.getBoundingClientRect())),
        bx = fx({
          ...gx,
          obstacles: Ux(gx.obstacles.filter((xx => !xx.matches(Yx))))
        }),
        Fx = px.ownerDocument.defaultView,
        zx = `${null===Fx||void 0===Fx?void 0:Fx.innerWidth}x${null===Fx||void 0===Fx?void 0:Fx.innerHeight}:${Zx}:${Math.round(gx.rowTop)}`,
        kx = xx.get(px),
        sx = (null === kx || void 0 === kx ? void 0 : kx.at) === zx ? (ax = kx.rise, wx = bx, null === ax ? wx : null === wx ? ax : Math.max(ax, wx)) : bx;
      var ax, wx;
      const Nx = fx({
        ...gx,
        besideBottom: null === sx ? gx.besideBottom : gx.rowTop - sx,
        obstacles: Ux(gx.obstacles)
      });
      return Px && xx.set(px, {
        at: zx,
        rise: sx
      }), null !== Nx && void 0 !== Nx ? Nx : sx
    }

    function hx(xx, px, gx, Zx) {
      var Px;
      return (null === px || void 0 === px ? void 0 : px.shift) !== gx.shift && xx.style.setProperty(Zx.shift, `${gx.shift}px`), (null === px || void 0 === px ? void 0 : px.rise) !== gx.rise && nx(xx, Zx.riseClass, Zx.rise, gx.rise), (null !== (Px = null === px || void 0 === px ? void 0 : px.shift) && void 0 !== Px ? Px : 0) !== gx.shift
    }

    function nx(xx, px, gx, Zx) {
      xx.classList.toggle(px, null !== Zx), null === Zx ? xx.style.removeProperty(gx) : xx.style.setProperty(gx, `${Zx}px`)
    }
  },
  11273: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx,
      f: () => kx
    });
    var Zx = gx(11270);
    const Px = new WeakMap,
      Ux = new WeakMap,
      bx = new WeakMap,
      Fx = new WeakMap,
      fx = "(orientation: portrait) and (max-width: 600px)";

    function zx(xx, px) {
      const gx = xx.getBoundingClientRect();
      if (0 === gx.width) return null;
      const Zx = [gx, ...Array.from(xx.children).filter((xx => !(xx => px.contains(xx.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(xx))).map((xx => xx.getBoundingClientRect())).filter((xx => xx.width > 0))];
      return {
        left: Math.min(...Zx.map((xx => xx.left))),
        top: Math.min(...Zx.map((xx => xx.top))),
        right: Math.max(...Zx.map((xx => xx.right))),
        bottom: Math.max(...Zx.map((xx => xx.bottom)))
      }
    }

    function kx(xx) {
      sx(xx) && sx(xx)
    }

    function sx(xx) {
      var px, gx, kx;
      const sx = xx.documentElement.classList;
      if (!sx.contains("TouchHotbar") || !sx.contains("TouchHotbarKeysAbove") || Zx.l.some((xx => sx.contains(xx))) || !1 !== (null === (px = xx.defaultView) || void 0 === px || null === (gx = px.matchMedia) || void 0 === gx ? void 0 : gx.call(px, fx).matches)) return !1;
      const ax = xx.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        wx = null === ax || void 0 === ax ? void 0 : ax.closest(".BottomMiddleElements"),
        Nx = null === ax || void 0 === ax ? void 0 : ax.parentElement,
        lx = null === Nx || void 0 === Nx ? void 0 : Nx.querySelector(".HotBarGameItemsContainer");
      if (!ax || !wx || !Nx || !lx || wx.classList.contains("TouchInventoryOpen") || ax.querySelector("[data-pressing]")) return !1;
      const Ix = zx(ax, sx),
        cx = bx.get(wx),
        vx = {
          shift: 0,
          rise: null
        };
      let dx = 0;
      if (Ix) {
        var Yx;
        const px = lx.getBoundingClientRect(),
          gx = Ix.right - Ix.left,
          bx = Ix.bottom - Ix.top;
        vx.shift = (0, Zx.L)({
          start: px.left,
          end: px.right,
          width: gx,
          zoneRight: (0, Zx.s)(xx)
        });
        const Fx = Nx.getBoundingClientRect().top,
          fx = (0, Zx.p)(wx, Fx),
          zx = (0, Zx.A)(wx).filter((xx => !xx.classList.contains("BottomScreenMessage"))),
          kx = (null !== (Yx = null === cx || void 0 === cx ? void 0 : cx.shift) && void 0 !== Yx ? Yx : 0) === vx.shift,
          ax = (xx, Px) => {
            const Ux = px.left + Px;
            return (0, Zx.u)(xx, wx, {
              left: Ux,
              right: Ux + gx,
              height: bx,
              rowTop: Fx,
              besideBottom: fx,
              obstacles: zx
            }, `${Math.round(px.left)}+${Px}:${Math.round(gx)}x${Math.round(bx)}`, kx)
          };
        if (vx.rise = ax(Px, vx.shift), 0 !== vx.shift && (sx.contains("HudMove-shop") || sx.contains("HudMove-bag"))) {
          const xx = xx => null === xx ? fx : Fx - xx;
          dx = Math.round(xx(ax(Ux, 0)) - xx(vx.rise))
        }
      }
      return bx.set(wx, vx), (null !== (kx = Fx.get(wx)) && void 0 !== kx ? kx : 0) !== dx && (0 === dx ? wx.style.removeProperty("--touch-keys-above-moved-drop") : wx.style.setProperty("--touch-keys-above-moved-drop", `${dx}px`), Fx.set(wx, dx)), (0, Zx.H)(wx, cx, vx, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11255: (xx, px, gx) => {
    gx.d(px, {
      e: () => Lx,
      g: () => ex
    });
    var Zx = gx(74),
      Px = gx(32),
      Ux = gx(11245),
      bx = gx(3995),
      Fx = gx(11264),
      fx = gx(5451),
      zx = gx(1363),
      kx = gx(11270),
      sx = gx(11273);
    const ax = 8,
      wx = 10,
      Nx = 6.5;

    function lx(xx) {
      var px, gx, Zx, Px;
      const Ux = xx.querySelector(".BottomMiddleElements"),
        bx = null === Ux || void 0 === Ux || null === (px = Ux.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === px ? void 0 : px.getBoundingClientRect();
      if (!Ux || !bx || 0 === bx.width || Ux.classList.contains("TouchInventoryOpen")) return;
      const fx = null === (gx = Ux.querySelector(":scope > .AuraBarWrapper")) || void 0 === gx ? void 0 : gx.getBoundingClientRect(),
        zx = parseFloat(null !== (Zx = null === (Px = xx.defaultView) || void 0 === Px ? void 0 : Px.getComputedStyle(xx.documentElement).fontSize) && void 0 !== Zx ? Zx : "") || 16,
        sx = [...(0, kx.A)(Ux), ...Array.from(Ux.querySelectorAll(kx.k)), ...Array.from(Ux.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((xx => xx.classList.contains("TouchInventoryKey") ? (0, Fx.e)(xx) : xx.getBoundingClientRect())).filter((xx => null !== xx && xx.right > xx.left && xx.bottom > xx.top)),
        lx = fx && fx.height > 0 ? null : function(xx) {
          let {
            slotsLeft: px,
            slotsRight: gx,
            slotsTop: Zx,
            reach: Px,
            minRoom: Ux,
            boxes: bx
          } = xx, Fx = gx + ax;
          for (const zx of bx) zx.left < gx && zx.right > px && zx.top < Zx && zx.bottom > Zx - Px && (Fx = Math.min(Fx, zx.left));
          const fx = Math.floor(Fx - ax - px);
          return fx >= Ux ? fx : null
        }({
          slotsLeft: bx.left,
          slotsRight: bx.right,
          slotsTop: bx.top,
          reach: Nx * zx,
          minRoom: wx * zx,
          boxes: sx
        }),
        Ix = null === lx ? "" : `${lx}px`;
      Ux.style.getPropertyValue("--selected-name-room") !== Ix && (0, kx.K)(Ux, "NameOverSlots", "--selected-name-room", lx)
    }
    var Ix = gx(11280);

    function cx(xx) {
      var px, gx, Zx, Px;
      let Ux = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : px => (0, kx.D)({
        ...xx,
        ...px
      });
      if (xx.shopMoved) {
        const px = (0, kx.L)({
            start: xx.slotsLeft,
            end: xx.slotsRight,
            width: xx.width,
            zoneRight: xx.zoneRight
          }),
          gx = xx.slotsLeft + px;
        return {
          overSlots: !0,
          shift: px,
          rise: Ux({
            overSlots: !0,
            left: gx,
            right: gx + xx.width,
            height: xx.height,
            besideBottom: xx.besideBottom
          })
        }
      }
      const bx = null !== (px = xx.endLift) && void 0 !== px ? px : 0,
        Fx = Math.min(null !== (gx = xx.roomWidth) && void 0 !== gx ? gx : xx.width, xx.width),
        fx = Math.min(null !== (Zx = xx.roomHeight) && void 0 !== Zx ? Zx : xx.height, xx.height),
        zx = bx > 0 || Fx !== xx.width || fx !== xx.height,
        sx = {
          overSlots: !1,
          left: xx.endRight - Fx,
          right: xx.endRight,
          height: fx,
          besideBottom: xx.endBottom,
          judge: zx
        },
        ax = function(xx, px, gx, Zx) {
          const Px = kx.c;
          return Yx(xx, px, gx, Zx, xx.touchKeys, Px, (xx => ({
            left: px.left - Px,
            top: xx - px.height - Px,
            right: px.right + Px,
            bottom: xx + Px
          })))
        }(xx, sx, Ux(sx), Ux);
      if (!zx) return {
        overSlots: !1,
        shift: 0,
        rise: vx(xx, dx(xx, sx, ax, Ux))
      };
      const wx = xx.endBottom - bx,
        Nx = null === ax ? wx : Math.min(wx, xx.rowTop - ax),
        lx = {
          overSlots: !1,
          left: xx.endRight - xx.width,
          right: xx.endRight,
          height: xx.height,
          besideBottom: Nx
        },
        Ix = Nx === wx ? Ux(lx) : null !== (Px = Ux(lx)) && void 0 !== Px ? Px : Math.ceil(xx.rowTop - Nx);
      return {
        overSlots: !1,
        shift: 0,
        rise: vx(xx, dx(xx, lx, Ix, Ux))
      }
    }

    function vx(xx, px) {
      return null === px ? null : Math.min(px, Math.max(0, Math.floor(xx.rowTop - xx.height)))
    }

    function dx(xx, px, gx, Zx) {
      var Px;
      const Ux = px.right - Math.max(xx.width, qx);
      return Yx(xx, px, gx, Zx, null !== (Px = xx.keyFaces) && void 0 !== Px ? Px : [], kx.g, (gx => ({
        left: Ux,
        top: gx - Math.max(xx.height, qx),
        right: px.right,
        bottom: gx
      })))
    }

    function Yx(xx, px, gx, Zx, Px, Ux, bx) {
      return (0, kx.G)(gx, Px, (gx => bx(null === gx ? px.besideBottom : xx.rowTop - gx)), (gx => {
        var Px;
        const bx = gx - Ux;
        return null !== (Px = Zx({
          ...px,
          besideBottom: bx,
          judge: !0
        })) && void 0 !== Px ? Px : Math.ceil(xx.rowTop - bx)
      }))
    }
    const qx = 36,
      hx = 6,
      nx = new WeakMap,
      ox = new WeakMap;

    function Lx(xx) {
      Tx(xx) && Tx(xx), (0, sx.f)(xx), (0, Ix.d)(xx), (0, kx.z)(xx), lx(xx)
    }

    function Tx(xx) {
      var px, gx, Zx;
      const Px = xx.documentElement.classList;
      if (!(0, kx.v)(Px) || Px.contains("HudMove-shop") && (null === (px = xx.defaultView) || void 0 === px || null === (gx = px.matchMedia) || void 0 === gx || !gx.call(px, zx.e).matches)) return !1;
      const Ux = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        bx = null === Ux || void 0 === Ux ? void 0 : Ux.parentElement,
        Fx = null === Ux || void 0 === Ux ? void 0 : Ux.closest(".BottomMiddleElements"),
        fx = null === Fx || void 0 === Fx ? void 0 : Fx.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Ux || !bx || !Fx || !fx || Fx.classList.contains("TouchInventoryOpen")) return !1;
      const sx = Ux.getBoundingClientRect(),
        ax = function(xx, px) {
          var gx;
          const Zx = px.querySelector(".BagKey");
          if (xx.documentElement.classList.contains("TouchHotbarHasBag") && Zx) {
            const xx = px.getBoundingClientRect(),
              gx = Zx.offsetHeight,
              Px = Math.max(0, Zx.getBoundingClientRect().height - gx);
            return gx > 0 ? {
              right: xx.right,
              bottom: xx.bottom - gx - hx,
              lift: Px
            } : null
          }
          const Px = xx.querySelector(".HotBarContainer.Touch .HotBarArrow.Next"),
            Ux = null === Px || void 0 === Px || null === (gx = Px.querySelector(":scope > .UiItemIcon")) || void 0 === gx ? void 0 : gx.getBoundingClientRect();
          return Px && Ux && Ux.height > 0 ? {
            right: Px.getBoundingClientRect().right,
            bottom: Ux.top - hx,
            lift: 0
          } : null
        }(xx, bx);
      if (0 === sx.width || null === ax) return !1;
      const wx = fx.getBoundingClientRect(),
        Nx = bx.getBoundingClientRect().top,
        lx = nx.get(Fx),
        Ix = (0, kx.A)(Fx),
        vx = cx({
          slotsLeft: wx.left,
          slotsRight: wx.right,
          width: sx.width,
          height: sx.height,
          roomWidth: Ux.offsetWidth || sx.width,
          roomHeight: Ux.offsetHeight || sx.height,
          zoneRight: (0, kx.s)(xx),
          rowTop: Nx,
          besideBottom: (0, kx.p)(Fx, Nx),
          obstacles: [],
          endRight: ax.right,
          endBottom: ax.bottom,
          endLift: ax.lift,
          touchKeys: Bx(xx),
          keyFaces: Cx(xx),
          shopMoved: Px.contains("HudMove-shop")
        }, (xx => {
          var px;
          const {
            overSlots: gx,
            judge: Zx = !1
          } = xx, Px = Math.round(xx.left - wx.left);
          return (0, kx.u)(ox, Fx, {
            ...xx,
            rowTop: Nx,
            obstacles: Ix
          }, `${gx?`slots ${Px}`:`end ${Math.round(ax.bottom-xx.besideBottom)}`}:${Math.round(xx.right-xx.left)}x${Math.round(xx.height)}`, !Zx && (null !== (px = null === lx || void 0 === lx ? void 0 : lx.overSlots) && void 0 !== px && px) === gx && (!gx || (null === lx || void 0 === lx ? void 0 : lx.shift) === Px))
        }));
      nx.set(Fx, vx), (null === lx || void 0 === lx ? void 0 : lx.overSlots) !== vx.overSlots && Fx.classList.toggle("ShopOverSlots", vx.overSlots);
      return (0, kx.H)(Fx, lx, vx, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (Zx = null === lx || void 0 === lx ? void 0 : lx.overSlots) && void 0 !== Zx && Zx) !== vx.overSlots
    }

    function Cx(xx) {
      return Array.from(xx.querySelectorAll(Hx)).flatMap((xx => {
        const px = xx.firstElementChild ? (0, Fx.d)(xx) : null;
        return px && px.right > px.left && px.bottom > px.top ? [px] : []
      }))
    }
    const Hx = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function Bx(xx) {
      return Array.from(xx.querySelectorAll(Hx)).flatMap((xx => {
        const px = xx.getBoundingClientRect();
        return px.width > 0 && px.height > 0 ? [(0, Ux.e)(px)] : []
      }))
    }

    function ex(xx, px, gx) {
      (0, Zx.useLayoutEffect)((() => {
        var px;
        const Zx = null === (px = xx.current) || void 0 === px ? void 0 : px.closest(".BottomMiddleElements");
        if (!Zx || gx) return;
        const Ux = new ResizeObserver((() => {
          Nx(!1)
        }));
        let Fx = "";
        const zx = new MutationObserver((xx => {
            const px = (0, Ix.e)(xx[0].target);
            px !== Fx && (Fx = px, Nx(!1))
          })),
          sx = () => {
            Ux.disconnect(), zx.disconnect();
            const xx = document.querySelector(".JoystickZone"),
              px = null === xx || void 0 === xx ? void 0 : xx.querySelector(".Joystick");
            px && (Fx = (0, Ix.e)(px), zx.observe(px, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const gx of [xx, document.querySelector(".BottomRightElements"), Zx, Zx.querySelector(".HotBarGameItemsContainer"), ...(0, kx.A)(Zx), ...Zx.querySelectorAll(kx.k)]) gx && Ux.observe(gx)
          };
        let ax = null,
          wx = !1;
        const Nx = xx => {
            wx ||= xx, ax ??= requestAnimationFrame((() => {
              ax = null, wx && (wx = !1, sx()), Lx(document)
            }))
          },
          lx = new MutationObserver((() => {
            Nx(!0)
          }));
        lx.observe(Zx, {
          childList: !0
        });
        for (const xx of (0, kx.B)(Zx)) lx.observe(xx, {
          childList: !0,
          subtree: !0
        });
        Lx(document), sx();
        const cx = () => {
            Nx(!0)
          },
          vx = [(0, Px.n)(bx.h, cx), (0, Px.n)(fx.e, cx)],
          dx = new MutationObserver((() => {
            Nx(!1)
          }));
        return xx.current && dx.observe(xx.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          dx.disconnect(), null !== ax && cancelAnimationFrame(ax), Ux.disconnect(), zx.disconnect(), lx.disconnect();
          for (const xx of vx) xx()
        }
      }), [xx, px, gx])
    }
  },
  11280: (xx, px, gx) => {
    gx.d(px, {
      d: () => lx,
      e: () => Nx
    });
    var Zx = gx(11245),
      Px = gx(11270),
      Ux = gx(11273),
      bx = gx(5970);
    const Fx = 36;

    function fx(xx, px, gx, Ux) {
      var bx, Fx;
      let fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Px.c;
      if (!px) return {
        x: 0,
        y: 0
      };
      const zx = {
        left: px.left - fx,
        top: px.top - fx,
        right: px.right + fx,
        bottom: px.bottom + fx
      };
      if (!(0, Zx.j)(xx, zx, 0)) return {
        x: 0,
        y: 0
      };
      const kx = [{
          x: 0,
          y: zx.top - xx.bottom
        }, {
          x: 0,
          y: zx.bottom - xx.top
        }, {
          x: zx.left - xx.right,
          y: 0
        }, {
          x: zx.right - xx.left,
          y: 0
        }].sort(((xx, px) => Math.abs(xx.x) + Math.abs(xx.y) - (Math.abs(px.x) + Math.abs(px.y)))),
        sx = px => ({
          left: xx.left + px.x,
          top: xx.top + px.y,
          right: xx.right + px.x,
          bottom: xx.bottom + px.y
        }),
        ax = xx => {
          const px = sx(xx);
          return px.left >= gx.left && px.top >= gx.top && px.right <= gx.right && px.bottom <= gx.bottom
        },
        wx = null !== (bx = null !== (Fx = kx.find((xx => ax(xx) && (xx => !Ux.some((px => (0, Zx.j)(sx(xx), px, 0))))(xx)))) && void 0 !== Fx ? Fx : kx.find(ax)) && void 0 !== bx ? bx : kx[0];
      return {
        x: Math.round(wx.x),
        y: Math.round(wx.y)
      }
    }

    function zx(xx, px, gx, Ux) {
      let bx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Px.c;
      if (!px || !(0, Zx.j)(xx, {
          left: px.left - bx,
          top: px.top - bx,
          right: px.right + bx,
          bottom: px.bottom + bx
        }, 0)) return {
        x: 0,
        y: 0
      };
      const Fx = (0, Px.G)(Math.floor(px.top - bx - xx.bottom), Ux, (px => ({
        left: xx.left,
        top: xx.top + px,
        right: xx.right,
        bottom: xx.bottom + px
      })), (px => Math.floor(px - bx - xx.bottom)));
      return xx.top + Fx >= gx.top ? {
        x: 0,
        y: Fx
      } : {
        x: 0,
        y: 0
      }
    }
    const kx = new WeakMap,
      sx = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function ax(xx, px) {
      var gx;
      const Zx = `${px.x},${px.y}`;
      if ((null !== (gx = kx.get(xx)) && void 0 !== gx ? gx : "0,0") !== Zx) {
        kx.set(xx, Zx);
        for (const [gx, Px] of [
            [sx[0], 0 === px.x ? "" : `${px.x}px`],
            [sx[1], 0 === px.y ? "" : `${px.y}px`],
            [sx[2], "0,0" === Zx ? "" : "1"]
          ]) "" === Px ? xx.style.removeProperty(gx) : xx.style.setProperty(gx, Px)
      }
    }
    const wx = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".HotBarContainer.Touch .HotBarArrow", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function Nx(xx) {
      const {
        classList: px,
        style: gx
      } = xx, Zx = px.contains("Resting") || px.contains("AutorunHome");
      return [px.contains("Resting"), Zx, gx.display, gx.width, Zx ? gx.transform : "" !== gx.transform].join("|")
    }

    function lx(xx) {
      var px;
      const gx = xx.documentElement.classList,
        Zx = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        kx = null === Zx || void 0 === Zx ? void 0 : Zx.closest(".BottomMiddleElements"),
        sx = null !== kx && void 0 !== kx ? kx : xx.querySelector(".BottomMiddleElements"),
        Nx = xx.defaultView,
        lx = (0, Px.v)(gx) && !gx.contains("HudMove-shop");
      if (!Zx || !kx || !Nx || !gx.contains("TouchHotbar") || !lx && (!gx.contains("TouchHotbarKeysAbove") || !0 !== (null === (px = Nx.matchMedia) || void 0 === px ? void 0 : px.call(Nx, Ux.e).matches)) || "hidden" === getComputedStyle(Zx).visibility) return void(sx && ax(sx, {
        x: 0,
        y: 0
      }));
      if (Zx.closest(".InventoryOpen") || xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Ix = function(xx, px) {
        const gx = xx.querySelector(".JoystickZone .Joystick"),
          Zx = null === gx || void 0 === gx ? void 0 : gx.closest(".JoystickZone");
        if (!gx || !Zx) return null;
        const Px = gx.classList.contains("Resting"),
          Ux = Px && xx.documentElement.classList.contains(bx.d),
          Fx = function(xx) {
            let {
              resting: px,
              shown: gx,
              placed: Zx
            } = xx;
            return px ? gx ? "drawn" : "none" : gx ? Zx ? "hold" : "drawn" : "placeholder"
          }({
            resting: Px || gx.classList.contains("AutorunHome"),
            shown: !Ux && "none" !== px.getComputedStyle(gx).display,
            placed: "" !== gx.style.transform
          });
        if ("hold" === Fx || "none" === Fx) return "hold" === Fx ? "hold" : null;
        const fx = Zx.getBoundingClientRect();
        if (0 === fx.width || 0 === fx.height) return null;
        const zx = "drawn" === Fx && (Px || gx.classList.contains("AutorunHome")) ? function(xx, px) {
          const gx = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(xx.style.transform),
            Zx = parseFloat(xx.style.width);
          if (!gx || !(Zx > 0)) return null;
          const Px = px.left + Number(gx[1]),
            Ux = px.top + Number(gx[2]);
          return {
            left: Px,
            top: Ux,
            right: Px + Zx,
            bottom: Ux + Zx
          }
        }(gx, fx) : null;
        if (zx) return zx;
        if ("drawn" === Fx) {
          var kx;
          const xx = (null !== (kx = gx.querySelector(".JoystickBase")) && void 0 !== kx ? kx : gx).getBoundingClientRect();
          return xx.width > 0 ? {
            left: xx.left,
            top: xx.top,
            right: xx.right,
            bottom: xx.bottom
          } : null
        }
        const sx = parseFloat(gx.style.width);
        if (!(sx > 0)) return null;
        const ax = fx.left + .15 * px.innerWidth,
          wx = fx.top + .5 * px.innerHeight;
        return {
          left: ax,
          top: wx,
          right: ax + sx,
          bottom: wx + sx
        }
      }(xx, Nx);
      if ("hold" === Ix) return;
      ax(kx, {
        x: 0,
        y: 0
      });
      const cx = Zx.getBoundingClientRect();
      if (0 === cx.width) return;
      const vx = {
          left: Math.min(cx.left, cx.right - Fx),
          top: Math.min(cx.top, cx.bottom - Fx),
          right: cx.right,
          bottom: cx.bottom
        },
        dx = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        Yx = dx && "hidden" !== getComputedStyle(dx).visibility ? dx.getBoundingClientRect() : null,
        qx = Yx && Yx.width > 0 && Yx.height > 0 ? [{
          left: Yx.left,
          top: Math.min(Yx.top, Yx.bottom - Fx),
          right: Math.max(Yx.right, Yx.left + Fx),
          bottom: Yx.bottom
        }] : [],
        hx = lx ? (0, Px.A)(kx) : [],
        nx = qx.concat(Array.from(xx.querySelectorAll(wx)).concat(hx).flatMap((xx => {
          const px = xx.getBoundingClientRect();
          return px.width > 0 && px.height > 0 ? [{
            left: px.left,
            top: px.top,
            right: px.right,
            bottom: px.bottom
          }] : []
        })));
      ax(kx, (lx ? zx : fx)(vx, Ix, {
        left: 0,
        top: 0,
        right: Nx.innerWidth,
        bottom: Nx.innerHeight
      }, nx))
    }
  },
  11264: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      e: () => sx,
      g: () => lx
    });
    var Zx = gx(74),
      Px = gx(32),
      Ux = gx(11245),
      bx = gx(3995),
      Fx = gx(11252),
      fx = gx(11248),
      zx = gx(5451);

    function kx(xx) {
      const px = xx.getBoundingClientRect();
      return px.width > 0 && px.height > 0 ? (0, Ux.e)(px) : null
    }

    function sx(xx) {
      if (xx.classList.contains("TouchInventoryKey") && xx.classList.contains("Hidden")) return null;
      const px = xx.ownerDocument.documentElement.classList,
        gx = xx.classList.contains("ShopKey") ? "HudHide-shop" : xx.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== gx && (px.contains(gx) || px.contains("HudHide-inventory")) ? null : kx(xx)
    }

    function ax(xx) {
      const px = kx(xx),
        gx = xx.firstElementChild;
      if (null === px) return null;
      const {
        x: Zx,
        y: Px
      } = (0, Ux.b)(px), bx = gx.offsetWidth / 2, Fx = gx.offsetHeight / 2;
      return {
        left: Zx - bx,
        top: Px - Fx,
        right: Zx + bx,
        bottom: Px + Fx
      }
    }
    const wx = `.TouchInventoryKey, .TouchSprintKey, ${bx.e}`;

    function Nx(xx, px) {
      const gx = px.map((px => {
        const gx = xx.ownerDocument.createElement("div");
        return gx.className = `TouchSlotProbe TouchSlot${px}`, {
          slot: px,
          probe: gx
        }
      }));
      xx.append(...gx.map((xx => {
        let {
          probe: px
        } = xx;
        return px
      })));
      try {
        const Zx = gx.map((xx => {
          let {
            slot: px,
            probe: gx
          } = xx;
          return {
            slot: px,
            face: kx(gx)
          }
        }));
        if (Zx.every((xx => {
            let {
              face: px
            } = xx;
            return null === px
          }))) return null;
        const Px = [...xx.querySelectorAll(":scope > .TouchKeyHit")].filter((xx => xx.classList.contains("BoostKey") || !px.some((px => xx.classList.contains(`TouchSlot${px}`))))).map(ax),
          bx = [...xx.ownerDocument.querySelectorAll(wx)].map(sx);
        return function(xx, px) {
          const gx = [...px],
            Zx = [],
            Px = [];
          for (const {
              face: Fx,
              slot: zx
            }
            of xx) null !== Fx && (gx.some((xx => (0, Ux.j)(Fx, xx, fx.d))) ? Px.push(zx) : (Zx.push(zx), gx.push(Fx)));
          const bx = [...Zx, ...Px];
          return xx.map((xx => {
            let {
              slot: px,
              face: gx
            } = xx;
            return null === gx ? px : bx.shift()
          }))
        }(Zx, [...Px, ...bx].filter((xx => null !== xx)))
      } finally {
        for (const {
            probe: xx
          }
          of gx) xx.remove()
      }
    }

    function lx(xx, px) {
      const [gx, Ux] = (0, Zx.useState)((() => (0, Fx.k)(xx)));
      return (0, Zx.useLayoutEffect)((() => {
        var gx;
        const Zx = px.current;
        if (!Zx) return;
        const fx = (0, Fx.k)(xx),
          kx = () => {
            const xx = Nx(Zx, fx);
            Ux((px => {
              const gx = null !== xx && void 0 !== xx ? xx : px.length === fx.length ? px : fx;
              return gx.join() === px.join() ? px : gx
            }))
          };
        kx(), window.addEventListener("resize", kx);
        const sx = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(kx);
        null === sx || void 0 === sx || sx.observe(null !== (gx = Zx.closest(".BottomRightElements")) && void 0 !== gx ? gx : Zx);
        const ax = [(0, Px.n)(bx.h, kx), (0, Px.n)(zx.e, kx), (0, Px.n)(bx.t, kx)];
        return () => {
          window.removeEventListener("resize", kx), null === sx || void 0 === sx || sx.disconnect();
          for (const xx of ax) xx()
        }
      }), [xx, px]), gx.length === (0, Fx.k)(xx).length ? gx : (0, Fx.k)(xx)
    }
  },
  11245: (xx, px, gx) => {
    gx.d(px, {
      A: () => Nx,
      C: () => Ux,
      b: () => Px,
      c: () => Fx,
      e: () => Zx,
      i: () => lx,
      j: () => wx,
      n: () => kx,
      p: () => bx,
      q: () => Ix,
      r: () => sx,
      u: () => fx,
      v: () => ax,
      y: () => zx
    });
    const Zx = xx => ({
      left: xx.left,
      top: xx.top,
      right: xx.right,
      bottom: xx.bottom
    });

    function Px(xx) {
      return {
        x: (xx.left + xx.right) / 2,
        y: (xx.top + xx.bottom) / 2
      }
    }

    function Ux(xx) {
      return 0 === xx.length ? null : xx.reduce(((xx, px) => ({
        left: Math.min(xx.left, px.left),
        top: Math.min(xx.top, px.top),
        right: Math.max(xx.right, px.right),
        bottom: Math.max(xx.bottom, px.bottom)
      })))
    }

    function bx(xx, px) {
      const gx = Math.max(0, (px - (xx.right - xx.left)) / 2),
        Zx = Math.max(0, (px - (xx.bottom - xx.top)) / 2);
      return {
        left: xx.left - gx,
        top: xx.top - Zx,
        right: xx.right + gx,
        bottom: xx.bottom + Zx
      }
    }

    function Fx(xx, px) {
      return px.x >= xx.left && px.x <= xx.right && px.y >= xx.top && px.y <= xx.bottom
    }

    function fx(xx, px, gx) {
      let Zx = null,
        Ux = 1 / 0;
      for (const {
          id: Px,
          box: bx
        }
        of px) {
        const px = (bx.right - bx.left) * (bx.bottom - bx.top);
        Fx(bx, xx) && px < Ux && (Ux = px, Zx = Px)
      }
      if (null !== Zx) return Zx;
      let fx = 1 / 0;
      for (const {
          id: zx,
          box: kx
        }
        of px) {
        if (!Fx(bx(kx, gx), xx)) continue;
        const px = Px(kx),
          Ux = Math.hypot(xx.x - px.x, xx.y - px.y);
        Ux < fx && (fx = Ux, Zx = zx)
      }
      return Zx
    }

    function zx(xx, px, gx) {
      return {
        left: gx.left,
        top: gx.top,
        right: xx - gx.right,
        bottom: px - gx.bottom
      }
    }

    function kx(xx, px, gx, Zx) {
      const Px = (xx, px, gx) => Math.max(Math.min(px, 0), Math.min(Math.max(gx, 0), xx));
      return {
        x: Px(px, Zx.left - xx.left, Zx.right - xx.right),
        y: Px(gx, Zx.top - xx.top, Zx.bottom - xx.bottom)
      }
    }

    function sx(xx, px, gx, Zx, Px) {
      const Ux = xx.dx * Zx + px,
        bx = xx.dy * Px + gx,
        Fx = xx => Math.max(-1, Math.min(1, xx));
      return {
        dx: Fx(Ux / Zx),
        dy: Fx(bx / Px)
      }
    }

    function ax(xx, px, gx, Zx) {
      return px <= 0 || gx <= 0 ? 1 : Math.max(.05, Math.min(1, xx / px, Zx / gx))
    }

    function wx(xx, px, gx) {
      return Math.min(xx.right, px.right) - Math.max(xx.left, px.left) > gx && Math.min(xx.bottom, px.bottom) - Math.max(xx.top, px.top) > gx
    }

    function Nx(xx, px) {
      const gx = (xx, px, gx, Zx) => px - xx > Zx - gx ? gx - xx > px - Zx ? Zx - px : gx - xx : xx < gx ? gx - xx : px > Zx ? Zx - px : 0;
      return {
        x: gx(xx.left, xx.right, px.left, px.right),
        y: gx(xx.top, xx.bottom, px.top, px.bottom)
      }
    }

    function lx(xx, px, gx) {
      return wx(xx, {
        left: 0,
        top: 0,
        right: px,
        bottom: gx
      }, 0)
    }

    function Ix(xx, px) {
      let {
        avoid: gx = null,
        bounds: Zx = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Px = 0, Ux = 1 / 0;
      return xx.forEach(((xx, bx) => {
        const Fx = px.filter((px => wx(xx, px, 0))).length,
          fx = null !== Zx && (xx.left < Zx.left || xx.top < Zx.top || xx.right > Zx.right || xx.bottom > Zx.bottom),
          zx = Fx + (gx && wx(xx, gx, 0) ? 1e3 : 0) + (fx ? 1e6 : 0);
        zx < Ux && (Px = bx, Ux = zx)
      })), Px
    }
  },
  11240: (xx, px, gx) => {
    gx.d(px, {
      A: () => qx,
      B: () => zx,
      F: () => wx,
      J: () => ax,
      N: () => sx,
      c: () => Fx,
      f: () => Yx,
      i: () => dx,
      j: () => vx,
      n: () => fx,
      r: () => Nx,
      v: () => kx,
      y: () => hx
    });
    var Zx = gx(11245),
      Px = gx(3929);
    const Ux = {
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
        ...Object.fromEntries(Px.H.map((xx => [xx, "menu"])))
      },
      bx = xx => Px.y.filter((px => Ux[px] === xx)),
      Fx = new Set(bx("cluster")),
      fx = new Set(bx("inventory")),
      zx = xx => "inventory" === xx || fx.has(xx),
      kx = xx => {
        const px = Ux[xx];
        return void 0 === px ? [] : [px, ...kx(px)]
      },
      sx = xx => [xx, ...kx(xx)],
      ax = (xx, px, gx) => "bag" === xx && px ? gx("inventory") ? ["inventory"] : gx("shop") ? [xx, "shop"] : [xx] : [xx],
      wx = (xx, px, gx, Px) => {
        const Ux = xx => {
          const Ux = px[xx],
            {
              x: bx,
              y: Fx
            } = Ux && Px(xx) ? (0, Zx.A)(Ux, gx) : {
              x: 0,
              y: 0
            };
          return Ux && {
            left: Ux.left + bx,
            top: Ux.top + Fx,
            right: Ux.right + bx,
            bottom: Ux.bottom + Fx
          }
        };
        return xx.flatMap((xx => {
          const bx = px[xx];
          if ("inventory" !== xx || !bx || bx.right - bx.left <= gx.right - gx.left && bx.bottom - bx.top <= gx.bottom - gx.top) return [xx];
          const [Fx, fx] = [Ux("shop"), Ux("bag")];
          return Fx && fx && !(0, Zx.j)(Fx, fx, 0) ? ["shop", "bag"].filter(Px) : [xx]
        }))
      },
      Nx = new Map([
        ["cluster", Fx],
        ["inventory", fx]
      ]),
      lx = ["cluster"],
      Ix = [...lx, ...Px.y.filter((xx => !lx.includes(xx) && !Ux[xx]))],
      cx = xx => [xx, ...bx(xx).flatMap(cx)],
      vx = Ix.flatMap(cx).map((xx => ({
        id: xx,
        label: `hudLayout:${xx}`,
        ...Px.x[xx],
        parent: Ux[xx]
      }))),
      dx = Object.fromEntries(vx.map((xx => [xx.id, xx]))),
      Yx = "data-hud-el";

    function qx(xx, px, gx, Zx) {
      const Px = gx(function(xx, px) {
          return "attack" !== xx || px ? dx[xx].label : "hudLayout:attackContext"
        }(xx, px)),
        Ux = Zx[xx];
      return Ux ? gx("hudLayout:slotWithKey", {
        slot: Px,
        key: Ux
      }) : Px
    }

    function hx(xx, px, gx, Zx) {
      return xx.map((xx => qx(xx, px, gx, Zx))).join(", ")
    }
  },
  11252: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      e: () => Ux,
      g: () => Px,
      k: () => bx,
      l: () => ax,
      p: () => zx,
      r: () => sx,
      t: () => kx,
      w: () => fx
    });
    var Zx = gx(3929);
    const Px = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Ux = {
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

    function bx(xx) {
      return xx ? ["X"] : ["P", "X"]
    }
    const Fx = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: Zx.H,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function fx(xx, px, gx) {
      const Zx = xx.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Zx) return Fx;
      const Ux = {},
        bx = {};
      for (const Fx of Px) {
        const xx = Zx.querySelector(`.TouchSlot${Fx} > .TouchKey`);
        if (xx) {
          var fx, zx;
          Ux[Fx] = xx.cloneNode(!0);
          const px = (null !== (fx = null === (zx = xx.querySelector(".TouchKeyLabel")) || void 0 === zx ? void 0 : zx.textContent) && void 0 !== fx ? fx : "").split(/\s+/).filter((xx => !/[\d\xd7]/.test(xx))).join(" ");
          px && (bx[Fx] = px)
        }
      }
      const kx = px => {
          const gx = xx.querySelector(`.InGameUi ${px}`);
          return null !== gx && !gx.classList.contains("Hidden")
        },
        sx = [...xx.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((xx => xx.cloneNode(!0)));
      return {
        faces: Object.keys(Ux).length > 0 ? Ux : null,
        names: bx,
        shop: kx(".TouchInventoryKey.ShopKey"),
        bag: kx(".TouchInventoryKey.BagKey"),
        sprint: kx(".TouchSprintHit"),
        items: sx.length > 0 ? sx : null,
        rowIcons: px,
        pinnedIcons: gx
      }
    }

    function zx(xx, px) {
      const {
        faces: gx
      } = xx;
      return null === gx || Px.some((xx => Ux[xx] === px && void 0 !== gx[xx]))
    }

    function kx(xx, px) {
      const gx = {};
      for (const Zx of [...bx(px), "G"]) {
        const px = xx.names[Zx];
        px && (gx[Ux[Zx]] = px)
      }
      return gx
    }

    function sx(xx, px) {
      const {
        faces: gx
      } = xx;
      if (null === gx) return [];
      const Zx = new Set(Object.keys(gx).map((xx => Ux[xx])));
      return bx(px).filter((xx => !Zx.has(Ux[xx])))
    }

    function ax(xx, px) {
      xx.replaceChildren(...[...px.childNodes].map((xx => xx.cloneNode(!0))))
    }
  },
  11248: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      e: () => kx
    });
    var Zx = gx(11245),
      Px = gx(11240),
      Ux = gx(3929),
      bx = gx(3985);
    const Fx = 2,
      fx = new Set(["effects"]),
      zx = (xx, px, gx) => {
        const Zx = (0, Px.v)(px).includes(xx) ? xx : (0, Px.v)(xx).includes(px) ? px : null;
        if (null === Zx || "joystick" === Zx || "chat" === Zx) return !1;
        const Fx = Zx === xx ? px : xx;
        if ("menu" === Zx) return (0, bx.A)(Fx, gx.hudElements[Fx]);
        if ("hotbar" !== Zx || !(0, Px.B)(Fx)) return !0;
        if ((0, Ux.N)(gx.hudElements[Fx]) || (0, Ux.N)(gx.hudElements.inventory)) return !1;
        return !(gx.hudLocked.includes(Fx) || gx.hudLocked.includes("inventory")) || (0, Ux.M)(gx.hudElements.hotbar)
      };

    function kx(xx, px, gx, kx) {
      const sx = xx => (0, Px.N)(xx).some((xx => (0, Ux.t)(gx.hudElements, xx) || (0, bx.y)(xx, gx, kx)));
      if (sx(xx) || fx.has(xx)) return [];
      const ax = xx => {
          var px, Zx;
          return "shop" === xx && 1 !== (null !== (px = null === (Zx = gx.hudElements.bag) || void 0 === Zx ? void 0 : Zx[2]) && void 0 !== px ? px : 1) || (0, Px.N)(xx).some((xx => void 0 !== gx.hudElements[xx]))
        },
        wx = Px.r.get(xx),
        Nx = px.filter((px => {
          let {
            id: gx
          } = px;
          return wx ? wx.has(gx) && !sx(gx) : gx === xx
        })),
        lx = new Set;
      for (const Px of px) Px.id === xx || null !== wx && void 0 !== wx && wx.has(Px.id) || lx.has(Px.id) || sx(Px.id) || fx.has(Px.id) || Nx.some((xx => {
        let {
          id: px,
          box: Ux
        } = xx;
        return !zx(px, Px.id, gx) && (ax(px) || ax(Px.id)) && (0, Zx.j)(Ux, Px.box, Fx)
      })) && lx.add(Px.id);
      return [...lx]
    }
  },
  11011: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      c: () => Zx
    });
    const Zx = "controllerOpenKeyboard",
      Px = "controllerKeyboardVisible"
  },
  11133: (xx, px, gx) => {
    gx.d(px, {
      d: () => cx,
      h: () => qx,
      k: () => Yx,
      l: () => dx,
      p: () => hx,
      s: () => nx
    });
    var Zx = gx(488),
      Px = gx(74),
      Ux = gx(1764),
      bx = gx(1429),
      Fx = gx(32),
      fx = gx(47),
      zx = gx(11131);
    const kx = "quickChatPhrases",
      sx = "quickChatCustomPhrasesChanged",
      ax = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      wx = xx => {
        if ("string" !== typeof xx) return null;
        const px = xx.trim().slice(0, Zx.xd).trim();
        return "" === px || px.startsWith("/") ? null : px
      },
      Nx = xx => {
        const px = {};
        if (!Array.isArray(xx)) return px;
        for (const gx of xx) {
          if (!Array.isArray(gx)) continue;
          const xx = zx.e.find((xx => ax[xx] === gx[0])),
            Zx = wx(gx[1]);
          void 0 !== xx && null !== Zx && (px[xx] = Zx)
        }
        return px
      };
    let lx = Nx(fx.e.getItem(kx));
    const Ix = () => {
      lx = Nx(fx.e.getItem(kx))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (xx => {
      xx.key !== fx.e.userKeyToStorageKey(kx) && null !== xx.key || (Ix(), Fx.m.Ak(sx, lx))
    }));
    const cx = () => lx,
      vx = xx => {
        lx = xx;
        const px = (xx => zx.e.flatMap((px => {
          const gx = xx[px];
          return void 0 === gx ? [] : [
            [ax[px], gx]
          ]
        })))(xx);
        0 === px.length ? fx.e.removeItem(kx) : fx.e.setItem(kx, px), Fx.m.Ak(sx, xx)
      },
      dx = (xx, px, gx) => {
        const Zx = wx(px),
          Px = {
            ...lx
          };
        null === Zx || Zx === gx ? delete Px[xx] : Px[xx] = Zx, Px[xx] !== lx[xx] && vx(Px)
      },
      Yx = xx => {
        if (void 0 !== lx[xx]) {
          const px = {
            ...lx
          };
          delete px[xx], vx(px)
        }
      },
      qx = () => {
        Object.keys(lx).length > 0 && vx({})
      },
      hx = () => (0, Ux.h)(sx, lx),
      nx = () => {
        const {
          t: xx
        } = (0, bx.D)(), px = hx();
        return (0, Px.useMemo)((() => zx.e.map((gx => {
          var Zx;
          return null !== (Zx = px[gx]) && void 0 !== Zx ? Zx : xx(gx)
        }))), [xx, px])
      }
  },
  11131: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      e: () => Zx,
      g: () => Px
    });
    const Zx = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Px = new class {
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
      Ux = (xx, px, gx) => {
        if (!xx.startsWith("/")) return [];
        const Zx = [];
        for (let Px = px.length - 1; Px >= 0 && Zx.length < gx; Px--) {
          const gx = px[Px].trim();
          gx.startsWith(xx) && gx !== xx && !Zx.includes(gx) && Zx.push(gx)
        }
        return Zx
      }
  },
  11229: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      e: () => fx
    });
    var Zx = gx(24),
      Px = gx(1626),
      Ux = gx(110);
    const bx = {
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

    function Fx() {
      return (0, Ux.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fx = new class {
      constructor(xx) {
        this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(xx, px) {
        var gx;
        if (!this.deps.enabled()) return;
        const Zx = bx[xx],
          Px = null !== px && void 0 !== px ? px : Zx.pattern;
        if (null === Px) return void console.warn("No vibration pattern for", xx);
        const Ux = this.deps.now();
        Ux - this.lastAnyAt < 40 && Zx.priority < this.playingPriority || Ux - (null !== (gx = this.lastAt.get(xx)) && void 0 !== gx ? gx : -1 / 0) < Zx.minGapMs || Ux < this.playingUntil && Zx.priority < this.playingPriority || (this.lastAt.set(xx, Ux), this.lastAnyAt = Ux, this.playingUntil = Ux + Px.reduce(((xx, px) => xx + px), 0), this.playingPriority = Zx.priority, this.deps.vibrate(Px))
      }
    }({
      vibrate: xx => {
        navigator.vibrate([...xx])
      },
      now: () => performance.now(),
      enabled: () => Fx() && Zx.e.get("isTouchScreen") && Zx.e.get("clientEscMenuOptions").vibration && !(0, Px.d)()
    })
  },
  11221: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => bx,
      g: () => Fx,
      j: () => fx
    });
    var Zx = gx(32);
    const Px = "touchSprintChanged";
    let Ux = !0;

    function bx() {
      return Ux
    }

    function Fx(xx) {
      xx !== Ux && (Ux = xx, Zx.m.Ak(Px, xx))
    }

    function fx(xx, px) {
      return null !== xx && null !== px && xx > px
    }
  },
  11123: (xx, px, gx) => {
    function Zx(xx, px) {
      return !xx.hidden && (px || !xx.isRewardedAd)
    }

    function Px(xx) {
      return "object" === typeof xx ? xx.option : xx
    }

    function Ux(xx, px) {
      var gx;
      if ("dropdown" === (null === (gx = xx.userInput) || void 0 === gx ? void 0 : gx.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
        for (const gx of xx.userInput.dropdownOptions)
          if (Px(gx) === px) return "object" === typeof gx ? gx.cost : xx.cost;
        console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", px)
      }
      return xx.cost
    }

    function bx(xx, px, gx) {
      var Zx;
      const Px = null !== (Zx = gx.excludedPlayers) && void 0 !== Zx ? Zx : [px];
      return xx.filter((xx => !Px.includes(xx)))
    }
    gx.d(px, {
      e: () => Ux,
      i: () => Px,
      l: () => bx,
      m: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);