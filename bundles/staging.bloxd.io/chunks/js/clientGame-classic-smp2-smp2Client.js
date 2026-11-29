export const id = 13;
export const ids = [13];
export const modules = {
  40935: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => AX,
      h: () => oX
    });
    var fX = CX(40942),
      aX = CX(27);
    const nX = "smp2OnboardingView",
      AX = 5e3;
    class oX {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(XX) {
        let [RX, CX, aX] = XX;
        const nX = fX.f[RX];
        if (void 0 === nX) return;
        const {
          title: AX,
          steps: oX
        } = fX.b[nX];
        this.ed({
          ...this.view,
          path: CX < oX.length ? {
            title: AX,
            steps: oX,
            step: CX,
            progress: aX
          } : null
        })
      }
      receiveReward(XX) {
        let [RX, CX] = XX;
        const aX = fX.j[RX];
        if (void 0 !== aX && !this.seenRewardIds.has(CX)) {
          var nX;
          if (this.seenRewardIds.add(CX), this.queued.push({
              ...aX,
              id: CX
            }), null === this.view.reward) this.ed({
            ...this.view,
            reward: null !== (nX = this.queued.shift()) && void 0 !== nX ? nX : null
          });
          this.runTimers()
        }
      }
      setShowing(XX) {
        this.showing = XX, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var XX;
          this.rewardTimer = null, this.ed({
            ...this.view,
            reward: null !== (XX = this.queued.shift()) && void 0 !== XX ? XX : null
          }), this.runTimers()
        }), AX)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      ed(XX) {
        this.view = XX, aX.j.ed(nX, XX)
      }
    }
  },
  40926: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      makeSmp2ClientGame: () => dX
    });
    var fX = CX(58);
    const aX = "smp2FirstSpawn",
      nX = "smp2Path",
      AX = "smp2Reward";
    var oX = CX(1845),
      iX = CX(3727),
      LX = CX(3483),
      cX = CX(40935);

    function dX() {
      let XX = !1,
        RX = !1,
        dX = "loading",
        hX = !1;
      const PX = () => {
          !XX || RX || hX || "loading" === dX || (RX = !0, (0, oX.g)({
            id: "smp2.first_spawn",
            value: dX
          }))
        },
        GX = new cX.h;
      let NX = null;
      return {
        onCreate: () => {
          CX.e(182).then((() => CX(54148))).then((XX => {
            let {
              Smp2OnboardingUi: RX
            } = XX;
            hX || (NX = (0, LX.J)((0, fX.createElement)(RX, {
              store: GX
            })), dX = "cards")
          })).catch((XX => {
            hX || (dX = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, iX.c)(XX) ? " (chunk load failed)" : ""), XX))
          })).finally(PX)
        },
        onClose: () => {
          var XX;
          "loading" === dX && (dX = "no_cards"), PX(), hX = !0, null === (XX = NX) || void 0 === XX || XX(), GX.dispose()
        },
        onReceivedMessageFromServer: (RX, CX) => {
          RX === aX ? (XX = !0, PX()) : RX === nX ? GX.receivePath(CX) : RX === AX && GX.receiveReward(CX)
        }
      }
    }
  },
  40942: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      f: () => fX,
      j: () => oX,
      n: () => AX
    });
    const fX = ["starter_path", "portal_first"],
      aX = "Iron Pickaxe",
      nX = {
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

    function AX(XX) {
      return "logs" === XX.goal ? XX.amount : 1
    }
    const oX = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${aX} is waiting for you`,
      icon: aX
    }, {
      title: "Welcome back!",
      text: `Here's your ${aX}`,
      icon: aX
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    fX.flatMap((XX => [...nX[XX].steps.map((RX => `${XX}:${RX.key}`)), `${XX}:done`]))
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);