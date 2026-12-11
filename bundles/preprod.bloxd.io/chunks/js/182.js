export const id = 182;
export const ids = [182];
export const modules = {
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