export const id = 303;
export const ids = [303];
export const modules = {
  68165: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      DEVTOOLS_SHADERS: () => ae,
      registerDevtoolsShader: () => Re
    });
    var le = je(44284),
      Me = je(41069);
    const ae = {
      devtoolsNormal: function(ee) {
        return {
          vertex: `\n\t\t\t${(0,Me.e)(ee,"position","vec3")}\n\t\t\t${(0,Me.e)(ee,"normal","vec3")}\n\t\t\t${(0,Me.nb)(ee,"worldViewProjection","mat4")}\n\t\t\t${(0,Me.nb)(ee,"world","mat4")}\n\t\t\t${(0,Me.rb)(ee,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Me.ub)(ee,`\n\t\t\t\t${(0,Me.j)(ee)} = ${(0,Me.pb)(ee,"worldViewProjection")} * ${(0,Me.k)(ee,"vec4",(0,Me.vb)(ee,"position"),"1.0")};\n\t\t\t\t${(0,Me.zb)(ee,"vNormal")} = normalize((${(0,Me.pb)(ee,"world")} * ${(0,Me.k)(ee,"vec4",(0,Me.vb)(ee,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Me.rb)(ee,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Me.I)(ee,`\n\t\t\t\t\n\t\t\t\t${(0,Me.w)(ee,"vec3","normalColor",`abs(${(0,Me.J)(ee,"vNormal")})`)}\n\t\t\t\t${(0,Me.C)(ee)} = ${(0,Me.k)(ee,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(ee) {
        return {
          vertex: `\n\t\t\t${(0,Me.e)(ee,"position","vec3")}\n\t\t\t${(0,Me.nb)(ee,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Me.ub)(ee,`\n\t\t\t\t${(0,Me.j)(ee)} = ${(0,Me.pb)(ee,"worldViewProjection")} * ${(0,Me.k)(ee,"vec4",(0,Me.vb)(ee,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Me.I)(ee,`\n\t\t\t\t${(0,Me.C)(ee)} = ${(0,Me.k)(ee,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(ee) {
        return {
          vertex: `\n\t\t\t${(0,Me.e)(ee,"position","vec3")}\n\t\t\t${(0,Me.nb)(ee,"worldViewProjection","mat4")}\n\t\t\t${(0,Me.nb)(ee,"world","mat4")}\n\t\t\t${(0,Me.nb)(ee,"cameraPosition","vec3")}\n\t\t\t${(0,Me.rb)(ee,"vDepth","float","mediump")}\n\n\t\t\t${(0,Me.ub)(ee,`\n\t\t\t\t${(0,Me.j)(ee)} = ${(0,Me.pb)(ee,"worldViewProjection")} * ${(0,Me.k)(ee,"vec4",(0,Me.vb)(ee,"position"),"1.0")};\n\t\t\t\t${(0,Me.w)(ee,"vec3","worldPosition",`(${(0,Me.pb)(ee,"world")} * ${(0,Me.k)(ee,"vec4",(0,Me.vb)(ee,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,Me.zb)(ee,"vDepth")} = distance(worldPosition, ${(0,Me.pb)(ee,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Me.rb)(ee,"vDepth","float","mediump")}\n\t\t\t${(0,Me.nb)(ee,"maxDepth","float")}\n\t\t\t${(0,Me.nb)(ee,"minDepth","float")}\n\n\t\t\t${(0,Me.I)(ee,`\n\t\t\t\t\n\t\t\t\t${(0,Me.w)(ee,"float","normalizedDepth",`clamp((${(0,Me.J)(ee,"vDepth")} - ${(0,Me.pb)(ee,"minDepth")}) / (${(0,Me.pb)(ee,"maxDepth")} - ${(0,Me.pb)(ee,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,Me.w)(ee,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,Me.C)(ee)} = ${(0,Me.k)(ee,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function Re(ee, Qe) {
      const {
        vertex: je,
        fragment: Me
      } = ae[ee](Qe), Re = le.d.GetShadersStore(Qe);
      Re[`${ee}VertexShader`] = je, Re[`${ee}FragmentShader`] = Me
    }
  },
  41069: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => ae,
      C: () => Je,
      G: () => qe,
      I: () => ce,
      J: () => Be,
      M: () => Le,
      P: () => ye,
      T: () => Me,
      V: () => Ue,
      Z: () => He,
      _: () => be,
      ab: () => he,
      c: () => le,
      db: () => Se,
      e: () => fe,
      g: () => Fe,
      gb: () => se,
      ib: () => de,
      j: () => me,
      jb: () => Ie,
      k: () => Ye,
      kb: () => ve,
      l: () => We,
      lb: () => re,
      nb: () => Pe,
      o: () => Ce,
      pb: () => ze,
      r: () => ie,
      rb: () => Ne,
      s: () => Ae,
      u: () => Ke,
      ub: () => pe,
      vb: () => ge,
      w: () => oe,
      x: () => Ge,
      y: () => Te,
      zb: () => te
    });
    const le = {
      GLSL: 0,
      WGSL: 1
    };

    function Me(ee) {
      return ee === le.WGSL
    }

    function ae(ee, Qe, je) {
      return Me(ee) ? je : Qe
    }
    const Re = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function ne(ee, Qe) {
      if (!Me(ee)) return Qe;
      const je = Re.get(Qe);
      if (!je) throw new Error(`No WGSL name for shader type "${Qe}"`);
      return je
    }

    function Ye(ee, Qe) {
      for (var je = arguments.length, le = new Array(je > 2 ? je - 2 : 0), Me = 2; Me < je; Me++) le[Me - 2] = arguments[Me];
      return `${ne(ee,Qe)}(${le.join(", ")})`
    }

    function re(ee, Qe) {
      return Ye(ee, "int", Qe)
    }

    function oe(ee, Qe, je, le, ae) {
      return Me(ee) ? `var ${je}: ${ne(ee,Qe)} = ${le};` : `${we(ee,ae)}${Qe} ${je} = ${le};`
    }

    function Ke(ee, Qe, je) {
      return Me(ee) ? `var ${je}: ${ne(ee,Qe)};` : `${Qe} ${je};`
    }

    function ie(ee, Qe, je, le) {
      return Me(ee) ? `const ${je}: ${ne(ee,Qe)} = ${le};` : `const ${Qe} ${je} = ${le};`
    }

    function Ae(ee, Qe, je, le, ae) {
      if (Me(ee)) {
        return `fn ${je}(${le.map((Qe=>`${Qe.name}: ${ne(ee,Qe.type)}`)).join(", ")}) -> ${ne(ee,Qe)} {${ae}}`
      }
      return `${Qe} ${je}(${le.map((ee=>`${ee.type} ${ee.name}`)).join(", ")}) {${ae}}`
    }

    function we(ee, Qe) {
      return !Qe || Me(ee) ? "" : `${Qe} `
    }

    function fe(ee, Qe, je, le) {
      return Me(ee) ? `attribute ${Qe}: ${ne(ee,je)};` : `attribute ${we(ee,le)}${je} ${Qe};`
    }

    function Ne(ee, Qe, je, le) {
      return Me(ee) ? `varying ${Qe}: ${ne(ee,je)};` : `varying ${we(ee,le)}${je} ${Qe};`
    }

    function Pe(ee, Qe, je) {
      return Me(ee) ? `uniform ${Qe}: ${ne(ee,je)};` : `uniform ${je} ${Qe};`
    }

    function me(ee) {
      return Me(ee) ? "vertexOutputs.position" : "gl_Position"
    }

    function pe(ee, Qe) {
      return Me(ee) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Qe}}` : `void main() {${Qe}}`
    }

    function ce(ee, Qe) {
      return Me(ee) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Qe}}` : `void main() {${Qe}}`
    }

    function ve(ee, Qe, je) {
      if (Me(ee)) {
        return [`var ${Qe}Sampler: sampler;`, `var ${Qe}: ${"2dArray"===je?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===je?"sampler2DArray":"sampler2D"} ${Qe};`
    }

    function Se(ee, Qe, je) {
      return Me(ee) ? `textureSample(${Qe}, ${Qe}Sampler, ${je})` : `texture2D(${Qe}, ${je})`
    }

    function he(ee, Qe, je, le, ae) {
      if (Me(ee)) {
        return `${ae?"textureSampleLevel":"textureSample"}(${Qe}, ${Qe}Sampler, ${je}, ${re(ee,`round(${le})`)}${ae?`, ${ae}`:""})`
      }
      const Re = Ye(ee, "vec3", je, le);
      return ae ? `textureLod(${Qe}, ${Re}, ${ae})` : `texture(${Qe}, ${Re})`
    }

    function Ge(ee) {
      return Me(ee) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function Fe(ee) {
      return Me(ee) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function ge(ee, Qe) {
      return Me(ee) ? `vertexInputs.${Qe}` : Qe
    }

    function te(ee, Qe) {
      return Me(ee) ? `vertexOutputs.${Qe}` : Qe
    }

    function Be(ee, Qe) {
      return Me(ee) ? `fragmentInputs.${Qe}` : Qe
    }

    function ze(ee, Qe) {
      return Me(ee) ? `uniforms.${Qe}` : Qe
    }

    function Le(ee, Qe, je) {
      return Me(ee) ? `frame.${Qe}` : je
    }

    function Te(ee) {
      return Me(ee) ? "scene.vEyePosition" : "vEyePosition"
    }

    function Ue(ee) {
      return Me(ee) ? "mesh.visibility" : "visibility"
    }

    function qe(ee) {
      return Me(ee) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Je(ee) {
      return Me(ee) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function We(ee, Qe) {
      return Me(ee) ? `dpdx(${Qe})` : `dFdx(${Qe})`
    }

    function Ce(ee, Qe) {
      return Me(ee) ? `dpdy(${Qe})` : `dFdy(${Qe})`
    }

    function ye(ee, Qe) {
      return Me(ee) ? `inverseSqrt(${Qe})` : `inversesqrt(${Qe})`
    }

    function Ie(ee, Qe, je, le) {
      return Me(ee) ? `select(${le}, ${je}, ${Qe})` : `((${Qe}) ? (${je}) : (${le}))`
    }

    function He(ee, Qe, je) {
      return Me(ee) ? `((${Qe}) - (${je}) * floor((${Qe}) / (${je})))` : `mod(${Qe}, ${je})`
    }

    function se(ee, Qe, je) {
      return Me(ee) ? `${Qe} = vec4f(${je}, ${Qe}.a);` : `${Qe}.rgb = ${je};`
    }

    function be(ee, Qe, je) {
      return Me(ee) ? `${Qe} = vec4f(${Qe}.rgb * (${je}), ${Qe}.a);` : `${Qe}.rgb *= ${je};`
    }

    function de(ee, Qe, je) {
      return Me(ee) ? `${Qe} = vec4f(${je}, ${Qe}.w);` : `${Qe}.xyz = ${je};`
    }
  },
  44284: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersRepository : le.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersStore : le.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.IncludesShadersStore : le.IncludesShadersStoreWGSL
      }
    }
    le.ShadersRepository = "src/Shaders/", le.ShadersStore = {}, le.IncludesShadersStore = {}, le.ShadersRepositoryWGSL = "src/ShadersWGSL/", le.ShadersStoreWGSL = {}, le.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);