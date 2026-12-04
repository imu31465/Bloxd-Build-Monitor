export const id = 295;
export const ids = [295];
export const modules = {
  67043: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      DEVTOOLS_SHADERS: () => AF,
      registerDevtoolsShader: () => uF
    });
    var KF = IF(43316),
      sF = IF(40205);
    const AF = {
      devtoolsNormal: function(FF) {
        return {
          vertex: `\n\t\t\t${(0,sF.h)(FF,"position","vec3")}\n\t\t\t${(0,sF.h)(FF,"normal","vec3")}\n\t\t\t${(0,sF.Bb)(FF,"worldViewProjection","mat4")}\n\t\t\t${(0,sF.Bb)(FF,"world","mat4")}\n\t\t\t${(0,sF.Eb)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sF.Hb)(FF,`\n\t\t\t\t${(0,sF.p)(FF)} = ${(0,sF.Db)(FF,"worldViewProjection")} * ${(0,sF.r)(FF,"vec4",(0,sF.Ib)(FF,"position"),"1.0")};\n\t\t\t\t${(0,sF.Lb)(FF,"vNormal")} = normalize((${(0,sF.Db)(FF,"world")} * ${(0,sF.r)(FF,"vec4",(0,sF.Ib)(FF,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,sF.Eb)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sF.R)(FF,`\n\t\t\t\t\n\t\t\t\t${(0,sF.G)(FF,"vec3","normalColor",`abs(${(0,sF.S)(FF,"vNormal")})`)}\n\t\t\t\t${(0,sF.P)(FF)} = ${(0,sF.r)(FF,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(FF) {
        return {
          vertex: `\n\t\t\t${(0,sF.h)(FF,"position","vec3")}\n\t\t\t${(0,sF.Bb)(FF,"worldViewProjection","mat4")}\n\n\t\t\t${(0,sF.Hb)(FF,`\n\t\t\t\t${(0,sF.p)(FF)} = ${(0,sF.Db)(FF,"worldViewProjection")} * ${(0,sF.r)(FF,"vec4",(0,sF.Ib)(FF,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,sF.R)(FF,`\n\t\t\t\t${(0,sF.P)(FF)} = ${(0,sF.r)(FF,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(FF) {
        return {
          vertex: `\n\t\t\t${(0,sF.h)(FF,"position","vec3")}\n\t\t\t${(0,sF.Bb)(FF,"worldViewProjection","mat4")}\n\t\t\t${(0,sF.Bb)(FF,"world","mat4")}\n\t\t\t${(0,sF.Bb)(FF,"cameraPosition","vec3")}\n\t\t\t${(0,sF.Eb)(FF,"vDepth","float","mediump")}\n\n\t\t\t${(0,sF.Hb)(FF,`\n\t\t\t\t${(0,sF.p)(FF)} = ${(0,sF.Db)(FF,"worldViewProjection")} * ${(0,sF.r)(FF,"vec4",(0,sF.Ib)(FF,"position"),"1.0")};\n\t\t\t\t${(0,sF.G)(FF,"vec3","worldPosition",`(${(0,sF.Db)(FF,"world")} * ${(0,sF.r)(FF,"vec4",(0,sF.Ib)(FF,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,sF.Lb)(FF,"vDepth")} = distance(worldPosition, ${(0,sF.Db)(FF,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,sF.Eb)(FF,"vDepth","float","mediump")}\n\t\t\t${(0,sF.Bb)(FF,"maxDepth","float")}\n\t\t\t${(0,sF.Bb)(FF,"minDepth","float")}\n\n\t\t\t${(0,sF.R)(FF,`\n\t\t\t\t\n\t\t\t\t${(0,sF.G)(FF,"float","normalizedDepth",`clamp((${(0,sF.S)(FF,"vDepth")} - ${(0,sF.Db)(FF,"minDepth")}) / (${(0,sF.Db)(FF,"maxDepth")} - ${(0,sF.Db)(FF,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,sF.G)(FF,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,sF.P)(FF)} = ${(0,sF.r)(FF,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function uF(FF, cF) {
      const {
        vertex: IF,
        fragment: sF
      } = AF[FF](cF), uF = KF.e.GetShadersStore(cF);
      uF[`${FF}VertexShader`] = IF, uF[`${FF}FragmentShader`] = sF
    }
  },
  40205: (FF, cF, IF) => {
    IF.d(cF, {
      $: () => PF,
      B: () => QF,
      Bb: () => JF,
      D: () => GF,
      Db: () => xF,
      Eb: () => BF,
      G: () => rF,
      Hb: () => VF,
      Ib: () => DF,
      K: () => MF,
      L: () => qF,
      Lb: () => LF,
      O: () => AF,
      P: () => dF,
      Q: () => TF,
      R: () => tF,
      S: () => CF,
      W: () => aF,
      Y: () => lF,
      Z: () => sF,
      cb: () => OF,
      e: () => KF,
      gb: () => hF,
      h: () => zF,
      hb: () => fF,
      l: () => eF,
      lb: () => pF,
      p: () => SF,
      pb: () => UF,
      r: () => bF,
      rb: () => mF,
      sb: () => HF,
      u: () => XF,
      v: () => yF,
      vb: () => RF,
      x: () => kF,
      xb: () => oF
    });
    const KF = {
      GLSL: 0,
      WGSL: 1
    };

    function sF(FF) {
      return FF === KF.WGSL
    }

    function AF(FF, cF, IF) {
      return sF(FF) ? IF : cF
    }
    const uF = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function iF(FF, cF) {
      if (!sF(FF)) return cF;
      const IF = uF.get(cF);
      if (!IF) throw new Error(`No WGSL name for shader type "${cF}"`);
      return IF
    }

    function bF(FF, cF) {
      for (var IF = arguments.length, KF = new Array(IF > 2 ? IF - 2 : 0), sF = 2; sF < IF; sF++) KF[sF - 2] = arguments[sF];
      return `${iF(FF,cF)}(${KF.join(", ")})`
    }

    function oF(FF, cF) {
      return bF(FF, "int", cF)
    }

    function rF(FF, cF, IF, KF, AF) {
      return sF(FF) ? `var ${IF}: ${iF(FF,cF)} = ${KF};` : `${YF(FF,AF)}${cF} ${IF} = ${KF};`
    }

    function GF(FF, cF, IF) {
      return sF(FF) ? `var ${IF}: ${iF(FF,cF)};` : `${cF} ${IF};`
    }

    function kF(FF, cF, IF, KF) {
      return sF(FF) ? `const ${IF}: ${iF(FF,cF)} = ${KF};` : `const ${cF} ${IF} = ${KF};`
    }

    function QF(FF, cF, IF, KF, AF) {
      if (sF(FF)) {
        return `fn ${IF}(${KF.map((cF=>`${cF.name}: ${iF(FF,cF.type)}`)).join(", ")}) -> ${iF(FF,cF)} {${AF}}`
      }
      return `${cF} ${IF}(${KF.map((FF=>`${FF.type} ${FF.name}`)).join(", ")}) {${AF}}`
    }

    function YF(FF, cF) {
      return !cF || sF(FF) ? "" : `${cF} `
    }

    function zF(FF, cF, IF, KF) {
      return sF(FF) ? `attribute ${cF}: ${iF(FF,IF)};` : `attribute ${YF(FF,KF)}${IF} ${cF};`
    }

    function BF(FF, cF, IF, KF) {
      return sF(FF) ? `varying ${cF}: ${iF(FF,IF)};` : `varying ${YF(FF,KF)}${IF} ${cF};`
    }

    function JF(FF, cF, IF) {
      return sF(FF) ? `uniform ${cF}: ${iF(FF,IF)};` : `uniform ${IF} ${cF};`
    }

    function SF(FF) {
      return sF(FF) ? "vertexOutputs.position" : "gl_Position"
    }

    function VF(FF, cF) {
      return sF(FF) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${cF}}` : `void main() {${cF}}`
    }

    function tF(FF, cF) {
      return sF(FF) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${cF}}` : `void main() {${cF}}`
    }

    function RF(FF, cF, IF) {
      if (sF(FF)) {
        return [`var ${cF}Sampler: sampler;`, `var ${cF}: ${"2dArray"===IF?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===IF?"sampler2DArray":"sampler2D"} ${cF};`
    }

    function pF(FF, cF, IF) {
      return sF(FF) ? `textureSample(${cF}, ${cF}Sampler, ${IF})` : `texture2D(${cF}, ${IF})`
    }

    function fF(FF, cF, IF, KF, AF) {
      if (sF(FF)) {
        return `${AF?"textureSampleLevel":"textureSample"}(${cF}, ${cF}Sampler, ${IF}, ${oF(FF,`round(${KF})`)}${AF?`, ${AF}`:""})`
      }
      const uF = bF(FF, "vec3", IF, KF);
      return AF ? `textureLod(${cF}, ${uF}, ${AF})` : `texture(${cF}, ${uF})`
    }

    function MF(FF) {
      return sF(FF) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function eF(FF) {
      return sF(FF) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function DF(FF, cF) {
      return sF(FF) ? `vertexInputs.${cF}` : cF
    }

    function LF(FF, cF) {
      return sF(FF) ? `vertexOutputs.${cF}` : cF
    }

    function CF(FF, cF) {
      return sF(FF) ? `fragmentInputs.${cF}` : cF
    }

    function xF(FF, cF) {
      return sF(FF) ? `uniforms.${cF}` : cF
    }

    function aF(FF, cF, IF) {
      return sF(FF) ? `frame.${cF}` : IF
    }

    function qF(FF) {
      return sF(FF) ? "scene.vEyePosition" : "vEyePosition"
    }

    function PF(FF) {
      return sF(FF) ? "mesh.visibility" : "visibility"
    }

    function TF(FF) {
      return sF(FF) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function dF(FF) {
      return sF(FF) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function XF(FF, cF) {
      return sF(FF) ? `dpdx(${cF})` : `dFdx(${cF})`
    }

    function yF(FF, cF) {
      return sF(FF) ? `dpdy(${cF})` : `dFdy(${cF})`
    }

    function lF(FF, cF) {
      return sF(FF) ? `inverseSqrt(${cF})` : `inversesqrt(${cF})`
    }

    function HF(FF, cF, IF, KF) {
      return sF(FF) ? `select(${KF}, ${IF}, ${cF})` : `((${cF}) ? (${IF}) : (${KF}))`
    }

    function OF(FF, cF, IF) {
      return sF(FF) ? `((${cF}) - (${IF}) * floor((${cF}) / (${IF})))` : `mod(${cF}, ${IF})`
    }

    function UF(FF, cF, IF) {
      return sF(FF) ? `${cF} = vec4f(${IF}, ${cF}.a);` : `${cF}.rgb = ${IF};`
    }

    function hF(FF, cF, IF) {
      return sF(FF) ? `${cF} = vec4f(${cF}.rgb * (${IF}), ${cF}.a);` : `${cF}.rgb *= ${IF};`
    }

    function mF(FF, cF, IF) {
      return sF(FF) ? `${cF} = vec4f(${IF}, ${cF}.w);` : `${cF}.xyz = ${IF};`
    }
  },
  43316: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    class KF {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.ShadersRepository : KF.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.ShadersStore : KF.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.IncludesShadersStore : KF.IncludesShadersStoreWGSL
      }
    }
    KF.ShadersRepository = "src/Shaders/", KF.ShadersStore = {}, KF.IncludesShadersStore = {}, KF.ShadersRepositoryWGSL = "src/ShadersWGSL/", KF.ShadersStoreWGSL = {}, KF.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);