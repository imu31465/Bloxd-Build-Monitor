export const id = 280;
export const ids = [280];
export const modules = {
  40789: (XX, RX, CX) => {
    function fX(XX) {
      return void 0 === XX ? void 0 : [XX[0], XX[1], XX[2]]
    }

    function aX(XX) {
      const RX = XX.particles;
      return {
        opts: {
          texture: RX.texture,
          dh: RX.dh,
          minLifeTime: RX.minLifeTime,
          maxLifeTime: RX.maxLifeTime,
          minSize: RX.minSize,
          maxSize: RX.maxSize,
          minEmitPower: RX.minEmitPower,
          maxEmitPower: RX.maxEmitPower,
          emitRate: RX.emitRate,
          gravity: fX(RX.gravity),
          dir1: fX(RX.dir1),
          dir2: fX(RX.dir2),
          colorGradients: RX.colorGradients,
          blendMode: RX.blendMode
        },
        half: [RX.width / 2, RX.height / 2, RX.depth / 2]
      }
    }
    CX.d(RX, {
      e: () => aX
    })
  },
  40760: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => LX,
      g: () => iX,
      j: () => AX
    });
    var fX = CX(219);
    const aX = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      nX = "PetRoot";
    let AX = JSON.parse('{"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      oX = aX;
    new Map, new Map;

    function iX(XX) {
      var RX;
      return null !== (RX = (0, fX.d)(AX, XX)) && void 0 !== RX ? RX : null
    }

    function LX(XX) {
      var RX;
      return null !== (RX = (0, fX.d)(oX, XX)) && void 0 !== RX ? RX : null
    }
  },
  40795: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      e: () => aX,
      i: () => nX
    });
    class fX {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.Ue = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(XX) {
        var RX;
        const {
          feet: CX,
          heading: fX,
          tuning: AX
        } = XX, oX = Math.min(Math.max(XX.dt, 0), .1), {
          pose: iX,
          Ue: LX,
          target: cX
        } = this;
        if (this.started && oX > 0) {
          const XX = Math.hypot(CX[0] - this.lastFeet[0], CX[1] - this.lastFeet[1], CX[2] - this.lastFeet[2]);
          this.speed += (XX / oX - this.speed) * Math.min(oX / .15, 1)
        }
        this.lastFeet[0] = CX[0], this.lastFeet[1] = CX[1], this.lastFeet[2] = CX[2], this.stillS = this.speed > .3 ? 0 : this.stillS + oX;
        const dX = this.stillS >= .6 ? "perched" : "flying";
        "flying" === dX && "perched" === iX.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += oX, iX.mode = dX;
        const hX = Math.sin(fX),
          PX = Math.cos(fX);
        "perched" === dX ? (nX(cX, CX, AX.perchOffset, hX, PX), cX[1] += XX.headTopY - CX[1]) : (nX(cX, CX, AX.followOffset, hX, PX), cX[1] += aX(AX, XX.timeS));
        const {
          pos: GX
        } = iX, NX = Math.hypot(cX[0] - GX[0], cX[1] - GX[1], cX[2] - GX[2]);
        if (!this.started || NX > 8 || "perched" === dX && (this.perchLocked || NX < .05)) this.perchLocked = this.started && "perched" === dX, GX[0] = cX[0], GX[1] = cX[1], GX[2] = cX[2], LX[0] = LX[1] = LX[2] = 0;
        else {
          const XX = AX.followStiffness;
          for (let RX = 0; RX < 3; RX++) LX[RX] += (XX * XX * (cX[RX] - GX[RX]) - 2 * XX * LX[RX]) * oX, GX[RX] += LX[RX] * oX
        }
        const eX = fX + AX.yawOffset;
        var bX;
        return this.started ? iX.yaw += ((bX = eX - iX.yaw) - 2 * Math.PI * Math.round(bX / (2 * Math.PI))) * Math.min(8 * oX, 1) : iX.yaw = eX, this.started = !0, iX.seated = "perched" === dX && this.perchLocked, iX.clip = null === (RX = AX.clips) || void 0 === RX ? void 0 : RX[this.NC(dX)], iX
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      NC(XX) {
        return "perched" === XX ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function aX(XX, RX) {
      return XX.bobAmplitude * Math.sin(2 * Math.PI * XX.bobHz * RX)
    }

    function nX(XX, RX, CX, fX, aX) {
      const [nX, AX, oX] = CX;
      XX[0] = RX[0] + nX * aX + oX * fX, XX[1] = RX[1] + AX, XX[2] = RX[2] - nX * fX + oX * aX
    }
  },
  40763: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    var fX = CX(38542),
      aX = CX(39367);

    function nX(XX, RX) {
      var CX;
      XX.blendMode = RX.blendMode, XX.minLifeTime = RX.minLifeTime, XX.maxLifeTime = RX.maxLifeTime, XX.minSize = RX.minSize, XX.maxSize = RX.maxSize, XX.minEmitPower = RX.minEmitPower, XX.maxEmitPower = RX.maxEmitPower;
      const nX = null !== (CX = RX.gravity) && void 0 !== CX ? CX : [0, 0, 0];
      XX.gravity = new fX.tG(nX[0], nX[1], nX[2]);
      for (const fX of RX.colorGradients) XX.addColorGradient(fX.timeFraction, (0, aX.m)(fX.minColor), fX.maxColor ? (0, aX.m)(fX.maxColor) : void 0)
    }
  },
  40342: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => uX,
      c: () => zX,
      g: () => SX,
      k: () => ZX,
      l: () => JX,
      n: () => TX
    });
    var fX = CX(381),
      aX = CX(40362),
      nX = CX(3905),
      AX = CX(3913),
      oX = CX(40345),
      iX = CX(40353),
      LX = CX(23),
      cX = CX(115),
      dX = CX(4025),
      hX = CX(104),
      PX = CX(139),
      GX = CX(34),
      NX = CX(355),
      eX = CX(4814),
      bX = CX(127);
    const QX = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function TX(XX) {
      var RX;
      const CX = null !== (RX = cX.currentUrl.getSearchParam(XX)) && void 0 !== RX ? RX : GX.k.getItem(XX);
      return null === CX || void 0 === CX || "" === CX ? null : "0" !== CX && "false" !== CX && !1 !== CX && 0 !== CX
    }
    async function uX(XX, RX) {
      (0, nX.z)(null);
      const CX = (0, AX.m)((0, AX.j)(RX.useWebGpu, !0));
      (0, hX.setWebGpuRequested)("lite" === CX.requested && (0, hX.getWebGpuSupported)());
      const oX = (0, AX.e)(CX.source);
      null !== oX && console.info(`Renderer: ${CX.requested} from ${oX}`), null !== CX.fallbackReason && console.warn(`Renderer: ${CX.fallbackReason}`);
      let cX = CX.fallbackReason;
      if ("webgl2" !== CX.choice) {
        const oX = await async function(XX, RX, CX, AX) {
          const oX = await (0, hX.probeWebGpuAdapter)();
          if ("usable" !== oX) return (0, hX.setWebGpuFallbackReason)(oX), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (CX && !0 !== GX.k.getItem(fX.tc)) {
            if (!0 === GX.k.getItem(bX.H)) return (0, hX.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), bX.d;
            if (await (0, NX.j)(), (0, NX.f)()) return (0, hX.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), NX.b
          }
          let cX = "load_failed";
          try {
            const {
              create: CX
            } = await (0, nX.n)(AX).load();
            cX = "start_failed";
            const fX = LX.d.antiAliasingOnWebGpuAdapter((0, PX.n)()),
              aX = (0, iX.g)(XX),
              oX = (0, iX.c)(aX, {
                size: XX => (0, dX.k)(aX, XX)
              });
            return await CX(XX, {
              FCX: fX,
              sceneDepth: RX.sceneDepth,
              sunShadow: RX.sunShadow,
              bufferSize: oX
            })
          } catch (eX) {
            const XX = (0, aX.b)(eX);
            (0, hX.setWebGpuFallbackReason)(XX ? QX[XX] : cX);
            const RX = null === eX || void 0 === eX ? void 0 : eX.fallbackReason;
            return "string" === typeof RX ? (console.warn(`Lite could not start, falling back to WebGL: ${String(eX)}`), RX) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", eX), "it failed to start (see the console)")
          }
        }(XX, RX, "setting" === CX.source, CX.choice);
        if ("lite" === CX.choice && GX.k.setItem(bX.u, "string" === typeof oX), "string" !== typeof oX) return LX.d.followGameGpu((0, PX.n)()), (0, hX.setWebGpuFallbackReason)("none"), (0, AX.p)(CX), (0, nX.z)(oX), {
          lite: oX
        };
        cX = (0, AX.c)(CX.choice, [oX]), XX.replaceWith(XX.cloneNode(!1))
      } else "lite" === CX.requested ? (0, hX.setWebGpuFallbackReason)("load_failed") : "default" === CX.source && RX.webGpuDefaultOffReason ? (0, hX.setWebGpuFallbackReason)(RX.webGpuDefaultOffReason) : (0, hX.setWebGpuFallbackReason)("not_requested");
      return (0, AX.p)({
        ...CX,
        choice: "webgl2",
        fallbackReason: cX
      }), LX.d.followGameGpu(null), {
        lite: null
      }
    }

    function jX() {
      return Promise.all([CX.e(290), CX.e(291), CX.e(288), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(300), CX.e(312), CX.e(299), CX.e(293), CX.e(294), CX.e(278), CX.e(0)]).then((() => CX(53935)))
    }
    async function SX() {
      return (await jX()).createSceneParticleSystem
    }
    async function zX() {
      Promise.all([CX.e(290), CX.e(622)]).then((() => CX(54014))).then((XX => {
        XX.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [XX, RX] = await Promise.all([jX(), Promise.all([CX.e(290), CX.e(291), CX.e(288), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(300), CX.e(312), CX.e(299), CX.e(293), CX.e(294), CX.e(278), CX.e(0)]).then((() => CX(54028))), Promise.all([CX.e(290), CX.e(291), CX.e(288), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(300), CX.e(312), CX.e(299), CX.e(293), CX.e(294), CX.e(278), CX.e(0)]).then((() => CX(43137)))]);
      return (0, oX.g)(RX.SkyMaterial), XX.default
    }

    function WX(XX) {
      return "lite" === (0, AX.m)((0, AX.j)(XX, !1)).choice && (0, hX.getWebGpuSupported)() && !GX.k.getItem(bX.u)
    }

    function ZX(XX) {
      WX(XX) || zX().catch((XX => {
        console.warn("Failed to prefetch noa's Babylon backend.", XX)
      }))
    }

    function JX(XX) {
      (0, eX.e)((() => {
        WX(XX) ? (0, nX.m)().load().catch((XX => {
          console.warn("Failed to prefetch the Lite renderer.", XX)
        })) : ZX(XX)
      }))
    }
  },
  40353: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      g: () => AX
    });
    var fX = CX(23),
      aX = CX(35438),
      nX = CX(4025);

    function AX(XX) {
      var RX;
      return null !== (RX = XX.parentElement) && void 0 !== RX ? RX : XX
    }

    function oX(XX, RX) {
      if (XX.clientWidth <= 0 || XX.clientHeight <= 0 || aX.d.isHeld()) return null;
      const CX = (0, nX.n)(),
        [AX, oX] = RX.size(CX);
      return (0, nX.s)(AX, oX, CX, fX.d.get("clientEscMenuOptions").pixelScale)
    }
  },
  40479: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      g: () => aX
    });
    const fX = 2.2;

    function aX(XX) {
      let RX = 0;
      return XX > 5 && (RX = .12 * Math.min(XX - 5, 15), XX > 20 && (RX += .01 * (XX - 20))), 1.4 + RX
    }
  },
  40465: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX,
      h: () => oX,
      k: () => nX,
      n: () => PX,
      q: () => iX,
      t: () => cX,
      u: () => LX,
      y: () => hX
    });
    var fX = CX(38542),
      aX = CX(38828);
    const nX = 0,
      AX = 1,
      oX = 18;

    function iX(XX) {
      return !1 !== XX && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function LX(XX, RX) {
      return null !== XX && void 0 !== XX ? XX : RX
    }

    function cX(XX, RX, CX) {
      return RX && !CX ? Math.max(1, XX / oX) : 1
    }
    const dX = new WeakMap;

    function hX(XX, RX, CX, aX) {
      const nX = XX.PJ.MRX(CX),
        AX = nX.offset;
      AX[0] = AX[1] = AX[2] = 0;
      const oX = XX.PJ.MRX(RX);
      if (aX || !oX || !nX.mesh.isEnabled() || !nX.mesh.isVisible) return 1;
      const iX = XX.PJ.xI(CX).WH,
        LX = XX.camera.ZH(),
        cX = XX.camera.gH(),
        hX = LX[0] - iX[0],
        PX = LX[1] - iX[1],
        GX = LX[2] - iX[2];
      if (-(cX[0] * hX + cX[1] * PX + cX[2] * GX) <= 0 || Math.hypot(hX, PX, GX) < .1) return 1;
      const NX = XX.Yd.Bx().getFrameId();
      let eX = dX.get(oX);
      if (eX || (eX = {
          frame: -1,
          minimum: new fX.tG,
          maximum: new fX.tG,
          valid: !1
        }, dX.set(oX, eX)), eX.frame !== NX)
        if (eX.frame = NX, oX.DCX) eX.valid = XX.Yd.Hx.getObjectBounds(oX.Ay, eX.minimum, eX.maximum);
        else {
          eX.minimum.v_(1 / 0), eX.maximum.v_(-1 / 0), eX.valid = !1;
          const XX = [oX.mesh, ...oX.mesh.getChildMeshes(!1)];
          for (const RX of XX) {
            if (!("getTotalVertices" in RX) || !RX.isEnabled() || !RX.isVisible || !RX.getTotalVertices()) continue;
            RX.computeWorldMatrix();
            const XX = RX.Zk().boundingBox;
            eX.minimum.minimizeInPlace(XX.minimumWorld), eX.maximum.maximizeInPlace(XX.maximumWorld), eX.valid = !0
          }
        } if (!eX.valid) return 1;
      const bX = function(XX, RX, CX, fX, aX) {
        const nX = RX[0] - XX[0],
          AX = RX[1] - XX[1],
          oX = RX[2] - XX[2],
          iX = Math.hypot(nX, AX, oX),
          LX = -(aX[0] * nX + aX[1] * AX + aX[2] * oX);
        if (iX < .1 || LX <= 0) return 0;
        const cX = (Math.abs(aX[0]) * (fX.x - CX.x) + Math.abs(aX[1]) * (fX.y - CX.y) + Math.abs(aX[2]) * (fX.z - CX.z)) / 2,
          dX = -(aX[0] * ((CX.x + fX.x) / 2 - XX[0]) + aX[1] * ((CX.y + fX.y) / 2 - XX[1]) + aX[2] * ((CX.z + fX.z) / 2 - XX[2]));
        return Math.max(0, Math.min((dX + cX + .01) / LX, 2 * cX / LX, 1 - .1 / LX))
      }(iX, LX, eX.minimum, eX.maximum, XX.camera.gH());
      for (let fX = 0; fX < 3; fX++) AX[fX] = (LX[fX] - iX[fX]) * bX;
      return 1 - bX
    }

    function PX(XX, RX) {
      const {
        mesh: CX,
        offset: fX
      } = XX.PJ.MRX(RX), nX = XX.PJ.xI(RX).WH, AX = nX[0] + fX[0], oX = nX[1] + fX[1], iX = nX[2] + fX[2];
      (0, aX.m)(CX, AX, oX, iX)
    }
  },
  40345: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX,
      g: () => oX,
      k: () => iX
    });
    var fX = CX(38821),
      aX = CX(38707);
    const nX = new Set;
    let AX = null;

    function oX(XX) {
      AX = XX
    }

    function iX(XX) {
      if (!AX) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new AX("sky", XX)
    }

    function LX(XX, RX, CX) {
      if (!(0, fX.h)(XX)) return void XX.material.forceCompilation(XX, RX);
      const AX = () => {
        if (XX.mp()) return void nX.delete(XX);
        const fX = (0, aX.cb)(XX.material);
        if (![null === fX || void 0 === fX ? void 0 : fX.diffuseTexture, null === fX || void 0 === fX ? void 0 : fX.opacityTexture, null === fX || void 0 === fX ? void 0 : fX.emissiveTexture, null === fX || void 0 === fX ? void 0 : fX.reflectionTexture].every((XX => !XX || CX.prepareTexture(XX)))) return nX.add(XX), void setTimeout(AX, 16);
        nX.delete(XX), RX()
      };
      AX()
    }
  },
  40459: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => qX,
      f: () => mX,
      h: () => EX,
      l: () => YX,
      m: () => cR,
      o: () => nR,
      p: () => aR,
      r: () => lX,
      s: () => OX,
      t: () => DX,
      v: () => CR,
      w: () => dR
    });
    var fX = CX(1275),
      aX = CX(1335),
      nX = CX(381),
      AX = CX(1492),
      oX = CX(5161),
      iX = CX(5188),
      LX = CX(2458),
      cX = CX(38724),
      dX = CX(38717),
      hX = CX(39419),
      PX = CX(39019),
      GX = CX(38880),
      NX = CX(38655),
      eX = CX(40465),
      bX = CX(39452),
      QX = CX(40280),
      TX = CX(38692),
      uX = CX(38794),
      jX = CX(685),
      SX = CX(1344),
      zX = CX(2148),
      WX = CX(2262),
      ZX = CX(4394),
      JX = CX(4389),
      pX = CX(2206),
      BX = CX(23),
      VX = CX(10016),
      MX = CX(5136),
      UX = CX(5164),
      FX = CX(5172),
      xX = CX(37663);
    const yX = Object.create(null),
      kX = Object.create(null),
      mX = {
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
      vX = {
        text: XX => `bolder ${XX}px 'Jetbrains Mono'`
      },
      KX = 41,
      qX = {
        icon: WX.c,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function lX(XX, RX) {
      return XX.flatMap((XX => {
        var CX;
        if ("object" === typeof XX && "chatTag" in XX) return [XX];
        if (IX(XX)) return [XX];
        if ((0, nX.Fb)(XX)) return [{
          str: ""
        }];
        if ((0, nX.Bb)(XX)) {
          const CX = (0, VX.b)(XX.action);
          if (CX) {
            var AX;
            const fX = XX.style;
            return [{
              icon: (0, VX.e)(CX),
              style: {
                fontSize: null !== (AX = null === fX || void 0 === fX ? void 0 : fX.fontSize) && void 0 !== AX ? AX : `${RX}px`,
                opacity: null === fX || void 0 === fX ? void 0 : fX.opacity
              }
            }]
          }
          const fX = (0, pX.z)(XX.action, BX.d.get("isTouchScreen")),
            aX = (0, pX.v)(XX.action);
          null === fX && null === aX && console.warn(`No key binding found for action: ${XX.action}`), XX = {
            str: null !== fX && void 0 !== fX ? fX : (0, pX.s)(aX),
            style: XX.style
          }
        }
        let oX;
        return oX = "string" !== typeof XX && "str" in XX ? XX : {
            str: XX
          }, null !== (CX = oX.style) && void 0 !== CX && CX.fontSize ? oX.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : oX.style ? oX.style.fontSize = `${RX}px` : oX.style = {
            fontSize: `${RX}px`
          },
          function(XX) {
            if ("object" !== typeof XX.str || !("translationKey" in XX.str)) return [XX];
            const RX = aX.d.get().getCurrentLanguageCode(),
              CX = (0, fX.q)(XX.str.params, zX.d.shown),
              nX = (0, fX.v)(RX, XX.str.translationKey, CX);
            if (nX.every((XX => "string" === typeof XX))) return [XX];
            return nX.map((RX => "string" === typeof RX ? {
              str: RX,
              style: XX.style
            } : {
              icon: RX.icon,
              style: {
                fontSize: XX.style.fontSize,
                opacity: XX.style.opacity
              }
            }))
          }(oX)
      }))
    }

    function YX(XX) {
      const RX = Object.keys(XX).length;
      return {
        width: mX.EFFECT_ICON_SIZE * RX,
        height: RX > 0 ? mX.EFFECT_ICON_SIZE : 0
      }
    }

    function DX(XX) {
      return XX && void 0 !== XX.str
    }

    function IX(XX) {
      return XX && "object" === typeof XX && "icon" in XX && !("mainRGB" in XX)
    }

    function wX(XX) {
      return XX && "object" === typeof XX && "mainRGB" in XX
    }

    function HX(XX) {
      var RX, CX;
      const fX = null !== (RX = DX(XX) ? null === (CX = XX.style) || void 0 === CX ? void 0 : CX.fontSize : void 0) && void 0 !== RX ? RX : `${mX.DEFAULT_FONT_SIZE}px`;
      return vX.text(Number(fX.replace("px", "")))
    }

    function sX(XX) {
      var RX;
      const CX = null !== (RX = Object.hasOwn(xX.b, XX) ? xX.b[XX] : null) && void 0 !== RX ? RX : (0, AX.c)(XX, (0, AX.l)(XX));
      return CX || console.warn(`Unknown rank icon "${XX}" \u2014 not in the bundled Font Awesome subset.`), CX
    }

    function OX(XX) {
      return wX(XX) ? "" : gX(XX)
    }

    function gX(XX) {
      if (!DX(XX)) return "";
      if ("string" === typeof XX.str) return XX.str;
      if ("translationKey" in XX.str) {
        const RX = aX.d.get().getCurrentLanguageCode(),
          CX = (0, fX.q)(XX.str.params, zX.d.shown);
        return (0, fX.z)(RX, XX.str.translationKey, CX)
      }
      return "entityName" in XX.str ? (0, SX.e)(XX.str.entityName, zX.d.shown) : ""
    }

    function EX(XX, RX) {
      if ((0, jX.E)(XX) || 0 === XX.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let CX = 0;
      for (const AX of XX) {
        const XX = LR(AX);
        CX = Math.max(CX, XX)
      }
      const fX = CX + mX.VERTICAL_PADDING,
        aX = [];
      let nX = 0;
      nX += XR(void 0, XX[0]);
      for (let AX = 0; AX < XX.length; AX++) {
        const CX = XX[AX],
          fX = {
            x: nX,
            width: 0
          };
        nX += tX(CX, RX), nX += XR(CX, XX[AX + 1]), fX.width = nX - fX.x, aX.push(fX)
      }
      return {
        width: nX,
        height: fX,
        sizeCache: aX
      }
    }

    function tX(XX, RX) {
      if (IX(XX)) return LR(XX);
      if (wX(XX)) return function(XX) {
        const RX = sX(XX);
        if (!RX) return KX;
        const [CX, fX] = RX.icon;
        return KX * (CX / fX)
      }(XX.icon) + mX.HORIZONTAL_PADDING;
      const CX = HX(XX);
      return function(XX, RX, CX) {
        return CX.font = RX, CX.measureText(XX).width
      }(gX(XX), CX, RX)
    }

    function rX(XX) {
      return DX(XX) || IX(XX)
    }

    function XR(XX, RX) {
      const CX = rX(XX),
        fX = rX(RX);
      return void 0 === XX && !fX || !CX && void 0 === RX ? 0 : CX !== fX ? .5 * mX.HORIZONTAL_PADDING : 0
    }
    let RR;

    function CR() {
      return RR ??= document.createElement("canvas").getContext("2d"), RR
    }
    const fR = () => 0;

    function aR(XX, RX, CX, fX, aX) {
      let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fR;
      RX += XR(void 0, XX[0]);
      for (let AX = 0; AX < XX.length; AX++) {
        const oX = XX[AX],
          iX = nR(oX, RX, CX, fX, aX, void 0, nX);
        RX += 0 === iX ? 0 : iX + XR(oX, XX[AX + 1])
      }
    }

    function nR(XX, RX, CX, fX, aX, AX) {
      var dX;
      let hX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : fR;
      if (IX(XX)) {
        const fX = LR(XX);
        return function(XX, RX, CX, fX, aX) {
          var nX;
          let AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fR;
          const dX = (0, cX.k)(aX);
          CX += mX.VERTICAL_PADDING / 2;
          const hX = AX(),
            PX = (0, VX.j)(XX.icon),
            GX = XX => {
              if (hX === AX())
                if (dX.imageSmoothingEnabled = PX, PX && XX.width > XX.height) {
                  const aX = fX * XX.height / XX.width;
                  dX.drawImage(XX, RX, CX + (fX - aX) / 2, fX, aX)
                } else dX.drawImage(XX, RX, CX, fX, fX)
            };
          if (kX[XX.icon]) return void GX(kX[XX.icon]);
          if (yX[XX.icon]) {
            const RX = yX[XX.icon];
            if (RX.complete) return void GX(RX)
          }
          const NX = (0, MX.f)(XX.icon, fX);
          if (NX) return void GX(NX);
          const eX = function(XX) {
              const RX = (0, VX.h)(XX);
              if (null !== RX) return {
                url: RX,
                type: "padGlyph"
              };
              if (oX.e.includes(XX)) return {
                url: JX.d.getTexture(XX, ZX.h.ICON).url,
                type: "ingameIcon"
              };
              {
                var CX;
                const RX = null === (CX = LX.h.itemsClient[XX]) || void 0 === CX ? void 0 : CX.type;
                return iR.includes(RX) ? (console.error(new Error(`Invalid icon type ${RX} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, UX.d)(RX) ? {
                  url: "",
                  type: RX
                } : "GrayscaleArmour" === RX || iX.d[XX] ? {
                  url: (0, FX.f)(XX),
                  type: RX,
                  tint: (0, iX.f)(XX)
                } : {
                  url: (0, FX.f)(XX),
                  type: RX
                }
              }
            }(XX.icon),
            bX = eX.tint;
          let TX = eX.url;
          if ((0, UX.d)(null === (nX = LX.h.itemsClient[XX.icon]) || void 0 === nX ? void 0 : nX.type)) {
            const RX = XX.icon;
            if (!LX.h.itemsClient[RX].itemTexture) return void(0, MX.e)(RX, fX).then((XX => {
              GX(XX), (0, QX.m)(aX)
            }), (() => {}));
            TX = (0, FX.f)(RX)
          }
          if (!TX) return;
          const uX = new Image;
          PX && (uX.crossOrigin = "anonymous");
          if (uX.src = TX, bX) return void(uX.onload = () => {
            const RX = function(XX, RX) {
              let [CX, fX, aX] = RX;
              const nX = document.createElement("canvas");
              nX.width = XX.naturalWidth, nX.height = XX.naturalHeight;
              const AX = nX.getContext("2d");
              return AX.drawImage(XX, 0, 0), AX.globalCompositeOperation = "multiply", AX.fillStyle = `rgb(${CX}, ${fX}, ${aX})`, AX.fillRect(0, 0, nX.width, nX.height), AX.globalCompositeOperation = "destination-in", AX.drawImage(XX, 0, 0), nX
            }(uX, bX);
            kX[XX.icon] = RX, GX(RX), (0, QX.m)(aX)
          });
          yX[XX.icon] = uX, uX.onload = () => {
            GX(uX), (0, QX.m)(aX)
          }
        }(XX, RX, CX, fX, aX, hX), fX
      }
      const PX = (0, cX.k)(aX);
      if (wX(XX)) {
        const aX = null !== AX && void 0 !== AX ? AX : tX(XX, PX);
        return function(XX, RX, CX, fX, aX, nX) {
          var AX, oX;
          nX.fillStyle = XX.mainRGB, nX.fillRect(RX, CX, fX, aX);
          const iX = sX(XX.icon);
          if (!iX) return;
          const LX = (null === (AX = XX.nameTag) || void 0 === AX ? void 0 : AX.iconRGB) || "white",
            cX = (null === (oX = XX.nameTag) || void 0 === oX ? void 0 : oX.iconShadowRGB) || "black",
            [dX, hX, , , PX] = iX.icon,
            GX = "string" === typeof PX ? PX : PX.join(" "),
            NX = KX / hX,
            eX = RX + (fX - dX * NX) / 2,
            bX = CX + (aX - KX) / 2,
            QX = new Path2D(GX),
            TX = nX;
          for (const uX of [-1, 1])
            for (const XX of [-1, 1]) AR(TX, QX, eX + mX.TEXT_SHADOW_WIDTH * uX, bX + mX.TEXT_SHADOW_WIDTH * XX, NX, cX);
          AR(TX, QX, eX, bX, NX, LX)
        }(XX, RX, CX, aX, fX, PX), aX
      }
      const GX = gX(XX);
      if (0 === GX.length) return 0;
      const NX = HX(XX);
      PX.font = NX;
      const eX = null !== AX && void 0 !== AX ? AX : tX(XX, PX),
        bX = DX(XX) && null !== (dX = (0, nX.hc)(XX.style)) && void 0 !== dX ? dX : "white";
      let TX = CX + fX;
      return TX -= mX.VERTICAL_PADDING, TX += DX(XX) ? 5 : 0,
        function(XX, RX, CX, fX, aX, nX, AX) {
          let oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : mX.TEXT_SHADOW_WIDTH;
          for (const iX of [-1, 1])
            for (const aX of [-1, 1]) oR(AX, XX, RX + oX * iX, CX + oX * aX, fX, nX);
          oR(AX, XX, RX, CX, fX, aX)
        }(GX, RX, TX, NX, bX, "black", PX), eX
    }

    function AR(XX, RX, CX, fX, aX, nX) {
      XX.save(), XX.translate(CX, fX), XX.scale(aX, aX), XX.fillStyle = nX, XX.fill(RX), XX.restore()
    }

    function oR(XX, RX, CX, fX, aX, nX) {
      XX.font = aX, XX.fillStyle = nX, XX.fillText(RX, CX, fX)
    }
    const iR = ["Gun"];

    function LR(XX) {
      if (DX(XX) || IX(XX)) {
        var RX, CX;
        const fX = null !== (RX = null === (CX = XX.style) || void 0 === CX ? void 0 : CX.fontSize) && void 0 !== RX ? RX : `${mX.DEFAULT_FONT_SIZE}px`;
        return Number(fX.replace("px", "")) || mX.DEFAULT_FONT_SIZE
      }
      return mX.DEFAULT_FONT_SIZE
    }

    function cR(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const AX = XX.Yd.Bx(),
        oX = (0, QX.g)(XX, `${CX}Tex`, fX, aX, {
          mipped: dX.e.nearestLinearMipLinear,
          unmipped: dX.e.nearestLinearMipNearest
        }),
        iX = (0, hX.p)(XX.Yd, CX, (0, PX.i)({
          width: 1,
          height: 1
        }));
      iX.metadata = new XX.Yd.Ae, iX.metadata[GX.C] = !0, iX.billboardMode = NX.e.BILLBOARDMODE_ALL, iX.renderingGroupId = eX.d;
      const LX = XX.PJ.add([0, 0, 0], 1, 1, iX, [0, 0, 0]);
      let cX;
      XX.PJ.Uy(LX, XX.PJ.names.LJ, {
        UG: RX
      });
      const {
        mirror: jX
      } = (0, TX.d)({
        name: `${CX}Mat`,
        fe: AX,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, QX.k)(oX)
        },
        features: RX => {
          (0, QX.c)(RX, "planes"), cX = (0, uX.b)(RX, XX.Yd, nX ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return iX.material = jX, nX ? XX.PJ.MRX(LX).BoX = !1 : (0, bX.f)(iX), iX.vx.add((() => {
        jX.dispose(!1, !0)
      })), {
        planeEId: LX,
        plane: iX,
        texture: oX,
        lightState: cX
      }
    }

    function dR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aX = (0, eX.q)(RX, CX, fX);
      return XX.renderingGroupId = aX ? eX.d : eX.k, aX
    }
  },
  40280: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => LX,
      g: () => AX,
      k: () => iX,
      m: () => oX
    });
    var fX = CX(38724),
      aX = CX(38707),
      nX = CX(40286);

    function AX(XX, RX, CX, aX, nX) {
      const AX = function(XX) {
          return !XX.Yd.engine.needPOTTextures
        }(XX),
        oX = AX ? nX.mipped : nX.unmipped;
      return (0, fX.n)(XX.Yd.Bx(), RX, {
        width: CX,
        height: aX,
        mipmaps: AX,
        samplingMode: oX,
        hasAlpha: !0
      })
    }

    function oX(XX) {
      (0, fX.U)(XX, !0, !XX.sampler.noMipmap)
    }

    function iX(XX) {
      return {
        diffuseTexture: XX,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: aX.q.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: aX.d.premultiplied,
        forceDepthWrite: !0
      }
    }

    function LX(XX, RX) {
      XX.diffuseTexture.sampler.noMipmap || (0, aX.s)(XX, nX.g, {
        lodBias: nX.c[RX]
      })
    }
  },
  40362: (XX, RX, CX) => {
    function fX(XX, RX) {
      return "object" === typeof XX && null !== XX ? Object.assign(XX, {
        startStep: RX
      }) : XX
    }

    function aX(XX) {
      return "object" === typeof XX && null !== XX && "startStep" in XX ? XX.startStep : null
    }
    CX.d(RX, {
      b: () => aX,
      f: () => fX
    })
  },
  40413: (XX, RX, CX) => {
    var fX = {
      "./cape_cow_cream.png": 29092,
      "./cape_cow_normal.png": 29101,
      "./cape_creator_level1.png": 29103,
      "./cape_creator_level2.png": 29107,
      "./cape_creator_level3.png": 29109,
      "./cape_none.png": 29114,
      "./cape_pig.png": 29123,
      "./cape_sheep.png": 29129,
      "./cape_super.png": 29137,
      "./cape_super_inverted.png": 29141,
      "./cape_youtuber.png": 29145
    };

    function aX(XX) {
      var RX = nX(XX);
      return CX(RX)
    }

    function nX(XX) {
      if (!CX.o(fX, XX)) {
        var RX = new Error("Cannot find module '" + XX + "'");
        throw RX.code = "MODULE_NOT_FOUND", RX
      }
      return fX[XX]
    }
    aX.keys = function() {
      return Object.keys(fX)
    }, aX.resolve = nX, XX.exports = aX, aX.id = 40413
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);