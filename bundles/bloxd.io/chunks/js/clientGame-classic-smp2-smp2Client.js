export const id = 15;
export const ids = [15];
export const modules = {
  42397: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      d: () => uF,
      g: () => iF
    });
    var KF = IF(42405),
      sF = IF(34);
    const AF = "smp2OnboardingView",
      uF = 5e3;
    class iF {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(FF) {
        let [cF, IF, sF] = FF;
        const AF = KF.d[cF];
        if (void 0 === AF) return;
        const {
          title: uF,
          steps: iF
        } = KF.b[AF];
        this.YG({
          ...this.view,
          path: IF < iF.length ? {
            title: uF,
            steps: iF,
            step: IF,
            progress: sF
          } : null
        })
      }
      receiveReward(FF) {
        let [cF, IF] = FF;
        const sF = KF.e[cF];
        if (void 0 !== sF && !this.seenRewardIds.has(IF)) {
          var AF;
          if (this.seenRewardIds.add(IF), this.queued.push({
              ...sF,
              id: IF
            }), null === this.view.reward) this.YG({
            ...this.view,
            reward: null !== (AF = this.queued.shift()) && void 0 !== AF ? AF : null
          });
          this.runTimers()
        }
      }
      setShowing(FF) {
        this.showing = FF, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var FF;
          this.rewardTimer = null, this.YG({
            ...this.view,
            reward: null !== (FF = this.queued.shift()) && void 0 !== FF ? FF : null
          }), this.runTimers()
        }), uF)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      YG(FF) {
        this.view = FF, sF.k.YG(AF, FF)
      }
    }
  },
  42395: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      makeSmp2ClientGame: () => GF
    });
    var KF = IF(83);
    const sF = "smp2FirstSpawn",
      AF = "smp2Path",
      uF = "smp2Reward";
    var iF = IF(1942),
      bF = IF(4094),
      oF = IF(3793),
      rF = IF(42397);

    function GF() {
      let FF = !1,
        cF = !1,
        GF = "loading",
        kF = !1;
      const QF = () => {
          !FF || cF || kF || "loading" === GF || (cF = !0, (0, iF.c)({
            id: "smp2.first_spawn",
            value: GF
          }))
        },
        YF = new rF.g;
      let zF = null;
      return {
        onCreate: () => {
          IF.e(182).then((() => IF(56573))).then((FF => {
            let {
              Smp2OnboardingUi: cF
            } = FF;
            kF || (zF = (0, oF.Y)((0, KF.createElement)(cF, {
              store: YF
            })), GF = "cards")
          })).catch((FF => {
            kF || (GF = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, bF.h)(FF) ? " (chunk load failed)" : ""), FF))
          })).finally(QF)
        },
        onClose: () => {
          var FF;
          "loading" === GF && (GF = "no_cards"), QF(), kF = !0, null === (FF = zF) || void 0 === FF || FF(), YF.dispose()
        },
        onReceivedMessageFromServer: (cF, IF) => {
          cF === sF ? (FF = !0, QF()) : cF === AF ? YF.receivePath(IF) : cF === uF && YF.receiveReward(IF)
        }
      }
    }
  },
  42405: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      d: () => KF,
      e: () => iF,
      h: () => uF
    });
    const KF = ["starter_path", "portal_first"],
      sF = "Iron Pickaxe",
      AF = {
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

    function uF(FF) {
      return "logs" === FF.goal ? FF.amount : 1
    }
    const iF = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${sF} is waiting for you`,
      icon: sF
    }, {
      title: "Welcome back!",
      text: `Here's your ${sF}`,
      icon: sF
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    KF.flatMap((FF => [...AF[FF].steps.map((cF => `${FF}:${cF.key}`)), `${FF}:done`]))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);