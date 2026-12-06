export const id = 295;
export const ids = [295];
export const modules = {
  67169: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      DEVTOOLS_SHADERS: () => Es,
      registerDevtoolsShader: () => Ps
    });
    var ks = ts(43442),
      os = ts(40294);
    const Es = {
      devtoolsNormal: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,os.h)(ss,"position","vec3")}\n\t\t\t${(0,os.h)(ss,"normal","vec3")}\n\t\t\t${(0,os.Ab)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,os.Ab)(ss,"world","mat4")}\n\t\t\t${(0,os.Hb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,os.Lb)(ss,`\n\t\t\t\t${(0,os.o)(ss)} = ${(0,os.Db)(ss,"worldViewProjection")} * ${(0,os.q)(ss,"vec4",(0,os.Nb)(ss,"position"),"1.0")};\n\t\t\t\t${(0,os.Pb)(ss,"vNormal")} = normalize((${(0,os.Db)(ss,"world")} * ${(0,os.q)(ss,"vec4",(0,os.Nb)(ss,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,os.Hb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,os.R)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,os.D)(ss,"vec3","normalColor",`abs(${(0,os.T)(ss,"vNormal")})`)}\n\t\t\t\t${(0,os.K)(ss)} = ${(0,os.q)(ss,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,os.h)(ss,"position","vec3")}\n\t\t\t${(0,os.Ab)(ss,"worldViewProjection","mat4")}\n\n\t\t\t${(0,os.Lb)(ss,`\n\t\t\t\t${(0,os.o)(ss)} = ${(0,os.Db)(ss,"worldViewProjection")} * ${(0,os.q)(ss,"vec4",(0,os.Nb)(ss,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,os.R)(ss,`\n\t\t\t\t${(0,os.K)(ss)} = ${(0,os.q)(ss,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,os.h)(ss,"position","vec3")}\n\t\t\t${(0,os.Ab)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,os.Ab)(ss,"world","mat4")}\n\t\t\t${(0,os.Ab)(ss,"cameraPosition","vec3")}\n\t\t\t${(0,os.Hb)(ss,"vDepth","float","mediump")}\n\n\t\t\t${(0,os.Lb)(ss,`\n\t\t\t\t${(0,os.o)(ss)} = ${(0,os.Db)(ss,"worldViewProjection")} * ${(0,os.q)(ss,"vec4",(0,os.Nb)(ss,"position"),"1.0")};\n\t\t\t\t${(0,os.D)(ss,"vec3","worldPosition",`(${(0,os.Db)(ss,"world")} * ${(0,os.q)(ss,"vec4",(0,os.Nb)(ss,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,os.Pb)(ss,"vDepth")} = distance(worldPosition, ${(0,os.Db)(ss,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,os.Hb)(ss,"vDepth","float","mediump")}\n\t\t\t${(0,os.Ab)(ss,"maxDepth","float")}\n\t\t\t${(0,os.Ab)(ss,"minDepth","float")}\n\n\t\t\t${(0,os.R)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,os.D)(ss,"float","normalizedDepth",`clamp((${(0,os.T)(ss,"vDepth")} - ${(0,os.Db)(ss,"minDepth")}) / (${(0,os.Db)(ss,"maxDepth")} - ${(0,os.Db)(ss,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,os.D)(ss,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,os.K)(ss)} = ${(0,os.q)(ss,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function Ps(ss, Cs) {
      const {
        vertex: ts,
        fragment: os
      } = Es[ss](Cs), Ps = ks.e.GetShadersStore(Cs);
      Ps[`${ss}VertexShader`] = ts, Ps[`${ss}FragmentShader`] = os
    }
  },
  40294: (ss, Cs, ts) => {
    ts.d(Cs, {
      $: () => os,
      Ab: () => Ms,
      C: () => xs,
      D: () => ps,
      Db: () => Fs,
      F: () => vs,
      G: () => bs,
      Hb: () => Ts,
      J: () => Es,
      K: () => Rs,
      Lb: () => Xs,
      N: () => Ks,
      Nb: () => Vs,
      Pb: () => Gs,
      R: () => As,
      T: () => as,
      W: () => Bs,
      Z: () => Us,
      ab: () => cs,
      cb: () => Ws,
      d: () => ks,
      db: () => rs,
      gb: () => ns,
      h: () => Hs,
      jb: () => us,
      k: () => ls,
      lb: () => is,
      o: () => ws,
      ob: () => Zs,
      q: () => zs,
      rb: () => ys,
      s: () => Ls,
      u: () => gs,
      ub: () => Ss,
      w: () => Ds,
      wb: () => hs,
      y: () => qs
    });
    const ks = {
      GLSL: 0,
      WGSL: 1
    };

    function os(ss) {
      return ss === ks.WGSL
    }

    function Es(ss, Cs, ts) {
      return os(ss) ? ts : Cs
    }
    const Ps = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function Os(ss, Cs) {
      if (!os(ss)) return Cs;
      const ts = Ps.get(Cs);
      if (!ts) throw new Error(`No WGSL name for shader type "${Cs}"`);
      return ts
    }

    function zs(ss, Cs) {
      for (var ts = arguments.length, ks = new Array(ts > 2 ? ts - 2 : 0), os = 2; os < ts; os++) ks[os - 2] = arguments[os];
      return `${Os(ss,Cs)}(${ks.join(", ")})`
    }

    function hs(ss, Cs) {
      return zs(ss, "int", Cs)
    }

    function ps(ss, Cs, ts, ks, Es) {
      return os(ss) ? `var ${ts}: ${Os(ss,Cs)} = ${ks};` : `${fs(ss,Es)}${Cs} ${ts} = ${ks};`
    }

    function xs(ss, Cs, ts) {
      return os(ss) ? `var ${ts}: ${Os(ss,Cs)};` : `${Cs} ${ts};`
    }

    function Ds(ss, Cs, ts, ks) {
      return os(ss) ? `const ${ts}: ${Os(ss,Cs)} = ${ks};` : `const ${Cs} ${ts} = ${ks};`
    }

    function qs(ss, Cs, ts, ks, Es) {
      if (os(ss)) {
        return `fn ${ts}(${ks.map((Cs=>`${Cs.name}: ${Os(ss,Cs.type)}`)).join(", ")}) -> ${Os(ss,Cs)} {${Es}}`
      }
      return `${Cs} ${ts}(${ks.map((ss=>`${ss.type} ${ss.name}`)).join(", ")}) {${Es}}`
    }

    function fs(ss, Cs) {
      return !Cs || os(ss) ? "" : `${Cs} `
    }

    function Hs(ss, Cs, ts, ks) {
      return os(ss) ? `attribute ${Cs}: ${Os(ss,ts)};` : `attribute ${fs(ss,ks)}${ts} ${Cs};`
    }

    function Ts(ss, Cs, ts, ks) {
      return os(ss) ? `varying ${Cs}: ${Os(ss,ts)};` : `varying ${fs(ss,ks)}${ts} ${Cs};`
    }

    function Ms(ss, Cs, ts) {
      return os(ss) ? `uniform ${Cs}: ${Os(ss,ts)};` : `uniform ${ts} ${Cs};`
    }

    function ws(ss) {
      return os(ss) ? "vertexOutputs.position" : "gl_Position"
    }

    function Xs(ss, Cs) {
      return os(ss) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Cs}}` : `void main() {${Cs}}`
    }

    function As(ss, Cs) {
      return os(ss) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Cs}}` : `void main() {${Cs}}`
    }

    function Ss(ss, Cs, ts) {
      if (os(ss)) {
        return [`var ${Cs}Sampler: sampler;`, `var ${Cs}: ${"2dArray"===ts?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===ts?"sampler2DArray":"sampler2D"} ${Cs};`
    }

    function us(ss, Cs, ts) {
      return os(ss) ? `textureSample(${Cs}, ${Cs}Sampler, ${ts})` : `texture2D(${Cs}, ${ts})`
    }

    function ns(ss, Cs, ts, ks, Es) {
      if (os(ss)) {
        return `${Es?"textureSampleLevel":"textureSample"}(${Cs}, ${Cs}Sampler, ${ts}, ${hs(ss,`round(${ks})`)}${Es?`, ${Es}`:""})`
      }
      const Ps = zs(ss, "vec3", ts, ks);
      return Es ? `textureLod(${Cs}, ${Ps}, ${Es})` : `texture(${Cs}, ${Ps})`
    }

    function vs(ss) {
      return os(ss) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function ls(ss) {
      return os(ss) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function Vs(ss, Cs) {
      return os(ss) ? `vertexInputs.${Cs}` : Cs
    }

    function Gs(ss, Cs) {
      return os(ss) ? `vertexOutputs.${Cs}` : Cs
    }

    function as(ss, Cs) {
      return os(ss) ? `fragmentInputs.${Cs}` : Cs
    }

    function Fs(ss, Cs) {
      return os(ss) ? `uniforms.${Cs}` : Cs
    }

    function Bs(ss, Cs, ts) {
      return os(ss) ? `frame.${Cs}` : ts
    }

    function bs(ss) {
      return os(ss) ? "scene.vEyePosition" : "vEyePosition"
    }

    function cs(ss) {
      return os(ss) ? "mesh.visibility" : "visibility"
    }

    function Ks(ss) {
      return os(ss) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Rs(ss) {
      return os(ss) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function Ls(ss, Cs) {
      return os(ss) ? `dpdx(${Cs})` : `dFdx(${Cs})`
    }

    function gs(ss, Cs) {
      return os(ss) ? `dpdy(${Cs})` : `dFdy(${Cs})`
    }

    function Us(ss, Cs) {
      return os(ss) ? `inverseSqrt(${Cs})` : `inversesqrt(${Cs})`
    }

    function ys(ss, Cs, ts, ks) {
      return os(ss) ? `select(${ks}, ${ts}, ${Cs})` : `((${Cs}) ? (${ts}) : (${ks}))`
    }

    function Ws(ss, Cs, ts) {
      return os(ss) ? `((${Cs}) - (${ts}) * floor((${Cs}) / (${ts})))` : `mod(${Cs}, ${ts})`
    }

    function is(ss, Cs, ts) {
      return os(ss) ? `${Cs} = vec4f(${ts}, ${Cs}.a);` : `${Cs}.rgb = ${ts};`
    }

    function rs(ss, Cs, ts) {
      return os(ss) ? `${Cs} = vec4f(${Cs}.rgb * (${ts}), ${Cs}.a);` : `${Cs}.rgb *= ${ts};`
    }

    function Zs(ss, Cs, ts) {
      return os(ss) ? `${Cs} = vec4f(${ts}, ${Cs}.w);` : `${Cs}.xyz = ${ts};`
    }
  },
  43442: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.ShadersRepository : ks.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.ShadersStore : ks.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.IncludesShadersStore : ks.IncludesShadersStoreWGSL
      }
    }
    ks.ShadersRepository = "src/Shaders/", ks.ShadersStore = {}, ks.IncludesShadersStore = {}, ks.ShadersRepositoryWGSL = "src/ShadersWGSL/", ks.ShadersStoreWGSL = {}, ks.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);