export const id = 15;
export const ids = [15, 16];
export const modules = {
  64268: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT
    });
    var dT = NT(44056);
    const yT = [0, 0, 0];
    class rT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yT;
        this.pool = TT, this.origin = wT, this.count = 0, this.free = []
      }
      take() {
        var TT;
        const wT = null !== (TT = this.free.pop()) && void 0 !== TT ? TT : this.count++;
        return wT >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, wT + 1)), this.hide(wT), wT
      }
      release(TT) {
        this.hide(TT), this.free.push(TT)
      }
      write(TT, wT, NT, yT) {
        const {
          records: rT
        } = this.pool, {
          origin: xT
        } = this, YT = TT * dT.d;
        rT[YT] = wT - xT[0], rT[YT + 1] = NT - xT[1], rT[YT + 2] = yT - xT[2], rT[YT + dT.g] = 0, this.pool.markDirty(TT)
      }
      hide(TT) {
        this.pool.records[TT * dT.d + dT.g] = 1, this.pool.markDirty(TT)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class xT {
      constructor(TT, wT, NT) {
        this.api = TT, this.model = wT, this.initialCapacity = NT, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(TT) {
        let wT = this.kinds.get(TT);
        if (void 0 === wT) {
          const NT = this.api.createInstancePool({
            ...this.model,
            item: TT
          }, this.initialCapacity);
          null === NT || void 0 === NT || NT.setOrigin(this.origin[0], this.origin[1], this.origin[2]), wT = NT && new rT(NT, this.origin), this.kinds.set(TT, wT)
        }
        return wT
      }
      follow(TT) {
        const {
          origin: wT
        } = this;
        if (Math.abs(TT[0] - wT[0]) <= 512 && Math.abs(TT[1] - wT[1]) <= 512 && Math.abs(TT[2] - wT[2]) <= 512) return !1;
        wT[0] = Math.floor(TT[0]), wT[1] = Math.floor(TT[1]), wT[2] = Math.floor(TT[2]);
        for (const NT of this.kinds.values()) null === NT || void 0 === NT || NT.pool.setOrigin(wT[0], wT[1], wT[2]);
        return !0
      }
      commit() {
        for (const TT of this.kinds.values()) null === TT || void 0 === TT || TT.commit()
      }
      dispose() {
        for (const TT of this.kinds.values()) null === TT || void 0 === TT || TT.dispose();
        this.kinds.clear()
      }
    }
  },
  64280: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => mT
    });
    const dT = "Pipe",
      yT = "Extractor Pipe",
      rT = (new Set([dT, yT]), new Set([dT, yT, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var xT = NT(64268);
    class YT {
      constructor(TT) {
        this.api = TT, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new xT.d(TT, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(TT) {
        if (TT.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${TT.id} with < 2 waypoints`);
        const wT = this.kinds.kindOf(TT.itemName);
        if (!wT) return void(this.unshown.has(TT.itemName) || (this.unshown.add(TT.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${TT.itemName}"`)));
        this.remove(TT.id);
        const NT = function(TT) {
          return (TT.waypoints.length - 1) / 2 * 1e3
        }(TT);
        if (Date.now() - TT.startTimeMs > NT + 2e3) return;
        const dT = wT.take();
        this.items.set(TT.id, {
          kind: wT,
          slot: dT,
          waypoints: TT.waypoints,
          startTimeMs: TT.startTimeMs,
          durationMs: NT
        })
      }
      onEnd(TT) {
        this.remove(TT.id)
      }
      rM() {
        if (0 === this.items.size) return void this.kinds.commit();
        const TT = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [wT, NT] of this.items) TT - NT.startTimeMs > NT.durationMs + 2e3 ? this.remove(wT) : this.write(NT, TT);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(TT) {
        const wT = this.items.get(TT);
        wT && (wT.kind.release(wT.slot), this.items.delete(TT))
      }
      write(TT, wT) {
        const NT = TT.waypoints.length - 1;
        let dT = (wT - TT.startTimeMs) / TT.durationMs;
        dT < 0 ? dT = 0 : dT > 1 && (dT = 1);
        const yT = dT * NT;
        let rT = Math.floor(yT);
        rT >= NT && (rT = NT - 1);
        const xT = yT - rT,
          [YT, GT, oT] = TT.waypoints[rT],
          [VT, hT, mT] = TT.waypoints[rT + 1];
        TT.kind.write(TT.slot, YT + (VT - YT) * xT + .5, GT + (hT - GT) * xT + .5, oT + (mT - oT) * xT + .5)
      }
    }
    const GT = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      oT = new Set(GT);
    class VT {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(TT) {
        this.api = TT, this.pipeVisualizer = new YT(TT)
      }
      onClose() {
        var TT;
        null === (TT = this.pipeVisualizer) || void 0 === TT || TT.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(TT, wT) {
        const {
          pipeVisualizer: NT
        } = this;
        if (NT)
          if ("pipeItemSpawnBatch" === TT)
            for (const dT of wT.items) NT.onSpawn(dT);
          else if ("pipeItemEndBatch" === TT)
          for (const dT of wT.items) NT.onEnd(dT)
      }
      rM() {
        var TT;
        null === (TT = this.pipeVisualizer) || void 0 === TT || TT.rM()
      }
      onPlayerAttemptAltAction(TT, wT, NT, dT, yT, xT) {
        var YT;
        if (!oT.has(this.api.getMetaInfo(yT).rootName)) return;
        const GT = null === (YT = this.api.nH(TT)) || void 0 === YT ? void 0 : YT.name;
        return void 0 !== GT && rT.has(GT) ? "preventAction" : void 0
      }
    }
    var hT = NT(64288);
    const mT = function(TT, wT, NT) {
      if ("smp2" === NT) return (0, hT.makeSmp2ClientGame)();
      if ("survivalFactory" !== NT && "survivalFactoryPersistent" !== NT) {
        return {}
      }
      const dT = new VT;
      return {
        onCreate: TT => {
          dT.onCreate(TT)
        },
        onClose: () => {
          dT.onClose()
        },
        onReceivedMessageFromServer: (TT, wT) => {
          dT.onReceivedMessageFromServer(TT, wT)
        },
        wm: () => {
          dT.rM()
        },
        altVetoBlocks: GT,
        onPlayerAttemptAltAction: (TT, wT, NT, yT, rT, xT) => dT.onPlayerAttemptAltAction(TT, wT, NT, yT, rT, xT)
      }
    }
  },
  64292: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      e: () => xT,
      i: () => YT
    });
    var dT = NT(64297),
      yT = NT(32);
    const rT = "smp2OnboardingView",
      xT = 5e3;
    class YT {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(TT) {
        let [wT, NT, yT] = TT;
        const rT = dT.c[wT];
        if (void 0 === rT) return;
        const {
          title: xT,
          steps: YT
        } = dT.b[rT];
        this.Xh({
          ...this.view,
          path: NT < YT.length ? {
            title: xT,
            steps: YT,
            step: NT,
            progress: yT
          } : null
        })
      }
      receiveReward(TT) {
        let [wT, NT] = TT;
        const yT = dT.d[wT];
        if (void 0 !== yT && !this.seenRewardIds.has(NT)) {
          var rT;
          if (this.seenRewardIds.add(NT), this.queued.push({
              ...yT,
              id: NT
            }), null === this.view.reward) this.Xh({
            ...this.view,
            reward: null !== (rT = this.queued.shift()) && void 0 !== rT ? rT : null
          });
          this.runTimers()
        }
      }
      setShowing(TT) {
        this.showing = TT, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var TT;
          this.rewardTimer = null, this.Xh({
            ...this.view,
            reward: null !== (TT = this.queued.shift()) && void 0 !== TT ? TT : null
          }), this.runTimers()
        }), xT)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Xh(TT) {
        this.view = TT, yT.h.Xh(rT, TT)
      }
    }
  },
  64288: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      makeSmp2ClientGame: () => hT
    });
    var dT = NT(78);
    const yT = "smp2FirstSpawn",
      rT = "smp2Path",
      xT = "smp2Reward";
    var YT = NT(2111),
      GT = NT(4635),
      oT = NT(4103),
      VT = NT(64292);

    function hT() {
      let TT = !1,
        wT = !1,
        hT = "loading",
        mT = !1;
      const WT = () => {
          !TT || wT || mT || "loading" === hT || (wT = !0, (0, YT.f)({
            id: "smp2.first_spawn",
            value: hT
          }))
        },
        BT = new VT.i;
      let FT = null;
      return {
        onCreate: () => {
          NT.e(201).then((() => NT(66666))).then((TT => {
            let {
              Smp2OnboardingUi: wT
            } = TT;
            mT || (FT = (0, oT.W)((0, dT.createElement)(wT, {
              store: BT
            })), hT = "cards")
          })).catch((TT => {
            mT || (hT = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, GT.d)(TT) ? " (chunk load failed)" : ""), TT))
          })).finally(WT)
        },
        onClose: () => {
          var TT;
          "loading" === hT && (hT = "no_cards"), WT(), mT = !0, null === (TT = FT) || void 0 === TT || TT(), BT.dispose()
        },
        onReceivedMessageFromServer: (wT, NT) => {
          wT === yT ? (TT = !0, WT()) : wT === rT ? BT.receivePath(NT) : wT === xT && BT.receiveReward(NT)
        }
      }
    }
  },
  64297: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      c: () => dT,
      d: () => YT,
      e: () => xT
    });
    const dT = ["starter_path", "portal_first"],
      yT = "Iron Pickaxe",
      rT = {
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

    function xT(TT) {
      return "logs" === TT.goal ? TT.amount : 1
    }
    const YT = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${yT} is waiting for you`,
      icon: yT
    }, {
      title: "Welcome back!",
      text: `Here's your ${yT}`,
      icon: yT
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    dT.flatMap((TT => [...rT[TT].steps.map((wT => `${TT}:${wT.key}`)), `${TT}:done`]))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);