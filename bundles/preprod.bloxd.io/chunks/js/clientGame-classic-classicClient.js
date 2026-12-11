export const id = 15;
export const ids = [15, 16];
export const modules = {
  64297: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(44388);
    const rx = [0, 0, 0];
    class vx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx;
        this.pool = xx, this.origin = Ex, this.count = 0, this.free = []
      }
      take() {
        var xx;
        const Ex = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.count++;
        return Ex >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Ex + 1)), this.hide(Ex), Ex
      }
      release(xx) {
        this.hide(xx), this.free.push(xx)
      }
      write(xx, Ex, Hx, rx) {
        const {
          records: vx
        } = this.pool, {
          origin: Bx
        } = this, ox = xx * Kx.d;
        vx[ox] = Ex - Bx[0], vx[ox + 1] = Hx - Bx[1], vx[ox + 2] = rx - Bx[2], vx[ox + Kx.e] = 0, this.pool.markDirty(xx)
      }
      hide(xx) {
        this.pool.records[xx * Kx.d + Kx.e] = 1, this.pool.markDirty(xx)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Bx {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.model = Ex, this.initialCapacity = Hx, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(xx) {
        let Ex = this.kinds.get(xx);
        if (void 0 === Ex) {
          const Hx = this.api.createInstancePool({
            ...this.model,
            item: xx
          }, this.initialCapacity);
          null === Hx || void 0 === Hx || Hx.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Ex = Hx && new vx(Hx, this.origin), this.kinds.set(xx, Ex)
        }
        return Ex
      }
      follow(xx) {
        const {
          origin: Ex
        } = this;
        if (Math.abs(xx[0] - Ex[0]) <= 512 && Math.abs(xx[1] - Ex[1]) <= 512 && Math.abs(xx[2] - Ex[2]) <= 512) return !1;
        Ex[0] = Math.floor(xx[0]), Ex[1] = Math.floor(xx[1]), Ex[2] = Math.floor(xx[2]);
        for (const Hx of this.kinds.values()) null === Hx || void 0 === Hx || Hx.pool.setOrigin(Ex[0], Ex[1], Ex[2]);
        return !0
      }
      commit() {
        for (const xx of this.kinds.values()) null === xx || void 0 === xx || xx.commit()
      }
      dispose() {
        for (const xx of this.kinds.values()) null === xx || void 0 === xx || xx.dispose();
        this.kinds.clear()
      }
    }
  },
  64309: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => hx
    });
    const Kx = "Pipe",
      rx = "Extractor Pipe",
      vx = (new Set([Kx, rx]), new Set([Kx, rx, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Bx = Hx(64297);
    class ox {
      constructor(xx) {
        this.api = xx, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Bx.d(xx, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(xx) {
        if (xx.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${xx.id} with < 2 waypoints`);
        const Ex = this.kinds.kindOf(xx.itemName);
        if (!Ex) return void(this.unshown.has(xx.itemName) || (this.unshown.add(xx.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${xx.itemName}"`)));
        this.remove(xx.id);
        const Hx = function(xx) {
          return (xx.waypoints.length - 1) / 2 * 1e3
        }(xx);
        if (Date.now() - xx.startTimeMs > Hx + 2e3) return;
        const Kx = Ex.take();
        this.items.set(xx.id, {
          kind: Ex,
          slot: Kx,
          waypoints: xx.waypoints,
          startTimeMs: xx.startTimeMs,
          durationMs: Hx
        })
      }
      onEnd(xx) {
        this.remove(xx.id)
      }
      wG() {
        if (0 === this.items.size) return void this.kinds.commit();
        const xx = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Ex, Hx] of this.items) xx - Hx.startTimeMs > Hx.durationMs + 2e3 ? this.remove(Ex) : this.write(Hx, xx);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(xx) {
        const Ex = this.items.get(xx);
        Ex && (Ex.kind.release(Ex.slot), this.items.delete(xx))
      }
      write(xx, Ex) {
        const Hx = xx.waypoints.length - 1;
        let Kx = (Ex - xx.startTimeMs) / xx.durationMs;
        Kx < 0 ? Kx = 0 : Kx > 1 && (Kx = 1);
        const rx = Kx * Hx;
        let vx = Math.floor(rx);
        vx >= Hx && (vx = Hx - 1);
        const Bx = rx - vx,
          [ox, fx, cx] = xx.waypoints[vx],
          [Tx, px, hx] = xx.waypoints[vx + 1];
        xx.kind.write(xx.slot, ox + (Tx - ox) * Bx + .5, fx + (px - fx) * Bx + .5, cx + (hx - cx) * Bx + .5)
      }
    }
    const fx = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      cx = new Set(fx);
    class Tx {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(xx) {
        this.api = xx, this.pipeVisualizer = new ox(xx)
      }
      onClose() {
        var xx;
        null === (xx = this.pipeVisualizer) || void 0 === xx || xx.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(xx, Ex) {
        const {
          pipeVisualizer: Hx
        } = this;
        if (Hx)
          if ("pipeItemSpawnBatch" === xx)
            for (const Kx of Ex.items) Hx.onSpawn(Kx);
          else if ("pipeItemEndBatch" === xx)
          for (const Kx of Ex.items) Hx.onEnd(Kx)
      }
      wG() {
        var xx;
        null === (xx = this.pipeVisualizer) || void 0 === xx || xx.wG()
      }
      onPlayerAttemptAltAction(xx, Ex, Hx, Kx, rx, Bx) {
        var ox;
        if (!cx.has(this.api.getMetaInfo(rx).rootName)) return;
        const fx = null === (ox = this.api.Tm(xx)) || void 0 === ox ? void 0 : ox.name;
        return void 0 !== fx && vx.has(fx) ? "preventAction" : void 0
      }
    }
    var px = Hx(64312);
    const hx = function(xx, Ex, Hx) {
      if ("smp2" === Hx) return (0, px.makeSmp2ClientGame)();
      if ("survivalFactory" !== Hx && "survivalFactoryPersistent" !== Hx) {
        return {}
      }
      const Kx = new Tx;
      return {
        onCreate: xx => {
          Kx.onCreate(xx)
        },
        onClose: () => {
          Kx.onClose()
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          Kx.onReceivedMessageFromServer(xx, Ex)
        },
        zp: () => {
          Kx.wG()
        },
        altVetoBlocks: fx,
        onPlayerAttemptAltAction: (xx, Ex, Hx, rx, vx, Bx) => Kx.onPlayerAttemptAltAction(xx, Ex, Hx, rx, vx, Bx)
      }
    }
  },
  64316: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => Bx,
      h: () => ox
    });
    var Kx = Hx(64324),
      rx = Hx(30);
    const vx = "smp2OnboardingView",
      Bx = 5e3;
    class ox {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(xx) {
        let [Ex, Hx, rx] = xx;
        const vx = Kx.d[Ex];
        if (void 0 === vx) return;
        const {
          title: Bx,
          steps: ox
        } = Kx.c[vx];
        this.ap({
          ...this.view,
          path: Hx < ox.length ? {
            title: Bx,
            steps: ox,
            step: Hx,
            progress: rx
          } : null
        })
      }
      receiveReward(xx) {
        let [Ex, Hx] = xx;
        const rx = Kx.g[Ex];
        if (void 0 !== rx && !this.seenRewardIds.has(Hx)) {
          var vx;
          if (this.seenRewardIds.add(Hx), this.queued.push({
              ...rx,
              id: Hx
            }), null === this.view.reward) this.ap({
            ...this.view,
            reward: null !== (vx = this.queued.shift()) && void 0 !== vx ? vx : null
          });
          this.runTimers()
        }
      }
      setShowing(xx) {
        this.showing = xx, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var xx;
          this.rewardTimer = null, this.ap({
            ...this.view,
            reward: null !== (xx = this.queued.shift()) && void 0 !== xx ? xx : null
          }), this.runTimers()
        }), Bx)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      ap(xx) {
        this.view = xx, rx.l.ap(vx, xx)
      }
    }
  },
  64312: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      makeSmp2ClientGame: () => px
    });
    var Kx = Hx(76);
    const rx = "smp2FirstSpawn",
      vx = "smp2Path",
      Bx = "smp2Reward";
    var ox = Hx(2087),
      fx = Hx(4548),
      cx = Hx(4058),
      Tx = Hx(64316);

    function px() {
      let xx = !1,
        Ex = !1,
        px = "loading",
        hx = !1;
      const Px = () => {
          !xx || Ex || hx || "loading" === px || (Ex = !0, (0, ox.i)({
            id: "smp2.first_spawn",
            value: px
          }))
        },
        Zx = new Tx.h;
      let jx = null;
      return {
        onCreate: () => {
          Hx.e(201).then((() => Hx(66727))).then((xx => {
            let {
              Smp2OnboardingUi: Ex
            } = xx;
            hx || (jx = (0, cx.O)((0, Kx.createElement)(Ex, {
              store: Zx
            })), px = "cards")
          })).catch((xx => {
            hx || (px = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fx.h)(xx) ? " (chunk load failed)" : ""), xx))
          })).finally(Px)
        },
        onClose: () => {
          var xx;
          "loading" === px && (px = "no_cards"), Px(), hx = !0, null === (xx = jx) || void 0 === xx || xx(), Zx.dispose()
        },
        onReceivedMessageFromServer: (Ex, Hx) => {
          Ex === rx ? (xx = !0, Px()) : Ex === vx ? Zx.receivePath(Hx) : Ex === Bx && Zx.receiveReward(Hx)
        }
      }
    }
  },
  64324: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      d: () => Kx,
      g: () => ox,
      k: () => Bx
    });
    const Kx = ["starter_path", "portal_first"],
      rx = "Iron Pickaxe",
      vx = {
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

    function Bx(xx) {
      return "logs" === xx.goal ? xx.amount : 1
    }
    const ox = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${rx} is waiting for you`,
      icon: rx
    }, {
      title: "Welcome back!",
      text: `Here's your ${rx}`,
      icon: rx
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Kx.flatMap((xx => [...vx[xx].steps.map((Ex => `${xx}:${Ex.key}`)), `${xx}:done`]))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);