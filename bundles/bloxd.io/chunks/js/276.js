export const id = 276;
export const ids = [276];
export const modules = {
  65058: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      DEVTOOLS_SHADERS: () => PC,
      registerDevtoolsShader: () => AC
    });
    var oC = lC(42376),
      aC = lC(39279);
    const PC = {
      devtoolsNormal: function(CC) {
        return {
          vertex: `\n\t\t\t${(0,aC.h)(CC,"position","vec3")}\n\t\t\t${(0,aC.h)(CC,"normal","vec3")}\n\t\t\t${(0,aC.zb)(CC,"worldViewProjection","mat4")}\n\t\t\t${(0,aC.zb)(CC,"world","mat4")}\n\t\t\t${(0,aC.Eb)(CC,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aC.Ib)(CC,`\n\t\t\t\t${(0,aC.m)(CC)} = ${(0,aC.Bb)(CC,"worldViewProjection")} * ${(0,aC.o)(CC,"vec4",(0,aC.Kb)(CC,"position"),"1.0")};\n\t\t\t\t${(0,aC.Ob)(CC,"vNormal")} = normalize((${(0,aC.Bb)(CC,"world")} * ${(0,aC.o)(CC,"vec4",(0,aC.Kb)(CC,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,aC.Eb)(CC,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aC.R)(CC,`\n\t\t\t\t\n\t\t\t\t${(0,aC.C)(CC,"vec3","normalColor",`abs(${(0,aC.T)(CC,"vNormal")})`)}\n\t\t\t\t${(0,aC.M)(CC)} = ${(0,aC.o)(CC,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(CC) {
        return {
          vertex: `\n\t\t\t${(0,aC.h)(CC,"position","vec3")}\n\t\t\t${(0,aC.zb)(CC,"worldViewProjection","mat4")}\n\n\t\t\t${(0,aC.Ib)(CC,`\n\t\t\t\t${(0,aC.m)(CC)} = ${(0,aC.Bb)(CC,"worldViewProjection")} * ${(0,aC.o)(CC,"vec4",(0,aC.Kb)(CC,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,aC.R)(CC,`\n\t\t\t\t${(0,aC.M)(CC)} = ${(0,aC.o)(CC,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(CC) {
        return {
          vertex: `\n\t\t\t${(0,aC.h)(CC,"position","vec3")}\n\t\t\t${(0,aC.zb)(CC,"worldViewProjection","mat4")}\n\t\t\t${(0,aC.zb)(CC,"world","mat4")}\n\t\t\t${(0,aC.zb)(CC,"cameraPosition","vec3")}\n\t\t\t${(0,aC.Eb)(CC,"vDepth","float","mediump")}\n\n\t\t\t${(0,aC.Ib)(CC,`\n\t\t\t\t${(0,aC.m)(CC)} = ${(0,aC.Bb)(CC,"worldViewProjection")} * ${(0,aC.o)(CC,"vec4",(0,aC.Kb)(CC,"position"),"1.0")};\n\t\t\t\t${(0,aC.C)(CC,"vec3","worldPosition",`(${(0,aC.Bb)(CC,"world")} * ${(0,aC.o)(CC,"vec4",(0,aC.Kb)(CC,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,aC.Ob)(CC,"vDepth")} = distance(worldPosition, ${(0,aC.Bb)(CC,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,aC.Eb)(CC,"vDepth","float","mediump")}\n\t\t\t${(0,aC.zb)(CC,"maxDepth","float")}\n\t\t\t${(0,aC.zb)(CC,"minDepth","float")}\n\n\t\t\t${(0,aC.R)(CC,`\n\t\t\t\t\n\t\t\t\t${(0,aC.C)(CC,"float","normalizedDepth",`clamp((${(0,aC.T)(CC,"vDepth")} - ${(0,aC.Bb)(CC,"minDepth")}) / (${(0,aC.Bb)(CC,"maxDepth")} - ${(0,aC.Bb)(CC,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,aC.C)(CC,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,aC.M)(CC)} = ${(0,aC.o)(CC,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function AC(CC, DC) {
      const {
        vertex: lC,
        fragment: aC
      } = PC[CC](DC), AC = oC.d.GetShadersStore(DC);
      AC[`${CC}VertexShader`] = lC, AC[`${CC}FragmentShader`] = aC
    }
  },
  39279: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => kC,
      B: () => cC,
      Bb: () => ZC,
      C: () => bC,
      D: () => uC,
      Eb: () => yC,
      F: () => TC,
      Ib: () => RC,
      J: () => PC,
      Kb: () => SC,
      M: () => IC,
      O: () => MC,
      Ob: () => BC,
      R: () => EC,
      T: () => sC,
      X: () => UC,
      _: () => tC,
      ab: () => aC,
      d: () => oC,
      db: () => dC,
      gb: () => JC,
      h: () => rC,
      jb: () => VC,
      l: () => jC,
      lb: () => wC,
      m: () => XC,
      mb: () => nC,
      o: () => LC,
      qb: () => OC,
      r: () => eC,
      sb: () => HC,
      tb: () => FC,
      u: () => qC,
      vb: () => xC,
      w: () => hC,
      wb: () => vC,
      zb: () => iC
    });
    const oC = {
      GLSL: 0,
      WGSL: 1
    };

    function aC(CC) {
      return CC === oC.WGSL
    }

    function PC(CC, DC, lC) {
      return aC(CC) ? lC : DC
    }
    const AC = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function KC(CC, DC) {
      if (!aC(CC)) return DC;
      const lC = AC.get(DC);
      if (!lC) throw new Error(`No WGSL name for shader type "${DC}"`);
      return lC
    }

    function LC(CC, DC) {
      for (var lC = arguments.length, oC = new Array(lC > 2 ? lC - 2 : 0), aC = 2; aC < lC; aC++) oC[aC - 2] = arguments[aC];
      return `${KC(CC,DC)}(${oC.join(", ")})`
    }

    function vC(CC, DC) {
      return LC(CC, "int", DC)
    }

    function bC(CC, DC, lC, oC, PC) {
      return aC(CC) ? `var ${lC}: ${KC(CC,DC)} = ${oC};` : `${QC(CC,PC)}${DC} ${lC} = ${oC};`
    }

    function cC(CC, DC, lC) {
      return aC(CC) ? `var ${lC}: ${KC(CC,DC)};` : `${DC} ${lC};`
    }

    function hC(CC, DC, lC, oC) {
      return aC(CC) ? `const ${lC}: ${KC(CC,DC)} = ${oC};` : `const ${DC} ${lC} = ${oC};`
    }

    function kC(CC, DC, lC, oC, PC) {
      if (aC(CC)) {
        return `fn ${lC}(${oC.map((DC=>`${DC.name}: ${KC(CC,DC.type)}`)).join(", ")}) -> ${KC(CC,DC)} {${PC}}`
      }
      return `${DC} ${lC}(${oC.map((CC=>`${CC.type} ${CC.name}`)).join(", ")}) {${PC}}`
    }

    function QC(CC, DC) {
      return !DC || aC(CC) ? "" : `${DC} `
    }

    function rC(CC, DC, lC, oC) {
      return aC(CC) ? `attribute ${DC}: ${KC(CC,lC)};` : `attribute ${QC(CC,oC)}${lC} ${DC};`
    }

    function yC(CC, DC, lC, oC) {
      return aC(CC) ? `varying ${DC}: ${KC(CC,lC)};` : `varying ${QC(CC,oC)}${lC} ${DC};`
    }

    function iC(CC, DC, lC) {
      return aC(CC) ? `uniform ${DC}: ${KC(CC,lC)};` : `uniform ${lC} ${DC};`
    }

    function XC(CC) {
      return aC(CC) ? "vertexOutputs.position" : "gl_Position"
    }

    function RC(CC, DC) {
      return aC(CC) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${DC}}` : `void main() {${DC}}`
    }

    function EC(CC, DC) {
      return aC(CC) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${DC}}` : `void main() {${DC}}`
    }

    function xC(CC, DC, lC) {
      if (aC(CC)) {
        return [`var ${DC}Sampler: sampler;`, `var ${DC}: ${"2dArray"===lC?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===lC?"sampler2DArray":"sampler2D"} ${DC};`
    }

    function nC(CC, DC, lC) {
      return aC(CC) ? `textureSample(${DC}, ${DC}Sampler, ${lC})` : `texture2D(${DC}, ${lC})`
    }

    function wC(CC, DC, lC, oC, PC) {
      if (aC(CC)) {
        return `${PC?"textureSampleLevel":"textureSample"}(${DC}, ${DC}Sampler, ${lC}, ${vC(CC,`round(${oC})`)}${PC?`, ${PC}`:""})`
      }
      const AC = LC(CC, "vec3", lC, oC);
      return PC ? `textureLod(${DC}, ${AC}, ${PC})` : `texture(${DC}, ${AC})`
    }

    function uC(CC) {
      return aC(CC) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function jC(CC) {
      return aC(CC) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function SC(CC, DC) {
      return aC(CC) ? `vertexInputs.${DC}` : DC
    }

    function BC(CC, DC) {
      return aC(CC) ? `vertexOutputs.${DC}` : DC
    }

    function sC(CC, DC) {
      return aC(CC) ? `fragmentInputs.${DC}` : DC
    }

    function ZC(CC, DC) {
      return aC(CC) ? `uniforms.${DC}` : DC
    }

    function UC(CC, DC, lC) {
      return aC(CC) ? `frame.${DC}` : lC
    }

    function TC(CC) {
      return aC(CC) ? "scene.vEyePosition" : "vEyePosition"
    }

    function dC(CC) {
      return aC(CC) ? "mesh.visibility" : "visibility"
    }

    function MC(CC) {
      return aC(CC) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function IC(CC) {
      return aC(CC) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function eC(CC, DC) {
      return aC(CC) ? `dpdx(${DC})` : `dFdx(${DC})`
    }

    function qC(CC, DC) {
      return aC(CC) ? `dpdy(${DC})` : `dFdy(${DC})`
    }

    function tC(CC, DC) {
      return aC(CC) ? `inverseSqrt(${DC})` : `inversesqrt(${DC})`
    }

    function FC(CC, DC, lC, oC) {
      return aC(CC) ? `select(${oC}, ${lC}, ${DC})` : `((${DC}) ? (${lC}) : (${oC}))`
    }

    function JC(CC, DC, lC) {
      return aC(CC) ? `((${DC}) - (${lC}) * floor((${DC}) / (${lC})))` : `mod(${DC}, ${lC})`
    }

    function OC(CC, DC, lC) {
      return aC(CC) ? `${DC} = vec4f(${lC}, ${DC}.a);` : `${DC}.rgb = ${lC};`
    }

    function VC(CC, DC, lC) {
      return aC(CC) ? `${DC} = vec4f(${DC}.rgb * (${lC}), ${DC}.a);` : `${DC}.rgb *= ${lC};`
    }

    function HC(CC, DC, lC) {
      return aC(CC) ? `${DC} = vec4f(${lC}, ${DC}.w);` : `${DC}.xyz = ${lC};`
    }
  },
  42376: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersRepository : oC.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersStore : oC.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.IncludesShadersStore : oC.IncludesShadersStoreWGSL
      }
    }
    oC.ShadersRepository = "src/Shaders/", oC.ShadersStore = {}, oC.IncludesShadersStore = {}, oC.ShadersRepositoryWGSL = "src/ShadersWGSL/", oC.ShadersStoreWGSL = {}, oC.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);