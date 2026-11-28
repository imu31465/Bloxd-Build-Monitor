export const id = 280;
export const ids = [280];
export const modules = {
  40639: (tt, jt, bt) => {
    function dt(tt) {
      return void 0 === tt ? void 0 : [tt[0], tt[1], tt[2]]
    }

    function qt(tt) {
      const jt = tt.particles;
      return {
        opts: {
          texture: jt.texture,
          EJ: jt.EJ,
          minLifeTime: jt.minLifeTime,
          maxLifeTime: jt.maxLifeTime,
          minSize: jt.minSize,
          maxSize: jt.maxSize,
          minEmitPower: jt.minEmitPower,
          maxEmitPower: jt.maxEmitPower,
          emitRate: jt.emitRate,
          gravity: dt(jt.gravity),
          dir1: dt(jt.dir1),
          dir2: dt(jt.dir2),
          colorGradients: jt.colorGradients,
          blendMode: jt.blendMode
        },
        half: [jt.width / 2, jt.height / 2, jt.depth / 2]
      }
    }
    bt.d(jt, {
      e: () => qt
    })
  },
  40611: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => Ct,
      h: () => Qt,
      j: () => Wt
    });
    var dt = bt(193);
    const qt = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Kt = "PetRoot";
    let Wt = JSON.parse('{"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Dt = qt;
    new Map, new Map;

    function Qt(tt) {
      var jt;
      return null !== (jt = (0, dt.d)(Wt, tt)) && void 0 !== jt ? jt : null
    }

    function Ct(tt) {
      var jt;
      return null !== (jt = (0, dt.d)(Dt, tt)) && void 0 !== jt ? jt : null
    }
  },
  40645: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt,
      d: () => qt,
      e: () => Kt
    });
    class dt {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.Vn = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(tt) {
        var jt;
        const {
          feet: bt,
          heading: dt,
          tuning: Wt
        } = tt, Dt = Math.min(Math.max(tt.dt, 0), .1), {
          pose: Qt,
          Vn: Ct,
          target: Jt
        } = this;
        if (this.started && Dt > 0) {
          const tt = Math.hypot(bt[0] - this.lastFeet[0], bt[1] - this.lastFeet[1], bt[2] - this.lastFeet[2]);
          this.speed += (tt / Dt - this.speed) * Math.min(Dt / .15, 1)
        }
        this.lastFeet[0] = bt[0], this.lastFeet[1] = bt[1], this.lastFeet[2] = bt[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Dt;
        const Vt = this.stillS >= .6 ? "perched" : "flying";
        "flying" === Vt && "perched" === Qt.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Dt, Qt.mode = Vt;
        const pt = Math.sin(dt),
          It = Math.cos(dt);
        "perched" === Vt ? (Kt(Jt, bt, Wt.perchOffset, pt, It), Jt[1] += tt.headTopY - bt[1]) : (Kt(Jt, bt, Wt.followOffset, pt, It), Jt[1] += qt(Wt, tt.timeS));
        const {
          pos: Tt
        } = Qt, nt = Math.hypot(Jt[0] - Tt[0], Jt[1] - Tt[1], Jt[2] - Tt[2]);
        if (!this.started || nt > 8 || "perched" === Vt && (this.perchLocked || nt < .05)) this.perchLocked = this.started && "perched" === Vt, Tt[0] = Jt[0], Tt[1] = Jt[1], Tt[2] = Jt[2], Ct[0] = Ct[1] = Ct[2] = 0;
        else {
          const tt = Wt.followStiffness;
          for (let jt = 0; jt < 3; jt++) Ct[jt] += (tt * tt * (Jt[jt] - Tt[jt]) - 2 * tt * Ct[jt]) * Dt, Tt[jt] += Ct[jt] * Dt
        }
        const ot = dt + Wt.yawOffset;
        var rt;
        return this.started ? Qt.yaw += ((rt = ot - Qt.yaw) - 2 * Math.PI * Math.round(rt / (2 * Math.PI))) * Math.min(8 * Dt, 1) : Qt.yaw = ot, this.started = !0, Qt.seated = "perched" === Vt && this.perchLocked, Qt.clip = null === (jt = Wt.clips) || void 0 === jt ? void 0 : jt[this.ob(Vt)], Qt
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      ob(tt) {
        return "perched" === tt ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function qt(tt, jt) {
      return tt.bobAmplitude * Math.sin(2 * Math.PI * tt.bobHz * jt)
    }

    function Kt(tt, jt, bt, dt, qt) {
      const [Kt, Wt, Dt] = bt;
      tt[0] = jt[0] + Kt * qt + Dt * dt, tt[1] = jt[1] + Wt, tt[2] = jt[2] - Kt * dt + Dt * qt
    }
  },
  40614: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(38543),
      qt = bt(39367);

    function Kt(tt, jt) {
      var bt;
      tt.blendMode = jt.blendMode, tt.minLifeTime = jt.minLifeTime, tt.maxLifeTime = jt.maxLifeTime, tt.minSize = jt.minSize, tt.maxSize = jt.maxSize, tt.minEmitPower = jt.minEmitPower, tt.maxEmitPower = jt.maxEmitPower;
      const Kt = null !== (bt = jt.gravity) && void 0 !== bt ? bt : [0, 0, 0];
      tt.gravity = new dt.sI(Kt[0], Kt[1], Kt[2]);
      for (const dt of jt.colorGradients) tt.addColorGradient(dt.timeFraction, (0, qt.j)(dt.minColor), dt.maxColor ? (0, qt.j)(dt.maxColor) : void 0)
    }
  },
  40238: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => zt,
      d: () => Yt,
      f: () => Bt,
      j: () => vt,
      k: () => Ot,
      o: () => Rt
    });
    var dt = bt(331),
      qt = bt(40252),
      Kt = bt(3908),
      Wt = bt(3911),
      Dt = bt(40243),
      Qt = bt(40245),
      Ct = bt(16),
      Jt = bt(87),
      Vt = bt(4012),
      pt = bt(75),
      It = bt(108),
      Tt = bt(27),
      nt = bt(307),
      ot = bt(4841),
      rt = bt(100);
    const it = {
      no_adapter: "start_no_adapter",
      device: "device_failed"
    };

    function Rt(tt) {
      var jt;
      const bt = null !== (jt = Jt.currentUrl.getSearchParam(tt)) && void 0 !== jt ? jt : Tt.f.getItem(tt);
      return null === bt || void 0 === bt || "" === bt ? null : "0" !== bt && "false" !== bt && !1 !== bt && 0 !== bt
    }
    async function zt(tt, jt) {
      (0, Kt.w)(null);
      const bt = (0, Wt.n)((0, Wt.l)(jt.useWebGpu, !0));
      (0, pt.setWebGpuRequested)("lite" === bt.requested && (0, pt.getWebGpuSupported)());
      const Dt = (0, Wt.i)(bt.source);
      null !== Dt && console.info(`Renderer: ${bt.requested} from ${Dt}`), null !== bt.fallbackReason && console.warn(`Renderer: ${bt.fallbackReason}`);
      let Jt = bt.fallbackReason;
      if ("webgl2" !== bt.choice) {
        const Dt = await async function(tt, jt, bt, Wt) {
          const Dt = await (0, pt.probeWebGpuAdapter)();
          if ("usable" !== Dt) return (0, pt.setWebGpuFallbackReason)(Dt), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
          if (bt && !0 !== Tt.f.getItem(dt.rc)) {
            if (!0 === Tt.f.getItem(rt.N)) return (0, pt.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), rt.d;
            if (await (0, nt.n)(), (0, nt.f)()) return (0, pt.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), nt.e
          }
          let Jt = "load_failed";
          try {
            const {
              create: bt
            } = await (0, Kt.p)(Wt).load();
            Jt = "start_failed";
            const dt = Ct.e.antiAliasingOnWebGpuAdapter((0, It.j)()),
              qt = (0, Qt.e)(tt),
              Dt = (0, Qt.d)(qt, {
                size: tt => (0, Vt.i)(qt, tt)
              });
            return await bt(tt, {
              dqt: dt,
              sceneDepth: jt.sceneDepth,
              sunShadow: jt.sunShadow,
              bufferSize: Dt
            })
          } catch (ot) {
            const tt = (0, qt.b)(ot);
            (0, pt.setWebGpuFallbackReason)(tt ? it[tt] : Jt);
            const jt = null === ot || void 0 === ot ? void 0 : ot.fallbackReason;
            return "string" === typeof jt ? (console.warn(`Lite could not start, falling back to WebGL: ${String(ot)}`), jt) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", ot), "it failed to start (see the console)")
          }
        }(tt, jt, "setting" === bt.source, bt.choice);
        if ("lite" === bt.choice && Tt.f.setItem(rt.w, "string" === typeof Dt), "string" !== typeof Dt) return Ct.e.followGameGpu((0, It.j)()), (0, pt.setWebGpuFallbackReason)("none"), (0, Wt.r)(bt), (0, Kt.w)(Dt), {
          lite: Dt
        };
        Jt = (0, Wt.e)(bt.choice, [Dt]), tt.replaceWith(tt.cloneNode(!1))
      } else "lite" === bt.requested ? (0, pt.setWebGpuFallbackReason)("load_failed") : "default" === bt.source && jt.webGpuDefaultOffReason ? (0, pt.setWebGpuFallbackReason)(jt.webGpuDefaultOffReason) : (0, pt.setWebGpuFallbackReason)("not_requested");
      return (0, Wt.r)({
        ...bt,
        choice: "webgl2",
        fallbackReason: Jt
      }), Ct.e.followGameGpu(null), {
        lite: null
      }
    }

    function lt() {
      return Promise.all([bt.e(290), bt.e(291), bt.e(288), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(300), bt.e(312), bt.e(299), bt.e(293), bt.e(294), bt.e(278), bt.e(0)]).then((() => bt(53900)))
    }
    async function Bt() {
      return (await lt()).createSceneParticleSystem
    }
    async function Yt() {
      Promise.all([bt.e(290), bt.e(622)]).then((() => bt(53978))).then((tt => {
        tt.installImageBitmapTextureLoader()
      })).catch((() => {}));
      const [tt, jt] = await Promise.all([lt(), Promise.all([bt.e(290), bt.e(291), bt.e(288), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(300), bt.e(312), bt.e(299), bt.e(293), bt.e(294), bt.e(278), bt.e(0)]).then((() => bt(53991))), Promise.all([bt.e(290), bt.e(291), bt.e(288), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(300), bt.e(312), bt.e(299), bt.e(293), bt.e(294), bt.e(278), bt.e(0)]).then((() => bt(42963)))]);
      return (0, Dt.f)(jt.SkyMaterial), tt.default
    }

    function Nt(tt) {
      return "lite" === (0, Wt.n)((0, Wt.l)(tt, !1)).choice && (0, pt.getWebGpuSupported)() && !Tt.f.getItem(rt.w)
    }

    function vt(tt) {
      Nt(tt) || Yt().catch((tt => {
        console.warn("Failed to prefetch noa's Babylon backend.", tt)
      }))
    }

    function Ot(tt) {
      (0, ot.f)((() => {
        Nt(tt) ? (0, Kt.n)().load().catch((tt => {
          console.warn("Failed to prefetch the Lite renderer.", tt)
        })) : vt(tt)
      }))
    }
  },
  40245: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      e: () => Wt
    });
    var dt = bt(16),
      qt = bt(35396),
      Kt = bt(4012);

    function Wt(tt) {
      var jt;
      return null !== (jt = tt.parentElement) && void 0 !== jt ? jt : tt
    }

    function Dt(tt, jt) {
      if (tt.clientWidth <= 0 || tt.clientHeight <= 0 || qt.b.isHeld()) return null;
      const bt = (0, Kt.k)(),
        [Wt, Dt] = jt.size(bt);
      return (0, Kt.n)(Wt, Dt, bt, dt.e.get("clientEscMenuOptions").pixelScale)
    }
  },
  40373: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      g: () => qt
    });
    const dt = 2.2;

    function qt(tt) {
      let jt = 0;
      return tt > 5 && (jt = .12 * Math.min(tt - 5, 15), tt > 20 && (jt += .01 * (tt - 20))), 1.4 + jt
    }
  },
  40358: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      h: () => Dt,
      i: () => Kt,
      l: () => It,
      n: () => Qt,
      q: () => Jt,
      t: () => Ct,
      v: () => pt
    });
    var dt = bt(38543),
      qt = bt(38831);
    const Kt = 0,
      Wt = 1,
      Dt = 18;

    function Qt(tt) {
      return !1 !== tt && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
    }

    function Ct(tt, jt) {
      return null !== tt && void 0 !== tt ? tt : jt
    }

    function Jt(tt, jt, bt) {
      return jt && !bt ? Math.max(1, tt / Dt) : 1
    }
    const Vt = new WeakMap;

    function pt(tt, jt, bt, qt) {
      const Kt = tt.lN.ybt(bt),
        Wt = Kt.offset;
      Wt[0] = Wt[1] = Wt[2] = 0;
      const Dt = tt.lN.ybt(jt);
      if (qt || !Dt || !Kt.mesh.isEnabled() || !Kt.mesh.isVisible) return 1;
      const Qt = tt.lN.W8(bt).Y_,
        Ct = tt.camera.N_(),
        Jt = tt.camera.P_(),
        pt = Ct[0] - Qt[0],
        It = Ct[1] - Qt[1],
        Tt = Ct[2] - Qt[2];
      if (-(Jt[0] * pt + Jt[1] * It + Jt[2] * Tt) <= 0 || Math.hypot(pt, It, Tt) < .1) return 1;
      const nt = tt.zJ.Hx().getFrameId();
      let ot = Vt.get(Dt);
      if (ot || (ot = {
          frame: -1,
          minimum: new dt.sI,
          maximum: new dt.sI,
          valid: !1
        }, Vt.set(Dt, ot)), ot.frame !== nt)
        if (ot.frame = nt, Dt.pqt) ot.valid = tt.zJ.bZ.getObjectBounds(Dt.iZ, ot.minimum, ot.maximum);
        else {
          ot.minimum.Ett(1 / 0), ot.maximum.Ett(-1 / 0), ot.valid = !1;
          const tt = [Dt.mesh, ...Dt.mesh.getChildMeshes(!1)];
          for (const jt of tt) {
            if (!("getTotalVertices" in jt) || !jt.isEnabled() || !jt.isVisible || !jt.getTotalVertices()) continue;
            jt.computeWorldMatrix();
            const tt = jt.aE().boundingBox;
            ot.minimum.minimizeInPlace(tt.minimumWorld), ot.maximum.maximizeInPlace(tt.maximumWorld), ot.valid = !0
          }
        } if (!ot.valid) return 1;
      const rt = function(tt, jt, bt, dt, qt) {
        const Kt = jt[0] - tt[0],
          Wt = jt[1] - tt[1],
          Dt = jt[2] - tt[2],
          Qt = Math.hypot(Kt, Wt, Dt),
          Ct = -(qt[0] * Kt + qt[1] * Wt + qt[2] * Dt);
        if (Qt < .1 || Ct <= 0) return 0;
        const Jt = (Math.abs(qt[0]) * (dt.x - bt.x) + Math.abs(qt[1]) * (dt.y - bt.y) + Math.abs(qt[2]) * (dt.z - bt.z)) / 2,
          Vt = -(qt[0] * ((bt.x + dt.x) / 2 - tt[0]) + qt[1] * ((bt.y + dt.y) / 2 - tt[1]) + qt[2] * ((bt.z + dt.z) / 2 - tt[2]));
        return Math.max(0, Math.min((Vt + Jt + .01) / Ct, 2 * Jt / Ct, 1 - .1 / Ct))
      }(Qt, Ct, ot.minimum, ot.maximum, tt.camera.P_());
      for (let dt = 0; dt < 3; dt++) Wt[dt] = (Ct[dt] - Qt[dt]) * rt;
      return 1 - rt
    }

    function It(tt, jt) {
      const {
        mesh: bt,
        offset: dt
      } = tt.lN.ybt(jt), Kt = tt.lN.W8(jt).Y_, Wt = Kt[0] + dt[0], Dt = Kt[1] + dt[1], Qt = Kt[2] + dt[2];
      (0, qt.p)(bt, Wt, Dt, Qt)
    }
  },
  40243: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct,
      f: () => Dt,
      h: () => Qt
    });
    var dt = bt(38822),
      qt = bt(38715);
    const Kt = new Set;
    let Wt = null;

    function Dt(tt) {
      Wt = tt
    }

    function Qt(tt) {
      if (!Wt) throw new Error("No SkyMaterial: WebGL2's backend installs it");
      return new Wt("sky", tt)
    }

    function Ct(tt, jt, bt) {
      if (!(0, dt.g)(tt)) return void tt.material.forceCompilation(tt, jt);
      const Wt = () => {
        if (tt.bM()) return void Kt.delete(tt);
        const dt = (0, qt.ab)(tt.material);
        if (![null === dt || void 0 === dt ? void 0 : dt.diffuseTexture, null === dt || void 0 === dt ? void 0 : dt.opacityTexture, null === dt || void 0 === dt ? void 0 : dt.emissiveTexture, null === dt || void 0 === dt ? void 0 : dt.reflectionTexture].every((tt => !tt || bt.prepareTexture(tt)))) return Kt.add(tt), void setTimeout(Wt, 16);
        Kt.delete(tt), jt()
      };
      Wt()
    }
  },
  40355: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => dj,
      B: () => Vj,
      c: () => Pt,
      f: () => xt,
      i: () => wt,
      m: () => gt,
      n: () => Jj,
      o: () => Wj,
      s: () => Kj,
      t: () => ut,
      u: () => kt,
      w: () => Xt
    });
    var dt = bt(1204),
      qt = bt(1274),
      Kt = bt(331),
      Wt = bt(1445),
      Dt = bt(5224),
      Qt = bt(5251),
      Ct = bt(2381),
      Jt = bt(38739),
      Vt = bt(38736),
      pt = bt(39401),
      It = bt(38991),
      Tt = bt(38862),
      nt = bt(38654),
      ot = bt(40358),
      rt = bt(39431),
      it = bt(40190),
      Rt = bt(38703),
      zt = bt(38801),
      lt = bt(645),
      Bt = bt(1290),
      Yt = bt(2065),
      Nt = bt(2167),
      vt = bt(4386),
      Ot = bt(4381),
      St = bt(2116),
      Mt = bt(16),
      Ht = bt(9989),
      ct = bt(5201),
      st = bt(5230),
      mt = bt(5239),
      et = bt(37638);
    const Ut = Object.create(null),
      Gt = Object.create(null),
      xt = {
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
      ht = {
        text: tt => `bolder ${tt}px 'Jetbrains Mono'`
      },
      Zt = 41,
      Pt = {
        icon: Nt.e,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function ut(tt, jt) {
      return tt.flatMap((tt => {
        var bt;
        if ("object" === typeof tt && "chatTag" in tt) return [tt];
        if (Et(tt)) return [tt];
        if ((0, Kt.Db)(tt)) return [{
          str: ""
        }];
        if ((0, Kt.zb)(tt)) {
          const bt = (0, Ht.d)(tt.action);
          if (bt) {
            var Wt;
            const dt = tt.style;
            return [{
              icon: (0, Ht.f)(bt),
              style: {
                fontSize: null !== (Wt = null === dt || void 0 === dt ? void 0 : dt.fontSize) && void 0 !== Wt ? Wt : `${jt}px`,
                opacity: null === dt || void 0 === dt ? void 0 : dt.opacity
              }
            }]
          }
          const dt = (0, St.v)(tt.action, Mt.e.get("isTouchScreen")),
            qt = (0, St.t)(tt.action);
          null === dt && null === qt && console.warn(`No key binding found for action: ${tt.action}`), tt = {
            str: null !== dt && void 0 !== dt ? dt : (0, St.p)(qt),
            style: tt.style
          }
        }
        let Dt;
        return Dt = "string" !== typeof tt && "str" in tt ? tt : {
            str: tt
          }, null !== (bt = Dt.style) && void 0 !== bt && bt.fontSize ? Dt.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Dt.style ? Dt.style.fontSize = `${jt}px` : Dt.style = {
            fontSize: `${jt}px`
          },
          function(tt) {
            if ("object" !== typeof tt.str || !("translationKey" in tt.str)) return [tt];
            const jt = qt.g.get().getCurrentLanguageCode(),
              bt = (0, dt.u)(tt.str.params, Yt.d.shown),
              Kt = (0, dt.A)(jt, tt.str.translationKey, bt);
            if (Kt.every((tt => "string" === typeof tt))) return [tt];
            return Kt.map((jt => "string" === typeof jt ? {
              str: jt,
              style: tt.style
            } : {
              icon: jt.icon,
              style: {
                fontSize: tt.style.fontSize,
                opacity: tt.style.opacity
              }
            }))
          }(Dt)
      }))
    }

    function gt(tt) {
      const jt = Object.keys(tt).length;
      return {
        width: xt.EFFECT_ICON_SIZE * jt,
        height: jt > 0 ? xt.EFFECT_ICON_SIZE : 0
      }
    }

    function Xt(tt) {
      return tt && void 0 !== tt.str
    }

    function Et(tt) {
      return tt && "object" === typeof tt && "icon" in tt && !("mainRGB" in tt)
    }

    function Ft(tt) {
      return tt && "object" === typeof tt && "mainRGB" in tt
    }

    function yt(tt) {
      var jt, bt;
      const dt = null !== (jt = Xt(tt) ? null === (bt = tt.style) || void 0 === bt ? void 0 : bt.fontSize : void 0) && void 0 !== jt ? jt : `${xt.DEFAULT_FONT_SIZE}px`;
      return ht.text(Number(dt.replace("px", "")))
    }

    function Lt(tt) {
      var jt;
      const bt = null !== (jt = Object.hasOwn(et.c, tt) ? et.c[tt] : null) && void 0 !== jt ? jt : (0, Wt.e)(tt, (0, Wt.m)(tt));
      return bt || console.warn(`Unknown rank icon "${tt}" \u2014 not in the bundled Font Awesome subset.`), bt
    }

    function kt(tt) {
      return Ft(tt) ? "" : ft(tt)
    }

    function ft(tt) {
      if (!Xt(tt)) return "";
      if ("string" === typeof tt.str) return tt.str;
      if ("translationKey" in tt.str) {
        const jt = qt.g.get().getCurrentLanguageCode(),
          bt = (0, dt.u)(tt.str.params, Yt.d.shown);
        return (0, dt.D)(jt, tt.str.translationKey, bt)
      }
      return "entityName" in tt.str ? (0, Bt.g)(tt.str.entityName, Yt.d.shown) : ""
    }

    function wt(tt, jt) {
      if ((0, lt.C)(tt) || 0 === tt.length) return {
        width: 0,
        height: 0,
        sizeCache: []
      };
      let bt = 0;
      for (const Wt of tt) {
        const tt = Cj(Wt);
        bt = Math.max(bt, tt)
      }
      const dt = bt + xt.VERTICAL_PADDING,
        qt = [];
      let Kt = 0;
      Kt += jj(void 0, tt[0]);
      for (let Wt = 0; Wt < tt.length; Wt++) {
        const bt = tt[Wt],
          dt = {
            x: Kt,
            width: 0
          };
        Kt += At(bt, jt), Kt += jj(bt, tt[Wt + 1]), dt.width = Kt - dt.x, qt.push(dt)
      }
      return {
        width: Kt,
        height: dt,
        sizeCache: qt
      }
    }

    function At(tt, jt) {
      if (Et(tt)) return Cj(tt);
      if (Ft(tt)) return function(tt) {
        const jt = Lt(tt);
        if (!jt) return Zt;
        const [bt, dt] = jt.icon;
        return Zt * (bt / dt)
      }(tt.icon) + xt.HORIZONTAL_PADDING;
      const bt = yt(tt);
      return function(tt, jt, bt) {
        return bt.font = jt, bt.measureText(tt).width
      }(ft(tt), bt, jt)
    }

    function tj(tt) {
      return Xt(tt) || Et(tt)
    }

    function jj(tt, jt) {
      const bt = tj(tt),
        dt = tj(jt);
      return void 0 === tt && !dt || !bt && void 0 === jt ? 0 : bt !== dt ? .5 * xt.HORIZONTAL_PADDING : 0
    }
    let bj;

    function dj() {
      return bj ??= document.createElement("canvas").getContext("2d"), bj
    }
    const qj = () => 0;

    function Kj(tt, jt, bt, dt, qt) {
      let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : qj;
      jt += jj(void 0, tt[0]);
      for (let Wt = 0; Wt < tt.length; Wt++) {
        const Dt = tt[Wt],
          Qt = Wj(Dt, jt, bt, dt, qt, void 0, Kt);
        jt += 0 === Qt ? 0 : Qt + jj(Dt, tt[Wt + 1])
      }
    }

    function Wj(tt, jt, bt, dt, qt, Wt) {
      var Vt;
      let pt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : qj;
      if (Et(tt)) {
        const dt = Cj(tt);
        return function(tt, jt, bt, dt, qt) {
          var Kt;
          let Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : qj;
          const Vt = (0, Jt.g)(qt);
          bt += xt.VERTICAL_PADDING / 2;
          const pt = Wt(),
            It = (0, Ht.j)(tt.icon),
            Tt = tt => {
              if (pt === Wt())
                if (Vt.imageSmoothingEnabled = It, It && tt.width > tt.height) {
                  const qt = dt * tt.height / tt.width;
                  Vt.drawImage(tt, jt, bt + (dt - qt) / 2, dt, qt)
                } else Vt.drawImage(tt, jt, bt, dt, dt)
            };
          if (Gt[tt.icon]) return void Tt(Gt[tt.icon]);
          if (Ut[tt.icon]) {
            const jt = Ut[tt.icon];
            if (jt.complete) return void Tt(jt)
          }
          const nt = (0, ct.i)(tt.icon, dt);
          if (nt) return void Tt(nt);
          const ot = function(tt) {
              const jt = (0, Ht.h)(tt);
              if (null !== jt) return {
                url: jt,
                type: "padGlyph"
              };
              if (Dt.e.includes(tt)) return {
                url: Ot.e.getTexture(tt, vt.k.ICON).url,
                type: "ingameIcon"
              };
              {
                var bt;
                const jt = null === (bt = Ct.h.itemsClient[tt]) || void 0 === bt ? void 0 : bt.type;
                return Qj.includes(jt) ? (console.error(new Error(`Invalid icon type ${jt} is not supported in nametags`).stack), {
                  url: "",
                  type: ""
                }) : (0, st.b)(jt) ? {
                  url: "",
                  type: jt
                } : "GrayscaleArmour" === jt || Qt.e[tt] ? {
                  url: (0, mt.h)(tt),
                  type: jt,
                  tint: (0, Qt.f)(tt)
                } : {
                  url: (0, mt.h)(tt),
                  type: jt
                }
              }
            }(tt.icon),
            rt = ot.tint;
          let Rt = ot.url;
          if ((0, st.b)(null === (Kt = Ct.h.itemsClient[tt.icon]) || void 0 === Kt ? void 0 : Kt.type)) {
            const jt = tt.icon;
            if (!Ct.h.itemsClient[jt].itemTexture) return void(0, ct.f)(jt, dt).then((tt => {
              Tt(tt), (0, it.i)(qt)
            }), (() => {}));
            Rt = (0, mt.h)(jt)
          }
          if (!Rt) return;
          const zt = new Image;
          It && (zt.crossOrigin = "anonymous");
          if (zt.src = Rt, rt) return void(zt.onload = () => {
            const jt = function(tt, jt) {
              let [bt, dt, qt] = jt;
              const Kt = document.createElement("canvas");
              Kt.width = tt.naturalWidth, Kt.height = tt.naturalHeight;
              const Wt = Kt.getContext("2d");
              return Wt.drawImage(tt, 0, 0), Wt.globalCompositeOperation = "multiply", Wt.fillStyle = `rgb(${bt}, ${dt}, ${qt})`, Wt.fillRect(0, 0, Kt.width, Kt.height), Wt.globalCompositeOperation = "destination-in", Wt.drawImage(tt, 0, 0), Kt
            }(zt, rt);
            Gt[tt.icon] = jt, Tt(jt), (0, it.i)(qt)
          });
          Ut[tt.icon] = zt, zt.onload = () => {
            Tt(zt), (0, it.i)(qt)
          }
        }(tt, jt, bt, dt, qt, pt), dt
      }
      const It = (0, Jt.g)(qt);
      if (Ft(tt)) {
        const qt = null !== Wt && void 0 !== Wt ? Wt : At(tt, It);
        return function(tt, jt, bt, dt, qt, Kt) {
          var Wt, Dt;
          Kt.fillStyle = tt.mainRGB, Kt.fillRect(jt, bt, dt, qt);
          const Qt = Lt(tt.icon);
          if (!Qt) return;
          const Ct = (null === (Wt = tt.nameTag) || void 0 === Wt ? void 0 : Wt.iconRGB) || "white",
            Jt = (null === (Dt = tt.nameTag) || void 0 === Dt ? void 0 : Dt.iconShadowRGB) || "black",
            [Vt, pt, , , It] = Qt.icon,
            Tt = "string" === typeof It ? It : It.join(" "),
            nt = Zt / pt,
            ot = jt + (dt - Vt * nt) / 2,
            rt = bt + (qt - Zt) / 2,
            it = new Path2D(Tt),
            Rt = Kt;
          for (const zt of [-1, 1])
            for (const tt of [-1, 1]) Dj(Rt, it, ot + xt.TEXT_SHADOW_WIDTH * zt, rt + xt.TEXT_SHADOW_WIDTH * tt, nt, Jt);
          Dj(Rt, it, ot, rt, nt, Ct)
        }(tt, jt, bt, qt, dt, It), qt
      }
      const Tt = ft(tt);
      if (0 === Tt.length) return 0;
      const nt = yt(tt);
      It.font = nt;
      const ot = null !== Wt && void 0 !== Wt ? Wt : At(tt, It),
        rt = Xt(tt) && null !== (Vt = (0, Kt.fc)(tt.style)) && void 0 !== Vt ? Vt : "white";
      let Rt = bt + dt;
      return Rt -= xt.VERTICAL_PADDING, Rt += Xt(tt) ? 5 : 0,
        function(tt, jt, bt, dt, qt, Kt, Wt) {
          let Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : xt.TEXT_SHADOW_WIDTH;
          for (const Qt of [-1, 1])
            for (const qt of [-1, 1]) aj(Wt, tt, jt + Dt * Qt, bt + Dt * qt, dt, Kt);
          aj(Wt, tt, jt, bt, dt, qt)
        }(Tt, jt, Rt, nt, rt, "black", It), ot
    }

    function Dj(tt, jt, bt, dt, qt, Kt) {
      tt.save(), tt.translate(bt, dt), tt.scale(qt, qt), tt.fillStyle = Kt, tt.fill(jt), tt.restore()
    }

    function aj(tt, jt, bt, dt, qt, Kt) {
      tt.font = qt, tt.fillStyle = Kt, tt.fillText(jt, bt, dt)
    }
    const Qj = ["Gun"];

    function Cj(tt) {
      if (Xt(tt) || Et(tt)) {
        var jt, bt;
        const dt = null !== (jt = null === (bt = tt.style) || void 0 === bt ? void 0 : bt.fontSize) && void 0 !== jt ? jt : `${xt.DEFAULT_FONT_SIZE}px`;
        return Number(dt.replace("px", "")) || xt.DEFAULT_FONT_SIZE
      }
      return xt.DEFAULT_FONT_SIZE
    }

    function Jj(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Wt = tt.zJ.Hx(),
        Dt = (0, it.e)(tt, `${bt}Tex`, dt, qt, {
          mipped: Vt.g.nearestLinearMipLinear,
          unmipped: Vt.g.nearestLinearMipNearest
        }),
        Qt = (0, pt.j)(tt.zJ, bt, (0, It.h)({
          width: 1,
          height: 1
        }));
      Qt.metadata = new tt.zJ.PT, Qt.metadata[Tt.B] = !0, Qt.billboardMode = nt.b.BILLBOARDMODE_ALL, Qt.renderingGroupId = ot.d;
      const Ct = tt.lN.add([0, 0, 0], 1, 1, Qt, [0, 0, 0]);
      let Jt;
      tt.lN.wZ(Ct, tt.lN.names.iN, {
        pI: jt
      });
      const {
        mirror: lt
      } = (0, Rt.d)({
        name: `${bt}Mat`,
        xT: Wt,
        sets: {
          specularColor: [0, 0, 0],
          ambientColor: [1.3, 1.3, 1.3],
          emissiveColor: [1, 1, 1],
          ...(0, it.f)(Dt)
        },
        features: jt => {
          (0, it.b)(jt, "planes"), Jt = (0, zt.b)(jt, tt.zJ, Kt ? {
            x: 1,
            y: 1,
            z: 1,
            w: 1
          } : void 0)
        },
        unrendered: !0,
        freeze: !0
      });
      return Qt.material = lt, Kt ? tt.lN.ybt(Ct).nQt = !1 : (0, rt.f)(Qt), Qt.Zx.add((() => {
        lt.dispose(!1, !0)
      })), {
        planeEId: Ct,
        plane: Qt,
        texture: Dt,
        lightState: Jt
      }
    }

    function Vj(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const qt = (0, ot.n)(jt, bt, dt);
      return tt.renderingGroupId = qt ? ot.d : ot.i, qt
    }
  },
  40190: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ct,
      e: () => Wt,
      f: () => Qt,
      i: () => Dt
    });
    var dt = bt(38739),
      qt = bt(38715),
      Kt = bt(40198);

    function Wt(tt, jt, bt, qt, Kt) {
      const Wt = function(tt) {
          return !tt.zJ.engine.needPOTTextures
        }(tt),
        Dt = Wt ? Kt.mipped : Kt.unmipped;
      return (0, dt.h)(tt.zJ.Hx(), jt, {
        width: bt,
        height: qt,
        mipmaps: Wt,
        samplingMode: Dt,
        hasAlpha: !0
      })
    }

    function Dt(tt) {
      (0, dt.L)(tt, !0, !tt.sampler.noMipmap)
    }

    function Qt(tt) {
      return {
        diffuseTexture: tt,
        useAlphaFromDiffuseTexture: !0,
        transparencyMode: qt.q.alphaTestAndBlend,
        alphaCutOff: .05,
        alphaMode: qt.e.premultiplied,
        forceDepthWrite: !0
      }
    }

    function Ct(tt, jt) {
      tt.diffuseTexture.sampler.noMipmap || (0, qt.t)(tt, Kt.f, {
        lodBias: Kt.d[jt]
      })
    }
  },
  40252: (tt, jt, bt) => {
    function dt(tt, jt) {
      return "object" === typeof tt && null !== tt ? Object.assign(tt, {
        startStep: jt
      }) : tt
    }

    function qt(tt) {
      return "object" === typeof tt && null !== tt && "startStep" in tt ? tt.startStep : null
    }
    bt.d(jt, {
      b: () => qt,
      f: () => dt
    })
  },
  40305: (tt, jt, bt) => {
    var dt = {
      "./cape_cow_cream.png": 29164,
      "./cape_cow_normal.png": 29168,
      "./cape_creator_level1.png": 29173,
      "./cape_creator_level2.png": 29182,
      "./cape_creator_level3.png": 29186,
      "./cape_none.png": 29193,
      "./cape_pig.png": 29198,
      "./cape_sheep.png": 29203,
      "./cape_super.png": 29207,
      "./cape_super_inverted.png": 29210,
      "./cape_youtuber.png": 29214
    };

    function qt(tt) {
      var jt = Kt(tt);
      return bt(jt)
    }

    function Kt(tt) {
      if (!bt.o(dt, tt)) {
        var jt = new Error("Cannot find module '" + tt + "'");
        throw jt.code = "MODULE_NOT_FOUND", jt
      }
      return dt[tt]
    }
    qt.keys = function() {
      return Object.keys(dt)
    }, qt.resolve = Kt, tt.exports = qt, qt.id = 40305
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);