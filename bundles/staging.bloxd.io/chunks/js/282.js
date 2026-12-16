export const id = 282;
export const ids = [282];
export const modules = {
  38165: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      RENDERER_STORAGE_KEY: () => ow,
      checkShaderPackPreset: () => hw,
      parseHarnessParams: () => Kw,
      parseShaderPack: () => Zw,
      sceneWithWorldParams: () => nw
    });
    const Fw = 72e4,
      Dw = {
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

    function uw(ww) {
      if (null === ww) return null;
      const Pw = ww.trim().toLowerCase();
      if (Object.hasOwn(Dw, Pw)) return Dw[Pw];
      const Uw = Number(Pw);
      if ("" === Pw || !Number.isFinite(Uw)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(Dw).join(", ")}, got "${ww}"`);
      const uw = Fw / 1e3;
      return (Uw % uw + uw) % uw
    }

    function jw(ww) {
      const Pw = ww.get("skyTimePerFrame");
      if (null === Pw) return null;
      const Uw = Number(Pw);
      if ("" === Pw || !Number.isFinite(Uw) || Uw <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${Pw}"`);
      if (!ww.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (ww.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return Uw
    }
    var pw = Uw(5692);
    const ow = "bloxdRenderer";

    function Lw(ww) {
      return "babylon" !== ww
    }

    function Kw(ww) {
      var Pw, Uw, Fw, Dw, pw, Kw;
      const hw = new URLSearchParams(ww);
      if (hw.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const Ew = hw.get("renderer"),
        gw = null !== Ew && void 0 !== Ew ? Ew : "babylon";
      if ("babylon" !== gw && "lite" !== gw) throw new Error(`Unknown renderer "${gw}" - use babylon or lite`);
      const Ww = null !== (Pw = hw.get("backend")) && void 0 !== Pw ? Pw : Lw(gw) ? "webgpu" : "webgl";
      if ("webgl" !== Ww && "webgpu" !== Ww) throw new Error(`Unknown backend "${Ww}" - use webgl or webgpu`);
      if (Lw(gw) && "webgpu" !== Ww) throw new Error(`renderer=${gw} is WebGPU only: drop backend=${Ww} or use backend=webgpu`);
      if ("babylon" === gw && "webgl" !== Ww) throw new Error(`Babylon draws only on WebGL: drop backend=${Ww}, or use renderer=lite for WebGPU`);
      const nw = {};
      for (const [uw, jw] of hw)
        if (uw.startsWith("ls.")) {
          if (uw.slice(3) === ow) throw new Error(`ls.${ow} is not allowed: use renderer=babylon|lite`);
          try {
            nw[uw.slice(3)] = JSON.parse(jw)
          } catch {
            nw[uw.slice(3)] = jw
          }
        } return {
        OF: null !== (Uw = hw.get("OF")) && void 0 !== Uw ? Uw : "smoke",
        backend: Ww,
        renderer: gw,
        width: sw(hw.get("w")),
        height: sw(hw.get("h")),
        Py: lw(hw.get("aa")),
        freeRun: null !== (Fw = lw(hw.get("freeRun"))) && void 0 !== Fw && Fw,
        rigOverlay: null !== (Dw = lw(hw.get("rigOverlay"))) && void 0 !== Dw && Dw,
        meshWorkers: null !== (pw = sw(hw.get("meshWorkers"))) && void 0 !== pw ? pw : 1,
        worldSeed: hw.get("worldSeed"),
        worldCenter: aw(hw.get("worldCenter")),
        worldDistance: Aw(hw.get("worldDistance")),
        storageOverrides: nw,
        me: Zw(hw),
        packSeconds: ew(hw, "packSeconds", gw),
        packSecondsPerFrame: Qw(hw, gw),
        sunDegreesPerFrame: tw(hw.get("sunDegreesPerFrame")),
        skyTime: uw(hw.get("skyTime")),
        skyTimePerFrame: jw(hw),
        skyCellsBench: null !== (Kw = lw(hw.get("skyCellsBench"))) && void 0 !== Kw && Kw
      }
    }

    function tw(ww) {
      if (null === ww) return null;
      const Pw = Number(ww);
      if ("" === ww || !Number.isFinite(Pw) || Pw <= 0 || Pw > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${ww}"`);
      return Pw
    }

    function ew(ww, Pw, Uw) {
      const Fw = ww.get(Pw);
      if (null === Fw) return null;
      if ("lite" !== Uw) throw new Error(`${Pw}= needs renderer=lite: shader packs run on Lite only`);
      const Dw = Number(Fw);
      if ("" === Fw || !Number.isFinite(Dw) || Dw < 0) throw new Error(`Expected ${Pw}= in seconds, 0 or more, got "${Fw}"`);
      return Dw
    }

    function Qw(ww, Pw) {
      const Uw = ew(ww, "packSecondsPerFrame", Pw);
      if (null !== Uw && !ww.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return Uw
    }

    function hw(ww) {
      if (!ww.has("shaderPackPreset")) return;
      if (null === (0, pw.n)(ww)) throw new Error(`Unknown shaderPackPreset "${ww.get("shaderPackPreset")}" - use ${pw.e.join(", ")}`);
      const Pw = Ew(ww);
      if (ww.has("shaderPackUrl") || void 0 !== Pw) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === Pw ? "shaderPackUrl=" : `variants=${Pw.trim()}`))
    }

    function Ew(ww) {
      var Pw;
      return (null !== (Pw = ww.get("variants")) && void 0 !== Pw ? Pw : "").split(",").find((ww => ww.trim().startsWith("liteShaderPack")))
    }

    function Zw(ww) {
      var Pw;
      const Uw = ww.get("shaderPackUrl"),
        Fw = null !== (Pw = ww.get("shaderPackMode")) && void 0 !== Pw ? Pw : "strict";
      if (null === Uw) {
        if (ww.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ww.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(ww) {
          return "strict" === ww || "allow" === ww
        }(Fw)) throw new Error(`Unknown shaderPackMode "${Fw}" - use strict or allow`);
      const Dw = Ew(ww);
      if (void 0 !== Dw) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Dw.trim()}`);
      return {
        url: Uw,
        mode: Fw
      }
    }
    const gw = [2, 10],
      Ww = [2, 3];

    function nw(ww, Pw) {
      var Uw, Fw, Dw, uw;
      const jw = Pw.worldDistance;
      if (null !== jw) {
        if ("worldgen" !== ww.Tt.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${ww.name}'s world is ${ww.Tt.type}`);
        const [Pw, Uw] = jw, [Fw, Dw] = gw, [uw, pw] = Ww;
        if (Pw < Fw || Pw > Dw || Uw < uw || Uw > pw) throw new Error(`worldDistance=${Pw},${Uw} is outside the client's clamp (horizontal ${Fw}-${Dw}, vertical ${uw}-${pw})`)
      }
      return "worldgen" !== ww.Tt.type || null === Pw.worldSeed && null === Pw.worldCenter && null === jw ? ww : {
        ...ww,
        Tt: {
          ...ww.Tt,
          seed: null !== (Uw = Pw.worldSeed) && void 0 !== Uw ? Uw : ww.Tt.seed,
          center: null !== (Fw = Pw.worldCenter) && void 0 !== Fw ? Fw : ww.Tt.center,
          horizontalDistance: null !== (Dw = null === jw || void 0 === jw ? void 0 : jw[0]) && void 0 !== Dw ? Dw : ww.Tt.horizontalDistance,
          verticalDistance: null !== (uw = null === jw || void 0 === jw ? void 0 : jw[1]) && void 0 !== uw ? uw : ww.Tt.verticalDistance
        }
      }
    }

    function sw(ww) {
      if (null === ww) return null;
      const Pw = Number(ww);
      if (!Number.isInteger(Pw) || Pw <= 0) throw new Error(`Expected a positive integer, got "${ww}"`);
      return Pw
    }

    function aw(ww) {
      if (null === ww) return null;
      const Pw = ww.split(",").map(Number);
      if (3 !== Pw.length || Pw.some((ww => !Number.isFinite(ww)))) throw new Error(`Expected x,y,z, got "${ww}"`);
      return [Pw[0], Pw[1], Pw[2]]
    }

    function Aw(ww) {
      if (null === ww) return null;
      const Pw = ww.split(",").map(Number);
      if (2 !== Pw.length || Pw.some((ww => !Number.isInteger(ww) || ww <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${ww}"`);
      return [Pw[0], Pw[1]]
    }

    function lw(ww) {
      return null === ww || "" === ww ? null : "0" !== ww && "false" !== ww
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);