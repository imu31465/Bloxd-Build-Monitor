export const id = 291;
export const ids = [291];
export const modules = {
  41219: (FF, jF, pF) => {
    var HF = {
      "./cape_cow_cream.png": 29484,
      "./cape_cow_normal.png": 29493,
      "./cape_creator_level1.png": 29499,
      "./cape_creator_level2.png": 29503,
      "./cape_creator_level3.png": 29511,
      "./cape_none.png": 29514,
      "./cape_pig.png": 29517,
      "./cape_sheep.png": 29524,
      "./cape_super.png": 29531,
      "./cape_super_inverted.png": 29535,
      "./cape_youtuber.png": 29537
    };

    function oF(FF) {
      var jF = vF(FF);
      return pF(jF)
    }

    function vF(FF) {
      if (!pF.o(HF, FF)) {
        var jF = new Error("Cannot find module '" + FF + "'");
        throw jF.code = "MODULE_NOT_FOUND", jF
      }
      return HF[FF]
    }
    oF.keys = function() {
      return Object.keys(HF)
    }, oF.resolve = vF, FF.exports = oF, oF.id = 41219
  },
  41585: (FF, jF, pF) => {
    function HF(FF) {
      return void 0 === FF ? void 0 : [FF[0], FF[1], FF[2]]
    }

    function oF(FF) {
      const jF = FF.particles;
      return {
        opts: {
          texture: jF.texture,
          Nq: jF.Nq,
          minLifeTime: jF.minLifeTime,
          maxLifeTime: jF.maxLifeTime,
          minSize: jF.minSize,
          maxSize: jF.maxSize,
          minEmitPower: jF.minEmitPower,
          maxEmitPower: jF.maxEmitPower,
          emitRate: jF.emitRate,
          gravity: HF(jF.gravity),
          dir1: HF(jF.dir1),
          dir2: HF(jF.dir2),
          colorGradients: jF.colorGradients,
          blendMode: jF.blendMode
        },
        half: [jF.width / 2, jF.height / 2, jF.depth / 2]
      }
    }
    pF.d(jF, {
      b: () => oF
    })
  },
  41580: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      f: () => HF
    });
    const HF = 130,
      oF = {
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
          hat_20_0: 131,
          hat_20_1: 131,
          hat_20_2: 131,
          hat_20_3: 131,
          hat_20_4: 131,
          hat_20_5: 131,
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
  41542: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => zF,
      f: () => KF,
      i: () => WF
    });
    var HF = pF(192);
    const oF = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      vF = "PetRoot";
    let WF = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      tF = oF;
    new Map, new Map;

    function KF(FF) {
      var jF;
      return null !== (jF = (0, HF.b)(WF, FF)) && void 0 !== jF ? jF : null
    }

    function zF(FF) {
      var jF;
      return null !== (jF = (0, HF.b)(tF, FF)) && void 0 !== jF ? jF : null
    }
  },
  41575: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      d: () => zF,
      e: () => KF,
      g: () => qF
    });
    var HF = pF(192),
      oF = pF(3232),
      vF = pF(41580);
    const WF = ["hat", "head"];
    class tF {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.aZ = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(FF) {
        var jF;
        const {
          feet: pF,
          heading: HF,
          tuning: oF
        } = FF, vF = Math.min(Math.max(FF.dt, 0), .1), {
          pose: WF,
          aZ: tF,
          target: zF
        } = this;
        if (this.started && vF > 0) {
          const FF = Math.hypot(pF[0] - this.lastFeet[0], pF[1] - this.lastFeet[1], pF[2] - this.lastFeet[2]);
          this.speed += (FF / vF - this.speed) * Math.min(vF / .15, 1)
        }
        this.lastFeet[0] = pF[0], this.lastFeet[1] = pF[1], this.lastFeet[2] = pF[2], this.stillS = this.speed > .3 ? 0 : this.stillS + vF;
        const CF = this.stillS >= .6 ? "perched" : "flying";
        "flying" === CF && "perched" === WF.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += vF, WF.mode = CF;
        const gF = Math.sin(HF),
          iF = Math.cos(HF);
        "perched" === CF ? (qF(zF, pF, oF.perchOffset, gF, iF), zF[1] += FF.headTopY - pF[1]) : (qF(zF, pF, oF.followOffset, gF, iF), zF[1] += KF(oF, FF.timeS));
        const {
          pos: lF
        } = WF, sF = Math.hypot(zF[0] - lF[0], zF[1] - lF[1], zF[2] - lF[2]);
        if (!this.started || sF > 8 || "perched" === CF && (this.perchLocked || sF < .05)) this.perchLocked = this.started && "perched" === CF, lF[0] = zF[0], lF[1] = zF[1], lF[2] = zF[2], tF[0] = tF[1] = tF[2] = 0;
        else {
          const FF = oF.followStiffness;
          for (let jF = 0; jF < 3; jF++) tF[jF] += (FF * FF * (zF[jF] - lF[jF]) - 2 * FF * tF[jF]) * vF, lF[jF] += tF[jF] * vF
        }
        const ZF = HF + oF.yawOffset;
        var yF;
        return this.started ? WF.yaw += ((yF = ZF - WF.yaw) - 2 * Math.PI * Math.round(yF / (2 * Math.PI))) * Math.min(8 * vF, 1) : WF.yaw = ZF, this.started = !0, WF.seated = "perched" === CF && this.perchLocked, WF.clip = null === (jF = oF.clips) || void 0 === jF ? void 0 : jF[this.wv(CF)], WF
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      wv(FF) {
        return "perched" === FF ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function KF(FF, jF) {
      return FF.bobAmplitude * Math.sin(2 * Math.PI * FF.bobHz * jF)
    }

    function zF(FF, jF) {
      let pF = vF.f;
      for (const tF of WF) {
        const WF = FF[tF];
        if (void 0 === WF) continue;
        const KF = (0, HF.b)(vF.c[tF], WF);
        void 0 !== KF && KF > pF && !CF((0, HF.b)(oF.f[tF], WF), jF) && (pF = KF)
      }
      return (pF - vF.f) / 64
    }

    function CF(FF, jF) {
      var pF;
      const HF = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.attachments) && void 0 !== pF ? pF : [];
      return HF.length > 0 && HF.every((FF => {
        var pF, HF;
        return null !== (pF = null === (HF = FF.hideOnArmourPartsEquip) || void 0 === HF ? void 0 : HF.some(jF)) && void 0 !== pF && pF
      }))
    }

    function qF(FF, jF, pF, HF, oF) {
      const [vF, WF, tF] = pF;
      FF[0] = jF[0] + vF * oF + tF * HF, FF[1] = jF[1] + WF, FF[2] = jF[2] - vF * HF + tF * oF
    }
  },
  41547: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF
    });
    var HF = pF(39408),
      oF = pF(40194);

    function vF(FF, jF) {
      var pF;
      FF.blendMode = jF.blendMode, FF.minLifeTime = jF.minLifeTime, FF.maxLifeTime = jF.maxLifeTime, FF.minSize = jF.minSize, FF.maxSize = jF.maxSize, FF.minEmitPower = jF.minEmitPower, FF.maxEmitPower = jF.maxEmitPower;
      const vF = null !== (pF = jF.gravity) && void 0 !== pF ? pF : [0, 0, 0];
      FF.gravity = new HF.wl(vF[0], vF[1], vF[2]);
      for (const HF of jF.colorGradients) FF.addColorGradient(HF.timeFraction, (0, oF.p)(HF.minColor), HF.maxColor ? (0, oF.p)(HF.maxColor) : void 0)
    }
  },
  41145: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => DF,
      e: () => OF,
      i: () => bF,
      m: () => XF,
      n: () => QF,
      q: () => RF
    });
    var HF = pF(344),
      oF = pF(41158),
      vF = pF(4073),
      WF = pF(4076),
      tF = pF(41147),
      KF = pF(41152),
      zF = pF(20),
      CF = pF(95),
      qF = pF(4223),
      gF = pF(84),
      iF = pF(117),
      lF = pF(29),
      sF = pF(317),
      ZF = pF(5174),
      yF = pF(107);
    const JF = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function RF(FF) {
      var jF;
      const pF = null !== (jF = CF.currentUrl.getSearchParam(FF)) && void 0 !== jF ? jF : lF.j.getItem(FF);
      return null === pF || void 0 === pF || "" === pF ? null : "0" !== pF && "false" !== pF && !1 !== pF && 0 !== pF
    }
    async function DF(FF, jF) {
      (0, vF.D)(null);
      const pF = (0, WF.l)((0, WF.i)(jF.useWebGpu, !0));
      (0, gF.setWebGpuRequested)("lite" === pF.requested && (0, gF.getWebGpuSupported)());
      const tF = (0, WF.d)(pF.source);
      null !== tF && console.info(`Renderer: ${pF.requested} from ${tF}`), null !== pF.fallbackReason && console.warn(`Renderer: ${pF.fallbackReason}`);
      let CF = pF.fallbackReason;
      if ("webgl2" !== pF.choice) {
        const tF = await async function(FF, jF, pF, WF) {
          const tF = await (0, gF.probeWebGpuAdapter)();
          if ("usable" !== tF) return (0, gF.setWebGpuFallbackReason)(tF), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (pF && !0 !== lF.j.getItem(HF.mc)) {
            if (!0 === lF.j.getItem(yF.P)) return (0, gF.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), yF.h;
            if (!jF.packForcesWebGpu && !0 === lF.j.getItem(yF.I)) return (0, gF.setWebGpuFallbackReason)(yF.e), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), yF.f;
            if (await (0, sF.n)(), (0, sF.h)()) return (0, gF.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), sF.d
          }
          let CF = "load_failed";
          try {
            const {
              create: pF
            } = await (0, vF.o)(WF).load();
            CF = "start_failed";
            const HF = zF.e.antiAliasingOnWebGpuAdapter((0, iF.l)()),
              oF = (0, KF.f)(FF),
              tF = (0, KF.c)(oF, {
                size: FF => (0, qF.n)(oF, FF)
              });
            return await pF(FF, {
              VV: HF,
              sceneDepth: jF.sceneDepth,
              sunShadow: jF.sunShadow,
              bufferSize: tF
            })
          } catch (ZF) {
            const FF = (0, oF.e)(ZF);
            (0, gF.setWebGpuFallbackReason)(FF ? JF[FF] : CF);
            const jF = null === ZF || void 0 === ZF ? void 0 : ZF.fallbackReason;
            return "string" === typeof jF ? (console.warn(`Lite could not start, falling back to WebGL: ${String(ZF)}`), jF) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", ZF), "it failed to start (see the console)")
          }
        }(FF, jF, "setting" === pF.source, pF.choice);
        if ("lite" === pF.choice && lF.j.setItem(yF.B, "string" === typeof tF), "string" !== typeof tF) return zF.e.followGameGpu((0, iF.l)(), tF.sampleCount > 1), (0, gF.setWebGpuFallbackReason)("none"), (0, WF.n)(pF), (0, vF.D)(tF), {
          lite: tF
        };
        CF = (0, WF.b)(pF.choice, [tF]), FF.replaceWith(FF.cloneNode(!1))
      } else "lite" === pF.requested ? (0, gF.setWebGpuFallbackReason)("load_failed") : "default" === pF.source && jF.webGpuDefaultOffReason ? (0, gF.setWebGpuFallbackReason)(jF.webGpuDefaultOffReason) : (0, gF.setWebGpuFallbackReason)("not_requested");
      return (0, WF.n)({
        ...pF,
        choice: "webgl2",
        fallbackReason: CF
      }), zF.e.followGameGpu(null), {
        lite: null
      }
    }

    function hF() {
      return Promise.all([pF.e(302), pF.e(303), pF.e(300), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(312), pF.e(322), pF.e(311), pF.e(305), pF.e(306), pF.e(289), pF.e(0)]).then((() => pF(54953)))
    }
    async function bF() {
      return (await hF()).createSceneParticleSystem
    }
    async function OF() {
      Promise.all([pF.e(302), pF.e(638)]).then((() => pF(55028))).then((FF => {
        FF.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [FF, jF] = await Promise.all([hF(), Promise.all([pF.e(302), pF.e(303), pF.e(300), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(312), pF.e(322), pF.e(311), pF.e(305), pF.e(306), pF.e(289), pF.e(0)]).then((() => pF(55035))), Promise.all([pF.e(302), pF.e(303), pF.e(300), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(312), pF.e(322), pF.e(311), pF.e(305), pF.e(306), pF.e(289), pF.e(0)]).then((() => pF(43723)))]);
      return (0, tF.g)(jF.SkyMaterial), FF.default
    }

    function YF(FF) {
      return "lite" === (0, WF.l)((0, WF.i)(FF, !1)).choice && (0, gF.getWebGpuSupported)() && !lF.j.getItem(yF.B)
    }

    function XF(FF) {
      YF(FF) || OF().catch((FF => {
        console.warn("Failed to prefetch noa's Babylon backend.", FF)
      }))
    }

    function QF(FF) {
      (0, ZF.e)((() => {
        YF(FF) ? (0, vF.n)().load().catch((FF => {
          console.warn("Failed to prefetch the Lite renderer.", FF)
        })) : XF(FF)
      }))
    }
  },
  41152: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      f: () => WF
    });
    var HF = pF(20),
      oF = pF(35964),
      vF = pF(4223);

    function WF(FF) {
      var jF;
      return null !== (jF = FF.parentElement) && void 0 !== jF ? jF : FF
    }

    function tF(FF, jF) {
      if (FF.clientWidth <= 0 || FF.clientHeight <= 0 || oF.b.isHeld()) return null;
      const pF = (0, vF.o)(),
        [WF, tF] = jF.size(pF);
      return (0, vF.u)(WF, tF, pF, HF.e.get("clientEscMenuOptions").pixelScale)
    }
  },
  41295: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      c: () => oF
    });
    const HF = 2.2;

    function oF(FF) {
      let jF = 0;
      return FF > 5 && (jF = .12 * Math.min(FF - 5, 15), FF > 20 && (jF += .01 * (FF - 20))), 1.4 + jF
    }
  },
  41284: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      f: () => tF,
      g: () => vF,
      h: () => iF,
      i: () => KF,
      j: () => CF,
      m: () => zF,
      o: () => gF
    });
    var HF = pF(39408),
      oF = pF(39664);
    const vF = 0,
      WF = 1,
      tF = 18;

    function KF(FF) {
      return !1 !== FF && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function zF(FF, jF) {
      return null !== FF && void 0 !== FF ? FF : jF
    }

    function CF(FF, jF, pF) {
      return jF && !pF ? Math.max(1, FF / tF) : 1
    }
    const qF = new WeakMap;

    function gF(FF, jF, pF, oF) {
      const vF = FF.HO.JHF(pF),
        WF = vF.offset;
      WF[0] = WF[1] = WF[2] = 0;
      const tF = FF.HO.JHF(jF);
      if (oF || !tF || !vF.mesh.isEnabled() || !vF.mesh.isVisible) return 1;
      const KF = FF.HO.Y_(pF).Z6,
        zF = FF.camera.R6(),
        CF = FF.camera.pFF(),
        gF = zF[0] - KF[0],
        iF = zF[1] - KF[1],
        lF = zF[2] - KF[2];
      if (-(CF[0] * gF + CF[1] * iF + CF[2] * lF) <= 0 || Math.hypot(gF, iF, lF) < .1) return 1;
      const sF = FF.mq.TE().getFrameId();
      let ZF = qF.get(tF);
      if (ZF || (ZF = {
          frame: -1,
          minimum: new HF.wl,
          maximum: new HF.wl,
          valid: !1
        }, qF.set(tF, ZF)), ZF.frame !== sF)
        if (ZF.frame = sF, tF.xoF) ZF.valid = FF.mq.fn.getObjectBounds(tF.jB, ZF.minimum, ZF.maximum);
        else {
          ZF.minimum.OjF(1 / 0), ZF.maximum.OjF(-1 / 0), ZF.valid = !1;
          const FF = [tF.mesh, ...tF.mesh.getChildMeshes(!1)];
          for (const jF of FF) {
            if (!("getTotalVertices" in jF) || !jF.isEnabled() || !jF.isVisible || !jF.getTotalVertices()) continue;
            jF.computeWorldMatrix();
            const FF = jF.KU().boundingBox;
            ZF.minimum.minimizeInPlace(FF.minimumWorld), ZF.maximum.maximizeInPlace(FF.maximumWorld), ZF.valid = !0
          }
        } if (!ZF.valid) return 1;
      const yF = function(FF, jF, pF, HF, oF) {
        const vF = jF[0] - FF[0],
          WF = jF[1] - FF[1],
          tF = jF[2] - FF[2],
          KF = Math.hypot(vF, WF, tF),
          zF = -(oF[0] * vF + oF[1] * WF + oF[2] * tF);
        if (KF < .1 || zF <= 0) return 0;
        const CF = (Math.abs(oF[0]) * (HF.x - pF.x) + Math.abs(oF[1]) * (HF.y - pF.y) + Math.abs(oF[2]) * (HF.z - pF.z)) / 2,
          qF = -(oF[0] * ((pF.x + HF.x) / 2 - FF[0]) + oF[1] * ((pF.y + HF.y) / 2 - FF[1]) + oF[2] * ((pF.z + HF.z) / 2 - FF[2]));
        return Math.max(0, Math.min((qF + CF + .01) / zF, 2 * CF / zF, 1 - .1 / zF))
      }(KF, zF, ZF.minimum, ZF.maximum, FF.camera.pFF());
      for (let HF = 0; HF < 3; HF++) WF[HF] = (zF[HF] - KF[HF]) * yF;
      return 1 - yF
    }

    function iF(FF, jF) {
      const {
        mesh: pF,
        offset: HF
      } = FF.HO.JHF(jF), vF = FF.HO.Y_(jF).Z6, WF = vF[0] + HF[0], tF = vF[1] + HF[1], KF = vF[2] + HF[2];
      (0, oF.u)(pF, WF, tF, KF)
    }
  },
  41210: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => gF
    });
    var HF = pF(39521),
      oF = pF(39627),
      vF = pF(39609),
      WF = pF(39530),
      tF = pF(39526);

    function KF(FF) {
      return `\n\t\t\t\t${(0,tF.q)(FF,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, tF.y)(FF, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, tF.y)(FF, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, tF.i)(FF, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function zF(FF, jF) {
      let pF = (0, tF.Ab)(FF, "skele" + (jF - 1));
      for (let oF = jF - 2; oF >= 0; oF--) pF = (0, tF.ob)(FF, `boneIdx == ${oF}`, (0, tF.Ab)(FF, `skele${oF}`), pF);
      const HF = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,tF.y)(FF,"int","boneIdx",(0,tF.ub)(FF,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,tF.y)(FF,"vec3","bone",pF)}\n\t\t\t\t${(0,tF.y)(FF,"vec2","pivot",(0,tF.i)(FF,"vec2","0.0",`${(0,tF.Fb)(FF,"position")}.z`))}\n\t\t\t\t${(0,tF.V)(FF)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${HF}));`:`positionUpdated.yz += ${HF};`}\n\t\t`
    }

    function CF(FF) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,tF.i)(FF,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const qF = {
        x: 0,
        y: 0,
        z: 0,
        vq(FF, jF) {
          return this.x = FF[jF], this.y = FF[jF + 1], this.z = FF[jF + 2], this
        }
      },
      gF = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (FF, jF) => ({
          ...(0, HF.b)("CAPE"),
          BLOXD_CAPE_BONES: `${FF}`,
          BLOXD_CAPE_MAX_Y: (0, oF.vb)(jF)
        }),
        getUniforms(FF) {
          return (0, vF.c)(function(FF) {
            const jF = [];
            for (let pF = 0; pF < FF; pF++) jF.push({
              name: `skele${pF}`,
              type: "highp vec3"
            });
            return jF
          }(this.skeleLen), "vertex", FF)
        },
        bind(FF) {
          for (let jF = 0; jF < this.skeleLen; jF++) FF.updateVector3(`skele${jF}`, qF.vq(this.skele, 3 * jF))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(FF, jF) {
          return "vertex" !== FF ? null : {
            CUSTOM_VERTEX_DEFINITIONS: KF(jF),
            CUSTOM_VERTEX_UPDATE_POSITION: zF(jF, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: CF(jF)
          }
        }
      };
    (0, WF.o)(gF)
  },
  41103: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      h: () => qF
    });
    var HF = pF(39521),
      oF = pF(39609),
      vF = pF(39526),
      WF = pF(39530);
    const tF = "bloxdTextLodBias",
      KF = [{
        name: tF,
        type: "float"
      }],
      zF = "bloxdTextSample",
      CF = {
        planes: -.5,
        boards: -.5
      },
      qF = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, HF.b)("TEXT_SAMPLER"),
        getUniforms: FF => (0, oF.c)(KF, "fragment", FF),
        bind(FF) {
          FF.updateFloat(tF, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(FF, jF) {
          if ("fragment" !== FF) return null;
          const pF = (0, vF.E)(jF, `vec4 ${zF}(sampler2D s, vec2 uv, float bias)`, `fn ${zF}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            HF = (0, vF.E)(jF, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            oF = `${(0,vF.N)(jF,"vDiffuseUV")} + uvOffset`,
            WF = (0, vF.E)(jF, `${zF}(diffuseSampler, ${oF}, ${(0,vF.Ab)(jF,tF)})`, `${zF}(diffuseSampler, diffuseSamplerSampler, ${oF}, ${(0,vF.Ab)(jF,tF)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${pF} {\n\t\t\t\t\t${(0,vF.y)(jF,"vec4","texel",HF)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,vF.i)(jF,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,vF.i)(jF,"vec3","0.0")}, ${(0,vF.i)(jF,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, vF.z)(jF)]: `baseColor = ${WF};`
          }
        }
      };
    (0, WF.o)(qF)
  },
  41147: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => zF,
      g: () => tF,
      i: () => KF
    });
    var HF = pF(39661),
      oF = pF(39551);
    const vF = new Set;
    let WF = null;

    function tF(FF) {
      WF = FF
    }

    function KF(FF) {
      if (!WF) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new WF("sky", FF)
    }

    function zF(FF, jF, pF) {
      if (!(0, HF.h)(FF)) return void FF.material.forceCompilation(FF, jF);
      const WF = () => {
        if (FF.BX()) return void vF.delete(FF);
        const HF = (0, oF.Z)(FF.material);
        if (![null === HF || void 0 === HF ? void 0 : HF.diffuseTexture, null === HF || void 0 === HF ? void 0 : HF.opacityTexture, null === HF || void 0 === HF ? void 0 : HF.emissiveTexture, null === HF || void 0 === HF ? void 0 : HF.reflectionTexture].every((FF => !FF || pF.prepareTexture(FF)))) return vF.add(FF), void setTimeout(WF, 16);
        vF.delete(FF), jF()
      };
      WF()
    }
  },
  41278: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => AF,
      e: () => jj,
      h: () => wF,
      k: () => ij,
      l: () => zj,
      p: () => Kj,
      q: () => SF,
      s: () => NF,
      u: () => cF,
      w: () => Wj,
      z: () => lj
    });
    var HF = pF(1314),
      oF = pF(1389),
      vF = pF(344),
      WF = pF(632),
      tF = pF(2303),
      KF = pF(1561),
      zF = pF(5631),
      CF = pF(5654),
      qF = pF(2511),
      gF = pF(39570),
      iF = pF(39566),
      lF = pF(40224),
      sF = pF(39818),
      ZF = pF(39702),
      yF = pF(39499),
      JF = pF(41284),
      RF = pF(40252),
      DF = pF(41099),
      hF = pF(39538),
      bF = pF(39638),
      OF = pF(654),
      YF = pF(1396),
      XF = pF(2226),
      QF = pF(4687),
      mF = pF(4678),
      IF = pF(2273),
      MF = pF(20),
      TF = pF(10364),
      LF = pF(5607),
      xF = pF(5639),
      fF = pF(5642);

    function aF(FF, jF, pF, HF, oF, vF, WF, tF) {
      for (const KF of [-1, 1])
        for (const vF of [-1, 1]) VF(FF, jF, pF + tF * KF, HF + tF * vF, oF, WF);
      VF(FF, jF, pF, HF, oF, vF)
    }

    function VF(FF, jF, pF, HF, oF, vF) {
      FF.save(), FF.translate(pF, HF), FF.scale(oF, oF), FF.fillStyle = vF, FF.fill(jF), FF.restore()
    }
    var EF = pF(38323),
      dF = pF(38329);
    const nF = Object.create(null),
      BF = Object.create(null),
      AF = {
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
      UF = {
        text: FF => `bolder ${FF}px 'Jetbrains Mono'`
      },
      eF = 41,
      GF = AF.DEFAULT_FONT_SIZE + AF.VERTICAL_PADDING / 2;

    function SF(FF, jF) {
      return FF.flatMap((FF => {
        var pF;
        if ("object" === typeof FF && "chatTag" in FF) return [FF];
        if (uF(FF)) return [FF];
        if ((0, vF.zb)(FF)) return [{
          str: ""
        }];
        if ((0, vF.vb)(FF)) {
          const pF = (0, TF.b)(FF.action);
          if (pF) {
            var WF;
            const HF = FF.style;
            return [{
              icon: (0, TF.e)(pF),
              style: {
                fontSize: null !== (WF = null === HF || void 0 === HF ? void 0 : HF.fontSize) && void 0 !== WF ? WF : `${jF}px`,
                opacity: null === HF || void 0 === HF ? void 0 : HF.opacity
              }
            }]
          }
          const HF = (0, IF.r)(FF.action, MF.e.get("isTouchScreen")),
            oF = (0, IF.o)(FF.action);
          null === HF && null === oF && console.warn(`No key binding found for action: ${FF.action}`), FF = {
            str: null !== HF && void 0 !== HF ? HF : (0, IF.m)(oF),
            style: FF.style
          }
        }
        let tF;
        return tF = "string" !== typeof FF && "str" in FF ? FF : {
            str: FF
          }, null !== (pF = tF.style) && void 0 !== pF && pF.fontSize ? tF.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : tF.style ? tF.style.fontSize = `${jF}px` : tF.style = {
            fontSize: `${jF}px`
          },
          function(FF) {
            if ("object" !== typeof FF.str || !("translationKey" in FF.str)) return [FF];
            const jF = oF.h.get().getCurrentLanguageCode(),
              pF = (0, HF.r)(FF.str.params, XF.e.shown),
              vF = (0, HF.u)(jF, FF.str.translationKey, pF);
            if (vF.every((FF => "string" === typeof FF))) return [FF];
            return vF.map((jF => "string" === typeof jF ? {
              str: jF,
              style: FF.style
            } : {
              icon: jF.icon,
              style: {
                fontSize: FF.style.fontSize,
                opacity: FF.style.opacity
              }
            }))
          }(tF)
      }))
    }

    function wF(FF) {
      const jF = Object.keys(FF).length;
      return {
        width: AF.EFFECT_ICON_SIZE * jF,
        height: jF > 0 ? AF.EFFECT_ICON_SIZE : 0
      }
    }

    function cF(FF) {
      return FF && void 0 !== FF.str
    }

    function uF(FF) {
      return FF && "object" === typeof FF && "icon" in FF && !("mainRGB" in FF)
    }

    function rF(FF) {
      return FF && "object" === typeof FF && "mainRGB" in FF
    }

    function kF(FF) {
      var jF, pF;
      const HF = null !== (jF = cF(FF) ? null === (pF = FF.style) || void 0 === pF ? void 0 : pF.fontSize : void 0) && void 0 !== jF ? jF : `${AF.DEFAULT_FONT_SIZE}px`;
      return UF.text(Number(HF.replace("px", "")))
    }

    function PF(FF) {
      var jF;
      const pF = null !== (jF = Object.hasOwn(dF.c, FF) ? dF.c[FF] : null) && void 0 !== jF ? jF : (0, KF.e)(FF, (0, KF.l)(FF));
      return pF || console.warn(`Unknown rank icon "${FF}" \u2014 not in the bundled Font Awesome subset.`), pF
    }

    function NF(FF) {
      return rF(FF) ? "" : Fj(FF)
    }

    function Fj(FF) {
      if (!cF(FF)) return "";
      if ("string" === typeof FF.str) return FF.str;
      if ("translationKey" in FF.str) {
        const jF = oF.h.get().getCurrentLanguageCode(),
          pF = (0, HF.r)(FF.str.params, XF.e.shown);
        return (0, HF.v)(jF, FF.str.translationKey, pF)
      }
      return "entityName" in FF.str ? (0, YF.e)(FF.str.entityName, XF.e.shown) : ""
    }

    function jj(FF, jF) {
      if ((0, OF.P)(FF) || 0 === FF.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let pF = 0;
      for (const WF of FF) {
        const FF = gj(WF);
        pF = Math.max(pF, FF)
      }
      const HF = pF + AF.VERTICAL_PADDING,
        oF = [];
      let vF = 0;
      vF += oj(void 0, FF[0]);
      for (let WF = 0; WF < FF.length; WF++) {
        const pF = FF[WF],
          HF = {
            x: vF,
            width: 0
          };
        vF += pj(pF, jF), vF += oj(pF, FF[WF + 1]), HF.width = vF - HF.x, oF.push(HF)
      }
      return {
        width: vF,
        height: HF,
        sizeCache: oF
      }
    }

    function pj(FF, jF) {
      if (uF(FF)) return gj(FF);
      if (rF(FF)) return FF.icon === WF.q ? GF * tF.e : function(FF) {
        const jF = PF(FF);
        if (!jF) return eF;
        const [pF, HF] = jF.icon;
        return eF * (pF / HF)
      }(FF.icon) + AF.HORIZONTAL_PADDING;
      const pF = kF(FF);
      return function(FF, jF, pF) {
        return pF.font = jF, pF.measureText(FF).width
      }(Fj(FF), pF, jF)
    }

    function Hj(FF) {
      return cF(FF) || uF(FF)
    }

    function oj(FF, jF) {
      const pF = Hj(FF),
        HF = Hj(jF);
      return void 0 === FF && !HF || !pF && void 0 === jF ? 0 : pF !== HF ? .5 * AF.HORIZONTAL_PADDING : 0
    }
    let vj;

    function Wj() {
      return vj ??= document.createElement("canvas").getContext("2d"), vj
    }
    const tj = () => 0;

    function Kj(FF, jF, pF, HF, oF) {
      let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tj;
      jF += oj(void 0, FF[0]);
      for (let WF = 0; WF < FF.length; WF++) {
        const tF = FF[WF],
          KF = zj(tF, jF, pF, HF, oF, void 0, vF);
        jF += 0 === KF ? 0 : KF + oj(tF, FF[WF + 1])
      }
    }

    function zj(FF, jF, pF, HF, oF, KF) {
      var iF;
      let lF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : tj;
      if (uF(FF)) {
        const HF = gj(FF);
        return function(FF, jF, pF, HF, oF) {
          var WF;
          let tF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tj;
          const KF = (0, gF.j)(oF);
          pF += AF.VERTICAL_PADDING / 2;
          const iF = tF(),
            lF = (0, TF.k)(FF.icon),
            sF = (0, EF.d)(FF.icon);
          if (sF) {
            var ZF;
            const oF = null !== (ZF = (0, vF.$b)(FF.style)) && void 0 !== ZF ? ZF : "white";
            return void
            function(FF, jF, pF, HF, oF, vF, WF) {
              let {
                width: tF,
                height: KF,
                path: zF
              } = jF;
              const CF = oF / Math.max(tF, KF);
              aF(FF, new Path2D(zF), pF + (oF - tF * CF) / 2, HF + (oF - KF * CF) / 2, CF, vF, "black", WF)
            }(KF, sF, jF, pF, HF, oF, AF.TEXT_SHADOW_WIDTH)
          }
          const yF = FF => {
            if (iF === tF())
              if (KF.imageSmoothingEnabled = lF, lF && FF.width > FF.height) {
                const oF = HF * FF.height / FF.width;
                KF.drawImage(FF, jF, pF + (HF - oF) / 2, HF, oF)
              } else KF.drawImage(FF, jF, pF, HF, HF)
          };
          if (BF[FF.icon]) return void yF(BF[FF.icon]);
          if (nF[FF.icon]) {
            const jF = nF[FF.icon];
            if (jF.complete) return void yF(jF)
          }
          const JF = (0, LF.g)(FF.icon, HF);
          if (JF) return void yF(JF);
          const RF = function(FF) {
              const jF = (0, TF.i)(FF);
              if (null !== jF) return {
                url: jF,
                type: "padGlyph"
              };
              if (zF.c.includes(FF)) return {
                url: mF.d.getTexture(FF, QF.h.ICON).url,
                type: "ingameIcon"
              };
              {
                var pF;
                const jF = null === (pF = qF.j.itemsClient[FF]) || void 0 === pF ? void 0 : pF.type;
                return qj.includes(jF) ? (console.error(new Error(`Invalid icon type ${jF} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, xF.d)(jF) ? {
                  url: "",
                  type: jF
                } : "GrayscaleArmour" === jF || CF.c[FF] ? {
                  url: (0, fF.h)(FF),
                  type: jF,
                  tint: (0, CF.d)(FF)
                } : {
                  url: (0, fF.h)(FF),
                  type: jF
                }
              }
            }(FF.icon),
            hF = RF.tint;
          let bF = RF.url;
          if ((0, xF.d)(null === (WF = qF.j.itemsClient[FF.icon]) || void 0 === WF ? void 0 : WF.type)) {
            const jF = FF.icon;
            if (!qF.j.itemsClient[jF].itemTexture) return void(0, LF.f)(jF, HF).then((FF => {
              yF(FF), (0, DF.p)(oF)
            }), (() => {}));
            bF = (0, fF.h)(jF)
          }
          if (!bF) return;
          const OF = new Image;
          lF && (OF.crossOrigin = "anonymous");
          if (OF.src = bF, hF) return void(OF.onload = () => {
            const jF = function(FF, jF) {
              let [pF, HF, oF] = jF;
              const vF = document.createElement("canvas");
              vF.width = FF.naturalWidth, vF.height = FF.naturalHeight;
              const WF = vF.getContext("2d", {
                willReadFrequently: !0
              });
              return WF.drawImage(FF, 0, 0), WF.globalCompositeOperation = "multiply", WF.fillStyle = `rgb(${pF}, ${HF}, ${oF})`, WF.fillRect(0, 0, vF.width, vF.height), WF.globalCompositeOperation = "destination-in", WF.drawImage(FF, 0, 0), vF
            }(OF, hF);
            BF[FF.icon] = jF, yF(jF), (0, DF.p)(oF)
          });
          nF[FF.icon] = OF, OF.onload = () => {
            yF(OF), (0, DF.p)(oF)
          }
        }(FF, jF, pF, HF, oF, lF), HF
      }
      const sF = (0, gF.j)(oF);
      if (rF(FF)) {
        const oF = null !== KF && void 0 !== KF ? KF : pj(FF, sF);
        return function(FF, jF, pF, HF, oF, vF) {
          var KF, zF;
          if (FF.icon === WF.q) return void(0, tF.l)(vF, jF, pF + (oF - GF) / 2, GF);
          vF.fillStyle = FF.mainRGB, vF.fillRect(jF, pF, HF, oF);
          const CF = PF(FF.icon);
          if (!CF) return;
          const qF = (null === (KF = FF.nameTag) || void 0 === KF ? void 0 : KF.iconRGB) || "white",
            gF = (null === (zF = FF.nameTag) || void 0 === zF ? void 0 : zF.iconShadowRGB) || "black",
            [iF, lF, , , sF] = CF.icon,
            ZF = "string" === typeof sF ? sF : sF.join(" "),
            yF = eF / lF,
            JF = jF + (HF - iF * yF) / 2,
            RF = pF + (oF - eF) / 2,
            DF = vF;
          aF(DF, new Path2D(ZF), JF, RF, yF, qF, gF, AF.TEXT_SHADOW_WIDTH)
        }(FF, jF, pF, oF, HF, sF), oF
      }
      const ZF = Fj(FF);
      if (0 === ZF.length) return 0;
      const yF = kF(FF);
      sF.font = yF;
      const JF = null !== KF && void 0 !== KF ? KF : pj(FF, sF),
        RF = cF(FF) && null !== (iF = (0, vF.$b)(FF.style)) && void 0 !== iF ? iF : "white";
      let hF = pF + HF;
      return hF -= AF.VERTICAL_PADDING, hF += cF(FF) ? 5 : 0,
        function(FF, jF, pF, HF, oF, vF, WF) {
          let tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : AF.TEXT_SHADOW_WIDTH;
          for (const KF of [-1, 1])
            for (const oF of [-1, 1]) Cj(WF, FF, jF + tF * KF, pF + tF * oF, HF, vF);
          Cj(WF, FF, jF, pF, HF, oF)
        }(ZF, jF, hF, yF, RF, "black", sF), JF
    }

    function Cj(FF, jF, pF, HF, oF, vF) {
      FF.font = oF, FF.fillStyle = vF, FF.fillText(jF, pF, HF)
    }
    const qj = ["Gun"];

    function gj(FF) {
      if (cF(FF) || uF(FF)) {
        var jF, pF;
        const HF = null !== (jF = null === (pF = FF.style) || void 0 === pF ? void 0 : pF.fontSize) && void 0 !== jF ? jF : `${AF.DEFAULT_FONT_SIZE}px`;
        return Number(HF.replace("px", "")) || AF.DEFAULT_FONT_SIZE
      }
      return AF.DEFAULT_FONT_SIZE
    }

    function ij(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const WF = FF.mq.TE(),
        tF = (0, DF.h)(FF, `${pF}Tex`, HF, oF, {
          mipped: iF.i.nearestLinearMipLinear,
          unmipped: iF.i.nearestLinearMipNearest
        }),
        KF = (0, lF.s)(FF.mq, pF, (0, sF.l)({
          width: 1,
          height: 1
        }));
      KF.metadata = new FF.mq.iZ, KF.metadata[ZF.z] = !0, KF.billboardMode = yF.c.BILLBOARDMODE_ALL, KF.renderingGroupId = JF.d;
      const zF = FF.HO.add([0, 0, 0], 1, 1, KF, [0, 0, 0]);
      let CF;
      FF.HO.uB(zF, FF.HO.names.uD, {
        Ql: jF
      });
      const {
        mirror: qF
      } = (0, hF.d)({
        name: `${pF}Mat`,
        CZ: WF,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, DF.l)(tF)
        },
        features: jF => {
          (0, DF.d)(jF, "planes"), CF = (0, bF.d)(jF, FF.mq, vF ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return KF.material = qF, vF ? FF.HO.JHF(zF).zzF = !1 : (0, RF.f)(KF), KF.aE.add((() => {
        qF.dispose(!1, !0)
      })), {
        planeEId: zF,
        plane: KF,
        texture: tF,
        lightState: CF
      }
    }

    function lj(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const oF = (0, JF.i)(jF, pF, HF);
      return FF.renderingGroupId = oF ? JF.d : JF.g, oF
    }
  },
  41099: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF,
      h: () => WF,
      l: () => KF,
      p: () => tF
    });
    var HF = pF(39570),
      oF = pF(39551),
      vF = pF(41103);

    function WF(FF, jF, pF, oF, vF) {
      const WF = function(FF) {
          return !FF.mq.engine.needPOTTextures
        }(FF),
        tF = WF ? vF.mipped : vF.unmipped;
      return (0, HF.l)(FF.mq.TE(), jF, {
        width: pF,
        height: oF,
        mipmaps: WF,
        samplingMode: tF,
        hasAlpha: !0
      })
    }

    function tF(FF) {
      (0, HF.V)(FF, !0, !FF.sampler.noMipmap)
    }

    function KF(FF) {
      return {
        diffuseTexture: FF,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: oF.o.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: oF.e.premultiplied,
        forceDepthWrite: !0
      }
    }

    function zF(FF, jF) {
      FF.diffuseTexture.sampler.noMipmap || (0, oF.q)(FF, vF.h, {
        lodBias: vF.d[jF]
      })
    }
  },
  41158: (FF, jF, pF) => {
    function HF(FF, jF) {
      return "object" === typeof FF && null !== FF ? Object.assign(FF, {
        startStep: jF
      }) : FF
    }

    function oF(FF) {
      return "object" === typeof FF && null !== FF && "startStep" in FF ? FF.startStep : null
    }
    pF.d(jF, {
      e: () => oF,
      f: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);