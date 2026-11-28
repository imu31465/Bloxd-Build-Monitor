export const id = 162;
export const ids = [162];
export const modules = {
  7597: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => zt,
      h: () => lt,
      k: () => it,
      m: () => rt
    });
    var dt = bt(7605);
    const qt = 6,
      Kt = 3,
      Wt = 1,
      Dt = 2,
      Qt = 4,
      Ct = 8,
      Jt = 16,
      Vt = 32,
      pt = 64,
      It = 128,
      Tt = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function nt(tt) {
      if (!tt) return 0;
      const jt = Tt.indexOf(tt);
      if (jt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
      return jt
    }

    function ot(tt) {
      if (0 === tt) return null;
      const jt = Tt[tt];
      if (void 0 === jt) throw new Error(`${tt} is not a shader pack hook function id`);
      return jt
    }

    function rt(tt) {
      const jt = dt.e.length;
      return {
        strict: tt >= jt,
        program: dt.e[tt % jt]
      }
    }

    function it(tt) {
      return Number(tt.strict) * dt.e.length + dt.e.indexOf(tt.program)
    }

    function Rt(tt) {
      return "" === tt ? [] : tt.split(" ")
    }

    function zt(tt) {
      const jt = {
        variantFlags: new Uint8Array(qt),
        hooks: new Uint8Array(qt * Kt),
        moduleCodes: Array(qt).fill(""),
        reads: Array(2 * qt).fill("")
      };
      for (const bt of tt) {
        const tt = it(bt.key),
          dt = (tt, jt) => null === bt.hooks.surface || bt.reads.fragment.includes(tt) ? 0 : jt;
        jt.variantFlags[tt] = (bt.sceneDepth ? Wt : 0) | (bt.movesVertices ? Dt : 0) | (bt.sunShadow ? Qt : 0) | (bt.airShadow ? Ct : 0) | (bt.discards ? Jt : 0) | dt("localPosition", Vt) | dt("enchantSpeed", pt) | dt("enchantTier", It), jt.hooks[tt * Kt] = nt(bt.hooks.vertex), jt.hooks[tt * Kt + 1] = nt(bt.hooks.surface), jt.hooks[tt * Kt + 2] = nt(bt.hooks.light), jt.moduleCodes[tt] = bt.moduleCode, jt.reads[2 * tt] = bt.reads.vertex.join(" "), jt.reads[2 * tt + 1] = bt.reads.fragment.join(" ")
      }
      return jt
    }

    function lt(tt) {
      const {
        hooks: jt,
        moduleCodes: bt,
        reads: dt
      } = tt;
      return Array.from(tt.variantFlags, ((tt, qt) => {
        const Vt = qt * Kt;
        return {
          key: rt(qt),
          hooks: {
            vertex: ot(jt[Vt]),
            surface: ot(jt[Vt + 1]),
            light: ot(jt[Vt + 2])
          },
          moduleCode: bt[qt],
          sceneDepth: 0 !== (tt & Wt),
          sunShadow: 0 !== (tt & Qt),
          airShadow: 0 !== (tt & Ct),
          movesVertices: 0 !== (tt & Dt),
          discards: 0 !== (tt & Jt),
          reads: {
            vertex: Rt(dt[2 * qt]),
            fragment: Rt(dt[2 * qt + 1])
          }
        }
      }))
    }
  },
  42657: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Tt,
      e: () => qt,
      f: () => dt,
      j: () => pt,
      m: () => Jt,
      n: () => ot,
      o: () => Kt,
      p: () => Dt,
      r: () => Qt,
      u: () => Wt,
      w: () => nt,
      y: () => It
    });
    const dt = 3,
      qt = 0,
      Kt = 1,
      Wt = 2,
      Dt = {
        uniform: 3,
        XV: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Qt = 10,
      Ct = "BloxdPackInputs",
      Jt = "bloxdPackInputs",
      Vt = [{
        name: "seconds",
        type: "f32",
        offset: 0
      }, {
        name: "lit",
        type: "u32",
        offset: 4
      }, {
        name: "renderOffset",
        type: "vec3i",
        offset: 16
      }, {
        name: "sunDirection",
        type: "vec3f",
        offset: 32
      }, {
        name: "eyePosition",
        type: "vec3f",
        offset: 48
      }, {
        name: "shadowDirection",
        type: "vec3f",
        offset: 64
      }],
      pt = 80;

    function It() {
      const tt = Vt.map((tt => {
        let {
          name: jt,
          type: bt
        } = tt;
        return `    ${jt}: ${bt},\n`
      })).join("");
      return `struct ${Ct} {\n${tt}}\n@group(${dt}) @binding(${qt}) var<uniform> ${Jt}: ${Ct};\n`
    }

    function Tt(tt, jt) {
      const bt = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, pt),
        [dt, qt, Kt, Wt, Dt, Qt] = Vt;
      bt.setFloat32(dt.offset, jt.seconds, !0), bt.setUint32(qt.offset, jt.lit ? 1 : 0, !0);
      for (let Ct = 0; Ct < 3; Ct++) bt.setInt32(Kt.offset + 4 * Ct, jt.renderOffset[Ct], !0), bt.setFloat32(Wt.offset + 4 * Ct, jt.sjt[Ct], !0), bt.setFloat32(Dt.offset + 4 * Ct, jt.eyePosition[Ct], !0), bt.setFloat32(Qt.offset + 4 * Ct, jt.shadowDirection[Ct], !0)
    }

    function nt(tt) {
      const jt = new Uint32Array(Math.max(1, tt.length));
      return tt.forEach(((tt, bt) => {
        let {
          id: dt,
          rotation: qt
        } = tt;
        jt[bt] = 65535 & dt | (3 & qt) << 16
      })), jt
    }
    const ot = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7605: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt,
      i: () => Wt,
      m: () => Dt,
      n: () => qt,
      p: () => Kt
    });
    const dt = ["terrain", "liquid", "model"];

    function qt() {
      const tt = [];
      for (const jt of [!1, !0])
        for (const bt of dt) tt.push({
          strict: jt,
          program: bt
        });
      return tt
    }

    function Kt(tt) {
      return `${tt.strict?"strict":"allow"}.${tt.program}`
    }

    function Wt(tt) {
      return !tt.hooks.vertex && !tt.hooks.surface && !tt.hooks.light
    }

    function Dt(tt, jt) {
      return "off" !== jt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === jt) && !Wt(tt))))
    }
  },
  45260: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      SHADER_PACK_INPUTS_BINDING: () => Kt.e,
      SHADER_PACK_INPUTS_GROUP: () => Kt.f,
      SHADER_PACK_INPUTS_SIZE: () => Kt.j,
      SHADER_PACK_INPUTS_VAR: () => Kt.m,
      SHADER_PACK_MODES: () => Kt.n,
      SHADER_PACK_PROGRAMS: () => dt.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Kt.o,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Kt.p,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Kt.r,
      SHADER_PACK_TEXTURES_BINDING: () => Kt.u,
      encodeTextureLayers: () => Kt.w,
      flattenVariants: () => qt.e,
      isVariantOff: () => dt.i,
      packRunsIn: () => dt.m,
      shaderPackInputsWgsl: () => Kt.y,
      shaderPackVariantKeys: () => dt.n,
      variantKeyId: () => dt.p,
      writeShaderPackInputs: () => Kt.A
    });
    var dt = bt(7605),
      qt = bt(7597),
      Kt = bt(42657)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);