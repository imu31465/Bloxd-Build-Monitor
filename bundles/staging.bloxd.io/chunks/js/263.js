export const id = 263;
export const ids = [263];
export const modules = {
  37722: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      RENDERER_STORAGE_KEY: () => ap,
      checkShaderPackPreset: () => qp,
      parseHarnessParams: () => Ip,
      parseShaderPack: () => ip,
      sceneWithWorldParams: () => dp
    });
    const Zp = 72e4,
      Tp = {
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

    function zp(pp) {
      if (null === pp) return null;
      const op = pp.trim().toLowerCase();
      if (Object.hasOwn(Tp, op)) return Tp[op];
      const gp = Number(op);
      if ("" === op || !Number.isFinite(gp)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(Tp).join(", ")}, got "${pp}"`);
      const zp = Zp / 1e3;
      return (gp % zp + zp) % zp
    }

    function Op(pp) {
      const op = pp.get("skyTimePerFrame");
      if (null === op) return null;
      const gp = Number(op);
      if ("" === op || !Number.isFinite(gp) || gp <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${op}"`);
      if (!pp.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
      if (pp.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
      return gp
    }
    var Dp = gp(5576);
    const ap = "bloxdRenderer";

    function Bp(pp) {
      return "babylon" !== pp
    }

    function Ip(pp) {
      var op, gp, Zp, Tp, Dp, Ip;
      const qp = new URLSearchParams(pp);
      if (qp.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
      const Cp = qp.get("renderer"),
        Up = null !== Cp && void 0 !== Cp ? Cp : "babylon";
      if ("babylon" !== Up && "lite" !== Up) throw new Error(`Unknown renderer "${Up}" - use babylon or lite`);
      const rp = null !== (op = qp.get("backend")) && void 0 !== op ? op : Bp(Up) ? "webgpu" : "webgl";
      if ("webgl" !== rp && "webgpu" !== rp) throw new Error(`Unknown backend "${rp}" - use webgl or webgpu`);
      if (Bp(Up) && "webgpu" !== rp) throw new Error(`renderer=${Up} is WebGPU only: drop backend=${rp} or use backend=webgpu`);
      if ("babylon" === Up && "webgl" !== rp) throw new Error(`Babylon draws only on WebGL: drop backend=${rp}, or use renderer=lite for WebGPU`);
      const dp = {};
      for (const [zp, Op] of qp)
        if (zp.startsWith("ls.")) {
          if (zp.slice(3) === ap) throw new Error(`ls.${ap} is not allowed: use renderer=babylon|lite`);
          try {
            dp[zp.slice(3)] = JSON.parse(Op)
          } catch {
            dp[zp.slice(3)] = Op
          }
        } return {
        ip: null !== (gp = qp.get("ip")) && void 0 !== gp ? gp : "smoke",
        backend: rp,
        renderer: Up,
        width: Vp(qp.get("w")),
        height: Vp(qp.get("h")),
        fW: Rp(qp.get("aa")),
        freeRun: null !== (Zp = Rp(qp.get("freeRun"))) && void 0 !== Zp && Zp,
        rigOverlay: null !== (Tp = Rp(qp.get("rigOverlay"))) && void 0 !== Tp && Tp,
        meshWorkers: null !== (Dp = Vp(qp.get("meshWorkers"))) && void 0 !== Dp ? Dp : 1,
        worldSeed: qp.get("worldSeed"),
        worldCenter: vp(qp.get("worldCenter")),
        worldDistance: Sp(qp.get("worldDistance")),
        storageOverrides: dp,
        jb: ip(qp),
        packSeconds: bp(qp, "packSeconds", Up),
        packSecondsPerFrame: jp(qp, Up),
        sunDegreesPerFrame: lp(qp.get("sunDegreesPerFrame")),
        skyTime: zp(qp.get("skyTime")),
        skyTimePerFrame: Op(qp),
        skyCellsBench: null !== (Ip = Rp(qp.get("skyCellsBench"))) && void 0 !== Ip && Ip
      }
    }

    function lp(pp) {
      if (null === pp) return null;
      const op = Number(pp);
      if ("" === pp || !Number.isFinite(op) || op <= 0 || op > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${pp}"`);
      return op
    }

    function bp(pp, op, gp) {
      const Zp = pp.get(op);
      if (null === Zp) return null;
      if ("lite" !== gp) throw new Error(`${op}= needs renderer=lite: shader packs run on Lite only`);
      const Tp = Number(Zp);
      if ("" === Zp || !Number.isFinite(Tp) || Tp < 0) throw new Error(`Expected ${op}= in seconds, 0 or more, got "${Zp}"`);
      return Tp
    }

    function jp(pp, op) {
      const gp = bp(pp, "packSecondsPerFrame", op);
      if (null !== gp && !pp.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
      return gp
    }

    function qp(pp) {
      if (!pp.has("shaderPackPreset")) return;
      if (null === (0, Dp.j)(pp)) throw new Error(`Unknown shaderPackPreset "${pp.get("shaderPackPreset")}" - use ${Dp.d.join(", ")}`);
      const op = Cp(pp);
      if (pp.has("shaderPackUrl") || void 0 !== op) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === op ? "shaderPackUrl=" : `variants=${op.trim()}`))
    }

    function Cp(pp) {
      var op;
      return (null !== (op = pp.get("variants")) && void 0 !== op ? op : "").split(",").find((pp => pp.trim().startsWith("liteShaderPack")))
    }

    function ip(pp) {
      var op;
      const gp = pp.get("shaderPackUrl"),
        Zp = null !== (op = pp.get("shaderPackMode")) && void 0 !== op ? op : "strict";
      if (null === gp) {
        if (pp.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== pp.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(pp) {
          return "strict" === pp || "allow" === pp
        }(Zp)) throw new Error(`Unknown shaderPackMode "${Zp}" - use strict or allow`);
      const Tp = Cp(pp);
      if (void 0 !== Tp) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Tp.trim()}`);
      return {
        url: gp,
        mode: Zp
      }
    }
    const Up = [2, 10],
      rp = [2, 3];

    function dp(pp, op) {
      var gp, Zp, Tp, zp;
      const Op = op.worldDistance;
      if (null !== Op) {
        if ("worldgen" !== pp.Xl.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${pp.name}'s world is ${pp.Xl.type}`);
        const [op, gp] = Op, [Zp, Tp] = Up, [zp, Dp] = rp;
        if (op < Zp || op > Tp || gp < zp || gp > Dp) throw new Error(`worldDistance=${op},${gp} is outside the client's clamp (horizontal ${Zp}-${Tp}, vertical ${zp}-${Dp})`)
      }
      return "worldgen" !== pp.Xl.type || null === op.worldSeed && null === op.worldCenter && null === Op ? pp : {
        ...pp,
        Xl: {
          ...pp.Xl,
          seed: null !== (gp = op.worldSeed) && void 0 !== gp ? gp : pp.Xl.seed,
          center: null !== (Zp = op.worldCenter) && void 0 !== Zp ? Zp : pp.Xl.center,
          horizontalDistance: null !== (Tp = null === Op || void 0 === Op ? void 0 : Op[0]) && void 0 !== Tp ? Tp : pp.Xl.horizontalDistance,
          verticalDistance: null !== (zp = null === Op || void 0 === Op ? void 0 : Op[1]) && void 0 !== zp ? zp : pp.Xl.verticalDistance
        }
      }
    }

    function Vp(pp) {
      if (null === pp) return null;
      const op = Number(pp);
      if (!Number.isInteger(op) || op <= 0) throw new Error(`Expected a positive integer, got "${pp}"`);
      return op
    }

    function vp(pp) {
      if (null === pp) return null;
      const op = pp.split(",").map(Number);
      if (3 !== op.length || op.some((pp => !Number.isFinite(pp)))) throw new Error(`Expected x,y,z, got "${pp}"`);
      return [op[0], op[1], op[2]]
    }

    function Sp(pp) {
      if (null === pp) return null;
      const op = pp.split(",").map(Number);
      if (2 !== op.length || op.some((pp => !Number.isInteger(pp) || pp <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${pp}"`);
      return [op[0], op[1]]
    }

    function Rp(pp) {
      return null === pp || "" === pp ? null : "0" !== pp && "false" !== pp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);