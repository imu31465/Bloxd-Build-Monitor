export const id = 317;
export const ids = [317];
export const modules = {
  43111: (NN, nN, eN) => {
    var tN = {
      "./cape_cow_cream.png": 30756,
      "./cape_cow_normal.png": 30761,
      "./cape_creator_level1.png": 30770,
      "./cape_creator_level2.png": 30774,
      "./cape_creator_level3.png": 30776,
      "./cape_gift.png": 30783,
      "./cape_none.png": 30788,
      "./cape_pig.png": 30792,
      "./cape_sheep.png": 30798,
      "./cape_super.png": 30806,
      "./cape_super_inverted.png": 30812,
      "./cape_youtuber.png": 30820
    };

    function ON(NN) {
      var nN = VN(NN);
      return eN(nN)
    }

    function VN(NN) {
      if (!eN.o(tN, NN)) {
        var nN = new Error("Cannot find module '" + NN + "'");
        throw nN.code = "MODULE_NOT_FOUND", nN
      }
      return tN[NN]
    }
    ON.keys = function() {
      return Object.keys(tN)
    }, ON.resolve = VN, NN.exports = ON, ON.id = 43111
  },
  43519: (NN, nN, eN) => {
    function tN(NN) {
      return void 0 === NN ? void 0 : [NN[0], NN[1], NN[2]]
    }

    function ON(NN) {
      const nN = NN.particles;
      return {
        opts: {
          texture: nN.texture,
          capacity: nN.capacity,
          minLifeTime: nN.minLifeTime,
          maxLifeTime: nN.maxLifeTime,
          minSize: nN.minSize,
          maxSize: nN.maxSize,
          minEmitPower: nN.minEmitPower,
          maxEmitPower: nN.maxEmitPower,
          emitRate: nN.emitRate,
          gravity: tN(nN.gravity),
          dir1: tN(nN.dir1),
          dir2: tN(nN.dir2),
          colorGradients: nN.colorGradients,
          blendMode: nN.blendMode
        },
        half: [nN.width / 2, nN.height / 2, nN.depth / 2]
      }
    }
    eN.d(nN, {
      d: () => ON
    })
  },
  43511: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      f: () => tN
    });
    const tN = 130,
      ON = {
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
          hat_41: 144,
          hat_42: 162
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
  43509: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      f: () => FN,
      j: () => HN,
      n: () => rN
    });
    var tN = eN(145),
      ON = eN(3064),
      VN = eN(43511);
    const uN = ["hat", "head"];
    class KN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = NN, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.oT = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(NN) {
        var nN;
        const {
          feet: eN,
          heading: tN,
          tuning: ON
        } = NN, VN = Math.min(Math.max(NN.dt, 0), .1), {
          pose: uN,
          oT: KN,
          target: FN
        } = this;
        if (this.started && VN > 0) {
          const NN = Math.hypot(eN[0] - this.lastFeet[0], eN[1] - this.lastFeet[1], eN[2] - this.lastFeet[2]);
          this.speed += (NN / VN - this.speed) * Math.min(VN / .15, 1)
        }
        this.lastFeet[0] = eN[0], this.lastFeet[1] = eN[1], this.lastFeet[2] = eN[2];
        const fN = this.speed > .3;
        this.stillS = fN ? 0 : this.stillS + VN;
        const dN = this.stillS >= .6 && !this.tricking(ON) ? "perched" : "flying";
        "flying" === dN && "perched" === uN.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += VN, this.stepTrick(ON, "flying" === dN && fN && this.sinceTakeOffS >= .4, VN), uN.mode = dN, uN.moving = fN;
        const LN = Math.sin(tN),
          BN = Math.cos(tN);
        "perched" === dN ? (rN(FN, eN, ON.perchOffset, LN, BN), FN[1] += NN.headTopY - eN[1]) : (rN(FN, eN, ON.followOffset, LN, BN), FN[1] += HN(ON, NN.timeS));
        const {
          pos: jN
        } = uN, TN = Math.hypot(FN[0] - jN[0], FN[1] - jN[1], FN[2] - jN[2]);
        if (!this.started || TN > 8 || "perched" === dN && (this.perchLocked || TN < .05)) this.perchLocked = this.started && "perched" === dN, jN[0] = FN[0], jN[1] = FN[1], jN[2] = FN[2], KN[0] = KN[1] = KN[2] = 0;
        else {
          const NN = ON.followStiffness;
          for (let nN = 0; nN < 3; nN++) KN[nN] += (NN * NN * (FN[nN] - jN[nN]) - 2 * NN * KN[nN]) * VN, jN[nN] += KN[nN] * VN
        }
        const hN = tN + ON.yawOffset;
        var RN;
        return this.started ? uN.yaw += ((RN = hN - uN.yaw) - 2 * Math.PI * Math.round(RN / (2 * Math.PI))) * Math.min(8 * VN, 1) : uN.yaw = hN, this.started = !0, uN.seated = "perched" === dN && this.perchLocked, uN.clip = null === (nN = ON.clips) || void 0 === nN ? void 0 : nN[this.ze(dN, ON)], uN
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(NN) {
        return void 0 !== NN.trick && this.trickS < NN.trick.lengthS
      }
      stepTrick(NN, nN, eN) {
        var tN;
        this.trickS += eN;
        const {
          trick: ON
        } = NN;
        ON && void 0 !== (null === (tN = NN.clips) || void 0 === tN ? void 0 : tN.trick) && nN && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(ON)), this.untilTrickS -= eN, this.untilTrickS <= 0 && !this.tricking(NN) && (this.trickS = 0, this.untilTrickS = this.trickGap(ON)))
      }
      trickGap(NN) {
        let {
          minGapS: nN,
          maxGapS: eN
        } = NN;
        return nN + (eN - nN) * this.random()
      }
      ze(NN, nN) {
        return "perched" === NN ? this.perchLocked ? "perch" : "land" : this.tricking(nN) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function HN(NN, nN) {
      return NN.bobAmplitude * Math.sin(2 * Math.PI * NN.bobHz * nN)
    }

    function FN(NN, nN) {
      let eN = VN.f;
      for (const KN of uN) {
        const uN = NN[KN];
        if (void 0 === uN) continue;
        const HN = (0, tN.c)(VN.d[KN], uN);
        void 0 !== HN && HN > eN && !fN((0, tN.c)(ON.g[KN], uN), nN) && (eN = HN)
      }
      return (eN - VN.f) / 64
    }

    function fN(NN, nN) {
      var eN;
      const tN = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.attachments) && void 0 !== eN ? eN : [];
      return tN.length > 0 && tN.every((NN => {
        var eN, tN;
        return null !== (eN = null === (tN = NN.hideOnArmourPartsEquip) || void 0 === tN ? void 0 : tN.some(nN)) && void 0 !== eN && eN
      }))
    }

    function rN(NN, nN, eN, tN, ON) {
      const [VN, uN, KN] = eN;
      NN[0] = nN[0] + VN * ON + KN * tN, NN[1] = nN[1] + uN, NN[2] = nN[2] - VN * tN + KN * ON
    }
  },
  43190: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(456),
      ON = eN.n(tN);
    const VN = [0, 0, 0];

    function uN(NN, nN, eN, tN, uN, KN) {
      const HN = tN ? NN.cameraRotationOffset : ON().ZERO;
      ON().set(VN, uN[0], uN[1], 0), ON().XT(VN, VN, ON().ZERO, NN.wr + NN.wT[2] + HN[2]), ON().hT(VN, VN, ON().ZERO, eN + NN.wT[0] + HN[0]), ON().RT(VN, VN, ON().ZERO, nN + NN.wT[1] + HN[1]), ON().add(KN, KN, VN)
    }
  },
  43490: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(41252),
      ON = eN(42087);

    function VN(NN, nN) {
      var eN;
      NN.blendMode = nN.blendMode, NN.minLifeTime = nN.minLifeTime, NN.maxLifeTime = nN.maxLifeTime, NN.minSize = nN.minSize, NN.maxSize = nN.maxSize, NN.minEmitPower = nN.minEmitPower, NN.maxEmitPower = nN.maxEmitPower;
      const VN = null !== (eN = nN.gravity) && void 0 !== eN ? eN : [0, 0, 0];
      NN.gravity = new tN.AB(VN[0], VN[1], VN[2]);
      for (const tN of nN.colorGradients) NN.addColorGradient(tN.timeFraction, (0, ON.k)(tN.minColor), tN.maxColor ? (0, ON.k)(tN.maxColor) : void 0)
    }
  },
  43052: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => YN,
      h: () => iN,
      i: () => JN,
      k: () => ZN,
      l: () => bN,
      o: () => XN
    });
    var tN = eN(435),
      ON = eN(43067),
      VN = eN(5257),
      uN = eN(5264),
      KN = eN(43055),
      HN = eN(43062),
      FN = eN(21),
      fN = eN(133),
      rN = eN(5421),
      dN = eN(125),
      LN = eN(812),
      BN = eN(40),
      jN = eN(997),
      TN = eN(6060),
      hN = eN(796);
    const RN = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function XN(NN) {
      var nN;
      const eN = null !== (nN = fN.currentUrl.getSearchParam(NN)) && void 0 !== nN ? nN : BN.h.getItem(NN);
      return null === eN || void 0 === eN || "" === eN ? null : "0" !== eN && "false" !== eN && !1 !== eN && 0 !== eN
    }
    async function YN(NN, nN) {
      (0, VN.B)(null);
      const eN = (0, uN.p)((0, uN.m)(nN.useWebGpu, !0));
      (0, dN.setWebGpuRequested)("lite" === eN.requested && (0, dN.getWebGpuSupported)());
      const KN = (0, uN.g)(eN.source);
      null !== KN && console.info(`Renderer: ${eN.requested} from ${KN}`), null !== eN.fallbackReason && console.warn(`Renderer: ${eN.fallbackReason}`);
      let fN = eN.fallbackReason;
      if ("webgl2" !== eN.choice) {
        const KN = await async function(NN, nN, eN, uN) {
          const KN = await (0, dN.probeWebGpuAdapter)();
          if ("usable" !== KN) return (0, dN.setWebGpuFallbackReason)(KN), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (eN && !0 !== BN.h.getItem(tN.nc)) {
            if (!0 === BN.h.getItem(hN.G)) return (0, dN.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), hN.f;
            if (!nN.packForcesWebGpu && !0 === BN.h.getItem(hN.C)) return (0, dN.setWebGpuFallbackReason)(hN.b), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), hN.e;
            if (await (0, jN.o)(), (0, jN.h)()) return (0, dN.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), jN.e
          }
          let fN = "load_failed";
          try {
            const {
              create: eN
            } = await (0, VN.s)(uN).load();
            fN = "start_failed";
            const tN = FN.d.antiAliasingOnWebGpuAdapter((0, LN.k)()),
              ON = (0, HN.f)(NN),
              KN = (0, HN.b)(ON, {
                size: NN => (0, rN.l)(ON, NN)
              });
            return await eN(NN, {
              Rm: tN,
              sceneDepth: nN.sceneDepth,
              sunShadow: nN.sunShadow,
              bufferSize: KN
            })
          } catch (TN) {
            const NN = (0, ON.c)(TN);
            (0, dN.setWebGpuFallbackReason)(NN ? RN[NN] : fN);
            const nN = null === TN || void 0 === TN ? void 0 : TN.fallbackReason;
            return "string" === typeof nN ? (console.warn(`Lite could not start, falling back to WebGL: ${String(TN)}`), nN) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", TN), "it failed to start (see the console)")
          }
        }(NN, nN, "setting" === eN.source, eN.choice);
        if ("lite" === eN.choice && BN.h.setItem(hN.v, "string" === typeof KN), "string" !== typeof KN) return FN.d.followGameGpu((0, LN.k)(), KN.sampleCount > 1), (0, dN.setWebGpuFallbackReason)("none"), (0, uN.s)(eN), (0, VN.B)(KN), {
          lite: KN
        };
        fN = (0, uN.d)(eN.choice, [KN]), NN.replaceWith(NN.cloneNode(!1))
      } else "lite" === eN.requested ? (0, dN.setWebGpuFallbackReason)("load_failed") : "default" === eN.source && nN.webGpuDefaultOffReason ? (0, dN.setWebGpuFallbackReason)(nN.webGpuDefaultOffReason) : (0, dN.setWebGpuFallbackReason)("not_requested");
      return (0, uN.s)({
        ...eN,
        choice: "webgl2",
        fallbackReason: fN
      }), FN.d.followGameGpu(null), {
        lite: null
      }
    }

    function gN() {
      return Promise.all([eN.e(328), eN.e(329), eN.e(326), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(325), eN.e(338), eN.e(354), eN.e(337), eN.e(331), eN.e(332), eN.e(315), eN.e(0)]).then((() => eN(57796)))
    }
    async function JN() {
      return (await gN()).createSceneParticleSystem
    }
    async function iN() {
      Promise.all([eN.e(328), eN.e(670)]).then((() => eN(57870))).then((NN => {
        NN.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [NN, nN] = await Promise.all([gN(), Promise.all([eN.e(328), eN.e(329), eN.e(326), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(325), eN.e(338), eN.e(354), eN.e(337), eN.e(331), eN.e(332), eN.e(315), eN.e(0)]).then((() => eN(57884))), Promise.all([eN.e(328), eN.e(329), eN.e(326), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(325), eN.e(338), eN.e(354), eN.e(337), eN.e(331), eN.e(332), eN.e(315), eN.e(0)]).then((() => eN(45838)))]);
      return (0, KN.g)(nN.SkyMaterial), NN.default
    }

    function wN(NN) {
      return "lite" === (0, uN.p)((0, uN.m)(NN, !1)).choice && (0, dN.getWebGpuSupported)() && !BN.h.getItem(hN.v)
    }

    function ZN(NN) {
      wN(NN) || iN().catch((NN => {
        console.warn("Failed to prefetch noa's Babylon backend.", NN)
      }))
    }

    function bN(NN) {
      (0, TN.c)((() => {
        wN(NN) ? (0, VN.r)().load().catch((NN => {
          console.warn("Failed to prefetch the Lite renderer.", NN)
        })) : ZN(NN)
      }))
    }
  },
  43062: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      f: () => uN
    });
    var tN = eN(21),
      ON = eN(37335),
      VN = eN(5421);

    function uN(NN) {
      var nN;
      return null !== (nN = NN.parentElement) && void 0 !== nN ? nN : NN
    }

    function KN(NN, nN) {
      if (NN.clientWidth <= 0 || NN.clientHeight <= 0 || ON.d.isHeld()) return null;
      const eN = (0, VN.o)(),
        [uN, KN] = nN.size(eN);
      return (0, VN.r)(uN, KN, eN, tN.d.get("clientEscMenuOptions").pixelScale)
    }
  },
  43206: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN,
      e: () => ON
    });
    const tN = 2.2;

    function ON(NN) {
      let nN = 0;
      return NN > 5 && (nN = .12 * Math.min(NN - 5, 15), NN > 20 && (nN += .01 * (NN - 20))), 1.4 + nN
    }
  },
  43183: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => jN,
      d: () => KN,
      h: () => HN,
      j: () => uN,
      m: () => TN,
      p: () => BN,
      s: () => FN,
      v: () => rN,
      x: () => fN
    });
    var tN = eN(41252),
      ON = eN(41555),
      VN = eN(43190);
    const uN = 0,
      KN = 1,
      HN = 18;

    function FN(NN) {
      return !1 !== NN && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function fN(NN, nN) {
      return null !== NN && void 0 !== NN ? NN : nN
    }

    function rN(NN, nN, eN) {
      return nN && !eN ? Math.max(1, NN / HN) : 1
    }
    const dN = new WeakMap,
      LN = [0, 0, 0];

    function BN(NN) {
      const nN = NN.camera,
        eN = Math.min(nN.mNN, nN.VnN),
        tN = 0 !== eN ? nN.dnN() : NN.pG.PNN(nN.xNN).LnN,
        ON = eN * NN.bloxd.jnN(NN.cW),
        uN = nN.wnN();
      for (let VN = 0; VN < 3; VN++) LN[VN] = tN[VN] - uN[VN] * ON;
      return (0, VN.e)(nN, nN.heading, nN.pitch, 0 !== eN, NN.Ir.CnN().MnN, LN), LN
    }

    function jN(NN, nN, eN, ON) {
      const VN = NN.pG.SON(eN),
        uN = VN.offset;
      uN[0] = uN[1] = uN[2] = 0;
      const KN = NN.pG.SON(nN);
      if (ON || !KN || !VN.mesh.isEnabled() || !VN.mesh.isVisible) return 1;
      const HN = NN.pG.PNN(eN).LnN,
        FN = BN(NN),
        fN = NN.camera.wnN(),
        rN = FN[0] - HN[0],
        LN = FN[1] - HN[1],
        jN = FN[2] - HN[2];
      if (-(fN[0] * rN + fN[1] * LN + fN[2] * jN) <= 0 || Math.hypot(rN, LN, jN) < .1) return 1;
      const TN = NN.Ir.UW().getFrameId();
      let hN = dN.get(KN);
      if (hN || (hN = {
          frame: -1,
          minimum: new tN.AB,
          maximum: new tN.AB,
          valid: !1
        }, dN.set(KN, hN)), hN.frame !== TN)
        if (hN.frame = TN, KN.nuN) hN.valid = NN.Ir.Fq.getObjectBounds(KN.Yq, hN.minimum, hN.maximum);
        else {
          hN.minimum.QeN(1 / 0), hN.maximum.QeN(-1 / 0), hN.valid = !1;
          const NN = [KN.mesh, ...KN.mesh.getChildMeshes(!1)];
          for (const nN of NN) {
            if (!("getTotalVertices" in nN) || !nN.isEnabled() || !nN.isVisible || !nN.getTotalVertices()) continue;
            nN.computeWorldMatrix();
            const NN = nN.L_().boundingBox;
            hN.minimum.minimizeInPlace(NN.minimumWorld), hN.maximum.maximizeInPlace(NN.maximumWorld), hN.valid = !0
          }
        } if (!hN.valid) return 1;
      const RN = function(NN, nN, eN, tN, ON) {
        const VN = nN[0] - NN[0],
          uN = nN[1] - NN[1],
          KN = nN[2] - NN[2],
          HN = Math.hypot(VN, uN, KN),
          FN = -(ON[0] * VN + ON[1] * uN + ON[2] * KN);
        if (HN < .1 || FN <= 0) return 0;
        const fN = (Math.abs(ON[0]) * (tN.x - eN.x) + Math.abs(ON[1]) * (tN.y - eN.y) + Math.abs(ON[2]) * (tN.z - eN.z)) / 2,
          rN = -(ON[0] * ((eN.x + tN.x) / 2 - NN[0]) + ON[1] * ((eN.y + tN.y) / 2 - NN[1]) + ON[2] * ((eN.z + tN.z) / 2 - NN[2]));
        return Math.max(0, Math.min((rN + fN + .01) / FN, 2 * fN / FN, 1 - .1 / FN))
      }(HN, FN, hN.minimum, hN.maximum, NN.camera.wnN());
      for (let tN = 0; tN < 3; tN++) uN[tN] = (FN[tN] - HN[tN]) * RN;
      return 1 - RN
    }

    function TN(NN, nN) {
      const {
        mesh: eN,
        offset: tN
      } = NN.pG.SON(nN), VN = NN.pG.PNN(nN).LnN, uN = VN[0] + tN[0], KN = VN[1] + tN[1], HN = VN[2] + tN[2];
      (0, ON.l)(eN, uN, KN, HN)
    }
  },
  43104: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => dN
    });
    var tN = eN(41377),
      ON = eN(41512),
      VN = eN(41499),
      uN = eN(41397),
      KN = eN(41385);

    function HN(NN) {
      return `\n\t\t\t\t${(0,KN.C)(NN,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, KN.E)(NN, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, KN.E)(NN, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, KN.s)(NN, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function FN(NN, nN) {
      let eN = (0, KN.Db)(NN, "skele" + (nN - 1));
      for (let ON = nN - 2; ON >= 0; ON--) eN = (0, KN.tb)(NN, `boneIdx == ${ON}`, (0, KN.Db)(NN, `skele${ON}`), eN);
      const tN = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,KN.E)(NN,"int","boneIdx",(0,KN.zb)(NN,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,KN.E)(NN,"vec3","bone",eN)}\n\t\t\t\t${(0,KN.E)(NN,"vec2","pivot",(0,KN.s)(NN,"vec2","0.0",`${(0,KN.Lb)(NN,"position")}.z`))}\n\t\t\t\t${(0,KN.gb)(NN)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${tN}));`:`positionUpdated.yz += ${tN};`}\n\t\t`
    }

    function fN(NN) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,KN.s)(NN,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const rN = {
        x: 0,
        y: 0,
        z: 0,
        Br(NN, nN) {
          return this.x = NN[nN], this.y = NN[nN + 1], this.z = NN[nN + 2], this
        }
      },
      dN = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (NN, nN) => ({
          ...(0, tN.d)("CAPE"),
          BLOXD_CAPE_BONES: `${NN}`,
          BLOXD_CAPE_MAX_Y: (0, ON.ob)(nN)
        }),
        getUniforms(NN) {
          return (0, VN.d)(function(NN) {
            const nN = [];
            for (let eN = 0; eN < NN; eN++) nN.push({
              name: `skele${eN}`,
              type: "highp vec3"
            });
            return nN
          }(this.skeleLen), "vertex", NN)
        },
        bind(NN) {
          for (let nN = 0; nN < this.skeleLen; nN++) NN.updateVector3(`skele${nN}`, rN.Br(this.skele, 3 * nN))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(NN, nN) {
          return "vertex" !== NN ? null : {
            CUSTOM_VERTEX_DEFINITIONS: HN(nN),
            CUSTOM_VERTEX_UPDATE_POSITION: FN(nN, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: fN(nN)
          }
        }
      };
    (0, uN.j)(dN)
  },
  43003: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      d: () => rN
    });
    var tN = eN(41377),
      ON = eN(41499),
      VN = eN(41385),
      uN = eN(41397);
    const KN = "bloxdTextLodBias",
      HN = [{
        name: KN,
        type: "float"
      }],
      FN = "bloxdTextSample",
      fN = {
        planes: -.5,
        boards: -.5
      },
      rN = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, tN.d)("TEXT_SAMPLER"),
        getUniforms: NN => (0, ON.d)(HN, "fragment", NN),
        bind(NN) {
          NN.updateFloat(KN, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(NN, nN) {
          if ("fragment" !== NN) return null;
          const eN = (0, VN.O)(nN, `vec4 ${FN}(sampler2D s, vec2 uv, float bias)`, `fn ${FN}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            tN = (0, VN.O)(nN, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            ON = `${(0,VN._)(nN,"vDiffuseUV")} + uvOffset`,
            uN = (0, VN.O)(nN, `${FN}(diffuseSampler, ${ON}, ${(0,VN.Db)(nN,KN)})`, `${FN}(diffuseSampler, diffuseSamplerSampler, ${ON}, ${(0,VN.Db)(nN,KN)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${eN} {\n\t\t\t\t\t${(0,VN.E)(nN,"vec4","texel",tN)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,VN.s)(nN,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,VN.s)(nN,"vec3","0.0")}, ${(0,VN.s)(nN,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, VN.H)(nN)]: `baseColor = ${uN};`
          }
        }
      };
    (0, uN.j)(rN)
  },
  43055: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => FN,
      g: () => KN,
      h: () => HN
    });
    var tN = eN(41553),
      ON = eN(41416);
    const VN = new Set;
    let uN = null;

    function KN(NN) {
      uN = NN
    }

    function HN(NN) {
      if (!uN) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new uN("sky", NN)
    }

    function FN(NN, nN, eN) {
      if (!(0, tN.g)(NN)) return void NN.material.forceCompilation(NN, nN);
      const uN = () => {
        if (NN.pC()) return void VN.delete(NN);
        const tN = (0, ON.lb)(NN.material);
        if (![null === tN || void 0 === tN ? void 0 : tN.diffuseTexture, null === tN || void 0 === tN ? void 0 : tN.opacityTexture, null === tN || void 0 === tN ? void 0 : tN.emissiveTexture, null === tN || void 0 === tN ? void 0 : tN.reflectionTexture].every((NN => !NN || eN.prepareTexture(NN)))) return VN.add(NN), void setTimeout(uN, 16);
        VN.delete(NN), nN()
      };
      uN()
    }
  },
  43179: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => UN,
      g: () => Nn,
      j: () => aN,
      m: () => dn,
      q: () => Hn,
      r: () => Kn,
      s: () => xN,
      t: () => qN,
      v: () => PN,
      y: () => Vn,
      B: () => Ln
    });
    var tN = eN(1441),
      ON = eN(1485),
      VN = eN(435),
      uN = eN(728),
      KN = eN(2598),
      HN = eN(1719),
      FN = eN(6430),
      fN = eN(6452),
      rN = eN(3125),
      dN = eN(41448),
      LN = eN(41437),
      BN = eN(42114),
      jN = eN(41705),
      TN = eN(41582),
      hN = eN(41356),
      RN = eN(43183),
      XN = eN(42148),
      YN = eN(42999),
      gN = eN(41401),
      JN = eN(41524),
      iN = eN(742),
      wN = eN(1492),
      ZN = eN(2435),
      bN = eN(5633),
      GN = eN(5629),
      sN = eN(2400),
      cN = eN(21),
      oN = eN(11653),
      yN = eN(6411),
      CN = eN(6433),
      MN = eN(6439);

    function DN(NN, nN, eN, tN, ON, VN, uN, KN) {
      for (const HN of [-1, 1])
        for (const VN of [-1, 1]) pN(NN, nN, eN + KN * HN, tN + KN * VN, ON, uN);
      pN(NN, nN, eN, tN, ON, VN)
    }

    function pN(NN, nN, eN, tN, ON, VN) {
      NN.save(), NN.translate(eN, tN), NN.scale(ON, ON), NN.fillStyle = VN, NN.fill(nN), NN.restore()
    }
    var vN = eN(39795),
      IN = eN(39802);
    const SN = Object.create(null),
      kN = Object.create(null),
      UN = {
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
      QN = {
        text: NN => `bolder ${NN}px 'Jetbrains Mono'`
      },
      lN = 41;

    function xN(NN, nN) {
      return NN.flatMap((NN => {
        var eN;
        if ("object" === typeof NN && "chatTag" in NN) return [NN];
        if (EN(NN)) return [NN];
        if ((0, VN.Cb)(NN)) return [{
          str: ""
        }];
        if ((0, VN.Bb)(NN)) {
          const eN = (0, oN.c)(NN.action);
          if (eN) {
            var uN;
            const tN = NN.style;
            return [{
              icon: (0, oN.g)(eN),
              style: {
                fontSize: null !== (uN = null === tN || void 0 === tN ? void 0 : tN.fontSize) && void 0 !== uN ? uN : `${nN}px`,
                opacity: null === tN || void 0 === tN ? void 0 : tN.opacity
              }
            }]
          }
          const tN = (0, sN.p)(NN.action, cN.d.get("isTouchScreen")),
            ON = (0, sN.n)(NN.action);
          null === tN && null === ON && console.warn(`No key binding found for action: ${NN.action}`), NN = {
            str: null !== tN && void 0 !== tN ? tN : (0, sN.l)(ON),
            style: NN.style
          }
        }
        let KN;
        return KN = "string" !== typeof NN && "str" in NN ? NN : {
            str: NN
          }, null !== (eN = KN.style) && void 0 !== eN && eN.fontSize ? KN.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : KN.style ? KN.style.fontSize = `${nN}px` : KN.style = {
            fontSize: `${nN}px`
          },
          function(NN) {
            if ("object" !== typeof NN.str || !("translationKey" in NN.str)) return [NN];
            const nN = ON.f.get().getCurrentLanguageCode(),
              eN = (0, tN.n)(NN.str.params, ZN.d.shown),
              VN = (0, tN.u)(nN, NN.str.translationKey, eN);
            if (VN.every((NN => "string" === typeof NN))) return [NN];
            return VN.map((nN => "string" === typeof nN ? {
              str: nN,
              style: NN.style
            } : {
              icon: nN.icon,
              style: {
                fontSize: NN.style.fontSize,
                opacity: NN.style.opacity
              }
            }))
          }(KN)
      }))
    }

    function aN(NN) {
      const nN = Object.keys(NN).length;
      return {
        width: UN.EFFECT_ICON_SIZE * nN,
        height: nN > 0 ? UN.EFFECT_ICON_SIZE : 0
      }
    }

    function PN(NN) {
      return NN && void 0 !== NN.str
    }

    function EN(NN) {
      return NN && "object" === typeof NN && "icon" in NN && !("mainRGB" in NN)
    }

    function mN(NN) {
      return NN && "object" === typeof NN && "mainRGB" in NN
    }

    function WN(NN) {
      var nN, eN;
      const tN = null !== (nN = PN(NN) ? null === (eN = NN.style) || void 0 === eN ? void 0 : eN.fontSize : void 0) && void 0 !== nN ? nN : `${UN.DEFAULT_FONT_SIZE}px`;
      return QN.text(Number(tN.replace("px", "")))
    }

    function zN(NN) {
      var nN;
      const eN = null !== (nN = Object.hasOwn(IN.c, NN) ? IN.c[NN] : null) && void 0 !== nN ? nN : (0, HN.d)(NN, (0, HN.j)(NN));
      return eN || console.warn(`Unknown rank icon "${NN}" \u2014 not in the bundled Font Awesome subset.`), eN
    }

    function qN(NN) {
      return mN(NN) ? "" : AN(NN)
    }

    function AN(NN) {
      if (!PN(NN)) return "";
      if ("string" === typeof NN.str) return NN.str;
      if ("translationKey" in NN.str) {
        const nN = ON.f.get().getCurrentLanguageCode(),
          eN = (0, tN.n)(NN.str.params, ZN.d.shown);
        return (0, tN.x)(nN, NN.str.translationKey, eN)
      }
      return "entityName" in NN.str ? (0, wN.f)(NN.str.entityName, ZN.d.shown) : ""
    }

    function Nn(NN, nN) {
      if ((0, iN.G)(NN) || 0 === NN.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let eN = 0;
      for (const uN of NN) {
        const NN = rn(uN);
        eN = Math.max(eN, NN)
      }
      const tN = eN + UN.VERTICAL_PADDING,
        ON = [];
      let VN = 0;
      VN += tn(void 0, NN[0]);
      for (let uN = 0; uN < NN.length; uN++) {
        const eN = NN[uN],
          tN = {
            x: VN,
            width: 0
          };
        VN += nn(eN, nN), VN += tn(eN, NN[uN + 1]), tN.width = VN - tN.x, ON.push(tN)
      }
      return {
        width: VN,
        height: tN,
        sizeCache: ON
      }
    }

    function nn(NN, nN) {
      if (EN(NN)) return rn(NN);
      if (mN(NN)) return NN.icon === uN.q ? KN.d + UN.HORIZONTAL_PADDING : function(NN) {
        const nN = zN(NN);
        if (!nN) return lN;
        const [eN, tN] = nN.icon;
        return lN * (eN / tN)
      }(NN.icon) + UN.HORIZONTAL_PADDING;
      const eN = WN(NN);
      return function(NN, nN, eN) {
        return eN.font = nN, eN.measureText(NN).width
      }(AN(NN), eN, nN)
    }

    function en(NN) {
      return PN(NN) || EN(NN)
    }

    function tn(NN, nN) {
      const eN = en(NN),
        tN = en(nN);
      return void 0 === NN && !tN || !eN && void 0 === nN ? 0 : eN !== tN ? .5 * UN.HORIZONTAL_PADDING : 0
    }
    let On;

    function Vn() {
      return On ??= document.createElement("canvas").getContext("2d"), On
    }
    const un = () => 0;

    function Kn(NN, nN, eN, tN, ON) {
      let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : un;
      nN += tn(void 0, NN[0]);
      for (let uN = 0; uN < NN.length; uN++) {
        const KN = NN[uN],
          HN = Hn(KN, nN, eN, tN, ON, void 0, VN);
        nN += 0 === HN ? 0 : HN + tn(KN, NN[uN + 1])
      }
    }

    function Hn(NN, nN, eN, tN, ON, HN) {
      var LN;
      let BN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : un;
      if (EN(NN)) {
        const tN = rn(NN);
        return function(NN, nN, eN, tN, ON) {
          var uN;
          let KN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : un;
          const HN = (0, dN.i)(ON);
          eN += UN.VERTICAL_PADDING / 2;
          const LN = KN(),
            BN = (0, oN.i)(NN.icon),
            jN = (0, vN.f)(NN.icon);
          if (jN) {
            var TN;
            const ON = null !== (TN = (0, VN.ac)(NN.style)) && void 0 !== TN ? TN : "white";
            return void
            function(NN, nN, eN, tN, ON, VN, uN) {
              let {
                width: KN,
                height: HN,
                path: FN
              } = nN;
              const fN = ON / Math.max(KN, HN);
              DN(NN, new Path2D(FN), eN + (ON - KN * fN) / 2, tN + (ON - HN * fN) / 2, fN, VN, "black", uN)
            }(HN, jN, nN, eN, tN, ON, UN.TEXT_SHADOW_WIDTH)
          }
          const hN = NN => {
            if (LN === KN())
              if (HN.imageSmoothingEnabled = BN, BN && NN.width > NN.height) {
                const ON = tN * NN.height / NN.width;
                HN.drawImage(NN, nN, eN + (tN - ON) / 2, tN, ON)
              } else HN.drawImage(NN, nN, eN, tN, tN)
          };
          if (kN[NN.icon]) return void hN(kN[NN.icon]);
          if (SN[NN.icon]) {
            const nN = SN[NN.icon];
            if (nN.complete) return void hN(nN)
          }
          const RN = (0, yN.e)(NN.icon, tN);
          if (RN) return void hN(RN);
          const XN = function(NN) {
              const nN = (0, oN.h)(NN);
              if (null !== nN) return {
                url: nN,
                type: "padGlyph"
              };
              if (FN.b.includes(NN)) return {
                url: GN.c.getTexture(NN, bN.f.ICON).url,
                type: "ingameIcon"
              };
              {
                var eN;
                const nN = null === (eN = rN.h.itemsClient[NN]) || void 0 === eN ? void 0 : eN.type;
                return fn.includes(nN) ? (console.error(new Error(`Invalid icon type ${nN} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, CN.c)(nN) ? {
                  url: "",
                  type: nN
                } : "GrayscaleArmour" === nN || fN.d[NN] ? {
                  url: (0, MN.d)(NN),
                  type: nN,
                  tint: (0, fN.h)(NN)
                } : {
                  url: (0, MN.d)(NN),
                  type: nN
                }
              }
            }(NN.icon),
            gN = XN.tint;
          let JN = XN.url;
          if ((0, CN.c)(null === (uN = rN.h.itemsClient[NN.icon]) || void 0 === uN ? void 0 : uN.type)) {
            const nN = NN.icon;
            if (!rN.h.itemsClient[nN].itemTexture) return void(0, yN.d)(nN, tN).then((NN => {
              hN(NN), (0, YN.l)(ON)
            }), (() => {}));
            JN = (0, MN.d)(nN)
          }
          if (!JN) return;
          const iN = new Image;
          BN && (iN.crossOrigin = "anonymous");
          if (iN.src = JN, gN) return void(iN.onload = () => {
            const nN = function(NN, nN) {
              let [eN, tN, ON] = nN;
              const VN = document.createElement("canvas");
              VN.width = NN.naturalWidth, VN.height = NN.naturalHeight;
              const uN = VN.getContext("2d", {
                willReadFrequently: !0
              });
              return uN.drawImage(NN, 0, 0), uN.globalCompositeOperation = "multiply", uN.fillStyle = `rgb(${eN}, ${tN}, ${ON})`, uN.fillRect(0, 0, VN.width, VN.height), uN.globalCompositeOperation = "destination-in", uN.drawImage(NN, 0, 0), VN
            }(iN, gN);
            kN[NN.icon] = nN, hN(nN), (0, YN.l)(ON)
          });
          SN[NN.icon] = iN, iN.onload = () => {
            hN(iN), (0, YN.l)(ON)
          }
        }(NN, nN, eN, tN, ON, BN), tN
      }
      const jN = (0, dN.i)(ON);
      if (mN(NN)) {
        const ON = null !== HN && void 0 !== HN ? HN : nn(NN, jN);
        return function(NN, nN, eN, tN, ON, VN) {
          var HN, FN;
          if (NN.icon === uN.q) {
            const NN = VN;
            return void(0, KN.k)(NN, nN, eN, tN, ON, ((nN, eN, tN, ON, VN, uN) => {
              DN(NN, nN, eN, tN, ON, VN, uN, UN.TEXT_SHADOW_WIDTH)
            }))
          }
          VN.fillStyle = NN.mainRGB, VN.fillRect(nN, eN, tN, ON);
          const fN = zN(NN.icon);
          if (!fN) return;
          const rN = (null === (HN = NN.nameTag) || void 0 === HN ? void 0 : HN.iconRGB) || "white",
            dN = (null === (FN = NN.nameTag) || void 0 === FN ? void 0 : FN.iconShadowRGB) || "black",
            [LN, BN, , , jN] = fN.icon,
            TN = "string" === typeof jN ? jN : jN.join(" "),
            hN = lN / BN,
            RN = nN + (tN - LN * hN) / 2,
            XN = eN + (ON - lN) / 2,
            YN = VN;
          DN(YN, new Path2D(TN), RN, XN, hN, rN, dN, UN.TEXT_SHADOW_WIDTH)
        }(NN, nN, eN, ON, tN, jN), ON
      }
      const TN = AN(NN);
      if (0 === TN.length) return 0;
      const hN = WN(NN);
      jN.font = hN;
      const RN = null !== HN && void 0 !== HN ? HN : nn(NN, jN),
        XN = PN(NN) && null !== (LN = (0, VN.ac)(NN.style)) && void 0 !== LN ? LN : "white";
      let gN = eN + tN;
      return gN -= UN.VERTICAL_PADDING, gN += PN(NN) ? 5 : 0,
        function(NN, nN, eN, tN, ON, VN, uN) {
          let KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : UN.TEXT_SHADOW_WIDTH;
          for (const HN of [-1, 1])
            for (const ON of [-1, 1]) Fn(uN, NN, nN + KN * HN, eN + KN * ON, tN, VN);
          Fn(uN, NN, nN, eN, tN, ON)
        }(TN, nN, gN, hN, XN, "black", jN), RN
    }

    function Fn(NN, nN, eN, tN, ON, VN) {
      NN.font = ON, NN.fillStyle = VN, NN.fillText(nN, eN, tN)
    }
    const fn = ["Gun"];

    function rn(NN) {
      if (PN(NN) || EN(NN)) {
        var nN, eN;
        const tN = null !== (nN = null === (eN = NN.style) || void 0 === eN ? void 0 : eN.fontSize) && void 0 !== nN ? nN : `${UN.DEFAULT_FONT_SIZE}px`;
        return Number(tN.replace("px", "")) || UN.DEFAULT_FONT_SIZE
      }
      return UN.DEFAULT_FONT_SIZE
    }

    function dn(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const uN = NN.Ir.UW(),
        KN = (0, YN.h)(NN, `${eN}Tex`, tN, ON, {
          mipped: LN.e.nearestLinearMipLinear,
          unmipped: LN.e.nearestLinearMipNearest
        }),
        HN = (0, BN.q)(NN.Ir, eN, (0, jN.h)({
          width: 1,
          height: 1
        }));
      HN.metadata = new NN.Ir.HT, HN.metadata[TN.A] = !0, HN.billboardMode = hN.e.BILLBOARDMODE_ALL, HN.renderingGroupId = RN.d;
      const FN = NN.pG.add([0, 0, 0], 1, 1, HN, [0, 0, 0]);
      let fN;
      NN.pG.K8(FN, NN.pG.names.JG, {
        yB: nN
      });
      const {
        mirror: rN
      } = (0, gN.c)({
        name: `${eN}Mat`,
        VT: uN,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, YN.i)(KN)
        },
        features: nN => {
          (0, YN.e)(nN, "planes"), fN = (0, JN.e)(nN, NN.Ir, VN ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return HN.material = rN, VN ? NN.pG.SON(FN).DfN = !1 : (0, XN.e)(HN), HN.xW.add((() => {
        rN.dispose(!1, !0)
      })), {
        planeEId: FN,
        plane: HN,
        texture: KN,
        lightState: fN
      }
    }

    function Ln(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ON = (0, RN.s)(nN, eN, tN);
      return NN.renderingGroupId = ON ? RN.d : RN.j, ON
    }
  },
  42999: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      h: () => uN,
      i: () => HN,
      l: () => KN
    });
    var tN = eN(41448),
      ON = eN(41416),
      VN = eN(43003);

    function uN(NN, nN, eN, ON, VN) {
      const uN = function(NN) {
          return !NN.Ir.engine.needPOTTextures
        }(NN),
        KN = uN ? VN.mipped : VN.unmipped;
      return (0, tN.l)(NN.Ir.UW(), nN, {
        width: eN,
        height: ON,
        mipmaps: uN,
        samplingMode: KN,
        hasAlpha: !0
      })
    }

    function KN(NN) {
      (0, tN.T)(NN, !0, !NN.sampler.noMipmap)
    }

    function HN(NN) {
      return {
        diffuseTexture: NN,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: ON.q.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: ON.c.premultiplied,
        forceDepthWrite: !0
      }
    }

    function FN(NN, nN) {
      NN.diffuseTexture.sampler.noMipmap || (0, ON.r)(NN, VN.d, {
        lodBias: VN.b[nN]
      })
    }
  },
  43067: (NN, nN, eN) => {
    function tN(NN, nN) {
      return "object" === typeof NN && null !== NN ? Object.assign(NN, {
        startStep: nN
      }) : NN
    }

    function ON(NN) {
      return "object" === typeof NN && null !== NN && "startStep" in NN ? NN.startStep : null
    }
    eN.d(nN, {
      c: () => ON,
      f: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);