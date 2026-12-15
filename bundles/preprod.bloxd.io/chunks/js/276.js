export const id = 276;
export const ids = [276];
export const modules = {
  38128: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      RENDERER_STORAGE_KEY: () => uD,
      checkShaderPackPreset: () => yD,
      parseHarnessParams: () => zD,
      parseShaderPack: () => rD,
      sceneWithWorldParams: () => LD
    });
    const kD = 72e4,
      sD = {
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

    function UD(DD) {
      if (null === DD) return null;
      const JD = DD.trim().toLowerCase();
      if (Object.hasOwn(sD, JD)) return sD[JD];
      const FD = Number(JD);
      if ("" === JD || !Number.isFinite(FD)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(sD).join(", ")}, got "${DD}"`);
      const UD = kD / 1e3;
      return (FD % UD + UD) % UD
    }

    function xD(DD) {
      const JD = DD.get("skyTimePerFrame");
      if (null === JD) return null;
      const FD = Number(JD);
      if ("" === JD || !Number.isFinite(FD) || FD <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${JD}"`);
      if (!DD.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (DD.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return FD
    }
    var dD = FD(5555);
    const uD = "bloxdRenderer";

    function pD(DD) {
      return "babylon" !== DD
    }

    function zD(DD) {
      var JD, FD, kD, sD, dD, zD;
      const yD = new URLSearchParams(DD);
      if (yD.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const hD = yD.get("renderer"),
        GD = null !== hD && void 0 !== hD ? hD : "babylon";
      if ("babylon" !== GD && "lite" !== GD) throw new Error(`Unknown renderer "${GD}" - use babylon or lite`);
      const BD = null !== (JD = yD.get("backend")) && void 0 !== JD ? JD : pD(GD) ? "webgpu" : "webgl";
      if ("webgl" !== BD && "webgpu" !== BD) throw new Error(`Unknown backend "${BD}" - use webgl or webgpu`);
      if (pD(GD) && "webgpu" !== BD) throw new Error(`renderer=${GD} is WebGPU only: drop backend=${BD} or use backend=webgpu`);
      if ("babylon" === GD && "webgl" !== BD) throw new Error(`Babylon draws only on WebGL: drop backend=${BD}, or use renderer=lite for WebGPU`);
      const LD = {};
      for (const [UD, xD] of yD)
        if (UD.startsWith("ls.")) {
          if (UD.slice(3) === uD) throw new Error(`ls.${uD} is not allowed: use renderer=babylon|lite`);
          try {
            LD[UD.slice(3)] = JSON.parse(xD)
          } catch {
            LD[UD.slice(3)] = xD
          }
        } return {
        OF: null !== (FD = yD.get("OF")) && void 0 !== FD ? FD : "smoke",
        backend: BD,
        renderer: GD,
        width: SD(yD.get("w")),
        height: SD(yD.get("h")),
        EY: qD(yD.get("aa")),
        freeRun: null !== (kD = qD(yD.get("freeRun"))) && void 0 !== kD && kD,
        rigOverlay: null !== (sD = qD(yD.get("rigOverlay"))) && void 0 !== sD && sD,
        meshWorkers: null !== (dD = SD(yD.get("meshWorkers"))) && void 0 !== dD ? dD : 1,
        worldSeed: yD.get("worldSeed"),
        worldCenter: fD(yD.get("worldCenter")),
        worldDistance: nD(yD.get("worldDistance")),
        storageOverrides: LD,
        Ct: rD(yD),
        packSeconds: tD(yD, "packSeconds", GD),
        packSecondsPerFrame: eD(yD, GD),
        sunDegreesPerFrame: jD(yD.get("sunDegreesPerFrame")),
        skyTime: UD(yD.get("skyTime")),
        skyTimePerFrame: xD(yD),
        skyCellsBench: null !== (zD = qD(yD.get("skyCellsBench"))) && void 0 !== zD && zD
      }
    }

    function jD(DD) {
      if (null === DD) return null;
      const JD = Number(DD);
      if ("" === DD || !Number.isFinite(JD) || JD <= 0 || JD > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${DD}"`);
      return JD
    }

    function tD(DD, JD, FD) {
      const kD = DD.get(JD);
      if (null === kD) return null;
      if ("lite" !== FD) throw new Error(`${JD}= needs renderer=lite: shader packs run on Lite only`);
      const sD = Number(kD);
      if ("" === kD || !Number.isFinite(sD) || sD < 0) throw new Error(`Expected ${JD}= in seconds, 0 or more, got "${kD}"`);
      return sD
    }

    function eD(DD, JD) {
      const FD = tD(DD, "packSecondsPerFrame", JD);
      if (null !== FD && !DD.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return FD
    }

    function yD(DD) {
      if (!DD.has("shaderPackPreset")) return;
      if (null === (0, dD.g)(DD)) throw new Error(`Unknown shaderPackPreset "${DD.get("shaderPackPreset")}" - use ${dD.b.join(", ")}`);
      const JD = hD(DD);
      if (DD.has("shaderPackUrl") || void 0 !== JD) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === JD ? "shaderPackUrl=" : `variants=${JD.trim()}`))
    }

    function hD(DD) {
      var JD;
      return (null !== (JD = DD.get("variants")) && void 0 !== JD ? JD : "").split(",").find((DD => DD.trim().startsWith("liteShaderPack")))
    }

    function rD(DD) {
      var JD;
      const FD = DD.get("shaderPackUrl"),
        kD = null !== (JD = DD.get("shaderPackMode")) && void 0 !== JD ? JD : "strict";
      if (null === FD) {
        if (DD.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== DD.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(DD) {
          return "strict" === DD || "allow" === DD
        }(kD)) throw new Error(`Unknown shaderPackMode "${kD}" - use strict or allow`);
      const sD = hD(DD);
      if (void 0 !== sD) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${sD.trim()}`);
      return {
        url: FD,
        mode: kD
      }
    }
    const GD = [2, 10],
      BD = [2, 3];

    function LD(DD, JD) {
      var FD, kD, sD, UD;
      const xD = JD.worldDistance;
      if (null !== xD) {
        if ("worldgen" !== DD.Rj.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${DD.name}'s world is ${DD.Rj.type}`);
        const [JD, FD] = xD, [kD, sD] = GD, [UD, dD] = BD;
        if (JD < kD || JD > sD || FD < UD || FD > dD) throw new Error(`worldDistance=${JD},${FD} is outside the client's clamp (horizontal ${kD}-${sD}, vertical ${UD}-${dD})`)
      }
      return "worldgen" !== DD.Rj.type || null === JD.worldSeed && null === JD.worldCenter && null === xD ? DD : {
        ...DD,
        Rj: {
          ...DD.Rj,
          seed: null !== (FD = JD.worldSeed) && void 0 !== FD ? FD : DD.Rj.seed,
          center: null !== (kD = JD.worldCenter) && void 0 !== kD ? kD : DD.Rj.center,
          horizontalDistance: null !== (sD = null === xD || void 0 === xD ? void 0 : xD[0]) && void 0 !== sD ? sD : DD.Rj.horizontalDistance,
          verticalDistance: null !== (UD = null === xD || void 0 === xD ? void 0 : xD[1]) && void 0 !== UD ? UD : DD.Rj.verticalDistance
        }
      }
    }

    function SD(DD) {
      if (null === DD) return null;
      const JD = Number(DD);
      if (!Number.isInteger(JD) || JD <= 0) throw new Error(`Expected a positive integer, got "${DD}"`);
      return JD
    }

    function fD(DD) {
      if (null === DD) return null;
      const JD = DD.split(",").map(Number);
      if (3 !== JD.length || JD.some((DD => !Number.isFinite(DD)))) throw new Error(`Expected x,y,z, got "${DD}"`);
      return [JD[0], JD[1], JD[2]]
    }

    function nD(DD) {
      if (null === DD) return null;
      const JD = DD.split(",").map(Number);
      if (2 !== JD.length || JD.some((DD => !Number.isInteger(DD) || DD <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${DD}"`);
      return [JD[0], JD[1]]
    }

    function qD(DD) {
      return null === DD || "" === DD ? null : "0" !== DD && "false" !== DD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);