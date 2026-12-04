export const id = 304;
export const ids = [304];
export const modules = {
  41898: (ss, Ms, qs) => {
    var Ps = {
      "./cape_cow_cream.png": 29897,
      "./cape_cow_normal.png": 29902,
      "./cape_creator_level1.png": 29908,
      "./cape_creator_level2.png": 29911,
      "./cape_creator_level3.png": 29916,
      "./cape_gift.png": 29918,
      "./cape_none.png": 29926,
      "./cape_pig.png": 29932,
      "./cape_sheep.png": 29934,
      "./cape_super.png": 29936,
      "./cape_super_inverted.png": 29938,
      "./cape_youtuber.png": 29940
    };

    function as(ss) {
      var Ms = Ys(ss);
      return qs(Ms)
    }

    function Ys(ss) {
      if (!qs.o(Ps, ss)) {
        var Ms = new Error("Cannot find module '" + ss + "'");
        throw Ms.code = "MODULE_NOT_FOUND", Ms
      }
      return Ps[ss]
    }
    as.keys = function() {
      return Object.keys(Ps)
    }, as.resolve = Ys, ss.exports = as, as.id = 41898
  },
  42279: (ss, Ms, qs) => {
    function Ps(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function as(ss) {
      const Ms = ss.particles;
      return {
        opts: {
          texture: Ms.texture,
          capacity: Ms.capacity,
          minLifeTime: Ms.minLifeTime,
          maxLifeTime: Ms.maxLifeTime,
          minSize: Ms.minSize,
          maxSize: Ms.maxSize,
          minEmitPower: Ms.minEmitPower,
          maxEmitPower: Ms.maxEmitPower,
          emitRate: Ms.emitRate,
          gravity: Ps(Ms.gravity),
          dir1: Ps(Ms.dir1),
          dir2: Ps(Ms.dir2),
          colorGradients: Ms.colorGradients,
          blendMode: Ms.blendMode
        },
        half: [Ms.width / 2, Ms.height / 2, Ms.depth / 2]
      }
    }
    qs.d(Ms, {
      e: () => as
    })
  },
  42275: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      h: () => Ps
    });
    const Ps = 130,
      as = {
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
  42272: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      e: () => Fs,
      h: () => vs,
      l: () => Xs
    });
    var Ps = qs(110),
      as = qs(3482),
      Ys = qs(42275);
    const bs = ["hat", "head"];
    class gs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ss, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.WJ = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ss) {
        var Ms;
        const {
          feet: qs,
          heading: Ps,
          tuning: as
        } = ss, Ys = Math.min(Math.max(ss.dt, 0), .1), {
          pose: bs,
          WJ: gs,
          target: Fs
        } = this;
        if (this.started && Ys > 0) {
          const ss = Math.hypot(qs[0] - this.lastFeet[0], qs[1] - this.lastFeet[1], qs[2] - this.lastFeet[2]);
          this.speed += (ss / Ys - this.speed) * Math.min(Ys / .15, 1)
        }
        this.lastFeet[0] = qs[0], this.lastFeet[1] = qs[1], this.lastFeet[2] = qs[2];
        const zs = this.speed > .3;
        this.stillS = zs ? 0 : this.stillS + Ys;
        const ds = this.stillS >= .6 && !this.tricking(as) ? "perched" : "flying";
        "flying" === ds && "perched" === bs.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Ys, this.stepTrick(as, "flying" === ds && zs && this.sinceTakeOffS >= .4, Ys), bs.mode = ds, bs.moving = zs;
        const os = Math.sin(Ps),
          Bs = Math.cos(Ps);
        "perched" === ds ? (Xs(Fs, qs, as.perchOffset, os, Bs), Fs[1] += ss.headTopY - qs[1]) : (Xs(Fs, qs, as.followOffset, os, Bs), Fs[1] += vs(as, ss.timeS));
        const {
          pos: Os
        } = bs, is = Math.hypot(Fs[0] - Os[0], Fs[1] - Os[1], Fs[2] - Os[2]);
        if (!this.started || is > 8 || "perched" === ds && (this.perchLocked || is < .05)) this.perchLocked = this.started && "perched" === ds, Os[0] = Fs[0], Os[1] = Fs[1], Os[2] = Fs[2], gs[0] = gs[1] = gs[2] = 0;
        else {
          const ss = as.followStiffness;
          for (let Ms = 0; Ms < 3; Ms++) gs[Ms] += (ss * ss * (Fs[Ms] - Os[Ms]) - 2 * ss * gs[Ms]) * Ys, Os[Ms] += gs[Ms] * Ys
        }
        const Ds = Ps + as.yawOffset;
        var ts;
        return this.started ? bs.yaw += ((ts = Ds - bs.yaw) - 2 * Math.PI * Math.round(ts / (2 * Math.PI))) * Math.min(8 * Ys, 1) : bs.yaw = Ds, this.started = !0, bs.seated = "perched" === ds && this.perchLocked, bs.clip = null === (Ms = as.clips) || void 0 === Ms ? void 0 : Ms[this.Ys(ds, as)], bs
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ss) {
        return void 0 !== ss.trick && this.trickS < ss.trick.lengthS
      }
      stepTrick(ss, Ms, qs) {
        var Ps;
        this.trickS += qs;
        const {
          trick: as
        } = ss;
        as && void 0 !== (null === (Ps = ss.clips) || void 0 === Ps ? void 0 : Ps.trick) && Ms && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(as)), this.untilTrickS -= qs, this.untilTrickS <= 0 && !this.tricking(ss) && (this.trickS = 0, this.untilTrickS = this.trickGap(as)))
      }
      trickGap(ss) {
        let {
          minGapS: Ms,
          maxGapS: qs
        } = ss;
        return Ms + (qs - Ms) * this.random()
      }
      Ys(ss, Ms) {
        return "perched" === ss ? this.perchLocked ? "perch" : "land" : this.tricking(Ms) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function vs(ss, Ms) {
      return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * Ms)
    }

    function Fs(ss, Ms) {
      let qs = Ys.h;
      for (const gs of bs) {
        const bs = ss[gs];
        if (void 0 === bs) continue;
        const vs = (0, Ps.b)(Ys.d[gs], bs);
        void 0 !== vs && vs > qs && !zs((0, Ps.b)(as.f[gs], bs), Ms) && (qs = vs)
      }
      return (qs - Ys.h) / 64
    }

    function zs(ss, Ms) {
      var qs;
      const Ps = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== qs ? qs : [];
      return Ps.length > 0 && Ps.every((ss => {
        var qs, Ps;
        return null !== (qs = null === (Ps = ss.hideOnArmourPartsEquip) || void 0 === Ps ? void 0 : Ps.some(Ms)) && void 0 !== qs && qs
      }))
    }

    function Xs(ss, Ms, qs, Ps, as) {
      const [Ys, bs, gs] = qs;
      ss[0] = Ms[0] + Ys * as + gs * Ps, ss[1] = Ms[1] + bs, ss[2] = Ms[2] - Ys * Ps + gs * as
    }
  },
  41971: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs
    });
    var Ps = qs(462),
      as = qs.n(Ps);
    const Ys = [0, 0, 0];

    function bs(ss, Ms, qs, Ps, bs, gs) {
      const vs = Ps ? ss.cameraRotationOffset : as().ZERO;
      as().set(Ys, bs[0], bs[1], 0), as().oJ(Ys, Ys, as().ZERO, ss.PX + ss.DJ[2] + vs[2]), as().XJ(Ys, Ys, as().ZERO, qs + ss.DJ[0] + vs[0]), as().dJ(Ys, Ys, as().ZERO, Ms + ss.DJ[1] + vs[1]), as().add(gs, gs, Ys)
    }
  },
  42240: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(40063),
      as = qs(40904);

    function Ys(ss, Ms) {
      var qs;
      ss.blendMode = Ms.blendMode, ss.minLifeTime = Ms.minLifeTime, ss.maxLifeTime = Ms.maxLifeTime, ss.minSize = Ms.minSize, ss.maxSize = Ms.maxSize, ss.minEmitPower = Ms.minEmitPower, ss.maxEmitPower = Ms.maxEmitPower;
      const Ys = null !== (qs = Ms.gravity) && void 0 !== qs ? qs : [0, 0, 0];
      ss.gravity = new Ps.uB(Ys[0], Ys[1], Ys[2]);
      for (const Ps of Ms.colorGradients) ss.addColorGradient(Ps.timeFraction, (0, as.g)(Ps.minColor), Ps.maxColor ? (0, as.g)(Ps.maxColor) : void 0)
    }
  },
  41832: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Zs,
      f: () => Ws,
      i: () => Qs,
      l: () => cs,
      n: () => Ss,
      o: () => Gs
    });
    var Ps = qs(436),
      as = qs(41845),
      Ys = qs(4430),
      bs = qs(4434),
      gs = qs(41837),
      vs = qs(41843),
      Fs = qs(25),
      zs = qs(103),
      Xs = qs(4592),
      ds = qs(90),
      os = qs(821),
      Bs = qs(36),
      Os = qs(1003),
      is = qs(5384),
      Ds = qs(808);
    const ts = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function Gs(ss) {
      var Ms;
      const qs = null !== (Ms = zs.currentUrl.getSearchParam(ss)) && void 0 !== Ms ? Ms : Bs.h.getItem(ss);
      return null === qs || void 0 === qs || "" === qs ? null : "0" !== qs && "false" !== qs && !1 !== qs && 0 !== qs
    }
    async function Zs(ss, Ms) {
      (0, Ys.s)(null);
      const qs = (0, bs.o)((0, bs.m)(Ms.useWebGpu, !0));
      (0, ds.setWebGpuRequested)("lite" === qs.requested && (0, ds.getWebGpuSupported)());
      const gs = (0, bs.h)(qs.source);
      null !== gs && console.info(`Renderer: ${qs.requested} from ${gs}`), null !== qs.fallbackReason && console.warn(`Renderer: ${qs.fallbackReason}`);
      let zs = qs.fallbackReason;
      if ("webgl2" !== qs.choice) {
        const gs = await async function(ss, Ms, qs, bs) {
          const gs = await (0, ds.probeWebGpuAdapter)();
          if ("usable" !== gs) return (0, ds.setWebGpuFallbackReason)(gs), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (qs && !0 !== Bs.h.getItem(Ps.uc)) {
            if (!0 === Bs.h.getItem(Ds.S)) return (0, ds.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), Ds.j;
            if (!Ms.packForcesWebGpu && !0 === Bs.h.getItem(Ds.L)) return (0, ds.setWebGpuFallbackReason)(Ds.b), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), Ds.f;
            if (await (0, Os.r)(), (0, Os.g)()) return (0, ds.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), Os.d
          }
          let zs = "load_failed";
          try {
            const {
              create: qs
            } = await (0, Ys.m)(bs).load();
            zs = "start_failed";
            const Ps = Fs.d.antiAliasingOnWebGpuAdapter((0, os.j)()),
              as = (0, vs.g)(ss),
              gs = (0, vs.c)(as, {
                size: ss => (0, Xs.n)(as, ss)
              });
            return await qs(ss, {
              pC: Ps,
              sceneDepth: Ms.sceneDepth,
              sunShadow: Ms.sunShadow,
              bufferSize: gs
            })
          } catch (is) {
            const ss = (0, as.c)(is);
            (0, ds.setWebGpuFallbackReason)(ss ? ts[ss] : zs);
            const Ms = null === is || void 0 === is ? void 0 : is.fallbackReason;
            return "string" === typeof Ms ? (console.warn(`Lite could not start, falling back to WebGL: ${String(is)}`), Ms) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", is), "it failed to start (see the console)")
          }
        }(ss, Ms, "setting" === qs.source, qs.choice);
        if ("lite" === qs.choice && Bs.h.setItem(Ds.C, "string" === typeof gs), "string" !== typeof gs) return Fs.d.followGameGpu((0, os.j)(), gs.sampleCount > 1), (0, ds.setWebGpuFallbackReason)("none"), (0, bs.r)(qs), (0, Ys.s)(gs), {
          lite: gs
        };
        zs = (0, bs.d)(qs.choice, [gs]), ss.replaceWith(ss.cloneNode(!1))
      } else "lite" === qs.requested ? (0, ds.setWebGpuFallbackReason)("load_failed") : "default" === qs.source && Ms.webGpuDefaultOffReason ? (0, ds.setWebGpuFallbackReason)(Ms.webGpuDefaultOffReason) : (0, ds.setWebGpuFallbackReason)("not_requested");
      return (0, bs.r)({
        ...qs,
        choice: "webgl2",
        fallbackReason: zs
      }), Fs.d.followGameGpu(null), {
        lite: null
      }
    }

    function Us() {
      return Promise.all([qs.e(315), qs.e(316), qs.e(313), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(325), qs.e(340), qs.e(324), qs.e(318), qs.e(319), qs.e(302), qs.e(0)]).then((() => qs(56464)))
    }
    async function Qs() {
      return (await Us()).createSceneParticleSystem
    }
    async function Ws() {
      Promise.all([qs.e(315), qs.e(656)]).then((() => qs(56554))).then((ss => {
        ss.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [ss, Ms] = await Promise.all([Us(), Promise.all([qs.e(315), qs.e(316), qs.e(313), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(325), qs.e(340), qs.e(324), qs.e(318), qs.e(319), qs.e(302), qs.e(0)]).then((() => qs(56566))), Promise.all([qs.e(315), qs.e(316), qs.e(313), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(325), qs.e(340), qs.e(324), qs.e(318), qs.e(319), qs.e(302), qs.e(0)]).then((() => qs(44606)))]);
      return (0, gs.c)(Ms.SkyMaterial), ss.default
    }

    function Es(ss) {
      return "lite" === (0, bs.o)((0, bs.m)(ss, !1)).choice && (0, ds.getWebGpuSupported)() && !Bs.h.getItem(Ds.C)
    }

    function cs(ss) {
      Es(ss) || Ws().catch((ss => {
        console.warn("Failed to prefetch noa's Babylon backend.", ss)
      }))
    }

    function Ss(ss) {
      (0, is.h)((() => {
        Es(ss) ? (0, Ys.l)().load().catch((ss => {
          console.warn("Failed to prefetch the Lite renderer.", ss)
        })) : cs(ss)
      }))
    }
  },
  41843: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      g: () => bs
    });
    var Ps = qs(25),
      as = qs(36346),
      Ys = qs(4592);

    function bs(ss) {
      var Ms;
      return null !== (Ms = ss.parentElement) && void 0 !== Ms ? Ms : ss
    }

    function gs(ss, Ms) {
      if (ss.clientWidth <= 0 || ss.clientHeight <= 0 || as.d.isHeld()) return null;
      const qs = (0, Ys.o)(),
        [bs, gs] = Ms.size(qs);
      return (0, Ys.s)(bs, gs, qs, Ps.d.get("clientEscMenuOptions").pixelScale)
    }
  },
  41983: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      f: () => as
    });
    const Ps = 2.2;

    function as(ss) {
      let Ms = 0;
      return ss > 5 && (Ms = .12 * Math.min(ss - 5, 15), ss > 20 && (Ms += .01 * (ss - 20))), 1.4 + Ms
    }
  },
  41964: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      g: () => vs,
      i: () => bs,
      m: () => is,
      n: () => Bs,
      q: () => Fs,
      s: () => Xs,
      u: () => zs,
      w: () => Os
    });
    var Ps = qs(40063),
      as = qs(40364),
      Ys = qs(41971);
    const bs = 0,
      gs = 1,
      vs = 18;

    function Fs(ss) {
      return !1 !== ss && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function zs(ss, Ms) {
      return null !== ss && void 0 !== ss ? ss : Ms
    }

    function Xs(ss, Ms, qs) {
      return Ms && !qs ? Math.max(1, ss / vs) : 1
    }
    const ds = new WeakMap,
      os = [0, 0, 0];

    function Bs(ss) {
      const Ms = ss.camera,
        qs = Math.min(Ms.xss, Ms.Vss),
        Ps = 0 !== qs ? Ms.PMs() : ss.pE.Iss(Ms.Kss).aMs,
        as = qs * ss.bloxd.bMs(ss.iN),
        bs = Ms.BMs();
      for (let Ys = 0; Ys < 3; Ys++) os[Ys] = Ps[Ys] - bs[Ys] * as;
      return (0, Ys.e)(Ms, Ms.heading, Ms.pitch, 0 !== qs, ss.OX.EMs().cMs, os), os
    }

    function Os(ss, Ms, qs, as) {
      const Ys = ss.pE.Ras(qs),
        bs = Ys.offset;
      bs[0] = bs[1] = bs[2] = 0;
      const gs = ss.pE.Ras(Ms);
      if (as || !gs || !Ys.mesh.isEnabled() || !Ys.mesh.isVisible) return 1;
      const vs = ss.pE.Iss(qs).aMs,
        Fs = Bs(ss),
        zs = ss.camera.BMs(),
        Xs = Fs[0] - vs[0],
        os = Fs[1] - vs[1],
        Os = Fs[2] - vs[2];
      if (-(zs[0] * Xs + zs[1] * os + zs[2] * Os) <= 0 || Math.hypot(Xs, os, Os) < .1) return 1;
      const is = ss.OX.kN().getFrameId();
      let Ds = ds.get(gs);
      if (Ds || (Ds = {
          frame: -1,
          minimum: new Ps.uB,
          maximum: new Ps.uB,
          valid: !1
        }, ds.set(gs, Ds)), Ds.frame !== is)
        if (Ds.frame = is, gs.Pbs) Ds.valid = ss.OX.hN.getObjectBounds(gs.mN, Ds.minimum, Ds.maximum);
        else {
          Ds.minimum.lqs(1 / 0), Ds.maximum.lqs(-1 / 0), Ds.valid = !1;
          const ss = [gs.mesh, ...gs.mesh.getChildMeshes(!1)];
          for (const Ms of ss) {
            if (!("getTotalVertices" in Ms) || !Ms.isEnabled() || !Ms.isVisible || !Ms.getTotalVertices()) continue;
            Ms.computeWorldMatrix();
            const ss = Ms.mw().boundingBox;
            Ds.minimum.minimizeInPlace(ss.minimumWorld), Ds.maximum.maximizeInPlace(ss.maximumWorld), Ds.valid = !0
          }
        } if (!Ds.valid) return 1;
      const ts = function(ss, Ms, qs, Ps, as) {
        const Ys = Ms[0] - ss[0],
          bs = Ms[1] - ss[1],
          gs = Ms[2] - ss[2],
          vs = Math.hypot(Ys, bs, gs),
          Fs = -(as[0] * Ys + as[1] * bs + as[2] * gs);
        if (vs < .1 || Fs <= 0) return 0;
        const zs = (Math.abs(as[0]) * (Ps.x - qs.x) + Math.abs(as[1]) * (Ps.y - qs.y) + Math.abs(as[2]) * (Ps.z - qs.z)) / 2,
          Xs = -(as[0] * ((qs.x + Ps.x) / 2 - ss[0]) + as[1] * ((qs.y + Ps.y) / 2 - ss[1]) + as[2] * ((qs.z + Ps.z) / 2 - ss[2]));
        return Math.max(0, Math.min((Xs + zs + .01) / Fs, 2 * zs / Fs, 1 - .1 / Fs))
      }(vs, Fs, Ds.minimum, Ds.maximum, ss.camera.BMs());
      for (let Ps = 0; Ps < 3; Ps++) bs[Ps] = (Fs[Ps] - vs[Ps]) * ts;
      return 1 - ts
    }

    function is(ss, Ms) {
      const {
        mesh: qs,
        offset: Ps
      } = ss.pE.Ras(Ms), Ys = ss.pE.Iss(Ms).aMs, bs = Ys[0] + Ps[0], gs = Ys[1] + Ps[1], vs = Ys[2] + Ps[2];
      (0, as.m)(qs, bs, gs, vs)
    }
  },
  41895: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds
    });
    var Ps = qs(40207),
      as = qs(40325),
      Ys = qs(40309),
      bs = qs(40229),
      gs = qs(40215);

    function vs(ss) {
      return `\n\t\t\t\t${(0,gs.B)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, gs.G)(ss, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, gs.G)(ss, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, gs.p)(ss, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function Fs(ss, Ms) {
      let qs = (0, gs.Jb)(ss, "skele" + (Ms - 1));
      for (let as = Ms - 2; as >= 0; as--) qs = (0, gs.yb)(ss, `boneIdx == ${as}`, (0, gs.Jb)(ss, `skele${as}`), qs);
      const Ps = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,gs.G)(ss,"int","boneIdx",(0,gs.Fb)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,gs.G)(ss,"vec3","bone",qs)}\n\t\t\t\t${(0,gs.G)(ss,"vec2","pivot",(0,gs.p)(ss,"vec2","0.0",`${(0,gs.Vb)(ss,"position")}.z`))}\n\t\t\t\t${(0,gs.db)(ss)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Ps}));`:`positionUpdated.yz += ${Ps};`}\n\t\t`
    }

    function zs(ss) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,gs.p)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Xs = {
        x: 0,
        y: 0,
        z: 0,
        Nz(ss, Ms) {
          return this.x = ss[Ms], this.y = ss[Ms + 1], this.z = ss[Ms + 2], this
        }
      },
      ds = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ss, Ms) => ({
          ...(0, Ps.e)("CAPE"),
          BLOXD_CAPE_BONES: `${ss}`,
          BLOXD_CAPE_MAX_Y: (0, as.eb)(Ms)
        }),
        getUniforms(ss) {
          return (0, Ys.c)(function(ss) {
            const Ms = [];
            for (let qs = 0; qs < ss; qs++) Ms.push({
              name: `skele${qs}`,
              type: "highp vec3"
            });
            return Ms
          }(this.skeleLen), "vertex", ss)
        },
        bind(ss) {
          for (let Ms = 0; Ms < this.skeleLen; Ms++) ss.updateVector3(`skele${Ms}`, Xs.Nz(this.skele, 3 * Ms))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ss, Ms) {
          return "vertex" !== ss ? null : {
            CUSTOM_VERTEX_DEFINITIONS: vs(Ms),
            CUSTOM_VERTEX_UPDATE_POSITION: Fs(Ms, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: zs(Ms)
          }
        }
      };
    (0, bs.h)(ds)
  },
  41795: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => zs,
      g: () => Xs
    });
    var Ps = qs(40207),
      as = qs(40309),
      Ys = qs(40215),
      bs = qs(40229);
    const gs = "bloxdTextLodBias",
      vs = [{
        name: gs,
        type: "float"
      }],
      Fs = "bloxdTextSample",
      zs = {
        planes: -.5,
        boards: -.5
      },
      Xs = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Ps.e)("TEXT_SAMPLER"),
        getUniforms: ss => (0, as.c)(vs, "fragment", ss),
        bind(ss) {
          ss.updateFloat(gs, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ss, Ms) {
          if ("fragment" !== ss) return null;
          const qs = (0, Ys.O)(Ms, `vec4 ${Fs}(sampler2D s, vec2 uv, float bias)`, `fn ${Fs}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Ps = (0, Ys.O)(Ms, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            as = `${(0,Ys._)(Ms,"vDiffuseUV")} + uvOffset`,
            bs = (0, Ys.O)(Ms, `${Fs}(diffuseSampler, ${as}, ${(0,Ys.Jb)(Ms,gs)})`, `${Fs}(diffuseSampler, diffuseSamplerSampler, ${as}, ${(0,Ys.Jb)(Ms,gs)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${qs} {\n\t\t\t\t\t${(0,Ys.G)(Ms,"vec4","texel",Ps)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Ys.p)(Ms,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Ys.p)(Ms,"vec3","0.0")}, ${(0,Ys.p)(Ms,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Ys.I)(Ms)]: `baseColor = ${bs};`
          }
        }
      };
    (0, bs.h)(Xs)
  },
  41837: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Fs,
      c: () => gs,
      d: () => vs
    });
    var Ps = qs(40356),
      as = qs(40248);
    const Ys = new Set;
    let bs = null;

    function gs(ss) {
      bs = ss
    }

    function vs(ss) {
      if (!bs) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new bs("sky", ss)
    }

    function Fs(ss, Ms, qs) {
      if (!(0, Ps.e)(ss)) return void ss.material.forceCompilation(ss, Ms);
      const bs = () => {
        if (ss.WK()) return void Ys.delete(ss);
        const Ps = (0, as.eb)(ss.material);
        if (![null === Ps || void 0 === Ps ? void 0 : Ps.diffuseTexture, null === Ps || void 0 === Ps ? void 0 : Ps.opacityTexture, null === Ps || void 0 === Ps ? void 0 : Ps.emissiveTexture, null === Ps || void 0 === Ps ? void 0 : Ps.reflectionTexture].every((ss => !ss || qs.prepareTexture(ss)))) return Ys.add(ss), void setTimeout(bs, 16);
        Ys.delete(ss), Ms()
      };
      bs()
    }
  },
  41961: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ys,
      e: () => qM,
      f: () => Ns,
      j: () => BM,
      n: () => zM,
      r: () => FM,
      s: () => hs,
      u: () => sM,
      w: () => us,
      A: () => gM,
      D: () => OM
    });
    var Ps = qs(1467),
      as = qs(1511),
      Ys = qs(436),
      bs = qs(747),
      gs = qs(2524),
      vs = qs(1728),
      Fs = qs(5823),
      zs = qs(5843),
      Xs = qs(2779),
      ds = qs(40267),
      os = qs(40260),
      Bs = qs(40940),
      Os = qs(40532),
      is = qs(40405),
      Ds = qs(40185),
      ts = qs(41964),
      Gs = qs(40966),
      Zs = qs(41792),
      Us = qs(40234),
      Qs = qs(40335),
      Ws = qs(766),
      Es = qs(1519),
      cs = qs(2380),
      Ss = qs(4996),
      ps = qs(4989),
      Hs = qs(2348),
      Ks = qs(25),
      ns = qs(10782),
      Is = qs(5802),
      ks = qs(5825),
      xs = qs(5833);

    function Ls(ss, Ms, qs, Ps, as, Ys, bs, gs) {
      for (const vs of [-1, 1])
        for (const Ys of [-1, 1]) Ts(ss, Ms, qs + gs * vs, Ps + gs * Ys, as, bs);
      Ts(ss, Ms, qs, Ps, as, Ys)
    }

    function Ts(ss, Ms, qs, Ps, as, Ys) {
      ss.save(), ss.translate(qs, Ps), ss.scale(as, as), ss.fillStyle = Ys, ss.fill(Ms), ss.restore()
    }
    var ls = qs(38767),
      As = qs(38782);
    const fs = Object.create(null),
      Rs = Object.create(null),
      ys = {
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
      Cs = {
        text: ss => `bolder ${ss}px 'Jetbrains Mono'`
      },
      es = 41;

    function hs(ss, Ms) {
      return ss.flatMap((ss => {
        var qs;
        if ("object" === typeof ss && "chatTag" in ss) return [ss];
        if (Vs(ss)) return [ss];
        if ((0, Ys.Db)(ss)) return [{
          str: ""
        }];
        if ((0, Ys.Bb)(ss)) {
          const qs = (0, ns.c)(ss.action);
          if (qs) {
            var bs;
            const Ps = ss.style;
            return [{
              icon: (0, ns.g)(qs),
              style: {
                fontSize: null !== (bs = null === Ps || void 0 === Ps ? void 0 : Ps.fontSize) && void 0 !== bs ? bs : `${Ms}px`,
                opacity: null === Ps || void 0 === Ps ? void 0 : Ps.opacity
              }
            }]
          }
          const Ps = (0, Hs.x)(ss.action, Ks.d.get("isTouchScreen")),
            as = (0, Hs.u)(ss.action);
          null === Ps && null === as && console.warn(`No key binding found for action: ${ss.action}`), ss = {
            str: null !== Ps && void 0 !== Ps ? Ps : (0, Hs.q)(as),
            style: ss.style
          }
        }
        let gs;
        return gs = "string" !== typeof ss && "str" in ss ? ss : {
            str: ss
          }, null !== (qs = gs.style) && void 0 !== qs && qs.fontSize ? gs.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : gs.style ? gs.style.fontSize = `${Ms}px` : gs.style = {
            fontSize: `${Ms}px`
          },
          function(ss) {
            if ("object" !== typeof ss.str || !("translationKey" in ss.str)) return [ss];
            const Ms = as.f.get().getCurrentLanguageCode(),
              qs = (0, Ps.t)(ss.str.params, cs.c.shown),
              Ys = (0, Ps.x)(Ms, ss.str.translationKey, qs);
            if (Ys.every((ss => "string" === typeof ss))) return [ss];
            return Ys.map((Ms => "string" === typeof Ms ? {
              str: Ms,
              style: ss.style
            } : {
              icon: Ms.icon,
              style: {
                fontSize: ss.style.fontSize,
                opacity: ss.style.opacity
              }
            }))
          }(gs)
      }))
    }

    function Ns(ss) {
      const Ms = Object.keys(ss).length;
      return {
        width: ys.EFFECT_ICON_SIZE * Ms,
        height: Ms > 0 ? ys.EFFECT_ICON_SIZE : 0
      }
    }

    function us(ss) {
      return ss && void 0 !== ss.str
    }

    function Vs(ss) {
      return ss && "object" === typeof ss && "icon" in ss && !("mainRGB" in ss)
    }

    function ws(ss) {
      return ss && "object" === typeof ss && "mainRGB" in ss
    }

    function rs(ss) {
      var Ms, qs;
      const Ps = null !== (Ms = us(ss) ? null === (qs = ss.style) || void 0 === qs ? void 0 : qs.fontSize : void 0) && void 0 !== Ms ? Ms : `${ys.DEFAULT_FONT_SIZE}px`;
      return Cs.text(Number(Ps.replace("px", "")))
    }

    function ms(ss) {
      var Ms;
      const qs = null !== (Ms = Object.hasOwn(As.d, ss) ? As.d[ss] : null) && void 0 !== Ms ? Ms : (0, vs.b)(ss, (0, vs.h)(ss));
      return qs || console.warn(`Unknown rank icon "${ss}" \u2014 not in the bundled Font Awesome subset.`), qs
    }

    function sM(ss) {
      return ws(ss) ? "" : MM(ss)
    }

    function MM(ss) {
      if (!us(ss)) return "";
      if ("string" === typeof ss.str) return ss.str;
      if ("translationKey" in ss.str) {
        const Ms = as.f.get().getCurrentLanguageCode(),
          qs = (0, Ps.t)(ss.str.params, cs.c.shown);
        return (0, Ps.B)(Ms, ss.str.translationKey, qs)
      }
      return "entityName" in ss.str ? (0, Es.d)(ss.str.entityName, cs.c.shown) : ""
    }

    function qM(ss, Ms) {
      if ((0, Ws.F)(ss) || 0 === ss.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let qs = 0;
      for (const bs of ss) {
        const ss = oM(bs);
        qs = Math.max(qs, ss)
      }
      const Ps = qs + ys.VERTICAL_PADDING,
        as = [];
      let Ys = 0;
      Ys += YM(void 0, ss[0]);
      for (let bs = 0; bs < ss.length; bs++) {
        const qs = ss[bs],
          Ps = {
            x: Ys,
            width: 0
          };
        Ys += PM(qs, Ms), Ys += YM(qs, ss[bs + 1]), Ps.width = Ys - Ps.x, as.push(Ps)
      }
      return {
        width: Ys,
        height: Ps,
        sizeCache: as
      }
    }

    function PM(ss, Ms) {
      if (Vs(ss)) return oM(ss);
      if (ws(ss)) return ss.icon === bs.p ? gs.c + ys.HORIZONTAL_PADDING : function(ss) {
        const Ms = ms(ss);
        if (!Ms) return es;
        const [qs, Ps] = Ms.icon;
        return es * (qs / Ps)
      }(ss.icon) + ys.HORIZONTAL_PADDING;
      const qs = rs(ss);
      return function(ss, Ms, qs) {
        return qs.font = Ms, qs.measureText(ss).width
      }(MM(ss), qs, Ms)
    }

    function aM(ss) {
      return us(ss) || Vs(ss)
    }

    function YM(ss, Ms) {
      const qs = aM(ss),
        Ps = aM(Ms);
      return void 0 === ss && !Ps || !qs && void 0 === Ms ? 0 : qs !== Ps ? .5 * ys.HORIZONTAL_PADDING : 0
    }
    let bM;

    function gM() {
      return bM ??= document.createElement("canvas").getContext("2d"), bM
    }
    const vM = () => 0;

    function FM(ss, Ms, qs, Ps, as) {
      let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : vM;
      Ms += YM(void 0, ss[0]);
      for (let bs = 0; bs < ss.length; bs++) {
        const gs = ss[bs],
          vs = zM(gs, Ms, qs, Ps, as, void 0, Ys);
        Ms += 0 === vs ? 0 : vs + YM(gs, ss[bs + 1])
      }
    }

    function zM(ss, Ms, qs, Ps, as, vs) {
      var os;
      let Bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : vM;
      if (Vs(ss)) {
        const Ps = oM(ss);
        return function(ss, Ms, qs, Ps, as) {
          var bs;
          let gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : vM;
          const vs = (0, ds.m)(as);
          qs += ys.VERTICAL_PADDING / 2;
          const os = gs(),
            Bs = (0, ns.l)(ss.icon),
            Os = (0, ls.i)(ss.icon);
          if (Os) {
            var is;
            const as = null !== (is = (0, Ys.hc)(ss.style)) && void 0 !== is ? is : "white";
            return void
            function(ss, Ms, qs, Ps, as, Ys, bs) {
              let {
                width: gs,
                height: vs,
                path: Fs
              } = Ms;
              const zs = as / Math.max(gs, vs);
              Ls(ss, new Path2D(Fs), qs + (as - gs * zs) / 2, Ps + (as - vs * zs) / 2, zs, Ys, "black", bs)
            }(vs, Os, Ms, qs, Ps, as, ys.TEXT_SHADOW_WIDTH)
          }
          const Ds = ss => {
            if (os === gs())
              if (vs.imageSmoothingEnabled = Bs, Bs && ss.width > ss.height) {
                const as = Ps * ss.height / ss.width;
                vs.drawImage(ss, Ms, qs + (Ps - as) / 2, Ps, as)
              } else vs.drawImage(ss, Ms, qs, Ps, Ps)
          };
          if (Rs[ss.icon]) return void Ds(Rs[ss.icon]);
          if (fs[ss.icon]) {
            const Ms = fs[ss.icon];
            if (Ms.complete) return void Ds(Ms)
          }
          const ts = (0, Is.h)(ss.icon, Ps);
          if (ts) return void Ds(ts);
          const Gs = function(ss) {
              const Ms = (0, ns.j)(ss);
              if (null !== Ms) return {
                url: Ms,
                type: "padGlyph"
              };
              if (Fs.b.includes(ss)) return {
                url: ps.b.getTexture(ss, Ss.j.ICON).url,
                type: "ingameIcon"
              };
              {
                var qs;
                const Ms = null === (qs = Xs.k.itemsClient[ss]) || void 0 === qs ? void 0 : qs.type;
                return dM.includes(Ms) ? (console.error(new Error(`Invalid icon type ${Ms} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, ks.e)(Ms) ? {
                  url: "",
                  type: Ms
                } : "GrayscaleArmour" === Ms || zs.d[ss] ? {
                  url: (0, xs.f)(ss),
                  type: Ms,
                  tint: (0, zs.f)(ss)
                } : {
                  url: (0, xs.f)(ss),
                  type: Ms
                }
              }
            }(ss.icon),
            Us = Gs.tint;
          let Qs = Gs.url;
          if ((0, ks.e)(null === (bs = Xs.k.itemsClient[ss.icon]) || void 0 === bs ? void 0 : bs.type)) {
            const Ms = ss.icon;
            if (!Xs.k.itemsClient[Ms].itemTexture) return void(0, Is.g)(Ms, Ps).then((ss => {
              Ds(ss), (0, Zs.k)(as)
            }), (() => {}));
            Qs = (0, xs.f)(Ms)
          }
          if (!Qs) return;
          const Ws = new Image;
          Bs && (Ws.crossOrigin = "anonymous");
          if (Ws.src = Qs, Us) return void(Ws.onload = () => {
            const Ms = function(ss, Ms) {
              let [qs, Ps, as] = Ms;
              const Ys = document.createElement("canvas");
              Ys.width = ss.naturalWidth, Ys.height = ss.naturalHeight;
              const bs = Ys.getContext("2d", {
                willReadFrequently: !0
              });
              return bs.drawImage(ss, 0, 0), bs.globalCompositeOperation = "multiply", bs.fillStyle = `rgb(${qs}, ${Ps}, ${as})`, bs.fillRect(0, 0, Ys.width, Ys.height), bs.globalCompositeOperation = "destination-in", bs.drawImage(ss, 0, 0), Ys
            }(Ws, Us);
            Rs[ss.icon] = Ms, Ds(Ms), (0, Zs.k)(as)
          });
          fs[ss.icon] = Ws, Ws.onload = () => {
            Ds(Ws), (0, Zs.k)(as)
          }
        }(ss, Ms, qs, Ps, as, Bs), Ps
      }
      const Os = (0, ds.m)(as);
      if (ws(ss)) {
        const as = null !== vs && void 0 !== vs ? vs : PM(ss, Os);
        return function(ss, Ms, qs, Ps, as, Ys) {
          var vs, Fs;
          if (ss.icon === bs.p) {
            const ss = Ys;
            return void(0, gs.i)(ss, Ms, qs, Ps, as, ((Ms, qs, Ps, as, Ys, bs) => {
              Ls(ss, Ms, qs, Ps, as, Ys, bs, ys.TEXT_SHADOW_WIDTH)
            }))
          }
          Ys.fillStyle = ss.mainRGB, Ys.fillRect(Ms, qs, Ps, as);
          const zs = ms(ss.icon);
          if (!zs) return;
          const Xs = (null === (vs = ss.nameTag) || void 0 === vs ? void 0 : vs.iconRGB) || "white",
            ds = (null === (Fs = ss.nameTag) || void 0 === Fs ? void 0 : Fs.iconShadowRGB) || "black",
            [os, Bs, , , Os] = zs.icon,
            is = "string" === typeof Os ? Os : Os.join(" "),
            Ds = es / Bs,
            ts = Ms + (Ps - os * Ds) / 2,
            Gs = qs + (as - es) / 2,
            Zs = Ys;
          Ls(Zs, new Path2D(is), ts, Gs, Ds, Xs, ds, ys.TEXT_SHADOW_WIDTH)
        }(ss, Ms, qs, as, Ps, Os), as
      }
      const is = MM(ss);
      if (0 === is.length) return 0;
      const Ds = rs(ss);
      Os.font = Ds;
      const ts = null !== vs && void 0 !== vs ? vs : PM(ss, Os),
        Gs = us(ss) && null !== (os = (0, Ys.hc)(ss.style)) && void 0 !== os ? os : "white";
      let Us = qs + Ps;
      return Us -= ys.VERTICAL_PADDING, Us += us(ss) ? 5 : 0,
        function(ss, Ms, qs, Ps, as, Ys, bs) {
          let gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : ys.TEXT_SHADOW_WIDTH;
          for (const vs of [-1, 1])
            for (const as of [-1, 1]) XM(bs, ss, Ms + gs * vs, qs + gs * as, Ps, Ys);
          XM(bs, ss, Ms, qs, Ps, as)
        }(is, Ms, Us, Ds, Gs, "black", Os), ts
    }

    function XM(ss, Ms, qs, Ps, as, Ys) {
      ss.font = as, ss.fillStyle = Ys, ss.fillText(Ms, qs, Ps)
    }
    const dM = ["Gun"];

    function oM(ss) {
      if (us(ss) || Vs(ss)) {
        var Ms, qs;
        const Ps = null !== (Ms = null === (qs = ss.style) || void 0 === qs ? void 0 : qs.fontSize) && void 0 !== Ms ? Ms : `${ys.DEFAULT_FONT_SIZE}px`;
        return Number(Ps.replace("px", "")) || ys.DEFAULT_FONT_SIZE
      }
      return ys.DEFAULT_FONT_SIZE
    }

    function BM(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const bs = ss.OX.kN(),
        gs = (0, Zs.e)(ss, `${qs}Tex`, Ps, as, {
          mipped: os.k.nearestLinearMipLinear,
          unmipped: os.k.nearestLinearMipNearest
        }),
        vs = (0, Bs.n)(ss.OX, qs, (0, Os.i)({
          width: 1,
          height: 1
        }));
      vs.metadata = new ss.OX.qJ, vs.metadata[is.F] = !0, vs.billboardMode = Ds.c.BILLBOARDMODE_ALL, vs.renderingGroupId = ts.d;
      const Fs = ss.pE.add([0, 0, 0], 1, 1, vs, [0, 0, 0]);
      let zs;
      ss.pE.lV(Fs, ss.pE.names.OE, {
        cB: Ms
      });
      const {
        mirror: Xs
      } = (0, Us.b)({
        name: `${qs}Mat`,
        mO: bs,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, Zs.g)(gs)
        },
        features: Ms => {
          (0, Zs.b)(Ms, "planes"), zs = (0, Qs.e)(Ms, ss.OX, Ys ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return vs.material = Xs, Ys ? ss.pE.Ras(Fs).rzs = !1 : (0, Gs.f)(vs), vs.lN.add((() => {
        Xs.dispose(!1, !0)
      })), {
        planeEId: Fs,
        plane: vs,
        texture: gs,
        lightState: zs
      }
    }

    function OM(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const as = (0, ts.q)(Ms, qs, Ps);
      return ss.renderingGroupId = as ? ts.d : ts.i, as
    }
  },
  41792: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Fs,
      e: () => bs,
      g: () => vs,
      k: () => gs
    });
    var Ps = qs(40267),
      as = qs(40248),
      Ys = qs(41795);

    function bs(ss, Ms, qs, as, Ys) {
      const bs = function(ss) {
          return !ss.OX.engine.needPOTTextures
        }(ss),
        gs = bs ? Ys.mipped : Ys.unmipped;
      return (0, Ps.o)(ss.OX.kN(), Ms, {
        width: qs,
        height: as,
        mipmaps: bs,
        samplingMode: gs,
        hasAlpha: !0
      })
    }

    function gs(ss) {
      (0, Ps.O)(ss, !0, !ss.sampler.noMipmap)
    }

    function vs(ss) {
      return {
        diffuseTexture: ss,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: as.q.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: as.d.premultiplied,
        forceDepthWrite: !0
      }
    }

    function Fs(ss, Ms) {
      ss.diffuseTexture.sampler.noMipmap || (0, as.t)(ss, Ys.g, {
        lodBias: Ys.e[Ms]
      })
    }
  },
  41845: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return "object" === typeof ss && null !== ss ? Object.assign(ss, {
        startStep: Ms
      }) : ss
    }

    function as(ss) {
      return "object" === typeof ss && null !== ss && "startStep" in ss ? ss.startStep : null
    }
    qs.d(Ms, {
      c: () => as,
      e: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);