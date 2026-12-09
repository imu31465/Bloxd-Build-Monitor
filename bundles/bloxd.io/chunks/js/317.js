export const id = 317;
export const ids = [317];
export const modules = {
  43107: (tt, pt, ht) => {
    var Lt = {
      "./cape_cow_cream.png": 30747,
      "./cape_cow_normal.png": 30755,
      "./cape_creator_level1.png": 30758,
      "./cape_creator_level2.png": 30763,
      "./cape_creator_level3.png": 30770,
      "./cape_gift.png": 30775,
      "./cape_none.png": 30779,
      "./cape_pig.png": 30788,
      "./cape_sheep.png": 30792,
      "./cape_super.png": 30800,
      "./cape_super_inverted.png": 30806,
      "./cape_youtuber.png": 30814
    };

    function Rt(tt) {
      var pt = At(tt);
      return ht(pt)
    }

    function At(tt) {
      if (!ht.o(Lt, tt)) {
        var pt = new Error("Cannot find module '" + tt + "'");
        throw pt.code = "MODULE_NOT_FOUND", pt
      }
      return Lt[tt]
    }
    Rt.keys = function() {
      return Object.keys(Lt)
    }, Rt.resolve = At, tt.exports = Rt, Rt.id = 43107
  },
  43523: (tt, pt, ht) => {
    function Lt(tt) {
      return void 0 === tt ? void 0 : [tt[0], tt[1], tt[2]]
    }

    function Rt(tt) {
      const pt = tt.particles;
      return {
        opts: {
          texture: pt.texture,
          capacity: pt.capacity,
          minLifeTime: pt.minLifeTime,
          maxLifeTime: pt.maxLifeTime,
          minSize: pt.minSize,
          maxSize: pt.maxSize,
          minEmitPower: pt.minEmitPower,
          maxEmitPower: pt.maxEmitPower,
          emitRate: pt.emitRate,
          gravity: Lt(pt.gravity),
          dir1: Lt(pt.dir1),
          dir2: Lt(pt.dir2),
          colorGradients: pt.colorGradients,
          blendMode: pt.blendMode
        },
        half: [pt.width / 2, pt.height / 2, pt.depth / 2]
      }
    }
    ht.d(pt, {
      c: () => Rt
    })
  },
  43514: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      g: () => Lt
    });
    const Lt = 130,
      Rt = {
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
  43507: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      f: () => et,
      i: () => Gt,
      m: () => mt
    });
    var Lt = ht(131),
      Rt = ht(2945),
      At = ht(43514);
    const bt = ["hat", "head"];
    class Ut {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = tt, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.sK = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(tt) {
        var pt;
        const {
          feet: ht,
          heading: Lt,
          tuning: Rt
        } = tt, At = Math.min(Math.max(tt.dt, 0), .1), {
          pose: bt,
          sK: Ut,
          target: et
        } = this;
        if (this.started && At > 0) {
          const tt = Math.hypot(ht[0] - this.lastFeet[0], ht[1] - this.lastFeet[1], ht[2] - this.lastFeet[2]);
          this.speed += (tt / At - this.speed) * Math.min(At / .15, 1)
        }
        this.lastFeet[0] = ht[0], this.lastFeet[1] = ht[1], this.lastFeet[2] = ht[2];
        const kt = this.speed > .3;
        this.stillS = kt ? 0 : this.stillS + At;
        const Tt = this.stillS >= .6 && !this.tricking(Rt) ? "perched" : "flying";
        "flying" === Tt && "perched" === bt.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += At, this.stepTrick(Rt, "flying" === Tt && kt && this.sinceTakeOffS >= .4, At), bt.mode = Tt, bt.moving = kt;
        const Ot = Math.sin(Lt),
          rt = Math.cos(Lt);
        "perched" === Tt ? (mt(et, ht, Rt.perchOffset, Ot, rt), et[1] += tt.headTopY - ht[1]) : (mt(et, ht, Rt.followOffset, Ot, rt), et[1] += Gt(Rt, tt.timeS));
        const {
          pos: ft
        } = bt, Kt = Math.hypot(et[0] - ft[0], et[1] - ft[1], et[2] - ft[2]);
        if (!this.started || Kt > 8 || "perched" === Tt && (this.perchLocked || Kt < .05)) this.perchLocked = this.started && "perched" === Tt, ft[0] = et[0], ft[1] = et[1], ft[2] = et[2], Ut[0] = Ut[1] = Ut[2] = 0;
        else {
          const tt = Rt.followStiffness;
          for (let pt = 0; pt < 3; pt++) Ut[pt] += (tt * tt * (et[pt] - ft[pt]) - 2 * tt * Ut[pt]) * At, ft[pt] += Ut[pt] * At
        }
        const it = Lt + Rt.yawOffset;
        var qt;
        return this.started ? bt.yaw += ((qt = it - bt.yaw) - 2 * Math.PI * Math.round(qt / (2 * Math.PI))) * Math.min(8 * At, 1) : bt.yaw = it, this.started = !0, bt.seated = "perched" === Tt && this.perchLocked, bt.clip = null === (pt = Rt.clips) || void 0 === pt ? void 0 : pt[this.zh(Tt, Rt)], bt
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(tt) {
        return void 0 !== tt.trick && this.trickS < tt.trick.lengthS
      }
      stepTrick(tt, pt, ht) {
        var Lt;
        this.trickS += ht;
        const {
          trick: Rt
        } = tt;
        Rt && void 0 !== (null === (Lt = tt.clips) || void 0 === Lt ? void 0 : Lt.trick) && pt && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Rt)), this.untilTrickS -= ht, this.untilTrickS <= 0 && !this.tricking(tt) && (this.trickS = 0, this.untilTrickS = this.trickGap(Rt)))
      }
      trickGap(tt) {
        let {
          minGapS: pt,
          maxGapS: ht
        } = tt;
        return pt + (ht - pt) * this.random()
      }
      zh(tt, pt) {
        return "perched" === tt ? this.perchLocked ? "perch" : "land" : this.tricking(pt) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Gt(tt, pt) {
      return tt.bobAmplitude * Math.sin(2 * Math.PI * tt.bobHz * pt)
    }

    function et(tt, pt) {
      let ht = At.g;
      for (const Ut of bt) {
        const bt = tt[Ut];
        if (void 0 === bt) continue;
        const Gt = (0, Lt.b)(At.c[Ut], bt);
        void 0 !== Gt && Gt > ht && !kt((0, Lt.b)(Rt.d[Ut], bt), pt) && (ht = Gt)
      }
      return (ht - At.g) / 64
    }

    function kt(tt, pt) {
      var ht;
      const Lt = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.attachments) && void 0 !== ht ? ht : [];
      return Lt.length > 0 && Lt.every((tt => {
        var ht, Lt;
        return null !== (ht = null === (Lt = tt.hideOnArmourPartsEquip) || void 0 === Lt ? void 0 : Lt.some(pt)) && void 0 !== ht && ht
      }))
    }

    function mt(tt, pt, ht, Lt, Rt) {
      const [At, bt, Ut] = ht;
      tt[0] = pt[0] + At * Rt + Ut * Lt, tt[1] = pt[1] + bt, tt[2] = pt[2] - At * Lt + Ut * Rt
    }
  },
  43172: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(441),
      Rt = ht.n(Lt);
    const At = [0, 0, 0];

    function bt(tt, pt, ht, Lt, bt, Ut) {
      const Gt = Lt ? tt.cameraRotationOffset : Rt().ZERO;
      Rt().set(At, bt[0], bt[1], 0), Rt().oK(At, At, Rt().ZERO, tt.Im + tt.DK[2] + Gt[2]), Rt().nf(At, At, Rt().ZERO, ht + tt.DK[0] + Gt[0]), Rt().qK(At, At, Rt().ZERO, pt + tt.DK[1] + Gt[1]), Rt().add(Ut, Ut, At)
    }
  },
  43490: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    var Lt = ht(41223),
      Rt = ht(42069);

    function At(tt, pt) {
      var ht;
      tt.blendMode = pt.blendMode, tt.minLifeTime = pt.minLifeTime, tt.maxLifeTime = pt.maxLifeTime, tt.minSize = pt.minSize, tt.maxSize = pt.maxSize, tt.minEmitPower = pt.minEmitPower, tt.maxEmitPower = pt.maxEmitPower;
      const At = null !== (ht = pt.gravity) && void 0 !== ht ? ht : [0, 0, 0];
      tt.gravity = new Lt.ar(At[0], At[1], At[2]);
      for (const Lt of pt.colorGradients) tt.addColorGradient(Lt.timeFraction, (0, Rt.l)(Lt.minColor), Lt.maxColor ? (0, Rt.l)(Lt.maxColor) : void 0)
    }
  },
  43030: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => It,
      d: () => Bt,
      e: () => Yt,
      f: () => Mt,
      j: () => Ct,
      l: () => ot
    });
    var Lt = ht(424),
      Rt = ht(43050),
      At = ht(5172),
      bt = ht(5178),
      Ut = ht(43033),
      Gt = ht(43041),
      et = ht(22),
      kt = ht(111),
      mt = ht(5336),
      Tt = ht(97),
      Ot = ht(776),
      rt = ht(39),
      ft = ht(969),
      Kt = ht(5959),
      it = ht(766);
    const qt = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function ot(tt) {
      var pt;
      const ht = null !== (pt = kt.currentUrl.getSearchParam(tt)) && void 0 !== pt ? pt : rt.g.getItem(tt);
      return null === ht || void 0 === ht || "" === ht ? null : "0" !== ht && "false" !== ht && !1 !== ht && 0 !== ht
    }
    async function It(tt, pt) {
      (0, At.z)(null);
      const ht = (0, bt.m)((0, bt.l)(pt.useWebGpu, !0));
      (0, Tt.setWebGpuRequested)("lite" === ht.requested && (0, Tt.getWebGpuSupported)());
      const Ut = (0, bt.e)(ht.source);
      null !== Ut && console.info(`Renderer: ${ht.requested} from ${Ut}`), null !== ht.fallbackReason && console.warn(`Renderer: ${ht.fallbackReason}`);
      let kt = ht.fallbackReason;
      if ("webgl2" !== ht.choice) {
        const Ut = await async function(tt, pt, ht, bt) {
          const Ut = await (0, Tt.probeWebGpuAdapter)();
          if ("usable" !== Ut) return (0, Tt.setWebGpuFallbackReason)(Ut), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (ht && !0 !== rt.g.getItem(Lt.qc)) {
            if (!0 === rt.g.getItem(it._)) return (0, Tt.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), it.j;
            if (!pt.packForcesWebGpu && !0 === rt.g.getItem(it.T)) return (0, Tt.setWebGpuFallbackReason)(it.c), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), it.g;
            if (await (0, ft.j)(), (0, ft.e)()) return (0, Tt.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), ft.d
          }
          let kt = "load_failed";
          try {
            const {
              create: ht
            } = await (0, At.t)(bt).load();
            kt = "start_failed";
            const Lt = et.b.antiAliasingOnWebGpuAdapter((0, Ot.k)()),
              Rt = (0, Gt.i)(tt),
              Ut = (0, Gt.e)(Rt, {
                size: tt => (0, mt.j)(Rt, tt)
              });
            return await ht(tt, {
              JV: Lt,
              sceneDepth: pt.sceneDepth,
              sunShadow: pt.sunShadow,
              bufferSize: Ut
            })
          } catch (Kt) {
            const tt = (0, Rt.c)(Kt);
            (0, Tt.setWebGpuFallbackReason)(tt ? qt[tt] : kt);
            const pt = null === Kt || void 0 === Kt ? void 0 : Kt.fallbackReason;
            return "string" === typeof pt ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Kt)}`), pt) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Kt), "it failed to start (see the console)")
          }
        }(tt, pt, "setting" === ht.source, ht.choice);
        if ("lite" === ht.choice && rt.g.setItem(it.G, "string" === typeof Ut), "string" !== typeof Ut) return et.b.followGameGpu((0, Ot.k)(), Ut.sampleCount > 1), (0, Tt.setWebGpuFallbackReason)("none"), (0, bt.q)(ht), (0, At.z)(Ut), {
          lite: Ut
        };
        kt = (0, bt.c)(ht.choice, [Ut]), tt.replaceWith(tt.cloneNode(!1))
      } else "lite" === ht.requested ? (0, Tt.setWebGpuFallbackReason)("load_failed") : "default" === ht.source && pt.webGpuDefaultOffReason ? (0, Tt.setWebGpuFallbackReason)(pt.webGpuDefaultOffReason) : (0, Tt.setWebGpuFallbackReason)("not_requested");
      return (0, bt.q)({
        ...ht,
        choice: "webgl2",
        fallbackReason: kt
      }), et.b.followGameGpu(null), {
        lite: null
      }
    }

    function Qt() {
      return Promise.all([ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(338), ht.e(354), ht.e(337), ht.e(331), ht.e(332), ht.e(315), ht.e(0)]).then((() => ht(57714)))
    }
    async function Yt() {
      return (await Qt()).createSceneParticleSystem
    }
    async function Bt() {
      Promise.all([ht.e(328), ht.e(670)]).then((() => ht(57806))).then((tt => {
        tt.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [tt, pt] = await Promise.all([Qt(), Promise.all([ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(338), ht.e(354), ht.e(337), ht.e(331), ht.e(332), ht.e(315), ht.e(0)]).then((() => ht(57821))), Promise.all([ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(338), ht.e(354), ht.e(337), ht.e(331), ht.e(332), ht.e(315), ht.e(0)]).then((() => ht(45922)))]);
      return (0, Ut.h)(pt.SkyMaterial), tt.default
    }

    function Dt(tt) {
      return "lite" === (0, bt.m)((0, bt.l)(tt, !1)).choice && (0, Tt.getWebGpuSupported)() && !rt.g.getItem(it.G)
    }

    function Mt(tt) {
      Dt(tt) || Bt().catch((tt => {
        console.warn("Failed to prefetch noa's Babylon backend.", tt)
      }))
    }

    function Ct(tt) {
      (0, Kt.g)((() => {
        Dt(tt) ? (0, At.q)().load().catch((tt => {
          console.warn("Failed to prefetch the Lite renderer.", tt)
        })) : Mt(tt)
      }))
    }
  },
  43041: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      i: () => bt
    });
    var Lt = ht(22),
      Rt = ht(37357),
      At = ht(5336);

    function bt(tt) {
      var pt;
      return null !== (pt = tt.parentElement) && void 0 !== pt ? pt : tt
    }

    function Ut(tt, pt) {
      if (tt.clientWidth <= 0 || tt.clientHeight <= 0 || Rt.b.isHeld()) return null;
      const ht = (0, At.n)(),
        [bt, Ut] = pt.size(ht);
      return (0, At.t)(bt, Ut, ht, Lt.b.get("clientEscMenuOptions").pixelScale)
    }
  },
  43183: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt,
      e: () => Rt
    });
    const Lt = 2.2;

    function Rt(tt) {
      let pt = 0;
      return tt > 5 && (pt = .12 * Math.min(tt - 5, 15), tt > 20 && (pt += .01 * (tt - 20))), 1.4 + pt
    }
  },
  43166: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => ft,
      b: () => Ut,
      e: () => Gt,
      h: () => bt,
      k: () => Kt,
      o: () => rt,
      r: () => et,
      v: () => mt,
      y: () => kt
    });
    var Lt = ht(41223),
      Rt = ht(41508),
      At = ht(43172);
    const bt = 0,
      Ut = 1,
      Gt = 18;

    function et(tt) {
      return !1 !== tt && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function kt(tt, pt) {
      return null !== tt && void 0 !== tt ? tt : pt
    }

    function mt(tt, pt, ht) {
      return pt && !ht ? Math.max(1, tt / Gt) : 1
    }
    const Tt = new WeakMap,
      Ot = [0, 0, 0];

    function rt(tt) {
      const pt = tt.camera,
        ht = Math.min(pt.Jtt, pt.ept),
        Lt = 0 !== ht ? pt.Kpt() : tt.fC.Ett(pt.ctt).ipt,
        Rt = ht * tt.bloxd.Ipt(tt.LJ),
        bt = pt.lpt();
      for (let At = 0; At < 3; At++) Ot[At] = Lt[At] - bt[At] * Rt;
      return (0, At.c)(pt, pt.heading, pt.pitch, 0 !== ht, tt.Wm.vpt().Zpt, Ot), Ot
    }

    function ft(tt, pt, ht, Rt) {
      const At = tt.fC.NRt(ht),
        bt = At.offset;
      bt[0] = bt[1] = bt[2] = 0;
      const Ut = tt.fC.NRt(pt);
      if (Rt || !Ut || !At.mesh.isEnabled() || !At.mesh.isVisible) return 1;
      const Gt = tt.fC.Ett(ht).ipt,
        et = rt(tt),
        kt = tt.camera.lpt(),
        mt = et[0] - Gt[0],
        Ot = et[1] - Gt[1],
        ft = et[2] - Gt[2];
      if (-(kt[0] * mt + kt[1] * Ot + kt[2] * ft) <= 0 || Math.hypot(mt, Ot, ft) < .1) return 1;
      const Kt = tt.Wm.bJ().getFrameId();
      let it = Tt.get(Ut);
      if (it || (it = {
          frame: -1,
          minimum: new Lt.ar,
          maximum: new Lt.ar,
          valid: !1
        }, Tt.set(Ut, it)), it.frame !== Kt)
        if (it.frame = Kt, Ut.Ubt) it.valid = tt.Wm.QJ.getObjectBounds(Ut.dJ, it.minimum, it.maximum);
        else {
          it.minimum.Eht(1 / 0), it.maximum.Eht(-1 / 0), it.valid = !1;
          const tt = [Ut.mesh, ...Ut.mesh.getChildMeshes(!1)];
          for (const pt of tt) {
            if (!("getTotalVertices" in pt) || !pt.isEnabled() || !pt.isVisible || !pt.getTotalVertices()) continue;
            pt.computeWorldMatrix();
            const tt = pt.I6().boundingBox;
            it.minimum.minimizeInPlace(tt.minimumWorld), it.maximum.maximizeInPlace(tt.maximumWorld), it.valid = !0
          }
        } if (!it.valid) return 1;
      const qt = function(tt, pt, ht, Lt, Rt) {
        const At = pt[0] - tt[0],
          bt = pt[1] - tt[1],
          Ut = pt[2] - tt[2],
          Gt = Math.hypot(At, bt, Ut),
          et = -(Rt[0] * At + Rt[1] * bt + Rt[2] * Ut);
        if (Gt < .1 || et <= 0) return 0;
        const kt = (Math.abs(Rt[0]) * (Lt.x - ht.x) + Math.abs(Rt[1]) * (Lt.y - ht.y) + Math.abs(Rt[2]) * (Lt.z - ht.z)) / 2,
          mt = -(Rt[0] * ((ht.x + Lt.x) / 2 - tt[0]) + Rt[1] * ((ht.y + Lt.y) / 2 - tt[1]) + Rt[2] * ((ht.z + Lt.z) / 2 - tt[2]));
        return Math.max(0, Math.min((mt + kt + .01) / et, 2 * kt / et, 1 - .1 / et))
      }(Gt, et, it.minimum, it.maximum, tt.camera.lpt());
      for (let Lt = 0; Lt < 3; Lt++) bt[Lt] = (et[Lt] - Gt[Lt]) * qt;
      return 1 - qt
    }

    function Kt(tt, pt) {
      const {
        mesh: ht,
        offset: Lt
      } = tt.fC.NRt(pt), At = tt.fC.Ett(pt).ipt, bt = At[0] + Lt[0], Ut = At[1] + Lt[1], Gt = At[2] + Lt[2];
      (0, Rt.n)(ht, bt, Ut, Gt)
    }
  },
  43098: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt
    });
    var Lt = ht(41340),
      Rt = ht(41463),
      At = ht(41439),
      bt = ht(41356),
      Ut = ht(41342);

    function Gt(tt) {
      return `\n\t\t\t\t${(0,Ut.o)(tt,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Ut.s)(tt, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Ut.s)(tt, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Ut.h)(tt, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function et(tt, pt) {
      let ht = (0, Ut.xb)(tt, "skele" + (pt - 1));
      for (let Rt = pt - 2; Rt >= 0; Rt--) ht = (0, Ut.kb)(tt, `boneIdx == ${Rt}`, (0, Ut.xb)(tt, `skele${Rt}`), ht);
      const Lt = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Ut.s)(tt,"int","boneIdx",(0,Ut.sb)(tt,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Ut.s)(tt,"vec3","bone",ht)}\n\t\t\t\t${(0,Ut.s)(tt,"vec2","pivot",(0,Ut.h)(tt,"vec2","0.0",`${(0,Ut.Ib)(tt,"position")}.z`))}\n\t\t\t\t${(0,Ut.V)(tt)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Lt}));`:`positionUpdated.yz += ${Lt};`}\n\t\t`
    }

    function kt(tt) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Ut.h)(tt,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const mt = {
        x: 0,
        y: 0,
        z: 0,
        Gm(tt, pt) {
          return this.x = tt[pt], this.y = tt[pt + 1], this.z = tt[pt + 2], this
        }
      },
      Tt = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (tt, pt) => ({
          ...(0, Lt.b)("CAPE"),
          BLOXD_CAPE_BONES: `${tt}`,
          BLOXD_CAPE_MAX_Y: (0, Rt.rb)(pt)
        }),
        getUniforms(tt) {
          return (0, At.b)(function(tt) {
            const pt = [];
            for (let ht = 0; ht < tt; ht++) pt.push({
              name: `skele${ht}`,
              type: "highp vec3"
            });
            return pt
          }(this.skeleLen), "vertex", tt)
        },
        bind(tt) {
          for (let pt = 0; pt < this.skeleLen; pt++) tt.updateVector3(`skele${pt}`, mt.Gm(this.skele, 3 * pt))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(tt, pt) {
          return "vertex" !== tt ? null : {
            CUSTOM_VERTEX_DEFINITIONS: Gt(pt),
            CUSTOM_VERTEX_UPDATE_POSITION: et(pt, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: kt(pt)
          }
        }
      };
    (0, bt.j)(Tt)
  },
  42979: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt,
      f: () => mt
    });
    var Lt = ht(41340),
      Rt = ht(41439),
      At = ht(41342),
      bt = ht(41356);
    const Ut = "bloxdTextLodBias",
      Gt = [{
        name: Ut,
        type: "float"
      }],
      et = "bloxdTextSample",
      kt = {
        planes: -.5,
        boards: -.5
      },
      mt = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Lt.b)("TEXT_SAMPLER"),
        getUniforms: tt => (0, Rt.b)(Gt, "fragment", tt),
        bind(tt) {
          tt.updateFloat(Ut, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(tt, pt) {
          if ("fragment" !== tt) return null;
          const ht = (0, At.A)(pt, `vec4 ${et}(sampler2D s, vec2 uv, float bias)`, `fn ${et}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Lt = (0, At.A)(pt, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Rt = `${(0,At.L)(pt,"vDiffuseUV")} + uvOffset`,
            bt = (0, At.A)(pt, `${et}(diffuseSampler, ${Rt}, ${(0,At.xb)(pt,Ut)})`, `${et}(diffuseSampler, diffuseSamplerSampler, ${Rt}, ${(0,At.xb)(pt,Ut)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${ht} {\n\t\t\t\t\t${(0,At.s)(pt,"vec4","texel",Lt)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,At.h)(pt,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,At.h)(pt,"vec3","0.0")}, ${(0,At.h)(pt,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, At.v)(pt)]: `baseColor = ${bt};`
          }
        }
      };
    (0, bt.j)(mt)
  },
  43033: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et,
      h: () => Ut,
      j: () => Gt
    });
    var Lt = ht(41501),
      Rt = ht(41376);
    const At = new Set;
    let bt = null;

    function Ut(tt) {
      bt = tt
    }

    function Gt(tt) {
      if (!bt) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new bt("sky", tt)
    }

    function et(tt, pt, ht) {
      if (!(0, Lt.h)(tt)) return void tt.material.forceCompilation(tt, pt);
      const bt = () => {
        if (tt.mF()) return void At.delete(tt);
        const Lt = (0, Rt.$)(tt.material);
        if (![null === Lt || void 0 === Lt ? void 0 : Lt.diffuseTexture, null === Lt || void 0 === Lt ? void 0 : Lt.opacityTexture, null === Lt || void 0 === Lt ? void 0 : Lt.emissiveTexture, null === Lt || void 0 === Lt ? void 0 : Lt.reflectionTexture].every((tt => !tt || ht.prepareTexture(tt)))) return At.add(tt), void setTimeout(bt, 16);
        At.delete(tt), pt()
      };
      bt()
    }
  },
  43160: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => yt,
      f: () => pp,
      i: () => Ht,
      k: () => Op,
      m: () => ep,
      n: () => Gp,
      o: () => xt,
      p: () => Jt,
      q: () => Vt,
      r: () => bp,
      v: () => rp
    });
    var Lt = ht(1418),
      Rt = ht(1460),
      At = ht(424),
      bt = ht(702),
      Ut = ht(2525),
      Gt = ht(1691),
      et = ht(6370),
      kt = ht(6395),
      mt = ht(3028),
      Tt = ht(41398),
      Ot = ht(41388),
      rt = ht(42113),
      ft = ht(41698),
      Kt = ht(41543),
      it = ht(41323),
      qt = ht(43166),
      ot = ht(42132),
      It = ht(42972),
      Qt = ht(41362),
      Yt = ht(41470),
      Bt = ht(723),
      Dt = ht(1472),
      Mt = ht(2395),
      Ct = ht(5546),
      jt = ht(5543),
      lt = ht(2363),
      Xt = ht(22),
      st = ht(11457),
      dt = ht(6349),
      Wt = ht(6379),
      ut = ht(6382);

    function Pt(tt, pt, ht, Lt, Rt, At, bt, Ut) {
      for (const Gt of [-1, 1])
        for (const At of [-1, 1]) gt(tt, pt, ht + Ut * Gt, Lt + Ut * At, Rt, bt);
      gt(tt, pt, ht, Lt, Rt, At)
    }

    function gt(tt, pt, ht, Lt, Rt, At) {
      tt.save(), tt.translate(ht, Lt), tt.scale(Rt, Rt), tt.fillStyle = At, tt.fill(pt), tt.restore()
    }
    var Ft = ht(39821),
      nt = ht(39826);
    const vt = Object.create(null),
      Zt = Object.create(null),
      yt = {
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
      Nt = {
        text: tt => `bolder ${tt}px 'Jetbrains Mono'`
      },
      wt = 41;

    function xt(tt, pt) {
      return tt.flatMap((tt => {
        var ht;
        if ("object" === typeof tt && "chatTag" in tt) return [tt];
        if (ct(tt)) return [tt];
        if ((0, At.Cb)(tt)) return [{
          str: ""
        }];
        if ((0, At.Bb)(tt)) {
          const ht = (0, st.b)(tt.action);
          if (ht) {
            var bt;
            const Lt = tt.style;
            return [{
              icon: (0, st.e)(ht),
              style: {
                fontSize: null !== (bt = null === Lt || void 0 === Lt ? void 0 : Lt.fontSize) && void 0 !== bt ? bt : `${pt}px`,
                opacity: null === Lt || void 0 === Lt ? void 0 : Lt.opacity
              }
            }]
          }
          const Lt = (0, lt.u)(tt.action, Xt.b.get("isTouchScreen")),
            Rt = (0, lt.q)(tt.action);
          null === Lt && null === Rt && console.warn(`No key binding found for action: ${tt.action}`), tt = {
            str: null !== Lt && void 0 !== Lt ? Lt : (0, lt.n)(Rt),
            style: tt.style
          }
        }
        let Ut;
        return Ut = "string" !== typeof tt && "str" in tt ? tt : {
            str: tt
          }, null !== (ht = Ut.style) && void 0 !== ht && ht.fontSize ? Ut.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Ut.style ? Ut.style.fontSize = `${pt}px` : Ut.style = {
            fontSize: `${pt}px`
          },
          function(tt) {
            if ("object" !== typeof tt.str || !("translationKey" in tt.str)) return [tt];
            const pt = Rt.f.get().getCurrentLanguageCode(),
              ht = (0, Lt.q)(tt.str.params, Mt.e.shown),
              At = (0, Lt.t)(pt, tt.str.translationKey, ht);
            if (At.every((tt => "string" === typeof tt))) return [tt];
            return At.map((pt => "string" === typeof pt ? {
              str: pt,
              style: tt.style
            } : {
              icon: pt.icon,
              style: {
                fontSize: tt.style.fontSize,
                opacity: tt.style.opacity
              }
            }))
          }(Ut)
      }))
    }

    function Ht(tt) {
      const pt = Object.keys(tt).length;
      return {
        width: yt.EFFECT_ICON_SIZE * pt,
        height: pt > 0 ? yt.EFFECT_ICON_SIZE : 0
      }
    }

    function Vt(tt) {
      return tt && void 0 !== tt.str
    }

    function ct(tt) {
      return tt && "object" === typeof tt && "icon" in tt && !("mainRGB" in tt)
    }

    function zt(tt) {
      return tt && "object" === typeof tt && "mainRGB" in tt
    }

    function Et(tt) {
      var pt, ht;
      const Lt = null !== (pt = Vt(tt) ? null === (ht = tt.style) || void 0 === ht ? void 0 : ht.fontSize : void 0) && void 0 !== pt ? pt : `${yt.DEFAULT_FONT_SIZE}px`;
      return Nt.text(Number(Lt.replace("px", "")))
    }

    function St(tt) {
      var pt;
      const ht = null !== (pt = Object.hasOwn(nt.b, tt) ? nt.b[tt] : null) && void 0 !== pt ? pt : (0, Gt.c)(tt, (0, Gt.j)(tt));
      return ht || console.warn(`Unknown rank icon "${tt}" \u2014 not in the bundled Font Awesome subset.`), ht
    }

    function Jt(tt) {
      return zt(tt) ? "" : tp(tt)
    }

    function tp(tt) {
      if (!Vt(tt)) return "";
      if ("string" === typeof tt.str) return tt.str;
      if ("translationKey" in tt.str) {
        const pt = Rt.f.get().getCurrentLanguageCode(),
          ht = (0, Lt.q)(tt.str.params, Mt.e.shown);
        return (0, Lt.w)(pt, tt.str.translationKey, ht)
      }
      return "entityName" in tt.str ? (0, Dt.g)(tt.str.entityName, Mt.e.shown) : ""
    }

    function pp(tt, pt) {
      if ((0, Bt.I)(tt) || 0 === tt.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let ht = 0;
      for (const bt of tt) {
        const tt = Tp(bt);
        ht = Math.max(ht, tt)
      }
      const Lt = ht + yt.VERTICAL_PADDING,
        Rt = [];
      let At = 0;
      At += Rp(void 0, tt[0]);
      for (let bt = 0; bt < tt.length; bt++) {
        const ht = tt[bt],
          Lt = {
            x: At,
            width: 0
          };
        At += hp(ht, pt), At += Rp(ht, tt[bt + 1]), Lt.width = At - Lt.x, Rt.push(Lt)
      }
      return {
        width: At,
        height: Lt,
        sizeCache: Rt
      }
    }

    function hp(tt, pt) {
      if (ct(tt)) return Tp(tt);
      if (zt(tt)) return tt.icon === bt.m ? Ut.c + yt.HORIZONTAL_PADDING : function(tt) {
        const pt = St(tt);
        if (!pt) return wt;
        const [ht, Lt] = pt.icon;
        return wt * (ht / Lt)
      }(tt.icon) + yt.HORIZONTAL_PADDING;
      const ht = Et(tt);
      return function(tt, pt, ht) {
        return ht.font = pt, ht.measureText(tt).width
      }(tp(tt), ht, pt)
    }

    function Lp(tt) {
      return Vt(tt) || ct(tt)
    }

    function Rp(tt, pt) {
      const ht = Lp(tt),
        Lt = Lp(pt);
      return void 0 === tt && !Lt || !ht && void 0 === pt ? 0 : ht !== Lt ? .5 * yt.HORIZONTAL_PADDING : 0
    }
    let Ap;

    function bp() {
      return Ap ??= document.createElement("canvas").getContext("2d"), Ap
    }
    const Up = () => 0;

    function Gp(tt, pt, ht, Lt, Rt) {
      let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Up;
      pt += Rp(void 0, tt[0]);
      for (let bt = 0; bt < tt.length; bt++) {
        const Ut = tt[bt],
          Gt = ep(Ut, pt, ht, Lt, Rt, void 0, At);
        pt += 0 === Gt ? 0 : Gt + Rp(Ut, tt[bt + 1])
      }
    }

    function ep(tt, pt, ht, Lt, Rt, Gt) {
      var Ot;
      let rt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Up;
      if (ct(tt)) {
        const Lt = Tp(tt);
        return function(tt, pt, ht, Lt, Rt) {
          var bt;
          let Ut = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Up;
          const Gt = (0, Tt.h)(Rt);
          ht += yt.VERTICAL_PADDING / 2;
          const Ot = Ut(),
            rt = (0, st.h)(tt.icon),
            ft = (0, Ft.d)(tt.icon);
          if (ft) {
            var Kt;
            const Rt = null !== (Kt = (0, At.fc)(tt.style)) && void 0 !== Kt ? Kt : "white";
            return void
            function(tt, pt, ht, Lt, Rt, At, bt) {
              let {
                width: Ut,
                height: Gt,
                path: et
              } = pt;
              const kt = Rt / Math.max(Ut, Gt);
              Pt(tt, new Path2D(et), ht + (Rt - Ut * kt) / 2, Lt + (Rt - Gt * kt) / 2, kt, At, "black", bt)
            }(Gt, ft, pt, ht, Lt, Rt, yt.TEXT_SHADOW_WIDTH)
          }
          const it = tt => {
            if (Ot === Ut())
              if (Gt.imageSmoothingEnabled = rt, rt && tt.width > tt.height) {
                const Rt = Lt * tt.height / tt.width;
                Gt.drawImage(tt, pt, ht + (Lt - Rt) / 2, Lt, Rt)
              } else Gt.drawImage(tt, pt, ht, Lt, Lt)
          };
          if (Zt[tt.icon]) return void it(Zt[tt.icon]);
          if (vt[tt.icon]) {
            const pt = vt[tt.icon];
            if (pt.complete) return void it(pt)
          }
          const qt = (0, dt.g)(tt.icon, Lt);
          if (qt) return void it(qt);
          const ot = function(tt) {
              const pt = (0, st.g)(tt);
              if (null !== pt) return {
                url: pt,
                type: "padGlyph"
              };
              if (et.c.includes(tt)) return {
                url: jt.b.getTexture(tt, Ct.g.ICON).url,
                type: "ingameIcon"
              };
              {
                var ht;
                const pt = null === (ht = mt.h.itemsClient[tt]) || void 0 === ht ? void 0 : ht.type;
                return mp.includes(pt) ? (console.error(new Error(`Invalid icon type ${pt} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, Wt.d)(pt) ? {
                  url: "",
                  type: pt
                } : "GrayscaleArmour" === pt || kt.e[tt] ? {
                  url: (0, ut.f)(tt),
                  type: pt,
                  tint: (0, kt.h)(tt)
                } : {
                  url: (0, ut.f)(tt),
                  type: pt
                }
              }
            }(tt.icon),
            Qt = ot.tint;
          let Yt = ot.url;
          if ((0, Wt.d)(null === (bt = mt.h.itemsClient[tt.icon]) || void 0 === bt ? void 0 : bt.type)) {
            const pt = tt.icon;
            if (!mt.h.itemsClient[pt].itemTexture) return void(0, dt.c)(pt, Lt).then((tt => {
              it(tt), (0, It.j)(Rt)
            }), (() => {}));
            Yt = (0, ut.f)(pt)
          }
          if (!Yt) return;
          const Bt = new Image;
          rt && (Bt.crossOrigin = "anonymous");
          if (Bt.src = Yt, Qt) return void(Bt.onload = () => {
            const pt = function(tt, pt) {
              let [ht, Lt, Rt] = pt;
              const At = document.createElement("canvas");
              At.width = tt.naturalWidth, At.height = tt.naturalHeight;
              const bt = At.getContext("2d", {
                willReadFrequently: !0
              });
              return bt.drawImage(tt, 0, 0), bt.globalCompositeOperation = "multiply", bt.fillStyle = `rgb(${ht}, ${Lt}, ${Rt})`, bt.fillRect(0, 0, At.width, At.height), bt.globalCompositeOperation = "destination-in", bt.drawImage(tt, 0, 0), At
            }(Bt, Qt);
            Zt[tt.icon] = pt, it(pt), (0, It.j)(Rt)
          });
          vt[tt.icon] = Bt, Bt.onload = () => {
            it(Bt), (0, It.j)(Rt)
          }
        }(tt, pt, ht, Lt, Rt, rt), Lt
      }
      const ft = (0, Tt.h)(Rt);
      if (zt(tt)) {
        const Rt = null !== Gt && void 0 !== Gt ? Gt : hp(tt, ft);
        return function(tt, pt, ht, Lt, Rt, At) {
          var Gt, et;
          if (tt.icon === bt.m) {
            const tt = At;
            return void(0, Ut.h)(tt, pt, ht, Lt, Rt, ((pt, ht, Lt, Rt, At, bt) => {
              Pt(tt, pt, ht, Lt, Rt, At, bt, yt.TEXT_SHADOW_WIDTH)
            }))
          }
          At.fillStyle = tt.mainRGB, At.fillRect(pt, ht, Lt, Rt);
          const kt = St(tt.icon);
          if (!kt) return;
          const mt = (null === (Gt = tt.nameTag) || void 0 === Gt ? void 0 : Gt.iconRGB) || "white",
            Tt = (null === (et = tt.nameTag) || void 0 === et ? void 0 : et.iconShadowRGB) || "black",
            [Ot, rt, , , ft] = kt.icon,
            Kt = "string" === typeof ft ? ft : ft.join(" "),
            it = wt / rt,
            qt = pt + (Lt - Ot * it) / 2,
            ot = ht + (Rt - wt) / 2,
            It = At;
          Pt(It, new Path2D(Kt), qt, ot, it, mt, Tt, yt.TEXT_SHADOW_WIDTH)
        }(tt, pt, ht, Rt, Lt, ft), Rt
      }
      const Kt = tp(tt);
      if (0 === Kt.length) return 0;
      const it = Et(tt);
      ft.font = it;
      const qt = null !== Gt && void 0 !== Gt ? Gt : hp(tt, ft),
        ot = Vt(tt) && null !== (Ot = (0, At.fc)(tt.style)) && void 0 !== Ot ? Ot : "white";
      let Qt = ht + Lt;
      return Qt -= yt.VERTICAL_PADDING, Qt += Vt(tt) ? 5 : 0,
        function(tt, pt, ht, Lt, Rt, At, bt) {
          let Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : yt.TEXT_SHADOW_WIDTH;
          for (const Gt of [-1, 1])
            for (const Rt of [-1, 1]) kp(bt, tt, pt + Ut * Gt, ht + Ut * Rt, Lt, At);
          kp(bt, tt, pt, ht, Lt, Rt)
        }(Kt, pt, Qt, it, ot, "black", ft), qt
    }

    function kp(tt, pt, ht, Lt, Rt, At) {
      tt.font = Rt, tt.fillStyle = At, tt.fillText(pt, ht, Lt)
    }
    const mp = ["Gun"];

    function Tp(tt) {
      if (Vt(tt) || ct(tt)) {
        var pt, ht;
        const Lt = null !== (pt = null === (ht = tt.style) || void 0 === ht ? void 0 : ht.fontSize) && void 0 !== pt ? pt : `${yt.DEFAULT_FONT_SIZE}px`;
        return Number(Lt.replace("px", "")) || yt.DEFAULT_FONT_SIZE
      }
      return yt.DEFAULT_FONT_SIZE
    }

    function Op(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const bt = tt.Wm.bJ(),
        Ut = (0, It.c)(tt, `${ht}Tex`, Lt, Rt, {
          mipped: Ot.g.nearestLinearMipLinear,
          unmipped: Ot.g.nearestLinearMipNearest
        }),
        Gt = (0, rt.m)(tt.Wm, ht, (0, ft.j)({
          width: 1,
          height: 1
        }));
      Gt.metadata = new tt.Wm.eK, Gt.metadata[Kt.H] = !0, Gt.billboardMode = it.b.BILLBOARDMODE_ALL, Gt.renderingGroupId = qt.b;
      const et = tt.fC.add([0, 0, 0], 1, 1, Gt, [0, 0, 0]);
      let kt;
      tt.fC.Y5(et, tt.fC.names.eC, {
        Cr: pt
      });
      const {
        mirror: mt
      } = (0, Qt.e)({
        name: `${ht}Mat`,
        bK: bt,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, It.g)(Ut)
        },
        features: pt => {
          (0, It.b)(pt, "planes"), kt = (0, Yt.c)(pt, tt.Wm, At ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return Gt.material = mt, At ? tt.fC.NRt(et).qmt = !1 : (0, ot.f)(Gt), Gt.iJ.add((() => {
        mt.dispose(!1, !0)
      })), {
        planeEId: et,
        plane: Gt,
        texture: Ut,
        lightState: kt
      }
    }

    function rp(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Rt = (0, qt.r)(pt, ht, Lt);
      return tt.renderingGroupId = Rt ? qt.b : qt.h, Rt
    }
  },
  42972: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et,
      c: () => bt,
      g: () => Gt,
      j: () => Ut
    });
    var Lt = ht(41398),
      Rt = ht(41376),
      At = ht(42979);

    function bt(tt, pt, ht, Rt, At) {
      const bt = function(tt) {
          return !tt.Wm.engine.needPOTTextures
        }(tt),
        Ut = bt ? At.mipped : At.unmipped;
      return (0, Lt.k)(tt.Wm.bJ(), pt, {
        width: ht,
        height: Rt,
        mipmaps: bt,
        samplingMode: Ut,
        hasAlpha: !0
      })
    }

    function Ut(tt) {
      (0, Lt.R)(tt, !0, !tt.sampler.noMipmap)
    }

    function Gt(tt) {
      return {
        diffuseTexture: tt,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: Rt.l.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: Rt.c.premultiplied,
        forceDepthWrite: !0
      }
    }

    function et(tt, pt) {
      tt.diffuseTexture.sampler.noMipmap || (0, Rt.m)(tt, At.f, {
        lodBias: At.d[pt]
      })
    }
  },
  43050: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return "object" === typeof tt && null !== tt ? Object.assign(tt, {
        startStep: pt
      }) : tt
    }

    function Rt(tt) {
      return "object" === typeof tt && null !== tt && "startStep" in tt ? tt.startStep : null
    }
    ht.d(pt, {
      c: () => Rt,
      g: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);