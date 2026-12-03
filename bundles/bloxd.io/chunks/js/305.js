export const id = 305;
export const ids = [305];
export const modules = {
  42179: (UU, uU, FU) => {
    var tU = {
      "./cape_cow_cream.png": 30166,
      "./cape_cow_normal.png": 30174,
      "./cape_creator_level1.png": 30177,
      "./cape_creator_level2.png": 30184,
      "./cape_creator_level3.png": 30193,
      "./cape_none.png": 30202,
      "./cape_pig.png": 30211,
      "./cape_sheep.png": 30220,
      "./cape_super.png": 30229,
      "./cape_super_inverted.png": 30238,
      "./cape_youtuber.png": 30247
    };

    function aU(UU) {
      var uU = gU(UU);
      return FU(uU)
    }

    function gU(UU) {
      if (!FU.o(tU, UU)) {
        var uU = new Error("Cannot find module '" + UU + "'");
        throw uU.code = "MODULE_NOT_FOUND", uU
      }
      return tU[UU]
    }
    aU.keys = function() {
      return Object.keys(tU)
    }, aU.resolve = gU, UU.exports = aU, aU.id = 42179
  },
  42538: (UU, uU, FU) => {
    function tU(UU) {
      return void 0 === UU ? void 0 : [UU[0], UU[1], UU[2]]
    }

    function aU(UU) {
      const uU = UU.particles;
      return {
        opts: {
          texture: uU.texture,
          capacity: uU.capacity,
          minLifeTime: uU.minLifeTime,
          maxLifeTime: uU.maxLifeTime,
          minSize: uU.minSize,
          maxSize: uU.maxSize,
          minEmitPower: uU.minEmitPower,
          maxEmitPower: uU.maxEmitPower,
          emitRate: uU.emitRate,
          gravity: tU(uU.gravity),
          dir1: tU(uU.dir1),
          dir2: tU(uU.dir2),
          colorGradients: uU.colorGradients,
          blendMode: uU.blendMode
        },
        half: [uU.width / 2, uU.height / 2, uU.depth / 2]
      }
    }
    FU.d(uU, {
      b: () => aU
    })
  },
  42536: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      g: () => tU
    });
    const tU = 130,
      aU = {
        hat: {
          hat_0_0: 141,
          hat_0_1: 141,
          hat_0_2: 141,
          hat_0_3: 141,
          hat_0_4: 141,
          hat_0_5: 141,
          hat_0_6: 141,
          hat_13_0: 148,
          hat_13_1: 148,
          hat_13_2: 148,
          hat_13_3: 148,
          hat_13_4: 148,
          hat_13_5: 148,
          hat_13_6: 148,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 137,
          hat_15_1: 137,
          hat_15_2: 137,
          hat_15_3: 137,
          hat_15_4: 137,
          hat_15_5: 137,
          hat_15_6: 137,
          hat_16_0: 138,
          hat_16_1: 138,
          hat_16_2: 138,
          hat_16_3: 138,
          hat_16_4: 138,
          hat_16_5: 138,
          hat_17_0: 164,
          hat_17_1: 164,
          hat_17_2: 164,
          hat_17_3: 164,
          hat_17_4: 164,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
          hat_19_0: 150,
          hat_19_1: 150,
          hat_19_2: 150,
          hat_19_3: 150,
          hat_19_4: 150,
          hat_1_0: 133,
          hat_1_1: 133,
          hat_1_2: 133,
          hat_1_3: 133,
          hat_1_4: 133,
          hat_1_5: 133,
          hat_1_6: 133,
          hat_20_0: 132,
          hat_20_1: 132,
          hat_20_2: 132,
          hat_20_3: 132,
          hat_20_4: 132,
          hat_20_5: 132,
          hat_22_0: 139,
          hat_22_1: 139,
          hat_22_2: 139,
          hat_22_3: 139,
          hat_22_4: 139,
          hat_22_5: 139,
          hat_22_6: 139,
          hat_22_7: 139,
          hat_23_0: 160,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 147,
          hat_27_0: 199,
          hat_27_1: 199,
          hat_27_2: 199,
          hat_27_3: 199,
          hat_27_4: 199,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 161,
          hat_29_1: 161,
          hat_29_2: 161,
          hat_29_3: 161,
          hat_2_0: 134,
          hat_2_1: 134,
          hat_2_2: 134,
          hat_2_3: 134,
          hat_2_4: 134,
          hat_2_5: 134,
          hat_2_6: 134,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 142,
          hat_32: 154,
          hat_33: 154,
          hat_34: 153,
          hat_35: 151,
          hat_36: 170,
          hat_37: 151
        },
        head: {
          head_10_0: 139,
          head_10_1: 139,
          head_10_2: 139,
          head_10_3: 139,
          head_10_4: 139,
          head_10_5: 139,
          head_10_6: 139,
          head_11_0: 156,
          head_11_1: 156,
          head_11_2: 156,
          head_11_3: 156,
          head_11_4: 156,
          head_11_5: 156,
          head_11_6: 156,
          head_14_0: 141,
          head_14_1: 141,
          head_14_2: 141,
          head_14_3: 141,
          head_14_4: 141,
          head_14_5: 141,
          head_15_0: 137,
          head_15_1: 137,
          head_15_2: 137,
          head_15_3: 137,
          head_15_4: 137,
          head_15_5: 137,
          head_21_0: 131,
          head_21_1: 131,
          head_21_2: 131,
          head_21_3: 131,
          head_21_4: 131
        },
        back: {
          back_11: 135
        }
      }
  },
  42500: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      f: () => dU,
      j: () => NU,
      k: () => pU
    });
    var tU = FU(229);
    const aU = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      gU = "PetRoot";
    let pU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      nU = aU;
    new Map, new Map;

    function NU(UU) {
      var uU;
      return null !== (uU = (0, tU.b)(pU, UU)) && void 0 !== uU ? uU : null
    }

    function dU(UU) {
      var uU;
      return null !== (uU = (0, tU.b)(nU, UU)) && void 0 !== uU ? uU : null
    }
  },
  42531: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => dU,
      g: () => NU,
      i: () => oU
    });
    var tU = FU(229),
      aU = FU(3516),
      gU = FU(42536);
    const pU = ["hat", "head"];
    class nU {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.Re = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(UU) {
        var uU;
        const {
          feet: FU,
          heading: tU,
          tuning: aU
        } = UU, gU = Math.min(Math.max(UU.dt, 0), .1), {
          pose: pU,
          Re: nU,
          target: dU
        } = this;
        if (this.started && gU > 0) {
          const UU = Math.hypot(FU[0] - this.lastFeet[0], FU[1] - this.lastFeet[1], FU[2] - this.lastFeet[2]);
          this.speed += (UU / gU - this.speed) * Math.min(gU / .15, 1)
        }
        this.lastFeet[0] = FU[0], this.lastFeet[1] = FU[1], this.lastFeet[2] = FU[2], this.stillS = this.speed > .3 ? 0 : this.stillS + gU;
        const AU = this.stillS >= .6 ? "perched" : "flying";
        "flying" === AU && "perched" === pU.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += gU, pU.mode = AU;
        const WU = Math.sin(tU),
          KU = Math.cos(tU);
        "perched" === AU ? (oU(dU, FU, aU.perchOffset, WU, KU), dU[1] += UU.headTopY - FU[1]) : (oU(dU, FU, aU.followOffset, WU, KU), dU[1] += NU(aU, UU.timeS));
        const {
          pos: xU
        } = pU, LU = Math.hypot(dU[0] - xU[0], dU[1] - xU[1], dU[2] - xU[2]);
        if (!this.started || LU > 8 || "perched" === AU && (this.perchLocked || LU < .05)) this.perchLocked = this.started && "perched" === AU, xU[0] = dU[0], xU[1] = dU[1], xU[2] = dU[2], nU[0] = nU[1] = nU[2] = 0;
        else {
          const UU = aU.followStiffness;
          for (let uU = 0; uU < 3; uU++) nU[uU] += (UU * UU * (dU[uU] - xU[uU]) - 2 * UU * nU[uU]) * gU, xU[uU] += nU[uU] * gU
        }
        const eU = tU + aU.yawOffset;
        var bU;
        return this.started ? pU.yaw += ((bU = eU - pU.yaw) - 2 * Math.PI * Math.round(bU / (2 * Math.PI))) * Math.min(8 * gU, 1) : pU.yaw = eU, this.started = !0, pU.seated = "perched" === AU && this.perchLocked, pU.clip = null === (uU = aU.clips) || void 0 === uU ? void 0 : uU[this.SU(AU)], pU
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      SU(UU) {
        return "perched" === UU ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function NU(UU, uU) {
      return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * uU)
    }

    function dU(UU, uU) {
      let FU = gU.g;
      for (const nU of pU) {
        const pU = UU[nU];
        if (void 0 === pU) continue;
        const NU = (0, tU.b)(gU.d[nU], pU);
        void 0 !== NU && NU > FU && !AU((0, tU.b)(aU.g[nU], pU), uU) && (FU = NU)
      }
      return (FU - gU.g) / 64
    }

    function AU(UU, uU) {
      var FU;
      const tU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.attachments) && void 0 !== FU ? FU : [];
      return tU.length > 0 && tU.every((UU => {
        var FU, tU;
        return null !== (FU = null === (tU = UU.hideOnArmourPartsEquip) || void 0 === tU ? void 0 : tU.some(uU)) && void 0 !== FU && FU
      }))
    }

    function oU(UU, uU, FU, tU, aU) {
      const [gU, pU, nU] = FU;
      UU[0] = uU[0] + gU * aU + nU * tU, UU[1] = uU[1] + pU, UU[2] = uU[2] - gU * tU + nU * aU
    }
  },
  42249: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(402),
      aU = FU.n(tU);
    const gU = [0, 0, 0];

    function pU(UU, uU, FU, tU, pU, nU) {
      const NU = tU ? UU.cameraRotationOffset : aU().ZERO;
      aU().set(gU, pU[0], pU[1], 0), aU().ce(gU, gU, aU().ZERO, UU.Go + UU.je[2] + NU[2]), aU().he(gU, gU, aU().ZERO, FU + UU.je[0] + NU[0]), aU().ye(gU, gU, aU().ZERO, uU + UU.je[1] + NU[1]), aU().add(nU, nU, gU)
    }
  },
  42507: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(40392),
      aU = FU(41191);

    function gU(UU, uU) {
      var FU;
      UU.blendMode = uU.blendMode, UU.minLifeTime = uU.minLifeTime, UU.maxLifeTime = uU.maxLifeTime, UU.minSize = uU.minSize, UU.maxSize = uU.maxSize, UU.minEmitPower = uU.minEmitPower, UU.maxEmitPower = uU.maxEmitPower;
      const gU = null !== (FU = uU.gravity) && void 0 !== FU ? FU : [0, 0, 0];
      UU.gravity = new tU.tL(gU[0], gU[1], gU[2]);
      for (const tU of uU.colorGradients) UU.addColorGradient(tU.timeFraction, (0, aU.j)(tU.minColor), tU.maxColor ? (0, aU.j)(tU.maxColor) : void 0)
    }
  },
  42108: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => vU,
      f: () => GU,
      g: () => sU,
      k: () => hU,
      n: () => EU,
      o: () => CU
    });
    var tU = FU(371),
      aU = FU(42122),
      gU = FU(4552),
      pU = FU(4561),
      nU = FU(42110),
      NU = FU(42118),
      dU = FU(22),
      AU = FU(112),
      oU = FU(4742),
      WU = FU(101),
      KU = FU(139),
      xU = FU(34),
      LU = FU(349),
      eU = FU(5589),
      bU = FU(126);
    const qU = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function CU(UU) {
      var uU;
      const FU = null !== (uU = AU.currentUrl.getSearchParam(UU)) && void 0 !== uU ? uU : xU.g.getItem(UU);
      return null === FU || void 0 === FU || "" === FU ? null : "0" !== FU && "false" !== FU && !1 !== FU && 0 !== FU
    }
    async function vU(UU, uU) {
      (0, gU.z)(null);
      const FU = (0, pU.n)((0, pU.m)(uU.useWebGpu, !0));
      (0, WU.setWebGpuRequested)("lite" === FU.requested && (0, WU.getWebGpuSupported)());
      const nU = (0, pU.e)(FU.source);
      null !== nU && console.info(`Renderer: ${FU.requested} from ${nU}`), null !== FU.fallbackReason && console.warn(`Renderer: ${FU.fallbackReason}`);
      let AU = FU.fallbackReason;
      if ("webgl2" !== FU.choice) {
        const nU = await async function(UU, uU, FU, pU) {
          const nU = await (0, WU.probeWebGpuAdapter)();
          if ("usable" !== nU) return (0, WU.setWebGpuFallbackReason)(nU), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (FU && !0 !== xU.g.getItem(tU.sc)) {
            if (!0 === xU.g.getItem(bU.L)) return (0, WU.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), bU.e;
            if (!uU.packForcesWebGpu && !0 === xU.g.getItem(bU.G)) return (0, WU.setWebGpuFallbackReason)(bU.b), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), bU.d;
            if (await (0, LU.n)(), (0, LU.g)()) return (0, WU.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), LU.c
          }
          let AU = "load_failed";
          try {
            const {
              create: FU
            } = await (0, gU.q)(pU).load();
            AU = "start_failed";
            const tU = dU.d.antiAliasingOnWebGpuAdapter((0, KU.h)()),
              aU = (0, NU.e)(UU),
              nU = (0, NU.d)(aU, {
                size: UU => (0, oU.o)(aU, UU)
              });
            return await FU(UU, {
              Qm: tU,
              sceneDepth: uU.sceneDepth,
              sunShadow: uU.sunShadow,
              bufferSize: nU
            })
          } catch (eU) {
            const UU = (0, aU.c)(eU);
            (0, WU.setWebGpuFallbackReason)(UU ? qU[UU] : AU);
            const uU = null === eU || void 0 === eU ? void 0 : eU.fallbackReason;
            return "string" === typeof uU ? (console.warn(`Lite could not start, falling back to WebGL: ${String(eU)}`), uU) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", eU), "it failed to start (see the console)")
          }
        }(UU, uU, "setting" === FU.source, FU.choice);
        if ("lite" === FU.choice && xU.g.setItem(bU.u, "string" === typeof nU), "string" !== typeof nU) return dU.d.followGameGpu((0, KU.h)(), nU.sampleCount > 1), (0, WU.setWebGpuFallbackReason)("none"), (0, pU.q)(FU), (0, gU.z)(nU), {
          lite: nU
        };
        AU = (0, pU.b)(FU.choice, [nU]), UU.replaceWith(UU.cloneNode(!1))
      } else "lite" === FU.requested ? (0, WU.setWebGpuFallbackReason)("load_failed") : "default" === FU.source && uU.webGpuDefaultOffReason ? (0, WU.setWebGpuFallbackReason)(uU.webGpuDefaultOffReason) : (0, WU.setWebGpuFallbackReason)("not_requested");
      return (0, pU.q)({
        ...FU,
        choice: "webgl2",
        fallbackReason: AU
      }), dU.d.followGameGpu(null), {
        lite: null
      }
    }

    function iU() {
      return Promise.all([FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(326), FU.e(341), FU.e(325), FU.e(319), FU.e(320), FU.e(303), FU.e(0)]).then((() => FU(56642)))
    }
    async function sU() {
      return (await iU()).createSceneParticleSystem
    }
    async function GU() {
      Promise.all([FU.e(316), FU.e(657)]).then((() => FU(56716))).then((UU => {
        UU.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [UU, uU] = await Promise.all([iU(), Promise.all([FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(326), FU.e(341), FU.e(325), FU.e(319), FU.e(320), FU.e(303), FU.e(0)]).then((() => FU(56730))), Promise.all([FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(326), FU.e(341), FU.e(325), FU.e(319), FU.e(320), FU.e(303), FU.e(0)]).then((() => FU(44887)))]);
      return (0, nU.e)(uU.SkyMaterial), UU.default
    }

    function PU(UU) {
      return "lite" === (0, pU.n)((0, pU.m)(UU, !1)).choice && (0, WU.getWebGpuSupported)() && !xU.g.getItem(bU.u)
    }

    function hU(UU) {
      PU(UU) || GU().catch((UU => {
        console.warn("Failed to prefetch noa's Babylon backend.", UU)
      }))
    }

    function EU(UU) {
      (0, eU.g)((() => {
        PU(UU) ? (0, gU.m)().load().catch((UU => {
          console.warn("Failed to prefetch the Lite renderer.", UU)
        })) : hU(UU)
      }))
    }
  },
  42118: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      e: () => pU
    });
    var tU = FU(22),
      aU = FU(36663),
      gU = FU(4742);

    function pU(UU) {
      var uU;
      return null !== (uU = UU.parentElement) && void 0 !== uU ? uU : UU
    }

    function nU(UU, uU) {
      if (UU.clientWidth <= 0 || UU.clientHeight <= 0 || aU.d.isHeld()) return null;
      const FU = (0, gU.r)(),
        [pU, nU] = uU.size(FU);
      return (0, gU.v)(pU, nU, FU, tU.d.get("clientEscMenuOptions").pixelScale)
    }
  },
  42261: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      d: () => aU
    });
    const tU = 2.2;

    function aU(UU) {
      let uU = 0;
      return UU > 5 && (uU = .12 * Math.min(UU - 5, 15), UU > 20 && (uU += .01 * (UU - 20))), 1.4 + uU
    }
  },
  42243: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU,
      f: () => NU,
      h: () => pU,
      l: () => eU,
      o: () => xU,
      q: () => dU,
      r: () => oU,
      v: () => AU,
      x: () => LU
    });
    var tU = FU(40392),
      aU = FU(40684),
      gU = FU(42249);
    const pU = 0,
      nU = 1,
      NU = 18;

    function dU(UU) {
      return !1 !== UU && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function AU(UU, uU) {
      return null !== UU && void 0 !== UU ? UU : uU
    }

    function oU(UU, uU, FU) {
      return uU && !FU ? Math.max(1, UU / NU) : 1
    }
    const WU = new WeakMap,
      KU = [0, 0, 0];

    function xU(UU) {
      const uU = UU.camera,
        FU = Math.min(uU.PUU, uU.jUU),
        tU = 0 !== FU ? uU.MUU() : UU.Gy.sUU(uU.vUU).XUU,
        aU = FU * UU.bloxd.fUU(UU.pY),
        pU = uU.VUU();
      for (let gU = 0; gU < 3; gU++) KU[gU] = tU[gU] - pU[gU] * aU;
      return (0, gU.e)(uU, uU.heading, uU.pitch, 0 !== FU, UU.Io.puU().nuU, KU), KU
    }

    function LU(UU, uU, FU, aU) {
      const gU = UU.Gy.daU(FU),
        pU = gU.offset;
      pU[0] = pU[1] = pU[2] = 0;
      const nU = UU.Gy.daU(uU);
      if (aU || !nU || !gU.mesh.isEnabled() || !gU.mesh.isVisible) return 1;
      const NU = UU.Gy.sUU(FU).XUU,
        dU = xU(UU),
        AU = UU.camera.VUU(),
        oU = dU[0] - NU[0],
        KU = dU[1] - NU[1],
        LU = dU[2] - NU[2];
      if (-(AU[0] * oU + AU[1] * KU + AU[2] * LU) <= 0 || Math.hypot(oU, KU, LU) < .1) return 1;
      const eU = UU.Io.vY().getFrameId();
      let bU = WU.get(nU);
      if (bU || (bU = {
          frame: -1,
          minimum: new tU.tL,
          maximum: new tU.tL,
          valid: !1
        }, WU.set(nU, bU)), bU.frame !== eU)
        if (bU.frame = eU, nU.sgU) bU.valid = UU.Io.ZY.getObjectBounds(nU.rY, bU.minimum, bU.maximum);
        else {
          bU.minimum.xFU(1 / 0), bU.maximum.xFU(-1 / 0), bU.valid = !1;
          const UU = [nU.mesh, ...nU.mesh.getChildMeshes(!1)];
          for (const uU of UU) {
            if (!("getTotalVertices" in uU) || !uU.isEnabled() || !uU.isVisible || !uU.getTotalVertices()) continue;
            uU.computeWorldMatrix();
            const UU = uU.nD().boundingBox;
            bU.minimum.minimizeInPlace(UU.minimumWorld), bU.maximum.maximizeInPlace(UU.maximumWorld), bU.valid = !0
          }
        } if (!bU.valid) return 1;
      const qU = function(UU, uU, FU, tU, aU) {
        const gU = uU[0] - UU[0],
          pU = uU[1] - UU[1],
          nU = uU[2] - UU[2],
          NU = Math.hypot(gU, pU, nU),
          dU = -(aU[0] * gU + aU[1] * pU + aU[2] * nU);
        if (NU < .1 || dU <= 0) return 0;
        const AU = (Math.abs(aU[0]) * (tU.x - FU.x) + Math.abs(aU[1]) * (tU.y - FU.y) + Math.abs(aU[2]) * (tU.z - FU.z)) / 2,
          oU = -(aU[0] * ((FU.x + tU.x) / 2 - UU[0]) + aU[1] * ((FU.y + tU.y) / 2 - UU[1]) + aU[2] * ((FU.z + tU.z) / 2 - UU[2]));
        return Math.max(0, Math.min((oU + AU + .01) / dU, 2 * AU / dU, 1 - .1 / dU))
      }(NU, dU, bU.minimum, bU.maximum, UU.camera.VUU());
      for (let tU = 0; tU < 3; tU++) pU[tU] = (dU[tU] - NU[tU]) * qU;
      return 1 - qU
    }

    function eU(UU, uU) {
      const {
        mesh: FU,
        offset: tU
      } = UU.Gy.daU(uU), gU = UU.Gy.sUU(uU).XUU, pU = gU[0] + tU[0], nU = gU[1] + tU[1], NU = gU[2] + tU[2];
      (0, aU.q)(FU, pU, nU, NU)
    }
  },
  42171: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => WU
    });
    var tU = FU(40523),
      aU = FU(40642),
      gU = FU(40632),
      pU = FU(40546),
      nU = FU(40530);

    function NU(UU) {
      return `\n\t\t\t\t${(0,nU.w)(UU,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, nU.A)(UU, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, nU.A)(UU, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, nU.o)(UU, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function dU(UU, uU) {
      let FU = (0, nU.zb)(UU, "skele" + (uU - 1));
      for (let aU = uU - 2; aU >= 0; aU--) FU = (0, nU.rb)(UU, `boneIdx == ${aU}`, (0, nU.zb)(UU, `skele${aU}`), FU);
      const tU = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,nU.A)(UU,"int","boneIdx",(0,nU.ub)(UU,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,nU.A)(UU,"vec3","bone",FU)}\n\t\t\t\t${(0,nU.A)(UU,"vec2","pivot",(0,nU.o)(UU,"vec2","0.0",`${(0,nU.Fb)(UU,"position")}.z`))}\n\t\t\t\t${(0,nU.$)(UU)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${tU}));`:`positionUpdated.yz += ${tU};`}\n\t\t`
    }

    function AU(UU) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,nU.o)(UU,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const oU = {
        x: 0,
        y: 0,
        z: 0,
        Ao(UU, uU) {
          return this.x = UU[uU], this.y = UU[uU + 1], this.z = UU[uU + 2], this
        }
      },
      WU = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (UU, uU) => ({
          ...(0, tU.c)("CAPE"),
          BLOXD_CAPE_BONES: `${UU}`,
          BLOXD_CAPE_MAX_Y: (0, aU.ub)(uU)
        }),
        getUniforms(UU) {
          return (0, gU.c)(function(UU) {
            const uU = [];
            for (let FU = 0; FU < UU; FU++) uU.push({
              name: `skele${FU}`,
              type: "highp vec3"
            });
            return uU
          }(this.skeleLen), "vertex", UU)
        },
        bind(UU) {
          for (let uU = 0; uU < this.skeleLen; uU++) UU.updateVector3(`skele${uU}`, oU.Ao(this.skele, 3 * uU))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(UU, uU) {
          return "vertex" !== UU ? null : {
            CUSTOM_VERTEX_DEFINITIONS: NU(uU),
            CUSTOM_VERTEX_UPDATE_POSITION: dU(uU, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: AU(uU)
          }
        }
      };
    (0, pU.k)(WU)
  },
  42059: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU,
      i: () => oU
    });
    var tU = FU(40523),
      aU = FU(40632),
      gU = FU(40530),
      pU = FU(40546);
    const nU = "bloxdTextLodBias",
      NU = [{
        name: nU,
        type: "float"
      }],
      dU = "bloxdTextSample",
      AU = {
        planes: -.5,
        boards: -.5
      },
      oU = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, tU.c)("TEXT_SAMPLER"),
        getUniforms: UU => (0, aU.c)(NU, "fragment", UU),
        bind(UU) {
          UU.updateFloat(nU, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(UU, uU) {
          if ("fragment" !== UU) return null;
          const FU = (0, gU.F)(uU, `vec4 ${dU}(sampler2D s, vec2 uv, float bias)`, `fn ${dU}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            tU = (0, gU.F)(uU, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            aU = `${(0,gU.T)(uU,"vDiffuseUV")} + uvOffset`,
            pU = (0, gU.F)(uU, `${dU}(diffuseSampler, ${aU}, ${(0,gU.zb)(uU,nU)})`, `${dU}(diffuseSampler, diffuseSamplerSampler, ${aU}, ${(0,gU.zb)(uU,nU)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${FU} {\n\t\t\t\t\t${(0,gU.A)(uU,"vec4","texel",tU)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,gU.o)(uU,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,gU.o)(uU,"vec3","0.0")}, ${(0,gU.o)(uU,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, gU.B)(uU)]: `baseColor = ${pU};`
          }
        }
      };
    (0, pU.k)(oU)
  },
  42110: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU,
      e: () => nU,
      g: () => NU
    });
    var tU = FU(40676),
      aU = FU(40563);
    const gU = new Set;
    let pU = null;

    function nU(UU) {
      pU = UU
    }

    function NU(UU) {
      if (!pU) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new pU("sky", UU)
    }

    function dU(UU, uU, FU) {
      if (!(0, tU.f)(UU)) return void UU.material.forceCompilation(UU, uU);
      const pU = () => {
        if (UU.uZ()) return void gU.delete(UU);
        const tU = (0, aU.jb)(UU.material);
        if (![null === tU || void 0 === tU ? void 0 : tU.diffuseTexture, null === tU || void 0 === tU ? void 0 : tU.opacityTexture, null === tU || void 0 === tU ? void 0 : tU.emissiveTexture, null === tU || void 0 === tU ? void 0 : tU.reflectionTexture].every((UU => !UU || FU.prepareTexture(UU)))) return gU.add(UU), void setTimeout(pU, 16);
        gU.delete(UU), uU()
      };
      pU()
    }
  },
  42235: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => XU,
      f: () => Uu,
      j: () => OU,
      l: () => Wu,
      o: () => Nu,
      q: () => nu,
      t: () => lU,
      w: () => VU,
      x: () => TU,
      y: () => gu,
      B: () => Ku
    });
    var tU = FU(1424),
      aU = FU(1498),
      gU = FU(371),
      pU = FU(703),
      nU = FU(2565),
      NU = FU(1717),
      dU = FU(5989),
      AU = FU(6011),
      oU = FU(2841),
      WU = FU(40584),
      KU = FU(40577),
      xU = FU(41226),
      LU = FU(40841),
      eU = FU(40713),
      bU = FU(40504),
      qU = FU(42243),
      CU = FU(41258),
      vU = FU(42051),
      iU = FU(40551),
      sU = FU(40652),
      GU = FU(721),
      PU = FU(1512),
      hU = FU(2406),
      EU = FU(5147),
      yU = FU(5144),
      cU = FU(2371),
      zU = FU(22),
      JU = FU(10820),
      SU = FU(5968),
      ZU = FU(5995),
      jU = FU(5998);

    function QU(UU, uU, FU, tU, aU, gU, pU, nU) {
      for (const NU of [-1, 1])
        for (const gU of [-1, 1]) rU(UU, uU, FU + nU * NU, tU + nU * gU, aU, pU);
      rU(UU, uU, FU, tU, aU, gU)
    }

    function rU(UU, uU, FU, tU, aU, gU) {
      UU.save(), UU.translate(FU, tU), UU.scale(aU, aU), UU.fillStyle = gU, UU.fill(uU), UU.restore()
    }
    var IU = FU(39134),
      kU = FU(39141);
    const BU = Object.create(null),
      MU = Object.create(null),
      XU = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        TEXT_PLANE_RATIO: .2 / 64,
        LINE_SPACING: 8,
        ICON_PADDING: 6,
        ANIMATE_IN_DELAY: 40,
        EFFECT_ICON_SIZE: 70
      },
      RU = {
        text: UU => `bolder ${UU}px 'Jetbrains Mono'`
      },
      fU = 41;

    function lU(UU, uU) {
      return UU.flatMap((UU => {
        var FU;
        if ("object" === typeof UU && "chatTag" in UU) return [UU];
        if (HU(UU)) return [UU];
        if ((0, gU.Jb)(UU)) return [{
          str: ""
        }];
        if ((0, gU.Hb)(UU)) {
          const FU = (0, JU.b)(UU.action);
          if (FU) {
            var pU;
            const tU = UU.style;
            return [{
              icon: (0, JU.c)(FU),
              style: {
                fontSize: null !== (pU = null === tU || void 0 === tU ? void 0 : tU.fontSize) && void 0 !== pU ? pU : `${uU}px`,
                opacity: null === tU || void 0 === tU ? void 0 : tU.opacity
              }
            }]
          }
          const tU = (0, cU.p)(UU.action, zU.d.get("isTouchScreen")),
            aU = (0, cU.n)(UU.action);
          null === tU && null === aU && console.warn(`No key binding found for action: ${UU.action}`), UU = {
            str: null !== tU && void 0 !== tU ? tU : (0, cU.j)(aU),
            style: UU.style
          }
        }
        let nU;
        return nU = "string" !== typeof UU && "str" in UU ? UU : {
            str: UU
          }, null !== (FU = nU.style) && void 0 !== FU && FU.fontSize ? nU.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : nU.style ? nU.style.fontSize = `${uU}px` : nU.style = {
            fontSize: `${uU}px`
          },
          function(UU) {
            if ("object" !== typeof UU.str || !("translationKey" in UU.str)) return [UU];
            const uU = aU.h.get().getCurrentLanguageCode(),
              FU = (0, tU.r)(UU.str.params, hU.b.shown),
              gU = (0, tU.u)(uU, UU.str.translationKey, FU);
            if (gU.every((UU => "string" === typeof UU))) return [UU];
            return gU.map((uU => "string" === typeof uU ? {
              str: uU,
              style: UU.style
            } : {
              icon: uU.icon,
              style: {
                fontSize: UU.style.fontSize,
                opacity: UU.style.opacity
              }
            }))
          }(nU)
      }))
    }

    function OU(UU) {
      const uU = Object.keys(UU).length;
      return {
        width: XU.EFFECT_ICON_SIZE * uU,
        height: uU > 0 ? XU.EFFECT_ICON_SIZE : 0
      }
    }

    function TU(UU) {
      return UU && void 0 !== UU.str
    }

    function HU(UU) {
      return UU && "object" === typeof UU && "icon" in UU && !("mainRGB" in UU)
    }

    function mU(UU) {
      return UU && "object" === typeof UU && "mainRGB" in UU
    }

    function wU(UU) {
      var uU, FU;
      const tU = null !== (uU = TU(UU) ? null === (FU = UU.style) || void 0 === FU ? void 0 : FU.fontSize : void 0) && void 0 !== uU ? uU : `${XU.DEFAULT_FONT_SIZE}px`;
      return RU.text(Number(tU.replace("px", "")))
    }

    function YU(UU) {
      var uU;
      const FU = null !== (uU = Object.hasOwn(kU.e, UU) ? kU.e[UU] : null) && void 0 !== uU ? uU : (0, NU.d)(UU, (0, NU.m)(UU));
      return FU || console.warn(`Unknown rank icon "${UU}" \u2014 not in the bundled Font Awesome subset.`), FU
    }

    function VU(UU) {
      return mU(UU) ? "" : DU(UU)
    }

    function DU(UU) {
      if (!TU(UU)) return "";
      if ("string" === typeof UU.str) return UU.str;
      if ("translationKey" in UU.str) {
        const uU = aU.h.get().getCurrentLanguageCode(),
          FU = (0, tU.r)(UU.str.params, hU.b.shown);
        return (0, tU.x)(uU, UU.str.translationKey, FU)
      }
      return "entityName" in UU.str ? (0, PU.g)(UU.str.entityName, hU.b.shown) : ""
    }

    function Uu(UU, uU) {
      if ((0, GU.Q)(UU) || 0 === UU.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let FU = 0;
      for (const pU of UU) {
        const UU = ou(pU);
        FU = Math.max(FU, UU)
      }
      const tU = FU + XU.VERTICAL_PADDING,
        aU = [];
      let gU = 0;
      gU += tu(void 0, UU[0]);
      for (let pU = 0; pU < UU.length; pU++) {
        const FU = UU[pU],
          tU = {
            x: gU,
            width: 0
          };
        gU += uu(FU, uU), gU += tu(FU, UU[pU + 1]), tU.width = gU - tU.x, aU.push(tU)
      }
      return {
        width: gU,
        height: tU,
        sizeCache: aU
      }
    }

    function uu(UU, uU) {
      if (HU(UU)) return ou(UU);
      if (mU(UU)) return UU.icon === pU.r ? nU.c + XU.HORIZONTAL_PADDING : function(UU) {
        const uU = YU(UU);
        if (!uU) return fU;
        const [FU, tU] = uU.icon;
        return fU * (FU / tU)
      }(UU.icon) + XU.HORIZONTAL_PADDING;
      const FU = wU(UU);
      return function(UU, uU, FU) {
        return FU.font = uU, FU.measureText(UU).width
      }(DU(UU), FU, uU)
    }

    function Fu(UU) {
      return TU(UU) || HU(UU)
    }

    function tu(UU, uU) {
      const FU = Fu(UU),
        tU = Fu(uU);
      return void 0 === UU && !tU || !FU && void 0 === uU ? 0 : FU !== tU ? .5 * XU.HORIZONTAL_PADDING : 0
    }
    let au;

    function gu() {
      return au ??= document.createElement("canvas").getContext("2d"), au
    }
    const pu = () => 0;

    function nu(UU, uU, FU, tU, aU) {
      let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pu;
      uU += tu(void 0, UU[0]);
      for (let pU = 0; pU < UU.length; pU++) {
        const nU = UU[pU],
          NU = Nu(nU, uU, FU, tU, aU, void 0, gU);
        uU += 0 === NU ? 0 : NU + tu(nU, UU[pU + 1])
      }
    }

    function Nu(UU, uU, FU, tU, aU, NU) {
      var KU;
      let xU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : pu;
      if (HU(UU)) {
        const tU = ou(UU);
        return function(UU, uU, FU, tU, aU) {
          var pU;
          let nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pu;
          const NU = (0, WU.f)(aU);
          FU += XU.VERTICAL_PADDING / 2;
          const KU = nU(),
            xU = (0, JU.h)(UU.icon),
            LU = (0, IU.f)(UU.icon);
          if (LU) {
            var eU;
            const aU = null !== (eU = (0, gU.jc)(UU.style)) && void 0 !== eU ? eU : "white";
            return void
            function(UU, uU, FU, tU, aU, gU, pU) {
              let {
                width: nU,
                height: NU,
                path: dU
              } = uU;
              const AU = aU / Math.max(nU, NU);
              QU(UU, new Path2D(dU), FU + (aU - nU * AU) / 2, tU + (aU - NU * AU) / 2, AU, gU, "black", pU)
            }(NU, LU, uU, FU, tU, aU, XU.TEXT_SHADOW_WIDTH)
          }
          const bU = UU => {
            if (KU === nU())
              if (NU.imageSmoothingEnabled = xU, xU && UU.width > UU.height) {
                const aU = tU * UU.height / UU.width;
                NU.drawImage(UU, uU, FU + (tU - aU) / 2, tU, aU)
              } else NU.drawImage(UU, uU, FU, tU, tU)
          };
          if (MU[UU.icon]) return void bU(MU[UU.icon]);
          if (BU[UU.icon]) {
            const uU = BU[UU.icon];
            if (uU.complete) return void bU(uU)
          }
          const qU = (0, SU.k)(UU.icon, tU);
          if (qU) return void bU(qU);
          const CU = function(UU) {
              const uU = (0, JU.e)(UU);
              if (null !== uU) return {
                url: uU,
                type: "padGlyph"
              };
              if (dU.c.includes(UU)) return {
                url: yU.e.getTexture(UU, EU.j.ICON).url,
                type: "ingameIcon"
              };
              {
                var FU;
                const uU = null === (FU = oU.k.itemsClient[UU]) || void 0 === FU ? void 0 : FU.type;
                return Au.includes(uU) ? (console.error(new Error(`Invalid icon type ${uU} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, ZU.b)(uU) ? {
                  url: "",
                  type: uU
                } : "GrayscaleArmour" === uU || AU.b[UU] ? {
                  url: (0, jU.g)(UU),
                  type: uU,
                  tint: (0, AU.e)(UU)
                } : {
                  url: (0, jU.g)(UU),
                  type: uU
                }
              }
            }(UU.icon),
            iU = CU.tint;
          let sU = CU.url;
          if ((0, ZU.b)(null === (pU = oU.k.itemsClient[UU.icon]) || void 0 === pU ? void 0 : pU.type)) {
            const uU = UU.icon;
            if (!oU.k.itemsClient[uU].itemTexture) return void(0, SU.g)(uU, tU).then((UU => {
              bU(UU), (0, vU.o)(aU)
            }), (() => {}));
            sU = (0, jU.g)(uU)
          }
          if (!sU) return;
          const GU = new Image;
          xU && (GU.crossOrigin = "anonymous");
          if (GU.src = sU, iU) return void(GU.onload = () => {
            const uU = function(UU, uU) {
              let [FU, tU, aU] = uU;
              const gU = document.createElement("canvas");
              gU.width = UU.naturalWidth, gU.height = UU.naturalHeight;
              const pU = gU.getContext("2d", {
                willReadFrequently: !0
              });
              return pU.drawImage(UU, 0, 0), pU.globalCompositeOperation = "multiply", pU.fillStyle = `rgb(${FU}, ${tU}, ${aU})`, pU.fillRect(0, 0, gU.width, gU.height), pU.globalCompositeOperation = "destination-in", pU.drawImage(UU, 0, 0), gU
            }(GU, iU);
            MU[UU.icon] = uU, bU(uU), (0, vU.o)(aU)
          });
          BU[UU.icon] = GU, GU.onload = () => {
            bU(GU), (0, vU.o)(aU)
          }
        }(UU, uU, FU, tU, aU, xU), tU
      }
      const LU = (0, WU.f)(aU);
      if (mU(UU)) {
        const aU = null !== NU && void 0 !== NU ? NU : uu(UU, LU);
        return function(UU, uU, FU, tU, aU, gU) {
          var NU, dU;
          if (UU.icon === pU.r) {
            const UU = gU;
            return void(0, nU.h)(UU, uU, FU, tU, aU, ((uU, FU, tU, aU, gU, pU) => {
              QU(UU, uU, FU, tU, aU, gU, pU, XU.TEXT_SHADOW_WIDTH)
            }))
          }
          gU.fillStyle = UU.mainRGB, gU.fillRect(uU, FU, tU, aU);
          const AU = YU(UU.icon);
          if (!AU) return;
          const oU = (null === (NU = UU.nameTag) || void 0 === NU ? void 0 : NU.iconRGB) || "white",
            WU = (null === (dU = UU.nameTag) || void 0 === dU ? void 0 : dU.iconShadowRGB) || "black",
            [KU, xU, , , LU] = AU.icon,
            eU = "string" === typeof LU ? LU : LU.join(" "),
            bU = fU / xU,
            qU = uU + (tU - KU * bU) / 2,
            CU = FU + (aU - fU) / 2,
            vU = gU;
          QU(vU, new Path2D(eU), qU, CU, bU, oU, WU, XU.TEXT_SHADOW_WIDTH)
        }(UU, uU, FU, aU, tU, LU), aU
      }
      const eU = DU(UU);
      if (0 === eU.length) return 0;
      const bU = wU(UU);
      LU.font = bU;
      const qU = null !== NU && void 0 !== NU ? NU : uu(UU, LU),
        CU = TU(UU) && null !== (KU = (0, gU.jc)(UU.style)) && void 0 !== KU ? KU : "white";
      let iU = FU + tU;
      return iU -= XU.VERTICAL_PADDING, iU += TU(UU) ? 5 : 0,
        function(UU, uU, FU, tU, aU, gU, pU) {
          let nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : XU.TEXT_SHADOW_WIDTH;
          for (const NU of [-1, 1])
            for (const aU of [-1, 1]) du(pU, UU, uU + nU * NU, FU + nU * aU, tU, gU);
          du(pU, UU, uU, FU, tU, aU)
        }(eU, uU, iU, bU, CU, "black", LU), qU
    }

    function du(UU, uU, FU, tU, aU, gU) {
      UU.font = aU, UU.fillStyle = gU, UU.fillText(uU, FU, tU)
    }
    const Au = ["Gun"];

    function ou(UU) {
      if (TU(UU) || HU(UU)) {
        var uU, FU;
        const tU = null !== (uU = null === (FU = UU.style) || void 0 === FU ? void 0 : FU.fontSize) && void 0 !== uU ? uU : `${XU.DEFAULT_FONT_SIZE}px`;
        return Number(tU.replace("px", "")) || XU.DEFAULT_FONT_SIZE
      }
      return XU.DEFAULT_FONT_SIZE
    }

    function Wu(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const pU = UU.Io.vY(),
        nU = (0, vU.h)(UU, `${FU}Tex`, tU, aU, {
          mipped: KU.j.nearestLinearMipLinear,
          unmipped: KU.j.nearestLinearMipNearest
        }),
        NU = (0, xU.q)(UU.Io, FU, (0, LU.j)({
          width: 1,
          height: 1
        }));
      NU.metadata = new UU.Io.Ke, NU.metadata[eU.C] = !0, NU.billboardMode = bU.c.BILLBOARDMODE_ALL, NU.renderingGroupId = qU.c;
      const dU = UU.Gy.add([0, 0, 0], 1, 1, NU, [0, 0, 0]);
      let AU;
      UU.Gy.cV(dU, UU.Gy.names.Wy, {
        Qx: uU
      });
      const {
        mirror: oU
      } = (0, iU.d)({
        name: `${FU}Mat`,
        de: pU,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, vU.k)(nU)
        },
        features: uU => {
          (0, vU.d)(uU, "planes"), AU = (0, sU.c)(uU, UU.Io, gU ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return NU.material = oU, gU ? UU.Gy.daU(dU).aAU = !1 : (0, CU.e)(NU), NU.EY.add((() => {
        oU.dispose(!1, !0)
      })), {
        planeEId: dU,
        plane: NU,
        texture: nU,
        lightState: AU
      }
    }

    function Ku(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aU = (0, qU.q)(uU, FU, tU);
      return UU.renderingGroupId = aU ? qU.c : qU.h, aU
    }
  },
  42051: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU,
      h: () => pU,
      k: () => NU,
      o: () => nU
    });
    var tU = FU(40584),
      aU = FU(40563),
      gU = FU(42059);

    function pU(UU, uU, FU, aU, gU) {
      const pU = function(UU) {
          return !UU.Io.engine.needPOTTextures
        }(UU),
        nU = pU ? gU.mipped : gU.unmipped;
      return (0, tU.j)(UU.Io.vY(), uU, {
        width: FU,
        height: aU,
        mipmaps: pU,
        samplingMode: nU,
        hasAlpha: !0
      })
    }

    function nU(UU) {
      (0, tU.N)(UU, !0, !UU.sampler.noMipmap)
    }

    function NU(UU) {
      return {
        diffuseTexture: UU,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: aU.p.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: aU.b.premultiplied,
        forceDepthWrite: !0
      }
    }

    function dU(UU, uU) {
      UU.diffuseTexture.sampler.noMipmap || (0, aU.t)(UU, gU.i, {
        lodBias: gU.e[uU]
      })
    }
  },
  42122: (UU, uU, FU) => {
    function tU(UU, uU) {
      return "object" === typeof UU && null !== UU ? Object.assign(UU, {
        startStep: uU
      }) : UU
    }

    function aU(UU) {
      return "object" === typeof UU && null !== UU && "startStep" in UU ? UU.startStep : null
    }
    FU.d(uU, {
      c: () => aU,
      d: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);