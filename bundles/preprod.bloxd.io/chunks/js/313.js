export const id = 313;
export const ids = [313];
export const modules = {
  42851: (PP, JP, RP) => {
    var AP = {
      "./cape_cow_cream.png": 30397,
      "./cape_cow_normal.png": 30401,
      "./cape_creator_level1.png": 30408,
      "./cape_creator_level2.png": 30415,
      "./cape_creator_level3.png": 30424,
      "./cape_gift.png": 30430,
      "./cape_none.png": 30435,
      "./cape_pig.png": 30442,
      "./cape_sheep.png": 30451,
      "./cape_super.png": 30459,
      "./cape_super_inverted.png": 30464,
      "./cape_youtuber.png": 30470
    };

    function fP(PP) {
      var JP = sP(PP);
      return RP(JP)
    }

    function sP(PP) {
      if (!RP.o(AP, PP)) {
        var JP = new Error("Cannot find module '" + PP + "'");
        throw JP.code = "MODULE_NOT_FOUND", JP
      }
      return AP[PP]
    }
    fP.keys = function() {
      return Object.keys(AP)
    }, fP.resolve = sP, PP.exports = fP, fP.id = 42851
  },
  43232: (PP, JP, RP) => {
    function AP(PP) {
      return void 0 === PP ? void 0 : [PP[0], PP[1], PP[2]]
    }

    function fP(PP) {
      const JP = PP.particles;
      return {
        opts: {
          texture: JP.texture,
          capacity: JP.capacity,
          minLifeTime: JP.minLifeTime,
          maxLifeTime: JP.maxLifeTime,
          minSize: JP.minSize,
          maxSize: JP.maxSize,
          minEmitPower: JP.minEmitPower,
          maxEmitPower: JP.maxEmitPower,
          emitRate: JP.emitRate,
          gravity: AP(JP.gravity),
          dir1: AP(JP.dir1),
          dir2: AP(JP.dir2),
          colorGradients: JP.colorGradients,
          blendMode: JP.blendMode
        },
        half: [JP.width / 2, JP.height / 2, JP.depth / 2]
      }
    }
    RP.d(JP, {
      e: () => fP
    })
  },
  43223: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      h: () => AP
    });
    const AP = 130,
      fP = {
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
  43220: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      g: () => wP,
      h: () => lP,
      i: () => gP
    });
    var AP = RP(151),
      fP = RP(2951),
      sP = RP(43223);
    const SP = ["hat", "head"];
    class GP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = PP, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Yp = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(PP) {
        var JP;
        const {
          feet: RP,
          heading: AP,
          tuning: fP
        } = PP, sP = Math.min(Math.max(PP.dt, 0), .1), {
          pose: SP,
          Yp: GP,
          target: wP
        } = this;
        if (this.started && sP > 0) {
          const PP = Math.hypot(RP[0] - this.lastFeet[0], RP[1] - this.lastFeet[1], RP[2] - this.lastFeet[2]);
          this.speed += (PP / sP - this.speed) * Math.min(sP / .15, 1)
        }
        this.lastFeet[0] = RP[0], this.lastFeet[1] = RP[1], this.lastFeet[2] = RP[2];
        const IP = this.speed > .3;
        this.stillS = IP ? 0 : this.stillS + sP;
        const jP = this.stillS >= .6 && !this.tricking(fP) ? "perched" : "flying";
        "flying" === jP && "perched" === SP.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += sP, this.stepTrick(fP, "flying" === jP && IP && this.sinceTakeOffS >= .4, sP), SP.mode = jP, SP.moving = IP;
        const vP = Math.sin(AP),
          yP = Math.cos(AP);
        "perched" === jP ? (gP(wP, RP, fP.perchOffset, vP, yP), wP[1] += PP.headTopY - RP[1]) : (gP(wP, RP, fP.followOffset, vP, yP), wP[1] += lP(fP, PP.timeS));
        const {
          pos: zP
        } = SP, pP = Math.hypot(wP[0] - zP[0], wP[1] - zP[1], wP[2] - zP[2]);
        if (!this.started || pP > 8 || "perched" === jP && (this.perchLocked || pP < .05)) this.perchLocked = this.started && "perched" === jP, zP[0] = wP[0], zP[1] = wP[1], zP[2] = wP[2], GP[0] = GP[1] = GP[2] = 0;
        else {
          const PP = fP.followStiffness;
          for (let JP = 0; JP < 3; JP++) GP[JP] += (PP * PP * (wP[JP] - zP[JP]) - 2 * PP * GP[JP]) * sP, zP[JP] += GP[JP] * sP
        }
        const xP = AP + fP.yawOffset;
        var LP;
        return this.started ? SP.yaw += ((LP = xP - SP.yaw) - 2 * Math.PI * Math.round(LP / (2 * Math.PI))) * Math.min(8 * sP, 1) : SP.yaw = xP, this.started = !0, SP.seated = "perched" === jP && this.perchLocked, SP.clip = null === (JP = fP.clips) || void 0 === JP ? void 0 : JP[this.xP(jP, fP)], SP
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(PP) {
        return void 0 !== PP.trick && this.trickS < PP.trick.lengthS
      }
      stepTrick(PP, JP, RP) {
        var AP;
        this.trickS += RP;
        const {
          trick: fP
        } = PP;
        fP && void 0 !== (null === (AP = PP.clips) || void 0 === AP ? void 0 : AP.trick) && JP && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(fP)), this.untilTrickS -= RP, this.untilTrickS <= 0 && !this.tricking(PP) && (this.trickS = 0, this.untilTrickS = this.trickGap(fP)))
      }
      trickGap(PP) {
        let {
          minGapS: JP,
          maxGapS: RP
        } = PP;
        return JP + (RP - JP) * this.random()
      }
      xP(PP, JP) {
        return "perched" === PP ? this.perchLocked ? "perch" : "land" : this.tricking(JP) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function lP(PP, JP) {
      return PP.bobAmplitude * Math.sin(2 * Math.PI * PP.bobHz * JP)
    }

    function wP(PP, JP) {
      let RP = sP.h;
      for (const GP of SP) {
        const SP = PP[GP];
        if (void 0 === SP) continue;
        const lP = (0, AP.b)(sP.e[GP], SP);
        void 0 !== lP && lP > RP && !IP((0, AP.b)(fP.f[GP], SP), JP) && (RP = lP)
      }
      return (RP - sP.h) / 64
    }

    function IP(PP, JP) {
      var RP;
      const AP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.attachments) && void 0 !== RP ? RP : [];
      return AP.length > 0 && AP.every((PP => {
        var RP, AP;
        return null !== (RP = null === (AP = PP.hideOnArmourPartsEquip) || void 0 === AP ? void 0 : AP.some(JP)) && void 0 !== RP && RP
      }))
    }

    function gP(PP, JP, RP, AP, fP) {
      const [sP, SP, GP] = RP;
      PP[0] = JP[0] + sP * fP + GP * AP, PP[1] = JP[1] + SP, PP[2] = JP[2] - sP * AP + GP * fP
    }
  },
  42917: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(467),
      fP = RP.n(AP);
    const sP = [0, 0, 0];

    function SP(PP, JP, RP, AP, SP, GP) {
      const lP = AP ? PP.cameraRotationOffset : fP().ZERO;
      fP().set(sP, SP[0], SP[1], 0), fP().zp(sP, sP, fP().ZERO, PP.ng + PP.Zp[2] + lP[2]), fP().fp(sP, sP, fP().ZERO, RP + PP.Zp[0] + lP[0]), fP().gp(sP, sP, fP().ZERO, JP + PP.Zp[1] + lP[1]), fP().add(GP, GP, sP)
    }
  },
  43205: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(40965),
      fP = RP(41791);

    function sP(PP, JP) {
      var RP;
      PP.blendMode = JP.blendMode, PP.minLifeTime = JP.minLifeTime, PP.maxLifeTime = JP.maxLifeTime, PP.minSize = JP.minSize, PP.maxSize = JP.maxSize, PP.minEmitPower = JP.minEmitPower, PP.maxEmitPower = JP.maxEmitPower;
      const sP = null !== (RP = JP.gravity) && void 0 !== RP ? RP : [0, 0, 0];
      PP.gravity = new AP.Cy(sP[0], sP[1], sP[2]);
      for (const AP of JP.colorGradients) PP.addColorGradient(AP.timeFraction, (0, fP.h)(AP.minColor), AP.maxColor ? (0, fP.h)(AP.maxColor) : void 0)
    }
  },
  42771: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => ZP,
      h: () => TP,
      k: () => DP,
      l: () => aP,
      o: () => YP,
      q: () => HP
    });
    var AP = RP(445),
      fP = RP(42790),
      sP = RP(4968),
      SP = RP(4977),
      GP = RP(42776),
      lP = RP(42782),
      wP = RP(16),
      IP = RP(127),
      gP = RP(5123),
      jP = RP(115),
      vP = RP(825),
      yP = RP(36),
      zP = RP(1020),
      pP = RP(5724),
      xP = RP(814);
    const LP = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function HP(PP) {
      var JP;
      const RP = null !== (JP = IP.currentUrl.getSearchParam(PP)) && void 0 !== JP ? JP : yP.h.getItem(PP);
      return null === RP || void 0 === RP || "" === RP ? null : "0" !== RP && "false" !== RP && !1 !== RP && 0 !== RP
    }
    async function ZP(PP, JP) {
      (0, sP.y)(null);
      const RP = (0, SP.r)((0, SP.o)(JP.useWebGpu, !0));
      (0, jP.setWebGpuRequested)("lite" === RP.requested && (0, jP.getWebGpuSupported)());
      const GP = (0, SP.i)(RP.source);
      null !== GP && console.info(`Renderer: ${RP.requested} from ${GP}`), null !== RP.fallbackReason && console.warn(`Renderer: ${RP.fallbackReason}`);
      let IP = RP.fallbackReason;
      if ("webgl2" !== RP.choice) {
        const GP = await async function(PP, JP, RP, SP) {
          const GP = await (0, jP.probeWebGpuAdapter)();
          if ("usable" !== GP) return (0, jP.setWebGpuFallbackReason)(GP), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (RP && !0 !== yP.h.getItem(AP.sc)) {
            if (!0 === yP.h.getItem(xP.ab)) return (0, jP.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), xP.i;
            if (!JP.packForcesWebGpu && !0 === yP.h.getItem(xP.U)) return (0, jP.setWebGpuFallbackReason)(xP.e), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), xP.g;
            if (await (0, zP.m)(), (0, zP.e)()) return (0, jP.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), zP.d
          }
          let IP = "load_failed";
          try {
            const {
              create: RP
            } = await (0, sP.n)(SP).load();
            IP = "start_failed";
            const AP = wP.e.antiAliasingOnWebGpuAdapter((0, vP.k)()),
              fP = (0, lP.e)(PP),
              GP = (0, lP.b)(fP, {
                size: PP => (0, gP.k)(fP, PP)
              });
            return await RP(PP, {
              zC: AP,
              sceneDepth: JP.sceneDepth,
              sunShadow: JP.sunShadow,
              bufferSize: GP
            })
          } catch (pP) {
            const PP = (0, fP.c)(pP);
            (0, jP.setWebGpuFallbackReason)(PP ? LP[PP] : IP);
            const JP = null === pP || void 0 === pP ? void 0 : pP.fallbackReason;
            return "string" === typeof JP ? (console.warn(`Lite could not start, falling back to WebGL: ${String(pP)}`), JP) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", pP), "it failed to start (see the console)")
          }
        }(PP, JP, "setting" === RP.source, RP.choice);
        if ("lite" === RP.choice && yP.h.setItem(xP.G, "string" === typeof GP), "string" !== typeof GP) return wP.e.followGameGpu((0, vP.k)(), GP.sampleCount > 1), (0, jP.setWebGpuFallbackReason)("none"), (0, SP.s)(RP), (0, sP.y)(GP), {
          lite: GP
        };
        IP = (0, SP.e)(RP.choice, [GP]), PP.replaceWith(PP.cloneNode(!1))
      } else "lite" === RP.requested ? (0, jP.setWebGpuFallbackReason)("load_failed") : "default" === RP.source && JP.webGpuDefaultOffReason ? (0, jP.setWebGpuFallbackReason)(JP.webGpuDefaultOffReason) : (0, jP.setWebGpuFallbackReason)("not_requested");
      return (0, SP.s)({
        ...RP,
        choice: "webgl2",
        fallbackReason: IP
      }), wP.e.followGameGpu(null), {
        lite: null
      }
    }

    function nP() {
      return Promise.all([RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(333), RP.e(327), RP.e(328), RP.e(311), RP.e(0)]).then((() => RP(57595)))
    }
    async function DP() {
      return (await nP()).createSceneParticleSystem
    }
    async function TP() {
      Promise.all([RP.e(324), RP.e(666)]).then((() => RP(57685))).then((PP => {
        PP.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [PP, JP] = await Promise.all([nP(), Promise.all([RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(333), RP.e(327), RP.e(328), RP.e(311), RP.e(0)]).then((() => RP(57694))), Promise.all([RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(333), RP.e(327), RP.e(328), RP.e(311), RP.e(0)]).then((() => RP(45644)))]);
      return (0, GP.d)(JP.SkyMaterial), PP.default
    }

    function hP(PP) {
      return "lite" === (0, SP.r)((0, SP.o)(PP, !1)).choice && (0, jP.getWebGpuSupported)() && !yP.h.getItem(xP.G)
    }

    function aP(PP) {
      hP(PP) || TP().catch((PP => {
        console.warn("Failed to prefetch noa's Babylon backend.", PP)
      }))
    }

    function YP(PP) {
      (0, pP.i)((() => {
        hP(PP) ? (0, sP.l)().load().catch((PP => {
          console.warn("Failed to prefetch the Lite renderer.", PP)
        })) : aP(PP)
      }))
    }
  },
  42782: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      e: () => SP
    });
    var AP = RP(16),
      fP = RP(37023),
      sP = RP(5123);

    function SP(PP) {
      var JP;
      return null !== (JP = PP.parentElement) && void 0 !== JP ? JP : PP
    }

    function GP(PP, JP) {
      if (PP.clientWidth <= 0 || PP.clientHeight <= 0 || fP.d.isHeld()) return null;
      const RP = (0, sP.n)(),
        [SP, GP] = JP.size(RP);
      return (0, sP.t)(SP, GP, RP, AP.e.get("clientEscMenuOptions").pixelScale)
    }
  },
  42928: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      h: () => fP
    });
    const AP = 2.2;

    function fP(PP) {
      let JP = 0;
      return PP > 5 && (JP = .12 * Math.min(PP - 5, 15), PP > 20 && (JP += .01 * (PP - 20))), 1.4 + JP
    }
  },
  42908: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      c: () => lP,
      d: () => SP,
      h: () => pP,
      j: () => yP,
      k: () => wP,
      l: () => gP,
      o: () => IP,
      s: () => zP
    });
    var AP = RP(40965),
      fP = RP(41255),
      sP = RP(42917);
    const SP = 0,
      GP = 1,
      lP = 18;

    function wP(PP) {
      return !1 !== PP && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function IP(PP, JP) {
      return null !== PP && void 0 !== PP ? PP : JP
    }

    function gP(PP, JP, RP) {
      return JP && !RP ? Math.max(1, PP / lP) : 1
    }
    const jP = new WeakMap,
      vP = [0, 0, 0];

    function yP(PP) {
      const JP = PP.camera,
        RP = Math.min(JP.ePP, JP.VPP),
        AP = 0 !== RP ? JP.AJP() : PP.pY.FPP(JP.NPP).sJP,
        fP = RP * PP.bloxd.GJP(PP.gM),
        SP = JP.xJP();
      for (let sP = 0; sP < 3; sP++) vP[sP] = AP[sP] - SP[sP] * fP;
      return (0, sP.b)(JP, JP.heading, JP.pitch, 0 !== RP, PP.og.iJP().WJP, vP), vP
    }

    function zP(PP, JP, RP, fP) {
      const sP = PP.pY.tfP(RP),
        SP = sP.offset;
      SP[0] = SP[1] = SP[2] = 0;
      const GP = PP.pY.tfP(JP);
      if (fP || !GP || !sP.mesh.isEnabled() || !sP.mesh.isVisible) return 1;
      const lP = PP.pY.FPP(RP).sJP,
        wP = yP(PP),
        IP = PP.camera.xJP(),
        gP = wP[0] - lP[0],
        vP = wP[1] - lP[1],
        zP = wP[2] - lP[2];
      if (-(IP[0] * gP + IP[1] * vP + IP[2] * zP) <= 0 || Math.hypot(gP, vP, zP) < .1) return 1;
      const pP = PP.og.YM().getFrameId();
      let xP = jP.get(GP);
      if (xP || (xP = {
          frame: -1,
          minimum: new AP.Cy,
          maximum: new AP.Cy,
          valid: !1
        }, jP.set(GP, xP)), xP.frame !== pP)
        if (xP.frame = pP, GP.ISP) xP.valid = PP.og.aU.getObjectBounds(GP.WU, xP.minimum, xP.maximum);
        else {
          xP.minimum.BRP(1 / 0), xP.maximum.BRP(-1 / 0), xP.valid = !1;
          const PP = [GP.mesh, ...GP.mesh.getChildMeshes(!1)];
          for (const JP of PP) {
            if (!("getTotalVertices" in JP) || !JP.isEnabled() || !JP.isVisible || !JP.getTotalVertices()) continue;
            JP.computeWorldMatrix();
            const PP = JP.yE().boundingBox;
            xP.minimum.minimizeInPlace(PP.minimumWorld), xP.maximum.maximizeInPlace(PP.maximumWorld), xP.valid = !0
          }
        } if (!xP.valid) return 1;
      const LP = function(PP, JP, RP, AP, fP) {
        const sP = JP[0] - PP[0],
          SP = JP[1] - PP[1],
          GP = JP[2] - PP[2],
          lP = Math.hypot(sP, SP, GP),
          wP = -(fP[0] * sP + fP[1] * SP + fP[2] * GP);
        if (lP < .1 || wP <= 0) return 0;
        const IP = (Math.abs(fP[0]) * (AP.x - RP.x) + Math.abs(fP[1]) * (AP.y - RP.y) + Math.abs(fP[2]) * (AP.z - RP.z)) / 2,
          gP = -(fP[0] * ((RP.x + AP.x) / 2 - PP[0]) + fP[1] * ((RP.y + AP.y) / 2 - PP[1]) + fP[2] * ((RP.z + AP.z) / 2 - PP[2]));
        return Math.max(0, Math.min((gP + IP + .01) / wP, 2 * IP / wP, 1 - .1 / wP))
      }(lP, wP, xP.minimum, xP.maximum, PP.camera.xJP());
      for (let AP = 0; AP < 3; AP++) SP[AP] = (wP[AP] - lP[AP]) * LP;
      return 1 - LP
    }

    function pP(PP, JP) {
      const {
        mesh: RP,
        offset: AP
      } = PP.pY.tfP(JP), sP = PP.pY.FPP(JP).sJP, SP = sP[0] + AP[0], GP = sP[1] + AP[1], lP = sP[2] + AP[2];
      (0, fP.t)(RP, SP, GP, lP)
    }
  },
  42845: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP
    });
    var AP = RP(41101),
      fP = RP(41215),
      sP = RP(41199),
      SP = RP(41113),
      GP = RP(41104);

    function lP(PP) {
      return `\n\t\t\t\t${(0,GP.z)(PP,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, GP.C)(PP, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, GP.C)(PP, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, GP.q)(PP, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function wP(PP, JP) {
      let RP = (0, GP.Nb)(PP, "skele" + (JP - 1));
      for (let fP = JP - 2; fP >= 0; fP--) RP = (0, GP.Fb)(PP, `boneIdx == ${fP}`, (0, GP.Nb)(PP, `skele${fP}`), RP);
      const AP = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,GP.C)(PP,"int","boneIdx",(0,GP.Ib)(PP,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,GP.C)(PP,"vec3","bone",RP)}\n\t\t\t\t${(0,GP.C)(PP,"vec2","pivot",(0,GP.q)(PP,"vec2","0.0",`${(0,GP.Yb)(PP,"position")}.z`))}\n\t\t\t\t${(0,GP.db)(PP)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${AP}));`:`positionUpdated.yz += ${AP};`}\n\t\t`
    }

    function IP(PP) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,GP.q)(PP,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const gP = {
        x: 0,
        y: 0,
        z: 0,
        gg(PP, JP) {
          return this.x = PP[JP], this.y = PP[JP + 1], this.z = PP[JP + 2], this
        }
      },
      jP = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (PP, JP) => ({
          ...(0, AP.e)("CAPE"),
          BLOXD_CAPE_BONES: `${PP}`,
          BLOXD_CAPE_MAX_Y: (0, fP.$)(JP)
        }),
        getUniforms(PP) {
          return (0, sP.c)(function(PP) {
            const JP = [];
            for (let RP = 0; RP < PP; RP++) JP.push({
              name: `skele${RP}`,
              type: "highp vec3"
            });
            return JP
          }(this.skeleLen), "vertex", PP)
        },
        bind(PP) {
          for (let JP = 0; JP < this.skeleLen; JP++) PP.updateVector3(`skele${JP}`, gP.gg(this.skele, 3 * JP))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(PP, JP) {
          return "vertex" !== PP ? null : {
            CUSTOM_VERTEX_DEFINITIONS: lP(JP),
            CUSTOM_VERTEX_UPDATE_POSITION: wP(JP, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: IP(JP)
          }
        }
      };
    (0, SP.l)(jP)
  },
  42717: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      i: () => gP
    });
    var AP = RP(41101),
      fP = RP(41199),
      sP = RP(41104),
      SP = RP(41113);
    const GP = "bloxdTextLodBias",
      lP = [{
        name: GP,
        type: "float"
      }],
      wP = "bloxdTextSample",
      IP = {
        planes: -.5,
        boards: -.5
      },
      gP = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, AP.e)("TEXT_SAMPLER"),
        getUniforms: PP => (0, fP.c)(lP, "fragment", PP),
        bind(PP) {
          PP.updateFloat(GP, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(PP, JP) {
          if ("fragment" !== PP) return null;
          const RP = (0, sP.L)(JP, `vec4 ${wP}(sampler2D s, vec2 uv, float bias)`, `fn ${wP}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            AP = (0, sP.L)(JP, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            fP = `${(0,sP.X)(JP,"vDiffuseUV")} + uvOffset`,
            SP = (0, sP.L)(JP, `${wP}(diffuseSampler, ${fP}, ${(0,sP.Nb)(JP,GP)})`, `${wP}(diffuseSampler, diffuseSamplerSampler, ${fP}, ${(0,sP.Nb)(JP,GP)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${RP} {\n\t\t\t\t\t${(0,sP.C)(JP,"vec4","texel",AP)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,sP.q)(JP,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,sP.q)(JP,"vec3","0.0")}, ${(0,sP.q)(JP,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, sP.F)(JP)]: `baseColor = ${SP};`
          }
        }
      };
    (0, SP.l)(gP)
  },
  42776: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => wP,
      d: () => GP,
      f: () => lP
    });
    var AP = RP(41252),
      fP = RP(41131);
    const sP = new Set;
    let SP = null;

    function GP(PP) {
      SP = PP
    }

    function lP(PP) {
      if (!SP) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new SP("sky", PP)
    }

    function wP(PP, JP, RP) {
      if (!(0, AP.f)(PP)) return void PP.material.forceCompilation(PP, JP);
      const SP = () => {
        if (PP.qm()) return void sP.delete(PP);
        const AP = (0, fP.eb)(PP.material);
        if (![null === AP || void 0 === AP ? void 0 : AP.diffuseTexture, null === AP || void 0 === AP ? void 0 : AP.opacityTexture, null === AP || void 0 === AP ? void 0 : AP.emissiveTexture, null === AP || void 0 === AP ? void 0 : AP.reflectionTexture].every((PP => !PP || RP.prepareTexture(PP)))) return sP.add(PP), void setTimeout(SP, 16);
        sP.delete(PP), JP()
      };
      SP()
    }
  },
  42902: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => dP,
      f: () => PJ,
      h: () => CP,
      l: () => jJ,
      n: () => lJ,
      r: () => GJ,
      v: () => QP,
      y: () => EP,
      z: () => MP,
      C: () => sJ,
      E: () => vJ
    });
    var AP = RP(1442),
      fP = RP(1486),
      sP = RP(445),
      SP = RP(752),
      GP = RP(2571),
      lP = RP(1716),
      wP = RP(6105),
      IP = RP(6131),
      gP = RP(3016),
      jP = RP(41148),
      vP = RP(41139),
      yP = RP(41827),
      zP = RP(41427),
      pP = RP(41297),
      xP = RP(41079),
      LP = RP(42908),
      HP = RP(41864),
      ZP = RP(42711),
      nP = RP(41117),
      DP = RP(41229),
      TP = RP(766),
      hP = RP(1500),
      aP = RP(2412),
      YP = RP(5324),
      iP = RP(5319),
      WP = RP(2378),
      mP = RP(16),
      OP = RP(11175),
      rP = RP(6083),
      XP = RP(6113),
      oP = RP(6121);

    function NP(PP, JP, RP, AP, fP, sP, SP, GP) {
      for (const lP of [-1, 1])
        for (const sP of [-1, 1]) cP(PP, JP, RP + GP * lP, AP + GP * sP, fP, SP);
      cP(PP, JP, RP, AP, fP, sP)
    }

    function cP(PP, JP, RP, AP, fP, sP) {
      PP.save(), PP.translate(RP, AP), PP.scale(fP, fP), PP.fillStyle = sP, PP.fill(JP), PP.restore()
    }
    var FP = RP(39545),
      kP = RP(39556);
    const qP = Object.create(null),
      eP = Object.create(null),
      dP = {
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
      KP = {
        text: PP => `bolder ${PP}px 'Jetbrains Mono'`
      },
      BP = 41;

    function QP(PP, JP) {
      return PP.flatMap((PP => {
        var RP;
        if ("object" === typeof PP && "chatTag" in PP) return [PP];
        if (UP(PP)) return [PP];
        if ((0, sP.Ib)(PP)) return [{
          str: ""
        }];
        if ((0, sP.Gb)(PP)) {
          const RP = (0, OP.d)(PP.action);
          if (RP) {
            var SP;
            const AP = PP.style;
            return [{
              icon: (0, OP.e)(RP),
              style: {
                fontSize: null !== (SP = null === AP || void 0 === AP ? void 0 : AP.fontSize) && void 0 !== SP ? SP : `${JP}px`,
                opacity: null === AP || void 0 === AP ? void 0 : AP.opacity
              }
            }]
          }
          const AP = (0, WP.r)(PP.action, mP.e.get("isTouchScreen")),
            fP = (0, WP.p)(PP.action);
          null === AP && null === fP && console.warn(`No key binding found for action: ${PP.action}`), PP = {
            str: null !== AP && void 0 !== AP ? AP : (0, WP.m)(fP),
            style: PP.style
          }
        }
        let GP;
        return GP = "string" !== typeof PP && "str" in PP ? PP : {
            str: PP
          }, null !== (RP = GP.style) && void 0 !== RP && RP.fontSize ? GP.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : GP.style ? GP.style.fontSize = `${JP}px` : GP.style = {
            fontSize: `${JP}px`
          },
          function(PP) {
            if ("object" !== typeof PP.str || !("translationKey" in PP.str)) return [PP];
            const JP = fP.g.get().getCurrentLanguageCode(),
              RP = (0, AP.q)(PP.str.params, aP.b.shown),
              sP = (0, AP.u)(JP, PP.str.translationKey, RP);
            if (sP.every((PP => "string" === typeof PP))) return [PP];
            return sP.map((JP => "string" === typeof JP ? {
              str: JP,
              style: PP.style
            } : {
              icon: JP.icon,
              style: {
                fontSize: PP.style.fontSize,
                opacity: PP.style.opacity
              }
            }))
          }(GP)
      }))
    }

    function CP(PP) {
      const JP = Object.keys(PP).length;
      return {
        width: dP.EFFECT_ICON_SIZE * JP,
        height: JP > 0 ? dP.EFFECT_ICON_SIZE : 0
      }
    }

    function MP(PP) {
      return PP && void 0 !== PP.str
    }

    function UP(PP) {
      return PP && "object" === typeof PP && "icon" in PP && !("mainRGB" in PP)
    }

    function tP(PP) {
      return PP && "object" === typeof PP && "mainRGB" in PP
    }

    function bP(PP) {
      var JP, RP;
      const AP = null !== (JP = MP(PP) ? null === (RP = PP.style) || void 0 === RP ? void 0 : RP.fontSize : void 0) && void 0 !== JP ? JP : `${dP.DEFAULT_FONT_SIZE}px`;
      return KP.text(Number(AP.replace("px", "")))
    }

    function VP(PP) {
      var JP;
      const RP = null !== (JP = Object.hasOwn(kP.b, PP) ? kP.b[PP] : null) && void 0 !== JP ? JP : (0, lP.b)(PP, (0, lP.j)(PP));
      return RP || console.warn(`Unknown rank icon "${PP}" \u2014 not in the bundled Font Awesome subset.`), RP
    }

    function EP(PP) {
      return tP(PP) ? "" : uP(PP)
    }

    function uP(PP) {
      if (!MP(PP)) return "";
      if ("string" === typeof PP.str) return PP.str;
      if ("translationKey" in PP.str) {
        const JP = fP.g.get().getCurrentLanguageCode(),
          RP = (0, AP.q)(PP.str.params, aP.b.shown);
        return (0, AP.x)(JP, PP.str.translationKey, RP)
      }
      return "entityName" in PP.str ? (0, hP.h)(PP.str.entityName, aP.b.shown) : ""
    }

    function PJ(PP, JP) {
      if ((0, TP.J)(PP) || 0 === PP.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let RP = 0;
      for (const SP of PP) {
        const PP = gJ(SP);
        RP = Math.max(RP, PP)
      }
      const AP = RP + dP.VERTICAL_PADDING,
        fP = [];
      let sP = 0;
      sP += AJ(void 0, PP[0]);
      for (let SP = 0; SP < PP.length; SP++) {
        const RP = PP[SP],
          AP = {
            x: sP,
            width: 0
          };
        sP += JJ(RP, JP), sP += AJ(RP, PP[SP + 1]), AP.width = sP - AP.x, fP.push(AP)
      }
      return {
        width: sP,
        height: AP,
        sizeCache: fP
      }
    }

    function JJ(PP, JP) {
      if (UP(PP)) return gJ(PP);
      if (tP(PP)) return PP.icon === SP.j ? GP.e + dP.HORIZONTAL_PADDING : function(PP) {
        const JP = VP(PP);
        if (!JP) return BP;
        const [RP, AP] = JP.icon;
        return BP * (RP / AP)
      }(PP.icon) + dP.HORIZONTAL_PADDING;
      const RP = bP(PP);
      return function(PP, JP, RP) {
        return RP.font = JP, RP.measureText(PP).width
      }(uP(PP), RP, JP)
    }

    function RJ(PP) {
      return MP(PP) || UP(PP)
    }

    function AJ(PP, JP) {
      const RP = RJ(PP),
        AP = RJ(JP);
      return void 0 === PP && !AP || !RP && void 0 === JP ? 0 : RP !== AP ? .5 * dP.HORIZONTAL_PADDING : 0
    }
    let fJ;

    function sJ() {
      return fJ ??= document.createElement("canvas").getContext("2d"), fJ
    }
    const SJ = () => 0;

    function GJ(PP, JP, RP, AP, fP) {
      let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SJ;
      JP += AJ(void 0, PP[0]);
      for (let SP = 0; SP < PP.length; SP++) {
        const GP = PP[SP],
          lP = lJ(GP, JP, RP, AP, fP, void 0, sP);
        JP += 0 === lP ? 0 : lP + AJ(GP, PP[SP + 1])
      }
    }

    function lJ(PP, JP, RP, AP, fP, lP) {
      var vP;
      let yP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : SJ;
      if (UP(PP)) {
        const AP = gJ(PP);
        return function(PP, JP, RP, AP, fP) {
          var SP;
          let GP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SJ;
          const lP = (0, jP.h)(fP);
          RP += dP.VERTICAL_PADDING / 2;
          const vP = GP(),
            yP = (0, OP.m)(PP.icon),
            zP = (0, FP.i)(PP.icon);
          if (zP) {
            var pP;
            const fP = null !== (pP = (0, sP.ic)(PP.style)) && void 0 !== pP ? pP : "white";
            return void
            function(PP, JP, RP, AP, fP, sP, SP) {
              let {
                width: GP,
                height: lP,
                path: wP
              } = JP;
              const IP = fP / Math.max(GP, lP);
              NP(PP, new Path2D(wP), RP + (fP - GP * IP) / 2, AP + (fP - lP * IP) / 2, IP, sP, "black", SP)
            }(lP, zP, JP, RP, AP, fP, dP.TEXT_SHADOW_WIDTH)
          }
          const xP = PP => {
            if (vP === GP())
              if (lP.imageSmoothingEnabled = yP, yP && PP.width > PP.height) {
                const fP = AP * PP.height / PP.width;
                lP.drawImage(PP, JP, RP + (AP - fP) / 2, AP, fP)
              } else lP.drawImage(PP, JP, RP, AP, AP)
          };
          if (eP[PP.icon]) return void xP(eP[PP.icon]);
          if (qP[PP.icon]) {
            const JP = qP[PP.icon];
            if (JP.complete) return void xP(JP)
          }
          const LP = (0, rP.g)(PP.icon, AP);
          if (LP) return void xP(LP);
          const HP = function(PP) {
              const JP = (0, OP.i)(PP);
              if (null !== JP) return {
                url: JP,
                type: "padGlyph"
              };
              if (wP.d.includes(PP)) return {
                url: iP.c.getTexture(PP, YP.k.ICON).url,
                type: "ingameIcon"
              };
              {
                var RP;
                const JP = null === (RP = gP.i.itemsClient[PP]) || void 0 === RP ? void 0 : RP.type;
                return IJ.includes(JP) ? (console.error(new Error(`Invalid icon type ${JP} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, XP.b)(JP) ? {
                  url: "",
                  type: JP
                } : "GrayscaleArmour" === JP || IP.b[PP] ? {
                  url: (0, oP.g)(PP),
                  type: JP,
                  tint: (0, IP.f)(PP)
                } : {
                  url: (0, oP.g)(PP),
                  type: JP
                }
              }
            }(PP.icon),
            nP = HP.tint;
          let DP = HP.url;
          if ((0, XP.b)(null === (SP = gP.i.itemsClient[PP.icon]) || void 0 === SP ? void 0 : SP.type)) {
            const JP = PP.icon;
            if (!gP.i.itemsClient[JP].itemTexture) return void(0, rP.f)(JP, AP).then((PP => {
              xP(PP), (0, ZP.k)(fP)
            }), (() => {}));
            DP = (0, oP.g)(JP)
          }
          if (!DP) return;
          const TP = new Image;
          yP && (TP.crossOrigin = "anonymous");
          if (TP.src = DP, nP) return void(TP.onload = () => {
            const JP = function(PP, JP) {
              let [RP, AP, fP] = JP;
              const sP = document.createElement("canvas");
              sP.width = PP.naturalWidth, sP.height = PP.naturalHeight;
              const SP = sP.getContext("2d", {
                willReadFrequently: !0
              });
              return SP.drawImage(PP, 0, 0), SP.globalCompositeOperation = "multiply", SP.fillStyle = `rgb(${RP}, ${AP}, ${fP})`, SP.fillRect(0, 0, sP.width, sP.height), SP.globalCompositeOperation = "destination-in", SP.drawImage(PP, 0, 0), sP
            }(TP, nP);
            eP[PP.icon] = JP, xP(JP), (0, ZP.k)(fP)
          });
          qP[PP.icon] = TP, TP.onload = () => {
            xP(TP), (0, ZP.k)(fP)
          }
        }(PP, JP, RP, AP, fP, yP), AP
      }
      const zP = (0, jP.h)(fP);
      if (tP(PP)) {
        const fP = null !== lP && void 0 !== lP ? lP : JJ(PP, zP);
        return function(PP, JP, RP, AP, fP, sP) {
          var lP, wP;
          if (PP.icon === SP.j) {
            const PP = sP;
            return void(0, GP.g)(PP, JP, RP, AP, fP, ((JP, RP, AP, fP, sP, SP) => {
              NP(PP, JP, RP, AP, fP, sP, SP, dP.TEXT_SHADOW_WIDTH)
            }))
          }
          sP.fillStyle = PP.mainRGB, sP.fillRect(JP, RP, AP, fP);
          const IP = VP(PP.icon);
          if (!IP) return;
          const gP = (null === (lP = PP.nameTag) || void 0 === lP ? void 0 : lP.iconRGB) || "white",
            jP = (null === (wP = PP.nameTag) || void 0 === wP ? void 0 : wP.iconShadowRGB) || "black",
            [vP, yP, , , zP] = IP.icon,
            pP = "string" === typeof zP ? zP : zP.join(" "),
            xP = BP / yP,
            LP = JP + (AP - vP * xP) / 2,
            HP = RP + (fP - BP) / 2,
            ZP = sP;
          NP(ZP, new Path2D(pP), LP, HP, xP, gP, jP, dP.TEXT_SHADOW_WIDTH)
        }(PP, JP, RP, fP, AP, zP), fP
      }
      const pP = uP(PP);
      if (0 === pP.length) return 0;
      const xP = bP(PP);
      zP.font = xP;
      const LP = null !== lP && void 0 !== lP ? lP : JJ(PP, zP),
        HP = MP(PP) && null !== (vP = (0, sP.ic)(PP.style)) && void 0 !== vP ? vP : "white";
      let nP = RP + AP;
      return nP -= dP.VERTICAL_PADDING, nP += MP(PP) ? 5 : 0,
        function(PP, JP, RP, AP, fP, sP, SP) {
          let GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : dP.TEXT_SHADOW_WIDTH;
          for (const lP of [-1, 1])
            for (const fP of [-1, 1]) wJ(SP, PP, JP + GP * lP, RP + GP * fP, AP, sP);
          wJ(SP, PP, JP, RP, AP, fP)
        }(pP, JP, nP, xP, HP, "black", zP), LP
    }

    function wJ(PP, JP, RP, AP, fP, sP) {
      PP.font = fP, PP.fillStyle = sP, PP.fillText(JP, RP, AP)
    }
    const IJ = ["Gun"];

    function gJ(PP) {
      if (MP(PP) || UP(PP)) {
        var JP, RP;
        const AP = null !== (JP = null === (RP = PP.style) || void 0 === RP ? void 0 : RP.fontSize) && void 0 !== JP ? JP : `${dP.DEFAULT_FONT_SIZE}px`;
        return Number(AP.replace("px", "")) || dP.DEFAULT_FONT_SIZE
      }
      return dP.DEFAULT_FONT_SIZE
    }

    function jJ(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const SP = PP.og.YM(),
        GP = (0, ZP.f)(PP, `${RP}Tex`, AP, fP, {
          mipped: vP.d.nearestLinearMipLinear,
          unmipped: vP.d.nearestLinearMipNearest
        }),
        lP = (0, yP.o)(PP.og, RP, (0, zP.h)({
          width: 1,
          height: 1
        }));
      lP.metadata = new PP.og.Sp, lP.metadata[pP.G] = !0, lP.billboardMode = xP.d.BILLBOARDMODE_ALL, lP.renderingGroupId = LP.b;
      const wP = PP.pY.add([0, 0, 0], 1, 1, lP, [0, 0, 0]);
      let IP;
      PP.pY.oV(wP, PP.pY.names.eT, {
        Hy: JP
      });
      const {
        mirror: gP
      } = (0, nP.d)({
        name: `${RP}Mat`,
        Rp: SP,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, ZP.h)(GP)
        },
        features: JP => {
          (0, ZP.d)(JP, "planes"), IP = (0, DP.b)(JP, PP.og, sP ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return lP.material = gP, sP ? PP.pY.tfP(wP).hgP = !1 : (0, HP.c)(lP), lP.PU.add((() => {
        gP.dispose(!1, !0)
      })), {
        planeEId: wP,
        plane: lP,
        texture: GP,
        lightState: IP
      }
    }

    function vJ(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fP = (0, LP.k)(JP, RP, AP);
      return PP.renderingGroupId = fP ? LP.b : LP.d, fP
    }
  },
  42711: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      f: () => SP,
      h: () => lP,
      k: () => GP
    });
    var AP = RP(41148),
      fP = RP(41131),
      sP = RP(42717);

    function SP(PP, JP, RP, fP, sP) {
      const SP = function(PP) {
          return !PP.og.engine.needPOTTextures
        }(PP),
        GP = SP ? sP.mipped : sP.unmipped;
      return (0, AP.k)(PP.og.YM(), JP, {
        width: RP,
        height: fP,
        mipmaps: SP,
        samplingMode: GP,
        hasAlpha: !0
      })
    }

    function GP(PP) {
      (0, AP.M)(PP, !0, !PP.sampler.noMipmap)
    }

    function lP(PP) {
      return {
        diffuseTexture: PP,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: fP.q.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: fP.e.premultiplied,
        forceDepthWrite: !0
      }
    }

    function wP(PP, JP) {
      PP.diffuseTexture.sampler.noMipmap || (0, fP.s)(PP, sP.i, {
        lodBias: sP.e[JP]
      })
    }
  },
  42790: (PP, JP, RP) => {
    function AP(PP, JP) {
      return "object" === typeof PP && null !== PP ? Object.assign(PP, {
        startStep: JP
      }) : PP
    }

    function fP(PP) {
      return "object" === typeof PP && null !== PP && "startStep" in PP ? PP.startStep : null
    }
    RP.d(JP, {
      c: () => fP,
      e: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);