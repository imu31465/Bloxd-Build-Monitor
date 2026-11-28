export const id = 269;
export const ids = [269];
export const modules = {
  64680: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      DEVTOOLS_SHADERS: () => Kt,
      registerDevtoolsShader: () => Wt
    });
    var dt = bt(41674),
      qt = bt(38681);
    const Kt = {
      devtoolsNormal: function(tt) {
        return {
          vertex: `\n\t\t\t${(0,qt.h)(tt,"position","vec3")}\n\t\t\t${(0,qt.h)(tt,"normal","vec3")}\n\t\t\t${(0,qt.Ab)(tt,"worldViewProjection","mat4")}\n\t\t\t${(0,qt.Ab)(tt,"world","mat4")}\n\t\t\t${(0,qt.Eb)(tt,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,qt.Ib)(tt,`\n\t\t\t\t${(0,qt.n)(tt)} = ${(0,qt.Cb)(tt,"worldViewProjection")} * ${(0,qt.r)(tt,"vec4",(0,qt.Lb)(tt,"position"),"1.0")};\n\t\t\t\t${(0,qt.Nb)(tt,"vNormal")} = normalize((${(0,qt.Cb)(tt,"world")} * ${(0,qt.r)(tt,"vec4",(0,qt.Lb)(tt,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,qt.Eb)(tt,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,qt.P)(tt,`\n\t\t\t\t\n\t\t\t\t${(0,qt.E)(tt,"vec3","normalColor",`abs(${(0,qt.Q)(tt,"vNormal")})`)}\n\t\t\t\t${(0,qt.L)(tt)} = ${(0,qt.r)(tt,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(tt) {
        return {
          vertex: `\n\t\t\t${(0,qt.h)(tt,"position","vec3")}\n\t\t\t${(0,qt.Ab)(tt,"worldViewProjection","mat4")}\n\n\t\t\t${(0,qt.Ib)(tt,`\n\t\t\t\t${(0,qt.n)(tt)} = ${(0,qt.Cb)(tt,"worldViewProjection")} * ${(0,qt.r)(tt,"vec4",(0,qt.Lb)(tt,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,qt.P)(tt,`\n\t\t\t\t${(0,qt.L)(tt)} = ${(0,qt.r)(tt,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(tt) {
        return {
          vertex: `\n\t\t\t${(0,qt.h)(tt,"position","vec3")}\n\t\t\t${(0,qt.Ab)(tt,"worldViewProjection","mat4")}\n\t\t\t${(0,qt.Ab)(tt,"world","mat4")}\n\t\t\t${(0,qt.Ab)(tt,"cameraPosition","vec3")}\n\t\t\t${(0,qt.Eb)(tt,"vDepth","float","mediump")}\n\n\t\t\t${(0,qt.Ib)(tt,`\n\t\t\t\t${(0,qt.n)(tt)} = ${(0,qt.Cb)(tt,"worldViewProjection")} * ${(0,qt.r)(tt,"vec4",(0,qt.Lb)(tt,"position"),"1.0")};\n\t\t\t\t${(0,qt.E)(tt,"vec3","worldPosition",`(${(0,qt.Cb)(tt,"world")} * ${(0,qt.r)(tt,"vec4",(0,qt.Lb)(tt,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,qt.Nb)(tt,"vDepth")} = distance(worldPosition, ${(0,qt.Cb)(tt,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,qt.Eb)(tt,"vDepth","float","mediump")}\n\t\t\t${(0,qt.Ab)(tt,"maxDepth","float")}\n\t\t\t${(0,qt.Ab)(tt,"minDepth","float")}\n\n\t\t\t${(0,qt.P)(tt,`\n\t\t\t\t\n\t\t\t\t${(0,qt.E)(tt,"float","normalizedDepth",`clamp((${(0,qt.Q)(tt,"vDepth")} - ${(0,qt.Cb)(tt,"minDepth")}) / (${(0,qt.Cb)(tt,"maxDepth")} - ${(0,qt.Cb)(tt,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,qt.E)(tt,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,qt.L)(tt)} = ${(0,qt.r)(tt,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function Wt(tt, jt) {
      const {
        vertex: bt,
        fragment: qt
      } = Kt[tt](jt), Wt = dt.b.GetShadersStore(jt);
      Wt[`${tt}VertexShader`] = bt, Wt[`${tt}FragmentShader`] = qt
    }
  },
  38681: (tt, jt, bt) => {
    bt.d(jt, {
      Ab: () => rt,
      C: () => Vt,
      Cb: () => Ht,
      E: () => Jt,
      Eb: () => ot,
      H: () => Nt,
      I: () => st,
      Ib: () => Rt,
      K: () => Kt,
      L: () => Ut,
      Lb: () => Ot,
      M: () => et,
      Nb: () => St,
      P: () => zt,
      Q: () => Mt,
      U: () => ct,
      W: () => ht,
      Z: () => qt,
      bb: () => mt,
      cb: () => Pt,
      e: () => dt,
      gb: () => gt,
      h: () => nt,
      k: () => vt,
      kb: () => Yt,
      n: () => it,
      ob: () => Bt,
      qb: () => ut,
      r: () => Qt,
      rb: () => Xt,
      sb: () => Zt,
      t: () => Gt,
      tb: () => lt,
      u: () => xt,
      xb: () => Ct,
      y: () => pt,
      z: () => It
    });
    const dt = {
      GLSL: 0,
      WGSL: 1
    };

    function qt(tt) {
      return tt === dt.WGSL
    }

    function Kt(tt, jt, bt) {
      return qt(tt) ? bt : jt
    }
    const Wt = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function Dt(tt, jt) {
      if (!qt(tt)) return jt;
      const bt = Wt.get(jt);
      if (!bt) throw new Error(`No WGSL name for shader type "${jt}"`);
      return bt
    }

    function Qt(tt, jt) {
      for (var bt = arguments.length, dt = new Array(bt > 2 ? bt - 2 : 0), qt = 2; qt < bt; qt++) dt[qt - 2] = arguments[qt];
      return `${Dt(tt,jt)}(${dt.join(", ")})`
    }

    function Ct(tt, jt) {
      return Qt(tt, "int", jt)
    }

    function Jt(tt, jt, bt, dt, Kt) {
      return qt(tt) ? `var ${bt}: ${Dt(tt,jt)} = ${dt};` : `${Tt(tt,Kt)}${jt} ${bt} = ${dt};`
    }

    function Vt(tt, jt, bt) {
      return qt(tt) ? `var ${bt}: ${Dt(tt,jt)};` : `${jt} ${bt};`
    }

    function pt(tt, jt, bt, dt) {
      return qt(tt) ? `const ${bt}: ${Dt(tt,jt)} = ${dt};` : `const ${jt} ${bt} = ${dt};`
    }

    function It(tt, jt, bt, dt, Kt) {
      if (qt(tt)) {
        return `fn ${bt}(${dt.map((jt=>`${jt.name}: ${Dt(tt,jt.type)}`)).join(", ")}) -> ${Dt(tt,jt)} {${Kt}}`
      }
      return `${jt} ${bt}(${dt.map((tt=>`${tt.type} ${tt.name}`)).join(", ")}) {${Kt}}`
    }

    function Tt(tt, jt) {
      return !jt || qt(tt) ? "" : `${jt} `
    }

    function nt(tt, jt, bt, dt) {
      return qt(tt) ? `attribute ${jt}: ${Dt(tt,bt)};` : `attribute ${Tt(tt,dt)}${bt} ${jt};`
    }

    function ot(tt, jt, bt, dt) {
      return qt(tt) ? `varying ${jt}: ${Dt(tt,bt)};` : `varying ${Tt(tt,dt)}${bt} ${jt};`
    }

    function rt(tt, jt, bt) {
      return qt(tt) ? `uniform ${jt}: ${Dt(tt,bt)};` : `uniform ${bt} ${jt};`
    }

    function it(tt) {
      return qt(tt) ? "vertexOutputs.position" : "gl_Position"
    }

    function Rt(tt, jt) {
      return qt(tt) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${jt}}` : `void main() {${jt}}`
    }

    function zt(tt, jt) {
      return qt(tt) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${jt}}` : `void main() {${jt}}`
    }

    function lt(tt, jt, bt) {
      if (qt(tt)) {
        return [`var ${jt}Sampler: sampler;`, `var ${jt}: ${"2dArray"===bt?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===bt?"sampler2DArray":"sampler2D"} ${jt};`
    }

    function Bt(tt, jt, bt) {
      return qt(tt) ? `textureSample(${jt}, ${jt}Sampler, ${bt})` : `texture2D(${jt}, ${bt})`
    }

    function Yt(tt, jt, bt, dt, Kt) {
      if (qt(tt)) {
        return `${Kt?"textureSampleLevel":"textureSample"}(${jt}, ${jt}Sampler, ${bt}, ${Ct(tt,`round(${dt})`)}${Kt?`, ${Kt}`:""})`
      }
      const Wt = Qt(tt, "vec3", bt, dt);
      return Kt ? `textureLod(${jt}, ${Wt}, ${Kt})` : `texture(${jt}, ${Wt})`
    }

    function Nt(tt) {
      return qt(tt) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function vt(tt) {
      return qt(tt) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function Ot(tt, jt) {
      return qt(tt) ? `vertexInputs.${jt}` : jt
    }

    function St(tt, jt) {
      return qt(tt) ? `vertexOutputs.${jt}` : jt
    }

    function Mt(tt, jt) {
      return qt(tt) ? `fragmentInputs.${jt}` : jt
    }

    function Ht(tt, jt) {
      return qt(tt) ? `uniforms.${jt}` : jt
    }

    function ct(tt, jt, bt) {
      return qt(tt) ? `frame.${jt}` : bt
    }

    function st(tt) {
      return qt(tt) ? "scene.vEyePosition" : "vEyePosition"
    }

    function mt(tt) {
      return qt(tt) ? "mesh.visibility" : "visibility"
    }

    function et(tt) {
      return qt(tt) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Ut(tt) {
      return qt(tt) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function Gt(tt, jt) {
      return qt(tt) ? `dpdx(${jt})` : `dFdx(${jt})`
    }

    function xt(tt, jt) {
      return qt(tt) ? `dpdy(${jt})` : `dFdy(${jt})`
    }

    function ht(tt, jt) {
      return qt(tt) ? `inverseSqrt(${jt})` : `inversesqrt(${jt})`
    }

    function Zt(tt, jt, bt, dt) {
      return qt(tt) ? `select(${dt}, ${bt}, ${jt})` : `((${jt}) ? (${bt}) : (${dt}))`
    }

    function Pt(tt, jt, bt) {
      return qt(tt) ? `((${jt}) - (${bt}) * floor((${jt}) / (${bt})))` : `mod(${jt}, ${bt})`
    }

    function ut(tt, jt, bt) {
      return qt(tt) ? `${jt} = vec4f(${bt}, ${jt}.a);` : `${jt}.rgb = ${bt};`
    }

    function gt(tt, jt, bt) {
      return qt(tt) ? `${jt} = vec4f(${jt}.rgb * (${bt}), ${jt}.a);` : `${jt}.rgb *= ${bt};`
    }

    function Xt(tt, jt, bt) {
      return qt(tt) ? `${jt} = vec4f(${bt}, ${jt}.w);` : `${jt}.xyz = ${bt};`
    }
  },
  41674: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    class dt {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? dt.ShadersRepository : dt.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? dt.ShadersStore : dt.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? dt.IncludesShadersStore : dt.IncludesShadersStoreWGSL
      }
    }
    dt.ShadersRepository = "src/Shaders/", dt.ShadersStore = {}, dt.IncludesShadersStore = {}, dt.ShadersRepositoryWGSL = "src/ShadersWGSL/", dt.ShadersStoreWGSL = {}, dt.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);