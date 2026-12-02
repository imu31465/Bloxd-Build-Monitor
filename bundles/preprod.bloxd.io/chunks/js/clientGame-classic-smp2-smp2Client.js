export const id = 14;
export const ids = [14];
export const modules = {
  42327: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      g: () => IV,
      i: () => SV
    });
    var tV = PV(42334),
      pV = PV(32);
    const fV = "smp2OnboardingView",
      IV = 5e3;
    class SV {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(VV) {
        let [XV, PV, pV] = VV;
        const fV = tV.f[XV];
        if (void 0 === fV) return;
        const {
          title: IV,
          steps: SV
        } = tV.b[fV];
        this.mZ({
          ...this.view,
          path: PV < SV.length ? {
            title: IV,
            steps: SV,
            step: PV,
            progress: pV
          } : null
        })
      }
      receiveReward(VV) {
        let [XV, PV] = VV;
        const pV = tV.i[XV];
        if (void 0 !== pV && !this.seenRewardIds.has(PV)) {
          var fV;
          if (this.seenRewardIds.add(PV), this.queued.push({
              ...pV,
              id: PV
            }), null === this.view.reward) this.mZ({
            ...this.view,
            reward: null !== (fV = this.queued.shift()) && void 0 !== fV ? fV : null
          });
          this.runTimers()
        }
      }
      setShowing(VV) {
        this.showing = VV, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var VV;
          this.rewardTimer = null, this.mZ({
            ...this.view,
            reward: null !== (VV = this.queued.shift()) && void 0 !== VV ? VV : null
          }), this.runTimers()
        }), IV)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      mZ(VV) {
        this.view = VV, pV.j.mZ(fV, VV)
      }
    }
  },
  42319: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      makeSmp2ClientGame: () => cV
    });
    var tV = PV(70);
    const pV = "smp2FirstSpawn",
      fV = "smp2Path",
      IV = "smp2Reward";
    var SV = PV(1968),
      gV = PV(4067),
      jV = PV(3750),
      ZV = PV(42327);

    function cV() {
      let VV = !1,
        XV = !1,
        cV = "loading",
        bV = !1;
      const kV = () => {
          !VV || XV || bV || "loading" === cV || (XV = !0, (0, SV.d)({
            id: "smp2.first_spawn",
            value: cV
          }))
        },
        LV = new ZV.i;
      let TV = null;
      return {
        onCreate: () => {
          PV.e(179).then((() => PV(55507))).then((VV => {
            let {
              Smp2OnboardingUi: XV
            } = VV;
            bV || (TV = (0, jV.U)((0, tV.createElement)(XV, {
              store: LV
            })), cV = "cards")
          })).catch((VV => {
            bV || (cV = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, gV.e)(VV) ? " (chunk load failed)" : ""), VV))
          })).finally(kV)
        },
        onClose: () => {
          var VV;
          "loading" === cV && (cV = "no_cards"), kV(), bV = !0, null === (VV = TV) || void 0 === VV || VV(), LV.dispose()
        },
        onReceivedMessageFromServer: (XV, PV) => {
          XV === pV ? (VV = !0, kV()) : XV === fV ? LV.receivePath(PV) : XV === IV && LV.receiveReward(PV)
        }
      }
    }
  },
  42334: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      f: () => tV,
      i: () => SV,
      m: () => IV
    });
    const tV = ["starter_path", "portal_first"],
      pV = "Iron Pickaxe",
      fV = {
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

    function IV(VV) {
      return "logs" === VV.goal ? VV.amount : 1
    }
    const SV = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${pV} is waiting for you`,
      icon: pV
    }, {
      title: "Welcome back!",
      text: `Here's your ${pV}`,
      icon: pV
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    tV.flatMap((VV => [...fV[VV].steps.map((XV => `${VV}:${XV.key}`)), `${VV}:done`]))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);