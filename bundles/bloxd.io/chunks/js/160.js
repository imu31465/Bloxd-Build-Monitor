export const id = 160;
export const ids = [159, 160];
export const modules = {
  7633: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      forgetShaderPackActiveHint: () => BX,
      isOtherApiVersion: () => WX,
      isShaderPackActive: () => uX,
      isShaderPackChangePending: () => zX,
      markShaderPackChangePending: () => SX,
      pageShaderPackValidationVersion: () => ZX,
      reconcileStoredShaderPackHint: () => pX,
      removeShaderPack: () => TX,
      replaceShaderPack: () => eX,
      saveShaderPack: () => NX,
      shaderPackNeedsCheck: () => JX,
      storedPackOutcome: () => jX,
      storedShaderPackFiles: () => hX,
      toStoredShaderPack: () => dX
    });
    var fX = CX(5929),
      aX = CX(5922),
      nX = CX(34),
      AX = CX(4694),
      oX = CX(7642),
      iX = CX(7604);
    const LX = "shaderPackChangePending";
    let cX = null;

    function dX(XX, RX, CX) {
      return {
        manifest: XX.manifest,
        files: (0, fX.y)(XX.files),
        validation: RX,
        ...CX && {
          listing: CX
        }
      }
    }

    function hX(XX) {
      return Object.keys(XX.files).map((RX => ({
        path: RX,
        source: XX.files[RX]
      })))
    }
    let PX = Promise.resolve();

    function GX(XX) {
      const RX = PX.then(XX);
      return PX = RX.catch((() => {})), RX
    }

    function NX(XX, RX) {
      return GX((() => bX(XX, RX)))
    }

    function eX(XX, RX, CX) {
      return GX((async () => JSON.stringify(await (0, oX.f)()) === JSON.stringify(XX) && (null === RX ? (await QX(), !0) : bX(RX, CX))))
    }
    async function bX(XX, RX) {
      const CX = await nX.g.setItem(oX.b, XX);
      return CX && VX(XX, RX), CX
    }
    async function QX() {
      await nX.g.removeItem(oX.b), nX.k.removeItem(AX.e)
    }

    function TX() {
      return GX(QX)
    }

    function uX(XX, RX) {
      return "active" === jX(XX, RX).kind
    }

    function jX(XX, RX) {
      var CX;
      return null === XX ? {
        kind: "none",
        reason: "nothingStored"
      } : WX(XX) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.ok) || XX.validation.fromRecheck ? null === RX ? {
        kind: "none",
        reason: "noCompiler"
      } : JX(XX, RX) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : XX.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function SX() {
      nX.m.setItem(LX, performance.timeOrigin)
    }

    function zX() {
      return nX.m.getItem(LX) === performance.timeOrigin
    }

    function WX(XX) {
      return !(0, aX.e)(XX.manifest.apiVersion)
    }

    function ZX(XX) {
      return cX ??= XX.jF((0, iX.shaderPackTextures)()), cX
    }

    function JX(XX, RX) {
      var CX;
      return (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.headerVersion) !== ZX(RX)
    }

    function pX(XX) {
      return GX((async () => {
        VX(await (0, oX.f)(!0), XX)
      }))
    }

    function BX() {
      return GX((async () => {
        nX.k.removeItem(AX.e)
      }))
    }

    function VX(XX, RX) {
      uX(XX, RX) ? nX.k.setItem(AX.e, !0) : nX.k.removeItem(AX.e)
    }
  },
  7604: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      loadShaderPackTextures: () => AX,
      shaderPackTextures: () => oX
    });
    var fX = CX(5929);
    let aX = null,
      nX = null;

    function AX() {
      return nX ??= Promise.all([CX.e(85), CX.e(126)]).then((() => CX(42469))).then((XX => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: RX,
          textureNameToIndex: CX,
          textureAnimationData: nX
        } = XX;
        return aX ??= (0, fX.i)(CX, nX, RX), aX
      })), nX
    }

    function oX() {
      if (null === aX) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);