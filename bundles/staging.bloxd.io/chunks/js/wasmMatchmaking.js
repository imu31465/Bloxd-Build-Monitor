export const id = 83;
export const ids = [83, 196];
export const modules = {
  40193: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ix,
      g: () => vx,
      i: () => wx,
      l: () => Yx,
      p: () => ax,
      r: () => dx,
      s: () => cx
    });
    var Zx = gx(36926),
      Px = gx(3903),
      Ux = gx(3911),
      bx = gx(11056),
      Fx = gx(1764),
      fx = gx(39751),
      zx = gx(74),
      kx = gx(92),
      sx = gx(1526);

    function ax() {
      var xx;
      return (0, Fx.h)(Px.i, (0, Px.E)()), (0, sx.jsx)(sx.Fragment, {
        children: null === (xx = (0, Px.E)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function wx(xx) {
      var px;
      let {
        show: gx
      } = xx;
      (0, Fx.h)(Px.i, (0, Px.E)());
      const fx = null === (px = (0, Px.E)()) || void 0 === px ? void 0 : px.menu;
      return (0, zx.useEffect)((() => {
        var xx;
        gx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, Ux.o)())
      }), [gx, fx]), (0, zx.useEffect)((() => gx ? (0, bx.f)(Ux.r, Ux.c) : void 0), [gx]), (0, sx.jsx)(Zx.b, {
        showing: gx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Nx = new Map;

    function lx(xx) {
      let px = Nx.get(xx);
      return px || (px = new fx.d, Nx.set(xx, px)), px
    }

    function Ix(xx) {
      let {
        placement: px = "bottom"
      } = xx;
      const gx = (0, zx.useRef)(null);
      return (0, zx.useLayoutEffect)((() => lx(px).claim(gx.current)), [px]), (0, sx.jsx)("div", {
        ref: gx,
        id: `clientGameHud-${px}`,
        style: {
          display: "contents"
        }
      })
    }

    function cx(xx) {
      return (0, fx.g)(lx(xx))
    }

    function vx(xx) {
      let {
        children: px,
        placement: gx = "bottom"
      } = xx;
      const Zx = cx(gx);
      return Zx ? (0, kx.createPortal)(px, Zx) : null
    }
    const dx = new fx.d;

    function Yx() {
      const xx = (0, fx.g)(dx);
      return (0, sx.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, sx.jsx)(Ix, {
          placement: "topCentre"
        })
      })
    }
  },
  40227: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ix,
      h: () => ox
    });
    gx(36889);
    var Zx = gx(74),
      Px = gx(1764),
      Ux = gx(2406),
      bx = gx(2473),
      Fx = gx(24),
      fx = gx(3876),
      zx = gx(40229),
      kx = gx(40234),
      sx = gx(36876),
      ax = gx(36884),
      wx = gx(36900),
      Nx = gx(36897);
    var lx = gx(1526);
    const Ix = (0, Zx.memo)((function() {
      var xx;
      const {
        isTouchScreen: px,
        clientEscMenuOptions: gx,
        scriptedCameraFacing: Ux,
        crosshairShownOverride: Ix,
        crosshairGameView: vx
      } = (0, Fx.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), dx = (0, fx.p)("gunshotOrigin"), Yx = (0, Zx.useRef)(null), qx = (0, Zx.useRef)(!1), [hx, nx] = (0, Zx.useState)(cx);
      (0, Px.g)("cameraZoomSet", nx), (0, Zx.useEffect)((() => {
        nx(cx())
      }), []);
      const Lx = (0, bx.g)("heldItemAim"),
        Tx = (0, wx.m)(),
        Cx = (0, fx.p)("_spectatorHud"),
        Bx = null !== (xx = null === Cx || void 0 === Cx ? void 0 : Cx.watchingId) && void 0 !== xx ? xx : null,
        ex = !0 === (null === Cx || void 0 === Cx ? void 0 : Cx.close),
        Xx = null === Cx || void 0 === Cx ? void 0 : Cx.viewedCrosshair,
        yx = null === Cx || void 0 === Cx ? void 0 : Cx.holdsGun,
        Dx = (0, Zx.useMemo)((() => function(xx, px) {
          if (null === xx || void 0 === xx || null === xx.watchingId || !xx.close) return null;
          const gx = void 0 === xx.viewedCrosshair ? null : (0, Nx.c)(xx.viewedCrosshair);
          return {
            settings: null !== gx && void 0 !== gx ? gx : px,
            gun: !0 === xx.holdsGun
          }
        }({
          watchingId: Bx,
          close: ex,
          viewedCrosshair: Xx,
          holdsGun: yx
        }, Tx)), [Bx, ex, Xx, yx, Tx]),
        Jx = null === Dx ? Lx.gun : Dx.gun,
        Qx = null === Dx ? Tx : Dx.settings,
        Kx = (0, Zx.useRef)(Qx);
      Kx.current = Qx;
      const Wx = (0, Zx.useRef)(!0);
      Wx.current = null === Dx;
      const [tx, Ox] = (0, Zx.useState)(!1);
      (0, Zx.useEffect)((() => (0, kx.f)("crosshairAccuracy", ox)), []), (0, Px.g)("mouseState", (xx => {
        let {
          isDown: px
        } = xx;
        const gx = px && Wx.current;
        qx.current = gx, Yx.current && (Yx.current.style.transform = (0, ax.f)(gx, Kx.current.growOnClick)), "shapes" === Kx.current.style && Ox(gx)
      }));
      const Vx = (0, sx.f)(px, gx.touchActionButtons),
        Mx = (0, zx.d)(vx, Ix);
      if (null !== Dx) {
        if (!1 === Mx) return null
      } else {
        if (!(null !== Mx && void 0 !== Mx ? Mx : (0, zx.h)(Lx, hx > 1, Vx, dx))) return null;
        if ("movement" === Ux || "cursor" === Ux) return null
      }
      return (0, lx.jsxs)(lx.Fragment, {
        children: [Jx && (0, lx.jsx)(Hx, {
          custom: Qx.forGuns && "shapes" === Qx.style ? Qx : null,
          touch: px,
          watched: null !== Dx
        }), !Jx && (0, lx.jsx)(ax.e, {
          settings: Qx,
          touch: px,
          pressRef: Yx,
          pressed: "shapes" === Qx.style ? tx : qx.current
        })]
      })
    }));

    function cx() {
      return Ux.gameBridge.lookup("cameraZoom", null)
    }
    const vx = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      dx = {
        current: null
      },
      Yx = {
        current: null
      };
    let qx = 0,
      hx = 0,
      nx = !1;

    function ox(xx) {
      hx = xx, vx[0].current || dx.current || Yx.current ? Cx(Lx()) : qx = xx
    }

    function Lx() {
      return nx ? 0 : hx
    }

    function Tx(xx) {
      return ((0, zx.e)(xx) - (0, zx.e)(0)) * window.innerHeight / 100
    }

    function Cx(xx) {
      var px;
      if (null === (px = Yx.current) || void 0 === px || px.call(Yx, Tx(xx)), vx[0].current) {
        const px = `${(0,zx.e)(xx)}vh`;
        vx[0].current.style.transform = `translateX(calc(0px - ${px}))`, vx[1].current.style.transform = `translateX(calc(0px + ${px}))`, vx[2].current.style.transform = `translateY(calc(0px - ${px}))`, vx[3].current.style.transform = `translateY(calc(0px + ${px}))`
      }
      dx.current && (dx.current.style.filter = `blur(${Math.round(xx/10)}px)`)
    }

    function Hx(xx) {
      let {
        custom: px,
        touch: gx,
        watched: Ux
      } = xx;
      const bx = (0, Px.h)("aimingOverlay", "none"),
        Fx = "1.2vh",
        fx = "0.3vh";
      (0, Zx.useEffect)((() => {
        qx && !nx && Cx(qx)
      }), []);
      const zx = (0, Zx.useRef)(null !== px),
        kx = (0, Zx.useRef)(!1);
      return (0, Zx.useLayoutEffect)((() => {
        var xx;
        (nx = Ux, px) ? null === (xx = Yx.current) || void 0 === xx || xx.call(Yx, Tx(Lx())): (zx.current || Ux || kx.current) && Cx(Lx());
        zx.current = null !== px, kx.current = Ux
      }), [px, Ux]), (0, Zx.useLayoutEffect)((() => () => {
        nx = !1
      }), []), (0, lx.jsxs)(lx.Fragment, {
        children: ["sniper" === bx && (0, lx.jsxs)("div", {
          ref: dx,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, lx.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, lx.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, lx.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, lx.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, lx.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === bx ? 0 : 1
          },
          children: [px && (0, lx.jsx)(ax.e, {
            settings: px,
            touch: gx,
            spreadRef: Yx
          }), !px && (0, lx.jsxs)(lx.Fragment, {
            children: [(0, lx.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Fx,
                height: fx,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: vx[0]
            }), (0, lx.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Fx,
                height: fx,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: vx[1]
            }), (0, lx.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: fx,
                height: Fx,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: vx[2]
            }), (0, lx.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: fx,
                height: Fx,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: vx[3]
            })]
          })]
        })]
      })
    }
  },
  36884: (xx, px, gx) => {
    gx.d(px, {
      e: () => lx,
      f: () => Nx
    });
    gx(36889);
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(74),
      bx = gx(36880);

    function Fx(xx, px) {
      return Math.max(1, Math.round(xx * px))
    }

    function fx(xx, px) {
      const gx = px * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Zx = function(xx, px) {
          if (xx.lines) return Fx(xx.lineThickness, px) % 2;
          if (xx.dot) return Fx(xx.dotSize, px) % 2;
          return zx(xx, px) % 2
        }(xx, px),
        Px = kx(xx.lineThickness * gx, Zx),
        Ux = Fx(xx.lineLength, gx),
        bx = Math.round(xx.gap * gx),
        fx = xx.outline > 0 ? Fx(xx.outline, gx) : 0,
        ax = [];
      if (xx.lines && (ax.push({
          x: Px + bx,
          y: 0,
          w: Ux,
          h: Px,
          arm: "right"
        }), ax.push({
          x: -bx - Ux,
          y: 0,
          w: Ux,
          h: Px,
          arm: "left"
        }), ax.push({
          x: 0,
          y: Px + bx,
          w: Px,
          h: Ux,
          arm: "down"
        }), xx.tStyle || ax.push({
          x: 0,
          y: -bx - Ux,
          w: Px,
          h: Ux,
          arm: "up"
        }), 0 === bx && ax.push({
          x: 0,
          y: 0,
          w: Px,
          h: Px
        })), xx.dot) {
        const px = kx(xx.dotSize * gx, Zx),
          Ux = xx.lines && 0 === bx && xx.dotSize > xx.lineThickness ? Math.max(px, Px + 2) : px,
          Fx = (Px - Ux) / 2;
        ax.push({
          x: Fx,
          y: Fx,
          w: Ux,
          h: Ux
        })
      }
      const wx = ax.map((xx => ({
        ...xx,
        x: xx.x - fx,
        y: xx.y - fx,
        w: xx.w + 2 * fx,
        h: xx.h + 2 * fx
      })));
      let Nx = null,
        lx = null;
      if (xx.circle) {
        const px = Fx(xx.circleThickness, gx),
          Ux = function(xx, px) {
            return xx + (xx % 2 === px ? 0 : 1)
          }(zx(xx, gx), Zx),
          bx = (Px - Ux) / 2;
        Nx = sx(bx, Ux, px), fx > 0 && (lx = sx(bx - fx, Ux + 2 * fx, px + 2 * fx))
      }
      return {
        cell: Px,
        fills: ax,
        outlines: fx > 0 ? wx : [],
        ring: Nx,
        ringOutline: lx
      }
    }

    function zx(xx, px) {
      return Math.round(xx.circleRadius * px * 2 + Fx(xx.circleThickness, px))
    }

    function kx(xx, px) {
      return Math.max(2 - px, 2 * Math.round((xx - px) / 2) + px)
    }

    function sx(xx, px, gx) {
      const Zx = 2 * gx >= px - 1;
      return {
        x: xx,
        y: xx,
        size: px,
        border: Math.min(gx, Math.floor(px / 2)),
        filled: Zx
      }
    }
    var ax = gx(1526);
    const wx = 1.4;

    function Nx(xx, px) {
      return xx && px ? `scale(${wx})` : "scale(1)"
    }

    function lx(xx) {
      return "classic" === xx.settings.style ? (0, ax.jsx)(vx, {
        ...xx
      }) : (0, ax.jsx)(Lx, {
        ...xx
      })
    }
    const Ix = .125;

    function cx(xx, px) {
      const gx = {};
      if (xx.color !== bx.d.color && (gx.color = (0, bx.h)(xx.color)), xx.opacity !== bx.d.opacity && (gx.opacity = xx.opacity / 100), xx.outline !== bx.d.outline || xx.outlineColor !== bx.d.outlineColor) {
        const px = xx.outline,
          Zx = (0, bx.h)(xx.outlineColor);
        gx.textShadow = px > 0 ? `-${px}px 0 ${Zx}, 0 ${px}px ${Zx}, ${px}px 0 ${Zx}, 0 -${px}px ${Zx}` : "none"
      }
      if (xx.size !== bx.d.size) {
        const Zx = xx.size / 100;
        gx.fontSize = px ? `calc(max(1.3rem, 18px) * ${Zx})` : `calc(1.3rem * ${Zx})`, gx.marginTop = `-${Ix}em`, gx.transformOrigin = `50% calc(50% + ${Ix}em)`
      }
      return gx
    }

    function vx(xx) {
      let {
        settings: px,
        touch: gx,
        inPreview: Zx,
        inEditor: Ux,
        pressed: bx = !1,
        pressRef: Fx
      } = xx;
      return (0, ax.jsx)("div", {
        className: Px()("Crosshair", {
          Touch: gx,
          CrosshairInPreview: Zx,
          CrosshairInEditor: Ux || Zx
        }),
        ref: Fx,
        style: {
          transform: Nx(bx, px.growOnClick),
          ...cx(px, gx)
        },
        children: "+"
      })
    }

    function dx(xx, px) {
      return xx / px + "px"
    }

    function Yx(xx, px, gx, Zx) {
      return {
        ...nx(xx, px, gx),
        width: dx(xx.w, gx),
        height: dx(xx.h, gx),
        background: Zx
      }
    }

    function qx(xx, px, gx) {
      return {
        left: dx(xx.x, px),
        top: dx(xx.y, px),
        width: dx(xx.size, px),
        height: dx(xx.size, px),
        borderWidth: dx(xx.border, px),
        borderColor: gx,
        background: xx.filled ? gx : void 0
      }
    }
    const hx = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function nx(xx, px, gx) {
      const [Zx, Px] = xx.arm ? hx[xx.arm] : [0, 0], Ux = Math.round(px * gx);
      return {
        left: dx(xx.x + Zx * Ux, gx),
        top: dx(xx.y + Px * Ux, gx)
      }
    }

    function ox(xx) {
      return xx.arm ? {
        "data-arm": xx.arm,
        "data-x": xx.x,
        "data-y": xx.y
      } : {}
    }

    function Lx(xx) {
      let {
        settings: px,
        inPreview: gx,
        inEditor: Zx,
        pressed: Fx = !1,
        spread: zx,
        spreadRef: kx
      } = xx;
      const sx = (0, Ux.useRef)(null),
        {
          box: Nx,
          dpr: lx
        } = function(xx) {
          const [px, gx] = (0, Ux.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Ux.useLayoutEffect)((() => {
            const px = xx.current;
            if (!px) return;
            const Zx = () => {
              const xx = px.getBoundingClientRect(),
                Zx = window.devicePixelRatio || 1;
              gx((px => px.dpr === Zx && px.box.left === xx.left && px.box.top === xx.top && px.box.width === xx.width && px.box.height === xx.height ? px : {
                box: {
                  left: xx.left,
                  top: xx.top,
                  width: xx.width,
                  height: xx.height
                },
                dpr: Zx
              }))
            };
            Zx();
            const Px = new ResizeObserver(Zx);
            return Px.observe(px), window.addEventListener("resize", Zx), window.addEventListener("scroll", Zx, !0), () => {
              Px.disconnect(), window.removeEventListener("resize", Zx), window.removeEventListener("scroll", Zx, !0)
            }
          }), [xx]), px
        }(sx),
        Ix = (0, Ux.useRef)(lx);
      Ix.current = lx;
      const cx = fx(px, lx, Fx && px.growOnClick ? wx : 1),
        vx = function(xx, px, gx) {
          const Zx = Math.round((xx.left + xx.width / 2) * gx - px / 2),
            Px = Math.round((xx.top + xx.height / 2) * gx - px / 2);
          return {
            x: Zx / gx - xx.left,
            y: Px / gx - xx.top
          }
        }(Nx, cx.cell, lx),
        dx = (0, bx.h)(px.color),
        hx = (0, bx.h)(px.outlineColor),
        Lx = (0, Ux.useRef)(0);
      (0, Ux.useLayoutEffect)((() => {
        if (kx) return kx.current = xx => {
          var px;
          Lx.current = xx, null === (px = sx.current) || void 0 === px || px.querySelectorAll("[data-arm]").forEach((px => {
            Object.assign(px.style, nx(function(xx) {
              return {
                x: Number(xx.dataset.x),
                y: Number(xx.dataset.y),
                arm: xx.dataset.arm
              }
            }(px), xx, Ix.current))
          }))
        }, () => {
          kx.current = null
        }
      }), [kx]);
      const Tx = null !== zx && void 0 !== zx ? zx : Lx.current;
      return (0, ax.jsx)("div", {
        ref: sx,
        className: Px()("CrosshairShapes", {
          CrosshairInPreview: gx,
          CrosshairInEditor: Zx || gx,
          CrosshairSpreads: void 0 !== kx
        }),
        children: (0, ax.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: vx.x,
            top: vx.y,
            opacity: px.opacity / 100
          },
          children: (0, ax.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [cx.ringOutline && (0, ax.jsx)("div", {
              className: "CrosshairRing",
              style: qx(cx.ringOutline, lx, hx)
            }), cx.outlines.map(((xx, px) => (0, ax.jsx)("div", {
              className: "CrosshairPart",
              ...ox(xx),
              style: Yx(xx, Tx, lx, hx)
            }, `o${px}`))), cx.ring && (0, ax.jsx)("div", {
              className: "CrosshairRing",
              style: qx(cx.ring, lx, dx)
            }), cx.fills.map(((xx, px) => (0, ax.jsx)("div", {
              className: "CrosshairPart",
              ...ox(xx),
              style: Yx(xx, Tx, lx, dx)
            }, `f${px}`)))]
          })
        })
      })
    }
  },
  36897: (xx, px, gx) => {
    gx.d(px, {
      b: () => kx,
      c: () => Ix,
      g: () => lx
    });
    var Zx = gx(36880);
    const Px = "XH1-",
      Ux = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      bx = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Fx = ["color", "outlineColor"],
      fx = 1 + 3 * Fx.length + bx.length + 1,
      zx = Math.ceil(8 * fx / Math.log2(62)),
      kx = Px.length + zx;

    function sx(xx) {
      let px = 90;
      for (const gx of xx) px = 31 * px + gx & 255;
      return px
    }
    const ax = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      wx = BigInt(ax.length);

    function Nx(xx, px) {
      let gx = 0n;
      for (const Px of xx) {
        const xx = ax.indexOf(Px);
        if (xx < 0) return null;
        gx = gx * wx + BigInt(xx)
      }
      if (gx >> BigInt(8 * px) !== 0n) return null;
      const Zx = [];
      for (let Px = 0; Px < px; Px++) Zx.unshift(Number(0xffn & gx)), gx >>= 8n;
      return Zx
    }

    function lx(xx) {
      let px = "shapes" === xx.style ? 1 : 0;
      Ux.forEach(((gx, Zx) => {
        xx[gx] && (px |= 1 << Zx + 1)
      }));
      const gx = [px];
      for (const Px of Fx) {
        const px = (0, Zx.g)(Px, xx[Px]);
        gx.push(px >> 16 & 255, px >> 8 & 255, 255 & px)
      }
      for (const Px of bx) {
        const {
          min: px,
          step: Ux
        } = Zx.c[Px];
        gx.push(Math.round(((0, Zx.g)(Px, xx[Px]) - px) / Ux))
      }
      return gx.push(sx(gx)), Px + function(xx, px) {
        let gx = 0n;
        for (const Px of xx) gx = gx << 8n | BigInt(Px);
        let Zx = "";
        for (let Px = 0; Px < px; Px++) Zx = ax[Number(gx % wx)] + Zx, gx /= wx;
        return Zx
      }(gx, zx)
    }

    function Ix(xx) {
      for (const px of xx.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${zx}})`, "gi"))) {
        const xx = cx(Nx(px[1], fx));
        if (xx) return xx
      }
      return null
    }

    function cx(xx) {
      if (!xx || xx.length !== fx || sx(xx.slice(0, -1)) !== xx[xx.length - 1]) return null;
      const px = xx[0],
        gx = {
          ...Zx.d,
          style: 1 & px ? "shapes" : "classic"
        };
      Ux.forEach(((xx, Zx) => {
        gx[xx] = 0 !== (px & 1 << Zx + 1)
      }));
      let Px = 1;
      for (const Zx of Fx) gx[Zx] = xx[Px] << 16 | xx[Px + 1] << 8 | xx[Px + 2], Px += 3;
      for (const Ux of bx) {
        const {
          min: px,
          step: bx
        } = Zx.c[Ux];
        gx[Ux] = (0, Zx.g)(Ux, px + xx[Px] * bx), Px++
      }
      return gx
    }
  },
  36880: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      d: () => Px,
      g: () => Ux,
      h: () => zx,
      l: () => fx,
      o: () => kx,
      r: () => Fx,
      u: () => bx
    });
    const Zx = {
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
      Px = Object.freeze({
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

    function Ux(xx, px) {
      var gx;
      const {
        min: Ux,
        max: bx,
        step: Fx
      } = Zx[xx];
      if (!Number.isFinite(px)) return Px[xx];
      const fx = (null !== (gx = String(Fx).split(".")[1]) && void 0 !== gx ? gx : "").length,
        zx = Number((Math.round(px / Fx) * Fx).toFixed(fx));
      return Math.min(bx, Math.max(Ux, zx))
    }

    function bx(xx, px, gx) {
      const Zx = "number" === typeof gx ? Ux(px, gx) : gx;
      return {
        ...xx,
        [px]: Zx
      }
    }

    function Fx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Px).every((Zx => gx.includes(Zx) || xx[Zx] === px[Zx]))
    }

    function fx(xx) {
      return Fx(xx, Px)
    }

    function zx(xx) {
      return `#${xx.toString(16).padStart(6,"0")}`
    }

    function kx(xx) {
      const px = /^#?([0-9a-f]{6})$/i.exec(xx.trim());
      return px ? parseInt(px[1], 16) : null
    }
  },
  36900: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      g: () => sx,
      j: () => ax,
      m: () => wx
    });
    var Zx = gx(74),
      Px = gx(47),
      Ux = gx(36897),
      bx = gx(36880);
    const Fx = "crosshairCode";
    let fx = null;
    const zx = new Set;

    function kx() {
      if (null === fx) {
        var xx;
        const px = Px.e.getItem(Fx);
        fx = null !== (xx = "string" === typeof px ? (0, Ux.c)(px) : null) && void 0 !== xx ? xx : bx.d
      }
      return fx
    }

    function sx(xx) {
      fx = xx, (0, bx.l)(xx) ? Px.e.removeItem(Fx) : Px.e.setItem(Fx, (0, Ux.g)(xx));
      for (const px of zx) px()
    }

    function ax(xx) {
      return zx.add(xx), () => {
        zx.delete(xx)
      }
    }

    function wx() {
      const [xx, px] = (0, Zx.useState)(kx);
      return (0, Zx.useEffect)((() => {
        const xx = () => {
          px(kx())
        };
        return xx(), ax(xx)
      }), []), xx
    }
  },
  11355: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      h: () => Fx
    });
    var Zx = gx(897),
      Px = gx(2042);
    class Ux {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(xx) || this.marks.set(xx, px)
      }
      markAnswer(xx, px) {
        this.mark("ahead" === xx ? "phase_ahead_answered" : "phase_own_answered", px.at);
        const gx = "ahead" === xx ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === px.askedAt || this.asks.has(gx) || this.asks.set(gx, {
          sentAtMs: px.askedAt,
          readAtMs: px.at
        })
      }
      arrivals() {
        return Zx.L.flatMap((xx => {
          const px = this.asks.get(xx),
            gx = void 0 === px ? void 0 : (0, Px.g)(px.sentAtMs, px.readAtMs);
          return void 0 === gx ? [] : [
            [xx, gx]
          ]
        }))
      }
      marked() {
        return Zx.L.flatMap((xx => {
          var px;
          const gx = null !== (px = this.marks.get(xx)) && void 0 !== px ? px : bx.marks.get(xx);
          return void 0 === gx ? [] : [
            [xx, gx]
          ]
        }))
      }
    }
    const bx = new Ux;

    function Fx(xx) {
      bx.mark(xx)
    }
  },
  40229: (xx, px, gx) => {
    function Zx(xx, px, gx, Zx) {
      return !(gx && !xx.aimable) && (!px || xx.gun && "head" !== Zx)
    }

    function Px(xx) {
      return Math.max(.1 * xx, 1)
    }

    function Ux(xx, px) {
      return !xx && px
    }
    gx.d(px, {
      d: () => Ux,
      e: () => Px,
      h: () => Zx
    })
  },
  40234: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      f: () => bx
    });
    let Zx = null;
    const Px = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Ux = {
        crosshairAccuracy: xx => {
          const px = Px.crosshairAccuracy.at(-1);
          px ? px.hook(xx) : Zx = xx
        },
        turnDamageIndicators: xx => {
          var px;
          null === (px = Px.turnDamageIndicators.at(-1)) || void 0 === px || px.hook(xx)
        },
        turnSoundCues: xx => {
          var px;
          null === (px = Px.turnSoundCues.at(-1)) || void 0 === px || px.hook(xx)
        }
      };

    function bx(xx, px) {
      const gx = {
          hook: px
        },
        bx = Px[xx];
      if (bx.push(gx), "crosshairAccuracy" === xx && null !== Zx) {
        const xx = Zx;
        Zx = null, Ux.crosshairAccuracy(xx)
      }
      return () => {
        const xx = bx.indexOf(gx); - 1 !== xx && bx.splice(xx, 1)
      }
    }

    function Fx() {
      return Ux
    }
  },
  36876: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      f: () => Px
    });
    var Zx = gx(24);

    function Px(xx, px) {
      return xx && !px
    }

    function Ux() {
      return Px(Zx.e.get("isTouchScreen"), Zx.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  11056: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Px
    });
    let Zx = null;
    const Px = function(xx) {
        const px = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zx = px, () => {
          Zx === px && (Zx = null)
        }
      },
      Ux = () => {
        var xx;
        return null !== (xx = Zx) && void 0 !== xx && xx.canCycle() ? Zx.cycle : null
      }
  },
  36762: (xx, px, gx) => {
    function Zx(xx, px) {
      return 0 === xx.length ? 0 : xx[Math.min(xx.length - 1, Math.floor(px * xx.length))]
    }

    function Px(xx) {
      return xx.toFixed(1)
    }
    gx.d(px, {
      e: () => Px,
      g: () => Zx
    })
  },
  39799: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      i: () => zx,
      m: () => bx,
      p: () => Fx
    });
    var Zx = gx(757),
      Px = gx(3009);

    function Ux(xx) {
      return xx === (0, Px.g)().pM ? (0, Px.g)().rM : xx
    }

    function bx(xx, px) {
      const gx = Ux(px);
      return String(gx) === String(xx.rM) ? xx.rM : gx
    }

    function Fx(xx) {
      return !(0, Zx.P)(xx) && Ux(xx) === (0, Px.g)().rM
    }
    const fx = "gravity";

    function zx() {
      return (0, Px.g)().physics[fx][1]
    }
  },
  39896: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      InGameUi: () => Tx.e,
      LobbyLeaderboard: () => Xx.d,
      loadCharacterCustomisationUI: () => yx,
      loadCharacterPreview: () => Dx,
      loadGameAheadOfCode: () => ex,
      matchmakeAndPlay: () => Wx,
      matchmakeForAhead: () => fx.h,
      setUpGame: () => Jx
    });
    var Zx = gx(1471),
      Px = gx(739),
      Ux = gx(24),
      bx = gx(39899),
      Fx = gx(39917),
      fx = gx(39924),
      zx = gx(2431),
      kx = gx(39953);

    function sx() {
      return !1 !== zx.d.get("canCustomiseChar")
    }
    let ax = !1;
    var wx = gx(1626),
      Nx = gx(6294),
      lx = gx(1480),
      Ix = gx(943),
      cx = gx(5621),
      vx = gx(6288),
      dx = gx(39908),
      Yx = gx(11348);

    function qx() {
      return {
        joinStarted: vx.c,
        language: lx.g.get().getCurrentLanguageCode()
      }
    }

    function hx() {
      return new Promise((xx => {
        (0, Nx.v)(xx)
      }))
    }

    function nx() {
      (0, vx.c)() || (0, Yx.loadWasmPlayAhead)().catch((xx => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", xx)
      }))
    }
    var ox = gx(5493),
      Lx = gx(1282);
    var Tx = gx(39965),
      Cx = gx(1005),
      Hx = gx(1596);
    let Bx = null;

    function ex(xx, px) {
      (Bx ??= (0, Hx.j)(Cx.n).then((xx => !0 === xx), (() => !1)), Bx).then((async gx => {
        if (!gx || !px()) return;
        const Zx = await (0, Yx.loadWasmPlay)();
        px() && Zx.loadGameAheadOfCode(xx, px)
      })).catch((() => {}))
    }
    var Xx = gx(40577);

    function yx() {
      return gx.e(257).then((() => gx(56532)))
    }

    function Dx() {
      return gx.e(652).then((() => gx(56534)))
    }
    async function Jx() {
      return await async function() {
        if ((0, Nx.e)()) {
          if ((0, dx.d)()) try {
            await (0, Nx.s)("wasm loads ahead");
            const xx = await (0, Yx.importClientLoad)();
            await Promise.race([xx.startLoadAheadOfJoin(qx()), hx()]), await (0, Nx.s)("wasm previews");
            const {
              pagePreviews: px
            } = await Promise.all([gx.e(180), gx.e(100), gx.e(245), gx.e(273), gx.e(104), gx.e(269), gx.e(164), gx.e(103), gx.e(165), gx.e(244), gx.e(55), gx.e(307), gx.e(80)]).then((() => gx(56545)));
            px().prefetch((0, Nx.e)() ? Nx.s : void 0)
          } catch (xx) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", xx)
          }
          await hx()
        }
      }(), (0, Yx.loadWasmPreviews)()
    }
    ax || (ax = !0, document.addEventListener("keydown", (xx => {
      (0, kx.b)(xx, sx)
    }))), (0, dx.d)() && (0, cx.d)((() => {
      (0, vx.c)() || (0, Yx.importClientLoad)().then((async xx => {
        if ((0, vx.c)()) return;
        const px = xx.startLoadAheadOfJoin(qx());
        (0, Ix.e)((() => {
          (0, vx.c)() || xx.probeWebgl2AheadOfJoin()
        })), await px, (0, Ix.e)(nx)
      }), (xx => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", xx)
      }))
    }));
    const Qx = Ux.e.get("router");
    null === Qx ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function xx(px) {
      if ((0, Lx.f)(px.state.location.pathname)) return void(0, Yx.loadWasmPlay)().catch((() => {}));
      const gx = px.subscribe((Zx => {
        (0, Lx.f)(Zx.location.pathname) && (gx(), (0, ox.g)().then((() => {
          xx(px)
        })))
      }))
    }(Qx), (0, Fx.e)(), (0, bx.d)();
    const Kx = (0, fx.e)((async function(xx, px) {
      let {
        place: gx,
        userContext: Ux,
        direct: bx,
        matchedAt: Fx,
        rematch: fx
      } = xx;
      const zx = bx ? 1 / 0 : Fx;
      let kx;
      try {
        kx = await (0, Yx.loadWasmPlay)()
      } catch (sx) {
        return console.error("The wasm client did not load:", sx), (0, wx.p)({
          websocketUrl: null
        }), Zx.b.errorWithCode(String(sx), Px.i.CONNECT_TO_GAME_SERVER, {
          error: sx,
          severity: px.aborted ? "low" : "medium",
          Fx: px.aborted
        })
      }
      return kx.playWasmGame({
        userContext: Ux,
        place: gx,
        matchedAt: zx,
        rematch: fx
      }, px)
    }));

    function Wx() {
      return (0, Yx.loadWasmPlay)().catch((() => {})), Kx(...arguments)
    }
  },
  11348: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      importClientLoad: () => sx,
      loadWasmPlay: () => Nx,
      loadWasmPlayAhead: () => lx,
      loadWasmPreviews: () => Ix
    });
    var Zx = gx(5206),
      Px = gx(2884),
      Ux = gx(2738),
      bx = gx(6264),
      Fx = gx(4595),
      fx = gx(6288),
      zx = gx(11355);
    let kx = null;

    function sx() {
      return Promise.all([gx.e(100), gx.e(119), gx.e(147), gx.e(269), gx.e(164), gx.e(165), gx.e(274), gx.e(79)]).then((() => gx(44742)))
    }

    function ax() {
      return Promise.all([gx.e(96), gx.e(100), gx.e(119), gx.e(147), gx.e(269), gx.e(164), gx.e(165), gx.e(244), gx.e(193), gx.e(307), gx.e(118), gx.e(274), gx.e(258), gx.e(342), gx.e(84)]).then((() => gx(44776)))
    }

    function wx() {
      Promise.all([gx.e(93), gx.e(97), gx.e(94), gx.e(98), gx.e(95), gx.e(96), gx.e(119), gx.e(340), gx.e(115), gx.e(341), gx.e(230), gx.e(275), gx.e(258), gx.e(60)]).then((() => gx(44931))).catch((() => {}))
    }

    function Nx() {
      return bx.c.cancelDownloadForJoin(), (0, Fx.e)(), (0, Px.f)(), (0, fx.e)(), (0, Ux.i)(), wx(), sx().then((xx => {
        let {
          startJoinLoad: px
        } = xx;
        px()
      }), (() => {})), kx ??= ax().then((xx => ((0, zx.h)("phase_chunk"), xx.startWasmPlay(), (0, zx.h)("phase_start"), xx.followPageUiPack((xx => {
        Zx.c.showGamePack(xx)
      })), xx)), (xx => {
        throw kx = null, xx
      })), kx
    }

    function lx() {
      return wx(), gx.e(139).then((() => gx(44979))).catch((() => {})), ax().then((() => {
        (0, zx.h)("phase_chunk")
      }))
    }

    function Ix() {
      return ax().then((xx => {
        xx.startWasmPreviews(), xx.prefetchWasmPreviews()
      }))
    }
  },
  39751: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    var Zx = gx(74);
    class Px {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function Ux(xx) {
      const [px, gx] = (0, Zx.useState)((() => xx.get()));
      return (0, Zx.useEffect)((() => (gx(xx.get()), xx.subscribe((() => {
        gx(xx.get())
      })))), [xx]), px
    }
  },
  39935: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      f: () => kx,
      i: () => wx,
      j: () => sx
    });
    var Zx = gx(488),
      Px = gx(1056),
      Ux = gx(1064),
      bx = gx(47);
    const Fx = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fx = "playSessionGameNameWithVariation",
      zx = "wasMatchmakePlayer";

    function kx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g;
      (0, Ux.h)(xx, Fx)
    }

    function sx() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).setItem(zx, !0)
    }

    function ax() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g;
      return (0, Ux.c)(xx, Fx)
    }

    function wx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bx.g;
      const gx = (0, Ux.c)(px, Fx),
        kx = function(xx) {
          const px = xx.getItem(fx);
          return "string" !== typeof px ? null : px
        }(px),
        sx = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).getItem(zx)
        }(px);
      let ax;
      return ax = null !== gx && null !== kx && (0, Ux.f)(px, Fx) && function(xx, px, gx) {
          const Px = (0, Zx.ac)(xx),
            Ux = (0, Zx.ac)(px),
            bx = (0, Zx.Zb)(xx),
            Fx = (0, Zx.Zb)(px);
          return !(Px !== Ux || !gx) || Px === Ux && bx === Fx
        }(kx, xx, sx) ? gx : (0, Px.e)(), (0, Ux.l)(px, Fx, ax), px.setItem(fx, xx),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).removeItem(zx)
        }(px), ax
    }
  },
  39933: (xx, px, gx) => {
    gx.d(px, {
      c: () => nx,
      f: () => ox
    });
    var Zx = gx(775),
      Px = gx(142),
      Ux = gx(1031),
      bx = gx(766),
      Fx = gx(3574),
      fx = gx(488),
      zx = gx(779),
      kx = gx(1046),
      sx = gx(1085),
      ax = gx(6084),
      wx = gx(110),
      Nx = gx(825),
      lx = gx(2157),
      Ix = gx(806),
      cx = gx(39935),
      vx = gx(47),
      dx = gx(1061),
      Yx = gx(1033),
      qx = gx(39475),
      hx = gx(1626);

    function nx() {
      var xx, px;
      return [...null !== (xx = navigator.languages) && void 0 !== xx ? xx : [null !== (px = navigator.language) && void 0 !== px ? px : "none"], "En-GB"]
    }

    function ox(xx, px, gx, ox, Lx) {
      const Tx = (0, Zx.l)(px) ? (0, Zx.r)(px) : null,
        Cx = xx.isLoggedIn() && void 0 !== (0, Px.d)(Ux.o, Nx.siteUsed) ? (0, Yx.f)() : null,
        {
          review: Hx
        } = (0, hx.c)(),
        Bx = {
          cookies: (0, lx.getAllCookiesForGameNameWithVariation)(px),
          isMobile: (0, wx.isMobile)(),
          isUsingCustomGameTexturePack: null !== Tx && Lx(Tx),
          generalCookies: {
            joinDiscord: !!vx.e.getItem("DiscordPressed"),
            newGo: ax.b,
            ...xx.getMetricsCookies(),
            trafficCode: ox,
            compliance: wx.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, wx.getBrowserName)(),
            version: (0, wx.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, wx.getPlatformType)(),
            deviceType: (0, Ix.d)()
          },
          isLoggedIn: xx.isLoggedIn(),
          lobbyName: gx,
          languages: nx(),
          version: bx.e,
          siteUsed: Nx.siteUsed,
          subsiteUsed: Nx.subsiteUsed,
          playSessionId: (0, cx.i)(px),
          visitSessionId: (0, dx.getVisitSessionId)(),
          clientReason: kx.s.reason,
          budgetBasis: (0, qx.j)(),
          utcOffsetMinutes: (0, Fx.h)(),
          ...null !== sx.o && {
            diagClaim: sx.o.claimId
          },
          ...null !== Cx && {
            webGpuLoss: Cx
          },
          ...null !== Hx && {
            review: Hx
          }
        };
      return null !== Tx && (0, fx.Wc)(Tx) ? (Bx.lobbyName = (0, Zx.j)(Tx, (0, Zx.n)(px), gx), {
        roomName: `classic_${zx.e}`,
        joinOptions: Bx
      }) : {
        roomName: px,
        joinOptions: Bx
      }
    }
  },
  39780: (xx, px, gx) => {
    gx.d(px, {
      c: () => Tx
    });
    var Zx = gx(39782),
      Px = gx(909),
      Ux = gx(6900),
      bx = gx(39788),
      Fx = gx(39790),
      fx = gx(39846),
      zx = gx(39799),
      kx = gx(505),
      sx = gx.n(kx),
      ax = gx(3009),
      wx = gx(39840),
      Nx = gx(32),
      lx = gx(24),
      Ix = gx(39806),
      cx = gx(39815),
      vx = gx(39817),
      dx = gx(39819),
      Yx = gx(39831),
      qx = gx(39833),
      hx = gx(39836);
    const nx = new Set(["note"]);
    const ox = {
      stop: () => ox,
      fade: () => ox,
      rate: () => ox,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ox,
      setPannerAttr: () => ox,
      setPosition: () => ox,
      setMuffle: () => ox
    };
    class Lx {
      constructor(xx) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new fx.m, this._howl = (0, Fx.countDecodesAs)(new Ux.Howl({
          src: [...(0, Zx.w)(xx).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = this._howl.play(bx.c);
        xx && this._howl.loop(!0, px);
        let gx = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), px);
        const Zx = {
          stop: () => {
            var xx;
            return null === (xx = this.liveHowl()) || void 0 === xx || xx.stop(px), Zx
          },
          fade: (xx, gx, Px) => {
            var Ux;
            return null === (Ux = this.liveHowl()) || void 0 === Ux || Ux.fade(xx, gx, Px, px), Zx
          },
          rate: xx => {
            var gx;
            return null === (gx = this.liveHowl()) || void 0 === gx || gx.rate(xx, px), Zx
          },
          stopsAtOnce: () => this._howl.playing(px) && !this._howl._playLock,
          isAlive: () => {
            const xx = this._howl._soundById(px);
            return !this._loadFailed && !!xx && !xx._ended
          },
          getDurationMs: () => this._howl._soundById(px) ? 1e3 * this._howl.duration(px) / this._howl.rate(px) : 0,
          getVolume: () => gx * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => gx,
          setRelativeVolume: xx => {
            var Px;
            if (xx > 1) throw new Error("Volume should be <= 1");
            return gx = lx.e.get("soundOnFromAd") ? xx : 0, null === (Px = this.liveHowl()) || void 0 === Px || Px.volume(Math.min(1, gx * this._volumeMultiplier.getTotalMultipliedVal()), px), Zx
          },
          setPannerAttr: xx => {
            let {
              coneInnerAngle: gx,
              coneOuterAngle: Px = 360,
              coneOuterGain: Ux,
              distanceModel: bx,
              maxDistance: Fx,
              panningModel: fx,
              refDistance: zx,
              rolloffFactor: kx
            } = xx;
            return this._setPannerAttr({
              id: px,
              coneInnerAngle: gx,
              coneOuterAngle: Px,
              coneOuterGain: Ux,
              distanceModel: bx,
              maxDistance: Fx,
              panningModel: fx,
              refDistance: zx,
              rolloffFactor: kx
            }), Zx
          },
          setPosition: xx => {
            var gx;
            return null === (gx = this.liveHowl()) || void 0 === gx || gx.pos(xx[2], xx[1], xx[0], px), Zx
          },
          setMuffle: xx => {
            const gx = this.liveHowl();
            return gx && (0, hx.b)(gx, px, xx), Zx
          }
        };
        return Zx
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, bx.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(xx) {
        this._volumeMultiplier.setMultiplierType("globalVolume", xx), this._howl.volume(xx)
      }
      _setPannerAttr(xx) {
        let {
          id: px,
          coneInnerAngle: gx = 360,
          coneOuterAngle: Zx = 360,
          coneOuterGain: Px = 0,
          distanceModel: Ux = "inverse",
          maxDistance: bx = 1e3,
          panningModel: Fx = "HRTF",
          refDistance: fx = wx.h,
          rolloffFactor: zx = 1
        } = xx;
        const kx = this.liveHowl();
        if (null === kx) return;
        kx.pannerAttr({
          coneOuterAngle: Zx
        }, px);
        const sx = {
          coneInnerAngle: gx,
          coneOuterAngle: Zx,
          coneOuterGain: Px,
          distanceModel: Ux,
          maxDistance: bx,
          panningModel: Fx,
          refDistance: fx,
          rolloffFactor: zx
        };
        kx.pannerAttr(sx, px)
      }
    }
    const Tx = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ix.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Nx.m.subscribe("appManagerUpdated|soundVolume", (xx => {
          const px = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const gx of px) gx.setGlobalVolume(xx)
        }))
      }
      play(xx, px) {
        var gx;
        let Ux, bx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (gx = (0, ax.g)()) || void 0 === gx ? void 0 : gx.rM,
          Fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wx.d,
          fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : wx.h,
          kx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Nx;
        (0, ax.g)() ? Ux = !!Array.isArray(bx) || (0, zx.e)(bx) !== (null === (Nx = (0, ax.g)()) || void 0 === Nx ? void 0 : Nx.rM): Ux = !1;
        const lx = (0, Zx.l)(xx),
          cx = this.loadSound(Ux ? this.spatialSounds : this.stereoSounds, xx);
        if (!Ux) {
          const xx = cx.play(kx);
          return xx.setRelativeVolume(px), xx
        }
        const vx = (0, ax.g)(),
          dx = Array.isArray(bx) ? bx : vx.ZH.Qq(bx),
          Yx = vx.ZH.Qq(vx.rM);
        if (!dx || sx().sqrDist(dx, Yx) > Fx * Fx) return ox;
        let hx;
        if (!kx) {
          if (!this.spatialVoices.admit({
              group: nx.has(lx) ? null : (0, Ix.h)(xx),
              loudness: (0, Ix.d)(px, sx().Gb(dx, Yx), fx),
              startMs: performance.now(),
              getDurationMs: () => {
                var xx, px;
                return null !== (xx = null === (px = hx) || void 0 === px ? void 0 : px.getDurationMs()) && void 0 !== xx ? xx : 0
              },
              isAlive: () => {
                var xx, px;
                return null !== (xx = null === (px = hx) || void 0 === px ? void 0 : px.isAlive()) && void 0 !== xx && xx
              },
              canStop: () => {
                var xx, px;
                return null !== (xx = null === (px = hx) || void 0 === px ? void 0 : px.stopsAtOnce()) && void 0 !== xx && xx
              },
              stop: () => {
                var xx;
                null === (xx = hx) || void 0 === xx || xx.stop()
              }
            })) return ox
        }
        return hx = cx.play(kx), hx.setRelativeVolume(px), hx.setPannerAttr({
          refDistance: fx
        }), hx.setPosition([dx[0], dx[1] + Px.f.hc * Px.f.playerEyeToHeightRatio, dx[2]]), !kx && (0, qx.h)() && (0, qx.f)(lx, xx, dx[0] - Yx[0], dx[2] - Yx[2]), hx
      }
      preload(xx) {
        const px = (0, Zx.r)(xx) ? [xx] : (0, Zx.z)(xx);
        if (0 === px.length) throw new Error(`Invalid sound name ${xx} (no sound has it or starts with it)`);
        for (const gx of px) this.loadSound(this.stereoSounds, gx)
      }
      preloadAtIdle(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dx.d;
        const gx = xx.filter((xx => !this.idlePreloads.has(xx)));
        for (const Px of gx) this.idlePreloads.add(Px);
        const Zx = this.idlePreloadGeneration;
        (0, vx.b)(gx, {
          ...px,
          Fx: () => Zx !== this.idlePreloadGeneration,
          fetchFile: xx => {
            this.idlePreloads.delete(xx);
            try {
              return this.preload(xx), Promise.resolve()
            } catch (px) {
              return Promise.reject(px)
            }
          }
        })
      }
      loadSound(xx, px) {
        const gx = xx[px];
        if (gx) return gx;
        const Px = this.makeSound(xx, px);
        for (const bx of null !== (Ux = (0, Zx.s)(px)) && void 0 !== Ux ? Ux : []) {
          var Ux;
          xx[bx] || this.makeSound(xx, bx)
        }
        return Px
      }
      makeSound(xx, px) {
        (0, dx.f)(px);
        const gx = new Lx(px);
        return gx.setGlobalVolume(lx.e.get("soundVolume")), xx[px] = gx, gx
      }
      freeSoundsAfterGame() {
        (0, Yx.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const xx of [this.stereoSounds, this.spatialSounds])
          for (const [px, gx] of Object.entries(xx)) !cx.d.has((0, Zx.l)(px)) && gx.loaded() && (gx.unloadOnceIdle(), delete xx[px])
      }
    }
  },
  40359: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(142);
    const Px = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function Ux(xx) {
      return (0, Zx.d)(Px, xx)
    }
  },
  39382: (xx, px, gx) => {
    gx.d(px, {
      A: () => Ux,
      B: () => kx,
      F: () => sx,
      J: () => lx,
      L: () => Ix,
      M: () => cx,
      O: () => dx,
      b: () => Px,
      e: () => wx,
      i: () => bx,
      l: () => Nx,
      p: () => vx,
      s: () => ax,
      w: () => Yx
    });
    var Zx = gx(2355);
    const Px = [{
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

    function Ux(xx) {
      return (0, Zx.v)(xx.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function bx(xx, px) {
      const {
        numLines: gx,
        charsPerLine: Zx
      } = Px[px];
      return qx(xx, gx, Zx, !1)
    }
    const Fx = 7 / 8,
      fx = .25,
      zx = 8;

    function kx(xx, px) {
      return {
        width: Math.min(xx, zx) - 2 * fx,
        height: Math.min(px, zx) - 2 * fx
      }
    }

    function sx(xx, px, gx) {
      const Zx = kx(xx, px),
        {
          numLines: Ux,
          charsPerLine: bx
        } = Px[gx];
      return {
        numLines: Math.max(1, Math.floor(Ux / Fx * Zx.height)),
        charsPerLine: Math.max(1, Math.floor(bx * Zx.width))
      }
    }

    function ax(xx, px, gx, Zx) {
      const {
        numLines: Px,
        charsPerLine: Ux
      } = sx(gx, Zx, px);
      return qx(xx, Px, Ux, !1)
    }
    const wx = 32e3;

    function Nx(xx) {
      return xx.slice(0, wx)
    }
    const lx = 512e3,
      Ix = 64,
      cx = lx;

    function vx(xx, px) {
      const gx = Math.max(0, cx - px),
        Zx = Math.min(lx, gx);
      return xx.slice(0, Zx)
    }
    const dx = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      wk: {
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

    function Yx(xx, px) {
      const {
        numLines: gx,
        charsPerLine: Zx
      } = dx[px];
      return qx(xx, gx, Zx, !1)
    }

    function qx(xx, px, gx, Zx, Px) {
      (Px || Zx) && (xx = xx.slice(0, null !== Px && void 0 !== Px ? Px : px * gx));
      const Ux = xx.split("\n");
      if (Ux.length > px && Ux.splice(px, Ux.length - px), !Zx)
        for (let bx = 0; bx < Ux.length; bx++) {
          const xx = Ux[bx];
          xx.length > gx && (Ux[bx] = xx.substring(0, gx), Ux.length < px && Ux.splice(bx + 1, 0, xx.substring(gx)))
        }
      return Ux.join("\n")
    }
  },
  40357: (xx, px, gx) => {
    function Zx(xx, px) {
      var gx, Zx, Px, Ux, bx, Fx, fx, zx;
      return xx.name === px.name && ((null === (gx = xx.attributes) || void 0 === gx || null === (Zx = gx.customAttributes) || void 0 === Zx ? void 0 : Zx.stackKey) === (null === (Px = px.attributes) || void 0 === Px || null === (Ux = Px.customAttributes) || void 0 === Ux ? void 0 : Ux.stackKey) && (!0 !== (null === (bx = xx.attributes) || void 0 === bx || null === (Fx = bx.customAttributes) || void 0 === Fx ? void 0 : Fx.unstackable) && !0 !== (null === (fx = px.attributes) || void 0 === fx || null === (zx = fx.customAttributes) || void 0 === zx ? void 0 : zx.unstackable)))
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  11772: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Ux
    });
    var Zx = gx(11705);
    const Px = "Air",
      Ux = Object.freeze(new Zx.e(Px, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40496: (xx, px, gx) => {
    function Zx(xx) {
      return xx.includes("Leaf Bed")
    }

    function Px(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !Zx(xx)
    }

    function Ux(xx) {
      return xx.includes(" Strongbed")
    }

    function bx(xx) {
      return Zx(xx) || Px(xx) || Ux(xx)
    }
    gx.d(px, {
      c: () => bx,
      g: () => Zx,
      j: () => Ux,
      m: () => Px
    })
  },
  40490: (xx, px, gx) => {
    gx.d(px, {
      d: () => zx
    });
    var Zx = gx(40496),
      Px = gx(11659);
    const Ux = [],
      bx = [],
      Fx = [],
      fx = [];
    for (const kx of Object.keys(Px.k))(0, Zx.g)(kx) ? Ux.push(kx) : (0, Zx.m)(kx) && bx.push(kx), (0, Zx.j)(kx) && Fx.push(kx), (kx.includes(" Bed Head") || kx.includes(" Strongbed Head")) && fx.push(kx);
    const zx = {
      leafBeds: Ux,
      woolBeds: bx,
      strongBeds: Fx,
      beds: [...Ux, ...bx, ...Fx],
      bedHeads: fx,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8539: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      g: () => Px,
      j: () => fx,
      n: () => Ux,
      q: () => zx,
      s: () => Zx,
      t: () => Fx
    });
    let Zx = function(xx) {
        return xx[xx.DEFAULT = 0] = "DEFAULT", xx[xx.BOAT = 1] = "BOAT", xx[xx.GLIDER = 2] = "GLIDER", xx[xx.BALLOON = 3] = "BALLOON", xx[xx.SLEEPING = 4] = "SLEEPING", xx[xx.RIDING_MOB = 5] = "RIDING_MOB", xx[xx.CAR = 6] = "CAR", xx[xx.HOVERCRAFT = 7] = "HOVERCRAFT", xx
      }({}),
      Px = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.OBSIDIAN = 1] = "OBSIDIAN", xx[xx.SPEED = 2] = "SPEED", xx
      }({}),
      Ux = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.IRON = 1] = "IRON", xx[xx.GOLD = 2] = "GOLD", xx[xx.DIAMOND = 3] = "DIAMOND", xx
      }({}),
      bx = function(xx) {
        return xx[xx.YELLOW = 0] = "YELLOW", xx[xx.WHITE = 1] = "WHITE", xx[xx.RED = 2] = "RED", xx[xx.PURPLE = 3] = "PURPLE", xx[xx.PINK = 4] = "PINK", xx[xx.ORANGE = 5] = "ORANGE", xx[xx.MAGENTA = 6] = "MAGENTA", xx[xx.LIME = 7] = "LIME", xx[xx.LIGHT_GRAY = 8] = "LIGHT_GRAY", xx[xx.LIGHT_BLUE = 9] = "LIGHT_BLUE", xx[xx.GREEN = 10] = "GREEN", xx[xx.GRAY = 11] = "GRAY", xx[xx.CYAN = 12] = "CYAN", xx[xx.BROWN = 13] = "BROWN", xx[xx.BLUE = 14] = "BLUE", xx[xx.BLACK = 15] = "BLACK", xx
      }({}),
      Fx = function(xx) {
        return xx[xx.ROTATION_1 = 0] = "ROTATION_1", xx[xx.ROTATION_2 = 1] = "ROTATION_2", xx[xx.ROTATION_3 = 2] = "ROTATION_3", xx[xx.ROTATION_4 = 3] = "ROTATION_4", xx
      }({}),
      fx = function(xx) {
        return xx[xx.KART = 0] = "KART", xx[xx.OFF_ROADER = 1] = "OFF_ROADER", xx[xx.CAR = 2] = "CAR", xx[xx.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", xx[xx.ARMORED_CAR = 4] = "ARMORED_CAR", xx[xx.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", xx[xx.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", xx[xx.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", xx
      }({});
    Zx.DEFAULT, Zx.BOAT, Px.SPEED, Zx.GLIDER, Ux.DIAMOND, Zx.BALLOON, bx.BLACK, Zx.SLEEPING, Fx.ROTATION_4, Zx.RIDING_MOB, Zx.CAR, fx.MOONSTONE_MINING_DRILL, Zx.HOVERCRAFT;
    let zx = function(xx) {
      return xx[xx.NORMAL = 0] = "NORMAL", xx[xx.GLIDING = 1] = "GLIDING", xx[xx.FLOATING = 2] = "FLOATING", xx
    }({})
  },
  36889: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);