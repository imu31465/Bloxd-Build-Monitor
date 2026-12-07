export const id = 14;
export const ids = [14, 15];
export const modules = {
  42114: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(42123);
    const Vb = [0, 0, 0];
    class Hb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb;
        this.pool = bb, this.origin = Lb, this.count = 0, this.free = []
      }
      take() {
        var bb;
        const Lb = null !== (bb = this.free.pop()) && void 0 !== bb ? bb : this.count++;
        return Lb >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Lb + 1)), this.hide(Lb), Lb
      }
      release(bb) {
        this.hide(bb), this.free.push(bb)
      }
      write(bb, Lb, Qb, Vb) {
        const {
          records: Hb
        } = this.pool, {
          origin: Sb
        } = this, rb = bb * Yb.e;
        Hb[rb] = Lb - Sb[0], Hb[rb + 1] = Qb - Sb[1], Hb[rb + 2] = Vb - Sb[2], Hb[rb + Yb.i] = 0, this.pool.markDirty(bb)
      }
      hide(bb) {
        this.pool.records[bb * Yb.e + Yb.i] = 1, this.pool.markDirty(bb)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Sb {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.model = Lb, this.initialCapacity = Qb, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(bb) {
        let Lb = this.kinds.get(bb);
        if (void 0 === Lb) {
          const Qb = this.api.createInstancePool({
            ...this.model,
            item: bb
          }, this.initialCapacity);
          null === Qb || void 0 === Qb || Qb.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Lb = Qb && new Hb(Qb, this.origin), this.kinds.set(bb, Lb)
        }
        return Lb
      }
      follow(bb) {
        const {
          origin: Lb
        } = this;
        if (Math.abs(bb[0] - Lb[0]) <= 512 && Math.abs(bb[1] - Lb[1]) <= 512 && Math.abs(bb[2] - Lb[2]) <= 512) return !1;
        Lb[0] = Math.floor(bb[0]), Lb[1] = Math.floor(bb[1]), Lb[2] = Math.floor(bb[2]);
        for (const Qb of this.kinds.values()) null === Qb || void 0 === Qb || Qb.pool.setOrigin(Lb[0], Lb[1], Lb[2]);
        return !0
      }
      commit() {
        for (const bb of this.kinds.values()) null === bb || void 0 === bb || bb.commit()
      }
      dispose() {
        for (const bb of this.kinds.values()) null === bb || void 0 === bb || bb.dispose();
        this.kinds.clear()
      }
    }
  },
  43068: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => wb
    });
    const Yb = "Pipe",
      Vb = "Extractor Pipe",
      Hb = (new Set([Yb, Vb]), new Set([Yb, Vb, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Sb = Qb(42114);
    class rb {
      constructor(bb) {
        this.api = bb, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Sb.b(bb, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(bb) {
        if (bb.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${bb.id} with < 2 waypoints`);
        const Lb = this.kinds.kindOf(bb.itemName);
        if (!Lb) return void(this.unshown.has(bb.itemName) || (this.unshown.add(bb.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${bb.itemName}"`)));
        this.remove(bb.id);
        const Qb = function(bb) {
          return (bb.waypoints.length - 1) / 2 * 1e3
        }(bb);
        if (Date.now() - bb.startTimeMs > Qb + 2e3) return;
        const Yb = Lb.take();
        this.items.set(bb.id, {
          kind: Lb,
          slot: Yb,
          waypoints: bb.waypoints,
          startTimeMs: bb.startTimeMs,
          durationMs: Qb
        })
      }
      onEnd(bb) {
        this.remove(bb.id)
      }
      PJ() {
        if (0 === this.items.size) return void this.kinds.commit();
        const bb = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Lb, Qb] of this.items) bb - Qb.startTimeMs > Qb.durationMs + 2e3 ? this.remove(Lb) : this.write(Qb, bb);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(bb) {
        const Lb = this.items.get(bb);
        Lb && (Lb.kind.release(Lb.slot), this.items.delete(bb))
      }
      write(bb, Lb) {
        const Qb = bb.waypoints.length - 1;
        let Yb = (Lb - bb.startTimeMs) / bb.durationMs;
        Yb < 0 ? Yb = 0 : Yb > 1 && (Yb = 1);
        const Vb = Yb * Qb;
        let Hb = Math.floor(Vb);
        Hb >= Qb && (Hb = Qb - 1);
        const Sb = Vb - Hb,
          [rb, fb, mb] = bb.waypoints[Hb],
          [Ab, Fb, wb] = bb.waypoints[Hb + 1];
        bb.kind.write(bb.slot, rb + (Ab - rb) * Sb + .5, fb + (Fb - fb) * Sb + .5, mb + (wb - mb) * Sb + .5)
      }
    }
    const fb = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      mb = new Set(fb);
    class Ab {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(bb) {
        this.api = bb, this.pipeVisualizer = new rb(bb)
      }
      onClose() {
        var bb;
        null === (bb = this.pipeVisualizer) || void 0 === bb || bb.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(bb, Lb) {
        const {
          pipeVisualizer: Qb
        } = this;
        if (Qb)
          if ("pipeItemSpawnBatch" === bb)
            for (const Yb of Lb.items) Qb.onSpawn(Yb);
          else if ("pipeItemEndBatch" === bb)
          for (const Yb of Lb.items) Qb.onEnd(Yb)
      }
      PJ() {
        var bb;
        null === (bb = this.pipeVisualizer) || void 0 === bb || bb.PJ()
      }
      onPlayerAttemptAltAction(bb, Lb, Qb, Yb, Vb, Sb) {
        var rb;
        if (!mb.has(this.api.getMetaInfo(Vb).rootName)) return;
        const fb = null === (rb = this.api.UHb(bb)) || void 0 === rb ? void 0 : rb.name;
        return void 0 !== fb && Hb.has(fb) ? "preventAction" : void 0
      }
    }
    var Fb = Qb(43070);
    const wb = function(bb, Lb, Qb) {
      if ("smp2" === Qb) return (0, Fb.makeSmp2ClientGame)();
      if ("survivalFactory" !== Qb && "survivalFactoryPersistent" !== Qb) {
        return {}
      }
      const Yb = new Ab;
      return {
        onCreate: bb => {
          Yb.onCreate(bb)
        },
        onClose: () => {
          Yb.onClose()
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          Yb.onReceivedMessageFromServer(bb, Lb)
        },
        pF: () => {
          Yb.PJ()
        },
        altVetoBlocks: fb,
        onPlayerAttemptAltAction: (bb, Lb, Qb, Vb, Hb, Sb) => Yb.onPlayerAttemptAltAction(bb, Lb, Qb, Vb, Hb, Sb)
      }
    }
  },
  43073: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      f: () => Sb,
      h: () => rb
    });
    var Yb = Qb(43082),
      Vb = Qb(30);
    const Hb = "smp2OnboardingView",
      Sb = 5e3;
    class rb {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(bb) {
        let [Lb, Qb, Vb] = bb;
        const Hb = Yb.e[Lb];
        if (void 0 === Hb) return;
        const {
          title: Sb,
          steps: rb
        } = Yb.d[Hb];
        this.YF({
          ...this.view,
          path: Qb < rb.length ? {
            title: Sb,
            steps: rb,
            step: Qb,
            progress: Vb
          } : null
        })
      }
      receiveReward(bb) {
        let [Lb, Qb] = bb;
        const Vb = Yb.f[Lb];
        if (void 0 !== Vb && !this.seenRewardIds.has(Qb)) {
          var Hb;
          if (this.seenRewardIds.add(Qb), this.queued.push({
              ...Vb,
              id: Qb
            }), null === this.view.reward) this.YF({
            ...this.view,
            reward: null !== (Hb = this.queued.shift()) && void 0 !== Hb ? Hb : null
          });
          this.runTimers()
        }
      }
      setShowing(bb) {
        this.showing = bb, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var bb;
          this.rewardTimer = null, this.YF({
            ...this.view,
            reward: null !== (bb = this.queued.shift()) && void 0 !== bb ? bb : null
          }), this.runTimers()
        }), Sb)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      YF(bb) {
        this.view = bb, Vb.i.YF(Hb, bb)
      }
    }
  },
  43070: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      makeSmp2ClientGame: () => Fb
    });
    var Yb = Qb(73);
    const Vb = "smp2FirstSpawn",
      Hb = "smp2Path",
      Sb = "smp2Reward";
    var rb = Qb(2081),
      fb = Qb(4332),
      mb = Qb(3852),
      Ab = Qb(43073);

    function Fb() {
      let bb = !1,
        Lb = !1,
        Fb = "loading",
        wb = !1;
      const Xb = () => {
          !bb || Lb || wb || "loading" === Fb || (Lb = !0, (0, rb.e)({
            id: "smp2.first_spawn",
            value: Fb
          }))
        },
        Gb = new Ab.h;
      let Tb = null;
      return {
        onCreate: () => {
          Qb.e(186).then((() => Qb(57377))).then((bb => {
            let {
              Smp2OnboardingUi: Lb
            } = bb;
            wb || (Tb = (0, mb.J)((0, Yb.createElement)(Lb, {
              store: Gb
            })), Fb = "cards")
          })).catch((bb => {
            wb || (Fb = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fb.e)(bb) ? " (chunk load failed)" : ""), bb))
          })).finally(Xb)
        },
        onClose: () => {
          var bb;
          "loading" === Fb && (Fb = "no_cards"), Xb(), wb = !0, null === (bb = Tb) || void 0 === bb || bb(), Gb.dispose()
        },
        onReceivedMessageFromServer: (Lb, Qb) => {
          Lb === Vb ? (bb = !0, Xb()) : Lb === Hb ? Gb.receivePath(Qb) : Lb === Sb && Gb.receiveReward(Qb)
        }
      }
    }
  },
  43082: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      e: () => Yb,
      f: () => rb,
      g: () => Sb
    });
    const Yb = ["starter_path", "portal_first"],
      Vb = "Iron Pickaxe",
      Hb = {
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

    function Sb(bb) {
      return "logs" === bb.goal ? bb.amount : 1
    }
    const rb = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Vb} is waiting for you`,
      icon: Vb
    }, {
      title: "Welcome back!",
      text: `Here's your ${Vb}`,
      icon: Vb
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Yb.flatMap((bb => [...Hb[bb].steps.map((Lb => `${bb}:${Lb.key}`)), `${bb}:done`]))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);