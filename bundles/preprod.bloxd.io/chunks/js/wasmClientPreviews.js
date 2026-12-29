export const id = 85;
export const ids = [85, 361];
export const modules = {
  55333: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      g: () => wk
    });
    var Xk = Ck(4162);

    function Sk(kk) {
      return void 0 === kk ? void 0 : [kk[0], kk[1], kk[2]]
    }

    function Tk(kk) {
      const ek = kk.particles;
      return {
        opts: {
          texture: ek.texture,
          capacity: ek.capacity,
          minLifeTime: ek.minLifeTime,
          maxLifeTime: ek.maxLifeTime,
          minSize: ek.minSize,
          maxSize: ek.maxSize,
          minEmitPower: ek.minEmitPower,
          maxEmitPower: ek.maxEmitPower,
          emitRate: ek.emitRate,
          gravity: Sk(ek.gravity),
          dir1: Sk(ek.dir1),
          dir2: Sk(ek.dir2),
          colorGradients: ek.colorGradients,
          blendMode: ek.blendMode
        },
        half: [ek.width / 2, ek.height / 2, ek.depth / 2]
      }
    }

    function wk(kk, ek) {
      const Ck = Ck => {
        switch (kk.blendMode) {
          case Xk.c.OneOne:
            return [Ck[0] * ek, Ck[1] * ek, Ck[2] * ek, Ck[3]];
          case Xk.c.Multiply:
            return [255 - (255 - Ck[0]) * ek, 255 - (255 - Ck[1]) * ek, 255 - (255 - Ck[2]) * ek, Ck[3]];
          default:
            return [Ck[0], Ck[1], Ck[2], Ck[3] * ek]
        }
      };
      return {
        ...kk,
        colorGradients: kk.colorGradients.map((kk => ({
          ...kk,
          minColor: Ck(kk.minColor),
          ...kk.maxColor && {
            maxColor: Ck(kk.maxColor)
          }
        })))
      }
    }
  },
  40164: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      h: () => Gk,
      i: () => ik
    });
    var Xk = Ck(145);
    const Sk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Tk = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      wk = Sk;
    new Map, new Map, new Map;

    function ik(kk) {
      var ek;
      return null !== (ek = (0, Xk.e)(Tk, kk)) && void 0 !== ek ? ek : null
    }

    function Gk(kk) {
      var ek;
      return null !== (ek = (0, Xk.e)(wk, kk)) && void 0 !== ek ? ek : null
    }

    function Vk(kk, ek) {
      const Ck = kk[ek];
      return void 0 === Ck || null === ("pet" === ek ? ik(Ck) : Gk(Ck)) ? null : Ck
    }
  },
  42865: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => Tk
    });
    const Xk = new WeakMap;

    function Sk(kk, ek) {
      return Xk.set(kk, ek), kk
    }

    function Tk(kk) {
      var ek;
      return null !== (ek = Xk.get(kk)) && void 0 !== ek ? ek : null
    }
  },
  42290: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      d: () => Sk,
      f: () => wk
    });
    const Xk = 4e5,
      Sk = 16e5,
      Tk = 2;

    function wk(kk, ek, Ck) {
      let [Sk, wk] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [kk, ek], ik = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xk, Gk = Math.min(Number.isFinite(Ck) && Ck > 0 ? Ck : 1, Tk);
      const Vk = Math.max(0, Sk, kk) * Math.max(0, wk, ek) * Gk * Gk;
      return Vk > ik && (Gk *= Math.sqrt(ik / Vk)), [Math.max(1, Math.floor(Math.max(0, kk) * Gk)), Math.max(1, Math.floor(Math.max(0, ek) * Gk))]
    }
  },
  55323: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      fetchAndDecode: () => ik,
      gunzipped: () => wk,
      moduleBuild: () => Tk,
      reportDataLoadFailureLater: () => Gk
    });
    var Xk = Ck(438);
    const Sk = "[bloxd-wasm-client]";

    function Tk(kk) {
      const ek = {
        wasm: "unknown",
        client: String(Xk.b)
      };
      try {
        var Ck;
        ek.wasm = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.eu()) && void 0 !== Ck ? Ck : ek.wasm
      } catch {}
      return ek
    }
    async function wk(kk) {
      if (kk.length < 2 || 31 !== kk[0] || 139 !== kk[1]) return kk;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: ek
        } = await Ck.e(332).then((() => Ck(43370)));
        return ek(kk)
      }
      const ek = new Blob([kk]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(ek).arrayBuffer())
    }
    async function ik(kk, ek) {
      let Ck;
      try {
        Ck = await kk()
      } catch (Xk) {
        return {
          stage: "fetch",
          error: Xk
        }
      }
      try {
        return ek(Ck) ? null : {
          stage: "decode",
          error: null
        }
      } catch (Xk) {
        return {
          stage: "decode",
          error: Xk
        }
      }
    }

    function Gk(kk, ek, Xk, Tk) {
      Promise.all([Ck.e(106), Ck.e(308), Ck.e(152), Ck.e(172)]).then((() => Ck(42520))).then((Ck => {
        let {
          reportDataLoadFailure: Sk
        } = Ck;
        Sk(kk, ek, Xk, Tk)
      }), (ek => {
        console.warn(`${Sk} ${kk} didn't load, and the report couldn't be sent`, Xk.error, ek)
      }))
    }
  },
  55315: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      WasmPreviewHost: () => CC,
      pageBuiltInAnimationPack: () => Gk,
      pagePreviews: () => Ae,
      previewModule: () => Ve
    });
    var Xk = Ck(3577),
      Sk = Ck(55323);
    const Tk = [3e4, 12e4, 3e5];
    class wk {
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
          if (kk.I3(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const ek = this.instance,
          Ck = (0, Sk.moduleBuild)(kk),
          Xk = await (0, Sk.fetchAndDecode)((() => this.deps.fetch()), (Ck => {
            if (ek !== this.instance) return this.setBytes = Ck, !0;
            const Xk = kk.I3(Ck);
            return Xk && (this.setBytes = Ck, this.resolveSet(Ck)), Xk
          }));
        if (null !== Xk && ek === this.instance) {
          if ("fetch" === Xk.stage) {
            this.loading = null;
            const Ck = Tk[this.retries++];
            void 0 !== Ck && this.deps.later((() => {
              ek === this.instance && this.provide(kk)
            }), Ck)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(Xk, Ck))
        }
      }
    }
    let ik = null;

    function Gk() {
      return ik ??= new wk({
        fetch: async () => (0, Sk.gunzipped)(await (0, Xk.E)(Vk(), {
          priority: "low"
        })),
        onFailed: (kk, ek) => {
          (0, Sk.reportDataLoadFailureLater)("builtInAnimations", Vk(), kk, ek)
        },
        later: (kk, ek) => {
          setTimeout(kk, ek)
        }
      }), ik
    }

    function Vk() {
      return Ck(55329)
    }
    var Yk = Ck(3568),
      dk = Ck(1522),
      uk = Ck(2417),
      Kk = Ck(7671);
    const Qk = "taken";

    function Jk(kk) {
      return `previewDraws${kk}`
    }
    const Pk = ", frame not whole";
    class xk {
      constructor(kk, ek) {
        this.id = kk, this.openedAt = ek, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(kk) {
        this.look(kk, "shown")
      }
      held(kk) {
        this.look(kk, "held")
      }
      note() {
        var kk;
        const ek = null === (kk = window.bloxdRenderDebug) || void 0 === kk ? void 0 : kk[Jk(this.id)];
        return void 0 === ek || ek === Qk ? null : ek
      }
      look(kk, ek) {
        if (this.done) return;
        "shown" === ek ? this.shownAt ??= kk : this.heldAt ??= kk;
        const Ck = this.note();
        null === Ck || Ck.endsWith(Pk) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", kk, Ck)
      }
      timedOut() {
        var kk;
        const ek = this.note(),
          Ck = !(null !== ek && !ek.endsWith(Pk)) && null !== this.heldAt,
          Xk = Ck ? this.heldAt : null !== (kk = this.shownAt) && void 0 !== kk ? kk : this.heldAt;
        this.log(Ck ? "held" : "shown", null !== Xk && void 0 !== Xk ? Xk : this.openedAt, null !== ek && void 0 !== ek ? ek : "no renderer note in 5 s")
      }
      log(kk, ek, Ck) {
        this.stop();
        const Xk = window.bloxdRenderDebug;
        void 0 !== Xk && (Xk[Jk(this.id)] = Qk), (0, uk.i)("preview", `${kk} ${this.id} after ${Math.round(ek-this.openedAt)} ms: ${Ck}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var kk;
        this.stop(), null === (kk = window.bloxdRenderDebug) || void 0 === kk || delete kk[Jk(this.id)]
      }
    }
    var ck = Ck(1009),
      Ak = Ck(7403),
      yk = Ck(5350),
      Uk = Ck(1004),
      Rk = Ck(2607),
      lk = Ck(8610),
      pk = Ck(42435),
      nk = Ck(42473),
      fk = Ck(44934),
      Zk = Ck(45039),
      ak = (Ck(42562), Ck(42283));
    var qk = Ck(42656),
      bk = Ck(42663),
      rk = Ck(42671),
      Mk = Ck(42441),
      jk = Ck(45016),
      Lk = Ck(45022),
      zk = Ck(42433),
      hk = Ck(44776),
      Dk = Ck(44833),
      Ek = Ck(42721),
      sk = Ck(44860),
      Ik = Ck(44865),
      tk = Ck(44854),
      Wk = Ck(44948),
      Hk = Ck(42312),
      vk = Ck(42258),
      mk = Ck(3565),
      Ok = Ck(42290),
      gk = Ck(6897);
    const Nk = "[bloxd-previews]",
      Bk = "their module trapped elsewhere",
      Fk = "it has no renderer build",
      ke = 0,
      ee = 1,
      Ce = 2,
      Xe = 3,
      Se = 1,
      oe = 2,
      Te = 3,
      we = 0,
      ie = 1,
      Ge = 2;

    function Ve(kk) {
      const ek = kk,
        Ck = (0, pk.ub)(kk),
        Xk = (0, pk.D)(kk);
      return null !== Ck && null !== Xk && "function" === typeof ek.SF && "function" === typeof ek.o4 && "function" === typeof ek.W4 && "function" === typeof ek.w6 ? ek : null
    }

    function Ye() {
      return Ck(55331)
    }
    async function de(kk, ek, Xk) {
      var Tk;
      let wk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === kk && (0, zk.D)();
      const ik = Lk.b.inGame(),
        Gk = await (0, zk.bb)();
      if (null === Gk || (0, pk.H)(Gk) || (0, zk.g)()) return;
      const Vk = "webgpu" === Gk.backend;
      if (!Vk && "lost" !== kk) return;
      const dk = Vk && (0, Uk.j)(Gk.adapter, null !== Xk && void 0 !== Xk ? Xk : null, "lost" === kk, wk),
        uk = null !== (Tk = "lost" === kk ? (0, nk.l)((0, Yk.J)() ? (0, pk.ub)((0, Yk.v)()) : null) : void 0) && void 0 !== Tk ? Tk : ek,
        Kk = Vk ? (0, pk.Nb)(kk, void 0, (0, nk.b)(uk)) : (0, Rk.i)() ? null : Rk.e;
      if (null === Kk) {
        (0, zk.t)(), ik && (0, Ak.e)();
        try {
          await async function(kk, ek, Xk, Tk, wk) {
            let {
              from: ik,
              restoreLost: Gk,
              adapterRemembered: Vk
            } = wk;
            const dk = (0, Yk.J)(),
              {
                flushCrashReports: uk,
                reportRenderReload: Kk
              } = await Promise.resolve().then((() => Ck(42520)));
            Kk(kk.backend, Tk, (0, Sk.moduleBuild)(dk ? (0, Yk.v)() : null), {
              from: ik,
              cause: ek,
              restoreLost: Gk,
              adapterRemembered: Vk,
              hiddenRestores: tk.b.restored,
              ...ue(kk, ek, Xk)
            }), await uk(Dk.c)
          }(Gk, kk, uk, null !== Xk && void 0 !== Xk ? Xk : "start_failed" === kk ? 0 : 1, {
            from: ik ? "game" : "home",
            restoreLost: wk,
            adapterRemembered: dk
          })
        } catch (Jk) {
          console.warn(`${Nk} ${Gk.backend} failed at home (${kk}), and its report couldn't be sent`, Jk)
        }
        await (0, yk.i)(), (0, Dk.i)()
      } else {
        var Qk;
        const ek = ue(Gk, kk, uk),
          Xk = `${Vk?"WebGPU":"WebGL"} failed at home (${kk}${void 0===ek.error?"":`: ${ek.error instanceof Error?ek.error.message:(0,vk.h)(ek.error)}`}) and ${Kk}`;
        console.warn(`${Nk} ${Xk}: the previews stop`, null !== (Qk = ek.error) && void 0 !== Qk ? Qk : ""), (0, zk.w)({
          why: Xk,
          webgpu: Vk
        });
        try {
          const {
            countRenderLost: Xk
          } = await Promise.resolve().then((() => Ck(42520)));
          Xk(kk, ek.error, ek.context)
        } catch (Pk) {
          console.warn(`${Nk} ${Gk.backend} failed at home (${kk}), and its count couldn't be sent`, Pk)
        }
      }
    }

    function ue(kk, ek, Ck) {
      let {
        adapter: Xk
      } = kk;
      return {
        error: Ck,
        context: {
          adapter: Xk,
          boundAtMs: "start_failed" === ek ? null : (0, zk.W)(),
          indirectHangs: (0, zk.H)(),
          restoresSkipped: (0, zk.$)()
        }
      }
    }
    let Ke = Fk;
    async function Qe(kk) {
      if (!(0, Yk.J)()) {
        await (null === kk || void 0 === kk ? void 0 : kk("renderer pick", {
          longStep: !0
        }));
        const ek = await (0, zk.bb)();
        if (null === ek) return Ke = Fk, null;
        if ((0, pk.H)(ek)) return Ke = function(kk) {
          return (0, pk.K)(kk) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${kk.missing.join(", ")}`
        }(ek), null;
        const Ck = await ek.load();
        if (await (null === kk || void 0 === kk ? void 0 : kk("renderer instantiation", {
            longStep: !0
          })), await (0, hk.c)(Ck), !(0, Yk.J)()) return Ke = `its ${ek.backend} renderer build didn't load`, null
      }
      const ek = Ve((0, Yk.v)());
      return null === ek && (Ke = "its module has no previews"), ek
    }
    class Je {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        this.page = kk, this.host = ek, this.id = Ck, this.canvas = Xk, this.size = Sk, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.loadUnseen = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const wk = {
            ...Tk.images,
            glbUrl: kk => {
              var ek;
              return null !== (ek = this.models.drawnUrl(kk)) && void 0 !== ek ? ek : Tk.images.glbUrl(kk)
            }
          },
          ik = ek => kk.modelFile(ek);
        this.images = new fk.h(wk, (kk => {
          console.warn(`${Nk} image ${kk.key.kind}:${kk.key.index}:${kk.key.word} failed`, kk.error)
        }), {
          fetchFile: ik,
          fetchImage: ek => kk.imageFile(ek),
          onLateAnswer: () => {
            this.loadUnseen = !0, this.changed()
          }
        }), kk.startModels(), this.models = new qk.j(Tk.files, ((ek, Ck) => kk.buildModel(ek, Ck)), (kk => {
          console.warn(`${Nk} model file ${kk.file} (${kk.url}) failed`, kk.error)
        }), {
          fetchFile: ik,
          onWritten: (kk, ek) => {
            this.images.glbWritten(kk, ek)
          },
          onTaken: (kk, ek) => {
            this.images.glbTaken(kk, ek)
          }
        }), this.write = (kk, ek, Ck) => {
          if (this.closed) return !0;
          if (kk === qk.d) {
            const kk = new DataView(Ck.buffer, Ck.byteOffset, rk.d),
              Xk = kk.getUint32(0, !0),
              Sk = kk.getUint32(rk.h, !0),
              Tk = this.page.hostCall(Ge, (() => this.host.wek(this.id, Xk, ek, Ck.subarray(rk.d))));
            return this.outcomes.push([Sk, Tk]), !0
          }
          return kk === fk.d && (this.page.hostCall(void 0, (() => {
            this.host.Vek(this.id, Ck)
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
      resize(kk, ek, Ck, Xk) {
        if (this.closed) return;
        this.shownAt = [kk, ek, Ck, Xk];
        const Sk = this.drawScale,
          [Tk, wk] = null === Sk ? (0, Ok.f)(kk, ek, this.page.dpr(), Ck, Xk) : [Math.max(1, Math.floor(kk * Sk)), Math.max(1, Math.floor(ek * Sk))];
        Tk === this.size[0] && wk === this.size[1] || (this.size = [Tk, wk], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Tk, wk)
        })), this.changed())
      }
      drawAt(kk) {
        this.drawScale = kk, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(kk, ek, Ck, Xk) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.xek(this.id, kk, ek, Ck, Xk))))
      }
      setPet(kk, ek, Ck, Xk) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.yek(this.id, kk, ek, Ck, Xk))))
      }
      setPlayer(kk, ek, Ck) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Qek(this.id, kk, ek, Ck))))
      }
      setCompanions(kk) {
        var ek;
        let {
          pet: Ck,
          aura: Xk
        } = kk;
        if (this.closed) return;
        const Sk = null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.model) && void 0 !== ek ? ek : -1,
          Tk = new Float64Array(Ck ? [Ck.scale, ...Ck.offset, Ck.yawOffset, Ck.bobAmplitude, Ck.bobHz] : []),
          wk = new Float64Array(Xk ? [...Xk.offset, ...Xk.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var kk, ek;
          this.host.Kek(this.id, Sk, Tk, null !== (kk = null === Ck || void 0 === Ck ? void 0 : Ck.flyClip) && void 0 !== kk ? kk : "", null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk.opts) && void 0 !== ek ? ek : "", wk)
        }))
      }
      setScene(kk) {
        if (this.closed) return;
        const ek = new Float64Array(kk ? [kk.scale, ...kk.offset, kk.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var Ck;
          this.host.Uek(this.id, null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.model) && void 0 !== Ck ? Ck : -1, ek)
        }))
      }
      turn(kk) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, kk)
        })))
      }
      setNametag(kk, ek, Ck) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.cek(this.id, kk, ek, Ck)
        })))
      }
      setFigure(kk, ek, Ck, Xk) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Jek(this.id, kk, ek, Ck, Xk))))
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
          alpha: ek,
          beta: Ck,
          radius: Xk
        } = kk;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.Aek(this.id, ek, Ck, Xk)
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
        this.closed || kk === this.parked || (this.parked = kk, kk ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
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
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((kk => {
          this.shownWaits.push(kk), this.page.wake()
        }))
      }
      get lastShown() {
        if (!this.holdsPicture) return null;
        const kk = this.models.lacksModel || this.page.modelsUnavailable && this.models.asking > 0;
        return !this.shownWhole || this.images.lacksImage || kk ? "capped" : "whole"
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
          shownWhole: String(this.shownWhole),
          lacksImage: String(this.images.lacksImage),
          lacksModel: String(this.models.lacksModel),
          unshownMs: String(Math.round(this.unshownMs)),
          parked: String(this.parked),
          still: String(this.still),
          stopped: String(this.page.isStopped),
          closed: String(this.closed)
        }
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, jk.m)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, ak.s)(), this.page.wake()
      }
      endRestage() {
        var kk;
        this.restaging = !1, null === (kk = this.restageHold) || void 0 === kk || kk.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [kk, ek] of this.outcomes) {
          const Ck = ek === we ? [] : [ek === ie ? kk : (kk | qk.h) >>> 0];
          this.models.taken(kk, Ck)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(kk) {
        let ek = !1;
        if (kk) {
          const kk = this.host.pek(this.id);
          for (const ek of kk) this.models.request(ek);
          const Ck = this.host.lek(this.id);
          Ck.length > 0 && this.images.onEvent(Ck), ek = kk.length > 0 || Ck.length > 0
        }
        this.changedSinceFrame = !1;
        const Ck = ek || this.loading;
        this.quiet = Ck ? 0 : this.quiet + 1;
        const Xk = performance.now(),
          Sk = null === this.collectedAt ? 0 : Math.min(Math.max(Xk - this.collectedAt, 0), 100);
        if (this.collectedAt = Xk, Ck) this.shownWhole = !1, this.unshownMs = 0, this.loadUnseen = !0;
        else if (this.page.lastFrameShown && this.loadUnseen) this.loadUnseen = !1;
        else if (this.page.lastFrameShown) {
          var Tk;
          this.shownWhole = !0, this.unshownMs = 0, null === (Tk = this.debugWatch) || void 0 === Tk || Tk.shown(Xk)
        } else {
          var wk;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += Sk, this.unshownMs >= 1e4) null === (wk = this.debugWatch) || void 0 === wk || wk.held(Xk)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(kk) {
        var ek;
        this.page.hostCall(void 0, (() => {
          const ek = this.host.close(this.id);
          ek.length > 0 && this.images.onEvent(ek), this.page.isBroken || kk.W4(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (ek = this.debugWatch) || void 0 === ek || ek.close()
      }
      resolveSettled() {
        this.settled = Pe(this.settled)
      }
      resolveShown() {
        this.shownWaits = Pe(this.shownWaits)
      }
    }

    function Pe(kk) {
      for (const ek of kk) ek();
      return []
    }
    class xe {
      constructor(kk) {
        this.deps = kk, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = Fk, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: kk => {
            this.modelsFailed(kk)
          },
          onWorkerLost: kk => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Nk} a model worker was lost: ${kk}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.Wu = {
          setShaderPack: (kk, ek, Ck, Xk, Sk) => this.takeShaderPack((Tk => Tk.Dkk(kk, ek, Ck, Xk, Sk))),
          setShaderPackPreset: (kk, ek) => this.takeShaderPack((Ck => Ck.uL(kk, ek)))
        }, this.frame = kk => {
          this.frameId = null;
          const ek = this.host;
          if (!(null === ek || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(kk)) try {
              this.drawFrame(ek, kk)
            } catch (Ck) {
              this.stopIfBroken(Ck) || this.stop(`their frame threw: ${(0,vk.h)(Ck)}`), console.warn(`${Nk} the previews stopped: their frame threw`, Ck)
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
        var kk, ek;
        return null !== (kk = null === (ek = this.host) || void 0 === ek ? void 0 : ek.attached()) && void 0 !== kk && kk
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((kk, ek) => kk + ek), 0) / this.costs.length
      }
      async bindSession(kk, ek, Ck) {
        const Xk = this.binding,
          Sk = this.sessionEnds;
        try {
          const Tk = this.hostOf(kk);
          if (!Tk.iek()) {
            const ek = (0, Ik.e)().sampleCount,
              wk = await Ck(ek);
            if (this.sessionEnds !== Sk) return this.keepRendererOfEndedSession(kk, Tk, wk, ek, Xk), ek;
            if (!Tk.zkk(wk)) throw new Error("the page has a renderer already");
            (0, zk.A)(performance.now()), this.samples = ek, (0, gk.g)(ek), (0, Wk.e)((0, pk.D)(kk))
          }
          if (!Tk.attach(ek)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Xk && this.endBinding()
        }
      }
      keepRendererOfEndedSession(kk, ek, Ck, Xk, Sk) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Sk) try {
          Ck.free()
        } catch (Tk) {
          console.warn(`${Nk} an ended session's renderer didn't free`, Tk)
        } else ek.zkk(Ck) && ((0, zk.A)(performance.now()), this.samples = Xk, (0, gk.g)(Xk), (0, Wk.e)(this.registryOf(kk)))
      }
      async beginSession() {
        var kk;
        let ek = () => {};
        const Ck = new Promise((kk => {
          ek = kk
        }));
        this.binding = {
          done: Ck,
          release: ek
        }, await (null === (kk = this.opening) || void 0 === kk ? void 0 : kk.catch((() => null)));
        const Xk = this.pageCanvas;
        return this.pageCanvas = null, Xk
      }
      endSession(kk) {
        var ek, Ck;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = kk, this.endBinding(), kk) {
          try {
            var Xk;
            null === (Xk = this.host) || void 0 === Xk || Xk.detach()
          } catch (Sk) {
            return void console.warn(`${Nk} the session's core kept the page's renderer`, Sk)
          }!0 === (null === (ek = this.host) || void 0 === ek ? void 0 : ek.attached()) && console.warn(`${Nk} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Ck = this.host) || void 0 === Ck ? void 0 : Ck.iek()) && (0, Wk.e)(this.registryOf(this.module))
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
        for (const Ck of kk) try {
          Ck()
        } catch (ek) {
          console.warn(`${Nk} a wait for the previews to close threw`, ek)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const kk = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, Wk.e)(null);
        try {
          null === kk || void 0 === kk || kk.free()
        } catch (ek) {
          console.warn(`${Nk} the previews' host didn't free as the core recycled`, ek)
        }
        return !0
      }
      endBinding() {
        var kk;
        null === (kk = this.binding) || void 0 === kk || kk.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(kk, ek, Ck, Xk) {
        const Sk = await this.renderingHost(),
          Tk = this.module;
        if (null === Sk || null === Tk) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Sk), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Tk)
        }));
        const wk = this.nextId++,
          ik = this.deps.createCanvas(),
          [Gk, Vk] = (0, Ok.f)(ek, Ck, this.deps.dpr(), Xk);
        ik.width = Gk, ik.height = Vk;
        const Yk = !!(0, uk.n)("preview") && ((0, Kk.g)().previewNotes = "1", !0);
        if (!this.guarded((() => (Tk.o4(wk, ik), Sk.open(wk, Gk, Vk, kk))))) throw this.hostCall(void 0, (() => {
          Tk.W4(wk)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const dk = new Je(this, Sk, wk, ik, [Gk, Vk], this.deps);
        return Yk && (dk.debugWatch = function(kk, ek, Ck, Xk, Sk) {
          return Sk.catch((() => null)).then((Sk => {
            (0, uk.i)("preview", function(kk, ek, Ck, Xk, Sk) {
              const Tk = null === Sk ? "unknown" : function(kk) {
                  return !0 === kk ? "on" : !1 === kk ? "off" : "default"
                }(Sk.lifeformFold),
                wk = null === Sk ? "unknown" : !0 === Sk.iosWebKit15 ? "yes" : "no";
              return `open ${kk} framing ${ek} ${Ck[0]}x${Ck[1]} backend ${null!==Xk&&void 0!==Xk?Xk:"none"} lifeformFold ${Tk} iosWebKit15 ${wk}`
            }(kk, ek, Ck, Xk, Sk))
          })), new xk(kk, performance.now())
        }(wk, kk, [Gk, Vk], (0, zk.R)(), this.deps.openExtras())), this.previews.set(wk, dk), this.startFrames(), dk
      }
      prefetch(kk) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(kk) : Promise.resolve(this.module)).then((async ek => {
          null !== ek && (await (null === kk || void 0 === kk ? void 0 : kk("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(kk) {
        return this.prefetchedOr(kk, this.deps.fetchModel)
      }
      imageFile(kk) {
        return this.prefetchedOr(kk, Xk.E)
      }
      prefetchedOr(kk, ek) {
        const Ck = this.prefetchedFiles.get(kk);
        return void 0 === Ck ? ek(kk) : Ck.catch((() => ek(kk)))
      }
      async prefetchPlayerFiles() {
        const kk = this.deps.playerFile().then((kk => this.deps.files.url(kk))),
          ek = await Promise.all([kk, this.deps.images.lifeformAtlasUrl(jk.e)]).catch((() => null));
        if (null === ek) return;
        const [Ck, Xk] = ek, Sk = (kk, ek) => {
          if (null === kk) return;
          const Ck = ek(kk);
          this.prefetchedFiles.set(kk, Ck), Ck.catch((() => {
            this.prefetchedFiles.delete(kk)
          }))
        };
        Sk(Ck, (kk => this.modelFile(kk))), Sk(Xk, (kk => this.imageFile(kk)))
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
      buildModel(kk, ek) {
        return this.startModels(), this.models.then((Ck => Ck(kk, ek))).then((kk => this.unavailable ? new Promise((() => {})) : kk))
      }
      restartModelsIfFailed() {
        const kk = [...this.previews.values()].some((kk => !kk.idleParked));
        !this.unavailable || this.modelsRestarted || kk || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(kk) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Nk} the model workers didn't start: models won't draw in the previews`, kk))
      }
      called(kk) {
        return 0 !== kk && this.logError(kk, 0), kk
      }
      closePreview(kk) {
        this.previews.delete(kk.id), null !== this.module && kk.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const kk = this.host;
        if (null === kk || this.stopped) return;
        let ek;
        try {
          ek = this.guarded((() => kk.Xek(this.deps.now())))
        } catch {
          return
        }
        ek >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(ek) + 1))
      }
      hostOf(kk) {
        if (null !== this.module && this.module !== kk) throw new Error("a second renderer module on one page");
        return this.module = kk, null === this.host && (this.host = this.guarded((() => new kk.SF)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: kk
        } = this;
        null !== kk && this.outsideCall("the game's start or end", (() => {
          kk.Pek(this.deps.game.inGame())
        }))
      }
      takeShaderPack(kk) {
        return this.shaderPackCall = kk, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: kk,
          shaderPackCall: ek
        } = this;
        null !== kk && null !== ek && (this.outsideCall("the shader pack's hand-over", (() => {
          ek(kk) || console.warn(`${Nk} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(kk, ek) {
        try {
          this.hostCall(void 0, ek)
        } catch (Ck) {
          this.stop(`${kk} threw: ${(0,vk.h)(Ck)}`), console.warn(`${Nk} the previews stopped: ${kk} threw`, Ck)
        }
      }
      async loadAnimations(kk) {
        const ek = (0, Sk.moduleBuild)(null),
          Ck = this.module;
        try {
          ek.wasm = null === Ck ? ek.wasm : this.hostCall(ek.wasm, (() => Ck.eu()))
        } catch {}
        let Xk, Tk;
        try {
          Xk = await this.fetchAnimationTable()
        } catch (wk) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: wk
          }, ek)
        }
        if (!this.settleIfBroken()) {
          try {
            Tk = kk.uek(Xk)
          } catch (wk) {
            if (this.stopIfBroken(wk)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: wk
            }, ek)
          }
          Tk || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, ek)
        }
      }
      async renderingHost() {
        var kk;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (kk = this.whyStopped) && void 0 !== kk ? kk : Bk, null;
        const ek = this.host;
        return null !== ek && this.guarded((() => ek.iek())) ? ek : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var kk;
        const ek = null !== (kk = this.module) && void 0 !== kk ? kk : await this.loadModule();
        if (null === ek) return this.noHostWhy = Ke, null;
        const Ck = this.hostOf(ek),
          Xk = () => this.guarded((() => Ck.iek()));
        if (Xk()) return Ck;
        const Sk = (0, zk.V)();
        if (null !== Sk || (0, zk.g)()) return this.noHostWhy = null !== Sk ? `its renderer was lost at home: ${Sk.why}` : "it is reloading", null;
        const Tk = this.deps.createCanvas();
        Tk.width = 1, Tk.height = 1, this.deps.onPageCanvas(Tk);
        const wk = await this.deps.openExtras();
        var ik;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (ik = this.whyStopped) && void 0 !== ik ? ik : Bk, null;
        const Gk = (0, Ik.e)().sampleCount;
        let Vk;
        try {
          Vk = await (0, pk.Q)(ek, "previewRenderer", Tk, Gk, Hk.e, wk)
        } catch (Yk) {
          throw (0, pk.O)(Yk) ? await this.deps.onRenderFailed("start_failed", Yk) : Yk instanceof Mk.c && this.stopForTrap(Yk), Yk
        }
        return this.guarded((() => Ck.zkk(Vk))) ? ((0, zk.A)(performance.now()), this.samples = Gk, (0, gk.g)(Gk), this.pageCanvas = Tk, (0, Wk.e)(this.registryOf(ek)), Ck) : Xk() ? Ck : (this.noHostWhy = "its host refused the renderer it opened", null)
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
      drawFrame(kk, ek) {
        for (const ik of this.previews.values()) ik.feed();
        if (this.stopped) return;
        this.module.w6(this.deps.heldLow()), tk.b.beforeFrame(this.module, ek, "home");
        const Ck = this.deps.now(),
          Xk = kk.frame(ek);
        (0, Zk.c)(this.module);
        const Sk = this.deps.now() - Ck + kk.Cek();
        this.costs.push(Sk), this.costs.length > 120 && this.costs.shift();
        const Tk = 0 !== (256 & Xk),
          wk = 255 & Xk;
        this.lastFrameDrew = 0 !== (512 & Xk), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & Xk);
        for (const ik of this.previews.values()) {
          if (this.stopped) return;
          ik.collect(Tk)
        }
        if (!this.stopped) {
          if (0 !== (512 & Xk) && this.deps.onDrew(Sk), Tk) {
            const ek = kk.Rek();
            for (let kk = 0; kk + 1 < ek.length; kk += 2) ek[kk] === lk.bb.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(ek[kk], ek[kk + 1])
          }
          if (wk === Se) {
            const ek = kk.Tek(),
              Ck = ek[2] === lk.Cd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Ck})`), void this.deps.onRenderFailed(Ck, void 0, ek[1], ek[2] === lk.Cd.RESTORE_LOST)
          }
          if (wk === oe) return this.stop(`renderer error ${kk.Sek()} (detail ${kk.oek()})`), void this.deps.onFatal(kk.Sek(), kk.oek());
          if (wk === Te) return this.stop("the page's renderer went with its session"), void console.warn(`${Nk} the previews stopped: the page's renderer went with its session`);
          (0, ck.c)(ek), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Bk : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, zk.g)() && null === (0, zk.V)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Mk.j)(this.module) || "failed" === (0, Yk.u)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(kk, ek) {
        if (this.settleIfBroken()) return kk;
        try {
          return ek()
        } catch (Ck) {
          if (this.stopIfBroken(Ck)) return kk;
          throw Ck
        }
      }
      guarded(kk) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return kk()
        } catch (ek) {
          throw this.stopIfBroken(ek), ek
        }
      }
      registryOf(kk) {
        return {
          G9: (ek, Ck) => {
            this.hostCall(void 0, (() => {
              kk.G9(ek, Ck)
            }))
          },
          q4: ek => {
            this.hostCall(void 0, (() => {
              kk.q4(ek)
            }))
          },
          ...void 0 === kk.u4 ? {} : {
            u4: (ek, Ck) => {
              this.hostCall(void 0, (() => {
                var Xk;
                null === (Xk = kk.u4) || void 0 === Xk || Xk.call(kk, ek, Ck)
              }))
            }
          },
          ...void 0 === kk.YF ? {} : {
            YF: ek => {
              this.hostCall(void 0, (() => {
                var Ck;
                null === (Ck = kk.YF) || void 0 === Ck || Ck.call(kk, ek)
              }))
            }
          },
          ...void 0 === kk.qek ? {} : {
            qek: (ek, Ck, Xk, Sk) => {
              this.hostCall(void 0, (() => {
                var Tk;
                null === (Tk = kk.qek) || void 0 === Tk || Tk.call(kk, ek, Ck, Xk, Sk)
              }))
            }
          },
          ...void 0 === kk.aek ? {} : {
            aek: (ek, Ck, Xk, Sk) => {
              this.hostCall(void 0, (() => {
                var Tk;
                null === (Tk = kk.aek) || void 0 === Tk || Tk.call(kk, ek, Ck, Xk, Sk)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(Bk), (0, Wk.e)(null)), !0)
      }
      stopIfBroken(kk) {
        return (0, pk.L)(kk) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,vk.h)(kk)}`), (0, Wk.e)(null), this.deps.onRenderFailed("frames_refused", kk), !0) : !(null === this.module || !(0, Mk.k)(this.module, kk)) && (this.stopForTrap(kk), !0)
      }
      stopForTrap(kk) {
        this.stop(`their module trapped: ${(0,vk.h)(kk)}`), (0, Wk.e)(null), (0, mk.e)("previews", kk)
      }
      stop(kk) {
        this.stopped = !0, this.stopCause ??= kk;
        for (const ek of this.previews.values()) ek.abandon();
        this.noteIdle()
      }
      logError(kk, ek) {
        const Ck = `${kk}:${ek}`;
        this.loggedErrors.has(Ck) || (this.loggedErrors.add(Ck), console.warn(`${Nk} error ${kk} (detail ${ek})`))
      }
    }
    let ce = null;

    function Ae() {
      return ce ??= new xe(function() {
        const kk = (0, bk.u)(dk.clientSideServerUrls.staticUrl, {
          packUrl: kk => {
            var ek, Ck;
            return null !== (ek = null === (Ck = jk.i.current) || void 0 === Ck ? void 0 : Ck.modelUrl(kk)) && void 0 !== ek ? ek : null
          }
        });
        return {
          loadModule: Qe,
          startModels: async kk => {
            const {
              pageModelPool: ek
            } = await Ck.e(61).then((() => Ck(56235))), {
              pool: Xk
            } = ek(kk);
            return (kk, ek) => Xk.build(kk, ek)
          },
          fetchAnimations: async () => (0, Sk.gunzipped)(await (0, Xk.E)(Ye())),
          playerFile: async () => (await (0, bk.q)()).PLAYER_FILE,
          onAnimationsFailed: (kk, ek) => {
            (0, Sk.reportDataLoadFailureLater)("previewAnimations", Ye(), kk, ek)
          },
          provideBuiltInAnimationPack: kk => {
            Gk().provide(kk)
          },
          openExtras: zk.O,
          files: kk,
          images: (0, jk.p)((0, fk.m)(kk.url), (() => jk.i.current)),
          pack: jk.i,
          game: Lk.b,
          fetchModel: kk => (0, bk.j)(kk),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: kk => requestAnimationFrame(kk),
          cancelFrame: kk => {
            cancelAnimationFrame(kk)
          },
          onRenderFailed: de,
          onFatal: (kk, ek) => {
            console.error(`${Nk} the previews stopped: renderer error ${kk} (detail ${ek})`)
          },
          onPageCanvas: kk => {
            sk.e.watch(kk, zk.R)
          },
          onDeviceLost: () => {
            if ((0, zk.R)() === Ek.e.webgpu) {
              const kk = (0, nk.f)((0, Yk.J)() ? (0, pk.ub)((0, Yk.v)()) : null);
              sk.e.lost(Ek.e.webgpu, null === kk || void 0 === kk ? void 0 : kk.message, null === kk || void 0 === kk ? void 0 : kk.reason), Uk.A.lost(), tk.b.lost((0, Yk.J)() ? (0, Yk.v)() : null)
            }
          },
          onDrew: kk => {
            Uk.A.drew(), sk.e.drew(), (0, ak.w)(kk)
          },
          frameDue: ak.D,
          heldLow: ak.z
        }
      }()), ce
    }
    var ye = Ck(422),
      Ue = Ck(42865);
    const Re = {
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
      le = "[bloxd-previews]";

    function pe(kk, ek) {
      const {
        canvas: Ck
      } = ek;
      Ck.style.width = "100%", Ck.style.height = "100%", Ck.style.display = "block", kk.appendChild(Ck)
    }

    function ne(kk) {
      const ek = kk.getBoundingClientRect();
      return [ek.width, ek.height]
    }
    const fe = new WeakSet;

    function Ze(kk) {
      const ek = (0, Ue.e)(kk),
        Ck = null === ek ? -1 : qe(ek);
      return -1 !== Ck ? Ck : (fe.has(kk) || (fe.add(kk), console.warn(`${le} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function ae(kk) {
      return null === kk ? -1 : qe(kk)
    }

    function qe(kk) {
      var ek;
      return null !== (ek = Re[kk]) && void 0 !== ek ? ek : -1
    }
    var be = Ck(55333),
      re = Ck(40164),
      Me = Ck(46044);
    const je = function(kk, ek) {
        const Ck = Me.COSMETIC_MODEL_KEYS.get(kk);
        if (void 0 === Ck) return console.warn(`[bloxd-previews] scene model ${kk} isn't a Player attachment model`), null;
        return {
          model: Ck,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: ek
        }
      }("preview_scene", -.35),
      Le = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      },
      ze = {
        min: 32,
        max: Le.radius
      };
    class he {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(kk, ek) {
        const Ck = void 0 === kk ? null : (0, re.i)(kk),
          Xk = void 0 === ek ? null : (0, re.h)(ek);
        return Ck === this.pet && Xk === this.aura || (this.pet = Ck, this.aura = Xk, this.companions = {
          pet: Ck && De(Ck),
          aura: Xk && Ee(Xk)
        }), this.companions
      }
    }

    function De(kk) {
      var ek;
      const Ck = Me.COSMETIC_MODEL_KEYS.get(kk.model);
      if (void 0 === Ck) return console.warn(`[bloxd-previews] pet model ${kk.model} isn't a Player attachment model`), null;
      const {
        scale: Xk,
        followOffset: Sk,
        yawOffset: Tk,
        bobAmplitude: wk,
        bobHz: ik,
        clips: Gk
      } = kk;
      return {
        model: Ck,
        scale: Xk,
        offset: Sk,
        yawOffset: Tk,
        bobAmplitude: wk,
        bobHz: ik,
        flyClip: null !== (ek = null === Gk || void 0 === Gk ? void 0 : Gk.fly) && void 0 !== ek ? ek : null
      }
    }

    function Ee(kk) {
      const {
        opts: ek,
        half: Ck
      } = (0, be.d)(kk);
      return {
        opts: JSON.stringify(ek),
        offset: kk.offset,
        half: Ck
      }
    }
    var se = Ck(6314),
      Ie = Ck(42399);

    function te(kk, ek, Ck) {
      return new Promise((Xk => {
        const Sk = setTimeout((() => {
            Tk(), Xk(null)
          }), Ck),
          Tk = ek((() => {
            clearTimeout(Sk);
            const ek = kk();
            Xk(null === ek ? null : function(kk) {
              if (0 === kk.width || 0 === kk.height) return null;
              const ek = document.createElement("canvas");
              ek.width = kk.width, ek.height = kk.height;
              const Ck = ek.getContext("2d");
              return Ck ? (Ck.drawImage(kk, 0, 0), ek) : null
            }(ek))
          }))
      }))
    }
    var We = Ck(6931);
    const He = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class ve {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.onDrawn = Sk, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, kk(Ck.width, Xk[1], Xk).then((kk => {
          if (this.closed) return void kk.close();
          pe(ek, kk);
          const {
            style: Ck
          } = kk.canvas;
          Ck.position = "absolute", Ck.top = "0", Ck.visibility = "hidden", this.preview = kk, this.apply()
        })).catch((kk => {
          console.error(`${le} couldn't open a lineup figure`, kk)
        }))
      }
      isDrawn(kk) {
        return this.loaded && this.given === kk
      }
      update(kk, ek, Ck, Xk, Sk, Tk) {
        this.figure = kk, this.emote = ek, this.shown = Ck, this.order = Xk, this.span = Sk, this.lineup = Tk, this.apply()
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.preview) || void 0 === kk || kk.close(), this.preview = null
      }
      apply() {
        var kk;
        const {
          preview: ek,
          figure: Ck,
          lineup: Xk
        } = this;
        if (null === ek || null === Ck) return;
        this.given !== Ck ? (this.given = Ck, this.loaded = !1, this.setFigure(ek, Ck), ek.untilSettled().then((() => {
          this.given !== Ck || this.closed || ek.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(ek, Ck);
        const {
          left: Sk,
          width: Tk
        } = this.span;
        ek.resize(Tk, Xk[1], Xk);
        const {
          style: wk
        } = ek.canvas;
        wk.top = -(null !== (kk = Ck.lift) && void 0 !== kk ? kk : 0) * Xk[1] + "px", wk.left = `${Sk}px`, wk.width = `${Tk}px`, wk.zIndex = this.order, wk.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(kk, ek) {
        var Ck;
        this.givenEmote = this.emote;
        const Xk = null === ek.XM ? 0 : null !== (Ck = (0, We.d)(ek.XM)) && void 0 !== Ck ? Ck : 0,
          Sk = null === this.emote ? Ze(ek.animation) : ae(this.emote);
        kk.setFigure(function(kk) {
          return JSON.stringify(Object.fromEntries(kk.cosmetics))
        }(ek), Xk, Sk, ek.size)
      }
    }
    class me {
      constructor(kk, ek) {
        this.open = ek, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = ne(kk), this.layer = document.createElement("div");
        const {
          style: Ck
        } = this.layer;
        Ck.position = "relative", Ck.isolation = "isolate", Ck.overflow = "hidden", Ck.width = "100%", Ck.height = "100%", Ck.pointerEvents = "none", kk.appendChild(this.layer)
      }
      show(kk) {
        this.view = kk, this.place()
      }
      resize(kk, ek) {
        this.size = [kk, ek], this.place()
      }
      close() {
        for (const kk of this.figures) kk.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: kk,
          shown: ek,
          emotes: Ck
        } = this.view;
        for (const Sk of this.figures.splice(kk.length)) Sk.close();
        const {
          size: Xk
        } = this;
        kk.forEach(((Sk, Tk) => {
          var wk, ik;
          const Gk = function(kk, ek, Ck, Xk) {
            let [Sk, Tk] = Xk;
            const wk = (kk + .5) * Sk / ek,
              ik = Math.min(Math.max(Sk / ek, 2 * Ck * Tk), 2 * Math.max(wk, Sk - wk));
            return {
              left: wk - ik / 2,
              width: ik
            }
          }(Tk, kk.length, function(kk) {
            let {
              animation: ek,
              size: Ck
            } = kk;
            const {
              aimed: Xk,
              ready: Sk
            } = He;
            return (Ze(ek) === Re.gunAimed ? Xk : Sk) * Ck
          }(Sk), Xk);
          this.figures[Tk] ??= new ve(this.open, this.layer, Gk, Xk, (() => {
            this.checkDrawn()
          })), this.figures[Tk].update(Sk, null !== (wk = null === Ck || void 0 === Ck ? void 0 : Ck[Tk]) && void 0 !== wk ? wk : null, null !== (ik = ek[Tk]) && void 0 !== ik && ik, function(kk, ek) {
            return String(Math.round(1e3 * kk) + ek)
          }(Sk.size, Tk), Gk, Xk)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: kk
        } = this;
        var ek;
        kk.figures.every(((ek, Ck) => !kk.shown[Ck] || this.figures[Ck].isDrawn(ek))) && this.drawnView !== kk && (this.drawnView = kk, null === (ek = kk.onDrawn) || void 0 === ek || ek.call(kk))
      }
    }
    const Oe = new Uint32Array(5);

    function ge(kk) {
      return ye.i.indexOf(kk)
    }
    class Ne {
      constructor(kk, ek) {
        this.preview = kk, this.showView = ek
      }
      show(kk) {
        this.showView(this.preview, kk)
      }
      resize(kk, ek) {
        this.preview.resize(kk, ek)
      }
      close() {
        this.preview.close()
      }
    }
    class Be {
      constructor(kk) {
        this.preview = kk, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Oe, this.tunings = new he, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, se.i)(kk, (() => {
          var kk;
          return this.sceneShown ? ze : null !== (kk = this.zoom) && void 0 !== kk ? kk : se.e
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => kk.canvas,
          captureFrame: ek => te((() => kk.isClosed ? null : kk.canvas), ak.e, ek),
          isolateHead: () => {
            console.warn(`${le} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${le} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${le} fitOutfit: noa's character preview only`)
          },
          drawAt: ek => {
            kk.drawAt(ek)
          }
        }, this.apply(), this.ready = kk.untilSettled().then((() => {
          if (kk.isStopped) throw new Error(`${le} the previews stopped before the character drew: ${kk.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(kk, ek) {
        this.cosmetics[kk] = ek, this.apply()
      }
      setArmour(kk) {
        kk.length === this.armour.length && kk.every(((kk, ek) => kk === this.armour[ek])) || (this.armour = kk, this.apply())
      }
      showScene(kk) {
        if (kk !== this.sceneShown && (this.sceneShown = kk, this.preview.setScene(kk ? je : null), kk)) {
          const {
            alpha: kk,
            beta: ek,
            radius: Ck
          } = Le;
          this.preview.setOrbit({
            alpha: kk,
            beta: ek,
            radius: Ck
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
        var ek;
        if (this.nametag = kk, null === (ek = this.stopRasteringNametag) || void 0 === ek || ek.call(this), this.stopRasteringNametag = null, null === kk || void 0 === kk || !kk.name) return void this.preview.setNametag("", "null", "null");
        const Ck = () => {
          this.preview.setNametag(kk.name, JSON.stringify(kk.nameColour), JSON.stringify(kk.ranks))
        };
        Ie.j.untilLoadedFor(kk.name).then((() => {
          this.nametag !== kk || this.preview.isClosed || (Ck(), this.stopRasteringNametag = (0, Ie.f)(Ck))
        }))
      }
      playEmote(kk) {
        null === kk || kk !== this.emote ? (this.emote = kk, this.apply()) : this.preview.replay()
      }
      untilDrawn(kk) {
        return this.preview.untilSettled()
      }
      untilShown() {
        return this.preview.untilShown()
      }
      lastShown() {
        return this.preview.lastShown
      }
      drawWaitState() {
        return this.preview.drawWaitState()
      }
      cantDraw() {
        return this.preview.cantDraw
      }
      setOrbit(kk) {
        let {
          yaw: ek,
          pitch: Ck,
          radius: Xk
        } = kk;
        const Sk = this.preview.orbit;
        null !== Sk && this.preview.setOrbit({
          alpha: ek,
          beta: Ck,
          radius: null !== Xk && void 0 !== Xk ? Xk : Sk.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(kk) {
        this.zoom = kk;
        const ek = this.preview.orbit;
        null !== kk && null !== ek && this.preview.setOrbit({
          ...ek,
          radius: kk.radius
        })
      }
      resize(kk, ek, Ck) {
        this.preview.resize(kk, ek, void 0, Ck)
      }
      close() {
        var kk;
        null === (kk = this.stopRasteringNametag) || void 0 === kk || kk.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, ae(this.emote));
        const kk = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        kk !== this.companions && (this.companions = kk, this.preview.setCompanions(kk))
      }
    }

    function Fe(kk, ek) {
      let {
        mobType: Ck,
        variation: Xk,
        animation: Sk
      } = ek;
      kk.setMob(ge(Ck), null !== Xk && void 0 !== Xk ? Xk : "", 1, Ze(Sk))
    }

    function kC(kk, ek) {
      let {
        mobType: Ck,
        variation: Xk,
        metaInfo: Sk,
        tamed: Tk
      } = ek;
      kk.setPet(ge(Ck), Xk, Sk, Tk)
    }
    const eC = {
      player: ee,
      store: Ce,
      showcase: Xe
    };
    class CC {
      constructor(kk) {
        this.page = kk, this.client = "wasm"
      }
      async openMob(kk) {
        return new Ne(await this.open(kk, ke), Fe)
      }
      async openPet(kk) {
        return new Ne(await this.open(kk, ke), kC)
      }
      openMobLineup(kk) {
        return new me(kk, ((kk, ek, Ck) => this.page.openPreview(ke, kk, ek, Ck)))
      }
      async openCharacter(kk, ek) {
        return new Be(await this.open(kk, eC[ek]))
      }
      async open(kk, ek) {
        const [Ck, Xk] = ne(kk), Sk = await this.page.openPreview(ek, Ck, Xk);
        return pe(kk, Sk), Sk
      }
    }
  },
  55329: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55331: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);