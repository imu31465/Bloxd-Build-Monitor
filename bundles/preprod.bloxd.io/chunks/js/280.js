export const id = 280;
export const ids = [280];
export const modules = {
  40300: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => yk,
      g: () => Uk,
      h: () => Ak
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(2121),
      wk = Ck(396),
      ik = Ck(4639),
      Gk = Ck(1510),
      Vk = Ck(2856),
      Yk = Ck(2007),
      dk = Ck(2959),
      uk = Ck(3398),
      Kk = Ck(3521),
      Qk = Ck(5287),
      Jk = Ck(4208),
      Pk = Ck(5508),
      xk = Ck(5975),
      ck = Ck(1402);

    function Ak(kk, ek) {
      (0, Vk.usePurchasesAllowed)(), (0, Pk.g)();
      const Ck = ek && (0, Tk.h)(wk.f.id, Date.now());
      return (0, Jk.h)() && (!kk || Ck)
    }

    function yk(kk) {
      let {
        waitingCount: ek,
        hasHyperRank: Ck,
        accruing: Xk
      } = kk;
      const {
        t: Vk
      } = (0, Gk.D)(), uk = Ak(Ck, Xk), Jk = Xk && (0, Tk.h)(wk.f.id, Date.now()), Pk = (0, xk.h)(uk && Jk);
      if (!uk) return null;
      const yk = () => {
          (0, Qk.b)({
            productId: ik.l.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Rk = Sk()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: Pk
        });
      return Ck ? (0, ck.jsxs)("div", {
        className: Rk,
        children: [(0, ck.jsxs)(Yk.o, {
          className: "SeasonPassHyperUpsellButton",
          onClick: yk,
          children: [Kk.c, " ", Vk("homePage:giftHyperRank")]
        }), Pk && (0, ck.jsx)(xk.d, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, ck.jsxs)("div", {
        className: Rk,
        children: [ek > 0 && (0, ck.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === ek ? Vk("seasonPass:hyperRewardWaiting") : Vk("seasonPass:hyperRewardsWaiting", {
            count: ek
          })
        }), (0, ck.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, ck.jsxs)(Yk.o, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              Uk("seasonPass")
            },
            children: [(0, ck.jsx)(dk.d, {}), " ", Vk("homePage:getHyperRank")]
          }), ek > 0 && (0, ck.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: ek
          })]
        }), Jk && (0, ck.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, ck.jsxs)(Yk._, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: Vk("homePage:giftHyperRank"),
            onClick: yk,
            children: [Kk.c, Pk ? (0, ck.jsxs)(ck.Fragment, {
              children: [(0, ck.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", Vk("homePage:giftHyperRank")]
              }), (0, ck.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", Vk("general:gift")]
              })]
            }) : (0, ck.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", Vk("general:gift")]
            })]
          }), Pk && (0, ck.jsx)(xk.d, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function Uk(kk) {
      (0, Tk.h)(wk.f.id, Date.now()) ? (0, Qk.b)({
        productId: ik.l.id,
        start: "me",
        source: kk
      }) : (0, uk.t)({
        mode: "self",
        source: kk,
        openItem: "superRank"
      })
    }
  },
  40288: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Qe,
      g: () => Ve,
      i: () => Ge,
      j: () => ie
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(5149),
      ik = Ck(5027),
      Gk = Ck(413);
    var Vk = Ck(1510),
      Yk = Ck(1874),
      dk = Ck(5771),
      uk = Ck(5097),
      Kk = Ck(5093),
      Qk = Ck(5812),
      Jk = Ck(1917),
      Pk = Ck(1618),
      xk = Ck(5016),
      ck = Ck(5527),
      Ak = Ck(1414),
      yk = Ck(5584),
      Uk = Ck(2959);
    const Rk = {
      "Tier 1": 1,
      "Tier 2": 2,
      "Tier 3": 3,
      "Tier 4": 4,
      "Tier 5": 5
    };
    var lk = Ck(40101);
    const pk = 10,
      nk = 20,
      fk = 45,
      Zk = 60,
      ak = 80,
      qk = {
        common: [{
          item: "Cooked Porkchop",
          amount: 32
        }, {
          item: "Steak",
          amount: 32
        }, {
          item: "Block of Coal",
          amount: 8
        }, {
          item: "Iron Bar",
          amount: 8
        }, {
          item: "Block of Iron",
          amount: 1
        }, {
          item: "Firecracker",
          amount: 16
        }, {
          item: "Aura XP Orb",
          amount: 8
        }, {
          item: "Iron Helmet",
          amount: 1
        }, {
          item: "Iron Chestplate",
          amount: 1
        }, {
          item: "Iron Leggings",
          amount: 1
        }, {
          item: "Iron Boots",
          amount: 1
        }, {
          item: "Iron Gauntlets",
          amount: 1
        }, {
          item: "Spiked Boots",
          amount: 1
        }, {
          item: "Iron Pickaxe",
          amount: 1
        }, {
          item: "Iron Axe",
          amount: 1
        }, {
          item: "Iron Spade",
          amount: 1
        }, {
          item: "Iron Sword",
          amount: 1
        }, {
          item: "Iron Hoe",
          amount: 1
        }, {
          item: "Iron Spikes",
          amount: 4
        }, {
          item: "Iron Bow",
          amount: 1
        }, {
          item: "Iron Crossbow",
          amount: 1
        }, {
          item: "Iron Enchanting Table",
          amount: 1
        }, {
          item: "Iron Hang Glider",
          amount: 1
        }, {
          item: "Iron Helmet",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Chestplate",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Leggings",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Boots",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Gauntlets",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Spiked Boots",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Pickaxe",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Axe",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Spade",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Sword",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Hoe",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Bow",
          amount: 1,
          enchantAtLevel: pk
        }, {
          item: "Iron Crossbow",
          amount: 1,
          enchantAtLevel: pk
        }],
        uncommon: [{
          item: "Iron Spear",
          amount: 1
        }, {
          item: "Iron Dagger",
          amount: 1
        }, {
          item: "Iron Club",
          amount: 1
        }, {
          item: "Iron Whip",
          amount: 1
        }, {
          item: "Iron Boomerang",
          amount: 1
        }, {
          item: "Gold Helmet",
          amount: 1
        }, {
          item: "Gold Chestplate",
          amount: 1
        }, {
          item: "Gold Leggings",
          amount: 1
        }, {
          item: "Gold Boots",
          amount: 1
        }, {
          item: "Gold Gauntlets",
          amount: 1
        }, {
          item: "Gold Pickaxe",
          amount: 1
        }, {
          item: "Gold Axe",
          amount: 1
        }, {
          item: "Gold Spade",
          amount: 1
        }, {
          item: "Gold Sword",
          amount: 1
        }, {
          item: "Gold Hoe",
          amount: 1
        }, {
          item: "Gold Spikes",
          amount: 4
        }, {
          item: "Gold Bow",
          amount: 1
        }, {
          item: "Gold Crossbow",
          amount: 1
        }, {
          item: "Gold Enchanting Table",
          amount: 1
        }, {
          item: "Gold Hang Glider",
          amount: 1
        }, {
          item: "Gold Bar",
          amount: 8
        }, {
          item: "Block of Gold",
          amount: 1
        }, {
          item: "Aura XP Orb",
          amount: 16
        }, {
          item: "Gold Watermelon Slice",
          amount: 16
        }, {
          item: "Gold Melon Slice",
          amount: 16
        }, {
          item: "Gold Helmet",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Chestplate",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Leggings",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Boots",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Gauntlets",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Pickaxe",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Axe",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Spade",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Sword",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Hoe",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Bow",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Gold Crossbow",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Iron Spear",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Iron Dagger",
          amount: 1,
          enchantAtLevel: nk
        }, {
          item: "Iron Whip",
          amount: 1,
          enchantAtLevel: nk
        }],
        rare: [{
          item: "Gold Spear",
          amount: 1
        }, {
          item: "Gold Dagger",
          amount: 1
        }, {
          item: "Gold Mace",
          amount: 1
        }, {
          item: "Gold Club",
          amount: 1
        }, {
          item: "Gold Whip",
          amount: 1
        }, {
          item: "Gold Boomerang",
          amount: 1
        }, {
          item: "Diamond Helmet",
          amount: 1
        }, {
          item: "Diamond Chestplate",
          amount: 1
        }, {
          item: "Diamond Leggings",
          amount: 1
        }, {
          item: "Diamond Boots",
          amount: 1
        }, {
          item: "Diamond Gauntlets",
          amount: 1
        }, {
          item: "Diamond Pickaxe",
          amount: 1
        }, {
          item: "Diamond Axe",
          amount: 1
        }, {
          item: "Diamond Spade",
          amount: 1
        }, {
          item: "Diamond Sword",
          amount: 1
        }, {
          item: "Diamond Hoe",
          amount: 1
        }, {
          item: "Diamond Spikes",
          amount: 4
        }, {
          item: "Diamond Bow",
          amount: 1
        }, {
          item: "Diamond Crossbow",
          amount: 1
        }, {
          item: "Diamond Enchanting Table",
          amount: 1
        }, {
          item: "Diamond Hang Glider",
          amount: 1
        }, {
          item: "Diamond",
          amount: 8
        }, {
          item: "Block of Diamond",
          amount: 1
        }, {
          item: "Aura XP Orb",
          amount: 32
        }, {
          item: "Diamond Helmet",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Gold Spear",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Gold Dagger",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Gold Mace",
          amount: 1,
          enchantAtLevel: fk
        }, {
          item: "Gold Whip",
          amount: 1,
          enchantAtLevel: fk
        }],
        epic: [{
          item: "Diamond Spear",
          amount: 1
        }, {
          item: "Diamond Dagger",
          amount: 1
        }, {
          item: "Diamond Club",
          amount: 1
        }, {
          item: "Diamond Mace",
          amount: 1
        }, {
          item: "Diamond Whip",
          amount: 1
        }, {
          item: "Diamond Boomerang",
          amount: 1
        }, {
          item: "Diamond Helmet",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Spear",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Dagger",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Mace",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Diamond Whip",
          amount: 1,
          enchantAtLevel: Zk
        }, {
          item: "Moonstone Pickaxe",
          amount: 1
        }, {
          item: "Moonstone Axe",
          amount: 1
        }, {
          item: "Iron Watermelon",
          amount: 1
        }],
        legendary: [{
          item: "Diamond Helmet",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Moonstone Pickaxe",
          amount: 1
        }, {
          item: "Moonstone Axe",
          amount: 1
        }, {
          item: "Moonstone Spear",
          amount: 1
        }, {
          item: "Moonstone Dagger",
          amount: 1
        }, {
          item: "Moonstone Boomerang",
          amount: 1
        }, {
          item: "Moonstone Club",
          amount: 1
        }, {
          item: "Moonstone Mace",
          amount: 1
        }, {
          item: "Moonstone Whip",
          amount: 1
        }, {
          item: "Knight Sword",
          amount: 1
        }, {
          item: "Moonstone",
          amount: 8
        }, {
          item: "Block of Moonstone",
          amount: 1
        }, {
          item: "Moonstone Pickaxe",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Moonstone Axe",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Moonstone Spear",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Moonstone Dagger",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Moonstone Mace",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Moonstone Whip",
          amount: 1,
          enchantAtLevel: ak
        }, {
          item: "Knight Sword",
          amount: 1,
          enchantAtLevel: ak
        }]
      };

    function bk(kk) {
      const ek = qk[kk];
      return ek.map((kk => ({
        loot: kk,
        probability: 1 / ek.length
      })))
    }
    var rk = Ck(5601),
      Mk = Ck(1554),
      jk = Ck(7897),
      Lk = Ck(3129),
      zk = Ck(1402);
    const hk = new Intl.NumberFormat(Mk.d.ENGLISH, {
      style: "percent",
      maximumFractionDigits: 1
    });

    function Dk(kk) {
      return kk > 0 && kk < .001 ? `<${hk.format(.001)}` : hk.format(kk)
    }

    function Ek(kk) {
      let {
        open: ek,
        onToggle: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return (0, zk.jsx)(Lk.d, {
        className: "ItemOddsToggle",
        onClick: Ck,
        children: Xk(ek ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
      })
    }
    const sk = (0, Xk.memo)((function(kk) {
      let {
        note: ek,
        groups: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), Sk = (0, jk.e)();
      return (0, zk.jsxs)("div", {
        className: "ItemOdds",
        role: "region",
        "aria-label": Xk("itemOdds:title"),
        tabIndex: 0,
        children: [(0, zk.jsx)("p", {
          className: "ItemOddsNote",
          children: ek
        }), (Sk ? Ck : Ck.slice(0, 1)).map((kk => (0, zk.jsxs)("section", {
          children: [(0, zk.jsx)("h3", {
            className: "ItemOddsRarity",
            children: (0, zk.jsx)(rk.b, {
              tier: kk.rarity
            })
          }), void 0 !== kk.note && (0, zk.jsx)("p", {
            className: "ItemOddsNote",
            children: kk.note
          }), (0, zk.jsx)("ul", {
            className: "ItemOddsItems",
            children: kk.items.map(((kk, ek) => {
              let {
                name: Ck,
                probability: Xk
              } = kk;
              return (0, zk.jsxs)("li", {
                children: [(0, zk.jsx)("span", {
                  children: Ck
                }), (0, zk.jsx)("span", {
                  className: "ItemOddsChance",
                  children: Dk(Xk)
                })]
              }, ek)
            }))
          })]
        }, kk.rarity)))]
      })
    }));

    function Ik(kk) {
      let {
        tickets: ek,
        oddsOpen: Ck,
        onToggleOdds: Xk
      } = kk;
      return (0, zk.jsxs)("div", {
        className: "SeasonPassLotteryTickets",
        children: [(0, zk.jsx)("div", {
          className: "SeasonPassLotteryTicketCounts",
          children: ek.map((kk => {
            let [ek, Ck] = kk;
            return (0, zk.jsxs)("span", {
              className: "SeasonPassLotteryTicketCount SmallTextBold",
              children: [Ck, " ", (0, zk.jsx)(rk.b, {
                tier: ek
              })]
            }, ek)
          }))
        }), (0, zk.jsx)(Ek, {
          open: Ck,
          onToggle: Xk
        })]
      })
    }

    function tk(kk) {
      let {
        tickets: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), Sk = (0, Xk.useMemo)((() => ek.map((kk => {
        let [ek] = kk;
        const Xk = function(kk) {
          const {
            enchantAtLevel: ek
          } = qk[kk].find((kk => void 0 !== kk.enchantAtLevel));
          return (0, lk.h)(ek).flatMap((kk => {
            let {
              item: ek,
              weight: Ck
            } = kk;
            return Ck > 0 ? [{
              levels: Rk[ek],
              probability: Ck
            }] : []
          }))
        }(ek).map((kk => {
          let {
            levels: ek,
            probability: Ck
          } = kk;
          return `${ek}\xa0(${Dk(Ck)})`
        }));
        return {
          rarity: ek,
          note: Ck("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
            odds: Xk.join(", ")
          }),
          items: bk(ek).map((kk => {
            let {
              loot: {
                item: ek,
                amount: Xk,
                enchantAtLevel: Sk
              },
              probability: Tk
            } = kk;
            const wk = void 0 === Sk ? ek : Ck("seasonPassCurrencies:smpLotteryEnchantedItem", {
              item: ek
            });
            return {
              name: 1 === Xk ? wk : Ck("seasonPassCurrencies:smpLotteryItemAmount", {
                item: wk,
                amount: Xk
              }),
              probability: Tk
            }
          }))
        }
      }))), [ek, Ck]);
      return (0, zk.jsx)(sk, {
        note: Ck("seasonPassCurrencies:smpLotteryOddsNote"),
        groups: Sk
      })
    }
    var Wk = Ck(5803),
      Hk = Ck(2856),
      vk = Ck(2278),
      mk = Ck(4702),
      Ok = Ck(2007),
      gk = Ck(7350),
      Nk = Ck(39810),
      Bk = Ck(5171),
      Fk = Ck(4181);

    function ke(kk) {
      let {
        reward: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), {
        userContext: Xk
      } = (0, Ak.b)(), Sk = (0, Fk.e)(), Tk = Xk.getOwnedCosmeticPacks(), wk = (0, dk.p)(ek);
      if ("cosmetic" !== ek.kind || null === ek.pack || !Tk.includes(ek.pack) || null === wk) return null;
      const ik = function(kk, ek, Ck) {
        if (0 === Object.keys(Ck.cosmetics).length) return null === Ck.emote ? null : (0, Bk.C)(kk).includes(Ck.emote) ? [] : [
          ["emote", (0, Bk.l)(kk, Ck.emote)]
        ];
        return (0, Bk.A)(kk, Ck.cosmetics, ek)
      }(Xk, Tk, wk);
      if (null === ik) return null;
      const Gk = 0 === ik.length;
      return (0, zk.jsxs)(Ok.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Gk,
        onClick: () => {
          (0, Nk.c)(Xk, ik), Sk()
        },
        children: [Gk && (0, zk.jsx)(Jk.c, {
          name: "check"
        }), Ck(Gk ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var ee = Ck(40294),
      Ce = Ck(40300),
      Xe = Ck(5809);

    function Se(kk) {
      let {
        reward: ek,
        rewardKey: Ck,
        tileState: Sk,
        claiming: Tk,
        hasHyperRank: wk,
        skipPrice: ik,
        confirmedSkipPrice: Gk,
        boostChoice: Yk,
        onClaim: dk,
        closePreview: uk,
        reopenPreview: Kk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: Pk
      } = (0, Vk.D)(), xk = (0, Hk.usePurchasesAllowed)(), [ck, Ak] = (0, Xk.useState)(!1), [yk, Rk] = (0, Xk.useState)(null), lk = (0, Xk.useRef)(!1), pk = (0, Xk.useRef)(!0), nk = (0, Xk.useRef)(Ck);
      nk.current = Ck;
      const {
        tier: fk
      } = Ck, Zk = (0, Xe.e)(ek);
      (0, Xk.useEffect)((() => (pk.current = !0, () => {
        pk.current = !1
      })), []), (0, Xk.useEffect)((() => {
        null === Gk || lk.current || (lk.current = !0, Ak(!0), (0, ee.c)(fk, Gk).then((kk => {
          pk.current ? (Ak(!1), Rk(kk)) : null !== kk && vk.i.showMessage({
            translationKey: kk
          })
        })))
      }), [Gk, fk]);
      return (0, zk.jsxs)(zk.Fragment, {
        children: [(0, zk.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Sk && (0, zk.jsx)(ke, {
            reward: ek
          }), "claimable" === Sk && (0, zk.jsx)(Ok.i, {
            loading: Tk,
            padDefaultFocus: !0,
            onClick: () => {
              dk(Yk ? "use" : void 0)
            },
            children: Qk(Yk ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== ik || ck) && (0, zk.jsx)(Ok.i, {
            className: "SeasonPassRewardPreviewSkip",
            loading: ck,
            padDefaultFocus: !0,
            onClick: () => {
              null !== ik && (async kk => {
                uk();
                const Ck = await (0, ee.b)(Qk, Pk.code, ek, fk, kk);
                Kk(Ck ? kk : null)
              })(ik)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${fk}:${ik}`
            },
            children: (0, zk.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Qk("seasonPass:skipToTier", {
                tier: fk
              }), (0, zk.jsx)("span", {
                children: "\xb7"
              }), (0, zk.jsx)(mk.e, {
                amount: null !== ik && void 0 !== ik ? ik : Gk
              })]
            })
          }), !wk && xk && (0, zk.jsxs)(Ok.o, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              uk(), (0, Ce.g)(`seasonPassLocked:${Zk}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: Zk
            },
            children: [(0, zk.jsx)(Uk.d, {}), " ", Qk("homePage:getHyperRank")]
          })]
        }), "claimable" === Sk && Yk && (0, zk.jsxs)(Lk.d, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: Tk,
          onClick: () => {
            const kk = Ck;
            dk("save").then((ek => {
              const Ck = nk.current;
              ek && pk.current && Ck.tier === kk.tier && Ck.track === kk.track && uk()
            }))
          },
          children: [(0, zk.jsx)(gk.b, {}), Qk("seasonPass:saveForLater")]
        }), null !== yk && (0, zk.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, zk.jsx)(Jk.c, {
            name: "triangle-exclamation"
          }), " ", Qk(yk)]
        })]
      })
    }
    var oe = Ck(5155),
      Te = Ck(5474);
    let we = null;

    function ie(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Ge((0, zk.jsx)(de, {
        reward: kk,
        rewardKey: ek,
        confirmedSkipPrice: Ck
      }))
    }

    function Ge(kk) {
      const ek = Yk.NotificationProvider.showCustomPopup({
        body: kk
      });
      we = ek, ek.getResult().finally((() => {
        we === ek && (we = null)
      }))
    }

    function Ve() {
      var kk;
      null === (kk = we) || void 0 === kk || kk.tearDownNotification()
    }
    const Ye = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function de(kk) {
      var ek;
      let {
        reward: Ck,
        rewardKey: Sk,
        confirmedSkipPrice: ik
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Yk
      } = (0, Vk.D)(), {
        userContext: xk
      } = (0, Ak.b)(), yk = (0, Kk.n)("listen"), Rk = "loaded" === yk.status ? yk.view : null, lk = (0, dk.r)(Ck), pk = (0, Xk.useMemo)((() => null === lk ? (0, dk.p)(Ck) : null), [Ck, lk]), {
        tier: nk,
        track: fk
      } = Sk, Zk = null !== Rk && nk === Rk.config.tierCount, ak = null !== (ek = null === Rk || void 0 === Rk ? void 0 : Rk.tileState(Sk)) && void 0 !== ek ? ek : null, qk = (0, Qk.e)((0, dk.l)(Ck)), bk = (0, oe.B)(), rk = (0, Xk.useMemo)((() => (0, dk.o)(Ck)), [Ck]), [Mk, jk] = (0, Xk.useState)(!1), Lk = Mk ? rk : null, hk = "superGemBonus" === Ck.kind && "claimed" === ak ? Ck.bundleSku : null, {
        bonuses: Dk,
        loading: Ek
      } = (0, Te.e)(null !== hk), sk = null === hk ? void 0 : Dk.get(hk), Hk = (null === sk || void 0 === sk ? void 0 : sk.track) === fk ? "held" : ak;
      return (0, zk.jsxs)("div", {
        className: Tk()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${fk}`, {
          SeasonPassRewardPreviewFinal: Zk,
          SeasonPassRewardPreviewLottery: null !== rk
        }),
        children: [(0, zk.jsx)(Pk.c, {
          children: (0, dk.j)(Ck, Gk, Yk.code)
        }), (0, zk.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, zk.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Gk("seasonPass:previewTier", {
              tier: nk
            })
          }), (0, zk.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === fk ? (0, zk.jsx)(Uk.d, {}) : (0, zk.jsx)(Jk.c, {
              name: "star"
            }), Gk("hyper" === fk ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), Zk && (0, zk.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Gk("seasonPass:finalReward")
          })]
        }), (0, zk.jsxs)("div", {
          className: Tk()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== qk.src
          }),
          style: null !== qk.src ? {
            "--previewGameArt": `url("${qk.src}")`
          } : void 0,
          children: [null !== lk && (0, zk.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, zk.jsx)(ck.b, {
              profileEffect: lk,
              name: xk.getPlayerName(),
              cosmetics: xk.getPlayerCosmetics()
            })
          }), null !== pk && (0, zk.jsx)(Qe, {
            outfit: pk
          }), null !== Lk && (0, zk.jsx)(tk, {
            tickets: Lk
          }), null === lk && null === pk && null === Lk && (0, zk.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, zk.jsx)(Wk.b, {
              reward: Ck
            })
          })]
        }), null !== rk && (0, zk.jsx)(Ik, {
          tickets: rk,
          oddsOpen: Mk,
          onToggleOdds: () => {
            jk(!Mk)
          }
        }), null !== Rk && null !== ak && "empty" !== ak && (0, zk.jsxs)(zk.Fragment, {
          children: [!Ek && null !== Hk && "empty" !== Hk && (0, zk.jsxs)("div", {
            className: Tk()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Hk}`),
            children: [(0, zk.jsx)(Jk.c, {
              name: Ye[Hk]
            }), ue(Gk, Rk, Sk, Hk, Ck)]
          }), (0, zk.jsx)(Se, {
            reward: Ck,
            rewardKey: Sk,
            tileState: ak,
            claiming: "loaded" === yk.status && yk.claimingKeys.has((0, uk.v)(Sk)),
            hasHyperRank: Rk.state.hasHyperRank,
            skipPrice: (0, uk.q)(Rk) && ("free" === fk || Rk.state.hasHyperRank) ? (0, wk.f)(Rk.config, Rk.state.xp, nk) : null,
            confirmedSkipPrice: ik,
            boostChoice: (0, uk.u)(Ck, Rk, bk),
            onClaim: kk => Kk.d.claim(Sk, kk),
            closePreview: Ve,
            reopenPreview: kk => {
              ie(Ck, Sk, kk)
            }
          })]
        })]
      })
    }

    function ue(kk, ek, Ck, Xk, Sk) {
      let {
        tier: Tk,
        track: wk
      } = Ck;
      const ik = "hyper" === wk && !ek.state.hasHyperRank;
      switch (Xk) {
        case "held":
          return "superGemBonus" === Sk.kind ? kk("superGemBonuses:previewHeld", {
            bonus: Sk.bonusGems.toLocaleString()
          }) : kk("seasonPass:claimed");
        case "claimed":
          return kk("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === Sk.kind ? kk("superGemBonuses:previewClaimable") : kk("seasonPass:previewClaimable");
        case "needsHyper":
          return kk("seasonPass:previewNeedsHyper");
        default:
          return (0, uk.q)(ek) ? kk(ik ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Tk
          }) : kk("seasonPass:seasonOver")
      }
    }

    function Ke(kk) {
      return void 0 !== kk && !((ek = kk).endsWith("_none") || ek === Gk.f);
      var ek
    }

    function Qe(kk) {
      let {
        outfit: ek,
        fallback: Ck
      } = kk;
      const {
        userContext: Sk
      } = (0, Ak.b)(), Tk = (0, Xk.useRef)(null), {
        previewEmote: wk,
        playEmote: Gk
      } = (0, yk.f)(), [Vk, Yk] = (0, Xk.useState)(!1), dk = ek.emote, uk = Ke(ek.cosmetics.cape) || Ke(ek.cosmetics.back) ? ik.d.showcase.yaw : null;
      return Vk && void 0 !== Ck ? Ck : (0, zk.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, zk.jsx)(xk.e, {
          ref: Tk,
          framing: "showcase",
          forcedCosmetics: ek.cosmetics,
          turntableFromYaw: uk,
          QG: wk.id,
          emotePlaySeq: wk.seq,
          onReady: () => {
            var kk, ek;
            null === (kk = Tk.current) || void 0 === kk || kk.resetCamera(), null === (ek = Tk.current) || void 0 === ek || ek.setAllCosmetics(Sk.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== dk && Gk(dk)
          },
          onSetupFailed: () => {
            Yk(!0)
          }
        })
      })
    }
  },
  40294: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => uk,
      c: () => Kk
    });
    Ck(5982);
    var Xk = Ck(62),
      Sk = Ck(2043),
      Tk = Ck(5246),
      wk = Ck(5771),
      ik = Ck(5093),
      Gk = Ck(5321),
      Vk = Ck(5803),
      Yk = Ck(1402);

    function dk(kk) {
      let {
        cancel: ek
      } = kk;
      const Ck = null === (0, ik.h)();
      return (0, Xk.useEffect)((() => {
        Ck && ek()
      }), [Ck]), null
    }

    function uk(kk, ek, Ck, Xk, Sk) {
      return (0, Gk.l)(kk("seasonPass:skipTitle"), (Sk => (0, Yk.jsxs)(Yk.Fragment, {
        children: [(0, Yk.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Yk.jsx)(Vk.b, {
            reward: Ck
          })
        }), (0, Yk.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Yk.jsx)("b", {
            children: kk("seasonPass:skipCardTitle", {
              tier: Xk
            })
          }), (0, Yk.jsx)("span", {
            children: kk("seasonPass:skipCardDetail", {
              reward: (0, wk.j)(Ck, kk, ek)
            })
          })]
        }), (0, Yk.jsx)(dk, {
          cancel: Sk
        })]
      })), Sk, "seasonPassSkip")
    }
    async function Kk(kk, ek) {
      const Ck = await ik.d.skipToTier(kk, ek);
      return Tk.premiumCurrencyWalletStore.refresh(), null === Ck && (0, Sk.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${kk}:${ek}`
      }), Ck
    }
  },
  39810: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      g: () => wk
    });
    var Xk = Ck(2756),
      Sk = Ck(2058);
    const Tk = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(kk, ek) {
        kk !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = kk;
        for (const [Xk, Sk] of ek) this.pending.set(Xk, Sk);
        if (null !== this.timer) return;
        const Ck = this.lastSentAt + 1100 - Date.now();
        Ck <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ck), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(kk) {
        const ek = Array.from(this.pending, (kk => {
          let [ek, Ck] = kk;
          return {
            CS: ek,
            XS: Ck
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Ck = ++this.sends;
        for (const {
            CS: Sk
          }
          of ek) this.latestSend.set(Sk, Ck);
        const Xk = kk => {
            for (const {
                CS: Xk
              }
              of ek) this.latestSend.get(Xk) === Ck && (kk ? this.unsaved.delete(Xk) : this.unsaved.set(Xk, Ck))
          },
          Tk = this.heldWaiters;
        this.heldWaiters = [];
        const wk = Sk.c.updateCosmetics(kk, ek).then((() => (Xk(!0), !0)), (kk => (console.error("Failed to update cosmetics", kk), Xk(!1), !1))),
          ik = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([ik, wk]).then((kk => {
          let [ek, Ck] = kk;
          return this.sendsInFlight--, ek && Ck
        })), this.inFlight.then((kk => {
          for (const ek of Tk) ek(kk)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(kk) {
        return [...this.unsaved.values()].some((ek => ek > kk))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((kk => {
          this.heldWaiters.push(kk)
        }))
      }
    };

    function wk() {
      const kk = Tk.sendCount;
      return {
        whenSaved: async () => {
          const ek = await Tk.whenSaved();
          return Tk.failedSince(kk) ? "failed" : ek ? "saved" : "unsaved"
        }
      }
    }

    function ik(kk, ek) {
      for (const [Ck, Xk] of ek) kk.setPlayerCosmetics(Ck, Xk);
      if (null === Xk.gameBridge.latest("connectedGame").websocketUrl) Tk.save(kk, ek);
      else
        for (const [Ck, Sk] of ek) Xk.gameBridge.send("updateMyCosmetic", {
          CS: Ck,
          XS: Sk
        })
    }
  },
  40101: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => uk,
      d: () => wk,
      h: () => dk,
      k: () => Vk,
      n: () => Gk
    });
    var Xk = Ck(156);
    const Sk = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Tk = {
        Damage: {
          translationKey: "enchantments:damageDescription"
        },
        "Attack Speed": {
          translationKey: "enchantments:attackSpeedDescription"
        },
        "Critical Damage": {
          translationKey: "enchantments:criticalDamageDescription"
        },
        Protection: {
          translationKey: "enchantments:protectionDescription"
        },
        Health: {
          translationKey: "enchantments:healthDescription"
        },
        "Health Regen": {
          translationKey: "enchantments:healthRegenDescription"
        },
        "Stomp Damage": {
          translationKey: "enchantments:stompDamageDescription"
        },
        "Knockback Resist": {
          translationKey: "enchantments:knockbackResistDescription"
        },
        "Arrow Speed": {
          translationKey: "enchantments:arrowSpeedDescription"
        },
        "Arrow Damage": {
          translationKey: "enchantments:arrowDamageDescription"
        },
        "Quick Charge": {
          translationKey: "enchantments:quickChargeDescription"
        },
        "Break Speed": {
          translationKey: "enchantments:breakSpeedDescription"
        },
        Momentum: {
          translationKey: "enchantments:momentumDescription"
        },
        "Mining Yield": {
          translationKey: "enchantments:miningYieldDescription"
        },
        "Farming Yield": {
          translationKey: "enchantments:farmingYieldDescription"
        },
        "Mining Aura": {
          translationKey: "enchantments:miningAuraDescription"
        },
        "Digging Aura": {
          translationKey: "enchantments:diggingAuraDescription"
        },
        "Lumber Aura": {
          translationKey: "enchantments:lumberAuraDescription"
        },
        "Farming Aura": {
          translationKey: "enchantments:farmingAuraDescription"
        },
        "Horizontal Knockback": {
          translationKey: "enchantments:horizontalKnockbackDescription"
        },
        "Vertical Knockback": {
          translationKey: "enchantments:verticalKnockbackDescription"
        },
        "Firecracker Cooldown": {
          translationKey: "enchantments:firecrackerCooldownDescription"
        },
        "Firecracker Boost": {
          translationKey: "enchantments:firecrackerBoostDescription"
        },
        "Gliding Speed": {
          translationKey: "enchantments:glidingSpeedDescription"
        }
      };

    function wk(kk) {
      var ek;
      return null !== (ek = Tk[kk]) && void 0 !== ek ? ek : {
        translationKey: ""
      }
    }
    const ik = {
      "Wood Enchanting Table": [{
        min: 1,
        max: 2
      }, {
        min: 3,
        max: 4
      }, {
        min: 5,
        max: 6
      }],
      "Stone Enchanting Table": [{
        min: 2,
        max: 4
      }, {
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 15
      }],
      "Iron Enchanting Table": [{
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 20
      }, {
        min: 21,
        max: 30
      }],
      "Gold Enchanting Table": [{
        min: 20,
        max: 30
      }, {
        min: 31,
        max: 40
      }, {
        min: 41,
        max: 50
      }],
      "Diamond Enchanting Table": [{
        min: 40,
        max: 50
      }, {
        min: 50,
        max: 70
      }, {
        min: 71,
        max: 80
      }]
    };

    function Gk(kk) {
      return Sk.includes(kk)
    }

    function Vk(kk) {
      var ek;
      return !0 === (null === kk || void 0 === kk || null === (ek = kk.customAttributes) || void 0 === ek ? void 0 : ek.cannotEnchant)
    }

    function Yk(kk) {
      const ek = Math.sin(kk / 80),
        Ck = kk => {
          if (kk <= 0) return 0;
          if (kk > 1) return 1;
          let ek = 0;
          const Ck = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Xk = 0; Xk < Ck.length; Xk++) {
            ek += (Xk % 2 === 0 ? 1 : -1) * Ck[Xk] * Math.pow(kk, 2 + Xk) / (2 + Xk)
          }
          return 72 * ek
        },
        Xk = .3 - .78 * ek,
        Sk = .5 - .78 * ek,
        Tk = .6 - .7 * ek,
        wk = .8 - .6 * ek;
      let ik = Ck(Xk),
        Gk = Ck(Sk) - ik,
        Vk = Ck(Tk) - Gk - ik,
        Yk = Ck(wk) - Vk - Gk - ik;
      Xk < .041 && (Gk /= 1 - ik, Vk /= 1 - ik, Yk /= 1 - ik, ik = 0), Sk < .041 && (ik /= 1 - Gk, Vk /= 1 - Gk, Yk /= 1 - Gk, Gk = 0), Tk < .041 && (ik /= 1 - Vk, Gk /= 1 - Vk, Yk /= 1 - Vk, Vk = 0), wk < .041 && (ik /= 1 - Yk, Gk /= 1 - Yk, Vk /= 1 - Yk, Yk = 0);
      return {
        commonProb: ik,
        uncommonProb: Gk,
        rareProb: Vk,
        epicProb: Yk,
        legendaryProb: 1 - (Yk + Vk + Gk + ik)
      }
    }

    function dk(kk) {
      const {
        commonProb: ek,
        uncommonProb: Ck,
        rareProb: Xk,
        epicProb: Sk,
        legendaryProb: Tk
      } = Yk(kk);
      return [{
        item: "Tier 1",
        weight: ek
      }, {
        item: "Tier 2",
        weight: Ck
      }, {
        item: "Tier 3",
        weight: Xk
      }, {
        item: "Tier 4",
        weight: Sk
      }, {
        item: "Tier 5",
        weight: Tk
      }]
    }

    function uk(kk, ek) {
      const {
        min: Ck,
        max: Sk
      } = ik[kk][ek], Tk = Xk.e.sampleUniformIntDistribution(Ck, Sk, "includeMax");
      return {
        ...Yk(Tk),
        level: Tk
      }
    }
  },
  40309: () => {},
  40316: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);