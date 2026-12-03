export const id = 296;
export const ids = [296];
export const modules = {
  67304: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      DEVTOOLS_SHADERS: () => gU,
      registerDevtoolsShader: () => pU
    });
    var tU = FU(43635),
      aU = FU(40530);
    const gU = {
      devtoolsNormal: function(UU) {
        return {
          vertex: `\n\t\t\t${(0,aU.f)(UU,"position","vec3")}\n\t\t\t${(0,aU.f)(UU,"normal","vec3")}\n\t\t\t${(0,aU.vb)(UU,"worldViewProjection","mat4")}\n\t\t\t${(0,aU.vb)(UU,"world","mat4")}\n\t\t\t${(0,aU.Bb)(UU,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aU.Cb)(UU,`\n\t\t\t\t${(0,aU.k)(UU)} = ${(0,aU.zb)(UU,"worldViewProjection")} * ${(0,aU.o)(UU,"vec4",(0,aU.Fb)(UU,"position"),"1.0")};\n\t\t\t\t${(0,aU.Jb)(UU,"vNormal")} = normalize((${(0,aU.zb)(UU,"world")} * ${(0,aU.o)(UU,"vec4",(0,aU.Fb)(UU,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,aU.Bb)(UU,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aU.Q)(UU,`\n\t\t\t\t\n\t\t\t\t${(0,aU.A)(UU,"vec3","normalColor",`abs(${(0,aU.T)(UU,"vNormal")})`)}\n\t\t\t\t${(0,aU.J)(UU)} = ${(0,aU.o)(UU,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(UU) {
        return {
          vertex: `\n\t\t\t${(0,aU.f)(UU,"position","vec3")}\n\t\t\t${(0,aU.vb)(UU,"worldViewProjection","mat4")}\n\n\t\t\t${(0,aU.Cb)(UU,`\n\t\t\t\t${(0,aU.k)(UU)} = ${(0,aU.zb)(UU,"worldViewProjection")} * ${(0,aU.o)(UU,"vec4",(0,aU.Fb)(UU,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,aU.Q)(UU,`\n\t\t\t\t${(0,aU.J)(UU)} = ${(0,aU.o)(UU,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(UU) {
        return {
          vertex: `\n\t\t\t${(0,aU.f)(UU,"position","vec3")}\n\t\t\t${(0,aU.vb)(UU,"worldViewProjection","mat4")}\n\t\t\t${(0,aU.vb)(UU,"world","mat4")}\n\t\t\t${(0,aU.vb)(UU,"cameraPosition","vec3")}\n\t\t\t${(0,aU.Bb)(UU,"vDepth","float","mediump")}\n\n\t\t\t${(0,aU.Cb)(UU,`\n\t\t\t\t${(0,aU.k)(UU)} = ${(0,aU.zb)(UU,"worldViewProjection")} * ${(0,aU.o)(UU,"vec4",(0,aU.Fb)(UU,"position"),"1.0")};\n\t\t\t\t${(0,aU.A)(UU,"vec3","worldPosition",`(${(0,aU.zb)(UU,"world")} * ${(0,aU.o)(UU,"vec4",(0,aU.Fb)(UU,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,aU.Jb)(UU,"vDepth")} = distance(worldPosition, ${(0,aU.zb)(UU,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,aU.Bb)(UU,"vDepth","float","mediump")}\n\t\t\t${(0,aU.vb)(UU,"maxDepth","float")}\n\t\t\t${(0,aU.vb)(UU,"minDepth","float")}\n\n\t\t\t${(0,aU.Q)(UU,`\n\t\t\t\t\n\t\t\t\t${(0,aU.A)(UU,"float","normalizedDepth",`clamp((${(0,aU.T)(UU,"vDepth")} - ${(0,aU.zb)(UU,"minDepth")}) / (${(0,aU.zb)(UU,"maxDepth")} - ${(0,aU.zb)(UU,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,aU.A)(UU,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,aU.J)(UU)} = ${(0,aU.o)(UU,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function pU(UU, uU) {
      const {
        vertex: FU,
        fragment: aU
      } = gU[UU](uU), pU = tU.b.GetShadersStore(uU);
      pU[`${UU}VertexShader`] = FU, pU[`${UU}FragmentShader`] = aU
    }
  },
  40530: (UU, uU, FU) => {
    FU.d(uU, {
      $: () => aU,
      A: () => AU,
      B: () => PU,
      Bb: () => eU,
      Cb: () => CU,
      D: () => SU,
      F: () => gU,
      Fb: () => EU,
      J: () => QU,
      Jb: () => yU,
      N: () => jU,
      Q: () => vU,
      T: () => cU,
      W: () => JU,
      _: () => kU,
      bb: () => ZU,
      c: () => tU,
      db: () => MU,
      f: () => LU,
      gb: () => RU,
      i: () => hU,
      jb: () => GU,
      k: () => qU,
      mb: () => sU,
      o: () => NU,
      ob: () => XU,
      q: () => rU,
      qb: () => fU,
      r: () => IU,
      rb: () => BU,
      tb: () => iU,
      ub: () => dU,
      v: () => WU,
      vb: () => bU,
      w: () => KU,
      z: () => oU,
      zb: () => zU
    });
    const tU = {
      GLSL: 0,
      WGSL: 1
    };

    function aU(UU) {
      return UU === tU.WGSL
    }

    function gU(UU, uU, FU) {
      return aU(UU) ? FU : uU
    }
    const pU = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function nU(UU, uU) {
      if (!aU(UU)) return uU;
      const FU = pU.get(uU);
      if (!FU) throw new Error(`No WGSL name for shader type "${uU}"`);
      return FU
    }

    function NU(UU, uU) {
      for (var FU = arguments.length, tU = new Array(FU > 2 ? FU - 2 : 0), aU = 2; aU < FU; aU++) tU[aU - 2] = arguments[aU];
      return `${nU(UU,uU)}(${tU.join(", ")})`
    }

    function dU(UU, uU) {
      return NU(UU, "int", uU)
    }

    function AU(UU, uU, FU, tU, gU) {
      return aU(UU) ? `var ${FU}: ${nU(UU,uU)} = ${tU};` : `${xU(UU,gU)}${uU} ${FU} = ${tU};`
    }

    function oU(UU, uU, FU) {
      return aU(UU) ? `var ${FU}: ${nU(UU,uU)};` : `${uU} ${FU};`
    }

    function WU(UU, uU, FU, tU) {
      return aU(UU) ? `const ${FU}: ${nU(UU,uU)} = ${tU};` : `const ${uU} ${FU} = ${tU};`
    }

    function KU(UU, uU, FU, tU, gU) {
      if (aU(UU)) {
        return `fn ${FU}(${tU.map((uU=>`${uU.name}: ${nU(UU,uU.type)}`)).join(", ")}) -> ${nU(UU,uU)} {${gU}}`
      }
      return `${uU} ${FU}(${tU.map((UU=>`${UU.type} ${UU.name}`)).join(", ")}) {${gU}}`
    }

    function xU(UU, uU) {
      return !uU || aU(UU) ? "" : `${uU} `
    }

    function LU(UU, uU, FU, tU) {
      return aU(UU) ? `attribute ${uU}: ${nU(UU,FU)};` : `attribute ${xU(UU,tU)}${FU} ${uU};`
    }

    function eU(UU, uU, FU, tU) {
      return aU(UU) ? `varying ${uU}: ${nU(UU,FU)};` : `varying ${xU(UU,tU)}${FU} ${uU};`
    }

    function bU(UU, uU, FU) {
      return aU(UU) ? `uniform ${uU}: ${nU(UU,FU)};` : `uniform ${FU} ${uU};`
    }

    function qU(UU) {
      return aU(UU) ? "vertexOutputs.position" : "gl_Position"
    }

    function CU(UU, uU) {
      return aU(UU) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${uU}}` : `void main() {${uU}}`
    }

    function vU(UU, uU) {
      return aU(UU) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${uU}}` : `void main() {${uU}}`
    }

    function iU(UU, uU, FU) {
      if (aU(UU)) {
        return [`var ${uU}Sampler: sampler;`, `var ${uU}: ${"2dArray"===FU?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===FU?"sampler2DArray":"sampler2D"} ${uU};`
    }

    function sU(UU, uU, FU) {
      return aU(UU) ? `textureSample(${uU}, ${uU}Sampler, ${FU})` : `texture2D(${uU}, ${FU})`
    }

    function GU(UU, uU, FU, tU, gU) {
      if (aU(UU)) {
        return `${gU?"textureSampleLevel":"textureSample"}(${uU}, ${uU}Sampler, ${FU}, ${dU(UU,`round(${tU})`)}${gU?`, ${gU}`:""})`
      }
      const pU = NU(UU, "vec3", FU, tU);
      return gU ? `textureLod(${uU}, ${pU}, ${gU})` : `texture(${uU}, ${pU})`
    }

    function PU(UU) {
      return aU(UU) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function hU(UU) {
      return aU(UU) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function EU(UU, uU) {
      return aU(UU) ? `vertexInputs.${uU}` : uU
    }

    function yU(UU, uU) {
      return aU(UU) ? `vertexOutputs.${uU}` : uU
    }

    function cU(UU, uU) {
      return aU(UU) ? `fragmentInputs.${uU}` : uU
    }

    function zU(UU, uU) {
      return aU(UU) ? `uniforms.${uU}` : uU
    }

    function JU(UU, uU, FU) {
      return aU(UU) ? `frame.${uU}` : FU
    }

    function SU(UU) {
      return aU(UU) ? "scene.vEyePosition" : "vEyePosition"
    }

    function ZU(UU) {
      return aU(UU) ? "mesh.visibility" : "visibility"
    }

    function jU(UU) {
      return aU(UU) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function QU(UU) {
      return aU(UU) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function rU(UU, uU) {
      return aU(UU) ? `dpdx(${uU})` : `dFdx(${uU})`
    }

    function IU(UU, uU) {
      return aU(UU) ? `dpdy(${uU})` : `dFdy(${uU})`
    }

    function kU(UU, uU) {
      return aU(UU) ? `inverseSqrt(${uU})` : `inversesqrt(${uU})`
    }

    function BU(UU, uU, FU, tU) {
      return aU(UU) ? `select(${tU}, ${FU}, ${uU})` : `((${uU}) ? (${FU}) : (${tU}))`
    }

    function MU(UU, uU, FU) {
      return aU(UU) ? `((${uU}) - (${FU}) * floor((${uU}) / (${FU})))` : `mod(${uU}, ${FU})`
    }

    function XU(UU, uU, FU) {
      return aU(UU) ? `${uU} = vec4f(${FU}, ${uU}.a);` : `${uU}.rgb = ${FU};`
    }

    function RU(UU, uU, FU) {
      return aU(UU) ? `${uU} = vec4f(${uU}.rgb * (${FU}), ${uU}.a);` : `${uU}.rgb *= ${FU};`
    }

    function fU(UU, uU, FU) {
      return aU(UU) ? `${uU} = vec4f(${FU}, ${uU}.w);` : `${uU}.xyz = ${FU};`
    }
  },
  43635: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.ShadersRepository : tU.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.ShadersStore : tU.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.IncludesShadersStore : tU.IncludesShadersStoreWGSL
      }
    }
    tU.ShadersRepository = "src/Shaders/", tU.ShadersStore = {}, tU.IncludesShadersStore = {}, tU.ShadersRepositoryWGSL = "src/ShadersWGSL/", tU.ShadersStoreWGSL = {}, tU.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);