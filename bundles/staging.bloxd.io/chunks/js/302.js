export const id = 302;
export const ids = [302];
export const modules = {
  68042: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      DEVTOOLS_SHADERS: () => Hb,
      registerDevtoolsShader: () => Sb
    });
    var Yb = Qb(44028),
      Vb = Qb(40765);
    const Hb = {
      devtoolsNormal: function(bb) {
        return {
          vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.g)(bb,"normal","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\t\t\t${(0,Vb.sb)(bb,"world","mat4")}\n\t\t\t${(0,Vb.xb)(bb,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\t\t\t\t${(0,Vb.l)(bb)} = ${(0,Vb.ub)(bb,"worldViewProjection")} * ${(0,Vb.p)(bb,"vec4",(0,Vb.Ab)(bb,"position"),"1.0")};\n\t\t\t\t${(0,Vb.Bb)(bb,"vNormal")} = normalize((${(0,Vb.ub)(bb,"world")} * ${(0,Vb.p)(bb,"vec4",(0,Vb.Ab)(bb,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Vb.xb)(bb,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t\n\t\t\t\t${(0,Vb.A)(bb,"vec3","normalColor",`abs(${(0,Vb.L)(bb,"vNormal")})`)}\n\t\t\t\t${(0,Vb.G)(bb)} = ${(0,Vb.p)(bb,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(bb) {
        return {
          vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\t\t\t\t${(0,Vb.l)(bb)} = ${(0,Vb.ub)(bb,"worldViewProjection")} * ${(0,Vb.p)(bb,"vec4",(0,Vb.Ab)(bb,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t${(0,Vb.G)(bb)} = ${(0,Vb.p)(bb,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(bb) {
        return {
          vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\t\t\t${(0,Vb.sb)(bb,"world","mat4")}\n\t\t\t${(0,Vb.sb)(bb,"cameraPosition","vec3")}\n\t\t\t${(0,Vb.xb)(bb,"vDepth","float","mediump")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\t\t\t\t${(0,Vb.l)(bb)} = ${(0,Vb.ub)(bb,"worldViewProjection")} * ${(0,Vb.p)(bb,"vec4",(0,Vb.Ab)(bb,"position"),"1.0")};\n\t\t\t\t${(0,Vb.A)(bb,"vec3","worldPosition",`(${(0,Vb.ub)(bb,"world")} * ${(0,Vb.p)(bb,"vec4",(0,Vb.Ab)(bb,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,Vb.Bb)(bb,"vDepth")} = distance(worldPosition, ${(0,Vb.ub)(bb,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Vb.xb)(bb,"vDepth","float","mediump")}\n\t\t\t${(0,Vb.sb)(bb,"maxDepth","float")}\n\t\t\t${(0,Vb.sb)(bb,"minDepth","float")}\n\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t\n\t\t\t\t${(0,Vb.A)(bb,"float","normalizedDepth",`clamp((${(0,Vb.L)(bb,"vDepth")} - ${(0,Vb.ub)(bb,"minDepth")}) / (${(0,Vb.ub)(bb,"maxDepth")} - ${(0,Vb.ub)(bb,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,Vb.A)(bb,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,Vb.G)(bb)} = ${(0,Vb.p)(bb,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function Sb(bb, Lb) {
      const {
        vertex: Qb,
        fragment: Vb
      } = Hb[bb](Lb), Sb = Yb.e.GetShadersStore(Lb);
      Sb[`${bb}VertexShader`] = Qb, Sb[`${bb}FragmentShader`] = Vb
    }
  },
  40765: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => Ab,
      Ab: () => Jb,
      B: () => Pb,
      Bb: () => eb,
      C: () => ob,
      E: () => Hb,
      G: () => Eb,
      J: () => Ib,
      K: () => Nb,
      L: () => Kb,
      N: () => Mb,
      R: () => hb,
      V: () => Vb,
      X: () => jb,
      _: () => Cb,
      bb: () => ub,
      d: () => Yb,
      eb: () => zb,
      g: () => Tb,
      h: () => gb,
      hb: () => xb,
      l: () => ab,
      lb: () => qb,
      mb: () => cb,
      nb: () => tb,
      p: () => fb,
      pb: () => sb,
      qb: () => mb,
      s: () => Ob,
      sb: () => ib,
      t: () => Bb,
      ub: () => pb,
      w: () => wb,
      xb: () => kb,
      y: () => Xb,
      yb: () => lb,
      z: () => Fb
    });
    const Yb = {
      GLSL: 0,
      WGSL: 1
    };

    function Vb(bb) {
      return bb === Yb.WGSL
    }

    function Hb(bb, Lb, Qb) {
      return Vb(bb) ? Qb : Lb
    }
    const Sb = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function rb(bb, Lb) {
      if (!Vb(bb)) return Lb;
      const Qb = Sb.get(Lb);
      if (!Qb) throw new Error(`No WGSL name for shader type "${Lb}"`);
      return Qb
    }

    function fb(bb, Lb) {
      for (var Qb = arguments.length, Yb = new Array(Qb > 2 ? Qb - 2 : 0), Vb = 2; Vb < Qb; Vb++) Yb[Vb - 2] = arguments[Vb];
      return `${rb(bb,Lb)}(${Yb.join(", ")})`
    }

    function mb(bb, Lb) {
      return fb(bb, "int", Lb)
    }

    function Ab(bb, Lb, Qb, Yb, Hb) {
      return Vb(bb) ? `var ${Qb}: ${rb(bb,Lb)} = ${Yb};` : `${Gb(bb,Hb)}${Lb} ${Qb} = ${Yb};`
    }

    function Fb(bb, Lb, Qb) {
      return Vb(bb) ? `var ${Qb}: ${rb(bb,Lb)};` : `${Lb} ${Qb};`
    }

    function wb(bb, Lb, Qb, Yb) {
      return Vb(bb) ? `const ${Qb}: ${rb(bb,Lb)} = ${Yb};` : `const ${Lb} ${Qb} = ${Yb};`
    }

    function Xb(bb, Lb, Qb, Yb, Hb) {
      if (Vb(bb)) {
        return `fn ${Qb}(${Yb.map((Lb=>`${Lb.name}: ${rb(bb,Lb.type)}`)).join(", ")}) -> ${rb(bb,Lb)} {${Hb}}`
      }
      return `${Lb} ${Qb}(${Yb.map((bb=>`${bb.type} ${bb.name}`)).join(", ")}) {${Hb}}`
    }

    function Gb(bb, Lb) {
      return !Lb || Vb(bb) ? "" : `${Lb} `
    }

    function Tb(bb, Lb, Qb, Yb) {
      return Vb(bb) ? `attribute ${Lb}: ${rb(bb,Qb)};` : `attribute ${Gb(bb,Yb)}${Qb} ${Lb};`
    }

    function kb(bb, Lb, Qb, Yb) {
      return Vb(bb) ? `varying ${Lb}: ${rb(bb,Qb)};` : `varying ${Gb(bb,Yb)}${Qb} ${Lb};`
    }

    function ib(bb, Lb, Qb) {
      return Vb(bb) ? `uniform ${Lb}: ${rb(bb,Qb)};` : `uniform ${Qb} ${Lb};`
    }

    function ab(bb) {
      return Vb(bb) ? "vertexOutputs.position" : "gl_Position"
    }

    function lb(bb, Lb) {
      return Vb(bb) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Lb}}` : `void main() {${Lb}}`
    }

    function Nb(bb, Lb) {
      return Vb(bb) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Lb}}` : `void main() {${Lb}}`
    }

    function sb(bb, Lb, Qb) {
      if (Vb(bb)) {
        return [`var ${Lb}Sampler: sampler;`, `var ${Lb}: ${"2dArray"===Qb?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===Qb?"sampler2DArray":"sampler2D"} ${Lb};`
    }

    function xb(bb, Lb, Qb) {
      return Vb(bb) ? `textureSample(${Lb}, ${Lb}Sampler, ${Qb})` : `texture2D(${Lb}, ${Qb})`
    }

    function zb(bb, Lb, Qb, Yb, Hb) {
      if (Vb(bb)) {
        return `${Hb?"textureSampleLevel":"textureSample"}(${Lb}, ${Lb}Sampler, ${Qb}, ${mb(bb,`round(${Yb})`)}${Hb?`, ${Hb}`:""})`
      }
      const Sb = fb(bb, "vec3", Qb, Yb);
      return Hb ? `textureLod(${Lb}, ${Sb}, ${Hb})` : `texture(${Lb}, ${Sb})`
    }

    function Pb(bb) {
      return Vb(bb) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function gb(bb) {
      return Vb(bb) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function Jb(bb, Lb) {
      return Vb(bb) ? `vertexInputs.${Lb}` : Lb
    }

    function eb(bb, Lb) {
      return Vb(bb) ? `vertexOutputs.${Lb}` : Lb
    }

    function Kb(bb, Lb) {
      return Vb(bb) ? `fragmentInputs.${Lb}` : Lb
    }

    function pb(bb, Lb) {
      return Vb(bb) ? `uniforms.${Lb}` : Lb
    }

    function Mb(bb, Lb, Qb) {
      return Vb(bb) ? `frame.${Lb}` : Qb
    }

    function ob(bb) {
      return Vb(bb) ? "scene.vEyePosition" : "vEyePosition"
    }

    function jb(bb) {
      return Vb(bb) ? "mesh.visibility" : "visibility"
    }

    function Ib(bb) {
      return Vb(bb) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Eb(bb) {
      return Vb(bb) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function Ob(bb, Lb) {
      return Vb(bb) ? `dpdx(${Lb})` : `dFdx(${Lb})`
    }

    function Bb(bb, Lb) {
      return Vb(bb) ? `dpdy(${Lb})` : `dFdy(${Lb})`
    }

    function hb(bb, Lb) {
      return Vb(bb) ? `inverseSqrt(${Lb})` : `inversesqrt(${Lb})`
    }

    function tb(bb, Lb, Qb, Yb) {
      return Vb(bb) ? `select(${Yb}, ${Qb}, ${Lb})` : `((${Lb}) ? (${Qb}) : (${Yb}))`
    }

    function Cb(bb, Lb, Qb) {
      return Vb(bb) ? `((${Lb}) - (${Qb}) * floor((${Lb}) / (${Qb})))` : `mod(${Lb}, ${Qb})`
    }

    function qb(bb, Lb, Qb) {
      return Vb(bb) ? `${Lb} = vec4f(${Qb}, ${Lb}.a);` : `${Lb}.rgb = ${Qb};`
    }

    function ub(bb, Lb, Qb) {
      return Vb(bb) ? `${Lb} = vec4f(${Lb}.rgb * (${Qb}), ${Lb}.a);` : `${Lb}.rgb *= ${Qb};`
    }

    function cb(bb, Lb, Qb) {
      return Vb(bb) ? `${Lb} = vec4f(${Qb}, ${Lb}.w);` : `${Lb}.xyz = ${Qb};`
    }
  },
  44028: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    class Yb {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersRepository : Yb.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersStore : Yb.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.IncludesShadersStore : Yb.IncludesShadersStoreWGSL
      }
    }
    Yb.ShadersRepository = "src/Shaders/", Yb.ShadersStore = {}, Yb.IncludesShadersStore = {}, Yb.ShadersRepositoryWGSL = "src/ShadersWGSL/", Yb.ShadersStoreWGSL = {}, Yb.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);