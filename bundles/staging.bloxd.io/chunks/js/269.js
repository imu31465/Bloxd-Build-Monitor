export const id = 269;
export const ids = [269];
export const modules = {
  64798: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      DEVTOOLS_SHADERS: () => nX,
      registerDevtoolsShader: () => AX
    });
    var fX = CX(41826),
      aX = CX(38676);
    const nX = {
      devtoolsNormal: function(XX) {
        return {
          vertex: `\n\t\t\t${(0,aX.f)(XX,"position","vec3")}\n\t\t\t${(0,aX.f)(XX,"normal","vec3")}\n\t\t\t${(0,aX.vb)(XX,"worldViewProjection","mat4")}\n\t\t\t${(0,aX.vb)(XX,"world","mat4")}\n\t\t\t${(0,aX.xb)(XX,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aX.zb)(XX,`\n\t\t\t\t${(0,aX.k)(XX)} = ${(0,aX.wb)(XX,"worldViewProjection")} * ${(0,aX.l)(XX,"vec4",(0,aX.Cb)(XX,"position"),"1.0")};\n\t\t\t\t${(0,aX.Gb)(XX,"vNormal")} = normalize((${(0,aX.wb)(XX,"world")} * ${(0,aX.l)(XX,"vec4",(0,aX.Cb)(XX,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,aX.xb)(XX,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aX.N)(XX,`\n\t\t\t\t\n\t\t\t\t${(0,aX.B)(XX,"vec3","normalColor",`abs(${(0,aX.O)(XX,"vNormal")})`)}\n\t\t\t\t${(0,aX.L)(XX)} = ${(0,aX.l)(XX,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(XX) {
        return {
          vertex: `\n\t\t\t${(0,aX.f)(XX,"position","vec3")}\n\t\t\t${(0,aX.vb)(XX,"worldViewProjection","mat4")}\n\n\t\t\t${(0,aX.zb)(XX,`\n\t\t\t\t${(0,aX.k)(XX)} = ${(0,aX.wb)(XX,"worldViewProjection")} * ${(0,aX.l)(XX,"vec4",(0,aX.Cb)(XX,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,aX.N)(XX,`\n\t\t\t\t${(0,aX.L)(XX)} = ${(0,aX.l)(XX,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(XX) {
        return {
          vertex: `\n\t\t\t${(0,aX.f)(XX,"position","vec3")}\n\t\t\t${(0,aX.vb)(XX,"worldViewProjection","mat4")}\n\t\t\t${(0,aX.vb)(XX,"world","mat4")}\n\t\t\t${(0,aX.vb)(XX,"cameraPosition","vec3")}\n\t\t\t${(0,aX.xb)(XX,"vDepth","float","mediump")}\n\n\t\t\t${(0,aX.zb)(XX,`\n\t\t\t\t${(0,aX.k)(XX)} = ${(0,aX.wb)(XX,"worldViewProjection")} * ${(0,aX.l)(XX,"vec4",(0,aX.Cb)(XX,"position"),"1.0")};\n\t\t\t\t${(0,aX.B)(XX,"vec3","worldPosition",`(${(0,aX.wb)(XX,"world")} * ${(0,aX.l)(XX,"vec4",(0,aX.Cb)(XX,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,aX.Gb)(XX,"vDepth")} = distance(worldPosition, ${(0,aX.wb)(XX,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,aX.xb)(XX,"vDepth","float","mediump")}\n\t\t\t${(0,aX.vb)(XX,"maxDepth","float")}\n\t\t\t${(0,aX.vb)(XX,"minDepth","float")}\n\n\t\t\t${(0,aX.N)(XX,`\n\t\t\t\t\n\t\t\t\t${(0,aX.B)(XX,"float","normalizedDepth",`clamp((${(0,aX.O)(XX,"vDepth")} - ${(0,aX.wb)(XX,"minDepth")}) / (${(0,aX.wb)(XX,"maxDepth")} - ${(0,aX.wb)(XX,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,aX.B)(XX,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,aX.L)(XX)} = ${(0,aX.l)(XX,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function AX(XX, RX) {
      const {
        vertex: CX,
        fragment: aX
      } = nX[XX](RX), AX = fX.d.GetShadersStore(RX);
      AX[`${XX}VertexShader`] = CX, AX[`${XX}FragmentShader`] = aX
    }
  },
  38676: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => cX,
      C: () => WX,
      Cb: () => JX,
      F: () => UX,
      Gb: () => pX,
      I: () => nX,
      L: () => yX,
      M: () => xX,
      N: () => uX,
      O: () => BX,
      Q: () => MX,
      U: () => vX,
      V: () => aX,
      Z: () => FX,
      b: () => fX,
      bb: () => qX,
      eb: () => YX,
      f: () => NX,
      fb: () => zX,
      hb: () => SX,
      i: () => ZX,
      ib: () => lX,
      k: () => QX,
      l: () => iX,
      lb: () => DX,
      o: () => kX,
      p: () => mX,
      pb: () => KX,
      q: () => hX,
      sb: () => jX,
      u: () => PX,
      ub: () => LX,
      vb: () => bX,
      wb: () => VX,
      x: () => dX,
      xb: () => eX,
      zb: () => TX
    });
    const fX = {
      GLSL: 0,
      WGSL: 1
    };

    function aX(XX) {
      return XX === fX.WGSL
    }

    function nX(XX, RX, CX) {
      return aX(XX) ? CX : RX
    }
    const AX = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function oX(XX, RX) {
      if (!aX(XX)) return RX;
      const CX = AX.get(RX);
      if (!CX) throw new Error(`No WGSL name for shader type "${RX}"`);
      return CX
    }

    function iX(XX, RX) {
      for (var CX = arguments.length, fX = new Array(CX > 2 ? CX - 2 : 0), aX = 2; aX < CX; aX++) fX[aX - 2] = arguments[aX];
      return `${oX(XX,RX)}(${fX.join(", ")})`
    }

    function LX(XX, RX) {
      return iX(XX, "int", RX)
    }

    function cX(XX, RX, CX, fX, nX) {
      return aX(XX) ? `var ${CX}: ${oX(XX,RX)} = ${fX};` : `${GX(XX,nX)}${RX} ${CX} = ${fX};`
    }

    function dX(XX, RX, CX) {
      return aX(XX) ? `var ${CX}: ${oX(XX,RX)};` : `${RX} ${CX};`
    }

    function hX(XX, RX, CX, fX) {
      return aX(XX) ? `const ${CX}: ${oX(XX,RX)} = ${fX};` : `const ${RX} ${CX} = ${fX};`
    }

    function PX(XX, RX, CX, fX, nX) {
      if (aX(XX)) {
        return `fn ${CX}(${fX.map((RX=>`${RX.name}: ${oX(XX,RX.type)}`)).join(", ")}) -> ${oX(XX,RX)} {${nX}}`
      }
      return `${RX} ${CX}(${fX.map((XX=>`${XX.type} ${XX.name}`)).join(", ")}) {${nX}}`
    }

    function GX(XX, RX) {
      return !RX || aX(XX) ? "" : `${RX} `
    }

    function NX(XX, RX, CX, fX) {
      return aX(XX) ? `attribute ${RX}: ${oX(XX,CX)};` : `attribute ${GX(XX,fX)}${CX} ${RX};`
    }

    function eX(XX, RX, CX, fX) {
      return aX(XX) ? `varying ${RX}: ${oX(XX,CX)};` : `varying ${GX(XX,fX)}${CX} ${RX};`
    }

    function bX(XX, RX, CX) {
      return aX(XX) ? `uniform ${RX}: ${oX(XX,CX)};` : `uniform ${CX} ${RX};`
    }

    function QX(XX) {
      return aX(XX) ? "vertexOutputs.position" : "gl_Position"
    }

    function TX(XX, RX) {
      return aX(XX) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${RX}}` : `void main() {${RX}}`
    }

    function uX(XX, RX) {
      return aX(XX) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${RX}}` : `void main() {${RX}}`
    }

    function jX(XX, RX, CX) {
      if (aX(XX)) {
        return [`var ${RX}Sampler: sampler;`, `var ${RX}: ${"2dArray"===CX?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===CX?"sampler2DArray":"sampler2D"} ${RX};`
    }

    function SX(XX, RX, CX) {
      return aX(XX) ? `textureSample(${RX}, ${RX}Sampler, ${CX})` : `texture2D(${RX}, ${CX})`
    }

    function zX(XX, RX, CX, fX, nX) {
      if (aX(XX)) {
        return `${nX?"textureSampleLevel":"textureSample"}(${RX}, ${RX}Sampler, ${CX}, ${LX(XX,`round(${fX})`)}${nX?`, ${nX}`:""})`
      }
      const AX = iX(XX, "vec3", CX, fX);
      return nX ? `textureLod(${RX}, ${AX}, ${nX})` : `texture(${RX}, ${AX})`
    }

    function WX(XX) {
      return aX(XX) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function ZX(XX) {
      return aX(XX) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function JX(XX, RX) {
      return aX(XX) ? `vertexInputs.${RX}` : RX
    }

    function pX(XX, RX) {
      return aX(XX) ? `vertexOutputs.${RX}` : RX
    }

    function BX(XX, RX) {
      return aX(XX) ? `fragmentInputs.${RX}` : RX
    }

    function VX(XX, RX) {
      return aX(XX) ? `uniforms.${RX}` : RX
    }

    function MX(XX, RX, CX) {
      return aX(XX) ? `frame.${RX}` : CX
    }

    function UX(XX) {
      return aX(XX) ? "scene.vEyePosition" : "vEyePosition"
    }

    function FX(XX) {
      return aX(XX) ? "mesh.visibility" : "visibility"
    }

    function xX(XX) {
      return aX(XX) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function yX(XX) {
      return aX(XX) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function kX(XX, RX) {
      return aX(XX) ? `dpdx(${RX})` : `dFdx(${RX})`
    }

    function mX(XX, RX) {
      return aX(XX) ? `dpdy(${RX})` : `dFdy(${RX})`
    }

    function vX(XX, RX) {
      return aX(XX) ? `inverseSqrt(${RX})` : `inversesqrt(${RX})`
    }

    function KX(XX, RX, CX, fX) {
      return aX(XX) ? `select(${fX}, ${CX}, ${RX})` : `((${RX}) ? (${CX}) : (${fX}))`
    }

    function qX(XX, RX, CX) {
      return aX(XX) ? `((${RX}) - (${CX}) * floor((${RX}) / (${CX})))` : `mod(${RX}, ${CX})`
    }

    function lX(XX, RX, CX) {
      return aX(XX) ? `${RX} = vec4f(${CX}, ${RX}.a);` : `${RX}.rgb = ${CX};`
    }

    function YX(XX, RX, CX) {
      return aX(XX) ? `${RX} = vec4f(${RX}.rgb * (${CX}), ${RX}.a);` : `${RX}.rgb *= ${CX};`
    }

    function DX(XX, RX, CX) {
      return aX(XX) ? `${RX} = vec4f(${CX}, ${RX}.w);` : `${RX}.xyz = ${CX};`
    }
  },
  41826: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.ShadersRepository : fX.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.ShadersStore : fX.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.IncludesShadersStore : fX.IncludesShadersStoreWGSL
      }
    }
    fX.ShadersRepository = "src/Shaders/", fX.ShadersStore = {}, fX.IncludesShadersStore = {}, fX.ShadersRepositoryWGSL = "src/ShadersWGSL/", fX.ShadersStoreWGSL = {}, fX.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);