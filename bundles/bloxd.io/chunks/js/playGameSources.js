export const id = 66;
export const ids = [66];
export const modules = {
  44096: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le,
      d: () => ye,
      g: () => qe
    });
    const Me = 6e3;

    function qe(ee, Pe) {
      return [Math.floor(ee[0] / Pe) * Pe, Math.floor(ee[1] / Pe) * Pe, Math.floor(ee[2] / Pe) * Pe]
    }

    function ye(ee) {
      const Pe = (null !== ee && void 0 !== ee ? ee : "").match(/-?\d+(?:\.\d+)?/g);
      return Pe && Pe.length >= 3 ? [Number(Pe[0]), Number(Pe[1]), Number(Pe[2])] : null
    }

    function Ye(ee, Pe) {
      return ee === Pe ? String(ee) : `${ee}-${Pe}`
    }

    function te(ee, Pe, Ne, Me) {
      const qe = [];
      let ye = new Map;
      for (let Ye = ee[2]; Ye < ee[2] + Pe; Ye++) {
        const te = new Map;
        let le = ee[0];
        for (; le < ee[0] + Pe;) {
          const qe = Me(le, Ne, Ye);
          let se = le;
          for (; se + 1 < ee[0] + Pe && Me(se + 1, Ne, Ye) === qe;) se++;
          if (null !== qe) {
            const ee = `${le} ${se} ${qe}`,
              Pe = ye.get(ee);
            Pe ? (Pe.z1 = Ye, ye.delete(ee), te.set(ee, Pe)) : te.set(ee, {
              x0: le,
              x1: se,
              z0: Ye,
              z1: Ye,
              name: qe
            })
          }
          le = se + 1
        }
        qe.push(...ye.values()), ye = te
      }
      return qe.push(...ye.values()), qe.sort(((ee, Pe) => ee.z0 - Pe.z0 || ee.x0 - Pe.x0)).map((ee => `x${Ye(ee.x0,ee.x1)} z${Ye(ee.z0,ee.z1)} ${ee.name}`))
    }

    function le(ee, Pe, Ne, qe) {
      let ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Me;
      const le = [ee[0] + Pe - 1, ee[1] + Pe - 1, ee[2] + Pe - 1],
        se = null !== qe && qe.every(((Pe, Ne) => Math.floor(Pe) >= ee[Ne] && Math.floor(Pe) <= le[Ne])),
        Qe = [`The chunk from ${ee.join(" ")} to ${le.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== qe && Qe.push(`The player's feet are at ${qe.map(Math.floor).join(" ")}, ${se?"in this chunk":"outside this chunk"}.`);
      const xe = [];
      for (let Me = ee[1]; Me <= le[1]; Me++) {
        const qe = te(ee, Pe, Me, Ne).join("; "),
          ye = xe[xe.length - 1];
        (null === ye || void 0 === ye ? void 0 : ye.boxes) === qe ? ye.to = Me : xe.push({
          from: Me,
          to: Me,
          boxes: qe
        })
      }
      const Re = xe.filter((ee => "" !== ee.boxes));
      0 === Re.length && Qe.push("It is all air.");
      let Le = Qe.join("\n").length;
      for (const Me of Re) {
        const ee = `y${Ye(Me.from,Me.to)}: ${Me.boxes}`;
        if (Le += ee.length + 1, Le > ye) {
          Qe.push(`Cut short: the layers from y${Me.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Qe.push(ee)
      }
      return Qe.join("\n")
    }
  },
  12669: (ee, Pe, Ne) => {
    function Me(ee) {
      return !(!ee.lobbyLeaderboardInfo && !ee.lobbyManage)
    }

    function qe(ee, Pe) {
      return "inGame" === ee && Me(Pe)
    }
    Ne.d(Pe, {
      e: () => Me,
      g: () => qe
    })
  },
  12801: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    var Me = Ne(23);

    function qe() {
      return !Me.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  44089: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      e: () => Ye
    });
    var Me = Ne(7881);
    const qe = "particle-",
      ye = new Set(Me.b);

    function Ye(ee) {
      return ye.has(ee)
    }
  },
  42323: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => ye,
      j: () => qe
    });
    const Me = [.25, .5, 1, 2, 4, 8, 16];

    function qe(ee, Pe) {
      const Ne = Me;
      let qe = Ne.indexOf(ee);
      return -1 === qe && (qe = Ne.findIndex((Pe => Pe >= ee)), -1 === qe && (qe = Ne.length - 1)), "up" === Pe ? Ne[Math.min(qe + 1, Ne.length - 1)] : Ne[Math.max(qe - 1, 0)]
    }

    function ye(ee) {
      return ee <= Me[0]
    }

    function Ye(ee) {
      return ee >= Me[Me.length - 1]
    }
  },
  12713: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      g: () => ye,
      j: () => Ye,
      k: () => le
    });
    var Me = Ne(2676);

    function qe() {
      var ee, Pe;
      return null !== (ee = null === (Pe = Me.b.get("_spectatorHud")) || void 0 === Pe ? void 0 : Pe.watchingId) && void 0 !== ee ? ee : null
    }

    function ye() {
      return null !== qe()
    }

    function Ye(ee) {
      return function() {
        ye() || ee(...arguments)
      }
    }

    function te(ee, Pe) {
      if (null === ee || void 0 === ee) return !1;
      const Ne = qe();
      return null === Ne ? Pe(ee) : `${ee}` === `${Ne}`
    }

    function le(ee) {
      let Pe = qe();
      return Me.b.subscribe("_spectatorHud", (() => {
        const Ne = qe();
        Ne !== Pe && (Pe = Ne, ee(Ne))
      }))
    }
  },
  41301: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      e: () => Ye
    });
    var Me = Ne(6318);
    let qe = null,
      ye = null;

    function Ye() {
      return ye ??= Ne.e(316).then((() => Ne(41117))).then((ee => {
        let {
          ITEM_SPRITES: Pe,
          ITEM_SPRITES_WITHOUT_FILE: Ne,
          ITEM_FILES_WITHOUT_SPRITE: ye
        } = ee;
        qe = function(ee, Pe, Ne) {
          const qe = new Set,
            ye = (0, Me.s)(Pe);
          let Ye = 0;
          for (const [Me, te] of ee.entries()) Me === ye[Ye] ? Ye++ : qe.add(te);
          if ("" !== Ne)
            for (const te of Ne.split(Me.o)) qe.add(te);
          return qe
        }(Pe.split(Me.o), Ne, ye)
      }), (ee => {
        throw ye = null, ee
      })), ye
    }

    function te(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = qe) || void 0 === Ne ? void 0 : Ne.has(ee)) && void 0 !== Pe && Pe
    }
  },
  7828: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ve,
      f: () => He
    });
    var Me = Ne(1800),
      qe = Ne(29);
    var ye = Ne(459);
    var Ye = Ne(755);
    var te = Ne(4223),
      le = Ne(7832),
      se = Ne(7855),
      Qe = Ne(7721);
    class xe {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.id = ee, this.type = Pe, this.parameters = Ne, this.tearDownNotification = Me, this.onDonePromise = qe, this.resolveRequest = ye
      }
    }
    const Re = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Le {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.id = ee, this.type = Pe, this.parameters = Ne, this.resolveRequest = Me, this.onDonePromise = qe, this.tearDownNotification = ye, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const Ye = He[Pe];
        if (!Ye) throw console.error(`No QTE implementation registered for type: ${Pe}`), new Error(`No QTE implementation registered for type: ${Pe}`);
        this.implementation = new Ye(Ne, (ee => {
          this.isCompleted = !0, this.resolveRequest(ee)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = qe.l.subscribe("QTEMouseState", (ee => {
          let {
            isDown: Pe
          } = ee;
          this.isCompleted || this.implementation.handleMouseInput(Pe)
        })), this.stopInputActions = (0, se.i)((ee => {
          this.isCompleted || !Re.has(ee.action) && !(0, se.f)(ee) || this.implementation.handleMouseInput(ee.down)
        })), this.tickSub = qe.l.subscribe("noaTick", (ee => {
          if (this.isCompleted) return;
          const Pe = ee / 1e3;
          this.implementation.handleTick(Pe)
        })), this.stopShellTicks = (0, le.w)((() => {
          this.isCompleted || this.implementation.handleTick(te.o / 1e3)
        }))
      }
      cleanup() {
        var ee, Pe;
        this.mouseSub && (qe.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ee = this.stopInputActions) || void 0 === ee || ee.call(this), this.stopInputActions = null, null === (Pe = this.stopShellTicks) || void 0 === Pe || Pe.call(this), this.stopShellTicks = null, this.tickSub && (qe.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const me = new Me.d,
      he = new Map;
    let ue = null;
    const He = {
      progressBar: class {
        constructor(ee, Pe, Ne) {
          var Me, qe, ye, Ye;
          this.resolveRequest = Pe, this.tearDownNotification = Ne, this.progress = 0, this.Qy = void 0, this.xy = void 0, this.Ry = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const te = ee;
          this.Qy = null !== (Me = te.Qy) && void 0 !== Me ? Me : .075, this.xy = null !== (qe = te.xy) && void 0 !== qe ? qe : 1, this.progress = null !== (ye = te.ly) && void 0 !== ye ? ye : 30, this.Ry = null !== (Ye = te.Ry) && void 0 !== Ye && Ye, this.parameters = te
        }
        handleMouseInput(ee) {
          ee && !this.isCompleted && (this.clickCount++, this.progress += this.xy, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Qy, this.Ry && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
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
        constructor(ee, Pe, Ne) {
          var Me;
          this.resolveRequest = Pe, this.tearDownNotification = Ne, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ee, this.timeWindowMs = null !== (Me = this.parameters.hy) && void 0 !== Me ? Me : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ee) {
          if (!ee || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
        }
        getState() {
          const ee = Date.now() - this.startTime,
            Pe = Math.max(0, this.timeWindowMs - ee);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Pe,
              hy: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ee, Pe, Ne) {
          var Me;
          this.resolveRequest = Pe, this.tearDownNotification = Ne, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const qe = ee;
          this.parameters = {
            ...qe,
            Vy: ye.c.clamp(qe.Vy, .05, 1)
          }, this.progress = null !== (Me = qe.ly) && void 0 !== Me ? Me : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ee) {
          this.isMouseDown = ee
        }
        handleTick(ee) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ee))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ee = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ee * this.parameters.Fy * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ee = ye.c.clamp(1 - .7 * this.parameters.Sy, 0, 1.4);
          return Math.floor(60 * ee + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Zy : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = ye.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ee = this.parameters.Vy / 2,
            Pe = ee,
            Ne = 1 - ee;
          this.catchZonePosition <= Pe ? (this.catchZonePosition = Pe, this.catchZoneVelocity = 0) : this.catchZonePosition >= Ne && (this.catchZonePosition = Ne, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ee = this.parameters.Vy / 2;
          return this.moverPosition >= this.catchZonePosition - ee && this.moverPosition <= this.catchZonePosition + ee
        }
        updateProgress(ee) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.jy * ee : this.progress -= this.parameters.Ky * ee, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Ry && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Vy: this.parameters.Vy,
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
        constructor(ee, Pe, Ne) {
          var Me, qe, Ye, te, le;
          this.resolveRequest = Pe, this.tearDownNotification = Ne, this.startTime = void 0, this.speed = void 0, this.Wy = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const se = ee;
          this.parameters = {
            ...se,
            speed: null !== (Me = se.speed) && void 0 !== Me ? Me : .5,
            Wy: ye.c.clamp(se.Wy, .05, 1),
            label: null !== (qe = se.label) && void 0 !== qe ? qe : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (Ye = se.icon) && void 0 !== Ye ? Ye : null,
            scale: null !== (te = se.scale) && void 0 !== te ? te : 1,
            rotation: null !== (le = se.rotation) && void 0 !== le ? le : 0
          }, this.speed = this.parameters.speed, this.Wy = this.parameters.Wy, this.startTime = Date.now()
        }
        handleMouseInput(ee) {
          if (ee) {
            this.updateMarkerPosition();
            const ee = Math.abs(this.markerPosition - .5) <= this.Wy / 2;
            this.complete(ee)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ee = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ee <= .5 ? 2 * ee : 2 - 2 * ee
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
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
        constructor(ee, Pe, Ne) {
          this.resolveRequest = Pe, this.tearDownNotification = Ne, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ee, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ee) {
          if (!ee || this.isCompleted) return;
          const Pe = this.getOuterCircleProgress();
          if (Pe <= this.parameters.vy && Pe >= -this.parameters.vy) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Dy) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, Ye.B)(this.parameters.py) && this.misses > this.parameters.py ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.vy && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Jy
        }
        complete(ee) {
          this.isCompleted = !0, this.resolveRequest(ee)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Dy: this.parameters.Dy,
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

    function Xe() {
      (0, Qe.i)(te.u.Qte, ue ? te.u.Qte : 0), ue ? qe.l.Dx("qteStateUpdated", ue.getState()) : qe.l.Dx("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class de {
      constructor(ee, Pe) {
        this.resultPromise = ee, this.tearDownQTE = Pe
      }
      static create(ee, Pe, Ne) {
        const Me = Promise.race([ee, Pe]);
        return new de(Me, Ne)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class Ve {
      static queueQTE(ee, Pe, Ne) {
        let Me, qe;
        const ye = new Promise((ee => {
            Me = ee
          })),
          Ye = new Promise((ee => {
            qe = () => {
              ee("qteTornDown")
            }
          })),
          te = Promise.race([ye, Ye]).then((() => {})),
          le = new xe(ee, Pe, Ne, qe, te, Me);
        return he.set(ee, le), me.enqueue(le), ue || this.processNextQTE(), de.create(ye, Ye, qe)
      }
      static async processNextQTE() {
        if (ue || me.isEmpty()) return void(me.isEmpty() && ue && (ue = null, Xe()));
        const ee = await me.dequeue();
        if (!he.has(ee.id)) return void await this.processNextQTE();
        he.delete(ee.id);
        const Pe = new Le(ee.id, ee.type, ee.parameters, ee.resolveRequest, ee.onDonePromise, ee.tearDownNotification);
        ue = Pe, Xe();
        try {
          await Pe.waitUntilDone()
        } catch (Ne) {
          console.error("Error while waiting for QTE to resolve:", Ne.stack)
        }
        ue === Pe && (ue.cleanup(), ue = null, Xe()), await this.processNextQTE()
      }
      static cancelQTE(ee) {
        if (ue && ue.id === ee) return ue.tearDown(), ue = null, Xe(), void this.processNextQTE();
        const Pe = he.get(ee);
        Pe && (he.delete(ee), Pe.tearDownNotification())
      }
      static getCurrentState() {
        return ue ? ue.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        ue && (ue.tearDown(), ue = null), he.forEach(((ee, Pe) => {
          this.cancelQTE(Pe)
        })), me.emptyQueue(), he.clear(), Xe()
      }
    }
  },
  38609: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => me,
      i: () => Le,
      m: () => Qe,
      p: () => xe,
      t: () => le,
      w: () => se,
      z: () => te
    });
    var Me = Ne(1723),
      qe = Ne(29);
    const ye = {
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

    function Ye() {
      return (0, Me.p)("frame")
    }

    function te(ee, Pe) {
      if (!Ye()) return Pe();
      const Ne = performance.now();
      try {
        return Pe()
      } finally {
        const Pe = performance.now() - Ne;
        ye[ee] += Pe, ye.maxMs = Math.max(ye.maxMs, Pe)
      }
    }

    function le(ee) {
      Ye() && (ee ? ye.modelPageDraws++ : ye.pageDraws++)
    }

    function se() {
      Ye() && ye.workerDraws++
    }

    function Qe() {
      Ye() && ye.workerAskedMs < 0 && (ye.workerAskedMs = performance.now())
    }

    function xe() {
      Ye() && ye.workerStartedMs < 0 && (ye.workerStartedMs = performance.now())
    }
    let Re = null;

    function Le() {
      return Re
    }

    function me() {
      return {
        ...ye
      }
    }
    qe.l.subscribe("gameJoined", (() => {
      Ye() && (ye.maxMs = 0, Re = {
        atJoin: me(),
        joinedMs: performance.now()
      })
    }))
  },
  44077: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ke,
      c: () => De,
      g: () => Se,
      i: () => Ve,
      l: () => Ze
    });
    var Me = Ne(827),
      qe = Ne(99);
    const ye = new(Ne(41152).c)(new URL(Ne.p + Ne.u(3), Ne.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Ye = Ne(1136),
      te = Ne(3060),
      le = Ne(38609);
    const se = 1e4,
      Qe = 3e4;
    let xe = null,
      Re = null,
      Le = null,
      me = !1,
      he = 0;
    const ue = new Map;
    let He = null;
    const Xe = new Map,
      de = new Map;

    function Ve(ee) {
      const Pe = new Promise(((Pe, Ne) => {
        const Me = new Image;
        Me.crossOrigin = "anonymous", Me.fetchPriority = "high", Me.onload = () => {
          Pe(Me)
        }, Me.onerror = () => {
          Ne(new Error(`A block icon's texture did not load: ${ee.slice(0,100)}`))
        }, Me.src = ee
      }));
      return (0, te.h)(Pe)
    }

    function Fe(ee) {
      var Pe, Ne;
      me || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ee}`), me = !0, null === (Pe = xe) || void 0 === Pe || Pe.terminate(), xe = null, Re = null, Xe.clear(), de.clear();
      for (const Me of ue.values()) Me(null);
      ue.clear(), null === (Ne = He) || void 0 === Ne || Ne()
    }

    function Se() {
      return null !== Re
    }

    function Ze() {
      return (0, le.m)(), Le ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Me.e.ios_icon_worker_v1 && (0, qe.isWebKit)()) return;
        try {
          xe = await async function() {
            return await ye.ready(), ye.start()
          }()
        } catch (te) {
          return void Fe(`did not start (${String(te)})`)
        }
        let ee = () => {};
        const Pe = new Promise((Pe => {
          ee = Pe
        }));
        xe.onmessage = Pe => {
          let {
            data: Ne
          } = Pe;
          if ("started" === Ne.type) Re = xe, (0, le.p)(), ee();
          else if ("failed" === Ne.type) Fe(`failed a draw (${Ne.message})`);
          else {
            var Me;
            const ee = ue.get(Ne.id);
            ee && ((0, le.w)(), ee(Ne.url), ue.delete(Ne.id)), null === (Me = He) || void 0 === Me || Me()
          }
        }, xe.onerror = Pe => {
          Pe.preventDefault(), Fe(`stopped (${Pe.message||"its script did not load or run"})`), ee()
        };
        const Ne = `did not start in ${Qe/1e3} s`;
        await (0, Ye.m)(Pe, Qe, Ne).catch((() => {
          Fe(Ne)
        }))
      }(), Le
    }

    function je() {
      if (null !== He || 0 === ue.size) return;
      const ee = new Promise((ee => {
          He = ee
        })),
        Pe = `did not answer in ${se/1e3} s`;
      (0, Ye.m)(ee, se, Pe).then((() => {
        He = null, je()
      }), (() => {
        He = null, Fe(Pe)
      }))
    }

    function Ke(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ee.postMessage(Pe, Ne)
    }

    function ze(ee, Pe, Ne, Me) {
      let qe = Pe.get(Ne);
      return void 0 === qe && (qe = Me().then((async Pe => {
        let {
          image: Ne,
          request: Me
        } = Pe;
        try {
          const Pe = await createImageBitmap(Ne);
          Ke(ee, Me(Pe), [Pe])
        } catch (qe) {
          Fe(`could not take an image (${String(qe)})`)
        }
      })), qe.catch((() => {
        Pe.get(Ne) === qe && Pe.delete(Ne)
      })), Pe.set(Ne, qe)), qe
    }
    async function We(ee, Pe) {
      Ze();
      const Ne = Re;
      if (null === Ne) return null;
      if (await ee(Ne), Re !== Ne) return null;
      const Me = ++he;
      return new Promise((ee => {
        ue.set(Me, ee), Ke(Ne, Pe(Me)), je()
      }))
    }

    function ke(ee, Pe, Ne) {
      return We((Pe => Promise.all([ee.top, ee.left, ee.right].map((ee => function(ee, Pe) {
        return ze(ee, Xe, Pe, (async () => ({
          image: await Ve(Pe),
          request: ee => ({
            type: "texture",
            url: Pe,
            bitmap: ee
          })
        })))
      }(Pe, ee))))), (Me => ({
        type: "draw",
        id: Me,
        ...ee,
        size: Pe,
        outlineWidth: Ne
      })))
    }

    function De(ee, Pe, Ne, Me) {
      return We((Ne => function(ee, Pe, Ne) {
        return ze(ee, de, Pe, (async () => {
          const {
            texture: ee,
            ...Me
          } = await Ne();
          return {
            image: await Ve(ee),
            request: ee => ({
              type: "model",
              name: Pe,
              bitmap: ee,
              geometry: Me
            })
          }
        }))
      }(Ne, ee, Pe)), (Pe => ({
        type: "drawModel",
        id: Pe,
        name: ee,
        size: Ne,
        outlineWidth: Me
      })))
    }
  },
  44061: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      c: () => qe
    });
    const Me = 100;
    class qe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ee
      }
      read(ee, Pe, Ne) {
        const Me = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          qe = Math.max(0, this.shown - Math.max(0, ee - Me) / 1500);
        if (Pe) {
          ee - this.lastBreakingAt > 200 && (this.breakingSince = ee), this.lastBreakingAt = ee;
          const Pe = Math.min(1, Math.max(0, Ne));
          this.shown = ee - this.breakingSince < this.settleMs ? Math.min(qe, Pe) : Pe
        } else this.shown = qe;
        return this.lastReadAt = ee, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  12697: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(1597);

    function qe(ee, Pe) {
      var Ne, qe;
      try {
        const Ne = (0, Me.c)();
        if ("function" === typeof Ne) {
          const Me = new Ne(ee, Pe);
          if (Me.type === ee) return Me
        }
      } catch {}
      const ye = document.createEvent("Event");
      return ye.initEvent(ee, null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.bubbles) && void 0 !== Ne && Ne, null !== (qe = null === Pe || void 0 === Pe ? void 0 : Pe.cancelable) && void 0 !== qe && qe), ye
    }
  },
  44045: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      attachPlayGameSources: () => Zq,
      playGameSources: () => Sq
    });
    var Me = Ne(2640),
      qe = Ne(42504),
      ye = Ne(7832),
      Ye = Ne(41496),
      te = Ne(44017),
      le = Ne(4272),
      se = Ne(2676);

    function Qe(ee) {
      return (0, le.f)(se.b.get("_spectatorHud"), ee, se.b.get(ee))
    }
    var xe = Ne(29),
      Re = Ne(2684);
    const Le = (0, Re.h)((function() {
        var ee, Pe, Ne, Me;
        return {
          health: null !== (ee = Qe("_health")) && void 0 !== ee ? ee : null,
          maxHealth: null !== (Pe = Qe("_totalMaxHealth")) && void 0 !== Pe ? Pe : null,
          shield: null !== (Ne = Qe("_shield")) && void 0 !== Ne ? Ne : null,
          maxShield: null !== (Me = Qe("maxShield")) && void 0 !== Me ? Me : null
        }
      }), [], (0, Re.g)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      me = [{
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

    function he(ee, Pe) {
      return me[(ee ? 2 : 0) + (Pe ? 1 : 0)]
    }
    const ue = (0, Re.h)((function() {
      var ee;
      return null !== (ee = Qe("_aura")) && void 0 !== ee ? ee : null
    }), [], (0, Re.g)("_aura", "_spectatorHud"));
    const He = (0, Re.d)("chatRemoved");
    class Xe {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Ne = this.shown;
        return ee !== this.needed && (this.needed = ee, this.neededSince = Pe, null === ee && (this.shown = null)), this.shown !== this.needed && Pe - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Ne
      }
    }

    function de(ee) {
      return [{
        translationKey: `touchKeys:${ee}`
      }]
    }
    const Ve = {
      open: de("open"),
      close: de("close"),
      milk: de("milk"),
      shear: de("shear"),
      tame: de("tame"),
      feed: de("feed"),
      ride: de("ride")
    };
    var Fe = Ne(7850),
      Se = Ne(7847),
      Ze = Ne(43702),
      je = Ne(43727),
      Ke = Ne(44052),
      ze = Ne(43713);
    (0, ze.o)(Fe.sc.Chat, (ee => {
      if (ee.payloadKind !== Se.zc.Msgpack) return;
      const Pe = function(ee) {
        if (null === ee || "object" !== typeof ee || !("content" in ee)) return null;
        const {
          chatMsgId: Pe,
          worldCodeLineId: Ne,
          content: Me,
          chatterEId: qe,
          chatterObjectsToReplay: ye,
          worldCodeOutput: Ye
        } = ee;
        return {
          serverChatMsgId: null !== Pe && void 0 !== Pe ? Pe : void 0,
          worldCodeLineId: null !== Ne && void 0 !== Ne ? Ne : void 0,
          content: Me,
          chatterEId: void 0 === qe || null === qe ? void 0 : String(qe),
          chatterObjectsToReplay: ye,
          worldCodeOutput: null !== Ye && void 0 !== Ye ? Ye : void 0
        }
      }((0, Ze.b)(ee.payload));
      null !== Pe && xe.l.Dx("chat", Pe, !0)
    })), (0, ze.o)(Fe.sc.ChatRemoved, (ee => {
      if (ee.payloadKind === Se.zc.Msgpack) {
        const {
          chatMsgId: Pe
        } = (0, Ze.b)(ee.payload);
        xe.l.Dx("chatRemoved", Pe, !0)
      }
    }));
    const We = {
      chatReceived: (ke = function(ee) {
        var Pe, Ne, Me;
        return {
          id: ee,
          name: null !== (Pe = Ke.f.getName(ee)) && void 0 !== Pe ? Pe : null,
          local: (0, je.e)() === ee,
          profileEffect: null !== (Ne = null === (Me = (0, Ke.g)(ee)) || void 0 === Me ? void 0 : Me.profileEffect) && void 0 !== Ne ? Ne : null
        }
      }, {
        watch: ee => (0, xe.m)("chat", (Pe => {
          let {
            serverChatMsgId: Ne,
            worldCodeLineId: Me,
            content: qe,
            chatterEId: ye,
            chatterObjectsToReplay: Ye,
            worldCodeOutput: te
          } = Pe;
          null !== te && void 0 !== te && te.consoleOnly || ee({
            serverChatMsgId: null !== Ne && void 0 !== Ne ? Ne : null,
            worldCodeLineId: null !== Me && void 0 !== Me ? Me : null,
            content: qe,
            author: ye ? ke(ye) : null,
            hiddenFromReplay: !0 === Ye
          })
        }))
      }),
      chatRemoved: He
    };
    var ke;
    const De = {
      sendChatMessage(ee) {
        var Pe, Ne;
        let {
          Rt: Me,
          channelName: qe
        } = ee;
        return null !== (Pe = null === (Ne = (0, Ye.i)()) || void 0 === Ne ? void 0 : Ne.clientApi.sendChat(Me, qe)) && void 0 !== Pe && Pe
      }
    };
    var Je = Ne(923),
      ve = Ne(43666),
      pe = Ne(2608);
    const Ae = [0, 0, 0],
      ne = {
        codeBlockClickable(ee) {
          var Pe;
          const Ne = (0, Ye.i)();
          if (null === Ne || void 0 === Ne || !Ne.isSessionLive) return !1;
          const Me = Ne.api;
          if (0 !== (ve.u.playerFlags(Me.apiView, 0) & ve.Hd.Crouching)) return !1;
          const qe = Me.queries.directorEntity(Me.localId) >= ve.rb.BYTES ? Me.memoryData(Me.scratch(), ve.rb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === qe) return !1;
          for (let ye = 0; ye < 3; ye++) Ae[ye] = ve.rb.feet(qe, 0, ye);
          return Ae[1] += ve.rb.eyeHeight(qe, 0),
            function(ee, Pe, Ne) {
              return (0, pe.p)(ee, Pe) < Ne
            }(Ae, ee, null !== (Pe = se.b.get("blockReach")) && void 0 !== Pe ? Pe : Je.d.zL)
        }
      },
      Ue = {
        clickCodeBlock(ee) {
          var Pe;
          null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.clickCodeBlock(ee)
        }
      };
    var we = Ne(43681),
      Ee = Ne(44058),
      Te = Ne(767);
    const oe = ["description", "label"];
    var ge = Ne(7828),
      Ge = Ne(43694),
      re = Ne(43677),
      Be = Ne(43698);

    function Ce(ee) {
      if (null === ee) return null;
      const Pe = [];
      for (const Ne of ee) {
        const ee = Object.keys(Ne)[0];
        if ("LP" === ee) {
          const {
            str: ee,
            style: Me,
            clickableUrl: qe
          } = Ne.LP, ye = Object.keys(ee)[0], Ye = ee[ye];
          "string" !== ye && "styledEntityName" !== ye && "styledTranslatedText" !== ye || Pe.push({
            str: Ye,
            style: Me,
            clickableUrl: qe
          })
        } else Pe.push(Ne[ee])
      }
      return Pe
    }
    const fe = {
      screenPos(ee) {
        var Pe, Ne;
        return null !== (Pe = null === (Ne = (0, Ye.i)()) || void 0 === Ne ? void 0 : Ne.renderFrame.projectWorldPosToScreenPos(ee)) && void 0 !== Pe ? Pe : {
          x: 0,
          y: 0
        }
      }
    };
    let Ie = !1;

    function ie() {
      Ie || (Ie = !0, (0, ze.o)(Fe.sc.ProgressBarUpdate, (ee => {
        const Pe = (0, Be.h)(ee);
        (0, Be.e)(Pe) && xe.l.Dx("progressBarUpdate", Pe, !0)
      })), (0, ze.o)(Ge.w, (ee => {
        const Pe = (0, Be.g)(Ge.w, ee);
        Pe && xe.l.Dx("middleScreenBarInitiate", {
          duration: Pe.tP,
          lP: Pe.lP,
          horizBarRemOffset: Pe.sP
        }, !0)
      })), (0, ze.o)(Fe.sc.RemoveMiddleScreenBar, (() => {
        xe.l.Dx("middleScreenBarRemove")
      })), (0, ze.o)(Ge.cb, (ee => {
        const Pe = (0, Be.g)(Ge.cb, ee);
        if (Pe) {
          var Ne;
          const ee = Pe.xP ? null === (Ne = (0, Ye.i)()) || void 0 === Ne ? void 0 : Ne.renderFrame.projectDirectionToScreenPos(Pe.xP) : void 0;
          xe.l.Dx("sendHitmarker", {
            QP: Pe.QP,
            screenPos: ee
          }, !0)
        }
      })), (0, ze.o)(Ge.gb, (ee => {
        const Pe = (0, Be.g)(Ge.gb, ee);
        if (Pe) {
          const {
            id: ee,
            position: Ne,
            style: Me,
            qq: qe,
            Yq: ye
          } = Pe;
          xe.l.Dx("setDirectionArrow", {
            id: ee,
            position: Ne,
            style: Me,
            text: Ce(qe),
            Yq: ye
          }, !0)
        }
      })), (0, ze.o)(Ge.g, (ee => {
        const Pe = (0, Be.g)(Ge.g, ee);
        Pe && xe.l.Dx("clearDirectionArrow", {
          id: Pe.id
        }, !0)
      })), (0, ze.o)(Ge.o, (ee => {
        const Pe = (0, Be.g)(Ge.o, ee);
        Pe && xe.l.Dx("flyingMiddleMessage", {
          content: Ce(Pe.RP),
          hP: Pe.hP,
          uP: Pe.uP
        }, !0)
      })), (0, ze.o)(Fe.sc.WorldVariation, (ee => {
        const Pe = (0, Be.h)(ee);
        if ("string" === typeof Pe) {
          const ee = Pe === Te.e ? null : {
            message: `Currently loaded as variation: ${Pe}`,
            type: "Warning"
          };
          xe.l.Dx("showPermanentBottomMessage", ee, !0)
        }
      })), (0, ze.o)(Ge.N, (ee => {
        const Pe = (0, Be.g)(Ge.N, ee);
        Pe && function(ee, Pe) {
          const {
            type: Ne,
            params: Me
          } = function(ee) {
            const Pe = ee.type;
            return {
              type: Pe,
              params: ee[Pe]
            }
          }(Pe), qe = {
            ...Me
          };
          for (const ye of oe) qe[ye] && (qe[ye] = Ce(qe[ye]));
          ge.d.queueQTE(ee, Ne, qe).getResult().then((Pe => {
            var Ne;
            "boolean" === typeof Pe && (null === (Ne = (0, Ye.i)()) || void 0 === Ne || Ne.send(re.e.QteResponse, {
              qteId: ee,
              qteResponse: Pe
            }))
          }))
        }(Pe.id, Pe.qy)
      })), (0, ze.o)(Ge.$, (ee => {
        const Pe = (0, Be.g)(Ge.$, ee);
        "number" === typeof Pe && ge.d.cancelQTE(Pe)
      })), (0, ze.h)((() => {
        ge.d.reset()
      })), (0, ze.k)((() => {
        ge.d.reset()
      })), (0, ze.o)(Fe.sc.EditItemCraftingRecipes, (ee => {
        const Pe = (0, Be.h)(ee);
        (0, Be.e)(Pe) && xe.l.Dx("craftingRecipesEdited", {
          itemName: Pe.craftingRecipeItemName,
          recipesForItem: Pe.recipesForItem
        })
      })), (0, ze.o)(Ge.X, (ee => {
        const Pe = (0, Be.g)(Ge.X, ee);
        Pe && xe.l.Dx("craftingRecipesEdited", {
          itemName: Pe.ZN,
          recipesForItem: []
        })
      })))
    }
    var Oe = Ne(23);
    const ce = [{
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

    function ae(ee) {
      return ve.u.playerFlags(ee.api.apiView, 0)
    }
    const be = {
        freeCamera: (0, je.c)((ee => () => {
          const Pe = ee.isSessionLive && 0 !== (ae(ee) & ve.Hd.FreeCamMoves),
            Ne = ee.freeCameraAllowed() && null === Oe.d.get("scriptedCameraFacing");
          return ce[(Ne ? 2 : 0) + (Pe ? 1 : 0)]
        }), ce[0], (ee => (0, ye.s)(ee)))
      },
      eP = {
        setFreeCameraMovesFly: ee => {
          var Pe;
          null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.setFreeCameraMovesFly(ee)
        }
      },
      PP = {
        freeCameraPos: () => {
          const ee = (0, Ye.i)();
          return null !== ee && void 0 !== ee && ee.isSessionLive && ee.renderFrame.hasView && 0 !== (ae(ee) & ve.Hd.FreeCam) ? ee.renderFrame.cameraPosition : null
        }
      };
    var NP = Ne(2617);
    let MP = !1,
      qP = !1;

    function yP() {
      const ee = (0, Ye.i)();
      if (null === ee || void 0 === ee || !ee.isSessionLive) return void(MP = !1);
      const Pe = 0 !== (ve.u.playerFlags(ee.api.apiView, 0) & ve.Hd.FreeCam);
      Pe !== MP && (MP = Pe, function(ee) {
        var Pe, Ne;
        const Me = (0, NP.r)(null !== (Pe = null === (Ne = NP.D.toggleFreeCam) || void 0 === Ne ? void 0 : Ne[0]) && void 0 !== Pe ? Pe : null);
        xe.l.Dx("showBottomMessage", {
          message: `Free Camera ${ee?"Enabled":"Disabled"}${Me?` - Press ${Me} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(Pe))
    }
    var YP = Ne(459),
      tP = Ne(9731);
    var lP = Ne(44061),
      sP = Ne(44065),
      QP = Ne(43722);
    const xP = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let RP = "off";

    function LP(ee) {
      var Pe;
      return null === ee ? null : {
        label: null !== (Pe = (0, sP.d)(ee, "interactionPrompt")) && void 0 !== Pe ? Pe : null
      }
    }
    const mP = new Map([
      [ve.zc.Open, {
        label: Ve.open
      }],
      [ve.zc.Close, {
        label: Ve.close
      }],
      [ve.zc.Milk, {
        label: Ve.milk
      }],
      [ve.zc.Shear, {
        label: Ve.shear
      }],
      [ve.zc.Tame, {
        label: Ve.tame
      }],
      [ve.zc.Feed, {
        label: Ve.feed
      }],
      [ve.zc.Ride, {
        label: Ve.ride
      }]
    ]);
    class hP {
      constructor() {
        this.target = xP, this.xt = ve.bd, this.optionName = null, this.pickaxe = new Xe
      }
      read(ee) {
        var Pe;
        const Ne = ve.u.targetBlockId(ee.api.apiView, 0);
        Ne !== this.xt && (this.xt = Ne, this.optionName = Ne === ve.bd ? null : `${ee.tables.getMetaInfo(Ne).rootName}CrosshairText`);
        const Me = null === this.optionName ? null : null !== (Pe = ee.tables.getClientOption(this.optionName)) && void 0 !== Pe ? Pe : null;
        this.pickaxe.update(function(ee, Pe) {
          var Ne, Me, qe;
          if (0 === (ve.u.playerFlags(ee.api.apiView, 0) & ve.Hd.Breaking) || Pe === ve.bd || 0 === Pe) return null;
          const {
            tables: ye
          } = ee;
          if (!0 === ye.getClientOption("creative")) return null;
          const Ye = ye.nameOfId(Pe),
            te = null === (Ne = ee.items.held()) || void 0 === Ne ? void 0 : Ne.name,
            le = null !== (Me = ye.getItemStat(Ye, "harvestLevel")) && void 0 !== Me ? Me : 0;
          return (0, YP.xc)({
            blockHarvestType: ye.getDefaultItemStat(Ye, "harvestType"),
            blockHarvestLevel: ye.getDefaultItemStat(Ye, "harvestLevel"),
            harvestLevel: le,
            heldToolType: void 0 === te ? void 0 : ye.getDefaultItemStat(te, "harvests"),
            heldToolLevel: void 0 === te ? void 0 : ye.getDefaultItemStat(te, "level")
          }) && null !== (qe = tP.u[le]) && void 0 !== qe ? qe : null
        }(ee, Ne)), ee.watchPromptPick(RP);
        const qe = "touch" === RP ? function(ee) {
          var Pe;
          const Ne = ee.interactLabel;
          return Ne === ve.zc.Entity ? LP(ee.promptEntity) : Ne === ve.zc.TameWith ? {
            label: (Me = ee.tables.nameOfId(ee.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: Me
            }])
          } : null !== (Pe = mP.get(Ne)) && void 0 !== Pe ? Pe : null;
          var Me
        }(ee) : LP(ee.promptEntity);
        return this.target = (0, Re.l)(this.target, {
          interactPrompt: qe,
          blockText: Me,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let uP = null;
    const HP = {
        current: () => {
          var ee, Pe;
          return null !== (ee = null === (Pe = uP) || void 0 === Pe ? void 0 : Pe.target) && void 0 !== ee ? ee : xP
        },
        watch: ee => {
          let Pe = null;
          const Ne = (0, je.g)((Ne => {
            const Me = new hP;
            Pe = Me, uP = Me;
            let qe = Me.read(Ne);
            ee(qe);
            const Ye = (0, ye.w)((() => {
              const Pe = Me.read(Ne);
              Pe !== qe && (qe = Pe, ee(Pe))
            }));
            return () => {
              Ye(), Ne.watchPromptPick("off")
            }
          }));
          return () => {
            Ne(), uP === Pe && (uP = null)
          }
        }
      },
      XP = new lP.c(lP.b);
    const dP = {
        health: Le,
        aura: ue,
        hotbar: QP.e.states.hotbar,
        heldItemAim: QP.e.states.heldItemAim,
        crouching: (0, je.c)((ee => function(ee) {
          const Pe = () => 0 !== (ve.u.playerFlags(ee.apiView, 0) & ve.Hd.Crouching);
          return {
            current: Pe,
            watch(ee) {
              let Ne = Pe();
              return (0, ye.s)((() => {
                const Me = Pe();
                Me !== Ne && (Ne = Me, ee(Me))
              }))
            }
          }
        }(ee.api).current), !1, (ee => (0, ye.s)(ee))),
        flight: (0, je.c)((ee => () => function(ee) {
          const Pe = ve.u.playerFlags(ee.apiView, 0);
          return he(0 !== (Pe & ve.Hd.CanFly), 0 !== (Pe & ve.Hd.Flying))
        }(ee.api)), he(!1, !1), (ee => (0, ye.s)(ee))),
        gliderBoostFuel: (0, je.c)((ee => () => ve.u.gliderBoostFuel(ee.api.apiView, 0)), 0, (ee => (0, ye.s)(ee))),
        crosshairTarget: HP
      },
      VP = {
        hotbarSlotRequested: QP.e.events.hotbarSlotRequested,
        hotbarScrolled: QP.e.events.hotbarScrolled,
        numberKeyPressed: QP.e.events.numberKeyPressed,
        shotDamageToShow: (FP = ee => !0 === (0, sP.d)(ee, "showDamageAmounts"), {
          watch: ee => (0, xe.m)("shotPlayer", (Pe => {
            let {
              playerId: Ne,
              damage: Me,
              wasCrit: qe,
              distance: ye
            } = Pe;
            FP(Ne) && ee({
              damage: Me,
              wasCrit: qe,
              distance: ye
            })
          }))
        })
      };
    var FP;
    const SP = {
        selectHotbarSlot: QP.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ee => {
          RP = ee
        }
      },
      ZP = {
        momentumFrac: function() {
          var ee, Pe, Ne;
          const Me = (0, Ye.i)(),
            qe = null === Me || void 0 === Me || null === (ee = Me.items.held()) || void 0 === ee || null === (Pe = ee.attributes) || void 0 === Pe || null === (Ne = Pe.customAttributes) || void 0 === Ne ? void 0 : Ne.enchantments;
          if (null === Me || null === qe || void 0 === qe || !qe.Momentum) return XP.reset(), 0;
          const ye = Me.api.apiView,
            te = 0 !== (ve.u.playerFlags(ye, 0) & ve.Hd.Breaking);
          return XP.read(performance.now(), te, ve.u.momentumFrac(ye, 0))
        }
      };
    var jP = Ne(43675);
    const KP = {
      lobbyManage(ee) {
        var Pe;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.LobbyManage, ee)
      }
    };
    var zP = Ne(792),
      WP = Ne(41778),
      kP = Ne(12801),
      DP = Ne(2197),
      JP = Ne(4223),
      vP = Ne(7855);
    let pP = !1;

    function AP(ee) {
      pP = ee
    }

    function nP() {
      "inGame" !== Oe.d.get("gameState") || (0, DP.r)() || xe.l.Dx("ctrlCrouchWithoutFullscreen")
    }
    let UP = !1;
    const wP = {
        OpenEmoteWheel: () => {
          AP(!0), UP = !0, queueMicrotask((() => {
            UP && (UP = !1, xe.l.Dx("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          xe.l.Dx("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, WP.c)() || xe.l.Dx("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, WP.c)() || xe.l.Dx("XKeyPressed")
        },
        CtrlCrouch: nP,
        "primary-fire": () => {
          xe.l.Dx("mouseState", {
            jY: zP.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          xe.l.Dx("mouseState", {
            jY: zP.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          xe.l.Dx("mouseState", {
            jY: zP.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      EP = {
        OpenEmoteWheel: () => {
          AP(!1), UP ? (UP = !1, (0, kP.b)() || xe.l.Dx("requestEmoteWheelHoldOpen")) : xe.l.Dx("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: nP,
        "primary-fire": () => {
          xe.l.Dx("mouseState", {
            jY: zP.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          xe.l.Dx("mouseState", {
            jY: zP.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          xe.l.Dx("mouseState", {
            jY: zP.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let TP = !1;

    function oP() {
      TP || (TP = !0, (0, vP.i)((ee => {
        if ((0, qe.d)()) return;
        const Pe = (0, vP.f)(ee) ? "primary-fire" : ee.action;
        var Ne;
        if (ee.down) {
          if (0 === (ee.flags & JP.b.Synthetic)) {
            var Me;
            null === (Me = wP[Pe]) || void 0 === Me || Me.call(wP)
          }
        } else null === (Ne = EP[Pe]) || void 0 === Ne || Ne.call(EP)
      })))
    }
    var gP = Ne(449),
      GP = Ne(1381),
      rP = Ne(99),
      BP = Ne(4304),
      CP = Ne(37),
      fP = Ne(43870),
      IP = Ne(44070),
      iP = Ne(1818),
      OP = Ne(4250);
    let cP = !1;
    const aP = {
      sendCodeCollab(ee) {
        var Pe;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.CodeCollab, (0, re.q)(ee), (0, OP.i)(ee))
      }
    };
    var bP = Ne(12669),
      eN = Ne(12697);
    let PN = null,
      NN = !1,
      MN = null;

    function qN() {
      return "inGame" === Oe.d.get("gameState") && !(0, WP.c)()
    }
    const yN = {
        OpenInventory: ee => {
          (0, DP.M)(ee, "inventory", (0, jP.k)())
        },
        OpenShop: ee => {
          PN && qN() && (0, DP.Q)(ee, gP.k.SHOP, !PN.shopIsEmpty(se.b.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ee => {
          var Pe, Ne;
          qN() && (0, DP.U)(ee, (0, bP.e)({
            lobbyLeaderboardInfo: se.b.get("lobbyLeaderboardInfo"),
            lobbyManage: se.b.get("lobbyManage")
          }), null !== (Pe = null === (Ne = PN) || void 0 === Ne ? void 0 : Ne.getClientGameLeaderboardKey()) && void 0 !== Pe ? Pe : null)
        },
        OpenTasksAndLeaderboard: ee => {
          var Pe;
          const Ne = null === (Pe = PN) || void 0 === Pe ? void 0 : Pe.getClientGameMapKey();
          Ne ? (0, DP.X)(ee, !0, Ne) : (0, DP.M)(ee, "retentionFeatures", !(!se.b.get("_tasks") && !se.b.get("_availableLeaderboards")))
        },
        OpenInviteLink: BP.e,
        OpenCodeEditor: ee => {
          qN() && function(ee) {
            const Pe = (0, Ye.i)(),
              Ne = null !== Pe && void 0 !== Pe && Pe.isSessionLive ? Pe.api : null,
              Me = Ne ? Ne.oV(Ne.localId) : null;
            (0, DP.Y)(ee, null !== Me && (0, OP.e)((0, iP.e)()), (() => {
              (0, OP.n)(Me, "key")
            }))
          }(ee)
        },
        HideUi: () => {
          xe.l.Dx("showUi", !1)
        }
      },
      YN = {
        HideUi: () => {
          xe.l.Dx("showUi", !0)
        }
      };

    function tN() {
      NN || (NN = !0, Ne.e(225).then((() => Ne(65711))).then((ee => {
        PN = ee
      }), (ee => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ee)
      })), (0, fP.v)((ee => {
        ee || !(0, fP.d)() || (0, rP.isMobile)() || !CP.k.getItem("disableFullscreen") || (0, DP.r)() || (GP.h.openEscMenu(), (0, IP.h)())
      })), (0, vP.i)((ee => {
        let {
          action: Pe,
          down: Ne,
          press: Me
        } = ee;
        var ye, Ye;
        (0, qe.d)() || (Ne ? null === (ye = yN[Pe]) || void 0 === ye || ye.call(yN, function(ee) {
          var Pe;
          if (0 === ee || (null === (Pe = MN) || void 0 === Pe ? void 0 : Pe.press) !== ee) {
            const Pe = {
              press: ee,
              event: (0, eN.c)("inputAction")
            };
            MN = Pe, queueMicrotask((() => {
              MN === Pe && (MN = null)
            }))
          }
          return MN.event
        }(Me)) : null === (Ye = YN[Pe]) || void 0 === Ye || Ye.call(YN))
      })))
    }

    function lN(ee) {
      let {
        taskId: Pe,
        progress: Ne
      } = ee;
      const Me = se.b.get("_tasks");
      null !== Me && void 0 !== Me && Me[Pe] && se.b.apply({
        _tasks: {
          ...Me,
          [Pe]: {
            ...Me[Pe],
            progress: Ne
          }
        }
      })
    }
    xe.l.subscribe("clientTaskProgress", (ee => {
      lN(ee)
    }));
    var sN = Ne(437),
      QN = Ne(120),
      xN = Ne(1802),
      RN = Ne(2028),
      LN = Ne(41760);
    var mN = Ne(1834),
      hN = Ne(1600);
    const uN = new Map;

    function HN() {
      xe.l.Dx("clearUiRequests");
      for (const ee of uN.values()) ee.tearDownNotification();
      uN.clear()
    }
    const XN = {
      completeTask(ee) {
        var Pe;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.CompleteTask, (0, re.r)(ee))
      },
      setServerCookie(ee) {
        var Pe;
        let {
          key: Ne,
          value: Me
        } = ee;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.GeneralCookieSet, (0, re.x)({
          Wx: Ne,
          kx: Me
        }))
      },
      achievementRequest(ee) {
        var Pe;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.AchievementRequest, (0, re.h)(JSON.stringify(ee)))
      },
      answerUiRequest(ee) {
        var Pe;
        let {
          id: Ne,
          accepted: Me
        } = ee;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.UiRequestResp, (0, re.V)({
          Qx: Ne,
          Rx: Me,
          Lx: 5
        }))
      },
      chooseRewardedAd(ee) {
        var Pe;
        let {
          id: Ne,
          accepted: Me
        } = ee;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.UiRequestResponded, (0, re.U)({
          id: Ne,
          accepted: Me
        }))
      },
      answerCreatorPurchase(ee) {
        var Pe;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.CreatorPurchaseAnswer, (0, re.s)(ee))
      },
      requestLeaderboard(ee) {
        var Pe;
        let {
          category: Ne,
          timeframe: Me,
          seeTop: qe
        } = ee;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.LeaderboardRequest, {
          category: Ne,
          timeframe: Me,
          seeTop: qe
        })
      }
    };
    let dN = !1;

    function VN() {
      dN || (dN = !0, (0, ze.o)(Ge.l, (ee => {
        const Pe = (0, Be.g)(Ge.l, ee);
        "string" === typeof Pe && Promise.resolve().then((() => Ne(5320))).then((ee => {
          let {
            onCosmeticPackGranted: Ne
          } = ee;
          Ne(Pe)
        }))
      })), (0, ze.o)(Ge.fb, (ee => {
        const Pe = (0, Be.g)(Ge.fb, ee);
        "number" === typeof Pe && xe.l.Dx("serverUpdating", Date.now() + Pe, !0)
      })), (0, ze.o)(Ge.J, (ee => {
        const Pe = (0, Be.g)(Ge.J, ee);
        if ((0, Be.e)(Pe)) {
          const {
            Wq: ee,
            kq: Ne
          } = Pe;
          ! function(ee) {
            let {
              Wq: Pe,
              kq: Ne
            } = ee;
            const Me = null !== Pe && void 0 !== Pe ? Pe : (0, iP.e)().gameNameWithVariation;
            (0, sN.x)(Me) && ((0, LN.n)(), (0, xN.sb)((() => {
              console.log("Received matchmaking order from game server to game", Pe), (0, Oe.l)("inGameReplay"), (0, RN.navigatePreserveSearch)((0, QN.c)(Me, null !== Ne && void 0 !== Ne ? Ne : void 0))
            }), "video_start"))
          }({
            Wq: "string" === typeof ee ? ee : null,
            kq: "string" === typeof Ne ? Ne : null
          })
        }
      })), (0, ze.o)(Fe.sc.NewUiRequest, (ee => {
        const Pe = (0, Be.h)(ee);
        (0, Be.e)(Pe) && "number" === typeof Pe.id && (0, Be.e)(Pe.clientParameters) && function(ee, Pe) {
          xe.l.Dx("newUiRequest", {
            id: ee,
            clientParameters: Pe
          }, !0)
        }(Pe.id, Pe.clientParameters)
      })), (0, ze.o)(Ge.ab, (ee => {
        const Pe = (0, Be.g)(Ge.ab, ee);
        "number" === typeof Pe && function(ee) {
          xe.l.Dx("removeUiRequest", ee, !0);
          const Pe = uN.get(ee);
          Pe && (Pe.tearDownNotification(), uN.delete(ee))
        }(Pe)
      })), (0, ze.k)(HN), (0, ze.o)(Fe.sc.UiRequestPopup, (ee => {
        const Pe = (0, Be.h)(ee);
        if ((0, Be.e)(Pe) && "number" === typeof Pe.id && ("string" === typeof Pe.text || (0, Be.e)(Pe.text) && "string" === typeof Pe.text.translationKey)) {
          const ee = Pe.id;
          ! function(ee, Pe, Ne, qe) {
            const ye = "string" === typeof Pe ? {
                translationKey: Pe
              } : Pe,
              Ye = mN.NotificationProvider.showPromptPopup({
                title: ye.translationKey,
                textOpts: {
                  title: (0, hN.i)(ye.params, Me.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: Ne ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            uN.set(ee, Ye), Ye.getResult().then((Pe => {
              uN.delete(ee), "notificationTornDown" !== Pe && qe(Pe)
            }))
          }(ee, Pe.text, !0 === Pe.destructive, (Pe => {
            XN.answerUiRequest({
              id: ee,
              accepted: Pe
            })
          }))
        }
      })), (0, ze.o)(Fe.sc.TopRightHelper, (ee => {
        const Pe = (0, Be.h)(ee);
        void 0 !== Pe && xe.l.Dx("TopRightHelper", Pe, !0)
      })), (0, ze.o)(Fe.sc.TaskProgress, (ee => {
        const Pe = (0, Be.h)(ee);
        (0, Be.e)(Pe) && "string" === typeof Pe.taskId && "number" === typeof Pe.progress && lN({
          taskId: Pe.taskId,
          progress: Pe.progress
        })
      })))
    }
    const FN = Je.d.ZL / 2,
      SN = [FN, -FN, -FN, -FN, FN, FN, -FN, FN],
      ZN = [0, 0, 0];

    function jN(ee, Pe, Ne) {
      for (let Me = 0; Me < ee.length; Me += 2)
        if (ee[Me] === Pe && ee[Me + 1] === Ne) return !0;
      return !1
    }
    const KN = {
      blocksStandingOn: function() {
        const ee = (0, Ye.i)();
        if (null === ee) return [];
        const {
          api: Pe,
          chunks: Ne,
          tables: Me
        } = ee;
        if (!Pe.readPosition(Pe.localId, ZN)) return [];
        const [qe, ye, te] = ZN, le = Math.ceil(ye) - 1, se = [], Qe = [];
        for (let Ye = 0; Ye < SN.length; Ye += 2) {
          const ee = qe + SN[Ye],
            Pe = te + SN[Ye + 1];
          if (Number.isInteger(ee) || Number.isInteger(Pe)) continue;
          const ye = Math.floor(ee),
            xe = Math.floor(Pe);
          if (jN(Qe, ye, xe)) continue;
          const Re = Ne.xt(ye, le, xe);
          Me.isSolidBlockId(Re) && (Qe.push(ye, xe), se.push(Me.nameOfId(Re)))
        }
        return se
      },
      dropAhead: function() {
        const ee = (0, Ye.i)();
        return null !== ee && 0 !== (ve.u.playerFlags(ee.api.apiView, 0) & ve.Hd.DropAhead)
      }
    };
    var zN = Ne(42323),
      WN = Ne(43830),
      kN = Ne(39132),
      DN = Ne(43731);
    const JN = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      vN = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function pN() {
      const ee = new Set;
      return {
        add: Pe => (ee.add(Pe), () => {
          ee.delete(Pe)
        }),
        fire() {
          for (const Pe of ee) Pe()
        }
      }
    }
    const AN = Object.freeze([]);

    function nN(ee, Pe) {
      let Ne, {
        rereads: Me,
        followLocalId: qe
      } = Pe;
      const Ye = () => (Ne = (0, Re.l)(Ne, ee()), Ne);
      return {
        current: Ye,
        watch(ee) {
          const Pe = (0, Ke.e)((Pe => {
            Me(Pe) && ee(Ye())
          }));
          if (!qe) return Pe;
          let Ne = (0, je.e)();
          const te = (0, ye.w)((() => {
            const Pe = (0, je.e)();
            Pe !== Ne && (Ne = Pe, ee(Ye()))
          }));
          return () => {
            Pe(), te()
          }
        }
      }
    }
    const UN = {
        players: nN((function() {
          const ee = Ke.f.ids(),
            Pe = {};
          for (const ye of ee) {
            var Ne, Me, qe;
            Pe[ye] = {
              name: null !== (Ne = Ke.f.getName(ye)) && void 0 !== Ne ? Ne : null,
              ranks: null !== (Me = Ke.f.getSetting(ye, "ranks")) && void 0 !== Me ? Me : AN,
              cosmetics: null !== (qe = (0, Ke.g)(ye)) && void 0 !== qe ? qe : null
            }
          }
          return {
            ids: ee,
            byId: Pe,
            localId: (0, je.e)()
          }
        }), {
          rereads: ee => "roster" !== ee.kind || ee.members || ee.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: nN((function() {
          const ee = {};
          for (const qe of Ke.f.ids()) {
            var Pe, Ne, Me;
            ee[qe] = {
              colour: null !== (Pe = Ke.f.getSetting(qe, "colorInLobbyLeaderboard")) && void 0 !== Pe ? Pe : null,
              values: null !== (Ne = Ke.f.getSetting(qe, "lobbyLeaderboardValues")) && void 0 !== Ne ? Ne : null,
              tags: null !== (Me = Ke.f.getSetting(qe, "lobbyLeaderboardTags")) && void 0 !== Me ? Me : null
            }
          }
          return ee
        }), {
          rereads: function(ee) {
            if ("roster" !== ee.kind) return "reset" === ee.kind;
            const {
              members: Pe,
              settings: Ne
            } = ee;
            return Pe || Ne.has("colorInLobbyLeaderboard") || Ne.has("lobbyLeaderboardValues") || Ne.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      wN = {
        cosmeticsUpdated: {
          watch: ee => (0, Ke.e)((Pe => {
            if ("cosmetics" !== Pe.kind) return;
            const Ne = (0, je.e)();
            ee(Pe.updates.map((ee => {
              let {
                jN: Pe,
                KN: Me,
                zN: qe
              } = ee;
              return {
                local: Pe === Ne,
                KN: Me,
                zN: qe
              }
            })))
          }))
        }
      };
    var EN = Ne(5928),
      TN = Ne(2398),
      oN = Ne(1235),
      gN = Ne(43938);
    let GN = !1,
      rN = null;
    var BN = Ne(38934),
      CN = Ne(42172);
    const fN = {
      setShopOpen(ee) {
        var Pe;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.ShopMenuChanged, (0, re.O)(ee))
      },
      buyShopItem(ee) {
        var Pe;
        let {
          categoryKey: Ne,
          itemKey: Me,
          userInput: qe
        } = ee;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.send(re.e.ItemBought, {
          categoryKey: Ne,
          itemKey: Me,
          shopVersion: se.b.get("_shopVersion"),
          userInput: qe
        })
      },
      saveBedwarsQuickBuy(ee) {
        var Pe;
        let {
          pins: Ne
        } = ee;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.clientApi.sendMessageToServer(BN.b, {
          bedwarsQuickBuyPins: Ne
        })
      },
      setLobbyPromoShown(ee) {
        var Pe;
        null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.clientApi.sendMessageToServer(CN.m, {
          shown: ee
        })
      }
    };
    let IN = !1;
    var iN = Ne(7721);
    const ON = JP.u.LookFrozen | JP.u.ClicksSuppressed;

    function cN(ee, Pe) {
      var Ne;
      null !== (Ne = (0, Ye.i)()) && void 0 !== Ne && Ne.send(ee, Pe) || console.warn(`[bloxd-wasm-client] message ${ee} not sent: no live game or the core's command ring is full`)
    }(0, ze.o)(Ge.hb, (ee => {
      const Pe = (0, Be.g)(Ge.hb, ee);
      void 0 !== Pe && xe.l.Dx("setDiscordReportKey", Pe)
    }));
    const aN = {
      ignorePlayer(ee) {
        cN(re.e.IgnoreUser, (0, re.B)({
          vQ: ee
        }))
      },
      reportPlayer(ee) {
        let {
          playerId: Pe,
          chatMsgId: Ne,
          contextChatMsgIds: Me,
          policy: qe,
          details: ye
        } = ee;
        cN(re.e.UserReport, (0, re.db)({
          xY: Pe,
          RY: Ne,
          policy: qe,
          sY: ye,
          LY: Me
        }))
      },
      reportWorldCodeChat(ee) {
        let {
          chatMsgId: Pe,
          policy: Ne,
          details: Me
        } = ee;
        cN(re.e.UserReport, (0, re.db)({
          xY: "",
          RY: Pe,
          policy: Ne,
          sY: Me,
          LY: []
        }))
      },
      requestDiscordReportKey(ee) {
        cN(re.e.ReqDiscordReportKey, (0, re.I)(ee))
      },
      reportLobbyOrGame(ee) {
        let {
          target: Pe,
          policy: Ne,
          details: Me
        } = ee;
        "customGame" === Pe ? cN(re.e.CustomGameReport, (0, re.t)({
          policy: Ne,
          sY: Me
        })) : cN(re.e.LobbyReport, (0, re.D)({
          policy: Ne,
          sY: Me
        }))
      },
      updateMyCosmetic(ee) {
        cN(re.e.UpdateMyCosmetic, (0, re.ab)(ee))
      },
      holdEmoteWheel(ee) {
        !ee || pP ? (0, iN.i)(ON, ee ? ON : 0) : xe.l.Dx("requestEmoteWheelHoldRelease")
      }
    };
    var bN = Ne(44072),
      eM = Ne(9736);
    const PM = [0, 0, 0],
      NM = [0, 0, 0],
      MM = [0, 0, 0],
      qM = {
        blockAtViewPoint(ee) {
          let {
            x: Pe,
            y: Ne
          } = ee;
          const Me = (0, Ye.i)();
          if (null === Me || void 0 === Me || !Me.renderFrame.hasView) return null;
          const {
            renderFrame: qe,
            clientApi: ye,
            api: te
          } = Me;
          let le = 0;
          return function(ee, Pe, Ne, Me, qe, ye) {
            const Ye = [Math.floor(Pe[0]), Math.floor(Pe[1]), Math.floor(Pe[2])],
              te = [0, 0, 0],
              le = [1 / 0, 1 / 0, 1 / 0],
              se = [1 / 0, 1 / 0, 1 / 0];
            for (let Re = 0; Re < 3; Re++) te[Re] = Math.sign(Ne[Re]), 0 !== te[Re] && (se[Re] = Math.abs(1 / Ne[Re]), le[Re] = (Ye[Re] + (te[Re] > 0 ? 1 : 0) - Pe[Re]) / Ne[Re]);
            let Qe = 0,
              xe = Math.abs(Ne[0]) > Math.abs(Ne[1]) ? 0 : 1;
            for (Math.abs(Ne[2]) > Math.abs(Ne[xe]) && (xe = 2); Qe <= Me;) {
              if (ee(Ye[0], Ye[1], Ye[2])) return qe[0] = Ye[0], qe[1] = Ye[1], qe[2] = Ye[2], ye[0] = 0, ye[1] = 0, ye[2] = 0, ye[xe] = -te[xe], !0;
              xe = le[0] < le[1] ? 0 : 1, le[2] < le[xe] && (xe = 2), Qe = le[xe], Ye[xe] += te[xe], le[xe] += se[xe]
            }
            return !1
          }(((ee, Pe, Ne) => (le = ye.getBlockId(ee, Pe, Ne), 0 !== le)), qe.cameraPosition, function(ee, Pe, Ne, Me) {
            const qe = 2 * Pe - 1,
              ye = 1 - 2 * Ne,
              Ye = ee(0) - qe * ee(3),
              te = ee(4) - qe * ee(7),
              le = ee(8) - qe * ee(11),
              se = ee(1) - ye * ee(3),
              Qe = ee(5) - ye * ee(7),
              xe = ee(9) - ye * ee(11);
            Me[0] = te * xe - le * Qe, Me[1] = le * se - Ye * xe, Me[2] = Ye * Qe - te * se;
            const Re = Me[0] * ee(3) + Me[1] * ee(7) + Me[2] * ee(11) < 0 ? -1 : 1,
              Le = Math.hypot(Me[0], Me[1], Me[2]) * Re;
            return Me[0] /= Le, Me[1] /= Le, Me[2] /= Le, Me
          }((ee => ve.u.viewProj(te.apiView, 0, ee)), Pe, Ne, PM), 128, NM, MM) ? {
            pos: [NM[0], NM[1], NM[2]],
            normal: [MM[0], MM[1], MM[2]],
            name: (0, eM.d)(le)
          } : null
        }
      },
      yM = {
        setBlockHighlight(ee) {
          var Pe;
          null === (Pe = (0, Ye.i)()) || void 0 === Pe || Pe.setBlockHighlight(ee)
        }
      };
    var YM = Ne(2653),
      tM = Ne(44077),
      lM = Ne(43924),
      sM = Ne(44083),
      QM = Ne(2827),
      xM = Ne(948);
    const RM = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      LM = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * RM.fallbackRem,
        asked: new Set
      },
      mM = 2e3,
      hM = 4;
    let uM = [],
      HM = !1,
      XM = !1,
      dM = !1;
    const VM = new Set,
      FM = [];
    let SM = 0,
      ZM = null;

    function jM() {
      return HM && (0, tM.g)()
    }

    function KM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Me.gameBridge.latest("inventory");
      if (dM && !XM) {
        for (const Ne of ee.player) {
          var Pe;
          if (null !== Ne) zM(null !== (Pe = Ne.icon) && void 0 !== Pe ? Pe : Ne.name, RM)
        }
        for (const ee of [...ve.F, ...uM]) zM(ee, LM);
        kM()
      }
    }

    function zM(ee, Pe) {
      Pe.asked.has(ee) || VM.has(ee) || ("model" === Me.gameBridge.lookup("itemIcon", ee).kind ? (Pe.asked.add(ee), FM.push({
        name: ee,
        slot: Pe
      })) : VM.add(ee))
    }

    function WM(ee) {
      uM = ee, KM()
    }

    function kM() {
      !dM || XM || null !== ZM || 0 === FM.length || SM >= hM || (ZM = (0, xM.d)((() => {
        ZM = null;
        const ee = FM.shift();
        void 0 !== ee && dM && (SM++, async function(ee, Pe) {
          var Ne, qe;
          if (await (0, tM.l)(), !dM) return void Pe.asked.delete(ee);
          if (!(0, tM.g)()) return void(XM = !0);
          const ye = window.devicePixelRatio,
            Ye = null !== (Ne = null === (qe = document.querySelector(Pe.icon)) || void 0 === qe ? void 0 : qe.getBoundingClientRect().width) && void 0 !== Ne ? Ne : 0,
            te = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            le = Math.round((Ye > 0 ? Ye : Pe.fallbackRem * te) * ye);
          try {
            await Me.gameBridge.query("blockIcon", {
              name: ee,
              size: le,
              lineWidth: (0, QM.e)(ye)
            }) || Pe.asked.delete(ee)
          } catch {
            Pe.asked.delete(ee)
          }
        }(ee.name, ee.slot).finally((() => {
          SM--, kM()
        })), kM())
      }), {
        timeoutMs: mM
      }))
    }
    var DM = Ne(9722),
      JM = Ne(44089),
      vM = Ne(44092),
      pM = Ne(6316),
      AM = Ne(6318);
    let nM = null,
      UM = null;

    function wM(ee) {
      const Pe = ee.startsWith(AM.j),
        [Ne, Me = Ne, qe = Ne] = (Pe ? ee.slice(AM.j.length) : ee).split(AM.f);
      return {
        top: Ne,
        left: Me,
        right: qe,
        half: Pe
      }
    }

    function EM(ee) {
      const Pe = null === nM ? void 0 : (0, pM.c)(ee),
        Ne = void 0 === Pe ? 0 : nM.codes[Pe];
      return 0 === Ne ? void 0 : nM.pool[Ne - 1]
    }
    var TM = Ne(6314);
    let oM = null,
      gM = null;
    let GM = null,
      rM = null;

    function BM(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = rM) || void 0 === Ne ? void 0 : Ne.drawnBlockModelIconUrl(ee)) && void 0 !== Pe ? Pe : null
    }
    var CM = Ne(41280),
      fM = Ne(41297);
    const IM = "item:";
    let iM = null,
      OM = null,
      cM = null,
      aM = null,
      bM = !1,
      eq = !1;

    function Pq() {
      return eq || (eq = !0, (GM ??= Ne.e(4).then((() => Ne(65735))).then((ee => (rM = ee, !0)), (ee => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", ee), !1))), GM).then((ee => {
        ee && (0, YM.b)()
      }))), cM ??= Promise.all([(0, TM.d)(), (UM ??= Ne.e(1).then((() => Ne(65727))).then((ee => {
        let {
          BLOCK_FACE_RUNS: Pe,
          BLOCK_FACES: Ne,
          MAX_FACE_ITEM_ID: Me
        } = ee;
        nM = {
          codes: (0, AM.u)(Pe, Me + 1),
          pool: Ne.split(AM.o).map(wM)
        }
      }), (ee => {
        throw UM = null, ee
      })), UM), (0, fM.h)(), Ne.e(296).then((() => Ne(38923)))]).then((ee => {
        let [, , Pe, Ne] = ee;
        Pe.followBundledTextures(), iM = Pe, OM = Ne, (0, YM.b)()
      }), (ee => {
        cM = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ee)
      })), cM
    }

    function Nq(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = (0, CM.l)()) || void 0 === Ne ? void 0 : Ne.textureUrl(ee)) && void 0 !== Pe ? Pe : iM.itemSpriteUrl(ee)
    }

    function Mq(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = (0, CM.l)()) || void 0 === Ne ? void 0 : Ne.textureUrl(ee)) && void 0 !== Pe ? Pe : iM.blockTextureUrl(ee)
    }

    function qq(ee) {
      var Pe;
      return null !== (Pe = (0, TM.b)(ee)) && void 0 !== Pe ? Pe : ee
    }

    function yq(ee) {
      const Pe = (0, CM.l)();
      return null !== Pe && (null !== Pe.textureUrl(qq(ee)) || function(ee) {
        var Pe, Ne;
        return null !== (Pe = null === (Ne = rM) || void 0 === Ne ? void 0 : Ne.blockModelIconModels(ee)) && void 0 !== Pe ? Pe : [ee]
      }(ee).some((ee => null !== Pe.modelUrl(ee))))
    }

    function Yq(ee, Pe) {
      var Ne, Me, qe;
      return null !== (Ne = null !== (Me = null !== (qe = Mq(ee)) && void 0 !== qe ? qe : null === Pe || void 0 === Pe ? void 0 : Pe.rotated[ee]) && void 0 !== Me ? Me : null === Pe || void 0 === Pe ? void 0 : Pe.animated[ee]) && void 0 !== Ne ? Ne : iM.notFoundUrl()
    }

    function tq(ee) {
      return void 0 !== (0, pM.c)(ee) ? ee : /^[1-9][0-9]*$/.test(ee) ? (0, pM.d)(Number(ee)) : void 0
    }

    function lq(ee) {
      var Pe;
      if (ee.startsWith(IM)) {
        var Ne;
        const Pe = (0, TM.b)(ee.slice(5));
        return null !== (Ne = void 0 === Pe ? null : Nq(Pe)) && void 0 !== Ne ? Ne : iM.notFoundUrl()
      }
      return null !== (Pe = iM.particleUrl(ee)) && void 0 !== Pe ? Pe : iM.notFoundUrl()
    }

    function sq(ee, Pe) {
      return "StairsBlock" === ee ? ee : Pe ? "SlabBlock" : "CubeBlock"
    }
    const Qq = {
        async blockIcon(ee) {
          var Pe;
          let {
            name: Me,
            size: qe,
            lineWidth: ye
          } = ee;
          await Pq();
          const Ye = null !== (Pe = tq(Me)) && void 0 !== Pe ? Pe : Me,
            te = function(ee, Pe, Ne) {
              return null !== rM && rM.hasBlockModelIcon(ee) ? rM.getBlockModelIconUrl(ee, Pe, Ne) : null
            }(Ye, qe, ye);
          if (null !== te) return te;
          const le = EM(Ye),
            se = (0, pM.c)(Ye),
            Qe = void 0 === se || null === OM ? void 0 : OM.itemTypeNameOf(se);
          if (null === iM || void 0 === le) return "";
          const xe = [le.top, le.left, le.right].some((ee => null === Mq(ee))),
            Re = xe ? await (aM ??= Ne.e(10).then((() => Ne(39170))).then((ee => (bM && (bM = !1, (0, YM.b)()), {
              rotated: ee.rotatedBlockTextures,
              animated: ee.animatedBlockTextures
            })), (ee => (aM = null, bM = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", ee), null))), aM) : null;
          if (xe && null === Re) return "";
          const Le = {
              top: Yq(le.top, Re),
              left: Yq(le.left, Re),
              right: Yq(le.right, Re),
              itemType: sq(Qe, le.half)
            },
            me = (0, CM.h)(),
            he = 0 === me ? Ye : `${Ye}#${me}`;
          return (await (oM ??= Ne.e(2).then((() => Ne(65731))).then((ee => (gM = ee, ee)), (ee => {
            throw oM = null, ee
          })), oM)).drawBlockIconUrl(he, qe, ye, (() => Le))
        }
      },
      xq = {
        itemIcon: function(ee) {
          var Pe, Ne, qe, ye;
          if (null === iM) return Pq(), Me.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ee);
          if ((0, JM.e)(ee)) return {
            kind: "icon",
            url: null !== (Ne = null !== (qe = null === (ye = (0, CM.l)()) || void 0 === ye ? void 0 : ye.textureUrl(ee)) && void 0 !== qe ? qe : iM.ingameIconUrl(ee)) && void 0 !== Ne ? Ne : iM.notFoundUrl()
          };
          if (ee.startsWith(JM.b)) return {
            kind: "icon",
            url: lq(ee.slice(JM.b.length))
          };
          if (0 === (0, pM.h)()) return (0, vM.e)(), Me.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ee);
          const Ye = null !== (Pe = tq(ee)) && void 0 !== Pe ? Pe : ee,
            te = (0, pM.c)(Ye),
            le = void 0 === te ? void 0 : OM.itemTypeNameOf(te);
          if (void 0 !== EM(Ye)) return {
            kind: "drawnBlock"
          };
          const se = function(ee) {
            var Pe;
            return null !== (Pe = Nq(qq(ee))) && void 0 !== Pe ? Pe : iM.notFoundUrl()
          }(Ye);
          if (function(ee) {
              return null !== rM && rM.hasBlockModelIcon(ee)
            }(Ye) && !yq(Ye)) return {
            kind: "model",
            url: se,
            drawn: BM(Ye)
          };
          if ("Gun" === le) return {
            kind: "gun",
            url: se
          };
          if (void 0 !== te && "GrayscaleArmour" === OM.itemTypeOf(te) || Object.hasOwn(DM.c, Ye)) {
            var Qe;
            const Pe = null !== (Qe = (0, DM.g)(ee)) && void 0 !== Qe ? Qe : (0, DM.g)(Ye);
            if (Pe) return {
              kind: "item",
              url: se,
              tint: Pe
            }
          }
          return {
            kind: "item",
            url: se
          }
        },
        hasIcon: function(ee) {
          return void 0 !== tq(ee) || (0, JM.e)(ee) || ee.startsWith(JM.b)
        },
        isItemName: function(ee) {
          return void 0 !== tq(ee)
        }
      };

    function Rq() {
      (0, Me.installPageSources)({
        commands: {
          ...Me.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: lM.j,
          prewarmCreativeIcons: WM
        },
        queries: Qq,
        lookups: {
          ...Me.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...xq,
          SF: lM.f,
          drawCallStats: sM.f,
          iconsDrawAhead: jM
        }
      }), (0, YM.b)(), Pq(), (0, rP.isWebKit)() || (0, tM.l)(), HM || (HM = !0, xe.l.subscribe("gameJoined", (() => {
        var ee;
        dM = !1, null === (ee = ZM) || void 0 === ee || ee(), ZM = null;
        for (const {
            name: Pe,
            slot: Ne
          }
          of FM.splice(0)) Ne.asked.delete(Pe)
      })), xe.l.subscribe("gamePlayable", (() => {
        dM = !0, KM()
      })), Me.gameBridge.subscribe("inventory", KM), Me.gameBridge.subscribe("itemIconsVersion", (() => {
        VM.clear(), KM()
      })))
    }
    var Lq = Ne(746),
      mq = Ne(44096);

    function hq(ee) {
      return ee.map(Math.floor).join(" ")
    }

    function uq(ee) {
      return null === ee.amount || 1 === ee.amount ? ee.name : `${ee.amount} ${ee.name}`
    }
    var Hq = Ne(43740);

    function Xq(ee) {
      var Pe, Ne, Me;
      if (!ee) return Hq.f;
      const qe = ee.playerFeet();
      if (!qe) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: ye,
        heldSlot: Ye
      } = ee.inventory();
      return function(ee) {
        const Pe = [];
        null !== ee.game && Pe.push(`Game: ${ee.game}.`);
        const Ne = null === ee.health ? "" : `, health ${Math.round(ee.health)}${null===ee.maxHealth?"":` of ${Math.round(ee.maxHealth)}`}`;
        Pe.push(`The player (the creator) stands at ${hq(ee.position)}${Ne}, ${ee.creative?"in":"not in"} creative mode.`);
        const Me = ee.slots[ee.heldSlot];
        Pe.push(Me ? `Holding (slot ${ee.heldSlot}): ${uq(Me)}.` : `Holding nothing (slot ${ee.heldSlot} is empty).`);
        const qe = ee.slots.flatMap(((ee, Pe) => ee ? [`slot ${Pe}: ${uq(ee)}`] : []));
        Pe.push(qe.length > 0 ? `Inventory: ${qe.join(", ")}.` : "Inventory: empty.");
        const ye = Pe => Math.hypot(Pe.position[0] - ee.position[0], Pe.position[1] - ee.position[1], Pe.position[2] - ee.position[2]),
          Ye = [...ee.nearby].sort(((ee, Pe) => ye(ee) - ye(Pe)));
        if (0 === Ye.length) Pe.push("No other players or mobs are near enough to see.");
        else {
          Pe.push("Near them, nearest first:");
          for (const ee of Ye.slice(0, 20)) {
            const Ne = "player" === ee.kind ? `player "${ee.name||"?"}"` : ee.name && ee.name !== ee.kind ? `${ee.kind} "${ee.name}"` : ee.kind,
              Me = Math.round(ye(ee));
            Pe.push(`- ${Ne} at ${hq(ee.position)}, ${Me} block${1===Me?"":"s"} away`)
          }
          Ye.length > 20 && Pe.push(`- and ${Ye.length-20} more further away`)
        }
        return ee.droppedItems > 0 && Pe.push(`${ee.droppedItems} dropped item${1===ee.droppedItems?" is":"s are"} on the ground nearby.`), Pe.join("\n")
      }({
        game: null !== (Pe = (0, iP.e)().gameNameWithVariation) && void 0 !== Pe ? Pe : null,
        position: qe,
        health: null !== (Ne = se.b.get("_health")) && void 0 !== Ne ? Ne : null,
        maxHealth: null !== (Me = se.b.get("_totalMaxHealth")) && void 0 !== Me ? Me : null,
        creative: !0 === se.b.get("creative"),
        heldSlot: Ye,
        slots: ye,
        nearby: ee.nearby(),
        droppedItems: ee.droppedItems()
      })
    }

    function dq(ee) {
      if (null === ee || void 0 === ee || !ee.isCoreRunning) return null;
      const {
        api: Pe,
        chunks: Ne,
        items: Me,
        tables: qe
      } = ee;
      return {
        playerFeet() {
          const ee = Pe.oV(Pe.localId);
          return null !== ee && void 0 !== ee && ee.every(Number.isFinite) ? ee : null
        },
        chunkBlocks: ee => Ne.isLoaded(ee[0], ee[1], ee[2]) ? (ee, Pe, Me) => Ne.xt(ee, Pe, Me) : null,
        blockName: ee => qe.nameOfId(ee),
        inventory: () => ({
          slots: Me.playerItems().map((ee => ee ? {
            name: ee.name,
            amount: ee.amount
          } : null)),
          heldSlot: Me.selectedSlot
        }),
        nearby() {
          const Ne = [];
          for (let qe = 0; qe < Pe.idStr.length; qe++) {
            var Me;
            const ye = Pe.idStr[qe],
              Ye = Pe.serverIds[qe],
              te = Pe.kinds[qe];
            if (null === ye || Pe.isLocal(Ye) || te >>> ve.c !== ve.t.Lifeform) continue;
            const le = Pe.oV(Ye),
              se = Lq.f[te & ve.e];
            le && void 0 !== se && Ne.push({
              kind: "Player" === se ? "player" : se,
              name: null !== (Me = ee.clientApi.getEntityName(ye)) && void 0 !== Me ? Me : null,
              position: le
            })
          }
          return Ne
        },
        droppedItems() {
          let ee = 0;
          for (let Ne = 0; Ne < Pe.idStr.length; Ne++) null !== Pe.idStr[Ne] && Pe.kinds[Ne] >>> ve.c === ve.t.Item && ee++;
          return ee
        }
      }
    }
    const Vq = {
        worldCodeAiChunk: ee => Promise.resolve(function(ee, Pe) {
          if (!ee) return Hq.e;
          const Ne = ee.playerFeet();
          if (!Ne) return "The player isn't in the world yet, so no blocks can be seen.";
          const Me = Je.d.ix,
            qe = (0, mq.g)(null !== Pe && void 0 !== Pe ? Pe : Ne, Me),
            ye = ee.chunkBlocks(qe);
          return ye ? (0, mq.c)(qe, Me, ((Pe, Ne, Me) => {
            const qe = ye(Pe, Ne, Me);
            return 0 === qe ? null : ee.blockName(qe).split("|")[0]
          }), Ne) : `The chunk from ${qe.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Ne.map(Math.floor).join(" ")}.`
        }(dq((0, Ye.i)()), ee)),
        worldCodeAiGameState: () => Promise.resolve(Xq(dq((0, Ye.i)())))
      },
      Fq = function(ee) {
        const Pe = pN(),
          Me = pN(),
          qe = new Set,
          ye = new Set,
          Ye = () => {
            var Pe, Ne;
            return null !== (Pe = null === (Ne = ee.runtime()) || void 0 === Ne ? void 0 : Ne.currentViewer) && void 0 !== Pe ? Pe : null
          };
        let te = null,
          le = null;
        const se = (ee, Pe) => ({
            current: ee,
            watch(Ne) {
              let Me = ee();
              return Pe.add((() => {
                const Pe = ee();
                Pe !== Me && (Me = Pe, Ne(Pe))
              }))
            }
          }),
          Qe = ee => ({
            watch: Pe => (ee.add(Pe), () => {
              ee.delete(Pe)
            })
          }),
          Le = ee => {
            const Pe = Ye(),
              Ne = null === Pe || void 0 === Pe ? void 0 : Pe.view;
            Pe && Ne && Pe.seek(Math.max(0, Math.min(Ne.totalTicks - 1, Ne.tR + ee * Se.Dd)))
          },
          me = {
            replay: se((() => {
              var ee;
              const Pe = Ye(),
                Ne = null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.view) && void 0 !== ee ? ee : null;
              return null === Pe || null === Ne || Ne.state === Se.qd.None ? (te = null, null) : (te = (0, Re.l)(te, {
                id: Pe.id,
                tR: Ne.tR,
                totalTicks: Ne.totalTicks,
                zR: Se.Dd,
                playing: Ne.state === Se.qd.Playing,
                speed: Ne.speed,
                cameraMode: Ne.cameraMode,
                freecam: "freecam" === Ne.cameraMode
              }), te)
            }), Pe),
            replayEdits: se((() => {
              var ee;
              const Pe = Ye(),
                Ne = null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.view) && void 0 !== ee ? ee : null;
              return null === Pe || null === Ne || Ne.state === Se.qd.None ? (le = null, null) : (le = (0, Re.l)(le, {
                cameraKeyframes: [...Pe.keyframes],
                playbackMark: Ne.mark,
                fileName: Pe.fileName,
                unsavedChanges: Pe.unsavedChanges,
                suggestSaveAs: Pe.suggestSaveAs
              }), le)
            }), Pe),
            replayRecorder: se((() => {
              var Pe, Ne;
              return null !== (Pe = null === (Ne = ee.runtime()) || void 0 === Ne ? void 0 : Ne.recorder.current) && void 0 !== Pe ? Pe : DN.d.states.replayRecorder.current()
            }), Me),
            replayVideoExporting: {
              current: WN.e,
              watch: ee => (0, xe.m)("replayViewer|videoExportChanged", (() => {
                ee((0, WN.e)())
              }))
            }
          },
          he = {
            replayUiActionRequested: Qe(ye),
            replayViewerRequested: Qe(qe)
          },
          ue = ee => {
            for (const Pe of qe) Pe(ee)
          },
          He = () => {
            var Me;
            !0 === (null === (Me = Ye()) || void 0 === Me ? void 0 : Me.isOpen) && Promise.all([Ne.e(139), Ne.e(96)]).then((() => Ne(65714))).then((Ne => {
              let {
                startWasmReplayVideoExport: Me
              } = Ne;
              return Me({
                viewer: Ye,
                canvas: () => {
                  var Pe, Ne;
                  return null !== (Pe = null === (Ne = ee.canvas) || void 0 === Ne ? void 0 : Ne.call(ee)) && void 0 !== Pe ? Pe : null
                },
                watchViewer: Pe.add,
                requestViewer: ue
              })
            }), (ee => {
              console.error("Couldn't load the video export", ee), mN.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ee => {
              console.error("The video export failed", ee)
            }))
          },
          Xe = {
            replayAction(ee) {
              if ((0, WN.e)()) return;
              const Pe = Ye();
              switch (ee) {
                case "replaySkipBack":
                  Le(-1);
                  break;
                case "replaySkipForward":
                  Le(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Pe && void 0 !== Pe && Pe.view && Pe.setSpeed((0, zN.j)(Pe.view.speed, "replaySpeedUp" === ee ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Pe || void 0 === Pe || Pe.addKeyframe()
              }
            },
            setReplayPlaying(ee) {
              var Pe, Ne;
              (0, WN.e)() || (ee ? null === (Pe = Ye()) || void 0 === Pe || Pe.play() : null === (Ne = Ye()) || void 0 === Ne || Ne.pause())
            },
            seekReplay(ee) {
              var Pe;
              let {
                tR: Ne,
                ignorePlaybackMark: Me
              } = ee;
              null === (Pe = Ye()) || void 0 === Pe || Pe.seek(Ne, null !== Me && void 0 !== Me && Me)
            },
            setReplayCameraMode(ee) {
              var Pe;
              null === (Pe = Ye()) || void 0 === Pe || Pe.setCameraMode(ee)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ee) {
              var Pe;
              null === (Pe = Ye()) || void 0 === Pe || Pe.setKeyframe(ee)
            },
            moveReplayCameraKeyframe(ee) {
              var Pe;
              let {
                from: Ne,
                to: Me
              } = ee;
              null === (Pe = Ye()) || void 0 === Pe || Pe.moveKeyframe(Ne, Me)
            },
            deleteReplayCameraKeyframes(ee) {
              var Pe;
              let {
                start: Ne,
                end: Me
              } = ee;
              null === (Pe = Ye()) || void 0 === Pe || Pe.deleteKeyframes(Ne, Me)
            },
            setReplayPlaybackMark(ee) {
              var Pe;
              null === (Pe = Ye()) || void 0 === Pe || Pe.setMark(ee)
            },
            cropReplay(ee) {
              var Pe, Ne;
              let {
                start: Me,
                end: qe
              } = ee;
              return !(0, WN.e)() && (null !== (Pe = null === (Ne = Ye()) || void 0 === Ne ? void 0 : Ne.crop(Me, qe)) && void 0 !== Pe && Pe)
            },
            holdReplayForShaderPackFailure(ee) {
              const Pe = Ye();
              Pe && (Pe.holdForShaderPackFailure(), function(ee) {
                Promise.resolve().then((() => Ne(5762))).then((Pe => {
                  let {
                    shaderPackPage: Ne
                  } = Pe;
                  Ne.block(ee)
                })).catch((ee => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ee)
                }))
              }(ee))
            },
            exportReplayVideo() {
              He()
            },
            toggleRecording() {
              var Pe;
              null === (Pe = ee.runtime()) || void 0 === Pe || Pe.recorder.toggleRecording()
            },
            saveClip() {
              var Pe;
              null === (Pe = ee.runtime()) || void 0 === Pe || Pe.recorder.saveClip()
            },
            setRecorderPrefs(Pe) {
              var Ne;
              let {
                clipping: Me,
                clipSeconds: qe
              } = Pe;
              null === (Ne = ee.runtime()) || void 0 === Ne || Ne.recorder.setPrefs(Me, qe)
            },
            setReplayViewerOpen(Pe) {
              var Ne;
              (0, WP.d)(Pe) && (null === (Ne = ee.runtime()) || void 0 === Ne || Ne.recorder.viewerShown(Pe))
            },
            recordFlyingMiddleText(Pe) {
              var Ne;
              let {
                content: Me,
                hP: qe,
                angle: ye,
                uP: Ye
              } = Pe;
              null === (Ne = ee.runtime()) || void 0 === Ne || Ne.recorder.recordFlyingText(JSON.stringify(Me), qe, ye, Ye)
            },
            dragReplayCamera(Pe) {
              var Ne;
              let {
                dx: Me,
                dy: qe
              } = Pe;
              null === (Ne = ee.freecam()) || void 0 === Ne || Ne.drag(Me, qe)
            },
            moveReplayFreecam(Pe) {
              var Ne;
              null === (Ne = ee.freecam()) || void 0 === Ne || Ne.move(Pe)
            },
            holdReplayFreecamVertical(Pe) {
              var Ne;
              let {
                action: Me,
                held: qe
              } = Pe;
              null === (Ne = ee.freecam()) || void 0 === Ne || Ne.holdVertical(Me, qe)
            }
          },
          de = ee => {
            var Pe;
            const Ne = Ye(),
              Me = null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.view) && void 0 !== Pe ? Pe : null;
            JN.has(ee) ? (ee => {
              for (const Pe of ye) Pe(ee)
            })(ee) : vN.has(ee) ? Xe.replayAction(ee) : "replayPlayPause" === ee ? Ne && Me && Me.state !== Se.qd.None && Xe.setReplayPlaying(Me.state !== Se.qd.Playing) : "replayChangeCameraMode" === ee ? null === Ne || void 0 === Ne || Ne.cycleCameraMode() : "replayExit" === ee ? !0 === (null === Ne || void 0 === Ne ? void 0 : Ne.inPlayback) && (0, iP.m)((0, kN.e)()) : "replayExportVideo" === ee && He()
          };
        let Ve = !1;
        return {
          states: me,
          events: he,
          commands: Xe,
          lookups: {
            replayCamera() {
              var Pe, Ne, Me;
              return !0 !== (null === (Pe = Ye()) || void 0 === Pe ? void 0 : Pe.isOpen) ? null : null !== (Ne = null === (Me = ee.cameraView) || void 0 === Me ? void 0 : Me.call(ee)) && void 0 !== Ne ? Ne : null
            },
            leaveGameReloadsPage() {
              var ee;
              return !0 === (null === (ee = Ye()) || void 0 === ee ? void 0 : ee.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ee;
              const Ne = !0 === (null === (ee = Ye()) || void 0 === ee ? void 0 : ee.inPlayback);
              Ne !== Ve && (Ve = Ne, xe.l.Dx("connectedGameChanged")), Pe.fire()
            },
            recorderChanged: Me.fire,
            keyDown: ee => {
              var Pe;
              switch (ee) {
                case "recordGame":
                  return void Xe.toggleRecording();
                case "recordClip":
                  return void((0, WP.c)() || Xe.saveClip())
              }(0, WN.e)() || ("replayViewerOpen" !== ee ? ee.startsWith("replay") && ((0, WP.c)() || !0 === (null === (Pe = Ye()) || void 0 === Pe ? void 0 : Pe.inPlayback)) && de(ee) : ue("toggle"))
            }
          }
        }
      }({
        runtime: qe.p,
        cameraView: () => {
          var ee;
          const Pe = null === (ee = (0, Ye.i)()) || void 0 === ee ? void 0 : ee.renderFrame;
          if (!Pe) return null;
          const [Ne, Me, qe] = Pe.cameraPosition, [ye, te, le] = Pe.cameraDirection;
          return {
            position: [Ne, Me, qe],
            direction: [ye, te, le]
          }
        },
        canvas: () => {
          var ee, Pe, Ne;
          return null !== (ee = null === (Pe = (Ne = (0, ye.E)()).canvas) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : null
        },
        freecam: qe.o
      }),
      Sq = {
        states: {
          ...dP,
          ...jP.j,
          ...Fq.states,
          ...UN,
          ...be
        },
        events: {
          ...VP,
          ...We,
          ...jP.g,
          ...Ee.b,
          ...bN.g,
          ...Fq.events,
          ...wN,
          ...we.i
        },
        commands: {
          ...Ue,
          ...SP,
          ...De,
          ...jP.d,
          ...XN,
          ...aN,
          ...we.g,
          ...aP,
          ...Fq.commands,
          ...fN,
          ...eP,
          ...yM,
          ...KP
        },
        queries: {
          ...jP.h,
          ...Vq
        },
        lookups: {
          ...ZP,
          ...fe,
          ...bN.k,
          ...Fq.lookups,
          ...ne,
          ...KN,
          ...qM,
          ...PP
        }
      };

    function Zq() {
      (0, te.g)(ze.q), (0, qe.q)(Fq.feed), (0, Ee.c)(), VN(), IN || (IN = !0, (0, ze.o)(Ge.s, (ee => {
        const Pe = (0, Be.g)(Ge.s, ee);
        (0, Be.e)(Pe) && xe.l.Dx("showShopFromServer", {
          toggle: Pe.Kq,
          zq: Pe.zq
        }, !0)
      })), (0, ze.o)(Fe.sc.OverShopInfo, (ee => {
        const Pe = (0, Be.h)(ee);
        (0, Be.e)(Pe) && xe.l.Dx("overShopInfo", Pe.info, !0)
      })), (0, ze.o)(Fe.sc.ShowShopTutorial, (() => {
        xe.l.Dx("showShopTutorial", null, !0)
      }))), GN || (GN = !0, (0, ze.h)((() => {
        var ee;
        (0, EN.resetLeaveEvents)(), null === (ee = rN) || void 0 === ee || ee(), rN = (0, ze.e)() ? (0, oN.onVisitSessionGameServerConnected)(ze.e) : null, (0, ze.e)() || xe.l.pH()
      })), (0, ze.o)(Fe.sc.SetCookie, (ee => {
        const Pe = (0, Be.h)(ee),
          Ne = (0, iP.e)().gameNameWithVariation;
        (0, Be.e)(Pe) && "string" === typeof Pe.key && null !== Ne && (0, TN.setCookie)(Ne, Pe.key, Pe.value)
      })), (0, ze.o)(Fe.sc.LeaveValues, (ee => {
        const Pe = (0, Be.h)(ee);
        if ((0, Be.e)(Pe) && "string" === typeof Pe.leaveEventType) {
          const {
            leaveEventType: ee,
            category: Ne,
            subCategory: Me,
            value: qe
          } = Pe;
          (0, EN.updateLeaveValue)({
            leaveEventType: ee,
            category: Ne,
            subCategory: Me,
            value: qe
          })
        }
      })), (0, ze.o)(Fe.sc.CustomAnalyticsEvent, (ee => {
        const Pe = (0, Be.h)(ee);
        if ((0, Be.e)(Pe) && "string" === typeof Pe.cat1) {
          const {
            cat1: ee,
            cat2: Ne,
            cat3: Me,
            value: qe
          } = Pe;
          (0, EN.logCustomAnalyticsEvent)({
            cat1: ee,
            cat2: Ne,
            cat3: Me,
            value: qe
          })
        }
      })), (0, ze.o)(Fe.sc.ProgressionEvent, (ee => {
        const Pe = (0, Be.h)(ee);
        if ((0, Be.e)(Pe)) {
          const {
            type: ee,
            location1: Ne,
            location2: Me,
            location3: qe,
            score: ye
          } = Pe;
          (0, EN.logProgressionEvent)({
            type: ee,
            location1: Ne,
            location2: Me,
            location3: qe,
            score: ye
          })
        }
      })), (0, ze.o)(Fe.sc.ResourceEvent, (ee => {
        const Pe = (0, Be.h)(ee);
        if ((0, Be.e)(Pe)) {
          const {
            type: ee,
            resourceType: Ne,
            amount: Me,
            category: qe,
            itemName: ye
          } = Pe;
          (0, EN.logResourceEvent)({
            type: ee,
            resourceType: Ne,
            amount: Me,
            category: qe,
            itemName: ye
          })
        }
      })), (0, ze.o)(Fe.sc.LeaderboardResponse, (ee => {
        const Pe = (0, Be.h)(ee);
        if ((0, Be.e)(Pe)) {
          const {
            category: ee,
            timeframe: Ne,
            seeTop: Me,
            data: qe
          } = Pe;
          xe.l.Dx("leaderboardResponse", {
            category: ee,
            timeframe: Ne,
            seeTop: Me,
            data: qe
          })
        }
      })), (0, ze.o)(Ge.z, (ee => {
        const Pe = (0, Be.g)(Ge.z, ee);
        "string" === typeof Pe && (0, gN.e)(ee.conn, Pe)
      })), (0, ze.o)(Ge.B, (ee => {
        const Pe = (0, Be.g)(Ge.B, ee);
        "string" === typeof Pe && console.error(`[logErrorToConsole]: ${Pe}`)
      }))), ie(), (0, bN.d)(), cP || (cP = !0, (0, ze.o)(Ge.h, (ee => {
        const Pe = (0, Be.g)(Ge.h, ee);
        void 0 !== Pe && (0, OP.o)(Pe)
      }))), tN(), oP(), qP || (qP = !0, (0, ye.s)(yP)), Me.gameBridge.attach(Sq), Rq()
    }
  },
  41297: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => te
    });
    var Me = Ne(41301);
    let qe = null,
      ye = null;

    function Ye() {
      return qe ??= Ne.e(89).then((() => Ne(45541))).catch((ee => {
        throw qe = null, ee
      })), qe
    }

    function te() {
      return ye ??= Promise.all([Ye(), (0, Me.e)()]).then((ee => {
        let [Pe] = ee;
        return Pe
      }), (ee => {
        throw ye = null, ee
      })), ye
    }
  },
  41152: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    const Me = {
      wait: function(ee) {
        return new Promise((Pe => {
          setTimeout(Pe, ee)
        }))
      },
      stallMs: 2e4
    };
    class qe {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me;
        this.url = ee, this.options = Pe, this.timing = Ne, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Pe => (this.fetchAbort === ee && (this.fetchAbort = null), Pe)))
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
      async fetchWithRetries(ee) {
        for (let Pe = 0;; Pe++) {
          const Ne = new URL(this.url);
          if (Pe > 0 && Ne.searchParams.set("cache-bust", `${Date.now()}-${Pe}`), await this.fetchWhole(Ne, ee)) return this.scriptUrl = Ne, !0;
          if (Pe >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Pe), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Pe) {
        const Ne = new AbortController;
        let Me;
        const qe = () => {
            clearTimeout(Me), Me = setTimeout((() => {
              Ne.abort()
            }), this.timing.stallMs)
          },
          ye = () => {
            Ne.abort()
          };
        Pe.addEventListener("abort", ye, {
          once: !0
        }), qe();
        try {
          var Ye;
          const Pe = await fetch(ee, {
            signal: Ne.signal
          });
          if (!Pe.ok) return !1;
          const Me = null === (Ye = Pe.body) || void 0 === Ye ? void 0 : Ye.getReader();
          if (!Me) return !1;
          for (;;) {
            const {
              done: ee
            } = await Me.read();
            if (ee) return !0;
            qe()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Me), Pe.removeEventListener("abort", ye)
        }
      }
    }
  },
  9722: (ee, Pe, Ne) => {
    function Me(ee) {
      let Pe = ye[ee];
      const Ne = ee.split(" ");
      if (Ne.splice(Ne.length - 2, 2), Ne.length > 0) {
        const ee = Ne.join(" "),
          Me = qe[ee];
        Me && (Pe = Me)
      }
      return Pe
    }
    Ne.d(Pe, {
      c: () => ye,
      g: () => Me
    });
    const qe = {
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
      ye = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42172: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => qe,
      j: () => ye,
      m: () => te,
      q: () => le
    });
    var Me = Ne(792);
    const qe = "Plugin|LobbyPromo|Offer",
      ye = "Plugin|LobbyPromo|Open",
      Ye = "Plugin|LobbyPromo|Close",
      te = "lobbyPromoShown";

    function le(ee) {
      if (null === ee || "object" !== typeof ee) return null;
      const Pe = ee.pack;
      return (0, Me.x)(Pe) ? {
        pack: Pe
      } : null
    }
  },
  9924: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = {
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
  38934: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      e: () => qe
    });
    const Me = "bedwarsQuickBuy",
      qe = ["damage", "protection", "generator"]
  },
  7881: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me
    });
    const Me = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);