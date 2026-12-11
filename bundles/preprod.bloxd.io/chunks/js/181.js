export const id = 181;
export const ids = [181];
export const modules = {
  42008: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      installListedShaderPack: () => px
    });
    var Kx = Hx(8978),
      rx = Hx(5315),
      vx = Hx(1404),
      Bx = Hx(9037),
      ox = Hx(5312),
      fx = Hx(5307),
      cx = Hx(9076),
      Tx = Hx(9060);
    async function px(xx) {
      const Ex = await (0, Bx.loadPageShaderPackCompiler)();
      if (null === Ex) return {
        kind: "failed",
        reason: "compiler"
      };
      const Hx = await hx(xx, Ex);
      return "failed" === Hx.kind ? Hx : await (0, cx.saveShaderPack)(Hx.stored, Ex) ? ((0, fx.i)(), Hx) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function hx(xx, Ex) {
      const Hx = await async function(xx) {
        let {
          packId: Ex,
          sourceHash: Hx
        } = xx;
        try {
          const xx = await fetch(`${vx.clientSideServerUrls.s3Url}/${(0,Kx.R)(Ex,Hx)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!xx.ok) return console.error(`Failed to download shader pack ${Ex} (${xx.status})`), null;
          const rx = await xx.json();
          return "object" !== typeof rx || null === rx ? (console.error(`Shader pack ${Ex}'s source isn't an object`), null) : rx
        } catch (rx) {
          return console.error(`Failed to download shader pack ${Ex}`, rx), null
        }
      }(xx);
      if (null === Hx) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Bx,
        keepCircleShadows: fx
      } = Hx;
      if (!(0, ox.f)(Bx)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const px = (0, rx.y)(Hx.files);
      if ("string" === typeof px) return console.error(`A listed shader pack breaks the pack rules: ${px}`), {
        kind: "failed",
        reason: "invalid"
      };
      const hx = await (0, Tx.g)(Ex, px);
      if (!1 === (null === hx || void 0 === hx ? void 0 : hx.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Px = {
        manifest: (0, Kx.q)(xx, {
          apiVersion: Bx,
          keepCircleShadows: fx
        }),
        files: px
      };
      return {
        kind: "loaded",
        stored: (0, cx.toStoredShaderPack)(Px, hx, {
          packId: xx.packId,
          sourceHash: xx.sourceHash
        })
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