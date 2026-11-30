export const id = 13;
export const ids = [13];
export const modules = {
  41423: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      e: () => AC,
      f: () => KC
    });
    var oC = lC(41432),
      aC = lC(29);
    const PC = "smp2OnboardingView",
      AC = 5e3;
    class KC {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(CC) {
        let [DC, lC, aC] = CC;
        const PC = oC.h[DC];
        if (void 0 === PC) return;
        const {
          title: AC,
          steps: KC
        } = oC.d[PC];
        this.zb({
          ...this.view,
          path: lC < KC.length ? {
            title: AC,
            steps: KC,
            step: lC,
            progress: aC
          } : null
        })
      }
      receiveReward(CC) {
        let [DC, lC] = CC;
        const aC = oC.l[DC];
        if (void 0 !== aC && !this.seenRewardIds.has(lC)) {
          var PC;
          if (this.seenRewardIds.add(lC), this.queued.push({
              ...aC,
              id: lC
            }), null === this.view.reward) this.zb({
            ...this.view,
            reward: null !== (PC = this.queued.shift()) && void 0 !== PC ? PC : null
          });
          this.runTimers()
        }
      }
      setShowing(CC) {
        this.showing = CC, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var CC;
          this.rewardTimer = null, this.zb({
            ...this.view,
            reward: null !== (CC = this.queued.shift()) && void 0 !== CC ? CC : null
          }), this.runTimers()
        }), AC)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      zb(CC) {
        this.view = CC, aC.h.zb(PC, CC)
      }
    }
  },
  41415: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      makeSmp2ClientGame: () => cC
    });
    var oC = lC(81);
    const aC = "smp2FirstSpawn",
      PC = "smp2Path",
      AC = "smp2Reward";
    var KC = lC(1917),
      LC = lC(3907),
      vC = lC(3597),
      bC = lC(41423);

    function cC() {
      let CC = !1,
        DC = !1,
        cC = "loading",
        hC = !1;
      const kC = () => {
          !CC || DC || hC || "loading" === cC || (DC = !0, (0, KC.f)({
            id: "smp2.first_spawn",
            value: cC
          }))
        },
        QC = new bC.f;
      let rC = null;
      return {
        onCreate: () => {
          lC.e(178).then((() => lC(54628))).then((CC => {
            let {
              Smp2OnboardingUi: DC
            } = CC;
            hC || (rC = (0, vC.I)((0, oC.createElement)(DC, {
              store: QC
            })), cC = "cards")
          })).catch((CC => {
            hC || (cC = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, LC.h)(CC) ? " (chunk load failed)" : ""), CC))
          })).finally(kC)
        },
        onClose: () => {
          var CC;
          "loading" === cC && (cC = "no_cards"), kC(), hC = !0, null === (CC = rC) || void 0 === CC || CC(), QC.dispose()
        },
        onReceivedMessageFromServer: (DC, lC) => {
          DC === aC ? (CC = !0, kC()) : DC === PC ? QC.receivePath(lC) : DC === AC && QC.receiveReward(lC)
        }
      }
    }
  },
  41432: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      h: () => oC,
      l: () => KC,
      p: () => AC
    });
    const oC = ["starter_path", "portal_first"],
      aC = "Iron Pickaxe",
      PC = {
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

    function AC(CC) {
      return "logs" === CC.goal ? CC.amount : 1
    }
    const KC = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${aC} is waiting for you`,
      icon: aC
    }, {
      title: "Welcome back!",
      text: `Here's your ${aC}`,
      icon: aC
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    oC.flatMap((CC => [...PC[CC].steps.map((DC => `${CC}:${DC.key}`)), `${CC}:done`]))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);