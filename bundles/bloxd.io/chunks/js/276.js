export const id = 276;
export const ids = [276];
export const modules = {
  65480: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      DEVTOOLS_SHADERS: () => hx,
      registerDevtoolsShader: () => cx
    });
    var rx = Ox(42569),
      Kx = Ox(39576);
    const hx = {
      devtoolsNormal: function(xx) {
        return {
          vertex: `\n\t\t\t${(0,Kx.d)(xx,"position","vec3")}\n\t\t\t${(0,Kx.d)(xx,"normal","vec3")}\n\t\t\t${(0,Kx.wb)(xx,"worldViewProjection","mat4")}\n\t\t\t${(0,Kx.wb)(xx,"world","mat4")}\n\t\t\t${(0,Kx.Bb)(xx,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Kx.Db)(xx,`\n\t\t\t\t${(0,Kx.j)(xx)} = ${(0,Kx.Ab)(xx,"worldViewProjection")} * ${(0,Kx.l)(xx,"vec4",(0,Kx.Gb)(xx,"position"),"1.0")};\n\t\t\t\t${(0,Kx.Ib)(xx,"vNormal")} = normalize((${(0,Kx.Ab)(xx,"world")} * ${(0,Kx.l)(xx,"vec4",(0,Kx.Gb)(xx,"normal"),"0.0")}).xyz);\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Kx.Bb)(xx,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Kx.S)(xx,`\n\t\t\t\t\n\t\t\t\t${(0,Kx.C)(xx,"vec3","normalColor",`abs(${(0,Kx.W)(xx,"vNormal")})`)}\n\t\t\t\t${(0,Kx.N)(xx)} = ${(0,Kx.l)(xx,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsWhite: function(xx) {
        return {
          vertex: `\n\t\t\t${(0,Kx.d)(xx,"position","vec3")}\n\t\t\t${(0,Kx.wb)(xx,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Kx.Db)(xx,`\n\t\t\t\t${(0,Kx.j)(xx)} = ${(0,Kx.Ab)(xx,"worldViewProjection")} * ${(0,Kx.l)(xx,"vec4",(0,Kx.Gb)(xx,"position"),"1.0")};\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Kx.S)(xx,`\n\t\t\t\t${(0,Kx.N)(xx)} = ${(0,Kx.l)(xx,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
        }
      },
      devtoolsDepth: function(xx) {
        return {
          vertex: `\n\t\t\t${(0,Kx.d)(xx,"position","vec3")}\n\t\t\t${(0,Kx.wb)(xx,"worldViewProjection","mat4")}\n\t\t\t${(0,Kx.wb)(xx,"world","mat4")}\n\t\t\t${(0,Kx.wb)(xx,"cameraPosition","vec3")}\n\t\t\t${(0,Kx.Bb)(xx,"vDepth","float","mediump")}\n\n\t\t\t${(0,Kx.Db)(xx,`\n\t\t\t\t${(0,Kx.j)(xx)} = ${(0,Kx.Ab)(xx,"worldViewProjection")} * ${(0,Kx.l)(xx,"vec4",(0,Kx.Gb)(xx,"position"),"1.0")};\n\t\t\t\t${(0,Kx.C)(xx,"vec3","worldPosition",`(${(0,Kx.Ab)(xx,"world")} * ${(0,Kx.l)(xx,"vec4",(0,Kx.Gb)(xx,"position"),"1.0")}).xyz`)}\n\t\t\t\t${(0,Kx.Ib)(xx,"vDepth")} = distance(worldPosition, ${(0,Kx.Ab)(xx,"cameraPosition")});\n\t\t\t`)}\n\t\t`,
          fragment: `\n\t\t\t${(0,Kx.Bb)(xx,"vDepth","float","mediump")}\n\t\t\t${(0,Kx.wb)(xx,"maxDepth","float")}\n\t\t\t${(0,Kx.wb)(xx,"minDepth","float")}\n\n\t\t\t${(0,Kx.S)(xx,`\n\t\t\t\t\n\t\t\t\t${(0,Kx.C)(xx,"float","normalizedDepth",`clamp((${(0,Kx.W)(xx,"vDepth")} - ${(0,Kx.Ab)(xx,"minDepth")}) / (${(0,Kx.Ab)(xx,"maxDepth")} - ${(0,Kx.Ab)(xx,"minDepth")}), 0.0, 1.0)`)}\n\t\t\t\t${(0,Kx.C)(xx,"float","gray","1.0 - normalizedDepth")}\n\t\t\t\t${(0,Kx.N)(xx)} = ${(0,Kx.l)(xx,"vec4","gray","gray","gray","1.0")};\n\t\t\t`)}\n\t\t`
        }
      }
    };

    function cx(xx, Hx) {
      const {
        vertex: Ox,
        fragment: Kx
      } = hx[xx](Hx), cx = rx.d.GetShadersStore(Hx);
      cx[`${xx}VertexShader`] = Ox, cx[`${xx}FragmentShader`] = Kx
    }
  },
  39576: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      Ab: () => bx,
      Bb: () => Nx,
      C: () => Dx,
      D: () => Yx,
      Db: () => Tx,
      Gb: () => ux,
      H: () => Qx,
      Ib: () => dx,
      K: () => hx,
      N: () => nx,
      O: () => sx,
      S: () => ax,
      W: () => Gx,
      Y: () => Mx,
      Z: () => px,
      ab: () => Kx,
      b: () => rx,
      d: () => jx,
      eb: () => mx,
      f: () => Fx,
      gb: () => Rx,
      hb: () => qx,
      ib: () => Wx,
      j: () => fx,
      l: () => tx,
      lb: () => zx,
      mb: () => Ux,
      nb: () => Lx,
      p: () => lx,
      pb: () => Ex,
      q: () => ex,
      sb: () => Px,
      tb: () => Sx,
      u: () => ix,
      v: () => Xx,
      wb: () => Ax,
      y: () => ox
    });
    const rx = {
      GLSL: 0,
      WGSL: 1
    };

    function Kx(xx) {
      return xx === rx.WGSL
    }

    function hx(xx, Hx, Ox) {
      return Kx(xx) ? Ox : Hx
    }
    const cx = new Map([
      ["int", "i32"],
      ["float", "f32"],
      ["vec2", "vec2f"],
      ["vec3", "vec3f"],
      ["vec4", "vec4f"],
      ["mat2", "mat2x2f"],
      ["mat3", "mat3x3f"],
      ["mat4", "mat4x4f"]
    ]);

    function Jx(xx, Hx) {
      if (!Kx(xx)) return Hx;
      const Ox = cx.get(Hx);
      if (!Ox) throw new Error(`No WGSL name for shader type "${Hx}"`);
      return Ox
    }

    function tx(xx, Hx) {
      for (var Ox = arguments.length, rx = new Array(Ox > 2 ? Ox - 2 : 0), Kx = 2; Kx < Ox; Kx++) rx[Kx - 2] = arguments[Kx];
      return `${Jx(xx,Hx)}(${rx.join(", ")})`
    }

    function Sx(xx, Hx) {
      return tx(xx, "int", Hx)
    }

    function Dx(xx, Hx, Ox, rx, hx) {
      return Kx(xx) ? `var ${Ox}: ${Jx(xx,Hx)} = ${rx};` : `${Ix(xx,hx)}${Hx} ${Ox} = ${rx};`
    }

    function ox(xx, Hx, Ox) {
      return Kx(xx) ? `var ${Ox}: ${Jx(xx,Hx)};` : `${Hx} ${Ox};`
    }

    function ix(xx, Hx, Ox, rx) {
      return Kx(xx) ? `const ${Ox}: ${Jx(xx,Hx)} = ${rx};` : `const ${Hx} ${Ox} = ${rx};`
    }

    function Xx(xx, Hx, Ox, rx, hx) {
      if (Kx(xx)) {
        return `fn ${Ox}(${rx.map((Hx=>`${Hx.name}: ${Jx(xx,Hx.type)}`)).join(", ")}) -> ${Jx(xx,Hx)} {${hx}}`
      }
      return `${Hx} ${Ox}(${rx.map((xx=>`${xx.type} ${xx.name}`)).join(", ")}) {${hx}}`
    }

    function Ix(xx, Hx) {
      return !Hx || Kx(xx) ? "" : `${Hx} `
    }

    function jx(xx, Hx, Ox, rx) {
      return Kx(xx) ? `attribute ${Hx}: ${Jx(xx,Ox)};` : `attribute ${Ix(xx,rx)}${Ox} ${Hx};`
    }

    function Nx(xx, Hx, Ox, rx) {
      return Kx(xx) ? `varying ${Hx}: ${Jx(xx,Ox)};` : `varying ${Ix(xx,rx)}${Ox} ${Hx};`
    }

    function Ax(xx, Hx, Ox) {
      return Kx(xx) ? `uniform ${Hx}: ${Jx(xx,Ox)};` : `uniform ${Ox} ${Hx};`
    }

    function fx(xx) {
      return Kx(xx) ? "vertexOutputs.position" : "gl_Position"
    }

    function Tx(xx, Hx) {
      return Kx(xx) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Hx}}` : `void main() {${Hx}}`
    }

    function ax(xx, Hx) {
      return Kx(xx) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Hx}}` : `void main() {${Hx}}`
    }

    function Px(xx, Hx, Ox) {
      if (Kx(xx)) {
        return [`var ${Hx}Sampler: sampler;`, `var ${Hx}: ${"2dArray"===Ox?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
      }
      return `uniform highp ${"2dArray"===Ox?"sampler2DArray":"sampler2D"} ${Hx};`
    }

    function zx(xx, Hx, Ox) {
      return Kx(xx) ? `textureSample(${Hx}, ${Hx}Sampler, ${Ox})` : `texture2D(${Hx}, ${Ox})`
    }

    function Wx(xx, Hx, Ox, rx, hx) {
      if (Kx(xx)) {
        return `${hx?"textureSampleLevel":"textureSample"}(${Hx}, ${Hx}Sampler, ${Ox}, ${Sx(xx,`round(${rx})`)}${hx?`, ${hx}`:""})`
      }
      const cx = tx(xx, "vec3", Ox, rx);
      return hx ? `textureLod(${Hx}, ${cx}, ${hx})` : `texture(${Hx}, ${cx})`
    }

    function Yx(xx) {
      return Kx(xx) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
    }

    function Fx(xx) {
      return Kx(xx) ? {
        "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
      } : {
        "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
      }
    }

    function ux(xx, Hx) {
      return Kx(xx) ? `vertexInputs.${Hx}` : Hx
    }

    function dx(xx, Hx) {
      return Kx(xx) ? `vertexOutputs.${Hx}` : Hx
    }

    function Gx(xx, Hx) {
      return Kx(xx) ? `fragmentInputs.${Hx}` : Hx
    }

    function bx(xx, Hx) {
      return Kx(xx) ? `uniforms.${Hx}` : Hx
    }

    function Mx(xx, Hx, Ox) {
      return Kx(xx) ? `frame.${Hx}` : Ox
    }

    function Qx(xx) {
      return Kx(xx) ? "scene.vEyePosition" : "vEyePosition"
    }

    function mx(xx) {
      return Kx(xx) ? "mesh.visibility" : "visibility"
    }

    function sx(xx) {
      return Kx(xx) ? "fragmentInputs.position" : "gl_FragCoord"
    }

    function nx(xx) {
      return Kx(xx) ? "fragmentOutputs.color" : "gl_FragColor"
    }

    function lx(xx, Hx) {
      return Kx(xx) ? `dpdx(${Hx})` : `dFdx(${Hx})`
    }

    function ex(xx, Hx) {
      return Kx(xx) ? `dpdy(${Hx})` : `dFdy(${Hx})`
    }

    function px(xx, Hx) {
      return Kx(xx) ? `inverseSqrt(${Hx})` : `inversesqrt(${Hx})`
    }

    function Ex(xx, Hx, Ox, rx) {
      return Kx(xx) ? `select(${rx}, ${Ox}, ${Hx})` : `((${Hx}) ? (${Ox}) : (${rx}))`
    }

    function Rx(xx, Hx, Ox) {
      return Kx(xx) ? `((${Hx}) - (${Ox}) * floor((${Hx}) / (${Ox})))` : `mod(${Hx}, ${Ox})`
    }

    function Ux(xx, Hx, Ox) {
      return Kx(xx) ? `${Hx} = vec4f(${Ox}, ${Hx}.a);` : `${Hx}.rgb = ${Ox};`
    }

    function qx(xx, Hx, Ox) {
      return Kx(xx) ? `${Hx} = vec4f(${Hx}.rgb * (${Ox}), ${Hx}.a);` : `${Hx}.rgb *= ${Ox};`
    }

    function Lx(xx, Hx, Ox) {
      return Kx(xx) ? `${Hx} = vec4f(${Ox}, ${Hx}.w);` : `${Hx}.xyz = ${Ox};`
    }
  },
  42569: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.ShadersRepository : rx.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.ShadersStore : rx.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.IncludesShadersStore : rx.IncludesShadersStoreWGSL
      }
    }
    rx.ShadersRepository = "src/Shaders/", rx.ShadersStore = {}, rx.IncludesShadersStore = {}, rx.ShadersRepositoryWGSL = "src/ShadersWGSL/", rx.ShadersStoreWGSL = {}, rx.IncludesShadersStoreWGSL = {}
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);