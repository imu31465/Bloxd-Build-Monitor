export const id = 291;
export const ids = [291];
export const modules = {
  41399: (ee, Me, Pe) => {
    var Be = {
      "./cape_cow_cream.png": 29561,
      "./cape_cow_normal.png": 29567,
      "./cape_creator_level1.png": 29569,
      "./cape_creator_level2.png": 29574,
      "./cape_creator_level3.png": 29577,
      "./cape_none.png": 29586,
      "./cape_pig.png": 29590,
      "./cape_sheep.png": 29594,
      "./cape_super.png": 29602,
      "./cape_super_inverted.png": 29604,
      "./cape_youtuber.png": 29613
    };

    function fe(ee) {
      var Me = Ee(ee);
      return Pe(Me)
    }

    function Ee(ee) {
      if (!Pe.o(Be, ee)) {
        var Me = new Error("Cannot find module '" + ee + "'");
        throw Me.code = "MODULE_NOT_FOUND", Me
      }
      return Be[ee]
    }
    fe.keys = function() {
      return Object.keys(Be)
    }, fe.resolve = Ee, ee.exports = fe, fe.id = 41399
  },
  41747: (ee, Me, Pe) => {
    function Be(ee) {
      return void 0 === ee ? void 0 : [ee[0], ee[1], ee[2]]
    }

    function fe(ee) {
      const Me = ee.particles;
      return {
        opts: {
          texture: Me.texture,
          TK: Me.TK,
          minLifeTime: Me.minLifeTime,
          maxLifeTime: Me.maxLifeTime,
          minSize: Me.minSize,
          maxSize: Me.maxSize,
          minEmitPower: Me.minEmitPower,
          maxEmitPower: Me.maxEmitPower,
          emitRate: Me.emitRate,
          gravity: Be(Me.gravity),
          dir1: Be(Me.dir1),
          dir2: Be(Me.dir2),
          colorGradients: Me.colorGradients,
          blendMode: Me.blendMode
        },
        half: [Me.width / 2, Me.height / 2, Me.depth / 2]
      }
    }
    Pe.d(Me, {
      d: () => fe
    })
  },
  41745: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Be
    });
    const Be = 130,
      fe = {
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
  41714: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => ge,
      j: () => Fe,
      k: () => Ne
    });
    var Be = Pe(228);
    const fe = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Ee = "PetRoot";
    let Ne = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Qe = fe;
    new Map, new Map;

    function Fe(ee) {
      var Me;
      return null !== (Me = (0, Be.c)(Ne, ee)) && void 0 !== Me ? Me : null
    }

    function ge(ee) {
      var Me;
      return null !== (Me = (0, Be.c)(Qe, ee)) && void 0 !== Me ? Me : null
    }
  },
  41743: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      e: () => ge,
      g: () => Fe,
      j: () => Ke
    });
    var Be = Pe(228),
      fe = Pe(3248),
      Ee = Pe(41745);
    const Ne = ["hat", "head"];
    class Qe {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.SO = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(ee) {
        var Me;
        const {
          feet: Pe,
          heading: Be,
          tuning: fe
        } = ee, Ee = Math.min(Math.max(ee.dt, 0), .1), {
          pose: Ne,
          SO: Qe,
          target: ge
        } = this;
        if (this.started && Ee > 0) {
          const ee = Math.hypot(Pe[0] - this.lastFeet[0], Pe[1] - this.lastFeet[1], Pe[2] - this.lastFeet[2]);
          this.speed += (ee / Ee - this.speed) * Math.min(Ee / .15, 1)
        }
        this.lastFeet[0] = Pe[0], this.lastFeet[1] = Pe[1], this.lastFeet[2] = Pe[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Ee;
        const Ue = this.stillS >= .6 ? "perched" : "flying";
        "flying" === Ue && "perched" === Ne.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Ee, Ne.mode = Ue;
        const ke = Math.sin(Be),
          ie = Math.cos(Be);
        "perched" === Ue ? (Ke(ge, Pe, fe.perchOffset, ke, ie), ge[1] += ee.headTopY - Pe[1]) : (Ke(ge, Pe, fe.followOffset, ke, ie), ge[1] += Fe(fe, ee.timeS));
        const {
          pos: de
        } = Ne, me = Math.hypot(ge[0] - de[0], ge[1] - de[1], ge[2] - de[2]);
        if (!this.started || me > 8 || "perched" === Ue && (this.perchLocked || me < .05)) this.perchLocked = this.started && "perched" === Ue, de[0] = ge[0], de[1] = ge[1], de[2] = ge[2], Qe[0] = Qe[1] = Qe[2] = 0;
        else {
          const ee = fe.followStiffness;
          for (let Me = 0; Me < 3; Me++) Qe[Me] += (ee * ee * (ge[Me] - de[Me]) - 2 * ee * Qe[Me]) * Ee, de[Me] += Qe[Me] * Ee
        }
        const Oe = Be + fe.yawOffset;
        var Re;
        return this.started ? Ne.yaw += ((Re = Oe - Ne.yaw) - 2 * Math.PI * Math.round(Re / (2 * Math.PI))) * Math.min(8 * Ee, 1) : Ne.yaw = Oe, this.started = !0, Ne.seated = "perched" === Ue && this.perchLocked, Ne.clip = null === (Me = fe.clips) || void 0 === Me ? void 0 : Me[this.qE(Ue)], Ne
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      qE(ee) {
        return "perched" === ee ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Fe(ee, Me) {
      return ee.bobAmplitude * Math.sin(2 * Math.PI * ee.bobHz * Me)
    }

    function ge(ee, Me) {
      let Pe = Ee.f;
      for (const Qe of Ne) {
        const Ne = ee[Qe];
        if (void 0 === Ne) continue;
        const Fe = (0, Be.c)(Ee.e[Qe], Ne);
        void 0 !== Fe && Fe > Pe && !Ue((0, Be.c)(fe.h[Qe], Ne), Me) && (Pe = Fe)
      }
      return (Pe - Ee.f) / 64
    }

    function Ue(ee, Me) {
      var Pe;
      const Be = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.attachments) && void 0 !== Pe ? Pe : [];
      return Be.length > 0 && Be.every((ee => {
        var Pe, Be;
        return null !== (Pe = null === (Be = ee.hideOnArmourPartsEquip) || void 0 === Be ? void 0 : Be.some(Me)) && void 0 !== Pe && Pe
      }))
    }

    function Ke(ee, Me, Pe, Be, fe) {
      const [Ee, Ne, Qe] = Pe;
      ee[0] = Me[0] + Ee * fe + Qe * Be, ee[1] = Me[1] + Ne, ee[2] = Me[2] - Ee * Be + Qe * fe
    }
  },
  41717: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(39545),
      fe = Pe(40347);

    function Ee(ee, Me) {
      var Pe;
      ee.blendMode = Me.blendMode, ee.minLifeTime = Me.minLifeTime, ee.maxLifeTime = Me.maxLifeTime, ee.minSize = Me.minSize, ee.maxSize = Me.maxSize, ee.minEmitPower = Me.minEmitPower, ee.maxEmitPower = Me.maxEmitPower;
      const Ee = null !== (Pe = Me.gravity) && void 0 !== Pe ? Pe : [0, 0, 0];
      ee.gravity = new Be.qd(Ee[0], Ee[1], Ee[2]);
      for (const Be of Me.colorGradients) ee.addColorGradient(Be.timeFraction, (0, fe.l)(Be.minColor), Be.maxColor ? (0, fe.l)(Be.maxColor) : void 0)
    }
  },
  41337: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Se,
      d: () => De,
      g: () => Ie,
      h: () => ve,
      i: () => ne,
      j: () => Ze
    });
    var Be = Pe(340),
      fe = Pe(41350),
      Ee = Pe(4035),
      Ne = Pe(4042),
      Qe = Pe(41340),
      Fe = Pe(41345),
      ge = Pe(24),
      Ue = Pe(121),
      Ke = Pe(4166),
      ke = Pe(105),
      ie = Pe(143),
      de = Pe(36),
      me = Pe(322),
      Oe = Pe(5015),
      Re = Pe(135);
    const ue = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function Ze(ee) {
      var Me;
      const Pe = null !== (Me = Ue.currentUrl.getSearchParam(ee)) && void 0 !== Me ? Me : de.k.getItem(ee);
      return null === Pe || void 0 === Pe || "" === Pe ? null : "0" !== Pe && "false" !== Pe && !1 !== Pe && 0 !== Pe
    }
    async function Se(ee, Me) {
      (0, Ee.A)(null);
      const Pe = (0, Ne.j)((0, Ne.f)(Me.useWebGpu, !0));
      (0, ke.setWebGpuRequested)("lite" === Pe.requested && (0, ke.getWebGpuSupported)());
      const Qe = (0, Ne.d)(Pe.source);
      null !== Qe && console.info(`Renderer: ${Pe.requested} from ${Qe}`), null !== Pe.fallbackReason && console.warn(`Renderer: ${Pe.fallbackReason}`);
      let Ue = Pe.fallbackReason;
      if ("webgl2" !== Pe.choice) {
        const Qe = await async function(ee, Me, Pe, Ne) {
          const Qe = await (0, ke.probeWebGpuAdapter)();
          if ("usable" !== Qe) return (0, ke.setWebGpuFallbackReason)(Qe), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (Pe && !0 !== de.k.getItem(Be.Bc)) {
            if (!0 === de.k.getItem(Re.M)) return (0, ke.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), Re.l;
            if (!Me.packForcesWebGpu && !0 === de.k.getItem(Re.G)) return (0, ke.setWebGpuFallbackReason)(Re.e), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), Re.i;
            if (await (0, me.l)(), (0, me.h)()) return (0, ke.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), me.d
          }
          let Ue = "load_failed";
          try {
            const {
              create: Pe
            } = await (0, Ee.p)(Ne).load();
            Ue = "start_failed";
            const Be = ge.d.antiAliasingOnWebGpuAdapter((0, ie.o)()),
              fe = (0, Fe.h)(ee),
              Qe = (0, Fe.d)(fe, {
                size: ee => (0, Ke.n)(fe, ee)
              });
            return await Pe(ee, {
              YC: Be,
              sceneDepth: Me.sceneDepth,
              sunShadow: Me.sunShadow,
              bufferSize: Qe
            })
          } catch (Oe) {
            const ee = (0, fe.c)(Oe);
            (0, ke.setWebGpuFallbackReason)(ee ? ue[ee] : Ue);
            const Me = null === Oe || void 0 === Oe ? void 0 : Oe.fallbackReason;
            return "string" === typeof Me ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Oe)}`), Me) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Oe), "it failed to start (see the console)")
          }
        }(ee, Me, "setting" === Pe.source, Pe.choice);
        if ("lite" === Pe.choice && de.k.setItem(Re.y, "string" === typeof Qe), "string" !== typeof Qe) return ge.d.followGameGpu((0, ie.o)(), Qe.sampleCount > 1), (0, ke.setWebGpuFallbackReason)("none"), (0, Ne.k)(Pe), (0, Ee.A)(Qe), {
          lite: Qe
        };
        Ue = (0, Ne.c)(Pe.choice, [Qe]), ee.replaceWith(ee.cloneNode(!1))
      } else "lite" === Pe.requested ? (0, ke.setWebGpuFallbackReason)("load_failed") : "default" === Pe.source && Me.webGpuDefaultOffReason ? (0, ke.setWebGpuFallbackReason)(Me.webGpuDefaultOffReason) : (0, ke.setWebGpuFallbackReason)("not_requested");
      return (0, Ne.k)({
        ...Pe,
        choice: "webgl2",
        fallbackReason: Ue
      }), ge.d.followGameGpu(null), {
        lite: null
      }
    }

    function re() {
      return Promise.all([Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(312), Pe.e(322), Pe.e(311), Pe.e(305), Pe.e(306), Pe.e(289), Pe.e(0)]).then((() => Pe(55215)))
    }
    async function Ie() {
      return (await re()).createSceneParticleSystem
    }
    async function De() {
      Promise.all([Pe.e(302), Pe.e(638)]).then((() => Pe(55307))).then((ee => {
        ee.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [ee, Me] = await Promise.all([re(), Promise.all([Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(312), Pe.e(322), Pe.e(311), Pe.e(305), Pe.e(306), Pe.e(289), Pe.e(0)]).then((() => Pe(55314))), Promise.all([Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(312), Pe.e(322), Pe.e(311), Pe.e(305), Pe.e(306), Pe.e(289), Pe.e(0)]).then((() => Pe(43916)))]);
      return (0, Qe.g)(Me.SkyMaterial), ee.default
    }

    function be(ee) {
      return "lite" === (0, Ne.j)((0, Ne.f)(ee, !1)).choice && (0, ke.getWebGpuSupported)() && !de.k.getItem(Re.y)
    }

    function ve(ee) {
      be(ee) || De().catch((ee => {
        console.warn("Failed to prefetch noa's Babylon backend.", ee)
      }))
    }

    function ne(ee) {
      (0, Oe.d)((() => {
        be(ee) ? (0, Ee.n)().load().catch((ee => {
          console.warn("Failed to prefetch the Lite renderer.", ee)
        })) : ve(ee)
      }))
    }
  },
  41345: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      h: () => Ne
    });
    var Be = Pe(24),
      fe = Pe(36035),
      Ee = Pe(4166);

    function Ne(ee) {
      var Me;
      return null !== (Me = ee.parentElement) && void 0 !== Me ? Me : ee
    }

    function Qe(ee, Me) {
      if (ee.clientWidth <= 0 || ee.clientHeight <= 0 || fe.e.isHeld()) return null;
      const Pe = (0, Ee.o)(),
        [Ne, Qe] = Me.size(Pe);
      return (0, Ee.q)(Ne, Qe, Pe, Be.d.get("clientEscMenuOptions").pixelScale)
    }
  },
  41471: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      g: () => fe
    });
    const Be = 2.2;

    function fe(ee) {
      let Me = 0;
      return ee > 5 && (Me = .12 * Math.min(ee - 5, 15), ee > 20 && (Me += .01 * (ee - 20))), 1.4 + Me
    }
  },
  41457: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      f: () => Qe,
      i: () => Ee,
      m: () => ie,
      p: () => Fe,
      s: () => Ue,
      v: () => ge,
      x: () => ke
    });
    var Be = Pe(39545),
      fe = Pe(39826);
    const Ee = 0,
      Ne = 1,
      Qe = 18;

    function Fe(ee) {
      return !1 !== ee && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function ge(ee, Me) {
      return null !== ee && void 0 !== ee ? ee : Me
    }

    function Ue(ee, Me, Pe) {
      return Me && !Pe ? Math.max(1, ee / Qe) : 1
    }
    const Ke = new WeakMap;

    function ke(ee, Me, Pe, fe) {
      const Ee = ee.KJ.nBe(Pe),
        Ne = Ee.offset;
      Ne[0] = Ne[1] = Ne[2] = 0;
      const Qe = ee.KJ.nBe(Me);
      if (fe || !Qe || !Ee.mesh.isEnabled() || !Ee.mesh.isVisible) return 1;
      const Fe = ee.KJ.h_(Pe).i5,
        ge = ee.camera.Z5(),
        Ue = ee.camera.Pee(),
        ke = ge[0] - Fe[0],
        ie = ge[1] - Fe[1],
        de = ge[2] - Fe[2];
      if (-(Ue[0] * ke + Ue[1] * ie + Ue[2] * de) <= 0 || Math.hypot(ke, ie, de) < .1) return 1;
      const me = ee.SK.oW().getFrameId();
      let Oe = Ke.get(Qe);
      if (Oe || (Oe = {
          frame: -1,
          minimum: new Be.qd,
          maximum: new Be.qd,
          valid: !1
        }, Ke.set(Qe, Oe)), Oe.frame !== me)
        if (Oe.frame = me, Qe.Tfe) Oe.valid = ee.SK.cW.getObjectBounds(Qe.jW, Oe.minimum, Oe.maximum);
        else {
          Oe.minimum.XMe(1 / 0), Oe.maximum.XMe(-1 / 0), Oe.valid = !1;
          const ee = [Qe.mesh, ...Qe.mesh.getChildMeshes(!1)];
          for (const Me of ee) {
            if (!("getTotalVertices" in Me) || !Me.isEnabled() || !Me.isVisible || !Me.getTotalVertices()) continue;
            Me.computeWorldMatrix();
            const ee = Me.TY().boundingBox;
            Oe.minimum.minimizeInPlace(ee.minimumWorld), Oe.maximum.maximizeInPlace(ee.maximumWorld), Oe.valid = !0
          }
        } if (!Oe.valid) return 1;
      const Re = function(ee, Me, Pe, Be, fe) {
        const Ee = Me[0] - ee[0],
          Ne = Me[1] - ee[1],
          Qe = Me[2] - ee[2],
          Fe = Math.hypot(Ee, Ne, Qe),
          ge = -(fe[0] * Ee + fe[1] * Ne + fe[2] * Qe);
        if (Fe < .1 || ge <= 0) return 0;
        const Ue = (Math.abs(fe[0]) * (Be.x - Pe.x) + Math.abs(fe[1]) * (Be.y - Pe.y) + Math.abs(fe[2]) * (Be.z - Pe.z)) / 2,
          Ke = -(fe[0] * ((Pe.x + Be.x) / 2 - ee[0]) + fe[1] * ((Pe.y + Be.y) / 2 - ee[1]) + fe[2] * ((Pe.z + Be.z) / 2 - ee[2]));
        return Math.max(0, Math.min((Ke + Ue + .01) / ge, 2 * Ue / ge, 1 - .1 / ge))
      }(Fe, ge, Oe.minimum, Oe.maximum, ee.camera.Pee());
      for (let Be = 0; Be < 3; Be++) Ne[Be] = (ge[Be] - Fe[Be]) * Re;
      return 1 - Re
    }

    function ie(ee, Me) {
      const {
        mesh: Pe,
        offset: Be
      } = ee.KJ.nBe(Me), Ee = ee.KJ.h_(Me).i5, Ne = Ee[0] + Be[0], Qe = Ee[1] + Be[1], Fe = Ee[2] + Be[2];
      (0, fe.q)(Pe, Ne, Qe, Fe)
    }
  },
  41396: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke
    });
    var Be = Pe(39681),
      fe = Pe(39788),
      Ee = Pe(39771),
      Ne = Pe(39693),
      Qe = Pe(39686);

    function Fe(ee) {
      return `\n\t\t\t\t${(0,Qe.s)(ee,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Qe.A)(ee, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Qe.A)(ee, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Qe.m)(ee, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function ge(ee, Me) {
      let Pe = (0, Qe.yb)(ee, "skele" + (Me - 1));
      for (let fe = Me - 2; fe >= 0; fe--) Pe = (0, Qe.mb)(ee, `boneIdx == ${fe}`, (0, Qe.yb)(ee, `skele${fe}`), Pe);
      const Be = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Qe.A)(ee,"int","boneIdx",(0,Qe.ub)(ee,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Qe.A)(ee,"vec3","bone",Pe)}\n\t\t\t\t${(0,Qe.A)(ee,"vec2","pivot",(0,Qe.m)(ee,"vec2","0.0",`${(0,Qe.Ib)(ee,"position")}.z`))}\n\t\t\t\t${(0,Qe.Z)(ee)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Be}));`:`positionUpdated.yz += ${Be};`}\n\t\t`
    }

    function Ue(ee) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Qe.m)(ee,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Ke = {
        x: 0,
        y: 0,
        z: 0,
        sU(ee, Me) {
          return this.x = ee[Me], this.y = ee[Me + 1], this.z = ee[Me + 2], this
        }
      },
      ke = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ee, Me) => ({
          ...(0, Be.d)("CAPE"),
          BLOXD_CAPE_BONES: `${ee}`,
          BLOXD_CAPE_MAX_Y: (0, fe.tb)(Me)
        }),
        getUniforms(ee) {
          return (0, Ee.c)(function(ee) {
            const Me = [];
            for (let Pe = 0; Pe < ee; Pe++) Me.push({
              name: `skele${Pe}`,
              type: "highp vec3"
            });
            return Me
          }(this.skeleLen), "vertex", ee)
        },
        bind(ee) {
          for (let Me = 0; Me < this.skeleLen; Me++) ee.updateVector3(`skele${Me}`, Ke.sU(this.skele, 3 * Me))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ee, Me) {
          return "vertex" !== ee ? null : {
            CUSTOM_VERTEX_DEFINITIONS: Fe(Me),
            CUSTOM_VERTEX_UPDATE_POSITION: ge(Me, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Ue(Me)
          }
        }
      };
    (0, Ne.m)(ke)
  },
  41295: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue,
      e: () => Ke
    });
    var Be = Pe(39681),
      fe = Pe(39771),
      Ee = Pe(39686),
      Ne = Pe(39693);
    const Qe = "bloxdTextLodBias",
      Fe = [{
        name: Qe,
        type: "float"
      }],
      ge = "bloxdTextSample",
      Ue = {
        planes: -.5,
        boards: -.5
      },
      Ke = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Be.d)("TEXT_SAMPLER"),
        getUniforms: ee => (0, fe.c)(Fe, "fragment", ee),
        bind(ee) {
          ee.updateFloat(Qe, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ee, Me) {
          if ("fragment" !== ee) return null;
          const Pe = (0, Ee.I)(Me, `vec4 ${ge}(sampler2D s, vec2 uv, float bias)`, `fn ${ge}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Be = (0, Ee.I)(Me, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            fe = `${(0,Ee.S)(Me,"vDiffuseUV")} + uvOffset`,
            Ne = (0, Ee.I)(Me, `${ge}(diffuseSampler, ${fe}, ${(0,Ee.yb)(Me,Qe)})`, `${ge}(diffuseSampler, diffuseSamplerSampler, ${fe}, ${(0,Ee.yb)(Me,Qe)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Pe} {\n\t\t\t\t\t${(0,Ee.A)(Me,"vec4","texel",Be)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Ee.m)(Me,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Ee.m)(Me,"vec3","0.0")}, ${(0,Ee.m)(Me,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Ee.B)(Me)]: `baseColor = ${Ne};`
          }
        }
      };
    (0, Ne.m)(Ke)
  },
  41340: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ge,
      g: () => Qe,
      h: () => Fe
    });
    var Be = Pe(39822),
      fe = Pe(39712);
    const Ee = new Set;
    let Ne = null;

    function Qe(ee) {
      Ne = ee
    }

    function Fe(ee) {
      if (!Ne) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new Ne("sky", ee)
    }

    function ge(ee, Me, Pe) {
      if (!(0, Be.g)(ee)) return void ee.material.forceCompilation(ee, Me);
      const Ne = () => {
        if (ee.mG()) return void Ee.delete(ee);
        const Be = (0, fe.pb)(ee.material);
        if (![null === Be || void 0 === Be ? void 0 : Be.diffuseTexture, null === Be || void 0 === Be ? void 0 : Be.opacityTexture, null === Be || void 0 === Be ? void 0 : Be.emissiveTexture, null === Be || void 0 === Be ? void 0 : Be.reflectionTexture].every((ee => !ee || Pe.prepareTexture(ee)))) return Ee.add(ee), void setTimeout(Ne, 16);
        Ee.delete(ee), Me()
      };
      Ne()
    }
  },
  41454: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ye,
      d: () => MM,
      h: () => ze,
      k: () => iM,
      l: () => gM,
      o: () => FM,
      s: () => qe,
      t: () => te,
      w: () => pe,
      z: () => NM,
      C: () => dM
    });
    var Be = Pe(1355),
      fe = Pe(1415),
      Ee = Pe(340),
      Ne = Pe(651),
      Qe = Pe(2389),
      Fe = Pe(1593),
      ge = Pe(5451),
      Ue = Pe(5480),
      Ke = Pe(2595),
      ke = Pe(39738),
      ie = Pe(39734),
      de = Pe(40388),
      me = Pe(39996),
      Oe = Pe(39862),
      Re = Pe(39659),
      ue = Pe(41457),
      Ze = Pe(40412),
      Se = Pe(41292),
      re = Pe(39702),
      Ie = Pe(39795),
      De = Pe(666),
      be = Pe(1426),
      ve = Pe(2273),
      ne = Pe(4603),
      Ae = Pe(4601),
      ae = Pe(2329),
      oe = Pe(24),
      we = Pe(10271),
      Je = Pe(5434),
      Xe = Pe(5458),
      le = Pe(5466);

    function Ge(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
      for (const Fe of [-1, 1])
        for (const Ee of [-1, 1]) Ve(ee, Me, Pe + Qe * Fe, Be + Qe * Ee, fe, Ne);
      Ve(ee, Me, Pe, Be, fe, Ee)
    }

    function Ve(ee, Me, Pe, Be, fe, Ee) {
      ee.save(), ee.translate(Pe, Be), ee.scale(fe, fe), ee.fillStyle = Ee, ee.fill(Me), ee.restore()
    }
    var ye = Pe(38450),
      Le = Pe(38461);
    const Ce = Object.create(null),
      We = Object.create(null),
      Ye = {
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
      Te = {
        text: ee => `bolder ${ee}px 'Jetbrains Mono'`
      },
      xe = 41,
      He = Ye.DEFAULT_FONT_SIZE + Ye.VERTICAL_PADDING / 2;

    function qe(ee, Me) {
      return ee.flatMap((ee => {
        var Pe;
        if ("object" === typeof ee && "chatTag" in ee) return [ee];
        if (ce(ee)) return [ee];
        if ((0, Ee.Qb)(ee)) return [{
          str: ""
        }];
        if ((0, Ee.Nb)(ee)) {
          const Pe = (0, we.b)(ee.action);
          if (Pe) {
            var Ne;
            const Be = ee.style;
            return [{
              icon: (0, we.c)(Pe),
              style: {
                fontSize: null !== (Ne = null === Be || void 0 === Be ? void 0 : Be.fontSize) && void 0 !== Ne ? Ne : `${Me}px`,
                opacity: null === Be || void 0 === Be ? void 0 : Be.opacity
              }
            }]
          }
          const Be = (0, ae.p)(ee.action, oe.d.get("isTouchScreen")),
            fe = (0, ae.o)(ee.action);
          null === Be && null === fe && console.warn(`No key binding found for action: ${ee.action}`), ee = {
            str: null !== Be && void 0 !== Be ? Be : (0, ae.m)(fe),
            style: ee.style
          }
        }
        let Qe;
        return Qe = "string" !== typeof ee && "str" in ee ? ee : {
            str: ee
          }, null !== (Pe = Qe.style) && void 0 !== Pe && Pe.fontSize ? Qe.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Qe.style ? Qe.style.fontSize = `${Me}px` : Qe.style = {
            fontSize: `${Me}px`
          },
          function(ee) {
            if ("object" !== typeof ee.str || !("translationKey" in ee.str)) return [ee];
            const Me = fe.e.get().getCurrentLanguageCode(),
              Pe = (0, Be.m)(ee.str.params, ve.c.shown),
              Ee = (0, Be.u)(Me, ee.str.translationKey, Pe);
            if (Ee.every((ee => "string" === typeof ee))) return [ee];
            return Ee.map((Me => "string" === typeof Me ? {
              str: Me,
              style: ee.style
            } : {
              icon: Me.icon,
              style: {
                fontSize: ee.style.fontSize,
                opacity: ee.style.opacity
              }
            }))
          }(Qe)
      }))
    }

    function ze(ee) {
      const Me = Object.keys(ee).length;
      return {
        width: Ye.EFFECT_ICON_SIZE * Me,
        height: Me > 0 ? Ye.EFFECT_ICON_SIZE : 0
      }
    }

    function pe(ee) {
      return ee && void 0 !== ee.str
    }

    function ce(ee) {
      return ee && "object" === typeof ee && "icon" in ee && !("mainRGB" in ee)
    }

    function je(ee) {
      return ee && "object" === typeof ee && "mainRGB" in ee
    }

    function se(ee) {
      var Me, Pe;
      const Be = null !== (Me = pe(ee) ? null === (Pe = ee.style) || void 0 === Pe ? void 0 : Pe.fontSize : void 0) && void 0 !== Me ? Me : `${Ye.DEFAULT_FONT_SIZE}px`;
      return Te.text(Number(Be.replace("px", "")))
    }

    function he(ee) {
      var Me;
      const Pe = null !== (Me = Object.hasOwn(Le.b, ee) ? Le.b[ee] : null) && void 0 !== Me ? Me : (0, Fe.c)(ee, (0, Fe.n)(ee));
      return Pe || console.warn(`Unknown rank icon "${ee}" \u2014 not in the bundled Font Awesome subset.`), Pe
    }

    function te(ee) {
      return je(ee) ? "" : eM(ee)
    }

    function eM(ee) {
      if (!pe(ee)) return "";
      if ("string" === typeof ee.str) return ee.str;
      if ("translationKey" in ee.str) {
        const Me = fe.e.get().getCurrentLanguageCode(),
          Pe = (0, Be.m)(ee.str.params, ve.c.shown);
        return (0, Be.v)(Me, ee.str.translationKey, Pe)
      }
      return "entityName" in ee.str ? (0, be.g)(ee.str.entityName, ve.c.shown) : ""
    }

    function MM(ee, Me) {
      if ((0, De.M)(ee) || 0 === ee.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let Pe = 0;
      for (const Ne of ee) {
        const ee = kM(Ne);
        Pe = Math.max(Pe, ee)
      }
      const Be = Pe + Ye.VERTICAL_PADDING,
        fe = [];
      let Ee = 0;
      Ee += fM(void 0, ee[0]);
      for (let Ne = 0; Ne < ee.length; Ne++) {
        const Pe = ee[Ne],
          Be = {
            x: Ee,
            width: 0
          };
        Ee += PM(Pe, Me), Ee += fM(Pe, ee[Ne + 1]), Be.width = Ee - Be.x, fe.push(Be)
      }
      return {
        width: Ee,
        height: Be,
        sizeCache: fe
      }
    }

    function PM(ee, Me) {
      if (ce(ee)) return kM(ee);
      if (je(ee)) return ee.icon === Ne.k ? He * Qe.e : function(ee) {
        const Me = he(ee);
        if (!Me) return xe;
        const [Pe, Be] = Me.icon;
        return xe * (Pe / Be)
      }(ee.icon) + Ye.HORIZONTAL_PADDING;
      const Pe = se(ee);
      return function(ee, Me, Pe) {
        return Pe.font = Me, Pe.measureText(ee).width
      }(eM(ee), Pe, Me)
    }

    function BM(ee) {
      return pe(ee) || ce(ee)
    }

    function fM(ee, Me) {
      const Pe = BM(ee),
        Be = BM(Me);
      return void 0 === ee && !Be || !Pe && void 0 === Me ? 0 : Pe !== Be ? .5 * Ye.HORIZONTAL_PADDING : 0
    }
    let EM;

    function NM() {
      return EM ??= document.createElement("canvas").getContext("2d"), EM
    }
    const QM = () => 0;

    function FM(ee, Me, Pe, Be, fe) {
      let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : QM;
      Me += fM(void 0, ee[0]);
      for (let Ne = 0; Ne < ee.length; Ne++) {
        const Qe = ee[Ne],
          Fe = gM(Qe, Me, Pe, Be, fe, void 0, Ee);
        Me += 0 === Fe ? 0 : Fe + fM(Qe, ee[Ne + 1])
      }
    }

    function gM(ee, Me, Pe, Be, fe, Fe) {
      var ie;
      let de = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : QM;
      if (ce(ee)) {
        const Be = kM(ee);
        return function(ee, Me, Pe, Be, fe) {
          var Ne;
          let Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : QM;
          const Fe = (0, ke.f)(fe);
          Pe += Ye.VERTICAL_PADDING / 2;
          const ie = Qe(),
            de = (0, we.g)(ee.icon),
            me = (0, ye.i)(ee.icon);
          if (me) {
            var Oe;
            const fe = null !== (Oe = (0, Ee.rc)(ee.style)) && void 0 !== Oe ? Oe : "white";
            return void
            function(ee, Me, Pe, Be, fe, Ee, Ne) {
              let {
                width: Qe,
                height: Fe,
                path: ge
              } = Me;
              const Ue = fe / Math.max(Qe, Fe);
              Ge(ee, new Path2D(ge), Pe + (fe - Qe * Ue) / 2, Be + (fe - Fe * Ue) / 2, Ue, Ee, "black", Ne)
            }(Fe, me, Me, Pe, Be, fe, Ye.TEXT_SHADOW_WIDTH)
          }
          const Re = ee => {
            if (ie === Qe())
              if (Fe.imageSmoothingEnabled = de, de && ee.width > ee.height) {
                const fe = Be * ee.height / ee.width;
                Fe.drawImage(ee, Me, Pe + (Be - fe) / 2, Be, fe)
              } else Fe.drawImage(ee, Me, Pe, Be, Be)
          };
          if (We[ee.icon]) return void Re(We[ee.icon]);
          if (Ce[ee.icon]) {
            const Me = Ce[ee.icon];
            if (Me.complete) return void Re(Me)
          }
          const ue = (0, Je.g)(ee.icon, Be);
          if (ue) return void Re(ue);
          const Ze = function(ee) {
              const Me = (0, we.f)(ee);
              if (null !== Me) return {
                url: Me,
                type: "padGlyph"
              };
              if (ge.b.includes(ee)) return {
                url: Ae.e.getTexture(ee, ne.i.ICON).url,
                type: "ingameIcon"
              };
              {
                var Pe;
                const Me = null === (Pe = Ke.l.itemsClient[ee]) || void 0 === Pe ? void 0 : Pe.type;
                return KM.includes(Me) ? (console.error(new Error(`Invalid icon type ${Me} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, Xe.b)(Me) ? {
                  url: "",
                  type: Me
                } : "GrayscaleArmour" === Me || Ue.d[ee] ? {
                  url: (0, le.g)(ee),
                  type: Me,
                  tint: (0, Ue.h)(ee)
                } : {
                  url: (0, le.g)(ee),
                  type: Me
                }
              }
            }(ee.icon),
            re = Ze.tint;
          let Ie = Ze.url;
          if ((0, Xe.b)(null === (Ne = Ke.l.itemsClient[ee.icon]) || void 0 === Ne ? void 0 : Ne.type)) {
            const Me = ee.icon;
            if (!Ke.l.itemsClient[Me].itemTexture) return void(0, Je.e)(Me, Be).then((ee => {
              Re(ee), (0, Se.m)(fe)
            }), (() => {}));
            Ie = (0, le.g)(Me)
          }
          if (!Ie) return;
          const De = new Image;
          de && (De.crossOrigin = "anonymous");
          if (De.src = Ie, re) return void(De.onload = () => {
            const Me = function(ee, Me) {
              let [Pe, Be, fe] = Me;
              const Ee = document.createElement("canvas");
              Ee.width = ee.naturalWidth, Ee.height = ee.naturalHeight;
              const Ne = Ee.getContext("2d", {
                willReadFrequently: !0
              });
              return Ne.drawImage(ee, 0, 0), Ne.globalCompositeOperation = "multiply", Ne.fillStyle = `rgb(${Pe}, ${Be}, ${fe})`, Ne.fillRect(0, 0, Ee.width, Ee.height), Ne.globalCompositeOperation = "destination-in", Ne.drawImage(ee, 0, 0), Ee
            }(De, re);
            We[ee.icon] = Me, Re(Me), (0, Se.m)(fe)
          });
          Ce[ee.icon] = De, De.onload = () => {
            Re(De), (0, Se.m)(fe)
          }
        }(ee, Me, Pe, Be, fe, de), Be
      }
      const me = (0, ke.f)(fe);
      if (je(ee)) {
        const fe = null !== Fe && void 0 !== Fe ? Fe : PM(ee, me);
        return function(ee, Me, Pe, Be, fe, Ee) {
          var Fe, ge;
          if (ee.icon === Ne.k) return void(0, Qe.i)(Ee, Me, Pe + (fe - He) / 2, He);
          Ee.fillStyle = ee.mainRGB, Ee.fillRect(Me, Pe, Be, fe);
          const Ue = he(ee.icon);
          if (!Ue) return;
          const Ke = (null === (Fe = ee.nameTag) || void 0 === Fe ? void 0 : Fe.iconRGB) || "white",
            ke = (null === (ge = ee.nameTag) || void 0 === ge ? void 0 : ge.iconShadowRGB) || "black",
            [ie, de, , , me] = Ue.icon,
            Oe = "string" === typeof me ? me : me.join(" "),
            Re = xe / de,
            ue = Me + (Be - ie * Re) / 2,
            Ze = Pe + (fe - xe) / 2,
            Se = Ee;
          Ge(Se, new Path2D(Oe), ue, Ze, Re, Ke, ke, Ye.TEXT_SHADOW_WIDTH)
        }(ee, Me, Pe, fe, Be, me), fe
      }
      const Oe = eM(ee);
      if (0 === Oe.length) return 0;
      const Re = se(ee);
      me.font = Re;
      const ue = null !== Fe && void 0 !== Fe ? Fe : PM(ee, me),
        Ze = pe(ee) && null !== (ie = (0, Ee.rc)(ee.style)) && void 0 !== ie ? ie : "white";
      let re = Pe + Be;
      return re -= Ye.VERTICAL_PADDING, re += pe(ee) ? 5 : 0,
        function(ee, Me, Pe, Be, fe, Ee, Ne) {
          let Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Ye.TEXT_SHADOW_WIDTH;
          for (const Fe of [-1, 1])
            for (const fe of [-1, 1]) UM(Ne, ee, Me + Qe * Fe, Pe + Qe * fe, Be, Ee);
          UM(Ne, ee, Me, Pe, Be, fe)
        }(Oe, Me, re, Re, Ze, "black", me), ue
    }

    function UM(ee, Me, Pe, Be, fe, Ee) {
      ee.font = fe, ee.fillStyle = Ee, ee.fillText(Me, Pe, Be)
    }
    const KM = ["Gun"];

    function kM(ee) {
      if (pe(ee) || ce(ee)) {
        var Me, Pe;
        const Be = null !== (Me = null === (Pe = ee.style) || void 0 === Pe ? void 0 : Pe.fontSize) && void 0 !== Me ? Me : `${Ye.DEFAULT_FONT_SIZE}px`;
        return Number(Be.replace("px", "")) || Ye.DEFAULT_FONT_SIZE
      }
      return Ye.DEFAULT_FONT_SIZE
    }

    function iM(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Ne = ee.SK.oW(),
        Qe = (0, Se.h)(ee, `${Pe}Tex`, Be, fe, {
          mipped: ie.f.nearestLinearMipLinear,
          unmipped: ie.f.nearestLinearMipNearest
        }),
        Fe = (0, de.o)(ee.SK, Pe, (0, me.g)({
          width: 1,
          height: 1
        }));
      Fe.metadata = new ee.SK.EO, Fe.metadata[Oe.H] = !0, Fe.billboardMode = Re.e.BILLBOARDMODE_ALL, Fe.renderingGroupId = ue.b;
      const ge = ee.KJ.add([0, 0, 0], 1, 1, Fe, [0, 0, 0]);
      let Ue;
      ee.KJ.rY(ge, ee.KJ.names.QJ, {
        Dd: Me
      });
      const {
        mirror: Ke
      } = (0, re.c)({
        name: `${Pe}Mat`,
        PO: Ne,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, Se.i)(Qe)
        },
        features: Me => {
          (0, Se.e)(Me, "planes"), Ue = (0, Ie.e)(Me, ee.SK, Ee ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return Fe.material = Ke, Ee ? ee.KJ.nBe(ge).bge = !1 : (0, Ze.h)(Fe), Fe.zW.add((() => {
        Ke.dispose(!1, !0)
      })), {
        planeEId: ge,
        plane: Fe,
        texture: Qe,
        lightState: Ue
      }
    }

    function dM(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fe = (0, ue.p)(Me, Pe, Be);
      return ee.renderingGroupId = fe ? ue.b : ue.i, fe
    }
  },
  41292: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge,
      h: () => Ne,
      i: () => Fe,
      m: () => Qe
    });
    var Be = Pe(39738),
      fe = Pe(39712),
      Ee = Pe(41295);

    function Ne(ee, Me, Pe, fe, Ee) {
      const Ne = function(ee) {
          return !ee.SK.engine.needPOTTextures
        }(ee),
        Qe = Ne ? Ee.mipped : Ee.unmipped;
      return (0, Be.i)(ee.SK.oW(), Me, {
        width: Pe,
        height: fe,
        mipmaps: Ne,
        samplingMode: Qe,
        hasAlpha: !0
      })
    }

    function Qe(ee) {
      (0, Be.O)(ee, !0, !ee.sampler.noMipmap)
    }

    function Fe(ee) {
      return {
        diffuseTexture: ee,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: fe.u.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: fe.d.premultiplied,
        forceDepthWrite: !0
      }
    }

    function ge(ee, Me) {
      ee.diffuseTexture.sampler.noMipmap || (0, fe.y)(ee, Ee.e, {
        lodBias: Ee.b[Me]
      })
    }
  },
  41350: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return "object" === typeof ee && null !== ee ? Object.assign(ee, {
        startStep: Me
      }) : ee
    }

    function fe(ee) {
      return "object" === typeof ee && null !== ee && "startStep" in ee ? ee.startStep : null
    }
    Pe.d(Me, {
      c: () => fe,
      g: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);