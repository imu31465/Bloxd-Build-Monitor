export const id = 302;
export const ids = [302];
export const modules = {
  67623: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      DEVTOOLS_SHADERS: () => Ux,
      registerDevtoolsShader: () => bx
    });
    var Zx = gx(43975),
      Px = gx(40791);
    const Ux = {
      devtoolsNormal: function(xx) {
        return {
          vertex: `\n\t\t\t${(0,Px.i)(xx,"position","vec3")}\n\t\t\t${(0,Px.i)(xx,"normal","vec3")}\n\t\t\t${(0,Px.Ab)(xx,"worldViewProjection","mat4")}\n\t\t\t${(0,Px.Ab)(xx,"world","mat4")}\n\t\t\t${(0,Px.Gb)(xx,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Px.Hb)(xx,`\n\t\t\t\t${(0,Px.m)(xx)} = ${(0,Px.Cb)(xx,"worldViewProjection")} * ${(0,Px.n)(xx,"vec4",(0,Px.Kb)(xx,"position"),"1.0")};\n\t\t\t\t${(0,Px.Ob)(xx,"vNormal")} = normalize((${(0,Px.Cb)(xx,"world")} * ${(0,Px.n)(xx,"vec4",(0,Px.Kb)(xx,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Px.Gb)(xx,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Px.V)(xx,`\n\t\t\t\t\n\t\t\t\t${(0,Px.A)(xx,"vec3","normalColor",`abs(${(0,Px.W)(xx,"vNormal")})`)}\n\t\t\t\t${(0,Px.O)(xx)} = ${(0,Px.n)(xx,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(xx) {
        return {
          vertex: `\n\t\t\t${(0,Px.i)(xx,"position","vec3")}\n\t\t\t${(0,Px.Ab)(xx,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Px.Hb)(xx,`\n\t\t\t\t${(0,Px.m)(xx)} = ${(0,Px.Cb)(xx,"worldViewProjection")} * ${(0,Px.n)(xx,"vec4",(0,Px.Kb)(xx,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Px.V)(xx,`\n\t\t\t\t${(0,Px.O)(xx)} = ${(0,Px.n)(xx,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(xx) {
        return {
          vertex: `\n\t\t\t${(0,Px.i)(xx,"position","vec3")}\n\t\t\t${(0,Px.Ab)(xx,"worldViewProjection","mat4")}\n\t\t\t${(0,Px.Ab)(xx,"world","mat4")}\n\t\t\t${(0,Px.Ab)(xx,"cameraPosition","vec3")}\n\t\t\t${(0,Px.Gb)(xx,"vDepth","float","mediump")}\n\n\t\t\t${(0,Px.Hb)(xx,`\n\t\t\t\t${(0,Px.m)(xx)} = ${(0,Px.Cb)(xx,"worldViewProjection")} * ${(0,Px.n)(xx,"vec4",(0,Px.Kb)(xx,"position"),"1.0")};\n\t\t\t\t${(0,Px.A)(xx,"vec3","worldPosition",`(${(0,Px.Cb)(xx,"world")} * ${(0,Px.n)(xx,"vec4",(0,Px.Kb)(xx,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,Px.Ob)(xx,"vDepth")} = distance(worldPosition, ${(0,Px.Cb)(xx,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Px.Gb)(xx,"vDepth","float","mediump")}\n\t\t\t${(0,Px.Ab)(xx,"maxDepth","float")}\n\t\t\t${(0,Px.Ab)(xx,"minDepth","float")}\n\n\t\t\t${(0,Px.V)(xx,`\n\t\t\t\t\n\t\t\t\t${(0,Px.A)(xx,"float","normalizedDepth",`clamp((${(0,Px.W)(xx,"vDepth")} - ${(0,Px.Cb)(xx,"minDepth")}) / (${(0,Px.Cb)(xx,"maxDepth")} - ${(0,Px.Cb)(xx,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,Px.A)(xx,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,Px.O)(xx)} = ${(0,Px.n)(xx,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function bx(xx, px) {
      const {
        vertex: gx,
        fragment: Px
      } = Ux[xx](px), bx = Zx.e.GetShadersStore(px);
      bx[`${xx}VertexShader`] = gx, bx[`${xx}FragmentShader`] = Px
    }
  },
  40791: (xx, px, gx) => {
    gx.d(px, {
      $: () => Wx,
      A: () => kx,
      Ab: () => cx,
      Cb: () => Bx,
      E: () => ox,
      Gb: () => Ix,
      Hb: () => dx,
      I: () => Xx,
      K: () => Ux,
      Kb: () => Tx,
      O: () => Jx,
      Ob: () => Cx,
      R: () => Dx,
      V: () => Yx,
      W: () => Hx,
      _: () => ex,
      bb: () => Px,
      cb: () => yx,
      e: () => Zx,
      eb: () => Ox,
      fb: () => Mx,
      i: () => lx,
      ib: () => nx,
      j: () => Lx,
      lb: () => hx,
      m: () => vx,
      n: () => fx,
      pb: () => Vx,
      q: () => Qx,
      qb: () => Gx,
      s: () => Kx,
      t: () => ax,
      tb: () => tx,
      v: () => wx,
      wb: () => qx,
      x: () => sx,
      xb: () => zx
    });
    const Zx = {
      GLSL: 0,
      WGSL: 1
    };

    function Px(xx) {
      return xx === Zx.WGSL
    }

    function Ux(xx, px, gx) {
      return Px(xx) ? gx : px
    }
    const bx = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function Fx(xx, px) {
      if (!Px(xx)) return px;
      const gx = bx.get(px);
      if (!gx) throw new Error(`No WGSL name for shader type "${px}"`);
      return gx
    }

    function fx(xx, px) {
      for (var gx = arguments.length, Zx = new Array(gx > 2 ? gx - 2 : 0), Px = 2; Px < gx; Px++) Zx[Px - 2] = arguments[Px];
      return `${Fx(xx,px)}(${Zx.join(", ")})`
    }

    function zx(xx, px) {
      return fx(xx, "int", px)
    }

    function kx(xx, px, gx, Zx, Ux) {
      return Px(xx) ? `var ${gx}: ${Fx(xx,px)} = ${Zx};` : `${Nx(xx,Ux)}${px} ${gx} = ${Zx};`
    }

    function sx(xx, px, gx) {
      return Px(xx) ? `var ${gx}: ${Fx(xx,px)};` : `${px} ${gx};`
    }

    function ax(xx, px, gx, Zx) {
      return Px(xx) ? `const ${gx}: ${Fx(xx,px)} = ${Zx};` : `const ${px} ${gx} = ${Zx};`
    }

    function wx(xx, px, gx, Zx, Ux) {
      if (Px(xx)) {
        return `fn ${gx}(${Zx.map((px=>`${px.name}: ${Fx(xx,px.type)}`)).join(", ")}) -> ${Fx(xx,px)} {${Ux}}`
      }
      return `${px} ${gx}(${Zx.map((xx=>`${xx.type} ${xx.name}`)).join(", ")}) {${Ux}}`
    }

    function Nx(xx, px) {
      return !px || Px(xx) ? "" : `${px} `
    }

    function lx(xx, px, gx, Zx) {
      return Px(xx) ? `attribute ${px}: ${Fx(xx,gx)};` : `attribute ${Nx(xx,Zx)}${gx} ${px};`
    }

    function Ix(xx, px, gx, Zx) {
      return Px(xx) ? `varying ${px}: ${Fx(xx,gx)};` : `varying ${Nx(xx,Zx)}${gx} ${px};`
    }

    function cx(xx, px, gx) {
      return Px(xx) ? `uniform ${px}: ${Fx(xx,gx)};` : `uniform ${gx} ${px};`
    }

    function vx(xx) {
      return Px(xx) ? "vertexOutputs.position" : "gl_Position"
    }

    function dx(xx, px) {
      return Px(xx) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${px}}` : `void main() {${px}}`
    }

    function Yx(xx, px) {
      return Px(xx) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${px}}` : `void main() {${px}}`
    }

    function qx(xx, px, gx) {
      if (Px(xx)) {
        return [`var ${px}Sampler: sampler;`, `var ${px}: ${"2dArray"===gx?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===gx?"sampler2DArray":"sampler2D"} ${px};`
    }

    function hx(xx, px, gx) {
      return Px(xx) ? `textureSample(${px}, ${px}Sampler, ${gx})` : `texture2D(${px}, ${gx})`
    }

    function nx(xx, px, gx, Zx, Ux) {
      if (Px(xx)) {
        return `${Ux?"textureSampleLevel":"textureSample"}(${px}, ${px}Sampler, ${gx}, ${zx(xx,`round(${Zx})`)}${Ux?`, ${Ux}`:""})`
      }
      const bx = fx(xx, "vec3", gx, Zx);
      return Ux ? `textureLod(${px}, ${bx}, ${Ux})` : `texture(${px}, ${bx})`
    }

    function ox(xx) {
      return Px(xx) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function Lx(xx) {
      return Px(xx) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function Tx(xx, px) {
      return Px(xx) ? `vertexInputs.${px}` : px
    }

    function Cx(xx, px) {
      return Px(xx) ? `vertexOutputs.${px}` : px
    }

    function Hx(xx, px) {
      return Px(xx) ? `fragmentInputs.${px}` : px
    }

    function Bx(xx, px) {
      return Px(xx) ? `uniforms.${px}` : px
    }

    function ex(xx, px, gx) {
      return Px(xx) ? `frame.${px}` : gx
    }

    function Xx(xx) {
      return Px(xx) ? "scene.vEyePosition" : "vEyePosition"
    }

    function yx(xx) {
      return Px(xx) ? "mesh.visibility" : "visibility"
    }

    function Dx(xx) {
      return Px(xx) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function Jx(xx) {
      return Px(xx) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function Qx(xx, px) {
      return Px(xx) ? `dpdx(${px})` : `dFdx(${px})`
    }

    function Kx(xx, px) {
      return Px(xx) ? `dpdy(${px})` : `dFdy(${px})`
    }

    function Wx(xx, px) {
      return Px(xx) ? `inverseSqrt(${px})` : `inversesqrt(${px})`
    }

    function tx(xx, px, gx, Zx) {
      return Px(xx) ? `select(${Zx}, ${gx}, ${px})` : `((${px}) ? (${gx}) : (${Zx}))`
    }

    function Ox(xx, px, gx) {
      return Px(xx) ? `((${px}) - (${gx}) * floor((${px}) / (${gx})))` : `mod(${px}, ${gx})`
    }

    function Vx(xx, px, gx) {
      return Px(xx) ? `${px} = vec4f(${gx}, ${px}.a);` : `${px}.rgb = ${gx};`
    }

    function Mx(xx, px, gx) {
      return Px(xx) ? `${px} = vec4f(${px}.rgb * (${gx}), ${px}.a);` : `${px}.rgb *= ${gx};`
    }

    function Gx(xx, px, gx) {
      return Px(xx) ? `${px} = vec4f(${gx}, ${px}.w);` : `${px}.xyz = ${gx};`
    }
  },
  43975: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    class Zx {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.ShadersRepository : Zx.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.ShadersStore : Zx.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.IncludesShadersStore : Zx.IncludesShadersStoreWGSL
      }
    }
    Zx.ShadersRepository = "src/Shaders/", Zx.ShadersStore = {}, Zx.IncludesShadersStore = {}, Zx.ShadersRepositoryWGSL = "src/ShadersWGSL/", Zx.ShadersStoreWGSL = {}, Zx.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);