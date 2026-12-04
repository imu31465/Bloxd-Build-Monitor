export const id = 304;
export const ids = [304];
export const modules = {
  41843: (FF, cF, IF) => {
    var KF = {
      "./cape_cow_cream.png": 29825,
      "./cape_cow_normal.png": 29832,
      "./cape_creator_level1.png": 29836,
      "./cape_creator_level2.png": 29845,
      "./cape_creator_level3.png": 29852,
      "./cape_gift.png": 29857,
      "./cape_none.png": 29860,
      "./cape_pig.png": 29865,
      "./cape_sheep.png": 29868,
      "./cape_super.png": 29875,
      "./cape_super_inverted.png": 29880,
      "./cape_youtuber.png": 29885
    };

    function sF(FF) {
      var cF = AF(FF);
      return IF(cF)
    }

    function AF(FF) {
      if (!IF.o(KF, FF)) {
        var cF = new Error("Cannot find module '" + FF + "'");
        throw cF.code = "MODULE_NOT_FOUND", cF
      }
      return KF[FF]
    }
    sF.keys = function() {
      return Object.keys(KF)
    }, sF.resolve = AF, FF.exports = sF, sF.id = 41843
  },
  42191: (FF, cF, IF) => {
    function KF(FF) {
      return void 0 === FF ? void 0 : [FF[0], FF[1], FF[2]]
    }

    function sF(FF) {
      const cF = FF.particles;
      return {
        opts: {
          texture: cF.texture,
          capacity: cF.capacity,
          minLifeTime: cF.minLifeTime,
          maxLifeTime: cF.maxLifeTime,
          minSize: cF.minSize,
          maxSize: cF.maxSize,
          minEmitPower: cF.minEmitPower,
          maxEmitPower: cF.maxEmitPower,
          emitRate: cF.emitRate,
          gravity: KF(cF.gravity),
          dir1: KF(cF.dir1),
          dir2: KF(cF.dir2),
          colorGradients: cF.colorGradients,
          blendMode: cF.blendMode
        },
        half: [cF.width / 2, cF.height / 2, cF.depth / 2]
      }
    }
    IF.d(cF, {
      d: () => sF
    })
  },
  42186: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => KF
    });
    const KF = 130,
      sF = {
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
          hat_37: 151,
          hat_38: 168,
          hat_39: 172,
          hat_40: 141,
          hat_41: 144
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
          head_21_4: 131,
          head_26: 137
        },
        back: {
          back_11: 135
        }
      }
  },
  42180: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      i: () => oF,
      l: () => bF,
      m: () => GF
    });
    var KF = IF(147),
      sF = IF(3444),
      AF = IF(42186);
    const uF = ["hat", "head"];
    class iF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = FF, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.TB = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(FF) {
        var cF;
        const {
          feet: IF,
          heading: KF,
          tuning: sF
        } = FF, AF = Math.min(Math.max(FF.dt, 0), .1), {
          pose: uF,
          TB: iF,
          target: oF
        } = this;
        if (this.started && AF > 0) {
          const FF = Math.hypot(IF[0] - this.lastFeet[0], IF[1] - this.lastFeet[1], IF[2] - this.lastFeet[2]);
          this.speed += (FF / AF - this.speed) * Math.min(AF / .15, 1)
        }
        this.lastFeet[0] = IF[0], this.lastFeet[1] = IF[1], this.lastFeet[2] = IF[2];
        const rF = this.speed > .3;
        this.stillS = rF ? 0 : this.stillS + AF;
        const kF = this.stillS >= .6 && !this.tricking(sF) ? "perched" : "flying";
        "flying" === kF && "perched" === uF.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += AF, this.stepTrick(sF, "flying" === kF && rF && this.sinceTakeOffS >= .4, AF), uF.mode = kF, uF.moving = rF;
        const QF = Math.sin(KF),
          YF = Math.cos(KF);
        "perched" === kF ? (GF(oF, IF, sF.perchOffset, QF, YF), oF[1] += FF.headTopY - IF[1]) : (GF(oF, IF, sF.followOffset, QF, YF), oF[1] += bF(sF, FF.timeS));
        const {
          pos: zF
        } = uF, BF = Math.hypot(oF[0] - zF[0], oF[1] - zF[1], oF[2] - zF[2]);
        if (!this.started || BF > 8 || "perched" === kF && (this.perchLocked || BF < .05)) this.perchLocked = this.started && "perched" === kF, zF[0] = oF[0], zF[1] = oF[1], zF[2] = oF[2], iF[0] = iF[1] = iF[2] = 0;
        else {
          const FF = sF.followStiffness;
          for (let cF = 0; cF < 3; cF++) iF[cF] += (FF * FF * (oF[cF] - zF[cF]) - 2 * FF * iF[cF]) * AF, zF[cF] += iF[cF] * AF
        }
        const JF = KF + sF.yawOffset;
        var SF;
        return this.started ? uF.yaw += ((SF = JF - uF.yaw) - 2 * Math.PI * Math.round(SF / (2 * Math.PI))) * Math.min(8 * AF, 1) : uF.yaw = JF, this.started = !0, uF.seated = "perched" === kF && this.perchLocked, uF.clip = null === (cF = sF.clips) || void 0 === cF ? void 0 : cF[this.sF(kF, sF)], uF
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(FF) {
        return void 0 !== FF.trick && this.trickS < FF.trick.lengthS
      }
      stepTrick(FF, cF, IF) {
        var KF;
        this.trickS += IF;
        const {
          trick: sF
        } = FF;
        sF && void 0 !== (null === (KF = FF.clips) || void 0 === KF ? void 0 : KF.trick) && cF && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(sF)), this.untilTrickS -= IF, this.untilTrickS <= 0 && !this.tricking(FF) && (this.trickS = 0, this.untilTrickS = this.trickGap(sF)))
      }
      trickGap(FF) {
        let {
          minGapS: cF,
          maxGapS: IF
        } = FF;
        return cF + (IF - cF) * this.random()
      }
      sF(FF, cF) {
        return "perched" === FF ? this.perchLocked ? "perch" : "land" : this.tricking(cF) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function bF(FF, cF) {
      return FF.bobAmplitude * Math.sin(2 * Math.PI * FF.bobHz * cF)
    }

    function oF(FF, cF) {
      let IF = AF.f;
      for (const iF of uF) {
        const uF = FF[iF];
        if (void 0 === uF) continue;
        const bF = (0, KF.d)(AF.b[iF], uF);
        void 0 !== bF && bF > IF && !rF((0, KF.d)(sF.d[iF], uF), cF) && (IF = bF)
      }
      return (IF - AF.f) / 64
    }

    function rF(FF, cF) {
      var IF;
      const KF = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.attachments) && void 0 !== IF ? IF : [];
      return KF.length > 0 && KF.every((FF => {
        var IF, KF;
        return null !== (IF = null === (KF = FF.hideOnArmourPartsEquip) || void 0 === KF ? void 0 : KF.some(cF)) && void 0 !== IF && IF
      }))
    }

    function GF(FF, cF, IF, KF, sF) {
      const [AF, uF, iF] = IF;
      FF[0] = cF[0] + AF * sF + iF * KF, FF[1] = cF[1] + uF, FF[2] = cF[2] - AF * KF + iF * sF
    }
  },
  41905: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(462),
      sF = IF.n(KF);
    const AF = [0, 0, 0];

    function uF(FF, cF, IF, KF, uF, iF) {
      const bF = KF ? FF.cameraRotationOffset : sF().ZERO;
      sF().set(AF, uF[0], uF[1], 0), sF().RB(AF, AF, sF().ZERO, FF.CG + FF.LB[2] + bF[2]), sF().VB(AF, AF, sF().ZERO, IF + FF.LB[0] + bF[0]), sF().tB(AF, AF, sF().ZERO, cF + FF.LB[1] + bF[1]), sF().add(iF, iF, AF)
    }
  },
  42152: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF
    });
    var KF = IF(40068),
      sF = IF(40846);

    function AF(FF, cF) {
      var IF;
      FF.blendMode = cF.blendMode, FF.minLifeTime = cF.minLifeTime, FF.maxLifeTime = cF.maxLifeTime, FF.minSize = cF.minSize, FF.maxSize = cF.maxSize, FF.minEmitPower = cF.minEmitPower, FF.maxEmitPower = cF.maxEmitPower;
      const AF = null !== (IF = cF.gravity) && void 0 !== IF ? IF : [0, 0, 0];
      FF.gravity = new KF.vY(AF[0], AF[1], AF[2]);
      for (const KF of cF.colorGradients) FF.addColorGradient(KF.timeFraction, (0, sF.h)(KF.minColor), KF.maxColor ? (0, sF.h)(KF.maxColor) : void 0)
    }
  },
  41776: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => tF,
      g: () => fF,
      i: () => pF,
      k: () => eF,
      l: () => DF,
      p: () => VF
    });
    var KF = IF(440),
      sF = IF(41787),
      AF = IF(4412),
      uF = IF(4414),
      iF = IF(41783),
      bF = IF(41785),
      oF = IF(26),
      rF = IF(128),
      GF = IF(4569),
      kF = IF(120),
      QF = IF(804),
      YF = IF(49),
      zF = IF(980),
      BF = IF(5349),
      JF = IF(789);
    const SF = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function VF(FF) {
      var cF;
      const IF = null !== (cF = rF.currentUrl.getSearchParam(FF)) && void 0 !== cF ? cF : YF.g.getItem(FF);
      return null === IF || void 0 === IF || "" === IF ? null : "0" !== IF && "false" !== IF && !1 !== IF && 0 !== IF
    }
    async function tF(FF, cF) {
      (0, AF.x)(null);
      const IF = (0, uF.l)((0, uF.h)(cF.useWebGpu, !0));
      (0, kF.setWebGpuRequested)("lite" === IF.requested && (0, kF.getWebGpuSupported)());
      const iF = (0, uF.f)(IF.source);
      null !== iF && console.info(`Renderer: ${IF.requested} from ${iF}`), null !== IF.fallbackReason && console.warn(`Renderer: ${IF.fallbackReason}`);
      let rF = IF.fallbackReason;
      if ("webgl2" !== IF.choice) {
        const iF = await async function(FF, cF, IF, uF) {
          const iF = await (0, kF.probeWebGpuAdapter)();
          if ("usable" !== iF) return (0, kF.setWebGpuFallbackReason)(iF), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (IF && !0 !== YF.g.getItem(KF.tc)) {
            if (!0 === YF.g.getItem(JF.R)) return (0, kF.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), JF.i;
            if (!cF.packForcesWebGpu && !0 === YF.g.getItem(JF.J)) return (0, kF.setWebGpuFallbackReason)(JF.e), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), JF.f;
            if (await (0, zF.n)(), (0, zF.h)()) return (0, kF.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), zF.d
          }
          let rF = "load_failed";
          try {
            const {
              create: IF
            } = await (0, AF.m)(uF).load();
            rF = "start_failed";
            const KF = oF.c.antiAliasingOnWebGpuAdapter((0, QF.j)()),
              sF = (0, bF.g)(FF),
              iF = (0, bF.e)(sF, {
                size: FF => (0, GF.n)(sF, FF)
              });
            return await IF(FF, {
              eZ: KF,
              sceneDepth: cF.sceneDepth,
              sunShadow: cF.sunShadow,
              bufferSize: iF
            })
          } catch (BF) {
            const FF = (0, sF.b)(BF);
            (0, kF.setWebGpuFallbackReason)(FF ? SF[FF] : rF);
            const cF = null === BF || void 0 === BF ? void 0 : BF.fallbackReason;
            return "string" === typeof cF ? (console.warn(`Lite could not start, falling back to WebGL: ${String(BF)}`), cF) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", BF), "it failed to start (see the console)")
          }
        }(FF, cF, "setting" === IF.source, IF.choice);
        if ("lite" === IF.choice && YF.g.setItem(JF.C, "string" === typeof iF), "string" !== typeof iF) return oF.c.followGameGpu((0, QF.j)(), iF.sampleCount > 1), (0, kF.setWebGpuFallbackReason)("none"), (0, uF.o)(IF), (0, AF.x)(iF), {
          lite: iF
        };
        rF = (0, uF.c)(IF.choice, [iF]), FF.replaceWith(FF.cloneNode(!1))
      } else "lite" === IF.requested ? (0, kF.setWebGpuFallbackReason)("load_failed") : "default" === IF.source && cF.webGpuDefaultOffReason ? (0, kF.setWebGpuFallbackReason)(cF.webGpuDefaultOffReason) : (0, kF.setWebGpuFallbackReason)("not_requested");
      return (0, uF.o)({
        ...IF,
        choice: "webgl2",
        fallbackReason: rF
      }), oF.c.followGameGpu(null), {
        lite: null
      }
    }

    function RF() {
      return Promise.all([IF.e(315), IF.e(316), IF.e(313), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(325), IF.e(340), IF.e(324), IF.e(318), IF.e(319), IF.e(302), IF.e(0)]).then((() => IF(56379)))
    }
    async function pF() {
      return (await RF()).createSceneParticleSystem
    }
    async function fF() {
      Promise.all([IF.e(315), IF.e(656)]).then((() => IF(56460))).then((FF => {
        FF.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [FF, cF] = await Promise.all([RF(), Promise.all([IF.e(315), IF.e(316), IF.e(313), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(325), IF.e(340), IF.e(324), IF.e(318), IF.e(319), IF.e(302), IF.e(0)]).then((() => IF(56466))), Promise.all([IF.e(315), IF.e(316), IF.e(313), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(325), IF.e(340), IF.e(324), IF.e(318), IF.e(319), IF.e(302), IF.e(0)]).then((() => IF(44491)))]);
      return (0, iF.g)(cF.SkyMaterial), FF.default
    }

    function MF(FF) {
      return "lite" === (0, uF.l)((0, uF.h)(FF, !1)).choice && (0, kF.getWebGpuSupported)() && !YF.g.getItem(JF.C)
    }

    function eF(FF) {
      MF(FF) || fF().catch((FF => {
        console.warn("Failed to prefetch noa's Babylon backend.", FF)
      }))
    }

    function DF(FF) {
      (0, BF.e)((() => {
        MF(FF) ? (0, AF.l)().load().catch((FF => {
          console.warn("Failed to prefetch the Lite renderer.", FF)
        })) : eF(FF)
      }))
    }
  },
  41785: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      g: () => uF
    });
    var KF = IF(26),
      sF = IF(36367),
      AF = IF(4569);

    function uF(FF) {
      var cF;
      return null !== (cF = FF.parentElement) && void 0 !== cF ? cF : FF
    }

    function iF(FF, cF) {
      if (FF.clientWidth <= 0 || FF.clientHeight <= 0 || sF.d.isHeld()) return null;
      const IF = (0, AF.o)(),
        [uF, iF] = cF.size(IF);
      return (0, AF.v)(uF, iF, IF, KF.c.get("clientEscMenuOptions").pixelScale)
    }
  },
  41909: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF,
      e: () => sF
    });
    const KF = 2.2;

    function sF(FF) {
      let cF = 0;
      return FF > 5 && (cF = .12 * Math.min(FF - 5, 15), FF > 20 && (cF += .01 * (FF - 20))), 1.4 + cF
    }
  },
  41903: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      g: () => bF,
      i: () => uF,
      j: () => BF,
      m: () => YF,
      o: () => oF,
      q: () => GF,
      s: () => rF,
      v: () => zF
    });
    var KF = IF(40068),
      sF = IF(40360),
      AF = IF(41905);
    const uF = 0,
      iF = 1,
      bF = 18;

    function oF(FF) {
      return !1 !== FF && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function rF(FF, cF) {
      return null !== FF && void 0 !== FF ? FF : cF
    }

    function GF(FF, cF, IF) {
      return cF && !IF ? Math.max(1, FF / bF) : 1
    }
    const kF = new WeakMap,
      QF = [0, 0, 0];

    function YF(FF) {
      const cF = FF.camera,
        IF = Math.min(cF.eFF, cF.yFF),
        KF = 0 !== IF ? cF.nFF() : FF.dD.fFF(cF.RFF).ZFF,
        sF = IF * FF.bloxd.NFF(FF.lN),
        uF = cF.IcF();
      for (let AF = 0; AF < 3; AF++) QF[AF] = KF[AF] - uF[AF] * sF;
      return (0, AF.d)(cF, cF.heading, cF.pitch, 0 !== IF, FF.UG.rcF().GcF, QF), QF
    }

    function zF(FF, cF, IF, sF) {
      const AF = FF.dD.YsF(IF),
        uF = AF.offset;
      uF[0] = uF[1] = uF[2] = 0;
      const iF = FF.dD.YsF(cF);
      if (sF || !iF || !AF.mesh.isEnabled() || !AF.mesh.isVisible) return 1;
      const bF = FF.dD.fFF(IF).ZFF,
        oF = YF(FF),
        rF = FF.camera.IcF(),
        GF = oF[0] - bF[0],
        QF = oF[1] - bF[1],
        zF = oF[2] - bF[2];
      if (-(rF[0] * GF + rF[1] * QF + rF[2] * zF) <= 0 || Math.hypot(GF, QF, zF) < .1) return 1;
      const BF = FF.UG.vN().getFrameId();
      let JF = kF.get(iF);
      if (JF || (JF = {
          frame: -1,
          minimum: new KF.vY,
          maximum: new KF.vY,
          valid: !1
        }, kF.set(iF, JF)), JF.frame !== BF)
        if (JF.frame = BF, iF.PAF) JF.valid = FF.UG.Jw.getObjectBounds(iF.Xw, JF.minimum, JF.maximum);
        else {
          JF.minimum.RIF(1 / 0), JF.maximum.RIF(-1 / 0), JF.valid = !1;
          const FF = [iF.mesh, ...iF.mesh.getChildMeshes(!1)];
          for (const cF of FF) {
            if (!("getTotalVertices" in cF) || !cF.isEnabled() || !cF.isVisible || !cF.getTotalVertices()) continue;
            cF.computeWorldMatrix();
            const FF = cF.iW().boundingBox;
            JF.minimum.minimizeInPlace(FF.minimumWorld), JF.maximum.maximizeInPlace(FF.maximumWorld), JF.valid = !0
          }
        } if (!JF.valid) return 1;
      const SF = function(FF, cF, IF, KF, sF) {
        const AF = cF[0] - FF[0],
          uF = cF[1] - FF[1],
          iF = cF[2] - FF[2],
          bF = Math.hypot(AF, uF, iF),
          oF = -(sF[0] * AF + sF[1] * uF + sF[2] * iF);
        if (bF < .1 || oF <= 0) return 0;
        const rF = (Math.abs(sF[0]) * (KF.x - IF.x) + Math.abs(sF[1]) * (KF.y - IF.y) + Math.abs(sF[2]) * (KF.z - IF.z)) / 2,
          GF = -(sF[0] * ((IF.x + KF.x) / 2 - FF[0]) + sF[1] * ((IF.y + KF.y) / 2 - FF[1]) + sF[2] * ((IF.z + KF.z) / 2 - FF[2]));
        return Math.max(0, Math.min((GF + rF + .01) / oF, 2 * rF / oF, 1 - .1 / oF))
      }(bF, oF, JF.minimum, JF.maximum, FF.camera.IcF());
      for (let KF = 0; KF < 3; KF++) uF[KF] = (oF[KF] - bF[KF]) * SF;
      return 1 - SF
    }

    function BF(FF, cF) {
      const {
        mesh: IF,
        offset: KF
      } = FF.dD.YsF(cF), AF = FF.dD.fFF(cF).ZFF, uF = AF[0] + KF[0], iF = AF[1] + KF[1], bF = AF[2] + KF[2];
      (0, sF.r)(IF, uF, iF, bF)
    }
  },
  41839: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => kF
    });
    var KF = IF(40196),
      sF = IF(40324),
      AF = IF(40310),
      uF = IF(40220),
      iF = IF(40205);

    function bF(FF) {
      return `\n\t\t\t\t${(0,iF.B)(FF,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, iF.G)(FF, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, iF.G)(FF, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, iF.r)(FF, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function oF(FF, cF) {
      let IF = (0, iF.Db)(FF, "skele" + (cF - 1));
      for (let sF = cF - 2; sF >= 0; sF--) IF = (0, iF.sb)(FF, `boneIdx == ${sF}`, (0, iF.Db)(FF, `skele${sF}`), IF);
      const KF = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,iF.G)(FF,"int","boneIdx",(0,iF.xb)(FF,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,iF.G)(FF,"vec3","bone",IF)}\n\t\t\t\t${(0,iF.G)(FF,"vec2","pivot",(0,iF.r)(FF,"vec2","0.0",`${(0,iF.Ib)(FF,"position")}.z`))}\n\t\t\t\t${(0,iF.Z)(FF)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${KF}));`:`positionUpdated.yz += ${KF};`}\n\t\t`
    }

    function rF(FF) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,iF.r)(FF,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const GF = {
        x: 0,
        y: 0,
        z: 0,
        JG(FF, cF) {
          return this.x = FF[cF], this.y = FF[cF + 1], this.z = FF[cF + 2], this
        }
      },
      kF = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (FF, cF) => ({
          ...(0, KF.b)("CAPE"),
          BLOXD_CAPE_BONES: `${FF}`,
          BLOXD_CAPE_MAX_Y: (0, sF.sb)(cF)
        }),
        getUniforms(FF) {
          return (0, AF.e)(function(FF) {
            const cF = [];
            for (let IF = 0; IF < FF; IF++) cF.push({
              name: `skele${IF}`,
              type: "highp vec3"
            });
            return cF
          }(this.skeleLen), "vertex", FF)
        },
        bind(FF) {
          for (let cF = 0; cF < this.skeleLen; cF++) FF.updateVector3(`skele${cF}`, GF.JG(this.skele, 3 * cF))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(FF, cF) {
          return "vertex" !== FF ? null : {
            CUSTOM_VERTEX_DEFINITIONS: bF(cF),
            CUSTOM_VERTEX_UPDATE_POSITION: oF(cF, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: rF(cF)
          }
        }
      };
    (0, uF.n)(kF)
  },
  41728: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => rF,
      f: () => GF
    });
    var KF = IF(40196),
      sF = IF(40310),
      AF = IF(40205),
      uF = IF(40220);
    const iF = "bloxdTextLodBias",
      bF = [{
        name: iF,
        type: "float"
      }],
      oF = "bloxdTextSample",
      rF = {
        planes: -.5,
        boards: -.5
      },
      GF = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, KF.b)("TEXT_SAMPLER"),
        getUniforms: FF => (0, sF.e)(bF, "fragment", FF),
        bind(FF) {
          FF.updateFloat(iF, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(FF, cF) {
          if ("fragment" !== FF) return null;
          const IF = (0, AF.O)(cF, `vec4 ${oF}(sampler2D s, vec2 uv, float bias)`, `fn ${oF}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            KF = (0, AF.O)(cF, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            sF = `${(0,AF.S)(cF,"vDiffuseUV")} + uvOffset`,
            uF = (0, AF.O)(cF, `${oF}(diffuseSampler, ${sF}, ${(0,AF.Db)(cF,iF)})`, `${oF}(diffuseSampler, diffuseSamplerSampler, ${sF}, ${(0,AF.Db)(cF,iF)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${IF} {\n\t\t\t\t\t${(0,AF.G)(cF,"vec4","texel",KF)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,AF.r)(cF,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,AF.r)(cF,"vec3","0.0")}, ${(0,AF.r)(cF,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, AF.K)(cF)]: `baseColor = ${uF};`
          }
        }
      };
    (0, uF.n)(GF)
  },
  41783: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF,
      g: () => iF,
      i: () => bF
    });
    var KF = IF(40358),
      sF = IF(40239);
    const AF = new Set;
    let uF = null;

    function iF(FF) {
      uF = FF
    }

    function bF(FF) {
      if (!uF) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new uF("sky", FF)
    }

    function oF(FF, cF, IF) {
      if (!(0, KF.d)(FF)) return void FF.material.forceCompilation(FF, cF);
      const uF = () => {
        if (FF.Ix()) return void AF.delete(FF);
        const KF = (0, sF.gb)(FF.material);
        if (![null === KF || void 0 === KF ? void 0 : KF.diffuseTexture, null === KF || void 0 === KF ? void 0 : KF.opacityTexture, null === KF || void 0 === KF ? void 0 : KF.emissiveTexture, null === KF || void 0 === KF ? void 0 : KF.reflectionTexture].every((FF => !FF || IF.prepareTexture(FF)))) return AF.add(FF), void setTimeout(uF, 16);
        AF.delete(FF), cF()
      };
      uF()
    }
  },
  41900: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => UF,
      c: () => Fc,
      e: () => ZF,
      i: () => kc,
      m: () => bc,
      o: () => ic,
      q: () => nF,
      s: () => WF,
      t: () => jF,
      v: () => Ac,
      y: () => Qc
    });
    var KF = IF(1393),
      sF = IF(1442),
      AF = IF(440),
      uF = IF(718),
      iF = IF(2464),
      bF = IF(1637),
      oF = IF(5798),
      rF = IF(5818),
      GF = IF(2707),
      kF = IF(40261),
      QF = IF(40253),
      YF = IF(40889),
      zF = IF(40522),
      BF = IF(40395),
      JF = IF(40173),
      SF = IF(41903),
      VF = IF(40911),
      tF = IF(41724),
      RF = IF(40225),
      pF = IF(40337),
      fF = IF(741),
      MF = IF(1460),
      eF = IF(2306),
      DF = IF(4973),
      LF = IF(4970),
      CF = IF(2266),
      xF = IF(26),
      aF = IF(10819),
      qF = IF(5782),
      PF = IF(5801),
      TF = IF(5806);

    function dF(FF, cF, IF, KF, sF, AF, uF, iF) {
      for (const bF of [-1, 1])
        for (const AF of [-1, 1]) XF(FF, cF, IF + iF * bF, KF + iF * AF, sF, uF);
      XF(FF, cF, IF, KF, sF, AF)
    }

    function XF(FF, cF, IF, KF, sF, AF) {
      FF.save(), FF.translate(IF, KF), FF.scale(sF, sF), FF.fillStyle = AF, FF.fill(cF), FF.restore()
    }
    var yF = IF(38825),
      lF = IF(38837);
    const HF = Object.create(null),
      OF = Object.create(null),
      UF = {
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
      hF = {
        text: FF => `bolder ${FF}px 'Jetbrains Mono'`
      },
      mF = 41;

    function nF(FF, cF) {
      return FF.flatMap((FF => {
        var IF;
        if ("object" === typeof FF && "chatTag" in FF) return [FF];
        if (NF(FF)) return [FF];
        if ((0, AF.Hb)(FF)) return [{
          str: ""
        }];
        if ((0, AF.Db)(FF)) {
          const IF = (0, aF.d)(FF.action);
          if (IF) {
            var uF;
            const KF = FF.style;
            return [{
              icon: (0, aF.f)(IF),
              style: {
                fontSize: null !== (uF = null === KF || void 0 === KF ? void 0 : KF.fontSize) && void 0 !== uF ? uF : `${cF}px`,
                opacity: null === KF || void 0 === KF ? void 0 : KF.opacity
              }
            }]
          }
          const KF = (0, CF.r)(FF.action, xF.c.get("isTouchScreen")),
            sF = (0, CF.p)(FF.action);
          null === KF && null === sF && console.warn(`No key binding found for action: ${FF.action}`), FF = {
            str: null !== KF && void 0 !== KF ? KF : (0, CF.l)(sF),
            style: FF.style
          }
        }
        let iF;
        return iF = "string" !== typeof FF && "str" in FF ? FF : {
            str: FF
          }, null !== (IF = iF.style) && void 0 !== IF && IF.fontSize ? iF.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : iF.style ? iF.style.fontSize = `${cF}px` : iF.style = {
            fontSize: `${cF}px`
          },
          function(FF) {
            if ("object" !== typeof FF.str || !("translationKey" in FF.str)) return [FF];
            const cF = sF.h.get().getCurrentLanguageCode(),
              IF = (0, KF.q)(FF.str.params, eF.c.shown),
              AF = (0, KF.w)(cF, FF.str.translationKey, IF);
            if (AF.every((FF => "string" === typeof FF))) return [FF];
            return AF.map((cF => "string" === typeof cF ? {
              str: cF,
              style: FF.style
            } : {
              icon: cF.icon,
              style: {
                fontSize: FF.style.fontSize,
                opacity: FF.style.opacity
              }
            }))
          }(iF)
      }))
    }

    function ZF(FF) {
      const cF = Object.keys(FF).length;
      return {
        width: UF.EFFECT_ICON_SIZE * cF,
        height: cF > 0 ? UF.EFFECT_ICON_SIZE : 0
      }
    }

    function jF(FF) {
      return FF && void 0 !== FF.str
    }

    function NF(FF) {
      return FF && "object" === typeof FF && "icon" in FF && !("mainRGB" in FF)
    }

    function wF(FF) {
      return FF && "object" === typeof FF && "mainRGB" in FF
    }

    function EF(FF) {
      var cF, IF;
      const KF = null !== (cF = jF(FF) ? null === (IF = FF.style) || void 0 === IF ? void 0 : IF.fontSize : void 0) && void 0 !== cF ? cF : `${UF.DEFAULT_FONT_SIZE}px`;
      return hF.text(Number(KF.replace("px", "")))
    }

    function gF(FF) {
      var cF;
      const IF = null !== (cF = Object.hasOwn(lF.c, FF) ? lF.c[FF] : null) && void 0 !== cF ? cF : (0, bF.e)(FF, (0, bF.j)(FF));
      return IF || console.warn(`Unknown rank icon "${FF}" \u2014 not in the bundled Font Awesome subset.`), IF
    }

    function WF(FF) {
      return wF(FF) ? "" : vF(FF)
    }

    function vF(FF) {
      if (!jF(FF)) return "";
      if ("string" === typeof FF.str) return FF.str;
      if ("translationKey" in FF.str) {
        const cF = sF.h.get().getCurrentLanguageCode(),
          IF = (0, KF.q)(FF.str.params, eF.c.shown);
        return (0, KF.x)(cF, FF.str.translationKey, IF)
      }
      return "entityName" in FF.str ? (0, MF.g)(FF.str.entityName, eF.c.shown) : ""
    }

    function Fc(FF, cF) {
      if ((0, fF.y)(FF) || 0 === FF.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let IF = 0;
      for (const uF of FF) {
        const FF = Gc(uF);
        IF = Math.max(IF, FF)
      }
      const KF = IF + UF.VERTICAL_PADDING,
        sF = [];
      let AF = 0;
      AF += Kc(void 0, FF[0]);
      for (let uF = 0; uF < FF.length; uF++) {
        const IF = FF[uF],
          KF = {
            x: AF,
            width: 0
          };
        AF += cc(IF, cF), AF += Kc(IF, FF[uF + 1]), KF.width = AF - KF.x, sF.push(KF)
      }
      return {
        width: AF,
        height: KF,
        sizeCache: sF
      }
    }

    function cc(FF, cF) {
      if (NF(FF)) return Gc(FF);
      if (wF(FF)) return FF.icon === uF.r ? iF.e + UF.HORIZONTAL_PADDING : function(FF) {
        const cF = gF(FF);
        if (!cF) return mF;
        const [IF, KF] = cF.icon;
        return mF * (IF / KF)
      }(FF.icon) + UF.HORIZONTAL_PADDING;
      const IF = EF(FF);
      return function(FF, cF, IF) {
        return IF.font = cF, IF.measureText(FF).width
      }(vF(FF), IF, cF)
    }

    function Ic(FF) {
      return jF(FF) || NF(FF)
    }

    function Kc(FF, cF) {
      const IF = Ic(FF),
        KF = Ic(cF);
      return void 0 === FF && !KF || !IF && void 0 === cF ? 0 : IF !== KF ? .5 * UF.HORIZONTAL_PADDING : 0
    }
    let sc;

    function Ac() {
      return sc ??= document.createElement("canvas").getContext("2d"), sc
    }
    const uc = () => 0;

    function ic(FF, cF, IF, KF, sF) {
      let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : uc;
      cF += Kc(void 0, FF[0]);
      for (let uF = 0; uF < FF.length; uF++) {
        const iF = FF[uF],
          bF = bc(iF, cF, IF, KF, sF, void 0, AF);
        cF += 0 === bF ? 0 : bF + Kc(iF, FF[uF + 1])
      }
    }

    function bc(FF, cF, IF, KF, sF, bF) {
      var QF;
      let YF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : uc;
      if (NF(FF)) {
        const KF = Gc(FF);
        return function(FF, cF, IF, KF, sF) {
          var uF;
          let iF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : uc;
          const bF = (0, kF.l)(sF);
          IF += UF.VERTICAL_PADDING / 2;
          const QF = iF(),
            YF = (0, aF.k)(FF.icon),
            zF = (0, yF.g)(FF.icon);
          if (zF) {
            var BF;
            const sF = null !== (BF = (0, AF.kc)(FF.style)) && void 0 !== BF ? BF : "white";
            return void
            function(FF, cF, IF, KF, sF, AF, uF) {
              let {
                width: iF,
                height: bF,
                path: oF
              } = cF;
              const rF = sF / Math.max(iF, bF);
              dF(FF, new Path2D(oF), IF + (sF - iF * rF) / 2, KF + (sF - bF * rF) / 2, rF, AF, "black", uF)
            }(bF, zF, cF, IF, KF, sF, UF.TEXT_SHADOW_WIDTH)
          }
          const JF = FF => {
            if (QF === iF())
              if (bF.imageSmoothingEnabled = YF, YF && FF.width > FF.height) {
                const sF = KF * FF.height / FF.width;
                bF.drawImage(FF, cF, IF + (KF - sF) / 2, KF, sF)
              } else bF.drawImage(FF, cF, IF, KF, KF)
          };
          if (OF[FF.icon]) return void JF(OF[FF.icon]);
          if (HF[FF.icon]) {
            const cF = HF[FF.icon];
            if (cF.complete) return void JF(cF)
          }
          const SF = (0, qF.j)(FF.icon, KF);
          if (SF) return void JF(SF);
          const VF = function(FF) {
              const cF = (0, aF.h)(FF);
              if (null !== cF) return {
                url: cF,
                type: "padGlyph"
              };
              if (oF.d.includes(FF)) return {
                url: LF.b.getTexture(FF, DF.f.ICON).url,
                type: "ingameIcon"
              };
              {
                var IF;
                const cF = null === (IF = GF.l.itemsClient[FF]) || void 0 === IF ? void 0 : IF.type;
                return rc.includes(cF) ? (console.error(new Error(`Invalid icon type ${cF} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, PF.c)(cF) ? {
                  url: "",
                  type: cF
                } : "GrayscaleArmour" === cF || rF.e[FF] ? {
                  url: (0, TF.d)(FF),
                  type: cF,
                  tint: (0, rF.g)(FF)
                } : {
                  url: (0, TF.d)(FF),
                  type: cF
                }
              }
            }(FF.icon),
            RF = VF.tint;
          let pF = VF.url;
          if ((0, PF.c)(null === (uF = GF.l.itemsClient[FF.icon]) || void 0 === uF ? void 0 : uF.type)) {
            const cF = FF.icon;
            if (!GF.l.itemsClient[cF].itemTexture) return void(0, qF.g)(cF, KF).then((FF => {
              JF(FF), (0, tF.l)(sF)
            }), (() => {}));
            pF = (0, TF.d)(cF)
          }
          if (!pF) return;
          const fF = new Image;
          YF && (fF.crossOrigin = "anonymous");
          if (fF.src = pF, RF) return void(fF.onload = () => {
            const cF = function(FF, cF) {
              let [IF, KF, sF] = cF;
              const AF = document.createElement("canvas");
              AF.width = FF.naturalWidth, AF.height = FF.naturalHeight;
              const uF = AF.getContext("2d", {
                willReadFrequently: !0
              });
              return uF.drawImage(FF, 0, 0), uF.globalCompositeOperation = "multiply", uF.fillStyle = `rgb(${IF}, ${KF}, ${sF})`, uF.fillRect(0, 0, AF.width, AF.height), uF.globalCompositeOperation = "destination-in", uF.drawImage(FF, 0, 0), AF
            }(fF, RF);
            OF[FF.icon] = cF, JF(cF), (0, tF.l)(sF)
          });
          HF[FF.icon] = fF, fF.onload = () => {
            JF(fF), (0, tF.l)(sF)
          }
        }(FF, cF, IF, KF, sF, YF), KF
      }
      const zF = (0, kF.l)(sF);
      if (wF(FF)) {
        const sF = null !== bF && void 0 !== bF ? bF : cc(FF, zF);
        return function(FF, cF, IF, KF, sF, AF) {
          var bF, oF;
          if (FF.icon === uF.r) {
            const FF = AF;
            return void(0, iF.i)(FF, cF, IF, KF, sF, ((cF, IF, KF, sF, AF, uF) => {
              dF(FF, cF, IF, KF, sF, AF, uF, UF.TEXT_SHADOW_WIDTH)
            }))
          }
          AF.fillStyle = FF.mainRGB, AF.fillRect(cF, IF, KF, sF);
          const rF = gF(FF.icon);
          if (!rF) return;
          const GF = (null === (bF = FF.nameTag) || void 0 === bF ? void 0 : bF.iconRGB) || "white",
            kF = (null === (oF = FF.nameTag) || void 0 === oF ? void 0 : oF.iconShadowRGB) || "black",
            [QF, YF, , , zF] = rF.icon,
            BF = "string" === typeof zF ? zF : zF.join(" "),
            JF = mF / YF,
            SF = cF + (KF - QF * JF) / 2,
            VF = IF + (sF - mF) / 2,
            tF = AF;
          dF(tF, new Path2D(BF), SF, VF, JF, GF, kF, UF.TEXT_SHADOW_WIDTH)
        }(FF, cF, IF, sF, KF, zF), sF
      }
      const BF = vF(FF);
      if (0 === BF.length) return 0;
      const JF = EF(FF);
      zF.font = JF;
      const SF = null !== bF && void 0 !== bF ? bF : cc(FF, zF),
        VF = jF(FF) && null !== (QF = (0, AF.kc)(FF.style)) && void 0 !== QF ? QF : "white";
      let RF = IF + KF;
      return RF -= UF.VERTICAL_PADDING, RF += jF(FF) ? 5 : 0,
        function(FF, cF, IF, KF, sF, AF, uF) {
          let iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : UF.TEXT_SHADOW_WIDTH;
          for (const bF of [-1, 1])
            for (const sF of [-1, 1]) oc(uF, FF, cF + iF * bF, IF + iF * sF, KF, AF);
          oc(uF, FF, cF, IF, KF, sF)
        }(BF, cF, RF, JF, VF, "black", zF), SF
    }

    function oc(FF, cF, IF, KF, sF, AF) {
      FF.font = sF, FF.fillStyle = AF, FF.fillText(cF, IF, KF)
    }
    const rc = ["Gun"];

    function Gc(FF) {
      if (jF(FF) || NF(FF)) {
        var cF, IF;
        const KF = null !== (cF = null === (IF = FF.style) || void 0 === IF ? void 0 : IF.fontSize) && void 0 !== cF ? cF : `${UF.DEFAULT_FONT_SIZE}px`;
        return Number(KF.replace("px", "")) || UF.DEFAULT_FONT_SIZE
      }
      return UF.DEFAULT_FONT_SIZE
    }

    function kc(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const uF = FF.UG.vN(),
        iF = (0, tF.g)(FF, `${IF}Tex`, KF, sF, {
          mipped: QF.j.nearestLinearMipLinear,
          unmipped: QF.j.nearestLinearMipNearest
        }),
        bF = (0, YF.r)(FF.UG, IF, (0, zF.h)({
          width: 1,
          height: 1
        }));
      bF.metadata = new FF.UG.GB, bF.metadata[BF.D] = !0, bF.billboardMode = JF.e.BILLBOARDMODE_ALL, bF.renderingGroupId = SF.d;
      const oF = FF.dD.add([0, 0, 0], 1, 1, bF, [0, 0, 0]);
      let rF;
      FF.dD.XE(oF, FF.dD.names.qD, {
        qY: cF
      });
      const {
        mirror: GF
      } = (0, RF.e)({
        name: `${IF}Mat`,
        bB: uF,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, tF.k)(iF)
        },
        features: cF => {
          (0, tF.c)(cF, "planes"), rF = (0, pF.c)(cF, FF.UG, AF ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return bF.material = GF, AF ? FF.dD.YsF(oF).QrF = !1 : (0, VF.f)(bF), bF.Iw.add((() => {
        GF.dispose(!1, !0)
      })), {
        planeEId: oF,
        plane: bF,
        texture: iF,
        lightState: rF
      }
    }

    function Qc(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sF = (0, SF.o)(cF, IF, KF);
      return FF.renderingGroupId = sF ? SF.d : SF.i, sF
    }
  },
  41724: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF,
      g: () => uF,
      k: () => bF,
      l: () => iF
    });
    var KF = IF(40261),
      sF = IF(40239),
      AF = IF(41728);

    function uF(FF, cF, IF, sF, AF) {
      const uF = function(FF) {
          return !FF.UG.engine.needPOTTextures
        }(FF),
        iF = uF ? AF.mipped : AF.unmipped;
      return (0, KF.p)(FF.UG.vN(), cF, {
        width: IF,
        height: sF,
        mipmaps: uF,
        samplingMode: iF,
        hasAlpha: !0
      })
    }

    function iF(FF) {
      (0, KF.V)(FF, !0, !FF.sampler.noMipmap)
    }

    function bF(FF) {
      return {
        diffuseTexture: FF,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: sF.r.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: sF.e.premultiplied,
        forceDepthWrite: !0
      }
    }

    function oF(FF, cF) {
      FF.diffuseTexture.sampler.noMipmap || (0, sF.v)(FF, AF.f, {
        lodBias: AF.c[cF]
      })
    }
  },
  41787: (FF, cF, IF) => {
    function KF(FF, cF) {
      return "object" === typeof FF && null !== FF ? Object.assign(FF, {
        startStep: cF
      }) : FF
    }

    function sF(FF) {
      return "object" === typeof FF && null !== FF && "startStep" in FF ? FF.startStep : null
    }
    IF.d(cF, {
      b: () => sF,
      c: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);