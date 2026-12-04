export const id = 295;
export const ids = [295];
export const modules = {
  67285: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      DEVTOOLS_SHADERS: () => Ys,
      registerDevtoolsShader: () => bs
    });
    var Ps = qs(43379),
      as = qs(40215);
    const Ys = {
      devtoolsNormal: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,as.i)(ss,"position","vec3")}\n\t\t\t${(0,as.i)(ss,"normal","vec3")}\n\t\t\t${(0,as.Gb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,as.Gb)(ss,"world","mat4")}\n\t\t\t${(0,as.Nb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,as.Rb)(ss,`\n\t\t\t\t${(0,as.m)(ss)} = ${(0,as.Jb)(ss,"worldViewProjection")} * ${(0,as.p)(ss,"vec4",(0,as.Vb)(ss,"position"),"1.0")};\n\t\t\t\t${(0,as.Wb)(ss,"vNormal")} = normalize((${(0,as.Jb)(ss,"world")} * ${(0,as.p)(ss,"vec4",(0,as.Vb)(ss,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,as.Nb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,as.W)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,as.G)(ss,"vec3","normalColor",`abs(${(0,as._)(ss,"vNormal")})`)}\n\t\t\t\t${(0,as.R)(ss)} = ${(0,as.p)(ss,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,as.i)(ss,"position","vec3")}\n\t\t\t${(0,as.Gb)(ss,"worldViewProjection","mat4")}\n\n\t\t\t${(0,as.Rb)(ss,`\n\t\t\t\t${(0,as.m)(ss)} = ${(0,as.Jb)(ss,"worldViewProjection")} * ${(0,as.p)(ss,"vec4",(0,as.Vb)(ss,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,as.W)(ss,`\n\t\t\t\t${(0,as.R)(ss)} = ${(0,as.p)(ss,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,as.i)(ss,"position","vec3")}\n\t\t\t${(0,as.Gb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,as.Gb)(ss,"world","mat4")}\n\t\t\t${(0,as.Gb)(ss,"cameraPosition","vec3")}\n\t\t\t${(0,as.Nb)(ss,"vDepth","float","mediump")}\n\n\t\t\t${(0,as.Rb)(ss,`\n\t\t\t\t${(0,as.m)(ss)} = ${(0,as.Jb)(ss,"worldViewProjection")} * ${(0,as.p)(ss,"vec4",(0,as.Vb)(ss,"position"),"1.0")};\n\t\t\t\t${(0,as.G)(ss,"vec3","worldPosition",`(${(0,as.Jb)(ss,"world")} * ${(0,as.p)(ss,"vec4",(0,as.Vb)(ss,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,as.Wb)(ss,"vDepth")} = distance(worldPosition, ${(0,as.Jb)(ss,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,as.Nb)(ss,"vDepth","float","mediump")}\n\t\t\t${(0,as.Gb)(ss,"maxDepth","float")}\n\t\t\t${(0,as.Gb)(ss,"minDepth","float")}\n\n\t\t\t${(0,as.W)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,as.G)(ss,"float","normalizedDepth",`clamp((${(0,as._)(ss,"vDepth")} - ${(0,as.Jb)(ss,"minDepth")}) / (${(0,as.Jb)(ss,"maxDepth")} - ${(0,as.Jb)(ss,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,as.G)(ss,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,as.R)(ss)} = ${(0,as.p)(ss,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function bs(ss, Ms) {
      const {
        vertex: qs,
        fragment: as
      } = Ys[ss](Ms), bs = Ps.e.GetShadersStore(Ms);
      bs[`${ss}VertexShader`] = qs, bs[`${ss}FragmentShader`] = as
    }
  },
  40215: (ss, Ms, qs) => {
    qs.d(Ms, {
      $: () => ns,
      B: () => os,
      Cb: () => Us,
      F: () => Xs,
      Fb: () => Fs,
      G: () => zs,
      Gb: () => Ds,
      I: () => Es,
      Jb: () => Ks,
      K: () => Is,
      Nb: () => is,
      O: () => Ys,
      R: () => Ls,
      Rb: () => Gs,
      T: () => xs,
      Vb: () => Ss,
      W: () => Zs,
      Wb: () => ps,
      _: () => Hs,
      cb: () => As,
      db: () => as,
      e: () => Ps,
      eb: () => ks,
      gb: () => Rs,
      i: () => Os,
      kb: () => Cs,
      l: () => cs,
      m: () => ts,
      ob: () => Ws,
      p: () => vs,
      pb: () => Qs,
      s: () => Ts,
      tb: () => ys,
      ub: () => es,
      w: () => ls,
      y: () => ds,
      yb: () => fs
    });
    const Ps = {
      GLSL: 0,
      WGSL: 1
    };

    function as(ss) {
      return ss === Ps.WGSL
    }

    function Ys(ss, Ms, qs) {
      return as(ss) ? qs : Ms
    }
    const bs = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function gs(ss, Ms) {
      if (!as(ss)) return Ms;
      const qs = bs.get(Ms);
      if (!qs) throw new Error(`No WGSL name for shader type "${Ms}"`);
      return qs
    }

    function vs(ss, Ms) {
      for (var qs = arguments.length, Ps = new Array(qs > 2 ? qs - 2 : 0), as = 2; as < qs; as++) Ps[as - 2] = arguments[as];
      return `${gs(ss,Ms)}(${Ps.join(", ")})`
    }

    function Fs(ss, Ms) {
      return vs(ss, "int", Ms)
    }

    function zs(ss, Ms, qs, Ps, Ys) {
      return as(ss) ? `var ${qs}: ${gs(ss,Ms)} = ${Ps};` : `${Bs(ss,Ys)}${Ms} ${qs} = ${Ps};`
    }

    function Xs(ss, Ms, qs) {
      return as(ss) ? `var ${qs}: ${gs(ss,Ms)};` : `${Ms} ${qs};`
    }

    function ds(ss, Ms, qs, Ps) {
      return as(ss) ? `const ${qs}: ${gs(ss,Ms)} = ${Ps};` : `const ${Ms} ${qs} = ${Ps};`
    }

    function os(ss, Ms, qs, Ps, Ys) {
      if (as(ss)) {
        return `fn ${qs}(${Ps.map((Ms=>`${Ms.name}: ${gs(ss,Ms.type)}`)).join(", ")}) -> ${gs(ss,Ms)} {${Ys}}`
      }
      return `${Ms} ${qs}(${Ps.map((ss=>`${ss.type} ${ss.name}`)).join(", ")}) {${Ys}}`
    }

    function Bs(ss, Ms) {
      return !Ms || as(ss) ? "" : `${Ms} `
    }

    function Os(ss, Ms, qs, Ps) {
      return as(ss) ? `attribute ${Ms}: ${gs(ss,qs)};` : `attribute ${Bs(ss,Ps)}${qs} ${Ms};`
    }

    function is(ss, Ms, qs, Ps) {
      return as(ss) ? `varying ${Ms}: ${gs(ss,qs)};` : `varying ${Bs(ss,Ps)}${qs} ${Ms};`
    }

    function Ds(ss, Ms, qs) {
      return as(ss) ? `uniform ${Ms}: ${gs(ss,qs)};` : `uniform ${qs} ${Ms};`
    }

    function ts(ss) {
      return as(ss) ? "vertexOutputs.position" : "gl_Position"
    }

    function Gs(ss, Ms) {
      return as(ss) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Ms}}` : `void main() {${Ms}}`
    }

    function Zs(ss, Ms) {
      return as(ss) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Ms}}` : `void main() {${Ms}}`
    }

    function Us(ss, Ms, qs) {
      if (as(ss)) {
        return [`var ${Ms}Sampler: sampler;`, `var ${Ms}: ${"2dArray"===qs?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===qs?"sampler2DArray":"sampler2D"} ${Ms};`
    }

    function Qs(ss, Ms, qs) {
      return as(ss) ? `textureSample(${Ms}, ${Ms}Sampler, ${qs})` : `texture2D(${Ms}, ${qs})`
    }

    function Ws(ss, Ms, qs, Ps, Ys) {
      if (as(ss)) {
        return `${Ys?"textureSampleLevel":"textureSample"}(${Ms}, ${Ms}Sampler, ${qs}, ${Fs(ss,`round(${Ps})`)}${Ys?`, ${Ys}`:""})`
      }
      const bs = vs(ss, "vec3", qs, Ps);
      return Ys ? `textureLod(${Ms}, ${bs}, ${Ys})` : `texture(${Ms}, ${bs})`
    }

    function Es(ss) {
      return as(ss) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function cs(ss) {
      return as(ss) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function Ss(ss, Ms) {
      return as(ss) ? `vertexInputs.${Ms}` : Ms
    }

    function ps(ss, Ms) {
      return as(ss) ? `vertexOutputs.${Ms}` : Ms
    }

    function Hs(ss, Ms) {
      return as(ss) ? `fragmentInputs.${Ms}` : Ms
    }

    function Ks(ss, Ms) {
      return as(ss) ? `uniforms.${Ms}` : Ms
    }

    function ns(ss, Ms, qs) {
      return as(ss) ? `frame.${Ms}` : qs
    }

    function Is(ss) {
      return as(ss) ? "scene.vEyePosition" : "vEyePosition"
    }

    function ks(ss) {
      return as(ss) ? "mesh.visibility" : "visibility"
    }

    function xs(ss) {
      return as(ss) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Ls(ss) {
      return as(ss) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function Ts(ss, Ms) {
      return as(ss) ? `dpdx(${Ms})` : `dFdx(${Ms})`
    }

    function ls(ss, Ms) {
      return as(ss) ? `dpdy(${Ms})` : `dFdy(${Ms})`
    }

    function As(ss, Ms) {
      return as(ss) ? `inverseSqrt(${Ms})` : `inversesqrt(${Ms})`
    }

    function fs(ss, Ms, qs, Ps) {
      return as(ss) ? `select(${Ps}, ${qs}, ${Ms})` : `((${Ms}) ? (${qs}) : (${Ps}))`
    }

    function Rs(ss, Ms, qs) {
      return as(ss) ? `((${Ms}) - (${qs}) * floor((${Ms}) / (${qs})))` : `mod(${Ms}, ${qs})`
    }

    function ys(ss, Ms, qs) {
      return as(ss) ? `${Ms} = vec4f(${qs}, ${Ms}.a);` : `${Ms}.rgb = ${qs};`
    }

    function Cs(ss, Ms, qs) {
      return as(ss) ? `${Ms} = vec4f(${Ms}.rgb * (${qs}), ${Ms}.a);` : `${Ms}.rgb *= ${qs};`
    }

    function es(ss, Ms, qs) {
      return as(ss) ? `${Ms} = vec4f(${qs}, ${Ms}.w);` : `${Ms}.xyz = ${qs};`
    }
  },
  43379: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ps.ShadersRepository : Ps.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ps.ShadersStore : Ps.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ps.IncludesShadersStore : Ps.IncludesShadersStoreWGSL
      }
    }
    Ps.ShadersRepository = "src/Shaders/", Ps.ShadersStore = {}, Ps.IncludesShadersStore = {}, Ps.ShadersRepositoryWGSL = "src/ShadersWGSL/", Ps.ShadersStoreWGSL = {}, Ps.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);