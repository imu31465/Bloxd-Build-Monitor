export const id = 14;
export const ids = [14, 15];
export const modules = {
  66373: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(46025);
    const Sk = [0, 0, 0];
    class Tk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk;
        this.pool = kk, this.origin = ek, this.count = 0, this.free = []
      }
      take() {
        var kk;
        const ek = null !== (kk = this.free.pop()) && void 0 !== kk ? kk : this.count++;
        return ek >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, ek + 1)), this.hide(ek), ek
      }
      release(kk) {
        this.hide(kk), this.free.push(kk)
      }
      write(kk, ek, Ck, Sk) {
        const {
          records: Tk
        } = this.pool, {
          origin: wk
        } = this, ik = kk * Xk.b;
        Tk[ik] = ek - wk[0], Tk[ik + 1] = Ck - wk[1], Tk[ik + 2] = Sk - wk[2], Tk[ik + Xk.e] = 0, this.pool.markDirty(kk)
      }
      hide(kk) {
        this.pool.records[kk * Xk.b + Xk.e] = 1, this.pool.markDirty(kk)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class wk {
      constructor(kk, ek, Ck) {
        this.api = kk, this.model = ek, this.initialCapacity = Ck, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(kk) {
        let ek = this.kinds.get(kk);
        if (void 0 === ek) {
          const Ck = this.api.createInstancePool({
            ...this.model,
            item: kk
          }, this.initialCapacity);
          null === Ck || void 0 === Ck || Ck.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ek = Ck && new Tk(Ck, this.origin), this.kinds.set(kk, ek)
        }
        return ek
      }
      follow(kk) {
        const {
          origin: ek
        } = this;
        if (Math.abs(kk[0] - ek[0]) <= 512 && Math.abs(kk[1] - ek[1]) <= 512 && Math.abs(kk[2] - ek[2]) <= 512) return !1;
        ek[0] = Math.floor(kk[0]), ek[1] = Math.floor(kk[1]), ek[2] = Math.floor(kk[2]);
        for (const Ck of this.kinds.values()) null === Ck || void 0 === Ck || Ck.pool.setOrigin(ek[0], ek[1], ek[2]);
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
  66409: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Kk
    });
    const Xk = "Pipe",
      Sk = "Extractor Pipe",
      Tk = (new Set([Xk, Sk]), new Set([Xk, Sk, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var wk = Ck(66373);

    function ik(kk) {
      return (kk.waypoints.length - 1) / 2 * 1e3
    }
    class Gk {
      constructor(kk) {
        this.api = kk, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new wk.e(kk, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(kk) {
        if (kk.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${kk.id} with < 2 waypoints`);
        const ek = this.kinds.kindOf(kk.itemName);
        if (!ek) return void(this.unshown.has(kk.itemName) || (this.unshown.add(kk.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${kk.itemName}"`)));
        this.remove(kk.id);
        const Ck = ek.take();
        this.items.set(kk.id, {
          kind: ek,
          slot: Ck,
          waypoints: kk.waypoints,
          arrivedAtMs: performance.now(),
          durationMs: ik(kk)
        })
      }
      onEnd(kk) {
        this.remove(kk.id)
      }
      Iy() {
        if (0 === this.items.size) return void this.kinds.commit();
        const kk = performance.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [ek, Ck] of this.items) kk - Ck.arrivedAtMs > Ck.durationMs + 2e3 ? this.remove(ek) : this.write(Ck, kk);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(kk) {
        const ek = this.items.get(kk);
        ek && (ek.kind.release(ek.slot), this.items.delete(kk))
      }
      write(kk, ek) {
        const Ck = kk.waypoints.length - 1,
          Xk = Math.min(1, (ek - kk.arrivedAtMs) / kk.durationMs) * Ck;
        let Sk = Math.floor(Xk);
        Sk >= Ck && (Sk = Ck - 1);
        const Tk = Xk - Sk,
          [wk, ik, Gk] = kk.waypoints[Sk],
          [Vk, Yk, dk] = kk.waypoints[Sk + 1];
        kk.kind.write(kk.slot, wk + (Vk - wk) * Tk + .5, ik + (Yk - ik) * Tk + .5, Gk + (dk - Gk) * Tk + .5)
      }
    }
    const Vk = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Yk = new Set(Vk);
    class dk {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(kk) {
        this.api = kk, this.pipeVisualizer = new Gk(kk)
      }
      onClose() {
        var kk;
        null === (kk = this.pipeVisualizer) || void 0 === kk || kk.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(kk, ek) {
        const {
          pipeVisualizer: Ck
        } = this;
        if (Ck)
          if ("pipeItemSpawnBatch" === kk)
            for (const Xk of ek.items) Ck.onSpawn(Xk);
          else if ("pipeItemEndBatch" === kk)
          for (const Xk of ek.items) Ck.onEnd(Xk)
      }
      Iy() {
        var kk;
        null === (kk = this.pipeVisualizer) || void 0 === kk || kk.Iy()
      }
      onPlayerAttemptAltAction(kk, ek, Ck, Xk, Sk, wk) {
        var ik;
        if (!Yk.has(this.api.getMetaInfo(Sk).rootName)) return;
        const Gk = null === (ik = this.api.zW(kk)) || void 0 === ik ? void 0 : ik.name;
        return void 0 !== Gk && Tk.has(Gk) ? "preventAction" : void 0
      }
    }
    var uk = Ck(66416);
    const Kk = function(kk, ek, Ck) {
      if ("smp2" === Ck) return (0, uk.makeSmp2ClientGame)();
      if ("survivalFactory" !== Ck && "survivalFactoryPersistent" !== Ck) {
        return {}
      }
      const Xk = new dk;
      return {
        onCreate: kk => {
          Xk.onCreate(kk)
        },
        onClose: () => {
          Xk.onClose()
        },
        onReceivedMessageFromServer: (kk, ek) => {
          Xk.onReceivedMessageFromServer(kk, ek)
        },
        pd: () => {
          Xk.Iy()
        },
        altVetoBlocks: Vk,
        onPlayerAttemptAltAction: (kk, ek, Ck, Sk, Tk, wk) => Xk.onPlayerAttemptAltAction(kk, ek, Ck, Sk, Tk, wk)
      }
    }
  },
  66422: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      f: () => wk,
      h: () => ik
    });
    var Xk = Ck(66429),
      Sk = Ck(26);
    const Tk = "smp2OnboardingView",
      wk = 5e3;
    class ik {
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
        let [ek, Ck, Sk] = kk;
        const Tk = Xk.f[ek];
        if (void 0 === Tk) return;
        const {
          title: wk,
          steps: ik
        } = Xk.c[Tk];
        this.Xd({
          ...this.view,
          path: Ck < ik.length ? {
            title: wk,
            steps: ik,
            step: Ck,
            progress: Sk
          } : null
        })
      }
      receiveReward(kk) {
        let [ek, Ck] = kk;
        const Sk = Xk.j[ek];
        if (void 0 !== Sk && !this.seenRewardIds.has(Ck)) {
          var Tk;
          if (this.seenRewardIds.add(Ck), this.queued.push({
              ...Sk,
              id: Ck
            }), null === this.view.reward) this.Xd({
            ...this.view,
            reward: null !== (Tk = this.queued.shift()) && void 0 !== Tk ? Tk : null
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
          this.rewardTimer = null, this.Xd({
            ...this.view,
            reward: null !== (kk = this.queued.shift()) && void 0 !== kk ? kk : null
          }), this.runTimers()
        }), wk)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Xd(kk) {
        this.view = kk, Sk.k.Xd(Tk, kk)
      }
    }
  },
  66416: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      makeSmp2ClientGame: () => dk
    });
    var Xk = Ck(62);
    const Sk = "smp2FirstSpawn",
      Tk = "smp2Path",
      wk = "smp2Reward";
    var ik = Ck(2367),
      Gk = Ck(1852),
      Vk = Ck(4791),
      Yk = Ck(66422);

    function dk() {
      let kk = !1,
        ek = !1,
        dk = "loading",
        uk = !1;
      const Kk = () => {
          !kk || ek || uk || "loading" === dk || (ek = !0, (0, ik.f)({
            id: "smp2.first_spawn",
            value: dk
          }))
        },
        Qk = new Yk.h;
      let Jk = null;
      return {
        onCreate: () => {
          Ck.e(231).then((() => Ck(68940))).then((kk => {
            let {
              Smp2OnboardingUi: ek
            } = kk;
            uk || (Jk = (0, Vk.P)((0, Xk.createElement)(ek, {
              store: Qk
            })), dk = "cards")
          })).catch((kk => {
            uk || (dk = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Gk.g)(kk) ? " (chunk load failed)" : ""), kk))
          })).finally(Kk)
        },
        onClose: () => {
          var kk;
          "loading" === dk && (dk = "no_cards"), Kk(), uk = !0, null === (kk = Jk) || void 0 === kk || kk(), Qk.dispose()
        },
        onReceivedMessageFromServer: (ek, Ck) => {
          ek === Sk ? (kk = !0, Kk()) : ek === Tk ? Qk.receivePath(Ck) : ek === wk && Qk.receiveReward(Ck)
        }
      }
    }
  },
  66429: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      f: () => Xk,
      j: () => ik,
      m: () => wk
    });
    const Xk = ["starter_path", "portal_first"],
      Sk = "Iron Pickaxe",
      Tk = {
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
    const ik = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Sk} is waiting for you`,
      icon: Sk
    }, {
      title: "Welcome back!",
      text: `Here's your ${Sk}`,
      icon: Sk
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Xk.flatMap((kk => [...Tk[kk].steps.map((ek => `${kk}:${ek.key}`)), `${kk}:done`]))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);