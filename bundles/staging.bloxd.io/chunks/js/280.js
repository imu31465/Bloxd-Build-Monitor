export const id = 280;
export const ids = [280];
export const modules = {
  40772: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return void 0 === JJ ? void 0 : [JJ[0], JJ[1], JJ[2]]
    }

    function sJ(JJ) {
      const ZJ = JJ.particles;
      return {
        opts: {
          texture: ZJ.texture,
          tS: ZJ.tS,
          minLifeTime: ZJ.minLifeTime,
          maxLifeTime: ZJ.maxLifeTime,
          minSize: ZJ.minSize,
          maxSize: ZJ.maxSize,
          minEmitPower: ZJ.minEmitPower,
          maxEmitPower: ZJ.maxEmitPower,
          emitRate: ZJ.emitRate,
          gravity: eJ(ZJ.gravity),
          dir1: eJ(ZJ.dir1),
          dir2: eJ(ZJ.dir2),
          colorGradients: ZJ.colorGradients,
          blendMode: ZJ.blendMode
        },
        half: [ZJ.width / 2, ZJ.height / 2, ZJ.depth / 2]
      }
    }
    cJ.d(ZJ, {
      c: () => sJ
    })
  },
  40730: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => FJ,
      i: () => xJ,
      l: () => WJ
    });
    var eJ = cJ(202);
    const sJ = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      nJ = "PetRoot";
    let WJ = JSON.parse('{"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      PJ = sJ;
    new Map, new Map;

    function xJ(JJ) {
      var ZJ;
      return null !== (ZJ = (0, eJ.b)(WJ, JJ)) && void 0 !== ZJ ? ZJ : null
    }

    function FJ(JJ) {
      var ZJ;
      return null !== (ZJ = (0, eJ.b)(PJ, JJ)) && void 0 !== ZJ ? ZJ : null
    }
  },
  40777: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      e: () => sJ,
      h: () => nJ
    });
    class eJ {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.Kg = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(JJ) {
        var ZJ;
        const {
          feet: cJ,
          heading: eJ,
          tuning: WJ
        } = JJ, PJ = Math.min(Math.max(JJ.dt, 0), .1), {
          pose: xJ,
          Kg: FJ,
          target: iJ
        } = this;
        if (this.started && PJ > 0) {
          const JJ = Math.hypot(cJ[0] - this.lastFeet[0], cJ[1] - this.lastFeet[1], cJ[2] - this.lastFeet[2]);
          this.speed += (JJ / PJ - this.speed) * Math.min(PJ / .15, 1)
        }
        this.lastFeet[0] = cJ[0], this.lastFeet[1] = cJ[1], this.lastFeet[2] = cJ[2], this.stillS = this.speed > .3 ? 0 : this.stillS + PJ;
        const hJ = this.stillS >= .6 ? "perched" : "flying";
        "flying" === hJ && "perched" === xJ.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += PJ, xJ.mode = hJ;
        const SJ = Math.sin(eJ),
          RJ = Math.cos(eJ);
        "perched" === hJ ? (nJ(iJ, cJ, WJ.perchOffset, SJ, RJ), iJ[1] += JJ.headTopY - cJ[1]) : (nJ(iJ, cJ, WJ.followOffset, SJ, RJ), iJ[1] += sJ(WJ, JJ.timeS));
        const {
          pos: CJ
        } = xJ, tJ = Math.hypot(iJ[0] - CJ[0], iJ[1] - CJ[1], iJ[2] - CJ[2]);
        if (!this.started || tJ > 8 || "perched" === hJ && (this.perchLocked || tJ < .05)) this.perchLocked = this.started && "perched" === hJ, CJ[0] = iJ[0], CJ[1] = iJ[1], CJ[2] = iJ[2], FJ[0] = FJ[1] = FJ[2] = 0;
        else {
          const JJ = WJ.followStiffness;
          for (let ZJ = 0; ZJ < 3; ZJ++) FJ[ZJ] += (JJ * JJ * (iJ[ZJ] - CJ[ZJ]) - 2 * JJ * FJ[ZJ]) * PJ, CJ[ZJ] += FJ[ZJ] * PJ
        }
        const gJ = eJ + WJ.yawOffset;
        var pJ;
        return this.started ? xJ.yaw += ((pJ = gJ - xJ.yaw) - 2 * Math.PI * Math.round(pJ / (2 * Math.PI))) * Math.min(8 * PJ, 1) : xJ.yaw = gJ, this.started = !0, xJ.seated = "perched" === hJ && this.perchLocked, xJ.clip = null === (ZJ = WJ.clips) || void 0 === ZJ ? void 0 : ZJ[this.Sc(hJ)], xJ
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      Sc(JJ) {
        return "perched" === JJ ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function sJ(JJ, ZJ) {
      return JJ.bobAmplitude * Math.sin(2 * Math.PI * JJ.bobHz * ZJ)
    }

    function nJ(JJ, ZJ, cJ, eJ, sJ) {
      const [nJ, WJ, PJ] = cJ;
      JJ[0] = ZJ[0] + nJ * sJ + PJ * eJ, JJ[1] = ZJ[1] + WJ, JJ[2] = ZJ[2] - nJ * eJ + PJ * sJ
    }
  },
  40738: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(38576),
      sJ = cJ(39370);

    function nJ(JJ, ZJ) {
      var cJ;
      JJ.blendMode = ZJ.blendMode, JJ.minLifeTime = ZJ.minLifeTime, JJ.maxLifeTime = ZJ.maxLifeTime, JJ.minSize = ZJ.minSize, JJ.maxSize = ZJ.maxSize, JJ.minEmitPower = ZJ.minEmitPower, JJ.maxEmitPower = ZJ.maxEmitPower;
      const nJ = null !== (cJ = ZJ.gravity) && void 0 !== cJ ? cJ : [0, 0, 0];
      JJ.gravity = new eJ.Jt(nJ[0], nJ[1], nJ[2]);
      for (const eJ of ZJ.colorGradients) JJ.addColorGradient(eJ.timeFraction, (0, sJ.k)(eJ.minColor), eJ.maxColor ? (0, sJ.k)(eJ.maxColor) : void 0)
    }
  },
  40319: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => IJ,
      c: () => AJ,
      d: () => LJ,
      e: () => EJ,
      i: () => HJ,
      k: () => jJ
    });
    var eJ = cJ(365),
      sJ = cJ(40338),
      nJ = cJ(3962),
      WJ = cJ(3971),
      PJ = cJ(40324),
      xJ = cJ(40333),
      FJ = cJ(16),
      iJ = cJ(90),
      hJ = cJ(4084),
      SJ = cJ(80),
      RJ = cJ(110),
      CJ = cJ(31),
      tJ = cJ(336),
      gJ = cJ(4897),
      pJ = cJ(101);
    const qJ = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function jJ(JJ) {
      var ZJ;
      const cJ = null !== (ZJ = iJ.currentUrl.getSearchParam(JJ)) && void 0 !== ZJ ? ZJ : CJ.k.getItem(JJ);
      return null === cJ || void 0 === cJ || "" === cJ ? null : "0" !== cJ && "false" !== cJ && !1 !== cJ && 0 !== cJ
    }
    async function IJ(JJ, ZJ) {
      (0, nJ.B)(null);
      const cJ = (0, WJ.l)((0, WJ.k)(ZJ.useWebGpu, !0));
      (0, SJ.setWebGpuRequested)("lite" === cJ.requested && (0, SJ.getWebGpuSupported)());
      const PJ = (0, WJ.e)(cJ.source);
      null !== PJ && console.info(`Renderer: ${cJ.requested} from ${PJ}`), null !== cJ.fallbackReason && console.warn(`Renderer: ${cJ.fallbackReason}`);
      let iJ = cJ.fallbackReason;
      if ("webgl2" !== cJ.choice) {
        const PJ = await async function(JJ, ZJ, cJ, WJ) {
          const PJ = await (0, SJ.probeWebGpuAdapter)();
          if ("usable" !== PJ) return (0, SJ.setWebGpuFallbackReason)(PJ), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (cJ && !0 !== CJ.k.getItem(eJ.nc)) {
            if (!0 === CJ.k.getItem(pJ.J)) return (0, SJ.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), pJ.b;
            if (await (0, tJ.p)(), (0, tJ.i)()) return (0, SJ.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), tJ.e
          }
          let iJ = "load_failed";
          try {
            const {
              create: cJ
            } = await (0, nJ.p)(WJ).load();
            iJ = "start_failed";
            const eJ = FJ.d.antiAliasingOnWebGpuAdapter((0, RJ.k)()),
              sJ = (0, xJ.e)(JJ),
              PJ = (0, xJ.d)(sJ, {
                size: JJ => (0, hJ.i)(sJ, JJ)
              });
            return await cJ(JJ, {
              ocJ: eJ,
              sceneDepth: ZJ.sceneDepth,
              sunShadow: ZJ.sunShadow,
              bufferSize: PJ
            })
          } catch (gJ) {
            const JJ = (0, sJ.d)(gJ);
            (0, SJ.setWebGpuFallbackReason)(JJ ? qJ[JJ] : iJ);
            const ZJ = null === gJ || void 0 === gJ ? void 0 : gJ.fallbackReason;
            return "string" === typeof ZJ ? (console.warn(`Lite could not start, falling back to WebGL: ${String(gJ)}`), ZJ) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", gJ), "it failed to start (see the console)")
          }
        }(JJ, ZJ, "setting" === cJ.source, cJ.choice);
        if ("lite" === cJ.choice && CJ.k.setItem(pJ.q, "string" === typeof PJ), "string" !== typeof PJ) return FJ.d.followGameGpu((0, RJ.k)()), (0, SJ.setWebGpuFallbackReason)("none"), (0, WJ.p)(cJ), (0, nJ.B)(PJ), {
          lite: PJ
        };
        iJ = (0, WJ.d)(cJ.choice, [PJ]), JJ.replaceWith(JJ.cloneNode(!1))
      } else "lite" === cJ.requested ? (0, SJ.setWebGpuFallbackReason)("load_failed") : "default" === cJ.source && ZJ.webGpuDefaultOffReason ? (0, SJ.setWebGpuFallbackReason)(ZJ.webGpuDefaultOffReason) : (0, SJ.setWebGpuFallbackReason)("not_requested");
      return (0, WJ.p)({
        ...cJ,
        choice: "webgl2",
        fallbackReason: iJ
      }), FJ.d.followGameGpu(null), {
        lite: null
      }
    }

    function wJ() {
      return Promise.all([cJ.e(290), cJ.e(291), cJ.e(288), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(300), cJ.e(312), cJ.e(299), cJ.e(293), cJ.e(294), cJ.e(278), cJ.e(0)]).then((() => cJ(54126)))
    }
    async function LJ() {
      return (await wJ()).createSceneParticleSystem
    }
    async function AJ() {
      Promise.all([cJ.e(290), cJ.e(622)]).then((() => cJ(54216))).then((JJ => {
        JJ.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [JJ, ZJ] = await Promise.all([wJ(), Promise.all([cJ.e(290), cJ.e(291), cJ.e(288), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(300), cJ.e(312), cJ.e(299), cJ.e(293), cJ.e(294), cJ.e(278), cJ.e(0)]).then((() => cJ(54221))), Promise.all([cJ.e(290), cJ.e(291), cJ.e(288), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(300), cJ.e(312), cJ.e(299), cJ.e(293), cJ.e(294), cJ.e(278), cJ.e(0)]).then((() => cJ(43089)))]);
      return (0, PJ.f)(ZJ.SkyMaterial), JJ.default
    }

    function bJ(JJ) {
      return "lite" === (0, WJ.l)((0, WJ.k)(JJ, !1)).choice && (0, SJ.getWebGpuSupported)() && !CJ.k.getItem(pJ.q)
    }

    function EJ(JJ) {
      bJ(JJ) || AJ().catch((JJ => {
        console.warn("Failed to prefetch noa's Babylon backend.", JJ)
      }))
    }

    function HJ(JJ) {
      (0, gJ.g)((() => {
        bJ(JJ) ? (0, nJ.l)().load().catch((JJ => {
          console.warn("Failed to prefetch the Lite renderer.", JJ)
        })) : EJ(JJ)
      }))
    }
  },
  40333: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ,
      e: () => WJ
    });
    var eJ = cJ(16),
      sJ = cJ(35413),
      nJ = cJ(4084);

    function WJ(JJ) {
      var ZJ;
      return null !== (ZJ = JJ.parentElement) && void 0 !== ZJ ? ZJ : JJ
    }

    function PJ(JJ, ZJ) {
      if (JJ.clientWidth <= 0 || JJ.clientHeight <= 0 || sJ.c.isHeld()) return null;
      const cJ = (0, nJ.m)(),
        [WJ, PJ] = ZJ.size(cJ);
      return (0, nJ.u)(WJ, PJ, cJ, eJ.d.get("clientEscMenuOptions").pixelScale)
    }
  },
  40462: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      d: () => sJ
    });
    const eJ = 2.2;

    function sJ(JJ) {
      let ZJ = 0;
      return JJ > 5 && (ZJ = .12 * Math.min(JJ - 5, 15), JJ > 20 && (ZJ += .01 * (JJ - 20))), 1.4 + ZJ
    }
  },
  40454: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => PJ,
      h: () => nJ,
      l: () => RJ,
      p: () => xJ,
      q: () => iJ,
      s: () => FJ,
      v: () => SJ
    });
    var eJ = cJ(38576),
      sJ = cJ(38865);
    const nJ = 0,
      WJ = 1,
      PJ = 18;

    function xJ(JJ) {
      return !1 !== JJ && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function FJ(JJ, ZJ) {
      return null !== JJ && void 0 !== JJ ? JJ : ZJ
    }

    function iJ(JJ, ZJ, cJ) {
      return ZJ && !cJ ? Math.max(1, JJ / PJ) : 1
    }
    const hJ = new WeakMap;

    function SJ(JJ, ZJ, cJ, sJ) {
      const nJ = JJ.aE.UZJ(cJ),
        WJ = nJ.offset;
      WJ[0] = WJ[1] = WJ[2] = 0;
      const PJ = JJ.aE.UZJ(ZJ);
      if (sJ || !PJ || !nJ.mesh.isEnabled() || !nJ.mesh.isVisible) return 1;
      const xJ = JJ.aE.WU(cJ).jT,
        FJ = JJ.camera.wT(),
        iJ = JJ.camera.o5(),
        SJ = FJ[0] - xJ[0],
        RJ = FJ[1] - xJ[1],
        CJ = FJ[2] - xJ[2];
      if (-(iJ[0] * SJ + iJ[1] * RJ + iJ[2] * CJ) <= 0 || Math.hypot(SJ, RJ, CJ) < .1) return 1;
      const tJ = JJ.Dh.rM().getFrameId();
      let gJ = hJ.get(PJ);
      if (gJ || (gJ = {
          frame: -1,
          minimum: new eJ.Jt,
          maximum: new eJ.Jt,
          valid: !1
        }, hJ.set(PJ, gJ)), gJ.frame !== tJ)
        if (gJ.frame = tJ, PJ.FeJ) gJ.valid = JJ.Dh.ZY.getObjectBounds(PJ.FY, gJ.minimum, gJ.maximum);
        else {
          gJ.minimum.eJJ(1 / 0), gJ.maximum.eJJ(-1 / 0), gJ.valid = !1;
          const JJ = [PJ.mesh, ...PJ.mesh.getChildMeshes(!1)];
          for (const ZJ of JJ) {
            if (!("getTotalVertices" in ZJ) || !ZJ.isEnabled() || !ZJ.isVisible || !ZJ.getTotalVertices()) continue;
            ZJ.computeWorldMatrix();
            const JJ = ZJ.TY().boundingBox;
            gJ.minimum.minimizeInPlace(JJ.minimumWorld), gJ.maximum.maximizeInPlace(JJ.maximumWorld), gJ.valid = !0
          }
        } if (!gJ.valid) return 1;
      const pJ = function(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = ZJ[0] - JJ[0],
          WJ = ZJ[1] - JJ[1],
          PJ = ZJ[2] - JJ[2],
          xJ = Math.hypot(nJ, WJ, PJ),
          FJ = -(sJ[0] * nJ + sJ[1] * WJ + sJ[2] * PJ);
        if (xJ < .1 || FJ <= 0) return 0;
        const iJ = (Math.abs(sJ[0]) * (eJ.x - cJ.x) + Math.abs(sJ[1]) * (eJ.y - cJ.y) + Math.abs(sJ[2]) * (eJ.z - cJ.z)) / 2,
          hJ = -(sJ[0] * ((cJ.x + eJ.x) / 2 - JJ[0]) + sJ[1] * ((cJ.y + eJ.y) / 2 - JJ[1]) + sJ[2] * ((cJ.z + eJ.z) / 2 - JJ[2]));
        return Math.max(0, Math.min((hJ + iJ + .01) / FJ, 2 * iJ / FJ, 1 - .1 / FJ))
      }(xJ, FJ, gJ.minimum, gJ.maximum, JJ.camera.o5());
      for (let eJ = 0; eJ < 3; eJ++) WJ[eJ] = (FJ[eJ] - xJ[eJ]) * pJ;
      return 1 - pJ
    }

    function RJ(JJ, ZJ) {
      const {
        mesh: cJ,
        offset: eJ
      } = JJ.aE.UZJ(ZJ), nJ = JJ.aE.WU(ZJ).jT, WJ = nJ[0] + eJ[0], PJ = nJ[1] + eJ[1], xJ = nJ[2] + eJ[2];
      (0, sJ.o)(cJ, WJ, PJ, xJ)
    }
  },
  40324: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      f: () => PJ,
      h: () => xJ
    });
    var eJ = cJ(38857),
      sJ = cJ(38741);
    const nJ = new Set;
    let WJ = null;

    function PJ(JJ) {
      WJ = JJ
    }

    function xJ(JJ) {
      if (!WJ) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new WJ("sky", JJ)
    }

    function FJ(JJ, ZJ, cJ) {
      if (!(0, eJ.d)(JJ)) return void JJ.material.forceCompilation(JJ, ZJ);
      const WJ = () => {
        if (JJ.uH()) return void nJ.delete(JJ);
        const eJ = (0, sJ._)(JJ.material);
        if (![null === eJ || void 0 === eJ ? void 0 : eJ.diffuseTexture, null === eJ || void 0 === eJ ? void 0 : eJ.opacityTexture, null === eJ || void 0 === eJ ? void 0 : eJ.emissiveTexture, null === eJ || void 0 === eJ ? void 0 : eJ.reflectionTexture].every((JJ => !JJ || cJ.prepareTexture(JJ)))) return nJ.add(JJ), void setTimeout(WJ, 16);
        nJ.delete(JJ), ZJ()
      };
      WJ()
    }
  },
  40449: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      B: () => hZ,
      b: () => KJ,
      d: () => YJ,
      f: () => UJ,
      g: () => NJ,
      i: () => iZ,
      k: () => nZ,
      n: () => sZ,
      p: () => lJ,
      t: () => fJ,
      v: () => yJ,
      x: () => cZ
    });
    var eJ = cJ(1201),
      sJ = cJ(1278),
      nJ = cJ(365),
      WJ = cJ(1414),
      PJ = cJ(5274),
      xJ = cJ(5298),
      FJ = cJ(2396),
      iJ = cJ(38766),
      hJ = cJ(38763),
      SJ = cJ(39405),
      RJ = cJ(39026),
      CJ = cJ(38904),
      tJ = cJ(38697),
      gJ = cJ(40454),
      pJ = cJ(39430),
      qJ = cJ(40258),
      jJ = cJ(38734),
      IJ = cJ(38831),
      wJ = cJ(640),
      LJ = cJ(1294),
      AJ = cJ(2092),
      bJ = cJ(2202),
      EJ = cJ(4473),
      HJ = cJ(4468),
      aJ = cJ(2149),
      vJ = cJ(16),
      zJ = cJ(10124),
      QJ = cJ(5244),
      VJ = cJ(5276),
      GJ = cJ(5283),
      kJ = cJ(37688);
    const dJ = Object.create(null),
      MJ = Object.create(null),
      YJ = {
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
      uJ = {
        text: JJ => `bolder ${JJ}px 'Jetbrains Mono'`
      },
      OJ = 41,
      KJ = {
        icon: bJ.c,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function lJ(JJ, ZJ) {
      return JJ.flatMap((JJ => {
        var cJ;
        if ("object" === typeof JJ && "chatTag" in JJ) return [JJ];
        if (DJ(JJ)) return [JJ];
        if ((0, nJ.xb)(JJ)) return [{
          str: ""
        }];
        if ((0, nJ.vb)(JJ)) {
          const cJ = (0, zJ.e)(JJ.action);
          if (cJ) {
            var WJ;
            const eJ = JJ.style;
            return [{
              icon: (0, zJ.h)(cJ),
              style: {
                fontSize: null !== (WJ = null === eJ || void 0 === eJ ? void 0 : eJ.fontSize) && void 0 !== WJ ? WJ : `${ZJ}px`,
                opacity: null === eJ || void 0 === eJ ? void 0 : eJ.opacity
              }
            }]
          }
          const eJ = (0, aJ.t)(JJ.action, vJ.d.get("isTouchScreen")),
            sJ = (0, aJ.q)(JJ.action);
          null === eJ && null === sJ && console.warn(`No key binding found for action: ${JJ.action}`), JJ = {
            str: null !== eJ && void 0 !== eJ ? eJ : (0, aJ.p)(sJ),
            style: JJ.style
          }
        }
        let PJ;
        return PJ = "string" !== typeof JJ && "str" in JJ ? JJ : {
            str: JJ
          }, null !== (cJ = PJ.style) && void 0 !== cJ && cJ.fontSize ? PJ.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : PJ.style ? PJ.style.fontSize = `${ZJ}px` : PJ.style = {
            fontSize: `${ZJ}px`
          },
          function(JJ) {
            if ("object" !== typeof JJ.str || !("translationKey" in JJ.str)) return [JJ];
            const ZJ = sJ.d.get().getCurrentLanguageCode(),
              cJ = (0, eJ.p)(JJ.str.params, AJ.d.shown),
              nJ = (0, eJ.r)(ZJ, JJ.str.translationKey, cJ);
            if (nJ.every((JJ => "string" === typeof JJ))) return [JJ];
            return nJ.map((ZJ => "string" === typeof ZJ ? {
              str: ZJ,
              style: JJ.style
            } : {
              icon: ZJ.icon,
              style: {
                fontSize: JJ.style.fontSize,
                opacity: JJ.style.opacity
              }
            }))
          }(PJ)
      }))
    }

    function NJ(JJ) {
      const ZJ = Object.keys(JJ).length;
      return {
        width: YJ.EFFECT_ICON_SIZE * ZJ,
        height: ZJ > 0 ? YJ.EFFECT_ICON_SIZE : 0
      }
    }

    function yJ(JJ) {
      return JJ && void 0 !== JJ.str
    }

    function DJ(JJ) {
      return JJ && "object" === typeof JJ && "icon" in JJ && !("mainRGB" in JJ)
    }

    function BJ(JJ) {
      return JJ && "object" === typeof JJ && "mainRGB" in JJ
    }

    function rJ(JJ) {
      var ZJ, cJ;
      const eJ = null !== (ZJ = yJ(JJ) ? null === (cJ = JJ.style) || void 0 === cJ ? void 0 : cJ.fontSize : void 0) && void 0 !== ZJ ? ZJ : `${YJ.DEFAULT_FONT_SIZE}px`;
      return uJ.text(Number(eJ.replace("px", "")))
    }

    function mJ(JJ) {
      var ZJ;
      const cJ = null !== (ZJ = Object.hasOwn(kJ.c, JJ) ? kJ.c[JJ] : null) && void 0 !== ZJ ? ZJ : (0, WJ.c)(JJ, (0, WJ.l)(JJ));
      return cJ || console.warn(`Unknown rank icon "${JJ}" \u2014 not in the bundled Font Awesome subset.`), cJ
    }

    function fJ(JJ) {
      return BJ(JJ) ? "" : XJ(JJ)
    }

    function XJ(JJ) {
      if (!yJ(JJ)) return "";
      if ("string" === typeof JJ.str) return JJ.str;
      if ("translationKey" in JJ.str) {
        const ZJ = sJ.d.get().getCurrentLanguageCode(),
          cJ = (0, eJ.p)(JJ.str.params, AJ.d.shown);
        return (0, eJ.t)(ZJ, JJ.str.translationKey, cJ)
      }
      return "entityName" in JJ.str ? (0, LJ.f)(JJ.str.entityName, AJ.d.shown) : ""
    }

    function UJ(JJ, ZJ) {
      if ((0, wJ.G)(JJ) || 0 === JJ.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let cJ = 0;
      for (const WJ of JJ) {
        const JJ = FZ(WJ);
        cJ = Math.max(cJ, JJ)
      }
      const eJ = cJ + YJ.VERTICAL_PADDING,
        sJ = [];
      let nJ = 0;
      nJ += JZ(void 0, JJ[0]);
      for (let WJ = 0; WJ < JJ.length; WJ++) {
        const cJ = JJ[WJ],
          eJ = {
            x: nJ,
            width: 0
          };
        nJ += TJ(cJ, ZJ), nJ += JZ(cJ, JJ[WJ + 1]), eJ.width = nJ - eJ.x, sJ.push(eJ)
      }
      return {
        width: nJ,
        height: eJ,
        sizeCache: sJ
      }
    }

    function TJ(JJ, ZJ) {
      if (DJ(JJ)) return FZ(JJ);
      if (BJ(JJ)) return function(JJ) {
        const ZJ = mJ(JJ);
        if (!ZJ) return OJ;
        const [cJ, eJ] = ZJ.icon;
        return OJ * (cJ / eJ)
      }(JJ.icon) + YJ.HORIZONTAL_PADDING;
      const cJ = rJ(JJ);
      return function(JJ, ZJ, cJ) {
        return cJ.font = ZJ, cJ.measureText(JJ).width
      }(XJ(JJ), cJ, ZJ)
    }

    function oJ(JJ) {
      return yJ(JJ) || DJ(JJ)
    }

    function JZ(JJ, ZJ) {
      const cJ = oJ(JJ),
        eJ = oJ(ZJ);
      return void 0 === JJ && !eJ || !cJ && void 0 === ZJ ? 0 : cJ !== eJ ? .5 * YJ.HORIZONTAL_PADDING : 0
    }
    let ZZ;

    function cZ() {
      return ZZ ??= document.createElement("canvas").getContext("2d"), ZZ
    }
    const eZ = () => 0;

    function sZ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : eZ;
      ZJ += JZ(void 0, JJ[0]);
      for (let WJ = 0; WJ < JJ.length; WJ++) {
        const PJ = JJ[WJ],
          xJ = nZ(PJ, ZJ, cJ, eJ, sJ, void 0, nJ);
        ZJ += 0 === xJ ? 0 : xJ + JZ(PJ, JJ[WJ + 1])
      }
    }

    function nZ(JJ, ZJ, cJ, eJ, sJ, WJ) {
      var hJ;
      let SJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : eZ;
      if (DJ(JJ)) {
        const eJ = FZ(JJ);
        return function(JJ, ZJ, cJ, eJ, sJ) {
          var nJ;
          let WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : eZ;
          const hJ = (0, iJ.i)(sJ);
          cJ += YJ.VERTICAL_PADDING / 2;
          const SJ = WJ(),
            RJ = (0, zJ.k)(JJ.icon),
            CJ = JJ => {
              if (SJ === WJ())
                if (hJ.imageSmoothingEnabled = RJ, RJ && JJ.width > JJ.height) {
                  const sJ = eJ * JJ.height / JJ.width;
                  hJ.drawImage(JJ, ZJ, cJ + (eJ - sJ) / 2, eJ, sJ)
                } else hJ.drawImage(JJ, ZJ, cJ, eJ, eJ)
            };
          if (MJ[JJ.icon]) return void CJ(MJ[JJ.icon]);
          if (dJ[JJ.icon]) {
            const ZJ = dJ[JJ.icon];
            if (ZJ.complete) return void CJ(ZJ)
          }
          const tJ = (0, QJ.g)(JJ.icon, eJ);
          if (tJ) return void CJ(tJ);
          const gJ = function(JJ) {
              const ZJ = (0, zJ.i)(JJ);
              if (null !== ZJ) return {
                url: ZJ,
                type: "padGlyph"
              };
              if (PJ.c.includes(JJ)) return {
                url: HJ.e.getTexture(JJ, EJ.l.ICON).url,
                type: "ingameIcon"
              };
              {
                var cJ;
                const ZJ = null === (cJ = FJ.g.itemsClient[JJ]) || void 0 === cJ ? void 0 : cJ.type;
                return xZ.includes(ZJ) ? (console.error(new Error(`Invalid icon type ${ZJ} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, VJ.c)(ZJ) ? {
                  url: "",
                  type: ZJ
                } : "GrayscaleArmour" === ZJ || xJ.c[JJ] ? {
                  url: (0, GJ.e)(JJ),
                  type: ZJ,
                  tint: (0, xJ.d)(JJ)
                } : {
                  url: (0, GJ.e)(JJ),
                  type: ZJ
                }
              }
            }(JJ.icon),
            pJ = gJ.tint;
          let jJ = gJ.url;
          if ((0, VJ.c)(null === (nJ = FJ.g.itemsClient[JJ.icon]) || void 0 === nJ ? void 0 : nJ.type)) {
            const ZJ = JJ.icon;
            if (!FJ.g.itemsClient[ZJ].itemTexture) return void(0, QJ.e)(ZJ, eJ).then((JJ => {
              CJ(JJ), (0, qJ.j)(sJ)
            }), (() => {}));
            jJ = (0, GJ.e)(ZJ)
          }
          if (!jJ) return;
          const IJ = new Image;
          RJ && (IJ.crossOrigin = "anonymous");
          if (IJ.src = jJ, pJ) return void(IJ.onload = () => {
            const ZJ = function(JJ, ZJ) {
              let [cJ, eJ, sJ] = ZJ;
              const nJ = document.createElement("canvas");
              nJ.width = JJ.naturalWidth, nJ.height = JJ.naturalHeight;
              const WJ = nJ.getContext("2d");
              return WJ.drawImage(JJ, 0, 0), WJ.globalCompositeOperation = "multiply", WJ.fillStyle = `rgb(${cJ}, ${eJ}, ${sJ})`, WJ.fillRect(0, 0, nJ.width, nJ.height), WJ.globalCompositeOperation = "destination-in", WJ.drawImage(JJ, 0, 0), nJ
            }(IJ, pJ);
            MJ[JJ.icon] = ZJ, CJ(ZJ), (0, qJ.j)(sJ)
          });
          dJ[JJ.icon] = IJ, IJ.onload = () => {
            CJ(IJ), (0, qJ.j)(sJ)
          }
        }(JJ, ZJ, cJ, eJ, sJ, SJ), eJ
      }
      const RJ = (0, iJ.i)(sJ);
      if (BJ(JJ)) {
        const sJ = null !== WJ && void 0 !== WJ ? WJ : TJ(JJ, RJ);
        return function(JJ, ZJ, cJ, eJ, sJ, nJ) {
          var WJ, PJ;
          nJ.fillStyle = JJ.mainRGB, nJ.fillRect(ZJ, cJ, eJ, sJ);
          const xJ = mJ(JJ.icon);
          if (!xJ) return;
          const FJ = (null === (WJ = JJ.nameTag) || void 0 === WJ ? void 0 : WJ.iconRGB) || "white",
            iJ = (null === (PJ = JJ.nameTag) || void 0 === PJ ? void 0 : PJ.iconShadowRGB) || "black",
            [hJ, SJ, , , RJ] = xJ.icon,
            CJ = "string" === typeof RJ ? RJ : RJ.join(" "),
            tJ = OJ / SJ,
            gJ = ZJ + (eJ - hJ * tJ) / 2,
            pJ = cJ + (sJ - OJ) / 2,
            qJ = new Path2D(CJ),
            jJ = nJ;
          for (const IJ of [-1, 1])
            for (const JJ of [-1, 1]) WZ(jJ, qJ, gJ + YJ.TEXT_SHADOW_WIDTH * IJ, pJ + YJ.TEXT_SHADOW_WIDTH * JJ, tJ, iJ);
          WZ(jJ, qJ, gJ, pJ, tJ, FJ)
        }(JJ, ZJ, cJ, sJ, eJ, RJ), sJ
      }
      const CJ = XJ(JJ);
      if (0 === CJ.length) return 0;
      const tJ = rJ(JJ);
      RJ.font = tJ;
      const gJ = null !== WJ && void 0 !== WJ ? WJ : TJ(JJ, RJ),
        pJ = yJ(JJ) && null !== (hJ = (0, nJ.$b)(JJ.style)) && void 0 !== hJ ? hJ : "white";
      let jJ = cJ + eJ;
      return jJ -= YJ.VERTICAL_PADDING, jJ += yJ(JJ) ? 5 : 0,
        function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
          let PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : YJ.TEXT_SHADOW_WIDTH;
          for (const xJ of [-1, 1])
            for (const sJ of [-1, 1]) PZ(WJ, JJ, ZJ + PJ * xJ, cJ + PJ * sJ, eJ, nJ);
          PZ(WJ, JJ, ZJ, cJ, eJ, sJ)
        }(CJ, ZJ, jJ, tJ, pJ, "black", RJ), gJ
    }

    function WZ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      JJ.save(), JJ.translate(cJ, eJ), JJ.scale(sJ, sJ), JJ.fillStyle = nJ, JJ.fill(ZJ), JJ.restore()
    }

    function PZ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      JJ.font = sJ, JJ.fillStyle = nJ, JJ.fillText(ZJ, cJ, eJ)
    }
    const xZ = ["Gun"];

    function FZ(JJ) {
      if (yJ(JJ) || DJ(JJ)) {
        var ZJ, cJ;
        const eJ = null !== (ZJ = null === (cJ = JJ.style) || void 0 === cJ ? void 0 : cJ.fontSize) && void 0 !== ZJ ? ZJ : `${YJ.DEFAULT_FONT_SIZE}px`;
        return Number(eJ.replace("px", "")) || YJ.DEFAULT_FONT_SIZE
      }
      return YJ.DEFAULT_FONT_SIZE
    }

    function iZ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const WJ = JJ.Dh.rM(),
        PJ = (0, qJ.e)(JJ, `${cJ}Tex`, eJ, sJ, {
          mipped: hJ.k.nearestLinearMipLinear,
          unmipped: hJ.k.nearestLinearMipNearest
        }),
        xJ = (0, SJ.m)(JJ.Dh, cJ, (0, RJ.j)({
          width: 1,
          height: 1
        }));
      xJ.metadata = new JJ.Dh.Cg, xJ.metadata[CJ.F] = !0, xJ.billboardMode = tJ.e.BILLBOARDMODE_ALL, xJ.renderingGroupId = gJ.c;
      const FJ = JJ.aE.add([0, 0, 0], 1, 1, xJ, [0, 0, 0]);
      let iJ;
      JJ.aE.aY(FJ, JJ.aE.names.pE, {
        kC: ZJ
      });
      const {
        mirror: wJ
      } = (0, jJ.b)({
        name: `${cJ}Mat`,
        hg: WJ,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, qJ.i)(PJ)
        },
        features: ZJ => {
          (0, qJ.c)(ZJ, "planes"), iJ = (0, IJ.b)(ZJ, JJ.Dh, nJ ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return xJ.material = wJ, nJ ? JJ.aE.UZJ(FJ).KPJ = !1 : (0, pJ.i)(xJ), xJ.XM.add((() => {
        wJ.dispose(!1, !0)
      })), {
        planeEId: FJ,
        plane: xJ,
        texture: PJ,
        lightState: iJ
      }
    }

    function hZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sJ = (0, gJ.p)(ZJ, cJ, eJ);
      return JJ.renderingGroupId = sJ ? gJ.c : gJ.h, sJ
    }
  },
  40258: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      e: () => WJ,
      i: () => xJ,
      j: () => PJ
    });
    var eJ = cJ(38766),
      sJ = cJ(38741),
      nJ = cJ(40265);

    function WJ(JJ, ZJ, cJ, sJ, nJ) {
      const WJ = function(JJ) {
          return !JJ.Dh.engine.needPOTTextures
        }(JJ),
        PJ = WJ ? nJ.mipped : nJ.unmipped;
      return (0, eJ.l)(JJ.Dh.rM(), ZJ, {
        width: cJ,
        height: sJ,
        mipmaps: WJ,
        samplingMode: PJ,
        hasAlpha: !0
      })
    }

    function PJ(JJ) {
      (0, eJ.O)(JJ, !0, !JJ.sampler.noMipmap)
    }

    function xJ(JJ) {
      return {
        diffuseTexture: JJ,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: sJ.n.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: sJ.b.premultiplied,
        forceDepthWrite: !0
      }
    }

    function FJ(JJ, ZJ) {
      JJ.diffuseTexture.sampler.noMipmap || (0, sJ.o)(JJ, nJ.e, {
        lodBias: nJ.b[ZJ]
      })
    }
  },
  40338: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return "object" === typeof JJ && null !== JJ ? Object.assign(JJ, {
        startStep: ZJ
      }) : JJ
    }

    function sJ(JJ) {
      return "object" === typeof JJ && null !== JJ && "startStep" in JJ ? JJ.startStep : null
    }
    cJ.d(ZJ, {
      d: () => sJ,
      g: () => eJ
    })
  },
  40393: (JJ, ZJ, cJ) => {
    var eJ = {
      "./cape_cow_cream.png": 29083,
      "./cape_cow_normal.png": 29087,
      "./cape_creator_level1.png": 29092,
      "./cape_creator_level2.png": 29094,
      "./cape_creator_level3.png": 29099,
      "./cape_none.png": 29101,
      "./cape_pig.png": 29107,
      "./cape_sheep.png": 29114,
      "./cape_super.png": 29120,
      "./cape_super_inverted.png": 29126,
      "./cape_youtuber.png": 29134
    };

    function sJ(JJ) {
      var ZJ = nJ(JJ);
      return cJ(ZJ)
    }

    function nJ(JJ) {
      if (!cJ.o(eJ, JJ)) {
        var ZJ = new Error("Cannot find module '" + JJ + "'");
        throw ZJ.code = "MODULE_NOT_FOUND", ZJ
      }
      return eJ[JJ]
    }
    sJ.keys = function() {
      return Object.keys(eJ)
    }, sJ.resolve = nJ, JJ.exports = sJ, sJ.id = 40393
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);