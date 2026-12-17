export const id = 204;
export const ids = [204];
export const modules = {
  10096: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      forgetOwnShaderPack: () => ZO,
      forgetShaderPackActiveHint: () => fO,
      isOtherApiVersion: () => yO,
      isShaderPackActive: () => jO,
      loadOwnShaderPack: () => CO,
      pageShaderPackValidationVersion: () => iO,
      reconcileStoredShaderPackHint: () => WO,
      removeShaderPack: () => AO,
      removeShaderPackIf: () => RO,
      replaceShaderPack: () => KO,
      restoreOwnShaderPack: () => wO,
      saveShaderPack: () => XO,
      shaderPackNeedsCheck: () => YO,
      storedPackOutcome: () => eO,
      storedShaderPackFiles: () => EO,
      switchShaderPack: () => pO,
      toStoredShaderPack: () => zO
    });
    var TO = MO(5677),
      SO = MO(5672),
      HO = MO(27),
      IO = MO(5641),
      uO = MO(1039),
      kO = MO(5691),
      aO = MO(5689),
      QO = MO(5714);
    const LO = "shaderPackOwn";
    let gO = null;

    function zO(OO, DO, MO) {
      return {
        manifest: OO.manifest,
        files: (0, TO.v)(OO.files),
        validation: DO,
        ...MO && {
          listing: MO
        }
      }
    }

    function EO(OO) {
      return Object.keys(OO.files).map((DO => ({
        path: DO,
        source: OO.files[DO]
      })))
    }
    let PO = Promise.resolve();

    function xO(OO) {
      const DO = PO.then(OO);
      return PO = DO.catch((() => {})), DO
    }

    function XO(OO, DO) {
      return xO((async () => {
        const MO = await UO(OO, DO);
        return MO && void 0 === OO.preset && await HO.f.removeItem(LO), MO
      }))
    }

    function pO(OO, DO) {
      return xO((async () => {
        const MO = await (0, aO.f)(!0);
        return !(null !== MO && void 0 === MO.preset && !await HO.f.setItem(LO, MO)) && (null === OO ? (await sO(), !0) : UO(OO, DO))
      }))
    }

    function wO(OO) {
      return xO((async () => {
        var DO;
        const MO = null !== (DO = await HO.f.getItem(LO)) && void 0 !== DO ? DO : null;
        return null !== MO && await UO(MO, OO) ? (await HO.f.removeItem(LO), MO) : null
      }))
    }
    async function CO() {
      var OO;
      return null !== (OO = await HO.f.getItem(LO)) && void 0 !== OO ? OO : null
    }

    function ZO() {
      return xO((async () => {
        await HO.f.removeItem(LO)
      }))
    }

    function KO(OO, DO, MO) {
      return xO((async () => JSON.stringify(await (0, aO.f)()) === JSON.stringify(OO) && (null === DO ? (await sO(), !0) : UO(DO, MO))))
    }
    async function UO(OO, DO) {
      const MO = await HO.f.setItem(aO.c, OO);
      return MO && NO(OO, DO), MO
    }
    async function sO() {
      await HO.f.removeItem(aO.c), (0, uO.i)(null)
    }

    function AO() {
      return xO(sO)
    }

    function RO(OO) {
      return xO((async () => {
        const DO = await (0, aO.f)(!0);
        return !(null === DO || !OO(DO)) && (await sO(), !0)
      }))
    }

    function jO(OO, DO) {
      return "active" === eO(OO, DO).kind
    }

    function eO(OO, DO) {
      var MO;
      if (null === OO) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, IO.g)(OO)) return {
        kind: "active"
      };
      if (yO(OO)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (MO = OO.validation) || void 0 === MO ? void 0 : MO.ok) && (OO.validation.failedInGame || !OO.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === DO) return {
        kind: "none",
        reason: "noCompiler"
      };
      const TO = YO(OO, DO);
      return !TO && OO.validation.ok ? {
        kind: "active"
      } : void 0 !== OO.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: TO ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function yO(OO) {
      return !(0, SO.k)(OO.manifest.apiVersion)
    }

    function iO(OO) {
      return gO ??= OO.eW((0, QO.shaderPackTextures)()), gO
    }

    function YO(OO, DO) {
      var MO;
      return (null === (MO = OO.validation) || void 0 === MO ? void 0 : MO.headerVersion) !== iO(DO)
    }

    function WO(OO) {
      return xO((async () => {
        const DO = await (0, aO.f)(!0);
        (null !== OO || null !== DO && null !== (0, IO.j)(DO)) && NO(DO, OO)
      }))
    }

    function fO() {
      return xO((async () => {
        (0, uO.i)(null)
      }))
    }

    function NO(OO, DO) {
      null !== OO && jO(OO, DO) && !(0, kO.shaderPackPresetTestStopsForcing)(OO) ? (0, uO.i)(null !== (0, IO.j)(OO) ? "builtIn" : "active") : (0, uO.i)(null)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);