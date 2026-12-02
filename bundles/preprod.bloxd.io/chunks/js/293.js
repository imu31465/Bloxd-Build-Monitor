export const id = 293;
export const ids = [293];
export const modules = {
  41774: (VV, XV, PV) => {
    var tV = {
      "./cape_cow_cream.png": 29952,
      "./cape_cow_normal.png": 29961,
      "./cape_creator_level1.png": 29966,
      "./cape_creator_level2.png": 29969,
      "./cape_creator_level3.png": 29973,
      "./cape_none.png": 29977,
      "./cape_pig.png": 29982,
      "./cape_sheep.png": 29985,
      "./cape_super.png": 29987,
      "./cape_super_inverted.png": 29992,
      "./cape_youtuber.png": 29999
    };

    function pV(VV) {
      var XV = fV(VV);
      return PV(XV)
    }

    function fV(VV) {
      if (!PV.o(tV, VV)) {
        var XV = new Error("Cannot find module '" + VV + "'");
        throw XV.code = "MODULE_NOT_FOUND", XV
      }
      return tV[VV]
    }
    pV.keys = function() {
      return Object.keys(tV)
    }, pV.resolve = fV, VV.exports = pV, pV.id = 41774
  },
  42123: (VV, XV, PV) => {
    function tV(VV) {
      return void 0 === VV ? void 0 : [VV[0], VV[1], VV[2]]
    }

    function pV(VV) {
      const XV = VV.particles;
      return {
        opts: {
          texture: XV.texture,
          yc: XV.yc,
          minLifeTime: XV.minLifeTime,
          maxLifeTime: XV.maxLifeTime,
          minSize: XV.minSize,
          maxSize: XV.maxSize,
          minEmitPower: XV.minEmitPower,
          maxEmitPower: XV.maxEmitPower,
          emitRate: XV.emitRate,
          gravity: tV(XV.gravity),
          dir1: tV(XV.dir1),
          dir2: tV(XV.dir2),
          colorGradients: XV.colorGradients,
          blendMode: XV.blendMode
        },
        half: [XV.width / 2, XV.height / 2, XV.depth / 2]
      }
    }
    PV.d(XV, {
      c: () => pV
    })
  },
  42118: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      d: () => tV
    });
    const tV = 130,
      pV = {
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
  42082: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      h: () => jV,
      i: () => gV,
      j: () => IV
    });
    var tV = PV(230);
    const pV = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      fV = "PetRoot";
    let IV = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      SV = pV;
    new Map, new Map;

    function gV(VV) {
      var XV;
      return null !== (XV = (0, tV.b)(IV, VV)) && void 0 !== XV ? XV : null
    }

    function jV(VV) {
      var XV;
      return null !== (XV = (0, tV.b)(SV, VV)) && void 0 !== XV ? XV : null
    }
  },
  42112: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      c: () => jV,
      e: () => gV,
      i: () => cV
    });
    var tV = PV(230),
      pV = PV(3413),
      fV = PV(42118);
    const IV = ["hat", "head"];
    class SV {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.sw = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(VV) {
        var XV;
        const {
          feet: PV,
          heading: tV,
          tuning: pV
        } = VV, fV = Math.min(Math.max(VV.dt, 0), .1), {
          pose: IV,
          sw: SV,
          target: jV
        } = this;
        if (this.started && fV > 0) {
          const VV = Math.hypot(PV[0] - this.lastFeet[0], PV[1] - this.lastFeet[1], PV[2] - this.lastFeet[2]);
          this.speed += (VV / fV - this.speed) * Math.min(fV / .15, 1)
        }
        this.lastFeet[0] = PV[0], this.lastFeet[1] = PV[1], this.lastFeet[2] = PV[2], this.stillS = this.speed > .3 ? 0 : this.stillS + fV;
        const ZV = this.stillS >= .6 ? "perched" : "flying";
        "flying" === ZV && "perched" === IV.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += fV, IV.mode = ZV;
        const bV = Math.sin(tV),
          kV = Math.cos(tV);
        "perched" === ZV ? (cV(jV, PV, pV.perchOffset, bV, kV), jV[1] += VV.headTopY - PV[1]) : (cV(jV, PV, pV.followOffset, bV, kV), jV[1] += gV(pV, VV.timeS));
        const {
          pos: LV
        } = IV, TV = Math.hypot(jV[0] - LV[0], jV[1] - LV[1], jV[2] - LV[2]);
        if (!this.started || TV > 8 || "perched" === ZV && (this.perchLocked || TV < .05)) this.perchLocked = this.started && "perched" === ZV, LV[0] = jV[0], LV[1] = jV[1], LV[2] = jV[2], SV[0] = SV[1] = SV[2] = 0;
        else {
          const VV = pV.followStiffness;
          for (let XV = 0; XV < 3; XV++) SV[XV] += (VV * VV * (jV[XV] - LV[XV]) - 2 * VV * SV[XV]) * fV, LV[XV] += SV[XV] * fV
        }
        const wV = tV + pV.yawOffset;
        var nV;
        return this.started ? IV.yaw += ((nV = wV - IV.yaw) - 2 * Math.PI * Math.round(nV / (2 * Math.PI))) * Math.min(8 * fV, 1) : IV.yaw = wV, this.started = !0, IV.seated = "perched" === ZV && this.perchLocked, IV.clip = null === (XV = pV.clips) || void 0 === XV ? void 0 : XV[this.Jf(ZV)], IV
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      Jf(VV) {
        return "perched" === VV ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function gV(VV, XV) {
      return VV.bobAmplitude * Math.sin(2 * Math.PI * VV.bobHz * XV)
    }

    function jV(VV, XV) {
      let PV = fV.d;
      for (const SV of IV) {
        const IV = VV[SV];
        if (void 0 === IV) continue;
        const gV = (0, tV.b)(fV.b[SV], IV);
        void 0 !== gV && gV > PV && !ZV((0, tV.b)(pV.h[SV], IV), XV) && (PV = gV)
      }
      return (PV - fV.d) / 64
    }

    function ZV(VV, XV) {
      var PV;
      const tV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.attachments) && void 0 !== PV ? PV : [];
      return tV.length > 0 && tV.every((VV => {
        var PV, tV;
        return null !== (PV = null === (tV = VV.hideOnArmourPartsEquip) || void 0 === tV ? void 0 : tV.some(XV)) && void 0 !== PV && PV
      }))
    }

    function cV(VV, XV, PV, tV, pV) {
      const [fV, IV, SV] = PV;
      VV[0] = XV[0] + fV * pV + SV * tV, VV[1] = XV[1] + IV, VV[2] = XV[2] - fV * tV + SV * pV
    }
  },
  42091: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(39964),
      pV = PV(40742);

    function fV(VV, XV) {
      var PV;
      VV.blendMode = XV.blendMode, VV.minLifeTime = XV.minLifeTime, VV.maxLifeTime = XV.maxLifeTime, VV.minSize = XV.minSize, VV.maxSize = XV.maxSize, VV.minEmitPower = XV.minEmitPower, VV.maxEmitPower = XV.maxEmitPower;
      const fV = null !== (PV = XV.gravity) && void 0 !== PV ? PV : [0, 0, 0];
      VV.gravity = new tV.hL(fV[0], fV[1], fV[2]);
      for (const tV of XV.colorGradients) VV.addColorGradient(tV.timeFraction, (0, pV.p)(tV.minColor), tV.maxColor ? (0, pV.p)(tV.maxColor) : void 0)
    }
  },
  41714: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => YV,
      f: () => lV,
      j: () => CV,
      l: () => OV,
      m: () => FV,
      n: () => sV
    });
    var tV = PV(396),
      pV = PV(41725),
      fV = PV(4384),
      IV = PV(4386),
      SV = PV(41717),
      gV = PV(41723),
      jV = PV(24),
      ZV = PV(121),
      cV = PV(4535),
      bV = PV(112),
      kV = PV(143),
      LV = PV(42),
      TV = PV(371),
      wV = PV(5377),
      nV = PV(127);
    const eV = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function sV(VV) {
      var XV;
      const PV = null !== (XV = ZV.currentUrl.getSearchParam(VV)) && void 0 !== XV ? XV : LV.l.getItem(VV);
      return null === PV || void 0 === PV || "" === PV ? null : "0" !== PV && "false" !== PV && !1 !== PV && 0 !== PV
    }
    async function YV(VV, XV) {
      (0, fV.w)(null);
      const PV = (0, IV.h)((0, IV.f)(XV.useWebGpu, !0));
      (0, bV.setWebGpuRequested)("lite" === PV.requested && (0, bV.getWebGpuSupported)());
      const SV = (0, IV.c)(PV.source);
      null !== SV && console.info(`Renderer: ${PV.requested} from ${SV}`), null !== PV.fallbackReason && console.warn(`Renderer: ${PV.fallbackReason}`);
      let ZV = PV.fallbackReason;
      if ("webgl2" !== PV.choice) {
        const SV = await async function(VV, XV, PV, IV) {
          const SV = await (0, bV.probeWebGpuAdapter)();
          if ("usable" !== SV) return (0, bV.setWebGpuFallbackReason)(SV), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (PV && !0 !== LV.l.getItem(tV.ic)) {
            if (!0 === LV.l.getItem(nV.N)) return (0, bV.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), nV.h;
            if (!XV.packForcesWebGpu && !0 === LV.l.getItem(nV.J)) return (0, bV.setWebGpuFallbackReason)(nV.b), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), nV.d;
            if (await (0, TV.q)(), (0, TV.f)()) return (0, bV.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), TV.e
          }
          let ZV = "load_failed";
          try {
            const {
              create: PV
            } = await (0, fV.m)(IV).load();
            ZV = "start_failed";
            const tV = jV.b.antiAliasingOnWebGpuAdapter((0, kV.i)()),
              pV = (0, gV.e)(VV),
              SV = (0, gV.c)(pV, {
                size: VV => (0, cV.m)(pV, VV)
              });
            return await PV(VV, {
              eJ: tV,
              sceneDepth: XV.sceneDepth,
              sunShadow: XV.sunShadow,
              bufferSize: SV
            })
          } catch (wV) {
            const VV = (0, pV.b)(wV);
            (0, bV.setWebGpuFallbackReason)(VV ? eV[VV] : ZV);
            const XV = null === wV || void 0 === wV ? void 0 : wV.fallbackReason;
            return "string" === typeof XV ? (console.warn(`Lite could not start, falling back to WebGL: ${String(wV)}`), XV) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", wV), "it failed to start (see the console)")
          }
        }(VV, XV, "setting" === PV.source, PV.choice);
        if ("lite" === PV.choice && LV.l.setItem(nV.A, "string" === typeof SV), "string" !== typeof SV) return jV.b.followGameGpu((0, kV.i)(), SV.sampleCount > 1), (0, bV.setWebGpuFallbackReason)("none"), (0, IV.l)(PV), (0, fV.w)(SV), {
          lite: SV
        };
        ZV = (0, IV.b)(PV.choice, [SV]), VV.replaceWith(VV.cloneNode(!1))
      } else "lite" === PV.requested ? (0, bV.setWebGpuFallbackReason)("load_failed") : "default" === PV.source && XV.webGpuDefaultOffReason ? (0, bV.setWebGpuFallbackReason)(XV.webGpuDefaultOffReason) : (0, bV.setWebGpuFallbackReason)("not_requested");
      return (0, IV.l)({
        ...PV,
        choice: "webgl2",
        fallbackReason: ZV
      }), jV.b.followGameGpu(null), {
        lite: null
      }
    }

    function UV() {
      return Promise.all([PV.e(305), PV.e(306), PV.e(303), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(315), PV.e(325), PV.e(314), PV.e(308), PV.e(309), PV.e(291), PV.e(0)]).then((() => PV(55340)))
    }
    async function CV() {
      return (await UV()).createSceneParticleSystem
    }
    async function lV() {
      Promise.all([PV.e(305), PV.e(640)]).then((() => PV(55417))).then((VV => {
        VV.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [VV, XV] = await Promise.all([UV(), Promise.all([PV.e(305), PV.e(306), PV.e(303), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(315), PV.e(325), PV.e(314), PV.e(308), PV.e(309), PV.e(291), PV.e(0)]).then((() => PV(55427))), Promise.all([PV.e(305), PV.e(306), PV.e(303), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(315), PV.e(325), PV.e(314), PV.e(308), PV.e(309), PV.e(291), PV.e(0)]).then((() => PV(44230)))]);
      return (0, SV.g)(XV.SkyMaterial), VV.default
    }

    function EV(VV) {
      return "lite" === (0, IV.h)((0, IV.f)(VV, !1)).choice && (0, bV.getWebGpuSupported)() && !LV.l.getItem(nV.A)
    }

    function OV(VV) {
      EV(VV) || lV().catch((VV => {
        console.warn("Failed to prefetch noa's Babylon backend.", VV)
      }))
    }

    function FV(VV) {
      (0, wV.d)((() => {
        EV(VV) ? (0, fV.j)().load().catch((VV => {
          console.warn("Failed to prefetch the Lite renderer.", VV)
        })) : OV(VV)
      }))
    }
  },
  41723: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV,
      e: () => IV
    });
    var tV = PV(24),
      pV = PV(36363),
      fV = PV(4535);

    function IV(VV) {
      var XV;
      return null !== (XV = VV.parentElement) && void 0 !== XV ? XV : VV
    }

    function SV(VV, XV) {
      if (VV.clientWidth <= 0 || VV.clientHeight <= 0 || pV.c.isHeld()) return null;
      const PV = (0, fV.o)(),
        [IV, SV] = XV.size(PV);
      return (0, fV.u)(IV, SV, PV, tV.b.get("clientEscMenuOptions").pixelScale)
    }
  },
  41827: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV,
      f: () => pV
    });
    const tV = 2.2;

    function pV(VV) {
      let XV = 0;
      return VV > 5 && (XV = .12 * Math.min(VV - 5, 15), VV > 20 && (XV += .01 * (VV - 20))), 1.4 + XV
    }
  },
  41820: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV,
      f: () => SV,
      g: () => fV,
      k: () => kV,
      n: () => gV,
      q: () => ZV,
      u: () => jV,
      w: () => bV
    });
    var tV = PV(39964),
      pV = PV(40249);
    const fV = 0,
      IV = 1,
      SV = 18;

    function gV(VV) {
      return !1 !== VV && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function jV(VV, XV) {
      return null !== VV && void 0 !== VV ? VV : XV
    }

    function ZV(VV, XV, PV) {
      return XV && !PV ? Math.max(1, VV / SV) : 1
    }
    const cV = new WeakMap;

    function bV(VV, XV, PV, pV) {
      const fV = VV.QE.CtV(PV),
        IV = fV.offset;
      IV[0] = IV[1] = IV[2] = 0;
      const SV = VV.QE.CtV(XV);
      if (pV || !SV || !fV.mesh.isEnabled() || !fV.mesh.isVisible) return 1;
      const gV = VV.QE.Z8(PV).I3,
        jV = VV.camera.B3(),
        ZV = VV.camera.gVV(),
        bV = jV[0] - gV[0],
        kV = jV[1] - gV[1],
        LV = jV[2] - gV[2];
      if (-(ZV[0] * bV + ZV[1] * kV + ZV[2] * LV) <= 0 || Math.hypot(bV, kV, LV) < .1) return 1;
      const TV = VV.Fc.xJ().getFrameId();
      let wV = cV.get(SV);
      if (wV || (wV = {
          frame: -1,
          minimum: new tV.hL,
          maximum: new tV.hL,
          valid: !1
        }, cV.set(SV, wV)), wV.frame !== TV)
        if (wV.frame = TV, SV.DpV) wV.valid = VV.Fc.pN.getObjectBounds(SV.ZN, wV.minimum, wV.maximum);
        else {
          wV.minimum.KXV(1 / 0), wV.maximum.KXV(-1 / 0), wV.valid = !1;
          const VV = [SV.mesh, ...SV.mesh.getChildMeshes(!1)];
          for (const XV of VV) {
            if (!("getTotalVertices" in XV) || !XV.isEnabled() || !XV.isVisible || !XV.getTotalVertices()) continue;
            XV.computeWorldMatrix();
            const VV = XV.oR().boundingBox;
            wV.minimum.minimizeInPlace(VV.minimumWorld), wV.maximum.maximizeInPlace(VV.maximumWorld), wV.valid = !0
          }
        } if (!wV.valid) return 1;
      const nV = function(VV, XV, PV, tV, pV) {
        const fV = XV[0] - VV[0],
          IV = XV[1] - VV[1],
          SV = XV[2] - VV[2],
          gV = Math.hypot(fV, IV, SV),
          jV = -(pV[0] * fV + pV[1] * IV + pV[2] * SV);
        if (gV < .1 || jV <= 0) return 0;
        const ZV = (Math.abs(pV[0]) * (tV.x - PV.x) + Math.abs(pV[1]) * (tV.y - PV.y) + Math.abs(pV[2]) * (tV.z - PV.z)) / 2,
          cV = -(pV[0] * ((PV.x + tV.x) / 2 - VV[0]) + pV[1] * ((PV.y + tV.y) / 2 - VV[1]) + pV[2] * ((PV.z + tV.z) / 2 - VV[2]));
        return Math.max(0, Math.min((cV + ZV + .01) / jV, 2 * ZV / jV, 1 - .1 / jV))
      }(gV, jV, wV.minimum, wV.maximum, VV.camera.gVV());
      for (let tV = 0; tV < 3; tV++) IV[tV] = (jV[tV] - gV[tV]) * nV;
      return 1 - nV
    }

    function kV(VV, XV) {
      const {
        mesh: PV,
        offset: tV
      } = VV.QE.CtV(XV), fV = VV.QE.Z8(XV).I3, IV = fV[0] + tV[0], SV = fV[1] + tV[1], gV = fV[2] + tV[2];
      (0, pV.s)(PV, IV, SV, gV)
    }
  },
  41765: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => bV
    });
    var tV = PV(40095),
      pV = PV(40211),
      fV = PV(40197),
      IV = PV(40112),
      SV = PV(40098);

    function gV(VV) {
      return `\n\t\t\t\t${(0,SV.y)(VV,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, SV.C)(VV, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, SV.C)(VV, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, SV.n)(VV, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function jV(VV, XV) {
      let PV = (0, SV.Fb)(VV, "skele" + (XV - 1));
      for (let pV = XV - 2; pV >= 0; pV--) PV = (0, SV.vb)(VV, `boneIdx == ${pV}`, (0, SV.Fb)(VV, `skele${pV}`), PV);
      const tV = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,SV.C)(VV,"int","boneIdx",(0,SV.Ab)(VV,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,SV.C)(VV,"vec3","bone",PV)}\n\t\t\t\t${(0,SV.C)(VV,"vec2","pivot",(0,SV.n)(VV,"vec2","0.0",`${(0,SV.Ob)(VV,"position")}.z`))}\n\t\t\t\t${(0,SV.db)(VV)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${tV}));`:`positionUpdated.yz += ${tV};`}\n\t\t`
    }

    function ZV(VV) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,SV.n)(VV,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const cV = {
        x: 0,
        y: 0,
        z: 0,
        Xc(VV, XV) {
          return this.x = VV[XV], this.y = VV[XV + 1], this.z = VV[XV + 2], this
        }
      },
      bV = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (VV, XV) => ({
          ...(0, tV.e)("CAPE"),
          BLOXD_CAPE_BONES: `${VV}`,
          BLOXD_CAPE_MAX_Y: (0, pV.yb)(XV)
        }),
        getUniforms(VV) {
          return (0, fV.e)(function(VV) {
            const XV = [];
            for (let PV = 0; PV < VV; PV++) XV.push({
              name: `skele${PV}`,
              type: "highp vec3"
            });
            return XV
          }(this.skeleLen), "vertex", VV)
        },
        bind(VV) {
          for (let XV = 0; XV < this.skeleLen; XV++) VV.updateVector3(`skele${XV}`, cV.Xc(this.skele, 3 * XV))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(VV, XV) {
          return "vertex" !== VV ? null : {
            CUSTOM_VERTEX_DEFINITIONS: gV(XV),
            CUSTOM_VERTEX_UPDATE_POSITION: jV(XV, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: ZV(XV)
          }
        }
      };
    (0, IV.l)(bV)
  },
  41678: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      c: () => cV
    });
    var tV = PV(40095),
      pV = PV(40197),
      fV = PV(40098),
      IV = PV(40112);
    const SV = "bloxdTextLodBias",
      gV = [{
        name: SV,
        type: "float"
      }],
      jV = "bloxdTextSample",
      ZV = {
        planes: -.5,
        boards: -.5
      },
      cV = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, tV.e)("TEXT_SAMPLER"),
        getUniforms: VV => (0, pV.e)(gV, "fragment", VV),
        bind(VV) {
          VV.updateFloat(SV, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(VV, XV) {
          if ("fragment" !== VV) return null;
          const PV = (0, fV.J)(XV, `vec4 ${jV}(sampler2D s, vec2 uv, float bias)`, `fn ${jV}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            tV = (0, fV.J)(XV, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            pV = `${(0,fV.U)(XV,"vDiffuseUV")} + uvOffset`,
            IV = (0, fV.J)(XV, `${jV}(diffuseSampler, ${pV}, ${(0,fV.Fb)(XV,SV)})`, `${jV}(diffuseSampler, diffuseSamplerSampler, ${pV}, ${(0,fV.Fb)(XV,SV)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${PV} {\n\t\t\t\t\t${(0,fV.C)(XV,"vec4","texel",tV)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,fV.n)(XV,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,fV.n)(XV,"vec3","0.0")}, ${(0,fV.n)(XV,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, fV.E)(XV)]: `baseColor = ${IV};`
          }
        }
      };
    (0, IV.l)(cV)
  },
  41717: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      g: () => SV,
      i: () => gV
    });
    var tV = PV(40243),
      pV = PV(40125);
    const fV = new Set;
    let IV = null;

    function SV(VV) {
      IV = VV
    }

    function gV(VV) {
      if (!IV) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new IV("sky", VV)
    }

    function jV(VV, XV, PV) {
      if (!(0, tV.e)(VV)) return void VV.material.forceCompilation(VV, XV);
      const IV = () => {
        if (VV.WK()) return void fV.delete(VV);
        const tV = (0, pV.eb)(VV.material);
        if (![null === tV || void 0 === tV ? void 0 : tV.diffuseTexture, null === tV || void 0 === tV ? void 0 : tV.opacityTexture, null === tV || void 0 === tV ? void 0 : tV.emissiveTexture, null === tV || void 0 === tV ? void 0 : tV.reflectionTexture].every((VV => !VV || PV.prepareTexture(VV)))) return fV.add(VV), void setTimeout(IV, 16);
        fV.delete(VV), XV()
      };
      IV()
    }
  },
  41813: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => hV,
      f: () => VX,
      j: () => NV,
      n: () => bX,
      p: () => gX,
      r: () => SX,
      u: () => JV,
      v: () => HV,
      w: () => RV,
      y: () => fX,
      B: () => kX
    });
    var tV = PV(1338),
      pV = PV(1406),
      fV = PV(396),
      IV = PV(663),
      SV = PV(2452),
      gV = PV(1613),
      jV = PV(5781),
      ZV = PV(5803),
      cV = PV(2718),
      bV = PV(40154),
      kV = PV(40148),
      LV = PV(40786),
      TV = PV(40416),
      wV = PV(40295),
      nV = PV(40077),
      eV = PV(41820),
      sV = PV(40819),
      YV = PV(41670),
      UV = PV(40120),
      CV = PV(40220),
      lV = PV(674),
      EV = PV(1422),
      OV = PV(2305),
      FV = PV(4993),
      KV = PV(4986),
      rV = PV(2363),
      WV = PV(24),
      dV = PV(10579),
      aV = PV(5755),
      iV = PV(5785),
      zV = PV(5788);

    function uV(VV, XV, PV, tV, pV, fV, IV, SV) {
      for (const gV of [-1, 1])
        for (const fV of [-1, 1]) vV(VV, XV, PV + SV * gV, tV + SV * fV, pV, IV);
      vV(VV, XV, PV, tV, pV, fV)
    }

    function vV(VV, XV, PV, tV, pV, fV) {
      VV.save(), VV.translate(PV, tV), VV.scale(pV, pV), VV.fillStyle = fV, VV.fill(XV), VV.restore()
    }
    var DV = PV(38806),
      BV = PV(38824);
    const QV = Object.create(null),
      oV = Object.create(null),
      hV = {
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
      qV = {
        text: VV => `bolder ${VV}px 'Jetbrains Mono'`
      },
      GV = 41;

    function JV(VV, XV) {
      return VV.flatMap((VV => {
        var PV;
        if ("object" === typeof VV && "chatTag" in VV) return [VV];
        if (MV(VV)) return [VV];
        if ((0, fV.vb)(VV)) return [{
          str: ""
        }];
        if ((0, fV.tb)(VV)) {
          const PV = (0, dV.d)(VV.action);
          if (PV) {
            var IV;
            const tV = VV.style;
            return [{
              icon: (0, dV.e)(PV),
              style: {
                fontSize: null !== (IV = null === tV || void 0 === tV ? void 0 : tV.fontSize) && void 0 !== IV ? IV : `${XV}px`,
                opacity: null === tV || void 0 === tV ? void 0 : tV.opacity
              }
            }]
          }
          const tV = (0, rV.r)(VV.action, WV.b.get("isTouchScreen")),
            pV = (0, rV.q)(VV.action);
          null === tV && null === pV && console.warn(`No key binding found for action: ${VV.action}`), VV = {
            str: null !== tV && void 0 !== tV ? tV : (0, rV.o)(pV),
            style: VV.style
          }
        }
        let SV;
        return SV = "string" !== typeof VV && "str" in VV ? VV : {
            str: VV
          }, null !== (PV = SV.style) && void 0 !== PV && PV.fontSize ? SV.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : SV.style ? SV.style.fontSize = `${XV}px` : SV.style = {
            fontSize: `${XV}px`
          },
          function(VV) {
            if ("object" !== typeof VV.str || !("translationKey" in VV.str)) return [VV];
            const XV = pV.h.get().getCurrentLanguageCode(),
              PV = (0, tV.v)(VV.str.params, OV.d.shown),
              fV = (0, tV.x)(XV, VV.str.translationKey, PV);
            if (fV.every((VV => "string" === typeof VV))) return [VV];
            return fV.map((XV => "string" === typeof XV ? {
              str: XV,
              style: VV.style
            } : {
              icon: XV.icon,
              style: {
                fontSize: VV.style.fontSize,
                opacity: VV.style.opacity
              }
            }))
          }(SV)
      }))
    }

    function NV(VV) {
      const XV = Object.keys(VV).length;
      return {
        width: hV.EFFECT_ICON_SIZE * XV,
        height: XV > 0 ? hV.EFFECT_ICON_SIZE : 0
      }
    }

    function RV(VV) {
      return VV && void 0 !== VV.str
    }

    function MV(VV) {
      return VV && "object" === typeof VV && "icon" in VV && !("mainRGB" in VV)
    }

    function AV(VV) {
      return VV && "object" === typeof VV && "mainRGB" in VV
    }

    function yV(VV) {
      var XV, PV;
      const tV = null !== (XV = RV(VV) ? null === (PV = VV.style) || void 0 === PV ? void 0 : PV.fontSize : void 0) && void 0 !== XV ? XV : `${hV.DEFAULT_FONT_SIZE}px`;
      return qV.text(Number(tV.replace("px", "")))
    }

    function xV(VV) {
      var XV;
      const PV = null !== (XV = Object.hasOwn(BV.b, VV) ? BV.b[VV] : null) && void 0 !== XV ? XV : (0, gV.e)(VV, (0, gV.k)(VV));
      return PV || console.warn(`Unknown rank icon "${VV}" \u2014 not in the bundled Font Awesome subset.`), PV
    }

    function HV(VV) {
      return AV(VV) ? "" : mV(VV)
    }

    function mV(VV) {
      if (!RV(VV)) return "";
      if ("string" === typeof VV.str) return VV.str;
      if ("translationKey" in VV.str) {
        const XV = pV.h.get().getCurrentLanguageCode(),
          PV = (0, tV.v)(VV.str.params, OV.d.shown);
        return (0, tV.B)(XV, VV.str.translationKey, PV)
      }
      return "entityName" in VV.str ? (0, EV.g)(VV.str.entityName, OV.d.shown) : ""
    }

    function VX(VV, XV) {
      if ((0, lV.K)(VV) || 0 === VV.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let PV = 0;
      for (const IV of VV) {
        const VV = cX(IV);
        PV = Math.max(PV, VV)
      }
      const tV = PV + hV.VERTICAL_PADDING,
        pV = [];
      let fV = 0;
      fV += tX(void 0, VV[0]);
      for (let IV = 0; IV < VV.length; IV++) {
        const PV = VV[IV],
          tV = {
            x: fV,
            width: 0
          };
        fV += XX(PV, XV), fV += tX(PV, VV[IV + 1]), tV.width = fV - tV.x, pV.push(tV)
      }
      return {
        width: fV,
        height: tV,
        sizeCache: pV
      }
    }

    function XX(VV, XV) {
      if (MV(VV)) return cX(VV);
      if (AV(VV)) return VV.icon === IV.q ? SV.d + hV.HORIZONTAL_PADDING : function(VV) {
        const XV = xV(VV);
        if (!XV) return GV;
        const [PV, tV] = XV.icon;
        return GV * (PV / tV)
      }(VV.icon) + hV.HORIZONTAL_PADDING;
      const PV = yV(VV);
      return function(VV, XV, PV) {
        return PV.font = XV, PV.measureText(VV).width
      }(mV(VV), PV, XV)
    }

    function PX(VV) {
      return RV(VV) || MV(VV)
    }

    function tX(VV, XV) {
      const PV = PX(VV),
        tV = PX(XV);
      return void 0 === VV && !tV || !PV && void 0 === XV ? 0 : PV !== tV ? .5 * hV.HORIZONTAL_PADDING : 0
    }
    let pX;

    function fX() {
      return pX ??= document.createElement("canvas").getContext("2d"), pX
    }
    const IX = () => 0;

    function SX(VV, XV, PV, tV, pV) {
      let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : IX;
      XV += tX(void 0, VV[0]);
      for (let IV = 0; IV < VV.length; IV++) {
        const SV = VV[IV],
          gV = gX(SV, XV, PV, tV, pV, void 0, fV);
        XV += 0 === gV ? 0 : gV + tX(SV, VV[IV + 1])
      }
    }

    function gX(VV, XV, PV, tV, pV, gV) {
      var kV;
      let LV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : IX;
      if (MV(VV)) {
        const tV = cX(VV);
        return function(VV, XV, PV, tV, pV) {
          var IV;
          let SV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : IX;
          const gV = (0, bV.g)(pV);
          PV += hV.VERTICAL_PADDING / 2;
          const kV = SV(),
            LV = (0, dV.i)(VV.icon),
            TV = (0, DV.f)(VV.icon);
          if (TV) {
            var wV;
            const pV = null !== (wV = (0, fV.Yb)(VV.style)) && void 0 !== wV ? wV : "white";
            return void
            function(VV, XV, PV, tV, pV, fV, IV) {
              let {
                width: SV,
                height: gV,
                path: jV
              } = XV;
              const ZV = pV / Math.max(SV, gV);
              uV(VV, new Path2D(jV), PV + (pV - SV * ZV) / 2, tV + (pV - gV * ZV) / 2, ZV, fV, "black", IV)
            }(gV, TV, XV, PV, tV, pV, hV.TEXT_SHADOW_WIDTH)
          }
          const nV = VV => {
            if (kV === SV())
              if (gV.imageSmoothingEnabled = LV, LV && VV.width > VV.height) {
                const pV = tV * VV.height / VV.width;
                gV.drawImage(VV, XV, PV + (tV - pV) / 2, tV, pV)
              } else gV.drawImage(VV, XV, PV, tV, tV)
          };
          if (oV[VV.icon]) return void nV(oV[VV.icon]);
          if (QV[VV.icon]) {
            const XV = QV[VV.icon];
            if (XV.complete) return void nV(XV)
          }
          const eV = (0, aV.j)(VV.icon, tV);
          if (eV) return void nV(eV);
          const sV = function(VV) {
              const XV = (0, dV.f)(VV);
              if (null !== XV) return {
                url: XV,
                type: "padGlyph"
              };
              if (jV.b.includes(VV)) return {
                url: KV.e.getTexture(VV, FV.h.ICON).url,
                type: "ingameIcon"
              };
              {
                var PV;
                const XV = null === (PV = cV.j.itemsClient[VV]) || void 0 === PV ? void 0 : PV.type;
                return ZX.includes(XV) ? (console.error(new Error(`Invalid icon type ${XV} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, iV.e)(XV) ? {
                  url: "",
                  type: XV
                } : "GrayscaleArmour" === XV || ZV.d[VV] ? {
                  url: (0, zV.e)(VV),
                  type: XV,
                  tint: (0, ZV.f)(VV)
                } : {
                  url: (0, zV.e)(VV),
                  type: XV
                }
              }
            }(VV.icon),
            UV = sV.tint;
          let CV = sV.url;
          if ((0, iV.e)(null === (IV = cV.j.itemsClient[VV.icon]) || void 0 === IV ? void 0 : IV.type)) {
            const XV = VV.icon;
            if (!cV.j.itemsClient[XV].itemTexture) return void(0, aV.h)(XV, tV).then((VV => {
              nV(VV), (0, YV.l)(pV)
            }), (() => {}));
            CV = (0, zV.e)(XV)
          }
          if (!CV) return;
          const lV = new Image;
          LV && (lV.crossOrigin = "anonymous");
          if (lV.src = CV, UV) return void(lV.onload = () => {
            const XV = function(VV, XV) {
              let [PV, tV, pV] = XV;
              const fV = document.createElement("canvas");
              fV.width = VV.naturalWidth, fV.height = VV.naturalHeight;
              const IV = fV.getContext("2d", {
                willReadFrequently: !0
              });
              return IV.drawImage(VV, 0, 0), IV.globalCompositeOperation = "multiply", IV.fillStyle = `rgb(${PV}, ${tV}, ${pV})`, IV.fillRect(0, 0, fV.width, fV.height), IV.globalCompositeOperation = "destination-in", IV.drawImage(VV, 0, 0), fV
            }(lV, UV);
            oV[VV.icon] = XV, nV(XV), (0, YV.l)(pV)
          });
          QV[VV.icon] = lV, lV.onload = () => {
            nV(lV), (0, YV.l)(pV)
          }
        }(VV, XV, PV, tV, pV, LV), tV
      }
      const TV = (0, bV.g)(pV);
      if (AV(VV)) {
        const pV = null !== gV && void 0 !== gV ? gV : XX(VV, TV);
        return function(VV, XV, PV, tV, pV, fV) {
          var gV, jV;
          if (VV.icon === IV.q) {
            const VV = fV;
            return void(0, SV.i)(VV, XV, PV, tV, pV, ((XV, PV, tV, pV, fV, IV) => {
              uV(VV, XV, PV, tV, pV, fV, IV, hV.TEXT_SHADOW_WIDTH)
            }))
          }
          fV.fillStyle = VV.mainRGB, fV.fillRect(XV, PV, tV, pV);
          const ZV = xV(VV.icon);
          if (!ZV) return;
          const cV = (null === (gV = VV.nameTag) || void 0 === gV ? void 0 : gV.iconRGB) || "white",
            bV = (null === (jV = VV.nameTag) || void 0 === jV ? void 0 : jV.iconShadowRGB) || "black",
            [kV, LV, , , TV] = ZV.icon,
            wV = "string" === typeof TV ? TV : TV.join(" "),
            nV = GV / LV,
            eV = XV + (tV - kV * nV) / 2,
            sV = PV + (pV - GV) / 2,
            YV = fV;
          uV(YV, new Path2D(wV), eV, sV, nV, cV, bV, hV.TEXT_SHADOW_WIDTH)
        }(VV, XV, PV, pV, tV, TV), pV
      }
      const wV = mV(VV);
      if (0 === wV.length) return 0;
      const nV = yV(VV);
      TV.font = nV;
      const eV = null !== gV && void 0 !== gV ? gV : XX(VV, TV),
        sV = RV(VV) && null !== (kV = (0, fV.Yb)(VV.style)) && void 0 !== kV ? kV : "white";
      let UV = PV + tV;
      return UV -= hV.VERTICAL_PADDING, UV += RV(VV) ? 5 : 0,
        function(VV, XV, PV, tV, pV, fV, IV) {
          let SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : hV.TEXT_SHADOW_WIDTH;
          for (const gV of [-1, 1])
            for (const pV of [-1, 1]) jX(IV, VV, XV + SV * gV, PV + SV * pV, tV, fV);
          jX(IV, VV, XV, PV, tV, pV)
        }(wV, XV, UV, nV, sV, "black", TV), eV
    }

    function jX(VV, XV, PV, tV, pV, fV) {
      VV.font = pV, VV.fillStyle = fV, VV.fillText(XV, PV, tV)
    }
    const ZX = ["Gun"];

    function cX(VV) {
      if (RV(VV) || MV(VV)) {
        var XV, PV;
        const tV = null !== (XV = null === (PV = VV.style) || void 0 === PV ? void 0 : PV.fontSize) && void 0 !== XV ? XV : `${hV.DEFAULT_FONT_SIZE}px`;
        return Number(tV.replace("px", "")) || hV.DEFAULT_FONT_SIZE
      }
      return hV.DEFAULT_FONT_SIZE
    }

    function bX(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const IV = VV.Fc.xJ(),
        SV = (0, YV.e)(VV, `${PV}Tex`, tV, pV, {
          mipped: kV.h.nearestLinearMipLinear,
          unmipped: kV.h.nearestLinearMipNearest
        }),
        gV = (0, LV.m)(VV.Fc, PV, (0, TV.k)({
          width: 1,
          height: 1
        }));
      gV.metadata = new VV.Fc.yT, gV.metadata[wV.v] = !0, gV.billboardMode = nV.b.BILLBOARDMODE_ALL, gV.renderingGroupId = eV.d;
      const jV = VV.QE.add([0, 0, 0], 1, 1, gV, [0, 0, 0]);
      let ZV;
      VV.QE.mN(jV, VV.QE.names.aE, {
        UL: XV
      });
      const {
        mirror: cV
      } = (0, UV.b)({
        name: `${PV}Mat`,
        RT: IV,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, YV.h)(SV)
        },
        features: XV => {
          (0, YV.d)(XV, "planes"), ZV = (0, CV.e)(XV, VV.Fc, fV ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return gV.material = cV, fV ? VV.QE.CtV(jV).TjV = !1 : (0, sV.f)(gV), gV.HJ.add((() => {
        cV.dispose(!1, !0)
      })), {
        planeEId: jV,
        plane: gV,
        texture: SV,
        lightState: ZV
      }
    }

    function kX(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const pV = (0, eV.n)(XV, PV, tV);
      return VV.renderingGroupId = pV ? eV.d : eV.g, pV
    }
  },
  41670: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      e: () => IV,
      h: () => gV,
      l: () => SV
    });
    var tV = PV(40154),
      pV = PV(40125),
      fV = PV(41678);

    function IV(VV, XV, PV, pV, fV) {
      const IV = function(VV) {
          return !VV.Fc.engine.needPOTTextures
        }(VV),
        SV = IV ? fV.mipped : fV.unmipped;
      return (0, tV.i)(VV.Fc.xJ(), XV, {
        width: PV,
        height: pV,
        mipmaps: IV,
        samplingMode: SV,
        hasAlpha: !0
      })
    }

    function SV(VV) {
      (0, tV.N)(VV, !0, !VV.sampler.noMipmap)
    }

    function gV(VV) {
      return {
        diffuseTexture: VV,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: pV.o.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: pV.b.premultiplied,
        forceDepthWrite: !0
      }
    }

    function jV(VV, XV) {
      VV.diffuseTexture.sampler.noMipmap || (0, pV.p)(VV, fV.c, {
        lodBias: fV.b[XV]
      })
    }
  },
  41725: (VV, XV, PV) => {
    function tV(VV, XV) {
      return "object" === typeof VV && null !== VV ? Object.assign(VV, {
        startStep: XV
      }) : VV
    }

    function pV(VV) {
      return "object" === typeof VV && null !== VV && "startStep" in VV ? VV.startStep : null
    }
    PV.d(XV, {
      b: () => pV,
      f: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);