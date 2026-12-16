export const id = 363;
export const ids = [363];
export const modules = {
  45500: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => tw,
      e: () => Fw,
      h: () => Lw,
      k: () => Dw,
      m: () => jw,
      n: () => pw,
      p: () => ow
    });
    const Fw = 1.001,
      Dw = .501,
      uw = .025,
      jw = .75,
      pw = .375,
      ow = 1 - (1 - jw) / (1 - pw);
    const Lw = .08,
      Kw = 4;

    function tw() {
      const ww = Dw,
        Pw = uw,
        Uw = ww - Pw / 2,
        Fw = (2 * ww - 2 * Pw) / (2 * Kw - 1),
        jw = [];
      for (const Dw of [-Uw, Uw])
        for (const uw of [-Uw, Uw])
          for (let Uw = 0; Uw < Kw; Uw++) {
            const pw = -ww + Pw + Fw * (2 * Uw + .5);
            jw.push([Fw, Pw, Pw, pw, Dw, uw]), jw.push([Pw, Fw, Pw, Dw, pw, uw]), jw.push([Pw, Pw, Fw, Dw, uw, pw])
          }
      for (const Dw of [-Uw, Uw])
        for (const ww of [-Uw, Uw])
          for (const Fw of [-Uw, Uw]) jw.push([Pw, Pw, Pw, Dw, ww, Fw]);
      return jw
    }
  },
  45532: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      C: () => aw,
      F: () => sw,
      I: () => ew,
      K: () => Ew,
      N: () => gw,
      P: () => Dw,
      d: () => Kw,
      f: () => ow,
      h: () => nw,
      i: () => Lw,
      l: () => pw,
      o: () => jw,
      p: () => uw,
      s: () => Qw,
      v: () => Aw,
      y: () => lw
    });
    var Fw = Uw(12897);

    function Dw(ww) {
      return Math.floor(ww).toLocaleString("en-US")
    }
    const uw = 2e3,
      jw = .005,
      pw = .001,
      ow = 2,
      Lw = "Fluid Tank",
      Kw = "Coolant Mixer",
      tw = 144;

    function ew(ww) {
      const Pw = ww.split("|")[0];
      return (0, Fw.j)(Pw) ? Pw === Fw.b ? "cryo" : "water" : null
    }
    const Qw = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      hw = 63;

    function Ew(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Uw = Pw ? function(ww, Pw, Uw) {
        const Fw = Qw.findIndex((Fw => {
          let [Dw, uw, jw] = Fw;
          return Dw === ww && uw === Pw && jw === Uw
        }));
        return Fw < 0 ? 0 : 1 << Fw
      }(Pw[0], Pw[1], Pw[2]) : 0;
      return "maker" === ww ? {
        kind: ww,
        faces: Uw
      } : "user" === ww ? {
        kind: ww,
        faces: hw & ~Uw
      } : {
        kind: ww,
        faces: hw
      }
    }

    function Zw(ww) {
      return "pipe" === ww || "tank" === ww || "maker" === ww
    }

    function gw(ww, Pw, Uw) {
      return 0 !== (ww.faces & 1 << Uw) && 0 !== (Pw.faces & 1 << (1 ^ Uw)) && (Zw(ww.kind) || Zw(Pw.kind))
    }
    const Ww = (ww, Pw, Uw, Fw) => ({
        input: ww,
        inputAmount: Fw,
        output: Pw,
        outputAmount: Uw
      }),
      nw = {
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
          recipes: [Ww("Uranium Grit", "Uranium Pellet", 1, 12), Ww("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Ww("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: tw,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function sw(ww, Pw) {
      return 1e3 * (null !== Pw && void 0 !== Pw ? Pw : 0) / ww.opMs
    }

    function aw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Uw = sw(nw["Coolant Mixer"], tw) * Pw;
      return ww <= 0 ? 0 : Math.ceil(ww / Uw - 1e-9)
    }
    const Aw = "baf2Water",
      lw = "baf2WaterRequest"
  },
  45518: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Gw,
      h: () => vw
    });
    var Fw = Uw(12813),
      Dw = Uw(12847);
    const uw = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var jw = Uw(12859),
      pw = Uw(45367),
      ow = Uw(12857);
    const Lw = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Kw(ww) {
      let [Pw, Uw] = ww;
      return [-Uw, Pw]
    }

    function tw(ww, Pw) {
      return ww[0] === Pw[0] && ww[1] === Pw[1]
    }

    function ew(ww, Pw) {
      return ww[0] * Pw[0] + ww[1] * Pw[1] === 0
    }
    const Qw = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var hw = Uw(12887);

    function Ew(ww, Pw, Uw, Fw, Dw) {
      return Pw < hw.v || Pw >= hw.v + hw.w || Math.floor(ww / hw.D) === Math.floor(Fw / hw.D) && Math.floor(Uw / hw.D) === Math.floor(Dw / hw.D)
    }
    const Zw = "Splitter",
      gw = "Sorting Gate",
      Ww = new Set(hw.Q),
      nw = new Set([...hw.Q, "Belt Loader", "Fast Loader", gw]),
      sw = new Set(hw.A),
      aw = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Aw(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = Fw.h[ww]) || void 0 === Uw ? void 0 : Uw.meta.rootName) && void 0 !== Pw ? Pw : ""
    }

    function lw(ww) {
      return Aw(ww) === hw.k && (0, hw._)(Fw.h[ww].name)
    }
    var dw = Uw(12851),
      Hw = Uw(12868);
    const qw = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Mw(ww) {
      var Pw, Uw;
      const Dw = null === (Pw = Fw.h[ww]) || void 0 === Pw ? void 0 : Pw.meta;
      return (null === Dw || void 0 === Dw ? void 0 : Dw.rootName) !== Hw.j ? null : {
        rot: null !== (Uw = Dw.rot) && void 0 !== Uw ? Uw : 1,
        half: (0, Hw.c)(Dw.rootName, Dw.metaStr)
      }
    }

    function mw(ww, Pw, Uw, Fw) {
      return Mw(ww(Pw, Uw, Fw))
    }

    function fw(ww, Pw) {
      return null !== Pw ? (0, Hw.b)(Hw.j, ww, Pw) : 1 === ww ? Hw.j : `${Hw.j}|meta|rot${ww}`
    }

    function Bw(ww, Pw, Uw, Fw, Dw) {
      let {
        rot: uw,
        half: jw
      } = Dw;
      const [pw, ow] = (0, Hw.g)(uw, jw), Lw = mw(ww, Pw + pw, Uw, Fw + ow);
      return null !== Lw && Lw.rot === uw && Lw.half === Hw.n[jw]
    }
    var zw = Uw(12919);
    var Yw = Uw(45526),
      Sw = Uw(6117);

    function iw(ww) {
      const Pw = Fw.h[ww];
      if (void 0 === Pw || 0 === ww) return null;
      const {
        rootName: Uw,
        rot: Dw,
        open: uw,
        metaStr: jw
      } = Pw.meta;
      return "door" !== Fw.h[Uw].model || Uw.startsWith("_") || null === Dw || null === uw ? null : {
        root: Uw,
        rot: Dw,
        open: uw,
        hingeRight: (0, Sw.i)(jw)
      }
    }

    function kw(ww) {
      let {
        root: Pw,
        rot: Uw,
        open: Dw,
        hingeRight: uw
      } = ww;
      return uw ? (0, Fw.k)((0, Sw.n)(Pw, Uw, Dw)) : 1 !== Uw || Dw ? (0, Fw.k)(`${Pw}|meta|rot${Uw}|${Dw?"open":"closed"}`) : (0, Fw.k)(Pw)
    }
    const xw = [new class {
      constructor() {
        this.reshapeOffsets = Qw
      }
      handles(ww) {
        var Pw;
        return "Stairs" === (null === (Pw = Fw.h[ww]) || void 0 === Pw ? void 0 : Pw.model)
      }
      affects(ww) {
        return this.handles(ww)
      }
      shape(ww, Pw, Uw, Dw, uw) {
        const jw = this.stairsOf(uw),
          pw = this.cornerAt(ww, Pw, Uw, Dw, jw),
          Lw = jw.half === ow.e.top ? "top" : "bot";
        return (0, Fw.k)(`${Fw.h[uw].meta.rootName}|meta|rot${jw.rot}|${Lw}${null===pw?"":`|${pw}`}`)
      }
      stairsOf(ww) {
        const {
          rot: Pw,
          halfblockPlacement: Uw
        } = Fw.h[ww].meta;
        return {
          rot: Pw,
          half: Uw
        }
      }
      stairsAt(ww, Pw, Uw, Fw) {
        const Dw = ww(Pw, Uw, Fw);
        return this.handles(Dw) ? this.stairsOf(Dw) : null
      }
      cornerAt(ww, Pw, Uw, Fw, Dw) {
        let {
          rot: uw,
          half: jw
        } = Dw;
        const pw = Lw[uw],
          ow = Dw => {
            let [pw, ow] = Dw;
            const Lw = this.stairsAt(ww, Pw + pw, Uw, Fw + ow);
            return null !== Lw && Lw.rot === uw && Lw.half === jw
          },
          Qw = this.stairsAt(ww, Pw + pw[0], Uw, Fw + pw[1]);
        if (null !== Qw && Qw.half === jw) {
          const ww = Lw[Qw.rot];
          if (ew(pw, ww) && !ow([-ww[0], -ww[1]])) return tw(ww, Kw(pw)) ? "outerLeft" : "outerRight"
        }
        const hw = this.stairsAt(ww, Pw - pw[0], Uw, Fw - pw[1]);
        if (null !== hw && hw.half === jw) {
          const ww = Lw[hw.rot];
          if (ew(pw, ww) && !ow(ww)) return tw(ww, Kw(pw)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = uw, this.rootIds = new Set(Dw.j.map((ww => (0, Fw.k)(ww))))
      }
      handles(ww) {
        var Pw;
        const Uw = null === (Pw = Fw.h[ww]) || void 0 === Pw ? void 0 : Pw.meta;
        return void 0 !== Uw && this.rootIds.has(Uw.rootId)
      }
      affects(ww) {
        return this.handles(ww)
      }
      placedBy(ww) {
        return Fw.h[ww].meta.rootName === Dw.u ? null : Dw.u
      }
      shape(ww, Pw, Uw, uw, jw) {
        const {
          rootId: pw,
          rootName: ow,
          rot: Lw
        } = Fw.h[jw].meta;
        let Kw = 0;
        return Dw.z[Lw].forEach(((Dw, jw) => {
          var ow;
          let [tw, ew, Qw] = Dw;
          const hw = null === (ow = Fw.h[ww(Pw + tw, Uw + ew, uw + Qw)]) || void 0 === ow ? void 0 : ow.meta;
          (null === hw || void 0 === hw ? void 0 : hw.rootId) === pw && hw.rot === Lw && (Kw |= 1 << jw)
        })), (0, Fw.k)((0, Dw.g)(ow, Lw, Kw))
      }
    }, ...jw.d.map((ww => new pw.d(ww))), new class {
      constructor() {
        this.reshapeOffsets = aw
      }
      handles(ww) {
        const Pw = Aw(ww);
        return Ww.has(Pw) || Pw === hw.k
      }
      affects(ww) {
        const Pw = Aw(ww);
        return nw.has(Pw) || sw.has(Pw) || Pw === Zw || Pw === hw.k || void 0 !== hw.e[Pw]
      }
      shape(ww, Pw, Uw, Dw, uw, jw) {
        const {
          rootName: pw,
          rot: ow
        } = Fw.h[uw].meta;
        return pw === hw.k ? jw ? uw : function(ww, Pw, Uw, Dw, uw) {
          const [jw, pw] = hw.g[uw - 1];
          for (let ow = 1; ow <= hw.P; ow++) {
            const [Lw, Kw] = [Pw - jw * ow, Dw - pw * ow], tw = ww(Lw, Uw, Kw);
            if (Aw(tw) === hw.k && Fw.h[tw].meta.rot === uw && Ew(Pw, Uw, Dw, Lw, Kw)) return (0, Fw.k)((0, hw.gb)(uw, !lw(tw)))
          }
          return (0, Fw.k)((0, hw.gb)(uw, !1))
        }(ww, Pw, Uw, Dw, ow) : (0, Fw.k)((0, hw.S)(pw, ow, function(ww, Pw, Uw, Dw, uw) {
          const [jw, pw] = hw.g[uw - 1], ow = (uw, jw) => function(ww, Pw, Uw) {
            var Dw;
            const uw = null === (Dw = Fw.h[ww]) || void 0 === Dw ? void 0 : Dw.meta;
            if (!uw) return !1;
            const jw = uw.rootName,
              pw = nw.has(jw) || lw(ww);
            if (!pw && !sw.has(jw) && jw !== Zw) return !1;
            const [ow, Lw] = hw.g[uw.rot - 1];
            if (pw && ow === -Pw && Lw === -Uw) return !0;
            if (sw.has(jw)) return ow === Pw && Lw === Uw;
            const Kw = Fw.h[ww].name;
            return (jw === Zw ? (0, hw.db)(Kw, ow, Lw) : jw === gw ? [(0, hw.W)(Kw, ow, Lw)] : []).some((ww => {
              let [Fw, Dw] = ww;
              return Fw === -Pw && Dw === -Uw
            }))
          }(ww(Pw + uw, Uw, Dw + jw), uw, jw), Lw = ww(Pw - jw, Uw, Dw - pw), Kw = Aw(Lw) === Zw && Fw.h[Lw].meta.rot === uw, tw = 1 === hw.e[Aw(ww(Pw, Uw - 1, Dw))] || -1 === hw.e[Aw(ww(Pw, Uw + 1, Dw))];
          if (tw || Kw || ow(-jw, -pw)) return null;
          const ew = ow(-pw, jw),
            Qw = ow(pw, -jw);
          if (ew === Qw) return null;
          return ew ? "turnLeft" : "turnRight"
        }(ww, Pw, Uw, Dw, ow)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = qw, this.rootId = (0, Fw.k)(Hw.j)
      }
      handles(ww) {
        var Pw;
        return (null === (Pw = Fw.h[ww]) || void 0 === Pw ? void 0 : Pw.meta.rootId) === this.rootId
      }
      affects(ww) {
        return this.handles(ww)
      }
      shape(ww, Pw, Uw, Dw, uw, jw, pw) {
        const ow = Mw(uw);
        return jw ? (0, Fw.k)(fw(ow.rot, this.reshapedHalf(ww, Pw, Uw, Dw, ow))) : (0, Fw.k)(fw(ow.rot, pw ? null : this.placedHalf(ww, Pw, Uw, Dw, ow.rot)))
      }
      placedHalf(ww, Pw, Uw, Fw, Dw) {
        const [uw, jw] = dw.d[Dw];
        for (const [pw, ow] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Lw = Pw + ow * uw,
            Kw = Fw + ow * jw,
            tw = mw(ww, Lw, Uw, Kw);
          if (null !== tw && tw.rot === Dw && (null === tw.half || !Bw(ww, Lw, Uw, Kw, tw))) return pw
        }
        return null
      }
      reshapedHalf(ww, Pw, Uw, Fw, Dw) {
        if (null !== Dw.half && Bw(ww, Pw, Uw, Fw, Dw)) return Dw.half;
        for (const uw of ["right", "left"]) {
          const [jw, pw] = (0, Hw.g)(Dw.rot, uw), ow = mw(ww, Pw + jw, Uw, Fw + pw);
          if (null !== ow && ow.rot === Dw.rot && ow.half === Hw.n[uw]) return uw
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(ww) {
        var Pw;
        const Uw = null === (Pw = Fw.h[ww]) || void 0 === Pw ? void 0 : Pw.meta;
        return void 0 !== Uw && (0, zw.d)(Uw.rootName, Fw.h)
      }
      affects() {
        return !1
      }
      shape(ww, Pw, Uw, Dw, uw, jw, pw) {
        if (jw) return uw;
        const {
          rootId: ow,
          rootName: Lw
        } = Fw.h[uw].meta;
        return pw ? (0, Fw.k)((0, zw.h)(Lw)) : ow
      }
    }, new Yw.c, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(ww) {
        return null !== iw(ww)
      }
      affects() {
        return !1
      }
      shape(ww, Pw, Uw, Fw, Dw, uw, jw) {
        const pw = iw(Dw);
        if (uw || null === pw) return Dw;
        const [ow, Lw] = dw.d[pw.rot], Kw = iw(ww(Pw + ow, Uw, Fw + Lw)), tw = !jw && null !== Kw && Kw.root === pw.root && Kw.rot === pw.rot && !Kw.hingeRight;
        return kw({
          ...pw,
          hingeRight: tw
        })
      }
    }];

    function Gw(ww, Pw, Uw, Fw, Dw) {
      let uw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        jw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const pw of xw)
        if (pw.handles(Dw)) return pw.shape(ww, Pw, Uw, Fw, Dw, uw, jw);
      return Dw
    }

    function vw(ww) {
      for (const Fw of xw) {
        var Pw, Uw;
        if (Fw.handles(ww)) return null !== (Pw = null === (Uw = Fw.placedBy) || void 0 === Uw ? void 0 : Uw.call(Fw, ww)) && void 0 !== Pw ? Pw : null
      }
      return null
    }
  },
  45526: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Hw,
      f: () => sw,
      i: () => nw
    });
    var Fw = Uw(12813),
      Dw = Uw(12837),
      uw = Uw(12897),
      jw = Uw(45532),
      pw = Uw(12887);
    const ow = (0, jw.K)("pipe"),
      Lw = (0, jw.K)("tank"),
      Kw = (0, jw.K)("port"),
      tw = "Reactor Port";

    function ew(ww, Pw, Uw) {
      const Fw = new Set([uw.e, uw.b, tw, ...Pw, ...Uw, ...ww ? [jw.i] : []]);
      return {
        makers: new Set(Pw),
        roots: Fw
      }
    }
    const Qw = {
        water: ew(!0, ["Condenser"], ["Centrifuge", "Synthesizer", jw.d]),
        cryo: ew(!1, [jw.d], [])
      },
      hw = new Set([...Qw.water.roots, ...Qw.cryo.roots]),
      Ew = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Zw = Dw.f.map((ww => Ew[ww])),
      gw = Zw.map((ww => {
        let [Pw, Uw, Fw] = ww;
        return jw.s.findIndex((ww => {
          let [Dw, uw, jw] = ww;
          return Dw === Pw && uw === Uw && jw === Fw
        }))
      }));

    function Ww(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Uw = Fw.h[ww],
        Dw = null === Uw || void 0 === Uw ? void 0 : Uw.meta.rootName,
        ew = Qw[Pw];
      if (!Dw || !ew.roots.has(Dw)) return null;
      if ((0, uw.j)(Dw)) return (0, jw.I)(Uw.name) === Pw ? ow : null;
      if (Dw === jw.i) return Lw;
      if (Dw === tw) return Uw.name.endsWith("|Water") ? Kw : null;
      const [hw, Ew] = pw.g[(Uw.meta.rot || 1) - 1];
      return (0, jw.K)(ew.makers.has(Dw) ? "maker" : "user", [-hw, 0, -Ew])
    }

    function nw(ww, Pw, Uw, Dw) {
      let uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: pw
      } = Qw[uw];
      return Zw.some(((Lw, Kw) => {
        var tw, ew;
        let [Qw, hw, Ew] = Lw;
        const Zw = ww(Pw + Qw, Uw + hw, Dw + Ew),
          nw = Ww(Zw, uw);
        return null !== nw && pw.has(null !== (tw = null === (ew = Fw.h[Zw]) || void 0 === ew ? void 0 : ew.meta.rootName) && void 0 !== tw ? tw : "") && !(0, jw.N)(ow, nw, gw[Kw])
      }))
    }

    function sw(ww) {
      const Pw = Fw.h[ww];
      return Pw ? (0, jw.I)(Pw.name) : null
    }
    let aw = null;

    function Aw(ww) {
      if (!aw) {
        aw = new Map;
        for (const ww of ["water", "cryo"])
          for (let Pw = 0; Pw < 64; Pw++)
            for (const Uw of [!1, !0]) aw.set((0, uw.k)(ww, Pw, Uw), {
              pe: ww,
              mask: Pw,
              full: Uw
            })
      }
      return aw.get(ww)
    }
    const lw = new Map(Array.from({
      length: uw.g + 1
    }, ((ww, Pw) => [(0, uw.n)(Pw), Pw])));

    function dw(ww, Pw, Uw, Dw, uw, jw) {
      return Zw.some(((pw, ow) => {
        var Lw, Kw, tw;
        let [ew, Qw, hw] = pw;
        if (0 === (jw >> ow & 1)) return !1;
        const Ew = null !== (Lw = null === (Kw = Fw.h[ww(Pw + ew, Uw + Qw, Dw + hw)]) || void 0 === Kw ? void 0 : Kw.name) && void 0 !== Lw ? Lw : "",
          Zw = Aw(Ew);
        return Zw ? Zw.pe === uw && Zw.full : (null !== (tw = function(ww) {
          var Pw;
          return null !== (Pw = lw.get(ww)) && void 0 !== Pw ? Pw : null
        }(Ew)) && void 0 !== tw ? tw : 0) > 0
      }))
    }
    class Hw {
      constructor() {
        this.reshapeOffsets = Zw
      }
      handles(ww) {
        return null !== sw(ww)
      }
      affects(ww) {
        var Pw, Uw;
        return hw.has(null !== (Pw = null === (Uw = Fw.h[ww]) || void 0 === Uw ? void 0 : Uw.meta.rootName) && void 0 !== Pw ? Pw : "")
      }
      placedBy(ww) {
        var Pw;
        return (null === (Pw = Fw.h[ww]) || void 0 === Pw ? void 0 : Pw.meta.rootName) === uw.b ? uw.e : null
      }
      shape(ww, Pw, Uw, Dw, pw, Lw) {
        var Kw, tw, ew;
        const Qw = null !== (Kw = null === (tw = Fw.h[pw]) || void 0 === tw ? void 0 : tw.name) && void 0 !== Kw ? Kw : "",
          hw = Lw || Qw !== uw.e ? null !== (ew = (0, jw.I)(Qw)) && void 0 !== ew ? ew : "water" : function(ww, Pw, Uw, Fw) {
            return Zw.some(((Dw, uw) => {
              let [pw, Lw, Kw] = Dw;
              const tw = Ww(ww(Pw + pw, Uw + Lw, Fw + Kw), "cryo");
              return null !== tw && "port" !== tw.kind && (0, jw.N)(ow, tw, gw[uw])
            })) ? "cryo" : "water"
          }(ww, Pw, Uw, Dw),
          Ew = function(ww, Pw, Uw, Fw) {
            let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              uw = 0;
            return Zw.forEach(((pw, Lw) => {
              let [Kw, tw, ew] = pw;
              const Qw = Ww(ww(Pw + Kw, Uw + tw, Fw + ew), Dw);
              Qw && (0, jw.N)(ow, Qw, gw[Lw]) && (uw |= 1 << Lw)
            })), uw
          }(ww, Pw, Uw, Dw, hw),
          nw = Lw ? function(ww) {
            var Pw;
            return !0 === (null === (Pw = Aw(ww)) || void 0 === Pw ? void 0 : Pw.full)
          }(Qw) : dw(ww, Pw, Uw, Dw, hw, Ew);
        return (0, Fw.k)((0, uw.k)(hw, Ew, nw))
      }
    }
  },
  45324: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      i: () => uw
    });
    const Fw = ["Chest", "Loot Chest", "Moonstone Chest"],
      Dw = [{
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

    function uw(ww) {
      return Dw.find((Pw => Pw.exactMatch ? ww === Pw.name : ww.includes(Pw.name)))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);