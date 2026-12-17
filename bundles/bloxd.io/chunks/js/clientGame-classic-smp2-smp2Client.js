export const id = 16;
export const ids = [16];
export const modules = {
  66627: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      e: () => pU,
      h: () => KU
    });
    var nU = eU(66630),
      FU = eU(22);
    const OU = "smp2OnboardingView",
      pU = 5e3;
    class KU {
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
        let [jU, eU, FU] = UU;
        const OU = nU.g[jU];
        if (void 0 === OU) return;
        const {
          title: pU,
          steps: KU
        } = nU.e[OU];
        this.Au({
          ...this.view,
          path: eU < KU.length ? {
            title: pU,
            steps: KU,
            step: eU,
            progress: FU
          } : null
        })
      }
      receiveReward(UU) {
        let [jU, eU] = UU;
        const FU = nU.j[jU];
        if (void 0 !== FU && !this.seenRewardIds.has(eU)) {
          var OU;
          if (this.seenRewardIds.add(eU), this.queued.push({
              ...FU,
              id: eU
            }), null === this.view.reward) this.Au({
            ...this.view,
            reward: null !== (OU = this.queued.shift()) && void 0 !== OU ? OU : null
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
          this.rewardTimer = null, this.Au({
            ...this.view,
            reward: null !== (UU = this.queued.shift()) && void 0 !== UU ? UU : null
          }), this.runTimers()
        }), pU)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Au(UU) {
        this.view = UU, FU.m.Au(OU, UU)
      }
    }
  },
  66620: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      makeSmp2ClientGame: () => uU
    });
    var nU = eU(70);
    const FU = "smp2FirstSpawn",
      OU = "smp2Path",
      pU = "smp2Reward";
    var KU = eU(2323),
      TU = eU(4995),
      wU = eU(4375),
      qU = eU(66627);

    function uU() {
      let UU = !1,
        jU = !1,
        uU = "loading",
        AU = !1;
      const lU = () => {
          !UU || jU || AU || "loading" === uU || (jU = !0, (0, KU.e)({
            id: "smp2.first_spawn",
            value: uU
          }))
        },
        JU = new qU.h;
      let WU = null;
      return {
        onCreate: () => {
          eU.e(223).then((() => eU(69085))).then((UU => {
            let {
              Smp2OnboardingUi: jU
            } = UU;
            AU || (WU = (0, wU.K)((0, nU.createElement)(jU, {
              store: JU
            })), uU = "cards")
          })).catch((UU => {
            AU || (uU = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, TU.g)(UU) ? " (chunk load failed)" : ""), UU))
          })).finally(lU)
        },
        onClose: () => {
          var UU;
          "loading" === uU && (uU = "no_cards"), lU(), AU = !0, null === (UU = WU) || void 0 === UU || UU(), JU.dispose()
        },
        onReceivedMessageFromServer: (jU, eU) => {
          jU === FU ? (UU = !0, lU()) : jU === OU ? JU.receivePath(eU) : jU === pU && JU.receiveReward(eU)
        }
      }
    }
  },
  66630: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      g: () => nU,
      j: () => KU,
      m: () => pU
    });
    const nU = ["starter_path", "portal_first"],
      FU = "Iron Pickaxe",
      OU = {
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
    const KU = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${FU} is waiting for you`,
      icon: FU
    }, {
      title: "Welcome back!",
      text: `Here's your ${FU}`,
      icon: FU
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    nU.flatMap((UU => [...OU[UU].steps.map((jU => `${UU}:${jU.key}`)), `${UU}:done`]))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);