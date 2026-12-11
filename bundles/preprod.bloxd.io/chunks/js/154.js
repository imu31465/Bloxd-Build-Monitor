export const id = 154;
export const ids = [154];
export const modules = {
  40725: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Yx,
      c: () => Ax
    });
    Hx(37426);
    var Kx = Hx(76),
      rx = Hx(1766),
      vx = Hx(2437),
      Bx = Hx(2487),
      ox = Hx(25),
      fx = Hx(4028),
      cx = Hx(40732),
      Tx = Hx(40739),
      px = Hx(37408),
      hx = Hx(37417),
      Px = Hx(37437),
      Zx = Hx(37430);
    var jx = Hx(1482);
    const Yx = (0, Kx.memo)((function() {
      var xx;
      const {
        isTouchScreen: Ex,
        clientEscMenuOptions: Hx,
        scriptedCameraFacing: vx,
        crosshairShownOverride: Yx,
        crosshairGameView: dx
      } = (0, ox.j)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Gx = (0, fx.l)("gunshotOrigin"), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)(!1), [Rx, tx] = (0, Kx.useState)(Sx);
      (0, rx.g)("cameraZoomSet", tx), (0, Kx.useEffect)((() => {
        tx(Sx())
      }), []);
      const bx = (0, Bx.m)("heldItemAim"),
        Qx = (0, Px.k)(),
        nx = (0, fx.l)("_spectatorHud"),
        Dx = null !== (xx = null === nx || void 0 === nx ? void 0 : nx.watchingId) && void 0 !== xx ? xx : null,
        Fx = !0 === (null === nx || void 0 === nx ? void 0 : nx.close),
        Xx = null === nx || void 0 === nx ? void 0 : nx.viewedCrosshair,
        qx = null === nx || void 0 === nx ? void 0 : nx.holdsGun,
        gx = (0, Kx.useMemo)((() => function(xx, Ex) {
          if (null === xx || void 0 === xx || null === xx.watchingId || !xx.close) return null;
          const Hx = void 0 === xx.viewedCrosshair ? null : (0, Zx.c)(xx.viewedCrosshair);
          return {
            settings: null !== Hx && void 0 !== Hx ? Hx : Ex,
            gun: !0 === xx.holdsGun
          }
        }({
          watchingId: Dx,
          close: Fx,
          viewedCrosshair: Xx,
          holdsGun: qx
        }, Qx)), [Dx, Fx, Xx, qx, Qx]),
        Vx = null === gx ? bx.gun : gx.gun,
        Ix = null === gx ? Qx : gx.settings,
        lx = (0, Kx.useRef)(Ix);
      lx.current = Ix;
      const yx = (0, Kx.useRef)(!0);
      yx.current = null === gx;
      const [Ux, kx] = (0, Kx.useState)(!1);
      (0, Kx.useEffect)((() => (0, Tx.f)("crosshairAccuracy", Ax)), []), (0, rx.g)("mouseState", (xx => {
        let {
          isDown: Ex
        } = xx;
        const Hx = Ex && yx.current;
        ax.current = Hx, ux.current && (ux.current.style.transform = (0, hx.f)(Hx, lx.current.growOnClick)), "shapes" === lx.current.style && kx(Hx)
      }));
      const Mx = (0, px.c)(Ex, Hx.touchActionButtons),
        Jx = (0, cx.b)(dx, Yx);
      if (null !== gx) {
        if (!1 === Jx) return null
      } else {
        if (!(null !== Jx && void 0 !== Jx ? Jx : (0, cx.g)(bx, Rx > 1, Mx, Gx))) return null;
        if ("movement" === vx || "cursor" === vx) return null
      }
      return (0, jx.jsxs)(jx.Fragment, {
        children: [Vx && (0, jx.jsx)(wx, {
          custom: Ix.forGuns && "shapes" === Ix.style ? Ix : null,
          touch: Ex,
          watched: null !== gx
        }), !Vx && (0, jx.jsx)(hx.d, {
          settings: Ix,
          touch: Ex,
          pressRef: ux,
          pressed: "shapes" === Ix.style ? Ux : ax.current
        })]
      })
    }));

    function Sx() {
      return vx.gameBridge.lookup("cameraZoom", null)
    }
    const dx = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Gx = {
        current: null
      },
      ux = {
        current: null
      };
    let ax = 0,
      Rx = 0,
      tx = !1;

    function Ax(xx) {
      Rx = xx, dx[0].current || Gx.current || ux.current ? nx(bx()) : ax = xx
    }

    function bx() {
      return tx ? 0 : Rx
    }

    function Qx(xx) {
      return ((0, cx.f)(xx) - (0, cx.f)(0)) * window.innerHeight / 100
    }

    function nx(xx) {
      var Ex;
      if (null === (Ex = ux.current) || void 0 === Ex || Ex.call(ux, Qx(xx)), dx[0].current) {
        const Ex = `${(0,cx.f)(xx)}vh`;
        dx[0].current.style.transform = `translateX(calc(0px - ${Ex}))`, dx[1].current.style.transform = `translateX(calc(0px + ${Ex}))`, dx[2].current.style.transform = `translateY(calc(0px - ${Ex}))`, dx[3].current.style.transform = `translateY(calc(0px + ${Ex}))`
      }
      Gx.current && (Gx.current.style.filter = `blur(${Math.round(xx/10)}px)`)
    }

    function wx(xx) {
      let {
        custom: Ex,
        touch: Hx,
        watched: vx
      } = xx;
      const Bx = (0, rx.j)("aimingOverlay", "none"),
        ox = "1.2vh",
        fx = "0.3vh";
      (0, Kx.useEffect)((() => {
        ax && !tx && nx(ax)
      }), []);
      const cx = (0, Kx.useRef)(null !== Ex),
        Tx = (0, Kx.useRef)(!1);
      return (0, Kx.useLayoutEffect)((() => {
        var xx;
        (tx = vx, Ex) ? null === (xx = ux.current) || void 0 === xx || xx.call(ux, Qx(bx())): (cx.current || vx || Tx.current) && nx(bx());
        cx.current = null !== Ex, Tx.current = vx
      }), [Ex, vx]), (0, Kx.useLayoutEffect)((() => () => {
        tx = !1
      }), []), (0, jx.jsxs)(jx.Fragment, {
        children: ["sniper" === Bx && (0, jx.jsxs)("div", {
          ref: Gx,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, jx.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, jx.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, jx.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, jx.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, jx.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Bx ? 0 : 1
          },
          children: [Ex && (0, jx.jsx)(hx.d, {
            settings: Ex,
            touch: Hx,
            spreadRef: ux
          }), !Ex && (0, jx.jsxs)(jx.Fragment, {
            children: [(0, jx.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ox,
                height: fx,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: dx[0]
            }), (0, jx.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ox,
                height: fx,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: dx[1]
            }), (0, jx.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: fx,
                height: ox,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: dx[2]
            }), (0, jx.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: fx,
                height: ox,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: dx[3]
            })]
          })]
        })]
      })
    }
  },
  37417: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => jx,
      f: () => Zx
    });
    Hx(37426);
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(37414);

    function ox(xx, Ex) {
      return Math.max(1, Math.round(xx * Ex))
    }

    function fx(xx, Ex) {
      const Hx = Ex * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Kx = function(xx, Ex) {
          if (xx.lines) return ox(xx.lineThickness, Ex) % 2;
          if (xx.dot) return ox(xx.dotSize, Ex) % 2;
          return cx(xx, Ex) % 2
        }(xx, Ex),
        rx = Tx(xx.lineThickness * Hx, Kx),
        vx = ox(xx.lineLength, Hx),
        Bx = Math.round(xx.gap * Hx),
        fx = xx.outline > 0 ? ox(xx.outline, Hx) : 0,
        hx = [];
      if (xx.lines && (hx.push({
          x: rx + Bx,
          y: 0,
          w: vx,
          h: rx,
          arm: "right"
        }), hx.push({
          x: -Bx - vx,
          y: 0,
          w: vx,
          h: rx,
          arm: "left"
        }), hx.push({
          x: 0,
          y: rx + Bx,
          w: rx,
          h: vx,
          arm: "down"
        }), xx.tStyle || hx.push({
          x: 0,
          y: -Bx - vx,
          w: rx,
          h: vx,
          arm: "up"
        }), 0 === Bx && hx.push({
          x: 0,
          y: 0,
          w: rx,
          h: rx
        })), xx.dot) {
        const Ex = Tx(xx.dotSize * Hx, Kx),
          vx = xx.lines && 0 === Bx && xx.dotSize > xx.lineThickness ? Math.max(Ex, rx + 2) : Ex,
          ox = (rx - vx) / 2;
        hx.push({
          x: ox,
          y: ox,
          w: vx,
          h: vx
        })
      }
      const Px = hx.map((xx => ({
        ...xx,
        x: xx.x - fx,
        y: xx.y - fx,
        w: xx.w + 2 * fx,
        h: xx.h + 2 * fx
      })));
      let Zx = null,
        jx = null;
      if (xx.circle) {
        const Ex = ox(xx.circleThickness, Hx),
          vx = function(xx, Ex) {
            return xx + (xx % 2 === Ex ? 0 : 1)
          }(cx(xx, Hx), Kx),
          Bx = (rx - vx) / 2;
        Zx = px(Bx, vx, Ex), fx > 0 && (jx = px(Bx - fx, vx + 2 * fx, Ex + 2 * fx))
      }
      return {
        cell: rx,
        fills: hx,
        outlines: fx > 0 ? Px : [],
        ring: Zx,
        ringOutline: jx
      }
    }

    function cx(xx, Ex) {
      return Math.round(xx.circleRadius * Ex * 2 + ox(xx.circleThickness, Ex))
    }

    function Tx(xx, Ex) {
      return Math.max(2 - Ex, 2 * Math.round((xx - Ex) / 2) + Ex)
    }

    function px(xx, Ex, Hx) {
      const Kx = 2 * Hx >= Ex - 1;
      return {
        x: xx,
        y: xx,
        size: Ex,
        border: Math.min(Hx, Math.floor(Ex / 2)),
        filled: Kx
      }
    }
    var hx = Hx(1482);
    const Px = 1.4;

    function Zx(xx, Ex) {
      return xx && Ex ? `scale(${Px})` : "scale(1)"
    }

    function jx(xx) {
      return "classic" === xx.settings.style ? (0, hx.jsx)(dx, {
        ...xx
      }) : (0, hx.jsx)(bx, {
        ...xx
      })
    }
    const Yx = .125;

    function Sx(xx, Ex) {
      const Hx = {};
      if (xx.color !== Bx.f.color && (Hx.color = (0, Bx.k)(xx.color)), xx.opacity !== Bx.f.opacity && (Hx.opacity = xx.opacity / 100), xx.outline !== Bx.f.outline || xx.outlineColor !== Bx.f.outlineColor) {
        const Ex = xx.outline,
          Kx = (0, Bx.k)(xx.outlineColor);
        Hx.textShadow = Ex > 0 ? `-${Ex}px 0 ${Kx}, 0 ${Ex}px ${Kx}, ${Ex}px 0 ${Kx}, 0 -${Ex}px ${Kx}` : "none"
      }
      if (xx.size !== Bx.f.size) {
        const Kx = xx.size / 100;
        Hx.fontSize = Ex ? `calc(max(1.3rem, 18px) * ${Kx})` : `calc(1.3rem * ${Kx})`, Hx.marginTop = `-${Yx}em`, Hx.transformOrigin = `50% calc(50% + ${Yx}em)`
      }
      return Hx
    }

    function dx(xx) {
      let {
        settings: Ex,
        touch: Hx,
        inPreview: Kx,
        inEditor: vx,
        pressed: Bx = !1,
        pressRef: ox
      } = xx;
      return (0, hx.jsx)("div", {
        className: rx()("Crosshair", {
          Touch: Hx,
          CrosshairInPreview: Kx,
          CrosshairInEditor: vx || Kx
        }),
        ref: ox,
        style: {
          transform: Zx(Bx, Ex.growOnClick),
          ...Sx(Ex, Hx)
        },
        children: "+"
      })
    }

    function Gx(xx, Ex) {
      return xx / Ex + "px"
    }

    function ux(xx, Ex, Hx, Kx) {
      return {
        ...tx(xx, Ex, Hx),
        width: Gx(xx.w, Hx),
        height: Gx(xx.h, Hx),
        background: Kx
      }
    }

    function ax(xx, Ex, Hx) {
      return {
        left: Gx(xx.x, Ex),
        top: Gx(xx.y, Ex),
        width: Gx(xx.size, Ex),
        height: Gx(xx.size, Ex),
        borderWidth: Gx(xx.border, Ex),
        borderColor: Hx,
        background: xx.filled ? Hx : void 0
      }
    }
    const Rx = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function tx(xx, Ex, Hx) {
      const [Kx, rx] = xx.arm ? Rx[xx.arm] : [0, 0], vx = Math.round(Ex * Hx);
      return {
        left: Gx(xx.x + Kx * vx, Hx),
        top: Gx(xx.y + rx * vx, Hx)
      }
    }

    function Ax(xx) {
      return xx.arm ? {
        "data-arm": xx.arm,
        "data-x": xx.x,
        "data-y": xx.y
      } : {}
    }

    function bx(xx) {
      let {
        settings: Ex,
        inPreview: Hx,
        inEditor: Kx,
        pressed: ox = !1,
        spread: cx,
        spreadRef: Tx
      } = xx;
      const px = (0, vx.useRef)(null),
        {
          box: Zx,
          dpr: jx
        } = function(xx) {
          const [Ex, Hx] = (0, vx.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, vx.useLayoutEffect)((() => {
            const Ex = xx.current;
            if (!Ex) return;
            const Kx = () => {
              const xx = Ex.getBoundingClientRect(),
                Kx = window.devicePixelRatio || 1;
              Hx((Ex => Ex.dpr === Kx && Ex.box.left === xx.left && Ex.box.top === xx.top && Ex.box.width === xx.width && Ex.box.height === xx.height ? Ex : {
                box: {
                  left: xx.left,
                  top: xx.top,
                  width: xx.width,
                  height: xx.height
                },
                dpr: Kx
              }))
            };
            Kx();
            const rx = new ResizeObserver(Kx);
            return rx.observe(Ex), window.addEventListener("resize", Kx), window.addEventListener("scroll", Kx, !0), () => {
              rx.disconnect(), window.removeEventListener("resize", Kx), window.removeEventListener("scroll", Kx, !0)
            }
          }), [xx]), Ex
        }(px),
        Yx = (0, vx.useRef)(jx);
      Yx.current = jx;
      const Sx = fx(Ex, jx, ox && Ex.growOnClick ? Px : 1),
        dx = function(xx, Ex, Hx) {
          const Kx = Math.round((xx.left + xx.width / 2) * Hx - Ex / 2),
            rx = Math.round((xx.top + xx.height / 2) * Hx - Ex / 2);
          return {
            x: Kx / Hx - xx.left,
            y: rx / Hx - xx.top
          }
        }(Zx, Sx.cell, jx),
        Gx = (0, Bx.k)(Ex.color),
        Rx = (0, Bx.k)(Ex.outlineColor),
        bx = (0, vx.useRef)(0);
      (0, vx.useLayoutEffect)((() => {
        if (Tx) return Tx.current = xx => {
          var Ex;
          bx.current = xx, null === (Ex = px.current) || void 0 === Ex || Ex.querySelectorAll("[data-arm]").forEach((Ex => {
            Object.assign(Ex.style, tx(function(xx) {
              return {
                x: Number(xx.dataset.x),
                y: Number(xx.dataset.y),
                arm: xx.dataset.arm
              }
            }(Ex), xx, Yx.current))
          }))
        }, () => {
          Tx.current = null
        }
      }), [Tx]);
      const Qx = null !== cx && void 0 !== cx ? cx : bx.current;
      return (0, hx.jsx)("div", {
        ref: px,
        className: rx()("CrosshairShapes", {
          CrosshairInPreview: Hx,
          CrosshairInEditor: Kx || Hx,
          CrosshairSpreads: void 0 !== Tx
        }),
        children: (0, hx.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: dx.x,
            top: dx.y,
            opacity: Ex.opacity / 100
          },
          children: (0, hx.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Sx.ringOutline && (0, hx.jsx)("div", {
              className: "CrosshairRing",
              style: ax(Sx.ringOutline, jx, Rx)
            }), Sx.outlines.map(((xx, Ex) => (0, hx.jsx)("div", {
              className: "CrosshairPart",
              ...Ax(xx),
              style: ux(xx, Qx, jx, Rx)
            }, `o${Ex}`))), Sx.ring && (0, hx.jsx)("div", {
              className: "CrosshairRing",
              style: ax(Sx.ring, jx, Gx)
            }), Sx.fills.map(((xx, Ex) => (0, hx.jsx)("div", {
              className: "CrosshairPart",
              ...Ax(xx),
              style: ux(xx, Qx, jx, Gx)
            }, `f${Ex}`)))]
          })
        })
      })
    }
  },
  37430: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx,
      c: () => Yx,
      f: () => jx
    });
    var Kx = Hx(37414);
    const rx = "XH1-",
      vx = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Bx = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      ox = ["color", "outlineColor"],
      fx = 1 + 3 * ox.length + Bx.length + 1,
      cx = Math.ceil(8 * fx / Math.log2(62)),
      Tx = rx.length + cx;

    function px(xx) {
      let Ex = 90;
      for (const Hx of xx) Ex = 31 * Ex + Hx & 255;
      return Ex
    }
    const hx = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Px = BigInt(hx.length);

    function Zx(xx, Ex) {
      let Hx = 0n;
      for (const rx of xx) {
        const xx = hx.indexOf(rx);
        if (xx < 0) return null;
        Hx = Hx * Px + BigInt(xx)
      }
      if (Hx >> BigInt(8 * Ex) !== 0n) return null;
      const Kx = [];
      for (let rx = 0; rx < Ex; rx++) Kx.unshift(Number(0xffn & Hx)), Hx >>= 8n;
      return Kx
    }

    function jx(xx) {
      let Ex = "shapes" === xx.style ? 1 : 0;
      vx.forEach(((Hx, Kx) => {
        xx[Hx] && (Ex |= 1 << Kx + 1)
      }));
      const Hx = [Ex];
      for (const rx of ox) {
        const Ex = (0, Kx.g)(rx, xx[rx]);
        Hx.push(Ex >> 16 & 255, Ex >> 8 & 255, 255 & Ex)
      }
      for (const rx of Bx) {
        const {
          min: Ex,
          step: vx
        } = Kx.c[rx];
        Hx.push(Math.round(((0, Kx.g)(rx, xx[rx]) - Ex) / vx))
      }
      return Hx.push(px(Hx)), rx + function(xx, Ex) {
        let Hx = 0n;
        for (const rx of xx) Hx = Hx << 8n | BigInt(rx);
        let Kx = "";
        for (let rx = 0; rx < Ex; rx++) Kx = hx[Number(Hx % Px)] + Kx, Hx /= Px;
        return Kx
      }(Hx, cx)
    }

    function Yx(xx) {
      for (const Ex of xx.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${cx}})`, "gi"))) {
        const xx = Sx(Zx(Ex[1], fx));
        if (xx) return xx
      }
      return null
    }

    function Sx(xx) {
      if (!xx || xx.length !== fx || px(xx.slice(0, -1)) !== xx[xx.length - 1]) return null;
      const Ex = xx[0],
        Hx = {
          ...Kx.f,
          style: 1 & Ex ? "shapes" : "classic"
        };
      vx.forEach(((xx, Kx) => {
        Hx[xx] = 0 !== (Ex & 1 << Kx + 1)
      }));
      let rx = 1;
      for (const Kx of ox) Hx[Kx] = xx[rx] << 16 | xx[rx + 1] << 8 | xx[rx + 2], rx += 3;
      for (const vx of Bx) {
        const {
          min: Ex,
          step: Bx
        } = Kx.c[vx];
        Hx[vx] = (0, Kx.g)(vx, Ex + xx[rx] * Bx), rx++
      }
      return Hx
    }
  },
  37414: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx,
      f: () => rx,
      g: () => vx,
      k: () => cx,
      m: () => fx,
      n: () => Tx,
      o: () => ox,
      s: () => Bx
    });
    const Kx = {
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
      rx = Object.freeze({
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

    function vx(xx, Ex) {
      var Hx;
      const {
        min: vx,
        max: Bx,
        step: ox
      } = Kx[xx];
      if (!Number.isFinite(Ex)) return rx[xx];
      const fx = (null !== (Hx = String(ox).split(".")[1]) && void 0 !== Hx ? Hx : "").length,
        cx = Number((Math.round(Ex / ox) * ox).toFixed(fx));
      return Math.min(Bx, Math.max(vx, cx))
    }

    function Bx(xx, Ex, Hx) {
      const Kx = "number" === typeof Hx ? vx(Ex, Hx) : Hx;
      return {
        ...xx,
        [Ex]: Kx
      }
    }

    function ox(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(rx).every((Kx => Hx.includes(Kx) || xx[Kx] === Ex[Kx]))
    }

    function fx(xx) {
      return ox(xx, rx)
    }

    function cx(xx) {
      return `#${xx.toString(16).padStart(6,"0")}`
    }

    function Tx(xx) {
      const Ex = /^#?([0-9a-f]{6})$/i.exec(xx.trim());
      return Ex ? parseInt(Ex[1], 16) : null
    }
  },
  37437: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Tx,
      f: () => px,
      g: () => hx,
      k: () => Px
    });
    var Kx = Hx(76),
      rx = Hx(42),
      vx = Hx(37430),
      Bx = Hx(37414);
    const ox = "crosshairCode";
    let fx = null;
    const cx = new Set;

    function Tx() {
      if (null === fx) {
        var xx;
        const Ex = rx.j.getItem(ox);
        fx = null !== (xx = "string" === typeof Ex ? (0, vx.c)(Ex) : null) && void 0 !== xx ? xx : Bx.f
      }
      return fx
    }

    function px(xx) {
      fx = xx, (0, Bx.m)(xx) ? rx.j.removeItem(ox) : rx.j.setItem(ox, (0, vx.f)(xx));
      for (const Ex of cx) Ex()
    }

    function hx(xx) {
      return cx.add(xx), () => {
        cx.delete(xx)
      }
    }

    function Px() {
      const [xx, Ex] = (0, Kx.useState)(Tx);
      return (0, Kx.useEffect)((() => {
        const xx = () => {
          Ex(Tx())
        };
        return xx(), hx(xx)
      }), []), xx
    }
  },
  40732: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx, Kx) {
      return !(Hx && !xx.aimable) && (!Ex || xx.gun && "head" !== Kx)
    }

    function rx(xx) {
      return Math.max(.1 * xx, 1)
    }

    function vx(xx, Ex) {
      return !xx && Ex
    }
    Hx.d(Ex, {
      b: () => vx,
      f: () => rx,
      g: () => Kx
    })
  },
  40739: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      f: () => Bx
    });
    let Kx = null;
    const rx = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      vx = {
        crosshairAccuracy: xx => {
          const Ex = rx.crosshairAccuracy.at(-1);
          Ex ? Ex.hook(xx) : Kx = xx
        },
        turnDamageIndicators: xx => {
          var Ex;
          null === (Ex = rx.turnDamageIndicators.at(-1)) || void 0 === Ex || Ex.hook(xx)
        },
        turnSoundCues: xx => {
          var Ex;
          null === (Ex = rx.turnSoundCues.at(-1)) || void 0 === Ex || Ex.hook(xx)
        }
      };

    function Bx(xx, Ex) {
      const Hx = {
          hook: Ex
        },
        Bx = rx[xx];
      if (Bx.push(Hx), "crosshairAccuracy" === xx && null !== Kx) {
        const xx = Kx;
        Kx = null, vx.crosshairAccuracy(xx)
      }
      return () => {
        const xx = Bx.indexOf(Hx); - 1 !== xx && Bx.splice(xx, 1)
      }
    }

    function ox() {
      return vx
    }
  },
  37408: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      c: () => rx
    });
    var Kx = Hx(25);

    function rx(xx, Ex) {
      return xx && !Ex
    }

    function vx() {
      return rx(Kx.d.get("isTouchScreen"), Kx.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  11533: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return 0 === xx.length ? 0 : xx[Math.min(xx.length - 1, Math.floor(Ex * xx.length))]
    }

    function rx(xx) {
      return xx.toFixed(1)
    }
    Hx.d(Ex, {
      c: () => rx,
      f: () => Kx
    })
  },
  40309: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx
    });
    var Kx = Hx(3130);

    function rx(xx) {
      return xx === (0, Kx.e)().XM ? (0, Kx.e)().gM : xx
    }
  },
  40301: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Qx
    });
    var Kx = Hx(12032),
      rx = Hx(873),
      vx = Hx(7234),
      Bx = Hx(12026),
      ox = Hx(40304),
      fx = Hx(40364),
      cx = Hx(40309),
      Tx = Hx(480),
      px = Hx.n(Tx),
      hx = Hx(3130),
      Px = Hx(40357),
      Zx = Hx(30),
      jx = Hx(25),
      Yx = Hx(40318),
      Sx = Hx(40327),
      dx = Hx(40329),
      Gx = Hx(40332),
      ux = Hx(40340),
      ax = Hx(40346),
      Rx = Hx(40354);
    const tx = new Set(["note"]);
    const Ax = {
      stop: () => Ax,
      fade: () => Ax,
      rate: () => Ax,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ax,
      setPannerAttr: () => Ax,
      setPosition: () => Ax,
      setMuffle: () => Ax
    };
    class bx {
      constructor(xx) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new fx.h, this._howl = (0, ox.countDecodesAs)(new vx.Howl({
          src: [...(0, Kx.s)(xx).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ex = this._howl.play(Bx.d);
        xx && this._howl.loop(!0, Ex);
        let Hx = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Ex);
        const Kx = {
          stop: () => {
            var xx;
            return null === (xx = this.liveHowl()) || void 0 === xx || xx.stop(Ex), Kx
          },
          fade: (xx, Hx, rx) => {
            var vx;
            return null === (vx = this.liveHowl()) || void 0 === vx || vx.fade(xx, Hx, rx, Ex), Kx
          },
          rate: xx => {
            var Hx;
            return null === (Hx = this.liveHowl()) || void 0 === Hx || Hx.rate(xx, Ex), Kx
          },
          stopsAtOnce: () => this._howl.playing(Ex) && !this._howl._playLock,
          isAlive: () => {
            const xx = this._howl._soundById(Ex);
            return !this._loadFailed && !!xx && !xx._ended
          },
          getDurationMs: () => this._howl._soundById(Ex) ? 1e3 * this._howl.duration(Ex) / this._howl.rate(Ex) : 0,
          getVolume: () => Hx * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Hx,
          setRelativeVolume: xx => {
            var rx;
            if (xx > 1) throw new Error("Volume should be <= 1");
            return Hx = jx.d.get("soundOnFromAd") ? xx : 0, null === (rx = this.liveHowl()) || void 0 === rx || rx.volume(Math.min(1, Hx * this._volumeMultiplier.getTotalMultipliedVal()), Ex), Kx
          },
          setPannerAttr: xx => {
            let {
              coneInnerAngle: Hx,
              coneOuterAngle: rx = 360,
              coneOuterGain: vx,
              distanceModel: Bx,
              maxDistance: ox,
              panningModel: fx,
              refDistance: cx,
              rolloffFactor: Tx
            } = xx;
            return this._setPannerAttr({
              id: Ex,
              coneInnerAngle: Hx,
              coneOuterAngle: rx,
              coneOuterGain: vx,
              distanceModel: Bx,
              maxDistance: ox,
              panningModel: fx,
              refDistance: cx,
              rolloffFactor: Tx
            }), Kx
          },
          setPosition: xx => {
            var Hx;
            return null === (Hx = this.liveHowl()) || void 0 === Hx || Hx.pos(xx[2], xx[1], xx[0], Ex), Kx
          },
          setMuffle: xx => {
            const Hx = this.liveHowl();
            return Hx && (0, Rx.c)(Hx, Ex, xx), Kx
          }
        };
        return Kx
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Bx.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(xx) {
        this._volumeMultiplier.setMultiplierType("globalVolume", xx), this._howl.volume(xx)
      }
      _setPannerAttr(xx) {
        let {
          id: Ex,
          coneInnerAngle: Hx = 360,
          coneOuterAngle: Kx = 360,
          coneOuterGain: rx = 0,
          distanceModel: vx = "inverse",
          maxDistance: Bx = 1e3,
          panningModel: ox = "HRTF",
          refDistance: fx = Px.d,
          rolloffFactor: cx = 1
        } = xx;
        const Tx = this.liveHowl();
        if (null === Tx) return;
        Tx.pannerAttr({
          coneOuterAngle: Kx
        }, Ex);
        const px = {
          coneInnerAngle: Hx,
          coneOuterAngle: Kx,
          coneOuterGain: rx,
          distanceModel: vx,
          maxDistance: Bx,
          panningModel: ox,
          refDistance: fx,
          rolloffFactor: cx
        };
        Tx.pannerAttr(px, Ex)
      }
    }
    const Qx = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Yx.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zx.l.subscribe("appManagerUpdated|soundVolume", (xx => {
          const Ex = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Hx of Ex) Hx.setGlobalVolume(xx)
        }))
      }
      play(xx, Ex) {
        var Hx;
        let vx, Bx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Hx = (0, hx.e)()) || void 0 === Hx ? void 0 : Hx.gM,
          ox = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Px.b,
          fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Px.d,
          Tx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Zx;
        (0, hx.e)() ? vx = !!Array.isArray(Bx) || (0, cx.e)(Bx) !== (null === (Zx = (0, hx.e)()) || void 0 === Zx ? void 0 : Zx.gM): vx = !1;
        const jx = (0, Kx.k)(xx),
          Sx = this.loadSound(vx ? this.spatialSounds : this.stereoSounds, xx);
        if (!vx) {
          const xx = Sx.play(Tx);
          return xx.setRelativeVolume(Ex), xx
        }
        const dx = (0, hx.e)(),
          Gx = Array.isArray(Bx) ? Bx : dx.uF.kG(Bx),
          ux = dx.uF.kG(dx.gM);
        if (!Gx || px().sqrDist(Gx, ux) > ox * ox) return Ax;
        let Rx;
        if (!Tx) {
          if (!this.spatialVoices.admit({
              group: tx.has(jx) ? null : (0, Yx.f)(xx),
              loudness: (0, Yx.e)(Ex, px().aB(Gx, ux), fx),
              startMs: performance.now(),
              getDurationMs: () => {
                var xx, Ex;
                return null !== (xx = null === (Ex = Rx) || void 0 === Ex ? void 0 : Ex.getDurationMs()) && void 0 !== xx ? xx : 0
              },
              isAlive: () => {
                var xx, Ex;
                return null !== (xx = null === (Ex = Rx) || void 0 === Ex ? void 0 : Ex.isAlive()) && void 0 !== xx && xx
              },
              canStop: () => {
                var xx, Ex;
                return null !== (xx = null === (Ex = Rx) || void 0 === Ex ? void 0 : Ex.stopsAtOnce()) && void 0 !== xx && xx
              },
              stop: () => {
                var xx;
                null === (xx = Rx) || void 0 === xx || xx.stop()
              }
            })) return Ax
        }
        return Rx = Sx.play(Tx), Rx.setRelativeVolume(Ex), Rx.setPannerAttr({
          refDistance: fx
        }), Rx.setPosition([Gx[0], Gx[1] + rx.f.oP * rx.f.playerEyeToHeightRatio, Gx[2]]), !Tx && (0, ax.f)() && (0, ax.e)(jx, xx, Gx[0] - ux[0], Gx[2] - ux[2]), Rx
      }
      preload(xx) {
        const Ex = (0, Kx.p)(xx) ? [xx] : (0, Kx.v)(xx);
        if (0 === Ex.length) throw new Error(`Invalid sound name ${xx} (no sound has it or starts with it)`);
        for (const Hx of Ex) this.loadSound(this.stereoSounds, Hx)
      }
      preloadAtIdle(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx.e;
        const Hx = xx.filter((xx => !this.idlePreloads.has(xx)));
        for (const rx of Hx) this.idlePreloads.add(rx);
        const Kx = this.idlePreloadGeneration;
        (0, dx.d)(Hx, {
          ...Ex,
          SK: () => Kx !== this.idlePreloadGeneration,
          fetchFile: xx => {
            this.idlePreloads.delete(xx);
            try {
              return this.preload(xx), Promise.resolve()
            } catch (Ex) {
              return Promise.reject(Ex)
            }
          }
        })
      }
      loadSound(xx, Ex) {
        const Hx = xx[Ex];
        if (Hx) return Hx;
        const rx = this.makeSound(xx, Ex);
        for (const Bx of null !== (vx = (0, Kx.r)(Ex)) && void 0 !== vx ? vx : []) {
          var vx;
          xx[Bx] || this.makeSound(xx, Bx)
        }
        return rx
      }
      makeSound(xx, Ex) {
        (0, Gx.h)(Ex);
        const Hx = new bx(Ex);
        return Hx.setGlobalVolume(jx.d.get("soundVolume")), xx[Ex] = Hx, Hx
      }
      freeSoundsAfterGame() {
        (0, ux.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const xx of [this.stereoSounds, this.spatialSounds])
          for (const [Ex, Hx] of Object.entries(xx)) !Sx.e.has((0, Kx.k)(Ex)) && Hx.loaded() && (Hx.unloadOnceIdle(), delete xx[Ex])
      }
    }
  },
  40834: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    var Kx = Hx(142);
    const rx = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function vx(xx) {
      return (0, Kx.b)(rx, xx)
    }
  },
  40830: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      var Hx, Kx, rx, vx, Bx, ox, fx, cx;
      return xx.name === Ex.name && ((null === (Hx = xx.attributes) || void 0 === Hx || null === (Kx = Hx.customAttributes) || void 0 === Kx ? void 0 : Kx.stackKey) === (null === (rx = Ex.attributes) || void 0 === rx || null === (vx = rx.customAttributes) || void 0 === vx ? void 0 : vx.stackKey) && (!0 !== (null === (Bx = xx.attributes) || void 0 === Bx || null === (ox = Bx.customAttributes) || void 0 === ox ? void 0 : ox.unstackable) && !0 !== (null === (fx = Ex.attributes) || void 0 === fx || null === (cx = fx.customAttributes) || void 0 === cx ? void 0 : cx.unstackable)))
    }
    Hx.d(Ex, {
      c: () => Kx
    })
  },
  40937: (xx, Ex, Hx) => {
    function Kx(xx) {
      return xx.includes("Leaf Bed")
    }

    function rx(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !Kx(xx)
    }

    function vx(xx) {
      return xx.includes(" Strongbed")
    }

    function Bx(xx) {
      return Kx(xx) || rx(xx) || vx(xx)
    }
    Hx.d(Ex, {
      d: () => Bx,
      h: () => Kx,
      k: () => vx,
      n: () => rx
    })
  },
  40932: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox
    });
    var Kx = Hx(40937),
      rx = Hx(12047);
    let vx = null;

    function Bx() {
      if (null !== vx) return vx;
      const xx = [],
        Ex = [],
        Hx = [],
        Bx = [];
      for (const vx of Object.keys(rx.o))(0, Kx.h)(vx) ? xx.push(vx) : (0, Kx.n)(vx) && Ex.push(vx), (0, Kx.k)(vx) && Hx.push(vx), (vx.includes(" Bed Head") || vx.includes(" Strongbed Head")) && Bx.push(vx);
      return vx = {
        leafBeds: xx,
        woolBeds: Ex,
        strongBeds: Hx,
        beds: [...xx, ...Ex, ...Hx],
        bedHeads: Bx
      }, vx
    }
    const ox = {
      get leafBeds() {
        return Bx().leafBeds
      },
      get woolBeds() {
        return Bx().woolBeds
      },
      get strongBeds() {
        return Bx().strongBeds
      },
      get beds() {
        return Bx().beds
      },
      get bedHeads() {
        return Bx().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8841: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      h: () => rx,
      j: () => fx,
      n: () => vx,
      p: () => cx,
      r: () => Kx,
      v: () => ox
    });
    let Kx = function(xx) {
        return xx[xx.DEFAULT = 0] = "DEFAULT", xx[xx.BOAT = 1] = "BOAT", xx[xx.GLIDER = 2] = "GLIDER", xx[xx.BALLOON = 3] = "BALLOON", xx[xx.SLEEPING = 4] = "SLEEPING", xx[xx.RIDING_MOB = 5] = "RIDING_MOB", xx[xx.CAR = 6] = "CAR", xx[xx.HOVERCRAFT = 7] = "HOVERCRAFT", xx
      }({}),
      rx = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.OBSIDIAN = 1] = "OBSIDIAN", xx[xx.SPEED = 2] = "SPEED", xx
      }({}),
      vx = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.IRON = 1] = "IRON", xx[xx.GOLD = 2] = "GOLD", xx[xx.DIAMOND = 3] = "DIAMOND", xx
      }({}),
      Bx = function(xx) {
        return xx[xx.YELLOW = 0] = "YELLOW", xx[xx.WHITE = 1] = "WHITE", xx[xx.RED = 2] = "RED", xx[xx.PURPLE = 3] = "PURPLE", xx[xx.PINK = 4] = "PINK", xx[xx.ORANGE = 5] = "ORANGE", xx[xx.MAGENTA = 6] = "MAGENTA", xx[xx.LIME = 7] = "LIME", xx[xx.LIGHT_GRAY = 8] = "LIGHT_GRAY", xx[xx.LIGHT_BLUE = 9] = "LIGHT_BLUE", xx[xx.GREEN = 10] = "GREEN", xx[xx.GRAY = 11] = "GRAY", xx[xx.CYAN = 12] = "CYAN", xx[xx.BROWN = 13] = "BROWN", xx[xx.BLUE = 14] = "BLUE", xx[xx.BLACK = 15] = "BLACK", xx
      }({}),
      ox = function(xx) {
        return xx[xx.ROTATION_1 = 0] = "ROTATION_1", xx[xx.ROTATION_2 = 1] = "ROTATION_2", xx[xx.ROTATION_3 = 2] = "ROTATION_3", xx[xx.ROTATION_4 = 3] = "ROTATION_4", xx
      }({}),
      fx = function(xx) {
        return xx[xx.KART = 0] = "KART", xx[xx.OFF_ROADER = 1] = "OFF_ROADER", xx[xx.CAR = 2] = "CAR", xx[xx.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", xx[xx.ARMORED_CAR = 4] = "ARMORED_CAR", xx[xx.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", xx[xx.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", xx[xx.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", xx
      }({});
    Kx.DEFAULT, Kx.BOAT, rx.SPEED, Kx.GLIDER, vx.DIAMOND, Kx.BALLOON, Bx.BLACK, Kx.SLEEPING, ox.ROTATION_4, Kx.RIDING_MOB, Kx.CAR, fx.MOONSTONE_MINING_DRILL, Kx.HOVERCRAFT;
    let cx = function(xx) {
      return xx[xx.NORMAL = 0] = "NORMAL", xx[xx.GLIDING = 1] = "GLIDING", xx[xx.FLOATING = 2] = "FLOATING", xx
    }({})
  },
  37426: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);