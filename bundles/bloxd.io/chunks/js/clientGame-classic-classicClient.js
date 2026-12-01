export const id = 13;
export const ids = [13, 14];
export const modules = {
  40780: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(40787);
    const sr = [0, 0, 0];
    class Kr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr;
        this.pool = rr, this.origin = Lr, this.count = 0, this.free = []
      }
      take() {
        var rr;
        const Lr = null !== (rr = this.free.pop()) && void 0 !== rr ? rr : this.count++;
        return Lr >= this.pool.Ky && this.pool.grow(Math.max(2 * this.pool.Ky, Lr + 1)), this.hide(Lr), Lr
      }
      release(rr) {
        this.hide(rr), this.free.push(rr)
      }
      write(rr, Lr, tr, sr) {
        const {
          records: Kr
        } = this.pool, {
          origin: Cr
        } = this, br = rr * pr.d;
        Kr[br] = Lr - Cr[0], Kr[br + 1] = tr - Cr[1], Kr[br + 2] = sr - Cr[2], Kr[br + pr.f] = 0, this.pool.markDirty(rr)
      }
      hide(rr) {
        this.pool.records[rr * pr.d + pr.f] = 1, this.pool.markDirty(rr)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Cr {
      constructor(rr, Lr, tr) {
        this.api = rr, this.model = Lr, this.initialCapacity = tr, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(rr) {
        let Lr = this.kinds.get(rr);
        if (void 0 === Lr) {
          const tr = this.api.createInstancePool({
            ...this.model,
            item: rr
          }, this.initialCapacity);
          null === tr || void 0 === tr || tr.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Lr = tr && new Kr(tr, this.origin), this.kinds.set(rr, Lr)
        }
        return Lr
      }
      follow(rr) {
        const {
          origin: Lr
        } = this;
        if (Math.abs(rr[0] - Lr[0]) <= 512 && Math.abs(rr[1] - Lr[1]) <= 512 && Math.abs(rr[2] - Lr[2]) <= 512) return !1;
        Lr[0] = Math.floor(rr[0]), Lr[1] = Math.floor(rr[1]), Lr[2] = Math.floor(rr[2]);
        for (const tr of this.kinds.values()) null === tr || void 0 === tr || tr.pool.setOrigin(Lr[0], Lr[1], Lr[2]);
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
  41757: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => yr
    });
    const pr = "Pipe",
      sr = "Extractor Pipe",
      Kr = (new Set([pr, sr]), new Set([pr, sr, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Cr = tr(40780);
    class br {
      constructor(rr) {
        this.api = rr, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Cr.d(rr, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(rr) {
        if (rr.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${rr.id} with < 2 waypoints`);
        const Lr = this.kinds.kindOf(rr.itemName);
        if (!Lr) return void(this.unshown.has(rr.itemName) || (this.unshown.add(rr.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${rr.itemName}"`)));
        this.remove(rr.id);
        const tr = function(rr) {
          return (rr.waypoints.length - 1) / 2 * 1e3
        }(rr);
        if (Date.now() - rr.startTimeMs > tr + 2e3) return;
        const pr = Lr.take();
        this.items.set(rr.id, {
          kind: Lr,
          slot: pr,
          waypoints: rr.waypoints,
          startTimeMs: rr.startTimeMs,
          durationMs: tr
        })
      }
      onEnd(rr) {
        this.remove(rr.id)
      }
      sH() {
        if (0 === this.items.size) return void this.kinds.commit();
        const rr = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Lr, tr] of this.items) rr - tr.startTimeMs > tr.durationMs + 2e3 ? this.remove(Lr) : this.write(tr, rr);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(rr) {
        const Lr = this.items.get(rr);
        Lr && (Lr.kind.release(Lr.slot), this.items.delete(rr))
      }
      write(rr, Lr) {
        const tr = rr.waypoints.length - 1;
        let pr = (Lr - rr.startTimeMs) / rr.durationMs;
        pr < 0 ? pr = 0 : pr > 1 && (pr = 1);
        const sr = pr * tr;
        let Kr = Math.floor(sr);
        Kr >= tr && (Kr = tr - 1);
        const Cr = sr - Kr,
          [br, kr, Sr] = rr.waypoints[Kr],
          [Rr, Nr, yr] = rr.waypoints[Kr + 1];
        rr.kind.write(rr.slot, br + (Rr - br) * Cr + .5, kr + (Nr - kr) * Cr + .5, Sr + (yr - Sr) * Cr + .5)
      }
    }
    const kr = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Sr = new Set(kr);
    class Rr {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(rr) {
        this.api = rr, this.pipeVisualizer = new br(rr)
      }
      onClose() {
        var rr;
        null === (rr = this.pipeVisualizer) || void 0 === rr || rr.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(rr, Lr) {
        const {
          pipeVisualizer: tr
        } = this;
        if (tr)
          if ("pipeItemSpawnBatch" === rr)
            for (const pr of Lr.items) tr.onSpawn(pr);
          else if ("pipeItemEndBatch" === rr)
          for (const pr of Lr.items) tr.onEnd(pr)
      }
      sH() {
        var rr;
        null === (rr = this.pipeVisualizer) || void 0 === rr || rr.sH()
      }
      onPlayerAttemptAltAction(rr, Lr, tr, pr, sr, Cr) {
        var br;
        if (!Sr.has(this.api.getMetaInfo(sr).rootName)) return;
        const kr = null === (br = this.api.csr(rr)) || void 0 === br ? void 0 : br.name;
        return void 0 !== kr && Kr.has(kr) ? "preventAction" : void 0
      }
    }
    var Nr = tr(41759);
    const yr = function(rr, Lr, tr) {
      if ("smp2" === tr) return (0, Nr.makeSmp2ClientGame)();
      if ("survivalFactory" !== tr && "survivalFactoryPersistent" !== tr) {
        return {}
      }
      const pr = new Rr;
      return {
        onCreate: rr => {
          pr.onCreate(rr)
        },
        onClose: () => {
          pr.onClose()
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          pr.onReceivedMessageFromServer(rr, Lr)
        },
        ON: () => {
          pr.sH()
        },
        altVetoBlocks: kr,
        onPlayerAttemptAltAction: (rr, Lr, tr, sr, Kr, Cr) => pr.onPlayerAttemptAltAction(rr, Lr, tr, sr, Kr, Cr)
      }
    }
  },
  41765: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      e: () => Cr,
      g: () => br
    });
    var pr = tr(41774),
      sr = tr(33);
    const Kr = "smp2OnboardingView",
      Cr = 5e3;
    class br {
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
        let [Lr, tr, sr] = rr;
        const Kr = pr.g[Lr];
        if (void 0 === Kr) return;
        const {
          title: Cr,
          steps: br
        } = pr.e[Kr];
        this.qN({
          ...this.view,
          path: tr < br.length ? {
            title: Cr,
            steps: br,
            step: tr,
            progress: sr
          } : null
        })
      }
      receiveReward(rr) {
        let [Lr, tr] = rr;
        const sr = pr.k[Lr];
        if (void 0 !== sr && !this.seenRewardIds.has(tr)) {
          var Kr;
          if (this.seenRewardIds.add(tr), this.queued.push({
              ...sr,
              id: tr
            }), null === this.view.reward) this.qN({
            ...this.view,
            reward: null !== (Kr = this.queued.shift()) && void 0 !== Kr ? Kr : null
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
          this.rewardTimer = null, this.qN({
            ...this.view,
            reward: null !== (rr = this.queued.shift()) && void 0 !== rr ? rr : null
          }), this.runTimers()
        }), Cr)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      qN(rr) {
        this.view = rr, sr.l.qN(Kr, rr)
      }
    }
  },
  41759: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      makeSmp2ClientGame: () => Nr
    });
    var pr = tr(72);
    const sr = "smp2FirstSpawn",
      Kr = "smp2Path",
      Cr = "smp2Reward";
    var br = tr(1905),
      kr = tr(3966),
      Sr = tr(3672),
      Rr = tr(41765);

    function Nr() {
      let rr = !1,
        Lr = !1,
        Nr = "loading",
        yr = !1;
      const qr = () => {
          !rr || Lr || yr || "loading" === Nr || (Lr = !0, (0, br.e)({
            id: "smp2.first_spawn",
            value: Nr
          }))
        },
        Br = new Rr.g;
      let ar = null;
      return {
        onCreate: () => {
          tr.e(183).then((() => tr(55024))).then((rr => {
            let {
              Smp2OnboardingUi: Lr
            } = rr;
            yr || (ar = (0, Sr.P)((0, pr.createElement)(Lr, {
              store: Br
            })), Nr = "cards")
          })).catch((rr => {
            yr || (Nr = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, kr.f)(rr) ? " (chunk load failed)" : ""), rr))
          })).finally(qr)
        },
        onClose: () => {
          var rr;
          "loading" === Nr && (Nr = "no_cards"), qr(), yr = !0, null === (rr = ar) || void 0 === rr || rr(), Br.dispose()
        },
        onReceivedMessageFromServer: (Lr, tr) => {
          Lr === sr ? (rr = !0, qr()) : Lr === Kr ? Br.receivePath(tr) : Lr === Cr && Br.receiveReward(tr)
        }
      }
    }
  },
  41774: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      g: () => pr,
      k: () => br,
      m: () => Cr
    });
    const pr = ["starter_path", "portal_first"],
      sr = "Iron Pickaxe",
      Kr = {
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

    function Cr(rr) {
      return "logs" === rr.goal ? rr.amount : 1
    }
    const br = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${sr} is waiting for you`,
      icon: sr
    }, {
      title: "Welcome back!",
      text: `Here's your ${sr}`,
      icon: sr
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    pr.flatMap((rr => [...Kr[rr].steps.map((Lr => `${rr}:${Lr.key}`)), `${rr}:done`]))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);