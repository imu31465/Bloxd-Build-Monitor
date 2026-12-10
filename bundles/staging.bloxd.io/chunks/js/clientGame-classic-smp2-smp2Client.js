export const id = 15;
export const ids = [15];
export const modules = {
  43728: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      h: () => uN,
      k: () => KN
    });
    var tN = eN(43734),
      ON = eN(27);
    const VN = "smp2OnboardingView",
      uN = 5e3;
    class KN {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(NN) {
        let [nN, eN, ON] = NN;
        const VN = tN.f[nN];
        if (void 0 === VN) return;
        const {
          title: uN,
          steps: KN
        } = tN.d[VN];
        this.dr({
          ...this.view,
          path: eN < KN.length ? {
            title: uN,
            steps: KN,
            step: eN,
            progress: ON
          } : null
        })
      }
      receiveReward(NN) {
        let [nN, eN] = NN;
        const ON = tN.g[nN];
        if (void 0 !== ON && !this.seenRewardIds.has(eN)) {
          var VN;
          if (this.seenRewardIds.add(eN), this.queued.push({
              ...ON,
              id: eN
            }), null === this.view.reward) this.dr({
            ...this.view,
            reward: null !== (VN = this.queued.shift()) && void 0 !== VN ? VN : null
          });
          this.runTimers()
        }
      }
      setShowing(NN) {
        this.showing = NN, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var NN;
          this.rewardTimer = null, this.dr({
            ...this.view,
            reward: null !== (NN = this.queued.shift()) && void 0 !== NN ? NN : null
          }), this.runTimers()
        }), uN)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      dr(NN) {
        this.view = NN, ON.k.dr(VN, NN)
      }
    }
  },
  43723: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      makeSmp2ClientGame: () => rN
    });
    var tN = eN(77);
    const ON = "smp2FirstSpawn",
      VN = "smp2Path",
      uN = "smp2Reward";
    var KN = eN(2080),
      HN = eN(4543),
      FN = eN(4036),
      fN = eN(43728);

    function rN() {
      let NN = !1,
        nN = !1,
        rN = "loading",
        dN = !1;
      const LN = () => {
          !NN || nN || dN || "loading" === rN || (nN = !0, (0, KN.f)({
            id: "smp2.first_spawn",
            value: rN
          }))
        },
        BN = new fN.k;
      let jN = null;
      return {
        onCreate: () => {
          eN.e(187).then((() => eN(58001))).then((NN => {
            let {
              Smp2OnboardingUi: nN
            } = NN;
            dN || (jN = (0, FN.R)((0, tN.createElement)(nN, {
              store: BN
            })), rN = "cards")
          })).catch((NN => {
            dN || (rN = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, HN.f)(NN) ? " (chunk load failed)" : ""), NN))
          })).finally(LN)
        },
        onClose: () => {
          var NN;
          "loading" === rN && (rN = "no_cards"), LN(), dN = !0, null === (NN = jN) || void 0 === NN || NN(), BN.dispose()
        },
        onReceivedMessageFromServer: (nN, eN) => {
          nN === ON ? (NN = !0, LN()) : nN === VN ? BN.receivePath(eN) : nN === uN && BN.receiveReward(eN)
        }
      }
    }
  },
  43734: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      f: () => tN,
      g: () => KN,
      h: () => uN
    });
    const tN = ["starter_path", "portal_first"],
      ON = "Iron Pickaxe",
      VN = {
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

    function uN(NN) {
      return "logs" === NN.goal ? NN.amount : 1
    }
    const KN = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${ON} is waiting for you`,
      icon: ON
    }, {
      title: "Welcome back!",
      text: `Here's your ${ON}`,
      icon: ON
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    tN.flatMap((NN => [...VN[NN].steps.map((nN => `${NN}:${nN.key}`)), `${NN}:done`]))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);