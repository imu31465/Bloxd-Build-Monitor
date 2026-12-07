export const id = 28;
export const ids = [28];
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
  36926: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(6098),
      Px = gx(6105);

    function Ux(xx) {
      let {
        children: px,
        showing: gx,
        globallyUniqueKey: Ux,
        alwaysMountChildren: bx = !1,
        doGameplayStartStopOnShow: Fx = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, Px.b)(!0, gx, Ux, fx), (0, Zx.c)(Fx, gx), gx || bx ? px : null
    }
  },
  40446: (xx, px, gx) => {
    gx.d(px, {
      e: () => ox,
      f: () => hx,
      j: () => nx,
      n: () => Nx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(74),
      bx = gx(92),
      Fx = gx(1666),
      fx = gx(1770),
      zx = gx(1662),
      kx = gx(1511),
      sx = gx(1429),
      ax = gx(40455),
      wx = gx(1526);

    function Nx(xx) {
      const [px, gx] = (0, Ux.useState)((() => (0, ax.m)(xx)));
      return (0, Ux.useEffect)((() => (gx((0, ax.m)(xx)), (0, ax.P)((() => {
        gx((0, ax.m)(xx))
      })))), [xx]), px
    }

    function lx(xx, px) {
      "function" === typeof xx ? xx(px) : xx && (xx.current = px)
    }

    function Ix(xx) {
      let {
        tutorial: px,
        step: gx,
        enabled: Zx = !0
      } = xx;
      const Px = Nx(px);
      return Zx && Px === gx
    }

    function cx(xx, px) {
      const gx = (0, ax.q)(xx),
        Zx = gx.indexOf(px);
      return !gx.slice(Zx + 1).some((px => (0, ax.z)(xx, px)))
    }

    function vx(xx, px, gx, Zx) {
      let {
        tutorial: Px,
        step: Ux,
        waitForClick: bx = !1,
        onPrevious: Fx
      } = xx;
      const fx = px && (0, ax.v)(Px, Ux),
        zx = px && !cx(Px, Ux),
        sx = bx ? Zx : gx;
      let wx = null;
      fx ? wx = () => {
        null === Fx || void 0 === Fx || Fx(), (0, ax.u)(Px, Ux)
      } : zx && (wx = () => {
        (0, ax.i)(Px)
      }), (0, kx.s)("popup", null !== sx && void 0 !== sx ? sx : gx, wx, px && null !== sx, null, fx ? void 0 : "controller:menusSkipTutorial")
    }

    function dx(xx) {
      let {
        tutorial: px,
        step: gx,
        text: Zx,
        waitForClick: Px = !1,
        onPrevious: Ux
      } = xx;
      const {
        t: bx
      } = (0, sx.D)(), Fx = cx(px, gx);
      return (0, wx.jsxs)(wx.Fragment, {
        children: [(0, wx.jsx)("div", {
          className: "TutorialStepText",
          children: Zx
        }), (0, wx.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ax.v)(px, gx) && (0, wx.jsx)(fx.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Ux || void 0 === Ux || Ux(), (0, ax.u)(px, gx)
            },
            children: bx("tutorial:back")
          }), !Px && (0, wx.jsx)(fx.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ax.f)(gx)
            },
            padDefaultFocus: !0,
            children: bx(Fx ? "tutorial:done" : "tutorial:next")
          }), !Fx && (0, wx.jsx)(fx.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ax.i)(px)
            },
            children: bx("tutorial:skip")
          })]
        })]
      })
    }
    const Yx = 6;

    function qx(xx) {
      let {
        rect: px,
        margin: gx
      } = xx;
      const Zx = Math.max(0, px.top - gx),
        Px = px.bottom + gx,
        Ux = Math.max(0, px.left - gx),
        bx = px.right + gx;
      return (0, wx.jsxs)(wx.Fragment, {
        children: [(0, wx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Zx
          }
        }), (0, wx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Px,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, wx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zx,
            left: 0,
            width: Ux,
            height: Px - Zx
          }
        }), (0, wx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zx,
            left: bx,
            right: 0,
            height: Px - Zx
          }
        })]
      })
    }

    function hx(xx) {
      let {
        target: px,
        placement: gx,
        boxRef: Zx,
        className: fx,
        spotlight: kx = !0,
        spotlightMargin: sx = Yx,
        children: ax
      } = xx;
      const {
        getArrowProps: Nx,
        getTooltipProps: lx,
        setTooltipRef: Ix,
        setTriggerRef: cx,
        update: vx
      } = (0, Fx.e)({
        placement: gx,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, sx]
      });
      (0, Ux.useLayoutEffect)((() => {
        cx(px)
      }), [px, cx]);
      const dx = function(xx, px) {
        const [gx, Zx] = (0, Ux.useState)(null);
        return (0, Ux.useEffect)((() => {
          if (!px || !xx) return void Zx(null);
          let gx = 0,
            Px = null;
          const Ux = () => {
            const px = xx.getBoundingClientRect();
            Px && px.left === Px.left && px.top === Px.top && px.width === Px.width && px.height === Px.height || (Px = px, Zx(px)), gx = requestAnimationFrame(Ux)
          };
          return Ux(), () => {
            cancelAnimationFrame(gx)
          }
        }), [xx, px]), gx
      }(px, kx);
      (0, Ux.useEffect)((() => {
        null === vx || void 0 === vx || vx()
      }), [dx, vx]), (0, Ux.useEffect)((() => {
        if (kx || !px || !vx) return;
        const xx = new ResizeObserver((() => {
          vx()
        }));
        return xx.observe(px), px.parentElement && xx.observe(px.parentElement), () => {
          xx.disconnect()
        }
      }), [px, kx, vx]), (0, Ux.useEffect)((() => {
        kx && (null === px || void 0 === px || px.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [px, kx]);
      const hx = (0, Ux.useCallback)((xx => {
        Ix(xx), Zx && (Zx.current = xx)
      }), [Ix, Zx]);
      return (0, bx.createPortal)((0, wx.jsxs)(wx.Fragment, {
        children: [dx && (0, wx.jsx)(qx, {
          rect: dx,
          margin: sx
        }), (0, wx.jsxs)("div", {
          ref: hx,
          ...lx({
            className: Px()("tooltip-container SmallTextLight TutorialStep", fx)
          }),
          children: [ax, (0, wx.jsx)("div", {
            ...Nx({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, zx.k)())
    }
    const nx = (0, Ux.forwardRef)((function(xx, px) {
      let {
        placement: gx = "right",
        children: Zx,
        ...Px
      } = xx;
      const bx = Ix(Px),
        Fx = (0, Ux.useRef)(null),
        fx = (0, Ux.useRef)(null);
      vx(Px, bx, Fx, fx);
      const [zx, kx] = (0, Ux.useState)(null), sx = Zx.ref, ax = (0, Ux.useCallback)((xx => {
        fx.current = xx, kx(xx), lx(px, xx), lx(sx, xx)
      }), [px, sx]);
      return (0, wx.jsxs)(wx.Fragment, {
        children: [(0, Ux.cloneElement)(Zx, {
          ref: ax
        }), bx && (0, wx.jsx)(hx, {
          target: zx,
          placement: gx,
          boxRef: Fx,
          children: (0, wx.jsx)(dx, {
            ...Px
          })
        })]
      })
    }));

    function ox(xx) {
      const px = Ix(xx),
        gx = (0, Ux.useRef)(null);
      return vx(xx, px, gx, null), px ? (0, bx.createPortal)((0, wx.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, wx.jsx)("div", {
          ref: gx,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, wx.jsx)(dx, {
            ...xx
          })
        })
      }), (0, zx.k)()) : null
    }
  },
  37116: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      f: () => zx,
      i: () => kx,
      m: () => sx,
      p: () => ax,
      q: () => dx
    });
    var Zx = gx(74),
      Px = gx(4462),
      Ux = gx(3995),
      bx = gx(32),
      Fx = gx(5741);
    const fx = 8,
      zx = "InGameHeaderContainer",
      kx = "TopRightElements",
      sx = "TopRightAlerts";

    function ax(xx) {
      const [px] = (0, Px.c)(), [gx, Ux] = (0, Zx.useState)(!1);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const px = document.querySelector(`.${zx}`),
          gx = document.querySelector(`.${kx}`),
          Zx = () => {
            const Zx = xx.getBoundingClientRect(),
              Px = px ? px.getBoundingClientRect().right : 0,
              bx = gx ? gx.getBoundingClientRect().left : window.innerWidth,
              Fx = Zx.left < Px + fx,
              zx = Zx.right > bx - fx;
            Ux(Fx || zx)
          };
        Zx();
        const Px = new ResizeObserver(Zx);
        return Px.observe(xx), px && Px.observe(px), gx && Px.observe(gx), () => {
          Px.disconnect()
        }
      }), [xx, px]), gx
    }
    const wx = `.InGameUi .${zx}`,
      Nx = [wx, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lx = `.InGameUi .${kx}`,
      Ix = `${lx} .${Fx.d}`,
      cx = 1e3,
      vx = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function dx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Fx, zx] = (0, Zx.useState)(vx), kx = (0, Zx.useRef)(null);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const Zx = new ResizeObserver((() => {
          Yx()
        }));
        Zx.observe(xx), px && px !== xx && Zx.observe(px);
        let Fx = [],
          ax = null;

        function vx(xx, px, gx) {
          zx((Zx => Zx.top === xx && Zx.bottom === px && Zx.belowToasts === gx ? Zx : {
            top: xx,
            bottom: px,
            belowToasts: gx
          }))
        }

        function dx(xx) {
          var gx, Zx;
          const Px = null !== (gx = null === px || void 0 === px || null === (Zx = px.offsetParent) || void 0 === Zx ? void 0 : Zx.getBoundingClientRect().top) && void 0 !== gx ? gx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(Px)
        }

        function Yx() {
          var px;
          const Ux = xx.getBoundingClientRect(),
            bx = Math.ceil(Ux.bottom),
            zx = function() {
              var xx, px;
              const gx = Nx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              ax = Px ? document.querySelector(Ix) : null;
              const Ux = null === (xx = ax) || void 0 === xx ? void 0 : xx.closest(lx),
                bx = null === (px = ax) || void 0 === px ? void 0 : px.closest(`.${sx}`),
                fx = ax && Ux && bx ? [...gx, ax, Ux, bx] : gx;
              for (const Px of fx) Fx.includes(Px) || Zx.observe(Px);
              for (const Px of Fx) fx.includes(Px) || Zx.unobserve(Px);
              return Fx = fx, gx
            }(),
            kx = function(xx) {
              if (!ax) return null;
              const px = ax.getBoundingClientRect();
              return px.height <= 0 ? null : Array.from(ax.querySelectorAll(".NotificationToast")).some((px => {
                const gx = px.getBoundingClientRect();
                return gx.width > 0 && xx.left < gx.right + fx && xx.right > gx.left - fx
              })) ? dx(px.bottom) : null
            }(Ux),
            cx = zx.filter((xx => {
              const px = xx.getBoundingClientRect();
              return px.width > 0 && px.height > 0 && Ux.left < px.right + fx && Ux.right > px.left - fx
            }));
          if (0 === cx.length && !gx) return void vx(null, bx, kx);
          const Yx = zx.find((xx => xx.matches(wx)));
          vx(dx(Math.max(null !== (px = null === Yx || void 0 === Yx ? void 0 : Yx.getBoundingClientRect().bottom) && void 0 !== px ? px : 0, ...cx.map((xx => xx.getBoundingClientRect().bottom)))), bx, kx)
        }
        kx.current = Yx;
        const qx = setInterval(Yx, cx);
        Yx(), window.addEventListener("resize", Yx);
        const hx = (0, bx.n)(Ux.h, Yx);
        return () => {
          kx.current = null, Zx.disconnect(), clearInterval(qx), window.removeEventListener("resize", Yx), hx()
        }
      }), [xx, px, gx, Px]), (0, Zx.useLayoutEffect)((() => {
        var xx;
        null === (xx = kx.current) || void 0 === xx || xx.call(kx)
      }), [Fx.top, Fx.belowToasts]), Fx
    }
  },
  11287: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px
    });
    var Zx = gx(74);

    function Px(xx, px) {
      (0, Zx.useEffect)((() => {
        var gx;
        null === (gx = xx.current) || void 0 === gx || gx.toggleAttribute("inert", px)
      }), [xx, px])
    }
  },
  41687: (xx, px, gx) => {
    gx.d(px, {
      A: () => Ux,
      e: () => ax,
      g: () => Zx,
      h: () => kx,
      k: () => Px,
      n: () => bx,
      r: () => Fx,
      u: () => fx,
      x: () => zx
    });
    const Zx = 1.001,
      Px = .501,
      Ux = .025,
      bx = .75,
      Fx = .375,
      fx = 1 - (1 - bx) / (1 - Fx);

    function zx(xx) {
      return xx * (1 - Fx) / (1 - Fx * xx)
    }
    const kx = .08,
      sx = 4;

    function ax() {
      const xx = Px,
        px = Ux,
        gx = xx - px / 2,
        Zx = (2 * xx - 2 * px) / (2 * sx - 1),
        bx = [];
      for (const Px of [-gx, gx])
        for (const Ux of [-gx, gx])
          for (let gx = 0; gx < sx; gx++) {
            const Fx = -xx + px + Zx * (2 * gx + .5);
            bx.push([Zx, px, px, Fx, Px, Ux]), bx.push([px, Zx, px, Px, Fx, Ux]), bx.push([px, px, Zx, Px, Ux, Fx])
          }
      for (const Px of [-gx, gx])
        for (const xx of [-gx, gx])
          for (const Zx of [-gx, gx]) bx.push([px, px, px, Px, xx, Zx]);
      return bx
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
  42174: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      f: () => bx,
      i: () => Fx,
      k: () => zx,
      o: () => sx,
      r: () => ax,
      v: () => kx
    });
    const Zx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Px = [0, 1, 2, 0, 2, 3],
      Ux = [4, 5];

    function bx(xx, px, gx, Zx, Px) {
      for (let bx = 0; bx < 6; bx++) Ux.includes(bx) === Px && wx(xx, px, gx, Zx, bx)
    }

    function Fx(xx, px, gx, Zx) {
      for (let Px = 0; Px < 6; Px++) wx(xx, px, gx, Zx, Px)
    }

    function fx(xx, px, gx, Zx, Px) {
      for (let Ux = 0; Ux < 3; Ux++) {
        const [bx, fx] = [(Ux + 1) % 3, (Ux + 2) % 3];
        for (const zx of [-1, 1])
          for (const kx of [-1, 1]) {
            const sx = [gx[0], gx[1], gx[2]];
            sx[bx] += zx * Zx[bx] / 2, sx[fx] += kx * Zx[fx] / 2;
            const ax = [Px, Px, Px];
            ax[Ux] = Zx[Ux] + Px, Fx(xx, px, sx, ax)
          }
      }
    }

    function zx(xx, px, gx, Ux, bx) {
      for (let Fx = 0; Fx < 6; Fx++)
        for (const fx of [0, 1]) {
          const [zx, kx, sx] = [fx + 2, fx + 1, (fx + 3) % 4], ax = xx.length / 3;
          for (const [px, Px] of [
              [fx, kx],
              [zx, kx],
              [zx, sx],
              [fx, sx]
            ])
            for (let fx = 0; fx < 3; fx++) {
              const zx = Zx[3 * (4 * Fx + px) + fx],
                kx = Zx[3 * (4 * Fx + Px) + fx];
              xx.push((zx + (kx - zx) * bx) * Ux / 2 + gx[fx])
            }
          for (const xx of Px) px.push(ax + xx)
        }
    }

    function kx(xx, px, gx) {
      const Zx = [px[0] - xx[0], px[1] - xx[1], px[2] - xx[2]],
        Px = [(xx[0] + px[0]) / 2, (xx[1] + px[1]) / 2, (xx[2] + px[2]) / 2],
        Ux = [];
      for (let bx = 0; bx < 3; bx++) {
        const Fx = (bx + 1) % 3,
          fx = (bx + 2) % 3;
        for (const zx of [xx[Fx], px[Fx]])
          for (const kx of [xx[fx], px[fx]]) {
            const xx = [0, 0, 0],
              px = [gx, gx, gx];
            xx[bx] = Px[bx], px[bx] = Zx[bx] + gx, xx[Fx] = zx, xx[fx] = kx, Ux.push([xx, px])
          }
      }
      return Ux
    }

    function sx(xx, px, gx) {
      const Zx = px[0][0],
        Px = [],
        Ux = [];
      for (const [bx, fx] of px) Fx(Px, Ux, [bx[0] - Zx[0], bx[1] - Zx[1], bx[2] - Zx[2]], fx);
      return xx.createGameMesh({
        positions: Px,
        indices: Ux
      }, gx, Zx)
    }

    function ax(xx, px, gx, Zx) {
      const Px = [],
        Ux = [];
      for (const [bx, fx, zx, kx, sx, ax] of px) Fx(Px, Ux, [kx + .5, sx + .5, ax + .5], [bx, fx, zx]);
      return xx.createGameMesh({
        positions: Px,
        indices: Ux
      }, gx, Zx)
    }

    function wx(xx, px, gx, Ux, bx) {
      let [Fx, fx, zx] = gx, [kx, sx, ax] = Ux;
      const wx = xx.length / 3;
      for (let Px = 4 * bx; Px < 4 * bx + 4; Px++) xx.push(Zx[3 * Px] * kx / 2 + Fx, Zx[3 * Px + 1] * sx / 2 + fx, Zx[3 * Px + 2] * ax / 2 + zx);
      for (const Zx of Px) px.push(wx + Zx)
    }
  },
  43384: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      h: () => fx,
      l: () => bx,
      m: () => zx,
      p: () => kx
    });
    var Zx = gx(43393),
      Px = gx(42174);
    const Ux = .35,
      bx = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Fx = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      fx = [.95, .2, .15];
    class zx {
      constructor() {
        this.groups = []
      }
      add(xx, px, gx, Px, Ux) {
        let bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Zx.d;
        for (const Zx of this.groups)
          if (ax(Zx, Px, Ux)) return Zx.cells.push(xx, px, gx), void Zx.boxes.push(bx);
        this.groups.push({
          rgb: Px,
          look: Ux,
          cells: [xx, px, gx],
          boxes: [bx]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class kx {
      constructor(xx) {
        this.api = xx, this.shown = []
      }
      show(xx) {
        const px = [];
        for (const gx of xx) {
          const xx = this.shown.findIndex((xx => {
            let {
              group: px
            } = xx;
            return ax(px, gx.rgb, gx.look) && wx(px, gx)
          })); - 1 === xx ? px.push(this.build(gx)) : (px.push(this.shown[xx]), this.shown.splice(xx, 1))
        }
        this.dispose(), this.shown = px
      }
      dispose() {
        for (const {
            meshes: xx
          }
          of this.shown)
          for (const px of xx) this.api.disposeGameMesh(px);
        this.shown = []
      }
      build(xx) {
        const {
          rgb: px,
          look: gx,
          boxes: Zx
        } = xx, bx = [px[0] + (1 - px[0]) * Ux, px[1] + (1 - px[1]) * Ux, px[2] + (1 - px[2]) * Ux], Fx = [this.buildMesh(xx.cells, px, gx.alpha, ((xx, px, Px, Ux) => {
          sx(xx, px, Px, Zx[Ux], gx.size, !1)
        })), this.buildMesh(xx.cells, bx, gx.alpha, ((xx, px, Px, Ux) => {
          sx(xx, px, Px, Zx[Ux], gx.size, !0)
        }))];
        return gx.crossed && Fx.push(this.buildMesh(xx.cells, px, .9, ((xx, px, Zx) => {
          (0, Px.k)(xx, px, Zx, gx.size + .01, .12)
        }))), {
          group: xx,
          meshes: Fx
        }
      }
      buildMesh(xx, px, gx, Zx) {
        const Px = [xx[0], xx[1], xx[2]],
          Ux = [],
          bx = [];
        for (let Fx = 0; Fx < xx.length; Fx += 3) Zx(Ux, bx, [xx[Fx] - Px[0] + .5, xx[Fx + 1] - Px[1] + .5, xx[Fx + 2] - Px[2] + .5], Fx / 3);
        return this.api.createGameMesh({
          positions: Ux,
          indices: bx
        }, {
          rgb: [px[0], px[1], px[2]],
          alpha: gx
        }, Px)
      }
    }

    function sx(xx, px, gx, Zx, Ux, bx) {
      for (let Fx = 0; Fx < Zx.length; Fx += 6) {
        const fx = [0, 0, 0],
          zx = [0, 0, 0];
        for (let xx = 0; xx < 3; xx++) fx[xx] = gx[xx] + ((Zx[Fx + xx] + Zx[Fx + xx + 3]) / 2 - .5) * Ux, zx[xx] = (Zx[Fx + xx + 3] - Zx[Fx + xx]) * Ux;
        (0, Px.f)(xx, px, fx, zx, bx)
      }
    }

    function ax(xx, px, gx) {
      return xx.rgb[0] === px[0] && xx.rgb[1] === px[1] && xx.rgb[2] === px[2] && xx.look === gx
    }

    function wx(xx, px) {
      if (xx.cells.length !== px.cells.length) return !1;
      for (let gx = 0; gx < xx.cells.length; gx++)
        if (xx.cells[gx] !== px.cells[gx]) return !1;
      return xx.boxes.every(((xx, gx) => xx === px.boxes[gx]))
    }
  },
  43400: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => lZ
    });
    const Zx = [0, 90, 180, 270],
      Px = "plotsBlueprintRequest";
    var Ux = gx(74),
      bx = gx(3903),
      Fx = gx(24),
      fx = gx(1764),
      zx = gx(2378),
      kx = gx(1429),
      sx = gx(1352),
      ax = gx.n(sx),
      wx = gx(1980),
      Nx = gx(43407),
      lx = gx(40193),
      Ix = gx(1693),
      cx = gx(2556),
      vx = gx(2363),
      dx = gx(5460),
      Yx = gx(2157);

    function qx() {}
    const hx = (0, Ux.createContext)({
      hint: null,
      journalRef: qx,
      placementCardRef: qx,
      buildRef: qx
    });
    var nx = gx(32);
    const ox = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Lx = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      Tx = ["small", "medium", "large"].flatMap((xx => ox.flat().filter((px => Lx[px].tier === xx))));

    function Cx(xx) {
      return Lx[xx]
    }
    const Hx = new Map(ox.flatMap((xx => xx.slice(1).map(((px, gx) => [px, xx[gx]])))));

    function Bx(xx) {
      var px;
      return null !== (px = Hx.get(xx)) && void 0 !== px ? px : null
    }
    const ex = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function Xx(xx, px) {
      const gx = new Set(xx),
        Zx = function(xx) {
          const px = new Set(xx);
          return new Set(Tx.filter((xx => {
            const gx = Bx(xx);
            return null === gx || px.has(gx)
          })))
        }(gx);
      return Tx.map((xx => {
        const Px = xx === px;
        if (gx.has(xx)) return {
          id: xx,
          active: Px,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Ux = ex[xx],
          bx = void 0 === Ux || Ux.firstBuild && gx.size > 0 ? null : Ux.key;
        return Zx.has(xx) ? {
          id: xx,
          active: Px,
          note: bx,
          state: "open",
          unlockedBy: null
        } : {
          id: xx,
          active: Px,
          note: bx,
          state: "locked",
          unlockedBy: Bx(xx)
        }
      }))
    }
    const yx = "plotsJournalChanged";
    class Dx {
      constructor(xx, px) {
        this.api = xx, this.placement = px, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Fs(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = xx => {
          this.placement.start(xx), (0, bx.p)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Px, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Ls(xx) {
        let [, px, gx] = xx;
        this.pages = Xx(px, gx), nx.m.Ak(yx, this.pages, !0)
      }
      openFromServer(xx) {
        let [, px] = xx;
        this.openRequested = px, this.Hs()
      }
      Hs() {
        const xx = this.openRequested;
        null === xx || Fx.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, wx.r)() || (0, Yx.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = xx, (0, bx.G)()))
      }
      Fs(xx) {
        this.reported.has(xx) || (this.reported.add(xx), this.api.sendMessageToServer(Px, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: xx
        }))
      }
    }
    var Jx = gx(1526);
    const Qx = "KeyJ";

    function Kx(xx) {
      let {
        journal: px
      } = xx;
      const gx = (0, fx.h)(yx, px.getPages()),
        {
          isTouchScreen: Zx
        } = (0, Fx.p)(["isTouchScreen"]),
        {
          t: Px
        } = (0, kx.D)(),
        zx = (0, Ux.useContext)(hx),
        sx = null !== gx;
      return (0, Ux.useEffect)((() => sx ? (0, Nx.c)(Qx) : void 0), [sx]), (0, dx.e)((xx => sx && xx.code === Qx && !xx.repeat && !(0, Yx.isTypingInInput)()), (xx => {
        (0, wx.W)(xx, !0, bx.G)
      })), null === gx ? null : (0, Jx.jsx)(lx.g, {
        placement: "topRight",
        children: (0, Jx.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Jx.jsxs)("button", {
            ref: zx.journalRef,
            type: "button",
            className: ax()("PlotsJournalButton SmallTextBold", {
              Touch: Zx
            }),
            onClick: bx.G,
            children: [(0, Jx.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Jx.jsx)(cx.d, {
                itemName: "Book",
                amount: 0
              })
            }), Px("plotsGame:journalButton"), !Zx && (0, Jx.jsx)(vx.c, {
              className: "PlotsJournalButtonKey",
              keyCode: Qx
            }), "openJournal" === zx.hint && (0, Jx.jsx)(Ix.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Wx = gx(11659);
    const tx = [0, 90, 180, 270],
      Ox = /^(meta\|rot\d)\|([lrud]+)$/,
      Vx = "nesw",
      Mx = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Gx = function(xx) {
        const px = new WeakMap;
        return (gx, Zx) => {
          let Px = px.get(gx);
          return void 0 === Px && (Px = xx(gx, Zx), px.set(gx, Px)), Px
        }
      }((xx => new Sx(xx)));
    class Sx {
      constructor(xx) {
        this.blockMetadata = xx, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const px = new Set(Object.keys(xx).map((px => xx[px].id)));
        px.add(0), this.maxBlockId = Math.max(...px)
      }
      static
      for (xx) {
        return Gx(xx)
      }
      getBlockIdMapping(xx, px) {
        const gx = this.getBlockIdMappingKey(xx, px);
        let Zx = this.blockIdMappings.get(gx);
        return void 0 === Zx && tx.includes(xx) && (Zx = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, xx, px), this.blockIdMappings.set(gx, Zx)), Zx
      }
      turnBlockId(xx, px, gx) {
        return this.mapBlockId(this.blockMetadata[xx], px, this.getRotationMapping(px, gx), gx)
      }
      getBlockIdMappingKey(xx, px) {
        return `r${xx}|m${Number(px)}`
      }
      createBlockIdMapping(xx, px, gx, Zx) {
        const Px = new Uint16Array(px + 1),
          Ux = this.getRotationMapping(gx, Zx);
        for (const bx in xx) {
          const px = xx[bx];
          Px[px.id] = this.mapBlockId(px, gx, Ux, Zx)
        }
        return Px
      }
      getRotationMapping(xx, px) {
        const gx = Math.round(xx / 90),
          Zx = new Uint8Array(4);
        for (let Px = 0; Px < 4; Px++) Zx[Px] = (4 + Px - gx) % 4;
        if (px) {
          let xx = Zx[0];
          Zx[0] = Zx[1], Zx[1] = xx, xx = Zx[2], Zx[2] = Zx[3], Zx[3] = xx
        }
        return Zx
      }
      mapBlockId(xx, px, gx, Zx) {
        var Px;
        const {
          blockMetadata: Ux
        } = this, bx = Math.round(px / 90), {
          id: Fx,
          meta: fx
        } = xx, {
          rot: zx,
          rootName: kx,
          metaStr: sx
        } = fx;
        let ax;
        const [, wx, Nx] = null !== (Px = Mx.exec(sx)) && void 0 !== Px ? Px : [];
        if (void 0 !== wx) {
          var lx, Ix;
          ax = null !== (lx = null === (Ix = Ux[`${kx}|meta|${[Vx.split("").filter(((xx,px)=>wx.split("").some((xx=>{const gx=Vx.indexOf(xx);return((Zx?3-gx:gx)+bx)%4===px})))).join(""),Nx].filter(Boolean).join("|")}`]) || void 0 === Ix ? void 0 : Ix.id) && void 0 !== lx ? lx : Fx
        } else if (null === zx) ax = Fx;
        else {
          var cx, vx;
          const xx = gx[zx - 1] + 1;
          let px = sx.replace(`rot${zx}`, `rot${xx}`);
          Zx && fx.stairsCorner && (px = px.replace(/(Left|Right)$/, (xx => "Left" === xx ? "Right" : "Left"))), Zx && "Chest" === kx && (px = px.replace(/\|(left|right)$/, ((xx, px) => "left" === px ? "|right" : "|left")));
          const Px = Ox.exec(px);
          if (Zx && null !== Px) {
            const xx = "lrud".split("").filter((xx => Px[2].includes("l" === xx ? "r" : "r" === xx ? "l" : xx)));
            px = `${Px[1]}|${xx.join("")}`
          }
          const bx = `${kx}|${px}`;
          if (ax = null !== (cx = null === (vx = Ux[bx]) || void 0 === vx ? void 0 : vx.id) && void 0 !== cx ? cx : null, null === ax) {
            const xx = Ux[kx];
            ax = xx.rootMetaDesc === bx ? xx.id : Fx
          }
        }
        return ax
      }
    }

    function ux(xx, px, gx) {
      let {
        xRotationMappedOrigin: Zx,
        shouldSwapXZ: Px
      } = gx;
      const Ux = Px ? px : xx;
      return null === Zx ? Ux : Zx - Ux
    }

    function ix(xx, px, gx) {
      let {
        zRotationMappedOrigin: Zx,
        shouldSwapXZ: Px
      } = gx;
      const Ux = Px ? xx : px;
      return null === Zx ? Ux : Zx - Ux
    }
    const rx = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      mx = new Map;

    function Ex(xx, px) {
      const gx = `${xx}|${px}`;
      let Zx = mx.get(gx);
      if (void 0 === Zx) {
        const {
          size: Px,
          palette: Ux,
          layers: bx
        } = rx[xx], Fx = 90 === px || 270 === px, [fx, zx] = Fx ? [Px[2], Px[0]] : [Px[0], Px[2]], kx = function(xx, px, gx) {
          let Zx = null,
            Px = null,
            Ux = !1;
          switch (xx) {
            case 0:
              break;
            case 90:
              Zx = px - 1, Ux = !0;
              break;
            case 180:
              Zx = px - 1, Px = gx - 1;
              break;
            case 270:
              Px = gx - 1, Ux = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${xx}`)
          }
          return {
            xRotationMappedOrigin: Zx,
            zRotationMappedOrigin: Px,
            shouldSwapXZ: Ux
          }
        }(px, fx, zx), sx = Sx.for(Wx.i), ax = Ux.map((xx => (0, Wx.h)(sx.turnBlockId((0, Wx.j)(xx), px, !1)))), wx = [];
        bx.forEach(((xx, px) => {
          xx.split(" ").forEach(((xx, gx) => {
            for (let Zx = 0; Zx < xx.length; Zx++)
              if ("." !== xx[Zx]) {
                const Px = [ux(Zx, gx, kx), px, ix(Zx, gx, kx)];
                wx.push({
                  offset: Px,
                  block: ax[xx.charCodeAt(Zx) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Zx = {
          size: [fx, Px[1], zx],
          cells: wx
        }, mx.set(gx, Zx)
      }
      return Zx
    }
    const jx = "plotsBuildProgressChanged",
      Rx = new Map;

    function Ax(xx, px, gx) {
      let Zx = 0,
        Px = 0;
      return function(xx) {
        let px = Rx.get(xx);
        if (void 0 === px) {
          const Zx = [];
          for (const {
              offset: px
            }
            of Ex(xx, 0).cells) {
            var gx;
            Zx[px[1]] = (null !== (gx = Zx[px[1]]) && void 0 !== gx ? gx : 0) + 1
          }
          px = Zx, Rx.set(xx, px)
        }
        return px
      }(xx).forEach(((xx, gx) => {
        Zx += xx, gx > px && (Px += xx)
      })), {
        id: xx,
        filled: Zx - Px - gx,
        total: Zx
      }
    }
    class xp {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(xx) {
        this.shown = xx, this.topOpen = 0, null === xx && this.Ak(null)
      }
      update(xx, px, gx) {
        const Zx = this.shown;
        null !== Zx && (xx >= px && (this.topOpen = gx), this.Ak(Ax(Zx.id, px - Zx.y, xx >= px ? gx : this.topOpen + gx)))
      }
      Ak(xx) {
        const px = this.progress;
        (null === xx || void 0 === xx ? void 0 : xx.id) === (null === px || void 0 === px ? void 0 : px.id) && (null === xx || void 0 === xx ? void 0 : xx.filled) === (null === px || void 0 === px ? void 0 : px.filled) && (null === xx || void 0 === xx ? void 0 : xx.total) === (null === px || void 0 === px ? void 0 : px.total) || (this.progress = xx, nx.m.Ak(jx, xx, !0))
      }
    }
    const pp = "plotsPlotChanged",
      gp = "plotsGuideChanged",
      Zp = "plotsGuideDone";
    class Pp {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(xx) {
        this.plot = xx, nx.m.Ak(pp, xx, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(xx) {
        this.guide = xx, nx.m.Ak(gp, xx, !0)
      }
      receiveGuideDone() {
        nx.m.Ak(Zp, void 0, !0)
      }
    }
    var Up = gx(1511),
      bp = gx(42233),
      Fp = gx(40446),
      fp = gx(1809);

    function zp(xx) {
      let {
        onSkip: px,
        className: gx
      } = xx;
      const {
        t: Zx
      } = (0, kx.D)();
      return (0, Jx.jsx)("button", {
        type: "button",
        className: ax()("PlotsGuideSkipButton", gx),
        ...(0, fp.g)(px, "pointerup"),
        children: Zx("tutorial:skip")
      })
    }

    function kp(xx) {
      let {
        target: px,
        placement: gx,
        spotlight: Zx = null,
        children: Px
      } = xx;
      const {
        t: bx
      } = (0, kx.D)(), Fx = (0, Ux.useRef)(px);
      return Fx.current = px, (0, Up.s)("popup", Fx, null === Zx ? null : Zx.onSkip, null !== Zx, null, "controller:menusSkipTutorial"), (0, Jx.jsxs)(Fp.f, {
        target: px,
        placement: gx,
        className: ax()("PlotsGuideBubble", {
          Passive: null === Zx
        }),
        spotlight: null !== Zx,
        spotlightMargin: 30,
        children: [(0, Jx.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Jx.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: bp,
            alt: "",
            draggable: !1
          }), (0, Jx.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: bx("plotsGame:maverickName")
          }), null !== Zx && (0, Jx.jsx)(zp, {
            onSkip: Zx.onSkip
          })]
        }), (0, Jx.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Px
        })]
      })
    }

    function sp(xx) {
      let {
        className: px,
        icon: gx,
        title: Zx,
        children: Px
      } = xx;
      return (0, Jx.jsxs)("div", {
        className: ax()("PlotsCard", px),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Jx.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Jx.jsx)(Ix.b, {
            name: gx
          })
        }), (0, Jx.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Jx.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Zx
          }), Px]
        })]
      })
    }

    function ap(xx) {
      let {
        progress: px,
        goal: gx
      } = xx;
      const Zx = Math.min(px, gx);
      return (0, Jx.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Jx.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": gx,
          "aria-valuenow": Zx,
          children: (0, Jx.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Zx/gx})`
            }
          })
        }), (0, Jx.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Zx, "/", gx]
        })]
      })
    }

    function wp(xx) {
      let {
        progress: px,
        guide: gx
      } = xx;
      const {
        t: Zx
      } = (0, kx.D)(), {
        isTouchScreen: Px
      } = (0, Fx.p)(["isTouchScreen"]), Ux = px.filled < 5;
      return (0, Jx.jsxs)(Jx.Fragment, {
        children: [(Ux || px.total - px.filled <= 5) && (0, Jx.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Jx.jsx)("div", {
            ref: gx.bindHand,
            className: "PlotsGuideHand",
            children: (0, Jx.jsx)(Ix.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Jx.jsx)(lx.g, {
          placement: "bottom",
          children: (0, Jx.jsxs)(sp, {
            icon: "hammer",
            title: Zx(Cx(px.id).displayName.translationKey),
            children: [Ux && (0, Jx.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Px ? Zx("plotsGame:guideBuildTouch") : Np(Zx)
            }), (0, Jx.jsx)(ap, {
              progress: px.filled,
              goal: px.total
            })]
          })
        })]
      })
    }

    function Np(xx) {
      const px = zx.r["alt-fire"][0];
      return "Mouse3" === px ? xx("plotsGame:guideBuildRightClick") : xx("plotsGame:guideBuildKeys", {
        key: (0, zx.m)(px)
      })
    }

    function lp() {
      return (0, Jx.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Jx.jsx)(Ix.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Ip = gx(1540),
      cp = gx(4667),
      vp = gx(42135),
      dp = gx(42055),
      Yp = gx(41805),
      qp = gx(40490),
      hp = gx(11695),
      np = gx(11714),
      op = gx(488),
      Lp = gx(41422);
    const Tp = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      Cp = [...qp.d.blockRemoveActionRoots, ...Yp.d, ...hp.l, "Board", "Code Block", "Custom Lobby Block"],
      Hp = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let Bp = null;

    function ep() {
      return Bp ??= function() {
        const xx = Xp(),
          px = Math.max(...xx.map((xx => Wx.i[xx].id))) + 1,
          gx = new Int32Array(px),
          Zx = new Int32Array(px),
          Px = new Uint8Array(px).fill(1),
          Ux = new Uint8Array(px),
          bx = new Uint8Array(px),
          Fx = new Array(px).fill("Air"),
          fx = new Map,
          zx = xx => {
            let px = fx.get(xx);
            return void 0 === px && (px = fx.size + 1, fx.set(xx, px)), px
          },
          kx = new Set(Cp);
        for (const ax of xx) {
          var sx;
          const {
            id: xx,
            meta: px,
            altActionable: fx,
            canBePlacedOver: wx
          } = Wx.i[ax];
          gx[xx] = zx(yp(ax));
          const Nx = px.stairsCorner;
          if (null === Nx) Zx[xx] = gx[xx];
          else {
            const gx = Nx.endsWith("Right");
            Zx[xx] = zx(`${px.rootName}|rot${gx?px.rot%4+1:px.rot}|${px.halfblockPlacement}|${Nx.replace("Right","Left")}`)
          }
          Px[xx] = wx ? 1 : 0, Ux[xx] = fx || null !== px.open || ax in Lp.e || kx.has(px.rootName) || void 0 !== (0, Yp.g)(px.rootName) ? 1 : 0;
          const {
            rootName: lx
          } = px;
          bx[xx] = null !== px.open || Yp.d.includes(lx) || lx.includes("Bookshelf") || lx.includes("Mailbox") ? 1 : 0, Fx[xx] = null !== (sx = (0, dp.h)(xx)) && void 0 !== sx ? sx : lx
        }
        return {
          kinds: gx,
          shapes: Zx,
          empty: Px,
          inUse: Ux,
          ownAltActionMessage: bx,
          placingItems: Fx
        }
      }(), Bp
    }

    function Xp() {
      return Object.keys(Wx.i).filter((xx => Wx.i[xx].name === xx))
    }

    function yp(xx) {
      var px;
      const gx = Wx.i[xx],
        {
          rootName: Zx,
          rot: Px
        } = gx.meta,
        [, ...Ux] = (null !== (px = gx.rootMetaDesc) && void 0 !== px ? px : xx).split("|"),
        bx = Ux.filter((xx => !("meta" === xx || Hp.test(xx) || (0, np.H)(gx) && /^[nesw]+$/.test(xx) || "single" === xx && !0 === Wx.i[Zx].connectedTexture || hp.l.includes(Zx) && /^[lrud]+$/.test(xx) || op.F.includes(Zx) && /^(left|right)$/.test(xx))));
      return [Zx, ...bx].map((xx => "fenceGate" === gx.model && xx === `rot${Px}` ? "rot" + ((Px - 1) % 2 + 1) : xx)).join("|")
    }

    function Dp(xx, px) {
      const {
        kinds: gx,
        shapes: Zx
      } = ep();
      return gx[xx] === gx[px] || Zx[xx] === Zx[px]
    }

    function Jp(xx) {
      return 1 === ep().empty[xx]
    }

    function Qp(xx) {
      return ep().placingItems[xx]
    }

    function Kp(xx) {
      return Tp.get(Wx.i[xx].meta.rootName)
    }
    var Wp = gx(43393),
      tp = gx(909);
    class Op {
      constructor(xx) {
        this.api = xx, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(xx) {
        const px = tp.f.Is;
        this.chunks = [];
        for (let gx = 0; gx < xx.length; gx += 3) {
          const Zx = Math.floor(xx[gx] / px),
            Px = Math.floor(xx[gx + 1] / px),
            Ux = Math.floor(xx[gx + 2] / px);
          this.watches(Zx, Px, Ux) || this.chunks.push(Zx, Px, Ux)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const xx = performance.now();
        if (xx - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = xx;
        let px = !1;
        for (let gx = 0; gx < this.chunks.length; gx += 3) {
          const xx = this.api.getChunkVersion(this.chunks[gx], this.chunks[gx + 1], this.chunks[gx + 2]);
          this.versions[gx / 3] !== xx && (this.versions[gx / 3] = xx, px = !0)
        }
        return px
      }
      watches(xx, px, gx) {
        for (let Zx = 0; Zx < this.chunks.length; Zx += 3)
          if (this.chunks[Zx] === xx && this.chunks[Zx + 1] === px && this.chunks[Zx + 2] === gx) return !0;
        return !1
      }
    }
    var Vp = gx(43384);

    function Mp(xx, px, gx, Zx, Px) {
      if (!xx.isBlockInLoadedChunk(px, Zx - 6, gx) || !xx.isBlockInLoadedChunk(px, Zx + 6 + Px, gx) || !xx.canModifyBlockAt(px, Zx, gx)) return NaN;
      let Ux = Zx - 1;
      if (0 !== xx.getBlockId(px, Ux, gx)) {
        for (; Ux < Zx + 6 && 0 !== xx.getBlockId(px, Ux + 1, gx);) Ux++;
        return Ux
      }
      for (; Ux > Zx - 6;)
        if (Ux--, 0 !== xx.getBlockId(px, Ux, gx)) return Ux;
      return NaN
    }

    function Gp(xx, px, gx, Zx, Px) {
      let Ux = 0;
      for (let bx = Zx + 1; bx <= Zx + Px; bx++) 0 !== xx.getBlockId(px, bx, gx) && Ux++;
      return Ux
    }

    function Sp(xx) {
      const px = new Map;
      for (const bx of xx) {
        var gx;
        if (Number.isNaN(bx)) return null;
        px.set(bx, (null !== (gx = px.get(bx)) && void 0 !== gx ? gx : 0) + 1)
      }
      let Zx = NaN,
        Px = 0;
      for (const [bx, Fx] of px)(Fx > Px || Fx === Px && bx < Zx) && (Zx = bx, Px = Fx);
      let Ux = 0;
      for (const bx of xx) Ux += Math.abs(bx - Zx);
      return Ux
    }

    function ip(xx, px, gx, Zx) {
      const {
        eye: Px,
        forward: Ux,
        tanHalfFovX: bx,
        tanHalfFovY: Fx
      } = xx, [fx, zx] = function(xx) {
        let [px, gx, Zx] = xx;
        const Px = Math.hypot(px, Zx),
          [Ux, bx] = [Zx / Px, -px / Px];
        return [
          [Ux, 0, bx],
          [gx * bx, Zx * Ux - px * bx, -gx * Ux]
        ]
      }(Ux), [kx, sx] = [px * bx, gx * Fx], ax = Ux[0] + kx * fx[0] + sx * zx[0], wx = Ux[1] + sx * zx[1], Nx = Ux[2] + kx * fx[2] + sx * zx[2], lx = (Zx - Px[1]) / wx;
      return lx > 0 && lx < 1 / 0 ? [Px[0] + lx * ax, Px[2] + lx * Nx] : null
    }
    const rp = "plotsBlueprintPlacementChanged",
      mp = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class Ep {
      constructor(xx, px) {
        this.api = xx, this.localPlayerId = px, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = xx => {
          var px, gx, Zx, Ux;
          const bx = null !== (px = null === (gx = this.placing) || void 0 === gx ? void 0 : gx.rotation) && void 0 !== px ? px : 0,
            {
              size: Fx
            } = Ex(xx, bx),
            fx = this.api.Qq(this.localPlayerId),
            [zx, kx] = null !== (Zx = null !== (Ux = function(xx, px, gx, Zx) {
              const [Px, Ux, bx] = px, [Fx, fx, zx] = [Math.floor(gx[0]), Math.floor(gx[1]), Math.floor(gx[2])], kx = 6 + Math.max(Px, bx) / 2, [sx, ax] = [Math.ceil(kx + Px / 2), Math.ceil(kx + bx / 2)], [wx, Nx] = [Fx - sx, zx - ax], [lx, Ix] = [2 * sx + 1, 2 * ax + 1], cx = new Float64Array(lx * Ix), vx = new Uint16Array(lx * Ix);
              for (let nx = 0; nx < lx; nx++)
                for (let px = 0; px < Ix; px++) {
                  const gx = Mp(xx, wx + nx, Nx + px, fx, Ux);
                  cx[nx * Ix + px] = gx, Number.isNaN(gx) || (vx[nx * Ix + px] = Gp(xx, wx + nx, Nx + px, gx, Ux))
                }
              const dx = Math.hypot(Zx[0], Zx[2]),
                Yx = [];
              let qx = null,
                hx = 1 / 0;
              for (let nx = 0; nx + Px <= lx; nx++)
                for (let xx = 0; xx + bx <= Ix; xx++) {
                  const [px, Ux] = [wx + nx, Nx + xx], [fx, sx] = [px + Px / 2 - gx[0], Ux + bx / 2 - gx[2]], ax = Math.hypot(fx, sx);
                  if (ax > kx || Fx >= px - 2 && Fx < px + Px + 2 && zx >= Ux - 2 && zx < Ux + bx + 2) continue;
                  Yx.length = 0;
                  let lx = 0;
                  for (let gx = 0; gx < Px; gx++)
                    for (let px = 0; px < bx; px++) Yx.push(cx[(nx + gx) * Ix + xx + px]), lx += vx[(nx + gx) * Ix + xx + px];
                  const ox = Sp(Yx);
                  if (null === ox) continue;
                  const Lx = ax + 3 * (ox + lx) + (1 - (0 === dx ? 1 : (fx * Zx[0] + sx * Zx[2]) / (ax * dx))) / 2 * 6;
                  Lx < hx && (hx = Lx, qx = [px, Ux])
                }
              return qx
            }(this.api, Fx, fx, this.camera.forward)) && void 0 !== Ux ? Ux : this.cornerOnTarget(Fx)) && void 0 !== Zx ? Zx : [Math.floor(fx[0]) + 2, Math.floor(fx[2])];
          this.placing = {
            id: xx,
            rotation: bx,
            corner: [zx, this.playerLevel(), kx],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Px, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: xx,
            rotation: px,
            corner: gx
          } = this.placing, Px = Zx[(Zx.indexOf(px) + 1) % Zx.length], [Ux, , bx] = Ex(xx, px).size, [Fx, , fx] = Ex(xx, Px).size;
          this.moveTo(gx[0] + Math.floor(Ux / 2) - Math.floor(Fx / 2), gx[2] + Math.floor(bx / 2) - Math.floor(fx / 2), Px)
        }, this.hoverAt = (xx, px) => {
          this.placing.hover = [xx, px], this.moveCentreTo(this.camera, xx, px)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (xx, px) => {
          const gx = this.placing,
            {
              eye: Zx,
              forward: Px,
              tanHalfFovX: Ux,
              tanHalfFovY: bx
            } = this.camera,
            Fx = {
              eye: [Zx[0], Zx[1], Zx[2]],
              forward: [Px[0], Px[1], Px[2]],
              tanHalfFovX: Ux,
              tanHalfFovY: bx
            },
            fx = gx.corner[1],
            zx = ip(Fx, xx, px, fx);
          gx.hover = null, gx.drag = zx && {
            view: Fx,
            ground: zx,
            corner: [gx.corner[0], gx.corner[2]],
            level: fx
          }
        }, this.dragTo = (xx, px) => {
          const gx = this.placing.drag,
            Zx = gx && ip(gx.view, xx, px, gx.level);
          null !== gx && null !== Zx && this.moveTo(gx.corner[0] + Math.round(Zx[0] - gx.ground[0]), gx.corner[1] + Math.round(Zx[1] - gx.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const xx = this.view;
          xx.waiting || (xx.blocked ? this.Ak({
            ...xx,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const xx = this.placing,
            {
              id: px,
              rotation: gx,
              corner: Zx
            } = xx;
          this.api.sendMessageToServer(Px, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: px,
            plotsCornerX: Zx[0],
            plotsCornerY: Zx[1],
            plotsCornerZ: Zx[2],
            plotsRotation: gx
          }), xx.sent = {
            atMs: performance.now(),
            corner: [...Zx],
            rotation: gx,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Px, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Op(xx), this.meshes = new Vp.p(xx)
      }
      getView() {
        return this.view
      }
      Hs() {
        const xx = this.placing;
        null !== xx && (null !== xx.sent && !xx.sent.timedOut && performance.now() - xx.sent.atMs > vp.b ? (xx.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(xx) || this.chunkWatch.changed() || this.view.settled !== jp(xx, this.view.blocked)) && this.update())
      }
      afterRender(xx) {
        ! function(xx, px) {
          for (let gx = 0; gx < 3; gx++) px.eye[gx] = xx.cameraPosition[gx], px.forward[gx] = xx.cameraDirection[gx];
          px.tanHalfFovX = xx.tanHalfFovX, px.tanHalfFovY = xx.tanHalfFovY
        }(xx, this.camera);
        const px = this.placing;
        null !== px && null !== px.hover && this.moveCentreTo(this.camera, px.hover[0], px.hover[1])
      }
      Ls(xx) {
        const px = this.placing;
        if (null === px || null === px.sent || "active" !== xx[0]) return;
        const {
          sent: gx
        } = px, [, Zx, Px, Ux, bx, Fx, fx] = xx;
        Px && Zx === px.id && fx === gx.rotation && Ux === gx.corner[0] && bx === gx.corner[1] && Fx === gx.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(xx) {
        let [px, , gx] = xx;
        const Zx = this.api.getTargetedBlock();
        if (null === Zx) return null;
        const [Px, , Ux] = Zx.position;
        return [Px - Math.floor(px / 2), Ux - Math.floor(gx / 2)]
      }
      playerLevel() {
        var xx;
        const [px, gx, Zx] = this.api.Qq(this.localPlayerId);
        if (null !== (xx = this.api.getLocalPlayerMovement()) && void 0 !== xx && xx.onGround) return Math.ceil(gx - .01);
        const [Px, Ux, bx] = [Math.floor(px), Math.floor(gx), Math.floor(Zx)];
        for (let Fx = Ux; Fx >= Ux - 2; Fx--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Px, Fx, bx))) return Fx + 1;
        return Ux
      }
      followPlayerLevel(xx) {
        if (Rp(xx)) return !1;
        const px = this.playerLevel();
        return px !== xx.corner[1] && (xx.corner[1] = px, !0)
      }
      moveCentreTo(xx, px, gx) {
        const Zx = this.placing,
          Px = ip(xx, px, gx, Zx.corner[1]);
        if (null !== Px) {
          const [xx, , px] = Ex(Zx.id, Zx.rotation).size;
          this.moveTo(Math.round(Px[0] - xx / 2), Math.round(Px[1] - px / 2))
        }
      }
      moveTo(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Zx = this.placing;
        if (Rp(Zx)) return;
        const [Px, Ux, bx] = Zx.corner;
        if (this.centreOnPlot(Px, bx) && !this.centreOnPlot(xx, px, gx))
          if (this.centreOnPlot(xx, bx, gx)) px = bx;
          else {
            if (!this.centreOnPlot(Px, px, gx)) return;
            xx = Px
          } xx === Px && px === bx && gx === Zx.rotation || (Zx.rotation = gx, Zx.corner = [xx, Ux, px], Zx.moved = !0, Zx.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Zx,
          corner: Px
        } = this.placing, [Ux, , bx] = Ex(Zx, gx).size;
        return this.api.canModifyBlockAt(xx + Math.floor(Ux / 2), Px[1], px + Math.floor(bx / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Ak(null)
      }
      update() {
        const {
          id: xx,
          rotation: px,
          corner: gx,
          refusals: Zx
        } = this.placing, Px = new Vp.m, Ux = [];
        let bx = !1,
          Fx = 0;
        for (const {
            offset: sx,
            block: ax
          }
          of Ex(xx, px).cells) {
          const [xx, px, Zx] = [gx[0] + sx[0], gx[1] + sx[1], gx[2] + sx[2]];
          Ux.push(xx, px, Zx);
          const fx = !this.api.canModifyBlockAt(xx, px, Zx),
            zx = this.api.getBlockId(xx, px, Zx),
            kx = !Jp(zx) && !Dp(this.api.blockNameToBlockId(ax), zx);
          bx ||= fx, Fx += kx ? 1 : 0, fx || kx ? Px.add(xx, px, Zx, Vp.h, Vp.d) : Px.add(xx, px, Zx, Kp(ax), mp, (0, Wp.e)(ax))
        }
        this.chunkWatch.watch(Ux), this.meshes.show(Px.toArray());
        const fx = this.view,
          zx = Rp(this.placing),
          kx = jp(this.placing, bx);
        (null === fx || void 0 === fx ? void 0 : fx.id) === xx && fx.blocked === bx && fx.toClear === Fx && fx.waiting === zx && fx.refusals === Zx && fx.settled === kx || this.Ak({
          id: xx,
          blocked: bx,
          toClear: Fx,
          waiting: zx,
          refusals: Zx,
          settled: kx
        })
      }
      Ak(xx) {
        this.view = xx, nx.m.Ak(rp, xx, !0)
      }
    }

    function jp(xx, px) {
      let {
        moved: gx,
        stillSinceMs: Zx
      } = xx;
      return !px && performance.now() - Zx >= (gx ? 1500 : 6e3)
    }

    function Rp(xx) {
      let {
        sent: px
      } = xx;
      return null !== px && !px.timedOut
    }
    var Ap = gx(6105);
    class xg {
      constructor(xx) {
        this.placement = xx, this.press = null
      }
      down(xx) {
        if (null !== this.press) return !1;
        const {
          id: px,
          mouse: gx,
          x: Zx,
          y: Px,
          atMs: Ux
        } = xx;
        return this.press = {
          id: px,
          mouse: gx,
          x: Zx,
          y: Px,
          atMs: Ux,
          moved: !1
        }, gx || this.placement.beginDrag(xx.ndcX, xx.ndcY), !0
      }
      move(xx) {
        const px = this.press;
        null !== px && px.id === xx.id && (px.moved ||= Math.hypot(xx.x - px.x, xx.y - px.y) > 8), xx.mouse ? this.placement.hoverAt(xx.ndcX, xx.ndcY) : (null === px || void 0 === px ? void 0 : px.id) === xx.id && this.placement.dragTo(xx.ndcX, xx.ndcY)
      }
      up(xx) {
        const px = this.press;
        (null === px || void 0 === px ? void 0 : px.id) === xx.id && (this.move(xx), this.end(), !px.moved && (px.mouse || xx.atMs - px.atMs <= 250) && this.placement.tap())
      }
      cancel(xx) {
        var px;
        (null === (px = this.press) || void 0 === px ? void 0 : px.id) === xx && this.end()
      }
      leave(xx) {
        let {
          id: px,
          mouse: gx
        } = xx;
        gx && this.placement.endHover(), this.cancel(px)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const pg = "PlotsPlacementLayer";

    function gg(xx) {
      let {
        placement: px
      } = xx;
      return null === (0, fx.h)(rp, px.getView()) ? null : (0, Jx.jsx)(Zg, {
        placement: px
      })
    }

    function Zg(xx) {
      let {
        placement: px
      } = xx;
      (0, Ap.b)(!0, !0, pg);
      const gx = (0, Ux.useMemo)((() => new xg(px)), [px]);
      return (0, Jx.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: xx => {
          "mouse" === xx.pointerType && 0 !== xx.button || !gx.down(Pg(xx)) || xx.currentTarget.setPointerCapture(xx.pointerId)
        },
        onPointerMove: xx => {
          gx.move(Pg(xx))
        },
        onPointerUp: xx => {
          gx.up(Pg(xx))
        },
        onPointerCancel: xx => {
          gx.cancel(xx.pointerId)
        },
        onLostPointerCapture: xx => {
          gx.cancel(xx.pointerId)
        },
        onPointerLeave: xx => {
          gx.leave(Pg(xx))
        },
        "aria-hidden": !0
      })
    }

    function Pg(xx) {
      const {
        left: px,
        top: gx,
        width: Zx,
        height: Px
      } = xx.currentTarget.getBoundingClientRect();
      return {
        id: xx.pointerId,
        mouse: "mouse" === xx.pointerType,
        x: xx.clientX,
        y: xx.clientY,
        ndcX: (xx.clientX - px) / Zx * 2 - 1,
        ndcY: 1 - (xx.clientY - gx) / Px * 2,
        atMs: xx.timeStamp
      }
    }

    function Ug() {
      return (0, Ip.n)().some((xx => xx !== Ip.b && xx !== pg))
    }
    const bg = 2500;

    function Fg(xx) {
      let {
        hud: px,
        guide: gx,
        tracker: Zx,
        placement: Px,
        children: bx
      } = xx;
      const {
        t: sx
      } = (0, kx.D)(), {
        isTouchScreen: ax
      } = (0, Fx.p)(["isTouchScreen"]), wx = (0, fx.h)(gp, px.getGuide()), Nx = (0, fx.h)(pp, px.getPlot()), lx = (0, fx.h)(jx, Zx.get()), Ix = function(xx) {
        const {
          openInGameMenuName: px,
          openEverythingMenuName: gx,
          loadingOverlayVisible: Zx
        } = (0, Fx.p)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Px = (0, cp.c)(), [bx, zx] = (0, Ux.useState)(Ug);
        (0, Ux.useEffect)((() => {
          const xx = () => {
            zx(Ug())
          };
          xx();
          const px = (0, Ip.j)(xx),
            gx = (0, Ip.g)(xx);
          return () => {
            px(), gx()
          }
        }), []);
        const kx = (0, fx.h)(rp, xx.getView()),
          sx = "clientGame" === px;
        return {
          hudHidden: Px || Zx,
          journalOpen: sx,
          covered: bx || null !== gx || null !== px && !sx,
          placing: null === kx ? null : kx.settled ? "placeBuild" : "placeSpot"
        }
      }(Px), cx = function(xx, px, gx) {
        return "none" === xx[0] || gx.hudHidden || gx.journalOpen || gx.covered ? null : null !== gx.placing ? gx.placing : null !== px ? "build" : "choose" === xx[1] ? "openJournal" : null
      }(wx, null === lx ? null : lx.id, Ix), vx = function() {
        const [xx, px] = (0, Ux.useState)(null), [gx, Zx] = (0, Ux.useState)(!1);
        return (0, fx.g)(Zp, (() => {
          px(performance.now())
        })), (0, Ux.useEffect)((() => {
          if (null === xx) return;
          const px = window.setTimeout((() => {
              Zx(!0)
            }), bg),
            gx = window.setTimeout((() => {
              Zx(!1)
            }), 7500);
          return () => {
            window.clearTimeout(px), window.clearTimeout(gx)
          }
        }), [xx]), gx
      }() && !Ix.hudHidden && !Ix.covered && !Ix.journalOpen && null === Ix.placing, [dx, Yx] = (0, Ux.useState)(!1);
      (0, Ux.useEffect)((() => {
        Ix.journalOpen && Yx(!0)
      }), [Ix.journalOpen]);
      const [qx, nx] = (0, Ux.useState)(null), [ox, Lx] = (0, Ux.useState)(null), [Tx, Cx] = (0, Ux.useState)(null), Hx = (0, Ux.useMemo)((() => ({
        hint: cx,
        journalRef: nx,
        placementCardRef: Lx,
        buildRef: Cx
      })), [cx]), Bx = "plot" === Nx[0] && "own" === Nx[5], ex = ax && !dx && Bx ? {
        onSkip: gx.skip
      } : null;
      return (0, Jx.jsxs)(hx.Provider, {
        value: Hx,
        children: [bx, "openJournal" === cx && null !== qx && (0, Jx.jsx)(kp, {
          target: qx,
          placement: "left",
          spotlight: ex,
          children: ax ? sx("plotsGame:guideOpenJournal") : sx("plotsGame:guideOpenJournalKeys", {
            key: (0, zx.m)(Qx)
          })
        }), "placeSpot" === cx && null !== ox && (0, Jx.jsxs)(Jx.Fragment, {
          children: [ax && (0, Jx.jsx)(lp, {}), (0, Jx.jsx)(kp, {
            target: ox,
            placement: "top",
            children: sx(ax ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === cx && null !== Tx && null !== ox && (0, Jx.jsx)(kp, {
          target: ax ? Tx : ox,
          placement: "top",
          children: sx(ax ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === cx && null !== lx && (0, Jx.jsx)(wp, {
          progress: lx,
          guide: gx
        }), vx && null !== qx && (0, Jx.jsx)(kp, {
          target: qx,
          placement: "left",
          children: sx("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var fg = gx(42150),
      zg = gx(42157);
    class kg {
      constructor(xx, px, gx) {
        this.api = xx, this.localPlayerId = px, this.nextCell = gx, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = xx => {
          this.hand = xx
        }
      }
      afterRender(xx) {
        const px = this.hand;
        if (null === px) return;
        const gx = this.nextCell.get();
        if (null === gx) return void(0, fg.g)(px, !0);
        const Zx = (0, zg.b)(px, xx, this.api.getPositionView(this.localPlayerId), gx, 1, 40);
        null !== Zx && (0, fg.c)(px, Math.round(100 * Zx.x) / 100, Math.round(100 * Zx.y) / 100)
      }
    }
    var sg = gx(1770),
      ag = gx(6090),
      wg = gx(1243);
    const Ng = {
        farm_hut: gx.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: gx.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: gx.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: gx.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: gx.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: gx.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: gx.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: gx.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: gx.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: gx.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: gx.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: gx.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      lg = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Ig = ["market_stand", "rusticHome_tent", "farm_hut"].map((xx => ({
        id: xx,
        blocks: Ex(xx, 0).cells.length
      }))).sort(((xx, px) => xx.blocks - px.blocks)).map(((xx, px) => ({
        ...xx,
        effortKey: lg[px]
      })));

    function cg(xx) {
      let {
        onBuild: px
      } = xx;
      const {
        t: gx
      } = (0, kx.D)();
      return (0, Jx.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Jx.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Jx.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: gx("plotsGame:guidePickTitle")
          }), (0, Jx.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Jx.jsx)("img", {
              src: bp,
              alt: "",
              draggable: !1
            }), gx("plotsGame:guidePickNote")]
          }), (0, Jx.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Ig.map((xx => {
              let {
                id: Zx,
                blocks: Px,
                effortKey: Ux
              } = xx;
              return (0, Jx.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Jx.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    px(Zx)
                  },
                  children: (0, Jx.jsx)("img", {
                    src: Ng[Zx],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Jx.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Jx.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Jx.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: gx(Cx(Zx).displayName.translationKey)
                    }), (0, Jx.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: gx(Ux)
                    }), (0, Jx.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: gx("plotsGame:journalBlocks", {
                        blocks: String(Px)
                      })
                    })]
                  }), (0, Jx.jsx)(sg.p, {
                    onClick: () => {
                      px(Zx)
                    },
                    children: gx("plotsGame:placementBuild")
                  })]
                })]
              }, Zx)
            }))
          })]
        })
      })
    }

    function vg(xx) {
      let {
        direction: px,
        disabled: gx,
        onTurn: Zx
      } = xx;
      const {
        t: Px
      } = (0, kx.D)();
      return (0, Jx.jsx)("div", {
        className: ax()("PlotsJournalArrow", px),
        children: (0, Jx.jsx)(sg.g, {
          disabled: gx,
          ariaLabel: Px("Forward" === px ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Zx(px)
          },
          children: (0, Jx.jsx)(Ix.b, {
            name: "angle-up"
          })
        })
      })
    }
    var dg = gx(11287);
    const Yg = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function qg(xx) {
      let {
        page: px,
        building: gx,
        onBuild: Zx,
        onPutAway: Px
      } = xx;
      const {
        t: Ux
      } = (0, kx.D)(), {
        displayName: bx,
        tier: Fx
      } = Cx(px.id), fx = Ex(px.id, 0).cells.length, zx = "locked" === px.state, sx = gx ? sg.g : sg.p;
      return (0, Jx.jsxs)("article", {
        className: ax()("PlotsJournalPage", {
          Locked: zx
        }),
        children: [(0, Jx.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Ux(bx.translationKey)
        }), (0, Jx.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Ux(Yg[Fx]), " \xb7 ", Ux("plotsGame:journalBlocks", {
            blocks: String(fx)
          })]
        }), (0, Jx.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Tx.map((xx => (0, Jx.jsx)("img", {
            className: ax()({
              Shown: xx === px.id
            }),
            src: Ng[xx],
            alt: "",
            draggable: !1
          }, xx))), "completed" === px.state && (0, Jx.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Ux("plotsGame:journalBuilt")
          }), zx && (0, Jx.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Jx.jsx)(Ix.b, {
              name: "lock"
            })
          })]
        }), null !== px.note && (0, Jx.jsx)("p", {
          className: "PlotsJournalNote",
          children: Ux(px.note)
        }), (0, Jx.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === px.state && (0, Jx.jsx)("p", {
            className: "PlotsJournalHint",
            children: Ux("plotsGame:journalLocked", {
              name: Ux(Cx(px.unlockedBy).displayName.translationKey)
            })
          }), px.active && (0, Jx.jsxs)(Jx.Fragment, {
            children: [(0, Jx.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Ux("plotsGame:journalBuilding")
            }), (0, Jx.jsx)(sg.j, {
              onClick: Px,
              children: Ux("plotsGame:journalPutAway")
            })]
          }), !zx && !px.active && (0, Jx.jsx)(sx, {
            onClick: () => {
              Zx(px.id)
            },
            children: Ux("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function hg(xx) {
      let {
        className: px,
        page: gx,
        hidden: Zx,
        building: Px,
        journal: bx
      } = xx;
      const Fx = (0, Ux.useRef)(null);
      return (0, dg.c)(Fx, Zx), (0, Jx.jsxs)("div", {
        ref: Fx,
        className: ax()("PlotsJournalSide", px),
        children: [void 0 !== gx && (0, Jx.jsx)(qg, {
          page: gx,
          building: Px,
          onBuild: bx.build,
          onPutAway: bx.putAway
        }), void 0 === gx && (0, Jx.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var ng = gx(2355);

    function og(xx) {
      return Math.cos((0, ng.k)(xx))
    }

    function Lg(xx) {
      return (0, ng.E)(Math.acos(op.d.clamp(xx, -1, 1)))
    }

    function Tg(xx, px, gx, Zx, Px) {
      const Ux = Math.abs(px - xx),
        bx = (0, ng.E)(Px / (gx * Math.abs(Math.sin((0, ng.k)(xx))))),
        Fx = 450 * Math.min(1, Ux / Zx),
        fx = bx > 0 ? 3 * Ux / bx : 1 / 0;
      return Math.round(Math.max(120, Math.min(Fx, fx)))
    }
    class Cg {
      constructor() {
        this.samples = []
      }
      add(xx, px) {
        for (this.samples.push({
            x: xx,
            at: px
          }); px - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const xx = this.samples[0],
          px = this.samples[this.samples.length - 1];
        return px.at > xx.at ? (px.x - xx.x) / (px.at - xx.at) : 0
      }
    }
    var Hg = gx(4473);

    function Bg(xx) {
      return Lg(new DOMMatrixReadOnly(getComputedStyle(xx).transform).m11)
    }

    function eg(xx, px) {
      xx.style.transform = `rotateY(${-px}deg)`, xx.classList.add("Turning")
    }

    function Xg(xx, px, gx) {
      const [Zx, Px] = (0, Ux.useState)(gx), bx = (0, Ux.useRef)(null), Fx = (0, Ux.useRef)(null), fx = (0, Ux.useRef)({
        Forward: null,
        Back: null
      }), zx = px ? 2 : 1, kx = px ? 180 : 90, sx = Zx - Zx % zx, ax = sx > 0, wx = sx + zx < xx, Nx = (0, Ux.useCallback)((() => {
        const xx = Fx.current;
        return null === xx ? sx : (Fx.current = null, xx.animation.cancel(), (px = fx.current[xx.direction]).style.transform = "", px.classList.remove("Turning"), null === xx.next ? sx : (Px(xx.next), xx.next));
        var px
      }), [sx]), lx = (0, Ux.useCallback)(((xx, px, gx, Zx) => {
        const Px = fx.current[xx],
          Ux = Bg(Px),
          bx = px === ("Forward" === xx) ? kx : 0;
        eg(Px, bx);
        const sx = Px.animate([{
          transform: `rotateY(${-Ux}deg)`
        }, {
          transform: `rotateY(${-bx}deg)`
        }], {
          duration: (0, Hg.e)() ? 0 : Tg(Ux, bx, Px.offsetWidth, kx, bx > Ux ? -gx : gx),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Fx.current = {
          direction: xx,
          animation: sx,
          next: px ? Zx + ("Forward" === xx ? zx : -zx) : null
        }, sx.onfinish = () => {
          var xx;
          (null === (xx = Fx.current) || void 0 === xx ? void 0 : xx.animation) === sx && Nx()
        }
      }), [zx, kx, Nx]), Ix = (0, Ux.useCallback)((px => {
        if (null !== bx.current) return;
        const gx = Nx();
        ("Forward" === px ? gx + zx < xx : gx > 0) && lx(px, !0, 0, gx)
      }), [Nx, lx, zx, xx]);
      (0, Ux.useEffect)((() => () => {
        var xx;
        null === (xx = Fx.current) || void 0 === xx || xx.animation.cancel()
      }), []), (0, Ux.useEffect)((() => {
        const xx = xx => {
          var px;
          xx.pointerId !== (null === (px = bx.current) || void 0 === px ? void 0 : px.pointerId) || bx.current.following || (bx.current = null)
        };
        return window.addEventListener("pointerup", xx), () => {
          window.removeEventListener("pointerup", xx)
        }
      }), []);
      const cx = (xx, px, gx) => {
          const Zx = function(xx, px, gx, Zx) {
            return (xx < 0 ? gx : Zx) ? op.d.clampAbs(xx, px) : Math.sign(xx) * px * (1 - 1 / (.55 * Math.abs(xx) / px + 1))
          }(xx.base + gx, zx * xx.width, wx, ax);
          return "Forward" === px ? Math.min(Zx, 0) : Math.max(Zx, 0)
        },
        vx = (xx, px) => {
          const gx = bx.current;
          if (bx.current = null, null === gx.direction) return;
          gx.speed.add(xx, px);
          const Zx = gx.speed.get(),
            Px = cx(gx, gx.direction, xx - gx.x);
          lx(gx.direction, null !== function(xx, px, gx, Zx, Px) {
            if (Math.abs(px) >= .3 ? Math.sign(px) !== Math.sign(xx) : Math.abs(xx) < .5 * gx) return null;
            const Ux = xx < 0 ? "Forward" : "Back";
            return ("Forward" === Ux ? Zx : Px) ? Ux : null
          }(Px, Zx, zx * gx.width, wx, ax), Zx, sx)
        },
        dx = {
          onPointerDown: xx => {
            var px;
            if (!xx.isPrimary || 0 !== xx.button || null !== Fx.current && null !== xx.target.closest("button")) return;
            const gx = new Cg;
            gx.add(xx.clientX, xx.timeStamp);
            const Zx = fx.current.Forward.offsetWidth,
              Px = Fx.current;
            Fx.current = null;
            let Ux = 0;
            if (null !== Px) {
              const px = fx.current[Px.direction],
                gx = Bg(px);
              Px.animation.cancel(), eg(px, gx), Ux = function(xx, px, gx, Zx) {
                return (xx < 0 ? gx : Zx) ? xx : Math.sign(xx) * px * (1 / (1 - Math.min(Math.abs(xx) / px, .99)) - 1) / .55
              }(function(xx, px, gx, Zx) {
                return gx * (og(px) - og("Forward" === xx ? 0 : Zx))
              }(Px.direction, gx, Zx, kx), zx * Zx, wx, ax), xx.currentTarget.setPointerCapture(xx.pointerId)
            }
            bx.current = {
              pointerId: xx.pointerId,
              x: xx.clientX,
              y: xx.clientY,
              base: Ux,
              width: Zx,
              following: null !== Px,
              direction: null !== (px = null === Px || void 0 === Px ? void 0 : Px.direction) && void 0 !== px ? px : null,
              speed: gx
            }
          },
          onPointerMove: xx => {
            const px = bx.current;
            if (null === px || xx.pointerId !== px.pointerId) return;
            if (0 === xx.buttons) return void vx(xx.clientX, xx.timeStamp);
            const gx = xx.clientX - px.x;
            !px.following && function(xx, px) {
              return Math.abs(xx) > 8 && Math.abs(xx) > Math.abs(px)
            }(gx, xx.clientY - px.y) && (px.following = !0, px.direction = gx < 0 ? "Forward" : "Back", xx.currentTarget.setPointerCapture(xx.pointerId)), null !== px.direction && (px.speed.add(xx.clientX, xx.timeStamp), eg(fx.current[px.direction], function(xx, px, gx, Zx) {
              const Px = gx * og("Forward" === xx ? 0 : Zx) + px;
              return op.d.clamp(Lg(Px / gx), 0, Zx)
            }(px.direction, cx(px, px.direction, gx), px.width, kx)))
          },
          onPointerUp: xx => {
            var px;
            xx.pointerId === (null === (px = bx.current) || void 0 === px ? void 0 : px.pointerId) && vx(xx.clientX, xx.timeStamp)
          },
          onPointerCancel: xx => {
            const px = bx.current;
            xx.pointerId === (null === px || void 0 === px ? void 0 : px.pointerId) && (bx.current = null, null !== px.direction && lx(px.direction, !1, 0, sx))
          }
        };
      return {
        first: sx,
        step: zx,
        canGoBack: ax,
        canGoForward: wx,
        turnPage: Ix,
        leaves: fx,
        pagesHandlers: dx
      }
    }

    function yg(xx, px) {
      return xx > px && xx >= 600
    }

    function Dg(xx) {
      let {
        journal: px,
        hud: gx,
        guide: Zx
      } = xx;
      const {
        t: Px
      } = (0, kx.D)(), Fx = (0, fx.h)(yx, px.getPages()), zx = (0, fx.h)(gp, gx.getGuide()), sx = Fx.find((xx => xx.active)), wx = (Nx = zx, lx = void 0 === sx ? null : sx.id, "active" === Nx[0] && null === lx);
      var Nx, lx;
      const Ix = (0, wg.o)(yg),
        {
          first: cx,
          step: vx,
          canGoBack: qx,
          canGoForward: hx,
          turnPage: nx,
          leaves: ox,
          pagesHandlers: Lx
        } = Xg(Fx.length, Ix, (() => function(xx) {
          const px = xx.findIndex((xx => xx.active));
          return -1 !== px ? px : Math.max(0, xx.findIndex((xx => "open" === xx.state)))
        }(Fx)));
      (0, Ux.useEffect)((() => {
        px.onOpened()
      }), [px]), (0, dx.e)((xx => !wx && ("ArrowLeft" === xx.code || "ArrowRight" === xx.code) && !(0, Yx.isTypingInInput)()), (xx => {
        xx.stopPropagation(), nx("ArrowLeft" === xx.code ? "Back" : "Forward")
      }));
      const Tx = void 0 !== sx,
        Cx = (xx, gx, Zx) => (0, Jx.jsx)(hg, {
          className: xx,
          page: gx >= 0 && gx < Fx.length ? Fx[gx] : void 0,
          hidden: Zx,
          building: Tx,
          journal: px
        });
      return (0, Jx.jsx)(ag.b, {
        close: bx.t,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Jx.jsxs)("section", {
          className: ax()("PlotsJournal", {
            Spread: Ix
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Px("plotsGame:journalTitle"),
          children: [(0, Jx.jsx)(sg.m, {
            className: "PlotsJournalClose",
            onClick: bx.t
          }), "active" === zx[0] && (0, Jx.jsx)(zp, {
            className: "PlotsJournalGuideSkip",
            onSkip: Zx.skip
          }), wx && (0, Jx.jsx)(cg, {
            onBuild: px.build
          }), !wx && (0, Jx.jsx)(vg, {
            direction: "Back",
            disabled: !qx,
            onTurn: nx
          }), (0, Jx.jsx)("div", {
            hidden: wx,
            className: "PlotsJournalBookPages",
            ...Lx,
            children: (0, Jx.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Ix && Cx("Left", cx - 2, !0), Cx("Right", cx + 2 * vx - 1, !0), (0, Jx.jsxs)("div", {
                ref: xx => {
                  ox.current.Back = xx
                },
                className: "PlotsJournalLeaf Back",
                children: [Cx("Recto", cx - 1, !0), Ix && Cx("Verso", cx, !1)]
              }), (0, Jx.jsxs)("div", {
                ref: xx => {
                  ox.current.Forward = xx
                },
                className: "PlotsJournalLeaf Forward",
                children: [Cx("Recto", cx + vx - 1, !1), Ix && Cx("Verso", cx + vx, !0)]
              })]
            })
          }), !wx && (0, Jx.jsx)(vg, {
            direction: "Forward",
            disabled: !hx,
            onTurn: nx
          })]
        })
      })
    }

    function Jg(xx, px, gx, Zx, Px) {
      const Ux = Math.hypot(...px.dir);
      if (!Number.isFinite(Ux) || 0 === Ux) return -1;
      const {
        from: bx,
        reach: Fx,
        solid: fx
      } = px, zx = [px.dir[0] / Ux, px.dir[1] / Ux, px.dir[2] / Ux], kx = null === fx ? Fx : Math.min(Fx, function(xx, px, gx) {
        const Zx = Qg(xx, px, gx);
        if (Zx !== 1 / 0) return Zx;
        return (gx[0] + .5 - xx[0]) * px[0] + (gx[1] + .5 - xx[1]) * px[1] + (gx[2] + .5 - xx[2]) * px[2]
      }(bx, zx, fx) + .75);
      let sx = -1,
        ax = 1 / 0,
        wx = 1 / 0;
      for (let Nx = 0; Nx < xx.length; Nx += 4) {
        const px = [xx[Nx], xx[Nx + 1], xx[Nx + 2]],
          Ux = Px(Nx) ? Fx : kx;
        let fx = -1,
          lx = Qg(bx, zx, px);
        if (lx > Ux) {
          const xx = [px[0] + .5 - bx[0], px[1] + .5 - bx[1], px[2] + .5 - bx[2]];
          if (lx = xx[0] * zx[0] + xx[1] * zx[1] + xx[2] * zx[2], lx <= 0 || lx > Ux) continue;
          if (fx = Math.hypot(xx[0] - lx * zx[0], xx[1] - lx * zx[1], xx[2] - lx * zx[2]), fx > .7 || !Zx(Nx)) continue
        }(fx < ax || fx === ax && lx < wx) && gx(Nx) && (sx = Nx, ax = fx, wx = lx)
      }
      return sx
    }

    function Qg(xx, px, gx) {
      let Zx = 0,
        Px = 1 / 0;
      for (let Ux = 0; Ux < 3; Ux++) {
        const bx = gx[Ux] - xx[Ux];
        if (0 === px[Ux]) {
          if (bx > 0 || bx + 1 < 0) return 1 / 0;
          continue
        }
        const Fx = bx / px[Ux],
          fx = (bx + 1) / px[Ux];
        Zx = Math.max(Zx, Math.min(Fx, fx)), Px = Math.min(Px, Math.max(Fx, fx))
      }
      return Zx <= Px ? Zx : 1 / 0
    }
    var Kg = gx(40463),
      Wg = gx(41687),
      tg = gx(42174);
    const Og = [1, 1, 1];
    class Vg {
      constructor(xx) {
        this.api = xx, this.meshes = null, this.shown = null
      }
      show(xx) {
        if (!(0, Kg.d)(xx, this.shown))
          if (this.shown = null === xx ? null : [xx[0], xx[1], xx[2]], null !== this.meshes)
            for (const px of this.meshes) this.api.setGameMesh(px, null === xx ? {
              visible: !1
            } : {
              anchor: xx,
              visible: !0
            });
          else if (null !== xx) {
          const px = [Wg.g, Wg.g, Wg.g, 0, 0, 0];
          this.meshes = [this.build([px], Wg.h, xx), this.build((0, Wg.e)(), Wg.n, xx)]
        }
      }
      dispose() {
        for (const px of null !== (xx = this.meshes) && void 0 !== xx ? xx : []) {
          var xx;
          this.api.disposeGameMesh(px)
        }
        this.meshes = null, this.shown = null
      }
      build(xx, px, gx) {
        return (0, tg.r)(this.api, xx, {
          rgb: Og,
          alpha: px,
          onTop: !0
        }, gx)
      }
    }

    function Mg(xx, px) {
      const gx = tp.f.qc / 2;
      return xx[0] < px[0] + gx && xx[0] + 1 > px[0] - gx && xx[1] < px[1] + tp.f.hc && xx[1] + 1 > px[1] && xx[2] < px[2] + gx && xx[2] + 1 > px[2] - gx
    }

    function Gg(xx, px) {
      return xx.getClientOption(px, "blockReach") + 1
    }
    class Sg {
      constructor(xx, px, gx) {
        this.api = xx, this.localPlayerId = px, this.foreseen = gx, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(xx) {
        this.cells = xx
      }
      playerMoved() {
        return ug(this.api.getPositionView(this.localPlayerId)).some(((xx, px) => xx !== this.playerCells[px]))
      }
      Cw(xx) {
        const px = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...ug(px)), this.next = this.pickFrom(null === xx ? [px[0], px[1] + 1, px[2]] : (0, Kg.c)(xx), (() => !1)), this.next
      }
      pickFrom(xx, px) {
        const gx = this.api.getPositionView(this.localPlayerId),
          Zx = [gx[0], gx[1] + tp.f.hc * tp.f.playerEyeToHeightRatio, gx[2]],
          Px = Gg(this.api, this.localPlayerId),
          {
            cells: Ux
          } = this,
          bx = xx => [Ux[xx], Ux[xx + 1], Ux[xx + 2]],
          Fx = function(xx, px, gx, Zx, Px, Ux) {
            let bx = -1,
              Fx = -1,
              fx = 1 / 0;
            for (let zx = 0; zx < xx.length; zx += px) {
              const px = (Ux(zx) ? 2 : 0) + (Zx(zx) ? 1 : 0);
              if (px < Fx || Px(zx)) continue;
              const kx = (xx[zx] + .5 - gx[0]) ** 2 + (xx[zx + 1] + .5 - gx[1]) ** 2 + (xx[zx + 2] + .5 - gx[2]) ** 2;
              (px > Fx || kx < fx) && (bx = zx, Fx = px, fx = kx)
            }
            return bx
          }(Ux, 4, xx, (xx => 1 === Ux[xx + 3]), (xx => {
            const Zx = bx(xx);
            return Mg(Zx, gx) || this.foreseen.has(Zx.join()) || px(Zx)
          }), (xx => function(xx, px, gx) {
            return (px[0] + .5 - xx[0]) ** 2 + (px[1] + .5 - xx[1]) ** 2 + (px[2] + .5 - xx[2]) ** 2 <= gx ** 2
          }(Zx, bx(xx), Px)));
        return -1 === Fx ? null : bx(Fx)
      }
    }

    function ug(xx) {
      let [px, gx, Zx] = xx;
      const Px = tp.f.qc / 2;
      return [Math.floor(px), Math.floor(gx), Math.floor(Zx), Math.floor(px - Px), Math.floor(px + Px), Math.floor(gx + tp.f.hc), Math.floor(Zx - Px), Math.floor(Zx + Px)]
    }
    class ig {
      constructor(xx, px, gx) {
        this.api = xx, this.localPlayerId = px, this.pickNext = gx, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(xx) {
        const [px, , gx] = xx.cameraDirection, Zx = Math.hypot(px, gx);
        Zx > .001 && (this.heading = [px / Zx, gx / Zx])
      }
      tapped(xx, px, gx) {
        const Zx = Gg(this.api, this.localPlayerId),
          {
            origin: Px,
            direction: Ux
          } = this.api.getActionRay(),
          bx = [...Px],
          Fx = [
            [bx, [bx[0] + Ux[0] * Zx, bx[1] + Ux[1] * Zx, bx[2] + Ux[2] * Zx]]
          ];
        null !== xx && Fx.push([bx, (0, Kg.c)(xx)]), this.tap = {
          lines: Fx,
          next: px,
          ms: gx
        }
      }
      filled(xx, px) {
        this.tap = null, this.turnFrom(xx, px), this.retry(px)
      }
      arrived(xx, px) {
        const {
          tap: gx
        } = this;
        if (null === gx || px - gx.ms > 1500) return null;
        const Zx = (0, Kg.c)(xx);
        return (0, Kg.d)(gx.next, xx) || gx.lines.some((xx => {
          let [px, gx] = xx;
          return function(xx, px, gx) {
            const Zx = [gx[0] - px[0], gx[1] - px[1], gx[2] - px[2]],
              Px = [xx[0] - px[0], xx[1] - px[1], xx[2] - px[2]],
              Ux = Zx[0] ** 2 + Zx[1] ** 2 + Zx[2] ** 2,
              bx = 0 === Ux ? 0 : Math.min(1, Math.max(0, (Px[0] * Zx[0] + Px[1] * Zx[1] + Px[2] * Zx[2]) / Ux));
            return Math.hypot(Px[0] - Zx[0] * bx, Px[1] - Zx[1] * bx, Px[2] - Zx[2] * bx)
          }(Zx, px, gx) <= .9
        })) ? (this.tap = null, this.turnFrom(xx, px), gx.ms) : null
      }
      turnFrom(xx, px) {
        this.pending = {
          from: xx,
          ms: px,
          turnMs: Math.max(50, Math.min(250, px - this.lastFillMs))
        }, this.lastFillMs = px
      }
      retry(xx) {
        const {
          pending: px
        } = this;
        if (null === px) return;
        if (xx - px.ms > 1500) return void(this.pending = null);
        const gx = this.pickNext((0, Kg.c)(px.from), (xx => (0, Kg.d)(xx, px.from)));
        if (null === gx) return;
        this.pending = null;
        const {
          turning: Zx
        } = this;
        if (null !== Zx && xx < Zx.endMs && (0, Kg.d)(Zx.to, gx)) return;
        const Px = this.api.getActionRay().origin,
          Ux = [gx[0] + .5 - Px[0], gx[1] + .5 - Px[1], gx[2] + .5 - Px[2]],
          bx = Math.hypot(Ux[0], Ux[2]);
        if (bx < .3) {
          const xx = Math.max(bx, .001);
          Ux[0] = this.heading[0] * xx, Ux[2] = this.heading[1] * xx
        }
        this.api.turnCamera(Ux, px.turnMs), this.turning = {
          to: gx,
          endMs: xx + px.turnMs
        }
      }
    }
    class rg {
      constructor(xx, px, gx, Zx) {
        this.api = xx, this.localPlayerId = px, this.juice = gx, this.tracker = Zx, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Op(xx), this.meshes = new Vp.p(xx), this.outline = new Vg(xx), this.nextCell = new Sg(xx, px, this.foreseen), this.turn = new ig(xx, px, ((xx, px) => this.nextCell.pickFrom(xx, px)))
      }
      Ls(xx) {
        const px = "active" === xx[0] ? `${xx[1]}|${xx[3]}|${xx[4]}|${xx[5]}|${xx[6]}` : "";
        if ("active" !== xx[0]) "built" === xx[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , gx, Zx, Px, Ux] = xx;
          px !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = gx) : gx === this.layerY ? this.burstUnlisted(Zx) : gx > this.layerY && this.finishLayer(gx), this.layerY = gx, this.layerCells.has(gx) || this.layerCells.set(gx, Zx.filter(mg)), this.ghostCells = Zx, this.palette = Px, this.occupiedCells = Ux
        }
        px !== this.blueprint && (this.tracker.show("active" === xx[0] && xx[2] ? {
          id: xx[1],
          y: xx[4]
        } : null), this.blueprint = px, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((xx => this.api.blockNameToBlockId(xx))), this.chunkWatch.watch([...this.ghostCells.filter(mg), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(xx) {
        this.burstUnlisted([]), xx > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = xx)
      }
      Hs() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const xx = performance.now();
        let px = !1;
        for (const [Zx, Px] of this.foreseen) {
          var gx;
          if (xx - Px > 1e3) this.foreseen.delete(Zx), px = !0, (null === (gx = this.lastFilled) || void 0 === gx ? void 0 : gx.join()) === Zx && (this.lastFilled = this.lastSeenFilled)
        }(px || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(xx) {
        const px = new Set;
        for (let Px = 0; Px < xx.length; Px += 4) px.add(`${xx[Px]},${xx[Px+1]},${xx[Px+2]}`);
        const gx = [],
          {
            ghostCells: Zx
          } = this;
        for (let Px = 0; Px < Zx.length; Px += 4) {
          const xx = `${Zx[Px]},${Zx[Px+1]},${Zx[Px+2]}`;
          !px.has(xx) && this.open.delete(xx) && gx.push(this.filledCell(Px))
        }
        this.burst(gx)
      }
      refresh() {
        const {
          ghostCells: xx,
          palette: px,
          occupiedCells: gx
        } = this, Zx = new Vp.m, Px = new Set, Ux = [], bx = [];
        let Fx = 0;
        for (let fx = 0; fx < xx.length; fx += 4) {
          const [gx, zx, kx, sx] = [xx[fx], xx[fx + 1], xx[fx + 2], xx[fx + 3]], ax = this.api.getBlockId(gx, zx, kx), wx = `${gx},${zx},${kx}`, Nx = Dp(this.blockIds[sx], ax);
          !Nx && Jp(ax) ? Zx.add(gx, zx, kx, Kp(px[sx]), Vp.l, (0, Wp.e)(px[sx])) : Nx ? this.open.has(wx) && Ux.push(this.filledCell(fx)) : Zx.add(gx, zx, kx, Vp.h, Vp.d), Nx || Fx++, !Nx && this.api.isBlockInLoadedChunk(gx, zx, kx) && (Px.add(wx), bx.push(gx, zx, kx, Jp(ax) ? 0 : 1))
        }
        this.open = Px, this.nextCell.setCells(bx), this.tracker.update(this.layerY, this.topLayerY, Fx);
        for (let fx = 0; fx < gx.length; fx += 3) {
          const [xx, px, Px] = [gx[fx], gx[fx + 1], gx[fx + 2]];
          Jp(this.api.getBlockId(xx, px, Px)) || Zx.add(xx, px, Px, Vp.h, Vp.d)
        }
        this.meshes.show(Zx.toArray()), this.burst(Ux), this.showNext(), this.turn.retry(performance.now())
      }
      burst(xx) {
        const px = performance.now(),
          gx = [];
        for (const [Px, Ux, bx] of xx) {
          const xx = [Px, Ux, bx];
          this.lastSeenFilled = xx, this.foreseen.delete(xx.join()) || gx.push(xx)
        }
        const Zx = this.isHolding(px);
        for (const Px of gx) {
          if (this.lastFilled = Px, Zx && this.pressFilled) {
            this.turn.filled(Px, px);
            continue
          }
          const xx = this.turn.arrived(Px, px);
          if (null !== xx) {
            this.pressFilled = Zx;
            for (const [px, gx] of this.foreseen) gx <= xx && this.foreseen.delete(px)
          }
        }
        this.juice.filled(xx)
      }
      showNext() {
        var xx;
        this.outline.show(null !== (xx = this.aimed) && void 0 !== xx ? xx : this.nextCell.Cw(this.lastFilled))
      }
      afterRender(xx) {
        var px;
        this.turn.look(xx);
        const gx = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === gx ? null : gx.position), this.outline.show(null !== (px = this.aimed) && void 0 !== px ? px : this.nextCell.get())
      }
      isHolding(xx) {
        return null !== this.altMs && xx - this.altMs <= 500
      }
      attemptAltAction(xx) {
        const px = performance.now();
        if (this.isHolding(px) || (this.pressFilled = !1), this.altMs = px, this.pressFilled) return "preventPlacement";
        const gx = this.findAimed(xx);
        if (null !== gx) return this.foreseen.set(gx.join(), px), this.lastFilled = gx, this.aimed = null, this.showNext(), this.turn.filled(gx, px), this.pressFilled = !0, "preventPlacement";
        {
          const gx = this.nextCell.get();
          null !== gx && this.turn.tapped(xx, gx, px)
        }
      }
      holdPressOnEntity() {
        const xx = performance.now();
        this.pressFilled && this.isHolding(xx) && (this.altMs = xx)
      }
      findAimed(xx) {
        return function(xx, px, gx, Zx, Px, Ux, bx) {
          const Fx = xx.GPx(px),
            fx = null === Fx || null === xx.blockNameToBlockId(Fx.name, !0) ? null : Fx.name,
            zx = xx.getPositionView(px),
            {
              origin: kx,
              direction: sx
            } = xx.getActionRay(),
            ax = Jg(Zx, {
              from: kx,
              dir: sx,
              reach: Gg(xx, px),
              solid: gx
            }, (px => {
              const gx = [Zx[px], Zx[px + 1], Zx[px + 2]];
              return !Dp(Px[Zx[px + 3]], xx.getBlockId(...gx)) && !bx.has(gx.join()) && xx.isBlockInLoadedChunk(...gx) && !Mg(gx, zx)
            }), (xx => null === fx || fx === Qp(Px[Zx[xx + 3]])), (xx => null !== Ux && Zx[xx] === Ux[0] && Zx[xx + 1] === Ux[1] && Zx[xx + 2] === Ux[2]));
          return -1 === ax ? null : [Zx[ax], Zx[ax + 1], Zx[ax + 2]]
        }(this.api, this.localPlayerId, xx, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(xx) {
        const {
          ghostCells: px
        } = this, [gx, Zx, Px] = Kp(this.palette[px[xx + 3]]);
        return [px[xx], px[xx + 1], px[xx + 2], gx, Zx, Px]
      }
    }

    function mg(xx, px) {
      return px % 4 !== 3
    }
    class Eg {
      constructor(xx) {
        this.api = xx, this.sent = !1
      }
      Hs() {
        this.sent || Fx.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var jg = gx(3595),
      Rg = gx(42206);

    function Ag(xx, px, gx) {
      const Zx = [255 * xx, 255 * px, 255 * gx],
        [Px, Ux, bx] = Zx.map((xx => xx + .4 * (255 - xx)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / Rg.c,
        maxLifeTime: .55 / Rg.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * Rg.c * Rg.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Zx, 1],
          maxColor: [Px, Ux, bx, 1]
        }, {
          timeFraction: 1,
          minColor: [...Zx, 0],
          maxColor: [Px, Ux, bx, 0]
        }],
        blendMode: jg.g.Standard
      }
    }
    const xZ = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / Rg.c,
      maxLifeTime: .9 / Rg.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * Rg.c * Rg.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: jg.g.OneOne
    };
    class pZ {
      constructor(xx, px) {
        this.api = xx, this.localPlayerId = px, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(xx) {
        if (this.api.particlesEnabled())
          for (const [px, gx, Zx, Px, Ux, bx] of xx.slice(0, 3)) {
            const xx = `${Px},${Ux},${bx}`;
            let Fx = this.chips.get(xx);
            void 0 === Fx && (Fx = this.api.createParticles(Ag(Px, Ux, bx), {
              pos: [px + .5, gx + .5, Zx + .5]
            }), this.chips.set(xx, Fx));
            for (let px = 0; px < 8; px++) this.setPoint(px, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Fx.emitPoints([px + .5, gx + .5, Zx + .5], this.points, 8)
          }
      }
      layerDone(xx) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const px = xx.length / 3;
        if (0 === px || !this.api.particlesEnabled()) return;
        const gx = Math.min(px, 48),
          [Zx, Px, Ux] = [xx[0] + .5, xx[1] + 1, xx[2] + .5];
        let bx = 0;
        for (let Fx = 0; Fx < gx; Fx++) {
          const fx = 3 * Math.floor(Fx * px / gx);
          for (let px = 0; px < 2; px++) this.setPoint(bx++, xx[fx] + Math.random() - Zx, xx[fx + 1] + 1 - Px, xx[fx + 2] + Math.random() - Ux, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(xZ, {
          pos: [Zx, Px, Ux]
        }), this.sparkles.emitPoints([Zx, Px, Ux], this.points, bx)
      }
      dispose() {
        var xx;
        for (const px of this.chips.values()) px.stop();
        this.chips.clear(), null === (xx = this.sparkles) || void 0 === xx || xx.stop(), this.sparkles = null
      }
      setPoint(xx, px, gx, Zx, Px) {
        const Ux = 4 * xx;
        this.points[Ux] = px, this.points[Ux + 1] = gx, this.points[Ux + 2] = Zx, this.points[Ux + 3] = Px
      }
    }
    const gZ = "SpecialAction1",
      ZZ = "KeyY",
      PZ = "KeyX";

    function UZ(xx) {
      let {
        placement: px
      } = xx;
      const gx = (0, fx.h)(rp, px.getView()),
        {
          t: Zx
        } = (0, kx.D)(),
        {
          isTouchScreen: Px
        } = (0, Fx.p)(["isTouchScreen"]),
        bx = (0, Ux.useContext)(hx),
        sx = null !== gx,
        Nx = sx && !gx.blocked && !gx.waiting;
      if ((0, dx.e)((xx => sx && !xx.repeat && !(0, Yx.isTypingInInput)() && !(0, wx.r)() && !Px), (xx => {
          const gx = function(xx, px, gx) {
            if (xx === PZ) return px.stop;
            if (xx === ZZ) return gx ? px.build : FZ;
            return zx.r[gZ].includes(xx) ? px.rotate : null
          }(xx.code, px, Nx);
          null !== gx && (xx.stopPropagation(), gx())
        })), !sx) return null;
      let Ix = Px ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return gx.blocked ? Ix = "plotsGame:placementOffPlot" : gx.toClear > 0 ? Ix = "plotsGame:placementClear" : "placeSpot" !== bx.hint && "placeBuild" !== bx.hint || (Ix = null), (0, Jx.jsx)(lx.g, {
        placement: "bottom",
        children: (0, Jx.jsxs)("div", {
          ref: bx.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Jx.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Zx(Cx(gx.id).displayName.translationKey)
          }), null !== Ix && (0, Jx.jsx)("div", {
            className: ax()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: gx.refusals > 0
            }),
            children: Zx(Ix)
          }, gx.refusals), (0, Jx.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Jx.jsxs)(sg.g, {
              onClick: px.rotate,
              children: [(0, Jx.jsx)(bZ, {
                noaAction: gZ
              }), Zx("plotsGame:placementRotate")]
            }), (0, Jx.jsxs)(sg.L, {
              onClick: px.stop,
              children: [(0, Jx.jsx)(bZ, {
                keyCode: PZ
              }), Zx("general:cancel")]
            }), (0, Jx.jsx)("span", {
              ref: bx.buildRef,
              className: ax()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === bx.hint && Nx && Px
              }),
              children: (0, Jx.jsxs)(sg.p, {
                disabled: !Nx,
                onClick: px.build,
                children: [(0, Jx.jsx)(bZ, {
                  keyCode: ZZ
                }), Zx("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function bZ(xx) {
      return (0, Jx.jsx)(vx.c, {
        className: "PlotsPlacementKey",
        ...xx
      })
    }

    function FZ() {}
    var fZ = gx(3831),
      zZ = gx(37116),
      kZ = gx(2473),
      sZ = gx(1495);
    const aZ = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function wZ(xx) {
      let {
        hud: px
      } = xx;
      const gx = (0, fx.h)(pp, px.getPlot()),
        [Zx, Px] = (0, Ux.useState)(null),
        bx = (0, zZ.p)(Zx);
      if ("none" === gx[0]) return null;
      const [, Fx, zx, kx, sx, wx] = gx;
      return (0, Jx.jsx)("div", {
        className: ax()("PlotsPlotBannerContainer", {
          Below: bx
        }),
        children: (0, Jx.jsx)(NZ, {
          plotX: Fx,
          plotZ: zx,
          ownerName: kx,
          ownerId: sx,
          relation: wx,
          plaqueRef: Px
        }, `${Fx},${zx}`)
      })
    }

    function NZ(xx) {
      var px, gx;
      let {
        plotX: Zx,
        plotZ: Px,
        ownerName: Ux,
        ownerId: bx,
        relation: Fx,
        plaqueRef: fx
      } = xx;
      const {
        t: zx
      } = (0, kx.D)(), sx = (0, kZ.g)("hiddenPlayerNames"), wx = (0, kZ.g)("players"), Nx = null === bx ? null : null !== (px = null === (gx = wx.byId[bx]) || void 0 === gx ? void 0 : gx.cosmetics) && void 0 !== px ? px : null, lx = zx("plotsGame:plotBannerCoords", {
        x: Zx,
        z: Px
      }), cx = "own" === Fx || null !== Ux;
      return (0, Jx.jsxs)("div", {
        ref: fx,
        className: ax()("PlotsPlotBanner", {
          Own: "own" === Fx,
          Shared: "shared" === Fx
        }),
        role: "status",
        children: [(0, Jx.jsxs)("span", {
          className: ax()("PlotsPlotBannerSeal", {
            Face: null !== Nx
          }),
          children: [null !== Nx && (0, Jx.jsx)(fZ.c, {
            cosmetics: Nx
          }), null === Nx && (0, Jx.jsx)(Ix.b, {
            name: aZ[Fx]
          })]
        }), (0, Jx.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Jx.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Fx && zx("plotsGame:plotBannerYours"), "own" !== Fx && null !== Ux && zx("plotsGame:plotBannerOwner", {
              name: (0, sZ.e)(Ux, sx)
            }), !cx && lx]
          }), cx && (0, Jx.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [lx, "shared" === Fx && (0, Jx.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: zx("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const lZ = function(xx, px, gx, Zx) {
      let {
        localPlayerId: Px
      } = Zx;
      const Fx = new Pp;
      let fx = null,
        zx = null,
        kx = null,
        sx = null,
        ax = null,
        wx = null;
      const Nx = [];
      return {
        onCreate: xx => {
          fx = new pZ(xx, Px);
          const px = new xp;
          zx = new rg(xx, Px, fx, px), kx = new Ep(xx, Px), sx = new Dx(xx, kx), ax = new kg(xx, Px, zx.nextCell), wx = new Eg(xx), Nx.push((0, bx.W)((0, Ux.createElement)(Fg, {
            hud: Fx,
            guide: ax,
            tracker: px,
            placement: kx
          }, (0, Ux.createElement)(wZ, {
            hud: Fx
          }), (0, Ux.createElement)(Kx, {
            journal: sx
          }), (0, Ux.createElement)(gg, {
            placement: kx
          }), (0, Ux.createElement)(UZ, {
            placement: kx
          })), {
            content: (0, Ux.createElement)(Dg, {
              journal: sx,
              hud: Fx,
              guide: ax
            })
          }))
        },
        Hs: () => {
          wx.Hs(), zx.Hs(), kx.Hs(), sx.Hs()
        },
        onPlayerAttemptAltAction: (xx, px, gx, Zx, Px, Ux) => {
          if (null !== Ux) return void zx.holdPressOnEntity();
          const bx = void 0 === px ? null : [px, gx, Zx];
          return zx.attemptAltAction(bx)
        },
        onPlayerClickUp: () => {
          zx.endPress()
        },
        onAfterRender: (xx, px) => {
          kx.afterRender(px), zx.afterRender(px), ax.afterRender(px)
        },
        onClose: () => {
          for (const xx of Nx) xx();
          fx.dispose(), zx.dispose(), kx.dispose(), fx = null, zx = null, kx = null, sx = null, ax = null, wx = null
        },
        onReceivedMessageFromServer: (xx, px) => {
          if ("plotsPlot" === xx) Fx.receivePlot(px);
          else if ("plotsBlueprint" === xx) {
            const xx = px;
            zx.Ls(xx), kx.Ls(xx)
          } else "plotsJournal" === xx ? sx.Ls(px) : "plotsJournalOpen" === xx ? sx.openFromServer(px) : "plotsPreviewEnd" === xx ? kx.endFromServer() : "plotsGuide" === xx ? Fx.receiveGuide(px) : "plotsGuideDone" === xx && Fx.receiveGuideDone()
        }
      }
    }
  },
  42157: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx
    });
    var Zx = gx(42150);
    const Px = 5,
      Ux = [0, 0, 0],
      bx = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Fx(xx, px, gx, Fx, fx, zx) {
      let [kx, sx, ax] = Fx;
      const wx = (kx + .5 - gx[0]) ** 2 + (sx - gx[1]) ** 2 + (ax + .5 - gx[2]) ** 2;
      let Nx = null;
      wx <= zx ** 2 && (Ux[0] = kx + .5, Ux[1] = sx + fx, Ux[2] = ax + .5, Nx = px.projectWorldPosToViewport(Ux));
      const lx = null !== Nx && Nx.x > -Px && Nx.x < 100 + Px && Nx.y > -Px && Nx.y < 100 + Px;
      return (0, Zx.g)(xx, !lx), lx ? (bx.x = Nx.x, bx.y = Nx.y, bx.distSq = wx, bx) : null
    }
  },
  42206: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      e: () => Ux
    });
    const Zx = 1 / .6,
      Px = {
        kind: "smokePuff"
      };
    class Ux {
      constructor(xx, px, gx) {
        this.style = xx, this.capacity = px, this.half = gx, this.particles = null, this.lastFrame = -1, this.hidden = !1
      }
      emit(xx, px, gx) {
        let Ux = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return gx !== this.lastFrame && (this.lastFrame = gx, this.hidden || (this.particles || (this.particles = xx.createParticles(function(xx, px) {
          var gx;
          const [
            [Ux, bx, Fx],
            [fx, zx, kx]
          ] = xx.colours, [sx, ax] = "number" === typeof xx.alpha ? [xx.alpha, xx.alpha] : xx.alpha;
          return {
            texture: null !== (gx = xx.texture) && void 0 !== gx ? gx : xx.soft ? Px : "square_particle",
            capacity: px,
            minLifeTime: xx.life[0] / Zx,
            maxLifeTime: xx.life[1] / Zx,
            minEmitPower: xx.power[0] * Zx,
            maxEmitPower: xx.power[1] * Zx,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            emitRate: 0,
            gravity: [0, xx.lift * Zx * Zx, 0],
            dir1: [-xx.spread, 1, -xx.spread],
            dir2: [xx.spread, 1, xx.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Ux, bx, Fx, sx],
              maxColor: [fx, zx, kx, ax]
            }, {
              timeFraction: 1,
              minColor: [Ux, bx, Fx, 0],
              maxColor: [fx, zx, kx, 0]
            }],
            blendMode: xx.blendMode
          }
        }(this.style, this.capacity), {
          pos: px,
          half: this.half
        })), this.particles.moveTo(px, this.half), this.particles.emit(Ux)), !0)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null
      }
    }
  },
  43407: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      e: () => Fx,
      i: () => fx
    });
    const Zx = new Map,
      Px = [];

    function Ux() {
      for (const xx of Px) xx()
    }

    function bx(xx) {
      var px;
      return Zx.set(xx, (null !== (px = Zx.get(xx)) && void 0 !== px ? px : 0) + 1), Ux(), () => {
        const px = Zx.get(xx) - 1;
        0 === px ? Zx.delete(xx) : Zx.set(xx, px), Ux()
      }
    }

    function Fx() {
      return [...Zx.keys()]
    }

    function fx(xx) {
      Px.push(xx)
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
  40455: (xx, px, gx) => {
    gx.d(px, {
      C: () => Jx,
      F: () => Qx,
      J: () => Kx,
      L: () => Dx,
      P: () => Wx,
      d: () => fx,
      f: () => Hx,
      h: () => Fx,
      i: () => yx,
      m: () => Tx,
      q: () => hx,
      u: () => Xx,
      v: () => ex,
      z: () => Lx
    });
    var Zx = gx(47);
    const Px = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Ux = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      bx = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Fx = Ux.filter((xx => "docsButton" !== xx)),
      fx = bx.filter((xx => "aiHelperButton" !== xx)),
      zx = "codeEditorTutorials",
      kx = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      sx = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ax = null,
      wx = null;
    const Nx = new Set,
      lx = new Set;
    let Ix = null;
    const cx = new Set,
      vx = new Set;

    function dx() {
      vx.forEach((xx => {
        xx()
      }))
    }

    function Yx() {
      if (!ax) {
        const xx = Zx.e.getItem(zx);
        ax = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof xx && null !== xx ? xx : {}
        }
      }
      return ax
    }

    function qx(xx) {
      const px = Yx();
      px[xx] || (ax = {
        ...px,
        [xx]: !0
      }, Zx.e.setItem(zx, ax))
    }

    function hx(xx) {
      return "docsOverview" === xx ? Ux : "aiHelperOverview" === xx ? bx : wx ? Px[wx] : []
    }

    function nx(xx) {
      return ("worldCodeButton" !== xx || !Yx().worldCodeIntroShown) && !cx.has(xx)
    }

    function ox(xx) {
      var px;
      return (null === (px = Ix) || void 0 === px ? void 0 : px.name) === xx ? Ix.stepsDone : Nx
    }

    function Lx(xx, px) {
      if (! function(xx) {
          return Ix ? Ix.name === xx : "welcome" === xx
        }(xx) || !nx(px) || ox(xx).has(px)) return !1;
      if (Ix) return !0;
      const gx = kx[px];
      return gx ? !Yx()[gx] || lx.has(px) : !Yx()[sx[xx]]
    }

    function Tx(xx) {
      var px;
      return null !== (px = hx(xx).find((px => Lx(xx, px)))) && void 0 !== px ? px : null
    }

    function Cx(xx) {
      var px;
      qx(sx[xx]), (null === (px = Ix) || void 0 === px ? void 0 : px.name) === xx && (Ix = null)
    }

    function Hx(xx) {
      const px = (Ix ? [Ix.name] : ["welcome", "docsOverview"]).find((px => Tx(px) === xx));
      if (!px) return;
      ox(px).add(xx);
      const gx = kx[xx];
      gx && (qx(gx), Ix || lx.add(xx)), null === Tx(px) && Cx(px), dx()
    }

    function Bx(xx, px) {
      const gx = hx(xx),
        Zx = ox(xx);
      for (let Px = gx.indexOf(px) - 1; Px >= 0; Px--)
        if (Zx.has(gx[Px]) && nx(gx[Px])) return gx[Px];
      return null
    }

    function ex(xx, px) {
      return null !== Bx(xx, px)
    }

    function Xx(xx, px) {
      const gx = Bx(xx, px);
      gx && (ox(xx).delete(gx), dx())
    }

    function yx(xx) {
      Cx(xx), "welcome" === xx && hx("welcome").forEach((xx => {
        const px = kx[xx];
        px && qx(px)
      })), dx()
    }

    function Dx(xx) {
      Ix = {
        name: xx,
        stepsDone: new Set
      }, dx()
    }

    function Jx() {
      (Ix || 0 !== Nx.size || 0 !== lx.size) && (Ix = null, Nx.clear(), lx.clear(), dx())
    }

    function Qx(xx, px) {
      const gx = px ? xx : wx === xx ? null : wx;
      gx !== wx && (wx = gx, dx())
    }

    function Kx(xx, px) {
      cx.has(xx) === px && (px ? cx.delete(xx) : cx.add(xx), dx())
    }

    function Wx(xx) {
      return vx.add(xx), () => {
        vx.delete(xx)
      }
    }
  },
  42150: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      g: () => Ux
    });
    const Zx = new WeakMap;

    function Px(xx) {
      let px = Zx.get(xx);
      return px || (px = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, Zx.set(xx, px)), px
    }

    function Ux(xx, px) {
      const gx = Px(xx);
      gx.hidden !== px && (gx.hidden = px, xx.hidden = px)
    }

    function bx(xx, px, gx) {
      const Zx = Px(xx);
      Zx.x === px && Zx.y === gx || (Zx.x = px, Zx.y = gx, xx.style.translate = `${px}vw ${gx}vh`)
    }
  },
  42065: (xx, px, gx) => {
    gx.d(px, {
      A: () => nx,
      B: () => qx,
      C: () => Yx,
      F: () => ax,
      G: () => lx,
      K: () => cx,
      L: () => Px,
      c: () => kx,
      g: () => fx,
      h: () => dx,
      j: () => zx,
      n: () => Fx,
      q: () => bx,
      u: () => Ux,
      v: () => wx,
      x: () => hx
    });
    var Zx = gx(11738);

    function Px(xx) {
      return Math.floor(xx).toLocaleString("en-US")
    }
    const Ux = 2e3,
      bx = .005,
      Fx = .001,
      fx = 2,
      zx = "Fluid Tank",
      kx = "Coolant Mixer",
      sx = 144;

    function ax(xx) {
      const px = xx.split("|")[0];
      return (0, Zx.k)(px) ? px === Zx.d ? "cryo" : "water" : null
    }
    const wx = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Nx = 63;

    function lx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const gx = px ? function(xx, px, gx) {
        const Zx = wx.findIndex((Zx => {
          let [Px, Ux, bx] = Zx;
          return Px === xx && Ux === px && bx === gx
        }));
        return Zx < 0 ? 0 : 1 << Zx
      }(px[0], px[1], px[2]) : 0;
      return "maker" === xx ? {
        kind: xx,
        faces: gx
      } : "user" === xx ? {
        kind: xx,
        faces: Nx & ~gx
      } : {
        kind: xx,
        faces: Nx
      }
    }

    function Ix(xx) {
      return "pipe" === xx || "tank" === xx || "maker" === xx
    }

    function cx(xx, px, gx) {
      return 0 !== (xx.faces & 1 << gx) && 0 !== (px.faces & 1 << (1 ^ gx)) && (Ix(xx.kind) || Ix(px.kind))
    }
    const vx = (xx, px, gx, Zx) => ({
        input: xx,
        inputAmount: Zx,
        output: px,
        outputAmount: gx
      }),
      dx = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [vx("Uranium Grit", "Uranium Pellet", 1, 12), vx("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [vx("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: sx,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Yx(xx, px) {
      return 1e3 * (null !== px && void 0 !== px ? px : 0) / xx.opMs
    }

    function qx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const gx = Yx(dx["Coolant Mixer"], sx) * px;
      return xx <= 0 ? 0 : Math.ceil(xx / gx - 1e-9)
    }
    const hx = "baf2Water",
      nx = "baf2WaterRequest"
  },
  43393: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      e: () => sx
    });
    var Zx = gx(11659),
      Px = gx(11687),
      Ux = gx(11705);
    const bx = [0, 0, 0, 1, 1, 1],
      Fx = (0, Px.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      fx = (0, Px.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      zx = (0, Px.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      kx = [0, 1, 2, 3].map((xx => (0, Px.e)((0, Px.n)([
        [3, 2, 0, 5, 7, 3]
      ], xx))));

    function sx(xx) {
      const {
        nI: px,
        model: gx,
        blockModel: Px,
        meta: sx
      } = Zx.i[xx];
      return void 0 !== px ? px : "CentreCross" === gx ? Fx : null !== Px && void 0 !== Px && Px.startsWith("torch") ? sx.halfblockPlacement === Ux.d.side ? kx[sx.rot - 1] : sx.halfblockPlacement === Ux.d.top ? zx : fx : bx
    }
  },
  42055: (xx, px, gx) => {
    gx.d(px, {
      e: () => Jx,
      h: () => Qx
    });
    var Zx = gx(11659),
      Px = gx(11695);
    const Ux = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var bx = gx(11714),
      Fx = gx(41857),
      fx = gx(11705);
    const zx = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function kx(xx) {
      let [px, gx] = xx;
      return [-gx, px]
    }

    function sx(xx, px) {
      return xx[0] === px[0] && xx[1] === px[1]
    }

    function ax(xx, px) {
      return xx[0] * px[0] + xx[1] * px[1] === 0
    }
    const wx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Nx = gx(11734);

    function lx(xx, px, gx, Zx, Px) {
      return px < Nx.u || px >= Nx.u + Nx.x || Math.floor(xx / Nx.D) === Math.floor(Zx / Nx.D) && Math.floor(gx / Nx.D) === Math.floor(Px / Nx.D)
    }
    const Ix = "Splitter",
      cx = "Sorting Gate",
      vx = new Set(Nx.N),
      dx = new Set([...Nx.N, "Belt Loader", "Fast Loader", cx]),
      Yx = new Set(Nx.B),
      qx = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function hx(xx) {
      var px, gx;
      return null !== (px = null === (gx = Zx.i[xx]) || void 0 === gx ? void 0 : gx.meta.rootName) && void 0 !== px ? px : ""
    }

    function nx(xx) {
      return hx(xx) === Nx.l && (0, Nx.X)(Zx.i[xx].name)
    }
    var ox = gx(11700),
      Lx = gx(11725);
    const Tx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Cx(xx) {
      var px, gx;
      const Px = null === (px = Zx.i[xx]) || void 0 === px ? void 0 : px.meta;
      return (null === Px || void 0 === Px ? void 0 : Px.rootName) !== Lx.m ? null : {
        rot: null !== (gx = Px.rot) && void 0 !== gx ? gx : 1,
        half: (0, Lx.d)(Px.rootName, Px.metaStr)
      }
    }

    function Hx(xx, px, gx, Zx) {
      return Cx(xx(px, gx, Zx))
    }

    function Bx(xx, px) {
      return null !== px ? (0, Lx.c)(Lx.m, xx, px) : 1 === xx ? Lx.m : `${Lx.m}|meta|rot${xx}`
    }

    function ex(xx, px, gx, Zx, Px) {
      let {
        rot: Ux,
        half: bx
      } = Px;
      const [Fx, fx] = (0, Lx.j)(Ux, bx), zx = Hx(xx, px + Fx, gx, Zx + fx);
      return null !== zx && zx.rot === Ux && zx.half === Lx.q[bx]
    }
    var Xx = gx(11763);
    var yx = gx(42062);
    const Dx = [new class {
      constructor() {
        this.reshapeOffsets = wx
      }
      handles(xx) {
        var px;
        return "Stairs" === (null === (px = Zx.i[xx]) || void 0 === px ? void 0 : px.model)
      }
      affects(xx) {
        return this.handles(xx)
      }
      shape(xx, px, gx, Px, Ux) {
        const bx = this.stairsOf(Ux),
          Fx = this.cornerAt(xx, px, gx, Px, bx),
          zx = bx.half === fx.d.top ? "top" : "bot";
        return (0, Zx.j)(`${Zx.i[Ux].meta.rootName}|meta|rot${bx.rot}|${zx}${null===Fx?"":`|${Fx}`}`)
      }
      stairsOf(xx) {
        const {
          rot: px,
          halfblockPlacement: gx
        } = Zx.i[xx].meta;
        return {
          rot: px,
          half: gx
        }
      }
      stairsAt(xx, px, gx, Zx) {
        const Px = xx(px, gx, Zx);
        return this.handles(Px) ? this.stairsOf(Px) : null
      }
      cornerAt(xx, px, gx, Zx, Px) {
        let {
          rot: Ux,
          half: bx
        } = Px;
        const Fx = zx[Ux],
          fx = Px => {
            let [Fx, fx] = Px;
            const zx = this.stairsAt(xx, px + Fx, gx, Zx + fx);
            return null !== zx && zx.rot === Ux && zx.half === bx
          },
          wx = this.stairsAt(xx, px + Fx[0], gx, Zx + Fx[1]);
        if (null !== wx && wx.half === bx) {
          const xx = zx[wx.rot];
          if (ax(Fx, xx) && !fx([-xx[0], -xx[1]])) return sx(xx, kx(Fx)) ? "outerLeft" : "outerRight"
        }
        const Nx = this.stairsAt(xx, px - Fx[0], gx, Zx - Fx[1]);
        if (null !== Nx && Nx.half === bx) {
          const xx = zx[Nx.rot];
          if (ax(Fx, xx) && !fx(xx)) return sx(xx, kx(Fx)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ux, this.rootIds = new Set(Px.l.map((xx => (0, Zx.j)(xx))))
      }
      handles(xx) {
        var px;
        const gx = null === (px = Zx.i[xx]) || void 0 === px ? void 0 : px.meta;
        return void 0 !== gx && this.rootIds.has(gx.rootId)
      }
      affects(xx) {
        return this.handles(xx)
      }
      placedBy(xx) {
        return Zx.i[xx].meta.rootName === Px.r ? null : Px.r
      }
      shape(xx, px, gx, Ux, bx) {
        const {
          rootId: Fx,
          rootName: fx,
          rot: zx
        } = Zx.i[bx].meta;
        let kx = 0;
        return Px.y[zx].forEach(((Px, bx) => {
          var fx;
          let [sx, ax, wx] = Px;
          const Nx = null === (fx = Zx.i[xx(px + sx, gx + ax, Ux + wx)]) || void 0 === fx ? void 0 : fx.meta;
          (null === Nx || void 0 === Nx ? void 0 : Nx.rootId) === Fx && Nx.rot === zx && (kx |= 1 << bx)
        })), (0, Zx.j)((0, Px.h)(fx, zx, kx))
      }
    }, ...bx.e.map((xx => new Fx.d(xx))), new class {
      constructor() {
        this.reshapeOffsets = qx
      }
      handles(xx) {
        const px = hx(xx);
        return vx.has(px) || px === Nx.l
      }
      affects(xx) {
        const px = hx(xx);
        return dx.has(px) || Yx.has(px) || px === Ix || px === Nx.l || void 0 !== Nx.d[px]
      }
      shape(xx, px, gx, Px, Ux, bx) {
        const {
          rootName: Fx,
          rot: fx
        } = Zx.i[Ux].meta;
        return Fx === Nx.l ? bx ? Ux : function(xx, px, gx, Px, Ux) {
          const [bx, Fx] = Nx.h[Ux - 1];
          for (let fx = 1; fx <= Nx.M; fx++) {
            const [zx, kx] = [px - bx * fx, Px - Fx * fx], sx = xx(zx, gx, kx);
            if (hx(sx) === Nx.l && Zx.i[sx].meta.rot === Ux && lx(px, gx, Px, zx, kx)) return (0, Zx.j)((0, Nx.db)(Ux, !nx(sx)))
          }
          return (0, Zx.j)((0, Nx.db)(Ux, !1))
        }(xx, px, gx, Px, fx) : (0, Zx.j)((0, Nx.P)(Fx, fx, function(xx, px, gx, Px, Ux) {
          const [bx, Fx] = Nx.h[Ux - 1], fx = (Ux, bx) => function(xx, px, gx) {
            var Px;
            const Ux = null === (Px = Zx.i[xx]) || void 0 === Px ? void 0 : Px.meta;
            if (!Ux) return !1;
            const bx = Ux.rootName,
              Fx = dx.has(bx) || nx(xx);
            if (!Fx && !Yx.has(bx) && bx !== Ix) return !1;
            const [fx, zx] = Nx.h[Ux.rot - 1];
            if (Fx && fx === -px && zx === -gx) return !0;
            if (Yx.has(bx)) return fx === px && zx === gx;
            const kx = Zx.i[xx].name;
            return (bx === Ix ? (0, Nx.bb)(kx, fx, zx) : bx === cx ? [(0, Nx.T)(kx, fx, zx)] : []).some((xx => {
              let [Zx, Px] = xx;
              return Zx === -px && Px === -gx
            }))
          }(xx(px + Ux, gx, Px + bx), Ux, bx), zx = xx(px - bx, gx, Px - Fx), kx = hx(zx) === Ix && Zx.i[zx].meta.rot === Ux, sx = 1 === Nx.d[hx(xx(px, gx - 1, Px))] || -1 === Nx.d[hx(xx(px, gx + 1, Px))];
          if (sx || kx || fx(-bx, -Fx)) return null;
          const ax = fx(-Fx, bx),
            wx = fx(Fx, -bx);
          if (ax === wx) return null;
          return ax ? "turnLeft" : "turnRight"
        }(xx, px, gx, Px, fx)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Tx, this.rootId = (0, Zx.j)(Lx.m)
      }
      handles(xx) {
        var px;
        return (null === (px = Zx.i[xx]) || void 0 === px ? void 0 : px.meta.rootId) === this.rootId
      }
      affects(xx) {
        return this.handles(xx)
      }
      shape(xx, px, gx, Px, Ux, bx, Fx) {
        const fx = Cx(Ux);
        return bx ? (0, Zx.j)(Bx(fx.rot, this.reshapedHalf(xx, px, gx, Px, fx))) : (0, Zx.j)(Bx(fx.rot, Fx ? null : this.placedHalf(xx, px, gx, Px, fx.rot)))
      }
      placedHalf(xx, px, gx, Zx, Px) {
        const [Ux, bx] = ox.e[Px];
        for (const [Fx, fx] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const zx = px + fx * Ux,
            kx = Zx + fx * bx,
            sx = Hx(xx, zx, gx, kx);
          if (null !== sx && sx.rot === Px && (null === sx.half || !ex(xx, zx, gx, kx, sx))) return Fx
        }
        return null
      }
      reshapedHalf(xx, px, gx, Zx, Px) {
        if (null !== Px.half && ex(xx, px, gx, Zx, Px)) return Px.half;
        for (const Ux of ["right", "left"]) {
          const [bx, Fx] = (0, Lx.j)(Px.rot, Ux), fx = Hx(xx, px + bx, gx, Zx + Fx);
          if (null !== fx && fx.rot === Px.rot && fx.half === Lx.q[Ux]) return Ux
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(xx) {
        var px;
        const gx = null === (px = Zx.i[xx]) || void 0 === px ? void 0 : px.meta.rootId;
        return void 0 !== gx && !0 === Zx.i[gx].connectedTexture
      }
      affects() {
        return !1
      }
      shape(xx, px, gx, Px, Ux, bx, Fx) {
        if (bx) return Ux;
        const {
          rootId: fx,
          rootName: zx
        } = Zx.i[Ux].meta;
        return Fx ? (0, Zx.j)((0, Xx.f)(zx)) : fx
      }
    }, new yx.e];

    function Jx(xx, px, gx, Zx, Px) {
      let Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const Fx of Dx)
        if (Fx.handles(Px)) return Fx.shape(xx, px, gx, Zx, Px, Ux, bx);
      return Px
    }

    function Qx(xx) {
      for (const Zx of Dx) {
        var px, gx;
        if (Zx.handles(xx)) return null !== (px = null === (gx = Zx.placedBy) || void 0 === gx ? void 0 : gx.call(Zx, xx)) && void 0 !== px ? px : null
      }
      return null
    }
  },
  42062: (xx, px, gx) => {
    gx.d(px, {
      e: () => Lx,
      f: () => Yx,
      j: () => dx
    });
    var Zx = gx(11659),
      Px = gx(11684),
      Ux = gx(11738),
      bx = gx(42065),
      Fx = gx(11734);
    const fx = (0, bx.G)("pipe"),
      zx = (0, bx.G)("tank"),
      kx = (0, bx.G)("port"),
      sx = "Reactor Port";

    function ax(xx, px, gx) {
      const Zx = new Set([Ux.e, Ux.d, sx, ...px, ...gx, ...xx ? [bx.j] : []]);
      return {
        makers: new Set(px),
        roots: Zx
      }
    }
    const wx = {
        water: ax(!0, ["Condenser"], ["Centrifuge", "Synthesizer", bx.c]),
        cryo: ax(!1, [bx.c], [])
      },
      Nx = new Set([...wx.water.roots, ...wx.cryo.roots]),
      lx = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Ix = Px.h.map((xx => lx[xx])),
      cx = Ix.map((xx => {
        let [px, gx, Zx] = xx;
        return bx.v.findIndex((xx => {
          let [Px, Ux, bx] = xx;
          return Px === px && Ux === gx && bx === Zx
        }))
      }));

    function vx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const gx = Zx.i[xx],
        Px = null === gx || void 0 === gx ? void 0 : gx.meta.rootName,
        ax = wx[px];
      if (!Px || !ax.roots.has(Px)) return null;
      if ((0, Ux.k)(Px)) return (0, bx.F)(gx.name) === px ? fx : null;
      if (Px === bx.j) return zx;
      if (Px === sx) return gx.name.endsWith("|Water") ? kx : null;
      const [Nx, lx] = Fx.h[(gx.meta.rot || 1) - 1];
      return (0, bx.G)(ax.makers.has(Px) ? "maker" : "user", [-Nx, 0, -lx])
    }

    function dx(xx, px, gx, Px) {
      let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Fx
      } = wx[Ux];
      return Ix.some(((zx, kx) => {
        var sx, ax;
        let [wx, Nx, lx] = zx;
        const Ix = xx(px + wx, gx + Nx, Px + lx),
          dx = vx(Ix, Ux);
        return null !== dx && Fx.has(null !== (sx = null === (ax = Zx.i[Ix]) || void 0 === ax ? void 0 : ax.meta.rootName) && void 0 !== sx ? sx : "") && !(0, bx.K)(fx, dx, cx[kx])
      }))
    }

    function Yx(xx) {
      const px = Zx.i[xx];
      return px ? (0, bx.F)(px.name) : null
    }
    let qx = null;

    function hx(xx) {
      if (!qx) {
        qx = new Map;
        for (const xx of ["water", "cryo"])
          for (let px = 0; px < 64; px++)
            for (const gx of [!1, !0]) qx.set((0, Ux.o)(xx, px, gx), {
              Jw: xx,
              mask: px,
              full: gx
            })
      }
      return qx.get(xx)
    }
    const nx = new Map(Array.from({
      length: Ux.i + 1
    }, ((xx, px) => [(0, Ux.s)(px), px])));

    function ox(xx, px, gx, Px, Ux, bx) {
      return Ix.some(((Fx, fx) => {
        var zx, kx, sx;
        let [ax, wx, Nx] = Fx;
        if (0 === (bx >> fx & 1)) return !1;
        const lx = null !== (zx = null === (kx = Zx.i[xx(px + ax, gx + wx, Px + Nx)]) || void 0 === kx ? void 0 : kx.name) && void 0 !== zx ? zx : "",
          Ix = hx(lx);
        return Ix ? Ix.Jw === Ux && Ix.full : (null !== (sx = function(xx) {
          var px;
          return null !== (px = nx.get(xx)) && void 0 !== px ? px : null
        }(lx)) && void 0 !== sx ? sx : 0) > 0
      }))
    }
    class Lx {
      constructor() {
        this.reshapeOffsets = Ix
      }
      handles(xx) {
        return null !== Yx(xx)
      }
      affects(xx) {
        var px, gx;
        return Nx.has(null !== (px = null === (gx = Zx.i[xx]) || void 0 === gx ? void 0 : gx.meta.rootName) && void 0 !== px ? px : "")
      }
      placedBy(xx) {
        var px;
        return (null === (px = Zx.i[xx]) || void 0 === px ? void 0 : px.meta.rootName) === Ux.d ? Ux.e : null
      }
      shape(xx, px, gx, Px, Fx, zx) {
        var kx, sx, ax;
        const wx = null !== (kx = null === (sx = Zx.i[Fx]) || void 0 === sx ? void 0 : sx.name) && void 0 !== kx ? kx : "",
          Nx = zx || wx !== Ux.e ? null !== (ax = (0, bx.F)(wx)) && void 0 !== ax ? ax : "water" : function(xx, px, gx, Zx) {
            return Ix.some(((Px, Ux) => {
              let [Fx, zx, kx] = Px;
              const sx = vx(xx(px + Fx, gx + zx, Zx + kx), "cryo");
              return null !== sx && "port" !== sx.kind && (0, bx.K)(fx, sx, cx[Ux])
            })) ? "cryo" : "water"
          }(xx, px, gx, Px),
          lx = function(xx, px, gx, Zx) {
            let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Ux = 0;
            return Ix.forEach(((Fx, zx) => {
              let [kx, sx, ax] = Fx;
              const wx = vx(xx(px + kx, gx + sx, Zx + ax), Px);
              wx && (0, bx.K)(fx, wx, cx[zx]) && (Ux |= 1 << zx)
            })), Ux
          }(xx, px, gx, Px, Nx),
          dx = zx ? function(xx) {
            var px;
            return !0 === (null === (px = hx(xx)) || void 0 === px ? void 0 : px.full)
          }(wx) : ox(xx, px, gx, Px, Nx, lx);
        return (0, Zx.j)((0, Ux.o)(Nx, lx, dx))
      }
    }
  },
  40463: (xx, px, gx) => {
    function Zx(xx, px) {
      return null === xx || null === px ? xx === px : xx[0] === px[0] && xx[1] === px[1] && xx[2] === px[2]
    }

    function Px(xx) {
      return [xx[0] + .5, xx[1] + .5, xx[2] + .5]
    }
    gx.d(px, {
      c: () => Px,
      d: () => Zx
    })
  },
  41805: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx,
      g: () => Ux
    });
    const Zx = ["Chest", "Loot Chest", "Moonstone Chest"],
      Px = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function Ux(xx) {
      return Px.find((px => px.exactMatch ? xx === px.name : xx.includes(px.name)))
    }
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
  42233: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);