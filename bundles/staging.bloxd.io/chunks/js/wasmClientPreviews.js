export const id = 82;
export const ids = [82];
export const modules = {
  43475: (ff, tf, If) => {
    function bf(ff) {
      return void 0 === ff ? void 0 : [ff[0], ff[1], ff[2]]
    }

    function ef(ff) {
      const tf = ff.particles;
      return {
        opts: {
          texture: tf.texture,
          capacity: tf.capacity,
          minLifeTime: tf.minLifeTime,
          maxLifeTime: tf.maxLifeTime,
          minSize: tf.minSize,
          maxSize: tf.maxSize,
          minEmitPower: tf.minEmitPower,
          maxEmitPower: tf.maxEmitPower,
          emitRate: tf.emitRate,
          gravity: bf(tf.gravity),
          dir1: bf(tf.dir1),
          dir2: bf(tf.dir2),
          colorGradients: tf.colorGradients,
          blendMode: tf.blendMode
        },
        half: [tf.width / 2, tf.height / 2, tf.depth / 2]
      }
    }
    If.d(tf, {
      e: () => ef
    })
  },
  42592: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      f: () => Ef
    });
    var bf = If(125);
    const ef = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Lf = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      nf = ef;
    new Map, new Map, new Map;

    function Ef(ff) {
      var tf;
      return null !== (tf = (0, bf.c)(Lf, ff)) && void 0 !== tf ? tf : null
    }

    function af(ff) {
      var tf;
      return null !== (tf = (0, bf.c)(nf, ff)) && void 0 !== tf ? tf : null
    }
  },
  40223: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      e: () => Lf
    });
    const bf = new WeakMap;

    function ef(ff, tf) {
      return bf.set(ff, tf), ff
    }

    function Lf(ff) {
      var tf;
      return null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : null
    }
  },
  43483: (ff, tf, If) => {
    function bf(ff, tf, If) {
      return new Promise((bf => {
        const ef = setTimeout((() => {
            Lf(), bf(null)
          }), If),
          Lf = tf((() => {
            clearTimeout(ef);
            const tf = ff();
            bf(null === tf ? null : function(ff) {
              if (0 === ff.width || 0 === ff.height) return null;
              const tf = document.createElement("canvas");
              tf.width = ff.width, tf.height = ff.height;
              const If = tf.getContext("2d");
              return If ? (If.drawImage(ff, 0, 0), tf) : null
            }(tf))
          }))
      }))
    }
    If.d(tf, {
      e: () => bf
    })
  },
  39589: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      f: () => Lf
    });
    const bf = 4e5,
      ef = 2;

    function Lf(ff, tf, If) {
      let [Lf, nf] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ff, tf], Ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bf, af = Math.min(Number.isFinite(If) && If > 0 ? If : 1, ef);
      const df = Math.max(0, Lf, ff) * Math.max(0, nf, tf) * af * af;
      return df > Ef && (af *= Math.sqrt(Ef / df)), [Math.max(1, Math.floor(Math.max(0, ff) * af)), Math.max(1, Math.floor(Math.max(0, tf) * af))]
    }
  },
  53216: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      WasmPreviewHost: () => xt,
      pageBuiltInAnimationPack: () => zf,
      pagePreviews: () => zt,
      previewModule: () => bt
    });
    var bf = If(3091),
      ef = If(736);
    const Lf = "[bloxd-wasm-client]";

    function nf(ff) {
      const tf = {
        wasm: "unknown",
        client: String(ef.e)
      };
      try {
        var If;
        tf.wasm = null !== (If = null === ff || void 0 === ff ? void 0 : ff.RD()) && void 0 !== If ? If : tf.wasm
      } catch {}
      return tf
    }
    async function Ef(ff) {
      if (ff.length < 2 || 31 !== ff[0] || 139 !== ff[1]) return ff;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: tf
        } = await Promise.resolve().then((() => If(5242)));
        return tf(ff)
      }
      const tf = new Blob([ff]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(tf).arrayBuffer())
    }

    function af(ff, tf, bf, ef) {
      Promise.resolve().then((() => If(39841))).then((If => {
        let {
          reportDataLoadFailure: Lf
        } = If;
        Lf(ff, tf, bf, ef)
      }), (tf => {
        console.warn(`${Lf} ${ff} didn't load, and the report couldn't be sent`, bf.error, tf)
      }))
    }
    const df = [3e4, 12e4, 3e5];
    class sf {
      constructor(ff) {
        this.deps = ff, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((ff => {
          this.resolveSet = ff
        }))
      }
      provide(ff) {
        return this.loading ??= this.load(ff), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(ff) {
        if (null !== this.setBytes) {
          if (ff.JF(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const tf = this.instance,
          If = nf(ff),
          bf = await async function(ff, tf) {
            let If;
            try {
              If = await ff()
            } catch (bf) {
              return {
                stage: "fetch",
                error: bf
              }
            }
            try {
              return tf(If) ? null : {
                stage: "decode",
                error: null
              }
            } catch (bf) {
              return {
                stage: "decode",
                error: bf
              }
            }
          }((() => this.deps.fetch()), (If => {
            if (tf !== this.instance) return this.setBytes = If, !0;
            const bf = ff.JF(If);
            return bf && (this.setBytes = If, this.resolveSet(If)), bf
          }));
        if (null !== bf && tf === this.instance) {
          if ("fetch" === bf.stage) {
            this.loading = null;
            const If = df[this.retries++];
            void 0 !== If && this.deps.later((() => {
              tf === this.instance && this.provide(ff)
            }), If)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(bf, If))
        }
      }
    }
    let Df = null;

    function zf() {
      return Df ??= new sf({
        fetch: async () => Ef(await (0, bf.D)(uf(), {
          priority: "low"
        })),
        onFailed: (ff, tf) => {
          af("builtInAnimations", uf(), ff, tf)
        },
        later: (ff, tf) => {
          setTimeout(ff, tf)
        }
      }), Df
    }

    function uf() {
      return If(53225)
    }
    var Xf = If(3087),
      of = If(1387),
      Cf = If(1004),
      wf = If(998),
      Uf = If(2256),
      Jf = If(6959),
      rf = If(39749),
      Tf = If(39794),
      Of = If(42113),
      kf = (If(39873), If(39580)),
      Kf = If(39929),
      lf = If(39934),
      Bf = If(39941),
      Qf = If(39767),
      Yf = If(42163),
      Af = If(42165),
      Sf = If(39740),
      Vf = If(42015),
      jf = If(42046),
      Rf = If(39963),
      Pf = If(42061),
      yf = If(42122),
      mf = If(39625),
      hf = If(39544),
      vf = If(3084),
      Nf = If(39589);
    const Gf = "[bloxd-previews]",
      Zf = "their module trapped elsewhere",
      xf = "it has no renderer build",
      Mf = 0,
      Wf = 1,
      qf = 2,
      gf = 3,
      pf = 1,
      Ff = 2,
      Hf = 3,
      ft = 0,
      tt = 1,
      It = 2;

    function bt(ff) {
      const tf = ff,
        If = (0, rf.ab)(ff),
        bf = (0, rf.v)(ff);
      return null !== If && null !== bf && "function" === typeof tf.Ip && "function" === typeof tf.Cp && "function" === typeof tf.uF && "function" === typeof tf.kF ? tf : null
    }

    function et() {
      return If(53229)
    }
    async function Lt(ff, tf, bf) {
      var ef;
      let Lf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ff && (0, Sf.I)();
      const Ef = await (0, Sf.ab)();
      if (null === Ef || (0, rf.z)(Ef) || (0, Sf.f)()) return;
      const af = "webgpu" === Ef.backend;
      if (!af && "lost" !== ff) return;
      const df = af && (0, wf.o)(Ef.adapter, null !== bf && void 0 !== bf ? bf : null, "lost" === ff, Lf),
        sf = null !== (ef = "lost" === ff ? (0, Tf.i)((0, Xf.K)() ? (0, rf.ab)((0, Xf.x)()) : null) : void 0) && void 0 !== ef ? ef : tf,
        Df = af ? (0, rf.tb)(ff, void 0, (0, Tf.c)(sf)) : (0, Uf.l)() ? null : Uf.e;
      if (null === Df) {
        (0, Sf.z)();
        try {
          await async function(ff, tf, bf, ef, Lf) {
            let {
              restoreLost: Ef,
              adapterRemembered: af
            } = Lf;
            const df = (0, Xf.K)(),
              {
                flushCrashReports: sf,
                reportRenderReload: Df
              } = await Promise.resolve().then((() => If(39841)));
            Df(ff.backend, ef, nf(df ? (0, Xf.x)() : null), {
              from: "home",
              cause: tf,
              restoreLost: Ef,
              adapterRemembered: af,
              ...nt(ff, tf, bf)
            }), await sf(jf.b)
          }(Ef, ff, sf, null !== bf && void 0 !== bf ? bf : "start_failed" === ff ? 0 : 1, {
            restoreLost: Lf,
            adapterRemembered: df
          })
        } catch (uf) {
          console.warn(`${Gf} ${Ef.backend} failed at home (${ff}), and its report couldn't be sent`, uf)
        }(0, jf.d)()
      } else {
        var zf;
        const tf = nt(Ef, ff, sf),
          bf = `${af?"WebGPU":"WebGL"} failed at home (${ff}${void 0===tf.error?"":`: ${tf.error instanceof Error?tf.error.message:(0,hf.f)(tf.error)}`}) and ${Df}`;
        console.warn(`${Gf} ${bf}: the previews stop`, null !== (zf = tf.error) && void 0 !== zf ? zf : ""), (0, Sf.A)({
          why: bf,
          webgpu: af
        });
        try {
          const {
            countRenderLost: bf
          } = await Promise.resolve().then((() => If(39841)));
          bf(ff, tf.error, tf.context)
        } catch (of) {
          console.warn(`${Gf} ${Ef.backend} failed at home (${ff}), and its count couldn't be sent`, of)
        }
      }
    }

    function nt(ff, tf, If) {
      let {
        adapter: bf
      } = ff;
      return {
        error: If,
        context: {
          adapter: bf,
          boundAtMs: "start_failed" === tf ? null : (0, Sf.Y)(),
          indirectHangs: (0, Sf.M)(),
          restoresSkipped: (0, Sf._)()
        }
      }
    }
    let Et = xf;
    async function dt(ff) {
      if (!(0, Xf.K)()) {
        await (null === ff || void 0 === ff ? void 0 : ff("renderer pick", {
          longStep: !0
        }));
        const tf = await (0, Sf.ab)();
        if (null === tf) return Et = xf, null;
        if ((0, rf.z)(tf)) return Et = function(ff) {
          return (0, rf.B)(ff) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${ff.missing.join(", ")}`
        }(tf), null;
        const If = await tf.load();
        if (await (null === ff || void 0 === ff ? void 0 : ff("renderer instantiation", {
            longStep: !0
          })), await (0, Vf.c)(If), !(0, Xf.K)()) return Et = `its ${tf.backend} renderer build didn't load`, null
      }
      const tf = bt((0, Xf.x)());
      return null === tf && (Et = "its module has no previews"), tf
    }
    class ct {
      constructor(ff, tf, If, bf, ef, Lf) {
        this.page = ff, this.host = tf, this.id = If, this.canvas = bf, this.size = ef, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const nf = {
            ...Lf.images,
            glbUrl: ff => {
              var tf;
              return null !== (tf = this.models.drawnUrl(ff)) && void 0 !== tf ? tf : Lf.images.glbUrl(ff)
            }
          },
          Ef = tf => ff.modelFile(tf);
        this.images = new Of.h(nf, (ff => {
          console.warn(`${Gf} image ${ff.key.kind}:${ff.key.index}:${ff.key.word} failed`, ff.error)
        }), {
          fetchFile: Ef,
          fetchImage: tf => ff.imageFile(tf)
        }), ff.startModels(), this.models = new Kf.i(Lf.files, ((tf, If) => ff.buildModel(tf, If)), (ff => {
          console.warn(`${Gf} model file ${ff.file} (${ff.url}) failed`, ff.error)
        }), {
          fetchFile: Ef,
          onWritten: (ff, tf) => {
            this.images.glbWritten(ff, tf)
          },
          onTaken: (ff, tf) => {
            this.images.glbTaken(ff, tf)
          }
        }), this.write = (ff, tf, If) => {
          if (this.closed) return !0;
          if (ff === Kf.d) {
            const ff = new DataView(If.buffer, If.byteOffset, Bf.b),
              bf = ff.getUint32(0, !0),
              ef = ff.getUint32(Bf.d, !0),
              Lf = this.page.hostCall(It, (() => this.host.Cff(this.id, bf, tf, If.subarray(Bf.b))));
            return this.outcomes.push([ef, Lf]), !0
          }
          return ff === Of.d && (this.page.hostCall(void 0, (() => {
            this.host.Uff(this.id, If)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      get whyStopped() {
        return this.page.whyStopped
      }
      resize(ff, tf, If, bf) {
        if (this.closed) return;
        const [ef, Lf] = (0, Nf.f)(ff, tf, this.page.dpr(), If, bf);
        ef === this.size[0] && Lf === this.size[1] || (this.size = [ef, Lf], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, ef, Lf)
        })), this.changed())
      }
      setMob(ff, tf, If, bf) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Qff(this.id, ff, tf, If, bf))))
      }
      setPet(ff, tf, If, bf) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Sff(this.id, ff, tf, If, bf))))
      }
      setPlayer(ff, tf, If) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Tff(this.id, ff, tf, If))))
      }
      setCompanions(ff) {
        var tf;
        let {
          pet: If,
          aura: bf
        } = ff;
        if (this.closed) return;
        const ef = null !== (tf = null === If || void 0 === If ? void 0 : If.model) && void 0 !== tf ? tf : -1,
          Lf = new Float64Array(If ? [If.scale, ...If.offset, If.yawOffset, If.bobAmplitude, If.bobHz] : []),
          nf = new Float64Array(bf ? [...bf.offset, ...bf.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var ff, tf;
          this.host.rff(this.id, ef, Lf, null !== (ff = null === If || void 0 === If ? void 0 : If.flyClip) && void 0 !== ff ? ff : "", null !== (tf = null === bf || void 0 === bf ? void 0 : bf.opts) && void 0 !== tf ? tf : "", nf)
        }))
      }
      setNametag(ff, tf, If) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.Yff(this.id, ff, tf, If)
        })))
      }
      setFigure(ff, tf, If, bf) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.kff(this.id, ff, tf, If, bf))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const ff = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === ff || ff.length < 3 ? null : {
          alpha: ff[0],
          beta: ff[1],
          radius: ff[2]
        }
      }
      setOrbit(ff) {
        let {
          alpha: tf,
          beta: If,
          radius: bf
        } = ff;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.Aff(this.id, tf, If, bf)
        })))
      }
      get skipsFrames() {
        return this.parked && !this.restaging || this.still && !this.parked && this.holdsPicture
      }
      get isSettled() {
        return this.quiet >= 3 && !this.changedSinceFrame
      }
      get holdsPicture() {
        return this.isSettled && this.drawnSinceBusy
      }
      get idleParked() {
        return this.skipsFrames && !this.loading
      }
      get loading() {
        return (this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered) > 0 || this.images.waiting > 0 || this.images.inFlight > 0
      }
      setParked(ff) {
        this.closed || ff === this.parked || (this.parked = ff, ff ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(ff) {
        this.closed || ff === this.still || (this.still = ff, ff || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((ff => {
          this.settled.push(ff)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, Yf.e)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, kf.q)(), this.page.wake()
      }
      endRestage() {
        var ff;
        this.restaging = !1, null === (ff = this.restageHold) || void 0 === ff || ff.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [ff, tf] of this.outcomes) {
          const If = tf === ft ? [] : [tf === tt ? ff : (ff | Kf.g) >>> 0];
          this.models.taken(ff, If)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ff) {
        let tf = !1;
        if (ff) {
          const ff = this.host.Rff(this.id);
          for (const tf of ff) this.models.request(tf);
          const If = this.host.jff(this.id);
          If.length > 0 && this.images.onEvent(If), tf = ff.length > 0 || If.length > 0
        }
        this.changedSinceFrame = !1;
        const If = tf || this.loading;
        this.quiet = If ? 0 : this.quiet + 1, If ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(ff) {
        this.page.hostCall(void 0, (() => {
          const tf = this.host.close(this.id);
          tf.length > 0 && this.images.onEvent(tf), this.page.isTrapped || ff.uF(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const ff = this.settled;
        this.settled = [];
        for (const tf of ff) tf()
      }
    }
    class st {
      constructor(ff) {
        this.deps = ff, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = xf, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ff => {
            this.modelsFailed(ff)
          },
          onWorkerLost: ff => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Gf} a model worker was lost: ${ff}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.idleListeners = new Set, this.yD = {
          setShaderPack: (ff, tf, If, bf, ef) => (this.shaderPackArgs = [ff, tf, If, bf, ef], this.handOverShaderPack(), !0)
        }, this.frame = ff => {
          this.frameId = null;
          const tf = this.host;
          if (!(null === tf || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(ff)) try {
              this.drawFrame(tf, ff)
            } catch (If) {
              if (!this.stopIfTrapped(If) && (this.stop(`their frame threw: ${(0,hf.f)(If)}`), (0, rf.C)(If))) return void this.deps.onRenderFailed("frames_refused", If);
              console.warn(`${Gf} the previews stopped: their frame threw`, If)
            } else this.startFrames()
        }, ff.pack.onChange((() => {
          this.packChanged()
        })), ff.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const ff of this.previews.values()) ff.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const ff of this.previews.values()) ff.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var ff, tf;
        return null !== (ff = null === (tf = this.host) || void 0 === tf ? void 0 : tf.attached()) && void 0 !== ff && ff
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ff, tf) => ff + tf), 0) / this.costs.length
      }
      async bindSession(ff, tf, If) {
        const bf = this.binding,
          ef = this.sessionEnds;
        try {
          const Lf = this.hostOf(ff);
          if (!Lf.wff()) {
            const tf = (0, Pf.c)().sampleCount,
              nf = await If(tf);
            if (this.sessionEnds !== ef) return this.keepRendererOfEndedSession(ff, Lf, nf, tf, bf), tf;
            if (!Lf.o5(nf)) throw new Error("the page has a renderer already");
            (0, Sf.E)(performance.now()), this.samples = tf, (0, yf.f)((0, rf.v)(ff))
          }
          if (!Lf.attach(tf)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === bf && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ff, tf, If, bf, ef) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== ef) try {
          If.free()
        } catch (Lf) {
          console.warn(`${Gf} an ended session's renderer didn't free`, Lf)
        } else tf.o5(If) && ((0, Sf.E)(performance.now()), this.samples = bf, (0, yf.f)(this.registryOf(ff)))
      }
      async beginSession() {
        var ff;
        let tf = () => {};
        const If = new Promise((ff => {
          tf = ff
        }));
        this.binding = {
          done: If,
          release: tf
        }, await (null === (ff = this.opening) || void 0 === ff ? void 0 : ff.catch((() => null)));
        const bf = this.pageCanvas;
        return this.pageCanvas = null, bf
      }
      endSession(ff) {
        var tf, If;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = ff, this.endBinding(), ff) {
          try {
            var bf;
            null === (bf = this.host) || void 0 === bf || bf.detach()
          } catch (ef) {
            return void console.warn(`${Gf} the session's core kept the page's renderer`, ef)
          }!0 === (null === (tf = this.host) || void 0 === tf ? void 0 : tf.attached()) && console.warn(`${Gf} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (If = this.host) || void 0 === If ? void 0 : If.wff()) && (0, yf.f)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(ff) {
        return this.idleListeners.add(ff), this.noteIdle(), () => {
          this.idleListeners.delete(ff)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const ff = [...this.idleListeners];
        this.idleListeners.clear();
        for (const If of ff) try {
          If()
        } catch (tf) {
          console.warn(`${Gf} a wait for the previews to close threw`, tf)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const ff = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, yf.f)(null);
        try {
          null === ff || void 0 === ff || ff.free()
        } catch (tf) {
          console.warn(`${Gf} the previews' host didn't free as the core recycled`, tf)
        }
        return !0
      }
      endBinding() {
        var ff;
        null === (ff = this.binding) || void 0 === ff || ff.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(ff, tf, If, bf) {
        const ef = await this.renderingHost(),
          Lf = this.module;
        if (null === ef || null === Lf) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(ef), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Lf)
        }));
        const nf = this.nextId++,
          Ef = this.deps.createCanvas(),
          [af, df] = (0, Nf.f)(tf, If, this.deps.dpr(), bf);
        Ef.width = af, Ef.height = df;
        if (!this.guarded((() => (Lf.Cp(nf, Ef), ef.open(nf, af, df, ff))))) throw this.hostCall(void 0, (() => {
          Lf.uF(nf)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const sf = new ct(this, ef, nf, Ef, [af, df], this.deps);
        return this.previews.set(nf, sf), this.startFrames(), sf
      }
      prefetch(ff) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ff) : Promise.resolve(this.module)).then((async tf => {
          null !== tf && (await (null === ff || void 0 === ff ? void 0 : ff("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ff) {
        return this.prefetchedOr(ff, this.deps.fetchModel)
      }
      imageFile(ff) {
        return this.prefetchedOr(ff, bf.D)
      }
      prefetchedOr(ff, tf) {
        const If = this.prefetchedFiles.get(ff);
        return void 0 === If ? tf(ff) : If.catch((() => tf(ff)))
      }
      async prefetchPlayerFiles() {
        const ff = this.deps.playerFile().then((ff => this.deps.files.url(ff))),
          tf = await Promise.all([ff, this.deps.images.lifeformAtlasUrl(Yf.b)]).catch((() => null));
        if (null === tf) return;
        const [If, bf] = tf, ef = (ff, tf) => {
          if (null === ff) return;
          const If = tf(ff);
          this.prefetchedFiles.set(ff, If), If.catch((() => {
            this.prefetchedFiles.delete(ff)
          }))
        };
        ef(If, (ff => this.modelFile(ff))), ef(bf, (ff => this.imageFile(ff)))
      }
      loadModule(ff) {
        return this.moduleLoad ??= this.deps.loadModule(ff).then((ff => (null === ff && (this.moduleLoad = null), ff)), (ff => {
          throw this.moduleLoad = null, ff
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((ff => {
          throw this.animationTable = null, ff
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((ff => (this.modelsFailed(ff), () => new Promise((() => {})))))
      }
      buildModel(ff, tf) {
        return this.startModels(), this.models.then((If => If(ff, tf))).then((ff => this.unavailable ? new Promise((() => {})) : ff))
      }
      restartModelsIfFailed() {
        const ff = [...this.previews.values()].some((ff => !ff.idleParked));
        !this.unavailable || this.modelsRestarted || ff || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ff) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Gf} the model workers didn't start: models won't draw in the previews`, ff))
      }
      called(ff) {
        return 0 !== ff && this.logError(ff, 0), ff
      }
      closePreview(ff) {
        this.previews.delete(ff.id), null !== this.module && ff.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(ff) {
        if (null !== this.module && this.module !== ff) throw new Error("a second renderer module on one page");
        return this.module = ff, null === this.host && (this.host = this.guarded((() => new ff.Ip)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ff
        } = this;
        null !== ff && this.outsideCall("the game's start or end", (() => {
          ff.Kff(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: ff,
          shaderPackArgs: tf
        } = this;
        null !== ff && null !== tf && (this.outsideCall("the shader pack's hand-over", (() => {
          ff.B5(...tf) || console.warn(`${Gf} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(ff, tf) {
        try {
          this.hostCall(void 0, tf)
        } catch (If) {
          this.stop(`${ff} threw: ${(0,hf.f)(If)}`), console.warn(`${Gf} the previews stopped: ${ff} threw`, If)
        }
      }
      async loadAnimations(ff) {
        const tf = nf(null),
          If = this.module;
        try {
          tf.wasm = null === If ? tf.wasm : this.hostCall(tf.wasm, (() => If.RD()))
        } catch {}
        let bf, ef;
        try {
          bf = await this.fetchAnimationTable()
        } catch (Lf) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Lf
          }, tf)
        }
        if (!this.settleIfTrapped()) {
          try {
            ef = ff.Jff(bf)
          } catch (Lf) {
            if (this.stopIfTrapped(Lf)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Lf
            }, tf)
          }
          ef || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, tf)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = Zf, null;
        const ff = this.host;
        return null !== ff && this.guarded((() => ff.wff())) ? ff : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var ff;
        const tf = null !== (ff = this.module) && void 0 !== ff ? ff : await this.loadModule();
        if (null === tf) return this.noHostWhy = Et, null;
        const If = this.hostOf(tf),
          bf = () => this.guarded((() => If.wff()));
        if (bf()) return If;
        const ef = (0, Sf.U)();
        if (null !== ef || (0, Sf.f)()) return this.noHostWhy = null !== ef ? `its renderer was lost at home: ${ef.why}` : "it is reloading", null;
        const Lf = this.deps.createCanvas();
        Lf.width = 1, Lf.height = 1;
        const nf = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = Zf, null;
        const Ef = (0, Pf.c)().sampleCount;
        let af;
        try {
          af = await (0, rf.F)(tf, "previewRenderer", Lf, Ef, mf.c, nf)
        } catch (df) {
          throw df instanceof Qf.e ? this.stopForTrap(df) : (0, rf.D)(df) && await this.deps.onRenderFailed("start_failed", df), df
        }
        return this.guarded((() => If.o5(af))) ? ((0, Sf.E)(performance.now()), this.samples = Ef, this.pageCanvas = Lf, (0, yf.f)(this.registryOf(tf)), If) : bf() ? If : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const ff of this.previews.values())
          if (!ff.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ff, tf) {
        for (const nf of this.previews.values()) nf.feed();
        if (this.stopped) return;
        this.module.kF(this.deps.heldLow());
        const If = this.deps.now(),
          bf = ff.frame(tf);
        this.costs.push(this.deps.now() - If), this.costs.length > 120 && this.costs.shift();
        const ef = 0 !== (256 & bf),
          Lf = 255 & bf;
        this.lastFrameDrew = 0 !== (512 & bf);
        for (const nf of this.previews.values()) {
          if (this.stopped) return;
          nf.collect(ef)
        }
        if (!this.stopped) {
          if (0 !== (512 & bf) && this.deps.onDrew(), ef) {
            const tf = ff.Vff();
            for (let ff = 0; ff + 1 < tf.length; ff += 2) tf[ff] === Jf.Q.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(tf[ff], tf[ff + 1])
          }
          if (Lf === pf) {
            const tf = ff.Xff(),
              If = tf[2] === Jf.Uc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${If})`), void this.deps.onRenderFailed(If, void 0, tf[1], tf[2] === Jf.Uc.RESTORE_LOST)
          }
          if (Lf === Ff) return this.stop(`renderer error ${ff.Dff()} (detail ${ff.uff()})`), void this.deps.onFatal(ff.Dff(), ff.uff());
          if (Lf === Hf) return this.stop("the page's renderer went with its session"), void console.warn(`${Gf} the previews stopped: the page's renderer went with its session`);
          (0, Cf.d)(tf), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Zf : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Sf.f)() && null === (0, Sf.U)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Qf.j)(this.module) || "failed" === (0, Xf.t)())
      }
      hostCall(ff, tf) {
        if (this.settleIfTrapped()) return ff;
        try {
          return tf()
        } catch (If) {
          if (this.stopIfTrapped(If)) return ff;
          throw If
        }
      }
      guarded(ff) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return ff()
        } catch (tf) {
          throw this.stopIfTrapped(tf), tf
        }
      }
      registryOf(ff) {
        return {
          Xp: (tf, If) => {
            this.hostCall(void 0, (() => {
              ff.Xp(tf, If)
            }))
          },
          Qp: tf => {
            this.hostCall(void 0, (() => {
              ff.Qp(tf)
            }))
          },
          ...void 0 === ff.Bp ? {} : {
            Bp: (tf, If) => {
              this.hostCall(void 0, (() => {
                var bf;
                null === (bf = ff.Bp) || void 0 === bf || bf.call(ff, tf, If)
              }))
            }
          },
          ...void 0 === ff.Dp ? {} : {
            Dp: tf => {
              this.hostCall(void 0, (() => {
                var If;
                null === (If = ff.Dp) || void 0 === If || If.call(ff, tf)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(Zf), (0, yf.f)(null)), !0)
      }
      stopIfTrapped(ff) {
        return !(null === this.module || !(0, Qf.l)(this.module, ff)) && (this.stopForTrap(ff), !0)
      }
      stopForTrap(ff) {
        this.stop(`their module trapped: ${(0,hf.f)(ff)}`), (0, yf.f)(null), (0, vf.c)("previews", ff)
      }
      stop(ff) {
        this.stopped = !0, this.stopCause ??= ff;
        for (const tf of this.previews.values()) tf.abandon();
        this.noteIdle()
      }
      logError(ff, tf) {
        const If = `${ff}:${tf}`;
        this.loggedErrors.has(If) || (this.loggedErrors.add(If), console.warn(`${Gf} error ${ff} (detail ${tf})`))
      }
    }
    let Dt = null;

    function zt() {
      return Dt ??= new st(function() {
        const ff = (0, lf.q)(of.clientSideServerUrls.staticUrl, {
          packUrl: ff => {
            var tf, If;
            return null !== (tf = null === (If = Yf.d.current) || void 0 === If ? void 0 : If.modelUrl(ff)) && void 0 !== tf ? tf : null
          }
        });
        return {
          loadModule: dt,
          startModels: async ff => {
            const {
              pageModelPool: tf
            } = await If.e(57).then((() => If(54286))), {
              pool: bf
            } = tf(ff);
            return (ff, tf) => bf.build(ff, tf)
          },
          fetchAnimations: async () => Ef(await (0, bf.D)(et())),
          playerFile: async () => (await (0, lf.m)()).PLAYER_FILE,
          onAnimationsFailed: (ff, tf) => {
            af("previewAnimations", et(), ff, tf)
          },
          provideBuiltInAnimationPack: ff => {
            zf().provide(ff)
          },
          openExtras: Sf.Q,
          files: ff,
          images: (0, Yf.h)((0, Of.o)(ff.url), (() => Yf.d.current)),
          pack: Yf.d,
          game: Af.e,
          fetchModel: ff => (0, lf.g)(ff),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ff => requestAnimationFrame(ff),
          cancelFrame: ff => {
            cancelAnimationFrame(ff)
          },
          onRenderFailed: Lt,
          onFatal: (ff, tf) => {
            console.error(`${Gf} the previews stopped: renderer error ${ff} (detail ${tf})`)
          },
          onDeviceLost: () => {
            (0, Sf.S)() === Rf.e.webgpu && ((0, Tf.d)((0, Xf.K)() ? (0, rf.ab)((0, Xf.x)()) : null), wf.C.lost())
          },
          onDrew: () => {
            wf.C.drew(), (0, kf.r)()
          },
          frameDue: kf.w,
          heldLow: kf.t
        }
      }()), Dt
    }
    var ut = If(726),
      Xt = If(40223);
    const ot = {
        wave: 0,
        clap: 1,
        point: 2,
        shrug: 3,
        cheer: 4,
        sit: 5,
        beeFly: 6,
        bow: 7,
        jesterDance: 8,
        shiver: 9,
        snowAngel: 10,
        mobIdle: 11,
        caveGolem: 12,
        magmaGolem: 13,
        frostWraith: 14,
        tikiTerror: 15,
        gunReady: 16,
        gunAimed: 17
      },
      Ct = "[bloxd-previews]";

    function wt(ff, tf) {
      const {
        canvas: If
      } = tf;
      If.style.width = "100%", If.style.height = "100%", If.style.display = "block", ff.appendChild(If)
    }

    function Ut(ff) {
      const tf = ff.getBoundingClientRect();
      return [tf.width, tf.height]
    }
    const Jt = new WeakSet;

    function rt(ff) {
      const tf = (0, Xt.e)(ff),
        If = null === tf ? -1 : Tt(tf);
      return -1 !== If ? If : (Jt.has(ff) || (Jt.add(ff), console.warn(`${Ct} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Tt(ff) {
      var tf;
      return null !== (tf = ot[ff]) && void 0 !== tf ? tf : -1
    }
    var Ot = If(43475),
      kt = If(42592),
      Kt = If(44213);
    class lt {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ff, tf) {
        const If = void 0 === ff ? null : (0, kt.f)(ff),
          bf = void 0 === tf ? null : (0, kt.e)(tf);
        return If === this.pet && bf === this.aura || (this.pet = If, this.aura = bf, this.companions = {
          pet: If && Bt(If),
          aura: bf && Qt(bf)
        }), this.companions
      }
    }

    function Bt(ff) {
      var tf;
      const If = Kt.COSMETIC_MODEL_KEYS.get(ff.model);
      if (void 0 === If) return console.warn(`[bloxd-previews] pet model ${ff.model} isn't a Player attachment model`), null;
      const {
        scale: bf,
        followOffset: ef,
        yawOffset: Lf,
        bobAmplitude: nf,
        bobHz: Ef,
        clips: af
      } = ff;
      return {
        model: If,
        scale: bf,
        offset: ef,
        yawOffset: Lf,
        bobAmplitude: nf,
        bobHz: Ef,
        flyClip: null !== (tf = null === af || void 0 === af ? void 0 : af.fly) && void 0 !== tf ? tf : null
      }
    }

    function Qt(ff) {
      const {
        opts: tf,
        half: If
      } = (0, Ot.e)(ff);
      return {
        opts: JSON.stringify(tf),
        offset: ff.offset,
        half: If
      }
    }
    var Yt = If(5080),
      At = If(39697),
      St = If(43483),
      Vt = If(5567);
    const jt = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Rt {
      constructor(ff, tf, If, bf, ef) {
        this.onDrawn = ef, this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, ff(If.width, bf[1], bf).then((ff => {
          if (this.closed) return void ff.close();
          wt(tf, ff);
          const {
            style: If
          } = ff.canvas;
          If.position = "absolute", If.top = "0", If.visibility = "hidden", this.preview = ff, this.apply()
        })).catch((ff => {
          console.error(`${Ct} couldn't open a lineup figure`, ff)
        }))
      }
      isDrawn(ff) {
        return this.loaded && this.given === ff
      }
      update(ff, tf, If, bf, ef) {
        this.figure = ff, this.shown = tf, this.order = If, this.span = bf, this.lineup = ef, this.apply()
      }
      close() {
        var ff;
        this.closed = !0, null === (ff = this.preview) || void 0 === ff || ff.close(), this.preview = null
      }
      apply() {
        var ff;
        const {
          preview: tf,
          figure: If,
          lineup: bf
        } = this;
        if (null === tf || null === If) return;
        if (this.given !== If) {
          var ef;
          this.given = If, this.loaded = !1;
          const ff = null === If.Gk ? 0 : null !== (ef = (0, Vt.e)(If.Gk)) && void 0 !== ef ? ef : 0;
          tf.setFigure(function(ff) {
            return JSON.stringify(Object.fromEntries(ff.cosmetics))
          }(If), ff, rt(If.animation), If.size), tf.untilSettled().then((() => {
            this.given !== If || this.closed || tf.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
          }))
        }
        const {
          left: Lf,
          width: nf
        } = this.span;
        tf.resize(nf, bf[1], bf);
        const {
          style: Ef
        } = tf.canvas;
        Ef.top = -(null !== (ff = If.lift) && void 0 !== ff ? ff : 0) * bf[1] + "px", Ef.left = `${Lf}px`, Ef.width = `${nf}px`, Ef.zIndex = this.order, Ef.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class Pt {
      constructor(ff, tf) {
        this.open = tf, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = Ut(ff), this.layer = document.createElement("div");
        const {
          style: If
        } = this.layer;
        If.position = "relative", If.isolation = "isolate", If.overflow = "hidden", If.width = "100%", If.height = "100%", If.pointerEvents = "none", ff.appendChild(this.layer)
      }
      show(ff) {
        this.view = ff, this.place()
      }
      resize(ff, tf) {
        this.size = [ff, tf], this.place()
      }
      close() {
        for (const ff of this.figures) ff.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ff,
          shown: tf
        } = this.view;
        for (const bf of this.figures.splice(ff.length)) bf.close();
        const {
          size: If
        } = this;
        ff.forEach(((bf, ef) => {
          var Lf;
          const nf = function(ff, tf, If, bf) {
            let [ef, Lf] = bf;
            const nf = (ff + .5) * ef / tf,
              Ef = Math.min(Math.max(ef / tf, 2 * If * Lf), 2 * Math.max(nf, ef - nf));
            return {
              left: nf - Ef / 2,
              width: Ef
            }
          }(ef, ff.length, function(ff) {
            let {
              animation: tf,
              size: If
            } = ff;
            const {
              aimed: bf,
              ready: ef
            } = jt;
            return (rt(tf) === ot.gunAimed ? bf : ef) * If
          }(bf), If);
          this.figures[ef] ??= new Rt(this.open, this.layer, nf, If, (() => {
            this.checkDrawn()
          })), this.figures[ef].update(bf, null !== (Lf = tf[ef]) && void 0 !== Lf && Lf, function(ff, tf) {
            return String(Math.round(1e3 * ff) + tf)
          }(bf.size, ef), nf, If)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ff
        } = this;
        var tf;
        ff.figures.every(((tf, If) => !ff.shown[If] || this.figures[If].isDrawn(tf))) && this.drawnView !== ff && (this.drawnView = ff, null === (tf = ff.onDrawn) || void 0 === tf || tf.call(ff))
      }
    }
    const yt = new Uint32Array(5);

    function mt(ff) {
      return ut.i.indexOf(ff)
    }
    class ht {
      constructor(ff, tf) {
        this.preview = ff, this.showView = tf
      }
      show(ff) {
        this.showView(this.preview, ff)
      }
      resize(ff, tf) {
        this.preview.resize(ff, tf)
      }
      close() {
        this.preview.close()
      }
    }
    class vt {
      constructor(ff) {
        this.preview = ff, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = yt, this.tunings = new lt, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, Yt.i)(ff), this.dev = {
          canvas: () => ff.canvas,
          captureFrame: tf => (0, St.e)((() => ff.isClosed ? null : ff.canvas), kf.c, tf),
          isolateHead: () => {
            console.warn(`${Ct} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${Ct} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${Ct} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = ff.untilSettled().then((() => {
          if (ff.isStopped) throw new Error(`${Ct} the previews stopped before the character drew: ${ff.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ff, tf) {
        this.cosmetics[ff] = tf, this.apply()
      }
      setArmour(ff) {
        ff.length === this.armour.length && ff.every(((ff, tf) => ff === this.armour[tf])) || (this.armour = ff, this.apply())
      }
      setParked(ff) {
        this.preview.setParked(ff)
      }
      setStill(ff) {
        this.preview.setStill(ff)
      }
      setNametag(ff) {
        var tf;
        if (this.nametag = ff, null === (tf = this.stopRasteringNametag) || void 0 === tf || tf.call(this), this.stopRasteringNametag = null, null === ff || void 0 === ff || !ff.name) return void this.preview.setNametag("", "null", "null");
        const If = () => {
          this.preview.setNametag(ff.name, JSON.stringify(ff.nameColour), JSON.stringify(ff.ranks))
        };
        At.j.untilLoadedFor(ff.name).then((() => {
          this.nametag !== ff || this.preview.isClosed || (If(), this.stopRasteringNametag = (0, At.f)(If))
        }))
      }
      playEmote(ff) {
        null === ff || ff !== this.emote ? (this.emote = ff, this.apply()) : this.preview.replay()
      }
      untilDrawn(ff) {
        return this.preview.untilSettled()
      }
      setOrbit(ff) {
        let {
          yaw: tf,
          pitch: If,
          radius: bf
        } = ff;
        const ef = this.preview.orbit;
        null !== ef && this.preview.setOrbit({
          alpha: tf,
          beta: If,
          radius: null !== bf && void 0 !== bf ? bf : ef.radius
        })
      }
      resetCamera() {}
      resize(ff, tf, If) {
        this.preview.resize(ff, tf, void 0, If)
      }
      close() {
        var ff;
        null === (ff = this.stopRasteringNametag) || void 0 === ff || ff.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var ff;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, null === (ff = this.emote) ? -1 : Tt(ff));
        const tf = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        tf !== this.companions && (this.companions = tf, this.preview.setCompanions(tf))
      }
    }

    function Nt(ff, tf) {
      let {
        mobType: If,
        variation: bf,
        animation: ef
      } = tf;
      ff.setMob(mt(If), null !== bf && void 0 !== bf ? bf : "", 1, rt(ef))
    }

    function Gt(ff, tf) {
      let {
        mobType: If,
        variation: bf,
        metaInfo: ef,
        tamed: Lf
      } = tf;
      ff.setPet(mt(If), bf, ef, Lf)
    }
    const Zt = {
      player: Wf,
      store: qf,
      showcase: gf
    };
    class xt {
      constructor(ff) {
        this.page = ff, this.client = "wasm"
      }
      async openMob(ff) {
        return new ht(await this.open(ff, Mf), Nt)
      }
      async openPet(ff) {
        return new ht(await this.open(ff, Mf), Gt)
      }
      openMobLineup(ff) {
        return new Pt(ff, ((ff, tf, If) => this.page.openPreview(Mf, ff, tf, If)))
      }
      async openCharacter(ff, tf) {
        return new vt(await this.open(ff, Zt[tf]))
      }
      async open(ff, tf) {
        const [If, bf] = Ut(ff), ef = await this.page.openPreview(tf, If, bf);
        return wt(ff, ef), ef
      }
    }
  },
  53225: (ff, tf, If) => {
    ff.exports = If.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  53229: (ff, tf, If) => {
    ff.exports = If.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  42161: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  42138: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  42147: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  42131: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  42154: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);