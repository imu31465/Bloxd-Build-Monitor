export const id = 318;
export const ids = [318];
export const modules = {
  43275: (ff, tf, If) => {
    If.d(tf, {
      b: () => Df,
      e: () => bf,
      f: () => df,
      j: () => ef,
      m: () => nf,
      q: () => Ef,
      s: () => af
    });
    const bf = 1.001,
      ef = .501,
      Lf = .025,
      nf = .75,
      Ef = .375,
      af = 1 - (1 - nf) / (1 - Ef);
    const df = .08,
      sf = 4;

    function Df() {
      const ff = ef,
        tf = Lf,
        If = ff - tf / 2,
        bf = (2 * ff - 2 * tf) / (2 * sf - 1),
        nf = [];
      for (const ef of [-If, If])
        for (const Lf of [-If, If])
          for (let If = 0; If < sf; If++) {
            const Ef = -ff + tf + bf * (2 * If + .5);
            nf.push([bf, tf, tf, Ef, ef, Lf]), nf.push([tf, bf, tf, ef, Ef, Lf]), nf.push([tf, tf, bf, ef, Lf, Ef])
          }
      for (const ef of [-If, If])
        for (const ff of [-If, If])
          for (const bf of [-If, If]) nf.push([tf, tf, tf, ef, ff, bf]);
      return nf
    }
  },
  43324: (ff, tf, If) => {
    If.d(tf, {
      A: () => zf,
      C: () => of,
      D: () => wf,
      H: () => ef,
      d: () => sf,
      e: () => af,
      g: () => Jf,
      j: () => df,
      k: () => Ef,
      l: () => nf,
      p: () => Lf,
      q: () => uf,
      s: () => Of,
      v: () => kf,
      x: () => Tf,
      y: () => rf
    });
    var bf = If(11925);

    function ef(ff) {
      return Math.floor(ff).toLocaleString("en-US")
    }
    const Lf = 2e3,
      nf = .005,
      Ef = .001,
      af = 2,
      df = "Fluid Tank",
      sf = "Coolant Mixer",
      Df = 144;

    function zf(ff) {
      const tf = ff.split("|")[0];
      return (0, bf.n)(tf) ? tf === bf.e ? "cryo" : "water" : null
    }
    const uf = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Xf = 63;

    function of(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const If = tf ? function(ff, tf, If) {
        const bf = uf.findIndex((bf => {
          let [ef, Lf, nf] = bf;
          return ef === ff && Lf === tf && nf === If
        }));
        return bf < 0 ? 0 : 1 << bf
      }(tf[0], tf[1], tf[2]) : 0;
      return "maker" === ff ? {
        kind: ff,
        faces: If
      } : "user" === ff ? {
        kind: ff,
        faces: Xf & ~If
      } : {
        kind: ff,
        faces: Xf
      }
    }

    function Cf(ff) {
      return "pipe" === ff || "tank" === ff || "maker" === ff
    }

    function wf(ff, tf, If) {
      return 0 !== (ff.faces & 1 << If) && 0 !== (tf.faces & 1 << (1 ^ If)) && (Cf(ff.kind) || Cf(tf.kind))
    }
    const Uf = (ff, tf, If, bf) => ({
        input: ff,
        inputAmount: bf,
        output: tf,
        outputAmount: If
      }),
      Jf = {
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
          recipes: [Uf("Uranium Grit", "Uranium Pellet", 1, 12), Uf("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Uf("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Df,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function rf(ff, tf) {
      return 1e3 * (null !== tf && void 0 !== tf ? tf : 0) / ff.opMs
    }

    function Tf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const If = rf(Jf["Coolant Mixer"], Df) * tf;
      return ff <= 0 ? 0 : Math.ceil(ff / If - 1e-9)
    }
    const Of = "baf2Water",
      kf = "baf2WaterRequest"
  },
  43316: (ff, tf, If) => {
    If.d(tf, {
      b: () => Pf,
      d: () => yf
    });
    var bf = If(11847),
      ef = If(11869);
    const Lf = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var nf = If(11888),
      Ef = If(43147),
      af = If(11880);
    const df = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function sf(ff) {
      let [tf, If] = ff;
      return [-If, tf]
    }

    function Df(ff, tf) {
      return ff[0] === tf[0] && ff[1] === tf[1]
    }

    function zf(ff, tf) {
      return ff[0] * tf[0] + ff[1] * tf[1] === 0
    }
    const uf = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Xf = If(11918);

    function of(ff, tf, If, bf, ef) {
      return tf < Xf.q || tf >= Xf.q + Xf.s || Math.floor(ff / Xf.y) === Math.floor(bf / Xf.y) && Math.floor(If / Xf.y) === Math.floor(ef / Xf.y)
    }
    const Cf = "Splitter",
      wf = "Sorting Gate",
      Uf = new Set(Xf.I),
      Jf = new Set([...Xf.I, "Belt Loader", "Fast Loader", wf]),
      rf = new Set(Xf.v),
      Tf = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Of(ff) {
      var tf, If;
      return null !== (tf = null === (If = bf.i[ff]) || void 0 === If ? void 0 : If.meta.rootName) && void 0 !== tf ? tf : ""
    }

    function kf(ff) {
      return Of(ff) === Xf.j && (0, Xf.S)(bf.i[ff].name)
    }
    var Kf = If(11878),
      lf = If(11900);
    const Bf = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Qf(ff) {
      var tf, If;
      const ef = null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.meta;
      return (null === ef || void 0 === ef ? void 0 : ef.rootName) !== lf.l ? null : {
        rot: null !== (If = ef.rot) && void 0 !== If ? If : 1,
        half: (0, lf.g)(ef.rootName, ef.metaStr)
      }
    }

    function Yf(ff, tf, If, bf) {
      return Qf(ff(tf, If, bf))
    }

    function Af(ff, tf) {
      return null !== tf ? (0, lf.c)(lf.l, ff, tf) : 1 === ff ? lf.l : `${lf.l}|meta|rot${ff}`
    }

    function Sf(ff, tf, If, bf, ef) {
      let {
        rot: Lf,
        half: nf
      } = ef;
      const [Ef, af] = (0, lf.k)(Lf, nf), df = Yf(ff, tf + Ef, If, bf + af);
      return null !== df && df.rot === Lf && df.half === lf.m[nf]
    }
    var Vf = If(11960);
    var jf = If(43320);
    const Rf = [new class {
      constructor() {
        this.reshapeOffsets = uf
      }
      handles(ff) {
        var tf;
        return "Stairs" === (null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.model)
      }
      affects(ff) {
        return this.handles(ff)
      }
      shape(ff, tf, If, ef, Lf) {
        const nf = this.stairsOf(Lf),
          Ef = this.cornerAt(ff, tf, If, ef, nf),
          df = nf.half === af.b.top ? "top" : "bot";
        return (0, bf.l)(`${bf.i[Lf].meta.rootName}|meta|rot${nf.rot}|${df}${null===Ef?"":`|${Ef}`}`)
      }
      stairsOf(ff) {
        const {
          rot: tf,
          halfblockPlacement: If
        } = bf.i[ff].meta;
        return {
          rot: tf,
          half: If
        }
      }
      stairsAt(ff, tf, If, bf) {
        const ef = ff(tf, If, bf);
        return this.handles(ef) ? this.stairsOf(ef) : null
      }
      cornerAt(ff, tf, If, bf, ef) {
        let {
          rot: Lf,
          half: nf
        } = ef;
        const Ef = df[Lf],
          af = ef => {
            let [Ef, af] = ef;
            const df = this.stairsAt(ff, tf + Ef, If, bf + af);
            return null !== df && df.rot === Lf && df.half === nf
          },
          uf = this.stairsAt(ff, tf + Ef[0], If, bf + Ef[1]);
        if (null !== uf && uf.half === nf) {
          const ff = df[uf.rot];
          if (zf(Ef, ff) && !af([-ff[0], -ff[1]])) return Df(ff, sf(Ef)) ? "outerLeft" : "outerRight"
        }
        const Xf = this.stairsAt(ff, tf - Ef[0], If, bf - Ef[1]);
        if (null !== Xf && Xf.half === nf) {
          const ff = df[Xf.rot];
          if (zf(Ef, ff) && !af(ff)) return Df(ff, sf(Ef)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Lf, this.rootIds = new Set(ef.h.map((ff => (0, bf.l)(ff))))
      }
      handles(ff) {
        var tf;
        const If = null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.meta;
        return void 0 !== If && this.rootIds.has(If.rootId)
      }
      affects(ff) {
        return this.handles(ff)
      }
      placedBy(ff) {
        return bf.i[ff].meta.rootName === ef.l ? null : ef.l
      }
      shape(ff, tf, If, Lf, nf) {
        const {
          rootId: Ef,
          rootName: af,
          rot: df
        } = bf.i[nf].meta;
        let sf = 0;
        return ef.s[df].forEach(((ef, nf) => {
          var af;
          let [Df, zf, uf] = ef;
          const Xf = null === (af = bf.i[ff(tf + Df, If + zf, Lf + uf)]) || void 0 === af ? void 0 : af.meta;
          (null === Xf || void 0 === Xf ? void 0 : Xf.rootId) === Ef && Xf.rot === df && (sf |= 1 << nf)
        })), (0, bf.l)((0, ef.e)(af, df, sf))
      }
    }, ...nf.b.map((ff => new Ef.c(ff))), new class {
      constructor() {
        this.reshapeOffsets = Tf
      }
      handles(ff) {
        const tf = Of(ff);
        return Uf.has(tf) || tf === Xf.j
      }
      affects(ff) {
        const tf = Of(ff);
        return Jf.has(tf) || rf.has(tf) || tf === Cf || tf === Xf.j || void 0 !== Xf.d[tf]
      }
      shape(ff, tf, If, ef, Lf, nf) {
        const {
          rootName: Ef,
          rot: af
        } = bf.i[Lf].meta;
        return Ef === Xf.j ? nf ? Lf : function(ff, tf, If, ef, Lf) {
          const [nf, Ef] = Xf.f[Lf - 1];
          for (let af = 1; af <= Xf.G; af++) {
            const [df, sf] = [tf - nf * af, ef - Ef * af], Df = ff(df, If, sf);
            if (Of(Df) === Xf.j && bf.i[Df].meta.rot === Lf && of(tf, If, ef, df, sf)) return (0, bf.l)((0, Xf.Z)(Lf, !kf(Df)))
          }
          return (0, bf.l)((0, Xf.Z)(Lf, !1))
        }(ff, tf, If, ef, af) : (0, bf.l)((0, Xf.J)(Ef, af, function(ff, tf, If, ef, Lf) {
          const [nf, Ef] = Xf.f[Lf - 1], af = (Lf, nf) => function(ff, tf, If) {
            var ef;
            const Lf = null === (ef = bf.i[ff]) || void 0 === ef ? void 0 : ef.meta;
            if (!Lf) return !1;
            const nf = Lf.rootName,
              Ef = Jf.has(nf) || kf(ff);
            if (!Ef && !rf.has(nf) && nf !== Cf) return !1;
            const [af, df] = Xf.f[Lf.rot - 1];
            if (Ef && af === -tf && df === -If) return !0;
            if (rf.has(nf)) return af === tf && df === If;
            const sf = bf.i[ff].name;
            return (nf === Cf ? (0, Xf.X)(sf, af, df) : nf === wf ? [(0, Xf.N)(sf, af, df)] : []).some((ff => {
              let [bf, ef] = ff;
              return bf === -tf && ef === -If
            }))
          }(ff(tf + Lf, If, ef + nf), Lf, nf), df = ff(tf - nf, If, ef - Ef), sf = Of(df) === Cf && bf.i[df].meta.rot === Lf, Df = 1 === Xf.d[Of(ff(tf, If - 1, ef))] || -1 === Xf.d[Of(ff(tf, If + 1, ef))];
          if (Df || sf || af(-nf, -Ef)) return null;
          const zf = af(-Ef, nf),
            uf = af(Ef, -nf);
          if (zf === uf) return null;
          return zf ? "turnLeft" : "turnRight"
        }(ff, tf, If, ef, af)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Bf, this.rootId = (0, bf.l)(lf.l)
      }
      handles(ff) {
        var tf;
        return (null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.meta.rootId) === this.rootId
      }
      affects(ff) {
        return this.handles(ff)
      }
      shape(ff, tf, If, ef, Lf, nf, Ef) {
        const af = Qf(Lf);
        return nf ? (0, bf.l)(Af(af.rot, this.reshapedHalf(ff, tf, If, ef, af))) : (0, bf.l)(Af(af.rot, Ef ? null : this.placedHalf(ff, tf, If, ef, af.rot)))
      }
      placedHalf(ff, tf, If, bf, ef) {
        const [Lf, nf] = Kf.e[ef];
        for (const [Ef, af] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const df = tf + af * Lf,
            sf = bf + af * nf,
            Df = Yf(ff, df, If, sf);
          if (null !== Df && Df.rot === ef && (null === Df.half || !Sf(ff, df, If, sf, Df))) return Ef
        }
        return null
      }
      reshapedHalf(ff, tf, If, bf, ef) {
        if (null !== ef.half && Sf(ff, tf, If, bf, ef)) return ef.half;
        for (const Lf of ["right", "left"]) {
          const [nf, Ef] = (0, lf.k)(ef.rot, Lf), af = Yf(ff, tf + nf, If, bf + Ef);
          if (null !== af && af.rot === ef.rot && af.half === lf.m[Lf]) return Lf
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(ff) {
        var tf;
        const If = null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.meta.rootId;
        return void 0 !== If && !0 === bf.i[If].connectedTexture
      }
      affects() {
        return !1
      }
      shape(ff, tf, If, ef, Lf, nf, Ef) {
        if (nf) return Lf;
        const {
          rootId: af,
          rootName: df
        } = bf.i[Lf].meta;
        return Ef ? (0, bf.l)((0, Vf.g)(df)) : af
      }
    }, new jf.d];

    function Pf(ff, tf, If, bf, ef) {
      let Lf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        nf = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const Ef of Rf)
        if (Ef.handles(ef)) return Ef.shape(ff, tf, If, bf, ef, Lf, nf);
      return ef
    }

    function yf(ff) {
      for (const bf of Rf) {
        var tf, If;
        if (bf.handles(ff)) return null !== (tf = null === (If = bf.placedBy) || void 0 === If ? void 0 : If.call(bf, ff)) && void 0 !== tf ? tf : null
      }
      return null
    }
  },
  43320: (ff, tf, If) => {
    If.d(tf, {
      d: () => lf,
      h: () => rf,
      k: () => Jf
    });
    var bf = If(11847),
      ef = If(11860),
      Lf = If(11925),
      nf = If(43324),
      Ef = If(11918);
    const af = (0, nf.C)("pipe"),
      df = (0, nf.C)("tank"),
      sf = (0, nf.C)("port"),
      Df = "Reactor Port";

    function zf(ff, tf, If) {
      const bf = new Set([Lf.h, Lf.e, Df, ...tf, ...If, ...ff ? [nf.j] : []]);
      return {
        makers: new Set(tf),
        roots: bf
      }
    }
    const uf = {
        water: zf(!0, ["Condenser"], ["Centrifuge", "Synthesizer", nf.d]),
        cryo: zf(!1, [nf.d], [])
      },
      Xf = new Set([...uf.water.roots, ...uf.cryo.roots]),
      of = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Cf = ef.f.map((ff => of [ff])),
      wf = Cf.map((ff => {
        let [tf, If, bf] = ff;
        return nf.q.findIndex((ff => {
          let [ef, Lf, nf] = ff;
          return ef === tf && Lf === If && nf === bf
        }))
      }));

    function Uf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const If = bf.i[ff],
        ef = null === If || void 0 === If ? void 0 : If.meta.rootName,
        zf = uf[tf];
      if (!ef || !zf.roots.has(ef)) return null;
      if ((0, Lf.n)(ef)) return (0, nf.A)(If.name) === tf ? af : null;
      if (ef === nf.j) return df;
      if (ef === Df) return If.name.endsWith("|Water") ? sf : null;
      const [Xf, of] = Ef.f[(If.meta.rot || 1) - 1];
      return (0, nf.C)(zf.makers.has(ef) ? "maker" : "user", [-Xf, 0, -of])
    }

    function Jf(ff, tf, If, ef) {
      let Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Ef
      } = uf[Lf];
      return Cf.some(((df, sf) => {
        var Df, zf;
        let [uf, Xf, of] = df;
        const Cf = ff(tf + uf, If + Xf, ef + of),
          Jf = Uf(Cf, Lf);
        return null !== Jf && Ef.has(null !== (Df = null === (zf = bf.i[Cf]) || void 0 === zf ? void 0 : zf.meta.rootName) && void 0 !== Df ? Df : "") && !(0, nf.D)(af, Jf, wf[sf])
      }))
    }

    function rf(ff) {
      const tf = bf.i[ff];
      return tf ? (0, nf.A)(tf.name) : null
    }
    let Tf = null;

    function Of(ff) {
      if (!Tf) {
        Tf = new Map;
        for (const ff of ["water", "cryo"])
          for (let tf = 0; tf < 64; tf++)
            for (const If of [!1, !0]) Tf.set((0, Lf.p)(ff, tf, If), {
              sD: ff,
              mask: tf,
              full: If
            })
      }
      return Tf.get(ff)
    }
    const kf = new Map(Array.from({
      length: Lf.l + 1
    }, ((ff, tf) => [(0, Lf.s)(tf), tf])));

    function Kf(ff, tf, If, ef, Lf, nf) {
      return Cf.some(((Ef, af) => {
        var df, sf, Df;
        let [zf, uf, Xf] = Ef;
        if (0 === (nf >> af & 1)) return !1;
        const of = null !== (df = null === (sf = bf.i[ff(tf + zf, If + uf, ef + Xf)]) || void 0 === sf ? void 0 : sf.name) && void 0 !== df ? df : "", Cf = Of(of);
        return Cf ? Cf.sD === Lf && Cf.full : (null !== (Df = function(ff) {
          var tf;
          return null !== (tf = kf.get(ff)) && void 0 !== tf ? tf : null
        }(of)) && void 0 !== Df ? Df : 0) > 0
      }))
    }
    class lf {
      constructor() {
        this.reshapeOffsets = Cf
      }
      handles(ff) {
        return null !== rf(ff)
      }
      affects(ff) {
        var tf, If;
        return Xf.has(null !== (tf = null === (If = bf.i[ff]) || void 0 === If ? void 0 : If.meta.rootName) && void 0 !== tf ? tf : "")
      }
      placedBy(ff) {
        var tf;
        return (null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.meta.rootName) === Lf.e ? Lf.h : null
      }
      shape(ff, tf, If, ef, Ef, df) {
        var sf, Df, zf;
        const uf = null !== (sf = null === (Df = bf.i[Ef]) || void 0 === Df ? void 0 : Df.name) && void 0 !== sf ? sf : "",
          Xf = df || uf !== Lf.h ? null !== (zf = (0, nf.A)(uf)) && void 0 !== zf ? zf : "water" : function(ff, tf, If, bf) {
            return Cf.some(((ef, Lf) => {
              let [Ef, df, sf] = ef;
              const Df = Uf(ff(tf + Ef, If + df, bf + sf), "cryo");
              return null !== Df && "port" !== Df.kind && (0, nf.D)(af, Df, wf[Lf])
            })) ? "cryo" : "water"
          }(ff, tf, If, ef),
          of = function(ff, tf, If, bf) {
            let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Lf = 0;
            return Cf.forEach(((Ef, df) => {
              let [sf, Df, zf] = Ef;
              const uf = Uf(ff(tf + sf, If + Df, bf + zf), ef);
              uf && (0, nf.D)(af, uf, wf[df]) && (Lf |= 1 << df)
            })), Lf
          }(ff, tf, If, ef, Xf),
          Jf = df ? function(ff) {
            var tf;
            return !0 === (null === (tf = Of(ff)) || void 0 === tf ? void 0 : tf.full)
          }(uf) : Kf(ff, tf, If, ef, Xf, of);
        return (0, bf.l)((0, Lf.p)(Xf, of, Jf))
      }
    }
  },
  43089: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      e: () => Lf
    });
    const bf = ["Chest", "Loot Chest", "Moonstone Chest"],
      ef = [{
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

    function Lf(ff) {
      return ef.find((tf => tf.exactMatch ? ff === tf.name : ff.includes(tf.name)))
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);