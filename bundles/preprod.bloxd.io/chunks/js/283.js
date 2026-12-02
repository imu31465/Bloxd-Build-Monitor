export const id = 283;
export const ids = [283];
export const modules = {
  65876: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      DEVTOOLS_SHADERS: () => fV,
      registerDevtoolsShader: () => IV
    });
    var tV = PV(43189),
      pV = PV(40098);
    const fV = {
      devtoolsNormal: function(VV) {
        return {
          vertex: `\n\t\t\t${(0,pV.f)(VV,"position","vec3")}\n\t\t\t${(0,pV.f)(VV,"normal","vec3")}\n\t\t\t${(0,pV.Bb)(VV,"worldViewProjection","mat4")}\n\t\t\t${(0,pV.Bb)(VV,"world","mat4")}\n\t\t\t${(0,pV.Jb)(VV,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,pV.Lb)(VV,`\n\t\t\t\t${(0,pV.m)(VV)} = ${(0,pV.Fb)(VV,"worldViewProjection")} * ${(0,pV.n)(VV,"vec4",(0,pV.Ob)(VV,"position"),"1.0")};\n\t\t\t\t${(0,pV.Rb)(VV,"vNormal")} = normalize((${(0,pV.Fb)(VV,"world")} * ${(0,pV.n)(VV,"vec4",(0,pV.Ob)(VV,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,pV.Jb)(VV,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,pV.Q)(VV,`\n\t\t\t\t\n\t\t\t\t${(0,pV.C)(VV,"vec3","normalColor",`abs(${(0,pV.U)(VV,"vNormal")})`)}\n\t\t\t\t${(0,pV.K)(VV)} = ${(0,pV.n)(VV,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(VV) {
        return {
          vertex: `\n\t\t\t${(0,pV.f)(VV,"position","vec3")}\n\t\t\t${(0,pV.Bb)(VV,"worldViewProjection","mat4")}\n\n\t\t\t${(0,pV.Lb)(VV,`\n\t\t\t\t${(0,pV.m)(VV)} = ${(0,pV.Fb)(VV,"worldViewProjection")} * ${(0,pV.n)(VV,"vec4",(0,pV.Ob)(VV,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,pV.Q)(VV,`\n\t\t\t\t${(0,pV.K)(VV)} = ${(0,pV.n)(VV,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(VV) {
        return {
          vertex: `\n\t\t\t${(0,pV.f)(VV,"position","vec3")}\n\t\t\t${(0,pV.Bb)(VV,"worldViewProjection","mat4")}\n\t\t\t${(0,pV.Bb)(VV,"world","mat4")}\n\t\t\t${(0,pV.Bb)(VV,"cameraPosition","vec3")}\n\t\t\t${(0,pV.Jb)(VV,"vDepth","float","mediump")}\n\n\t\t\t${(0,pV.Lb)(VV,`\n\t\t\t\t${(0,pV.m)(VV)} = ${(0,pV.Fb)(VV,"worldViewProjection")} * ${(0,pV.n)(VV,"vec4",(0,pV.Ob)(VV,"position"),"1.0")};\n\t\t\t\t${(0,pV.C)(VV,"vec3","worldPosition",`(${(0,pV.Fb)(VV,"world")} * ${(0,pV.n)(VV,"vec4",(0,pV.Ob)(VV,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,pV.Rb)(VV,"vDepth")} = distance(worldPosition, ${(0,pV.Fb)(VV,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,pV.Jb)(VV,"vDepth","float","mediump")}\n\t\t\t${(0,pV.Bb)(VV,"maxDepth","float")}\n\t\t\t${(0,pV.Bb)(VV,"minDepth","float")}\n\n\t\t\t${(0,pV.Q)(VV,`\n\t\t\t\t\n\t\t\t\t${(0,pV.C)(VV,"float","normalizedDepth",`clamp((${(0,pV.U)(VV,"vDepth")} - ${(0,pV.Fb)(VV,"minDepth")}) / (${(0,pV.Fb)(VV,"maxDepth")} - ${(0,pV.Fb)(VV,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,pV.C)(VV,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,pV.K)(VV)} = ${(0,pV.n)(VV,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function IV(VV, XV) {
      const {
        vertex: PV,
        fragment: pV
      } = fV[VV](XV), IV = tV.d.GetShadersStore(XV);
      IV[`${VV}VertexShader`] = PV, IV[`${VV}FragmentShader`] = pV
    }
  },
  40098: (VV, XV, PV) => {
    PV.d(XV, {
      $: () => BV,
      Ab: () => jV,
      B: () => cV,
      Bb: () => nV,
      C: () => ZV,
      E: () => EV,
      F: () => aV,
      Fb: () => WV,
      J: () => fV,
      Jb: () => wV,
      K: () => uV,
      Lb: () => sV,
      O: () => zV,
      Ob: () => FV,
      Q: () => YV,
      Rb: () => KV,
      U: () => rV,
      Y: () => dV,
      d: () => tV,
      db: () => pV,
      eb: () => iV,
      f: () => TV,
      hb: () => oV,
      i: () => OV,
      jb: () => qV,
      m: () => eV,
      mb: () => lV,
      n: () => gV,
      pb: () => CV,
      q: () => vV,
      r: () => DV,
      sb: () => hV,
      tb: () => GV,
      u: () => bV,
      vb: () => QV,
      y: () => kV,
      zb: () => UV
    });
    const tV = {
      GLSL: 0,
      WGSL: 1
    };

    function pV(VV) {
      return VV === tV.WGSL
    }

    function fV(VV, XV, PV) {
      return pV(VV) ? PV : XV
    }
    const IV = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function SV(VV, XV) {
      if (!pV(VV)) return XV;
      const PV = IV.get(XV);
      if (!PV) throw new Error(`No WGSL name for shader type "${XV}"`);
      return PV
    }

    function gV(VV, XV) {
      for (var PV = arguments.length, tV = new Array(PV > 2 ? PV - 2 : 0), pV = 2; pV < PV; pV++) tV[pV - 2] = arguments[pV];
      return `${SV(VV,XV)}(${tV.join(", ")})`
    }

    function jV(VV, XV) {
      return gV(VV, "int", XV)
    }

    function ZV(VV, XV, PV, tV, fV) {
      return pV(VV) ? `var ${PV}: ${SV(VV,XV)} = ${tV};` : `${LV(VV,fV)}${XV} ${PV} = ${tV};`
    }

    function cV(VV, XV, PV) {
      return pV(VV) ? `var ${PV}: ${SV(VV,XV)};` : `${XV} ${PV};`
    }

    function bV(VV, XV, PV, tV) {
      return pV(VV) ? `const ${PV}: ${SV(VV,XV)} = ${tV};` : `const ${XV} ${PV} = ${tV};`
    }

    function kV(VV, XV, PV, tV, fV) {
      if (pV(VV)) {
        return `fn ${PV}(${tV.map((XV=>`${XV.name}: ${SV(VV,XV.type)}`)).join(", ")}) -> ${SV(VV,XV)} {${fV}}`
      }
      return `${XV} ${PV}(${tV.map((VV=>`${VV.type} ${VV.name}`)).join(", ")}) {${fV}}`
    }

    function LV(VV, XV) {
      return !XV || pV(VV) ? "" : `${XV} `
    }

    function TV(VV, XV, PV, tV) {
      return pV(VV) ? `attribute ${XV}: ${SV(VV,PV)};` : `attribute ${LV(VV,tV)}${PV} ${XV};`
    }

    function wV(VV, XV, PV, tV) {
      return pV(VV) ? `varying ${XV}: ${SV(VV,PV)};` : `varying ${LV(VV,tV)}${PV} ${XV};`
    }

    function nV(VV, XV, PV) {
      return pV(VV) ? `uniform ${XV}: ${SV(VV,PV)};` : `uniform ${PV} ${XV};`
    }

    function eV(VV) {
      return pV(VV) ? "vertexOutputs.position" : "gl_Position"
    }

    function sV(VV, XV) {
      return pV(VV) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${XV}}` : `void main() {${XV}}`
    }

    function YV(VV, XV) {
      return pV(VV) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${XV}}` : `void main() {${XV}}`
    }

    function UV(VV, XV, PV) {
      if (pV(VV)) {
        return [`var ${XV}Sampler: sampler;`, `var ${XV}: ${"2dArray"===PV?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===PV?"sampler2DArray":"sampler2D"} ${XV};`
    }

    function CV(VV, XV, PV) {
      return pV(VV) ? `textureSample(${XV}, ${XV}Sampler, ${PV})` : `texture2D(${XV}, ${PV})`
    }

    function lV(VV, XV, PV, tV, fV) {
      if (pV(VV)) {
        return `${fV?"textureSampleLevel":"textureSample"}(${XV}, ${XV}Sampler, ${PV}, ${jV(VV,`round(${tV})`)}${fV?`, ${fV}`:""})`
      }
      const IV = gV(VV, "vec3", PV, tV);
      return fV ? `textureLod(${XV}, ${IV}, ${fV})` : `texture(${XV}, ${IV})`
    }

    function EV(VV) {
      return pV(VV) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function OV(VV) {
      return pV(VV) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function FV(VV, XV) {
      return pV(VV) ? `vertexInputs.${XV}` : XV
    }

    function KV(VV, XV) {
      return pV(VV) ? `vertexOutputs.${XV}` : XV
    }

    function rV(VV, XV) {
      return pV(VV) ? `fragmentInputs.${XV}` : XV
    }

    function WV(VV, XV) {
      return pV(VV) ? `uniforms.${XV}` : XV
    }

    function dV(VV, XV, PV) {
      return pV(VV) ? `frame.${XV}` : PV
    }

    function aV(VV) {
      return pV(VV) ? "scene.vEyePosition" : "vEyePosition"
    }

    function iV(VV) {
      return pV(VV) ? "mesh.visibility" : "visibility"
    }

    function zV(VV) {
      return pV(VV) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function uV(VV) {
      return pV(VV) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function vV(VV, XV) {
      return pV(VV) ? `dpdx(${XV})` : `dFdx(${XV})`
    }

    function DV(VV, XV) {
      return pV(VV) ? `dpdy(${XV})` : `dFdy(${XV})`
    }

    function BV(VV, XV) {
      return pV(VV) ? `inverseSqrt(${XV})` : `inversesqrt(${XV})`
    }

    function QV(VV, XV, PV, tV) {
      return pV(VV) ? `select(${tV}, ${PV}, ${XV})` : `((${XV}) ? (${PV}) : (${tV}))`
    }

    function oV(VV, XV, PV) {
      return pV(VV) ? `((${XV}) - (${PV}) * floor((${XV}) / (${PV})))` : `mod(${XV}, ${PV})`
    }

    function hV(VV, XV, PV) {
      return pV(VV) ? `${XV} = vec4f(${PV}, ${XV}.a);` : `${XV}.rgb = ${PV};`
    }

    function qV(VV, XV, PV) {
      return pV(VV) ? `${XV} = vec4f(${XV}.rgb * (${PV}), ${XV}.a);` : `${XV}.rgb *= ${PV};`
    }

    function GV(VV, XV, PV) {
      return pV(VV) ? `${XV} = vec4f(${PV}, ${XV}.w);` : `${XV}.xyz = ${PV};`
    }
  },
  43189: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersRepository : tV.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersStore : tV.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.IncludesShadersStore : tV.IncludesShadersStoreWGSL
      }
    }
    tV.ShadersRepository = "src/Shaders/", tV.ShadersStore = {}, tV.IncludesShadersStore = {}, tV.ShadersRepositoryWGSL = "src/ShadersWGSL/", tV.ShadersStoreWGSL = {}, tV.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);