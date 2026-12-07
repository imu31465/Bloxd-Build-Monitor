export const id = 312;
export const ids = [312];
export const modules = {
  42485: (bb, Lb, Qb) => {
    var Yb = {
      "./cape_cow_cream.png": 30143,
      "./cape_cow_normal.png": 30148,
      "./cape_creator_level1.png": 30154,
      "./cape_creator_level2.png": 30156,
      "./cape_creator_level3.png": 30162,
      "./cape_gift.png": 30169,
      "./cape_none.png": 30171,
      "./cape_pig.png": 30180,
      "./cape_sheep.png": 30185,
      "./cape_super.png": 30190,
      "./cape_super_inverted.png": 30199,
      "./cape_youtuber.png": 30202
    };

    function Vb(bb) {
      var Lb = Hb(bb);
      return Qb(Lb)
    }

    function Hb(bb) {
      if (!Qb.o(Yb, bb)) {
        var Lb = new Error("Cannot find module '" + bb + "'");
        throw Lb.code = "MODULE_NOT_FOUND", Lb
      }
      return Yb[bb]
    }
    Vb.keys = function() {
      return Object.keys(Yb)
    }, Vb.resolve = Hb, bb.exports = Vb, Vb.id = 42485
  },
  42849: (bb, Lb, Qb) => {
    function Yb(bb) {
      return void 0 === bb ? void 0 : [bb[0], bb[1], bb[2]]
    }

    function Vb(bb) {
      const Lb = bb.particles;
      return {
        opts: {
          texture: Lb.texture,
          capacity: Lb.capacity,
          minLifeTime: Lb.minLifeTime,
          maxLifeTime: Lb.maxLifeTime,
          minSize: Lb.minSize,
          maxSize: Lb.maxSize,
          minEmitPower: Lb.minEmitPower,
          maxEmitPower: Lb.maxEmitPower,
          emitRate: Lb.emitRate,
          gravity: Yb(Lb.gravity),
          dir1: Yb(Lb.dir1),
          dir2: Yb(Lb.dir2),
          colorGradients: Lb.colorGradients,
          blendMode: Lb.blendMode
        },
        half: [Lb.width / 2, Lb.height / 2, Lb.depth / 2]
      }
    }
    Qb.d(Lb, {
      e: () => Vb
    })
  },
  42845: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      g: () => Yb
    });
    const Yb = 130,
      Vb = {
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
  42837: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      e: () => mb,
      h: () => fb,
      l: () => Fb
    });
    var Yb = Qb(134),
      Vb = Qb(2891),
      Hb = Qb(42845);
    const Sb = ["hat", "head"];
    class rb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = bb, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Xk = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(bb) {
        var Lb;
        const {
          feet: Qb,
          heading: Yb,
          tuning: Vb
        } = bb, Hb = Math.min(Math.max(bb.dt, 0), .1), {
          pose: Sb,
          Xk: rb,
          target: mb
        } = this;
        if (this.started && Hb > 0) {
          const bb = Math.hypot(Qb[0] - this.lastFeet[0], Qb[1] - this.lastFeet[1], Qb[2] - this.lastFeet[2]);
          this.speed += (bb / Hb - this.speed) * Math.min(Hb / .15, 1)
        }
        this.lastFeet[0] = Qb[0], this.lastFeet[1] = Qb[1], this.lastFeet[2] = Qb[2];
        const Ab = this.speed > .3;
        this.stillS = Ab ? 0 : this.stillS + Hb;
        const wb = this.stillS >= .6 && !this.tricking(Vb) ? "perched" : "flying";
        "flying" === wb && "perched" === Sb.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Hb, this.stepTrick(Vb, "flying" === wb && Ab && this.sinceTakeOffS >= .4, Hb), Sb.mode = wb, Sb.moving = Ab;
        const Xb = Math.sin(Yb),
          Gb = Math.cos(Yb);
        "perched" === wb ? (Fb(mb, Qb, Vb.perchOffset, Xb, Gb), mb[1] += bb.headTopY - Qb[1]) : (Fb(mb, Qb, Vb.followOffset, Xb, Gb), mb[1] += fb(Vb, bb.timeS));
        const {
          pos: Tb
        } = Sb, kb = Math.hypot(mb[0] - Tb[0], mb[1] - Tb[1], mb[2] - Tb[2]);
        if (!this.started || kb > 8 || "perched" === wb && (this.perchLocked || kb < .05)) this.perchLocked = this.started && "perched" === wb, Tb[0] = mb[0], Tb[1] = mb[1], Tb[2] = mb[2], rb[0] = rb[1] = rb[2] = 0;
        else {
          const bb = Vb.followStiffness;
          for (let Lb = 0; Lb < 3; Lb++) rb[Lb] += (bb * bb * (mb[Lb] - Tb[Lb]) - 2 * bb * rb[Lb]) * Hb, Tb[Lb] += rb[Lb] * Hb
        }
        const ib = Yb + Vb.yawOffset;
        var ab;
        return this.started ? Sb.yaw += ((ab = ib - Sb.yaw) - 2 * Math.PI * Math.round(ab / (2 * Math.PI))) * Math.min(8 * Hb, 1) : Sb.yaw = ib, this.started = !0, Sb.seated = "perched" === wb && this.perchLocked, Sb.clip = null === (Lb = Vb.clips) || void 0 === Lb ? void 0 : Lb[this.QV(wb, Vb)], Sb
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(bb) {
        return void 0 !== bb.trick && this.trickS < bb.trick.lengthS
      }
      stepTrick(bb, Lb, Qb) {
        var Yb;
        this.trickS += Qb;
        const {
          trick: Vb
        } = bb;
        Vb && void 0 !== (null === (Yb = bb.clips) || void 0 === Yb ? void 0 : Yb.trick) && Lb && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Vb)), this.untilTrickS -= Qb, this.untilTrickS <= 0 && !this.tricking(bb) && (this.trickS = 0, this.untilTrickS = this.trickGap(Vb)))
      }
      trickGap(bb) {
        let {
          minGapS: Lb,
          maxGapS: Qb
        } = bb;
        return Lb + (Qb - Lb) * this.random()
      }
      QV(bb, Lb) {
        return "perched" === bb ? this.perchLocked ? "perch" : "land" : this.tricking(Lb) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function fb(bb, Lb) {
      return bb.bobAmplitude * Math.sin(2 * Math.PI * bb.bobHz * Lb)
    }

    function mb(bb, Lb) {
      let Qb = Hb.g;
      for (const rb of Sb) {
        const Sb = bb[rb];
        if (void 0 === Sb) continue;
        const fb = (0, Yb.b)(Hb.d[rb], Sb);
        void 0 !== fb && fb > Qb && !Ab((0, Yb.b)(Vb.e[rb], Sb), Lb) && (Qb = fb)
      }
      return (Qb - Hb.g) / 64
    }

    function Ab(bb, Lb) {
      var Qb;
      const Yb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.attachments) && void 0 !== Qb ? Qb : [];
      return Yb.length > 0 && Yb.every((bb => {
        var Qb, Yb;
        return null !== (Qb = null === (Yb = bb.hideOnArmourPartsEquip) || void 0 === Yb ? void 0 : Yb.some(Lb)) && void 0 !== Qb && Qb
      }))
    }

    function Fb(bb, Lb, Qb, Yb, Vb) {
      const [Hb, Sb, rb] = Qb;
      bb[0] = Lb[0] + Hb * Vb + rb * Yb, bb[1] = Lb[1] + Sb, bb[2] = Lb[2] - Hb * Yb + rb * Vb
    }
  },
  42545: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(453),
      Vb = Qb.n(Yb);
    const Hb = [0, 0, 0];

    function Sb(bb, Lb, Qb, Yb, Sb, rb) {
      const fb = Yb ? bb.cameraRotationOffset : Vb().ZERO;
      Vb().set(Hb, Sb[0], Sb[1], 0), Vb().Qk(Hb, Hb, Vb().ZERO, bb.TF + bb.rk[2] + fb[2]), Vb().bk(Hb, Hb, Vb().ZERO, Qb + bb.rk[0] + fb[0]), Vb().Lk(Hb, Hb, Vb().ZERO, Lb + bb.rk[1] + fb[1]), Vb().add(rb, rb, Hb)
    }
  },
  42829: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(40620),
      Vb = Qb(41460);

    function Hb(bb, Lb) {
      var Qb;
      bb.blendMode = Lb.blendMode, bb.minLifeTime = Lb.minLifeTime, bb.maxLifeTime = Lb.maxLifeTime, bb.minSize = Lb.minSize, bb.maxSize = Lb.maxSize, bb.minEmitPower = Lb.minEmitPower, bb.maxEmitPower = Lb.maxEmitPower;
      const Hb = null !== (Qb = Lb.gravity) && void 0 !== Qb ? Qb : [0, 0, 0];
      bb.gravity = new Yb.jG(Hb[0], Hb[1], Hb[2]);
      for (const Yb of Lb.colorGradients) bb.addColorGradient(Yb.timeFraction, (0, Vb.j)(Yb.minColor), Yb.maxColor ? (0, Vb.j)(Yb.maxColor) : void 0)
    }
  },
  42404: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Nb,
      f: () => zb,
      j: () => xb,
      k: () => gb,
      n: () => Jb,
      o: () => lb
    });
    var Yb = Qb(430),
      Vb = Qb(42424),
      Hb = Qb(4832),
      Sb = Qb(4839),
      rb = Qb(42411),
      fb = Qb(42419),
      mb = Qb(23),
      Ab = Qb(116),
      Fb = Qb(4991),
      wb = Qb(111),
      Xb = Qb(802),
      Gb = Qb(40),
      Tb = Qb(1005),
      kb = Qb(5622),
      ib = Qb(789);
    const ab = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function lb(bb) {
      var Lb;
      const Qb = null !== (Lb = Ab.currentUrl.getSearchParam(bb)) && void 0 !== Lb ? Lb : Gb.j.getItem(bb);
      return null === Qb || void 0 === Qb || "" === Qb ? null : "0" !== Qb && "false" !== Qb && !1 !== Qb && 0 !== Qb
    }
    async function Nb(bb, Lb) {
      (0, Hb.D)(null);
      const Qb = (0, Sb.k)((0, Sb.g)(Lb.useWebGpu, !0));
      (0, wb.setWebGpuRequested)("lite" === Qb.requested && (0, wb.getWebGpuSupported)());
      const rb = (0, Sb.d)(Qb.source);
      null !== rb && console.info(`Renderer: ${Qb.requested} from ${rb}`), null !== Qb.fallbackReason && console.warn(`Renderer: ${Qb.fallbackReason}`);
      let Ab = Qb.fallbackReason;
      if ("webgl2" !== Qb.choice) {
        const rb = await async function(bb, Lb, Qb, Sb) {
          const rb = await (0, wb.probeWebGpuAdapter)();
          if ("usable" !== rb) return (0, wb.setWebGpuFallbackReason)(rb), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (Qb && !0 !== Gb.j.getItem(Yb.qc)) {
            if (!0 === Gb.j.getItem(ib.S)) return (0, wb.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), ib.h;
            if (!Lb.packForcesWebGpu && !0 === Gb.j.getItem(ib.H)) return (0, wb.setWebGpuFallbackReason)(ib.c), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), ib.d;
            if (await (0, Tb.l)(), (0, Tb.f)()) return (0, wb.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), Tb.c
          }
          let Ab = "load_failed";
          try {
            const {
              create: Qb
            } = await (0, Hb.q)(Sb).load();
            Ab = "start_failed";
            const Yb = mb.c.antiAliasingOnWebGpuAdapter((0, Xb.j)()),
              Vb = (0, fb.d)(bb),
              rb = (0, fb.b)(Vb, {
                size: bb => (0, Fb.i)(Vb, bb)
              });
            return await Qb(bb, {
              K4: Yb,
              sceneDepth: Lb.sceneDepth,
              sunShadow: Lb.sunShadow,
              bufferSize: rb
            })
          } catch (kb) {
            const bb = (0, Vb.c)(kb);
            (0, wb.setWebGpuFallbackReason)(bb ? ab[bb] : Ab);
            const Lb = null === kb || void 0 === kb ? void 0 : kb.fallbackReason;
            return "string" === typeof Lb ? (console.warn(`Lite could not start, falling back to WebGL: ${String(kb)}`), Lb) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", kb), "it failed to start (see the console)")
          }
        }(bb, Lb, "setting" === Qb.source, Qb.choice);
        if ("lite" === Qb.choice && Gb.j.setItem(ib.x, "string" === typeof rb), "string" !== typeof rb) return mb.c.followGameGpu((0, Xb.j)(), rb.sampleCount > 1), (0, wb.setWebGpuFallbackReason)("none"), (0, Sb.n)(Qb), (0, Hb.D)(rb), {
          lite: rb
        };
        Ab = (0, Sb.b)(Qb.choice, [rb]), bb.replaceWith(bb.cloneNode(!1))
      } else "lite" === Qb.requested ? (0, wb.setWebGpuFallbackReason)("load_failed") : "default" === Qb.source && Lb.webGpuDefaultOffReason ? (0, wb.setWebGpuFallbackReason)(Lb.webGpuDefaultOffReason) : (0, wb.setWebGpuFallbackReason)("not_requested");
      return (0, Sb.n)({
        ...Qb,
        choice: "webgl2",
        fallbackReason: Ab
      }), mb.c.followGameGpu(null), {
        lite: null
      }
    }

    function sb() {
      return Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(57184)))
    }
    async function xb() {
      return (await sb()).createSceneParticleSystem
    }
    async function zb() {
      Promise.all([Qb.e(322), Qb.e(664)]).then((() => Qb(57264))).then((bb => {
        bb.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [bb, Lb] = await Promise.all([sb(), Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(57271))), Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(45227)))]);
      return (0, rb.d)(Lb.SkyMaterial), bb.default
    }

    function Pb(bb) {
      return "lite" === (0, Sb.k)((0, Sb.g)(bb, !1)).choice && (0, wb.getWebGpuSupported)() && !Gb.j.getItem(ib.x)
    }

    function gb(bb) {
      Pb(bb) || zb().catch((bb => {
        console.warn("Failed to prefetch noa's Babylon backend.", bb)
      }))
    }

    function Jb(bb) {
      (0, kb.g)((() => {
        Pb(bb) ? (0, Hb.n)().load().catch((bb => {
          console.warn("Failed to prefetch the Lite renderer.", bb)
        })) : gb(bb)
      }))
    }
  },
  42419: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      d: () => Sb
    });
    var Yb = Qb(23),
      Vb = Qb(36726),
      Hb = Qb(4991);

    function Sb(bb) {
      var Lb;
      return null !== (Lb = bb.parentElement) && void 0 !== Lb ? Lb : bb
    }

    function rb(bb, Lb) {
      if (bb.clientWidth <= 0 || bb.clientHeight <= 0 || Vb.b.isHeld()) return null;
      const Qb = (0, Hb.l)(),
        [Sb, rb] = Lb.size(Qb);
      return (0, Hb.o)(Sb, rb, Qb, Yb.c.get("clientEscMenuOptions").pixelScale)
    }
  },
  42558: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      g: () => Vb
    });
    const Yb = 2.2;

    function Vb(bb) {
      let Lb = 0;
      return bb > 5 && (Lb = .12 * Math.min(bb - 5, 15), bb > 20 && (Lb += .01 * (bb - 20))), 1.4 + Lb
    }
  },
  42538: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      d: () => fb,
      f: () => Sb,
      h: () => kb,
      i: () => Gb,
      k: () => mb,
      l: () => Fb,
      o: () => Ab,
      q: () => Tb
    });
    var Yb = Qb(40620),
      Vb = Qb(40893),
      Hb = Qb(42545);
    const Sb = 0,
      rb = 1,
      fb = 18;

    function mb(bb) {
      return !1 !== bb && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function Ab(bb, Lb) {
      return null !== bb && void 0 !== bb ? bb : Lb
    }

    function Fb(bb, Lb, Qb) {
      return Lb && !Qb ? Math.max(1, bb / fb) : 1
    }
    const wb = new WeakMap,
      Xb = [0, 0, 0];

    function Gb(bb) {
      const Lb = bb.camera,
        Qb = Math.min(Lb.oLb, Lb.qLb),
        Yb = 0 !== Qb ? Lb.ULb() : bb.OE.pLb(Lb.eLb).ZLb,
        Vb = Qb * bb.bloxd.vLb(bb.i_),
        Sb = Lb.HQb();
      for (let Hb = 0; Hb < 3; Hb++) Xb[Hb] = Yb[Hb] - Sb[Hb] * Vb;
      return (0, Hb.c)(Lb, Lb.heading, Lb.pitch, 0 !== Qb, bb.eF.XQb().GQb, Xb), Xb
    }

    function Tb(bb, Lb, Qb, Vb) {
      const Hb = bb.OE.iHb(Qb),
        Sb = Hb.offset;
      Sb[0] = Sb[1] = Sb[2] = 0;
      const rb = bb.OE.iHb(Lb);
      if (Vb || !rb || !Hb.mesh.isEnabled() || !Hb.mesh.isVisible) return 1;
      const fb = bb.OE.pLb(Qb).ZLb,
        mb = Gb(bb),
        Ab = bb.camera.HQb(),
        Fb = mb[0] - fb[0],
        Xb = mb[1] - fb[1],
        Tb = mb[2] - fb[2];
      if (-(Ab[0] * Fb + Ab[1] * Xb + Ab[2] * Tb) <= 0 || Math.hypot(Fb, Xb, Tb) < .1) return 1;
      const kb = bb.eF.N_().getFrameId();
      let ib = wb.get(rb);
      if (ib || (ib = {
          frame: -1,
          minimum: new Yb.jG,
          maximum: new Yb.jG,
          valid: !1
        }, wb.set(rb, ib)), ib.frame !== kb)
        if (ib.frame = kb, rb.ESb) ib.valid = bb.eF.e_.getObjectBounds(rb.p_, ib.minimum, ib.maximum);
        else {
          ib.minimum.sYb(1 / 0), ib.maximum.sYb(-1 / 0), ib.valid = !1;
          const bb = [rb.mesh, ...rb.mesh.getChildMeshes(!1)];
          for (const Lb of bb) {
            if (!("getTotalVertices" in Lb) || !Lb.isEnabled() || !Lb.isVisible || !Lb.getTotalVertices()) continue;
            Lb.computeWorldMatrix();
            const bb = Lb.W9().boundingBox;
            ib.minimum.minimizeInPlace(bb.minimumWorld), ib.maximum.maximizeInPlace(bb.maximumWorld), ib.valid = !0
          }
        } if (!ib.valid) return 1;
      const ab = function(bb, Lb, Qb, Yb, Vb) {
        const Hb = Lb[0] - bb[0],
          Sb = Lb[1] - bb[1],
          rb = Lb[2] - bb[2],
          fb = Math.hypot(Hb, Sb, rb),
          mb = -(Vb[0] * Hb + Vb[1] * Sb + Vb[2] * rb);
        if (fb < .1 || mb <= 0) return 0;
        const Ab = (Math.abs(Vb[0]) * (Yb.x - Qb.x) + Math.abs(Vb[1]) * (Yb.y - Qb.y) + Math.abs(Vb[2]) * (Yb.z - Qb.z)) / 2,
          Fb = -(Vb[0] * ((Qb.x + Yb.x) / 2 - bb[0]) + Vb[1] * ((Qb.y + Yb.y) / 2 - bb[1]) + Vb[2] * ((Qb.z + Yb.z) / 2 - bb[2]));
        return Math.max(0, Math.min((Fb + Ab + .01) / mb, 2 * Ab / mb, 1 - .1 / mb))
      }(fb, mb, ib.minimum, ib.maximum, bb.camera.HQb());
      for (let Yb = 0; Yb < 3; Yb++) Sb[Yb] = (mb[Yb] - fb[Yb]) * ab;
      return 1 - ab
    }

    function kb(bb, Lb) {
      const {
        mesh: Qb,
        offset: Yb
      } = bb.OE.iHb(Lb), Hb = bb.OE.pLb(Lb).ZLb, Sb = Hb[0] + Yb[0], rb = Hb[1] + Yb[1], fb = Hb[2] + Yb[2];
      (0, Vb.q)(Qb, Sb, rb, fb)
    }
  },
  42478: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => wb
    });
    var Yb = Qb(40758),
      Vb = Qb(40863),
      Hb = Qb(40848),
      Sb = Qb(40775),
      rb = Qb(40765);

    function fb(bb) {
      return `\n\t\t\t\t${(0,rb.y)(bb,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, rb.A)(bb, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, rb.A)(bb, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, rb.p)(bb, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function mb(bb, Lb) {
      let Qb = (0, rb.ub)(bb, "skele" + (Lb - 1));
      for (let Vb = Lb - 2; Vb >= 0; Vb--) Qb = (0, rb.nb)(bb, `boneIdx == ${Vb}`, (0, rb.ub)(bb, `skele${Vb}`), Qb);
      const Yb = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,rb.A)(bb,"int","boneIdx",(0,rb.qb)(bb,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,rb.A)(bb,"vec3","bone",Qb)}\n\t\t\t\t${(0,rb.A)(bb,"vec2","pivot",(0,rb.p)(bb,"vec2","0.0",`${(0,rb.Ab)(bb,"position")}.z`))}\n\t\t\t\t${(0,rb.V)(bb)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Yb}));`:`positionUpdated.yz += ${Yb};`}\n\t\t`
    }

    function Ab(bb) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,rb.p)(bb,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Fb = {
        x: 0,
        y: 0,
        z: 0,
        HF(bb, Lb) {
          return this.x = bb[Lb], this.y = bb[Lb + 1], this.z = bb[Lb + 2], this
        }
      },
      wb = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (bb, Lb) => ({
          ...(0, Yb.d)("CAPE"),
          BLOXD_CAPE_BONES: `${bb}`,
          BLOXD_CAPE_MAX_Y: (0, Vb.zb)(Lb)
        }),
        getUniforms(bb) {
          return (0, Hb.b)(function(bb) {
            const Lb = [];
            for (let Qb = 0; Qb < bb; Qb++) Lb.push({
              name: `skele${Qb}`,
              type: "highp vec3"
            });
            return Lb
          }(this.skeleLen), "vertex", bb)
        },
        bind(bb) {
          for (let Lb = 0; Lb < this.skeleLen; Lb++) bb.updateVector3(`skele${Lb}`, Fb.HF(this.skele, 3 * Lb))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(bb, Lb) {
          return "vertex" !== bb ? null : {
            CUSTOM_VERTEX_DEFINITIONS: fb(Lb),
            CUSTOM_VERTEX_UPDATE_POSITION: mb(Lb, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Ab(Lb)
          }
        }
      };
    (0, Sb.n)(wb)
  },
  42371: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab,
      f: () => Fb
    });
    var Yb = Qb(40758),
      Vb = Qb(40848),
      Hb = Qb(40765),
      Sb = Qb(40775);
    const rb = "bloxdTextLodBias",
      fb = [{
        name: rb,
        type: "float"
      }],
      mb = "bloxdTextSample",
      Ab = {
        planes: -.5,
        boards: -.5
      },
      Fb = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Yb.d)("TEXT_SAMPLER"),
        getUniforms: bb => (0, Vb.b)(fb, "fragment", bb),
        bind(bb) {
          bb.updateFloat(rb, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(bb, Lb) {
          if ("fragment" !== bb) return null;
          const Qb = (0, Hb.E)(Lb, `vec4 ${mb}(sampler2D s, vec2 uv, float bias)`, `fn ${mb}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Yb = (0, Hb.E)(Lb, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Vb = `${(0,Hb.L)(Lb,"vDiffuseUV")} + uvOffset`,
            Sb = (0, Hb.E)(Lb, `${mb}(diffuseSampler, ${Vb}, ${(0,Hb.ub)(Lb,rb)})`, `${mb}(diffuseSampler, diffuseSamplerSampler, ${Vb}, ${(0,Hb.ub)(Lb,rb)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Qb} {\n\t\t\t\t\t${(0,Hb.A)(Lb,"vec4","texel",Yb)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Hb.p)(Lb,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Hb.p)(Lb,"vec3","0.0")}, ${(0,Hb.p)(Lb,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Hb.B)(Lb)]: `baseColor = ${Sb};`
          }
        }
      };
    (0, Sb.n)(Fb)
  },
  42411: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb,
      d: () => rb,
      h: () => fb
    });
    var Yb = Qb(40886),
      Vb = Qb(40792);
    const Hb = new Set;
    let Sb = null;

    function rb(bb) {
      Sb = bb
    }

    function fb(bb) {
      if (!Sb) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new Sb("sky", bb)
    }

    function mb(bb, Lb, Qb) {
      if (!(0, Yb.c)(bb)) return void bb.material.forceCompilation(bb, Lb);
      const Sb = () => {
        if (bb.nC()) return void Hb.delete(bb);
        const Yb = (0, Vb.cb)(bb.material);
        if (![null === Yb || void 0 === Yb ? void 0 : Yb.diffuseTexture, null === Yb || void 0 === Yb ? void 0 : Yb.opacityTexture, null === Yb || void 0 === Yb ? void 0 : Yb.emissiveTexture, null === Yb || void 0 === Yb ? void 0 : Yb.reflectionTexture].every((bb => !bb || Qb.prepareTexture(bb)))) return Hb.add(bb), void setTimeout(Sb, 16);
        Hb.delete(bb), Lb()
      };
      Sb()
    }
  },
  42533: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => qb,
      e: () => bL,
      i: () => Wb,
      k: () => wL,
      m: () => fL,
      p: () => rL,
      t: () => yb,
      v: () => Rb,
      z: () => Db,
      A: () => HL,
      E: () => XL
    });
    var Yb = Qb(1477),
      Vb = Qb(1518),
      Hb = Qb(430),
      Sb = Qb(717),
      rb = Qb(2574),
      fb = Qb(1737),
      mb = Qb(6040),
      Ab = Qb(6059),
      Fb = Qb(2962),
      wb = Qb(40822),
      Xb = Qb(40811),
      Gb = Qb(41502),
      Tb = Qb(41078),
      kb = Qb(40936),
      ib = Qb(40736),
      ab = Qb(42538),
      lb = Qb(41526),
      Nb = Qb(42369),
      sb = Qb(40780),
      xb = Qb(40868),
      zb = Qb(745),
      Pb = Qb(1529),
      gb = Qb(2421),
      Jb = Qb(5234),
      eb = Qb(5228),
      Kb = Qb(2383),
      pb = Qb(23),
      Mb = Qb(11011),
      ob = Qb(6012),
      jb = Qb(6046),
      Ib = Qb(6055);

    function Eb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
      for (const fb of [-1, 1])
        for (const Hb of [-1, 1]) Ob(bb, Lb, Qb + rb * fb, Yb + rb * Hb, Vb, Sb);
      Ob(bb, Lb, Qb, Yb, Vb, Hb)
    }

    function Ob(bb, Lb, Qb, Yb, Vb, Hb) {
      bb.save(), bb.translate(Qb, Yb), bb.scale(Vb, Vb), bb.fillStyle = Hb, bb.fill(Lb), bb.restore()
    }
    var Bb = Qb(39211),
      hb = Qb(39218);
    const tb = Object.create(null),
      Cb = Object.create(null),
      qb = {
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
      ub = {
        text: bb => `bolder ${bb}px 'Jetbrains Mono'`
      },
      cb = 41;

    function yb(bb, Lb) {
      return bb.flatMap((bb => {
        var Qb;
        if ("object" === typeof bb && "chatTag" in bb) return [bb];
        if (Ub(bb)) return [bb];
        if ((0, Hb.zb)(bb)) return [{
          str: ""
        }];
        if ((0, Hb.yb)(bb)) {
          const Qb = (0, Mb.e)(bb.action);
          if (Qb) {
            var Sb;
            const Yb = bb.style;
            return [{
              icon: (0, Mb.f)(Qb),
              style: {
                fontSize: null !== (Sb = null === Yb || void 0 === Yb ? void 0 : Yb.fontSize) && void 0 !== Sb ? Sb : `${Lb}px`,
                opacity: null === Yb || void 0 === Yb ? void 0 : Yb.opacity
              }
            }]
          }
          const Yb = (0, Kb.m)(bb.action, pb.c.get("isTouchScreen")),
            Vb = (0, Kb.l)(bb.action);
          null === Yb && null === Vb && console.warn(`No key binding found for action: ${bb.action}`), bb = {
            str: null !== Yb && void 0 !== Yb ? Yb : (0, Kb.j)(Vb),
            style: bb.style
          }
        }
        let rb;
        return rb = "string" !== typeof bb && "str" in bb ? bb : {
            str: bb
          }, null !== (Qb = rb.style) && void 0 !== Qb && Qb.fontSize ? rb.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : rb.style ? rb.style.fontSize = `${Lb}px` : rb.style = {
            fontSize: `${Lb}px`
          },
          function(bb) {
            if ("object" !== typeof bb.str || !("translationKey" in bb.str)) return [bb];
            const Lb = Vb.f.get().getCurrentLanguageCode(),
              Qb = (0, Yb.t)(bb.str.params, gb.c.shown),
              Hb = (0, Yb.z)(Lb, bb.str.translationKey, Qb);
            if (Hb.every((bb => "string" === typeof bb))) return [bb];
            return Hb.map((Lb => "string" === typeof Lb ? {
              str: Lb,
              style: bb.style
            } : {
              icon: Lb.icon,
              style: {
                fontSize: bb.style.fontSize,
                opacity: bb.style.opacity
              }
            }))
          }(rb)
      }))
    }

    function Wb(bb) {
      const Lb = Object.keys(bb).length;
      return {
        width: qb.EFFECT_ICON_SIZE * Lb,
        height: Lb > 0 ? qb.EFFECT_ICON_SIZE : 0
      }
    }

    function Db(bb) {
      return bb && void 0 !== bb.str
    }

    function Ub(bb) {
      return bb && "object" === typeof bb && "icon" in bb && !("mainRGB" in bb)
    }

    function Zb(bb) {
      return bb && "object" === typeof bb && "mainRGB" in bb
    }

    function nb(bb) {
      var Lb, Qb;
      const Yb = null !== (Lb = Db(bb) ? null === (Qb = bb.style) || void 0 === Qb ? void 0 : Qb.fontSize : void 0) && void 0 !== Lb ? Lb : `${qb.DEFAULT_FONT_SIZE}px`;
      return ub.text(Number(Yb.replace("px", "")))
    }

    function vb(bb) {
      var Lb;
      const Qb = null !== (Lb = Object.hasOwn(hb.b, bb) ? hb.b[bb] : null) && void 0 !== Lb ? Lb : (0, fb.b)(bb, (0, fb.f)(bb));
      return Qb || console.warn(`Unknown rank icon "${bb}" \u2014 not in the bundled Font Awesome subset.`), Qb
    }

    function Rb(bb) {
      return Zb(bb) ? "" : db(bb)
    }

    function db(bb) {
      if (!Db(bb)) return "";
      if ("string" === typeof bb.str) return bb.str;
      if ("translationKey" in bb.str) {
        const Lb = Vb.f.get().getCurrentLanguageCode(),
          Qb = (0, Yb.t)(bb.str.params, gb.c.shown);
        return (0, Yb.A)(Lb, bb.str.translationKey, Qb)
      }
      return "entityName" in bb.str ? (0, Pb.g)(bb.str.entityName, gb.c.shown) : ""
    }

    function bL(bb, Lb) {
      if ((0, zb.I)(bb) || 0 === bb.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let Qb = 0;
      for (const Sb of bb) {
        const bb = FL(Sb);
        Qb = Math.max(Qb, bb)
      }
      const Yb = Qb + qb.VERTICAL_PADDING,
        Vb = [];
      let Hb = 0;
      Hb += YL(void 0, bb[0]);
      for (let Sb = 0; Sb < bb.length; Sb++) {
        const Qb = bb[Sb],
          Yb = {
            x: Hb,
            width: 0
          };
        Hb += LL(Qb, Lb), Hb += YL(Qb, bb[Sb + 1]), Yb.width = Hb - Yb.x, Vb.push(Yb)
      }
      return {
        width: Hb,
        height: Yb,
        sizeCache: Vb
      }
    }

    function LL(bb, Lb) {
      if (Ub(bb)) return FL(bb);
      if (Zb(bb)) return bb.icon === Sb.m ? rb.d + qb.HORIZONTAL_PADDING : function(bb) {
        const Lb = vb(bb);
        if (!Lb) return cb;
        const [Qb, Yb] = Lb.icon;
        return cb * (Qb / Yb)
      }(bb.icon) + qb.HORIZONTAL_PADDING;
      const Qb = nb(bb);
      return function(bb, Lb, Qb) {
        return Qb.font = Lb, Qb.measureText(bb).width
      }(db(bb), Qb, Lb)
    }

    function QL(bb) {
      return Db(bb) || Ub(bb)
    }

    function YL(bb, Lb) {
      const Qb = QL(bb),
        Yb = QL(Lb);
      return void 0 === bb && !Yb || !Qb && void 0 === Lb ? 0 : Qb !== Yb ? .5 * qb.HORIZONTAL_PADDING : 0
    }
    let VL;

    function HL() {
      return VL ??= document.createElement("canvas").getContext("2d"), VL
    }
    const SL = () => 0;

    function rL(bb, Lb, Qb, Yb, Vb) {
      let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SL;
      Lb += YL(void 0, bb[0]);
      for (let Sb = 0; Sb < bb.length; Sb++) {
        const rb = bb[Sb],
          fb = fL(rb, Lb, Qb, Yb, Vb, void 0, Hb);
        Lb += 0 === fb ? 0 : fb + YL(rb, bb[Sb + 1])
      }
    }

    function fL(bb, Lb, Qb, Yb, Vb, fb) {
      var Xb;
      let Gb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : SL;
      if (Ub(bb)) {
        const Yb = FL(bb);
        return function(bb, Lb, Qb, Yb, Vb) {
          var Sb;
          let rb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SL;
          const fb = (0, wb.h)(Vb);
          Qb += qb.VERTICAL_PADDING / 2;
          const Xb = rb(),
            Gb = (0, Mb.k)(bb.icon),
            Tb = (0, Bb.e)(bb.icon);
          if (Tb) {
            var kb;
            const Vb = null !== (kb = (0, Hb.fc)(bb.style)) && void 0 !== kb ? kb : "white";
            return void
            function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
              let {
                width: rb,
                height: fb,
                path: mb
              } = Lb;
              const Ab = Vb / Math.max(rb, fb);
              Eb(bb, new Path2D(mb), Qb + (Vb - rb * Ab) / 2, Yb + (Vb - fb * Ab) / 2, Ab, Hb, "black", Sb)
            }(fb, Tb, Lb, Qb, Yb, Vb, qb.TEXT_SHADOW_WIDTH)
          }
          const ib = bb => {
            if (Xb === rb())
              if (fb.imageSmoothingEnabled = Gb, Gb && bb.width > bb.height) {
                const Vb = Yb * bb.height / bb.width;
                fb.drawImage(bb, Lb, Qb + (Yb - Vb) / 2, Yb, Vb)
              } else fb.drawImage(bb, Lb, Qb, Yb, Yb)
          };
          if (Cb[bb.icon]) return void ib(Cb[bb.icon]);
          if (tb[bb.icon]) {
            const Lb = tb[bb.icon];
            if (Lb.complete) return void ib(Lb)
          }
          const ab = (0, ob.i)(bb.icon, Yb);
          if (ab) return void ib(ab);
          const lb = function(bb) {
              const Lb = (0, Mb.h)(bb);
              if (null !== Lb) return {
                url: Lb,
                type: "padGlyph"
              };
              if (mb.b.includes(bb)) return {
                url: eb.b.getTexture(bb, Jb.h.ICON).url,
                type: "ingameIcon"
              };
              {
                var Qb;
                const Lb = null === (Qb = Fb.j.itemsClient[bb]) || void 0 === Qb ? void 0 : Qb.type;
                return AL.includes(Lb) ? (console.error(new Error(`Invalid icon type ${Lb} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, jb.d)(Lb) ? {
                  url: "",
                  type: Lb
                } : "GrayscaleArmour" === Lb || Ab.e[bb] ? {
                  url: (0, Ib.f)(bb),
                  type: Lb,
                  tint: (0, Ab.f)(bb)
                } : {
                  url: (0, Ib.f)(bb),
                  type: Lb
                }
              }
            }(bb.icon),
            sb = lb.tint;
          let xb = lb.url;
          if ((0, jb.d)(null === (Sb = Fb.j.itemsClient[bb.icon]) || void 0 === Sb ? void 0 : Sb.type)) {
            const Lb = bb.icon;
            if (!Fb.j.itemsClient[Lb].itemTexture) return void(0, ob.h)(Lb, Yb).then((bb => {
              ib(bb), (0, Nb.i)(Vb)
            }), (() => {}));
            xb = (0, Ib.f)(Lb)
          }
          if (!xb) return;
          const zb = new Image;
          Gb && (zb.crossOrigin = "anonymous");
          if (zb.src = xb, sb) return void(zb.onload = () => {
            const Lb = function(bb, Lb) {
              let [Qb, Yb, Vb] = Lb;
              const Hb = document.createElement("canvas");
              Hb.width = bb.naturalWidth, Hb.height = bb.naturalHeight;
              const Sb = Hb.getContext("2d", {
                willReadFrequently: !0
              });
              return Sb.drawImage(bb, 0, 0), Sb.globalCompositeOperation = "multiply", Sb.fillStyle = `rgb(${Qb}, ${Yb}, ${Vb})`, Sb.fillRect(0, 0, Hb.width, Hb.height), Sb.globalCompositeOperation = "destination-in", Sb.drawImage(bb, 0, 0), Hb
            }(zb, sb);
            Cb[bb.icon] = Lb, ib(Lb), (0, Nb.i)(Vb)
          });
          tb[bb.icon] = zb, zb.onload = () => {
            ib(zb), (0, Nb.i)(Vb)
          }
        }(bb, Lb, Qb, Yb, Vb, Gb), Yb
      }
      const Tb = (0, wb.h)(Vb);
      if (Zb(bb)) {
        const Vb = null !== fb && void 0 !== fb ? fb : LL(bb, Tb);
        return function(bb, Lb, Qb, Yb, Vb, Hb) {
          var fb, mb;
          if (bb.icon === Sb.m) {
            const bb = Hb;
            return void(0, rb.f)(bb, Lb, Qb, Yb, Vb, ((Lb, Qb, Yb, Vb, Hb, Sb) => {
              Eb(bb, Lb, Qb, Yb, Vb, Hb, Sb, qb.TEXT_SHADOW_WIDTH)
            }))
          }
          Hb.fillStyle = bb.mainRGB, Hb.fillRect(Lb, Qb, Yb, Vb);
          const Ab = vb(bb.icon);
          if (!Ab) return;
          const Fb = (null === (fb = bb.nameTag) || void 0 === fb ? void 0 : fb.iconRGB) || "white",
            wb = (null === (mb = bb.nameTag) || void 0 === mb ? void 0 : mb.iconShadowRGB) || "black",
            [Xb, Gb, , , Tb] = Ab.icon,
            kb = "string" === typeof Tb ? Tb : Tb.join(" "),
            ib = cb / Gb,
            ab = Lb + (Yb - Xb * ib) / 2,
            lb = Qb + (Vb - cb) / 2,
            Nb = Hb;
          Eb(Nb, new Path2D(kb), ab, lb, ib, Fb, wb, qb.TEXT_SHADOW_WIDTH)
        }(bb, Lb, Qb, Vb, Yb, Tb), Vb
      }
      const kb = db(bb);
      if (0 === kb.length) return 0;
      const ib = nb(bb);
      Tb.font = ib;
      const ab = null !== fb && void 0 !== fb ? fb : LL(bb, Tb),
        lb = Db(bb) && null !== (Xb = (0, Hb.fc)(bb.style)) && void 0 !== Xb ? Xb : "white";
      let sb = Qb + Yb;
      return sb -= qb.VERTICAL_PADDING, sb += Db(bb) ? 5 : 0,
        function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
          let rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : qb.TEXT_SHADOW_WIDTH;
          for (const fb of [-1, 1])
            for (const Vb of [-1, 1]) mL(Sb, bb, Lb + rb * fb, Qb + rb * Vb, Yb, Hb);
          mL(Sb, bb, Lb, Qb, Yb, Vb)
        }(kb, Lb, sb, ib, lb, "black", Tb), ab
    }

    function mL(bb, Lb, Qb, Yb, Vb, Hb) {
      bb.font = Vb, bb.fillStyle = Hb, bb.fillText(Lb, Qb, Yb)
    }
    const AL = ["Gun"];

    function FL(bb) {
      if (Db(bb) || Ub(bb)) {
        var Lb, Qb;
        const Yb = null !== (Lb = null === (Qb = bb.style) || void 0 === Qb ? void 0 : Qb.fontSize) && void 0 !== Lb ? Lb : `${qb.DEFAULT_FONT_SIZE}px`;
        return Number(Yb.replace("px", "")) || qb.DEFAULT_FONT_SIZE
      }
      return qb.DEFAULT_FONT_SIZE
    }

    function wL(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Sb = bb.eF.N_(),
        rb = (0, Nb.f)(bb, `${Qb}Tex`, Yb, Vb, {
          mipped: Xb.k.nearestLinearMipLinear,
          unmipped: Xb.k.nearestLinearMipNearest
        }),
        fb = (0, Gb.r)(bb.eF, Qb, (0, Tb.j)({
          width: 1,
          height: 1
        }));
      fb.metadata = new bb.eF.qT, fb.metadata[kb.y] = !0, fb.billboardMode = ib.b.BILLBOARDMODE_ALL, fb.renderingGroupId = ab.c;
      const mb = bb.OE.add([0, 0, 0], 1, 1, fb, [0, 0, 0]);
      let Ab;
      bb.OE.R_(mb, bb.OE.names.lE, {
        XG: Lb
      });
      const {
        mirror: Fb
      } = (0, sb.e)({
        name: `${Qb}Mat`,
        hT: Sb,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, Nb.h)(rb)
        },
        features: Lb => {
          (0, Nb.d)(Lb, "planes"), Ab = (0, xb.d)(Lb, bb.eF, Hb ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return fb.material = Fb, Hb ? bb.OE.iHb(mb).KFb = !1 : (0, lb.g)(fb), fb.x_.add((() => {
        Fb.dispose(!1, !0)
      })), {
        planeEId: mb,
        plane: fb,
        texture: rb,
        lightState: Ab
      }
    }

    function XL(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Vb = (0, ab.k)(Lb, Qb, Yb);
      return bb.renderingGroupId = Vb ? ab.c : ab.f, Vb
    }
  },
  42369: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      f: () => Sb,
      h: () => fb,
      i: () => rb
    });
    var Yb = Qb(40822),
      Vb = Qb(40792),
      Hb = Qb(42371);

    function Sb(bb, Lb, Qb, Vb, Hb) {
      const Sb = function(bb) {
          return !bb.eF.engine.needPOTTextures
        }(bb),
        rb = Sb ? Hb.mipped : Hb.unmipped;
      return (0, Yb.k)(bb.eF.N_(), Lb, {
        width: Qb,
        height: Vb,
        mipmaps: Sb,
        samplingMode: rb,
        hasAlpha: !0
      })
    }

    function rb(bb) {
      (0, Yb.N)(bb, !0, !bb.sampler.noMipmap)
    }

    function fb(bb) {
      return {
        diffuseTexture: bb,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: Vb.t.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: Vb.e.premultiplied,
        forceDepthWrite: !0
      }
    }

    function mb(bb, Lb) {
      bb.diffuseTexture.sampler.noMipmap || (0, Vb.v)(bb, Hb.f, {
        lodBias: Hb.e[Lb]
      })
    }
  },
  42424: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return "object" === typeof bb && null !== bb ? Object.assign(bb, {
        startStep: Lb
      }) : bb
    }

    function Vb(bb) {
      return "object" === typeof bb && null !== bb && "startStep" in bb ? bb.startStep : null
    }
    Qb.d(Lb, {
      c: () => Vb,
      d: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);