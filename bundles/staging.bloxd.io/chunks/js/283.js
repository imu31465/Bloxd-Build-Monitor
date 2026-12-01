export const id = 283;
export const ids = [283];
export const modules = {
  65515: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      DEVTOOLS_SHADERS: () => Kr,
      registerDevtoolsShader: () => Cr
    });
    var pr = tr(42634),
      sr = tr(39423);
    const Kr = {
      devtoolsNormal: function(rr) {
        return {
          vertex: `\n\t\t\t${(0,sr.h)(rr,"position","vec3")}\n\t\t\t${(0,sr.h)(rr,"normal","vec3")}\n\t\t\t${(0,sr.Ab)(rr,"worldViewProjection","mat4")}\n\t\t\t${(0,sr.Ab)(rr,"world","mat4")}\n\t\t\t${(0,sr.Db)(rr,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sr.Gb)(rr,`\n\t\t\t\t${(0,sr.l)(rr)} = ${(0,sr.Bb)(rr,"worldViewProjection")} * ${(0,sr.p)(rr,"vec4",(0,sr.Jb)(rr,"position"),"1.0")};\n\t\t\t\t${(0,sr.Lb)(rr,"vNormal")} = normalize((${(0,sr.Bb)(rr,"world")} * ${(0,sr.p)(rr,"vec4",(0,sr.Jb)(rr,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,sr.Db)(rr,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sr.O)(rr,`\n\t\t\t\t\n\t\t\t\t${(0,sr.z)(rr,"vec3","normalColor",`abs(${(0,sr.S)(rr,"vNormal")})`)}\n\t\t\t\t${(0,sr.I)(rr)} = ${(0,sr.p)(rr,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(rr) {
        return {
          vertex: `\n\t\t\t${(0,sr.h)(rr,"position","vec3")}\n\t\t\t${(0,sr.Ab)(rr,"worldViewProjection","mat4")}\n\n\t\t\t${(0,sr.Gb)(rr,`\n\t\t\t\t${(0,sr.l)(rr)} = ${(0,sr.Bb)(rr,"worldViewProjection")} * ${(0,sr.p)(rr,"vec4",(0,sr.Jb)(rr,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,sr.O)(rr,`\n\t\t\t\t${(0,sr.I)(rr)} = ${(0,sr.p)(rr,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(rr) {
        return {
          vertex: `\n\t\t\t${(0,sr.h)(rr,"position","vec3")}\n\t\t\t${(0,sr.Ab)(rr,"worldViewProjection","mat4")}\n\t\t\t${(0,sr.Ab)(rr,"world","mat4")}\n\t\t\t${(0,sr.Ab)(rr,"cameraPosition","vec3")}\n\t\t\t${(0,sr.Db)(rr,"vDepth","float","mediump")}\n\n\t\t\t${(0,sr.Gb)(rr,`\n\t\t\t\t${(0,sr.l)(rr)} = ${(0,sr.Bb)(rr,"worldViewProjection")} * ${(0,sr.p)(rr,"vec4",(0,sr.Jb)(rr,"position"),"1.0")};\n\t\t\t\t${(0,sr.z)(rr,"vec3","worldPosition",`(${(0,sr.Bb)(rr,"world")} * ${(0,sr.p)(rr,"vec4",(0,sr.Jb)(rr,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,sr.Lb)(rr,"vDepth")} = distance(worldPosition, ${(0,sr.Bb)(rr,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,sr.Db)(rr,"vDepth","float","mediump")}\n\t\t\t${(0,sr.Ab)(rr,"maxDepth","float")}\n\t\t\t${(0,sr.Ab)(rr,"minDepth","float")}\n\n\t\t\t${(0,sr.O)(rr,`\n\t\t\t\t\n\t\t\t\t${(0,sr.z)(rr,"float","normalizedDepth",`clamp((${(0,sr.S)(rr,"vDepth")} - ${(0,sr.Bb)(rr,"minDepth")}) / (${(0,sr.Bb)(rr,"maxDepth")} - ${(0,sr.Bb)(rr,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,sr.z)(rr,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,sr.I)(rr)} = ${(0,sr.p)(rr,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function Cr(rr, Lr) {
      const {
        vertex: tr,
        fragment: sr
      } = Kr[rr](Lr), Cr = pr.b.GetShadersStore(Lr);
      Cr[`${rr}VertexShader`] = tr, Cr[`${rr}FragmentShader`] = sr
    }
  },
  39423: (rr, Lr, tr) => {
    tr.d(Lr, {
      $: () => nr,
      A: () => lr,
      Ab: () => Zr,
      Bb: () => Yr,
      D: () => ir,
      Db: () => er,
      E: () => Kr,
      Gb: () => wr,
      I: () => Tr,
      Jb: () => ur,
      Lb: () => Hr,
      M: () => Dr,
      O: () => xr,
      S: () => Er,
      W: () => Fr,
      X: () => Pr,
      _: () => sr,
      bb: () => Or,
      d: () => pr,
      eb: () => dr,
      h: () => ar,
      hb: () => cr,
      j: () => fr,
      kb: () => gr,
      l: () => vr,
      nb: () => Ar,
      p: () => kr,
      pb: () => Ir,
      rb: () => or,
      s: () => Jr,
      sb: () => jr,
      u: () => Wr,
      v: () => yr,
      w: () => qr,
      wb: () => Sr,
      y: () => Nr,
      z: () => Rr
    });
    const pr = {
      GLSL: 0,
      WGSL: 1
    };

    function sr(rr) {
      return rr === pr.WGSL
    }

    function Kr(rr, Lr, tr) {
      return sr(rr) ? tr : Lr
    }
    const Cr = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function br(rr, Lr) {
      if (!sr(rr)) return Lr;
      const tr = Cr.get(Lr);
      if (!tr) throw new Error(`No WGSL name for shader type "${Lr}"`);
      return tr
    }

    function kr(rr, Lr) {
      for (var tr = arguments.length, pr = new Array(tr > 2 ? tr - 2 : 0), sr = 2; sr < tr; sr++) pr[sr - 2] = arguments[sr];
      return `${br(rr,Lr)}(${pr.join(", ")})`
    }

    function Sr(rr, Lr) {
      return kr(rr, "int", Lr)
    }

    function Rr(rr, Lr, tr, pr, Kr) {
      return sr(rr) ? `var ${tr}: ${br(rr,Lr)} = ${pr};` : `${Br(rr,Kr)}${Lr} ${tr} = ${pr};`
    }

    function Nr(rr, Lr, tr) {
      return sr(rr) ? `var ${tr}: ${br(rr,Lr)};` : `${Lr} ${tr};`
    }

    function yr(rr, Lr, tr, pr) {
      return sr(rr) ? `const ${tr}: ${br(rr,Lr)} = ${pr};` : `const ${Lr} ${tr} = ${pr};`
    }

    function qr(rr, Lr, tr, pr, Kr) {
      if (sr(rr)) {
        return `fn ${tr}(${pr.map((Lr=>`${Lr.name}: ${br(rr,Lr.type)}`)).join(", ")}) -> ${br(rr,Lr)} {${Kr}}`
      }
      return `${Lr} ${tr}(${pr.map((rr=>`${rr.type} ${rr.name}`)).join(", ")}) {${Kr}}`
    }

    function Br(rr, Lr) {
      return !Lr || sr(rr) ? "" : `${Lr} `
    }

    function ar(rr, Lr, tr, pr) {
      return sr(rr) ? `attribute ${Lr}: ${br(rr,tr)};` : `attribute ${Br(rr,pr)}${tr} ${Lr};`
    }

    function er(rr, Lr, tr, pr) {
      return sr(rr) ? `varying ${Lr}: ${br(rr,tr)};` : `varying ${Br(rr,pr)}${tr} ${Lr};`
    }

    function Zr(rr, Lr, tr) {
      return sr(rr) ? `uniform ${Lr}: ${br(rr,tr)};` : `uniform ${tr} ${Lr};`
    }

    function vr(rr) {
      return sr(rr) ? "vertexOutputs.position" : "gl_Position"
    }

    function wr(rr, Lr) {
      return sr(rr) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Lr}}` : `void main() {${Lr}}`
    }

    function xr(rr, Lr) {
      return sr(rr) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Lr}}` : `void main() {${Lr}}`
    }

    function jr(rr, Lr, tr) {
      if (sr(rr)) {
        return [`var ${Lr}Sampler: sampler;`, `var ${Lr}: ${"2dArray"===tr?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===tr?"sampler2DArray":"sampler2D"} ${Lr};`
    }

    function gr(rr, Lr, tr) {
      return sr(rr) ? `textureSample(${Lr}, ${Lr}Sampler, ${tr})` : `texture2D(${Lr}, ${tr})`
    }

    function cr(rr, Lr, tr, pr, Kr) {
      if (sr(rr)) {
        return `${Kr?"textureSampleLevel":"textureSample"}(${Lr}, ${Lr}Sampler, ${tr}, ${Sr(rr,`round(${pr})`)}${Kr?`, ${Kr}`:""})`
      }
      const Cr = kr(rr, "vec3", tr, pr);
      return Kr ? `textureLod(${Lr}, ${Cr}, ${Kr})` : `texture(${Lr}, ${Cr})`
    }

    function lr(rr) {
      return sr(rr) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function fr(rr) {
      return sr(rr) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function ur(rr, Lr) {
      return sr(rr) ? `vertexInputs.${Lr}` : Lr
    }

    function Hr(rr, Lr) {
      return sr(rr) ? `vertexOutputs.${Lr}` : Lr
    }

    function Er(rr, Lr) {
      return sr(rr) ? `fragmentInputs.${Lr}` : Lr
    }

    function Yr(rr, Lr) {
      return sr(rr) ? `uniforms.${Lr}` : Lr
    }

    function Fr(rr, Lr, tr) {
      return sr(rr) ? `frame.${Lr}` : tr
    }

    function ir(rr) {
      return sr(rr) ? "scene.vEyePosition" : "vEyePosition"
    }

    function nr(rr) {
      return sr(rr) ? "mesh.visibility" : "visibility"
    }

    function Dr(rr) {
      return sr(rr) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Tr(rr) {
      return sr(rr) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function Jr(rr, Lr) {
      return sr(rr) ? `dpdx(${Lr})` : `dFdx(${Lr})`
    }

    function Wr(rr, Lr) {
      return sr(rr) ? `dpdy(${Lr})` : `dFdy(${Lr})`
    }

    function Pr(rr, Lr) {
      return sr(rr) ? `inverseSqrt(${Lr})` : `inversesqrt(${Lr})`
    }

    function or(rr, Lr, tr, pr) {
      return sr(rr) ? `select(${pr}, ${tr}, ${Lr})` : `((${Lr}) ? (${tr}) : (${pr}))`
    }

    function Or(rr, Lr, tr) {
      return sr(rr) ? `((${Lr}) - (${tr}) * floor((${Lr}) / (${tr})))` : `mod(${Lr}, ${tr})`
    }

    function Ar(rr, Lr, tr) {
      return sr(rr) ? `${Lr} = vec4f(${tr}, ${Lr}.a);` : `${Lr}.rgb = ${tr};`
    }

    function dr(rr, Lr, tr) {
      return sr(rr) ? `${Lr} = vec4f(${Lr}.rgb * (${tr}), ${Lr}.a);` : `${Lr}.rgb *= ${tr};`
    }

    function Ir(rr, Lr, tr) {
      return sr(rr) ? `${Lr} = vec4f(${tr}, ${Lr}.w);` : `${Lr}.xyz = ${tr};`
    }
  },
  42634: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersRepository : pr.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersStore : pr.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.IncludesShadersStore : pr.IncludesShadersStoreWGSL
      }
    }
    pr.ShadersRepository = "src/Shaders/", pr.ShadersStore = {}, pr.IncludesShadersStore = {}, pr.ShadersRepositoryWGSL = "src/ShadersWGSL/", pr.ShadersStoreWGSL = {}, pr.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);