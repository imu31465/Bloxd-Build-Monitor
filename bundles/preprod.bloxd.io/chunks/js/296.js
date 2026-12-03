export const id = 296;
export const ids = [296];
export const modules = {
  67074: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      DEVTOOLS_SHADERS: () => TI,
      registerDevtoolsShader: () => eI
    });
    var WI = sI(43483),
      QI = sI(40378);
    const TI = {
      devtoolsNormal: function(II) {
        return {
          vertex: `\n\t\t\t${(0,QI.f)(II,"position","vec3")}\n\t\t\t${(0,QI.f)(II,"normal","vec3")}\n\t\t\t${(0,QI.Db)(II,"worldViewProjection","mat4")}\n\t\t\t${(0,QI.Db)(II,"world","mat4")}\n\t\t\t${(0,QI.Jb)(II,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,QI.Kb)(II,`\n\t\t\t\t${(0,QI.k)(II)} = ${(0,QI.Fb)(II,"worldViewProjection")} * ${(0,QI.l)(II,"vec4",(0,QI.Lb)(II,"position"),"1.0")};\n\t\t\t\t${(0,QI.Pb)(II,"vNormal")} = normalize((${(0,QI.Fb)(II,"world")} * ${(0,QI.l)(II,"vec4",(0,QI.Lb)(II,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,QI.Jb)(II,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,QI.S)(II,`\n\t\t\t\t\n\t\t\t\t${(0,QI.E)(II,"vec3","normalColor",`abs(${(0,QI.W)(II,"vNormal")})`)}\n\t\t\t\t${(0,QI.N)(II)} = ${(0,QI.l)(II,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(II) {
        return {
          vertex: `\n\t\t\t${(0,QI.f)(II,"position","vec3")}\n\t\t\t${(0,QI.Db)(II,"worldViewProjection","mat4")}\n\n\t\t\t${(0,QI.Kb)(II,`\n\t\t\t\t${(0,QI.k)(II)} = ${(0,QI.Fb)(II,"worldViewProjection")} * ${(0,QI.l)(II,"vec4",(0,QI.Lb)(II,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,QI.S)(II,`\n\t\t\t\t${(0,QI.N)(II)} = ${(0,QI.l)(II,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(II) {
        return {
          vertex: `\n\t\t\t${(0,QI.f)(II,"position","vec3")}\n\t\t\t${(0,QI.Db)(II,"worldViewProjection","mat4")}\n\t\t\t${(0,QI.Db)(II,"world","mat4")}\n\t\t\t${(0,QI.Db)(II,"cameraPosition","vec3")}\n\t\t\t${(0,QI.Jb)(II,"vDepth","float","mediump")}\n\n\t\t\t${(0,QI.Kb)(II,`\n\t\t\t\t${(0,QI.k)(II)} = ${(0,QI.Fb)(II,"worldViewProjection")} * ${(0,QI.l)(II,"vec4",(0,QI.Lb)(II,"position"),"1.0")};\n\t\t\t\t${(0,QI.E)(II,"vec3","worldPosition",`(${(0,QI.Fb)(II,"world")} * ${(0,QI.l)(II,"vec4",(0,QI.Lb)(II,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,QI.Pb)(II,"vDepth")} = distance(worldPosition, ${(0,QI.Fb)(II,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,QI.Jb)(II,"vDepth","float","mediump")}\n\t\t\t${(0,QI.Db)(II,"maxDepth","float")}\n\t\t\t${(0,QI.Db)(II,"minDepth","float")}\n\n\t\t\t${(0,QI.S)(II,`\n\t\t\t\t\n\t\t\t\t${(0,QI.E)(II,"float","normalizedDepth",`clamp((${(0,QI.W)(II,"vDepth")} - ${(0,QI.Fb)(II,"minDepth")}) / (${(0,QI.Fb)(II,"maxDepth")} - ${(0,QI.Fb)(II,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,QI.E)(II,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,QI.N)(II)} = ${(0,QI.l)(II,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function eI(II, RI) {
      const {
        vertex: sI,
        fragment: QI
      } = TI[II](RI), eI = WI.d.GetShadersStore(RI);
      eI[`${II}VertexShader`] = sI, eI[`${II}FragmentShader`] = QI
    }
  },
  40378: (II, RI, sI) => {
    sI.d(RI, {
      A: () => AI,
      Db: () => wI,
      E: () => lI,
      Fb: () => jI,
      G: () => pI,
      Jb: () => XI,
      K: () => ZI,
      Kb: () => kI,
      L: () => TI,
      Lb: () => KI,
      N: () => FI,
      O: () => CI,
      Pb: () => rI,
      S: () => bI,
      W: () => dI,
      X: () => nI,
      _: () => VI,
      bb: () => QI,
      cb: () => LI,
      d: () => WI,
      db: () => BI,
      eb: () => fI,
      f: () => qI,
      h: () => vI,
      ib: () => HI,
      jb: () => SI,
      k: () => EI,
      l: () => MI,
      mb: () => tI,
      o: () => iI,
      pb: () => YI,
      r: () => mI,
      sb: () => DI,
      v: () => cI,
      wb: () => xI,
      x: () => zI,
      zb: () => OI
    });
    const WI = {
      GLSL: 0,
      WGSL: 1
    };

    function QI(II) {
      return II === WI.WGSL
    }

    function TI(II, RI, sI) {
      return QI(II) ? sI : RI
    }
    const eI = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function gI(II, RI) {
      if (!QI(II)) return RI;
      const sI = eI.get(RI);
      if (!sI) throw new Error(`No WGSL name for shader type "${RI}"`);
      return sI
    }

    function MI(II, RI) {
      for (var sI = arguments.length, WI = new Array(sI > 2 ? sI - 2 : 0), QI = 2; QI < sI; QI++) WI[QI - 2] = arguments[QI];
      return `${gI(II,RI)}(${WI.join(", ")})`
    }

    function OI(II, RI) {
      return MI(II, "int", RI)
    }

    function lI(II, RI, sI, WI, TI) {
      return QI(II) ? `var ${sI}: ${gI(II,RI)} = ${WI};` : `${JI(II,TI)}${RI} ${sI} = ${WI};`
    }

    function AI(II, RI, sI) {
      return QI(II) ? `var ${sI}: ${gI(II,RI)};` : `${RI} ${sI};`
    }

    function cI(II, RI, sI, WI) {
      return QI(II) ? `const ${sI}: ${gI(II,RI)} = ${WI};` : `const ${RI} ${sI} = ${WI};`
    }

    function zI(II, RI, sI, WI, TI) {
      if (QI(II)) {
        return `fn ${sI}(${WI.map((RI=>`${RI.name}: ${gI(II,RI.type)}`)).join(", ")}) -> ${gI(II,RI)} {${TI}}`
      }
      return `${RI} ${sI}(${WI.map((II=>`${II.type} ${II.name}`)).join(", ")}) {${TI}}`
    }

    function JI(II, RI) {
      return !RI || QI(II) ? "" : `${RI} `
    }

    function qI(II, RI, sI, WI) {
      return QI(II) ? `attribute ${RI}: ${gI(II,sI)};` : `attribute ${JI(II,WI)}${sI} ${RI};`
    }

    function XI(II, RI, sI, WI) {
      return QI(II) ? `varying ${RI}: ${gI(II,sI)};` : `varying ${JI(II,WI)}${sI} ${RI};`
    }

    function wI(II, RI, sI) {
      return QI(II) ? `uniform ${RI}: ${gI(II,sI)};` : `uniform ${sI} ${RI};`
    }

    function EI(II) {
      return QI(II) ? "vertexOutputs.position" : "gl_Position"
    }

    function kI(II, RI) {
      return QI(II) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${RI}}` : `void main() {${RI}}`
    }

    function bI(II, RI) {
      return QI(II) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${RI}}` : `void main() {${RI}}`
    }

    function xI(II, RI, sI) {
      if (QI(II)) {
        return [`var ${RI}Sampler: sampler;`, `var ${RI}: ${"2dArray"===sI?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===sI?"sampler2DArray":"sampler2D"} ${RI};`
    }

    function SI(II, RI, sI) {
      return QI(II) ? `textureSample(${RI}, ${RI}Sampler, ${sI})` : `texture2D(${RI}, ${sI})`
    }

    function HI(II, RI, sI, WI, TI) {
      if (QI(II)) {
        return `${TI?"textureSampleLevel":"textureSample"}(${RI}, ${RI}Sampler, ${sI}, ${OI(II,`round(${WI})`)}${TI?`, ${TI}`:""})`
      }
      const eI = MI(II, "vec3", sI, WI);
      return TI ? `textureLod(${RI}, ${eI}, ${TI})` : `texture(${RI}, ${eI})`
    }

    function pI(II) {
      return QI(II) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function vI(II) {
      return QI(II) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function KI(II, RI) {
      return QI(II) ? `vertexInputs.${RI}` : RI
    }

    function rI(II, RI) {
      return QI(II) ? `vertexOutputs.${RI}` : RI
    }

    function dI(II, RI) {
      return QI(II) ? `fragmentInputs.${RI}` : RI
    }

    function jI(II, RI) {
      return QI(II) ? `uniforms.${RI}` : RI
    }

    function nI(II, RI, sI) {
      return QI(II) ? `frame.${RI}` : sI
    }

    function ZI(II) {
      return QI(II) ? "scene.vEyePosition" : "vEyePosition"
    }

    function LI(II) {
      return QI(II) ? "mesh.visibility" : "visibility"
    }

    function CI(II) {
      return QI(II) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function FI(II) {
      return QI(II) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function iI(II, RI) {
      return QI(II) ? `dpdx(${RI})` : `dFdx(${RI})`
    }

    function mI(II, RI) {
      return QI(II) ? `dpdy(${RI})` : `dFdy(${RI})`
    }

    function VI(II, RI) {
      return QI(II) ? `inverseSqrt(${RI})` : `inversesqrt(${RI})`
    }

    function DI(II, RI, sI, WI) {
      return QI(II) ? `select(${WI}, ${sI}, ${RI})` : `((${RI}) ? (${sI}) : (${WI}))`
    }

    function BI(II, RI, sI) {
      return QI(II) ? `((${RI}) - (${sI}) * floor((${RI}) / (${sI})))` : `mod(${RI}, ${sI})`
    }

    function tI(II, RI, sI) {
      return QI(II) ? `${RI} = vec4f(${sI}, ${RI}.a);` : `${RI}.rgb = ${sI};`
    }

    function fI(II, RI, sI) {
      return QI(II) ? `${RI} = vec4f(${RI}.rgb * (${sI}), ${RI}.a);` : `${RI}.rgb *= ${sI};`
    }

    function YI(II, RI, sI) {
      return QI(II) ? `${RI} = vec4f(${sI}, ${RI}.w);` : `${RI}.xyz = ${sI};`
    }
  },
  43483: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? WI.ShadersRepository : WI.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? WI.ShadersStore : WI.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? WI.IncludesShadersStore : WI.IncludesShadersStoreWGSL
      }
    }
    WI.ShadersRepository = "src/Shaders/", WI.ShadersStore = {}, WI.IncludesShadersStore = {}, WI.ShadersRepositoryWGSL = "src/ShadersWGSL/", WI.ShadersStoreWGSL = {}, WI.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);