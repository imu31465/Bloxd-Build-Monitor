export const id = 257;
export const ids = [257];
export const modules = {
  37113: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      RENDERER_STORAGE_KEY: () => GT,
      checkShaderPackPreset: () => BT,
      parseHarnessParams: () => VT,
      parseShaderPack: () => RT,
      sceneWithWorldParams: () => DT
    });
    const dT = 72e4,
      yT = {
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

    function rT(TT) {
      if (null === TT) return null;
      const wT = TT.trim().toLowerCase();
      if (Object.hasOwn(yT, wT)) return yT[wT];
      const NT = Number(wT);
      if ("" === wT || !Number.isFinite(NT)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(yT).join(", ")}, got "${TT}"`);
      const rT = dT / 1e3;
      return (NT % rT + rT) % rT
    }

    function xT(TT) {
      const wT = TT.get("skyTimePerFrame");
      if (null === wT) return null;
      const NT = Number(wT);
      if ("" === wT || !Number.isFinite(NT) || NT <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${wT}"`);
      if (!TT.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (TT.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return NT
    }
    var YT = NT(5370);
    const GT = "bloxdRenderer";

    function oT(TT) {
      return "babylon" !== TT
    }

    function VT(TT) {
      var wT, NT, dT, yT, YT, VT;
      const BT = new URLSearchParams(TT);
      if (BT.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const FT = BT.get("renderer"),
        ST = null !== FT && void 0 !== FT ? FT : "babylon";
      if ("babylon" !== ST && "lite" !== ST) throw new Error(`Unknown renderer "${ST}" - use babylon or lite`);
      const AT = null !== (wT = BT.get("backend")) && void 0 !== wT ? wT : oT(ST) ? "webgpu" : "webgl";
      if ("webgl" !== AT && "webgpu" !== AT) throw new Error(`Unknown backend "${AT}" - use webgl or webgpu`);
      if (oT(ST) && "webgpu" !== AT) throw new Error(`renderer=${ST} is WebGPU only: drop backend=${AT} or use backend=webgpu`);
      if ("babylon" === ST && "webgl" !== AT) throw new Error(`Babylon draws only on WebGL: drop backend=${AT}, or use renderer=lite for WebGPU`);
      const DT = {};
      for (const [rT, xT] of BT)
        if (rT.startsWith("ls.")) {
          if (rT.slice(3) === GT) throw new Error(`ls.${GT} is not allowed: use renderer=babylon|lite`);
          try {
            DT[rT.slice(3)] = JSON.parse(xT)
          } catch {
            DT[rT.slice(3)] = xT
          }
        } return {
        AN: null !== (NT = BT.get("AN")) && void 0 !== NT ? NT : "smoke",
        backend: AT,
        renderer: ST,
        width: MT(BT.get("w")),
        height: MT(BT.get("h")),
        sZ: kT(BT.get("aa")),
        freeRun: null !== (dT = kT(BT.get("freeRun"))) && void 0 !== dT && dT,
        rigOverlay: null !== (yT = kT(BT.get("rigOverlay"))) && void 0 !== yT && yT,
        meshWorkers: null !== (YT = MT(BT.get("meshWorkers"))) && void 0 !== YT ? YT : 1,
        worldSeed: BT.get("worldSeed"),
        worldCenter: uT(BT.get("worldCenter")),
        worldDistance: fT(BT.get("worldDistance")),
        storageOverrides: DT,
        zm: RT(BT),
        packSeconds: mT(BT, "packSeconds", ST),
        packSecondsPerFrame: WT(BT, ST),
        sunDegreesPerFrame: hT(BT.get("sunDegreesPerFrame")),
        skyTime: rT(BT.get("skyTime")),
        skyTimePerFrame: xT(BT),
        skyCellsBench: null !== (VT = kT(BT.get("skyCellsBench"))) && void 0 !== VT && VT
      }
    }

    function hT(TT) {
      if (null === TT) return null;
      const wT = Number(TT);
      if ("" === TT || !Number.isFinite(wT) || wT <= 0 || wT > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${TT}"`);
      return wT
    }

    function mT(TT, wT, NT) {
      const dT = TT.get(wT);
      if (null === dT) return null;
      if ("lite" !== NT) throw new Error(`${wT}= needs renderer=lite: shader packs run on Lite only`);
      const yT = Number(dT);
      if ("" === dT || !Number.isFinite(yT) || yT < 0) throw new Error(`Expected ${wT}= in seconds, 0 or more, got "${dT}"`);
      return yT
    }

    function WT(TT, wT) {
      const NT = mT(TT, "packSecondsPerFrame", wT);
      if (null !== NT && !TT.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return NT
    }

    function BT(TT) {
      if (!TT.has("shaderPackPreset")) return;
      if (null === (0, YT.f)(TT)) throw new Error(`Unknown shaderPackPreset "${TT.get("shaderPackPreset")}" - use ${YT.c.join(", ")}`);
      const wT = FT(TT);
      if (TT.has("shaderPackUrl") || void 0 !== wT) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === wT ? "shaderPackUrl=" : `variants=${wT.trim()}`))
    }

    function FT(TT) {
      var wT;
      return (null !== (wT = TT.get("variants")) && void 0 !== wT ? wT : "").split(",").find((TT => TT.trim().startsWith("liteShaderPack")))
    }

    function RT(TT) {
      var wT;
      const NT = TT.get("shaderPackUrl"),
        dT = null !== (wT = TT.get("shaderPackMode")) && void 0 !== wT ? wT : "strict";
      if (null === NT) {
        if (TT.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== TT.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(TT) {
          return "strict" === TT || "allow" === TT
        }(dT)) throw new Error(`Unknown shaderPackMode "${dT}" - use strict or allow`);
      const yT = FT(TT);
      if (void 0 !== yT) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${yT.trim()}`);
      return {
        url: NT,
        mode: dT
      }
    }
    const ST = [2, 10],
      AT = [2, 3];

    function DT(TT, wT) {
      var NT, dT, yT, rT;
      const xT = wT.worldDistance;
      if (null !== xT) {
        if ("worldgen" !== TT.rm.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${TT.name}'s world is ${TT.rm.type}`);
        const [wT, NT] = xT, [dT, yT] = ST, [rT, YT] = AT;
        if (wT < dT || wT > yT || NT < rT || NT > YT) throw new Error(`worldDistance=${wT},${NT} is outside the client's clamp (horizontal ${dT}-${yT}, vertical ${rT}-${YT})`)
      }
      return "worldgen" !== TT.rm.type || null === wT.worldSeed && null === wT.worldCenter && null === xT ? TT : {
        ...TT,
        rm: {
          ...TT.rm,
          seed: null !== (NT = wT.worldSeed) && void 0 !== NT ? NT : TT.rm.seed,
          center: null !== (dT = wT.worldCenter) && void 0 !== dT ? dT : TT.rm.center,
          horizontalDistance: null !== (yT = null === xT || void 0 === xT ? void 0 : xT[0]) && void 0 !== yT ? yT : TT.rm.horizontalDistance,
          verticalDistance: null !== (rT = null === xT || void 0 === xT ? void 0 : xT[1]) && void 0 !== rT ? rT : TT.rm.verticalDistance
        }
      }
    }

    function MT(TT) {
      if (null === TT) return null;
      const wT = Number(TT);
      if (!Number.isInteger(wT) || wT <= 0) throw new Error(`Expected a positive integer, got "${TT}"`);
      return wT
    }

    function uT(TT) {
      if (null === TT) return null;
      const wT = TT.split(",").map(Number);
      if (3 !== wT.length || wT.some((TT => !Number.isFinite(TT)))) throw new Error(`Expected x,y,z, got "${TT}"`);
      return [wT[0], wT[1], wT[2]]
    }

    function fT(TT) {
      if (null === TT) return null;
      const wT = TT.split(",").map(Number);
      if (2 !== wT.length || wT.some((TT => !Number.isInteger(TT) || TT <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${TT}"`);
      return [wT[0], wT[1]]
    }

    function kT(TT) {
      return null === TT || "" === TT ? null : "0" !== TT && "false" !== TT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);