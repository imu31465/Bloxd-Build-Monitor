export const id = 305;
export const ids = [305];
export const modules = {
  42123: (ss, ds, xs) => {
    var fs = {
      "./cape_cow_cream.png": 30016,
      "./cape_cow_normal.png": 30022,
      "./cape_creator_level1.png": 30030,
      "./cape_creator_level2.png": 30038,
      "./cape_creator_level3.png": 30043,
      "./cape_gift.png": 30047,
      "./cape_none.png": 30053,
      "./cape_pig.png": 30056,
      "./cape_sheep.png": 30061,
      "./cape_super.png": 30063,
      "./cape_super_inverted.png": 30067,
      "./cape_youtuber.png": 30071
    };

    function Bs(ss) {
      var ds = Gs(ss);
      return xs(ds)
    }

    function Gs(ss) {
      if (!xs.o(fs, ss)) {
        var ds = new Error("Cannot find module '" + ss + "'");
        throw ds.code = "MODULE_NOT_FOUND", ds
      }
      return fs[ss]
    }
    Bs.keys = function() {
      return Object.keys(fs)
    }, Bs.resolve = Gs, ss.exports = Bs, Bs.id = 42123
  },
  42491: (ss, ds, xs) => {
    function fs(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function Bs(ss) {
      const ds = ss.particles;
      return {
        opts: {
          texture: ds.texture,
          capacity: ds.capacity,
          minLifeTime: ds.minLifeTime,
          maxLifeTime: ds.maxLifeTime,
          minSize: ds.minSize,
          maxSize: ds.maxSize,
          minEmitPower: ds.minEmitPower,
          maxEmitPower: ds.maxEmitPower,
          emitRate: ds.emitRate,
          gravity: fs(ds.gravity),
          dir1: fs(ds.dir1),
          dir2: fs(ds.dir2),
          colorGradients: ds.colorGradients,
          blendMode: ds.blendMode
        },
        half: [ds.width / 2, ds.height / 2, ds.depth / 2]
      }
    }
    xs.d(ds, {
      d: () => Bs
    })
  },
  42485: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      f: () => fs
    });
    const fs = 130,
      Bs = {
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
          hat_38: 168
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
  42455: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      d: () => Es,
      g: () => rs,
      k: () => Ys
    });
    var fs = xs(139);
    const Bs = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Gs = "PetRoot";
    let Ys = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Xs = Bs;
    new Map, new Map;

    function rs(ss) {
      var ds;
      return null !== (ds = (0, fs.b)(Ys, ss)) && void 0 !== ds ? ds : null
    }

    function Es(ss) {
      var ds;
      return null !== (ds = (0, fs.b)(Xs, ss)) && void 0 !== ds ? ds : null
    }
  },
  42483: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      g: () => Es,
      h: () => rs,
      j: () => Ns
    });
    var fs = xs(139),
      Bs = xs(3499),
      Gs = xs(42485);
    const Ys = ["hat", "head"];
    class Xs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ss, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.RL = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ss) {
        var ds;
        const {
          feet: xs,
          heading: fs,
          tuning: Bs
        } = ss, Gs = Math.min(Math.max(ss.dt, 0), .1), {
          pose: Ys,
          RL: Xs,
          target: Es
        } = this;
        if (this.started && Gs > 0) {
          const ss = Math.hypot(xs[0] - this.lastFeet[0], xs[1] - this.lastFeet[1], xs[2] - this.lastFeet[2]);
          this.speed += (ss / Gs - this.speed) * Math.min(Gs / .15, 1)
        }
        this.lastFeet[0] = xs[0], this.lastFeet[1] = xs[1], this.lastFeet[2] = xs[2];
        const qs = this.speed > .3;
        this.stillS = qs ? 0 : this.stillS + Gs;
        const Ks = this.stillS >= .6 && !this.tricking(Bs) ? "perched" : "flying";
        "flying" === Ks && "perched" === Ys.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Gs, this.stepTrick(Bs, "flying" === Ks && qs && this.sinceTakeOffS >= .4, Gs), Ys.mode = Ks, Ys.moving = qs;
        const ws = Math.sin(fs),
          Ls = Math.cos(fs);
        "perched" === Ks ? (Ns(Es, xs, Bs.perchOffset, ws, Ls), Es[1] += ss.headTopY - xs[1]) : (Ns(Es, xs, Bs.followOffset, ws, Ls), Es[1] += rs(Bs, ss.timeS));
        const {
          pos: Vs
        } = Ys, Fs = Math.hypot(Es[0] - Vs[0], Es[1] - Vs[1], Es[2] - Vs[2]);
        if (!this.started || Fs > 8 || "perched" === Ks && (this.perchLocked || Fs < .05)) this.perchLocked = this.started && "perched" === Ks, Vs[0] = Es[0], Vs[1] = Es[1], Vs[2] = Es[2], Xs[0] = Xs[1] = Xs[2] = 0;
        else {
          const ss = Bs.followStiffness;
          for (let ds = 0; ds < 3; ds++) Xs[ds] += (ss * ss * (Es[ds] - Vs[ds]) - 2 * ss * Xs[ds]) * Gs, Vs[ds] += Xs[ds] * Gs
        }
        const is = fs + Bs.yawOffset;
        var Os;
        return this.started ? Ys.yaw += ((Os = is - Ys.yaw) - 2 * Math.PI * Math.round(Os / (2 * Math.PI))) * Math.min(8 * Gs, 1) : Ys.yaw = is, this.started = !0, Ys.seated = "perched" === Ks && this.perchLocked, Ys.clip = null === (ds = Bs.clips) || void 0 === ds ? void 0 : ds[this.iJ(Ks, Bs)], Ys
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ss) {
        return void 0 !== ss.trick && this.trickS < ss.trick.lengthS
      }
      stepTrick(ss, ds, xs) {
        var fs;
        this.trickS += xs;
        const {
          trick: Bs
        } = ss;
        Bs && void 0 !== (null === (fs = ss.clips) || void 0 === fs ? void 0 : fs.trick) && ds && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Bs)), this.untilTrickS -= xs, this.untilTrickS <= 0 && !this.tricking(ss) && (this.trickS = 0, this.untilTrickS = this.trickGap(Bs)))
      }
      trickGap(ss) {
        let {
          minGapS: ds,
          maxGapS: xs
        } = ss;
        return ds + (xs - ds) * this.random()
      }
      iJ(ss, ds) {
        return "perched" === ss ? this.perchLocked ? "perch" : "land" : this.tricking(ds) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function rs(ss, ds) {
      return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * ds)
    }

    function Es(ss, ds) {
      let xs = Gs.f;
      for (const Xs of Ys) {
        const Ys = ss[Xs];
        if (void 0 === Ys) continue;
        const rs = (0, fs.b)(Gs.c[Xs], Ys);
        void 0 !== rs && rs > xs && !qs((0, fs.b)(Bs.f[Xs], Ys), ds) && (xs = rs)
      }
      return (xs - Gs.f) / 64
    }

    function qs(ss, ds) {
      var xs;
      const fs = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== xs ? xs : [];
      return fs.length > 0 && fs.every((ss => {
        var xs, fs;
        return null !== (xs = null === (fs = ss.hideOnArmourPartsEquip) || void 0 === fs ? void 0 : fs.some(ds)) && void 0 !== xs && xs
      }))
    }

    function Ns(ss, ds, xs, fs, Bs) {
      const [Gs, Ys, Xs] = xs;
      ss[0] = ds[0] + Gs * Bs + Xs * fs, ss[1] = ds[1] + Ys, ss[2] = ds[2] - Gs * fs + Xs * Bs
    }
  },
  42189: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs = xs(467),
      Bs = xs.n(fs);
    const Gs = [0, 0, 0];

    function Ys(ss, ds, xs, fs, Ys, Xs) {
      const rs = fs ? ss.cameraRotationOffset : Bs().ZERO;
      Bs().set(Gs, Ys[0], Ys[1], 0), Bs().KL(Gs, Gs, Bs().ZERO, ss.gE + ss.iL[2] + rs[2]), Bs().qL(Gs, Gs, Bs().ZERO, xs + ss.iL[0] + rs[0]), Bs().NL(Gs, Gs, Bs().ZERO, ds + ss.iL[1] + rs[1]), Bs().add(Xs, Xs, Gs)
    }
  },
  42457: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(40271),
      Bs = xs(41102);

    function Gs(ss, ds) {
      var xs;
      ss.blendMode = ds.blendMode, ss.minLifeTime = ds.minLifeTime, ss.maxLifeTime = ds.maxLifeTime, ss.minSize = ds.minSize, ss.maxSize = ds.maxSize, ss.minEmitPower = ds.minEmitPower, ss.maxEmitPower = ds.maxEmitPower;
      const Gs = null !== (xs = ds.gravity) && void 0 !== xs ? xs : [0, 0, 0];
      ss.gravity = new fs.kK(Gs[0], Gs[1], Gs[2]);
      for (const fs of ds.colorGradients) ss.addColorGradient(fs.timeFraction, (0, Bs.h)(fs.minColor), fs.maxColor ? (0, Bs.h)(fs.maxColor) : void 0)
    }
  },
  42052: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => us,
      g: () => Rs,
      j: () => es,
      k: () => bs,
      o: () => Ws,
      q: () => ps
    });
    var fs = xs(447),
      Bs = xs(42069),
      Gs = xs(4478),
      Ys = xs(4483),
      Xs = xs(42059),
      rs = xs(42067),
      Es = xs(16),
      qs = xs(131),
      Ns = xs(4630),
      Ks = xs(117),
      ws = xs(801),
      Ls = xs(31),
      Vs = xs(970),
      Fs = xs(5436),
      is = xs(791);
    const Os = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function ps(ss) {
      var ds;
      const xs = null !== (ds = qs.currentUrl.getSearchParam(ss)) && void 0 !== ds ? ds : Ls.i.getItem(ss);
      return null === xs || void 0 === xs || "" === xs ? null : "0" !== xs && "false" !== xs && !1 !== xs && 0 !== xs
    }
    async function us(ss, ds) {
      (0, Gs.A)(null);
      const xs = (0, Ys.o)((0, Ys.m)(ds.useWebGpu, !0));
      (0, Ks.setWebGpuRequested)("lite" === xs.requested && (0, Ks.getWebGpuSupported)());
      const Xs = (0, Ys.f)(xs.source);
      null !== Xs && console.info(`Renderer: ${xs.requested} from ${Xs}`), null !== xs.fallbackReason && console.warn(`Renderer: ${xs.fallbackReason}`);
      let qs = xs.fallbackReason;
      if ("webgl2" !== xs.choice) {
        const Xs = await async function(ss, ds, xs, Ys) {
          const Xs = await (0, Ks.probeWebGpuAdapter)();
          if ("usable" !== Xs) return (0, Ks.setWebGpuFallbackReason)(Xs), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (xs && !0 !== Ls.i.getItem(fs.Kc)) {
            if (!0 === Ls.i.getItem(is.V)) return (0, Ks.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), is.m;
            if (!ds.packForcesWebGpu && !0 === Ls.i.getItem(is.N)) return (0, Ks.setWebGpuFallbackReason)(is.e), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), is.i;
            if (await (0, Vs.i)(), (0, Vs.d)()) return (0, Ks.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), Vs.b
          }
          let qs = "load_failed";
          try {
            const {
              create: xs
            } = await (0, Gs.q)(Ys).load();
            qs = "start_failed";
            const fs = Es.c.antiAliasingOnWebGpuAdapter((0, ws.m)()),
              Bs = (0, rs.f)(ss),
              Xs = (0, rs.d)(Bs, {
                size: ss => (0, Ns.i)(Bs, ss)
              });
            return await xs(ss, {
              i4: fs,
              sceneDepth: ds.sceneDepth,
              sunShadow: ds.sunShadow,
              bufferSize: Xs
            })
          } catch (Fs) {
            const ss = (0, Bs.b)(Fs);
            (0, Ks.setWebGpuFallbackReason)(ss ? Os[ss] : qs);
            const ds = null === Fs || void 0 === Fs ? void 0 : Fs.fallbackReason;
            return "string" === typeof ds ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Fs)}`), ds) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Fs), "it failed to start (see the console)")
          }
        }(ss, ds, "setting" === xs.source, xs.choice);
        if ("lite" === xs.choice && Ls.i.setItem(is.G, "string" === typeof Xs), "string" !== typeof Xs) return Es.c.followGameGpu((0, ws.m)(), Xs.sampleCount > 1), (0, Ks.setWebGpuFallbackReason)("none"), (0, Ys.r)(xs), (0, Gs.A)(Xs), {
          lite: Xs
        };
        qs = (0, Ys.e)(xs.choice, [Xs]), ss.replaceWith(ss.cloneNode(!1))
      } else "lite" === xs.requested ? (0, Ks.setWebGpuFallbackReason)("load_failed") : "default" === xs.source && ds.webGpuDefaultOffReason ? (0, Ks.setWebGpuFallbackReason)(ds.webGpuDefaultOffReason) : (0, Ks.setWebGpuFallbackReason)("not_requested");
      return (0, Ys.r)({
        ...xs,
        choice: "webgl2",
        fallbackReason: qs
      }), Es.c.followGameGpu(null), {
        lite: null
      }
    }

    function gs() {
      return Promise.all([xs.e(316), xs.e(317), xs.e(314), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(326), xs.e(341), xs.e(325), xs.e(319), xs.e(320), xs.e(303), xs.e(0)]).then((() => xs(56452)))
    }
    async function es() {
      return (await gs()).createSceneParticleSystem
    }
    async function Rs() {
      Promise.all([xs.e(316), xs.e(657)]).then((() => xs(56540))).then((ss => {
        ss.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [ss, ds] = await Promise.all([gs(), Promise.all([xs.e(316), xs.e(317), xs.e(314), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(326), xs.e(341), xs.e(325), xs.e(319), xs.e(320), xs.e(303), xs.e(0)]).then((() => xs(56554))), Promise.all([xs.e(316), xs.e(317), xs.e(314), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(326), xs.e(341), xs.e(325), xs.e(319), xs.e(320), xs.e(303), xs.e(0)]).then((() => xs(44847)))]);
      return (0, Xs.h)(ds.SkyMaterial), ss.default
    }

    function Ss(ss) {
      return "lite" === (0, Ys.o)((0, Ys.m)(ss, !1)).choice && (0, Ks.getWebGpuSupported)() && !Ls.i.getItem(is.G)
    }

    function bs(ss) {
      Ss(ss) || Rs().catch((ss => {
        console.warn("Failed to prefetch noa's Babylon backend.", ss)
      }))
    }

    function Ws(ss) {
      (0, Fs.h)((() => {
        Ss(ss) ? (0, Gs.m)().load().catch((ss => {
          console.warn("Failed to prefetch the Lite renderer.", ss)
        })) : bs(ss)
      }))
    }
  },
  42067: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      f: () => Ys
    });
    var fs = xs(16),
      Bs = xs(36572),
      Gs = xs(4630);

    function Ys(ss) {
      var ds;
      return null !== (ds = ss.parentElement) && void 0 !== ds ? ds : ss
    }

    function Xs(ss, ds) {
      if (ss.clientWidth <= 0 || ss.clientHeight <= 0 || Bs.d.isHeld()) return null;
      const xs = (0, Gs.j)(),
        [Ys, Xs] = ds.size(xs);
      return (0, Gs.m)(Ys, Xs, xs, fs.c.get("clientEscMenuOptions").pixelScale)
    }
  },
  42198: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      i: () => Bs
    });
    const fs = 2.2;

    function Bs(ss) {
      let ds = 0;
      return ss > 5 && (ds = .12 * Math.min(ss - 5, 15), ss > 20 && (ds += .01 * (ss - 20))), 1.4 + ds
    }
  },
  42182: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Ns,
      D: () => qs,
      G: () => Vs,
      e: () => Xs,
      i: () => rs,
      m: () => Ys,
      p: () => Fs,
      s: () => Ls,
      w: () => Es
    });
    var fs = xs(40271),
      Bs = xs(40546),
      Gs = xs(42189);
    const Ys = 0,
      Xs = 1,
      rs = 18;

    function Es(ss) {
      return !1 !== ss && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function qs(ss, ds) {
      return null !== ss && void 0 !== ss ? ss : ds
    }

    function Ns(ss, ds, xs) {
      return ds && !xs ? Math.max(1, ss / rs) : 1
    }
    const Ks = new WeakMap,
      ws = [0, 0, 0];

    function Ls(ss) {
      const ds = ss.camera,
        xs = Math.min(ds.Rjs, ds.Ajs),
        fs = 0 !== xs ? ds.kjs() : ss.uH.gjs(ds.pjs).Pjs,
        Bs = xs * ss.bloxd.hjs(ss.I5),
        Ys = ds.Yds();
      for (let Gs = 0; Gs < 3; Gs++) ws[Gs] = fs[Gs] - Ys[Gs] * Bs;
      return (0, Gs.d)(ds, ds.heading, ds.pitch, 0 !== xs, ss.CE.Lds().Vds, ws), ws
    }

    function Vs(ss, ds, xs, Bs) {
      const Gs = ss.uH.RJs(xs),
        Ys = Gs.offset;
      Ys[0] = Ys[1] = Ys[2] = 0;
      const Xs = ss.uH.RJs(ds);
      if (Bs || !Xs || !Gs.mesh.isEnabled() || !Gs.mesh.isVisible) return 1;
      const rs = ss.uH.gjs(xs).Pjs,
        Es = Ls(ss),
        qs = ss.camera.Yds(),
        Ns = Es[0] - rs[0],
        ws = Es[1] - rs[1],
        Vs = Es[2] - rs[2];
      if (-(qs[0] * Ns + qs[1] * ws + qs[2] * Vs) <= 0 || Math.hypot(Ns, ws, Vs) < .1) return 1;
      const Fs = ss.CE.x_().getFrameId();
      let is = Ks.get(Xs);
      if (is || (is = {
          frame: -1,
          minimum: new fs.kK,
          maximum: new fs.kK,
          valid: !1
        }, Ks.set(Xs, is)), is.frame !== Fs)
        if (is.frame = Fs, Xs.zBs) is.valid = ss.CE.B_.getObjectBounds(Xs.Y_, is.minimum, is.maximum);
        else {
          is.minimum.vxs(1 / 0), is.maximum.vxs(-1 / 0), is.valid = !1;
          const ss = [Xs.mesh, ...Xs.mesh.getChildMeshes(!1)];
          for (const ds of ss) {
            if (!("getTotalVertices" in ds) || !ds.isEnabled() || !ds.isVisible || !ds.getTotalVertices()) continue;
            ds.computeWorldMatrix();
            const ss = ds.A_().boundingBox;
            is.minimum.minimizeInPlace(ss.minimumWorld), is.maximum.maximizeInPlace(ss.maximumWorld), is.valid = !0
          }
        } if (!is.valid) return 1;
      const Os = function(ss, ds, xs, fs, Bs) {
        const Gs = ds[0] - ss[0],
          Ys = ds[1] - ss[1],
          Xs = ds[2] - ss[2],
          rs = Math.hypot(Gs, Ys, Xs),
          Es = -(Bs[0] * Gs + Bs[1] * Ys + Bs[2] * Xs);
        if (rs < .1 || Es <= 0) return 0;
        const qs = (Math.abs(Bs[0]) * (fs.x - xs.x) + Math.abs(Bs[1]) * (fs.y - xs.y) + Math.abs(Bs[2]) * (fs.z - xs.z)) / 2,
          Ns = -(Bs[0] * ((xs.x + fs.x) / 2 - ss[0]) + Bs[1] * ((xs.y + fs.y) / 2 - ss[1]) + Bs[2] * ((xs.z + fs.z) / 2 - ss[2]));
        return Math.max(0, Math.min((Ns + qs + .01) / Es, 2 * qs / Es, 1 - .1 / Es))
      }(rs, Es, is.minimum, is.maximum, ss.camera.Yds());
      for (let fs = 0; fs < 3; fs++) Ys[fs] = (Es[fs] - rs[fs]) * Os;
      return 1 - Os
    }

    function Fs(ss, ds) {
      const {
        mesh: xs,
        offset: fs
      } = ss.uH.RJs(ds), Gs = ss.uH.gjs(ds).Pjs, Ys = Gs[0] + fs[0], Xs = Gs[1] + fs[1], rs = Gs[2] + fs[2];
      (0, Bs.s)(xs, Ys, Xs, rs)
    }
  },
  42119: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks
    });
    var fs = xs(40404),
      Bs = xs(40511),
      Gs = xs(40494),
      Ys = xs(40418),
      Xs = xs(40406);

    function rs(ss) {
      return `\n\t\t\t\t${(0,Xs.A)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Xs.C)(ss, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Xs.C)(ss, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Xs.o)(ss, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function Es(ss, ds) {
      let xs = (0, Xs.xb)(ss, "skele" + (ds - 1));
      for (let Bs = ds - 2; Bs >= 0; Bs--) xs = (0, Xs.lb)(ss, `boneIdx == ${Bs}`, (0, Xs.xb)(ss, `skele${Bs}`), xs);
      const fs = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Xs.C)(ss,"int","boneIdx",(0,Xs.sb)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Xs.C)(ss,"vec3","bone",xs)}\n\t\t\t\t${(0,Xs.C)(ss,"vec2","pivot",(0,Xs.o)(ss,"vec2","0.0",`${(0,Xs.Gb)(ss,"position")}.z`))}\n\t\t\t\t${(0,Xs.V)(ss)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${fs}));`:`positionUpdated.yz += ${fs};`}\n\t\t`
    }

    function qs(ss) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Xs.o)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Ns = {
        x: 0,
        y: 0,
        z: 0,
        NE(ss, ds) {
          return this.x = ss[ds], this.y = ss[ds + 1], this.z = ss[ds + 2], this
        }
      },
      Ks = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ss, ds) => ({
          ...(0, fs.d)("CAPE"),
          BLOXD_CAPE_BONES: `${ss}`,
          BLOXD_CAPE_MAX_Y: (0, Bs.tb)(ds)
        }),
        getUniforms(ss) {
          return (0, Gs.b)(function(ss) {
            const ds = [];
            for (let xs = 0; xs < ss; xs++) ds.push({
              name: `skele${xs}`,
              type: "highp vec3"
            });
            return ds
          }(this.skeleLen), "vertex", ss)
        },
        bind(ss) {
          for (let ds = 0; ds < this.skeleLen; ds++) ss.updateVector3(`skele${ds}`, Ns.NE(this.skele, 3 * ds))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ss, ds) {
          return "vertex" !== ss ? null : {
            CUSTOM_VERTEX_DEFINITIONS: rs(ds),
            CUSTOM_VERTEX_UPDATE_POSITION: Es(ds, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: qs(ds)
          }
        }
      };
    (0, Ys.i)(Ks)
  },
  42016: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs,
      e: () => Ns
    });
    var fs = xs(40404),
      Bs = xs(40494),
      Gs = xs(40406),
      Ys = xs(40418);
    const Xs = "bloxdTextLodBias",
      rs = [{
        name: Xs,
        type: "float"
      }],
      Es = "bloxdTextSample",
      qs = {
        planes: -.5,
        boards: -.5
      },
      Ns = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, fs.d)("TEXT_SAMPLER"),
        getUniforms: ss => (0, Bs.b)(rs, "fragment", ss),
        bind(ss) {
          ss.updateFloat(Xs, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ss, ds) {
          if ("fragment" !== ss) return null;
          const xs = (0, Gs.K)(ds, `vec4 ${Es}(sampler2D s, vec2 uv, float bias)`, `fn ${Es}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            fs = (0, Gs.K)(ds, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Bs = `${(0,Gs.R)(ds,"vDiffuseUV")} + uvOffset`,
            Ys = (0, Gs.K)(ds, `${Es}(diffuseSampler, ${Bs}, ${(0,Gs.xb)(ds,Xs)})`, `${Es}(diffuseSampler, diffuseSamplerSampler, ${Bs}, ${(0,Gs.xb)(ds,Xs)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${xs} {\n\t\t\t\t\t${(0,Gs.C)(ds,"vec4","texel",fs)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Gs.o)(ds,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Gs.o)(ds,"vec3","0.0")}, ${(0,Gs.o)(ds,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Gs.E)(ds)]: `baseColor = ${Ys};`
          }
        }
      };
    (0, Ys.i)(Ns)
  },
  42059: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      h: () => Xs,
      j: () => rs
    });
    var fs = xs(40542),
      Bs = xs(40434);
    const Gs = new Set;
    let Ys = null;

    function Xs(ss) {
      Ys = ss
    }

    function rs(ss) {
      if (!Ys) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new Ys("sky", ss)
    }

    function Es(ss, ds, xs) {
      if (!(0, fs.h)(ss)) return void ss.material.forceCompilation(ss, ds);
      const Ys = () => {
        if (ss.vy()) return void Gs.delete(ss);
        const fs = (0, Bs.jb)(ss.material);
        if (![null === fs || void 0 === fs ? void 0 : fs.diffuseTexture, null === fs || void 0 === fs ? void 0 : fs.opacityTexture, null === fs || void 0 === fs ? void 0 : fs.emissiveTexture, null === fs || void 0 === fs ? void 0 : fs.reflectionTexture].every((ss => !ss || xs.prepareTexture(ss)))) return Gs.add(ss), void setTimeout(Ys, 16);
        Gs.delete(ss), ds()
      };
      Ys()
    }
  },
  42176: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => ms,
      g: () => dj,
      k: () => Ps,
      o: () => Kj,
      p: () => rj,
      r: () => Xj,
      t: () => ks,
      u: () => sj,
      w: () => ns,
      z: () => Gj,
      A: () => wj
    });
    var fs = xs(1418),
      Bs = xs(1477),
      Gs = xs(447),
      Ys = xs(721),
      Xs = xs(2524),
      rs = xs(1693),
      Es = xs(5875),
      qs = xs(5900),
      Ns = xs(2807),
      Ks = xs(40455),
      ws = xs(40451),
      Ls = xs(41142),
      Vs = xs(40737),
      Fs = xs(40579),
      is = xs(40380),
      Os = xs(42182),
      ps = xs(41178),
      us = xs(42011),
      gs = xs(40422),
      es = xs(40522),
      Rs = xs(744),
      Ss = xs(1492),
      bs = xs(2371),
      Ws = xs(5051),
      cs = xs(5046),
      Hs = xs(2330),
      vs = xs(16),
      Us = xs(10876),
      Ts = xs(5848),
      ys = xs(5881),
      Zs = xs(5885);

    function Cs(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
      for (const rs of [-1, 1])
        for (const Gs of [-1, 1]) As(ss, ds, xs + Xs * rs, fs + Xs * Gs, Bs, Ys);
      As(ss, ds, xs, fs, Bs, Gs)
    }

    function As(ss, ds, xs, fs, Bs, Gs) {
      ss.save(), ss.translate(xs, fs), ss.scale(Bs, Bs), ss.fillStyle = Gs, ss.fill(ds), ss.restore()
    }
    var zs = xs(38980),
      as = xs(38990);
    const ls = Object.create(null),
      os = Object.create(null),
      ms = {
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
      Is = {
        text: ss => `bolder ${ss}px 'Jetbrains Mono'`
      },
      Qs = 41;

    function ks(ss, ds) {
      return ss.flatMap((ss => {
        var xs;
        if ("object" === typeof ss && "chatTag" in ss) return [ss];
        if (Ms(ss)) return [ss];
        if ((0, Gs.Qb)(ss)) return [{
          str: ""
        }];
        if ((0, Gs.Nb)(ss)) {
          const xs = (0, Us.d)(ss.action);
          if (xs) {
            var Ys;
            const fs = ss.style;
            return [{
              icon: (0, Us.e)(xs),
              style: {
                fontSize: null !== (Ys = null === fs || void 0 === fs ? void 0 : fs.fontSize) && void 0 !== Ys ? Ys : `${ds}px`,
                opacity: null === fs || void 0 === fs ? void 0 : fs.opacity
              }
            }]
          }
          const fs = (0, Hs.u)(ss.action, vs.c.get("isTouchScreen")),
            Bs = (0, Hs.t)(ss.action);
          null === fs && null === Bs && console.warn(`No key binding found for action: ${ss.action}`), ss = {
            str: null !== fs && void 0 !== fs ? fs : (0, Hs.q)(Bs),
            style: ss.style
          }
        }
        let Xs;
        return Xs = "string" !== typeof ss && "str" in ss ? ss : {
            str: ss
          }, null !== (xs = Xs.style) && void 0 !== xs && xs.fontSize ? Xs.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Xs.style ? Xs.style.fontSize = `${ds}px` : Xs.style = {
            fontSize: `${ds}px`
          },
          function(ss) {
            if ("object" !== typeof ss.str || !("translationKey" in ss.str)) return [ss];
            const ds = Bs.h.get().getCurrentLanguageCode(),
              xs = (0, fs.t)(ss.str.params, bs.e.shown),
              Gs = (0, fs.y)(ds, ss.str.translationKey, xs);
            if (Gs.every((ss => "string" === typeof ss))) return [ss];
            return Gs.map((ds => "string" === typeof ds ? {
              str: ds,
              style: ss.style
            } : {
              icon: ds.icon,
              style: {
                fontSize: ss.style.fontSize,
                opacity: ss.style.opacity
              }
            }))
          }(Xs)
      }))
    }

    function Ps(ss) {
      const ds = Object.keys(ss).length;
      return {
        width: ms.EFFECT_ICON_SIZE * ds,
        height: ds > 0 ? ms.EFFECT_ICON_SIZE : 0
      }
    }

    function ns(ss) {
      return ss && void 0 !== ss.str
    }

    function Ms(ss) {
      return ss && "object" === typeof ss && "icon" in ss && !("mainRGB" in ss)
    }

    function ts(ss) {
      return ss && "object" === typeof ss && "mainRGB" in ss
    }

    function hs(ss) {
      var ds, xs;
      const fs = null !== (ds = ns(ss) ? null === (xs = ss.style) || void 0 === xs ? void 0 : xs.fontSize : void 0) && void 0 !== ds ? ds : `${ms.DEFAULT_FONT_SIZE}px`;
      return Is.text(Number(fs.replace("px", "")))
    }

    function Ds(ss) {
      var ds;
      const xs = null !== (ds = Object.hasOwn(as.e, ss) ? as.e[ss] : null) && void 0 !== ds ? ds : (0, rs.e)(ss, (0, rs.l)(ss));
      return xs || console.warn(`Unknown rank icon "${ss}" \u2014 not in the bundled Font Awesome subset.`), xs
    }

    function sj(ss) {
      return ts(ss) ? "" : jj(ss)
    }

    function jj(ss) {
      if (!ns(ss)) return "";
      if ("string" === typeof ss.str) return ss.str;
      if ("translationKey" in ss.str) {
        const ds = Bs.h.get().getCurrentLanguageCode(),
          xs = (0, fs.t)(ss.str.params, bs.e.shown);
        return (0, fs.B)(ds, ss.str.translationKey, xs)
      }
      return "entityName" in ss.str ? (0, Ss.e)(ss.str.entityName, bs.e.shown) : ""
    }

    function dj(ss, ds) {
      if ((0, Rs.P)(ss) || 0 === ss.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let xs = 0;
      for (const Ys of ss) {
        const ss = Nj(Ys);
        xs = Math.max(xs, ss)
      }
      const fs = xs + ms.VERTICAL_PADDING,
        Bs = [];
      let Gs = 0;
      Gs += Jj(void 0, ss[0]);
      for (let Ys = 0; Ys < ss.length; Ys++) {
        const xs = ss[Ys],
          fs = {
            x: Gs,
            width: 0
          };
        Gs += xj(xs, ds), Gs += Jj(xs, ss[Ys + 1]), fs.width = Gs - fs.x, Bs.push(fs)
      }
      return {
        width: Gs,
        height: fs,
        sizeCache: Bs
      }
    }

    function xj(ss, ds) {
      if (Ms(ss)) return Nj(ss);
      if (ts(ss)) return ss.icon === Ys.t ? Xs.e + ms.HORIZONTAL_PADDING : function(ss) {
        const ds = Ds(ss);
        if (!ds) return Qs;
        const [xs, fs] = ds.icon;
        return Qs * (xs / fs)
      }(ss.icon) + ms.HORIZONTAL_PADDING;
      const xs = hs(ss);
      return function(ss, ds, xs) {
        return xs.font = ds, xs.measureText(ss).width
      }(jj(ss), xs, ds)
    }

    function fj(ss) {
      return ns(ss) || Ms(ss)
    }

    function Jj(ss, ds) {
      const xs = fj(ss),
        fs = fj(ds);
      return void 0 === ss && !fs || !xs && void 0 === ds ? 0 : xs !== fs ? .5 * ms.HORIZONTAL_PADDING : 0
    }
    let Bj;

    function Gj() {
      return Bj ??= document.createElement("canvas").getContext("2d"), Bj
    }
    const Yj = () => 0;

    function Xj(ss, ds, xs, fs, Bs) {
      let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Yj;
      ds += Jj(void 0, ss[0]);
      for (let Ys = 0; Ys < ss.length; Ys++) {
        const Xs = ss[Ys],
          rs = rj(Xs, ds, xs, fs, Bs, void 0, Gs);
        ds += 0 === rs ? 0 : rs + Jj(Xs, ss[Ys + 1])
      }
    }

    function rj(ss, ds, xs, fs, Bs, rs) {
      var ws;
      let Ls = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Yj;
      if (Ms(ss)) {
        const fs = Nj(ss);
        return function(ss, ds, xs, fs, Bs) {
          var Ys;
          let Xs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Yj;
          const rs = (0, Ks.f)(Bs);
          xs += ms.VERTICAL_PADDING / 2;
          const ws = Xs(),
            Ls = (0, Us.m)(ss.icon),
            Vs = (0, zs.h)(ss.icon);
          if (Vs) {
            var Fs;
            const Bs = null !== (Fs = (0, Gs.zc)(ss.style)) && void 0 !== Fs ? Fs : "white";
            return void
            function(ss, ds, xs, fs, Bs, Gs, Ys) {
              let {
                width: Xs,
                height: rs,
                path: Es
              } = ds;
              const qs = Bs / Math.max(Xs, rs);
              Cs(ss, new Path2D(Es), xs + (Bs - Xs * qs) / 2, fs + (Bs - rs * qs) / 2, qs, Gs, "black", Ys)
            }(rs, Vs, ds, xs, fs, Bs, ms.TEXT_SHADOW_WIDTH)
          }
          const is = ss => {
            if (ws === Xs())
              if (rs.imageSmoothingEnabled = Ls, Ls && ss.width > ss.height) {
                const Bs = fs * ss.height / ss.width;
                rs.drawImage(ss, ds, xs + (fs - Bs) / 2, fs, Bs)
              } else rs.drawImage(ss, ds, xs, fs, fs)
          };
          if (os[ss.icon]) return void is(os[ss.icon]);
          if (ls[ss.icon]) {
            const ds = ls[ss.icon];
            if (ds.complete) return void is(ds)
          }
          const Os = (0, Ts.g)(ss.icon, fs);
          if (Os) return void is(Os);
          const ps = function(ss) {
              const ds = (0, Us.i)(ss);
              if (null !== ds) return {
                url: ds,
                type: "padGlyph"
              };
              if (Es.b.includes(ss)) return {
                url: cs.c.getTexture(ss, Ws.j.ICON).url,
                type: "ingameIcon"
              };
              {
                var xs;
                const ds = null === (xs = Ns.g.itemsClient[ss]) || void 0 === xs ? void 0 : xs.type;
                return qj.includes(ds) ? (console.error(new Error(`Invalid icon type ${ds} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, ys.b)(ds) ? {
                  url: "",
                  type: ds
                } : "GrayscaleArmour" === ds || qs.d[ss] ? {
                  url: (0, Zs.d)(ss),
                  type: ds,
                  tint: (0, qs.g)(ss)
                } : {
                  url: (0, Zs.d)(ss),
                  type: ds
                }
              }
            }(ss.icon),
            gs = ps.tint;
          let es = ps.url;
          if ((0, ys.b)(null === (Ys = Ns.g.itemsClient[ss.icon]) || void 0 === Ys ? void 0 : Ys.type)) {
            const ds = ss.icon;
            if (!Ns.g.itemsClient[ds].itemTexture) return void(0, Ts.f)(ds, fs).then((ss => {
              is(ss), (0, us.j)(Bs)
            }), (() => {}));
            es = (0, Zs.d)(ds)
          }
          if (!es) return;
          const Rs = new Image;
          Ls && (Rs.crossOrigin = "anonymous");
          if (Rs.src = es, gs) return void(Rs.onload = () => {
            const ds = function(ss, ds) {
              let [xs, fs, Bs] = ds;
              const Gs = document.createElement("canvas");
              Gs.width = ss.naturalWidth, Gs.height = ss.naturalHeight;
              const Ys = Gs.getContext("2d", {
                willReadFrequently: !0
              });
              return Ys.drawImage(ss, 0, 0), Ys.globalCompositeOperation = "multiply", Ys.fillStyle = `rgb(${xs}, ${fs}, ${Bs})`, Ys.fillRect(0, 0, Gs.width, Gs.height), Ys.globalCompositeOperation = "destination-in", Ys.drawImage(ss, 0, 0), Gs
            }(Rs, gs);
            os[ss.icon] = ds, is(ds), (0, us.j)(Bs)
          });
          ls[ss.icon] = Rs, Rs.onload = () => {
            is(Rs), (0, us.j)(Bs)
          }
        }(ss, ds, xs, fs, Bs, Ls), fs
      }
      const Vs = (0, Ks.f)(Bs);
      if (ts(ss)) {
        const Bs = null !== rs && void 0 !== rs ? rs : xj(ss, Vs);
        return function(ss, ds, xs, fs, Bs, Gs) {
          var rs, Es;
          if (ss.icon === Ys.t) {
            const ss = Gs;
            return void(0, Xs.j)(ss, ds, xs, fs, Bs, ((ds, xs, fs, Bs, Gs, Ys) => {
              Cs(ss, ds, xs, fs, Bs, Gs, Ys, ms.TEXT_SHADOW_WIDTH)
            }))
          }
          Gs.fillStyle = ss.mainRGB, Gs.fillRect(ds, xs, fs, Bs);
          const qs = Ds(ss.icon);
          if (!qs) return;
          const Ns = (null === (rs = ss.nameTag) || void 0 === rs ? void 0 : rs.iconRGB) || "white",
            Ks = (null === (Es = ss.nameTag) || void 0 === Es ? void 0 : Es.iconShadowRGB) || "black",
            [ws, Ls, , , Vs] = qs.icon,
            Fs = "string" === typeof Vs ? Vs : Vs.join(" "),
            is = Qs / Ls,
            Os = ds + (fs - ws * is) / 2,
            ps = xs + (Bs - Qs) / 2,
            us = Gs;
          Cs(us, new Path2D(Fs), Os, ps, is, Ns, Ks, ms.TEXT_SHADOW_WIDTH)
        }(ss, ds, xs, Bs, fs, Vs), Bs
      }
      const Fs = jj(ss);
      if (0 === Fs.length) return 0;
      const is = hs(ss);
      Vs.font = is;
      const Os = null !== rs && void 0 !== rs ? rs : xj(ss, Vs),
        ps = ns(ss) && null !== (ws = (0, Gs.zc)(ss.style)) && void 0 !== ws ? ws : "white";
      let gs = xs + fs;
      return gs -= ms.VERTICAL_PADDING, gs += ns(ss) ? 5 : 0,
        function(ss, ds, xs, fs, Bs, Gs, Ys) {
          let Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : ms.TEXT_SHADOW_WIDTH;
          for (const rs of [-1, 1])
            for (const Bs of [-1, 1]) Ej(Ys, ss, ds + Xs * rs, xs + Xs * Bs, fs, Gs);
          Ej(Ys, ss, ds, xs, fs, Bs)
        }(Fs, ds, gs, is, ps, "black", Vs), Os
    }

    function Ej(ss, ds, xs, fs, Bs, Gs) {
      ss.font = Bs, ss.fillStyle = Gs, ss.fillText(ds, xs, fs)
    }
    const qj = ["Gun"];

    function Nj(ss) {
      if (ns(ss) || Ms(ss)) {
        var ds, xs;
        const fs = null !== (ds = null === (xs = ss.style) || void 0 === xs ? void 0 : xs.fontSize) && void 0 !== ds ? ds : `${ms.DEFAULT_FONT_SIZE}px`;
        return Number(fs.replace("px", "")) || ms.DEFAULT_FONT_SIZE
      }
      return ms.DEFAULT_FONT_SIZE
    }

    function Kj(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Ys = ss.CE.x_(),
        Xs = (0, us.e)(ss, `${xs}Tex`, fs, Bs, {
          mipped: ws.i.nearestLinearMipLinear,
          unmipped: ws.i.nearestLinearMipNearest
        }),
        rs = (0, Ls.q)(ss.CE, xs, (0, Vs.f)({
          width: 1,
          height: 1
        }));
      rs.metadata = new ss.CE.dL, rs.metadata[Fs.F] = !0, rs.billboardMode = is.b.BILLBOARDMODE_ALL, rs.renderingGroupId = Os.e;
      const Es = ss.uH.add([0, 0, 0], 1, 1, rs, [0, 0, 0]);
      let qs;
      ss.uH.R_(Es, ss.uH.names.iH, {
        SK: ds
      });
      const {
        mirror: Ns
      } = (0, gs.e)({
        name: `${xs}Mat`,
        Dw: Ys,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, us.g)(Xs)
        },
        features: ds => {
          (0, us.c)(ds, "planes"), qs = (0, es.d)(ds, ss.CE, Gs ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return rs.material = Ns, Gs ? ss.uH.RJs(Es).zEs = !1 : (0, ps.i)(rs), rs.f_.add((() => {
        Ns.dispose(!1, !0)
      })), {
        planeEId: Es,
        plane: rs,
        texture: Xs,
        lightState: qs
      }
    }

    function wj(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Bs = (0, Os.w)(ds, xs, fs);
      return ss.renderingGroupId = Bs ? Os.e : Os.m, Bs
    }
  },
  42011: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es,
      e: () => Ys,
      g: () => rs,
      j: () => Xs
    });
    var fs = xs(40455),
      Bs = xs(40434),
      Gs = xs(42016);

    function Ys(ss, ds, xs, Bs, Gs) {
      const Ys = function(ss) {
          return !ss.CE.engine.needPOTTextures
        }(ss),
        Xs = Ys ? Gs.mipped : Gs.unmipped;
      return (0, fs.h)(ss.CE.x_(), ds, {
        width: xs,
        height: Bs,
        mipmaps: Ys,
        samplingMode: Xs,
        hasAlpha: !0
      })
    }

    function Xs(ss) {
      (0, fs.J)(ss, !0, !ss.sampler.noMipmap)
    }

    function rs(ss) {
      return {
        diffuseTexture: ss,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: Bs.s.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: Bs.d.premultiplied,
        forceDepthWrite: !0
      }
    }

    function Es(ss, ds) {
      ss.diffuseTexture.sampler.noMipmap || (0, Bs.w)(ss, Gs.e, {
        lodBias: Gs.c[ds]
      })
    }
  },
  42069: (ss, ds, xs) => {
    function fs(ss, ds) {
      return "object" === typeof ss && null !== ss ? Object.assign(ss, {
        startStep: ds
      }) : ss
    }

    function Bs(ss) {
      return "object" === typeof ss && null !== ss && "startStep" in ss ? ss.startStep : null
    }
    xs.d(ds, {
      b: () => Bs,
      c: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);