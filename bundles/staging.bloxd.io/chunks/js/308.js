export const id = 308;
export const ids = [308];
export const modules = {
  68229: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      DEVTOOLS_SHADERS: () => cs,
      registerDevtoolsShader: () => Es
    });
    var us = Gs(44377),
      ns = Gs(41203);
    const cs = {
      devtoolsNormal: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,ns.g)(ss,"position","vec3")}\n\t\t\t${(0,ns.g)(ss,"normal","vec3")}\n\t\t\t${(0,ns.Eb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,ns.Eb)(ss,"world","mat4")}\n\t\t\t${(0,ns.Kb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,ns.Ob)(ss,`\n\t\t\t\t${(0,ns.l)(ss)} = ${(0,ns.Gb)(ss,"worldViewProjection")} * ${(0,ns.p)(ss,"vec4",(0,ns.Pb)(ss,"position"),"1.0")};\n\t\t\t\t${(0,ns.Sb)(ss,"vNormal")} = normalize((${(0,ns.Gb)(ss,"world")} * ${(0,ns.p)(ss,"vec4",(0,ns.Pb)(ss,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,ns.Kb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,ns.V)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,ns.I)(ss,"vec3","normalColor",`abs(${(0,ns.W)(ss,"vNormal")})`)}\n\t\t\t\t${(0,ns.S)(ss)} = ${(0,ns.p)(ss,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,ns.g)(ss,"position","vec3")}\n\t\t\t${(0,ns.Eb)(ss,"worldViewProjection","mat4")}\n\n\t\t\t${(0,ns.Ob)(ss,`\n\t\t\t\t${(0,ns.l)(ss)} = ${(0,ns.Gb)(ss,"worldViewProjection")} * ${(0,ns.p)(ss,"vec4",(0,ns.Pb)(ss,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,ns.V)(ss,`\n\t\t\t\t${(0,ns.S)(ss)} = ${(0,ns.p)(ss,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(ss) {
        return {
          vertex: `\n\t\t\t${(0,ns.g)(ss,"position","vec3")}\n\t\t\t${(0,ns.Eb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,ns.Eb)(ss,"world","mat4")}\n\t\t\t${(0,ns.Eb)(ss,"cameraPosition","vec3")}\n\t\t\t${(0,ns.Kb)(ss,"vDepth","float","mediump")}\n\n\t\t\t${(0,ns.Ob)(ss,`\n\t\t\t\t${(0,ns.l)(ss)} = ${(0,ns.Gb)(ss,"worldViewProjection")} * ${(0,ns.p)(ss,"vec4",(0,ns.Pb)(ss,"position"),"1.0")};\n\t\t\t\t${(0,ns.I)(ss,"vec3","worldPosition",`(${(0,ns.Gb)(ss,"world")} * ${(0,ns.p)(ss,"vec4",(0,ns.Pb)(ss,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,ns.Sb)(ss,"vDepth")} = distance(worldPosition, ${(0,ns.Gb)(ss,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,ns.Kb)(ss,"vDepth","float","mediump")}\n\t\t\t${(0,ns.Eb)(ss,"maxDepth","float")}\n\t\t\t${(0,ns.Eb)(ss,"minDepth","float")}\n\n\t\t\t${(0,ns.V)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,ns.I)(ss,"float","normalizedDepth",`clamp((${(0,ns.W)(ss,"vDepth")} - ${(0,ns.Gb)(ss,"minDepth")}) / (${(0,ns.Gb)(ss,"maxDepth")} - ${(0,ns.Gb)(ss,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,ns.I)(ss,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,ns.S)(ss)} = ${(0,ns.p)(ss,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function Es(ss, ws) {
      const {
        vertex: Gs,
        fragment: ns
      } = cs[ss](ws), Es = us.e.GetShadersStore(ws);
      Es[`${ss}VertexShader`] = Gs, Es[`${ss}FragmentShader`] = ns
    }
  },
  41203: (ss, ws, Gs) => {
    Gs.d(ws, {
      Ab: () => os,
      B: () => xs,
      Eb: () => Ms,
      F: () => Us,
      Gb: () => es,
      I: () => Zs,
      Kb: () => Qs,
      M: () => ys,
      N: () => Hs,
      O: () => cs,
      Ob: () => Cs,
      Pb: () => zs,
      S: () => Ss,
      Sb: () => Os,
      U: () => hs,
      V: () => ms,
      W: () => Is,
      Z: () => Bs,
      _: () => Ws,
      cb: () => ns,
      d: () => us,
      eb: () => Ts,
      g: () => ks,
      gb: () => Ls,
      hb: () => vs,
      j: () => Fs,
      jb: () => Ds,
      l: () => ls,
      nb: () => rs,
      p: () => bs,
      pb: () => ps,
      rb: () => Ys,
      sb: () => Vs,
      t: () => ts,
      w: () => Rs,
      wb: () => gs,
      z: () => Ps
    });
    const us = {
      GLSL: 0,
      WGSL: 1
    };

    function ns(ss) {
      return ss === us.WGSL
    }

    function cs(ss, ws, Gs) {
      return ns(ss) ? Gs : ws
    }
    const Es = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function Ks(ss, ws) {
      if (!ns(ss)) return ws;
      const Gs = Es.get(ws);
      if (!Gs) throw new Error(`No WGSL name for shader type "${ws}"`);
      return Gs
    }

    function bs(ss, ws) {
      for (var Gs = arguments.length, us = new Array(Gs > 2 ? Gs - 2 : 0), ns = 2; ns < Gs; ns++) us[ns - 2] = arguments[ns];
      return `${Ks(ss,ws)}(${us.join(", ")})`
    }

    function os(ss, ws) {
      return bs(ss, "int", ws)
    }

    function Zs(ss, ws, Gs, us, cs) {
      return ns(ss) ? `var ${Gs}: ${Ks(ss,ws)} = ${us};` : `${qs(ss,cs)}${ws} ${Gs} = ${us};`
    }

    function Us(ss, ws, Gs) {
      return ns(ss) ? `var ${Gs}: ${Ks(ss,ws)};` : `${ws} ${Gs};`
    }

    function Ps(ss, ws, Gs, us) {
      return ns(ss) ? `const ${Gs}: ${Ks(ss,ws)} = ${us};` : `const ${ws} ${Gs} = ${us};`
    }

    function xs(ss, ws, Gs, us, cs) {
      if (ns(ss)) {
        return `fn ${Gs}(${us.map((ws=>`${ws.name}: ${Ks(ss,ws.type)}`)).join(", ")}) -> ${Ks(ss,ws)} {${cs}}`
      }
      return `${ws} ${Gs}(${us.map((ss=>`${ss.type} ${ss.name}`)).join(", ")}) {${cs}}`
    }

    function qs(ss, ws) {
      return !ws || ns(ss) ? "" : `${ws} `
    }

    function ks(ss, ws, Gs, us) {
      return ns(ss) ? `attribute ${ws}: ${Ks(ss,Gs)};` : `attribute ${qs(ss,us)}${Gs} ${ws};`
    }

    function Qs(ss, ws, Gs, us) {
      return ns(ss) ? `varying ${ws}: ${Ks(ss,Gs)};` : `varying ${qs(ss,us)}${Gs} ${ws};`
    }

    function Ms(ss, ws, Gs) {
      return ns(ss) ? `uniform ${ws}: ${Ks(ss,Gs)};` : `uniform ${Gs} ${ws};`
    }

    function ls(ss) {
      return ns(ss) ? "vertexOutputs.position" : "gl_Position"
    }

    function Cs(ss, ws) {
      return ns(ss) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${ws}}` : `void main() {${ws}}`
    }

    function ms(ss, ws) {
      return ns(ss) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${ws}}` : `void main() {${ws}}`
    }

    function gs(ss, ws, Gs) {
      if (ns(ss)) {
        return [`var ${ws}Sampler: sampler;`, `var ${ws}: ${"2dArray"===Gs?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===Gs?"sampler2DArray":"sampler2D"} ${ws};`
    }

    function rs(ss, ws, Gs) {
      return ns(ss) ? `textureSample(${ws}, ${ws}Sampler, ${Gs})` : `texture2D(${ws}, ${Gs})`
    }

    function Ds(ss, ws, Gs, us, cs) {
      if (ns(ss)) {
        return `${cs?"textureSampleLevel":"textureSample"}(${ws}, ${ws}Sampler, ${Gs}, ${os(ss,`round(${us})`)}${cs?`, ${cs}`:""})`
      }
      const Es = bs(ss, "vec3", Gs, us);
      return cs ? `textureLod(${ws}, ${Es}, ${cs})` : `texture(${ws}, ${Es})`
    }

    function ys(ss) {
      return ns(ss) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function Fs(ss) {
      return ns(ss) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function zs(ss, ws) {
      return ns(ss) ? `vertexInputs.${ws}` : ws
    }

    function Os(ss, ws) {
      return ns(ss) ? `vertexOutputs.${ws}` : ws
    }

    function Is(ss, ws) {
      return ns(ss) ? `fragmentInputs.${ws}` : ws
    }

    function es(ss, ws) {
      return ns(ss) ? `uniforms.${ws}` : ws
    }

    function Bs(ss, ws, Gs) {
      return ns(ss) ? `frame.${ws}` : Gs
    }

    function Hs(ss) {
      return ns(ss) ? "scene.vEyePosition" : "vEyePosition"
    }

    function Ts(ss) {
      return ns(ss) ? "mesh.visibility" : "visibility"
    }

    function hs(ss) {
      return ns(ss) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Ss(ss) {
      return ns(ss) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function ts(ss, ws) {
      return ns(ss) ? `dpdx(${ws})` : `dFdx(${ws})`
    }

    function Rs(ss, ws) {
      return ns(ss) ? `dpdy(${ws})` : `dFdy(${ws})`
    }

    function Ws(ss, ws) {
      return ns(ss) ? `inverseSqrt(${ws})` : `inversesqrt(${ws})`
    }

    function Vs(ss, ws, Gs, us) {
      return ns(ss) ? `select(${us}, ${Gs}, ${ws})` : `((${ws}) ? (${Gs}) : (${us}))`
    }

    function Ls(ss, ws, Gs) {
      return ns(ss) ? `((${ws}) - (${Gs}) * floor((${ws}) / (${Gs})))` : `mod(${ws}, ${Gs})`
    }

    function ps(ss, ws, Gs) {
      return ns(ss) ? `${ws} = vec4f(${Gs}, ${ws}.a);` : `${ws}.rgb = ${Gs};`
    }

    function vs(ss, ws, Gs) {
      return ns(ss) ? `${ws} = vec4f(${ws}.rgb * (${Gs}), ${ws}.a);` : `${ws}.rgb *= ${Gs};`
    }

    function Ys(ss, ws, Gs) {
      return ns(ss) ? `${ws} = vec4f(${Gs}, ${ws}.w);` : `${ws}.xyz = ${Gs};`
    }
  },
  44377: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.ShadersRepository : us.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.ShadersStore : us.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.IncludesShadersStore : us.IncludesShadersStoreWGSL
      }
    }
    us.ShadersRepository = "src/Shaders/", us.ShadersStore = {}, us.IncludesShadersStore = {}, us.ShadersRepositoryWGSL = "src/ShadersWGSL/", us.ShadersStoreWGSL = {}, us.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);