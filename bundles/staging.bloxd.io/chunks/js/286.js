export const id = 286;
export const ids = [286];
export const modules = {
  38610: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      RENDERER_STORAGE_KEY: () => kO,
      checkShaderPackPreset: () => EO,
      parseHarnessParams: () => QO,
      parseShaderPack: () => xO,
      sceneWithWorldParams: () => wO
    });
    const TO = 72e4,
      SO = {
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

    function HO(OO) {
      if (null === OO) return null;
      const DO = OO.trim().toLowerCase();
      if (Object.hasOwn(SO, DO)) return SO[DO];
      const MO = Number(DO);
      if ("" === DO || !Number.isFinite(MO)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(SO).join(", ")}, got "${OO}"`);
      const HO = TO / 1e3;
      return (MO % HO + HO) % HO
    }

    function IO(OO) {
      const DO = OO.get("skyTimePerFrame");
      if (null === DO) return null;
      const MO = Number(DO);
      if ("" === DO || !Number.isFinite(MO) || MO <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${DO}"`);
      if (!OO.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (OO.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return MO
    }
    var uO = MO(5639);
    const kO = "bloxdRenderer";

    function aO(OO) {
      return "babylon" !== OO
    }

    function QO(OO) {
      var DO, MO, TO, SO, uO, QO;
      const EO = new URLSearchParams(OO);
      if (EO.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const PO = EO.get("renderer"),
        XO = null !== PO && void 0 !== PO ? PO : "babylon";
      if ("babylon" !== XO && "lite" !== XO) throw new Error(`Unknown renderer "${XO}" - use babylon or lite`);
      const pO = null !== (DO = EO.get("backend")) && void 0 !== DO ? DO : aO(XO) ? "webgpu" : "webgl";
      if ("webgl" !== pO && "webgpu" !== pO) throw new Error(`Unknown backend "${pO}" - use webgl or webgpu`);
      if (aO(XO) && "webgpu" !== pO) throw new Error(`renderer=${XO} is WebGPU only: drop backend=${pO} or use backend=webgpu`);
      if ("babylon" === XO && "webgl" !== pO) throw new Error(`Babylon draws only on WebGL: drop backend=${pO}, or use renderer=lite for WebGPU`);
      const wO = {};
      for (const [HO, IO] of EO)
        if (HO.startsWith("ls.")) {
          if (HO.slice(3) === kO) throw new Error(`ls.${kO} is not allowed: use renderer=babylon|lite`);
          try {
            wO[HO.slice(3)] = JSON.parse(IO)
          } catch {
            wO[HO.slice(3)] = IO
          }
        } return {
        TO: null !== (MO = EO.get("TO")) && void 0 !== MO ? MO : "smoke",
        backend: pO,
        renderer: XO,
        width: CO(EO.get("w")),
        height: CO(EO.get("h")),
        iW: UO(EO.get("aa")),
        freeRun: null !== (TO = UO(EO.get("freeRun"))) && void 0 !== TO && TO,
        rigOverlay: null !== (SO = UO(EO.get("rigOverlay"))) && void 0 !== SO && SO,
        meshWorkers: null !== (uO = CO(EO.get("meshWorkers"))) && void 0 !== uO ? uO : 1,
        worldSeed: EO.get("worldSeed"),
        worldCenter: ZO(EO.get("worldCenter")),
        worldDistance: KO(EO.get("worldDistance")),
        storageOverrides: wO,
        Xg: xO(EO),
        packSeconds: gO(EO, "packSeconds", XO),
        packSecondsPerFrame: zO(EO, XO),
        sunDegreesPerFrame: LO(EO.get("sunDegreesPerFrame")),
        skyTime: HO(EO.get("skyTime")),
        skyTimePerFrame: IO(EO),
        skyCellsBench: null !== (QO = UO(EO.get("skyCellsBench"))) && void 0 !== QO && QO
      }
    }

    function LO(OO) {
      if (null === OO) return null;
      const DO = Number(OO);
      if ("" === OO || !Number.isFinite(DO) || DO <= 0 || DO > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${OO}"`);
      return DO
    }

    function gO(OO, DO, MO) {
      const TO = OO.get(DO);
      if (null === TO) return null;
      if ("lite" !== MO) throw new Error(`${DO}= needs renderer=lite: shader packs run on Lite only`);
      const SO = Number(TO);
      if ("" === TO || !Number.isFinite(SO) || SO < 0) throw new Error(`Expected ${DO}= in seconds, 0 or more, got "${TO}"`);
      return SO
    }

    function zO(OO, DO) {
      const MO = gO(OO, "packSecondsPerFrame", DO);
      if (null !== MO && !OO.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return MO
    }

    function EO(OO) {
      if (!OO.has("shaderPackPreset")) return;
      if (null === (0, uO.j)(OO)) throw new Error(`Unknown shaderPackPreset "${OO.get("shaderPackPreset")}" - use ${uO.b.join(", ")}`);
      const DO = PO(OO);
      if (OO.has("shaderPackUrl") || void 0 !== DO) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === DO ? "shaderPackUrl=" : `variants=${DO.trim()}`))
    }

    function PO(OO) {
      var DO;
      return (null !== (DO = OO.get("variants")) && void 0 !== DO ? DO : "").split(",").find((OO => OO.trim().startsWith("liteShaderPack")))
    }

    function xO(OO) {
      var DO;
      const MO = OO.get("shaderPackUrl"),
        TO = null !== (DO = OO.get("shaderPackMode")) && void 0 !== DO ? DO : "strict";
      if (null === MO) {
        if (OO.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== OO.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(OO) {
          return "strict" === OO || "allow" === OO
        }(TO)) throw new Error(`Unknown shaderPackMode "${TO}" - use strict or allow`);
      const SO = PO(OO);
      if (void 0 !== SO) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${SO.trim()}`);
      return {
        url: MO,
        mode: TO
      }
    }
    const XO = [2, 10],
      pO = [2, 3];

    function wO(OO, DO) {
      var MO, TO, SO, HO;
      const IO = DO.worldDistance;
      if (null !== IO) {
        if ("worldgen" !== OO.qL.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${OO.name}'s world is ${OO.qL.type}`);
        const [DO, MO] = IO, [TO, SO] = XO, [HO, uO] = pO;
        if (DO < TO || DO > SO || MO < HO || MO > uO) throw new Error(`worldDistance=${DO},${MO} is outside the client's clamp (horizontal ${TO}-${SO}, vertical ${HO}-${uO})`)
      }
      return "worldgen" !== OO.qL.type || null === DO.worldSeed && null === DO.worldCenter && null === IO ? OO : {
        ...OO,
        qL: {
          ...OO.qL,
          seed: null !== (MO = DO.worldSeed) && void 0 !== MO ? MO : OO.qL.seed,
          center: null !== (TO = DO.worldCenter) && void 0 !== TO ? TO : OO.qL.center,
          horizontalDistance: null !== (SO = null === IO || void 0 === IO ? void 0 : IO[0]) && void 0 !== SO ? SO : OO.qL.horizontalDistance,
          verticalDistance: null !== (HO = null === IO || void 0 === IO ? void 0 : IO[1]) && void 0 !== HO ? HO : OO.qL.verticalDistance
        }
      }
    }

    function CO(OO) {
      if (null === OO) return null;
      const DO = Number(OO);
      if (!Number.isInteger(DO) || DO <= 0) throw new Error(`Expected a positive integer, got "${OO}"`);
      return DO
    }

    function ZO(OO) {
      if (null === OO) return null;
      const DO = OO.split(",").map(Number);
      if (3 !== DO.length || DO.some((OO => !Number.isFinite(OO)))) throw new Error(`Expected x,y,z, got "${OO}"`);
      return [DO[0], DO[1], DO[2]]
    }

    function KO(OO) {
      if (null === OO) return null;
      const DO = OO.split(",").map(Number);
      if (2 !== DO.length || DO.some((OO => !Number.isInteger(OO) || OO <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${OO}"`);
      return [DO[0], DO[1]]
    }

    function UO(OO) {
      return null === OO || "" === OO ? null : "0" !== OO && "false" !== OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);