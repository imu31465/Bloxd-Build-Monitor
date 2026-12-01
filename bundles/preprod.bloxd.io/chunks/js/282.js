export const id = 282;
export const ids = [282];
export const modules = {
  65714: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      DEVTOOLS_SHADERS: () => vF,
      registerDevtoolsShader: () => WF
    });
    var HF = pF(42669),
      oF = pF(39526);
    const vF = {
      devtoolsNormal: function(FF) {
        return {
          vertex: `\n\t\t\t${(0,oF.e)(FF,"position","vec3")}\n\t\t\t${(0,oF.e)(FF,"normal","vec3")}\n\t\t\t${(0,oF.yb)(FF,"worldViewProjection","mat4")}\n\t\t\t${(0,oF.yb)(FF,"world","mat4")}\n\t\t\t${(0,oF.Db)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,oF.Eb)(FF,`\n\t\t\t\t${(0,oF.g)(FF)} = ${(0,oF.Ab)(FF,"worldViewProjection")} * ${(0,oF.i)(FF,"vec4",(0,oF.Fb)(FF,"position"),"1.0")};\n\t\t\t\t${(0,oF.Hb)(FF,"vNormal")} = normalize((${(0,oF.Ab)(FF,"world")} * ${(0,oF.i)(FF,"vec4",(0,oF.Fb)(FF,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,oF.Db)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,oF.M)(FF,`\n\t\t\t\t\n\t\t\t\t${(0,oF.y)(FF,"vec3","normalColor",`abs(${(0,oF.N)(FF,"vNormal")})`)}\n\t\t\t\t${(0,oF.F)(FF)} = ${(0,oF.i)(FF,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(FF) {
        return {
          vertex: `\n\t\t\t${(0,oF.e)(FF,"position","vec3")}\n\t\t\t${(0,oF.yb)(FF,"worldViewProjection","mat4")}\n\n\t\t\t${(0,oF.Eb)(FF,`\n\t\t\t\t${(0,oF.g)(FF)} = ${(0,oF.Ab)(FF,"worldViewProjection")} * ${(0,oF.i)(FF,"vec4",(0,oF.Fb)(FF,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,oF.M)(FF,`\n\t\t\t\t${(0,oF.F)(FF)} = ${(0,oF.i)(FF,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(FF) {
        return {
          vertex: `\n\t\t\t${(0,oF.e)(FF,"position","vec3")}\n\t\t\t${(0,oF.yb)(FF,"worldViewProjection","mat4")}\n\t\t\t${(0,oF.yb)(FF,"world","mat4")}\n\t\t\t${(0,oF.yb)(FF,"cameraPosition","vec3")}\n\t\t\t${(0,oF.Db)(FF,"vDepth","float","mediump")}\n\n\t\t\t${(0,oF.Eb)(FF,`\n\t\t\t\t${(0,oF.g)(FF)} = ${(0,oF.Ab)(FF,"worldViewProjection")} * ${(0,oF.i)(FF,"vec4",(0,oF.Fb)(FF,"position"),"1.0")};\n\t\t\t\t${(0,oF.y)(FF,"vec3","worldPosition",`(${(0,oF.Ab)(FF,"world")} * ${(0,oF.i)(FF,"vec4",(0,oF.Fb)(FF,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,oF.Hb)(FF,"vDepth")} = distance(worldPosition, ${(0,oF.Ab)(FF,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,oF.Db)(FF,"vDepth","float","mediump")}\n\t\t\t${(0,oF.yb)(FF,"maxDepth","float")}\n\t\t\t${(0,oF.yb)(FF,"minDepth","float")}\n\n\t\t\t${(0,oF.M)(FF,`\n\t\t\t\t\n\t\t\t\t${(0,oF.y)(FF,"float","normalizedDepth",`clamp((${(0,oF.N)(FF,"vDepth")} - ${(0,oF.Ab)(FF,"minDepth")}) / (${(0,oF.Ab)(FF,"maxDepth")} - ${(0,oF.Ab)(FF,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,oF.y)(FF,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,oF.F)(FF)} = ${(0,oF.i)(FF,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function WF(FF, jF) {
      const {
        vertex: pF,
        fragment: oF
      } = vF[FF](jF), WF = HF.c.GetShadersStore(jF);
      WF[`${FF}VertexShader`] = pF, WF[`${FF}FragmentShader`] = oF
    }
  },
  39526: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => BF,
      A: () => LF,
      Ab: () => MF,
      Db: () => ZF,
      E: () => vF,
      Eb: () => RF,
      F: () => aF,
      Fb: () => QF,
      Hb: () => mF,
      I: () => fF,
      M: () => DF,
      N: () => IF,
      R: () => TF,
      U: () => dF,
      V: () => oF,
      X: () => xF,
      c: () => HF,
      cb: () => UF,
      e: () => sF,
      eb: () => OF,
      f: () => XF,
      g: () => JF,
      gb: () => bF,
      i: () => KF,
      ib: () => AF,
      k: () => VF,
      m: () => EF,
      mb: () => eF,
      o: () => gF,
      ob: () => nF,
      q: () => iF,
      rb: () => hF,
      u: () => qF,
      ub: () => zF,
      y: () => CF,
      yb: () => yF,
      z: () => YF
    });
    const HF = {
      GLSL: 0,
      WGSL: 1
    };

    function oF(FF) {
      return FF === HF.WGSL
    }

    function vF(FF, jF, pF) {
      return oF(FF) ? pF : jF
    }
    const WF = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function tF(FF, jF) {
      if (!oF(FF)) return jF;
      const pF = WF.get(jF);
      if (!pF) throw new Error(`No WGSL name for shader type "${jF}"`);
      return pF
    }

    function KF(FF, jF) {
      for (var pF = arguments.length, HF = new Array(pF > 2 ? pF - 2 : 0), oF = 2; oF < pF; oF++) HF[oF - 2] = arguments[oF];
      return `${tF(FF,jF)}(${HF.join(", ")})`
    }

    function zF(FF, jF) {
      return KF(FF, "int", jF)
    }

    function CF(FF, jF, pF, HF, vF) {
      return oF(FF) ? `var ${pF}: ${tF(FF,jF)} = ${HF};` : `${lF(FF,vF)}${jF} ${pF} = ${HF};`
    }

    function qF(FF, jF, pF) {
      return oF(FF) ? `var ${pF}: ${tF(FF,jF)};` : `${jF} ${pF};`
    }

    function gF(FF, jF, pF, HF) {
      return oF(FF) ? `const ${pF}: ${tF(FF,jF)} = ${HF};` : `const ${jF} ${pF} = ${HF};`
    }

    function iF(FF, jF, pF, HF, vF) {
      if (oF(FF)) {
        return `fn ${pF}(${HF.map((jF=>`${jF.name}: ${tF(FF,jF.type)}`)).join(", ")}) -> ${tF(FF,jF)} {${vF}}`
      }
      return `${jF} ${pF}(${HF.map((FF=>`${FF.type} ${FF.name}`)).join(", ")}) {${vF}}`
    }

    function lF(FF, jF) {
      return !jF || oF(FF) ? "" : `${jF} `
    }

    function sF(FF, jF, pF, HF) {
      return oF(FF) ? `attribute ${jF}: ${tF(FF,pF)};` : `attribute ${lF(FF,HF)}${pF} ${jF};`
    }

    function ZF(FF, jF, pF, HF) {
      return oF(FF) ? `varying ${jF}: ${tF(FF,pF)};` : `varying ${lF(FF,HF)}${pF} ${jF};`
    }

    function yF(FF, jF, pF) {
      return oF(FF) ? `uniform ${jF}: ${tF(FF,pF)};` : `uniform ${pF} ${jF};`
    }

    function JF(FF) {
      return oF(FF) ? "vertexOutputs.position" : "gl_Position"
    }

    function RF(FF, jF) {
      return oF(FF) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${jF}}` : `void main() {${jF}}`
    }

    function DF(FF, jF) {
      return oF(FF) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${jF}}` : `void main() {${jF}}`
    }

    function hF(FF, jF, pF) {
      if (oF(FF)) {
        return [`var ${jF}Sampler: sampler;`, `var ${jF}: ${"2dArray"===pF?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===pF?"sampler2DArray":"sampler2D"} ${jF};`
    }

    function bF(FF, jF, pF) {
      return oF(FF) ? `textureSample(${jF}, ${jF}Sampler, ${pF})` : `texture2D(${jF}, ${pF})`
    }

    function OF(FF, jF, pF, HF, vF) {
      if (oF(FF)) {
        return `${vF?"textureSampleLevel":"textureSample"}(${jF}, ${jF}Sampler, ${pF}, ${zF(FF,`round(${HF})`)}${vF?`, ${vF}`:""})`
      }
      const WF = KF(FF, "vec3", pF, HF);
      return vF ? `textureLod(${jF}, ${WF}, ${vF})` : `texture(${jF}, ${WF})`
    }

    function YF(FF) {
      return oF(FF) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function XF(FF) {
      return oF(FF) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function QF(FF, jF) {
      return oF(FF) ? `vertexInputs.${jF}` : jF
    }

    function mF(FF, jF) {
      return oF(FF) ? `vertexOutputs.${jF}` : jF
    }

    function IF(FF, jF) {
      return oF(FF) ? `fragmentInputs.${jF}` : jF
    }

    function MF(FF, jF) {
      return oF(FF) ? `uniforms.${jF}` : jF
    }

    function TF(FF, jF, pF) {
      return oF(FF) ? `frame.${jF}` : pF
    }

    function LF(FF) {
      return oF(FF) ? "scene.vEyePosition" : "vEyePosition"
    }

    function xF(FF) {
      return oF(FF) ? "mesh.visibility" : "visibility"
    }

    function fF(FF) {
      return oF(FF) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function aF(FF) {
      return oF(FF) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function VF(FF, jF) {
      return oF(FF) ? `dpdx(${jF})` : `dFdx(${jF})`
    }

    function EF(FF, jF) {
      return oF(FF) ? `dpdy(${jF})` : `dFdy(${jF})`
    }

    function dF(FF, jF) {
      return oF(FF) ? `inverseSqrt(${jF})` : `inversesqrt(${jF})`
    }

    function nF(FF, jF, pF, HF) {
      return oF(FF) ? `select(${HF}, ${pF}, ${jF})` : `((${jF}) ? (${pF}) : (${HF}))`
    }

    function BF(FF, jF, pF) {
      return oF(FF) ? `((${jF}) - (${pF}) * floor((${jF}) / (${pF})))` : `mod(${jF}, ${pF})`
    }

    function AF(FF, jF, pF) {
      return oF(FF) ? `${jF} = vec4f(${pF}, ${jF}.a);` : `${jF}.rgb = ${pF};`
    }

    function UF(FF, jF, pF) {
      return oF(FF) ? `${jF} = vec4f(${jF}.rgb * (${pF}), ${jF}.a);` : `${jF}.rgb *= ${pF};`
    }

    function eF(FF, jF, pF) {
      return oF(FF) ? `${jF} = vec4f(${pF}, ${jF}.w);` : `${jF}.xyz = ${pF};`
    }
  },
  42669: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF
    });
    class HF {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.ShadersRepository : HF.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.ShadersStore : HF.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.IncludesShadersStore : HF.IncludesShadersStoreWGSL
      }
    }
    HF.ShadersRepository = "src/Shaders/", HF.ShadersStore = {}, HF.IncludesShadersStore = {}, HF.ShadersRepositoryWGSL = "src/ShadersWGSL/", HF.ShadersStoreWGSL = {}, HF.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);