export const id = 161;
export const ids = [161, 162, 167];
export const modules = {
  8720: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      SHADER_PACK_PRESETS: () => Fx,
      isShaderPackPreset: () => fx,
      loadShaderPackPreset: () => zx,
      toStoredPreset: () => kx,
      turnOffFailedPreset: () => ax,
      withCurrentPreset: () => sx
    });
    var Zx = gx(8687),
      Px = gx(8724),
      Ux = gx(4902),
      bx = gx(1071);
    const Fx = ["low", "high", "ultra"];

    function fx(xx) {
      return Fx.includes(xx)
    }
    async function zx(xx) {
      const {
        PRESET_SOURCES: px
      } = await gx.e(235).then((() => gx(36703)));
      return (0, Zx.d)(px[xx])
    }

    function kx(xx, px, gx) {
      return {
        ...(0, Px.toStoredShaderPack)(xx, px),
        preset: gx
      }
    }
    async function sx(xx, px) {
      var gx;
      if (!fx(xx.preset)) return xx;
      let Zx;
      try {
        Zx = kx(await zx(xx.preset), null, xx.preset)
      } catch (sx) {
        return console.error(`Failed to load shader pack preset ${xx.preset}`, sx), xx
      }
      const Ux = null === (gx = xx.validation) || void 0 === gx ? void 0 : gx.failedInGame,
        Fx = void 0 !== Ux && (!0 === Ux || Ux.clientBuild !== (0, bx.i)());
      return wx(xx, Zx) && !Fx ? xx : await (0, Px.replaceShaderPack)(xx, Zx, px) ? Zx : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), xx)
    }
    async function ax(xx) {
      var px;
      const gx = await (0, Ux.f)(!0);
      fx(xx.preset) && (null === gx || void 0 === gx ? void 0 : gx.preset) === xx.preset && !0 === (null === (px = gx.validation) || void 0 === px ? void 0 : px.ok) && wx(gx, xx) && await (0, Px.replaceShaderPack)(gx, {
        ...gx,
        validation: {
          ...gx.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, bx.i)()
          }
        }
      }, null)
    }

    function wx(xx, px) {
      const gx = Object.keys(xx.files);
      return JSON.stringify(xx.manifest) === JSON.stringify(px.manifest) && gx.length === Object.keys(px.files).length && gx.every((gx => Object.hasOwn(px.files, gx) && xx.files[gx] === px.files[gx]))
    }
  },
  8687: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx,
      d: () => kx
    });
    var Zx = gx(4897),
      Px = gx(4890),
      Ux = gx(5217);
    const bx = 33554432,
      Fx = 1024,
      fx = 65536;
    async function zx(xx) {
      const px = (0, Ux.w)(xx);
      if (px) {
        if (px.size > bx) throw new Ux.d("shaderPack:loadZipTooBig", {
          megabytes: String(bx / 1048576)
        });
        return async function(xx) {
          return sx((0, Ux.l)(xx, Fx).map((px => ({
            path: px.path,
            read: gx => (0, Ux.s)(xx, px, gx)
          }))))
        }(new Uint8Array(await px.arrayBuffer()))
      }
      return sx(xx.map((xx => ({
        path: (0, Ux.o)(xx),
        read: px => async function(xx, px) {
          return xx.size > px ? null : new Uint8Array(await xx.arrayBuffer())
        }(xx, px)
      }))))
    }
    async function kx(xx) {
      return sx(Object.keys(xx).map((px => {
        const gx = (new TextEncoder).encode(xx[px]);
        return {
          path: px,
          read: async xx => gx.byteLength > xx ? null : gx
        }
      })))
    }
    async function sx(xx) {
      const px = function(xx) {
          const px = xx.length > 0 ? xx[0].path.indexOf("/") : -1;
          if (-1 === px) return xx;
          const gx = xx[0].path.slice(0, px + 1);
          if (!xx.every((xx => xx.path.startsWith(gx)))) return xx;
          return xx.map((xx => ({
            ...xx,
            path: xx.path.slice(gx.length)
          })))
        }(xx.filter((xx => !(0, Ux.h)(xx.path)))),
        gx = px.filter((xx => "pack.json" === xx.path.toLowerCase()));
      if (0 === gx.length) throw new Ux.d("shaderPack:loadNoManifest");
      if (gx.length > 1) throw new Ux.d("shaderPack:loadDuplicateManifest");
      const bx = gx[0],
        Fx = await bx.read(fx);
      if (null === Fx) throw new Ux.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(fx / 1024)
      });
      const zx = function(xx) {
          let px;
          try {
            px = JSON.parse(xx)
          } catch (zx) {
            throw new Ux.d("shaderPack:loadManifestNotJson", {
              error: zx.message
            }, {
              cause: zx
            })
          }
          if ("object" !== typeof px || null === px || Array.isArray(px)) throw new Ux.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: gx,
            name: Zx,
            author: bx,
            description: Fx,
            keepCircleShadows: fx
          } = px;
          if (void 0 === gx) throw new Ux.d("shaderPack:loadNoApiVersion", {
            version: String(Px.e)
          });
          if (!(0, Px.l)(gx)) throw new Ux.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(gx),
            version: String(Px.e)
          });
          if ("string" !== typeof Zx || "" === Zx.trim()) throw new Ux.d("shaderPack:loadNoName");
          if (void 0 !== bx && null !== bx && "string" !== typeof bx) throw new Ux.d("shaderPack:loadAuthorNotString");
          if (void 0 !== Fx && null !== Fx && "string" !== typeof Fx) throw new Ux.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== fx && "boolean" !== typeof fx) throw new Ux.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: gx,
            name: Zx,
            author: "string" === typeof bx ? bx : null,
            description: "string" === typeof Fx && "" !== Fx.trim() ? Fx : null,
            keepCircleShadows: !0 === fx
          }
        }(ax(Fx, bx.path)),
        kx = px.filter((xx => xx.path.toLowerCase().endsWith(".wgsl"))).sort(((xx, px) => (0, Zx.k)(xx.path, px.path)));
      if (0 === kx.length) throw new Ux.d("shaderPack:loadNoWgsl");
      if (kx.length > Zx.b) throw new Ux.d("shaderPack:loadTooManyWgsl", {
        count: String(Zx.b)
      });
      const sx = kx.find(((xx, px) => px > 0 && xx.path === kx[px - 1].path));
      if (sx) throw new Ux.d("shaderPack:loadDuplicatePath", {
        path: sx.path
      });
      const wx = [];
      let Nx = Zx.c;
      for (const Px of kx) {
        const xx = await Px.read(Nx);
        if (null === xx) throw new Ux.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(Zx.c / 1024)
        });
        Nx -= xx.byteLength, wx.push({
          path: Px.path,
          source: ax(xx, Px.path)
        })
      }
      return {
        manifest: zx,
        files: wx
      }
    }

    function ax(xx, px) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(xx)
      } catch (gx) {
        throw new Ux.d("shaderPack:loadNotUtf8", {
          path: px
        }, {
          cause: gx
        })
      }
    }
  },
  8724: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      forgetOwnShaderPack: () => Yx,
      forgetShaderPackActiveHint: () => yx,
      isOtherApiVersion: () => Hx,
      isShaderPackActive: () => Tx,
      loadOwnShaderPack: () => dx,
      pageShaderPackValidationVersion: () => Bx,
      reconcileStoredShaderPackHint: () => Xx,
      removeShaderPack: () => Lx,
      replaceShaderPack: () => hx,
      restoreOwnShaderPack: () => vx,
      saveShaderPack: () => Ix,
      saveShaderPackIfNone: () => qx,
      shaderPackNeedsCheck: () => ex,
      storedPackOutcome: () => Cx,
      storedShaderPackFiles: () => wx,
      switchShaderPack: () => cx,
      toStoredShaderPack: () => ax
    });
    var Zx = gx(4897),
      Px = gx(4890),
      Ux = gx(47),
      bx = gx(1179),
      Fx = gx(4909),
      fx = gx(4902),
      zx = gx(4916);
    const kx = "shaderPackOwn";
    let sx = null;

    function ax(xx, px, gx) {
      return {
        manifest: xx.manifest,
        files: (0, Zx.w)(xx.files),
        validation: px,
        ...gx && {
          listing: gx
        }
      }
    }

    function wx(xx) {
      return Object.keys(xx.files).map((px => ({
        path: px,
        source: xx.files[px]
      })))
    }
    let Nx = Promise.resolve();

    function lx(xx) {
      const px = Nx.then(xx);
      return Nx = px.catch((() => {})), px
    }

    function Ix(xx, px) {
      return lx((async () => {
        const gx = await nx(xx, px);
        return gx && void 0 === xx.preset && await Ux.d.removeItem(kx), gx
      }))
    }

    function cx(xx, px) {
      return lx((async () => {
        const gx = await (0, fx.f)(!0);
        return !(null !== gx && void 0 === gx.preset && !await Ux.d.setItem(kx, gx)) && (null === xx ? (await ox(), !0) : nx(xx, px))
      }))
    }

    function vx(xx) {
      return lx((async () => {
        var px;
        const gx = null !== (px = await Ux.d.getItem(kx)) && void 0 !== px ? px : null;
        return null !== gx && await nx(gx, xx) ? (await Ux.d.removeItem(kx), gx) : null
      }))
    }
    async function dx() {
      var xx;
      return null !== (xx = await Ux.d.getItem(kx)) && void 0 !== xx ? xx : null
    }

    function Yx() {
      return lx((async () => {
        await Ux.d.removeItem(kx)
      }))
    }

    function qx(xx, px) {
      return lx((async () => null === await (0, fx.f)(!0) && nx(xx, px)))
    }

    function hx(xx, px, gx) {
      return lx((async () => JSON.stringify(await (0, fx.f)()) === JSON.stringify(xx) && (null === px ? (await ox(), !0) : nx(px, gx))))
    }
    async function nx(xx, px) {
      const gx = await Ux.d.setItem(fx.e, xx);
      return gx && Dx(xx, px), gx
    }
    async function ox() {
      await Ux.d.removeItem(fx.e), Ux.e.removeItem(bx.d)
    }

    function Lx() {
      return lx(ox)
    }

    function Tx(xx, px) {
      return "active" === Cx(xx, px).kind
    }

    function Cx(xx, px) {
      var gx;
      if (null === xx) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Hx(xx)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (gx = xx.validation) || void 0 === gx ? void 0 : gx.ok) && (xx.validation.failedInGame || !xx.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === px) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Zx = ex(xx, px);
      return !Zx && xx.validation.ok ? {
        kind: "active"
      } : void 0 !== xx.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Zx ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Hx(xx) {
      return !(0, Px.l)(xx.manifest.apiVersion)
    }

    function Bx(xx) {
      return sx ??= xx.JV((0, zx.shaderPackTextures)()), sx
    }

    function ex(xx, px) {
      var gx;
      return (null === (gx = xx.validation) || void 0 === gx ? void 0 : gx.headerVersion) !== Bx(px)
    }

    function Xx(xx) {
      return lx((async () => {
        Dx(await (0, fx.f)(!0), xx)
      }))
    }

    function yx() {
      return lx((async () => {
        Ux.e.removeItem(bx.d)
      }))
    }

    function Dx(xx, px) {
      null !== xx && Tx(xx, px) && !(0, Fx.shaderPackPresetTestStopsForcing)(xx) ? Ux.e.setItem(bx.d, !0) : Ux.e.removeItem(bx.d)
    }
  },
  8715: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      f: () => wx,
      g: () => sx
    });
    var Zx = gx(8720),
      Px = gx(8724),
      Ux = gx(4916),
      bx = gx(5115),
      Fx = gx(808);
    const fx = 100,
      zx = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function kx(xx) {
      var px;
      const gx = null !== (px = xx.warnings) && void 0 !== px ? px : [],
        Zx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && zx.some((px => xx.message.includes(px))) && gx.some((px => px.file === xx.file && px.line === xx.line))));
      return Zx ? {
        forWarnings: Zx,
        errors: gx,
        warnings: []
      } : {
        forWarnings: Zx,
        errors: xx.errors,
        warnings: gx
      }
    }

    function sx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Nx();
      return ax(xx, xx.oV(px, (0, Ux.shaderPackTextures)()), gx, Zx)
    }
    async function ax(xx, px, gx, Zx) {
      if (px.errors.length > 0) return lx(xx, px.errors, px);
      const Px = await async function(xx) {
        try {
          return xx ? await (0, Fx.D)(xx) : null
        } catch (px) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", px), null
        }
      }(Zx);
      if (!Px) return null;
      if (gx && "blink" === (0, bx.c)()) return lx(xx, [], px);
      const Ux = await async function(xx) {
        try {
          return await xx.requestDevice()
        } catch (px) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", px), null
        }
      }(Px);
      if (!Ux) return null;
      let fx = !1;
      Ux.lost.then((() => {
        fx = !0
      }));
      try {
        const gx = await Promise.all(px.validationModules.map((px => async function(xx, px, gx) {
          px.pushErrorScope("validation");
          const Zx = px.createShaderModule({
              code: gx.code
            }),
            Px = px.popErrorScope(),
            {
              messages: Ux
            } = await Zx.getCompilationInfo(),
            bx = Ux.filter((xx => "error" === xx.type)).map((px => xx.mapValidationMessage(gx, px))),
            Fx = await Px;
          Fx && 0 === bx.length && bx.push({
            file: null,
            line: 0,
            message: Fx.message,
            variants: [gx.key]
          });
          return bx
        }(xx, Ux, px))));
        return fx ? null : lx(xx, xx.fbx(gx.flat()), px)
      } catch (zx) {
        return console.error("Couldn't validate the shader pack on WebGPU.", zx), null
      } finally {
        Ux.destroy()
      }
    }
    async function wx(xx, px) {
      var gx, bx;
      let Fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => px.oV((0, Px.storedShaderPackFiles)(xx), (0, Ux.shaderPackTextures)());
      if (!(0, Px.shaderPackNeedsCheck)(xx, px) || (0, Px.isOtherApiVersion)(xx) || null !== (gx = xx.validation) && void 0 !== gx && gx.failedInGame) return xx;
      const fx = await ax(px, Fx(), (0, Zx.isShaderPackPreset)(xx.preset), Nx());
      if (!fx) return xx;
      const zx = !1 === (null === (bx = xx.validation) || void 0 === bx ? void 0 : bx.ok) && !xx.validation.fromRecheck,
        kx = {
          ...xx,
          validation: zx ? fx : {
            ...fx,
            fromRecheck: !0
          }
        };
      return await (0, Px.replaceShaderPack)(xx, kx, px) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), kx
    }

    function Nx() {
      var xx;
      return null !== (xx = navigator.gpu) && void 0 !== xx ? xx : null
    }

    function lx(xx, px, gx) {
      return {
        headerVersion: (0, Px.pageShaderPackValidationVersion)(xx),
        ok: 0 === px.length,
        errors: px.slice(0, fx),
        moreErrors: Math.max(0, px.length - fx),
        offInStrict: gx.offInStrict,
        warnings: gx.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);