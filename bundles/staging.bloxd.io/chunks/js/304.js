export const id = 304;
export const ids = [304];
export const modules = {
  42349: (ss, Cs, ts) => {
    function ks(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function os(ss) {
      const Cs = ss.particles;
      return {
        opts: {
          texture: Cs.texture,
          capacity: Cs.capacity,
          minLifeTime: Cs.minLifeTime,
          maxLifeTime: Cs.maxLifeTime,
          minSize: Cs.minSize,
          maxSize: Cs.maxSize,
          minEmitPower: Cs.minEmitPower,
          maxEmitPower: Cs.maxEmitPower,
          emitRate: Cs.emitRate,
          gravity: ks(Cs.gravity),
          dir1: ks(Cs.dir1),
          dir2: ks(Cs.dir2),
          colorGradients: Cs.colorGradients,
          blendMode: Cs.blendMode
        },
        half: [Cs.width / 2, Cs.height / 2, Cs.depth / 2]
      }
    }
    ts.d(Cs, {
      b: () => os
    })
  },
  42341: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      f: () => ks
    });
    const ks = 130,
      os = {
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
  42335: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      e: () => hs,
      g: () => zs,
      j: () => xs
    });
    var ks = ts(110),
      os = ts(3507),
      Es = ts(42341);
    const Ps = ["hat", "head"];
    class Os {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ss, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.WT = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ss) {
        var Cs;
        const {
          feet: ts,
          heading: ks,
          tuning: os
        } = ss, Es = Math.min(Math.max(ss.dt, 0), .1), {
          pose: Ps,
          WT: Os,
          target: hs
        } = this;
        if (this.started && Es > 0) {
          const ss = Math.hypot(ts[0] - this.lastFeet[0], ts[1] - this.lastFeet[1], ts[2] - this.lastFeet[2]);
          this.speed += (ss / Es - this.speed) * Math.min(Es / .15, 1)
        }
        this.lastFeet[0] = ts[0], this.lastFeet[1] = ts[1], this.lastFeet[2] = ts[2];
        const ps = this.speed > .3;
        this.stillS = ps ? 0 : this.stillS + Es;
        const Ds = this.stillS >= .6 && !this.tricking(os) ? "perched" : "flying";
        "flying" === Ds && "perched" === Ps.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Es, this.stepTrick(os, "flying" === Ds && ps && this.sinceTakeOffS >= .4, Es), Ps.mode = Ds, Ps.moving = ps;
        const qs = Math.sin(ks),
          fs = Math.cos(ks);
        "perched" === Ds ? (xs(hs, ts, os.perchOffset, qs, fs), hs[1] += ss.headTopY - ts[1]) : (xs(hs, ts, os.followOffset, qs, fs), hs[1] += zs(os, ss.timeS));
        const {
          pos: Hs
        } = Ps, Ts = Math.hypot(hs[0] - Hs[0], hs[1] - Hs[1], hs[2] - Hs[2]);
        if (!this.started || Ts > 8 || "perched" === Ds && (this.perchLocked || Ts < .05)) this.perchLocked = this.started && "perched" === Ds, Hs[0] = hs[0], Hs[1] = hs[1], Hs[2] = hs[2], Os[0] = Os[1] = Os[2] = 0;
        else {
          const ss = os.followStiffness;
          for (let Cs = 0; Cs < 3; Cs++) Os[Cs] += (ss * ss * (hs[Cs] - Hs[Cs]) - 2 * ss * Os[Cs]) * Es, Hs[Cs] += Os[Cs] * Es
        }
        const Ms = ks + os.yawOffset;
        var ws;
        return this.started ? Ps.yaw += ((ws = Ms - Ps.yaw) - 2 * Math.PI * Math.round(ws / (2 * Math.PI))) * Math.min(8 * Es, 1) : Ps.yaw = Ms, this.started = !0, Ps.seated = "perched" === Ds && this.perchLocked, Ps.clip = null === (Cs = os.clips) || void 0 === Cs ? void 0 : Cs[this.Es(Ds, os)], Ps
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ss) {
        return void 0 !== ss.trick && this.trickS < ss.trick.lengthS
      }
      stepTrick(ss, Cs, ts) {
        var ks;
        this.trickS += ts;
        const {
          trick: os
        } = ss;
        os && void 0 !== (null === (ks = ss.clips) || void 0 === ks ? void 0 : ks.trick) && Cs && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(os)), this.untilTrickS -= ts, this.untilTrickS <= 0 && !this.tricking(ss) && (this.trickS = 0, this.untilTrickS = this.trickGap(os)))
      }
      trickGap(ss) {
        let {
          minGapS: Cs,
          maxGapS: ts
        } = ss;
        return Cs + (ts - Cs) * this.random()
      }
      Es(ss, Cs) {
        return "perched" === ss ? this.perchLocked ? "perch" : "land" : this.tricking(Cs) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function zs(ss, Cs) {
      return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * Cs)
    }

    function hs(ss, Cs) {
      let ts = Es.f;
      for (const Os of Ps) {
        const Ps = ss[Os];
        if (void 0 === Ps) continue;
        const zs = (0, ks.b)(Es.c[Os], Ps);
        void 0 !== zs && zs > ts && !ps((0, ks.b)(os.e[Os], Ps), Cs) && (ts = zs)
      }
      return (ts - Es.f) / 64
    }

    function ps(ss, Cs) {
      var ts;
      const ks = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== ts ? ts : [];
      return ks.length > 0 && ks.every((ss => {
        var ts, ks;
        return null !== (ts = null === (ks = ss.hideOnArmourPartsEquip) || void 0 === ks ? void 0 : ks.some(Cs)) && void 0 !== ts && ts
      }))
    }

    function xs(ss, Cs, ts, ks, os) {
      const [Es, Ps, Os] = ts;
      ss[0] = Cs[0] + Es * os + Os * ks, ss[1] = Cs[1] + Ps, ss[2] = Cs[2] - Es * ks + Os * os
    }
  },
  42052: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps
    });
    var ks = ts(416),
      os = ts.n(ks);
    const Es = [0, 0, 0];

    function Ps(ss, Cs, ts, ks, Ps, Os) {
      const zs = ks ? ss.cameraRotationOffset : os().ZERO;
      os().set(Es, Ps[0], Ps[1], 0), os().aT(Es, Es, os().ZERO, ss.yx + ss.KT[2] + zs[2]), os().VT(Es, Es, os().ZERO, ts + ss.KT[0] + zs[0]), os().GT(Es, Es, os().ZERO, Cs + ss.KT[1] + zs[1]), os().add(Os, Os, Es)
    }
  },
  42310: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks = ts(40163),
      os = ts(40930);

    function Es(ss, Cs) {
      var ts;
      ss.blendMode = Cs.blendMode, ss.minLifeTime = Cs.minLifeTime, ss.maxLifeTime = Cs.maxLifeTime, ss.minSize = Cs.minSize, ss.maxSize = Cs.maxSize, ss.minEmitPower = Cs.minEmitPower, ss.maxEmitPower = Cs.maxEmitPower;
      const Es = null !== (ts = Cs.gravity) && void 0 !== ts ? ts : [0, 0, 0];
      ss.gravity = new ks.pH(Es[0], Es[1], Es[2]);
      for (const ks of Cs.colorGradients) ss.addColorGradient(ks.timeFraction, (0, os.j)(ks.minColor), ks.maxColor ? (0, os.j)(ks.maxColor) : void 0)
    }
  },
  41927: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => As,
      c: () => ns,
      d: () => us,
      f: () => ls,
      j: () => Vs,
      m: () => Xs
    });
    var ks = ts(392),
      os = ts(41948),
      Es = ts(4524),
      Ps = ts(4528),
      Os = ts(41932),
      zs = ts(41940),
      hs = ts(12),
      ps = ts(100),
      xs = ts(4671),
      Ds = ts(91),
      qs = ts(758),
      fs = ts(21),
      Hs = ts(943),
      Ts = ts(5483),
      Ms = ts(746);
    const ws = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function Xs(ss) {
      var Cs;
      const ts = null !== (Cs = ps.currentUrl.getSearchParam(ss)) && void 0 !== Cs ? Cs : fs.i.getItem(ss);
      return null === ts || void 0 === ts || "" === ts ? null : "0" !== ts && "false" !== ts && !1 !== ts && 0 !== ts
    }
    async function As(ss, Cs) {
      (0, Es.A)(null);
      const ts = (0, Ps.h)((0, Ps.g)(Cs.useWebGpu, !0));
      (0, Ds.setWebGpuRequested)("lite" === ts.requested && (0, Ds.getWebGpuSupported)());
      const Os = (0, Ps.d)(ts.source);
      null !== Os && console.info(`Renderer: ${ts.requested} from ${Os}`), null !== ts.fallbackReason && console.warn(`Renderer: ${ts.fallbackReason}`);
      let ps = ts.fallbackReason;
      if ("webgl2" !== ts.choice) {
        const Os = await async function(ss, Cs, ts, Ps) {
          const Os = await (0, Ds.probeWebGpuAdapter)();
          if ("usable" !== Os) return (0, Ds.setWebGpuFallbackReason)(Os), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (ts && !0 !== fs.i.getItem(ks.xc)) {
            if (!0 === fs.i.getItem(Ms.V)) return (0, Ds.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), Ms.i;
            if (!Cs.packForcesWebGpu && !0 === fs.i.getItem(Ms.L)) return (0, Ds.setWebGpuFallbackReason)(Ms.d), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), Ms.h;
            if (await (0, Hs.l)(), (0, Hs.e)()) return (0, Ds.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), Hs.c
          }
          let ps = "load_failed";
          try {
            const {
              create: ts
            } = await (0, Es.o)(Ps).load();
            ps = "start_failed";
            const ks = hs.c.antiAliasingOnWebGpuAdapter((0, qs.k)()),
              os = (0, zs.g)(ss),
              Os = (0, zs.c)(os, {
                size: ss => (0, xs.h)(os, ss)
              });
            return await ts(ss, {
              mI: ks,
              sceneDepth: Cs.sceneDepth,
              sunShadow: Cs.sunShadow,
              bufferSize: Os
            })
          } catch (Ts) {
            const ss = (0, os.c)(Ts);
            (0, Ds.setWebGpuFallbackReason)(ss ? ws[ss] : ps);
            const Cs = null === Ts || void 0 === Ts ? void 0 : Ts.fallbackReason;
            return "string" === typeof Cs ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Ts)}`), Cs) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Ts), "it failed to start (see the console)")
          }
        }(ss, Cs, "setting" === ts.source, ts.choice);
        if ("lite" === ts.choice && fs.i.setItem(Ms.B, "string" === typeof Os), "string" !== typeof Os) return hs.c.followGameGpu((0, qs.k)(), Os.sampleCount > 1), (0, Ds.setWebGpuFallbackReason)("none"), (0, Ps.l)(ts), (0, Es.A)(Os), {
          lite: Os
        };
        ps = (0, Ps.c)(ts.choice, [Os]), ss.replaceWith(ss.cloneNode(!1))
      } else "lite" === ts.requested ? (0, Ds.setWebGpuFallbackReason)("load_failed") : "default" === ts.source && Cs.webGpuDefaultOffReason ? (0, Ds.setWebGpuFallbackReason)(Cs.webGpuDefaultOffReason) : (0, Ds.setWebGpuFallbackReason)("not_requested");
      return (0, Ps.l)({
        ...ts,
        choice: "webgl2",
        fallbackReason: ps
      }), hs.c.followGameGpu(null), {
        lite: null
      }
    }

    function Ss() {
      return Promise.all([ts.e(315), ts.e(316), ts.e(313), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(325), ts.e(340), ts.e(324), ts.e(318), ts.e(319), ts.e(302), ts.e(0)]).then((() => ts(56450)))
    }
    async function us() {
      return (await Ss()).createSceneParticleSystem
    }
    async function ns() {
      Promise.all([ts.e(315), ts.e(656)]).then((() => ts(56530))).then((ss => {
        ss.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [ss, Cs] = await Promise.all([Ss(), Promise.all([ts.e(315), ts.e(316), ts.e(313), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(325), ts.e(340), ts.e(324), ts.e(318), ts.e(319), ts.e(302), ts.e(0)]).then((() => ts(56545))), Promise.all([ts.e(315), ts.e(316), ts.e(313), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(325), ts.e(340), ts.e(324), ts.e(318), ts.e(319), ts.e(302), ts.e(0)]).then((() => ts(44658)))]);
      return (0, Os.h)(Cs.SkyMaterial), ss.default
    }

    function vs(ss) {
      return "lite" === (0, Ps.h)((0, Ps.g)(ss, !1)).choice && (0, Ds.getWebGpuSupported)() && !fs.i.getItem(Ms.B)
    }

    function ls(ss) {
      vs(ss) || ns().catch((ss => {
        console.warn("Failed to prefetch noa's Babylon backend.", ss)
      }))
    }

    function Vs(ss) {
      (0, Ts.f)((() => {
        vs(ss) ? (0, Es.m)().load().catch((ss => {
          console.warn("Failed to prefetch the Lite renderer.", ss)
        })) : ls(ss)
      }))
    }
  },
  41940: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      g: () => Ps
    });
    var ks = ts(12),
      os = ts(36431),
      Es = ts(4671);

    function Ps(ss) {
      var Cs;
      return null !== (Cs = ss.parentElement) && void 0 !== Cs ? Cs : ss
    }

    function Os(ss, Cs) {
      if (ss.clientWidth <= 0 || ss.clientHeight <= 0 || os.c.isHeld()) return null;
      const ts = (0, Es.k)(),
        [Ps, Os] = Cs.size(ts);
      return (0, Es.n)(Ps, Os, ts, ks.c.get("clientEscMenuOptions").pixelScale)
    }
  },
  42058: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      f: () => os
    });
    const ks = 2.2;

    function os(ss) {
      let Cs = 0;
      return ss > 5 && (Cs = .12 * Math.min(ss - 5, 15), ss > 20 && (Cs += .01 * (ss - 20))), 1.4 + Cs
    }
  },
  42048: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      d: () => zs,
      g: () => Ps,
      j: () => Ts,
      k: () => fs,
      n: () => hs,
      p: () => xs,
      r: () => ps,
      v: () => Hs
    });
    var ks = ts(40163),
      os = ts(40422),
      Es = ts(42052);
    const Ps = 0,
      Os = 1,
      zs = 18;

    function hs(ss) {
      return !1 !== ss && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function ps(ss, Cs) {
      return null !== ss && void 0 !== ss ? ss : Cs
    }

    function xs(ss, Cs, ts) {
      return Cs && !ts ? Math.max(1, ss / zs) : 1
    }
    const Ds = new WeakMap,
      qs = [0, 0, 0];

    function fs(ss) {
      const Cs = ss.camera,
        ts = Math.min(Cs.Yss, Cs.kCs),
        ks = 0 !== ts ? Cs.pCs() : ss.jF.Jss(Cs.Zss).xCs,
        os = ts * ss.bloxd.qCs(ss.RY),
        Ps = Cs.SCs();
      for (let Es = 0; Es < 3; Es++) qs[Es] = ks[Es] - Ps[Es] * os;
      return (0, Es.c)(Cs, Cs.heading, Cs.pitch, 0 !== ts, ss.CD.BCs().bCs, qs), qs
    }

    function Hs(ss, Cs, ts, os) {
      const Es = ss.jF.OEs(ts),
        Ps = Es.offset;
      Ps[0] = Ps[1] = Ps[2] = 0;
      const Os = ss.jF.OEs(Cs);
      if (os || !Os || !Es.mesh.isEnabled() || !Es.mesh.isVisible) return 1;
      const zs = ss.jF.Jss(ts).xCs,
        hs = fs(ss),
        ps = ss.camera.SCs(),
        xs = hs[0] - zs[0],
        qs = hs[1] - zs[1],
        Hs = hs[2] - zs[2];
      if (-(ps[0] * xs + ps[1] * qs + ps[2] * Hs) <= 0 || Math.hypot(xs, qs, Hs) < .1) return 1;
      const Ts = ss.CD.JY().getFrameId();
      let Ms = Ds.get(Os);
      if (Ms || (Ms = {
          frame: -1,
          minimum: new ks.pH,
          maximum: new ks.pH,
          valid: !1
        }, Ds.set(Os, Ms)), Ms.frame !== Ts)
        if (Ms.frame = Ts, Os.XPs) Ms.valid = ss.CD.oN.getObjectBounds(Os.zN, Ms.minimum, Ms.maximum);
        else {
          Ms.minimum.tks(1 / 0), Ms.maximum.tks(-1 / 0), Ms.valid = !1;
          const ss = [Os.mesh, ...Os.mesh.getChildMeshes(!1)];
          for (const Cs of ss) {
            if (!("getTotalVertices" in Cs) || !Cs.isEnabled() || !Cs.isVisible || !Cs.getTotalVertices()) continue;
            Cs.computeWorldMatrix();
            const ss = Cs.P_().boundingBox;
            Ms.minimum.minimizeInPlace(ss.minimumWorld), Ms.maximum.maximizeInPlace(ss.maximumWorld), Ms.valid = !0
          }
        } if (!Ms.valid) return 1;
      const ws = function(ss, Cs, ts, ks, os) {
        const Es = Cs[0] - ss[0],
          Ps = Cs[1] - ss[1],
          Os = Cs[2] - ss[2],
          zs = Math.hypot(Es, Ps, Os),
          hs = -(os[0] * Es + os[1] * Ps + os[2] * Os);
        if (zs < .1 || hs <= 0) return 0;
        const ps = (Math.abs(os[0]) * (ks.x - ts.x) + Math.abs(os[1]) * (ks.y - ts.y) + Math.abs(os[2]) * (ks.z - ts.z)) / 2,
          xs = -(os[0] * ((ts.x + ks.x) / 2 - ss[0]) + os[1] * ((ts.y + ks.y) / 2 - ss[1]) + os[2] * ((ts.z + ks.z) / 2 - ss[2]));
        return Math.max(0, Math.min((xs + ps + .01) / hs, 2 * ps / hs, 1 - .1 / hs))
      }(zs, hs, Ms.minimum, Ms.maximum, ss.camera.SCs());
      for (let ks = 0; ks < 3; ks++) Ps[ks] = (hs[ks] - zs[ks]) * ws;
      return 1 - ws
    }

    function Ts(ss, Cs) {
      const {
        mesh: ts,
        offset: ks
      } = ss.jF.OEs(Cs), Es = ss.jF.Jss(Cs).xCs, Ps = Es[0] + ks[0], Os = Es[1] + ks[1], zs = Es[2] + ks[2];
      (0, os.s)(ts, Ps, Os, zs)
    }
  },
  41988: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ds
    });
    var ks = ts(40287),
      os = ts(40382),
      Es = ts(40370),
      Ps = ts(40304),
      Os = ts(40294);

    function zs(ss) {
      return `\n\t\t\t\t${(0,Os.y)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Os.D)(ss, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Os.D)(ss, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Os.q)(ss, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function hs(ss, Cs) {
      let ts = (0, Os.Db)(ss, "skele" + (Cs - 1));
      for (let os = Cs - 2; os >= 0; os--) ts = (0, Os.rb)(ss, `boneIdx == ${os}`, (0, Os.Db)(ss, `skele${os}`), ts);
      const ks = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Os.D)(ss,"int","boneIdx",(0,Os.wb)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Os.D)(ss,"vec3","bone",ts)}\n\t\t\t\t${(0,Os.D)(ss,"vec2","pivot",(0,Os.q)(ss,"vec2","0.0",`${(0,Os.Nb)(ss,"position")}.z`))}\n\t\t\t\t${(0,Os.$)(ss)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${ks}));`:`positionUpdated.yz += ${ks};`}\n\t\t`
    }

    function ps(ss) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Os.q)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const xs = {
        x: 0,
        y: 0,
        z: 0,
        Vx(ss, Cs) {
          return this.x = ss[Cs], this.y = ss[Cs + 1], this.z = ss[Cs + 2], this
        }
      },
      Ds = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ss, Cs) => ({
          ...(0, ks.d)("CAPE"),
          BLOXD_CAPE_BONES: `${ss}`,
          BLOXD_CAPE_MAX_Y: (0, os.wb)(Cs)
        }),
        getUniforms(ss) {
          return (0, Es.e)(function(ss) {
            const Cs = [];
            for (let ts = 0; ts < ss; ts++) Cs.push({
              name: `skele${ts}`,
              type: "highp vec3"
            });
            return Cs
          }(this.skeleLen), "vertex", ss)
        },
        bind(ss) {
          for (let Cs = 0; Cs < this.skeleLen; Cs++) ss.updateVector3(`skele${Cs}`, xs.Vx(this.skele, 3 * Cs))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ss, Cs) {
          return "vertex" !== ss ? null : {
            CUSTOM_VERTEX_DEFINITIONS: zs(Cs),
            CUSTOM_VERTEX_UPDATE_POSITION: hs(Cs, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: ps(Cs)
          }
        }
      };
    (0, Ps.l)(Ds)
  },
  41877: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ps,
      e: () => xs
    });
    var ks = ts(40287),
      os = ts(40370),
      Es = ts(40294),
      Ps = ts(40304);
    const Os = "bloxdTextLodBias",
      zs = [{
        name: Os,
        type: "float"
      }],
      hs = "bloxdTextSample",
      ps = {
        planes: -.5,
        boards: -.5
      },
      xs = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, ks.d)("TEXT_SAMPLER"),
        getUniforms: ss => (0, os.e)(zs, "fragment", ss),
        bind(ss) {
          ss.updateFloat(Os, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ss, Cs) {
          if ("fragment" !== ss) return null;
          const ts = (0, Es.J)(Cs, `vec4 ${hs}(sampler2D s, vec2 uv, float bias)`, `fn ${hs}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            ks = (0, Es.J)(Cs, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            os = `${(0,Es.T)(Cs,"vDiffuseUV")} + uvOffset`,
            Ps = (0, Es.J)(Cs, `${hs}(diffuseSampler, ${os}, ${(0,Es.Db)(Cs,Os)})`, `${hs}(diffuseSampler, diffuseSamplerSampler, ${os}, ${(0,Es.Db)(Cs,Os)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${ts} {\n\t\t\t\t\t${(0,Es.D)(Cs,"vec4","texel",ks)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Es.q)(Cs,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Es.q)(Cs,"vec3","0.0")}, ${(0,Es.q)(Cs,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Es.F)(Cs)]: `baseColor = ${Ps};`
          }
        }
      };
    (0, Ps.l)(xs)
  },
  41932: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs,
      h: () => Os,
      k: () => zs
    });
    var ks = ts(40413),
      os = ts(40317);
    const Es = new Set;
    let Ps = null;

    function Os(ss) {
      Ps = ss
    }

    function zs(ss) {
      if (!Ps) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new Ps("sky", ss)
    }

    function hs(ss, Cs, ts) {
      if (!(0, ks.e)(ss)) return void ss.material.forceCompilation(ss, Cs);
      const Ps = () => {
        if (ss.gR()) return void Es.delete(ss);
        const ks = (0, os.kb)(ss.material);
        if (![null === ks || void 0 === ks ? void 0 : ks.diffuseTexture, null === ks || void 0 === ks ? void 0 : ks.opacityTexture, null === ks || void 0 === ks ? void 0 : ks.emissiveTexture, null === ks || void 0 === ks ? void 0 : ks.reflectionTexture].every((ss => !ss || ts.prepareTexture(ss)))) return Es.add(ss), void setTimeout(Ps, 16);
        Es.delete(ss), Cs()
      };
      Ps()
    }
  },
  42041: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => is,
      g: () => tC,
      h: () => Is,
      l: () => fC,
      n: () => pC,
      o: () => hC,
      s: () => Qs,
      u: () => sC,
      w: () => Ys,
      y: () => OC,
      B: () => HC
    });
    var ks = ts(1428),
      os = ts(1464),
      Es = ts(392),
      Ps = ts(685),
      Os = ts(2509),
      zs = ts(1693),
      hs = ts(5910),
      ps = ts(5930),
      xs = ts(2808),
      Ds = ts(40335),
      qs = ts(40328),
      fs = ts(40977),
      Hs = ts(40581),
      Ts = ts(40460),
      Ms = ts(40273),
      ws = ts(42048),
      Xs = ts(41008),
      As = ts(41874),
      Ss = ts(40313),
      us = ts(40393),
      ns = ts(707),
      vs = ts(1469),
      ls = ts(2354),
      Vs = ts(5098),
      Gs = ts(5092),
      as = ts(2312),
      Fs = ts(12),
      Bs = ts(11012),
      bs = ts(5886),
      cs = ts(5914),
      Ks = ts(5920);

    function Rs(ss, Cs, ts, ks, os, Es, Ps, Os) {
      for (const zs of [-1, 1])
        for (const Es of [-1, 1]) Ls(ss, Cs, ts + Os * zs, ks + Os * Es, os, Ps);
      Ls(ss, Cs, ts, ks, os, Es)
    }

    function Ls(ss, Cs, ts, ks, os, Es) {
      ss.save(), ss.translate(ts, ks), ss.scale(os, os), ss.fillStyle = Es, ss.fill(Cs), ss.restore()
    }
    var gs = ts(38918),
      Us = ts(38924);
    const ys = Object.create(null),
      Ws = Object.create(null),
      is = {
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
      rs = {
        text: ss => `bolder ${ss}px 'Jetbrains Mono'`
      },
      Zs = 41;

    function Qs(ss, Cs) {
      return ss.flatMap((ss => {
        var ts;
        if ("object" === typeof ss && "chatTag" in ss) return [ss];
        if (ds(ss)) return [ss];
        if ((0, Es.Bb)(ss)) return [{
          str: ""
        }];
        if ((0, Es.yb)(ss)) {
          const ts = (0, Bs.d)(ss.action);
          if (ts) {
            var Ps;
            const ks = ss.style;
            return [{
              icon: (0, Bs.f)(ts),
              style: {
                fontSize: null !== (Ps = null === ks || void 0 === ks ? void 0 : ks.fontSize) && void 0 !== Ps ? Ps : `${Cs}px`,
                opacity: null === ks || void 0 === ks ? void 0 : ks.opacity
              }
            }]
          }
          const ks = (0, as.o)(ss.action, Fs.c.get("isTouchScreen")),
            os = (0, as.m)(ss.action);
          null === ks && null === os && console.warn(`No key binding found for action: ${ss.action}`), ss = {
            str: null !== ks && void 0 !== ks ? ks : (0, as.l)(os),
            style: ss.style
          }
        }
        let Os;
        return Os = "string" !== typeof ss && "str" in ss ? ss : {
            str: ss
          }, null !== (ts = Os.style) && void 0 !== ts && ts.fontSize ? Os.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Os.style ? Os.style.fontSize = `${Cs}px` : Os.style = {
            fontSize: `${Cs}px`
          },
          function(ss) {
            if ("object" !== typeof ss.str || !("translationKey" in ss.str)) return [ss];
            const Cs = os.g.get().getCurrentLanguageCode(),
              ts = (0, ks.s)(ss.str.params, ls.c.shown),
              Es = (0, ks.y)(Cs, ss.str.translationKey, ts);
            if (Es.every((ss => "string" === typeof ss))) return [ss];
            return Es.map((Cs => "string" === typeof Cs ? {
              str: Cs,
              style: ss.style
            } : {
              icon: Cs.icon,
              style: {
                fontSize: ss.style.fontSize,
                opacity: ss.style.opacity
              }
            }))
          }(Os)
      }))
    }

    function Is(ss) {
      const Cs = Object.keys(ss).length;
      return {
        width: is.EFFECT_ICON_SIZE * Cs,
        height: Cs > 0 ? is.EFFECT_ICON_SIZE : 0
      }
    }

    function Ys(ss) {
      return ss && void 0 !== ss.str
    }

    function ds(ss) {
      return ss && "object" === typeof ss && "icon" in ss && !("mainRGB" in ss)
    }

    function es(ss) {
      return ss && "object" === typeof ss && "mainRGB" in ss
    }

    function Ns(ss) {
      var Cs, ts;
      const ks = null !== (Cs = Ys(ss) ? null === (ts = ss.style) || void 0 === ts ? void 0 : ts.fontSize : void 0) && void 0 !== Cs ? Cs : `${is.DEFAULT_FONT_SIZE}px`;
      return rs.text(Number(ks.replace("px", "")))
    }

    function ms(ss) {
      var Cs;
      const ts = null !== (Cs = Object.hasOwn(Us.d, ss) ? Us.d[ss] : null) && void 0 !== Cs ? Cs : (0, zs.e)(ss, (0, zs.n)(ss));
      return ts || console.warn(`Unknown rank icon "${ss}" \u2014 not in the bundled Font Awesome subset.`), ts
    }

    function sC(ss) {
      return es(ss) ? "" : CC(ss)
    }

    function CC(ss) {
      if (!Ys(ss)) return "";
      if ("string" === typeof ss.str) return ss.str;
      if ("translationKey" in ss.str) {
        const Cs = os.g.get().getCurrentLanguageCode(),
          ts = (0, ks.s)(ss.str.params, ls.c.shown);
        return (0, ks.z)(Cs, ss.str.translationKey, ts)
      }
      return "entityName" in ss.str ? (0, vs.e)(ss.str.entityName, ls.c.shown) : ""
    }

    function tC(ss, Cs) {
      if ((0, ns.N)(ss) || 0 === ss.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let ts = 0;
      for (const Ps of ss) {
        const ss = qC(Ps);
        ts = Math.max(ts, ss)
      }
      const ks = ts + is.VERTICAL_PADDING,
        os = [];
      let Es = 0;
      Es += EC(void 0, ss[0]);
      for (let Ps = 0; Ps < ss.length; Ps++) {
        const ts = ss[Ps],
          ks = {
            x: Es,
            width: 0
          };
        Es += kC(ts, Cs), Es += EC(ts, ss[Ps + 1]), ks.width = Es - ks.x, os.push(ks)
      }
      return {
        width: Es,
        height: ks,
        sizeCache: os
      }
    }

    function kC(ss, Cs) {
      if (ds(ss)) return qC(ss);
      if (es(ss)) return ss.icon === Ps.r ? Os.d + is.HORIZONTAL_PADDING : function(ss) {
        const Cs = ms(ss);
        if (!Cs) return Zs;
        const [ts, ks] = Cs.icon;
        return Zs * (ts / ks)
      }(ss.icon) + is.HORIZONTAL_PADDING;
      const ts = Ns(ss);
      return function(ss, Cs, ts) {
        return ts.font = Cs, ts.measureText(ss).width
      }(CC(ss), ts, Cs)
    }

    function oC(ss) {
      return Ys(ss) || ds(ss)
    }

    function EC(ss, Cs) {
      const ts = oC(ss),
        ks = oC(Cs);
      return void 0 === ss && !ks || !ts && void 0 === Cs ? 0 : ts !== ks ? .5 * is.HORIZONTAL_PADDING : 0
    }
    let PC;

    function OC() {
      return PC ??= document.createElement("canvas").getContext("2d"), PC
    }
    const zC = () => 0;

    function hC(ss, Cs, ts, ks, os) {
      let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : zC;
      Cs += EC(void 0, ss[0]);
      for (let Ps = 0; Ps < ss.length; Ps++) {
        const Os = ss[Ps],
          zs = pC(Os, Cs, ts, ks, os, void 0, Es);
        Cs += 0 === zs ? 0 : zs + EC(Os, ss[Ps + 1])
      }
    }

    function pC(ss, Cs, ts, ks, os, zs) {
      var qs;
      let fs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : zC;
      if (ds(ss)) {
        const ks = qC(ss);
        return function(ss, Cs, ts, ks, os) {
          var Ps;
          let Os = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : zC;
          const zs = (0, Ds.i)(os);
          ts += is.VERTICAL_PADDING / 2;
          const qs = Os(),
            fs = (0, Bs.n)(ss.icon),
            Hs = (0, gs.d)(ss.icon);
          if (Hs) {
            var Ts;
            const os = null !== (Ts = (0, Es.jc)(ss.style)) && void 0 !== Ts ? Ts : "white";
            return void
            function(ss, Cs, ts, ks, os, Es, Ps) {
              let {
                width: Os,
                height: zs,
                path: hs
              } = Cs;
              const ps = os / Math.max(Os, zs);
              Rs(ss, new Path2D(hs), ts + (os - Os * ps) / 2, ks + (os - zs * ps) / 2, ps, Es, "black", Ps)
            }(zs, Hs, Cs, ts, ks, os, is.TEXT_SHADOW_WIDTH)
          }
          const Ms = ss => {
            if (qs === Os())
              if (zs.imageSmoothingEnabled = fs, fs && ss.width > ss.height) {
                const os = ks * ss.height / ss.width;
                zs.drawImage(ss, Cs, ts + (ks - os) / 2, ks, os)
              } else zs.drawImage(ss, Cs, ts, ks, ks)
          };
          if (Ws[ss.icon]) return void Ms(Ws[ss.icon]);
          if (ys[ss.icon]) {
            const Cs = ys[ss.icon];
            if (Cs.complete) return void Ms(Cs)
          }
          const ws = (0, bs.e)(ss.icon, ks);
          if (ws) return void Ms(ws);
          const Xs = function(ss) {
              const Cs = (0, Bs.j)(ss);
              if (null !== Cs) return {
                url: Cs,
                type: "padGlyph"
              };
              if (hs.b.includes(ss)) return {
                url: Gs.d.getTexture(ss, Vs.i.ICON).url,
                type: "ingameIcon"
              };
              {
                var ts;
                const Cs = null === (ts = xs.g.itemsClient[ss]) || void 0 === ts ? void 0 : ts.type;
                return DC.includes(Cs) ? (console.error(new Error(`Invalid icon type ${Cs} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, cs.b)(Cs) ? {
                  url: "",
                  type: Cs
                } : "GrayscaleArmour" === Cs || ps.b[ss] ? {
                  url: (0, Ks.f)(ss),
                  type: Cs,
                  tint: (0, ps.e)(ss)
                } : {
                  url: (0, Ks.f)(ss),
                  type: Cs
                }
              }
            }(ss.icon),
            Ss = Xs.tint;
          let us = Xs.url;
          if ((0, cs.b)(null === (Ps = xs.g.itemsClient[ss.icon]) || void 0 === Ps ? void 0 : Ps.type)) {
            const Cs = ss.icon;
            if (!xs.g.itemsClient[Cs].itemTexture) return void(0, bs.d)(Cs, ks).then((ss => {
              Ms(ss), (0, As.m)(os)
            }), (() => {}));
            us = (0, Ks.f)(Cs)
          }
          if (!us) return;
          const ns = new Image;
          fs && (ns.crossOrigin = "anonymous");
          if (ns.src = us, Ss) return void(ns.onload = () => {
            const Cs = function(ss, Cs) {
              let [ts, ks, os] = Cs;
              const Es = document.createElement("canvas");
              Es.width = ss.naturalWidth, Es.height = ss.naturalHeight;
              const Ps = Es.getContext("2d", {
                willReadFrequently: !0
              });
              return Ps.drawImage(ss, 0, 0), Ps.globalCompositeOperation = "multiply", Ps.fillStyle = `rgb(${ts}, ${ks}, ${os})`, Ps.fillRect(0, 0, Es.width, Es.height), Ps.globalCompositeOperation = "destination-in", Ps.drawImage(ss, 0, 0), Es
            }(ns, Ss);
            Ws[ss.icon] = Cs, Ms(Cs), (0, As.m)(os)
          });
          ys[ss.icon] = ns, ns.onload = () => {
            Ms(ns), (0, As.m)(os)
          }
        }(ss, Cs, ts, ks, os, fs), ks
      }
      const Hs = (0, Ds.i)(os);
      if (es(ss)) {
        const os = null !== zs && void 0 !== zs ? zs : kC(ss, Hs);
        return function(ss, Cs, ts, ks, os, Es) {
          var zs, hs;
          if (ss.icon === Ps.r) {
            const ss = Es;
            return void(0, Os.g)(ss, Cs, ts, ks, os, ((Cs, ts, ks, os, Es, Ps) => {
              Rs(ss, Cs, ts, ks, os, Es, Ps, is.TEXT_SHADOW_WIDTH)
            }))
          }
          Es.fillStyle = ss.mainRGB, Es.fillRect(Cs, ts, ks, os);
          const ps = ms(ss.icon);
          if (!ps) return;
          const xs = (null === (zs = ss.nameTag) || void 0 === zs ? void 0 : zs.iconRGB) || "white",
            Ds = (null === (hs = ss.nameTag) || void 0 === hs ? void 0 : hs.iconShadowRGB) || "black",
            [qs, fs, , , Hs] = ps.icon,
            Ts = "string" === typeof Hs ? Hs : Hs.join(" "),
            Ms = Zs / fs,
            ws = Cs + (ks - qs * Ms) / 2,
            Xs = ts + (os - Zs) / 2,
            As = Es;
          Rs(As, new Path2D(Ts), ws, Xs, Ms, xs, Ds, is.TEXT_SHADOW_WIDTH)
        }(ss, Cs, ts, os, ks, Hs), os
      }
      const Ts = CC(ss);
      if (0 === Ts.length) return 0;
      const Ms = Ns(ss);
      Hs.font = Ms;
      const ws = null !== zs && void 0 !== zs ? zs : kC(ss, Hs),
        Xs = Ys(ss) && null !== (qs = (0, Es.jc)(ss.style)) && void 0 !== qs ? qs : "white";
      let Ss = ts + ks;
      return Ss -= is.VERTICAL_PADDING, Ss += Ys(ss) ? 5 : 0,
        function(ss, Cs, ts, ks, os, Es, Ps) {
          let Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : is.TEXT_SHADOW_WIDTH;
          for (const zs of [-1, 1])
            for (const os of [-1, 1]) xC(Ps, ss, Cs + Os * zs, ts + Os * os, ks, Es);
          xC(Ps, ss, Cs, ts, ks, os)
        }(Ts, Cs, Ss, Ms, Xs, "black", Hs), ws
    }

    function xC(ss, Cs, ts, ks, os, Es) {
      ss.font = os, ss.fillStyle = Es, ss.fillText(Cs, ts, ks)
    }
    const DC = ["Gun"];

    function qC(ss) {
      if (Ys(ss) || ds(ss)) {
        var Cs, ts;
        const ks = null !== (Cs = null === (ts = ss.style) || void 0 === ts ? void 0 : ts.fontSize) && void 0 !== Cs ? Cs : `${is.DEFAULT_FONT_SIZE}px`;
        return Number(ks.replace("px", "")) || is.DEFAULT_FONT_SIZE
      }
      return is.DEFAULT_FONT_SIZE
    }

    function fC(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Ps = ss.CD.JY(),
        Os = (0, As.f)(ss, `${ts}Tex`, ks, os, {
          mipped: qs.h.nearestLinearMipLinear,
          unmipped: qs.h.nearestLinearMipNearest
        }),
        zs = (0, fs.o)(ss.CD, ts, (0, Hs.i)({
          width: 1,
          height: 1
        }));
      zs.metadata = new ss.CD.MT, zs.metadata[Ts.F] = !0, zs.billboardMode = Ms.c.BILLBOARDMODE_ALL, zs.renderingGroupId = ws.b;
      const hs = ss.jF.add([0, 0, 0], 1, 1, zs, [0, 0, 0]);
      let ps;
      ss.jF.Tm(hs, ss.jF.names.lF, {
        Zf: Cs
      });
      const {
        mirror: xs
      } = (0, Ss.c)({
        name: `${ts}Mat`,
        fT: Ps,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, As.i)(Os)
        },
        features: Cs => {
          (0, As.d)(Cs, "planes"), ps = (0, us.c)(Cs, ss.CD, Es ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return zs.material = xs, Es ? ss.jF.OEs(hs).Sxs = !1 : (0, Xs.g)(zs), zs.mY.add((() => {
        xs.dispose(!1, !0)
      })), {
        planeEId: hs,
        plane: zs,
        texture: Os,
        lightState: ps
      }
    }

    function HC(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const os = (0, ws.n)(Cs, ts, ks);
      return ss.renderingGroupId = os ? ws.b : ws.g, os
    }
  },
  41874: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs,
      f: () => Ps,
      i: () => zs,
      m: () => Os
    });
    var ks = ts(40335),
      os = ts(40317),
      Es = ts(41877);

    function Ps(ss, Cs, ts, os, Es) {
      const Ps = function(ss) {
          return !ss.CD.engine.needPOTTextures
        }(ss),
        Os = Ps ? Es.mipped : Es.unmipped;
      return (0, ks.j)(ss.CD.JY(), Cs, {
        width: ts,
        height: os,
        mipmaps: Ps,
        samplingMode: Os,
        hasAlpha: !0
      })
    }

    function Os(ss) {
      (0, ks.S)(ss, !0, !ss.sampler.noMipmap)
    }

    function zs(ss) {
      return {
        diffuseTexture: ss,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: os.s.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: os.d.premultiplied,
        forceDepthWrite: !0
      }
    }

    function hs(ss, Cs) {
      ss.diffuseTexture.sampler.noMipmap || (0, os.w)(ss, Es.e, {
        lodBias: Es.c[Cs]
      })
    }
  },
  41948: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return "object" === typeof ss && null !== ss ? Object.assign(ss, {
        startStep: Cs
      }) : ss
    }

    function os(ss) {
      return "object" === typeof ss && null !== ss && "startStep" in ss ? ss.startStep : null
    }
    ts.d(Cs, {
      c: () => os,
      e: () => ks
    })
  },
  41995: (ss, Cs, ts) => {
    var ks = {
      "./cape_cow_cream.png": 30083,
      "./cape_cow_normal.png": 30088,
      "./cape_creator_level1.png": 30093,
      "./cape_creator_level2.png": 30102,
      "./cape_creator_level3.png": 30110,
      "./cape_gift.png": 30118,
      "./cape_none.png": 30127,
      "./cape_pig.png": 30136,
      "./cape_sheep.png": 30141,
      "./cape_super.png": 30143,
      "./cape_super_inverted.png": 30151,
      "./cape_youtuber.png": 30155
    };

    function os(ss) {
      var Cs = Es(ss);
      return ts(Cs)
    }

    function Es(ss) {
      if (!ts.o(ks, ss)) {
        var Cs = new Error("Cannot find module '" + ss + "'");
        throw Cs.code = "MODULE_NOT_FOUND", Cs
      }
      return ks[ss]
    }
    os.keys = function() {
      return Object.keys(ks)
    }, os.resolve = Es, ss.exports = os, os.id = 41995
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);