export const id = 13;
export const ids = [13];
export const modules = {
  40924: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      c: () => WJ,
      d: () => PJ
    });
    var eJ = cJ(40930),
      sJ = cJ(18);
    const nJ = "smp2OnboardingView",
      WJ = 5e3;
    class PJ {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(JJ) {
        let [ZJ, cJ, sJ] = JJ;
        const nJ = eJ.d[ZJ];
        if (void 0 === nJ) return;
        const {
          title: WJ,
          steps: PJ
        } = eJ.c[nJ];
        this.ph({
          ...this.view,
          path: cJ < PJ.length ? {
            title: WJ,
            steps: PJ,
            step: cJ,
            progress: sJ
          } : null
        })
      }
      receiveReward(JJ) {
        let [ZJ, cJ] = JJ;
        const sJ = eJ.g[ZJ];
        if (void 0 !== sJ && !this.seenRewardIds.has(cJ)) {
          var nJ;
          if (this.seenRewardIds.add(cJ), this.queued.push({
              ...sJ,
              id: cJ
            }), null === this.view.reward) this.ph({
            ...this.view,
            reward: null !== (nJ = this.queued.shift()) && void 0 !== nJ ? nJ : null
          });
          this.runTimers()
        }
      }
      setShowing(JJ) {
        this.showing = JJ, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var JJ;
          this.rewardTimer = null, this.ph({
            ...this.view,
            reward: null !== (JJ = this.queued.shift()) && void 0 !== JJ ? JJ : null
          }), this.runTimers()
        }), WJ)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      ph(JJ) {
        this.view = JJ, sJ.j.ph(nJ, JJ)
      }
    }
  },
  40922: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      makeSmp2ClientGame: () => hJ
    });
    var eJ = cJ(45);
    const sJ = "smp2FirstSpawn",
      nJ = "smp2Path",
      WJ = "smp2Reward";
    var PJ = cJ(1789),
      xJ = cJ(3800),
      FJ = cJ(3511),
      iJ = cJ(40924);

    function hJ() {
      let JJ = !1,
        ZJ = !1,
        hJ = "loading",
        SJ = !1;
      const RJ = () => {
          !JJ || ZJ || SJ || "loading" === hJ || (ZJ = !0, (0, PJ.f)({
            id: "smp2.first_spawn",
            value: hJ
          }))
        },
        CJ = new iJ.d;
      let tJ = null;
      return {
        onCreate: () => {
          cJ.e(182).then((() => cJ(54349))).then((JJ => {
            let {
              Smp2OnboardingUi: ZJ
            } = JJ;
            SJ || (tJ = (0, FJ.P)((0, eJ.createElement)(ZJ, {
              store: CJ
            })), hJ = "cards")
          })).catch((JJ => {
            SJ || (hJ = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, xJ.i)(JJ) ? " (chunk load failed)" : ""), JJ))
          })).finally(RJ)
        },
        onClose: () => {
          var JJ;
          "loading" === hJ && (hJ = "no_cards"), RJ(), SJ = !0, null === (JJ = tJ) || void 0 === JJ || JJ(), CJ.dispose()
        },
        onReceivedMessageFromServer: (ZJ, cJ) => {
          ZJ === sJ ? (JJ = !0, RJ()) : ZJ === nJ ? CJ.receivePath(cJ) : ZJ === WJ && CJ.receiveReward(cJ)
        }
      }
    }
  },
  40930: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      d: () => eJ,
      g: () => PJ,
      k: () => WJ
    });
    const eJ = ["starter_path", "portal_first"],
      sJ = "Iron Pickaxe",
      nJ = {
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

    function WJ(JJ) {
      return "logs" === JJ.goal ? JJ.amount : 1
    }
    const PJ = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${sJ} is waiting for you`,
      icon: sJ
    }, {
      title: "Welcome back!",
      text: `Here's your ${sJ}`,
      icon: sJ
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    eJ.flatMap((JJ => [...nJ[JJ].steps.map((ZJ => `${JJ}:${ZJ.key}`)), `${JJ}:done`]))
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);