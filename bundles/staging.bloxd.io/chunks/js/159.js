export const id = 159;
export const ids = [159];
export const modules = {
  55112: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      compilePagePack: () => Sx,
      prefetchCompiler: () => Jx,
      reconcileHint: () => tx
    });
    var rx = Ox(7933),
      Kx = Ox(7978),
      hx = Ox(7953),
      cx = Ox(7971);

    function Jx() {
      (0, rx.loadPageShaderPackCompiler)()
    }
    async function tx() {
      const xx = await (0, rx.loadPageShaderPackCompiler)();
      await (xx ? (0, Kx.reconcileStoredShaderPackHint)(xx) : (0, Kx.forgetShaderPackActiveHint)())
    }
    async function Sx(xx) {
      const Hx = await (0, rx.loadPageShaderPackCompiler)();
      if (!Hx) return {
        status: "none"
      };
      const Ox = await (0, cx.b)(xx, Hx),
        Jx = (0, Kx.storedPackOutcome)(Ox, Hx);
      if ("none" === Jx.kind) return {
        status: "none"
      };
      const tx = Hx.HOx((0, Kx.storedShaderPackFiles)(Ox), (0, hx.shaderPackTextures)());
      if ("blocked" === Jx.kind) return {
        status: "blocked",
        messageKey: Jx.messageKey,
        variants: 0 === tx.errors.length ? tx.variants : null
      };
      if (tx.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", tx.errors), {
        status: "none"
      };
      const {
        name: Sx,
        keepCircleShadows: Dx
      } = Ox.manifest;
      return {
        status: "active",
        pack: {
          name: Sx,
          variants: tx.variants,
          keepCircleShadows: !0 === Dx
        }
      }
    }
  },
  7978: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      forgetShaderPackActiveHint: () => bx,
      isOtherApiVersion: () => Fx,
      isShaderPackActive: () => Px,
      isShaderPackChangePending: () => Yx,
      markShaderPackChangePending: () => Wx,
      pageShaderPackValidationVersion: () => ux,
      reconcileStoredShaderPackHint: () => Gx,
      removeShaderPack: () => ax,
      replaceShaderPack: () => Ax,
      saveShaderPack: () => Nx,
      shaderPackNeedsCheck: () => dx,
      storedPackOutcome: () => zx,
      storedShaderPackFiles: () => Xx,
      toStoredShaderPack: () => ix
    });
    var rx = Ox(6243),
      Kx = Ox(6239),
      hx = Ox(29),
      cx = Ox(842),
      Jx = Ox(7981),
      tx = Ox(7953),
      Sx = Ox(840);
    const Dx = "shaderPackChangePending";
    let ox = null;

    function ix(xx, Hx, Ox) {
      return {
        manifest: xx.manifest,
        files: (0, rx.t)(xx.files),
        validation: Hx,
        ...Ox && {
          listing: Ox
        }
      }
    }

    function Xx(xx) {
      return Object.keys(xx.files).map((Hx => ({
        path: Hx,
        source: xx.files[Hx]
      })))
    }
    let Ix = Promise.resolve();

    function jx(xx) {
      const Hx = Ix.then(xx);
      return Ix = Hx.catch((() => {})), Hx
    }

    function Nx(xx, Hx) {
      return jx((async () => {
        const Ox = await fx(xx, Hx);
        return Ox && (0, Sx.p)(), Ox
      }))
    }

    function Ax(xx, Hx, Ox) {
      return jx((async () => JSON.stringify(await (0, Jx.e)()) === JSON.stringify(xx) && (null === Hx ? (await Tx(), !0) : fx(Hx, Ox))))
    }
    async function fx(xx, Hx) {
      const Ox = await hx.e.setItem(Jx.d, xx);
      return Ox && Mx(xx, Hx), Ox
    }
    async function Tx() {
      await hx.e.removeItem(Jx.d), hx.g.removeItem(cx.c)
    }

    function ax() {
      return jx(Tx)
    }

    function Px(xx, Hx) {
      return "active" === zx(xx, Hx).kind
    }

    function zx(xx, Hx) {
      var Ox;
      return null === xx ? {
        kind: "none",
        reason: "nothingStored"
      } : Fx(xx) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.ok) || xx.validation.fromRecheck ? null === Hx ? {
        kind: "none",
        reason: "noCompiler"
      } : dx(xx, Hx) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : xx.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function Wx() {
      hx.j.setItem(Dx, performance.timeOrigin)
    }

    function Yx() {
      return hx.j.getItem(Dx) === performance.timeOrigin
    }

    function Fx(xx) {
      return !(0, Kx.j)(xx.manifest.apiVersion)
    }

    function ux(xx) {
      return ox ??= xx.tL((0, tx.shaderPackTextures)()), ox
    }

    function dx(xx, Hx) {
      var Ox;
      return (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.headerVersion) !== ux(Hx)
    }

    function Gx(xx) {
      return jx((async () => {
        Mx(await (0, Jx.e)(!0), xx)
      }))
    }

    function bx() {
      return jx((async () => {
        hx.g.removeItem(cx.c)
      }))
    }

    function Mx(xx, Hx) {
      Px(xx, Hx) ? hx.g.setItem(cx.c, !0) : hx.g.removeItem(cx.c)
    }
  },
  7971: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx,
      d: () => Jx
    });
    var rx = Ox(7978),
      Kx = Ox(7953),
      hx = Ox(120);
    const cx = 100;
    async function Jx(xx, Hx) {
      var Ox;
      let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ox = navigator.gpu) && void 0 !== Ox ? Ox : null;
      const cx = xx.HOx(Hx, (0, Kx.shaderPackTextures)());
      if (cx.errors.length > 0) return Sx(xx, cx.errors, cx.offInStrict);
      const Jx = await async function(xx) {
        if (!xx) return null;
        try {
          const Hx = await (0, hx.v)(xx);
          return Hx ? await Hx.requestDevice() : null
        } catch (Hx) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Hx), null
        }
      }(rx);
      if (!Jx) return null;
      let tx = !1;
      Jx.lost.then((() => {
        tx = !0
      }));
      try {
        const Hx = await Promise.all(cx.validationModules.map((Hx => async function(xx, Hx, Ox) {
          Hx.pushErrorScope("validation");
          const rx = Hx.createShaderModule({
              code: Ox.code
            }),
            Kx = Hx.popErrorScope(),
            {
              messages: hx
            } = await rx.getCompilationInfo(),
            cx = hx.filter((xx => "error" === xx.type)).map((Hx => xx.mapValidationMessage(Ox, Hx))),
            Jx = await Kx;
          Jx && 0 === cx.length && cx.push({
            file: null,
            line: 0,
            message: Jx.message,
            variants: [Ox.key]
          });
          return cx
        }(xx, Jx, Hx))));
        return tx ? null : Sx(xx, xx.ZKx(Hx.flat()), cx.offInStrict)
      } catch (Dx) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Dx), null
      } finally {
        Jx.destroy()
      }
    }
    async function tx(xx, Hx) {
      var Ox;
      if (!(0, rx.shaderPackNeedsCheck)(xx, Hx) || (0, rx.isOtherApiVersion)(xx)) return xx;
      const Kx = await Jx(Hx, (0, rx.storedShaderPackFiles)(xx));
      if (!Kx) return xx;
      const hx = !1 === (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.ok) && !xx.validation.fromRecheck,
        cx = {
          ...xx,
          validation: hx ? Kx : {
            ...Kx,
            fromRecheck: !0
          }
        };
      return await (0, rx.replaceShaderPack)(xx, cx, Hx) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), cx
    }

    function Sx(xx, Hx, Ox) {
      return {
        headerVersion: (0, rx.pageShaderPackValidationVersion)(xx),
        ok: 0 === Hx.length,
        errors: Hx.slice(0, cx),
        moreErrors: Math.max(0, Hx.length - cx),
        offInStrict: Ox
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);