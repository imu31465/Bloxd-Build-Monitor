export const id = 61;
export const ids = [61];
export const modules = {
  43221: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      g: () => zO,
      i: () => LO
    });
    const kO = 6e3;

    function LO(OO, yO) {
      return [Math.floor(OO[0] / yO) * yO, Math.floor(OO[1] / yO) * yO, Math.floor(OO[2] / yO) * yO]
    }

    function zO(OO) {
      const yO = (null !== OO && void 0 !== OO ? OO : "").match(/-?\d+(?:\.\d+)?/g);
      return yO && yO.length >= 3 ? [Number(yO[0]), Number(yO[1]), Number(yO[2])] : null
    }

    function nO(OO, yO) {
      return OO === yO ? String(OO) : `${OO}-${yO}`
    }

    function dO(OO, yO, EO, kO) {
      const LO = [];
      let zO = new Map;
      for (let nO = OO[2]; nO < OO[2] + yO; nO++) {
        const dO = new Map;
        let BO = OO[0];
        for (; BO < OO[0] + yO;) {
          const LO = kO(BO, EO, nO);
          let HO = BO;
          for (; HO + 1 < OO[0] + yO && kO(HO + 1, EO, nO) === LO;) HO++;
          if (null !== LO) {
            const OO = `${BO} ${HO} ${LO}`,
              yO = zO.get(OO);
            yO ? (yO.z1 = nO, zO.delete(OO), dO.set(OO, yO)) : dO.set(OO, {
              x0: BO,
              x1: HO,
              z0: nO,
              z1: nO,
              name: LO
            })
          }
          BO = HO + 1
        }
        LO.push(...zO.values()), zO = dO
      }
      return LO.push(...zO.values()), LO.sort(((OO, yO) => OO.z0 - yO.z0 || OO.x0 - yO.x0)).map((OO => `x${nO(OO.x0,OO.x1)} z${nO(OO.z0,OO.z1)} ${OO.name}`))
    }

    function BO(OO, yO, EO, LO) {
      let zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kO;
      const BO = [OO[0] + yO - 1, OO[1] + yO - 1, OO[2] + yO - 1],
        HO = null !== LO && LO.every(((yO, EO) => Math.floor(yO) >= OO[EO] && Math.floor(yO) <= BO[EO])),
        QO = [`The chunk from ${OO.join(" ")} to ${BO.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== LO && QO.push(`The player's feet are at ${LO.map(Math.floor).join(" ")}, ${HO?"in this chunk":"outside this chunk"}.`);
      const hO = [];
      for (let kO = OO[1]; kO <= BO[1]; kO++) {
        const LO = dO(OO, yO, kO, EO).join("; "),
          zO = hO[hO.length - 1];
        (null === zO || void 0 === zO ? void 0 : zO.boxes) === LO ? zO.to = kO : hO.push({
          from: kO,
          to: kO,
          boxes: LO
        })
      }
      const VO = hO.filter((OO => "" !== OO.boxes));
      0 === VO.length && QO.push("It is all air.");
      let tO = QO.join("\n").length;
      for (const kO of VO) {
        const OO = `y${nO(kO.from,kO.to)}: ${kO.boxes}`;
        if (tO += OO.length + 1, tO > zO) {
          QO.push(`Cut short: the layers from y${kO.from} up aren't shown, as there are too many blocks.`);
          break
        }
        QO.push(OO)
      }
      return QO.join("\n")
    }
  },
  11572: (OO, yO, EO) => {
    function kO(OO) {
      return !(!OO.lobbyLeaderboardInfo && !OO.lobbyManage)
    }
    EO.d(yO, {
      e: () => kO
    })
  },
  11683: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(21);

    function LO() {
      return !kO.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43208: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      e: () => nO
    });
    var kO = EO(7309);
    const LO = "particle-",
      zO = new Set(kO.d);

    function nO(OO) {
      return zO.has(OO)
    }
  },
  41645: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO,
      h: () => LO
    });
    const kO = [.25, .5, 1, 2, 4, 8, 16];

    function LO(OO, yO) {
      const EO = kO;
      let LO = EO.indexOf(OO);
      return -1 === LO && (LO = EO.findIndex((yO => yO >= OO)), -1 === LO && (LO = EO.length - 1)), "up" === yO ? EO[Math.min(LO + 1, EO.length - 1)] : EO[Math.max(LO - 1, 0)]
    }

    function zO(OO) {
      return OO <= kO[0]
    }

    function nO(OO) {
      return OO >= kO[kO.length - 1]
    }
  },
  11602: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      f: () => zO,
      g: () => nO,
      k: () => BO
    });
    var kO = EO(2463);

    function LO() {
      var OO, yO;
      return null !== (OO = null === (yO = kO.e.get("_spectatorHud")) || void 0 === yO ? void 0 : yO.watchingId) && void 0 !== OO ? OO : null
    }

    function zO() {
      return null !== LO()
    }

    function nO(OO) {
      return function() {
        zO() || OO(...arguments)
      }
    }

    function dO(OO, yO) {
      if (null === OO || void 0 === OO) return !1;
      const EO = LO();
      return null === EO ? yO(OO) : `${OO}` === `${EO}`
    }

    function BO(OO) {
      let yO = LO();
      return kO.e.subscribe("_spectatorHud", (() => {
        const EO = LO();
        EO !== yO && (yO = EO, OO(EO))
      }))
    }
  },
  40638: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      e: () => nO
    });
    var kO = EO(5810);
    let LO = null,
      zO = null;

    function nO() {
      return zO ??= EO.e(293).then((() => EO(40462))).then((OO => {
        let {
          ITEM_SPRITES: yO,
          ITEM_SPRITES_WITHOUT_FILE: EO,
          ITEM_FILES_WITHOUT_SPRITE: zO
        } = OO;
        LO = function(OO, yO, EO) {
          const LO = new Set,
            zO = (0, kO.t)(yO);
          let nO = 0;
          for (const [kO, dO] of OO.entries()) kO === zO[nO] ? nO++ : LO.add(dO);
          if ("" !== EO)
            for (const dO of EO.split(kO.p)) LO.add(dO);
          return LO
        }(yO.split(kO.p), EO, zO)
      }), (OO => {
        throw zO = null, OO
      })), zO
    }

    function dO(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = LO) || void 0 === EO ? void 0 : EO.has(OO)) && void 0 !== yO && yO
    }
  },
  7249: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => KO,
      g: () => DO
    });
    var kO = EO(1594),
      LO = EO(24);
    var zO = EO(404);
    var nO = EO(692);
    var dO = EO(4041),
      BO = EO(7253),
      HO = EO(7275),
      QO = EO(7286);
    class hO {
      constructor(OO, yO, EO, kO, LO, zO) {
        this.id = OO, this.type = yO, this.parameters = EO, this.tearDownNotification = kO, this.onDonePromise = LO, this.resolveRequest = zO
      }
    }
    const VO = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class tO {
      constructor(OO, yO, EO, kO, LO, zO) {
        this.id = OO, this.type = yO, this.parameters = EO, this.resolveRequest = kO, this.onDonePromise = LO, this.tearDownNotification = zO, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const nO = DO[yO];
        if (!nO) throw console.error(`No QTE implementation registered for type: ${yO}`), new Error(`No QTE implementation registered for type: ${yO}`);
        this.implementation = new nO(EO, (OO => {
          this.isCompleted = !0, this.resolveRequest(OO)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = LO.l.subscribe("QTEMouseState", (OO => {
          let {
            isDown: yO
          } = OO;
          this.isCompleted || this.implementation.handleMouseInput(yO)
        })), this.stopInputActions = (0, HO.f)((OO => {
          this.isCompleted || !VO.has(OO.action) && !(0, HO.c)(OO) || this.implementation.handleMouseInput(OO.down)
        })), this.tickSub = LO.l.subscribe("noaTick", (OO => {
          if (this.isCompleted) return;
          const yO = OO / 1e3;
          this.implementation.handleTick(yO)
        })), this.stopShellTicks = (0, BO.C)((() => {
          this.isCompleted || this.implementation.handleTick(dO.w / 1e3)
        }))
      }
      cleanup() {
        var OO, yO;
        this.mouseSub && (LO.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (OO = this.stopInputActions) || void 0 === OO || OO.call(this), this.stopInputActions = null, null === (yO = this.stopShellTicks) || void 0 === yO || yO.call(this), this.stopShellTicks = null, this.tickSub && (LO.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const gO = new kO.e,
      wO = new Map;
    let bO = null;
    const DO = {
      progressBar: class {
        constructor(OO, yO, EO) {
          var kO, LO, zO, nO;
          this.resolveRequest = yO, this.tearDownNotification = EO, this.progress = 0, this.TE = void 0, this.uE = void 0, this.qE = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const dO = OO;
          this.TE = null !== (kO = dO.TE) && void 0 !== kO ? kO : .075, this.uE = null !== (LO = dO.uE) && void 0 !== LO ? LO : 1, this.progress = null !== (zO = dO.lE) && void 0 !== zO ? zO : 30, this.qE = null !== (nO = dO.qE) && void 0 !== nO && nO, this.parameters = dO
        }
        handleMouseInput(OO) {
          OO && !this.isCompleted && (this.clickCount++, this.progress += this.uE, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.TE, this.qE && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(OO) {
          this.isCompleted = !0, this.resolveRequest(OO)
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
        constructor(OO, yO, EO) {
          var kO;
          this.resolveRequest = yO, this.tearDownNotification = EO, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = OO, this.timeWindowMs = null !== (kO = this.parameters.IE) && void 0 !== kO ? kO : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(OO) {
          if (!OO || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(OO) {
          this.isCompleted = !0, this.resolveRequest(OO)
        }
        getState() {
          const OO = Date.now() - this.startTime,
            yO = Math.max(0, this.timeWindowMs - OO);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: yO,
              IE: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(OO, yO, EO) {
          var kO;
          this.resolveRequest = yO, this.tearDownNotification = EO, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const LO = OO;
          this.parameters = {
            ...LO,
            CE: zO.c.clamp(LO.CE, .05, 1)
          }, this.progress = null !== (kO = LO.lE) && void 0 !== kO ? kO : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(OO) {
          this.isMouseDown = OO
        }
        handleTick(OO) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(OO))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const OO = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += OO * this.parameters.PE * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const OO = zO.c.clamp(1 - .7 * this.parameters.rE, 0, 1.4);
          return Math.floor(60 * OO + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.WE : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = zO.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const OO = this.parameters.CE / 2,
            yO = OO,
            EO = 1 - OO;
          this.catchZonePosition <= yO ? (this.catchZonePosition = yO, this.catchZoneVelocity = 0) : this.catchZonePosition >= EO && (this.catchZonePosition = EO, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const OO = this.parameters.CE / 2;
          return this.moverPosition >= this.catchZonePosition - OO && this.moverPosition <= this.catchZonePosition + OO
        }
        updateProgress(OO) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.AE * OO : this.progress -= this.parameters.eE * OO, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.qE && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(OO) {
          this.isCompleted = !0, this.resolveRequest(OO)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              CE: this.parameters.CE,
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
        constructor(OO, yO, EO) {
          var kO, LO, nO, dO, BO;
          this.resolveRequest = yO, this.tearDownNotification = EO, this.startTime = void 0, this.speed = void 0, this.ME = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const HO = OO;
          this.parameters = {
            ...HO,
            speed: null !== (kO = HO.speed) && void 0 !== kO ? kO : .5,
            ME: zO.c.clamp(HO.ME, .05, 1),
            label: null !== (LO = HO.label) && void 0 !== LO ? LO : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (nO = HO.icon) && void 0 !== nO ? nO : null,
            scale: null !== (dO = HO.scale) && void 0 !== dO ? dO : 1,
            rotation: null !== (BO = HO.rotation) && void 0 !== BO ? BO : 0
          }, this.speed = this.parameters.speed, this.ME = this.parameters.ME, this.startTime = Date.now()
        }
        handleMouseInput(OO) {
          if (OO) {
            this.updateMarkerPosition();
            const OO = Math.abs(this.markerPosition - .5) <= this.ME / 2;
            this.complete(OO)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const OO = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = OO <= .5 ? 2 * OO : 2 - 2 * OO
        }
        complete(OO) {
          this.isCompleted = !0, this.resolveRequest(OO)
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
        constructor(OO, yO, EO) {
          this.resolveRequest = yO, this.tearDownNotification = EO, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = OO, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(OO) {
          if (!OO || this.isCompleted) return;
          const yO = this.getOuterCircleProgress();
          if (yO <= this.parameters.kk && yO >= -this.parameters.kk) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.yk) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, nO.C)(this.parameters.Lk) && this.misses > this.parameters.Lk ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.kk && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Ek
        }
        complete(OO) {
          this.isCompleted = !0, this.resolveRequest(OO)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              yk: this.parameters.yk,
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

    function UO() {
      (0, QO.f)(dO.z.Qte, bO ? dO.z.Qte : 0), bO ? LO.l.Bh("qteStateUpdated", bO.getState()) : LO.l.Bh("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class RO {
      constructor(OO, yO) {
        this.resultPromise = OO, this.tearDownQTE = yO
      }
      static create(OO, yO, EO) {
        const kO = Promise.race([OO, yO]);
        return new RO(kO, EO)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class KO {
      static queueQTE(OO, yO, EO) {
        let kO, LO;
        const zO = new Promise((OO => {
            kO = OO
          })),
          nO = new Promise((OO => {
            LO = () => {
              OO("qteTornDown")
            }
          })),
          dO = Promise.race([zO, nO]).then((() => {})),
          BO = new hO(OO, yO, EO, LO, dO, kO);
        return wO.set(OO, BO), gO.enqueue(BO), bO || this.processNextQTE(), RO.create(zO, nO, LO)
      }
      static async processNextQTE() {
        if (bO || gO.isEmpty()) return void(gO.isEmpty() && bO && (bO = null, UO()));
        const OO = await gO.dequeue();
        if (!wO.has(OO.id)) return void await this.processNextQTE();
        wO.delete(OO.id);
        const yO = new tO(OO.id, OO.type, OO.parameters, OO.resolveRequest, OO.onDonePromise, OO.tearDownNotification);
        bO = yO, UO();
        try {
          await yO.waitUntilDone()
        } catch (EO) {
          console.error("Error while waiting for QTE to resolve:", EO.stack)
        }
        bO === yO && (bO.cleanup(), bO = null, UO()), await this.processNextQTE()
      }
      static cancelQTE(OO) {
        if (bO && bO.id === OO) return bO.tearDown(), bO = null, UO(), void this.processNextQTE();
        const yO = wO.get(OO);
        yO && (wO.delete(OO), yO.tearDownNotification())
      }
      static getCurrentState() {
        return bO ? bO.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        bO && (bO.tearDown(), bO = null), wO.forEach(((OO, yO) => {
          this.cancelQTE(yO)
        })), gO.emptyQueue(), wO.clear(), UO()
      }
    }
  },
  37650: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => gO,
      d: () => tO,
      g: () => QO,
      i: () => hO,
      k: () => BO,
      o: () => HO,
      r: () => dO
    });
    var kO = EO(1527),
      LO = EO(24);
    const zO = {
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

    function nO() {
      return (0, kO.n)("frame")
    }

    function dO(OO, yO) {
      if (!nO()) return yO();
      const EO = performance.now();
      try {
        return yO()
      } finally {
        const yO = performance.now() - EO;
        zO[OO] += yO, zO.maxMs = Math.max(zO.maxMs, yO)
      }
    }

    function BO(OO) {
      nO() && (OO ? zO.modelPageDraws++ : zO.pageDraws++)
    }

    function HO() {
      nO() && zO.workerDraws++
    }

    function QO() {
      nO() && zO.workerAskedMs < 0 && (zO.workerAskedMs = performance.now())
    }

    function hO() {
      nO() && zO.workerStartedMs < 0 && (zO.workerStartedMs = performance.now())
    }
    let VO = null;

    function tO() {
      return VO
    }

    function gO() {
      return {
        ...zO
      }
    }
    LO.l.subscribe("gameJoined", (() => {
      nO() && (zO.maxMs = 0, VO = {
        atJoin: gO(),
        joinedMs: performance.now()
      })
    }))
  },
  43203: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => pO,
      g: () => mO,
      i: () => FO,
      l: () => KO,
      n: () => fO
    });
    var kO = EO(860),
      LO = EO(92);
    const zO = new(EO(40500).b)(new URL(EO.p + EO.u(3), EO.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var nO = EO(1056),
      dO = EO(2789),
      BO = EO(37650);
    const HO = 1e4,
      QO = 3e4;
    let hO = null,
      VO = null,
      tO = null,
      gO = !1,
      wO = 0;
    const bO = new Map;
    let DO = null;
    const UO = new Map,
      RO = new Map;

    function KO(OO) {
      const yO = new Promise(((yO, EO) => {
        const kO = new Image;
        kO.crossOrigin = "anonymous", kO.fetchPriority = "high", kO.onload = () => {
          yO(kO)
        }, kO.onerror = () => {
          EO(new Error(`A block icon's texture did not load: ${OO.slice(0,100)}`))
        }, kO.src = OO
      }));
      return (0, dO.e)(yO)
    }

    function cO(OO) {
      var yO, EO;
      gO || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${OO}`), gO = !0, null === (yO = hO) || void 0 === yO || yO.terminate(), hO = null, VO = null, UO.clear(), RO.clear();
      for (const kO of bO.values()) kO(null);
      bO.clear(), null === (EO = DO) || void 0 === EO || EO()
    }

    function FO() {
      return null !== VO
    }

    function fO() {
      return (0, BO.g)(), tO ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === kO.c.ios_icon_worker_v1 && (0, LO.isWebKit)()) return;
        try {
          hO = await async function() {
            return await zO.ready(), zO.start()
          }()
        } catch (dO) {
          return void cO(`did not start (${String(dO)})`)
        }
        let OO = () => {};
        const yO = new Promise((yO => {
          OO = yO
        }));
        hO.onmessage = yO => {
          let {
            data: EO
          } = yO;
          if ("started" === EO.type) VO = hO, (0, BO.i)(), OO();
          else if ("failed" === EO.type) cO(`failed a draw (${EO.message})`);
          else {
            var kO;
            const OO = bO.get(EO.id);
            OO && ((0, BO.o)(), OO(EO.url), bO.delete(EO.id)), null === (kO = DO) || void 0 === kO || kO()
          }
        }, hO.onerror = yO => {
          yO.preventDefault(), cO(`stopped (${yO.message||"its script did not load or run"})`), OO()
        };
        const EO = `did not start in ${QO/1e3} s`;
        await (0, nO.l)(yO, QO, EO).catch((() => {
          cO(EO)
        }))
      }(), tO
    }

    function GO() {
      if (null !== DO || 0 === bO.size) return;
      const OO = new Promise((OO => {
          DO = OO
        })),
        yO = `did not answer in ${HO/1e3} s`;
      (0, nO.l)(OO, HO, yO).then((() => {
        DO = null, GO()
      }), (() => {
        DO = null, cO(yO)
      }))
    }

    function ZO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      OO.postMessage(yO, EO)
    }

    function vO(OO, yO, EO, kO) {
      let LO = yO.get(EO);
      return void 0 === LO && (LO = kO().then((async yO => {
        let {
          image: EO,
          request: kO
        } = yO;
        try {
          const yO = await createImageBitmap(EO);
          ZO(OO, kO(yO), [yO])
        } catch (LO) {
          cO(`could not take an image (${String(LO)})`)
        }
      })), LO.catch((() => {
        yO.get(EO) === LO && yO.delete(EO)
      })), yO.set(EO, LO)), LO
    }
    async function JO(OO, yO) {
      fO();
      const EO = VO;
      if (null === EO) return null;
      if (await OO(EO), VO !== EO) return null;
      const kO = ++wO;
      return new Promise((OO => {
        bO.set(kO, OO), ZO(EO, yO(kO)), GO()
      }))
    }

    function pO(OO, yO, EO) {
      return JO((yO => Promise.all([OO.top, OO.left, OO.right].map((OO => function(OO, yO) {
        return vO(OO, UO, yO, (async () => ({
          image: await KO(yO),
          request: OO => ({
            type: "texture",
            url: yO,
            bitmap: OO
          })
        })))
      }(yO, OO))))), (kO => ({
        type: "draw",
        id: kO,
        ...OO,
        size: yO,
        outlineWidth: EO
      })))
    }

    function mO(OO, yO, EO, kO) {
      return JO((EO => function(OO, yO, EO) {
        return vO(OO, RO, yO, (async () => {
          const {
            texture: OO,
            ...kO
          } = await EO();
          return {
            image: await KO(OO),
            request: OO => ({
              type: "model",
              name: yO,
              bitmap: OO,
              geometry: kO
            })
          }
        }))
      }(EO, OO, yO)), (yO => ({
        type: "drawModel",
        id: yO,
        name: OO,
        size: EO,
        outlineWidth: kO
      })))
    }
  },
  43183: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO,
      c: () => LO
    });
    const kO = 100;
    class LO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = OO
      }
      read(OO, yO, EO) {
        const kO = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          LO = Math.max(0, this.shown - Math.max(0, OO - kO) / 1500);
        if (yO) {
          OO - this.lastBreakingAt > 200 && (this.breakingSince = OO), this.lastBreakingAt = OO;
          const yO = Math.min(1, Math.max(0, EO));
          this.shown = OO - this.breakingSince < this.settleMs ? Math.min(LO, yO) : yO
        } else this.shown = LO;
        return this.lastReadAt = OO, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11590: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    var kO = EO(1402);

    function LO(OO, yO) {
      var EO, LO;
      try {
        const EO = (0, kO.c)();
        if ("function" === typeof EO) {
          const kO = new EO(OO, yO);
          if (kO.type === OO) return kO
        }
      } catch {}
      const zO = document.createEvent("Event");
      return zO.initEvent(OO, null !== (EO = null === yO || void 0 === yO ? void 0 : yO.bubbles) && void 0 !== EO && EO, null !== (LO = null === yO || void 0 === yO ? void 0 : yO.cancelable) && void 0 !== LO && LO), zO
    }
  },
  43167: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      attachPlayGameSources: () => FL,
      playGameSources: () => cL
    });
    var kO = EO(2436),
      LO = EO(41804),
      zO = EO(7253),
      nO = EO(40807),
      dO = EO(43130),
      BO = EO(4087),
      HO = EO(2463);

    function QO(OO) {
      return (0, BO.f)(HO.e.get("_spectatorHud"), OO, HO.e.get(OO))
    }
    var hO = EO(24),
      VO = EO(2477);
    const tO = (0, VO.o)((function() {
        var OO, yO, EO, kO;
        return {
          health: null !== (OO = QO("_health")) && void 0 !== OO ? OO : null,
          maxHealth: null !== (yO = QO("_totalMaxHealth")) && void 0 !== yO ? yO : null,
          shield: null !== (EO = QO("_shield")) && void 0 !== EO ? EO : null,
          maxShield: null !== (kO = QO("maxShield")) && void 0 !== kO ? kO : null
        }
      }), [], (0, VO.k)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      gO = [{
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

    function wO(OO, yO) {
      return gO[(OO ? 2 : 0) + (yO ? 1 : 0)]
    }
    const bO = (0, VO.o)((function() {
      var OO;
      return null !== (OO = QO("_aura")) && void 0 !== OO ? OO : null
    }), [], (0, VO.k)("_aura", "_spectatorHud"));
    const DO = (0, VO.d)("chatRemoved");
    class UO {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const EO = this.shown;
        return OO !== this.needed && (this.needed = OO, this.neededSince = yO, null === OO && (this.shown = null)), this.shown !== this.needed && yO - this.neededSince > 200 && (this.shown = this.needed), this.shown !== EO
      }
    }

    function RO(OO) {
      return [{
        translationKey: `touchKeys:${OO}`
      }]
    }
    const KO = {
      open: RO("open"),
      close: RO("close"),
      milk: RO("milk"),
      shear: RO("shear"),
      tame: RO("tame"),
      feed: RO("feed"),
      ride: RO("ride")
    };
    var cO = EO(7271),
      FO = EO(7266),
      fO = EO(42833),
      GO = EO(42862),
      ZO = EO(43171),
      vO = EO(42847);
    (0, vO.j)(cO.vc.Chat, (OO => {
      if (OO.payloadKind !== FO.sc.Msgpack) return;
      const yO = function(OO) {
        if (null === OO || "object" !== typeof OO || !("content" in OO)) return null;
        const {
          chatMsgId: yO,
          worldCodeLineId: EO,
          content: kO,
          chatterEId: LO,
          chatterObjectsToReplay: zO
        } = OO;
        return {
          serverChatMsgId: null !== yO && void 0 !== yO ? yO : void 0,
          worldCodeLineId: null !== EO && void 0 !== EO ? EO : void 0,
          content: kO,
          chatterEId: void 0 === LO || null === LO ? void 0 : String(LO),
          chatterObjectsToReplay: zO
        }
      }((0, fO.b)(OO.payload));
      null !== yO && hO.l.Bh("chat", yO, !0)
    })), (0, vO.j)(cO.vc.ChatRemoved, (OO => {
      if (OO.payloadKind === FO.sc.Msgpack) {
        const {
          chatMsgId: yO
        } = (0, fO.b)(OO.payload);
        hO.l.Bh("chatRemoved", yO, !0)
      }
    }));
    const JO = {
      chatReceived: (pO = function(OO) {
        var yO, EO, kO;
        return {
          id: OO,
          name: null !== (yO = ZO.f.getName(OO)) && void 0 !== yO ? yO : null,
          local: (0, GO.d)() === OO,
          profileEffect: null !== (EO = null === (kO = (0, ZO.g)(OO)) || void 0 === kO ? void 0 : kO.profileEffect) && void 0 !== EO ? EO : null
        }
      }, (0, VO.d)("chat", (OO => {
        let {
          serverChatMsgId: yO,
          worldCodeLineId: EO,
          content: kO,
          chatterEId: LO,
          chatterObjectsToReplay: zO
        } = OO;
        return {
          serverChatMsgId: null !== yO && void 0 !== yO ? yO : null,
          worldCodeLineId: null !== EO && void 0 !== EO ? EO : null,
          content: kO,
          author: LO ? pO(LO) : null,
          hiddenFromReplay: !0 === zO
        }
      }))),
      chatRemoved: DO
    };
    var pO;
    const mO = {
      sendChatMessage(OO) {
        var yO, EO;
        let {
          Rd: kO,
          channelName: LO
        } = OO;
        return null !== (yO = null === (EO = (0, nO.i)()) || void 0 === EO ? void 0 : EO.clientApi.sendChat(kO, LO)) && void 0 !== yO && yO
      }
    };
    var jO = EO(809),
      sO = EO(42791),
      oO = EO(2382);
    const iO = [0, 0, 0],
      lO = {
        codeBlockClickable(OO) {
          var yO;
          const EO = (0, nO.i)();
          if (null === EO || void 0 === EO || !EO.isSessionLive) return !1;
          const kO = EO.api;
          if (0 !== (sO.r.playerFlags(kO.apiView, 0) & sO.zd.Crouching)) return !1;
          const LO = kO.queries.directorEntity(kO.localId) >= sO.nb.BYTES ? kO.memoryData(kO.scratch(), sO.nb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === LO) return !1;
          for (let zO = 0; zO < 3; zO++) iO[zO] = sO.nb.feet(LO, 0, zO);
          return iO[1] += sO.nb.eyeHeight(LO, 0),
            function(OO, yO, EO) {
              return (0, oO.k)(OO, yO) < EO
            }(iO, OO, null !== (yO = HO.e.get("blockReach")) && void 0 !== yO ? yO : jO.i.Et)
        }
      },
      TO = {
        clickCodeBlock(OO) {
          var yO;
          null === (yO = (0, nO.i)()) || void 0 === yO || yO.clickCodeBlock(OO)
        }
      };
    var uO = EO(42811),
      qO = EO(43176),
      xO = EO(699);
    const NO = ["description", "label"];
    var IO = EO(7249),
      YO = EO(42822),
      XO = EO(42804),
      aO = EO(42824);

    function CO(OO) {
      if (null === OO) return null;
      const yO = [];
      for (const EO of OO) {
        const OO = Object.keys(EO)[0];
        if ("QO" === OO) {
          const {
            str: OO,
            style: kO,
            clickableUrl: LO
          } = EO.QO, zO = Object.keys(OO)[0], nO = OO[zO];
          "string" !== zO && "styledEntityName" !== zO && "styledTranslatedText" !== zO || yO.push({
            str: nO,
            style: kO,
            clickableUrl: LO
          })
        } else yO.push(EO[OO])
      }
      return yO
    }
    const PO = {
      screenPos(OO) {
        var yO, EO;
        return null !== (yO = null === (EO = (0, nO.i)()) || void 0 === EO ? void 0 : EO.renderFrame.projectWorldPosToScreenPos(OO)) && void 0 !== yO ? yO : {
          x: 0,
          y: 0
        }
      }
    };
    let rO = !1;

    function WO() {
      rO || (rO = !0, (0, vO.j)(cO.vc.ProgressBarUpdate, (OO => {
        const yO = (0, aO.i)(OO);
        (0, aO.e)(yO) && hO.l.Bh("progressBarUpdate", yO, !0)
      })), (0, vO.j)(YO.y, (OO => {
        const yO = (0, aO.f)(YO.y, OO);
        yO && hO.l.Bh("middleScreenBarInitiate", {
          duration: yO.zy,
          ny: yO.ny,
          horizBarRemOffset: yO.By
        }, !0)
      })), (0, vO.j)(cO.vc.RemoveMiddleScreenBar, (() => {
        hO.l.Bh("middleScreenBarRemove")
      })), (0, vO.j)(YO.cb, (OO => {
        const yO = (0, aO.f)(YO.cb, OO);
        if (yO) {
          var EO;
          const OO = yO.XO ? null === (EO = (0, nO.i)()) || void 0 === EO ? void 0 : EO.renderFrame.projectDirectionToScreenPos(yO.XO) : void 0;
          hO.l.Bh("sendHitmarker", {
            YO: yO.YO,
            screenPos: OO
          }, !0)
        }
      })), (0, vO.j)(YO.hb, (OO => {
        const yO = (0, aO.f)(YO.hb, OO);
        if (yO) {
          const {
            id: OO,
            position: EO,
            style: kO,
            HO: LO,
            tO: zO
          } = yO;
          hO.l.Bh("setDirectionArrow", {
            id: OO,
            position: EO,
            style: kO,
            text: CO(LO),
            tO: zO
          }, !0)
        }
      })), (0, vO.j)(YO.d, (OO => {
        const yO = (0, aO.f)(YO.d, OO);
        yO && hO.l.Bh("clearDirectionArrow", {
          id: yO.id
        }, !0)
      })), (0, vO.j)(YO.p, (OO => {
        const yO = (0, aO.f)(YO.p, OO);
        yO && hO.l.Bh("flyingMiddleMessage", {
          content: CO(yO.mO),
          jO: yO.jO,
          sO: yO.sO
        }, !0)
      })), (0, vO.j)(cO.vc.WorldVariation, (OO => {
        const yO = (0, aO.i)(OO);
        if ("string" === typeof yO) {
          const OO = yO === xO.f ? null : {
            message: `Currently loaded as variation: ${yO}`,
            type: "Warning"
          };
          hO.l.Bh("showPermanentBottomMessage", OO, !0)
        }
      })), (0, vO.j)(YO.M, (OO => {
        const yO = (0, aO.f)(YO.M, OO);
        yO && function(OO, yO) {
          const {
            type: EO,
            params: kO
          } = function(OO) {
            const yO = OO.type;
            return {
              type: yO,
              params: OO[yO]
            }
          }(yO), LO = {
            ...kO
          };
          for (const zO of NO) LO[zO] && (LO[zO] = CO(LO[zO]));
          IO.c.queueQTE(OO, EO, LO).getResult().then((yO => {
            var EO;
            "boolean" === typeof yO && (null === (EO = (0, nO.i)()) || void 0 === EO || EO.send(XO.e.QteResponse, {
              qteId: OO,
              qteResponse: yO
            }))
          }))
        }(yO.id, yO.jE)
      })), (0, vO.j)(YO.Z, (OO => {
        const yO = (0, aO.f)(YO.Z, OO);
        "number" === typeof yO && IO.c.cancelQTE(yO)
      })), (0, vO.g)((() => {
        IO.c.reset()
      })), (0, vO.i)((() => {
        IO.c.reset()
      })), (0, vO.j)(cO.vc.EditItemCraftingRecipes, (OO => {
        const yO = (0, aO.i)(OO);
        (0, aO.e)(yO) && hO.l.Bh("craftingRecipesEdited", {
          itemName: yO.craftingRecipeItemName,
          recipesForItem: yO.recipesForItem
        })
      })), (0, vO.j)(YO.Y, (OO => {
        const yO = (0, aO.f)(YO.Y, OO);
        yO && hO.l.Bh("craftingRecipesEdited", {
          itemName: yO.tz,
          recipesForItem: []
        })
      })))
    }
    var AO = EO(21);
    const eO = [{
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

    function SO(OO) {
      return sO.r.playerFlags(OO.api.apiView, 0)
    }
    const MO = {
        freeCamera: (0, GO.c)((OO => () => {
          const yO = OO.isSessionLive && 0 !== (SO(OO) & sO.zd.FreeCamMoves),
            EO = OO.freeCameraAllowed() && null === AO.e.get("scriptedCameraFacing");
          return eO[(EO ? 2 : 0) + (yO ? 1 : 0)]
        }), eO[0], (OO => (0, zO.z)(OO)))
      },
      Oy = {
        setFreeCameraMovesFly: OO => {
          var yO;
          null === (yO = (0, nO.i)()) || void 0 === yO || yO.setFreeCameraMovesFly(OO)
        }
      },
      yy = {
        freeCameraPos: () => {
          const OO = (0, nO.i)();
          return null !== OO && void 0 !== OO && OO.isSessionLive && OO.renderFrame.hasView && 0 !== (SO(OO) & sO.zd.FreeCam) ? OO.renderFrame.cameraPosition : null
        }
      };
    var Ey = EO(2407);
    let ky = !1,
      Ly = !1;

    function zy() {
      const OO = (0, nO.i)();
      if (null === OO || void 0 === OO || !OO.isSessionLive) return void(ky = !1);
      const yO = 0 !== (sO.r.playerFlags(OO.api.apiView, 0) & sO.zd.FreeCam);
      yO !== ky && (ky = yO, function(OO) {
        var yO, EO;
        const kO = (0, Ey.n)(null !== (yO = null === (EO = Ey.w.toggleFreeCam) || void 0 === EO ? void 0 : EO[0]) && void 0 !== yO ? yO : null);
        hO.l.Bh("showBottomMessage", {
          message: `Free Camera ${OO?"Enabled":"Disabled"}${kO?` - Press ${kO} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(yO))
    }
    var ny = EO(404),
      dy = EO(41956);
    var By = EO(43183),
      Hy = EO(43191),
      Qy = EO(42855);
    const hy = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Vy = "off";

    function ty(OO) {
      var yO;
      return null === OO ? null : {
        label: null !== (yO = (0, Hy.e)(OO, "interactionPrompt")) && void 0 !== yO ? yO : null
      }
    }
    const gy = new Map([
      [sO.lc.Open, {
        label: KO.open
      }],
      [sO.lc.Close, {
        label: KO.close
      }],
      [sO.lc.Milk, {
        label: KO.milk
      }],
      [sO.lc.Shear, {
        label: KO.shear
      }],
      [sO.lc.Tame, {
        label: KO.tame
      }],
      [sO.lc.Feed, {
        label: KO.feed
      }],
      [sO.lc.Ride, {
        label: KO.ride
      }]
    ]);
    class wy {
      constructor() {
        this.target = hy, this.bn = sO.Sc, this.optionName = null, this.pickaxe = new UO
      }
      read(OO) {
        var yO;
        const EO = sO.r.targetBlockId(OO.api.apiView, 0);
        EO !== this.bn && (this.bn = EO, this.optionName = EO === sO.Sc ? null : `${OO.tables.getMetaInfo(EO).rootName}CrosshairText`);
        const kO = null === this.optionName ? null : null !== (yO = OO.tables.getClientOption(this.optionName)) && void 0 !== yO ? yO : null;
        this.pickaxe.update(function(OO, yO) {
          var EO, kO, LO;
          if (0 === (sO.r.playerFlags(OO.api.apiView, 0) & sO.zd.Breaking) || yO === sO.Sc || 0 === yO) return null;
          const {
            tables: zO
          } = OO;
          if (!0 === zO.getClientOption("creative")) return null;
          const nO = zO.nameOfId(yO),
            dO = null === (EO = OO.items.held()) || void 0 === EO ? void 0 : EO.name,
            BO = null !== (kO = zO.getItemStat(nO, "harvestLevel")) && void 0 !== kO ? kO : 0;
          return (0, ny.rc)({
            blockHarvestType: zO.getDefaultItemStat(nO, "harvestType"),
            blockHarvestLevel: zO.getDefaultItemStat(nO, "harvestLevel"),
            harvestLevel: BO,
            heldToolType: void 0 === dO ? void 0 : zO.getDefaultItemStat(dO, "harvests"),
            heldToolLevel: void 0 === dO ? void 0 : zO.getDefaultItemStat(dO, "level")
          }) && null !== (LO = dy.p[BO]) && void 0 !== LO ? LO : null
        }(OO, EO)), OO.watchPromptPick(Vy);
        const LO = "touch" === Vy ? function(OO) {
          var yO;
          const EO = OO.interactLabel;
          return EO === sO.lc.Entity ? ty(OO.promptEntity) : EO === sO.lc.TameWith ? {
            label: (kO = OO.tables.nameOfId(OO.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: kO
            }])
          } : null !== (yO = gy.get(EO)) && void 0 !== yO ? yO : null;
          var kO
        }(OO) : ty(OO.promptEntity);
        return this.target = (0, VO.p)(this.target, {
          interactPrompt: LO,
          blockText: kO,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let by = null;
    const Dy = {
        current: () => {
          var OO, yO;
          return null !== (OO = null === (yO = by) || void 0 === yO ? void 0 : yO.target) && void 0 !== OO ? OO : hy
        },
        watch: OO => {
          let yO = null;
          const EO = (0, GO.f)((EO => {
            const kO = new wy;
            yO = kO, by = kO;
            let LO = kO.read(EO);
            OO(LO);
            const nO = (0, zO.C)((() => {
              const yO = kO.read(EO);
              yO !== LO && (LO = yO, OO(yO))
            }));
            return () => {
              nO(), EO.watchPromptPick("off")
            }
          }));
          return () => {
            EO(), by === yO && (by = null)
          }
        }
      },
      Uy = new By.c(By.b);
    const Ry = {
        health: tO,
        aura: bO,
        hotbar: Qy.e.states.hotbar,
        heldItemAim: Qy.e.states.heldItemAim,
        crouching: (0, GO.c)((OO => function(OO) {
          const yO = () => 0 !== (sO.r.playerFlags(OO.apiView, 0) & sO.zd.Crouching);
          return {
            current: yO,
            watch(OO) {
              let EO = yO();
              return (0, zO.z)((() => {
                const kO = yO();
                kO !== EO && (EO = kO, OO(kO))
              }))
            }
          }
        }(OO.api).current), !1, (OO => (0, zO.z)(OO))),
        flight: (0, GO.c)((OO => () => function(OO) {
          const yO = sO.r.playerFlags(OO.apiView, 0);
          return wO(0 !== (yO & sO.zd.CanFly), 0 !== (yO & sO.zd.Flying))
        }(OO.api)), wO(!1, !1), (OO => (0, zO.z)(OO))),
        gliderBoostFuel: (0, GO.c)((OO => () => sO.r.gliderBoostFuel(OO.api.apiView, 0)), 0, (OO => (0, zO.z)(OO))),
        crosshairTarget: Dy
      },
      Ky = {
        hotbarSlotRequested: Qy.e.events.hotbarSlotRequested,
        hotbarScrolled: Qy.e.events.hotbarScrolled,
        numberKeyPressed: Qy.e.events.numberKeyPressed,
        shotDamageToShow: (cy = OO => !0 === (0, Hy.e)(OO, "showDamageAmounts"), {
          watch: OO => (0, hO.n)("shotPlayer", (yO => {
            let {
              playerId: EO,
              damage: kO,
              wasCrit: LO,
              distance: zO
            } = yO;
            cy(EO) && OO({
              damage: kO,
              wasCrit: LO,
              distance: zO
            })
          }))
        })
      };
    var cy;
    const Fy = {
        selectHotbarSlot: Qy.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: OO => {
          Vy = OO
        }
      },
      fy = {
        momentumFrac: function() {
          var OO, yO, EO;
          const kO = (0, nO.i)(),
            LO = null === kO || void 0 === kO || null === (OO = kO.items.held()) || void 0 === OO || null === (yO = OO.attributes) || void 0 === yO || null === (EO = yO.customAttributes) || void 0 === EO ? void 0 : EO.enchantments;
          if (null === kO || null === LO || void 0 === LO || !LO.Momentum) return Uy.reset(), 0;
          const zO = kO.api.apiView,
            dO = 0 !== (sO.r.playerFlags(zO, 0) & sO.zd.Breaking);
          return Uy.read(performance.now(), dO, sO.r.momentumFrac(zO, 0))
        }
      };
    var Gy = EO(42795);
    const Zy = {
      lobbyManage(OO) {
        var yO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.send(XO.e.LobbyManage, OO)
      }
    };
    var vy = EO(709),
      Jy = EO(41137),
      py = EO(11683),
      my = EO(1962),
      jy = EO(4041),
      sy = EO(7275);
    let oy = !1;

    function iy(OO) {
      oy = OO
    }

    function ly() {
      "inGame" !== AO.e.get("gameState") || (0, my.o)() || hO.l.Bh("ctrlCrouchWithoutFullscreen")
    }
    let Ty = !1;
    const uy = {
        OpenEmoteWheel: () => {
          iy(!0), Ty = !0, queueMicrotask((() => {
            Ty && (Ty = !1, hO.l.Bh("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          hO.l.Bh("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Jy.c)() || hO.l.Bh("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Jy.c)() || hO.l.Bh("XKeyPressed")
        },
        CtrlCrouch: ly,
        "primary-fire": () => {
          hO.l.Bh("mouseState", {
            Id: vy.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          hO.l.Bh("mouseState", {
            Id: vy.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          hO.l.Bh("mouseState", {
            Id: vy.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      qy = {
        OpenEmoteWheel: () => {
          iy(!1), Ty ? (Ty = !1, (0, py.d)() || hO.l.Bh("requestEmoteWheelHoldOpen")) : hO.l.Bh("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: ly,
        "primary-fire": () => {
          hO.l.Bh("mouseState", {
            Id: vy.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          hO.l.Bh("mouseState", {
            Id: vy.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          hO.l.Bh("mouseState", {
            Id: vy.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let xy = !1;

    function Ny() {
      xy || (xy = !0, (0, sy.f)((OO => {
        if ((0, LO.c)()) return;
        const yO = (0, sy.c)(OO) ? "primary-fire" : OO.action;
        var EO;
        if (OO.down) {
          if (0 === (OO.flags & jy.e.Synthetic)) {
            var kO;
            null === (kO = uy[yO]) || void 0 === kO || kO.call(uy)
          }
        } else null === (EO = qy[yO]) || void 0 === EO || EO.call(qy)
      })))
    }
    var Iy = EO(399),
      Yy = EO(1235),
      Xy = EO(92),
      ay = EO(4123),
      Cy = EO(32),
      Py = EO(42994),
      ry = EO(1611),
      Wy = EO(4067);
    let Ay = !1;
    const ey = {
      sendCodeCollab(OO) {
        var yO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.send(XO.e.CodeCollab, (0, XO.r)(OO), (0, Wy.k)(OO))
      }
    };
    var Sy = EO(11572),
      My = EO(11590);
    let OE = null,
      yE = !1,
      EE = null;

    function kE() {
      return "inGame" === AO.e.get("gameState") && !(0, Jy.c)()
    }
    const LE = {
        OpenInventory: OO => {
          (0, my.K)(OO, "inventory", (0, Gy.n)())
        },
        OpenShop: OO => {
          OE && kE() && (0, my.Q)(OO, Iy.m.SHOP, !OE.shopIsEmpty(HO.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: OO => {
          var yO, EO;
          kE() && (0, my.T)(OO, (0, Sy.e)({
            lobbyLeaderboardInfo: HO.e.get("lobbyLeaderboardInfo"),
            lobbyManage: HO.e.get("lobbyManage")
          }), null !== (yO = null === (EO = OE) || void 0 === EO ? void 0 : EO.getClientGameLeaderboardKey()) && void 0 !== yO ? yO : null)
        },
        OpenTasksAndLeaderboard: OO => {
          var yO;
          const EO = null === (yO = OE) || void 0 === yO ? void 0 : yO.getClientGameMapKey();
          EO ? (0, my.X)(OO, !0, EO) : (0, my.K)(OO, "retentionFeatures", !(!HO.e.get("_tasks") && !HO.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: ay.f,
        OpenCodeEditor: OO => {
          kE() && function(OO) {
            const yO = (0, nO.i)(),
              EO = null !== yO && void 0 !== yO && yO.isSessionLive ? yO.api : null,
              kO = EO ? EO.oR(EO.localId) : null;
            (0, my.$)(OO, null !== kO && (0, Wy.h)((0, ry.e)()), (() => {
              (0, Wy.s)(kO, "key")
            }))
          }(OO)
        },
        HideUi: () => {
          hO.l.Bh("showUi", !1)
        }
      },
      zE = {
        HideUi: () => {
          hO.l.Bh("showUi", !0)
        }
      };

    function nE() {
      yE || (yE = !0, EO.e(205).then((() => EO(64981))).then((OO => {
        OE = OO
      }), (OO => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", OO)
      })), (0, Py.r)((OO => {
        OO || !(0, Py.f)() || (0, Xy.isMobile)() || !Cy.i.getItem("disableFullscreen") || (0, my.o)() || Yy.c.openEscMenu()
      })), (0, sy.f)((OO => {
        let {
          action: yO,
          down: EO,
          press: kO
        } = OO;
        var zO, nO;
        (0, LO.c)() || (EO ? null === (zO = LE[yO]) || void 0 === zO || zO.call(LE, function(OO) {
          var yO;
          if (0 === OO || (null === (yO = EE) || void 0 === yO ? void 0 : yO.press) !== OO) {
            const yO = {
              press: OO,
              event: (0, My.c)("inputAction")
            };
            EE = yO, queueMicrotask((() => {
              EE === yO && (EE = null)
            }))
          }
          return EE.event
        }(kO)) : null === (nO = zE[yO]) || void 0 === nO || nO.call(zE))
      })))
    }

    function dE(OO) {
      let {
        taskId: yO,
        progress: EO
      } = OO;
      const kO = HO.e.get("_tasks");
      null !== kO && void 0 !== kO && kO[yO] && HO.e.apply({
        _tasks: {
          ...kO,
          [yO]: {
            ...kO[yO],
            progress: EO
          }
        }
      })
    }
    hO.l.subscribe("clientTaskProgress", (OO => {
      dE(OO)
    }));
    var BE = EO(393),
      HE = EO(109),
      QE = EO(1603),
      hE = EO(1829),
      VE = EO(41126);
    var tE = EO(1631),
      gE = EO(1409);
    const wE = new Map;

    function bE() {
      hO.l.Bh("clearUiRequests");
      for (const OO of wE.values()) OO.tearDownNotification();
      wE.clear()
    }
    const DE = {
      completeTask(OO) {
        var yO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.send(XO.e.CompleteTask, (0, XO.s)(OO))
      },
      setServerCookie(OO) {
        var yO;
        let {
          key: EO,
          value: kO
        } = OO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.send(XO.e.GeneralCookieSet, (0, XO.A)({
          Dn: EO,
          Un: kO
        }))
      },
      achievementRequest(OO) {
        var yO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.send(XO.e.AchievementRequest, (0, XO.g)(JSON.stringify(OO)))
      },
      answerUiRequest(OO) {
        var yO;
        let {
          id: EO,
          eB: kO
        } = OO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.send(XO.e.UiRequestResp, (0, XO.bb)({
          kB: EO,
          LB: kO,
          zB: 5
        }))
      },
      chooseRewardedAd(OO) {
        var yO;
        let {
          id: EO,
          eB: kO
        } = OO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.send(XO.e.UiRequestResponded, (0, XO._)({
          id: EO,
          eB: kO
        }))
      },
      requestLeaderboard(OO) {
        var yO;
        let {
          category: EO,
          timeframe: kO,
          seeTop: LO
        } = OO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.send(XO.e.LeaderboardRequest, {
          category: EO,
          timeframe: kO,
          seeTop: LO
        })
      }
    };
    let UE = !1;

    function RE() {
      UE || (UE = !0, (0, vO.j)(YO.i, (OO => {
        const yO = (0, aO.f)(YO.i, OO);
        "string" === typeof yO && Promise.resolve().then((() => EO(4962))).then((OO => {
          let {
            onCosmeticPackGranted: EO
          } = OO;
          EO(yO)
        }))
      })), (0, vO.j)(YO.fb, (OO => {
        const yO = (0, aO.f)(YO.fb, OO);
        "number" === typeof yO && hO.l.Bh("serverUpdating", Date.now() + yO, !0)
      })), (0, vO.j)(YO.J, (OO => {
        const yO = (0, aO.f)(YO.J, OO);
        if ((0, aO.e)(yO)) {
          const {
            zO: OO,
            nO: EO
          } = yO;
          ! function(OO) {
            let {
              zO: yO,
              nO: EO
            } = OO;
            const kO = null !== yO && void 0 !== yO ? yO : (0, ry.e)().gameNameWithVariation;
            (0, BE.B)(kO) && ((0, VE.n)(), (0, QE.hb)((() => {
              console.log("Received matchmaking order from game server to game", yO), (0, AO.n)("inGameReplay"), (0, hE.navigatePreserveSearch)((0, HE.b)(kO, null !== EO && void 0 !== EO ? EO : void 0))
            }), "video_start"))
          }({
            zO: "string" === typeof OO ? OO : null,
            nO: "string" === typeof EO ? EO : null
          })
        }
      })), (0, vO.j)(cO.vc.NewUiRequest, (OO => {
        const yO = (0, aO.i)(OO);
        (0, aO.e)(yO) && "number" === typeof yO.id && (0, aO.e)(yO.clientParameters) && function(OO, yO) {
          hO.l.Bh("newUiRequest", {
            id: OO,
            clientParameters: yO
          }, !0)
        }(yO.id, yO.clientParameters)
      })), (0, vO.j)(YO._, (OO => {
        const yO = (0, aO.f)(YO._, OO);
        "number" === typeof yO && function(OO) {
          hO.l.Bh("removeUiRequest", OO, !0);
          const yO = wE.get(OO);
          yO && (yO.tearDownNotification(), wE.delete(OO))
        }(yO)
      })), (0, vO.i)(bE), (0, vO.j)(cO.vc.UiRequestPopup, (OO => {
        const yO = (0, aO.i)(OO);
        if ((0, aO.e)(yO) && "number" === typeof yO.id && ("string" === typeof yO.text || (0, aO.e)(yO.text) && "string" === typeof yO.text.translationKey)) {
          const OO = yO.id;
          ! function(OO, yO, EO, LO) {
            const zO = "string" === typeof yO ? {
                translationKey: yO
              } : yO,
              nO = tE.NotificationProvider.showPromptPopup({
                title: zO.translationKey,
                textOpts: {
                  title: (0, gE.i)(zO.params, kO.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                destructive: EO,
                unlockPointerKey: "uiRequestPopup"
              });
            wE.set(OO, nO), nO.getResult().then((yO => {
              wE.delete(OO), "notificationTornDown" !== yO && LO(yO)
            }))
          }(OO, yO.text, !0 === yO.destructive, (yO => {
            DE.answerUiRequest({
              id: OO,
              eB: yO
            })
          }))
        }
      })), (0, vO.j)(cO.vc.TopRightHelper, (OO => {
        const yO = (0, aO.i)(OO);
        void 0 !== yO && hO.l.Bh("TopRightHelper", yO, !0)
      })), (0, vO.j)(cO.vc.TaskProgress, (OO => {
        const yO = (0, aO.i)(OO);
        (0, aO.e)(yO) && "string" === typeof yO.taskId && "number" === typeof yO.progress && dE({
          taskId: yO.taskId,
          progress: yO.progress
        })
      })))
    }
    const KE = jO.i.eV / 2,
      cE = [KE, -KE, -KE, -KE, KE, KE, -KE, KE],
      FE = [0, 0, 0];

    function fE(OO, yO, EO) {
      for (let kO = 0; kO < OO.length; kO += 2)
        if (OO[kO] === yO && OO[kO + 1] === EO) return !0;
      return !1
    }
    const GE = {
      blocksStandingOn: function() {
        const OO = (0, nO.i)();
        if (null === OO) return [];
        const {
          api: yO,
          chunks: EO,
          tables: kO
        } = OO;
        if (!yO.readPosition(yO.localId, FE)) return [];
        const [LO, zO, dO] = FE, BO = Math.ceil(zO) - 1, HO = [], QO = [];
        for (let nO = 0; nO < cE.length; nO += 2) {
          const OO = LO + cE[nO],
            yO = dO + cE[nO + 1];
          if (Number.isInteger(OO) || Number.isInteger(yO)) continue;
          const zO = Math.floor(OO),
            hO = Math.floor(yO);
          if (fE(QO, zO, hO)) continue;
          const VO = EO.bn(zO, BO, hO);
          kO.isSolidBlockId(VO) && (QO.push(zO, hO), HO.push(kO.nameOfId(VO)))
        }
        return HO
      },
      dropAhead: function() {
        const OO = (0, nO.i)();
        return null !== OO && 0 !== (sO.r.playerFlags(OO.api.apiView, 0) & sO.zd.DropAhead)
      }
    };
    var ZE = EO(41645),
      vE = EO(42955),
      JE = EO(38404),
      pE = EO(42867);
    const mE = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      jE = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function sE() {
      const OO = new Set;
      return {
        add: yO => (OO.add(yO), () => {
          OO.delete(yO)
        }),
        fire() {
          for (const yO of OO) yO()
        }
      }
    }
    const oE = Object.freeze([]);

    function iE(OO, yO) {
      let EO, {
        rereads: kO,
        followLocalId: LO
      } = yO;
      const nO = () => (EO = (0, VO.p)(EO, OO()), EO);
      return {
        current: nO,
        watch(OO) {
          const yO = (0, ZO.e)((yO => {
            kO(yO) && OO(nO())
          }));
          if (!LO) return yO;
          let EO = (0, GO.d)();
          const dO = (0, zO.C)((() => {
            const yO = (0, GO.d)();
            yO !== EO && (EO = yO, OO(nO()))
          }));
          return () => {
            yO(), dO()
          }
        }
      }
    }
    const lE = {
        players: iE((function() {
          const OO = ZO.f.ids(),
            yO = {};
          for (const zO of OO) {
            var EO, kO, LO;
            yO[zO] = {
              name: null !== (EO = ZO.f.getName(zO)) && void 0 !== EO ? EO : null,
              ranks: null !== (kO = ZO.f.getSetting(zO, "ranks")) && void 0 !== kO ? kO : oE,
              cosmetics: null !== (LO = (0, ZO.g)(zO)) && void 0 !== LO ? LO : null
            }
          }
          return {
            ids: OO,
            byId: yO,
            localId: (0, GO.d)()
          }
        }), {
          rereads: OO => "roster" !== OO.kind || OO.members || OO.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: iE((function() {
          const OO = {};
          for (const LO of ZO.f.ids()) {
            var yO, EO, kO;
            OO[LO] = {
              colour: null !== (yO = ZO.f.getSetting(LO, "colorInLobbyLeaderboard")) && void 0 !== yO ? yO : null,
              values: null !== (EO = ZO.f.getSetting(LO, "lobbyLeaderboardValues")) && void 0 !== EO ? EO : null,
              tags: null !== (kO = ZO.f.getSetting(LO, "lobbyLeaderboardTags")) && void 0 !== kO ? kO : null
            }
          }
          return OO
        }), {
          rereads: function(OO) {
            if ("roster" !== OO.kind) return "reset" === OO.kind;
            const {
              members: yO,
              settings: EO
            } = OO;
            return yO || EO.has("colorInLobbyLeaderboard") || EO.has("lobbyLeaderboardValues") || EO.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      TE = {
        cosmeticsUpdated: {
          watch: OO => (0, ZO.e)((yO => {
            if ("cosmetics" !== yO.kind) return;
            const EO = (0, GO.d)();
            OO(yO.updates.map((OO => {
              let {
                zk: yO,
                nk: kO,
                dk: LO
              } = OO;
              return {
                local: yO === EO,
                nk: kO,
                dk: LO
              }
            })))
          }))
        }
      };
    var uE = EO(5509),
      qE = EO(2158),
      xE = EO(1136),
      NE = EO(43049);
    let IE = !1,
      YE = null;
    var XE = EO(38120);
    const aE = {
      setShopOpen(OO) {
        var yO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.send(XO.e.ShopMenuChanged, (0, XO.S)(OO))
      },
      buyShopItem(OO) {
        var yO;
        let {
          categoryKey: EO,
          itemKey: kO,
          userInput: LO
        } = OO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.send(XO.e.ItemBought, {
          categoryKey: EO,
          itemKey: kO,
          shopVersion: HO.e.get("_shopVersion"),
          userInput: LO
        })
      },
      saveBedwarsQuickBuy(OO) {
        var yO;
        let {
          pins: EO
        } = OO;
        null === (yO = (0, nO.i)()) || void 0 === yO || yO.clientApi.sendMessageToServer(XE.c, {
          bedwarsQuickBuyPins: EO
        })
      }
    };
    let CE = !1;
    var PE = EO(7286);
    const rE = jy.z.LookFrozen | jy.z.ClicksSuppressed;

    function WE(OO, yO) {
      var EO;
      null !== (EO = (0, nO.i)()) && void 0 !== EO && EO.send(OO, yO) || console.warn(`[bloxd-wasm-client] message ${OO} not sent: no live game or the core's command ring is full`)
    }(0, vO.j)(YO.kb, (OO => {
      const yO = (0, aO.f)(YO.kb, OO);
      void 0 !== yO && hO.l.Bh("setDiscordReportKey", yO)
    }));
    const AE = {
      ignorePlayer(OO) {
        WE(XO.e.IgnoreUser, (0, XO.E)({
          zd: OO
        }))
      },
      reportPlayer(OO) {
        let {
          playerId: yO,
          chatMsgId: EO,
          contextChatMsgIds: kO,
          policy: LO,
          details: zO
        } = OO;
        WE(XO.e.UserReport, (0, XO.nb)({
          ed: yO,
          Sd: EO,
          policy: LO,
          Md: zO,
          OB: kO
        }))
      },
      reportWorldCodeChat(OO) {
        let {
          chatMsgId: yO,
          policy: EO,
          details: kO
        } = OO;
        WE(XO.e.UserReport, (0, XO.nb)({
          ed: "",
          Sd: yO,
          policy: EO,
          Md: kO,
          OB: []
        }))
      },
      requestDiscordReportKey(OO) {
        WE(XO.e.ReqDiscordReportKey, (0, XO.N)(OO))
      },
      reportLobbyOrGame(OO) {
        let {
          target: yO,
          policy: EO,
          details: kO
        } = OO;
        "customGame" === yO ? WE(XO.e.CustomGameReport, (0, XO.w)({
          policy: EO,
          Md: kO
        })) : WE(XO.e.LobbyReport, (0, XO.F)({
          policy: EO,
          Md: kO
        }))
      },
      updateMyCosmetic(OO) {
        WE(XO.e.UpdateMyCosmetic, (0, XO.jb)(OO))
      },
      holdEmoteWheel(OO) {
        !OO || oy ? (0, PE.f)(rE, OO ? rE : 0) : hO.l.Bh("requestEmoteWheelHoldRelease")
      }
    };
    var eE = EO(43194),
      SE = EO(12305);
    const ME = [0, 0, 0],
      Ok = [0, 0, 0],
      yk = [0, 0, 0],
      Ek = {
        blockAtViewPoint(OO) {
          let {
            x: yO,
            y: EO
          } = OO;
          const kO = (0, nO.i)();
          if (null === kO || void 0 === kO || !kO.renderFrame.hasView) return null;
          const {
            renderFrame: LO,
            clientApi: zO,
            api: dO
          } = kO;
          let BO = 0;
          return function(OO, yO, EO, kO, LO, zO) {
            const nO = [Math.floor(yO[0]), Math.floor(yO[1]), Math.floor(yO[2])],
              dO = [0, 0, 0],
              BO = [1 / 0, 1 / 0, 1 / 0],
              HO = [1 / 0, 1 / 0, 1 / 0];
            for (let VO = 0; VO < 3; VO++) dO[VO] = Math.sign(EO[VO]), 0 !== dO[VO] && (HO[VO] = Math.abs(1 / EO[VO]), BO[VO] = (nO[VO] + (dO[VO] > 0 ? 1 : 0) - yO[VO]) / EO[VO]);
            let QO = 0,
              hO = Math.abs(EO[0]) > Math.abs(EO[1]) ? 0 : 1;
            for (Math.abs(EO[2]) > Math.abs(EO[hO]) && (hO = 2); QO <= kO;) {
              if (OO(nO[0], nO[1], nO[2])) return LO[0] = nO[0], LO[1] = nO[1], LO[2] = nO[2], zO[0] = 0, zO[1] = 0, zO[2] = 0, zO[hO] = -dO[hO], !0;
              hO = BO[0] < BO[1] ? 0 : 1, BO[2] < BO[hO] && (hO = 2), QO = BO[hO], nO[hO] += dO[hO], BO[hO] += HO[hO]
            }
            return !1
          }(((OO, yO, EO) => (BO = zO.getBlockId(OO, yO, EO), 0 !== BO)), LO.cameraPosition, function(OO, yO, EO, kO) {
            const LO = 2 * yO - 1,
              zO = 1 - 2 * EO,
              nO = OO(0) - LO * OO(3),
              dO = OO(4) - LO * OO(7),
              BO = OO(8) - LO * OO(11),
              HO = OO(1) - zO * OO(3),
              QO = OO(5) - zO * OO(7),
              hO = OO(9) - zO * OO(11);
            kO[0] = dO * hO - BO * QO, kO[1] = BO * HO - nO * hO, kO[2] = nO * QO - dO * HO;
            const VO = kO[0] * OO(3) + kO[1] * OO(7) + kO[2] * OO(11) < 0 ? -1 : 1,
              tO = Math.hypot(kO[0], kO[1], kO[2]) * VO;
            return kO[0] /= tO, kO[1] /= tO, kO[2] /= tO, kO
          }((OO => sO.r.viewProj(dO.apiView, 0, OO)), yO, EO, ME), 128, Ok, yk) ? {
            pos: [Ok[0], Ok[1], Ok[2]],
            normal: [yk[0], yk[1], yk[2]],
            name: (0, SE.g)(BO)
          } : null
        }
      },
      kk = {
        setBlockHighlight(OO) {
          var yO;
          null === (yO = (0, nO.i)()) || void 0 === yO || yO.setBlockHighlight(OO)
        }
      };
    var Lk = EO(2445),
      zk = EO(43203),
      nk = EO(43032),
      dk = EO(43206),
      Bk = EO(2582),
      Hk = EO(834);
    const Qk = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      hk = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Qk.fallbackRem,
        asked: new Set
      },
      Vk = 2e3,
      tk = 4;
    let gk = [],
      wk = !1,
      bk = !1,
      Dk = !1;
    const Uk = new Set,
      Rk = [];
    let Kk = 0,
      ck = null;

    function Fk() {
      return wk && (0, zk.i)()
    }

    function fk() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kO.gameBridge.latest("inventory");
      if (Dk && !bk) {
        for (const EO of OO.player) {
          var yO;
          if (null !== EO) Gk(null !== (yO = EO.icon) && void 0 !== yO ? yO : EO.name, Qk)
        }
        for (const OO of [...sO.C, ...gk]) Gk(OO, hk);
        vk()
      }
    }

    function Gk(OO, yO) {
      yO.asked.has(OO) || Uk.has(OO) || ("model" === kO.gameBridge.lookup("itemIcon", OO).kind ? (yO.asked.add(OO), Rk.push({
        name: OO,
        slot: yO
      })) : Uk.add(OO))
    }

    function Zk(OO) {
      gk = OO, fk()
    }

    function vk() {
      !Dk || bk || null !== ck || 0 === Rk.length || Kk >= tk || (ck = (0, Hk.b)((() => {
        ck = null;
        const OO = Rk.shift();
        void 0 !== OO && Dk && (Kk++, async function(OO, yO) {
          var EO, LO;
          if (await (0, zk.n)(), !Dk) return void yO.asked.delete(OO);
          if (!(0, zk.i)()) return void(bk = !0);
          const zO = window.devicePixelRatio,
            nO = null !== (EO = null === (LO = document.querySelector(yO.icon)) || void 0 === LO ? void 0 : LO.getBoundingClientRect().width) && void 0 !== EO ? EO : 0,
            dO = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            BO = Math.round((nO > 0 ? nO : yO.fallbackRem * dO) * zO);
          try {
            await kO.gameBridge.query("blockIcon", {
              name: OO,
              size: BO,
              lineWidth: (0, Bk.b)(zO)
            }) || yO.asked.delete(OO)
          } catch {
            yO.asked.delete(OO)
          }
        }(OO.name, OO.slot).finally((() => {
          Kk--, vk()
        })), vk())
      }), {
        timeoutMs: Vk
      }))
    }
    var Jk = EO(40645),
      pk = EO(43208),
      mk = EO(43217),
      jk = EO(5807),
      sk = EO(5810);
    let ik = null,
      lk = null;

    function Tk(OO) {
      const yO = OO.startsWith(sk.h),
        [EO, kO = EO, LO = EO] = (yO ? OO.slice(sk.h.length) : OO).split(sk.f);
      return {
        top: EO,
        left: kO,
        right: LO,
        half: yO
      }
    }

    function uk(OO) {
      const yO = null === ik ? void 0 : (0, jk.b)(OO),
        EO = void 0 === yO ? 0 : ik.codes[yO];
      return 0 === EO ? void 0 : ik.pool[EO - 1]
    }
    var qk = EO(5805);
    let xk = null,
      Nk = null;
    let Ik = null,
      Yk = null;

    function Xk(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = Yk) || void 0 === EO ? void 0 : EO.drawnBlockModelIconUrl(OO)) && void 0 !== yO ? yO : null
    }
    var ak = EO(40608),
      Ck = EO(40632);
    const Pk = "item:";
    let rk = null,
      Wk = null,
      Ak = null,
      ek = null,
      Sk = !1,
      Mk = !1;

    function OL() {
      return Mk || (Mk = !0, (Ik ??= EO.e(4).then((() => EO(65007))).then((OO => (Yk = OO, !0)), (OO => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", OO), !1))), Ik).then((OO => {
        OO && (0, Lk.b)()
      }))), Ak ??= Promise.all([(0, qk.e)(), (lk ??= EO.e(1).then((() => EO(64992))).then((OO => {
        let {
          BLOCK_FACE_RUNS: yO,
          BLOCK_FACES: EO,
          MAX_FACE_ITEM_ID: kO
        } = OO;
        ik = {
          codes: (0, sk.u)(yO, kO + 1),
          pool: EO.split(sk.p).map(Tk)
        }
      }), (OO => {
        throw lk = null, OO
      })), lk), (0, Ck.f)(), EO.e(273).then((() => EO(38100)))]).then((OO => {
        let [, , yO, EO] = OO;
        yO.followBundledTextures(), rk = yO, Wk = EO, (0, Lk.b)()
      }), (OO => {
        Ak = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", OO)
      })), Ak
    }

    function yL(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = (0, ak.j)()) || void 0 === EO ? void 0 : EO.textureUrl(OO)) && void 0 !== yO ? yO : rk.itemSpriteUrl(OO)
    }

    function EL(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = (0, ak.j)()) || void 0 === EO ? void 0 : EO.textureUrl(OO)) && void 0 !== yO ? yO : rk.blockTextureUrl(OO)
    }

    function kL(OO) {
      var yO;
      return null !== (yO = (0, qk.b)(OO)) && void 0 !== yO ? yO : OO
    }

    function LL(OO) {
      const yO = (0, ak.j)();
      return null !== yO && (null !== yO.textureUrl(kL(OO)) || function(OO) {
        var yO, EO;
        return null !== (yO = null === (EO = Yk) || void 0 === EO ? void 0 : EO.blockModelIconModels(OO)) && void 0 !== yO ? yO : [OO]
      }(OO).some((OO => null !== yO.modelUrl(OO))))
    }

    function zL(OO, yO) {
      var EO, kO, LO;
      return null !== (EO = null !== (kO = null !== (LO = EL(OO)) && void 0 !== LO ? LO : null === yO || void 0 === yO ? void 0 : yO.rotated[OO]) && void 0 !== kO ? kO : null === yO || void 0 === yO ? void 0 : yO.animated[OO]) && void 0 !== EO ? EO : rk.notFoundUrl()
    }

    function nL(OO) {
      return void 0 !== (0, jk.b)(OO) ? OO : /^[1-9][0-9]*$/.test(OO) ? (0, jk.d)(Number(OO)) : void 0
    }

    function dL(OO) {
      var yO;
      if (OO.startsWith(Pk)) {
        var EO;
        const yO = (0, qk.b)(OO.slice(5));
        return null !== (EO = void 0 === yO ? null : yL(yO)) && void 0 !== EO ? EO : rk.notFoundUrl()
      }
      return null !== (yO = rk.particleUrl(OO)) && void 0 !== yO ? yO : rk.notFoundUrl()
    }

    function BL(OO, yO) {
      return "StairsBlock" === OO ? OO : yO ? "SlabBlock" : "CubeBlock"
    }
    const HL = {
        async blockIcon(OO) {
          var yO;
          let {
            name: kO,
            size: LO,
            lineWidth: zO
          } = OO;
          await OL();
          const nO = null !== (yO = nL(kO)) && void 0 !== yO ? yO : kO,
            dO = function(OO, yO, EO) {
              return null !== Yk && Yk.hasBlockModelIcon(OO) ? Yk.getBlockModelIconUrl(OO, yO, EO) : null
            }(nO, LO, zO);
          if (null !== dO) return dO;
          const BO = uk(nO),
            HO = (0, jk.b)(nO),
            QO = void 0 === HO || null === Wk ? void 0 : Wk.itemTypeNameOf(HO);
          if (null === rk || void 0 === BO) return "";
          const hO = [BO.top, BO.left, BO.right].some((OO => null === EL(OO))),
            VO = hO ? await (ek ??= EO.e(10).then((() => EO(38471))).then((OO => (Sk && (Sk = !1, (0, Lk.b)()), {
              rotated: OO.rotatedBlockTextures,
              animated: OO.animatedBlockTextures
            })), (OO => (ek = null, Sk = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", OO), null))), ek) : null;
          if (hO && null === VO) return "";
          const tO = {
              top: zL(BO.top, VO),
              left: zL(BO.left, VO),
              right: zL(BO.right, VO),
              itemType: BL(QO, BO.half)
            },
            gO = (0, ak.f)(),
            wO = 0 === gO ? nO : `${nO}#${gO}`;
          return (await (xk ??= EO.e(2).then((() => EO(65e3))).then((OO => (Nk = OO, OO)), (OO => {
            throw xk = null, OO
          })), xk)).drawBlockIconUrl(wO, LO, zO, (() => tO))
        }
      },
      QL = {
        itemIcon: function(OO) {
          var yO, EO, LO, zO;
          if (null === rk) return OL(), kO.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(OO);
          if ((0, pk.e)(OO)) return {
            kind: "icon",
            url: null !== (EO = null !== (LO = null === (zO = (0, ak.j)()) || void 0 === zO ? void 0 : zO.textureUrl(OO)) && void 0 !== LO ? LO : rk.ingameIconUrl(OO)) && void 0 !== EO ? EO : rk.notFoundUrl()
          };
          if (OO.startsWith(pk.c)) return {
            kind: "icon",
            url: dL(OO.slice(pk.c.length))
          };
          if (0 === (0, jk.e)()) return (0, mk.e)(), kO.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(OO);
          const nO = null !== (yO = nL(OO)) && void 0 !== yO ? yO : OO,
            dO = (0, jk.b)(nO),
            BO = void 0 === dO ? void 0 : Wk.itemTypeNameOf(dO);
          if (void 0 !== uk(nO)) return {
            kind: "drawnBlock"
          };
          const HO = function(OO) {
            var yO;
            return null !== (yO = yL(kL(OO))) && void 0 !== yO ? yO : rk.notFoundUrl()
          }(nO);
          if (function(OO) {
              return null !== Yk && Yk.hasBlockModelIcon(OO)
            }(nO) && !LL(nO)) return {
            kind: "model",
            url: HO,
            drawn: Xk(nO)
          };
          if ("Gun" === BO) return {
            kind: "gun",
            url: HO
          };
          if (void 0 !== dO && "GrayscaleArmour" === Wk.itemTypeOf(dO) || Object.hasOwn(Jk.d, nO)) {
            var QO;
            const yO = null !== (QO = (0, Jk.h)(OO)) && void 0 !== QO ? QO : (0, Jk.h)(nO);
            if (yO) return {
              kind: "item",
              url: HO,
              tint: yO
            }
          }
          return {
            kind: "item",
            url: HO
          }
        },
        hasIcon: function(OO) {
          return void 0 !== nL(OO) || (0, pk.e)(OO) || OO.startsWith(pk.c)
        },
        isItemName: function(OO) {
          return void 0 !== nL(OO)
        }
      };

    function hL() {
      (0, kO.installPageSources)({
        commands: {
          ...kO.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: nk.o,
          prewarmCreativeIcons: Zk
        },
        queries: HL,
        lookups: {
          ...kO.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...QL,
          GK: nk.h,
          drawCallStats: dk.h,
          iconsDrawAhead: Fk
        }
      }), (0, Lk.b)(), OL(), (0, Xy.isWebKit)() || (0, zk.n)(), wk || (wk = !0, hO.l.subscribe("gameJoined", (() => {
        var OO;
        Dk = !1, null === (OO = ck) || void 0 === OO || OO(), ck = null;
        for (const {
            name: yO,
            slot: EO
          }
          of Rk.splice(0)) EO.asked.delete(yO)
      })), hO.l.subscribe("gamePlayable", (() => {
        Dk = !0, fk()
      })), kO.gameBridge.subscribe("inventory", fk), kO.gameBridge.subscribe("itemIconsVersion", (() => {
        Uk.clear(), fk()
      })))
    }
    var VL = EO(687),
      tL = EO(43221);

    function gL(OO) {
      return OO.map(Math.floor).join(" ")
    }

    function wL(OO) {
      return null === OO.amount || 1 === OO.amount ? OO.name : `${OO.amount} ${OO.name}`
    }
    var bL = EO(42872);

    function DL(OO) {
      var yO, EO, kO;
      if (!OO) return bL.f;
      const LO = OO.playerFeet();
      if (!LO) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: zO,
        heldSlot: nO
      } = OO.inventory();
      return function(OO) {
        const yO = [];
        null !== OO.game && yO.push(`Game: ${OO.game}.`);
        const EO = null === OO.health ? "" : `, health ${Math.round(OO.health)}${null===OO.maxHealth?"":` of ${Math.round(OO.maxHealth)}`}`;
        yO.push(`The player (the creator) stands at ${gL(OO.position)}${EO}, ${OO.creative?"in":"not in"} creative mode.`);
        const kO = OO.slots[OO.heldSlot];
        yO.push(kO ? `Holding (slot ${OO.heldSlot}): ${wL(kO)}.` : `Holding nothing (slot ${OO.heldSlot} is empty).`);
        const LO = OO.slots.flatMap(((OO, yO) => OO ? [`slot ${yO}: ${wL(OO)}`] : []));
        yO.push(LO.length > 0 ? `Inventory: ${LO.join(", ")}.` : "Inventory: empty.");
        const zO = yO => Math.hypot(yO.position[0] - OO.position[0], yO.position[1] - OO.position[1], yO.position[2] - OO.position[2]),
          nO = [...OO.nearby].sort(((OO, yO) => zO(OO) - zO(yO)));
        if (0 === nO.length) yO.push("No other players or mobs are near enough to see.");
        else {
          yO.push("Near them, nearest first:");
          for (const OO of nO.slice(0, 20)) {
            const EO = "player" === OO.kind ? `player "${OO.name||"?"}"` : OO.name && OO.name !== OO.kind ? `${OO.kind} "${OO.name}"` : OO.kind,
              kO = Math.round(zO(OO));
            yO.push(`- ${EO} at ${gL(OO.position)}, ${kO} block${1===kO?"":"s"} away`)
          }
          nO.length > 20 && yO.push(`- and ${nO.length-20} more further away`)
        }
        return OO.droppedItems > 0 && yO.push(`${OO.droppedItems} dropped item${1===OO.droppedItems?" is":"s are"} on the ground nearby.`), yO.join("\n")
      }({
        game: null !== (yO = (0, ry.e)().gameNameWithVariation) && void 0 !== yO ? yO : null,
        position: LO,
        health: null !== (EO = HO.e.get("_health")) && void 0 !== EO ? EO : null,
        maxHealth: null !== (kO = HO.e.get("_totalMaxHealth")) && void 0 !== kO ? kO : null,
        creative: !0 === HO.e.get("creative"),
        heldSlot: nO,
        slots: zO,
        nearby: OO.nearby(),
        droppedItems: OO.droppedItems()
      })
    }

    function UL(OO) {
      if (null === OO || void 0 === OO || !OO.isCoreRunning) return null;
      const {
        api: yO,
        chunks: EO,
        items: kO,
        tables: LO
      } = OO;
      return {
        playerFeet() {
          const OO = yO.oR(yO.localId);
          return null !== OO && void 0 !== OO && OO.every(Number.isFinite) ? OO : null
        },
        chunkBlocks: OO => EO.isLoaded(OO[0], OO[1], OO[2]) ? (OO, yO, kO) => EO.bn(OO, yO, kO) : null,
        blockName: OO => LO.nameOfId(OO),
        inventory: () => ({
          slots: kO.playerItems().map((OO => OO ? {
            name: OO.name,
            amount: OO.amount
          } : null)),
          heldSlot: kO.selectedSlot
        }),
        nearby() {
          const EO = [];
          for (let LO = 0; LO < yO.idStr.length; LO++) {
            var kO;
            const zO = yO.idStr[LO],
              nO = yO.serverIds[LO],
              dO = yO.kinds[LO];
            if (null === zO || yO.isLocal(nO) || dO >>> sO.b !== sO.o.Lifeform) continue;
            const BO = yO.oR(nO),
              HO = VL.j[dO & sO.d];
            BO && void 0 !== HO && EO.push({
              kind: "Player" === HO ? "player" : HO,
              name: null !== (kO = OO.clientApi.getEntityName(zO)) && void 0 !== kO ? kO : null,
              position: BO
            })
          }
          return EO
        },
        droppedItems() {
          let OO = 0;
          for (let EO = 0; EO < yO.idStr.length; EO++) null !== yO.idStr[EO] && yO.kinds[EO] >>> sO.b === sO.o.Item && OO++;
          return OO
        }
      }
    }
    const RL = {
        worldCodeAiChunk: OO => Promise.resolve(function(OO, yO) {
          if (!OO) return bL.d;
          const EO = OO.playerFeet();
          if (!EO) return "The player isn't in the world yet, so no blocks can be seen.";
          const kO = jO.i.Zh,
            LO = (0, tL.i)(null !== yO && void 0 !== yO ? yO : EO, kO),
            zO = OO.chunkBlocks(LO);
          return zO ? (0, tL.e)(LO, kO, ((yO, EO, kO) => {
            const LO = zO(yO, EO, kO);
            return 0 === LO ? null : OO.blockName(LO).split("|")[0]
          }), EO) : `The chunk from ${LO.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${EO.map(Math.floor).join(" ")}.`
        }(UL((0, nO.i)()), OO)),
        worldCodeAiGameState: () => Promise.resolve(DL(UL((0, nO.i)())))
      },
      KL = function(OO) {
        const yO = sE(),
          kO = sE(),
          LO = new Set,
          zO = new Set,
          nO = () => {
            var yO, EO;
            return null !== (yO = null === (EO = OO.runtime()) || void 0 === EO ? void 0 : EO.currentViewer) && void 0 !== yO ? yO : null
          };
        let dO = null,
          BO = null;
        const HO = (OO, yO) => ({
            current: OO,
            watch(EO) {
              let kO = OO();
              return yO.add((() => {
                const yO = OO();
                yO !== kO && (kO = yO, EO(yO))
              }))
            }
          }),
          QO = OO => ({
            watch: yO => (OO.add(yO), () => {
              OO.delete(yO)
            })
          }),
          tO = OO => {
            const yO = nO(),
              EO = null === yO || void 0 === yO ? void 0 : yO.view;
            yO && EO && yO.seek(Math.max(0, Math.min(EO.totalTicks - 1, EO.xh + OO * FO.Ld)))
          },
          gO = {
            replay: HO((() => {
              var OO;
              const yO = nO(),
                EO = null !== (OO = null === yO || void 0 === yO ? void 0 : yO.view) && void 0 !== OO ? OO : null;
              return null === yO || null === EO || EO.state === FO.sd.None ? (dO = null, null) : (dO = (0, VO.p)(dO, {
                id: yO.id,
                xh: EO.xh,
                totalTicks: EO.totalTicks,
                QV: FO.Ld,
                playing: EO.state === FO.sd.Playing,
                speed: EO.speed,
                cameraMode: EO.cameraMode,
                freecam: "freecam" === EO.cameraMode
              }), dO)
            }), yO),
            replayEdits: HO((() => {
              var OO;
              const yO = nO(),
                EO = null !== (OO = null === yO || void 0 === yO ? void 0 : yO.view) && void 0 !== OO ? OO : null;
              return null === yO || null === EO || EO.state === FO.sd.None ? (BO = null, null) : (BO = (0, VO.p)(BO, {
                cameraKeyframes: [...yO.keyframes],
                playbackMark: EO.mark,
                fileName: yO.fileName,
                unsavedChanges: yO.unsavedChanges,
                suggestSaveAs: yO.suggestSaveAs
              }), BO)
            }), yO),
            replayRecorder: HO((() => {
              var yO, EO;
              return null !== (yO = null === (EO = OO.runtime()) || void 0 === EO ? void 0 : EO.recorder.current) && void 0 !== yO ? yO : pE.d.states.replayRecorder.current()
            }), kO),
            replayVideoExporting: {
              current: vE.b,
              watch: OO => (0, hO.n)("replayViewer|videoExportChanged", (() => {
                OO((0, vE.b)())
              }))
            }
          },
          wO = {
            replayUiActionRequested: QO(zO),
            replayViewerRequested: QO(LO)
          },
          bO = OO => {
            for (const yO of LO) yO(OO)
          },
          DO = () => {
            var kO;
            !0 === (null === (kO = nO()) || void 0 === kO ? void 0 : kO.isOpen) && Promise.all([EO.e(132), EO.e(91)]).then((() => EO(64985))).then((EO => {
              let {
                startWasmReplayVideoExport: kO
              } = EO;
              return kO({
                viewer: nO,
                canvas: () => {
                  var yO, EO;
                  return null !== (yO = null === (EO = OO.canvas) || void 0 === EO ? void 0 : EO.call(OO)) && void 0 !== yO ? yO : null
                },
                watchViewer: yO.add,
                requestViewer: bO
              })
            }), (OO => {
              console.error("Couldn't load the video export", OO), tE.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((OO => {
              console.error("The video export failed", OO)
            }))
          },
          UO = {
            replayAction(OO) {
              if ((0, vE.b)()) return;
              const yO = nO();
              switch (OO) {
                case "replaySkipBack":
                  tO(-1);
                  break;
                case "replaySkipForward":
                  tO(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== yO && void 0 !== yO && yO.view && yO.setSpeed((0, ZE.h)(yO.view.speed, "replaySpeedUp" === OO ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === yO || void 0 === yO || yO.addKeyframe()
              }
            },
            setReplayPlaying(OO) {
              var yO, EO;
              (0, vE.b)() || (OO ? null === (yO = nO()) || void 0 === yO || yO.play() : null === (EO = nO()) || void 0 === EO || EO.pause())
            },
            seekReplay(OO) {
              var yO;
              let {
                xh: EO,
                ignorePlaybackMark: kO
              } = OO;
              null === (yO = nO()) || void 0 === yO || yO.seek(EO, null !== kO && void 0 !== kO && kO)
            },
            setReplayCameraMode(OO) {
              var yO;
              null === (yO = nO()) || void 0 === yO || yO.setCameraMode(OO)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(OO) {
              var yO;
              null === (yO = nO()) || void 0 === yO || yO.setKeyframe(OO)
            },
            moveReplayCameraKeyframe(OO) {
              var yO;
              let {
                from: EO,
                to: kO
              } = OO;
              null === (yO = nO()) || void 0 === yO || yO.moveKeyframe(EO, kO)
            },
            deleteReplayCameraKeyframes(OO) {
              var yO;
              let {
                start: EO,
                end: kO
              } = OO;
              null === (yO = nO()) || void 0 === yO || yO.deleteKeyframes(EO, kO)
            },
            setReplayPlaybackMark(OO) {
              var yO;
              null === (yO = nO()) || void 0 === yO || yO.setMark(OO)
            },
            cropReplay(OO) {
              var yO, EO;
              let {
                start: kO,
                end: LO
              } = OO;
              return !(0, vE.b)() && (null !== (yO = null === (EO = nO()) || void 0 === EO ? void 0 : EO.crop(kO, LO)) && void 0 !== yO && yO)
            },
            holdReplayForShaderPackFailure(OO) {
              const yO = nO();
              yO && (yO.holdForShaderPackFailure(), function(OO) {
                Promise.resolve().then((() => EO(5341))).then((yO => {
                  let {
                    shaderPackPage: EO
                  } = yO;
                  EO.block(OO)
                })).catch((OO => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", OO)
                }))
              }(OO))
            },
            exportReplayVideo() {
              DO()
            },
            toggleRecording() {
              var yO;
              null === (yO = OO.runtime()) || void 0 === yO || yO.recorder.toggleRecording()
            },
            saveClip() {
              var yO;
              null === (yO = OO.runtime()) || void 0 === yO || yO.recorder.saveClip()
            },
            setRecorderPrefs(yO) {
              var EO;
              let {
                clipping: kO,
                clipSeconds: LO
              } = yO;
              null === (EO = OO.runtime()) || void 0 === EO || EO.recorder.setPrefs(kO, LO)
            },
            setReplayViewerOpen(yO) {
              var EO;
              (0, Jy.g)(yO) && (null === (EO = OO.runtime()) || void 0 === EO || EO.recorder.viewerShown(yO))
            },
            recordFlyingMiddleText(yO) {
              var EO;
              let {
                content: kO,
                jO: LO,
                angle: zO,
                sO: nO
              } = yO;
              null === (EO = OO.runtime()) || void 0 === EO || EO.recorder.recordFlyingText(JSON.stringify(kO), LO, zO, nO)
            },
            dragReplayCamera(yO) {
              var EO;
              let {
                dx: kO,
                dy: LO
              } = yO;
              null === (EO = OO.freecam()) || void 0 === EO || EO.drag(kO, LO)
            },
            moveReplayFreecam(yO) {
              var EO;
              null === (EO = OO.freecam()) || void 0 === EO || EO.move(yO)
            },
            holdReplayFreecamVertical(yO) {
              var EO;
              let {
                action: kO,
                held: LO
              } = yO;
              null === (EO = OO.freecam()) || void 0 === EO || EO.holdVertical(kO, LO)
            }
          },
          RO = OO => {
            var yO;
            const EO = nO(),
              kO = null !== (yO = null === EO || void 0 === EO ? void 0 : EO.view) && void 0 !== yO ? yO : null;
            mE.has(OO) ? (OO => {
              for (const yO of zO) yO(OO)
            })(OO) : jE.has(OO) ? UO.replayAction(OO) : "replayPlayPause" === OO ? EO && kO && kO.state !== FO.sd.None && UO.setReplayPlaying(kO.state !== FO.sd.Playing) : "replayChangeCameraMode" === OO ? null === EO || void 0 === EO || EO.cycleCameraMode() : "replayExit" === OO ? !0 === (null === EO || void 0 === EO ? void 0 : EO.inPlayback) && (0, ry.p)((0, JE.f)()) : "replayExportVideo" === OO && DO()
          };
        let KO = !1;
        return {
          states: gO,
          events: wO,
          commands: UO,
          lookups: {
            replayCamera() {
              var yO, EO, kO;
              return !0 !== (null === (yO = nO()) || void 0 === yO ? void 0 : yO.isOpen) ? null : null !== (EO = null === (kO = OO.cameraView) || void 0 === kO ? void 0 : kO.call(OO)) && void 0 !== EO ? EO : null
            },
            leaveGameReloadsPage() {
              var OO;
              return !0 === (null === (OO = nO()) || void 0 === OO ? void 0 : OO.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var OO;
              const EO = !0 === (null === (OO = nO()) || void 0 === OO ? void 0 : OO.inPlayback);
              EO !== KO && (KO = EO, hO.l.Bh("connectedGameChanged")), yO.fire()
            },
            recorderChanged: kO.fire,
            keyDown: OO => {
              var yO;
              switch (OO) {
                case "recordGame":
                  return void UO.toggleRecording();
                case "recordClip":
                  return void((0, Jy.c)() || UO.saveClip())
              }(0, vE.b)() || ("replayViewerOpen" !== OO ? OO.startsWith("replay") && ((0, Jy.c)() || !0 === (null === (yO = nO()) || void 0 === yO ? void 0 : yO.inPlayback)) && RO(OO) : bO("toggle"))
            }
          }
        }
      }({
        runtime: LO.h,
        cameraView: () => {
          var OO;
          const yO = null === (OO = (0, nO.i)()) || void 0 === OO ? void 0 : OO.renderFrame;
          if (!yO) return null;
          const [EO, kO, LO] = yO.cameraPosition, [zO, dO, BO] = yO.cameraDirection;
          return {
            position: [EO, kO, LO],
            direction: [zO, dO, BO]
          }
        },
        canvas: () => {
          var OO, yO, EO;
          return null !== (OO = null === (yO = (EO = (0, zO.O)()).canvas) || void 0 === yO ? void 0 : yO.call(EO)) && void 0 !== OO ? OO : null
        },
        freecam: LO.g
      }),
      cL = {
        states: {
          ...Ry,
          ...Gy.k,
          ...KL.states,
          ...lE,
          ...MO
        },
        events: {
          ...Ky,
          ...JO,
          ...Gy.e,
          ...qO.b,
          ...eE.h,
          ...KL.events,
          ...TE,
          ...uO.g
        },
        commands: {
          ...TO,
          ...Fy,
          ...mO,
          ...Gy.c,
          ...DE,
          ...AE,
          ...uO.e,
          ...ey,
          ...KL.commands,
          ...aE,
          ...Oy,
          ...kk,
          ...Zy
        },
        queries: {
          ...Gy.g,
          ...RL
        },
        lookups: {
          ...fy,
          ...PO,
          ...eE.j,
          ...KL.lookups,
          ...lO,
          ...GE,
          ...Ek,
          ...yy
        }
      };

    function FL() {
      (0, dO.d)(vO.k), (0, LO.k)(KL.feed), (0, qO.c)(), RE(), CE || (CE = !0, (0, vO.j)(YO.r, (OO => {
        const yO = (0, aO.f)(YO.r, OO);
        (0, aO.e)(yO) && hO.l.Bh("showShopFromServer", {
          toggle: yO.AL,
          eL: yO.eL
        }, !0)
      })), (0, vO.j)(cO.vc.OverShopInfo, (OO => {
        const yO = (0, aO.i)(OO);
        (0, aO.e)(yO) && hO.l.Bh("overShopInfo", yO.info, !0)
      })), (0, vO.j)(cO.vc.ShowShopTutorial, (() => {
        hO.l.Bh("showShopTutorial", null, !0)
      }))), IE || (IE = !0, (0, vO.g)((() => {
        var OO;
        (0, uE.resetLeaveEvents)(), null === (OO = YE) || void 0 === OO || OO(), YE = (0, vO.e)() ? (0, xE.onVisitSessionGameServerConnected)(vO.e) : null, (0, vO.e)() || hO.l.eD()
      })), (0, vO.j)(cO.vc.SetCookie, (OO => {
        const yO = (0, aO.i)(OO),
          EO = (0, ry.e)().gameNameWithVariation;
        (0, aO.e)(yO) && "string" === typeof yO.key && null !== EO && (0, qE.setCookie)(EO, yO.key, yO.value)
      })), (0, vO.j)(cO.vc.LeaveValues, (OO => {
        const yO = (0, aO.i)(OO);
        if ((0, aO.e)(yO) && "string" === typeof yO.leaveEventType) {
          const {
            leaveEventType: OO,
            category: EO,
            subCategory: kO,
            value: LO
          } = yO;
          (0, uE.updateLeaveValue)({
            leaveEventType: OO,
            category: EO,
            subCategory: kO,
            value: LO
          })
        }
      })), (0, vO.j)(cO.vc.CustomAnalyticsEvent, (OO => {
        const yO = (0, aO.i)(OO);
        if ((0, aO.e)(yO) && "string" === typeof yO.cat1) {
          const {
            cat1: OO,
            cat2: EO,
            cat3: kO,
            value: LO
          } = yO;
          (0, uE.logCustomAnalyticsEvent)({
            cat1: OO,
            cat2: EO,
            cat3: kO,
            value: LO
          })
        }
      })), (0, vO.j)(cO.vc.ProgressionEvent, (OO => {
        const yO = (0, aO.i)(OO);
        if ((0, aO.e)(yO)) {
          const {
            type: OO,
            location1: EO,
            location2: kO,
            location3: LO,
            score: zO
          } = yO;
          (0, uE.logProgressionEvent)({
            type: OO,
            location1: EO,
            location2: kO,
            location3: LO,
            score: zO
          })
        }
      })), (0, vO.j)(cO.vc.ResourceEvent, (OO => {
        const yO = (0, aO.i)(OO);
        if ((0, aO.e)(yO)) {
          const {
            type: OO,
            resourceType: EO,
            amount: kO,
            category: LO,
            itemName: zO
          } = yO;
          (0, uE.logResourceEvent)({
            type: OO,
            resourceType: EO,
            amount: kO,
            category: LO,
            itemName: zO
          })
        }
      })), (0, vO.j)(cO.vc.LeaderboardResponse, (OO => {
        const yO = (0, aO.i)(OO);
        if ((0, aO.e)(yO)) {
          const {
            category: OO,
            timeframe: EO,
            seeTop: kO,
            data: LO
          } = yO;
          hO.l.Bh("leaderboardResponse", {
            category: OO,
            timeframe: EO,
            seeTop: kO,
            data: LO
          })
        }
      })), (0, vO.j)(YO.A, (OO => {
        const yO = (0, aO.f)(YO.A, OO);
        "string" === typeof yO && (0, NE.d)(OO.conn, yO)
      })), (0, vO.j)(YO.C, (OO => {
        const yO = (0, aO.f)(YO.C, OO);
        "string" === typeof yO && console.error(`[logErrorToConsole]: ${yO}`)
      }))), WO(), (0, eE.d)(), Ay || (Ay = !0, (0, vO.j)(YO.h, (OO => {
        const yO = (0, aO.f)(YO.h, OO);
        void 0 !== yO && (0, Wy.w)(yO)
      }))), nE(), Ny(), Ly || (Ly = !0, (0, zO.z)(zy)), kO.gameBridge.attach(cL), hL()
    }
  },
  40632: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      f: () => dO
    });
    var kO = EO(40638);
    let LO = null,
      zO = null;

    function nO() {
      return LO ??= EO.e(84).then((() => EO(44507))).catch((OO => {
        throw LO = null, OO
      })), LO
    }

    function dO() {
      return zO ??= Promise.all([nO(), (0, kO.e)()]).then((OO => {
        let [yO] = OO;
        return yO
      }), (OO => {
        throw zO = null, OO
      })), zO
    }
  },
  40500: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO
    });
    const kO = {
      wait: function(OO) {
        return new Promise((yO => {
          setTimeout(yO, OO)
        }))
      },
      stallMs: 2e4
    };
    class LO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kO;
        this.url = OO, this.options = yO, this.timing = EO, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = OO
      }
      ready() {
        if (null === this.fetched) {
          const OO = new AbortController;
          this.fetchAbort = OO, this.fetched = this.fetchWithRetries(OO.signal).then((yO => (this.fetchAbort === OO && (this.fetchAbort = null), yO)))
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
      async fetchWithRetries(OO) {
        for (let yO = 0;; yO++) {
          const EO = new URL(this.url);
          if (yO > 0 && EO.searchParams.set("cache-bust", `${Date.now()}-${yO}`), await this.fetchWhole(EO, OO)) return this.scriptUrl = EO, !0;
          if (yO >= 3 || OO.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** yO), OO.aborted) return !1
        }
      }
      async fetchWhole(OO, yO) {
        const EO = new AbortController;
        let kO;
        const LO = () => {
            clearTimeout(kO), kO = setTimeout((() => {
              EO.abort()
            }), this.timing.stallMs)
          },
          zO = () => {
            EO.abort()
          };
        yO.addEventListener("abort", zO, {
          once: !0
        }), LO();
        try {
          var nO;
          const yO = await fetch(OO, {
            signal: EO.signal
          });
          if (!yO.ok) return !1;
          const kO = null === (nO = yO.body) || void 0 === nO ? void 0 : nO.getReader();
          if (!kO) return !1;
          for (;;) {
            const {
              done: OO
            } = await kO.read();
            if (OO) return !0;
            LO()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kO), yO.removeEventListener("abort", zO)
        }
      }
    }
  },
  40645: (OO, yO, EO) => {
    function kO(OO) {
      let yO = zO[OO];
      const EO = OO.split(" ");
      if (EO.splice(EO.length - 2, 2), EO.length > 0) {
        const OO = EO.join(" "),
          kO = LO[OO];
        kO && (yO = kO)
      }
      return yO
    }
    EO.d(yO, {
      d: () => zO,
      h: () => kO
    });
    const LO = {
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
      zO = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41987: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO
    });
    const kO = {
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
  38120: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      e: () => LO
    });
    const kO = "bedwarsQuickBuy",
      LO = ["damage", "protection", "generator"]
  },
  7309: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    const kO = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);