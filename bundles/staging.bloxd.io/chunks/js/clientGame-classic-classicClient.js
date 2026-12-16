export const id = 15;
export const ids = [15, 16];
export const modules = {
  66921: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(47002);
    const rI = [0, 0, 0];
    class mI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI;
        this.pool = II, this.origin = JI, this.count = 0, this.free = []
      }
      take() {
        var II;
        const JI = null !== (II = this.free.pop()) && void 0 !== II ? II : this.count++;
        return JI >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, JI + 1)), this.hide(JI), JI
      }
      release(II) {
        this.hide(II), this.free.push(II)
      }
      write(II, JI, iI, rI) {
        const {
          records: mI
        } = this.pool, {
          origin: EI
        } = this, gI = II * pI.c;
        mI[gI] = JI - EI[0], mI[gI + 1] = iI - EI[1], mI[gI + 2] = rI - EI[2], mI[gI + pI.d] = 0, this.pool.markDirty(II)
      }
      hide(II) {
        this.pool.records[II * pI.c + pI.d] = 1, this.pool.markDirty(II)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class EI {
      constructor(II, JI, iI) {
        this.api = II, this.model = JI, this.initialCapacity = iI, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(II) {
        let JI = this.kinds.get(II);
        if (void 0 === JI) {
          const iI = this.api.createInstancePool({
            ...this.model,
            item: II
          }, this.initialCapacity);
          null === iI || void 0 === iI || iI.setOrigin(this.origin[0], this.origin[1], this.origin[2]), JI = iI && new mI(iI, this.origin), this.kinds.set(II, JI)
        }
        return JI
      }
      follow(II) {
        const {
          origin: JI
        } = this;
        if (Math.abs(II[0] - JI[0]) <= 512 && Math.abs(II[1] - JI[1]) <= 512 && Math.abs(II[2] - JI[2]) <= 512) return !1;
        JI[0] = Math.floor(II[0]), JI[1] = Math.floor(II[1]), JI[2] = Math.floor(II[2]);
        for (const iI of this.kinds.values()) null === iI || void 0 === iI || iI.pool.setOrigin(JI[0], JI[1], JI[2]);
        return !0
      }
      commit() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.commit()
      }
      dispose() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.dispose();
        this.kinds.clear()
      }
    }
  },
  66939: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => kI
    });
    const pI = "Pipe",
      rI = "Extractor Pipe",
      mI = (new Set([pI, rI]), new Set([pI, rI, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var EI = iI(66921);
    class gI {
      constructor(II) {
        this.api = II, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new EI.b(II, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(II) {
        if (II.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${II.id} with < 2 waypoints`);
        const JI = this.kinds.kindOf(II.itemName);
        if (!JI) return void(this.unshown.has(II.itemName) || (this.unshown.add(II.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${II.itemName}"`)));
        this.remove(II.id);
        const iI = function(II) {
          return (II.waypoints.length - 1) / 2 * 1e3
        }(II);
        if (Date.now() - II.startTimeMs > iI + 2e3) return;
        const pI = JI.take();
        this.items.set(II.id, {
          kind: JI,
          slot: pI,
          waypoints: II.waypoints,
          startTimeMs: II.startTimeMs,
          durationMs: iI
        })
      }
      onEnd(II) {
        this.remove(II.id)
      }
      oq() {
        if (0 === this.items.size) return void this.kinds.commit();
        const II = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [JI, iI] of this.items) II - iI.startTimeMs > iI.durationMs + 2e3 ? this.remove(JI) : this.write(iI, II);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(II) {
        const JI = this.items.get(II);
        JI && (JI.kind.release(JI.slot), this.items.delete(II))
      }
      write(II, JI) {
        const iI = II.waypoints.length - 1;
        let pI = (JI - II.startTimeMs) / II.durationMs;
        pI < 0 ? pI = 0 : pI > 1 && (pI = 1);
        const rI = pI * iI;
        let mI = Math.floor(rI);
        mI >= iI && (mI = iI - 1);
        const EI = rI - mI,
          [gI, wI, MI] = II.waypoints[mI],
          [uI, xI, kI] = II.waypoints[mI + 1];
        II.kind.write(II.slot, gI + (uI - gI) * EI + .5, wI + (xI - wI) * EI + .5, MI + (kI - MI) * EI + .5)
      }
    }
    const wI = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      MI = new Set(wI);
    class uI {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(II) {
        this.api = II, this.pipeVisualizer = new gI(II)
      }
      onClose() {
        var II;
        null === (II = this.pipeVisualizer) || void 0 === II || II.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(II, JI) {
        const {
          pipeVisualizer: iI
        } = this;
        if (iI)
          if ("pipeItemSpawnBatch" === II)
            for (const pI of JI.items) iI.onSpawn(pI);
          else if ("pipeItemEndBatch" === II)
          for (const pI of JI.items) iI.onEnd(pI)
      }
      oq() {
        var II;
        null === (II = this.pipeVisualizer) || void 0 === II || II.oq()
      }
      onPlayerAttemptAltAction(II, JI, iI, pI, rI, EI) {
        var gI;
        if (!MI.has(this.api.getMetaInfo(rI).rootName)) return;
        const wI = null === (gI = this.api.eT(II)) || void 0 === gI ? void 0 : gI.name;
        return void 0 !== wI && mI.has(wI) ? "preventAction" : void 0
      }
    }
    var xI = iI(66943);
    const kI = function(II, JI, iI) {
      if ("smp2" === iI) return (0, xI.makeSmp2ClientGame)();
      if ("survivalFactory" !== iI && "survivalFactoryPersistent" !== iI) {
        return {}
      }
      const pI = new uI;
      return {
        onCreate: II => {
          pI.onCreate(II)
        },
        onClose: () => {
          pI.onClose()
        },
        onReceivedMessageFromServer: (II, JI) => {
          pI.onReceivedMessageFromServer(II, JI)
        },
        Tx: () => {
          pI.oq()
        },
        altVetoBlocks: wI,
        onPlayerAttemptAltAction: (II, JI, iI, rI, mI, EI) => pI.onPlayerAttemptAltAction(II, JI, iI, rI, mI, EI)
      }
    }
  },
  66948: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      c: () => EI,
      g: () => gI
    });
    var pI = iI(66950),
      rI = iI(19);
    const mI = "smp2OnboardingView",
      EI = 5e3;
    class gI {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(II) {
        let [JI, iI, rI] = II;
        const mI = pI.f[JI];
        if (void 0 === mI) return;
        const {
          title: EI,
          steps: gI
        } = pI.b[mI];
        this.Mx({
          ...this.view,
          path: iI < gI.length ? {
            title: EI,
            steps: gI,
            step: iI,
            progress: rI
          } : null
        })
      }
      receiveReward(II) {
        let [JI, iI] = II;
        const rI = pI.j[JI];
        if (void 0 !== rI && !this.seenRewardIds.has(iI)) {
          var mI;
          if (this.seenRewardIds.add(iI), this.queued.push({
              ...rI,
              id: iI
            }), null === this.view.reward) this.Mx({
            ...this.view,
            reward: null !== (mI = this.queued.shift()) && void 0 !== mI ? mI : null
          });
          this.runTimers()
        }
      }
      setShowing(II) {
        this.showing = II, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var II;
          this.rewardTimer = null, this.Mx({
            ...this.view,
            reward: null !== (II = this.queued.shift()) && void 0 !== II ? II : null
          }), this.runTimers()
        }), EI)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Mx(II) {
        this.view = II, rI.p.Mx(mI, II)
      }
    }
  },
  66943: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      makeSmp2ClientGame: () => xI
    });
    var pI = iI(66);
    const rI = "smp2FirstSpawn",
      mI = "smp2Path",
      EI = "smp2Reward";
    var gI = iI(2322),
      wI = iI(5022),
      MI = iI(4411),
      uI = iI(66948);

    function xI() {
      let II = !1,
        JI = !1,
        xI = "loading",
        kI = !1;
      const eI = () => {
          !II || JI || kI || "loading" === xI || (JI = !0, (0, gI.c)({
            id: "smp2.first_spawn",
            value: xI
          }))
        },
        PI = new uI.g;
      let DI = null;
      return {
        onCreate: () => {
          iI.e(216).then((() => iI(69275))).then((II => {
            let {
              Smp2OnboardingUi: JI
            } = II;
            kI || (DI = (0, MI.S)((0, pI.createElement)(JI, {
              store: PI
            })), xI = "cards")
          })).catch((II => {
            kI || (xI = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, wI.f)(II) ? " (chunk load failed)" : ""), II))
          })).finally(eI)
        },
        onClose: () => {
          var II;
          "loading" === xI && (xI = "no_cards"), eI(), kI = !0, null === (II = DI) || void 0 === II || II(), PI.dispose()
        },
        onReceivedMessageFromServer: (JI, iI) => {
          JI === rI ? (II = !0, eI()) : JI === mI ? PI.receivePath(iI) : JI === EI && PI.receiveReward(iI)
        }
      }
    }
  },
  66950: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      f: () => pI,
      j: () => gI,
      l: () => EI
    });
    const pI = ["starter_path", "portal_first"],
      rI = "Iron Pickaxe",
      mI = {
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

    function EI(II) {
      return "logs" === II.goal ? II.amount : 1
    }
    const gI = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${rI} is waiting for you`,
      icon: rI
    }, {
      title: "Welcome back!",
      text: `Here's your ${rI}`,
      icon: rI
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    pI.flatMap((II => [...mI[II].steps.map((JI => `${II}:${JI.key}`)), `${II}:done`]))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);