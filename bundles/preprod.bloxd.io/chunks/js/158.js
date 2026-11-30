export const id = 158;
export const ids = [158];
export const modules = {
  7872: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => EC,
      c: () => xC,
      d: () => XC,
      f: () => iC
    });
    var oC = lC(7874);
    const aC = 6,
      PC = 3,
      AC = 1,
      KC = 2,
      LC = 4,
      vC = 8,
      bC = 16,
      cC = 32,
      hC = 64,
      kC = 128,
      QC = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function rC(CC) {
      if (!CC) return 0;
      const DC = QC.indexOf(CC);
      if (DC <= 0) throw new Error(`"${CC}" is not a shader pack hook function`);
      return DC
    }

    function yC(CC) {
      if (0 === CC) return null;
      const DC = QC[CC];
      if (void 0 === DC) throw new Error(`${CC} is not a shader pack hook function id`);
      return DC
    }

    function iC(CC) {
      const DC = oC.d.length;
      return {
        strict: CC >= DC,
        program: oC.d[CC % DC]
      }
    }

    function XC(CC) {
      return Number(CC.strict) * oC.d.length + oC.d.indexOf(CC.program)
    }

    function RC(CC) {
      return "" === CC ? [] : CC.split(" ")
    }

    function EC(CC) {
      const DC = {
        variantFlags: new Uint8Array(aC),
        hooks: new Uint8Array(aC * PC),
        moduleCodes: Array(aC).fill(""),
        reads: Array(2 * aC).fill("")
      };
      for (const lC of CC) {
        const CC = XC(lC.key),
          oC = (CC, DC) => null === lC.hooks.surface || lC.reads.fragment.includes(CC) ? 0 : DC;
        DC.variantFlags[CC] = (lC.sceneDepth ? AC : 0) | (lC.movesVertices ? KC : 0) | (lC.sunShadow ? LC : 0) | (lC.airShadow ? vC : 0) | (lC.discards ? bC : 0) | oC("localPosition", cC) | oC("enchantSpeed", hC) | oC("enchantTier", kC), DC.hooks[CC * PC] = rC(lC.hooks.vertex), DC.hooks[CC * PC + 1] = rC(lC.hooks.surface), DC.hooks[CC * PC + 2] = rC(lC.hooks.light), DC.moduleCodes[CC] = lC.moduleCode, DC.reads[2 * CC] = lC.reads.vertex.join(" "), DC.reads[2 * CC + 1] = lC.reads.fragment.join(" ")
      }
      return DC
    }

    function xC(CC) {
      const {
        hooks: DC,
        moduleCodes: lC,
        reads: oC
      } = CC;
      return Array.from(CC.variantFlags, ((CC, aC) => {
        const cC = aC * PC;
        return {
          key: iC(aC),
          hooks: {
            vertex: yC(DC[cC]),
            surface: yC(DC[cC + 1]),
            light: yC(DC[cC + 2])
          },
          moduleCode: lC[aC],
          sceneDepth: 0 !== (CC & AC),
          sunShadow: 0 !== (CC & LC),
          airShadow: 0 !== (CC & vC),
          movesVertices: 0 !== (CC & KC),
          discards: 0 !== (CC & bC),
          reads: {
            vertex: RC(oC[2 * aC]),
            fragment: RC(oC[2 * aC + 1])
          }
        }
      }))
    }
  },
  38342: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      d: () => oC,
      e: () => hC,
      g: () => bC,
      h: () => yC,
      j: () => PC,
      l: () => KC,
      p: () => LC,
      r: () => AC,
      t: () => rC,
      v: () => kC,
      x: () => QC
    });
    const oC = 3,
      aC = 0,
      PC = 1,
      AC = 2,
      KC = {
        uniform: 3,
        Yh: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      LC = 10,
      vC = "BloxdPackInputs",
      bC = "bloxdPackInputs",
      cC = [{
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
      hC = 80;

    function kC() {
      const CC = cC.map((CC => {
        let {
          name: DC,
          type: lC
        } = CC;
        return `    ${DC}: ${lC},\n`
      })).join("");
      return `struct ${vC} {\n${CC}}\n@group(${oC}) @binding(${aC}) var<uniform> ${bC}: ${vC};\n`
    }

    function QC(CC, DC) {
      const lC = new DataView(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hC),
        [oC, aC, PC, AC, KC, LC] = cC;
      lC.setFloat32(oC.offset, DC.seconds, !0), lC.setUint32(aC.offset, DC.lit ? 1 : 0, !0);
      for (let vC = 0; vC < 3; vC++) lC.setInt32(PC.offset + 4 * vC, DC.renderOffset[vC], !0), lC.setFloat32(AC.offset + 4 * vC, DC.ODC[vC], !0), lC.setFloat32(KC.offset + 4 * vC, DC.eyePosition[vC], !0), lC.setFloat32(LC.offset + 4 * vC, DC.shadowDirection[vC], !0)
    }

    function rC(CC) {
      const DC = new Uint32Array(Math.max(1, CC.length));
      return CC.forEach(((CC, lC) => {
        let {
          id: oC,
          rotation: aC
        } = CC;
        DC[lC] = 65535 & oC | (3 & aC) << 16
      })), DC
    }
    const yC = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7874: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      g: () => AC,
      j: () => KC,
      l: () => aC,
      m: () => PC
    });
    const oC = ["terrain", "liquid", "model"];

    function aC() {
      const CC = [];
      for (const DC of [!1, !0])
        for (const lC of oC) CC.push({
          strict: DC,
          program: lC
        });
      return CC
    }

    function PC(CC) {
      return `${CC.strict?"strict":"allow"}.${CC.program}`
    }

    function AC(CC) {
      return !CC.hooks.vertex && !CC.hooks.surface && !CC.hooks.light
    }

    function KC(CC, DC) {
      return "off" !== DC && (null === CC || CC.some((CC => CC.key.strict === ("strict" === DC) && !AC(CC))))
    }
  },
  54151: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      SHADER_PACK_INPUTS_BINDING: () => PC.b,
      SHADER_PACK_INPUTS_GROUP: () => PC.d,
      SHADER_PACK_INPUTS_SIZE: () => PC.e,
      SHADER_PACK_INPUTS_VAR: () => PC.g,
      SHADER_PACK_MODES: () => PC.h,
      SHADER_PACK_PROGRAMS: () => oC.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => PC.j,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => PC.l,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => PC.p,
      SHADER_PACK_TEXTURES_BINDING: () => PC.r,
      encodeTextureLayers: () => PC.t,
      flattenVariants: () => aC.b,
      isVariantOff: () => oC.g,
      packRunsIn: () => oC.j,
      shaderPackInputsWgsl: () => PC.v,
      shaderPackVariantKeys: () => oC.l,
      variantKeyId: () => oC.m,
      writeShaderPackInputs: () => PC.x
    });
    var oC = lC(7874),
      aC = lC(7872),
      PC = lC(38342)
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);