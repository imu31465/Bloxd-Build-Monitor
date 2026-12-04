export const id = 296;
export const ids = [296];
export const modules = {
  67195: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      DEVTOOLS_SHADERS: () => Gs,
      registerDevtoolsShader: () => Ys
    });
    var fs = xs(43583),
      Bs = xs(40406);
    const Gs = {
      devtoolsNormal: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,Bs.f)(ss,"position","vec3")}\n\t\t\t${(0,Bs.f)(ss,"normal","vec3")}\n\t\t\t${(0,Bs.tb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,Bs.tb)(ss,"world","mat4")}\n\t\t\t${(0,Bs.Bb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Bs.Cb)(ss,`\n\t\t\t\t${(0,Bs.k)(ss)} = ${(0,Bs.xb)(ss,"worldViewProjection")} * ${(0,Bs.o)(ss,"vec4",(0,Bs.Gb)(ss,"position"),"1.0")};\n\t\t\t\t${(0,Bs.Hb)(ss,"vNormal")} = normalize((${(0,Bs.xb)(ss,"world")} * ${(0,Bs.o)(ss,"vec4",(0,Bs.Gb)(ss,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Bs.Bb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Bs.Q)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,Bs.C)(ss,"vec3","normalColor",`abs(${(0,Bs.R)(ss,"vNormal")})`)}\n\t\t\t\t${(0,Bs.M)(ss)} = ${(0,Bs.o)(ss,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,Bs.f)(ss,"position","vec3")}\n\t\t\t${(0,Bs.tb)(ss,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Bs.Cb)(ss,`\n\t\t\t\t${(0,Bs.k)(ss)} = ${(0,Bs.xb)(ss,"worldViewProjection")} * ${(0,Bs.o)(ss,"vec4",(0,Bs.Gb)(ss,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Bs.Q)(ss,`\n\t\t\t\t${(0,Bs.M)(ss)} = ${(0,Bs.o)(ss,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,Bs.f)(ss,"position","vec3")}\n\t\t\t${(0,Bs.tb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,Bs.tb)(ss,"world","mat4")}\n\t\t\t${(0,Bs.tb)(ss,"cameraPosition","vec3")}\n\t\t\t${(0,Bs.Bb)(ss,"vDepth","float","mediump")}\n\n\t\t\t${(0,Bs.Cb)(ss,`\n\t\t\t\t${(0,Bs.k)(ss)} = ${(0,Bs.xb)(ss,"worldViewProjection")} * ${(0,Bs.o)(ss,"vec4",(0,Bs.Gb)(ss,"position"),"1.0")};\n\t\t\t\t${(0,Bs.C)(ss,"vec3","worldPosition",`(${(0,Bs.xb)(ss,"world")} * ${(0,Bs.o)(ss,"vec4",(0,Bs.Gb)(ss,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,Bs.Hb)(ss,"vDepth")} = distance(worldPosition, ${(0,Bs.xb)(ss,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Bs.Bb)(ss,"vDepth","float","mediump")}\n\t\t\t${(0,Bs.tb)(ss,"maxDepth","float")}\n\t\t\t${(0,Bs.tb)(ss,"minDepth","float")}\n\n\t\t\t${(0,Bs.Q)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,Bs.C)(ss,"float","normalizedDepth",`clamp((${(0,Bs.R)(ss,"vDepth")} - ${(0,Bs.xb)(ss,"minDepth")}) / (${(0,Bs.xb)(ss,"maxDepth")} - ${(0,Bs.xb)(ss,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,Bs.C)(ss,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,Bs.M)(ss)} = ${(0,Bs.o)(ss,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function Ys(ss, ds) {
      const {
        vertex: xs,
        fragment: Bs
      } = Gs[ss](ds), Ys = fs.d.GetShadersStore(ds);
      Ys[`${ss}VertexShader`] = xs, Ys[`${ss}FragmentShader`] = Bs
    }
  },
  40406: (ss, ds, xs) => {
    xs.d(ds, {
      $: () => os,
      A: () => ws,
      B: () => Ns,
      Bb: () => Fs,
      C: () => qs,
      Cb: () => ps,
      E: () => Ss,
      G: () => Ts,
      Gb: () => Ws,
      Hb: () => cs,
      K: () => Gs,
      M: () => Cs,
      O: () => Zs,
      Q: () => us,
      R: () => Hs,
      S: () => Us,
      T: () => as,
      V: () => Bs,
      X: () => ys,
      c: () => fs,
      cb: () => Is,
      db: () => Rs,
      f: () => Vs,
      fb: () => es,
      hb: () => ms,
      j: () => bs,
      jb: () => Qs,
      k: () => Os,
      lb: () => ls,
      o: () => rs,
      ob: () => gs,
      q: () => As,
      sb: () => Es,
      tb: () => is,
      u: () => zs,
      xb: () => vs,
      y: () => Ks
    });
    const fs = {
      GLSL: 0,
      WGSL: 1
    };

    function Bs(ss) {
      return ss === fs.WGSL
    }

    function Gs(ss, ds, xs) {
      return Bs(ss) ? xs : ds
    }
    const Ys = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function Xs(ss, ds) {
      if (!Bs(ss)) return ds;
      const xs = Ys.get(ds);
      if (!xs) throw new Error(`No WGSL name for shader type "${ds}"`);
      return xs
    }

    function rs(ss, ds) {
      for (var xs = arguments.length, fs = new Array(xs > 2 ? xs - 2 : 0), Bs = 2; Bs < xs; Bs++) fs[Bs - 2] = arguments[Bs];
      return `${Xs(ss,ds)}(${fs.join(", ")})`
    }

    function Es(ss, ds) {
      return rs(ss, "int", ds)
    }

    function qs(ss, ds, xs, fs, Gs) {
      return Bs(ss) ? `var ${xs}: ${Xs(ss,ds)} = ${fs};` : `${Ls(ss,Gs)}${ds} ${xs} = ${fs};`
    }

    function Ns(ss, ds, xs) {
      return Bs(ss) ? `var ${xs}: ${Xs(ss,ds)};` : `${ds} ${xs};`
    }

    function Ks(ss, ds, xs, fs) {
      return Bs(ss) ? `const ${xs}: ${Xs(ss,ds)} = ${fs};` : `const ${ds} ${xs} = ${fs};`
    }

    function ws(ss, ds, xs, fs, Gs) {
      if (Bs(ss)) {
        return `fn ${xs}(${fs.map((ds=>`${ds.name}: ${Xs(ss,ds.type)}`)).join(", ")}) -> ${Xs(ss,ds)} {${Gs}}`
      }
      return `${ds} ${xs}(${fs.map((ss=>`${ss.type} ${ss.name}`)).join(", ")}) {${Gs}}`
    }

    function Ls(ss, ds) {
      return !ds || Bs(ss) ? "" : `${ds} `
    }

    function Vs(ss, ds, xs, fs) {
      return Bs(ss) ? `attribute ${ds}: ${Xs(ss,xs)};` : `attribute ${Ls(ss,fs)}${xs} ${ds};`
    }

    function Fs(ss, ds, xs, fs) {
      return Bs(ss) ? `varying ${ds}: ${Xs(ss,xs)};` : `varying ${Ls(ss,fs)}${xs} ${ds};`
    }

    function is(ss, ds, xs) {
      return Bs(ss) ? `uniform ${ds}: ${Xs(ss,xs)};` : `uniform ${xs} ${ds};`
    }

    function Os(ss) {
      return Bs(ss) ? "vertexOutputs.position" : "gl_Position"
    }

    function ps(ss, ds) {
      return Bs(ss) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${ds}}` : `void main() {${ds}}`
    }

    function us(ss, ds) {
      return Bs(ss) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${ds}}` : `void main() {${ds}}`
    }

    function gs(ss, ds, xs) {
      if (Bs(ss)) {
        return [`var ${ds}Sampler: sampler;`, `var ${ds}: ${"2dArray"===xs?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===xs?"sampler2DArray":"sampler2D"} ${ds};`
    }

    function es(ss, ds, xs) {
      return Bs(ss) ? `textureSample(${ds}, ${ds}Sampler, ${xs})` : `texture2D(${ds}, ${xs})`
    }

    function Rs(ss, ds, xs, fs, Gs) {
      if (Bs(ss)) {
        return `${Gs?"textureSampleLevel":"textureSample"}(${ds}, ${ds}Sampler, ${xs}, ${Es(ss,`round(${fs})`)}${Gs?`, ${Gs}`:""})`
      }
      const Ys = rs(ss, "vec3", xs, fs);
      return Gs ? `textureLod(${ds}, ${Ys}, ${Gs})` : `texture(${ds}, ${Ys})`
    }

    function Ss(ss) {
      return Bs(ss) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function bs(ss) {
      return Bs(ss) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function Ws(ss, ds) {
      return Bs(ss) ? `vertexInputs.${ds}` : ds
    }

    function cs(ss, ds) {
      return Bs(ss) ? `vertexOutputs.${ds}` : ds
    }

    function Hs(ss, ds) {
      return Bs(ss) ? `fragmentInputs.${ds}` : ds
    }

    function vs(ss, ds) {
      return Bs(ss) ? `uniforms.${ds}` : ds
    }

    function Us(ss, ds, xs) {
      return Bs(ss) ? `frame.${ds}` : xs
    }

    function Ts(ss) {
      return Bs(ss) ? "scene.vEyePosition" : "vEyePosition"
    }

    function ys(ss) {
      return Bs(ss) ? "mesh.visibility" : "visibility"
    }

    function Zs(ss) {
      return Bs(ss) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Cs(ss) {
      return Bs(ss) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function As(ss, ds) {
      return Bs(ss) ? `dpdx(${ds})` : `dFdx(${ds})`
    }

    function zs(ss, ds) {
      return Bs(ss) ? `dpdy(${ds})` : `dFdy(${ds})`
    }

    function as(ss, ds) {
      return Bs(ss) ? `inverseSqrt(${ds})` : `inversesqrt(${ds})`
    }

    function ls(ss, ds, xs, fs) {
      return Bs(ss) ? `select(${fs}, ${xs}, ${ds})` : `((${ds}) ? (${xs}) : (${fs}))`
    }

    function os(ss, ds, xs) {
      return Bs(ss) ? `((${ds}) - (${xs}) * floor((${ds}) / (${xs})))` : `mod(${ds}, ${xs})`
    }

    function ms(ss, ds, xs) {
      return Bs(ss) ? `${ds} = vec4f(${xs}, ${ds}.a);` : `${ds}.rgb = ${xs};`
    }

    function Is(ss, ds, xs) {
      return Bs(ss) ? `${ds} = vec4f(${ds}.rgb * (${xs}), ${ds}.a);` : `${ds}.rgb *= ${xs};`
    }

    function Qs(ss, ds, xs) {
      return Bs(ss) ? `${ds} = vec4f(${xs}, ${ds}.w);` : `${ds}.xyz = ${xs};`
    }
  },
  43583: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.ShadersRepository : fs.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.ShadersStore : fs.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.IncludesShadersStore : fs.IncludesShadersStoreWGSL
      }
    }
    fs.ShadersRepository = "src/Shaders/", fs.ShadersStore = {}, fs.IncludesShadersStore = {}, fs.ShadersRepositoryWGSL = "src/ShadersWGSL/", fs.ShadersStoreWGSL = {}, fs.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);