export const id = 16;
export const ids = [16];
export const modules = {
  66478: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      f: () => xD,
      g: () => dD
    });
    var kD = FD(66481),
      sD = FD(22);
    const UD = "smp2OnboardingView",
      xD = 5e3;
    class dD {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(DD) {
        let [JD, FD, sD] = DD;
        const UD = kD.d[JD];
        if (void 0 === UD) return;
        const {
          title: xD,
          steps: dD
        } = kD.c[UD];
        this.zj({
          ...this.view,
          path: FD < dD.length ? {
            title: xD,
            steps: dD,
            step: FD,
            progress: sD
          } : null
        })
      }
      receiveReward(DD) {
        let [JD, FD] = DD;
        const sD = kD.g[JD];
        if (void 0 !== sD && !this.seenRewardIds.has(FD)) {
          var UD;
          if (this.seenRewardIds.add(FD), this.queued.push({
              ...sD,
              id: FD
            }), null === this.view.reward) this.zj({
            ...this.view,
            reward: null !== (UD = this.queued.shift()) && void 0 !== UD ? UD : null
          });
          this.runTimers()
        }
      }
      setShowing(DD) {
        this.showing = DD, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var DD;
          this.rewardTimer = null, this.zj({
            ...this.view,
            reward: null !== (DD = this.queued.shift()) && void 0 !== DD ? DD : null
          }), this.runTimers()
        }), xD)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      zj(DD) {
        this.view = DD, sD.h.zj(UD, DD)
      }
    }
  },
  66470: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      makeSmp2ClientGame: () => jD
    });
    var kD = FD(66);
    const sD = "smp2FirstSpawn",
      UD = "smp2Path",
      xD = "smp2Reward";
    var dD = FD(2188),
      uD = FD(4693),
      pD = FD(4181),
      zD = FD(66478);

    function jD() {
      let DD = !1,
        JD = !1,
        jD = "loading",
        tD = !1;
      const eD = () => {
          !DD || JD || tD || "loading" === jD || (JD = !0, (0, dD.h)({
            id: "smp2.first_spawn",
            value: jD
          }))
        },
        yD = new zD.g;
      let hD = null;
      return {
        onCreate: () => {
          FD.e(211).then((() => FD(68860))).then((DD => {
            let {
              Smp2OnboardingUi: JD
            } = DD;
            tD || (hD = (0, pD.M)((0, kD.createElement)(JD, {
              store: yD
            })), jD = "cards")
          })).catch((DD => {
            tD || (jD = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, uD.d)(DD) ? " (chunk load failed)" : ""), DD))
          })).finally(eD)
        },
        onClose: () => {
          var DD;
          "loading" === jD && (jD = "no_cards"), eD(), tD = !0, null === (DD = hD) || void 0 === DD || DD(), yD.dispose()
        },
        onReceivedMessageFromServer: (JD, FD) => {
          JD === sD ? (DD = !0, eD()) : JD === UD ? yD.receivePath(FD) : JD === xD && yD.receiveReward(FD)
        }
      }
    }
  },
  66481: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      d: () => kD,
      g: () => dD,
      h: () => xD
    });
    const kD = ["starter_path", "portal_first"],
      sD = "Iron Pickaxe",
      UD = {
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

    function xD(DD) {
      return "logs" === DD.goal ? DD.amount : 1
    }
    const dD = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${sD} is waiting for you`,
      icon: sD
    }, {
      title: "Welcome back!",
      text: `Here's your ${sD}`,
      icon: sD
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    kD.flatMap((DD => [...UD[DD].steps.map((JD => `${DD}:${JD.key}`)), `${DD}:done`]))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);