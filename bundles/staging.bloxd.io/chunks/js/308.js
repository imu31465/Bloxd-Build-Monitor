export const id = 308;
export const ids = [308];
export const modules = {
  68528: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      DEVTOOLS_SHADERS: () => VN,
      registerDevtoolsShader: () => uN
    });
    var tN = eN(44633),
      ON = eN(41385);
    const VN = {
      devtoolsNormal: function(NN) {
        return {
          vertex: `\n\t\t\t${(0,ON.i)(NN,"position","vec3")}\n\t\t\t${(0,ON.i)(NN,"normal","vec3")}\n\t\t\t${(0,ON.Ab)(NN,"worldViewProjection","mat4")}\n\t\t\t${(0,ON.Ab)(NN,"world","mat4")}\n\t\t\t${(0,ON.Gb)(NN,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,ON.Hb)(NN,`\n\t\t\t\t${(0,ON.o)(NN)} = ${(0,ON.Db)(NN,"worldViewProjection")} * ${(0,ON.s)(NN,"vec4",(0,ON.Lb)(NN,"position"),"1.0")};\n\t\t\t\t${(0,ON.Nb)(NN,"vNormal")} = normalize((${(0,ON.Db)(NN,"world")} * ${(0,ON.s)(NN,"vec4",(0,ON.Lb)(NN,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,ON.Gb)(NN,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,ON.W)(NN,`\n\t\t\t\t\n\t\t\t\t${(0,ON.E)(NN,"vec3","normalColor",`abs(${(0,ON._)(NN,"vNormal")})`)}\n\t\t\t\t${(0,ON.Q)(NN)} = ${(0,ON.s)(NN,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(NN) {
        return {
          vertex: `\n\t\t\t${(0,ON.i)(NN,"position","vec3")}\n\t\t\t${(0,ON.Ab)(NN,"worldViewProjection","mat4")}\n\n\t\t\t${(0,ON.Hb)(NN,`\n\t\t\t\t${(0,ON.o)(NN)} = ${(0,ON.Db)(NN,"worldViewProjection")} * ${(0,ON.s)(NN,"vec4",(0,ON.Lb)(NN,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,ON.W)(NN,`\n\t\t\t\t${(0,ON.Q)(NN)} = ${(0,ON.s)(NN,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(NN) {
        return {
          vertex: `\n\t\t\t${(0,ON.i)(NN,"position","vec3")}\n\t\t\t${(0,ON.Ab)(NN,"worldViewProjection","mat4")}\n\t\t\t${(0,ON.Ab)(NN,"world","mat4")}\n\t\t\t${(0,ON.Ab)(NN,"cameraPosition","vec3")}\n\t\t\t${(0,ON.Gb)(NN,"vDepth","float","mediump")}\n\n\t\t\t${(0,ON.Hb)(NN,`\n\t\t\t\t${(0,ON.o)(NN)} = ${(0,ON.Db)(NN,"worldViewProjection")} * ${(0,ON.s)(NN,"vec4",(0,ON.Lb)(NN,"position"),"1.0")};\n\t\t\t\t${(0,ON.E)(NN,"vec3","worldPosition",`(${(0,ON.Db)(NN,"world")} * ${(0,ON.s)(NN,"vec4",(0,ON.Lb)(NN,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,ON.Nb)(NN,"vDepth")} = distance(worldPosition, ${(0,ON.Db)(NN,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,ON.Gb)(NN,"vDepth","float","mediump")}\n\t\t\t${(0,ON.Ab)(NN,"maxDepth","float")}\n\t\t\t${(0,ON.Ab)(NN,"minDepth","float")}\n\n\t\t\t${(0,ON.W)(NN,`\n\t\t\t\t\n\t\t\t\t${(0,ON.E)(NN,"float","normalizedDepth",`clamp((${(0,ON._)(NN,"vDepth")} - ${(0,ON.Db)(NN,"minDepth")}) / (${(0,ON.Db)(NN,"maxDepth")} - ${(0,ON.Db)(NN,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,ON.E)(NN,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,ON.Q)(NN)} = ${(0,ON.s)(NN,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function uN(NN, nN) {
      const {
        vertex: eN,
        fragment: ON
      } = VN[NN](nN), uN = tN.d.GetShadersStore(nN);
      uN[`${NN}VertexShader`] = eN, uN[`${NN}FragmentShader`] = ON
    }
  },
  41385: (NN, nN, eN) => {
    eN.d(nN, {
      Ab: () => hN,
      C: () => LN,
      D: () => rN,
      Db: () => cN,
      E: () => fN,
      Gb: () => TN,
      H: () => wN,
      Hb: () => XN,
      L: () => yN,
      Lb: () => bN,
      Nb: () => GN,
      O: () => VN,
      Q: () => DN,
      U: () => MN,
      W: () => YN,
      _: () => sN,
      ab: () => oN,
      db: () => IN,
      e: () => tN,
      gb: () => ON,
      i: () => jN,
      jb: () => CN,
      k: () => ZN,
      kb: () => kN,
      lb: () => QN,
      mb: () => iN,
      nb: () => JN,
      o: () => RN,
      ob: () => UN,
      rb: () => lN,
      s: () => HN,
      tb: () => SN,
      u: () => pN,
      x: () => vN,
      xb: () => gN,
      z: () => dN,
      zb: () => FN
    });
    const tN = {
      GLSL: 0,
      WGSL: 1
    };

    function ON(NN) {
      return NN === tN.WGSL
    }

    function VN(NN, nN, eN) {
      return ON(NN) ? eN : nN
    }
    const uN = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function KN(NN, nN) {
      if (!ON(NN)) return nN;
      const eN = uN.get(nN);
      if (!eN) throw new Error(`No WGSL name for shader type "${nN}"`);
      return eN
    }

    function HN(NN, nN) {
      for (var eN = arguments.length, tN = new Array(eN > 2 ? eN - 2 : 0), ON = 2; ON < eN; ON++) tN[ON - 2] = arguments[ON];
      return `${KN(NN,nN)}(${tN.join(", ")})`
    }

    function FN(NN, nN) {
      return HN(NN, "int", nN)
    }

    function fN(NN, nN, eN, tN, VN) {
      return ON(NN) ? `var ${eN}: ${KN(NN,nN)} = ${tN};` : `${BN(NN,VN)}${nN} ${eN} = ${tN};`
    }

    function rN(NN, nN, eN) {
      return ON(NN) ? `var ${eN}: ${KN(NN,nN)};` : `${nN} ${eN};`
    }

    function dN(NN, nN, eN, tN) {
      return ON(NN) ? `const ${eN}: ${KN(NN,nN)} = ${tN};` : `const ${nN} ${eN} = ${tN};`
    }

    function LN(NN, nN, eN, tN, VN) {
      if (ON(NN)) {
        return `fn ${eN}(${tN.map((nN=>`${nN.name}: ${KN(NN,nN.type)}`)).join(", ")}) -> ${KN(NN,nN)} {${VN}}`
      }
      return `${nN} ${eN}(${tN.map((NN=>`${NN.type} ${NN.name}`)).join(", ")}) {${VN}}`
    }

    function BN(NN, nN) {
      return !nN || ON(NN) ? "" : `${nN} `
    }

    function jN(NN, nN, eN, tN) {
      return ON(NN) ? `attribute ${nN}: ${KN(NN,eN)};` : `attribute ${BN(NN,tN)}${eN} ${nN};`
    }

    function TN(NN, nN, eN, tN) {
      return ON(NN) ? `varying ${nN}: ${KN(NN,eN)};` : `varying ${BN(NN,tN)}${eN} ${nN};`
    }

    function hN(NN, nN, eN) {
      return ON(NN) ? `uniform ${nN}: ${KN(NN,eN)};` : `uniform ${eN} ${nN};`
    }

    function RN(NN) {
      return ON(NN) ? "vertexOutputs.position" : "gl_Position"
    }

    function XN(NN, nN) {
      return ON(NN) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${nN}}` : `void main() {${nN}}`
    }

    function YN(NN, nN) {
      return ON(NN) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${nN}}` : `void main() {${nN}}`
    }

    function gN(NN, nN, eN) {
      if (ON(NN)) {
        return [`var ${nN}Sampler: sampler;`, `var ${nN}: ${"2dArray"===eN?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===eN?"sampler2DArray":"sampler2D"} ${nN};`
    }

    function JN(NN, nN, eN) {
      return ON(NN) ? `textureSample(${nN}, ${nN}Sampler, ${eN})` : `texture2D(${nN}, ${eN})`
    }

    function iN(NN, nN, eN, tN, VN) {
      if (ON(NN)) {
        return `${VN?"textureSampleLevel":"textureSample"}(${nN}, ${nN}Sampler, ${eN}, ${FN(NN,`round(${tN})`)}${VN?`, ${VN}`:""})`
      }
      const uN = HN(NN, "vec3", eN, tN);
      return VN ? `textureLod(${nN}, ${uN}, ${VN})` : `texture(${nN}, ${uN})`
    }

    function wN(NN) {
      return ON(NN) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function ZN(NN) {
      return ON(NN) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function bN(NN, nN) {
      return ON(NN) ? `vertexInputs.${nN}` : nN
    }

    function GN(NN, nN) {
      return ON(NN) ? `vertexOutputs.${nN}` : nN
    }

    function sN(NN, nN) {
      return ON(NN) ? `fragmentInputs.${nN}` : nN
    }

    function cN(NN, nN) {
      return ON(NN) ? `uniforms.${nN}` : nN
    }

    function oN(NN, nN, eN) {
      return ON(NN) ? `frame.${nN}` : eN
    }

    function yN(NN) {
      return ON(NN) ? "scene.vEyePosition" : "vEyePosition"
    }

    function CN(NN) {
      return ON(NN) ? "mesh.visibility" : "visibility"
    }

    function MN(NN) {
      return ON(NN) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function DN(NN) {
      return ON(NN) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function pN(NN, nN) {
      return ON(NN) ? `dpdx(${nN})` : `dFdx(${nN})`
    }

    function vN(NN, nN) {
      return ON(NN) ? `dpdy(${nN})` : `dFdy(${nN})`
    }

    function IN(NN, nN) {
      return ON(NN) ? `inverseSqrt(${nN})` : `inversesqrt(${nN})`
    }

    function SN(NN, nN, eN, tN) {
      return ON(NN) ? `select(${tN}, ${eN}, ${nN})` : `((${nN}) ? (${eN}) : (${tN}))`
    }

    function kN(NN, nN, eN) {
      return ON(NN) ? `((${nN}) - (${eN}) * floor((${nN}) / (${eN})))` : `mod(${nN}, ${eN})`
    }

    function UN(NN, nN, eN) {
      return ON(NN) ? `${nN} = vec4f(${eN}, ${nN}.a);` : `${nN}.rgb = ${eN};`
    }

    function QN(NN, nN, eN) {
      return ON(NN) ? `${nN} = vec4f(${nN}.rgb * (${eN}), ${nN}.a);` : `${nN}.rgb *= ${eN};`
    }

    function lN(NN, nN, eN) {
      return ON(NN) ? `${nN} = vec4f(${eN}, ${nN}.w);` : `${nN}.xyz = ${eN};`
    }
  },
  44633: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    class tN {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tN.ShadersRepository : tN.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tN.ShadersStore : tN.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tN.IncludesShadersStore : tN.IncludesShadersStoreWGSL
      }
    }
    tN.ShadersRepository = "src/Shaders/", tN.ShadersStore = {}, tN.IncludesShadersStore = {}, tN.ShadersRepositoryWGSL = "src/ShadersWGSL/", tN.ShadersStoreWGSL = {}, tN.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);