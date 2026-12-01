export const id = 282;
export const ids = [282];
export const modules = {
  66014: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      DEVTOOLS_SHADERS: () => Ee,
      registerDevtoolsShader: () => Ne
    });
    var Be = Pe(42872),
      fe = Pe(39686);
    const Ee = {
      devtoolsNormal: function(ee) {
        return {
          vertex: `\n\t\t\t${(0,fe.e)(ee,"position","vec3")}\n\t\t\t${(0,fe.e)(ee,"normal","vec3")}\n\t\t\t${(0,fe.xb)(ee,"worldViewProjection","mat4")}\n\t\t\t${(0,fe.xb)(ee,"world","mat4")}\n\t\t\t${(0,fe.Ab)(ee,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fe.Eb)(ee,`\n\t\t\t\t${(0,fe.l)(ee)} = ${(0,fe.yb)(ee,"worldViewProjection")} * ${(0,fe.m)(ee,"vec4",(0,fe.Ib)(ee,"position"),"1.0")};\n\t\t\t\t${(0,fe.Kb)(ee,"vNormal")} = normalize((${(0,fe.yb)(ee,"world")} * ${(0,fe.m)(ee,"vec4",(0,fe.Ib)(ee,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,fe.Ab)(ee,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fe.P)(ee,`\n\t\t\t\t\n\t\t\t\t${(0,fe.A)(ee,"vec3","normalColor",`abs(${(0,fe.S)(ee,"vNormal")})`)}\n\t\t\t\t${(0,fe.J)(ee)} = ${(0,fe.m)(ee,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(ee) {
        return {
          vertex: `\n\t\t\t${(0,fe.e)(ee,"position","vec3")}\n\t\t\t${(0,fe.xb)(ee,"worldViewProjection","mat4")}\n\n\t\t\t${(0,fe.Eb)(ee,`\n\t\t\t\t${(0,fe.l)(ee)} = ${(0,fe.yb)(ee,"worldViewProjection")} * ${(0,fe.m)(ee,"vec4",(0,fe.Ib)(ee,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,fe.P)(ee,`\n\t\t\t\t${(0,fe.J)(ee)} = ${(0,fe.m)(ee,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(ee) {
        return {
          vertex: `\n\t\t\t${(0,fe.e)(ee,"position","vec3")}\n\t\t\t${(0,fe.xb)(ee,"worldViewProjection","mat4")}\n\t\t\t${(0,fe.xb)(ee,"world","mat4")}\n\t\t\t${(0,fe.xb)(ee,"cameraPosition","vec3")}\n\t\t\t${(0,fe.Ab)(ee,"vDepth","float","mediump")}\n\n\t\t\t${(0,fe.Eb)(ee,`\n\t\t\t\t${(0,fe.l)(ee)} = ${(0,fe.yb)(ee,"worldViewProjection")} * ${(0,fe.m)(ee,"vec4",(0,fe.Ib)(ee,"position"),"1.0")};\n\t\t\t\t${(0,fe.A)(ee,"vec3","worldPosition",`(${(0,fe.yb)(ee,"world")} * ${(0,fe.m)(ee,"vec4",(0,fe.Ib)(ee,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,fe.Kb)(ee,"vDepth")} = distance(worldPosition, ${(0,fe.yb)(ee,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,fe.Ab)(ee,"vDepth","float","mediump")}\n\t\t\t${(0,fe.xb)(ee,"maxDepth","float")}\n\t\t\t${(0,fe.xb)(ee,"minDepth","float")}\n\n\t\t\t${(0,fe.P)(ee,`\n\t\t\t\t\n\t\t\t\t${(0,fe.A)(ee,"float","normalizedDepth",`clamp((${(0,fe.S)(ee,"vDepth")} - ${(0,fe.yb)(ee,"minDepth")}) / (${(0,fe.yb)(ee,"maxDepth")} - ${(0,fe.yb)(ee,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,fe.A)(ee,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,fe.J)(ee)} = ${(0,fe.m)(ee,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function Ne(ee, Me) {
      const {
        vertex: Pe,
        fragment: fe
      } = Ee[ee](Me), Ne = Be.d.GetShadersStore(Me);
      Ne[`${ee}VertexShader`] = Pe, Ne[`${ee}FragmentShader`] = fe
    }
  },
  39686: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => Ue,
      Ab: () => Oe,
      B: () => be,
      E: () => Je,
      Eb: () => Ze,
      I: () => Ee,
      Ib: () => ne,
      J: () => Ge,
      Kb: () => Ae,
      M: () => le,
      P: () => Se,
      S: () => ae,
      U: () => we,
      W: () => Le,
      Z: () => fe,
      _: () => Xe,
      ab: () => We,
      bb: () => Te,
      cb: () => De,
      d: () => Be,
      e: () => me,
      eb: () => Ie,
      i: () => ve,
      ib: () => Ye,
      jb: () => xe,
      l: () => ue,
      m: () => Fe,
      mb: () => Ce,
      n: () => Ve,
      o: () => ye,
      q: () => ke,
      qb: () => re,
      s: () => ie,
      ub: () => ge,
      w: () => Ke,
      xb: () => Re,
      yb: () => oe
    });
    const Be = {
      GLSL: 0,
      WGSL: 1
    };

    function fe(ee) {
      return ee === Be.WGSL
    }

    function Ee(ee, Me, Pe) {
      return fe(ee) ? Pe : Me
    }
    const Ne = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function Qe(ee, Me) {
      if (!fe(ee)) return Me;
      const Pe = Ne.get(Me);
      if (!Pe) throw new Error(`No WGSL name for shader type "${Me}"`);
      return Pe
    }

    function Fe(ee, Me) {
      for (var Pe = arguments.length, Be = new Array(Pe > 2 ? Pe - 2 : 0), fe = 2; fe < Pe; fe++) Be[fe - 2] = arguments[fe];
      return `${Qe(ee,Me)}(${Be.join(", ")})`
    }

    function ge(ee, Me) {
      return Fe(ee, "int", Me)
    }

    function Ue(ee, Me, Pe, Be, Ee) {
      return fe(ee) ? `var ${Pe}: ${Qe(ee,Me)} = ${Be};` : `${de(ee,Ee)}${Me} ${Pe} = ${Be};`
    }

    function Ke(ee, Me, Pe) {
      return fe(ee) ? `var ${Pe}: ${Qe(ee,Me)};` : `${Me} ${Pe};`
    }

    function ke(ee, Me, Pe, Be) {
      return fe(ee) ? `const ${Pe}: ${Qe(ee,Me)} = ${Be};` : `const ${Me} ${Pe} = ${Be};`
    }

    function ie(ee, Me, Pe, Be, Ee) {
      if (fe(ee)) {
        return `fn ${Pe}(${Be.map((Me=>`${Me.name}: ${Qe(ee,Me.type)}`)).join(", ")}) -> ${Qe(ee,Me)} {${Ee}}`
      }
      return `${Me} ${Pe}(${Be.map((ee=>`${ee.type} ${ee.name}`)).join(", ")}) {${Ee}}`
    }

    function de(ee, Me) {
      return !Me || fe(ee) ? "" : `${Me} `
    }

    function me(ee, Me, Pe, Be) {
      return fe(ee) ? `attribute ${Me}: ${Qe(ee,Pe)};` : `attribute ${de(ee,Be)}${Pe} ${Me};`
    }

    function Oe(ee, Me, Pe, Be) {
      return fe(ee) ? `varying ${Me}: ${Qe(ee,Pe)};` : `varying ${de(ee,Be)}${Pe} ${Me};`
    }

    function Re(ee, Me, Pe) {
      return fe(ee) ? `uniform ${Me}: ${Qe(ee,Pe)};` : `uniform ${Pe} ${Me};`
    }

    function ue(ee) {
      return fe(ee) ? "vertexOutputs.position" : "gl_Position"
    }

    function Ze(ee, Me) {
      return fe(ee) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Me}}` : `void main() {${Me}}`
    }

    function Se(ee, Me) {
      return fe(ee) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Me}}` : `void main() {${Me}}`
    }

    function re(ee, Me, Pe) {
      if (fe(ee)) {
        return [`var ${Me}Sampler: sampler;`, `var ${Me}: ${"2dArray"===Pe?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===Pe?"sampler2DArray":"sampler2D"} ${Me};`
    }

    function Ie(ee, Me, Pe) {
      return fe(ee) ? `textureSample(${Me}, ${Me}Sampler, ${Pe})` : `texture2D(${Me}, ${Pe})`
    }

    function De(ee, Me, Pe, Be, Ee) {
      if (fe(ee)) {
        return `${Ee?"textureSampleLevel":"textureSample"}(${Me}, ${Me}Sampler, ${Pe}, ${ge(ee,`round(${Be})`)}${Ee?`, ${Ee}`:""})`
      }
      const Ne = Fe(ee, "vec3", Pe, Be);
      return Ee ? `textureLod(${Me}, ${Ne}, ${Ee})` : `texture(${Me}, ${Ne})`
    }

    function be(ee) {
      return fe(ee) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function ve(ee) {
      return fe(ee) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function ne(ee, Me) {
      return fe(ee) ? `vertexInputs.${Me}` : Me
    }

    function Ae(ee, Me) {
      return fe(ee) ? `vertexOutputs.${Me}` : Me
    }

    function ae(ee, Me) {
      return fe(ee) ? `fragmentInputs.${Me}` : Me
    }

    function oe(ee, Me) {
      return fe(ee) ? `uniforms.${Me}` : Me
    }

    function we(ee, Me, Pe) {
      return fe(ee) ? `frame.${Me}` : Pe
    }

    function Je(ee) {
      return fe(ee) ? "scene.vEyePosition" : "vEyePosition"
    }

    function Xe(ee) {
      return fe(ee) ? "mesh.visibility" : "visibility"
    }

    function le(ee) {
      return fe(ee) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Ge(ee) {
      return fe(ee) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function Ve(ee, Me) {
      return fe(ee) ? `dpdx(${Me})` : `dFdx(${Me})`
    }

    function ye(ee, Me) {
      return fe(ee) ? `dpdy(${Me})` : `dFdy(${Me})`
    }

    function Le(ee, Me) {
      return fe(ee) ? `inverseSqrt(${Me})` : `inversesqrt(${Me})`
    }

    function Ce(ee, Me, Pe, Be) {
      return fe(ee) ? `select(${Be}, ${Pe}, ${Me})` : `((${Me}) ? (${Pe}) : (${Be}))`
    }

    function We(ee, Me, Pe) {
      return fe(ee) ? `((${Me}) - (${Pe}) * floor((${Me}) / (${Pe})))` : `mod(${Me}, ${Pe})`
    }

    function Ye(ee, Me, Pe) {
      return fe(ee) ? `${Me} = vec4f(${Pe}, ${Me}.a);` : `${Me}.rgb = ${Pe};`
    }

    function Te(ee, Me, Pe) {
      return fe(ee) ? `${Me} = vec4f(${Me}.rgb * (${Pe}), ${Me}.a);` : `${Me}.rgb *= ${Pe};`
    }

    function xe(ee, Me, Pe) {
      return fe(ee) ? `${Me} = vec4f(${Pe}, ${Me}.w);` : `${Me}.xyz = ${Pe};`
    }
  },
  42872: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersRepository : Be.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersStore : Be.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.IncludesShadersStore : Be.IncludesShadersStoreWGSL
      }
    }
    Be.ShadersRepository = "src/Shaders/", Be.ShadersStore = {}, Be.IncludesShadersStore = {}, Be.ShadersRepositoryWGSL = "src/ShadersWGSL/", Be.ShadersStoreWGSL = {}, Be.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);