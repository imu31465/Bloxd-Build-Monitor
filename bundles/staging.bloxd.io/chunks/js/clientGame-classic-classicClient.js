export const id = 15;
export const ids = [15, 16];
export const modules = {
  66349: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(46387);
    const Yk = [0, 0, 0];
    class Qk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk;
        this.pool = kk, this.origin = Rk, this.count = 0, this.free = []
      }
      take() {
        var kk;
        const Rk = null !== (kk = this.free.pop()) && void 0 !== kk ? kk : this.count++;
        return Rk >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Rk + 1)), this.hide(Rk), Rk
      }
      release(kk) {
        this.hide(kk), this.free.push(kk)
      }
      write(kk, Rk, jk, Yk) {
        const {
          records: Qk
        } = this.pool, {
          origin: wk
        } = this, Tk = kk * rk.b;
        Qk[Tk] = Rk - wk[0], Qk[Tk + 1] = jk - wk[1], Qk[Tk + 2] = Yk - wk[2], Qk[Tk + rk.d] = 0, this.pool.markDirty(kk)
      }
      hide(kk) {
        this.pool.records[kk * rk.b + rk.d] = 1, this.pool.markDirty(kk)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class wk {
      constructor(kk, Rk, jk) {
        this.api = kk, this.model = Rk, this.initialCapacity = jk, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(kk) {
        let Rk = this.kinds.get(kk);
        if (void 0 === Rk) {
          const jk = this.api.createInstancePool({
            ...this.model,
            item: kk
          }, this.initialCapacity);
          null === jk || void 0 === jk || jk.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Rk = jk && new Qk(jk, this.origin), this.kinds.set(kk, Rk)
        }
        return Rk
      }
      follow(kk) {
        const {
          origin: Rk
        } = this;
        if (Math.abs(kk[0] - Rk[0]) <= 512 && Math.abs(kk[1] - Rk[1]) <= 512 && Math.abs(kk[2] - Rk[2]) <= 512) return !1;
        Rk[0] = Math.floor(kk[0]), Rk[1] = Math.floor(kk[1]), Rk[2] = Math.floor(kk[2]);
        for (const jk of this.kinds.values()) null === jk || void 0 === jk || jk.pool.setOrigin(Rk[0], Rk[1], Rk[2]);
        return !0
      }
      commit() {
        for (const kk of this.kinds.values()) null === kk || void 0 === kk || kk.commit()
      }
      dispose() {
        for (const kk of this.kinds.values()) null === kk || void 0 === kk || kk.dispose();
        this.kinds.clear()
      }
    }
  },
  66365: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Ck
    });
    const rk = "Pipe",
      Yk = "Extractor Pipe",
      Qk = (new Set([rk, Yk]), new Set([rk, Yk, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var wk = jk(66349);
    class Tk {
      constructor(kk) {
        this.api = kk, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new wk.b(kk, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(kk) {
        if (kk.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${kk.id} with < 2 waypoints`);
        const Rk = this.kinds.kindOf(kk.itemName);
        if (!Rk) return void(this.unshown.has(kk.itemName) || (this.unshown.add(kk.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${kk.itemName}"`)));
        this.remove(kk.id);
        const jk = function(kk) {
          return (kk.waypoints.length - 1) / 2 * 1e3
        }(kk);
        if (Date.now() - kk.startTimeMs > jk + 2e3) return;
        const rk = Rk.take();
        this.items.set(kk.id, {
          kind: Rk,
          slot: rk,
          waypoints: kk.waypoints,
          startTimeMs: kk.startTimeMs,
          durationMs: jk
        })
      }
      onEnd(kk) {
        this.remove(kk.id)
      }
      xI() {
        if (0 === this.items.size) return void this.kinds.commit();
        const kk = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Rk, jk] of this.items) kk - jk.startTimeMs > jk.durationMs + 2e3 ? this.remove(Rk) : this.write(jk, kk);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(kk) {
        const Rk = this.items.get(kk);
        Rk && (Rk.kind.release(Rk.slot), this.items.delete(kk))
      }
      write(kk, Rk) {
        const jk = kk.waypoints.length - 1;
        let rk = (Rk - kk.startTimeMs) / kk.durationMs;
        rk < 0 ? rk = 0 : rk > 1 && (rk = 1);
        const Yk = rk * jk;
        let Qk = Math.floor(Yk);
        Qk >= jk && (Qk = jk - 1);
        const wk = Yk - Qk,
          [Tk, ck, yk] = kk.waypoints[Qk],
          [Uk, Ak, Ck] = kk.waypoints[Qk + 1];
        kk.kind.write(kk.slot, Tk + (Uk - Tk) * wk + .5, ck + (Ak - ck) * wk + .5, yk + (Ck - yk) * wk + .5)
      }
    }
    const ck = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      yk = new Set(ck);
    class Uk {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(kk) {
        this.api = kk, this.pipeVisualizer = new Tk(kk)
      }
      onClose() {
        var kk;
        null === (kk = this.pipeVisualizer) || void 0 === kk || kk.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(kk, Rk) {
        const {
          pipeVisualizer: jk
        } = this;
        if (jk)
          if ("pipeItemSpawnBatch" === kk)
            for (const rk of Rk.items) jk.onSpawn(rk);
          else if ("pipeItemEndBatch" === kk)
          for (const rk of Rk.items) jk.onEnd(rk)
      }
      xI() {
        var kk;
        null === (kk = this.pipeVisualizer) || void 0 === kk || kk.xI()
      }
      onPlayerAttemptAltAction(kk, Rk, jk, rk, Yk, wk) {
        var Tk;
        if (!yk.has(this.api.getMetaInfo(Yk).rootName)) return;
        const ck = null === (Tk = this.api.YV(kk)) || void 0 === Tk ? void 0 : Tk.name;
        return void 0 !== ck && Qk.has(ck) ? "preventAction" : void 0
      }
    }
    var Ak = jk(66367);
    const Ck = function(kk, Rk, jk) {
      if ("smp2" === jk) return (0, Ak.makeSmp2ClientGame)();
      if ("survivalFactory" !== jk && "survivalFactoryPersistent" !== jk) {
        return {}
      }
      const rk = new Uk;
      return {
        onCreate: kk => {
          rk.onCreate(kk)
        },
        onClose: () => {
          rk.onClose()
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          rk.onReceivedMessageFromServer(kk, Rk)
        },
        vA: () => {
          rk.xI()
        },
        altVetoBlocks: ck,
        onPlayerAttemptAltAction: (kk, Rk, jk, Yk, Qk, wk) => rk.onPlayerAttemptAltAction(kk, Rk, jk, Yk, Qk, wk)
      }
    }
  },
  66369: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      g: () => wk,
      j: () => Tk
    });
    var rk = jk(66377),
      Yk = jk(29);
    const Qk = "smp2OnboardingView",
      wk = 5e3;
    class Tk {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(kk) {
        let [Rk, jk, Yk] = kk;
        const Qk = rk.e[Rk];
        if (void 0 === Qk) return;
        const {
          title: wk,
          steps: Tk
        } = rk.b[Qk];
        this.EA({
          ...this.view,
          path: jk < Tk.length ? {
            title: wk,
            steps: Tk,
            step: jk,
            progress: Yk
          } : null
        })
      }
      receiveReward(kk) {
        let [Rk, jk] = kk;
        const Yk = rk.f[Rk];
        if (void 0 !== Yk && !this.seenRewardIds.has(jk)) {
          var Qk;
          if (this.seenRewardIds.add(jk), this.queued.push({
              ...Yk,
              id: jk
            }), null === this.view.reward) this.EA({
            ...this.view,
            reward: null !== (Qk = this.queued.shift()) && void 0 !== Qk ? Qk : null
          });
          this.runTimers()
        }
      }
      setShowing(kk) {
        this.showing = kk, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var kk;
          this.rewardTimer = null, this.EA({
            ...this.view,
            reward: null !== (kk = this.queued.shift()) && void 0 !== kk ? kk : null
          }), this.runTimers()
        }), wk)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      EA(kk) {
        this.view = kk, Yk.l.EA(Qk, kk)
      }
    }
  },
  66367: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      makeSmp2ClientGame: () => Ak
    });
    var rk = jk(76);
    const Yk = "smp2FirstSpawn",
      Qk = "smp2Path",
      wk = "smp2Reward";
    var Tk = jk(2287),
      ck = jk(4929),
      yk = jk(4343),
      Uk = jk(66369);

    function Ak() {
      let kk = !1,
        Rk = !1,
        Ak = "loading",
        Ck = !1;
      const Ek = () => {
          !kk || Rk || Ck || "loading" === Ak || (Rk = !0, (0, Tk.c)({
            id: "smp2.first_spawn",
            value: Ak
          }))
        },
        Gk = new Uk.j;
      let Lk = null;
      return {
        onCreate: () => {
          jk.e(223).then((() => jk(68704))).then((kk => {
            let {
              Smp2OnboardingUi: Rk
            } = kk;
            Ck || (Lk = (0, yk.V)((0, rk.createElement)(Rk, {
              store: Gk
            })), Ak = "cards")
          })).catch((kk => {
            Ck || (Ak = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, ck.f)(kk) ? " (chunk load failed)" : ""), kk))
          })).finally(Ek)
        },
        onClose: () => {
          var kk;
          "loading" === Ak && (Ak = "no_cards"), Ek(), Ck = !0, null === (kk = Lk) || void 0 === kk || kk(), Gk.dispose()
        },
        onReceivedMessageFromServer: (Rk, jk) => {
          Rk === Yk ? (kk = !0, Ek()) : Rk === Qk ? Gk.receivePath(jk) : Rk === wk && Gk.receiveReward(jk)
        }
      }
    }
  },
  66377: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      e: () => rk,
      f: () => Tk,
      g: () => wk
    });
    const rk = ["starter_path", "portal_first"],
      Yk = "Iron Pickaxe",
      Qk = {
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

    function wk(kk) {
      return "logs" === kk.goal ? kk.amount : 1
    }
    const Tk = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Yk} is waiting for you`,
      icon: Yk
    }, {
      title: "Welcome back!",
      text: `Here's your ${Yk}`,
      icon: Yk
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    rk.flatMap((kk => [...Qk[kk].steps.map((Rk => `${kk}:${Rk.key}`)), `${kk}:done`]))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);