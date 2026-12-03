export const id = 15;
export const ids = [15];
export const modules = {
  42762: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      f: () => pU,
      g: () => nU
    });
    var tU = FU(42766),
      aU = FU(25);
    const gU = "smp2OnboardingView",
      pU = 5e3;
    class nU {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(UU) {
        let [uU, FU, aU] = UU;
        const gU = tU.f[uU];
        if (void 0 === gU) return;
        const {
          title: pU,
          steps: nU
        } = tU.c[gU];
        this.ao({
          ...this.view,
          path: FU < nU.length ? {
            title: pU,
            steps: nU,
            step: FU,
            progress: aU
          } : null
        })
      }
      receiveReward(UU) {
        let [uU, FU] = UU;
        const aU = tU.j[uU];
        if (void 0 !== aU && !this.seenRewardIds.has(FU)) {
          var gU;
          if (this.seenRewardIds.add(FU), this.queued.push({
              ...aU,
              id: FU
            }), null === this.view.reward) this.ao({
            ...this.view,
            reward: null !== (gU = this.queued.shift()) && void 0 !== gU ? gU : null
          });
          this.runTimers()
        }
      }
      setShowing(UU) {
        this.showing = UU, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var UU;
          this.rewardTimer = null, this.ao({
            ...this.view,
            reward: null !== (UU = this.queued.shift()) && void 0 !== UU ? UU : null
          }), this.runTimers()
        }), pU)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      ao(UU) {
        this.view = UU, aU.h.ao(gU, UU)
      }
    }
  },
  42755: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      makeSmp2ClientGame: () => oU
    });
    var tU = FU(55);
    const aU = "smp2FirstSpawn",
      gU = "smp2Path",
      pU = "smp2Reward";
    var nU = FU(2056),
      NU = FU(4228),
      dU = FU(3919),
      AU = FU(42762);

    function oU() {
      let UU = !1,
        uU = !1,
        oU = "loading",
        WU = !1;
      const KU = () => {
          !UU || uU || WU || "loading" === oU || (uU = !0, (0, nU.h)({
            id: "smp2.first_spawn",
            value: oU
          }))
        },
        xU = new AU.g;
      let LU = null;
      return {
        onCreate: () => {
          FU.e(182).then((() => FU(56819))).then((UU => {
            let {
              Smp2OnboardingUi: uU
            } = UU;
            WU || (LU = (0, dU.O)((0, tU.createElement)(uU, {
              store: xU
            })), oU = "cards")
          })).catch((UU => {
            WU || (oU = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, NU.f)(UU) ? " (chunk load failed)" : ""), UU))
          })).finally(KU)
        },
        onClose: () => {
          var UU;
          "loading" === oU && (oU = "no_cards"), KU(), WU = !0, null === (UU = LU) || void 0 === UU || UU(), xU.dispose()
        },
        onReceivedMessageFromServer: (uU, FU) => {
          uU === aU ? (UU = !0, KU()) : uU === gU ? xU.receivePath(FU) : uU === pU && xU.receiveReward(FU)
        }
      }
    }
  },
  42766: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      f: () => tU,
      j: () => nU,
      n: () => pU
    });
    const tU = ["starter_path", "portal_first"],
      aU = "Iron Pickaxe",
      gU = {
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

    function pU(UU) {
      return "logs" === UU.goal ? UU.amount : 1
    }
    const nU = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${aU} is waiting for you`,
      icon: aU
    }, {
      title: "Welcome back!",
      text: `Here's your ${aU}`,
      icon: aU
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    tU.flatMap((UU => [...gU[UU].steps.map((uU => `${UU}:${uU.key}`)), `${UU}:done`]))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);