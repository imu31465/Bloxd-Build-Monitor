export const id = 267;
export const ids = [267];
export const modules = {
  39437: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      g: () => rx,
      h: () => Kx
    });
    const rx = 1 / 2.2,
      Kx = 2.2;
    Math.sqrt(5);
    let hx = .001
  },
  39472: (xx, Hx, Ox) => {
    function rx(xx) {
      return parseInt(xx.toString().replace(/\W/g, ""))
    }

    function Kx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(xx - Hx) <= Ox
    }

    function hx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return xx < Hx - rx || xx > Ox + rx
    }

    function cx(xx, Hx) {
      return xx === Hx ? xx : Math.random() * (Hx - xx) + xx
    }

    function Jx(xx, Hx, Ox) {
      return xx + (Hx - xx) * Ox
    }

    function tx(xx, Hx, Ox) {
      let rx = Nx(Hx - xx, 360);
      return rx > 180 && (rx -= 360), xx + rx * ix(Ox)
    }

    function Sx(xx, Hx, Ox) {
      let rx;
      return rx = xx != Hx ? ix((Ox - xx) / (Hx - xx)) : 0, rx
    }

    function Dx(xx, Hx, Ox, rx, Kx) {
      const hx = Kx * Kx,
        cx = Kx * hx;
      return xx * (2 * cx - 3 * hx + 1) + Ox * (-2 * cx + 3 * hx) + Hx * (cx - 2 * hx + Kx) + rx * (cx - hx)
    }

    function ox(xx, Hx, Ox, rx, Kx) {
      const hx = Kx * Kx;
      return 6 * (hx - Kx) * xx + (3 * hx - 4 * Kx + 1) * Hx + 6 * (-hx + Kx) * Ox + (3 * hx - 2 * Kx) * rx
    }

    function ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(Ox, Math.max(Hx, xx))
    }

    function Xx(xx) {
      return xx -= 2 * Math.PI * Math.floor((xx + Math.PI) / (2 * Math.PI))
    }

    function Ix(xx) {
      const Hx = xx.toString(16);
      return xx <= 15 ? ("0" + Hx).toUpperCase() : Hx.toUpperCase()
    }

    function jx(xx) {
      if (Math.log2) return Math.floor(Math.log2(xx));
      if (xx < 0) return NaN;
      if (0 === xx) return -1 / 0;
      let Hx = 0;
      if (xx < 1) {
        for (; xx < 1;) Hx++, xx *= 2;
        Hx = -Hx
      } else if (xx > 1)
        for (; xx > 1;) Hx++, xx = Math.floor(xx / 2);
      return Hx
    }

    function Nx(xx, Hx) {
      return xx - Math.floor(xx / Hx) * Hx
    }

    function Ax(xx, Hx, Ox) {
      return (xx - Hx) / (Ox - Hx)
    }

    function fx(xx, Hx, Ox) {
      return xx * (Ox - Hx) + Hx
    }

    function Tx(xx, Hx) {
      let Ox = Nx(Hx - xx, 360);
      return Ox > 180 && (Ox -= 360), Ox
    }

    function ax(xx, Hx) {
      const Ox = Nx(xx, 2 * Hx);
      return Hx - Math.abs(Ox - Hx)
    }

    function Px(xx, Hx, Ox) {
      let rx = ix(Ox);
      return rx = -2 * rx * rx * rx + 3 * rx * rx, Hx * rx + xx * (1 - rx)
    }

    function zx(xx, Hx, Ox) {
      let rx;
      return rx = Math.abs(Hx - xx) <= Ox ? Hx : xx + Math.sign(Hx - xx) * Ox, rx
    }

    function Wx(xx, Hx, Ox) {
      const rx = Tx(xx, Hx);
      let Kx;
      return Kx = -Ox < rx && rx < Ox ? Hx : zx(xx, Hx = xx + rx, Ox), Kx
    }

    function Yx(xx, Hx, Ox) {
      return (xx - Hx) / (Ox - Hx)
    }

    function Fx(xx, Hx, Ox) {
      return (Ox - Hx) * xx + Hx
    }

    function ux(xx, Hx) {
      const Ox = xx % Hx;
      return 0 === Ox ? Hx : ux(Hx, Ox)
    }
    Ox.r(Hx), Ox.d(Hx, {
      Clamp: () => ix,
      DeltaAngle: () => Tx,
      Denormalize: () => fx,
      ExtractAsInt: () => rx,
      Hermite: () => Dx,
      Hermite1stDerivative: () => ox,
      HighestCommonFactor: () => ux,
      ILog2: () => jx,
      InverseLerp: () => Sx,
      Lerp: () => Jx,
      LerpAngle: () => tx,
      MoveTowards: () => zx,
      MoveTowardsAngle: () => Wx,
      Normalize: () => Ax,
      NormalizeRadians: () => Xx,
      OutsideRange: () => hx,
      PercentToRange: () => Fx,
      PingPong: () => ax,
      RandomRange: () => cx,
      RangeToPercent: () => Yx,
      Repeat: () => Nx,
      SmoothStep: () => Px,
      ToHex: () => Ix,
      WithinEpsilon: () => Kx
    })
  },
  39424: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      Matrix: () => rx.b,
      Quaternion: () => rx.f,
      RegisterMathVector: () => rx.i,
      TmpVectors: () => rx.j,
      Vector2: () => rx.m,
      hj: () => rx.n,
      Vector4: () => rx.o
    });
    var rx = Ox(39428);
    (0, rx.i)()
  },
  39444: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      const Ox = [];
      for (let rx = 0; rx < xx; ++rx) Ox.push(Hx());
      return Ox
    }

    function Kx(xx, Hx) {
      return rx(xx, Hx)
    }
    Ox.d(Hx, {
      b: () => rx,
      c: () => Kx,
      e: () => cx
    });
    const hx = ["push", "splice", "pop", "shift", "unshift"];

    function cx(xx, Hx) {
      const Ox = hx.map((Ox => function(xx, Hx, Ox) {
        const rx = xx[Hx];
        if ("function" !== typeof rx) return null;
        const Kx = function() {
          const rx = xx.length,
            hx = Kx.previous.apply(xx, arguments);
          return Ox(Hx, rx), hx
        };
        return rx.next = Kx, Kx.previous = rx, xx[Hx] = Kx, () => {
          const Ox = Kx.previous;
          if (!Ox) return;
          const rx = Kx.next;
          rx ? (Ox.next = rx, rx.previous = Ox) : (Ox.next = void 0, xx[Hx] = Ox), Kx.next = void 0, Kx.previous = void 0
        }
      }(xx, Ox, Hx)));
      return () => {
        for (const xx of Ox) xx?.()
      }
    }
  },
  39478: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      f: () => Kx
    });
    const rx = {};

    function Kx(xx, Hx) {
      rx[xx] = Hx
    }

    function hx(xx) {
      return rx[xx]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);