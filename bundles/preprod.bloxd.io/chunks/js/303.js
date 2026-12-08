export const id = 303;
export const ids = [303];
export const modules = {
  68249: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      DEVTOOLS_SHADERS: () => sP,
      registerDevtoolsShader: () => SP
    });
    var AP = RP(44399),
      fP = RP(41104);
    const sP = {
      devtoolsNormal: function(PP) {
        return {
          vertex: `\n\t\t\t${(0,fP.g)(PP,"position","vec3")}\n\t\t\t${(0,fP.g)(PP,"normal","vec3")}\n\t\t\t${(0,fP.Mb)(PP,"worldViewProjection","mat4")}\n\t\t\t${(0,fP.Mb)(PP,"world","mat4")}\n\t\t\t${(0,fP.Qb)(PP,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fP.Ub)(PP,`\n\t\t\t\t${(0,fP.n)(PP)} = ${(0,fP.Nb)(PP,"worldViewProjection")} * ${(0,fP.q)(PP,"vec4",(0,fP.Yb)(PP,"position"),"1.0")};\n\t\t\t\t${(0,fP._b)(PP,"vNormal")} = normalize((${(0,fP.Nb)(PP,"world")} * ${(0,fP.q)(PP,"vec4",(0,fP.Yb)(PP,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,fP.Qb)(PP,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fP.T)(PP,`\n\t\t\t\t\n\t\t\t\t${(0,fP.C)(PP,"vec3","normalColor",`abs(${(0,fP.X)(PP,"vNormal")})`)}\n\t\t\t\t${(0,fP.O)(PP)} = ${(0,fP.q)(PP,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(PP) {
        return {
          vertex: `\n\t\t\t${(0,fP.g)(PP,"position","vec3")}\n\t\t\t${(0,fP.Mb)(PP,"worldViewProjection","mat4")}\n\n\t\t\t${(0,fP.Ub)(PP,`\n\t\t\t\t${(0,fP.n)(PP)} = ${(0,fP.Nb)(PP,"worldViewProjection")} * ${(0,fP.q)(PP,"vec4",(0,fP.Yb)(PP,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,fP.T)(PP,`\n\t\t\t\t${(0,fP.O)(PP)} = ${(0,fP.q)(PP,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(PP) {
        return {
          vertex: `\n\t\t\t${(0,fP.g)(PP,"position","vec3")}\n\t\t\t${(0,fP.Mb)(PP,"worldViewProjection","mat4")}\n\t\t\t${(0,fP.Mb)(PP,"world","mat4")}\n\t\t\t${(0,fP.Mb)(PP,"cameraPosition","vec3")}\n\t\t\t${(0,fP.Qb)(PP,"vDepth","float","mediump")}\n\n\t\t\t${(0,fP.Ub)(PP,`\n\t\t\t\t${(0,fP.n)(PP)} = ${(0,fP.Nb)(PP,"worldViewProjection")} * ${(0,fP.q)(PP,"vec4",(0,fP.Yb)(PP,"position"),"1.0")};\n\t\t\t\t${(0,fP.C)(PP,"vec3","worldPosition",`(${(0,fP.Nb)(PP,"world")} * ${(0,fP.q)(PP,"vec4",(0,fP.Yb)(PP,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,fP._b)(PP,"vDepth")} = distance(worldPosition, ${(0,fP.Nb)(PP,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,fP.Qb)(PP,"vDepth","float","mediump")}\n\t\t\t${(0,fP.Mb)(PP,"maxDepth","float")}\n\t\t\t${(0,fP.Mb)(PP,"minDepth","float")}\n\n\t\t\t${(0,fP.T)(PP,`\n\t\t\t\t\n\t\t\t\t${(0,fP.C)(PP,"float","normalizedDepth",`clamp((${(0,fP.X)(PP,"vDepth")} - ${(0,fP.Nb)(PP,"minDepth")}) / (${(0,fP.Nb)(PP,"maxDepth")} - ${(0,fP.Nb)(PP,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,fP.C)(PP,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,fP.O)(PP)} = ${(0,fP.q)(PP,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function SP(PP, JP) {
      const {
        vertex: RP,
        fragment: fP
      } = sP[PP](JP), SP = AP.c.GetShadersStore(JP);
      SP[`${PP}VertexShader`] = RP, SP[`${PP}FragmentShader`] = fP
    }
  },
  41104: (PP, JP, RP) => {
    RP.d(JP, {
      $: () => kP,
      A: () => gP,
      Bb: () => BP,
      C: () => IP,
      F: () => hP,
      Fb: () => qP,
      Gb: () => nP,
      I: () => rP,
      Ib: () => wP,
      L: () => sP,
      Mb: () => xP,
      Nb: () => mP,
      O: () => NP,
      Qb: () => pP,
      S: () => oP,
      T: () => ZP,
      Ub: () => HP,
      X: () => WP,
      Y: () => OP,
      Yb: () => YP,
      _b: () => iP,
      d: () => AP,
      db: () => fP,
      g: () => zP,
      hb: () => XP,
      k: () => aP,
      lb: () => eP,
      n: () => LP,
      ob: () => KP,
      q: () => lP,
      sb: () => TP,
      t: () => cP,
      tb: () => DP,
      u: () => FP,
      x: () => jP,
      xb: () => dP,
      z: () => vP
    });
    const AP = {
      GLSL: 0,
      WGSL: 1
    };

    function fP(PP) {
      return PP === AP.WGSL
    }

    function sP(PP, JP, RP) {
      return fP(PP) ? RP : JP
    }
    const SP = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function GP(PP, JP) {
      if (!fP(PP)) return JP;
      const RP = SP.get(JP);
      if (!RP) throw new Error(`No WGSL name for shader type "${JP}"`);
      return RP
    }

    function lP(PP, JP) {
      for (var RP = arguments.length, AP = new Array(RP > 2 ? RP - 2 : 0), fP = 2; fP < RP; fP++) AP[fP - 2] = arguments[fP];
      return `${GP(PP,JP)}(${AP.join(", ")})`
    }

    function wP(PP, JP) {
      return lP(PP, "int", JP)
    }

    function IP(PP, JP, RP, AP, sP) {
      return fP(PP) ? `var ${RP}: ${GP(PP,JP)} = ${AP};` : `${yP(PP,sP)}${JP} ${RP} = ${AP};`
    }

    function gP(PP, JP, RP) {
      return fP(PP) ? `var ${RP}: ${GP(PP,JP)};` : `${JP} ${RP};`
    }

    function jP(PP, JP, RP, AP) {
      return fP(PP) ? `const ${RP}: ${GP(PP,JP)} = ${AP};` : `const ${JP} ${RP} = ${AP};`
    }

    function vP(PP, JP, RP, AP, sP) {
      if (fP(PP)) {
        return `fn ${RP}(${AP.map((JP=>`${JP.name}: ${GP(PP,JP.type)}`)).join(", ")}) -> ${GP(PP,JP)} {${sP}}`
      }
      return `${JP} ${RP}(${AP.map((PP=>`${PP.type} ${PP.name}`)).join(", ")}) {${sP}}`
    }

    function yP(PP, JP) {
      return !JP || fP(PP) ? "" : `${JP} `
    }

    function zP(PP, JP, RP, AP) {
      return fP(PP) ? `attribute ${JP}: ${GP(PP,RP)};` : `attribute ${yP(PP,AP)}${RP} ${JP};`
    }

    function pP(PP, JP, RP, AP) {
      return fP(PP) ? `varying ${JP}: ${GP(PP,RP)};` : `varying ${yP(PP,AP)}${RP} ${JP};`
    }

    function xP(PP, JP, RP) {
      return fP(PP) ? `uniform ${JP}: ${GP(PP,RP)};` : `uniform ${RP} ${JP};`
    }

    function LP(PP) {
      return fP(PP) ? "vertexOutputs.position" : "gl_Position"
    }

    function HP(PP, JP) {
      return fP(PP) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${JP}}` : `void main() {${JP}}`
    }

    function ZP(PP, JP) {
      return fP(PP) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${JP}}` : `void main() {${JP}}`
    }

    function nP(PP, JP, RP) {
      if (fP(PP)) {
        return [`var ${JP}Sampler: sampler;`, `var ${JP}: ${"2dArray"===RP?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===RP?"sampler2DArray":"sampler2D"} ${JP};`
    }

    function DP(PP, JP, RP) {
      return fP(PP) ? `textureSample(${JP}, ${JP}Sampler, ${RP})` : `texture2D(${JP}, ${RP})`
    }

    function TP(PP, JP, RP, AP, sP) {
      if (fP(PP)) {
        return `${sP?"textureSampleLevel":"textureSample"}(${JP}, ${JP}Sampler, ${RP}, ${wP(PP,`round(${AP})`)}${sP?`, ${sP}`:""})`
      }
      const SP = lP(PP, "vec3", RP, AP);
      return sP ? `textureLod(${JP}, ${SP}, ${sP})` : `texture(${JP}, ${SP})`
    }

    function hP(PP) {
      return fP(PP) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function aP(PP) {
      return fP(PP) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function YP(PP, JP) {
      return fP(PP) ? `vertexInputs.${JP}` : JP
    }

    function iP(PP, JP) {
      return fP(PP) ? `vertexOutputs.${JP}` : JP
    }

    function WP(PP, JP) {
      return fP(PP) ? `fragmentInputs.${JP}` : JP
    }

    function mP(PP, JP) {
      return fP(PP) ? `uniforms.${JP}` : JP
    }

    function OP(PP, JP, RP) {
      return fP(PP) ? `frame.${JP}` : RP
    }

    function rP(PP) {
      return fP(PP) ? "scene.vEyePosition" : "vEyePosition"
    }

    function XP(PP) {
      return fP(PP) ? "mesh.visibility" : "visibility"
    }

    function oP(PP) {
      return fP(PP) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function NP(PP) {
      return fP(PP) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function cP(PP, JP) {
      return fP(PP) ? `dpdx(${JP})` : `dFdx(${JP})`
    }

    function FP(PP, JP) {
      return fP(PP) ? `dpdy(${JP})` : `dFdy(${JP})`
    }

    function kP(PP, JP) {
      return fP(PP) ? `inverseSqrt(${JP})` : `inversesqrt(${JP})`
    }

    function qP(PP, JP, RP, AP) {
      return fP(PP) ? `select(${AP}, ${RP}, ${JP})` : `((${JP}) ? (${RP}) : (${AP}))`
    }

    function eP(PP, JP, RP) {
      return fP(PP) ? `((${JP}) - (${RP}) * floor((${JP}) / (${RP})))` : `mod(${JP}, ${RP})`
    }

    function dP(PP, JP, RP) {
      return fP(PP) ? `${JP} = vec4f(${RP}, ${JP}.a);` : `${JP}.rgb = ${RP};`
    }

    function KP(PP, JP, RP) {
      return fP(PP) ? `${JP} = vec4f(${JP}.rgb * (${RP}), ${JP}.a);` : `${JP}.rgb *= ${RP};`
    }

    function BP(PP, JP, RP) {
      return fP(PP) ? `${JP} = vec4f(${RP}, ${JP}.w);` : `${JP}.xyz = ${RP};`
    }
  },
  44399: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP
    });
    class AP {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersRepository : AP.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersStore : AP.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.IncludesShadersStore : AP.IncludesShadersStoreWGSL
      }
    }
    AP.ShadersRepository = "src/Shaders/", AP.ShadersStore = {}, AP.IncludesShadersStore = {}, AP.ShadersRepositoryWGSL = "src/ShadersWGSL/", AP.ShadersStoreWGSL = {}, AP.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);