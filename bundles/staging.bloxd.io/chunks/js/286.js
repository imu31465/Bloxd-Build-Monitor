export const id = 286;
export const ids = [286];
export const modules = {
  41538: (xx, Hx, Ox) => {
    function rx(xx) {
      return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
    }

    function Kx(xx) {
      const Hx = xx.particles;
      return {
        opts: {
          texture: Hx.texture,
          ji: Hx.ji,
          minLifeTime: Hx.minLifeTime,
          maxLifeTime: Hx.maxLifeTime,
          minSize: Hx.minSize,
          maxSize: Hx.maxSize,
          minEmitPower: Hx.minEmitPower,
          maxEmitPower: Hx.maxEmitPower,
          emitRate: Hx.emitRate,
          gravity: rx(Hx.gravity),
          dir1: rx(Hx.dir1),
          dir2: rx(Hx.dir2),
          colorGradients: Hx.colorGradients,
          blendMode: Hx.blendMode
        },
        half: [Hx.width / 2, Hx.height / 2, Hx.depth / 2]
      }
    }
    Ox.d(Hx, {
      d: () => Kx
    })
  },
  41511: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      f: () => Sx,
      h: () => tx,
      i: () => cx
    });
    var rx = Ox(224);
    const Kx = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      hx = "PetRoot";
    let cx = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Jx = Kx;
    new Map, new Map;

    function tx(xx) {
      var Hx;
      return null !== (Hx = (0, rx.b)(cx, xx)) && void 0 !== Hx ? Hx : null
    }

    function Sx(xx) {
      var Hx;
      return null !== (Hx = (0, rx.b)(Jx, xx)) && void 0 !== Hx ? Hx : null
    }
  },
  41544: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx,
      f: () => Kx,
      h: () => hx
    });
    class rx {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.sN = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(xx) {
        var Hx;
        const {
          feet: Ox,
          heading: rx,
          tuning: cx
        } = xx, Jx = Math.min(Math.max(xx.dt, 0), .1), {
          pose: tx,
          sN: Sx,
          target: Dx
        } = this;
        if (this.started && Jx > 0) {
          const xx = Math.hypot(Ox[0] - this.lastFeet[0], Ox[1] - this.lastFeet[1], Ox[2] - this.lastFeet[2]);
          this.speed += (xx / Jx - this.speed) * Math.min(Jx / .15, 1)
        }
        this.lastFeet[0] = Ox[0], this.lastFeet[1] = Ox[1], this.lastFeet[2] = Ox[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Jx;
        const ox = this.stillS >= .6 ? "perched" : "flying";
        "flying" === ox && "perched" === tx.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Jx, tx.mode = ox;
        const ix = Math.sin(rx),
          Xx = Math.cos(rx);
        "perched" === ox ? (hx(Dx, Ox, cx.perchOffset, ix, Xx), Dx[1] += xx.headTopY - Ox[1]) : (hx(Dx, Ox, cx.followOffset, ix, Xx), Dx[1] += Kx(cx, xx.timeS));
        const {
          pos: Ix
        } = tx, jx = Math.hypot(Dx[0] - Ix[0], Dx[1] - Ix[1], Dx[2] - Ix[2]);
        if (!this.started || jx > 8 || "perched" === ox && (this.perchLocked || jx < .05)) this.perchLocked = this.started && "perched" === ox, Ix[0] = Dx[0], Ix[1] = Dx[1], Ix[2] = Dx[2], Sx[0] = Sx[1] = Sx[2] = 0;
        else {
          const xx = cx.followStiffness;
          for (let Hx = 0; Hx < 3; Hx++) Sx[Hx] += (xx * xx * (Dx[Hx] - Ix[Hx]) - 2 * xx * Sx[Hx]) * Jx, Ix[Hx] += Sx[Hx] * Jx
        }
        const Nx = rx + cx.yawOffset;
        var Ax;
        return this.started ? tx.yaw += ((Ax = Nx - tx.yaw) - 2 * Math.PI * Math.round(Ax / (2 * Math.PI))) * Math.min(8 * Jx, 1) : tx.yaw = Nx, this.started = !0, tx.seated = "perched" === ox && this.perchLocked, tx.clip = null === (Hx = cx.clips) || void 0 === Hx ? void 0 : Hx[this.Nh(ox)], tx
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      Nh(xx) {
        return "perched" === xx ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Kx(xx, Hx) {
      return xx.bobAmplitude * Math.sin(2 * Math.PI * xx.bobHz * Hx)
    }

    function hx(xx, Hx, Ox, rx, Kx) {
      const [hx, cx, Jx] = Ox;
      xx[0] = Hx[0] + hx * Kx + Jx * rx, xx[1] = Hx[1] + cx, xx[2] = Hx[2] - hx * rx + Jx * Kx
    }
  },
  41515: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx
    });
    var rx = Ox(39424),
      Kx = Ox(40224);

    function hx(xx, Hx) {
      var Ox;
      xx.blendMode = Hx.blendMode, xx.minLifeTime = Hx.minLifeTime, xx.maxLifeTime = Hx.maxLifeTime, xx.minSize = Hx.minSize, xx.maxSize = Hx.maxSize, xx.minEmitPower = Hx.minEmitPower, xx.maxEmitPower = Hx.maxEmitPower;
      const hx = null !== (Ox = Hx.gravity) && void 0 !== Ox ? Ox : [0, 0, 0];
      xx.gravity = new rx.hj(hx[0], hx[1], hx[2]);
      for (const rx of Hx.colorGradients) xx.addColorGradient(rx.timeFraction, (0, Kx.k)(rx.minColor), rx.maxColor ? (0, Kx.k)(rx.maxColor) : void 0)
    }
  },
  41129: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ax,
      h: () => Wx,
      i: () => zx,
      k: () => Fx,
      m: () => ux,
      o: () => Tx
    });
    var rx = Ox(390),
      Kx = Ox(41138),
      hx = Ox(4121),
      cx = Ox(4125),
      Jx = Ox(41131),
      tx = Ox(41136),
      Sx = Ox(17),
      Dx = Ox(107),
      ox = Ox(4249),
      ix = Ox(99),
      Xx = Ox(136),
      Ix = Ox(29),
      jx = Ox(369),
      Nx = Ox(5125),
      Ax = Ox(120);
    const fx = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function Tx(xx) {
      var Hx;
      const Ox = null !== (Hx = Dx.currentUrl.getSearchParam(xx)) && void 0 !== Hx ? Hx : Ix.g.getItem(xx);
      return null === Ox || void 0 === Ox || "" === Ox ? null : "0" !== Ox && "false" !== Ox && !1 !== Ox && 0 !== Ox
    }
    async function ax(xx, Hx) {
      (0, hx.y)(null);
      const Ox = (0, cx.q)((0, cx.m)(Hx.useWebGpu, !0));
      (0, ix.setWebGpuRequested)("lite" === Ox.requested && (0, ix.getWebGpuSupported)());
      const Jx = (0, cx.f)(Ox.source);
      null !== Jx && console.info(`Renderer: ${Ox.requested} from ${Jx}`), null !== Ox.fallbackReason && console.warn(`Renderer: ${Ox.fallbackReason}`);
      let Dx = Ox.fallbackReason;
      if ("webgl2" !== Ox.choice) {
        const Jx = await async function(xx, Hx, Ox, cx) {
          const Jx = await (0, ix.probeWebGpuAdapter)();
          if ("usable" !== Jx) return (0, ix.setWebGpuFallbackReason)(Jx), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (Ox && !0 !== Ix.g.getItem(rx.bc)) {
            if (!0 === Ix.g.getItem(Ax.E)) return (0, ix.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), Ax.d;
            if (await (0, jx.o)(), (0, jx.i)()) return (0, ix.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), jx.e
          }
          let Dx = "load_failed";
          try {
            const {
              create: Ox
            } = await (0, hx.o)(cx).load();
            Dx = "start_failed";
            const rx = Sx.b.antiAliasingOnWebGpuAdapter((0, Xx.l)()),
              Kx = (0, tx.e)(xx),
              Jx = (0, tx.d)(Kx, {
                size: xx => (0, ox.o)(Kx, xx)
              });
            return await Ox(xx, {
              AKx: rx,
              sceneDepth: Hx.sceneDepth,
              sunShadow: Hx.sunShadow,
              bufferSize: Jx
            })
          } catch (Nx) {
            const xx = (0, Kx.b)(Nx);
            (0, ix.setWebGpuFallbackReason)(xx ? fx[xx] : Dx);
            const Hx = null === Nx || void 0 === Nx ? void 0 : Nx.fallbackReason;
            return "string" === typeof Hx ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Nx)}`), Hx) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Nx), "it failed to start (see the console)")
          }
        }(xx, Hx, "setting" === Ox.source, Ox.choice);
        if ("lite" === Ox.choice && Ix.g.setItem(Ax.u, "string" === typeof Jx), "string" !== typeof Jx) return Sx.b.followGameGpu((0, Xx.l)(), Jx.sampleCount > 1), (0, ix.setWebGpuFallbackReason)("none"), (0, cx.t)(Ox), (0, hx.y)(Jx), {
          lite: Jx
        };
        Dx = (0, cx.b)(Ox.choice, [Jx]), xx.replaceWith(xx.cloneNode(!1))
      } else "lite" === Ox.requested ? (0, ix.setWebGpuFallbackReason)("load_failed") : "default" === Ox.source && Hx.webGpuDefaultOffReason ? (0, ix.setWebGpuFallbackReason)(Hx.webGpuDefaultOffReason) : (0, ix.setWebGpuFallbackReason)("not_requested");
      return (0, cx.t)({
        ...Ox,
        choice: "webgl2",
        fallbackReason: Dx
      }), Sx.b.followGameGpu(null), {
        lite: null
      }
    }

    function Px() {
      return Promise.all([Ox.e(296), Ox.e(297), Ox.e(294), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(306), Ox.e(316), Ox.e(305), Ox.e(299), Ox.e(300), Ox.e(284), Ox.e(0)]).then((() => Ox(54908)))
    }
    async function zx() {
      return (await Px()).createSceneParticleSystem
    }
    async function Wx() {
      Promise.all([Ox.e(296), Ox.e(626)]).then((() => Ox(54991))).then((xx => {
        xx.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [xx, Hx] = await Promise.all([Px(), Promise.all([Ox.e(296), Ox.e(297), Ox.e(294), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(306), Ox.e(316), Ox.e(305), Ox.e(299), Ox.e(300), Ox.e(284), Ox.e(0)]).then((() => Ox(55003))), Promise.all([Ox.e(296), Ox.e(297), Ox.e(294), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(306), Ox.e(316), Ox.e(305), Ox.e(299), Ox.e(300), Ox.e(284), Ox.e(0)]).then((() => Ox(43721)))]);
      return (0, Jx.f)(Hx.SkyMaterial), xx.default
    }

    function Yx(xx) {
      return "lite" === (0, cx.q)((0, cx.m)(xx, !1)).choice && (0, ix.getWebGpuSupported)() && !Ix.g.getItem(Ax.u)
    }

    function Fx(xx) {
      Yx(xx) || Wx().catch((xx => {
        console.warn("Failed to prefetch noa's Babylon backend.", xx)
      }))
    }

    function ux(xx) {
      (0, Nx.g)((() => {
        Yx(xx) ? (0, hx.n)().load().catch((xx => {
          console.warn("Failed to prefetch the Lite renderer.", xx)
        })) : Fx(xx)
      }))
    }
  },
  41136: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      e: () => cx
    });
    var rx = Ox(17),
      Kx = Ox(35895),
      hx = Ox(4249);

    function cx(xx) {
      var Hx;
      return null !== (Hx = xx.parentElement) && void 0 !== Hx ? Hx : xx
    }

    function Jx(xx, Hx) {
      if (xx.clientWidth <= 0 || xx.clientHeight <= 0 || Kx.b.isHeld()) return null;
      const Ox = (0, hx.s)(),
        [cx, Jx] = Hx.size(Ox);
      return (0, hx.y)(cx, Jx, Ox, rx.b.get("clientEscMenuOptions").pixelScale)
    }
  },
  41256: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      d: () => Kx
    });
    const rx = 2.2;

    function Kx(xx) {
      let Hx = 0;
      return xx > 5 && (Hx = .12 * Math.min(xx - 5, 15), xx > 20 && (Hx += .01 * (xx - 20))), 1.4 + Hx
    }
  },
  41248: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      e: () => Jx,
      h: () => hx,
      l: () => Xx,
      p: () => tx,
      q: () => Dx,
      s: () => Sx,
      u: () => ix
    });
    var rx = Ox(39424),
      Kx = Ox(39712);
    const hx = 0,
      cx = 1,
      Jx = 18;

    function tx(xx) {
      return !1 !== xx && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function Sx(xx, Hx) {
      return null !== xx && void 0 !== xx ? xx : Hx
    }

    function Dx(xx, Hx, Ox) {
      return Hx && !Ox ? Math.max(1, xx / Jx) : 1
    }
    const ox = new WeakMap;

    function ix(xx, Hx, Ox, Kx) {
      const hx = xx.kF.Irx(Ox),
        cx = hx.offset;
      cx[0] = cx[1] = cx[2] = 0;
      const Jx = xx.kF.Irx(Hx);
      if (Kx || !Jx || !hx.mesh.isEnabled() || !hx.mesh.isVisible) return 1;
      const tx = xx.kF.n_(Ox).R7,
        Sx = xx.camera.K8(),
        Dx = xx.camera.y5(),
        ix = Sx[0] - tx[0],
        Xx = Sx[1] - tx[1],
        Ix = Sx[2] - tx[2];
      if (-(Dx[0] * ix + Dx[1] * Xx + Dx[2] * Ix) <= 0 || Math.hypot(ix, Xx, Ix) < .1) return 1;
      const jx = xx.yo.qL().getFrameId();
      let Nx = ox.get(Jx);
      if (Nx || (Nx = {
          frame: -1,
          minimum: new rx.hj,
          maximum: new rx.hj,
          valid: !1
        }, ox.set(Jx, Nx)), Nx.frame !== jx)
        if (Nx.frame = jx, Jx.dKx) Nx.valid = xx.yo.rV.getObjectBounds(Jx.KV, Nx.minimum, Nx.maximum);
        else {
          Nx.minimum.NHx(1 / 0), Nx.maximum.NHx(-1 / 0), Nx.valid = !1;
          const xx = [Jx.mesh, ...Jx.mesh.getChildMeshes(!1)];
          for (const Hx of xx) {
            if (!("getTotalVertices" in Hx) || !Hx.isEnabled() || !Hx.isVisible || !Hx.getTotalVertices()) continue;
            Hx.computeWorldMatrix();
            const xx = Hx.Kw().boundingBox;
            Nx.minimum.minimizeInPlace(xx.minimumWorld), Nx.maximum.maximizeInPlace(xx.maximumWorld), Nx.valid = !0
          }
        } if (!Nx.valid) return 1;
      const Ax = function(xx, Hx, Ox, rx, Kx) {
        const hx = Hx[0] - xx[0],
          cx = Hx[1] - xx[1],
          Jx = Hx[2] - xx[2],
          tx = Math.hypot(hx, cx, Jx),
          Sx = -(Kx[0] * hx + Kx[1] * cx + Kx[2] * Jx);
        if (tx < .1 || Sx <= 0) return 0;
        const Dx = (Math.abs(Kx[0]) * (rx.x - Ox.x) + Math.abs(Kx[1]) * (rx.y - Ox.y) + Math.abs(Kx[2]) * (rx.z - Ox.z)) / 2,
          ox = -(Kx[0] * ((Ox.x + rx.x) / 2 - xx[0]) + Kx[1] * ((Ox.y + rx.y) / 2 - xx[1]) + Kx[2] * ((Ox.z + rx.z) / 2 - xx[2]));
        return Math.max(0, Math.min((ox + Dx + .01) / Sx, 2 * Dx / Sx, 1 - .1 / Sx))
      }(tx, Sx, Nx.minimum, Nx.maximum, xx.camera.y5());
      for (let rx = 0; rx < 3; rx++) cx[rx] = (Sx[rx] - tx[rx]) * Ax;
      return 1 - Ax
    }

    function Xx(xx, Hx) {
      const {
        mesh: Ox,
        offset: rx
      } = xx.kF.Irx(Hx), hx = xx.kF.n_(Hx).R7, cx = hx[0] + rx[0], Jx = hx[1] + rx[1], tx = hx[2] + rx[2];
      (0, Kx.p)(Ox, cx, Jx, tx)
    }
  },
  41178: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ix
    });
    var rx = Ox(39569),
      Kx = Ox(39682),
      hx = Ox(39663),
      cx = Ox(39585),
      Jx = Ox(39576);

    function tx(xx) {
      return `\n\t\t\t\t${(0,Jx.v)(xx,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Jx.C)(xx, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Jx.C)(xx, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Jx.l)(xx, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function Sx(xx, Hx) {
      let Ox = (0, Jx.Ab)(xx, "skele" + (Hx - 1));
      for (let Kx = Hx - 2; Kx >= 0; Kx--) Ox = (0, Jx.pb)(xx, `boneIdx == ${Kx}`, (0, Jx.Ab)(xx, `skele${Kx}`), Ox);
      const rx = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Jx.C)(xx,"int","boneIdx",(0,Jx.tb)(xx,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Jx.C)(xx,"vec3","bone",Ox)}\n\t\t\t\t${(0,Jx.C)(xx,"vec2","pivot",(0,Jx.l)(xx,"vec2","0.0",`${(0,Jx.Gb)(xx,"position")}.z`))}\n\t\t\t\t${(0,Jx.ab)(xx)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${rx}));`:`positionUpdated.yz += ${rx};`}\n\t\t`
    }

    function Dx(xx) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Jx.l)(xx,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const ox = {
        x: 0,
        y: 0,
        z: 0,
        zo(xx, Hx) {
          return this.x = xx[Hx], this.y = xx[Hx + 1], this.z = xx[Hx + 2], this
        }
      },
      ix = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (xx, Hx) => ({
          ...(0, rx.d)("CAPE"),
          BLOXD_CAPE_BONES: `${xx}`,
          BLOXD_CAPE_MAX_Y: (0, Kx.vb)(Hx)
        }),
        getUniforms(xx) {
          return (0, hx.d)(function(xx) {
            const Hx = [];
            for (let Ox = 0; Ox < xx; Ox++) Hx.push({
              name: `skele${Ox}`,
              type: "highp vec3"
            });
            return Hx
          }(this.skeleLen), "vertex", xx)
        },
        bind(xx) {
          for (let Hx = 0; Hx < this.skeleLen; Hx++) xx.updateVector3(`skele${Hx}`, ox.zo(this.skele, 3 * Hx))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(xx, Hx) {
          return "vertex" !== xx ? null : {
            CUSTOM_VERTEX_DEFINITIONS: tx(Hx),
            CUSTOM_VERTEX_UPDATE_POSITION: Sx(Hx, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Dx(Hx)
          }
        }
      };
    (0, cx.r)(ix)
  },
  41076: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Dx,
      f: () => ox
    });
    var rx = Ox(39569),
      Kx = Ox(39663),
      hx = Ox(39576),
      cx = Ox(39585);
    const Jx = "bloxdTextLodBias",
      tx = [{
        name: Jx,
        type: "float"
      }],
      Sx = "bloxdTextSample",
      Dx = {
        planes: -.5,
        boards: -.5
      },
      ox = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, rx.d)("TEXT_SAMPLER"),
        getUniforms: xx => (0, Kx.d)(tx, "fragment", xx),
        bind(xx) {
          xx.updateFloat(Jx, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(xx, Hx) {
          if ("fragment" !== xx) return null;
          const Ox = (0, hx.K)(Hx, `vec4 ${Sx}(sampler2D s, vec2 uv, float bias)`, `fn ${Sx}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            rx = (0, hx.K)(Hx, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Kx = `${(0,hx.W)(Hx,"vDiffuseUV")} + uvOffset`,
            cx = (0, hx.K)(Hx, `${Sx}(diffuseSampler, ${Kx}, ${(0,hx.Ab)(Hx,Jx)})`, `${Sx}(diffuseSampler, diffuseSamplerSampler, ${Kx}, ${(0,hx.Ab)(Hx,Jx)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Ox} {\n\t\t\t\t\t${(0,hx.C)(Hx,"vec4","texel",rx)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,hx.l)(Hx,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,hx.l)(Hx,"vec3","0.0")}, ${(0,hx.l)(Hx,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, hx.D)(Hx)]: `baseColor = ${cx};`
          }
        }
      };
    (0, cx.r)(ox)
  },
  41131: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      f: () => Jx,
      h: () => tx
    });
    var rx = Ox(39710),
      Kx = Ox(39600);
    const hx = new Set;
    let cx = null;

    function Jx(xx) {
      cx = xx
    }

    function tx(xx) {
      if (!cx) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new cx("sky", xx)
    }

    function Sx(xx, Hx, Ox) {
      if (!(0, rx.h)(xx)) return void xx.material.forceCompilation(xx, Hx);
      const cx = () => {
        if (xx.pM()) return void hx.delete(xx);
        const rx = (0, Kx.fb)(xx.material);
        if (![null === rx || void 0 === rx ? void 0 : rx.diffuseTexture, null === rx || void 0 === rx ? void 0 : rx.opacityTexture, null === rx || void 0 === rx ? void 0 : rx.emissiveTexture, null === rx || void 0 === rx ? void 0 : rx.reflectionTexture].every((xx => !xx || Ox.prepareTexture(xx)))) return hx.add(xx), void setTimeout(cx, 16);
        hx.delete(xx), Hx()
      };
      cx()
    }
  },
  41240: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => OH,
      B: () => oH,
      c: () => Rx,
      e: () => ex,
      f: () => kx,
      i: () => qx,
      j: () => DH,
      n: () => hH,
      q: () => KH,
      r: () => Ux,
      v: () => gx,
      x: () => Lx
    });
    var rx = Ox(1360),
      Kx = Ox(1430),
      hx = Ox(390),
      cx = Ox(1649),
      Jx = Ox(5566),
      tx = Ox(5591),
      Sx = Ox(2650),
      Dx = Ox(39621),
      ox = Ox(39612),
      ix = Ox(40266),
      Xx = Ox(39888),
      Ix = Ox(39751),
      jx = Ox(39542),
      Nx = Ox(41248),
      Ax = Ox(40283),
      fx = Ox(41069),
      Tx = Ox(39591),
      ax = Ox(39691),
      Px = Ox(730),
      zx = Ox(1444),
      Wx = Ox(2320),
      Yx = Ox(2432),
      Fx = Ox(4669),
      ux = Ox(4662),
      dx = Ox(2379),
      Gx = Ox(17),
      bx = Ox(10309),
      Mx = Ox(5547),
      Qx = Ox(5570),
      mx = Ox(5577),
      sx = Ox(38324);
    const nx = Object.create(null),
      lx = Object.create(null),
      ex = {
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
      px = {
        text: xx => `bolder ${xx}px 'Jetbrains Mono'`
      },
      Ex = 41,
      Rx = {
        icon: Yx.b,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function Ux(xx, Hx) {
      return xx.flatMap((xx => {
        var Ox;
        if ("object" === typeof xx && "chatTag" in xx) return [xx];
        if (Vx(xx)) return [xx];
        if ((0, hx.xb)(xx)) return [{
          str: ""
        }];
        if ((0, hx.tb)(xx)) {
          const Ox = (0, bx.c)(xx.action);
          if (Ox) {
            var cx;
            const rx = xx.style;
            return [{
              icon: (0, bx.d)(Ox),
              style: {
                fontSize: null !== (cx = null === rx || void 0 === rx ? void 0 : rx.fontSize) && void 0 !== cx ? cx : `${Hx}px`,
                opacity: null === rx || void 0 === rx ? void 0 : rx.opacity
              }
            }]
          }
          const rx = (0, dx.u)(xx.action, Gx.b.get("isTouchScreen")),
            Kx = (0, dx.t)(xx.action);
          null === rx && null === Kx && console.warn(`No key binding found for action: ${xx.action}`), xx = {
            str: null !== rx && void 0 !== rx ? rx : (0, dx.r)(Kx),
            style: xx.style
          }
        }
        let Jx;
        return Jx = "string" !== typeof xx && "str" in xx ? xx : {
            str: xx
          }, null !== (Ox = Jx.style) && void 0 !== Ox && Ox.fontSize ? Jx.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Jx.style ? Jx.style.fontSize = `${Hx}px` : Jx.style = {
            fontSize: `${Hx}px`
          },
          function(xx) {
            if ("object" !== typeof xx.str || !("translationKey" in xx.str)) return [xx];
            const Hx = Kx.f.get().getCurrentLanguageCode(),
              Ox = (0, rx.s)(xx.str.params, Wx.d.shown),
              hx = (0, rx.x)(Hx, xx.str.translationKey, Ox);
            if (hx.every((xx => "string" === typeof xx))) return [xx];
            return hx.map((Hx => "string" === typeof Hx ? {
              str: Hx,
              style: xx.style
            } : {
              icon: Hx.icon,
              style: {
                fontSize: xx.style.fontSize,
                opacity: xx.style.opacity
              }
            }))
          }(Jx)
      }))
    }

    function qx(xx) {
      const Hx = Object.keys(xx).length;
      return {
        width: ex.EFFECT_ICON_SIZE * Hx,
        height: Hx > 0 ? ex.EFFECT_ICON_SIZE : 0
      }
    }

    function Lx(xx) {
      return xx && void 0 !== xx.str
    }

    function Vx(xx) {
      return xx && "object" === typeof xx && "icon" in xx && !("mainRGB" in xx)
    }

    function wx(xx) {
      return xx && "object" === typeof xx && "mainRGB" in xx
    }

    function Bx(xx) {
      var Hx, Ox;
      const rx = null !== (Hx = Lx(xx) ? null === (Ox = xx.style) || void 0 === Ox ? void 0 : Ox.fontSize : void 0) && void 0 !== Hx ? Hx : `${ex.DEFAULT_FONT_SIZE}px`;
      return px.text(Number(rx.replace("px", "")))
    }

    function Zx(xx) {
      var Hx;
      const Ox = null !== (Hx = Object.hasOwn(sx.d, xx) ? sx.d[xx] : null) && void 0 !== Hx ? Hx : (0, cx.d)(xx, (0, cx.m)(xx));
      return Ox || console.warn(`Unknown rank icon "${xx}" \u2014 not in the bundled Font Awesome subset.`), Ox
    }

    function gx(xx) {
      return wx(xx) ? "" : Cx(xx)
    }

    function Cx(xx) {
      if (!Lx(xx)) return "";
      if ("string" === typeof xx.str) return xx.str;
      if ("translationKey" in xx.str) {
        const Hx = Kx.f.get().getCurrentLanguageCode(),
          Ox = (0, rx.s)(xx.str.params, Wx.d.shown);
        return (0, rx.z)(Hx, xx.str.translationKey, Ox)
      }
      return "entityName" in xx.str ? (0, zx.f)(xx.str.entityName, Wx.d.shown) : ""
    }

    function kx(xx, Hx) {
      if ((0, Px.O)(xx) || 0 === xx.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let Ox = 0;
      for (const cx of xx) {
        const xx = SH(cx);
        Ox = Math.max(Ox, xx)
      }
      const rx = Ox + ex.VERTICAL_PADDING,
        Kx = [];
      let hx = 0;
      hx += xH(void 0, xx[0]);
      for (let cx = 0; cx < xx.length; cx++) {
        const Ox = xx[cx],
          rx = {
            x: hx,
            width: 0
          };
        hx += yx(Ox, Hx), hx += xH(Ox, xx[cx + 1]), rx.width = hx - rx.x, Kx.push(rx)
      }
      return {
        width: hx,
        height: rx,
        sizeCache: Kx
      }
    }

    function yx(xx, Hx) {
      if (Vx(xx)) return SH(xx);
      if (wx(xx)) return function(xx) {
        const Hx = Zx(xx);
        if (!Hx) return Ex;
        const [Ox, rx] = Hx.icon;
        return Ex * (Ox / rx)
      }(xx.icon) + ex.HORIZONTAL_PADDING;
      const Ox = Bx(xx);
      return function(xx, Hx, Ox) {
        return Ox.font = Hx, Ox.measureText(xx).width
      }(Cx(xx), Ox, Hx)
    }

    function vx(xx) {
      return Lx(xx) || Vx(xx)
    }

    function xH(xx, Hx) {
      const Ox = vx(xx),
        rx = vx(Hx);
      return void 0 === xx && !rx || !Ox && void 0 === Hx ? 0 : Ox !== rx ? .5 * ex.HORIZONTAL_PADDING : 0
    }
    let HH;

    function OH() {
      return HH ??= document.createElement("canvas").getContext("2d"), HH
    }
    const rH = () => 0;

    function KH(xx, Hx, Ox, rx, Kx) {
      let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rH;
      Hx += xH(void 0, xx[0]);
      for (let cx = 0; cx < xx.length; cx++) {
        const Jx = xx[cx],
          tx = hH(Jx, Hx, Ox, rx, Kx, void 0, hx);
        Hx += 0 === tx ? 0 : tx + xH(Jx, xx[cx + 1])
      }
    }

    function hH(xx, Hx, Ox, rx, Kx, cx) {
      var ox;
      let ix = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : rH;
      if (Vx(xx)) {
        const rx = SH(xx);
        return function(xx, Hx, Ox, rx, Kx) {
          var hx;
          let cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rH;
          const ox = (0, Dx.h)(Kx);
          Ox += ex.VERTICAL_PADDING / 2;
          const ix = cx(),
            Xx = (0, bx.i)(xx.icon),
            Ix = xx => {
              if (ix === cx())
                if (ox.imageSmoothingEnabled = Xx, Xx && xx.width > xx.height) {
                  const Kx = rx * xx.height / xx.width;
                  ox.drawImage(xx, Hx, Ox + (rx - Kx) / 2, rx, Kx)
                } else ox.drawImage(xx, Hx, Ox, rx, rx)
            };
          if (lx[xx.icon]) return void Ix(lx[xx.icon]);
          if (nx[xx.icon]) {
            const Hx = nx[xx.icon];
            if (Hx.complete) return void Ix(Hx)
          }
          const jx = (0, Mx.j)(xx.icon, rx);
          if (jx) return void Ix(jx);
          const Nx = function(xx) {
              const Hx = (0, bx.g)(xx);
              if (null !== Hx) return {
                url: Hx,
                type: "padGlyph"
              };
              if (Jx.e.includes(xx)) return {
                url: ux.c.getTexture(xx, Fx.h.ICON).url,
                type: "ingameIcon"
              };
              {
                var Ox;
                const Hx = null === (Ox = Sx.j.itemsClient[xx]) || void 0 === Ox ? void 0 : Ox.type;
                return tH.includes(Hx) ? (console.error(new Error(`Invalid icon type ${Hx} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, Qx.c)(Hx) ? {
                  url: "",
                  type: Hx
                } : "GrayscaleArmour" === Hx || tx.d[xx] ? {
                  url: (0, mx.f)(xx),
                  type: Hx,
                  tint: (0, tx.g)(xx)
                } : {
                  url: (0, mx.f)(xx),
                  type: Hx
                }
              }
            }(xx.icon),
            Ax = Nx.tint;
          let Tx = Nx.url;
          if ((0, Qx.c)(null === (hx = Sx.j.itemsClient[xx.icon]) || void 0 === hx ? void 0 : hx.type)) {
            const Hx = xx.icon;
            if (!Sx.j.itemsClient[Hx].itemTexture) return void(0, Mx.f)(Hx, rx).then((xx => {
              Ix(xx), (0, fx.i)(Kx)
            }), (() => {}));
            Tx = (0, mx.f)(Hx)
          }
          if (!Tx) return;
          const ax = new Image;
          Xx && (ax.crossOrigin = "anonymous");
          if (ax.src = Tx, Ax) return void(ax.onload = () => {
            const Hx = function(xx, Hx) {
              let [Ox, rx, Kx] = Hx;
              const hx = document.createElement("canvas");
              hx.width = xx.naturalWidth, hx.height = xx.naturalHeight;
              const cx = hx.getContext("2d", {
                willReadFrequently: !0
              });
              return cx.drawImage(xx, 0, 0), cx.globalCompositeOperation = "multiply", cx.fillStyle = `rgb(${Ox}, ${rx}, ${Kx})`, cx.fillRect(0, 0, hx.width, hx.height), cx.globalCompositeOperation = "destination-in", cx.drawImage(xx, 0, 0), hx
            }(ax, Ax);
            lx[xx.icon] = Hx, Ix(Hx), (0, fx.i)(Kx)
          });
          nx[xx.icon] = ax, ax.onload = () => {
            Ix(ax), (0, fx.i)(Kx)
          }
        }(xx, Hx, Ox, rx, Kx, ix), rx
      }
      const Xx = (0, Dx.h)(Kx);
      if (wx(xx)) {
        const Kx = null !== cx && void 0 !== cx ? cx : yx(xx, Xx);
        return function(xx, Hx, Ox, rx, Kx, hx) {
          var cx, Jx;
          hx.fillStyle = xx.mainRGB, hx.fillRect(Hx, Ox, rx, Kx);
          const tx = Zx(xx.icon);
          if (!tx) return;
          const Sx = (null === (cx = xx.nameTag) || void 0 === cx ? void 0 : cx.iconRGB) || "white",
            Dx = (null === (Jx = xx.nameTag) || void 0 === Jx ? void 0 : Jx.iconShadowRGB) || "black",
            [ox, ix, , , Xx] = tx.icon,
            Ix = "string" === typeof Xx ? Xx : Xx.join(" "),
            jx = Ex / ix,
            Nx = Hx + (rx - ox * jx) / 2,
            Ax = Ox + (Kx - Ex) / 2,
            fx = new Path2D(Ix),
            Tx = hx;
          for (const ax of [-1, 1])
            for (const xx of [-1, 1]) cH(Tx, fx, Nx + ex.TEXT_SHADOW_WIDTH * ax, Ax + ex.TEXT_SHADOW_WIDTH * xx, jx, Dx);
          cH(Tx, fx, Nx, Ax, jx, Sx)
        }(xx, Hx, Ox, Kx, rx, Xx), Kx
      }
      const Ix = Cx(xx);
      if (0 === Ix.length) return 0;
      const jx = Bx(xx);
      Xx.font = jx;
      const Nx = null !== cx && void 0 !== cx ? cx : yx(xx, Xx),
        Ax = Lx(xx) && null !== (ox = (0, hx.Ub)(xx.style)) && void 0 !== ox ? ox : "white";
      let Tx = Ox + rx;
      return Tx -= ex.VERTICAL_PADDING, Tx += Lx(xx) ? 5 : 0,
        function(xx, Hx, Ox, rx, Kx, hx, cx) {
          let Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : ex.TEXT_SHADOW_WIDTH;
          for (const tx of [-1, 1])
            for (const Kx of [-1, 1]) JH(cx, xx, Hx + Jx * tx, Ox + Jx * Kx, rx, hx);
          JH(cx, xx, Hx, Ox, rx, Kx)
        }(Ix, Hx, Tx, jx, Ax, "black", Xx), Nx
    }

    function cH(xx, Hx, Ox, rx, Kx, hx) {
      xx.save(), xx.translate(Ox, rx), xx.scale(Kx, Kx), xx.fillStyle = hx, xx.fill(Hx), xx.restore()
    }

    function JH(xx, Hx, Ox, rx, Kx, hx) {
      xx.font = Kx, xx.fillStyle = hx, xx.fillText(Hx, Ox, rx)
    }
    const tH = ["Gun"];

    function SH(xx) {
      if (Lx(xx) || Vx(xx)) {
        var Hx, Ox;
        const rx = null !== (Hx = null === (Ox = xx.style) || void 0 === Ox ? void 0 : Ox.fontSize) && void 0 !== Hx ? Hx : `${ex.DEFAULT_FONT_SIZE}px`;
        return Number(rx.replace("px", "")) || ex.DEFAULT_FONT_SIZE
      }
      return ex.DEFAULT_FONT_SIZE
    }

    function DH(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const cx = xx.yo.qL(),
        Jx = (0, fx.e)(xx, `${Ox}Tex`, rx, Kx, {
          mipped: ox.l.nearestLinearMipLinear,
          unmipped: ox.l.nearestLinearMipNearest
        }),
        tx = (0, ix.r)(xx.yo, Ox, (0, Xx.i)({
          width: 1,
          height: 1
        }));
      tx.metadata = new xx.yo.IN, tx.metadata[Ix.y] = !0, tx.billboardMode = jx.b.BILLBOARDMODE_ALL, tx.renderingGroupId = Nx.c;
      const Sx = xx.kF.add([0, 0, 0], 1, 1, tx, [0, 0, 0]);
      let Dx;
      xx.kF.YV(Sx, xx.kF.names.uF, {
        EI: Hx
      });
      const {
        mirror: Px
      } = (0, Tx.e)({
        name: `${Ox}Mat`,
        oN: cx,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, fx.g)(Jx)
        },
        features: Hx => {
          (0, fx.c)(Hx, "planes"), Dx = (0, ax.e)(Hx, xx.yo, hx ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return tx.material = Px, hx ? xx.kF.Irx(Sx).XSx = !1 : (0, Ax.f)(tx), tx.gL.add((() => {
        Px.dispose(!1, !0)
      })), {
        planeEId: Sx,
        plane: tx,
        texture: Jx,
        lightState: Dx
      }
    }

    function oH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Kx = (0, Nx.p)(Hx, Ox, rx);
      return xx.renderingGroupId = Kx ? Nx.c : Nx.h, Kx
    }
  },
  41069: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      e: () => cx,
      g: () => tx,
      i: () => Jx
    });
    var rx = Ox(39621),
      Kx = Ox(39600),
      hx = Ox(41076);

    function cx(xx, Hx, Ox, Kx, hx) {
      const cx = function(xx) {
          return !xx.yo.engine.needPOTTextures
        }(xx),
        Jx = cx ? hx.mipped : hx.unmipped;
      return (0, rx.i)(xx.yo.qL(), Hx, {
        width: Ox,
        height: Kx,
        mipmaps: cx,
        samplingMode: Jx,
        hasAlpha: !0
      })
    }

    function Jx(xx) {
      (0, rx.Y)(xx, !0, !xx.sampler.noMipmap)
    }

    function tx(xx) {
      return {
        diffuseTexture: xx,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: Kx.p.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: Kx.c.premultiplied,
        forceDepthWrite: !0
      }
    }

    function Sx(xx, Hx) {
      xx.diffuseTexture.sampler.noMipmap || (0, Kx.s)(xx, hx.f, {
        lodBias: hx.d[Hx]
      })
    }
  },
  41138: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return "object" === typeof xx && null !== xx ? Object.assign(xx, {
        startStep: Hx
      }) : xx
    }

    function Kx(xx) {
      return "object" === typeof xx && null !== xx && "startStep" in xx ? xx.startStep : null
    }
    Ox.d(Hx, {
      b: () => Kx,
      c: () => rx
    })
  },
  41182: (xx, Hx, Ox) => {
    var rx = {
      "./cape_cow_cream.png": 29684,
      "./cape_cow_normal.png": 29689,
      "./cape_creator_level1.png": 29691,
      "./cape_creator_level2.png": 29694,
      "./cape_creator_level3.png": 29703,
      "./cape_none.png": 29709,
      "./cape_pig.png": 29714,
      "./cape_sheep.png": 29722,
      "./cape_super.png": 29730,
      "./cape_super_inverted.png": 29738,
      "./cape_youtuber.png": 29746
    };

    function Kx(xx) {
      var Hx = hx(xx);
      return Ox(Hx)
    }

    function hx(xx) {
      if (!Ox.o(rx, xx)) {
        var Hx = new Error("Cannot find module '" + xx + "'");
        throw Hx.code = "MODULE_NOT_FOUND", Hx
      }
      return rx[xx]
    }
    Kx.keys = function() {
      return Object.keys(rx)
    }, Kx.resolve = hx, xx.exports = Kx, Kx.id = 41182
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);