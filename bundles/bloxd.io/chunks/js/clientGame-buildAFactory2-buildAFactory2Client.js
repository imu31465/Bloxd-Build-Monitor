export const id = 11;
export const ids = [11];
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
  39178: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      f: () => hx
    });
    const rx = new Map;

    function Kx(xx) {
      var Hx;
      return null === xx ? null : null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : null
    }

    function hx(xx, Hx) {
      return rx.set(xx, Hx), () => {
        rx.get(xx) === Hx && rx.delete(xx)
      }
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);