export const id = 263;
export const ids = [263];
export const modules = {
  37603: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      RENDERER_STORAGE_KEY: () => BO,
      checkShaderPackPreset: () => gO,
      parseHarnessParams: () => QO,
      parseShaderPack: () => bO,
      sceneWithWorldParams: () => RO
    });
    const kO = 72e4,
      LO = {
        dawn: 675,
        sunrise: 697.5,
        day: 0,
        midday: 195,
        afternoon: 195,
        evening: 390,
        sunset: 412.5,
        dusk: 390,
        night: 435,
        midnight: 555
      };

    function zO(OO) {
      if (null === OO) return null;
      const yO = OO.trim().toLowerCase();
      if (Object.hasOwn(LO, yO)) return LO[yO];
      const EO = Number(yO);
      if ("" === yO || !Number.isFinite(EO)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(LO).join(", ")}, got "${OO}"`);
      const zO = kO / 1e3;
      return (EO % zO + zO) % zO
    }

    function nO(OO) {
      const yO = OO.get("skyTimePerFrame");
      if (null === yO) return null;
      const EO = Number(yO);
      if ("" === yO || !Number.isFinite(EO) || EO <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${yO}"`);
      if (!OO.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (OO.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return EO
    }
    var dO = EO(5346);
    const BO = "bloxdRenderer";

    function HO(OO) {
      return "babylon" !== OO
    }

    function QO(OO) {
      var yO, EO, kO, LO, dO, QO;
      const gO = new URLSearchParams(OO);
      if (gO.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const wO = gO.get("renderer"),
        DO = null !== wO && void 0 !== wO ? wO : "babylon";
      if ("babylon" !== DO && "lite" !== DO) throw new Error(`Unknown renderer "${DO}" - use babylon or lite`);
      const UO = null !== (yO = gO.get("backend")) && void 0 !== yO ? yO : HO(DO) ? "webgpu" : "webgl";
      if ("webgl" !== UO && "webgpu" !== UO) throw new Error(`Unknown backend "${UO}" - use webgl or webgpu`);
      if (HO(DO) && "webgpu" !== UO) throw new Error(`renderer=${DO} is WebGPU only: drop backend=${UO} or use backend=webgpu`);
      if ("babylon" === DO && "webgl" !== UO) throw new Error(`Babylon draws only on WebGL: drop backend=${UO}, or use renderer=lite for WebGPU`);
      const RO = {};
      for (const [zO, nO] of gO)
        if (zO.startsWith("ls.")) {
          if (zO.slice(3) === BO) throw new Error(`ls.${BO} is not allowed: use renderer=babylon|lite`);
          try {
            RO[zO.slice(3)] = JSON.parse(nO)
          } catch {
            RO[zO.slice(3)] = nO
          }
        } return {
        TO: null !== (EO = gO.get("TO")) && void 0 !== EO ? EO : "smoke",
        backend: UO,
        renderer: DO,
        width: KO(gO.get("w")),
        height: KO(gO.get("h")),
        dN: fO(gO.get("aa")),
        freeRun: null !== (kO = fO(gO.get("freeRun"))) && void 0 !== kO && kO,
        rigOverlay: null !== (LO = fO(gO.get("rigOverlay"))) && void 0 !== LO && LO,
        meshWorkers: null !== (dO = KO(gO.get("meshWorkers"))) && void 0 !== dO ? dO : 1,
        worldSeed: gO.get("worldSeed"),
        worldCenter: cO(gO.get("worldCenter")),
        worldDistance: FO(gO.get("worldDistance")),
        storageOverrides: RO,
        fV: bO(gO),
        packSeconds: VO(gO, "packSeconds", DO),
        packSecondsPerFrame: tO(gO, DO),
        sunDegreesPerFrame: hO(gO.get("sunDegreesPerFrame")),
        skyTime: zO(gO.get("skyTime")),
        skyTimePerFrame: nO(gO),
        skyCellsBench: null !== (QO = fO(gO.get("skyCellsBench"))) && void 0 !== QO && QO
      }
    }

    function hO(OO) {
      if (null === OO) return null;
      const yO = Number(OO);
      if ("" === OO || !Number.isFinite(yO) || yO <= 0 || yO > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${OO}"`);
      return yO
    }

    function VO(OO, yO, EO) {
      const kO = OO.get(yO);
      if (null === kO) return null;
      if ("lite" !== EO) throw new Error(`${yO}= needs renderer=lite: shader packs run on Lite only`);
      const LO = Number(kO);
      if ("" === kO || !Number.isFinite(LO) || LO < 0) throw new Error(`Expected ${yO}= in seconds, 0 or more, got "${kO}"`);
      return LO
    }

    function tO(OO, yO) {
      const EO = VO(OO, "packSecondsPerFrame", yO);
      if (null !== EO && !OO.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return EO
    }

    function gO(OO) {
      if (!OO.has("shaderPackPreset")) return;
      if (null === (0, dO.k)(OO)) throw new Error(`Unknown shaderPackPreset "${OO.get("shaderPackPreset")}" - use ${dO.c.join(", ")}`);
      const yO = wO(OO);
      if (OO.has("shaderPackUrl") || void 0 !== yO) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === yO ? "shaderPackUrl=" : `variants=${yO.trim()}`))
    }

    function wO(OO) {
      var yO;
      return (null !== (yO = OO.get("variants")) && void 0 !== yO ? yO : "").split(",").find((OO => OO.trim().startsWith("liteShaderPack")))
    }

    function bO(OO) {
      var yO;
      const EO = OO.get("shaderPackUrl"),
        kO = null !== (yO = OO.get("shaderPackMode")) && void 0 !== yO ? yO : "strict";
      if (null === EO) {
        if (OO.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== OO.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(OO) {
          return "strict" === OO || "allow" === OO
        }(kO)) throw new Error(`Unknown shaderPackMode "${kO}" - use strict or allow`);
      const LO = wO(OO);
      if (void 0 !== LO) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${LO.trim()}`);
      return {
        url: EO,
        mode: kO
      }
    }
    const DO = [2, 10],
      UO = [2, 3];

    function RO(OO, yO) {
      var EO, kO, LO, zO;
      const nO = yO.worldDistance;
      if (null !== nO) {
        if ("worldgen" !== OO.Xh.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${OO.name}'s world is ${OO.Xh.type}`);
        const [yO, EO] = nO, [kO, LO] = DO, [zO, dO] = UO;
        if (yO < kO || yO > LO || EO < zO || EO > dO) throw new Error(`worldDistance=${yO},${EO} is outside the client's clamp (horizontal ${kO}-${LO}, vertical ${zO}-${dO})`)
      }
      return "worldgen" !== OO.Xh.type || null === yO.worldSeed && null === yO.worldCenter && null === nO ? OO : {
        ...OO,
        Xh: {
          ...OO.Xh,
          seed: null !== (EO = yO.worldSeed) && void 0 !== EO ? EO : OO.Xh.seed,
          center: null !== (kO = yO.worldCenter) && void 0 !== kO ? kO : OO.Xh.center,
          horizontalDistance: null !== (LO = null === nO || void 0 === nO ? void 0 : nO[0]) && void 0 !== LO ? LO : OO.Xh.horizontalDistance,
          verticalDistance: null !== (zO = null === nO || void 0 === nO ? void 0 : nO[1]) && void 0 !== zO ? zO : OO.Xh.verticalDistance
        }
      }
    }

    function KO(OO) {
      if (null === OO) return null;
      const yO = Number(OO);
      if (!Number.isInteger(yO) || yO <= 0) throw new Error(`Expected a positive integer, got "${OO}"`);
      return yO
    }

    function cO(OO) {
      if (null === OO) return null;
      const yO = OO.split(",").map(Number);
      if (3 !== yO.length || yO.some((OO => !Number.isFinite(OO)))) throw new Error(`Expected x,y,z, got "${OO}"`);
      return [yO[0], yO[1], yO[2]]
    }

    function FO(OO) {
      if (null === OO) return null;
      const yO = OO.split(",").map(Number);
      if (2 !== yO.length || yO.some((OO => !Number.isInteger(OO) || OO <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${OO}"`);
      return [yO[0], yO[1]]
    }

    function fO(OO) {
      return null === OO || "" === OO ? null : "0" !== OO && "false" !== OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);