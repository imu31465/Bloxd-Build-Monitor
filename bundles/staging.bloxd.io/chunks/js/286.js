export const id = 286;
export const ids = [286];
export const modules = {
  38791: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      RENDERER_STORAGE_KEY: () => ck,
      checkShaderPackPreset: () => Gk,
      parseHarnessParams: () => Uk,
      parseShaderPack: () => Lk,
      sceneWithWorldParams: () => Bk
    });
    const rk = 72e4,
      Yk = {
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

    function Qk(kk) {
      if (null === kk) return null;
      const Rk = kk.trim().toLowerCase();
      if (Object.hasOwn(Yk, Rk)) return Yk[Rk];
      const jk = Number(Rk);
      if ("" === Rk || !Number.isFinite(jk)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(Yk).join(", ")}, got "${kk}"`);
      const Qk = rk / 1e3;
      return (jk % Qk + Qk) % Qk
    }

    function wk(kk) {
      const Rk = kk.get("skyTimePerFrame");
      if (null === Rk) return null;
      const jk = Number(Rk);
      if ("" === Rk || !Number.isFinite(jk) || jk <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${Rk}"`);
      if (!kk.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (kk.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return jk
    }
    var Tk = jk(5722);
    const ck = "bloxdRenderer";

    function yk(kk) {
      return "babylon" !== kk
    }

    function Uk(kk) {
      var Rk, jk, rk, Yk, Tk, Uk;
      const Gk = new URLSearchParams(kk);
      if (Gk.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const Dk = Gk.get("renderer"),
        bk = null !== Dk && void 0 !== Dk ? Dk : "babylon";
      if ("babylon" !== bk && "lite" !== bk) throw new Error(`Unknown renderer "${bk}" - use babylon or lite`);
      const Bk = null !== (Rk = Gk.get("backend")) && void 0 !== Rk ? Rk : yk(bk) ? "webgpu" : "webgl";
      if ("webgl" !== Bk && "webgpu" !== Bk) throw new Error(`Unknown backend "${Bk}" - use webgl or webgpu`);
      if (yk(bk) && "webgpu" !== Bk) throw new Error(`renderer=${bk} is WebGPU only: drop backend=${Bk} or use backend=webgpu`);
      if ("babylon" === bk && "webgl" !== Bk) throw new Error(`Babylon draws only on WebGL: drop backend=${Bk}, or use renderer=lite for WebGPU`);
      const qk = {};
      for (const [Qk, wk] of Gk)
        if (Qk.startsWith("ls.")) {
          if (Qk.slice(3) === ck) throw new Error(`ls.${ck} is not allowed: use renderer=babylon|lite`);
          try {
            qk[Qk.slice(3)] = JSON.parse(wk)
          } catch {
            qk[Qk.slice(3)] = wk
          }
        } return {
        OR: null !== (jk = Gk.get("OR")) && void 0 !== jk ? jk : "smoke",
        backend: Bk,
        renderer: bk,
        width: Ik(Gk.get("w")),
        height: Ik(Gk.get("h")),
        oN: Sk(Gk.get("aa")),
        freeRun: null !== (rk = Sk(Gk.get("freeRun"))) && void 0 !== rk && rk,
        rigOverlay: null !== (Yk = Sk(Gk.get("rigOverlay"))) && void 0 !== Yk && Yk,
        meshWorkers: null !== (Tk = Ik(Gk.get("meshWorkers"))) && void 0 !== Tk ? Tk : 1,
        worldSeed: Gk.get("worldSeed"),
        worldCenter: dk(Gk.get("worldCenter")),
        worldDistance: lk(Gk.get("worldDistance")),
        storageOverrides: qk,
        ZC: Lk(Gk),
        packSeconds: Ck(Gk, "packSeconds", bk),
        packSecondsPerFrame: Ek(Gk, bk),
        sunDegreesPerFrame: Ak(Gk.get("sunDegreesPerFrame")),
        skyTime: Qk(Gk.get("skyTime")),
        skyTimePerFrame: wk(Gk),
        skyCellsBench: null !== (Uk = Sk(Gk.get("skyCellsBench"))) && void 0 !== Uk && Uk
      }
    }

    function Ak(kk) {
      if (null === kk) return null;
      const Rk = Number(kk);
      if ("" === kk || !Number.isFinite(Rk) || Rk <= 0 || Rk > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${kk}"`);
      return Rk
    }

    function Ck(kk, Rk, jk) {
      const rk = kk.get(Rk);
      if (null === rk) return null;
      if ("lite" !== jk) throw new Error(`${Rk}= needs renderer=lite: shader packs run on Lite only`);
      const Yk = Number(rk);
      if ("" === rk || !Number.isFinite(Yk) || Yk < 0) throw new Error(`Expected ${Rk}= in seconds, 0 or more, got "${rk}"`);
      return Yk
    }

    function Ek(kk, Rk) {
      const jk = Ck(kk, "packSecondsPerFrame", Rk);
      if (null !== jk && !kk.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return jk
    }

    function Gk(kk) {
      if (!kk.has("shaderPackPreset")) return;
      if (null === (0, Tk.x)(kk)) throw new Error(`Unknown shaderPackPreset "${kk.get("shaderPackPreset")}" - use ${Tk.b.join(", ")}`);
      const Rk = (0, Tk.m)(kk);
      if (void 0 !== Rk) throw new Error(`shaderPackPreset= runs its own pack: drop ${Rk}`)
    }

    function Lk(kk) {
      var Rk;
      const jk = kk.get("shaderPackUrl"),
        rk = null !== (Rk = kk.get("shaderPackMode")) && void 0 !== Rk ? Rk : "strict";
      if (null === jk) {
        if (kk.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== kk.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(kk) {
          return "strict" === kk || "allow" === kk
        }(rk)) throw new Error(`Unknown shaderPackMode "${rk}" - use strict or allow`);
      const Yk = (0, Tk.q)(kk);
      if (void 0 !== Yk) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Yk.trim()}`);
      return {
        url: jk,
        mode: rk
      }
    }
    const Dk = [2, 10],
      bk = [2, 3];

    function Bk(kk, Rk) {
      var jk, rk, Yk, Qk;
      const wk = Rk.worldDistance;
      if (null !== wk) {
        if ("worldgen" !== kk.uA.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${kk.name}'s world is ${kk.uA.type}`);
        const [Rk, jk] = wk, [rk, Yk] = Dk, [Qk, Tk] = bk;
        if (Rk < rk || Rk > Yk || jk < Qk || jk > Tk) throw new Error(`worldDistance=${Rk},${jk} is outside the client's clamp (horizontal ${rk}-${Yk}, vertical ${Qk}-${Tk})`)
      }
      return "worldgen" !== kk.uA.type || null === Rk.worldSeed && null === Rk.worldCenter && null === wk ? kk : {
        ...kk,
        uA: {
          ...kk.uA,
          seed: null !== (jk = Rk.worldSeed) && void 0 !== jk ? jk : kk.uA.seed,
          center: null !== (rk = Rk.worldCenter) && void 0 !== rk ? rk : kk.uA.center,
          horizontalDistance: null !== (Yk = null === wk || void 0 === wk ? void 0 : wk[0]) && void 0 !== Yk ? Yk : kk.uA.horizontalDistance,
          verticalDistance: null !== (Qk = null === wk || void 0 === wk ? void 0 : wk[1]) && void 0 !== Qk ? Qk : kk.uA.verticalDistance
        }
      }
    }

    function Ik(kk) {
      if (null === kk) return null;
      const Rk = Number(kk);
      if (!Number.isInteger(Rk) || Rk <= 0) throw new Error(`Expected a positive integer, got "${kk}"`);
      return Rk
    }

    function dk(kk) {
      if (null === kk) return null;
      const Rk = kk.split(",").map(Number);
      if (3 !== Rk.length || Rk.some((kk => !Number.isFinite(kk)))) throw new Error(`Expected x,y,z, got "${kk}"`);
      return [Rk[0], Rk[1], Rk[2]]
    }

    function lk(kk) {
      if (null === kk) return null;
      const Rk = kk.split(",").map(Number);
      if (2 !== Rk.length || Rk.some((kk => !Number.isInteger(kk) || kk <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${kk}"`);
      return [Rk[0], Rk[1]]
    }

    function Sk(kk) {
      return null === kk || "" === kk ? null : "0" !== kk && "false" !== kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);