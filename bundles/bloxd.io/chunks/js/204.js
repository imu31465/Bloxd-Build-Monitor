export const id = 204;
export const ids = [204];
export const modules = {
  10423: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      forgetOwnShaderPack: () => DU,
      forgetShaderPackActiveHint: () => YU,
      isOtherApiVersion: () => EU,
      isShaderPackActive: () => XU,
      loadOwnShaderPack: () => HU,
      pageShaderPackValidationVersion: () => BU,
      reconcileStoredShaderPackHint: () => rU,
      removeShaderPack: () => cU,
      removeShaderPackIf: () => NU,
      replaceShaderPack: () => RU,
      restoreOwnShaderPack: () => tU,
      saveShaderPack: () => zU,
      shaderPackNeedsCheck: () => ZU,
      storedPackOutcome: () => oU,
      storedShaderPackFiles: () => JU,
      switchShaderPack: () => fU,
      toStoredShaderPack: () => lU
    });
    var nU = eU(5865),
      FU = eU(5860),
      OU = eU(32),
      pU = eU(5835),
      KU = eU(1118),
      TU = eU(5881),
      wU = eU(5877),
      qU = eU(5899);
    const uU = "shaderPackOwn";
    let AU = null;

    function lU(UU, jU, eU) {
      return {
        manifest: UU.manifest,
        files: (0, nU.x)(UU.files),
        validation: jU,
        ...eU && {
          listing: eU
        }
      }
    }

    function JU(UU) {
      return Object.keys(UU.files).map((jU => ({
        path: jU,
        source: UU.files[jU]
      })))
    }
    let WU = Promise.resolve();

    function aU(UU) {
      const jU = WU.then(UU);
      return WU = jU.catch((() => {})), jU
    }

    function zU(UU, jU) {
      return aU((async () => {
        const eU = await LU(UU, jU);
        return eU && void 0 === UU.preset && await OU.d.removeItem(uU), eU
      }))
    }

    function fU(UU, jU) {
      return aU((async () => {
        const eU = await (0, wU.e)(!0);
        return !(null !== eU && void 0 === eU.preset && !await OU.d.setItem(uU, eU)) && (null === UU ? (await SU(), !0) : LU(UU, jU))
      }))
    }

    function tU(UU) {
      return aU((async () => {
        var jU;
        const eU = null !== (jU = await OU.d.getItem(uU)) && void 0 !== jU ? jU : null;
        return null !== eU && await LU(eU, UU) ? (await OU.d.removeItem(uU), eU) : null
      }))
    }
    async function HU() {
      var UU;
      return null !== (UU = await OU.d.getItem(uU)) && void 0 !== UU ? UU : null
    }

    function DU() {
      return aU((async () => {
        await OU.d.removeItem(uU)
      }))
    }

    function RU(UU, jU, eU) {
      return aU((async () => JSON.stringify(await (0, wU.e)()) === JSON.stringify(UU) && (null === jU ? (await SU(), !0) : LU(jU, eU))))
    }
    async function LU(UU, jU) {
      const eU = await OU.d.setItem(wU.c, UU);
      return eU && IU(UU, jU), eU
    }
    async function SU() {
      await OU.d.removeItem(wU.c), (0, KU.l)(null)
    }

    function cU() {
      return aU(SU)
    }

    function NU(UU) {
      return aU((async () => {
        const jU = await (0, wU.e)(!0);
        return !(null === jU || !UU(jU)) && (await SU(), !0)
      }))
    }

    function XU(UU, jU) {
      return "active" === oU(UU, jU).kind
    }

    function oU(UU, jU) {
      var eU;
      if (null === UU) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, pU.f)(UU)) return {
        kind: "active"
      };
      if (EU(UU)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (eU = UU.validation) || void 0 === eU ? void 0 : eU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === jU) return {
        kind: "none",
        reason: "noCompiler"
      };
      const nU = ZU(UU, jU);
      return !nU && UU.validation.ok ? {
        kind: "active"
      } : void 0 !== UU.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: nU ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function EU(UU) {
      return !(0, FU.i)(UU.manifest.apiVersion)
    }

    function BU(UU) {
      return AU ??= UU.QG((0, qU.shaderPackTextures)()), AU
    }

    function ZU(UU, jU) {
      var eU;
      return (null === (eU = UU.validation) || void 0 === eU ? void 0 : eU.headerVersion) !== BU(jU)
    }

    function rU(UU) {
      return aU((async () => {
        const jU = await (0, wU.e)(!0);
        (null !== UU || null !== jU && null !== (0, pU.j)(jU)) && IU(jU, UU)
      }))
    }

    function YU() {
      return aU((async () => {
        (0, KU.l)(null)
      }))
    }

    function IU(UU, jU) {
      null !== UU && XU(UU, jU) && !(0, TU.shaderPackPresetTestStopsForcing)(UU) ? (0, KU.l)(null !== (0, pU.j)(UU) ? "builtIn" : "active") : (0, KU.l)(null)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);