export const id = 171;
export const ids = [171];
export const modules = {
  37236: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      startHarnessShaderPack: () => px
    });
    var Kx = Hx(8978),
      rx = Hx(5315),
      vx = Hx(5298),
      Bx = Hx(9037),
      ox = Hx(5312),
      fx = Hx(5269),
      cx = Hx(5339),
      Tx = Hx(9060);
    async function px(xx, Ex) {
      const {
        stored: Hx,
        info: px
      } = await async function(xx, Ex) {
        const Hx = await async function(xx) {
          const Ex = await fetch(xx);
          if (!Ex.ok) throw new Error(`Couldn't fetch the shader pack at ${xx}: HTTP ${Ex.status}`);
          const Hx = await Ex.json();
          if (!(0, Kx.n)(Hx)) throw new Error(`The shader pack at ${xx} isn't a shader pack listing source`);
          return Hx
        }(xx);
        if (!(0, ox.f)(Hx.apiVersion)) throw new Error(`The pack is for shader pack API version ${Hx.apiVersion}; this build runs version ${ox.c}`);
        const fx = {
            manifest: {
              apiVersion: Hx.apiVersion,
              name: Hx.name,
              author: Hx.author,
              description: null,
              keepCircleShadows: !0 === Hx.keepCircleShadows
            },
            files: Hx.files,
            validation: null
          },
          px = {
            url: xx,
            name: Hx.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          hx = (0, rx.y)(Hx.files);
        if ("string" === typeof hx) return px.errors = [{
          file: null,
          line: 0,
          message: hx
        }], {
          stored: fx,
          info: px
        };
        const Px = await (0, Bx.loadPageShaderPackCompiler)();
        if (!Px) throw new Error("The shader pack compiler couldn't load");
        const Zx = await (0, Tx.g)(Px, hx);
        if (!Zx) throw new Error("No WebGPU device could validate the shader pack");
        if (px.errors = [...Zx.errors], Zx.ok) {
          const xx = Px.Zk(hx, (0, cx.shaderPackTextures)());
          px.features = (0, rx.u)(xx), px.runsInMode = (0, vx.r)(xx.variants, Ex), px.programsInMode = vx.e.filter((Hx => (0, vx.r)(xx.variants.filter((xx => xx.key.program === Hx)), Ex)))
        }
        return {
          stored: {
            ...fx,
            validation: Zx
          },
          info: px
        }
      }(xx, Ex), [hx] = px.errors;
      if (hx) {
        const xx = null === hx.file ? "" : `${hx.file}:${hx.line}: `,
          Ex = px.errors.length > 1 ? ` (${px.errors.length-1} more)` : "";
        return {
          info: px,
          problem: `The shader pack doesn't compile: ${xx}${hx.message}${Ex}`
        }
      }
      return px.runsInMode ? ((0, fx.setHarnessUrlShaderPack)(Hx, Ex), {
        info: px,
        problem: null
      }) : {
        info: px,
        problem: `The shader pack runs nothing in ${Ex} mode`
      }
    }
  },
  9060: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx,
      c: () => Px,
      g: () => px
    });
    var Kx = Hx(5283),
      rx = Hx(9069),
      vx = Hx(9076),
      Bx = Hx(5339),
      ox = Hx(776);
    const fx = 100,
      cx = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Tx(xx) {
      var Ex;
      const Hx = null !== (Ex = xx.warnings) && void 0 !== Ex ? Ex : [],
        Kx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && cx.some((Ex => xx.message.includes(Ex))) && Hx.some((Ex => Ex.file === xx.file && Ex.line === xx.line))));
      return Kx ? {
        forWarnings: Kx,
        errors: Hx,
        warnings: []
      } : {
        forWarnings: Kx,
        errors: xx.errors,
        warnings: Hx
      }
    }

    function px(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
      return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
    }
    async function hx(xx, Ex, Hx, rx) {
      if (Ex.errors.length > 0) return Zx(xx, Ex.errors, Ex);
      const vx = await
      function(xx) {
        return (0, ox.e)(xx, "validate the shader pack")
      }(rx);
      if (!vx) return null;
      if (void 0 !== Hx && (0, Kx.n)(Hx)) return Zx(xx, [], Ex);
      const Bx = await async function(xx) {
        try {
          return await xx.requestDevice()
        } catch (Ex) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Ex), null
        }
      }(vx);
      if (!Bx) return null;
      let fx = !1;
      Bx.lost.then((() => {
        fx = !0
      }));
      try {
        const Hx = await Promise.all(Ex.validationModules.map((Ex => async function(xx, Ex, Hx) {
          Ex.pushErrorScope("validation");
          const Kx = Ex.createShaderModule({
              code: Hx.code
            }),
            rx = Ex.popErrorScope(),
            {
              messages: vx
            } = await Kx.getCompilationInfo(),
            Bx = vx.filter((xx => "error" === xx.type)).map((Ex => xx.mapValidationMessage(Hx, Ex))),
            ox = await rx;
          ox && 0 === Bx.length && Bx.push({
            file: null,
            line: 0,
            message: ox.message,
            variants: [Hx.key]
          });
          return Bx
        }(xx, Bx, Ex))));
        return fx ? null : Zx(xx, xx.Yk(Hx.flat()), Ex)
      } catch (cx) {
        return console.error("Couldn't validate the shader pack on WebGPU.", cx), null
      } finally {
        Bx.destroy()
      }
    }
    async function Px(xx, Ex) {
      var Hx, Kx;
      let fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Ex.Zk((0, vx.storedShaderPackFiles)(xx), (0, Bx.shaderPackTextures)());
      if (!(0, vx.shaderPackNeedsCheck)(xx, Ex) || (0, vx.isOtherApiVersion)(xx) || null !== (Hx = xx.validation) && void 0 !== Hx && Hx.failedInGame) return xx;
      const cx = await hx(Ex, fx(), (0, rx.shippedPresetOf)(xx), (0, ox.z)());
      if (!cx) return xx;
      const Tx = !1 === (null === (Kx = xx.validation) || void 0 === Kx ? void 0 : Kx.ok) && !xx.validation.fromRecheck,
        px = {
          ...xx,
          validation: Tx ? cx : {
            ...cx,
            fromRecheck: !0
          }
        };
      return await (0, vx.replaceShaderPack)(xx, px, Ex) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), px
    }

    function Zx(xx, Ex, Hx) {
      return {
        headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
        ok: 0 === Ex.length,
        errors: Ex.slice(0, fx),
        moreErrors: Math.max(0, Ex.length - fx),
        offInStrict: Hx.offInStrict,
        warnings: Hx.warnings
      }
    }
  },
  8978: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => vx,
      D: () => ox,
      G: () => Bx,
      K: () => Kx,
      M: () => hx,
      P: () => Tx,
      R: () => ax,
      T: () => px,
      W: () => cx,
      e: () => jx,
      i: () => Sx,
      j: () => Yx,
      n: () => Px,
      p: () => ux,
      q: () => Zx,
      s: () => tx,
      u: () => fx,
      w: () => rx,
      z: () => Rx
    });
    const Kx = ["forest", "desert", "water", "night", "cave"];
    const rx = {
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
      vx = ["popular", "updated", "newest"],
      Bx = 3,
      ox = 32,
      fx = 300;

    function cx(xx, Ex) {
      return xx.slice(0, Ex).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Tx = 64,
      px = 512,
      hx = 18e5;

    function Px(xx) {
      const Ex = xx,
        Hx = null === Ex || void 0 === Ex ? void 0 : Ex.files;
      return "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.apiVersion) && "string" === typeof Ex.name && (null === Ex.author || "string" === typeof Ex.author) && (void 0 === Ex.keepCircleShadows || "boolean" === typeof Ex.keepCircleShadows) && "object" === typeof Hx && null !== Hx && Object.values(Hx).every((xx => "string" === typeof xx))
    }

    function Zx(xx, Ex) {
      return {
        apiVersion: Ex.apiVersion,
        name: xx.name,
        author: xx.ownerName,
        description: xx.description || null,
        keepCircleShadows: !0 === Ex.keepCircleShadows
      }
    }
    const jx = "Bloxdhub",
      Yx = "https://bloxdhub.com/shaders";

    function Sx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const dx = "Screenshot generation failed.",
      Gx = "Its screenshots couldn't be generated:";

    function ux(xx) {
      var Ex;
      return xx === dx || null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Gx)) && void 0 !== Ex && Ex
    }

    function ax(xx, Ex) {
      return `shaderPacks/${xx}/${Ex}.json`
    }

    function Rx(xx, Ex, Hx, Kx) {
      return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
    }

    function tx(xx, Ex, Hx, Kx) {
      return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);