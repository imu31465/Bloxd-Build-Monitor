export const id = 180;
export const ids = [180];
export const modules = {
  37215: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      compilePagePack: () => Tx,
      prefetchCompiler: () => fx,
      reconcileHint: () => cx
    });
    var Kx = Hx(9037),
      rx = Hx(9076),
      vx = Hx(5339),
      Bx = Hx(9060),
      ox = Hx(9069);

    function fx() {
      (0, Kx.loadPageShaderPackCompiler)()
    }
    async function cx() {
      const xx = await (0, Kx.loadPageShaderPackCompiler)();
      await (xx ? (0, rx.reconcileStoredShaderPackHint)(xx) : (0, rx.forgetShaderPackActiveHint)())
    }
    async function Tx(xx) {
      var Ex;
      const Hx = await (0, Kx.loadPageShaderPackCompiler)();
      if (!Hx) return {
        status: "none"
      };
      const fx = await (0, ox.withCurrentPreset)(xx, Hx);
      let cx = null;
      const Tx = () => cx ??= Hx.Zk((0, rx.storedShaderPackFiles)(fx), (0, vx.shaderPackTextures)()),
        px = await (0, Bx.c)(fx, Hx, Tx),
        hx = (0, rx.storedPackOutcome)(px, Hx);
      if ("none" === hx.kind || void 0 !== (null === (Ex = xx.validation) || void 0 === Ex ? void 0 : Ex.failedInGame)) return {
        status: "none"
      };
      const Px = Tx();
      if ("blocked" === hx.kind) return {
        status: "blocked",
        messageKey: hx.messageKey,
        variants: 0 === Px.errors.length ? Px.variants : null
      };
      if (Px.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Px.errors), {
        status: "none"
      };
      const {
        name: Zx,
        keepCircleShadows: jx
      } = px.manifest, Yx = (0, ox.shippedPresetOf)(px);
      return {
        status: "active",
        pack: {
          name: Zx,
          variants: Px.variants,
          keepCircleShadows: !0 === jx,
          ...Yx && {
            preset: Yx,
            presetCopy: px
          }
        }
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);