export const id = 15;
export const ids = [15, 16];
export const modules = {
  65744: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(45537);
    const HY = [0, 0, 0];
    class vY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HY;
        this.pool = YY, this.origin = QY, this.count = 0, this.free = []
      }
      take() {
        var YY;
        const QY = null !== (YY = this.free.pop()) && void 0 !== YY ? YY : this.count++;
        return QY >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, QY + 1)), this.hide(QY), QY
      }
      release(YY) {
        this.hide(YY), this.free.push(YY)
      }
      write(YY, QY, bY, HY) {
        const {
          records: vY
        } = this.pool, {
          origin: qY
        } = this, BY = YY * lY.b;
        vY[BY] = QY - qY[0], vY[BY + 1] = bY - qY[1], vY[BY + 2] = HY - qY[2], vY[BY + lY.f] = 0, this.pool.markDirty(YY)
      }
      hide(YY) {
        this.pool.records[YY * lY.b + lY.f] = 1, this.pool.markDirty(YY)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class qY {
      constructor(YY, QY, bY) {
        this.api = YY, this.model = QY, this.initialCapacity = bY, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(YY) {
        let QY = this.kinds.get(YY);
        if (void 0 === QY) {
          const bY = this.api.createInstancePool({
            ...this.model,
            item: YY
          }, this.initialCapacity);
          null === bY || void 0 === bY || bY.setOrigin(this.origin[0], this.origin[1], this.origin[2]), QY = bY && new vY(bY, this.origin), this.kinds.set(YY, QY)
        }
        return QY
      }
      follow(YY) {
        const {
          origin: QY
        } = this;
        if (Math.abs(YY[0] - QY[0]) <= 512 && Math.abs(YY[1] - QY[1]) <= 512 && Math.abs(YY[2] - QY[2]) <= 512) return !1;
        QY[0] = Math.floor(YY[0]), QY[1] = Math.floor(YY[1]), QY[2] = Math.floor(YY[2]);
        for (const bY of this.kinds.values()) null === bY || void 0 === bY || bY.pool.setOrigin(QY[0], QY[1], QY[2]);
        return !0
      }
      commit() {
        for (const YY of this.kinds.values()) null === YY || void 0 === YY || YY.commit()
      }
      dispose() {
        for (const YY of this.kinds.values()) null === YY || void 0 === YY || YY.dispose();
        this.kinds.clear()
      }
    }
  },
  65770: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => fY
    });
    const lY = "Pipe",
      HY = "Extractor Pipe",
      vY = (new Set([lY, HY]), new Set([lY, HY, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var qY = bY(65744);
    class BY {
      constructor(YY) {
        this.api = YY, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new qY.c(YY, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(YY) {
        if (YY.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${YY.id} with < 2 waypoints`);
        const QY = this.kinds.kindOf(YY.itemName);
        if (!QY) return void(this.unshown.has(YY.itemName) || (this.unshown.add(YY.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${YY.itemName}"`)));
        this.remove(YY.id);
        const bY = function(YY) {
          return (YY.waypoints.length - 1) / 2 * 1e3
        }(YY);
        if (Date.now() - YY.startTimeMs > bY + 2e3) return;
        const lY = QY.take();
        this.items.set(YY.id, {
          kind: QY,
          slot: lY,
          waypoints: YY.waypoints,
          startTimeMs: YY.startTimeMs,
          durationMs: bY
        })
      }
      onEnd(YY) {
        this.remove(YY.id)
      }
      eD() {
        if (0 === this.items.size) return void this.kinds.commit();
        const YY = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [QY, bY] of this.items) YY - bY.startTimeMs > bY.durationMs + 2e3 ? this.remove(QY) : this.write(bY, YY);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(YY) {
        const QY = this.items.get(YY);
        QY && (QY.kind.release(QY.slot), this.items.delete(YY))
      }
      write(YY, QY) {
        const bY = YY.waypoints.length - 1;
        let lY = (QY - YY.startTimeMs) / YY.durationMs;
        lY < 0 ? lY = 0 : lY > 1 && (lY = 1);
        const HY = lY * bY;
        let vY = Math.floor(HY);
        vY >= bY && (vY = bY - 1);
        const qY = HY - vY,
          [BY, VY, yY] = YY.waypoints[vY],
          [pY, ZY, fY] = YY.waypoints[vY + 1];
        YY.kind.write(YY.slot, BY + (pY - BY) * qY + .5, VY + (ZY - VY) * qY + .5, yY + (fY - yY) * qY + .5)
      }
    }
    const VY = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      yY = new Set(VY);
    class pY {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(YY) {
        this.api = YY, this.pipeVisualizer = new BY(YY)
      }
      onClose() {
        var YY;
        null === (YY = this.pipeVisualizer) || void 0 === YY || YY.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(YY, QY) {
        const {
          pipeVisualizer: bY
        } = this;
        if (bY)
          if ("pipeItemSpawnBatch" === YY)
            for (const lY of QY.items) bY.onSpawn(lY);
          else if ("pipeItemEndBatch" === YY)
          for (const lY of QY.items) bY.onEnd(lY)
      }
      eD() {
        var YY;
        null === (YY = this.pipeVisualizer) || void 0 === YY || YY.eD()
      }
      onPlayerAttemptAltAction(YY, QY, bY, lY, HY, qY) {
        var BY;
        if (!yY.has(this.api.getMetaInfo(HY).rootName)) return;
        const VY = null === (BY = this.api.wR(YY)) || void 0 === BY ? void 0 : BY.name;
        return void 0 !== VY && vY.has(VY) ? "preventAction" : void 0
      }
    }
    var ZY = bY(65777);
    const fY = function(YY, QY, bY) {
      if ("smp2" === bY) return (0, ZY.makeSmp2ClientGame)();
      if ("survivalFactory" !== bY && "survivalFactoryPersistent" !== bY) {
        return {}
      }
      const lY = new pY;
      return {
        onCreate: YY => {
          lY.onCreate(YY)
        },
        onClose: () => {
          lY.onClose()
        },
        onReceivedMessageFromServer: (YY, QY) => {
          lY.onReceivedMessageFromServer(YY, QY)
        },
        AZ: () => {
          lY.eD()
        },
        altVetoBlocks: VY,
        onPlayerAttemptAltAction: (YY, QY, bY, HY, vY, qY) => lY.onPlayerAttemptAltAction(YY, QY, bY, HY, vY, qY)
      }
    }
  },
  65786: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      f: () => qY,
      h: () => BY
    });
    var lY = bY(65790),
      HY = bY(18);
    const vY = "smp2OnboardingView",
      qY = 5e3;
    class BY {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(YY) {
        let [QY, bY, HY] = YY;
        const vY = lY.g[QY];
        if (void 0 === vY) return;
        const {
          title: qY,
          steps: BY
        } = lY.e[vY];
        this.Rp({
          ...this.view,
          path: bY < BY.length ? {
            title: qY,
            steps: BY,
            step: bY,
            progress: HY
          } : null
        })
      }
      receiveReward(YY) {
        let [QY, bY] = YY;
        const HY = lY.i[QY];
        if (void 0 !== HY && !this.seenRewardIds.has(bY)) {
          var vY;
          if (this.seenRewardIds.add(bY), this.queued.push({
              ...HY,
              id: bY
            }), null === this.view.reward) this.Rp({
            ...this.view,
            reward: null !== (vY = this.queued.shift()) && void 0 !== vY ? vY : null
          });
          this.runTimers()
        }
      }
      setShowing(YY) {
        this.showing = YY, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var YY;
          this.rewardTimer = null, this.Rp({
            ...this.view,
            reward: null !== (YY = this.queued.shift()) && void 0 !== YY ? YY : null
          }), this.runTimers()
        }), qY)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Rp(YY) {
        this.view = YY, HY.n.Rp(vY, YY)
      }
    }
  },
  65777: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      makeSmp2ClientGame: () => ZY
    });
    var lY = bY(64);
    const HY = "smp2FirstSpawn",
      vY = "smp2Path",
      qY = "smp2Reward";
    var BY = bY(2185),
      VY = bY(4723),
      yY = bY(4196),
      pY = bY(65786);

    function ZY() {
      let YY = !1,
        QY = !1,
        ZY = "loading",
        fY = !1;
      const CY = () => {
          !YY || QY || fY || "loading" === ZY || (QY = !0, (0, BY.g)({
            id: "smp2.first_spawn",
            value: ZY
          }))
        },
        oY = new pY.h;
      let FY = null;
      return {
        onCreate: () => {
          bY.e(204).then((() => bY(68263))).then((YY => {
            let {
              Smp2OnboardingUi: QY
            } = YY;
            fY || (FY = (0, yY.X)((0, lY.createElement)(QY, {
              store: oY
            })), ZY = "cards")
          })).catch((YY => {
            fY || (ZY = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, VY.g)(YY) ? " (chunk load failed)" : ""), YY))
          })).finally(CY)
        },
        onClose: () => {
          var YY;
          "loading" === ZY && (ZY = "no_cards"), CY(), fY = !0, null === (YY = FY) || void 0 === YY || YY(), oY.dispose()
        },
        onReceivedMessageFromServer: (QY, bY) => {
          QY === HY ? (YY = !0, CY()) : QY === vY ? oY.receivePath(bY) : QY === qY && oY.receiveReward(bY)
        }
      }
    }
  },
  65790: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      g: () => lY,
      i: () => BY,
      j: () => qY
    });
    const lY = ["starter_path", "portal_first"],
      HY = "Iron Pickaxe",
      vY = {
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

    function qY(YY) {
      return "logs" === YY.goal ? YY.amount : 1
    }
    const BY = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${HY} is waiting for you`,
      icon: HY
    }, {
      title: "Welcome back!",
      text: `Here's your ${HY}`,
      icon: HY
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    lY.flatMap((YY => [...vY[YY].steps.map((QY => `${YY}:${QY.key}`)), `${YY}:done`]))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);