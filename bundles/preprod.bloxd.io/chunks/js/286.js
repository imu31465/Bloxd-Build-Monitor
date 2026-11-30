export const id = 286;
export const ids = [286];
export const modules = {
  40933: (CC, DC, lC) => {
    var oC = {
      "./cape_cow_cream.png": 29479,
      "./cape_cow_normal.png": 29481,
      "./cape_creator_level1.png": 29487,
      "./cape_creator_level2.png": 29491,
      "./cape_creator_level3.png": 29500,
      "./cape_none.png": 29508,
      "./cape_pig.png": 29514,
      "./cape_sheep.png": 29522,
      "./cape_super.png": 29531,
      "./cape_super_inverted.png": 29540,
      "./cape_youtuber.png": 29549
    };

    function aC(CC) {
      var DC = PC(CC);
      return lC(DC)
    }

    function PC(CC) {
      if (!lC.o(oC, CC)) {
        var DC = new Error("Cannot find module '" + CC + "'");
        throw DC.code = "MODULE_NOT_FOUND", DC
      }
      return oC[CC]
    }
    aC.keys = function() {
      return Object.keys(oC)
    }, aC.resolve = PC, CC.exports = aC, aC.id = 40933
  },
  41257: (CC, DC, lC) => {
    function oC(CC) {
      return void 0 === CC ? void 0 : [CC[0], CC[1], CC[2]]
    }

    function aC(CC) {
      const DC = CC.particles;
      return {
        opts: {
          texture: DC.texture,
          mc: DC.mc,
          minLifeTime: DC.minLifeTime,
          maxLifeTime: DC.maxLifeTime,
          minSize: DC.minSize,
          maxSize: DC.maxSize,
          minEmitPower: DC.minEmitPower,
          maxEmitPower: DC.maxEmitPower,
          emitRate: DC.emitRate,
          gravity: oC(DC.gravity),
          dir1: oC(DC.dir1),
          dir2: oC(DC.dir2),
          colorGradients: DC.colorGradients,
          blendMode: DC.blendMode
        },
        half: [DC.width / 2, DC.height / 2, DC.depth / 2]
      }
    }
    lC.d(DC, {
      c: () => aC
    })
  },
  41239: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      e: () => vC,
      i: () => LC,
      l: () => AC
    });
    var oC = lC(235);
    const aC = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      PC = "PetRoot";
    let AC = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      KC = aC;
    new Map, new Map;

    function LC(CC) {
      var DC;
      return null !== (DC = (0, oC.d)(AC, CC)) && void 0 !== DC ? DC : null
    }

    function vC(CC) {
      var DC;
      return null !== (DC = (0, oC.d)(KC, CC)) && void 0 !== DC ? DC : null
    }
  },
  41262: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      h: () => aC,
      i: () => PC
    });
    class oC {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.Zy = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(CC) {
        var DC;
        const {
          feet: lC,
          heading: oC,
          tuning: AC
        } = CC, KC = Math.min(Math.max(CC.dt, 0), .1), {
          pose: LC,
          Zy: vC,
          target: bC
        } = this;
        if (this.started && KC > 0) {
          const CC = Math.hypot(lC[0] - this.lastFeet[0], lC[1] - this.lastFeet[1], lC[2] - this.lastFeet[2]);
          this.speed += (CC / KC - this.speed) * Math.min(KC / .15, 1)
        }
        this.lastFeet[0] = lC[0], this.lastFeet[1] = lC[1], this.lastFeet[2] = lC[2], this.stillS = this.speed > .3 ? 0 : this.stillS + KC;
        const cC = this.stillS >= .6 ? "perched" : "flying";
        "flying" === cC && "perched" === LC.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += KC, LC.mode = cC;
        const hC = Math.sin(oC),
          kC = Math.cos(oC);
        "perched" === cC ? (PC(bC, lC, AC.perchOffset, hC, kC), bC[1] += CC.headTopY - lC[1]) : (PC(bC, lC, AC.followOffset, hC, kC), bC[1] += aC(AC, CC.timeS));
        const {
          pos: QC
        } = LC, rC = Math.hypot(bC[0] - QC[0], bC[1] - QC[1], bC[2] - QC[2]);
        if (!this.started || rC > 8 || "perched" === cC && (this.perchLocked || rC < .05)) this.perchLocked = this.started && "perched" === cC, QC[0] = bC[0], QC[1] = bC[1], QC[2] = bC[2], vC[0] = vC[1] = vC[2] = 0;
        else {
          const CC = AC.followStiffness;
          for (let DC = 0; DC < 3; DC++) vC[DC] += (CC * CC * (bC[DC] - QC[DC]) - 2 * CC * vC[DC]) * KC, QC[DC] += vC[DC] * KC
        }
        const yC = oC + AC.yawOffset;
        var iC;
        return this.started ? LC.yaw += ((iC = yC - LC.yaw) - 2 * Math.PI * Math.round(iC / (2 * Math.PI))) * Math.min(8 * KC, 1) : LC.yaw = yC, this.started = !0, LC.seated = "perched" === cC && this.perchLocked, LC.clip = null === (DC = AC.clips) || void 0 === DC ? void 0 : DC[this.yP(cC)], LC
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      yP(CC) {
        return "perched" === CC ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function aC(CC, DC) {
      return CC.bobAmplitude * Math.sin(2 * Math.PI * CC.bobHz * DC)
    }

    function PC(CC, DC, lC, oC, aC) {
      const [PC, AC, KC] = lC;
      CC[0] = DC[0] + PC * aC + KC * oC, CC[1] = DC[1] + AC, CC[2] = DC[2] - PC * oC + KC * aC
    }
  },
  41241: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(39136),
      aC = lC(39960);

    function PC(CC, DC) {
      var lC;
      CC.blendMode = DC.blendMode, CC.minLifeTime = DC.minLifeTime, CC.maxLifeTime = DC.maxLifeTime, CC.minSize = DC.minSize, CC.maxSize = DC.maxSize, CC.minEmitPower = DC.minEmitPower, CC.maxEmitPower = DC.maxEmitPower;
      const PC = null !== (lC = DC.gravity) && void 0 !== lC ? lC : [0, 0, 0];
      CC.gravity = new oC.tQ(PC[0], PC[1], PC[2]);
      for (const oC of DC.colorGradients) CC.addColorGradient(oC.timeFraction, (0, aC.j)(oC.minColor), oC.maxColor ? (0, aC.j)(oC.maxColor) : void 0)
    }
  },
  40869: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => EC,
      f: () => wC,
      h: () => nC,
      l: () => jC,
      p: () => SC,
      t: () => RC
    });
    var oC = lC(368),
      aC = lC(40886),
      PC = lC(4060),
      AC = lC(4069),
      KC = lC(40877),
      LC = lC(40882),
      vC = lC(22),
      bC = lC(137),
      cC = lC(4159),
      hC = lC(125),
      kC = lC(152),
      QC = lC(46),
      rC = lC(346),
      yC = lC(5096),
      iC = lC(143);
    const XC = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function RC(CC) {
      var DC;
      const lC = null !== (DC = bC.currentUrl.getSearchParam(CC)) && void 0 !== DC ? DC : QC.i.getItem(CC);
      return null === lC || void 0 === lC || "" === lC ? null : "0" !== lC && "false" !== lC && !1 !== lC && 0 !== lC
    }
    async function EC(CC, DC) {
      (0, PC.A)(null);
      const lC = (0, AC.o)((0, AC.l)(DC.useWebGpu, !0));
      (0, hC.setWebGpuRequested)("lite" === lC.requested && (0, hC.getWebGpuSupported)());
      const KC = (0, AC.h)(lC.source);
      null !== KC && console.info(`Renderer: ${lC.requested} from ${KC}`), null !== lC.fallbackReason && console.warn(`Renderer: ${lC.fallbackReason}`);
      let bC = lC.fallbackReason;
      if ("webgl2" !== lC.choice) {
        const KC = await async function(CC, DC, lC, AC) {
          const KC = await (0, hC.probeWebGpuAdapter)();
          if ("usable" !== KC) return (0, hC.setWebGpuFallbackReason)(KC), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (lC && !0 !== QC.i.getItem(oC.nc)) {
            if (!0 === QC.i.getItem(iC.K)) return (0, hC.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), iC.d;
            if (await (0, rC.o)(), (0, rC.h)()) return (0, hC.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), rC.e
          }
          let bC = "load_failed";
          try {
            const {
              create: lC
            } = await (0, PC.l)(AC).load();
            bC = "start_failed";
            const oC = vC.e.antiAliasingOnWebGpuAdapter((0, kC.m)()),
              aC = (0, LC.f)(CC),
              KC = (0, LC.b)(aC, {
                size: CC => (0, cC.k)(aC, CC)
              });
            return await lC(CC, {
              poC: oC,
              sceneDepth: DC.sceneDepth,
              sunShadow: DC.sunShadow,
              bufferSize: KC
            })
          } catch (yC) {
            const CC = (0, aC.e)(yC);
            (0, hC.setWebGpuFallbackReason)(CC ? XC[CC] : bC);
            const DC = null === yC || void 0 === yC ? void 0 : yC.fallbackReason;
            return "string" === typeof DC ? (console.warn(`Lite could not start, falling back to WebGL: ${String(yC)}`), DC) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", yC), "it failed to start (see the console)")
          }
        }(CC, DC, "setting" === lC.source, lC.choice);
        if ("lite" === lC.choice && QC.i.setItem(iC.v, "string" === typeof KC), "string" !== typeof KC) return vC.e.followGameGpu((0, kC.m)()), (0, hC.setWebGpuFallbackReason)("none"), (0, AC.q)(lC), (0, PC.A)(KC), {
          lite: KC
        };
        bC = (0, AC.e)(lC.choice, [KC]), CC.replaceWith(CC.cloneNode(!1))
      } else "lite" === lC.requested ? (0, hC.setWebGpuFallbackReason)("load_failed") : "default" === lC.source && DC.webGpuDefaultOffReason ? (0, hC.setWebGpuFallbackReason)(DC.webGpuDefaultOffReason) : (0, hC.setWebGpuFallbackReason)("not_requested");
      return (0, AC.q)({
        ...lC,
        choice: "webgl2",
        fallbackReason: bC
      }), vC.e.followGameGpu(null), {
        lite: null
      }
    }

    function xC() {
      return Promise.all([lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(306), lC.e(316), lC.e(305), lC.e(299), lC.e(300), lC.e(284), lC.e(0)]).then((() => lC(54396)))
    }
    async function nC() {
      return (await xC()).createSceneParticleSystem
    }
    async function wC() {
      Promise.all([lC.e(296), lC.e(626)]).then((() => lC(54477))).then((CC => {
        CC.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [CC, DC] = await Promise.all([xC(), Promise.all([lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(306), lC.e(316), lC.e(305), lC.e(299), lC.e(300), lC.e(284), lC.e(0)]).then((() => lC(54493))), Promise.all([lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(306), lC.e(316), lC.e(305), lC.e(299), lC.e(300), lC.e(284), lC.e(0)]).then((() => lC(43457)))]);
      return (0, KC.c)(DC.SkyMaterial), CC.default
    }

    function uC(CC) {
      return "lite" === (0, AC.o)((0, AC.l)(CC, !1)).choice && (0, hC.getWebGpuSupported)() && !QC.i.getItem(iC.v)
    }

    function jC(CC) {
      uC(CC) || wC().catch((CC => {
        console.warn("Failed to prefetch noa's Babylon backend.", CC)
      }))
    }

    function SC(CC) {
      (0, yC.g)((() => {
        uC(CC) ? (0, PC.i)().load().catch((CC => {
          console.warn("Failed to prefetch the Lite renderer.", CC)
        })) : jC(CC)
      }))
    }
  },
  40882: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => KC,
      f: () => AC
    });
    var oC = lC(22),
      aC = lC(35755),
      PC = lC(4159);

    function AC(CC) {
      var DC;
      return null !== (DC = CC.parentElement) && void 0 !== DC ? DC : CC
    }

    function KC(CC, DC) {
      if (CC.clientWidth <= 0 || CC.clientHeight <= 0 || aC.e.isHeld()) return null;
      const lC = (0, PC.m)(),
        [AC, KC] = DC.size(lC);
      return (0, PC.q)(AC, KC, lC, oC.e.get("clientEscMenuOptions").pixelScale)
    }
  },
  40988: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      g: () => aC
    });
    const oC = 2.2;

    function aC(CC) {
      let DC = 0;
      return CC > 5 && (DC = .12 * Math.min(CC - 5, 15), CC > 20 && (DC += .01 * (CC - 20))), 1.4 + DC
    }
  },
  40980: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      g: () => KC,
      j: () => PC,
      m: () => kC,
      p: () => LC,
      q: () => bC,
      s: () => vC,
      w: () => hC
    });
    var oC = lC(39136),
      aC = lC(39431);
    const PC = 0,
      AC = 1,
      KC = 18;

    function LC(CC) {
      return !1 !== CC && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function vC(CC, DC) {
      return null !== CC && void 0 !== CC ? CC : DC
    }

    function bC(CC, DC, lC) {
      return DC && !lC ? Math.max(1, CC / KC) : 1
    }
    const cC = new WeakMap;

    function hC(CC, DC, lC, aC) {
      const PC = CC.iZ.YlC(lC),
        AC = PC.offset;
      AC[0] = AC[1] = AC[2] = 0;
      const KC = CC.iZ.YlC(DC);
      if (aC || !KC || !PC.mesh.isEnabled() || !PC.mesh.isVisible) return 1;
      const LC = CC.iZ.v_(lC).q_,
        vC = CC.camera.F_(),
        bC = CC.camera.I5(),
        hC = vC[0] - LC[0],
        kC = vC[1] - LC[1],
        QC = vC[2] - LC[2];
      if (-(bC[0] * hC + bC[1] * kC + bC[2] * QC) <= 0 || Math.hypot(hC, kC, QC) < .1) return 1;
      const rC = CC.wc.YV().getFrameId();
      let yC = cC.get(KC);
      if (yC || (yC = {
          frame: -1,
          minimum: new oC.tQ,
          maximum: new oC.tQ,
          valid: !1
        }, cC.set(KC, yC)), yC.frame !== rC)
        if (yC.frame = rC, KC.vaC) yC.valid = CC.wc.kH.getObjectBounds(KC.iH, yC.minimum, yC.maximum);
        else {
          yC.minimum.pCC(1 / 0), yC.maximum.pCC(-1 / 0), yC.valid = !1;
          const CC = [KC.mesh, ...KC.mesh.getChildMeshes(!1)];
          for (const DC of CC) {
            if (!("getTotalVertices" in DC) || !DC.isEnabled() || !DC.isVisible || !DC.getTotalVertices()) continue;
            DC.computeWorldMatrix();
            const CC = DC.cW().boundingBox;
            yC.minimum.minimizeInPlace(CC.minimumWorld), yC.maximum.maximizeInPlace(CC.maximumWorld), yC.valid = !0
          }
        } if (!yC.valid) return 1;
      const iC = function(CC, DC, lC, oC, aC) {
        const PC = DC[0] - CC[0],
          AC = DC[1] - CC[1],
          KC = DC[2] - CC[2],
          LC = Math.hypot(PC, AC, KC),
          vC = -(aC[0] * PC + aC[1] * AC + aC[2] * KC);
        if (LC < .1 || vC <= 0) return 0;
        const bC = (Math.abs(aC[0]) * (oC.x - lC.x) + Math.abs(aC[1]) * (oC.y - lC.y) + Math.abs(aC[2]) * (oC.z - lC.z)) / 2,
          cC = -(aC[0] * ((lC.x + oC.x) / 2 - CC[0]) + aC[1] * ((lC.y + oC.y) / 2 - CC[1]) + aC[2] * ((lC.z + oC.z) / 2 - CC[2]));
        return Math.max(0, Math.min((cC + bC + .01) / vC, 2 * bC / vC, 1 - .1 / vC))
      }(LC, vC, yC.minimum, yC.maximum, CC.camera.I5());
      for (let oC = 0; oC < 3; oC++) AC[oC] = (vC[oC] - LC[oC]) * iC;
      return 1 - iC
    }

    function kC(CC, DC) {
      const {
        mesh: lC,
        offset: oC
      } = CC.iZ.YlC(DC), PC = CC.iZ.v_(DC).q_, AC = PC[0] + oC[0], KC = PC[1] + oC[1], LC = PC[2] + oC[2];
      (0, aC.n)(lC, AC, KC, LC)
    }
  },
  40924: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => hC
    });
    var oC = lC(39276),
      aC = lC(39384),
      PC = lC(39367),
      AC = lC(39297),
      KC = lC(39279);

    function LC(CC) {
      return `\n\t\t\t\t${(0,KC.A)(CC,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, KC.C)(CC, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, KC.C)(CC, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, KC.o)(CC, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function vC(CC, DC) {
      let lC = (0, KC.Bb)(CC, "skele" + (DC - 1));
      for (let aC = DC - 2; aC >= 0; aC--) lC = (0, KC.tb)(CC, `boneIdx == ${aC}`, (0, KC.Bb)(CC, `skele${aC}`), lC);
      const oC = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,KC.C)(CC,"int","boneIdx",(0,KC.wb)(CC,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,KC.C)(CC,"vec3","bone",lC)}\n\t\t\t\t${(0,KC.C)(CC,"vec2","pivot",(0,KC.o)(CC,"vec2","0.0",`${(0,KC.Kb)(CC,"position")}.z`))}\n\t\t\t\t${(0,KC.ab)(CC)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${oC}));`:`positionUpdated.yz += ${oC};`}\n\t\t`
    }

    function bC(CC) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,KC.o)(CC,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const cC = {
        x: 0,
        y: 0,
        z: 0,
        Nb(CC, DC) {
          return this.x = CC[DC], this.y = CC[DC + 1], this.z = CC[DC + 2], this
        }
      },
      hC = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (CC, DC) => ({
          ...(0, oC.d)("CAPE"),
          BLOXD_CAPE_BONES: `${CC}`,
          BLOXD_CAPE_MAX_Y: (0, aC.Bb)(DC)
        }),
        getUniforms(CC) {
          return (0, PC.c)(function(CC) {
            const DC = [];
            for (let lC = 0; lC < CC; lC++) DC.push({
              name: `skele${lC}`,
              type: "highp vec3"
            });
            return DC
          }(this.skeleLen), "vertex", CC)
        },
        bind(CC) {
          for (let DC = 0; DC < this.skeleLen; DC++) CC.updateVector3(`skele${DC}`, cC.Nb(this.skele, 3 * DC))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(CC, DC) {
          return "vertex" !== CC ? null : {
            CUSTOM_VERTEX_DEFINITIONS: LC(DC),
            CUSTOM_VERTEX_UPDATE_POSITION: vC(DC, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: bC(DC)
          }
        }
      };
    (0, AC.n)(hC)
  },
  40823: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC,
      g: () => cC
    });
    var oC = lC(39276),
      aC = lC(39367),
      PC = lC(39279),
      AC = lC(39297);
    const KC = "bloxdTextLodBias",
      LC = [{
        name: KC,
        type: "float"
      }],
      vC = "bloxdTextSample",
      bC = {
        planes: -.5,
        boards: -.5
      },
      cC = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, oC.d)("TEXT_SAMPLER"),
        getUniforms: CC => (0, aC.c)(LC, "fragment", CC),
        bind(CC) {
          CC.updateFloat(KC, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(CC, DC) {
          if ("fragment" !== CC) return null;
          const lC = (0, PC.J)(DC, `vec4 ${vC}(sampler2D s, vec2 uv, float bias)`, `fn ${vC}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            oC = (0, PC.J)(DC, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            aC = `${(0,PC.T)(DC,"vDiffuseUV")} + uvOffset`,
            AC = (0, PC.J)(DC, `${vC}(diffuseSampler, ${aC}, ${(0,PC.Bb)(DC,KC)})`, `${vC}(diffuseSampler, diffuseSamplerSampler, ${aC}, ${(0,PC.Bb)(DC,KC)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${lC} {\n\t\t\t\t\t${(0,PC.C)(DC,"vec4","texel",oC)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,PC.o)(DC,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,PC.o)(DC,"vec3","0.0")}, ${(0,PC.o)(DC,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, PC.D)(DC)]: `baseColor = ${AC};`
          }
        }
      };
    (0, AC.n)(cC)
  },
  40877: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC,
      c: () => KC,
      g: () => LC
    });
    var oC = lC(39425),
      aC = lC(39313);
    const PC = new Set;
    let AC = null;

    function KC(CC) {
      AC = CC
    }

    function LC(CC) {
      if (!AC) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new AC("sky", CC)
    }

    function vC(CC, DC, lC) {
      if (!(0, oC.g)(CC)) return void CC.material.forceCompilation(CC, DC);
      const AC = () => {
        if (CC.jT()) return void PC.delete(CC);
        const oC = (0, aC.Y)(CC.material);
        if (![null === oC || void 0 === oC ? void 0 : oC.diffuseTexture, null === oC || void 0 === oC ? void 0 : oC.opacityTexture, null === oC || void 0 === oC ? void 0 : oC.emissiveTexture, null === oC || void 0 === oC ? void 0 : oC.reflectionTexture].every((CC => !CC || lC.prepareTexture(CC)))) return PC.add(CC), void setTimeout(AC, 16);
        PC.delete(CC), DC()
      };
      AC()
    }
  },
  40977: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => OC,
      C: () => gC,
      D: () => HC,
      G: () => lD,
      K: () => cD,
      d: () => JC,
      g: () => qC,
      k: () => YC,
      o: () => VC,
      p: () => bD,
      t: () => PD,
      x: () => aD
    });
    var oC = lC(1312),
      aC = lC(1386),
      PC = lC(368),
      AC = lC(1589),
      KC = lC(5516),
      LC = lC(5546),
      vC = lC(2551),
      bC = lC(39332),
      cC = lC(39327),
      hC = lC(39998),
      kC = lC(39608),
      QC = lC(39472),
      rC = lC(39260),
      yC = lC(40980),
      iC = lC(40030),
      XC = lC(40820),
      RC = lC(39303),
      EC = lC(39401),
      xC = lC(702),
      nC = lC(1396),
      wC = lC(2220),
      uC = lC(2336),
      jC = lC(4603),
      SC = lC(4595),
      BC = lC(2282),
      sC = lC(22),
      ZC = lC(10211),
      UC = lC(5499),
      TC = lC(5525),
      dC = lC(5532),
      MC = lC(38076);
    const IC = Object.create(null),
      eC = Object.create(null),
      qC = {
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
      tC = {
        text: CC => `bolder ${CC}px 'Jetbrains Mono'`
      },
      FC = 41,
      JC = {
        icon: uC.b,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function OC(CC, DC) {
      return CC.flatMap((CC => {
        var lC;
        if ("object" === typeof CC && "chatTag" in CC) return [CC];
        if (WC(CC)) return [CC];
        if ((0, PC.vb)(CC)) return [{
          str: ""
        }];
        if ((0, PC.ub)(CC)) {
          const lC = (0, ZC.e)(CC.action);
          if (lC) {
            var AC;
            const oC = CC.style;
            return [{
              icon: (0, ZC.g)(lC),
              style: {
                fontSize: null !== (AC = null === oC || void 0 === oC ? void 0 : oC.fontSize) && void 0 !== AC ? AC : `${DC}px`,
                opacity: null === oC || void 0 === oC ? void 0 : oC.opacity
              }
            }]
          }
          const oC = (0, BC.u)(CC.action, sC.e.get("isTouchScreen")),
            aC = (0, BC.q)(CC.action);
          null === oC && null === aC && console.warn(`No key binding found for action: ${CC.action}`), CC = {
            str: null !== oC && void 0 !== oC ? oC : (0, BC.n)(aC),
            style: CC.style
          }
        }
        let KC;
        return KC = "string" !== typeof CC && "str" in CC ? CC : {
            str: CC
          }, null !== (lC = KC.style) && void 0 !== lC && lC.fontSize ? KC.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : KC.style ? KC.style.fontSize = `${DC}px` : KC.style = {
            fontSize: `${DC}px`
          },
          function(CC) {
            if ("object" !== typeof CC.str || !("translationKey" in CC.str)) return [CC];
            const DC = aC.e.get().getCurrentLanguageCode(),
              lC = (0, oC.s)(CC.str.params, wC.e.shown),
              PC = (0, oC.w)(DC, CC.str.translationKey, lC);
            if (PC.every((CC => "string" === typeof CC))) return [CC];
            return PC.map((DC => "string" === typeof DC ? {
              str: DC,
              style: CC.style
            } : {
              icon: DC.icon,
              style: {
                fontSize: CC.style.fontSize,
                opacity: CC.style.opacity
              }
            }))
          }(KC)
      }))
    }

    function VC(CC) {
      const DC = Object.keys(CC).length;
      return {
        width: qC.EFFECT_ICON_SIZE * DC,
        height: DC > 0 ? qC.EFFECT_ICON_SIZE : 0
      }
    }

    function HC(CC) {
      return CC && void 0 !== CC.str
    }

    function WC(CC) {
      return CC && "object" === typeof CC && "icon" in CC && !("mainRGB" in CC)
    }

    function mC(CC) {
      return CC && "object" === typeof CC && "mainRGB" in CC
    }

    function fC(CC) {
      var DC, lC;
      const oC = null !== (DC = HC(CC) ? null === (lC = CC.style) || void 0 === lC ? void 0 : lC.fontSize : void 0) && void 0 !== DC ? DC : `${qC.DEFAULT_FONT_SIZE}px`;
      return tC.text(Number(oC.replace("px", "")))
    }

    function GC(CC) {
      var DC;
      const lC = null !== (DC = Object.hasOwn(MC.d, CC) ? MC.d[CC] : null) && void 0 !== DC ? DC : (0, AC.d)(CC, (0, AC.l)(CC));
      return lC || console.warn(`Unknown rank icon "${CC}" \u2014 not in the bundled Font Awesome subset.`), lC
    }

    function gC(CC) {
      return mC(CC) ? "" : zC(CC)
    }

    function zC(CC) {
      if (!HC(CC)) return "";
      if ("string" === typeof CC.str) return CC.str;
      if ("translationKey" in CC.str) {
        const DC = aC.e.get().getCurrentLanguageCode(),
          lC = (0, oC.s)(CC.str.params, wC.e.shown);
        return (0, oC.A)(DC, CC.str.translationKey, lC)
      }
      return "entityName" in CC.str ? (0, nC.f)(CC.str.entityName, wC.e.shown) : ""
    }

    function YC(CC, DC) {
      if ((0, xC.O)(CC) || 0 === CC.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let lC = 0;
      for (const AC of CC) {
        const CC = vD(AC);
        lC = Math.max(lC, CC)
      }
      const oC = lC + qC.VERTICAL_PADDING,
        aC = [];
      let PC = 0;
      PC += CD(void 0, CC[0]);
      for (let AC = 0; AC < CC.length; AC++) {
        const lC = CC[AC],
          oC = {
            x: PC,
            width: 0
          };
        PC += NC(lC, DC), PC += CD(lC, CC[AC + 1]), oC.width = PC - oC.x, aC.push(oC)
      }
      return {
        width: PC,
        height: oC,
        sizeCache: aC
      }
    }

    function NC(CC, DC) {
      if (WC(CC)) return vD(CC);
      if (mC(CC)) return function(CC) {
        const DC = GC(CC);
        if (!DC) return FC;
        const [lC, oC] = DC.icon;
        return FC * (lC / oC)
      }(CC.icon) + qC.HORIZONTAL_PADDING;
      const lC = fC(CC);
      return function(CC, DC, lC) {
        return lC.font = DC, lC.measureText(CC).width
      }(zC(CC), lC, DC)
    }

    function pC(CC) {
      return HC(CC) || WC(CC)
    }

    function CD(CC, DC) {
      const lC = pC(CC),
        oC = pC(DC);
      return void 0 === CC && !oC || !lC && void 0 === DC ? 0 : lC !== oC ? .5 * qC.HORIZONTAL_PADDING : 0
    }
    let DD;

    function lD() {
      return DD ??= document.createElement("canvas").getContext("2d"), DD
    }
    const oD = () => 0;

    function aD(CC, DC, lC, oC, aC) {
      let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : oD;
      DC += CD(void 0, CC[0]);
      for (let AC = 0; AC < CC.length; AC++) {
        const KC = CC[AC],
          LC = PD(KC, DC, lC, oC, aC, void 0, PC);
        DC += 0 === LC ? 0 : LC + CD(KC, CC[AC + 1])
      }
    }

    function PD(CC, DC, lC, oC, aC, AC) {
      var cC;
      let hC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oD;
      if (WC(CC)) {
        const oC = vD(CC);
        return function(CC, DC, lC, oC, aC) {
          var PC;
          let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : oD;
          const cC = (0, bC.g)(aC);
          lC += qC.VERTICAL_PADDING / 2;
          const hC = AC(),
            kC = (0, ZC.j)(CC.icon),
            QC = CC => {
              if (hC === AC())
                if (cC.imageSmoothingEnabled = kC, kC && CC.width > CC.height) {
                  const aC = oC * CC.height / CC.width;
                  cC.drawImage(CC, DC, lC + (oC - aC) / 2, oC, aC)
                } else cC.drawImage(CC, DC, lC, oC, oC)
            };
          if (eC[CC.icon]) return void QC(eC[CC.icon]);
          if (IC[CC.icon]) {
            const DC = IC[CC.icon];
            if (DC.complete) return void QC(DC)
          }
          const rC = (0, UC.j)(CC.icon, oC);
          if (rC) return void QC(rC);
          const yC = function(CC) {
              const DC = (0, ZC.h)(CC);
              if (null !== DC) return {
                url: DC,
                type: "padGlyph"
              };
              if (KC.e.includes(CC)) return {
                url: SC.e.getTexture(CC, jC.e.ICON).url,
                type: "ingameIcon"
              };
              {
                var lC;
                const DC = null === (lC = vC.g.itemsClient[CC]) || void 0 === lC ? void 0 : lC.type;
                return LD.includes(DC) ? (console.error(new Error(`Invalid icon type ${DC} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, TC.c)(DC) ? {
                  url: "",
                  type: DC
                } : "GrayscaleArmour" === DC || LC.c[CC] ? {
                  url: (0, dC.i)(CC),
                  type: DC,
                  tint: (0, LC.f)(CC)
                } : {
                  url: (0, dC.i)(CC),
                  type: DC
                }
              }
            }(CC.icon),
            iC = yC.tint;
          let RC = yC.url;
          if ((0, TC.c)(null === (PC = vC.g.itemsClient[CC.icon]) || void 0 === PC ? void 0 : PC.type)) {
            const DC = CC.icon;
            if (!vC.g.itemsClient[DC].itemTexture) return void(0, UC.f)(DC, oC).then((CC => {
              QC(CC), (0, XC.p)(aC)
            }), (() => {}));
            RC = (0, dC.i)(DC)
          }
          if (!RC) return;
          const EC = new Image;
          kC && (EC.crossOrigin = "anonymous");
          if (EC.src = RC, iC) return void(EC.onload = () => {
            const DC = function(CC, DC) {
              let [lC, oC, aC] = DC;
              const PC = document.createElement("canvas");
              PC.width = CC.naturalWidth, PC.height = CC.naturalHeight;
              const AC = PC.getContext("2d", {
                willReadFrequently: !0
              });
              return AC.drawImage(CC, 0, 0), AC.globalCompositeOperation = "multiply", AC.fillStyle = `rgb(${lC}, ${oC}, ${aC})`, AC.fillRect(0, 0, PC.width, PC.height), AC.globalCompositeOperation = "destination-in", AC.drawImage(CC, 0, 0), PC
            }(EC, iC);
            eC[CC.icon] = DC, QC(DC), (0, XC.p)(aC)
          });
          IC[CC.icon] = EC, EC.onload = () => {
            QC(EC), (0, XC.p)(aC)
          }
        }(CC, DC, lC, oC, aC, hC), oC
      }
      const kC = (0, bC.g)(aC);
      if (mC(CC)) {
        const aC = null !== AC && void 0 !== AC ? AC : NC(CC, kC);
        return function(CC, DC, lC, oC, aC, PC) {
          var AC, KC;
          PC.fillStyle = CC.mainRGB, PC.fillRect(DC, lC, oC, aC);
          const LC = GC(CC.icon);
          if (!LC) return;
          const vC = (null === (AC = CC.nameTag) || void 0 === AC ? void 0 : AC.iconRGB) || "white",
            bC = (null === (KC = CC.nameTag) || void 0 === KC ? void 0 : KC.iconShadowRGB) || "black",
            [cC, hC, , , kC] = LC.icon,
            QC = "string" === typeof kC ? kC : kC.join(" "),
            rC = FC / hC,
            yC = DC + (oC - cC * rC) / 2,
            iC = lC + (aC - FC) / 2,
            XC = new Path2D(QC),
            RC = PC;
          for (const EC of [-1, 1])
            for (const CC of [-1, 1]) AD(RC, XC, yC + qC.TEXT_SHADOW_WIDTH * EC, iC + qC.TEXT_SHADOW_WIDTH * CC, rC, bC);
          AD(RC, XC, yC, iC, rC, vC)
        }(CC, DC, lC, aC, oC, kC), aC
      }
      const QC = zC(CC);
      if (0 === QC.length) return 0;
      const rC = fC(CC);
      kC.font = rC;
      const yC = null !== AC && void 0 !== AC ? AC : NC(CC, kC),
        iC = HC(CC) && null !== (cC = (0, PC.Zb)(CC.style)) && void 0 !== cC ? cC : "white";
      let RC = lC + oC;
      return RC -= qC.VERTICAL_PADDING, RC += HC(CC) ? 5 : 0,
        function(CC, DC, lC, oC, aC, PC, AC) {
          let KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : qC.TEXT_SHADOW_WIDTH;
          for (const LC of [-1, 1])
            for (const aC of [-1, 1]) KD(AC, CC, DC + KC * LC, lC + KC * aC, oC, PC);
          KD(AC, CC, DC, lC, oC, aC)
        }(QC, DC, RC, rC, iC, "black", kC), yC
    }

    function AD(CC, DC, lC, oC, aC, PC) {
      CC.save(), CC.translate(lC, oC), CC.scale(aC, aC), CC.fillStyle = PC, CC.fill(DC), CC.restore()
    }

    function KD(CC, DC, lC, oC, aC, PC) {
      CC.font = aC, CC.fillStyle = PC, CC.fillText(DC, lC, oC)
    }
    const LD = ["Gun"];

    function vD(CC) {
      if (HC(CC) || WC(CC)) {
        var DC, lC;
        const oC = null !== (DC = null === (lC = CC.style) || void 0 === lC ? void 0 : lC.fontSize) && void 0 !== DC ? DC : `${qC.DEFAULT_FONT_SIZE}px`;
        return Number(oC.replace("px", "")) || qC.DEFAULT_FONT_SIZE
      }
      return qC.DEFAULT_FONT_SIZE
    }

    function bD(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const AC = CC.wc.YV(),
        KC = (0, XC.i)(CC, `${lC}Tex`, oC, aC, {
          mipped: cC.f.nearestLinearMipLinear,
          unmipped: cC.f.nearestLinearMipNearest
        }),
        LC = (0, hC.m)(CC.wc, lC, (0, kC.i)({
          width: 1,
          height: 1
        }));
      LC.metadata = new CC.wc.Yr, LC.metadata[QC.y] = !0, LC.billboardMode = rC.c.BILLBOARDMODE_ALL, LC.renderingGroupId = yC.e;
      const vC = CC.iZ.add([0, 0, 0], 1, 1, LC, [0, 0, 0]);
      let bC;
      CC.iZ.IH(vC, CC.iZ.names.pB, {
        XQ: DC
      });
      const {
        mirror: xC
      } = (0, RC.e)({
        name: `${lC}Mat`,
        mr: AC,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, XC.m)(KC)
        },
        features: DC => {
          (0, XC.e)(DC, "planes"), bC = (0, EC.c)(DC, CC.wc, PC ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return LC.material = xC, PC ? CC.iZ.YlC(vC).NLC = !1 : (0, iC.h)(LC), LC.DH.add((() => {
        xC.dispose(!1, !0)
      })), {
        planeEId: vC,
        plane: LC,
        texture: KC,
        lightState: bC
      }
    }

    function cD(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aC = (0, yC.p)(DC, lC, oC);
      return CC.renderingGroupId = aC ? yC.e : yC.j, aC
    }
  },
  40820: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => vC,
      i: () => AC,
      m: () => LC,
      p: () => KC
    });
    var oC = lC(39332),
      aC = lC(39313),
      PC = lC(40823);

    function AC(CC, DC, lC, aC, PC) {
      const AC = function(CC) {
          return !CC.wc.engine.needPOTTextures
        }(CC),
        KC = AC ? PC.mipped : PC.unmipped;
      return (0, oC.i)(CC.wc.YV(), DC, {
        width: lC,
        height: aC,
        mipmaps: AC,
        samplingMode: KC,
        hasAlpha: !0
      })
    }

    function KC(CC) {
      (0, oC.T)(CC, !0, !CC.sampler.noMipmap)
    }

    function LC(CC) {
      return {
        diffuseTexture: CC,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: aC.p.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: aC.b.premultiplied,
        forceDepthWrite: !0
      }
    }

    function vC(CC, DC) {
      CC.diffuseTexture.sampler.noMipmap || (0, aC.s)(CC, PC.g, {
        lodBias: PC.d[DC]
      })
    }
  },
  40886: (CC, DC, lC) => {
    function oC(CC, DC) {
      return "object" === typeof CC && null !== CC ? Object.assign(CC, {
        startStep: DC
      }) : CC
    }

    function aC(CC) {
      return "object" === typeof CC && null !== CC && "startStep" in CC ? CC.startStep : null
    }
    lC.d(DC, {
      e: () => aC,
      h: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);