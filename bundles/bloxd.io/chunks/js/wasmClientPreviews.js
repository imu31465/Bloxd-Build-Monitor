export const id = 87;
export const ids = [87];
export const modules = {
  45675: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      g: () => wk
    });
    var rk = jk(3992);

    function Yk(kk) {
      return void 0 === kk ? void 0 : [kk[0], kk[1], kk[2]]
    }

    function Qk(kk) {
      const Rk = kk.particles;
      return {
        opts: {
          texture: Rk.texture,
          capacity: Rk.capacity,
          minLifeTime: Rk.minLifeTime,
          maxLifeTime: Rk.maxLifeTime,
          minSize: Rk.minSize,
          maxSize: Rk.maxSize,
          minEmitPower: Rk.minEmitPower,
          maxEmitPower: Rk.maxEmitPower,
          emitRate: Rk.emitRate,
          gravity: Yk(Rk.gravity),
          dir1: Yk(Rk.dir1),
          dir2: Yk(Rk.dir2),
          colorGradients: Rk.colorGradients,
          blendMode: Rk.blendMode
        },
        half: [Rk.width / 2, Rk.height / 2, Rk.depth / 2]
      }
    }

    function wk(kk, Rk) {
      const jk = jk => {
        switch (kk.blendMode) {
          case rk.g.OneOne:
            return [jk[0] * Rk, jk[1] * Rk, jk[2] * Rk, jk[3]];
          case rk.g.Multiply:
            return [255 - (255 - jk[0]) * Rk, 255 - (255 - jk[1]) * Rk, 255 - (255 - jk[2]) * Rk, jk[3]];
          default:
            return [jk[0], jk[1], jk[2], jk[3] * Rk]
        }
      };
      return {
        ...kk,
        colorGradients: kk.colorGradients.map((kk => ({
          ...kk,
          minColor: jk(kk.minColor),
          ...kk.maxColor && {
            maxColor: jk(kk.maxColor)
          }
        })))
      }
    }
  },
  39153: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      e: () => ck,
      i: () => Tk
    });
    var rk = jk(163);
    const Yk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Qk = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      wk = Yk;
    new Map, new Map, new Map;

    function Tk(kk) {
      var Rk;
      return null !== (Rk = (0, rk.b)(Qk, kk)) && void 0 !== Rk ? Rk : null
    }

    function ck(kk) {
      var Rk;
      return null !== (Rk = (0, rk.b)(wk, kk)) && void 0 !== Rk ? Rk : null
    }

    function yk(kk, Rk) {
      const jk = kk[Rk];
      return void 0 === jk || null === ("pet" === Rk ? Tk(jk) : ck(jk)) ? null : jk
    }
  },
  41923: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      e: () => Qk
    });
    const rk = new WeakMap;

    function Yk(kk, Rk) {
      return rk.set(kk, Rk), kk
    }

    function Qk(kk) {
      var Rk;
      return null !== (Rk = rk.get(kk)) && void 0 !== Rk ? Rk : null
    }
  },
  45683: (kk, Rk, jk) => {
    function rk(kk, Rk, jk) {
      return new Promise((rk => {
        const Yk = setTimeout((() => {
            Qk(), rk(null)
          }), jk),
          Qk = Rk((() => {
            clearTimeout(Yk);
            const Rk = kk();
            rk(null === Rk ? null : function(kk) {
              if (0 === kk.width || 0 === kk.height) return null;
              const Rk = document.createElement("canvas");
              Rk.width = kk.width, Rk.height = kk.height;
              const jk = Rk.getContext("2d");
              return jk ? (jk.drawImage(kk, 0, 0), Rk) : null
            }(Rk))
          }))
      }))
    }
    jk.d(Rk, {
      d: () => rk
    })
  },
  41384: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      f: () => Qk
    });
    const rk = 4e5,
      Yk = 2;

    function Qk(kk, Rk, jk) {
      let [Qk, wk] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [kk, Rk], Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rk, ck = Math.min(Number.isFinite(jk) && jk > 0 ? jk : 1, Yk);
      const yk = Math.max(0, Qk, kk) * Math.max(0, wk, Rk) * ck * ck;
      return yk > Tk && (ck *= Math.sqrt(Tk / yk)), [Math.max(1, Math.floor(Math.max(0, kk) * ck)), Math.max(1, Math.floor(Math.max(0, Rk) * ck))]
    }
  },
  41380: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => nk,
      e: () => Zk,
      g: () => Ik,
      h: () => Hk,
      j: () => Kk,
      k: () => lk,
      n: () => qk,
      r: () => dk,
      s: () => tk,
      u: () => ak,
      w: () => pk,
      x: () => Sk
    });
    var rk = jk(7196);
    const Yk = 30,
      Qk = 4,
      wk = 10,
      Tk = 5,
      ck = 3;
    let yk = 0,
      Uk = [],
      Ak = !1,
      Ck = !1,
      Ek = null,
      Gk = !1,
      Lk = Number.NEGATIVE_INFINITY,
      Dk = [],
      bk = [],
      Bk = [];

    function Ik() {
      0 === yk && (Ak = !1, Ck = !1, Ek = null, Gk = !1), yk++;
      let kk = !1;
      return () => {
        kk || (kk = !0, yk--)
      }
    }

    function dk() {
      var kk;
      let Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk,
        jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      yk + Uk.length === 0 && (Ak = !1);
      const rk = {
        fps: Rk,
        costAware: null !== (kk = jk.costAware) && void 0 !== kk && kk
      };
      return rk.costAware && !Uk.some(zk) && (bk = []), Uk.push(rk), () => {
        const kk = Uk.indexOf(rk);
        kk >= 0 && Uk.splice(kk, 1)
      }
    }

    function lk(kk) {
      kk && !Ck && (Ck = !0, Ek = performance.now())
    }

    function Sk() {
      return Ek
    }

    function qk(kk) {
      Gk = kk
    }

    function nk() {
      return Gk
    }

    function Kk(kk) {
      Ak = kk
    }

    function ak() {
      return yk > 0
    }

    function pk(kk) {
      if ((0, rk.b)(kk), yk + Uk.length > 0) {
        const Rk = Fk() ? bk.length < ck ? 0 : Math.min(...bk) : 0;
        if (Ak || kk - Lk < function(kk, Rk) {
            return Math.max(1e3 / kk, wk * Rk)
          }(Math.min(yk > 0 ? Yk : 1 / 0, ...Uk.map((kk => kk.fps))), Rk) - Qk) return !1
      }
      return Lk = kk, !0
    }

    function zk(kk) {
      return kk.costAware
    }

    function Fk() {
      return 0 === yk && Uk.length > 0 && Uk.every(zk)
    }

    function Hk() {
      const kk = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Bk.push(kk), () => (Bk = Bk.filter((Rk => Rk !== kk)), kk)
    }

    function Zk(kk) {
      return Dk.push(kk), () => {
        Dk = Dk.filter((Rk => Rk !== kk))
      }
    }

    function tk(kk) {
      Fk() && (bk.push(kk), bk.length > Tk && bk.shift());
      for (const rk of Bk) rk.draws++, rk.costMs += kk, rk.maxMs = Math.max(rk.maxMs, kk);
      if (0 === Dk.length) return;
      const Rk = Dk;
      Dk = [];
      for (const rk of Rk) try {
        rk()
      } catch (jk) {
        console.warn("[bloxd-previews] an after-draw callback threw", jk)
      }
    }
  },
  55253: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      WasmPreviewHost: () => mR,
      pageBuiltInAnimationPack: () => Ck,
      pagePreviews: () => CR,
      previewModule: () => rR
    });
    var rk = jk(3373),
      Yk = jk(778);
    const Qk = "[bloxd-wasm-client]";

    function wk(kk) {
      const Rk = {
        wasm: "unknown",
        client: String(Yk.d)
      };
      try {
        var jk;
        Rk.wasm = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.FC()) && void 0 !== jk ? jk : Rk.wasm
      } catch {}
      return Rk
    }
    async function Tk(kk) {
      if (kk.length < 2 || 31 !== kk[0] || 139 !== kk[1]) return kk;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Rk
        } = await Promise.resolve().then((() => jk(5850)));
        return Rk(kk)
      }
      const Rk = new Blob([kk]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Rk).arrayBuffer())
    }

    function ck(kk, Rk, rk, Yk) {
      Promise.resolve().then((() => jk(41650))).then((jk => {
        let {
          reportDataLoadFailure: Qk
        } = jk;
        Qk(kk, Rk, rk, Yk)
      }), (Rk => {
        console.warn(`${Qk} ${kk} didn't load, and the report couldn't be sent`, rk.error, Rk)
      }))
    }
    const yk = [3e4, 12e4, 3e5];
    class Uk {
      constructor(kk) {
        this.deps = kk, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((kk => {
          this.resolveSet = kk
        }))
      }
      provide(kk) {
        return this.loading ??= this.load(kk), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(kk) {
        if (null !== this.setBytes) {
          if (kk.E1(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const Rk = this.instance,
          jk = wk(kk),
          rk = await async function(kk, Rk) {
            let jk;
            try {
              jk = await kk()
            } catch (rk) {
              return {
                stage: "fetch",
                error: rk
              }
            }
            try {
              return Rk(jk) ? null : {
                stage: "decode",
                error: null
              }
            } catch (rk) {
              return {
                stage: "decode",
                error: rk
              }
            }
          }((() => this.deps.fetch()), (jk => {
            if (Rk !== this.instance) return this.setBytes = jk, !0;
            const rk = kk.E1(jk);
            return rk && (this.setBytes = jk, this.resolveSet(jk)), rk
          }));
        if (null !== rk && Rk === this.instance) {
          if ("fetch" === rk.stage) {
            this.loading = null;
            const jk = yk[this.retries++];
            void 0 !== jk && this.deps.later((() => {
              Rk === this.instance && this.provide(kk)
            }), jk)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(rk, jk))
        }
      }
    }
    let Ak = null;

    function Ck() {
      return Ak ??= new Uk({
        fetch: async () => Tk(await (0, rk.E)(Ek(), {
          priority: "low"
        })),
        onFailed: (kk, Rk) => {
          ck("builtInAnimations", Ek(), kk, Rk)
        },
        later: (kk, Rk) => {
          setTimeout(kk, Rk)
        }
      }), Ak
    }

    function Ek() {
      return jk(55256)
    }
    var Gk = jk(3369),
      Lk = jk(1543),
      Dk = jk(1040),
      bk = jk(1032),
      Bk = jk(2471),
      Ik = jk(7800),
      dk = jk(41557),
      lk = jk(41606),
      Sk = jk(44114),
      qk = (jk(41676), jk(41380));
    var nk = jk(41760),
      Kk = jk(41772),
      ak = jk(41781),
      pk = jk(41574),
      zk = jk(44162),
      Fk = jk(44169),
      Hk = jk(41548),
      Zk = jk(43998),
      tk = jk(44051),
      Xk = jk(41807),
      xk = jk(44068),
      Jk = jk(44066),
      Nk = jk(44125),
      vk = jk(41420),
      fk = jk(41354),
      ik = jk(3361),
      Vk = jk(41384);
    const sk = "[bloxd-previews]",
      uk = "their module trapped elsewhere",
      Pk = "it has no renderer build",
      mk = 0,
      hk = 1,
      gk = 2,
      ek = 3,
      Wk = 1,
      Ok = 2,
      Mk = 3,
      kR = 0,
      RR = 1,
      jR = 2;

    function rR(kk) {
      const Rk = kk,
        jk = (0, dk.pb)(kk),
        rk = (0, dk.D)(kk);
      return null !== jk && null !== rk && "function" === typeof Rk.Y5 && "function" === typeof Rk.G9 && "function" === typeof Rk.Y1 && "function" === typeof Rk.kkk ? Rk : null
    }

    function YR() {
      return jk(55265)
    }
    async function QR(kk, Rk, rk) {
      var Yk;
      let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === kk && (0, Hk.F)();
      const Tk = await (0, Hk.V)();
      if (null === Tk || (0, dk.H)(Tk) || (0, Hk.h)()) return;
      const ck = "webgpu" === Tk.backend;
      if (!ck && "lost" !== kk) return;
      const yk = ck && (0, bk.q)(Tk.adapter, null !== rk && void 0 !== rk ? rk : null, "lost" === kk, Qk),
        Uk = null !== (Yk = "lost" === kk ? (0, lk.n)((0, Gk.G)() ? (0, dk.pb)((0, Gk.u)()) : null) : void 0) && void 0 !== Yk ? Yk : Rk,
        Ak = ck ? (0, dk.Ab)(kk, void 0, (0, lk.d)(Uk)) : (0, Bk.l)() ? null : Bk.f;
      if (null === Ak) {
        (0, Hk.y)();
        try {
          await async function(kk, Rk, rk, Yk, Qk) {
            let {
              restoreLost: Tk,
              adapterRemembered: ck
            } = Qk;
            const yk = (0, Gk.G)(),
              {
                flushCrashReports: Uk,
                reportRenderReload: Ak
              } = await Promise.resolve().then((() => jk(41650)));
            Ak(kk.backend, Yk, wk(yk ? (0, Gk.u)() : null), {
              from: "home",
              cause: Rk,
              restoreLost: Tk,
              adapterRemembered: ck,
              hiddenRestores: Jk.c.restored,
              ...wR(kk, Rk, rk)
            }), await Uk(tk.e)
          }(Tk, kk, Uk, null !== rk && void 0 !== rk ? rk : "start_failed" === kk ? 0 : 1, {
            restoreLost: Qk,
            adapterRemembered: yk
          })
        } catch (Ek) {
          console.warn(`${sk} ${Tk.backend} failed at home (${kk}), and its report couldn't be sent`, Ek)
        }(0, tk.m)()
      } else {
        var Ck;
        const Rk = wR(Tk, kk, Uk),
          rk = `${ck?"WebGPU":"WebGL"} failed at home (${kk}${void 0===Rk.error?"":`: ${Rk.error instanceof Error?Rk.error.message:(0,fk.k)(Rk.error)}`}) and ${Ak}`;
        console.warn(`${sk} ${rk}: the previews stop`, null !== (Ck = Rk.error) && void 0 !== Ck ? Ck : ""), (0, Hk.A)({
          why: rk,
          webgpu: ck
        });
        try {
          const {
            countRenderLost: rk
          } = await Promise.resolve().then((() => jk(41650)));
          rk(kk, Rk.error, Rk.context)
        } catch (Lk) {
          console.warn(`${sk} ${Tk.backend} failed at home (${kk}), and its count couldn't be sent`, Lk)
        }
      }
    }

    function wR(kk, Rk, jk) {
      let {
        adapter: rk
      } = kk;
      return {
        error: jk,
        context: {
          adapter: rk,
          boundAtMs: "start_failed" === Rk ? null : (0, Hk.Q)(),
          indirectHangs: (0, Hk.G)(),
          restoresSkipped: (0, Hk.T)()
        }
      }
    }
    let TR = Pk;
    async function cR(kk) {
      if (!(0, Gk.G)()) {
        await (null === kk || void 0 === kk ? void 0 : kk("renderer pick", {
          longStep: !0
        }));
        const Rk = await (0, Hk.V)();
        if (null === Rk) return TR = Pk, null;
        if ((0, dk.H)(Rk)) return TR = function(kk) {
          return (0, dk.K)(kk) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${kk.missing.join(", ")}`
        }(Rk), null;
        const jk = await Rk.load();
        if (await (null === kk || void 0 === kk ? void 0 : kk("renderer instantiation", {
            longStep: !0
          })), await (0, Zk.e)(jk), !(0, Gk.G)()) return TR = `its ${Rk.backend} renderer build didn't load`, null
      }
      const Rk = rR((0, Gk.u)());
      return null === Rk && (TR = "its module has no previews"), Rk
    }
    class yR {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.page = kk, this.host = Rk, this.id = jk, this.canvas = rk, this.size = Yk, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownAt = null, this.drawScale = null;
        const wk = {
            ...Qk.images,
            glbUrl: kk => {
              var Rk;
              return null !== (Rk = this.models.drawnUrl(kk)) && void 0 !== Rk ? Rk : Qk.images.glbUrl(kk)
            }
          },
          Tk = Rk => kk.modelFile(Rk);
        this.images = new Sk.h(wk, (kk => {
          console.warn(`${sk} image ${kk.key.kind}:${kk.key.index}:${kk.key.word} failed`, kk.error)
        }), {
          fetchFile: Tk,
          fetchImage: Rk => kk.imageFile(Rk)
        }), kk.startModels(), this.models = new nk.i(Qk.files, ((Rk, jk) => kk.buildModel(Rk, jk)), (kk => {
          console.warn(`${sk} model file ${kk.file} (${kk.url}) failed`, kk.error)
        }), {
          fetchFile: Tk,
          onWritten: (kk, Rk) => {
            this.images.glbWritten(kk, Rk)
          },
          onTaken: (kk, Rk) => {
            this.images.glbTaken(kk, Rk)
          }
        }), this.write = (kk, Rk, jk) => {
          if (this.closed) return !0;
          if (kk === nk.c) {
            const kk = new DataView(jk.buffer, jk.byteOffset, ak.c),
              rk = kk.getUint32(0, !0),
              Yk = kk.getUint32(ak.g, !0),
              Qk = this.page.hostCall(jR, (() => this.host.VRk(this.id, rk, Rk, jk.subarray(ak.c))));
            return this.outcomes.push([Yk, Qk]), !0
          }
          return kk === Sk.e && (this.page.hostCall(void 0, (() => {
            this.host.uRk(this.id, jk)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      get cantDraw() {
        return this.page.isStopped || this.page.modelsUnavailable
      }
      get whyStopped() {
        return this.page.whyStopped
      }
      resize(kk, Rk, jk, rk) {
        if (this.closed) return;
        this.shownAt = [kk, Rk, jk, rk];
        const Yk = this.drawScale,
          [Qk, wk] = null === Yk ? (0, Vk.f)(kk, Rk, this.page.dpr(), jk, rk) : [Math.max(1, Math.floor(kk * Yk)), Math.max(1, Math.floor(Rk * Yk))];
        Qk === this.size[0] && wk === this.size[1] || (this.size = [Qk, wk], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Qk, wk)
        })), this.changed())
      }
      drawAt(kk) {
        this.drawScale = kk, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(kk, Rk, jk, rk) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.WRk(this.id, kk, Rk, jk, rk))))
      }
      setPet(kk, Rk, jk, rk) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.kjk(this.id, kk, Rk, jk, rk))))
      }
      setPlayer(kk, Rk, jk) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.hRk(this.id, kk, Rk, jk))))
      }
      setCompanions(kk) {
        var Rk;
        let {
          pet: jk,
          aura: rk
        } = kk;
        if (this.closed) return;
        const Yk = null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.model) && void 0 !== Rk ? Rk : -1,
          Qk = new Float64Array(jk ? [jk.scale, ...jk.offset, jk.yawOffset, jk.bobAmplitude, jk.bobHz] : []),
          wk = new Float64Array(rk ? [...rk.offset, ...rk.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var kk, Rk;
          this.host.mRk(this.id, Yk, Qk, null !== (kk = null === jk || void 0 === jk ? void 0 : jk.flyClip) && void 0 !== kk ? kk : "", null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.opts) && void 0 !== Rk ? Rk : "", wk)
        }))
      }
      setScene(kk) {
        if (this.closed) return;
        const Rk = new Float64Array(kk ? [kk.scale, ...kk.offset, kk.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var jk;
          this.host.Rjk(this.id, null !== (jk = null === kk || void 0 === kk ? void 0 : kk.model) && void 0 !== jk ? jk : -1, Rk)
        }))
      }
      turn(kk) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, kk)
        })))
      }
      setNametag(kk, Rk, jk) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.ORk(this.id, kk, Rk, jk)
        })))
      }
      setFigure(kk, Rk, jk, rk) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.gRk(this.id, kk, Rk, jk, rk))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const kk = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === kk || kk.length < 3 ? null : {
          alpha: kk[0],
          beta: kk[1],
          radius: kk[2]
        }
      }
      setOrbit(kk) {
        let {
          alpha: Rk,
          beta: jk,
          radius: rk
        } = kk;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.MRk(this.id, Rk, jk, rk)
        })))
      }
      get skipsFrames() {
        return this.parked && !this.restaging || this.still && !this.parked && this.holdsPicture
      }
      get isSettled() {
        return this.quiet >= 3 && !this.changedSinceFrame
      }
      get holdsPicture() {
        return !!this.isSettled && (this.shownWhole || this.page.lastFrameDrew && this.unshownMs >= 1e4)
      }
      get idleParked() {
        return this.skipsFrames && !this.loading
      }
      get loading() {
        return (this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered) > 0 || this.images.waiting > 0 || this.images.inFlight > 0
      }
      setParked(kk) {
        this.closed || kk === this.parked || (this.parked = kk, kk ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(kk) {
        this.closed || kk === this.still || (this.still = kk, kk || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((kk => {
          this.settled.push(kk)
        })))
      }
      drawWaitState() {
        return {
          quietFrames: String(this.quiet),
          modelsAsking: String(this.models.asking),
          modelsUnanswered: String(this.models.unanswered),
          modelsUnavailable: String(this.page.modelsUnavailable),
          imagesWaiting: String(this.images.waiting),
          imagesInFlight: String(this.images.inFlight),
          lastFrameDrew: String(this.page.lastFrameDrew),
          lastFrameShown: String(this.page.lastFrameShown),
          unshownMs: String(Math.round(this.unshownMs)),
          parked: String(this.parked),
          still: String(this.still),
          stopped: String(this.page.isStopped),
          closed: String(this.closed)
        }
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, zk.j)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, qk.r)(), this.page.wake()
      }
      endRestage() {
        var kk;
        this.restaging = !1, null === (kk = this.restageHold) || void 0 === kk || kk.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [kk, Rk] of this.outcomes) {
          const jk = Rk === kR ? [] : [Rk === RR ? kk : (kk | nk.g) >>> 0];
          this.models.taken(kk, jk)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(kk) {
        let Rk = !1;
        if (kk) {
          const kk = this.host.Yjk(this.id);
          for (const Rk of kk) this.models.request(Rk);
          const jk = this.host.rjk(this.id);
          jk.length > 0 && this.images.onEvent(jk), Rk = kk.length > 0 || jk.length > 0
        }
        this.changedSinceFrame = !1;
        const jk = Rk || this.loading;
        this.quiet = jk ? 0 : this.quiet + 1;
        const rk = performance.now(),
          Yk = null === this.collectedAt ? 0 : Math.min(Math.max(rk - this.collectedAt, 0), 100);
        this.collectedAt = rk, jk ? (this.shownWhole = !1, this.unshownMs = 0) : this.page.lastFrameShown ? (this.shownWhole = !0, this.unshownMs = 0) : (this.shownWhole = !1, this.page.lastFrameDrew && (this.unshownMs += Yk)), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(kk) {
        this.page.hostCall(void 0, (() => {
          const Rk = this.host.close(this.id);
          Rk.length > 0 && this.images.onEvent(Rk), this.page.isTrapped || kk.Y1(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const kk = this.settled;
        this.settled = [];
        for (const Rk of kk) Rk()
      }
    }
    class UR {
      constructor(kk) {
        this.deps = kk, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = Pk, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: kk => {
            this.modelsFailed(kk)
          },
          onWorkerLost: kk => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${sk} a model worker was lost: ${kk}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.ZC = {
          setShaderPack: (kk, Rk, jk, rk, Yk) => this.takeShaderPack((Qk => Qk.nRk(kk, Rk, jk, rk, Yk))),
          setShaderPackPreset: (kk, Rk) => this.takeShaderPack((jk => jk.iH(kk, Rk)))
        }, this.frame = kk => {
          this.frameId = null;
          const Rk = this.host;
          if (!(null === Rk || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(kk)) try {
              this.drawFrame(Rk, kk)
            } catch (jk) {
              if (!this.stopIfTrapped(jk) && (this.stop(`their frame threw: ${(0,fk.k)(jk)}`), (0, dk.O)(jk))) return void this.deps.onRenderFailed("frames_refused", jk);
              console.warn(`${sk} the previews stopped: their frame threw`, jk)
            } else this.startFrames()
        }, kk.pack.onChange((() => {
          this.packChanged()
        })), kk.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const kk of this.previews.values()) kk.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const kk of this.previews.values()) kk.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.host) || void 0 === Rk ? void 0 : Rk.attached()) && void 0 !== kk && kk
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((kk, Rk) => kk + Rk), 0) / this.costs.length
      }
      async bindSession(kk, Rk, jk) {
        const rk = this.binding,
          Yk = this.sessionEnds;
        try {
          const Qk = this.hostOf(kk);
          if (!Qk.sRk()) {
            const Rk = (0, xk.g)().sampleCount,
              wk = await jk(Rk);
            if (this.sessionEnds !== Yk) return this.keepRendererOfEndedSession(kk, Qk, wk, Rk, rk), Rk;
            if (!Qk.qRk(wk)) throw new Error("the page has a renderer already");
            (0, Hk.B)(performance.now()), this.samples = Rk, (0, Nk.f)((0, dk.D)(kk))
          }
          if (!Qk.attach(Rk)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === rk && this.endBinding()
        }
      }
      keepRendererOfEndedSession(kk, Rk, jk, rk, Yk) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Yk) try {
          jk.free()
        } catch (Qk) {
          console.warn(`${sk} an ended session's renderer didn't free`, Qk)
        } else Rk.qRk(jk) && ((0, Hk.B)(performance.now()), this.samples = rk, (0, Nk.f)(this.registryOf(kk)))
      }
      async beginSession() {
        var kk;
        let Rk = () => {};
        const jk = new Promise((kk => {
          Rk = kk
        }));
        this.binding = {
          done: jk,
          release: Rk
        }, await (null === (kk = this.opening) || void 0 === kk ? void 0 : kk.catch((() => null)));
        const rk = this.pageCanvas;
        return this.pageCanvas = null, rk
      }
      endSession(kk) {
        var Rk, jk;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = kk, this.endBinding(), kk) {
          try {
            var rk;
            null === (rk = this.host) || void 0 === rk || rk.detach()
          } catch (Yk) {
            return void console.warn(`${sk} the session's core kept the page's renderer`, Yk)
          }!0 === (null === (Rk = this.host) || void 0 === Rk ? void 0 : Rk.attached()) && console.warn(`${sk} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (jk = this.host) || void 0 === jk ? void 0 : jk.sRk()) && (0, Nk.f)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(kk) {
        return this.idleListeners.add(kk), this.noteIdle(), () => {
          this.idleListeners.delete(kk)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const kk = [...this.idleListeners];
        this.idleListeners.clear();
        for (const jk of kk) try {
          jk()
        } catch (Rk) {
          console.warn(`${sk} a wait for the previews to close threw`, Rk)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const kk = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, Nk.f)(null);
        try {
          null === kk || void 0 === kk || kk.free()
        } catch (Rk) {
          console.warn(`${sk} the previews' host didn't free as the core recycled`, Rk)
        }
        return !0
      }
      endBinding() {
        var kk;
        null === (kk = this.binding) || void 0 === kk || kk.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(kk, Rk, jk, rk) {
        const Yk = await this.renderingHost(),
          Qk = this.module;
        if (null === Yk || null === Qk) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Yk), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Qk)
        }));
        const wk = this.nextId++,
          Tk = this.deps.createCanvas(),
          [ck, yk] = (0, Vk.f)(Rk, jk, this.deps.dpr(), rk);
        Tk.width = ck, Tk.height = yk;
        if (!this.guarded((() => (Qk.G9(wk, Tk), Yk.open(wk, ck, yk, kk))))) throw this.hostCall(void 0, (() => {
          Qk.Y1(wk)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Uk = new yR(this, Yk, wk, Tk, [ck, yk], this.deps);
        return this.previews.set(wk, Uk), this.startFrames(), Uk
      }
      prefetch(kk) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(kk) : Promise.resolve(this.module)).then((async Rk => {
          null !== Rk && (await (null === kk || void 0 === kk ? void 0 : kk("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(kk) {
        return this.prefetchedOr(kk, this.deps.fetchModel)
      }
      imageFile(kk) {
        return this.prefetchedOr(kk, rk.E)
      }
      prefetchedOr(kk, Rk) {
        const jk = this.prefetchedFiles.get(kk);
        return void 0 === jk ? Rk(kk) : jk.catch((() => Rk(kk)))
      }
      async prefetchPlayerFiles() {
        const kk = this.deps.playerFile().then((kk => this.deps.files.url(kk))),
          Rk = await Promise.all([kk, this.deps.images.lifeformAtlasUrl(zk.e)]).catch((() => null));
        if (null === Rk) return;
        const [jk, rk] = Rk, Yk = (kk, Rk) => {
          if (null === kk) return;
          const jk = Rk(kk);
          this.prefetchedFiles.set(kk, jk), jk.catch((() => {
            this.prefetchedFiles.delete(kk)
          }))
        };
        Yk(jk, (kk => this.modelFile(kk))), Yk(rk, (kk => this.imageFile(kk)))
      }
      loadModule(kk) {
        return this.moduleLoad ??= this.deps.loadModule(kk).then((kk => (null === kk && (this.moduleLoad = null), kk)), (kk => {
          throw this.moduleLoad = null, kk
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((kk => {
          throw this.animationTable = null, kk
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((kk => (this.modelsFailed(kk), () => new Promise((() => {})))))
      }
      buildModel(kk, Rk) {
        return this.startModels(), this.models.then((jk => jk(kk, Rk))).then((kk => this.unavailable ? new Promise((() => {})) : kk))
      }
      restartModelsIfFailed() {
        const kk = [...this.previews.values()].some((kk => !kk.idleParked));
        !this.unavailable || this.modelsRestarted || kk || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(kk) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${sk} the model workers didn't start: models won't draw in the previews`, kk))
      }
      called(kk) {
        return 0 !== kk && this.logError(kk, 0), kk
      }
      closePreview(kk) {
        this.previews.delete(kk.id), null !== this.module && kk.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(kk) {
        if (null !== this.module && this.module !== kk) throw new Error("a second renderer module on one page");
        return this.module = kk, null === this.host && (this.host = this.guarded((() => new kk.Y5)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: kk
        } = this;
        null !== kk && this.outsideCall("the game's start or end", (() => {
          kk.eRk(this.deps.game.inGame())
        }))
      }
      takeShaderPack(kk) {
        return this.shaderPackCall = kk, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: kk,
          shaderPackCall: Rk
        } = this;
        null !== kk && null !== Rk && (this.outsideCall("the shader pack's hand-over", (() => {
          Rk(kk) || console.warn(`${sk} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(kk, Rk) {
        try {
          this.hostCall(void 0, Rk)
        } catch (jk) {
          this.stop(`${kk} threw: ${(0,fk.k)(jk)}`), console.warn(`${sk} the previews stopped: ${kk} threw`, jk)
        }
      }
      async loadAnimations(kk) {
        const Rk = wk(null),
          jk = this.module;
        try {
          Rk.wasm = null === jk ? Rk.wasm : this.hostCall(Rk.wasm, (() => jk.FC()))
        } catch {}
        let rk, Yk;
        try {
          rk = await this.fetchAnimationTable()
        } catch (Qk) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Qk
          }, Rk)
        }
        if (!this.settleIfTrapped()) {
          try {
            Yk = kk.PRk(rk)
          } catch (Qk) {
            if (this.stopIfTrapped(Qk)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Qk
            }, Rk)
          }
          Yk || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Rk)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = uk, null;
        const kk = this.host;
        return null !== kk && this.guarded((() => kk.sRk())) ? kk : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var kk;
        const Rk = null !== (kk = this.module) && void 0 !== kk ? kk : await this.loadModule();
        if (null === Rk) return this.noHostWhy = TR, null;
        const jk = this.hostOf(Rk),
          rk = () => this.guarded((() => jk.sRk()));
        if (rk()) return jk;
        const Yk = (0, Hk.O)();
        if (null !== Yk || (0, Hk.h)()) return this.noHostWhy = null !== Yk ? `its renderer was lost at home: ${Yk.why}` : "it is reloading", null;
        const Qk = this.deps.createCanvas();
        Qk.width = 1, Qk.height = 1;
        const wk = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = uk, null;
        const Tk = (0, xk.g)().sampleCount;
        let ck;
        try {
          ck = await (0, dk.T)(Rk, "previewRenderer", Qk, Tk, vk.d, wk)
        } catch (yk) {
          throw yk instanceof pk.d ? this.stopForTrap(yk) : (0, dk.Q)(yk) && await this.deps.onRenderFailed("start_failed", yk), yk
        }
        return this.guarded((() => jk.qRk(ck))) ? ((0, Hk.B)(performance.now()), this.samples = Tk, this.pageCanvas = Qk, (0, Nk.f)(this.registryOf(Rk)), jk) : rk() ? jk : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const kk of this.previews.values())
          if (!kk.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(kk, Rk) {
        for (const Tk of this.previews.values()) Tk.feed();
        if (this.stopped) return;
        this.module.kkk(this.deps.heldLow()), Jk.c.beforeFrame(this.module, Rk);
        const jk = this.deps.now(),
          rk = kk.frame(Rk),
          Yk = this.deps.now() - jk + kk.NRk();
        this.costs.push(Yk), this.costs.length > 120 && this.costs.shift();
        const Qk = 0 !== (256 & rk),
          wk = 255 & rk;
        this.lastFrameDrew = 0 !== (512 & rk), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & rk);
        for (const Tk of this.previews.values()) {
          if (this.stopped) return;
          Tk.collect(Qk)
        }
        if (!this.stopped) {
          if (0 !== (512 & rk) && this.deps.onDrew(Yk), Qk) {
            const Rk = kk.jjk();
            for (let kk = 0; kk + 1 < Rk.length; kk += 2) Rk[kk] === Ik.D.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(Rk[kk], Rk[kk + 1])
          }
          if (wk === Wk) {
            const Rk = kk.iRk(),
              jk = Rk[2] === Ik.Yc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${jk})`), void this.deps.onRenderFailed(jk, void 0, Rk[1], Rk[2] === Ik.Yc.RESTORE_LOST)
          }
          if (wk === Ok) return this.stop(`renderer error ${kk.vRk()} (detail ${kk.fRk()})`), void this.deps.onFatal(kk.vRk(), kk.fRk());
          if (wk === Mk) return this.stop("the page's renderer went with its session"), void console.warn(`${sk} the previews stopped: the page's renderer went with its session`);
          (0, Dk.b)(Rk), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? uk : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Hk.h)() && null === (0, Hk.O)()
      }
      get isTrapped() {
        return null !== this.module && ((0, pk.i)(this.module) || "failed" === (0, Gk.s)())
      }
      hostCall(kk, Rk) {
        if (this.settleIfTrapped()) return kk;
        try {
          return Rk()
        } catch (jk) {
          if (this.stopIfTrapped(jk)) return kk;
          throw jk
        }
      }
      guarded(kk) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return kk()
        } catch (Rk) {
          throw this.stopIfTrapped(Rk), Rk
        }
      }
      registryOf(kk) {
        return {
          o5: (Rk, jk) => {
            this.hostCall(void 0, (() => {
              kk.o5(Rk, jk)
            }))
          },
          i9: Rk => {
            this.hostCall(void 0, (() => {
              kk.i9(Rk)
            }))
          },
          ...void 0 === kk.J9 ? {} : {
            J9: (Rk, jk) => {
              this.hostCall(void 0, (() => {
                var rk;
                null === (rk = kk.J9) || void 0 === rk || rk.call(kk, Rk, jk)
              }))
            }
          },
          ...void 0 === kk.B5 ? {} : {
            B5: Rk => {
              this.hostCall(void 0, (() => {
                var jk;
                null === (jk = kk.B5) || void 0 === jk || jk.call(kk, Rk)
              }))
            }
          },
          ...void 0 === kk.Tjk ? {} : {
            Tjk: (Rk, jk, rk, Yk) => {
              this.hostCall(void 0, (() => {
                var Qk;
                null === (Qk = kk.Tjk) || void 0 === Qk || Qk.call(kk, Rk, jk, rk, Yk)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(uk), (0, Nk.f)(null)), !0)
      }
      stopIfTrapped(kk) {
        return !(null === this.module || !(0, pk.m)(this.module, kk)) && (this.stopForTrap(kk), !0)
      }
      stopForTrap(kk) {
        this.stop(`their module trapped: ${(0,fk.k)(kk)}`), (0, Nk.f)(null), (0, ik.e)("previews", kk)
      }
      stop(kk) {
        this.stopped = !0, this.stopCause ??= kk;
        for (const Rk of this.previews.values()) Rk.abandon();
        this.noteIdle()
      }
      logError(kk, Rk) {
        const jk = `${kk}:${Rk}`;
        this.loggedErrors.has(jk) || (this.loggedErrors.add(jk), console.warn(`${sk} error ${kk} (detail ${Rk})`))
      }
    }
    let AR = null;

    function CR() {
      return AR ??= new UR(function() {
        const kk = (0, Kk.p)(Lk.clientSideServerUrls.staticUrl, {
          packUrl: kk => {
            var Rk, jk;
            return null !== (Rk = null === (jk = zk.i.current) || void 0 === jk ? void 0 : jk.modelUrl(kk)) && void 0 !== Rk ? Rk : null
          }
        });
        return {
          loadModule: cR,
          startModels: async kk => {
            const {
              pageModelPool: Rk
            } = await jk.e(62).then((() => jk(56361))), {
              pool: rk
            } = Rk(kk);
            return (kk, Rk) => rk.build(kk, Rk)
          },
          fetchAnimations: async () => Tk(await (0, rk.E)(YR())),
          playerFile: async () => (await (0, Kk.n)()).PLAYER_FILE,
          onAnimationsFailed: (kk, Rk) => {
            ck("previewAnimations", YR(), kk, Rk)
          },
          provideBuiltInAnimationPack: kk => {
            Ck().provide(kk)
          },
          openExtras: Hk.J,
          files: kk,
          images: (0, zk.l)((0, Sk.r)(kk.url), (() => zk.i.current)),
          pack: zk.i,
          game: Fk.b,
          fetchModel: kk => (0, Kk.j)(kk),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: kk => requestAnimationFrame(kk),
          cancelFrame: kk => {
            cancelAnimationFrame(kk)
          },
          onRenderFailed: QR,
          onFatal: (kk, Rk) => {
            console.error(`${sk} the previews stopped: renderer error ${kk} (detail ${Rk})`)
          },
          onDeviceLost: () => {
            (0, Hk.K)() === Xk.e.webgpu && ((0, lk.g)((0, Gk.G)() ? (0, dk.pb)((0, Gk.u)()) : null), bk.I.lost(), Jk.c.lost((0, Gk.G)() ? (0, Gk.u)() : null))
          },
          onDrew: kk => {
            bk.I.drew(), (0, qk.s)(kk)
          },
          frameDue: qk.w,
          heldLow: qk.u
        }
      }()), AR
    }
    var ER = jk(768),
      GR = jk(41923);
    const LR = {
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
      DR = "[bloxd-previews]";

    function bR(kk, Rk) {
      const {
        canvas: jk
      } = Rk;
      jk.style.width = "100%", jk.style.height = "100%", jk.style.display = "block", kk.appendChild(jk)
    }

    function BR(kk) {
      const Rk = kk.getBoundingClientRect();
      return [Rk.width, Rk.height]
    }
    const IR = new WeakSet;

    function dR(kk) {
      const Rk = (0, GR.e)(kk),
        jk = null === Rk ? -1 : SR(Rk);
      return -1 !== jk ? jk : (IR.has(kk) || (IR.add(kk), console.warn(`${DR} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function lR(kk) {
      return null === kk ? -1 : SR(kk)
    }

    function SR(kk) {
      var Rk;
      return null !== (Rk = LR[kk]) && void 0 !== Rk ? Rk : -1
    }
    var qR = jk(45675),
      nR = jk(39153),
      KR = jk(46400);
    const aR = function(kk, Rk) {
        const jk = KR.COSMETIC_MODEL_KEYS.get(kk);
        if (void 0 === jk) return console.warn(`[bloxd-previews] scene model ${kk} isn't a Player attachment model`), null;
        return {
          model: jk,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: Rk
        }
      }("preview_scene", -.35),
      pR = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      };
    class zR {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(kk, Rk) {
        const jk = void 0 === kk ? null : (0, nR.i)(kk),
          rk = void 0 === Rk ? null : (0, nR.e)(Rk);
        return jk === this.pet && rk === this.aura || (this.pet = jk, this.aura = rk, this.companions = {
          pet: jk && FR(jk),
          aura: rk && HR(rk)
        }), this.companions
      }
    }

    function FR(kk) {
      var Rk;
      const jk = KR.COSMETIC_MODEL_KEYS.get(kk.model);
      if (void 0 === jk) return console.warn(`[bloxd-previews] pet model ${kk.model} isn't a Player attachment model`), null;
      const {
        scale: rk,
        followOffset: Yk,
        yawOffset: Qk,
        bobAmplitude: wk,
        bobHz: Tk,
        clips: ck
      } = kk;
      return {
        model: jk,
        scale: rk,
        offset: Yk,
        yawOffset: Qk,
        bobAmplitude: wk,
        bobHz: Tk,
        flyClip: null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.fly) && void 0 !== Rk ? Rk : null
      }
    }

    function HR(kk) {
      const {
        opts: Rk,
        half: jk
      } = (0, qR.d)(kk);
      return {
        opts: JSON.stringify(Rk),
        offset: kk.offset,
        half: jk
      }
    }
    var ZR = jk(5612),
      oR = jk(41522),
      tR = jk(45683),
      XR = jk(6308);
    const xR = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class JR {
      constructor(kk, Rk, jk, rk, Yk) {
        this.onDrawn = Yk, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, kk(jk.width, rk[1], rk).then((kk => {
          if (this.closed) return void kk.close();
          bR(Rk, kk);
          const {
            style: jk
          } = kk.canvas;
          jk.position = "absolute", jk.top = "0", jk.visibility = "hidden", this.preview = kk, this.apply()
        })).catch((kk => {
          console.error(`${DR} couldn't open a lineup figure`, kk)
        }))
      }
      isDrawn(kk) {
        return this.loaded && this.given === kk
      }
      update(kk, Rk, jk, rk, Yk, Qk) {
        this.figure = kk, this.emote = Rk, this.shown = jk, this.order = rk, this.span = Yk, this.lineup = Qk, this.apply()
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.preview) || void 0 === kk || kk.close(), this.preview = null
      }
      apply() {
        var kk;
        const {
          preview: Rk,
          figure: jk,
          lineup: rk
        } = this;
        if (null === Rk || null === jk) return;
        this.given !== jk ? (this.given = jk, this.loaded = !1, this.setFigure(Rk, jk), Rk.untilSettled().then((() => {
          this.given !== jk || this.closed || Rk.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(Rk, jk);
        const {
          left: Yk,
          width: Qk
        } = this.span;
        Rk.resize(Qk, rk[1], rk);
        const {
          style: wk
        } = Rk.canvas;
        wk.top = -(null !== (kk = jk.lift) && void 0 !== kk ? kk : 0) * rk[1] + "px", wk.left = `${Yk}px`, wk.width = `${Qk}px`, wk.zIndex = this.order, wk.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(kk, Rk) {
        var jk;
        this.givenEmote = this.emote;
        const rk = null === Rk.Cz ? 0 : null !== (jk = (0, XR.d)(Rk.Cz)) && void 0 !== jk ? jk : 0,
          Yk = null === this.emote ? dR(Rk.animation) : lR(this.emote);
        kk.setFigure(function(kk) {
          return JSON.stringify(Object.fromEntries(kk.cosmetics))
        }(Rk), rk, Yk, Rk.size)
      }
    }
    class NR {
      constructor(kk, Rk) {
        this.open = Rk, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = BR(kk), this.layer = document.createElement("div");
        const {
          style: jk
        } = this.layer;
        jk.position = "relative", jk.isolation = "isolate", jk.overflow = "hidden", jk.width = "100%", jk.height = "100%", jk.pointerEvents = "none", kk.appendChild(this.layer)
      }
      show(kk) {
        this.view = kk, this.place()
      }
      resize(kk, Rk) {
        this.size = [kk, Rk], this.place()
      }
      close() {
        for (const kk of this.figures) kk.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: kk,
          shown: Rk,
          emotes: jk
        } = this.view;
        for (const Yk of this.figures.splice(kk.length)) Yk.close();
        const {
          size: rk
        } = this;
        kk.forEach(((Yk, Qk) => {
          var wk, Tk;
          const ck = function(kk, Rk, jk, rk) {
            let [Yk, Qk] = rk;
            const wk = (kk + .5) * Yk / Rk,
              Tk = Math.min(Math.max(Yk / Rk, 2 * jk * Qk), 2 * Math.max(wk, Yk - wk));
            return {
              left: wk - Tk / 2,
              width: Tk
            }
          }(Qk, kk.length, function(kk) {
            let {
              animation: Rk,
              size: jk
            } = kk;
            const {
              aimed: rk,
              ready: Yk
            } = xR;
            return (dR(Rk) === LR.gunAimed ? rk : Yk) * jk
          }(Yk), rk);
          this.figures[Qk] ??= new JR(this.open, this.layer, ck, rk, (() => {
            this.checkDrawn()
          })), this.figures[Qk].update(Yk, null !== (wk = null === jk || void 0 === jk ? void 0 : jk[Qk]) && void 0 !== wk ? wk : null, null !== (Tk = Rk[Qk]) && void 0 !== Tk && Tk, function(kk, Rk) {
            return String(Math.round(1e3 * kk) + Rk)
          }(Yk.size, Qk), ck, rk)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: kk
        } = this;
        var Rk;
        kk.figures.every(((Rk, jk) => !kk.shown[jk] || this.figures[jk].isDrawn(Rk))) && this.drawnView !== kk && (this.drawnView = kk, null === (Rk = kk.onDrawn) || void 0 === Rk || Rk.call(kk))
      }
    }
    const vR = new Uint32Array(5);

    function fR(kk) {
      return ER.h.indexOf(kk)
    }
    class iR {
      constructor(kk, Rk) {
        this.preview = kk, this.showView = Rk
      }
      show(kk) {
        this.showView(this.preview, kk)
      }
      resize(kk, Rk) {
        this.preview.resize(kk, Rk)
      }
      close() {
        this.preview.close()
      }
    }
    class VR {
      constructor(kk) {
        this.preview = kk, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = vR, this.tunings = new zR, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, ZR.f)(kk, (() => {
          var kk;
          return null !== (kk = this.zoom) && void 0 !== kk ? kk : ZR.e
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => kk.canvas,
          captureFrame: Rk => (0, tR.d)((() => kk.isClosed ? null : kk.canvas), qk.e, Rk),
          isolateHead: () => {
            console.warn(`${DR} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${DR} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${DR} fitOutfit: noa's character preview only`)
          },
          drawAt: Rk => {
            kk.drawAt(Rk)
          }
        }, this.apply(), this.ready = kk.untilSettled().then((() => {
          if (kk.isStopped) throw new Error(`${DR} the previews stopped before the character drew: ${kk.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(kk, Rk) {
        this.cosmetics[kk] = Rk, this.apply()
      }
      setArmour(kk) {
        kk.length === this.armour.length && kk.every(((kk, Rk) => kk === this.armour[Rk])) || (this.armour = kk, this.apply())
      }
      showScene(kk) {
        if (kk !== this.sceneShown && (this.sceneShown = kk, this.preview.setScene(kk ? aR : null), kk)) {
          const {
            alpha: kk,
            beta: Rk,
            radius: jk
          } = pR;
          this.preview.setOrbit({
            alpha: kk,
            beta: Rk,
            radius: jk
          })
        }
      }
      setParked(kk) {
        this.preview.setParked(kk)
      }
      setStill(kk) {
        this.preview.setStill(kk)
      }
      setNametag(kk) {
        var Rk;
        if (this.nametag = kk, null === (Rk = this.stopRasteringNametag) || void 0 === Rk || Rk.call(this), this.stopRasteringNametag = null, null === kk || void 0 === kk || !kk.name) return void this.preview.setNametag("", "null", "null");
        const jk = () => {
          this.preview.setNametag(kk.name, JSON.stringify(kk.nameColour), JSON.stringify(kk.ranks))
        };
        oR.k.untilLoadedFor(kk.name).then((() => {
          this.nametag !== kk || this.preview.isClosed || (jk(), this.stopRasteringNametag = (0, oR.j)(jk))
        }))
      }
      playEmote(kk) {
        null === kk || kk !== this.emote ? (this.emote = kk, this.apply()) : this.preview.replay()
      }
      untilDrawn(kk) {
        return this.preview.untilSettled()
      }
      drawWaitState() {
        return this.preview.drawWaitState()
      }
      cantDraw() {
        return this.preview.cantDraw
      }
      setOrbit(kk) {
        let {
          yaw: Rk,
          pitch: jk,
          radius: rk
        } = kk;
        const Yk = this.preview.orbit;
        null !== Yk && this.preview.setOrbit({
          alpha: Rk,
          beta: jk,
          radius: null !== rk && void 0 !== rk ? rk : Yk.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(kk) {
        this.zoom = kk;
        const Rk = this.preview.orbit;
        null !== kk && null !== Rk && this.preview.setOrbit({
          ...Rk,
          radius: kk.radius
        })
      }
      resize(kk, Rk, jk) {
        this.preview.resize(kk, Rk, void 0, jk)
      }
      close() {
        var kk;
        null === (kk = this.stopRasteringNametag) || void 0 === kk || kk.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, lR(this.emote));
        const kk = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        kk !== this.companions && (this.companions = kk, this.preview.setCompanions(kk))
      }
    }

    function sR(kk, Rk) {
      let {
        mobType: jk,
        variation: rk,
        animation: Yk
      } = Rk;
      kk.setMob(fR(jk), null !== rk && void 0 !== rk ? rk : "", 1, dR(Yk))
    }

    function uR(kk, Rk) {
      let {
        mobType: jk,
        variation: rk,
        metaInfo: Yk,
        tamed: Qk
      } = Rk;
      kk.setPet(fR(jk), rk, Yk, Qk)
    }
    const PR = {
      player: hk,
      store: gk,
      showcase: ek
    };
    class mR {
      constructor(kk) {
        this.page = kk, this.client = "wasm"
      }
      async openMob(kk) {
        return new iR(await this.open(kk, mk), sR)
      }
      async openPet(kk) {
        return new iR(await this.open(kk, mk), uR)
      }
      openMobLineup(kk) {
        return new NR(kk, ((kk, Rk, jk) => this.page.openPreview(mk, kk, Rk, jk)))
      }
      async openCharacter(kk, Rk) {
        return new VR(await this.open(kk, PR[Rk]))
      }
      async open(kk, Rk) {
        const [jk, rk] = BR(kk), Yk = await this.page.openPreview(Rk, jk, rk);
        return bR(kk, Yk), Yk
      }
    }
  },
  55256: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55265: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  44154: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44138: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44147: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44130: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44152: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);