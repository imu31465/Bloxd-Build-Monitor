export const id = 14;
export const ids = [14, 15];
export const modules = {
  42725: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt
    });
    var Lt = ht(42727);
    const Rt = [0, 0, 0];
    class At {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt;
        this.pool = tt, this.origin = pt, this.count = 0, this.free = []
      }
      take() {
        var tt;
        const pt = null !== (tt = this.free.pop()) && void 0 !== tt ? tt : this.count++;
        return pt >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, pt + 1)), this.hide(pt), pt
      }
      release(tt) {
        this.hide(tt), this.free.push(tt)
      }
      write(tt, pt, ht, Rt) {
        const {
          records: At
        } = this.pool, {
          origin: bt
        } = this, Ut = tt * Lt.e;
        At[Ut] = pt - bt[0], At[Ut + 1] = ht - bt[1], At[Ut + 2] = Rt - bt[2], At[Ut + Lt.g] = 0, this.pool.markDirty(tt)
      }
      hide(tt) {
        this.pool.records[tt * Lt.e + Lt.g] = 1, this.pool.markDirty(tt)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class bt {
      constructor(tt, pt, ht) {
        this.api = tt, this.model = pt, this.initialCapacity = ht, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(tt) {
        let pt = this.kinds.get(tt);
        if (void 0 === pt) {
          const ht = this.api.createInstancePool({
            ...this.model,
            item: tt
          }, this.initialCapacity);
          null === ht || void 0 === ht || ht.setOrigin(this.origin[0], this.origin[1], this.origin[2]), pt = ht && new At(ht, this.origin), this.kinds.set(tt, pt)
        }
        return pt
      }
      follow(tt) {
        const {
          origin: pt
        } = this;
        if (Math.abs(tt[0] - pt[0]) <= 512 && Math.abs(tt[1] - pt[1]) <= 512 && Math.abs(tt[2] - pt[2]) <= 512) return !1;
        pt[0] = Math.floor(tt[0]), pt[1] = Math.floor(tt[1]), pt[2] = Math.floor(tt[2]);
        for (const ht of this.kinds.values()) null === ht || void 0 === ht || ht.pool.setOrigin(pt[0], pt[1], pt[2]);
        return !0
      }
      commit() {
        for (const tt of this.kinds.values()) null === tt || void 0 === tt || tt.commit()
      }
      dispose() {
        for (const tt of this.kinds.values()) null === tt || void 0 === tt || tt.dispose();
        this.kinds.clear()
      }
    }
  },
  43744: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Tt
    });
    const Lt = "Pipe",
      Rt = "Extractor Pipe",
      At = (new Set([Lt, Rt]), new Set([Lt, Rt, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var bt = ht(42725);
    class Ut {
      constructor(tt) {
        this.api = tt, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new bt.b(tt, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(tt) {
        if (tt.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${tt.id} with < 2 waypoints`);
        const pt = this.kinds.kindOf(tt.itemName);
        if (!pt) return void(this.unshown.has(tt.itemName) || (this.unshown.add(tt.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${tt.itemName}"`)));
        this.remove(tt.id);
        const ht = function(tt) {
          return (tt.waypoints.length - 1) / 2 * 1e3
        }(tt);
        if (Date.now() - tt.startTimeMs > ht + 2e3) return;
        const Lt = pt.take();
        this.items.set(tt.id, {
          kind: pt,
          slot: Lt,
          waypoints: tt.waypoints,
          startTimeMs: tt.startTimeMs,
          durationMs: ht
        })
      }
      onEnd(tt) {
        this.remove(tt.id)
      }
      ZY() {
        if (0 === this.items.size) return void this.kinds.commit();
        const tt = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [pt, ht] of this.items) tt - ht.startTimeMs > ht.durationMs + 2e3 ? this.remove(pt) : this.write(ht, tt);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(tt) {
        const pt = this.items.get(tt);
        pt && (pt.kind.release(pt.slot), this.items.delete(tt))
      }
      write(tt, pt) {
        const ht = tt.waypoints.length - 1;
        let Lt = (pt - tt.startTimeMs) / tt.durationMs;
        Lt < 0 ? Lt = 0 : Lt > 1 && (Lt = 1);
        const Rt = Lt * ht;
        let At = Math.floor(Rt);
        At >= ht && (At = ht - 1);
        const bt = Rt - At,
          [Ut, Gt, et] = tt.waypoints[At],
          [kt, mt, Tt] = tt.waypoints[At + 1];
        tt.kind.write(tt.slot, Ut + (kt - Ut) * bt + .5, Gt + (mt - Gt) * bt + .5, et + (Tt - et) * bt + .5)
      }
    }
    const Gt = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      et = new Set(Gt);
    class kt {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(tt) {
        this.api = tt, this.pipeVisualizer = new Ut(tt)
      }
      onClose() {
        var tt;
        null === (tt = this.pipeVisualizer) || void 0 === tt || tt.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(tt, pt) {
        const {
          pipeVisualizer: ht
        } = this;
        if (ht)
          if ("pipeItemSpawnBatch" === tt)
            for (const Lt of pt.items) ht.onSpawn(Lt);
          else if ("pipeItemEndBatch" === tt)
          for (const Lt of pt.items) ht.onEnd(Lt)
      }
      ZY() {
        var tt;
        null === (tt = this.pipeVisualizer) || void 0 === tt || tt.ZY()
      }
      onPlayerAttemptAltAction(tt, pt, ht, Lt, Rt, bt) {
        var Ut;
        if (!et.has(this.api.getMetaInfo(Rt).rootName)) return;
        const Gt = null === (Ut = this.api.oAt(tt)) || void 0 === Ut ? void 0 : Ut.name;
        return void 0 !== Gt && At.has(Gt) ? "preventAction" : void 0
      }
    }
    var mt = ht(43752);
    const Tt = function(tt, pt, ht) {
      if ("smp2" === ht) return (0, mt.makeSmp2ClientGame)();
      if ("survivalFactory" !== ht && "survivalFactoryPersistent" !== ht) {
        return {}
      }
      const Lt = new kt;
      return {
        onCreate: tt => {
          Lt.onCreate(tt)
        },
        onClose: () => {
          Lt.onClose()
        },
        onReceivedMessageFromServer: (tt, pt) => {
          Lt.onReceivedMessageFromServer(tt, pt)
        },
        Pm: () => {
          Lt.ZY()
        },
        altVetoBlocks: Gt,
        onPlayerAttemptAltAction: (tt, pt, ht, Rt, At, bt) => Lt.onPlayerAttemptAltAction(tt, pt, ht, Rt, At, bt)
      }
    }
  },
  43755: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      f: () => bt,
      i: () => Ut
    });
    var Lt = ht(43762),
      Rt = ht(26);
    const At = "smp2OnboardingView",
      bt = 5e3;
    class Ut {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(tt) {
        let [pt, ht, Rt] = tt;
        const At = Lt.d[pt];
        if (void 0 === At) return;
        const {
          title: bt,
          steps: Ut
        } = Lt.c[At];
        this.bm({
          ...this.view,
          path: ht < Ut.length ? {
            title: bt,
            steps: Ut,
            step: ht,
            progress: Rt
          } : null
        })
      }
      receiveReward(tt) {
        let [pt, ht] = tt;
        const Rt = Lt.f[pt];
        if (void 0 !== Rt && !this.seenRewardIds.has(ht)) {
          var At;
          if (this.seenRewardIds.add(ht), this.queued.push({
              ...Rt,
              id: ht
            }), null === this.view.reward) this.bm({
            ...this.view,
            reward: null !== (At = this.queued.shift()) && void 0 !== At ? At : null
          });
          this.runTimers()
        }
      }
      setShowing(tt) {
        this.showing = tt, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var tt;
          this.rewardTimer = null, this.bm({
            ...this.view,
            reward: null !== (tt = this.queued.shift()) && void 0 !== tt ? tt : null
          }), this.runTimers()
        }), bt)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      bm(tt) {
        this.view = tt, Rt.m.bm(At, tt)
      }
    }
  },
  43752: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      makeSmp2ClientGame: () => mt
    });
    var Lt = ht(64);
    const Rt = "smp2FirstSpawn",
      At = "smp2Path",
      bt = "smp2Reward";
    var Ut = ht(2066),
      Gt = ht(4455),
      et = ht(3981),
      kt = ht(43755);

    function mt() {
      let tt = !1,
        pt = !1,
        mt = "loading",
        Tt = !1;
      const Ot = () => {
          !tt || pt || Tt || "loading" === mt || (pt = !0, (0, Ut.g)({
            id: "smp2.first_spawn",
            value: mt
          }))
        },
        rt = new kt.i;
      let ft = null;
      return {
        onCreate: () => {
          ht.e(187).then((() => ht(57923))).then((tt => {
            let {
              Smp2OnboardingUi: pt
            } = tt;
            Tt || (ft = (0, et.L)((0, Lt.createElement)(pt, {
              store: rt
            })), mt = "cards")
          })).catch((tt => {
            Tt || (mt = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Gt.f)(tt) ? " (chunk load failed)" : ""), tt))
          })).finally(Ot)
        },
        onClose: () => {
          var tt;
          "loading" === mt && (mt = "no_cards"), Ot(), Tt = !0, null === (tt = ft) || void 0 === tt || tt(), rt.dispose()
        },
        onReceivedMessageFromServer: (pt, ht) => {
          pt === Rt ? (tt = !0, Ot()) : pt === At ? rt.receivePath(ht) : pt === bt && rt.receiveReward(ht)
        }
      }
    }
  },
  43762: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      d: () => Lt,
      f: () => Ut,
      j: () => bt
    });
    const Lt = ["starter_path", "portal_first"],
      Rt = "Iron Pickaxe",
      At = {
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

    function bt(tt) {
      return "logs" === tt.goal ? tt.amount : 1
    }
    const Ut = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Rt} is waiting for you`,
      icon: Rt
    }, {
      title: "Welcome back!",
      text: `Here's your ${Rt}`,
      icon: Rt
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Lt.flatMap((tt => [...At[tt].steps.map((pt => `${tt}:${pt.key}`)), `${tt}:done`]))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);