export const id = 66;
export const ids = [66];
export const modules = {
  44198: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      h: () => HO,
      j: () => SO
    });
    const TO = 6e3;

    function SO(OO, DO) {
      return [Math.floor(OO[0] / DO) * DO, Math.floor(OO[1] / DO) * DO, Math.floor(OO[2] / DO) * DO]
    }

    function HO(OO) {
      const DO = (null !== OO && void 0 !== OO ? OO : "").match(/-?\d+(?:\.\d+)?/g);
      return DO && DO.length >= 3 ? [Number(DO[0]), Number(DO[1]), Number(DO[2])] : null
    }

    function IO(OO, DO) {
      return OO === DO ? String(OO) : `${OO}-${DO}`
    }

    function uO(OO, DO, MO, TO) {
      const SO = [];
      let HO = new Map;
      for (let IO = OO[2]; IO < OO[2] + DO; IO++) {
        const uO = new Map;
        let kO = OO[0];
        for (; kO < OO[0] + DO;) {
          const SO = TO(kO, MO, IO);
          let aO = kO;
          for (; aO + 1 < OO[0] + DO && TO(aO + 1, MO, IO) === SO;) aO++;
          if (null !== SO) {
            const OO = `${kO} ${aO} ${SO}`,
              DO = HO.get(OO);
            DO ? (DO.z1 = IO, HO.delete(OO), uO.set(OO, DO)) : uO.set(OO, {
              x0: kO,
              x1: aO,
              z0: IO,
              z1: IO,
              name: SO
            })
          }
          kO = aO + 1
        }
        SO.push(...HO.values()), HO = uO
      }
      return SO.push(...HO.values()), SO.sort(((OO, DO) => OO.z0 - DO.z0 || OO.x0 - DO.x0)).map((OO => `x${IO(OO.x0,OO.x1)} z${IO(OO.z0,OO.z1)} ${OO.name}`))
    }

    function kO(OO, DO, MO, SO) {
      let HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TO;
      const kO = [OO[0] + DO - 1, OO[1] + DO - 1, OO[2] + DO - 1],
        aO = null !== SO && SO.every(((DO, MO) => Math.floor(DO) >= OO[MO] && Math.floor(DO) <= kO[MO])),
        QO = [`The chunk from ${OO.join(" ")} to ${kO.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== SO && QO.push(`The player's feet are at ${SO.map(Math.floor).join(" ")}, ${aO?"in this chunk":"outside this chunk"}.`);
      const LO = [];
      for (let TO = OO[1]; TO <= kO[1]; TO++) {
        const SO = uO(OO, DO, TO, MO).join("; "),
          HO = LO[LO.length - 1];
        (null === HO || void 0 === HO ? void 0 : HO.boxes) === SO ? HO.to = TO : LO.push({
          from: TO,
          to: TO,
          boxes: SO
        })
      }
      const gO = LO.filter((OO => "" !== OO.boxes));
      0 === gO.length && QO.push("It is all air.");
      let zO = QO.join("\n").length;
      for (const TO of gO) {
        const OO = `y${IO(TO.from,TO.to)}: ${TO.boxes}`;
        if (zO += OO.length + 1, zO > HO) {
          QO.push(`Cut short: the layers from y${TO.from} up aren't shown, as there are too many blocks.`);
          break
        }
        QO.push(OO)
      }
      return QO.join("\n")
    }
  },
  12521: (OO, DO, MO) => {
    function TO(OO) {
      return !(!OO.lobbyLeaderboardInfo && !OO.lobbyManage)
    }

    function SO(OO, DO) {
      return "inGame" === OO && TO(DO)
    }
    MO.d(DO, {
      b: () => TO,
      d: () => SO
    })
  },
  12649: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    var TO = MO(13);

    function SO() {
      return !TO.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  44186: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => IO
    });
    var TO = MO(7769);
    const SO = "particle-",
      HO = new Set(TO.d);

    function IO(OO) {
      return HO.has(OO)
    }
  },
  42384: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      d: () => HO,
      e: () => SO
    });
    const TO = [.25, .5, 1, 2, 4, 8, 16];

    function SO(OO, DO) {
      const MO = TO;
      let SO = MO.indexOf(OO);
      return -1 === SO && (SO = MO.findIndex((DO => DO >= OO)), -1 === SO && (SO = MO.length - 1)), "up" === DO ? MO[Math.min(SO + 1, MO.length - 1)] : MO[Math.max(SO - 1, 0)]
    }

    function HO(OO) {
      return OO <= TO[0]
    }

    function IO(OO) {
      return OO >= TO[TO.length - 1]
    }
  },
  12559: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      f: () => HO,
      h: () => IO,
      k: () => kO
    });
    var TO = MO(2627);

    function SO() {
      var OO, DO;
      return null !== (OO = null === (DO = TO.c.get("_spectatorHud")) || void 0 === DO ? void 0 : DO.watchingId) && void 0 !== OO ? OO : null
    }

    function HO() {
      return null !== SO()
    }

    function IO(OO) {
      return function() {
        HO() || OO(...arguments)
      }
    }

    function uO(OO, DO) {
      if (null === OO || void 0 === OO) return !1;
      const MO = SO();
      return null === MO ? DO(OO) : `${OO}` === `${MO}`
    }

    function kO(OO) {
      let DO = SO();
      return TO.c.subscribe("_spectatorHud", (() => {
        const MO = SO();
        MO !== DO && (DO = MO, OO(MO))
      }))
    }
  },
  41360: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      f: () => IO
    });
    var TO = MO(6207);
    let SO = null,
      HO = null;

    function IO() {
      return HO ??= MO.e(316).then((() => MO(41182))).then((OO => {
        let {
          ITEM_SPRITES: DO,
          ITEM_SPRITES_WITHOUT_FILE: MO,
          ITEM_FILES_WITHOUT_SPRITE: HO
        } = OO;
        SO = function(OO, DO, MO) {
          const SO = new Set,
            HO = (0, TO.B)(DO);
          let IO = 0;
          for (const [TO, uO] of OO.entries()) TO === HO[IO] ? IO++ : SO.add(uO);
          if ("" !== MO)
            for (const uO of MO.split(TO.t)) SO.add(uO);
          return SO
        }(DO.split(TO.t), MO, HO)
      }), (OO => {
        throw HO = null, OO
      })), HO
    }

    function uO(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = SO) || void 0 === MO ? void 0 : MO.has(OO)) && void 0 !== DO && DO
    }
  },
  7722: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => CO,
      d: () => XO
    });
    var TO = MO(1765),
      SO = MO(18);
    var HO = MO(390);
    var IO = MO(675);
    var uO = MO(4205),
      kO = MO(7725),
      aO = MO(7744),
      QO = MO(7615);
    class LO {
      constructor(OO, DO, MO, TO, SO, HO) {
        this.id = OO, this.type = DO, this.parameters = MO, this.tearDownNotification = TO, this.onDonePromise = SO, this.resolveRequest = HO
      }
    }
    const gO = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class zO {
      constructor(OO, DO, MO, TO, SO, HO) {
        this.id = OO, this.type = DO, this.parameters = MO, this.resolveRequest = TO, this.onDonePromise = SO, this.tearDownNotification = HO, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const IO = XO[DO];
        if (!IO) throw console.error(`No QTE implementation registered for type: ${DO}`), new Error(`No QTE implementation registered for type: ${DO}`);
        this.implementation = new IO(MO, (OO => {
          this.isCompleted = !0, this.resolveRequest(OO)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = SO.k.subscribe("QTEMouseState", (OO => {
          let {
            isDown: DO
          } = OO;
          this.isCompleted || this.implementation.handleMouseInput(DO)
        })), this.stopInputActions = (0, aO.g)((OO => {
          this.isCompleted || !gO.has(OO.action) && !(0, aO.e)(OO) || this.implementation.handleMouseInput(OO.down)
        })), this.tickSub = SO.k.subscribe("noaTick", (OO => {
          if (this.isCompleted) return;
          const DO = OO / 1e3;
          this.implementation.handleTick(DO)
        })), this.stopShellTicks = (0, kO.r)((() => {
          this.isCompleted || this.implementation.handleTick(uO.s / 1e3)
        }))
      }
      cleanup() {
        var OO, DO;
        this.mouseSub && (SO.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (OO = this.stopInputActions) || void 0 === OO || OO.call(this), this.stopInputActions = null, null === (DO = this.stopShellTicks) || void 0 === DO || DO.call(this), this.stopShellTicks = null, this.tickSub && (SO.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const EO = new TO.b,
      PO = new Map;
    let xO = null;
    const XO = {
      progressBar: class {
        constructor(OO, DO, MO) {
          var TO, SO, HO, IO;
          this.resolveRequest = DO, this.tearDownNotification = MO, this.progress = 0, this.HM = void 0, this.IM = void 0, this.uM = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const uO = OO;
          this.HM = null !== (TO = uO.HM) && void 0 !== TO ? TO : .075, this.IM = null !== (SO = uO.IM) && void 0 !== SO ? SO : 1, this.progress = null !== (HO = uO.SM) && void 0 !== HO ? HO : 30, this.uM = null !== (IO = uO.uM) && void 0 !== IO && IO, this.parameters = uO
        }
        handleMouseInput(OO) {
          OO && !this.isCompleted && (this.clickCount++, this.progress += this.IM, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.HM, this.uM && this.progress <= 0) this.complete(!1);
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
        constructor(OO, DO, MO) {
          var TO;
          this.resolveRequest = DO, this.tearDownNotification = MO, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = OO, this.timeWindowMs = null !== (TO = this.parameters.QM) && void 0 !== TO ? TO : 3e3, this.startTime = Date.now()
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
            DO = Math.max(0, this.timeWindowMs - OO);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: DO,
              QM: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(OO, DO, MO) {
          var TO;
          this.resolveRequest = DO, this.tearDownNotification = MO, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const SO = OO;
          this.parameters = {
            ...SO,
            EM: HO.e.clamp(SO.EM, .05, 1)
          }, this.progress = null !== (TO = SO.SM) && void 0 !== TO ? TO : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += OO * this.parameters.PM * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const OO = HO.e.clamp(1 - .7 * this.parameters.xM, 0, 1.4);
          return Math.floor(60 * OO + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.XM : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = HO.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const OO = this.parameters.EM / 2,
            DO = OO,
            MO = 1 - OO;
          this.catchZonePosition <= DO ? (this.catchZonePosition = DO, this.catchZoneVelocity = 0) : this.catchZonePosition >= MO && (this.catchZonePosition = MO, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const OO = this.parameters.EM / 2;
          return this.moverPosition >= this.catchZonePosition - OO && this.moverPosition <= this.catchZonePosition + OO
        }
        updateProgress(OO) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.pM * OO : this.progress -= this.parameters.wM * OO, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.uM && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              EM: this.parameters.EM,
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
        constructor(OO, DO, MO) {
          var TO, SO, IO, uO, kO;
          this.resolveRequest = DO, this.tearDownNotification = MO, this.startTime = void 0, this.speed = void 0, this.ZM = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const aO = OO;
          this.parameters = {
            ...aO,
            speed: null !== (TO = aO.speed) && void 0 !== TO ? TO : .5,
            ZM: HO.e.clamp(aO.ZM, .05, 1),
            label: null !== (SO = aO.label) && void 0 !== SO ? SO : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (IO = aO.icon) && void 0 !== IO ? IO : null,
            scale: null !== (uO = aO.scale) && void 0 !== uO ? uO : 1,
            rotation: null !== (kO = aO.rotation) && void 0 !== kO ? kO : 0
          }, this.speed = this.parameters.speed, this.ZM = this.parameters.ZM, this.startTime = Date.now()
        }
        handleMouseInput(OO) {
          if (OO) {
            this.updateMarkerPosition();
            const OO = Math.abs(this.markerPosition - .5) <= this.ZM / 2;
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
        constructor(OO, DO, MO) {
          this.resolveRequest = DO, this.tearDownNotification = MO, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = OO, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(OO) {
          if (!OO || this.isCompleted) return;
          const DO = this.getOuterCircleProgress();
          if (DO <= this.parameters.AM && DO >= -this.parameters.AM) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.UM) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, IO.B)(this.parameters.RM) && this.misses > this.parameters.RM ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.AM && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.sM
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
              UM: this.parameters.UM,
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

    function pO() {
      (0, QO.k)(uO.w.Qte, xO ? uO.w.Qte : 0), xO ? SO.k.kL("qteStateUpdated", xO.getState()) : SO.k.kL("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class wO {
      constructor(OO, DO) {
        this.resultPromise = OO, this.tearDownQTE = DO
      }
      static create(OO, DO, MO) {
        const TO = Promise.race([OO, DO]);
        return new wO(TO, MO)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class CO {
      static queueQTE(OO, DO, MO) {
        let TO, SO;
        const HO = new Promise((OO => {
            TO = OO
          })),
          IO = new Promise((OO => {
            SO = () => {
              OO("qteTornDown")
            }
          })),
          uO = Promise.race([HO, IO]).then((() => {})),
          kO = new LO(OO, DO, MO, SO, uO, TO);
        return PO.set(OO, kO), EO.enqueue(kO), xO || this.processNextQTE(), wO.create(HO, IO, SO)
      }
      static async processNextQTE() {
        if (xO || EO.isEmpty()) return void(EO.isEmpty() && xO && (xO = null, pO()));
        const OO = await EO.dequeue();
        if (!PO.has(OO.id)) return void await this.processNextQTE();
        PO.delete(OO.id);
        const DO = new zO(OO.id, OO.type, OO.parameters, OO.resolveRequest, OO.onDonePromise, OO.tearDownNotification);
        xO = DO, pO();
        try {
          await DO.waitUntilDone()
        } catch (MO) {
          console.error("Error while waiting for QTE to resolve:", MO.stack)
        }
        xO === DO && (xO.cleanup(), xO = null, pO()), await this.processNextQTE()
      }
      static cancelQTE(OO) {
        if (xO && xO.id === OO) return xO.tearDown(), xO = null, pO(), void this.processNextQTE();
        const DO = PO.get(OO);
        DO && (PO.delete(OO), DO.tearDownNotification())
      }
      static getCurrentState() {
        return xO ? xO.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        xO && (xO.tearDown(), xO = null), PO.forEach(((OO, DO) => {
          this.cancelQTE(DO)
        })), EO.emptyQueue(), PO.clear(), pO()
      }
    }
  },
  38658: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => EO,
      f: () => zO,
      h: () => QO,
      i: () => LO,
      m: () => kO,
      o: () => aO,
      p: () => uO
    });
    var TO = MO(1687),
      SO = MO(18);
    const HO = {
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

    function IO() {
      return (0, TO.k)("frame")
    }

    function uO(OO, DO) {
      if (!IO()) return DO();
      const MO = performance.now();
      try {
        return DO()
      } finally {
        const DO = performance.now() - MO;
        HO[OO] += DO, HO.maxMs = Math.max(HO.maxMs, DO)
      }
    }

    function kO(OO) {
      IO() && (OO ? HO.modelPageDraws++ : HO.pageDraws++)
    }

    function aO() {
      IO() && HO.workerDraws++
    }

    function QO() {
      IO() && HO.workerAskedMs < 0 && (HO.workerAskedMs = performance.now())
    }

    function LO() {
      IO() && HO.workerStartedMs < 0 && (HO.workerStartedMs = performance.now())
    }
    let gO = null;

    function zO() {
      return gO
    }

    function EO() {
      return {
        ...HO
      }
    }
    SO.k.subscribe("gameJoined", (() => {
      IO() && (HO.maxMs = 0, gO = {
        atJoin: EO(),
        joinedMs: performance.now()
      })
    }))
  },
  44175: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => eO,
      g: () => yO,
      h: () => KO,
      i: () => CO,
      m: () => UO
    });
    var TO = MO(748),
      SO = MO(96);
    const HO = new(MO(41217).b)(new URL(MO.p + MO.u(3), MO.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var IO = MO(1093),
      uO = MO(2980),
      kO = MO(38658);
    const aO = 1e4,
      QO = 3e4;
    let LO = null,
      gO = null,
      zO = null,
      EO = !1,
      PO = 0;
    const xO = new Map;
    let XO = null;
    const pO = new Map,
      wO = new Map;

    function CO(OO) {
      const DO = new Promise(((DO, MO) => {
        const TO = new Image;
        TO.crossOrigin = "anonymous", TO.fetchPriority = "high", TO.onload = () => {
          DO(TO)
        }, TO.onerror = () => {
          MO(new Error(`A block icon's texture did not load: ${OO.slice(0,100)}`))
        }, TO.src = OO
      }));
      return (0, uO.i)(DO)
    }

    function ZO(OO) {
      var DO, MO;
      EO || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${OO}`), EO = !0, null === (DO = LO) || void 0 === DO || DO.terminate(), LO = null, gO = null, pO.clear(), wO.clear();
      for (const TO of xO.values()) TO(null);
      xO.clear(), null === (MO = XO) || void 0 === MO || MO()
    }

    function KO() {
      return null !== gO
    }

    function UO() {
      return (0, kO.h)(), zO ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === TO.b.ios_icon_worker_v1 && (0, SO.isWebKit)()) return;
        try {
          LO = await async function() {
            return await HO.ready(), HO.start()
          }()
        } catch (uO) {
          return void ZO(`did not start (${String(uO)})`)
        }
        let OO = () => {};
        const DO = new Promise((DO => {
          OO = DO
        }));
        LO.onmessage = DO => {
          let {
            data: MO
          } = DO;
          if ("started" === MO.type) gO = LO, (0, kO.i)(), OO();
          else if ("failed" === MO.type) ZO(`failed a draw (${MO.message})`);
          else {
            var TO;
            const OO = xO.get(MO.id);
            OO && ((0, kO.o)(), OO(MO.url), xO.delete(MO.id)), null === (TO = XO) || void 0 === TO || TO()
          }
        }, LO.onerror = DO => {
          DO.preventDefault(), ZO(`stopped (${DO.message||"its script did not load or run"})`), OO()
        };
        const MO = `did not start in ${QO/1e3} s`;
        await (0, IO.k)(DO, QO, MO).catch((() => {
          ZO(MO)
        }))
      }(), zO
    }

    function sO() {
      if (null !== XO || 0 === xO.size) return;
      const OO = new Promise((OO => {
          XO = OO
        })),
        DO = `did not answer in ${aO/1e3} s`;
      (0, IO.k)(OO, aO, DO).then((() => {
        XO = null, sO()
      }), (() => {
        XO = null, ZO(DO)
      }))
    }

    function AO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      OO.postMessage(DO, MO)
    }

    function RO(OO, DO, MO, TO) {
      let SO = DO.get(MO);
      return void 0 === SO && (SO = TO().then((async DO => {
        let {
          image: MO,
          request: TO
        } = DO;
        try {
          const DO = await createImageBitmap(MO);
          AO(OO, TO(DO), [DO])
        } catch (SO) {
          ZO(`could not take an image (${String(SO)})`)
        }
      })), SO.catch((() => {
        DO.get(MO) === SO && DO.delete(MO)
      })), DO.set(MO, SO)), SO
    }
    async function jO(OO, DO) {
      UO();
      const MO = gO;
      if (null === MO) return null;
      if (await OO(MO), gO !== MO) return null;
      const TO = ++PO;
      return new Promise((OO => {
        xO.set(TO, OO), AO(MO, DO(TO)), sO()
      }))
    }

    function eO(OO, DO, MO) {
      return jO((DO => Promise.all([OO.top, OO.left, OO.right].map((OO => function(OO, DO) {
        return RO(OO, pO, DO, (async () => ({
          image: await CO(DO),
          request: OO => ({
            type: "texture",
            url: DO,
            bitmap: OO
          })
        })))
      }(DO, OO))))), (TO => ({
        type: "draw",
        id: TO,
        ...OO,
        size: DO,
        outlineWidth: MO
      })))
    }

    function yO(OO, DO, MO, TO) {
      return jO((MO => function(OO, DO, MO) {
        return RO(OO, wO, DO, (async () => {
          const {
            texture: OO,
            ...TO
          } = await MO();
          return {
            image: await CO(OO),
            request: OO => ({
              type: "model",
              name: DO,
              bitmap: OO,
              geometry: TO
            })
          }
        }))
      }(MO, OO, DO)), (DO => ({
        type: "drawModel",
        id: DO,
        name: OO,
        size: MO,
        outlineWidth: TO
      })))
    }
  },
  44151: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      e: () => SO
    });
    const TO = 100;
    class SO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = OO
      }
      read(OO, DO, MO) {
        const TO = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          SO = Math.max(0, this.shown - Math.max(0, OO - TO) / 1500);
        if (DO) {
          OO - this.lastBreakingAt > 200 && (this.breakingSince = OO), this.lastBreakingAt = OO;
          const DO = Math.min(1, Math.max(0, MO));
          this.shown = OO - this.breakingSince < this.settleMs ? Math.min(SO, DO) : DO
        } else this.shown = SO;
        return this.lastReadAt = OO, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  12542: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO
    });
    var TO = MO(1546);

    function SO(OO, DO) {
      var MO, SO;
      try {
        const MO = (0, TO.b)();
        if ("function" === typeof MO) {
          const TO = new MO(OO, DO);
          if (TO.type === OO) return TO
        }
      } catch {}
      const HO = document.createEvent("Event");
      return HO.initEvent(OO, null !== (MO = null === DO || void 0 === DO ? void 0 : DO.bubbles) && void 0 !== MO && MO, null !== (SO = null === DO || void 0 === DO ? void 0 : DO.cancelable) && void 0 !== SO && SO), HO
    }
  },
  44130: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      attachPlayGameSources: () => KS,
      playGameSources: () => ZS
    });
    var TO = MO(2601),
      SO = MO(42557),
      HO = MO(7725),
      IO = MO(41535),
      uO = MO(44095),
      kO = MO(4245),
      aO = MO(2627);

    function QO(OO) {
      return (0, kO.c)(aO.c.get("_spectatorHud"), OO, aO.c.get(OO))
    }
    var LO = MO(18),
      gO = MO(2634);
    const zO = (0, gO.j)((function() {
        var OO, DO, MO, TO;
        return {
          health: null !== (OO = QO("_health")) && void 0 !== OO ? OO : null,
          maxHealth: null !== (DO = QO("_totalMaxHealth")) && void 0 !== DO ? DO : null,
          shield: null !== (MO = QO("_shield")) && void 0 !== MO ? MO : null,
          maxShield: null !== (TO = QO("maxShield")) && void 0 !== TO ? TO : null
        }
      }), [], (0, gO.i)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      EO = [{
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

    function PO(OO, DO) {
      return EO[(OO ? 2 : 0) + (DO ? 1 : 0)]
    }
    const xO = (0, gO.j)((function() {
      var OO;
      return null !== (OO = QO("_aura")) && void 0 !== OO ? OO : null
    }), [], (0, gO.i)("_aura", "_spectatorHud"));
    const XO = (0, gO.b)("chatRemoved");
    class pO {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const MO = this.shown;
        return OO !== this.needed && (this.needed = OO, this.neededSince = DO, null === OO && (this.shown = null)), this.shown !== this.needed && DO - this.neededSince > 200 && (this.shown = this.needed), this.shown !== MO
      }
    }

    function wO(OO) {
      return [{
        translationKey: `touchKeys:${OO}`
      }]
    }
    const CO = {
      open: wO("open"),
      close: wO("close"),
      milk: wO("milk"),
      shear: wO("shear"),
      tame: wO("tame"),
      feed: wO("feed"),
      ride: wO("ride")
    };
    var ZO = MO(7740),
      KO = MO(7734),
      UO = MO(43816),
      sO = MO(43841),
      AO = MO(44133),
      RO = MO(43830);
    (0, RO.n)(ZO.ic.Chat, (OO => {
      if (OO.payloadKind !== KO.hc.Msgpack) return;
      const DO = function(OO) {
        if (null === OO || "object" !== typeof OO || !("content" in OO)) return null;
        const {
          chatMsgId: DO,
          worldCodeLineId: MO,
          content: TO,
          chatterEId: SO,
          chatterObjectsToReplay: HO,
          worldCodeOutput: IO
        } = OO;
        return {
          serverChatMsgId: null !== DO && void 0 !== DO ? DO : void 0,
          worldCodeLineId: null !== MO && void 0 !== MO ? MO : void 0,
          content: TO,
          chatterEId: void 0 === SO || null === SO ? void 0 : String(SO),
          chatterObjectsToReplay: HO,
          worldCodeOutput: null !== IO && void 0 !== IO ? IO : void 0
        }
      }((0, UO.d)(OO.payload));
      null !== DO && LO.k.kL("chat", DO, !0)
    })), (0, RO.n)(ZO.ic.ChatRemoved, (OO => {
      if (OO.payloadKind === KO.hc.Msgpack) {
        const {
          chatMsgId: DO
        } = (0, UO.d)(OO.payload);
        LO.k.kL("chatRemoved", DO, !0)
      }
    }));
    const jO = {
      chatReceived: (eO = function(OO) {
        var DO, MO, TO;
        return {
          id: OO,
          name: null !== (DO = AO.g.getName(OO)) && void 0 !== DO ? DO : null,
          local: (0, sO.g)() === OO,
          profileEffect: null !== (MO = null === (TO = (0, AO.j)(OO)) || void 0 === TO ? void 0 : TO.profileEffect) && void 0 !== MO ? MO : null
        }
      }, {
        watch: OO => (0, LO.o)("chat", (DO => {
          let {
            serverChatMsgId: MO,
            worldCodeLineId: TO,
            content: SO,
            chatterEId: HO,
            chatterObjectsToReplay: IO,
            worldCodeOutput: uO
          } = DO;
          null !== uO && void 0 !== uO && uO.consoleOnly || OO({
            serverChatMsgId: null !== MO && void 0 !== MO ? MO : null,
            worldCodeLineId: null !== TO && void 0 !== TO ? TO : null,
            content: SO,
            author: HO ? eO(HO) : null,
            hiddenFromReplay: !0 === IO
          })
        }))
      }),
      chatRemoved: XO
    };
    var eO;
    const yO = {
      sendChatMessage(OO) {
        var DO, MO;
        let {
          xu: TO,
          channelName: SO
        } = OO;
        return null !== (DO = null === (MO = (0, IO.l)()) || void 0 === MO ? void 0 : MO.clientApi.sendChat(TO, SO)) && void 0 !== DO && DO
      }
    };
    var iO = MO(861),
      YO = MO(43782),
      WO = MO(2555);
    const fO = [0, 0, 0],
      NO = {
        codeBlockClickable(OO) {
          var DO;
          const MO = (0, IO.l)();
          if (null === MO || void 0 === MO || !MO.isSessionLive) return !1;
          const TO = MO.api;
          if (0 !== (YO.q.playerFlags(TO.apiView, 0) & YO.Fd.Crouching)) return !1;
          const SO = TO.queries.directorEntity(TO.localId) >= YO.kb.BYTES ? TO.memoryData(TO.scratch(), YO.kb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === SO) return !1;
          for (let HO = 0; HO < 3; HO++) fO[HO] = YO.kb.feet(SO, 0, HO);
          return fO[1] += YO.kb.eyeHeight(SO, 0),
            function(OO, DO, MO) {
              return (0, WO.m)(OO, DO) < MO
            }(fO, OO, null !== (DO = aO.c.get("blockReach")) && void 0 !== DO ? DO : iO.g.tg)
        }
      },
      lO = {
        clickCodeBlock(OO) {
          var DO;
          null === (DO = (0, IO.l)()) || void 0 === DO || DO.clickCodeBlock(OO)
        }
      };
    var dO = MO(43791),
      qO = MO(44142),
      hO = MO(685);
    const rO = ["description", "label"];
    var cO = MO(7722),
      JO = MO(43807),
      BO = MO(43789),
      mO = MO(43813);

    function FO(OO) {
      if (null === OO) return null;
      const DO = [];
      for (const MO of OO) {
        const OO = Object.keys(MO)[0];
        if ("VD" === OO) {
          const {
            str: OO,
            style: TO,
            clickableUrl: SO
          } = MO.VD, HO = Object.keys(OO)[0], IO = OO[HO];
          "string" !== HO && "styledEntityName" !== HO && "styledTranslatedText" !== HO || DO.push({
            str: IO,
            style: TO,
            clickableUrl: SO
          })
        } else DO.push(MO[OO])
      }
      return DO
    }
    const tO = {
      screenPos(OO) {
        var DO, MO;
        return null !== (DO = null === (MO = (0, IO.l)()) || void 0 === MO ? void 0 : MO.renderFrame.projectWorldPosToScreenPos(OO)) && void 0 !== DO ? DO : {
          x: 0,
          y: 0
        }
      }
    };
    let oO = !1;

    function vO() {
      oO || (oO = !0, (0, RO.n)(ZO.ic.ProgressBarUpdate, (OO => {
        const DO = (0, mO.e)(OO);
        (0, mO.c)(DO) && LO.k.kL("progressBarUpdate", DO, !0)
      })), (0, RO.n)(JO.u, (OO => {
        const DO = (0, mO.d)(JO.u, OO);
        DO && LO.k.kL("middleScreenBarInitiate", {
          duration: DO.YH,
          WH: DO.WH,
          horizBarRemOffset: DO.fH
        }, !0)
      })), (0, RO.n)(ZO.ic.RemoveMiddleScreenBar, (() => {
        LO.k.kL("middleScreenBarRemove")
      })), (0, RO.n)(JO.X, (OO => {
        const DO = (0, mO.d)(JO.X, OO);
        if (DO) {
          var MO;
          const OO = DO.HO ? null === (MO = (0, IO.l)()) || void 0 === MO ? void 0 : MO.renderFrame.projectDirectionToScreenPos(DO.HO) : void 0;
          LO.k.kL("sendHitmarker", {
            SO: DO.SO,
            screenPos: OO
          }, !0)
        }
      })), (0, RO.n)(JO.bb, (OO => {
        const DO = (0, mO.d)(JO.bb, OO);
        if (DO) {
          const {
            id: OO,
            position: MO,
            style: TO,
            TI: SO,
            HI: HO
          } = DO;
          LO.k.kL("setDirectionArrow", {
            id: OO,
            position: MO,
            style: TO,
            text: FO(SO),
            HI: HO
          }, !0)
        }
      })), (0, RO.n)(JO.h, (OO => {
        const DO = (0, mO.d)(JO.h, OO);
        DO && LO.k.kL("clearDirectionArrow", {
          id: DO.id
        }, !0)
      })), (0, RO.n)(JO.o, (OO => {
        const DO = (0, mO.d)(JO.o, OO);
        DO && LO.k.kL("flyingMiddleMessage", {
          content: FO(DO.vD),
          GD: DO.GD,
          nD: DO.nD
        }, !0)
      })), (0, RO.n)(ZO.ic.WorldVariation, (OO => {
        const DO = (0, mO.e)(OO);
        if ("string" === typeof DO) {
          const OO = DO === hO.e ? null : {
            message: `Currently loaded as variation: ${DO}`,
            type: "Warning"
          };
          LO.k.kL("showPermanentBottomMessage", OO, !0)
        }
      })), (0, RO.n)(JO.E, (OO => {
        const DO = (0, mO.d)(JO.E, OO);
        DO && function(OO, DO) {
          const {
            type: MO,
            params: TO
          } = function(OO) {
            const DO = OO.type;
            return {
              type: DO,
              params: OO[DO]
            }
          }(DO), SO = {
            ...TO
          };
          for (const HO of rO) SO[HO] && (SO[HO] = FO(SO[HO]));
          cO.b.queueQTE(OO, MO, SO).getResult().then((DO => {
            var MO;
            "boolean" === typeof DO && (null === (MO = (0, IO.l)()) || void 0 === MO || MO.send(BO.d.QteResponse, {
              qteId: OO,
              qteResponse: DO
            }))
          }))
        }(DO.id, DO.OM)
      })), (0, RO.n)(JO.P, (OO => {
        const DO = (0, mO.d)(JO.P, OO);
        "number" === typeof DO && cO.b.cancelQTE(DO)
      })), (0, RO.i)((() => {
        cO.b.reset()
      })), (0, RO.l)((() => {
        cO.b.reset()
      })), (0, RO.n)(ZO.ic.EditItemCraftingRecipes, (OO => {
        const DO = (0, mO.e)(OO);
        (0, mO.c)(DO) && LO.k.kL("craftingRecipesEdited", {
          itemName: DO.craftingRecipeItemName,
          recipesForItem: DO.recipesForItem
        })
      })), (0, RO.n)(JO.O, (OO => {
        const DO = (0, mO.d)(JO.O, OO);
        DO && LO.k.kL("craftingRecipesEdited", {
          itemName: DO.OO,
          recipesForItem: []
        })
      })))
    }
    var VO = MO(13);
    const bO = [{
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

    function GO(OO) {
      return YO.q.playerFlags(OO.api.apiView, 0)
    }
    const nO = {
        freeCamera: (0, sO.d)((OO => () => {
          const DO = OO.isSessionLive && 0 !== (GO(OO) & YO.Fd.FreeCamMoves),
            MO = OO.freeCameraAllowed() && null === VO.e.get("scriptedCameraFacing");
          return bO[(MO ? 2 : 0) + (DO ? 1 : 0)]
        }), bO[0], (OO => (0, HO.p)(OO)))
      },
      OD = {
        setFreeCameraMovesFly: OO => {
          var DO;
          null === (DO = (0, IO.l)()) || void 0 === DO || DO.setFreeCameraMovesFly(OO)
        }
      },
      DD = {
        freeCameraPos: () => {
          const OO = (0, IO.l)();
          return null !== OO && void 0 !== OO && OO.isSessionLive && OO.renderFrame.hasView && 0 !== (GO(OO) & YO.Fd.FreeCam) ? OO.renderFrame.cameraPosition : null
        }
      };
    var MD = MO(2573);
    let TD = !1,
      SD = !1;

    function HD() {
      const OO = (0, IO.l)();
      if (null === OO || void 0 === OO || !OO.isSessionLive) return void(TD = !1);
      const DO = 0 !== (YO.q.playerFlags(OO.api.apiView, 0) & YO.Fd.FreeCam);
      DO !== TD && (TD = DO, function(OO) {
        var DO, MO;
        const TO = (0, MD.m)(null !== (DO = null === (MO = MD.w.toggleFreeCam) || void 0 === MO ? void 0 : MO[0]) && void 0 !== DO ? DO : null);
        LO.k.kL("showBottomMessage", {
          message: `Free Camera ${OO?"Enabled":"Disabled"}${TO?` - Press ${TO} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(DO))
    }
    var ID = MO(390),
      uD = MO(9572);
    var kD = MO(44151),
      aD = MO(44157),
      QD = MO(43837);
    const LD = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let gD = "off";

    function zD(OO) {
      var DO;
      return null === OO ? null : {
        label: null !== (DO = (0, aD.c)(OO, "interactionPrompt")) && void 0 !== DO ? DO : null
      }
    }
    const ED = new Map([
      [YO.nc.Open, {
        label: CO.open
      }],
      [YO.nc.Close, {
        label: CO.close
      }],
      [YO.nc.Milk, {
        label: CO.milk
      }],
      [YO.nc.Shear, {
        label: CO.shear
      }],
      [YO.nc.Tame, {
        label: CO.tame
      }],
      [YO.nc.Feed, {
        label: CO.feed
      }],
      [YO.nc.Ride, {
        label: CO.ride
      }]
    ]);
    class PD {
      constructor() {
        this.target = LD, this.dQ = YO.Uc, this.optionName = null, this.pickaxe = new pO
      }
      read(OO) {
        var DO;
        const MO = YO.q.targetBlockId(OO.api.apiView, 0);
        MO !== this.dQ && (this.dQ = MO, this.optionName = MO === YO.Uc ? null : `${OO.tables.getMetaInfo(MO).rootName}CrosshairText`);
        const TO = null === this.optionName ? null : null !== (DO = OO.tables.getClientOption(this.optionName)) && void 0 !== DO ? DO : null;
        this.pickaxe.update(function(OO, DO) {
          var MO, TO, SO;
          if (0 === (YO.q.playerFlags(OO.api.apiView, 0) & YO.Fd.Breaking) || DO === YO.Uc || 0 === DO) return null;
          const {
            tables: HO
          } = OO;
          if (!0 === HO.getClientOption("creative")) return null;
          const IO = HO.nameOfId(DO),
            uO = null === (MO = OO.items.held()) || void 0 === MO ? void 0 : MO.name,
            kO = null !== (TO = HO.getItemStat(IO, "harvestLevel")) && void 0 !== TO ? TO : 0;
          return (0, ID.Oc)({
            blockHarvestType: HO.getDefaultItemStat(IO, "harvestType"),
            blockHarvestLevel: HO.getDefaultItemStat(IO, "harvestLevel"),
            harvestLevel: kO,
            heldToolType: void 0 === uO ? void 0 : HO.getDefaultItemStat(uO, "harvests"),
            heldToolLevel: void 0 === uO ? void 0 : HO.getDefaultItemStat(uO, "level")
          }) && null !== (SO = uD.p[kO]) && void 0 !== SO ? SO : null
        }(OO, MO)), OO.watchPromptPick(gD);
        const SO = "touch" === gD ? function(OO) {
          var DO;
          const MO = OO.interactLabel;
          return MO === YO.nc.Entity ? zD(OO.promptEntity) : MO === YO.nc.TameWith ? {
            label: (TO = OO.tables.nameOfId(OO.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: TO
            }])
          } : null !== (DO = ED.get(MO)) && void 0 !== DO ? DO : null;
          var TO
        }(OO) : zD(OO.promptEntity);
        return this.target = (0, gO.l)(this.target, {
          interactPrompt: SO,
          blockText: TO,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let xD = null;
    const XD = {
        current: () => {
          var OO, DO;
          return null !== (OO = null === (DO = xD) || void 0 === DO ? void 0 : DO.target) && void 0 !== OO ? OO : LD
        },
        watch: OO => {
          let DO = null;
          const MO = (0, sO.j)((MO => {
            const TO = new PD;
            DO = TO, xD = TO;
            let SO = TO.read(MO);
            OO(SO);
            const IO = (0, HO.r)((() => {
              const DO = TO.read(MO);
              DO !== SO && (SO = DO, OO(DO))
            }));
            return () => {
              IO(), MO.watchPromptPick("off")
            }
          }));
          return () => {
            MO(), xD === DO && (xD = null)
          }
        }
      },
      pD = new kD.e(kD.c);
    const wD = {
        health: zO,
        aura: xO,
        hotbar: QD.e.states.hotbar,
        heldItemAim: QD.e.states.heldItemAim,
        crouching: (0, sO.d)((OO => function(OO) {
          const DO = () => 0 !== (YO.q.playerFlags(OO.apiView, 0) & YO.Fd.Crouching);
          return {
            current: DO,
            watch(OO) {
              let MO = DO();
              return (0, HO.p)((() => {
                const TO = DO();
                TO !== MO && (MO = TO, OO(TO))
              }))
            }
          }
        }(OO.api).current), !1, (OO => (0, HO.p)(OO))),
        flight: (0, sO.d)((OO => () => function(OO) {
          const DO = YO.q.playerFlags(OO.apiView, 0);
          return PO(0 !== (DO & YO.Fd.CanFly), 0 !== (DO & YO.Fd.Flying))
        }(OO.api)), PO(!1, !1), (OO => (0, HO.p)(OO))),
        gliderBoostFuel: (0, sO.d)((OO => () => YO.q.gliderBoostFuel(OO.api.apiView, 0)), 0, (OO => (0, HO.p)(OO))),
        crosshairTarget: XD
      },
      CD = {
        hotbarSlotRequested: QD.e.events.hotbarSlotRequested,
        hotbarScrolled: QD.e.events.hotbarScrolled,
        numberKeyPressed: QD.e.events.numberKeyPressed,
        shotDamageToShow: (ZD = OO => !0 === (0, aD.c)(OO, "showDamageAmounts"), {
          watch: OO => (0, LO.o)("shotPlayer", (DO => {
            let {
              playerId: MO,
              damage: TO,
              wasCrit: SO,
              distance: HO
            } = DO;
            ZD(MO) && OO({
              damage: TO,
              wasCrit: SO,
              distance: HO
            })
          }))
        })
      };
    var ZD;
    const KD = {
        selectHotbarSlot: QD.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: OO => {
          gD = OO
        }
      },
      UD = {
        momentumFrac: function() {
          var OO, DO, MO;
          const TO = (0, IO.l)(),
            SO = null === TO || void 0 === TO || null === (OO = TO.items.held()) || void 0 === OO || null === (DO = OO.attributes) || void 0 === DO || null === (MO = DO.customAttributes) || void 0 === MO ? void 0 : MO.enchantments;
          if (null === TO || null === SO || void 0 === SO || !SO.Momentum) return pD.reset(), 0;
          const HO = TO.api.apiView,
            uO = 0 !== (YO.q.playerFlags(HO, 0) & YO.Fd.Breaking);
          return pD.read(performance.now(), uO, YO.q.momentumFrac(HO, 0))
        }
      };
    var sD = MO(43786);
    const AD = {
      lobbyManage(OO) {
        var DO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.LobbyManage, OO)
      }
    };
    var RD = MO(706),
      jD = MO(41819),
      eD = MO(12649),
      yD = MO(2146),
      iD = MO(4205),
      YD = MO(7744);
    let WD = !1;

    function fD(OO) {
      WD = OO
    }

    function ND() {
      "inGame" !== VO.e.get("gameState") || (0, yD.v)() || LO.k.kL("ctrlCrouchWithoutFullscreen")
    }
    let lD = !1;
    const dD = {
        OpenEmoteWheel: () => {
          fD(!0), lD = !0, queueMicrotask((() => {
            lD && (lD = !1, LO.k.kL("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          LO.k.kL("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, jD.e)() || LO.k.kL("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, jD.e)() || LO.k.kL("XKeyPressed")
        },
        CtrlCrouch: ND,
        "primary-fire": () => {
          LO.k.kL("mouseState", {
            fQ: RD.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          LO.k.kL("mouseState", {
            fQ: RD.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          LO.k.kL("mouseState", {
            fQ: RD.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      qD = {
        OpenEmoteWheel: () => {
          fD(!1), lD ? (lD = !1, (0, eD.b)() || LO.k.kL("requestEmoteWheelHoldOpen")) : LO.k.kL("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: ND,
        "primary-fire": () => {
          LO.k.kL("mouseState", {
            fQ: RD.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          LO.k.kL("mouseState", {
            fQ: RD.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          LO.k.kL("mouseState", {
            fQ: RD.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let hD = !1;

    function rD() {
      hD || (hD = !0, (0, YD.g)((OO => {
        if ((0, SO.b)()) return;
        const DO = (0, YD.e)(OO) ? "primary-fire" : OO.action;
        var MO;
        if (OO.down) {
          if (0 === (OO.flags & iD.d.Synthetic)) {
            var TO;
            null === (TO = dD[DO]) || void 0 === TO || TO.call(dD)
          }
        } else null === (MO = qD[DO]) || void 0 === MO || MO.call(qD)
      })))
    }
    var cD = MO(383),
      JD = MO(1357),
      BD = MO(96),
      mD = MO(4272),
      FD = MO(27),
      tD = MO(43962),
      oD = MO(44160),
      vD = MO(1779),
      VD = MO(4228);
    let bD = !1;
    const GD = {
      sendCodeCollab(OO) {
        var DO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.CodeCollab, (0, BO.n)(OO), (0, VD.h)(OO))
      }
    };
    var nD = MO(12521),
      OM = MO(12542);
    let DM = null,
      MM = !1,
      TM = null;

    function SM() {
      return "inGame" === VO.e.get("gameState") && !(0, jD.e)()
    }
    const HM = {
        OpenInventory: OO => {
          (0, yD.L)(OO, "inventory", (0, sD.n)())
        },
        OpenShop: OO => {
          DM && SM() && (0, yD.R)(OO, cD.s.SHOP, !DM.shopIsEmpty(aO.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: OO => {
          var DO, MO;
          SM() && (0, yD.V)(OO, (0, nD.b)({
            lobbyLeaderboardInfo: aO.c.get("lobbyLeaderboardInfo"),
            lobbyManage: aO.c.get("lobbyManage")
          }), null !== (DO = null === (MO = DM) || void 0 === MO ? void 0 : MO.getClientGameLeaderboardKey()) && void 0 !== DO ? DO : null)
        },
        OpenTasksAndLeaderboard: OO => {
          var DO;
          const MO = null === (DO = DM) || void 0 === DO ? void 0 : DO.getClientGameMapKey();
          MO ? (0, yD.W)(OO, !0, MO) : (0, yD.L)(OO, "retentionFeatures", !(!aO.c.get("_tasks") && !aO.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: mD.f,
        OpenCodeEditor: OO => {
          SM() && function(OO) {
            const DO = (0, IO.l)(),
              MO = null !== DO && void 0 !== DO && DO.isSessionLive ? DO.api : null,
              TO = MO ? MO.gC(MO.localId) : null;
            (0, yD.X)(OO, null !== TO && (0, VD.f)((0, vD.b)()), (() => {
              (0, VD.k)(TO, "key")
            }))
          }(OO)
        },
        HideUi: () => {
          LO.k.kL("showUi", !1)
        }
      },
      IM = {
        HideUi: () => {
          LO.k.kL("showUi", !0)
        }
      };

    function uM() {
      MM || (MM = !0, MO.e(225).then((() => MO(66277))).then((OO => {
        DM = OO
      }), (OO => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", OO)
      })), (0, tD.I)((OO => {
        OO || !(0, tD.l)() || (0, BD.isMobile)() || !FD.g.getItem("disableFullscreen") || (0, yD.v)() || (JD.i.openEscMenu(), (0, oD.i)())
      })), (0, YD.g)((OO => {
        let {
          action: DO,
          down: MO,
          press: TO
        } = OO;
        var HO, IO;
        (0, SO.b)() || (MO ? null === (HO = HM[DO]) || void 0 === HO || HO.call(HM, function(OO) {
          var DO;
          if (0 === OO || (null === (DO = TM) || void 0 === DO ? void 0 : DO.press) !== OO) {
            const DO = {
              press: OO,
              event: (0, OM.d)("inputAction")
            };
            TM = DO, queueMicrotask((() => {
              TM === DO && (TM = null)
            }))
          }
          return TM.event
        }(TO)) : null === (IO = IM[DO]) || void 0 === IO || IO.call(IM))
      })))
    }

    function kM(OO) {
      let {
        taskId: DO,
        progress: MO
      } = OO;
      const TO = aO.c.get("_tasks");
      null !== TO && void 0 !== TO && TO[DO] && aO.c.apply({
        _tasks: {
          ...TO,
          [DO]: {
            ...TO[DO],
            progress: MO
          }
        }
      })
    }
    LO.k.subscribe("clientTaskProgress", (OO => {
      kM(OO)
    }));
    var aM = MO(372),
      QM = MO(107),
      LM = MO(1770),
      gM = MO(2005),
      zM = MO(41803);
    var EM = MO(1804),
      PM = MO(1548);
    const xM = new Map;

    function XM() {
      LO.k.kL("clearUiRequests");
      for (const OO of xM.values()) OO.tearDownNotification();
      xM.clear()
    }
    const pM = {
      completeTask(OO) {
        var DO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.CompleteTask, (0, BO.r)(OO))
      },
      setServerCookie(OO) {
        var DO;
        let {
          key: MO,
          value: TO
        } = OO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.GeneralCookieSet, (0, BO.C)({
          YI: MO,
          WI: TO
        }))
      },
      achievementRequest(OO) {
        var DO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.AchievementRequest, (0, BO.f)(JSON.stringify(OO)))
      },
      answerUiRequest(OO) {
        var DO;
        let {
          id: MO,
          accepted: TO
        } = OO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.UiRequestResp, (0, BO.ab)({
          dI: MO,
          qI: TO,
          hI: 5
        }))
      },
      chooseRewardedAd(OO) {
        var DO;
        let {
          id: MO,
          accepted: TO
        } = OO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.UiRequestResponded, (0, BO._)({
          id: MO,
          accepted: TO
        }))
      },
      answerCreatorPurchase(OO) {
        var DO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.CreatorPurchaseAnswer, (0, BO.v)(OO))
      },
      requestLeaderboard(OO) {
        var DO;
        let {
          category: MO,
          timeframe: TO,
          seeTop: SO
        } = OO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.LeaderboardRequest, {
          category: MO,
          timeframe: TO,
          seeTop: SO
        })
      }
    };
    let wM = !1;

    function CM() {
      wM || (wM = !0, (0, RO.n)(JO.l, (OO => {
        const DO = (0, mO.d)(JO.l, OO);
        "string" === typeof DO && Promise.resolve().then((() => MO(5244))).then((OO => {
          let {
            onCosmeticPackGranted: MO
          } = OO;
          MO(DO)
        }))
      })), (0, RO.n)(JO.$, (OO => {
        const DO = (0, mO.d)(JO.$, OO);
        "number" === typeof DO && LO.k.kL("serverUpdating", Date.now() + DO, !0)
      })), (0, RO.n)(JO.A, (OO => {
        const DO = (0, mO.d)(JO.A, OO);
        if ((0, mO.c)(DO)) {
          const {
            DO: OO,
            MO: MO
          } = DO;
          ! function(OO) {
            let {
              DO: DO,
              MO: MO
            } = OO;
            const TO = null !== DO && void 0 !== DO ? DO : (0, vD.b)().gameNameWithVariation;
            (0, aM.G)(TO) && ((0, zM.m)(), (0, LM.mb)((() => {
              console.log("Received matchmaking order from game server to game", DO), (0, VO.l)("inGameReplay"), (0, gM.navigatePreserveSearch)((0, QM.b)(TO, null !== MO && void 0 !== MO ? MO : void 0))
            }), "video_start"))
          }({
            DO: "string" === typeof OO ? OO : null,
            MO: "string" === typeof MO ? MO : null
          })
        }
      })), (0, RO.n)(ZO.ic.NewUiRequest, (OO => {
        const DO = (0, mO.e)(OO);
        (0, mO.c)(DO) && "number" === typeof DO.id && (0, mO.c)(DO.clientParameters) && function(OO, DO) {
          LO.k.kL("newUiRequest", {
            id: OO,
            clientParameters: DO
          }, !0)
        }(DO.id, DO.clientParameters)
      })), (0, RO.n)(JO.Q, (OO => {
        const DO = (0, mO.d)(JO.Q, OO);
        "number" === typeof DO && function(OO) {
          LO.k.kL("removeUiRequest", OO, !0);
          const DO = xM.get(OO);
          DO && (DO.tearDownNotification(), xM.delete(OO))
        }(DO)
      })), (0, RO.l)(XM), (0, RO.n)(ZO.ic.UiRequestPopup, (OO => {
        const DO = (0, mO.e)(OO);
        if ((0, mO.c)(DO) && "number" === typeof DO.id && ("string" === typeof DO.text || (0, mO.c)(DO.text) && "string" === typeof DO.text.translationKey)) {
          const OO = DO.id;
          ! function(OO, DO, MO, SO) {
            const HO = "string" === typeof DO ? {
                translationKey: DO
              } : DO,
              IO = EM.NotificationProvider.showPromptPopup({
                title: HO.translationKey,
                textOpts: {
                  title: (0, PM.j)(HO.params, TO.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: MO ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            xM.set(OO, IO), IO.getResult().then((DO => {
              xM.delete(OO), "notificationTornDown" !== DO && SO(DO)
            }))
          }(OO, DO.text, !0 === DO.destructive, (DO => {
            pM.answerUiRequest({
              id: OO,
              accepted: DO
            })
          }))
        }
      })), (0, RO.n)(ZO.ic.TopRightHelper, (OO => {
        const DO = (0, mO.e)(OO);
        void 0 !== DO && LO.k.kL("TopRightHelper", DO, !0)
      })), (0, RO.n)(ZO.ic.TaskProgress, (OO => {
        const DO = (0, mO.e)(OO);
        (0, mO.c)(DO) && "string" === typeof DO.taskId && "number" === typeof DO.progress && kM({
          taskId: DO.taskId,
          progress: DO.progress
        })
      })))
    }
    const ZM = iO.g.Bg / 2,
      KM = [ZM, -ZM, -ZM, -ZM, ZM, ZM, -ZM, ZM],
      UM = [0, 0, 0];

    function sM(OO, DO, MO) {
      for (let TO = 0; TO < OO.length; TO += 2)
        if (OO[TO] === DO && OO[TO + 1] === MO) return !0;
      return !1
    }
    const AM = {
      blocksStandingOn: function() {
        const OO = (0, IO.l)();
        if (null === OO) return [];
        const {
          api: DO,
          chunks: MO,
          tables: TO
        } = OO;
        if (!DO.readPosition(DO.localId, UM)) return [];
        const [SO, HO, uO] = UM, kO = Math.ceil(HO) - 1, aO = [], QO = [];
        for (let IO = 0; IO < KM.length; IO += 2) {
          const OO = SO + KM[IO],
            DO = uO + KM[IO + 1];
          if (Number.isInteger(OO) || Number.isInteger(DO)) continue;
          const HO = Math.floor(OO),
            LO = Math.floor(DO);
          if (sM(QO, HO, LO)) continue;
          const gO = MO.dQ(HO, kO, LO);
          TO.isSolidBlockId(gO) && (QO.push(HO, LO), aO.push(TO.nameOfId(gO)))
        }
        return aO
      },
      dropAhead: function() {
        const OO = (0, IO.l)();
        return null !== OO && 0 !== (YO.q.playerFlags(OO.api.apiView, 0) & YO.Fd.DropAhead)
      }
    };
    var RM = MO(42384),
      jM = MO(43923),
      eM = MO(39193),
      yM = MO(43843);
    const iM = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      YM = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function WM() {
      const OO = new Set;
      return {
        add: DO => (OO.add(DO), () => {
          OO.delete(DO)
        }),
        fire() {
          for (const DO of OO) DO()
        }
      }
    }
    const fM = Object.freeze([]);

    function NM(OO, DO) {
      let MO, {
        rereads: TO,
        followLocalId: SO
      } = DO;
      const IO = () => (MO = (0, gO.l)(MO, OO()), MO);
      return {
        current: IO,
        watch(OO) {
          const DO = (0, AO.c)((DO => {
            TO(DO) && OO(IO())
          }));
          if (!SO) return DO;
          let MO = (0, sO.g)();
          const uO = (0, HO.r)((() => {
            const DO = (0, sO.g)();
            DO !== MO && (MO = DO, OO(IO()))
          }));
          return () => {
            DO(), uO()
          }
        }
      }
    }
    const lM = {
        players: NM((function() {
          const OO = AO.g.ids(),
            DO = {};
          for (const HO of OO) {
            var MO, TO, SO;
            DO[HO] = {
              name: null !== (MO = AO.g.getName(HO)) && void 0 !== MO ? MO : null,
              ranks: null !== (TO = AO.g.getSetting(HO, "ranks")) && void 0 !== TO ? TO : fM,
              cosmetics: null !== (SO = (0, AO.j)(HO)) && void 0 !== SO ? SO : null
            }
          }
          return {
            ids: OO,
            byId: DO,
            localId: (0, sO.g)()
          }
        }), {
          rereads: OO => "roster" !== OO.kind || OO.members || OO.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: NM((function() {
          const OO = {};
          for (const SO of AO.g.ids()) {
            var DO, MO, TO;
            OO[SO] = {
              colour: null !== (DO = AO.g.getSetting(SO, "colorInLobbyLeaderboard")) && void 0 !== DO ? DO : null,
              values: null !== (MO = AO.g.getSetting(SO, "lobbyLeaderboardValues")) && void 0 !== MO ? MO : null,
              tags: null !== (TO = AO.g.getSetting(SO, "lobbyLeaderboardTags")) && void 0 !== TO ? TO : null
            }
          }
          return OO
        }), {
          rereads: function(OO) {
            if ("roster" !== OO.kind) return "reset" === OO.kind;
            const {
              members: DO,
              settings: MO
            } = OO;
            return DO || MO.has("colorInLobbyLeaderboard") || MO.has("lobbyLeaderboardValues") || MO.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      dM = {
        cosmeticsUpdated: {
          watch: OO => (0, AO.c)((DO => {
            if ("cosmetics" !== DO.kind) return;
            const MO = (0, sO.g)();
            OO(DO.updates.map((OO => {
              let {
                ND: DO,
                lD: TO,
                dD: SO
              } = OO;
              return {
                local: DO === MO,
                lD: TO,
                dD: SO
              }
            })))
          }))
        }
      };
    var qM = MO(5791),
      hM = MO(2341),
      rM = MO(1173),
      cM = MO(44018);
    let JM = !1,
      BM = null;
    var mM = MO(38994);
    const FM = {
      setShopOpen(OO) {
        var DO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.ShopMenuChanged, (0, BO.V)(OO))
      },
      buyShopItem(OO) {
        var DO;
        let {
          categoryKey: MO,
          itemKey: TO,
          userInput: SO
        } = OO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.send(BO.d.ItemBought, {
          categoryKey: MO,
          itemKey: TO,
          shopVersion: aO.c.get("_shopVersion"),
          userInput: SO
        })
      },
      saveBedwarsQuickBuy(OO) {
        var DO;
        let {
          pins: MO
        } = OO;
        null === (DO = (0, IO.l)()) || void 0 === DO || DO.clientApi.sendMessageToServer(mM.d, {
          bedwarsQuickBuyPins: MO
        })
      }
    };
    let tM = !1;
    var oM = MO(7615);
    const vM = iD.w.LookFrozen | iD.w.ClicksSuppressed;

    function VM(OO, DO) {
      var MO;
      null !== (MO = (0, IO.l)()) && void 0 !== MO && MO.send(OO, DO) || console.warn(`[bloxd-wasm-client] message ${OO} not sent: no live game or the core's command ring is full`)
    }(0, RO.n)(JO.cb, (OO => {
      const DO = (0, mO.d)(JO.cb, OO);
      void 0 !== DO && LO.k.kL("setDiscordReportKey", DO)
    }));
    const bM = {
      ignorePlayer(OO) {
        VM(BO.d.IgnoreUser, (0, BO.F)({
          QQ: OO
        }))
      },
      reportPlayer(OO) {
        let {
          playerId: DO,
          chatMsgId: MO,
          contextChatMsgIds: TO,
          policy: SO,
          details: HO
        } = OO;
        VM(BO.d.UserReport, (0, BO.fb)({
          ta: DO,
          oa: MO,
          policy: SO,
          Ku: HO,
          va: TO
        }))
      },
      reportWorldCodeChat(OO) {
        let {
          chatMsgId: DO,
          policy: MO,
          details: TO
        } = OO;
        VM(BO.d.UserReport, (0, BO.fb)({
          ta: "",
          oa: DO,
          policy: MO,
          Ku: TO,
          va: []
        }))
      },
      requestDiscordReportKey(OO) {
        VM(BO.d.ReqDiscordReportKey, (0, BO.O)(OO))
      },
      reportLobbyOrGame(OO) {
        let {
          target: DO,
          policy: MO,
          details: TO
        } = OO;
        "customGame" === DO ? VM(BO.d.CustomGameReport, (0, BO.x)({
          policy: MO,
          Ku: TO
        })) : VM(BO.d.LobbyReport, (0, BO.J)({
          policy: MO,
          Ku: TO
        }))
      },
      updateMyCosmetic(OO) {
        VM(BO.d.UpdateMyCosmetic, (0, BO.eb)(OO))
      },
      holdEmoteWheel(OO) {
        !OO || WD ? (0, oM.k)(vM, OO ? vM : 0) : LO.k.kL("requestEmoteWheelHoldRelease")
      }
    };
    var GM = MO(44169),
      nM = MO(9579);
    const OT = [0, 0, 0],
      DT = [0, 0, 0],
      MT = [0, 0, 0],
      TT = {
        blockAtViewPoint(OO) {
          let {
            x: DO,
            y: MO
          } = OO;
          const TO = (0, IO.l)();
          if (null === TO || void 0 === TO || !TO.renderFrame.hasView) return null;
          const {
            renderFrame: SO,
            clientApi: HO,
            api: uO
          } = TO;
          let kO = 0;
          return function(OO, DO, MO, TO, SO, HO) {
            const IO = [Math.floor(DO[0]), Math.floor(DO[1]), Math.floor(DO[2])],
              uO = [0, 0, 0],
              kO = [1 / 0, 1 / 0, 1 / 0],
              aO = [1 / 0, 1 / 0, 1 / 0];
            for (let gO = 0; gO < 3; gO++) uO[gO] = Math.sign(MO[gO]), 0 !== uO[gO] && (aO[gO] = Math.abs(1 / MO[gO]), kO[gO] = (IO[gO] + (uO[gO] > 0 ? 1 : 0) - DO[gO]) / MO[gO]);
            let QO = 0,
              LO = Math.abs(MO[0]) > Math.abs(MO[1]) ? 0 : 1;
            for (Math.abs(MO[2]) > Math.abs(MO[LO]) && (LO = 2); QO <= TO;) {
              if (OO(IO[0], IO[1], IO[2])) return SO[0] = IO[0], SO[1] = IO[1], SO[2] = IO[2], HO[0] = 0, HO[1] = 0, HO[2] = 0, HO[LO] = -uO[LO], !0;
              LO = kO[0] < kO[1] ? 0 : 1, kO[2] < kO[LO] && (LO = 2), QO = kO[LO], IO[LO] += uO[LO], kO[LO] += aO[LO]
            }
            return !1
          }(((OO, DO, MO) => (kO = HO.getBlockId(OO, DO, MO), 0 !== kO)), SO.cameraPosition, function(OO, DO, MO, TO) {
            const SO = 2 * DO - 1,
              HO = 1 - 2 * MO,
              IO = OO(0) - SO * OO(3),
              uO = OO(4) - SO * OO(7),
              kO = OO(8) - SO * OO(11),
              aO = OO(1) - HO * OO(3),
              QO = OO(5) - HO * OO(7),
              LO = OO(9) - HO * OO(11);
            TO[0] = uO * LO - kO * QO, TO[1] = kO * aO - IO * LO, TO[2] = IO * QO - uO * aO;
            const gO = TO[0] * OO(3) + TO[1] * OO(7) + TO[2] * OO(11) < 0 ? -1 : 1,
              zO = Math.hypot(TO[0], TO[1], TO[2]) * gO;
            return TO[0] /= zO, TO[1] /= zO, TO[2] /= zO, TO
          }((OO => YO.q.viewProj(uO.apiView, 0, OO)), DO, MO, OT), 128, DT, MT) ? {
            pos: [DT[0], DT[1], DT[2]],
            normal: [MT[0], MT[1], MT[2]],
            name: (0, nM.h)(kO)
          } : null
        }
      },
      ST = {
        setBlockHighlight(OO) {
          var DO;
          null === (DO = (0, IO.l)()) || void 0 === DO || DO.setBlockHighlight(OO)
        }
      };
    var HT = MO(2612),
      IT = MO(44175),
      uT = MO(43999),
      kT = MO(44181),
      aT = MO(2759),
      QT = MO(888);
    const LT = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      gT = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * LT.fallbackRem,
        asked: new Set
      },
      zT = 2e3,
      ET = 4;
    let PT = [],
      xT = !1,
      XT = !1,
      pT = !1;
    const wT = new Set,
      CT = [];
    let ZT = 0,
      KT = null;

    function UT() {
      return xT && (0, IT.h)()
    }

    function sT() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TO.gameBridge.latest("inventory");
      if (pT && !XT) {
        for (const MO of OO.player) {
          var DO;
          if (null !== MO) AT(null !== (DO = MO.icon) && void 0 !== DO ? DO : MO.name, LT)
        }
        for (const OO of [...YO.F, ...PT]) AT(OO, gT);
        jT()
      }
    }

    function AT(OO, DO) {
      DO.asked.has(OO) || wT.has(OO) || ("model" === TO.gameBridge.lookup("itemIcon", OO).kind ? (DO.asked.add(OO), CT.push({
        name: OO,
        slot: DO
      })) : wT.add(OO))
    }

    function RT(OO) {
      PT = OO, sT()
    }

    function jT() {
      !pT || XT || null !== KT || 0 === CT.length || ZT >= ET || (KT = (0, QT.d)((() => {
        KT = null;
        const OO = CT.shift();
        void 0 !== OO && pT && (ZT++, async function(OO, DO) {
          var MO, SO;
          if (await (0, IT.m)(), !pT) return void DO.asked.delete(OO);
          if (!(0, IT.h)()) return void(XT = !0);
          const HO = window.devicePixelRatio,
            IO = null !== (MO = null === (SO = document.querySelector(DO.icon)) || void 0 === SO ? void 0 : SO.getBoundingClientRect().width) && void 0 !== MO ? MO : 0,
            uO = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            kO = Math.round((IO > 0 ? IO : DO.fallbackRem * uO) * HO);
          try {
            await TO.gameBridge.query("blockIcon", {
              name: OO,
              size: kO,
              lineWidth: (0, aT.e)(HO)
            }) || DO.asked.delete(OO)
          } catch {
            DO.asked.delete(OO)
          }
        }(OO.name, OO.slot).finally((() => {
          ZT--, jT()
        })), jT())
      }), {
        timeoutMs: zT
      }))
    }
    var eT = MO(9569),
      yT = MO(44186),
      iT = MO(44190),
      YT = MO(6199),
      WT = MO(6207);
    let fT = null,
      NT = null;

    function lT(OO) {
      const DO = OO.startsWith(WT.j),
        [MO, TO = MO, SO = MO] = (DO ? OO.slice(WT.j.length) : OO).split(WT.g);
      return {
        top: MO,
        left: TO,
        right: SO,
        half: DO
      }
    }

    function dT(OO) {
      const DO = null === fT ? void 0 : (0, YT.e)(OO),
        MO = void 0 === DO ? 0 : fT.codes[DO];
      return 0 === MO ? void 0 : fT.pool[MO - 1]
    }
    var qT = MO(6191);
    let hT = null,
      rT = null;
    let cT = null,
      JT = null;

    function BT(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = JT) || void 0 === MO ? void 0 : MO.drawnBlockModelIconUrl(OO)) && void 0 !== DO ? DO : null
    }
    var mT = MO(41321),
      FT = MO(41351);
    const tT = "item:";
    let oT = null,
      vT = null,
      VT = null,
      bT = null,
      GT = !1,
      nT = !1;

    function OS() {
      return nT || (nT = !0, (cT ??= MO.e(4).then((() => MO(66308))).then((OO => (JT = OO, !0)), (OO => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", OO), !1))), cT).then((OO => {
        OO && (0, HT.b)()
      }))), VT ??= Promise.all([(0, qT.f)(), (NT ??= MO.e(1).then((() => MO(66295))).then((OO => {
        let {
          BLOCK_FACE_RUNS: DO,
          BLOCK_FACES: MO,
          MAX_FACE_ITEM_ID: TO
        } = OO;
        fT = {
          codes: (0, WT.C)(DO, TO + 1),
          pool: MO.split(WT.t).map(lT)
        }
      }), (OO => {
        throw NT = null, OO
      })), NT), (0, FT.f)(), MO.e(296).then((() => MO(38979)))]).then((OO => {
        let [, , DO, MO] = OO;
        DO.followBundledTextures(), oT = DO, vT = MO, (0, HT.b)()
      }), (OO => {
        VT = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", OO)
      })), VT
    }

    function DS(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = (0, mT.k)()) || void 0 === MO ? void 0 : MO.textureUrl(OO)) && void 0 !== DO ? DO : oT.itemSpriteUrl(OO)
    }

    function MS(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = (0, mT.k)()) || void 0 === MO ? void 0 : MO.textureUrl(OO)) && void 0 !== DO ? DO : oT.blockTextureUrl(OO)
    }

    function TS(OO) {
      var DO;
      return null !== (DO = (0, qT.b)(OO)) && void 0 !== DO ? DO : OO
    }

    function SS(OO) {
      const DO = (0, mT.k)();
      return null !== DO && (null !== DO.textureUrl(TS(OO)) || function(OO) {
        var DO, MO;
        return null !== (DO = null === (MO = JT) || void 0 === MO ? void 0 : MO.blockModelIconModels(OO)) && void 0 !== DO ? DO : [OO]
      }(OO).some((OO => null !== DO.modelUrl(OO))))
    }

    function HS(OO, DO) {
      var MO, TO, SO;
      return null !== (MO = null !== (TO = null !== (SO = MS(OO)) && void 0 !== SO ? SO : null === DO || void 0 === DO ? void 0 : DO.rotated[OO]) && void 0 !== TO ? TO : null === DO || void 0 === DO ? void 0 : DO.animated[OO]) && void 0 !== MO ? MO : oT.notFoundUrl()
    }

    function IS(OO) {
      return void 0 !== (0, YT.e)(OO) ? OO : /^[1-9][0-9]*$/.test(OO) ? (0, YT.i)(Number(OO)) : void 0
    }

    function uS(OO) {
      var DO;
      if (OO.startsWith(tT)) {
        var MO;
        const DO = (0, qT.b)(OO.slice(5));
        return null !== (MO = void 0 === DO ? null : DS(DO)) && void 0 !== MO ? MO : oT.notFoundUrl()
      }
      return null !== (DO = oT.particleUrl(OO)) && void 0 !== DO ? DO : oT.notFoundUrl()
    }

    function kS(OO, DO) {
      return "StairsBlock" === OO ? OO : DO ? "SlabBlock" : "CubeBlock"
    }
    const aS = {
        async blockIcon(OO) {
          var DO;
          let {
            name: TO,
            size: SO,
            lineWidth: HO
          } = OO;
          await OS();
          const IO = null !== (DO = IS(TO)) && void 0 !== DO ? DO : TO,
            uO = function(OO, DO, MO) {
              return null !== JT && JT.hasBlockModelIcon(OO) ? JT.getBlockModelIconUrl(OO, DO, MO) : null
            }(IO, SO, HO);
          if (null !== uO) return uO;
          const kO = dT(IO),
            aO = (0, YT.e)(IO),
            QO = void 0 === aO || null === vT ? void 0 : vT.itemTypeNameOf(aO);
          if (null === oT || void 0 === kO) return "";
          const LO = [kO.top, kO.left, kO.right].some((OO => null === MS(OO))),
            gO = LO ? await (bT ??= MO.e(10).then((() => MO(39242))).then((OO => (GT && (GT = !1, (0, HT.b)()), {
              rotated: OO.rotatedBlockTextures,
              animated: OO.animatedBlockTextures
            })), (OO => (bT = null, GT = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", OO), null))), bT) : null;
          if (LO && null === gO) return "";
          const zO = {
              top: HS(kO.top, gO),
              left: HS(kO.left, gO),
              right: HS(kO.right, gO),
              itemType: kS(QO, kO.half)
            },
            EO = (0, mT.i)(),
            PO = 0 === EO ? IO : `${IO}#${EO}`;
          return (await (hT ??= MO.e(2).then((() => MO(66303))).then((OO => (rT = OO, OO)), (OO => {
            throw hT = null, OO
          })), hT)).drawBlockIconUrl(PO, SO, HO, (() => zO))
        }
      },
      QS = {
        itemIcon: function(OO) {
          var DO, MO, SO, HO;
          if (null === oT) return OS(), TO.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(OO);
          if ((0, yT.h)(OO)) return {
            kind: "icon",
            url: null !== (MO = null !== (SO = null === (HO = (0, mT.k)()) || void 0 === HO ? void 0 : HO.textureUrl(OO)) && void 0 !== SO ? SO : oT.ingameIconUrl(OO)) && void 0 !== MO ? MO : oT.notFoundUrl()
          };
          if (OO.startsWith(yT.d)) return {
            kind: "icon",
            url: uS(OO.slice(yT.d.length))
          };
          if (0 === (0, YT.l)()) return (0, iT.d)(), TO.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(OO);
          const IO = null !== (DO = IS(OO)) && void 0 !== DO ? DO : OO,
            uO = (0, YT.e)(IO),
            kO = void 0 === uO ? void 0 : vT.itemTypeNameOf(uO);
          if (void 0 !== dT(IO)) return {
            kind: "drawnBlock"
          };
          const aO = function(OO) {
            var DO;
            return null !== (DO = DS(TS(OO))) && void 0 !== DO ? DO : oT.notFoundUrl()
          }(IO);
          if (function(OO) {
              return null !== JT && JT.hasBlockModelIcon(OO)
            }(IO) && !SS(IO)) return {
            kind: "model",
            url: aO,
            drawn: BT(IO)
          };
          if ("Gun" === kO) return {
            kind: "gun",
            url: aO
          };
          if (void 0 !== uO && "GrayscaleArmour" === vT.itemTypeOf(uO) || Object.hasOwn(eT.d, IO)) {
            var QO;
            const DO = null !== (QO = (0, eT.f)(OO)) && void 0 !== QO ? QO : (0, eT.f)(IO);
            if (DO) return {
              kind: "item",
              url: aO,
              tint: DO
            }
          }
          return {
            kind: "item",
            url: aO
          }
        },
        hasIcon: function(OO) {
          return void 0 !== IS(OO) || (0, yT.h)(OO) || OO.startsWith(yT.d)
        },
        isItemName: function(OO) {
          return void 0 !== IS(OO)
        }
      };

    function LS() {
      (0, TO.installPageSources)({
        commands: {
          ...TO.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: uT.i,
          prewarmCreativeIcons: RT
        },
        queries: aS,
        lookups: {
          ...TO.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...QS,
          hC: uT.f,
          drawCallStats: kT.j,
          iconsDrawAhead: UT
        }
      }), (0, HT.b)(), OS(), (0, BD.isWebKit)() || (0, IT.m)(), xT || (xT = !0, LO.k.subscribe("gameJoined", (() => {
        var OO;
        pT = !1, null === (OO = KT) || void 0 === OO || OO(), KT = null;
        for (const {
            name: DO,
            slot: MO
          }
          of CT.splice(0)) MO.asked.delete(DO)
      })), LO.k.subscribe("gamePlayable", (() => {
        pT = !0, sT()
      })), TO.gameBridge.subscribe("inventory", sT), TO.gameBridge.subscribe("itemIconsVersion", (() => {
        wT.clear(), sT()
      })))
    }
    var gS = MO(664),
      zS = MO(44198);

    function ES(OO) {
      return OO.map(Math.floor).join(" ")
    }

    function PS(OO) {
      return null === OO.amount || 1 === OO.amount ? OO.name : `${OO.amount} ${OO.name}`
    }
    var xS = MO(43845);

    function XS(OO) {
      var DO, MO, TO;
      if (!OO) return xS.f;
      const SO = OO.playerFeet();
      if (!SO) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: HO,
        heldSlot: IO
      } = OO.inventory();
      return function(OO) {
        const DO = [];
        null !== OO.game && DO.push(`Game: ${OO.game}.`);
        const MO = null === OO.health ? "" : `, health ${Math.round(OO.health)}${null===OO.maxHealth?"":` of ${Math.round(OO.maxHealth)}`}`;
        DO.push(`The player (the creator) stands at ${ES(OO.position)}${MO}, ${OO.creative?"in":"not in"} creative mode.`);
        const TO = OO.slots[OO.heldSlot];
        DO.push(TO ? `Holding (slot ${OO.heldSlot}): ${PS(TO)}.` : `Holding nothing (slot ${OO.heldSlot} is empty).`);
        const SO = OO.slots.flatMap(((OO, DO) => OO ? [`slot ${DO}: ${PS(OO)}`] : []));
        DO.push(SO.length > 0 ? `Inventory: ${SO.join(", ")}.` : "Inventory: empty.");
        const HO = DO => Math.hypot(DO.position[0] - OO.position[0], DO.position[1] - OO.position[1], DO.position[2] - OO.position[2]),
          IO = [...OO.nearby].sort(((OO, DO) => HO(OO) - HO(DO)));
        if (0 === IO.length) DO.push("No other players or mobs are near enough to see.");
        else {
          DO.push("Near them, nearest first:");
          for (const OO of IO.slice(0, 20)) {
            const MO = "player" === OO.kind ? `player "${OO.name||"?"}"` : OO.name && OO.name !== OO.kind ? `${OO.kind} "${OO.name}"` : OO.kind,
              TO = Math.round(HO(OO));
            DO.push(`- ${MO} at ${ES(OO.position)}, ${TO} block${1===TO?"":"s"} away`)
          }
          IO.length > 20 && DO.push(`- and ${IO.length-20} more further away`)
        }
        return OO.droppedItems > 0 && DO.push(`${OO.droppedItems} dropped item${1===OO.droppedItems?" is":"s are"} on the ground nearby.`), DO.join("\n")
      }({
        game: null !== (DO = (0, vD.b)().gameNameWithVariation) && void 0 !== DO ? DO : null,
        position: SO,
        health: null !== (MO = aO.c.get("_health")) && void 0 !== MO ? MO : null,
        maxHealth: null !== (TO = aO.c.get("_totalMaxHealth")) && void 0 !== TO ? TO : null,
        creative: !0 === aO.c.get("creative"),
        heldSlot: IO,
        slots: HO,
        nearby: OO.nearby(),
        droppedItems: OO.droppedItems()
      })
    }

    function pS(OO) {
      if (null === OO || void 0 === OO || !OO.isCoreRunning) return null;
      const {
        api: DO,
        chunks: MO,
        items: TO,
        tables: SO
      } = OO;
      return {
        playerFeet() {
          const OO = DO.gC(DO.localId);
          return null !== OO && void 0 !== OO && OO.every(Number.isFinite) ? OO : null
        },
        chunkBlocks: OO => MO.isLoaded(OO[0], OO[1], OO[2]) ? (OO, DO, TO) => MO.dQ(OO, DO, TO) : null,
        blockName: OO => SO.nameOfId(OO),
        inventory: () => ({
          slots: TO.playerItems().map((OO => OO ? {
            name: OO.name,
            amount: OO.amount
          } : null)),
          heldSlot: TO.selectedSlot
        }),
        nearby() {
          const MO = [];
          for (let SO = 0; SO < DO.idStr.length; SO++) {
            var TO;
            const HO = DO.idStr[SO],
              IO = DO.serverIds[SO],
              uO = DO.kinds[SO];
            if (null === HO || DO.isLocal(IO) || uO >>> YO.d !== YO.p.Lifeform) continue;
            const kO = DO.gC(IO),
              aO = gS.j[uO & YO.g];
            kO && void 0 !== aO && MO.push({
              kind: "Player" === aO ? "player" : aO,
              name: null !== (TO = OO.clientApi.getEntityName(HO)) && void 0 !== TO ? TO : null,
              position: kO
            })
          }
          return MO
        },
        droppedItems() {
          let OO = 0;
          for (let MO = 0; MO < DO.idStr.length; MO++) null !== DO.idStr[MO] && DO.kinds[MO] >>> YO.d === YO.p.Item && OO++;
          return OO
        }
      }
    }
    const wS = {
        worldCodeAiChunk: OO => Promise.resolve(function(OO, DO) {
          if (!OO) return xS.d;
          const MO = OO.playerFeet();
          if (!MO) return "The player isn't in the world yet, so no blocks can be seen.";
          const TO = iO.g.UL,
            SO = (0, zS.j)(null !== DO && void 0 !== DO ? DO : MO, TO),
            HO = OO.chunkBlocks(SO);
          return HO ? (0, zS.d)(SO, TO, ((DO, MO, TO) => {
            const SO = HO(DO, MO, TO);
            return 0 === SO ? null : OO.blockName(SO).split("|")[0]
          }), MO) : `The chunk from ${SO.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${MO.map(Math.floor).join(" ")}.`
        }(pS((0, IO.l)()), OO)),
        worldCodeAiGameState: () => Promise.resolve(XS(pS((0, IO.l)())))
      },
      CS = function(OO) {
        const DO = WM(),
          TO = WM(),
          SO = new Set,
          HO = new Set,
          IO = () => {
            var DO, MO;
            return null !== (DO = null === (MO = OO.runtime()) || void 0 === MO ? void 0 : MO.currentViewer) && void 0 !== DO ? DO : null
          };
        let uO = null,
          kO = null;
        const aO = (OO, DO) => ({
            current: OO,
            watch(MO) {
              let TO = OO();
              return DO.add((() => {
                const DO = OO();
                DO !== TO && (TO = DO, MO(DO))
              }))
            }
          }),
          QO = OO => ({
            watch: DO => (OO.add(DO), () => {
              OO.delete(DO)
            })
          }),
          zO = OO => {
            const DO = IO(),
              MO = null === DO || void 0 === DO ? void 0 : DO.view;
            DO && MO && DO.seek(Math.max(0, Math.min(MO.totalTicks - 1, MO.fL + OO * KO.zd)))
          },
          EO = {
            replay: aO((() => {
              var OO;
              const DO = IO(),
                MO = null !== (OO = null === DO || void 0 === DO ? void 0 : DO.view) && void 0 !== OO ? OO : null;
              return null === DO || null === MO || MO.state === KO.jd.None ? (uO = null, null) : (uO = (0, gO.l)(uO, {
                id: DO.id,
                fL: MO.fL,
                totalTicks: MO.totalTicks,
                Sg: KO.zd,
                playing: MO.state === KO.jd.Playing,
                speed: MO.speed,
                cameraMode: MO.cameraMode,
                freecam: "freecam" === MO.cameraMode
              }), uO)
            }), DO),
            replayEdits: aO((() => {
              var OO;
              const DO = IO(),
                MO = null !== (OO = null === DO || void 0 === DO ? void 0 : DO.view) && void 0 !== OO ? OO : null;
              return null === DO || null === MO || MO.state === KO.jd.None ? (kO = null, null) : (kO = (0, gO.l)(kO, {
                cameraKeyframes: [...DO.keyframes],
                playbackMark: MO.mark,
                fileName: DO.fileName,
                unsavedChanges: DO.unsavedChanges,
                suggestSaveAs: DO.suggestSaveAs
              }), kO)
            }), DO),
            replayRecorder: aO((() => {
              var DO, MO;
              return null !== (DO = null === (MO = OO.runtime()) || void 0 === MO ? void 0 : MO.recorder.current) && void 0 !== DO ? DO : yM.e.states.replayRecorder.current()
            }), TO),
            replayVideoExporting: {
              current: jM.d,
              watch: OO => (0, LO.o)("replayViewer|videoExportChanged", (() => {
                OO((0, jM.d)())
              }))
            }
          },
          PO = {
            replayUiActionRequested: QO(HO),
            replayViewerRequested: QO(SO)
          },
          xO = OO => {
            for (const DO of SO) DO(OO)
          },
          XO = () => {
            var TO;
            !0 === (null === (TO = IO()) || void 0 === TO ? void 0 : TO.isOpen) && Promise.all([MO.e(139), MO.e(96)]).then((() => MO(66284))).then((MO => {
              let {
                startWasmReplayVideoExport: TO
              } = MO;
              return TO({
                viewer: IO,
                canvas: () => {
                  var DO, MO;
                  return null !== (DO = null === (MO = OO.canvas) || void 0 === MO ? void 0 : MO.call(OO)) && void 0 !== DO ? DO : null
                },
                watchViewer: DO.add,
                requestViewer: xO
              })
            }), (OO => {
              console.error("Couldn't load the video export", OO), EM.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((OO => {
              console.error("The video export failed", OO)
            }))
          },
          pO = {
            replayAction(OO) {
              if ((0, jM.d)()) return;
              const DO = IO();
              switch (OO) {
                case "replaySkipBack":
                  zO(-1);
                  break;
                case "replaySkipForward":
                  zO(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== DO && void 0 !== DO && DO.view && DO.setSpeed((0, RM.e)(DO.view.speed, "replaySpeedUp" === OO ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === DO || void 0 === DO || DO.addKeyframe()
              }
            },
            setReplayPlaying(OO) {
              var DO, MO;
              (0, jM.d)() || (OO ? null === (DO = IO()) || void 0 === DO || DO.play() : null === (MO = IO()) || void 0 === MO || MO.pause())
            },
            seekReplay(OO) {
              var DO;
              let {
                fL: MO,
                ignorePlaybackMark: TO
              } = OO;
              null === (DO = IO()) || void 0 === DO || DO.seek(MO, null !== TO && void 0 !== TO && TO)
            },
            setReplayCameraMode(OO) {
              var DO;
              null === (DO = IO()) || void 0 === DO || DO.setCameraMode(OO)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(OO) {
              var DO;
              null === (DO = IO()) || void 0 === DO || DO.setKeyframe(OO)
            },
            moveReplayCameraKeyframe(OO) {
              var DO;
              let {
                from: MO,
                to: TO
              } = OO;
              null === (DO = IO()) || void 0 === DO || DO.moveKeyframe(MO, TO)
            },
            deleteReplayCameraKeyframes(OO) {
              var DO;
              let {
                start: MO,
                end: TO
              } = OO;
              null === (DO = IO()) || void 0 === DO || DO.deleteKeyframes(MO, TO)
            },
            setReplayPlaybackMark(OO) {
              var DO;
              null === (DO = IO()) || void 0 === DO || DO.setMark(OO)
            },
            cropReplay(OO) {
              var DO, MO;
              let {
                start: TO,
                end: SO
              } = OO;
              return !(0, jM.d)() && (null !== (DO = null === (MO = IO()) || void 0 === MO ? void 0 : MO.crop(TO, SO)) && void 0 !== DO && DO)
            },
            holdReplayForShaderPackFailure(OO) {
              const DO = IO();
              DO && (DO.holdForShaderPackFailure(), function(OO) {
                Promise.resolve().then((() => MO(5637))).then((DO => {
                  let {
                    shaderPackPage: MO
                  } = DO;
                  MO.block(OO)
                })).catch((OO => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", OO)
                }))
              }(OO))
            },
            exportReplayVideo() {
              XO()
            },
            toggleRecording() {
              var DO;
              null === (DO = OO.runtime()) || void 0 === DO || DO.recorder.toggleRecording()
            },
            saveClip() {
              var DO;
              null === (DO = OO.runtime()) || void 0 === DO || DO.recorder.saveClip()
            },
            setRecorderPrefs(DO) {
              var MO;
              let {
                clipping: TO,
                clipSeconds: SO
              } = DO;
              null === (MO = OO.runtime()) || void 0 === MO || MO.recorder.setPrefs(TO, SO)
            },
            setReplayViewerOpen(DO) {
              var MO;
              (0, jD.h)(DO) && (null === (MO = OO.runtime()) || void 0 === MO || MO.recorder.viewerShown(DO))
            },
            recordFlyingMiddleText(DO) {
              var MO;
              let {
                content: TO,
                GD: SO,
                angle: HO,
                nD: IO
              } = DO;
              null === (MO = OO.runtime()) || void 0 === MO || MO.recorder.recordFlyingText(JSON.stringify(TO), SO, HO, IO)
            },
            dragReplayCamera(DO) {
              var MO;
              let {
                dx: TO,
                dy: SO
              } = DO;
              null === (MO = OO.freecam()) || void 0 === MO || MO.drag(TO, SO)
            },
            moveReplayFreecam(DO) {
              var MO;
              null === (MO = OO.freecam()) || void 0 === MO || MO.move(DO)
            },
            holdReplayFreecamVertical(DO) {
              var MO;
              let {
                action: TO,
                held: SO
              } = DO;
              null === (MO = OO.freecam()) || void 0 === MO || MO.holdVertical(TO, SO)
            }
          },
          wO = OO => {
            var DO;
            const MO = IO(),
              TO = null !== (DO = null === MO || void 0 === MO ? void 0 : MO.view) && void 0 !== DO ? DO : null;
            iM.has(OO) ? (OO => {
              for (const DO of HO) DO(OO)
            })(OO) : YM.has(OO) ? pO.replayAction(OO) : "replayPlayPause" === OO ? MO && TO && TO.state !== KO.jd.None && pO.setReplayPlaying(TO.state !== KO.jd.Playing) : "replayChangeCameraMode" === OO ? null === MO || void 0 === MO || MO.cycleCameraMode() : "replayExit" === OO ? !0 === (null === MO || void 0 === MO ? void 0 : MO.inPlayback) && (0, vD.k)((0, eM.e)()) : "replayExportVideo" === OO && XO()
          };
        let CO = !1;
        return {
          states: EO,
          events: PO,
          commands: pO,
          lookups: {
            replayCamera() {
              var DO, MO, TO;
              return !0 !== (null === (DO = IO()) || void 0 === DO ? void 0 : DO.isOpen) ? null : null !== (MO = null === (TO = OO.cameraView) || void 0 === TO ? void 0 : TO.call(OO)) && void 0 !== MO ? MO : null
            },
            leaveGameReloadsPage() {
              var OO;
              return !0 === (null === (OO = IO()) || void 0 === OO ? void 0 : OO.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var OO;
              const MO = !0 === (null === (OO = IO()) || void 0 === OO ? void 0 : OO.inPlayback);
              MO !== CO && (CO = MO, LO.k.kL("connectedGameChanged")), DO.fire()
            },
            recorderChanged: TO.fire,
            keyDown: OO => {
              var DO;
              switch (OO) {
                case "recordGame":
                  return void pO.toggleRecording();
                case "recordClip":
                  return void((0, jD.e)() || pO.saveClip())
              }(0, jM.d)() || ("replayViewerOpen" !== OO ? OO.startsWith("replay") && ((0, jD.e)() || !0 === (null === (DO = IO()) || void 0 === DO ? void 0 : DO.inPlayback)) && wO(OO) : xO("toggle"))
            }
          }
        }
      }({
        runtime: SO.p,
        cameraView: () => {
          var OO;
          const DO = null === (OO = (0, IO.l)()) || void 0 === OO ? void 0 : OO.renderFrame;
          if (!DO) return null;
          const [MO, TO, SO] = DO.cameraPosition, [HO, uO, kO] = DO.cameraDirection;
          return {
            position: [MO, TO, SO],
            direction: [HO, uO, kO]
          }
        },
        canvas: () => {
          var OO, DO, MO;
          return null !== (OO = null === (DO = (MO = (0, HO.F)()).canvas) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : null
        },
        freecam: SO.l
      }),
      ZS = {
        states: {
          ...wD,
          ...sD.k,
          ...CS.states,
          ...lM,
          ...nO
        },
        events: {
          ...CD,
          ...jO,
          ...sD.g,
          ...qO.d,
          ...GM.k,
          ...CS.events,
          ...dM,
          ...dO.g
        },
        commands: {
          ...lO,
          ...KD,
          ...yO,
          ...sD.e,
          ...pM,
          ...bM,
          ...dO.e,
          ...GD,
          ...CS.commands,
          ...FM,
          ...OD,
          ...ST,
          ...AD
        },
        queries: {
          ...sD.j,
          ...wS
        },
        lookups: {
          ...UD,
          ...tO,
          ...GM.m,
          ...CS.lookups,
          ...NO,
          ...AM,
          ...TT,
          ...DD
        }
      };

    function KS() {
      (0, uO.g)(RO.r), (0, SO.s)(CS.feed), (0, qO.h)(), CM(), tM || (tM = !0, (0, RO.n)(JO.p, (OO => {
        const DO = (0, mO.d)(JO.p, OO);
        (0, mO.c)(DO) && LO.k.kL("showShopFromServer", {
          toggle: DO.PD,
          xD: DO.xD
        }, !0)
      })), (0, RO.n)(ZO.ic.OverShopInfo, (OO => {
        const DO = (0, mO.e)(OO);
        (0, mO.c)(DO) && LO.k.kL("overShopInfo", DO.info, !0)
      })), (0, RO.n)(ZO.ic.ShowShopTutorial, (() => {
        LO.k.kL("showShopTutorial", null, !0)
      }))), JM || (JM = !0, (0, RO.i)((() => {
        var OO;
        (0, qM.resetLeaveEvents)(), null === (OO = BM) || void 0 === OO || OO(), BM = (0, RO.e)() ? (0, rM.onVisitSessionGameServerConnected)(RO.e) : null, (0, RO.e)() || LO.k.cX()
      })), (0, RO.n)(ZO.ic.SetCookie, (OO => {
        const DO = (0, mO.e)(OO),
          MO = (0, vD.b)().gameNameWithVariation;
        (0, mO.c)(DO) && "string" === typeof DO.key && null !== MO && (0, hM.setCookie)(MO, DO.key, DO.value)
      })), (0, RO.n)(ZO.ic.LeaveValues, (OO => {
        const DO = (0, mO.e)(OO);
        if ((0, mO.c)(DO) && "string" === typeof DO.leaveEventType) {
          const {
            leaveEventType: OO,
            category: MO,
            subCategory: TO,
            value: SO
          } = DO;
          (0, qM.updateLeaveValue)({
            leaveEventType: OO,
            category: MO,
            subCategory: TO,
            value: SO
          })
        }
      })), (0, RO.n)(ZO.ic.CustomAnalyticsEvent, (OO => {
        const DO = (0, mO.e)(OO);
        if ((0, mO.c)(DO) && "string" === typeof DO.cat1) {
          const {
            cat1: OO,
            cat2: MO,
            cat3: TO,
            value: SO
          } = DO;
          (0, qM.logCustomAnalyticsEvent)({
            cat1: OO,
            cat2: MO,
            cat3: TO,
            value: SO
          })
        }
      })), (0, RO.n)(ZO.ic.ProgressionEvent, (OO => {
        const DO = (0, mO.e)(OO);
        if ((0, mO.c)(DO)) {
          const {
            type: OO,
            location1: MO,
            location2: TO,
            location3: SO,
            score: HO
          } = DO;
          (0, qM.logProgressionEvent)({
            type: OO,
            location1: MO,
            location2: TO,
            location3: SO,
            score: HO
          })
        }
      })), (0, RO.n)(ZO.ic.ResourceEvent, (OO => {
        const DO = (0, mO.e)(OO);
        if ((0, mO.c)(DO)) {
          const {
            type: OO,
            resourceType: MO,
            amount: TO,
            category: SO,
            itemName: HO
          } = DO;
          (0, qM.logResourceEvent)({
            type: OO,
            resourceType: MO,
            amount: TO,
            category: SO,
            itemName: HO
          })
        }
      })), (0, RO.n)(ZO.ic.LeaderboardResponse, (OO => {
        const DO = (0, mO.e)(OO);
        if ((0, mO.c)(DO)) {
          const {
            category: OO,
            timeframe: MO,
            seeTop: TO,
            data: SO
          } = DO;
          LO.k.kL("leaderboardResponse", {
            category: OO,
            timeframe: MO,
            seeTop: TO,
            data: SO
          })
        }
      })), (0, RO.n)(JO.w, (OO => {
        const DO = (0, mO.d)(JO.w, OO);
        "string" === typeof DO && (0, cM.d)(OO.conn, DO)
      })), (0, RO.n)(JO.x, (OO => {
        const DO = (0, mO.d)(JO.x, OO);
        "string" === typeof DO && console.error(`[logErrorToConsole]: ${DO}`)
      }))), vO(), (0, GM.d)(), bD || (bD = !0, (0, RO.n)(JO.k, (OO => {
        const DO = (0, mO.d)(JO.k, OO);
        void 0 !== DO && (0, VD.l)(DO)
      }))), uM(), rD(), SD || (SD = !0, (0, HO.p)(HD)), TO.gameBridge.attach(ZS), LS()
    }
  },
  41351: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      f: () => uO
    });
    var TO = MO(41360);
    let SO = null,
      HO = null;

    function IO() {
      return SO ??= MO.e(89).then((() => MO(45762))).catch((OO => {
        throw SO = null, OO
      })), SO
    }

    function uO() {
      return HO ??= Promise.all([IO(), (0, TO.f)()]).then((OO => {
        let [DO] = OO;
        return DO
      }), (OO => {
        throw HO = null, OO
      })), HO
    }
  },
  41217: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    const TO = {
      wait: function(OO) {
        return new Promise((DO => {
          setTimeout(DO, OO)
        }))
      },
      stallMs: 2e4
    };
    class SO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO;
        this.url = OO, this.options = DO, this.timing = MO, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = OO
      }
      ready() {
        if (null === this.fetched) {
          const OO = new AbortController;
          this.fetchAbort = OO, this.fetched = this.fetchWithRetries(OO.signal).then((DO => (this.fetchAbort === OO && (this.fetchAbort = null), DO)))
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
        for (let DO = 0;; DO++) {
          const MO = new URL(this.url);
          if (DO > 0 && MO.searchParams.set("cache-bust", `${Date.now()}-${DO}`), await this.fetchWhole(MO, OO)) return this.scriptUrl = MO, !0;
          if (DO >= 3 || OO.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** DO), OO.aborted) return !1
        }
      }
      async fetchWhole(OO, DO) {
        const MO = new AbortController;
        let TO;
        const SO = () => {
            clearTimeout(TO), TO = setTimeout((() => {
              MO.abort()
            }), this.timing.stallMs)
          },
          HO = () => {
            MO.abort()
          };
        DO.addEventListener("abort", HO, {
          once: !0
        }), SO();
        try {
          var IO;
          const DO = await fetch(OO, {
            signal: MO.signal
          });
          if (!DO.ok) return !1;
          const TO = null === (IO = DO.body) || void 0 === IO ? void 0 : IO.getReader();
          if (!TO) return !1;
          for (;;) {
            const {
              done: OO
            } = await TO.read();
            if (OO) return !0;
            SO()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(TO), DO.removeEventListener("abort", HO)
        }
      }
    }
  },
  9569: (OO, DO, MO) => {
    function TO(OO) {
      let DO = HO[OO];
      const MO = OO.split(" ");
      if (MO.splice(MO.length - 2, 2), MO.length > 0) {
        const OO = MO.join(" "),
          TO = SO[OO];
        TO && (DO = TO)
      }
      return DO
    }
    MO.d(DO, {
      d: () => HO,
      f: () => TO
    });
    const SO = {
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
      HO = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9758: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = {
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
  38994: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      h: () => SO
    });
    const TO = "bedwarsQuickBuy",
      SO = ["damage", "protection", "generator"]
  },
  7769: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO
    });
    const TO = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);