export const id = 252;
export const ids = [252];
export const modules = {
  37228: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      RENDERER_STORAGE_KEY: () => fx,
      checkShaderPackPreset: () => Zx,
      parseHarnessParams: () => Tx,
      parseShaderPack: () => Yx,
      sceneWithWorldParams: () => Gx
    });
    const Kx = 72e4,
      rx = {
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

    function vx(xx) {
      if (null === xx) return null;
      const Ex = xx.trim().toLowerCase();
      if (Object.hasOwn(rx, Ex)) return rx[Ex];
      const Hx = Number(Ex);
      if ("" === Ex || !Number.isFinite(Hx)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(rx).join(", ")}, got "${xx}"`);
      const vx = Kx / 1e3;
      return (Hx % vx + vx) % vx
    }

    function Bx(xx) {
      const Ex = xx.get("skyTimePerFrame");
      if (null === Ex) return null;
      const Hx = Number(Ex);
      if ("" === Ex || !Number.isFinite(Hx) || Hx <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${Ex}"`);
      if (!xx.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (xx.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return Hx
    }
    var ox = Hx(5277);
    const fx = "bloxdRenderer";

    function cx(xx) {
      return "babylon" !== xx
    }

    function Tx(xx) {
      var Ex, Hx, Kx, rx, ox, Tx;
      const Zx = new URLSearchParams(xx);
      if (Zx.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const jx = Zx.get("renderer"),
        Sx = null !== jx && void 0 !== jx ? jx : "babylon";
      if ("babylon" !== Sx && "lite" !== Sx) throw new Error(`Unknown renderer "${Sx}" - use babylon or lite`);
      const dx = null !== (Ex = Zx.get("backend")) && void 0 !== Ex ? Ex : cx(Sx) ? "webgpu" : "webgl";
      if ("webgl" !== dx && "webgpu" !== dx) throw new Error(`Unknown backend "${dx}" - use webgl or webgpu`);
      if (cx(Sx) && "webgpu" !== dx) throw new Error(`renderer=${Sx} is WebGPU only: drop backend=${dx} or use backend=webgpu`);
      if ("babylon" === Sx && "webgl" !== dx) throw new Error(`Babylon draws only on WebGL: drop backend=${dx}, or use renderer=lite for WebGPU`);
      const Gx = {};
      for (const [vx, Bx] of Zx)
        if (vx.startsWith("ls.")) {
          if (vx.slice(3) === fx) throw new Error(`ls.${fx} is not allowed: use renderer=babylon|lite`);
          try {
            Gx[vx.slice(3)] = JSON.parse(Bx)
          } catch {
            Gx[vx.slice(3)] = Bx
          }
        } return {
        xx: null !== (Hx = Zx.get("xx")) && void 0 !== Hx ? Hx : "smoke",
        backend: dx,
        renderer: Sx,
        width: ux(Zx.get("w")),
        height: ux(Zx.get("h")),
        Vk: tx(Zx.get("aa")),
        freeRun: null !== (Kx = tx(Zx.get("freeRun"))) && void 0 !== Kx && Kx,
        rigOverlay: null !== (rx = tx(Zx.get("rigOverlay"))) && void 0 !== rx && rx,
        meshWorkers: null !== (ox = ux(Zx.get("meshWorkers"))) && void 0 !== ox ? ox : 1,
        worldSeed: Zx.get("worldSeed"),
        worldCenter: ax(Zx.get("worldCenter")),
        worldDistance: Rx(Zx.get("worldDistance")),
        storageOverrides: Gx,
        qh: Yx(Zx),
        packSeconds: hx(Zx, "packSeconds", Sx),
        packSecondsPerFrame: Px(Zx, Sx),
        sunDegreesPerFrame: px(Zx.get("sunDegreesPerFrame")),
        skyTime: vx(Zx.get("skyTime")),
        skyTimePerFrame: Bx(Zx),
        skyCellsBench: null !== (Tx = tx(Zx.get("skyCellsBench"))) && void 0 !== Tx && Tx
      }
    }

    function px(xx) {
      if (null === xx) return null;
      const Ex = Number(xx);
      if ("" === xx || !Number.isFinite(Ex) || Ex <= 0 || Ex > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${xx}"`);
      return Ex
    }

    function hx(xx, Ex, Hx) {
      const Kx = xx.get(Ex);
      if (null === Kx) return null;
      if ("lite" !== Hx) throw new Error(`${Ex}= needs renderer=lite: shader packs run on Lite only`);
      const rx = Number(Kx);
      if ("" === Kx || !Number.isFinite(rx) || rx < 0) throw new Error(`Expected ${Ex}= in seconds, 0 or more, got "${Kx}"`);
      return rx
    }

    function Px(xx, Ex) {
      const Hx = hx(xx, "packSecondsPerFrame", Ex);
      if (null !== Hx && !xx.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return Hx
    }

    function Zx(xx) {
      if (!xx.has("shaderPackPreset")) return;
      if (null === (0, ox.j)(xx)) throw new Error(`Unknown shaderPackPreset "${xx.get("shaderPackPreset")}" - use ${ox.e.join(", ")}`);
      const Ex = jx(xx);
      if (xx.has("shaderPackUrl") || void 0 !== Ex) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === Ex ? "shaderPackUrl=" : `variants=${Ex.trim()}`))
    }

    function jx(xx) {
      var Ex;
      return (null !== (Ex = xx.get("variants")) && void 0 !== Ex ? Ex : "").split(",").find((xx => xx.trim().startsWith("liteShaderPack")))
    }

    function Yx(xx) {
      var Ex;
      const Hx = xx.get("shaderPackUrl"),
        Kx = null !== (Ex = xx.get("shaderPackMode")) && void 0 !== Ex ? Ex : "strict";
      if (null === Hx) {
        if (xx.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== xx.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(xx) {
          return "strict" === xx || "allow" === xx
        }(Kx)) throw new Error(`Unknown shaderPackMode "${Kx}" - use strict or allow`);
      const rx = jx(xx);
      if (void 0 !== rx) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${rx.trim()}`);
      return {
        url: Hx,
        mode: Kx
      }
    }
    const Sx = [2, 10],
      dx = [2, 3];

    function Gx(xx, Ex) {
      var Hx, Kx, rx, vx;
      const Bx = Ex.worldDistance;
      if (null !== Bx) {
        if ("worldgen" !== xx.xh.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${xx.name}'s world is ${xx.xh.type}`);
        const [Ex, Hx] = Bx, [Kx, rx] = Sx, [vx, ox] = dx;
        if (Ex < Kx || Ex > rx || Hx < vx || Hx > ox) throw new Error(`worldDistance=${Ex},${Hx} is outside the client's clamp (horizontal ${Kx}-${rx}, vertical ${vx}-${ox})`)
      }
      return "worldgen" !== xx.xh.type || null === Ex.worldSeed && null === Ex.worldCenter && null === Bx ? xx : {
        ...xx,
        xh: {
          ...xx.xh,
          seed: null !== (Hx = Ex.worldSeed) && void 0 !== Hx ? Hx : xx.xh.seed,
          center: null !== (Kx = Ex.worldCenter) && void 0 !== Kx ? Kx : xx.xh.center,
          horizontalDistance: null !== (rx = null === Bx || void 0 === Bx ? void 0 : Bx[0]) && void 0 !== rx ? rx : xx.xh.horizontalDistance,
          verticalDistance: null !== (vx = null === Bx || void 0 === Bx ? void 0 : Bx[1]) && void 0 !== vx ? vx : xx.xh.verticalDistance
        }
      }
    }

    function ux(xx) {
      if (null === xx) return null;
      const Ex = Number(xx);
      if (!Number.isInteger(Ex) || Ex <= 0) throw new Error(`Expected a positive integer, got "${xx}"`);
      return Ex
    }

    function ax(xx) {
      if (null === xx) return null;
      const Ex = xx.split(",").map(Number);
      if (3 !== Ex.length || Ex.some((xx => !Number.isFinite(xx)))) throw new Error(`Expected x,y,z, got "${xx}"`);
      return [Ex[0], Ex[1], Ex[2]]
    }

    function Rx(xx) {
      if (null === xx) return null;
      const Ex = xx.split(",").map(Number);
      if (2 !== Ex.length || Ex.some((xx => !Number.isInteger(xx) || xx <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${xx}"`);
      return [Ex[0], Ex[1]]
    }

    function tx(xx) {
      return null === xx || "" === xx ? null : "0" !== xx && "false" !== xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);