export const id = 61;
export const ids = [61];
export const modules = {
  42265: (ff, tf, If) => {
    If.d(tf, {
      c: () => af,
      g: () => Lf,
      j: () => ef
    });
    const bf = 6e3;

    function ef(ff, tf) {
      return [Math.floor(ff[0] / tf) * tf, Math.floor(ff[1] / tf) * tf, Math.floor(ff[2] / tf) * tf]
    }

    function Lf(ff) {
      const tf = (null !== ff && void 0 !== ff ? ff : "").match(/-?\d+(?:\.\d+)?/g);
      return tf && tf.length >= 3 ? [Number(tf[0]), Number(tf[1]), Number(tf[2])] : null
    }

    function nf(ff, tf) {
      return ff === tf ? String(ff) : `${ff}-${tf}`
    }

    function Ef(ff, tf, If, bf) {
      const ef = [];
      let Lf = new Map;
      for (let nf = ff[2]; nf < ff[2] + tf; nf++) {
        const Ef = new Map;
        let af = ff[0];
        for (; af < ff[0] + tf;) {
          const ef = bf(af, If, nf);
          let df = af;
          for (; df + 1 < ff[0] + tf && bf(df + 1, If, nf) === ef;) df++;
          if (null !== ef) {
            const ff = `${af} ${df} ${ef}`,
              tf = Lf.get(ff);
            tf ? (tf.z1 = nf, Lf.delete(ff), Ef.set(ff, tf)) : Ef.set(ff, {
              x0: af,
              x1: df,
              z0: nf,
              z1: nf,
              name: ef
            })
          }
          af = df + 1
        }
        ef.push(...Lf.values()), Lf = Ef
      }
      return ef.push(...Lf.values()), ef.sort(((ff, tf) => ff.z0 - tf.z0 || ff.x0 - tf.x0)).map((ff => `x${nf(ff.x0,ff.x1)} z${nf(ff.z0,ff.z1)} ${ff.name}`))
    }

    function af(ff, tf, If, ef) {
      let Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bf;
      const af = [ff[0] + tf - 1, ff[1] + tf - 1, ff[2] + tf - 1],
        df = null !== ef && ef.every(((tf, If) => Math.floor(tf) >= ff[If] && Math.floor(tf) <= af[If])),
        sf = [`The chunk from ${ff.join(" ")} to ${af.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== ef && sf.push(`The player's feet are at ${ef.map(Math.floor).join(" ")}, ${df?"in this chunk":"outside this chunk"}.`);
      const Df = [];
      for (let bf = ff[1]; bf <= af[1]; bf++) {
        const ef = Ef(ff, tf, bf, If).join("; "),
          Lf = Df[Df.length - 1];
        (null === Lf || void 0 === Lf ? void 0 : Lf.boxes) === ef ? Lf.to = bf : Df.push({
          from: bf,
          to: bf,
          boxes: ef
        })
      }
      const zf = Df.filter((ff => "" !== ff.boxes));
      0 === zf.length && sf.push("It is all air.");
      let uf = sf.join("\n").length;
      for (const bf of zf) {
        const ff = `y${nf(bf.from,bf.to)}: ${bf.boxes}`;
        if (uf += ff.length + 1, uf > Lf) {
          sf.push(`Cut short: the layers from y${bf.from} up aren't shown, as there are too many blocks.`);
          break
        }
        sf.push(ff)
      }
      return sf.join("\n")
    }
  },
  11307: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef
    });
    var bf = If(22);

    function ef() {
      return !bf.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42257: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      c: () => nf
    });
    var bf = If(6993);
    const ef = "particle-",
      Lf = new Set(bf.b);

    function nf(ff) {
      return Lf.has(ff)
    }
  },
  40771: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      g: () => Lf,
      i: () => ef
    });
    const bf = [.25, .5, 1, 2, 4, 8, 16];

    function ef(ff, tf) {
      const If = bf;
      let ef = If.indexOf(ff);
      return -1 === ef && (ef = If.findIndex((tf => tf >= ff)), -1 === ef && (ef = If.length - 1)), "up" === tf ? If[Math.min(ef + 1, If.length - 1)] : If[Math.max(ef - 1, 0)]
    }

    function Lf(ff) {
      return ff <= bf[0]
    }

    function nf(ff) {
      return ff >= bf[bf.length - 1]
    }
  },
  11218: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef,
      d: () => Lf,
      h: () => nf,
      l: () => af
    });
    var bf = If(2439);

    function ef() {
      var ff, tf;
      return null !== (ff = null === (tf = bf.d.get("_spectatorHud")) || void 0 === tf ? void 0 : tf.watchingId) && void 0 !== ff ? ff : null
    }

    function Lf() {
      return null !== ef()
    }

    function nf(ff) {
      return function() {
        Lf() || ff(...arguments)
      }
    }

    function Ef(ff, tf) {
      if (null === ff || void 0 === ff) return !1;
      const If = ef();
      return null === If ? tf(ff) : `${ff}` === `${If}`
    }

    function af(ff) {
      let tf = ef();
      return bf.d.subscribe("_spectatorHud", (() => {
        const If = ef();
        If !== tf && (tf = If, ff(If))
      }))
    }
  },
  39730: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => nf
    });
    var bf = If(5573);
    let ef = null,
      Lf = null;

    function nf() {
      return Lf ??= If.e(273).then((() => If(39568))).then((ff => {
        let {
          ITEM_SPRITES: tf,
          ITEM_SPRITES_WITHOUT_FILE: If,
          ITEM_FILES_WITHOUT_SPRITE: Lf
        } = ff;
        ef = function(ff, tf, If) {
          const ef = new Set,
            Lf = (0, bf.C)(tf);
          let nf = 0;
          for (const [bf, Ef] of ff.entries()) bf === Lf[nf] ? nf++ : ef.add(Ef);
          if ("" !== If)
            for (const Ef of If.split(bf.x)) ef.add(Ef);
          return ef
        }(tf.split(bf.x), If, Lf)
      }), (ff => {
        throw Lf = null, ff
      })), Lf
    }

    function Ef(ff) {
      var tf, If;
      return null !== (tf = null === (If = ef) || void 0 === If ? void 0 : If.has(ff)) && void 0 !== tf && tf
    }
  },
  6950: (ff, tf, If) => {
    If.d(tf, {
      d: () => rf,
      f: () => wf
    });
    var bf = If(1614),
      ef = If(28);
    var Lf = If(452);
    var nf = If(730);
    var Ef = If(3924),
      af = If(6953),
      df = If(6968),
      sf = If(6974);
    class Df {
      constructor(ff, tf, If, bf, ef, Lf) {
        this.id = ff, this.type = tf, this.parameters = If, this.tearDownNotification = bf, this.onDonePromise = ef, this.resolveRequest = Lf
      }
    }
    const zf = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class uf {
      constructor(ff, tf, If, bf, ef, Lf) {
        this.id = ff, this.type = tf, this.parameters = If, this.resolveRequest = bf, this.onDonePromise = ef, this.tearDownNotification = Lf, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const nf = wf[tf];
        if (!nf) throw console.error(`No QTE implementation registered for type: ${tf}`), new Error(`No QTE implementation registered for type: ${tf}`);
        this.implementation = new nf(If, (ff => {
          this.isCompleted = !0, this.resolveRequest(ff)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = ef.f.subscribe("QTEMouseState", (ff => {
          let {
            isDown: tf
          } = ff;
          this.isCompleted || this.implementation.handleMouseInput(tf)
        })), this.stopInputActions = (0, df.e)((ff => {
          this.isCompleted || !zf.has(ff.action) && !(0, df.c)(ff) || this.implementation.handleMouseInput(ff.down)
        })), this.tickSub = ef.f.subscribe("noaTick", (ff => {
          if (this.isCompleted) return;
          const tf = ff / 1e3;
          this.implementation.handleTick(tf)
        })), this.stopShellTicks = (0, af.t)((() => {
          this.isCompleted || this.implementation.handleTick(Ef.t / 1e3)
        }))
      }
      cleanup() {
        var ff, tf;
        this.mouseSub && (ef.f.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ff = this.stopInputActions) || void 0 === ff || ff.call(this), this.stopInputActions = null, null === (tf = this.stopShellTicks) || void 0 === tf || tf.call(this), this.stopShellTicks = null, this.tickSub && (ef.f.unsubscribe(this.tickSub), this.tickSub = null)
      }
      async waitUntilDone() {
        await this.onDonePromise
      }
      getState() {
        return this.implementation.getState()
      }
      tearDown() {
        this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
      }
    }
    const Xf = new bf.d,
      of = new Map;
    let Cf = null;
    const wf = {
      progressBar: class {
        constructor(ff, tf, If) {
          var bf, ef, Lf, nf;
          this.resolveRequest = tf, this.tearDownNotification = If, this.progress = 0, this.Je = void 0, this.Te = void 0, this.Oe = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Ef = ff;
          this.Je = null !== (bf = Ef.Je) && void 0 !== bf ? bf : .075, this.Te = null !== (ef = Ef.Te) && void 0 !== ef ? ef : 1, this.progress = null !== (Lf = Ef.Ue) && void 0 !== Lf ? Lf : 30, this.Oe = null !== (nf = Ef.Oe) && void 0 !== nf && nf, this.parameters = Ef
        }
        handleMouseInput(ff) {
          ff && !this.isCompleted && (this.clickCount++, this.progress += this.Te, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Je, this.Oe && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ff) {
          this.isCompleted = !0, this.resolveRequest(ff)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              progress: this.progress,
              clickCount: this.clickCount
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      timedClick: class {
        constructor(ff, tf, If) {
          var bf;
          this.resolveRequest = tf, this.tearDownNotification = If, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ff, this.timeWindowMs = null !== (bf = this.parameters.Be) && void 0 !== bf ? bf : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ff) {
          if (!ff || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ff) {
          this.isCompleted = !0, this.resolveRequest(ff)
        }
        getState() {
          const ff = Date.now() - this.startTime,
            tf = Math.max(0, this.timeWindowMs - ff);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: tf,
              Be: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ff, tf, If) {
          var bf;
          this.resolveRequest = tf, this.tearDownNotification = If, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const ef = ff;
          this.parameters = {
            ...ef,
            Se: Lf.d.clamp(ef.Se, .05, 1)
          }, this.progress = null !== (bf = ef.Ue) && void 0 !== bf ? bf : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ff) {
          this.isMouseDown = ff
        }
        handleTick(ff) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ff))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ff = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ff * this.parameters.Ve * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ff = Lf.d.clamp(1 - .7 * this.parameters.je, 0, 1.4);
          return Math.floor(60 * ff + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Re : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Lf.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ff = this.parameters.Se / 2,
            tf = ff,
            If = 1 - ff;
          this.catchZonePosition <= tf ? (this.catchZonePosition = tf, this.catchZoneVelocity = 0) : this.catchZonePosition >= If && (this.catchZonePosition = If, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ff = this.parameters.Se / 2;
          return this.moverPosition >= this.catchZonePosition - ff && this.moverPosition <= this.catchZonePosition + ff
        }
        updateProgress(ff) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Pe * ff : this.progress -= this.parameters.ye * ff, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Oe && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ff) {
          this.isCompleted = !0, this.resolveRequest(ff)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Se: this.parameters.Se,
              moverPosition: this.moverPosition,
              progress: this.progress,
              isCatching: this.isMoverInCatchZone()
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      precisionBar: class {
        constructor(ff, tf, If) {
          var bf, ef, nf, Ef, af;
          this.resolveRequest = tf, this.tearDownNotification = If, this.startTime = void 0, this.speed = void 0, this.Ne = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const df = ff;
          this.parameters = {
            ...df,
            speed: null !== (bf = df.speed) && void 0 !== bf ? bf : .5,
            Ne: Lf.d.clamp(df.Ne, .05, 1),
            label: null !== (ef = df.label) && void 0 !== ef ? ef : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (nf = df.icon) && void 0 !== nf ? nf : null,
            scale: null !== (Ef = df.scale) && void 0 !== Ef ? Ef : 1,
            rotation: null !== (af = df.rotation) && void 0 !== af ? af : 0
          }, this.speed = this.parameters.speed, this.Ne = this.parameters.Ne, this.startTime = Date.now()
        }
        handleMouseInput(ff) {
          if (ff) {
            this.updateMarkerPosition();
            const ff = Math.abs(this.markerPosition - .5) <= this.Ne / 2;
            this.complete(ff)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ff = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ff <= .5 ? 2 * ff : 2 - 2 * ff
        }
        complete(ff) {
          this.isCompleted = !0, this.resolveRequest(ff)
        }
        getState() {
          return this.updateMarkerPosition(), {
            type: this.type,
            parameters: this.parameters,
            state: {
              markerPosition: this.markerPosition
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      rhythmClick: class {
        constructor(ff, tf, If) {
          this.resolveRequest = tf, this.tearDownNotification = If, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ff, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ff) {
          if (!ff || this.isCompleted) return;
          const tf = this.getOuterCircleProgress();
          if (tf <= this.parameters.ie && tf >= -this.parameters.ie) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Ze) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, nf.D)(this.parameters.Me) && this.misses > this.parameters.Me ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.ie && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.xe
        }
        complete(ff) {
          this.isCompleted = !0, this.resolveRequest(ff)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Ze: this.parameters.Ze,
              misses: this.misses,
              lastClickResult: this.lastClickResult
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      }
    };

    function Uf() {
      (0, sf.h)(Ef.x.Qte, Cf ? Ef.x.Qte : 0), Cf ? ef.f.Os("qteStateUpdated", Cf.getState()) : ef.f.Os("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Jf {
      constructor(ff, tf) {
        this.resultPromise = ff, this.tearDownQTE = tf
      }
      static create(ff, tf, If) {
        const bf = Promise.race([ff, tf]);
        return new Jf(bf, If)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class rf {
      static queueQTE(ff, tf, If) {
        let bf, ef;
        const Lf = new Promise((ff => {
            bf = ff
          })),
          nf = new Promise((ff => {
            ef = () => {
              ff("qteTornDown")
            }
          })),
          Ef = Promise.race([Lf, nf]).then((() => {})),
          af = new Df(ff, tf, If, ef, Ef, bf);
        return of.set(ff, af), Xf.enqueue(af), Cf || this.processNextQTE(), Jf.create(Lf, nf, ef)
      }
      static async processNextQTE() {
        if (Cf || Xf.Ms()) return void(Xf.Ms() && Cf && (Cf = null, Uf()));
        const ff = await Xf.dequeue();
        if (!of.has(ff.id)) return void await this.processNextQTE();
        of.delete(ff.id);
        const tf = new uf(ff.id, ff.type, ff.parameters, ff.resolveRequest, ff.onDonePromise, ff.tearDownNotification);
        Cf = tf, Uf();
        try {
          await tf.waitUntilDone()
        } catch (If) {
          console.error("Error while waiting for QTE to resolve:", If.stack)
        }
        Cf === tf && (Cf.cleanup(), Cf = null, Uf()), await this.processNextQTE()
      }
      static cancelQTE(ff) {
        if (Cf && Cf.id === ff) return Cf.tearDown(), Cf = null, Uf(), void this.processNextQTE();
        const tf = of.get(ff);
        tf && (of.delete(ff), tf.tearDownNotification())
      }
      static getCurrentState() {
        return Cf ? Cf.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Cf && (Cf.tearDown(), Cf = null), of.forEach(((ff, tf) => {
          this.cancelQTE(tf)
        })), Xf.emptyQueue(), of.clear(), Uf()
      }
    }
  },
  37194: (ff, tf, If) => {
    If.d(tf, {
      e: () => Xf,
      h: () => uf,
      k: () => sf,
      m: () => Df,
      q: () => af,
      u: () => df,
      x: () => Ef
    });
    var bf = If(2847),
      ef = If(28);
    const Lf = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function nf() {
      return (0, bf.n)("frame")
    }

    function Ef(ff, tf) {
      if (!nf()) return tf();
      const If = performance.now();
      try {
        return tf()
      } finally {
        const tf = performance.now() - If;
        Lf[ff] += tf, Lf.maxMs = Math.max(Lf.maxMs, tf)
      }
    }

    function af(ff) {
      nf() && (ff ? Lf.modelPageDraws++ : Lf.pageDraws++)
    }

    function df() {
      nf() && Lf.workerDraws++
    }

    function sf() {
      nf() && Lf.workerAskedMs < 0 && (Lf.workerAskedMs = performance.now())
    }

    function Df() {
      nf() && Lf.workerStartedMs < 0 && (Lf.workerStartedMs = performance.now())
    }
    let zf = null;

    function uf() {
      return zf
    }

    function Xf() {
      return {
        ...Lf
      }
    }
    ef.f.subscribe("gameJoined", (() => {
      nf() && (Lf.maxMs = 0, zf = {
        atJoin: Xf(),
        joinedMs: performance.now()
      })
    }))
  },
  42249: (ff, tf, If) => {
    If.d(tf, {
      b: () => Yf,
      c: () => Af,
      d: () => Of,
      e: () => rf,
      i: () => kf
    });
    var bf = If(944),
      ef = If(99);
    const Lf = new(If(39610).d)(new URL(If.p + If.u(3), If.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var nf = If(1128),
      Ef = If(2748),
      af = If(37194);
    const df = 1e4,
      sf = 3e4;
    let Df = null,
      zf = null,
      uf = null,
      Xf = !1,
      of = 0;
    const Cf = new Map;
    let wf = null;
    const Uf = new Map,
      Jf = new Map;

    function rf(ff) {
      const tf = new Promise(((tf, If) => {
        const bf = new Image;
        bf.crossOrigin = "anonymous", bf.fetchPriority = "high", bf.onload = () => {
          tf(bf)
        }, bf.onerror = () => {
          If(new Error(`A block icon's texture did not load: ${ff.slice(0,100)}`))
        }, bf.src = ff
      }));
      return (0, Ef.e)(tf)
    }

    function Tf(ff) {
      var tf, If;
      Xf || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ff}`), Xf = !0, null === (tf = Df) || void 0 === tf || tf.terminate(), Df = null, zf = null, Uf.clear(), Jf.clear();
      for (const bf of Cf.values()) bf(null);
      Cf.clear(), null === (If = wf) || void 0 === If || If()
    }

    function Of() {
      return null !== zf
    }

    function kf() {
      return (0, af.k)(), uf ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === bf.d.ios_icon_worker_v1 && (0, ef.isWebKit)()) return;
        try {
          Df = await async function() {
            return await Lf.ready(), Lf.start()
          }()
        } catch (Ef) {
          return void Tf(`did not start (${String(Ef)})`)
        }
        let ff = () => {};
        const tf = new Promise((tf => {
          ff = tf
        }));
        Df.onmessage = tf => {
          let {
            data: If
          } = tf;
          if ("started" === If.type) zf = Df, (0, af.m)(), ff();
          else if ("failed" === If.type) Tf(`failed a draw (${If.message})`);
          else {
            var bf;
            const ff = Cf.get(If.id);
            ff && ((0, af.u)(), ff(If.url), Cf.delete(If.id)), null === (bf = wf) || void 0 === bf || bf()
          }
        }, Df.onerror = tf => {
          tf.preventDefault(), Tf(`stopped (${tf.message||"its script did not load or run"})`), ff()
        };
        const If = `did not start in ${sf/1e3} s`;
        await (0, nf.j)(tf, sf, If).catch((() => {
          Tf(If)
        }))
      }(), uf
    }

    function Kf() {
      if (null !== wf || 0 === Cf.size) return;
      const ff = new Promise((ff => {
          wf = ff
        })),
        tf = `did not answer in ${df/1e3} s`;
      (0, nf.j)(ff, df, tf).then((() => {
        wf = null, Kf()
      }), (() => {
        wf = null, Tf(tf)
      }))
    }

    function lf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ff.postMessage(tf, If)
    }

    function Bf(ff, tf, If, bf) {
      let ef = tf.get(If);
      return void 0 === ef && (ef = bf().then((async tf => {
        let {
          image: If,
          request: bf
        } = tf;
        try {
          const tf = await createImageBitmap(If);
          lf(ff, bf(tf), [tf])
        } catch (ef) {
          Tf(`could not take an image (${String(ef)})`)
        }
      })), ef.catch((() => {
        tf.get(If) === ef && tf.delete(If)
      })), tf.set(If, ef)), ef
    }
    async function Qf(ff, tf) {
      kf();
      const If = zf;
      if (null === If) return null;
      if (await ff(If), zf !== If) return null;
      const bf = ++of;
      return new Promise((ff => {
        Cf.set(bf, ff), lf(If, tf(bf)), Kf()
      }))
    }

    function Yf(ff, tf, If) {
      return Qf((tf => Promise.all([ff.top, ff.left, ff.right].map((ff => function(ff, tf) {
        return Bf(ff, Uf, tf, (async () => ({
          image: await rf(tf),
          request: ff => ({
            type: "texture",
            url: tf,
            bitmap: ff
          })
        })))
      }(tf, ff))))), (bf => ({
        type: "draw",
        id: bf,
        ...ff,
        size: tf,
        outlineWidth: If
      })))
    }

    function Af(ff, tf, If, bf) {
      return Qf((If => function(ff, tf, If) {
        return Bf(ff, Jf, tf, (async () => {
          const {
            texture: ff,
            ...bf
          } = await If();
          return {
            image: await rf(ff),
            request: ff => ({
              type: "model",
              name: tf,
              bitmap: ff,
              geometry: bf
            })
          }
        }))
      }(If, ff, tf)), (tf => ({
        type: "drawModel",
        id: tf,
        name: ff,
        size: If,
        outlineWidth: bf
      })))
    }
  },
  42229: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      f: () => ef
    });
    const bf = 100;
    class ef {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ff
      }
      read(ff, tf, If) {
        const bf = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          ef = Math.max(0, this.shown - Math.max(0, ff - bf) / 1500);
        if (tf) {
          ff - this.lastBreakingAt > 200 && (this.breakingSince = ff), this.lastBreakingAt = ff;
          const tf = Math.min(1, Math.max(0, If));
          this.shown = ff - this.breakingSince < this.settleMs ? Math.min(ef, tf) : tf
        } else this.shown = ef;
        return this.lastReadAt = ff, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11214: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    var bf = If(1436);

    function ef(ff, tf) {
      var If, ef;
      try {
        const If = (0, bf.b)();
        if ("function" === typeof If) {
          const bf = new If(ff, tf);
          if (bf.type === ff) return bf
        }
      } catch {}
      const Lf = document.createEvent("Event");
      return Lf.initEvent(ff, null !== (If = null === tf || void 0 === tf ? void 0 : tf.bubbles) && void 0 !== If && If, null !== (ef = null === tf || void 0 === tf ? void 0 : tf.cancelable) && void 0 !== ef && ef), Lf
    }
  },
  42211: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      attachPlayGameSources: () => Oe,
      playGameSources: () => Te
    });
    var bf = If(2412),
      ef = If(40924),
      Lf = If(6953),
      nf = If(39900),
      Ef = If(42175),
      af = If(3959),
      df = If(2439);

    function sf(ff) {
      return (0, af.i)(df.d.get("_spectatorHud"), ff, df.d.get(ff))
    }
    var Df = If(28),
      zf = If(2445);
    const uf = (0, zf.j)((function() {
        var ff, tf, If, bf;
        return {
          health: null !== (ff = sf("_health")) && void 0 !== ff ? ff : null,
          maxHealth: null !== (tf = sf("_totalMaxHealth")) && void 0 !== tf ? tf : null,
          shield: null !== (If = sf("_shield")) && void 0 !== If ? If : null,
          maxShield: null !== (bf = sf("maxShield")) && void 0 !== bf ? bf : null
        }
      }), [], (0, zf.h)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      Xf = [{
        canFly: !1,
        flying: !1
      }, {
        canFly: !1,
        flying: !0
      }, {
        canFly: !0,
        flying: !1
      }, {
        canFly: !0,
        flying: !0
      }];

    function of(ff, tf) {
      return Xf[(ff ? 2 : 0) + (tf ? 1 : 0)]
    }
    const Cf = (0, zf.j)((function() {
      var ff;
      return null !== (ff = sf("_aura")) && void 0 !== ff ? ff : null
    }), [], (0, zf.h)("_aura", "_spectatorHud"));
    const wf = (0, zf.d)("chatRemoved");
    class Uf {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const If = this.shown;
        return ff !== this.needed && (this.needed = ff, this.neededSince = tf, null === ff && (this.shown = null)), this.shown !== this.needed && tf - this.neededSince > 200 && (this.shown = this.needed), this.shown !== If
      }
    }

    function Jf(ff) {
      return [{
        translationKey: `touchKeys:${ff}`
      }]
    }
    const rf = {
      open: Jf("open"),
      close: Jf("close"),
      milk: Jf("milk"),
      shear: Jf("shear"),
      tame: Jf("tame"),
      feed: Jf("feed"),
      ride: Jf("ride")
    };
    var Tf = If(6964),
      Of = If(6959),
      kf = If(41911),
      Kf = If(41937),
      lf = If(42214),
      Bf = If(41923);
    (0, Bf.g)(Tf.Ic.Chat, (ff => {
      if (ff.payloadKind !== Of.ic.Msgpack) return;
      const tf = function(ff) {
        if (null === ff || "object" !== typeof ff || !("content" in ff)) return null;
        const {
          chatMsgId: tf,
          worldCodeLineId: If,
          content: bf,
          chatterEId: ef,
          chatterObjectsToReplay: Lf
        } = ff;
        return {
          serverChatMsgId: null !== tf && void 0 !== tf ? tf : void 0,
          worldCodeLineId: null !== If && void 0 !== If ? If : void 0,
          content: bf,
          chatterEId: void 0 === ef || null === ef ? void 0 : String(ef),
          chatterObjectsToReplay: Lf
        }
      }((0, kf.e)(ff.payload));
      null !== tf && Df.f.Os("chat", tf, !0)
    })), (0, Bf.g)(Tf.Ic.ChatRemoved, (ff => {
      if (ff.payloadKind === Of.ic.Msgpack) {
        const {
          chatMsgId: tf
        } = (0, kf.e)(ff.payload);
        Df.f.Os("chatRemoved", tf, !0)
      }
    }));
    const Qf = {
      chatReceived: (Yf = function(ff) {
        var tf, If, bf;
        return {
          id: ff,
          name: null !== (tf = lf.e.getName(ff)) && void 0 !== tf ? tf : null,
          local: (0, Kf.e)() === ff,
          profileEffect: null !== (If = null === (bf = (0, lf.g)(ff)) || void 0 === bf ? void 0 : bf.profileEffect) && void 0 !== If ? If : null
        }
      }, (0, zf.d)("chat", (ff => {
        let {
          serverChatMsgId: tf,
          worldCodeLineId: If,
          content: bf,
          chatterEId: ef,
          chatterObjectsToReplay: Lf
        } = ff;
        return {
          serverChatMsgId: null !== tf && void 0 !== tf ? tf : null,
          worldCodeLineId: null !== If && void 0 !== If ? If : null,
          content: bf,
          author: ef ? Yf(ef) : null,
          hiddenFromReplay: !0 === Lf
        }
      }))),
      chatRemoved: wf
    };
    var Yf;
    const Af = {
      sendChatMessage(ff) {
        var tf, If;
        let {
          Xn: bf,
          channelName: ef
        } = ff;
        return null !== (tf = null === (If = (0, nf.i)()) || void 0 === If ? void 0 : If.clientApi.sendChat(bf, ef)) && void 0 !== tf && tf
      }
    };
    var Sf = If(876),
      Vf = If(41866),
      jf = If(2364);
    const Rf = [0, 0, 0],
      Pf = {
        codeBlockClickable(ff) {
          var tf;
          const If = (0, nf.i)();
          if (null === If || void 0 === If || !If.isSessionLive) return !1;
          const bf = If.api;
          if (0 !== (Vf.y.playerFlags(bf.apiView, 0) & Vf.fe.Crouching)) return !1;
          const ef = bf.queries.directorEntity(bf.localId) >= Vf.Hb.BYTES ? bf.memoryData(bf.scratch(), Vf.Hb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === ef) return !1;
          for (let Lf = 0; Lf < 3; Lf++) Rf[Lf] = Vf.Hb.feet(ef, 0, Lf);
          return Rf[1] += Vf.Hb.eyeHeight(ef, 0),
            function(ff, tf, If) {
              return (0, jf.j)(ff, tf) < If
            }(Rf, ff, null !== (tf = df.d.get("blockReach")) && void 0 !== tf ? tf : Sf.d.uz)
        }
      },
      yf = {
        clickCodeBlock(ff) {
          var tf;
          null === (tf = (0, nf.i)()) || void 0 === tf || tf.clickCodeBlock(ff)
        }
      };
    var mf = If(41891),
      hf = If(42221),
      vf = If(743);
    const Nf = ["description", "label"];
    var Gf = If(6950),
      Zf = If(41904),
      xf = If(41884),
      Mf = If(41908);

    function Wf(ff) {
      if (null === ff) return null;
      const tf = [];
      for (const If of ff) {
        const ff = Object.keys(If)[0];
        if ("xt" === ff) {
          const {
            str: ff,
            style: bf,
            clickableUrl: ef
          } = If.xt, Lf = Object.keys(ff)[0], nf = ff[Lf];
          "string" !== Lf && "styledEntityName" !== Lf && "styledTranslatedText" !== Lf || tf.push({
            str: nf,
            style: bf,
            clickableUrl: ef
          })
        } else tf.push(If[ff])
      }
      return tf
    }
    const qf = {
      screenPos(ff) {
        var tf, If;
        return null !== (tf = null === (If = (0, nf.i)()) || void 0 === If ? void 0 : If.renderFrame.projectWorldPosToScreenPos(ff)) && void 0 !== tf ? tf : {
          x: 0,
          y: 0
        }
      }
    };
    let gf = !1;

    function pf() {
      gf || (gf = !0, (0, Bf.g)(Tf.Ic.ProgressBarUpdate, (ff => {
        const tf = (0, Mf.h)(ff);
        (0, Mf.c)(tf) && Df.f.Os("progressBarUpdate", tf, !0)
      })), (0, Bf.g)(Zf.x, (ff => {
        const tf = (0, Mf.f)(Zf.x, ff);
        tf && Df.f.Os("middleScreenBarInitiate", {
          duration: tf.XL,
          oL: tf.oL,
          horizBarRemOffset: tf.CL
        }, !0)
      })), (0, Bf.g)(Tf.Ic.RemoveMiddleScreenBar, (() => {
        Df.f.Os("middleScreenBarRemove")
      })), (0, Bf.g)(Zf.$, (ff => {
        const tf = (0, Mf.f)(Zf.$, ff);
        if (tf) {
          var If;
          const ff = tf.dt ? null === (If = (0, nf.i)()) || void 0 === If ? void 0 : If.renderFrame.projectDirectionToScreenPos(tf.dt) : void 0;
          Df.f.Os("sendHitmarker", {
            Et: tf.Et,
            screenPos: ff
          }, !0)
        }
      })), (0, Bf.g)(Zf.fb, (ff => {
        const tf = (0, Mf.f)(Zf.fb, ff);
        if (tf) {
          const {
            id: ff,
            position: If,
            style: bf,
            GI: ef,
            xI: Lf
          } = tf;
          Df.f.Os("setDirectionArrow", {
            id: ff,
            position: If,
            style: bf,
            text: Wf(ef),
            xI: Lf
          }, !0)
        }
      })), (0, Bf.g)(Zf.f, (ff => {
        const tf = (0, Mf.f)(Zf.f, ff);
        tf && Df.f.Os("clearDirectionArrow", {
          id: tf.id
        }, !0)
      })), (0, Bf.g)(Zf.n, (ff => {
        const tf = (0, Mf.f)(Zf.n, ff);
        tf && Df.f.Os("flyingMiddleMessage", {
          content: Wf(tf.Zt),
          Wt: tf.Wt,
          gt: tf.gt
        }, !0)
      })), (0, Bf.g)(Tf.Ic.WorldVariation, (ff => {
        const tf = (0, Mf.h)(ff);
        if ("string" === typeof tf) {
          const ff = tf === vf.g ? null : {
            message: `Currently loaded as variation: ${tf}`,
            type: "Warning"
          };
          Df.f.Os("showPermanentBottomMessage", ff, !0)
        }
      })), (0, Bf.g)(Zf.L, (ff => {
        const tf = (0, Mf.f)(Zf.L, ff);
        tf && function(ff, tf) {
          const {
            type: If,
            params: bf
          } = function(ff) {
            const tf = ff.type;
            return {
              type: tf,
              params: ff[tf]
            }
          }(tf), ef = {
            ...bf
          };
          for (const Lf of Nf) ef[Lf] && (ef[Lf] = Wf(ef[Lf]));
          Gf.d.queueQTE(ff, If, ef).getResult().then((tf => {
            var If;
            "boolean" === typeof tf && (null === (If = (0, nf.i)()) || void 0 === If || If.send(xf.d.QteResponse, {
              qteId: ff,
              qteResponse: tf
            }))
          }))
        }(tf.id, tf.ue)
      })), (0, Bf.g)(Zf.T, (ff => {
        const tf = (0, Mf.f)(Zf.T, ff);
        "number" === typeof tf && Gf.d.cancelQTE(tf)
      })), (0, Bf.d)((() => {
        Gf.d.reset()
      })), (0, Bf.f)((() => {
        Gf.d.reset()
      })), (0, Bf.g)(Tf.Ic.EditItemCraftingRecipes, (ff => {
        const tf = (0, Mf.h)(ff);
        (0, Mf.c)(tf) && Df.f.Os("craftingRecipesEdited", {
          itemName: tf.craftingRecipeItemName,
          recipesForItem: tf.recipesForItem
        })
      })), (0, Bf.g)(Zf.R, (ff => {
        const tf = (0, Mf.f)(Zf.R, ff);
        tf && Df.f.Os("craftingRecipesEdited", {
          itemName: tf.wL,
          recipesForItem: []
        })
      })))
    }
    var Ff = If(22);
    const Hf = [{
      allowed: !1,
      movesFly: !1
    }, {
      allowed: !1,
      movesFly: !0
    }, {
      allowed: !0,
      movesFly: !1
    }, {
      allowed: !0,
      movesFly: !0
    }];

    function ft(ff) {
      return Vf.y.playerFlags(ff.api.apiView, 0)
    }
    const tt = {
        freeCamera: (0, Kf.b)((ff => () => {
          const tf = ff.isSessionLive && 0 !== (ft(ff) & Vf.fe.FreeCamMoves),
            If = ff.freeCameraAllowed() && null === Ff.c.get("scriptedCameraFacing");
          return Hf[(If ? 2 : 0) + (tf ? 1 : 0)]
        }), Hf[0], (ff => (0, Lf.q)(ff)))
      },
      It = {
        setFreeCameraMovesFly: ff => {
          var tf;
          null === (tf = (0, nf.i)()) || void 0 === tf || tf.setFreeCameraMovesFly(ff)
        }
      },
      bt = {
        freeCameraPos: () => {
          const ff = (0, nf.i)();
          return null !== ff && void 0 !== ff && ff.isSessionLive && ff.renderFrame.hasView && 0 !== (ft(ff) & Vf.fe.FreeCam) ? ff.renderFrame.cameraPosition : null
        }
      };
    var et = If(2387);
    let Lt = !1,
      nt = !1;

    function Et() {
      const ff = (0, nf.i)();
      if (null === ff || void 0 === ff || !ff.isSessionLive) return void(Lt = !1);
      const tf = 0 !== (Vf.y.playerFlags(ff.api.apiView, 0) & Vf.fe.FreeCam);
      tf !== Lt && (Lt = tf, function(ff) {
        var tf, If;
        const bf = (0, et.o)(null !== (tf = null === (If = et.v.toggleFreeCam) || void 0 === If ? void 0 : If[0]) && void 0 !== tf ? tf : null);
        Df.f.Os("showBottomMessage", {
          message: `Free Camera ${ff?"Enabled":"Disabled"}${bf?` - Press ${bf} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(tf))
    }
    var dt = If(452),
      ct = If(41059);
    var st = If(42229),
      Dt = If(42237),
      zt = If(41932);
    const ut = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Xt = "off";

    function ot(ff) {
      var tf;
      return null === ff ? null : {
        label: null !== (tf = (0, Dt.b)(ff, "interactionPrompt")) && void 0 !== tf ? tf : null
      }
    }
    const Ct = new Map([
      [Vf.Kc.Open, {
        label: rf.open
      }],
      [Vf.Kc.Close, {
        label: rf.close
      }],
      [Vf.Kc.Milk, {
        label: rf.milk
      }],
      [Vf.Kc.Shear, {
        label: rf.shear
      }],
      [Vf.Kc.Tame, {
        label: rf.tame
      }],
      [Vf.Kc.Feed, {
        label: rf.feed
      }],
      [Vf.Kc.Ride, {
        label: rf.ride
      }]
    ]);
    class wt {
      constructor() {
        this.target = ut, this.Rc = Vf.vd, this.optionName = null, this.pickaxe = new Uf
      }
      read(ff) {
        var tf;
        const If = Vf.y.targetBlockId(ff.api.apiView, 0);
        If !== this.Rc && (this.Rc = If, this.optionName = If === Vf.vd ? null : `${ff.tables.getMetaInfo(If).rootName}CrosshairText`);
        const bf = null === this.optionName ? null : null !== (tf = ff.tables.getClientOption(this.optionName)) && void 0 !== tf ? tf : null;
        this.pickaxe.update(function(ff, tf) {
          var If, bf, ef;
          if (0 === (Vf.y.playerFlags(ff.api.apiView, 0) & Vf.fe.Breaking) || tf === Vf.vd || 0 === tf) return null;
          const {
            tables: Lf
          } = ff;
          if (!0 === Lf.getClientOption("creative")) return null;
          const nf = Lf.nameOfId(tf),
            Ef = null === (If = ff.items.held()) || void 0 === If ? void 0 : If.name,
            af = null !== (bf = Lf.getItemStat(nf, "harvestLevel")) && void 0 !== bf ? bf : 0;
          return (0, dt.Gc)({
            blockHarvestType: Lf.getDefaultItemStat(nf, "harvestType"),
            blockHarvestLevel: Lf.getDefaultItemStat(nf, "harvestLevel"),
            harvestLevel: af,
            heldToolType: void 0 === Ef ? void 0 : Lf.getDefaultItemStat(Ef, "harvests"),
            heldToolLevel: void 0 === Ef ? void 0 : Lf.getDefaultItemStat(Ef, "level")
          }) && null !== (ef = ct.n[af]) && void 0 !== ef ? ef : null
        }(ff, If)), ff.watchPromptPick(Xt);
        const ef = "touch" === Xt ? function(ff) {
          var tf;
          const If = ff.interactLabel;
          return If === Vf.Kc.Entity ? ot(ff.promptEntity) : If === Vf.Kc.TameWith ? {
            label: (bf = ff.tables.nameOfId(ff.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: bf
            }])
          } : null !== (tf = Ct.get(If)) && void 0 !== tf ? tf : null;
          var bf
        }(ff) : ot(ff.promptEntity);
        return this.target = (0, zf.l)(this.target, {
          interactPrompt: ef,
          blockText: bf,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let Ut = null;
    const Jt = {
        current: () => {
          var ff, tf;
          return null !== (ff = null === (tf = Ut) || void 0 === tf ? void 0 : tf.target) && void 0 !== ff ? ff : ut
        },
        watch: ff => {
          const tf = new wt;
          Ut = tf;
          const If = (0, Kf.g)((If => {
            let bf = tf.read(If);
            ff(bf);
            const ef = (0, Lf.t)((() => {
              const ef = tf.read(If);
              ef !== bf && (bf = ef, ff(ef))
            }));
            return () => {
              ef(), If.watchPromptPick("off")
            }
          }));
          return () => {
            If(), Ut === tf && (Ut = null)
          }
        }
      },
      rt = new st.f(st.c);
    const Tt = {
        health: uf,
        aura: Cf,
        hotbar: zt.e.states.hotbar,
        heldItemAim: zt.e.states.heldItemAim,
        crouching: (0, Kf.b)((ff => function(ff) {
          const tf = () => 0 !== (Vf.y.playerFlags(ff.apiView, 0) & Vf.fe.Crouching);
          return {
            current: tf,
            watch(ff) {
              let If = tf();
              return (0, Lf.q)((() => {
                const bf = tf();
                bf !== If && (If = bf, ff(bf))
              }))
            }
          }
        }(ff.api).current), !1, (ff => (0, Lf.q)(ff))),
        flight: (0, Kf.b)((ff => () => function(ff) {
          const tf = Vf.y.playerFlags(ff.apiView, 0);
          return of(0 !== (tf & Vf.fe.CanFly), 0 !== (tf & Vf.fe.Flying))
        }(ff.api)), of(!1, !1), (ff => (0, Lf.q)(ff))),
        gliderBoostFuel: (0, Kf.b)((ff => () => Vf.y.gliderBoostFuel(ff.api.apiView, 0)), 0, (ff => (0, Lf.q)(ff))),
        crosshairTarget: Jt
      },
      Ot = {
        hotbarSlotRequested: zt.e.events.hotbarSlotRequested,
        hotbarScrolled: zt.e.events.hotbarScrolled,
        numberKeyPressed: zt.e.events.numberKeyPressed,
        shotDamageToShow: (kt = ff => !0 === (0, Dt.b)(ff, "showDamageAmounts"), {
          watch: ff => (0, Df.g)("shotPlayer", (tf => {
            let {
              playerId: If,
              damage: bf,
              wasCrit: ef,
              UD: Lf
            } = tf;
            kt(If) && ff({
              damage: bf,
              wasCrit: ef,
              UD: Lf
            })
          }))
        })
      };
    var kt;
    const Kt = {
        selectHotbarSlot: zt.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ff => {
          Xt = ff
        }
      },
      lt = {
        momentumFrac: function() {
          var ff, tf, If;
          const bf = (0, nf.i)(),
            ef = null === bf || void 0 === bf || null === (ff = bf.items.held()) || void 0 === ff || null === (tf = ff.attributes) || void 0 === tf || null === (If = tf.customAttributes) || void 0 === If ? void 0 : If.enchantments;
          if (null === bf || null === ef || void 0 === ef || !ef.Momentum) return rt.reset(), 0;
          const Lf = bf.api.apiView,
            Ef = 0 !== (Vf.y.playerFlags(Lf, 0) & Vf.fe.Breaking);
          return rt.read(performance.now(), Ef, Vf.y.momentumFrac(Lf, 0))
        }
      };
    var Bt = If(41875);
    const Qt = {
      lobbyManage(ff) {
        var tf;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.send(xf.d.LobbyManage, ff)
      }
    };
    var Yt = If(755),
      At = If(40284),
      St = If(11307),
      Vt = If(1975),
      jt = If(3924),
      Rt = If(6968);
    let Pt = !1;

    function yt(ff) {
      Pt = ff
    }

    function mt() {
      "inGame" !== Ff.c.get("gameState") || (0, Vt.n)() || Df.f.Os("ctrlCrouchWithoutFullscreen")
    }
    let ht = !1;
    const vt = {
        OpenEmoteWheel: () => {
          yt(!0), ht = !0, queueMicrotask((() => {
            ht && (ht = !1, Df.f.Os("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          Df.f.Os("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, At.b)() || Df.f.Os("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, At.b)() || Df.f.Os("XKeyPressed")
        },
        CtrlCrouch: mt,
        "primary-fire": () => {
          Df.f.Os("mouseState", {
            mn: Yt.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          Df.f.Os("mouseState", {
            mn: Yt.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          Df.f.Os("mouseState", {
            mn: Yt.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      Nt = {
        OpenEmoteWheel: () => {
          yt(!1), ht ? (ht = !1, (0, St.b)() || Df.f.Os("requestEmoteWheelHoldOpen")) : Df.f.Os("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: mt,
        "primary-fire": () => {
          Df.f.Os("mouseState", {
            mn: Yt.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          Df.f.Os("mouseState", {
            mn: Yt.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          Df.f.Os("mouseState", {
            mn: Yt.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let Gt = !1;

    function Zt() {
      Gt || (Gt = !0, (0, Rt.e)((ff => {
        if ((0, ef.e)()) return;
        const tf = (0, Rt.c)(ff) ? "primary-fire" : ff.action;
        var If;
        if (ff.down) {
          if (0 === (ff.flags & jt.d.Synthetic)) {
            var bf;
            null === (bf = vt[tf]) || void 0 === bf || bf.call(vt)
          }
        } else null === (If = Nt[tf]) || void 0 === If || If.call(Nt)
      })))
    }
    var xt = If(440),
      it = If(99),
      Mt = If(3990),
      Wt = If(36),
      qt = If(42054),
      gt = If(1628),
      pt = If(3947);
    let Ft = !1;
    const Ht = {
      sendCodeCollab(ff) {
        var tf;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.send(xf.d.CodeCollab, (0, xf.u)(ff), (0, pt.f)(ff))
      }
    };
    var fI = If(41971),
      tI = If(11214);
    let II = null,
      bI = !1,
      eI = null;

    function LI() {
      return "inGame" === Ff.c.get("gameState") && !(0, At.b)()
    }
    const nI = {
        OpenInventory: ff => {
          (0, Vt.N)(ff, "inventory", (0, Bt.n)())
        },
        OpenShop: ff => {
          II && LI() && (0, Vt.L)(ff, xt.r.SHOP, !II.shopIsEmpty(df.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ff => {
          var tf, If;
          LI() && (0, Vt.P)(ff, (0, fI.c)({
            lobbyLeaderboardInfo: df.d.get("lobbyLeaderboardInfo"),
            lobbyManage: df.d.get("lobbyManage")
          }), null !== (tf = null === (If = II) || void 0 === If ? void 0 : If.getClientGameLeaderboardKey()) && void 0 !== tf ? tf : null)
        },
        OpenTasksAndLeaderboard: ff => {
          var tf;
          const If = null === (tf = II) || void 0 === tf ? void 0 : tf.getClientGameMapKey();
          If ? (0, Vt.S)(ff, !0, If) : (0, Vt.N)(ff, "retentionFeatures", !(!df.d.get("_tasks") && !df.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: Mt.h,
        OpenCodeEditor: ff => {
          LI() && function(ff) {
            const tf = (0, nf.i)(),
              If = null !== tf && void 0 !== tf && tf.isSessionLive ? tf.api : null,
              bf = If ? If.PU(If.localId) : null;
            (0, Vt.S)(ff, null !== bf && (0, pt.b)((0, gt.c)()), (() => {
              (0, pt.g)(bf, "key")
            }))
          }(ff)
        },
        HideUi: () => {
          Df.f.Os("showUi", !1)
        }
      },
      EI = {
        HideUi: () => {
          Df.f.Os("showUi", !0)
        }
      };

    function aI() {
      bI || (bI = !0, If.e(196).then((() => If(63930))).then((ff => {
        II = ff
      }), (ff => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ff)
      })), (0, qt.w)((ff => {
        ff || !(0, qt.g)() || (0, it.isMobile)() || !Wt.l.getItem("disableFullscreen") || (0, Vt.l)() || Ff.c.set({
          openEverythingMenuName: xt.r.SETTINGS
        })
      })), (0, Rt.e)((ff => {
        let {
          action: tf,
          down: If,
          press: bf
        } = ff;
        var Lf, nf;
        (0, ef.e)() || (If ? null === (Lf = nI[tf]) || void 0 === Lf || Lf.call(nI, function(ff) {
          var tf;
          if (0 === ff || (null === (tf = eI) || void 0 === tf ? void 0 : tf.press) !== ff) {
            const tf = {
              press: ff,
              event: (0, tI.d)("inputAction")
            };
            eI = tf, queueMicrotask((() => {
              eI === tf && (eI = null)
            }))
          }
          return eI.event
        }(bf)) : null === (nf = EI[tf]) || void 0 === nf || nf.call(EI))
      })))
    }

    function dI(ff) {
      let {
        taskId: tf,
        progress: If
      } = ff;
      const bf = df.d.get("_tasks");
      null !== bf && void 0 !== bf && bf[tf] && df.d.apply({
        _tasks: {
          ...bf,
          [tf]: {
            ...bf[tf],
            progress: If
          }
        }
      })
    }
    Df.f.subscribe("clientTaskProgress", (ff => {
      dI(ff)
    }));
    var cI = If(429),
      sI = If(111),
      DI = If(1622),
      zI = If(1845),
      uI = If(40265);
    var XI = If(1641),
      oI = If(1440);
    const CI = new Map;

    function wI() {
      Df.f.Os("clearUiRequests");
      for (const ff of CI.values()) ff.tearDownNotification();
      CI.clear()
    }
    const UI = {
      completeTask(ff) {
        var tf;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.send(xf.d.CompleteTask, (0, xf.w)(ff))
      },
      setServerCookie(ff) {
        var tf;
        let {
          key: If,
          value: bf
        } = ff;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.send(xf.d.GeneralCookieSet, (0, xf.B)({
          rs: If,
          Ts: bf
        }))
      },
      achievementRequest(ff) {
        var tf;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.send(xf.d.AchievementRequest, (0, xf.h)(JSON.stringify(ff)))
      },
      answerUiRequest(ff) {
        var tf;
        let {
          id: If,
          Us: bf
        } = ff;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.send(xf.d.UiRequestResp, (0, xf.ab)({
          wc: If,
          Uc: bf,
          Jc: 5
        }))
      },
      chooseRewardedAd(ff) {
        var tf;
        let {
          id: If,
          Us: bf
        } = ff;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.send(xf.d.UiRequestResponded, (0, xf.Z)({
          id: If,
          Us: bf
        }))
      },
      requestLeaderboard(ff) {
        var tf;
        let {
          category: If,
          timeframe: bf,
          seeTop: ef
        } = ff;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.send(xf.d.LeaderboardRequest, {
          category: If,
          timeframe: bf,
          seeTop: ef
        })
      }
    };
    let JI = !1;

    function rI() {
      JI || (JI = !0, (0, Bf.g)(Zf.k, (ff => {
        const tf = (0, Mf.f)(Zf.k, ff);
        "string" === typeof tf && Promise.resolve().then((() => If(4811))).then((ff => {
          let {
            onCosmeticPackGranted: If
          } = ff;
          If(tf)
        }))
      })), (0, Bf.g)(Zf.bb, (ff => {
        const tf = (0, Mf.f)(Zf.bb, ff);
        "number" === typeof tf && Df.f.Os("serverUpdating", Date.now() + tf, !0)
      })), (0, Bf.g)(Zf.H, (ff => {
        const tf = (0, Mf.f)(Zf.H, ff);
        if ((0, Mf.c)(tf)) {
          const {
            de: ff,
            ce: If
          } = tf;
          ! function(ff) {
            let {
              de: tf,
              ce: If
            } = ff;
            const bf = null !== tf && void 0 !== tf ? tf : (0, gt.c)().gameNameWithVariation;
            (0, cI.v)(bf) && ((0, uI.h)(), (0, DI.bb)((() => {
              console.log("Received matchmaking order from game server to game", tf), (0, Ff.j)("inGameReplay"), (0, zI.navigatePreserveSearch)((0, sI.b)(bf, null !== If && void 0 !== If ? If : void 0))
            }), "video_start"))
          }({
            de: "string" === typeof ff ? ff : null,
            ce: "string" === typeof If ? If : null
          })
        }
      })), (0, Bf.g)(Tf.Ic.NewUiRequest, (ff => {
        const tf = (0, Mf.h)(ff);
        (0, Mf.c)(tf) && "number" === typeof tf.id && (0, Mf.c)(tf.clientParameters) && function(ff, tf) {
          Df.f.Os("newUiRequest", {
            id: ff,
            clientParameters: tf
          }, !0)
        }(tf.id, tf.clientParameters)
      })), (0, Bf.g)(Zf.V, (ff => {
        const tf = (0, Mf.f)(Zf.V, ff);
        "number" === typeof tf && function(ff) {
          Df.f.Os("removeUiRequest", ff, !0);
          const tf = CI.get(ff);
          tf && (tf.tearDownNotification(), CI.delete(ff))
        }(tf)
      })), (0, Bf.f)(wI), (0, Bf.g)(Tf.Ic.UiRequestPopup, (ff => {
        const tf = (0, Mf.h)(ff);
        if ((0, Mf.c)(tf) && "number" === typeof tf.id && ("string" === typeof tf.text || (0, Mf.c)(tf.text) && "string" === typeof tf.text.translationKey)) {
          const ff = tf.id;
          ! function(ff, tf, If, ef) {
            const Lf = "string" === typeof tf ? {
                translationKey: tf
              } : tf,
              nf = XI.NotificationProvider.showPromptPopup({
                title: Lf.translationKey,
                textOpts: {
                  title: (0, oI.g)(Lf.params, bf.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                destructive: If,
                unlockPointerKey: "uiRequestPopup"
              });
            CI.set(ff, nf), nf.getResult().then((tf => {
              CI.delete(ff), "notificationTornDown" !== tf && ef(tf)
            }))
          }(ff, tf.text, !0 === tf.destructive, (tf => {
            UI.answerUiRequest({
              id: ff,
              Us: tf
            })
          }))
        }
      })), (0, Bf.g)(Tf.Ic.TopRightHelper, (ff => {
        const tf = (0, Mf.h)(ff);
        void 0 !== tf && Df.f.Os("TopRightHelper", tf, !0)
      })), (0, Bf.g)(Tf.Ic.TaskProgress, (ff => {
        const tf = (0, Mf.h)(ff);
        (0, Mf.c)(tf) && "string" === typeof tf.taskId && "number" === typeof tf.progress && dI({
          taskId: tf.taskId,
          progress: tf.progress
        })
      })))
    }
    const TI = Sf.d.sz / 2,
      OI = [TI, -TI, -TI, -TI, TI, TI, -TI, TI],
      kI = [0, 0, 0];

    function KI(ff, tf, If) {
      for (let bf = 0; bf < ff.length; bf += 2)
        if (ff[bf] === tf && ff[bf + 1] === If) return !0;
      return !1
    }
    const lI = {
      blocksStandingOn: function() {
        const ff = (0, nf.i)();
        if (null === ff) return [];
        const {
          api: tf,
          chunks: If,
          tables: bf
        } = ff;
        if (!tf.readPosition(tf.localId, kI)) return [];
        const [ef, Lf, Ef] = kI, af = Math.ceil(Lf) - 1, df = [], sf = [];
        for (let nf = 0; nf < OI.length; nf += 2) {
          const ff = ef + OI[nf],
            tf = Ef + OI[nf + 1];
          if (Number.isInteger(ff) || Number.isInteger(tf)) continue;
          const Lf = Math.floor(ff),
            Df = Math.floor(tf);
          if (KI(sf, Lf, Df)) continue;
          const zf = If.Rc(Lf, af, Df);
          bf.isSolidBlockId(zf) && (sf.push(Lf, Df), df.push(bf.nameOfId(zf)))
        }
        return df
      },
      dropAhead: function() {
        const ff = (0, nf.i)();
        return null !== ff && 0 !== (Vf.y.playerFlags(ff.api.apiView, 0) & Vf.fe.DropAhead)
      }
    };
    var BI = If(40771),
      QI = If(42026),
      YI = If(37548),
      AI = If(41945);
    const SI = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      VI = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function jI() {
      const ff = new Set;
      return {
        add: tf => (ff.add(tf), () => {
          ff.delete(tf)
        }),
        fire() {
          for (const tf of ff) tf()
        }
      }
    }
    const RI = Object.freeze([]);

    function PI(ff, tf) {
      let If, {
        rereads: bf,
        followLocalId: ef
      } = tf;
      const nf = () => (If = (0, zf.l)(If, ff()), If);
      return {
        current: nf,
        watch(ff) {
          const tf = (0, lf.b)((tf => {
            bf(tf) && ff(nf())
          }));
          if (!ef) return tf;
          let If = (0, Kf.e)();
          const Ef = (0, Lf.t)((() => {
            const tf = (0, Kf.e)();
            tf !== If && (If = tf, ff(nf()))
          }));
          return () => {
            tf(), Ef()
          }
        }
      }
    }
    const yI = {
        players: PI((function() {
          const ff = lf.e.ids(),
            tf = {};
          for (const Lf of ff) {
            var If, bf, ef;
            tf[Lf] = {
              name: null !== (If = lf.e.getName(Lf)) && void 0 !== If ? If : null,
              ranks: null !== (bf = lf.e.getSetting(Lf, "ranks")) && void 0 !== bf ? bf : RI,
              cosmetics: null !== (ef = (0, lf.g)(Lf)) && void 0 !== ef ? ef : null
            }
          }
          return {
            ids: ff,
            byId: tf,
            localId: (0, Kf.e)()
          }
        }), {
          rereads: ff => "roster" !== ff.kind || ff.members || ff.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: PI((function() {
          const ff = {};
          for (const ef of lf.e.ids()) {
            var tf, If, bf;
            ff[ef] = {
              colour: null !== (tf = lf.e.getSetting(ef, "colorInLobbyLeaderboard")) && void 0 !== tf ? tf : null,
              values: null !== (If = lf.e.getSetting(ef, "lobbyLeaderboardValues")) && void 0 !== If ? If : null,
              tags: null !== (bf = lf.e.getSetting(ef, "lobbyLeaderboardTags")) && void 0 !== bf ? bf : null
            }
          }
          return ff
        }), {
          rereads: function(ff) {
            if ("roster" !== ff.kind) return "reset" === ff.kind;
            const {
              members: tf,
              settings: If
            } = ff;
            return tf || If.has("colorInLobbyLeaderboard") || If.has("lobbyLeaderboardValues") || If.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      mI = {
        cosmeticsUpdated: {
          watch: ff => (0, lf.b)((tf => {
            if ("cosmetics" !== tf.kind) return;
            const If = (0, Kf.e)();
            ff(tf.updates.map((ff => {
              let {
                UL: tf,
                JL: bf,
                rL: ef
              } = ff;
              return {
                local: tf === If,
                JL: bf,
                rL: ef
              }
            })))
          }))
        }
      };
    var hI = If(5273),
      vI = If(2142),
      NI = If(1198),
      GI = If(42106);
    let ZI = !1,
      xI = null;
    var iI = If(37428);
    const MI = {
      setShopOpen(ff) {
        var tf;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.send(xf.d.ShopMenuChanged, (0, xf.U)(ff))
      },
      buyShopItem(ff) {
        var tf;
        let {
          categoryKey: If,
          itemKey: bf,
          userInput: ef
        } = ff;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.send(xf.d.ItemBought, {
          categoryKey: If,
          itemKey: bf,
          shopVersion: df.d.get("_shopVersion"),
          userInput: ef
        })
      },
      saveBedwarsQuickBuy(ff) {
        var tf;
        let {
          pins: If
        } = ff;
        null === (tf = (0, nf.i)()) || void 0 === tf || tf.clientApi.sendMessageToServer(iI.e, {
          bedwarsQuickBuyPins: If
        })
      }
    };
    let WI = !1;
    var qI = If(6974);
    const gI = jt.x.LookFrozen | jt.x.ClicksSuppressed;

    function pI(ff, tf) {
      var If;
      null !== (If = (0, nf.i)()) && void 0 !== If && If.send(ff, tf) || console.warn(`[bloxd-wasm-client] message ${ff} not sent: no live game or the core's command ring is full`)
    }(0, Bf.g)(Zf.jb, (ff => {
      const tf = (0, Mf.f)(Zf.jb, ff);
      void 0 !== tf && Df.f.Os("setDiscordReportKey", tf)
    }));
    const FI = {
      ignorePlayer(ff) {
        pI(xf.d.IgnoreUser, (0, xf.E)({
          Kc: ff
        }))
      },
      reportPlayer(ff) {
        let {
          playerId: tf,
          chatMsgId: If,
          contextChatMsgIds: bf,
          policy: ef,
          details: Lf
        } = ff;
        pI(xf.d.UserReport, (0, xf.mb)({
          Xc: tf,
          oc: If,
          policy: ef,
          Sa: Lf,
          Cc: bf
        }))
      },
      reportWorldCodeChat(ff) {
        let {
          chatMsgId: tf,
          policy: If,
          details: bf
        } = ff;
        pI(xf.d.UserReport, (0, xf.mb)({
          Xc: "",
          oc: tf,
          policy: If,
          Sa: bf,
          Cc: []
        }))
      },
      requestDiscordReportKey(ff) {
        pI(xf.d.ReqDiscordReportKey, (0, xf.P)(ff))
      },
      reportLobbyOrGame(ff) {
        let {
          target: tf,
          policy: If,
          details: bf
        } = ff;
        "customGame" === tf ? pI(xf.d.CustomGameReport, (0, xf.z)({
          policy: If,
          Sa: bf
        })) : pI(xf.d.LobbyReport, (0, xf.G)({
          policy: If,
          Sa: bf
        }))
      },
      updateMyCosmetic(ff) {
        pI(xf.d.UpdateMyCosmetic, (0, xf.ib)(ff))
      },
      holdEmoteWheel(ff) {
        !ff || Pt ? (0, qI.h)(gI, ff ? gI : 0) : Df.f.Os("requestEmoteWheelHoldRelease")
      }
    };
    var HI = If(42240),
      fb = If(11847);
    const tb = [0, 0, 0],
      Ib = [0, 0, 0],
      bb = [0, 0, 0],
      eb = {
        blockAtViewPoint(ff) {
          let {
            x: tf,
            y: If
          } = ff;
          const bf = (0, nf.i)();
          if (null === bf || void 0 === bf || !bf.renderFrame.hasView) return null;
          const {
            renderFrame: ef,
            clientApi: Lf,
            api: Ef
          } = bf;
          let af = 0;
          return function(ff, tf, If, bf, ef, Lf) {
            const nf = [Math.floor(tf[0]), Math.floor(tf[1]), Math.floor(tf[2])],
              Ef = [0, 0, 0],
              af = [1 / 0, 1 / 0, 1 / 0],
              df = [1 / 0, 1 / 0, 1 / 0];
            for (let zf = 0; zf < 3; zf++) Ef[zf] = Math.sign(If[zf]), 0 !== Ef[zf] && (df[zf] = Math.abs(1 / If[zf]), af[zf] = (nf[zf] + (Ef[zf] > 0 ? 1 : 0) - tf[zf]) / If[zf]);
            let sf = 0,
              Df = Math.abs(If[0]) > Math.abs(If[1]) ? 0 : 1;
            for (Math.abs(If[2]) > Math.abs(If[Df]) && (Df = 2); sf <= bf;) {
              if (ff(nf[0], nf[1], nf[2])) return ef[0] = nf[0], ef[1] = nf[1], ef[2] = nf[2], Lf[0] = 0, Lf[1] = 0, Lf[2] = 0, Lf[Df] = -Ef[Df], !0;
              Df = af[0] < af[1] ? 0 : 1, af[2] < af[Df] && (Df = 2), sf = af[Df], nf[Df] += Ef[Df], af[Df] += df[Df]
            }
            return !1
          }(((ff, tf, If) => (af = Lf.getBlockId(ff, tf, If), 0 !== af)), ef.cameraPosition, function(ff, tf, If, bf) {
            const ef = 2 * tf - 1,
              Lf = 1 - 2 * If,
              nf = ff(0) - ef * ff(3),
              Ef = ff(4) - ef * ff(7),
              af = ff(8) - ef * ff(11),
              df = ff(1) - Lf * ff(3),
              sf = ff(5) - Lf * ff(7),
              Df = ff(9) - Lf * ff(11);
            bf[0] = Ef * Df - af * sf, bf[1] = af * df - nf * Df, bf[2] = nf * sf - Ef * df;
            const zf = bf[0] * ff(3) + bf[1] * ff(7) + bf[2] * ff(11) < 0 ? -1 : 1,
              uf = Math.hypot(bf[0], bf[1], bf[2]) * zf;
            return bf[0] /= uf, bf[1] /= uf, bf[2] /= uf, bf
          }((ff => Vf.y.viewProj(Ef.apiView, 0, ff)), tf, If, tb), 128, Ib, bb) ? {
            pos: [Ib[0], Ib[1], Ib[2]],
            normal: [bb[0], bb[1], bb[2]],
            name: (0, fb.f)(af)
          } : null
        }
      },
      Lb = {
        setBlockHighlight(ff) {
          var tf;
          null === (tf = (0, nf.i)()) || void 0 === tf || tf.setBlockHighlight(ff)
        }
      };
    var nb = If(2426),
      Eb = If(42249),
      ab = If(42091),
      db = If(42253),
      cb = If(2545),
      sb = If(912);
    const Db = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      zb = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Db.fallbackRem,
        asked: new Set
      },
      ub = 2e3,
      Xb = 4;
    let ob = [],
      Cb = !1,
      wb = !1,
      Ub = !1;
    const Jb = new Set,
      rb = [];
    let Tb = 0,
      Ob = null;

    function kb() {
      return Cb && (0, Eb.d)()
    }

    function Kb() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bf.gameBridge.latest("inventory");
      if (Ub && !wb) {
        for (const If of ff.player) {
          var tf;
          if (null !== If) lb(null !== (tf = If.icon) && void 0 !== tf ? tf : If.name, Db)
        }
        for (const ff of [...Vf.O, ...ob]) lb(ff, zb);
        Qb()
      }
    }

    function lb(ff, tf) {
      tf.asked.has(ff) || Jb.has(ff) || ("model" === bf.gameBridge.lookup("itemIcon", ff).kind ? (tf.asked.add(ff), rb.push({
        name: ff,
        slot: tf
      })) : Jb.add(ff))
    }

    function Bb(ff) {
      ob = ff, Kb()
    }

    function Qb() {
      !Ub || wb || null !== Ob || 0 === rb.length || Tb >= Xb || (Ob = (0, sb.e)((() => {
        Ob = null;
        const ff = rb.shift();
        void 0 !== ff && Ub && (Tb++, async function(ff, tf) {
          var If, ef;
          if (await (0, Eb.i)(), !Ub) return void tf.asked.delete(ff);
          if (!(0, Eb.d)()) return void(wb = !0);
          const Lf = window.devicePixelRatio,
            nf = null !== (If = null === (ef = document.querySelector(tf.icon)) || void 0 === ef ? void 0 : ef.getBoundingClientRect().width) && void 0 !== If ? If : 0,
            Ef = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            af = Math.round((nf > 0 ? nf : tf.fallbackRem * Ef) * Lf);
          try {
            await bf.gameBridge.query("blockIcon", {
              name: ff,
              size: af,
              lineWidth: (0, cb.e)(Lf)
            }) || tf.asked.delete(ff)
          } catch {
            tf.asked.delete(ff)
          }
        }(ff.name, ff.slot).finally((() => {
          Tb--, Qb()
        })), Qb())
      }), {
        timeoutMs: ub
      }))
    }
    var Yb = If(39732),
      Ab = If(42257),
      Sb = If(42263),
      Vb = If(5567),
      jb = If(5573);
    let Rb = null,
      Pb = null;

    function yb(ff) {
      const tf = ff.startsWith(jb.o),
        [If, bf = If, ef = If] = (tf ? ff.slice(jb.o.length) : ff).split(jb.k);
      return {
        top: If,
        left: bf,
        right: ef,
        half: tf
      }
    }

    function mb(ff) {
      const tf = null === Rb ? void 0 : (0, Vb.e)(ff),
        If = void 0 === tf ? 0 : Rb.codes[tf];
      return 0 === If ? void 0 : Rb.pool[If - 1]
    }
    var hb = If(5561);
    let vb = null,
      Nb = null;
    let Gb = null,
      Zb = null;

    function xb(ff) {
      var tf, If;
      return null !== (tf = null === (If = Zb) || void 0 === If ? void 0 : If.drawnBlockModelIconUrl(ff)) && void 0 !== tf ? tf : null
    }
    var ib = If(39699),
      Mb = If(39725);
    const Wb = "item:";
    let qb = null,
      gb = null,
      pb = null,
      Fb = null,
      Hb = !1,
      fe = !1;

    function te() {
      return fe || (fe = !0, (Gb ??= If.e(4).then((() => If(63955))).then((ff => (Zb = ff, !0)), (ff => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", ff), !1))), Gb).then((ff => {
        ff && (0, nb.c)()
      }))), pb ??= Promise.all([(0, hb.e)(), (Pb ??= If.e(1).then((() => If(63951))).then((ff => {
        let {
          BLOCK_FACE_RUNS: tf,
          BLOCK_FACES: If,
          MAX_FACE_ITEM_ID: bf
        } = ff;
        Rb = {
          codes: (0, jb.G)(tf, bf + 1),
          pool: If.split(jb.x).map(yb)
        }
      }), (ff => {
        throw Pb = null, ff
      })), Pb), (0, Mb.f)(), If.e(253).then((() => If(37411)))]).then((ff => {
        let [, , tf, If] = ff;
        tf.followBundledTextures(), qb = tf, gb = If, (0, nb.c)()
      }), (ff => {
        pb = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ff)
      })), pb
    }

    function Ie(ff) {
      var tf, If;
      return null !== (tf = null === (If = (0, ib.g)()) || void 0 === If ? void 0 : If.textureUrl(ff)) && void 0 !== tf ? tf : qb.itemSpriteUrl(ff)
    }

    function be(ff) {
      var tf, If;
      return null !== (tf = null === (If = (0, ib.g)()) || void 0 === If ? void 0 : If.textureUrl(ff)) && void 0 !== tf ? tf : qb.blockTextureUrl(ff)
    }

    function ee(ff) {
      var tf;
      return null !== (tf = (0, hb.b)(ff)) && void 0 !== tf ? tf : ff
    }

    function Le(ff) {
      const tf = (0, ib.g)();
      return null !== tf && (null !== tf.textureUrl(ee(ff)) || function(ff) {
        var tf, If;
        return null !== (tf = null === (If = Zb) || void 0 === If ? void 0 : If.blockModelIconModels(ff)) && void 0 !== tf ? tf : [ff]
      }(ff).some((ff => null !== tf.modelUrl(ff))))
    }

    function ne(ff, tf) {
      var If, bf, ef;
      return null !== (If = null !== (bf = null !== (ef = be(ff)) && void 0 !== ef ? ef : null === tf || void 0 === tf ? void 0 : tf.rotated[ff]) && void 0 !== bf ? bf : null === tf || void 0 === tf ? void 0 : tf.animated[ff]) && void 0 !== If ? If : qb.notFoundUrl()
    }

    function Ee(ff) {
      return void 0 !== (0, Vb.e)(ff) ? ff : /^[1-9][0-9]*$/.test(ff) ? (0, Vb.h)(Number(ff)) : void 0
    }

    function ae(ff) {
      var tf;
      if (ff.startsWith(Wb)) {
        var If;
        const tf = (0, hb.b)(ff.slice(5));
        return null !== (If = void 0 === tf ? null : Ie(tf)) && void 0 !== If ? If : qb.notFoundUrl()
      }
      return null !== (tf = qb.particleUrl(ff)) && void 0 !== tf ? tf : qb.notFoundUrl()
    }

    function de(ff, tf) {
      return "StairsBlock" === ff ? ff : tf ? "SlabBlock" : "CubeBlock"
    }
    const ce = {
        async blockIcon(ff) {
          var tf;
          let {
            name: bf,
            size: ef,
            lineWidth: Lf
          } = ff;
          await te();
          const nf = null !== (tf = Ee(bf)) && void 0 !== tf ? tf : bf,
            Ef = function(ff, tf, If) {
              return null !== Zb && Zb.hasBlockModelIcon(ff) ? Zb.getBlockModelIconUrl(ff, tf, If) : null
            }(nf, ef, Lf);
          if (null !== Ef) return Ef;
          const af = mb(nf),
            df = (0, Vb.e)(nf),
            sf = void 0 === df || null === gb ? void 0 : gb.itemTypeNameOf(df);
          if (null === qb || void 0 === af) return "";
          const Df = [af.top, af.left, af.right].some((ff => null === be(ff))),
            zf = Df ? await (Fb ??= If.e(10).then((() => If(37617))).then((ff => (Hb && (Hb = !1, (0, nb.c)()), {
              rotated: ff.rotatedBlockTextures,
              animated: ff.animatedBlockTextures
            })), (ff => (Fb = null, Hb = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", ff), null))), Fb) : null;
          if (Df && null === zf) return "";
          const uf = {
              top: ne(af.top, zf),
              left: ne(af.left, zf),
              right: ne(af.right, zf),
              itemType: de(sf, af.half)
            },
            Xf = (0, ib.e)(),
            of = 0 === Xf ? nf : `${nf}#${Xf}`;
          return (await (vb ??= If.e(2).then((() => If(63953))).then((ff => (Nb = ff, ff)), (ff => {
            throw vb = null, ff
          })), vb)).drawBlockIconUrl(of, ef, Lf, (() => uf))
        }
      },
      se = {
        itemIcon: function(ff) {
          var tf, If, ef, Lf;
          if (null === qb) return te(), bf.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ff);
          if ((0, Ab.c)(ff)) return {
            kind: "icon",
            url: null !== (If = null !== (ef = null === (Lf = (0, ib.g)()) || void 0 === Lf ? void 0 : Lf.textureUrl(ff)) && void 0 !== ef ? ef : qb.ingameIconUrl(ff)) && void 0 !== If ? If : qb.notFoundUrl()
          };
          if (ff.startsWith(Ab.b)) return {
            kind: "icon",
            url: ae(ff.slice(Ab.b.length))
          };
          if (0 === (0, Vb.l)()) return (0, Sb.c)(), bf.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ff);
          const nf = null !== (tf = Ee(ff)) && void 0 !== tf ? tf : ff,
            Ef = (0, Vb.e)(nf),
            af = void 0 === Ef ? void 0 : gb.itemTypeNameOf(Ef);
          if (void 0 !== mb(nf)) return {
            kind: "drawnBlock"
          };
          const df = function(ff) {
            var tf;
            return null !== (tf = Ie(ee(ff))) && void 0 !== tf ? tf : qb.notFoundUrl()
          }(nf);
          if (function(ff) {
              return null !== Zb && Zb.hasBlockModelIcon(ff)
            }(nf) && !Le(nf)) return {
            kind: "model",
            url: df,
            drawn: xb(nf)
          };
          if ("Gun" === af) return {
            kind: "gun",
            url: df
          };
          if (void 0 !== Ef && "GrayscaleArmour" === gb.itemTypeOf(Ef) || Object.hasOwn(Yb.d, nf)) {
            var sf;
            const tf = null !== (sf = (0, Yb.f)(ff)) && void 0 !== sf ? sf : (0, Yb.f)(nf);
            if (tf) return {
              kind: "item",
              url: df,
              tint: tf
            }
          }
          return {
            kind: "item",
            url: df
          }
        },
        hasIcon: function(ff) {
          return void 0 !== Ee(ff) || (0, Ab.c)(ff) || ff.startsWith(Ab.b)
        },
        isItemName: function(ff) {
          return void 0 !== Ee(ff)
        }
      };

    function De() {
      (0, bf.installPageSources)({
        commands: {
          ...bf.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: ab.r,
          prewarmCreativeIcons: Bb
        },
        queries: ce,
        lookups: {
          ...bf.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...se,
          RJ: ab.h,
          drawCallStats: db.j,
          iconsDrawAhead: kb
        }
      }), (0, nb.c)(), te(), (0, it.isWebKit)() || (0, Eb.i)(), Cb || (Cb = !0, Df.f.subscribe("gameJoined", (() => {
        var ff;
        Ub = !1, null === (ff = Ob) || void 0 === ff || ff(), Ob = null;
        for (const {
            name: tf,
            slot: If
          }
          of rb.splice(0)) If.asked.delete(tf)
      })), Df.f.subscribe("gamePlayable", (() => {
        Ub = !0, Kb()
      })), bf.gameBridge.subscribe("inventory", Kb), bf.gameBridge.subscribe("itemIconsVersion", (() => {
        Jb.clear(), Kb()
      })))
    }
    var ze = If(726),
      ue = If(42265);

    function Xe(ff) {
      return ff.map(Math.floor).join(" ")
    }

    function oe(ff) {
      return null === ff.amount || 1 === ff.amount ? ff.name : `${ff.amount} ${ff.name}`
    }
    var Ce = If(41953);

    function we(ff) {
      var tf, If, bf;
      if (!ff) return Ce.e;
      const ef = ff.playerFeet();
      if (!ef) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Lf,
        heldSlot: nf
      } = ff.inventory();
      return function(ff) {
        const tf = [];
        null !== ff.game && tf.push(`Game: ${ff.game}.`);
        const If = null === ff.health ? "" : `, health ${Math.round(ff.health)}${null===ff.maxHealth?"":` of ${Math.round(ff.maxHealth)}`}`;
        tf.push(`The player (the creator) stands at ${Xe(ff.position)}${If}, ${ff.creative?"in":"not in"} creative mode.`);
        const bf = ff.slots[ff.heldSlot];
        tf.push(bf ? `Holding (slot ${ff.heldSlot}): ${oe(bf)}.` : `Holding nothing (slot ${ff.heldSlot} is empty).`);
        const ef = ff.slots.flatMap(((ff, tf) => ff ? [`slot ${tf}: ${oe(ff)}`] : []));
        tf.push(ef.length > 0 ? `Inventory: ${ef.join(", ")}.` : "Inventory: empty.");
        const Lf = tf => Math.hypot(tf.position[0] - ff.position[0], tf.position[1] - ff.position[1], tf.position[2] - ff.position[2]),
          nf = [...ff.nearby].sort(((ff, tf) => Lf(ff) - Lf(tf)));
        if (0 === nf.length) tf.push("No other players or mobs are near enough to see.");
        else {
          tf.push("Near them, nearest first:");
          for (const ff of nf.slice(0, 20)) {
            const If = "player" === ff.kind ? `player "${ff.name||"?"}"` : ff.name && ff.name !== ff.kind ? `${ff.kind} "${ff.name}"` : ff.kind,
              bf = Math.round(Lf(ff));
            tf.push(`- ${If} at ${Xe(ff.position)}, ${bf} block${1===bf?"":"s"} away`)
          }
          nf.length > 20 && tf.push(`- and ${nf.length-20} more further away`)
        }
        return ff.droppedItems > 0 && tf.push(`${ff.droppedItems} dropped item${1===ff.droppedItems?" is":"s are"} on the ground nearby.`), tf.join("\n")
      }({
        game: null !== (tf = (0, gt.c)().gameNameWithVariation) && void 0 !== tf ? tf : null,
        position: ef,
        health: null !== (If = df.d.get("_health")) && void 0 !== If ? If : null,
        maxHealth: null !== (bf = df.d.get("_totalMaxHealth")) && void 0 !== bf ? bf : null,
        creative: !0 === df.d.get("creative"),
        heldSlot: nf,
        slots: Lf,
        nearby: ff.nearby(),
        droppedItems: ff.droppedItems()
      })
    }

    function Ue(ff) {
      if (null === ff || void 0 === ff || !ff.isCoreRunning) return null;
      const {
        api: tf,
        chunks: If,
        items: bf,
        tables: ef
      } = ff;
      return {
        playerFeet() {
          const ff = tf.PU(tf.localId);
          return null !== ff && void 0 !== ff && ff.every(Number.isFinite) ? ff : null
        },
        chunkBlocks: ff => If.isLoaded(ff[0], ff[1], ff[2]) ? (ff, tf, bf) => If.Rc(ff, tf, bf) : null,
        blockName: ff => ef.nameOfId(ff),
        inventory: () => ({
          slots: bf.playerItems().map((ff => ff ? {
            name: ff.name,
            amount: ff.amount
          } : null)),
          heldSlot: bf.selectedSlot
        }),
        nearby() {
          const If = [];
          for (let ef = 0; ef < tf.idStr.length; ef++) {
            var bf;
            const Lf = tf.idStr[ef],
              nf = tf.serverIds[ef],
              Ef = tf.kinds[ef];
            if (null === Lf || tf.isLocal(nf) || Ef >>> Vf.c !== Vf.v.Lifeform) continue;
            const af = tf.PU(nf),
              df = ze.i[Ef & Vf.g];
            af && void 0 !== df && If.push({
              kind: "Player" === df ? "player" : df,
              name: null !== (bf = ff.clientApi.getEntityName(Lf)) && void 0 !== bf ? bf : null,
              position: af
            })
          }
          return If
        },
        droppedItems() {
          let ff = 0;
          for (let If = 0; If < tf.idStr.length; If++) null !== tf.idStr[If] && tf.kinds[If] >>> Vf.c === Vf.v.Item && ff++;
          return ff
        }
      }
    }
    const Je = {
        worldCodeAiChunk: ff => Promise.resolve(function(ff, tf) {
          if (!ff) return Ce.b;
          const If = ff.playerFeet();
          if (!If) return "The player isn't in the world yet, so no blocks can be seen.";
          const bf = Sf.d.Gs,
            ef = (0, ue.j)(null !== tf && void 0 !== tf ? tf : If, bf),
            Lf = ff.chunkBlocks(ef);
          return Lf ? (0, ue.c)(ef, bf, ((tf, If, bf) => {
            const ef = Lf(tf, If, bf);
            return 0 === ef ? null : ff.blockName(ef).split("|")[0]
          }), If) : `The chunk from ${ef.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${If.map(Math.floor).join(" ")}.`
        }(Ue((0, nf.i)()), ff)),
        worldCodeAiGameState: () => Promise.resolve(we(Ue((0, nf.i)())))
      },
      re = function(ff) {
        const tf = jI(),
          bf = jI(),
          ef = new Set,
          Lf = new Set,
          nf = () => {
            var tf, If;
            return null !== (tf = null === (If = ff.runtime()) || void 0 === If ? void 0 : If.currentViewer) && void 0 !== tf ? tf : null
          };
        let Ef = null,
          af = null;
        const df = (ff, tf) => ({
            current: ff,
            watch(If) {
              let bf = ff();
              return tf.add((() => {
                const tf = ff();
                tf !== bf && (bf = tf, If(tf))
              }))
            }
          }),
          sf = ff => ({
            watch: tf => (ff.add(tf), () => {
              ff.delete(tf)
            })
          }),
          uf = ff => {
            const tf = nf(),
              If = null === tf || void 0 === tf ? void 0 : tf.view;
            tf && If && tf.seek(Math.max(0, Math.min(If.totalTicks - 1, If.tD + ff * Of.rd)))
          },
          Xf = {
            replay: df((() => {
              var ff;
              const tf = nf(),
                If = null !== (ff = null === tf || void 0 === tf ? void 0 : tf.view) && void 0 !== ff ? ff : null;
              return null === tf || null === If || If.state === Of.hd.None ? (Ef = null, null) : (Ef = (0, zf.l)(Ef, {
                id: tf.id,
                tD: If.tD,
                totalTicks: If.totalTicks,
                wD: Of.rd,
                playing: If.state === Of.hd.Playing,
                speed: If.speed,
                cameraMode: If.cameraMode,
                freecam: "freecam" === If.cameraMode
              }), Ef)
            }), tf),
            replayEdits: df((() => {
              var ff;
              const tf = nf(),
                If = null !== (ff = null === tf || void 0 === tf ? void 0 : tf.view) && void 0 !== ff ? ff : null;
              return null === tf || null === If || If.state === Of.hd.None ? (af = null, null) : (af = (0, zf.l)(af, {
                cameraKeyframes: [...tf.keyframes],
                playbackMark: If.mark,
                fileName: tf.fileName,
                unsavedChanges: tf.unsavedChanges,
                suggestSaveAs: tf.suggestSaveAs
              }), af)
            }), tf),
            replayRecorder: df((() => {
              var tf, If;
              return null !== (tf = null === (If = ff.runtime()) || void 0 === If ? void 0 : If.recorder.current) && void 0 !== tf ? tf : AI.b.states.replayRecorder.current()
            }), bf),
            replayVideoExporting: {
              current: QI.d,
              watch: ff => (0, Df.g)("replayViewer|videoExportChanged", (() => {
                ff((0, QI.d)())
              }))
            }
          },
          of = {
            replayUiActionRequested: sf(Lf),
            replayViewerRequested: sf(ef)
          },
          Cf = ff => {
            for (const tf of ef) tf(ff)
          },
          wf = () => {
            var bf;
            !0 === (null === (bf = nf()) || void 0 === bf ? void 0 : bf.isOpen) && Promise.all([If.e(131), If.e(91)]).then((() => If(63938))).then((If => {
              let {
                startWasmReplayVideoExport: bf
              } = If;
              return bf({
                viewer: nf,
                canvas: () => {
                  var tf, If;
                  return null !== (tf = null === (If = ff.canvas) || void 0 === If ? void 0 : If.call(ff)) && void 0 !== tf ? tf : null
                },
                watchViewer: tf.add,
                requestViewer: Cf
              })
            }), (ff => {
              console.error("Couldn't load the video export", ff), XI.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ff => {
              console.error("The video export failed", ff)
            }))
          },
          Uf = {
            replayAction(ff) {
              if ((0, QI.d)()) return;
              const tf = nf();
              switch (ff) {
                case "replaySkipBack":
                  uf(-1);
                  break;
                case "replaySkipForward":
                  uf(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== tf && void 0 !== tf && tf.view && tf.setSpeed((0, BI.i)(tf.view.speed, "replaySpeedUp" === ff ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === tf || void 0 === tf || tf.addKeyframe()
              }
            },
            setReplayPlaying(ff) {
              var tf, If;
              (0, QI.d)() || (ff ? null === (tf = nf()) || void 0 === tf || tf.play() : null === (If = nf()) || void 0 === If || If.pause())
            },
            seekReplay(ff) {
              var tf;
              let {
                tD: If,
                ignorePlaybackMark: bf
              } = ff;
              null === (tf = nf()) || void 0 === tf || tf.seek(If, null !== bf && void 0 !== bf && bf)
            },
            setReplayCameraMode(ff) {
              var tf;
              null === (tf = nf()) || void 0 === tf || tf.setCameraMode(ff)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ff) {
              var tf;
              null === (tf = nf()) || void 0 === tf || tf.setKeyframe(ff)
            },
            moveReplayCameraKeyframe(ff) {
              var tf;
              let {
                from: If,
                to: bf
              } = ff;
              null === (tf = nf()) || void 0 === tf || tf.moveKeyframe(If, bf)
            },
            deleteReplayCameraKeyframes(ff) {
              var tf;
              let {
                start: If,
                end: bf
              } = ff;
              null === (tf = nf()) || void 0 === tf || tf.deleteKeyframes(If, bf)
            },
            setReplayPlaybackMark(ff) {
              var tf;
              null === (tf = nf()) || void 0 === tf || tf.setMark(ff)
            },
            cropReplay(ff) {
              var tf, If;
              let {
                start: bf,
                end: ef
              } = ff;
              return !(0, QI.d)() && (null !== (tf = null === (If = nf()) || void 0 === If ? void 0 : If.crop(bf, ef)) && void 0 !== tf && tf)
            },
            holdReplayForShaderPackFailure(ff) {
              const tf = nf();
              tf && (tf.holdForShaderPackFailure(), function(ff) {
                Promise.resolve().then((() => If(5163))).then((tf => {
                  let {
                    shaderPackPage: If
                  } = tf;
                  If.block(ff)
                })).catch((ff => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ff)
                }))
              }(ff))
            },
            exportReplayVideo() {
              wf()
            },
            toggleRecording() {
              var tf;
              null === (tf = ff.runtime()) || void 0 === tf || tf.recorder.toggleRecording()
            },
            saveClip() {
              var tf;
              null === (tf = ff.runtime()) || void 0 === tf || tf.recorder.saveClip()
            },
            setRecorderPrefs(tf) {
              var If;
              let {
                clipping: bf,
                clipSeconds: ef
              } = tf;
              null === (If = ff.runtime()) || void 0 === If || If.recorder.setPrefs(bf, ef)
            },
            setReplayViewerOpen(tf) {
              var If;
              (0, At.f)(tf) && (null === (If = ff.runtime()) || void 0 === If || If.recorder.viewerShown(tf))
            },
            recordFlyingMiddleText(tf) {
              var If;
              let {
                content: bf,
                Wt: ef,
                angle: Lf,
                gt: nf
              } = tf;
              null === (If = ff.runtime()) || void 0 === If || If.recorder.recordFlyingText(JSON.stringify(bf), ef, Lf, nf)
            },
            dragReplayCamera(tf) {
              var If;
              let {
                dx: bf,
                dy: ef
              } = tf;
              null === (If = ff.freecam()) || void 0 === If || If.drag(bf, ef)
            },
            moveReplayFreecam(tf) {
              var If;
              null === (If = ff.freecam()) || void 0 === If || If.move(tf)
            },
            holdReplayFreecamVertical(tf) {
              var If;
              let {
                action: bf,
                held: ef
              } = tf;
              null === (If = ff.freecam()) || void 0 === If || If.holdVertical(bf, ef)
            }
          },
          Jf = ff => {
            var tf;
            const If = nf(),
              bf = null !== (tf = null === If || void 0 === If ? void 0 : If.view) && void 0 !== tf ? tf : null;
            SI.has(ff) ? (ff => {
              for (const tf of Lf) tf(ff)
            })(ff) : VI.has(ff) ? Uf.replayAction(ff) : "replayPlayPause" === ff ? If && bf && bf.state !== Of.hd.None && Uf.setReplayPlaying(bf.state !== Of.hd.Playing) : "replayChangeCameraMode" === ff ? null === If || void 0 === If || If.cycleCameraMode() : "replayExit" === ff ? !0 === (null === If || void 0 === If ? void 0 : If.inPlayback) && (0, gt.m)((0, YI.i)()) : "replayExportVideo" === ff && wf()
          };
        let rf = !1;
        return {
          states: Xf,
          events: of,
          commands: Uf,
          lookups: {
            replayCamera() {
              var tf, If, bf;
              return !0 !== (null === (tf = nf()) || void 0 === tf ? void 0 : tf.isOpen) ? null : null !== (If = null === (bf = ff.cameraView) || void 0 === bf ? void 0 : bf.call(ff)) && void 0 !== If ? If : null
            },
            leaveGameReloadsPage() {
              var ff;
              return !0 === (null === (ff = nf()) || void 0 === ff ? void 0 : ff.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ff;
              const If = !0 === (null === (ff = nf()) || void 0 === ff ? void 0 : ff.inPlayback);
              If !== rf && (rf = If, Df.f.Os("connectedGameChanged")), tf.fire()
            },
            recorderChanged: bf.fire,
            keyDown: ff => {
              var tf;
              switch (ff) {
                case "recordGame":
                  return void Uf.toggleRecording();
                case "recordClip":
                  return void((0, At.b)() || Uf.saveClip())
              }(0, QI.d)() || ("replayViewerOpen" !== ff ? ff.startsWith("replay") && ((0, At.b)() || !0 === (null === (tf = nf()) || void 0 === tf ? void 0 : tf.inPlayback)) && Jf(ff) : Cf("toggle"))
            }
          }
        }
      }({
        runtime: ef.i,
        cameraView: () => {
          var ff;
          const tf = null === (ff = (0, nf.i)()) || void 0 === ff ? void 0 : ff.renderFrame;
          if (!tf) return null;
          const [If, bf, ef] = tf.cameraPosition, [Lf, Ef, af] = tf.cameraDirection;
          return {
            position: [If, bf, ef],
            direction: [Lf, Ef, af]
          }
        },
        canvas: () => {
          var ff, tf, If;
          return null !== (ff = null === (tf = (If = (0, Lf.B)()).canvas) || void 0 === tf ? void 0 : tf.call(If)) && void 0 !== ff ? ff : null
        },
        freecam: ef.g
      }),
      Te = {
        states: {
          ...Tt,
          ...Bt.l,
          ...re.states,
          ...yI,
          ...tt
        },
        events: {
          ...Ot,
          ...Qf,
          ...Bt.e,
          ...hf.c,
          ...HI.k,
          ...re.events,
          ...mI,
          ...mf.i
        },
        commands: {
          ...yf,
          ...Kt,
          ...Af,
          ...Bt.b,
          ...UI,
          ...FI,
          ...mf.e,
          ...Ht,
          ...re.commands,
          ...MI,
          ...It,
          ...Lb,
          ...Qt
        },
        queries: {
          ...Bt.h,
          ...Je
        },
        lookups: {
          ...lt,
          ...qf,
          ...HI.n,
          ...re.lookups,
          ...Pf,
          ...lI,
          ...eb,
          ...bt
        }
      };

    function Oe() {
      (0, Ef.h)(Bf.k), (0, ef.m)(re.feed), (0, hf.g)(), rI(), WI || (WI = !0, (0, Bf.g)(Zf.q, (ff => {
        const tf = (0, Mf.f)(Zf.q, ff);
        (0, Mf.c)(tf) && Df.f.Os("showShopFromServer", {
          toggle: tf.mf,
          hf: tf.hf
        }, !0)
      })), (0, Bf.g)(Tf.Ic.OverShopInfo, (ff => {
        const tf = (0, Mf.h)(ff);
        (0, Mf.c)(tf) && Df.f.Os("overShopInfo", tf.info, !0)
      })), (0, Bf.g)(Tf.Ic.ShowShopTutorial, (() => {
        Df.f.Os("showShopTutorial", null, !0)
      }))), ZI || (ZI = !0, (0, Bf.d)((() => {
        var ff;
        (0, hI.resetLeaveEvents)(), null === (ff = xI) || void 0 === ff || ff(), xI = (0, Bf.b)() ? (0, NI.onVisitSessionGameServerConnected)(Bf.b) : null, (0, Bf.b)() || Df.f.JC()
      })), (0, Bf.g)(Tf.Ic.SetCookie, (ff => {
        const tf = (0, Mf.h)(ff),
          If = (0, gt.c)().gameNameWithVariation;
        (0, Mf.c)(tf) && "string" === typeof tf.key && null !== If && (0, vI.setCookie)(If, tf.key, tf.value)
      })), (0, Bf.g)(Tf.Ic.LeaveValues, (ff => {
        const tf = (0, Mf.h)(ff);
        if ((0, Mf.c)(tf) && "string" === typeof tf.leaveEventType) {
          const {
            leaveEventType: ff,
            category: If,
            subCategory: bf,
            value: ef
          } = tf;
          (0, hI.updateLeaveValue)({
            leaveEventType: ff,
            category: If,
            subCategory: bf,
            value: ef
          })
        }
      })), (0, Bf.g)(Tf.Ic.CustomAnalyticsEvent, (ff => {
        const tf = (0, Mf.h)(ff);
        if ((0, Mf.c)(tf) && "string" === typeof tf.cat1) {
          const {
            cat1: ff,
            cat2: If,
            cat3: bf,
            value: ef
          } = tf;
          (0, hI.logCustomAnalyticsEvent)({
            cat1: ff,
            cat2: If,
            cat3: bf,
            value: ef
          })
        }
      })), (0, Bf.g)(Tf.Ic.ProgressionEvent, (ff => {
        const tf = (0, Mf.h)(ff);
        if ((0, Mf.c)(tf)) {
          const {
            type: ff,
            location1: If,
            location2: bf,
            location3: ef,
            score: Lf
          } = tf;
          (0, hI.logProgressionEvent)({
            type: ff,
            location1: If,
            location2: bf,
            location3: ef,
            score: Lf
          })
        }
      })), (0, Bf.g)(Tf.Ic.ResourceEvent, (ff => {
        const tf = (0, Mf.h)(ff);
        if ((0, Mf.c)(tf)) {
          const {
            type: ff,
            resourceType: If,
            amount: bf,
            category: ef,
            itemName: Lf
          } = tf;
          (0, hI.logResourceEvent)({
            type: ff,
            resourceType: If,
            amount: bf,
            category: ef,
            itemName: Lf
          })
        }
      })), (0, Bf.g)(Tf.Ic.LeaderboardResponse, (ff => {
        const tf = (0, Mf.h)(ff);
        if ((0, Mf.c)(tf)) {
          const {
            category: ff,
            timeframe: If,
            seeTop: bf,
            data: ef
          } = tf;
          Df.f.Os("leaderboardResponse", {
            category: ff,
            timeframe: If,
            seeTop: bf,
            data: ef
          })
        }
      })), (0, Bf.g)(Zf.B, (ff => {
        const tf = (0, Mf.f)(Zf.B, ff);
        "string" === typeof tf && (0, GI.d)(ff.conn, tf)
      })), (0, Bf.g)(Zf.F, (ff => {
        const tf = (0, Mf.f)(Zf.F, ff);
        "string" === typeof tf && console.error(`[logErrorToConsole]: ${tf}`)
      }))), pf(), (0, HI.d)(), Ft || (Ft = !0, (0, Bf.g)(Zf.g, (ff => {
        const tf = (0, Mf.f)(Zf.g, ff);
        void 0 !== tf && (0, pt.j)(tf)
      }))), aI(), Zt(), nt || (nt = !0, (0, Lf.q)(Et)), bf.gameBridge.attach(Te), De()
    }
  },
  39725: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      f: () => Ef
    });
    var bf = If(39730);
    let ef = null,
      Lf = null;

    function nf() {
      return ef ??= If.e(84).then((() => If(43502))).catch((ff => {
        throw ef = null, ff
      })), ef
    }

    function Ef() {
      return Lf ??= Promise.all([nf(), (0, bf.i)()]).then((ff => {
        let [tf] = ff;
        return tf
      }), (ff => {
        throw Lf = null, ff
      })), Lf
    }
  },
  39610: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    const bf = {
      wait: function(ff) {
        return new Promise((tf => {
          setTimeout(tf, ff)
        }))
      },
      stallMs: 2e4
    };
    class ef {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bf;
        this.url = ff, this.options = tf, this.timing = If, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ff
      }
      ready() {
        if (null === this.fetched) {
          const ff = new AbortController;
          this.fetchAbort = ff, this.fetched = this.fetchWithRetries(ff.signal).then((tf => (this.fetchAbort === ff && (this.fetchAbort = null), tf)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(ff) {
        for (let tf = 0;; tf++) {
          const If = new URL(this.url);
          if (tf > 0 && If.searchParams.set("cache-bust", `${Date.now()}-${tf}`), await this.fetchWhole(If, ff)) return this.scriptUrl = If, !0;
          if (tf >= 3 || ff.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** tf), ff.aborted) return !1
        }
      }
      async fetchWhole(ff, tf) {
        const If = new AbortController;
        let bf;
        const ef = () => {
            clearTimeout(bf), bf = setTimeout((() => {
              If.abort()
            }), this.timing.stallMs)
          },
          Lf = () => {
            If.abort()
          };
        tf.addEventListener("abort", Lf, {
          once: !0
        }), ef();
        try {
          var nf;
          const tf = await fetch(ff, {
            signal: If.signal
          });
          if (!tf.ok) return !1;
          const bf = null === (nf = tf.body) || void 0 === nf ? void 0 : nf.getReader();
          if (!bf) return !1;
          for (;;) {
            const {
              done: ff
            } = await bf.read();
            if (ff) return !0;
            ef()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(bf), tf.removeEventListener("abort", Lf)
        }
      }
    }
  },
  39732: (ff, tf, If) => {
    function bf(ff) {
      let tf = Lf[ff];
      const If = ff.split(" ");
      if (If.splice(If.length - 2, 2), If.length > 0) {
        const ff = If.join(" "),
          bf = ef[ff];
        bf && (tf = bf)
      }
      return tf
    }
    If.d(tf, {
      d: () => Lf,
      f: () => bf
    });
    const ef = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      Lf = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41094: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf
    });
    const bf = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  37428: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf,
      g: () => ef
    });
    const bf = "bedwarsQuickBuy",
      ef = ["damage", "protection", "generator"]
  },
  6993: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf
    });
    const bf = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);