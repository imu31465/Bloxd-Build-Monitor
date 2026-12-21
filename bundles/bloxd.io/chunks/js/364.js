export const id = 364;
export const ids = [364];
export const modules = {
  45514: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak,
      h: () => rk,
      k: () => yk,
      m: () => Yk,
      n: () => wk,
      p: () => Tk,
      s: () => ck
    });
    const rk = 1.001,
      Yk = .501,
      Qk = .025,
      wk = .75,
      Tk = .375,
      ck = 1 - (1 - wk) / (1 - Tk);
    const yk = .08,
      Uk = 4;

    function Ak() {
      const kk = Yk,
        Rk = Qk,
        jk = kk - Rk / 2,
        rk = (2 * kk - 2 * Rk) / (2 * Uk - 1),
        wk = [];
      for (const Yk of [-jk, jk])
        for (const Qk of [-jk, jk])
          for (let jk = 0; jk < Uk; jk++) {
            const Tk = -kk + Rk + rk * (2 * jk + .5);
            wk.push([rk, Rk, Rk, Tk, Yk, Qk]), wk.push([Rk, rk, Rk, Yk, Tk, Qk]), wk.push([Rk, Rk, rk, Yk, Qk, Tk])
          }
      for (const Yk of [-jk, jk])
        for (const kk of [-jk, jk])
          for (const rk of [-jk, jk]) wk.push([Rk, Rk, Rk, Yk, kk, rk]);
      return wk
    }
  },
  45557: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => dk,
      G: () => Ck,
      H: () => Lk,
      L: () => bk,
      N: () => Yk,
      d: () => Uk,
      f: () => ck,
      i: () => Ik,
      j: () => yk,
      n: () => Tk,
      p: () => wk,
      q: () => Qk,
      r: () => Ek,
      u: () => Sk,
      y: () => qk,
      z: () => lk
    });
    var rk = jk(9755);

    function Yk(kk) {
      return Math.floor(kk).toLocaleString("en-US")
    }
    const Qk = 2e3,
      wk = .005,
      Tk = .001,
      ck = 2,
      yk = "Fluid Tank",
      Uk = "Coolant Mixer",
      Ak = 144;

    function Ck(kk) {
      const Rk = kk.split("|")[0];
      return (0, rk.i)(Rk) ? Rk === rk.b ? "cryo" : "water" : null
    }
    const Ek = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Gk = 63;

    function Lk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const jk = Rk ? function(kk, Rk, jk) {
        const rk = Ek.findIndex((rk => {
          let [Yk, Qk, wk] = rk;
          return Yk === kk && Qk === Rk && wk === jk
        }));
        return rk < 0 ? 0 : 1 << rk
      }(Rk[0], Rk[1], Rk[2]) : 0;
      return "maker" === kk ? {
        kind: kk,
        faces: jk
      } : "user" === kk ? {
        kind: kk,
        faces: Gk & ~jk
      } : {
        kind: kk,
        faces: Gk
      }
    }

    function Dk(kk) {
      return "pipe" === kk || "tank" === kk || "maker" === kk
    }

    function bk(kk, Rk, jk) {
      return 0 !== (kk.faces & 1 << jk) && 0 !== (Rk.faces & 1 << (1 ^ jk)) && (Dk(kk.kind) || Dk(Rk.kind))
    }
    const Bk = (kk, Rk, jk, rk) => ({
        input: kk,
        inputAmount: rk,
        output: Rk,
        outputAmount: jk
      }),
      Ik = {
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
          recipes: [Bk("Uranium Grit", "Uranium Pellet", 1, 12), Bk("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Bk("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Ak,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function dk(kk, Rk) {
      return 1e3 * (null !== Rk && void 0 !== Rk ? Rk : 0) / kk.opMs
    }

    function lk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const jk = dk(Ik["Coolant Mixer"], Ak) * Rk;
      return kk <= 0 ? 0 : Math.ceil(kk / jk - 1e-9)
    }
    const Sk = "baf2Water",
      qk = "baf2WaterRequest"
  },
  45546: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => vk,
      f: () => fk
    });
    var rk = jk(9674),
      Yk = jk(9708);
    const Qk = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var wk = jk(9722),
      Tk = jk(45397),
      ck = jk(9713);
    const yk = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Uk(kk) {
      let [Rk, jk] = kk;
      return [-jk, Rk]
    }

    function Ak(kk, Rk) {
      return kk[0] === Rk[0] && kk[1] === Rk[1]
    }

    function Ck(kk, Rk) {
      return kk[0] * Rk[0] + kk[1] * Rk[1] === 0
    }
    const Ek = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Gk = jk(9749);

    function Lk(kk, Rk, jk, rk, Yk) {
      return Rk < Gk.q || Rk >= Gk.q + Gk.r || Math.floor(kk / Gk.t) === Math.floor(rk / Gk.t) && Math.floor(jk / Gk.t) === Math.floor(Yk / Gk.t)
    }
    const Dk = "Splitter",
      bk = "Sorting Gate",
      Bk = new Set(Gk.G),
      Ik = new Set([...Gk.G, "Belt Loader", "Fast Loader", bk]),
      dk = new Set(Gk.s),
      lk = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Sk(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = rk.h[kk]) || void 0 === jk ? void 0 : jk.meta.rootName) && void 0 !== Rk ? Rk : ""
    }

    function qk(kk) {
      return Sk(kk) === Gk.j && (0, Gk.O)(rk.h[kk].name)
    }
    var nk = jk(9711),
      Kk = jk(9730);
    const ak = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function pk(kk) {
      var Rk, jk;
      const Yk = null === (Rk = rk.h[kk]) || void 0 === Rk ? void 0 : Rk.meta;
      return (null === Yk || void 0 === Yk ? void 0 : Yk.rootName) !== Kk.s ? null : {
        rot: null !== (jk = Yk.rot) && void 0 !== jk ? jk : 1,
        half: (0, Kk.i)(Yk.rootName, Yk.metaStr)
      }
    }

    function zk(kk, Rk, jk, rk) {
      return pk(kk(Rk, jk, rk))
    }

    function Fk(kk, Rk) {
      return null !== Rk ? (0, Kk.e)(Kk.s, kk, Rk) : 1 === kk ? Kk.s : `${Kk.s}|meta|rot${kk}`
    }

    function Hk(kk, Rk, jk, rk, Yk) {
      let {
        rot: Qk,
        half: wk
      } = Yk;
      const [Tk, ck] = (0, Kk.q)(Qk, wk), yk = zk(kk, Rk + Tk, jk, rk + ck);
      return null !== yk && yk.rot === Qk && yk.half === Kk.u[wk]
    }
    var Zk = jk(9778);
    var tk = jk(45552),
      Xk = jk(6242);

    function xk(kk) {
      const Rk = rk.h[kk];
      if (void 0 === Rk || 0 === kk) return null;
      const {
        rootName: jk,
        rot: Yk,
        open: Qk,
        metaStr: wk
      } = Rk.meta;
      return "door" !== rk.h[jk].model || jk.startsWith("_") || null === Yk || null === Qk ? null : {
        root: jk,
        rot: Yk,
        open: Qk,
        hingeRight: (0, Xk.f)(wk)
      }
    }

    function Jk(kk) {
      let {
        root: Rk,
        rot: jk,
        open: Yk,
        hingeRight: Qk
      } = kk;
      return Qk ? (0, rk.j)((0, Xk.j)(Rk, jk, Yk)) : 1 !== jk || Yk ? (0, rk.j)(`${Rk}|meta|rot${jk}|${Yk?"open":"closed"}`) : (0, rk.j)(Rk)
    }
    const Nk = [new class {
      constructor() {
        this.reshapeOffsets = Ek
      }
      handles(kk) {
        var Rk;
        return "Stairs" === (null === (Rk = rk.h[kk]) || void 0 === Rk ? void 0 : Rk.model)
      }
      affects(kk) {
        return this.handles(kk)
      }
      shape(kk, Rk, jk, Yk, Qk) {
        const wk = this.stairsOf(Qk),
          Tk = this.cornerAt(kk, Rk, jk, Yk, wk),
          yk = wk.half === ck.d.top ? "top" : "bot";
        return (0, rk.j)(`${rk.h[Qk].meta.rootName}|meta|rot${wk.rot}|${yk}${null===Tk?"":`|${Tk}`}`)
      }
      stairsOf(kk) {
        const {
          rot: Rk,
          halfblockPlacement: jk
        } = rk.h[kk].meta;
        return {
          rot: Rk,
          half: jk
        }
      }
      stairsAt(kk, Rk, jk, rk) {
        const Yk = kk(Rk, jk, rk);
        return this.handles(Yk) ? this.stairsOf(Yk) : null
      }
      cornerAt(kk, Rk, jk, rk, Yk) {
        let {
          rot: Qk,
          half: wk
        } = Yk;
        const Tk = yk[Qk],
          ck = Yk => {
            let [Tk, ck] = Yk;
            const yk = this.stairsAt(kk, Rk + Tk, jk, rk + ck);
            return null !== yk && yk.rot === Qk && yk.half === wk
          },
          Ek = this.stairsAt(kk, Rk + Tk[0], jk, rk + Tk[1]);
        if (null !== Ek && Ek.half === wk) {
          const kk = yk[Ek.rot];
          if (Ck(Tk, kk) && !ck([-kk[0], -kk[1]])) return Ak(kk, Uk(Tk)) ? "outerLeft" : "outerRight"
        }
        const Gk = this.stairsAt(kk, Rk - Tk[0], jk, rk - Tk[1]);
        if (null !== Gk && Gk.half === wk) {
          const kk = yk[Gk.rot];
          if (Ck(Tk, kk) && !ck(kk)) return Ak(kk, Uk(Tk)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Qk, this.rootIds = new Set(Yk.j.map((kk => (0, rk.j)(kk))))
      }
      handles(kk) {
        var Rk;
        const jk = null === (Rk = rk.h[kk]) || void 0 === Rk ? void 0 : Rk.meta;
        return void 0 !== jk && this.rootIds.has(jk.rootId)
      }
      affects(kk) {
        return this.handles(kk)
      }
      placedBy(kk) {
        return rk.h[kk].meta.rootName === Yk.t ? null : Yk.t
      }
      shape(kk, Rk, jk, Qk, wk) {
        const {
          rootId: Tk,
          rootName: ck,
          rot: yk
        } = rk.h[wk].meta;
        let Uk = 0;
        return Yk.y[yk].forEach(((Yk, wk) => {
          var ck;
          let [Ak, Ck, Ek] = Yk;
          const Gk = null === (ck = rk.h[kk(Rk + Ak, jk + Ck, Qk + Ek)]) || void 0 === ck ? void 0 : ck.meta;
          (null === Gk || void 0 === Gk ? void 0 : Gk.rootId) === Tk && Gk.rot === yk && (Uk |= 1 << wk)
        })), (0, rk.j)((0, Yk.h)(ck, yk, Uk))
      }
    }, ...wk.d.map((kk => new Tk.b(kk))), new class {
      constructor() {
        this.reshapeOffsets = lk
      }
      handles(kk) {
        const Rk = Sk(kk);
        return Bk.has(Rk) || Rk === Gk.j
      }
      affects(kk) {
        const Rk = Sk(kk);
        return Ik.has(Rk) || dk.has(Rk) || Rk === Dk || Rk === Gk.j || void 0 !== Gk.b[Rk]
      }
      shape(kk, Rk, jk, Yk, Qk, wk) {
        const {
          rootName: Tk,
          rot: ck
        } = rk.h[Qk].meta;
        return Tk === Gk.j ? wk ? Qk : function(kk, Rk, jk, Yk, Qk) {
          const [wk, Tk] = Gk.f[Qk - 1];
          for (let ck = 1; ck <= Gk.D; ck++) {
            const [yk, Uk] = [Rk - wk * ck, Yk - Tk * ck], Ak = kk(yk, jk, Uk);
            if (Sk(Ak) === Gk.j && rk.h[Ak].meta.rot === Qk && Lk(Rk, jk, Yk, yk, Uk)) return (0, rk.j)((0, Gk.T)(Qk, !qk(Ak)))
          }
          return (0, rk.j)((0, Gk.T)(Qk, !1))
        }(kk, Rk, jk, Yk, ck) : (0, rk.j)((0, Gk.I)(Tk, ck, function(kk, Rk, jk, Yk, Qk) {
          const [wk, Tk] = Gk.f[Qk - 1], ck = (Qk, wk) => function(kk, Rk, jk) {
            var Yk;
            const Qk = null === (Yk = rk.h[kk]) || void 0 === Yk ? void 0 : Yk.meta;
            if (!Qk) return !1;
            const wk = Qk.rootName,
              Tk = Ik.has(wk) || qk(kk);
            if (!Tk && !dk.has(wk) && wk !== Dk) return !1;
            const [ck, yk] = Gk.f[Qk.rot - 1];
            if (Tk && ck === -Rk && yk === -jk) return !0;
            if (dk.has(wk)) return ck === Rk && yk === jk;
            const Uk = rk.h[kk].name;
            return (wk === Dk ? (0, Gk.S)(Uk, ck, yk) : wk === bk ? [(0, Gk.K)(Uk, ck, yk)] : []).some((kk => {
              let [rk, Yk] = kk;
              return rk === -Rk && Yk === -jk
            }))
          }(kk(Rk + Qk, jk, Yk + wk), Qk, wk), yk = kk(Rk - wk, jk, Yk - Tk), Uk = Sk(yk) === Dk && rk.h[yk].meta.rot === Qk, Ak = 1 === Gk.b[Sk(kk(Rk, jk - 1, Yk))] || -1 === Gk.b[Sk(kk(Rk, jk + 1, Yk))];
          if (Ak || Uk || ck(-wk, -Tk)) return null;
          const Ck = ck(-Tk, wk),
            Ek = ck(Tk, -wk);
          if (Ck === Ek) return null;
          return Ck ? "turnLeft" : "turnRight"
        }(kk, Rk, jk, Yk, ck)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ak, this.rootId = (0, rk.j)(Kk.s)
      }
      handles(kk) {
        var Rk;
        return (null === (Rk = rk.h[kk]) || void 0 === Rk ? void 0 : Rk.meta.rootId) === this.rootId
      }
      affects(kk) {
        return this.handles(kk)
      }
      shape(kk, Rk, jk, Yk, Qk, wk, Tk) {
        const ck = pk(Qk);
        return wk ? (0, rk.j)(Fk(ck.rot, this.reshapedHalf(kk, Rk, jk, Yk, ck))) : (0, rk.j)(Fk(ck.rot, Tk ? null : this.placedHalf(kk, Rk, jk, Yk, ck.rot)))
      }
      placedHalf(kk, Rk, jk, rk, Yk) {
        const [Qk, wk] = nk.c[Yk];
        for (const [Tk, ck] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const yk = Rk + ck * Qk,
            Uk = rk + ck * wk,
            Ak = zk(kk, yk, jk, Uk);
          if (null !== Ak && Ak.rot === Yk && (null === Ak.half || !Hk(kk, yk, jk, Uk, Ak))) return Tk
        }
        return null
      }
      reshapedHalf(kk, Rk, jk, rk, Yk) {
        if (null !== Yk.half && Hk(kk, Rk, jk, rk, Yk)) return Yk.half;
        for (const Qk of ["right", "left"]) {
          const [wk, Tk] = (0, Kk.q)(Yk.rot, Qk), ck = zk(kk, Rk + wk, jk, rk + Tk);
          if (null !== ck && ck.rot === Yk.rot && ck.half === Kk.u[Qk]) return Qk
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(kk) {
        var Rk;
        const jk = null === (Rk = rk.h[kk]) || void 0 === Rk ? void 0 : Rk.meta;
        return void 0 !== jk && (0, Zk.d)(jk.rootName, rk.h)
      }
      affects() {
        return !1
      }
      shape(kk, Rk, jk, Yk, Qk, wk, Tk) {
        if (wk) return Qk;
        const {
          rootId: ck,
          rootName: yk
        } = rk.h[Qk].meta;
        return Tk ? (0, rk.j)((0, Zk.e)(yk)) : ck
      }
    }, new tk.d, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(kk) {
        return null !== xk(kk)
      }
      affects() {
        return !1
      }
      shape(kk, Rk, jk, rk, Yk, Qk, wk) {
        const Tk = xk(Yk);
        if (Qk || null === Tk) return Yk;
        const [ck, yk] = nk.c[Tk.rot], Uk = xk(kk(Rk + ck, jk, rk + yk)), Ak = !wk && null !== Uk && Uk.root === Tk.root && Uk.rot === Tk.rot && !Uk.hingeRight;
        return Jk({
          ...Tk,
          hingeRight: Ak
        })
      }
    }];

    function vk(kk, Rk, jk, rk, Yk) {
      let Qk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        wk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const Tk of Nk)
        if (Tk.handles(Yk)) return Tk.shape(kk, Rk, jk, rk, Yk, Qk, wk);
      return Yk
    }

    function fk(kk) {
      for (const rk of Nk) {
        var Rk, jk;
        if (rk.handles(kk)) return null !== (Rk = null === (jk = rk.placedBy) || void 0 === jk ? void 0 : jk.call(rk, kk)) && void 0 !== Rk ? Rk : null
      }
      return null
    }
  },
  45552: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Kk,
      f: () => dk,
      g: () => Ik
    });
    var rk = jk(9674),
      Yk = jk(9701),
      Qk = jk(9755),
      wk = jk(45557),
      Tk = jk(9749);
    const ck = (0, wk.H)("pipe"),
      yk = (0, wk.H)("tank"),
      Uk = (0, wk.H)("port"),
      Ak = "Reactor Port";

    function Ck(kk, Rk, jk) {
      const rk = new Set([Qk.f, Qk.b, Ak, ...Rk, ...jk, ...kk ? [wk.j] : []]);
      return {
        makers: new Set(Rk),
        roots: rk
      }
    }
    const Ek = {
        water: Ck(!0, ["Condenser"], ["Centrifuge", "Synthesizer", wk.d]),
        cryo: Ck(!1, [wk.d], [])
      },
      Gk = new Set([...Ek.water.roots, ...Ek.cryo.roots]),
      Lk = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Dk = Yk.f.map((kk => Lk[kk])),
      bk = Dk.map((kk => {
        let [Rk, jk, rk] = kk;
        return wk.r.findIndex((kk => {
          let [Yk, Qk, wk] = kk;
          return Yk === Rk && Qk === jk && wk === rk
        }))
      }));

    function Bk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const jk = rk.h[kk],
        Yk = null === jk || void 0 === jk ? void 0 : jk.meta.rootName,
        Ck = Ek[Rk];
      if (!Yk || !Ck.roots.has(Yk)) return null;
      if ((0, Qk.i)(Yk)) return (0, wk.G)(jk.name) === Rk ? ck : null;
      if (Yk === wk.j) return yk;
      if (Yk === Ak) return jk.name.endsWith("|Water") ? Uk : null;
      const [Gk, Lk] = Tk.f[(jk.meta.rot || 1) - 1];
      return (0, wk.H)(Ck.makers.has(Yk) ? "maker" : "user", [-Gk, 0, -Lk])
    }

    function Ik(kk, Rk, jk, Yk) {
      let Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Tk
      } = Ek[Qk];
      return Dk.some(((yk, Uk) => {
        var Ak, Ck;
        let [Ek, Gk, Lk] = yk;
        const Dk = kk(Rk + Ek, jk + Gk, Yk + Lk),
          Ik = Bk(Dk, Qk);
        return null !== Ik && Tk.has(null !== (Ak = null === (Ck = rk.h[Dk]) || void 0 === Ck ? void 0 : Ck.meta.rootName) && void 0 !== Ak ? Ak : "") && !(0, wk.L)(ck, Ik, bk[Uk])
      }))
    }

    function dk(kk) {
      const Rk = rk.h[kk];
      return Rk ? (0, wk.G)(Rk.name) : null
    }
    let lk = null;

    function Sk(kk) {
      if (!lk) {
        lk = new Map;
        for (const kk of ["water", "cryo"])
          for (let Rk = 0; Rk < 64; Rk++)
            for (const jk of [!1, !0]) lk.set((0, Qk.k)(kk, Rk, jk), {
              yC: kk,
              mask: Rk,
              full: jk
            })
      }
      return lk.get(kk)
    }
    const qk = new Map(Array.from({
      length: Qk.g + 1
    }, ((kk, Rk) => [(0, Qk.m)(Rk), Rk])));

    function nk(kk, Rk, jk, Yk, Qk, wk) {
      return Dk.some(((Tk, ck) => {
        var yk, Uk, Ak;
        let [Ck, Ek, Gk] = Tk;
        if (0 === (wk >> ck & 1)) return !1;
        const Lk = null !== (yk = null === (Uk = rk.h[kk(Rk + Ck, jk + Ek, Yk + Gk)]) || void 0 === Uk ? void 0 : Uk.name) && void 0 !== yk ? yk : "",
          Dk = Sk(Lk);
        return Dk ? Dk.yC === Qk && Dk.full : (null !== (Ak = function(kk) {
          var Rk;
          return null !== (Rk = qk.get(kk)) && void 0 !== Rk ? Rk : null
        }(Lk)) && void 0 !== Ak ? Ak : 0) > 0
      }))
    }
    class Kk {
      constructor() {
        this.reshapeOffsets = Dk
      }
      handles(kk) {
        return null !== dk(kk)
      }
      affects(kk) {
        var Rk, jk;
        return Gk.has(null !== (Rk = null === (jk = rk.h[kk]) || void 0 === jk ? void 0 : jk.meta.rootName) && void 0 !== Rk ? Rk : "")
      }
      placedBy(kk) {
        var Rk;
        return (null === (Rk = rk.h[kk]) || void 0 === Rk ? void 0 : Rk.meta.rootName) === Qk.b ? Qk.f : null
      }
      shape(kk, Rk, jk, Yk, Tk, yk) {
        var Uk, Ak, Ck;
        const Ek = null !== (Uk = null === (Ak = rk.h[Tk]) || void 0 === Ak ? void 0 : Ak.name) && void 0 !== Uk ? Uk : "",
          Gk = yk || Ek !== Qk.f ? null !== (Ck = (0, wk.G)(Ek)) && void 0 !== Ck ? Ck : "water" : function(kk, Rk, jk, rk) {
            return Dk.some(((Yk, Qk) => {
              let [Tk, yk, Uk] = Yk;
              const Ak = Bk(kk(Rk + Tk, jk + yk, rk + Uk), "cryo");
              return null !== Ak && "port" !== Ak.kind && (0, wk.L)(ck, Ak, bk[Qk])
            })) ? "cryo" : "water"
          }(kk, Rk, jk, Yk),
          Lk = function(kk, Rk, jk, rk) {
            let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Qk = 0;
            return Dk.forEach(((Tk, yk) => {
              let [Uk, Ak, Ck] = Tk;
              const Ek = Bk(kk(Rk + Uk, jk + Ak, rk + Ck), Yk);
              Ek && (0, wk.L)(ck, Ek, bk[yk]) && (Qk |= 1 << yk)
            })), Qk
          }(kk, Rk, jk, Yk, Gk),
          Ik = yk ? function(kk) {
            var Rk;
            return !0 === (null === (Rk = Sk(kk)) || void 0 === Rk ? void 0 : Rk.full)
          }(Ek) : nk(kk, Rk, jk, Yk, Gk, Lk);
        return (0, rk.j)((0, Qk.k)(Gk, Lk, Ik))
      }
    }
  },
  45361: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk,
      d: () => Qk
    });
    const rk = ["Chest", "Loot Chest", "Moonstone Chest"],
      Yk = [{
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

    function Qk(kk) {
      return Yk.find((Rk => Rk.exactMatch ? kk === Rk.name : kk.includes(Rk.name)))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);