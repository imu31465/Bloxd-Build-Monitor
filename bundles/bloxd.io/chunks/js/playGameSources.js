export const id = 61;
export const ids = [61];
export const modules = {
  43518: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      d: () => vY,
      f: () => HY
    });
    const lY = 6e3;

    function HY(YY, QY) {
      return [Math.floor(YY[0] / QY) * QY, Math.floor(YY[1] / QY) * QY, Math.floor(YY[2] / QY) * QY]
    }

    function vY(YY) {
      const QY = (null !== YY && void 0 !== YY ? YY : "").match(/-?\d+(?:\.\d+)?/g);
      return QY && QY.length >= 3 ? [Number(QY[0]), Number(QY[1]), Number(QY[2])] : null
    }

    function qY(YY, QY) {
      return YY === QY ? String(YY) : `${YY}-${QY}`
    }

    function BY(YY, QY, bY, lY) {
      const HY = [];
      let vY = new Map;
      for (let qY = YY[2]; qY < YY[2] + QY; qY++) {
        const BY = new Map;
        let VY = YY[0];
        for (; VY < YY[0] + QY;) {
          const HY = lY(VY, bY, qY);
          let yY = VY;
          for (; yY + 1 < YY[0] + QY && lY(yY + 1, bY, qY) === HY;) yY++;
          if (null !== HY) {
            const YY = `${VY} ${yY} ${HY}`,
              QY = vY.get(YY);
            QY ? (QY.z1 = qY, vY.delete(YY), BY.set(YY, QY)) : BY.set(YY, {
              x0: VY,
              x1: yY,
              z0: qY,
              z1: qY,
              name: HY
            })
          }
          VY = yY + 1
        }
        HY.push(...vY.values()), vY = BY
      }
      return HY.push(...vY.values()), HY.sort(((YY, QY) => YY.z0 - QY.z0 || YY.x0 - QY.x0)).map((YY => `x${qY(YY.x0,YY.x1)} z${qY(YY.z0,YY.z1)} ${YY.name}`))
    }

    function VY(YY, QY, bY, HY) {
      let vY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lY;
      const VY = [YY[0] + QY - 1, YY[1] + QY - 1, YY[2] + QY - 1],
        yY = null !== HY && HY.every(((QY, bY) => Math.floor(QY) >= YY[bY] && Math.floor(QY) <= VY[bY])),
        pY = [`The chunk from ${YY.join(" ")} to ${VY.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== HY && pY.push(`The player's feet are at ${HY.map(Math.floor).join(" ")}, ${yY?"in this chunk":"outside this chunk"}.`);
      const ZY = [];
      for (let lY = YY[1]; lY <= VY[1]; lY++) {
        const HY = BY(YY, QY, lY, bY).join("; "),
          vY = ZY[ZY.length - 1];
        (null === vY || void 0 === vY ? void 0 : vY.boxes) === HY ? vY.to = lY : ZY.push({
          from: lY,
          to: lY,
          boxes: HY
        })
      }
      const fY = ZY.filter((YY => "" !== YY.boxes));
      0 === fY.length && pY.push("It is all air.");
      let CY = pY.join("\n").length;
      for (const lY of fY) {
        const YY = `y${qY(lY.from,lY.to)}: ${lY.boxes}`;
        if (CY += YY.length + 1, CY > vY) {
          pY.push(`Cut short: the layers from y${lY.from} up aren't shown, as there are too many blocks.`);
          break
        }
        pY.push(YY)
      }
      return pY.join("\n")
    }
  },
  11835: (YY, QY, bY) => {
    function lY(YY) {
      return !(!YY.lobbyLeaderboardInfo && !YY.lobbyManage)
    }
    bY.d(QY, {
      c: () => lY
    })
  },
  11927: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY
    });
    var lY = bY(16);

    function HY() {
      return !lY.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43508: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      g: () => qY
    });
    var lY = bY(7501);
    const HY = "particle-",
      vY = new Set(lY.b);

    function qY(YY) {
      return vY.has(YY)
    }
  },
  41990: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      g: () => vY,
      i: () => HY
    });
    const lY = [.25, .5, 1, 2, 4, 8, 16];

    function HY(YY, QY) {
      const bY = lY;
      let HY = bY.indexOf(YY);
      return -1 === HY && (HY = bY.findIndex((QY => QY >= YY)), -1 === HY && (HY = bY.length - 1)), "up" === QY ? bY[Math.min(HY + 1, bY.length - 1)] : bY[Math.max(HY - 1, 0)]
    }

    function vY(YY) {
      return YY <= lY[0]
    }

    function qY(YY) {
      return YY >= lY[lY.length - 1]
    }
  },
  11855: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      f: () => vY,
      h: () => qY,
      l: () => VY
    });
    var lY = bY(2569);

    function HY() {
      var YY, QY;
      return null !== (YY = null === (QY = lY.c.get("_spectatorHud")) || void 0 === QY ? void 0 : QY.watchingId) && void 0 !== YY ? YY : null
    }

    function vY() {
      return null !== HY()
    }

    function qY(YY) {
      return function() {
        vY() || YY(...arguments)
      }
    }

    function BY(YY, QY) {
      if (null === YY || void 0 === YY) return !1;
      const bY = HY();
      return null === bY ? QY(YY) : `${YY}` === `${bY}`
    }

    function VY(YY) {
      let QY = HY();
      return lY.c.subscribe("_spectatorHud", (() => {
        const bY = HY();
        bY !== QY && (QY = bY, YY(bY))
      }))
    }
  },
  40976: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      e: () => qY
    });
    var lY = bY(5922);
    let HY = null,
      vY = null;

    function qY() {
      return vY ??= bY.e(293).then((() => bY(40826))).then((YY => {
        let {
          ITEM_SPRITES: QY,
          ITEM_SPRITES_WITHOUT_FILE: bY,
          ITEM_FILES_WITHOUT_SPRITE: vY
        } = YY;
        HY = function(YY, QY, bY) {
          const HY = new Set,
            vY = (0, lY.v)(QY);
          let qY = 0;
          for (const [lY, BY] of YY.entries()) lY === vY[qY] ? qY++ : HY.add(BY);
          if ("" !== bY)
            for (const BY of bY.split(lY.r)) HY.add(BY);
          return HY
        }(QY.split(lY.r), bY, vY)
      }), (YY => {
        throw vY = null, YY
      })), vY
    }

    function BY(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = HY) || void 0 === bY ? void 0 : bY.has(YY)) && void 0 !== QY && QY
    }
  },
  7440: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => GY,
      e: () => KY
    });
    var lY = bY(1755),
      HY = bY(18);
    var vY = bY(446);
    var qY = bY(739);
    var BY = bY(4127),
      VY = bY(7443),
      yY = bY(7471),
      pY = bY(7484);
    class ZY {
      constructor(YY, QY, bY, lY, HY, vY) {
        this.id = YY, this.type = QY, this.parameters = bY, this.tearDownNotification = lY, this.onDonePromise = HY, this.resolveRequest = vY
      }
    }
    const fY = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class CY {
      constructor(YY, QY, bY, lY, HY, vY) {
        this.id = YY, this.type = QY, this.parameters = bY, this.resolveRequest = lY, this.onDonePromise = HY, this.tearDownNotification = vY, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const qY = KY[QY];
        if (!qY) throw console.error(`No QTE implementation registered for type: ${QY}`), new Error(`No QTE implementation registered for type: ${QY}`);
        this.implementation = new qY(bY, (YY => {
          this.isCompleted = !0, this.resolveRequest(YY)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = HY.n.subscribe("QTEMouseState", (YY => {
          let {
            isDown: QY
          } = YY;
          this.isCompleted || this.implementation.handleMouseInput(QY)
        })), this.stopInputActions = (0, yY.h)((YY => {
          this.isCompleted || !fY.has(YY.action) && !(0, yY.e)(YY) || this.implementation.handleMouseInput(YY.down)
        })), this.tickSub = HY.n.subscribe("noaTick", (YY => {
          if (this.isCompleted) return;
          const QY = YY / 1e3;
          this.implementation.handleTick(QY)
        })), this.stopShellTicks = (0, VY.x)((() => {
          this.isCompleted || this.implementation.handleTick(BY.s / 1e3)
        }))
      }
      cleanup() {
        var YY, QY;
        this.mouseSub && (HY.n.unsubscribe(this.mouseSub), this.mouseSub = null), null === (YY = this.stopInputActions) || void 0 === YY || YY.call(this), this.stopInputActions = null, null === (QY = this.stopShellTicks) || void 0 === QY || QY.call(this), this.stopShellTicks = null, this.tickSub && (HY.n.unsubscribe(this.tickSub), this.tickSub = null)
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
    const oY = new lY.c,
      FY = new Map;
    let xY = null;
    const KY = {
      progressBar: class {
        constructor(YY, QY, bY) {
          var lY, HY, vY, qY;
          this.resolveRequest = QY, this.tearDownNotification = bY, this.progress = 0, this.hb = void 0, this.wb = void 0, this.gb = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const BY = YY;
          this.hb = null !== (lY = BY.hb) && void 0 !== lY ? lY : .075, this.wb = null !== (HY = BY.wb) && void 0 !== HY ? HY : 1, this.progress = null !== (vY = BY.cb) && void 0 !== vY ? vY : 30, this.gb = null !== (qY = BY.gb) && void 0 !== qY && qY, this.parameters = BY
        }
        handleMouseInput(YY) {
          YY && !this.isCompleted && (this.clickCount++, this.progress += this.wb, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.hb, this.gb && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(YY) {
          this.isCompleted = !0, this.resolveRequest(YY)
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
        constructor(YY, QY, bY) {
          var lY;
          this.resolveRequest = QY, this.tearDownNotification = bY, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = YY, this.timeWindowMs = null !== (lY = this.parameters.ub) && void 0 !== lY ? lY : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(YY) {
          if (!YY || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(YY) {
          this.isCompleted = !0, this.resolveRequest(YY)
        }
        getState() {
          const YY = Date.now() - this.startTime,
            QY = Math.max(0, this.timeWindowMs - YY);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: QY,
              ub: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(YY, QY, bY) {
          var lY;
          this.resolveRequest = QY, this.tearDownNotification = bY, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const HY = YY;
          this.parameters = {
            ...HY,
            Eb: vY.d.clamp(HY.Eb, .05, 1)
          }, this.progress = null !== (lY = HY.cb) && void 0 !== lY ? lY : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(YY) {
          this.isMouseDown = YY
        }
        handleTick(YY) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(YY))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const YY = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += YY * this.parameters.Ub * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const YY = vY.d.clamp(1 - .7 * this.parameters.Nb, 0, 1.4);
          return Math.floor(60 * YY + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Ib : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = vY.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const YY = this.parameters.Eb / 2,
            QY = YY,
            bY = 1 - YY;
          this.catchZonePosition <= QY ? (this.catchZonePosition = QY, this.catchZoneVelocity = 0) : this.catchZonePosition >= bY && (this.catchZonePosition = bY, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const YY = this.parameters.Eb / 2;
          return this.moverPosition >= this.catchZonePosition - YY && this.moverPosition <= this.catchZonePosition + YY
        }
        updateProgress(YY) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.sb * YY : this.progress -= this.parameters.nb * YY, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.gb && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(YY) {
          this.isCompleted = !0, this.resolveRequest(YY)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Eb: this.parameters.Eb,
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
        constructor(YY, QY, bY) {
          var lY, HY, qY, BY, VY;
          this.resolveRequest = QY, this.tearDownNotification = bY, this.startTime = void 0, this.speed = void 0, this.ab = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const yY = YY;
          this.parameters = {
            ...yY,
            speed: null !== (lY = yY.speed) && void 0 !== lY ? lY : .5,
            ab: vY.d.clamp(yY.ab, .05, 1),
            label: null !== (HY = yY.label) && void 0 !== HY ? HY : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (qY = yY.icon) && void 0 !== qY ? qY : null,
            scale: null !== (BY = yY.scale) && void 0 !== BY ? BY : 1,
            rotation: null !== (VY = yY.rotation) && void 0 !== VY ? VY : 0
          }, this.speed = this.parameters.speed, this.ab = this.parameters.ab, this.startTime = Date.now()
        }
        handleMouseInput(YY) {
          if (YY) {
            this.updateMarkerPosition();
            const YY = Math.abs(this.markerPosition - .5) <= this.ab / 2;
            this.complete(YY)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const YY = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = YY <= .5 ? 2 * YY : 2 - 2 * YY
        }
        complete(YY) {
          this.isCompleted = !0, this.resolveRequest(YY)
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
        constructor(YY, QY, bY) {
          this.resolveRequest = QY, this.tearDownNotification = bY, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = YY, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(YY) {
          if (!YY || this.isCompleted) return;
          const QY = this.getOuterCircleProgress();
          if (QY <= this.parameters.Sb && QY >= -this.parameters.Sb) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Tb) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, qY.E)(this.parameters.Jb) && this.misses > this.parameters.Jb ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Sb && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Rb
        }
        complete(YY) {
          this.isCompleted = !0, this.resolveRequest(YY)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Tb: this.parameters.Tb,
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

    function eY() {
      (0, pY.f)(BY.x.Qte, xY ? BY.x.Qte : 0), xY ? HY.n.Rp("qteStateUpdated", xY.getState()) : HY.n.Rp("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class DY {
      constructor(YY, QY) {
        this.resultPromise = YY, this.tearDownQTE = QY
      }
      static create(YY, QY, bY) {
        const lY = Promise.race([YY, QY]);
        return new DY(lY, bY)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class GY {
      static queueQTE(YY, QY, bY) {
        let lY, HY;
        const vY = new Promise((YY => {
            lY = YY
          })),
          qY = new Promise((YY => {
            HY = () => {
              YY("qteTornDown")
            }
          })),
          BY = Promise.race([vY, qY]).then((() => {})),
          VY = new ZY(YY, QY, bY, HY, BY, lY);
        return FY.set(YY, VY), oY.enqueue(VY), xY || this.processNextQTE(), DY.create(vY, qY, HY)
      }
      static async processNextQTE() {
        if (xY || oY.isEmpty()) return void(oY.isEmpty() && xY && (xY = null, eY()));
        const YY = await oY.dequeue();
        if (!FY.has(YY.id)) return void await this.processNextQTE();
        FY.delete(YY.id);
        const QY = new CY(YY.id, YY.type, YY.parameters, YY.resolveRequest, YY.onDonePromise, YY.tearDownNotification);
        xY = QY, eY();
        try {
          await QY.waitUntilDone()
        } catch (bY) {
          console.error("Error while waiting for QTE to resolve:", bY.stack)
        }
        xY === QY && (xY.cleanup(), xY = null, eY()), await this.processNextQTE()
      }
      static cancelQTE(YY) {
        if (xY && xY.id === YY) return xY.tearDown(), xY = null, eY(), void this.processNextQTE();
        const QY = FY.get(YY);
        QY && (FY.delete(YY), QY.tearDownNotification())
      }
      static getCurrentState() {
        return xY ? xY.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        xY && (xY.tearDown(), xY = null), FY.forEach(((YY, QY) => {
          this.cancelQTE(QY)
        })), oY.emptyQueue(), FY.clear(), eY()
      }
    }
  },
  37969: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => oY,
      f: () => CY,
      h: () => pY,
      j: () => ZY,
      l: () => VY,
      m: () => yY,
      q: () => BY
    });
    var lY = bY(1688),
      HY = bY(18);
    const vY = {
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

    function qY() {
      return (0, lY.p)("frame")
    }

    function BY(YY, QY) {
      if (!qY()) return QY();
      const bY = performance.now();
      try {
        return QY()
      } finally {
        const QY = performance.now() - bY;
        vY[YY] += QY, vY.maxMs = Math.max(vY.maxMs, QY)
      }
    }

    function VY(YY) {
      qY() && (YY ? vY.modelPageDraws++ : vY.pageDraws++)
    }

    function yY() {
      qY() && vY.workerDraws++
    }

    function pY() {
      qY() && vY.workerAskedMs < 0 && (vY.workerAskedMs = performance.now())
    }

    function ZY() {
      qY() && vY.workerStartedMs < 0 && (vY.workerStartedMs = performance.now())
    }
    let fY = null;

    function CY() {
      return fY
    }

    function oY() {
      return {
        ...vY
      }
    }
    HY.n.subscribe("gameJoined", (() => {
      qY() && (vY.maxMs = 0, fY = {
        atJoin: oY(),
        joinedMs: performance.now()
      })
    }))
  },
  43500: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => hY,
      e: () => wY,
      f: () => LY,
      g: () => GY,
      j: () => mY
    });
    var lY = bY(978),
      HY = bY(105);
    const vY = new(bY(40861).d)(new URL(bY.p + bY.u(3), bY.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var qY = bY(1180),
      BY = bY(2886),
      VY = bY(37969);
    const yY = 1e4,
      pY = 3e4;
    let ZY = null,
      fY = null,
      CY = null,
      oY = !1,
      FY = 0;
    const xY = new Map;
    let KY = null;
    const eY = new Map,
      DY = new Map;

    function GY(YY) {
      const QY = new Promise(((QY, bY) => {
        const lY = new Image;
        lY.crossOrigin = "anonymous", lY.fetchPriority = "high", lY.onload = () => {
          QY(lY)
        }, lY.onerror = () => {
          bY(new Error(`A block icon's texture did not load: ${YY.slice(0,100)}`))
        }, lY.src = YY
      }));
      return (0, BY.f)(QY)
    }

    function AY(YY) {
      var QY, bY;
      oY || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${YY}`), oY = !0, null === (QY = ZY) || void 0 === QY || QY.terminate(), ZY = null, fY = null, eY.clear(), DY.clear();
      for (const lY of xY.values()) lY(null);
      xY.clear(), null === (bY = KY) || void 0 === bY || bY()
    }

    function LY() {
      return null !== fY
    }

    function mY() {
      return (0, VY.h)(), CY ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === lY.b.ios_icon_worker_v1 && (0, HY.isWebKit)()) return;
        try {
          ZY = await async function() {
            return await vY.ready(), vY.start()
          }()
        } catch (BY) {
          return void AY(`did not start (${String(BY)})`)
        }
        let YY = () => {};
        const QY = new Promise((QY => {
          YY = QY
        }));
        ZY.onmessage = QY => {
          let {
            data: bY
          } = QY;
          if ("started" === bY.type) fY = ZY, (0, VY.j)(), YY();
          else if ("failed" === bY.type) AY(`failed a draw (${bY.message})`);
          else {
            var lY;
            const YY = xY.get(bY.id);
            YY && ((0, VY.m)(), YY(bY.url), xY.delete(bY.id)), null === (lY = KY) || void 0 === lY || lY()
          }
        }, ZY.onerror = QY => {
          QY.preventDefault(), AY(`stopped (${QY.message||"its script did not load or run"})`), YY()
        };
        const bY = `did not start in ${pY/1e3} s`;
        await (0, qY.h)(QY, pY, bY).catch((() => {
          AY(bY)
        }))
      }(), CY
    }

    function PY() {
      if (null !== KY || 0 === xY.size) return;
      const YY = new Promise((YY => {
          KY = YY
        })),
        QY = `did not answer in ${yY/1e3} s`;
      (0, qY.h)(YY, yY, QY).then((() => {
        KY = null, PY()
      }), (() => {
        KY = null, AY(QY)
      }))
    }

    function rY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      YY.postMessage(QY, bY)
    }

    function jY(YY, QY, bY, lY) {
      let HY = QY.get(bY);
      return void 0 === HY && (HY = lY().then((async QY => {
        let {
          image: bY,
          request: lY
        } = QY;
        try {
          const QY = await createImageBitmap(bY);
          rY(YY, lY(QY), [QY])
        } catch (HY) {
          AY(`could not take an image (${String(HY)})`)
        }
      })), HY.catch((() => {
        QY.get(bY) === HY && QY.delete(bY)
      })), QY.set(bY, HY)), HY
    }
    async function cY(YY, QY) {
      mY();
      const bY = fY;
      if (null === bY) return null;
      if (await YY(bY), fY !== bY) return null;
      const lY = ++FY;
      return new Promise((YY => {
        xY.set(lY, YY), rY(bY, QY(lY)), PY()
      }))
    }

    function hY(YY, QY, bY) {
      return cY((QY => Promise.all([YY.top, YY.left, YY.right].map((YY => function(YY, QY) {
        return jY(YY, eY, QY, (async () => ({
          image: await GY(QY),
          request: YY => ({
            type: "texture",
            url: QY,
            bitmap: YY
          })
        })))
      }(QY, YY))))), (lY => ({
        type: "draw",
        id: lY,
        ...YY,
        size: QY,
        outlineWidth: bY
      })))
    }

    function wY(YY, QY, bY, lY) {
      return cY((bY => function(YY, QY, bY) {
        return jY(YY, DY, QY, (async () => {
          const {
            texture: YY,
            ...lY
          } = await bY();
          return {
            image: await GY(YY),
            request: YY => ({
              type: "model",
              name: QY,
              bitmap: YY,
              geometry: lY
            })
          }
        }))
      }(bY, YY, QY)), (QY => ({
        type: "drawModel",
        id: QY,
        name: YY,
        size: bY,
        outlineWidth: lY
      })))
    }
  },
  43484: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY,
      i: () => HY
    });
    const lY = 100;
    class HY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = YY
      }
      read(YY, QY, bY) {
        const lY = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          HY = Math.max(0, this.shown - Math.max(0, YY - lY) / 1500);
        if (QY) {
          YY - this.lastBreakingAt > 200 && (this.breakingSince = YY), this.lastBreakingAt = YY;
          const QY = Math.min(1, Math.max(0, bY));
          this.shown = YY - this.breakingSince < this.settleMs ? Math.min(HY, QY) : QY
        } else this.shown = HY;
        return this.lastReadAt = YY, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11846: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY
    });
    var lY = bY(1566);

    function HY(YY, QY) {
      var bY, HY;
      try {
        const bY = (0, lY.b)();
        if ("function" === typeof bY) {
          const lY = new bY(YY, QY);
          if (lY.type === YY) return lY
        }
      } catch {}
      const vY = document.createEvent("Event");
      return vY.initEvent(YY, null !== (bY = null === QY || void 0 === QY ? void 0 : QY.bubbles) && void 0 !== bY && bY, null !== (HY = null === QY || void 0 === QY ? void 0 : QY.cancelable) && void 0 !== HY && HY), vY
    }
  },
  43468: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      attachPlayGameSources: () => AH,
      playGameSources: () => GH
    });
    var lY = bY(2547),
      HY = bY(42157),
      vY = bY(7443),
      qY = bY(41137),
      BY = bY(43439),
      VY = bY(4171),
      yY = bY(2569);

    function pY(YY) {
      return (0, VY.f)(yY.c.get("_spectatorHud"), YY, yY.c.get(YY))
    }
    var ZY = bY(18),
      fY = bY(2579);
    const CY = (0, fY.k)((function() {
        var YY, QY, bY, lY;
        return {
          health: null !== (YY = pY("_health")) && void 0 !== YY ? YY : null,
          maxHealth: null !== (QY = pY("_totalMaxHealth")) && void 0 !== QY ? QY : null,
          shield: null !== (bY = pY("_shield")) && void 0 !== bY ? bY : null,
          maxShield: null !== (lY = pY("maxShield")) && void 0 !== lY ? lY : null
        }
      }), [], (0, fY.g)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      oY = [{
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

    function FY(YY, QY) {
      return oY[(YY ? 2 : 0) + (QY ? 1 : 0)]
    }
    const xY = (0, fY.k)((function() {
      var YY;
      return null !== (YY = pY("_aura")) && void 0 !== YY ? YY : null
    }), [], (0, fY.g)("_aura", "_spectatorHud"));
    const KY = (0, fY.c)("chatRemoved");
    class eY {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const bY = this.shown;
        return YY !== this.needed && (this.needed = YY, this.neededSince = QY, null === YY && (this.shown = null)), this.shown !== this.needed && QY - this.neededSince > 200 && (this.shown = this.needed), this.shown !== bY
      }
    }

    function DY(YY) {
      return [{
        translationKey: `touchKeys:${YY}`
      }]
    }
    const GY = {
      open: DY("open"),
      close: DY("close"),
      milk: DY("milk"),
      shear: DY("shear"),
      tame: DY("tame"),
      feed: DY("feed"),
      ride: DY("ride")
    };
    var AY = bY(7463),
      LY = bY(7455),
      mY = bY(43179),
      PY = bY(43192),
      rY = bY(43477),
      jY = bY(43187);
    (0, jY.k)(AY.gc.Chat, (YY => {
      if (YY.payloadKind !== LY.mc.Msgpack) return;
      const QY = function(YY) {
        if (null === YY || "object" !== typeof YY || !("content" in YY)) return null;
        const {
          chatMsgId: QY,
          worldCodeLineId: bY,
          content: lY,
          chatterEId: HY,
          chatterObjectsToReplay: vY
        } = YY;
        return {
          serverChatMsgId: null !== QY && void 0 !== QY ? QY : void 0,
          worldCodeLineId: null !== bY && void 0 !== bY ? bY : void 0,
          content: lY,
          chatterEId: void 0 === HY || null === HY ? void 0 : String(HY),
          chatterObjectsToReplay: vY
        }
      }((0, mY.b)(YY.payload));
      null !== QY && ZY.n.Rp("chat", QY, !0)
    })), (0, jY.k)(AY.gc.ChatRemoved, (YY => {
      if (YY.payloadKind === LY.mc.Msgpack) {
        const {
          chatMsgId: QY
        } = (0, mY.b)(YY.payload);
        ZY.n.Rp("chatRemoved", QY, !0)
      }
    }));
    const cY = {
      chatReceived: (hY = function(YY) {
        var QY, bY, lY;
        return {
          id: YY,
          name: null !== (QY = rY.f.getName(YY)) && void 0 !== QY ? QY : null,
          local: (0, PY.h)() === YY,
          profileEffect: null !== (bY = null === (lY = (0, rY.i)(YY)) || void 0 === lY ? void 0 : lY.profileEffect) && void 0 !== bY ? bY : null
        }
      }, (0, fY.c)("chat", (YY => {
        let {
          serverChatMsgId: QY,
          worldCodeLineId: bY,
          content: lY,
          chatterEId: HY,
          chatterObjectsToReplay: vY
        } = YY;
        return {
          serverChatMsgId: null !== QY && void 0 !== QY ? QY : null,
          worldCodeLineId: null !== bY && void 0 !== bY ? bY : null,
          content: lY,
          author: HY ? hY(HY) : null,
          hiddenFromReplay: !0 === vY
        }
      }))),
      chatRemoved: KY
    };
    var hY;
    const wY = {
      sendChatMessage(YY) {
        var QY, bY;
        let {
          vB: lY,
          channelName: HY
        } = YY;
        return null !== (QY = null === (bY = (0, qY.i)()) || void 0 === bY ? void 0 : bY.clientApi.sendChat(lY, HY)) && void 0 !== QY && QY
      }
    };
    var dY = bY(912),
      gY = bY(43147),
      zY = bY(2494);
    const iY = [0, 0, 0],
      uY = {
        codeBlockClickable(YY) {
          var QY;
          const bY = (0, qY.i)();
          if (null === bY || void 0 === bY || !bY.isSessionLive) return !1;
          const lY = bY.api;
          if (0 !== (gY.v.playerFlags(lY.apiView, 0) & gY.Od.Crouching)) return !1;
          const HY = lY.queries.directorEntity(lY.localId) >= gY.ub.BYTES ? lY.memoryData(lY.scratch(), gY.ub.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === HY) return !1;
          for (let vY = 0; vY < 3; vY++) iY[vY] = gY.ub.feet(HY, 0, vY);
          return iY[1] += gY.ub.eyeHeight(HY, 0),
            function(YY, QY, bY) {
              return (0, zY.m)(YY, QY) < bY
            }(iY, YY, null !== (QY = yY.c.get("blockReach")) && void 0 !== QY ? QY : dY.f.Xf)
        }
      },
      OY = {
        clickCodeBlock(YY) {
          var QY;
          null === (QY = (0, qY.i)()) || void 0 === QY || QY.clickCodeBlock(YY)
        }
      };
    var WY = bY(43160),
      tY = bY(43481),
      EY = bY(753);
    const UY = ["description", "label"];
    var NY = bY(7440),
      IY = bY(43171),
      sY = bY(43156),
      nY = bY(43175);

    function MY(YY) {
      if (null === YY) return null;
      const QY = [];
      for (const bY of YY) {
        const YY = Object.keys(bY)[0];
        if ("pY" === YY) {
          const {
            str: YY,
            style: lY,
            clickableUrl: HY
          } = bY.pY, vY = Object.keys(YY)[0], qY = YY[vY];
          "string" !== vY && "styledEntityName" !== vY && "styledTranslatedText" !== vY || QY.push({
            str: qY,
            style: lY,
            clickableUrl: HY
          })
        } else QY.push(bY[YY])
      }
      return QY
    }
    const aY = {
      screenPos(YY) {
        var QY, bY;
        return null !== (QY = null === (bY = (0, qY.i)()) || void 0 === bY ? void 0 : bY.renderFrame.projectWorldPosToScreenPos(YY)) && void 0 !== QY ? QY : {
          x: 0,
          y: 0
        }
      }
    };
    let XY = !1;

    function TY() {
      XY || (XY = !0, (0, jY.k)(AY.gc.ProgressBarUpdate, (YY => {
        const QY = (0, nY.f)(YY);
        (0, nY.b)(QY) && ZY.n.Rp("progressBarUpdate", QY, !0)
      })), (0, jY.k)(IY.x, (YY => {
        const QY = (0, nY.d)(IY.x, YY);
        QY && ZY.n.Rp("middleScreenBarInitiate", {
          duration: QY.lQ,
          vQ: QY.vQ,
          horizBarRemOffset: QY.qQ
        }, !0)
      })), (0, jY.k)(AY.gc.RemoveMiddleScreenBar, (() => {
        ZY.n.Rp("middleScreenBarRemove")
      })), (0, jY.k)(IY.$, (YY => {
        const QY = (0, nY.d)(IY.$, YY);
        if (QY) {
          var bY;
          const YY = QY.NY ? null === (bY = (0, qY.i)()) || void 0 === bY ? void 0 : bY.renderFrame.projectDirectionToScreenPos(QY.NY) : void 0;
          ZY.n.Rp("sendHitmarker", {
            UY: QY.UY,
            screenPos: YY
          }, !0)
        }
      })), (0, jY.k)(IY.cb, (YY => {
        const QY = (0, nY.d)(IY.cb, YY);
        if (QY) {
          const {
            id: YY,
            position: bY,
            style: lY,
            yY: HY,
            CY: vY
          } = QY;
          ZY.n.Rp("setDirectionArrow", {
            id: YY,
            position: bY,
            style: lY,
            text: MY(HY),
            CY: vY
          }, !0)
        }
      })), (0, jY.k)(IY.h, (YY => {
        const QY = (0, nY.d)(IY.h, YY);
        QY && ZY.n.Rp("clearDirectionArrow", {
          id: QY.id
        }, !0)
      })), (0, jY.k)(IY.o, (YY => {
        const QY = (0, nY.d)(IY.o, YY);
        QY && ZY.n.Rp("flyingMiddleMessage", {
          content: MY(QY.wY),
          dY: QY.dY,
          gY: QY.gY
        }, !0)
      })), (0, jY.k)(AY.gc.WorldVariation, (YY => {
        const QY = (0, nY.f)(YY);
        if ("string" === typeof QY) {
          const YY = QY === EY.g ? null : {
            message: `Currently loaded as variation: ${QY}`,
            type: "Warning"
          };
          ZY.n.Rp("showPermanentBottomMessage", YY, !0)
        }
      })), (0, jY.k)(IY.J, (YY => {
        const QY = (0, nY.d)(IY.J, YY);
        QY && function(YY, QY) {
          const {
            type: bY,
            params: lY
          } = function(YY) {
            const QY = YY.type;
            return {
              type: QY,
              params: YY[QY]
            }
          }(QY), HY = {
            ...lY
          };
          for (const vY of UY) HY[vY] && (HY[vY] = MY(HY[vY]));
          NY.d.queueQTE(YY, bY, HY).getResult().then((QY => {
            var bY;
            "boolean" === typeof QY && (null === (bY = (0, qY.i)()) || void 0 === bY || bY.send(sY.c.QteResponse, {
              qteId: YY,
              qteResponse: QY
            }))
          }))
        }(QY.id, QY.mb)
      })), (0, jY.k)(IY.U, (YY => {
        const QY = (0, nY.d)(IY.U, YY);
        "number" === typeof QY && NY.d.cancelQTE(QY)
      })), (0, jY.f)((() => {
        NY.d.reset()
      })), (0, jY.i)((() => {
        NY.d.reset()
      })), (0, jY.k)(AY.gc.EditItemCraftingRecipes, (YY => {
        const QY = (0, nY.f)(YY);
        (0, nY.b)(QY) && ZY.n.Rp("craftingRecipesEdited", {
          itemName: QY.craftingRecipeItemName,
          recipesForItem: QY.recipesForItem
        })
      })), (0, jY.k)(IY.R, (YY => {
        const QY = (0, nY.d)(IY.R, YY);
        QY && ZY.n.Rp("craftingRecipesEdited", {
          itemName: QY.Bv,
          recipesForItem: []
        })
      })))
    }
    var RY = bY(16);
    const SY = [{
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

    function JY(YY) {
      return gY.v.playerFlags(YY.api.apiView, 0)
    }
    const kY = {
        freeCamera: (0, PY.d)((YY => () => {
          const QY = YY.isSessionLive && 0 !== (JY(YY) & gY.Od.FreeCamMoves),
            bY = YY.freeCameraAllowed() && null === RY.d.get("scriptedCameraFacing");
          return SY[(bY ? 2 : 0) + (QY ? 1 : 0)]
        }), SY[0], (YY => (0, vY.t)(YY)))
      },
      YQ = {
        setFreeCameraMovesFly: YY => {
          var QY;
          null === (QY = (0, qY.i)()) || void 0 === QY || QY.setFreeCameraMovesFly(YY)
        }
      },
      QQ = {
        freeCameraPos: () => {
          const YY = (0, qY.i)();
          return null !== YY && void 0 !== YY && YY.isSessionLive && YY.renderFrame.hasView && 0 !== (JY(YY) & gY.Od.FreeCam) ? YY.renderFrame.cameraPosition : null
        }
      };
    var bQ = bY(2520);
    let lQ = !1,
      HQ = !1;

    function vQ() {
      const YY = (0, qY.i)();
      if (null === YY || void 0 === YY || !YY.isSessionLive) return void(lQ = !1);
      const QY = 0 !== (gY.v.playerFlags(YY.api.apiView, 0) & gY.Od.FreeCam);
      QY !== lQ && (lQ = QY, function(YY) {
        var QY, bY;
        const lY = (0, bQ.l)(null !== (QY = null === (bY = bQ.v.toggleFreeCam) || void 0 === bY ? void 0 : bY[0]) && void 0 !== QY ? QY : null);
        ZY.n.Rp("showBottomMessage", {
          message: `Free Camera ${YY?"Enabled":"Disabled"}${lY?` - Press ${lY} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(QY))
    }
    var qQ = bY(446),
      BQ = bY(42321);
    var VQ = bY(43484),
      yQ = bY(43486),
      pQ = bY(43190);
    const ZQ = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let fQ = "off";

    function CQ(YY) {
      var QY;
      return null === YY ? null : {
        label: null !== (QY = (0, yQ.c)(YY, "interactionPrompt")) && void 0 !== QY ? QY : null
      }
    }
    const oQ = new Map([
      [gY.xc.Open, {
        label: GY.open
      }],
      [gY.xc.Close, {
        label: GY.close
      }],
      [gY.xc.Milk, {
        label: GY.milk
      }],
      [gY.xc.Shear, {
        label: GY.shear
      }],
      [gY.xc.Tame, {
        label: GY.tame
      }],
      [gY.xc.Feed, {
        label: GY.feed
      }],
      [gY.xc.Ride, {
        label: GY.ride
      }]
    ]);
    class FQ {
      constructor() {
        this.target = ZQ, this.yq = gY.kd, this.optionName = null, this.pickaxe = new eY
      }
      read(YY) {
        var QY;
        const bY = gY.v.targetBlockId(YY.api.apiView, 0);
        bY !== this.yq && (this.yq = bY, this.optionName = bY === gY.kd ? null : `${YY.tables.getMetaInfo(bY).rootName}CrosshairText`);
        const lY = null === this.optionName ? null : null !== (QY = YY.tables.getClientOption(this.optionName)) && void 0 !== QY ? QY : null;
        this.pickaxe.update(function(YY, QY) {
          var bY, lY, HY;
          if (0 === (gY.v.playerFlags(YY.api.apiView, 0) & gY.Od.Breaking) || QY === gY.kd || 0 === QY) return null;
          const {
            tables: vY
          } = YY;
          if (!0 === vY.getClientOption("creative")) return null;
          const qY = vY.nameOfId(QY),
            BY = null === (bY = YY.items.held()) || void 0 === bY ? void 0 : bY.name,
            VY = null !== (lY = vY.getItemStat(qY, "harvestLevel")) && void 0 !== lY ? lY : 0;
          return (0, qQ.Kc)({
            blockHarvestType: vY.getDefaultItemStat(qY, "harvestType"),
            blockHarvestLevel: vY.getDefaultItemStat(qY, "harvestLevel"),
            harvestLevel: VY,
            heldToolType: void 0 === BY ? void 0 : vY.getDefaultItemStat(BY, "harvests"),
            heldToolLevel: void 0 === BY ? void 0 : vY.getDefaultItemStat(BY, "level")
          }) && null !== (HY = BQ.o[VY]) && void 0 !== HY ? HY : null
        }(YY, bY)), YY.watchPromptPick(fQ);
        const HY = "touch" === fQ ? function(YY) {
          var QY;
          const bY = YY.interactLabel;
          return bY === gY.xc.Entity ? CQ(YY.promptEntity) : bY === gY.xc.TameWith ? {
            label: (lY = YY.tables.nameOfId(YY.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: lY
            }])
          } : null !== (QY = oQ.get(bY)) && void 0 !== QY ? QY : null;
          var lY
        }(YY) : CQ(YY.promptEntity);
        return this.target = (0, fY.l)(this.target, {
          interactPrompt: HY,
          blockText: lY,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let xQ = null;
    const KQ = {
        current: () => {
          var YY, QY;
          return null !== (YY = null === (QY = xQ) || void 0 === QY ? void 0 : QY.target) && void 0 !== YY ? YY : ZQ
        },
        watch: YY => {
          let QY = null;
          const bY = (0, PY.l)((bY => {
            const lY = new FQ;
            QY = lY, xQ = lY;
            let HY = lY.read(bY);
            YY(HY);
            const qY = (0, vY.x)((() => {
              const QY = lY.read(bY);
              QY !== HY && (HY = QY, YY(QY))
            }));
            return () => {
              qY(), bY.watchPromptPick("off")
            }
          }));
          return () => {
            bY(), xQ === QY && (xQ = null)
          }
        }
      },
      eQ = new VQ.i(VQ.e);
    const DQ = {
        health: CY,
        aura: xY,
        hotbar: pQ.c.states.hotbar,
        heldItemAim: pQ.c.states.heldItemAim,
        crouching: (0, PY.d)((YY => function(YY) {
          const QY = () => 0 !== (gY.v.playerFlags(YY.apiView, 0) & gY.Od.Crouching);
          return {
            current: QY,
            watch(YY) {
              let bY = QY();
              return (0, vY.t)((() => {
                const lY = QY();
                lY !== bY && (bY = lY, YY(lY))
              }))
            }
          }
        }(YY.api).current), !1, (YY => (0, vY.t)(YY))),
        flight: (0, PY.d)((YY => () => function(YY) {
          const QY = gY.v.playerFlags(YY.apiView, 0);
          return FY(0 !== (QY & gY.Od.CanFly), 0 !== (QY & gY.Od.Flying))
        }(YY.api)), FY(!1, !1), (YY => (0, vY.t)(YY))),
        gliderBoostFuel: (0, PY.d)((YY => () => gY.v.gliderBoostFuel(YY.api.apiView, 0)), 0, (YY => (0, vY.t)(YY))),
        crosshairTarget: KQ
      },
      GQ = {
        hotbarSlotRequested: pQ.c.events.hotbarSlotRequested,
        hotbarScrolled: pQ.c.events.hotbarScrolled,
        numberKeyPressed: pQ.c.events.numberKeyPressed,
        shotDamageToShow: (AQ = YY => !0 === (0, yQ.c)(YY, "showDamageAmounts"), {
          watch: YY => (0, ZY.p)("shotPlayer", (QY => {
            let {
              playerId: bY,
              damage: lY,
              wasCrit: HY,
              distance: vY
            } = QY;
            AQ(bY) && YY({
              damage: lY,
              wasCrit: HY,
              distance: vY
            })
          }))
        })
      };
    var AQ;
    const LQ = {
        selectHotbarSlot: pQ.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: YY => {
          fQ = YY
        }
      },
      mQ = {
        momentumFrac: function() {
          var YY, QY, bY;
          const lY = (0, qY.i)(),
            HY = null === lY || void 0 === lY || null === (YY = lY.items.held()) || void 0 === YY || null === (QY = YY.attributes) || void 0 === QY || null === (bY = QY.customAttributes) || void 0 === bY ? void 0 : bY.enchantments;
          if (null === lY || null === HY || void 0 === HY || !HY.Momentum) return eQ.reset(), 0;
          const vY = lY.api.apiView,
            BY = 0 !== (gY.v.playerFlags(vY, 0) & gY.Od.Breaking);
          return eQ.read(performance.now(), BY, gY.v.momentumFrac(vY, 0))
        }
      };
    var PQ = bY(43150);
    const rQ = {
      lobbyManage(YY) {
        var QY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.send(sY.c.LobbyManage, YY)
      }
    };
    var jQ = bY(769),
      cQ = bY(41476),
      hQ = bY(11927),
      wQ = bY(2092),
      dQ = bY(4127),
      gQ = bY(7471);
    let zQ = !1;

    function iQ(YY) {
      zQ = YY
    }

    function uQ() {
      "inGame" !== RY.d.get("gameState") || (0, wQ.w)() || ZY.n.Rp("ctrlCrouchWithoutFullscreen")
    }
    let OQ = !1;
    const WQ = {
        OpenEmoteWheel: () => {
          iQ(!0), OQ = !0, queueMicrotask((() => {
            OQ && (OQ = !1, ZY.n.Rp("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          ZY.n.Rp("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, cQ.e)() || ZY.n.Rp("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, cQ.e)() || ZY.n.Rp("XKeyPressed")
        },
        CtrlCrouch: uQ,
        "primary-fire": () => {
          ZY.n.Rp("mouseState", {
            PB: jQ.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          ZY.n.Rp("mouseState", {
            PB: jQ.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          ZY.n.Rp("mouseState", {
            PB: jQ.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      tQ = {
        OpenEmoteWheel: () => {
          iQ(!1), OQ ? (OQ = !1, (0, hQ.c)() || ZY.n.Rp("requestEmoteWheelHoldOpen")) : ZY.n.Rp("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: uQ,
        "primary-fire": () => {
          ZY.n.Rp("mouseState", {
            PB: jQ.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          ZY.n.Rp("mouseState", {
            PB: jQ.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          ZY.n.Rp("mouseState", {
            PB: jQ.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let EQ = !1;

    function UQ() {
      EQ || (EQ = !0, (0, gQ.h)((YY => {
        if ((0, HY.e)()) return;
        const QY = (0, gQ.e)(YY) ? "primary-fire" : YY.action;
        var bY;
        if (YY.down) {
          if (0 === (YY.flags & dQ.d.Synthetic)) {
            var lY;
            null === (lY = WQ[QY]) || void 0 === lY || lY.call(WQ)
          }
        } else null === (bY = tQ[QY]) || void 0 === bY || bY.call(tQ)
      })))
    }
    var NQ = bY(438),
      IQ = bY(1393),
      sQ = bY(105),
      nQ = bY(4210),
      MQ = bY(29),
      aQ = bY(43296),
      XQ = bY(1765),
      TQ = bY(4148);
    let RQ = !1;
    const SQ = {
      sendCodeCollab(YY) {
        var QY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.send(sY.c.CodeCollab, (0, sY.o)(YY), (0, TQ.i)(YY))
      }
    };
    var JQ = bY(11835),
      kQ = bY(11846);
    let Yb = null,
      Qb = !1,
      bb = null;

    function lb() {
      return "inGame" === RY.d.get("gameState") && !(0, cQ.e)()
    }
    const Hb = {
        OpenInventory: YY => {
          (0, wQ.K)(YY, "inventory", (0, PQ.q)())
        },
        OpenShop: YY => {
          Yb && lb() && (0, wQ.O)(YY, NQ.n.SHOP, !Yb.shopIsEmpty(yY.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: YY => {
          var QY, bY;
          lb() && (0, wQ.Q)(YY, (0, JQ.c)({
            lobbyLeaderboardInfo: yY.c.get("lobbyLeaderboardInfo"),
            lobbyManage: yY.c.get("lobbyManage")
          }), null !== (QY = null === (bY = Yb) || void 0 === bY ? void 0 : bY.getClientGameLeaderboardKey()) && void 0 !== QY ? QY : null)
        },
        OpenTasksAndLeaderboard: YY => {
          var QY;
          const bY = null === (QY = Yb) || void 0 === QY ? void 0 : QY.getClientGameMapKey();
          bY ? (0, wQ.S)(YY, !0, bY) : (0, wQ.K)(YY, "retentionFeatures", !(!yY.c.get("_tasks") && !yY.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: nQ.f,
        OpenCodeEditor: YY => {
          lb() && function(YY) {
            const QY = (0, qY.i)(),
              bY = null !== QY && void 0 !== QY && QY.isSessionLive ? QY.api : null,
              lY = bY ? bY.PD(bY.localId) : null;
            (0, wQ.T)(YY, null !== lY && (0, TQ.g)((0, XQ.e)()), (() => {
              (0, TQ.k)(lY, "key")
            }))
          }(YY)
        },
        HideUi: () => {
          ZY.n.Rp("showUi", !1)
        }
      },
      vb = {
        HideUi: () => {
          ZY.n.Rp("showUi", !0)
        }
      };

    function qb() {
      Qb || (Qb = !0, bY.e(205).then((() => bY(65423))).then((YY => {
        Yb = YY
      }), (YY => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", YY)
      })), (0, aQ.o)((YY => {
        YY || !(0, aQ.d)() || (0, sQ.isMobile)() || !MQ.k.getItem("disableFullscreen") || (0, wQ.w)() || IQ.c.openEscMenu()
      })), (0, gQ.h)((YY => {
        let {
          action: QY,
          down: bY,
          press: lY
        } = YY;
        var vY, qY;
        (0, HY.e)() || (bY ? null === (vY = Hb[QY]) || void 0 === vY || vY.call(Hb, function(YY) {
          var QY;
          if (0 === YY || (null === (QY = bb) || void 0 === QY ? void 0 : QY.press) !== YY) {
            const QY = {
              press: YY,
              event: (0, kQ.b)("inputAction")
            };
            bb = QY, queueMicrotask((() => {
              bb === QY && (bb = null)
            }))
          }
          return bb.event
        }(lY)) : null === (qY = vb[QY]) || void 0 === qY || qY.call(vb))
      })))
    }

    function Bb(YY) {
      let {
        taskId: QY,
        progress: bY
      } = YY;
      const lY = yY.c.get("_tasks");
      null !== lY && void 0 !== lY && lY[QY] && yY.c.apply({
        _tasks: {
          ...lY,
          [QY]: {
            ...lY[QY],
            progress: bY
          }
        }
      })
    }
    ZY.n.subscribe("clientTaskProgress", (YY => {
      Bb(YY)
    }));
    var Vb = bY(425),
      yb = bY(124),
      pb = bY(1760),
      Zb = bY(1968),
      fb = bY(41448);
    var Cb = bY(1776),
      ob = bY(1574);
    const Fb = new Map;

    function xb() {
      ZY.n.Rp("clearUiRequests");
      for (const YY of Fb.values()) YY.tearDownNotification();
      Fb.clear()
    }
    const Kb = {
      completeTask(YY) {
        var QY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.send(sY.c.CompleteTask, (0, sY.p)(YY))
      },
      setServerCookie(YY) {
        var QY;
        let {
          key: bY,
          value: lY
        } = YY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.send(sY.c.GeneralCookieSet, (0, sY.x)({
          Zq: bY,
          fq: lY
        }))
      },
      achievementRequest(YY) {
        var QY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.send(sY.c.AchievementRequest, (0, sY.e)(JSON.stringify(YY)))
      },
      answerUiRequest(YY) {
        var QY;
        let {
          id: bY,
          zV: lY
        } = YY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.send(sY.c.UiRequestResp, (0, sY.Y)({
          EB: bY,
          UB: lY,
          NB: 5
        }))
      },
      chooseRewardedAd(YY) {
        var QY;
        let {
          id: bY,
          zV: lY
        } = YY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.send(sY.c.UiRequestResponded, (0, sY.U)({
          id: bY,
          zV: lY
        }))
      },
      requestLeaderboard(YY) {
        var QY;
        let {
          category: bY,
          timeframe: lY,
          seeTop: HY
        } = YY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.send(sY.c.LeaderboardRequest, {
          category: bY,
          timeframe: lY,
          seeTop: HY
        })
      }
    };
    let eb = !1;

    function Db() {
      eb || (eb = !0, (0, jY.k)(IY.m, (YY => {
        const QY = (0, nY.d)(IY.m, YY);
        "string" === typeof QY && Promise.resolve().then((() => bY(5072))).then((YY => {
          let {
            onCosmeticPackGranted: bY
          } = YY;
          bY(QY)
        }))
      })), (0, jY.k)(IY.bb, (YY => {
        const QY = (0, nY.d)(IY.bb, YY);
        "number" === typeof QY && ZY.n.Rp("serverUpdating", Date.now() + QY, !0)
      })), (0, jY.k)(IY.G, (YY => {
        const QY = (0, nY.d)(IY.G, YY);
        if ((0, nY.b)(QY)) {
          const {
            vY: YY,
            qY: bY
          } = QY;
          ! function(YY) {
            let {
              vY: QY,
              qY: bY
            } = YY;
            const lY = null !== QY && void 0 !== QY ? QY : (0, XQ.e)().gameNameWithVariation;
            (0, Vb.A)(lY) && ((0, fb.m)(), (0, pb.mb)((() => {
              console.log("Received matchmaking order from game server to game", QY), (0, RY.l)("inGameReplay"), (0, Zb.navigatePreserveSearch)((0, yb.b)(lY, null !== bY && void 0 !== bY ? bY : void 0))
            }), "video_start"))
          }({
            vY: "string" === typeof YY ? YY : null,
            qY: "string" === typeof bY ? bY : null
          })
        }
      })), (0, jY.k)(AY.gc.NewUiRequest, (YY => {
        const QY = (0, nY.f)(YY);
        (0, nY.b)(QY) && "number" === typeof QY.id && (0, nY.b)(QY.clientParameters) && function(YY, QY) {
          ZY.n.Rp("newUiRequest", {
            id: YY,
            clientParameters: QY
          }, !0)
        }(QY.id, QY.clientParameters)
      })), (0, jY.k)(IY.W, (YY => {
        const QY = (0, nY.d)(IY.W, YY);
        "number" === typeof QY && function(YY) {
          ZY.n.Rp("removeUiRequest", YY, !0);
          const QY = Fb.get(YY);
          QY && (QY.tearDownNotification(), Fb.delete(YY))
        }(QY)
      })), (0, jY.i)(xb), (0, jY.k)(AY.gc.UiRequestPopup, (YY => {
        const QY = (0, nY.f)(YY);
        if ((0, nY.b)(QY) && "number" === typeof QY.id && ("string" === typeof QY.text || (0, nY.b)(QY.text) && "string" === typeof QY.text.translationKey)) {
          const YY = QY.id;
          ! function(YY, QY, bY, HY) {
            const vY = "string" === typeof QY ? {
                translationKey: QY
              } : QY,
              qY = Cb.NotificationProvider.showPromptPopup({
                title: vY.translationKey,
                textOpts: {
                  title: (0, ob.k)(vY.params, lY.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                destructive: bY,
                unlockPointerKey: "uiRequestPopup"
              });
            Fb.set(YY, qY), qY.getResult().then((QY => {
              Fb.delete(YY), "notificationTornDown" !== QY && HY(QY)
            }))
          }(YY, QY.text, !0 === QY.destructive, (QY => {
            Kb.answerUiRequest({
              id: YY,
              zV: QY
            })
          }))
        }
      })), (0, jY.k)(AY.gc.TopRightHelper, (YY => {
        const QY = (0, nY.f)(YY);
        void 0 !== QY && ZY.n.Rp("TopRightHelper", QY, !0)
      })), (0, jY.k)(AY.gc.TaskProgress, (YY => {
        const QY = (0, nY.f)(YY);
        (0, nY.b)(QY) && "string" === typeof QY.taskId && "number" === typeof QY.progress && Bb({
          taskId: QY.taskId,
          progress: QY.progress
        })
      })))
    }
    const Gb = dY.f.nf / 2,
      Ab = [Gb, -Gb, -Gb, -Gb, Gb, Gb, -Gb, Gb],
      Lb = [0, 0, 0];

    function mb(YY, QY, bY) {
      for (let lY = 0; lY < YY.length; lY += 2)
        if (YY[lY] === QY && YY[lY + 1] === bY) return !0;
      return !1
    }
    const Pb = {
      blocksStandingOn: function() {
        const YY = (0, qY.i)();
        if (null === YY) return [];
        const {
          api: QY,
          chunks: bY,
          tables: lY
        } = YY;
        if (!QY.readPosition(QY.localId, Lb)) return [];
        const [HY, vY, BY] = Lb, VY = Math.ceil(vY) - 1, yY = [], pY = [];
        for (let qY = 0; qY < Ab.length; qY += 2) {
          const YY = HY + Ab[qY],
            QY = BY + Ab[qY + 1];
          if (Number.isInteger(YY) || Number.isInteger(QY)) continue;
          const vY = Math.floor(YY),
            ZY = Math.floor(QY);
          if (mb(pY, vY, ZY)) continue;
          const fY = bY.yq(vY, VY, ZY);
          lY.isSolidBlockId(fY) && (pY.push(vY, ZY), yY.push(lY.nameOfId(fY)))
        }
        return yY
      },
      dropAhead: function() {
        const YY = (0, qY.i)();
        return null !== YY && 0 !== (gY.v.playerFlags(YY.api.apiView, 0) & gY.Od.DropAhead)
      }
    };
    var rb = bY(41990),
      jb = bY(43268),
      cb = bY(38704),
      hb = bY(43195);
    const wb = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      db = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function gb() {
      const YY = new Set;
      return {
        add: QY => (YY.add(QY), () => {
          YY.delete(QY)
        }),
        fire() {
          for (const QY of YY) QY()
        }
      }
    }
    const zb = Object.freeze([]);

    function ib(YY, QY) {
      let bY, {
        rereads: lY,
        followLocalId: HY
      } = QY;
      const qY = () => (bY = (0, fY.l)(bY, YY()), bY);
      return {
        current: qY,
        watch(YY) {
          const QY = (0, rY.d)((QY => {
            lY(QY) && YY(qY())
          }));
          if (!HY) return QY;
          let bY = (0, PY.h)();
          const BY = (0, vY.x)((() => {
            const QY = (0, PY.h)();
            QY !== bY && (bY = QY, YY(qY()))
          }));
          return () => {
            QY(), BY()
          }
        }
      }
    }
    const ub = {
        players: ib((function() {
          const YY = rY.f.ids(),
            QY = {};
          for (const vY of YY) {
            var bY, lY, HY;
            QY[vY] = {
              name: null !== (bY = rY.f.getName(vY)) && void 0 !== bY ? bY : null,
              ranks: null !== (lY = rY.f.getSetting(vY, "ranks")) && void 0 !== lY ? lY : zb,
              cosmetics: null !== (HY = (0, rY.i)(vY)) && void 0 !== HY ? HY : null
            }
          }
          return {
            ids: YY,
            byId: QY,
            localId: (0, PY.h)()
          }
        }), {
          rereads: YY => "roster" !== YY.kind || YY.members || YY.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: ib((function() {
          const YY = {};
          for (const HY of rY.f.ids()) {
            var QY, bY, lY;
            YY[HY] = {
              colour: null !== (QY = rY.f.getSetting(HY, "colorInLobbyLeaderboard")) && void 0 !== QY ? QY : null,
              values: null !== (bY = rY.f.getSetting(HY, "lobbyLeaderboardValues")) && void 0 !== bY ? bY : null,
              tags: null !== (lY = rY.f.getSetting(HY, "lobbyLeaderboardTags")) && void 0 !== lY ? lY : null
            }
          }
          return YY
        }), {
          rereads: function(YY) {
            if ("roster" !== YY.kind) return "reset" === YY.kind;
            const {
              members: QY,
              settings: bY
            } = YY;
            return QY || bY.has("colorInLobbyLeaderboard") || bY.has("lobbyLeaderboardValues") || bY.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Ob = {
        cosmeticsUpdated: {
          watch: YY => (0, rY.d)((QY => {
            if ("cosmetics" !== QY.kind) return;
            const bY = (0, PY.h)();
            YY(QY.updates.map((YY => {
              let {
                kb: QY,
                Yl: lY,
                Ql: HY
              } = YY;
              return {
                local: QY === bY,
                Yl: lY,
                Ql: HY
              }
            })))
          }))
        }
      };
    var Wb = bY(5628),
      tb = bY(2297),
      Eb = bY(1263),
      Ub = bY(43359);
    let Nb = !1,
      Ib = null;
    var sb = bY(38421);
    const nb = {
      setShopOpen(YY) {
        var QY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.send(sY.c.ShopMenuChanged, (0, sY.R)(YY))
      },
      buyShopItem(YY) {
        var QY;
        let {
          categoryKey: bY,
          itemKey: lY,
          userInput: HY
        } = YY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.send(sY.c.ItemBought, {
          categoryKey: bY,
          itemKey: lY,
          shopVersion: yY.c.get("_shopVersion"),
          userInput: HY
        })
      },
      saveBedwarsQuickBuy(YY) {
        var QY;
        let {
          pins: bY
        } = YY;
        null === (QY = (0, qY.i)()) || void 0 === QY || QY.clientApi.sendMessageToServer(sb.d, {
          bedwarsQuickBuyPins: bY
        })
      }
    };
    let Mb = !1;
    var ab = bY(7484);
    const Xb = dQ.x.LookFrozen | dQ.x.ClicksSuppressed;

    function Tb(YY, QY) {
      var bY;
      null !== (bY = (0, qY.i)()) && void 0 !== bY && bY.send(YY, QY) || console.warn(`[bloxd-wasm-client] message ${YY} not sent: no live game or the core's command ring is full`)
    }(0, jY.k)(IY.eb, (YY => {
      const QY = (0, nY.d)(IY.eb, YY);
      void 0 !== QY && ZY.n.Rp("setDiscordReportKey", QY)
    }));
    const Rb = {
      ignorePlayer(YY) {
        Tb(sY.c.IgnoreUser, (0, sY.A)({
          Mq: YY
        }))
      },
      reportPlayer(YY) {
        let {
          playerId: QY,
          chatMsgId: bY,
          contextChatMsgIds: lY,
          policy: HY,
          details: vY
        } = YY;
        Tb(sY.c.UserReport, (0, sY.eb)({
          zB: QY,
          iB: bY,
          policy: HY,
          uB: vY,
          OB: lY
        }))
      },
      reportWorldCodeChat(YY) {
        let {
          chatMsgId: QY,
          policy: bY,
          details: lY
        } = YY;
        Tb(sY.c.UserReport, (0, sY.eb)({
          zB: "",
          iB: QY,
          policy: bY,
          uB: lY,
          OB: []
        }))
      },
      requestDiscordReportKey(YY) {
        Tb(sY.c.ReqDiscordReportKey, (0, sY.K)(YY))
      },
      reportLobbyOrGame(YY) {
        let {
          target: QY,
          policy: bY,
          details: lY
        } = YY;
        "customGame" === QY ? Tb(sY.c.CustomGameReport, (0, sY.r)({
          policy: bY,
          uB: lY
        })) : Tb(sY.c.LobbyReport, (0, sY.D)({
          policy: bY,
          uB: lY
        }))
      },
      updateMyCosmetic(YY) {
        Tb(sY.c.UpdateMyCosmetic, (0, sY.db)(YY))
      },
      holdEmoteWheel(YY) {
        !YY || zQ ? (0, ab.f)(Xb, YY ? Xb : 0) : ZY.n.Rp("requestEmoteWheelHoldRelease")
      }
    };
    var Sb = bY(43493),
      Jb = bY(12541);
    const kb = [0, 0, 0],
      Yl = [0, 0, 0],
      Ql = [0, 0, 0],
      bl = {
        blockAtViewPoint(YY) {
          let {
            x: QY,
            y: bY
          } = YY;
          const lY = (0, qY.i)();
          if (null === lY || void 0 === lY || !lY.renderFrame.hasView) return null;
          const {
            renderFrame: HY,
            clientApi: vY,
            api: BY
          } = lY;
          let VY = 0;
          return function(YY, QY, bY, lY, HY, vY) {
            const qY = [Math.floor(QY[0]), Math.floor(QY[1]), Math.floor(QY[2])],
              BY = [0, 0, 0],
              VY = [1 / 0, 1 / 0, 1 / 0],
              yY = [1 / 0, 1 / 0, 1 / 0];
            for (let fY = 0; fY < 3; fY++) BY[fY] = Math.sign(bY[fY]), 0 !== BY[fY] && (yY[fY] = Math.abs(1 / bY[fY]), VY[fY] = (qY[fY] + (BY[fY] > 0 ? 1 : 0) - QY[fY]) / bY[fY]);
            let pY = 0,
              ZY = Math.abs(bY[0]) > Math.abs(bY[1]) ? 0 : 1;
            for (Math.abs(bY[2]) > Math.abs(bY[ZY]) && (ZY = 2); pY <= lY;) {
              if (YY(qY[0], qY[1], qY[2])) return HY[0] = qY[0], HY[1] = qY[1], HY[2] = qY[2], vY[0] = 0, vY[1] = 0, vY[2] = 0, vY[ZY] = -BY[ZY], !0;
              ZY = VY[0] < VY[1] ? 0 : 1, VY[2] < VY[ZY] && (ZY = 2), pY = VY[ZY], qY[ZY] += BY[ZY], VY[ZY] += yY[ZY]
            }
            return !1
          }(((YY, QY, bY) => (VY = vY.getBlockId(YY, QY, bY), 0 !== VY)), HY.cameraPosition, function(YY, QY, bY, lY) {
            const HY = 2 * QY - 1,
              vY = 1 - 2 * bY,
              qY = YY(0) - HY * YY(3),
              BY = YY(4) - HY * YY(7),
              VY = YY(8) - HY * YY(11),
              yY = YY(1) - vY * YY(3),
              pY = YY(5) - vY * YY(7),
              ZY = YY(9) - vY * YY(11);
            lY[0] = BY * ZY - VY * pY, lY[1] = VY * yY - qY * ZY, lY[2] = qY * pY - BY * yY;
            const fY = lY[0] * YY(3) + lY[1] * YY(7) + lY[2] * YY(11) < 0 ? -1 : 1,
              CY = Math.hypot(lY[0], lY[1], lY[2]) * fY;
            return lY[0] /= CY, lY[1] /= CY, lY[2] /= CY, lY
          }((YY => gY.v.viewProj(BY.apiView, 0, YY)), QY, bY, kb), 128, Yl, Ql) ? {
            pos: [Yl[0], Yl[1], Yl[2]],
            normal: [Ql[0], Ql[1], Ql[2]],
            name: (0, Jb.e)(VY)
          } : null
        }
      },
      ll = {
        setBlockHighlight(YY) {
          var QY;
          null === (QY = (0, qY.i)()) || void 0 === QY || QY.setBlockHighlight(YY)
        }
      };
    var Hl = bY(2561),
      vl = bY(43500),
      ql = bY(43336),
      Bl = bY(43506),
      Vl = bY(2681),
      yl = bY(945);
    const pl = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      Zl = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * pl.fallbackRem,
        asked: new Set
      },
      fl = 2e3,
      Cl = 4;
    let ol = [],
      Fl = !1,
      xl = !1,
      Kl = !1;
    const el = new Set,
      Dl = [];
    let Gl = 0,
      Al = null;

    function Ll() {
      return Fl && (0, vl.f)()
    }

    function ml() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lY.gameBridge.latest("inventory");
      if (Kl && !xl) {
        for (const bY of YY.player) {
          var QY;
          if (null !== bY) Pl(null !== (QY = bY.icon) && void 0 !== QY ? QY : bY.name, pl)
        }
        for (const YY of [...gY.M, ...ol]) Pl(YY, Zl);
        jl()
      }
    }

    function Pl(YY, QY) {
      QY.asked.has(YY) || el.has(YY) || ("model" === lY.gameBridge.lookup("itemIcon", YY).kind ? (QY.asked.add(YY), Dl.push({
        name: YY,
        slot: QY
      })) : el.add(YY))
    }

    function rl(YY) {
      ol = YY, ml()
    }

    function jl() {
      !Kl || xl || null !== Al || 0 === Dl.length || Gl >= Cl || (Al = (0, yl.d)((() => {
        Al = null;
        const YY = Dl.shift();
        void 0 !== YY && Kl && (Gl++, async function(YY, QY) {
          var bY, HY;
          if (await (0, vl.j)(), !Kl) return void QY.asked.delete(YY);
          if (!(0, vl.f)()) return void(xl = !0);
          const vY = window.devicePixelRatio,
            qY = null !== (bY = null === (HY = document.querySelector(QY.icon)) || void 0 === HY ? void 0 : HY.getBoundingClientRect().width) && void 0 !== bY ? bY : 0,
            BY = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            VY = Math.round((qY > 0 ? qY : QY.fallbackRem * BY) * vY);
          try {
            await lY.gameBridge.query("blockIcon", {
              name: YY,
              size: VY,
              lineWidth: (0, Vl.d)(vY)
            }) || QY.asked.delete(YY)
          } catch {
            QY.asked.delete(YY)
          }
        }(YY.name, YY.slot).finally((() => {
          Gl--, jl()
        })), jl())
      }), {
        timeoutMs: fl
      }))
    }
    var cl = bY(40981),
      hl = bY(43508),
      wl = bY(43515),
      dl = bY(5916),
      gl = bY(5922);
    let zl = null,
      il = null;

    function ul(YY) {
      const QY = YY.startsWith(gl.j),
        [bY, lY = bY, HY = bY] = (QY ? YY.slice(gl.j.length) : YY).split(gl.f);
      return {
        top: bY,
        left: lY,
        right: HY,
        half: QY
      }
    }

    function Ol(YY) {
      const QY = null === zl ? void 0 : (0, dl.c)(YY),
        bY = void 0 === QY ? 0 : zl.codes[QY];
      return 0 === bY ? void 0 : zl.pool[bY - 1]
    }
    var Wl = bY(5912);
    let tl = null,
      El = null;
    let Ul = null,
      Nl = null;

    function Il(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = Nl) || void 0 === bY ? void 0 : bY.drawnBlockModelIconUrl(YY)) && void 0 !== QY ? QY : null
    }
    var sl = bY(40960),
      nl = bY(40974);
    const Ml = "item:";
    let al = null,
      Xl = null,
      Tl = null,
      Rl = null,
      Sl = !1,
      Jl = !1;

    function kl() {
      return Jl || (Jl = !0, (Ul ??= bY.e(4).then((() => bY(65454))).then((YY => (Nl = YY, !0)), (YY => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", YY), !1))), Ul).then((YY => {
        YY && (0, Hl.c)()
      }))), Tl ??= Promise.all([(0, Wl.e)(), (il ??= bY.e(1).then((() => bY(65440))).then((YY => {
        let {
          BLOCK_FACE_RUNS: QY,
          BLOCK_FACES: bY,
          MAX_FACE_ITEM_ID: lY
        } = YY;
        zl = {
          codes: (0, gl.w)(QY, lY + 1),
          pool: bY.split(gl.r).map(ul)
        }
      }), (YY => {
        throw il = null, YY
      })), il), (0, nl.f)(), bY.e(273).then((() => bY(38412)))]).then((YY => {
        let [, , QY, bY] = YY;
        QY.followBundledTextures(), al = QY, Xl = bY, (0, Hl.c)()
      }), (YY => {
        Tl = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", YY)
      })), Tl
    }

    function YH(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = (0, sl.i)()) || void 0 === bY ? void 0 : bY.textureUrl(YY)) && void 0 !== QY ? QY : al.itemSpriteUrl(YY)
    }

    function QH(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = (0, sl.i)()) || void 0 === bY ? void 0 : bY.textureUrl(YY)) && void 0 !== QY ? QY : al.blockTextureUrl(YY)
    }

    function bH(YY) {
      var QY;
      return null !== (QY = (0, Wl.d)(YY)) && void 0 !== QY ? QY : YY
    }

    function lH(YY) {
      const QY = (0, sl.i)();
      return null !== QY && (null !== QY.textureUrl(bH(YY)) || function(YY) {
        var QY, bY;
        return null !== (QY = null === (bY = Nl) || void 0 === bY ? void 0 : bY.blockModelIconModels(YY)) && void 0 !== QY ? QY : [YY]
      }(YY).some((YY => null !== QY.modelUrl(YY))))
    }

    function HH(YY, QY) {
      var bY, lY, HY;
      return null !== (bY = null !== (lY = null !== (HY = QH(YY)) && void 0 !== HY ? HY : null === QY || void 0 === QY ? void 0 : QY.rotated[YY]) && void 0 !== lY ? lY : null === QY || void 0 === QY ? void 0 : QY.animated[YY]) && void 0 !== bY ? bY : al.notFoundUrl()
    }

    function vH(YY) {
      return void 0 !== (0, dl.c)(YY) ? YY : /^[1-9][0-9]*$/.test(YY) ? (0, dl.g)(Number(YY)) : void 0
    }

    function qH(YY) {
      var QY;
      if (YY.startsWith(Ml)) {
        var bY;
        const QY = (0, Wl.d)(YY.slice(5));
        return null !== (bY = void 0 === QY ? null : YH(QY)) && void 0 !== bY ? bY : al.notFoundUrl()
      }
      return null !== (QY = al.particleUrl(YY)) && void 0 !== QY ? QY : al.notFoundUrl()
    }

    function BH(YY, QY) {
      return "StairsBlock" === YY ? YY : QY ? "SlabBlock" : "CubeBlock"
    }
    const VH = {
        async blockIcon(YY) {
          var QY;
          let {
            name: lY,
            size: HY,
            lineWidth: vY
          } = YY;
          await kl();
          const qY = null !== (QY = vH(lY)) && void 0 !== QY ? QY : lY,
            BY = function(YY, QY, bY) {
              return null !== Nl && Nl.hasBlockModelIcon(YY) ? Nl.getBlockModelIconUrl(YY, QY, bY) : null
            }(qY, HY, vY);
          if (null !== BY) return BY;
          const VY = Ol(qY),
            yY = (0, dl.c)(qY),
            pY = void 0 === yY || null === Xl ? void 0 : Xl.itemTypeNameOf(yY);
          if (null === al || void 0 === VY) return "";
          const ZY = [VY.top, VY.left, VY.right].some((YY => null === QH(YY))),
            fY = ZY ? await (Rl ??= bY.e(10).then((() => bY(38768))).then((YY => (Sl && (Sl = !1, (0, Hl.c)()), {
              rotated: YY.rotatedBlockTextures,
              animated: YY.animatedBlockTextures
            })), (YY => (Rl = null, Sl = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", YY), null))), Rl) : null;
          if (ZY && null === fY) return "";
          const CY = {
              top: HH(VY.top, fY),
              left: HH(VY.left, fY),
              right: HH(VY.right, fY),
              itemType: BH(pY, VY.half)
            },
            oY = (0, sl.h)(),
            FY = 0 === oY ? qY : `${qY}#${oY}`;
          return (await (tl ??= bY.e(2).then((() => bY(65448))).then((YY => (El = YY, YY)), (YY => {
            throw tl = null, YY
          })), tl)).drawBlockIconUrl(FY, HY, vY, (() => CY))
        }
      },
      yH = {
        itemIcon: function(YY) {
          var QY, bY, HY, vY;
          if (null === al) return kl(), lY.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(YY);
          if ((0, hl.g)(YY)) return {
            kind: "icon",
            url: null !== (bY = null !== (HY = null === (vY = (0, sl.i)()) || void 0 === vY ? void 0 : vY.textureUrl(YY)) && void 0 !== HY ? HY : al.ingameIconUrl(YY)) && void 0 !== bY ? bY : al.notFoundUrl()
          };
          if (YY.startsWith(hl.d)) return {
            kind: "icon",
            url: qH(YY.slice(hl.d.length))
          };
          if (0 === (0, dl.h)()) return (0, wl.e)(), lY.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(YY);
          const qY = null !== (QY = vH(YY)) && void 0 !== QY ? QY : YY,
            BY = (0, dl.c)(qY),
            VY = void 0 === BY ? void 0 : Xl.itemTypeNameOf(BY);
          if (void 0 !== Ol(qY)) return {
            kind: "drawnBlock"
          };
          const yY = function(YY) {
            var QY;
            return null !== (QY = YH(bH(YY))) && void 0 !== QY ? QY : al.notFoundUrl()
          }(qY);
          if (function(YY) {
              return null !== Nl && Nl.hasBlockModelIcon(YY)
            }(qY) && !lH(qY)) return {
            kind: "model",
            url: yY,
            drawn: Il(qY)
          };
          if ("Gun" === VY) return {
            kind: "gun",
            url: yY
          };
          if (void 0 !== BY && "GrayscaleArmour" === Xl.itemTypeOf(BY) || Object.hasOwn(cl.d, qY)) {
            var pY;
            const QY = null !== (pY = (0, cl.e)(YY)) && void 0 !== pY ? pY : (0, cl.e)(qY);
            if (QY) return {
              kind: "item",
              url: yY,
              tint: QY
            }
          }
          return {
            kind: "item",
            url: yY
          }
        },
        hasIcon: function(YY) {
          return void 0 !== vH(YY) || (0, hl.g)(YY) || YY.startsWith(hl.d)
        },
        isItemName: function(YY) {
          return void 0 !== vH(YY)
        }
      };

    function pH() {
      (0, lY.installPageSources)({
        commands: {
          ...lY.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: ql.m,
          prewarmCreativeIcons: rl
        },
        queries: VH,
        lookups: {
          ...lY.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...yH,
          lG: ql.f,
          drawCallStats: Bl.g,
          iconsDrawAhead: Ll
        }
      }), (0, Hl.c)(), kl(), (0, sQ.isWebKit)() || (0, vl.j)(), Fl || (Fl = !0, ZY.n.subscribe("gameJoined", (() => {
        var YY;
        Kl = !1, null === (YY = Al) || void 0 === YY || YY(), Al = null;
        for (const {
            name: QY,
            slot: bY
          }
          of Dl.splice(0)) bY.asked.delete(QY)
      })), ZY.n.subscribe("gamePlayable", (() => {
        Kl = !0, ml()
      })), lY.gameBridge.subscribe("inventory", ml), lY.gameBridge.subscribe("itemIconsVersion", (() => {
        el.clear(), ml()
      })))
    }
    var ZH = bY(722),
      fH = bY(43518);

    function CH(YY) {
      return YY.map(Math.floor).join(" ")
    }

    function oH(YY) {
      return null === YY.amount || 1 === YY.amount ? YY.name : `${YY.amount} ${YY.name}`
    }
    var FH = bY(43204);

    function xH(YY) {
      var QY, bY, lY;
      if (!YY) return FH.d;
      const HY = YY.playerFeet();
      if (!HY) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: vY,
        heldSlot: qY
      } = YY.inventory();
      return function(YY) {
        const QY = [];
        null !== YY.game && QY.push(`Game: ${YY.game}.`);
        const bY = null === YY.health ? "" : `, health ${Math.round(YY.health)}${null===YY.maxHealth?"":` of ${Math.round(YY.maxHealth)}`}`;
        QY.push(`The player (the creator) stands at ${CH(YY.position)}${bY}, ${YY.creative?"in":"not in"} creative mode.`);
        const lY = YY.slots[YY.heldSlot];
        QY.push(lY ? `Holding (slot ${YY.heldSlot}): ${oH(lY)}.` : `Holding nothing (slot ${YY.heldSlot} is empty).`);
        const HY = YY.slots.flatMap(((YY, QY) => YY ? [`slot ${QY}: ${oH(YY)}`] : []));
        QY.push(HY.length > 0 ? `Inventory: ${HY.join(", ")}.` : "Inventory: empty.");
        const vY = QY => Math.hypot(QY.position[0] - YY.position[0], QY.position[1] - YY.position[1], QY.position[2] - YY.position[2]),
          qY = [...YY.nearby].sort(((YY, QY) => vY(YY) - vY(QY)));
        if (0 === qY.length) QY.push("No other players or mobs are near enough to see.");
        else {
          QY.push("Near them, nearest first:");
          for (const YY of qY.slice(0, 20)) {
            const bY = "player" === YY.kind ? `player "${YY.name||"?"}"` : YY.name && YY.name !== YY.kind ? `${YY.kind} "${YY.name}"` : YY.kind,
              lY = Math.round(vY(YY));
            QY.push(`- ${bY} at ${CH(YY.position)}, ${lY} block${1===lY?"":"s"} away`)
          }
          qY.length > 20 && QY.push(`- and ${qY.length-20} more further away`)
        }
        return YY.droppedItems > 0 && QY.push(`${YY.droppedItems} dropped item${1===YY.droppedItems?" is":"s are"} on the ground nearby.`), QY.join("\n")
      }({
        game: null !== (QY = (0, XQ.e)().gameNameWithVariation) && void 0 !== QY ? QY : null,
        position: HY,
        health: null !== (bY = yY.c.get("_health")) && void 0 !== bY ? bY : null,
        maxHealth: null !== (lY = yY.c.get("_totalMaxHealth")) && void 0 !== lY ? lY : null,
        creative: !0 === yY.c.get("creative"),
        heldSlot: qY,
        slots: vY,
        nearby: YY.nearby(),
        droppedItems: YY.droppedItems()
      })
    }

    function KH(YY) {
      if (null === YY || void 0 === YY || !YY.isCoreRunning) return null;
      const {
        api: QY,
        chunks: bY,
        items: lY,
        tables: HY
      } = YY;
      return {
        playerFeet() {
          const YY = QY.PD(QY.localId);
          return null !== YY && void 0 !== YY && YY.every(Number.isFinite) ? YY : null
        },
        chunkBlocks: YY => bY.isLoaded(YY[0], YY[1], YY[2]) ? (YY, QY, lY) => bY.yq(YY, QY, lY) : null,
        blockName: YY => HY.nameOfId(YY),
        inventory: () => ({
          slots: lY.playerItems().map((YY => YY ? {
            name: YY.name,
            amount: YY.amount
          } : null)),
          heldSlot: lY.selectedSlot
        }),
        nearby() {
          const bY = [];
          for (let HY = 0; HY < QY.idStr.length; HY++) {
            var lY;
            const vY = QY.idStr[HY],
              qY = QY.serverIds[HY],
              BY = QY.kinds[HY];
            if (null === vY || QY.isLocal(qY) || BY >>> gY.e !== gY.s.Lifeform) continue;
            const VY = QY.PD(qY),
              yY = ZH.g[BY & gY.f];
            VY && void 0 !== yY && bY.push({
              kind: "Player" === yY ? "player" : yY,
              name: null !== (lY = YY.clientApi.getEntityName(vY)) && void 0 !== lY ? lY : null,
              position: VY
            })
          }
          return bY
        },
        droppedItems() {
          let YY = 0;
          for (let bY = 0; bY < QY.idStr.length; bY++) null !== QY.idStr[bY] && QY.kinds[bY] >>> gY.e === gY.s.Item && YY++;
          return YY
        }
      }
    }
    const eH = {
        worldCodeAiChunk: YY => Promise.resolve(function(YY, QY) {
          if (!YY) return FH.c;
          const bY = YY.playerFeet();
          if (!bY) return "The player isn't in the world yet, so no blocks can be seen.";
          const lY = dY.f.ZZ,
            HY = (0, fH.f)(null !== QY && void 0 !== QY ? QY : bY, lY),
            vY = YY.chunkBlocks(HY);
          return vY ? (0, fH.b)(HY, lY, ((QY, bY, lY) => {
            const HY = vY(QY, bY, lY);
            return 0 === HY ? null : YY.blockName(HY).split("|")[0]
          }), bY) : `The chunk from ${HY.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${bY.map(Math.floor).join(" ")}.`
        }(KH((0, qY.i)()), YY)),
        worldCodeAiGameState: () => Promise.resolve(xH(KH((0, qY.i)())))
      },
      DH = function(YY) {
        const QY = gb(),
          lY = gb(),
          HY = new Set,
          vY = new Set,
          qY = () => {
            var QY, bY;
            return null !== (QY = null === (bY = YY.runtime()) || void 0 === bY ? void 0 : bY.currentViewer) && void 0 !== QY ? QY : null
          };
        let BY = null,
          VY = null;
        const yY = (YY, QY) => ({
            current: YY,
            watch(bY) {
              let lY = YY();
              return QY.add((() => {
                const QY = YY();
                QY !== lY && (lY = QY, bY(QY))
              }))
            }
          }),
          pY = YY => ({
            watch: QY => (YY.add(QY), () => {
              YY.delete(QY)
            })
          }),
          CY = YY => {
            const QY = qY(),
              bY = null === QY || void 0 === QY ? void 0 : QY.view;
            QY && bY && QY.seek(Math.max(0, Math.min(bY.totalTicks - 1, bY.AZ + YY * LY.Id)))
          },
          oY = {
            replay: yY((() => {
              var YY;
              const QY = qY(),
                bY = null !== (YY = null === QY || void 0 === QY ? void 0 : QY.view) && void 0 !== YY ? YY : null;
              return null === QY || null === bY || bY.state === LY.qd.None ? (BY = null, null) : (BY = (0, fY.l)(BY, {
                id: QY.id,
                AZ: bY.AZ,
                totalTicks: bY.totalTicks,
                Yf: LY.Id,
                playing: bY.state === LY.qd.Playing,
                speed: bY.speed,
                cameraMode: bY.cameraMode,
                freecam: "freecam" === bY.cameraMode
              }), BY)
            }), QY),
            replayEdits: yY((() => {
              var YY;
              const QY = qY(),
                bY = null !== (YY = null === QY || void 0 === QY ? void 0 : QY.view) && void 0 !== YY ? YY : null;
              return null === QY || null === bY || bY.state === LY.qd.None ? (VY = null, null) : (VY = (0, fY.l)(VY, {
                cameraKeyframes: [...QY.keyframes],
                playbackMark: bY.mark,
                fileName: QY.fileName,
                unsavedChanges: QY.unsavedChanges,
                suggestSaveAs: QY.suggestSaveAs
              }), VY)
            }), QY),
            replayRecorder: yY((() => {
              var QY, bY;
              return null !== (QY = null === (bY = YY.runtime()) || void 0 === bY ? void 0 : bY.recorder.current) && void 0 !== QY ? QY : hb.d.states.replayRecorder.current()
            }), lY),
            replayVideoExporting: {
              current: jb.b,
              watch: YY => (0, ZY.p)("replayViewer|videoExportChanged", (() => {
                YY((0, jb.b)())
              }))
            }
          },
          FY = {
            replayUiActionRequested: pY(vY),
            replayViewerRequested: pY(HY)
          },
          xY = YY => {
            for (const QY of HY) QY(YY)
          },
          KY = () => {
            var lY;
            !0 === (null === (lY = qY()) || void 0 === lY ? void 0 : lY.isOpen) && Promise.all([bY.e(132), bY.e(91)]).then((() => bY(65426))).then((bY => {
              let {
                startWasmReplayVideoExport: lY
              } = bY;
              return lY({
                viewer: qY,
                canvas: () => {
                  var QY, bY;
                  return null !== (QY = null === (bY = YY.canvas) || void 0 === bY ? void 0 : bY.call(YY)) && void 0 !== QY ? QY : null
                },
                watchViewer: QY.add,
                requestViewer: xY
              })
            }), (YY => {
              console.error("Couldn't load the video export", YY), Cb.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((YY => {
              console.error("The video export failed", YY)
            }))
          },
          eY = {
            replayAction(YY) {
              if ((0, jb.b)()) return;
              const QY = qY();
              switch (YY) {
                case "replaySkipBack":
                  CY(-1);
                  break;
                case "replaySkipForward":
                  CY(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== QY && void 0 !== QY && QY.view && QY.setSpeed((0, rb.i)(QY.view.speed, "replaySpeedUp" === YY ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === QY || void 0 === QY || QY.addKeyframe()
              }
            },
            setReplayPlaying(YY) {
              var QY, bY;
              (0, jb.b)() || (YY ? null === (QY = qY()) || void 0 === QY || QY.play() : null === (bY = qY()) || void 0 === bY || bY.pause())
            },
            seekReplay(YY) {
              var QY;
              let {
                AZ: bY,
                ignorePlaybackMark: lY
              } = YY;
              null === (QY = qY()) || void 0 === QY || QY.seek(bY, null !== lY && void 0 !== lY && lY)
            },
            setReplayCameraMode(YY) {
              var QY;
              null === (QY = qY()) || void 0 === QY || QY.setCameraMode(YY)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(YY) {
              var QY;
              null === (QY = qY()) || void 0 === QY || QY.setKeyframe(YY)
            },
            moveReplayCameraKeyframe(YY) {
              var QY;
              let {
                from: bY,
                to: lY
              } = YY;
              null === (QY = qY()) || void 0 === QY || QY.moveKeyframe(bY, lY)
            },
            deleteReplayCameraKeyframes(YY) {
              var QY;
              let {
                start: bY,
                end: lY
              } = YY;
              null === (QY = qY()) || void 0 === QY || QY.deleteKeyframes(bY, lY)
            },
            setReplayPlaybackMark(YY) {
              var QY;
              null === (QY = qY()) || void 0 === QY || QY.setMark(YY)
            },
            cropReplay(YY) {
              var QY, bY;
              let {
                start: lY,
                end: HY
              } = YY;
              return !(0, jb.b)() && (null !== (QY = null === (bY = qY()) || void 0 === bY ? void 0 : bY.crop(lY, HY)) && void 0 !== QY && QY)
            },
            holdReplayForShaderPackFailure(YY) {
              const QY = qY();
              QY && (QY.holdForShaderPackFailure(), function(YY) {
                Promise.resolve().then((() => bY(5470))).then((QY => {
                  let {
                    shaderPackPage: bY
                  } = QY;
                  bY.block(YY)
                })).catch((YY => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", YY)
                }))
              }(YY))
            },
            exportReplayVideo() {
              KY()
            },
            toggleRecording() {
              var QY;
              null === (QY = YY.runtime()) || void 0 === QY || QY.recorder.toggleRecording()
            },
            saveClip() {
              var QY;
              null === (QY = YY.runtime()) || void 0 === QY || QY.recorder.saveClip()
            },
            setRecorderPrefs(QY) {
              var bY;
              let {
                clipping: lY,
                clipSeconds: HY
              } = QY;
              null === (bY = YY.runtime()) || void 0 === bY || bY.recorder.setPrefs(lY, HY)
            },
            setReplayViewerOpen(QY) {
              var bY;
              (0, cQ.h)(QY) && (null === (bY = YY.runtime()) || void 0 === bY || bY.recorder.viewerShown(QY))
            },
            recordFlyingMiddleText(QY) {
              var bY;
              let {
                content: lY,
                dY: HY,
                angle: vY,
                gY: qY
              } = QY;
              null === (bY = YY.runtime()) || void 0 === bY || bY.recorder.recordFlyingText(JSON.stringify(lY), HY, vY, qY)
            },
            dragReplayCamera(QY) {
              var bY;
              let {
                dx: lY,
                dy: HY
              } = QY;
              null === (bY = YY.freecam()) || void 0 === bY || bY.drag(lY, HY)
            },
            moveReplayFreecam(QY) {
              var bY;
              null === (bY = YY.freecam()) || void 0 === bY || bY.move(QY)
            },
            holdReplayFreecamVertical(QY) {
              var bY;
              let {
                action: lY,
                held: HY
              } = QY;
              null === (bY = YY.freecam()) || void 0 === bY || bY.holdVertical(lY, HY)
            }
          },
          DY = YY => {
            var QY;
            const bY = qY(),
              lY = null !== (QY = null === bY || void 0 === bY ? void 0 : bY.view) && void 0 !== QY ? QY : null;
            wb.has(YY) ? (YY => {
              for (const QY of vY) QY(YY)
            })(YY) : db.has(YY) ? eY.replayAction(YY) : "replayPlayPause" === YY ? bY && lY && lY.state !== LY.qd.None && eY.setReplayPlaying(lY.state !== LY.qd.Playing) : "replayChangeCameraMode" === YY ? null === bY || void 0 === bY || bY.cycleCameraMode() : "replayExit" === YY ? !0 === (null === bY || void 0 === bY ? void 0 : bY.inPlayback) && (0, XQ.n)((0, cb.g)()) : "replayExportVideo" === YY && KY()
          };
        let GY = !1;
        return {
          states: oY,
          events: FY,
          commands: eY,
          lookups: {
            replayCamera() {
              var QY, bY, lY;
              return !0 !== (null === (QY = qY()) || void 0 === QY ? void 0 : QY.isOpen) ? null : null !== (bY = null === (lY = YY.cameraView) || void 0 === lY ? void 0 : lY.call(YY)) && void 0 !== bY ? bY : null
            },
            leaveGameReloadsPage() {
              var YY;
              return !0 === (null === (YY = qY()) || void 0 === YY ? void 0 : YY.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var YY;
              const bY = !0 === (null === (YY = qY()) || void 0 === YY ? void 0 : YY.inPlayback);
              bY !== GY && (GY = bY, ZY.n.Rp("connectedGameChanged")), QY.fire()
            },
            recorderChanged: lY.fire,
            keyDown: YY => {
              var QY;
              switch (YY) {
                case "recordGame":
                  return void eY.toggleRecording();
                case "recordClip":
                  return void((0, cQ.e)() || eY.saveClip())
              }(0, jb.b)() || ("replayViewerOpen" !== YY ? YY.startsWith("replay") && ((0, cQ.e)() || !0 === (null === (QY = qY()) || void 0 === QY ? void 0 : QY.inPlayback)) && DY(YY) : xY("toggle"))
            }
          }
        }
      }({
        runtime: HY.i,
        cameraView: () => {
          var YY;
          const QY = null === (YY = (0, qY.i)()) || void 0 === YY ? void 0 : YY.renderFrame;
          if (!QY) return null;
          const [bY, lY, HY] = QY.cameraPosition, [vY, BY, VY] = QY.cameraDirection;
          return {
            position: [bY, lY, HY],
            direction: [vY, BY, VY]
          }
        },
        canvas: () => {
          var YY, QY, bY;
          return null !== (YY = null === (QY = (bY = (0, vY.H)()).canvas) || void 0 === QY ? void 0 : QY.call(bY)) && void 0 !== YY ? YY : null
        },
        freecam: HY.h
      }),
      GH = {
        states: {
          ...DQ,
          ...PQ.m,
          ...DH.states,
          ...ub,
          ...kY
        },
        events: {
          ...GQ,
          ...cY,
          ...PQ.i,
          ...tY.e,
          ...Sb.i,
          ...DH.events,
          ...Ob,
          ...WY.j
        },
        commands: {
          ...OY,
          ...LQ,
          ...wY,
          ...PQ.e,
          ...Kb,
          ...Rb,
          ...WY.g,
          ...SQ,
          ...DH.commands,
          ...nb,
          ...YQ,
          ...ll,
          ...rQ
        },
        queries: {
          ...PQ.k,
          ...eH
        },
        lookups: {
          ...mQ,
          ...aY,
          ...Sb.l,
          ...DH.lookups,
          ...uY,
          ...Pb,
          ...bl,
          ...QQ
        }
      };

    function AH() {
      (0, BY.g)(jY.n), (0, HY.l)(DH.feed), (0, tY.g)(), Db(), Mb || (Mb = !0, (0, jY.k)(IY.p, (YY => {
        const QY = (0, nY.d)(IY.p, YY);
        (0, nY.b)(QY) && ZY.n.Rp("showShopFromServer", {
          toggle: QY.nH,
          aH: QY.aH
        }, !0)
      })), (0, jY.k)(AY.gc.OverShopInfo, (YY => {
        const QY = (0, nY.f)(YY);
        (0, nY.b)(QY) && ZY.n.Rp("overShopInfo", QY.info, !0)
      })), (0, jY.k)(AY.gc.ShowShopTutorial, (() => {
        ZY.n.Rp("showShopTutorial", null, !0)
      }))), Nb || (Nb = !0, (0, jY.f)((() => {
        var YY;
        (0, Wb.resetLeaveEvents)(), null === (YY = Ib) || void 0 === YY || YY(), Ib = (0, jY.b)() ? (0, Eb.onVisitSessionGameServerConnected)(jY.b) : null, (0, jY.b)() || ZY.n.YK()
      })), (0, jY.k)(AY.gc.SetCookie, (YY => {
        const QY = (0, nY.f)(YY),
          bY = (0, XQ.e)().gameNameWithVariation;
        (0, nY.b)(QY) && "string" === typeof QY.key && null !== bY && (0, tb.setCookie)(bY, QY.key, QY.value)
      })), (0, jY.k)(AY.gc.LeaveValues, (YY => {
        const QY = (0, nY.f)(YY);
        if ((0, nY.b)(QY) && "string" === typeof QY.leaveEventType) {
          const {
            leaveEventType: YY,
            category: bY,
            subCategory: lY,
            value: HY
          } = QY;
          (0, Wb.updateLeaveValue)({
            leaveEventType: YY,
            category: bY,
            subCategory: lY,
            value: HY
          })
        }
      })), (0, jY.k)(AY.gc.CustomAnalyticsEvent, (YY => {
        const QY = (0, nY.f)(YY);
        if ((0, nY.b)(QY) && "string" === typeof QY.cat1) {
          const {
            cat1: YY,
            cat2: bY,
            cat3: lY,
            value: HY
          } = QY;
          (0, Wb.logCustomAnalyticsEvent)({
            cat1: YY,
            cat2: bY,
            cat3: lY,
            value: HY
          })
        }
      })), (0, jY.k)(AY.gc.ProgressionEvent, (YY => {
        const QY = (0, nY.f)(YY);
        if ((0, nY.b)(QY)) {
          const {
            type: YY,
            location1: bY,
            location2: lY,
            location3: HY,
            score: vY
          } = QY;
          (0, Wb.logProgressionEvent)({
            type: YY,
            location1: bY,
            location2: lY,
            location3: HY,
            score: vY
          })
        }
      })), (0, jY.k)(AY.gc.ResourceEvent, (YY => {
        const QY = (0, nY.f)(YY);
        if ((0, nY.b)(QY)) {
          const {
            type: YY,
            resourceType: bY,
            amount: lY,
            category: HY,
            itemName: vY
          } = QY;
          (0, Wb.logResourceEvent)({
            type: YY,
            resourceType: bY,
            amount: lY,
            category: HY,
            itemName: vY
          })
        }
      })), (0, jY.k)(AY.gc.LeaderboardResponse, (YY => {
        const QY = (0, nY.f)(YY);
        if ((0, nY.b)(QY)) {
          const {
            category: YY,
            timeframe: bY,
            seeTop: lY,
            data: HY
          } = QY;
          ZY.n.Rp("leaderboardResponse", {
            category: YY,
            timeframe: bY,
            seeTop: lY,
            data: HY
          })
        }
      })), (0, jY.k)(IY.z, (YY => {
        const QY = (0, nY.d)(IY.z, YY);
        "string" === typeof QY && (0, Ub.b)(YY.conn, QY)
      })), (0, jY.k)(IY.C, (YY => {
        const QY = (0, nY.d)(IY.C, YY);
        "string" === typeof QY && console.error(`[logErrorToConsole]: ${QY}`)
      }))), TY(), (0, Sb.c)(), RQ || (RQ = !0, (0, jY.k)(IY.l, (YY => {
        const QY = (0, nY.d)(IY.l, YY);
        void 0 !== QY && (0, TQ.l)(QY)
      }))), qb(), UQ(), HQ || (HQ = !0, (0, vY.t)(vQ)), lY.gameBridge.attach(GH), pH()
    }
  },
  40974: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      f: () => BY
    });
    var lY = bY(40976);
    let HY = null,
      vY = null;

    function qY() {
      return HY ??= bY.e(84).then((() => bY(44857))).catch((YY => {
        throw HY = null, YY
      })), HY
    }

    function BY() {
      return vY ??= Promise.all([qY(), (0, lY.e)()]).then((YY => {
        let [QY] = YY;
        return QY
      }), (YY => {
        throw vY = null, YY
      })), vY
    }
  },
  40861: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    const lY = {
      wait: function(YY) {
        return new Promise((QY => {
          setTimeout(QY, YY)
        }))
      },
      stallMs: 2e4
    };
    class HY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lY;
        this.url = YY, this.options = QY, this.timing = bY, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = YY
      }
      ready() {
        if (null === this.fetched) {
          const YY = new AbortController;
          this.fetchAbort = YY, this.fetched = this.fetchWithRetries(YY.signal).then((QY => (this.fetchAbort === YY && (this.fetchAbort = null), QY)))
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
      async fetchWithRetries(YY) {
        for (let QY = 0;; QY++) {
          const bY = new URL(this.url);
          if (QY > 0 && bY.searchParams.set("cache-bust", `${Date.now()}-${QY}`), await this.fetchWhole(bY, YY)) return this.scriptUrl = bY, !0;
          if (QY >= 3 || YY.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** QY), YY.aborted) return !1
        }
      }
      async fetchWhole(YY, QY) {
        const bY = new AbortController;
        let lY;
        const HY = () => {
            clearTimeout(lY), lY = setTimeout((() => {
              bY.abort()
            }), this.timing.stallMs)
          },
          vY = () => {
            bY.abort()
          };
        QY.addEventListener("abort", vY, {
          once: !0
        }), HY();
        try {
          var qY;
          const QY = await fetch(YY, {
            signal: bY.signal
          });
          if (!QY.ok) return !1;
          const lY = null === (qY = QY.body) || void 0 === qY ? void 0 : qY.getReader();
          if (!lY) return !1;
          for (;;) {
            const {
              done: YY
            } = await lY.read();
            if (YY) return !0;
            HY()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(lY), QY.removeEventListener("abort", vY)
        }
      }
    }
  },
  40981: (YY, QY, bY) => {
    function lY(YY) {
      let QY = vY[YY];
      const bY = YY.split(" ");
      if (bY.splice(bY.length - 2, 2), bY.length > 0) {
        const YY = bY.join(" "),
          lY = HY[YY];
        lY && (QY = lY)
      }
      return QY
    }
    bY.d(QY, {
      d: () => vY,
      e: () => lY
    });
    const HY = {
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
      vY = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42349: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = {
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
  38421: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY,
      f: () => HY
    });
    const lY = "bedwarsQuickBuy",
      HY = ["damage", "protection", "generator"]
  },
  7501: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    const lY = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);