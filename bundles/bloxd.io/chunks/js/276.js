export const id = 276;
export const ids = [276];
export const modules = {
  65148: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      DEVTOOLS_SHADERS: () => Ds,
      registerDevtoolsShader: () => Ks
    });
    var Ts = fs(42261),
      ws = fs(39181);
    const Ds = {
      devtoolsNormal: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,ws.g)(ss,"position","vec3")}\n\t\t\t${(0,ws.g)(ss,"normal","vec3")}\n\t\t\t${(0,ws.Fb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,ws.Fb)(ss,"world","mat4")}\n\t\t\t${(0,ws.Jb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,ws.Kb)(ss,`\n\t\t\t\t${(0,ws.m)(ss)} = ${(0,ws.Gb)(ss,"worldViewProjection")} * ${(0,ws.o)(ss,"vec4",(0,ws.Mb)(ss,"position"),"1.0")};\n\t\t\t\t${(0,ws.Nb)(ss,"vNormal")} = normalize((${(0,ws.Gb)(ss,"world")} * ${(0,ws.o)(ss,"vec4",(0,ws.Mb)(ss,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,ws.Jb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,ws._)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,ws.F)(ss,"vec3","normalColor",`abs(${(0,ws.bb)(ss,"vNormal")})`)}\n\t\t\t\t${(0,ws.S)(ss)} = ${(0,ws.o)(ss,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,ws.g)(ss,"position","vec3")}\n\t\t\t${(0,ws.Fb)(ss,"worldViewProjection","mat4")}\n\n\t\t\t${(0,ws.Kb)(ss,`\n\t\t\t\t${(0,ws.m)(ss)} = ${(0,ws.Gb)(ss,"worldViewProjection")} * ${(0,ws.o)(ss,"vec4",(0,ws.Mb)(ss,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,ws._)(ss,`\n\t\t\t\t${(0,ws.S)(ss)} = ${(0,ws.o)(ss,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,ws.g)(ss,"position","vec3")}\n\t\t\t${(0,ws.Fb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,ws.Fb)(ss,"world","mat4")}\n\t\t\t${(0,ws.Fb)(ss,"cameraPosition","vec3")}\n\t\t\t${(0,ws.Jb)(ss,"vDepth","float","mediump")}\n\n\t\t\t${(0,ws.Kb)(ss,`\n\t\t\t\t${(0,ws.m)(ss)} = ${(0,ws.Gb)(ss,"worldViewProjection")} * ${(0,ws.o)(ss,"vec4",(0,ws.Mb)(ss,"position"),"1.0")};\n\t\t\t\t${(0,ws.F)(ss,"vec3","worldPosition",`(${(0,ws.Gb)(ss,"world")} * ${(0,ws.o)(ss,"vec4",(0,ws.Mb)(ss,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,ws.Nb)(ss,"vDepth")} = distance(worldPosition, ${(0,ws.Gb)(ss,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,ws.Jb)(ss,"vDepth","float","mediump")}\n\t\t\t${(0,ws.Fb)(ss,"maxDepth","float")}\n\t\t\t${(0,ws.Fb)(ss,"minDepth","float")}\n\n\t\t\t${(0,ws._)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,ws.F)(ss,"float","normalizedDepth",`clamp((${(0,ws.bb)(ss,"vDepth")} - ${(0,ws.Gb)(ss,"minDepth")}) / (${(0,ws.Gb)(ss,"maxDepth")} - ${(0,ws.Gb)(ss,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,ws.F)(ss,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,ws.S)(ss)} = ${(0,ws.o)(ss,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function Ks(ss, Qs) {
      const {
        vertex: fs,
        fragment: ws
      } = Ds[ss](Qs), Ks = Ts.d.GetShadersStore(Qs);
      Ks[`${ss}VertexShader`] = fs, Ks[`${ss}FragmentShader`] = ws
    }
  },
  39181: (ss, Qs, fs) => {
    fs.d(Qs, {
      Bb: () => cs,
      Cb: () => vs,
      D: () => Hs,
      F: () => Us,
      Fb: () => ys,
      Gb: () => ts,
      J: () => ks,
      Jb: () => Ms,
      Kb: () => ns,
      M: () => us,
      Mb: () => Zs,
      Nb: () => Ls,
      O: () => Ds,
      S: () => xs,
      W: () => ps,
      _: () => Ns,
      bb: () => ds,
      cb: () => rs,
      db: () => is,
      e: () => Ts,
      fb: () => ws,
      g: () => As,
      gb: () => Is,
      k: () => hs,
      kb: () => Es,
      m: () => es,
      mb: () => Ys,
      o: () => Fs,
      qb: () => Cs,
      rb: () => Gs,
      s: () => qs,
      t: () => ms,
      tb: () => zs,
      ub: () => gs,
      v: () => as,
      xb: () => Vs,
      z: () => Bs
    });
    const Ts = {
      GLSL: 0,
      WGSL: 1
    };

    function ws(ss) {
      return ss === Ts.WGSL
    }

    function Ds(ss, Qs, fs) {
      return ws(ss) ? fs : Qs
    }
    const Ks = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function ls(ss, Qs) {
      if (!ws(ss)) return Qs;
      const fs = Ks.get(Qs);
      if (!fs) throw new Error(`No WGSL name for shader type "${Qs}"`);
      return fs
    }

    function Fs(ss, Qs) {
      for (var fs = arguments.length, Ts = new Array(fs > 2 ? fs - 2 : 0), ws = 2; ws < fs; ws++) Ts[ws - 2] = arguments[ws];
      return `${ls(ss,Qs)}(${Ts.join(", ")})`
    }

    function vs(ss, Qs) {
      return Fs(ss, "int", Qs)
    }

    function Us(ss, Qs, fs, Ts, Ds) {
      return ws(ss) ? `var ${fs}: ${ls(ss,Qs)} = ${Ts};` : `${Os(ss,Ds)}${Qs} ${fs} = ${Ts};`
    }

    function Hs(ss, Qs, fs) {
      return ws(ss) ? `var ${fs}: ${ls(ss,Qs)};` : `${Qs} ${fs};`
    }

    function as(ss, Qs, fs, Ts) {
      return ws(ss) ? `const ${fs}: ${ls(ss,Qs)} = ${Ts};` : `const ${Qs} ${fs} = ${Ts};`
    }

    function Bs(ss, Qs, fs, Ts, Ds) {
      if (ws(ss)) {
        return `fn ${fs}(${Ts.map((Qs=>`${Qs.name}: ${ls(ss,Qs.type)}`)).join(", ")}) -> ${ls(ss,Qs)} {${Ds}}`
      }
      return `${Qs} ${fs}(${Ts.map((ss=>`${ss.type} ${ss.name}`)).join(", ")}) {${Ds}}`
    }

    function Os(ss, Qs) {
      return !Qs || ws(ss) ? "" : `${Qs} `
    }

    function As(ss, Qs, fs, Ts) {
      return ws(ss) ? `attribute ${Qs}: ${ls(ss,fs)};` : `attribute ${Os(ss,Ts)}${fs} ${Qs};`
    }

    function Ms(ss, Qs, fs, Ts) {
      return ws(ss) ? `varying ${Qs}: ${ls(ss,fs)};` : `varying ${Os(ss,Ts)}${fs} ${Qs};`
    }

    function ys(ss, Qs, fs) {
      return ws(ss) ? `uniform ${Qs}: ${ls(ss,fs)};` : `uniform ${fs} ${Qs};`
    }

    function es(ss) {
      return ws(ss) ? "vertexOutputs.position" : "gl_Position"
    }

    function ns(ss, Qs) {
      return ws(ss) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Qs}}` : `void main() {${Qs}}`
    }

    function Ns(ss, Qs) {
      return ws(ss) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Qs}}` : `void main() {${Qs}}`
    }

    function cs(ss, Qs, fs) {
      if (ws(ss)) {
        return [`var ${Qs}Sampler: sampler;`, `var ${Qs}: ${"2dArray"===fs?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===fs?"sampler2DArray":"sampler2D"} ${Qs};`
    }

    function Gs(ss, Qs, fs) {
      return ws(ss) ? `textureSample(${Qs}, ${Qs}Sampler, ${fs})` : `texture2D(${Qs}, ${fs})`
    }

    function Cs(ss, Qs, fs, Ts, Ds) {
      if (ws(ss)) {
        return `${Ds?"textureSampleLevel":"textureSample"}(${Qs}, ${Qs}Sampler, ${fs}, ${vs(ss,`round(${Ts})`)}${Ds?`, ${Ds}`:""})`
      }
      const Ks = Fs(ss, "vec3", fs, Ts);
      return Ds ? `textureLod(${Qs}, ${Ks}, ${Ds})` : `texture(${Qs}, ${Ks})`
    }

    function ks(ss) {
      return ws(ss) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function hs(ss) {
      return ws(ss) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function Zs(ss, Qs) {
      return ws(ss) ? `vertexInputs.${Qs}` : Qs
    }

    function Ls(ss, Qs) {
      return ws(ss) ? `vertexOutputs.${Qs}` : Qs
    }

    function ds(ss, Qs) {
      return ws(ss) ? `fragmentInputs.${Qs}` : Qs
    }

    function ts(ss, Qs) {
      return ws(ss) ? `uniforms.${Qs}` : Qs
    }

    function rs(ss, Qs, fs) {
      return ws(ss) ? `frame.${Qs}` : fs
    }

    function us(ss) {
      return ws(ss) ? "scene.vEyePosition" : "vEyePosition"
    }

    function Is(ss) {
      return ws(ss) ? "mesh.visibility" : "visibility"
    }

    function ps(ss) {
      return ws(ss) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function xs(ss) {
      return ws(ss) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function qs(ss, Qs) {
      return ws(ss) ? `dpdx(${Qs})` : `dFdx(${Qs})`
    }

    function ms(ss, Qs) {
      return ws(ss) ? `dpdy(${Qs})` : `dFdy(${Qs})`
    }

    function is(ss, Qs) {
      return ws(ss) ? `inverseSqrt(${Qs})` : `inversesqrt(${Qs})`
    }

    function Vs(ss, Qs, fs, Ts) {
      return ws(ss) ? `select(${Ts}, ${fs}, ${Qs})` : `((${Qs}) ? (${fs}) : (${Ts}))`
    }

    function Es(ss, Qs, fs) {
      return ws(ss) ? `((${Qs}) - (${fs}) * floor((${Qs}) / (${fs})))` : `mod(${Qs}, ${fs})`
    }

    function zs(ss, Qs, fs) {
      return ws(ss) ? `${Qs} = vec4f(${fs}, ${Qs}.a);` : `${Qs}.rgb = ${fs};`
    }

    function Ys(ss, Qs, fs) {
      return ws(ss) ? `${Qs} = vec4f(${Qs}.rgb * (${fs}), ${Qs}.a);` : `${Qs}.rgb *= ${fs};`
    }

    function gs(ss, Qs, fs) {
      return ws(ss) ? `${Qs} = vec4f(${fs}, ${Qs}.w);` : `${Qs}.xyz = ${fs};`
    }
  },
  42261: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ts.ShadersRepository : Ts.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ts.ShadersStore : Ts.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ts.IncludesShadersStore : Ts.IncludesShadersStoreWGSL
      }
    }
    Ts.ShadersRepository = "src/Shaders/", Ts.ShadersStore = {}, Ts.IncludesShadersStore = {}, Ts.ShadersRepositoryWGSL = "src/ShadersWGSL/", Ts.ShadersStoreWGSL = {}, Ts.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);