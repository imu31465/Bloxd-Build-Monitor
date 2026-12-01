export const id = 150;
export const ids = [150];
export const modules = {
  55124: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      startHarnessShaderPack: () => ox
    });
    var rx = Ox(7884),
      Kx = Ox(6243),
      hx = Ox(7967),
      cx = Ox(7933),
      Jx = Ox(6239),
      tx = Ox(41609),
      Sx = Ox(7953),
      Dx = Ox(7971);
    async function ox(xx, Hx) {
      const {
        stored: Ox,
        info: ox
      } = await async function(xx, Hx) {
        const Ox = await async function(xx) {
          const Hx = await fetch(xx);
          if (!Hx.ok) throw new Error(`Couldn't fetch the shader pack at ${xx}: HTTP ${Hx.status}`);
          const Ox = await Hx.json();
          if (!(0, rx.j)(Ox)) throw new Error(`The shader pack at ${xx} isn't a shader pack listing source`);
          return Ox
        }(xx);
        if (!(0, Jx.j)(Ox.apiVersion)) throw new Error(`The pack is for shader pack API version ${Ox.apiVersion}; this build runs version ${Jx.e}`);
        const tx = {
            manifest: {
              apiVersion: Ox.apiVersion,
              name: Ox.name,
              author: Ox.author,
              description: null,
              keepCircleShadows: !0 === Ox.keepCircleShadows
            },
            files: Ox.files,
            validation: null
          },
          ox = {
            url: xx,
            name: Ox.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          ix = (0, Kx.s)(Ox.files);
        if ("string" === typeof ix) return ox.errors = [{
          file: null,
          line: 0,
          message: ix
        }], {
          stored: tx,
          info: ox
        };
        const Xx = await (0, cx.loadPageShaderPackCompiler)();
        if (!Xx) throw new Error("The shader pack compiler couldn't load");
        const Ix = await (0, Dx.d)(Xx, ix);
        if (!Ix) throw new Error("No WebGPU device could validate the shader pack");
        if (ox.errors = [...Ix.errors], Ix.ok) {
          const xx = Xx.HOx(ix, (0, Sx.shaderPackTextures)());
          ox.features = (0, Kx.q)(xx), ox.runsInMode = (0, hx.i)(xx.variants, Hx)
        }
        return {
          stored: {
            ...tx,
            validation: Ix
          },
          info: ox
        }
      }(xx, Hx), [ix] = ox.errors;
      if (ix) {
        const xx = null === ix.file ? "" : `${ix.file}:${ix.line}: `,
          Hx = ox.errors.length > 1 ? ` (${ox.errors.length-1} more)` : "";
        return {
          info: ox,
          problem: `The shader pack doesn't compile: ${xx}${ix.message}${Hx}`
        }
      }
      return ox.runsInMode ? ((0, tx.setHarnessUrlShaderPack)(Ox, Hx), {
        info: ox,
        problem: null
      }) : {
        info: ox,
        problem: `The shader pack runs nothing in ${Hx} mode`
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
  },
  7884: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => cx,
      C: () => rx,
      E: () => ix,
      H: () => Dx,
      L: () => ax,
      O: () => ox,
      Q: () => Sx,
      e: () => Ix,
      f: () => Nx,
      i: () => jx,
      j: () => Xx,
      k: () => Tx,
      o: () => zx,
      p: () => tx,
      s: () => Kx,
      v: () => Px,
      x: () => hx,
      z: () => Jx
    });
    const rx = ["forest", "desert", "water", "night", "cave"];
    const Kx = {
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
      hx = ["popular", "updated", "newest"],
      cx = 3,
      Jx = 32,
      tx = 300;

    function Sx(xx, Hx) {
      return xx.slice(0, Hx).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Dx = 64,
      ox = 512,
      ix = 18e5;

    function Xx(xx) {
      const Hx = xx,
        Ox = null === Hx || void 0 === Hx ? void 0 : Hx.files;
      return "number" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.apiVersion) && "string" === typeof Hx.name && (null === Hx.author || "string" === typeof Hx.author) && (void 0 === Hx.keepCircleShadows || "boolean" === typeof Hx.keepCircleShadows) && "object" === typeof Ox && null !== Ox && Object.values(Ox).every((xx => "string" === typeof xx))
    }
    const Ix = "Bloxdhub",
      jx = "https://bloxdhub.com/shaders";

    function Nx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const Ax = "Screenshot generation failed.",
      fx = "Its screenshots couldn't be generated:";

    function Tx(xx) {
      var Hx;
      return xx === Ax || null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.startsWith(fx)) && void 0 !== Hx && Hx
    }

    function ax(xx, Hx) {
      return `shaderPacks/${xx}/${Hx}.json`
    }

    function Px(xx, Hx, Ox, rx) {
      return null === Hx.renderId ? zx(xx, Hx.baselineVersion, Ox, rx) : `${xx}/${function(xx,Hx,Ox,rx){return`shaderPacks/${xx}/${Hx}/${Ox}-${rx}.webp`}(Hx.packId,Hx.renderId,Ox,rx)}`
    }

    function zx(xx, Hx, Ox, rx) {
      return `${xx}/${function(xx,Hx,Ox){return`shaderPacks/baseline/${xx}/${Hx}-${Ox}.webp`}(Hx,Ox,rx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);