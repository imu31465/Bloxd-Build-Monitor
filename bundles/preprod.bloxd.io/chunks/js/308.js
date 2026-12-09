export const id = 308;
export const ids = [308];
export const modules = {
  68422: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      DEVTOOLS_SHADERS: () => At,
      registerDevtoolsShader: () => bt
    });
    var Lt = ht(44701),
      Rt = ht(41342);
    const At = {
      devtoolsNormal: function(tt) {
        return {
          vertex: `\n\t\t\t${(0,Rt.d)(tt,"position","vec3")}\n\t\t\t${(0,Rt.d)(tt,"normal","vec3")}\n\t\t\t${(0,Rt.ub)(tt,"worldViewProjection","mat4")}\n\t\t\t${(0,Rt.ub)(tt,"world","mat4")}\n\t\t\t${(0,Rt.Bb)(tt,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Rt.Eb)(tt,`\n\t\t\t\t${(0,Rt.g)(tt)} = ${(0,Rt.xb)(tt,"worldViewProjection")} * ${(0,Rt.h)(tt,"vec4",(0,Rt.Ib)(tt,"position"),"1.0")};\n\t\t\t\t${(0,Rt.Jb)(tt,"vNormal")} = normalize((${(0,Rt.xb)(tt,"world")} * ${(0,Rt.h)(tt,"vec4",(0,Rt.Ib)(tt,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Rt.Bb)(tt,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Rt.I)(tt,`\n\t\t\t\t\n\t\t\t\t${(0,Rt.s)(tt,"vec3","normalColor",`abs(${(0,Rt.L)(tt,"vNormal")})`)}\n\t\t\t\t${(0,Rt.C)(tt)} = ${(0,Rt.h)(tt,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(tt) {
        return {
          vertex: `\n\t\t\t${(0,Rt.d)(tt,"position","vec3")}\n\t\t\t${(0,Rt.ub)(tt,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Rt.Eb)(tt,`\n\t\t\t\t${(0,Rt.g)(tt)} = ${(0,Rt.xb)(tt,"worldViewProjection")} * ${(0,Rt.h)(tt,"vec4",(0,Rt.Ib)(tt,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Rt.I)(tt,`\n\t\t\t\t${(0,Rt.C)(tt)} = ${(0,Rt.h)(tt,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(tt) {
        return {
          vertex: `\n\t\t\t${(0,Rt.d)(tt,"position","vec3")}\n\t\t\t${(0,Rt.ub)(tt,"worldViewProjection","mat4")}\n\t\t\t${(0,Rt.ub)(tt,"world","mat4")}\n\t\t\t${(0,Rt.ub)(tt,"cameraPosition","vec3")}\n\t\t\t${(0,Rt.Bb)(tt,"vDepth","float","mediump")}\n\n\t\t\t${(0,Rt.Eb)(tt,`\n\t\t\t\t${(0,Rt.g)(tt)} = ${(0,Rt.xb)(tt,"worldViewProjection")} * ${(0,Rt.h)(tt,"vec4",(0,Rt.Ib)(tt,"position"),"1.0")};\n\t\t\t\t${(0,Rt.s)(tt,"vec3","worldPosition",`(${(0,Rt.xb)(tt,"world")} * ${(0,Rt.h)(tt,"vec4",(0,Rt.Ib)(tt,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,Rt.Jb)(tt,"vDepth")} = distance(worldPosition, ${(0,Rt.xb)(tt,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Rt.Bb)(tt,"vDepth","float","mediump")}\n\t\t\t${(0,Rt.ub)(tt,"maxDepth","float")}\n\t\t\t${(0,Rt.ub)(tt,"minDepth","float")}\n\n\t\t\t${(0,Rt.I)(tt,`\n\t\t\t\t\n\t\t\t\t${(0,Rt.s)(tt,"float","normalizedDepth",`clamp((${(0,Rt.L)(tt,"vDepth")} - ${(0,Rt.xb)(tt,"minDepth")}) / (${(0,Rt.xb)(tt,"maxDepth")} - ${(0,Rt.xb)(tt,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,Rt.s)(tt,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,Rt.C)(tt)} = ${(0,Rt.h)(tt,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function bt(tt, pt) {
      const {
        vertex: ht,
        fragment: Rt
      } = At[tt](pt), bt = Lt.d.GetShadersStore(pt);
      bt[`${tt}VertexShader`] = ht, bt[`${tt}FragmentShader`] = Rt
    }
  },
  41342: (tt, pt, ht) => {
    ht.d(pt, {
      $: () => Nt,
      A: () => At,
      Bb: () => Kt,
      C: () => Pt,
      Eb: () => ot,
      F: () => ut,
      I: () => It,
      Ib: () => Ct,
      Jb: () => jt,
      L: () => lt,
      N: () => st,
      R: () => nt,
      V: () => Rt,
      W: () => Wt,
      X: () => Zt,
      c: () => Lt,
      cb: () => Bt,
      d: () => ft,
      db: () => Yt,
      f: () => Mt,
      fb: () => yt,
      g: () => qt,
      h: () => Gt,
      i: () => gt,
      jb: () => wt,
      kb: () => vt,
      m: () => Ft,
      n: () => Tt,
      o: () => Ot,
      ob: () => Qt,
      p: () => mt,
      s: () => kt,
      sb: () => et,
      ub: () => it,
      v: () => Dt,
      x: () => dt,
      xb: () => Xt
    });
    const Lt = {
      GLSL: 0,
      WGSL: 1
    };

    function Rt(tt) {
      return tt === Lt.WGSL
    }

    function At(tt, pt, ht) {
      return Rt(tt) ? ht : pt
    }
    const bt = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function Ut(tt, pt) {
      if (!Rt(tt)) return pt;
      const ht = bt.get(pt);
      if (!ht) throw new Error(`No WGSL name for shader type "${pt}"`);
      return ht
    }

    function Gt(tt, pt) {
      for (var ht = arguments.length, Lt = new Array(ht > 2 ? ht - 2 : 0), Rt = 2; Rt < ht; Rt++) Lt[Rt - 2] = arguments[Rt];
      return `${Ut(tt,pt)}(${Lt.join(", ")})`
    }

    function et(tt, pt) {
      return Gt(tt, "int", pt)
    }

    function kt(tt, pt, ht, Lt, At) {
      return Rt(tt) ? `var ${ht}: ${Ut(tt,pt)} = ${Lt};` : `${rt(tt,At)}${pt} ${ht} = ${Lt};`
    }

    function mt(tt, pt, ht) {
      return Rt(tt) ? `var ${ht}: ${Ut(tt,pt)};` : `${pt} ${ht};`
    }

    function Tt(tt, pt, ht, Lt) {
      return Rt(tt) ? `const ${ht}: ${Ut(tt,pt)} = ${Lt};` : `const ${pt} ${ht} = ${Lt};`
    }

    function Ot(tt, pt, ht, Lt, At) {
      if (Rt(tt)) {
        return `fn ${ht}(${Lt.map((pt=>`${pt.name}: ${Ut(tt,pt.type)}`)).join(", ")}) -> ${Ut(tt,pt)} {${At}}`
      }
      return `${pt} ${ht}(${Lt.map((tt=>`${tt.type} ${tt.name}`)).join(", ")}) {${At}}`
    }

    function rt(tt, pt) {
      return !pt || Rt(tt) ? "" : `${pt} `
    }

    function ft(tt, pt, ht, Lt) {
      return Rt(tt) ? `attribute ${pt}: ${Ut(tt,ht)};` : `attribute ${rt(tt,Lt)}${ht} ${pt};`
    }

    function Kt(tt, pt, ht, Lt) {
      return Rt(tt) ? `varying ${pt}: ${Ut(tt,ht)};` : `varying ${rt(tt,Lt)}${ht} ${pt};`
    }

    function it(tt, pt, ht) {
      return Rt(tt) ? `uniform ${pt}: ${Ut(tt,ht)};` : `uniform ${ht} ${pt};`
    }

    function qt(tt) {
      return Rt(tt) ? "vertexOutputs.position" : "gl_Position"
    }

    function ot(tt, pt) {
      return Rt(tt) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${pt}}` : `void main() {${pt}}`
    }

    function It(tt, pt) {
      return Rt(tt) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${pt}}` : `void main() {${pt}}`
    }

    function Qt(tt, pt, ht) {
      if (Rt(tt)) {
        return [`var ${pt}Sampler: sampler;`, `var ${pt}: ${"2dArray"===ht?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===ht?"sampler2DArray":"sampler2D"} ${pt};`
    }

    function Yt(tt, pt, ht) {
      return Rt(tt) ? `textureSample(${pt}, ${pt}Sampler, ${ht})` : `texture2D(${pt}, ${ht})`
    }

    function Bt(tt, pt, ht, Lt, At) {
      if (Rt(tt)) {
        return `${At?"textureSampleLevel":"textureSample"}(${pt}, ${pt}Sampler, ${ht}, ${et(tt,`round(${Lt})`)}${At?`, ${At}`:""})`
      }
      const bt = Gt(tt, "vec3", ht, Lt);
      return At ? `textureLod(${pt}, ${bt}, ${At})` : `texture(${pt}, ${bt})`
    }

    function Dt(tt) {
      return Rt(tt) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function Mt(tt) {
      return Rt(tt) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function Ct(tt, pt) {
      return Rt(tt) ? `vertexInputs.${pt}` : pt
    }

    function jt(tt, pt) {
      return Rt(tt) ? `vertexOutputs.${pt}` : pt
    }

    function lt(tt, pt) {
      return Rt(tt) ? `fragmentInputs.${pt}` : pt
    }

    function Xt(tt, pt) {
      return Rt(tt) ? `uniforms.${pt}` : pt
    }

    function st(tt, pt, ht) {
      return Rt(tt) ? `frame.${pt}` : ht
    }

    function dt(tt) {
      return Rt(tt) ? "scene.vEyePosition" : "vEyePosition"
    }

    function Wt(tt) {
      return Rt(tt) ? "mesh.visibility" : "visibility"
    }

    function ut(tt) {
      return Rt(tt) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Pt(tt) {
      return Rt(tt) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function gt(tt, pt) {
      return Rt(tt) ? `dpdx(${pt})` : `dFdx(${pt})`
    }

    function Ft(tt, pt) {
      return Rt(tt) ? `dpdy(${pt})` : `dFdy(${pt})`
    }

    function nt(tt, pt) {
      return Rt(tt) ? `inverseSqrt(${pt})` : `inversesqrt(${pt})`
    }

    function vt(tt, pt, ht, Lt) {
      return Rt(tt) ? `select(${Lt}, ${ht}, ${pt})` : `((${pt}) ? (${ht}) : (${Lt}))`
    }

    function Zt(tt, pt, ht) {
      return Rt(tt) ? `((${pt}) - (${ht}) * floor((${pt}) / (${ht})))` : `mod(${pt}, ${ht})`
    }

    function yt(tt, pt, ht) {
      return Rt(tt) ? `${pt} = vec4f(${ht}, ${pt}.a);` : `${pt}.rgb = ${ht};`
    }

    function Nt(tt, pt, ht) {
      return Rt(tt) ? `${pt} = vec4f(${pt}.rgb * (${ht}), ${pt}.a);` : `${pt}.rgb *= ${ht};`
    }

    function wt(tt, pt, ht) {
      return Rt(tt) ? `${pt} = vec4f(${ht}, ${pt}.w);` : `${pt}.xyz = ${ht};`
    }
  },
  44701: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersRepository : Lt.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersStore : Lt.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.IncludesShadersStore : Lt.IncludesShadersStoreWGSL
      }
    }
    Lt.ShadersRepository = "src/Shaders/", Lt.ShadersStore = {}, Lt.IncludesShadersStore = {}, Lt.ShadersRepositoryWGSL = "src/ShadersWGSL/", Lt.ShadersStoreWGSL = {}, Lt.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);