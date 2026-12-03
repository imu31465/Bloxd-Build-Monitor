export const id = 305;
export const ids = [305];
export const modules = {
  42022: (II, RI, sI) => {
    var WI = {
      "./cape_cow_cream.png": 30197,
      "./cape_cow_normal.png": 30203,
      "./cape_creator_level1.png": 30211,
      "./cape_creator_level2.png": 30220,
      "./cape_creator_level3.png": 30224,
      "./cape_none.png": 30232,
      "./cape_pig.png": 30241,
      "./cape_sheep.png": 30247,
      "./cape_super.png": 30253,
      "./cape_super_inverted.png": 30256,
      "./cape_youtuber.png": 30263
    };

    function QI(II) {
      var RI = TI(II);
      return sI(RI)
    }

    function TI(II) {
      if (!sI.o(WI, II)) {
        var RI = new Error("Cannot find module '" + II + "'");
        throw RI.code = "MODULE_NOT_FOUND", RI
      }
      return WI[II]
    }
    QI.keys = function() {
      return Object.keys(WI)
    }, QI.resolve = TI, II.exports = QI, QI.id = 42022
  },
  42382: (II, RI, sI) => {
    function WI(II) {
      return void 0 === II ? void 0 : [II[0], II[1], II[2]]
    }

    function QI(II) {
      const RI = II.particles;
      return {
        opts: {
          texture: RI.texture,
          capacity: RI.capacity,
          minLifeTime: RI.minLifeTime,
          maxLifeTime: RI.maxLifeTime,
          minSize: RI.minSize,
          maxSize: RI.maxSize,
          minEmitPower: RI.minEmitPower,
          maxEmitPower: RI.maxEmitPower,
          emitRate: RI.emitRate,
          gravity: WI(RI.gravity),
          dir1: WI(RI.dir1),
          dir2: WI(RI.dir2),
          colorGradients: RI.colorGradients,
          blendMode: RI.blendMode
        },
        half: [RI.width / 2, RI.height / 2, RI.depth / 2]
      }
    }
    sI.d(RI, {
      d: () => QI
    })
  },
  42380: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      h: () => WI
    });
    const WI = 130,
      QI = {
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
  42349: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      g: () => OI,
      i: () => MI,
      m: () => eI
    });
    var WI = sI(252);
    const QI = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      TI = "PetRoot";
    let eI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gI = QI;
    new Map, new Map;

    function MI(II) {
      var RI;
      return null !== (RI = (0, WI.c)(eI, II)) && void 0 !== RI ? RI : null
    }

    function OI(II) {
      var RI;
      return null !== (RI = (0, WI.c)(gI, II)) && void 0 !== RI ? RI : null
    }
  },
  42373: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      h: () => OI,
      j: () => MI,
      l: () => AI
    });
    var WI = sI(252),
      QI = sI(3506),
      TI = sI(42380);
    const eI = ["hat", "head"];
    class gI {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.qX = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(II) {
        var RI;
        const {
          feet: sI,
          heading: WI,
          tuning: QI
        } = II, TI = Math.min(Math.max(II.dt, 0), .1), {
          pose: eI,
          qX: gI,
          target: OI
        } = this;
        if (this.started && TI > 0) {
          const II = Math.hypot(sI[0] - this.lastFeet[0], sI[1] - this.lastFeet[1], sI[2] - this.lastFeet[2]);
          this.speed += (II / TI - this.speed) * Math.min(TI / .15, 1)
        }
        this.lastFeet[0] = sI[0], this.lastFeet[1] = sI[1], this.lastFeet[2] = sI[2], this.stillS = this.speed > .3 ? 0 : this.stillS + TI;
        const lI = this.stillS >= .6 ? "perched" : "flying";
        "flying" === lI && "perched" === eI.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += TI, eI.mode = lI;
        const cI = Math.sin(WI),
          zI = Math.cos(WI);
        "perched" === lI ? (AI(OI, sI, QI.perchOffset, cI, zI), OI[1] += II.headTopY - sI[1]) : (AI(OI, sI, QI.followOffset, cI, zI), OI[1] += MI(QI, II.timeS));
        const {
          pos: JI
        } = eI, qI = Math.hypot(OI[0] - JI[0], OI[1] - JI[1], OI[2] - JI[2]);
        if (!this.started || qI > 8 || "perched" === lI && (this.perchLocked || qI < .05)) this.perchLocked = this.started && "perched" === lI, JI[0] = OI[0], JI[1] = OI[1], JI[2] = OI[2], gI[0] = gI[1] = gI[2] = 0;
        else {
          const II = QI.followStiffness;
          for (let RI = 0; RI < 3; RI++) gI[RI] += (II * II * (OI[RI] - JI[RI]) - 2 * II * gI[RI]) * TI, JI[RI] += gI[RI] * TI
        }
        const XI = WI + QI.yawOffset;
        var wI;
        return this.started ? eI.yaw += ((wI = XI - eI.yaw) - 2 * Math.PI * Math.round(wI / (2 * Math.PI))) * Math.min(8 * TI, 1) : eI.yaw = XI, this.started = !0, eI.seated = "perched" === lI && this.perchLocked, eI.clip = null === (RI = QI.clips) || void 0 === RI ? void 0 : RI[this.ZI(lI)], eI
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      ZI(II) {
        return "perched" === II ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function MI(II, RI) {
      return II.bobAmplitude * Math.sin(2 * Math.PI * II.bobHz * RI)
    }

    function OI(II, RI) {
      let sI = TI.h;
      for (const gI of eI) {
        const eI = II[gI];
        if (void 0 === eI) continue;
        const MI = (0, WI.c)(TI.e[gI], eI);
        void 0 !== MI && MI > sI && !lI((0, WI.c)(QI.f[gI], eI), RI) && (sI = MI)
      }
      return (sI - TI.h) / 64
    }

    function lI(II, RI) {
      var sI;
      const WI = null !== (sI = null === II || void 0 === II ? void 0 : II.attachments) && void 0 !== sI ? sI : [];
      return WI.length > 0 && WI.every((II => {
        var sI, WI;
        return null !== (sI = null === (WI = II.hideOnArmourPartsEquip) || void 0 === WI ? void 0 : WI.some(RI)) && void 0 !== sI && sI
      }))
    }

    function AI(II, RI, sI, WI, QI) {
      const [TI, eI, gI] = sI;
      II[0] = RI[0] + TI * QI + gI * WI, II[1] = RI[1] + eI, II[2] = RI[2] - TI * WI + gI * QI
    }
  },
  42093: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(437),
      QI = sI.n(WI);
    const TI = [0, 0, 0];

    function eI(II, RI, sI, WI, eI, gI) {
      const MI = WI ? II.cameraRotationOffset : QI().ZERO;
      QI().set(TI, eI[0], eI[1], 0), QI().QX(TI, TI, QI().ZERO, II.XA + II.OX[2] + MI[2]), QI().sX(TI, TI, QI().ZERO, sI + II.OX[0] + MI[0]), QI().WX(TI, TI, QI().ZERO, RI + II.OX[1] + MI[1]), QI().add(gI, gI, TI)
    }
  },
  42358: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(40238),
      QI = sI(41040);

    function TI(II, RI) {
      var sI;
      II.blendMode = RI.blendMode, II.minLifeTime = RI.minLifeTime, II.maxLifeTime = RI.maxLifeTime, II.minSize = RI.minSize, II.maxSize = RI.maxSize, II.minEmitPower = RI.minEmitPower, II.maxEmitPower = RI.maxEmitPower;
      const TI = null !== (sI = RI.gravity) && void 0 !== sI ? sI : [0, 0, 0];
      II.gravity = new WI.VJ(TI[0], TI[1], TI[2]);
      for (const WI of RI.colorGradients) II.addColorGradient(WI.timeFraction, (0, QI.k)(WI.minColor), WI.maxColor ? (0, QI.k)(WI.maxColor) : void 0)
    }
  },
  41954: (II, RI, sI) => {
    sI.d(RI, {
      e: () => bI,
      f: () => HI,
      g: () => SI,
      j: () => vI,
      m: () => KI,
      q: () => kI
    });
    var WI = sI(406),
      QI = sI(41973),
      TI = sI(4486),
      eI = sI(4493),
      gI = sI(41960),
      MI = sI(41966),
      OI = sI(30),
      lI = sI(133),
      AI = sI(4649),
      cI = sI(117),
      zI = sI(155),
      JI = sI(43),
      qI = sI(389),
      XI = sI(5513),
      wI = sI(145);
    const EI = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function kI(II) {
      var RI;
      const sI = null !== (RI = lI.currentUrl.getSearchParam(II)) && void 0 !== RI ? RI : JI.j.getItem(II);
      return null === sI || void 0 === sI || "" === sI ? null : "0" !== sI && "false" !== sI && !1 !== sI && 0 !== sI
    }
    async function bI(II, RI) {
      (0, TI.y)(null);
      const sI = (0, eI.p)((0, eI.m)(RI.useWebGpu, !0));
      (0, cI.setWebGpuRequested)("lite" === sI.requested && (0, cI.getWebGpuSupported)());
      const gI = (0, eI.i)(sI.source);
      null !== gI && console.info(`Renderer: ${sI.requested} from ${gI}`), null !== sI.fallbackReason && console.warn(`Renderer: ${sI.fallbackReason}`);
      let lI = sI.fallbackReason;
      if ("webgl2" !== sI.choice) {
        const gI = await async function(II, RI, sI, eI) {
          const gI = await (0, cI.probeWebGpuAdapter)();
          if ("usable" !== gI) return (0, cI.setWebGpuFallbackReason)(gI), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (sI && !0 !== JI.j.getItem(WI.Dc)) {
            if (!0 === JI.j.getItem(wI.S)) return (0, cI.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), wI.g;
            if (!RI.packForcesWebGpu && !0 === JI.j.getItem(wI.M)) return (0, cI.setWebGpuFallbackReason)(wI.c), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), wI.d;
            if (await (0, qI.o)(), (0, qI.d)()) return (0, cI.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), qI.b
          }
          let lI = "load_failed";
          try {
            const {
              create: sI
            } = await (0, TI.o)(eI).load();
            lI = "start_failed";
            const WI = OI.b.antiAliasingOnWebGpuAdapter((0, zI.j)()),
              QI = (0, MI.i)(II),
              gI = (0, MI.e)(QI, {
                size: II => (0, AI.j)(QI, II)
              });
            return await sI(II, {
              xY: WI,
              sceneDepth: RI.sceneDepth,
              sunShadow: RI.sunShadow,
              bufferSize: gI
            })
          } catch (XI) {
            const II = (0, QI.c)(XI);
            (0, cI.setWebGpuFallbackReason)(II ? EI[II] : lI);
            const RI = null === XI || void 0 === XI ? void 0 : XI.fallbackReason;
            return "string" === typeof RI ? (console.warn(`Lite could not start, falling back to WebGL: ${String(XI)}`), RI) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", XI), "it failed to start (see the console)")
          }
        }(II, RI, "setting" === sI.source, sI.choice);
        if ("lite" === sI.choice && JI.j.setItem(wI.D, "string" === typeof gI), "string" !== typeof gI) return OI.b.followGameGpu((0, zI.j)(), gI.sampleCount > 1), (0, cI.setWebGpuFallbackReason)("none"), (0, eI.q)(sI), (0, TI.y)(gI), {
          lite: gI
        };
        lI = (0, eI.e)(sI.choice, [gI]), II.replaceWith(II.cloneNode(!1))
      } else "lite" === sI.requested ? (0, cI.setWebGpuFallbackReason)("load_failed") : "default" === sI.source && RI.webGpuDefaultOffReason ? (0, cI.setWebGpuFallbackReason)(RI.webGpuDefaultOffReason) : (0, cI.setWebGpuFallbackReason)("not_requested");
      return (0, eI.q)({
        ...sI,
        choice: "webgl2",
        fallbackReason: lI
      }), OI.b.followGameGpu(null), {
        lite: null
      }
    }

    function xI() {
      return Promise.all([sI.e(316), sI.e(317), sI.e(314), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(326), sI.e(341), sI.e(325), sI.e(319), sI.e(320), sI.e(303), sI.e(0)]).then((() => sI(56450)))
    }
    async function SI() {
      return (await xI()).createSceneParticleSystem
    }
    async function HI() {
      Promise.all([sI.e(316), sI.e(657)]).then((() => sI(56530))).then((II => {
        II.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [II, RI] = await Promise.all([xI(), Promise.all([sI.e(316), sI.e(317), sI.e(314), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(326), sI.e(341), sI.e(325), sI.e(319), sI.e(320), sI.e(303), sI.e(0)]).then((() => sI(56541))), Promise.all([sI.e(316), sI.e(317), sI.e(314), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(326), sI.e(341), sI.e(325), sI.e(319), sI.e(320), sI.e(303), sI.e(0)]).then((() => sI(44734)))]);
      return (0, gI.e)(RI.SkyMaterial), II.default
    }

    function pI(II) {
      return "lite" === (0, eI.p)((0, eI.m)(II, !1)).choice && (0, cI.getWebGpuSupported)() && !JI.j.getItem(wI.D)
    }

    function vI(II) {
      pI(II) || HI().catch((II => {
        console.warn("Failed to prefetch noa's Babylon backend.", II)
      }))
    }

    function KI(II) {
      (0, XI.g)((() => {
        pI(II) ? (0, TI.l)().load().catch((II => {
          console.warn("Failed to prefetch the Lite renderer.", II)
        })) : vI(II)
      }))
    }
  },
  41966: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      i: () => eI
    });
    var WI = sI(30),
      QI = sI(36521),
      TI = sI(4649);

    function eI(II) {
      var RI;
      return null !== (RI = II.parentElement) && void 0 !== RI ? RI : II
    }

    function gI(II, RI) {
      if (II.clientWidth <= 0 || II.clientHeight <= 0 || QI.d.isHeld()) return null;
      const sI = (0, TI.l)(),
        [eI, gI] = RI.size(sI);
      return (0, TI.q)(eI, gI, sI, WI.b.get("clientEscMenuOptions").pixelScale)
    }
  },
  42109: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      f: () => QI
    });
    const WI = 2.2;

    function QI(II) {
      let RI = 0;
      return II > 5 && (RI = .12 * Math.min(II - 5, 15), II > 20 && (RI += .01 * (II - 20))), 1.4 + RI
    }
  },
  42091: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      c: () => MI,
      f: () => eI,
      j: () => XI,
      n: () => JI,
      o: () => OI,
      s: () => AI,
      v: () => lI,
      z: () => qI
    });
    var WI = sI(40238),
      QI = sI(40521),
      TI = sI(42093);
    const eI = 0,
      gI = 1,
      MI = 18;

    function OI(II) {
      return !1 !== II && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function lI(II, RI) {
      return null !== II && void 0 !== II ? II : RI
    }

    function AI(II, RI, sI) {
      return RI && !sI ? Math.max(1, II / MI) : 1
    }
    const cI = new WeakMap,
      zI = [0, 0, 0];

    function JI(II) {
      const RI = II.camera,
        sI = Math.min(RI.SII, RI.ZII),
        WI = 0 !== sI ? RI.DII() : II.zK.bII(RI.EII).BII,
        QI = sI * II.bloxd.fII(II.pU),
        eI = RI.PII();
      for (let TI = 0; TI < 3; TI++) zI[TI] = WI[TI] - eI[TI] * QI;
      return (0, TI.c)(RI, RI.heading, RI.pitch, 0 !== sI, II.dA.TRI().eRI, zI), zI
    }

    function qI(II, RI, sI, QI) {
      const TI = II.zK.MQI(sI),
        eI = TI.offset;
      eI[0] = eI[1] = eI[2] = 0;
      const gI = II.zK.MQI(RI);
      if (QI || !gI || !TI.mesh.isEnabled() || !TI.mesh.isVisible) return 1;
      const MI = II.zK.bII(sI).BII,
        OI = JI(II),
        lI = II.camera.PII(),
        AI = OI[0] - MI[0],
        zI = OI[1] - MI[1],
        qI = OI[2] - MI[2];
      if (-(lI[0] * AI + lI[1] * zI + lI[2] * qI) <= 0 || Math.hypot(AI, zI, qI) < .1) return 1;
      const XI = II.dA.rU().getFrameId();
      let wI = cI.get(gI);
      if (wI || (wI = {
          frame: -1,
          minimum: new WI.VJ,
          maximum: new WI.VJ,
          valid: !1
        }, cI.set(gI, wI)), wI.frame !== XI)
        if (wI.frame = XI, gI.STI) wI.valid = II.dA.hU.getObjectBounds(gI.sG, wI.minimum, wI.maximum);
        else {
          wI.minimum.qsI(1 / 0), wI.maximum.qsI(-1 / 0), wI.valid = !1;
          const II = [gI.mesh, ...gI.mesh.getChildMeshes(!1)];
          for (const RI of II) {
            if (!("getTotalVertices" in RI) || !RI.isEnabled() || !RI.isVisible || !RI.getTotalVertices()) continue;
            RI.computeWorldMatrix();
            const II = RI.kN().boundingBox;
            wI.minimum.minimizeInPlace(II.minimumWorld), wI.maximum.maximizeInPlace(II.maximumWorld), wI.valid = !0
          }
        } if (!wI.valid) return 1;
      const EI = function(II, RI, sI, WI, QI) {
        const TI = RI[0] - II[0],
          eI = RI[1] - II[1],
          gI = RI[2] - II[2],
          MI = Math.hypot(TI, eI, gI),
          OI = -(QI[0] * TI + QI[1] * eI + QI[2] * gI);
        if (MI < .1 || OI <= 0) return 0;
        const lI = (Math.abs(QI[0]) * (WI.x - sI.x) + Math.abs(QI[1]) * (WI.y - sI.y) + Math.abs(QI[2]) * (WI.z - sI.z)) / 2,
          AI = -(QI[0] * ((sI.x + WI.x) / 2 - II[0]) + QI[1] * ((sI.y + WI.y) / 2 - II[1]) + QI[2] * ((sI.z + WI.z) / 2 - II[2]));
        return Math.max(0, Math.min((AI + lI + .01) / OI, 2 * lI / OI, 1 - .1 / OI))
      }(MI, OI, wI.minimum, wI.maximum, II.camera.PII());
      for (let WI = 0; WI < 3; WI++) eI[WI] = (OI[WI] - MI[WI]) * EI;
      return 1 - EI
    }

    function XI(II, RI) {
      const {
        mesh: sI,
        offset: WI
      } = II.zK.MQI(RI), TI = II.zK.bII(RI).BII, eI = TI[0] + WI[0], gI = TI[1] + WI[1], MI = TI[2] + WI[2];
      (0, QI.n)(sI, eI, gI, MI)
    }
  },
  42014: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI
    });
    var WI = sI(40371),
      QI = sI(40483),
      TI = sI(40465),
      eI = sI(40394),
      gI = sI(40378);

    function MI(II) {
      return `\n\t\t\t\t${(0,gI.x)(II,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, gI.E)(II, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, gI.E)(II, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, gI.l)(II, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function OI(II, RI) {
      let sI = (0, gI.Fb)(II, "skele" + (RI - 1));
      for (let QI = RI - 2; QI >= 0; QI--) sI = (0, gI.sb)(II, `boneIdx == ${QI}`, (0, gI.Fb)(II, `skele${QI}`), sI);
      const WI = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,gI.E)(II,"int","boneIdx",(0,gI.zb)(II,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,gI.E)(II,"vec3","bone",sI)}\n\t\t\t\t${(0,gI.E)(II,"vec2","pivot",(0,gI.l)(II,"vec2","0.0",`${(0,gI.Lb)(II,"position")}.z`))}\n\t\t\t\t${(0,gI.bb)(II)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${WI}));`:`positionUpdated.yz += ${WI};`}\n\t\t`
    }

    function lI(II) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,gI.l)(II,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const AI = {
        x: 0,
        y: 0,
        z: 0,
        eA(II, RI) {
          return this.x = II[RI], this.y = II[RI + 1], this.z = II[RI + 2], this
        }
      },
      cI = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (II, RI) => ({
          ...(0, WI.e)("CAPE"),
          BLOXD_CAPE_BONES: `${II}`,
          BLOXD_CAPE_MAX_Y: (0, QI.vb)(RI)
        }),
        getUniforms(II) {
          return (0, TI.d)(function(II) {
            const RI = [];
            for (let sI = 0; sI < II; sI++) RI.push({
              name: `skele${sI}`,
              type: "highp vec3"
            });
            return RI
          }(this.skeleLen), "vertex", II)
        },
        bind(II) {
          for (let RI = 0; RI < this.skeleLen; RI++) II.updateVector3(`skele${RI}`, AI.eA(this.skele, 3 * RI))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(II, RI) {
          return "vertex" !== II ? null : {
            CUSTOM_VERTEX_DEFINITIONS: MI(RI),
            CUSTOM_VERTEX_UPDATE_POSITION: OI(RI, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: lI(RI)
          }
        }
      };
    (0, eI.l)(cI)
  },
  41921: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => AI
    });
    var WI = sI(40371),
      QI = sI(40465),
      TI = sI(40378),
      eI = sI(40394);
    const gI = "bloxdTextLodBias",
      MI = [{
        name: gI,
        type: "float"
      }],
      OI = "bloxdTextSample",
      lI = {
        planes: -.5,
        boards: -.5
      },
      AI = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, WI.e)("TEXT_SAMPLER"),
        getUniforms: II => (0, QI.d)(MI, "fragment", II),
        bind(II) {
          II.updateFloat(gI, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(II, RI) {
          if ("fragment" !== II) return null;
          const sI = (0, TI.L)(RI, `vec4 ${OI}(sampler2D s, vec2 uv, float bias)`, `fn ${OI}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            WI = (0, TI.L)(RI, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            QI = `${(0,TI.W)(RI,"vDiffuseUV")} + uvOffset`,
            eI = (0, TI.L)(RI, `${OI}(diffuseSampler, ${QI}, ${(0,TI.Fb)(RI,gI)})`, `${OI}(diffuseSampler, diffuseSamplerSampler, ${QI}, ${(0,TI.Fb)(RI,gI)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${sI} {\n\t\t\t\t\t${(0,TI.E)(RI,"vec4","texel",WI)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,TI.l)(RI,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,TI.l)(RI,"vec3","0.0")}, ${(0,TI.l)(RI,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, TI.G)(RI)]: `baseColor = ${eI};`
          }
        }
      };
    (0, eI.l)(AI)
  },
  41960: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI,
      e: () => gI,
      f: () => MI
    });
    var WI = sI(40513),
      QI = sI(40412);
    const TI = new Set;
    let eI = null;

    function gI(II) {
      eI = II
    }

    function MI(II) {
      if (!eI) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new eI("sky", II)
    }

    function OI(II, RI, sI) {
      if (!(0, WI.f)(II)) return void II.material.forceCompilation(II, RI);
      const eI = () => {
        if (II.rC()) return void TI.delete(II);
        const WI = (0, QI.Y)(II.material);
        if (![null === WI || void 0 === WI ? void 0 : WI.diffuseTexture, null === WI || void 0 === WI ? void 0 : WI.opacityTexture, null === WI || void 0 === WI ? void 0 : WI.emissiveTexture, null === WI || void 0 === WI ? void 0 : WI.reflectionTexture].every((II => !II || sI.prepareTexture(II)))) return TI.add(II), void setTimeout(eI, 16);
        TI.delete(II), RI()
      };
      eI()
    }
  },
  42084: (II, RI, sI) => {
    sI.d(RI, {
      d: () => tI,
      g: () => IR,
      k: () => GI,
      o: () => cR,
      s: () => MR,
      w: () => gR,
      x: () => UI,
      B: () => yI,
      D: () => uI,
      F: () => TR,
      H: () => zR
    });
    var WI = sI(1468),
      QI = sI(1525),
      TI = sI(406),
      eI = sI(724),
      gI = sI(2598),
      MI = sI(1755),
      OI = sI(5978),
      lI = sI(5996),
      AI = sI(2854),
      cI = sI(40432),
      zI = sI(40430),
      JI = sI(41081),
      qI = sI(40678),
      XI = sI(40560),
      wI = sI(40338),
      EI = sI(42091),
      kI = sI(41102),
      bI = sI(41914),
      xI = sI(40401),
      SI = sI(40494),
      HI = sI(744),
      pI = sI(1535),
      vI = sI(2456),
      KI = sI(5114),
      rI = sI(5109),
      dI = sI(2421),
      jI = sI(30),
      nI = sI(10832),
      ZI = sI(5952),
      LI = sI(5984),
      CI = sI(5988);

    function FI(II, RI, sI, WI, QI, TI, eI, gI) {
      for (const MI of [-1, 1])
        for (const TI of [-1, 1]) iI(II, RI, sI + gI * MI, WI + gI * TI, QI, eI);
      iI(II, RI, sI, WI, QI, TI)
    }

    function iI(II, RI, sI, WI, QI, TI) {
      II.save(), II.translate(sI, WI), II.scale(QI, QI), II.fillStyle = TI, II.fill(RI), II.restore()
    }
    var mI = sI(38999),
      VI = sI(39004);
    const DI = Object.create(null),
      BI = Object.create(null),
      tI = {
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
      fI = {
        text: II => `bolder ${II}px 'Jetbrains Mono'`
      },
      YI = 41;

    function UI(II, RI) {
      return II.flatMap((II => {
        var sI;
        if ("object" === typeof II && "chatTag" in II) return [II];
        if (NI(II)) return [II];
        if ((0, TI.Mb)(II)) return [{
          str: ""
        }];
        if ((0, TI.Jb)(II)) {
          const sI = (0, nI.e)(II.action);
          if (sI) {
            var eI;
            const WI = II.style;
            return [{
              icon: (0, nI.g)(sI),
              style: {
                fontSize: null !== (eI = null === WI || void 0 === WI ? void 0 : WI.fontSize) && void 0 !== eI ? eI : `${RI}px`,
                opacity: null === WI || void 0 === WI ? void 0 : WI.opacity
              }
            }]
          }
          const WI = (0, dI.u)(II.action, jI.b.get("isTouchScreen")),
            QI = (0, dI.r)(II.action);
          null === WI && null === QI && console.warn(`No key binding found for action: ${II.action}`), II = {
            str: null !== WI && void 0 !== WI ? WI : (0, dI.n)(QI),
            style: II.style
          }
        }
        let gI;
        return gI = "string" !== typeof II && "str" in II ? II : {
            str: II
          }, null !== (sI = gI.style) && void 0 !== sI && sI.fontSize ? gI.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : gI.style ? gI.style.fontSize = `${RI}px` : gI.style = {
            fontSize: `${RI}px`
          },
          function(II) {
            if ("object" !== typeof II.str || !("translationKey" in II.str)) return [II];
            const RI = QI.e.get().getCurrentLanguageCode(),
              sI = (0, WI.t)(II.str.params, vI.e.shown),
              TI = (0, WI.z)(RI, II.str.translationKey, sI);
            if (TI.every((II => "string" === typeof II))) return [II];
            return TI.map((RI => "string" === typeof RI ? {
              str: RI,
              style: II.style
            } : {
              icon: RI.icon,
              style: {
                fontSize: II.style.fontSize,
                opacity: II.style.opacity
              }
            }))
          }(gI)
      }))
    }

    function GI(II) {
      const RI = Object.keys(II).length;
      return {
        width: tI.EFFECT_ICON_SIZE * RI,
        height: RI > 0 ? tI.EFFECT_ICON_SIZE : 0
      }
    }

    function uI(II) {
      return II && void 0 !== II.str
    }

    function NI(II) {
      return II && "object" === typeof II && "icon" in II && !("mainRGB" in II)
    }

    function aI(II) {
      return II && "object" === typeof II && "mainRGB" in II
    }

    function oI(II) {
      var RI, sI;
      const WI = null !== (RI = uI(II) ? null === (sI = II.style) || void 0 === sI ? void 0 : sI.fontSize : void 0) && void 0 !== RI ? RI : `${tI.DEFAULT_FONT_SIZE}px`;
      return fI.text(Number(WI.replace("px", "")))
    }

    function PI(II) {
      var RI;
      const sI = null !== (RI = Object.hasOwn(VI.b, II) ? VI.b[II] : null) && void 0 !== RI ? RI : (0, MI.c)(II, (0, MI.l)(II));
      return sI || console.warn(`Unknown rank icon "${II}" \u2014 not in the bundled Font Awesome subset.`), sI
    }

    function yI(II) {
      return aI(II) ? "" : hI(II)
    }

    function hI(II) {
      if (!uI(II)) return "";
      if ("string" === typeof II.str) return II.str;
      if ("translationKey" in II.str) {
        const RI = QI.e.get().getCurrentLanguageCode(),
          sI = (0, WI.t)(II.str.params, vI.e.shown);
        return (0, WI.B)(RI, II.str.translationKey, sI)
      }
      return "entityName" in II.str ? (0, pI.e)(II.str.entityName, vI.e.shown) : ""
    }

    function IR(II, RI) {
      if ((0, HI.L)(II) || 0 === II.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let sI = 0;
      for (const eI of II) {
        const II = AR(eI);
        sI = Math.max(sI, II)
      }
      const WI = sI + tI.VERTICAL_PADDING,
        QI = [];
      let TI = 0;
      TI += WR(void 0, II[0]);
      for (let eI = 0; eI < II.length; eI++) {
        const sI = II[eI],
          WI = {
            x: TI,
            width: 0
          };
        TI += RR(sI, RI), TI += WR(sI, II[eI + 1]), WI.width = TI - WI.x, QI.push(WI)
      }
      return {
        width: TI,
        height: WI,
        sizeCache: QI
      }
    }

    function RR(II, RI) {
      if (NI(II)) return AR(II);
      if (aI(II)) return II.icon === eI.n ? gI.b + tI.HORIZONTAL_PADDING : function(II) {
        const RI = PI(II);
        if (!RI) return YI;
        const [sI, WI] = RI.icon;
        return YI * (sI / WI)
      }(II.icon) + tI.HORIZONTAL_PADDING;
      const sI = oI(II);
      return function(II, RI, sI) {
        return sI.font = RI, sI.measureText(II).width
      }(hI(II), sI, RI)
    }

    function sR(II) {
      return uI(II) || NI(II)
    }

    function WR(II, RI) {
      const sI = sR(II),
        WI = sR(RI);
      return void 0 === II && !WI || !sI && void 0 === RI ? 0 : sI !== WI ? .5 * tI.HORIZONTAL_PADDING : 0
    }
    let QR;

    function TR() {
      return QR ??= document.createElement("canvas").getContext("2d"), QR
    }
    const eR = () => 0;

    function gR(II, RI, sI, WI, QI) {
      let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : eR;
      RI += WR(void 0, II[0]);
      for (let eI = 0; eI < II.length; eI++) {
        const gI = II[eI],
          MI = MR(gI, RI, sI, WI, QI, void 0, TI);
        RI += 0 === MI ? 0 : MI + WR(gI, II[eI + 1])
      }
    }

    function MR(II, RI, sI, WI, QI, MI) {
      var zI;
      let JI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : eR;
      if (NI(II)) {
        const WI = AR(II);
        return function(II, RI, sI, WI, QI) {
          var eI;
          let gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : eR;
          const MI = (0, cI.h)(QI);
          sI += tI.VERTICAL_PADDING / 2;
          const zI = gI(),
            JI = (0, nI.l)(II.icon),
            qI = (0, mI.c)(II.icon);
          if (qI) {
            var XI;
            const QI = null !== (XI = (0, TI.qc)(II.style)) && void 0 !== XI ? XI : "white";
            return void
            function(II, RI, sI, WI, QI, TI, eI) {
              let {
                width: gI,
                height: MI,
                path: OI
              } = RI;
              const lI = QI / Math.max(gI, MI);
              FI(II, new Path2D(OI), sI + (QI - gI * lI) / 2, WI + (QI - MI * lI) / 2, lI, TI, "black", eI)
            }(MI, qI, RI, sI, WI, QI, tI.TEXT_SHADOW_WIDTH)
          }
          const wI = II => {
            if (zI === gI())
              if (MI.imageSmoothingEnabled = JI, JI && II.width > II.height) {
                const QI = WI * II.height / II.width;
                MI.drawImage(II, RI, sI + (WI - QI) / 2, WI, QI)
              } else MI.drawImage(II, RI, sI, WI, WI)
          };
          if (BI[II.icon]) return void wI(BI[II.icon]);
          if (DI[II.icon]) {
            const RI = DI[II.icon];
            if (RI.complete) return void wI(RI)
          }
          const EI = (0, ZI.i)(II.icon, WI);
          if (EI) return void wI(EI);
          const kI = function(II) {
              const RI = (0, nI.k)(II);
              if (null !== RI) return {
                url: RI,
                type: "padGlyph"
              };
              if (OI.d.includes(II)) return {
                url: rI.c.getTexture(II, KI.i.ICON).url,
                type: "ingameIcon"
              };
              {
                var sI;
                const RI = null === (sI = AI.k.itemsClient[II]) || void 0 === sI ? void 0 : sI.type;
                return lR.includes(RI) ? (console.error(new Error(`Invalid icon type ${RI} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, LI.d)(RI) ? {
                  url: "",
                  type: RI
                } : "GrayscaleArmour" === RI || lI.e[II] ? {
                  url: (0, CI.f)(II),
                  type: RI,
                  tint: (0, lI.h)(II)
                } : {
                  url: (0, CI.f)(II),
                  type: RI
                }
              }
            }(II.icon),
            xI = kI.tint;
          let SI = kI.url;
          if ((0, LI.d)(null === (eI = AI.k.itemsClient[II.icon]) || void 0 === eI ? void 0 : eI.type)) {
            const RI = II.icon;
            if (!AI.k.itemsClient[RI].itemTexture) return void(0, ZI.f)(RI, WI).then((II => {
              wI(II), (0, bI.m)(QI)
            }), (() => {}));
            SI = (0, CI.f)(RI)
          }
          if (!SI) return;
          const HI = new Image;
          JI && (HI.crossOrigin = "anonymous");
          if (HI.src = SI, xI) return void(HI.onload = () => {
            const RI = function(II, RI) {
              let [sI, WI, QI] = RI;
              const TI = document.createElement("canvas");
              TI.width = II.naturalWidth, TI.height = II.naturalHeight;
              const eI = TI.getContext("2d", {
                willReadFrequently: !0
              });
              return eI.drawImage(II, 0, 0), eI.globalCompositeOperation = "multiply", eI.fillStyle = `rgb(${sI}, ${WI}, ${QI})`, eI.fillRect(0, 0, TI.width, TI.height), eI.globalCompositeOperation = "destination-in", eI.drawImage(II, 0, 0), TI
            }(HI, xI);
            BI[II.icon] = RI, wI(RI), (0, bI.m)(QI)
          });
          DI[II.icon] = HI, HI.onload = () => {
            wI(HI), (0, bI.m)(QI)
          }
        }(II, RI, sI, WI, QI, JI), WI
      }
      const qI = (0, cI.h)(QI);
      if (aI(II)) {
        const QI = null !== MI && void 0 !== MI ? MI : RR(II, qI);
        return function(II, RI, sI, WI, QI, TI) {
          var MI, OI;
          if (II.icon === eI.n) {
            const II = TI;
            return void(0, gI.e)(II, RI, sI, WI, QI, ((RI, sI, WI, QI, TI, eI) => {
              FI(II, RI, sI, WI, QI, TI, eI, tI.TEXT_SHADOW_WIDTH)
            }))
          }
          TI.fillStyle = II.mainRGB, TI.fillRect(RI, sI, WI, QI);
          const lI = PI(II.icon);
          if (!lI) return;
          const AI = (null === (MI = II.nameTag) || void 0 === MI ? void 0 : MI.iconRGB) || "white",
            cI = (null === (OI = II.nameTag) || void 0 === OI ? void 0 : OI.iconShadowRGB) || "black",
            [zI, JI, , , qI] = lI.icon,
            XI = "string" === typeof qI ? qI : qI.join(" "),
            wI = YI / JI,
            EI = RI + (WI - zI * wI) / 2,
            kI = sI + (QI - YI) / 2,
            bI = TI;
          FI(bI, new Path2D(XI), EI, kI, wI, AI, cI, tI.TEXT_SHADOW_WIDTH)
        }(II, RI, sI, QI, WI, qI), QI
      }
      const XI = hI(II);
      if (0 === XI.length) return 0;
      const wI = oI(II);
      qI.font = wI;
      const EI = null !== MI && void 0 !== MI ? MI : RR(II, qI),
        kI = uI(II) && null !== (zI = (0, TI.qc)(II.style)) && void 0 !== zI ? zI : "white";
      let xI = sI + WI;
      return xI -= tI.VERTICAL_PADDING, xI += uI(II) ? 5 : 0,
        function(II, RI, sI, WI, QI, TI, eI) {
          let gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : tI.TEXT_SHADOW_WIDTH;
          for (const MI of [-1, 1])
            for (const QI of [-1, 1]) OR(eI, II, RI + gI * MI, sI + gI * QI, WI, TI);
          OR(eI, II, RI, sI, WI, QI)
        }(XI, RI, xI, wI, kI, "black", qI), EI
    }

    function OR(II, RI, sI, WI, QI, TI) {
      II.font = QI, II.fillStyle = TI, II.fillText(RI, sI, WI)
    }
    const lR = ["Gun"];

    function AR(II) {
      if (uI(II) || NI(II)) {
        var RI, sI;
        const WI = null !== (RI = null === (sI = II.style) || void 0 === sI ? void 0 : sI.fontSize) && void 0 !== RI ? RI : `${tI.DEFAULT_FONT_SIZE}px`;
        return Number(WI.replace("px", "")) || tI.DEFAULT_FONT_SIZE
      }
      return tI.DEFAULT_FONT_SIZE
    }

    function cR(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const eI = II.dA.rU(),
        gI = (0, bI.g)(II, `${sI}Tex`, WI, QI, {
          mipped: zI.k.nearestLinearMipLinear,
          unmipped: zI.k.nearestLinearMipNearest
        }),
        MI = (0, JI.m)(II.dA, sI, (0, qI.l)({
          width: 1,
          height: 1
        }));
      MI.metadata = new II.dA.Nq, MI.metadata[XI.z] = !0, MI.billboardMode = wI.e.BILLBOARDMODE_ALL, MI.renderingGroupId = EI.b;
      const OI = II.zK.add([0, 0, 0], 1, 1, MI, [0, 0, 0]);
      let lI;
      II.zK.vG(OI, II.zK.names.sK, {
        EJ: RI
      });
      const {
        mirror: AI
      } = (0, xI.e)({
        name: `${sI}Mat`,
        Uq: eI,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, bI.j)(gI)
        },
        features: RI => {
          (0, bI.d)(RI, "planes"), lI = (0, SI.c)(RI, II.dA, TI ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return MI.material = AI, TI ? II.zK.MQI(OI).WlI = !1 : (0, kI.f)(MI), MI.aU.add((() => {
        AI.dispose(!1, !0)
      })), {
        planeEId: OI,
        plane: MI,
        texture: gI,
        lightState: lI
      }
    }

    function zR(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const QI = (0, EI.o)(RI, sI, WI);
      return II.renderingGroupId = QI ? EI.b : EI.f, QI
    }
  },
  41914: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI,
      g: () => eI,
      j: () => MI,
      m: () => gI
    });
    var WI = sI(40432),
      QI = sI(40412),
      TI = sI(41921);

    function eI(II, RI, sI, QI, TI) {
      const eI = function(II) {
          return !II.dA.engine.needPOTTextures
        }(II),
        gI = eI ? TI.mipped : TI.unmipped;
      return (0, WI.i)(II.dA.rU(), RI, {
        width: sI,
        height: QI,
        mipmaps: eI,
        samplingMode: gI,
        hasAlpha: !0
      })
    }

    function gI(II) {
      (0, WI.M)(II, !0, !II.sampler.noMipmap)
    }

    function MI(II) {
      return {
        diffuseTexture: II,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: QI.l.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: QI.e.premultiplied,
        forceDepthWrite: !0
      }
    }

    function OI(II, RI) {
      II.diffuseTexture.sampler.noMipmap || (0, QI.o)(II, TI.i, {
        lodBias: TI.e[RI]
      })
    }
  },
  41973: (II, RI, sI) => {
    function WI(II, RI) {
      return "object" === typeof II && null !== II ? Object.assign(II, {
        startStep: RI
      }) : II
    }

    function QI(II) {
      return "object" === typeof II && null !== II && "startStep" in II ? II.startStep : null
    }
    sI.d(RI, {
      c: () => QI,
      g: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);