export const id = 16;
export const ids = [16];
export const modules = {
  66948: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      c: () => EI,
      g: () => gI
    });
    var pI = iI(66950),
      rI = iI(19);
    const mI = "smp2OnboardingView",
      EI = 5e3;
    class gI {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(II) {
        let [JI, iI, rI] = II;
        const mI = pI.f[JI];
        if (void 0 === mI) return;
        const {
          title: EI,
          steps: gI
        } = pI.b[mI];
        this.Mx({
          ...this.view,
          path: iI < gI.length ? {
            title: EI,
            steps: gI,
            step: iI,
            progress: rI
          } : null
        })
      }
      receiveReward(II) {
        let [JI, iI] = II;
        const rI = pI.j[JI];
        if (void 0 !== rI && !this.seenRewardIds.has(iI)) {
          var mI;
          if (this.seenRewardIds.add(iI), this.queued.push({
              ...rI,
              id: iI
            }), null === this.view.reward) this.Mx({
            ...this.view,
            reward: null !== (mI = this.queued.shift()) && void 0 !== mI ? mI : null
          });
          this.runTimers()
        }
      }
      setShowing(II) {
        this.showing = II, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var II;
          this.rewardTimer = null, this.Mx({
            ...this.view,
            reward: null !== (II = this.queued.shift()) && void 0 !== II ? II : null
          }), this.runTimers()
        }), EI)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Mx(II) {
        this.view = II, rI.p.Mx(mI, II)
      }
    }
  },
  66943: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      makeSmp2ClientGame: () => xI
    });
    var pI = iI(66);
    const rI = "smp2FirstSpawn",
      mI = "smp2Path",
      EI = "smp2Reward";
    var gI = iI(2322),
      wI = iI(5022),
      MI = iI(4411),
      uI = iI(66948);

    function xI() {
      let II = !1,
        JI = !1,
        xI = "loading",
        kI = !1;
      const eI = () => {
          !II || JI || kI || "loading" === xI || (JI = !0, (0, gI.c)({
            id: "smp2.first_spawn",
            value: xI
          }))
        },
        PI = new uI.g;
      let DI = null;
      return {
        onCreate: () => {
          iI.e(216).then((() => iI(69275))).then((II => {
            let {
              Smp2OnboardingUi: JI
            } = II;
            kI || (DI = (0, MI.S)((0, pI.createElement)(JI, {
              store: PI
            })), xI = "cards")
          })).catch((II => {
            kI || (xI = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, wI.f)(II) ? " (chunk load failed)" : ""), II))
          })).finally(eI)
        },
        onClose: () => {
          var II;
          "loading" === xI && (xI = "no_cards"), eI(), kI = !0, null === (II = DI) || void 0 === II || II(), PI.dispose()
        },
        onReceivedMessageFromServer: (JI, iI) => {
          JI === rI ? (II = !0, eI()) : JI === mI ? PI.receivePath(iI) : JI === EI && PI.receiveReward(iI)
        }
      }
    }
  },
  66950: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      f: () => pI,
      j: () => gI,
      l: () => EI
    });
    const pI = ["starter_path", "portal_first"],
      rI = "Iron Pickaxe",
      mI = {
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

    function EI(II) {
      return "logs" === II.goal ? II.amount : 1
    }
    const gI = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${rI} is waiting for you`,
      icon: rI
    }, {
      title: "Welcome back!",
      text: `Here's your ${rI}`,
      icon: rI
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    pI.flatMap((II => [...mI[II].steps.map((JI => `${II}:${JI.key}`)), `${II}:done`]))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);