export const id = 286;
export const ids = [286];
export const modules = {
  39038: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      RENDERER_STORAGE_KEY: () => TU,
      checkShaderPackPreset: () => JU,
      parseHarnessParams: () => qU,
      parseShaderPack: () => aU,
      sceneWithWorldParams: () => tU
    });
    const nU = 72e4,
      FU = {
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

    function OU(UU) {
      if (null === UU) return null;
      const jU = UU.trim().toLowerCase();
      if (Object.hasOwn(FU, jU)) return FU[jU];
      const eU = Number(jU);
      if ("" === jU || !Number.isFinite(eU)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(FU).join(", ")}, got "${UU}"`);
      const OU = nU / 1e3;
      return (eU % OU + OU) % OU
    }

    function pU(UU) {
      const jU = UU.get("skyTimePerFrame");
      if (null === jU) return null;
      const eU = Number(jU);
      if ("" === jU || !Number.isFinite(eU) || eU <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${jU}"`);
      if (!UU.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (UU.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return eU
    }
    var KU = eU(5829);
    const TU = "bloxdRenderer";

    function wU(UU) {
      return "babylon" !== UU
    }

    function qU(UU) {
      var jU, eU, nU, FU, KU, qU;
      const JU = new URLSearchParams(UU);
      if (JU.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const WU = JU.get("renderer"),
        zU = null !== WU && void 0 !== WU ? WU : "babylon";
      if ("babylon" !== zU && "lite" !== zU) throw new Error(`Unknown renderer "${zU}" - use babylon or lite`);
      const fU = null !== (jU = JU.get("backend")) && void 0 !== jU ? jU : wU(zU) ? "webgpu" : "webgl";
      if ("webgl" !== fU && "webgpu" !== fU) throw new Error(`Unknown backend "${fU}" - use webgl or webgpu`);
      if (wU(zU) && "webgpu" !== fU) throw new Error(`renderer=${zU} is WebGPU only: drop backend=${fU} or use backend=webgpu`);
      if ("babylon" === zU && "webgl" !== fU) throw new Error(`Babylon draws only on WebGL: drop backend=${fU}, or use renderer=lite for WebGPU`);
      const tU = {};
      for (const [OU, pU] of JU)
        if (OU.startsWith("ls.")) {
          if (OU.slice(3) === TU) throw new Error(`ls.${TU} is not allowed: use renderer=babylon|lite`);
          try {
            tU[OU.slice(3)] = JSON.parse(pU)
          } catch {
            tU[OU.slice(3)] = pU
          }
        } return {
        OF: null !== (eU = JU.get("OF")) && void 0 !== eU ? eU : "smoke",
        backend: fU,
        renderer: zU,
        width: HU(JU.get("w")),
        height: HU(JU.get("h")),
        mG: LU(JU.get("aa")),
        freeRun: null !== (nU = LU(JU.get("freeRun"))) && void 0 !== nU && nU,
        rigOverlay: null !== (FU = LU(JU.get("rigOverlay"))) && void 0 !== FU && FU,
        meshWorkers: null !== (KU = HU(JU.get("meshWorkers"))) && void 0 !== KU ? KU : 1,
        worldSeed: JU.get("worldSeed"),
        worldCenter: DU(JU.get("worldCenter")),
        worldDistance: RU(JU.get("worldDistance")),
        storageOverrides: tU,
        XA: aU(JU),
        packSeconds: AU(JU, "packSeconds", zU),
        packSecondsPerFrame: lU(JU, zU),
        sunDegreesPerFrame: uU(JU.get("sunDegreesPerFrame")),
        skyTime: OU(JU.get("skyTime")),
        skyTimePerFrame: pU(JU),
        skyCellsBench: null !== (qU = LU(JU.get("skyCellsBench"))) && void 0 !== qU && qU
      }
    }

    function uU(UU) {
      if (null === UU) return null;
      const jU = Number(UU);
      if ("" === UU || !Number.isFinite(jU) || jU <= 0 || jU > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${UU}"`);
      return jU
    }

    function AU(UU, jU, eU) {
      const nU = UU.get(jU);
      if (null === nU) return null;
      if ("lite" !== eU) throw new Error(`${jU}= needs renderer=lite: shader packs run on Lite only`);
      const FU = Number(nU);
      if ("" === nU || !Number.isFinite(FU) || FU < 0) throw new Error(`Expected ${jU}= in seconds, 0 or more, got "${nU}"`);
      return FU
    }

    function lU(UU, jU) {
      const eU = AU(UU, "packSecondsPerFrame", jU);
      if (null !== eU && !UU.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return eU
    }

    function JU(UU) {
      if (!UU.has("shaderPackPreset")) return;
      if (null === (0, KU.g)(UU)) throw new Error(`Unknown shaderPackPreset "${UU.get("shaderPackPreset")}" - use ${KU.b.join(", ")}`);
      const jU = WU(UU);
      if (UU.has("shaderPackUrl") || void 0 !== jU) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === jU ? "shaderPackUrl=" : `variants=${jU.trim()}`))
    }

    function WU(UU) {
      var jU;
      return (null !== (jU = UU.get("variants")) && void 0 !== jU ? jU : "").split(",").find((UU => UU.trim().startsWith("liteShaderPack")))
    }

    function aU(UU) {
      var jU;
      const eU = UU.get("shaderPackUrl"),
        nU = null !== (jU = UU.get("shaderPackMode")) && void 0 !== jU ? jU : "strict";
      if (null === eU) {
        if (UU.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== UU.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(UU) {
          return "strict" === UU || "allow" === UU
        }(nU)) throw new Error(`Unknown shaderPackMode "${nU}" - use strict or allow`);
      const FU = WU(UU);
      if (void 0 !== FU) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${FU.trim()}`);
      return {
        url: eU,
        mode: nU
      }
    }
    const zU = [2, 10],
      fU = [2, 3];

    function tU(UU, jU) {
      var eU, nU, FU, OU;
      const pU = jU.worldDistance;
      if (null !== pU) {
        if ("worldgen" !== UU.Cu.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${UU.name}'s world is ${UU.Cu.type}`);
        const [jU, eU] = pU, [nU, FU] = zU, [OU, KU] = fU;
        if (jU < nU || jU > FU || eU < OU || eU > KU) throw new Error(`worldDistance=${jU},${eU} is outside the client's clamp (horizontal ${nU}-${FU}, vertical ${OU}-${KU})`)
      }
      return "worldgen" !== UU.Cu.type || null === jU.worldSeed && null === jU.worldCenter && null === pU ? UU : {
        ...UU,
        Cu: {
          ...UU.Cu,
          seed: null !== (eU = jU.worldSeed) && void 0 !== eU ? eU : UU.Cu.seed,
          center: null !== (nU = jU.worldCenter) && void 0 !== nU ? nU : UU.Cu.center,
          horizontalDistance: null !== (FU = null === pU || void 0 === pU ? void 0 : pU[0]) && void 0 !== FU ? FU : UU.Cu.horizontalDistance,
          verticalDistance: null !== (OU = null === pU || void 0 === pU ? void 0 : pU[1]) && void 0 !== OU ? OU : UU.Cu.verticalDistance
        }
      }
    }

    function HU(UU) {
      if (null === UU) return null;
      const jU = Number(UU);
      if (!Number.isInteger(jU) || jU <= 0) throw new Error(`Expected a positive integer, got "${UU}"`);
      return jU
    }

    function DU(UU) {
      if (null === UU) return null;
      const jU = UU.split(",").map(Number);
      if (3 !== jU.length || jU.some((UU => !Number.isFinite(UU)))) throw new Error(`Expected x,y,z, got "${UU}"`);
      return [jU[0], jU[1], jU[2]]
    }

    function RU(UU) {
      if (null === UU) return null;
      const jU = UU.split(",").map(Number);
      if (2 !== jU.length || jU.some((UU => !Number.isInteger(UU) || UU <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${UU}"`);
      return [jU[0], jU[1]]
    }

    function LU(UU) {
      return null === UU || "" === UU ? null : "0" !== UU && "false" !== UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);