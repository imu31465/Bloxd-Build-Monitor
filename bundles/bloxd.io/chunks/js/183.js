export const id = 183;
export const ids = [183];
export const modules = {
  9471: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      forgetOwnShaderPack: () => AY,
      forgetShaderPackActiveHint: () => uY,
      isOtherApiVersion: () => dY,
      isShaderPackActive: () => hY,
      loadOwnShaderPack: () => GY,
      pageShaderPackValidationVersion: () => gY,
      reconcileStoredShaderPackHint: () => iY,
      removeShaderPack: () => jY,
      removeShaderPackIf: () => cY,
      replaceShaderPack: () => mY,
      restoreOwnShaderPack: () => DY,
      saveShaderPack: () => KY,
      saveShaderPackIfNone: () => LY,
      shaderPackNeedsCheck: () => zY,
      storedPackOutcome: () => wY,
      storedShaderPackFiles: () => oY,
      switchShaderPack: () => eY,
      toStoredShaderPack: () => CY
    });
    var lY = bY(5525),
      HY = bY(5517),
      vY = bY(29),
      qY = bY(5481),
      BY = bY(1124),
      VY = bY(5542),
      yY = bY(5536),
      pY = bY(5552);
    const ZY = "shaderPackOwn";
    let fY = null;

    function CY(YY, QY, bY) {
      return {
        manifest: YY.manifest,
        files: (0, lY.v)(YY.files),
        validation: QY,
        ...bY && {
          listing: bY
        }
      }
    }

    function oY(YY) {
      return Object.keys(YY.files).map((QY => ({
        path: QY,
        source: YY.files[QY]
      })))
    }
    let FY = Promise.resolve();

    function xY(YY) {
      const QY = FY.then(YY);
      return FY = QY.catch((() => {})), QY
    }

    function KY(YY, QY) {
      return xY((async () => {
        const bY = await PY(YY, QY);
        return bY && void 0 === YY.preset && await vY.h.removeItem(ZY), bY
      }))
    }

    function eY(YY, QY) {
      return xY((async () => {
        const bY = await (0, yY.g)(!0);
        return !(null !== bY && void 0 === bY.preset && !await vY.h.setItem(ZY, bY)) && (null === YY ? (await rY(), !0) : PY(YY, QY))
      }))
    }

    function DY(YY) {
      return xY((async () => {
        var QY;
        const bY = null !== (QY = await vY.h.getItem(ZY)) && void 0 !== QY ? QY : null;
        return null !== bY && await PY(bY, YY) ? (await vY.h.removeItem(ZY), bY) : null
      }))
    }
    async function GY() {
      var YY;
      return null !== (YY = await vY.h.getItem(ZY)) && void 0 !== YY ? YY : null
    }

    function AY() {
      return xY((async () => {
        await vY.h.removeItem(ZY)
      }))
    }

    function LY(YY, QY) {
      return xY((async () => null === await (0, yY.g)(!0) && PY(YY, QY)))
    }

    function mY(YY, QY, bY) {
      return xY((async () => JSON.stringify(await (0, yY.g)()) === JSON.stringify(YY) && (null === QY ? (await rY(), !0) : PY(QY, bY))))
    }
    async function PY(YY, QY) {
      const bY = await vY.h.setItem(yY.c, YY);
      return bY && OY(YY, QY), bY
    }
    async function rY() {
      await vY.h.removeItem(yY.c), (0, BY.k)(null)
    }

    function jY() {
      return xY(rY)
    }

    function cY(YY) {
      return xY((async () => {
        const QY = await (0, yY.g)(!0);
        return !(null === QY || !YY(QY)) && (await rY(), !0)
      }))
    }

    function hY(YY, QY) {
      return "active" === wY(YY, QY).kind
    }

    function wY(YY, QY) {
      var bY;
      if (null === YY) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, qY.f)(YY)) return {
        kind: "active"
      };
      if (dY(YY)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (bY = YY.validation) || void 0 === bY ? void 0 : bY.ok) && (YY.validation.failedInGame || !YY.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === QY) return {
        kind: "none",
        reason: "noCompiler"
      };
      const lY = zY(YY, QY);
      return !lY && YY.validation.ok ? {
        kind: "active"
      } : void 0 !== YY.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: lY ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function dY(YY) {
      return !(0, HY.h)(YY.manifest.apiVersion)
    }

    function gY(YY) {
      return fY ??= YY.BX((0, pY.shaderPackTextures)()), fY
    }

    function zY(YY, QY) {
      var bY;
      return (null === (bY = YY.validation) || void 0 === bY ? void 0 : bY.headerVersion) !== gY(QY)
    }

    function iY(YY) {
      return xY((async () => {
        const QY = await (0, yY.g)(!0);
        (null !== YY || null !== QY && null !== (0, qY.h)(QY)) && OY(QY, YY)
      }))
    }

    function uY() {
      return xY((async () => {
        (0, BY.k)(null)
      }))
    }

    function OY(YY, QY) {
      null !== YY && hY(YY, QY) && !(0, VY.shaderPackPresetTestStopsForcing)(YY) ? (0, BY.k)(null !== (0, qY.h)(YY) ? "builtIn" : "active") : (0, BY.k)(null)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);