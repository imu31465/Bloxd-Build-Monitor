export const id = 323;
export const ids = [323];
export const modules = {
  43457: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => px,
      f: () => Kx,
      j: () => cx,
      k: () => rx,
      o: () => Bx,
      r: () => ox,
      s: () => fx
    });
    const Kx = 1.001,
      rx = .501,
      vx = .025,
      Bx = .75,
      ox = .375,
      fx = 1 - (1 - Bx) / (1 - ox);
    const cx = .08,
      Tx = 4;

    function px() {
      const xx = rx,
        Ex = vx,
        Hx = xx - Ex / 2,
        Kx = (2 * xx - 2 * Ex) / (2 * Tx - 1),
        Bx = [];
      for (const rx of [-Hx, Hx])
        for (const vx of [-Hx, Hx])
          for (let Hx = 0; Hx < Tx; Hx++) {
            const ox = -xx + Ex + Kx * (2 * Hx + .5);
            Bx.push([Kx, Ex, Ex, ox, rx, vx]), Bx.push([Ex, Kx, Ex, rx, ox, vx]), Bx.push([Ex, Ex, Kx, rx, vx, ox])
          }
      for (const rx of [-Hx, Hx])
        for (const xx of [-Hx, Hx])
          for (const Kx of [-Hx, Hx]) Bx.push([Ex, Ex, Ex, rx, xx, Kx]);
      return Bx
    }
  },
  43500: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => ux,
      E: () => hx,
      H: () => jx,
      L: () => Sx,
      P: () => rx,
      b: () => Tx,
      c: () => fx,
      f: () => Gx,
      i: () => cx,
      j: () => ox,
      k: () => Bx,
      n: () => vx,
      q: () => Px,
      r: () => Rx,
      v: () => tx,
      w: () => ax
    });
    var Kx = Hx(12141);

    function rx(xx) {
      return Math.floor(xx).toLocaleString("en-US")
    }
    const vx = 2e3,
      Bx = .005,
      ox = .001,
      fx = 2,
      cx = "Fluid Tank",
      Tx = "Coolant Mixer",
      px = 144;

    function hx(xx) {
      const Ex = xx.split("|")[0];
      return (0, Kx.j)(Ex) ? Ex === Kx.c ? "cryo" : "water" : null
    }
    const Px = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Zx = 63;

    function jx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Hx = Ex ? function(xx, Ex, Hx) {
        const Kx = Px.findIndex((Kx => {
          let [rx, vx, Bx] = Kx;
          return rx === xx && vx === Ex && Bx === Hx
        }));
        return Kx < 0 ? 0 : 1 << Kx
      }(Ex[0], Ex[1], Ex[2]) : 0;
      return "maker" === xx ? {
        kind: xx,
        faces: Hx
      } : "user" === xx ? {
        kind: xx,
        faces: Zx & ~Hx
      } : {
        kind: xx,
        faces: Zx
      }
    }

    function Yx(xx) {
      return "pipe" === xx || "tank" === xx || "maker" === xx
    }

    function Sx(xx, Ex, Hx) {
      return 0 !== (xx.faces & 1 << Hx) && 0 !== (Ex.faces & 1 << (1 ^ Hx)) && (Yx(xx.kind) || Yx(Ex.kind))
    }
    const dx = (xx, Ex, Hx, Kx) => ({
        input: xx,
        inputAmount: Kx,
        output: Ex,
        outputAmount: Hx
      }),
      Gx = {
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
          recipes: [dx("Uranium Grit", "Uranium Pellet", 1, 12), dx("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [dx("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: px,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function ux(xx, Ex) {
      return 1e3 * (null !== Ex && void 0 !== Ex ? Ex : 0) / xx.opMs
    }

    function ax(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Hx = ux(Gx["Coolant Mixer"], px) * Ex;
      return xx <= 0 ? 0 : Math.ceil(xx / Hx - 1e-9)
    }
    const Rx = "baf2Water",
      tx = "baf2WaterRequest"
  },
  43483: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Vx,
      f: () => Ix
    });
    var Kx = Hx(12047),
      rx = Hx(12090);
    const vx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Bx = Hx(12104),
      ox = Hx(43313),
      fx = Hx(12101);
    const cx = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Tx(xx) {
      let [Ex, Hx] = xx;
      return [-Hx, Ex]
    }

    function px(xx, Ex) {
      return xx[0] === Ex[0] && xx[1] === Ex[1]
    }

    function hx(xx, Ex) {
      return xx[0] * Ex[0] + xx[1] * Ex[1] === 0
    }
    const Px = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Zx = Hx(12133);

    function jx(xx, Ex, Hx, Kx, rx) {
      return Ex < Zx.q || Ex >= Zx.q + Zx.s || Math.floor(xx / Zx.z) === Math.floor(Kx / Zx.z) && Math.floor(Hx / Zx.z) === Math.floor(rx / Zx.z)
    }
    const Yx = "Splitter",
      Sx = "Sorting Gate",
      dx = new Set(Zx.L),
      Gx = new Set([...Zx.L, "Belt Loader", "Fast Loader", Sx]),
      ux = new Set(Zx.w),
      ax = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Rx(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : ""
    }

    function tx(xx) {
      return Rx(xx) === Zx.h && (0, Zx.U)(Kx.h[xx].name)
    }
    var Ax = Hx(12099),
      bx = Hx(12117);
    const Qx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function nx(xx) {
      var Ex, Hx;
      const rx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta;
      return (null === rx || void 0 === rx ? void 0 : rx.rootName) !== bx.o ? null : {
        rot: null !== (Hx = rx.rot) && void 0 !== Hx ? Hx : 1,
        half: (0, bx.e)(rx.rootName, rx.metaStr)
      }
    }

    function wx(xx, Ex, Hx, Kx) {
      return nx(xx(Ex, Hx, Kx))
    }

    function Dx(xx, Ex) {
      return null !== Ex ? (0, bx.b)(bx.o, xx, Ex) : 1 === xx ? bx.o : `${bx.o}|meta|rot${xx}`
    }

    function Fx(xx, Ex, Hx, Kx, rx) {
      let {
        rot: vx,
        half: Bx
      } = rx;
      const [ox, fx] = (0, bx.k)(vx, Bx), cx = wx(xx, Ex + ox, Hx, Kx + fx);
      return null !== cx && cx.rot === vx && cx.half === bx.p[Bx]
    }
    var Xx = Hx(12166);
    var qx = Hx(43492);
    const gx = [new class {
      constructor() {
        this.reshapeOffsets = Px
      }
      handles(xx) {
        var Ex;
        return "Stairs" === (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.model)
      }
      affects(xx) {
        return this.handles(xx)
      }
      shape(xx, Ex, Hx, rx, vx) {
        const Bx = this.stairsOf(vx),
          ox = this.cornerAt(xx, Ex, Hx, rx, Bx),
          cx = Bx.half === fx.e.top ? "top" : "bot";
        return (0, Kx.l)(`${Kx.h[vx].meta.rootName}|meta|rot${Bx.rot}|${cx}${null===ox?"":`|${ox}`}`)
      }
      stairsOf(xx) {
        const {
          rot: Ex,
          halfblockPlacement: Hx
        } = Kx.h[xx].meta;
        return {
          rot: Ex,
          half: Hx
        }
      }
      stairsAt(xx, Ex, Hx, Kx) {
        const rx = xx(Ex, Hx, Kx);
        return this.handles(rx) ? this.stairsOf(rx) : null
      }
      cornerAt(xx, Ex, Hx, Kx, rx) {
        let {
          rot: vx,
          half: Bx
        } = rx;
        const ox = cx[vx],
          fx = rx => {
            let [ox, fx] = rx;
            const cx = this.stairsAt(xx, Ex + ox, Hx, Kx + fx);
            return null !== cx && cx.rot === vx && cx.half === Bx
          },
          Px = this.stairsAt(xx, Ex + ox[0], Hx, Kx + ox[1]);
        if (null !== Px && Px.half === Bx) {
          const xx = cx[Px.rot];
          if (hx(ox, xx) && !fx([-xx[0], -xx[1]])) return px(xx, Tx(ox)) ? "outerLeft" : "outerRight"
        }
        const Zx = this.stairsAt(xx, Ex - ox[0], Hx, Kx - ox[1]);
        if (null !== Zx && Zx.half === Bx) {
          const xx = cx[Zx.rot];
          if (hx(ox, xx) && !fx(xx)) return px(xx, Tx(ox)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = vx, this.rootIds = new Set(rx.h.map((xx => (0, Kx.l)(xx))))
      }
      handles(xx) {
        var Ex;
        const Hx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta;
        return void 0 !== Hx && this.rootIds.has(Hx.rootId)
      }
      affects(xx) {
        return this.handles(xx)
      }
      placedBy(xx) {
        return Kx.h[xx].meta.rootName === rx.n ? null : rx.n
      }
      shape(xx, Ex, Hx, vx, Bx) {
        const {
          rootId: ox,
          rootName: fx,
          rot: cx
        } = Kx.h[Bx].meta;
        let Tx = 0;
        return rx.v[cx].forEach(((rx, Bx) => {
          var fx;
          let [px, hx, Px] = rx;
          const Zx = null === (fx = Kx.h[xx(Ex + px, Hx + hx, vx + Px)]) || void 0 === fx ? void 0 : fx.meta;
          (null === Zx || void 0 === Zx ? void 0 : Zx.rootId) === ox && Zx.rot === cx && (Tx |= 1 << Bx)
        })), (0, Kx.l)((0, rx.f)(fx, cx, Tx))
      }
    }, ...Bx.b.map((xx => new ox.b(xx))), new class {
      constructor() {
        this.reshapeOffsets = ax
      }
      handles(xx) {
        const Ex = Rx(xx);
        return dx.has(Ex) || Ex === Zx.h
      }
      affects(xx) {
        const Ex = Rx(xx);
        return Gx.has(Ex) || ux.has(Ex) || Ex === Yx || Ex === Zx.h || void 0 !== Zx.c[Ex]
      }
      shape(xx, Ex, Hx, rx, vx, Bx) {
        const {
          rootName: ox,
          rot: fx
        } = Kx.h[vx].meta;
        return ox === Zx.h ? Bx ? vx : function(xx, Ex, Hx, rx, vx) {
          const [Bx, ox] = Zx.f[vx - 1];
          for (let fx = 1; fx <= Zx.H; fx++) {
            const [cx, Tx] = [Ex - Bx * fx, rx - ox * fx], px = xx(cx, Hx, Tx);
            if (Rx(px) === Zx.h && Kx.h[px].meta.rot === vx && jx(Ex, Hx, rx, cx, Tx)) return (0, Kx.l)((0, Zx.$)(vx, !tx(px)))
          }
          return (0, Kx.l)((0, Zx.$)(vx, !1))
        }(xx, Ex, Hx, rx, fx) : (0, Kx.l)((0, Zx.O)(ox, fx, function(xx, Ex, Hx, rx, vx) {
          const [Bx, ox] = Zx.f[vx - 1], fx = (vx, Bx) => function(xx, Ex, Hx) {
            var rx;
            const vx = null === (rx = Kx.h[xx]) || void 0 === rx ? void 0 : rx.meta;
            if (!vx) return !1;
            const Bx = vx.rootName,
              ox = Gx.has(Bx) || tx(xx);
            if (!ox && !ux.has(Bx) && Bx !== Yx) return !1;
            const [fx, cx] = Zx.f[vx.rot - 1];
            if (ox && fx === -Ex && cx === -Hx) return !0;
            if (ux.has(Bx)) return fx === Ex && cx === Hx;
            const Tx = Kx.h[xx].name;
            return (Bx === Yx ? (0, Zx.Y)(Tx, fx, cx) : Bx === Sx ? [(0, Zx.P)(Tx, fx, cx)] : []).some((xx => {
              let [Kx, rx] = xx;
              return Kx === -Ex && rx === -Hx
            }))
          }(xx(Ex + vx, Hx, rx + Bx), vx, Bx), cx = xx(Ex - Bx, Hx, rx - ox), Tx = Rx(cx) === Yx && Kx.h[cx].meta.rot === vx, px = 1 === Zx.c[Rx(xx(Ex, Hx - 1, rx))] || -1 === Zx.c[Rx(xx(Ex, Hx + 1, rx))];
          if (px || Tx || fx(-Bx, -ox)) return null;
          const hx = fx(-ox, Bx),
            Px = fx(ox, -Bx);
          if (hx === Px) return null;
          return hx ? "turnLeft" : "turnRight"
        }(xx, Ex, Hx, rx, fx)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Qx, this.rootId = (0, Kx.l)(bx.o)
      }
      handles(xx) {
        var Ex;
        return (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootId) === this.rootId
      }
      affects(xx) {
        return this.handles(xx)
      }
      shape(xx, Ex, Hx, rx, vx, Bx, ox) {
        const fx = nx(vx);
        return Bx ? (0, Kx.l)(Dx(fx.rot, this.reshapedHalf(xx, Ex, Hx, rx, fx))) : (0, Kx.l)(Dx(fx.rot, ox ? null : this.placedHalf(xx, Ex, Hx, rx, fx.rot)))
      }
      placedHalf(xx, Ex, Hx, Kx, rx) {
        const [vx, Bx] = Ax.b[rx];
        for (const [ox, fx] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const cx = Ex + fx * vx,
            Tx = Kx + fx * Bx,
            px = wx(xx, cx, Hx, Tx);
          if (null !== px && px.rot === rx && (null === px.half || !Fx(xx, cx, Hx, Tx, px))) return ox
        }
        return null
      }
      reshapedHalf(xx, Ex, Hx, Kx, rx) {
        if (null !== rx.half && Fx(xx, Ex, Hx, Kx, rx)) return rx.half;
        for (const vx of ["right", "left"]) {
          const [Bx, ox] = (0, bx.k)(rx.rot, vx), fx = wx(xx, Ex + Bx, Hx, Kx + ox);
          if (null !== fx && fx.rot === rx.rot && fx.half === bx.p[vx]) return vx
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(xx) {
        var Ex;
        const Hx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootId;
        return void 0 !== Hx && !0 === Kx.h[Hx].connectedTexture
      }
      affects() {
        return !1
      }
      shape(xx, Ex, Hx, rx, vx, Bx, ox) {
        if (Bx) return vx;
        const {
          rootId: fx,
          rootName: cx
        } = Kx.h[vx].meta;
        return ox ? (0, Kx.l)((0, Xx.e)(cx)) : fx
      }
    }, new qx.d];

    function Vx(xx, Ex, Hx, Kx, rx) {
      let vx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const ox of gx)
        if (ox.handles(rx)) return ox.shape(xx, Ex, Hx, Kx, rx, vx, Bx);
      return rx
    }

    function Ix(xx) {
      for (const Kx of gx) {
        var Ex, Hx;
        if (Kx.handles(xx)) return null !== (Ex = null === (Hx = Kx.placedBy) || void 0 === Hx ? void 0 : Hx.call(Kx, xx)) && void 0 !== Ex ? Ex : null
      }
      return null
    }
  },
  43492: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => bx,
      g: () => ux,
      k: () => Gx
    });
    var Kx = Hx(12047),
      rx = Hx(12073),
      vx = Hx(12141),
      Bx = Hx(43500),
      ox = Hx(12133);
    const fx = (0, Bx.H)("pipe"),
      cx = (0, Bx.H)("tank"),
      Tx = (0, Bx.H)("port"),
      px = "Reactor Port";

    function hx(xx, Ex, Hx) {
      const Kx = new Set([vx.e, vx.c, px, ...Ex, ...Hx, ...xx ? [Bx.i] : []]);
      return {
        makers: new Set(Ex),
        roots: Kx
      }
    }
    const Px = {
        water: hx(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Bx.b]),
        cryo: hx(!1, [Bx.b], [])
      },
      Zx = new Set([...Px.water.roots, ...Px.cryo.roots]),
      jx = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Yx = rx.e.map((xx => jx[xx])),
      Sx = Yx.map((xx => {
        let [Ex, Hx, Kx] = xx;
        return Bx.q.findIndex((xx => {
          let [rx, vx, Bx] = xx;
          return rx === Ex && vx === Hx && Bx === Kx
        }))
      }));

    function dx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Hx = Kx.h[xx],
        rx = null === Hx || void 0 === Hx ? void 0 : Hx.meta.rootName,
        hx = Px[Ex];
      if (!rx || !hx.roots.has(rx)) return null;
      if ((0, vx.j)(rx)) return (0, Bx.E)(Hx.name) === Ex ? fx : null;
      if (rx === Bx.i) return cx;
      if (rx === px) return Hx.name.endsWith("|Water") ? Tx : null;
      const [Zx, jx] = ox.f[(Hx.meta.rot || 1) - 1];
      return (0, Bx.H)(hx.makers.has(rx) ? "maker" : "user", [-Zx, 0, -jx])
    }

    function Gx(xx, Ex, Hx, rx) {
      let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: ox
      } = Px[vx];
      return Yx.some(((cx, Tx) => {
        var px, hx;
        let [Px, Zx, jx] = cx;
        const Yx = xx(Ex + Px, Hx + Zx, rx + jx),
          Gx = dx(Yx, vx);
        return null !== Gx && ox.has(null !== (px = null === (hx = Kx.h[Yx]) || void 0 === hx ? void 0 : hx.meta.rootName) && void 0 !== px ? px : "") && !(0, Bx.L)(fx, Gx, Sx[Tx])
      }))
    }

    function ux(xx) {
      const Ex = Kx.h[xx];
      return Ex ? (0, Bx.E)(Ex.name) : null
    }
    let ax = null;

    function Rx(xx) {
      if (!ax) {
        ax = new Map;
        for (const xx of ["water", "cryo"])
          for (let Ex = 0; Ex < 64; Ex++)
            for (const Hx of [!1, !0]) ax.set((0, vx.m)(xx, Ex, Hx), {
              Th: xx,
              mask: Ex,
              full: Hx
            })
      }
      return ax.get(xx)
    }
    const tx = new Map(Array.from({
      length: vx.i + 1
    }, ((xx, Ex) => [(0, vx.n)(Ex), Ex])));

    function Ax(xx, Ex, Hx, rx, vx, Bx) {
      return Yx.some(((ox, fx) => {
        var cx, Tx, px;
        let [hx, Px, Zx] = ox;
        if (0 === (Bx >> fx & 1)) return !1;
        const jx = null !== (cx = null === (Tx = Kx.h[xx(Ex + hx, Hx + Px, rx + Zx)]) || void 0 === Tx ? void 0 : Tx.name) && void 0 !== cx ? cx : "",
          Yx = Rx(jx);
        return Yx ? Yx.Th === vx && Yx.full : (null !== (px = function(xx) {
          var Ex;
          return null !== (Ex = tx.get(xx)) && void 0 !== Ex ? Ex : null
        }(jx)) && void 0 !== px ? px : 0) > 0
      }))
    }
    class bx {
      constructor() {
        this.reshapeOffsets = Yx
      }
      handles(xx) {
        return null !== ux(xx)
      }
      affects(xx) {
        var Ex, Hx;
        return Zx.has(null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : "")
      }
      placedBy(xx) {
        var Ex;
        return (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootName) === vx.c ? vx.e : null
      }
      shape(xx, Ex, Hx, rx, ox, cx) {
        var Tx, px, hx;
        const Px = null !== (Tx = null === (px = Kx.h[ox]) || void 0 === px ? void 0 : px.name) && void 0 !== Tx ? Tx : "",
          Zx = cx || Px !== vx.e ? null !== (hx = (0, Bx.E)(Px)) && void 0 !== hx ? hx : "water" : function(xx, Ex, Hx, Kx) {
            return Yx.some(((rx, vx) => {
              let [ox, cx, Tx] = rx;
              const px = dx(xx(Ex + ox, Hx + cx, Kx + Tx), "cryo");
              return null !== px && "port" !== px.kind && (0, Bx.L)(fx, px, Sx[vx])
            })) ? "cryo" : "water"
          }(xx, Ex, Hx, rx),
          jx = function(xx, Ex, Hx, Kx) {
            let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              vx = 0;
            return Yx.forEach(((ox, cx) => {
              let [Tx, px, hx] = ox;
              const Px = dx(xx(Ex + Tx, Hx + px, Kx + hx), rx);
              Px && (0, Bx.L)(fx, Px, Sx[cx]) && (vx |= 1 << cx)
            })), vx
          }(xx, Ex, Hx, rx, Zx),
          Gx = cx ? function(xx) {
            var Ex;
            return !0 === (null === (Ex = Rx(xx)) || void 0 === Ex ? void 0 : Ex.full)
          }(Px) : Ax(xx, Ex, Hx, rx, Zx, jx);
        return (0, Kx.l)((0, vx.m)(Zx, jx, Gx))
      }
    }
  },
  43255: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx,
      e: () => vx
    });
    const Kx = ["Chest", "Loot Chest", "Moonstone Chest"],
      rx = [{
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

    function vx(xx) {
      return rx.find((Ex => Ex.exactMatch ? xx === Ex.name : xx.includes(Ex.name)))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);