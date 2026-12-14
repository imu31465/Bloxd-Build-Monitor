export const id = 16;
export const ids = [16];
export const modules = {
  64292: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      e: () => xT,
      i: () => YT
    });
    var dT = NT(64297),
      yT = NT(32);
    const rT = "smp2OnboardingView",
      xT = 5e3;
    class YT {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(TT) {
        let [wT, NT, yT] = TT;
        const rT = dT.c[wT];
        if (void 0 === rT) return;
        const {
          title: xT,
          steps: YT
        } = dT.b[rT];
        this.Xh({
          ...this.view,
          path: NT < YT.length ? {
            title: xT,
            steps: YT,
            step: NT,
            progress: yT
          } : null
        })
      }
      receiveReward(TT) {
        let [wT, NT] = TT;
        const yT = dT.d[wT];
        if (void 0 !== yT && !this.seenRewardIds.has(NT)) {
          var rT;
          if (this.seenRewardIds.add(NT), this.queued.push({
              ...yT,
              id: NT
            }), null === this.view.reward) this.Xh({
            ...this.view,
            reward: null !== (rT = this.queued.shift()) && void 0 !== rT ? rT : null
          });
          this.runTimers()
        }
      }
      setShowing(TT) {
        this.showing = TT, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var TT;
          this.rewardTimer = null, this.Xh({
            ...this.view,
            reward: null !== (TT = this.queued.shift()) && void 0 !== TT ? TT : null
          }), this.runTimers()
        }), xT)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Xh(TT) {
        this.view = TT, yT.h.Xh(rT, TT)
      }
    }
  },
  64288: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      makeSmp2ClientGame: () => hT
    });
    var dT = NT(78);
    const yT = "smp2FirstSpawn",
      rT = "smp2Path",
      xT = "smp2Reward";
    var YT = NT(2111),
      GT = NT(4635),
      oT = NT(4103),
      VT = NT(64292);

    function hT() {
      let TT = !1,
        wT = !1,
        hT = "loading",
        mT = !1;
      const WT = () => {
          !TT || wT || mT || "loading" === hT || (wT = !0, (0, YT.f)({
            id: "smp2.first_spawn",
            value: hT
          }))
        },
        BT = new VT.i;
      let FT = null;
      return {
        onCreate: () => {
          NT.e(201).then((() => NT(66666))).then((TT => {
            let {
              Smp2OnboardingUi: wT
            } = TT;
            mT || (FT = (0, oT.W)((0, dT.createElement)(wT, {
              store: BT
            })), hT = "cards")
          })).catch((TT => {
            mT || (hT = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, GT.d)(TT) ? " (chunk load failed)" : ""), TT))
          })).finally(WT)
        },
        onClose: () => {
          var TT;
          "loading" === hT && (hT = "no_cards"), WT(), mT = !0, null === (TT = FT) || void 0 === TT || TT(), BT.dispose()
        },
        onReceivedMessageFromServer: (wT, NT) => {
          wT === yT ? (TT = !0, WT()) : wT === rT ? BT.receivePath(NT) : wT === xT && BT.receiveReward(NT)
        }
      }
    }
  },
  64297: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      c: () => dT,
      d: () => YT,
      e: () => xT
    });
    const dT = ["starter_path", "portal_first"],
      yT = "Iron Pickaxe",
      rT = {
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

    function xT(TT) {
      return "logs" === TT.goal ? TT.amount : 1
    }
    const YT = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${yT} is waiting for you`,
      icon: yT
    }, {
      title: "Welcome back!",
      text: `Here's your ${yT}`,
      icon: yT
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    dT.flatMap((TT => [...rT[TT].steps.map((wT => `${TT}:${wT.key}`)), `${TT}:done`]))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);