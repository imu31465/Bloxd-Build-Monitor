export const id = 14;
export const ids = [14];
export const modules = {
  41765: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      e: () => Cr,
      g: () => br
    });
    var pr = tr(41774),
      sr = tr(33);
    const Kr = "smp2OnboardingView",
      Cr = 5e3;
    class br {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(rr) {
        let [Lr, tr, sr] = rr;
        const Kr = pr.g[Lr];
        if (void 0 === Kr) return;
        const {
          title: Cr,
          steps: br
        } = pr.e[Kr];
        this.qN({
          ...this.view,
          path: tr < br.length ? {
            title: Cr,
            steps: br,
            step: tr,
            progress: sr
          } : null
        })
      }
      receiveReward(rr) {
        let [Lr, tr] = rr;
        const sr = pr.k[Lr];
        if (void 0 !== sr && !this.seenRewardIds.has(tr)) {
          var Kr;
          if (this.seenRewardIds.add(tr), this.queued.push({
              ...sr,
              id: tr
            }), null === this.view.reward) this.qN({
            ...this.view,
            reward: null !== (Kr = this.queued.shift()) && void 0 !== Kr ? Kr : null
          });
          this.runTimers()
        }
      }
      setShowing(rr) {
        this.showing = rr, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var rr;
          this.rewardTimer = null, this.qN({
            ...this.view,
            reward: null !== (rr = this.queued.shift()) && void 0 !== rr ? rr : null
          }), this.runTimers()
        }), Cr)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      qN(rr) {
        this.view = rr, sr.l.qN(Kr, rr)
      }
    }
  },
  41759: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      makeSmp2ClientGame: () => Nr
    });
    var pr = tr(72);
    const sr = "smp2FirstSpawn",
      Kr = "smp2Path",
      Cr = "smp2Reward";
    var br = tr(1905),
      kr = tr(3966),
      Sr = tr(3672),
      Rr = tr(41765);

    function Nr() {
      let rr = !1,
        Lr = !1,
        Nr = "loading",
        yr = !1;
      const qr = () => {
          !rr || Lr || yr || "loading" === Nr || (Lr = !0, (0, br.e)({
            id: "smp2.first_spawn",
            value: Nr
          }))
        },
        Br = new Rr.g;
      let ar = null;
      return {
        onCreate: () => {
          tr.e(183).then((() => tr(55024))).then((rr => {
            let {
              Smp2OnboardingUi: Lr
            } = rr;
            yr || (ar = (0, Sr.P)((0, pr.createElement)(Lr, {
              store: Br
            })), Nr = "cards")
          })).catch((rr => {
            yr || (Nr = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, kr.f)(rr) ? " (chunk load failed)" : ""), rr))
          })).finally(qr)
        },
        onClose: () => {
          var rr;
          "loading" === Nr && (Nr = "no_cards"), qr(), yr = !0, null === (rr = ar) || void 0 === rr || rr(), Br.dispose()
        },
        onReceivedMessageFromServer: (Lr, tr) => {
          Lr === sr ? (rr = !0, qr()) : Lr === Kr ? Br.receivePath(tr) : Lr === Cr && Br.receiveReward(tr)
        }
      }
    }
  },
  41774: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      g: () => pr,
      k: () => br,
      m: () => Cr
    });
    const pr = ["starter_path", "portal_first"],
      sr = "Iron Pickaxe",
      Kr = {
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

    function Cr(rr) {
      return "logs" === rr.goal ? rr.amount : 1
    }
    const br = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${sr} is waiting for you`,
      icon: sr
    }, {
      title: "Welcome back!",
      text: `Here's your ${sr}`,
      icon: sr
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    pr.flatMap((rr => [...Kr[rr].steps.map((Lr => `${rr}:${Lr.key}`)), `${rr}:done`]))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);