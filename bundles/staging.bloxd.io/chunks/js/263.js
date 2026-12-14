export const id = 263;
export const ids = [263];
export const modules = {
  37924: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      RENDERER_STORAGE_KEY: () => VY,
      checkShaderPackPreset: () => oY,
      parseHarnessParams: () => pY,
      parseShaderPack: () => xY,
      sceneWithWorldParams: () => DY
    });
    const lY = 72e4,
      HY = {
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

    function vY(YY) {
      if (null === YY) return null;
      const QY = YY.trim().toLowerCase();
      if (Object.hasOwn(HY, QY)) return HY[QY];
      const bY = Number(QY);
      if ("" === QY || !Number.isFinite(bY)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(HY).join(", ")}, got "${YY}"`);
      const vY = lY / 1e3;
      return (bY % vY + vY) % vY
    }

    function qY(YY) {
      const QY = YY.get("skyTimePerFrame");
      if (null === QY) return null;
      const bY = Number(QY);
      if ("" === QY || !Number.isFinite(bY) || bY <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${QY}"`);
      if (!YY.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (YY.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return bY
    }
    var BY = bY(5479);
    const VY = "bloxdRenderer";

    function yY(YY) {
      return "babylon" !== YY
    }

    function pY(YY) {
      var QY, bY, lY, HY, BY, pY;
      const oY = new URLSearchParams(YY);
      if (oY.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const FY = oY.get("renderer"),
        KY = null !== FY && void 0 !== FY ? FY : "babylon";
      if ("babylon" !== KY && "lite" !== KY) throw new Error(`Unknown renderer "${KY}" - use babylon or lite`);
      const eY = null !== (QY = oY.get("backend")) && void 0 !== QY ? QY : yY(KY) ? "webgpu" : "webgl";
      if ("webgl" !== eY && "webgpu" !== eY) throw new Error(`Unknown backend "${eY}" - use webgl or webgpu`);
      if (yY(KY) && "webgpu" !== eY) throw new Error(`renderer=${KY} is WebGPU only: drop backend=${eY} or use backend=webgpu`);
      if ("babylon" === KY && "webgl" !== eY) throw new Error(`Babylon draws only on WebGL: drop backend=${eY}, or use renderer=lite for WebGPU`);
      const DY = {};
      for (const [vY, qY] of oY)
        if (vY.startsWith("ls.")) {
          if (vY.slice(3) === VY) throw new Error(`ls.${VY} is not allowed: use renderer=babylon|lite`);
          try {
            DY[vY.slice(3)] = JSON.parse(qY)
          } catch {
            DY[vY.slice(3)] = qY
          }
        } return {
        KB: null !== (bY = oY.get("KB")) && void 0 !== bY ? bY : "smoke",
        backend: eY,
        renderer: KY,
        width: GY(oY.get("w")),
        height: GY(oY.get("h")),
        FX: mY(oY.get("aa")),
        freeRun: null !== (lY = mY(oY.get("freeRun"))) && void 0 !== lY && lY,
        rigOverlay: null !== (HY = mY(oY.get("rigOverlay"))) && void 0 !== HY && HY,
        meshWorkers: null !== (BY = GY(oY.get("meshWorkers"))) && void 0 !== BY ? BY : 1,
        worldSeed: oY.get("worldSeed"),
        worldCenter: AY(oY.get("worldCenter")),
        worldDistance: LY(oY.get("worldDistance")),
        storageOverrides: DY,
        Cf: xY(oY),
        packSeconds: fY(oY, "packSeconds", KY),
        packSecondsPerFrame: CY(oY, KY),
        sunDegreesPerFrame: ZY(oY.get("sunDegreesPerFrame")),
        skyTime: vY(oY.get("skyTime")),
        skyTimePerFrame: qY(oY),
        skyCellsBench: null !== (pY = mY(oY.get("skyCellsBench"))) && void 0 !== pY && pY
      }
    }

    function ZY(YY) {
      if (null === YY) return null;
      const QY = Number(YY);
      if ("" === YY || !Number.isFinite(QY) || QY <= 0 || QY > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${YY}"`);
      return QY
    }

    function fY(YY, QY, bY) {
      const lY = YY.get(QY);
      if (null === lY) return null;
      if ("lite" !== bY) throw new Error(`${QY}= needs renderer=lite: shader packs run on Lite only`);
      const HY = Number(lY);
      if ("" === lY || !Number.isFinite(HY) || HY < 0) throw new Error(`Expected ${QY}= in seconds, 0 or more, got "${lY}"`);
      return HY
    }

    function CY(YY, QY) {
      const bY = fY(YY, "packSecondsPerFrame", QY);
      if (null !== bY && !YY.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return bY
    }

    function oY(YY) {
      if (!YY.has("shaderPackPreset")) return;
      if (null === (0, BY.i)(YY)) throw new Error(`Unknown shaderPackPreset "${YY.get("shaderPackPreset")}" - use ${BY.e.join(", ")}`);
      const QY = FY(YY);
      if (YY.has("shaderPackUrl") || void 0 !== QY) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === QY ? "shaderPackUrl=" : `variants=${QY.trim()}`))
    }

    function FY(YY) {
      var QY;
      return (null !== (QY = YY.get("variants")) && void 0 !== QY ? QY : "").split(",").find((YY => YY.trim().startsWith("liteShaderPack")))
    }

    function xY(YY) {
      var QY;
      const bY = YY.get("shaderPackUrl"),
        lY = null !== (QY = YY.get("shaderPackMode")) && void 0 !== QY ? QY : "strict";
      if (null === bY) {
        if (YY.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== YY.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(YY) {
          return "strict" === YY || "allow" === YY
        }(lY)) throw new Error(`Unknown shaderPackMode "${lY}" - use strict or allow`);
      const HY = FY(YY);
      if (void 0 !== HY) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${HY.trim()}`);
      return {
        url: bY,
        mode: lY
      }
    }
    const KY = [2, 10],
      eY = [2, 3];

    function DY(YY, QY) {
      var bY, lY, HY, vY;
      const qY = QY.worldDistance;
      if (null !== qY) {
        if ("worldgen" !== YY.rZ.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${YY.name}'s world is ${YY.rZ.type}`);
        const [QY, bY] = qY, [lY, HY] = KY, [vY, BY] = eY;
        if (QY < lY || QY > HY || bY < vY || bY > BY) throw new Error(`worldDistance=${QY},${bY} is outside the client's clamp (horizontal ${lY}-${HY}, vertical ${vY}-${BY})`)
      }
      return "worldgen" !== YY.rZ.type || null === QY.worldSeed && null === QY.worldCenter && null === qY ? YY : {
        ...YY,
        rZ: {
          ...YY.rZ,
          seed: null !== (bY = QY.worldSeed) && void 0 !== bY ? bY : YY.rZ.seed,
          center: null !== (lY = QY.worldCenter) && void 0 !== lY ? lY : YY.rZ.center,
          horizontalDistance: null !== (HY = null === qY || void 0 === qY ? void 0 : qY[0]) && void 0 !== HY ? HY : YY.rZ.horizontalDistance,
          verticalDistance: null !== (vY = null === qY || void 0 === qY ? void 0 : qY[1]) && void 0 !== vY ? vY : YY.rZ.verticalDistance
        }
      }
    }

    function GY(YY) {
      if (null === YY) return null;
      const QY = Number(YY);
      if (!Number.isInteger(QY) || QY <= 0) throw new Error(`Expected a positive integer, got "${YY}"`);
      return QY
    }

    function AY(YY) {
      if (null === YY) return null;
      const QY = YY.split(",").map(Number);
      if (3 !== QY.length || QY.some((YY => !Number.isFinite(YY)))) throw new Error(`Expected x,y,z, got "${YY}"`);
      return [QY[0], QY[1], QY[2]]
    }

    function LY(YY) {
      if (null === YY) return null;
      const QY = YY.split(",").map(Number);
      if (2 !== QY.length || QY.some((YY => !Number.isInteger(YY) || YY <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${YY}"`);
      return [QY[0], QY[1]]
    }

    function mY(YY) {
      return null === YY || "" === YY ? null : "0" !== YY && "false" !== YY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);