export const id = 16;
export const ids = [16];
export const modules = {
  66444: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      d: () => jw,
      g: () => pw
    });
    var Fw = Uw(66453),
      Dw = Uw(25);
    const uw = "smp2OnboardingView",
      jw = 5e3;
    class pw {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ww) {
        let [Pw, Uw, Dw] = ww;
        const uw = Fw.i[Pw];
        if (void 0 === uw) return;
        const {
          title: jw,
          steps: pw
        } = Fw.e[uw];
        this.Kt({
          ...this.view,
          path: Uw < pw.length ? {
            title: jw,
            steps: pw,
            step: Uw,
            progress: Dw
          } : null
        })
      }
      receiveReward(ww) {
        let [Pw, Uw] = ww;
        const Dw = Fw.m[Pw];
        if (void 0 !== Dw && !this.seenRewardIds.has(Uw)) {
          var uw;
          if (this.seenRewardIds.add(Uw), this.queued.push({
              ...Dw,
              id: Uw
            }), null === this.view.reward) this.Kt({
            ...this.view,
            reward: null !== (uw = this.queued.shift()) && void 0 !== uw ? uw : null
          });
          this.runTimers()
        }
      }
      setShowing(ww) {
        this.showing = ww, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ww;
          this.rewardTimer = null, this.Kt({
            ...this.view,
            reward: null !== (ww = this.queued.shift()) && void 0 !== ww ? ww : null
          }), this.runTimers()
        }), jw)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Kt(ww) {
        this.view = ww, Dw.l.Kt(uw, ww)
      }
    }
  },
  66441: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      makeSmp2ClientGame: () => tw
    });
    var Fw = Uw(76);
    const Dw = "smp2FirstSpawn",
      uw = "smp2Path",
      jw = "smp2Reward";
    var pw = Uw(2265),
      ow = Uw(4933),
      Lw = Uw(4349),
      Kw = Uw(66444);

    function tw() {
      let ww = !1,
        Pw = !1,
        tw = "loading",
        ew = !1;
      const Qw = () => {
          !ww || Pw || ew || "loading" === tw || (Pw = !0, (0, pw.g)({
            id: "smp2.first_spawn",
            value: tw
          }))
        },
        hw = new Kw.g;
      let Ew = null;
      return {
        onCreate: () => {
          Uw.e(216).then((() => Uw(68861))).then((ww => {
            let {
              Smp2OnboardingUi: Pw
            } = ww;
            ew || (Ew = (0, Lw.W)((0, Fw.createElement)(Pw, {
              store: hw
            })), tw = "cards")
          })).catch((ww => {
            ew || (tw = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, ow.h)(ww) ? " (chunk load failed)" : ""), ww))
          })).finally(Qw)
        },
        onClose: () => {
          var ww;
          "loading" === tw && (tw = "no_cards"), Qw(), ew = !0, null === (ww = Ew) || void 0 === ww || ww(), hw.dispose()
        },
        onReceivedMessageFromServer: (Pw, Uw) => {
          Pw === Dw ? (ww = !0, Qw()) : Pw === uw ? hw.receivePath(Uw) : Pw === jw && hw.receiveReward(Uw)
        }
      }
    }
  },
  66453: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      i: () => Fw,
      m: () => pw,
      n: () => jw
    });
    const Fw = ["starter_path", "portal_first"],
      Dw = "Iron Pickaxe",
      uw = {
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

    function jw(ww) {
      return "logs" === ww.goal ? ww.amount : 1
    }
    const pw = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Dw} is waiting for you`,
      icon: Dw
    }, {
      title: "Welcome back!",
      text: `Here's your ${Dw}`,
      icon: Dw
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Fw.flatMap((ww => [...uw[ww].steps.map((Pw => `${ww}:${Pw.key}`)), `${ww}:done`]))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);