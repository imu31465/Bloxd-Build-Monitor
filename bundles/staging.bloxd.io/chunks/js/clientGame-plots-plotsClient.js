export const id = 26;
export const ids = [26];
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
  35970: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(5638),
      Kx = Ox(5646);

    function hx(xx) {
      let {
        children: Hx,
        showing: Ox,
        globallyUniqueKey: hx,
        alwaysMountChildren: cx = !1,
        doGameplayStartStopOnShow: Jx = !0,
        keepsMovement: tx = !1
      } = xx;
      return (0, Kx.b)(!0, Ox, hx, tx), (0, rx.c)(Jx, Ox), Ox || cx ? Hx : null
    }
  },
  39229: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Yx,
      h: () => zx,
      i: () => Wx,
      m: () => Ix
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(64),
      cx = Ox(83),
      Jx = Ox(1678),
      tx = Ox(1778),
      Sx = Ox(1672),
      Dx = Ox(1468),
      ox = Ox(1360),
      ix = Ox(39234),
      Xx = Ox(1484);

    function Ix(xx) {
      const [Hx, Ox] = (0, hx.useState)((() => (0, ix.k)(xx)));
      return (0, hx.useEffect)((() => (Ox((0, ix.k)(xx)), (0, ix.F)((() => {
        Ox((0, ix.k)(xx))
      })))), [xx]), Hx
    }

    function jx(xx, Hx) {
      "function" === typeof xx ? xx(Hx) : xx && (xx.current = Hx)
    }

    function Nx(xx) {
      let {
        tutorial: Hx,
        step: Ox,
        enabled: rx = !0
      } = xx;
      const Kx = Ix(Hx);
      return rx && Kx === Ox
    }

    function Ax(xx, Hx) {
      const Ox = (0, ix.m)(xx),
        rx = Ox.indexOf(Hx);
      return !Ox.slice(rx + 1).some((Hx => (0, ix.v)(xx, Hx)))
    }

    function fx(xx, Hx, Ox, rx) {
      let {
        tutorial: Kx,
        step: hx,
        waitForClick: cx = !1,
        onPrevious: Jx
      } = xx;
      const tx = Hx && (0, ix.r)(Kx, hx),
        Sx = Hx && !Ax(Kx, hx),
        ox = cx ? rx : Ox;
      let Xx = null;
      tx ? Xx = () => {
        null === Jx || void 0 === Jx || Jx(), (0, ix.p)(Kx, hx)
      } : Sx && (Xx = () => {
        (0, ix.h)(Kx)
      }), (0, Dx.m)("popup", null !== ox && void 0 !== ox ? ox : Ox, Xx, Hx && null !== ox, null, tx ? void 0 : "controller:menusSkipTutorial")
    }

    function Tx(xx) {
      let {
        tutorial: Hx,
        step: Ox,
        text: rx,
        waitForClick: Kx = !1,
        onPrevious: hx
      } = xx;
      const {
        t: cx
      } = (0, ox.D)(), Jx = Ax(Hx, Ox);
      return (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, Xx.jsx)("div", {
          className: "TutorialStepText",
          children: rx
        }), (0, Xx.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ix.r)(Hx, Ox) && (0, Xx.jsx)(tx.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === hx || void 0 === hx || hx(), (0, ix.p)(Hx, Ox)
            },
            children: cx("tutorial:back")
          }), !Kx && (0, Xx.jsx)(tx.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ix.f)(Ox)
            },
            padDefaultFocus: !0,
            children: cx(Jx ? "tutorial:done" : "tutorial:next")
          }), !Jx && (0, Xx.jsx)(tx.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ix.h)(Hx)
            },
            children: cx("tutorial:skip")
          })]
        })]
      })
    }
    const ax = 6;

    function Px(xx) {
      let {
        rect: Hx,
        margin: Ox
      } = xx;
      const rx = Math.max(0, Hx.top - Ox),
        Kx = Hx.bottom + Ox,
        hx = Math.max(0, Hx.left - Ox),
        cx = Hx.right + Ox;
      return (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, Xx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: rx
          }
        }), (0, Xx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kx,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Xx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rx,
            left: 0,
            width: hx,
            height: Kx - rx
          }
        }), (0, Xx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rx,
            left: cx,
            right: 0,
            height: Kx - rx
          }
        })]
      })
    }

    function zx(xx) {
      let {
        target: Hx,
        placement: Ox,
        boxRef: rx,
        className: tx,
        spotlight: Dx = !0,
        spotlightMargin: ox = ax,
        children: ix
      } = xx;
      const {
        getArrowProps: Ix,
        getTooltipProps: jx,
        setTooltipRef: Nx,
        setTriggerRef: Ax,
        update: fx
      } = (0, Jx.c)({
        placement: Ox,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, ox]
      });
      (0, hx.useLayoutEffect)((() => {
        Ax(Hx)
      }), [Hx, Ax]);
      const Tx = function(xx, Hx) {
        const [Ox, rx] = (0, hx.useState)(null);
        return (0, hx.useEffect)((() => {
          if (!Hx || !xx) return void rx(null);
          let Ox = 0,
            Kx = null;
          const hx = () => {
            const Hx = xx.getBoundingClientRect();
            Kx && Hx.left === Kx.left && Hx.top === Kx.top && Hx.width === Kx.width && Hx.height === Kx.height || (Kx = Hx, rx(Hx)), Ox = requestAnimationFrame(hx)
          };
          return hx(), () => {
            cancelAnimationFrame(Ox)
          }
        }), [xx, Hx]), Ox
      }(Hx, Dx);
      (0, hx.useEffect)((() => {
        null === fx || void 0 === fx || fx()
      }), [Tx, fx]), (0, hx.useEffect)((() => {
        if (Dx || !Hx || !fx) return;
        const xx = new ResizeObserver((() => {
          fx()
        }));
        return xx.observe(Hx), Hx.parentElement && xx.observe(Hx.parentElement), () => {
          xx.disconnect()
        }
      }), [Hx, Dx, fx]), (0, hx.useEffect)((() => {
        Dx && (null === Hx || void 0 === Hx || Hx.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Hx, Dx]);
      const zx = (0, hx.useCallback)((xx => {
        Nx(xx), rx && (rx.current = xx)
      }), [Nx, rx]);
      return (0, cx.createPortal)((0, Xx.jsxs)(Xx.Fragment, {
        children: [Tx && (0, Xx.jsx)(Px, {
          rect: Tx,
          margin: ox
        }), (0, Xx.jsxs)("div", {
          ref: zx,
          ...jx({
            className: Kx()("tooltip-container SmallTextLight TutorialStep", tx)
          }),
          children: [ix, (0, Xx.jsx)("div", {
            ...Ix({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Sx.h)())
    }
    const Wx = (0, hx.forwardRef)((function(xx, Hx) {
      let {
        placement: Ox = "right",
        children: rx,
        ...Kx
      } = xx;
      const cx = Nx(Kx),
        Jx = (0, hx.useRef)(null),
        tx = (0, hx.useRef)(null);
      fx(Kx, cx, Jx, tx);
      const [Sx, Dx] = (0, hx.useState)(null), ox = rx.ref, ix = (0, hx.useCallback)((xx => {
        tx.current = xx, Dx(xx), jx(Hx, xx), jx(ox, xx)
      }), [Hx, ox]);
      return (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, hx.cloneElement)(rx, {
          ref: ix
        }), cx && (0, Xx.jsx)(zx, {
          target: Sx,
          placement: Ox,
          boxRef: Jx,
          children: (0, Xx.jsx)(Tx, {
            ...Kx
          })
        })]
      })
    }));

    function Yx(xx) {
      const Hx = Nx(xx),
        Ox = (0, hx.useRef)(null);
      return fx(xx, Hx, Ox, null), Hx ? (0, cx.createPortal)((0, Xx.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Xx.jsx)("div", {
          ref: Ox,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Xx.jsx)(Tx, {
            ...xx
          })
        })
      }), (0, Sx.h)()) : null
    }
  },
  36131: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      f: () => tx,
      j: () => Sx,
      n: () => Dx,
      o: () => Ix
    });
    var rx = Ox(64),
      Kx = Ox(4603),
      hx = Ox(3735),
      cx = Ox(21);
    const Jx = 8,
      tx = "InGameHeaderContainer",
      Sx = "TopRightElements";

    function Dx(xx) {
      const [Hx] = (0, Kx.e)(), [Ox, hx] = (0, rx.useState)(!1);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const Hx = document.querySelector(`.${tx}`),
          Ox = document.querySelector(`.${Sx}`),
          rx = () => {
            const rx = xx.getBoundingClientRect(),
              Kx = Hx ? Hx.getBoundingClientRect().right : 0,
              cx = Ox ? Ox.getBoundingClientRect().left : window.innerWidth,
              tx = rx.left < Kx + Jx,
              Sx = rx.right > cx - Jx;
            hx(tx || Sx)
          };
        rx();
        const Kx = new ResizeObserver(rx);
        return Kx.observe(xx), Hx && Kx.observe(Hx), Ox && Kx.observe(Ox), () => {
          Kx.disconnect()
        }
      }), [xx, Hx]), Ox
    }
    const ox = `.InGameUi .${tx}`,
      ix = [ox, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Xx = 1e3;

    function Ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Kx, tx] = (0, rx.useState)(null);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const rx = new ResizeObserver((() => {
          Sx()
        }));
        rx.observe(xx), Hx && Hx !== xx && rx.observe(Hx);
        let Kx = [];

        function Sx() {
          var hx, cx, Sx;
          const Dx = xx.getBoundingClientRect(),
            Xx = function() {
              const xx = ix.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              for (const Hx of xx) Kx.includes(Hx) || rx.observe(Hx);
              for (const Hx of Kx) xx.includes(Hx) || rx.unobserve(Hx);
              return Kx = xx, xx
            }(),
            Ix = Xx.filter((xx => {
              const Hx = xx.getBoundingClientRect();
              return Hx.width > 0 && Hx.height > 0 && Dx.left < Hx.right + Jx && Dx.right > Hx.left - Jx
            }));
          if (0 === Ix.length && !Ox) return void tx(null);
          const jx = Xx.find((xx => xx.matches(ox))),
            Nx = Math.max(null !== (hx = null === jx || void 0 === jx ? void 0 : jx.getBoundingClientRect().bottom) && void 0 !== hx ? hx : 0, ...Ix.map((xx => xx.getBoundingClientRect().bottom))),
            Ax = null !== (cx = null === Hx || void 0 === Hx || null === (Sx = Hx.offsetParent) || void 0 === Sx ? void 0 : Sx.getBoundingClientRect().top) && void 0 !== cx ? cx : 0;
          tx(Math.ceil(Nx + Jx / 2) - Math.round(Ax))
        }
        const Dx = setInterval(Sx, Xx);
        Sx(), window.addEventListener("resize", Sx);
        const Ix = (0, cx.m)(hx.f, Sx);
        return () => {
          rx.disconnect(), clearInterval(Dx), window.removeEventListener("resize", Sx), Ix()
        }
      }), [xx, Hx, Ox]), Kx
    }
  },
  40404: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx,
      c: () => rx,
      e: () => Jx,
      h: () => Kx,
      j: () => cx,
      n: () => hx
    });
    const rx = 1.001,
      Kx = .501,
      hx = .025,
      cx = .75,
      Jx = .08,
      tx = 4;

    function Sx() {
      const xx = Kx,
        Hx = hx,
        Ox = xx - Hx / 2,
        rx = (2 * xx - 2 * Hx) / (2 * tx - 1),
        cx = [];
      for (const Kx of [-Ox, Ox])
        for (const hx of [-Ox, Ox])
          for (let Ox = 0; Ox < tx; Ox++) {
            const Jx = -xx + Hx + rx * (2 * Ox + .5);
            cx.push([rx, Hx, Hx, Jx, Kx, hx]), cx.push([Hx, rx, Hx, Kx, Jx, hx]), cx.push([Hx, Hx, rx, Kx, hx, Jx])
          }
      for (const Kx of [-Ox, Ox])
        for (const xx of [-Ox, Ox])
          for (const rx of [-Ox, Ox]) cx.push([Hx, Hx, Hx, Kx, xx, rx]);
      return cx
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
  40871: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      f: () => Jx,
      g: () => tx
    });
    const rx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Kx = [0, 1, 2, 0, 2, 3],
      hx = [4, 5];

    function cx(xx, Hx, Ox, rx, Kx) {
      for (let cx = 0; cx < 6; cx++) hx.includes(cx) === Kx && Sx(xx, Hx, Ox, rx, cx)
    }

    function Jx(xx, Hx, Ox, rx) {
      for (let Kx = 0; Kx < 6; Kx++) Sx(xx, Hx, Ox, rx, Kx)
    }

    function tx(xx, Hx, Ox, hx, cx) {
      for (let Jx = 0; Jx < 6; Jx++)
        for (const tx of [0, 1]) {
          const [Sx, Dx, ox] = [tx + 2, tx + 1, (tx + 3) % 4], ix = xx.length / 3;
          for (const [Hx, Kx] of [
              [tx, Dx],
              [Sx, Dx],
              [Sx, ox],
              [tx, ox]
            ])
            for (let tx = 0; tx < 3; tx++) {
              const Sx = rx[3 * (4 * Jx + Hx) + tx],
                Dx = rx[3 * (4 * Jx + Kx) + tx];
              xx.push((Sx + (Dx - Sx) * cx) * hx / 2 + Ox[tx])
            }
          for (const xx of Kx) Hx.push(ix + xx)
        }
    }

    function Sx(xx, Hx, Ox, hx, cx) {
      let [Jx, tx, Sx] = Ox, [Dx, ox, ix] = hx;
      const Xx = xx.length / 3;
      for (let Kx = 4 * cx; Kx < 4 * cx + 4; Kx++) xx.push(rx[3 * Kx] * Dx / 2 + Jx, rx[3 * Kx + 1] * ox / 2 + tx, rx[3 * Kx + 2] * ix / 2 + Sx);
      for (const rx of Kx) Hx.push(Xx + rx)
    }
  },
  41924: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      c: () => tx,
      g: () => cx,
      i: () => Sx,
      l: () => Dx
    });
    var rx = Ox(41932),
      Kx = Ox(40871);
    const hx = .35,
      cx = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Jx = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      tx = [.95, .2, .15];
    class Sx {
      constructor() {
        this.groups = []
      }
      add(xx, Hx, Ox, Kx, hx) {
        let cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rx.d;
        for (const rx of this.groups)
          if (ix(rx, Kx, hx)) return rx.cells.push(xx, Hx, Ox), void rx.boxes.push(cx);
        this.groups.push({
          rgb: Kx,
          look: hx,
          cells: [xx, Hx, Ox],
          boxes: [cx]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Dx {
      constructor(xx) {
        this.api = xx, this.shown = []
      }
      show(xx) {
        const Hx = [];
        for (const Ox of xx) {
          const xx = this.shown.findIndex((xx => {
            let {
              group: Hx
            } = xx;
            return ix(Hx, Ox.rgb, Ox.look) && Xx(Hx, Ox)
          })); - 1 === xx ? Hx.push(this.build(Ox)) : (Hx.push(this.shown[xx]), this.shown.splice(xx, 1))
        }
        this.dispose(), this.shown = Hx
      }
      dispose() {
        for (const {
            meshes: xx
          }
          of this.shown)
          for (const Hx of xx) this.api.disposeGameMesh(Hx);
        this.shown = []
      }
      build(xx) {
        const {
          rgb: Hx,
          look: Ox,
          boxes: rx
        } = xx, cx = [Hx[0] + (1 - Hx[0]) * hx, Hx[1] + (1 - Hx[1]) * hx, Hx[2] + (1 - Hx[2]) * hx], Jx = [this.buildMesh(xx.cells, Hx, Ox.alpha, ((xx, Hx, Kx, hx) => {
          ox(xx, Hx, Kx, rx[hx], Ox.size, !1)
        })), this.buildMesh(xx.cells, cx, Ox.alpha, ((xx, Hx, Kx, hx) => {
          ox(xx, Hx, Kx, rx[hx], Ox.size, !0)
        }))];
        return Ox.crossed && Jx.push(this.buildMesh(xx.cells, Hx, .9, ((xx, Hx, rx) => {
          (0, Kx.g)(xx, Hx, rx, Ox.size + .01, .12)
        }))), {
          group: xx,
          meshes: Jx
        }
      }
      buildMesh(xx, Hx, Ox, rx) {
        const Kx = [xx[0], xx[1], xx[2]],
          hx = [],
          cx = [];
        for (let Jx = 0; Jx < xx.length; Jx += 3) rx(hx, cx, [xx[Jx] - Kx[0] + .5, xx[Jx + 1] - Kx[1] + .5, xx[Jx + 2] - Kx[2] + .5], Jx / 3);
        return this.api.createGameMesh({
          positions: hx,
          indices: cx
        }, {
          rgb: [Hx[0], Hx[1], Hx[2]],
          alpha: Ox
        }, Kx)
      }
    }

    function ox(xx, Hx, Ox, rx, hx, cx) {
      for (let Jx = 0; Jx < rx.length; Jx += 6) {
        const tx = [0, 0, 0],
          Sx = [0, 0, 0];
        for (let xx = 0; xx < 3; xx++) tx[xx] = Ox[xx] + ((rx[Jx + xx] + rx[Jx + xx + 3]) / 2 - .5) * hx, Sx[xx] = (rx[Jx + xx + 3] - rx[Jx + xx]) * hx;
        (0, Kx.b)(xx, Hx, tx, Sx, cx)
      }
    }

    function ix(xx, Hx, Ox) {
      return xx.rgb[0] === Hx[0] && xx.rgb[1] === Hx[1] && xx.rgb[2] === Hx[2] && xx.look === Ox
    }

    function Xx(xx, Hx) {
      if (xx.cells.length !== Hx.cells.length) return !1;
      for (let Ox = 0; Ox < xx.cells.length; Ox++)
        if (xx.cells[Ox] !== Hx.cells[Ox]) return !1;
      return xx.boxes.every(((xx, Ox) => xx === Hx.boxes[Ox]))
    }
  },
  41939: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => or
    });
    const rx = [0, 90, 180, 270],
      Kx = "plotsblueprint";
    var hx = Ox(64),
      cx = Ox(3663),
      Jx = Ox(17),
      tx = Ox(1770),
      Sx = Ox(2379),
      Dx = Ox(1360),
      ox = Ox(1271),
      ix = Ox.n(ox),
      Xx = Ox(1975),
      Ix = Ox(41946),
      jx = Ox(39046),
      Nx = Ox(1641),
      Ax = Ox(2302),
      fx = Ox(2368),
      Tx = Ox(4949),
      ax = Ox(2082);

    function Px() {}
    const zx = (0, hx.createContext)({
      hint: null,
      journalRef: Px,
      placementCardRef: Px,
      buildRef: Px
    });
    var Wx = Ox(21);
    const Yx = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Fx = {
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
      ux = ["small", "medium", "large"].flatMap((xx => Yx.flat().filter((Hx => Fx[Hx].tier === xx))));

    function dx(xx) {
      return Fx[xx]
    }
    const Gx = new Map(Yx.flatMap((xx => xx.slice(1).map(((Hx, Ox) => [Hx, xx[Ox]])))));

    function bx(xx) {
      var Hx;
      return null !== (Hx = Gx.get(xx)) && void 0 !== Hx ? Hx : null
    }
    const Mx = {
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

    function Qx(xx, Hx) {
      const Ox = new Set(xx),
        rx = function(xx) {
          const Hx = new Set(xx);
          return new Set(ux.filter((xx => {
            const Ox = bx(xx);
            return null === Ox || Hx.has(Ox)
          })))
        }(Ox);
      return ux.map((xx => {
        const Kx = xx === Hx;
        if (Ox.has(xx)) return {
          id: xx,
          active: Kx,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const hx = Mx[xx],
          cx = void 0 === hx || hx.firstBuild && Ox.size > 0 ? null : hx.key;
        return rx.has(xx) ? {
          id: xx,
          active: Kx,
          note: cx,
          state: "open",
          unlockedBy: null
        } : {
          id: xx,
          active: Kx,
          note: cx,
          state: "locked",
          unlockedBy: bx(xx)
        }
      }))
    }
    const mx = "plotsJournalChanged";
    class sx {
      constructor(xx, Hx) {
        this.api = xx, this.placement = Hx, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.bo(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = xx => {
          this.placement.start(xx), (0, cx.k)()
        }, this.putAway = () => {
          this.api.sendCommand(`${Kx} cancel`)
        }
      }
      getPages() {
        return this.pages
      }
      ko(xx) {
        let [, Hx, Ox] = xx;
        this.pages = Qx(Hx, Ox), Wx.j.ao(mx, this.pages, !0)
      }
      openFromServer(xx) {
        let [, Hx] = xx;
        this.openRequested = Hx, this.xi()
      }
      xi() {
        const xx = this.openRequested;
        null === xx || Jx.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Xx.j)() || (0, ax.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = xx, (0, cx.z)()))
      }
      bo(xx) {
        this.reported.has(xx) || (this.reported.add(xx), this.api.sendCommand(`${Kx} report ${xx}`))
      }
    }
    var nx = Ox(1484);
    const lx = "KeyJ";

    function ex(xx) {
      let {
        journal: Hx
      } = xx;
      const Ox = (0, tx.i)(mx, Hx.getPages()),
        {
          isTouchScreen: rx
        } = (0, Jx.k)(["isTouchScreen"]),
        {
          t: Kx
        } = (0, Dx.D)(),
        Sx = (0, hx.useContext)(zx),
        ox = null !== Ox;
      return (0, hx.useEffect)((() => ox ? (0, Ix.c)(lx) : void 0), [ox]), (0, Tx.b)((xx => ox && xx.code === lx && !xx.repeat && !(0, ax.isTypingInInput)()), (xx => {
        (0, Xx.N)(xx, !0, cx.z)
      })), null === Ox ? null : (0, nx.jsx)(jx.d, {
        placement: "topRight",
        children: (0, nx.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, nx.jsxs)("button", {
            ref: Sx.journalRef,
            type: "button",
            className: ix()("PlotsJournalButton SmallTextBold", {
              Touch: rx
            }),
            onClick: cx.z,
            children: [(0, nx.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, nx.jsx)(Ax.b, {
                itemName: "Book",
                amount: 0
              })
            }), Kx("plotsGame:journalButton"), !rx && (0, nx.jsx)(fx.e, {
              className: "PlotsJournalButtonKey",
              keyCode: lx
            }), "openJournal" === Sx.hint && (0, nx.jsx)(Nx.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var px = Ox(10785);
    const Ex = [0, 90, 180, 270],
      Rx = /^(meta\|rot\d)\|([lrud]+)$/,
      Ux = "nesw",
      qx = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Lx = function(xx) {
        const Hx = new WeakMap;
        return (Ox, rx) => {
          let Kx = Hx.get(Ox);
          return void 0 === Kx && (Kx = xx(Ox, rx), Hx.set(Ox, Kx)), Kx
        }
      }((xx => new Vx(xx)));
    class Vx {
      constructor(xx) {
        this.blockMetadata = xx, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Hx = new Set(Object.keys(xx).map((Hx => xx[Hx].id)));
        Hx.add(0), this.maxBlockId = Math.max(...Hx)
      }
      static
      for (xx) {
        return Lx(xx)
      }
      getBlockIdMapping(xx, Hx) {
        const Ox = this.getBlockIdMappingKey(xx, Hx);
        let rx = this.blockIdMappings.get(Ox);
        return void 0 === rx && Ex.includes(xx) && (rx = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, xx, Hx), this.blockIdMappings.set(Ox, rx)), rx
      }
      turnBlockId(xx, Hx, Ox) {
        return this.mapBlockId(this.blockMetadata[xx], Hx, this.getRotationMapping(Hx, Ox), Ox)
      }
      getBlockIdMappingKey(xx, Hx) {
        return `r${xx}|m${Number(Hx)}`
      }
      createBlockIdMapping(xx, Hx, Ox, rx) {
        const Kx = new Uint16Array(Hx + 1),
          hx = this.getRotationMapping(Ox, rx);
        for (const cx in xx) {
          const Hx = xx[cx];
          Kx[Hx.id] = this.mapBlockId(Hx, Ox, hx, rx)
        }
        return Kx
      }
      getRotationMapping(xx, Hx) {
        const Ox = Math.round(xx / 90),
          rx = new Uint8Array(4);
        for (let Kx = 0; Kx < 4; Kx++) rx[Kx] = (4 + Kx - Ox) % 4;
        if (Hx) {
          let xx = rx[0];
          rx[0] = rx[1], rx[1] = xx, xx = rx[2], rx[2] = rx[3], rx[3] = xx
        }
        return rx
      }
      mapBlockId(xx, Hx, Ox, rx) {
        var Kx;
        const {
          blockMetadata: hx
        } = this, cx = Math.round(Hx / 90), {
          id: Jx,
          meta: tx
        } = xx, {
          rot: Sx,
          rootName: Dx,
          metaStr: ox
        } = tx;
        let ix;
        const [, Xx, Ix] = null !== (Kx = qx.exec(ox)) && void 0 !== Kx ? Kx : [];
        if (void 0 !== Xx) {
          var jx, Nx;
          ix = null !== (jx = null === (Nx = hx[`${Dx}|meta|${[Ux.split("").filter(((xx,Hx)=>Xx.split("").some((xx=>{const Ox=Ux.indexOf(xx);return((rx?3-Ox:Ox)+cx)%4===Hx})))).join(""),Ix].filter(Boolean).join("|")}`]) || void 0 === Nx ? void 0 : Nx.id) && void 0 !== jx ? jx : Jx
        } else if (null === Sx) ix = Jx;
        else {
          var Ax, fx;
          const xx = Ox[Sx - 1] + 1;
          let Hx = ox.replace(`rot${Sx}`, `rot${xx}`);
          rx && tx.stairsCorner && (Hx = Hx.replace(/(Left|Right)$/, (xx => "Left" === xx ? "Right" : "Left"))), rx && "Chest" === Dx && (Hx = Hx.replace(/\|(left|right)$/, ((xx, Hx) => "left" === Hx ? "|right" : "|left")));
          const Kx = Rx.exec(Hx);
          if (rx && null !== Kx) {
            const xx = "lrud".split("").filter((xx => Kx[2].includes("l" === xx ? "r" : "r" === xx ? "l" : xx)));
            Hx = `${Kx[1]}|${xx.join("")}`
          }
          const cx = `${Dx}|${Hx}`;
          if (ix = null !== (Ax = null === (fx = hx[cx]) || void 0 === fx ? void 0 : fx.id) && void 0 !== Ax ? Ax : null, null === ix) {
            const xx = hx[Dx];
            ix = xx.rootMetaDesc === cx ? xx.id : Jx
          }
        }
        return ix
      }
    }

    function wx(xx, Hx, Ox) {
      let {
        xRotationMappedOrigin: rx,
        shouldSwapXZ: Kx
      } = Ox;
      const hx = Kx ? Hx : xx;
      return null === rx ? hx : rx - hx
    }

    function Bx(xx, Hx, Ox) {
      let {
        zRotationMappedOrigin: rx,
        shouldSwapXZ: Kx
      } = Ox;
      const hx = Kx ? xx : Hx;
      return null === rx ? hx : rx - hx
    }
    const Zx = {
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
      gx = new Map;

    function Cx(xx, Hx) {
      const Ox = `${xx}|${Hx}`;
      let rx = gx.get(Ox);
      if (void 0 === rx) {
        const {
          size: Kx,
          palette: hx,
          layers: cx
        } = Zx[xx], Jx = 90 === Hx || 270 === Hx, [tx, Sx] = Jx ? [Kx[2], Kx[0]] : [Kx[0], Kx[2]], Dx = function(xx, Hx, Ox) {
          let rx = null,
            Kx = null,
            hx = !1;
          switch (xx) {
            case 0:
              break;
            case 90:
              rx = Hx - 1, hx = !0;
              break;
            case 180:
              rx = Hx - 1, Kx = Ox - 1;
              break;
            case 270:
              Kx = Ox - 1, hx = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${xx}`)
          }
          return {
            xRotationMappedOrigin: rx,
            zRotationMappedOrigin: Kx,
            shouldSwapXZ: hx
          }
        }(Hx, tx, Sx), ox = Vx.for(px.i), ix = hx.map((xx => (0, px.f)(ox.turnBlockId((0, px.l)(xx), Hx, !1)))), Xx = [];
        cx.forEach(((xx, Hx) => {
          xx.split(" ").forEach(((xx, Ox) => {
            for (let rx = 0; rx < xx.length; rx++)
              if ("." !== xx[rx]) {
                const Kx = [wx(rx, Ox, Dx), Hx, Bx(rx, Ox, Dx)];
                Xx.push({
                  offset: Kx,
                  block: ix[xx.charCodeAt(rx) - "a".charCodeAt(0)]
                })
              }
          }))
        })), rx = {
          size: [tx, Kx[1], Sx],
          cells: Xx
        }, gx.set(Ox, rx)
      }
      return rx
    }
    const kx = "plotsBuildProgressChanged",
      yx = new Map;

    function vx(xx, Hx, Ox) {
      let rx = 0,
        Kx = 0;
      return function(xx) {
        let Hx = yx.get(xx);
        if (void 0 === Hx) {
          const rx = [];
          for (const {
              offset: Hx
            }
            of Cx(xx, 0).cells) {
            var Ox;
            rx[Hx[1]] = (null !== (Ox = rx[Hx[1]]) && void 0 !== Ox ? Ox : 0) + 1
          }
          Hx = rx, yx.set(xx, Hx)
        }
        return Hx
      }(xx).forEach(((xx, Ox) => {
        rx += xx, Ox > Hx && (Kx += xx)
      })), {
        id: xx,
        filled: rx - Kx - Ox,
        total: rx
      }
    }
    class xH {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(xx) {
        this.shown = xx, this.topOpen = 0, null === xx && this.ao(null)
      }
      update(xx, Hx, Ox) {
        const rx = this.shown;
        null !== rx && (xx >= Hx && (this.topOpen = Ox), this.ao(vx(rx.id, Hx - rx.y, xx >= Hx ? Ox : this.topOpen + Ox)))
      }
      ao(xx) {
        const Hx = this.progress;
        (null === xx || void 0 === xx ? void 0 : xx.id) === (null === Hx || void 0 === Hx ? void 0 : Hx.id) && (null === xx || void 0 === xx ? void 0 : xx.filled) === (null === Hx || void 0 === Hx ? void 0 : Hx.filled) && (null === xx || void 0 === xx ? void 0 : xx.total) === (null === Hx || void 0 === Hx ? void 0 : Hx.total) || (this.progress = xx, Wx.j.ao(kx, xx, !0))
      }
    }
    const HH = "plotsPlotChanged",
      OH = "plotsGuideChanged",
      rH = "plotsGuideDone";
    class KH {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(xx) {
        this.plot = xx, Wx.j.ao(HH, xx, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(xx) {
        this.guide = xx, Wx.j.ao(OH, xx, !0)
      }
      receiveGuideDone() {
        Wx.j.ao(rH, void 0, !0)
      }
    }
    var hH = Ox(1468),
      cH = Ox(40913),
      JH = Ox(39229),
      tH = Ox(1796);

    function SH(xx) {
      let {
        onSkip: Hx,
        className: Ox
      } = xx;
      const {
        t: rx
      } = (0, Dx.D)();
      return (0, nx.jsx)("button", {
        type: "button",
        className: ix()("PlotsGuideSkipButton", Ox),
        ...(0, tH.d)(Hx, "pointerup"),
        children: rx("tutorial:skip")
      })
    }

    function DH(xx) {
      let {
        target: Hx,
        placement: Ox,
        spotlight: rx = null,
        children: Kx
      } = xx;
      const {
        t: cx
      } = (0, Dx.D)(), Jx = (0, hx.useRef)(Hx);
      return Jx.current = Hx, (0, hH.m)("popup", Jx, null === rx ? null : rx.onSkip, null !== rx, null, "controller:menusSkipTutorial"), (0, nx.jsxs)(JH.h, {
        target: Hx,
        placement: Ox,
        className: ix()("PlotsGuideBubble", {
          Passive: null === rx
        }),
        spotlight: null !== rx,
        spotlightMargin: 30,
        children: [(0, nx.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, nx.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: cH,
            alt: "",
            draggable: !1
          }), (0, nx.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: cx("plotsGame:maverickName")
          }), null !== rx && (0, nx.jsx)(SH, {
            onSkip: rx.onSkip
          })]
        }), (0, nx.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Kx
        })]
      })
    }

    function oH(xx) {
      let {
        className: Hx,
        icon: Ox,
        title: rx,
        children: Kx
      } = xx;
      return (0, nx.jsxs)("div", {
        className: ix()("PlotsCard", Hx),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, nx.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, nx.jsx)(Nx.e, {
            name: Ox
          })
        }), (0, nx.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, nx.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: rx
          }), Kx]
        })]
      })
    }

    function iH(xx) {
      let {
        progress: Hx,
        goal: Ox
      } = xx;
      const rx = Math.min(Hx, Ox);
      return (0, nx.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, nx.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ox,
          "aria-valuenow": rx,
          children: (0, nx.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${rx/Ox})`
            }
          })
        }), (0, nx.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [rx, "/", Ox]
        })]
      })
    }

    function XH(xx) {
      let {
        progress: Hx,
        guide: Ox
      } = xx;
      const {
        t: rx
      } = (0, Dx.D)(), {
        isTouchScreen: Kx
      } = (0, Jx.k)(["isTouchScreen"]), hx = Hx.filled < 5;
      return (0, nx.jsxs)(nx.Fragment, {
        children: [(hx || Hx.total - Hx.filled <= 5) && (0, nx.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, nx.jsx)("div", {
            ref: Ox.bindHand,
            className: "PlotsGuideHand",
            children: (0, nx.jsx)(Nx.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, nx.jsx)(jx.d, {
          placement: "bottom",
          children: (0, nx.jsxs)(oH, {
            icon: "hammer",
            title: rx(dx(Hx.id).displayName.translationKey),
            children: [hx && (0, nx.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Kx ? rx("plotsGame:guideBuildTouch") : IH(rx)
            }), (0, nx.jsx)(iH, {
              progress: Hx.filled,
              goal: Hx.total
            })]
          })
        })]
      })
    }

    function IH(xx) {
      const Hx = Sx.v["alt-fire"][0];
      return "Mouse3" === Hx ? xx("plotsGame:guideBuildRightClick") : xx("plotsGame:guideBuildKeys", {
        key: (0, Sx.r)(Hx)
      })
    }

    function jH() {
      return (0, nx.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, nx.jsx)(Nx.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var NH = Ox(1499),
      AH = Ox(3906),
      fH = Ox(40753),
      TH = Ox(40520),
      aH = Ox(39273),
      PH = Ox(10818),
      zH = Ox(10828),
      WH = Ox(409),
      YH = Ox(40164);
    const FH = new Map([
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
      uH = [...aH.e.blockRemoveActionRoots, ...TH.b, ...PH.e, "Board", "Code Block", "Custom Lobby Block"],
      dH = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let GH = null;

    function bH() {
      return GH ??= function() {
        const xx = MH(),
          Hx = Math.max(...xx.map((xx => px.i[xx].id))) + 1,
          Ox = new Int32Array(Hx),
          rx = new Int32Array(Hx),
          Kx = new Uint8Array(Hx).fill(1),
          hx = new Uint8Array(Hx),
          cx = new Uint8Array(Hx),
          Jx = new Array(Hx).fill("Air"),
          tx = new Map,
          Sx = xx => {
            let Hx = tx.get(xx);
            return void 0 === Hx && (Hx = tx.size + 1, tx.set(xx, Hx)), Hx
          },
          Dx = new Set(uH);
        for (const ix of xx) {
          var ox;
          const {
            id: xx,
            meta: Hx,
            altActionable: tx,
            canBePlacedOver: Xx
          } = px.i[ix];
          Ox[xx] = Sx(QH(ix));
          const Ix = Hx.stairsCorner;
          if (null === Ix) rx[xx] = Ox[xx];
          else {
            const Ox = Ix.endsWith("Right");
            rx[xx] = Sx(`${Hx.rootName}|rot${Ox?Hx.rot%4+1:Hx.rot}|${Hx.halfblockPlacement}|${Ix.replace("Right","Left")}`)
          }
          Kx[xx] = Xx ? 1 : 0, hx[xx] = tx || null !== Hx.open || ix in YH.d || Dx.has(Hx.rootName) || void 0 !== (0, TH.f)(Hx.rootName) ? 1 : 0;
          const {
            rootName: jx
          } = Hx;
          cx[xx] = null !== Hx.open || TH.b.includes(jx) || jx.includes("Bookshelf") || jx.includes("Mailbox") ? 1 : 0, Jx[xx] = null !== (ox = (0, fH.d)(xx)) && void 0 !== ox ? ox : jx
        }
        return {
          kinds: Ox,
          shapes: rx,
          empty: Kx,
          inUse: hx,
          ownAltActionMessage: cx,
          placingItems: Jx
        }
      }(), GH
    }

    function MH() {
      return Object.keys(px.i).filter((xx => px.i[xx].name === xx))
    }

    function QH(xx) {
      var Hx;
      const Ox = px.i[xx],
        {
          rootName: rx,
          rot: Kx
        } = Ox.meta,
        [, ...hx] = (null !== (Hx = Ox.rootMetaDesc) && void 0 !== Hx ? Hx : xx).split("|"),
        cx = hx.filter((xx => !("meta" === xx || dH.test(xx) || (0, zH.x)(Ox) && /^[nesw]+$/.test(xx) || PH.e.includes(rx) && /^[lrud]+$/.test(xx) || WH.D.includes(rx) && /^(left|right)$/.test(xx))));
      return [rx, ...cx].map((xx => "fenceGate" === Ox.model && xx === `rot${Kx}` ? "rot" + ((Kx - 1) % 2 + 1) : xx)).join("|")
    }

    function mH(xx, Hx) {
      const {
        kinds: Ox,
        shapes: rx
      } = bH();
      return Ox[xx] === Ox[Hx] || rx[xx] === rx[Hx]
    }

    function sH(xx) {
      return 1 === bH().empty[xx]
    }

    function nH(xx) {
      return bH().placingItems[xx]
    }

    function lH(xx) {
      return FH.get(px.i[xx].meta.rootName)
    }
    var eH = Ox(41932),
      pH = Ox(212);
    class EH {
      constructor(xx) {
        this.api = xx, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(xx) {
        const Hx = pH.i.Ro;
        this.chunks = [];
        for (let Ox = 0; Ox < xx.length; Ox += 3) {
          const rx = Math.floor(xx[Ox] / Hx),
            Kx = Math.floor(xx[Ox + 1] / Hx),
            hx = Math.floor(xx[Ox + 2] / Hx);
          this.watches(rx, Kx, hx) || this.chunks.push(rx, Kx, hx)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const xx = performance.now();
        if (xx - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = xx;
        let Hx = !1;
        for (let Ox = 0; Ox < this.chunks.length; Ox += 3) {
          const xx = this.api.getChunkVersion(this.chunks[Ox], this.chunks[Ox + 1], this.chunks[Ox + 2]);
          this.versions[Ox / 3] !== xx && (this.versions[Ox / 3] = xx, Hx = !0)
        }
        return Hx
      }
      watches(xx, Hx, Ox) {
        for (let rx = 0; rx < this.chunks.length; rx += 3)
          if (this.chunks[rx] === xx && this.chunks[rx + 1] === Hx && this.chunks[rx + 2] === Ox) return !0;
        return !1
      }
    }
    var RH = Ox(41924);

    function UH(xx, Hx, Ox, rx, Kx) {
      if (!xx.isBlockInLoadedChunk(Hx, rx - 6, Ox) || !xx.isBlockInLoadedChunk(Hx, rx + 6 + Kx, Ox) || !xx.canModifyBlockAt(Hx, rx, Ox)) return NaN;
      let hx = rx - 1;
      if (0 !== xx.getBlockId(Hx, hx, Ox)) {
        for (; hx < rx + 6 && 0 !== xx.getBlockId(Hx, hx + 1, Ox);) hx++;
        return hx
      }
      for (; hx > rx - 6;)
        if (hx--, 0 !== xx.getBlockId(Hx, hx, Ox)) return hx;
      return NaN
    }

    function qH(xx, Hx, Ox, rx, Kx) {
      let hx = 0;
      for (let cx = rx + 1; cx <= rx + Kx; cx++) 0 !== xx.getBlockId(Hx, cx, Ox) && hx++;
      return hx
    }

    function LH(xx) {
      const Hx = new Map;
      for (const cx of xx) {
        var Ox;
        if (Number.isNaN(cx)) return null;
        Hx.set(cx, (null !== (Ox = Hx.get(cx)) && void 0 !== Ox ? Ox : 0) + 1)
      }
      let rx = NaN,
        Kx = 0;
      for (const [cx, Jx] of Hx)(Jx > Kx || Jx === Kx && cx < rx) && (rx = cx, Kx = Jx);
      let hx = 0;
      for (const cx of xx) hx += Math.abs(cx - rx);
      return hx
    }

    function VH(xx, Hx, Ox, rx) {
      const {
        eye: Kx,
        forward: hx,
        tanHalfFovX: cx,
        tanHalfFovY: Jx
      } = xx, [tx, Sx] = function(xx) {
        let [Hx, Ox, rx] = xx;
        const Kx = Math.hypot(Hx, rx),
          [hx, cx] = [rx / Kx, -Hx / Kx];
        return [
          [hx, 0, cx],
          [Ox * cx, rx * hx - Hx * cx, -Ox * hx]
        ]
      }(hx), [Dx, ox] = [Hx * cx, Ox * Jx], ix = hx[0] + Dx * tx[0] + ox * Sx[0], Xx = hx[1] + ox * Sx[1], Ix = hx[2] + Dx * tx[2] + ox * Sx[2], jx = (rx - Kx[1]) / Xx;
      return jx > 0 && jx < 1 / 0 ? [Kx[0] + jx * ix, Kx[2] + jx * Ix] : null
    }
    const wH = "plotsBlueprintPlacementChanged",
      BH = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class ZH {
      constructor(xx, Hx) {
        this.api = xx, this.localPlayerId = Hx, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = xx => {
          var Hx, Ox, rx, hx;
          const cx = null !== (Hx = null === (Ox = this.placing) || void 0 === Ox ? void 0 : Ox.rotation) && void 0 !== Hx ? Hx : 0,
            {
              size: Jx
            } = Cx(xx, cx),
            tx = this.api.fW(this.localPlayerId),
            [Sx, Dx] = null !== (rx = null !== (hx = function(xx, Hx, Ox, rx) {
              const [Kx, hx, cx] = Hx, [Jx, tx, Sx] = [Math.floor(Ox[0]), Math.floor(Ox[1]), Math.floor(Ox[2])], Dx = 6 + Math.max(Kx, cx) / 2, [ox, ix] = [Math.ceil(Dx + Kx / 2), Math.ceil(Dx + cx / 2)], [Xx, Ix] = [Jx - ox, Sx - ix], [jx, Nx] = [2 * ox + 1, 2 * ix + 1], Ax = new Float64Array(jx * Nx), fx = new Uint16Array(jx * Nx);
              for (let Wx = 0; Wx < jx; Wx++)
                for (let Hx = 0; Hx < Nx; Hx++) {
                  const Ox = UH(xx, Xx + Wx, Ix + Hx, tx, hx);
                  Ax[Wx * Nx + Hx] = Ox, Number.isNaN(Ox) || (fx[Wx * Nx + Hx] = qH(xx, Xx + Wx, Ix + Hx, Ox, hx))
                }
              const Tx = Math.hypot(rx[0], rx[2]),
                ax = [];
              let Px = null,
                zx = 1 / 0;
              for (let Wx = 0; Wx + Kx <= jx; Wx++)
                for (let xx = 0; xx + cx <= Nx; xx++) {
                  const [Hx, hx] = [Xx + Wx, Ix + xx], [tx, ox] = [Hx + Kx / 2 - Ox[0], hx + cx / 2 - Ox[2]], ix = Math.hypot(tx, ox);
                  if (ix > Dx || Jx >= Hx - 2 && Jx < Hx + Kx + 2 && Sx >= hx - 2 && Sx < hx + cx + 2) continue;
                  ax.length = 0;
                  let jx = 0;
                  for (let Ox = 0; Ox < Kx; Ox++)
                    for (let Hx = 0; Hx < cx; Hx++) ax.push(Ax[(Wx + Ox) * Nx + xx + Hx]), jx += fx[(Wx + Ox) * Nx + xx + Hx];
                  const Yx = LH(ax);
                  if (null === Yx) continue;
                  const Fx = ix + 3 * (Yx + jx) + (1 - (0 === Tx ? 1 : (tx * rx[0] + ox * rx[2]) / (ix * Tx))) / 2 * 6;
                  Fx < zx && (zx = Fx, Px = [Hx, hx])
                }
              return Px
            }(this.api, Jx, tx, this.camera.forward)) && void 0 !== hx ? hx : this.cornerOnTarget(Jx)) && void 0 !== rx ? rx : [Math.floor(tx[0]) + 2, Math.floor(tx[2])];
          this.placing = {
            id: xx,
            rotation: cx,
            corner: [Sx, this.playerLevel(), Dx],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendCommand(`${Kx} preview`)
        }, this.rotate = () => {
          const {
            id: xx,
            rotation: Hx,
            corner: Ox
          } = this.placing, Kx = rx[(rx.indexOf(Hx) + 1) % rx.length], [hx, , cx] = Cx(xx, Hx).size, [Jx, , tx] = Cx(xx, Kx).size;
          this.moveTo(Ox[0] + Math.floor(hx / 2) - Math.floor(Jx / 2), Ox[2] + Math.floor(cx / 2) - Math.floor(tx / 2), Kx)
        }, this.hoverAt = (xx, Hx) => {
          this.placing.hover = [xx, Hx], this.moveCentreTo(this.camera, xx, Hx)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (xx, Hx) => {
          const Ox = this.placing,
            {
              eye: rx,
              forward: Kx,
              tanHalfFovX: hx,
              tanHalfFovY: cx
            } = this.camera,
            Jx = {
              eye: [rx[0], rx[1], rx[2]],
              forward: [Kx[0], Kx[1], Kx[2]],
              tanHalfFovX: hx,
              tanHalfFovY: cx
            },
            tx = Ox.corner[1],
            Sx = VH(Jx, xx, Hx, tx);
          Ox.hover = null, Ox.drag = Sx && {
            view: Jx,
            ground: Sx,
            corner: [Ox.corner[0], Ox.corner[2]],
            level: tx
          }
        }, this.dragTo = (xx, Hx) => {
          const Ox = this.placing.drag,
            rx = Ox && VH(Ox.view, xx, Hx, Ox.level);
          null !== Ox && null !== rx && this.moveTo(Ox.corner[0] + Math.round(rx[0] - Ox.ground[0]), Ox.corner[1] + Math.round(rx[1] - Ox.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const xx = this.view;
          xx.waiting || (xx.blocked ? this.ao({
            ...xx,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const xx = this.placing,
            {
              id: Hx,
              rotation: Ox,
              corner: rx
            } = xx;
          this.api.sendCommand(`${Kx} place ${Hx} ${rx.join(" ")} ${Ox}`), xx.sent = {
            atMs: performance.now(),
            corner: [...rx],
            rotation: Ox,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendCommand(`${Kx} preview off`))
        }, this.chunkWatch = new EH(xx), this.meshes = new RH.l(xx)
      }
      getView() {
        return this.view
      }
      xi() {
        const xx = this.placing;
        null !== xx && (null !== xx.sent && !xx.sent.timedOut && performance.now() - xx.sent.atMs > 3e3 ? (xx.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(xx) || this.chunkWatch.changed() || this.view.settled !== gH(xx, this.view.blocked)) && this.update())
      }
      afterRender(xx) {
        ! function(xx, Hx) {
          for (let Ox = 0; Ox < 3; Ox++) Hx.eye[Ox] = xx.cameraPosition[Ox], Hx.forward[Ox] = xx.cameraDirection[Ox];
          Hx.tanHalfFovX = xx.tanHalfFovX, Hx.tanHalfFovY = xx.tanHalfFovY
        }(xx, this.camera);
        const Hx = this.placing;
        null !== Hx && null !== Hx.hover && this.moveCentreTo(this.camera, Hx.hover[0], Hx.hover[1])
      }
      ko(xx) {
        const Hx = this.placing;
        if (null === Hx || null === Hx.sent || "active" !== xx[0]) return;
        const {
          sent: Ox
        } = Hx, [, rx, Kx, hx, cx, Jx, tx] = xx;
        Kx && rx === Hx.id && tx === Ox.rotation && hx === Ox.corner[0] && cx === Ox.corner[1] && Jx === Ox.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(xx) {
        let [Hx, , Ox] = xx;
        const rx = this.api.getTargetedBlock();
        if (null === rx) return null;
        const [Kx, , hx] = rx.position;
        return [Kx - Math.floor(Hx / 2), hx - Math.floor(Ox / 2)]
      }
      playerLevel() {
        var xx;
        const [Hx, Ox, rx] = this.api.fW(this.localPlayerId);
        if (null !== (xx = this.api.getLocalPlayerMovement()) && void 0 !== xx && xx.onGround) return Math.ceil(Ox - .01);
        const [Kx, hx, cx] = [Math.floor(Hx), Math.floor(Ox), Math.floor(rx)];
        for (let Jx = hx; Jx >= hx - 2; Jx--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Kx, Jx, cx))) return Jx + 1;
        return hx
      }
      followPlayerLevel(xx) {
        if (CH(xx)) return !1;
        const Hx = this.playerLevel();
        return Hx !== xx.corner[1] && (xx.corner[1] = Hx, !0)
      }
      moveCentreTo(xx, Hx, Ox) {
        const rx = this.placing,
          Kx = VH(xx, Hx, Ox, rx.corner[1]);
        if (null !== Kx) {
          const [xx, , Hx] = Cx(rx.id, rx.rotation).size;
          this.moveTo(Math.round(Kx[0] - xx / 2), Math.round(Kx[1] - Hx / 2))
        }
      }
      moveTo(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const rx = this.placing;
        if (CH(rx)) return;
        const [Kx, hx, cx] = rx.corner;
        if (this.centreOnPlot(Kx, cx) && !this.centreOnPlot(xx, Hx, Ox))
          if (this.centreOnPlot(xx, cx, Ox)) Hx = cx;
          else {
            if (!this.centreOnPlot(Kx, Hx, Ox)) return;
            xx = Kx
          } xx === Kx && Hx === cx && Ox === rx.rotation || (rx.rotation = Ox, rx.corner = [xx, hx, Hx], rx.moved = !0, rx.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: rx,
          corner: Kx
        } = this.placing, [hx, , cx] = Cx(rx, Ox).size;
        return this.api.canModifyBlockAt(xx + Math.floor(hx / 2), Kx[1], Hx + Math.floor(cx / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.ao(null)
      }
      update() {
        const {
          id: xx,
          rotation: Hx,
          corner: Ox,
          refusals: rx
        } = this.placing, Kx = new RH.i, hx = [];
        let cx = !1,
          Jx = 0;
        for (const {
            offset: ox,
            block: ix
          }
          of Cx(xx, Hx).cells) {
          const [xx, Hx, rx] = [Ox[0] + ox[0], Ox[1] + ox[1], Ox[2] + ox[2]];
          hx.push(xx, Hx, rx);
          const tx = !this.api.canModifyBlockAt(xx, Hx, rx),
            Sx = this.api.getBlockId(xx, Hx, rx),
            Dx = !sH(Sx) && !mH(this.api.blockNameToBlockId(ix), Sx);
          cx ||= tx, Jx += Dx ? 1 : 0, tx || Dx ? Kx.add(xx, Hx, rx, RH.c, RH.b) : Kx.add(xx, Hx, rx, lH(ix), BH, (0, eH.e)(ix))
        }
        this.chunkWatch.watch(hx), this.meshes.show(Kx.toArray());
        const tx = this.view,
          Sx = CH(this.placing),
          Dx = gH(this.placing, cx);
        (null === tx || void 0 === tx ? void 0 : tx.id) === xx && tx.blocked === cx && tx.toClear === Jx && tx.waiting === Sx && tx.refusals === rx && tx.settled === Dx || this.ao({
          id: xx,
          blocked: cx,
          toClear: Jx,
          waiting: Sx,
          refusals: rx,
          settled: Dx
        })
      }
      ao(xx) {
        this.view = xx, Wx.j.ao(wH, xx, !0)
      }
    }

    function gH(xx, Hx) {
      let {
        moved: Ox,
        stillSinceMs: rx
      } = xx;
      return !Hx && performance.now() - rx >= (Ox ? 1500 : 6e3)
    }

    function CH(xx) {
      let {
        sent: Hx
      } = xx;
      return null !== Hx && !Hx.timedOut
    }
    var kH = Ox(5646);
    class yH {
      constructor(xx) {
        this.placement = xx, this.press = null
      }
      down(xx) {
        if (null !== this.press) return !1;
        const {
          id: Hx,
          mouse: Ox,
          x: rx,
          y: Kx,
          atMs: hx
        } = xx;
        return this.press = {
          id: Hx,
          mouse: Ox,
          x: rx,
          y: Kx,
          atMs: hx,
          moved: !1
        }, Ox || this.placement.beginDrag(xx.ndcX, xx.ndcY), !0
      }
      move(xx) {
        const Hx = this.press;
        null !== Hx && Hx.id === xx.id && (Hx.moved ||= Math.hypot(xx.x - Hx.x, xx.y - Hx.y) > 8), xx.mouse ? this.placement.hoverAt(xx.ndcX, xx.ndcY) : (null === Hx || void 0 === Hx ? void 0 : Hx.id) === xx.id && this.placement.dragTo(xx.ndcX, xx.ndcY)
      }
      up(xx) {
        const Hx = this.press;
        (null === Hx || void 0 === Hx ? void 0 : Hx.id) === xx.id && (this.move(xx), this.end(), !Hx.moved && (Hx.mouse || xx.atMs - Hx.atMs <= 250) && this.placement.tap())
      }
      cancel(xx) {
        var Hx;
        (null === (Hx = this.press) || void 0 === Hx ? void 0 : Hx.id) === xx && this.end()
      }
      leave(xx) {
        let {
          id: Hx,
          mouse: Ox
        } = xx;
        Ox && this.placement.endHover(), this.cancel(Hx)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const vH = "PlotsPlacementLayer";

    function xO(xx) {
      let {
        placement: Hx
      } = xx;
      return null === (0, tx.i)(wH, Hx.getView()) ? null : (0, nx.jsx)(HO, {
        placement: Hx
      })
    }

    function HO(xx) {
      let {
        placement: Hx
      } = xx;
      (0, kH.b)(!0, !0, vH);
      const Ox = (0, hx.useMemo)((() => new yH(Hx)), [Hx]);
      return (0, nx.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: xx => {
          "mouse" === xx.pointerType && 0 !== xx.button || !Ox.down(OO(xx)) || xx.currentTarget.setPointerCapture(xx.pointerId)
        },
        onPointerMove: xx => {
          Ox.move(OO(xx))
        },
        onPointerUp: xx => {
          Ox.up(OO(xx))
        },
        onPointerCancel: xx => {
          Ox.cancel(xx.pointerId)
        },
        onLostPointerCapture: xx => {
          Ox.cancel(xx.pointerId)
        },
        onPointerLeave: xx => {
          Ox.leave(OO(xx))
        },
        "aria-hidden": !0
      })
    }

    function OO(xx) {
      const {
        left: Hx,
        top: Ox,
        width: rx,
        height: Kx
      } = xx.currentTarget.getBoundingClientRect();
      return {
        id: xx.pointerId,
        mouse: "mouse" === xx.pointerType,
        x: xx.clientX,
        y: xx.clientY,
        ndcX: (xx.clientX - Hx) / rx * 2 - 1,
        ndcY: 1 - (xx.clientY - Ox) / Kx * 2,
        atMs: xx.timeStamp
      }
    }

    function rO() {
      return (0, NH.r)().some((xx => xx !== NH.e && xx !== vH))
    }
    const KO = 2500;

    function hO(xx) {
      let {
        hud: Hx,
        guide: Ox,
        tracker: rx,
        placement: Kx,
        children: cx
      } = xx;
      const {
        t: ox
      } = (0, Dx.D)(), {
        isTouchScreen: ix
      } = (0, Jx.k)(["isTouchScreen"]), Xx = (0, tx.i)(OH, Hx.getGuide()), Ix = (0, tx.i)(HH, Hx.getPlot()), jx = (0, tx.i)(kx, rx.get()), Nx = function(xx) {
        const {
          openInGameMenuName: Hx,
          openEverythingMenuName: Ox,
          loadingOverlayVisible: rx
        } = (0, Jx.k)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Kx = (0, AH.e)(), [cx, Sx] = (0, hx.useState)(rO);
        (0, hx.useEffect)((() => {
          const xx = () => {
            Sx(rO())
          };
          xx();
          const Hx = (0, NH.n)(xx),
            Ox = (0, NH.k)(xx);
          return () => {
            Hx(), Ox()
          }
        }), []);
        const Dx = (0, tx.i)(wH, xx.getView()),
          ox = "clientGame" === Hx;
        return {
          hudHidden: Kx || rx,
          journalOpen: ox,
          covered: cx || null !== Ox || null !== Hx && !ox,
          placing: null === Dx ? null : Dx.settled ? "placeBuild" : "placeSpot"
        }
      }(Kx), Ax = function(xx, Hx, Ox) {
        return "none" === xx[0] || Ox.hudHidden || Ox.journalOpen || Ox.covered ? null : null !== Ox.placing ? Ox.placing : null !== Hx ? "build" : "choose" === xx[1] ? "openJournal" : null
      }(Xx, null === jx ? null : jx.id, Nx), fx = function() {
        const [xx, Hx] = (0, hx.useState)(null), [Ox, rx] = (0, hx.useState)(!1);
        return (0, tx.e)(rH, (() => {
          Hx(performance.now())
        })), (0, hx.useEffect)((() => {
          if (null === xx) return;
          const Hx = window.setTimeout((() => {
              rx(!0)
            }), KO),
            Ox = window.setTimeout((() => {
              rx(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Hx), window.clearTimeout(Ox)
          }
        }), [xx]), Ox
      }() && !Nx.hudHidden && !Nx.covered && !Nx.journalOpen && null === Nx.placing, [Tx, ax] = (0, hx.useState)(!1);
      (0, hx.useEffect)((() => {
        Nx.journalOpen && ax(!0)
      }), [Nx.journalOpen]);
      const [Px, Wx] = (0, hx.useState)(null), [Yx, Fx] = (0, hx.useState)(null), [ux, dx] = (0, hx.useState)(null), Gx = (0, hx.useMemo)((() => ({
        hint: Ax,
        journalRef: Wx,
        placementCardRef: Fx,
        buildRef: dx
      })), [Ax]), bx = "plot" === Ix[0] && "own" === Ix[5], Mx = ix && !Tx && bx ? {
        onSkip: Ox.skip
      } : null;
      return (0, nx.jsxs)(zx.Provider, {
        value: Gx,
        children: [cx, "openJournal" === Ax && null !== Px && (0, nx.jsx)(DH, {
          target: Px,
          placement: "left",
          spotlight: Mx,
          children: ix ? ox("plotsGame:guideOpenJournal") : ox("plotsGame:guideOpenJournalKeys", {
            key: (0, Sx.r)(lx)
          })
        }), "placeSpot" === Ax && null !== Yx && (0, nx.jsxs)(nx.Fragment, {
          children: [ix && (0, nx.jsx)(jH, {}), (0, nx.jsx)(DH, {
            target: Yx,
            placement: "top",
            children: ox(ix ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Ax && null !== ux && null !== Yx && (0, nx.jsx)(DH, {
          target: ix ? ux : Yx,
          placement: "top",
          children: ox(ix ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Ax && null !== jx && (0, nx.jsx)(XH, {
          progress: jx,
          guide: Ox
        }), fx && null !== Px && (0, nx.jsx)(DH, {
          target: Px,
          placement: "left",
          children: ox("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var cO = Ox(40841),
      JO = Ox(40846);
    class tO {
      constructor(xx, Hx, Ox) {
        this.api = xx, this.localPlayerId = Hx, this.nextCell = Ox, this.hand = null, this.skip = () => {
          this.api.sendCommand("plotsguide skip")
        }, this.bindHand = xx => {
          this.hand = xx
        }
      }
      afterRender(xx) {
        const Hx = this.hand;
        if (null === Hx) return;
        const Ox = this.nextCell.get();
        if (null === Ox) return void(0, cO.f)(Hx, !0);
        const rx = (0, JO.d)(Hx, xx, this.api.getPositionView(this.localPlayerId), Ox, 1, 40);
        null !== rx && (0, cO.b)(Hx, Math.round(100 * rx.x) / 100, Math.round(100 * rx.y) / 100)
      }
    }
    var SO = Ox(1778),
      DO = Ox(5633),
      oO = Ox(889);
    const iO = {
        farm_hut: Ox.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Ox.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Ox.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Ox.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Ox.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Ox.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Ox.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Ox.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Ox.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Ox.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Ox.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Ox.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      XO = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      IO = ["market_stand", "rusticHome_tent", "farm_hut"].map((xx => ({
        id: xx,
        blocks: Cx(xx, 0).cells.length
      }))).sort(((xx, Hx) => xx.blocks - Hx.blocks)).map(((xx, Hx) => ({
        ...xx,
        effortKey: XO[Hx]
      })));

    function jO(xx) {
      let {
        onBuild: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Dx.D)();
      return (0, nx.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, nx.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, nx.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Ox("plotsGame:guidePickTitle")
          }), (0, nx.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, nx.jsx)("img", {
              src: cH,
              alt: "",
              draggable: !1
            }), Ox("plotsGame:guidePickNote")]
          }), (0, nx.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: IO.map((xx => {
              let {
                id: rx,
                blocks: Kx,
                effortKey: hx
              } = xx;
              return (0, nx.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, nx.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Hx(rx)
                  },
                  children: (0, nx.jsx)("img", {
                    src: iO[rx],
                    alt: "",
                    draggable: !1
                  })
                }), (0, nx.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, nx.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, nx.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Ox(dx(rx).displayName.translationKey)
                    }), (0, nx.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Ox(hx)
                    }), (0, nx.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Ox("plotsGame:journalBlocks", {
                        blocks: String(Kx)
                      })
                    })]
                  }), (0, nx.jsx)(SO.l, {
                    onClick: () => {
                      Hx(rx)
                    },
                    children: Ox("plotsGame:placementBuild")
                  })]
                })]
              }, rx)
            }))
          })]
        })
      })
    }

    function NO(xx) {
      let {
        direction: Hx,
        disabled: Ox,
        onTurn: rx
      } = xx;
      const {
        t: Kx
      } = (0, Dx.D)();
      return (0, nx.jsx)("div", {
        className: ix()("PlotsJournalArrow", Hx),
        children: (0, nx.jsx)(SO.g, {
          disabled: Ox,
          ariaLabel: Kx("Forward" === Hx ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            rx(Hx)
          },
          children: (0, nx.jsx)(Nx.e, {
            name: "angle-up"
          })
        })
      })
    }
    const AO = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function fO(xx) {
      let {
        page: Hx,
        building: Ox,
        onBuild: rx,
        onPutAway: Kx
      } = xx;
      const {
        t: hx
      } = (0, Dx.D)(), {
        displayName: cx,
        tier: Jx
      } = dx(Hx.id), tx = Cx(Hx.id, 0).cells.length, Sx = "locked" === Hx.state, ox = Ox ? SO.g : SO.l;
      return (0, nx.jsxs)("article", {
        className: ix()("PlotsJournalPage", {
          Locked: Sx
        }),
        children: [(0, nx.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: hx(cx.translationKey)
        }), (0, nx.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [hx(AO[Jx]), " \xb7 ", hx("plotsGame:journalBlocks", {
            blocks: String(tx)
          })]
        }), (0, nx.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [ux.map((xx => (0, nx.jsx)("img", {
            className: ix()({
              Shown: xx === Hx.id
            }),
            src: iO[xx],
            alt: "",
            draggable: !1
          }, xx))), "completed" === Hx.state && (0, nx.jsx)("span", {
            className: "PlotsJournalStamp",
            children: hx("plotsGame:journalBuilt")
          }), Sx && (0, nx.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, nx.jsx)(Nx.e, {
              name: "lock"
            })
          })]
        }), null !== Hx.note && (0, nx.jsx)("p", {
          className: "PlotsJournalNote",
          children: hx(Hx.note)
        }), (0, nx.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Hx.state && (0, nx.jsx)("p", {
            className: "PlotsJournalHint",
            children: hx("plotsGame:journalLocked", {
              name: hx(dx(Hx.unlockedBy).displayName.translationKey)
            })
          }), Hx.active && (0, nx.jsxs)(nx.Fragment, {
            children: [(0, nx.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: hx("plotsGame:journalBuilding")
            }), (0, nx.jsx)(SO.h, {
              onClick: Kx,
              children: hx("plotsGame:journalPutAway")
            })]
          }), !Sx && !Hx.active && (0, nx.jsx)(ox, {
            onClick: () => {
              rx(Hx.id)
            },
            children: hx("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function TO(xx) {
      let {
        className: Hx,
        page: Ox,
        hidden: rx,
        building: Kx,
        journal: hx
      } = xx;
      return (0, nx.jsxs)("div", {
        ref: xx => {
          null !== xx && (xx.inert = rx)
        },
        className: ix()("PlotsJournalSide", Hx),
        children: [void 0 !== Ox && (0, nx.jsx)(fO, {
          page: Ox,
          building: Kx,
          onBuild: hx.build,
          onPutAway: hx.putAway
        }), void 0 === Ox && (0, nx.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var aO = Ox(2282);

    function PO(xx) {
      return Math.cos((0, aO.n)(xx))
    }

    function zO(xx) {
      return (0, aO.A)(Math.acos(WH.b.clamp(xx, -1, 1)))
    }

    function WO(xx, Hx, Ox, rx, Kx) {
      const hx = Math.abs(Hx - xx),
        cx = (0, aO.A)(Kx / (Ox * Math.abs(Math.sin((0, aO.n)(xx))))),
        Jx = 450 * Math.min(1, hx / rx),
        tx = cx > 0 ? 3 * hx / cx : 1 / 0;
      return Math.round(Math.max(120, Math.min(Jx, tx)))
    }
    class YO {
      constructor() {
        this.samples = []
      }
      add(xx, Hx) {
        for (this.samples.push({
            x: xx,
            at: Hx
          }); Hx - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const xx = this.samples[0],
          Hx = this.samples[this.samples.length - 1];
        return Hx.at > xx.at ? (Hx.x - xx.x) / (Hx.at - xx.at) : 0
      }
    }

    function FO(xx) {
      return zO(new DOMMatrixReadOnly(getComputedStyle(xx).transform).m11)
    }

    function uO(xx, Hx) {
      xx.style.transform = `rotateY(${-Hx}deg)`, xx.classList.add("Turning")
    }

    function dO(xx, Hx, Ox) {
      const [rx, Kx] = (0, hx.useState)(Ox), cx = (0, hx.useRef)(null), Jx = (0, hx.useRef)(null), tx = (0, hx.useRef)({
        Forward: null,
        Back: null
      }), Sx = Hx ? 2 : 1, Dx = Hx ? 180 : 90, ox = rx - rx % Sx, ix = ox > 0, Xx = ox + Sx < xx, Ix = (0, hx.useCallback)((() => {
        const xx = Jx.current;
        return null === xx ? ox : (Jx.current = null, xx.animation.cancel(), (Hx = tx.current[xx.direction]).style.transform = "", Hx.classList.remove("Turning"), null === xx.next ? ox : (Kx(xx.next), xx.next));
        var Hx
      }), [ox]), jx = (0, hx.useCallback)(((xx, Hx, Ox, rx) => {
        const Kx = tx.current[xx],
          hx = FO(Kx),
          cx = Hx === ("Forward" === xx) ? Dx : 0;
        uO(Kx, cx);
        const ox = Kx.animate([{
          transform: `rotateY(${-hx}deg)`
        }, {
          transform: `rotateY(${-cx}deg)`
        }], {
          duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : WO(hx, cx, Kx.offsetWidth, Dx, cx > hx ? -Ox : Ox),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Jx.current = {
          direction: xx,
          animation: ox,
          next: Hx ? rx + ("Forward" === xx ? Sx : -Sx) : null
        }, ox.onfinish = () => {
          var xx;
          (null === (xx = Jx.current) || void 0 === xx ? void 0 : xx.animation) === ox && Ix()
        }
      }), [Sx, Dx, Ix]), Nx = (0, hx.useCallback)((Hx => {
        if (null !== cx.current) return;
        const Ox = Ix();
        ("Forward" === Hx ? Ox + Sx < xx : Ox > 0) && jx(Hx, !0, 0, Ox)
      }), [Ix, jx, Sx, xx]);
      (0, hx.useEffect)((() => () => {
        var xx;
        null === (xx = Jx.current) || void 0 === xx || xx.animation.cancel()
      }), []), (0, hx.useEffect)((() => {
        const xx = xx => {
          var Hx;
          xx.pointerId !== (null === (Hx = cx.current) || void 0 === Hx ? void 0 : Hx.pointerId) || cx.current.following || (cx.current = null)
        };
        return window.addEventListener("pointerup", xx), () => {
          window.removeEventListener("pointerup", xx)
        }
      }), []);
      const Ax = (xx, Hx, Ox) => {
          const rx = function(xx, Hx, Ox, rx) {
            return (xx < 0 ? Ox : rx) ? WH.b.clampAbs(xx, Hx) : Math.sign(xx) * Hx * (1 - 1 / (.55 * Math.abs(xx) / Hx + 1))
          }(xx.base + Ox, Sx * xx.width, Xx, ix);
          return "Forward" === Hx ? Math.min(rx, 0) : Math.max(rx, 0)
        },
        fx = (xx, Hx) => {
          const Ox = cx.current;
          if (cx.current = null, null === Ox.direction) return;
          Ox.speed.add(xx, Hx);
          const rx = Ox.speed.get(),
            Kx = Ax(Ox, Ox.direction, xx - Ox.x);
          jx(Ox.direction, null !== function(xx, Hx, Ox, rx, Kx) {
            if (Math.abs(Hx) >= .3 ? Math.sign(Hx) !== Math.sign(xx) : Math.abs(xx) < .5 * Ox) return null;
            const hx = xx < 0 ? "Forward" : "Back";
            return ("Forward" === hx ? rx : Kx) ? hx : null
          }(Kx, rx, Sx * Ox.width, Xx, ix), rx, ox)
        },
        Tx = {
          onPointerDown: xx => {
            var Hx;
            if (!xx.isPrimary || 0 !== xx.button || null !== Jx.current && null !== xx.target.closest("button")) return;
            const Ox = new YO;
            Ox.add(xx.clientX, xx.timeStamp);
            const rx = tx.current.Forward.offsetWidth,
              Kx = Jx.current;
            Jx.current = null;
            let hx = 0;
            if (null !== Kx) {
              const Hx = tx.current[Kx.direction],
                Ox = FO(Hx);
              Kx.animation.cancel(), uO(Hx, Ox), hx = function(xx, Hx, Ox, rx) {
                return (xx < 0 ? Ox : rx) ? xx : Math.sign(xx) * Hx * (1 / (1 - Math.min(Math.abs(xx) / Hx, .99)) - 1) / .55
              }(function(xx, Hx, Ox, rx) {
                return Ox * (PO(Hx) - PO("Forward" === xx ? 0 : rx))
              }(Kx.direction, Ox, rx, Dx), Sx * rx, Xx, ix), xx.currentTarget.setPointerCapture(xx.pointerId)
            }
            cx.current = {
              pointerId: xx.pointerId,
              x: xx.clientX,
              y: xx.clientY,
              base: hx,
              width: rx,
              following: null !== Kx,
              direction: null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.direction) && void 0 !== Hx ? Hx : null,
              speed: Ox
            }
          },
          onPointerMove: xx => {
            const Hx = cx.current;
            if (null === Hx || xx.pointerId !== Hx.pointerId) return;
            if (0 === xx.buttons) return void fx(xx.clientX, xx.timeStamp);
            const Ox = xx.clientX - Hx.x;
            !Hx.following && function(xx, Hx) {
              return Math.abs(xx) > 8 && Math.abs(xx) > Math.abs(Hx)
            }(Ox, xx.clientY - Hx.y) && (Hx.following = !0, Hx.direction = Ox < 0 ? "Forward" : "Back", xx.currentTarget.setPointerCapture(xx.pointerId)), null !== Hx.direction && (Hx.speed.add(xx.clientX, xx.timeStamp), uO(tx.current[Hx.direction], function(xx, Hx, Ox, rx) {
              const Kx = Ox * PO("Forward" === xx ? 0 : rx) + Hx;
              return WH.b.clamp(zO(Kx / Ox), 0, rx)
            }(Hx.direction, Ax(Hx, Hx.direction, Ox), Hx.width, Dx)))
          },
          onPointerUp: xx => {
            var Hx;
            xx.pointerId === (null === (Hx = cx.current) || void 0 === Hx ? void 0 : Hx.pointerId) && fx(xx.clientX, xx.timeStamp)
          },
          onPointerCancel: xx => {
            const Hx = cx.current;
            xx.pointerId === (null === Hx || void 0 === Hx ? void 0 : Hx.pointerId) && (cx.current = null, null !== Hx.direction && jx(Hx.direction, !1, 0, ox))
          }
        };
      return {
        first: ox,
        step: Sx,
        canGoBack: ix,
        canGoForward: Xx,
        turnPage: Nx,
        leaves: tx,
        pagesHandlers: Tx
      }
    }

    function GO(xx, Hx) {
      return xx > Hx && xx >= 600
    }

    function bO(xx) {
      let {
        journal: Hx,
        hud: Ox,
        guide: rx
      } = xx;
      const {
        t: Kx
      } = (0, Dx.D)(), Jx = (0, tx.i)(mx, Hx.getPages()), Sx = (0, tx.i)(OH, Ox.getGuide()), ox = Jx.find((xx => xx.active)), Xx = (Ix = Sx, jx = void 0 === ox ? null : ox.id, "active" === Ix[0] && null === jx);
      var Ix, jx;
      const Nx = (0, oO.k)(GO),
        {
          first: Ax,
          step: fx,
          canGoBack: Px,
          canGoForward: zx,
          turnPage: Wx,
          leaves: Yx,
          pagesHandlers: Fx
        } = dO(Jx.length, Nx, (() => function(xx) {
          const Hx = xx.findIndex((xx => xx.active));
          return -1 !== Hx ? Hx : Math.max(0, xx.findIndex((xx => "open" === xx.state)))
        }(Jx)));
      (0, hx.useEffect)((() => {
        Hx.onOpened()
      }), [Hx]), (0, Tx.b)((xx => !Xx && ("ArrowLeft" === xx.code || "ArrowRight" === xx.code) && !(0, ax.isTypingInInput)()), (xx => {
        xx.stopPropagation(), Wx("ArrowLeft" === xx.code ? "Back" : "Forward")
      }));
      const ux = void 0 !== ox,
        dx = (xx, Ox, rx) => (0, nx.jsx)(TO, {
          className: xx,
          page: Ox >= 0 && Ox < Jx.length ? Jx[Ox] : void 0,
          hidden: rx,
          building: ux,
          journal: Hx
        });
      return (0, nx.jsx)(DO.e, {
        close: cx.m,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        children: (0, nx.jsxs)("section", {
          className: ix()("PlotsJournal", {
            Spread: Nx
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Kx("plotsGame:journalTitle"),
          children: [(0, nx.jsx)(SO.j, {
            className: "PlotsJournalClose",
            onClick: cx.m
          }), "active" === Sx[0] && (0, nx.jsx)(SH, {
            className: "PlotsJournalGuideSkip",
            onSkip: rx.skip
          }), Xx && (0, nx.jsx)(jO, {
            onBuild: Hx.build
          }), !Xx && (0, nx.jsx)(NO, {
            direction: "Back",
            disabled: !Px,
            onTurn: Wx
          }), (0, nx.jsx)("div", {
            hidden: Xx,
            className: "PlotsJournalBookPages",
            ...Fx,
            children: (0, nx.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Nx && dx("Left", Ax - 2, !0), dx("Right", Ax + 2 * fx - 1, !0), (0, nx.jsxs)("div", {
                ref: xx => {
                  Yx.current.Back = xx
                },
                className: "PlotsJournalLeaf Back",
                children: [dx("Recto", Ax - 1, !0), Nx && dx("Verso", Ax, !1)]
              }), (0, nx.jsxs)("div", {
                ref: xx => {
                  Yx.current.Forward = xx
                },
                className: "PlotsJournalLeaf Forward",
                children: [dx("Recto", Ax + fx - 1, !1), Nx && dx("Verso", Ax + fx, !0)]
              })]
            })
          }), !Xx && (0, nx.jsx)(NO, {
            direction: "Forward",
            disabled: !zx,
            onTurn: Wx
          })]
        })
      })
    }

    function MO(xx, Hx, Ox, rx, Kx) {
      const hx = Math.hypot(...Hx.dir);
      if (!Number.isFinite(hx) || 0 === hx) return -1;
      const {
        from: cx,
        reach: Jx,
        solid: tx
      } = Hx, Sx = [Hx.dir[0] / hx, Hx.dir[1] / hx, Hx.dir[2] / hx], Dx = null === tx ? Jx : Math.min(Jx, function(xx, Hx, Ox) {
        const rx = QO(xx, Hx, Ox);
        if (rx !== 1 / 0) return rx;
        return (Ox[0] + .5 - xx[0]) * Hx[0] + (Ox[1] + .5 - xx[1]) * Hx[1] + (Ox[2] + .5 - xx[2]) * Hx[2]
      }(cx, Sx, tx) + .75);
      let ox = -1,
        ix = 1 / 0,
        Xx = 1 / 0;
      for (let Ix = 0; Ix < xx.length; Ix += 4) {
        const Hx = [xx[Ix], xx[Ix + 1], xx[Ix + 2]],
          hx = Kx(Ix) ? Jx : Dx;
        let tx = -1,
          jx = QO(cx, Sx, Hx);
        if (jx > hx) {
          const xx = [Hx[0] + .5 - cx[0], Hx[1] + .5 - cx[1], Hx[2] + .5 - cx[2]];
          if (jx = xx[0] * Sx[0] + xx[1] * Sx[1] + xx[2] * Sx[2], jx <= 0 || jx > hx) continue;
          if (tx = Math.hypot(xx[0] - jx * Sx[0], xx[1] - jx * Sx[1], xx[2] - jx * Sx[2]), tx > .7 || !rx(Ix)) continue
        }(tx < ix || tx === ix && jx < Xx) && Ox(Ix) && (ox = Ix, ix = tx, Xx = jx)
      }
      return ox
    }

    function QO(xx, Hx, Ox) {
      let rx = 0,
        Kx = 1 / 0;
      for (let hx = 0; hx < 3; hx++) {
        const cx = Ox[hx] - xx[hx];
        if (0 === Hx[hx]) {
          if (cx > 0 || cx + 1 < 0) return 1 / 0;
          continue
        }
        const Jx = cx / Hx[hx],
          tx = (cx + 1) / Hx[hx];
        rx = Math.max(rx, Math.min(Jx, tx)), Kx = Math.min(Kx, Math.max(Jx, tx))
      }
      return rx <= Kx ? rx : 1 / 0
    }
    var mO = Ox(39245),
      sO = Ox(40404),
      nO = Ox(40871);
    const lO = [1, 1, 1];
    class eO {
      constructor(xx) {
        this.api = xx, this.meshes = null, this.shown = null
      }
      show(xx) {
        if (!(0, mO.f)(xx, this.shown))
          if (this.shown = null === xx ? null : [xx[0], xx[1], xx[2]], null !== this.meshes)
            for (const Hx of this.meshes) this.api.setGameMesh(Hx, null === xx ? {
              visible: !1
            } : {
              anchor: xx,
              visible: !0
            });
          else if (null !== xx) {
          const Hx = [sO.c, sO.c, sO.c, 0, 0, 0];
          this.meshes = [this.build([Hx], sO.e, xx), this.build((0, sO.b)(), sO.j, xx)]
        }
      }
      dispose() {
        for (const Hx of null !== (xx = this.meshes) && void 0 !== xx ? xx : []) {
          var xx;
          this.api.disposeGameMesh(Hx)
        }
        this.meshes = null, this.shown = null
      }
      build(xx, Hx, Ox) {
        const rx = [],
          Kx = [];
        for (const [hx, cx, Jx, tx, Sx, Dx] of xx)(0, nO.f)(rx, Kx, [tx + .5, Sx + .5, Dx + .5], [hx, cx, Jx]);
        return this.api.createGameMesh({
          positions: rx,
          indices: Kx
        }, {
          rgb: lO,
          alpha: Hx,
          onTop: !0
        }, Ox)
      }
    }

    function pO(xx, Hx) {
      const Ox = pH.i.zA / 2;
      return xx[0] < Hx[0] + Ox && xx[0] + 1 > Hx[0] - Ox && xx[1] < Hx[1] + pH.i.WA && xx[1] + 1 > Hx[1] && xx[2] < Hx[2] + Ox && xx[2] + 1 > Hx[2] - Ox
    }

    function EO(xx, Hx) {
      return xx.getClientOption(Hx, "blockReach") + 1
    }
    class RO {
      constructor(xx, Hx, Ox) {
        this.api = xx, this.localPlayerId = Hx, this.foreseen = Ox, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(xx) {
        this.cells = xx
      }
      playerMoved() {
        return UO(this.api.getPositionView(this.localPlayerId)).some(((xx, Hx) => xx !== this.playerCells[Hx]))
      }
      EX(xx) {
        const Hx = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...UO(Hx)), this.next = this.pickFrom(null === xx ? [Hx[0], Hx[1] + 1, Hx[2]] : (0, mO.d)(xx), (() => !1)), this.next
      }
      pickFrom(xx, Hx) {
        const Ox = this.api.getPositionView(this.localPlayerId),
          rx = [Ox[0], Ox[1] + pH.i.WA * pH.i.playerEyeToHeightRatio, Ox[2]],
          Kx = EO(this.api, this.localPlayerId),
          {
            cells: hx
          } = this,
          cx = xx => [hx[xx], hx[xx + 1], hx[xx + 2]],
          Jx = function(xx, Hx, Ox, rx, Kx, hx) {
            let cx = -1,
              Jx = -1,
              tx = 1 / 0;
            for (let Sx = 0; Sx < xx.length; Sx += Hx) {
              const Hx = (hx(Sx) ? 2 : 0) + (rx(Sx) ? 1 : 0);
              if (Hx < Jx || Kx(Sx)) continue;
              const Dx = (xx[Sx] + .5 - Ox[0]) ** 2 + (xx[Sx + 1] + .5 - Ox[1]) ** 2 + (xx[Sx + 2] + .5 - Ox[2]) ** 2;
              (Hx > Jx || Dx < tx) && (cx = Sx, Jx = Hx, tx = Dx)
            }
            return cx
          }(hx, 4, xx, (xx => 1 === hx[xx + 3]), (xx => {
            const rx = cx(xx);
            return pO(rx, Ox) || this.foreseen.has(rx.join()) || Hx(rx)
          }), (xx => function(xx, Hx, Ox) {
            return (Hx[0] + .5 - xx[0]) ** 2 + (Hx[1] + .5 - xx[1]) ** 2 + (Hx[2] + .5 - xx[2]) ** 2 <= Ox ** 2
          }(rx, cx(xx), Kx)));
        return -1 === Jx ? null : cx(Jx)
      }
    }

    function UO(xx) {
      let [Hx, Ox, rx] = xx;
      const Kx = pH.i.zA / 2;
      return [Math.floor(Hx), Math.floor(Ox), Math.floor(rx), Math.floor(Hx - Kx), Math.floor(Hx + Kx), Math.floor(Ox + pH.i.WA), Math.floor(rx - Kx), Math.floor(rx + Kx)]
    }
    class qO {
      constructor(xx, Hx, Ox) {
        this.api = xx, this.localPlayerId = Hx, this.pickNext = Ox, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(xx) {
        const [Hx, , Ox] = xx.cameraDirection, rx = Math.hypot(Hx, Ox);
        rx > .001 && (this.heading = [Hx / rx, Ox / rx])
      }
      tapped(xx, Hx, Ox) {
        const rx = EO(this.api, this.localPlayerId),
          {
            origin: Kx,
            direction: hx
          } = this.api.getActionRay(),
          cx = [...Kx],
          Jx = [
            [cx, [cx[0] + hx[0] * rx, cx[1] + hx[1] * rx, cx[2] + hx[2] * rx]]
          ];
        null !== xx && Jx.push([cx, (0, mO.d)(xx)]), this.tap = {
          lines: Jx,
          next: Hx,
          ms: Ox
        }
      }
      filled(xx, Hx) {
        this.tap = null, this.turnFrom(xx, Hx), this.retry(Hx)
      }
      arrived(xx, Hx) {
        const {
          tap: Ox
        } = this;
        if (null === Ox || Hx - Ox.ms > 1500) return null;
        const rx = (0, mO.d)(xx);
        return (0, mO.f)(Ox.next, xx) || Ox.lines.some((xx => {
          let [Hx, Ox] = xx;
          return function(xx, Hx, Ox) {
            const rx = [Ox[0] - Hx[0], Ox[1] - Hx[1], Ox[2] - Hx[2]],
              Kx = [xx[0] - Hx[0], xx[1] - Hx[1], xx[2] - Hx[2]],
              hx = rx[0] ** 2 + rx[1] ** 2 + rx[2] ** 2,
              cx = 0 === hx ? 0 : Math.min(1, Math.max(0, (Kx[0] * rx[0] + Kx[1] * rx[1] + Kx[2] * rx[2]) / hx));
            return Math.hypot(Kx[0] - rx[0] * cx, Kx[1] - rx[1] * cx, Kx[2] - rx[2] * cx)
          }(rx, Hx, Ox) <= .9
        })) ? (this.tap = null, this.turnFrom(xx, Hx), Ox.ms) : null
      }
      turnFrom(xx, Hx) {
        this.pending = {
          from: xx,
          ms: Hx,
          turnMs: Math.max(50, Math.min(250, Hx - this.lastFillMs))
        }, this.lastFillMs = Hx
      }
      retry(xx) {
        const {
          pending: Hx
        } = this;
        if (null === Hx) return;
        if (xx - Hx.ms > 1500) return void(this.pending = null);
        const Ox = this.pickNext((0, mO.d)(Hx.from), (xx => (0, mO.f)(xx, Hx.from)));
        if (null === Ox) return;
        this.pending = null;
        const {
          turning: rx
        } = this;
        if (null !== rx && xx < rx.endMs && (0, mO.f)(rx.to, Ox)) return;
        const Kx = this.api.getActionRay().origin,
          hx = [Ox[0] + .5 - Kx[0], Ox[1] + .5 - Kx[1], Ox[2] + .5 - Kx[2]],
          cx = Math.hypot(hx[0], hx[2]);
        if (cx < .3) {
          const xx = Math.max(cx, .001);
          hx[0] = this.heading[0] * xx, hx[2] = this.heading[1] * xx
        }
        this.api.turnCamera(hx, Hx.turnMs), this.turning = {
          to: Ox,
          endMs: xx + Hx.turnMs
        }
      }
    }
    class LO {
      constructor(xx, Hx, Ox, rx) {
        this.api = xx, this.localPlayerId = Hx, this.juice = Ox, this.tracker = rx, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new EH(xx), this.meshes = new RH.l(xx), this.outline = new eO(xx), this.nextCell = new RO(xx, Hx, this.foreseen), this.turn = new qO(xx, Hx, ((xx, Hx) => this.nextCell.pickFrom(xx, Hx)))
      }
      ko(xx) {
        const Hx = "active" === xx[0] ? `${xx[1]}|${xx[3]}|${xx[4]}|${xx[5]}|${xx[6]}` : "";
        if ("active" !== xx[0]) "built" === xx[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Ox, rx, Kx, hx] = xx;
          Hx !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Ox) : Ox === this.layerY ? this.burstUnlisted(rx) : Ox > this.layerY && this.finishLayer(Ox), this.layerY = Ox, this.layerCells.has(Ox) || this.layerCells.set(Ox, rx.filter(VO)), this.ghostCells = rx, this.palette = Kx, this.occupiedCells = hx
        }
        Hx !== this.blueprint && (this.tracker.show("active" === xx[0] && xx[2] ? {
          id: xx[1],
          y: xx[4]
        } : null), this.blueprint = Hx, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((xx => this.api.blockNameToBlockId(xx))), this.chunkWatch.watch([...this.ghostCells.filter(VO), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(xx) {
        this.burstUnlisted([]), xx > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = xx)
      }
      xi() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const xx = performance.now();
        let Hx = !1;
        for (const [rx, Kx] of this.foreseen) {
          var Ox;
          if (xx - Kx > 1e3) this.foreseen.delete(rx), Hx = !0, (null === (Ox = this.lastFilled) || void 0 === Ox ? void 0 : Ox.join()) === rx && (this.lastFilled = this.lastSeenFilled)
        }(Hx || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(xx) {
        const Hx = new Set;
        for (let Kx = 0; Kx < xx.length; Kx += 4) Hx.add(`${xx[Kx]},${xx[Kx+1]},${xx[Kx+2]}`);
        const Ox = [],
          {
            ghostCells: rx
          } = this;
        for (let Kx = 0; Kx < rx.length; Kx += 4) {
          const xx = `${rx[Kx]},${rx[Kx+1]},${rx[Kx+2]}`;
          !Hx.has(xx) && this.open.delete(xx) && Ox.push(this.filledCell(Kx))
        }
        this.burst(Ox)
      }
      refresh() {
        const {
          ghostCells: xx,
          palette: Hx,
          occupiedCells: Ox
        } = this, rx = new RH.i, Kx = new Set, hx = [], cx = [];
        let Jx = 0;
        for (let tx = 0; tx < xx.length; tx += 4) {
          const [Ox, Sx, Dx, ox] = [xx[tx], xx[tx + 1], xx[tx + 2], xx[tx + 3]], ix = this.api.getBlockId(Ox, Sx, Dx), Xx = `${Ox},${Sx},${Dx}`, Ix = mH(this.blockIds[ox], ix);
          !Ix && sH(ix) ? rx.add(Ox, Sx, Dx, lH(Hx[ox]), RH.g, (0, eH.e)(Hx[ox])) : Ix ? this.open.has(Xx) && hx.push(this.filledCell(tx)) : rx.add(Ox, Sx, Dx, RH.c, RH.b), Ix || Jx++, !Ix && this.api.isBlockInLoadedChunk(Ox, Sx, Dx) && (Kx.add(Xx), cx.push(Ox, Sx, Dx, sH(ix) ? 0 : 1))
        }
        this.open = Kx, this.nextCell.setCells(cx), this.tracker.update(this.layerY, this.topLayerY, Jx);
        for (let tx = 0; tx < Ox.length; tx += 3) {
          const [xx, Hx, Kx] = [Ox[tx], Ox[tx + 1], Ox[tx + 2]];
          sH(this.api.getBlockId(xx, Hx, Kx)) || rx.add(xx, Hx, Kx, RH.c, RH.b)
        }
        this.meshes.show(rx.toArray()), this.burst(hx), this.showNext(), this.turn.retry(performance.now())
      }
      burst(xx) {
        const Hx = performance.now(),
          Ox = [];
        for (const [Kx, hx, cx] of xx) {
          const xx = [Kx, hx, cx];
          this.lastSeenFilled = xx, this.foreseen.delete(xx.join()) || Ox.push(xx)
        }
        const rx = this.isHolding(Hx);
        for (const Kx of Ox) {
          if (this.lastFilled = Kx, rx && this.pressFilled) {
            this.turn.filled(Kx, Hx);
            continue
          }
          const xx = this.turn.arrived(Kx, Hx);
          if (null !== xx) {
            this.pressFilled = rx;
            for (const [Hx, Ox] of this.foreseen) Ox <= xx && this.foreseen.delete(Hx)
          }
        }
        this.juice.filled(xx)
      }
      showNext() {
        var xx;
        this.outline.show(null !== (xx = this.aimed) && void 0 !== xx ? xx : this.nextCell.EX(this.lastFilled))
      }
      afterRender(xx) {
        var Hx;
        this.turn.look(xx);
        const Ox = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Ox ? null : Ox.position), this.outline.show(null !== (Hx = this.aimed) && void 0 !== Hx ? Hx : this.nextCell.get())
      }
      isHolding(xx) {
        return null !== this.altMs && xx - this.altMs <= 500
      }
      attemptAltAction(xx) {
        const Hx = performance.now();
        if (this.isHolding(Hx) || (this.pressFilled = !1), this.altMs = Hx, this.pressFilled) return "preventPlacement";
        const Ox = this.findAimed(xx);
        if (null !== Ox) return this.foreseen.set(Ox.join(), Hx), this.lastFilled = Ox, this.aimed = null, this.showNext(), this.turn.filled(Ox, Hx), this.pressFilled = !0, "preventPlacement";
        {
          const Ox = this.nextCell.get();
          null !== Ox && this.turn.tapped(xx, Ox, Hx)
        }
      }
      holdPressOnEntity() {
        const xx = performance.now();
        this.pressFilled && this.isHolding(xx) && (this.altMs = xx)
      }
      findAimed(xx) {
        return function(xx, Hx, Ox, rx, Kx, hx, cx) {
          const Jx = xx.Vrx(Hx),
            tx = null === Jx || null === xx.blockNameToBlockId(Jx.name, !0) ? null : Jx.name,
            Sx = xx.getPositionView(Hx),
            {
              origin: Dx,
              direction: ox
            } = xx.getActionRay(),
            ix = MO(rx, {
              from: Dx,
              dir: ox,
              reach: EO(xx, Hx),
              solid: Ox
            }, (Hx => {
              const Ox = [rx[Hx], rx[Hx + 1], rx[Hx + 2]];
              return !mH(Kx[rx[Hx + 3]], xx.getBlockId(...Ox)) && !cx.has(Ox.join()) && xx.isBlockInLoadedChunk(...Ox) && !pO(Ox, Sx)
            }), (xx => null === tx || tx === nH(Kx[rx[xx + 3]])), (xx => null !== hx && rx[xx] === hx[0] && rx[xx + 1] === hx[1] && rx[xx + 2] === hx[2]));
          return -1 === ix ? null : [rx[ix], rx[ix + 1], rx[ix + 2]]
        }(this.api, this.localPlayerId, xx, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(xx) {
        const {
          ghostCells: Hx
        } = this, [Ox, rx, Kx] = lH(this.palette[Hx[xx + 3]]);
        return [Hx[xx], Hx[xx + 1], Hx[xx + 2], Ox, rx, Kx]
      }
    }

    function VO(xx, Hx) {
      return Hx % 4 !== 3
    }
    class wO {
      constructor(xx) {
        this.api = xx, this.sent = !1
      }
      xi() {
        this.sent || Jx.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendCommand("plotsentered"))
      }
    }
    var BO = Ox(3229),
      ZO = Ox(41529);

    function gO(xx, Hx, Ox) {
      const rx = [255 * xx, 255 * Hx, 255 * Ox],
        [Kx, hx, cx] = rx.map((xx => xx + .4 * (255 - xx)));
      return {
        texture: "square_particle",
        ji: 48,
        minLifeTime: .3 / ZO.b,
        maxLifeTime: .55 / ZO.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * ZO.b * ZO.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...rx, 1],
          maxColor: [Kx, hx, cx, 1]
        }, {
          timeFraction: 1,
          minColor: [...rx, 0],
          maxColor: [Kx, hx, cx, 0]
        }],
        blendMode: BO.c.Standard
      }
    }
    const CO = {
      texture: "glint",
      mipmaps: !1,
      ji: 96,
      minLifeTime: .5 / ZO.b,
      maxLifeTime: .9 / ZO.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * ZO.b * ZO.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: BO.c.OneOne
    };
    class kO {
      constructor(xx, Hx) {
        this.api = xx, this.localPlayerId = Hx, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(xx) {
        if (this.api.particlesEnabled())
          for (const [Hx, Ox, rx, Kx, hx, cx] of xx.slice(0, 3)) {
            const xx = `${Kx},${hx},${cx}`;
            let Jx = this.chips.get(xx);
            void 0 === Jx && (Jx = this.api.createParticles(gO(Kx, hx, cx), {
              pos: [Hx + .5, Ox + .5, rx + .5]
            }), this.chips.set(xx, Jx));
            for (let Hx = 0; Hx < 8; Hx++) this.setPoint(Hx, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Jx.emitPoints([Hx + .5, Ox + .5, rx + .5], this.points, 8)
          }
      }
      layerDone(xx) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Hx = xx.length / 3;
        if (0 === Hx || !this.api.particlesEnabled()) return;
        const Ox = Math.min(Hx, 48),
          [rx, Kx, hx] = [xx[0] + .5, xx[1] + 1, xx[2] + .5];
        let cx = 0;
        for (let Jx = 0; Jx < Ox; Jx++) {
          const tx = 3 * Math.floor(Jx * Hx / Ox);
          for (let Hx = 0; Hx < 2; Hx++) this.setPoint(cx++, xx[tx] + Math.random() - rx, xx[tx + 1] + 1 - Kx, xx[tx + 2] + Math.random() - hx, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(CO, {
          pos: [rx, Kx, hx]
        }), this.sparkles.emitPoints([rx, Kx, hx], this.points, cx)
      }
      dispose() {
        var xx;
        for (const Hx of this.chips.values()) Hx.stop();
        this.chips.clear(), null === (xx = this.sparkles) || void 0 === xx || xx.stop(), this.sparkles = null
      }
      setPoint(xx, Hx, Ox, rx, Kx) {
        const hx = 4 * xx;
        this.points[hx] = Hx, this.points[hx + 1] = Ox, this.points[hx + 2] = rx, this.points[hx + 3] = Kx
      }
    }
    const yO = "SpecialAction1",
      vO = "KeyY",
      xr = "KeyX";

    function Hr(xx) {
      let {
        placement: Hx
      } = xx;
      const Ox = (0, tx.i)(wH, Hx.getView()),
        {
          t: rx
        } = (0, Dx.D)(),
        {
          isTouchScreen: Kx
        } = (0, Jx.k)(["isTouchScreen"]),
        cx = (0, hx.useContext)(zx),
        ox = null !== Ox,
        Ix = ox && !Ox.blocked && !Ox.waiting;
      if ((0, Tx.b)((xx => ox && !xx.repeat && !(0, ax.isTypingInInput)() && !(0, Xx.j)() && !Kx), (xx => {
          const Ox = function(xx, Hx, Ox) {
            if (xx === xr) return Hx.stop;
            if (xx === vO) return Ox ? Hx.build : rr;
            return Sx.v[yO].includes(xx) ? Hx.rotate : null
          }(xx.code, Hx, Ix);
          null !== Ox && (xx.stopPropagation(), Ox())
        })), !ox) return null;
      let Nx = Kx ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Ox.blocked ? Nx = "plotsGame:placementOffPlot" : Ox.toClear > 0 ? Nx = "plotsGame:placementClear" : "placeSpot" !== cx.hint && "placeBuild" !== cx.hint || (Nx = null), (0, nx.jsx)(jx.d, {
        placement: "bottom",
        children: (0, nx.jsxs)("div", {
          ref: cx.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, nx.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: rx(dx(Ox.id).displayName.translationKey)
          }), null !== Nx && (0, nx.jsx)("div", {
            className: ix()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Ox.refusals > 0
            }),
            children: rx(Nx)
          }, Ox.refusals), (0, nx.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, nx.jsxs)(SO.g, {
              onClick: Hx.rotate,
              children: [(0, nx.jsx)(Or, {
                noaAction: yO
              }), rx("plotsGame:placementRotate")]
            }), (0, nx.jsxs)(SO.M, {
              onClick: Hx.stop,
              children: [(0, nx.jsx)(Or, {
                keyCode: xr
              }), rx("general:cancel")]
            }), (0, nx.jsx)("span", {
              ref: cx.buildRef,
              className: ix()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === cx.hint && Ix && Kx
              }),
              children: (0, nx.jsxs)(SO.l, {
                disabled: !Ix,
                onClick: Hx.build,
                children: [(0, nx.jsx)(Or, {
                  keyCode: vO
                }), rx("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Or(xx) {
      return (0, nx.jsx)(fx.e, {
        className: "PlotsPlacementKey",
        ...xx
      })
    }

    function rr() {}
    var Kr = Ox(3536),
      hr = Ox(36131),
      cr = Ox(2355),
      Jr = Ox(1444);
    const tr = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Sr(xx) {
      let {
        hud: Hx
      } = xx;
      const Ox = (0, tx.i)(HH, Hx.getPlot()),
        [rx, Kx] = (0, hx.useState)(null),
        cx = (0, hr.n)(rx);
      if ("none" === Ox[0]) return null;
      const [, Jx, Sx, Dx, ox, Xx] = Ox;
      return (0, nx.jsx)("div", {
        className: ix()("PlotsPlotBannerContainer", {
          Below: cx
        }),
        children: (0, nx.jsx)(Dr, {
          plotX: Jx,
          plotZ: Sx,
          ownerName: Dx,
          ownerId: ox,
          relation: Xx,
          plaqueRef: Kx
        }, `${Jx},${Sx}`)
      })
    }

    function Dr(xx) {
      var Hx, Ox;
      let {
        plotX: rx,
        plotZ: Kx,
        ownerName: hx,
        ownerId: cx,
        relation: Jx,
        plaqueRef: tx
      } = xx;
      const {
        t: Sx
      } = (0, Dx.D)(), ox = (0, cr.i)("hiddenPlayerNames"), Xx = (0, cr.i)("players"), Ix = null === cx ? null : null !== (Hx = null === (Ox = Xx.byId[cx]) || void 0 === Ox ? void 0 : Ox.cosmetics) && void 0 !== Hx ? Hx : null, jx = Sx("plotsGame:plotBannerCoords", {
        x: rx,
        z: Kx
      }), Ax = "own" === Jx || null !== hx;
      return (0, nx.jsxs)("div", {
        ref: tx,
        className: ix()("PlotsPlotBanner", {
          Own: "own" === Jx,
          Shared: "shared" === Jx
        }),
        role: "status",
        children: [(0, nx.jsxs)("span", {
          className: ix()("PlotsPlotBannerSeal", {
            Face: null !== Ix
          }),
          children: [null !== Ix && (0, nx.jsx)(Kr.b, {
            cosmetics: Ix
          }), null === Ix && (0, nx.jsx)(Nx.e, {
            name: tr[Jx]
          })]
        }), (0, nx.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, nx.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Jx && Sx("plotsGame:plotBannerYours"), "own" !== Jx && null !== hx && Sx("plotsGame:plotBannerOwner", {
              name: (0, Jr.f)(hx, ox)
            }), !Ax && jx]
          }), Ax && (0, nx.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [jx, "shared" === Jx && (0, nx.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Sx("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const or = function(xx, Hx, Ox, rx) {
      let {
        localPlayerId: Kx
      } = rx;
      const Jx = new KH;
      let tx = null,
        Sx = null,
        Dx = null,
        ox = null,
        ix = null,
        Xx = null;
      const Ix = [];
      return {
        onCreate: xx => {
          tx = new kO(xx, Kx);
          const Hx = new xH;
          Sx = new LO(xx, Kx, tx, Hx), Dx = new ZH(xx, Kx), ox = new sx(xx, Dx), ix = new tO(xx, Kx, Sx.nextCell), Xx = new wO(xx), Ix.push((0, cx.L)((0, hx.createElement)(hO, {
            hud: Jx,
            guide: ix,
            tracker: Hx,
            placement: Dx
          }, (0, hx.createElement)(Sr, {
            hud: Jx
          }), (0, hx.createElement)(ex, {
            journal: ox
          }), (0, hx.createElement)(xO, {
            placement: Dx
          }), (0, hx.createElement)(Hr, {
            placement: Dx
          })), {
            content: (0, hx.createElement)(bO, {
              journal: ox,
              hud: Jx,
              guide: ix
            })
          }))
        },
        xi: () => {
          Xx.xi(), Sx.xi(), Dx.xi(), ox.xi()
        },
        onPlayerAttemptAltAction: (xx, Hx, Ox, rx, Kx, hx) => {
          if (null !== hx) return void Sx.holdPressOnEntity();
          const cx = void 0 === Hx ? null : [Hx, Ox, rx];
          return Sx.attemptAltAction(cx)
        },
        onPlayerClickUp: () => {
          Sx.endPress()
        },
        onAfterRender: (xx, Hx) => {
          Dx.afterRender(Hx), Sx.afterRender(Hx), ix.afterRender(Hx)
        },
        onClose: () => {
          for (const xx of Ix) xx();
          tx.dispose(), Sx.dispose(), Dx.dispose(), tx = null, Sx = null, Dx = null, ox = null, ix = null, Xx = null
        },
        onReceivedMessageFromServer: (xx, Hx) => {
          if ("plotsPlot" === xx) Jx.receivePlot(Hx);
          else if ("plotsBlueprint" === xx) {
            const xx = Hx;
            Sx.ko(xx), Dx.ko(xx)
          } else "plotsJournal" === xx ? ox.ko(Hx) : "plotsJournalOpen" === xx ? ox.openFromServer(Hx) : "plotsPreviewEnd" === xx ? Dx.endFromServer() : "plotsGuide" === xx ? Jx.receiveGuide(Hx) : "plotsGuideDone" === xx && Jx.receiveGuideDone()
        }
      }
    }
  },
  40846: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx
    });
    var rx = Ox(40841);
    const Kx = 5,
      hx = [0, 0, 0],
      cx = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Jx(xx, Hx, Ox, Jx, tx, Sx) {
      let [Dx, ox, ix] = Jx;
      const Xx = (Dx + .5 - Ox[0]) ** 2 + (ox - Ox[1]) ** 2 + (ix + .5 - Ox[2]) ** 2;
      let Ix = null;
      Xx <= Sx ** 2 && (hx[0] = Dx + .5, hx[1] = ox + tx, hx[2] = ix + .5, Ix = Hx.projectWorldPosToViewport(hx));
      const jx = null !== Ix && Ix.x > -Kx && Ix.x < 100 + Kx && Ix.y > -Kx && Ix.y < 100 + Kx;
      return (0, rx.f)(xx, !jx), jx ? (cx.x = Ix.x, cx.y = Ix.y, cx.distSq = Xx, cx) : null
    }
  },
  41529: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      c: () => hx
    });
    const rx = 1 / .6,
      Kx = {
        kind: "smokePuff"
      };
    class hx {
      constructor(xx, Hx, Ox) {
        this.style = xx, this.ji = Hx, this.half = Ox, this.particles = null, this.lastFrame = -1
      }
      emit(xx, Hx, Ox) {
        let hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return Ox !== this.lastFrame && (this.lastFrame = Ox, this.particles || (this.particles = xx.createParticles(function(xx, Hx) {
          const [
            [Ox, hx, cx],
            [Jx, tx, Sx]
          ] = xx.colours;
          return {
            texture: xx.soft ? Kx : "square_particle",
            ji: Hx,
            minLifeTime: xx.life[0] / rx,
            maxLifeTime: xx.life[1] / rx,
            minEmitPower: xx.power[0] * rx,
            maxEmitPower: xx.power[1] * rx,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            emitRate: 0,
            gravity: [0, xx.lift * rx * rx, 0],
            dir1: [-xx.spread, 1, -xx.spread],
            dir2: [xx.spread, 1, xx.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Ox, hx, cx, xx.alpha],
              maxColor: [Jx, tx, Sx, xx.alpha]
            }, {
              timeFraction: 1,
              minColor: [Ox, hx, cx, 0],
              maxColor: [Jx, tx, Sx, 0]
            }],
            blendMode: xx.blendMode
          }
        }(this.style, this.ji), {
          pos: Hx,
          half: this.half
        })), this.particles.moveTo(Hx, this.half), this.particles.emit(hx), !0)
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null
      }
    }
  },
  41946: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      d: () => Jx,
      e: () => tx
    });
    const rx = new Map,
      Kx = [];

    function hx() {
      for (const xx of Kx) xx()
    }

    function cx(xx) {
      var Hx;
      return rx.set(xx, (null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : 0) + 1), hx(), () => {
        const Hx = rx.get(xx) - 1;
        0 === Hx ? rx.delete(xx) : rx.set(xx, Hx), hx()
      }
    }

    function Jx() {
      return [...rx.keys()]
    }

    function tx(xx) {
      Kx.push(xx)
    }
  },
  39234: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      C: () => ex,
      D: () => sx,
      F: () => px,
      e: () => tx,
      f: () => Gx,
      g: () => Jx,
      h: () => mx,
      k: () => ux,
      m: () => zx,
      p: () => Qx,
      r: () => Mx,
      v: () => Fx,
      y: () => nx,
      z: () => lx
    });
    var rx = Ox(29);
    const Kx = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      hx = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      cx = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Jx = hx.filter((xx => "docsButton" !== xx)),
      tx = cx.filter((xx => "aiHelperButton" !== xx)),
      Sx = "codeEditorTutorials",
      Dx = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      ox = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ix = null,
      Xx = null;
    const Ix = new Set,
      jx = new Set;
    let Nx = null;
    const Ax = new Set,
      fx = new Set;

    function Tx() {
      fx.forEach((xx => {
        xx()
      }))
    }

    function ax() {
      if (!ix) {
        const xx = rx.g.getItem(Sx);
        ix = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof xx && null !== xx ? xx : {}
        }
      }
      return ix
    }

    function Px(xx) {
      const Hx = ax();
      Hx[xx] || (ix = {
        ...Hx,
        [xx]: !0
      }, rx.g.setItem(Sx, ix))
    }

    function zx(xx) {
      return "docsOverview" === xx ? hx : "aiHelperOverview" === xx ? cx : Xx ? Kx[Xx] : []
    }

    function Wx(xx) {
      return ("worldCodeButton" !== xx || !ax().worldCodeIntroShown) && !Ax.has(xx)
    }

    function Yx(xx) {
      var Hx;
      return (null === (Hx = Nx) || void 0 === Hx ? void 0 : Hx.name) === xx ? Nx.stepsDone : Ix
    }

    function Fx(xx, Hx) {
      if (! function(xx) {
          return Nx ? Nx.name === xx : "welcome" === xx
        }(xx) || !Wx(Hx) || Yx(xx).has(Hx)) return !1;
      if (Nx) return !0;
      const Ox = Dx[Hx];
      return Ox ? !ax()[Ox] || jx.has(Hx) : !ax()[ox[xx]]
    }

    function ux(xx) {
      var Hx;
      return null !== (Hx = zx(xx).find((Hx => Fx(xx, Hx)))) && void 0 !== Hx ? Hx : null
    }

    function dx(xx) {
      var Hx;
      Px(ox[xx]), (null === (Hx = Nx) || void 0 === Hx ? void 0 : Hx.name) === xx && (Nx = null)
    }

    function Gx(xx) {
      const Hx = (Nx ? [Nx.name] : ["welcome", "docsOverview"]).find((Hx => ux(Hx) === xx));
      if (!Hx) return;
      Yx(Hx).add(xx);
      const Ox = Dx[xx];
      Ox && (Px(Ox), Nx || jx.add(xx)), null === ux(Hx) && dx(Hx), Tx()
    }

    function bx(xx, Hx) {
      const Ox = zx(xx),
        rx = Yx(xx);
      for (let Kx = Ox.indexOf(Hx) - 1; Kx >= 0; Kx--)
        if (rx.has(Ox[Kx]) && Wx(Ox[Kx])) return Ox[Kx];
      return null
    }

    function Mx(xx, Hx) {
      return null !== bx(xx, Hx)
    }

    function Qx(xx, Hx) {
      const Ox = bx(xx, Hx);
      Ox && (Yx(xx).delete(Ox), Tx())
    }

    function mx(xx) {
      dx(xx), "welcome" === xx && zx("welcome").forEach((xx => {
        const Hx = Dx[xx];
        Hx && Px(Hx)
      })), Tx()
    }

    function sx(xx) {
      Nx = {
        name: xx,
        stepsDone: new Set
      }, Tx()
    }

    function nx() {
      (Nx || 0 !== Ix.size || 0 !== jx.size) && (Nx = null, Ix.clear(), jx.clear(), Tx())
    }

    function lx(xx, Hx) {
      const Ox = Hx ? xx : Xx === xx ? null : Xx;
      Ox !== Xx && (Xx = Ox, Tx())
    }

    function ex(xx, Hx) {
      Ax.has(xx) === Hx && (Hx ? Ax.delete(xx) : Ax.add(xx), Tx())
    }

    function px(xx) {
      return fx.add(xx), () => {
        fx.delete(xx)
      }
    }
  },
  40841: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      f: () => hx
    });
    const rx = new WeakMap;

    function Kx(xx) {
      let Hx = rx.get(xx);
      return Hx || (Hx = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, rx.set(xx, Hx)), Hx
    }

    function hx(xx, Hx) {
      const Ox = Kx(xx);
      Ox.hidden !== Hx && (Ox.hidden = Hx, xx.hidden = Hx)
    }

    function cx(xx, Hx, Ox) {
      const rx = Kx(xx);
      rx.x === Hx && rx.y === Ox || (rx.x = Hx, rx.y = Ox, xx.style.translate = `${Hx}vw ${Ox}vh`)
    }
  },
  40762: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => zx,
      E: () => Yx,
      F: () => Px,
      I: () => ax,
      K: () => ix,
      O: () => jx,
      Q: () => Ax,
      U: () => Kx,
      e: () => Dx,
      f: () => tx,
      j: () => Tx,
      m: () => Sx,
      p: () => Jx,
      r: () => cx,
      s: () => hx,
      v: () => Wx,
      x: () => Xx
    });
    var rx = Ox(10863);

    function Kx(xx) {
      return Math.floor(xx).toLocaleString("en-US")
    }
    const hx = 2e3,
      cx = .005,
      Jx = .001,
      tx = 2,
      Sx = "Fluid Tank",
      Dx = "Coolant Mixer",
      ox = 144;

    function ix(xx) {
      const Hx = xx.split("|")[0];
      return (0, rx.h)(Hx) ? Hx === rx.b ? "cryo" : "water" : null
    }
    const Xx = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Ix = 63;

    function jx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Ox = Hx ? function(xx, Hx, Ox) {
        const rx = Xx.findIndex((rx => {
          let [Kx, hx, cx] = rx;
          return Kx === xx && hx === Hx && cx === Ox
        }));
        return rx < 0 ? 0 : 1 << rx
      }(Hx[0], Hx[1], Hx[2]) : 0;
      return "maker" === xx ? {
        kind: xx,
        faces: Ox
      } : "user" === xx ? {
        kind: xx,
        faces: Ix & ~Ox
      } : {
        kind: xx,
        faces: Ix
      }
    }

    function Nx(xx) {
      return "pipe" === xx || "tank" === xx || "maker" === xx
    }

    function Ax(xx, Hx, Ox) {
      return 0 !== (xx.faces & 1 << Ox) && 0 !== (Hx.faces & 1 << (1 ^ Ox)) && (Nx(xx.kind) || Nx(Hx.kind))
    }
    const fx = (xx, Hx, Ox, rx) => ({
        input: xx,
        inputAmount: rx,
        output: Hx,
        outputAmount: Ox
      }),
      Tx = {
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
          recipes: [fx("Uranium Grit", "Uranium Pellet", 1, 12), fx("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [fx("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: ox,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function ax(xx, Hx) {
      return 1e3 * (null !== Hx && void 0 !== Hx ? Hx : 0) / xx.opMs
    }

    function Px(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ox = ax(Tx["Coolant Mixer"], ox) * Hx;
      return xx <= 0 ? 0 : Math.ceil(xx / Ox - 1e-9)
    }
    const zx = "baf2Water",
      Wx = "baf2waterclose",
      Yx = "baf2wateropen"
  },
  41932: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      e: () => ox
    });
    var rx = Ox(10785),
      Kx = Ox(10814),
      hx = Ox(10824);
    const cx = [0, 0, 0, 1, 1, 1],
      Jx = (0, Kx.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      tx = (0, Kx.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Sx = (0, Kx.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Dx = [0, 1, 2, 3].map((xx => (0, Kx.c)((0, Kx.k)([
        [3, 2, 0, 5, 7, 3]
      ], xx))));

    function ox(xx) {
      const {
        MN: Hx,
        model: Ox,
        blockModel: Kx,
        meta: ox
      } = rx.i[xx];
      return void 0 !== Hx ? Hx : "CentreCross" === Ox ? Jx : null !== Kx && void 0 !== Kx && Kx.startsWith("torch") ? ox.halfblockPlacement === hx.e.side ? Dx[ox.rot - 1] : ox.halfblockPlacement === hx.e.top ? Sx : tx : cx
    }
  },
  40753: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => mx,
      d: () => sx
    });
    var rx = Ox(10785),
      Kx = Ox(10818);
    const hx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var cx = Ox(10828),
      Jx = Ox(40553),
      tx = Ox(10824);
    const Sx = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Dx(xx) {
      let [Hx, Ox] = xx;
      return [-Ox, Hx]
    }

    function ox(xx, Hx) {
      return xx[0] === Hx[0] && xx[1] === Hx[1]
    }

    function ix(xx, Hx) {
      return xx[0] * Hx[0] + xx[1] * Hx[1] === 0
    }
    const Xx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Ix = Ox(10860);

    function jx(xx, Hx, Ox, rx, Kx) {
      return Hx < Ix.o || Hx >= Ix.o + Ix.q || Math.floor(xx / Ix.x) === Math.floor(rx / Ix.x) && Math.floor(Ox / Ix.x) === Math.floor(Kx / Ix.x)
    }
    const Nx = "Splitter",
      Ax = "Sorting Gate",
      fx = new Set(Ix.M),
      Tx = new Set([...Ix.M, "Belt Loader", "Fast Loader", Ax]),
      ax = new Set(Ix.t),
      Px = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function zx(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = rx.i[xx]) || void 0 === Ox ? void 0 : Ox.meta.rootName) && void 0 !== Hx ? Hx : ""
    }

    function Wx(xx) {
      return zx(xx) === Ix.h && (0, Ix.W)(rx.i[xx].name)
    }
    var Yx = Ox(10821),
      Fx = Ox(10844);
    const ux = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function dx(xx) {
      var Hx, Ox;
      const Kx = null === (Hx = rx.i[xx]) || void 0 === Hx ? void 0 : Hx.meta;
      return (null === Kx || void 0 === Kx ? void 0 : Kx.rootName) !== Fx.j ? null : {
        rot: null !== (Ox = Kx.rot) && void 0 !== Ox ? Ox : 1,
        half: (0, Fx.f)(Kx.rootName, Kx.metaStr)
      }
    }

    function Gx(xx, Hx, Ox, rx) {
      return dx(xx(Hx, Ox, rx))
    }

    function bx(xx, Hx, Ox, rx, Kx) {
      let {
        rot: hx,
        half: cx
      } = Kx;
      const [Jx, tx] = (0, Fx.i)(hx, cx), Sx = Gx(xx, Hx + Jx, Ox, rx + tx);
      return null !== Sx && Sx.rot === hx && Sx.half === Fx.n[cx]
    }
    var Mx = Ox(40757);
    const Qx = [new class {
      constructor() {
        this.reshapeOffsets = Xx
      }
      handles(xx) {
        var Hx;
        return "Stairs" === (null === (Hx = rx.i[xx]) || void 0 === Hx ? void 0 : Hx.model)
      }
      affects(xx) {
        return this.handles(xx)
      }
      shape(xx, Hx, Ox, Kx, hx) {
        const cx = this.stairsOf(hx),
          Jx = this.cornerAt(xx, Hx, Ox, Kx, cx),
          Sx = cx.half === tx.e.top ? "top" : "bot";
        return (0, rx.l)(`${rx.i[hx].meta.rootName}|meta|rot${cx.rot}|${Sx}${null===Jx?"":`|${Jx}`}`)
      }
      stairsOf(xx) {
        const {
          rot: Hx,
          halfblockPlacement: Ox
        } = rx.i[xx].meta;
        return {
          rot: Hx,
          half: Ox
        }
      }
      stairsAt(xx, Hx, Ox, rx) {
        const Kx = xx(Hx, Ox, rx);
        return this.handles(Kx) ? this.stairsOf(Kx) : null
      }
      cornerAt(xx, Hx, Ox, rx, Kx) {
        let {
          rot: hx,
          half: cx
        } = Kx;
        const Jx = Sx[hx],
          tx = Kx => {
            let [Jx, tx] = Kx;
            const Sx = this.stairsAt(xx, Hx + Jx, Ox, rx + tx);
            return null !== Sx && Sx.rot === hx && Sx.half === cx
          },
          Xx = this.stairsAt(xx, Hx + Jx[0], Ox, rx + Jx[1]);
        if (null !== Xx && Xx.half === cx) {
          const xx = Sx[Xx.rot];
          if (ix(Jx, xx) && !tx([-xx[0], -xx[1]])) return ox(xx, Dx(Jx)) ? "outerLeft" : "outerRight"
        }
        const Ix = this.stairsAt(xx, Hx - Jx[0], Ox, rx - Jx[1]);
        if (null !== Ix && Ix.half === cx) {
          const xx = Sx[Ix.rot];
          if (ix(Jx, xx) && !tx(xx)) return ox(xx, Dx(Jx)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = hx, this.rootIds = new Set(Kx.e.map((xx => (0, rx.l)(xx))))
      }
      handles(xx) {
        var Hx;
        const Ox = null === (Hx = rx.i[xx]) || void 0 === Hx ? void 0 : Hx.meta;
        return void 0 !== Ox && this.rootIds.has(Ox.rootId)
      }
      affects(xx) {
        return this.handles(xx)
      }
      placedBy(xx) {
        return rx.i[xx].meta.rootName === Kx.n ? null : Kx.n
      }
      shape(xx, Hx, Ox, hx, cx) {
        const {
          rootId: Jx,
          rootName: tx,
          rot: Sx
        } = rx.i[cx].meta;
        let Dx = 0;
        return Kx.v[Sx].forEach(((Kx, cx) => {
          var tx;
          let [ox, ix, Xx] = Kx;
          const Ix = null === (tx = rx.i[xx(Hx + ox, Ox + ix, hx + Xx)]) || void 0 === tx ? void 0 : tx.meta;
          (null === Ix || void 0 === Ix ? void 0 : Ix.rootId) === Jx && Ix.rot === Sx && (Dx |= 1 << cx)
        })), (0, rx.l)((0, Kx.d)(tx, Sx, Dx))
      }
    }, ...cx.c.map((xx => new Jx.d(xx))), new class {
      constructor() {
        this.reshapeOffsets = Px
      }
      handles(xx) {
        const Hx = zx(xx);
        return fx.has(Hx) || Hx === Ix.h
      }
      affects(xx) {
        const Hx = zx(xx);
        return Tx.has(Hx) || ax.has(Hx) || Hx === Nx || Hx === Ix.h || void 0 !== Ix.c[Hx]
      }
      shape(xx, Hx, Ox, Kx, hx, cx) {
        const {
          rootName: Jx,
          rot: tx
        } = rx.i[hx].meta;
        return Jx === Ix.h ? cx ? hx : function(xx, Hx, Ox, Kx, hx) {
          const [cx, Jx] = Ix.f[hx - 1];
          for (let tx = 1; tx <= Ix.I; tx++) {
            const [Sx, Dx] = [Hx - cx * tx, Kx - Jx * tx], ox = xx(Sx, Ox, Dx);
            if (zx(ox) === Ix.h && rx.i[ox].meta.rot === hx && jx(Hx, Ox, Kx, Sx, Dx)) return (0, rx.l)((0, Ix.bb)(hx, !Wx(ox)))
          }
          return (0, rx.l)((0, Ix.bb)(hx, !1))
        }(xx, Hx, Ox, Kx, tx) : (0, rx.l)((0, Ix.O)(Jx, tx, function(xx, Hx, Ox, Kx, hx) {
          const [cx, Jx] = Ix.f[hx - 1], tx = (hx, cx) => function(xx, Hx, Ox) {
            var Kx;
            const hx = null === (Kx = rx.i[xx]) || void 0 === Kx ? void 0 : Kx.meta;
            if (!hx) return !1;
            const cx = hx.rootName,
              Jx = Tx.has(cx) || Wx(xx);
            if (!Jx && !ax.has(cx) && cx !== Nx) return !1;
            const [tx, Sx] = Ix.f[hx.rot - 1];
            if (Jx && tx === -Hx && Sx === -Ox) return !0;
            if (ax.has(cx)) return tx === Hx && Sx === Ox;
            const Dx = rx.i[xx].name;
            return (cx === Nx ? (0, Ix.$)(Dx, tx, Sx) : cx === Ax ? [(0, Ix.P)(Dx, tx, Sx)] : []).some((xx => {
              let [rx, Kx] = xx;
              return rx === -Hx && Kx === -Ox
            }))
          }(xx(Hx + hx, Ox, Kx + cx), hx, cx), Sx = xx(Hx - cx, Ox, Kx - Jx), Dx = zx(Sx) === Nx && rx.i[Sx].meta.rot === hx, ox = 1 === Ix.c[zx(xx(Hx, Ox - 1, Kx))] || -1 === Ix.c[zx(xx(Hx, Ox + 1, Kx))];
          if (ox || Dx || tx(-cx, -Jx)) return null;
          const ix = tx(-Jx, cx),
            Xx = tx(Jx, -cx);
          if (ix === Xx) return null;
          return ix ? "turnLeft" : "turnRight"
        }(xx, Hx, Ox, Kx, tx)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ux, this.rootId = (0, rx.l)(Fx.j)
      }
      handles(xx) {
        var Hx;
        return (null === (Hx = rx.i[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootId) === this.rootId
      }
      affects(xx) {
        return this.handles(xx)
      }
      shape(xx, Hx, Ox, Kx, hx, cx) {
        const Jx = dx(hx);
        return (0, rx.l)((tx = Jx.rot, null !== (Sx = cx ? this.reshapedHalf(xx, Hx, Ox, Kx, Jx) : this.placedHalf(xx, Hx, Ox, Kx, Jx.rot)) ? (0, Fx.d)(Fx.j, tx, Sx) : 1 === tx ? Fx.j : `${Fx.j}|meta|rot${tx}`));
        var tx, Sx
      }
      placedHalf(xx, Hx, Ox, rx, Kx) {
        const [hx, cx] = Yx.e[Kx];
        for (const [Jx, tx] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Sx = Hx + tx * hx,
            Dx = rx + tx * cx,
            ox = Gx(xx, Sx, Ox, Dx);
          if (null !== ox && ox.rot === Kx && (null === ox.half || !bx(xx, Sx, Ox, Dx, ox))) return Jx
        }
        return null
      }
      reshapedHalf(xx, Hx, Ox, rx, Kx) {
        if (null !== Kx.half && bx(xx, Hx, Ox, rx, Kx)) return Kx.half;
        for (const hx of ["right", "left"]) {
          const [cx, Jx] = (0, Fx.i)(Kx.rot, hx), tx = Gx(xx, Hx + cx, Ox, rx + Jx);
          if (null !== tx && tx.rot === Kx.rot && tx.half === Fx.n[hx]) return hx
        }
        return null
      }
    }, new Mx.e];

    function mx(xx, Hx, Ox, rx, Kx) {
      let hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      for (const cx of Qx)
        if (cx.handles(Kx)) return cx.shape(xx, Hx, Ox, rx, Kx, hx);
      return Kx
    }

    function sx(xx) {
      for (const rx of Qx) {
        var Hx, Ox;
        if (rx.handles(xx)) return null !== (Hx = null === (Ox = rx.placedBy) || void 0 === Ox ? void 0 : Ox.call(rx, xx)) && void 0 !== Hx ? Hx : null
      }
      return null
    }
  },
  40757: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Fx,
      i: () => ax,
      k: () => Tx
    });
    var rx = Ox(10785),
      Kx = Ox(10806),
      hx = Ox(10863),
      cx = Ox(40762),
      Jx = Ox(10860);
    const tx = (0, cx.O)("pipe"),
      Sx = (0, cx.O)("tank"),
      Dx = (0, cx.O)("port"),
      ox = "Reactor Port";

    function ix(xx, Hx, Ox) {
      const rx = new Set([hx.f, hx.b, ox, ...Hx, ...Ox, ...xx ? [cx.m] : []]);
      return {
        makers: new Set(Hx),
        roots: rx
      }
    }
    const Xx = {
        water: ix(!0, ["Condenser"], ["Centrifuge", "Synthesizer", cx.e]),
        cryo: ix(!1, [cx.e], [])
      },
      Ix = new Set([...Xx.water.roots, ...Xx.cryo.roots]),
      jx = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Nx = Kx.h.map((xx => jx[xx])),
      Ax = Nx.map((xx => {
        let [Hx, Ox, rx] = xx;
        return cx.x.findIndex((xx => {
          let [Kx, hx, cx] = xx;
          return Kx === Hx && hx === Ox && cx === rx
        }))
      }));

    function fx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Ox = rx.i[xx],
        Kx = null === Ox || void 0 === Ox ? void 0 : Ox.meta.rootName,
        ix = Xx[Hx];
      if (!Kx || !ix.roots.has(Kx)) return null;
      if ((0, hx.h)(Kx)) return (0, cx.K)(Ox.name) === Hx ? tx : null;
      if (Kx === cx.m) return Sx;
      if (Kx === ox) return Ox.name.endsWith("|Water") ? Dx : null;
      const [Ix, jx] = Jx.f[(Ox.meta.rot || 1) - 1];
      return (0, cx.O)(ix.makers.has(Kx) ? "maker" : "user", [-Ix, 0, -jx])
    }

    function Tx(xx, Hx, Ox, Kx) {
      let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Jx
      } = Xx[hx];
      return Nx.some(((Sx, Dx) => {
        var ox, ix;
        let [Xx, Ix, jx] = Sx;
        const Nx = xx(Hx + Xx, Ox + Ix, Kx + jx),
          Tx = fx(Nx, hx);
        return null !== Tx && Jx.has(null !== (ox = null === (ix = rx.i[Nx]) || void 0 === ix ? void 0 : ix.meta.rootName) && void 0 !== ox ? ox : "") && !(0, cx.Q)(tx, Tx, Ax[Dx])
      }))
    }

    function ax(xx) {
      const Hx = rx.i[xx];
      return Hx ? (0, cx.K)(Hx.name) : null
    }
    let Px = null;

    function zx(xx) {
      if (!Px) {
        Px = new Map;
        for (const xx of ["water", "cryo"])
          for (let Hx = 0; Hx < 64; Hx++)
            for (const Ox of [!1, !0]) Px.set((0, hx.l)(xx, Hx, Ox), {
              kX: xx,
              mask: Hx,
              full: Ox
            })
      }
      return Px.get(xx)
    }
    const Wx = new Map(Array.from({
      length: hx.g + 1
    }, ((xx, Hx) => [(0, hx.m)(Hx), Hx])));

    function Yx(xx, Hx, Ox, Kx, hx, cx) {
      return Nx.some(((Jx, tx) => {
        var Sx, Dx, ox;
        let [ix, Xx, Ix] = Jx;
        if (0 === (cx >> tx & 1)) return !1;
        const jx = null !== (Sx = null === (Dx = rx.i[xx(Hx + ix, Ox + Xx, Kx + Ix)]) || void 0 === Dx ? void 0 : Dx.name) && void 0 !== Sx ? Sx : "",
          Nx = zx(jx);
        return Nx ? Nx.kX === hx && Nx.full : (null !== (ox = function(xx) {
          var Hx;
          return null !== (Hx = Wx.get(xx)) && void 0 !== Hx ? Hx : null
        }(jx)) && void 0 !== ox ? ox : 0) > 0
      }))
    }
    class Fx {
      constructor() {
        this.reshapeOffsets = Nx
      }
      handles(xx) {
        return null !== ax(xx)
      }
      affects(xx) {
        var Hx, Ox;
        return Ix.has(null !== (Hx = null === (Ox = rx.i[xx]) || void 0 === Ox ? void 0 : Ox.meta.rootName) && void 0 !== Hx ? Hx : "")
      }
      placedBy(xx) {
        var Hx;
        return (null === (Hx = rx.i[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) === hx.b ? hx.f : null
      }
      shape(xx, Hx, Ox, Kx, Jx, Sx) {
        var Dx, ox, ix;
        const Xx = null !== (Dx = null === (ox = rx.i[Jx]) || void 0 === ox ? void 0 : ox.name) && void 0 !== Dx ? Dx : "",
          Ix = Sx || Xx !== hx.f ? null !== (ix = (0, cx.K)(Xx)) && void 0 !== ix ? ix : "water" : function(xx, Hx, Ox, rx) {
            return Nx.some(((Kx, hx) => {
              let [Jx, Sx, Dx] = Kx;
              const ox = fx(xx(Hx + Jx, Ox + Sx, rx + Dx), "cryo");
              return null !== ox && "port" !== ox.kind && (0, cx.Q)(tx, ox, Ax[hx])
            })) ? "cryo" : "water"
          }(xx, Hx, Ox, Kx),
          jx = function(xx, Hx, Ox, rx) {
            let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              hx = 0;
            return Nx.forEach(((Jx, Sx) => {
              let [Dx, ox, ix] = Jx;
              const Xx = fx(xx(Hx + Dx, Ox + ox, rx + ix), Kx);
              Xx && (0, cx.Q)(tx, Xx, Ax[Sx]) && (hx |= 1 << Sx)
            })), hx
          }(xx, Hx, Ox, Kx, Ix),
          Tx = Sx ? function(xx) {
            var Hx;
            return !0 === (null === (Hx = zx(xx)) || void 0 === Hx ? void 0 : Hx.full)
          }(Xx) : Yx(xx, Hx, Ox, Kx, Ix, jx);
        return (0, rx.l)((0, hx.l)(Ix, jx, Tx))
      }
    }
  },
  39245: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return null === xx || null === Hx ? xx === Hx : xx[0] === Hx[0] && xx[1] === Hx[1] && xx[2] === Hx[2]
    }

    function Kx(xx) {
      return [xx[0] + .5, xx[1] + .5, xx[2] + .5]
    }
    Ox.d(Hx, {
      d: () => Kx,
      f: () => rx
    })
  },
  40520: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      f: () => hx
    });
    const rx = ["Chest", "Loot Chest", "Moonstone Chest"],
      Kx = [{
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

    function hx(xx) {
      return Kx.find((Hx => Hx.exactMatch ? xx === Hx.name : xx.includes(Hx.name)))
    }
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
  40913: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);