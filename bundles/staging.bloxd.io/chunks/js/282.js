export const id = 282;
export const ids = [282];
export const modules = {
  38496: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      RENDERER_STORAGE_KEY: () => wI,
      checkShaderPackPreset: () => PI,
      parseHarnessParams: () => uI,
      parseShaderPack: () => LI,
      sceneWithWorldParams: () => qI
    });
    const pI = 72e4,
      rI = {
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

    function mI(II) {
      if (null === II) return null;
      const JI = II.trim().toLowerCase();
      if (Object.hasOwn(rI, JI)) return rI[JI];
      const iI = Number(JI);
      if ("" === JI || !Number.isFinite(iI)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(rI).join(", ")}, got "${II}"`);
      const mI = pI / 1e3;
      return (iI % mI + mI) % mI
    }

    function EI(II) {
      const JI = II.get("skyTimePerFrame");
      if (null === JI) return null;
      const iI = Number(JI);
      if ("" === JI || !Number.isFinite(iI) || iI <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${JI}"`);
      if (!II.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (II.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return iI
    }
    var gI = iI(5807);
    const wI = "bloxdRenderer";

    function MI(II) {
      return "babylon" !== II
    }

    function uI(II) {
      var JI, iI, pI, rI, gI, uI;
      const PI = new URLSearchParams(II);
      if (PI.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const DI = PI.get("renderer"),
        XI = null !== DI && void 0 !== DI ? DI : "babylon";
      if ("babylon" !== XI && "lite" !== XI) throw new Error(`Unknown renderer "${XI}" - use babylon or lite`);
      const HI = null !== (JI = PI.get("backend")) && void 0 !== JI ? JI : MI(XI) ? "webgpu" : "webgl";
      if ("webgl" !== HI && "webgpu" !== HI) throw new Error(`Unknown backend "${HI}" - use webgl or webgpu`);
      if (MI(XI) && "webgpu" !== HI) throw new Error(`renderer=${XI} is WebGPU only: drop backend=${HI} or use backend=webgpu`);
      if ("babylon" === XI && "webgl" !== HI) throw new Error(`Babylon draws only on WebGL: drop backend=${HI}, or use renderer=lite for WebGPU`);
      const qI = {};
      for (const [mI, EI] of PI)
        if (mI.startsWith("ls.")) {
          if (mI.slice(3) === wI) throw new Error(`ls.${wI} is not allowed: use renderer=babylon|lite`);
          try {
            qI[mI.slice(3)] = JSON.parse(EI)
          } catch {
            qI[mI.slice(3)] = EI
          }
        } return {
        ip: null !== (iI = PI.get("ip")) && void 0 !== iI ? iI : "smoke",
        backend: HI,
        renderer: XI,
        width: hI(PI.get("w")),
        height: hI(PI.get("h")),
        xG: yI(PI.get("aa")),
        freeRun: null !== (pI = yI(PI.get("freeRun"))) && void 0 !== pI && pI,
        rigOverlay: null !== (rI = yI(PI.get("rigOverlay"))) && void 0 !== rI && rI,
        meshWorkers: null !== (gI = hI(PI.get("meshWorkers"))) && void 0 !== gI ? gI : 1,
        worldSeed: PI.get("worldSeed"),
        worldCenter: ZI(PI.get("worldCenter")),
        worldDistance: KI(PI.get("worldDistance")),
        storageOverrides: qI,
        jk: LI(PI),
        packSeconds: kI(PI, "packSeconds", XI),
        packSecondsPerFrame: eI(PI, XI),
        sunDegreesPerFrame: xI(PI.get("sunDegreesPerFrame")),
        skyTime: mI(PI.get("skyTime")),
        skyTimePerFrame: EI(PI),
        skyCellsBench: null !== (uI = yI(PI.get("skyCellsBench"))) && void 0 !== uI && uI
      }
    }

    function xI(II) {
      if (null === II) return null;
      const JI = Number(II);
      if ("" === II || !Number.isFinite(JI) || JI <= 0 || JI > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${II}"`);
      return JI
    }

    function kI(II, JI, iI) {
      const pI = II.get(JI);
      if (null === pI) return null;
      if ("lite" !== iI) throw new Error(`${JI}= needs renderer=lite: shader packs run on Lite only`);
      const rI = Number(pI);
      if ("" === pI || !Number.isFinite(rI) || rI < 0) throw new Error(`Expected ${JI}= in seconds, 0 or more, got "${pI}"`);
      return rI
    }

    function eI(II, JI) {
      const iI = kI(II, "packSecondsPerFrame", JI);
      if (null !== iI && !II.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return iI
    }

    function PI(II) {
      if (!II.has("shaderPackPreset")) return;
      if (null === (0, gI.m)(II)) throw new Error(`Unknown shaderPackPreset "${II.get("shaderPackPreset")}" - use ${gI.c.join(", ")}`);
      const JI = DI(II);
      if (II.has("shaderPackUrl") || void 0 !== JI) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === JI ? "shaderPackUrl=" : `variants=${JI.trim()}`))
    }

    function DI(II) {
      var JI;
      return (null !== (JI = II.get("variants")) && void 0 !== JI ? JI : "").split(",").find((II => II.trim().startsWith("liteShaderPack")))
    }

    function LI(II) {
      var JI;
      const iI = II.get("shaderPackUrl"),
        pI = null !== (JI = II.get("shaderPackMode")) && void 0 !== JI ? JI : "strict";
      if (null === iI) {
        if (II.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== II.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(II) {
          return "strict" === II || "allow" === II
        }(pI)) throw new Error(`Unknown shaderPackMode "${pI}" - use strict or allow`);
      const rI = DI(II);
      if (void 0 !== rI) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${rI.trim()}`);
      return {
        url: iI,
        mode: pI
      }
    }
    const XI = [2, 10],
      HI = [2, 3];

    function qI(II, JI) {
      var iI, pI, rI, mI;
      const EI = JI.worldDistance;
      if (null !== EI) {
        if ("worldgen" !== II.Qx.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${II.name}'s world is ${II.Qx.type}`);
        const [JI, iI] = EI, [pI, rI] = XI, [mI, gI] = HI;
        if (JI < pI || JI > rI || iI < mI || iI > gI) throw new Error(`worldDistance=${JI},${iI} is outside the client's clamp (horizontal ${pI}-${rI}, vertical ${mI}-${gI})`)
      }
      return "worldgen" !== II.Qx.type || null === JI.worldSeed && null === JI.worldCenter && null === EI ? II : {
        ...II,
        Qx: {
          ...II.Qx,
          seed: null !== (iI = JI.worldSeed) && void 0 !== iI ? iI : II.Qx.seed,
          center: null !== (pI = JI.worldCenter) && void 0 !== pI ? pI : II.Qx.center,
          horizontalDistance: null !== (rI = null === EI || void 0 === EI ? void 0 : EI[0]) && void 0 !== rI ? rI : II.Qx.horizontalDistance,
          verticalDistance: null !== (mI = null === EI || void 0 === EI ? void 0 : EI[1]) && void 0 !== mI ? mI : II.Qx.verticalDistance
        }
      }
    }

    function hI(II) {
      if (null === II) return null;
      const JI = Number(II);
      if (!Number.isInteger(JI) || JI <= 0) throw new Error(`Expected a positive integer, got "${II}"`);
      return JI
    }

    function ZI(II) {
      if (null === II) return null;
      const JI = II.split(",").map(Number);
      if (3 !== JI.length || JI.some((II => !Number.isFinite(II)))) throw new Error(`Expected x,y,z, got "${II}"`);
      return [JI[0], JI[1], JI[2]]
    }

    function KI(II) {
      if (null === II) return null;
      const JI = II.split(",").map(Number);
      if (2 !== JI.length || JI.some((II => !Number.isInteger(II) || II <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${II}"`);
      return [JI[0], JI[1]]
    }

    function yI(II) {
      return null === II || "" === II ? null : "0" !== II && "false" !== II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);