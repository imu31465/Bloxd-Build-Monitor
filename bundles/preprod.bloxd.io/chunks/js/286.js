export const id = 286;
export const ids = [286];
export const modules = {
  38565: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      RENDERER_STORAGE_KEY: () => le,
      checkShaderPackPreset: () => me,
      parseHarnessParams: () => Qe,
      parseShaderPack: () => he,
      sceneWithWorldParams: () => Xe
    });
    const Me = 72e4,
      qe = {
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

    function ye(ee) {
      if (null === ee) return null;
      const Pe = ee.trim().toLowerCase();
      if (Object.hasOwn(qe, Pe)) return qe[Pe];
      const Ne = Number(Pe);
      if ("" === Pe || !Number.isFinite(Ne)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(qe).join(", ")}, got "${ee}"`);
      const ye = Me / 1e3;
      return (Ne % ye + ye) % ye
    }

    function Ye(ee) {
      const Pe = ee.get("skyTimePerFrame");
      if (null === Pe) return null;
      const Ne = Number(Pe);
      if ("" === Pe || !Number.isFinite(Ne) || Ne <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${Pe}"`);
      if (!ee.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (ee.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return Ne
    }
    var te = Ne(5766);
    const le = "bloxdRenderer";

    function se(ee) {
      return "babylon" !== ee
    }

    function Qe(ee) {
      var Pe, Ne, Me, qe, te, Qe;
      const me = new URLSearchParams(ee);
      if (me.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const ue = me.get("renderer"),
        He = null !== ue && void 0 !== ue ? ue : "babylon";
      if ("babylon" !== He && "lite" !== He) throw new Error(`Unknown renderer "${He}" - use babylon or lite`);
      const Xe = null !== (Pe = me.get("backend")) && void 0 !== Pe ? Pe : se(He) ? "webgpu" : "webgl";
      if ("webgl" !== Xe && "webgpu" !== Xe) throw new Error(`Unknown backend "${Xe}" - use webgl or webgpu`);
      if (se(He) && "webgpu" !== Xe) throw new Error(`renderer=${He} is WebGPU only: drop backend=${Xe} or use backend=webgpu`);
      if ("babylon" === He && "webgl" !== Xe) throw new Error(`Babylon draws only on WebGL: drop backend=${Xe}, or use renderer=lite for WebGPU`);
      const Ze = {};
      for (const [ye, Ye] of me)
        if (ye.startsWith("ls.")) {
          if (ye.slice(3) === le) throw new Error(`ls.${le} is not allowed: use renderer=babylon|lite`);
          try {
            Ze[ye.slice(3)] = JSON.parse(Ye)
          } catch {
            Ze[ye.slice(3)] = Ye
          }
        } return {
        AN: null !== (Ne = me.get("AN")) && void 0 !== Ne ? Ne : "smoke",
        backend: Xe,
        renderer: He,
        width: de(me.get("w")),
        height: de(me.get("h")),
        KU: Se(me.get("aa")),
        freeRun: null !== (Me = Se(me.get("freeRun"))) && void 0 !== Me && Me,
        rigOverlay: null !== (qe = Se(me.get("rigOverlay"))) && void 0 !== qe && qe,
        meshWorkers: null !== (te = de(me.get("meshWorkers"))) && void 0 !== te ? te : 1,
        worldSeed: me.get("worldSeed"),
        worldCenter: Ve(me.get("worldCenter")),
        worldDistance: Fe(me.get("worldDistance")),
        storageOverrides: Ze,
        fR: he(me),
        packSeconds: Re(me, "packSeconds", He),
        packSecondsPerFrame: Le(me, He),
        sunDegreesPerFrame: xe(me.get("sunDegreesPerFrame")),
        skyTime: ye(me.get("skyTime")),
        skyTimePerFrame: Ye(me),
        skyCellsBench: null !== (Qe = Se(me.get("skyCellsBench"))) && void 0 !== Qe && Qe
      }
    }

    function xe(ee) {
      if (null === ee) return null;
      const Pe = Number(ee);
      if ("" === ee || !Number.isFinite(Pe) || Pe <= 0 || Pe > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${ee}"`);
      return Pe
    }

    function Re(ee, Pe, Ne) {
      const Me = ee.get(Pe);
      if (null === Me) return null;
      if ("lite" !== Ne) throw new Error(`${Pe}= needs renderer=lite: shader packs run on Lite only`);
      const qe = Number(Me);
      if ("" === Me || !Number.isFinite(qe) || qe < 0) throw new Error(`Expected ${Pe}= in seconds, 0 or more, got "${Me}"`);
      return qe
    }

    function Le(ee, Pe) {
      const Ne = Re(ee, "packSecondsPerFrame", Pe);
      if (null !== Ne && !ee.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return Ne
    }

    function me(ee) {
      if (!ee.has("shaderPackPreset")) return;
      if (null === (0, te.s)(ee)) throw new Error(`Unknown shaderPackPreset "${ee.get("shaderPackPreset")}" - use ${te.b.join(", ")}`);
      const Pe = (0, te.i)(ee);
      if (void 0 !== Pe) throw new Error(`shaderPackPreset= runs its own pack: drop ${Pe}`)
    }

    function he(ee) {
      var Pe;
      const Ne = ee.get("shaderPackUrl"),
        Me = null !== (Pe = ee.get("shaderPackMode")) && void 0 !== Pe ? Pe : "strict";
      if (null === Ne) {
        if (ee.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ee.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(ee) {
          return "strict" === ee || "allow" === ee
        }(Me)) throw new Error(`Unknown shaderPackMode "${Me}" - use strict or allow`);
      const qe = (0, te.m)(ee);
      if (void 0 !== qe) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${qe.trim()}`);
      return {
        url: Ne,
        mode: Me
      }
    }
    const ue = [2, 10],
      He = [2, 3];

    function Xe(ee, Pe) {
      var Ne, Me, qe, ye;
      const Ye = Pe.worldDistance;
      if (null !== Ye) {
        if ("worldgen" !== ee.xR.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${ee.name}'s world is ${ee.xR.type}`);
        const [Pe, Ne] = Ye, [Me, qe] = ue, [ye, te] = He;
        if (Pe < Me || Pe > qe || Ne < ye || Ne > te) throw new Error(`worldDistance=${Pe},${Ne} is outside the client's clamp (horizontal ${Me}-${qe}, vertical ${ye}-${te})`)
      }
      return "worldgen" !== ee.xR.type || null === Pe.worldSeed && null === Pe.worldCenter && null === Ye ? ee : {
        ...ee,
        xR: {
          ...ee.xR,
          seed: null !== (Ne = Pe.worldSeed) && void 0 !== Ne ? Ne : ee.xR.seed,
          center: null !== (Me = Pe.worldCenter) && void 0 !== Me ? Me : ee.xR.center,
          horizontalDistance: null !== (qe = null === Ye || void 0 === Ye ? void 0 : Ye[0]) && void 0 !== qe ? qe : ee.xR.horizontalDistance,
          verticalDistance: null !== (ye = null === Ye || void 0 === Ye ? void 0 : Ye[1]) && void 0 !== ye ? ye : ee.xR.verticalDistance
        }
      }
    }

    function de(ee) {
      if (null === ee) return null;
      const Pe = Number(ee);
      if (!Number.isInteger(Pe) || Pe <= 0) throw new Error(`Expected a positive integer, got "${ee}"`);
      return Pe
    }

    function Ve(ee) {
      if (null === ee) return null;
      const Pe = ee.split(",").map(Number);
      if (3 !== Pe.length || Pe.some((ee => !Number.isFinite(ee)))) throw new Error(`Expected x,y,z, got "${ee}"`);
      return [Pe[0], Pe[1], Pe[2]]
    }

    function Fe(ee) {
      if (null === ee) return null;
      const Pe = ee.split(",").map(Number);
      if (2 !== Pe.length || Pe.some((ee => !Number.isInteger(ee) || ee <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${ee}"`);
      return [Pe[0], Pe[1]]
    }

    function Se(ee) {
      return null === ee || "" === ee ? null : "0" !== ee && "false" !== ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);