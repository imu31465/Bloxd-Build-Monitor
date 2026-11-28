export const id = 12;
export const ids = [12, 13];
export const modules = {
  39968: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    var dt = bt(39977);
    const qt = [0, 0, 0];
    class Kt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qt;
        this.pool = tt, this.origin = jt, this.count = 0, this.free = []
      }
      take() {
        var tt;
        const jt = null !== (tt = this.free.pop()) && void 0 !== tt ? tt : this.count++;
        return jt >= this.pool.EJ && this.pool.grow(Math.max(2 * this.pool.EJ, jt + 1)), this.hide(jt), jt
      }
      release(tt) {
        this.hide(tt), this.free.push(tt)
      }
      write(tt, jt, bt, qt) {
        const {
          records: Kt
        } = this.pool, {
          origin: Wt
        } = this, Dt = tt * dt.b;
        Kt[Dt] = jt - Wt[0], Kt[Dt + 1] = bt - Wt[1], Kt[Dt + 2] = qt - Wt[2], Kt[Dt + dt.d] = 0, this.pool.markDirty(tt)
      }
      hide(tt) {
        this.pool.records[tt * dt.b + dt.d] = 1, this.pool.markDirty(tt)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Wt {
      constructor(tt, jt, bt) {
        this.api = tt, this.model = jt, this.initialCapacity = bt, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(tt) {
        let jt = this.kinds.get(tt);
        if (void 0 === jt) {
          const bt = this.api.createInstancePool({
            ...this.model,
            item: tt
          }, this.initialCapacity);
          null === bt || void 0 === bt || bt.setOrigin(this.origin[0], this.origin[1], this.origin[2]), jt = bt && new Kt(bt, this.origin), this.kinds.set(tt, jt)
        }
        return jt
      }
      follow(tt) {
        const {
          origin: jt
        } = this;
        if (Math.abs(tt[0] - jt[0]) <= 512 && Math.abs(tt[1] - jt[1]) <= 512 && Math.abs(tt[2] - jt[2]) <= 512) return !1;
        jt[0] = Math.floor(tt[0]), jt[1] = Math.floor(tt[1]), jt[2] = Math.floor(tt[2]);
        for (const bt of this.kinds.values()) null === bt || void 0 === bt || bt.pool.setOrigin(jt[0], jt[1], jt[2]);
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
  40773: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => pt
    });
    const dt = "Pipe",
      qt = "Extractor Pipe",
      Kt = (new Set([dt, qt]), new Set([dt, qt, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Wt = bt(39968);
    class Dt {
      constructor(tt) {
        this.api = tt, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Wt.e(tt, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(tt) {
        if (tt.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${tt.id} with < 2 waypoints`);
        const jt = this.kinds.kindOf(tt.itemName);
        if (!jt) return void(this.unshown.has(tt.itemName) || (this.unshown.add(tt.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${tt.itemName}"`)));
        this.remove(tt.id);
        const bt = function(tt) {
          return (tt.waypoints.length - 1) / 2 * 1e3
        }(tt);
        if (Date.now() - tt.startTimeMs > bt + 2e3) return;
        const dt = jt.take();
        this.items.set(tt.id, {
          kind: jt,
          slot: dt,
          waypoints: tt.waypoints,
          startTimeMs: tt.startTimeMs,
          durationMs: bt
        })
      }
      onEnd(tt) {
        this.remove(tt.id)
      }
      nB() {
        if (0 === this.items.size) return void this.kinds.commit();
        const tt = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [jt, bt] of this.items) tt - bt.startTimeMs > bt.durationMs + 2e3 ? this.remove(jt) : this.write(bt, tt);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(tt) {
        const jt = this.items.get(tt);
        jt && (jt.kind.release(jt.slot), this.items.delete(tt))
      }
      write(tt, jt) {
        const bt = tt.waypoints.length - 1;
        let dt = (jt - tt.startTimeMs) / tt.durationMs;
        dt < 0 ? dt = 0 : dt > 1 && (dt = 1);
        const qt = dt * bt;
        let Kt = Math.floor(qt);
        Kt >= bt && (Kt = bt - 1);
        const Wt = qt - Kt,
          [Dt, Qt, Ct] = tt.waypoints[Kt],
          [Jt, Vt, pt] = tt.waypoints[Kt + 1];
        tt.kind.write(tt.slot, Dt + (Jt - Dt) * Wt + .5, Qt + (Vt - Qt) * Wt + .5, Ct + (pt - Ct) * Wt + .5)
      }
    }
    const Qt = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Ct = new Set(Qt);
    class Jt {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(tt) {
        this.api = tt, this.pipeVisualizer = new Dt(tt)
      }
      onClose() {
        var tt;
        null === (tt = this.pipeVisualizer) || void 0 === tt || tt.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(tt, jt) {
        const {
          pipeVisualizer: bt
        } = this;
        if (bt)
          if ("pipeItemSpawnBatch" === tt)
            for (const dt of jt.items) bt.onSpawn(dt);
          else if ("pipeItemEndBatch" === tt)
          for (const dt of jt.items) bt.onEnd(dt)
      }
      nB() {
        var tt;
        null === (tt = this.pipeVisualizer) || void 0 === tt || tt.nB()
      }
      onPlayerAttemptAltAction(tt, jt, bt, dt, qt, Wt) {
        var Dt;
        if (!Ct.has(this.api.getMetaInfo(qt).rootName)) return;
        const Qt = null === (Dt = this.api.Ndt(tt)) || void 0 === Dt ? void 0 : Dt.name;
        return void 0 !== Qt && Kt.has(Qt) ? "preventAction" : void 0
      }
    }
    var Vt = bt(40779);
    const pt = function(tt, jt, bt) {
      if ("smp2" === bt) return (0, Vt.makeSmp2ClientGame)();
      if ("survivalFactory" !== bt && "survivalFactoryPersistent" !== bt) {
        return {}
      }
      const dt = new Jt;
      return {
        onCreate: tt => {
          dt.onCreate(tt)
        },
        onClose: () => {
          dt.onClose()
        },
        onReceivedMessageFromServer: (tt, jt) => {
          dt.onReceivedMessageFromServer(tt, jt)
        },
        BJ: () => {
          dt.nB()
        },
        altVetoBlocks: Qt,
        onPlayerAttemptAltAction: (tt, jt, bt, qt, Kt, Wt) => dt.onPlayerAttemptAltAction(tt, jt, bt, qt, Kt, Wt)
      }
    }
  },
  40787: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      f: () => Wt,
      j: () => Dt
    });
    var dt = bt(40795),
      qt = bt(19);
    const Kt = "smp2OnboardingView",
      Wt = 5e3;
    class Dt {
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
        let [jt, bt, qt] = tt;
        const Kt = dt.f[jt];
        if (void 0 === Kt) return;
        const {
          title: Wt,
          steps: Dt
        } = dt.c[Kt];
        this.kC({
          ...this.view,
          path: bt < Dt.length ? {
            title: Wt,
            steps: Dt,
            step: bt,
            progress: qt
          } : null
        })
      }
      receiveReward(tt) {
        let [jt, bt] = tt;
        const qt = dt.j[jt];
        if (void 0 !== qt && !this.seenRewardIds.has(bt)) {
          var Kt;
          if (this.seenRewardIds.add(bt), this.queued.push({
              ...qt,
              id: bt
            }), null === this.view.reward) this.kC({
            ...this.view,
            reward: null !== (Kt = this.queued.shift()) && void 0 !== Kt ? Kt : null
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
          this.rewardTimer = null, this.kC({
            ...this.view,
            reward: null !== (tt = this.queued.shift()) && void 0 !== tt ? tt : null
          }), this.runTimers()
        }), Wt)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      kC(tt) {
        this.view = tt, qt.k.kC(Kt, tt)
      }
    }
  },
  40779: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      makeSmp2ClientGame: () => Vt
    });
    var dt = bt(44);
    const qt = "smp2FirstSpawn",
      Kt = "smp2Path",
      Wt = "smp2Reward";
    var Dt = bt(1791),
      Qt = bt(3702),
      Ct = bt(3398),
      Jt = bt(40787);

    function Vt() {
      let tt = !1,
        jt = !1,
        Vt = "loading",
        pt = !1;
      const It = () => {
          !tt || jt || pt || "loading" === Vt || (jt = !0, (0, Dt.e)({
            id: "smp2.first_spawn",
            value: Vt
          }))
        },
        Tt = new Jt.j;
      let nt = null;
      return {
        onCreate: () => {
          bt.e(182).then((() => bt(54133))).then((tt => {
            let {
              Smp2OnboardingUi: jt
            } = tt;
            pt || (nt = (0, Ct.K)((0, dt.createElement)(jt, {
              store: Tt
            })), Vt = "cards")
          })).catch((tt => {
            pt || (Vt = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Qt.g)(tt) ? " (chunk load failed)" : ""), tt))
          })).finally(It)
        },
        onClose: () => {
          var tt;
          "loading" === Vt && (Vt = "no_cards"), It(), pt = !0, null === (tt = nt) || void 0 === tt || tt(), Tt.dispose()
        },
        onReceivedMessageFromServer: (jt, bt) => {
          jt === qt ? (tt = !0, It()) : jt === Kt ? Tt.receivePath(bt) : jt === Wt && Tt.receiveReward(bt)
        }
      }
    }
  },
  40795: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      f: () => dt,
      j: () => Dt,
      k: () => Wt
    });
    const dt = ["starter_path", "portal_first"],
      qt = "Iron Pickaxe",
      Kt = {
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

    function Wt(tt) {
      return "logs" === tt.goal ? tt.amount : 1
    }
    const Dt = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${qt} is waiting for you`,
      icon: qt
    }, {
      title: "Welcome back!",
      text: `Here's your ${qt}`,
      icon: qt
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    dt.flatMap((tt => [...Kt[tt].steps.map((jt => `${tt}:${jt.key}`)), `${tt}:done`]))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);