export const id = 161;
export const ids = [161];
export const modules = {
  8407: (II, RI, sI) => {
    sI.d(RI, {
      e: () => rI,
      h: () => dI,
      j: () => pI,
      n: () => HI
    });
    var WI = sI(8410);
    const QI = 8,
      TI = 3,
      eI = 1,
      gI = 2,
      MI = 4,
      OI = 8,
      lI = 16,
      AI = 32,
      cI = 64,
      zI = 128,
      JI = 256,
      qI = 512,
      XI = 1024,
      wI = 2048,
      EI = 16384,
      kI = 32768,
      bI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", WI.j, WI.f];

    function xI(II) {
      if (!II) return 0;
      const RI = bI.indexOf(II);
      if (RI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
      return RI
    }

    function SI(II) {
      if (0 === II) return null;
      const RI = bI[II];
      if (void 0 === RI) throw new Error(`${II} is not a shader pack hook function id`);
      return RI
    }

    function HI(II) {
      const RI = WI.b.length;
      return {
        strict: II >= RI,
        program: WI.b[II % RI]
      }
    }

    function pI(II) {
      return Number(II.strict) * WI.b.length + WI.b.indexOf(II.program)
    }

    function vI(II) {
      return "" === II ? [] : II.split(" ")
    }

    function KI(II) {
      if (null === II) return 0;
      if (II === WI.j) return JI;
      if (II === WI.f) return qI;
      throw new Error(`"${II}" is not what bloxdSky calls`)
    }

    function rI(II) {
      const RI = {
        variantFlags: new Uint16Array(QI),
        hooks: new Uint8Array(QI * TI),
        moduleCodes: Array(QI).fill(""),
        reads: Array(2 * QI).fill("")
      };
      for (const sI of II) {
        const II = pI(sI.key),
          WI = (II, RI) => null === sI.hooks.surface || sI.reads.fragment.includes(II) ? 0 : RI;
        RI.variantFlags[II] = (sI.sceneDepth ? eI : 0) | (sI.movesVertices ? gI : 0) | (sI.sunShadow ? MI : 0) | (sI.airShadow ? OI : 0) | (sI.discards ? lI : 0) | WI("localPosition", AI) | WI("enchantSpeed", cI) | WI("enchantTier", zI) | KI(sI.sky) | (sI.noise ? XI : 0) | (sI.stars ? wI : 0) | (sI.texel ? EI : 0) | (sI.skyCells ? kI : 0), RI.hooks[II * TI] = xI(sI.hooks.vertex), RI.hooks[II * TI + 1] = xI(sI.hooks.surface), RI.hooks[II * TI + 2] = xI(sI.hooks.light), RI.moduleCodes[II] = sI.moduleCode, RI.reads[2 * II] = sI.reads.vertex.join(" "), RI.reads[2 * II + 1] = sI.reads.fragment.join(" ")
      }
      return RI
    }

    function dI(II) {
      const {
        hooks: RI,
        moduleCodes: sI,
        reads: QI
      } = II;
      return Array.from(II.variantFlags, ((II, AI) => {
        const cI = AI * TI;
        return {
          key: HI(AI),
          hooks: {
            vertex: SI(RI[cI]),
            surface: SI(RI[cI + 1]),
            light: SI(RI[cI + 2])
          },
          moduleCode: sI[AI],
          sceneDepth: 0 !== (II & eI),
          sunShadow: 0 !== (II & MI),
          airShadow: 0 !== (II & OI),
          movesVertices: 0 !== (II & gI),
          discards: 0 !== (II & lI),
          sky: 0 !== (II & JI) ? WI.j : 0 !== (II & qI) ? WI.f : null,
          noise: 0 !== (II & XI),
          stars: 0 !== (II & wI),
          texel: 0 !== (II & EI),
          skyCells: 0 !== (II & kI),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(sI[AI]),
          reads: {
            vertex: vI(QI[2 * AI]),
            fragment: vI(QI[2 * AI + 1])
          }
        }
      }))
    }
  },
  39266: (II, RI, sI) => {
    sI.d(RI, {
      A: () => MI,
      E: () => eI,
      F: () => kI,
      H: () => XI,
      L: () => wI,
      O: () => EI,
      c: () => QI,
      g: () => WI,
      i: () => qI,
      j: () => zI,
      n: () => bI,
      r: () => lI,
      u: () => AI,
      v: () => TI,
      y: () => OI,
      z: () => gI
    });
    const WI = 3,
      QI = 0,
      TI = 1,
      eI = 2,
      gI = {
        uniform: 3,
        Pc: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      MI = 10,
      OI = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      lI = {
        texture: 14,
        sampler: 15
      },
      AI = 256,
      cI = "BloxdPackInputs",
      zI = "bloxdPackInputs",
      JI = [{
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
      qI = 80;

    function XI() {
      const II = JI.map((II => {
          let {
            name: RI,
            type: sI
          } = II;
          return `    ${RI}: ${sI},\n`
        })).join(""),
        RI = `@group(${WI})`,
        sI = lI;
      return `struct ${cI} {\n${II}}\n${RI} @binding(${QI}) var<uniform> ${zI}: ${cI};\n${RI} @binding(${sI.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${RI} @binding(${sI.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function wI() {
      const II = new Uint8Array(AI * AI * 4);
      for (let RI = 0; RI < II.length; RI++) {
        let sI = RI ^ RI >>> 16;
        sI = Math.imul(sI, 2146121005), sI ^= sI >>> 15, sI = Math.imul(sI, 2221713035), II[RI] = (sI ^ sI >>> 16) >>> 24
      }
      return II
    }

    function EI(II, RI) {
      const sI = new DataView(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, qI),
        [WI, QI, TI, eI, gI, MI] = JI;
      sI.setFloat32(WI.offset, RI.seconds, !0), sI.setUint32(QI.offset, RI.lit ? 1 : 0, !0);
      for (let OI = 0; OI < 3; OI++) sI.setInt32(TI.offset + 4 * OI, RI.renderOffset[OI], !0), sI.setFloat32(eI.offset + 4 * OI, RI.sunDirection[OI], !0), sI.setFloat32(gI.offset + 4 * OI, RI.eyePosition[OI], !0), sI.setFloat32(MI.offset + 4 * OI, RI.shadowDirection[OI], !0)
    }

    function kI(II) {
      const RI = new Uint32Array(Math.max(1, II.length));
      return II.forEach(((II, sI) => {
        let {
          id: WI,
          rotation: QI
        } = II;
        RI[sI] = 65535 & WI | (3 & QI) << 16
      })), RI
    }
    const bI = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8410: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      e: () => TI,
      f: () => eI,
      j: () => QI,
      n: () => OI,
      q: () => lI,
      s: () => gI,
      t: () => MI
    });
    const WI = ["terrain", "liquid", "model", "sky"],
      QI = "bloxdSkyLight",
      TI = "bloxdSky",
      eI = "bloxdDefaultSkyLight";

    function gI() {
      const II = [];
      for (const RI of [!1, !0])
        for (const sI of WI) II.push({
          strict: RI,
          program: sI
        });
      return II
    }

    function MI(II) {
      return `${II.strict?"strict":"allow"}.${II.program}`
    }

    function OI(II) {
      return !II.hooks.vertex && !II.hooks.surface && !II.hooks.light
    }

    function lI(II, RI) {
      return "off" !== RI && (null === II || II.some((II => II.key.strict === ("strict" === RI) && !OI(II))))
    }
  },
  55987: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      SHADER_PACK_INPUTS_BINDING: () => TI.c,
      SHADER_PACK_INPUTS_GROUP: () => TI.g,
      SHADER_PACK_INPUTS_SIZE: () => TI.i,
      SHADER_PACK_INPUTS_VAR: () => TI.j,
      SHADER_PACK_MODES: () => TI.n,
      SHADER_PACK_NOISE_BINDINGS: () => TI.r,
      SHADER_PACK_NOISE_SIZE: () => TI.u,
      SHADER_PACK_PROGRAMS: () => WI.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => TI.v,
      SHADER_PACK_SKY_BINDINGS: () => TI.y,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => TI.z,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => TI.A,
      SHADER_PACK_TEXTURES_BINDING: () => TI.E,
      SKY_ACCESSOR: () => WI.e,
      SKY_DEFAULT_ACCESSOR: () => WI.f,
      SKY_HOOK: () => WI.j,
      encodeTextureLayers: () => TI.F,
      flattenVariants: () => QI.e,
      isVariantOff: () => WI.n,
      packRunsIn: () => WI.q,
      shaderPackInputsWgsl: () => TI.H,
      shaderPackNoiseTexels: () => TI.L,
      shaderPackVariantKeys: () => WI.s,
      variantKeyId: () => WI.t,
      writeShaderPackInputs: () => TI.O
    });
    var WI = sI(8410),
      QI = sI(8407),
      TI = sI(39266)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);