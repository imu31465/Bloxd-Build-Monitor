export const id = 286;
export const ids = [286];
export const modules = {
  40880: (ss, Qs, fs) => {
    var Ts = {
      "./cape_cow_cream.png": 29456,
      "./cape_cow_normal.png": 29459,
      "./cape_creator_level1.png": 29462,
      "./cape_creator_level2.png": 29465,
      "./cape_creator_level3.png": 29468,
      "./cape_none.png": 29476,
      "./cape_pig.png": 29481,
      "./cape_sheep.png": 29486,
      "./cape_super.png": 29488,
      "./cape_super_inverted.png": 29490,
      "./cape_youtuber.png": 29497
    };

    function ws(ss) {
      var Qs = Ds(ss);
      return fs(Qs)
    }

    function Ds(ss) {
      if (!fs.o(Ts, ss)) {
        var Qs = new Error("Cannot find module '" + ss + "'");
        throw Qs.code = "MODULE_NOT_FOUND", Qs
      }
      return Ts[ss]
    }
    ws.keys = function() {
      return Object.keys(Ts)
    }, ws.resolve = Ds, ss.exports = ws, ws.id = 40880
  },
  41227: (ss, Qs, fs) => {
    function Ts(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function ws(ss) {
      const Qs = ss.particles;
      return {
        opts: {
          texture: Qs.texture,
          gH: Qs.gH,
          minLifeTime: Qs.minLifeTime,
          maxLifeTime: Qs.maxLifeTime,
          minSize: Qs.minSize,
          maxSize: Qs.maxSize,
          minEmitPower: Qs.minEmitPower,
          maxEmitPower: Qs.maxEmitPower,
          emitRate: Qs.emitRate,
          gravity: Ts(Qs.gravity),
          dir1: Ts(Qs.dir1),
          dir2: Ts(Qs.dir2),
          colorGradients: Qs.colorGradients,
          blendMode: Qs.blendMode
        },
        half: [Qs.width / 2, Qs.height / 2, Qs.depth / 2]
      }
    }
    fs.d(Qs, {
      c: () => ws
    })
  },
  41205: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => vs,
      k: () => Fs,
      o: () => Ks
    });
    var Ts = fs(202);
    const ws = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Ds = "PetRoot";
    let Ks = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      ls = ws;
    new Map, new Map;

    function Fs(ss) {
      var Qs;
      return null !== (Qs = (0, Ts.b)(Ks, ss)) && void 0 !== Qs ? Qs : null
    }

    function vs(ss) {
      var Qs;
      return null !== (Qs = (0, Ts.b)(ls, ss)) && void 0 !== Qs ? Qs : null
    }
  },
  41231: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      f: () => ws,
      i: () => Ds
    });
    class Ts {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.vM = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(ss) {
        var Qs;
        const {
          feet: fs,
          heading: Ts,
          tuning: Ks
        } = ss, ls = Math.min(Math.max(ss.dt, 0), .1), {
          pose: Fs,
          vM: vs,
          target: Us
        } = this;
        if (this.started && ls > 0) {
          const ss = Math.hypot(fs[0] - this.lastFeet[0], fs[1] - this.lastFeet[1], fs[2] - this.lastFeet[2]);
          this.speed += (ss / ls - this.speed) * Math.min(ls / .15, 1)
        }
        this.lastFeet[0] = fs[0], this.lastFeet[1] = fs[1], this.lastFeet[2] = fs[2], this.stillS = this.speed > .3 ? 0 : this.stillS + ls;
        const Hs = this.stillS >= .6 ? "perched" : "flying";
        "flying" === Hs && "perched" === Fs.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += ls, Fs.mode = Hs;
        const as = Math.sin(Ts),
          Bs = Math.cos(Ts);
        "perched" === Hs ? (Ds(Us, fs, Ks.perchOffset, as, Bs), Us[1] += ss.headTopY - fs[1]) : (Ds(Us, fs, Ks.followOffset, as, Bs), Us[1] += ws(Ks, ss.timeS));
        const {
          pos: Os
        } = Fs, As = Math.hypot(Us[0] - Os[0], Us[1] - Os[1], Us[2] - Os[2]);
        if (!this.started || As > 8 || "perched" === Hs && (this.perchLocked || As < .05)) this.perchLocked = this.started && "perched" === Hs, Os[0] = Us[0], Os[1] = Us[1], Os[2] = Us[2], vs[0] = vs[1] = vs[2] = 0;
        else {
          const ss = Ks.followStiffness;
          for (let Qs = 0; Qs < 3; Qs++) vs[Qs] += (ss * ss * (Us[Qs] - Os[Qs]) - 2 * ss * vs[Qs]) * ls, Os[Qs] += vs[Qs] * ls
        }
        const Ms = Ts + Ks.yawOffset;
        var ys;
        return this.started ? Fs.yaw += ((ys = Ms - Fs.yaw) - 2 * Math.PI * Math.round(ys / (2 * Math.PI))) * Math.min(8 * ls, 1) : Fs.yaw = Ms, this.started = !0, Fs.seated = "perched" === Hs && this.perchLocked, Fs.clip = null === (Qs = Ks.clips) || void 0 === Qs ? void 0 : Qs[this.ND(Hs)], Fs
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      ND(ss) {
        return "perched" === ss ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function ws(ss, Qs) {
      return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * Qs)
    }

    function Ds(ss, Qs, fs, Ts, ws) {
      const [Ds, Ks, ls] = fs;
      ss[0] = Qs[0] + Ds * ws + ls * Ts, ss[1] = Qs[1] + Ks, ss[2] = Qs[2] - Ds * Ts + ls * ws
    }
  },
  41207: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts = fs(39044),
      ws = fs(39872);

    function Ds(ss, Qs) {
      var fs;
      ss.blendMode = Qs.blendMode, ss.minLifeTime = Qs.minLifeTime, ss.maxLifeTime = Qs.maxLifeTime, ss.minSize = Qs.minSize, ss.maxSize = Qs.maxSize, ss.minEmitPower = Qs.minEmitPower, ss.maxEmitPower = Qs.maxEmitPower;
      const Ds = null !== (fs = Qs.gravity) && void 0 !== fs ? fs : [0, 0, 0];
      ss.gravity = new Ts.rO(Ds[0], Ds[1], Ds[2]);
      for (const Ts of Qs.colorGradients) ss.addColorGradient(Ts.timeFraction, (0, ws.h)(Ts.minColor), Ts.maxColor ? (0, ws.h)(Ts.maxColor) : void 0)
    }
  },
  40810: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ns,
      f: () => Cs,
      j: () => Gs,
      n: () => hs,
      q: () => Zs,
      r: () => ns
    });
    var Ts = fs(340),
      ws = fs(40821),
      Ds = fs(4041),
      Ks = fs(4043),
      ls = fs(40814),
      Fs = fs(40817),
      vs = fs(20),
      Us = fs(106),
      Hs = fs(4169),
      as = fs(101),
      Bs = fs(125),
      Os = fs(34),
      As = fs(322),
      Ms = fs(5092),
      ys = fs(115);
    const es = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function ns(ss) {
      var Qs;
      const fs = null !== (Qs = Us.currentUrl.getSearchParam(ss)) && void 0 !== Qs ? Qs : Os.k.getItem(ss);
      return null === fs || void 0 === fs || "" === fs ? null : "0" !== fs && "false" !== fs && !1 !== fs && 0 !== fs
    }
    async function Ns(ss, Qs) {
      (0, Ds.u)(null);
      const fs = (0, Ks.n)((0, Ks.j)(Qs.useWebGpu, !0));
      (0, as.setWebGpuRequested)("lite" === fs.requested && (0, as.getWebGpuSupported)());
      const ls = (0, Ks.e)(fs.source);
      null !== ls && console.info(`Renderer: ${fs.requested} from ${ls}`), null !== fs.fallbackReason && console.warn(`Renderer: ${fs.fallbackReason}`);
      let Us = fs.fallbackReason;
      if ("webgl2" !== fs.choice) {
        const ls = await async function(ss, Qs, fs, Ks) {
          const ls = await (0, as.probeWebGpuAdapter)();
          if ("usable" !== ls) return (0, as.setWebGpuFallbackReason)(ls), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (fs && !0 !== Os.k.getItem(Ts.wc)) {
            if (!0 === Os.k.getItem(ys.G)) return (0, as.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), ys.b;
            if (await (0, As.o)(), (0, As.f)()) return (0, as.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), As.e
          }
          let Us = "load_failed";
          try {
            const {
              create: fs
            } = await (0, Ds.l)(Ks).load();
            Us = "start_failed";
            const Ts = vs.d.antiAliasingOnWebGpuAdapter((0, Bs.k)()),
              ws = (0, Fs.e)(ss),
              ls = (0, Fs.c)(ws, {
                size: ss => (0, Hs.k)(ws, ss)
              });
            return await fs(ss, {
              Gws: Ts,
              sceneDepth: Qs.sceneDepth,
              sunShadow: Qs.sunShadow,
              bufferSize: ls
            })
          } catch (Ms) {
            const ss = (0, ws.e)(Ms);
            (0, as.setWebGpuFallbackReason)(ss ? es[ss] : Us);
            const Qs = null === Ms || void 0 === Ms ? void 0 : Ms.fallbackReason;
            return "string" === typeof Qs ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Ms)}`), Qs) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Ms), "it failed to start (see the console)")
          }
        }(ss, Qs, "setting" === fs.source, fs.choice);
        if ("lite" === fs.choice && Os.k.setItem(ys.u, "string" === typeof ls), "string" !== typeof ls) return vs.d.followGameGpu((0, Bs.k)()), (0, as.setWebGpuFallbackReason)("none"), (0, Ks.r)(fs), (0, Ds.u)(ls), {
          lite: ls
        };
        Us = (0, Ks.b)(fs.choice, [ls]), ss.replaceWith(ss.cloneNode(!1))
      } else "lite" === fs.requested ? (0, as.setWebGpuFallbackReason)("load_failed") : "default" === fs.source && Qs.webGpuDefaultOffReason ? (0, as.setWebGpuFallbackReason)(Qs.webGpuDefaultOffReason) : (0, as.setWebGpuFallbackReason)("not_requested");
      return (0, Ks.r)({
        ...fs,
        choice: "webgl2",
        fallbackReason: Us
      }), vs.d.followGameGpu(null), {
        lite: null
      }
    }

    function cs() {
      return Promise.all([fs.e(296), fs.e(297), fs.e(294), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(306), fs.e(316), fs.e(305), fs.e(299), fs.e(300), fs.e(284), fs.e(0)]).then((() => fs(54382)))
    }
    async function Gs() {
      return (await cs()).createSceneParticleSystem
    }
    async function Cs() {
      Promise.all([fs.e(296), fs.e(626)]).then((() => fs(54464))).then((ss => {
        ss.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [ss, Qs] = await Promise.all([cs(), Promise.all([fs.e(296), fs.e(297), fs.e(294), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(306), fs.e(316), fs.e(305), fs.e(299), fs.e(300), fs.e(284), fs.e(0)]).then((() => fs(54481))), Promise.all([fs.e(296), fs.e(297), fs.e(294), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(306), fs.e(316), fs.e(305), fs.e(299), fs.e(300), fs.e(284), fs.e(0)]).then((() => fs(43341)))]);
      return (0, ls.g)(Qs.SkyMaterial), ss.default
    }

    function ks(ss) {
      return "lite" === (0, Ks.n)((0, Ks.j)(ss, !1)).choice && (0, as.getWebGpuSupported)() && !Os.k.getItem(ys.u)
    }

    function hs(ss) {
      ks(ss) || Cs().catch((ss => {
        console.warn("Failed to prefetch noa's Babylon backend.", ss)
      }))
    }

    function Zs(ss) {
      (0, Ms.f)((() => {
        ks(ss) ? (0, Ds.i)().load().catch((ss => {
          console.warn("Failed to prefetch the Lite renderer.", ss)
        })) : hs(ss)
      }))
    }
  },
  40817: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      e: () => Ks
    });
    var Ts = fs(20),
      ws = fs(35648),
      Ds = fs(4169);

    function Ks(ss) {
      var Qs;
      return null !== (Qs = ss.parentElement) && void 0 !== Qs ? Qs : ss
    }

    function ls(ss, Qs) {
      if (ss.clientWidth <= 0 || ss.clientHeight <= 0 || ws.e.isHeld()) return null;
      const fs = (0, Ds.m)(),
        [Ks, ls] = Qs.size(fs);
      return (0, Ds.t)(Ks, ls, fs, Ts.d.get("clientEscMenuOptions").pixelScale)
    }
  },
  40947: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      c: () => ws
    });
    const Ts = 2.2;

    function ws(ss) {
      let Qs = 0;
      return ss > 5 && (Qs = .12 * Math.min(ss - 5, 15), ss > 20 && (Qs += .01 * (ss - 20))), 1.4 + Qs
    }
  },
  40932: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => as,
      e: () => Ks,
      i: () => ls,
      m: () => Ds,
      p: () => Bs,
      t: () => Fs,
      w: () => Us,
      z: () => vs
    });
    var Ts = fs(39044),
      ws = fs(39326);
    const Ds = 0,
      Ks = 1,
      ls = 18;

    function Fs(ss) {
      return !1 !== ss && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function vs(ss, Qs) {
      return null !== ss && void 0 !== ss ? ss : Qs
    }

    function Us(ss, Qs, fs) {
      return Qs && !fs ? Math.max(1, ss / ls) : 1
    }
    const Hs = new WeakMap;

    function as(ss, Qs, fs, ws) {
      const Ds = ss.YC.MTs(fs),
        Ks = Ds.offset;
      Ks[0] = Ks[1] = Ks[2] = 0;
      const ls = ss.YC.MTs(Qs);
      if (ws || !ls || !Ds.mesh.isEnabled() || !Ds.mesh.isVisible) return 1;
      const Fs = ss.YC.E_(fs).K4,
        vs = ss.camera.O4(),
        Us = ss.camera.w6(),
        as = vs[0] - Fs[0],
        Bs = vs[1] - Fs[1],
        Os = vs[2] - Fs[2];
      if (-(Us[0] * as + Us[1] * Bs + Us[2] * Os) <= 0 || Math.hypot(as, Bs, Os) < .1) return 1;
      const As = ss.jH.Rm().getFrameId();
      let Ms = Hs.get(ls);
      if (Ms || (Ms = {
          frame: -1,
          minimum: new Ts.rO,
          maximum: new Ts.rO,
          valid: !1
        }, Hs.set(ls, Ms)), Ms.frame !== As)
        if (Ms.frame = As, ls.rws) Ms.valid = ss.jH.KV.getObjectBounds(ls.lV, Ms.minimum, Ms.maximum);
        else {
          Ms.minimum.yQs(1 / 0), Ms.maximum.yQs(-1 / 0), Ms.valid = !1;
          const ss = [ls.mesh, ...ls.mesh.getChildMeshes(!1)];
          for (const Qs of ss) {
            if (!("getTotalVertices" in Qs) || !Qs.isEnabled() || !Qs.isVisible || !Qs.getTotalVertices()) continue;
            Qs.computeWorldMatrix();
            const ss = Qs.XV().boundingBox;
            Ms.minimum.minimizeInPlace(ss.minimumWorld), Ms.maximum.maximizeInPlace(ss.maximumWorld), Ms.valid = !0
          }
        } if (!Ms.valid) return 1;
      const ys = function(ss, Qs, fs, Ts, ws) {
        const Ds = Qs[0] - ss[0],
          Ks = Qs[1] - ss[1],
          ls = Qs[2] - ss[2],
          Fs = Math.hypot(Ds, Ks, ls),
          vs = -(ws[0] * Ds + ws[1] * Ks + ws[2] * ls);
        if (Fs < .1 || vs <= 0) return 0;
        const Us = (Math.abs(ws[0]) * (Ts.x - fs.x) + Math.abs(ws[1]) * (Ts.y - fs.y) + Math.abs(ws[2]) * (Ts.z - fs.z)) / 2,
          Hs = -(ws[0] * ((fs.x + Ts.x) / 2 - ss[0]) + ws[1] * ((fs.y + Ts.y) / 2 - ss[1]) + ws[2] * ((fs.z + Ts.z) / 2 - ss[2]));
        return Math.max(0, Math.min((Hs + Us + .01) / vs, 2 * Us / vs, 1 - .1 / vs))
      }(Fs, vs, Ms.minimum, Ms.maximum, ss.camera.w6());
      for (let Ts = 0; Ts < 3; Ts++) Ks[Ts] = (vs[Ts] - Fs[Ts]) * ys;
      return 1 - ys
    }

    function Bs(ss, Qs) {
      const {
        mesh: fs,
        offset: Ts
      } = ss.YC.MTs(Qs), Ds = ss.YC.E_(Qs).K4, Ks = Ds[0] + Ts[0], ls = Ds[1] + Ts[1], Fs = Ds[2] + Ts[2];
      (0, ws.t)(fs, Ks, ls, Fs)
    }
  },
  40871: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => as
    });
    var Ts = fs(39178),
      ws = fs(39291),
      Ds = fs(39274),
      Ks = fs(39195),
      ls = fs(39181);

    function Fs(ss) {
      return `\n\t\t\t\t${(0,ls.z)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, ls.F)(ss, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, ls.F)(ss, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, ls.o)(ss, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function vs(ss, Qs) {
      let fs = (0, ls.Gb)(ss, "skele" + (Qs - 1));
      for (let ws = Qs - 2; ws >= 0; ws--) fs = (0, ls.xb)(ss, `boneIdx == ${ws}`, (0, ls.Gb)(ss, `skele${ws}`), fs);
      const Ts = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,ls.F)(ss,"int","boneIdx",(0,ls.Cb)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,ls.F)(ss,"vec3","bone",fs)}\n\t\t\t\t${(0,ls.F)(ss,"vec2","pivot",(0,ls.o)(ss,"vec2","0.0",`${(0,ls.Mb)(ss,"position")}.z`))}\n\t\t\t\t${(0,ls.fb)(ss)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Ts}));`:`positionUpdated.yz += ${Ts};`}\n\t\t`
    }

    function Us(ss) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,ls.o)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Hs = {
        x: 0,
        y: 0,
        z: 0,
        sH(ss, Qs) {
          return this.x = ss[Qs], this.y = ss[Qs + 1], this.z = ss[Qs + 2], this
        }
      },
      as = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ss, Qs) => ({
          ...(0, Ts.c)("CAPE"),
          BLOXD_CAPE_BONES: `${ss}`,
          BLOXD_CAPE_MAX_Y: (0, ws.rb)(Qs)
        }),
        getUniforms(ss) {
          return (0, Ds.b)(function(ss) {
            const Qs = [];
            for (let fs = 0; fs < ss; fs++) Qs.push({
              name: `skele${fs}`,
              type: "highp vec3"
            });
            return Qs
          }(this.skeleLen), "vertex", ss)
        },
        bind(ss) {
          for (let Qs = 0; Qs < this.skeleLen; Qs++) ss.updateVector3(`skele${Qs}`, Hs.sH(this.skele, 3 * Qs))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ss, Qs) {
          return "vertex" !== ss ? null : {
            CUSTOM_VERTEX_DEFINITIONS: Fs(Qs),
            CUSTOM_VERTEX_UPDATE_POSITION: vs(Qs, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Us(Qs)
          }
        }
      };
    (0, Ks.n)(as)
  },
  40766: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Us,
      f: () => Hs
    });
    var Ts = fs(39178),
      ws = fs(39274),
      Ds = fs(39181),
      Ks = fs(39195);
    const ls = "bloxdTextLodBias",
      Fs = [{
        name: ls,
        type: "float"
      }],
      vs = "bloxdTextSample",
      Us = {
        planes: -.5,
        boards: -.5
      },
      Hs = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Ts.c)("TEXT_SAMPLER"),
        getUniforms: ss => (0, ws.b)(Fs, "fragment", ss),
        bind(ss) {
          ss.updateFloat(ls, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ss, Qs) {
          if ("fragment" !== ss) return null;
          const fs = (0, Ds.O)(Qs, `vec4 ${vs}(sampler2D s, vec2 uv, float bias)`, `fn ${vs}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Ts = (0, Ds.O)(Qs, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            ws = `${(0,Ds.bb)(Qs,"vDiffuseUV")} + uvOffset`,
            Ks = (0, Ds.O)(Qs, `${vs}(diffuseSampler, ${ws}, ${(0,Ds.Gb)(Qs,ls)})`, `${vs}(diffuseSampler, diffuseSamplerSampler, ${ws}, ${(0,Ds.Gb)(Qs,ls)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${fs} {\n\t\t\t\t\t${(0,Ds.F)(Qs,"vec4","texel",Ts)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Ds.o)(Qs,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Ds.o)(Qs,"vec3","0.0")}, ${(0,Ds.o)(Qs,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Ds.J)(Qs)]: `baseColor = ${Ks};`
          }
        }
      };
    (0, Ks.n)(Hs)
  },
  40814: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      g: () => ls,
      h: () => Fs
    });
    var Ts = fs(39322),
      ws = fs(39212);
    const Ds = new Set;
    let Ks = null;

    function ls(ss) {
      Ks = ss
    }

    function Fs(ss) {
      if (!Ks) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new Ks("sky", ss)
    }

    function vs(ss, Qs, fs) {
      if (!(0, Ts.f)(ss)) return void ss.material.forceCompilation(ss, Qs);
      const Ks = () => {
        if (ss.bZ()) return void Ds.delete(ss);
        const Ts = (0, ws.ab)(ss.material);
        if (![null === Ts || void 0 === Ts ? void 0 : Ts.diffuseTexture, null === Ts || void 0 === Ts ? void 0 : Ts.opacityTexture, null === Ts || void 0 === Ts ? void 0 : Ts.emissiveTexture, null === Ts || void 0 === Ts ? void 0 : Ts.reflectionTexture].every((ss => !ss || fs.prepareTexture(ss)))) return Ds.add(ss), void setTimeout(Ks, 16);
        Ds.delete(ss), Qs()
      };
      Ks()
    }
  },
  40929: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => BQ,
      e: () => Es,
      f: () => ms,
      g: () => Ss,
      i: () => Ys,
      j: () => aQ,
      k: () => lQ,
      n: () => KQ,
      q: () => zs,
      s: () => Ps,
      u: () => gs,
      y: () => wQ
    });
    var Ts = fs(1260),
      ws = fs(1326),
      Ds = fs(340),
      Ks = fs(1508),
      ls = fs(5513),
      Fs = fs(5542),
      vs = fs(2438),
      Us = fs(39237),
      Hs = fs(39230),
      as = fs(39909),
      Bs = fs(39532),
      Os = fs(39366),
      As = fs(39161),
      Ms = fs(40932),
      ys = fs(39934),
      es = fs(40764),
      ns = fs(39203),
      Ns = fs(39307),
      cs = fs(641),
      Gs = fs(1335),
      Cs = fs(2153),
      ks = fs(2265),
      hs = fs(4608),
      Zs = fs(4600),
      Ls = fs(2207),
      ds = fs(20),
      ts = fs(10207),
      rs = fs(5493),
      us = fs(5520),
      Is = fs(5527),
      ps = fs(38009);
    const xs = Object.create(null),
      qs = Object.create(null),
      ms = {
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
      is = {
        text: ss => `bolder ${ss}px 'Jetbrains Mono'`
      },
      Vs = 41,
      Es = {
        icon: ks.d,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function zs(ss, Qs) {
      return ss.flatMap((ss => {
        var fs;
        if ("object" === typeof ss && "chatTag" in ss) return [ss];
        if (bs(ss)) return [ss];
        if ((0, Ds.Pb)(ss)) return [{
          str: ""
        }];
        if ((0, Ds.Nb)(ss)) {
          const fs = (0, ts.d)(ss.action);
          if (fs) {
            var Ks;
            const Ts = ss.style;
            return [{
              icon: (0, ts.g)(fs),
              style: {
                fontSize: null !== (Ks = null === Ts || void 0 === Ts ? void 0 : Ts.fontSize) && void 0 !== Ks ? Ks : `${Qs}px`,
                opacity: null === Ts || void 0 === Ts ? void 0 : Ts.opacity
              }
            }]
          }
          const Ts = (0, Ls.o)(ss.action, ds.d.get("isTouchScreen")),
            ws = (0, Ls.m)(ss.action);
          null === Ts && null === ws && console.warn(`No key binding found for action: ${ss.action}`), ss = {
            str: null !== Ts && void 0 !== Ts ? Ts : (0, Ls.l)(ws),
            style: ss.style
          }
        }
        let ls;
        return ls = "string" !== typeof ss && "str" in ss ? ss : {
            str: ss
          }, null !== (fs = ls.style) && void 0 !== fs && fs.fontSize ? ls.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : ls.style ? ls.style.fontSize = `${Qs}px` : ls.style = {
            fontSize: `${Qs}px`
          },
          function(ss) {
            if ("object" !== typeof ss.str || !("translationKey" in ss.str)) return [ss];
            const Qs = ws.e.get().getCurrentLanguageCode(),
              fs = (0, Ts.u)(ss.str.params, Cs.d.shown),
              Ds = (0, Ts.z)(Qs, ss.str.translationKey, fs);
            if (Ds.every((ss => "string" === typeof ss))) return [ss];
            return Ds.map((Qs => "string" === typeof Qs ? {
              str: Qs,
              style: ss.style
            } : {
              icon: Qs.icon,
              style: {
                fontSize: ss.style.fontSize,
                opacity: ss.style.opacity
              }
            }))
          }(ls)
      }))
    }

    function Ys(ss) {
      const Qs = Object.keys(ss).length;
      return {
        width: ms.EFFECT_ICON_SIZE * Qs,
        height: Qs > 0 ? ms.EFFECT_ICON_SIZE : 0
      }
    }

    function gs(ss) {
      return ss && void 0 !== ss.str
    }

    function bs(ss) {
      return ss && "object" === typeof ss && "icon" in ss && !("mainRGB" in ss)
    }

    function Ws(ss) {
      return ss && "object" === typeof ss && "mainRGB" in ss
    }

    function Xs(ss) {
      var Qs, fs;
      const Ts = null !== (Qs = gs(ss) ? null === (fs = ss.style) || void 0 === fs ? void 0 : fs.fontSize : void 0) && void 0 !== Qs ? Qs : `${ms.DEFAULT_FONT_SIZE}px`;
      return is.text(Number(Ts.replace("px", "")))
    }

    function Rs(ss) {
      var Qs;
      const fs = null !== (Qs = Object.hasOwn(ps.c, ss) ? ps.c[ss] : null) && void 0 !== Qs ? Qs : (0, Ks.d)(ss, (0, Ks.k)(ss));
      return fs || console.warn(`Unknown rank icon "${ss}" \u2014 not in the bundled Font Awesome subset.`), fs
    }

    function Ps(ss) {
      return Ws(ss) ? "" : os(ss)
    }

    function os(ss) {
      if (!gs(ss)) return "";
      if ("string" === typeof ss.str) return ss.str;
      if ("translationKey" in ss.str) {
        const Qs = ws.e.get().getCurrentLanguageCode(),
          fs = (0, Ts.u)(ss.str.params, Cs.d.shown);
        return (0, Ts.A)(Qs, ss.str.translationKey, fs)
      }
      return "entityName" in ss.str ? (0, Gs.g)(ss.str.entityName, Cs.d.shown) : ""
    }

    function Ss(ss, Qs) {
      if ((0, cs.O)(ss) || 0 === ss.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let fs = 0;
      for (const Ks of ss) {
        const ss = HQ(Ks);
        fs = Math.max(fs, ss)
      }
      const Ts = fs + ms.VERTICAL_PADDING,
        ws = [];
      let Ds = 0;
      Ds += fQ(void 0, ss[0]);
      for (let Ks = 0; Ks < ss.length; Ks++) {
        const fs = ss[Ks],
          Ts = {
            x: Ds,
            width: 0
          };
        Ds += sQ(fs, Qs), Ds += fQ(fs, ss[Ks + 1]), Ts.width = Ds - Ts.x, ws.push(Ts)
      }
      return {
        width: Ds,
        height: Ts,
        sizeCache: ws
      }
    }

    function sQ(ss, Qs) {
      if (bs(ss)) return HQ(ss);
      if (Ws(ss)) return function(ss) {
        const Qs = Rs(ss);
        if (!Qs) return Vs;
        const [fs, Ts] = Qs.icon;
        return Vs * (fs / Ts)
      }(ss.icon) + ms.HORIZONTAL_PADDING;
      const fs = Xs(ss);
      return function(ss, Qs, fs) {
        return fs.font = Qs, fs.measureText(ss).width
      }(os(ss), fs, Qs)
    }

    function QQ(ss) {
      return gs(ss) || bs(ss)
    }

    function fQ(ss, Qs) {
      const fs = QQ(ss),
        Ts = QQ(Qs);
      return void 0 === ss && !Ts || !fs && void 0 === Qs ? 0 : fs !== Ts ? .5 * ms.HORIZONTAL_PADDING : 0
    }
    let TQ;

    function wQ() {
      return TQ ??= document.createElement("canvas").getContext("2d"), TQ
    }
    const DQ = () => 0;

    function KQ(ss, Qs, fs, Ts, ws) {
      let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DQ;
      Qs += fQ(void 0, ss[0]);
      for (let Ks = 0; Ks < ss.length; Ks++) {
        const ls = ss[Ks],
          Fs = lQ(ls, Qs, fs, Ts, ws, void 0, Ds);
        Qs += 0 === Fs ? 0 : Fs + fQ(ls, ss[Ks + 1])
      }
    }

    function lQ(ss, Qs, fs, Ts, ws, Ks) {
      var Hs;
      let as = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : DQ;
      if (bs(ss)) {
        const Ts = HQ(ss);
        return function(ss, Qs, fs, Ts, ws) {
          var Ds;
          let Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DQ;
          const Hs = (0, Us.k)(ws);
          fs += ms.VERTICAL_PADDING / 2;
          const as = Ks(),
            Bs = (0, ts.n)(ss.icon),
            Os = ss => {
              if (as === Ks())
                if (Hs.imageSmoothingEnabled = Bs, Bs && ss.width > ss.height) {
                  const ws = Ts * ss.height / ss.width;
                  Hs.drawImage(ss, Qs, fs + (Ts - ws) / 2, Ts, ws)
                } else Hs.drawImage(ss, Qs, fs, Ts, Ts)
            };
          if (qs[ss.icon]) return void Os(qs[ss.icon]);
          if (xs[ss.icon]) {
            const Qs = xs[ss.icon];
            if (Qs.complete) return void Os(Qs)
          }
          const As = (0, rs.j)(ss.icon, Ts);
          if (As) return void Os(As);
          const Ms = function(ss) {
              const Qs = (0, ts.k)(ss);
              if (null !== Qs) return {
                url: Qs,
                type: "padGlyph"
              };
              if (ls.e.includes(ss)) return {
                url: Zs.d.getTexture(ss, hs.i.ICON).url,
                type: "ingameIcon"
              };
              {
                var fs;
                const Qs = null === (fs = vs.j.itemsClient[ss]) || void 0 === fs ? void 0 : fs.type;
                return UQ.includes(Qs) ? (console.error(new Error(`Invalid icon type ${Qs} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, us.c)(Qs) ? {
                  url: "",
                  type: Qs
                } : "GrayscaleArmour" === Qs || Fs.d[ss] ? {
                  url: (0, Is.g)(ss),
                  type: Qs,
                  tint: (0, Fs.g)(ss)
                } : {
                  url: (0, Is.g)(ss),
                  type: Qs
                }
              }
            }(ss.icon),
            ys = Ms.tint;
          let ns = Ms.url;
          if ((0, us.c)(null === (Ds = vs.j.itemsClient[ss.icon]) || void 0 === Ds ? void 0 : Ds.type)) {
            const Qs = ss.icon;
            if (!vs.j.itemsClient[Qs].itemTexture) return void(0, rs.h)(Qs, Ts).then((ss => {
              Os(ss), (0, es.l)(ws)
            }), (() => {}));
            ns = (0, Is.g)(Qs)
          }
          if (!ns) return;
          const Ns = new Image;
          Bs && (Ns.crossOrigin = "anonymous");
          if (Ns.src = ns, ys) return void(Ns.onload = () => {
            const Qs = function(ss, Qs) {
              let [fs, Ts, ws] = Qs;
              const Ds = document.createElement("canvas");
              Ds.width = ss.naturalWidth, Ds.height = ss.naturalHeight;
              const Ks = Ds.getContext("2d", {
                willReadFrequently: !0
              });
              return Ks.drawImage(ss, 0, 0), Ks.globalCompositeOperation = "multiply", Ks.fillStyle = `rgb(${fs}, ${Ts}, ${ws})`, Ks.fillRect(0, 0, Ds.width, Ds.height), Ks.globalCompositeOperation = "destination-in", Ks.drawImage(ss, 0, 0), Ds
            }(Ns, ys);
            qs[ss.icon] = Qs, Os(Qs), (0, es.l)(ws)
          });
          xs[ss.icon] = Ns, Ns.onload = () => {
            Os(Ns), (0, es.l)(ws)
          }
        }(ss, Qs, fs, Ts, ws, as), Ts
      }
      const Bs = (0, Us.k)(ws);
      if (Ws(ss)) {
        const ws = null !== Ks && void 0 !== Ks ? Ks : sQ(ss, Bs);
        return function(ss, Qs, fs, Ts, ws, Ds) {
          var Ks, ls;
          Ds.fillStyle = ss.mainRGB, Ds.fillRect(Qs, fs, Ts, ws);
          const Fs = Rs(ss.icon);
          if (!Fs) return;
          const vs = (null === (Ks = ss.nameTag) || void 0 === Ks ? void 0 : Ks.iconRGB) || "white",
            Us = (null === (ls = ss.nameTag) || void 0 === ls ? void 0 : ls.iconShadowRGB) || "black",
            [Hs, as, , , Bs] = Fs.icon,
            Os = "string" === typeof Bs ? Bs : Bs.join(" "),
            As = Vs / as,
            Ms = Qs + (Ts - Hs * As) / 2,
            ys = fs + (ws - Vs) / 2,
            es = new Path2D(Os),
            ns = Ds;
          for (const Ns of [-1, 1])
            for (const ss of [-1, 1]) FQ(ns, es, Ms + ms.TEXT_SHADOW_WIDTH * Ns, ys + ms.TEXT_SHADOW_WIDTH * ss, As, Us);
          FQ(ns, es, Ms, ys, As, vs)
        }(ss, Qs, fs, ws, Ts, Bs), ws
      }
      const Os = os(ss);
      if (0 === Os.length) return 0;
      const As = Xs(ss);
      Bs.font = As;
      const Ms = null !== Ks && void 0 !== Ks ? Ks : sQ(ss, Bs),
        ys = gs(ss) && null !== (Hs = (0, Ds.nc)(ss.style)) && void 0 !== Hs ? Hs : "white";
      let ns = fs + Ts;
      return ns -= ms.VERTICAL_PADDING, ns += gs(ss) ? 5 : 0,
        function(ss, Qs, fs, Ts, ws, Ds, Ks) {
          let ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : ms.TEXT_SHADOW_WIDTH;
          for (const Fs of [-1, 1])
            for (const ws of [-1, 1]) vQ(Ks, ss, Qs + ls * Fs, fs + ls * ws, Ts, Ds);
          vQ(Ks, ss, Qs, fs, Ts, ws)
        }(Os, Qs, ns, As, ys, "black", Bs), Ms
    }

    function FQ(ss, Qs, fs, Ts, ws, Ds) {
      ss.save(), ss.translate(fs, Ts), ss.scale(ws, ws), ss.fillStyle = Ds, ss.fill(Qs), ss.restore()
    }

    function vQ(ss, Qs, fs, Ts, ws, Ds) {
      ss.font = ws, ss.fillStyle = Ds, ss.fillText(Qs, fs, Ts)
    }
    const UQ = ["Gun"];

    function HQ(ss) {
      if (gs(ss) || bs(ss)) {
        var Qs, fs;
        const Ts = null !== (Qs = null === (fs = ss.style) || void 0 === fs ? void 0 : fs.fontSize) && void 0 !== Qs ? Qs : `${ms.DEFAULT_FONT_SIZE}px`;
        return Number(Ts.replace("px", "")) || ms.DEFAULT_FONT_SIZE
      }
      return ms.DEFAULT_FONT_SIZE
    }

    function aQ(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Ks = ss.jH.Rm(),
        ls = (0, es.g)(ss, `${fs}Tex`, Ts, ws, {
          mipped: Hs.h.nearestLinearMipLinear,
          unmipped: Hs.h.nearestLinearMipNearest
        }),
        Fs = (0, as.k)(ss.jH, fs, (0, Bs.i)({
          width: 1,
          height: 1
        }));
      Fs.metadata = new ss.jH.VA, Fs.metadata[Os.F] = !0, Fs.billboardMode = As.b.BILLBOARDMODE_ALL, Fs.renderingGroupId = Ms.e;
      const vs = ss.YC.add([0, 0, 0], 1, 1, Fs, [0, 0, 0]);
      let Us;
      ss.YC.JV(vs, ss.YC.names.mC, {
        aO: Qs
      });
      const {
        mirror: cs
      } = (0, ns.c)({
        name: `${fs}Mat`,
        qA: Ks,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, es.i)(ls)
        },
        features: Qs => {
          (0, es.c)(Qs, "planes"), Us = (0, Ns.b)(Qs, ss.jH, Ds ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return Fs.material = cs, Ds ? ss.YC.MTs(vs).cvs = !1 : (0, ys.e)(Fs), Fs.sV.add((() => {
        cs.dispose(!1, !0)
      })), {
        planeEId: vs,
        plane: Fs,
        texture: ls,
        lightState: Us
      }
    }

    function BQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ws = (0, Ms.t)(Qs, fs, Ts);
      return ss.renderingGroupId = ws ? Ms.e : Ms.m, ws
    }
  },
  40764: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => vs,
      g: () => Ks,
      i: () => Fs,
      l: () => ls
    });
    var Ts = fs(39237),
      ws = fs(39212),
      Ds = fs(40766);

    function Ks(ss, Qs, fs, ws, Ds) {
      const Ks = function(ss) {
          return !ss.jH.engine.needPOTTextures
        }(ss),
        ls = Ks ? Ds.mipped : Ds.unmipped;
      return (0, Ts.m)(ss.jH.Rm(), Qs, {
        width: fs,
        height: ws,
        mipmaps: Ks,
        samplingMode: ls,
        hasAlpha: !0
      })
    }

    function ls(ss) {
      (0, Ts.I)(ss, !0, !ss.sampler.noMipmap)
    }

    function Fs(ss) {
      return {
        diffuseTexture: ss,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: ws.n.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: ws.c.premultiplied,
        forceDepthWrite: !0
      }
    }

    function vs(ss, Qs) {
      ss.diffuseTexture.sampler.noMipmap || (0, ws.r)(ss, Ds.f, {
        lodBias: Ds.e[Qs]
      })
    }
  },
  40821: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return "object" === typeof ss && null !== ss ? Object.assign(ss, {
        startStep: Qs
      }) : ss
    }

    function ws(ss) {
      return "object" === typeof ss && null !== ss && "startStep" in ss ? ss.startStep : null
    }
    fs.d(Qs, {
      e: () => ws,
      i: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);