export const id = 16;
export const ids = [16];
export const modules = {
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