export const id = 61;
export const ids = [61];
export const modules = {
  42452: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      e: () => vx,
      h: () => rx
    });
    const Kx = 6e3;

    function rx(xx, Ex) {
      return [Math.floor(xx[0] / Ex) * Ex, Math.floor(xx[1] / Ex) * Ex, Math.floor(xx[2] / Ex) * Ex]
    }

    function vx(xx) {
      const Ex = (null !== xx && void 0 !== xx ? xx : "").match(/-?\d+(?:\.\d+)?/g);
      return Ex && Ex.length >= 3 ? [Number(Ex[0]), Number(Ex[1]), Number(Ex[2])] : null
    }

    function Bx(xx, Ex) {
      return xx === Ex ? String(xx) : `${xx}-${Ex}`
    }

    function ox(xx, Ex, Hx, Kx) {
      const rx = [];
      let vx = new Map;
      for (let Bx = xx[2]; Bx < xx[2] + Ex; Bx++) {
        const ox = new Map;
        let fx = xx[0];
        for (; fx < xx[0] + Ex;) {
          const rx = Kx(fx, Hx, Bx);
          let cx = fx;
          for (; cx + 1 < xx[0] + Ex && Kx(cx + 1, Hx, Bx) === rx;) cx++;
          if (null !== rx) {
            const xx = `${fx} ${cx} ${rx}`,
              Ex = vx.get(xx);
            Ex ? (Ex.z1 = Bx, vx.delete(xx), ox.set(xx, Ex)) : ox.set(xx, {
              x0: fx,
              x1: cx,
              z0: Bx,
              z1: Bx,
              name: rx
            })
          }
          fx = cx + 1
        }
        rx.push(...vx.values()), vx = ox
      }
      return rx.push(...vx.values()), rx.sort(((xx, Ex) => xx.z0 - Ex.z0 || xx.x0 - Ex.x0)).map((xx => `x${Bx(xx.x0,xx.x1)} z${Bx(xx.z0,xx.z1)} ${xx.name}`))
    }

    function fx(xx, Ex, Hx, rx) {
      let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kx;
      const fx = [xx[0] + Ex - 1, xx[1] + Ex - 1, xx[2] + Ex - 1],
        cx = null !== rx && rx.every(((Ex, Hx) => Math.floor(Ex) >= xx[Hx] && Math.floor(Ex) <= fx[Hx])),
        Tx = [`The chunk from ${xx.join(" ")} to ${fx.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== rx && Tx.push(`The player's feet are at ${rx.map(Math.floor).join(" ")}, ${cx?"in this chunk":"outside this chunk"}.`);
      const px = [];
      for (let Kx = xx[1]; Kx <= fx[1]; Kx++) {
        const rx = ox(xx, Ex, Kx, Hx).join("; "),
          vx = px[px.length - 1];
        (null === vx || void 0 === vx ? void 0 : vx.boxes) === rx ? vx.to = Kx : px.push({
          from: Kx,
          to: Kx,
          boxes: rx
        })
      }
      const hx = px.filter((xx => "" !== xx.boxes));
      0 === hx.length && Tx.push("It is all air.");
      let Px = Tx.join("\n").length;
      for (const Kx of hx) {
        const xx = `y${Bx(Kx.from,Kx.to)}: ${Kx.boxes}`;
        if (Px += xx.length + 1, Px > vx) {
          Tx.push(`Cut short: the layers from y${Kx.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Tx.push(xx)
      }
      return Tx.join("\n")
    }
  },
  11486: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx
    });
    var Kx = Hx(25);

    function rx() {
      return !Kx.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42439: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      f: () => Bx
    });
    var Kx = Hx(7195);
    const rx = "particle-",
      vx = new Set(Kx.e);

    function Bx(xx) {
      return vx.has(xx)
    }
  },
  40949: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx,
      f: () => vx,
      j: () => rx
    });
    const Kx = [.25, .5, 1, 2, 4, 8, 16];

    function rx(xx, Ex) {
      const Hx = Kx;
      let rx = Hx.indexOf(xx);
      return -1 === rx && (rx = Hx.findIndex((Ex => Ex >= xx)), -1 === rx && (rx = Hx.length - 1)), "up" === Ex ? Hx[Math.min(rx + 1, Hx.length - 1)] : Hx[Math.max(rx - 1, 0)]
    }

    function vx(xx) {
      return xx <= Kx[0]
    }

    function Bx(xx) {
      return xx >= Kx[Kx.length - 1]
    }
  },
  11394: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      d: () => vx,
      f: () => Bx,
      j: () => fx
    });
    var Kx = Hx(2460);

    function rx() {
      var xx, Ex;
      return null !== (xx = null === (Ex = Kx.d.get("_spectatorHud")) || void 0 === Ex ? void 0 : Ex.watchingId) && void 0 !== xx ? xx : null
    }

    function vx() {
      return null !== rx()
    }

    function Bx(xx) {
      return function() {
        vx() || xx(...arguments)
      }
    }

    function ox(xx, Ex) {
      if (null === xx || void 0 === xx) return !1;
      const Hx = rx();
      return null === Hx ? Ex(xx) : `${xx}` === `${Hx}`
    }

    function fx(xx) {
      let Ex = rx();
      return Kx.d.subscribe("_spectatorHud", (() => {
        const Hx = rx();
        Hx !== Ex && (Ex = Hx, xx(Hx))
      }))
    }
  },
  39922: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      e: () => Bx
    });
    var Kx = Hx(5731);
    let rx = null,
      vx = null;

    function Bx() {
      return vx ??= Hx.e(280).then((() => Hx(39761))).then((xx => {
        let {
          ITEM_SPRITES: Ex,
          ITEM_SPRITES_WITHOUT_FILE: Hx,
          ITEM_FILES_WITHOUT_SPRITE: vx
        } = xx;
        rx = function(xx, Ex, Hx) {
          const rx = new Set,
            vx = (0, Kx.w)(Ex);
          let Bx = 0;
          for (const [Kx, ox] of xx.entries()) Kx === vx[Bx] ? Bx++ : rx.add(ox);
          if ("" !== Hx)
            for (const ox of Hx.split(Kx.t)) rx.add(ox);
          return rx
        }(Ex.split(Kx.t), Hx, vx)
      }), (xx => {
        throw vx = null, xx
      })), vx
    }

    function ox(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = rx) || void 0 === Hx ? void 0 : Hx.has(xx)) && void 0 !== Ex && Ex
    }
  },
  7136: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ux,
      h: () => Sx
    });
    var Kx = Hx(1624),
      rx = Hx(30);
    var vx = Hx(468);
    var Bx = Hx(735);
    var ox = Hx(3998),
      fx = Hx(7143),
      cx = Hx(7160),
      Tx = Hx(7166);
    class px {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.id = xx, this.type = Ex, this.parameters = Hx, this.tearDownNotification = Kx, this.onDonePromise = rx, this.resolveRequest = vx
      }
    }
    const hx = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Px {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.id = xx, this.type = Ex, this.parameters = Hx, this.resolveRequest = Kx, this.onDonePromise = rx, this.tearDownNotification = vx, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Bx = Sx[Ex];
        if (!Bx) throw console.error(`No QTE implementation registered for type: ${Ex}`), new Error(`No QTE implementation registered for type: ${Ex}`);
        this.implementation = new Bx(Hx, (xx => {
          this.isCompleted = !0, this.resolveRequest(xx)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = rx.l.subscribe("QTEMouseState", (xx => {
          let {
            isDown: Ex
          } = xx;
          this.isCompleted || this.implementation.handleMouseInput(Ex)
        })), this.stopInputActions = (0, cx.f)((xx => {
          this.isCompleted || !hx.has(xx.action) && !(0, cx.d)(xx) || this.implementation.handleMouseInput(xx.down)
        })), this.tickSub = rx.l.subscribe("noaTick", (xx => {
          if (this.isCompleted) return;
          const Ex = xx / 1e3;
          this.implementation.handleTick(Ex)
        })), this.stopShellTicks = (0, fx.z)((() => {
          this.isCompleted || this.implementation.handleTick(ox.v / 1e3)
        }))
      }
      cleanup() {
        var xx, Ex;
        this.mouseSub && (rx.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (xx = this.stopInputActions) || void 0 === xx || xx.call(this), this.stopInputActions = null, null === (Ex = this.stopShellTicks) || void 0 === Ex || Ex.call(this), this.stopShellTicks = null, this.tickSub && (rx.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Zx = new Kx.b,
      jx = new Map;
    let Yx = null;
    const Sx = {
      progressBar: class {
        constructor(xx, Ex, Hx) {
          var Kx, rx, vx, Bx;
          this.resolveRequest = Ex, this.tearDownNotification = Hx, this.progress = 0, this.Ev = void 0, this.Hv = void 0, this.Kv = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const ox = xx;
          this.Ev = null !== (Kx = ox.Ev) && void 0 !== Kx ? Kx : .075, this.Hv = null !== (rx = ox.Hv) && void 0 !== rx ? rx : 1, this.progress = null !== (vx = ox.xv) && void 0 !== vx ? vx : 30, this.Kv = null !== (Bx = ox.Kv) && void 0 !== Bx && Bx, this.parameters = ox
        }
        handleMouseInput(xx) {
          xx && !this.isCompleted && (this.clickCount++, this.progress += this.Hv, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Ev, this.Kv && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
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
        constructor(xx, Ex, Hx) {
          var Kx;
          this.resolveRequest = Ex, this.tearDownNotification = Hx, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = xx, this.timeWindowMs = null !== (Kx = this.parameters.Bv) && void 0 !== Kx ? Kx : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(xx) {
          if (!xx || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
        }
        getState() {
          const xx = Date.now() - this.startTime,
            Ex = Math.max(0, this.timeWindowMs - xx);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Ex,
              Bv: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(xx, Ex, Hx) {
          var Kx;
          this.resolveRequest = Ex, this.tearDownNotification = Hx, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const rx = xx;
          this.parameters = {
            ...rx,
            Tv: vx.e.clamp(rx.Tv, .05, 1)
          }, this.progress = null !== (Kx = rx.xv) && void 0 !== Kx ? Kx : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(xx) {
          this.isMouseDown = xx
        }
        handleTick(xx) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(xx))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const xx = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += xx * this.parameters.pv * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const xx = vx.e.clamp(1 - .7 * this.parameters.hv, 0, 1.4);
          return Math.floor(60 * xx + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Pv : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = vx.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const xx = this.parameters.Tv / 2,
            Ex = xx,
            Hx = 1 - xx;
          this.catchZonePosition <= Ex ? (this.catchZonePosition = Ex, this.catchZoneVelocity = 0) : this.catchZonePosition >= Hx && (this.catchZonePosition = Hx, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const xx = this.parameters.Tv / 2;
          return this.moverPosition >= this.catchZonePosition - xx && this.moverPosition <= this.catchZonePosition + xx
        }
        updateProgress(xx) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Zv * xx : this.progress -= this.parameters.jv * xx, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Kv && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Tv: this.parameters.Tv,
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
        constructor(xx, Ex, Hx) {
          var Kx, rx, Bx, ox, fx;
          this.resolveRequest = Ex, this.tearDownNotification = Hx, this.startTime = void 0, this.speed = void 0, this.Sv = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const cx = xx;
          this.parameters = {
            ...cx,
            speed: null !== (Kx = cx.speed) && void 0 !== Kx ? Kx : .5,
            Sv: vx.e.clamp(cx.Sv, .05, 1),
            label: null !== (rx = cx.label) && void 0 !== rx ? rx : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Bx = cx.icon) && void 0 !== Bx ? Bx : null,
            scale: null !== (ox = cx.scale) && void 0 !== ox ? ox : 1,
            rotation: null !== (fx = cx.rotation) && void 0 !== fx ? fx : 0
          }, this.speed = this.parameters.speed, this.Sv = this.parameters.Sv, this.startTime = Date.now()
        }
        handleMouseInput(xx) {
          if (xx) {
            this.updateMarkerPosition();
            const xx = Math.abs(this.markerPosition - .5) <= this.Sv / 2;
            this.complete(xx)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const xx = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = xx <= .5 ? 2 * xx : 2 - 2 * xx
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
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
        constructor(xx, Ex, Hx) {
          this.resolveRequest = Ex, this.tearDownNotification = Hx, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = xx, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(xx) {
          if (!xx || this.isCompleted) return;
          const Ex = this.getOuterCircleProgress();
          if (Ex <= this.parameters.av && Ex >= -this.parameters.av) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Gv) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Bx.F)(this.parameters.Rv) && this.misses > this.parameters.Rv ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.av && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.uv
        }
        complete(xx) {
          this.isCompleted = !0, this.resolveRequest(xx)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Gv: this.parameters.Gv,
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

    function dx() {
      (0, Tx.f)(ox.B.Qte, Yx ? ox.B.Qte : 0), Yx ? rx.l.ap("qteStateUpdated", Yx.getState()) : rx.l.ap("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Gx {
      constructor(xx, Ex) {
        this.resultPromise = xx, this.tearDownQTE = Ex
      }
      static create(xx, Ex, Hx) {
        const Kx = Promise.race([xx, Ex]);
        return new Gx(Kx, Hx)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class ux {
      static queueQTE(xx, Ex, Hx) {
        let Kx, rx;
        const vx = new Promise((xx => {
            Kx = xx
          })),
          Bx = new Promise((xx => {
            rx = () => {
              xx("qteTornDown")
            }
          })),
          ox = Promise.race([vx, Bx]).then((() => {})),
          fx = new px(xx, Ex, Hx, rx, ox, Kx);
        return jx.set(xx, fx), Zx.enqueue(fx), Yx || this.processNextQTE(), Gx.create(vx, Bx, rx)
      }
      static async processNextQTE() {
        if (Yx || Zx.kp()) return void(Zx.kp() && Yx && (Yx = null, dx()));
        const xx = await Zx.dequeue();
        if (!jx.has(xx.id)) return void await this.processNextQTE();
        jx.delete(xx.id);
        const Ex = new Px(xx.id, xx.type, xx.parameters, xx.resolveRequest, xx.onDonePromise, xx.tearDownNotification);
        Yx = Ex, dx();
        try {
          await Ex.waitUntilDone()
        } catch (Hx) {
          console.error("Error while waiting for QTE to resolve:", Hx.stack)
        }
        Yx === Ex && (Yx.cleanup(), Yx = null, dx()), await this.processNextQTE()
      }
      static cancelQTE(xx) {
        if (Yx && Yx.id === xx) return Yx.tearDown(), Yx = null, dx(), void this.processNextQTE();
        const Ex = jx.get(xx);
        Ex && (jx.delete(xx), Ex.tearDownNotification())
      }
      static getCurrentState() {
        return Yx ? Yx.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Yx && (Yx.tearDown(), Yx = null), jx.forEach(((xx, Ex) => {
          this.cancelQTE(Ex)
        })), Zx.emptyQueue(), jx.clear(), dx()
      }
    }
  },
  37288: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Zx,
      e: () => Px,
      g: () => Tx,
      h: () => px,
      i: () => fx,
      j: () => cx,
      m: () => ox
    });
    var Kx = Hx(2888),
      rx = Hx(30);
    const vx = {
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

    function Bx() {
      return (0, Kx.q)("frame")
    }

    function ox(xx, Ex) {
      if (!Bx()) return Ex();
      const Hx = performance.now();
      try {
        return Ex()
      } finally {
        const Ex = performance.now() - Hx;
        vx[xx] += Ex, vx.maxMs = Math.max(vx.maxMs, Ex)
      }
    }

    function fx(xx) {
      Bx() && (xx ? vx.modelPageDraws++ : vx.pageDraws++)
    }

    function cx() {
      Bx() && vx.workerDraws++
    }

    function Tx() {
      Bx() && vx.workerAskedMs < 0 && (vx.workerAskedMs = performance.now())
    }

    function px() {
      Bx() && vx.workerStartedMs < 0 && (vx.workerStartedMs = performance.now())
    }
    let hx = null;

    function Px() {
      return hx
    }

    function Zx() {
      return {
        ...vx
      }
    }
    rx.l.subscribe("gameJoined", (() => {
      Bx() && (vx.maxMs = 0, hx = {
        atJoin: Zx(),
        joinedMs: performance.now()
      })
    }))
  },
  42432: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => wx,
      f: () => Dx,
      h: () => Rx,
      i: () => ux,
      l: () => tx
    });
    var Kx = Hx(917),
      rx = Hx(113);
    const vx = new(Hx(39793).c)(new URL(Hx.p + Hx.u(3), Hx.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Bx = Hx(1107),
      ox = Hx(2792),
      fx = Hx(37288);
    const cx = 1e4,
      Tx = 3e4;
    let px = null,
      hx = null,
      Px = null,
      Zx = !1,
      jx = 0;
    const Yx = new Map;
    let Sx = null;
    const dx = new Map,
      Gx = new Map;

    function ux(xx) {
      const Ex = new Promise(((Ex, Hx) => {
        const Kx = new Image;
        Kx.crossOrigin = "anonymous", Kx.fetchPriority = "high", Kx.onload = () => {
          Ex(Kx)
        }, Kx.onerror = () => {
          Hx(new Error(`A block icon's texture did not load: ${xx.slice(0,100)}`))
        }, Kx.src = xx
      }));
      return (0, ox.e)(Ex)
    }

    function ax(xx) {
      var Ex, Hx;
      Zx || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${xx}`), Zx = !0, null === (Ex = px) || void 0 === Ex || Ex.terminate(), px = null, hx = null, dx.clear(), Gx.clear();
      for (const Kx of Yx.values()) Kx(null);
      Yx.clear(), null === (Hx = Sx) || void 0 === Hx || Hx()
    }

    function Rx() {
      return null !== hx
    }

    function tx() {
      return (0, fx.g)(), Px ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Kx.d.ios_icon_worker_v1 && (0, rx.isWebKit)()) return;
        try {
          px = await async function() {
            return await vx.ready(), vx.start()
          }()
        } catch (ox) {
          return void ax(`did not start (${String(ox)})`)
        }
        let xx = () => {};
        const Ex = new Promise((Ex => {
          xx = Ex
        }));
        px.onmessage = Ex => {
          let {
            data: Hx
          } = Ex;
          if ("started" === Hx.type) hx = px, (0, fx.h)(), xx();
          else if ("failed" === Hx.type) ax(`failed a draw (${Hx.message})`);
          else {
            var Kx;
            const xx = Yx.get(Hx.id);
            xx && ((0, fx.j)(), xx(Hx.url), Yx.delete(Hx.id)), null === (Kx = Sx) || void 0 === Kx || Kx()
          }
        }, px.onerror = Ex => {
          Ex.preventDefault(), ax(`stopped (${Ex.message||"its script did not load or run"})`), xx()
        };
        const Hx = `did not start in ${Tx/1e3} s`;
        await (0, Bx.i)(Ex, Tx, Hx).catch((() => {
          ax(Hx)
        }))
      }(), Px
    }

    function Ax() {
      if (null !== Sx || 0 === Yx.size) return;
      const xx = new Promise((xx => {
          Sx = xx
        })),
        Ex = `did not answer in ${cx/1e3} s`;
      (0, Bx.i)(xx, cx, Ex).then((() => {
        Sx = null, Ax()
      }), (() => {
        Sx = null, ax(Ex)
      }))
    }

    function bx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      xx.postMessage(Ex, Hx)
    }

    function Qx(xx, Ex, Hx, Kx) {
      let rx = Ex.get(Hx);
      return void 0 === rx && (rx = Kx().then((async Ex => {
        let {
          image: Hx,
          request: Kx
        } = Ex;
        try {
          const Ex = await createImageBitmap(Hx);
          bx(xx, Kx(Ex), [Ex])
        } catch (rx) {
          ax(`could not take an image (${String(rx)})`)
        }
      })), rx.catch((() => {
        Ex.get(Hx) === rx && Ex.delete(Hx)
      })), Ex.set(Hx, rx)), rx
    }
    async function nx(xx, Ex) {
      tx();
      const Hx = hx;
      if (null === Hx) return null;
      if (await xx(Hx), hx !== Hx) return null;
      const Kx = ++jx;
      return new Promise((xx => {
        Yx.set(Kx, xx), bx(Hx, Ex(Kx)), Ax()
      }))
    }

    function wx(xx, Ex, Hx) {
      return nx((Ex => Promise.all([xx.top, xx.left, xx.right].map((xx => function(xx, Ex) {
        return Qx(xx, dx, Ex, (async () => ({
          image: await ux(Ex),
          request: xx => ({
            type: "texture",
            url: Ex,
            bitmap: xx
          })
        })))
      }(Ex, xx))))), (Kx => ({
        type: "draw",
        id: Kx,
        ...xx,
        size: Ex,
        outlineWidth: Hx
      })))
    }

    function Dx(xx, Ex, Hx, Kx) {
      return nx((Hx => function(xx, Ex, Hx) {
        return Qx(xx, Gx, Ex, (async () => {
          const {
            texture: xx,
            ...Kx
          } = await Hx();
          return {
            image: await ux(xx),
            request: xx => ({
              type: "model",
              name: Ex,
              bitmap: xx,
              geometry: Kx
            })
          }
        }))
      }(Hx, xx, Ex)), (Ex => ({
        type: "drawModel",
        id: Ex,
        name: xx,
        size: Hx,
        outlineWidth: Kx
      })))
    }
  },
  42421: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      e: () => rx
    });
    const Kx = 100;
    class rx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = xx
      }
      read(xx, Ex, Hx) {
        const Kx = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          rx = Math.max(0, this.shown - Math.max(0, xx - Kx) / 1500);
        if (Ex) {
          xx - this.lastBreakingAt > 200 && (this.breakingSince = xx), this.lastBreakingAt = xx;
          const Ex = Math.min(1, Math.max(0, Hx));
          this.shown = xx - this.breakingSince < this.settleMs ? Math.min(rx, Ex) : Ex
        } else this.shown = rx;
        return this.lastReadAt = xx, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11380: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx
    });
    var Kx = Hx(1443);

    function rx(xx, Ex) {
      var Hx, rx;
      try {
        const Hx = (0, Kx.c)();
        if ("function" === typeof Hx) {
          const Kx = new Hx(xx, Ex);
          if (Kx.type === xx) return Kx
        }
      } catch {}
      const vx = document.createEvent("Event");
      return vx.initEvent(xx, null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.bubbles) && void 0 !== Hx && Hx, null !== (rx = null === Ex || void 0 === Ex ? void 0 : Ex.cancelable) && void 0 !== rx && rx), vx
    }
  },
  42405: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      attachPlayGameSources: () => ur,
      playGameSources: () => Gr
    });
    var Kx = Hx(2437),
      rx = Hx(41121),
      vx = Hx(7143),
      Bx = Hx(40091),
      ox = Hx(42370),
      fx = Hx(4042),
      cx = Hx(2460);

    function Tx(xx) {
      return (0, fx.f)(cx.d.get("_spectatorHud"), xx, cx.d.get(xx))
    }
    var px = Hx(30),
      hx = Hx(2472);
    const Px = (0, hx.k)((function() {
        var xx, Ex, Hx, Kx;
        return {
          health: null !== (xx = Tx("_health")) && void 0 !== xx ? xx : null,
          maxHealth: null !== (Ex = Tx("_totalMaxHealth")) && void 0 !== Ex ? Ex : null,
          shield: null !== (Hx = Tx("_shield")) && void 0 !== Hx ? Hx : null,
          maxShield: null !== (Kx = Tx("maxShield")) && void 0 !== Kx ? Kx : null
        }
      }), [], (0, hx.i)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      Zx = [{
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

    function jx(xx, Ex) {
      return Zx[(xx ? 2 : 0) + (Ex ? 1 : 0)]
    }
    const Yx = (0, hx.k)((function() {
      var xx;
      return null !== (xx = Tx("_aura")) && void 0 !== xx ? xx : null
    }), [], (0, hx.i)("_aura", "_spectatorHud"));
    const Sx = (0, hx.c)("chatRemoved");
    class dx {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Hx = this.shown;
        return xx !== this.needed && (this.needed = xx, this.neededSince = Ex, null === xx && (this.shown = null)), this.shown !== this.needed && Ex - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Hx
      }
    }

    function Gx(xx) {
      return [{
        translationKey: `touchKeys:${xx}`
      }]
    }
    const ux = {
      open: Gx("open"),
      close: Gx("close"),
      milk: Gx("milk"),
      shear: Gx("shear"),
      tame: Gx("tame"),
      feed: Gx("feed"),
      ride: Gx("ride")
    };
    var ax = Hx(7158),
      Rx = Hx(7155),
      tx = Hx(42108),
      Ax = Hx(42129),
      bx = Hx(42407),
      Qx = Hx(42115);
    (0, Qx.g)(ax.ic.Chat, (xx => {
      if (xx.payloadKind !== Rx.tc.Msgpack) return;
      const Ex = function(xx) {
        if (null === xx || "object" !== typeof xx || !("content" in xx)) return null;
        const {
          chatMsgId: Ex,
          worldCodeLineId: Hx,
          content: Kx,
          chatterEId: rx,
          chatterObjectsToReplay: vx
        } = xx;
        return {
          serverChatMsgId: null !== Ex && void 0 !== Ex ? Ex : void 0,
          worldCodeLineId: null !== Hx && void 0 !== Hx ? Hx : void 0,
          content: Kx,
          chatterEId: void 0 === rx || null === rx ? void 0 : String(rx),
          chatterObjectsToReplay: vx
        }
      }((0, tx.b)(xx.payload));
      null !== Ex && px.l.ap("chat", Ex, !0)
    })), (0, Qx.g)(ax.ic.ChatRemoved, (xx => {
      if (xx.payloadKind === Rx.tc.Msgpack) {
        const {
          chatMsgId: Ex
        } = (0, tx.b)(xx.payload);
        px.l.ap("chatRemoved", Ex, !0)
      }
    }));
    const nx = {
      chatReceived: (wx = function(xx) {
        var Ex, Hx, Kx;
        return {
          id: xx,
          name: null !== (Ex = bx.f.getName(xx)) && void 0 !== Ex ? Ex : null,
          local: (0, Ax.g)() === xx,
          profileEffect: null !== (Hx = null === (Kx = (0, bx.g)(xx)) || void 0 === Kx ? void 0 : Kx.profileEffect) && void 0 !== Hx ? Hx : null
        }
      }, (0, hx.c)("chat", (xx => {
        let {
          serverChatMsgId: Ex,
          worldCodeLineId: Hx,
          content: Kx,
          chatterEId: rx,
          chatterObjectsToReplay: vx
        } = xx;
        return {
          serverChatMsgId: null !== Ex && void 0 !== Ex ? Ex : null,
          worldCodeLineId: null !== Hx && void 0 !== Hx ? Hx : null,
          content: Kx,
          author: rx ? wx(rx) : null,
          hiddenFromReplay: !0 === vx
        }
      }))),
      chatRemoved: Sx
    };
    var wx;
    const Dx = {
      sendChatMessage(xx) {
        var Ex, Hx;
        let {
          TT: Kx,
          channelName: rx
        } = xx;
        return null !== (Ex = null === (Hx = (0, Bx.i)()) || void 0 === Hx ? void 0 : Hx.clientApi.sendChat(Kx, rx)) && void 0 !== Ex && Ex
      }
    };
    var Fx = Hx(873),
      Xx = Hx(42067),
      qx = Hx(2391);
    const gx = [0, 0, 0],
      Vx = {
        codeBlockClickable(xx) {
          var Ex;
          const Hx = (0, Bx.i)();
          if (null === Hx || void 0 === Hx || !Hx.isSessionLive) return !1;
          const Kx = Hx.api;
          if (0 !== (Xx.y.playerFlags(Kx.apiView, 0) & Xx.xd.Crouching)) return !1;
          const rx = Kx.queries.directorEntity(Kx.localId) >= Xx.tb.BYTES ? Kx.memoryData(Kx.scratch(), Xx.tb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === rx) return !1;
          for (let vx = 0; vx < 3; vx++) gx[vx] = Xx.tb.feet(rx, 0, vx);
          return gx[1] += Xx.tb.eyeHeight(rx, 0),
            function(xx, Ex, Hx) {
              return (0, qx.o)(xx, Ex) < Hx
            }(gx, xx, null !== (Ex = cx.d.get("blockReach")) && void 0 !== Ex ? Ex : Fx.f.cP)
        }
      },
      Ix = {
        clickCodeBlock(xx) {
          var Ex;
          null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.clickCodeBlock(xx)
        }
      };
    var lx = Hx(42086),
      yx = Hx(42415),
      Ux = Hx(742);
    const kx = ["description", "label"];
    var Mx = Hx(7136),
      Jx = Hx(42100),
      ex = Hx(42079),
      mx = Hx(42103);

    function Lx(xx) {
      if (null === xx) return null;
      const Ex = [];
      for (const Hx of xx) {
        const xx = Object.keys(Hx)[0];
        if ("Rx" === xx) {
          const {
            str: xx,
            style: Kx,
            clickableUrl: rx
          } = Hx.Rx, vx = Object.keys(xx)[0], Bx = xx[vx];
          "string" !== vx && "styledEntityName" !== vx && "styledTranslatedText" !== vx || Ex.push({
            str: Bx,
            style: Kx,
            clickableUrl: rx
          })
        } else Ex.push(Hx[xx])
      }
      return Ex
    }
    const Ox = {
      screenPos(xx) {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = (0, Bx.i)()) || void 0 === Hx ? void 0 : Hx.renderFrame.projectWorldPosToScreenPos(xx)) && void 0 !== Ex ? Ex : {
          x: 0,
          y: 0
        }
      }
    };
    let Wx = !1;

    function ix() {
      Wx || (Wx = !0, (0, Qx.g)(ax.ic.ProgressBarUpdate, (xx => {
        const Ex = (0, mx.h)(xx);
        (0, mx.b)(Ex) && px.l.ap("progressBarUpdate", Ex, !0)
      })), (0, Qx.g)(Jx.u, (xx => {
        const Ex = (0, mx.f)(Jx.u, xx);
        Ex && px.l.ap("middleScreenBarInitiate", {
          duration: Ex.VH,
          IH: Ex.IH,
          horizBarRemOffset: Ex.lH
        }, !0)
      })), (0, Qx.g)(ax.ic.RemoveMiddleScreenBar, (() => {
        px.l.ap("middleScreenBarRemove")
      })), (0, Qx.g)(Jx.$, (xx => {
        const Ex = (0, mx.f)(Jx.$, xx);
        if (Ex) {
          var Hx;
          const xx = Ex.ox ? null === (Hx = (0, Bx.i)()) || void 0 === Hx ? void 0 : Hx.renderFrame.projectDirectionToScreenPos(Ex.ox) : void 0;
          px.l.ap("sendHitmarker", {
            kx: Ex.kx,
            screenPos: xx
          }, !0)
        }
      })), (0, Qx.g)(Jx.fb, (xx => {
        const Ex = (0, mx.f)(Jx.fb, xx);
        if (Ex) {
          const {
            id: xx,
            position: Hx,
            style: Kx,
            AK: rx,
            QK: vx
          } = Ex;
          px.l.ap("setDirectionArrow", {
            id: xx,
            position: Hx,
            style: Kx,
            text: Lx(rx),
            QK: vx
          }, !0)
        }
      })), (0, Qx.g)(Jx.d, (xx => {
        const Ex = (0, mx.f)(Jx.d, xx);
        Ex && px.l.ap("clearDirectionArrow", {
          id: Ex.id
        }, !0)
      })), (0, Qx.g)(Jx.o, (xx => {
        const Ex = (0, mx.f)(Jx.o, xx);
        Ex && px.l.ap("flyingMiddleMessage", {
          content: Lx(Ex.ux),
          bx: Ex.bx,
          Qx: Ex.Qx
        }, !0)
      })), (0, Qx.g)(ax.ic.WorldVariation, (xx => {
        const Ex = (0, mx.h)(xx);
        if ("string" === typeof Ex) {
          const xx = Ex === Ux.f ? null : {
            message: `Currently loaded as variation: ${Ex}`,
            type: "Warning"
          };
          px.l.ap("showPermanentBottomMessage", xx, !0)
        }
      })), (0, Qx.g)(Jx.G, (xx => {
        const Ex = (0, mx.f)(Jx.G, xx);
        Ex && function(xx, Ex) {
          const {
            type: Hx,
            params: Kx
          } = function(xx) {
            const Ex = xx.type;
            return {
              type: Ex,
              params: xx[Ex]
            }
          }(Ex), rx = {
            ...Kx
          };
          for (const vx of kx) rx[vx] && (rx[vx] = Lx(rx[vx]));
          Mx.e.queueQTE(xx, Hx, rx).getResult().then((Ex => {
            var Hx;
            "boolean" === typeof Ex && (null === (Hx = (0, Bx.i)()) || void 0 === Hx || Hx.send(ex.d.QteResponse, {
              qteId: xx,
              qteResponse: Ex
            }))
          }))
        }(Ex.id, Ex.zr)
      })), (0, Qx.g)(Jx.V, (xx => {
        const Ex = (0, mx.f)(Jx.V, xx);
        "number" === typeof Ex && Mx.e.cancelQTE(Ex)
      })), (0, Qx.d)((() => {
        Mx.e.reset()
      })), (0, Qx.f)((() => {
        Mx.e.reset()
      })), (0, Qx.g)(ax.ic.EditItemCraftingRecipes, (xx => {
        const Ex = (0, mx.h)(xx);
        (0, mx.b)(Ex) && px.l.ap("craftingRecipesEdited", {
          itemName: Ex.craftingRecipeItemName,
          recipesForItem: Ex.recipesForItem
        })
      })), (0, Qx.g)(Jx.U, (xx => {
        const Ex = (0, mx.f)(Jx.U, xx);
        Ex && px.l.ap("craftingRecipesEdited", {
          itemName: Ex.tK,
          recipesForItem: []
        })
      })))
    }
    var zx = Hx(25);
    const Nx = [{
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

    function Cx(xx) {
      return Xx.y.playerFlags(xx.api.apiView, 0)
    }
    const sx = {
        freeCamera: (0, Ax.d)((xx => () => {
          const Ex = xx.isSessionLive && 0 !== (Cx(xx) & Xx.xd.FreeCamMoves),
            Hx = xx.freeCameraAllowed() && null === zx.d.get("scriptedCameraFacing");
          return Nx[(Hx ? 2 : 0) + (Ex ? 1 : 0)]
        }), Nx[0], (xx => (0, vx.x)(xx)))
      },
      xE = {
        setFreeCameraMovesFly: xx => {
          var Ex;
          null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.setFreeCameraMovesFly(xx)
        }
      },
      EE = {
        freeCameraPos: () => {
          const xx = (0, Bx.i)();
          return null !== xx && void 0 !== xx && xx.isSessionLive && xx.renderFrame.hasView && 0 !== (Cx(xx) & Xx.xd.FreeCam) ? xx.renderFrame.cameraPosition : null
        }
      };
    var HE = Hx(2407);
    let KE = !1,
      rE = !1;

    function vE() {
      const xx = (0, Bx.i)();
      if (null === xx || void 0 === xx || !xx.isSessionLive) return void(KE = !1);
      const Ex = 0 !== (Xx.y.playerFlags(xx.api.apiView, 0) & Xx.xd.FreeCam);
      Ex !== KE && (KE = Ex, function(xx) {
        var Ex, Hx;
        const Kx = (0, HE.l)(null !== (Ex = null === (Hx = HE.v.toggleFreeCam) || void 0 === Hx ? void 0 : Hx[0]) && void 0 !== Ex ? Ex : null);
        px.l.ap("showBottomMessage", {
          message: `Free Camera ${xx?"Enabled":"Disabled"}${Kx?` - Press ${Kx} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(Ex))
    }
    var BE = Hx(468),
      oE = Hx(41257);
    var fE = Hx(42421),
      cE = Hx(42423),
      TE = Hx(42121);
    const pE = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let hE = "off";

    function PE(xx) {
      var Ex;
      return null === xx ? null : {
        label: null !== (Ex = (0, cE.d)(xx, "interactionPrompt")) && void 0 !== Ex ? Ex : null
      }
    }
    const ZE = new Map([
      [Xx.pc.Open, {
        label: ux.open
      }],
      [Xx.pc.Close, {
        label: ux.close
      }],
      [Xx.pc.Milk, {
        label: ux.milk
      }],
      [Xx.pc.Shear, {
        label: ux.shear
      }],
      [Xx.pc.Tame, {
        label: ux.tame
      }],
      [Xx.pc.Feed, {
        label: ux.feed
      }],
      [Xx.pc.Ride, {
        label: ux.ride
      }]
    ]);
    class jE {
      constructor() {
        this.target = pE, this.fT = Xx.Xc, this.optionName = null, this.pickaxe = new dx
      }
      read(xx) {
        var Ex;
        const Hx = Xx.y.targetBlockId(xx.api.apiView, 0);
        Hx !== this.fT && (this.fT = Hx, this.optionName = Hx === Xx.Xc ? null : `${xx.tables.getMetaInfo(Hx).rootName}CrosshairText`);
        const Kx = null === this.optionName ? null : null !== (Ex = xx.tables.getClientOption(this.optionName)) && void 0 !== Ex ? Ex : null;
        this.pickaxe.update(function(xx, Ex) {
          var Hx, Kx, rx;
          if (0 === (Xx.y.playerFlags(xx.api.apiView, 0) & Xx.xd.Breaking) || Ex === Xx.Xc || 0 === Ex) return null;
          const {
            tables: vx
          } = xx;
          if (!0 === vx.getClientOption("creative")) return null;
          const Bx = vx.nameOfId(Ex),
            ox = null === (Hx = xx.items.held()) || void 0 === Hx ? void 0 : Hx.name,
            fx = null !== (Kx = vx.getItemStat(Bx, "harvestLevel")) && void 0 !== Kx ? Kx : 0;
          return (0, BE.Pc)({
            blockHarvestType: vx.getDefaultItemStat(Bx, "harvestType"),
            blockHarvestLevel: vx.getDefaultItemStat(Bx, "harvestLevel"),
            harvestLevel: fx,
            heldToolType: void 0 === ox ? void 0 : vx.getDefaultItemStat(ox, "harvests"),
            heldToolLevel: void 0 === ox ? void 0 : vx.getDefaultItemStat(ox, "level")
          }) && null !== (rx = oE.p[fx]) && void 0 !== rx ? rx : null
        }(xx, Hx)), xx.watchPromptPick(hE);
        const rx = "touch" === hE ? function(xx) {
          var Ex;
          const Hx = xx.interactLabel;
          return Hx === Xx.pc.Entity ? PE(xx.promptEntity) : Hx === Xx.pc.TameWith ? {
            label: (Kx = xx.tables.nameOfId(xx.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: Kx
            }])
          } : null !== (Ex = ZE.get(Hx)) && void 0 !== Ex ? Ex : null;
          var Kx
        }(xx) : PE(xx.promptEntity);
        return this.target = (0, hx.n)(this.target, {
          interactPrompt: rx,
          blockText: Kx,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let YE = null;
    const SE = {
        current: () => {
          var xx, Ex;
          return null !== (xx = null === (Ex = YE) || void 0 === Ex ? void 0 : Ex.target) && void 0 !== xx ? xx : pE
        },
        watch: xx => {
          const Ex = new jE;
          YE = Ex;
          const Hx = (0, Ax.k)((Hx => {
            let Kx = Ex.read(Hx);
            xx(Kx);
            const rx = (0, vx.z)((() => {
              const rx = Ex.read(Hx);
              rx !== Kx && (Kx = rx, xx(rx))
            }));
            return () => {
              rx(), Hx.watchPromptPick("off")
            }
          }));
          return () => {
            Hx(), YE === Ex && (YE = null)
          }
        }
      },
      dE = new fE.e(fE.b);
    const GE = {
        health: Px,
        aura: Yx,
        hotbar: TE.c.states.hotbar,
        heldItemAim: TE.c.states.heldItemAim,
        crouching: (0, Ax.d)((xx => function(xx) {
          const Ex = () => 0 !== (Xx.y.playerFlags(xx.apiView, 0) & Xx.xd.Crouching);
          return {
            current: Ex,
            watch(xx) {
              let Hx = Ex();
              return (0, vx.x)((() => {
                const Kx = Ex();
                Kx !== Hx && (Hx = Kx, xx(Kx))
              }))
            }
          }
        }(xx.api).current), !1, (xx => (0, vx.x)(xx))),
        flight: (0, Ax.d)((xx => () => function(xx) {
          const Ex = Xx.y.playerFlags(xx.apiView, 0);
          return jx(0 !== (Ex & Xx.xd.CanFly), 0 !== (Ex & Xx.xd.Flying))
        }(xx.api)), jx(!1, !1), (xx => (0, vx.x)(xx))),
        gliderBoostFuel: (0, Ax.d)((xx => () => Xx.y.gliderBoostFuel(xx.api.apiView, 0)), 0, (xx => (0, vx.x)(xx))),
        crosshairTarget: SE
      },
      uE = {
        hotbarSlotRequested: TE.c.events.hotbarSlotRequested,
        hotbarScrolled: TE.c.events.hotbarScrolled,
        numberKeyPressed: TE.c.events.numberKeyPressed,
        shotDamageToShow: (aE = xx => !0 === (0, cE.d)(xx, "showDamageAmounts"), {
          watch: xx => (0, px.p)("shotPlayer", (Ex => {
            let {
              playerId: Hx,
              damage: Kx,
              wasCrit: rx,
              distance: vx
            } = Ex;
            aE(Hx) && xx({
              damage: Kx,
              wasCrit: rx,
              distance: vx
            })
          }))
        })
      };
    var aE;
    const RE = {
        selectHotbarSlot: TE.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: xx => {
          hE = xx
        }
      },
      tE = {
        momentumFrac: function() {
          var xx, Ex, Hx;
          const Kx = (0, Bx.i)(),
            rx = null === Kx || void 0 === Kx || null === (xx = Kx.items.held()) || void 0 === xx || null === (Ex = xx.attributes) || void 0 === Ex || null === (Hx = Ex.customAttributes) || void 0 === Hx ? void 0 : Hx.enchantments;
          if (null === Kx || null === rx || void 0 === rx || !rx.Momentum) return dE.reset(), 0;
          const vx = Kx.api.apiView,
            ox = 0 !== (Xx.y.playerFlags(vx, 0) & Xx.xd.Breaking);
          return dE.read(performance.now(), ox, Xx.y.momentumFrac(vx, 0))
        }
      };
    var AE = Hx(42071);
    const bE = {
      lobbyManage(xx) {
        var Ex;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.send(ex.d.LobbyManage, xx)
      }
    };
    var QE = Hx(759),
      nE = Hx(40465),
      wE = Hx(11486),
      DE = Hx(1987),
      FE = Hx(3998),
      XE = Hx(7160);
    let qE = !1;

    function gE(xx) {
      qE = xx
    }

    function VE() {
      "inGame" !== zx.d.get("gameState") || (0, DE.r)() || px.l.ap("ctrlCrouchWithoutFullscreen")
    }
    let IE = !1;
    const lE = {
        OpenEmoteWheel: () => {
          gE(!0), IE = !0, queueMicrotask((() => {
            IE && (IE = !1, px.l.ap("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          px.l.ap("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, nE.c)() || px.l.ap("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, nE.c)() || px.l.ap("XKeyPressed")
        },
        CtrlCrouch: VE,
        "primary-fire": () => {
          px.l.ap("mouseState", {
            Io: QE.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          px.l.ap("mouseState", {
            Io: QE.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          px.l.ap("mouseState", {
            Io: QE.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      yE = {
        OpenEmoteWheel: () => {
          gE(!1), IE ? (IE = !1, (0, wE.b)() || px.l.ap("requestEmoteWheelHoldOpen")) : px.l.ap("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: VE,
        "primary-fire": () => {
          px.l.ap("mouseState", {
            Io: QE.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          px.l.ap("mouseState", {
            Io: QE.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          px.l.ap("mouseState", {
            Io: QE.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let UE = !1;

    function kE() {
      UE || (UE = !0, (0, XE.f)((xx => {
        if ((0, rx.c)()) return;
        const Ex = (0, XE.d)(xx) ? "primary-fire" : xx.action;
        var Hx;
        if (xx.down) {
          if (0 === (xx.flags & FE.d.Synthetic)) {
            var Kx;
            null === (Kx = lE[Ex]) || void 0 === Kx || Kx.call(lE)
          }
        } else null === (Hx = yE[Ex]) || void 0 === Hx || Hx.call(yE)
      })))
    }
    var ME = Hx(452),
      JE = Hx(113),
      eE = Hx(4072),
      mE = Hx(42),
      LE = Hx(42247),
      OE = Hx(1646),
      WE = Hx(4017);
    let iE = !1;
    const zE = {
      sendCodeCollab(xx) {
        var Ex;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.send(ex.d.CodeCollab, (0, ex.s)(xx), (0, WE.j)(xx))
      }
    };
    var NE = Hx(42146),
      CE = Hx(11380);
    let sE = null,
      xH = !1,
      EH = null;

    function HH() {
      return "inGame" === zx.d.get("gameState") && !(0, nE.c)()
    }
    const KH = {
        OpenInventory: xx => {
          (0, DE.O)(xx, "inventory", (0, AE.k)())
        },
        OpenShop: xx => {
          sE && HH() && (0, DE.M)(xx, ME.l.SHOP, !sE.shopIsEmpty(cx.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: xx => {
          var Ex, Hx;
          HH() && (0, DE.Q)(xx, (0, NE.e)({
            lobbyLeaderboardInfo: cx.d.get("lobbyLeaderboardInfo"),
            lobbyManage: cx.d.get("lobbyManage")
          }), null !== (Ex = null === (Hx = sE) || void 0 === Hx ? void 0 : Hx.getClientGameLeaderboardKey()) && void 0 !== Ex ? Ex : null)
        },
        OpenTasksAndLeaderboard: xx => {
          var Ex;
          const Hx = null === (Ex = sE) || void 0 === Ex ? void 0 : Ex.getClientGameMapKey();
          Hx ? (0, DE.R)(xx, !0, Hx) : (0, DE.O)(xx, "retentionFeatures", !(!cx.d.get("_tasks") && !cx.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: eE.c,
        OpenCodeEditor: xx => {
          HH() && function(xx) {
            const Ex = (0, Bx.i)(),
              Hx = null !== Ex && void 0 !== Ex && Ex.isSessionLive ? Ex.api : null,
              Kx = Hx ? Hx.kG(Hx.localId) : null;
            (0, DE.R)(xx, null !== Kx && (0, WE.f)((0, OE.c)()), (() => {
              (0, WE.q)(Kx, "key")
            }))
          }(xx)
        },
        HideUi: () => {
          px.l.ap("showUi", !1)
        }
      },
      rH = {
        HideUi: () => {
          px.l.ap("showUi", !0)
        }
      };

    function vH() {
      xH || (xH = !0, Hx.e(202).then((() => Hx(63994))).then((xx => {
        sE = xx
      }), (xx => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", xx)
      })), (0, LE.u)((xx => {
        xx || !(0, LE.h)() || (0, JE.isMobile)() || !mE.j.getItem("disableFullscreen") || (0, DE.r)() || zx.d.set({
          openEverythingMenuName: ME.l.SETTINGS
        })
      })), (0, XE.f)((xx => {
        let {
          action: Ex,
          down: Hx,
          press: Kx
        } = xx;
        var vx, Bx;
        (0, rx.c)() || (Hx ? null === (vx = KH[Ex]) || void 0 === vx || vx.call(KH, function(xx) {
          var Ex;
          if (0 === xx || (null === (Ex = EH) || void 0 === Ex ? void 0 : Ex.press) !== xx) {
            const Ex = {
              press: xx,
              event: (0, CE.b)("inputAction")
            };
            EH = Ex, queueMicrotask((() => {
              EH === Ex && (EH = null)
            }))
          }
          return EH.event
        }(Kx)) : null === (Bx = rH[Ex]) || void 0 === Bx || Bx.call(rH))
      })))
    }

    function BH(xx) {
      let {
        taskId: Ex,
        progress: Hx
      } = xx;
      const Kx = cx.d.get("_tasks");
      null !== Kx && void 0 !== Kx && Kx[Ex] && cx.d.apply({
        _tasks: {
          ...Kx,
          [Ex]: {
            ...Kx[Ex],
            progress: Hx
          }
        }
      })
    }
    px.l.subscribe("clientTaskProgress", (xx => {
      BH(xx)
    }));
    var oH = Hx(444),
      fH = Hx(136),
      cH = Hx(1632),
      TH = Hx(1845),
      pH = Hx(40441);
    var hH = Hx(1662),
      PH = Hx(1452);
    const ZH = new Map;

    function jH() {
      px.l.ap("clearUiRequests");
      for (const xx of ZH.values()) xx.tearDownNotification();
      ZH.clear()
    }
    const YH = {
      completeTask(xx) {
        var Ex;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.send(ex.d.CompleteTask, (0, ex.w)(xx))
      },
      setServerCookie(xx) {
        var Ex;
        let {
          key: Hx,
          value: Kx
        } = xx;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.send(ex.d.GeneralCookieSet, (0, ex.D)({
          ko: Hx,
          Mo: Kx
        }))
      },
      achievementRequest(xx) {
        var Ex;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.send(ex.d.AchievementRequest, (0, ex.h)(JSON.stringify(xx)))
      },
      answerUiRequest(xx) {
        var Ex;
        let {
          id: Hx,
          Eo: Kx
        } = xx;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.send(ex.d.UiRequestResp, (0, ex.cb)({
          PT: Hx,
          ZT: Kx,
          jT: 5
        }))
      },
      chooseRewardedAd(xx) {
        var Ex;
        let {
          id: Hx,
          Eo: Kx
        } = xx;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.send(ex.d.UiRequestResponded, (0, ex.$)({
          id: Hx,
          Eo: Kx
        }))
      },
      requestLeaderboard(xx) {
        var Ex;
        let {
          category: Hx,
          timeframe: Kx,
          seeTop: rx
        } = xx;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.send(ex.d.LeaderboardRequest, {
          category: Hx,
          timeframe: Kx,
          seeTop: rx
        })
      }
    };
    let SH = !1;

    function dH() {
      SH || (SH = !0, (0, Qx.g)(Jx.i, (xx => {
        const Ex = (0, mx.f)(Jx.i, xx);
        "string" === typeof Ex && Promise.resolve().then((() => Hx(4894))).then((xx => {
          let {
            onCosmeticPackGranted: Hx
          } = xx;
          Hx(Ex)
        }))
      })), (0, Qx.g)(Jx.db, (xx => {
        const Ex = (0, mx.f)(Jx.db, xx);
        "number" === typeof Ex && px.l.ap("serverUpdating", Date.now() + Ex, !0)
      })), (0, Qx.g)(Jx.E, (xx => {
        const Ex = (0, mx.f)(Jx.E, xx);
        if ((0, mx.b)(Ex)) {
          const {
            aH: xx,
            RH: Hx
          } = Ex;
          ! function(xx) {
            let {
              aH: Ex,
              RH: Hx
            } = xx;
            const Kx = null !== Ex && void 0 !== Ex ? Ex : (0, OE.c)().gameNameWithVariation;
            (0, oH.B)(Kx) && ((0, pH.n)(), (0, cH.ib)((() => {
              console.log("Received matchmaking order from game server to game", Ex), (0, zx.i)("inGameReplay"), (0, TH.navigatePreserveSearch)((0, fH.b)(Kx, null !== Hx && void 0 !== Hx ? Hx : void 0))
            }), "video_start"))
          }({
            aH: "string" === typeof xx ? xx : null,
            RH: "string" === typeof Hx ? Hx : null
          })
        }
      })), (0, Qx.g)(ax.ic.NewUiRequest, (xx => {
        const Ex = (0, mx.h)(xx);
        (0, mx.b)(Ex) && "number" === typeof Ex.id && (0, mx.b)(Ex.clientParameters) && function(xx, Ex) {
          px.l.ap("newUiRequest", {
            id: xx,
            clientParameters: Ex
          }, !0)
        }(Ex.id, Ex.clientParameters)
      })), (0, Qx.g)(Jx.Y, (xx => {
        const Ex = (0, mx.f)(Jx.Y, xx);
        "number" === typeof Ex && function(xx) {
          px.l.ap("removeUiRequest", xx, !0);
          const Ex = ZH.get(xx);
          Ex && (Ex.tearDownNotification(), ZH.delete(xx))
        }(Ex)
      })), (0, Qx.f)(jH), (0, Qx.g)(ax.ic.UiRequestPopup, (xx => {
        const Ex = (0, mx.h)(xx);
        if ((0, mx.b)(Ex) && "number" === typeof Ex.id && ("string" === typeof Ex.text || (0, mx.b)(Ex.text) && "string" === typeof Ex.text.translationKey)) {
          const xx = Ex.id;
          ! function(xx, Ex, Hx, rx) {
            const vx = "string" === typeof Ex ? {
                translationKey: Ex
              } : Ex,
              Bx = hH.NotificationProvider.showPromptPopup({
                title: vx.translationKey,
                textOpts: {
                  title: (0, PH.j)(vx.params, Kx.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                destructive: Hx,
                unlockPointerKey: "uiRequestPopup"
              });
            ZH.set(xx, Bx), Bx.getResult().then((Ex => {
              ZH.delete(xx), "notificationTornDown" !== Ex && rx(Ex)
            }))
          }(xx, Ex.text, !0 === Ex.destructive, (Ex => {
            YH.answerUiRequest({
              id: xx,
              Eo: Ex
            })
          }))
        }
      })), (0, Qx.g)(ax.ic.TopRightHelper, (xx => {
        const Ex = (0, mx.h)(xx);
        void 0 !== Ex && px.l.ap("TopRightHelper", Ex, !0)
      })), (0, Qx.g)(ax.ic.TaskProgress, (xx => {
        const Ex = (0, mx.h)(xx);
        (0, mx.b)(Ex) && "string" === typeof Ex.taskId && "number" === typeof Ex.progress && BH({
          taskId: Ex.taskId,
          progress: Ex.progress
        })
      })))
    }
    const GH = Fx.f.BP / 2,
      uH = [GH, -GH, -GH, -GH, GH, GH, -GH, GH],
      aH = [0, 0, 0];

    function RH(xx, Ex, Hx) {
      for (let Kx = 0; Kx < xx.length; Kx += 2)
        if (xx[Kx] === Ex && xx[Kx + 1] === Hx) return !0;
      return !1
    }
    const tH = {
      blocksStandingOn: function() {
        const xx = (0, Bx.i)();
        if (null === xx) return [];
        const {
          api: Ex,
          chunks: Hx,
          tables: Kx
        } = xx;
        if (!Ex.readPosition(Ex.localId, aH)) return [];
        const [rx, vx, ox] = aH, fx = Math.ceil(vx) - 1, cx = [], Tx = [];
        for (let Bx = 0; Bx < uH.length; Bx += 2) {
          const xx = rx + uH[Bx],
            Ex = ox + uH[Bx + 1];
          if (Number.isInteger(xx) || Number.isInteger(Ex)) continue;
          const vx = Math.floor(xx),
            px = Math.floor(Ex);
          if (RH(Tx, vx, px)) continue;
          const hx = Hx.fT(vx, fx, px);
          Kx.isSolidBlockId(hx) && (Tx.push(vx, px), cx.push(Kx.nameOfId(hx)))
        }
        return cx
      },
      dropAhead: function() {
        const xx = (0, Bx.i)();
        return null !== xx && 0 !== (Xx.y.playerFlags(xx.api.apiView, 0) & Xx.xd.DropAhead)
      }
    };
    var AH = Hx(40949),
      bH = Hx(42217),
      QH = Hx(37661),
      nH = Hx(42136);
    const wH = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      DH = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function FH() {
      const xx = new Set;
      return {
        add: Ex => (xx.add(Ex), () => {
          xx.delete(Ex)
        }),
        fire() {
          for (const Ex of xx) Ex()
        }
      }
    }
    const XH = Object.freeze([]);

    function qH(xx, Ex) {
      let Hx, {
        rereads: Kx,
        followLocalId: rx
      } = Ex;
      const Bx = () => (Hx = (0, hx.n)(Hx, xx()), Hx);
      return {
        current: Bx,
        watch(xx) {
          const Ex = (0, bx.d)((Ex => {
            Kx(Ex) && xx(Bx())
          }));
          if (!rx) return Ex;
          let Hx = (0, Ax.g)();
          const ox = (0, vx.z)((() => {
            const Ex = (0, Ax.g)();
            Ex !== Hx && (Hx = Ex, xx(Bx()))
          }));
          return () => {
            Ex(), ox()
          }
        }
      }
    }
    const gH = {
        players: qH((function() {
          const xx = bx.f.ids(),
            Ex = {};
          for (const vx of xx) {
            var Hx, Kx, rx;
            Ex[vx] = {
              name: null !== (Hx = bx.f.getName(vx)) && void 0 !== Hx ? Hx : null,
              ranks: null !== (Kx = bx.f.getSetting(vx, "ranks")) && void 0 !== Kx ? Kx : XH,
              cosmetics: null !== (rx = (0, bx.g)(vx)) && void 0 !== rx ? rx : null
            }
          }
          return {
            ids: xx,
            byId: Ex,
            localId: (0, Ax.g)()
          }
        }), {
          rereads: xx => "roster" !== xx.kind || xx.members || xx.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: qH((function() {
          const xx = {};
          for (const rx of bx.f.ids()) {
            var Ex, Hx, Kx;
            xx[rx] = {
              colour: null !== (Ex = bx.f.getSetting(rx, "colorInLobbyLeaderboard")) && void 0 !== Ex ? Ex : null,
              values: null !== (Hx = bx.f.getSetting(rx, "lobbyLeaderboardValues")) && void 0 !== Hx ? Hx : null,
              tags: null !== (Kx = bx.f.getSetting(rx, "lobbyLeaderboardTags")) && void 0 !== Kx ? Kx : null
            }
          }
          return xx
        }), {
          rereads: function(xx) {
            if ("roster" !== xx.kind) return "reset" === xx.kind;
            const {
              members: Ex,
              settings: Hx
            } = xx;
            return Ex || Hx.has("colorInLobbyLeaderboard") || Hx.has("lobbyLeaderboardValues") || Hx.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      VH = {
        cosmeticsUpdated: {
          watch: xx => (0, bx.d)((Ex => {
            if ("cosmetics" !== Ex.kind) return;
            const Hx = (0, Ax.g)();
            xx(Ex.updates.map((xx => {
              let {
                QH: Ex,
                nH: Kx,
                wH: rx
              } = xx;
              return {
                local: Ex === Hx,
                nH: Kx,
                wH: rx
              }
            })))
          }))
        }
      };
    var IH = Hx(5417),
      lH = Hx(2185),
      yH = Hx(1171),
      UH = Hx(42294);
    let kH = !1,
      MH = null;
    var JH = Hx(37511);
    const eH = {
      setShopOpen(xx) {
        var Ex;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.send(ex.d.ShopMenuChanged, (0, ex.V)(xx))
      },
      buyShopItem(xx) {
        var Ex;
        let {
          categoryKey: Hx,
          itemKey: Kx,
          userInput: rx
        } = xx;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.send(ex.d.ItemBought, {
          categoryKey: Hx,
          itemKey: Kx,
          shopVersion: cx.d.get("_shopVersion"),
          userInput: rx
        })
      },
      saveBedwarsQuickBuy(xx) {
        var Ex;
        let {
          pins: Hx
        } = xx;
        null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.clientApi.sendMessageToServer(JH.c, {
          bedwarsQuickBuyPins: Hx
        })
      }
    };
    let mH = !1;
    var LH = Hx(7166);
    const OH = FE.B.LookFrozen | FE.B.ClicksSuppressed;

    function WH(xx, Ex) {
      var Hx;
      null !== (Hx = (0, Bx.i)()) && void 0 !== Hx && Hx.send(xx, Ex) || console.warn(`[bloxd-wasm-client] message ${xx} not sent: no live game or the core's command ring is full`)
    }(0, Qx.g)(Jx.ib, (xx => {
      const Ex = (0, mx.f)(Jx.ib, xx);
      void 0 !== Ex && px.l.ap("setDiscordReportKey", Ex)
    }));
    const iH = {
      ignorePlayer(xx) {
        WH(ex.d.IgnoreUser, (0, ex.F)({
          ao: xx
        }))
      },
      reportPlayer(xx) {
        let {
          playerId: Ex,
          chatMsgId: Hx,
          contextChatMsgIds: Kx,
          policy: rx,
          details: vx
        } = xx;
        WH(ex.d.UserReport, (0, ex.lb)({
          nB: Ex,
          wB: Hx,
          policy: rx,
          DB: vx,
          FB: Kx
        }))
      },
      reportWorldCodeChat(xx) {
        let {
          chatMsgId: Ex,
          policy: Hx,
          details: Kx
        } = xx;
        WH(ex.d.UserReport, (0, ex.lb)({
          nB: "",
          wB: Ex,
          policy: Hx,
          DB: Kx,
          FB: []
        }))
      },
      requestDiscordReportKey(xx) {
        WH(ex.d.ReqDiscordReportKey, (0, ex.P)(xx))
      },
      reportLobbyOrGame(xx) {
        let {
          target: Ex,
          policy: Hx,
          details: Kx
        } = xx;
        "customGame" === Ex ? WH(ex.d.CustomGameReport, (0, ex.z)({
          policy: Hx,
          DB: Kx
        })) : WH(ex.d.LobbyReport, (0, ex.G)({
          policy: Hx,
          DB: Kx
        }))
      },
      updateMyCosmetic(xx) {
        WH(ex.d.UpdateMyCosmetic, (0, ex.kb)(xx))
      },
      holdEmoteWheel(xx) {
        !xx || qE ? (0, LH.f)(OH, xx ? OH : 0) : px.l.ap("requestEmoteWheelHoldRelease")
      }
    };
    var zH = Hx(42426),
      NH = Hx(12047);
    const CH = [0, 0, 0],
      sH = [0, 0, 0],
      xK = [0, 0, 0],
      EK = {
        blockAtViewPoint(xx) {
          let {
            x: Ex,
            y: Hx
          } = xx;
          const Kx = (0, Bx.i)();
          if (null === Kx || void 0 === Kx || !Kx.renderFrame.hasView) return null;
          const {
            renderFrame: rx,
            clientApi: vx,
            api: ox
          } = Kx;
          let fx = 0;
          return function(xx, Ex, Hx, Kx, rx, vx) {
            const Bx = [Math.floor(Ex[0]), Math.floor(Ex[1]), Math.floor(Ex[2])],
              ox = [0, 0, 0],
              fx = [1 / 0, 1 / 0, 1 / 0],
              cx = [1 / 0, 1 / 0, 1 / 0];
            for (let hx = 0; hx < 3; hx++) ox[hx] = Math.sign(Hx[hx]), 0 !== ox[hx] && (cx[hx] = Math.abs(1 / Hx[hx]), fx[hx] = (Bx[hx] + (ox[hx] > 0 ? 1 : 0) - Ex[hx]) / Hx[hx]);
            let Tx = 0,
              px = Math.abs(Hx[0]) > Math.abs(Hx[1]) ? 0 : 1;
            for (Math.abs(Hx[2]) > Math.abs(Hx[px]) && (px = 2); Tx <= Kx;) {
              if (xx(Bx[0], Bx[1], Bx[2])) return rx[0] = Bx[0], rx[1] = Bx[1], rx[2] = Bx[2], vx[0] = 0, vx[1] = 0, vx[2] = 0, vx[px] = -ox[px], !0;
              px = fx[0] < fx[1] ? 0 : 1, fx[2] < fx[px] && (px = 2), Tx = fx[px], Bx[px] += ox[px], fx[px] += cx[px]
            }
            return !1
          }(((xx, Ex, Hx) => (fx = vx.getBlockId(xx, Ex, Hx), 0 !== fx)), rx.cameraPosition, function(xx, Ex, Hx, Kx) {
            const rx = 2 * Ex - 1,
              vx = 1 - 2 * Hx,
              Bx = xx(0) - rx * xx(3),
              ox = xx(4) - rx * xx(7),
              fx = xx(8) - rx * xx(11),
              cx = xx(1) - vx * xx(3),
              Tx = xx(5) - vx * xx(7),
              px = xx(9) - vx * xx(11);
            Kx[0] = ox * px - fx * Tx, Kx[1] = fx * cx - Bx * px, Kx[2] = Bx * Tx - ox * cx;
            const hx = Kx[0] * xx(3) + Kx[1] * xx(7) + Kx[2] * xx(11) < 0 ? -1 : 1,
              Px = Math.hypot(Kx[0], Kx[1], Kx[2]) * hx;
            return Kx[0] /= Px, Kx[1] /= Px, Kx[2] /= Px, Kx
          }((xx => Xx.y.viewProj(ox.apiView, 0, xx)), Ex, Hx, CH), 128, sH, xK) ? {
            pos: [sH[0], sH[1], sH[2]],
            normal: [xK[0], xK[1], xK[2]],
            name: (0, NH.e)(fx)
          } : null
        }
      },
      HK = {
        setBlockHighlight(xx) {
          var Ex;
          null === (Ex = (0, Bx.i)()) || void 0 === Ex || Ex.setBlockHighlight(xx)
        }
      };
    var KK = Hx(2442),
      rK = Hx(42432),
      vK = Hx(42278),
      BK = Hx(42435),
      oK = Hx(2571),
      fK = Hx(891);
    const cK = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      TK = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * cK.fallbackRem,
        asked: new Set
      },
      pK = 2e3,
      hK = 4;
    let PK = [],
      ZK = !1,
      jK = !1,
      YK = !1;
    const SK = new Set,
      dK = [];
    let GK = 0,
      uK = null;

    function aK() {
      return ZK && (0, rK.h)()
    }

    function RK() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kx.gameBridge.latest("inventory");
      if (YK && !jK) {
        for (const Hx of xx.player) {
          var Ex;
          if (null !== Hx) tK(null !== (Ex = Hx.icon) && void 0 !== Ex ? Ex : Hx.name, cK)
        }
        for (const xx of [...Xx.N, ...PK]) tK(xx, TK);
        bK()
      }
    }

    function tK(xx, Ex) {
      Ex.asked.has(xx) || SK.has(xx) || ("model" === Kx.gameBridge.lookup("itemIcon", xx).kind ? (Ex.asked.add(xx), dK.push({
        name: xx,
        slot: Ex
      })) : SK.add(xx))
    }

    function AK(xx) {
      PK = xx, RK()
    }

    function bK() {
      !YK || jK || null !== uK || 0 === dK.length || GK >= hK || (uK = (0, fK.e)((() => {
        uK = null;
        const xx = dK.shift();
        void 0 !== xx && YK && (GK++, async function(xx, Ex) {
          var Hx, rx;
          if (await (0, rK.l)(), !YK) return void Ex.asked.delete(xx);
          if (!(0, rK.h)()) return void(jK = !0);
          const vx = window.devicePixelRatio,
            Bx = null !== (Hx = null === (rx = document.querySelector(Ex.icon)) || void 0 === rx ? void 0 : rx.getBoundingClientRect().width) && void 0 !== Hx ? Hx : 0,
            ox = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            fx = Math.round((Bx > 0 ? Bx : Ex.fallbackRem * ox) * vx);
          try {
            await Kx.gameBridge.query("blockIcon", {
              name: xx,
              size: fx,
              lineWidth: (0, oK.b)(vx)
            }) || Ex.asked.delete(xx)
          } catch {
            Ex.asked.delete(xx)
          }
        }(xx.name, xx.slot).finally((() => {
          GK--, bK()
        })), bK())
      }), {
        timeoutMs: pK
      }))
    }
    var QK = Hx(39928),
      nK = Hx(42439),
      wK = Hx(42445),
      DK = Hx(5728),
      FK = Hx(5731);
    let XK = null,
      qK = null;

    function gK(xx) {
      const Ex = xx.startsWith(FK.j),
        [Hx, Kx = Hx, rx = Hx] = (Ex ? xx.slice(FK.j.length) : xx).split(FK.i);
      return {
        top: Hx,
        left: Kx,
        right: rx,
        half: Ex
      }
    }

    function VK(xx) {
      const Ex = null === XK ? void 0 : (0, DK.b)(xx),
        Hx = void 0 === Ex ? 0 : XK.codes[Ex];
      return 0 === Hx ? void 0 : XK.pool[Hx - 1]
    }
    var IK = Hx(5720);
    let lK = null,
      yK = null;
    let UK = null,
      kK = null;

    function MK(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = kK) || void 0 === Hx ? void 0 : Hx.drawnBlockModelIconUrl(xx)) && void 0 !== Ex ? Ex : null
    }
    var JK = Hx(39900),
      eK = Hx(39917);
    const mK = "item:";
    let LK = null,
      OK = null,
      WK = null,
      iK = null,
      zK = !1,
      NK = !1;

    function CK() {
      return NK || (NK = !0, (UK ??= Hx.e(4).then((() => Hx(64014))).then((xx => (kK = xx, !0)), (xx => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", xx), !1))), UK).then((xx => {
        xx && (0, KK.b)()
      }))), WK ??= Promise.all([(0, IK.h)(), (qK ??= Hx.e(1).then((() => Hx(64004))).then((xx => {
        let {
          BLOCK_FACE_RUNS: Ex,
          BLOCK_FACES: Hx,
          MAX_FACE_ITEM_ID: Kx
        } = xx;
        XK = {
          codes: (0, FK.y)(Ex, Kx + 1),
          pool: Hx.split(FK.t).map(gK)
        }
      }), (xx => {
        throw qK = null, xx
      })), qK), (0, eK.e)(), Hx.e(260).then((() => Hx(37493)))]).then((xx => {
        let [, , Ex, Hx] = xx;
        Ex.followBundledTextures(), LK = Ex, OK = Hx, (0, KK.b)()
      }), (xx => {
        WK = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", xx)
      })), WK
    }

    function sK(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = (0, JK.k)()) || void 0 === Hx ? void 0 : Hx.textureUrl(xx)) && void 0 !== Ex ? Ex : LK.itemSpriteUrl(xx)
    }

    function xr(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = (0, JK.k)()) || void 0 === Hx ? void 0 : Hx.textureUrl(xx)) && void 0 !== Ex ? Ex : LK.blockTextureUrl(xx)
    }

    function Er(xx) {
      var Ex;
      return null !== (Ex = (0, IK.e)(xx)) && void 0 !== Ex ? Ex : xx
    }

    function Hr(xx) {
      const Ex = (0, JK.k)();
      return null !== Ex && (null !== Ex.textureUrl(Er(xx)) || function(xx) {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = kK) || void 0 === Hx ? void 0 : Hx.blockModelIconModels(xx)) && void 0 !== Ex ? Ex : [xx]
      }(xx).some((xx => null !== Ex.modelUrl(xx))))
    }

    function Kr(xx, Ex) {
      var Hx, Kx, rx;
      return null !== (Hx = null !== (Kx = null !== (rx = xr(xx)) && void 0 !== rx ? rx : null === Ex || void 0 === Ex ? void 0 : Ex.rotated[xx]) && void 0 !== Kx ? Kx : null === Ex || void 0 === Ex ? void 0 : Ex.animated[xx]) && void 0 !== Hx ? Hx : LK.notFoundUrl()
    }

    function rr(xx) {
      return void 0 !== (0, DK.b)(xx) ? xx : /^[1-9][0-9]*$/.test(xx) ? (0, DK.c)(Number(xx)) : void 0
    }

    function vr(xx) {
      var Ex;
      if (xx.startsWith(mK)) {
        var Hx;
        const Ex = (0, IK.e)(xx.slice(5));
        return null !== (Hx = void 0 === Ex ? null : sK(Ex)) && void 0 !== Hx ? Hx : LK.notFoundUrl()
      }
      return null !== (Ex = LK.particleUrl(xx)) && void 0 !== Ex ? Ex : LK.notFoundUrl()
    }

    function Br(xx, Ex) {
      return "StairsBlock" === xx ? xx : Ex ? "SlabBlock" : "CubeBlock"
    }
    const or = {
        async blockIcon(xx) {
          var Ex;
          let {
            name: Kx,
            size: rx,
            lineWidth: vx
          } = xx;
          await CK();
          const Bx = null !== (Ex = rr(Kx)) && void 0 !== Ex ? Ex : Kx,
            ox = function(xx, Ex, Hx) {
              return null !== kK && kK.hasBlockModelIcon(xx) ? kK.getBlockModelIconUrl(xx, Ex, Hx) : null
            }(Bx, rx, vx);
          if (null !== ox) return ox;
          const fx = VK(Bx),
            cx = (0, DK.b)(Bx),
            Tx = void 0 === cx || null === OK ? void 0 : OK.itemTypeNameOf(cx);
          if (null === LK || void 0 === fx) return "";
          const px = [fx.top, fx.left, fx.right].some((xx => null === xr(xx))),
            hx = px ? await (iK ??= Hx.e(10).then((() => Hx(37714))).then((xx => (zK && (zK = !1, (0, KK.b)()), {
              rotated: xx.rotatedBlockTextures,
              animated: xx.animatedBlockTextures
            })), (xx => (iK = null, zK = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", xx), null))), iK) : null;
          if (px && null === hx) return "";
          const Px = {
              top: Kr(fx.top, hx),
              left: Kr(fx.left, hx),
              right: Kr(fx.right, hx),
              itemType: Br(Tx, fx.half)
            },
            Zx = (0, JK.g)(),
            jx = 0 === Zx ? Bx : `${Bx}#${Zx}`;
          return (await (lK ??= Hx.e(2).then((() => Hx(64012))).then((xx => (yK = xx, xx)), (xx => {
            throw lK = null, xx
          })), lK)).drawBlockIconUrl(jx, rx, vx, (() => Px))
        }
      },
      fr = {
        itemIcon: function(xx) {
          var Ex, Hx, rx, vx;
          if (null === LK) return CK(), Kx.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(xx);
          if ((0, nK.f)(xx)) return {
            kind: "icon",
            url: null !== (Hx = null !== (rx = null === (vx = (0, JK.k)()) || void 0 === vx ? void 0 : vx.textureUrl(xx)) && void 0 !== rx ? rx : LK.ingameIconUrl(xx)) && void 0 !== Hx ? Hx : LK.notFoundUrl()
          };
          if (xx.startsWith(nK.c)) return {
            kind: "icon",
            url: vr(xx.slice(nK.c.length))
          };
          if (0 === (0, DK.g)()) return (0, wK.c)(), Kx.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(xx);
          const Bx = null !== (Ex = rr(xx)) && void 0 !== Ex ? Ex : xx,
            ox = (0, DK.b)(Bx),
            fx = void 0 === ox ? void 0 : OK.itemTypeNameOf(ox);
          if (void 0 !== VK(Bx)) return {
            kind: "drawnBlock"
          };
          const cx = function(xx) {
            var Ex;
            return null !== (Ex = sK(Er(xx))) && void 0 !== Ex ? Ex : LK.notFoundUrl()
          }(Bx);
          if (function(xx) {
              return null !== kK && kK.hasBlockModelIcon(xx)
            }(Bx) && !Hr(Bx)) return {
            kind: "model",
            url: cx,
            drawn: MK(Bx)
          };
          if ("Gun" === fx) return {
            kind: "gun",
            url: cx
          };
          if (void 0 !== ox && "GrayscaleArmour" === OK.itemTypeOf(ox) || Object.hasOwn(QK.c, Bx)) {
            var Tx;
            const Ex = null !== (Tx = (0, QK.e)(xx)) && void 0 !== Tx ? Tx : (0, QK.e)(Bx);
            if (Ex) return {
              kind: "item",
              url: cx,
              tint: Ex
            }
          }
          return {
            kind: "item",
            url: cx
          }
        },
        hasIcon: function(xx) {
          return void 0 !== rr(xx) || (0, nK.f)(xx) || xx.startsWith(nK.c)
        },
        isItemName: function(xx) {
          return void 0 !== rr(xx)
        }
      };

    function cr() {
      (0, Kx.installPageSources)({
        commands: {
          ...Kx.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: vK.o,
          prewarmCreativeIcons: AK
        },
        queries: or,
        lookups: {
          ...Kx.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...fr,
          oR: vK.f,
          drawCallStats: BK.i,
          iconsDrawAhead: aK
        }
      }), (0, KK.b)(), CK(), (0, JE.isWebKit)() || (0, rK.l)(), ZK || (ZK = !0, px.l.subscribe("gameJoined", (() => {
        var xx;
        YK = !1, null === (xx = uK) || void 0 === xx || xx(), uK = null;
        for (const {
            name: Ex,
            slot: Hx
          }
          of dK.splice(0)) Hx.asked.delete(Ex)
      })), px.l.subscribe("gamePlayable", (() => {
        YK = !0, RK()
      })), Kx.gameBridge.subscribe("inventory", RK), Kx.gameBridge.subscribe("itemIconsVersion", (() => {
        SK.clear(), RK()
      })))
    }
    var Tr = Hx(730),
      pr = Hx(42452);

    function hr(xx) {
      return xx.map(Math.floor).join(" ")
    }

    function Pr(xx) {
      return null === xx.amount || 1 === xx.amount ? xx.name : `${xx.amount} ${xx.name}`
    }
    var Zr = Hx(42139);

    function jr(xx) {
      var Ex, Hx, Kx;
      if (!xx) return Zr.f;
      const rx = xx.playerFeet();
      if (!rx) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: vx,
        heldSlot: Bx
      } = xx.inventory();
      return function(xx) {
        const Ex = [];
        null !== xx.game && Ex.push(`Game: ${xx.game}.`);
        const Hx = null === xx.health ? "" : `, health ${Math.round(xx.health)}${null===xx.maxHealth?"":` of ${Math.round(xx.maxHealth)}`}`;
        Ex.push(`The player (the creator) stands at ${hr(xx.position)}${Hx}, ${xx.creative?"in":"not in"} creative mode.`);
        const Kx = xx.slots[xx.heldSlot];
        Ex.push(Kx ? `Holding (slot ${xx.heldSlot}): ${Pr(Kx)}.` : `Holding nothing (slot ${xx.heldSlot} is empty).`);
        const rx = xx.slots.flatMap(((xx, Ex) => xx ? [`slot ${Ex}: ${Pr(xx)}`] : []));
        Ex.push(rx.length > 0 ? `Inventory: ${rx.join(", ")}.` : "Inventory: empty.");
        const vx = Ex => Math.hypot(Ex.position[0] - xx.position[0], Ex.position[1] - xx.position[1], Ex.position[2] - xx.position[2]),
          Bx = [...xx.nearby].sort(((xx, Ex) => vx(xx) - vx(Ex)));
        if (0 === Bx.length) Ex.push("No other players or mobs are near enough to see.");
        else {
          Ex.push("Near them, nearest first:");
          for (const xx of Bx.slice(0, 20)) {
            const Hx = "player" === xx.kind ? `player "${xx.name||"?"}"` : xx.name && xx.name !== xx.kind ? `${xx.kind} "${xx.name}"` : xx.kind,
              Kx = Math.round(vx(xx));
            Ex.push(`- ${Hx} at ${hr(xx.position)}, ${Kx} block${1===Kx?"":"s"} away`)
          }
          Bx.length > 20 && Ex.push(`- and ${Bx.length-20} more further away`)
        }
        return xx.droppedItems > 0 && Ex.push(`${xx.droppedItems} dropped item${1===xx.droppedItems?" is":"s are"} on the ground nearby.`), Ex.join("\n")
      }({
        game: null !== (Ex = (0, OE.c)().gameNameWithVariation) && void 0 !== Ex ? Ex : null,
        position: rx,
        health: null !== (Hx = cx.d.get("_health")) && void 0 !== Hx ? Hx : null,
        maxHealth: null !== (Kx = cx.d.get("_totalMaxHealth")) && void 0 !== Kx ? Kx : null,
        creative: !0 === cx.d.get("creative"),
        heldSlot: Bx,
        slots: vx,
        nearby: xx.nearby(),
        droppedItems: xx.droppedItems()
      })
    }

    function Yr(xx) {
      if (null === xx || void 0 === xx || !xx.isCoreRunning) return null;
      const {
        api: Ex,
        chunks: Hx,
        items: Kx,
        tables: rx
      } = xx;
      return {
        playerFeet() {
          const xx = Ex.kG(Ex.localId);
          return null !== xx && void 0 !== xx && xx.every(Number.isFinite) ? xx : null
        },
        chunkBlocks: xx => Hx.isLoaded(xx[0], xx[1], xx[2]) ? (xx, Ex, Kx) => Hx.fT(xx, Ex, Kx) : null,
        blockName: xx => rx.nameOfId(xx),
        inventory: () => ({
          slots: Kx.playerItems().map((xx => xx ? {
            name: xx.name,
            amount: xx.amount
          } : null)),
          heldSlot: Kx.selectedSlot
        }),
        nearby() {
          const Hx = [];
          for (let rx = 0; rx < Ex.idStr.length; rx++) {
            var Kx;
            const vx = Ex.idStr[rx],
              Bx = Ex.serverIds[rx],
              ox = Ex.kinds[rx];
            if (null === vx || Ex.isLocal(Bx) || ox >>> Xx.d !== Xx.v.Lifeform) continue;
            const fx = Ex.kG(Bx),
              cx = Tr.h[ox & Xx.f];
            fx && void 0 !== cx && Hx.push({
              kind: "Player" === cx ? "player" : cx,
              name: null !== (Kx = xx.clientApi.getEntityName(vx)) && void 0 !== Kx ? Kx : null,
              position: fx
            })
          }
          return Hx
        },
        droppedItems() {
          let xx = 0;
          for (let Hx = 0; Hx < Ex.idStr.length; Hx++) null !== Ex.idStr[Hx] && Ex.kinds[Hx] >>> Xx.d === Xx.v.Item && xx++;
          return xx
        }
      }
    }
    const Sr = {
        worldCodeAiChunk: xx => Promise.resolve(function(xx, Ex) {
          if (!xx) return Zr.d;
          const Hx = xx.playerFeet();
          if (!Hx) return "The player isn't in the world yet, so no blocks can be seen.";
          const Kx = Fx.f.lp,
            rx = (0, pr.h)(null !== Ex && void 0 !== Ex ? Ex : Hx, Kx),
            vx = xx.chunkBlocks(rx);
          return vx ? (0, pr.d)(rx, Kx, ((Ex, Hx, Kx) => {
            const rx = vx(Ex, Hx, Kx);
            return 0 === rx ? null : xx.blockName(rx).split("|")[0]
          }), Hx) : `The chunk from ${rx.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Hx.map(Math.floor).join(" ")}.`
        }(Yr((0, Bx.i)()), xx)),
        worldCodeAiGameState: () => Promise.resolve(jr(Yr((0, Bx.i)())))
      },
      dr = function(xx) {
        const Ex = FH(),
          Kx = FH(),
          rx = new Set,
          vx = new Set,
          Bx = () => {
            var Ex, Hx;
            return null !== (Ex = null === (Hx = xx.runtime()) || void 0 === Hx ? void 0 : Hx.currentViewer) && void 0 !== Ex ? Ex : null
          };
        let ox = null,
          fx = null;
        const cx = (xx, Ex) => ({
            current: xx,
            watch(Hx) {
              let Kx = xx();
              return Ex.add((() => {
                const Ex = xx();
                Ex !== Kx && (Kx = Ex, Hx(Ex))
              }))
            }
          }),
          Tx = xx => ({
            watch: Ex => (xx.add(Ex), () => {
              xx.delete(Ex)
            })
          }),
          Px = xx => {
            const Ex = Bx(),
              Hx = null === Ex || void 0 === Ex ? void 0 : Ex.view;
            Ex && Hx && Ex.seek(Math.max(0, Math.min(Hx.totalTicks - 1, Hx.zp + xx * Rx.Md)))
          },
          Zx = {
            replay: cx((() => {
              var xx;
              const Ex = Bx(),
                Hx = null !== (xx = null === Ex || void 0 === Ex ? void 0 : Ex.view) && void 0 !== xx ? xx : null;
              return null === Ex || null === Hx || Hx.state === Rx.xd.None ? (ox = null, null) : (ox = (0, hx.n)(ox, {
                id: Ex.id,
                zp: Hx.zp,
                totalTicks: Hx.totalTicks,
                dh: Rx.Md,
                playing: Hx.state === Rx.xd.Playing,
                speed: Hx.speed,
                cameraMode: Hx.cameraMode,
                freecam: "freecam" === Hx.cameraMode
              }), ox)
            }), Ex),
            replayEdits: cx((() => {
              var xx;
              const Ex = Bx(),
                Hx = null !== (xx = null === Ex || void 0 === Ex ? void 0 : Ex.view) && void 0 !== xx ? xx : null;
              return null === Ex || null === Hx || Hx.state === Rx.xd.None ? (fx = null, null) : (fx = (0, hx.n)(fx, {
                cameraKeyframes: [...Ex.keyframes],
                playbackMark: Hx.mark,
                fileName: Ex.fileName,
                unsavedChanges: Ex.unsavedChanges,
                suggestSaveAs: Ex.suggestSaveAs
              }), fx)
            }), Ex),
            replayRecorder: cx((() => {
              var Ex, Hx;
              return null !== (Ex = null === (Hx = xx.runtime()) || void 0 === Hx ? void 0 : Hx.recorder.current) && void 0 !== Ex ? Ex : nH.c.states.replayRecorder.current()
            }), Kx),
            replayVideoExporting: {
              current: bH.d,
              watch: xx => (0, px.p)("replayViewer|videoExportChanged", (() => {
                xx((0, bH.d)())
              }))
            }
          },
          jx = {
            replayUiActionRequested: Tx(vx),
            replayViewerRequested: Tx(rx)
          },
          Yx = xx => {
            for (const Ex of rx) Ex(xx)
          },
          Sx = () => {
            var Kx;
            !0 === (null === (Kx = Bx()) || void 0 === Kx ? void 0 : Kx.isOpen) && Promise.all([Hx.e(132), Hx.e(91)]).then((() => Hx(63997))).then((Hx => {
              let {
                startWasmReplayVideoExport: Kx
              } = Hx;
              return Kx({
                viewer: Bx,
                canvas: () => {
                  var Ex, Hx;
                  return null !== (Ex = null === (Hx = xx.canvas) || void 0 === Hx ? void 0 : Hx.call(xx)) && void 0 !== Ex ? Ex : null
                },
                watchViewer: Ex.add,
                requestViewer: Yx
              })
            }), (xx => {
              console.error("Couldn't load the video export", xx), hH.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((xx => {
              console.error("The video export failed", xx)
            }))
          },
          dx = {
            replayAction(xx) {
              if ((0, bH.d)()) return;
              const Ex = Bx();
              switch (xx) {
                case "replaySkipBack":
                  Px(-1);
                  break;
                case "replaySkipForward":
                  Px(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Ex && void 0 !== Ex && Ex.view && Ex.setSpeed((0, AH.j)(Ex.view.speed, "replaySpeedUp" === xx ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Ex || void 0 === Ex || Ex.addKeyframe()
              }
            },
            setReplayPlaying(xx) {
              var Ex, Hx;
              (0, bH.d)() || (xx ? null === (Ex = Bx()) || void 0 === Ex || Ex.play() : null === (Hx = Bx()) || void 0 === Hx || Hx.pause())
            },
            seekReplay(xx) {
              var Ex;
              let {
                zp: Hx,
                ignorePlaybackMark: Kx
              } = xx;
              null === (Ex = Bx()) || void 0 === Ex || Ex.seek(Hx, null !== Kx && void 0 !== Kx && Kx)
            },
            setReplayCameraMode(xx) {
              var Ex;
              null === (Ex = Bx()) || void 0 === Ex || Ex.setCameraMode(xx)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(xx) {
              var Ex;
              null === (Ex = Bx()) || void 0 === Ex || Ex.setKeyframe(xx)
            },
            moveReplayCameraKeyframe(xx) {
              var Ex;
              let {
                from: Hx,
                to: Kx
              } = xx;
              null === (Ex = Bx()) || void 0 === Ex || Ex.moveKeyframe(Hx, Kx)
            },
            deleteReplayCameraKeyframes(xx) {
              var Ex;
              let {
                start: Hx,
                end: Kx
              } = xx;
              null === (Ex = Bx()) || void 0 === Ex || Ex.deleteKeyframes(Hx, Kx)
            },
            setReplayPlaybackMark(xx) {
              var Ex;
              null === (Ex = Bx()) || void 0 === Ex || Ex.setMark(xx)
            },
            cropReplay(xx) {
              var Ex, Hx;
              let {
                start: Kx,
                end: rx
              } = xx;
              return !(0, bH.d)() && (null !== (Ex = null === (Hx = Bx()) || void 0 === Hx ? void 0 : Hx.crop(Kx, rx)) && void 0 !== Ex && Ex)
            },
            holdReplayForShaderPackFailure(xx) {
              const Ex = Bx();
              Ex && (Ex.holdForShaderPackFailure(), function(xx) {
                Promise.resolve().then((() => Hx(5269))).then((Ex => {
                  let {
                    shaderPackPage: Hx
                  } = Ex;
                  Hx.block(xx)
                })).catch((xx => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", xx)
                }))
              }(xx))
            },
            exportReplayVideo() {
              Sx()
            },
            toggleRecording() {
              var Ex;
              null === (Ex = xx.runtime()) || void 0 === Ex || Ex.recorder.toggleRecording()
            },
            saveClip() {
              var Ex;
              null === (Ex = xx.runtime()) || void 0 === Ex || Ex.recorder.saveClip()
            },
            setRecorderPrefs(Ex) {
              var Hx;
              let {
                clipping: Kx,
                clipSeconds: rx
              } = Ex;
              null === (Hx = xx.runtime()) || void 0 === Hx || Hx.recorder.setPrefs(Kx, rx)
            },
            setReplayViewerOpen(Ex) {
              var Hx;
              (0, nE.f)(Ex) && (null === (Hx = xx.runtime()) || void 0 === Hx || Hx.recorder.viewerShown(Ex))
            },
            recordFlyingMiddleText(Ex) {
              var Hx;
              let {
                content: Kx,
                bx: rx,
                angle: vx,
                Qx: Bx
              } = Ex;
              null === (Hx = xx.runtime()) || void 0 === Hx || Hx.recorder.recordFlyingText(JSON.stringify(Kx), rx, vx, Bx)
            },
            dragReplayCamera(Ex) {
              var Hx;
              let {
                dx: Kx,
                dy: rx
              } = Ex;
              null === (Hx = xx.freecam()) || void 0 === Hx || Hx.drag(Kx, rx)
            },
            moveReplayFreecam(Ex) {
              var Hx;
              null === (Hx = xx.freecam()) || void 0 === Hx || Hx.move(Ex)
            },
            holdReplayFreecamVertical(Ex) {
              var Hx;
              let {
                action: Kx,
                held: rx
              } = Ex;
              null === (Hx = xx.freecam()) || void 0 === Hx || Hx.holdVertical(Kx, rx)
            }
          },
          Gx = xx => {
            var Ex;
            const Hx = Bx(),
              Kx = null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.view) && void 0 !== Ex ? Ex : null;
            wH.has(xx) ? (xx => {
              for (const Ex of vx) Ex(xx)
            })(xx) : DH.has(xx) ? dx.replayAction(xx) : "replayPlayPause" === xx ? Hx && Kx && Kx.state !== Rx.xd.None && dx.setReplayPlaying(Kx.state !== Rx.xd.Playing) : "replayChangeCameraMode" === xx ? null === Hx || void 0 === Hx || Hx.cycleCameraMode() : "replayExit" === xx ? !0 === (null === Hx || void 0 === Hx ? void 0 : Hx.inPlayback) && (0, OE.k)((0, QH.c)()) : "replayExportVideo" === xx && Sx()
          };
        let ux = !1;
        return {
          states: Zx,
          events: jx,
          commands: dx,
          lookups: {
            replayCamera() {
              var Ex, Hx, Kx;
              return !0 !== (null === (Ex = Bx()) || void 0 === Ex ? void 0 : Ex.isOpen) ? null : null !== (Hx = null === (Kx = xx.cameraView) || void 0 === Kx ? void 0 : Kx.call(xx)) && void 0 !== Hx ? Hx : null
            },
            leaveGameReloadsPage() {
              var xx;
              return !0 === (null === (xx = Bx()) || void 0 === xx ? void 0 : xx.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var xx;
              const Hx = !0 === (null === (xx = Bx()) || void 0 === xx ? void 0 : xx.inPlayback);
              Hx !== ux && (ux = Hx, px.l.ap("connectedGameChanged")), Ex.fire()
            },
            recorderChanged: Kx.fire,
            keyDown: xx => {
              var Ex;
              switch (xx) {
                case "recordGame":
                  return void dx.toggleRecording();
                case "recordClip":
                  return void((0, nE.c)() || dx.saveClip())
              }(0, bH.d)() || ("replayViewerOpen" !== xx ? xx.startsWith("replay") && ((0, nE.c)() || !0 === (null === (Ex = Bx()) || void 0 === Ex ? void 0 : Ex.inPlayback)) && Gx(xx) : Yx("toggle"))
            }
          }
        }
      }({
        runtime: rx.n,
        cameraView: () => {
          var xx;
          const Ex = null === (xx = (0, Bx.i)()) || void 0 === xx ? void 0 : xx.renderFrame;
          if (!Ex) return null;
          const [Hx, Kx, rx] = Ex.cameraPosition, [vx, ox, fx] = Ex.cameraDirection;
          return {
            position: [Hx, Kx, rx],
            direction: [vx, ox, fx]
          }
        },
        canvas: () => {
          var xx, Ex, Hx;
          return null !== (xx = null === (Ex = (Hx = (0, vx.P)()).canvas) || void 0 === Ex ? void 0 : Ex.call(Hx)) && void 0 !== xx ? xx : null
        },
        freecam: rx.j
      }),
      Gr = {
        states: {
          ...GE,
          ...AE.j,
          ...dr.states,
          ...gH,
          ...sx
        },
        events: {
          ...uE,
          ...nx,
          ...AE.e,
          ...yx.d,
          ...zH.i,
          ...dr.events,
          ...VH,
          ...lx.g
        },
        commands: {
          ...Ix,
          ...RE,
          ...Dx,
          ...AE.d,
          ...YH,
          ...iH,
          ...lx.f,
          ...zE,
          ...dr.commands,
          ...eH,
          ...xE,
          ...HK,
          ...bE
        },
        queries: {
          ...AE.g,
          ...Sr
        },
        lookups: {
          ...tE,
          ...Ox,
          ...zH.l,
          ...dr.lookups,
          ...Vx,
          ...tH,
          ...EK,
          ...EE
        }
      };

    function ur() {
      (0, ox.e)(Qx.j), (0, rx.p)(dr.feed), (0, yx.g)(), dH(), mH || (mH = !0, (0, Qx.g)(Jx.r, (xx => {
        const Ex = (0, mx.f)(Jx.r, xx);
        (0, mx.b)(Ex) && px.l.ap("showShopFromServer", {
          toggle: Ex.Vx,
          Ix: Ex.Ix
        }, !0)
      })), (0, Qx.g)(ax.ic.OverShopInfo, (xx => {
        const Ex = (0, mx.h)(xx);
        (0, mx.b)(Ex) && px.l.ap("overShopInfo", Ex.info, !0)
      })), (0, Qx.g)(ax.ic.ShowShopTutorial, (() => {
        px.l.ap("showShopTutorial", null, !0)
      }))), kH || (kH = !0, (0, Qx.d)((() => {
        var xx;
        (0, IH.resetLeaveEvents)(), null === (xx = MH) || void 0 === xx || xx(), MH = (0, Qx.c)() ? (0, yH.onVisitSessionGameServerConnected)(Qx.c) : null, (0, Qx.c)() || px.l.FY()
      })), (0, Qx.g)(ax.ic.SetCookie, (xx => {
        const Ex = (0, mx.h)(xx),
          Hx = (0, OE.c)().gameNameWithVariation;
        (0, mx.b)(Ex) && "string" === typeof Ex.key && null !== Hx && (0, lH.setCookie)(Hx, Ex.key, Ex.value)
      })), (0, Qx.g)(ax.ic.LeaveValues, (xx => {
        const Ex = (0, mx.h)(xx);
        if ((0, mx.b)(Ex) && "string" === typeof Ex.leaveEventType) {
          const {
            leaveEventType: xx,
            category: Hx,
            subCategory: Kx,
            value: rx
          } = Ex;
          (0, IH.updateLeaveValue)({
            leaveEventType: xx,
            category: Hx,
            subCategory: Kx,
            value: rx
          })
        }
      })), (0, Qx.g)(ax.ic.CustomAnalyticsEvent, (xx => {
        const Ex = (0, mx.h)(xx);
        if ((0, mx.b)(Ex) && "string" === typeof Ex.cat1) {
          const {
            cat1: xx,
            cat2: Hx,
            cat3: Kx,
            value: rx
          } = Ex;
          (0, IH.logCustomAnalyticsEvent)({
            cat1: xx,
            cat2: Hx,
            cat3: Kx,
            value: rx
          })
        }
      })), (0, Qx.g)(ax.ic.ProgressionEvent, (xx => {
        const Ex = (0, mx.h)(xx);
        if ((0, mx.b)(Ex)) {
          const {
            type: xx,
            location1: Hx,
            location2: Kx,
            location3: rx,
            score: vx
          } = Ex;
          (0, IH.logProgressionEvent)({
            type: xx,
            location1: Hx,
            location2: Kx,
            location3: rx,
            score: vx
          })
        }
      })), (0, Qx.g)(ax.ic.ResourceEvent, (xx => {
        const Ex = (0, mx.h)(xx);
        if ((0, mx.b)(Ex)) {
          const {
            type: xx,
            resourceType: Hx,
            amount: Kx,
            category: rx,
            itemName: vx
          } = Ex;
          (0, IH.logResourceEvent)({
            type: xx,
            resourceType: Hx,
            amount: Kx,
            category: rx,
            itemName: vx
          })
        }
      })), (0, Qx.g)(ax.ic.LeaderboardResponse, (xx => {
        const Ex = (0, mx.h)(xx);
        if ((0, mx.b)(Ex)) {
          const {
            category: xx,
            timeframe: Hx,
            seeTop: Kx,
            data: rx
          } = Ex;
          px.l.ap("leaderboardResponse", {
            category: xx,
            timeframe: Hx,
            seeTop: Kx,
            data: rx
          })
        }
      })), (0, Qx.g)(Jx.x, (xx => {
        const Ex = (0, mx.f)(Jx.x, xx);
        "string" === typeof Ex && (0, UH.b)(xx.conn, Ex)
      })), (0, Qx.g)(Jx.z, (xx => {
        const Ex = (0, mx.f)(Jx.z, xx);
        "string" === typeof Ex && console.error(`[logErrorToConsole]: ${Ex}`)
      }))), ix(), (0, zH.e)(), iE || (iE = !0, (0, Qx.g)(Jx.f, (xx => {
        const Ex = (0, mx.f)(Jx.f, xx);
        void 0 !== Ex && (0, WE.t)(Ex)
      }))), vH(), kE(), rE || (rE = !0, (0, vx.x)(vE)), Kx.gameBridge.attach(Gr), cr()
    }
  },
  39917: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      e: () => ox
    });
    var Kx = Hx(39922);
    let rx = null,
      vx = null;

    function Bx() {
      return rx ??= Hx.e(84).then((() => Hx(43661))).catch((xx => {
        throw rx = null, xx
      })), rx
    }

    function ox() {
      return vx ??= Promise.all([Bx(), (0, Kx.e)()]).then((xx => {
        let [Ex] = xx;
        return Ex
      }), (xx => {
        throw vx = null, xx
      })), vx
    }
  },
  39793: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx
    });
    const Kx = {
      wait: function(xx) {
        return new Promise((Ex => {
          setTimeout(Ex, xx)
        }))
      },
      stallMs: 2e4
    };
    class rx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx;
        this.url = xx, this.options = Ex, this.timing = Hx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Ex => (this.fetchAbort === xx && (this.fetchAbort = null), Ex)))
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
      async fetchWithRetries(xx) {
        for (let Ex = 0;; Ex++) {
          const Hx = new URL(this.url);
          if (Ex > 0 && Hx.searchParams.set("cache-bust", `${Date.now()}-${Ex}`), await this.fetchWhole(Hx, xx)) return this.scriptUrl = Hx, !0;
          if (Ex >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Ex), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, Ex) {
        const Hx = new AbortController;
        let Kx;
        const rx = () => {
            clearTimeout(Kx), Kx = setTimeout((() => {
              Hx.abort()
            }), this.timing.stallMs)
          },
          vx = () => {
            Hx.abort()
          };
        Ex.addEventListener("abort", vx, {
          once: !0
        }), rx();
        try {
          var Bx;
          const Ex = await fetch(xx, {
            signal: Hx.signal
          });
          if (!Ex.ok) return !1;
          const Kx = null === (Bx = Ex.body) || void 0 === Bx ? void 0 : Bx.getReader();
          if (!Kx) return !1;
          for (;;) {
            const {
              done: xx
            } = await Kx.read();
            if (xx) return !0;
            rx()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Kx), Ex.removeEventListener("abort", vx)
        }
      }
    }
  },
  39928: (xx, Ex, Hx) => {
    function Kx(xx) {
      let Ex = vx[xx];
      const Hx = xx.split(" ");
      if (Hx.splice(Hx.length - 2, 2), Hx.length > 0) {
        const xx = Hx.join(" "),
          Kx = rx[xx];
        Kx && (Ex = Kx)
      }
      return Ex
    }
    Hx.d(Ex, {
      c: () => vx,
      e: () => Kx
    });
    const rx = {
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
      vx = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41290: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx
    });
    const Kx = {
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
  37511: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx,
      d: () => rx
    });
    const Kx = "bedwarsQuickBuy",
      rx = ["damage", "protection", "generator"]
  },
  7195: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    const Kx = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);