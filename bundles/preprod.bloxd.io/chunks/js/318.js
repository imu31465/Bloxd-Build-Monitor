export const id = 318;
export const ids = [318];
export const modules = {
  43270: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => nr,
      g: () => mr,
      h: () => gr,
      j: () => xr,
      m: () => Zr,
      p: () => dr,
      r: () => Rr
    });
    const mr = 1.001,
      xr = .501,
      Vr = .025,
      Zr = .75,
      dr = .375,
      Rr = 1 - (1 - Zr) / (1 - dr);
    const gr = .08,
      Xr = 4;

    function nr() {
      const rr = xr,
        Wr = Vr,
        or = rr - Wr / 2,
        mr = (2 * rr - 2 * Wr) / (2 * Xr - 1),
        Zr = [];
      for (const xr of [-or, or])
        for (const Vr of [-or, or])
          for (let or = 0; or < Xr; or++) {
            const dr = -rr + Wr + mr * (2 * or + .5);
            Zr.push([mr, Wr, Wr, dr, xr, Vr]), Zr.push([Wr, mr, Wr, xr, dr, Vr]), Zr.push([Wr, Wr, mr, xr, Vr, dr])
          }
      for (const xr of [-or, or])
        for (const rr of [-or, or])
          for (const mr of [-or, or]) Zr.push([Wr, Wr, Wr, xr, rr, mr]);
      return Zr
    }
  },
  43308: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Sr,
      C: () => Nr,
      D: () => zr,
      E: () => xr,
      b: () => Xr,
      d: () => Rr,
      g: () => pr,
      h: () => gr,
      i: () => dr,
      l: () => Zr,
      o: () => Vr,
      r: () => Er,
      u: () => lr,
      v: () => Qr,
      w: () => Lr,
      x: () => Kr
    });
    var mr = or(11934);

    function xr(rr) {
      return Math.floor(rr).toLocaleString("en-US")
    }
    const Vr = 2e3,
      Zr = .005,
      dr = .001,
      Rr = 2,
      gr = "Fluid Tank",
      Xr = "Coolant Mixer",
      nr = 144;

    function Sr(rr) {
      const Wr = rr.split("|")[0];
      return (0, mr.h)(Wr) ? Wr === mr.b ? "cryo" : "water" : null
    }
    const Er = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Br = 63;

    function Nr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const or = Wr ? function(rr, Wr, or) {
        const mr = Er.findIndex((mr => {
          let [xr, Vr, Zr] = mr;
          return xr === rr && Vr === Wr && Zr === or
        }));
        return mr < 0 ? 0 : 1 << mr
      }(Wr[0], Wr[1], Wr[2]) : 0;
      return "maker" === rr ? {
        kind: rr,
        faces: or
      } : "user" === rr ? {
        kind: rr,
        faces: Br & ~or
      } : {
        kind: rr,
        faces: Br
      }
    }

    function Ur(rr) {
      return "pipe" === rr || "tank" === rr || "maker" === rr
    }

    function zr(rr, Wr, or) {
      return 0 !== (rr.faces & 1 << or) && 0 !== (Wr.faces & 1 << (1 ^ or)) && (Ur(rr.kind) || Ur(Wr.kind))
    }
    const Dr = (rr, Wr, or, mr) => ({
        input: rr,
        inputAmount: mr,
        output: Wr,
        outputAmount: or
      }),
      pr = {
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
          recipes: [Dr("Uranium Grit", "Uranium Pellet", 1, 12), Dr("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Dr("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: nr,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Kr(rr, Wr) {
      return 1e3 * (null !== Wr && void 0 !== Wr ? Wr : 0) / rr.opMs
    }

    function Lr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const or = Kr(pr["Coolant Mixer"], nr) * Wr;
      return rr <= 0 ? 0 : Math.ceil(rr / or - 1e-9)
    }
    const lr = "baf2Water",
      Qr = "baf2WaterRequest"
  },
  43296: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => br,
      c: () => Gr
    });
    var mr = or(11845),
      xr = or(11879);
    const Vr = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Zr = or(11899),
      dr = or(43140),
      Rr = or(11896);
    const gr = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Xr(rr) {
      let [Wr, or] = rr;
      return [-or, Wr]
    }

    function nr(rr, Wr) {
      return rr[0] === Wr[0] && rr[1] === Wr[1]
    }

    function Sr(rr, Wr) {
      return rr[0] * Wr[0] + rr[1] * Wr[1] === 0
    }
    const Er = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Br = or(11927);

    function Nr(rr, Wr, or, mr, xr) {
      return Wr < Br.s || Wr >= Br.s + Br.v || Math.floor(rr / Br.B) === Math.floor(mr / Br.B) && Math.floor(or / Br.B) === Math.floor(xr / Br.B)
    }
    const Ur = "Splitter",
      zr = "Sorting Gate",
      Dr = new Set(Br.I),
      pr = new Set([...Br.I, "Belt Loader", "Fast Loader", zr]),
      Kr = new Set(Br.z),
      Lr = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function lr(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.meta.rootName) && void 0 !== Wr ? Wr : ""
    }

    function Qr(rr) {
      return lr(rr) === Br.i && (0, Br.S)(mr.g[rr].name)
    }
    var Fr = or(11887),
      ar = or(11907);
    const Cr = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ar(rr) {
      var Wr, or;
      const xr = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta;
      return (null === xr || void 0 === xr ? void 0 : xr.rootName) !== ar.i ? null : {
        rot: null !== (or = xr.rot) && void 0 !== or ? or : 1,
        half: (0, ar.d)(xr.rootName, xr.metaStr)
      }
    }

    function fr(rr, Wr, or, mr) {
      return Ar(rr(Wr, or, mr))
    }

    function wr(rr, Wr) {
      return null !== Wr ? (0, ar.b)(ar.i, rr, Wr) : 1 === rr ? ar.i : `${ar.i}|meta|rot${rr}`
    }

    function Or(rr, Wr, or, mr, xr) {
      let {
        rot: Vr,
        half: Zr
      } = xr;
      const [dr, Rr] = (0, ar.h)(Vr, Zr), gr = fr(rr, Wr + dr, or, mr + Rr);
      return null !== gr && gr.rot === Vr && gr.half === ar.j[Zr]
    }
    var kr = or(11965);
    var hr = or(43300);
    const cr = [new class {
      constructor() {
        this.reshapeOffsets = Er
      }
      handles(rr) {
        var Wr;
        return "Stairs" === (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.model)
      }
      affects(rr) {
        return this.handles(rr)
      }
      shape(rr, Wr, or, xr, Vr) {
        const Zr = this.stairsOf(Vr),
          dr = this.cornerAt(rr, Wr, or, xr, Zr),
          gr = Zr.half === Rr.b.top ? "top" : "bot";
        return (0, mr.i)(`${mr.g[Vr].meta.rootName}|meta|rot${Zr.rot}|${gr}${null===dr?"":`|${dr}`}`)
      }
      stairsOf(rr) {
        const {
          rot: Wr,
          halfblockPlacement: or
        } = mr.g[rr].meta;
        return {
          rot: Wr,
          half: or
        }
      }
      stairsAt(rr, Wr, or, mr) {
        const xr = rr(Wr, or, mr);
        return this.handles(xr) ? this.stairsOf(xr) : null
      }
      cornerAt(rr, Wr, or, mr, xr) {
        let {
          rot: Vr,
          half: Zr
        } = xr;
        const dr = gr[Vr],
          Rr = xr => {
            let [dr, Rr] = xr;
            const gr = this.stairsAt(rr, Wr + dr, or, mr + Rr);
            return null !== gr && gr.rot === Vr && gr.half === Zr
          },
          Er = this.stairsAt(rr, Wr + dr[0], or, mr + dr[1]);
        if (null !== Er && Er.half === Zr) {
          const rr = gr[Er.rot];
          if (Sr(dr, rr) && !Rr([-rr[0], -rr[1]])) return nr(rr, Xr(dr)) ? "outerLeft" : "outerRight"
        }
        const Br = this.stairsAt(rr, Wr - dr[0], or, mr - dr[1]);
        if (null !== Br && Br.half === Zr) {
          const rr = gr[Br.rot];
          if (Sr(dr, rr) && !Rr(rr)) return nr(rr, Xr(dr)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Vr, this.rootIds = new Set(xr.d.map((rr => (0, mr.i)(rr))))
      }
      handles(rr) {
        var Wr;
        const or = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta;
        return void 0 !== or && this.rootIds.has(or.rootId)
      }
      affects(rr) {
        return this.handles(rr)
      }
      placedBy(rr) {
        return mr.g[rr].meta.rootName === xr.k ? null : xr.k
      }
      shape(rr, Wr, or, Vr, Zr) {
        const {
          rootId: dr,
          rootName: Rr,
          rot: gr
        } = mr.g[Zr].meta;
        let Xr = 0;
        return xr.p[gr].forEach(((xr, Zr) => {
          var Rr;
          let [nr, Sr, Er] = xr;
          const Br = null === (Rr = mr.g[rr(Wr + nr, or + Sr, Vr + Er)]) || void 0 === Rr ? void 0 : Rr.meta;
          (null === Br || void 0 === Br ? void 0 : Br.rootId) === dr && Br.rot === gr && (Xr |= 1 << Zr)
        })), (0, mr.i)((0, xr.c)(Rr, gr, Xr))
      }
    }, ...Zr.b.map((rr => new dr.e(rr))), new class {
      constructor() {
        this.reshapeOffsets = Lr
      }
      handles(rr) {
        const Wr = lr(rr);
        return Dr.has(Wr) || Wr === Br.i
      }
      affects(rr) {
        const Wr = lr(rr);
        return pr.has(Wr) || Kr.has(Wr) || Wr === Ur || Wr === Br.i || void 0 !== Br.d[Wr]
      }
      shape(rr, Wr, or, xr, Vr, Zr) {
        const {
          rootName: dr,
          rot: Rr
        } = mr.g[Vr].meta;
        return dr === Br.i ? Zr ? Vr : function(rr, Wr, or, xr, Vr) {
          const [Zr, dr] = Br.e[Vr - 1];
          for (let Rr = 1; Rr <= Br.H; Rr++) {
            const [gr, Xr] = [Wr - Zr * Rr, xr - dr * Rr], nr = rr(gr, or, Xr);
            if (lr(nr) === Br.i && mr.g[nr].meta.rot === Vr && Nr(Wr, or, xr, gr, Xr)) return (0, mr.i)((0, Br._)(Vr, !Qr(nr)))
          }
          return (0, mr.i)((0, Br._)(Vr, !1))
        }(rr, Wr, or, xr, Rr) : (0, mr.i)((0, Br.L)(dr, Rr, function(rr, Wr, or, xr, Vr) {
          const [Zr, dr] = Br.e[Vr - 1], Rr = (Vr, Zr) => function(rr, Wr, or) {
            var xr;
            const Vr = null === (xr = mr.g[rr]) || void 0 === xr ? void 0 : xr.meta;
            if (!Vr) return !1;
            const Zr = Vr.rootName,
              dr = pr.has(Zr) || Qr(rr);
            if (!dr && !Kr.has(Zr) && Zr !== Ur) return !1;
            const [Rr, gr] = Br.e[Vr.rot - 1];
            if (dr && Rr === -Wr && gr === -or) return !0;
            if (Kr.has(Zr)) return Rr === Wr && gr === or;
            const Xr = mr.g[rr].name;
            return (Zr === Ur ? (0, Br.Z)(Xr, Rr, gr) : Zr === zr ? [(0, Br.N)(Xr, Rr, gr)] : []).some((rr => {
              let [mr, xr] = rr;
              return mr === -Wr && xr === -or
            }))
          }(rr(Wr + Vr, or, xr + Zr), Vr, Zr), gr = rr(Wr - Zr, or, xr - dr), Xr = lr(gr) === Ur && mr.g[gr].meta.rot === Vr, nr = 1 === Br.d[lr(rr(Wr, or - 1, xr))] || -1 === Br.d[lr(rr(Wr, or + 1, xr))];
          if (nr || Xr || Rr(-Zr, -dr)) return null;
          const Sr = Rr(-dr, Zr),
            Er = Rr(dr, -Zr);
          if (Sr === Er) return null;
          return Sr ? "turnLeft" : "turnRight"
        }(rr, Wr, or, xr, Rr)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Cr, this.rootId = (0, mr.i)(ar.i)
      }
      handles(rr) {
        var Wr;
        return (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootId) === this.rootId
      }
      affects(rr) {
        return this.handles(rr)
      }
      shape(rr, Wr, or, xr, Vr, Zr, dr) {
        const Rr = Ar(Vr);
        return Zr ? (0, mr.i)(wr(Rr.rot, this.reshapedHalf(rr, Wr, or, xr, Rr))) : (0, mr.i)(wr(Rr.rot, dr ? null : this.placedHalf(rr, Wr, or, xr, Rr.rot)))
      }
      placedHalf(rr, Wr, or, mr, xr) {
        const [Vr, Zr] = Fr.b[xr];
        for (const [dr, Rr] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const gr = Wr + Rr * Vr,
            Xr = mr + Rr * Zr,
            nr = fr(rr, gr, or, Xr);
          if (null !== nr && nr.rot === xr && (null === nr.half || !Or(rr, gr, or, Xr, nr))) return dr
        }
        return null
      }
      reshapedHalf(rr, Wr, or, mr, xr) {
        if (null !== xr.half && Or(rr, Wr, or, mr, xr)) return xr.half;
        for (const Vr of ["right", "left"]) {
          const [Zr, dr] = (0, ar.h)(xr.rot, Vr), Rr = fr(rr, Wr + Zr, or, mr + dr);
          if (null !== Rr && Rr.rot === xr.rot && Rr.half === ar.j[Vr]) return Vr
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(rr) {
        var Wr;
        const or = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootId;
        return void 0 !== or && !0 === mr.g[or].connectedTexture
      }
      affects() {
        return !1
      }
      shape(rr, Wr, or, xr, Vr, Zr, dr) {
        if (Zr) return Vr;
        const {
          rootId: Rr,
          rootName: gr
        } = mr.g[Vr].meta;
        return dr ? (0, mr.i)((0, kr.e)(gr)) : Rr
      }
    }, new hr.c];

    function br(rr, Wr, or, mr, xr) {
      let Vr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Zr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const dr of cr)
        if (dr.handles(xr)) return dr.shape(rr, Wr, or, mr, xr, Vr, Zr);
      return xr
    }

    function Gr(rr) {
      for (const mr of cr) {
        var Wr, or;
        if (mr.handles(rr)) return null !== (Wr = null === (or = mr.placedBy) || void 0 === or ? void 0 : or.call(mr, rr)) && void 0 !== Wr ? Wr : null
      }
      return null
    }
  },
  43300: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => ar,
      f: () => Kr,
      h: () => pr
    });
    var mr = or(11845),
      xr = or(11863),
      Vr = or(11934),
      Zr = or(43308),
      dr = or(11927);
    const Rr = (0, Zr.C)("pipe"),
      gr = (0, Zr.C)("tank"),
      Xr = (0, Zr.C)("port"),
      nr = "Reactor Port";

    function Sr(rr, Wr, or) {
      const mr = new Set([Vr.f, Vr.b, nr, ...Wr, ...or, ...rr ? [Zr.h] : []]);
      return {
        makers: new Set(Wr),
        roots: mr
      }
    }
    const Er = {
        water: Sr(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Zr.b]),
        cryo: Sr(!1, [Zr.b], [])
      },
      Br = new Set([...Er.water.roots, ...Er.cryo.roots]),
      Nr = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Ur = xr.h.map((rr => Nr[rr])),
      zr = Ur.map((rr => {
        let [Wr, or, mr] = rr;
        return Zr.r.findIndex((rr => {
          let [xr, Vr, Zr] = rr;
          return xr === Wr && Vr === or && Zr === mr
        }))
      }));

    function Dr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const or = mr.g[rr],
        xr = null === or || void 0 === or ? void 0 : or.meta.rootName,
        Sr = Er[Wr];
      if (!xr || !Sr.roots.has(xr)) return null;
      if ((0, Vr.h)(xr)) return (0, Zr.B)(or.name) === Wr ? Rr : null;
      if (xr === Zr.h) return gr;
      if (xr === nr) return or.name.endsWith("|Water") ? Xr : null;
      const [Br, Nr] = dr.e[(or.meta.rot || 1) - 1];
      return (0, Zr.C)(Sr.makers.has(xr) ? "maker" : "user", [-Br, 0, -Nr])
    }

    function pr(rr, Wr, or, xr) {
      let Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: dr
      } = Er[Vr];
      return Ur.some(((gr, Xr) => {
        var nr, Sr;
        let [Er, Br, Nr] = gr;
        const Ur = rr(Wr + Er, or + Br, xr + Nr),
          pr = Dr(Ur, Vr);
        return null !== pr && dr.has(null !== (nr = null === (Sr = mr.g[Ur]) || void 0 === Sr ? void 0 : Sr.meta.rootName) && void 0 !== nr ? nr : "") && !(0, Zr.D)(Rr, pr, zr[Xr])
      }))
    }

    function Kr(rr) {
      const Wr = mr.g[rr];
      return Wr ? (0, Zr.B)(Wr.name) : null
    }
    let Lr = null;

    function lr(rr) {
      if (!Lr) {
        Lr = new Map;
        for (const rr of ["water", "cryo"])
          for (let Wr = 0; Wr < 64; Wr++)
            for (const or of [!1, !0]) Lr.set((0, Vr.k)(rr, Wr, or), {
              ES: rr,
              mask: Wr,
              full: or
            })
      }
      return Lr.get(rr)
    }
    const Qr = new Map(Array.from({
      length: Vr.g + 1
    }, ((rr, Wr) => [(0, Vr.m)(Wr), Wr])));

    function Fr(rr, Wr, or, xr, Vr, Zr) {
      return Ur.some(((dr, Rr) => {
        var gr, Xr, nr;
        let [Sr, Er, Br] = dr;
        if (0 === (Zr >> Rr & 1)) return !1;
        const Nr = null !== (gr = null === (Xr = mr.g[rr(Wr + Sr, or + Er, xr + Br)]) || void 0 === Xr ? void 0 : Xr.name) && void 0 !== gr ? gr : "",
          Ur = lr(Nr);
        return Ur ? Ur.ES === Vr && Ur.full : (null !== (nr = function(rr) {
          var Wr;
          return null !== (Wr = Qr.get(rr)) && void 0 !== Wr ? Wr : null
        }(Nr)) && void 0 !== nr ? nr : 0) > 0
      }))
    }
    class ar {
      constructor() {
        this.reshapeOffsets = Ur
      }
      handles(rr) {
        return null !== Kr(rr)
      }
      affects(rr) {
        var Wr, or;
        return Br.has(null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.meta.rootName) && void 0 !== Wr ? Wr : "")
      }
      placedBy(rr) {
        var Wr;
        return (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootName) === Vr.b ? Vr.f : null
      }
      shape(rr, Wr, or, xr, dr, gr) {
        var Xr, nr, Sr;
        const Er = null !== (Xr = null === (nr = mr.g[dr]) || void 0 === nr ? void 0 : nr.name) && void 0 !== Xr ? Xr : "",
          Br = gr || Er !== Vr.f ? null !== (Sr = (0, Zr.B)(Er)) && void 0 !== Sr ? Sr : "water" : function(rr, Wr, or, mr) {
            return Ur.some(((xr, Vr) => {
              let [dr, gr, Xr] = xr;
              const nr = Dr(rr(Wr + dr, or + gr, mr + Xr), "cryo");
              return null !== nr && "port" !== nr.kind && (0, Zr.D)(Rr, nr, zr[Vr])
            })) ? "cryo" : "water"
          }(rr, Wr, or, xr),
          Nr = function(rr, Wr, or, mr) {
            let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Vr = 0;
            return Ur.forEach(((dr, gr) => {
              let [Xr, nr, Sr] = dr;
              const Er = Dr(rr(Wr + Xr, or + nr, mr + Sr), xr);
              Er && (0, Zr.D)(Rr, Er, zr[gr]) && (Vr |= 1 << gr)
            })), Vr
          }(rr, Wr, or, xr, Br),
          pr = gr ? function(rr) {
            var Wr;
            return !0 === (null === (Wr = lr(rr)) || void 0 === Wr ? void 0 : Wr.full)
          }(Er) : Fr(rr, Wr, or, xr, Br, Nr);
        return (0, mr.i)((0, Vr.k)(Br, Nr, pr))
      }
    }
  },
  43087: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      h: () => Vr
    });
    const mr = ["Chest", "Loot Chest", "Moonstone Chest"],
      xr = [{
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

    function Vr(rr) {
      return xr.find((Wr => Wr.exactMatch ? rr === Wr.name : rr.includes(Wr.name)))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);