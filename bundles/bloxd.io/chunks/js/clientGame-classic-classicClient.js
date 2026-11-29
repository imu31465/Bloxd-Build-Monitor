export const id = 12;
export const ids = [12, 13];
export const modules = {
  40032: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(40039);
    const aX = [0, 0, 0];
    class nX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX;
        this.pool = XX, this.origin = RX, this.count = 0, this.free = []
      }
      take() {
        var XX;
        const RX = null !== (XX = this.free.pop()) && void 0 !== XX ? XX : this.count++;
        return RX >= this.pool.dh && this.pool.grow(Math.max(2 * this.pool.dh, RX + 1)), this.hide(RX), RX
      }
      release(XX) {
        this.hide(XX), this.free.push(XX)
      }
      write(XX, RX, CX, aX) {
        const {
          records: nX
        } = this.pool, {
          origin: AX
        } = this, oX = XX * fX.e;
        nX[oX] = RX - AX[0], nX[oX + 1] = CX - AX[1], nX[oX + 2] = aX - AX[2], nX[oX + fX.i] = 0, this.pool.markDirty(XX)
      }
      hide(XX) {
        this.pool.records[XX * fX.e + fX.i] = 1, this.pool.markDirty(XX)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class AX {
      constructor(XX, RX, CX) {
        this.api = XX, this.model = RX, this.initialCapacity = CX, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(XX) {
        let RX = this.kinds.get(XX);
        if (void 0 === RX) {
          const CX = this.api.createInstancePool({
            ...this.model,
            item: XX
          }, this.initialCapacity);
          null === CX || void 0 === CX || CX.setOrigin(this.origin[0], this.origin[1], this.origin[2]), RX = CX && new nX(CX, this.origin), this.kinds.set(XX, RX)
        }
        return RX
      }
      follow(XX) {
        const {
          origin: RX
        } = this;
        if (Math.abs(XX[0] - RX[0]) <= 512 && Math.abs(XX[1] - RX[1]) <= 512 && Math.abs(XX[2] - RX[2]) <= 512) return !1;
        RX[0] = Math.floor(XX[0]), RX[1] = Math.floor(XX[1]), RX[2] = Math.floor(XX[2]);
        for (const CX of this.kinds.values()) null === CX || void 0 === CX || CX.pool.setOrigin(RX[0], RX[1], RX[2]);
        return !0
      }
      commit() {
        for (const XX of this.kinds.values()) null === XX || void 0 === XX || XX.commit()
      }
      dispose() {
        for (const XX of this.kinds.values()) null === XX || void 0 === XX || XX.dispose();
        this.kinds.clear()
      }
    }
  },
  40922: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => hX
    });
    const fX = "Pipe",
      aX = "Extractor Pipe",
      nX = (new Set([fX, aX]), new Set([fX, aX, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var AX = CX(40032);
    class oX {
      constructor(XX) {
        this.api = XX, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new AX.e(XX, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(XX) {
        if (XX.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${XX.id} with < 2 waypoints`);
        const RX = this.kinds.kindOf(XX.itemName);
        if (!RX) return void(this.unshown.has(XX.itemName) || (this.unshown.add(XX.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${XX.itemName}"`)));
        this.remove(XX.id);
        const CX = function(XX) {
          return (XX.waypoints.length - 1) / 2 * 1e3
        }(XX);
        if (Date.now() - XX.startTimeMs > CX + 2e3) return;
        const fX = RX.take();
        this.items.set(XX.id, {
          kind: RX,
          slot: fX,
          waypoints: XX.waypoints,
          startTimeMs: XX.startTimeMs,
          durationMs: CX
        })
      }
      onEnd(XX) {
        this.remove(XX.id)
      }
      fW() {
        if (0 === this.items.size) return void this.kinds.commit();
        const XX = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [RX, CX] of this.items) XX - CX.startTimeMs > CX.durationMs + 2e3 ? this.remove(RX) : this.write(CX, XX);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(XX) {
        const RX = this.items.get(XX);
        RX && (RX.kind.release(RX.slot), this.items.delete(XX))
      }
      write(XX, RX) {
        const CX = XX.waypoints.length - 1;
        let fX = (RX - XX.startTimeMs) / XX.durationMs;
        fX < 0 ? fX = 0 : fX > 1 && (fX = 1);
        const aX = fX * CX;
        let nX = Math.floor(aX);
        nX >= CX && (nX = CX - 1);
        const AX = aX - nX,
          [oX, iX, LX] = XX.waypoints[nX],
          [cX, dX, hX] = XX.waypoints[nX + 1];
        XX.kind.write(XX.slot, oX + (cX - oX) * AX + .5, iX + (dX - iX) * AX + .5, LX + (hX - LX) * AX + .5)
      }
    }
    const iX = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      LX = new Set(iX);
    class cX {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(XX) {
        this.api = XX, this.pipeVisualizer = new oX(XX)
      }
      onClose() {
        var XX;
        null === (XX = this.pipeVisualizer) || void 0 === XX || XX.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(XX, RX) {
        const {
          pipeVisualizer: CX
        } = this;
        if (CX)
          if ("pipeItemSpawnBatch" === XX)
            for (const fX of RX.items) CX.onSpawn(fX);
          else if ("pipeItemEndBatch" === XX)
          for (const fX of RX.items) CX.onEnd(fX)
      }
      fW() {
        var XX;
        null === (XX = this.pipeVisualizer) || void 0 === XX || XX.fW()
      }
      onPlayerAttemptAltAction(XX, RX, CX, fX, aX, AX) {
        var oX;
        if (!LX.has(this.api.getMetaInfo(aX).rootName)) return;
        const iX = null === (oX = this.api.ACX(XX)) || void 0 === oX ? void 0 : oX.name;
        return void 0 !== iX && nX.has(iX) ? "preventAction" : void 0
      }
    }
    var dX = CX(40926);
    const hX = function(XX, RX, CX) {
      if ("smp2" === CX) return (0, dX.makeSmp2ClientGame)();
      if ("survivalFactory" !== CX && "survivalFactoryPersistent" !== CX) {
        return {}
      }
      const fX = new cX;
      return {
        onCreate: XX => {
          fX.onCreate(XX)
        },
        onClose: () => {
          fX.onClose()
        },
        onReceivedMessageFromServer: (XX, RX) => {
          fX.onReceivedMessageFromServer(XX, RX)
        },
        Id: () => {
          fX.fW()
        },
        altVetoBlocks: iX,
        onPlayerAttemptAltAction: (XX, RX, CX, aX, nX, AX) => fX.onPlayerAttemptAltAction(XX, RX, CX, aX, nX, AX)
      }
    }
  },
  40935: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => AX,
      h: () => oX
    });
    var fX = CX(40942),
      aX = CX(27);
    const nX = "smp2OnboardingView",
      AX = 5e3;
    class oX {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(XX) {
        let [RX, CX, aX] = XX;
        const nX = fX.f[RX];
        if (void 0 === nX) return;
        const {
          title: AX,
          steps: oX
        } = fX.b[nX];
        this.ed({
          ...this.view,
          path: CX < oX.length ? {
            title: AX,
            steps: oX,
            step: CX,
            progress: aX
          } : null
        })
      }
      receiveReward(XX) {
        let [RX, CX] = XX;
        const aX = fX.j[RX];
        if (void 0 !== aX && !this.seenRewardIds.has(CX)) {
          var nX;
          if (this.seenRewardIds.add(CX), this.queued.push({
              ...aX,
              id: CX
            }), null === this.view.reward) this.ed({
            ...this.view,
            reward: null !== (nX = this.queued.shift()) && void 0 !== nX ? nX : null
          });
          this.runTimers()
        }
      }
      setShowing(XX) {
        this.showing = XX, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var XX;
          this.rewardTimer = null, this.ed({
            ...this.view,
            reward: null !== (XX = this.queued.shift()) && void 0 !== XX ? XX : null
          }), this.runTimers()
        }), AX)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      ed(XX) {
        this.view = XX, aX.j.ed(nX, XX)
      }
    }
  },
  40926: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      makeSmp2ClientGame: () => dX
    });
    var fX = CX(58);
    const aX = "smp2FirstSpawn",
      nX = "smp2Path",
      AX = "smp2Reward";
    var oX = CX(1845),
      iX = CX(3727),
      LX = CX(3483),
      cX = CX(40935);

    function dX() {
      let XX = !1,
        RX = !1,
        dX = "loading",
        hX = !1;
      const PX = () => {
          !XX || RX || hX || "loading" === dX || (RX = !0, (0, oX.g)({
            id: "smp2.first_spawn",
            value: dX
          }))
        },
        GX = new cX.h;
      let NX = null;
      return {
        onCreate: () => {
          CX.e(182).then((() => CX(54148))).then((XX => {
            let {
              Smp2OnboardingUi: RX
            } = XX;
            hX || (NX = (0, LX.J)((0, fX.createElement)(RX, {
              store: GX
            })), dX = "cards")
          })).catch((XX => {
            hX || (dX = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, iX.c)(XX) ? " (chunk load failed)" : ""), XX))
          })).finally(PX)
        },
        onClose: () => {
          var XX;
          "loading" === dX && (dX = "no_cards"), PX(), hX = !0, null === (XX = NX) || void 0 === XX || XX(), GX.dispose()
        },
        onReceivedMessageFromServer: (RX, CX) => {
          RX === aX ? (XX = !0, PX()) : RX === nX ? GX.receivePath(CX) : RX === AX && GX.receiveReward(CX)
        }
      }
    }
  },
  40942: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      f: () => fX,
      j: () => oX,
      n: () => AX
    });
    const fX = ["starter_path", "portal_first"],
      aX = "Iron Pickaxe",
      nX = {
        starter_path: {
          title: "Starter Path",
          steps: [{
            key: "sell",
            goal: "sell",
            text: "Sell your dirt at Instant Sell",
            icon: "Dirt"
          }, {
            key: "portal",
            goal: "portal",
            text: "Jump into the portal to go out into the world",
            icon: "Compass"
          }, {
            key: "logs",
            goal: "logs",
            amount: 4,
            text: "Chop 4 logs",
            icon: "Maple Log"
          }, {
            key: "workbench",
            goal: "craft",
            item: "Workbench",
            text: "Craft a Workbench",
            icon: "Workbench"
          }, {
            key: "pickaxe",
            goal: "craft",
            item: "Wood Pickaxe",
            text: "Craft a Wood Pickaxe",
            icon: "Wood Pickaxe"
          }]
        },
        portal_first: {
          title: "First steps",
          steps: [{
            key: "portal",
            goal: "portal",
            text: "Jump into the portal to go out into the world",
            icon: "Compass"
          }, {
            key: "logs",
            goal: "logs",
            amount: 3,
            text: "Chop 3 logs",
            icon: "Maple Log"
          }]
        }
      };

    function AX(XX) {
      return "logs" === XX.goal ? XX.amount : 1
    }
    const oX = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${aX} is waiting for you`,
      icon: aX
    }, {
      title: "Welcome back!",
      text: `Here's your ${aX}`,
      icon: aX
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    fX.flatMap((XX => [...nX[XX].steps.map((RX => `${XX}:${RX.key}`)), `${XX}:done`]))
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);