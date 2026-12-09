export const id = 313;
export const ids = [313];
export const modules = {
  43186: (ee, Qe, je) => {
    function le(ee) {
      return void 0 === ee ? void 0 : [ee[0], ee[1], ee[2]]
    }

    function Me(ee) {
      const Qe = ee.particles;
      return {
        opts: {
          texture: Qe.texture,
          capacity: Qe.capacity,
          minLifeTime: Qe.minLifeTime,
          maxLifeTime: Qe.maxLifeTime,
          minSize: Qe.minSize,
          maxSize: Qe.maxSize,
          minEmitPower: Qe.minEmitPower,
          maxEmitPower: Qe.maxEmitPower,
          emitRate: Qe.emitRate,
          gravity: le(Qe.gravity),
          dir1: le(Qe.dir1),
          dir2: le(Qe.dir2),
          colorGradients: Qe.colorGradients,
          blendMode: Qe.blendMode
        },
        half: [Qe.width / 2, Qe.height / 2, Qe.depth / 2]
      }
    }
    je.d(Qe, {
      d: () => Me
    })
  },
  43179: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      i: () => le
    });
    const le = 130,
      Me = {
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
  43174: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      f: () => re,
      i: () => Ye,
      k: () => Ke
    });
    var le = je(151),
      Me = je(2913),
      ae = je(43179);
    const Re = ["hat", "head"];
    class ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ee, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.TN = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ee) {
        var Qe;
        const {
          feet: je,
          heading: le,
          tuning: Me
        } = ee, ae = Math.min(Math.max(ee.dt, 0), .1), {
          pose: Re,
          TN: ne,
          target: re
        } = this;
        if (this.started && ae > 0) {
          const ee = Math.hypot(je[0] - this.lastFeet[0], je[1] - this.lastFeet[1], je[2] - this.lastFeet[2]);
          this.speed += (ee / ae - this.speed) * Math.min(ae / .15, 1)
        }
        this.lastFeet[0] = je[0], this.lastFeet[1] = je[1], this.lastFeet[2] = je[2];
        const oe = this.speed > .3;
        this.stillS = oe ? 0 : this.stillS + ae;
        const ie = this.stillS >= .6 && !this.tricking(Me) ? "perched" : "flying";
        "flying" === ie && "perched" === Re.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += ae, this.stepTrick(Me, "flying" === ie && oe && this.sinceTakeOffS >= .4, ae), Re.mode = ie, Re.moving = oe;
        const Ae = Math.sin(le),
          we = Math.cos(le);
        "perched" === ie ? (Ke(re, je, Me.perchOffset, Ae, we), re[1] += ee.headTopY - je[1]) : (Ke(re, je, Me.followOffset, Ae, we), re[1] += Ye(Me, ee.timeS));
        const {
          pos: fe
        } = Re, Ne = Math.hypot(re[0] - fe[0], re[1] - fe[1], re[2] - fe[2]);
        if (!this.started || Ne > 8 || "perched" === ie && (this.perchLocked || Ne < .05)) this.perchLocked = this.started && "perched" === ie, fe[0] = re[0], fe[1] = re[1], fe[2] = re[2], ne[0] = ne[1] = ne[2] = 0;
        else {
          const ee = Me.followStiffness;
          for (let Qe = 0; Qe < 3; Qe++) ne[Qe] += (ee * ee * (re[Qe] - fe[Qe]) - 2 * ee * ne[Qe]) * ae, fe[Qe] += ne[Qe] * ae
        }
        const Pe = le + Me.yawOffset;
        var me;
        return this.started ? Re.yaw += ((me = Pe - Re.yaw) - 2 * Math.PI * Math.round(me / (2 * Math.PI))) * Math.min(8 * ae, 1) : Re.yaw = Pe, this.started = !0, Re.seated = "perched" === ie && this.perchLocked, Re.clip = null === (Qe = Me.clips) || void 0 === Qe ? void 0 : Qe[this.Se(ie, Me)], Re
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ee) {
        return void 0 !== ee.trick && this.trickS < ee.trick.lengthS
      }
      stepTrick(ee, Qe, je) {
        var le;
        this.trickS += je;
        const {
          trick: Me
        } = ee;
        Me && void 0 !== (null === (le = ee.clips) || void 0 === le ? void 0 : le.trick) && Qe && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Me)), this.untilTrickS -= je, this.untilTrickS <= 0 && !this.tricking(ee) && (this.trickS = 0, this.untilTrickS = this.trickGap(Me)))
      }
      trickGap(ee) {
        let {
          minGapS: Qe,
          maxGapS: je
        } = ee;
        return Qe + (je - Qe) * this.random()
      }
      Se(ee, Qe) {
        return "perched" === ee ? this.perchLocked ? "perch" : "land" : this.tricking(Qe) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Ye(ee, Qe) {
      return ee.bobAmplitude * Math.sin(2 * Math.PI * ee.bobHz * Qe)
    }

    function re(ee, Qe) {
      let je = ae.i;
      for (const ne of Re) {
        const Re = ee[ne];
        if (void 0 === Re) continue;
        const Ye = (0, le.c)(ae.e[ne], Re);
        void 0 !== Ye && Ye > je && !oe((0, le.c)(Me.g[ne], Re), Qe) && (je = Ye)
      }
      return (je - ae.i) / 64
    }

    function oe(ee, Qe) {
      var je;
      const le = null !== (je = null === ee || void 0 === ee ? void 0 : ee.attachments) && void 0 !== je ? je : [];
      return le.length > 0 && le.every((ee => {
        var je, le;
        return null !== (je = null === (le = ee.hideOnArmourPartsEquip) || void 0 === le ? void 0 : le.some(Qe)) && void 0 !== je && je
      }))
    }

    function Ke(ee, Qe, je, le, Me) {
      const [ae, Re, ne] = je;
      ee[0] = Qe[0] + ae * Me + ne * le, ee[1] = Qe[1] + Re, ee[2] = Qe[2] - ae * le + ne * Me
    }
  },
  42864: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(458),
      Me = je.n(le);
    const ae = [0, 0, 0];

    function Re(ee, Qe, je, le, Re, ne) {
      const Ye = le ? ee.cameraRotationOffset : Me().ZERO;
      Me().set(ae, Re[0], Re[1], 0), Me().nf(ae, ae, Me().ZERO, ee.GK + ee.FN[2] + Ye[2]), Me().ti(ae, ae, Me().ZERO, je + ee.FN[0] + Ye[0]), Me().GA(ae, ae, Me().ZERO, Qe + ee.FN[1] + Ye[1]), Me().add(ne, ne, ae)
    }
  },
  43151: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    var le = je(40907),
      Me = je(41745);

    function ae(ee, Qe) {
      var je;
      ee.blendMode = Qe.blendMode, ee.minLifeTime = Qe.minLifeTime, ee.maxLifeTime = Qe.maxLifeTime, ee.minSize = Qe.minSize, ee.maxSize = Qe.maxSize, ee.minEmitPower = Qe.minEmitPower, ee.maxEmitPower = Qe.maxEmitPower;
      const ae = null !== (je = Qe.gravity) && void 0 !== je ? je : [0, 0, 0];
      ee.gravity = new le.Qf(ae[0], ae[1], ae[2]);
      for (const le of Qe.colorGradients) ee.addColorGradient(le.timeFraction, (0, Me.l)(le.minColor), le.maxColor ? (0, Me.l)(le.maxColor) : void 0)
    }
  },
  42724: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ce,
      g: () => he,
      h: () => Se,
      i: () => Fe,
      l: () => ge,
      o: () => pe
    });
    var le = je(439),
      Me = je(42736),
      ae = je(4961),
      Re = je(4968),
      ne = je(42730),
      Ye = je(42734),
      re = je(20),
      oe = je(127),
      Ke = je(5110),
      ie = je(117),
      Ae = je(795),
      we = je(42),
      fe = je(976),
      Ne = je(5695),
      Pe = je(788);
    const me = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function pe(ee) {
      var Qe;
      const je = null !== (Qe = oe.currentUrl.getSearchParam(ee)) && void 0 !== Qe ? Qe : we.i.getItem(ee);
      return null === je || void 0 === je || "" === je ? null : "0" !== je && "false" !== je && !1 !== je && 0 !== je
    }
    async function ce(ee, Qe) {
      (0, ae.x)(null);
      const je = (0, Re.l)((0, Re.k)(Qe.useWebGpu, !0));
      (0, ie.setWebGpuRequested)("lite" === je.requested && (0, ie.getWebGpuSupported)());
      const ne = (0, Re.e)(je.source);
      null !== ne && console.info(`Renderer: ${je.requested} from ${ne}`), null !== je.fallbackReason && console.warn(`Renderer: ${je.fallbackReason}`);
      let oe = je.fallbackReason;
      if ("webgl2" !== je.choice) {
        const ne = await async function(ee, Qe, je, Re) {
          const ne = await (0, ie.probeWebGpuAdapter)();
          if ("usable" !== ne) return (0, ie.setWebGpuFallbackReason)(ne), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (je && !0 !== we.i.getItem(le.lc)) {
            if (!0 === we.i.getItem(Pe.cb)) return (0, ie.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), Pe.i;
            if (!Qe.packForcesWebGpu && !0 === we.i.getItem(Pe.V)) return (0, ie.setWebGpuFallbackReason)(Pe.d), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), Pe.g;
            if (await (0, fe.o)(), (0, fe.h)()) return (0, ie.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), fe.d
          }
          let oe = "load_failed";
          try {
            const {
              create: je
            } = await (0, ae.q)(Re).load();
            oe = "start_failed";
            const le = re.d.antiAliasingOnWebGpuAdapter((0, Ae.g)()),
              Me = (0, Ye.e)(ee),
              ne = (0, Ye.b)(Me, {
                size: ee => (0, Ke.l)(Me, ee)
              });
            return await je(ee, {
              Xk: le,
              sceneDepth: Qe.sceneDepth,
              sunShadow: Qe.sunShadow,
              bufferSize: ne
            })
          } catch (Ne) {
            const ee = (0, Me.d)(Ne);
            (0, ie.setWebGpuFallbackReason)(ee ? me[ee] : oe);
            const Qe = null === Ne || void 0 === Ne ? void 0 : Ne.fallbackReason;
            return "string" === typeof Qe ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Ne)}`), Qe) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Ne), "it failed to start (see the console)")
          }
        }(ee, Qe, "setting" === je.source, je.choice);
        if ("lite" === je.choice && we.i.setItem(Pe.K, "string" === typeof ne), "string" !== typeof ne) return re.d.followGameGpu((0, Ae.g)(), ne.sampleCount > 1), (0, ie.setWebGpuFallbackReason)("none"), (0, Re.p)(je), (0, ae.x)(ne), {
          lite: ne
        };
        oe = (0, Re.d)(je.choice, [ne]), ee.replaceWith(ee.cloneNode(!1))
      } else "lite" === je.requested ? (0, ie.setWebGpuFallbackReason)("load_failed") : "default" === je.source && Qe.webGpuDefaultOffReason ? (0, ie.setWebGpuFallbackReason)(Qe.webGpuDefaultOffReason) : (0, ie.setWebGpuFallbackReason)("not_requested");
      return (0, Re.p)({
        ...je,
        choice: "webgl2",
        fallbackReason: oe
      }), re.d.followGameGpu(null), {
        lite: null
      }
    }

    function ve() {
      return Promise.all([je.e(324), je.e(325), je.e(322), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(334), je.e(350), je.e(333), je.e(327), je.e(328), je.e(311), je.e(0)]).then((() => je(57380)))
    }
    async function Se() {
      return (await ve()).createSceneParticleSystem
    }
    async function he() {
      Promise.all([je.e(324), je.e(666)]).then((() => je(57458))).then((ee => {
        ee.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [ee, Qe] = await Promise.all([ve(), Promise.all([je.e(324), je.e(325), je.e(322), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(334), je.e(350), je.e(333), je.e(327), je.e(328), je.e(311), je.e(0)]).then((() => je(57471))), Promise.all([je.e(324), je.e(325), je.e(322), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(334), je.e(350), je.e(333), je.e(327), je.e(328), je.e(311), je.e(0)]).then((() => je(45538)))]);
      return (0, ne.g)(Qe.SkyMaterial), ee.default
    }

    function Ge(ee) {
      return "lite" === (0, Re.l)((0, Re.k)(ee, !1)).choice && (0, ie.getWebGpuSupported)() && !we.i.getItem(Pe.K)
    }

    function Fe(ee) {
      Ge(ee) || he().catch((ee => {
        console.warn("Failed to prefetch noa's Babylon backend.", ee)
      }))
    }

    function ge(ee) {
      (0, Ne.g)((() => {
        Ge(ee) ? (0, ae.o)().load().catch((ee => {
          console.warn("Failed to prefetch the Lite renderer.", ee)
        })) : Fe(ee)
      }))
    }
  },
  42734: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne,
      e: () => Re
    });
    var le = je(20),
      Me = je(37024),
      ae = je(5110);

    function Re(ee) {
      var Qe;
      return null !== (Qe = ee.parentElement) && void 0 !== Qe ? Qe : ee
    }

    function ne(ee, Qe) {
      if (ee.clientWidth <= 0 || ee.clientHeight <= 0 || Me.e.isHeld()) return null;
      const je = (0, ae.m)(),
        [Re, ne] = Qe.size(je);
      return (0, ae.r)(Re, ne, je, le.d.get("clientEscMenuOptions").pixelScale)
    }
  },
  42881: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      i: () => Me
    });
    const le = 2.2;

    function Me(ee) {
      let Qe = 0;
      return ee > 5 && (Qe = .12 * Math.min(ee - 5, 15), ee > 20 && (Qe += .01 * (ee - 20))), 1.4 + Qe
    }
  },
  42859: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne,
      e: () => Ye,
      g: () => Re,
      i: () => Ne,
      j: () => we,
      n: () => re,
      q: () => Ke,
      t: () => oe,
      v: () => fe
    });
    var le = je(40907),
      Me = je(41212),
      ae = je(42864);
    const Re = 0,
      ne = 1,
      Ye = 18;

    function re(ee) {
      return !1 !== ee && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function oe(ee, Qe) {
      return null !== ee && void 0 !== ee ? ee : Qe
    }

    function Ke(ee, Qe, je) {
      return Qe && !je ? Math.max(1, ee / Ye) : 1
    }
    const ie = new WeakMap,
      Ae = [0, 0, 0];

    function we(ee) {
      const Qe = ee.camera,
        je = Math.min(Qe.Xee, Qe.lQe),
        le = 0 !== je ? Qe.rQe() : ee.qL.Iee(Qe.Cee).oQe,
        Me = je * ee.bloxd.iQe(ee.TE),
        Re = Qe.vQe();
      for (let ae = 0; ae < 3; ae++) Ae[ae] = le[ae] - Re[ae] * Me;
      return (0, ae.e)(Qe, Qe.heading, Qe.pitch, 0 !== je, ee.CK.zQe().LQe, Ae), Ae
    }

    function fe(ee, Qe, je, Me) {
      const ae = ee.qL.WMe(je),
        Re = ae.offset;
      Re[0] = Re[1] = Re[2] = 0;
      const ne = ee.qL.WMe(Qe);
      if (Me || !ne || !ae.mesh.isEnabled() || !ae.mesh.isVisible) return 1;
      const Ye = ee.qL.Iee(je).oQe,
        re = we(ee),
        oe = ee.camera.vQe(),
        Ke = re[0] - Ye[0],
        Ae = re[1] - Ye[1],
        fe = re[2] - Ye[2];
      if (-(oe[0] * Ke + oe[1] * Ae + oe[2] * fe) <= 0 || Math.hypot(Ke, Ae, fe) < .1) return 1;
      const Ne = ee.CK.yE().getFrameId();
      let Pe = ie.get(ne);
      if (Pe || (Pe = {
          frame: -1,
          minimum: new le.Qf,
          maximum: new le.Qf,
          valid: !1
        }, ie.set(ne, Pe)), Pe.frame !== Ne)
        if (Pe.frame = Ne, ne.QRe) Pe.valid = ee.CK.XE.getObjectBounds(ne.uE, Pe.minimum, Pe.maximum);
        else {
          Pe.minimum.yje(1 / 0), Pe.maximum.yje(-1 / 0), Pe.valid = !1;
          const ee = [ne.mesh, ...ne.mesh.getChildMeshes(!1)];
          for (const Qe of ee) {
            if (!("getTotalVertices" in Qe) || !Qe.isEnabled() || !Qe.isVisible || !Qe.getTotalVertices()) continue;
            Qe.computeWorldMatrix();
            const ee = Qe.wZ().boundingBox;
            Pe.minimum.minimizeInPlace(ee.minimumWorld), Pe.maximum.maximizeInPlace(ee.maximumWorld), Pe.valid = !0
          }
        } if (!Pe.valid) return 1;
      const me = function(ee, Qe, je, le, Me) {
        const ae = Qe[0] - ee[0],
          Re = Qe[1] - ee[1],
          ne = Qe[2] - ee[2],
          Ye = Math.hypot(ae, Re, ne),
          re = -(Me[0] * ae + Me[1] * Re + Me[2] * ne);
        if (Ye < .1 || re <= 0) return 0;
        const oe = (Math.abs(Me[0]) * (le.x - je.x) + Math.abs(Me[1]) * (le.y - je.y) + Math.abs(Me[2]) * (le.z - je.z)) / 2,
          Ke = -(Me[0] * ((je.x + le.x) / 2 - ee[0]) + Me[1] * ((je.y + le.y) / 2 - ee[1]) + Me[2] * ((je.z + le.z) / 2 - ee[2]));
        return Math.max(0, Math.min((Ke + oe + .01) / re, 2 * oe / re, 1 - .1 / re))
      }(Ye, re, Pe.minimum, Pe.maximum, ee.camera.vQe());
      for (let le = 0; le < 3; le++) Re[le] = (re[le] - Ye[le]) * me;
      return 1 - me
    }

    function Ne(ee, Qe) {
      const {
        mesh: je,
        offset: le
      } = ee.qL.WMe(Qe), ae = ee.qL.Iee(Qe).oQe, Re = ae[0] + le[0], ne = ae[1] + le[1], Ye = ae[2] + le[2];
      (0, Me.o)(je, Re, ne, Ye)
    }
  },
  42788: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie
    });
    var le = je(41061),
      Me = je(41175),
      ae = je(41160),
      Re = je(41077),
      ne = je(41069);

    function Ye(ee) {
      return `\n\t\t\t\t${(0,ne.s)(ee,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, ne.w)(ee, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, ne.w)(ee, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, ne.k)(ee, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function re(ee, Qe) {
      let je = (0, ne.pb)(ee, "skele" + (Qe - 1));
      for (let Me = Qe - 2; Me >= 0; Me--) je = (0, ne.jb)(ee, `boneIdx == ${Me}`, (0, ne.pb)(ee, `skele${Me}`), je);
      const le = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,ne.w)(ee,"int","boneIdx",(0,ne.lb)(ee,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,ne.w)(ee,"vec3","bone",je)}\n\t\t\t\t${(0,ne.w)(ee,"vec2","pivot",(0,ne.k)(ee,"vec2","0.0",`${(0,ne.vb)(ee,"position")}.z`))}\n\t\t\t\t${(0,ne.T)(ee)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${le}));`:`positionUpdated.yz += ${le};`}\n\t\t`
    }

    function oe(ee) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,ne.k)(ee,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Ke = {
        x: 0,
        y: 0,
        z: 0,
        wK(ee, Qe) {
          return this.x = ee[Qe], this.y = ee[Qe + 1], this.z = ee[Qe + 2], this
        }
      },
      ie = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ee, Qe) => ({
          ...(0, le.b)("CAPE"),
          BLOXD_CAPE_BONES: `${ee}`,
          BLOXD_CAPE_MAX_Y: (0, Me.sb)(Qe)
        }),
        getUniforms(ee) {
          return (0, ae.d)(function(ee) {
            const Qe = [];
            for (let je = 0; je < ee; je++) Qe.push({
              name: `skele${je}`,
              type: "highp vec3"
            });
            return Qe
          }(this.skeleLen), "vertex", ee)
        },
        bind(ee) {
          for (let Qe = 0; Qe < this.skeleLen; Qe++) ee.updateVector3(`skele${Qe}`, Ke.wK(this.skele, 3 * Qe))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ee, Qe) {
          return "vertex" !== ee ? null : {
            CUSTOM_VERTEX_DEFINITIONS: Ye(Qe),
            CUSTOM_VERTEX_UPDATE_POSITION: re(Qe, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: oe(Qe)
          }
        }
      };
    (0, Re.l)(ie)
  },
  42679: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      i: () => Ke
    });
    var le = je(41061),
      Me = je(41160),
      ae = je(41069),
      Re = je(41077);
    const ne = "bloxdTextLodBias",
      Ye = [{
        name: ne,
        type: "float"
      }],
      re = "bloxdTextSample",
      oe = {
        planes: -.5,
        boards: -.5
      },
      Ke = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, le.b)("TEXT_SAMPLER"),
        getUniforms: ee => (0, Me.d)(Ye, "fragment", ee),
        bind(ee) {
          ee.updateFloat(ne, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ee, Qe) {
          if ("fragment" !== ee) return null;
          const je = (0, ae.A)(Qe, `vec4 ${re}(sampler2D s, vec2 uv, float bias)`, `fn ${re}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            le = (0, ae.A)(Qe, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Me = `${(0,ae.J)(Qe,"vDiffuseUV")} + uvOffset`,
            Re = (0, ae.A)(Qe, `${re}(diffuseSampler, ${Me}, ${(0,ae.pb)(Qe,ne)})`, `${re}(diffuseSampler, diffuseSamplerSampler, ${Me}, ${(0,ae.pb)(Qe,ne)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${je} {\n\t\t\t\t\t${(0,ae.w)(Qe,"vec4","texel",le)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,ae.k)(Qe,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,ae.k)(Qe,"vec3","0.0")}, ${(0,ae.k)(Qe,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, ae.x)(Qe)]: `baseColor = ${Re};`
          }
        }
      };
    (0, Re.l)(Ke)
  },
  42730: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      g: () => ne,
      i: () => Ye
    });
    var le = je(41208),
      Me = je(41087);
    const ae = new Set;
    let Re = null;

    function ne(ee) {
      Re = ee
    }

    function Ye(ee) {
      if (!Re) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new Re("sky", ee)
    }

    function re(ee, Qe, je) {
      if (!(0, le.h)(ee)) return void ee.material.forceCompilation(ee, Qe);
      const Re = () => {
        if (ee.mq()) return void ae.delete(ee);
        const le = (0, Me.fb)(ee.material);
        if (![null === le || void 0 === le ? void 0 : le.diffuseTexture, null === le || void 0 === le ? void 0 : le.opacityTexture, null === le || void 0 === le ? void 0 : le.emissiveTexture, null === le || void 0 === le ? void 0 : le.reflectionTexture].every((ee => !ee || je.prepareTexture(ee)))) return ae.add(ee), void setTimeout(Re, 16);
        ae.delete(ee), Qe()
      };
      Re()
    }
  },
  42855: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => se,
      e: () => eQ,
      f: () => Oe,
      g: () => iQ,
      j: () => YQ,
      n: () => nQ,
      o: () => ke,
      q: () => Ze,
      u: () => Xe,
      v: () => aQ,
      z: () => AQ
    });
    var le = je(1412),
      Me = je(1474),
      ae = je(439),
      Re = je(706),
      ne = je(2545),
      Ye = je(1687),
      re = je(6085),
      oe = je(6118),
      Ke = je(2981),
      ie = je(41113),
      Ae = je(41099),
      we = je(41784),
      fe = je(41369),
      Ne = je(41245),
      Pe = je(41032),
      me = je(42859),
      pe = je(41806),
      ce = je(42677),
      ve = je(41080),
      Se = je(41183),
      he = je(735),
      Ge = je(1486),
      Fe = je(2388),
      ge = je(5315),
      te = je(5312),
      Be = je(2342),
      ze = je(20),
      Le = je(11167),
      Te = je(6062),
      Ue = je(6094),
      qe = je(6101);

    function Je(ee, Qe, je, le, Me, ae, Re, ne) {
      for (const Ye of [-1, 1])
        for (const ae of [-1, 1]) We(ee, Qe, je + ne * Ye, le + ne * ae, Me, Re);
      We(ee, Qe, je, le, Me, ae)
    }

    function We(ee, Qe, je, le, Me, ae) {
      ee.save(), ee.translate(je, le), ee.scale(Me, Me), ee.fillStyle = ae, ee.fill(Qe), ee.restore()
    }
    var Ce = je(39483),
      ye = je(39493);
    const Ie = Object.create(null),
      He = Object.create(null),
      se = {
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
      be = {
        text: ee => `bolder ${ee}px 'Jetbrains Mono'`
      },
      de = 41;

    function ke(ee, Qe) {
      return ee.flatMap((ee => {
        var je;
        if ("object" === typeof ee && "chatTag" in ee) return [ee];
        if (xe(ee)) return [ee];
        if ((0, ae.Cb)(ee)) return [{
          str: ""
        }];
        if ((0, ae.zb)(ee)) {
          const je = (0, Le.d)(ee.action);
          if (je) {
            var Re;
            const le = ee.style;
            return [{
              icon: (0, Le.g)(je),
              style: {
                fontSize: null !== (Re = null === le || void 0 === le ? void 0 : le.fontSize) && void 0 !== Re ? Re : `${Qe}px`,
                opacity: null === le || void 0 === le ? void 0 : le.opacity
              }
            }]
          }
          const le = (0, Be.q)(ee.action, ze.d.get("isTouchScreen")),
            Me = (0, Be.n)(ee.action);
          null === le && null === Me && console.warn(`No key binding found for action: ${ee.action}`), ee = {
            str: null !== le && void 0 !== le ? le : (0, Be.k)(Me),
            style: ee.style
          }
        }
        let ne;
        return ne = "string" !== typeof ee && "str" in ee ? ee : {
            str: ee
          }, null !== (je = ne.style) && void 0 !== je && je.fontSize ? ne.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : ne.style ? ne.style.fontSize = `${Qe}px` : ne.style = {
            fontSize: `${Qe}px`
          },
          function(ee) {
            if ("object" !== typeof ee.str || !("translationKey" in ee.str)) return [ee];
            const Qe = Me.h.get().getCurrentLanguageCode(),
              je = (0, le.v)(ee.str.params, Fe.e.shown),
              ae = (0, le.x)(Qe, ee.str.translationKey, je);
            if (ae.every((ee => "string" === typeof ee))) return [ee];
            return ae.map((Qe => "string" === typeof Qe ? {
              str: Qe,
              style: ee.style
            } : {
              icon: Qe.icon,
              style: {
                fontSize: ee.style.fontSize,
                opacity: ee.style.opacity
              }
            }))
          }(ne)
      }))
    }

    function Oe(ee) {
      const Qe = Object.keys(ee).length;
      return {
        width: se.EFFECT_ICON_SIZE * Qe,
        height: Qe > 0 ? se.EFFECT_ICON_SIZE : 0
      }
    }

    function Xe(ee) {
      return ee && void 0 !== ee.str
    }

    function xe(ee) {
      return ee && "object" === typeof ee && "icon" in ee && !("mainRGB" in ee)
    }

    function Ee(ee) {
      return ee && "object" === typeof ee && "mainRGB" in ee
    }

    function Ve(ee) {
      var Qe, je;
      const le = null !== (Qe = Xe(ee) ? null === (je = ee.style) || void 0 === je ? void 0 : je.fontSize : void 0) && void 0 !== Qe ? Qe : `${se.DEFAULT_FONT_SIZE}px`;
      return be.text(Number(le.replace("px", "")))
    }

    function ue(ee) {
      var Qe;
      const je = null !== (Qe = Object.hasOwn(ye.c, ee) ? ye.c[ee] : null) && void 0 !== Qe ? Qe : (0, Ye.e)(ee, (0, Ye.k)(ee));
      return je || console.warn(`Unknown rank icon "${ee}" \u2014 not in the bundled Font Awesome subset.`), je
    }

    function Ze(ee) {
      return Ee(ee) ? "" : De(ee)
    }

    function De(ee) {
      if (!Xe(ee)) return "";
      if ("string" === typeof ee.str) return ee.str;
      if ("translationKey" in ee.str) {
        const Qe = Me.h.get().getCurrentLanguageCode(),
          je = (0, le.v)(ee.str.params, Fe.e.shown);
        return (0, le.z)(Qe, ee.str.translationKey, je)
      }
      return "entityName" in ee.str ? (0, Ge.g)(ee.str.entityName, Fe.e.shown) : ""
    }

    function eQ(ee, Qe) {
      if ((0, he.F)(ee) || 0 === ee.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let je = 0;
      for (const Re of ee) {
        const ee = KQ(Re);
        je = Math.max(je, ee)
      }
      const le = je + se.VERTICAL_PADDING,
        Me = [];
      let ae = 0;
      ae += lQ(void 0, ee[0]);
      for (let Re = 0; Re < ee.length; Re++) {
        const je = ee[Re],
          le = {
            x: ae,
            width: 0
          };
        ae += QQ(je, Qe), ae += lQ(je, ee[Re + 1]), le.width = ae - le.x, Me.push(le)
      }
      return {
        width: ae,
        height: le,
        sizeCache: Me
      }
    }

    function QQ(ee, Qe) {
      if (xe(ee)) return KQ(ee);
      if (Ee(ee)) return ee.icon === Re.k ? ne.e + se.HORIZONTAL_PADDING : function(ee) {
        const Qe = ue(ee);
        if (!Qe) return de;
        const [je, le] = Qe.icon;
        return de * (je / le)
      }(ee.icon) + se.HORIZONTAL_PADDING;
      const je = Ve(ee);
      return function(ee, Qe, je) {
        return je.font = Qe, je.measureText(ee).width
      }(De(ee), je, Qe)
    }

    function jQ(ee) {
      return Xe(ee) || xe(ee)
    }

    function lQ(ee, Qe) {
      const je = jQ(ee),
        le = jQ(Qe);
      return void 0 === ee && !le || !je && void 0 === Qe ? 0 : je !== le ? .5 * se.HORIZONTAL_PADDING : 0
    }
    let MQ;

    function aQ() {
      return MQ ??= document.createElement("canvas").getContext("2d"), MQ
    }
    const RQ = () => 0;

    function nQ(ee, Qe, je, le, Me) {
      let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : RQ;
      Qe += lQ(void 0, ee[0]);
      for (let Re = 0; Re < ee.length; Re++) {
        const ne = ee[Re],
          Ye = YQ(ne, Qe, je, le, Me, void 0, ae);
        Qe += 0 === Ye ? 0 : Ye + lQ(ne, ee[Re + 1])
      }
    }

    function YQ(ee, Qe, je, le, Me, Ye) {
      var Ae;
      let we = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : RQ;
      if (xe(ee)) {
        const le = KQ(ee);
        return function(ee, Qe, je, le, Me) {
          var Re;
          let ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : RQ;
          const Ye = (0, ie.h)(Me);
          je += se.VERTICAL_PADDING / 2;
          const Ae = ne(),
            we = (0, Le.m)(ee.icon),
            fe = (0, Ce.h)(ee.icon);
          if (fe) {
            var Ne;
            const Me = null !== (Ne = (0, ae.ac)(ee.style)) && void 0 !== Ne ? Ne : "white";
            return void
            function(ee, Qe, je, le, Me, ae, Re) {
              let {
                width: ne,
                height: Ye,
                path: re
              } = Qe;
              const oe = Me / Math.max(ne, Ye);
              Je(ee, new Path2D(re), je + (Me - ne * oe) / 2, le + (Me - Ye * oe) / 2, oe, ae, "black", Re)
            }(Ye, fe, Qe, je, le, Me, se.TEXT_SHADOW_WIDTH)
          }
          const Pe = ee => {
            if (Ae === ne())
              if (Ye.imageSmoothingEnabled = we, we && ee.width > ee.height) {
                const Me = le * ee.height / ee.width;
                Ye.drawImage(ee, Qe, je + (le - Me) / 2, le, Me)
              } else Ye.drawImage(ee, Qe, je, le, le)
          };
          if (He[ee.icon]) return void Pe(He[ee.icon]);
          if (Ie[ee.icon]) {
            const Qe = Ie[ee.icon];
            if (Qe.complete) return void Pe(Qe)
          }
          const me = (0, Te.j)(ee.icon, le);
          if (me) return void Pe(me);
          const pe = function(ee) {
              const Qe = (0, Le.j)(ee);
              if (null !== Qe) return {
                url: Qe,
                type: "padGlyph"
              };
              if (re.e.includes(ee)) return {
                url: te.d.getTexture(ee, ge.k.ICON).url,
                type: "ingameIcon"
              };
              {
                var je;
                const Qe = null === (je = Ke.k.itemsClient[ee]) || void 0 === je ? void 0 : je.type;
                return oQ.includes(Qe) ? (console.error(new Error(`Invalid icon type ${Qe} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, Ue.c)(Qe) ? {
                  url: "",
                  type: Qe
                } : "GrayscaleArmour" === Qe || oe.d[ee] ? {
                  url: (0, qe.g)(ee),
                  type: Qe,
                  tint: (0, oe.h)(ee)
                } : {
                  url: (0, qe.g)(ee),
                  type: Qe
                }
              }
            }(ee.icon),
            ve = pe.tint;
          let Se = pe.url;
          if ((0, Ue.c)(null === (Re = Ke.k.itemsClient[ee.icon]) || void 0 === Re ? void 0 : Re.type)) {
            const Qe = ee.icon;
            if (!Ke.k.itemsClient[Qe].itemTexture) return void(0, Te.g)(Qe, le).then((ee => {
              Pe(ee), (0, ce.o)(Me)
            }), (() => {}));
            Se = (0, qe.g)(Qe)
          }
          if (!Se) return;
          const he = new Image;
          we && (he.crossOrigin = "anonymous");
          if (he.src = Se, ve) return void(he.onload = () => {
            const Qe = function(ee, Qe) {
              let [je, le, Me] = Qe;
              const ae = document.createElement("canvas");
              ae.width = ee.naturalWidth, ae.height = ee.naturalHeight;
              const Re = ae.getContext("2d", {
                willReadFrequently: !0
              });
              return Re.drawImage(ee, 0, 0), Re.globalCompositeOperation = "multiply", Re.fillStyle = `rgb(${je}, ${le}, ${Me})`, Re.fillRect(0, 0, ae.width, ae.height), Re.globalCompositeOperation = "destination-in", Re.drawImage(ee, 0, 0), ae
            }(he, ve);
            He[ee.icon] = Qe, Pe(Qe), (0, ce.o)(Me)
          });
          Ie[ee.icon] = he, he.onload = () => {
            Pe(he), (0, ce.o)(Me)
          }
        }(ee, Qe, je, le, Me, we), le
      }
      const fe = (0, ie.h)(Me);
      if (Ee(ee)) {
        const Me = null !== Ye && void 0 !== Ye ? Ye : QQ(ee, fe);
        return function(ee, Qe, je, le, Me, ae) {
          var Ye, re;
          if (ee.icon === Re.k) {
            const ee = ae;
            return void(0, ne.g)(ee, Qe, je, le, Me, ((Qe, je, le, Me, ae, Re) => {
              Je(ee, Qe, je, le, Me, ae, Re, se.TEXT_SHADOW_WIDTH)
            }))
          }
          ae.fillStyle = ee.mainRGB, ae.fillRect(Qe, je, le, Me);
          const oe = ue(ee.icon);
          if (!oe) return;
          const Ke = (null === (Ye = ee.nameTag) || void 0 === Ye ? void 0 : Ye.iconRGB) || "white",
            ie = (null === (re = ee.nameTag) || void 0 === re ? void 0 : re.iconShadowRGB) || "black",
            [Ae, we, , , fe] = oe.icon,
            Ne = "string" === typeof fe ? fe : fe.join(" "),
            Pe = de / we,
            me = Qe + (le - Ae * Pe) / 2,
            pe = je + (Me - de) / 2,
            ce = ae;
          Je(ce, new Path2D(Ne), me, pe, Pe, Ke, ie, se.TEXT_SHADOW_WIDTH)
        }(ee, Qe, je, Me, le, fe), Me
      }
      const Ne = De(ee);
      if (0 === Ne.length) return 0;
      const Pe = Ve(ee);
      fe.font = Pe;
      const me = null !== Ye && void 0 !== Ye ? Ye : QQ(ee, fe),
        pe = Xe(ee) && null !== (Ae = (0, ae.ac)(ee.style)) && void 0 !== Ae ? Ae : "white";
      let ve = je + le;
      return ve -= se.VERTICAL_PADDING, ve += Xe(ee) ? 5 : 0,
        function(ee, Qe, je, le, Me, ae, Re) {
          let ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : se.TEXT_SHADOW_WIDTH;
          for (const Ye of [-1, 1])
            for (const Me of [-1, 1]) rQ(Re, ee, Qe + ne * Ye, je + ne * Me, le, ae);
          rQ(Re, ee, Qe, je, le, Me)
        }(Ne, Qe, ve, Pe, pe, "black", fe), me
    }

    function rQ(ee, Qe, je, le, Me, ae) {
      ee.font = Me, ee.fillStyle = ae, ee.fillText(Qe, je, le)
    }
    const oQ = ["Gun"];

    function KQ(ee) {
      if (Xe(ee) || xe(ee)) {
        var Qe, je;
        const le = null !== (Qe = null === (je = ee.style) || void 0 === je ? void 0 : je.fontSize) && void 0 !== Qe ? Qe : `${se.DEFAULT_FONT_SIZE}px`;
        return Number(le.replace("px", "")) || se.DEFAULT_FONT_SIZE
      }
      return se.DEFAULT_FONT_SIZE
    }

    function iQ(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Re = ee.CK.yE(),
        ne = (0, ce.h)(ee, `${je}Tex`, le, Me, {
          mipped: Ae.h.nearestLinearMipLinear,
          unmipped: Ae.h.nearestLinearMipNearest
        }),
        Ye = (0, we.q)(ee.CK, je, (0, fe.k)({
          width: 1,
          height: 1
        }));
      Ye.metadata = new ee.CK.wN, Ye.metadata[Ne.G] = !0, Ye.billboardMode = Pe.e.BILLBOARDMODE_ALL, Ye.renderingGroupId = me.b;
      const re = ee.qL.add([0, 0, 0], 1, 1, Ye, [0, 0, 0]);
      let oe;
      ee.qL.KV(re, ee.qL.names.iL, {
        Jw: Qe
      });
      const {
        mirror: Ke
      } = (0, ve.c)({
        name: `${je}Mat`,
        KN: Re,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, ce.k)(ne)
        },
        features: Qe => {
          (0, ce.d)(Qe, "planes"), oe = (0, Se.b)(Qe, ee.CK, ae ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return Ye.material = Ke, ae ? ee.qL.WMe(re).Zoe = !1 : (0, pe.f)(Ye), Ye.sE.add((() => {
        Ke.dispose(!1, !0)
      })), {
        planeEId: re,
        plane: Ye,
        texture: ne,
        lightState: oe
      }
    }

    function AQ(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Me = (0, me.n)(Qe, je, le);
      return ee.renderingGroupId = Me ? me.b : me.g, Me
    }
  },
  42677: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      h: () => Re,
      k: () => Ye,
      o: () => ne
    });
    var le = je(41113),
      Me = je(41087),
      ae = je(42679);

    function Re(ee, Qe, je, Me, ae) {
      const Re = function(ee) {
          return !ee.CK.engine.needPOTTextures
        }(ee),
        ne = Re ? ae.mipped : ae.unmipped;
      return (0, le.j)(ee.CK.yE(), Qe, {
        width: je,
        height: Me,
        mipmaps: Re,
        samplingMode: ne,
        hasAlpha: !0
      })
    }

    function ne(ee) {
      (0, le.M)(ee, !0, !ee.sampler.noMipmap)
    }

    function Ye(ee) {
      return {
        diffuseTexture: ee,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: Me.o.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: Me.d.premultiplied,
        forceDepthWrite: !0
      }
    }

    function re(ee, Qe) {
      ee.diffuseTexture.sampler.noMipmap || (0, Me.p)(ee, ae.i, {
        lodBias: ae.e[Qe]
      })
    }
  },
  42736: (ee, Qe, je) => {
    function le(ee, Qe) {
      return "object" === typeof ee && null !== ee ? Object.assign(ee, {
        startStep: Qe
      }) : ee
    }

    function Me(ee) {
      return "object" === typeof ee && null !== ee && "startStep" in ee ? ee.startStep : null
    }
    je.d(Qe, {
      d: () => Me,
      g: () => le
    })
  },
  42795: (ee, Qe, je) => {
    var le = {
      "./cape_cow_cream.png": 30345,
      "./cape_cow_normal.png": 30354,
      "./cape_creator_level1.png": 30358,
      "./cape_creator_level2.png": 30365,
      "./cape_creator_level3.png": 30371,
      "./cape_gift.png": 30377,
      "./cape_none.png": 30381,
      "./cape_pig.png": 30389,
      "./cape_sheep.png": 30394,
      "./cape_super.png": 30398,
      "./cape_super_inverted.png": 30403,
      "./cape_youtuber.png": 30410
    };

    function Me(ee) {
      var Qe = ae(ee);
      return je(Qe)
    }

    function ae(ee) {
      if (!je.o(le, ee)) {
        var Qe = new Error("Cannot find module '" + ee + "'");
        throw Qe.code = "MODULE_NOT_FOUND", Qe
      }
      return le[ee]
    }
    Me.keys = function() {
      return Object.keys(le)
    }, Me.resolve = ae, ee.exports = Me, Me.id = 42795
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);