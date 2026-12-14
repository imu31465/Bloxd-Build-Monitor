export const id = 15;
export const ids = [15, 16];
export const modules = {
  65467: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(45341);
    const Tp = [0, 0, 0];
    class zp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tp;
        this.pool = pp, this.origin = op, this.count = 0, this.free = []
      }
      take() {
        var pp;
        const op = null !== (pp = this.free.pop()) && void 0 !== pp ? pp : this.count++;
        return op >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, op + 1)), this.hide(op), op
      }
      release(pp) {
        this.hide(pp), this.free.push(pp)
      }
      write(pp, op, gp, Tp) {
        const {
          records: zp
        } = this.pool, {
          origin: Op
        } = this, Dp = pp * Zp.c;
        zp[Dp] = op - Op[0], zp[Dp + 1] = gp - Op[1], zp[Dp + 2] = Tp - Op[2], zp[Dp + Zp.e] = 0, this.pool.markDirty(pp)
      }
      hide(pp) {
        this.pool.records[pp * Zp.c + Zp.e] = 1, this.pool.markDirty(pp)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Op {
      constructor(pp, op, gp) {
        this.api = pp, this.model = op, this.initialCapacity = gp, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(pp) {
        let op = this.kinds.get(pp);
        if (void 0 === op) {
          const gp = this.api.createInstancePool({
            ...this.model,
            item: pp
          }, this.initialCapacity);
          null === gp || void 0 === gp || gp.setOrigin(this.origin[0], this.origin[1], this.origin[2]), op = gp && new zp(gp, this.origin), this.kinds.set(pp, op)
        }
        return op
      }
      follow(pp) {
        const {
          origin: op
        } = this;
        if (Math.abs(pp[0] - op[0]) <= 512 && Math.abs(pp[1] - op[1]) <= 512 && Math.abs(pp[2] - op[2]) <= 512) return !1;
        op[0] = Math.floor(pp[0]), op[1] = Math.floor(pp[1]), op[2] = Math.floor(pp[2]);
        for (const gp of this.kinds.values()) null === gp || void 0 === gp || gp.pool.setOrigin(op[0], op[1], op[2]);
        return !0
      }
      commit() {
        for (const pp of this.kinds.values()) null === pp || void 0 === pp || pp.commit()
      }
      dispose() {
        for (const pp of this.kinds.values()) null === pp || void 0 === pp || pp.dispose();
        this.kinds.clear()
      }
    }
  },
  65481: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => bp
    });
    const Zp = "Pipe",
      Tp = "Extractor Pipe",
      zp = (new Set([Zp, Tp]), new Set([Zp, Tp, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Op = gp(65467);
    class Dp {
      constructor(pp) {
        this.api = pp, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Op.c(pp, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(pp) {
        if (pp.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${pp.id} with < 2 waypoints`);
        const op = this.kinds.kindOf(pp.itemName);
        if (!op) return void(this.unshown.has(pp.itemName) || (this.unshown.add(pp.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${pp.itemName}"`)));
        this.remove(pp.id);
        const gp = function(pp) {
          return (pp.waypoints.length - 1) / 2 * 1e3
        }(pp);
        if (Date.now() - pp.startTimeMs > gp + 2e3) return;
        const Zp = op.take();
        this.items.set(pp.id, {
          kind: op,
          slot: Zp,
          waypoints: pp.waypoints,
          startTimeMs: pp.startTimeMs,
          durationMs: gp
        })
      }
      onEnd(pp) {
        this.remove(pp.id)
      }
      Qv() {
        if (0 === this.items.size) return void this.kinds.commit();
        const pp = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [op, gp] of this.items) pp - gp.startTimeMs > gp.durationMs + 2e3 ? this.remove(op) : this.write(gp, pp);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(pp) {
        const op = this.items.get(pp);
        op && (op.kind.release(op.slot), this.items.delete(pp))
      }
      write(pp, op) {
        const gp = pp.waypoints.length - 1;
        let Zp = (op - pp.startTimeMs) / pp.durationMs;
        Zp < 0 ? Zp = 0 : Zp > 1 && (Zp = 1);
        const Tp = Zp * gp;
        let zp = Math.floor(Tp);
        zp >= gp && (zp = gp - 1);
        const Op = Tp - zp,
          [Dp, ap, Bp] = pp.waypoints[zp],
          [Ip, lp, bp] = pp.waypoints[zp + 1];
        pp.kind.write(pp.slot, Dp + (Ip - Dp) * Op + .5, ap + (lp - ap) * Op + .5, Bp + (bp - Bp) * Op + .5)
      }
    }
    const ap = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Bp = new Set(ap);
    class Ip {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(pp) {
        this.api = pp, this.pipeVisualizer = new Dp(pp)
      }
      onClose() {
        var pp;
        null === (pp = this.pipeVisualizer) || void 0 === pp || pp.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(pp, op) {
        const {
          pipeVisualizer: gp
        } = this;
        if (gp)
          if ("pipeItemSpawnBatch" === pp)
            for (const Zp of op.items) gp.onSpawn(Zp);
          else if ("pipeItemEndBatch" === pp)
          for (const Zp of op.items) gp.onEnd(Zp)
      }
      Qv() {
        var pp;
        null === (pp = this.pipeVisualizer) || void 0 === pp || pp.Qv()
      }
      onPlayerAttemptAltAction(pp, op, gp, Zp, Tp, Op) {
        var Dp;
        if (!Bp.has(this.api.getMetaInfo(Tp).rootName)) return;
        const ap = null === (Dp = this.api.xG(pp)) || void 0 === Dp ? void 0 : Dp.name;
        return void 0 !== ap && zp.has(ap) ? "preventAction" : void 0
      }
    }
    var lp = gp(65484);
    const bp = function(pp, op, gp) {
      if ("smp2" === gp) return (0, lp.makeSmp2ClientGame)();
      if ("survivalFactory" !== gp && "survivalFactoryPersistent" !== gp) {
        return {}
      }
      const Zp = new Ip;
      return {
        onCreate: pp => {
          Zp.onCreate(pp)
        },
        onClose: () => {
          Zp.onClose()
        },
        onReceivedMessageFromServer: (pp, op) => {
          Zp.onReceivedMessageFromServer(pp, op)
        },
        Ll: () => {
          Zp.Qv()
        },
        altVetoBlocks: ap,
        onPlayerAttemptAltAction: (pp, op, gp, Tp, zp, Op) => Zp.onPlayerAttemptAltAction(pp, op, gp, Tp, zp, Op)
      }
    }
  },
  65492: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      g: () => Op,
      i: () => Dp
    });
    var Zp = gp(65495),
      Tp = gp(20);
    const zp = "smp2OnboardingView",
      Op = 5e3;
    class Dp {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(pp) {
        let [op, gp, Tp] = pp;
        const zp = Zp.h[op];
        if (void 0 === zp) return;
        const {
          title: Op,
          steps: Dp
        } = Zp.e[zp];
        this.Zl({
          ...this.view,
          path: gp < Dp.length ? {
            title: Op,
            steps: Dp,
            step: gp,
            progress: Tp
          } : null
        })
      }
      receiveReward(pp) {
        let [op, gp] = pp;
        const Tp = Zp.l[op];
        if (void 0 !== Tp && !this.seenRewardIds.has(gp)) {
          var zp;
          if (this.seenRewardIds.add(gp), this.queued.push({
              ...Tp,
              id: gp
            }), null === this.view.reward) this.Zl({
            ...this.view,
            reward: null !== (zp = this.queued.shift()) && void 0 !== zp ? zp : null
          });
          this.runTimers()
        }
      }
      setShowing(pp) {
        this.showing = pp, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var pp;
          this.rewardTimer = null, this.Zl({
            ...this.view,
            reward: null !== (pp = this.queued.shift()) && void 0 !== pp ? pp : null
          }), this.runTimers()
        }), Op)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Zl(pp) {
        this.view = pp, Tp.e.Zl(zp, pp)
      }
    }
  },
  65484: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      makeSmp2ClientGame: () => lp
    });
    var Zp = gp(64);
    const Tp = "smp2FirstSpawn",
      zp = "smp2Path",
      Op = "smp2Reward";
    var Dp = gp(2246),
      ap = gp(4773),
      Bp = gp(4273),
      Ip = gp(65492);

    function lp() {
      let pp = !1,
        op = !1,
        lp = "loading",
        bp = !1;
      const jp = () => {
          !pp || op || bp || "loading" === lp || (op = !0, (0, Dp.f)({
            id: "smp2.first_spawn",
            value: lp
          }))
        },
        qp = new Ip.i;
      let Cp = null;
      return {
        onCreate: () => {
          gp.e(204).then((() => gp(67828))).then((pp => {
            let {
              Smp2OnboardingUi: op
            } = pp;
            bp || (Cp = (0, Bp.Q)((0, Zp.createElement)(op, {
              store: qp
            })), lp = "cards")
          })).catch((pp => {
            bp || (lp = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, ap.f)(pp) ? " (chunk load failed)" : ""), pp))
          })).finally(jp)
        },
        onClose: () => {
          var pp;
          "loading" === lp && (lp = "no_cards"), jp(), bp = !0, null === (pp = Cp) || void 0 === pp || pp(), qp.dispose()
        },
        onReceivedMessageFromServer: (op, gp) => {
          op === Tp ? (pp = !0, jp()) : op === zp ? qp.receivePath(gp) : op === Op && qp.receiveReward(gp)
        }
      }
    }
  },
  65495: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      h: () => Zp,
      l: () => Dp,
      m: () => Op
    });
    const Zp = ["starter_path", "portal_first"],
      Tp = "Iron Pickaxe",
      zp = {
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

    function Op(pp) {
      return "logs" === pp.goal ? pp.amount : 1
    }
    const Dp = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Tp} is waiting for you`,
      icon: Tp
    }, {
      title: "Welcome back!",
      text: `Here's your ${Tp}`,
      icon: Tp
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Zp.flatMap((pp => [...zp[pp].steps.map((op => `${pp}:${op.key}`)), `${pp}:done`]))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);