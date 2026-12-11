export const id = 174;
export const ids = [174, 182];
export const modules = {
  9069: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      SHADER_PACK_PRESETS: () => fx,
      isShaderPackPreset: () => cx,
      loadShaderPackPreset: () => px,
      shippedPresetOf: () => Tx,
      toStoredPreset: () => hx,
      turnOffFailedPreset: () => Zx,
      withCurrentPreset: () => Px
    });
    var Kx = Hx(9029),
      rx = Hx(9076),
      vx = Hx(5330),
      Bx = Hx(1185),
      ox = Hx(5283);
    const fx = ["low", "high", "ultra"];

    function cx(xx) {
      return fx.includes(xx)
    }

    function Tx(xx) {
      return cx(xx.preset) ? xx.preset : void 0
    }
    async function px(xx) {
      const {
        PRESET_SOURCES: Ex
      } = await Hx.e(250).then((() => Hx(37223)));
      return (0, Kx.g)(Ex[xx])
    }

    function hx(xx, Ex, Hx) {
      return {
        ...(0, rx.toStoredShaderPack)(xx, Ex),
        preset: Hx
      }
    }
    async function Px(xx, Ex) {
      if (!cx(xx.preset)) return xx;
      const Hx = await jx(xx.preset);
      return null === Hx || Yx(xx, Hx) && !(0, ox.l)(xx.validation) ? xx : await (0, rx.replaceShaderPack)(xx, Hx, Ex) ? Hx : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), xx)
    }
    async function Zx(xx) {
      var Ex, Hx;
      if (!cx(xx.preset)) return;
      const Kx = null !== (0, ox.f)(xx),
        fx = Kx ? await jx(xx.preset) : null,
        Tx = await (0, vx.g)(!0);
      if ((null === Tx || void 0 === Tx ? void 0 : Tx.preset) !== xx.preset) return;
      if (!Kx && (!0 !== (null === (Ex = Tx.validation) || void 0 === Ex ? void 0 : Ex.ok) || !Yx(Tx, xx))) return;
      const px = null !== fx && void 0 !== fx ? fx : Tx,
        hx = {
          clientBuild: (0, Bx.e)()
        };
      await (0, rx.replaceShaderPack)(Tx, {
        ...px,
        validation: {
          ...null !== (Hx = Tx.validation) && void 0 !== Hx ? Hx : ox.b,
          ok: !1,
          failedInGame: hx
        }
      }, null)
    }
    async function jx(xx) {
      try {
        return hx(await px(xx), null, xx)
      } catch (Ex) {
        return console.error(`Failed to load shader pack preset ${xx}`, Ex), null
      }
    }

    function Yx(xx, Ex) {
      const Hx = Object.keys(xx.files);
      return JSON.stringify(xx.manifest) === JSON.stringify(Ex.manifest) && Hx.length === Object.keys(Ex.files).length && Hx.every((Hx => Object.hasOwn(Ex.files, Hx) && xx.files[Hx] === Ex.files[Hx]))
    }
  },
  9029: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx,
      g: () => Tx
    });
    var Kx = Hx(5315),
      rx = Hx(5312),
      vx = Hx(5625);
    const Bx = 33554432,
      ox = 1024,
      fx = 65536;
    async function cx(xx) {
      const Ex = (0, vx.j)(xx);
      if (Ex) {
        if (Ex.size > Bx) throw new vx.c("shaderPack:loadZipTooBig", {
          megabytes: String(Bx / 1048576)
        });
        return async function(xx) {
          return px((0, vx.e)(xx, ox).map((Ex => ({
            path: Ex.path,
            read: Hx => (0, vx.h)(xx, Ex, Hx)
          }))))
        }(new Uint8Array(await Ex.arrayBuffer()))
      }
      return px(xx.map((xx => ({
        path: (0, vx.f)(xx),
        read: Ex => async function(xx, Ex) {
          return xx.size > Ex ? null : new Uint8Array(await xx.arrayBuffer())
        }(xx, Ex)
      }))))
    }
    async function Tx(xx) {
      return px(Object.keys(xx).map((Ex => {
        const Hx = (new TextEncoder).encode(xx[Ex]);
        return {
          path: Ex,
          read: async xx => Hx.byteLength > xx ? null : Hx
        }
      })))
    }
    async function px(xx) {
      const Ex = function(xx) {
          const Ex = xx.length > 0 ? xx[0].path.indexOf("/") : -1;
          if (-1 === Ex) return xx;
          const Hx = xx[0].path.slice(0, Ex + 1);
          if (!xx.every((xx => xx.path.startsWith(Hx)))) return xx;
          return xx.map((xx => ({
            ...xx,
            path: xx.path.slice(Hx.length)
          })))
        }(xx.filter((xx => !(0, vx.d)(xx.path)))),
        Hx = Ex.filter((xx => "pack.json" === xx.path.toLowerCase()));
      if (0 === Hx.length) throw new vx.c("shaderPack:loadNoManifest");
      if (Hx.length > 1) throw new vx.c("shaderPack:loadDuplicateManifest");
      const Bx = Hx[0],
        ox = await Bx.read(fx);
      if (null === ox) throw new vx.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(fx / 1024)
      });
      const cx = function(xx) {
          let Ex;
          try {
            Ex = JSON.parse(xx)
          } catch (cx) {
            throw new vx.c("shaderPack:loadManifestNotJson", {
              error: cx.message
            }, {
              cause: cx
            })
          }
          if ("object" !== typeof Ex || null === Ex || Array.isArray(Ex)) throw new vx.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Hx,
            name: Kx,
            author: Bx,
            description: ox,
            keepCircleShadows: fx
          } = Ex;
          if (void 0 === Hx) throw new vx.c("shaderPack:loadNoApiVersion", {
            version: String(rx.c)
          });
          if (!(0, rx.f)(Hx)) throw new vx.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Hx),
            version: String(rx.c)
          });
          if ("string" !== typeof Kx || "" === Kx.trim()) throw new vx.c("shaderPack:loadNoName");
          if (void 0 !== Bx && null !== Bx && "string" !== typeof Bx) throw new vx.c("shaderPack:loadAuthorNotString");
          if (void 0 !== ox && null !== ox && "string" !== typeof ox) throw new vx.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== fx && "boolean" !== typeof fx) throw new vx.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Hx,
            name: Kx,
            author: "string" === typeof Bx ? Bx : null,
            description: "string" === typeof ox && "" !== ox.trim() ? ox : null,
            keepCircleShadows: !0 === fx
          }
        }(hx(ox, Bx.path)),
        Tx = Ex.filter((xx => xx.path.toLowerCase().endsWith(".wgsl"))).sort(((xx, Ex) => (0, Kx.r)(xx.path, Ex.path)));
      if (0 === Tx.length) throw new vx.c("shaderPack:loadNoWgsl");
      if (Tx.length > Kx.e) throw new vx.c("shaderPack:loadTooManyWgsl", {
        count: String(Kx.e)
      });
      const px = Tx.find(((xx, Ex) => Ex > 0 && xx.path === Tx[Ex - 1].path));
      if (px) throw new vx.c("shaderPack:loadDuplicatePath", {
        path: px.path
      });
      const Px = [];
      let Zx = Kx.h;
      for (const rx of Tx) {
        const xx = await rx.read(Zx);
        if (null === xx) throw new vx.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(Kx.h / 1024)
        });
        Zx -= xx.byteLength, Px.push({
          path: rx.path,
          source: hx(xx, rx.path)
        })
      }
      return {
        manifest: cx,
        files: Px
      }
    }

    function hx(xx, Ex) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(xx)
      } catch (Hx) {
        throw new vx.c("shaderPack:loadNotUtf8", {
          path: Ex
        }, {
          cause: Hx
        })
      }
    }
  },
  9076: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      forgetOwnShaderPack: () => ax,
      forgetShaderPackActiveHint: () => Vx,
      isOtherApiVersion: () => Fx,
      isShaderPackActive: () => wx,
      loadOwnShaderPack: () => ux,
      pageShaderPackValidationVersion: () => Xx,
      reconcileStoredShaderPackHint: () => gx,
      removeShaderPack: () => Qx,
      removeShaderPackIf: () => nx,
      replaceShaderPack: () => tx,
      restoreOwnShaderPack: () => Gx,
      saveShaderPack: () => Sx,
      saveShaderPackIfNone: () => Rx,
      shaderPackNeedsCheck: () => qx,
      storedPackOutcome: () => Dx,
      storedShaderPackFiles: () => Zx,
      switchShaderPack: () => dx,
      toStoredShaderPack: () => Px
    });
    var Kx = Hx(5315),
      rx = Hx(5312),
      vx = Hx(42),
      Bx = Hx(5283),
      ox = Hx(1052),
      fx = Hx(5337),
      cx = Hx(5330),
      Tx = Hx(5339);
    const px = "shaderPackOwn";
    let hx = null;

    function Px(xx, Ex, Hx) {
      return {
        manifest: xx.manifest,
        files: (0, Kx.C)(xx.files),
        validation: Ex,
        ...Hx && {
          listing: Hx
        }
      }
    }

    function Zx(xx) {
      return Object.keys(xx.files).map((Ex => ({
        path: Ex,
        source: xx.files[Ex]
      })))
    }
    let jx = Promise.resolve();

    function Yx(xx) {
      const Ex = jx.then(xx);
      return jx = Ex.catch((() => {})), Ex
    }

    function Sx(xx, Ex) {
      return Yx((async () => {
        const Hx = await Ax(xx, Ex);
        return Hx && void 0 === xx.preset && await vx.h.removeItem(px), Hx
      }))
    }

    function dx(xx, Ex) {
      return Yx((async () => {
        const Hx = await (0, cx.g)(!0);
        return !(null !== Hx && void 0 === Hx.preset && !await vx.h.setItem(px, Hx)) && (null === xx ? (await bx(), !0) : Ax(xx, Ex))
      }))
    }

    function Gx(xx) {
      return Yx((async () => {
        var Ex;
        const Hx = null !== (Ex = await vx.h.getItem(px)) && void 0 !== Ex ? Ex : null;
        return null !== Hx && await Ax(Hx, xx) ? (await vx.h.removeItem(px), Hx) : null
      }))
    }
    async function ux() {
      var xx;
      return null !== (xx = await vx.h.getItem(px)) && void 0 !== xx ? xx : null
    }

    function ax() {
      return Yx((async () => {
        await vx.h.removeItem(px)
      }))
    }

    function Rx(xx, Ex) {
      return Yx((async () => null === await (0, cx.g)(!0) && Ax(xx, Ex)))
    }

    function tx(xx, Ex, Hx) {
      return Yx((async () => JSON.stringify(await (0, cx.g)()) === JSON.stringify(xx) && (null === Ex ? (await bx(), !0) : Ax(Ex, Hx))))
    }
    async function Ax(xx, Ex) {
      const Hx = await vx.h.setItem(cx.e, xx);
      return Hx && Ix(xx, Ex), Hx
    }
    async function bx() {
      await vx.h.removeItem(cx.e), (0, ox.g)(null)
    }

    function Qx() {
      return Yx(bx)
    }

    function nx(xx) {
      return Yx((async () => {
        const Ex = await (0, cx.g)(!0);
        return !(null === Ex || !xx(Ex)) && (await bx(), !0)
      }))
    }

    function wx(xx, Ex) {
      return "active" === Dx(xx, Ex).kind
    }

    function Dx(xx, Ex) {
      var Hx;
      if (null === xx) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, Bx.e)(xx)) return {
        kind: "active"
      };
      if (Fx(xx)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Hx = xx.validation) || void 0 === Hx ? void 0 : Hx.ok) && (xx.validation.failedInGame || !xx.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Ex) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Kx = qx(xx, Ex);
      return !Kx && xx.validation.ok ? {
        kind: "active"
      } : void 0 !== xx.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Kx ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Fx(xx) {
      return !(0, rx.f)(xx.manifest.apiVersion)
    }

    function Xx(xx) {
      return hx ??= xx.Rk((0, Tx.shaderPackTextures)()), hx
    }

    function qx(xx, Ex) {
      var Hx;
      return (null === (Hx = xx.validation) || void 0 === Hx ? void 0 : Hx.headerVersion) !== Xx(Ex)
    }

    function gx(xx) {
      return Yx((async () => {
        const Ex = await (0, cx.g)(!0);
        (null !== xx || null !== Ex && null !== (0, Bx.f)(Ex)) && Ix(Ex, xx)
      }))
    }

    function Vx() {
      return Yx((async () => {
        (0, ox.g)(null)
      }))
    }

    function Ix(xx, Ex) {
      null !== xx && wx(xx, Ex) && !(0, fx.shaderPackPresetTestStopsForcing)(xx) ? (0, ox.g)(null !== (0, Bx.f)(xx) ? "builtIn" : "active") : (0, ox.g)(null)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);