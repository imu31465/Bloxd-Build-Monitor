export const id = 317;
export const ids = [317];
export const modules = {
  42842: (ss, ws, Gs) => {
    var us = {
      "./cape_cow_cream.png": 30504,
      "./cape_cow_normal.png": 30509,
      "./cape_creator_level1.png": 30518,
      "./cape_creator_level2.png": 30525,
      "./cape_creator_level3.png": 30534,
      "./cape_gift.png": 30537,
      "./cape_none.png": 30545,
      "./cape_pig.png": 30550,
      "./cape_sheep.png": 30555,
      "./cape_super.png": 30564,
      "./cape_super_inverted.png": 30568,
      "./cape_youtuber.png": 30573
    };

    function ns(ss) {
      var ws = cs(ss);
      return Gs(ws)
    }

    function cs(ss) {
      if (!Gs.o(us, ss)) {
        var ws = new Error("Cannot find module '" + ss + "'");
        throw ws.code = "MODULE_NOT_FOUND", ws
      }
      return us[ss]
    }
    ns.keys = function() {
      return Object.keys(us)
    }, ns.resolve = cs, ss.exports = ns, ns.id = 42842
  },
  43224: (ss, ws, Gs) => {
    function us(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function ns(ss) {
      const ws = ss.particles;
      return {
        opts: {
          texture: ws.texture,
          capacity: ws.capacity,
          minLifeTime: ws.minLifeTime,
          maxLifeTime: ws.maxLifeTime,
          minSize: ws.minSize,
          maxSize: ws.maxSize,
          minEmitPower: ws.minEmitPower,
          maxEmitPower: ws.maxEmitPower,
          emitRate: ws.emitRate,
          gravity: us(ws.gravity),
          dir1: us(ws.dir1),
          dir2: us(ws.dir2),
          colorGradients: ws.colorGradients,
          blendMode: ws.blendMode
        },
        half: [ws.width / 2, ws.height / 2, ws.depth / 2]
      }
    }
    Gs.d(ws, {
      d: () => ns
    })
  },
  43218: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      e: () => us
    });
    const us = 130,
      ns = {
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
  43215: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => os,
      i: () => bs,
      j: () => Us
    });
    var us = Gs(129),
      ns = Gs(2930),
      cs = Gs(43218);
    const Es = ["hat", "head"];
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ss, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Vq = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ss) {
        var ws;
        const {
          feet: Gs,
          heading: us,
          tuning: ns
        } = ss, cs = Math.min(Math.max(ss.dt, 0), .1), {
          pose: Es,
          Vq: Ks,
          target: os
        } = this;
        if (this.started && cs > 0) {
          const ss = Math.hypot(Gs[0] - this.lastFeet[0], Gs[1] - this.lastFeet[1], Gs[2] - this.lastFeet[2]);
          this.speed += (ss / cs - this.speed) * Math.min(cs / .15, 1)
        }
        this.lastFeet[0] = Gs[0], this.lastFeet[1] = Gs[1], this.lastFeet[2] = Gs[2];
        const Zs = this.speed > .3;
        this.stillS = Zs ? 0 : this.stillS + cs;
        const Ps = this.stillS >= .6 && !this.tricking(ns) ? "perched" : "flying";
        "flying" === Ps && "perched" === Es.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += cs, this.stepTrick(ns, "flying" === Ps && Zs && this.sinceTakeOffS >= .4, cs), Es.mode = Ps, Es.moving = Zs;
        const xs = Math.sin(us),
          qs = Math.cos(us);
        "perched" === Ps ? (Us(os, Gs, ns.perchOffset, xs, qs), os[1] += ss.headTopY - Gs[1]) : (Us(os, Gs, ns.followOffset, xs, qs), os[1] += bs(ns, ss.timeS));
        const {
          pos: ks
        } = Es, Qs = Math.hypot(os[0] - ks[0], os[1] - ks[1], os[2] - ks[2]);
        if (!this.started || Qs > 8 || "perched" === Ps && (this.perchLocked || Qs < .05)) this.perchLocked = this.started && "perched" === Ps, ks[0] = os[0], ks[1] = os[1], ks[2] = os[2], Ks[0] = Ks[1] = Ks[2] = 0;
        else {
          const ss = ns.followStiffness;
          for (let ws = 0; ws < 3; ws++) Ks[ws] += (ss * ss * (os[ws] - ks[ws]) - 2 * ss * Ks[ws]) * cs, ks[ws] += Ks[ws] * cs
        }
        const Ms = us + ns.yawOffset;
        var ls;
        return this.started ? Es.yaw += ((ls = Ms - Es.yaw) - 2 * Math.PI * Math.round(ls / (2 * Math.PI))) * Math.min(8 * cs, 1) : Es.yaw = Ms, this.started = !0, Es.seated = "perched" === Ps && this.perchLocked, Es.clip = null === (ws = ns.clips) || void 0 === ws ? void 0 : ws[this.XG(Ps, ns)], Es
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ss) {
        return void 0 !== ss.trick && this.trickS < ss.trick.lengthS
      }
      stepTrick(ss, ws, Gs) {
        var us;
        this.trickS += Gs;
        const {
          trick: ns
        } = ss;
        ns && void 0 !== (null === (us = ss.clips) || void 0 === us ? void 0 : us.trick) && ws && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(ns)), this.untilTrickS -= Gs, this.untilTrickS <= 0 && !this.tricking(ss) && (this.trickS = 0, this.untilTrickS = this.trickGap(ns)))
      }
      trickGap(ss) {
        let {
          minGapS: ws,
          maxGapS: Gs
        } = ss;
        return ws + (Gs - ws) * this.random()
      }
      XG(ss, ws) {
        return "perched" === ss ? this.perchLocked ? "perch" : "land" : this.tricking(ws) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function bs(ss, ws) {
      return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * ws)
    }

    function os(ss, ws) {
      let Gs = cs.e;
      for (const Ks of Es) {
        const Es = ss[Ks];
        if (void 0 === Es) continue;
        const bs = (0, us.b)(cs.c[Ks], Es);
        void 0 !== bs && bs > Gs && !Zs((0, us.b)(ns.h[Ks], Es), ws) && (Gs = bs)
      }
      return (Gs - cs.e) / 64
    }

    function Zs(ss, ws) {
      var Gs;
      const us = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== Gs ? Gs : [];
      return us.length > 0 && us.every((ss => {
        var Gs, us;
        return null !== (Gs = null === (us = ss.hideOnArmourPartsEquip) || void 0 === us ? void 0 : us.some(ws)) && void 0 !== Gs && Gs
      }))
    }

    function Us(ss, ws, Gs, us, ns) {
      const [cs, Es, Ks] = Gs;
      ss[0] = ws[0] + cs * ns + Ks * us, ss[1] = ws[1] + Es, ss[2] = ws[2] - cs * us + Ks * ns
    }
  },
  42909: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es
    });
    var us = Gs(431),
      ns = Gs.n(us);
    const cs = [0, 0, 0];

    function Es(ss, ws, Gs, us, Es, Ks) {
      const bs = us ? ss.cameraRotationOffset : ns().ZERO;
      ns().set(cs, Es[0], Es[1], 0), ns().zq(cs, cs, ns().ZERO, ss.ro + ss.Tq[2] + bs[2]), ns().yq(cs, cs, ns().ZERO, Gs + ss.Tq[0] + bs[0]), ns().Fq(cs, cs, ns().ZERO, ws + ss.Tq[1] + bs[1]), ns().add(Ks, Ks, cs)
    }
  },
  43197: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    var us = Gs(41090),
      ns = Gs(41852);

    function cs(ss, ws) {
      var Gs;
      ss.blendMode = ws.blendMode, ss.minLifeTime = ws.minLifeTime, ss.maxLifeTime = ws.maxLifeTime, ss.minSize = ws.minSize, ss.maxSize = ws.maxSize, ss.minEmitPower = ws.minEmitPower, ss.maxEmitPower = ws.maxEmitPower;
      const cs = null !== (Gs = ws.gravity) && void 0 !== Gs ? Gs : [0, 0, 0];
      ss.gravity = new us.AP(cs[0], cs[1], cs[2]);
      for (const us of ws.colorGradients) ss.addColorGradient(us.timeFraction, (0, ns.k)(us.minColor), us.maxColor ? (0, ns.k)(us.maxColor) : void 0)
    }
  },
  42783: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ms,
      f: () => Ds,
      h: () => rs,
      l: () => Fs,
      p: () => zs,
      q: () => Cs
    });
    var us = Gs(405),
      ns = Gs(42798),
      cs = Gs(5130),
      Es = Gs(5135),
      Ks = Gs(42791),
      bs = Gs(42795),
      os = Gs(22),
      Zs = Gs(110),
      Us = Gs(5290),
      Ps = Gs(100),
      xs = Gs(761),
      qs = Gs(41),
      ks = Gs(943),
      Qs = Gs(5891),
      Ms = Gs(752);
    const ls = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function Cs(ss) {
      var ws;
      const Gs = null !== (ws = Zs.currentUrl.getSearchParam(ss)) && void 0 !== ws ? ws : qs.f.getItem(ss);
      return null === Gs || void 0 === Gs || "" === Gs ? null : "0" !== Gs && "false" !== Gs && !1 !== Gs && 0 !== Gs
    }
    async function ms(ss, ws) {
      (0, cs.C)(null);
      const Gs = (0, Es.r)((0, Es.n)(ws.useWebGpu, !0));
      (0, Ps.setWebGpuRequested)("lite" === Gs.requested && (0, Ps.getWebGpuSupported)());
      const Ks = (0, Es.f)(Gs.source);
      null !== Ks && console.info(`Renderer: ${Gs.requested} from ${Ks}`), null !== Gs.fallbackReason && console.warn(`Renderer: ${Gs.fallbackReason}`);
      let Zs = Gs.fallbackReason;
      if ("webgl2" !== Gs.choice) {
        const Ks = await async function(ss, ws, Gs, Es) {
          const Ks = await (0, Ps.probeWebGpuAdapter)();
          if ("usable" !== Ks) return (0, Ps.setWebGpuFallbackReason)(Ks), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (Gs && !0 !== qs.f.getItem(us.kc)) {
            if (!0 === qs.f.getItem(Ms.X)) return (0, Ps.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), Ms.i;
            if (!ws.packForcesWebGpu && !0 === qs.f.getItem(Ms.O)) return (0, Ps.setWebGpuFallbackReason)(Ms.b), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), Ms.e;
            if (await (0, ks.o)(), (0, ks.h)()) return (0, Ps.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), ks.d
          }
          let Zs = "load_failed";
          try {
            const {
              create: Gs
            } = await (0, cs.r)(Es).load();
            Zs = "start_failed";
            const us = os.e.antiAliasingOnWebGpuAdapter((0, xs.j)()),
              ns = (0, bs.e)(ss),
              Ks = (0, bs.c)(ns, {
                size: ss => (0, Us.j)(ns, ss)
              });
            return await Gs(ss, {
              Dp: us,
              sceneDepth: ws.sceneDepth,
              sunShadow: ws.sunShadow,
              bufferSize: Ks
            })
          } catch (Qs) {
            const ss = (0, ns.d)(Qs);
            (0, Ps.setWebGpuFallbackReason)(ss ? ls[ss] : Zs);
            const ws = null === Qs || void 0 === Qs ? void 0 : Qs.fallbackReason;
            return "string" === typeof ws ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Qs)}`), ws) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Qs), "it failed to start (see the console)")
          }
        }(ss, ws, "setting" === Gs.source, Gs.choice);
        if ("lite" === Gs.choice && qs.f.setItem(Ms.E, "string" === typeof Ks), "string" !== typeof Ks) return os.e.followGameGpu((0, xs.j)(), Ks.sampleCount > 1), (0, Ps.setWebGpuFallbackReason)("none"), (0, Es.t)(Gs), (0, cs.C)(Ks), {
          lite: Ks
        };
        Zs = (0, Es.d)(Gs.choice, [Ks]), ss.replaceWith(ss.cloneNode(!1))
      } else "lite" === Gs.requested ? (0, Ps.setWebGpuFallbackReason)("load_failed") : "default" === Gs.source && ws.webGpuDefaultOffReason ? (0, Ps.setWebGpuFallbackReason)(ws.webGpuDefaultOffReason) : (0, Ps.setWebGpuFallbackReason)("not_requested");
      return (0, Es.t)({
        ...Gs,
        choice: "webgl2",
        fallbackReason: Zs
      }), os.e.followGameGpu(null), {
        lite: null
      }
    }

    function gs() {
      return Promise.all([Gs.e(328), Gs.e(329), Gs.e(326), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(325), Gs.e(338), Gs.e(354), Gs.e(337), Gs.e(331), Gs.e(332), Gs.e(315), Gs.e(0)]).then((() => Gs(57430)))
    }
    async function rs() {
      return (await gs()).createSceneParticleSystem
    }
    async function Ds() {
      Promise.all([Gs.e(328), Gs.e(670)]).then((() => Gs(57515))).then((ss => {
        ss.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [ss, ws] = await Promise.all([gs(), Promise.all([Gs.e(328), Gs.e(329), Gs.e(326), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(325), Gs.e(338), Gs.e(354), Gs.e(337), Gs.e(331), Gs.e(332), Gs.e(315), Gs.e(0)]).then((() => Gs(57531))), Promise.all([Gs.e(328), Gs.e(329), Gs.e(326), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(325), Gs.e(338), Gs.e(354), Gs.e(337), Gs.e(331), Gs.e(332), Gs.e(315), Gs.e(0)]).then((() => Gs(45563)))]);
      return (0, Ks.e)(ws.SkyMaterial), ss.default
    }

    function ys(ss) {
      return "lite" === (0, Es.r)((0, Es.n)(ss, !1)).choice && (0, Ps.getWebGpuSupported)() && !qs.f.getItem(Ms.E)
    }

    function Fs(ss) {
      ys(ss) || Ds().catch((ss => {
        console.warn("Failed to prefetch noa's Babylon backend.", ss)
      }))
    }

    function zs(ss) {
      (0, Qs.d)((() => {
        ys(ss) ? (0, cs.n)().load().catch((ss => {
          console.warn("Failed to prefetch the Lite renderer.", ss)
        })) : Fs(ss)
      }))
    }
  },
  42795: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => Es
    });
    var us = Gs(22),
      ns = Gs(37224),
      cs = Gs(5290);

    function Es(ss) {
      var ws;
      return null !== (ws = ss.parentElement) && void 0 !== ws ? ws : ss
    }

    function Ks(ss, ws) {
      if (ss.clientWidth <= 0 || ss.clientHeight <= 0 || ns.d.isHeld()) return null;
      const Gs = (0, cs.l)(),
        [Es, Ks] = ws.size(Gs);
      return (0, cs.r)(Es, Ks, Gs, us.e.get("clientEscMenuOptions").pixelScale)
    }
  },
  42920: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      h: () => ns
    });
    const us = 2.2;

    function ns(ss) {
      let ws = 0;
      return ss > 5 && (ws = .12 * Math.min(ss - 5, 15), ss > 20 && (ws += .01 * (ss - 20))), 1.4 + ws
    }
  },
  42900: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => ks,
      c: () => Ks,
      e: () => bs,
      i: () => Es,
      m: () => Qs,
      q: () => qs,
      r: () => os,
      v: () => Us,
      x: () => Zs
    });
    var us = Gs(41090),
      ns = Gs(41331),
      cs = Gs(42909);
    const Es = 0,
      Ks = 1,
      bs = 18;

    function os(ss) {
      return !1 !== ss && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function Zs(ss, ws) {
      return null !== ss && void 0 !== ss ? ss : ws
    }

    function Us(ss, ws, Gs) {
      return ws && !Gs ? Math.max(1, ss / bs) : 1
    }
    const Ps = new WeakMap,
      xs = [0, 0, 0];

    function qs(ss) {
      const ws = ss.camera,
        Gs = Math.min(ws.nws, ws.Pws),
        us = 0 !== Gs ? ws.lws() : ss.JF.Gws(ws.sws).Cws,
        ns = Gs * ss.bloxd.gws(ss.FY),
        Es = ws.Bws();
      for (let cs = 0; cs < 3; cs++) xs[cs] = us[cs] - Es[cs] * ns;
      return (0, cs.d)(ws, ws.heading, ws.pitch, 0 !== Gs, ss.Vo.Vws().Lws, xs), xs
    }

    function ks(ss, ws, Gs, ns) {
      const cs = ss.JF.Jcs(Gs),
        Es = cs.offset;
      Es[0] = Es[1] = Es[2] = 0;
      const Ks = ss.JF.Jcs(ws);
      if (ns || !Ks || !cs.mesh.isEnabled() || !cs.mesh.isVisible) return 1;
      const bs = ss.JF.Gws(Gs).Cws,
        os = qs(ss),
        Zs = ss.camera.Bws(),
        Us = os[0] - bs[0],
        xs = os[1] - bs[1],
        ks = os[2] - bs[2];
      if (-(Zs[0] * Us + Zs[1] * xs + Zs[2] * ks) <= 0 || Math.hypot(Us, xs, ks) < .1) return 1;
      const Qs = ss.Vo.RY().getFrameId();
      let Ms = Ps.get(Ks);
      if (Ms || (Ms = {
          frame: -1,
          minimum: new us.AP,
          maximum: new us.AP,
          valid: !1
        }, Ps.set(Ks, Ms)), Ms.frame !== Qs)
        if (Ms.frame = Qs, Ks.yEs) Ms.valid = ss.Vo.lN.getObjectBounds(Ks.mN, Ms.minimum, Ms.maximum);
        else {
          Ms.minimum.wus(1 / 0), Ms.maximum.wus(-1 / 0), Ms.valid = !1;
          const ss = [Ks.mesh, ...Ks.mesh.getChildMeshes(!1)];
          for (const ws of ss) {
            if (!("getTotalVertices" in ws) || !ws.isEnabled() || !ws.isVisible || !ws.getTotalVertices()) continue;
            ws.computeWorldMatrix();
            const ss = ws.P_().boundingBox;
            Ms.minimum.minimizeInPlace(ss.minimumWorld), Ms.maximum.maximizeInPlace(ss.maximumWorld), Ms.valid = !0
          }
        } if (!Ms.valid) return 1;
      const ls = function(ss, ws, Gs, us, ns) {
        const cs = ws[0] - ss[0],
          Es = ws[1] - ss[1],
          Ks = ws[2] - ss[2],
          bs = Math.hypot(cs, Es, Ks),
          os = -(ns[0] * cs + ns[1] * Es + ns[2] * Ks);
        if (bs < .1 || os <= 0) return 0;
        const Zs = (Math.abs(ns[0]) * (us.x - Gs.x) + Math.abs(ns[1]) * (us.y - Gs.y) + Math.abs(ns[2]) * (us.z - Gs.z)) / 2,
          Us = -(ns[0] * ((Gs.x + us.x) / 2 - ss[0]) + ns[1] * ((Gs.y + us.y) / 2 - ss[1]) + ns[2] * ((Gs.z + us.z) / 2 - ss[2]));
        return Math.max(0, Math.min((Us + Zs + .01) / os, 2 * Zs / os, 1 - .1 / os))
      }(bs, os, Ms.minimum, Ms.maximum, ss.camera.Bws());
      for (let us = 0; us < 3; us++) Es[us] = (os[us] - bs[us]) * ls;
      return 1 - ls
    }

    function Qs(ss, ws) {
      const {
        mesh: Gs,
        offset: us
      } = ss.JF.Jcs(ws), cs = ss.JF.Gws(ws).Cws, Es = cs[0] + us[0], Ks = cs[1] + us[1], bs = cs[2] + us[2];
      (0, ns.o)(Gs, Es, Ks, bs)
    }
  },
  42840: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps
    });
    var us = Gs(41199),
      ns = Gs(41302),
      cs = Gs(41289),
      Es = Gs(41210),
      Ks = Gs(41203);

    function bs(ss) {
      return `\n\t\t\t\t${(0,Ks.B)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Ks.I)(ss, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Ks.I)(ss, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Ks.p)(ss, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function os(ss, ws) {
      let Gs = (0, Ks.Gb)(ss, "skele" + (ws - 1));
      for (let ns = ws - 2; ns >= 0; ns--) Gs = (0, Ks.sb)(ss, `boneIdx == ${ns}`, (0, Ks.Gb)(ss, `skele${ns}`), Gs);
      const us = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Ks.I)(ss,"int","boneIdx",(0,Ks.Ab)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Ks.I)(ss,"vec3","bone",Gs)}\n\t\t\t\t${(0,Ks.I)(ss,"vec2","pivot",(0,Ks.p)(ss,"vec2","0.0",`${(0,Ks.Pb)(ss,"position")}.z`))}\n\t\t\t\t${(0,Ks.cb)(ss)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${us}));`:`positionUpdated.yz += ${us};`}\n\t\t`
    }

    function Zs(ss) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Ks.p)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Us = {
        x: 0,
        y: 0,
        z: 0,
        Zo(ss, ws) {
          return this.x = ss[ws], this.y = ss[ws + 1], this.z = ss[ws + 2], this
        }
      },
      Ps = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ss, ws) => ({
          ...(0, us.e)("CAPE"),
          BLOXD_CAPE_BONES: `${ss}`,
          BLOXD_CAPE_MAX_Y: (0, ns.sb)(ws)
        }),
        getUniforms(ss) {
          return (0, cs.b)(function(ss) {
            const ws = [];
            for (let Gs = 0; Gs < ss; Gs++) ws.push({
              name: `skele${Gs}`,
              type: "highp vec3"
            });
            return ws
          }(this.skeleLen), "vertex", ss)
        },
        bind(ss) {
          for (let ws = 0; ws < this.skeleLen; ws++) ss.updateVector3(`skele${ws}`, Us.Zo(this.skele, 3 * ws))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ss, ws) {
          return "vertex" !== ss ? null : {
            CUSTOM_VERTEX_DEFINITIONS: bs(ws),
            CUSTOM_VERTEX_UPDATE_POSITION: os(ws, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Zs(ws)
          }
        }
      };
    (0, Es.m)(Ps)
  },
  42740: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      g: () => Us
    });
    var us = Gs(41199),
      ns = Gs(41289),
      cs = Gs(41203),
      Es = Gs(41210);
    const Ks = "bloxdTextLodBias",
      bs = [{
        name: Ks,
        type: "float"
      }],
      os = "bloxdTextSample",
      Zs = {
        planes: -.5,
        boards: -.5
      },
      Us = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, us.e)("TEXT_SAMPLER"),
        getUniforms: ss => (0, ns.b)(bs, "fragment", ss),
        bind(ss) {
          ss.updateFloat(Ks, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ss, ws) {
          if ("fragment" !== ss) return null;
          const Gs = (0, cs.O)(ws, `vec4 ${os}(sampler2D s, vec2 uv, float bias)`, `fn ${os}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            us = (0, cs.O)(ws, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            ns = `${(0,cs.W)(ws,"vDiffuseUV")} + uvOffset`,
            Es = (0, cs.O)(ws, `${os}(diffuseSampler, ${ns}, ${(0,cs.Gb)(ws,Ks)})`, `${os}(diffuseSampler, diffuseSamplerSampler, ${ns}, ${(0,cs.Gb)(ws,Ks)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Gs} {\n\t\t\t\t\t${(0,cs.I)(ws,"vec4","texel",us)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,cs.p)(ws,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,cs.p)(ws,"vec3","0.0")}, ${(0,cs.p)(ws,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, cs.M)(ws)]: `baseColor = ${Es};`
          }
        }
      };
    (0, Es.m)(Us)
  },
  42791: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os,
      e: () => Ks,
      i: () => bs
    });
    var us = Gs(41324),
      ns = Gs(41229);
    const cs = new Set;
    let Es = null;

    function Ks(ss) {
      Es = ss
    }

    function bs(ss) {
      if (!Es) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new Es("sky", ss)
    }

    function os(ss, ws, Gs) {
      if (!(0, us.g)(ss)) return void ss.material.forceCompilation(ss, ws);
      const Es = () => {
        if (ss.IH()) return void cs.delete(ss);
        const us = (0, ns.hb)(ss.material);
        if (![null === us || void 0 === us ? void 0 : us.diffuseTexture, null === us || void 0 === us ? void 0 : us.opacityTexture, null === us || void 0 === us ? void 0 : us.emissiveTexture, null === us || void 0 === us ? void 0 : us.reflectionTexture].every((ss => !ss || Gs.prepareTexture(ss)))) return cs.add(ss), void setTimeout(Es, 16);
        cs.delete(ss), ws()
      };
      Es()
    }
  },
  42892: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ps,
      g: () => Gw,
      j: () => fs,
      k: () => xw,
      m: () => ow,
      q: () => bw,
      r: () => as,
      u: () => sw,
      x: () => Ns,
      y: () => Kw,
      A: () => qw
    });
    var us = Gs(1389),
      ns = Gs(1436),
      cs = Gs(405),
      Es = Gs(674),
      Ks = Gs(2473),
      bs = Gs(1665),
      os = Gs(6278),
      Zs = Gs(6302),
      Us = Gs(2998),
      Ps = Gs(41250),
      xs = Gs(41242),
      qs = Gs(41899),
      ks = Gs(41506),
      Qs = Gs(41378),
      Ms = Gs(41183),
      ls = Gs(42900),
      Cs = Gs(41925),
      ms = Gs(42735),
      gs = Gs(41214),
      rs = Gs(41309),
      Ds = Gs(701),
      ys = Gs(1449),
      Fs = Gs(2314),
      zs = Gs(5498),
      Os = Gs(5490),
      Is = Gs(2287),
      es = Gs(22),
      Bs = Gs(11374),
      Hs = Gs(6253),
      Ts = Gs(6285),
      hs = Gs(6289);

    function Ss(ss, ws, Gs, us, ns, cs, Es, Ks) {
      for (const bs of [-1, 1])
        for (const cs of [-1, 1]) ts(ss, ws, Gs + Ks * bs, us + Ks * cs, ns, Es);
      ts(ss, ws, Gs, us, ns, cs)
    }

    function ts(ss, ws, Gs, us, ns, cs) {
      ss.save(), ss.translate(Gs, us), ss.scale(ns, ns), ss.fillStyle = cs, ss.fill(ws), ss.restore()
    }
    var Rs = Gs(39667),
      Ws = Gs(39681);
    const Vs = Object.create(null),
      Ls = Object.create(null),
      ps = {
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
      vs = {
        text: ss => `bolder ${ss}px 'Jetbrains Mono'`
      },
      Ys = 41;

    function as(ss, ws) {
      return ss.flatMap((ss => {
        var Gs;
        if ("object" === typeof ss && "chatTag" in ss) return [ss];
        if (Xs(ss)) return [ss];
        if ((0, cs.xb)(ss)) return [{
          str: ""
        }];
        if ((0, cs.vb)(ss)) {
          const Gs = (0, Bs.d)(ss.action);
          if (Gs) {
            var Es;
            const us = ss.style;
            return [{
              icon: (0, Bs.e)(Gs),
              style: {
                fontSize: null !== (Es = null === us || void 0 === us ? void 0 : us.fontSize) && void 0 !== Es ? Es : `${ws}px`,
                opacity: null === us || void 0 === us ? void 0 : us.opacity
              }
            }]
          }
          const us = (0, Is.o)(ss.action, es.e.get("isTouchScreen")),
            ns = (0, Is.n)(ss.action);
          null === us && null === ns && console.warn(`No key binding found for action: ${ss.action}`), ss = {
            str: null !== us && void 0 !== us ? us : (0, Is.k)(ns),
            style: ss.style
          }
        }
        let Ks;
        return Ks = "string" !== typeof ss && "str" in ss ? ss : {
            str: ss
          }, null !== (Gs = Ks.style) && void 0 !== Gs && Gs.fontSize ? Ks.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Ks.style ? Ks.style.fontSize = `${ws}px` : Ks.style = {
            fontSize: `${ws}px`
          },
          function(ss) {
            if ("object" !== typeof ss.str || !("translationKey" in ss.str)) return [ss];
            const ws = ns.f.get().getCurrentLanguageCode(),
              Gs = (0, us.u)(ss.str.params, Fs.b.shown),
              cs = (0, us.x)(ws, ss.str.translationKey, Gs);
            if (cs.every((ss => "string" === typeof ss))) return [ss];
            return cs.map((ws => "string" === typeof ws ? {
              str: ws,
              style: ss.style
            } : {
              icon: ws.icon,
              style: {
                fontSize: ss.style.fontSize,
                opacity: ss.style.opacity
              }
            }))
          }(Ks)
      }))
    }

    function fs(ss) {
      const ws = Object.keys(ss).length;
      return {
        width: ps.EFFECT_ICON_SIZE * ws,
        height: ws > 0 ? ps.EFFECT_ICON_SIZE : 0
      }
    }

    function Ns(ss) {
      return ss && void 0 !== ss.str
    }

    function Xs(ss) {
      return ss && "object" === typeof ss && "icon" in ss && !("mainRGB" in ss)
    }

    function As(ss) {
      return ss && "object" === typeof ss && "mainRGB" in ss
    }

    function ds(ss) {
      var ws, Gs;
      const us = null !== (ws = Ns(ss) ? null === (Gs = ss.style) || void 0 === Gs ? void 0 : Gs.fontSize : void 0) && void 0 !== ws ? ws : `${ps.DEFAULT_FONT_SIZE}px`;
      return vs.text(Number(us.replace("px", "")))
    }

    function is(ss) {
      var ws;
      const Gs = null !== (ws = Object.hasOwn(Ws.e, ss) ? Ws.e[ss] : null) && void 0 !== ws ? ws : (0, bs.c)(ss, (0, bs.j)(ss));
      return Gs || console.warn(`Unknown rank icon "${ss}" \u2014 not in the bundled Font Awesome subset.`), Gs
    }

    function sw(ss) {
      return As(ss) ? "" : ww(ss)
    }

    function ww(ss) {
      if (!Ns(ss)) return "";
      if ("string" === typeof ss.str) return ss.str;
      if ("translationKey" in ss.str) {
        const ws = ns.f.get().getCurrentLanguageCode(),
          Gs = (0, us.u)(ss.str.params, Fs.b.shown);
        return (0, us.z)(ws, ss.str.translationKey, Gs)
      }
      return "entityName" in ss.str ? (0, ys.g)(ss.str.entityName, Fs.b.shown) : ""
    }

    function Gw(ss, ws) {
      if ((0, Ds.H)(ss) || 0 === ss.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let Gs = 0;
      for (const Es of ss) {
        const ss = Pw(Es);
        Gs = Math.max(Gs, ss)
      }
      const us = Gs + ps.VERTICAL_PADDING,
        ns = [];
      let cs = 0;
      cs += Ew(void 0, ss[0]);
      for (let Es = 0; Es < ss.length; Es++) {
        const Gs = ss[Es],
          us = {
            x: cs,
            width: 0
          };
        cs += uw(Gs, ws), cs += Ew(Gs, ss[Es + 1]), us.width = cs - us.x, ns.push(us)
      }
      return {
        width: cs,
        height: us,
        sizeCache: ns
      }
    }

    function uw(ss, ws) {
      if (Xs(ss)) return Pw(ss);
      if (As(ss)) return ss.icon === Es.o ? Ks.d + ps.HORIZONTAL_PADDING : function(ss) {
        const ws = is(ss);
        if (!ws) return Ys;
        const [Gs, us] = ws.icon;
        return Ys * (Gs / us)
      }(ss.icon) + ps.HORIZONTAL_PADDING;
      const Gs = ds(ss);
      return function(ss, ws, Gs) {
        return Gs.font = ws, Gs.measureText(ss).width
      }(ww(ss), Gs, ws)
    }

    function nw(ss) {
      return Ns(ss) || Xs(ss)
    }

    function Ew(ss, ws) {
      const Gs = nw(ss),
        us = nw(ws);
      return void 0 === ss && !us || !Gs && void 0 === ws ? 0 : Gs !== us ? .5 * ps.HORIZONTAL_PADDING : 0
    }
    let Jw;

    function Kw() {
      return Jw ??= document.createElement("canvas").getContext("2d"), Jw
    }
    const jw = () => 0;

    function bw(ss, ws, Gs, us, ns) {
      let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : jw;
      ws += Ew(void 0, ss[0]);
      for (let Es = 0; Es < ss.length; Es++) {
        const Ks = ss[Es],
          bs = ow(Ks, ws, Gs, us, ns, void 0, cs);
        ws += 0 === bs ? 0 : bs + Ew(Ks, ss[Es + 1])
      }
    }

    function ow(ss, ws, Gs, us, ns, bs) {
      var xs;
      let qs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : jw;
      if (Xs(ss)) {
        const us = Pw(ss);
        return function(ss, ws, Gs, us, ns) {
          var Es;
          let Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : jw;
          const bs = (0, Ps.j)(ns);
          Gs += ps.VERTICAL_PADDING / 2;
          const xs = Ks(),
            qs = (0, Bs.l)(ss.icon),
            ks = (0, Rs.f)(ss.icon);
          if (ks) {
            var Qs;
            const ns = null !== (Qs = (0, cs.$b)(ss.style)) && void 0 !== Qs ? Qs : "white";
            return void
            function(ss, ws, Gs, us, ns, cs, Es) {
              let {
                width: Ks,
                height: bs,
                path: os
              } = ws;
              const Zs = ns / Math.max(Ks, bs);
              Ss(ss, new Path2D(os), Gs + (ns - Ks * Zs) / 2, us + (ns - bs * Zs) / 2, Zs, cs, "black", Es)
            }(bs, ks, ws, Gs, us, ns, ps.TEXT_SHADOW_WIDTH)
          }
          const Ms = ss => {
            if (xs === Ks())
              if (bs.imageSmoothingEnabled = qs, qs && ss.width > ss.height) {
                const ns = us * ss.height / ss.width;
                bs.drawImage(ss, ws, Gs + (us - ns) / 2, us, ns)
              } else bs.drawImage(ss, ws, Gs, us, us)
          };
          if (Ls[ss.icon]) return void Ms(Ls[ss.icon]);
          if (Vs[ss.icon]) {
            const ws = Vs[ss.icon];
            if (ws.complete) return void Ms(ws)
          }
          const ls = (0, Hs.g)(ss.icon, us);
          if (ls) return void Ms(ls);
          const Cs = function(ss) {
              const ws = (0, Bs.h)(ss);
              if (null !== ws) return {
                url: ws,
                type: "padGlyph"
              };
              if (os.e.includes(ss)) return {
                url: Os.c.getTexture(ss, zs.g.ICON).url,
                type: "ingameIcon"
              };
              {
                var Gs;
                const ws = null === (Gs = Us.k.itemsClient[ss]) || void 0 === Gs ? void 0 : Gs.type;
                return Uw.includes(ws) ? (console.error(new Error(`Invalid icon type ${ws} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, Ts.c)(ws) ? {
                  url: "",
                  type: ws
                } : "GrayscaleArmour" === ws || Zs.e[ss] ? {
                  url: (0, hs.e)(ss),
                  type: ws,
                  tint: (0, Zs.h)(ss)
                } : {
                  url: (0, hs.e)(ss),
                  type: ws
                }
              }
            }(ss.icon),
            gs = Cs.tint;
          let rs = Cs.url;
          if ((0, Ts.c)(null === (Es = Us.k.itemsClient[ss.icon]) || void 0 === Es ? void 0 : Es.type)) {
            const ws = ss.icon;
            if (!Us.k.itemsClient[ws].itemTexture) return void(0, Hs.d)(ws, us).then((ss => {
              Ms(ss), (0, ms.o)(ns)
            }), (() => {}));
            rs = (0, hs.e)(ws)
          }
          if (!rs) return;
          const Ds = new Image;
          qs && (Ds.crossOrigin = "anonymous");
          if (Ds.src = rs, gs) return void(Ds.onload = () => {
            const ws = function(ss, ws) {
              let [Gs, us, ns] = ws;
              const cs = document.createElement("canvas");
              cs.width = ss.naturalWidth, cs.height = ss.naturalHeight;
              const Es = cs.getContext("2d", {
                willReadFrequently: !0
              });
              return Es.drawImage(ss, 0, 0), Es.globalCompositeOperation = "multiply", Es.fillStyle = `rgb(${Gs}, ${us}, ${ns})`, Es.fillRect(0, 0, cs.width, cs.height), Es.globalCompositeOperation = "destination-in", Es.drawImage(ss, 0, 0), cs
            }(Ds, gs);
            Ls[ss.icon] = ws, Ms(ws), (0, ms.o)(ns)
          });
          Vs[ss.icon] = Ds, Ds.onload = () => {
            Ms(Ds), (0, ms.o)(ns)
          }
        }(ss, ws, Gs, us, ns, qs), us
      }
      const ks = (0, Ps.j)(ns);
      if (As(ss)) {
        const ns = null !== bs && void 0 !== bs ? bs : uw(ss, ks);
        return function(ss, ws, Gs, us, ns, cs) {
          var bs, os;
          if (ss.icon === Es.o) {
            const ss = cs;
            return void(0, Ks.j)(ss, ws, Gs, us, ns, ((ws, Gs, us, ns, cs, Es) => {
              Ss(ss, ws, Gs, us, ns, cs, Es, ps.TEXT_SHADOW_WIDTH)
            }))
          }
          cs.fillStyle = ss.mainRGB, cs.fillRect(ws, Gs, us, ns);
          const Zs = is(ss.icon);
          if (!Zs) return;
          const Us = (null === (bs = ss.nameTag) || void 0 === bs ? void 0 : bs.iconRGB) || "white",
            Ps = (null === (os = ss.nameTag) || void 0 === os ? void 0 : os.iconShadowRGB) || "black",
            [xs, qs, , , ks] = Zs.icon,
            Qs = "string" === typeof ks ? ks : ks.join(" "),
            Ms = Ys / qs,
            ls = ws + (us - xs * Ms) / 2,
            Cs = Gs + (ns - Ys) / 2,
            ms = cs;
          Ss(ms, new Path2D(Qs), ls, Cs, Ms, Us, Ps, ps.TEXT_SHADOW_WIDTH)
        }(ss, ws, Gs, ns, us, ks), ns
      }
      const Qs = ww(ss);
      if (0 === Qs.length) return 0;
      const Ms = ds(ss);
      ks.font = Ms;
      const ls = null !== bs && void 0 !== bs ? bs : uw(ss, ks),
        Cs = Ns(ss) && null !== (xs = (0, cs.$b)(ss.style)) && void 0 !== xs ? xs : "white";
      let gs = Gs + us;
      return gs -= ps.VERTICAL_PADDING, gs += Ns(ss) ? 5 : 0,
        function(ss, ws, Gs, us, ns, cs, Es) {
          let Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : ps.TEXT_SHADOW_WIDTH;
          for (const bs of [-1, 1])
            for (const ns of [-1, 1]) Zw(Es, ss, ws + Ks * bs, Gs + Ks * ns, us, cs);
          Zw(Es, ss, ws, Gs, us, ns)
        }(Qs, ws, gs, Ms, Cs, "black", ks), ls
    }

    function Zw(ss, ws, Gs, us, ns, cs) {
      ss.font = ns, ss.fillStyle = cs, ss.fillText(ws, Gs, us)
    }
    const Uw = ["Gun"];

    function Pw(ss) {
      if (Ns(ss) || Xs(ss)) {
        var ws, Gs;
        const us = null !== (ws = null === (Gs = ss.style) || void 0 === Gs ? void 0 : Gs.fontSize) && void 0 !== ws ? ws : `${ps.DEFAULT_FONT_SIZE}px`;
        return Number(us.replace("px", "")) || ps.DEFAULT_FONT_SIZE
      }
      return ps.DEFAULT_FONT_SIZE
    }

    function xw(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Es = ss.Vo.RY(),
        Ks = (0, ms.h)(ss, `${Gs}Tex`, us, ns, {
          mipped: xs.g.nearestLinearMipLinear,
          unmipped: xs.g.nearestLinearMipNearest
        }),
        bs = (0, qs.u)(ss.Vo, Gs, (0, ks.g)({
          width: 1,
          height: 1
        }));
      bs.metadata = new ss.Vo.xq, bs.metadata[Qs.H] = !0, bs.billboardMode = Ms.b.BILLBOARDMODE_ALL, bs.renderingGroupId = ls.c;
      const os = ss.JF.add([0, 0, 0], 1, 1, bs, [0, 0, 0]);
      let Zs;
      ss.JF.n_(os, ss.JF.names.Wy, {
        IP: ws
      });
      const {
        mirror: Us
      } = (0, gs.c)({
        name: `${Gs}Mat`,
        Zq: Es,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, ms.k)(Ks)
        },
        features: ws => {
          (0, ms.d)(ws, "planes"), Zs = (0, rs.e)(ws, ss.Vo, cs ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return bs.material = Us, cs ? ss.JF.Jcs(os).yos = !1 : (0, Cs.g)(bs), bs.VY.add((() => {
        Us.dispose(!1, !0)
      })), {
        planeEId: os,
        plane: bs,
        texture: Ks,
        lightState: Zs
      }
    }

    function qw(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ns = (0, ls.r)(ws, Gs, us);
      return ss.renderingGroupId = ns ? ls.c : ls.i, ns
    }
  },
  42735: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os,
      h: () => Es,
      k: () => bs,
      o: () => Ks
    });
    var us = Gs(41250),
      ns = Gs(41229),
      cs = Gs(42740);

    function Es(ss, ws, Gs, ns, cs) {
      const Es = function(ss) {
          return !ss.Vo.engine.needPOTTextures
        }(ss),
        Ks = Es ? cs.mipped : cs.unmipped;
      return (0, us.k)(ss.Vo.RY(), ws, {
        width: Gs,
        height: ns,
        mipmaps: Es,
        samplingMode: Ks,
        hasAlpha: !0
      })
    }

    function Ks(ss) {
      (0, us.P)(ss, !0, !ss.sampler.noMipmap)
    }

    function bs(ss) {
      return {
        diffuseTexture: ss,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: ns.n.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: ns.b.premultiplied,
        forceDepthWrite: !0
      }
    }

    function os(ss, ws) {
      ss.diffuseTexture.sampler.noMipmap || (0, ns.o)(ss, cs.g, {
        lodBias: cs.c[ws]
      })
    }
  },
  42798: (ss, ws, Gs) => {
    function us(ss, ws) {
      return "object" === typeof ss && null !== ss ? Object.assign(ss, {
        startStep: ws
      }) : ss
    }

    function ns(ss) {
      return "object" === typeof ss && null !== ss && "startStep" in ss ? ss.startStep : null
    }
    Gs.d(ws, {
      d: () => ns,
      g: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);