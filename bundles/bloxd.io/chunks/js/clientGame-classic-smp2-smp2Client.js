export const id = 15;
export const ids = [15];
export const modules = {
  43402: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      f: () => Re,
      i: () => ne
    });
    var le = je(43410),
      Me = je(28);
    const ae = "smp2OnboardingView",
      Re = 5e3;
    class ne {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ee) {
        let [Qe, je, Me] = ee;
        const ae = le.e[Qe];
        if (void 0 === ae) return;
        const {
          title: Re,
          steps: ne
        } = le.d[ae];
        this.iK({
          ...this.view,
          path: je < ne.length ? {
            title: Re,
            steps: ne,
            step: je,
            progress: Me
          } : null
        })
      }
      receiveReward(ee) {
        let [Qe, je] = ee;
        const Me = le.f[Qe];
        if (void 0 !== Me && !this.seenRewardIds.has(je)) {
          var ae;
          if (this.seenRewardIds.add(je), this.queued.push({
              ...Me,
              id: je
            }), null === this.view.reward) this.iK({
            ...this.view,
            reward: null !== (ae = this.queued.shift()) && void 0 !== ae ? ae : null
          });
          this.runTimers()
        }
      }
      setShowing(ee) {
        this.showing = ee, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ee;
          this.rewardTimer = null, this.iK({
            ...this.view,
            reward: null !== (ee = this.queued.shift()) && void 0 !== ee ? ee : null
          }), this.runTimers()
        }), Re)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      iK(ee) {
        this.view = ee, Me.i.iK(ae, ee)
      }
    }
  },
  43395: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      makeSmp2ClientGame: () => Ke
    });
    var le = je(69);
    const Me = "smp2FirstSpawn",
      ae = "smp2Path",
      Re = "smp2Reward";
    var ne = je(2039),
      Ye = je(4386),
      re = je(3916),
      oe = je(43402);

    function Ke() {
      let ee = !1,
        Qe = !1,
        Ke = "loading",
        ie = !1;
      const Ae = () => {
          !ee || Qe || ie || "loading" === Ke || (Qe = !0, (0, ne.h)({
            id: "smp2.first_spawn",
            value: Ke
          }))
        },
        we = new oe.i;
      let fe = null;
      return {
        onCreate: () => {
          je.e(187).then((() => je(57558))).then((ee => {
            let {
              Smp2OnboardingUi: Qe
            } = ee;
            ie || (fe = (0, re.T)((0, le.createElement)(Qe, {
              store: we
            })), Ke = "cards")
          })).catch((ee => {
            ie || (Ke = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Ye.e)(ee) ? " (chunk load failed)" : ""), ee))
          })).finally(Ae)
        },
        onClose: () => {
          var ee;
          "loading" === Ke && (Ke = "no_cards"), Ae(), ie = !0, null === (ee = fe) || void 0 === ee || ee(), we.dispose()
        },
        onReceivedMessageFromServer: (Qe, je) => {
          Qe === Me ? (ee = !0, Ae()) : Qe === ae ? we.receivePath(je) : Qe === Re && we.receiveReward(je)
        }
      }
    }
  },
  43410: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => le,
      f: () => ne,
      j: () => Re
    });
    const le = ["starter_path", "portal_first"],
      Me = "Iron Pickaxe",
      ae = {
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

    function Re(ee) {
      return "logs" === ee.goal ? ee.amount : 1
    }
    const ne = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Me} is waiting for you`,
      icon: Me
    }, {
      title: "Welcome back!",
      text: `Here's your ${Me}`,
      icon: Me
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    le.flatMap((ee => [...ae[ee].steps.map((Qe => `${ee}:${Qe.key}`)), `${ee}:done`]))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);