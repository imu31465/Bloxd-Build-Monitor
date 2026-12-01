export const id = 76;
export const ids = [76, 185];
export const modules = {
  39046: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Nx,
      d: () => Ax,
      f: () => ix,
      h: () => ox
    });
    var rx = Ox(35970),
      Kx = Ox(3663),
      hx = Ox(3667),
      cx = Ox(10186),
      Jx = Ox(1770),
      tx = Ox(64),
      Sx = Ox(83),
      Dx = Ox(1484);

    function ox() {
      var xx;
      return (0, Jx.i)(Kx.c, (0, Kx.x)()), (0, Dx.jsx)(Dx.Fragment, {
        children: null === (xx = (0, Kx.x)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function ix(xx) {
      var Hx;
      let {
        show: Ox
      } = xx;
      (0, Jx.i)(Kx.c, (0, Kx.x)());
      const Sx = null === (Hx = (0, Kx.x)()) || void 0 === Hx ? void 0 : Hx.menu;
      return (0, tx.useEffect)((() => {
        var xx;
        Ox || (null === Sx || void 0 === Sx || null === (xx = Sx.onClose) || void 0 === xx || xx.call(Sx), (0, hx.t)())
      }), [Ox, Sx]), (0, tx.useEffect)((() => Ox ? (0, cx.f)(hx.y, hx.h) : void 0), [Ox]), (0, Dx.jsx)(rx.d, {
        showing: Ox,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sx || void 0 === Sx ? void 0 : Sx.content
      })
    }
    const Xx = new Map,
      Ix = new Set;

    function jx(xx, Hx) {
      Hx ? Xx.set(xx, Hx) : Xx.delete(xx);
      for (const Ox of Ix) Ox()
    }

    function Nx(xx) {
      let {
        placement: Hx = "bottom"
      } = xx;
      const Ox = (0, tx.useRef)(null);
      return (0, tx.useLayoutEffect)((() => {
        const xx = Ox.current;
        return jx(Hx, xx), () => {
          Xx.get(Hx) === xx && jx(Hx, null)
        }
      }), [Hx]), (0, Dx.jsx)("div", {
        ref: Ox,
        id: `clientGameHud-${Hx}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ax(xx) {
      let {
        children: Hx,
        placement: Ox = "bottom"
      } = xx;
      const [rx, Kx] = (0, tx.useState)((() => {
        var xx;
        return null !== (xx = Xx.get(Ox)) && void 0 !== xx ? xx : null
      }));
      return (0, tx.useEffect)((() => {
        const xx = () => {
          var xx;
          Kx(null !== (xx = Xx.get(Ox)) && void 0 !== xx ? xx : null)
        };
        return Ix.add(xx), xx(), () => {
          Ix.delete(xx)
        }
      }), [Ox]), rx ? (0, Sx.createPortal)(Hx, rx) : null
    }
  },
  39065: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => jx,
      d: () => zx
    });
    Ox(35929);
    var rx = Ox(64),
      Kx = Ox(1770),
      hx = Ox(2318),
      cx = Ox(2355),
      Jx = Ox(17),
      tx = Ox(3633),
      Sx = Ox(39067),
      Dx = Ox(39073),
      ox = Ox(35912),
      ix = Ox(35926),
      Xx = Ox(35942),
      Ix = Ox(1484);
    const jx = (0, rx.memo)((function() {
      var xx;
      const {
        isTouchScreen: Hx,
        clientEscMenuOptions: Ox,
        scriptedCameraFacing: hx,
        crosshairShownOverride: jx,
        crosshairGameView: Ax
      } = (0, Jx.k)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), fx = (0, tx.k)("gunshotOrigin"), Tx = (0, rx.useRef)(null), ax = (0, rx.useRef)(!1), [Px, Wx] = (0, rx.useState)(Nx);
      (0, Kx.e)("cameraZoomSet", Wx), (0, rx.useEffect)((() => {
        Wx(Nx())
      }), []);
      const Yx = (0, cx.i)("heldItemAim"),
        ux = Yx.gun,
        dx = (0, Xx.h)(),
        Gx = (0, rx.useRef)(dx);
      Gx.current = dx;
      const [bx, Mx] = (0, rx.useState)(!1);
      (0, rx.useEffect)((() => (0, Dx.h)("crosshairAccuracy", zx)), []), (0, Kx.e)("mouseState", (xx => {
        let {
          isDown: Hx
        } = xx;
        ax.current = Hx, Tx.current && (Tx.current.style.transform = (0, ix.g)(Hx, Gx.current.growOnClick)), "shapes" === Gx.current.style && Mx(Hx)
      }));
      const Qx = (0, ox.i)(Hx, Ox.touchActionButtons);
      return (null !== (xx = (0, Sx.e)(Ax, jx)) && void 0 !== xx ? xx : (0, Sx.j)(Yx, Px > 1, Qx, fx)) ? "movement" === hx || "cursor" === hx ? null : (0, Ix.jsxs)(Ix.Fragment, {
        children: [ux && (0, Ix.jsx)(Fx, {
          custom: dx.forGuns && "shapes" === dx.style ? dx : null,
          touch: Hx
        }), !ux && (0, Ix.jsx)(ix.c, {
          settings: dx,
          touch: Hx,
          pressRef: Tx,
          pressed: "shapes" === dx.style ? bx : ax.current
        })]
      }) : null
    }));

    function Nx() {
      return hx.gameBridge.lookup("cameraZoom", null)
    }
    const Ax = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      fx = {
        current: null
      },
      Tx = {
        current: null
      };
    let ax = 0,
      Px = 0;

    function zx(xx) {
      Px = xx, Ax[0].current || fx.current || Tx.current ? Yx(xx) : ax = xx
    }

    function Wx(xx) {
      return ((0, Sx.g)(xx) - (0, Sx.g)(0)) * window.innerHeight / 100
    }

    function Yx(xx) {
      var Hx;
      if (null === (Hx = Tx.current) || void 0 === Hx || Hx.call(Tx, Wx(xx)), Ax[0].current) {
        const Hx = `${(0,Sx.g)(xx)}vh`;
        Ax[0].current.style.transform = `translateX(calc(0px - ${Hx}))`, Ax[1].current.style.transform = `translateX(calc(0px + ${Hx}))`, Ax[2].current.style.transform = `translateY(calc(0px - ${Hx}))`, Ax[3].current.style.transform = `translateY(calc(0px + ${Hx}))`
      }
      fx.current && (fx.current.style.filter = `blur(${Math.round(xx/10)}px)`)
    }

    function Fx(xx) {
      let {
        custom: Hx,
        touch: Ox
      } = xx;
      const hx = (0, Kx.i)("aimingOverlay", "none"),
        cx = "1.2vh",
        Jx = "0.3vh";
      (0, rx.useEffect)((() => {
        ax && Yx(ax)
      }), []);
      const tx = (0, rx.useRef)(null !== Hx);
      return (0, rx.useLayoutEffect)((() => {
        var xx;
        Hx ? null === (xx = Tx.current) || void 0 === xx || xx.call(Tx, Wx(Px)) : tx.current && Yx(Px);
        tx.current = null !== Hx
      }), [Hx]), (0, Ix.jsxs)(Ix.Fragment, {
        children: ["sniper" === hx && (0, Ix.jsxs)("div", {
          ref: fx,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Ix.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Ix.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Ix.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Ix.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Ix.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === hx ? 0 : 1
          },
          children: [Hx && (0, Ix.jsx)(ix.c, {
            settings: Hx,
            touch: Ox,
            spreadRef: Tx
          }), !Hx && (0, Ix.jsxs)(Ix.Fragment, {
            children: [(0, Ix.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: cx,
                height: Jx,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ax[0]
            }), (0, Ix.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: cx,
                height: Jx,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ax[1]
            }), (0, Ix.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Jx,
                height: cx,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ax[2]
            }), (0, Ix.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Jx,
                height: cx,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ax[3]
            })]
          })]
        })]
      })
    }
  },
  35926: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => jx,
      g: () => Ix
    });
    Ox(35929);
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(64),
      cx = Ox(35920);

    function Jx(xx, Hx) {
      return Math.max(1, Math.round(xx * Hx))
    }

    function tx(xx, Hx) {
      const Ox = Hx * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        rx = function(xx, Hx) {
          if (xx.lines) return Jx(xx.lineThickness, Hx) % 2;
          if (xx.dot) return Jx(xx.dotSize, Hx) % 2;
          return Sx(xx, Hx) % 2
        }(xx, Hx),
        Kx = Dx(xx.lineThickness * Ox, rx),
        hx = Jx(xx.lineLength, Ox),
        cx = Math.round(xx.gap * Ox),
        tx = xx.outline > 0 ? Jx(xx.outline, Ox) : 0,
        ix = [];
      if (xx.lines && (ix.push({
          x: Kx + cx,
          y: 0,
          w: hx,
          h: Kx,
          arm: "right"
        }), ix.push({
          x: -cx - hx,
          y: 0,
          w: hx,
          h: Kx,
          arm: "left"
        }), ix.push({
          x: 0,
          y: Kx + cx,
          w: Kx,
          h: hx,
          arm: "down"
        }), xx.tStyle || ix.push({
          x: 0,
          y: -cx - hx,
          w: Kx,
          h: hx,
          arm: "up"
        }), 0 === cx && ix.push({
          x: 0,
          y: 0,
          w: Kx,
          h: Kx
        })), xx.dot) {
        const Hx = Dx(xx.dotSize * Ox, rx),
          hx = xx.lines && 0 === cx && xx.dotSize > xx.lineThickness ? Math.max(Hx, Kx + 2) : Hx,
          Jx = (Kx - hx) / 2;
        ix.push({
          x: Jx,
          y: Jx,
          w: hx,
          h: hx
        })
      }
      const Xx = ix.map((xx => ({
        ...xx,
        x: xx.x - tx,
        y: xx.y - tx,
        w: xx.w + 2 * tx,
        h: xx.h + 2 * tx
      })));
      let Ix = null,
        jx = null;
      if (xx.circle) {
        const Hx = Jx(xx.circleThickness, Ox),
          hx = function(xx, Hx) {
            return xx + (xx % 2 === Hx ? 0 : 1)
          }(Sx(xx, Ox), rx),
          cx = (Kx - hx) / 2;
        Ix = ox(cx, hx, Hx), tx > 0 && (jx = ox(cx - tx, hx + 2 * tx, Hx + 2 * tx))
      }
      return {
        cell: Kx,
        fills: ix,
        outlines: tx > 0 ? Xx : [],
        ring: Ix,
        ringOutline: jx
      }
    }

    function Sx(xx, Hx) {
      return Math.round(xx.circleRadius * Hx * 2 + Jx(xx.circleThickness, Hx))
    }

    function Dx(xx, Hx) {
      return Math.max(2 - Hx, 2 * Math.round((xx - Hx) / 2) + Hx)
    }

    function ox(xx, Hx, Ox) {
      const rx = 2 * Ox >= Hx - 1;
      return {
        x: xx,
        y: xx,
        size: Hx,
        border: Math.min(Ox, Math.floor(Hx / 2)),
        filled: rx
      }
    }
    var ix = Ox(1484);
    const Xx = 1.4;

    function Ix(xx, Hx) {
      return xx && Hx ? `scale(${Xx})` : "scale(1)"
    }

    function jx(xx) {
      return "classic" === xx.settings.style ? (0, ix.jsx)(fx, {
        ...xx
      }) : (0, ix.jsx)(Fx, {
        ...xx
      })
    }
    const Nx = .125;

    function Ax(xx, Hx) {
      const Ox = {};
      if (xx.color !== cx.f.color && (Ox.color = (0, cx.k)(xx.color)), xx.opacity !== cx.f.opacity && (Ox.opacity = xx.opacity / 100), xx.outline !== cx.f.outline || xx.outlineColor !== cx.f.outlineColor) {
        const Hx = xx.outline,
          rx = (0, cx.k)(xx.outlineColor);
        Ox.textShadow = Hx > 0 ? `-${Hx}px 0 ${rx}, 0 ${Hx}px ${rx}, ${Hx}px 0 ${rx}, 0 -${Hx}px ${rx}` : "none"
      }
      if (xx.size !== cx.f.size) {
        const rx = xx.size / 100;
        Ox.fontSize = Hx ? `calc(max(1.3rem, 18px) * ${rx})` : `calc(1.3rem * ${rx})`, Ox.marginTop = `-${Nx}em`, Ox.transformOrigin = `50% calc(50% + ${Nx}em)`
      }
      return Ox
    }

    function fx(xx) {
      let {
        settings: Hx,
        touch: Ox,
        inPreview: rx,
        inEditor: hx,
        pressed: cx = !1,
        pressRef: Jx
      } = xx;
      return (0, ix.jsx)("div", {
        className: Kx()("Crosshair", {
          Touch: Ox,
          CrosshairInPreview: rx,
          CrosshairInEditor: hx || rx
        }),
        ref: Jx,
        style: {
          transform: Ix(cx, Hx.growOnClick),
          ...Ax(Hx, Ox)
        },
        children: "+"
      })
    }

    function Tx(xx, Hx) {
      return xx / Hx + "px"
    }

    function ax(xx, Hx, Ox, rx) {
      return {
        ...Wx(xx, Hx, Ox),
        width: Tx(xx.w, Ox),
        height: Tx(xx.h, Ox),
        background: rx
      }
    }

    function Px(xx, Hx, Ox) {
      return {
        left: Tx(xx.x, Hx),
        top: Tx(xx.y, Hx),
        width: Tx(xx.size, Hx),
        height: Tx(xx.size, Hx),
        borderWidth: Tx(xx.border, Hx),
        borderColor: Ox,
        background: xx.filled ? Ox : void 0
      }
    }
    const zx = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Wx(xx, Hx, Ox) {
      const [rx, Kx] = xx.arm ? zx[xx.arm] : [0, 0], hx = Math.round(Hx * Ox);
      return {
        left: Tx(xx.x + rx * hx, Ox),
        top: Tx(xx.y + Kx * hx, Ox)
      }
    }

    function Yx(xx) {
      return xx.arm ? {
        "data-arm": xx.arm,
        "data-x": xx.x,
        "data-y": xx.y
      } : {}
    }

    function Fx(xx) {
      let {
        settings: Hx,
        inPreview: Ox,
        inEditor: rx,
        pressed: Jx = !1,
        spread: Sx,
        spreadRef: Dx
      } = xx;
      const ox = (0, hx.useRef)(null),
        {
          box: Ix,
          dpr: jx
        } = function(xx) {
          const [Hx, Ox] = (0, hx.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, hx.useLayoutEffect)((() => {
            const Hx = xx.current;
            if (!Hx) return;
            const rx = () => {
              const xx = Hx.getBoundingClientRect(),
                rx = window.devicePixelRatio || 1;
              Ox((Hx => Hx.dpr === rx && Hx.box.left === xx.left && Hx.box.top === xx.top && Hx.box.width === xx.width && Hx.box.height === xx.height ? Hx : {
                box: {
                  left: xx.left,
                  top: xx.top,
                  width: xx.width,
                  height: xx.height
                },
                dpr: rx
              }))
            };
            rx();
            const Kx = new ResizeObserver(rx);
            return Kx.observe(Hx), window.addEventListener("resize", rx), window.addEventListener("scroll", rx, !0), () => {
              Kx.disconnect(), window.removeEventListener("resize", rx), window.removeEventListener("scroll", rx, !0)
            }
          }), [xx]), Hx
        }(ox),
        Nx = (0, hx.useRef)(jx);
      Nx.current = jx;
      const Ax = tx(Hx, jx, Jx && Hx.growOnClick ? Xx : 1),
        fx = function(xx, Hx, Ox) {
          const rx = Math.round((xx.left + xx.width / 2) * Ox - Hx / 2),
            Kx = Math.round((xx.top + xx.height / 2) * Ox - Hx / 2);
          return {
            x: rx / Ox - xx.left,
            y: Kx / Ox - xx.top
          }
        }(Ix, Ax.cell, jx),
        Tx = (0, cx.k)(Hx.color),
        zx = (0, cx.k)(Hx.outlineColor),
        Fx = (0, hx.useRef)(0);
      (0, hx.useLayoutEffect)((() => {
        if (Dx) return Dx.current = xx => {
          var Hx;
          Fx.current = xx, null === (Hx = ox.current) || void 0 === Hx || Hx.querySelectorAll("[data-arm]").forEach((Hx => {
            Object.assign(Hx.style, Wx(function(xx) {
              return {
                x: Number(xx.dataset.x),
                y: Number(xx.dataset.y),
                arm: xx.dataset.arm
              }
            }(Hx), xx, Nx.current))
          }))
        }, () => {
          Dx.current = null
        }
      }), [Dx]);
      const ux = null !== Sx && void 0 !== Sx ? Sx : Fx.current;
      return (0, ix.jsx)("div", {
        ref: ox,
        className: Kx()("CrosshairShapes", {
          CrosshairInPreview: Ox,
          CrosshairInEditor: rx || Ox,
          CrosshairSpreads: void 0 !== Dx
        }),
        children: (0, ix.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: fx.x,
            top: fx.y,
            opacity: Hx.opacity / 100
          },
          children: (0, ix.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Ax.ringOutline && (0, ix.jsx)("div", {
              className: "CrosshairRing",
              style: Px(Ax.ringOutline, jx, zx)
            }), Ax.outlines.map(((xx, Hx) => (0, ix.jsx)("div", {
              className: "CrosshairPart",
              ...Yx(xx),
              style: ax(xx, ux, jx, zx)
            }, `o${Hx}`))), Ax.ring && (0, ix.jsx)("div", {
              className: "CrosshairRing",
              style: Px(Ax.ring, jx, Tx)
            }), Ax.fills.map(((xx, Hx) => (0, ix.jsx)("div", {
              className: "CrosshairPart",
              ...Yx(xx),
              style: ax(xx, ux, jx, Tx)
            }, `f${Hx}`)))]
          })
        })
      })
    }
  },
  35933: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx,
      i: () => Nx,
      k: () => jx
    });
    var rx = Ox(35920);
    const Kx = "XH1-",
      hx = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      cx = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Jx = ["color", "outlineColor"],
      tx = 1 + 3 * Jx.length + cx.length + 1,
      Sx = Math.ceil(8 * tx / Math.log2(62)),
      Dx = Kx.length + Sx;

    function ox(xx) {
      let Hx = 90;
      for (const Ox of xx) Hx = 31 * Hx + Ox & 255;
      return Hx
    }
    const ix = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Xx = BigInt(ix.length);

    function Ix(xx, Hx) {
      let Ox = 0n;
      for (const Kx of xx) {
        const xx = ix.indexOf(Kx);
        if (xx < 0) return null;
        Ox = Ox * Xx + BigInt(xx)
      }
      if (Ox >> BigInt(8 * Hx) !== 0n) return null;
      const rx = [];
      for (let Kx = 0; Kx < Hx; Kx++) rx.unshift(Number(0xffn & Ox)), Ox >>= 8n;
      return rx
    }

    function jx(xx) {
      let Hx = "shapes" === xx.style ? 1 : 0;
      hx.forEach(((Ox, rx) => {
        xx[Ox] && (Hx |= 1 << rx + 1)
      }));
      const Ox = [Hx];
      for (const Kx of Jx) {
        const Hx = (0, rx.g)(Kx, xx[Kx]);
        Ox.push(Hx >> 16 & 255, Hx >> 8 & 255, 255 & Hx)
      }
      for (const Kx of cx) {
        const {
          min: Hx,
          step: hx
        } = rx.c[Kx];
        Ox.push(Math.round(((0, rx.g)(Kx, xx[Kx]) - Hx) / hx))
      }
      return Ox.push(ox(Ox)), Kx + function(xx, Hx) {
        let Ox = 0n;
        for (const Kx of xx) Ox = Ox << 8n | BigInt(Kx);
        let rx = "";
        for (let Kx = 0; Kx < Hx; Kx++) rx = ix[Number(Ox % Xx)] + rx, Ox /= Xx;
        return rx
      }(Ox, Sx)
    }

    function Nx(xx) {
      for (const Hx of xx.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Sx}})`, "gi"))) {
        const xx = Ax(Ix(Hx[1], tx));
        if (xx) return xx
      }
      return null
    }

    function Ax(xx) {
      if (!xx || xx.length !== tx || ox(xx.slice(0, -1)) !== xx[xx.length - 1]) return null;
      const Hx = xx[0],
        Ox = {
          ...rx.f,
          style: 1 & Hx ? "shapes" : "classic"
        };
      hx.forEach(((xx, rx) => {
        Ox[xx] = 0 !== (Hx & 1 << rx + 1)
      }));
      let Kx = 1;
      for (const rx of Jx) Ox[rx] = xx[Kx] << 16 | xx[Kx + 1] << 8 | xx[Kx + 2], Kx += 3;
      for (const hx of cx) {
        const {
          min: Hx,
          step: cx
        } = rx.c[hx];
        Ox[hx] = (0, rx.g)(hx, Hx + xx[Kx] * cx), Kx++
      }
      return Ox
    }
  },
  35920: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      f: () => Kx,
      g: () => hx,
      k: () => Sx,
      n: () => tx,
      o: () => Dx,
      s: () => Jx,
      u: () => cx
    });
    const rx = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      Kx = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function hx(xx, Hx) {
      var Ox;
      const {
        min: hx,
        max: cx,
        step: Jx
      } = rx[xx];
      if (!Number.isFinite(Hx)) return Kx[xx];
      const tx = (null !== (Ox = String(Jx).split(".")[1]) && void 0 !== Ox ? Ox : "").length,
        Sx = Number((Math.round(Hx / Jx) * Jx).toFixed(tx));
      return Math.min(cx, Math.max(hx, Sx))
    }

    function cx(xx, Hx, Ox) {
      const rx = "number" === typeof Ox ? hx(Hx, Ox) : Ox;
      return {
        ...xx,
        [Hx]: rx
      }
    }

    function Jx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Kx).every((rx => Ox.includes(rx) || xx[rx] === Hx[rx]))
    }

    function tx(xx) {
      return Jx(xx, Kx)
    }

    function Sx(xx) {
      return `#${xx.toString(16).padStart(6,"0")}`
    }

    function Dx(xx) {
      const Hx = /^#?([0-9a-f]{6})$/i.exec(xx.trim());
      return Hx ? parseInt(Hx[1], 16) : null
    }
  },
  35942: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ox,
      h: () => ix
    });
    var rx = Ox(64),
      Kx = Ox(29),
      hx = Ox(35933),
      cx = Ox(35920);
    const Jx = "crosshairCode";
    let tx = null;
    const Sx = new Set;

    function Dx() {
      if (null === tx) {
        var xx;
        const Hx = Kx.g.getItem(Jx);
        tx = null !== (xx = "string" === typeof Hx ? (0, hx.i)(Hx) : null) && void 0 !== xx ? xx : cx.f
      }
      return tx
    }

    function ox(xx) {
      tx = xx, (0, cx.n)(xx) ? Kx.g.removeItem(Jx) : Kx.g.setItem(Jx, (0, hx.k)(xx));
      for (const Hx of Sx) Hx()
    }

    function ix() {
      const [xx, Hx] = (0, rx.useState)(Dx);
      return (0, rx.useEffect)((() => {
        const xx = () => {
          Hx(Dx())
        };
        return xx(), Ox = xx, Sx.add(Ox), () => {
          Sx.delete(Ox)
        };
        var Ox
      }), []), xx
    }
  },
  10464: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      g: () => cx
    });
    var rx = Ox(195);
    class Kx {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(xx) || this.marks.set(xx, Hx)
      }
      marked() {
        return rx.N.flatMap((xx => {
          var Hx;
          const Ox = null !== (Hx = this.marks.get(xx)) && void 0 !== Hx ? Hx : hx.marks.get(xx);
          return void 0 === Ox ? [] : [
            [xx, Ox]
          ]
        }))
      }
    }
    const hx = new Kx;

    function cx(xx) {
      hx.mark(xx)
    }
  },
  39067: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox, rx) {
      return !(Ox && !xx.aimable) && (!Hx || xx.gun && "head" !== rx)
    }

    function Kx(xx) {
      return Math.max(.1 * xx, 1)
    }

    function hx(xx, Hx) {
      return !xx && Hx
    }
    Ox.d(Hx, {
      e: () => hx,
      g: () => Kx,
      j: () => rx
    })
  },
  39073: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      h: () => cx
    });
    let rx = null;
    const Kx = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      hx = {
        crosshairAccuracy: xx => {
          const Hx = Kx.crosshairAccuracy.at(-1);
          Hx ? Hx.hook(xx) : rx = xx
        },
        turnDamageIndicators: xx => {
          var Hx;
          null === (Hx = Kx.turnDamageIndicators.at(-1)) || void 0 === Hx || Hx.hook(xx)
        },
        turnSoundCues: xx => {
          var Hx;
          null === (Hx = Kx.turnSoundCues.at(-1)) || void 0 === Hx || Hx.hook(xx)
        }
      };

    function cx(xx, Hx) {
      const Ox = {
          hook: Hx
        },
        cx = Kx[xx];
      if (cx.push(Ox), "crosshairAccuracy" === xx && null !== rx) {
        const xx = rx;
        rx = null, hx.crosshairAccuracy(xx)
      }
      return () => {
        const xx = cx.indexOf(Ox); - 1 !== xx && cx.splice(xx, 1)
      }
    }

    function Jx() {
      return hx
    }
  },
  35912: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => Kx
    });
    var rx = Ox(17);

    function Kx(xx, Hx) {
      return xx && !Hx
    }

    function hx() {
      return Kx(rx.b.get("isTouchScreen"), rx.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10186: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      f: () => Kx
    });
    let rx = null;
    const Kx = function(xx) {
        const Hx = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rx = Hx, () => {
          rx === Hx && (rx = null)
        }
      },
      hx = () => {
        var xx;
        return null !== (xx = rx) && void 0 !== xx && xx.canCycle() ? rx.cycle : null
      }
  },
  38790: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      e: () => Sx,
      f: () => cx,
      g: () => Jx
    });
    var rx = Ox(730),
      Kx = Ox(2650);

    function hx(xx) {
      return xx === (0, Kx.f)().dL ? (0, Kx.f)().sL : xx
    }

    function cx(xx, Hx) {
      const Ox = hx(Hx);
      return String(Ox) === String(xx.sL) ? xx.sL : Ox
    }

    function Jx(xx) {
      return !(0, rx.O)(xx) && hx(xx) === (0, Kx.f)().sL
    }
    const tx = "gravity";

    function Sx() {
      return (0, Kx.f)().physics[tx][1]
    }
  },
  38896: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      InGameUi: () => Fx.b,
      LobbyLeaderboard: () => Mx.e,
      loadCharacterCustomisationUI: () => Qx,
      loadCharacterPreview: () => mx,
      loadGameAheadOfCode: () => bx,
      matchmakeAndPlay: () => ex,
      matchmakeForAhead: () => Jx.h,
      setUpGame: () => sx
    });
    var rx = Ox(1422),
      Kx = Ox(170),
      hx = Ox(17),
      cx = Ox(38903),
      Jx = Ox(38905),
      tx = Ox(2336),
      Sx = Ox(38932);

    function Dx() {
      return !1 !== tx.b.get("canCustomiseChar")
    }
    let ox = !1;
    var ix = Ox(1602),
      Xx = Ox(5773),
      Ix = Ox(1430),
      jx = Ox(279),
      Nx = Ox(5125),
      Ax = Ox(5768),
      fx = Ox(10457);

    function Tx() {
      return function(xx) {
        var Hx;
        return !0 !== (null === xx || void 0 === xx ? void 0 : xx.saveData) && !/2g$/.test(null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.effectiveType) && void 0 !== Hx ? Hx : "")
      }(navigator.connection)
    }

    function ax() {
      return {
        joinStarted: Ax.b,
        language: Ix.f.get().getCurrentLanguageCode()
      }
    }

    function Px() {
      return new Promise((xx => {
        (0, Xx.p)(xx)
      }))
    }

    function zx() {
      (0, Ax.b)() || (0, fx.loadWasmPlayAhead)().catch((xx => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", xx)
      }))
    }
    var Wx = Ox(4972),
      Yx = Ox(930);
    var Fx = Ox(38941),
      ux = Ox(364),
      dx = Ox(5358);
    let Gx = null;

    function bx(xx, Hx) {
      (Gx ??= (0, dx.g)(ux.m).then((xx => !0 === xx), (() => !1)), Gx).then((async Ox => {
        if (!Ox || !Hx()) return;
        const rx = await (0, fx.loadWasmPlay)();
        Hx() && rx.loadGameAheadOfCode(xx, Hx)
      })).catch((() => {}))
    }
    var Mx = Ox(39357);

    function Qx() {
      return Ox.e(259).then((() => Ox(54636)))
    }

    function mx() {
      return Ox.e(615).then((() => Ox(54638)))
    }
    async function sx() {
      return await async function() {
        if ((0, Xx.i)()) {
          if (Tx()) try {
            await (0, Xx.o)("wasm loads ahead");
            const xx = await (0, fx.importClientLoad)();
            await Promise.race([xx.startLoadAheadOfJoin(ax()), Px()]), await (0, Xx.o)("wasm previews");
            const {
              pagePreviews: Hx
            } = await Promise.all([Ox.e(173), Ox.e(92), Ox.e(227), Ox.e(246), Ox.e(157), Ox.e(154), Ox.e(251), Ox.e(250), Ox.e(226), Ox.e(51), Ox.e(249), Ox.e(73)]).then((() => Ox(54651)));
            Hx().prefetch((0, Xx.i)() ? Xx.o : void 0)
          } catch (xx) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", xx)
          }
          await Px()
        }
      }(), (0, fx.loadWasmPreviews)()
    }
    ox || (ox = !0, document.addEventListener("keydown", (xx => {
      (0, Sx.b)(xx, Dx)
    }))), Tx() && (0, Nx.g)((() => {
      (0, Ax.b)() || (0, fx.importClientLoad)().then((async xx => {
        if ((0, Ax.b)()) return;
        const Hx = xx.startLoadAheadOfJoin(ax());
        (0, jx.b)((() => {
          (0, Ax.b)() || xx.probeWebgl2AheadOfJoin()
        })), await Hx, (0, jx.b)(zx)
      }), (xx => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", xx)
      }))
    }));
    const nx = hx.b.get("router");
    null === nx ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function xx(Hx) {
      if ((0, Yx.f)(Hx.state.location.pathname)) return void(0, fx.loadWasmPlay)().catch((() => {}));
      const Ox = Hx.subscribe((rx => {
        (0, Yx.f)(rx.location.pathname) && (Ox(), (0, Wx.e)().then((() => {
          xx(Hx)
        })))
      }))
    }(nx), (0, cx.d)();
    const lx = (0, Jx.d)((async function(xx, Hx) {
      let {
        place: Ox,
        userContext: hx,
        direct: cx,
        matchedAt: Jx,
        rematch: tx
      } = xx;
      const Sx = cx ? 1 / 0 : Jx;
      let Dx;
      try {
        Dx = await (0, fx.loadWasmPlay)()
      } catch (ox) {
        return console.error("The wasm client did not load:", ox), (0, ix.p)({
          websocketUrl: null
        }), rx.e.errorWithCode(String(ox), Kx.k.CONNECT_TO_GAME_SERVER, {
          error: ox,
          severity: Hx.aborted ? "low" : "medium",
          rH: Hx.aborted
        })
      }
      return Dx.playWasmGame({
        userContext: hx,
        place: Ox,
        matchedAt: Sx,
        rematch: tx
      }, Hx)
    }));

    function ex() {
      return (0, fx.loadWasmPlay)().catch((() => {})), lx(...arguments)
    }
  },
  10457: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      importClientLoad: () => ox,
      loadWasmPlay: () => Ix,
      loadWasmPlayAhead: () => jx,
      loadWasmPreviews: () => Nx
    });
    var rx = Ox(4662),
      Kx = Ox(3279),
      hx = Ox(2559),
      cx = Ox(5753),
      Jx = Ox(5085),
      tx = Ox(5768),
      Sx = Ox(10464);
    let Dx = null;

    function ox() {
      return Promise.all([Ox.e(92), Ox.e(106), Ox.e(247), Ox.e(246), Ox.e(157), Ox.e(154), Ox.e(254), Ox.e(72)]).then((() => Ox(43409)))
    }

    function ix() {
      return Promise.all([Ox.e(89), Ox.e(92), Ox.e(106), Ox.e(247), Ox.e(246), Ox.e(157), Ox.e(154), Ox.e(226), Ox.e(182), Ox.e(249), Ox.e(104), Ox.e(235), Ox.e(254), Ox.e(77)]).then((() => Ox(43446)))
    }

    function Xx() {
      Promise.all([Ox.e(86), Ox.e(90), Ox.e(87), Ox.e(88), Ox.e(89), Ox.e(106), Ox.e(103), Ox.e(313), Ox.e(216), Ox.e(287), Ox.e(252), Ox.e(235), Ox.e(56)]).then((() => Ox(43602))).catch((() => {}))
    }

    function Ix() {
      return cx.c.cancelDownloadForJoin(), (0, Jx.b)(), (0, Kx.g)(), (0, tx.d)(), (0, hx.h)(), Xx(), ox().then((xx => {
        let {
          startJoinLoad: Hx
        } = xx;
        Hx()
      }), (() => {})), Dx ??= ix().then((xx => ((0, Sx.g)("phase_chunk"), xx.startWasmPlay(), (0, Sx.g)("phase_start"), xx.followPageUiPack((xx => {
        rx.c.showGamePack(xx)
      })), xx)), (xx => {
        throw Dx = null, xx
      })), Dx
    }

    function jx() {
      return Xx(), Ox.e(127).then((() => Ox(43636))).catch((() => {})), ix().then((() => {
        (0, Sx.g)("phase_chunk")
      }))
    }

    function Nx() {
      return ix().then((xx => {
        xx.startWasmPreviews(), xx.prefetchWasmPreviews()
      }))
    }
  },
  38919: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ix,
      h: () => Dx,
      k: () => Xx,
      l: () => ox
    });
    var rx = Ox(409),
      Kx = Ox(778),
      hx = Ox(793),
      cx = Ox(29);
    const Jx = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      tx = "playSessionGameNameWithVariation",
      Sx = "wasMatchmakePlayer";

    function Dx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j;
      (0, hx.i)(xx, Jx)
    }

    function ox() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j).setItem(Sx, !0)
    }

    function ix() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j;
      return (0, hx.d)(xx, Jx)
    }

    function Xx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx.j;
      const Ox = (0, hx.d)(Hx, Jx),
        Dx = function(xx) {
          const Hx = xx.getItem(tx);
          return "string" !== typeof Hx ? null : Hx
        }(Hx),
        ox = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j).getItem(Sx)
        }(Hx);
      let ix;
      return ix = null !== Ox && null !== Dx && (0, hx.f)(Hx, Jx) && function(xx, Hx, Ox) {
          const Kx = (0, rx.Yb)(xx),
            hx = (0, rx.Yb)(Hx),
            cx = (0, rx.Sb)(xx),
            Jx = (0, rx.Sb)(Hx);
          return !(Kx !== hx || !Ox) || Kx === hx && cx === Jx
        }(Dx, xx, ox) ? Ox : (0, Kx.d)(), (0, hx.k)(Hx, Jx, ix), Hx.setItem(tx, xx),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j).removeItem(Sx)
        }(Hx), ix
    }
  },
  38910: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Px,
      i: () => zx
    });
    var rx = Ox(1235),
      Kx = Ox(224),
      hx = Ox(401),
      cx = Ox(737),
      Jx = Ox(409),
      tx = Ox(1240),
      Sx = Ox(769),
      Dx = Ox(812),
      ox = Ox(5616),
      ix = Ox(99),
      Xx = Ox(142),
      Ix = Ox(2082),
      jx = Ox(111),
      Nx = Ox(38919),
      Ax = Ox(29),
      fx = Ox(786),
      Tx = Ox(739),
      ax = Ox(38496);

    function Px() {
      var xx, Hx;
      return [...null !== (xx = navigator.languages) && void 0 !== xx ? xx : [null !== (Hx = navigator.language) && void 0 !== Hx ? Hx : "none"], "en-Gb"]
    }

    function zx(xx, Hx, Ox, zx, Wx) {
      const Yx = (0, rx.l)(Hx) ? (0, rx.t)(Hx) : null,
        Fx = xx.isLoggedIn() && void 0 !== (0, Kx.b)(hx.r, Xx.siteUsed) ? (0, Tx.i)() : null,
        ux = {
          cookies: (0, Ix.getAllCookiesForGameNameWithVariation)(Hx),
          isMobile: (0, ix.isMobile)(),
          isUsingCustomGameTexturePack: null !== Yx && Wx(Yx),
          generalCookies: {
            joinDiscord: !!Ax.g.getItem("DiscordPressed"),
            newGo: ox.e,
            ...xx.getMetricsCookies(),
            trafficCode: zx,
            compliance: ix.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, ix.getBrowserName)(),
            version: (0, ix.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, ix.getPlatformType)(),
            deviceType: (0, jx.d)()
          },
          isLoggedIn: xx.isLoggedIn(),
          lobbyName: Ox,
          languages: Px(),
          version: cx.c,
          siteUsed: Xx.siteUsed,
          subsiteUsed: Xx.subsiteUsed,
          playSessionId: (0, Nx.k)(Hx),
          visitSessionId: (0, fx.getVisitSessionId)(),
          clientReason: Sx.u.reason,
          budgetBasis: (0, ax.g)(),
          ...null !== Dx.s && {
            diagClaim: Dx.s.claimId
          },
          ...null !== Fx && {
            webGpuLoss: Fx
          }
        };
      return null !== Yx && (0, Jx.Ic)(Yx) ? (ux.lobbyName = (0, rx.h)(Yx, (0, rx.p)(Hx), Ox), {
        roomName: `classic_${tx.e}`,
        joinOptions: ux
      }) : {
        roomName: Hx,
        joinOptions: ux
      }
    }
  },
  38770: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Fx
    });
    var rx = Ox(38772),
      Kx = Ox(212),
      hx = Ox(6030),
      cx = Ox(38781),
      Jx = Ox(38787),
      tx = Ox(38840),
      Sx = Ox(38790),
      Dx = Ox(422),
      ox = Ox.n(Dx),
      ix = Ox(2650),
      Xx = Ox(38831),
      Ix = Ox(21),
      jx = Ox(17),
      Nx = Ox(38795),
      Ax = Ox(38802),
      fx = Ox(38806),
      Tx = Ox(38813),
      ax = Ox(38823),
      Px = Ox(38825);
    const zx = new Set(["note"]);
    const Wx = {
      stop: () => Wx,
      fade: () => Wx,
      rate: () => Wx,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Wx,
      setPannerAttr: () => Wx,
      setPosition: () => Wx
    };
    class Yx {
      constructor(xx) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new tx.l, this._howl = (0, Jx.countDecodesAs)(new hx.Howl({
          src: [...(0, rx.v)(xx).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = this._howl.play(cx.c);
        xx && this._howl.loop(!0, Hx);
        let Ox = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Hx);
        const rx = {
          stop: () => {
            var xx;
            return null === (xx = this.liveHowl()) || void 0 === xx || xx.stop(Hx), rx
          },
          fade: (xx, Ox, Kx) => {
            var hx;
            return null === (hx = this.liveHowl()) || void 0 === hx || hx.fade(xx, Ox, Kx, Hx), rx
          },
          rate: xx => {
            var Ox;
            return null === (Ox = this.liveHowl()) || void 0 === Ox || Ox.rate(xx, Hx), rx
          },
          stopsAtOnce: () => this._howl.playing(Hx) && !this._howl._playLock,
          isAlive: () => {
            const xx = this._howl._soundById(Hx);
            return !this._loadFailed && !!xx && !xx._ended
          },
          getDurationMs: () => this._howl._soundById(Hx) ? 1e3 * this._howl.duration(Hx) / this._howl.rate(Hx) : 0,
          getVolume: () => Ox * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Ox,
          setRelativeVolume: xx => {
            var Kx;
            if (xx > 1) throw new Error("Volume should be <= 1");
            return Ox = jx.b.get("soundOnFromAd") ? xx : 0, null === (Kx = this.liveHowl()) || void 0 === Kx || Kx.volume(Math.min(1, Ox * this._volumeMultiplier.getTotalMultipliedVal()), Hx), rx
          },
          setPannerAttr: xx => {
            let {
              coneInnerAngle: Ox,
              coneOuterAngle: Kx = 360,
              coneOuterGain: hx,
              distanceModel: cx,
              maxDistance: Jx,
              panningModel: tx,
              refDistance: Sx,
              rolloffFactor: Dx
            } = xx;
            return this._setPannerAttr({
              id: Hx,
              coneInnerAngle: Ox,
              coneOuterAngle: Kx,
              coneOuterGain: hx,
              distanceModel: cx,
              maxDistance: Jx,
              panningModel: tx,
              refDistance: Sx,
              rolloffFactor: Dx
            }), rx
          },
          setPosition: xx => {
            var Ox;
            return null === (Ox = this.liveHowl()) || void 0 === Ox || Ox.pos(xx[2], xx[1], xx[0], Hx), rx
          }
        };
        return rx
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, cx.d)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(xx) {
        this._volumeMultiplier.setMultiplierType("globalVolume", xx), this._howl.volume(xx)
      }
      _setPannerAttr(xx) {
        let {
          id: Hx,
          coneInnerAngle: Ox = 360,
          coneOuterAngle: rx = 360,
          coneOuterGain: Kx = 0,
          distanceModel: hx = "inverse",
          maxDistance: cx = 1e3,
          panningModel: Jx = "HRTF",
          refDistance: tx = Xx.d,
          rolloffFactor: Sx = 1
        } = xx;
        const Dx = this.liveHowl();
        if (null === Dx) return;
        Dx.pannerAttr({
          coneOuterAngle: rx
        }, Hx);
        const ox = {
          coneInnerAngle: Ox,
          coneOuterAngle: rx,
          coneOuterGain: Kx,
          distanceModel: hx,
          maxDistance: cx,
          panningModel: Jx,
          refDistance: tx,
          rolloffFactor: Sx
        };
        Dx.pannerAttr(ox, Hx)
      }
    }
    const Fx = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Nx.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ix.j.subscribe("appManagerUpdated|soundVolume", (xx => {
          const Hx = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Ox of Hx) Ox.setGlobalVolume(xx)
        }))
      }
      play(xx, Hx) {
        var Ox;
        let hx, cx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ox = (0, ix.f)()) || void 0 === Ox ? void 0 : Ox.sL,
          Jx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xx.c,
          tx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xx.d,
          Dx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Ix;
        (0, ix.f)() ? hx = !!Array.isArray(cx) || (0, Sx.c)(cx) !== (null === (Ix = (0, ix.f)()) || void 0 === Ix ? void 0 : Ix.sL): hx = !1;
        const jx = (0, rx.m)(xx),
          Ax = this.loadSound(hx ? this.spatialSounds : this.stereoSounds, xx);
        if (!hx) {
          const xx = Ax.play(Dx);
          return xx.setRelativeVolume(Hx), xx
        }
        const fx = (0, ix.f)(),
          Tx = Array.isArray(cx) ? cx : fx.kF.fW(cx),
          ax = fx.kF.fW(fx.sL);
        if (!Tx || ox().sqrDist(Tx, ax) > Jx * Jx) return Wx;
        let Yx;
        if (!Dx) {
          if (!this.spatialVoices.admit({
              group: zx.has(jx) ? null : (0, Nx.g)(xx),
              loudness: (0, Nx.e)(Hx, ox().Wt(Tx, ax), tx),
              startMs: performance.now(),
              getDurationMs: () => {
                var xx, Hx;
                return null !== (xx = null === (Hx = Yx) || void 0 === Hx ? void 0 : Hx.getDurationMs()) && void 0 !== xx ? xx : 0
              },
              isAlive: () => {
                var xx, Hx;
                return null !== (xx = null === (Hx = Yx) || void 0 === Hx ? void 0 : Hx.isAlive()) && void 0 !== xx && xx
              },
              canStop: () => {
                var xx, Hx;
                return null !== (xx = null === (Hx = Yx) || void 0 === Hx ? void 0 : Hx.stopsAtOnce()) && void 0 !== xx && xx
              },
              stop: () => {
                var xx;
                null === (xx = Yx) || void 0 === xx || xx.stop()
              }
            })) return Wx
        }
        return Yx = Ax.play(Dx), Yx.setRelativeVolume(Hx), Yx.setPannerAttr({
          refDistance: tx
        }), Yx.setPosition([Tx[0], Tx[1] + Kx.i.WA * Kx.i.playerEyeToHeightRatio, Tx[2]]), !Dx && (0, Px.i)() && (0, Px.g)(jx, xx, Tx[0] - ax[0], Tx[2] - ax[2]), Yx
      }
      preload(xx) {
        const Hx = (0, rx.q)(xx) ? [xx] : (0, rx.y)(xx);
        if (0 === Hx.length) throw new Error(`Invalid sound name ${xx} (no sound has it or starts with it)`);
        for (const Ox of Hx) this.loadSound(this.stereoSounds, Ox)
      }
      preloadAtIdle(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tx.c;
        const Ox = xx.filter((xx => !this.idlePreloads.has(xx)));
        for (const Kx of Ox) this.idlePreloads.add(Kx);
        const rx = this.idlePreloadGeneration;
        (0, fx.c)(Ox, {
          ...Hx,
          rH: () => rx !== this.idlePreloadGeneration,
          fetchFile: xx => {
            this.idlePreloads.delete(xx);
            try {
              return this.preload(xx), Promise.resolve()
            } catch (Hx) {
              return Promise.reject(Hx)
            }
          }
        })
      }
      loadSound(xx, Hx) {
        const Ox = xx[Hx];
        if (Ox) return Ox;
        const Kx = this.makeSound(xx, Hx);
        for (const cx of null !== (hx = (0, rx.t)(Hx)) && void 0 !== hx ? hx : []) {
          var hx;
          xx[cx] || this.makeSound(xx, cx)
        }
        return Kx
      }
      makeSound(xx, Hx) {
        (0, Tx.e)(Hx);
        const Ox = new Yx(Hx);
        return Ox.setGlobalVolume(jx.b.get("soundVolume")), xx[Hx] = Ox, Ox
      }
      freeSoundsAfterGame() {
        (0, ax.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const xx of [this.stereoSounds, this.spatialSounds])
          for (const [Hx, Ox] of Object.entries(xx)) !Ax.e.has((0, rx.m)(Hx)) && Ox.loaded() && (Ox.unloadOnceIdle(), delete xx[Hx])
      }
    }
  },
  38324: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => zx,
      f: () => dx,
      h: () => Gx,
      l: () => bx
    });
    var rx = Ox(38332),
      Kx = Ox(8244),
      hx = Ox(8336),
      cx = Ox(38339),
      Jx = Ox(38344),
      tx = Ox(38348),
      Sx = Ox(8640),
      Dx = Ox(8760),
      ox = Ox(38355),
      ix = Ox(8967),
      Xx = Ox(8099),
      Ix = Ox(9215),
      jx = Ox(38363),
      Nx = Ox(38365),
      Ax = Ox(9235),
      fx = Ox(38368),
      Tx = Ox(38376),
      ax = Ox(409);
    const Px = {
        redTeam: hx.g,
        blueTeam: Nx.g,
        greenTeam: Tx.i,
        yellowTeam: Ax.h,
        cyanTeam: tx.d,
        whiteTeam: Xx.faPlus,
        pinkTeam: Dx.c,
        grayTeam: ox.h,
        blackTeam: jx.d,
        orangeTeam: fx.h,
        lilacTeam: cx.e,
        purpleTeam: ix.f,
        magentaTeam: Jx.d,
        brownTeam: rx.e,
        limeTeam: Kx.faBolt,
        lightGrayTeam: Sx.f,
        lightBlueTeam: Ix.e
      },
      zx = Object.fromEntries(Object.values(Px).map((xx => [Wx(xx), xx])));

    function Wx(xx) {
      return `team-${xx.iconName}`
    }
    const Yx = new Map;
    for (const [Mx, Qx] of Object.entries(Px)) {
      const xx = Wx(Qx),
        Hx = ax.H[Mx];
      Hx && Yx.set(Hx.toLowerCase(), {
        icon: xx,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Fx = !1;
    const ux = new Set;

    function dx(xx) {
      if (xx !== Fx) {
        Fx = xx;
        for (const xx of ux) xx()
      }
    }

    function Gx(xx) {
      var Hx;
      return "string" === typeof xx && Fx && null !== (Hx = Yx.get(xx.toLowerCase())) && void 0 !== Hx ? Hx : null
    }

    function bx(xx) {
      return ux.add(xx), () => {
        ux.delete(xx)
      }
    }
  },
  38383: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      C: () => jx,
      G: () => Nx,
      I: () => Ax,
      K: () => Tx,
      b: () => Kx,
      c: () => Xx,
      g: () => cx,
      i: () => Ix,
      j: () => fx,
      n: () => ix,
      q: () => ax,
      s: () => hx,
      u: () => Dx,
      y: () => ox
    });
    var rx = Ox(2282);
    const Kx = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function hx(xx) {
      return (0, rx.t)(xx.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function cx(xx, Hx) {
      const {
        numLines: Ox,
        charsPerLine: rx
      } = Kx[Hx];
      return Px(xx, Ox, rx, !1)
    }
    const Jx = 7 / 8,
      tx = .25,
      Sx = 8;

    function Dx(xx, Hx) {
      return {
        width: Math.min(xx, Sx) - 2 * tx,
        height: Math.min(Hx, Sx) - 2 * tx
      }
    }

    function ox(xx, Hx, Ox) {
      const rx = Dx(xx, Hx),
        {
          numLines: hx,
          charsPerLine: cx
        } = Kx[Ox];
      return {
        numLines: Math.max(1, Math.floor(hx / Jx * rx.height)),
        charsPerLine: Math.max(1, Math.floor(cx * rx.width))
      }
    }

    function ix(xx, Hx, Ox, rx) {
      const {
        numLines: Kx,
        charsPerLine: hx
      } = ox(Ox, rx, Hx);
      return Px(xx, Kx, hx, !1)
    }
    const Xx = 32e3;

    function Ix(xx) {
      return xx.slice(0, Xx)
    }
    const jx = 512e3,
      Nx = 64,
      Ax = jx;

    function fx(xx, Hx) {
      const Ox = Math.max(0, Ax - Hx),
        rx = Math.min(jx, Ox);
      return xx.slice(0, rx)
    }
    const Tx = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Wc: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function ax(xx, Hx) {
      const {
        numLines: Ox,
        charsPerLine: rx
      } = Tx[Hx];
      return Px(xx, Ox, rx, !1)
    }

    function Px(xx, Hx, Ox, rx, Kx) {
      (Kx || rx) && (xx = xx.slice(0, null !== Kx && void 0 !== Kx ? Kx : Hx * Ox));
      const hx = xx.split("\n");
      if (hx.length > Hx && hx.splice(Hx, hx.length - Hx), !rx)
        for (let cx = 0; cx < hx.length; cx++) {
          const xx = hx[cx];
          xx.length > Ox && (hx[cx] = xx.substring(0, Ox), hx.length < Hx && hx.splice(cx + 1, 0, xx.substring(Ox)))
        }
      return hx.join("\n")
    }
  },
  39188: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      var Ox, rx, Kx, hx, cx, Jx, tx, Sx;
      return xx.name === Hx.name && ((null === (Ox = xx.attributes) || void 0 === Ox || null === (rx = Ox.customAttributes) || void 0 === rx ? void 0 : rx.stackKey) === (null === (Kx = Hx.attributes) || void 0 === Kx || null === (hx = Kx.customAttributes) || void 0 === hx ? void 0 : hx.stackKey) && (!0 !== (null === (cx = xx.attributes) || void 0 === cx || null === (Jx = cx.customAttributes) || void 0 === Jx ? void 0 : Jx.unstackable) && !0 !== (null === (tx = Hx.attributes) || void 0 === tx || null === (Sx = tx.customAttributes) || void 0 === Sx ? void 0 : Sx.unstackable)))
    }
    Ox.d(Hx, {
      c: () => rx
    })
  },
  10872: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      g: () => hx
    });
    var rx = Ox(10824);
    const Kx = "Air",
      hx = Object.freeze(new rx.f(Kx, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39278: (xx, Hx, Ox) => {
    function rx(xx) {
      return xx.includes("Leaf Bed")
    }

    function Kx(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !rx(xx)
    }

    function hx(xx) {
      return xx.includes(" Strongbed")
    }

    function cx(xx) {
      return rx(xx) || Kx(xx) || hx(xx)
    }
    Ox.d(Hx, {
      c: () => cx,
      d: () => rx,
      h: () => hx,
      i: () => Kx
    })
  },
  39273: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx
    });
    var rx = Ox(39278),
      Kx = Ox(10785);
    const hx = [],
      cx = [],
      Jx = [],
      tx = [];
    for (const Dx of Object.keys(Kx.p))(0, rx.d)(Dx) ? hx.push(Dx) : (0, rx.i)(Dx) && cx.push(Dx), (0, rx.h)(Dx) && Jx.push(Dx), (Dx.includes(" Bed Head") || Dx.includes(" Strongbed Head")) && tx.push(Dx);
    const Sx = {
      leafBeds: hx,
      woolBeds: cx,
      strongBeds: Jx,
      beds: [...hx, ...cx, ...Jx],
      bedHeads: tx,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7781: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx,
      i: () => Kx,
      m: () => tx,
      p: () => hx,
      q: () => Sx,
      s: () => rx,
      v: () => Jx
    });
    let rx = function(xx) {
        return xx[xx.DEFAULT = 0] = "DEFAULT", xx[xx.BOAT = 1] = "BOAT", xx[xx.GLIDER = 2] = "GLIDER", xx[xx.BALLOON = 3] = "BALLOON", xx[xx.SLEEPING = 4] = "SLEEPING", xx[xx.RIDING_MOB = 5] = "RIDING_MOB", xx[xx.CAR = 6] = "CAR", xx[xx.HOVERCRAFT = 7] = "HOVERCRAFT", xx
      }({}),
      Kx = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.OBSIDIAN = 1] = "OBSIDIAN", xx[xx.SPEED = 2] = "SPEED", xx
      }({}),
      hx = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.IRON = 1] = "IRON", xx[xx.GOLD = 2] = "GOLD", xx[xx.DIAMOND = 3] = "DIAMOND", xx
      }({}),
      cx = function(xx) {
        return xx[xx.YELLOW = 0] = "YELLOW", xx[xx.WHITE = 1] = "WHITE", xx[xx.RED = 2] = "RED", xx[xx.PURPLE = 3] = "PURPLE", xx[xx.PINK = 4] = "PINK", xx[xx.ORANGE = 5] = "ORANGE", xx[xx.MAGENTA = 6] = "MAGENTA", xx[xx.LIME = 7] = "LIME", xx[xx.LIGHT_GRAY = 8] = "LIGHT_GRAY", xx[xx.LIGHT_BLUE = 9] = "LIGHT_BLUE", xx[xx.GREEN = 10] = "GREEN", xx[xx.GRAY = 11] = "GRAY", xx[xx.CYAN = 12] = "CYAN", xx[xx.BROWN = 13] = "BROWN", xx[xx.BLUE = 14] = "BLUE", xx[xx.BLACK = 15] = "BLACK", xx
      }({}),
      Jx = function(xx) {
        return xx[xx.ROTATION_1 = 0] = "ROTATION_1", xx[xx.ROTATION_2 = 1] = "ROTATION_2", xx[xx.ROTATION_3 = 2] = "ROTATION_3", xx[xx.ROTATION_4 = 3] = "ROTATION_4", xx
      }({}),
      tx = function(xx) {
        return xx[xx.KART = 0] = "KART", xx[xx.OFF_ROADER = 1] = "OFF_ROADER", xx[xx.CAR = 2] = "CAR", xx[xx.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", xx[xx.ARMORED_CAR = 4] = "ARMORED_CAR", xx[xx.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", xx[xx.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", xx[xx.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", xx
      }({});
    rx.DEFAULT, rx.BOAT, Kx.SPEED, rx.GLIDER, hx.DIAMOND, rx.BALLOON, cx.BLACK, rx.SLEEPING, Jx.ROTATION_4, rx.RIDING_MOB, rx.CAR, tx.MOONSTONE_MINING_DRILL, rx.HOVERCRAFT;
    let Sx = function(xx) {
      return xx[xx.NORMAL = 0] = "NORMAL", xx[xx.GLIDING = 1] = "GLIDING", xx[xx.FLOATING = 2] = "FLOATING", xx
    }({})
  },
  35929: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);