export const id = 16;
export const ids = [16];
export const modules = {
  64323: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf,
      g: () => nf,
      k: () => Ef
    });
    var bf = If(64332),
      ef = If(28);
    const Lf = "smp2OnboardingView",
      nf = 5e3;
    class Ef {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ff) {
        let [tf, If, ef] = ff;
        const Lf = bf.f[tf];
        if (void 0 === Lf) return;
        const {
          title: nf,
          steps: Ef
        } = bf.d[Lf];
        this.Os({
          ...this.view,
          path: If < Ef.length ? {
            title: nf,
            steps: Ef,
            step: If,
            progress: ef
          } : null
        })
      }
      receiveReward(ff) {
        let [tf, If] = ff;
        const ef = bf.j[tf];
        if (void 0 !== ef && !this.seenRewardIds.has(If)) {
          var Lf;
          if (this.seenRewardIds.add(If), this.queued.push({
              ...ef,
              id: If
            }), null === this.view.reward) this.Os({
            ...this.view,
            reward: null !== (Lf = this.queued.shift()) && void 0 !== Lf ? Lf : null
          });
          this.runTimers()
        }
      }
      setShowing(ff) {
        this.showing = ff, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ff;
          this.rewardTimer = null, this.Os({
            ...this.view,
            reward: null !== (ff = this.queued.shift()) && void 0 !== ff ? ff : null
          }), this.runTimers()
        }), nf)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Os(ff) {
        this.view = ff, ef.f.Os(Lf, ff)
      }
    }
  },
  64321: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      makeSmp2ClientGame: () => Df
    });
    var bf = If(77);
    const ef = "smp2FirstSpawn",
      Lf = "smp2Path",
      nf = "smp2Reward";
    var Ef = If(2040),
      af = If(4465),
      df = If(3982),
      sf = If(64323);

    function Df() {
      let ff = !1,
        tf = !1,
        Df = "loading",
        zf = !1;
      const uf = () => {
          !ff || tf || zf || "loading" === Df || (tf = !0, (0, Ef.f)({
            id: "smp2.first_spawn",
            value: Df
          }))
        },
        Xf = new sf.k;
      let of = null;
      return {
        onCreate: () => {
          If.e(195).then((() => If(66658))).then((ff => {
            let {
              Smp2OnboardingUi: tf
            } = ff;
            zf || (of = (0, df.R)((0, bf.createElement)(tf, {
              store: Xf
            })), Df = "cards")
          })).catch((ff => {
            zf || (Df = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, af.f)(ff) ? " (chunk load failed)" : ""), ff))
          })).finally(uf)
        },
        onClose: () => {
          var ff;
          "loading" === Df && (Df = "no_cards"), uf(), zf = !0, null === (ff = of) || void 0 === ff || ff(), Xf.dispose()
        },
        onReceivedMessageFromServer: (tf, If) => {
          tf === ef ? (ff = !0, uf()) : tf === Lf ? Xf.receivePath(If) : tf === nf && Xf.receiveReward(If)
        }
      }
    }
  },
  64332: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      f: () => bf,
      j: () => Ef,
      m: () => nf
    });
    const bf = ["starter_path", "portal_first"],
      ef = "Iron Pickaxe",
      Lf = {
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

    function nf(ff) {
      return "logs" === ff.goal ? ff.amount : 1
    }
    const Ef = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${ef} is waiting for you`,
      icon: ef
    }, {
      title: "Welcome back!",
      text: `Here's your ${ef}`,
      icon: ef
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    bf.flatMap((ff => [...Lf[ff].steps.map((tf => `${ff}:${tf.key}`)), `${ff}:done`]))
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);