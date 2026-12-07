export const id = 312;
export const ids = [312];
export const modules = {
  42889: (xx, px, gx) => {
    function Zx(xx) {
      return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
    }

    function Px(xx) {
      const px = xx.particles;
      return {
        opts: {
          texture: px.texture,
          capacity: px.capacity,
          minLifeTime: px.minLifeTime,
          maxLifeTime: px.maxLifeTime,
          minSize: px.minSize,
          maxSize: px.maxSize,
          minEmitPower: px.minEmitPower,
          maxEmitPower: px.maxEmitPower,
          emitRate: px.emitRate,
          gravity: Zx(px.gravity),
          dir1: Zx(px.dir1),
          dir2: Zx(px.dir2),
          colorGradients: px.colorGradients,
          blendMode: px.blendMode
        },
        half: [px.width / 2, px.height / 2, px.depth / 2]
      }
    }
    gx.d(px, {
      e: () => Px
    })
  },
  42881: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      f: () => Zx
    });
    const Zx = 130,
      Px = {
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
  42876: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      g: () => zx,
      k: () => fx,
      o: () => sx
    });
    var Zx = gx(142),
      Px = gx(2935),
      Ux = gx(42881);
    const bx = ["hat", "head"];
    class Fx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = xx, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.TI = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(xx) {
        var px;
        const {
          feet: gx,
          heading: Zx,
          tuning: Px
        } = xx, Ux = Math.min(Math.max(xx.dt, 0), .1), {
          pose: bx,
          TI: Fx,
          target: zx
        } = this;
        if (this.started && Ux > 0) {
          const xx = Math.hypot(gx[0] - this.lastFeet[0], gx[1] - this.lastFeet[1], gx[2] - this.lastFeet[2]);
          this.speed += (xx / Ux - this.speed) * Math.min(Ux / .15, 1)
        }
        this.lastFeet[0] = gx[0], this.lastFeet[1] = gx[1], this.lastFeet[2] = gx[2];
        const kx = this.speed > .3;
        this.stillS = kx ? 0 : this.stillS + Ux;
        const ax = this.stillS >= .6 && !this.tricking(Px) ? "perched" : "flying";
        "flying" === ax && "perched" === bx.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Ux, this.stepTrick(Px, "flying" === ax && kx && this.sinceTakeOffS >= .4, Ux), bx.mode = ax, bx.moving = kx;
        const wx = Math.sin(Zx),
          Nx = Math.cos(Zx);
        "perched" === ax ? (sx(zx, gx, Px.perchOffset, wx, Nx), zx[1] += xx.headTopY - gx[1]) : (sx(zx, gx, Px.followOffset, wx, Nx), zx[1] += fx(Px, xx.timeS));
        const {
          pos: lx
        } = bx, Ix = Math.hypot(zx[0] - lx[0], zx[1] - lx[1], zx[2] - lx[2]);
        if (!this.started || Ix > 8 || "perched" === ax && (this.perchLocked || Ix < .05)) this.perchLocked = this.started && "perched" === ax, lx[0] = zx[0], lx[1] = zx[1], lx[2] = zx[2], Fx[0] = Fx[1] = Fx[2] = 0;
        else {
          const xx = Px.followStiffness;
          for (let px = 0; px < 3; px++) Fx[px] += (xx * xx * (zx[px] - lx[px]) - 2 * xx * Fx[px]) * Ux, lx[px] += Fx[px] * Ux
        }
        const cx = Zx + Px.yawOffset;
        var vx;
        return this.started ? bx.yaw += ((vx = cx - bx.yaw) - 2 * Math.PI * Math.round(vx / (2 * Math.PI))) * Math.min(8 * Ux, 1) : bx.yaw = cx, this.started = !0, bx.seated = "perched" === ax && this.perchLocked, bx.clip = null === (px = Px.clips) || void 0 === px ? void 0 : px[this.sP(ax, Px)], bx
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(xx) {
        return void 0 !== xx.trick && this.trickS < xx.trick.lengthS
      }
      stepTrick(xx, px, gx) {
        var Zx;
        this.trickS += gx;
        const {
          trick: Px
        } = xx;
        Px && void 0 !== (null === (Zx = xx.clips) || void 0 === Zx ? void 0 : Zx.trick) && px && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Px)), this.untilTrickS -= gx, this.untilTrickS <= 0 && !this.tricking(xx) && (this.trickS = 0, this.untilTrickS = this.trickGap(Px)))
      }
      trickGap(xx) {
        let {
          minGapS: px,
          maxGapS: gx
        } = xx;
        return px + (gx - px) * this.random()
      }
      sP(xx, px) {
        return "perched" === xx ? this.perchLocked ? "perch" : "land" : this.tricking(px) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function fx(xx, px) {
      return xx.bobAmplitude * Math.sin(2 * Math.PI * xx.bobHz * px)
    }

    function zx(xx, px) {
      let gx = Ux.f;
      for (const Fx of bx) {
        const bx = xx[Fx];
        if (void 0 === bx) continue;
        const fx = (0, Zx.d)(Ux.e[Fx], bx);
        void 0 !== fx && fx > gx && !kx((0, Zx.d)(Px.i[Fx], bx), px) && (gx = fx)
      }
      return (gx - Ux.f) / 64
    }

    function kx(xx, px) {
      var gx;
      const Zx = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.attachments) && void 0 !== gx ? gx : [];
      return Zx.length > 0 && Zx.every((xx => {
        var gx, Zx;
        return null !== (gx = null === (Zx = xx.hideOnArmourPartsEquip) || void 0 === Zx ? void 0 : Zx.some(px)) && void 0 !== gx && gx
      }))
    }

    function sx(xx, px, gx, Zx, Px) {
      const [Ux, bx, Fx] = gx;
      xx[0] = px[0] + Ux * Px + Fx * Zx, xx[1] = px[1] + bx, xx[2] = px[2] - Ux * Zx + Fx * Px
    }
  },
  42593: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(505),
      Px = gx.n(Zx);
    const Ux = [0, 0, 0];

    function bx(xx, px, gx, Zx, bx, Fx) {
      const fx = Zx ? xx.cameraRotationOffset : Px().ZERO;
      Px().set(Ux, bx[0], bx[1], 0), Px().wI(Ux, Ux, Px().ZERO, xx.ws + xx.YI[2] + fx[2]), Px().sI(Ux, Ux, Px().ZERO, gx + xx.YI[0] + fx[0]), Px().aI(Ux, Ux, Px().ZERO, px + xx.YI[1] + fx[1]), Px().add(Fx, Fx, Ux)
    }
  },
  42864: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(40660),
      Px = gx(41486);

    function Ux(xx, px) {
      var gx;
      xx.blendMode = px.blendMode, xx.minLifeTime = px.minLifeTime, xx.maxLifeTime = px.maxLifeTime, xx.minSize = px.minSize, xx.maxSize = px.maxSize, xx.minEmitPower = px.minEmitPower, xx.maxEmitPower = px.maxEmitPower;
      const Ux = null !== (gx = px.gravity) && void 0 !== gx ? gx : [0, 0, 0];
      xx.gravity = new Zx.rN(Ux[0], Ux[1], Ux[2]);
      for (const Zx of px.colorGradients) xx.addColorGradient(Zx.timeFraction, (0, Px.i)(Zx.minColor), Zx.maxColor ? (0, Px.i)(Zx.maxColor) : void 0)
    }
  },
  42469: (xx, px, gx) => {
    gx.d(px, {
      e: () => Yx,
      f: () => nx,
      i: () => hx,
      k: () => Lx,
      o: () => Tx,
      q: () => dx
    });
    var Zx = gx(475),
      Px = gx(42478),
      Ux = gx(4856),
      bx = gx(4862),
      Fx = gx(42472),
      fx = gx(42475),
      zx = gx(24),
      kx = gx(127),
      sx = gx(5004),
      ax = gx(110),
      wx = gx(819),
      Nx = gx(47),
      lx = gx(1012),
      Ix = gx(5621),
      cx = gx(808);
    const vx = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function dx(xx) {
      var px;
      const gx = null !== (px = kx.currentUrl.getSearchParam(xx)) && void 0 !== px ? px : Nx.e.getItem(xx);
      return null === gx || void 0 === gx || "" === gx ? null : "0" !== gx && "false" !== gx && !1 !== gx && 0 !== gx
    }
    async function Yx(xx, px) {
      (0, Ux.B)(null);
      const gx = (0, bx.o)((0, bx.n)(px.useWebGpu, !0));
      (0, ax.setWebGpuRequested)("lite" === gx.requested && (0, ax.getWebGpuSupported)());
      const Fx = (0, bx.g)(gx.source);
      null !== Fx && console.info(`Renderer: ${gx.requested} from ${Fx}`), null !== gx.fallbackReason && console.warn(`Renderer: ${gx.fallbackReason}`);
      let kx = gx.fallbackReason;
      if ("webgl2" !== gx.choice) {
        const Fx = await async function(xx, px, gx, bx) {
          const Fx = await (0, ax.probeWebGpuAdapter)();
          if ("usable" !== Fx) return (0, ax.setWebGpuFallbackReason)(Fx), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (gx && !0 !== Nx.e.getItem(Zx.ic)) {
            if (!0 === Nx.e.getItem(cx.Q)) return (0, ax.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), cx.i;
            if (!px.packForcesWebGpu && !0 === Nx.e.getItem(cx.J)) return (0, ax.setWebGpuFallbackReason)(cx.d), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), cx.f;
            if (await (0, lx.q)(), (0, lx.e)()) return (0, ax.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), lx.d
          }
          let kx = "load_failed";
          try {
            const {
              create: gx
            } = await (0, Ux.p)(bx).load();
            kx = "start_failed";
            const Zx = zx.e.antiAliasingOnWebGpuAdapter((0, wx.m)()),
              Px = (0, fx.h)(xx),
              Fx = (0, fx.d)(Px, {
                size: xx => (0, sx.i)(Px, xx)
              });
            return await gx(xx, {
              yV: Zx,
              sceneDepth: px.sceneDepth,
              sunShadow: px.sunShadow,
              bufferSize: Fx
            })
          } catch (Ix) {
            const xx = (0, Px.e)(Ix);
            (0, ax.setWebGpuFallbackReason)(xx ? vx[xx] : kx);
            const px = null === Ix || void 0 === Ix ? void 0 : Ix.fallbackReason;
            return "string" === typeof px ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Ix)}`), px) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Ix), "it failed to start (see the console)")
          }
        }(xx, px, "setting" === gx.source, gx.choice);
        if ("lite" === gx.choice && Nx.e.setItem(cx.B, "string" === typeof Fx), "string" !== typeof Fx) return zx.e.followGameGpu((0, wx.m)(), Fx.sampleCount > 1), (0, ax.setWebGpuFallbackReason)("none"), (0, bx.r)(gx), (0, Ux.B)(Fx), {
          lite: Fx
        };
        kx = (0, bx.c)(gx.choice, [Fx]), xx.replaceWith(xx.cloneNode(!1))
      } else "lite" === gx.requested ? (0, ax.setWebGpuFallbackReason)("load_failed") : "default" === gx.source && px.webGpuDefaultOffReason ? (0, ax.setWebGpuFallbackReason)(px.webGpuDefaultOffReason) : (0, ax.setWebGpuFallbackReason)("not_requested");
      return (0, bx.r)({
        ...gx,
        choice: "webgl2",
        fallbackReason: kx
      }), zx.e.followGameGpu(null), {
        lite: null
      }
    }

    function qx() {
      return Promise.all([gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(332), gx.e(348), gx.e(331), gx.e(325), gx.e(326), gx.e(310), gx.e(0)]).then((() => gx(56978)))
    }
    async function hx() {
      return (await qx()).createSceneParticleSystem
    }
    async function nx() {
      Promise.all([gx.e(322), gx.e(664)]).then((() => gx(57065))).then((xx => {
        xx.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [xx, px] = await Promise.all([qx(), Promise.all([gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(332), gx.e(348), gx.e(331), gx.e(325), gx.e(326), gx.e(310), gx.e(0)]).then((() => gx(57073))), Promise.all([gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(332), gx.e(348), gx.e(331), gx.e(325), gx.e(326), gx.e(310), gx.e(0)]).then((() => gx(45194)))]);
      return (0, Fx.d)(px.SkyMaterial), xx.default
    }

    function ox(xx) {
      return "lite" === (0, bx.o)((0, bx.n)(xx, !1)).choice && (0, ax.getWebGpuSupported)() && !Nx.e.getItem(cx.B)
    }

    function Lx(xx) {
      ox(xx) || nx().catch((xx => {
        console.warn("Failed to prefetch noa's Babylon backend.", xx)
      }))
    }

    function Tx(xx) {
      (0, Ix.d)((() => {
        ox(xx) ? (0, Ux.l)().load().catch((xx => {
          console.warn("Failed to prefetch the Lite renderer.", xx)
        })) : Lx(xx)
      }))
    }
  },
  42475: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      h: () => bx
    });
    var Zx = gx(24),
      Px = gx(36855),
      Ux = gx(5004);

    function bx(xx) {
      var px;
      return null !== (px = xx.parentElement) && void 0 !== px ? px : xx
    }

    function Fx(xx, px) {
      if (xx.clientWidth <= 0 || xx.clientHeight <= 0 || Px.d.isHeld()) return null;
      const gx = (0, Ux.j)(),
        [bx, Fx] = px.size(gx);
      return (0, Ux.n)(bx, Fx, gx, Zx.e.get("clientEscMenuOptions").pixelScale)
    }
  },
  42601: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      e: () => Px
    });
    const Zx = 2.2;

    function Px(xx) {
      let px = 0;
      return xx > 5 && (px = .12 * Math.min(xx - 5, 15), xx > 20 && (px += .01 * (xx - 20))), 1.4 + px
    }
  },
  42584: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      d: () => fx,
      g: () => bx,
      k: () => Ix,
      m: () => Nx,
      o: () => zx,
      p: () => sx,
      r: () => kx,
      t: () => lx
    });
    var Zx = gx(40660),
      Px = gx(40954),
      Ux = gx(42593);
    const bx = 0,
      Fx = 1,
      fx = 18;

    function zx(xx) {
      return !1 !== xx && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function kx(xx, px) {
      return null !== xx && void 0 !== xx ? xx : px
    }

    function sx(xx, px, gx) {
      return px && !gx ? Math.max(1, xx / fx) : 1
    }
    const ax = new WeakMap,
      wx = [0, 0, 0];

    function Nx(xx) {
      const px = xx.camera,
        gx = Math.min(px.oxx, px.Dxx),
        Zx = 0 !== gx ? px.Oxx() : xx.ZH.hxx(px.Yxx).Vxx,
        Px = gx * xx.bloxd.Gxx(xx.rM),
        bx = px.Rxx();
      for (let Ux = 0; Ux < 3; Ux++) wx[Ux] = Zx[Ux] - bx[Ux] * Px;
      return (0, Ux.b)(px, px.heading, px.pitch, 0 !== gx, xx.Ts.Fpx().fpx, wx), wx
    }

    function lx(xx, px, gx, Px) {
      const Ux = xx.ZH.NPx(gx),
        bx = Ux.offset;
      bx[0] = bx[1] = bx[2] = 0;
      const Fx = xx.ZH.NPx(px);
      if (Px || !Fx || !Ux.mesh.isEnabled() || !Ux.mesh.isVisible) return 1;
      const fx = xx.ZH.hxx(gx).Vxx,
        zx = Nx(xx),
        kx = xx.camera.Rxx(),
        sx = zx[0] - fx[0],
        wx = zx[1] - fx[1],
        lx = zx[2] - fx[2];
      if (-(kx[0] * sx + kx[1] * wx + kx[2] * lx) <= 0 || Math.hypot(sx, wx, lx) < .1) return 1;
      const Ix = xx.Ts.pG().getFrameId();
      let cx = ax.get(Fx);
      if (cx || (cx = {
          frame: -1,
          minimum: new Zx.rN,
          maximum: new Zx.rN,
          valid: !1
        }, ax.set(Fx, cx)), cx.frame !== Ix)
        if (cx.frame = Ix, Fx.CUx) cx.valid = xx.Ts.lG.getObjectBounds(Fx.vG, cx.minimum, cx.maximum);
        else {
          cx.minimum.dgx(1 / 0), cx.maximum.dgx(-1 / 0), cx.valid = !1;
          const xx = [Fx.mesh, ...Fx.mesh.getChildMeshes(!1)];
          for (const px of xx) {
            if (!("getTotalVertices" in px) || !px.isEnabled() || !px.isVisible || !px.getTotalVertices()) continue;
            px.computeWorldMatrix();
            const xx = px.Wm().boundingBox;
            cx.minimum.minimizeInPlace(xx.minimumWorld), cx.maximum.maximizeInPlace(xx.maximumWorld), cx.valid = !0
          }
        } if (!cx.valid) return 1;
      const vx = function(xx, px, gx, Zx, Px) {
        const Ux = px[0] - xx[0],
          bx = px[1] - xx[1],
          Fx = px[2] - xx[2],
          fx = Math.hypot(Ux, bx, Fx),
          zx = -(Px[0] * Ux + Px[1] * bx + Px[2] * Fx);
        if (fx < .1 || zx <= 0) return 0;
        const kx = (Math.abs(Px[0]) * (Zx.x - gx.x) + Math.abs(Px[1]) * (Zx.y - gx.y) + Math.abs(Px[2]) * (Zx.z - gx.z)) / 2,
          sx = -(Px[0] * ((gx.x + Zx.x) / 2 - xx[0]) + Px[1] * ((gx.y + Zx.y) / 2 - xx[1]) + Px[2] * ((gx.z + Zx.z) / 2 - xx[2]));
        return Math.max(0, Math.min((sx + kx + .01) / zx, 2 * kx / zx, 1 - .1 / zx))
      }(fx, zx, cx.minimum, cx.maximum, xx.camera.Rxx());
      for (let Zx = 0; Zx < 3; Zx++) bx[Zx] = (zx[Zx] - fx[Zx]) * vx;
      return 1 - vx
    }

    function Ix(xx, px) {
      const {
        mesh: gx,
        offset: Zx
      } = xx.ZH.NPx(px), Ux = xx.ZH.hxx(px).Vxx, bx = Ux[0] + Zx[0], Fx = Ux[1] + Zx[1], fx = Ux[2] + Zx[2];
      (0, Px.t)(gx, bx, Fx, fx)
    }
  },
  42529: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax
    });
    var Zx = gx(40787),
      Px = gx(40908),
      Ux = gx(40887),
      bx = gx(40803),
      Fx = gx(40791);

    function fx(xx) {
      return `\n\t\t\t\t${(0,Fx.v)(xx,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Fx.A)(xx, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Fx.A)(xx, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Fx.n)(xx, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function zx(xx, px) {
      let gx = (0, Fx.Cb)(xx, "skele" + (px - 1));
      for (let Px = px - 2; Px >= 0; Px--) gx = (0, Fx.tb)(xx, `boneIdx == ${Px}`, (0, Fx.Cb)(xx, `skele${Px}`), gx);
      const Zx = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Fx.A)(xx,"int","boneIdx",(0,Fx.xb)(xx,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Fx.A)(xx,"vec3","bone",gx)}\n\t\t\t\t${(0,Fx.A)(xx,"vec2","pivot",(0,Fx.n)(xx,"vec2","0.0",`${(0,Fx.Kb)(xx,"position")}.z`))}\n\t\t\t\t${(0,Fx.bb)(xx)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Zx}));`:`positionUpdated.yz += ${Zx};`}\n\t\t`
    }

    function kx(xx) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Fx.n)(xx,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const sx = {
        x: 0,
        y: 0,
        z: 0,
        ps(xx, px) {
          return this.x = xx[px], this.y = xx[px + 1], this.z = xx[px + 2], this
        }
      },
      ax = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (xx, px) => ({
          ...(0, Zx.b)("CAPE"),
          BLOXD_CAPE_BONES: `${xx}`,
          BLOXD_CAPE_MAX_Y: (0, Px.Cb)(px)
        }),
        getUniforms(xx) {
          return (0, Ux.c)(function(xx) {
            const px = [];
            for (let gx = 0; gx < xx; gx++) px.push({
              name: `skele${gx}`,
              type: "highp vec3"
            });
            return px
          }(this.skeleLen), "vertex", xx)
        },
        bind(xx) {
          for (let px = 0; px < this.skeleLen; px++) xx.updateVector3(`skele${px}`, sx.ps(this.skele, 3 * px))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(xx, px) {
          return "vertex" !== xx ? null : {
            CUSTOM_VERTEX_DEFINITIONS: fx(px),
            CUSTOM_VERTEX_UPDATE_POSITION: zx(px, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: kx(px)
          }
        }
      };
    (0, bx.k)(ax)
  },
  42416: (xx, px, gx) => {
    gx.d(px, {
      b: () => kx,
      d: () => sx
    });
    var Zx = gx(40787),
      Px = gx(40887),
      Ux = gx(40791),
      bx = gx(40803);
    const Fx = "bloxdTextLodBias",
      fx = [{
        name: Fx,
        type: "float"
      }],
      zx = "bloxdTextSample",
      kx = {
        planes: -.5,
        boards: -.5
      },
      sx = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Zx.b)("TEXT_SAMPLER"),
        getUniforms: xx => (0, Px.c)(fx, "fragment", xx),
        bind(xx) {
          xx.updateFloat(Fx, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(xx, px) {
          if ("fragment" !== xx) return null;
          const gx = (0, Ux.K)(px, `vec4 ${zx}(sampler2D s, vec2 uv, float bias)`, `fn ${zx}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Zx = (0, Ux.K)(px, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Px = `${(0,Ux.W)(px,"vDiffuseUV")} + uvOffset`,
            bx = (0, Ux.K)(px, `${zx}(diffuseSampler, ${Px}, ${(0,Ux.Cb)(px,Fx)})`, `${zx}(diffuseSampler, diffuseSamplerSampler, ${Px}, ${(0,Ux.Cb)(px,Fx)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${gx} {\n\t\t\t\t\t${(0,Ux.A)(px,"vec4","texel",Zx)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Ux.n)(px,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Ux.n)(px,"vec3","0.0")}, ${(0,Ux.n)(px,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Ux.E)(px)]: `baseColor = ${bx};`
          }
        }
      };
    (0, bx.k)(sx)
  },
  42472: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx,
      d: () => Fx,
      f: () => fx
    });
    var Zx = gx(40945),
      Px = gx(40822);
    const Ux = new Set;
    let bx = null;

    function Fx(xx) {
      bx = xx
    }

    function fx(xx) {
      if (!bx) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new bx("sky", xx)
    }

    function zx(xx, px, gx) {
      if (!(0, Zx.g)(xx)) return void xx.material.forceCompilation(xx, px);
      const bx = () => {
        if (xx.Iy()) return void Ux.delete(xx);
        const Zx = (0, Px.db)(xx.material);
        if (![null === Zx || void 0 === Zx ? void 0 : Zx.diffuseTexture, null === Zx || void 0 === Zx ? void 0 : Zx.opacityTexture, null === Zx || void 0 === Zx ? void 0 : Zx.emissiveTexture, null === Zx || void 0 === Zx ? void 0 : Zx.reflectionTexture].every((xx => !xx || gx.prepareTexture(xx)))) return Ux.add(xx), void setTimeout(bx, 16);
        Ux.delete(xx), px()
      };
      bx()
    }
  },
  42582: (xx, px, gx) => {
    gx.d(px, {
      c: () => Vx,
      d: () => xp,
      g: () => ux,
      h: () => ap,
      i: () => fp,
      j: () => Fp,
      m: () => Sx,
      p: () => Rx,
      t: () => ix,
      x: () => Up,
      y: () => wp
    });
    var Zx = gx(1429),
      Px = gx(1480),
      Ux = gx(475),
      bx = gx(734),
      Fx = gx(2578),
      fx = gx(1707),
      zx = gx(6042),
      kx = gx(6060),
      sx = gx(3009),
      ax = gx(40844),
      wx = gx(40835),
      Nx = gx(41532),
      lx = gx(41129),
      Ix = gx(41002),
      cx = gx(40775),
      vx = gx(42584),
      dx = gx(41561),
      Yx = gx(42410),
      qx = gx(40810),
      hx = gx(40919),
      nx = gx(757),
      ox = gx(1495),
      Lx = gx(2411),
      Tx = gx(5212),
      Cx = gx(5206),
      Hx = gx(2378),
      Bx = gx(24),
      ex = gx(11177),
      Xx = gx(6016),
      yx = gx(6044),
      Dx = gx(6046);

    function Jx(xx, px, gx, Zx, Px, Ux, bx, Fx) {
      for (const fx of [-1, 1])
        for (const Ux of [-1, 1]) Qx(xx, px, gx + Fx * fx, Zx + Fx * Ux, Px, bx);
      Qx(xx, px, gx, Zx, Px, Ux)
    }

    function Qx(xx, px, gx, Zx, Px, Ux) {
      xx.save(), xx.translate(gx, Zx), xx.scale(Px, Px), xx.fillStyle = Ux, xx.fill(px), xx.restore()
    }
    var Kx = gx(39316),
      Wx = gx(39327);
    const tx = Object.create(null),
      Ox = Object.create(null),
      Vx = {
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
      Mx = {
        text: xx => `bolder ${xx}px 'Jetbrains Mono'`
      },
      Gx = 41;

    function Sx(xx, px) {
      return xx.flatMap((xx => {
        var gx;
        if ("object" === typeof xx && "chatTag" in xx) return [xx];
        if (rx(xx)) return [xx];
        if ((0, Ux.tb)(xx)) return [{
          str: ""
        }];
        if ((0, Ux.rb)(xx)) {
          const gx = (0, ex.e)(xx.action);
          if (gx) {
            var bx;
            const Zx = xx.style;
            return [{
              icon: (0, ex.g)(gx),
              style: {
                fontSize: null !== (bx = null === Zx || void 0 === Zx ? void 0 : Zx.fontSize) && void 0 !== bx ? bx : `${px}px`,
                opacity: null === Zx || void 0 === Zx ? void 0 : Zx.opacity
              }
            }]
          }
          const Zx = (0, Hx.p)(xx.action, Bx.e.get("isTouchScreen")),
            Px = (0, Hx.n)(xx.action);
          null === Zx && null === Px && console.warn(`No key binding found for action: ${xx.action}`), xx = {
            str: null !== Zx && void 0 !== Zx ? Zx : (0, Hx.m)(Px),
            style: xx.style
          }
        }
        let Fx;
        return Fx = "string" !== typeof xx && "str" in xx ? xx : {
            str: xx
          }, null !== (gx = Fx.style) && void 0 !== gx && gx.fontSize ? Fx.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Fx.style ? Fx.style.fontSize = `${px}px` : Fx.style = {
            fontSize: `${px}px`
          },
          function(xx) {
            if ("object" !== typeof xx.str || !("translationKey" in xx.str)) return [xx];
            const px = Px.g.get().getCurrentLanguageCode(),
              gx = (0, Zx.s)(xx.str.params, Lx.b.shown),
              Ux = (0, Zx.x)(px, xx.str.translationKey, gx);
            if (Ux.every((xx => "string" === typeof xx))) return [xx];
            return Ux.map((px => "string" === typeof px ? {
              str: px,
              style: xx.style
            } : {
              icon: px.icon,
              style: {
                fontSize: xx.style.fontSize,
                opacity: xx.style.opacity
              }
            }))
          }(Fx)
      }))
    }

    function ux(xx) {
      const px = Object.keys(xx).length;
      return {
        width: Vx.EFFECT_ICON_SIZE * px,
        height: px > 0 ? Vx.EFFECT_ICON_SIZE : 0
      }
    }

    function ix(xx) {
      return xx && void 0 !== xx.str
    }

    function rx(xx) {
      return xx && "object" === typeof xx && "icon" in xx && !("mainRGB" in xx)
    }

    function mx(xx) {
      return xx && "object" === typeof xx && "mainRGB" in xx
    }

    function Ex(xx) {
      var px, gx;
      const Zx = null !== (px = ix(xx) ? null === (gx = xx.style) || void 0 === gx ? void 0 : gx.fontSize : void 0) && void 0 !== px ? px : `${Vx.DEFAULT_FONT_SIZE}px`;
      return Mx.text(Number(Zx.replace("px", "")))
    }

    function jx(xx) {
      var px;
      const gx = null !== (px = Object.hasOwn(Wx.d, xx) ? Wx.d[xx] : null) && void 0 !== px ? px : (0, fx.e)(xx, (0, fx.k)(xx));
      return gx || console.warn(`Unknown rank icon "${xx}" \u2014 not in the bundled Font Awesome subset.`), gx
    }

    function Rx(xx) {
      return mx(xx) ? "" : Ax(xx)
    }

    function Ax(xx) {
      if (!ix(xx)) return "";
      if ("string" === typeof xx.str) return xx.str;
      if ("translationKey" in xx.str) {
        const px = Px.g.get().getCurrentLanguageCode(),
          gx = (0, Zx.s)(xx.str.params, Lx.b.shown);
        return (0, Zx.z)(px, xx.str.translationKey, gx)
      }
      return "entityName" in xx.str ? (0, ox.e)(xx.str.entityName, Lx.b.shown) : ""
    }

    function xp(xx, px) {
      if ((0, nx.P)(xx) || 0 === xx.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let gx = 0;
      for (const bx of xx) {
        const xx = sp(bx);
        gx = Math.max(gx, xx)
      }
      const Zx = gx + Vx.VERTICAL_PADDING,
        Px = [];
      let Ux = 0;
      Ux += Zp(void 0, xx[0]);
      for (let bx = 0; bx < xx.length; bx++) {
        const gx = xx[bx],
          Zx = {
            x: Ux,
            width: 0
          };
        Ux += pp(gx, px), Ux += Zp(gx, xx[bx + 1]), Zx.width = Ux - Zx.x, Px.push(Zx)
      }
      return {
        width: Ux,
        height: Zx,
        sizeCache: Px
      }
    }

    function pp(xx, px) {
      if (rx(xx)) return sp(xx);
      if (mx(xx)) return xx.icon === bx.q ? Fx.e + Vx.HORIZONTAL_PADDING : function(xx) {
        const px = jx(xx);
        if (!px) return Gx;
        const [gx, Zx] = px.icon;
        return Gx * (gx / Zx)
      }(xx.icon) + Vx.HORIZONTAL_PADDING;
      const gx = Ex(xx);
      return function(xx, px, gx) {
        return gx.font = px, gx.measureText(xx).width
      }(Ax(xx), gx, px)
    }

    function gp(xx) {
      return ix(xx) || rx(xx)
    }

    function Zp(xx, px) {
      const gx = gp(xx),
        Zx = gp(px);
      return void 0 === xx && !Zx || !gx && void 0 === px ? 0 : gx !== Zx ? .5 * Vx.HORIZONTAL_PADDING : 0
    }
    let Pp;

    function Up() {
      return Pp ??= document.createElement("canvas").getContext("2d"), Pp
    }
    const bp = () => 0;

    function Fp(xx, px, gx, Zx, Px) {
      let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bp;
      px += Zp(void 0, xx[0]);
      for (let bx = 0; bx < xx.length; bx++) {
        const Fx = xx[bx],
          fx = fp(Fx, px, gx, Zx, Px, void 0, Ux);
        px += 0 === fx ? 0 : fx + Zp(Fx, xx[bx + 1])
      }
    }

    function fp(xx, px, gx, Zx, Px, fx) {
      var wx;
      let Nx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bp;
      if (rx(xx)) {
        const Zx = sp(xx);
        return function(xx, px, gx, Zx, Px) {
          var bx;
          let Fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bp;
          const fx = (0, ax.l)(Px);
          gx += Vx.VERTICAL_PADDING / 2;
          const wx = Fx(),
            Nx = (0, ex.i)(xx.icon),
            lx = (0, Kx.d)(xx.icon);
          if (lx) {
            var Ix;
            const Px = null !== (Ix = (0, Ux.Ub)(xx.style)) && void 0 !== Ix ? Ix : "white";
            return void
            function(xx, px, gx, Zx, Px, Ux, bx) {
              let {
                width: Fx,
                height: fx,
                path: zx
              } = px;
              const kx = Px / Math.max(Fx, fx);
              Jx(xx, new Path2D(zx), gx + (Px - Fx * kx) / 2, Zx + (Px - fx * kx) / 2, kx, Ux, "black", bx)
            }(fx, lx, px, gx, Zx, Px, Vx.TEXT_SHADOW_WIDTH)
          }
          const cx = xx => {
            if (wx === Fx())
              if (fx.imageSmoothingEnabled = Nx, Nx && xx.width > xx.height) {
                const Px = Zx * xx.height / xx.width;
                fx.drawImage(xx, px, gx + (Zx - Px) / 2, Zx, Px)
              } else fx.drawImage(xx, px, gx, Zx, Zx)
          };
          if (Ox[xx.icon]) return void cx(Ox[xx.icon]);
          if (tx[xx.icon]) {
            const px = tx[xx.icon];
            if (px.complete) return void cx(px)
          }
          const vx = (0, Xx.h)(xx.icon, Zx);
          if (vx) return void cx(vx);
          const dx = function(xx) {
              const px = (0, ex.h)(xx);
              if (null !== px) return {
                url: px,
                type: "padGlyph"
              };
              if (zx.d.includes(xx)) return {
                url: Cx.c.getTexture(xx, Tx.i.ICON).url,
                type: "ingameIcon"
              };
              {
                var gx;
                const px = null === (gx = sx.h.itemsClient[xx]) || void 0 === gx ? void 0 : gx.type;
                return kp.includes(px) ? (console.error(new Error(`Invalid icon type ${px} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, yx.b)(px) ? {
                  url: "",
                  type: px
                } : "GrayscaleArmour" === px || kx.e[xx] ? {
                  url: (0, Dx.h)(xx),
                  type: px,
                  tint: (0, kx.g)(xx)
                } : {
                  url: (0, Dx.h)(xx),
                  type: px
                }
              }
            }(xx.icon),
            qx = dx.tint;
          let hx = dx.url;
          if ((0, yx.b)(null === (bx = sx.h.itemsClient[xx.icon]) || void 0 === bx ? void 0 : bx.type)) {
            const px = xx.icon;
            if (!sx.h.itemsClient[px].itemTexture) return void(0, Xx.e)(px, Zx).then((xx => {
              cx(xx), (0, Yx.l)(Px)
            }), (() => {}));
            hx = (0, Dx.h)(px)
          }
          if (!hx) return;
          const nx = new Image;
          Nx && (nx.crossOrigin = "anonymous");
          if (nx.src = hx, qx) return void(nx.onload = () => {
            const px = function(xx, px) {
              let [gx, Zx, Px] = px;
              const Ux = document.createElement("canvas");
              Ux.width = xx.naturalWidth, Ux.height = xx.naturalHeight;
              const bx = Ux.getContext("2d", {
                willReadFrequently: !0
              });
              return bx.drawImage(xx, 0, 0), bx.globalCompositeOperation = "multiply", bx.fillStyle = `rgb(${gx}, ${Zx}, ${Px})`, bx.fillRect(0, 0, Ux.width, Ux.height), bx.globalCompositeOperation = "destination-in", bx.drawImage(xx, 0, 0), Ux
            }(nx, qx);
            Ox[xx.icon] = px, cx(px), (0, Yx.l)(Px)
          });
          tx[xx.icon] = nx, nx.onload = () => {
            cx(nx), (0, Yx.l)(Px)
          }
        }(xx, px, gx, Zx, Px, Nx), Zx
      }
      const lx = (0, ax.l)(Px);
      if (mx(xx)) {
        const Px = null !== fx && void 0 !== fx ? fx : pp(xx, lx);
        return function(xx, px, gx, Zx, Px, Ux) {
          var fx, zx;
          if (xx.icon === bx.q) {
            const xx = Ux;
            return void(0, Fx.i)(xx, px, gx, Zx, Px, ((px, gx, Zx, Px, Ux, bx) => {
              Jx(xx, px, gx, Zx, Px, Ux, bx, Vx.TEXT_SHADOW_WIDTH)
            }))
          }
          Ux.fillStyle = xx.mainRGB, Ux.fillRect(px, gx, Zx, Px);
          const kx = jx(xx.icon);
          if (!kx) return;
          const sx = (null === (fx = xx.nameTag) || void 0 === fx ? void 0 : fx.iconRGB) || "white",
            ax = (null === (zx = xx.nameTag) || void 0 === zx ? void 0 : zx.iconShadowRGB) || "black",
            [wx, Nx, , , lx] = kx.icon,
            Ix = "string" === typeof lx ? lx : lx.join(" "),
            cx = Gx / Nx,
            vx = px + (Zx - wx * cx) / 2,
            dx = gx + (Px - Gx) / 2,
            Yx = Ux;
          Jx(Yx, new Path2D(Ix), vx, dx, cx, sx, ax, Vx.TEXT_SHADOW_WIDTH)
        }(xx, px, gx, Px, Zx, lx), Px
      }
      const Ix = Ax(xx);
      if (0 === Ix.length) return 0;
      const cx = Ex(xx);
      lx.font = cx;
      const vx = null !== fx && void 0 !== fx ? fx : pp(xx, lx),
        dx = ix(xx) && null !== (wx = (0, Ux.Ub)(xx.style)) && void 0 !== wx ? wx : "white";
      let qx = gx + Zx;
      return qx -= Vx.VERTICAL_PADDING, qx += ix(xx) ? 5 : 0,
        function(xx, px, gx, Zx, Px, Ux, bx) {
          let Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Vx.TEXT_SHADOW_WIDTH;
          for (const fx of [-1, 1])
            for (const Px of [-1, 1]) zp(bx, xx, px + Fx * fx, gx + Fx * Px, Zx, Ux);
          zp(bx, xx, px, gx, Zx, Px)
        }(Ix, px, qx, cx, dx, "black", lx), vx
    }

    function zp(xx, px, gx, Zx, Px, Ux) {
      xx.font = Px, xx.fillStyle = Ux, xx.fillText(px, gx, Zx)
    }
    const kp = ["Gun"];

    function sp(xx) {
      if (ix(xx) || rx(xx)) {
        var px, gx;
        const Zx = null !== (px = null === (gx = xx.style) || void 0 === gx ? void 0 : gx.fontSize) && void 0 !== px ? px : `${Vx.DEFAULT_FONT_SIZE}px`;
        return Number(Zx.replace("px", "")) || Vx.DEFAULT_FONT_SIZE
      }
      return Vx.DEFAULT_FONT_SIZE
    }

    function ap(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const bx = xx.Ts.pG(),
        Fx = (0, Yx.h)(xx, `${gx}Tex`, Zx, Px, {
          mipped: wx.h.nearestLinearMipLinear,
          unmipped: wx.h.nearestLinearMipNearest
        }),
        fx = (0, Nx.q)(xx.Ts, gx, (0, lx.k)({
          width: 1,
          height: 1
        }));
      fx.metadata = new xx.Ts.pI, fx.metadata[Ix.z] = !0, fx.billboardMode = cx.b.BILLBOARDMODE_ALL, fx.renderingGroupId = vx.b;
      const zx = xx.ZH.add([0, 0, 0], 1, 1, fx, [0, 0, 0]);
      let kx;
      xx.ZH.iG(zx, xx.ZH.names.uC, {
        CN: px
      });
      const {
        mirror: sx
      } = (0, qx.e)({
        name: `${gx}Mat`,
        Rl: bx,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, Yx.k)(Fx)
        },
        features: px => {
          (0, Yx.e)(px, "planes"), kx = (0, hx.b)(px, xx.Ts, Ux ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return fx.material = sx, Ux ? xx.ZH.NPx(zx).skx = !1 : (0, dx.g)(fx), fx.sG.add((() => {
        sx.dispose(!1, !0)
      })), {
        planeEId: zx,
        plane: fx,
        texture: Fx,
        lightState: kx
      }
    }

    function wp(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Px = (0, vx.o)(px, gx, Zx);
      return xx.renderingGroupId = Px ? vx.b : vx.g, Px
    }
  },
  42410: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx,
      h: () => bx,
      k: () => fx,
      l: () => Fx
    });
    var Zx = gx(40844),
      Px = gx(40822),
      Ux = gx(42416);

    function bx(xx, px, gx, Px, Ux) {
      const bx = function(xx) {
          return !xx.Ts.engine.needPOTTextures
        }(xx),
        Fx = bx ? Ux.mipped : Ux.unmipped;
      return (0, Zx.n)(xx.Ts.pG(), px, {
        width: gx,
        height: Px,
        mipmaps: bx,
        samplingMode: Fx,
        hasAlpha: !0
      })
    }

    function Fx(xx) {
      (0, Zx.O)(xx, !0, !xx.sampler.noMipmap)
    }

    function fx(xx) {
      return {
        diffuseTexture: xx,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: Px.r.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: Px.b.premultiplied,
        forceDepthWrite: !0
      }
    }

    function zx(xx, px) {
      xx.diffuseTexture.sampler.noMipmap || (0, Px.v)(xx, Ux.d, {
        lodBias: Ux.b[px]
      })
    }
  },
  42478: (xx, px, gx) => {
    function Zx(xx, px) {
      return "object" === typeof xx && null !== xx ? Object.assign(xx, {
        startStep: px
      }) : xx
    }

    function Px(xx) {
      return "object" === typeof xx && null !== xx && "startStep" in xx ? xx.startStep : null
    }
    gx.d(px, {
      e: () => Px,
      f: () => Zx
    })
  },
  42533: (xx, px, gx) => {
    var Zx = {
      "./cape_cow_cream.png": 30176,
      "./cape_cow_normal.png": 30182,
      "./cape_creator_level1.png": 30185,
      "./cape_creator_level2.png": 30190,
      "./cape_creator_level3.png": 30196,
      "./cape_gift.png": 30202,
      "./cape_none.png": 30209,
      "./cape_pig.png": 30215,
      "./cape_sheep.png": 30220,
      "./cape_super.png": 30225,
      "./cape_super_inverted.png": 30232,
      "./cape_youtuber.png": 30241
    };

    function Px(xx) {
      var px = Ux(xx);
      return gx(px)
    }

    function Ux(xx) {
      if (!gx.o(Zx, xx)) {
        var px = new Error("Cannot find module '" + xx + "'");
        throw px.code = "MODULE_NOT_FOUND", px
      }
      return Zx[xx]
    }
    Px.keys = function() {
      return Object.keys(Zx)
    }, Px.resolve = Ux, xx.exports = Px, Px.id = 42533
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);