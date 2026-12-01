export const id = 14;
export const ids = [14];
export const modules = {
  41951: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => Ne,
      i: () => Qe
    });
    var Be = Pe(41953),
      fe = Pe(26);
    const Ee = "smp2OnboardingView",
      Ne = 5e3;
    class Qe {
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
        let [Me, Pe, fe] = ee;
        const Ee = Be.f[Me];
        if (void 0 === Ee) return;
        const {
          title: Ne,
          steps: Qe
        } = Be.e[Ee];
        this.cU({
          ...this.view,
          path: Pe < Qe.length ? {
            title: Ne,
            steps: Qe,
            step: Pe,
            progress: fe
          } : null
        })
      }
      receiveReward(ee) {
        let [Me, Pe] = ee;
        const fe = Be.j[Me];
        if (void 0 !== fe && !this.seenRewardIds.has(Pe)) {
          var Ee;
          if (this.seenRewardIds.add(Pe), this.queued.push({
              ...fe,
              id: Pe
            }), null === this.view.reward) this.cU({
            ...this.view,
            reward: null !== (Ee = this.queued.shift()) && void 0 !== Ee ? Ee : null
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
          this.rewardTimer = null, this.cU({
            ...this.view,
            reward: null !== (ee = this.queued.shift()) && void 0 !== ee ? ee : null
          }), this.runTimers()
        }), Ne)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      cU(ee) {
        this.view = ee, fe.i.cU(Ee, ee)
      }
    }
  },
  41948: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      makeSmp2ClientGame: () => Ke
    });
    var Be = Pe(59);
    const fe = "smp2FirstSpawn",
      Ee = "smp2Path",
      Ne = "smp2Reward";
    var Qe = Pe(1933),
      Fe = Pe(3847),
      ge = Pe(3547),
      Ue = Pe(41951);

    function Ke() {
      let ee = !1,
        Me = !1,
        Ke = "loading",
        ke = !1;
      const ie = () => {
          !ee || Me || ke || "loading" === Ke || (Me = !0, (0, Qe.f)({
            id: "smp2.first_spawn",
            value: Ke
          }))
        },
        de = new Ue.i;
      let me = null;
      return {
        onCreate: () => {
          Pe.e(183).then((() => Pe(55414))).then((ee => {
            let {
              Smp2OnboardingUi: Me
            } = ee;
            ke || (me = (0, ge.S)((0, Be.createElement)(Me, {
              store: de
            })), Ke = "cards")
          })).catch((ee => {
            ke || (Ke = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Fe.i)(ee) ? " (chunk load failed)" : ""), ee))
          })).finally(ie)
        },
        onClose: () => {
          var ee;
          "loading" === Ke && (Ke = "no_cards"), ie(), ke = !0, null === (ee = me) || void 0 === ee || ee(), de.dispose()
        },
        onReceivedMessageFromServer: (Me, Pe) => {
          Me === fe ? (ee = !0, ie()) : Me === Ee ? de.receivePath(Pe) : Me === Ne && de.receiveReward(Pe)
        }
      }
    }
  },
  41953: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      f: () => Be,
      j: () => Qe,
      n: () => Ne
    });
    const Be = ["starter_path", "portal_first"],
      fe = "Iron Pickaxe",
      Ee = {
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

    function Ne(ee) {
      return "logs" === ee.goal ? ee.amount : 1
    }
    const Qe = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${fe} is waiting for you`,
      icon: fe
    }, {
      title: "Welcome back!",
      text: `Here's your ${fe}`,
      icon: fe
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Be.flatMap((ee => [...Ee[ee].steps.map((Me => `${ee}:${Me.key}`)), `${ee}:done`]))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);