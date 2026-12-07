export const id = 167;
export const ids = [167];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);