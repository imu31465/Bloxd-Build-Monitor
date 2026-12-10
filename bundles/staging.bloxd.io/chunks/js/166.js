export const id = 166;
export const ids = [166];
export const modules = {
  9117: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => GN,
      g: () => sN,
      h: () => wN,
      i: () => iN
    });
    var tN = eN(9126);
    const ON = 8,
      VN = 3,
      uN = 1,
      KN = 2,
      HN = 4,
      FN = 8,
      fN = 16,
      rN = 32,
      dN = 64,
      LN = 128,
      BN = 256,
      jN = 512,
      TN = 1024,
      hN = 2048,
      RN = 16384,
      XN = 32768,
      YN = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", tN.m, tN.j];

    function gN(NN) {
      if (!NN) return 0;
      const nN = YN.indexOf(NN);
      if (nN <= 0) throw new Error(`"${NN}" is not a shader pack hook function`);
      return nN
    }

    function JN(NN) {
      if (0 === NN) return null;
      const nN = YN[NN];
      if (void 0 === nN) throw new Error(`${NN} is not a shader pack hook function id`);
      return nN
    }

    function iN(NN) {
      const nN = tN.c.length;
      return {
        strict: NN >= nN,
        program: tN.c[NN % nN]
      }
    }

    function wN(NN) {
      return Number(NN.strict) * tN.c.length + tN.c.indexOf(NN.program)
    }

    function ZN(NN) {
      return "" === NN ? [] : NN.split(" ")
    }

    function bN(NN) {
      if (null === NN) return 0;
      if (NN === tN.m) return BN;
      if (NN === tN.j) return jN;
      throw new Error(`"${NN}" is not what bloxdSky calls`)
    }

    function GN(NN) {
      const nN = {
        variantFlags: new Uint16Array(ON),
        hooks: new Uint8Array(ON * VN),
        moduleCodes: Array(ON).fill(""),
        reads: Array(2 * ON).fill("")
      };
      for (const eN of NN) {
        const NN = wN(eN.key),
          tN = (NN, nN) => null === eN.hooks.surface || eN.reads.fragment.includes(NN) ? 0 : nN;
        nN.variantFlags[NN] = (eN.sceneDepth ? uN : 0) | (eN.movesVertices ? KN : 0) | (eN.sunShadow ? HN : 0) | (eN.airShadow ? FN : 0) | (eN.discards ? fN : 0) | tN("localPosition", rN) | tN("enchantSpeed", dN) | tN("enchantTier", LN) | bN(eN.sky) | (eN.noise ? TN : 0) | (eN.stars ? hN : 0) | (eN.texel ? RN : 0) | (eN.skyCells ? XN : 0), nN.hooks[NN * VN] = gN(eN.hooks.vertex), nN.hooks[NN * VN + 1] = gN(eN.hooks.surface), nN.hooks[NN * VN + 2] = gN(eN.hooks.light), nN.moduleCodes[NN] = eN.moduleCode, nN.reads[2 * NN] = eN.reads.vertex.join(" "), nN.reads[2 * NN + 1] = eN.reads.fragment.join(" ")
      }
      if (NN.some((NN => void 0 !== NN.retryModuleCode))) {
        const eN = Array(ON).fill("");
        for (const nN of NN) eN[wN(nN.key)] = nN.retryModuleCode ?? "";
        nN.moduleCodes.push(...eN)
      }
      return nN
    }

    function sN(NN) {
      const {
        hooks: nN,
        moduleCodes: eN,
        reads: rN
      } = NN;
      return Array.from(NN.variantFlags, ((NN, dN) => {
        const LN = dN * VN,
          YN = eN[ON + dN];
        return {
          key: iN(dN),
          hooks: {
            vertex: JN(nN[LN]),
            surface: JN(nN[LN + 1]),
            light: JN(nN[LN + 2])
          },
          moduleCode: eN[dN],
          sceneDepth: 0 !== (NN & uN),
          sunShadow: 0 !== (NN & HN),
          airShadow: 0 !== (NN & FN),
          movesVertices: 0 !== (NN & KN),
          discards: 0 !== (NN & fN),
          sky: 0 !== (NN & BN) ? tN.m : 0 !== (NN & jN) ? tN.j : null,
          noise: 0 !== (NN & TN),
          stars: 0 !== (NN & hN),
          texel: 0 !== (NN & RN),
          skyCells: 0 !== (NN & XN),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(eN[dN]),
          reads: {
            vertex: ZN(rN[2 * dN]),
            fragment: ZN(rN[2 * dN + 1])
          },
          ...YN ? {
            retryModuleCode: YN
          } : {}
        }
      }))
    }
  },
  40128: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => HN,
      C: () => uN,
      F: () => XN,
      H: () => TN,
      I: () => hN,
      M: () => RN,
      e: () => ON,
      g: () => tN,
      k: () => jN,
      m: () => LN,
      o: () => YN,
      p: () => fN,
      q: () => rN,
      u: () => VN,
      v: () => FN,
      w: () => KN
    });
    const tN = 3,
      ON = 0,
      VN = 1,
      uN = 2,
      KN = {
        uniform: 3,
        dL: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      HN = 10,
      FN = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      fN = {
        texture: 14,
        sampler: 15
      },
      rN = 256,
      dN = "BloxdPackInputs",
      LN = "bloxdPackInputs",
      BN = [{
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
      jN = 80;

    function TN() {
      const NN = BN.map((NN => {
          let {
            name: nN,
            type: eN
          } = NN;
          return `    ${nN}: ${eN},\n`
        })).join(""),
        nN = `@group(${tN})`,
        eN = fN;
      return `struct ${dN} {\n${NN}}\n${nN} @binding(${ON}) var<uniform> ${LN}: ${dN};\n${nN} @binding(${eN.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${nN} @binding(${eN.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function hN() {
      const NN = new Uint8Array(rN * rN * 4);
      for (let nN = 0; nN < NN.length; nN++) {
        let eN = nN ^ nN >>> 16;
        eN = Math.imul(eN, 2146121005), eN ^= eN >>> 15, eN = Math.imul(eN, 2221713035), NN[nN] = (eN ^ eN >>> 16) >>> 24
      }
      return NN
    }

    function RN(NN, nN) {
      const eN = new DataView(NN, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, jN),
        [tN, ON, VN, uN, KN, HN] = BN;
      eN.setFloat32(tN.offset, nN.seconds, !0), eN.setUint32(ON.offset, nN.lit ? 1 : 0, !0);
      for (let FN = 0; FN < 3; FN++) eN.setInt32(VN.offset + 4 * FN, nN.renderOffset[FN], !0), eN.setFloat32(uN.offset + 4 * FN, nN.sunDirection[FN], !0), eN.setFloat32(KN.offset + 4 * FN, nN.eyePosition[FN], !0), eN.setFloat32(HN.offset + 4 * FN, nN.shadowDirection[FN], !0)
    }

    function XN(NN) {
      const nN = new Uint32Array(Math.max(1, NN.length));
      return NN.forEach(((NN, eN) => {
        let {
          id: tN,
          rotation: ON
        } = NN;
        nN[eN] = 65535 & tN | (3 & ON) << 16
      })), nN
    }
    const YN = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  9126: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      g: () => VN,
      j: () => uN,
      m: () => ON,
      n: () => FN,
      p: () => fN,
      s: () => KN,
      v: () => HN
    });
    const tN = ["terrain", "liquid", "model", "sky"],
      ON = "bloxdSkyLight",
      VN = "bloxdSky",
      uN = "bloxdDefaultSkyLight";

    function KN() {
      const NN = [];
      for (const nN of [!1, !0])
        for (const eN of tN) NN.push({
          strict: nN,
          program: eN
        });
      return NN
    }

    function HN(NN) {
      return `${NN.strict?"strict":"allow"}.${NN.program}`
    }

    function FN(NN) {
      return !NN.hooks.vertex && !NN.hooks.surface && !NN.hooks.light
    }

    function fN(NN, nN) {
      return "off" !== nN && (null === NN || NN.some((NN => NN.key.strict === ("strict" === nN) && !FN(NN))))
    }
  },
  57338: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      SHADER_PACK_INPUTS_BINDING: () => VN.e,
      SHADER_PACK_INPUTS_GROUP: () => VN.g,
      SHADER_PACK_INPUTS_SIZE: () => VN.k,
      SHADER_PACK_INPUTS_VAR: () => VN.m,
      SHADER_PACK_MODES: () => VN.o,
      SHADER_PACK_NOISE_BINDINGS: () => VN.p,
      SHADER_PACK_NOISE_SIZE: () => VN.q,
      SHADER_PACK_PROGRAMS: () => tN.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => VN.u,
      SHADER_PACK_SKY_BINDINGS: () => VN.v,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => VN.w,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => VN.A,
      SHADER_PACK_TEXTURES_BINDING: () => VN.C,
      SKY_ACCESSOR: () => tN.g,
      SKY_DEFAULT_ACCESSOR: () => tN.j,
      SKY_HOOK: () => tN.m,
      encodeTextureLayers: () => VN.F,
      flattenVariants: () => ON.e,
      isVariantOff: () => tN.n,
      packRunsIn: () => tN.p,
      shaderPackInputsWgsl: () => VN.H,
      shaderPackNoiseTexels: () => VN.I,
      shaderPackVariantKeys: () => tN.s,
      variantKeyId: () => tN.v,
      writeShaderPackInputs: () => VN.M
    });
    var tN = eN(9126),
      ON = eN(9117),
      VN = eN(40128)
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);