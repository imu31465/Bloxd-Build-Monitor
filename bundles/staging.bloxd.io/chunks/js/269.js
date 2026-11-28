export const id = 269;
export const ids = [269];
export const modules = {
  64901: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      DEVTOOLS_SHADERS: () => nJ,
      registerDevtoolsShader: () => WJ
    });
    var eJ = cJ(41811),
      sJ = cJ(38721);
    const nJ = {
      devtoolsNormal: function(JJ) {
        return {
          vertex: `\n\t\t\t${(0,sJ.f)(JJ,"position","vec3")}\n\t\t\t${(0,sJ.f)(JJ,"normal","vec3")}\n\t\t\t${(0,sJ.Ab)(JJ,"worldViewProjection","mat4")}\n\t\t\t${(0,sJ.Ab)(JJ,"world","mat4")}\n\t\t\t${(0,sJ.Eb)(JJ,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sJ.Fb)(JJ,`\n\t\t\t\t${(0,sJ.m)(JJ)} = ${(0,sJ.Db)(JJ,"worldViewProjection")} * ${(0,sJ.n)(JJ,"vec4",(0,sJ.Ib)(JJ,"position"),"1.0")};\n\t\t\t\t${(0,sJ.Lb)(JJ,"vNormal")} = normalize((${(0,sJ.Db)(JJ,"world")} * ${(0,sJ.n)(JJ,"vec4",(0,sJ.Ib)(JJ,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,sJ.Eb)(JJ,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sJ.T)(JJ,`\n\t\t\t\t\n\t\t\t\t${(0,sJ.F)(JJ,"vec3","normalColor",`abs(${(0,sJ.V)(JJ,"vNormal")})`)}\n\t\t\t\t${(0,sJ.P)(JJ)} = ${(0,sJ.n)(JJ,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(JJ) {
        return {
          vertex: `\n\t\t\t${(0,sJ.f)(JJ,"position","vec3")}\n\t\t\t${(0,sJ.Ab)(JJ,"worldViewProjection","mat4")}\n\n\t\t\t${(0,sJ.Fb)(JJ,`\n\t\t\t\t${(0,sJ.m)(JJ)} = ${(0,sJ.Db)(JJ,"worldViewProjection")} * ${(0,sJ.n)(JJ,"vec4",(0,sJ.Ib)(JJ,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,sJ.T)(JJ,`\n\t\t\t\t${(0,sJ.P)(JJ)} = ${(0,sJ.n)(JJ,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(JJ) {
        return {
          vertex: `\n\t\t\t${(0,sJ.f)(JJ,"position","vec3")}\n\t\t\t${(0,sJ.Ab)(JJ,"worldViewProjection","mat4")}\n\t\t\t${(0,sJ.Ab)(JJ,"world","mat4")}\n\t\t\t${(0,sJ.Ab)(JJ,"cameraPosition","vec3")}\n\t\t\t${(0,sJ.Eb)(JJ,"vDepth","float","mediump")}\n\n\t\t\t${(0,sJ.Fb)(JJ,`\n\t\t\t\t${(0,sJ.m)(JJ)} = ${(0,sJ.Db)(JJ,"worldViewProjection")} * ${(0,sJ.n)(JJ,"vec4",(0,sJ.Ib)(JJ,"position"),"1.0")};\n\t\t\t\t${(0,sJ.F)(JJ,"vec3","worldPosition",`(${(0,sJ.Db)(JJ,"world")} * ${(0,sJ.n)(JJ,"vec4",(0,sJ.Ib)(JJ,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,sJ.Lb)(JJ,"vDepth")} = distance(worldPosition, ${(0,sJ.Db)(JJ,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,sJ.Eb)(JJ,"vDepth","float","mediump")}\n\t\t\t${(0,sJ.Ab)(JJ,"maxDepth","float")}\n\t\t\t${(0,sJ.Ab)(JJ,"minDepth","float")}\n\n\t\t\t${(0,sJ.T)(JJ,`\n\t\t\t\t\n\t\t\t\t${(0,sJ.F)(JJ,"float","normalizedDepth",`clamp((${(0,sJ.V)(JJ,"vDepth")} - ${(0,sJ.Db)(JJ,"minDepth")}) / (${(0,sJ.Db)(JJ,"maxDepth")} - ${(0,sJ.Db)(JJ,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,sJ.F)(JJ,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,sJ.P)(JJ)} = ${(0,sJ.n)(JJ,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function WJ(JJ, ZJ) {
      const {
        vertex: cJ,
        fragment: sJ
      } = nJ[JJ](ZJ), WJ = eJ.c.GetShadersStore(ZJ);
      WJ[`${JJ}VertexShader`] = cJ, WJ[`${JJ}FragmentShader`] = sJ
    }
  },
  38721: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      $: () => uJ,
      Ab: () => pJ,
      B: () => hJ,
      Db: () => zJ,
      Eb: () => gJ,
      F: () => iJ,
      Fb: () => jJ,
      G: () => bJ,
      Ib: () => HJ,
      J: () => VJ,
      L: () => nJ,
      Lb: () => aJ,
      P: () => dJ,
      Q: () => kJ,
      T: () => IJ,
      V: () => vJ,
      Z: () => QJ,
      cb: () => sJ,
      d: () => eJ,
      db: () => GJ,
      f: () => tJ,
      gb: () => KJ,
      hb: () => NJ,
      ib: () => AJ,
      j: () => EJ,
      lb: () => LJ,
      m: () => qJ,
      mb: () => lJ,
      n: () => xJ,
      p: () => MJ,
      qb: () => yJ,
      s: () => YJ,
      ub: () => OJ,
      v: () => SJ,
      wb: () => wJ,
      yb: () => FJ,
      z: () => RJ
    });
    const eJ = {
      GLSL: 0,
      WGSL: 1
    };

    function sJ(JJ) {
      return JJ === eJ.WGSL
    }

    function nJ(JJ, ZJ, cJ) {
      return sJ(JJ) ? cJ : ZJ
    }
    const WJ = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function PJ(JJ, ZJ) {
      if (!sJ(JJ)) return ZJ;
      const cJ = WJ.get(ZJ);
      if (!cJ) throw new Error(`No WGSL name for shader type "${ZJ}"`);
      return cJ
    }

    function xJ(JJ, ZJ) {
      for (var cJ = arguments.length, eJ = new Array(cJ > 2 ? cJ - 2 : 0), sJ = 2; sJ < cJ; sJ++) eJ[sJ - 2] = arguments[sJ];
      return `${PJ(JJ,ZJ)}(${eJ.join(", ")})`
    }

    function FJ(JJ, ZJ) {
      return xJ(JJ, "int", ZJ)
    }

    function iJ(JJ, ZJ, cJ, eJ, nJ) {
      return sJ(JJ) ? `var ${cJ}: ${PJ(JJ,ZJ)} = ${eJ};` : `${CJ(JJ,nJ)}${ZJ} ${cJ} = ${eJ};`
    }

    function hJ(JJ, ZJ, cJ) {
      return sJ(JJ) ? `var ${cJ}: ${PJ(JJ,ZJ)};` : `${ZJ} ${cJ};`
    }

    function SJ(JJ, ZJ, cJ, eJ) {
      return sJ(JJ) ? `const ${cJ}: ${PJ(JJ,ZJ)} = ${eJ};` : `const ${ZJ} ${cJ} = ${eJ};`
    }

    function RJ(JJ, ZJ, cJ, eJ, nJ) {
      if (sJ(JJ)) {
        return `fn ${cJ}(${eJ.map((ZJ=>`${ZJ.name}: ${PJ(JJ,ZJ.type)}`)).join(", ")}) -> ${PJ(JJ,ZJ)} {${nJ}}`
      }
      return `${ZJ} ${cJ}(${eJ.map((JJ=>`${JJ.type} ${JJ.name}`)).join(", ")}) {${nJ}}`
    }

    function CJ(JJ, ZJ) {
      return !ZJ || sJ(JJ) ? "" : `${ZJ} `
    }

    function tJ(JJ, ZJ, cJ, eJ) {
      return sJ(JJ) ? `attribute ${ZJ}: ${PJ(JJ,cJ)};` : `attribute ${CJ(JJ,eJ)}${cJ} ${ZJ};`
    }

    function gJ(JJ, ZJ, cJ, eJ) {
      return sJ(JJ) ? `varying ${ZJ}: ${PJ(JJ,cJ)};` : `varying ${CJ(JJ,eJ)}${cJ} ${ZJ};`
    }

    function pJ(JJ, ZJ, cJ) {
      return sJ(JJ) ? `uniform ${ZJ}: ${PJ(JJ,cJ)};` : `uniform ${cJ} ${ZJ};`
    }

    function qJ(JJ) {
      return sJ(JJ) ? "vertexOutputs.position" : "gl_Position"
    }

    function jJ(JJ, ZJ) {
      return sJ(JJ) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${ZJ}}` : `void main() {${ZJ}}`
    }

    function IJ(JJ, ZJ) {
      return sJ(JJ) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${ZJ}}` : `void main() {${ZJ}}`
    }

    function wJ(JJ, ZJ, cJ) {
      if (sJ(JJ)) {
        return [`var ${ZJ}Sampler: sampler;`, `var ${ZJ}: ${"2dArray"===cJ?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===cJ?"sampler2DArray":"sampler2D"} ${ZJ};`
    }

    function LJ(JJ, ZJ, cJ) {
      return sJ(JJ) ? `textureSample(${ZJ}, ${ZJ}Sampler, ${cJ})` : `texture2D(${ZJ}, ${cJ})`
    }

    function AJ(JJ, ZJ, cJ, eJ, nJ) {
      if (sJ(JJ)) {
        return `${nJ?"textureSampleLevel":"textureSample"}(${ZJ}, ${ZJ}Sampler, ${cJ}, ${FJ(JJ,`round(${eJ})`)}${nJ?`, ${nJ}`:""})`
      }
      const WJ = xJ(JJ, "vec3", cJ, eJ);
      return nJ ? `textureLod(${ZJ}, ${WJ}, ${nJ})` : `texture(${ZJ}, ${WJ})`
    }

    function bJ(JJ) {
      return sJ(JJ) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function EJ(JJ) {
      return sJ(JJ) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function HJ(JJ, ZJ) {
      return sJ(JJ) ? `vertexInputs.${ZJ}` : ZJ
    }

    function aJ(JJ, ZJ) {
      return sJ(JJ) ? `vertexOutputs.${ZJ}` : ZJ
    }

    function vJ(JJ, ZJ) {
      return sJ(JJ) ? `fragmentInputs.${ZJ}` : ZJ
    }

    function zJ(JJ, ZJ) {
      return sJ(JJ) ? `uniforms.${ZJ}` : ZJ
    }

    function QJ(JJ, ZJ, cJ) {
      return sJ(JJ) ? `frame.${ZJ}` : cJ
    }

    function VJ(JJ) {
      return sJ(JJ) ? "scene.vEyePosition" : "vEyePosition"
    }

    function GJ(JJ) {
      return sJ(JJ) ? "mesh.visibility" : "visibility"
    }

    function kJ(JJ) {
      return sJ(JJ) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function dJ(JJ) {
      return sJ(JJ) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function MJ(JJ, ZJ) {
      return sJ(JJ) ? `dpdx(${ZJ})` : `dFdx(${ZJ})`
    }

    function YJ(JJ, ZJ) {
      return sJ(JJ) ? `dpdy(${ZJ})` : `dFdy(${ZJ})`
    }

    function uJ(JJ, ZJ) {
      return sJ(JJ) ? `inverseSqrt(${ZJ})` : `inversesqrt(${ZJ})`
    }

    function OJ(JJ, ZJ, cJ, eJ) {
      return sJ(JJ) ? `select(${eJ}, ${cJ}, ${ZJ})` : `((${ZJ}) ? (${cJ}) : (${eJ}))`
    }

    function KJ(JJ, ZJ, cJ) {
      return sJ(JJ) ? `((${ZJ}) - (${cJ}) * floor((${ZJ}) / (${cJ})))` : `mod(${ZJ}, ${cJ})`
    }

    function lJ(JJ, ZJ, cJ) {
      return sJ(JJ) ? `${ZJ} = vec4f(${cJ}, ${ZJ}.a);` : `${ZJ}.rgb = ${cJ};`
    }

    function NJ(JJ, ZJ, cJ) {
      return sJ(JJ) ? `${ZJ} = vec4f(${ZJ}.rgb * (${cJ}), ${ZJ}.a);` : `${ZJ}.rgb *= ${cJ};`
    }

    function yJ(JJ, ZJ, cJ) {
      return sJ(JJ) ? `${ZJ} = vec4f(${cJ}, ${ZJ}.w);` : `${ZJ}.xyz = ${cJ};`
    }
  },
  41811: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? eJ.ShadersRepository : eJ.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? eJ.ShadersStore : eJ.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? eJ.IncludesShadersStore : eJ.IncludesShadersStoreWGSL
      }
    }
    eJ.ShadersRepository = "src/Shaders/", eJ.ShadersStore = {}, eJ.IncludesShadersStore = {}, eJ.ShadersRepositoryWGSL = "src/ShadersWGSL/", eJ.ShadersStoreWGSL = {}, eJ.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);