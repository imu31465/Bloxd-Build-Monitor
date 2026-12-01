export const id = 292;
export const ids = [292];
export const modules = {
  41526: (rr, Lr, tr) => {
    function pr(rr) {
      return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
    }

    function sr(rr) {
      const Lr = rr.particles;
      return {
        opts: {
          texture: Lr.texture,
          Ky: Lr.Ky,
          minLifeTime: Lr.minLifeTime,
          maxLifeTime: Lr.maxLifeTime,
          minSize: Lr.minSize,
          maxSize: Lr.maxSize,
          minEmitPower: Lr.minEmitPower,
          maxEmitPower: Lr.maxEmitPower,
          emitRate: Lr.emitRate,
          gravity: pr(Lr.gravity),
          dir1: pr(Lr.dir1),
          dir2: pr(Lr.dir2),
          colorGradients: Lr.colorGradients,
          blendMode: Lr.blendMode
        },
        half: [Lr.width / 2, Lr.height / 2, Lr.depth / 2]
      }
    }
    tr.d(Lr, {
      d: () => sr
    })
  },
  41520: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      i: () => pr
    });
    const pr = 130,
      sr = {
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
  41480: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      f: () => Sr,
      h: () => kr,
      j: () => Cr
    });
    var pr = tr(205);
    const sr = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Kr = "PetRoot";
    let Cr = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      br = sr;
    new Map, new Map;

    function kr(rr) {
      var Lr;
      return null !== (Lr = (0, pr.c)(Cr, rr)) && void 0 !== Lr ? Lr : null
    }

    function Sr(rr) {
      var Lr;
      return null !== (Lr = (0, pr.c)(br, rr)) && void 0 !== Lr ? Lr : null
    }
  },
  41516: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      g: () => Sr,
      k: () => kr,
      o: () => Nr
    });
    var pr = tr(205),
      sr = tr(3299),
      Kr = tr(41520);
    const Cr = ["hat", "head"];
    class br {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.De = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(rr) {
        var Lr;
        const {
          feet: tr,
          heading: pr,
          tuning: sr
        } = rr, Kr = Math.min(Math.max(rr.dt, 0), .1), {
          pose: Cr,
          De: br,
          target: Sr
        } = this;
        if (this.started && Kr > 0) {
          const rr = Math.hypot(tr[0] - this.lastFeet[0], tr[1] - this.lastFeet[1], tr[2] - this.lastFeet[2]);
          this.speed += (rr / Kr - this.speed) * Math.min(Kr / .15, 1)
        }
        this.lastFeet[0] = tr[0], this.lastFeet[1] = tr[1], this.lastFeet[2] = tr[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Kr;
        const Rr = this.stillS >= .6 ? "perched" : "flying";
        "flying" === Rr && "perched" === Cr.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Kr, Cr.mode = Rr;
        const yr = Math.sin(pr),
          qr = Math.cos(pr);
        "perched" === Rr ? (Nr(Sr, tr, sr.perchOffset, yr, qr), Sr[1] += rr.headTopY - tr[1]) : (Nr(Sr, tr, sr.followOffset, yr, qr), Sr[1] += kr(sr, rr.timeS));
        const {
          pos: Br
        } = Cr, ar = Math.hypot(Sr[0] - Br[0], Sr[1] - Br[1], Sr[2] - Br[2]);
        if (!this.started || ar > 8 || "perched" === Rr && (this.perchLocked || ar < .05)) this.perchLocked = this.started && "perched" === Rr, Br[0] = Sr[0], Br[1] = Sr[1], Br[2] = Sr[2], br[0] = br[1] = br[2] = 0;
        else {
          const rr = sr.followStiffness;
          for (let Lr = 0; Lr < 3; Lr++) br[Lr] += (rr * rr * (Sr[Lr] - Br[Lr]) - 2 * rr * br[Lr]) * Kr, Br[Lr] += br[Lr] * Kr
        }
        const er = pr + sr.yawOffset;
        var Zr;
        return this.started ? Cr.yaw += ((Zr = er - Cr.yaw) - 2 * Math.PI * Math.round(Zr / (2 * Math.PI))) * Math.min(8 * Kr, 1) : Cr.yaw = er, this.started = !0, Cr.seated = "perched" === Rr && this.perchLocked, Cr.clip = null === (Lr = sr.clips) || void 0 === Lr ? void 0 : Lr[this.tC(Rr)], Cr
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      tC(rr) {
        return "perched" === rr ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function kr(rr, Lr) {
      return rr.bobAmplitude * Math.sin(2 * Math.PI * rr.bobHz * Lr)
    }

    function Sr(rr, Lr) {
      let tr = Kr.i;
      for (const br of Cr) {
        const Cr = rr[br];
        if (void 0 === Cr) continue;
        const kr = (0, pr.c)(Kr.e[br], Cr);
        void 0 !== kr && kr > tr && !Rr((0, pr.c)(sr.e[br], Cr), Lr) && (tr = kr)
      }
      return (tr - Kr.i) / 64
    }

    function Rr(rr, Lr) {
      var tr;
      const pr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.attachments) && void 0 !== tr ? tr : [];
      return pr.length > 0 && pr.every((rr => {
        var tr, pr;
        return null !== (tr = null === (pr = rr.hideOnArmourPartsEquip) || void 0 === pr ? void 0 : pr.some(Lr)) && void 0 !== tr && tr
      }))
    }

    function Nr(rr, Lr, tr, pr, sr) {
      const [Kr, Cr, br] = tr;
      rr[0] = Lr[0] + Kr * sr + br * pr, rr[1] = Lr[1] + Cr, rr[2] = Lr[2] - Kr * pr + br * sr
    }
  },
  41485: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(39277),
      sr = tr(40107);

    function Kr(rr, Lr) {
      var tr;
      rr.blendMode = Lr.blendMode, rr.minLifeTime = Lr.minLifeTime, rr.maxLifeTime = Lr.maxLifeTime, rr.minSize = Lr.minSize, rr.maxSize = Lr.maxSize, rr.minEmitPower = Lr.minEmitPower, rr.maxEmitPower = Lr.maxEmitPower;
      const Kr = null !== (tr = Lr.gravity) && void 0 !== tr ? tr : [0, 0, 0];
      rr.gravity = new pr.ra(Kr[0], Kr[1], Kr[2]);
      for (const pr of Lr.colorGradients) rr.addColorGradient(pr.timeFraction, (0, sr.k)(pr.minColor), pr.maxColor ? (0, sr.k)(pr.maxColor) : void 0)
    }
  },
  41084: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => xr,
      e: () => cr,
      f: () => gr,
      j: () => fr,
      k: () => ur,
      o: () => wr
    });
    var pr = tr(375),
      sr = tr(41099),
      Kr = tr(4143),
      Cr = tr(4148),
      br = tr(41093),
      kr = tr(41096),
      Sr = tr(26),
      Rr = tr(120),
      Nr = tr(4295),
      yr = tr(107),
      qr = tr(142),
      Br = tr(50),
      ar = tr(346),
      er = tr(5139),
      Zr = tr(129);
    const vr = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function wr(rr) {
      var Lr;
      const tr = null !== (Lr = Rr.currentUrl.getSearchParam(rr)) && void 0 !== Lr ? Lr : Br.h.getItem(rr);
      return null === tr || void 0 === tr || "" === tr ? null : "0" !== tr && "false" !== tr && !1 !== tr && 0 !== tr
    }
    async function xr(rr, Lr) {
      (0, Kr.C)(null);
      const tr = (0, Cr.o)((0, Cr.k)(Lr.useWebGpu, !0));
      (0, yr.setWebGpuRequested)("lite" === tr.requested && (0, yr.getWebGpuSupported)());
      const br = (0, Cr.f)(tr.source);
      null !== br && console.info(`Renderer: ${tr.requested} from ${br}`), null !== tr.fallbackReason && console.warn(`Renderer: ${tr.fallbackReason}`);
      let Rr = tr.fallbackReason;
      if ("webgl2" !== tr.choice) {
        const br = await async function(rr, Lr, tr, Cr) {
          const br = await (0, yr.probeWebGpuAdapter)();
          if ("usable" !== br) return (0, yr.setWebGpuFallbackReason)(br), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (tr && !0 !== Br.h.getItem(pr.cc)) {
            if (!0 === Br.h.getItem(Zr.Z)) return (0, yr.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), Zr.g;
            if (!Lr.packForcesWebGpu && !0 === Br.h.getItem(Zr.P)) return (0, yr.setWebGpuFallbackReason)(Zr.b), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), Zr.d;
            if (await (0, ar.l)(), (0, ar.e)()) return (0, yr.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), ar.b
          }
          let Rr = "load_failed";
          try {
            const {
              create: tr
            } = await (0, Kr.q)(Cr).load();
            Rr = "start_failed";
            const pr = Sr.d.antiAliasingOnWebGpuAdapter((0, qr.n)()),
              sr = (0, kr.i)(rr),
              br = (0, kr.e)(sr, {
                size: rr => (0, Nr.j)(sr, rr)
              });
            return await tr(rr, {
              HA: pr,
              sceneDepth: Lr.sceneDepth,
              sunShadow: Lr.sunShadow,
              bufferSize: br
            })
          } catch (er) {
            const rr = (0, sr.b)(er);
            (0, yr.setWebGpuFallbackReason)(rr ? vr[rr] : Rr);
            const Lr = null === er || void 0 === er ? void 0 : er.fallbackReason;
            return "string" === typeof Lr ? (console.warn(`Lite could not start, falling back to WebGL: ${String(er)}`), Lr) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", er), "it failed to start (see the console)")
          }
        }(rr, Lr, "setting" === tr.source, tr.choice);
        if ("lite" === tr.choice && Br.h.setItem(Zr.C, "string" === typeof br), "string" !== typeof br) return Sr.d.followGameGpu((0, qr.n)(), br.sampleCount > 1), (0, yr.setWebGpuFallbackReason)("none"), (0, Cr.p)(tr), (0, Kr.C)(br), {
          lite: br
        };
        Rr = (0, Cr.d)(tr.choice, [br]), rr.replaceWith(rr.cloneNode(!1))
      } else "lite" === tr.requested ? (0, yr.setWebGpuFallbackReason)("load_failed") : "default" === tr.source && Lr.webGpuDefaultOffReason ? (0, yr.setWebGpuFallbackReason)(Lr.webGpuDefaultOffReason) : (0, yr.setWebGpuFallbackReason)("not_requested");
      return (0, Cr.p)({
        ...tr,
        choice: "webgl2",
        fallbackReason: Rr
      }), Sr.d.followGameGpu(null), {
        lite: null
      }
    }

    function jr() {
      return Promise.all([tr.e(303), tr.e(304), tr.e(301), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(313), tr.e(323), tr.e(312), tr.e(306), tr.e(307), tr.e(290), tr.e(0)]).then((() => tr(54841)))
    }
    async function gr() {
      return (await jr()).createSceneParticleSystem
    }
    async function cr() {
      Promise.all([tr.e(303), tr.e(638)]).then((() => tr(54919))).then((rr => {
        rr.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [rr, Lr] = await Promise.all([jr(), Promise.all([tr.e(303), tr.e(304), tr.e(301), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(313), tr.e(323), tr.e(312), tr.e(306), tr.e(307), tr.e(290), tr.e(0)]).then((() => tr(54934))), Promise.all([tr.e(303), tr.e(304), tr.e(301), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(313), tr.e(323), tr.e(312), tr.e(306), tr.e(307), tr.e(290), tr.e(0)]).then((() => tr(43723)))]);
      return (0, br.e)(Lr.SkyMaterial), rr.default
    }

    function lr(rr) {
      return "lite" === (0, Cr.o)((0, Cr.k)(rr, !1)).choice && (0, yr.getWebGpuSupported)() && !Br.h.getItem(Zr.C)
    }

    function fr(rr) {
      lr(rr) || cr().catch((rr => {
        console.warn("Failed to prefetch noa's Babylon backend.", rr)
      }))
    }

    function ur(rr) {
      (0, er.f)((() => {
        lr(rr) ? (0, Kr.o)().load().catch((rr => {
          console.warn("Failed to prefetch the Lite renderer.", rr)
        })) : fr(rr)
      }))
    }
  },
  41096: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      i: () => Cr
    });
    var pr = tr(26),
      sr = tr(35871),
      Kr = tr(4295);

    function Cr(rr) {
      var Lr;
      return null !== (Lr = rr.parentElement) && void 0 !== Lr ? Lr : rr
    }

    function br(rr, Lr) {
      if (rr.clientWidth <= 0 || rr.clientHeight <= 0 || sr.b.isHeld()) return null;
      const tr = (0, Kr.k)(),
        [Cr, br] = Lr.size(tr);
      return (0, Kr.s)(Cr, br, tr, pr.d.get("clientEscMenuOptions").pixelScale)
    }
  },
  41218: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      i: () => sr
    });
    const pr = 2.2;

    function sr(rr) {
      let Lr = 0;
      return rr > 5 && (Lr = .12 * Math.min(rr - 5, 15), rr > 20 && (Lr += .01 * (rr - 20))), 1.4 + Lr
    }
  },
  41209: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      d: () => br,
      f: () => Kr,
      j: () => qr,
      n: () => kr,
      r: () => Rr,
      s: () => Sr,
      v: () => yr
    });
    var pr = tr(39277),
      sr = tr(39578);
    const Kr = 0,
      Cr = 1,
      br = 18;

    function kr(rr) {
      return !1 !== rr && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function Sr(rr, Lr) {
      return null !== rr && void 0 !== rr ? rr : Lr
    }

    function Rr(rr, Lr, tr) {
      return Lr && !tr ? Math.max(1, rr / br) : 1
    }
    const Nr = new WeakMap;

    function yr(rr, Lr, tr, sr) {
      const Kr = rr.vY.Gpr(tr),
        Cr = Kr.offset;
      Cr[0] = Cr[1] = Cr[2] = 0;
      const br = rr.vY.Gpr(Lr);
      if (sr || !br || !Kr.mesh.isEnabled() || !Kr.mesh.isVisible) return 1;
      const kr = rr.vY.A4(tr).Srr,
        Sr = rr.camera.Rrr(),
        Rr = rr.camera.jrr(),
        yr = Sr[0] - kr[0],
        qr = Sr[1] - kr[1],
        Br = Sr[2] - kr[2];
      if (-(Rr[0] * yr + Rr[1] * qr + Rr[2] * Br) <= 0 || Math.hypot(yr, qr, Br) < .1) return 1;
      const ar = rr.PN.rM().getFrameId();
      let er = Nr.get(br);
      if (er || (er = {
          frame: -1,
          minimum: new pr.ra,
          maximum: new pr.ra,
          valid: !1
        }, Nr.set(br, er)), er.frame !== ar)
        if (er.frame = ar, br.RKr) er.valid = rr.PN.YM.getObjectBounds(br.XM, er.minimum, er.maximum);
        else {
          er.minimum.ILr(1 / 0), er.maximum.ILr(-1 / 0), er.valid = !1;
          const rr = [br.mesh, ...br.mesh.getChildMeshes(!1)];
          for (const Lr of rr) {
            if (!("getTotalVertices" in Lr) || !Lr.isEnabled() || !Lr.isVisible || !Lr.getTotalVertices()) continue;
            Lr.computeWorldMatrix();
            const rr = Lr.YG().boundingBox;
            er.minimum.minimizeInPlace(rr.minimumWorld), er.maximum.maximizeInPlace(rr.maximumWorld), er.valid = !0
          }
        } if (!er.valid) return 1;
      const Zr = function(rr, Lr, tr, pr, sr) {
        const Kr = Lr[0] - rr[0],
          Cr = Lr[1] - rr[1],
          br = Lr[2] - rr[2],
          kr = Math.hypot(Kr, Cr, br),
          Sr = -(sr[0] * Kr + sr[1] * Cr + sr[2] * br);
        if (kr < .1 || Sr <= 0) return 0;
        const Rr = (Math.abs(sr[0]) * (pr.x - tr.x) + Math.abs(sr[1]) * (pr.y - tr.y) + Math.abs(sr[2]) * (pr.z - tr.z)) / 2,
          Nr = -(sr[0] * ((tr.x + pr.x) / 2 - rr[0]) + sr[1] * ((tr.y + pr.y) / 2 - rr[1]) + sr[2] * ((tr.z + pr.z) / 2 - rr[2]));
        return Math.max(0, Math.min((Nr + Rr + .01) / Sr, 2 * Rr / Sr, 1 - .1 / Sr))
      }(kr, Sr, er.minimum, er.maximum, rr.camera.jrr());
      for (let pr = 0; pr < 3; pr++) Cr[pr] = (Sr[pr] - kr[pr]) * Zr;
      return 1 - Zr
    }

    function qr(rr, Lr) {
      const {
        mesh: tr,
        offset: pr
      } = rr.vY.Gpr(Lr), Kr = rr.vY.A4(Lr).Srr, Cr = Kr[0] + pr[0], br = Kr[1] + pr[1], kr = Kr[2] + pr[2];
      (0, sr.s)(tr, Cr, br, kr)
    }
  },
  41143: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr
    });
    var pr = tr(39420),
      sr = tr(39542),
      Kr = tr(39532),
      Cr = tr(39439),
      br = tr(39423);

    function kr(rr) {
      return `\n\t\t\t\t${(0,br.w)(rr,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, br.z)(rr, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, br.z)(rr, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, br.p)(rr, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function Sr(rr, Lr) {
      let tr = (0, br.Bb)(rr, "skele" + (Lr - 1));
      for (let sr = Lr - 2; sr >= 0; sr--) tr = (0, br.rb)(rr, `boneIdx == ${sr}`, (0, br.Bb)(rr, `skele${sr}`), tr);
      const pr = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,br.z)(rr,"int","boneIdx",(0,br.wb)(rr,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,br.z)(rr,"vec3","bone",tr)}\n\t\t\t\t${(0,br.z)(rr,"vec2","pivot",(0,br.p)(rr,"vec2","0.0",`${(0,br.Jb)(rr,"position")}.z`))}\n\t\t\t\t${(0,br._)(rr)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${pr}));`:`positionUpdated.yz += ${pr};`}\n\t\t`
    }

    function Rr(rr) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,br.p)(rr,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Nr = {
        x: 0,
        y: 0,
        z: 0,
        aN(rr, Lr) {
          return this.x = rr[Lr], this.y = rr[Lr + 1], this.z = rr[Lr + 2], this
        }
      },
      yr = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (rr, Lr) => ({
          ...(0, pr.b)("CAPE"),
          BLOXD_CAPE_BONES: `${rr}`,
          BLOXD_CAPE_MAX_Y: (0, sr.tb)(Lr)
        }),
        getUniforms(rr) {
          return (0, Kr.b)(function(rr) {
            const Lr = [];
            for (let tr = 0; tr < rr; tr++) Lr.push({
              name: `skele${tr}`,
              type: "highp vec3"
            });
            return Lr
          }(this.skeleLen), "vertex", rr)
        },
        bind(rr) {
          for (let Lr = 0; Lr < this.skeleLen; Lr++) rr.updateVector3(`skele${Lr}`, Nr.aN(this.skele, 3 * Lr))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(rr, Lr) {
          return "vertex" !== rr ? null : {
            CUSTOM_VERTEX_DEFINITIONS: kr(Lr),
            CUSTOM_VERTEX_UPDATE_POSITION: Sr(Lr, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Rr(Lr)
          }
        }
      };
    (0, Cr.m)(yr)
  },
  41039: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr,
      i: () => Nr
    });
    var pr = tr(39420),
      sr = tr(39532),
      Kr = tr(39423),
      Cr = tr(39439);
    const br = "bloxdTextLodBias",
      kr = [{
        name: br,
        type: "float"
      }],
      Sr = "bloxdTextSample",
      Rr = {
        planes: -.5,
        boards: -.5
      },
      Nr = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, pr.b)("TEXT_SAMPLER"),
        getUniforms: rr => (0, sr.b)(kr, "fragment", rr),
        bind(rr) {
          rr.updateFloat(br, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(rr, Lr) {
          if ("fragment" !== rr) return null;
          const tr = (0, Kr.E)(Lr, `vec4 ${Sr}(sampler2D s, vec2 uv, float bias)`, `fn ${Sr}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            pr = (0, Kr.E)(Lr, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            sr = `${(0,Kr.S)(Lr,"vDiffuseUV")} + uvOffset`,
            Cr = (0, Kr.E)(Lr, `${Sr}(diffuseSampler, ${sr}, ${(0,Kr.Bb)(Lr,br)})`, `${Sr}(diffuseSampler, diffuseSamplerSampler, ${sr}, ${(0,Kr.Bb)(Lr,br)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${tr} {\n\t\t\t\t\t${(0,Kr.z)(Lr,"vec4","texel",pr)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Kr.p)(Lr,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Kr.p)(Lr,"vec3","0.0")}, ${(0,Kr.p)(Lr,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Kr.A)(Lr)]: `baseColor = ${Cr};`
          }
        }
      };
    (0, Cr.m)(Nr)
  },
  41093: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr,
      e: () => br,
      h: () => kr
    });
    var pr = tr(39572),
      sr = tr(39457);
    const Kr = new Set;
    let Cr = null;

    function br(rr) {
      Cr = rr
    }

    function kr(rr) {
      if (!Cr) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new Cr("sky", rr)
    }

    function Sr(rr, Lr, tr) {
      if (!(0, pr.f)(rr)) return void rr.material.forceCompilation(rr, Lr);
      const Cr = () => {
        if (rr.fn()) return void Kr.delete(rr);
        const pr = (0, sr.db)(rr.material);
        if (![null === pr || void 0 === pr ? void 0 : pr.diffuseTexture, null === pr || void 0 === pr ? void 0 : pr.opacityTexture, null === pr || void 0 === pr ? void 0 : pr.emissiveTexture, null === pr || void 0 === pr ? void 0 : pr.reflectionTexture].every((rr => !rr || tr.prepareTexture(rr)))) return Kr.add(rr), void setTimeout(Cr, 16);
        Kr.delete(rr), Lr()
      };
      Cr()
    }
  },
  41205: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Ar,
      g: () => LL,
      i: () => hr,
      j: () => qL,
      k: () => SL,
      l: () => kL,
      m: () => Mr,
      p: () => Ur,
      r: () => mr,
      u: () => CL,
      w: () => BL
    });
    var pr = tr(1317),
      sr = tr(1389),
      Kr = tr(375),
      Cr = tr(655),
      br = tr(2377),
      kr = tr(1563),
      Sr = tr(5598),
      Rr = tr(5618),
      Nr = tr(2600),
      yr = tr(39492),
      qr = tr(39483),
      Br = tr(40142),
      ar = tr(39751),
      er = tr(39620),
      Zr = tr(39399),
      vr = tr(41209),
      wr = tr(40172),
      xr = tr(41035),
      jr = tr(39447),
      gr = tr(39553),
      cr = tr(674),
      lr = tr(1399),
      fr = tr(2246),
      ur = tr(4715),
      Hr = tr(4712),
      Er = tr(2309),
      Yr = tr(26),
      Fr = tr(10244),
      ir = tr(5577),
      nr = tr(5603),
      Dr = tr(5607);

    function Tr(rr, Lr, tr, pr, sr, Kr, Cr, br) {
      for (const kr of [-1, 1])
        for (const Kr of [-1, 1]) Jr(rr, Lr, tr + br * kr, pr + br * Kr, sr, Cr);
      Jr(rr, Lr, tr, pr, sr, Kr)
    }

    function Jr(rr, Lr, tr, pr, sr, Kr) {
      rr.save(), rr.translate(tr, pr), rr.scale(sr, sr), rr.fillStyle = Kr, rr.fill(Lr), rr.restore()
    }
    var Wr = tr(38154),
      Pr = tr(38162);
    const or = Object.create(null),
      Or = Object.create(null),
      Ar = {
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
      dr = {
        text: rr => `bolder ${rr}px 'Jetbrains Mono'`
      },
      Ir = 41,
      Xr = Ar.DEFAULT_FONT_SIZE + Ar.VERTICAL_PADDING / 2;

    function Mr(rr, Lr) {
      return rr.flatMap((rr => {
        var tr;
        if ("object" === typeof rr && "chatTag" in rr) return [rr];
        if (Gr(rr)) return [rr];
        if ((0, Kr.ub)(rr)) return [{
          str: ""
        }];
        if ((0, Kr.tb)(rr)) {
          const tr = (0, Fr.c)(rr.action);
          if (tr) {
            var Cr;
            const pr = rr.style;
            return [{
              icon: (0, Fr.f)(tr),
              style: {
                fontSize: null !== (Cr = null === pr || void 0 === pr ? void 0 : pr.fontSize) && void 0 !== Cr ? Cr : `${Lr}px`,
                opacity: null === pr || void 0 === pr ? void 0 : pr.opacity
              }
            }]
          }
          const pr = (0, Er.t)(rr.action, Yr.d.get("isTouchScreen")),
            sr = (0, Er.q)(rr.action);
          null === pr && null === sr && console.warn(`No key binding found for action: ${rr.action}`), rr = {
            str: null !== pr && void 0 !== pr ? pr : (0, Er.m)(sr),
            style: rr.style
          }
        }
        let br;
        return br = "string" !== typeof rr && "str" in rr ? rr : {
            str: rr
          }, null !== (tr = br.style) && void 0 !== tr && tr.fontSize ? br.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : br.style ? br.style.fontSize = `${Lr}px` : br.style = {
            fontSize: `${Lr}px`
          },
          function(rr) {
            if ("object" !== typeof rr.str || !("translationKey" in rr.str)) return [rr];
            const Lr = sr.d.get().getCurrentLanguageCode(),
              tr = (0, pr.n)(rr.str.params, fr.e.shown),
              Kr = (0, pr.t)(Lr, rr.str.translationKey, tr);
            if (Kr.every((rr => "string" === typeof rr))) return [rr];
            return Kr.map((Lr => "string" === typeof Lr ? {
              str: Lr,
              style: rr.style
            } : {
              icon: Lr.icon,
              style: {
                fontSize: rr.style.fontSize,
                opacity: rr.style.opacity
              }
            }))
          }(br)
      }))
    }

    function hr(rr) {
      const Lr = Object.keys(rr).length;
      return {
        width: Ar.EFFECT_ICON_SIZE * Lr,
        height: Lr > 0 ? Ar.EFFECT_ICON_SIZE : 0
      }
    }

    function mr(rr) {
      return rr && void 0 !== rr.str
    }

    function Gr(rr) {
      return rr && "object" === typeof rr && "icon" in rr && !("mainRGB" in rr)
    }

    function Qr(rr) {
      return rr && "object" === typeof rr && "mainRGB" in rr
    }

    function Vr(rr) {
      var Lr, tr;
      const pr = null !== (Lr = mr(rr) ? null === (tr = rr.style) || void 0 === tr ? void 0 : tr.fontSize : void 0) && void 0 !== Lr ? Lr : `${Ar.DEFAULT_FONT_SIZE}px`;
      return dr.text(Number(pr.replace("px", "")))
    }

    function zr(rr) {
      var Lr;
      const tr = null !== (Lr = Object.hasOwn(Pr.e, rr) ? Pr.e[rr] : null) && void 0 !== Lr ? Lr : (0, kr.c)(rr, (0, kr.j)(rr));
      return tr || console.warn(`Unknown rank icon "${rr}" \u2014 not in the bundled Font Awesome subset.`), tr
    }

    function Ur(rr) {
      return Qr(rr) ? "" : rL(rr)
    }

    function rL(rr) {
      if (!mr(rr)) return "";
      if ("string" === typeof rr.str) return rr.str;
      if ("translationKey" in rr.str) {
        const Lr = sr.d.get().getCurrentLanguageCode(),
          tr = (0, pr.n)(rr.str.params, fr.e.shown);
        return (0, pr.v)(Lr, rr.str.translationKey, tr)
      }
      return "entityName" in rr.str ? (0, lr.e)(rr.str.entityName, fr.e.shown) : ""
    }

    function LL(rr, Lr) {
      if ((0, cr.R)(rr) || 0 === rr.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let tr = 0;
      for (const Cr of rr) {
        const rr = yL(Cr);
        tr = Math.max(tr, rr)
      }
      const pr = tr + Ar.VERTICAL_PADDING,
        sr = [];
      let Kr = 0;
      Kr += sL(void 0, rr[0]);
      for (let Cr = 0; Cr < rr.length; Cr++) {
        const tr = rr[Cr],
          pr = {
            x: Kr,
            width: 0
          };
        Kr += tL(tr, Lr), Kr += sL(tr, rr[Cr + 1]), pr.width = Kr - pr.x, sr.push(pr)
      }
      return {
        width: Kr,
        height: pr,
        sizeCache: sr
      }
    }

    function tL(rr, Lr) {
      if (Gr(rr)) return yL(rr);
      if (Qr(rr)) return rr.icon === Cr.t ? Xr * br.d : function(rr) {
        const Lr = zr(rr);
        if (!Lr) return Ir;
        const [tr, pr] = Lr.icon;
        return Ir * (tr / pr)
      }(rr.icon) + Ar.HORIZONTAL_PADDING;
      const tr = Vr(rr);
      return function(rr, Lr, tr) {
        return tr.font = Lr, tr.measureText(rr).width
      }(rL(rr), tr, Lr)
    }

    function pL(rr) {
      return mr(rr) || Gr(rr)
    }

    function sL(rr, Lr) {
      const tr = pL(rr),
        pr = pL(Lr);
      return void 0 === rr && !pr || !tr && void 0 === Lr ? 0 : tr !== pr ? .5 * Ar.HORIZONTAL_PADDING : 0
    }
    let KL;

    function CL() {
      return KL ??= document.createElement("canvas").getContext("2d"), KL
    }
    const bL = () => 0;

    function kL(rr, Lr, tr, pr, sr) {
      let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bL;
      Lr += sL(void 0, rr[0]);
      for (let Cr = 0; Cr < rr.length; Cr++) {
        const br = rr[Cr],
          kr = SL(br, Lr, tr, pr, sr, void 0, Kr);
        Lr += 0 === kr ? 0 : kr + sL(br, rr[Cr + 1])
      }
    }

    function SL(rr, Lr, tr, pr, sr, kr) {
      var qr;
      let Br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bL;
      if (Gr(rr)) {
        const pr = yL(rr);
        return function(rr, Lr, tr, pr, sr) {
          var Cr;
          let br = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bL;
          const kr = (0, yr.g)(sr);
          tr += Ar.VERTICAL_PADDING / 2;
          const qr = br(),
            Br = (0, Fr.m)(rr.icon),
            ar = (0, Wr.f)(rr.icon);
          if (ar) {
            var er;
            const sr = null !== (er = (0, Kr.Tb)(rr.style)) && void 0 !== er ? er : "white";
            return void
            function(rr, Lr, tr, pr, sr, Kr, Cr) {
              let {
                width: br,
                height: kr,
                path: Sr
              } = Lr;
              const Rr = sr / Math.max(br, kr);
              Tr(rr, new Path2D(Sr), tr + (sr - br * Rr) / 2, pr + (sr - kr * Rr) / 2, Rr, Kr, "black", Cr)
            }(kr, ar, Lr, tr, pr, sr, Ar.TEXT_SHADOW_WIDTH)
          }
          const Zr = rr => {
            if (qr === br())
              if (kr.imageSmoothingEnabled = Br, Br && rr.width > rr.height) {
                const sr = pr * rr.height / rr.width;
                kr.drawImage(rr, Lr, tr + (pr - sr) / 2, pr, sr)
              } else kr.drawImage(rr, Lr, tr, pr, pr)
          };
          if (Or[rr.icon]) return void Zr(Or[rr.icon]);
          if (or[rr.icon]) {
            const Lr = or[rr.icon];
            if (Lr.complete) return void Zr(Lr)
          }
          const vr = (0, ir.j)(rr.icon, pr);
          if (vr) return void Zr(vr);
          const wr = function(rr) {
              const Lr = (0, Fr.i)(rr);
              if (null !== Lr) return {
                url: Lr,
                type: "padGlyph"
              };
              if (Sr.e.includes(rr)) return {
                url: Hr.c.getTexture(rr, ur.j.ICON).url,
                type: "ingameIcon"
              };
              {
                var tr;
                const Lr = null === (tr = Nr.k.itemsClient[rr]) || void 0 === tr ? void 0 : tr.type;
                return NL.includes(Lr) ? (console.error(new Error(`Invalid icon type ${Lr} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, nr.b)(Lr) ? {
                  url: "",
                  type: Lr
                } : "GrayscaleArmour" === Lr || Rr.e[rr] ? {
                  url: (0, Dr.c)(rr),
                  type: Lr,
                  tint: (0, Rr.g)(rr)
                } : {
                  url: (0, Dr.c)(rr),
                  type: Lr
                }
              }
            }(rr.icon),
            jr = wr.tint;
          let gr = wr.url;
          if ((0, nr.b)(null === (Cr = Nr.k.itemsClient[rr.icon]) || void 0 === Cr ? void 0 : Cr.type)) {
            const Lr = rr.icon;
            if (!Nr.k.itemsClient[Lr].itemTexture) return void(0, ir.f)(Lr, pr).then((rr => {
              Zr(rr), (0, xr.f)(sr)
            }), (() => {}));
            gr = (0, Dr.c)(Lr)
          }
          if (!gr) return;
          const cr = new Image;
          Br && (cr.crossOrigin = "anonymous");
          if (cr.src = gr, jr) return void(cr.onload = () => {
            const Lr = function(rr, Lr) {
              let [tr, pr, sr] = Lr;
              const Kr = document.createElement("canvas");
              Kr.width = rr.naturalWidth, Kr.height = rr.naturalHeight;
              const Cr = Kr.getContext("2d", {
                willReadFrequently: !0
              });
              return Cr.drawImage(rr, 0, 0), Cr.globalCompositeOperation = "multiply", Cr.fillStyle = `rgb(${tr}, ${pr}, ${sr})`, Cr.fillRect(0, 0, Kr.width, Kr.height), Cr.globalCompositeOperation = "destination-in", Cr.drawImage(rr, 0, 0), Kr
            }(cr, jr);
            Or[rr.icon] = Lr, Zr(Lr), (0, xr.f)(sr)
          });
          or[rr.icon] = cr, cr.onload = () => {
            Zr(cr), (0, xr.f)(sr)
          }
        }(rr, Lr, tr, pr, sr, Br), pr
      }
      const ar = (0, yr.g)(sr);
      if (Qr(rr)) {
        const sr = null !== kr && void 0 !== kr ? kr : tL(rr, ar);
        return function(rr, Lr, tr, pr, sr, Kr) {
          var kr, Sr;
          if (rr.icon === Cr.t) return void(0, br.g)(Kr, Lr, tr + (sr - Xr) / 2, Xr);
          Kr.fillStyle = rr.mainRGB, Kr.fillRect(Lr, tr, pr, sr);
          const Rr = zr(rr.icon);
          if (!Rr) return;
          const Nr = (null === (kr = rr.nameTag) || void 0 === kr ? void 0 : kr.iconRGB) || "white",
            yr = (null === (Sr = rr.nameTag) || void 0 === Sr ? void 0 : Sr.iconShadowRGB) || "black",
            [qr, Br, , , ar] = Rr.icon,
            er = "string" === typeof ar ? ar : ar.join(" "),
            Zr = Ir / Br,
            vr = Lr + (pr - qr * Zr) / 2,
            wr = tr + (sr - Ir) / 2,
            xr = Kr;
          Tr(xr, new Path2D(er), vr, wr, Zr, Nr, yr, Ar.TEXT_SHADOW_WIDTH)
        }(rr, Lr, tr, sr, pr, ar), sr
      }
      const er = rL(rr);
      if (0 === er.length) return 0;
      const Zr = Vr(rr);
      ar.font = Zr;
      const vr = null !== kr && void 0 !== kr ? kr : tL(rr, ar),
        wr = mr(rr) && null !== (qr = (0, Kr.Tb)(rr.style)) && void 0 !== qr ? qr : "white";
      let jr = tr + pr;
      return jr -= Ar.VERTICAL_PADDING, jr += mr(rr) ? 5 : 0,
        function(rr, Lr, tr, pr, sr, Kr, Cr) {
          let br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Ar.TEXT_SHADOW_WIDTH;
          for (const kr of [-1, 1])
            for (const sr of [-1, 1]) RL(Cr, rr, Lr + br * kr, tr + br * sr, pr, Kr);
          RL(Cr, rr, Lr, tr, pr, sr)
        }(er, Lr, jr, Zr, wr, "black", ar), vr
    }

    function RL(rr, Lr, tr, pr, sr, Kr) {
      rr.font = sr, rr.fillStyle = Kr, rr.fillText(Lr, tr, pr)
    }
    const NL = ["Gun"];

    function yL(rr) {
      if (mr(rr) || Gr(rr)) {
        var Lr, tr;
        const pr = null !== (Lr = null === (tr = rr.style) || void 0 === tr ? void 0 : tr.fontSize) && void 0 !== Lr ? Lr : `${Ar.DEFAULT_FONT_SIZE}px`;
        return Number(pr.replace("px", "")) || Ar.DEFAULT_FONT_SIZE
      }
      return Ar.DEFAULT_FONT_SIZE
    }

    function qL(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Cr = rr.PN.rM(),
        br = (0, xr.d)(rr, `${tr}Tex`, pr, sr, {
          mipped: qr.h.nearestLinearMipLinear,
          unmipped: qr.h.nearestLinearMipNearest
        }),
        kr = (0, Br.q)(rr.PN, tr, (0, ar.e)({
          width: 1,
          height: 1
        }));
      kr.metadata = new rr.PN.qe, kr.metadata[er.C] = !0, kr.billboardMode = Zr.d.BILLBOARDMODE_ALL, kr.renderingGroupId = vr.c;
      const Sr = rr.vY.add([0, 0, 0], 1, 1, kr, [0, 0, 0]);
      let Rr;
      rr.vY.Qm(Sr, rr.vY.names.aY, {
        nB: Lr
      });
      const {
        mirror: Nr
      } = (0, jr.c)({
        name: `${tr}Mat`,
        Se: Cr,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, xr.e)(br)
        },
        features: Lr => {
          (0, xr.b)(Lr, "planes"), Rr = (0, gr.c)(Lr, rr.PN, Kr ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return kr.material = Nr, Kr ? rr.vY.Gpr(Sr).mSr = !1 : (0, wr.h)(kr), kr.pM.add((() => {
        Nr.dispose(!1, !0)
      })), {
        planeEId: Sr,
        plane: kr,
        texture: br,
        lightState: Rr
      }
    }

    function BL(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sr = (0, vr.n)(Lr, tr, pr);
      return rr.renderingGroupId = sr ? vr.c : vr.f, sr
    }
  },
  41035: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr,
      d: () => Cr,
      e: () => kr,
      f: () => br
    });
    var pr = tr(39492),
      sr = tr(39457),
      Kr = tr(41039);

    function Cr(rr, Lr, tr, sr, Kr) {
      const Cr = function(rr) {
          return !rr.PN.engine.needPOTTextures
        }(rr),
        br = Cr ? Kr.mipped : Kr.unmipped;
      return (0, pr.j)(rr.PN.rM(), Lr, {
        width: tr,
        height: sr,
        mipmaps: Cr,
        samplingMode: br,
        hasAlpha: !0
      })
    }

    function br(rr) {
      (0, pr.M)(rr, !0, !rr.sampler.noMipmap)
    }

    function kr(rr) {
      return {
        diffuseTexture: rr,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: sr.t.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: sr.d.premultiplied,
        forceDepthWrite: !0
      }
    }

    function Sr(rr, Lr) {
      rr.diffuseTexture.sampler.noMipmap || (0, sr.x)(rr, Kr.i, {
        lodBias: Kr.e[Lr]
      })
    }
  },
  41099: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return "object" === typeof rr && null !== rr ? Object.assign(rr, {
        startStep: Lr
      }) : rr
    }

    function sr(rr) {
      return "object" === typeof rr && null !== rr && "startStep" in rr ? rr.startStep : null
    }
    tr.d(Lr, {
      b: () => sr,
      f: () => pr
    })
  },
  41146: (rr, Lr, tr) => {
    var pr = {
      "./cape_cow_cream.png": 29525,
      "./cape_cow_normal.png": 29534,
      "./cape_creator_level1.png": 29537,
      "./cape_creator_level2.png": 29545,
      "./cape_creator_level3.png": 29548,
      "./cape_none.png": 29557,
      "./cape_pig.png": 29565,
      "./cape_sheep.png": 29574,
      "./cape_super.png": 29577,
      "./cape_super_inverted.png": 29583,
      "./cape_youtuber.png": 29590
    };

    function sr(rr) {
      var Lr = Kr(rr);
      return tr(Lr)
    }

    function Kr(rr) {
      if (!tr.o(pr, rr)) {
        var Lr = new Error("Cannot find module '" + rr + "'");
        throw Lr.code = "MODULE_NOT_FOUND", Lr
      }
      return pr[rr]
    }
    sr.keys = function() {
      return Object.keys(pr)
    }, sr.resolve = Kr, rr.exports = sr, sr.id = 41146
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);