export const id = 158;
export const ids = [158];
export const modules = {
  36718: (xx, px, gx) => {
    gx.d(px, {
      startHarnessShaderPack: () => sx
    });
    var Zx = gx(8645),
      Px = gx(4897),
      Ux = gx(8713),
      bx = gx(8695),
      Fx = gx(4890),
      fx = gx(4873),
      zx = gx(4916),
      kx = gx(8715);
    async function sx(xx, px) {
      const {
        stored: gx,
        info: sx
      } = await async function(xx, px) {
        const gx = await async function(xx) {
          const px = await fetch(xx);
          if (!px.ok) throw new Error(`Couldn't fetch the shader pack at ${xx}: HTTP ${px.status}`);
          const gx = await px.json();
          if (!(0, Zx.n)(gx)) throw new Error(`The shader pack at ${xx} isn't a shader pack listing source`);
          return gx
        }(xx);
        if (!(0, Fx.l)(gx.apiVersion)) throw new Error(`The pack is for shader pack API version ${gx.apiVersion}; this build runs version ${Fx.e}`);
        const fx = {
            manifest: {
              apiVersion: gx.apiVersion,
              name: gx.name,
              author: gx.author,
              description: null,
              keepCircleShadows: !0 === gx.keepCircleShadows
            },
            files: gx.files,
            validation: null
          },
          sx = {
            url: xx,
            name: gx.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          ax = (0, Px.s)(gx.files);
        if ("string" === typeof ax) return sx.errors = [{
          file: null,
          line: 0,
          message: ax
        }], {
          stored: fx,
          info: sx
        };
        const wx = await (0, bx.loadPageShaderPackCompiler)();
        if (!wx) throw new Error("The shader pack compiler couldn't load");
        const Nx = await (0, kx.g)(wx, ax, !1);
        if (!Nx) throw new Error("No WebGPU device could validate the shader pack");
        if (sx.errors = [...Nx.errors], Nx.ok) {
          const xx = wx.oV(ax, (0, zx.shaderPackTextures)());
          sx.features = (0, Px.q)(xx), sx.runsInMode = (0, Ux.r)(xx.variants, px)
        }
        return {
          stored: {
            ...fx,
            validation: Nx
          },
          info: sx
        }
      }(xx, px), [ax] = sx.errors;
      if (ax) {
        const xx = null === ax.file ? "" : `${ax.file}:${ax.line}: `,
          px = sx.errors.length > 1 ? ` (${sx.errors.length-1} more)` : "";
        return {
          info: sx,
          problem: `The shader pack doesn't compile: ${xx}${ax.message}${px}`
        }
      }
      return sx.runsInMode ? ((0, fx.setHarnessUrlShaderPack)(gx, px), {
        info: sx,
        problem: null
      }) : {
        info: sx,
        problem: `The shader pack runs nothing in ${px} mode`
      }
    }
  },
  8645: (xx, px, gx) => {
    gx.d(px, {
      A: () => Ux,
      E: () => Fx,
      F: () => bx,
      G: () => Zx,
      K: () => ax,
      M: () => kx,
      Q: () => qx,
      U: () => sx,
      Y: () => zx,
      e: () => lx,
      i: () => cx,
      j: () => Ix,
      n: () => wx,
      o: () => Yx,
      q: () => Nx,
      s: () => nx,
      u: () => fx,
      w: () => Px,
      x: () => hx
    });
    const Zx = ["forest", "desert", "water", "night", "cave"];
    const Px = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      Ux = ["popular", "updated", "newest"],
      bx = 3,
      Fx = 32,
      fx = 300;

    function zx(xx, px) {
      return xx.slice(0, px).replace(/[\uD800-\uDBFF]$/, "")
    }
    const kx = 64,
      sx = 512,
      ax = 18e5;

    function wx(xx) {
      const px = xx,
        gx = null === px || void 0 === px ? void 0 : px.files;
      return "number" === typeof(null === px || void 0 === px ? void 0 : px.apiVersion) && "string" === typeof px.name && (null === px.author || "string" === typeof px.author) && (void 0 === px.keepCircleShadows || "boolean" === typeof px.keepCircleShadows) && "object" === typeof gx && null !== gx && Object.values(gx).every((xx => "string" === typeof xx))
    }

    function Nx(xx, px) {
      return {
        apiVersion: px.apiVersion,
        name: xx.name,
        author: xx.ownerName,
        description: xx.description || null,
        keepCircleShadows: !0 === px.keepCircleShadows
      }
    }
    const lx = "Bloxdhub",
      Ix = "https://bloxdhub.com/shaders";

    function cx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const vx = "Screenshot generation failed.",
      dx = "Its screenshots couldn't be generated:";

    function Yx(xx) {
      var px;
      return xx === vx || null !== (px = null === xx || void 0 === xx ? void 0 : xx.startsWith(dx)) && void 0 !== px && px
    }

    function qx(xx, px) {
      return `shaderPacks/${xx}/${px}.json`
    }

    function hx(xx, px, gx, Zx) {
      return null === px.renderId ? nx(xx, px.baselineVersion, gx, Zx) : `${xx}/${function(xx,px,gx,Zx){return`shaderPacks/${xx}/${px}/${gx}-${Zx}.webp`}(px.packId,px.renderId,gx,Zx)}`
    }

    function nx(xx, px, gx, Zx) {
      return `${xx}/${function(xx,px,gx){return`shaderPacks/baseline/${xx}/${px}-${gx}.webp`}(px,gx,Zx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);