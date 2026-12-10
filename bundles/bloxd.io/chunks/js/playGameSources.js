export const id = 61;
export const ids = [61];
export const modules = {
  42297: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr,
      i: () => Vr,
      l: () => xr
    });
    const mr = 6e3;

    function xr(rr, Wr) {
      return [Math.floor(rr[0] / Wr) * Wr, Math.floor(rr[1] / Wr) * Wr, Math.floor(rr[2] / Wr) * Wr]
    }

    function Vr(rr) {
      const Wr = (null !== rr && void 0 !== rr ? rr : "").match(/-?\d+(?:\.\d+)?/g);
      return Wr && Wr.length >= 3 ? [Number(Wr[0]), Number(Wr[1]), Number(Wr[2])] : null
    }

    function Zr(rr, Wr) {
      return rr === Wr ? String(rr) : `${rr}-${Wr}`
    }

    function dr(rr, Wr, or, mr) {
      const xr = [];
      let Vr = new Map;
      for (let Zr = rr[2]; Zr < rr[2] + Wr; Zr++) {
        const dr = new Map;
        let Rr = rr[0];
        for (; Rr < rr[0] + Wr;) {
          const xr = mr(Rr, or, Zr);
          let gr = Rr;
          for (; gr + 1 < rr[0] + Wr && mr(gr + 1, or, Zr) === xr;) gr++;
          if (null !== xr) {
            const rr = `${Rr} ${gr} ${xr}`,
              Wr = Vr.get(rr);
            Wr ? (Wr.z1 = Zr, Vr.delete(rr), dr.set(rr, Wr)) : dr.set(rr, {
              x0: Rr,
              x1: gr,
              z0: Zr,
              z1: Zr,
              name: xr
            })
          }
          Rr = gr + 1
        }
        xr.push(...Vr.values()), Vr = dr
      }
      return xr.push(...Vr.values()), xr.sort(((rr, Wr) => rr.z0 - Wr.z0 || rr.x0 - Wr.x0)).map((rr => `x${Zr(rr.x0,rr.x1)} z${Zr(rr.z0,rr.z1)} ${rr.name}`))
    }

    function Rr(rr, Wr, or, xr) {
      let Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mr;
      const Rr = [rr[0] + Wr - 1, rr[1] + Wr - 1, rr[2] + Wr - 1],
        gr = null !== xr && xr.every(((Wr, or) => Math.floor(Wr) >= rr[or] && Math.floor(Wr) <= Rr[or])),
        Xr = [`The chunk from ${rr.join(" ")} to ${Rr.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== xr && Xr.push(`The player's feet are at ${xr.map(Math.floor).join(" ")}, ${gr?"in this chunk":"outside this chunk"}.`);
      const nr = [];
      for (let mr = rr[1]; mr <= Rr[1]; mr++) {
        const xr = dr(rr, Wr, mr, or).join("; "),
          Vr = nr[nr.length - 1];
        (null === Vr || void 0 === Vr ? void 0 : Vr.boxes) === xr ? Vr.to = mr : nr.push({
          from: mr,
          to: mr,
          boxes: xr
        })
      }
      const Sr = nr.filter((rr => "" !== rr.boxes));
      0 === Sr.length && Xr.push("It is all air.");
      let Er = Xr.join("\n").length;
      for (const mr of Sr) {
        const rr = `y${Zr(mr.from,mr.to)}: ${mr.boxes}`;
        if (Er += rr.length + 1, Er > Vr) {
          Xr.push(`Cut short: the layers from y${mr.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Xr.push(rr)
      }
      return Xr.join("\n")
    }
  },
  11322: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr
    });
    var mr = or(20);

    function xr() {
      return !mr.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42281: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      e: () => Zr
    });
    var mr = or(7047);
    const xr = "particle-",
      Vr = new Set(mr.e);

    function Zr(rr) {
      return Vr.has(rr)
    }
  },
  40759: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      h: () => Vr,
      i: () => xr
    });
    const mr = [.25, .5, 1, 2, 4, 8, 16];

    function xr(rr, Wr) {
      const or = mr;
      let xr = or.indexOf(rr);
      return -1 === xr && (xr = or.findIndex((Wr => Wr >= rr)), -1 === xr && (xr = or.length - 1)), "up" === Wr ? or[Math.min(xr + 1, or.length - 1)] : or[Math.max(xr - 1, 0)]
    }

    function Vr(rr) {
      return rr <= mr[0]
    }

    function Zr(rr) {
      return rr >= mr[mr.length - 1]
    }
  },
  11242: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      e: () => Vr,
      h: () => Zr,
      k: () => Rr
    });
    var mr = or(2347);

    function xr() {
      var rr, Wr;
      return null !== (rr = null === (Wr = mr.c.get("_spectatorHud")) || void 0 === Wr ? void 0 : Wr.watchingId) && void 0 !== rr ? rr : null
    }

    function Vr() {
      return null !== xr()
    }

    function Zr(rr) {
      return function() {
        Vr() || rr(...arguments)
      }
    }

    function dr(rr, Wr) {
      if (null === rr || void 0 === rr) return !1;
      const or = xr();
      return null === or ? Wr(rr) : `${rr}` === `${or}`
    }

    function Rr(rr) {
      let Wr = xr();
      return mr.c.subscribe("_spectatorHud", (() => {
        const or = xr();
        or !== Wr && (Wr = or, rr(or))
      }))
    }
  },
  39711: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => dr,
      d: () => Zr
    });
    var mr = or(5640);
    let xr = null,
      Vr = null;

    function Zr() {
      return Vr ??= or.e(273).then((() => or(39555))).then((rr => {
        let {
          ITEM_SPRITES: Wr,
          ITEM_SPRITES_WITHOUT_FILE: or,
          ITEM_FILES_WITHOUT_SPRITE: Vr
        } = rr;
        xr = function(rr, Wr, or) {
          const xr = new Set,
            Vr = (0, mr.A)(Wr);
          let Zr = 0;
          for (const [mr, dr] of rr.entries()) mr === Vr[Zr] ? Zr++ : xr.add(dr);
          if ("" !== or)
            for (const dr of or.split(mr.v)) xr.add(dr);
          return xr
        }(Wr.split(mr.v), or, Vr)
      }), (rr => {
        throw Vr = null, rr
      })), Vr
    }

    function dr(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = xr) || void 0 === or ? void 0 : or.has(rr)) && void 0 !== Wr && Wr
    }
  },
  6977: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Kr,
      e: () => zr
    });
    var mr = or(1565),
      xr = or(25);
    var Vr = or(423);
    var Zr = or(699);
    var dr = or(3903),
      Rr = or(6985),
      gr = or(7008),
      Xr = or(7020);
    class nr {
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.id = rr, this.type = Wr, this.parameters = or, this.tearDownNotification = mr, this.onDonePromise = xr, this.resolveRequest = Vr
      }
    }
    const Sr = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Er {
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.id = rr, this.type = Wr, this.parameters = or, this.resolveRequest = mr, this.onDonePromise = xr, this.tearDownNotification = Vr, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Zr = zr[Wr];
        if (!Zr) throw console.error(`No QTE implementation registered for type: ${Wr}`), new Error(`No QTE implementation registered for type: ${Wr}`);
        this.implementation = new Zr(or, (rr => {
          this.isCompleted = !0, this.resolveRequest(rr)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = xr.l.subscribe("QTEMouseState", (rr => {
          let {
            isDown: Wr
          } = rr;
          this.isCompleted || this.implementation.handleMouseInput(Wr)
        })), this.stopInputActions = (0, gr.j)((rr => {
          this.isCompleted || !Sr.has(rr.action) && !(0, gr.f)(rr) || this.implementation.handleMouseInput(rr.down)
        })), this.tickSub = xr.l.subscribe("noaTick", (rr => {
          if (this.isCompleted) return;
          const Wr = rr / 1e3;
          this.implementation.handleTick(Wr)
        })), this.stopShellTicks = (0, Rr.E)((() => {
          this.isCompleted || this.implementation.handleTick(dr.r / 1e3)
        }))
      }
      cleanup() {
        var rr, Wr;
        this.mouseSub && (xr.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (rr = this.stopInputActions) || void 0 === rr || rr.call(this), this.stopInputActions = null, null === (Wr = this.stopShellTicks) || void 0 === Wr || Wr.call(this), this.stopShellTicks = null, this.tickSub && (xr.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Br = new mr.b,
      Nr = new Map;
    let Ur = null;
    const zr = {
      progressBar: class {
        constructor(rr, Wr, or) {
          var mr, xr, Vr, Zr;
          this.resolveRequest = Wr, this.tearDownNotification = or, this.progress = 0, this.Ox = void 0, this.kx = void 0, this.hx = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const dr = rr;
          this.Ox = null !== (mr = dr.Ox) && void 0 !== mr ? mr : .075, this.kx = null !== (xr = dr.kx) && void 0 !== xr ? xr : 1, this.progress = null !== (Vr = dr.wx) && void 0 !== Vr ? Vr : 30, this.hx = null !== (Zr = dr.hx) && void 0 !== Zr && Zr, this.parameters = dr
        }
        handleMouseInput(rr) {
          rr && !this.isCompleted && (this.clickCount++, this.progress += this.kx, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Ox, this.hx && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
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
        constructor(rr, Wr, or) {
          var mr;
          this.resolveRequest = Wr, this.tearDownNotification = or, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = rr, this.timeWindowMs = null !== (mr = this.parameters.Ix) && void 0 !== mr ? mr : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(rr) {
          if (!rr || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
        }
        getState() {
          const rr = Date.now() - this.startTime,
            Wr = Math.max(0, this.timeWindowMs - rr);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Wr,
              Ix: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(rr, Wr, or) {
          var mr;
          this.resolveRequest = Wr, this.tearDownNotification = or, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const xr = rr;
          this.parameters = {
            ...xr,
            qx: Vr.c.clamp(xr.qx, .05, 1)
          }, this.progress = null !== (mr = xr.wx) && void 0 !== mr ? mr : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(rr) {
          this.isMouseDown = rr
        }
        handleTick(rr) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(rr))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const rr = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += rr * this.parameters.Hx * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const rr = Vr.c.clamp(1 - .7 * this.parameters.ux, 0, 1.4);
          return Math.floor(60 * rr + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Tx : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Vr.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const rr = this.parameters.qx / 2,
            Wr = rr,
            or = 1 - rr;
          this.catchZonePosition <= Wr ? (this.catchZonePosition = Wr, this.catchZoneVelocity = 0) : this.catchZonePosition >= or && (this.catchZonePosition = or, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const rr = this.parameters.qx / 2;
          return this.moverPosition >= this.catchZonePosition - rr && this.moverPosition <= this.catchZonePosition + rr
        }
        updateProgress(rr) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Yx * rr : this.progress -= this.parameters.yx * rr, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.hx && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              qx: this.parameters.qx,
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
        constructor(rr, Wr, or) {
          var mr, xr, Zr, dr, Rr;
          this.resolveRequest = Wr, this.tearDownNotification = or, this.startTime = void 0, this.speed = void 0, this.Px = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const gr = rr;
          this.parameters = {
            ...gr,
            speed: null !== (mr = gr.speed) && void 0 !== mr ? mr : .5,
            Px: Vr.c.clamp(gr.Px, .05, 1),
            label: null !== (xr = gr.label) && void 0 !== xr ? xr : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Zr = gr.icon) && void 0 !== Zr ? Zr : null,
            scale: null !== (dr = gr.scale) && void 0 !== dr ? dr : 1,
            rotation: null !== (Rr = gr.rotation) && void 0 !== Rr ? Rr : 0
          }, this.speed = this.parameters.speed, this.Px = this.parameters.Px, this.startTime = Date.now()
        }
        handleMouseInput(rr) {
          if (rr) {
            this.updateMarkerPosition();
            const rr = Math.abs(this.markerPosition - .5) <= this.Px / 2;
            this.complete(rr)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const rr = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = rr <= .5 ? 2 * rr : 2 - 2 * rr
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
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
        constructor(rr, Wr, or) {
          this.resolveRequest = Wr, this.tearDownNotification = or, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = rr, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(rr) {
          if (!rr || this.isCompleted) return;
          const Wr = this.getOuterCircleProgress();
          if (Wr <= this.parameters.oV && Wr >= -this.parameters.oV) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.rV) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Zr.E)(this.parameters.mV) && this.misses > this.parameters.mV ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.oV && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.WV
        }
        complete(rr) {
          this.isCompleted = !0, this.resolveRequest(rr)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              rV: this.parameters.rV,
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

    function Dr() {
      (0, Xr.h)(dr.y.Qte, Ur ? dr.y.Qte : 0), Ur ? xr.l.Un("qteStateUpdated", Ur.getState()) : xr.l.Un("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class pr {
      constructor(rr, Wr) {
        this.resultPromise = rr, this.tearDownQTE = Wr
      }
      static create(rr, Wr, or) {
        const mr = Promise.race([rr, Wr]);
        return new pr(mr, or)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Kr {
      static queueQTE(rr, Wr, or) {
        let mr, xr;
        const Vr = new Promise((rr => {
            mr = rr
          })),
          Zr = new Promise((rr => {
            xr = () => {
              rr("qteTornDown")
            }
          })),
          dr = Promise.race([Vr, Zr]).then((() => {})),
          Rr = new nr(rr, Wr, or, xr, dr, mr);
        return Nr.set(rr, Rr), Br.enqueue(Rr), Ur || this.processNextQTE(), pr.create(Vr, Zr, xr)
      }
      static async processNextQTE() {
        if (Ur || Br.Mn()) return void(Br.Mn() && Ur && (Ur = null, Dr()));
        const rr = await Br.dequeue();
        if (!Nr.has(rr.id)) return void await this.processNextQTE();
        Nr.delete(rr.id);
        const Wr = new Er(rr.id, rr.type, rr.parameters, rr.resolveRequest, rr.onDonePromise, rr.tearDownNotification);
        Ur = Wr, Dr();
        try {
          await Wr.waitUntilDone()
        } catch (or) {
          console.error("Error while waiting for QTE to resolve:", or.stack)
        }
        Ur === Wr && (Ur.cleanup(), Ur = null, Dr()), await this.processNextQTE()
      }
      static cancelQTE(rr) {
        if (Ur && Ur.id === rr) return Ur.tearDown(), Ur = null, Dr(), void this.processNextQTE();
        const Wr = Nr.get(rr);
        Wr && (Nr.delete(rr), Wr.tearDownNotification())
      }
      static getCurrentState() {
        return Ur ? Ur.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Ur && (Ur.tearDown(), Ur = null), Nr.forEach(((rr, Wr) => {
          this.cancelQTE(Wr)
        })), Br.emptyQueue(), Nr.clear(), Dr()
      }
    }
  },
  37190: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Br,
      h: () => Er,
      k: () => Xr,
      n: () => nr,
      q: () => Rr,
      t: () => gr,
      x: () => dr
    });
    var mr = or(2763),
      xr = or(25);
    const Vr = {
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

    function Zr() {
      return (0, mr.q)("frame")
    }

    function dr(rr, Wr) {
      if (!Zr()) return Wr();
      const or = performance.now();
      try {
        return Wr()
      } finally {
        const Wr = performance.now() - or;
        Vr[rr] += Wr, Vr.maxMs = Math.max(Vr.maxMs, Wr)
      }
    }

    function Rr(rr) {
      Zr() && (rr ? Vr.modelPageDraws++ : Vr.pageDraws++)
    }

    function gr() {
      Zr() && Vr.workerDraws++
    }

    function Xr() {
      Zr() && Vr.workerAskedMs < 0 && (Vr.workerAskedMs = performance.now())
    }

    function nr() {
      Zr() && Vr.workerStartedMs < 0 && (Vr.workerStartedMs = performance.now())
    }
    let Sr = null;

    function Er() {
      return Sr
    }

    function Br() {
      return {
        ...Vr
      }
    }
    xr.l.subscribe("gameJoined", (() => {
      Zr() && (Vr.maxMs = 0, Sr = {
        atJoin: Br(),
        joinedMs: performance.now()
      })
    }))
  },
  42266: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => fr,
      g: () => wr,
      j: () => lr,
      n: () => Kr,
      r: () => Qr
    });
    var mr = or(906),
      xr = or(103);
    const Vr = new(or(39592).e)(new URL(or.p + or.u(3), or.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Zr = or(1079),
      dr = or(2659),
      Rr = or(37190);
    const gr = 1e4,
      Xr = 3e4;
    let nr = null,
      Sr = null,
      Er = null,
      Br = !1,
      Nr = 0;
    const Ur = new Map;
    let zr = null;
    const Dr = new Map,
      pr = new Map;

    function Kr(rr) {
      const Wr = new Promise(((Wr, or) => {
        const mr = new Image;
        mr.crossOrigin = "anonymous", mr.fetchPriority = "high", mr.onload = () => {
          Wr(mr)
        }, mr.onerror = () => {
          or(new Error(`A block icon's texture did not load: ${rr.slice(0,100)}`))
        }, mr.src = rr
      }));
      return (0, dr.f)(Wr)
    }

    function Lr(rr) {
      var Wr, or;
      Br || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${rr}`), Br = !0, null === (Wr = nr) || void 0 === Wr || Wr.terminate(), nr = null, Sr = null, Dr.clear(), pr.clear();
      for (const mr of Ur.values()) mr(null);
      Ur.clear(), null === (or = zr) || void 0 === or || or()
    }

    function lr() {
      return null !== Sr
    }

    function Qr() {
      return (0, Rr.k)(), Er ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === mr.b.ios_icon_worker_v1 && (0, xr.isWebKit)()) return;
        try {
          nr = await async function() {
            return await Vr.ready(), Vr.start()
          }()
        } catch (dr) {
          return void Lr(`did not start (${String(dr)})`)
        }
        let rr = () => {};
        const Wr = new Promise((Wr => {
          rr = Wr
        }));
        nr.onmessage = Wr => {
          let {
            data: or
          } = Wr;
          if ("started" === or.type) Sr = nr, (0, Rr.n)(), rr();
          else if ("failed" === or.type) Lr(`failed a draw (${or.message})`);
          else {
            var mr;
            const rr = Ur.get(or.id);
            rr && ((0, Rr.t)(), rr(or.url), Ur.delete(or.id)), null === (mr = zr) || void 0 === mr || mr()
          }
        }, nr.onerror = Wr => {
          Wr.preventDefault(), Lr(`stopped (${Wr.message||"its script did not load or run"})`), rr()
        };
        const or = `did not start in ${Xr/1e3} s`;
        await (0, Zr.k)(Wr, Xr, or).catch((() => {
          Lr(or)
        }))
      }(), Er
    }

    function Fr() {
      if (null !== zr || 0 === Ur.size) return;
      const rr = new Promise((rr => {
          zr = rr
        })),
        Wr = `did not answer in ${gr/1e3} s`;
      (0, Zr.k)(rr, gr, Wr).then((() => {
        zr = null, Fr()
      }), (() => {
        zr = null, Lr(Wr)
      }))
    }

    function ar(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      rr.postMessage(Wr, or)
    }

    function Cr(rr, Wr, or, mr) {
      let xr = Wr.get(or);
      return void 0 === xr && (xr = mr().then((async Wr => {
        let {
          image: or,
          request: mr
        } = Wr;
        try {
          const Wr = await createImageBitmap(or);
          ar(rr, mr(Wr), [Wr])
        } catch (xr) {
          Lr(`could not take an image (${String(xr)})`)
        }
      })), xr.catch((() => {
        Wr.get(or) === xr && Wr.delete(or)
      })), Wr.set(or, xr)), xr
    }
    async function Ar(rr, Wr) {
      Qr();
      const or = Sr;
      if (null === or) return null;
      if (await rr(or), Sr !== or) return null;
      const mr = ++Nr;
      return new Promise((rr => {
        Ur.set(mr, rr), ar(or, Wr(mr)), Fr()
      }))
    }

    function fr(rr, Wr, or) {
      return Ar((Wr => Promise.all([rr.top, rr.left, rr.right].map((rr => function(rr, Wr) {
        return Cr(rr, Dr, Wr, (async () => ({
          image: await Kr(Wr),
          request: rr => ({
            type: "texture",
            url: Wr,
            bitmap: rr
          })
        })))
      }(Wr, rr))))), (mr => ({
        type: "draw",
        id: mr,
        ...rr,
        size: Wr,
        outlineWidth: or
      })))
    }

    function wr(rr, Wr, or, mr) {
      return Ar((or => function(rr, Wr, or) {
        return Cr(rr, pr, Wr, (async () => {
          const {
            texture: rr,
            ...mr
          } = await or();
          return {
            image: await Kr(rr),
            request: rr => ({
              type: "model",
              name: Wr,
              bitmap: rr,
              geometry: mr
            })
          }
        }))
      }(or, rr, Wr)), (Wr => ({
        type: "drawModel",
        id: Wr,
        name: rr,
        size: or,
        outlineWidth: mr
      })))
    }
  },
  42253: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      e: () => xr
    });
    const mr = 100;
    class xr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = rr
      }
      read(rr, Wr, or) {
        const mr = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          xr = Math.max(0, this.shown - Math.max(0, rr - mr) / 1500);
        if (Wr) {
          rr - this.lastBreakingAt > 200 && (this.breakingSince = rr), this.lastBreakingAt = rr;
          const Wr = Math.min(1, Math.max(0, or));
          this.shown = rr - this.breakingSince < this.settleMs ? Math.min(xr, Wr) : Wr
        } else this.shown = xr;
        return this.lastReadAt = rr, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11235: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr
    });
    var mr = or(1388);

    function xr(rr, Wr) {
      var or, xr;
      try {
        const or = (0, mr.c)();
        if ("function" === typeof or) {
          const mr = new or(rr, Wr);
          if (mr.type === rr) return mr
        }
      } catch {}
      const Vr = document.createEvent("Event");
      return Vr.initEvent(rr, null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.bubbles) && void 0 !== or && or, null !== (xr = null === Wr || void 0 === Wr ? void 0 : Wr.cancelable) && void 0 !== xr && xr), Vr
    }
  },
  42239: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      attachPlayGameSources: () => Qx,
      playGameSources: () => lx
    });
    var mr = or(2321),
      xr = or(40936),
      Vr = or(6985),
      Zr = or(39879),
      dr = or(42204),
      Rr = or(3958),
      gr = or(2347);

    function Xr(rr) {
      return (0, Rr.e)(gr.c.get("_spectatorHud"), rr, gr.c.get(rr))
    }
    var nr = or(25),
      Sr = or(2358);
    const Er = (0, Sr.g)((function() {
        var rr, Wr, or, mr;
        return {
          health: null !== (rr = Xr("_health")) && void 0 !== rr ? rr : null,
          maxHealth: null !== (Wr = Xr("_totalMaxHealth")) && void 0 !== Wr ? Wr : null,
          shield: null !== (or = Xr("_shield")) && void 0 !== or ? or : null,
          maxShield: null !== (mr = Xr("maxShield")) && void 0 !== mr ? mr : null
        }
      }), [], (0, Sr.f)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      Br = [{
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

    function Nr(rr, Wr) {
      return Br[(rr ? 2 : 0) + (Wr ? 1 : 0)]
    }
    const Ur = (0, Sr.g)((function() {
      var rr;
      return null !== (rr = Xr("_aura")) && void 0 !== rr ? rr : null
    }), [], (0, Sr.f)("_aura", "_spectatorHud"));
    const zr = (0, Sr.b)("chatRemoved");
    class Dr {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const or = this.shown;
        return rr !== this.needed && (this.needed = rr, this.neededSince = Wr, null === rr && (this.shown = null)), this.shown !== this.needed && Wr - this.neededSince > 200 && (this.shown = this.needed), this.shown !== or
      }
    }

    function pr(rr) {
      return [{
        translationKey: `touchKeys:${rr}`
      }]
    }
    const Kr = {
      open: pr("open"),
      close: pr("close"),
      milk: pr("milk"),
      shear: pr("shear"),
      tame: pr("tame"),
      feed: pr("feed"),
      ride: pr("ride")
    };
    var Lr = or(7003),
      lr = or(6995),
      Qr = or(41960),
      Fr = or(41972),
      ar = or(42243),
      Cr = or(41967);
    (0, Cr.m)(Lr.tc.Chat, (rr => {
      if (rr.payloadKind !== lr.Ac.Msgpack) return;
      const Wr = function(rr) {
        if (null === rr || "object" !== typeof rr || !("content" in rr)) return null;
        const {
          chatMsgId: Wr,
          worldCodeLineId: or,
          content: mr,
          chatterEId: xr,
          chatterObjectsToReplay: Vr
        } = rr;
        return {
          serverChatMsgId: null !== Wr && void 0 !== Wr ? Wr : void 0,
          worldCodeLineId: null !== or && void 0 !== or ? or : void 0,
          content: mr,
          chatterEId: void 0 === xr || null === xr ? void 0 : String(xr),
          chatterObjectsToReplay: Vr
        }
      }((0, Qr.d)(rr.payload));
      null !== Wr && nr.l.Un("chat", Wr, !0)
    })), (0, Cr.m)(Lr.tc.ChatRemoved, (rr => {
      if (rr.payloadKind === lr.Ac.Msgpack) {
        const {
          chatMsgId: Wr
        } = (0, Qr.d)(rr.payload);
        nr.l.Un("chatRemoved", Wr, !0)
      }
    }));
    const Ar = {
      chatReceived: (fr = function(rr) {
        var Wr, or, mr;
        return {
          id: rr,
          name: null !== (Wr = ar.h.getName(rr)) && void 0 !== Wr ? Wr : null,
          local: (0, Fr.i)() === rr,
          profileEffect: null !== (or = null === (mr = (0, ar.i)(rr)) || void 0 === mr ? void 0 : mr.profileEffect) && void 0 !== or ? or : null
        }
      }, (0, Sr.b)("chat", (rr => {
        let {
          serverChatMsgId: Wr,
          worldCodeLineId: or,
          content: mr,
          chatterEId: xr,
          chatterObjectsToReplay: Vr
        } = rr;
        return {
          serverChatMsgId: null !== Wr && void 0 !== Wr ? Wr : null,
          worldCodeLineId: null !== or && void 0 !== or ? or : null,
          content: mr,
          author: xr ? fr(xr) : null,
          hiddenFromReplay: !0 === Vr
        }
      }))),
      chatRemoved: zr
    };
    var fr;
    const wr = {
      sendChatMessage(rr) {
        var Wr, or;
        let {
          LZ: mr,
          channelName: xr
        } = rr;
        return null !== (Wr = null === (or = (0, Zr.i)()) || void 0 === or ? void 0 : or.clientApi.sendChat(mr, xr)) && void 0 !== Wr && Wr
      }
    };
    var Or = or(860),
      kr = or(41910),
      hr = or(2280);
    const cr = [0, 0, 0],
      br = {
        codeBlockClickable(rr) {
          var Wr;
          const or = (0, Zr.i)();
          if (null === or || void 0 === or || !or.isSessionLive) return !1;
          const mr = or.api;
          if (0 !== (kr.q.playerFlags(mr.apiView, 0) & kr.Nd.Crouching)) return !1;
          const xr = mr.queries.directorEntity(mr.localId) >= kr.tb.BYTES ? mr.memoryData(mr.scratch(), kr.tb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === xr) return !1;
          for (let Vr = 0; Vr < 3; Vr++) cr[Vr] = kr.tb.feet(xr, 0, Vr);
          return cr[1] += kr.tb.eyeHeight(xr, 0),
            function(rr, Wr, or) {
              return (0, hr.p)(rr, Wr) < or
            }(cr, rr, null !== (Wr = gr.c.get("blockReach")) && void 0 !== Wr ? Wr : Or.c.aE)
        }
      },
      Gr = {
        clickCodeBlock(rr) {
          var Wr;
          null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.clickCodeBlock(rr)
        }
      };
    var tr = or(41932),
      er = or(42246),
      Ir = or(707);
    const vr = ["description", "label"];
    var Mr = or(6977),
      Jr = or(41947),
      qr = or(41926),
      Hr = or(41956);

    function ur(rr) {
      if (null === rr) return null;
      const Wr = [];
      for (const or of rr) {
        const rr = Object.keys(or)[0];
        if ("vW" === rr) {
          const {
            str: rr,
            style: mr,
            clickableUrl: xr
          } = or.vW, Vr = Object.keys(rr)[0], Zr = rr[Vr];
          "string" !== Vr && "styledEntityName" !== Vr && "styledTranslatedText" !== Vr || Wr.push({
            str: Zr,
            style: mr,
            clickableUrl: xr
          })
        } else Wr.push(or[rr])
      }
      return Wr
    }
    const Tr = {
      screenPos(rr) {
        var Wr, or;
        return null !== (Wr = null === (or = (0, Zr.i)()) || void 0 === or ? void 0 : or.renderFrame.projectWorldPosToScreenPos(rr)) && void 0 !== Wr ? Wr : {
          x: 0,
          y: 0
        }
      }
    };
    let Yr = !1;

    function sr() {
      Yr || (Yr = !0, (0, Cr.m)(Lr.tc.ProgressBarUpdate, (rr => {
        const Wr = (0, Hr.h)(rr);
        (0, Hr.b)(Wr) && nr.l.Un("progressBarUpdate", Wr, !0)
      })), (0, Cr.m)(Jr.y, (rr => {
        const Wr = (0, Hr.d)(Jr.y, rr);
        Wr && nr.l.Un("middleScreenBarInitiate", {
          duration: Wr.aV,
          CV: Wr.CV,
          horizBarRemOffset: Wr.AV
        }, !0)
      })), (0, Cr.m)(Lr.tc.RemoveMiddleScreenBar, (() => {
        nr.l.Un("middleScreenBarRemove")
      })), (0, Cr.m)(Jr.ib, (rr => {
        const Wr = (0, Hr.d)(Jr.ib, rr);
        if (Wr) {
          var or;
          const rr = Wr.ZW ? null === (or = (0, Zr.i)()) || void 0 === or ? void 0 : or.renderFrame.projectDirectionToScreenPos(Wr.ZW) : void 0;
          nr.l.Un("sendHitmarker", {
            VW: Wr.VW,
            screenPos: rr
          }, !0)
        }
      })), (0, Cr.m)(Jr.nb, (rr => {
        const Wr = (0, Hr.d)(Jr.nb, rr);
        if (Wr) {
          const {
            id: rr,
            position: or,
            style: mr,
            qo: xr,
            uo: Vr
          } = Wr;
          nr.l.Un("setDirectionArrow", {
            id: rr,
            position: or,
            style: mr,
            text: ur(xr),
            uo: Vr
          }, !0)
        }
      })), (0, Cr.m)(Jr.e, (rr => {
        const Wr = (0, Hr.d)(Jr.e, rr);
        Wr && nr.l.Un("clearDirectionArrow", {
          id: Wr.id
        }, !0)
      })), (0, Cr.m)(Jr.o, (rr => {
        const Wr = (0, Hr.d)(Jr.o, rr);
        Wr && nr.l.Un("flyingMiddleMessage", {
          content: ur(Wr.IW),
          JW: Wr.JW,
          qW: Wr.qW
        }, !0)
      })), (0, Cr.m)(Lr.tc.WorldVariation, (rr => {
        const Wr = (0, Hr.h)(rr);
        if ("string" === typeof Wr) {
          const rr = Wr === Ir.g ? null : {
            message: `Currently loaded as variation: ${Wr}`,
            type: "Warning"
          };
          nr.l.Un("showPermanentBottomMessage", rr, !0)
        }
      })), (0, Cr.m)(Jr.O, (rr => {
        const Wr = (0, Hr.d)(Jr.O, rr);
        Wr && function(rr, Wr) {
          const {
            type: or,
            params: mr
          } = function(rr) {
            const Wr = rr.type;
            return {
              type: Wr,
              params: rr[Wr]
            }
          }(Wr), xr = {
            ...mr
          };
          for (const Vr of vr) xr[Vr] && (xr[Vr] = ur(xr[Vr]));
          Mr.b.queueQTE(rr, or, xr).getResult().then((Wr => {
            var or;
            "boolean" === typeof Wr && (null === (or = (0, Zr.i)()) || void 0 === or || or.send(qr.d.QteResponse, {
              qteId: rr,
              qteResponse: Wr
            }))
          }))
        }(Wr.id, Wr.Qx)
      })), (0, Cr.m)(Jr.$, (rr => {
        const Wr = (0, Hr.d)(Jr.$, rr);
        "number" === typeof Wr && Mr.b.cancelQTE(Wr)
      })), (0, Cr.f)((() => {
        Mr.b.reset()
      })), (0, Cr.i)((() => {
        Mr.b.reset()
      })), (0, Cr.m)(Lr.tc.EditItemCraftingRecipes, (rr => {
        const Wr = (0, Hr.h)(rr);
        (0, Hr.b)(Wr) && nr.l.Un("craftingRecipesEdited", {
          itemName: Wr.craftingRecipeItemName,
          recipesForItem: Wr.recipesForItem
        })
      })), (0, Cr.m)(Jr.X, (rr => {
        const Wr = (0, Hr.d)(Jr.X, rr);
        Wr && nr.l.Un("craftingRecipesEdited", {
          itemName: Wr.fV,
          recipesForItem: []
        })
      })))
    }
    var yr = or(20);
    const ir = [{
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

    function Pr(rr) {
      return kr.q.playerFlags(rr.api.apiView, 0)
    }
    const jr = {
        freeCamera: (0, Fr.e)((rr => () => {
          const Wr = rr.isSessionLive && 0 !== (Pr(rr) & kr.Nd.FreeCamMoves),
            or = rr.freeCameraAllowed() && null === yr.d.get("scriptedCameraFacing");
          return ir[(or ? 2 : 0) + (Wr ? 1 : 0)]
        }), ir[0], (rr => (0, Vr.D)(rr)))
      },
      rW = {
        setFreeCameraMovesFly: rr => {
          var Wr;
          null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.setFreeCameraMovesFly(rr)
        }
      },
      WW = {
        freeCameraPos: () => {
          const rr = (0, Zr.i)();
          return null !== rr && void 0 !== rr && rr.isSessionLive && rr.renderFrame.hasView && 0 !== (Pr(rr) & kr.Nd.FreeCam) ? rr.renderFrame.cameraPosition : null
        }
      };
    var oW = or(2298);
    let mW = !1,
      xW = !1;

    function VW() {
      const rr = (0, Zr.i)();
      if (null === rr || void 0 === rr || !rr.isSessionLive) return void(mW = !1);
      const Wr = 0 !== (kr.q.playerFlags(rr.api.apiView, 0) & kr.Nd.FreeCam);
      Wr !== mW && (mW = Wr, function(rr) {
        var Wr, or;
        const mr = (0, oW.r)(null !== (Wr = null === (or = oW.B.toggleFreeCam) || void 0 === or ? void 0 : or[0]) && void 0 !== Wr ? Wr : null);
        nr.l.Un("showBottomMessage", {
          message: `Free Camera ${rr?"Enabled":"Disabled"}${mr?` - Press ${mr} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(Wr))
    }
    var ZW = or(423),
      dW = or(41100);
    var RW = or(42253),
      gW = or(42257),
      XW = or(41970);
    const nW = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let SW = "off";

    function EW(rr) {
      var Wr;
      return null === rr ? null : {
        label: null !== (Wr = (0, gW.c)(rr, "interactionPrompt")) && void 0 !== Wr ? Wr : null
      }
    }
    const BW = new Map([
      [kr.Ac.Open, {
        label: Kr.open
      }],
      [kr.Ac.Close, {
        label: Kr.close
      }],
      [kr.Ac.Milk, {
        label: Kr.milk
      }],
      [kr.Ac.Shear, {
        label: Kr.shear
      }],
      [kr.Ac.Tame, {
        label: Kr.tame
      }],
      [kr.Ac.Feed, {
        label: Kr.feed
      }],
      [kr.Ac.Ride, {
        label: Kr.ride
      }]
    ]);
    class NW {
      constructor() {
        this.target = nW, this.bX = kr.od, this.optionName = null, this.pickaxe = new Dr
      }
      read(rr) {
        var Wr;
        const or = kr.q.targetBlockId(rr.api.apiView, 0);
        or !== this.bX && (this.bX = or, this.optionName = or === kr.od ? null : `${rr.tables.getMetaInfo(or).rootName}CrosshairText`);
        const mr = null === this.optionName ? null : null !== (Wr = rr.tables.getClientOption(this.optionName)) && void 0 !== Wr ? Wr : null;
        this.pickaxe.update(function(rr, Wr) {
          var or, mr, xr;
          if (0 === (kr.q.playerFlags(rr.api.apiView, 0) & kr.Nd.Breaking) || Wr === kr.od || 0 === Wr) return null;
          const {
            tables: Vr
          } = rr;
          if (!0 === Vr.getClientOption("creative")) return null;
          const Zr = Vr.nameOfId(Wr),
            dr = null === (or = rr.items.held()) || void 0 === or ? void 0 : or.name,
            Rr = null !== (mr = Vr.getItemStat(Zr, "harvestLevel")) && void 0 !== mr ? mr : 0;
          return (0, ZW.Lc)({
            blockHarvestType: Vr.getDefaultItemStat(Zr, "harvestType"),
            blockHarvestLevel: Vr.getDefaultItemStat(Zr, "harvestLevel"),
            harvestLevel: Rr,
            heldToolType: void 0 === dr ? void 0 : Vr.getDefaultItemStat(dr, "harvests"),
            heldToolLevel: void 0 === dr ? void 0 : Vr.getDefaultItemStat(dr, "level")
          }) && null !== (xr = dW.q[Rr]) && void 0 !== xr ? xr : null
        }(rr, or)), rr.watchPromptPick(SW);
        const xr = "touch" === SW ? function(rr) {
          var Wr;
          const or = rr.interactLabel;
          return or === kr.Ac.Entity ? EW(rr.promptEntity) : or === kr.Ac.TameWith ? {
            label: (mr = rr.tables.nameOfId(rr.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: mr
            }])
          } : null !== (Wr = BW.get(or)) && void 0 !== Wr ? Wr : null;
          var mr
        }(rr) : EW(rr.promptEntity);
        return this.target = (0, Sr.k)(this.target, {
          interactPrompt: xr,
          blockText: mr,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let UW = null;
    const zW = {
        current: () => {
          var rr, Wr;
          return null !== (rr = null === (Wr = UW) || void 0 === Wr ? void 0 : Wr.target) && void 0 !== rr ? rr : nW
        },
        watch: rr => {
          const Wr = new NW;
          UW = Wr;
          const or = (0, Fr.k)((or => {
            let mr = Wr.read(or);
            rr(mr);
            const xr = (0, Vr.E)((() => {
              const xr = Wr.read(or);
              xr !== mr && (mr = xr, rr(xr))
            }));
            return () => {
              xr(), or.watchPromptPick("off")
            }
          }));
          return () => {
            or(), UW === Wr && (UW = null)
          }
        }
      },
      DW = new RW.e(RW.b);
    const pW = {
        health: Er,
        aura: Ur,
        hotbar: XW.c.states.hotbar,
        heldItemAim: XW.c.states.heldItemAim,
        crouching: (0, Fr.e)((rr => function(rr) {
          const Wr = () => 0 !== (kr.q.playerFlags(rr.apiView, 0) & kr.Nd.Crouching);
          return {
            current: Wr,
            watch(rr) {
              let or = Wr();
              return (0, Vr.D)((() => {
                const mr = Wr();
                mr !== or && (or = mr, rr(mr))
              }))
            }
          }
        }(rr.api).current), !1, (rr => (0, Vr.D)(rr))),
        flight: (0, Fr.e)((rr => () => function(rr) {
          const Wr = kr.q.playerFlags(rr.apiView, 0);
          return Nr(0 !== (Wr & kr.Nd.CanFly), 0 !== (Wr & kr.Nd.Flying))
        }(rr.api)), Nr(!1, !1), (rr => (0, Vr.D)(rr))),
        gliderBoostFuel: (0, Fr.e)((rr => () => kr.q.gliderBoostFuel(rr.api.apiView, 0)), 0, (rr => (0, Vr.D)(rr))),
        crosshairTarget: zW
      },
      KW = {
        hotbarSlotRequested: XW.c.events.hotbarSlotRequested,
        hotbarScrolled: XW.c.events.hotbarScrolled,
        numberKeyPressed: XW.c.events.numberKeyPressed,
        shotDamageToShow: (LW = rr => !0 === (0, gW.c)(rr, "showDamageAmounts"), {
          watch: rr => (0, nr.m)("shotPlayer", (Wr => {
            let {
              playerId: or,
              damage: mr,
              wasCrit: xr,
              QS: Vr
            } = Wr;
            LW(or) && rr({
              damage: mr,
              wasCrit: xr,
              QS: Vr
            })
          }))
        })
      };
    var LW;
    const lW = {
        selectHotbarSlot: XW.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: rr => {
          SW = rr
        }
      },
      QW = {
        momentumFrac: function() {
          var rr, Wr, or;
          const mr = (0, Zr.i)(),
            xr = null === mr || void 0 === mr || null === (rr = mr.items.held()) || void 0 === rr || null === (Wr = rr.attributes) || void 0 === Wr || null === (or = Wr.customAttributes) || void 0 === or ? void 0 : or.enchantments;
          if (null === mr || null === xr || void 0 === xr || !xr.Momentum) return DW.reset(), 0;
          const Vr = mr.api.apiView,
            dr = 0 !== (kr.q.playerFlags(Vr, 0) & kr.Nd.Breaking);
          return DW.read(performance.now(), dr, kr.q.momentumFrac(Vr, 0))
        }
      };
    var FW = or(41918);
    const aW = {
      lobbyManage(rr) {
        var Wr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.send(qr.d.LobbyManage, rr)
      }
    };
    var CW = or(727),
      AW = or(40270),
      fW = or(11322),
      wW = or(1920),
      OW = or(3903),
      kW = or(7008);
    let hW = !1;

    function cW(rr) {
      hW = rr
    }

    function bW() {
      "inGame" !== yr.d.get("gameState") || (0, wW.r)() || nr.l.Un("ctrlCrouchWithoutFullscreen")
    }
    let GW = !1;
    const tW = {
        OpenEmoteWheel: () => {
          cW(!0), GW = !0, queueMicrotask((() => {
            GW && (GW = !1, nr.l.Un("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          nr.l.Un("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, AW.d)() || nr.l.Un("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, AW.d)() || nr.l.Un("XKeyPressed")
        },
        CtrlCrouch: bW,
        "primary-fire": () => {
          nr.l.Un("mouseState", {
            vZ: CW.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          nr.l.Un("mouseState", {
            vZ: CW.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          nr.l.Un("mouseState", {
            vZ: CW.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      eW = {
        OpenEmoteWheel: () => {
          cW(!1), GW ? (GW = !1, (0, fW.e)() || nr.l.Un("requestEmoteWheelHoldOpen")) : nr.l.Un("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: bW,
        "primary-fire": () => {
          nr.l.Un("mouseState", {
            vZ: CW.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          nr.l.Un("mouseState", {
            vZ: CW.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          nr.l.Un("mouseState", {
            vZ: CW.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let IW = !1;

    function vW() {
      IW || (IW = !0, (0, kW.j)((rr => {
        if ((0, xr.c)()) return;
        const Wr = (0, kW.f)(rr) ? "primary-fire" : rr.action;
        var or;
        if (rr.down) {
          if (0 === (rr.flags & OW.b.Synthetic)) {
            var mr;
            null === (mr = tW[Wr]) || void 0 === mr || mr.call(tW)
          }
        } else null === (or = eW[Wr]) || void 0 === or || or.call(eW)
      })))
    }
    var MW = or(412),
      JW = or(103),
      qW = or(3985),
      HW = or(37),
      uW = or(42086),
      TW = or(1587),
      YW = or(3937);
    let sW = !1;
    const yW = {
      sendCodeCollab(rr) {
        var Wr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.send(qr.d.CodeCollab, (0, qr.n)(rr), (0, YW.f)(rr))
      }
    };
    var iW = or(42003),
      PW = or(11235);
    let jW = null,
      ro = !1,
      Wo = null;

    function oo() {
      return "inGame" === yr.d.get("gameState") && !(0, AW.d)()
    }
    const mo = {
        OpenInventory: rr => {
          (0, wW.O)(rr, "inventory", (0, FW.k)())
        },
        OpenShop: rr => {
          jW && oo() && (0, wW.K)(rr, MW.o.SHOP, !jW.shopIsEmpty(gr.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: rr => {
          var Wr, or;
          oo() && (0, wW.Q)(rr, (0, iW.b)({
            lobbyLeaderboardInfo: gr.c.get("lobbyLeaderboardInfo"),
            lobbyManage: gr.c.get("lobbyManage")
          }), null !== (Wr = null === (or = jW) || void 0 === or ? void 0 : or.getClientGameLeaderboardKey()) && void 0 !== Wr ? Wr : null)
        },
        OpenTasksAndLeaderboard: rr => {
          var Wr;
          const or = null === (Wr = jW) || void 0 === Wr ? void 0 : Wr.getClientGameMapKey();
          or ? (0, wW.S)(rr, !0, or) : (0, wW.O)(rr, "retentionFeatures", !(!gr.c.get("_tasks") && !gr.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: qW.e,
        OpenCodeEditor: rr => {
          oo() && function(rr) {
            const Wr = (0, Zr.i)(),
              or = null !== Wr && void 0 !== Wr && Wr.isSessionLive ? Wr.api : null,
              mr = or ? or.GK(or.localId) : null;
            (0, wW.S)(rr, null !== mr && (0, YW.b)((0, TW.c)()), (() => {
              (0, YW.h)(mr, "key")
            }))
          }(rr)
        },
        HideUi: () => {
          nr.l.Un("showUi", !1)
        }
      },
      xo = {
        HideUi: () => {
          nr.l.Un("showUi", !0)
        }
      };

    function Vo() {
      ro || (ro = !0, or.e(196).then((() => or(63730))).then((rr => {
        jW = rr
      }), (rr => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", rr)
      })), (0, uW.u)((rr => {
        rr || !(0, uW.g)() || (0, JW.isMobile)() || !HW.g.getItem("disableFullscreen") || (0, wW.p)() || yr.d.set({
          openEverythingMenuName: MW.o.SETTINGS
        })
      })), (0, kW.j)((rr => {
        let {
          action: Wr,
          down: or,
          press: mr
        } = rr;
        var Vr, Zr;
        (0, xr.c)() || (or ? null === (Vr = mo[Wr]) || void 0 === Vr || Vr.call(mo, function(rr) {
          var Wr;
          if (0 === rr || (null === (Wr = Wo) || void 0 === Wr ? void 0 : Wr.press) !== rr) {
            const Wr = {
              press: rr,
              event: (0, PW.b)("inputAction")
            };
            Wo = Wr, queueMicrotask((() => {
              Wo === Wr && (Wo = null)
            }))
          }
          return Wo.event
        }(mr)) : null === (Zr = xo[Wr]) || void 0 === Zr || Zr.call(xo))
      })))
    }

    function Zo(rr) {
      let {
        taskId: Wr,
        progress: or
      } = rr;
      const mr = gr.c.get("_tasks");
      null !== mr && void 0 !== mr && mr[Wr] && gr.c.apply({
        _tasks: {
          ...mr,
          [Wr]: {
            ...mr[Wr],
            progress: or
          }
        }
      })
    }
    nr.l.subscribe("clientTaskProgress", (rr => {
      Zo(rr)
    }));
    var Ro = or(400),
      go = or(119),
      Xo = or(1574),
      no = or(1806),
      So = or(40251);
    var Eo = or(1604),
      Bo = or(1392);
    const No = new Map;

    function Uo() {
      nr.l.Un("clearUiRequests");
      for (const rr of No.values()) rr.tearDownNotification();
      No.clear()
    }
    const zo = {
      completeTask(rr) {
        var Wr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.send(qr.d.CompleteTask, (0, qr.q)(rr))
      },
      setServerCookie(rr) {
        var Wr;
        let {
          key: or,
          value: mr
        } = rr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.send(qr.d.GeneralCookieSet, (0, qr.w)({
          Bn: or,
          Nn: mr
        }))
      },
      achievementRequest(rr) {
        var Wr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.send(qr.d.AchievementRequest, (0, qr.e)(JSON.stringify(rr)))
      },
      answerUiRequest(rr) {
        var Wr;
        let {
          id: or,
          En: mr
        } = rr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.send(qr.d.UiRequestResp, (0, qr.Q)({
          DX: or,
          pX: mr,
          KX: 5
        }))
      },
      chooseRewardedAd(rr) {
        var Wr;
        let {
          id: or,
          En: mr
        } = rr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.send(qr.d.UiRequestResponded, (0, qr.O)({
          id: or,
          En: mr
        }))
      },
      requestLeaderboard(rr) {
        var Wr;
        let {
          category: or,
          timeframe: mr,
          seeTop: xr
        } = rr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.send(qr.d.LeaderboardRequest, {
          category: or,
          timeframe: mr,
          seeTop: xr
        })
      }
    };
    let Do = !1;

    function po() {
      Do || (Do = !0, (0, Cr.m)(Jr.l, (rr => {
        const Wr = (0, Hr.d)(Jr.l, rr);
        "string" === typeof Wr && Promise.resolve().then((() => or(4849))).then((rr => {
          let {
            onCosmeticPackGranted: or
          } = rr;
          or(Wr)
        }))
      })), (0, Cr.m)(Jr.jb, (rr => {
        const Wr = (0, Hr.d)(Jr.jb, rr);
        "number" === typeof Wr && nr.l.Un("serverUpdating", Date.now() + Wr, !0)
      })), (0, Cr.m)(Jr.K, (rr => {
        const Wr = (0, Hr.d)(Jr.K, rr);
        if ((0, Hr.b)(Wr)) {
          const {
            zx: rr,
            Dx: or
          } = Wr;
          ! function(rr) {
            let {
              zx: Wr,
              Dx: or
            } = rr;
            const mr = null !== Wr && void 0 !== Wr ? Wr : (0, TW.c)().gameNameWithVariation;
            (0, Ro.u)(mr) && ((0, So.l)(), (0, Xo.fb)((() => {
              console.log("Received matchmaking order from game server to game", Wr), (0, yr.o)("inGameReplay"), (0, no.navigatePreserveSearch)((0, go.b)(mr, null !== or && void 0 !== or ? or : void 0))
            }), "video_start"))
          }({
            zx: "string" === typeof rr ? rr : null,
            Dx: "string" === typeof or ? or : null
          })
        }
      })), (0, Cr.m)(Lr.tc.NewUiRequest, (rr => {
        const Wr = (0, Hr.h)(rr);
        (0, Hr.b)(Wr) && "number" === typeof Wr.id && (0, Hr.b)(Wr.clientParameters) && function(rr, Wr) {
          nr.l.Un("newUiRequest", {
            id: rr,
            clientParameters: Wr
          }, !0)
        }(Wr.id, Wr.clientParameters)
      })), (0, Cr.m)(Jr.db, (rr => {
        const Wr = (0, Hr.d)(Jr.db, rr);
        "number" === typeof Wr && function(rr) {
          nr.l.Un("removeUiRequest", rr, !0);
          const Wr = No.get(rr);
          Wr && (Wr.tearDownNotification(), No.delete(rr))
        }(Wr)
      })), (0, Cr.i)(Uo), (0, Cr.m)(Lr.tc.UiRequestPopup, (rr => {
        const Wr = (0, Hr.h)(rr);
        if ((0, Hr.b)(Wr) && "number" === typeof Wr.id && ("string" === typeof Wr.text || (0, Hr.b)(Wr.text) && "string" === typeof Wr.text.translationKey)) {
          const rr = Wr.id;
          ! function(rr, Wr, or, xr) {
            const Vr = "string" === typeof Wr ? {
                translationKey: Wr
              } : Wr,
              Zr = Eo.NotificationProvider.showPromptPopup({
                title: Vr.translationKey,
                textOpts: {
                  title: (0, Bo.g)(Vr.params, mr.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                destructive: or,
                unlockPointerKey: "uiRequestPopup"
              });
            No.set(rr, Zr), Zr.getResult().then((Wr => {
              No.delete(rr), "notificationTornDown" !== Wr && xr(Wr)
            }))
          }(rr, Wr.text, !0 === Wr.destructive, (Wr => {
            zo.answerUiRequest({
              id: rr,
              En: Wr
            })
          }))
        }
      })), (0, Cr.m)(Lr.tc.TopRightHelper, (rr => {
        const Wr = (0, Hr.h)(rr);
        void 0 !== Wr && nr.l.Un("TopRightHelper", Wr, !0)
      })), (0, Cr.m)(Lr.tc.TaskProgress, (rr => {
        const Wr = (0, Hr.h)(rr);
        (0, Hr.b)(Wr) && "string" === typeof Wr.taskId && "number" === typeof Wr.progress && Zo({
          taskId: Wr.taskId,
          progress: Wr.progress
        })
      })))
    }
    const Ko = Or.c.lE / 2,
      Lo = [Ko, -Ko, -Ko, -Ko, Ko, Ko, -Ko, Ko],
      Qo = [0, 0, 0];

    function Fo(rr, Wr, or) {
      for (let mr = 0; mr < rr.length; mr += 2)
        if (rr[mr] === Wr && rr[mr + 1] === or) return !0;
      return !1
    }
    const ao = {
      blocksStandingOn: function() {
        const rr = (0, Zr.i)();
        if (null === rr) return [];
        const {
          api: Wr,
          chunks: or,
          tables: mr
        } = rr;
        if (!Wr.readPosition(Wr.localId, Qo)) return [];
        const [xr, Vr, dr] = Qo, Rr = Math.ceil(Vr) - 1, gr = [], Xr = [];
        for (let Zr = 0; Zr < Lo.length; Zr += 2) {
          const rr = xr + Lo[Zr],
            Wr = dr + Lo[Zr + 1];
          if (Number.isInteger(rr) || Number.isInteger(Wr)) continue;
          const Vr = Math.floor(rr),
            nr = Math.floor(Wr);
          if (Fo(Xr, Vr, nr)) continue;
          const Sr = or.bX(Vr, Rr, nr);
          mr.isSolidBlockId(Sr) && (Xr.push(Vr, nr), gr.push(mr.nameOfId(Sr)))
        }
        return gr
      },
      dropAhead: function() {
        const rr = (0, Zr.i)();
        return null !== rr && 0 !== (kr.q.playerFlags(rr.api.apiView, 0) & kr.Nd.DropAhead)
      }
    };
    var Co = or(40759),
      Ao = or(42058),
      fo = or(37577),
      wo = or(41977);
    const Oo = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      ko = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function ho() {
      const rr = new Set;
      return {
        add: Wr => (rr.add(Wr), () => {
          rr.delete(Wr)
        }),
        fire() {
          for (const Wr of rr) Wr()
        }
      }
    }
    const co = Object.freeze([]);

    function bo(rr, Wr) {
      let or, {
        rereads: mr,
        followLocalId: xr
      } = Wr;
      const Zr = () => (or = (0, Sr.k)(or, rr()), or);
      return {
        current: Zr,
        watch(rr) {
          const Wr = (0, ar.d)((Wr => {
            mr(Wr) && rr(Zr())
          }));
          if (!xr) return Wr;
          let or = (0, Fr.i)();
          const dr = (0, Vr.E)((() => {
            const Wr = (0, Fr.i)();
            Wr !== or && (or = Wr, rr(Zr()))
          }));
          return () => {
            Wr(), dr()
          }
        }
      }
    }
    const Go = {
        players: bo((function() {
          const rr = ar.h.ids(),
            Wr = {};
          for (const Vr of rr) {
            var or, mr, xr;
            Wr[Vr] = {
              name: null !== (or = ar.h.getName(Vr)) && void 0 !== or ? or : null,
              ranks: null !== (mr = ar.h.getSetting(Vr, "ranks")) && void 0 !== mr ? mr : co,
              cosmetics: null !== (xr = (0, ar.i)(Vr)) && void 0 !== xr ? xr : null
            }
          }
          return {
            ids: rr,
            byId: Wr,
            localId: (0, Fr.i)()
          }
        }), {
          rereads: rr => "roster" !== rr.kind || rr.members || rr.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: bo((function() {
          const rr = {};
          for (const xr of ar.h.ids()) {
            var Wr, or, mr;
            rr[xr] = {
              colour: null !== (Wr = ar.h.getSetting(xr, "colorInLobbyLeaderboard")) && void 0 !== Wr ? Wr : null,
              values: null !== (or = ar.h.getSetting(xr, "lobbyLeaderboardValues")) && void 0 !== or ? or : null,
              tags: null !== (mr = ar.h.getSetting(xr, "lobbyLeaderboardTags")) && void 0 !== mr ? mr : null
            }
          }
          return rr
        }), {
          rereads: function(rr) {
            if ("roster" !== rr.kind) return "reset" === rr.kind;
            const {
              members: Wr,
              settings: or
            } = rr;
            return Wr || or.has("colorInLobbyLeaderboard") || or.has("lobbyLeaderboardValues") || or.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      to = {
        cosmeticsUpdated: {
          watch: rr => (0, ar.d)((Wr => {
            if ("cosmetics" !== Wr.kind) return;
            const or = (0, Fr.i)();
            rr(Wr.updates.map((rr => {
              let {
                wV: Wr,
                OV: mr,
                kV: xr
              } = rr;
              return {
                local: Wr === or,
                OV: mr,
                kV: xr
              }
            })))
          }))
        }
      };
    var eo = or(5303),
      Io = or(2083),
      vo = or(1135),
      Mo = or(42134);
    let Jo = !1,
      qo = null;
    var Ho = or(37434);
    const uo = {
      setShopOpen(rr) {
        var Wr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.send(qr.d.ShopMenuChanged, (0, qr.L)(rr))
      },
      buyShopItem(rr) {
        var Wr;
        let {
          categoryKey: or,
          itemKey: mr,
          userInput: xr
        } = rr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.send(qr.d.ItemBought, {
          categoryKey: or,
          itemKey: mr,
          shopVersion: gr.c.get("_shopVersion"),
          userInput: xr
        })
      },
      saveBedwarsQuickBuy(rr) {
        var Wr;
        let {
          pins: or
        } = rr;
        null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.clientApi.sendMessageToServer(Ho.e, {
          bedwarsQuickBuyPins: or
        })
      }
    };
    let To = !1;
    var Yo = or(7020);
    const so = OW.y.LookFrozen | OW.y.ClicksSuppressed;

    function yo(rr, Wr) {
      var or;
      null !== (or = (0, Zr.i)()) && void 0 !== or && or.send(rr, Wr) || console.warn(`[bloxd-wasm-client] message ${rr} not sent: no live game or the core's command ring is full`)
    }(0, Cr.m)(Jr.rb, (rr => {
      const Wr = (0, Hr.d)(Jr.rb, rr);
      void 0 !== Wr && nr.l.Un("setDiscordReportKey", Wr)
    }));
    const io = {
      ignorePlayer(rr) {
        yo(qr.d.IgnoreUser, (0, qr.y)({
          aX: rr
        }))
      },
      reportPlayer(rr) {
        let {
          playerId: Wr,
          chatMsgId: or,
          contextChatMsgIds: mr,
          policy: xr,
          details: Vr
        } = rr;
        yo(qr.d.UserReport, (0, qr._)({
          NX: Wr,
          UX: or,
          policy: xr,
          eR: Vr,
          zX: mr
        }))
      },
      reportWorldCodeChat(rr) {
        let {
          chatMsgId: Wr,
          policy: or,
          details: mr
        } = rr;
        yo(qr.d.UserReport, (0, qr._)({
          NX: "",
          UX: Wr,
          policy: or,
          eR: mr,
          zX: []
        }))
      },
      requestDiscordReportKey(rr) {
        yo(qr.d.ReqDiscordReportKey, (0, qr.F)(rr))
      },
      reportLobbyOrGame(rr) {
        let {
          target: Wr,
          policy: or,
          details: mr
        } = rr;
        "customGame" === Wr ? yo(qr.d.CustomGameReport, (0, qr.r)({
          policy: or,
          eR: mr
        })) : yo(qr.d.LobbyReport, (0, qr.B)({
          policy: or,
          eR: mr
        }))
      },
      updateMyCosmetic(rr) {
        yo(qr.d.UpdateMyCosmetic, (0, qr.W)(rr))
      },
      holdEmoteWheel(rr) {
        !rr || hW ? (0, Yo.h)(so, rr ? so : 0) : nr.l.Un("requestEmoteWheelHoldRelease")
      }
    };
    var Po = or(42261),
      jo = or(11845);
    const rm = [0, 0, 0],
      Wm = [0, 0, 0],
      om = [0, 0, 0],
      mm = {
        blockAtViewPoint(rr) {
          let {
            x: Wr,
            y: or
          } = rr;
          const mr = (0, Zr.i)();
          if (null === mr || void 0 === mr || !mr.renderFrame.hasView) return null;
          const {
            renderFrame: xr,
            clientApi: Vr,
            api: dr
          } = mr;
          let Rr = 0;
          return function(rr, Wr, or, mr, xr, Vr) {
            const Zr = [Math.floor(Wr[0]), Math.floor(Wr[1]), Math.floor(Wr[2])],
              dr = [0, 0, 0],
              Rr = [1 / 0, 1 / 0, 1 / 0],
              gr = [1 / 0, 1 / 0, 1 / 0];
            for (let Sr = 0; Sr < 3; Sr++) dr[Sr] = Math.sign(or[Sr]), 0 !== dr[Sr] && (gr[Sr] = Math.abs(1 / or[Sr]), Rr[Sr] = (Zr[Sr] + (dr[Sr] > 0 ? 1 : 0) - Wr[Sr]) / or[Sr]);
            let Xr = 0,
              nr = Math.abs(or[0]) > Math.abs(or[1]) ? 0 : 1;
            for (Math.abs(or[2]) > Math.abs(or[nr]) && (nr = 2); Xr <= mr;) {
              if (rr(Zr[0], Zr[1], Zr[2])) return xr[0] = Zr[0], xr[1] = Zr[1], xr[2] = Zr[2], Vr[0] = 0, Vr[1] = 0, Vr[2] = 0, Vr[nr] = -dr[nr], !0;
              nr = Rr[0] < Rr[1] ? 0 : 1, Rr[2] < Rr[nr] && (nr = 2), Xr = Rr[nr], Zr[nr] += dr[nr], Rr[nr] += gr[nr]
            }
            return !1
          }(((rr, Wr, or) => (Rr = Vr.getBlockId(rr, Wr, or), 0 !== Rr)), xr.cameraPosition, function(rr, Wr, or, mr) {
            const xr = 2 * Wr - 1,
              Vr = 1 - 2 * or,
              Zr = rr(0) - xr * rr(3),
              dr = rr(4) - xr * rr(7),
              Rr = rr(8) - xr * rr(11),
              gr = rr(1) - Vr * rr(3),
              Xr = rr(5) - Vr * rr(7),
              nr = rr(9) - Vr * rr(11);
            mr[0] = dr * nr - Rr * Xr, mr[1] = Rr * gr - Zr * nr, mr[2] = Zr * Xr - dr * gr;
            const Sr = mr[0] * rr(3) + mr[1] * rr(7) + mr[2] * rr(11) < 0 ? -1 : 1,
              Er = Math.hypot(mr[0], mr[1], mr[2]) * Sr;
            return mr[0] /= Er, mr[1] /= Er, mr[2] /= Er, mr
          }((rr => kr.q.viewProj(dr.apiView, 0, rr)), Wr, or, rm), 128, Wm, om) ? {
            pos: [Wm[0], Wm[1], Wm[2]],
            normal: [om[0], om[1], om[2]],
            name: (0, jo.e)(Rr)
          } : null
        }
      },
      xm = {
        setBlockHighlight(rr) {
          var Wr;
          null === (Wr = (0, Zr.i)()) || void 0 === Wr || Wr.setBlockHighlight(rr)
        }
      };
    var Vm = or(2336),
      Zm = or(42266),
      dm = or(42118),
      Rm = or(42274),
      gm = or(2451),
      Xm = or(881);
    const nm = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      Sm = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * nm.fallbackRem,
        asked: new Set
      },
      Em = 2e3,
      Bm = 4;
    let Nm = [],
      Um = !1,
      zm = !1,
      Dm = !1;
    const pm = new Set,
      Km = [];
    let Lm = 0,
      lm = null;

    function Qm() {
      return Um && (0, Zm.j)()
    }

    function Fm() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mr.gameBridge.latest("inventory");
      if (Dm && !zm) {
        for (const or of rr.player) {
          var Wr;
          if (null !== or) am(null !== (Wr = or.icon) && void 0 !== Wr ? Wr : or.name, nm)
        }
        for (const rr of [...kr.H, ...Nm]) am(rr, Sm);
        Am()
      }
    }

    function am(rr, Wr) {
      Wr.asked.has(rr) || pm.has(rr) || ("model" === mr.gameBridge.lookup("itemIcon", rr).kind ? (Wr.asked.add(rr), Km.push({
        name: rr,
        slot: Wr
      })) : pm.add(rr))
    }

    function Cm(rr) {
      Nm = rr, Fm()
    }

    function Am() {
      !Dm || zm || null !== lm || 0 === Km.length || Lm >= Bm || (lm = (0, Xm.e)((() => {
        lm = null;
        const rr = Km.shift();
        void 0 !== rr && Dm && (Lm++, async function(rr, Wr) {
          var or, xr;
          if (await (0, Zm.r)(), !Dm) return void Wr.asked.delete(rr);
          if (!(0, Zm.j)()) return void(zm = !0);
          const Vr = window.devicePixelRatio,
            Zr = null !== (or = null === (xr = document.querySelector(Wr.icon)) || void 0 === xr ? void 0 : xr.getBoundingClientRect().width) && void 0 !== or ? or : 0,
            dr = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Rr = Math.round((Zr > 0 ? Zr : Wr.fallbackRem * dr) * Vr);
          try {
            await mr.gameBridge.query("blockIcon", {
              name: rr,
              size: Rr,
              lineWidth: (0, gm.e)(Vr)
            }) || Wr.asked.delete(rr)
          } catch {
            Wr.asked.delete(rr)
          }
        }(rr.name, rr.slot).finally((() => {
          Lm--, Am()
        })), Am())
      }), {
        timeoutMs: Em
      }))
    }
    var fm = or(39720),
      wm = or(42281),
      Om = or(42289),
      km = or(5636),
      hm = or(5640);
    let cm = null,
      bm = null;

    function Gm(rr) {
      const Wr = rr.startsWith(hm.m),
        [or, mr = or, xr = or] = (Wr ? rr.slice(hm.m.length) : rr).split(hm.i);
      return {
        top: or,
        left: mr,
        right: xr,
        half: Wr
      }
    }

    function tm(rr) {
      const Wr = null === cm ? void 0 : (0, km.e)(rr),
        or = void 0 === Wr ? 0 : cm.codes[Wr];
      return 0 === or ? void 0 : cm.pool[or - 1]
    }
    var em = or(5628);
    let Im = null,
      Mm = null;
    let Jm = null,
      qm = null;

    function Hm(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = qm) || void 0 === or ? void 0 : or.drawnBlockModelIconUrl(rr)) && void 0 !== Wr ? Wr : null
    }
    var um = or(39686),
      Tm = or(39705);
    const Ym = "item:";
    let sm = null,
      ym = null,
      im = null,
      Pm = null,
      jm = !1,
      rx = !1;

    function Wx() {
      return rx || (rx = !0, (Jm ??= or.e(4).then((() => or(63760))).then((rr => (qm = rr, !0)), (rr => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", rr), !1))), Jm).then((rr => {
        rr && (0, Vm.d)()
      }))), im ??= Promise.all([(0, em.g)(), (bm ??= or.e(1).then((() => or(63751))).then((rr => {
        let {
          BLOCK_FACE_RUNS: Wr,
          BLOCK_FACES: or,
          MAX_FACE_ITEM_ID: mr
        } = rr;
        cm = {
          codes: (0, hm.E)(Wr, mr + 1),
          pool: or.split(hm.v).map(Gm)
        }
      }), (rr => {
        throw bm = null, rr
      })), bm), (0, Tm.e)(), or.e(253).then((() => or(37416)))]).then((rr => {
        let [, , Wr, or] = rr;
        Wr.followBundledTextures(), sm = Wr, ym = or, (0, Vm.d)()
      }), (rr => {
        im = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", rr)
      })), im
    }

    function ox(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = (0, um.f)()) || void 0 === or ? void 0 : or.textureUrl(rr)) && void 0 !== Wr ? Wr : sm.itemSpriteUrl(rr)
    }

    function mx(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = (0, um.f)()) || void 0 === or ? void 0 : or.textureUrl(rr)) && void 0 !== Wr ? Wr : sm.blockTextureUrl(rr)
    }

    function xx(rr) {
      var Wr;
      return null !== (Wr = (0, em.d)(rr)) && void 0 !== Wr ? Wr : rr
    }

    function Vx(rr) {
      const Wr = (0, um.f)();
      return null !== Wr && (null !== Wr.textureUrl(xx(rr)) || function(rr) {
        var Wr, or;
        return null !== (Wr = null === (or = qm) || void 0 === or ? void 0 : or.blockModelIconModels(rr)) && void 0 !== Wr ? Wr : [rr]
      }(rr).some((rr => null !== Wr.modelUrl(rr))))
    }

    function Zx(rr, Wr) {
      var or, mr, xr;
      return null !== (or = null !== (mr = null !== (xr = mx(rr)) && void 0 !== xr ? xr : null === Wr || void 0 === Wr ? void 0 : Wr.rotated[rr]) && void 0 !== mr ? mr : null === Wr || void 0 === Wr ? void 0 : Wr.animated[rr]) && void 0 !== or ? or : sm.notFoundUrl()
    }

    function dx(rr) {
      return void 0 !== (0, km.e)(rr) ? rr : /^[1-9][0-9]*$/.test(rr) ? (0, km.g)(Number(rr)) : void 0
    }

    function Rx(rr) {
      var Wr;
      if (rr.startsWith(Ym)) {
        var or;
        const Wr = (0, em.d)(rr.slice(5));
        return null !== (or = void 0 === Wr ? null : ox(Wr)) && void 0 !== or ? or : sm.notFoundUrl()
      }
      return null !== (Wr = sm.particleUrl(rr)) && void 0 !== Wr ? Wr : sm.notFoundUrl()
    }

    function gx(rr, Wr) {
      return "StairsBlock" === rr ? rr : Wr ? "SlabBlock" : "CubeBlock"
    }
    const Xx = {
        async blockIcon(rr) {
          var Wr;
          let {
            name: mr,
            size: xr,
            lineWidth: Vr
          } = rr;
          await Wx();
          const Zr = null !== (Wr = dx(mr)) && void 0 !== Wr ? Wr : mr,
            dr = function(rr, Wr, or) {
              return null !== qm && qm.hasBlockModelIcon(rr) ? qm.getBlockModelIconUrl(rr, Wr, or) : null
            }(Zr, xr, Vr);
          if (null !== dr) return dr;
          const Rr = tm(Zr),
            gr = (0, km.e)(Zr),
            Xr = void 0 === gr || null === ym ? void 0 : ym.itemTypeNameOf(gr);
          if (null === sm || void 0 === Rr) return "";
          const nr = [Rr.top, Rr.left, Rr.right].some((rr => null === mx(rr))),
            Sr = nr ? await (Pm ??= or.e(10).then((() => or(37635))).then((rr => (jm && (jm = !1, (0, Vm.d)()), {
              rotated: rr.rotatedBlockTextures,
              animated: rr.animatedBlockTextures
            })), (rr => (Pm = null, jm = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", rr), null))), Pm) : null;
          if (nr && null === Sr) return "";
          const Er = {
              top: Zx(Rr.top, Sr),
              left: Zx(Rr.left, Sr),
              right: Zx(Rr.right, Sr),
              itemType: gx(Xr, Rr.half)
            },
            Br = (0, um.e)(),
            Nr = 0 === Br ? Zr : `${Zr}#${Br}`;
          return (await (Im ??= or.e(2).then((() => or(63758))).then((rr => (Mm = rr, rr)), (rr => {
            throw Im = null, rr
          })), Im)).drawBlockIconUrl(Nr, xr, Vr, (() => Er))
        }
      },
      nx = {
        itemIcon: function(rr) {
          var Wr, or, xr, Vr;
          if (null === sm) return Wx(), mr.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(rr);
          if ((0, wm.e)(rr)) return {
            kind: "icon",
            url: null !== (or = null !== (xr = null === (Vr = (0, um.f)()) || void 0 === Vr ? void 0 : Vr.textureUrl(rr)) && void 0 !== xr ? xr : sm.ingameIconUrl(rr)) && void 0 !== or ? or : sm.notFoundUrl()
          };
          if (rr.startsWith(wm.b)) return {
            kind: "icon",
            url: Rx(rr.slice(wm.b.length))
          };
          if (0 === (0, km.h)()) return (0, Om.b)(), mr.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(rr);
          const Zr = null !== (Wr = dx(rr)) && void 0 !== Wr ? Wr : rr,
            dr = (0, km.e)(Zr),
            Rr = void 0 === dr ? void 0 : ym.itemTypeNameOf(dr);
          if (void 0 !== tm(Zr)) return {
            kind: "drawnBlock"
          };
          const gr = function(rr) {
            var Wr;
            return null !== (Wr = ox(xx(rr))) && void 0 !== Wr ? Wr : sm.notFoundUrl()
          }(Zr);
          if (function(rr) {
              return null !== qm && qm.hasBlockModelIcon(rr)
            }(Zr) && !Vx(Zr)) return {
            kind: "model",
            url: gr,
            drawn: Hm(Zr)
          };
          if ("Gun" === Rr) return {
            kind: "gun",
            url: gr
          };
          if (void 0 !== dr && "GrayscaleArmour" === ym.itemTypeOf(dr) || Object.hasOwn(fm.d, Zr)) {
            var Xr;
            const Wr = null !== (Xr = (0, fm.f)(rr)) && void 0 !== Xr ? Xr : (0, fm.f)(Zr);
            if (Wr) return {
              kind: "item",
              url: gr,
              tint: Wr
            }
          }
          return {
            kind: "item",
            url: gr
          }
        },
        hasIcon: function(rr) {
          return void 0 !== dx(rr) || (0, wm.e)(rr) || rr.startsWith(wm.b)
        },
        isItemName: function(rr) {
          return void 0 !== dx(rr)
        }
      };

    function Sx() {
      (0, mr.installPageSources)({
        commands: {
          ...mr.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: dm.j,
          prewarmCreativeIcons: Cm
        },
        queries: Xx,
        lookups: {
          ...mr.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...nx,
          qL: dm.c,
          drawCallStats: Rm.i,
          iconsDrawAhead: Qm
        }
      }), (0, Vm.d)(), Wx(), (0, JW.isWebKit)() || (0, Zm.r)(), Um || (Um = !0, nr.l.subscribe("gameJoined", (() => {
        var rr;
        Dm = !1, null === (rr = lm) || void 0 === rr || rr(), lm = null;
        for (const {
            name: Wr,
            slot: or
          }
          of Km.splice(0)) or.asked.delete(Wr)
      })), nr.l.subscribe("gamePlayable", (() => {
        Dm = !0, Fm()
      })), mr.gameBridge.subscribe("inventory", Fm), mr.gameBridge.subscribe("itemIconsVersion", (() => {
        pm.clear(), Fm()
      })))
    }
    var Ex = or(691),
      Bx = or(42297);

    function Nx(rr) {
      return rr.map(Math.floor).join(" ")
    }

    function Ux(rr) {
      return null === rr.amount || 1 === rr.amount ? rr.name : `${rr.amount} ${rr.name}`
    }
    var zx = or(41982);

    function Dx(rr) {
      var Wr, or, mr;
      if (!rr) return zx.h;
      const xr = rr.playerFeet();
      if (!xr) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Vr,
        heldSlot: Zr
      } = rr.inventory();
      return function(rr) {
        const Wr = [];
        null !== rr.game && Wr.push(`Game: ${rr.game}.`);
        const or = null === rr.health ? "" : `, health ${Math.round(rr.health)}${null===rr.maxHealth?"":` of ${Math.round(rr.maxHealth)}`}`;
        Wr.push(`The player (the creator) stands at ${Nx(rr.position)}${or}, ${rr.creative?"in":"not in"} creative mode.`);
        const mr = rr.slots[rr.heldSlot];
        Wr.push(mr ? `Holding (slot ${rr.heldSlot}): ${Ux(mr)}.` : `Holding nothing (slot ${rr.heldSlot} is empty).`);
        const xr = rr.slots.flatMap(((rr, Wr) => rr ? [`slot ${Wr}: ${Ux(rr)}`] : []));
        Wr.push(xr.length > 0 ? `Inventory: ${xr.join(", ")}.` : "Inventory: empty.");
        const Vr = Wr => Math.hypot(Wr.position[0] - rr.position[0], Wr.position[1] - rr.position[1], Wr.position[2] - rr.position[2]),
          Zr = [...rr.nearby].sort(((rr, Wr) => Vr(rr) - Vr(Wr)));
        if (0 === Zr.length) Wr.push("No other players or mobs are near enough to see.");
        else {
          Wr.push("Near them, nearest first:");
          for (const rr of Zr.slice(0, 20)) {
            const or = "player" === rr.kind ? `player "${rr.name||"?"}"` : rr.name && rr.name !== rr.kind ? `${rr.kind} "${rr.name}"` : rr.kind,
              mr = Math.round(Vr(rr));
            Wr.push(`- ${or} at ${Nx(rr.position)}, ${mr} block${1===mr?"":"s"} away`)
          }
          Zr.length > 20 && Wr.push(`- and ${Zr.length-20} more further away`)
        }
        return rr.droppedItems > 0 && Wr.push(`${rr.droppedItems} dropped item${1===rr.droppedItems?" is":"s are"} on the ground nearby.`), Wr.join("\n")
      }({
        game: null !== (Wr = (0, TW.c)().gameNameWithVariation) && void 0 !== Wr ? Wr : null,
        position: xr,
        health: null !== (or = gr.c.get("_health")) && void 0 !== or ? or : null,
        maxHealth: null !== (mr = gr.c.get("_totalMaxHealth")) && void 0 !== mr ? mr : null,
        creative: !0 === gr.c.get("creative"),
        heldSlot: Zr,
        slots: Vr,
        nearby: rr.nearby(),
        droppedItems: rr.droppedItems()
      })
    }

    function px(rr) {
      if (null === rr || void 0 === rr || !rr.isCoreRunning) return null;
      const {
        api: Wr,
        chunks: or,
        items: mr,
        tables: xr
      } = rr;
      return {
        playerFeet() {
          const rr = Wr.GK(Wr.localId);
          return null !== rr && void 0 !== rr && rr.every(Number.isFinite) ? rr : null
        },
        chunkBlocks: rr => or.isLoaded(rr[0], rr[1], rr[2]) ? (rr, Wr, mr) => or.bX(rr, Wr, mr) : null,
        blockName: rr => xr.nameOfId(rr),
        inventory: () => ({
          slots: mr.playerItems().map((rr => rr ? {
            name: rr.name,
            amount: rr.amount
          } : null)),
          heldSlot: mr.selectedSlot
        }),
        nearby() {
          const or = [];
          for (let xr = 0; xr < Wr.idStr.length; xr++) {
            var mr;
            const Vr = Wr.idStr[xr],
              Zr = Wr.serverIds[xr],
              dr = Wr.kinds[xr];
            if (null === Vr || Wr.isLocal(Zr) || dr >>> kr.b !== kr.n.Lifeform) continue;
            const Rr = Wr.GK(Zr),
              gr = Ex.e[dr & kr.d];
            Rr && void 0 !== gr && or.push({
              kind: "Player" === gr ? "player" : gr,
              name: null !== (mr = rr.clientApi.getEntityName(Vr)) && void 0 !== mr ? mr : null,
              position: Rr
            })
          }
          return or
        },
        droppedItems() {
          let rr = 0;
          for (let or = 0; or < Wr.idStr.length; or++) null !== Wr.idStr[or] && Wr.kinds[or] >>> kr.b === kr.n.Item && rr++;
          return rr
        }
      }
    }
    const Kx = {
        worldCodeAiChunk: rr => Promise.resolve(function(rr, Wr) {
          if (!rr) return zx.d;
          const or = rr.playerFeet();
          if (!or) return "The player isn't in the world yet, so no blocks can be seen.";
          const mr = Or.c.Gn,
            xr = (0, Bx.l)(null !== Wr && void 0 !== Wr ? Wr : or, mr),
            Vr = rr.chunkBlocks(xr);
          return Vr ? (0, Bx.e)(xr, mr, ((Wr, or, mr) => {
            const xr = Vr(Wr, or, mr);
            return 0 === xr ? null : rr.blockName(xr).split("|")[0]
          }), or) : `The chunk from ${xr.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${or.map(Math.floor).join(" ")}.`
        }(px((0, Zr.i)()), rr)),
        worldCodeAiGameState: () => Promise.resolve(Dx(px((0, Zr.i)())))
      },
      Lx = function(rr) {
        const Wr = ho(),
          mr = ho(),
          xr = new Set,
          Vr = new Set,
          Zr = () => {
            var Wr, or;
            return null !== (Wr = null === (or = rr.runtime()) || void 0 === or ? void 0 : or.currentViewer) && void 0 !== Wr ? Wr : null
          };
        let dr = null,
          Rr = null;
        const gr = (rr, Wr) => ({
            current: rr,
            watch(or) {
              let mr = rr();
              return Wr.add((() => {
                const Wr = rr();
                Wr !== mr && (mr = Wr, or(Wr))
              }))
            }
          }),
          Xr = rr => ({
            watch: Wr => (rr.add(Wr), () => {
              rr.delete(Wr)
            })
          }),
          Er = rr => {
            const Wr = Zr(),
              or = null === Wr || void 0 === Wr ? void 0 : Wr.view;
            Wr && or && Wr.seek(Math.max(0, Math.min(or.totalTicks - 1, or.yn + rr * lr.Od)))
          },
          Br = {
            replay: gr((() => {
              var rr;
              const Wr = Zr(),
                or = null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.view) && void 0 !== rr ? rr : null;
              return null === Wr || null === or || or.state === lr.yd.None ? (dr = null, null) : (dr = (0, Sr.k)(dr, {
                id: Wr.id,
                yn: or.yn,
                totalTicks: or.totalTicks,
                lS: lr.Od,
                playing: or.state === lr.yd.Playing,
                speed: or.speed,
                cameraMode: or.cameraMode,
                freecam: "freecam" === or.cameraMode
              }), dr)
            }), Wr),
            replayEdits: gr((() => {
              var rr;
              const Wr = Zr(),
                or = null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.view) && void 0 !== rr ? rr : null;
              return null === Wr || null === or || or.state === lr.yd.None ? (Rr = null, null) : (Rr = (0, Sr.k)(Rr, {
                cameraKeyframes: [...Wr.keyframes],
                playbackMark: or.mark,
                fileName: Wr.fileName,
                unsavedChanges: Wr.unsavedChanges,
                suggestSaveAs: Wr.suggestSaveAs
              }), Rr)
            }), Wr),
            replayRecorder: gr((() => {
              var Wr, or;
              return null !== (Wr = null === (or = rr.runtime()) || void 0 === or ? void 0 : or.recorder.current) && void 0 !== Wr ? Wr : wo.e.states.replayRecorder.current()
            }), mr),
            replayVideoExporting: {
              current: Ao.c,
              watch: rr => (0, nr.m)("replayViewer|videoExportChanged", (() => {
                rr((0, Ao.c)())
              }))
            }
          },
          Nr = {
            replayUiActionRequested: Xr(Vr),
            replayViewerRequested: Xr(xr)
          },
          Ur = rr => {
            for (const Wr of xr) Wr(rr)
          },
          zr = () => {
            var mr;
            !0 === (null === (mr = Zr()) || void 0 === mr ? void 0 : mr.isOpen) && Promise.all([or.e(131), or.e(91)]).then((() => or(63737))).then((or => {
              let {
                startWasmReplayVideoExport: mr
              } = or;
              return mr({
                viewer: Zr,
                canvas: () => {
                  var Wr, or;
                  return null !== (Wr = null === (or = rr.canvas) || void 0 === or ? void 0 : or.call(rr)) && void 0 !== Wr ? Wr : null
                },
                watchViewer: Wr.add,
                requestViewer: Ur
              })
            }), (rr => {
              console.error("Couldn't load the video export", rr), Eo.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((rr => {
              console.error("The video export failed", rr)
            }))
          },
          Dr = {
            replayAction(rr) {
              if ((0, Ao.c)()) return;
              const Wr = Zr();
              switch (rr) {
                case "replaySkipBack":
                  Er(-1);
                  break;
                case "replaySkipForward":
                  Er(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Wr && void 0 !== Wr && Wr.view && Wr.setSpeed((0, Co.i)(Wr.view.speed, "replaySpeedUp" === rr ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Wr || void 0 === Wr || Wr.addKeyframe()
              }
            },
            setReplayPlaying(rr) {
              var Wr, or;
              (0, Ao.c)() || (rr ? null === (Wr = Zr()) || void 0 === Wr || Wr.play() : null === (or = Zr()) || void 0 === or || or.pause())
            },
            seekReplay(rr) {
              var Wr;
              let {
                yn: or,
                ignorePlaybackMark: mr
              } = rr;
              null === (Wr = Zr()) || void 0 === Wr || Wr.seek(or, null !== mr && void 0 !== mr && mr)
            },
            setReplayCameraMode(rr) {
              var Wr;
              null === (Wr = Zr()) || void 0 === Wr || Wr.setCameraMode(rr)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(rr) {
              var Wr;
              null === (Wr = Zr()) || void 0 === Wr || Wr.setKeyframe(rr)
            },
            moveReplayCameraKeyframe(rr) {
              var Wr;
              let {
                from: or,
                to: mr
              } = rr;
              null === (Wr = Zr()) || void 0 === Wr || Wr.moveKeyframe(or, mr)
            },
            deleteReplayCameraKeyframes(rr) {
              var Wr;
              let {
                start: or,
                end: mr
              } = rr;
              null === (Wr = Zr()) || void 0 === Wr || Wr.deleteKeyframes(or, mr)
            },
            setReplayPlaybackMark(rr) {
              var Wr;
              null === (Wr = Zr()) || void 0 === Wr || Wr.setMark(rr)
            },
            cropReplay(rr) {
              var Wr, or;
              let {
                start: mr,
                end: xr
              } = rr;
              return !(0, Ao.c)() && (null !== (Wr = null === (or = Zr()) || void 0 === or ? void 0 : or.crop(mr, xr)) && void 0 !== Wr && Wr)
            },
            holdReplayForShaderPackFailure(rr) {
              const Wr = Zr();
              Wr && (Wr.holdForShaderPackFailure(), function(rr) {
                Promise.resolve().then((() => or(5189))).then((Wr => {
                  let {
                    shaderPackPage: or
                  } = Wr;
                  or.block(rr)
                })).catch((rr => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", rr)
                }))
              }(rr))
            },
            exportReplayVideo() {
              zr()
            },
            toggleRecording() {
              var Wr;
              null === (Wr = rr.runtime()) || void 0 === Wr || Wr.recorder.toggleRecording()
            },
            saveClip() {
              var Wr;
              null === (Wr = rr.runtime()) || void 0 === Wr || Wr.recorder.saveClip()
            },
            setRecorderPrefs(Wr) {
              var or;
              let {
                clipping: mr,
                clipSeconds: xr
              } = Wr;
              null === (or = rr.runtime()) || void 0 === or || or.recorder.setPrefs(mr, xr)
            },
            setReplayViewerOpen(Wr) {
              var or;
              (0, AW.f)(Wr) && (null === (or = rr.runtime()) || void 0 === or || or.recorder.viewerShown(Wr))
            },
            recordFlyingMiddleText(Wr) {
              var or;
              let {
                content: mr,
                JW: xr,
                angle: Vr,
                qW: Zr
              } = Wr;
              null === (or = rr.runtime()) || void 0 === or || or.recorder.recordFlyingText(JSON.stringify(mr), xr, Vr, Zr)
            },
            dragReplayCamera(Wr) {
              var or;
              let {
                dx: mr,
                dy: xr
              } = Wr;
              null === (or = rr.freecam()) || void 0 === or || or.drag(mr, xr)
            },
            moveReplayFreecam(Wr) {
              var or;
              null === (or = rr.freecam()) || void 0 === or || or.move(Wr)
            },
            holdReplayFreecamVertical(Wr) {
              var or;
              let {
                action: mr,
                held: xr
              } = Wr;
              null === (or = rr.freecam()) || void 0 === or || or.holdVertical(mr, xr)
            }
          },
          pr = rr => {
            var Wr;
            const or = Zr(),
              mr = null !== (Wr = null === or || void 0 === or ? void 0 : or.view) && void 0 !== Wr ? Wr : null;
            Oo.has(rr) ? (rr => {
              for (const Wr of Vr) Wr(rr)
            })(rr) : ko.has(rr) ? Dr.replayAction(rr) : "replayPlayPause" === rr ? or && mr && mr.state !== lr.yd.None && Dr.setReplayPlaying(mr.state !== lr.yd.Playing) : "replayChangeCameraMode" === rr ? null === or || void 0 === or || or.cycleCameraMode() : "replayExit" === rr ? !0 === (null === or || void 0 === or ? void 0 : or.inPlayback) && (0, TW.n)((0, fo.f)()) : "replayExportVideo" === rr && zr()
          };
        let Kr = !1;
        return {
          states: Br,
          events: Nr,
          commands: Dr,
          lookups: {
            replayCamera() {
              var Wr, or, mr;
              return !0 !== (null === (Wr = Zr()) || void 0 === Wr ? void 0 : Wr.isOpen) ? null : null !== (or = null === (mr = rr.cameraView) || void 0 === mr ? void 0 : mr.call(rr)) && void 0 !== or ? or : null
            },
            leaveGameReloadsPage() {
              var rr;
              return !0 === (null === (rr = Zr()) || void 0 === rr ? void 0 : rr.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var rr;
              const or = !0 === (null === (rr = Zr()) || void 0 === rr ? void 0 : rr.inPlayback);
              or !== Kr && (Kr = or, nr.l.Un("connectedGameChanged")), Wr.fire()
            },
            recorderChanged: mr.fire,
            keyDown: rr => {
              var Wr;
              switch (rr) {
                case "recordGame":
                  return void Dr.toggleRecording();
                case "recordClip":
                  return void((0, AW.d)() || Dr.saveClip())
              }(0, Ao.c)() || ("replayViewerOpen" !== rr ? rr.startsWith("replay") && ((0, AW.d)() || !0 === (null === (Wr = Zr()) || void 0 === Wr ? void 0 : Wr.inPlayback)) && pr(rr) : Ur("toggle"))
            }
          }
        }
      }({
        runtime: xr.i,
        cameraView: () => {
          var rr;
          const Wr = null === (rr = (0, Zr.i)()) || void 0 === rr ? void 0 : rr.renderFrame;
          if (!Wr) return null;
          const [or, mr, xr] = Wr.cameraPosition, [Vr, dr, Rr] = Wr.cameraDirection;
          return {
            position: [or, mr, xr],
            direction: [Vr, dr, Rr]
          }
        },
        canvas: () => {
          var rr, Wr, or;
          return null !== (rr = null === (Wr = (or = (0, Vr.N)()).canvas) || void 0 === Wr ? void 0 : Wr.call(or)) && void 0 !== rr ? rr : null
        },
        freecam: xr.h
      }),
      lx = {
        states: {
          ...pW,
          ...FW.h,
          ...Lx.states,
          ...Go,
          ...jr
        },
        events: {
          ...KW,
          ...Ar,
          ...FW.e,
          ...er.d,
          ...Po.f,
          ...Lx.events,
          ...to,
          ...tr.i
        },
        commands: {
          ...Gr,
          ...lW,
          ...wr,
          ...FW.d,
          ...zo,
          ...io,
          ...tr.g,
          ...yW,
          ...Lx.commands,
          ...uo,
          ...rW,
          ...xm,
          ...aW
        },
        queries: {
          ...FW.g,
          ...Kx
        },
        lookups: {
          ...QW,
          ...Tr,
          ...Po.h,
          ...Lx.lookups,
          ...br,
          ...ao,
          ...mm,
          ...WW
        }
      };

    function Qx() {
      (0, dr.e)(Cr.n), (0, xr.k)(Lx.feed), (0, er.g)(), po(), To || (To = !0, (0, Cr.m)(Jr.q, (rr => {
        const Wr = (0, Hr.d)(Jr.q, rr);
        (0, Hr.b)(Wr) && nr.l.Un("showShopFromServer", {
          toggle: Wr.Ir,
          vr: Wr.vr
        }, !0)
      })), (0, Cr.m)(Lr.tc.OverShopInfo, (rr => {
        const Wr = (0, Hr.h)(rr);
        (0, Hr.b)(Wr) && nr.l.Un("overShopInfo", Wr.info, !0)
      })), (0, Cr.m)(Lr.tc.ShowShopTutorial, (() => {
        nr.l.Un("showShopTutorial", null, !0)
      }))), Jo || (Jo = !0, (0, Cr.f)((() => {
        var rr;
        (0, eo.resetLeaveEvents)(), null === (rr = qo) || void 0 === rr || rr(), qo = (0, Cr.e)() ? (0, vo.onVisitSessionGameServerConnected)(Cr.e) : null, (0, Cr.e)() || nr.l.RD()
      })), (0, Cr.m)(Lr.tc.SetCookie, (rr => {
        const Wr = (0, Hr.h)(rr),
          or = (0, TW.c)().gameNameWithVariation;
        (0, Hr.b)(Wr) && "string" === typeof Wr.key && null !== or && (0, Io.setCookie)(or, Wr.key, Wr.value)
      })), (0, Cr.m)(Lr.tc.LeaveValues, (rr => {
        const Wr = (0, Hr.h)(rr);
        if ((0, Hr.b)(Wr) && "string" === typeof Wr.leaveEventType) {
          const {
            leaveEventType: rr,
            category: or,
            subCategory: mr,
            value: xr
          } = Wr;
          (0, eo.updateLeaveValue)({
            leaveEventType: rr,
            category: or,
            subCategory: mr,
            value: xr
          })
        }
      })), (0, Cr.m)(Lr.tc.CustomAnalyticsEvent, (rr => {
        const Wr = (0, Hr.h)(rr);
        if ((0, Hr.b)(Wr) && "string" === typeof Wr.cat1) {
          const {
            cat1: rr,
            cat2: or,
            cat3: mr,
            value: xr
          } = Wr;
          (0, eo.logCustomAnalyticsEvent)({
            cat1: rr,
            cat2: or,
            cat3: mr,
            value: xr
          })
        }
      })), (0, Cr.m)(Lr.tc.ProgressionEvent, (rr => {
        const Wr = (0, Hr.h)(rr);
        if ((0, Hr.b)(Wr)) {
          const {
            type: rr,
            location1: or,
            location2: mr,
            location3: xr,
            score: Vr
          } = Wr;
          (0, eo.logProgressionEvent)({
            type: rr,
            location1: or,
            location2: mr,
            location3: xr,
            score: Vr
          })
        }
      })), (0, Cr.m)(Lr.tc.ResourceEvent, (rr => {
        const Wr = (0, Hr.h)(rr);
        if ((0, Hr.b)(Wr)) {
          const {
            type: rr,
            resourceType: or,
            amount: mr,
            category: xr,
            itemName: Vr
          } = Wr;
          (0, eo.logResourceEvent)({
            type: rr,
            resourceType: or,
            amount: mr,
            category: xr,
            itemName: Vr
          })
        }
      })), (0, Cr.m)(Lr.tc.LeaderboardResponse, (rr => {
        const Wr = (0, Hr.h)(rr);
        if ((0, Hr.b)(Wr)) {
          const {
            category: rr,
            timeframe: or,
            seeTop: mr,
            data: xr
          } = Wr;
          nr.l.Un("leaderboardResponse", {
            category: rr,
            timeframe: or,
            seeTop: mr,
            data: xr
          })
        }
      })), (0, Cr.m)(Jr.B, (rr => {
        const Wr = (0, Hr.d)(Jr.B, rr);
        "string" === typeof Wr && (0, Mo.b)(rr.conn, Wr)
      })), (0, Cr.m)(Jr.E, (rr => {
        const Wr = (0, Hr.d)(Jr.E, rr);
        "string" === typeof Wr && console.error(`[logErrorToConsole]: ${Wr}`)
      }))), sr(), (0, Po.b)(), sW || (sW = !0, (0, Cr.m)(Jr.i, (rr => {
        const Wr = (0, Hr.d)(Jr.i, rr);
        void 0 !== Wr && (0, YW.i)(Wr)
      }))), Vo(), vW(), xW || (xW = !0, (0, Vr.D)(VW)), mr.gameBridge.attach(lx), Sx()
    }
  },
  39705: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      e: () => dr
    });
    var mr = or(39711);
    let xr = null,
      Vr = null;

    function Zr() {
      return xr ??= or.e(84).then((() => or(43476))).catch((rr => {
        throw xr = null, rr
      })), xr
    }

    function dr() {
      return Vr ??= Promise.all([Zr(), (0, mr.d)()]).then((rr => {
        let [Wr] = rr;
        return Wr
      }), (rr => {
        throw Vr = null, rr
      })), Vr
    }
  },
  39592: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr
    });
    const mr = {
      wait: function(rr) {
        return new Promise((Wr => {
          setTimeout(Wr, rr)
        }))
      },
      stallMs: 2e4
    };
    class xr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mr;
        this.url = rr, this.options = Wr, this.timing = or, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = rr
      }
      ready() {
        if (null === this.fetched) {
          const rr = new AbortController;
          this.fetchAbort = rr, this.fetched = this.fetchWithRetries(rr.signal).then((Wr => (this.fetchAbort === rr && (this.fetchAbort = null), Wr)))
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
      async fetchWithRetries(rr) {
        for (let Wr = 0;; Wr++) {
          const or = new URL(this.url);
          if (Wr > 0 && or.searchParams.set("cache-bust", `${Date.now()}-${Wr}`), await this.fetchWhole(or, rr)) return this.scriptUrl = or, !0;
          if (Wr >= 3 || rr.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Wr), rr.aborted) return !1
        }
      }
      async fetchWhole(rr, Wr) {
        const or = new AbortController;
        let mr;
        const xr = () => {
            clearTimeout(mr), mr = setTimeout((() => {
              or.abort()
            }), this.timing.stallMs)
          },
          Vr = () => {
            or.abort()
          };
        Wr.addEventListener("abort", Vr, {
          once: !0
        }), xr();
        try {
          var Zr;
          const Wr = await fetch(rr, {
            signal: or.signal
          });
          if (!Wr.ok) return !1;
          const mr = null === (Zr = Wr.body) || void 0 === Zr ? void 0 : Zr.getReader();
          if (!mr) return !1;
          for (;;) {
            const {
              done: rr
            } = await mr.read();
            if (rr) return !0;
            xr()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(mr), Wr.removeEventListener("abort", Vr)
        }
      }
    }
  },
  39720: (rr, Wr, or) => {
    function mr(rr) {
      let Wr = Vr[rr];
      const or = rr.split(" ");
      if (or.splice(or.length - 2, 2), or.length > 0) {
        const rr = or.join(" "),
          mr = xr[rr];
        mr && (Wr = mr)
      }
      return Wr
    }
    or.d(Wr, {
      d: () => Vr,
      f: () => mr
    });
    const xr = {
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
      Vr = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41124: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    const mr = {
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
  37434: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      i: () => xr
    });
    const mr = "bedwarsQuickBuy",
      xr = ["damage", "protection", "generator"]
  },
  7047: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    const mr = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);