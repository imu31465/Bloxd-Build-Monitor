export const id = 15;
export const ids = [15];
export const modules = {
  43442: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      d: () => SP,
      e: () => GP
    });
    var AP = RP(43450),
      fP = RP(23);
    const sP = "smp2OnboardingView",
      SP = 5e3;
    class GP {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(PP) {
        let [JP, RP, fP] = PP;
        const sP = AP.d[JP];
        if (void 0 === sP) return;
        const {
          title: SP,
          steps: GP
        } = AP.b[sP];
        this.lg({
          ...this.view,
          path: RP < GP.length ? {
            title: SP,
            steps: GP,
            step: RP,
            progress: fP
          } : null
        })
      }
      receiveReward(PP) {
        let [JP, RP] = PP;
        const fP = AP.e[JP];
        if (void 0 !== fP && !this.seenRewardIds.has(RP)) {
          var sP;
          if (this.seenRewardIds.add(RP), this.queued.push({
              ...fP,
              id: RP
            }), null === this.view.reward) this.lg({
            ...this.view,
            reward: null !== (sP = this.queued.shift()) && void 0 !== sP ? sP : null
          });
          this.runTimers()
        }
      }
      setShowing(PP) {
        this.showing = PP, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var PP;
          this.rewardTimer = null, this.lg({
            ...this.view,
            reward: null !== (PP = this.queued.shift()) && void 0 !== PP ? PP : null
          }), this.runTimers()
        }), SP)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      lg(PP) {
        this.view = PP, fP.m.lg(sP, PP)
      }
    }
  },
  43437: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      makeSmp2ClientGame: () => gP
    });
    var AP = RP(71);
    const fP = "smp2FirstSpawn",
      sP = "smp2Path",
      SP = "smp2Reward";
    var GP = RP(2060),
      lP = RP(4409),
      wP = RP(3902),
      IP = RP(43442);

    function gP() {
      let PP = !1,
        JP = !1,
        gP = "loading",
        jP = !1;
      const vP = () => {
          !PP || JP || jP || "loading" === gP || (JP = !0, (0, GP.i)({
            id: "smp2.first_spawn",
            value: gP
          }))
        },
        yP = new IP.e;
      let zP = null;
      return {
        onCreate: () => {
          RP.e(187).then((() => RP(57798))).then((PP => {
            let {
              Smp2OnboardingUi: JP
            } = PP;
            jP || (zP = (0, wP.R)((0, AP.createElement)(JP, {
              store: yP
            })), gP = "cards")
          })).catch((PP => {
            jP || (gP = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, lP.h)(PP) ? " (chunk load failed)" : ""), PP))
          })).finally(vP)
        },
        onClose: () => {
          var PP;
          "loading" === gP && (gP = "no_cards"), vP(), jP = !0, null === (PP = zP) || void 0 === PP || PP(), yP.dispose()
        },
        onReceivedMessageFromServer: (JP, RP) => {
          JP === fP ? (PP = !0, vP()) : JP === sP ? yP.receivePath(RP) : JP === SP && yP.receiveReward(RP)
        }
      }
    }
  },
  43450: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      d: () => AP,
      e: () => GP,
      h: () => SP
    });
    const AP = ["starter_path", "portal_first"],
      fP = "Iron Pickaxe",
      sP = {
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

    function SP(PP) {
      return "logs" === PP.goal ? PP.amount : 1
    }
    const GP = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${fP} is waiting for you`,
      icon: fP
    }, {
      title: "Welcome back!",
      text: `Here's your ${fP}`,
      icon: fP
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    AP.flatMap((PP => [...sP[PP].steps.map((JP => `${PP}:${JP.key}`)), `${PP}:done`]))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);