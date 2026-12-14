export const id = 61;
export const ids = [61];
export const modules = {
  43275: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap,
      g: () => zp,
      i: () => Tp
    });
    const Zp = 6e3;

    function Tp(pp, op) {
      return [Math.floor(pp[0] / op) * op, Math.floor(pp[1] / op) * op, Math.floor(pp[2] / op) * op]
    }

    function zp(pp) {
      const op = (null !== pp && void 0 !== pp ? pp : "").match(/-?\d+(?:\.\d+)?/g);
      return op && op.length >= 3 ? [Number(op[0]), Number(op[1]), Number(op[2])] : null
    }

    function Op(pp, op) {
      return pp === op ? String(pp) : `${pp}-${op}`
    }

    function Dp(pp, op, gp, Zp) {
      const Tp = [];
      let zp = new Map;
      for (let Op = pp[2]; Op < pp[2] + op; Op++) {
        const Dp = new Map;
        let ap = pp[0];
        for (; ap < pp[0] + op;) {
          const Tp = Zp(ap, gp, Op);
          let Bp = ap;
          for (; Bp + 1 < pp[0] + op && Zp(Bp + 1, gp, Op) === Tp;) Bp++;
          if (null !== Tp) {
            const pp = `${ap} ${Bp} ${Tp}`,
              op = zp.get(pp);
            op ? (op.z1 = Op, zp.delete(pp), Dp.set(pp, op)) : Dp.set(pp, {
              x0: ap,
              x1: Bp,
              z0: Op,
              z1: Op,
              name: Tp
            })
          }
          ap = Bp + 1
        }
        Tp.push(...zp.values()), zp = Dp
      }
      return Tp.push(...zp.values()), Tp.sort(((pp, op) => pp.z0 - op.z0 || pp.x0 - op.x0)).map((pp => `x${Op(pp.x0,pp.x1)} z${Op(pp.z0,pp.z1)} ${pp.name}`))
    }

    function ap(pp, op, gp, Tp) {
      let zp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zp;
      const ap = [pp[0] + op - 1, pp[1] + op - 1, pp[2] + op - 1],
        Bp = null !== Tp && Tp.every(((op, gp) => Math.floor(op) >= pp[gp] && Math.floor(op) <= ap[gp])),
        Ip = [`The chunk from ${pp.join(" ")} to ${ap.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Tp && Ip.push(`The player's feet are at ${Tp.map(Math.floor).join(" ")}, ${Bp?"in this chunk":"outside this chunk"}.`);
      const lp = [];
      for (let Zp = pp[1]; Zp <= ap[1]; Zp++) {
        const Tp = Dp(pp, op, Zp, gp).join("; "),
          zp = lp[lp.length - 1];
        (null === zp || void 0 === zp ? void 0 : zp.boxes) === Tp ? zp.to = Zp : lp.push({
          from: Zp,
          to: Zp,
          boxes: Tp
        })
      }
      const bp = lp.filter((pp => "" !== pp.boxes));
      0 === bp.length && Ip.push("It is all air.");
      let jp = Ip.join("\n").length;
      for (const Zp of bp) {
        const pp = `y${Op(Zp.from,Zp.to)}: ${Zp.boxes}`;
        if (jp += pp.length + 1, jp > zp) {
          Ip.push(`Cut short: the layers from y${Zp.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Ip.push(pp)
      }
      return Ip.join("\n")
    }
  },
  11634: (pp, op, gp) => {
    function Zp(pp) {
      return !(!pp.lobbyLeaderboardInfo && !pp.lobbyManage)
    }
    gp.d(op, {
      d: () => Zp
    })
  },
  11748: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    var Zp = gp(18);

    function Tp() {
      return !Zp.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43266: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      e: () => Op
    });
    var Zp = gp(7465);
    const Tp = "particle-",
      zp = new Set(Zp.e);

    function Op(pp) {
      return zp.has(pp)
    }
  },
  41753: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      c: () => zp,
      d: () => Tp
    });
    const Zp = [.25, .5, 1, 2, 4, 8, 16];

    function Tp(pp, op) {
      const gp = Zp;
      let Tp = gp.indexOf(pp);
      return -1 === Tp && (Tp = gp.findIndex((op => op >= pp)), -1 === Tp && (Tp = gp.length - 1)), "up" === op ? gp[Math.min(Tp + 1, gp.length - 1)] : gp[Math.max(Tp - 1, 0)]
    }

    function zp(pp) {
      return pp <= Zp[0]
    }

    function Op(pp) {
      return pp >= Zp[Zp.length - 1]
    }
  },
  11669: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      e: () => zp,
      f: () => Op,
      j: () => ap
    });
    var Zp = gp(2637);

    function Tp() {
      var pp, op;
      return null !== (pp = null === (op = Zp.d.get("_spectatorHud")) || void 0 === op ? void 0 : op.watchingId) && void 0 !== pp ? pp : null
    }

    function zp() {
      return null !== Tp()
    }

    function Op(pp) {
      return function() {
        zp() || pp(...arguments)
      }
    }

    function Dp(pp, op) {
      if (null === pp || void 0 === pp) return !1;
      const gp = Tp();
      return null === gp ? op(pp) : `${pp}` === `${gp}`
    }

    function ap(pp) {
      let op = Tp();
      return Zp.d.subscribe("_spectatorHud", (() => {
        const gp = Tp();
        gp !== op && (op = gp, pp(gp))
      }))
    }
  },
  40762: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      f: () => Op
    });
    var Zp = gp(6053);
    let Tp = null,
      zp = null;

    function Op() {
      return zp ??= gp.e(293).then((() => gp(40588))).then((pp => {
        let {
          ITEM_SPRITES: op,
          ITEM_SPRITES_WITHOUT_FILE: gp,
          ITEM_FILES_WITHOUT_SPRITE: zp
        } = pp;
        Tp = function(pp, op, gp) {
          const Tp = new Set,
            zp = (0, Zp.t)(op);
          let Op = 0;
          for (const [Zp, Dp] of pp.entries()) Zp === zp[Op] ? Op++ : Tp.add(Dp);
          if ("" !== gp)
            for (const Dp of gp.split(Zp.p)) Tp.add(Dp);
          return Tp
        }(op.split(Zp.p), gp, zp)
      }), (pp => {
        throw zp = null, pp
      })), zp
    }

    function Dp(pp) {
      var op, gp;
      return null !== (op = null === (gp = Tp) || void 0 === gp ? void 0 : gp.has(pp)) && void 0 !== op && op
    }
  },
  7403: (pp, op, gp) => {
    gp.d(op, {
      e: () => Vp,
      g: () => Up
    });
    var Zp = gp(1798),
      Tp = gp(20);
    var zp = gp(441);
    var Op = gp(776);
    var Dp = gp(4213),
      ap = gp(7407),
      Bp = gp(7427),
      Ip = gp(7443);
    class lp {
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.id = pp, this.type = op, this.parameters = gp, this.tearDownNotification = Zp, this.onDonePromise = Tp, this.resolveRequest = zp
      }
    }
    const bp = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class jp {
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.id = pp, this.type = op, this.parameters = gp, this.resolveRequest = Zp, this.onDonePromise = Tp, this.tearDownNotification = zp, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Op = Up[op];
        if (!Op) throw console.error(`No QTE implementation registered for type: ${op}`), new Error(`No QTE implementation registered for type: ${op}`);
        this.implementation = new Op(gp, (pp => {
          this.isCompleted = !0, this.resolveRequest(pp)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Tp.e.subscribe("QTEMouseState", (pp => {
          let {
            isDown: op
          } = pp;
          this.isCompleted || this.implementation.handleMouseInput(op)
        })), this.stopInputActions = (0, Bp.f)((pp => {
          this.isCompleted || !bp.has(pp.action) && !(0, Bp.e)(pp) || this.implementation.handleMouseInput(pp.down)
        })), this.tickSub = Tp.e.subscribe("noaTick", (pp => {
          if (this.isCompleted) return;
          const op = pp / 1e3;
          this.implementation.handleTick(op)
        })), this.stopShellTicks = (0, ap.z)((() => {
          this.isCompleted || this.implementation.handleTick(Dp.l / 1e3)
        }))
      }
      cleanup() {
        var pp, op;
        this.mouseSub && (Tp.e.unsubscribe(this.mouseSub), this.mouseSub = null), null === (pp = this.stopInputActions) || void 0 === pp || pp.call(this), this.stopInputActions = null, null === (op = this.stopShellTicks) || void 0 === op || op.call(this), this.stopShellTicks = null, this.tickSub && (Tp.e.unsubscribe(this.tickSub), this.tickSub = null)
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
    const qp = new Zp.d,
      Cp = new Map;
    let ip = null;
    const Up = {
      progressBar: class {
        constructor(pp, op, gp) {
          var Zp, Tp, zp, Op;
          this.resolveRequest = op, this.tearDownNotification = gp, this.progress = 0, this.Hg = void 0, this.ug = void 0, this.Yg = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Dp = pp;
          this.Hg = null !== (Zp = Dp.Hg) && void 0 !== Zp ? Zp : .075, this.ug = null !== (Tp = Dp.ug) && void 0 !== Tp ? Tp : 1, this.progress = null !== (zp = Dp.Pg) && void 0 !== zp ? zp : 30, this.Yg = null !== (Op = Dp.Yg) && void 0 !== Op && Op, this.parameters = Dp
        }
        handleMouseInput(pp) {
          pp && !this.isCompleted && (this.clickCount++, this.progress += this.ug, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Hg, this.Yg && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(pp) {
          this.isCompleted = !0, this.resolveRequest(pp)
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
        constructor(pp, op, gp) {
          var Zp;
          this.resolveRequest = op, this.tearDownNotification = gp, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = pp, this.timeWindowMs = null !== (Zp = this.parameters.Eg) && void 0 !== Zp ? Zp : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(pp) {
          if (!pp || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(pp) {
          this.isCompleted = !0, this.resolveRequest(pp)
        }
        getState() {
          const pp = Date.now() - this.startTime,
            op = Math.max(0, this.timeWindowMs - pp);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: op,
              Eg: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(pp, op, gp) {
          var Zp;
          this.resolveRequest = op, this.tearDownNotification = gp, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Tp = pp;
          this.parameters = {
            ...Tp,
            Kg: zp.d.clamp(Tp.Kg, .05, 1)
          }, this.progress = null !== (Zp = Tp.Pg) && void 0 !== Zp ? Zp : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(pp) {
          this.isMouseDown = pp
        }
        handleTick(pp) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(pp))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const pp = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += pp * this.parameters.Ng * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const pp = zp.d.clamp(1 - .7 * this.parameters.pZ, 0, 1.4);
          return Math.floor(60 * pp + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.oZ : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = zp.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const pp = this.parameters.Kg / 2,
            op = pp,
            gp = 1 - pp;
          this.catchZonePosition <= op ? (this.catchZonePosition = op, this.catchZoneVelocity = 0) : this.catchZonePosition >= gp && (this.catchZonePosition = gp, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const pp = this.parameters.Kg / 2;
          return this.moverPosition >= this.catchZonePosition - pp && this.moverPosition <= this.catchZonePosition + pp
        }
        updateProgress(pp) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.gZ * pp : this.progress -= this.parameters.ZZ * pp, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Yg && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(pp) {
          this.isCompleted = !0, this.resolveRequest(pp)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Kg: this.parameters.Kg,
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
        constructor(pp, op, gp) {
          var Zp, Tp, Op, Dp, ap;
          this.resolveRequest = op, this.tearDownNotification = gp, this.startTime = void 0, this.speed = void 0, this.zZ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Bp = pp;
          this.parameters = {
            ...Bp,
            speed: null !== (Zp = Bp.speed) && void 0 !== Zp ? Zp : .5,
            zZ: zp.d.clamp(Bp.zZ, .05, 1),
            label: null !== (Tp = Bp.label) && void 0 !== Tp ? Tp : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Op = Bp.icon) && void 0 !== Op ? Op : null,
            scale: null !== (Dp = Bp.scale) && void 0 !== Dp ? Dp : 1,
            rotation: null !== (ap = Bp.rotation) && void 0 !== ap ? ap : 0
          }, this.speed = this.parameters.speed, this.zZ = this.parameters.zZ, this.startTime = Date.now()
        }
        handleMouseInput(pp) {
          if (pp) {
            this.updateMarkerPosition();
            const pp = Math.abs(this.markerPosition - .5) <= this.zZ / 2;
            this.complete(pp)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const pp = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = pp <= .5 ? 2 * pp : 2 - 2 * pp
        }
        complete(pp) {
          this.isCompleted = !0, this.resolveRequest(pp)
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
        constructor(pp, op, gp) {
          this.resolveRequest = op, this.tearDownNotification = gp, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = pp, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(pp) {
          if (!pp || this.isCompleted) return;
          const op = this.getOuterCircleProgress();
          if (op <= this.parameters.BZ && op >= -this.parameters.BZ) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.DZ) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Op.G)(this.parameters.IZ) && this.misses > this.parameters.IZ ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.BZ && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.aZ
        }
        complete(pp) {
          this.isCompleted = !0, this.resolveRequest(pp)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              DZ: this.parameters.DZ,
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

    function rp() {
      (0, Ip.k)(Dp.q.Qte, ip ? Dp.q.Qte : 0), ip ? Tp.e.Zl("qteStateUpdated", ip.getState()) : Tp.e.Zl("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class dp {
      constructor(pp, op) {
        this.resultPromise = pp, this.tearDownQTE = op
      }
      static create(pp, op, gp) {
        const Zp = Promise.race([pp, op]);
        return new dp(Zp, gp)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Vp {
      static queueQTE(pp, op, gp) {
        let Zp, Tp;
        const zp = new Promise((pp => {
            Zp = pp
          })),
          Op = new Promise((pp => {
            Tp = () => {
              pp("qteTornDown")
            }
          })),
          Dp = Promise.race([zp, Op]).then((() => {})),
          ap = new lp(pp, op, gp, Tp, Dp, Zp);
        return Cp.set(pp, ap), qp.enqueue(ap), ip || this.processNextQTE(), dp.create(zp, Op, Tp)
      }
      static async processNextQTE() {
        if (ip || qp.isEmpty()) return void(qp.isEmpty() && ip && (ip = null, rp()));
        const pp = await qp.dequeue();
        if (!Cp.has(pp.id)) return void await this.processNextQTE();
        Cp.delete(pp.id);
        const op = new jp(pp.id, pp.type, pp.parameters, pp.resolveRequest, pp.onDonePromise, pp.tearDownNotification);
        ip = op, rp();
        try {
          await op.waitUntilDone()
        } catch (gp) {
          console.error("Error while waiting for QTE to resolve:", gp.stack)
        }
        ip === op && (ip.cleanup(), ip = null, rp()), await this.processNextQTE()
      }
      static cancelQTE(pp) {
        if (ip && ip.id === pp) return ip.tearDown(), ip = null, rp(), void this.processNextQTE();
        const op = Cp.get(pp);
        op && (Cp.delete(pp), op.tearDownNotification())
      }
      static getCurrentState() {
        return ip ? ip.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        ip && (ip.tearDown(), ip = null), Cp.forEach(((pp, op) => {
          this.cancelQTE(op)
        })), qp.emptyQueue(), Cp.clear(), rp()
      }
    }
  },
  37772: (pp, op, gp) => {
    gp.d(op, {
      d: () => qp,
      f: () => jp,
      g: () => Ip,
      j: () => lp,
      l: () => ap,
      m: () => Bp,
      n: () => Dp
    });
    var Zp = gp(1735),
      Tp = gp(20);
    const zp = {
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

    function Op() {
      return (0, Zp.o)("frame")
    }

    function Dp(pp, op) {
      if (!Op()) return op();
      const gp = performance.now();
      try {
        return op()
      } finally {
        const op = performance.now() - gp;
        zp[pp] += op, zp.maxMs = Math.max(zp.maxMs, op)
      }
    }

    function ap(pp) {
      Op() && (pp ? zp.modelPageDraws++ : zp.pageDraws++)
    }

    function Bp() {
      Op() && zp.workerDraws++
    }

    function Ip() {
      Op() && zp.workerAskedMs < 0 && (zp.workerAskedMs = performance.now())
    }

    function lp() {
      Op() && zp.workerStartedMs < 0 && (zp.workerStartedMs = performance.now())
    }
    let bp = null;

    function jp() {
      return bp
    }

    function qp() {
      return {
        ...zp
      }
    }
    Tp.e.subscribe("gameJoined", (() => {
      Op() && (zp.maxMs = 0, bp = {
        atJoin: qp(),
        joinedMs: performance.now()
      })
    }))
  },
  43249: (pp, op, gp) => {
    gp.d(op, {
      d: () => Jp,
      f: () => Lp,
      j: () => Sp,
      k: () => Vp,
      o: () => Rp
    });
    var Zp = gp(988),
      Tp = gp(106);
    const zp = new(gp(40621).d)(new URL(gp.p + gp.u(3), gp.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Op = gp(1190),
      Dp = gp(2985),
      ap = gp(37772);
    const Bp = 1e4,
      Ip = 3e4;
    let lp = null,
      bp = null,
      jp = null,
      qp = !1,
      Cp = 0;
    const ip = new Map;
    let Up = null;
    const rp = new Map,
      dp = new Map;

    function Vp(pp) {
      const op = new Promise(((op, gp) => {
        const Zp = new Image;
        Zp.crossOrigin = "anonymous", Zp.fetchPriority = "high", Zp.onload = () => {
          op(Zp)
        }, Zp.onerror = () => {
          gp(new Error(`A block icon's texture did not load: ${pp.slice(0,100)}`))
        }, Zp.src = pp
      }));
      return (0, Dp.g)(op)
    }

    function vp(pp) {
      var op, gp;
      qp || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${pp}`), qp = !0, null === (op = lp) || void 0 === op || op.terminate(), lp = null, bp = null, rp.clear(), dp.clear();
      for (const Zp of ip.values()) Zp(null);
      ip.clear(), null === (gp = Up) || void 0 === gp || gp()
    }

    function Sp() {
      return null !== bp
    }

    function Rp() {
      return (0, ap.g)(), jp ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Zp.c.ios_icon_worker_v1 && (0, Tp.isWebKit)()) return;
        try {
          lp = await async function() {
            return await zp.ready(), zp.start()
          }()
        } catch (Dp) {
          return void vp(`did not start (${String(Dp)})`)
        }
        let pp = () => {};
        const op = new Promise((op => {
          pp = op
        }));
        lp.onmessage = op => {
          let {
            data: gp
          } = op;
          if ("started" === gp.type) bp = lp, (0, ap.j)(), pp();
          else if ("failed" === gp.type) vp(`failed a draw (${gp.message})`);
          else {
            var Zp;
            const pp = ip.get(gp.id);
            pp && ((0, ap.m)(), pp(gp.url), ip.delete(gp.id)), null === (Zp = Up) || void 0 === Zp || Zp()
          }
        }, lp.onerror = op => {
          op.preventDefault(), vp(`stopped (${op.message||"its script did not load or run"})`), pp()
        };
        const gp = `did not start in ${Ip/1e3} s`;
        await (0, Op.m)(op, Ip, gp).catch((() => {
          vp(gp)
        }))
      }(), jp
    }

    function Fp() {
      if (null !== Up || 0 === ip.size) return;
      const pp = new Promise((pp => {
          Up = pp
        })),
        op = `did not answer in ${Bp/1e3} s`;
      (0, Op.m)(pp, Bp, op).then((() => {
        Up = null, Fp()
      }), (() => {
        Up = null, vp(op)
      }))
    }

    function Ap(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      pp.postMessage(op, gp)
    }

    function yp(pp, op, gp, Zp) {
      let Tp = op.get(gp);
      return void 0 === Tp && (Tp = Zp().then((async op => {
        let {
          image: gp,
          request: Zp
        } = op;
        try {
          const op = await createImageBitmap(gp);
          Ap(pp, Zp(op), [op])
        } catch (Tp) {
          vp(`could not take an image (${String(Tp)})`)
        }
      })), Tp.catch((() => {
        op.get(gp) === Tp && op.delete(gp)
      })), op.set(gp, Tp)), Tp
    }
    async function sp(pp, op) {
      Rp();
      const gp = bp;
      if (null === gp) return null;
      if (await pp(gp), bp !== gp) return null;
      const Zp = ++Cp;
      return new Promise((pp => {
        ip.set(Zp, pp), Ap(gp, op(Zp)), Fp()
      }))
    }

    function Jp(pp, op, gp) {
      return sp((op => Promise.all([pp.top, pp.left, pp.right].map((pp => function(pp, op) {
        return yp(pp, rp, op, (async () => ({
          image: await Vp(op),
          request: pp => ({
            type: "texture",
            url: op,
            bitmap: pp
          })
        })))
      }(op, pp))))), (Zp => ({
        type: "draw",
        id: Zp,
        ...pp,
        size: op,
        outlineWidth: gp
      })))
    }

    function Lp(pp, op, gp, Zp) {
      return sp((gp => function(pp, op, gp) {
        return yp(pp, dp, op, (async () => {
          const {
            texture: pp,
            ...Zp
          } = await gp();
          return {
            image: await Vp(pp),
            request: pp => ({
              type: "model",
              name: op,
              bitmap: pp,
              geometry: Zp
            })
          }
        }))
      }(gp, pp, op)), (op => ({
        type: "drawModel",
        id: op,
        name: pp,
        size: gp,
        outlineWidth: Zp
      })))
    }
  },
  43227: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp,
      f: () => Tp
    });
    const Zp = 100;
    class Tp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = pp
      }
      read(pp, op, gp) {
        const Zp = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          Tp = Math.max(0, this.shown - Math.max(0, pp - Zp) / 1500);
        if (op) {
          pp - this.lastBreakingAt > 200 && (this.breakingSince = pp), this.lastBreakingAt = pp;
          const op = Math.min(1, Math.max(0, gp));
          this.shown = pp - this.breakingSince < this.settleMs ? Math.min(Tp, op) : op
        } else this.shown = Tp;
        return this.lastReadAt = pp, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11657: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(1582);

    function Tp(pp, op) {
      var gp, Tp;
      try {
        const gp = (0, Zp.d)();
        if ("function" === typeof gp) {
          const Zp = new gp(pp, op);
          if (Zp.type === pp) return Zp
        }
      } catch {}
      const zp = document.createEvent("Event");
      return zp.initEvent(pp, null !== (gp = null === op || void 0 === op ? void 0 : op.bubbles) && void 0 !== gp && gp, null !== (Tp = null === op || void 0 === op ? void 0 : op.cancelable) && void 0 !== Tp && Tp), zp
    }
  },
  43213: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      attachPlayGameSources: () => FT,
      playGameSources: () => RT
    });
    var Zp = gp(2611),
      Tp = gp(41886),
      zp = gp(7407),
      Op = gp(40925),
      Dp = gp(43190),
      ap = gp(4250),
      Bp = gp(2637);

    function Ip(pp) {
      return (0, ap.h)(Bp.d.get("_spectatorHud"), pp, Bp.d.get(pp))
    }
    var lp = gp(20),
      bp = gp(2652);
    const jp = (0, bp.n)((function() {
        var pp, op, gp, Zp;
        return {
          health: null !== (pp = Ip("_health")) && void 0 !== pp ? pp : null,
          maxHealth: null !== (op = Ip("_totalMaxHealth")) && void 0 !== op ? op : null,
          shield: null !== (gp = Ip("_shield")) && void 0 !== gp ? gp : null,
          maxShield: null !== (Zp = Ip("maxShield")) && void 0 !== Zp ? Zp : null
        }
      }), [], (0, bp.j)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      qp = [{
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

    function Cp(pp, op) {
      return qp[(pp ? 2 : 0) + (op ? 1 : 0)]
    }
    const ip = (0, bp.n)((function() {
      var pp;
      return null !== (pp = Ip("_aura")) && void 0 !== pp ? pp : null
    }), [], (0, bp.j)("_aura", "_spectatorHud"));
    const Up = (0, bp.b)("chatRemoved");
    class rp {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const gp = this.shown;
        return pp !== this.needed && (this.needed = pp, this.neededSince = op, null === pp && (this.shown = null)), this.shown !== this.needed && op - this.neededSince > 200 && (this.shown = this.needed), this.shown !== gp
      }
    }

    function dp(pp) {
      return [{
        translationKey: `touchKeys:${pp}`
      }]
    }
    const Vp = {
      open: dp("open"),
      close: dp("close"),
      milk: dp("milk"),
      shear: dp("shear"),
      tame: dp("tame"),
      feed: dp("feed"),
      ride: dp("ride")
    };
    var vp = gp(7419),
      Sp = gp(7417),
      Rp = gp(42929),
      Fp = gp(42942),
      Ap = gp(43219),
      yp = gp(42936);
    (0, yp.l)(vp.yc.Chat, (pp => {
      if (pp.payloadKind !== Sp.Cc.Msgpack) return;
      const op = function(pp) {
        if (null === pp || "object" !== typeof pp || !("content" in pp)) return null;
        const {
          chatMsgId: op,
          worldCodeLineId: gp,
          content: Zp,
          chatterEId: Tp,
          chatterObjectsToReplay: zp
        } = pp;
        return {
          serverChatMsgId: null !== op && void 0 !== op ? op : void 0,
          worldCodeLineId: null !== gp && void 0 !== gp ? gp : void 0,
          content: Zp,
          chatterEId: void 0 === Tp || null === Tp ? void 0 : String(Tp),
          chatterObjectsToReplay: zp
        }
      }((0, Rp.e)(pp.payload));
      null !== op && lp.e.Zl("chat", op, !0)
    })), (0, yp.l)(vp.yc.ChatRemoved, (pp => {
      if (pp.payloadKind === Sp.Cc.Msgpack) {
        const {
          chatMsgId: op
        } = (0, Rp.e)(pp.payload);
        lp.e.Zl("chatRemoved", op, !0)
      }
    }));
    const sp = {
      chatReceived: (Jp = function(pp) {
        var op, gp, Zp;
        return {
          id: pp,
          name: null !== (op = Ap.h.getName(pp)) && void 0 !== op ? op : null,
          local: (0, Fp.f)() === pp,
          profileEffect: null !== (gp = null === (Zp = (0, Ap.k)(pp)) || void 0 === Zp ? void 0 : Zp.profileEffect) && void 0 !== gp ? gp : null
        }
      }, (0, bp.b)("chat", (pp => {
        let {
          serverChatMsgId: op,
          worldCodeLineId: gp,
          content: Zp,
          chatterEId: Tp,
          chatterObjectsToReplay: zp
        } = pp;
        return {
          serverChatMsgId: null !== op && void 0 !== op ? op : null,
          worldCodeLineId: null !== gp && void 0 !== gp ? gp : null,
          content: Zp,
          author: Tp ? Jp(Tp) : null,
          hiddenFromReplay: !0 === zp
        }
      }))),
      chatRemoved: Up
    };
    var Jp;
    const Lp = {
      sendChatMessage(pp) {
        var op, gp;
        let {
          dD: Zp,
          channelName: Tp
        } = pp;
        return null !== (op = null === (gp = (0, Op.h)()) || void 0 === gp ? void 0 : gp.clientApi.sendChat(Zp, Tp)) && void 0 !== op && op
      }
    };
    var kp = gp(937),
      Mp = gp(42882),
      np = gp(2550);
    const Xp = [0, 0, 0],
      mp = {
        codeBlockClickable(pp) {
          var op;
          const gp = (0, Op.h)();
          if (null === gp || void 0 === gp || !gp.isSessionLive) return !1;
          const Zp = gp.api;
          if (0 !== (Mp.u.playerFlags(Zp.apiView, 0) & Mp.td.Crouching)) return !1;
          const Tp = Zp.queries.directorEntity(Zp.localId) >= Mp.ob.BYTES ? Zp.memoryData(Zp.scratch(), Mp.ob.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Tp) return !1;
          for (let zp = 0; zp < 3; zp++) Xp[zp] = Mp.ob.feet(Tp, 0, zp);
          return Xp[1] += Mp.ob.eyeHeight(Tp, 0),
            function(pp, op, gp) {
              return (0, np.f)(pp, op) < gp
            }(Xp, pp, null !== (op = Bp.d.get("blockReach")) && void 0 !== op ? op : kp.e.Yb)
        }
      },
      Wp = {
        clickCodeBlock(pp) {
          var op;
          null === (op = (0, Op.h)()) || void 0 === op || op.clickCodeBlock(pp)
        }
      };
    var cp = gp(42897),
      Gp = gp(43225),
      wp = gp(792);
    const Pp = ["description", "label"];
    var Hp = gp(7403),
      Yp = gp(42912),
      xp = gp(42892),
      Qp = gp(42921);

    function Ep(pp) {
      if (null === pp) return null;
      const op = [];
      for (const gp of pp) {
        const pp = Object.keys(gp)[0];
        if ("lp" === pp) {
          const {
            str: pp,
            style: Zp,
            clickableUrl: Tp
          } = gp.lp, zp = Object.keys(pp)[0], Op = pp[zp];
          "string" !== zp && "styledEntityName" !== zp && "styledTranslatedText" !== zp || op.push({
            str: Op,
            style: Zp,
            clickableUrl: Tp
          })
        } else op.push(gp[pp])
      }
      return op
    }
    const hp = {
      screenPos(pp) {
        var op, gp;
        return null !== (op = null === (gp = (0, Op.h)()) || void 0 === gp ? void 0 : gp.renderFrame.projectWorldPosToScreenPos(pp)) && void 0 !== op ? op : {
          x: 0,
          y: 0
        }
      }
    };
    let tp = !1;

    function ep() {
      tp || (tp = !0, (0, yp.l)(vp.yc.ProgressBarUpdate, (pp => {
        const op = (0, Qp.i)(pp);
        (0, Qp.e)(op) && lp.e.Zl("progressBarUpdate", op, !0)
      })), (0, yp.l)(Yp.v, (pp => {
        const op = (0, Qp.f)(Yp.v, pp);
        op && lp.e.Zl("middleScreenBarInitiate", {
          duration: op.Bo,
          Io: op.Io,
          horizBarRemOffset: op.bo
        }, !0)
      })), (0, yp.l)(vp.yc.RemoveMiddleScreenBar, (() => {
        lp.e.Zl("middleScreenBarRemove")
      })), (0, yp.l)(Yp.W, (pp => {
        const op = (0, Qp.f)(Yp.W, pp);
        if (op) {
          var gp;
          const pp = op.xp ? null === (gp = (0, Op.h)()) || void 0 === gp ? void 0 : gp.renderFrame.projectDirectionToScreenPos(op.xp) : void 0;
          lp.e.Zl("sendHitmarker", {
            Yp: op.Yp,
            screenPos: pp
          }, !0)
        }
      })), (0, yp.l)(Yp.Y, (pp => {
        const op = (0, Qp.f)(Yp.Y, pp);
        if (op) {
          const {
            id: pp,
            position: gp,
            style: Zp,
            Ip: Tp,
            qp: zp
          } = op;
          lp.e.Zl("setDirectionArrow", {
            id: pp,
            position: gp,
            style: Zp,
            text: Ep(Tp),
            qp: zp
          }, !0)
        }
      })), (0, yp.l)(Yp.g, (pp => {
        const op = (0, Qp.f)(Yp.g, pp);
        op && lp.e.Zl("clearDirectionArrow", {
          id: op.id
        }, !0)
      })), (0, yp.l)(Yp.s, (pp => {
        const op = (0, Qp.f)(Yp.s, pp);
        op && lp.e.Zl("flyingMiddleMessage", {
          content: Ep(op.Mp),
          np: op.np,
          Xp: op.Xp
        }, !0)
      })), (0, yp.l)(vp.yc.WorldVariation, (pp => {
        const op = (0, Qp.i)(pp);
        if ("string" === typeof op) {
          const pp = op === wp.d ? null : {
            message: `Currently loaded as variation: ${op}`,
            type: "Warning"
          };
          lp.e.Zl("showPermanentBottomMessage", pp, !0)
        }
      })), (0, yp.l)(Yp.H, (pp => {
        const op = (0, Qp.f)(Yp.H, pp);
        op && function(pp, op) {
          const {
            type: gp,
            params: Zp
          } = function(pp) {
            const op = pp.type;
            return {
              type: op,
              params: pp[op]
            }
          }(op), Tp = {
            ...Zp
          };
          for (const zp of Pp) Tp[zp] && (Tp[zp] = Ep(Tp[zp]));
          Hp.e.queueQTE(pp, gp, Tp).getResult().then((op => {
            var gp;
            "boolean" === typeof op && (null === (gp = (0, Op.h)()) || void 0 === gp || gp.send(xp.c.QteResponse, {
              qteId: pp,
              qteResponse: op
            }))
          }))
        }(op.id, op.mg)
      })), (0, yp.l)(Yp.Q, (pp => {
        const op = (0, Qp.f)(Yp.Q, pp);
        "number" === typeof op && Hp.e.cancelQTE(op)
      })), (0, yp.f)((() => {
        Hp.e.reset()
      })), (0, yp.h)((() => {
        Hp.e.reset()
      })), (0, yp.l)(vp.yc.EditItemCraftingRecipes, (pp => {
        const op = (0, Qp.i)(pp);
        (0, Qp.e)(op) && lp.e.Zl("craftingRecipesEdited", {
          itemName: op.craftingRecipeItemName,
          recipesForItem: op.recipesForItem
        })
      })), (0, yp.l)(Yp.N, (pp => {
        const op = (0, Qp.f)(Yp.N, pp);
        op && lp.e.Zl("craftingRecipesEdited", {
          itemName: op.rz,
          recipesForItem: []
        })
      })))
    }
    var fp = gp(18);
    const Kp = [{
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

    function Np(pp) {
      return Mp.u.playerFlags(pp.api.apiView, 0)
    }
    const po = {
        freeCamera: (0, Fp.d)((pp => () => {
          const op = pp.isSessionLive && 0 !== (Np(pp) & Mp.td.FreeCamMoves),
            gp = pp.freeCameraAllowed() && null === fp.b.get("scriptedCameraFacing");
          return Kp[(gp ? 2 : 0) + (op ? 1 : 0)]
        }), Kp[0], (pp => (0, zp.v)(pp)))
      },
      oo = {
        setFreeCameraMovesFly: pp => {
          var op;
          null === (op = (0, Op.h)()) || void 0 === op || op.setFreeCameraMovesFly(pp)
        }
      },
      go = {
        freeCameraPos: () => {
          const pp = (0, Op.h)();
          return null !== pp && void 0 !== pp && pp.isSessionLive && pp.renderFrame.hasView && 0 !== (Np(pp) & Mp.td.FreeCam) ? pp.renderFrame.cameraPosition : null
        }
      };
    var Zo = gp(2573);
    let To = !1,
      zo = !1;

    function Oo() {
      const pp = (0, Op.h)();
      if (null === pp || void 0 === pp || !pp.isSessionLive) return void(To = !1);
      const op = 0 !== (Mp.u.playerFlags(pp.api.apiView, 0) & Mp.td.FreeCam);
      op !== To && (To = op, function(pp) {
        var op, gp;
        const Zp = (0, Zo.k)(null !== (op = null === (gp = Zo.x.toggleFreeCam) || void 0 === gp ? void 0 : gp[0]) && void 0 !== op ? op : null);
        lp.e.Zl("showBottomMessage", {
          message: `Free Camera ${pp?"Enabled":"Disabled"}${Zp?` - Press ${Zp} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(op))
    }
    var Do = gp(441),
      ao = gp(42061);
    var Bo = gp(43227),
      Io = gp(43236),
      bo = gp(42940);
    const jo = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let qo = "off";

    function Co(pp) {
      var op;
      return null === pp ? null : {
        label: null !== (op = (0, Io.b)(pp, "interactionPrompt")) && void 0 !== op ? op : null
      }
    }
    const io = new Map([
      [Mp.rc.Open, {
        label: Vp.open
      }],
      [Mp.rc.Close, {
        label: Vp.close
      }],
      [Mp.rc.Milk, {
        label: Vp.milk
      }],
      [Mp.rc.Shear, {
        label: Vp.shear
      }],
      [Mp.rc.Tame, {
        label: Vp.tame
      }],
      [Mp.rc.Feed, {
        label: Vp.feed
      }],
      [Mp.rc.Ride, {
        label: Vp.ride
      }]
    ]);
    class Uo {
      constructor() {
        this.target = jo, this.SO = Mp.Tc, this.optionName = null, this.pickaxe = new rp
      }
      read(pp) {
        var op;
        const gp = Mp.u.targetBlockId(pp.api.apiView, 0);
        gp !== this.SO && (this.SO = gp, this.optionName = gp === Mp.Tc ? null : `${pp.tables.getMetaInfo(gp).rootName}CrosshairText`);
        const Zp = null === this.optionName ? null : null !== (op = pp.tables.getClientOption(this.optionName)) && void 0 !== op ? op : null;
        this.pickaxe.update(function(pp, op) {
          var gp, Zp, Tp;
          if (0 === (Mp.u.playerFlags(pp.api.apiView, 0) & Mp.td.Breaking) || op === Mp.Tc || 0 === op) return null;
          const {
            tables: zp
          } = pp;
          if (!0 === zp.getClientOption("creative")) return null;
          const Op = zp.nameOfId(op),
            Dp = null === (gp = pp.items.held()) || void 0 === gp ? void 0 : gp.name,
            ap = null !== (Zp = zp.getItemStat(Op, "harvestLevel")) && void 0 !== Zp ? Zp : 0;
          return (0, Do.Gc)({
            blockHarvestType: zp.getDefaultItemStat(Op, "harvestType"),
            blockHarvestLevel: zp.getDefaultItemStat(Op, "harvestLevel"),
            harvestLevel: ap,
            heldToolType: void 0 === Dp ? void 0 : zp.getDefaultItemStat(Dp, "harvests"),
            heldToolLevel: void 0 === Dp ? void 0 : zp.getDefaultItemStat(Dp, "level")
          }) && null !== (Tp = ao.o[ap]) && void 0 !== Tp ? Tp : null
        }(pp, gp)), pp.watchPromptPick(qo);
        const Tp = "touch" === qo ? function(pp) {
          var op;
          const gp = pp.interactLabel;
          return gp === Mp.rc.Entity ? Co(pp.promptEntity) : gp === Mp.rc.TameWith ? {
            label: (Zp = pp.tables.nameOfId(pp.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: Zp
            }])
          } : null !== (op = io.get(gp)) && void 0 !== op ? op : null;
          var Zp
        }(pp) : Co(pp.promptEntity);
        return this.target = (0, bp.r)(this.target, {
          interactPrompt: Tp,
          blockText: Zp,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let ro = null;
    const Vo = {
        current: () => {
          var pp, op;
          return null !== (pp = null === (op = ro) || void 0 === op ? void 0 : op.target) && void 0 !== pp ? pp : jo
        },
        watch: pp => {
          let op = null;
          const gp = (0, Fp.j)((gp => {
            const Zp = new Uo;
            op = Zp, ro = Zp;
            let Tp = Zp.read(gp);
            pp(Tp);
            const Op = (0, zp.z)((() => {
              const op = Zp.read(gp);
              op !== Tp && (Tp = op, pp(op))
            }));
            return () => {
              Op(), gp.watchPromptPick("off")
            }
          }));
          return () => {
            gp(), ro === op && (ro = null)
          }
        }
      },
      vo = new Bo.f(Bo.e);
    const So = {
        health: jp,
        aura: ip,
        hotbar: bo.d.states.hotbar,
        heldItemAim: bo.d.states.heldItemAim,
        crouching: (0, Fp.d)((pp => function(pp) {
          const op = () => 0 !== (Mp.u.playerFlags(pp.apiView, 0) & Mp.td.Crouching);
          return {
            current: op,
            watch(pp) {
              let gp = op();
              return (0, zp.v)((() => {
                const Zp = op();
                Zp !== gp && (gp = Zp, pp(Zp))
              }))
            }
          }
        }(pp.api).current), !1, (pp => (0, zp.v)(pp))),
        flight: (0, Fp.d)((pp => () => function(pp) {
          const op = Mp.u.playerFlags(pp.apiView, 0);
          return Cp(0 !== (op & Mp.td.CanFly), 0 !== (op & Mp.td.Flying))
        }(pp.api)), Cp(!1, !1), (pp => (0, zp.v)(pp))),
        gliderBoostFuel: (0, Fp.d)((pp => () => Mp.u.gliderBoostFuel(pp.api.apiView, 0)), 0, (pp => (0, zp.v)(pp))),
        crosshairTarget: Vo
      },
      Ro = {
        hotbarSlotRequested: bo.d.events.hotbarSlotRequested,
        hotbarScrolled: bo.d.events.hotbarScrolled,
        numberKeyPressed: bo.d.events.numberKeyPressed,
        shotDamageToShow: (Fo = pp => !0 === (0, Io.b)(pp, "showDamageAmounts"), {
          watch: pp => (0, lp.f)("shotPlayer", (op => {
            let {
              playerId: gp,
              damage: Zp,
              wasCrit: Tp,
              distance: zp
            } = op;
            Fo(gp) && pp({
              damage: Zp,
              wasCrit: Tp,
              distance: zp
            })
          }))
        })
      };
    var Fo;
    const Ao = {
        selectHotbarSlot: bo.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: pp => {
          qo = pp
        }
      },
      yo = {
        momentumFrac: function() {
          var pp, op, gp;
          const Zp = (0, Op.h)(),
            Tp = null === Zp || void 0 === Zp || null === (pp = Zp.items.held()) || void 0 === pp || null === (op = pp.attributes) || void 0 === op || null === (gp = op.customAttributes) || void 0 === gp ? void 0 : gp.enchantments;
          if (null === Zp || null === Tp || void 0 === Tp || !Tp.Momentum) return vo.reset(), 0;
          const zp = Zp.api.apiView,
            Dp = 0 !== (Mp.u.playerFlags(zp, 0) & Mp.td.Breaking);
          return vo.read(performance.now(), Dp, Mp.u.momentumFrac(zp, 0))
        }
      };
    var so = gp(42887);
    const Jo = {
      lobbyManage(pp) {
        var op;
        null === (op = (0, Op.h)()) || void 0 === op || op.send(xp.c.LobbyManage, pp)
      }
    };
    var Lo = gp(812),
      ko = gp(41261),
      Mo = gp(11748),
      no = gp(2147),
      Xo = gp(4213),
      mo = gp(7427);
    let Wo = !1;

    function co(pp) {
      Wo = pp
    }

    function Go() {
      "inGame" !== fp.b.get("gameState") || (0, no.r)() || lp.e.Zl("ctrlCrouchWithoutFullscreen")
    }
    let wo = !1;
    const Po = {
        OpenEmoteWheel: () => {
          co(!0), wo = !0, queueMicrotask((() => {
            wo && (wo = !1, lp.e.Zl("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          lp.e.Zl("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, ko.e)() || lp.e.Zl("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, ko.e)() || lp.e.Zl("XKeyPressed")
        },
        CtrlCrouch: Go,
        "primary-fire": () => {
          lp.e.Zl("mouseState", {
            wD: Lo.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          lp.e.Zl("mouseState", {
            wD: Lo.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          lp.e.Zl("mouseState", {
            wD: Lo.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      Ho = {
        OpenEmoteWheel: () => {
          co(!1), wo ? (wo = !1, (0, Mo.d)() || lp.e.Zl("requestEmoteWheelHoldOpen")) : lp.e.Zl("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Go,
        "primary-fire": () => {
          lp.e.Zl("mouseState", {
            wD: Lo.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          lp.e.Zl("mouseState", {
            wD: Lo.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          lp.e.Zl("mouseState", {
            wD: Lo.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let uo = !1;

    function Yo() {
      uo || (uo = !0, (0, mo.f)((pp => {
        if ((0, Tp.c)()) return;
        const op = (0, mo.e)(pp) ? "primary-fire" : pp.action;
        var gp;
        if (pp.down) {
          if (0 === (pp.flags & Xo.c.Synthetic)) {
            var Zp;
            null === (Zp = Po[op]) || void 0 === Zp || Zp.call(Po)
          }
        } else null === (gp = Ho[op]) || void 0 === gp || gp.call(Ho)
      })))
    }
    var xo = gp(432),
      Qo = gp(1401),
      Eo = gp(106),
      ho = gp(4286),
      to = gp(33),
      eo = gp(43068),
      fo = gp(1817),
      Ko = gp(4232);
    let No = !1;
    const pg = {
      sendCodeCollab(pp) {
        var op;
        null === (op = (0, Op.h)()) || void 0 === op || op.send(xp.c.CodeCollab, (0, xp.n)(pp), (0, Ko.h)(pp))
      }
    };
    var og = gp(11634),
      gg = gp(11657);
    let Zg = null,
      Tg = !1,
      zg = null;

    function Og() {
      return "inGame" === fp.b.get("gameState") && !(0, ko.e)()
    }
    const Dg = {
        OpenInventory: pp => {
          (0, no.M)(pp, "inventory", (0, so.j)())
        },
        OpenShop: pp => {
          Zg && Og() && (0, no.Q)(pp, xo.t.SHOP, !Zg.shopIsEmpty(Bp.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: pp => {
          var op, gp;
          Og() && (0, no.U)(pp, (0, og.d)({
            lobbyLeaderboardInfo: Bp.d.get("lobbyLeaderboardInfo"),
            lobbyManage: Bp.d.get("lobbyManage")
          }), null !== (op = null === (gp = Zg) || void 0 === gp ? void 0 : gp.getClientGameLeaderboardKey()) && void 0 !== op ? op : null)
        },
        OpenTasksAndLeaderboard: pp => {
          var op;
          const gp = null === (op = Zg) || void 0 === op ? void 0 : op.getClientGameMapKey();
          gp ? (0, no.X)(pp, !0, gp) : (0, no.M)(pp, "retentionFeatures", !(!Bp.d.get("_tasks") && !Bp.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: ho.e,
        OpenCodeEditor: pp => {
          Og() && function(pp) {
            const op = (0, Op.h)(),
              gp = null !== op && void 0 !== op && op.isSessionLive ? op.api : null,
              Zp = gp ? gp.kS(gp.localId) : null;
            (0, no.$)(pp, null !== Zp && (0, Ko.f)((0, fo.b)()), (() => {
              (0, Ko.m)(Zp, "key")
            }))
          }(pp)
        },
        HideUi: () => {
          lp.e.Zl("showUi", !1)
        }
      },
      ag = {
        HideUi: () => {
          lp.e.Zl("showUi", !0)
        }
      };

    function Bg() {
      Tg || (Tg = !0, gp.e(205).then((() => gp(65144))).then((pp => {
        Zg = pp
      }), (pp => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", pp)
      })), (0, eo.u)((pp => {
        pp || !(0, eo.i)() || (0, Eo.isMobile)() || !to.j.getItem("disableFullscreen") || (0, no.r)() || Qo.b.openEscMenu()
      })), (0, mo.f)((pp => {
        let {
          action: op,
          down: gp,
          press: Zp
        } = pp;
        var zp, Op;
        (0, Tp.c)() || (gp ? null === (zp = Dg[op]) || void 0 === zp || zp.call(Dg, function(pp) {
          var op;
          if (0 === pp || (null === (op = zg) || void 0 === op ? void 0 : op.press) !== pp) {
            const op = {
              press: pp,
              event: (0, gg.e)("inputAction")
            };
            zg = op, queueMicrotask((() => {
              zg === op && (zg = null)
            }))
          }
          return zg.event
        }(Zp)) : null === (Op = ag[op]) || void 0 === Op || Op.call(ag))
      })))
    }

    function Ig(pp) {
      let {
        taskId: op,
        progress: gp
      } = pp;
      const Zp = Bp.d.get("_tasks");
      null !== Zp && void 0 !== Zp && Zp[op] && Bp.d.apply({
        _tasks: {
          ...Zp,
          [op]: {
            ...Zp[op],
            progress: gp
          }
        }
      })
    }
    lp.e.subscribe("clientTaskProgress", (pp => {
      Ig(pp)
    }));
    var lg = gp(421),
      bg = gp(127),
      jg = gp(1803),
      qg = gp(2023),
      Cg = gp(41241);
    var ig = gp(1840),
      Ug = gp(1591);
    const rg = new Map;

    function dg() {
      lp.e.Zl("clearUiRequests");
      for (const pp of rg.values()) pp.tearDownNotification();
      rg.clear()
    }
    const Vg = {
      completeTask(pp) {
        var op;
        null === (op = (0, Op.h)()) || void 0 === op || op.send(xp.c.CompleteTask, (0, xp.p)(pp))
      },
      setServerCookie(pp) {
        var op;
        let {
          key: gp,
          value: Zp
        } = pp;
        null === (op = (0, Op.h)()) || void 0 === op || op.send(xp.c.GeneralCookieSet, (0, xp.w)({
          RO: gp,
          FO: Zp
        }))
      },
      achievementRequest(pp) {
        var op;
        null === (op = (0, Op.h)()) || void 0 === op || op.send(xp.c.AchievementRequest, (0, xp.e)(JSON.stringify(pp)))
      },
      answerUiRequest(pp) {
        var op;
        let {
          id: gp,
          ta: Zp
        } = pp;
        null === (op = (0, Op.h)()) || void 0 === op || op.send(xp.c.UiRequestResp, (0, xp.X)({
          oa: gp,
          ga: Zp,
          Ta: 5
        }))
      },
      chooseRewardedAd(pp) {
        var op;
        let {
          id: gp,
          ta: Zp
        } = pp;
        null === (op = (0, Op.h)()) || void 0 === op || op.send(xp.c.UiRequestResponded, (0, xp.U)({
          id: gp,
          ta: Zp
        }))
      },
      requestLeaderboard(pp) {
        var op;
        let {
          category: gp,
          timeframe: Zp,
          seeTop: Tp
        } = pp;
        null === (op = (0, Op.h)()) || void 0 === op || op.send(xp.c.LeaderboardRequest, {
          category: gp,
          timeframe: Zp,
          seeTop: Tp
        })
      }
    };
    let vg = !1;

    function Sg() {
      vg || (vg = !0, (0, yp.l)(Yp.l, (pp => {
        const op = (0, Qp.f)(Yp.l, pp);
        "string" === typeof op && Promise.resolve().then((() => gp(5164))).then((pp => {
          let {
            onCosmeticPackGranted: gp
          } = pp;
          gp(op)
        }))
      })), (0, yp.l)(Yp.X, (pp => {
        const op = (0, Qp.f)(Yp.X, pp);
        "number" === typeof op && lp.e.Zl("serverUpdating", Date.now() + op, !0)
      })), (0, yp.l)(Yp.E, (pp => {
        const op = (0, Qp.f)(Yp.E, pp);
        if ((0, Qp.e)(op)) {
          const {
            Op: pp,
            Dp: gp
          } = op;
          ! function(pp) {
            let {
              Op: op,
              Dp: gp
            } = pp;
            const Zp = null !== op && void 0 !== op ? op : (0, fo.b)().gameNameWithVariation;
            (0, lg.x)(Zp) && ((0, Cg.h)(), (0, jg.mb)((() => {
              console.log("Received matchmaking order from game server to game", op), (0, fp.j)("inGameReplay"), (0, qg.navigatePreserveSearch)((0, bg.c)(Zp, null !== gp && void 0 !== gp ? gp : void 0))
            }), "video_start"))
          }({
            Op: "string" === typeof pp ? pp : null,
            Dp: "string" === typeof gp ? gp : null
          })
        }
      })), (0, yp.l)(vp.yc.NewUiRequest, (pp => {
        const op = (0, Qp.i)(pp);
        (0, Qp.e)(op) && "number" === typeof op.id && (0, Qp.e)(op.clientParameters) && function(pp, op) {
          lp.e.Zl("newUiRequest", {
            id: pp,
            clientParameters: op
          }, !0)
        }(op.id, op.clientParameters)
      })), (0, yp.l)(Yp.S, (pp => {
        const op = (0, Qp.f)(Yp.S, pp);
        "number" === typeof op && function(pp) {
          lp.e.Zl("removeUiRequest", pp, !0);
          const op = rg.get(pp);
          op && (op.tearDownNotification(), rg.delete(pp))
        }(op)
      })), (0, yp.h)(dg), (0, yp.l)(vp.yc.UiRequestPopup, (pp => {
        const op = (0, Qp.i)(pp);
        if ((0, Qp.e)(op) && "number" === typeof op.id && ("string" === typeof op.text || (0, Qp.e)(op.text) && "string" === typeof op.text.translationKey)) {
          const pp = op.id;
          ! function(pp, op, gp, Tp) {
            const zp = "string" === typeof op ? {
                translationKey: op
              } : op,
              Op = ig.NotificationProvider.showPromptPopup({
                title: zp.translationKey,
                textOpts: {
                  title: (0, Ug.f)(zp.params, Zp.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                destructive: gp,
                unlockPointerKey: "uiRequestPopup"
              });
            rg.set(pp, Op), Op.getResult().then((op => {
              rg.delete(pp), "notificationTornDown" !== op && Tp(op)
            }))
          }(pp, op.text, !0 === op.destructive, (op => {
            Vg.answerUiRequest({
              id: pp,
              ta: op
            })
          }))
        }
      })), (0, yp.l)(vp.yc.TopRightHelper, (pp => {
        const op = (0, Qp.i)(pp);
        void 0 !== op && lp.e.Zl("TopRightHelper", op, !0)
      })), (0, yp.l)(vp.yc.TaskProgress, (pp => {
        const op = (0, Qp.i)(pp);
        (0, Qp.e)(op) && "string" === typeof op.taskId && "number" === typeof op.progress && Ig({
          taskId: op.taskId,
          progress: op.progress
        })
      })))
    }
    const Rg = kp.e.Pb / 2,
      Fg = [Rg, -Rg, -Rg, -Rg, Rg, Rg, -Rg, Rg],
      Ag = [0, 0, 0];

    function yg(pp, op, gp) {
      for (let Zp = 0; Zp < pp.length; Zp += 2)
        if (pp[Zp] === op && pp[Zp + 1] === gp) return !0;
      return !1
    }
    const sg = {
      blocksStandingOn: function() {
        const pp = (0, Op.h)();
        if (null === pp) return [];
        const {
          api: op,
          chunks: gp,
          tables: Zp
        } = pp;
        if (!op.readPosition(op.localId, Ag)) return [];
        const [Tp, zp, Dp] = Ag, ap = Math.ceil(zp) - 1, Bp = [], Ip = [];
        for (let Op = 0; Op < Fg.length; Op += 2) {
          const pp = Tp + Fg[Op],
            op = Dp + Fg[Op + 1];
          if (Number.isInteger(pp) || Number.isInteger(op)) continue;
          const zp = Math.floor(pp),
            lp = Math.floor(op);
          if (yg(Ip, zp, lp)) continue;
          const bp = gp.SO(zp, ap, lp);
          Zp.isSolidBlockId(bp) && (Ip.push(zp, lp), Bp.push(Zp.nameOfId(bp)))
        }
        return Bp
      },
      dropAhead: function() {
        const pp = (0, Op.h)();
        return null !== pp && 0 !== (Mp.u.playerFlags(pp.api.apiView, 0) & Mp.td.DropAhead)
      }
    };
    var Jg = gp(41753),
      Lg = gp(43039),
      kg = gp(38568),
      Mg = gp(42950);
    const ng = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Xg = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function mg() {
      const pp = new Set;
      return {
        add: op => (pp.add(op), () => {
          pp.delete(op)
        }),
        fire() {
          for (const op of pp) op()
        }
      }
    }
    const Wg = Object.freeze([]);

    function cg(pp, op) {
      let gp, {
        rereads: Zp,
        followLocalId: Tp
      } = op;
      const Op = () => (gp = (0, bp.r)(gp, pp()), gp);
      return {
        current: Op,
        watch(pp) {
          const op = (0, Ap.d)((op => {
            Zp(op) && pp(Op())
          }));
          if (!Tp) return op;
          let gp = (0, Fp.f)();
          const Dp = (0, zp.z)((() => {
            const op = (0, Fp.f)();
            op !== gp && (gp = op, pp(Op()))
          }));
          return () => {
            op(), Dp()
          }
        }
      }
    }
    const Gg = {
        players: cg((function() {
          const pp = Ap.h.ids(),
            op = {};
          for (const zp of pp) {
            var gp, Zp, Tp;
            op[zp] = {
              name: null !== (gp = Ap.h.getName(zp)) && void 0 !== gp ? gp : null,
              ranks: null !== (Zp = Ap.h.getSetting(zp, "ranks")) && void 0 !== Zp ? Zp : Wg,
              cosmetics: null !== (Tp = (0, Ap.k)(zp)) && void 0 !== Tp ? Tp : null
            }
          }
          return {
            ids: pp,
            byId: op,
            localId: (0, Fp.f)()
          }
        }), {
          rereads: pp => "roster" !== pp.kind || pp.members || pp.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: cg((function() {
          const pp = {};
          for (const Tp of Ap.h.ids()) {
            var op, gp, Zp;
            pp[Tp] = {
              colour: null !== (op = Ap.h.getSetting(Tp, "colorInLobbyLeaderboard")) && void 0 !== op ? op : null,
              values: null !== (gp = Ap.h.getSetting(Tp, "lobbyLeaderboardValues")) && void 0 !== gp ? gp : null,
              tags: null !== (Zp = Ap.h.getSetting(Tp, "lobbyLeaderboardTags")) && void 0 !== Zp ? Zp : null
            }
          }
          return pp
        }), {
          rereads: function(pp) {
            if ("roster" !== pp.kind) return "reset" === pp.kind;
            const {
              members: op,
              settings: gp
            } = pp;
            return op || gp.has("colorInLobbyLeaderboard") || gp.has("lobbyLeaderboardValues") || gp.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      wg = {
        cosmeticsUpdated: {
          watch: pp => (0, Ap.d)((op => {
            if ("cosmetics" !== op.kind) return;
            const gp = (0, Fp.f)();
            pp(op.updates.map((pp => {
              let {
                lZ: op,
                bZ: Zp,
                jZ: Tp
              } = pp;
              return {
                local: op === gp,
                bZ: Zp,
                jZ: Tp
              }
            })))
          }))
        }
      };
    var Pg = gp(5724),
      Hg = gp(2348),
      ug = gp(1265),
      Yg = gp(43107);
    let xg = !1,
      Qg = null;
    var Eg = gp(38270);
    const hg = {
      setShopOpen(pp) {
        var op;
        null === (op = (0, Op.h)()) || void 0 === op || op.send(xp.c.ShopMenuChanged, (0, xp.O)(pp))
      },
      buyShopItem(pp) {
        var op;
        let {
          categoryKey: gp,
          itemKey: Zp,
          userInput: Tp
        } = pp;
        null === (op = (0, Op.h)()) || void 0 === op || op.send(xp.c.ItemBought, {
          categoryKey: gp,
          itemKey: Zp,
          shopVersion: Bp.d.get("_shopVersion"),
          userInput: Tp
        })
      },
      saveBedwarsQuickBuy(pp) {
        var op;
        let {
          pins: gp
        } = pp;
        null === (op = (0, Op.h)()) || void 0 === op || op.clientApi.sendMessageToServer(Eg.b, {
          bedwarsQuickBuyPins: gp
        })
      }
    };
    let tg = !1;
    var eg = gp(7443);
    const fg = Xo.q.LookFrozen | Xo.q.ClicksSuppressed;

    function Kg(pp, op) {
      var gp;
      null !== (gp = (0, Op.h)()) && void 0 !== gp && gp.send(pp, op) || console.warn(`[bloxd-wasm-client] message ${pp} not sent: no live game or the core's command ring is full`)
    }(0, yp.l)(Yp.$, (pp => {
      const op = (0, Qp.f)(Yp.$, pp);
      void 0 !== op && lp.e.Zl("setDiscordReportKey", op)
    }));
    const Ng = {
      ignorePlayer(pp) {
        Kg(xp.c.IgnoreUser, (0, xp.y)({
          zD: pp
        }))
      },
      reportPlayer(pp) {
        let {
          playerId: op,
          chatMsgId: gp,
          contextChatMsgIds: Zp,
          policy: Tp,
          details: zp
        } = pp;
        Kg(xp.c.UserReport, (0, xp.hb)({
          tD: op,
          eD: gp,
          policy: Tp,
          fD: zp,
          KD: Zp
        }))
      },
      reportWorldCodeChat(pp) {
        let {
          chatMsgId: op,
          policy: gp,
          details: Zp
        } = pp;
        Kg(xp.c.UserReport, (0, xp.hb)({
          tD: "",
          eD: op,
          policy: gp,
          fD: Zp,
          KD: []
        }))
      },
      requestDiscordReportKey(pp) {
        Kg(xp.c.ReqDiscordReportKey, (0, xp.K)(pp))
      },
      reportLobbyOrGame(pp) {
        let {
          target: op,
          policy: gp,
          details: Zp
        } = pp;
        "customGame" === op ? Kg(xp.c.CustomGameReport, (0, xp.r)({
          policy: gp,
          fD: Zp
        })) : Kg(xp.c.LobbyReport, (0, xp.B)({
          policy: gp,
          fD: Zp
        }))
      },
      updateMyCosmetic(pp) {
        Kg(xp.c.UpdateMyCosmetic, (0, xp.db)(pp))
      },
      holdEmoteWheel(pp) {
        !pp || Wo ? (0, eg.k)(fg, pp ? fg : 0) : lp.e.Zl("requestEmoteWheelHoldRelease")
      }
    };
    var pZ = gp(43245),
      oZ = gp(12357);
    const gZ = [0, 0, 0],
      ZZ = [0, 0, 0],
      TZ = [0, 0, 0],
      zZ = {
        blockAtViewPoint(pp) {
          let {
            x: op,
            y: gp
          } = pp;
          const Zp = (0, Op.h)();
          if (null === Zp || void 0 === Zp || !Zp.renderFrame.hasView) return null;
          const {
            renderFrame: Tp,
            clientApi: zp,
            api: Dp
          } = Zp;
          let ap = 0;
          return function(pp, op, gp, Zp, Tp, zp) {
            const Op = [Math.floor(op[0]), Math.floor(op[1]), Math.floor(op[2])],
              Dp = [0, 0, 0],
              ap = [1 / 0, 1 / 0, 1 / 0],
              Bp = [1 / 0, 1 / 0, 1 / 0];
            for (let bp = 0; bp < 3; bp++) Dp[bp] = Math.sign(gp[bp]), 0 !== Dp[bp] && (Bp[bp] = Math.abs(1 / gp[bp]), ap[bp] = (Op[bp] + (Dp[bp] > 0 ? 1 : 0) - op[bp]) / gp[bp]);
            let Ip = 0,
              lp = Math.abs(gp[0]) > Math.abs(gp[1]) ? 0 : 1;
            for (Math.abs(gp[2]) > Math.abs(gp[lp]) && (lp = 2); Ip <= Zp;) {
              if (pp(Op[0], Op[1], Op[2])) return Tp[0] = Op[0], Tp[1] = Op[1], Tp[2] = Op[2], zp[0] = 0, zp[1] = 0, zp[2] = 0, zp[lp] = -Dp[lp], !0;
              lp = ap[0] < ap[1] ? 0 : 1, ap[2] < ap[lp] && (lp = 2), Ip = ap[lp], Op[lp] += Dp[lp], ap[lp] += Bp[lp]
            }
            return !1
          }(((pp, op, gp) => (ap = zp.getBlockId(pp, op, gp), 0 !== ap)), Tp.cameraPosition, function(pp, op, gp, Zp) {
            const Tp = 2 * op - 1,
              zp = 1 - 2 * gp,
              Op = pp(0) - Tp * pp(3),
              Dp = pp(4) - Tp * pp(7),
              ap = pp(8) - Tp * pp(11),
              Bp = pp(1) - zp * pp(3),
              Ip = pp(5) - zp * pp(7),
              lp = pp(9) - zp * pp(11);
            Zp[0] = Dp * lp - ap * Ip, Zp[1] = ap * Bp - Op * lp, Zp[2] = Op * Ip - Dp * Bp;
            const bp = Zp[0] * pp(3) + Zp[1] * pp(7) + Zp[2] * pp(11) < 0 ? -1 : 1,
              jp = Math.hypot(Zp[0], Zp[1], Zp[2]) * bp;
            return Zp[0] /= jp, Zp[1] /= jp, Zp[2] /= jp, Zp
          }((pp => Mp.u.viewProj(Dp.apiView, 0, pp)), op, gp, gZ), 128, ZZ, TZ) ? {
            pos: [ZZ[0], ZZ[1], ZZ[2]],
            normal: [TZ[0], TZ[1], TZ[2]],
            name: (0, oZ.h)(ap)
          } : null
        }
      },
      OZ = {
        setBlockHighlight(pp) {
          var op;
          null === (op = (0, Op.h)()) || void 0 === op || op.setBlockHighlight(pp)
        }
      };
    var DZ = gp(2623),
      aZ = gp(43249),
      BZ = gp(43089),
      IZ = gp(43258),
      lZ = gp(2772),
      bZ = gp(961);
    const jZ = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      qZ = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * jZ.fallbackRem,
        asked: new Set
      },
      CZ = 2e3,
      iZ = 4;
    let UZ = [],
      rZ = !1,
      dZ = !1,
      VZ = !1;
    const vZ = new Set,
      SZ = [];
    let RZ = 0,
      FZ = null;

    function AZ() {
      return rZ && (0, aZ.j)()
    }

    function yZ() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zp.gameBridge.latest("inventory");
      if (VZ && !dZ) {
        for (const gp of pp.player) {
          var op;
          if (null !== gp) sZ(null !== (op = gp.icon) && void 0 !== op ? op : gp.name, jZ)
        }
        for (const pp of [...Mp.I, ...UZ]) sZ(pp, qZ);
        LZ()
      }
    }

    function sZ(pp, op) {
      op.asked.has(pp) || vZ.has(pp) || ("model" === Zp.gameBridge.lookup("itemIcon", pp).kind ? (op.asked.add(pp), SZ.push({
        name: pp,
        slot: op
      })) : vZ.add(pp))
    }

    function JZ(pp) {
      UZ = pp, yZ()
    }

    function LZ() {
      !VZ || dZ || null !== FZ || 0 === SZ.length || RZ >= iZ || (FZ = (0, bZ.d)((() => {
        FZ = null;
        const pp = SZ.shift();
        void 0 !== pp && VZ && (RZ++, async function(pp, op) {
          var gp, Tp;
          if (await (0, aZ.o)(), !VZ) return void op.asked.delete(pp);
          if (!(0, aZ.j)()) return void(dZ = !0);
          const zp = window.devicePixelRatio,
            Op = null !== (gp = null === (Tp = document.querySelector(op.icon)) || void 0 === Tp ? void 0 : Tp.getBoundingClientRect().width) && void 0 !== gp ? gp : 0,
            Dp = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            ap = Math.round((Op > 0 ? Op : op.fallbackRem * Dp) * zp);
          try {
            await Zp.gameBridge.query("blockIcon", {
              name: pp,
              size: ap,
              lineWidth: (0, lZ.b)(zp)
            }) || op.asked.delete(pp)
          } catch {
            op.asked.delete(pp)
          }
        }(pp.name, pp.slot).finally((() => {
          RZ--, LZ()
        })), LZ())
      }), {
        timeoutMs: CZ
      }))
    }
    var kZ = gp(40769),
      MZ = gp(43266),
      nZ = gp(43269),
      XZ = gp(6047),
      mZ = gp(6053);
    let WZ = null,
      cZ = null;

    function GZ(pp) {
      const op = pp.startsWith(mZ.k),
        [gp, Zp = gp, Tp = gp] = (op ? pp.slice(mZ.k.length) : pp).split(mZ.h);
      return {
        top: gp,
        left: Zp,
        right: Tp,
        half: op
      }
    }

    function wZ(pp) {
      const op = null === WZ ? void 0 : (0, XZ.d)(pp),
        gp = void 0 === op ? 0 : WZ.codes[op];
      return 0 === gp ? void 0 : WZ.pool[gp - 1]
    }
    var PZ = gp(6041);
    let HZ = null,
      uZ = null;
    let YZ = null,
      xZ = null;

    function QZ(pp) {
      var op, gp;
      return null !== (op = null === (gp = xZ) || void 0 === gp ? void 0 : gp.drawnBlockModelIconUrl(pp)) && void 0 !== op ? op : null
    }
    var EZ = gp(40731),
      hZ = gp(40753);
    const tZ = "item:";
    let eZ = null,
      fZ = null,
      KZ = null,
      NZ = null,
      pT = !1,
      oT = !1;

    function gT() {
      return oT || (oT = !0, (YZ ??= gp.e(4).then((() => gp(65162))).then((pp => (xZ = pp, !0)), (pp => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", pp), !1))), YZ).then((pp => {
        pp && (0, DZ.d)()
      }))), KZ ??= Promise.all([(0, PZ.g)(), (cZ ??= gp.e(1).then((() => gp(65158))).then((pp => {
        let {
          BLOCK_FACE_RUNS: op,
          BLOCK_FACES: gp,
          MAX_FACE_ITEM_ID: Zp
        } = pp;
        WZ = {
          codes: (0, mZ.x)(op, Zp + 1),
          pool: gp.split(mZ.p).map(GZ)
        }
      }), (pp => {
        throw cZ = null, pp
      })), cZ), (0, hZ.e)(), gp.e(273).then((() => gp(38252)))]).then((pp => {
        let [, , op, gp] = pp;
        op.followBundledTextures(), eZ = op, fZ = gp, (0, DZ.d)()
      }), (pp => {
        KZ = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", pp)
      })), KZ
    }

    function ZT(pp) {
      var op, gp;
      return null !== (op = null === (gp = (0, EZ.f)()) || void 0 === gp ? void 0 : gp.textureUrl(pp)) && void 0 !== op ? op : eZ.itemSpriteUrl(pp)
    }

    function TT(pp) {
      var op, gp;
      return null !== (op = null === (gp = (0, EZ.f)()) || void 0 === gp ? void 0 : gp.textureUrl(pp)) && void 0 !== op ? op : eZ.blockTextureUrl(pp)
    }

    function zT(pp) {
      var op;
      return null !== (op = (0, PZ.e)(pp)) && void 0 !== op ? op : pp
    }

    function OT(pp) {
      const op = (0, EZ.f)();
      return null !== op && (null !== op.textureUrl(zT(pp)) || function(pp) {
        var op, gp;
        return null !== (op = null === (gp = xZ) || void 0 === gp ? void 0 : gp.blockModelIconModels(pp)) && void 0 !== op ? op : [pp]
      }(pp).some((pp => null !== op.modelUrl(pp))))
    }

    function DT(pp, op) {
      var gp, Zp, Tp;
      return null !== (gp = null !== (Zp = null !== (Tp = TT(pp)) && void 0 !== Tp ? Tp : null === op || void 0 === op ? void 0 : op.rotated[pp]) && void 0 !== Zp ? Zp : null === op || void 0 === op ? void 0 : op.animated[pp]) && void 0 !== gp ? gp : eZ.notFoundUrl()
    }

    function aT(pp) {
      return void 0 !== (0, XZ.d)(pp) ? pp : /^[1-9][0-9]*$/.test(pp) ? (0, XZ.f)(Number(pp)) : void 0
    }

    function BT(pp) {
      var op;
      if (pp.startsWith(tZ)) {
        var gp;
        const op = (0, PZ.e)(pp.slice(5));
        return null !== (gp = void 0 === op ? null : ZT(op)) && void 0 !== gp ? gp : eZ.notFoundUrl()
      }
      return null !== (op = eZ.particleUrl(pp)) && void 0 !== op ? op : eZ.notFoundUrl()
    }

    function IT(pp, op) {
      return "StairsBlock" === pp ? pp : op ? "SlabBlock" : "CubeBlock"
    }
    const lT = {
        async blockIcon(pp) {
          var op;
          let {
            name: Zp,
            size: Tp,
            lineWidth: zp
          } = pp;
          await gT();
          const Op = null !== (op = aT(Zp)) && void 0 !== op ? op : Zp,
            Dp = function(pp, op, gp) {
              return null !== xZ && xZ.hasBlockModelIcon(pp) ? xZ.getBlockModelIconUrl(pp, op, gp) : null
            }(Op, Tp, zp);
          if (null !== Dp) return Dp;
          const ap = wZ(Op),
            Bp = (0, XZ.d)(Op),
            Ip = void 0 === Bp || null === fZ ? void 0 : fZ.itemTypeNameOf(Bp);
          if (null === eZ || void 0 === ap) return "";
          const lp = [ap.top, ap.left, ap.right].some((pp => null === TT(pp))),
            bp = lp ? await (NZ ??= gp.e(10).then((() => gp(38640))).then((pp => (pT && (pT = !1, (0, DZ.d)()), {
              rotated: pp.rotatedBlockTextures,
              animated: pp.animatedBlockTextures
            })), (pp => (NZ = null, pT = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", pp), null))), NZ) : null;
          if (lp && null === bp) return "";
          const jp = {
              top: DT(ap.top, bp),
              left: DT(ap.left, bp),
              right: DT(ap.right, bp),
              itemType: IT(Ip, ap.half)
            },
            qp = (0, EZ.e)(),
            Cp = 0 === qp ? Op : `${Op}#${qp}`;
          return (await (HZ ??= gp.e(2).then((() => gp(65160))).then((pp => (uZ = pp, pp)), (pp => {
            throw HZ = null, pp
          })), HZ)).drawBlockIconUrl(Cp, Tp, zp, (() => jp))
        }
      },
      bT = {
        itemIcon: function(pp) {
          var op, gp, Tp, zp;
          if (null === eZ) return gT(), Zp.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(pp);
          if ((0, MZ.e)(pp)) return {
            kind: "icon",
            url: null !== (gp = null !== (Tp = null === (zp = (0, EZ.f)()) || void 0 === zp ? void 0 : zp.textureUrl(pp)) && void 0 !== Tp ? Tp : eZ.ingameIconUrl(pp)) && void 0 !== gp ? gp : eZ.notFoundUrl()
          };
          if (pp.startsWith(MZ.d)) return {
            kind: "icon",
            url: BT(pp.slice(MZ.d.length))
          };
          if (0 === (0, XZ.i)()) return (0, nZ.d)(), Zp.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(pp);
          const Op = null !== (op = aT(pp)) && void 0 !== op ? op : pp,
            Dp = (0, XZ.d)(Op),
            ap = void 0 === Dp ? void 0 : fZ.itemTypeNameOf(Dp);
          if (void 0 !== wZ(Op)) return {
            kind: "drawnBlock"
          };
          const Bp = function(pp) {
            var op;
            return null !== (op = ZT(zT(pp))) && void 0 !== op ? op : eZ.notFoundUrl()
          }(Op);
          if (function(pp) {
              return null !== xZ && xZ.hasBlockModelIcon(pp)
            }(Op) && !OT(Op)) return {
            kind: "model",
            url: Bp,
            drawn: QZ(Op)
          };
          if ("Gun" === ap) return {
            kind: "gun",
            url: Bp
          };
          if (void 0 !== Dp && "GrayscaleArmour" === fZ.itemTypeOf(Dp) || Object.hasOwn(kZ.c, Op)) {
            var Ip;
            const op = null !== (Ip = (0, kZ.f)(pp)) && void 0 !== Ip ? Ip : (0, kZ.f)(Op);
            if (op) return {
              kind: "item",
              url: Bp,
              tint: op
            }
          }
          return {
            kind: "item",
            url: Bp
          }
        },
        hasIcon: function(pp) {
          return void 0 !== aT(pp) || (0, MZ.e)(pp) || pp.startsWith(MZ.d)
        },
        isItemName: function(pp) {
          return void 0 !== aT(pp)
        }
      };

    function jT() {
      (0, Zp.installPageSources)({
        commands: {
          ...Zp.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: BZ.o,
          prewarmCreativeIcons: JZ
        },
        queries: lT,
        lookups: {
          ...Zp.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...bT,
          jR: BZ.f,
          drawCallStats: IZ.i,
          iconsDrawAhead: AZ
        }
      }), (0, DZ.d)(), gT(), (0, Eo.isWebKit)() || (0, aZ.o)(), rZ || (rZ = !0, lp.e.subscribe("gameJoined", (() => {
        var pp;
        VZ = !1, null === (pp = FZ) || void 0 === pp || pp(), FZ = null;
        for (const {
            name: op,
            slot: gp
          }
          of SZ.splice(0)) gp.asked.delete(op)
      })), lp.e.subscribe("gamePlayable", (() => {
        VZ = !0, yZ()
      })), Zp.gameBridge.subscribe("inventory", yZ), Zp.gameBridge.subscribe("itemIconsVersion", (() => {
        vZ.clear(), yZ()
      })))
    }
    var qT = gp(767),
      CT = gp(43275);

    function iT(pp) {
      return pp.map(Math.floor).join(" ")
    }

    function UT(pp) {
      return null === pp.amount || 1 === pp.amount ? pp.name : `${pp.amount} ${pp.name}`
    }
    var rT = gp(42956);

    function dT(pp) {
      var op, gp, Zp;
      if (!pp) return rT.d;
      const Tp = pp.playerFeet();
      if (!Tp) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: zp,
        heldSlot: Op
      } = pp.inventory();
      return function(pp) {
        const op = [];
        null !== pp.game && op.push(`Game: ${pp.game}.`);
        const gp = null === pp.health ? "" : `, health ${Math.round(pp.health)}${null===pp.maxHealth?"":` of ${Math.round(pp.maxHealth)}`}`;
        op.push(`The player (the creator) stands at ${iT(pp.position)}${gp}, ${pp.creative?"in":"not in"} creative mode.`);
        const Zp = pp.slots[pp.heldSlot];
        op.push(Zp ? `Holding (slot ${pp.heldSlot}): ${UT(Zp)}.` : `Holding nothing (slot ${pp.heldSlot} is empty).`);
        const Tp = pp.slots.flatMap(((pp, op) => pp ? [`slot ${op}: ${UT(pp)}`] : []));
        op.push(Tp.length > 0 ? `Inventory: ${Tp.join(", ")}.` : "Inventory: empty.");
        const zp = op => Math.hypot(op.position[0] - pp.position[0], op.position[1] - pp.position[1], op.position[2] - pp.position[2]),
          Op = [...pp.nearby].sort(((pp, op) => zp(pp) - zp(op)));
        if (0 === Op.length) op.push("No other players or mobs are near enough to see.");
        else {
          op.push("Near them, nearest first:");
          for (const pp of Op.slice(0, 20)) {
            const gp = "player" === pp.kind ? `player "${pp.name||"?"}"` : pp.name && pp.name !== pp.kind ? `${pp.kind} "${pp.name}"` : pp.kind,
              Zp = Math.round(zp(pp));
            op.push(`- ${gp} at ${iT(pp.position)}, ${Zp} block${1===Zp?"":"s"} away`)
          }
          Op.length > 20 && op.push(`- and ${Op.length-20} more further away`)
        }
        return pp.droppedItems > 0 && op.push(`${pp.droppedItems} dropped item${1===pp.droppedItems?" is":"s are"} on the ground nearby.`), op.join("\n")
      }({
        game: null !== (op = (0, fo.b)().gameNameWithVariation) && void 0 !== op ? op : null,
        position: Tp,
        health: null !== (gp = Bp.d.get("_health")) && void 0 !== gp ? gp : null,
        maxHealth: null !== (Zp = Bp.d.get("_totalMaxHealth")) && void 0 !== Zp ? Zp : null,
        creative: !0 === Bp.d.get("creative"),
        heldSlot: Op,
        slots: zp,
        nearby: pp.nearby(),
        droppedItems: pp.droppedItems()
      })
    }

    function VT(pp) {
      if (null === pp || void 0 === pp || !pp.isCoreRunning) return null;
      const {
        api: op,
        chunks: gp,
        items: Zp,
        tables: Tp
      } = pp;
      return {
        playerFeet() {
          const pp = op.kS(op.localId);
          return null !== pp && void 0 !== pp && pp.every(Number.isFinite) ? pp : null
        },
        chunkBlocks: pp => gp.isLoaded(pp[0], pp[1], pp[2]) ? (pp, op, Zp) => gp.SO(pp, op, Zp) : null,
        blockName: pp => Tp.nameOfId(pp),
        inventory: () => ({
          slots: Zp.playerItems().map((pp => pp ? {
            name: pp.name,
            amount: pp.amount
          } : null)),
          heldSlot: Zp.selectedSlot
        }),
        nearby() {
          const gp = [];
          for (let Tp = 0; Tp < op.idStr.length; Tp++) {
            var Zp;
            const zp = op.idStr[Tp],
              Op = op.serverIds[Tp],
              Dp = op.kinds[Tp];
            if (null === zp || op.isLocal(Op) || Dp >>> Mp.d !== Mp.t.Lifeform) continue;
            const ap = op.kS(Op),
              Bp = qT.i[Dp & Mp.h];
            ap && void 0 !== Bp && gp.push({
              kind: "Player" === Bp ? "player" : Bp,
              name: null !== (Zp = pp.clientApi.getEntityName(zp)) && void 0 !== Zp ? Zp : null,
              position: ap
            })
          }
          return gp
        },
        droppedItems() {
          let pp = 0;
          for (let gp = 0; gp < op.idStr.length; gp++) null !== op.idStr[gp] && op.kinds[gp] >>> Mp.d === Mp.t.Item && pp++;
          return pp
        }
      }
    }
    const vT = {
        worldCodeAiChunk: pp => Promise.resolve(function(pp, op) {
          if (!pp) return rT.b;
          const gp = pp.playerFeet();
          if (!gp) return "The player isn't in the world yet, so no blocks can be seen.";
          const Zp = kp.e.dl,
            Tp = (0, CT.i)(null !== op && void 0 !== op ? op : gp, Zp),
            zp = pp.chunkBlocks(Tp);
          return zp ? (0, CT.c)(Tp, Zp, ((op, gp, Zp) => {
            const Tp = zp(op, gp, Zp);
            return 0 === Tp ? null : pp.blockName(Tp).split("|")[0]
          }), gp) : `The chunk from ${Tp.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${gp.map(Math.floor).join(" ")}.`
        }(VT((0, Op.h)()), pp)),
        worldCodeAiGameState: () => Promise.resolve(dT(VT((0, Op.h)())))
      },
      ST = function(pp) {
        const op = mg(),
          Zp = mg(),
          Tp = new Set,
          zp = new Set,
          Op = () => {
            var op, gp;
            return null !== (op = null === (gp = pp.runtime()) || void 0 === gp ? void 0 : gp.currentViewer) && void 0 !== op ? op : null
          };
        let Dp = null,
          ap = null;
        const Bp = (pp, op) => ({
            current: pp,
            watch(gp) {
              let Zp = pp();
              return op.add((() => {
                const op = pp();
                op !== Zp && (Zp = op, gp(op))
              }))
            }
          }),
          Ip = pp => ({
            watch: op => (pp.add(op), () => {
              pp.delete(op)
            })
          }),
          jp = pp => {
            const op = Op(),
              gp = null === op || void 0 === op ? void 0 : op.view;
            op && gp && op.seek(Math.max(0, Math.min(gp.totalTicks - 1, gp.Ll + pp * Sp.Rd)))
          },
          qp = {
            replay: Bp((() => {
              var pp;
              const op = Op(),
                gp = null !== (pp = null === op || void 0 === op ? void 0 : op.view) && void 0 !== pp ? pp : null;
              return null === op || null === gp || gp.state === Sp.Bd.None ? (Dp = null, null) : (Dp = (0, bp.r)(Dp, {
                id: op.id,
                Ll: gp.Ll,
                totalTicks: gp.totalTicks,
                pb: Sp.Rd,
                playing: gp.state === Sp.Bd.Playing,
                speed: gp.speed,
                cameraMode: gp.cameraMode,
                freecam: "freecam" === gp.cameraMode
              }), Dp)
            }), op),
            replayEdits: Bp((() => {
              var pp;
              const op = Op(),
                gp = null !== (pp = null === op || void 0 === op ? void 0 : op.view) && void 0 !== pp ? pp : null;
              return null === op || null === gp || gp.state === Sp.Bd.None ? (ap = null, null) : (ap = (0, bp.r)(ap, {
                cameraKeyframes: [...op.keyframes],
                playbackMark: gp.mark,
                fileName: op.fileName,
                unsavedChanges: op.unsavedChanges,
                suggestSaveAs: op.suggestSaveAs
              }), ap)
            }), op),
            replayRecorder: Bp((() => {
              var op, gp;
              return null !== (op = null === (gp = pp.runtime()) || void 0 === gp ? void 0 : gp.recorder.current) && void 0 !== op ? op : Mg.e.states.replayRecorder.current()
            }), Zp),
            replayVideoExporting: {
              current: Lg.d,
              watch: pp => (0, lp.f)("replayViewer|videoExportChanged", (() => {
                pp((0, Lg.d)())
              }))
            }
          },
          Cp = {
            replayUiActionRequested: Ip(zp),
            replayViewerRequested: Ip(Tp)
          },
          ip = pp => {
            for (const op of Tp) op(pp)
          },
          Up = () => {
            var Zp;
            !0 === (null === (Zp = Op()) || void 0 === Zp ? void 0 : Zp.isOpen) && Promise.all([gp.e(132), gp.e(91)]).then((() => gp(65151))).then((gp => {
              let {
                startWasmReplayVideoExport: Zp
              } = gp;
              return Zp({
                viewer: Op,
                canvas: () => {
                  var op, gp;
                  return null !== (op = null === (gp = pp.canvas) || void 0 === gp ? void 0 : gp.call(pp)) && void 0 !== op ? op : null
                },
                watchViewer: op.add,
                requestViewer: ip
              })
            }), (pp => {
              console.error("Couldn't load the video export", pp), ig.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((pp => {
              console.error("The video export failed", pp)
            }))
          },
          rp = {
            replayAction(pp) {
              if ((0, Lg.d)()) return;
              const op = Op();
              switch (pp) {
                case "replaySkipBack":
                  jp(-1);
                  break;
                case "replaySkipForward":
                  jp(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== op && void 0 !== op && op.view && op.setSpeed((0, Jg.d)(op.view.speed, "replaySpeedUp" === pp ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === op || void 0 === op || op.addKeyframe()
              }
            },
            setReplayPlaying(pp) {
              var op, gp;
              (0, Lg.d)() || (pp ? null === (op = Op()) || void 0 === op || op.play() : null === (gp = Op()) || void 0 === gp || gp.pause())
            },
            seekReplay(pp) {
              var op;
              let {
                Ll: gp,
                ignorePlaybackMark: Zp
              } = pp;
              null === (op = Op()) || void 0 === op || op.seek(gp, null !== Zp && void 0 !== Zp && Zp)
            },
            setReplayCameraMode(pp) {
              var op;
              null === (op = Op()) || void 0 === op || op.setCameraMode(pp)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(pp) {
              var op;
              null === (op = Op()) || void 0 === op || op.setKeyframe(pp)
            },
            moveReplayCameraKeyframe(pp) {
              var op;
              let {
                from: gp,
                to: Zp
              } = pp;
              null === (op = Op()) || void 0 === op || op.moveKeyframe(gp, Zp)
            },
            deleteReplayCameraKeyframes(pp) {
              var op;
              let {
                start: gp,
                end: Zp
              } = pp;
              null === (op = Op()) || void 0 === op || op.deleteKeyframes(gp, Zp)
            },
            setReplayPlaybackMark(pp) {
              var op;
              null === (op = Op()) || void 0 === op || op.setMark(pp)
            },
            cropReplay(pp) {
              var op, gp;
              let {
                start: Zp,
                end: Tp
              } = pp;
              return !(0, Lg.d)() && (null !== (op = null === (gp = Op()) || void 0 === gp ? void 0 : gp.crop(Zp, Tp)) && void 0 !== op && op)
            },
            holdReplayForShaderPackFailure(pp) {
              const op = Op();
              op && (op.holdForShaderPackFailure(), function(pp) {
                Promise.resolve().then((() => gp(5574))).then((op => {
                  let {
                    shaderPackPage: gp
                  } = op;
                  gp.block(pp)
                })).catch((pp => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", pp)
                }))
              }(pp))
            },
            exportReplayVideo() {
              Up()
            },
            toggleRecording() {
              var op;
              null === (op = pp.runtime()) || void 0 === op || op.recorder.toggleRecording()
            },
            saveClip() {
              var op;
              null === (op = pp.runtime()) || void 0 === op || op.recorder.saveClip()
            },
            setRecorderPrefs(op) {
              var gp;
              let {
                clipping: Zp,
                clipSeconds: Tp
              } = op;
              null === (gp = pp.runtime()) || void 0 === gp || gp.recorder.setPrefs(Zp, Tp)
            },
            setReplayViewerOpen(op) {
              var gp;
              (0, ko.h)(op) && (null === (gp = pp.runtime()) || void 0 === gp || gp.recorder.viewerShown(op))
            },
            recordFlyingMiddleText(op) {
              var gp;
              let {
                content: Zp,
                np: Tp,
                angle: zp,
                Xp: Op
              } = op;
              null === (gp = pp.runtime()) || void 0 === gp || gp.recorder.recordFlyingText(JSON.stringify(Zp), Tp, zp, Op)
            },
            dragReplayCamera(op) {
              var gp;
              let {
                dx: Zp,
                dy: Tp
              } = op;
              null === (gp = pp.freecam()) || void 0 === gp || gp.drag(Zp, Tp)
            },
            moveReplayFreecam(op) {
              var gp;
              null === (gp = pp.freecam()) || void 0 === gp || gp.move(op)
            },
            holdReplayFreecamVertical(op) {
              var gp;
              let {
                action: Zp,
                held: Tp
              } = op;
              null === (gp = pp.freecam()) || void 0 === gp || gp.holdVertical(Zp, Tp)
            }
          },
          dp = pp => {
            var op;
            const gp = Op(),
              Zp = null !== (op = null === gp || void 0 === gp ? void 0 : gp.view) && void 0 !== op ? op : null;
            ng.has(pp) ? (pp => {
              for (const op of zp) op(pp)
            })(pp) : Xg.has(pp) ? rp.replayAction(pp) : "replayPlayPause" === pp ? gp && Zp && Zp.state !== Sp.Bd.None && rp.setReplayPlaying(Zp.state !== Sp.Bd.Playing) : "replayChangeCameraMode" === pp ? null === gp || void 0 === gp || gp.cycleCameraMode() : "replayExit" === pp ? !0 === (null === gp || void 0 === gp ? void 0 : gp.inPlayback) && (0, fo.m)((0, kg.d)()) : "replayExportVideo" === pp && Up()
          };
        let Vp = !1;
        return {
          states: qp,
          events: Cp,
          commands: rp,
          lookups: {
            replayCamera() {
              var op, gp, Zp;
              return !0 !== (null === (op = Op()) || void 0 === op ? void 0 : op.isOpen) ? null : null !== (gp = null === (Zp = pp.cameraView) || void 0 === Zp ? void 0 : Zp.call(pp)) && void 0 !== gp ? gp : null
            },
            leaveGameReloadsPage() {
              var pp;
              return !0 === (null === (pp = Op()) || void 0 === pp ? void 0 : pp.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var pp;
              const gp = !0 === (null === (pp = Op()) || void 0 === pp ? void 0 : pp.inPlayback);
              gp !== Vp && (Vp = gp, lp.e.Zl("connectedGameChanged")), op.fire()
            },
            recorderChanged: Zp.fire,
            keyDown: pp => {
              var op;
              switch (pp) {
                case "recordGame":
                  return void rp.toggleRecording();
                case "recordClip":
                  return void((0, ko.e)() || rp.saveClip())
              }(0, Lg.d)() || ("replayViewerOpen" !== pp ? pp.startsWith("replay") && ((0, ko.e)() || !0 === (null === (op = Op()) || void 0 === op ? void 0 : op.inPlayback)) && dp(pp) : ip("toggle"))
            }
          }
        }
      }({
        runtime: Tp.h,
        cameraView: () => {
          var pp;
          const op = null === (pp = (0, Op.h)()) || void 0 === pp ? void 0 : pp.renderFrame;
          if (!op) return null;
          const [gp, Zp, Tp] = op.cameraPosition, [zp, Dp, ap] = op.cameraDirection;
          return {
            position: [gp, Zp, Tp],
            direction: [zp, Dp, ap]
          }
        },
        canvas: () => {
          var pp, op, gp;
          return null !== (pp = null === (op = (gp = (0, zp.L)()).canvas) || void 0 === op ? void 0 : op.call(gp)) && void 0 !== pp ? pp : null
        },
        freecam: Tp.e
      }),
      RT = {
        states: {
          ...So,
          ...so.i,
          ...ST.states,
          ...Gg,
          ...po
        },
        events: {
          ...Ro,
          ...sp,
          ...so.e,
          ...Gp.d,
          ...pZ.g,
          ...ST.events,
          ...wg,
          ...cp.g
        },
        commands: {
          ...Wp,
          ...Ao,
          ...Lp,
          ...so.d,
          ...Vg,
          ...Ng,
          ...cp.e,
          ...pg,
          ...ST.commands,
          ...hg,
          ...oo,
          ...OZ,
          ...Jo
        },
        queries: {
          ...so.f,
          ...vT
        },
        lookups: {
          ...yo,
          ...hp,
          ...pZ.k,
          ...ST.lookups,
          ...mp,
          ...sg,
          ...zZ,
          ...go
        }
      };

    function FT() {
      (0, Dp.e)(yp.m), (0, Tp.j)(ST.feed), (0, Gp.e)(), Sg(), tg || (tg = !0, (0, yp.l)(Yp.t, (pp => {
        const op = (0, Qp.f)(Yp.t, pp);
        (0, Qp.e)(op) && lp.e.Zl("showShopFromServer", {
          toggle: op.Zz,
          Tz: op.Tz
        }, !0)
      })), (0, yp.l)(vp.yc.OverShopInfo, (pp => {
        const op = (0, Qp.i)(pp);
        (0, Qp.e)(op) && lp.e.Zl("overShopInfo", op.info, !0)
      })), (0, yp.l)(vp.yc.ShowShopTutorial, (() => {
        lp.e.Zl("showShopTutorial", null, !0)
      }))), xg || (xg = !0, (0, yp.f)((() => {
        var pp;
        (0, Pg.resetLeaveEvents)(), null === (pp = Qg) || void 0 === pp || pp(), Qg = (0, yp.b)() ? (0, ug.onVisitSessionGameServerConnected)(yp.b) : null, (0, yp.b)() || lp.e.IU()
      })), (0, yp.l)(vp.yc.SetCookie, (pp => {
        const op = (0, Qp.i)(pp),
          gp = (0, fo.b)().gameNameWithVariation;
        (0, Qp.e)(op) && "string" === typeof op.key && null !== gp && (0, Hg.setCookie)(gp, op.key, op.value)
      })), (0, yp.l)(vp.yc.LeaveValues, (pp => {
        const op = (0, Qp.i)(pp);
        if ((0, Qp.e)(op) && "string" === typeof op.leaveEventType) {
          const {
            leaveEventType: pp,
            category: gp,
            subCategory: Zp,
            value: Tp
          } = op;
          (0, Pg.updateLeaveValue)({
            leaveEventType: pp,
            category: gp,
            subCategory: Zp,
            value: Tp
          })
        }
      })), (0, yp.l)(vp.yc.CustomAnalyticsEvent, (pp => {
        const op = (0, Qp.i)(pp);
        if ((0, Qp.e)(op) && "string" === typeof op.cat1) {
          const {
            cat1: pp,
            cat2: gp,
            cat3: Zp,
            value: Tp
          } = op;
          (0, Pg.logCustomAnalyticsEvent)({
            cat1: pp,
            cat2: gp,
            cat3: Zp,
            value: Tp
          })
        }
      })), (0, yp.l)(vp.yc.ProgressionEvent, (pp => {
        const op = (0, Qp.i)(pp);
        if ((0, Qp.e)(op)) {
          const {
            type: pp,
            location1: gp,
            location2: Zp,
            location3: Tp,
            score: zp
          } = op;
          (0, Pg.logProgressionEvent)({
            type: pp,
            location1: gp,
            location2: Zp,
            location3: Tp,
            score: zp
          })
        }
      })), (0, yp.l)(vp.yc.ResourceEvent, (pp => {
        const op = (0, Qp.i)(pp);
        if ((0, Qp.e)(op)) {
          const {
            type: pp,
            resourceType: gp,
            amount: Zp,
            category: Tp,
            itemName: zp
          } = op;
          (0, Pg.logResourceEvent)({
            type: pp,
            resourceType: gp,
            amount: Zp,
            category: Tp,
            itemName: zp
          })
        }
      })), (0, yp.l)(vp.yc.LeaderboardResponse, (pp => {
        const op = (0, Qp.i)(pp);
        if ((0, Qp.e)(op)) {
          const {
            category: pp,
            timeframe: gp,
            seeTop: Zp,
            data: Tp
          } = op;
          lp.e.Zl("leaderboardResponse", {
            category: pp,
            timeframe: gp,
            seeTop: Zp,
            data: Tp
          })
        }
      })), (0, yp.l)(Yp.x, (pp => {
        const op = (0, Qp.f)(Yp.x, pp);
        "string" === typeof op && (0, Yg.d)(pp.conn, op)
      })), (0, yp.l)(Yp.z, (pp => {
        const op = (0, Qp.f)(Yp.z, pp);
        "string" === typeof op && console.error(`[logErrorToConsole]: ${op}`)
      }))), ep(), (0, pZ.d)(), No || (No = !0, (0, yp.l)(Yp.k, (pp => {
        const op = (0, Qp.f)(Yp.k, pp);
        void 0 !== op && (0, Ko.n)(op)
      }))), Bg(), Yo(), zo || (zo = !0, (0, zp.v)(Oo)), Zp.gameBridge.attach(RT), jT()
    }
  },
  40753: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      e: () => Dp
    });
    var Zp = gp(40762);
    let Tp = null,
      zp = null;

    function Op() {
      return Tp ??= gp.e(84).then((() => gp(44617))).catch((pp => {
        throw Tp = null, pp
      })), Tp
    }

    function Dp() {
      return zp ??= Promise.all([Op(), (0, Zp.f)()]).then((pp => {
        let [op] = pp;
        return op
      }), (pp => {
        throw zp = null, pp
      })), zp
    }
  },
  40621: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    const Zp = {
      wait: function(pp) {
        return new Promise((op => {
          setTimeout(op, pp)
        }))
      },
      stallMs: 2e4
    };
    class Tp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zp;
        this.url = pp, this.options = op, this.timing = gp, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = pp
      }
      ready() {
        if (null === this.fetched) {
          const pp = new AbortController;
          this.fetchAbort = pp, this.fetched = this.fetchWithRetries(pp.signal).then((op => (this.fetchAbort === pp && (this.fetchAbort = null), op)))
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
      async fetchWithRetries(pp) {
        for (let op = 0;; op++) {
          const gp = new URL(this.url);
          if (op > 0 && gp.searchParams.set("cache-bust", `${Date.now()}-${op}`), await this.fetchWhole(gp, pp)) return this.scriptUrl = gp, !0;
          if (op >= 3 || pp.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** op), pp.aborted) return !1
        }
      }
      async fetchWhole(pp, op) {
        const gp = new AbortController;
        let Zp;
        const Tp = () => {
            clearTimeout(Zp), Zp = setTimeout((() => {
              gp.abort()
            }), this.timing.stallMs)
          },
          zp = () => {
            gp.abort()
          };
        op.addEventListener("abort", zp, {
          once: !0
        }), Tp();
        try {
          var Op;
          const op = await fetch(pp, {
            signal: gp.signal
          });
          if (!op.ok) return !1;
          const Zp = null === (Op = op.body) || void 0 === Op ? void 0 : Op.getReader();
          if (!Zp) return !1;
          for (;;) {
            const {
              done: pp
            } = await Zp.read();
            if (pp) return !0;
            Tp()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Zp), op.removeEventListener("abort", zp)
        }
      }
    }
  },
  40769: (pp, op, gp) => {
    function Zp(pp) {
      let op = zp[pp];
      const gp = pp.split(" ");
      if (gp.splice(gp.length - 2, 2), gp.length > 0) {
        const pp = gp.join(" "),
          Zp = Tp[pp];
        Zp && (op = Zp)
      }
      return op
    }
    gp.d(op, {
      c: () => zp,
      f: () => Zp
    });
    const Tp = {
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
      zp = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42087: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp
    });
    const Zp = {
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
  38270: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp,
      e: () => Tp
    });
    const Zp = "bedwarsQuickBuy",
      Tp = ["damage", "protection", "generator"]
  },
  7465: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp
    });
    const Zp = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);