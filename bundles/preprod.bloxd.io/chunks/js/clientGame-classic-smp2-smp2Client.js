export const id = 14;
export const ids = [14];
export const modules = {
  41773: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF,
      m: () => tF
    });
    var HF = pF(41778),
      oF = pF(23);
    const vF = "smp2OnboardingView",
      WF = 5e3;
    class tF {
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
        let [jF, pF, oF] = FF;
        const vF = HF.g[jF];
        if (void 0 === vF) return;
        const {
          title: WF,
          steps: tF
        } = HF.c[vF];
        this.Hq({
          ...this.view,
          path: pF < tF.length ? {
            title: WF,
            steps: tF,
            step: pF,
            progress: oF
          } : null
        })
      }
      receiveReward(FF) {
        let [jF, pF] = FF;
        const oF = HF.j[jF];
        if (void 0 !== oF && !this.seenRewardIds.has(pF)) {
          var vF;
          if (this.seenRewardIds.add(pF), this.queued.push({
              ...oF,
              id: pF
            }), null === this.view.reward) this.Hq({
            ...this.view,
            reward: null !== (vF = this.queued.shift()) && void 0 !== vF ? vF : null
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
          this.rewardTimer = null, this.Hq({
            ...this.view,
            reward: null !== (FF = this.queued.shift()) && void 0 !== FF ? FF : null
          }), this.runTimers()
        }), WF)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Hq(FF) {
        this.view = FF, oF.l.Hq(vF, FF)
      }
    }
  },
  41769: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      makeSmp2ClientGame: () => qF
    });
    var HF = pF(51);
    const oF = "smp2FirstSpawn",
      vF = "smp2Path",
      WF = "smp2Reward";
    var tF = pF(1910),
      KF = pF(3873),
      zF = pF(3581),
      CF = pF(41773);

    function qF() {
      let FF = !1,
        jF = !1,
        qF = "loading",
        gF = !1;
      const iF = () => {
          !FF || jF || gF || "loading" === qF || (jF = !0, (0, tF.h)({
            id: "smp2.first_spawn",
            value: qF
          }))
        },
        lF = new CF.m;
      let sF = null;
      return {
        onCreate: () => {
          pF.e(183).then((() => pF(55153))).then((FF => {
            let {
              Smp2OnboardingUi: jF
            } = FF;
            gF || (sF = (0, zF.P)((0, HF.createElement)(jF, {
              store: lF
            })), qF = "cards")
          })).catch((FF => {
            gF || (qF = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, KF.e)(FF) ? " (chunk load failed)" : ""), FF))
          })).finally(iF)
        },
        onClose: () => {
          var FF;
          "loading" === qF && (qF = "no_cards"), iF(), gF = !0, null === (FF = sF) || void 0 === FF || FF(), lF.dispose()
        },
        onReceivedMessageFromServer: (jF, pF) => {
          jF === oF ? (FF = !0, iF()) : jF === vF ? lF.receivePath(pF) : jF === WF && lF.receiveReward(pF)
        }
      }
    }
  },
  41778: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      g: () => HF,
      j: () => tF,
      n: () => WF
    });
    const HF = ["starter_path", "portal_first"],
      oF = "Iron Pickaxe",
      vF = {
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

    function WF(FF) {
      return "logs" === FF.goal ? FF.amount : 1
    }
    const tF = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${oF} is waiting for you`,
      icon: oF
    }, {
      title: "Welcome back!",
      text: `Here's your ${oF}`,
      icon: oF
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    HF.flatMap((FF => [...vF[FF].steps.map((jF => `${FF}:${jF.key}`)), `${FF}:done`]))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);