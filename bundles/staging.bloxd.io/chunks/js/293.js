export const id = 293;
export const ids = [293];
export const modules = {
  40670: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => Zx,
      i: () => Px
    });
    const Zx = 1 / 2.2,
      Px = 2.2;
    Math.sqrt(5);
    let Ux = .001
  },
  40700: (xx, px, gx) => {
    function Zx(xx) {
      return parseInt(xx.toString().replace(/\W/g, ""))
    }

    function Px(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(xx - px) <= gx
    }

    function Ux(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return xx < px - Zx || xx > gx + Zx
    }

    function bx(xx, px) {
      return xx === px ? xx : Math.random() * (px - xx) + xx
    }

    function Fx(xx, px, gx) {
      return xx + (px - xx) * gx
    }

    function fx(xx, px, gx) {
      let Zx = Ix(px - xx, 360);
      return Zx > 180 && (Zx -= 360), xx + Zx * ax(gx)
    }

    function zx(xx, px, gx) {
      let Zx;
      return Zx = xx != px ? ax((gx - xx) / (px - xx)) : 0, Zx
    }

    function kx(xx, px, gx, Zx, Px) {
      const Ux = Px * Px,
        bx = Px * Ux;
      return xx * (2 * bx - 3 * Ux + 1) + gx * (-2 * bx + 3 * Ux) + px * (bx - 2 * Ux + Px) + Zx * (bx - Ux)
    }

    function sx(xx, px, gx, Zx, Px) {
      const Ux = Px * Px;
      return 6 * (Ux - Px) * xx + (3 * Ux - 4 * Px + 1) * px + 6 * (-Ux + Px) * gx + (3 * Ux - 2 * Px) * Zx
    }

    function ax(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(gx, Math.max(px, xx))
    }

    function wx(xx) {
      return xx -= 2 * Math.PI * Math.floor((xx + Math.PI) / (2 * Math.PI))
    }

    function Nx(xx) {
      const px = xx.toString(16);
      return xx <= 15 ? ("0" + px).toUpperCase() : px.toUpperCase()
    }

    function lx(xx) {
      if (Math.log2) return Math.floor(Math.log2(xx));
      if (xx < 0) return NaN;
      if (0 === xx) return -1 / 0;
      let px = 0;
      if (xx < 1) {
        for (; xx < 1;) px++, xx *= 2;
        px = -px
      } else if (xx > 1)
        for (; xx > 1;) px++, xx = Math.floor(xx / 2);
      return px
    }

    function Ix(xx, px) {
      return xx - Math.floor(xx / px) * px
    }

    function cx(xx, px, gx) {
      return (xx - px) / (gx - px)
    }

    function vx(xx, px, gx) {
      return xx * (gx - px) + px
    }

    function dx(xx, px) {
      let gx = Ix(px - xx, 360);
      return gx > 180 && (gx -= 360), gx
    }

    function Yx(xx, px) {
      const gx = Ix(xx, 2 * px);
      return px - Math.abs(gx - px)
    }

    function qx(xx, px, gx) {
      let Zx = ax(gx);
      return Zx = -2 * Zx * Zx * Zx + 3 * Zx * Zx, px * Zx + xx * (1 - Zx)
    }

    function hx(xx, px, gx) {
      let Zx;
      return Zx = Math.abs(px - xx) <= gx ? px : xx + Math.sign(px - xx) * gx, Zx
    }

    function nx(xx, px, gx) {
      const Zx = dx(xx, px);
      let Px;
      return Px = -gx < Zx && Zx < gx ? px : hx(xx, px = xx + Zx, gx), Px
    }

    function ox(xx, px, gx) {
      return (xx - px) / (gx - px)
    }

    function Lx(xx, px, gx) {
      return (gx - px) * xx + px
    }

    function Tx(xx, px) {
      const gx = xx % px;
      return 0 === gx ? px : Tx(px, gx)
    }
    gx.r(px), gx.d(px, {
      Clamp: () => ax,
      DeltaAngle: () => dx,
      Denormalize: () => vx,
      ExtractAsInt: () => Zx,
      Hermite: () => kx,
      Hermite1stDerivative: () => sx,
      HighestCommonFactor: () => Tx,
      ILog2: () => lx,
      InverseLerp: () => zx,
      Lerp: () => Fx,
      LerpAngle: () => fx,
      MoveTowards: () => hx,
      MoveTowardsAngle: () => nx,
      Normalize: () => cx,
      NormalizeRadians: () => wx,
      OutsideRange: () => Ux,
      PercentToRange: () => Lx,
      PingPong: () => Yx,
      RandomRange: () => bx,
      RangeToPercent: () => ox,
      Repeat: () => Ix,
      SmoothStep: () => qx,
      ToHex: () => Nx,
      WithinEpsilon: () => Px
    })
  },
  40660: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      Matrix: () => Zx.b,
      Quaternion: () => Zx.d,
      RegisterMathVector: () => Zx.g,
      TmpVectors: () => Zx.i,
      Vector2: () => Zx.m,
      rN: () => Zx.o,
      Vector4: () => Zx.s
    });
    var Zx = gx(40666);
    (0, Zx.g)()
  },
  40677: (xx, px, gx) => {
    function Zx(xx, px) {
      const gx = [];
      for (let Zx = 0; Zx < xx; ++Zx) gx.push(px());
      return gx
    }

    function Px(xx, px) {
      return Zx(xx, px)
    }
    gx.d(px, {
      d: () => Zx,
      f: () => Px,
      g: () => bx
    });
    const Ux = ["push", "splice", "pop", "shift", "unshift"];

    function bx(xx, px) {
      const gx = Ux.map((gx => function(xx, px, gx) {
        const Zx = xx[px];
        if ("function" !== typeof Zx) return null;
        const Px = function() {
          const Zx = xx.length,
            Ux = Px.previous.apply(xx, arguments);
          return gx(px, Zx), Ux
        };
        return Zx.next = Px, Px.previous = Zx, xx[px] = Px, () => {
          const gx = Px.previous;
          if (!gx) return;
          const Zx = Px.next;
          Zx ? (gx.next = Zx, Zx.previous = gx) : (gx.next = void 0, xx[px] = gx), Px.next = void 0, Px.previous = void 0
        }
      }(xx, gx, px)));
      return () => {
        for (const xx of gx) xx?.()
      }
    }
  },
  40711: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => Px
    });
    const Zx = {};

    function Px(xx, px) {
      Zx[xx] = px
    }

    function Ux(xx) {
      return Zx[xx]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);