export const id = 15;
export const ids = [15, 16];
export const modules = {
  64074: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(44179);
    const xr = [0, 0, 0];
    class Vr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xr;
        this.pool = rr, this.origin = Wr, this.count = 0, this.free = []
      }
      take() {
        var rr;
        const Wr = null !== (rr = this.free.pop()) && void 0 !== rr ? rr : this.count++;
        return Wr >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Wr + 1)), this.hide(Wr), Wr
      }
      release(rr) {
        this.hide(rr), this.free.push(rr)
      }
      write(rr, Wr, or, xr) {
        const {
          records: Vr
        } = this.pool, {
          origin: Zr
        } = this, dr = rr * mr.e;
        Vr[dr] = Wr - Zr[0], Vr[dr + 1] = or - Zr[1], Vr[dr + 2] = xr - Zr[2], Vr[dr + mr.i] = 0, this.pool.markDirty(rr)
      }
      hide(rr) {
        this.pool.records[rr * mr.e + mr.i] = 1, this.pool.markDirty(rr)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Zr {
      constructor(rr, Wr, or) {
        this.api = rr, this.model = Wr, this.initialCapacity = or, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(rr) {
        let Wr = this.kinds.get(rr);
        if (void 0 === Wr) {
          const or = this.api.createInstancePool({
            ...this.model,
            item: rr
          }, this.initialCapacity);
          null === or || void 0 === or || or.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Wr = or && new Vr(or, this.origin), this.kinds.set(rr, Wr)
        }
        return Wr
      }
      follow(rr) {
        const {
          origin: Wr
        } = this;
        if (Math.abs(rr[0] - Wr[0]) <= 512 && Math.abs(rr[1] - Wr[1]) <= 512 && Math.abs(rr[2] - Wr[2]) <= 512) return !1;
        Wr[0] = Math.floor(rr[0]), Wr[1] = Math.floor(rr[1]), Wr[2] = Math.floor(rr[2]);
        for (const or of this.kinds.values()) null === or || void 0 === or || or.pool.setOrigin(Wr[0], Wr[1], Wr[2]);
        return !0
      }
      commit() {
        for (const rr of this.kinds.values()) null === rr || void 0 === rr || rr.commit()
      }
      dispose() {
        for (const rr of this.kinds.values()) null === rr || void 0 === rr || rr.dispose();
        this.kinds.clear()
      }
    }
  },
  64088: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Sr
    });
    const mr = "Pipe",
      xr = "Extractor Pipe",
      Vr = (new Set([mr, xr]), new Set([mr, xr, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Zr = or(64074);
    class dr {
      constructor(rr) {
        this.api = rr, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Zr.e(rr, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(rr) {
        if (rr.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${rr.id} with < 2 waypoints`);
        const Wr = this.kinds.kindOf(rr.itemName);
        if (!Wr) return void(this.unshown.has(rr.itemName) || (this.unshown.add(rr.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${rr.itemName}"`)));
        this.remove(rr.id);
        const or = function(rr) {
          return (rr.waypoints.length - 1) / 2 * 1e3
        }(rr);
        if (Date.now() - rr.startTimeMs > or + 2e3) return;
        const mr = Wr.take();
        this.items.set(rr.id, {
          kind: Wr,
          slot: mr,
          waypoints: rr.waypoints,
          startTimeMs: rr.startTimeMs,
          durationMs: or
        })
      }
      onEnd(rr) {
        this.remove(rr.id)
      }
      hK() {
        if (0 === this.items.size) return void this.kinds.commit();
        const rr = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Wr, or] of this.items) rr - or.startTimeMs > or.durationMs + 2e3 ? this.remove(Wr) : this.write(or, rr);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(rr) {
        const Wr = this.items.get(rr);
        Wr && (Wr.kind.release(Wr.slot), this.items.delete(rr))
      }
      write(rr, Wr) {
        const or = rr.waypoints.length - 1;
        let mr = (Wr - rr.startTimeMs) / rr.durationMs;
        mr < 0 ? mr = 0 : mr > 1 && (mr = 1);
        const xr = mr * or;
        let Vr = Math.floor(xr);
        Vr >= or && (Vr = or - 1);
        const Zr = xr - Vr,
          [dr, Rr, gr] = rr.waypoints[Vr],
          [Xr, nr, Sr] = rr.waypoints[Vr + 1];
        rr.kind.write(rr.slot, dr + (Xr - dr) * Zr + .5, Rr + (nr - Rr) * Zr + .5, gr + (Sr - gr) * Zr + .5)
      }
    }
    const Rr = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      gr = new Set(Rr);
    class Xr {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(rr) {
        this.api = rr, this.pipeVisualizer = new dr(rr)
      }
      onClose() {
        var rr;
        null === (rr = this.pipeVisualizer) || void 0 === rr || rr.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(rr, Wr) {
        const {
          pipeVisualizer: or
        } = this;
        if (or)
          if ("pipeItemSpawnBatch" === rr)
            for (const mr of Wr.items) or.onSpawn(mr);
          else if ("pipeItemEndBatch" === rr)
          for (const mr of Wr.items) or.onEnd(mr)
      }
      hK() {
        var rr;
        null === (rr = this.pipeVisualizer) || void 0 === rr || rr.hK()
      }
      onPlayerAttemptAltAction(rr, Wr, or, mr, xr, Zr) {
        var dr;
        if (!gr.has(this.api.getMetaInfo(xr).rootName)) return;
        const Rr = null === (dr = this.api.iH(rr)) || void 0 === dr ? void 0 : dr.name;
        return void 0 !== Rr && Vr.has(Rr) ? "preventAction" : void 0
      }
    }
    var nr = or(64095);
    const Sr = function(rr, Wr, or) {
      if ("smp2" === or) return (0, nr.makeSmp2ClientGame)();
      if ("survivalFactory" !== or && "survivalFactoryPersistent" !== or) {
        return {}
      }
      const mr = new Xr;
      return {
        onCreate: rr => {
          mr.onCreate(rr)
        },
        onClose: () => {
          mr.onClose()
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          mr.onReceivedMessageFromServer(rr, Wr)
        },
        yn: () => {
          mr.hK()
        },
        altVetoBlocks: Rr,
        onPlayerAttemptAltAction: (rr, Wr, or, xr, Vr, Zr) => mr.onPlayerAttemptAltAction(rr, Wr, or, xr, Vr, Zr)
      }
    }
  },
  64100: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      f: () => Zr,
      i: () => dr
    });
    var mr = or(64103),
      xr = or(25);
    const Vr = "smp2OnboardingView",
      Zr = 5e3;
    class dr {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(rr) {
        let [Wr, or, xr] = rr;
        const Vr = mr.d[Wr];
        if (void 0 === Vr) return;
        const {
          title: Zr,
          steps: dr
        } = mr.b[Vr];
        this.Un({
          ...this.view,
          path: or < dr.length ? {
            title: Zr,
            steps: dr,
            step: or,
            progress: xr
          } : null
        })
      }
      receiveReward(rr) {
        let [Wr, or] = rr;
        const xr = mr.e[Wr];
        if (void 0 !== xr && !this.seenRewardIds.has(or)) {
          var Vr;
          if (this.seenRewardIds.add(or), this.queued.push({
              ...xr,
              id: or
            }), null === this.view.reward) this.Un({
            ...this.view,
            reward: null !== (Vr = this.queued.shift()) && void 0 !== Vr ? Vr : null
          });
          this.runTimers()
        }
      }
      setShowing(rr) {
        this.showing = rr, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var rr;
          this.rewardTimer = null, this.Un({
            ...this.view,
            reward: null !== (rr = this.queued.shift()) && void 0 !== rr ? rr : null
          }), this.runTimers()
        }), Zr)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Un(rr) {
        this.view = rr, xr.l.Un(Vr, rr)
      }
    }
  },
  64095: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      makeSmp2ClientGame: () => nr
    });
    var mr = or(68);
    const xr = "smp2FirstSpawn",
      Vr = "smp2Path",
      Zr = "smp2Reward";
    var dr = or(1992),
      Rr = or(4485),
      gr = or(3976),
      Xr = or(64100);

    function nr() {
      let rr = !1,
        Wr = !1,
        nr = "loading",
        Sr = !1;
      const Er = () => {
          !rr || Wr || Sr || "loading" === nr || (Wr = !0, (0, dr.g)({
            id: "smp2.first_spawn",
            value: nr
          }))
        },
        Br = new Xr.i;
      let Nr = null;
      return {
        onCreate: () => {
          or.e(195).then((() => or(66473))).then((rr => {
            let {
              Smp2OnboardingUi: Wr
            } = rr;
            Sr || (Nr = (0, gr.P)((0, mr.createElement)(Wr, {
              store: Br
            })), nr = "cards")
          })).catch((rr => {
            Sr || (nr = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Rr.d)(rr) ? " (chunk load failed)" : ""), rr))
          })).finally(Er)
        },
        onClose: () => {
          var rr;
          "loading" === nr && (nr = "no_cards"), Er(), Sr = !0, null === (rr = Nr) || void 0 === rr || rr(), Br.dispose()
        },
        onReceivedMessageFromServer: (Wr, or) => {
          Wr === xr ? (rr = !0, Er()) : Wr === Vr ? Br.receivePath(or) : Wr === Zr && Br.receiveReward(or)
        }
      }
    }
  },
  64103: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      d: () => mr,
      e: () => dr,
      h: () => Zr
    });
    const mr = ["starter_path", "portal_first"],
      xr = "Iron Pickaxe",
      Vr = {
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

    function Zr(rr) {
      return "logs" === rr.goal ? rr.amount : 1
    }
    const dr = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${xr} is waiting for you`,
      icon: xr
    }, {
      title: "Welcome back!",
      text: `Here's your ${xr}`,
      icon: xr
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    mr.flatMap((rr => [...Vr[rr].steps.map((Wr => `${rr}:${Wr.key}`)), `${rr}:done`]))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);