export const id = 146;
export const ids = [146];
export const modules = {
  7729: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Oe
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(638),
      Ne = Pe(1355),
      Qe = Pe(1702),
      Fe = Pe(2381),
      ge = Pe(1769),
      Ue = Pe(1272),
      Ke = Pe(1266),
      ke = Pe(1585),
      ie = Pe(7736),
      de = Pe(3416),
      me = Pe(1456);

    function Oe() {
      const {
        t: ee
      } = (0, Ne.A)(), {
        userContext: Me
      } = (0, Ue.c)(), Pe = (0, Ke.i)(), Be = ee((0, de.l)(Ee.f.id).nameKey), Oe = Me.getPlayerRanks().includes(Ee.f.rank);
      return (0, me.jsx)("div", {
        className: fe()("HyperRankWelcome AnimFadeInScaleUp", {
          StorePortrait: Pe
        }),
        children: (0, me.jsxs)("div", {
          className: "HyperRankWelcomeBody",
          children: [(0, me.jsx)(Fe.c, {
            className: "HyperRankWelcomeLogo"
          }), (0, me.jsx)("div", {
            className: "HyperRankWelcomeTitle FullyFancyText",
            children: ee("hyperRankWelcome:title", {
              rank: Be
            })
          }), !Oe && (0, me.jsxs)("div", {
            className: "HyperRankWelcomeWarning",
            children: [(0, me.jsx)(ke.c, {
              name: "circle-info"
            }), (0, me.jsx)("div", {
              children: ee("hyperRankWelcome:pending", {
                rank: Be
              })
            })]
          }), (0, me.jsx)(ie.e, {}), (0, me.jsx)(ge.LinkPreserveSearch, {
            to: "/",
            children: (0, me.jsx)(Qe.y, {
              className: "HyperRankWelcomeContinue",
              children: ee("general:continue")
            })
          })]
        })
      })
    }
  },
  7736: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => be,
      h: () => De
    });
    var Be = Pe(638),
      fe = Pe(1355),
      Ee = Pe(5159),
      Ne = Pe(1585),
      Qe = Pe(5166),
      Fe = Pe(7744),
      ge = Pe(1251),
      Ue = Pe.n(ge),
      Ke = Pe(59),
      ke = Pe(3186),
      ie = Pe(1456);

    function de(ee, Me, Pe) {
      return "times" === Me.unit ? ee("store:benefitTimes", {
        count: Pe
      }) : Pe.toLocaleString()
    }

    function me() {
      const {
        t: ee
      } = (0, fe.A)(), Me = function() {
        const [ee, Me] = (0, Ke.useState)(ke.m);
        return (0, Ke.useEffect)((() => (0, ke.n)(Me)), []), ee
      }(), Pe = (0, Ke.useRef)(null);
      return (0, Ke.useEffect)((() => {
        Me && function(ee) {
          var Me;
          let Pe = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.parentElement) && void 0 !== Me ? Me : null;
          for (; Pe && !(["auto", "scroll"].includes(getComputedStyle(Pe).overflowY) && Pe.scrollHeight > Pe.clientHeight + 1);) Pe = Pe.parentElement;
          if (!ee || !Pe) return;
          const Be = ee.getBoundingClientRect(),
            fe = Pe.getBoundingClientRect(),
            Ee = Pe.scrollTop + Be.top - fe.top - (Pe.clientHeight - Be.height) / 2;
          Pe.scrollTo({
            top: Ee,
            behavior: "smooth"
          })
        }(Pe.current)
      }), [Me]), (0, ie.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, ie.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: ee("store:benefitsTitle")
        }), (0, ie.jsx)("ul", {
          children: ke.e.map((Be => {
            const fe = Be.id === (null === Me || void 0 === Me ? void 0 : Me.id);
            return (0, ie.jsxs)("li", {
              ref: fe ? Pe : void 0,
              className: Ue()("HyperRankGameBenefit", {
                HyperRankGameBenefitFocused: fe
              }),
              children: [(0, ie.jsx)("span", {
                className: "HyperRankPerkIcon",
                children: (0, ie.jsx)(Ne.c, {
                  name: Be.icon
                })
              }), (0, ie.jsxs)("span", {
                className: "HyperRankGameBenefitText",
                children: [(0, ie.jsx)("b", {
                  children: ee(Be.nameKey)
                }), Be.whereKey && (0, ie.jsx)("small", {
                  children: ee(Be.whereKey)
                })]
              }), (0, ie.jsx)("span", {
                className: "HyperRankGameBenefitFree",
                children: de(ee, Be, Be.free)
              }), (0, ie.jsx)(Ne.c, {
                className: "HyperRankGameBenefitArrow",
                name: "arrow-right"
              }), (0, ie.jsx)("span", {
                className: "HyperRankGameBenefitHyper",
                children: de(ee, Be, Be.hyper)
              })]
            }, fe ? `${Be.id}-${Me.seq}` : Be.id)
          }))
        })]
      })
    }
    var Oe = Pe(7748),
      Re = Pe(3416);
    const ue = 4;

    function Ze(ee, Me) {
      return ee.tiers.flatMap((ee => {
        var Pe;
        return null !== (Pe = ee[Me]) && void 0 !== Pe ? Pe : []
      }))
    }

    function Se(ee) {
      const Me = Ze(ee, "hyper");
      return Me.filter((ee => "cosmetic" === ee.kind && !(0, Ee.G)(ee, Me)))
    }

    function re(ee, Me) {
      const Pe = Ze(ee, Me).find((ee => "xpBoost" === ee.kind));
      return "xpBoost" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) ? Pe.multiplier : null
    }

    function Ie(ee) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, ie.jsx)(Fe.f, {
          text: ee("store:colourfulNames")
        }),
        detail: ee("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: ee("store:perkCapes"),
        detail: ee("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: ee("store:perkNametag", {
          rank: ee((0, Re.l)(Be.f.id).nameKey)
        }),
        detail: ee("store:perkNametagDetail")
      }]
    }

    function De() {
      const {
        t: ee
      } = (0, fe.A)(), Me = ke.e.filter((ee => "homes" !== ee.id && "protectors" !== ee.id)).length, Pe = [{
        id: "gameLimits",
        icon: "house",
        title: ee("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: ee("store:perkBattlePassTrack")
      }, ...Ie(ee), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: ee("store:perkNoAdvertsAndMore", {
          count: Me
        })
      }];
      return (0, ie.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: Pe.map((ee => (0, ie.jsxs)("li", {
          children: [(0, ie.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, ie.jsx)(Ne.c, {
              name: ee.icon
            })
          }), ee.title]
        }, ee.id)))
      })
    }

    function be() {
      const {
        t: ee
      } = (0, fe.A)(), Me = [...Ie(ee), {
        id: "noAdverts",
        icon: "eye-slash",
        title: ee("store:perkNoAdverts"),
        detail: ee("store:perkNoAdvertsDetail")
      }];
      return (0, ie.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, ie.jsx)(me, {}), (0, ie.jsx)(ve, {}), Me.map((ee => (0, ie.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, ie.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, ie.jsx)(Ne.c, {
              name: ee.icon
            })
          }), (0, ie.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, ie.jsx)("b", {
              children: ee.title
            }), (0, ie.jsx)("small", {
              children: ee.detail
            })]
          })]
        }, ee.id)))]
      })
    }

    function ve() {
      const {
        t: ee,
        selectedLanguage: Me
      } = (0, fe.A)(), Pe = (0, Oe.f)(Date.now()), Be = Se(Pe), Fe = function(ee) {
        return Se(ee).filter((ee => null !== (0, Ee.y)(ee) || null !== (0, Ee.z)(ee))).reverse()
      }(Pe).slice(0, ue), ge = re(Pe, "hyper"), Ue = re(Pe, "free"), Ke = (0, fe.e)(Me.code, "store:battlePassTiersEnds", Pe.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, ie.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, ie.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, ie.jsx)(Ne.c, {
            name: "crown"
          })
        }), (0, ie.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, ie.jsx)("b", {
            children: ee("store:battlePassSeason", {
              season: (0, Ee.D)(ee, Pe.seasonId)
            })
          }), (0, ie.jsx)("small", {
            children: ee("store:battlePassTiersEnds", {
              tiers: Pe.tierCount,
              date: Ke
            })
          })]
        }), (0, ie.jsxs)("div", {
          className: "HyperRankBattlePassRewards",
          children: [(0, ie.jsx)("span", {
            className: "HyperRankBattlePassCount",
            children: 1 === Be.length ? ee("store:battlePassOneCosmetic") : ee("store:battlePassCosmetics", {
              count: Be.length
            })
          }), (0, ie.jsxs)("div", {
            className: "HyperRankBattlePassFeatured",
            children: [Fe.map((Me => (0, ie.jsx)("span", {
              className: "HyperRankBattlePassReward",
              title: (0, Ee.n)(Me, ee),
              children: (0, ie.jsx)(Qe.b, {
                reward: Me
              })
            }, Me.id))), Be.length > Fe.length && (0, ie.jsx)("span", {
              className: "HyperRankBattlePassReward HyperRankBattlePassMore",
              children: ee("store:battlePassMore", {
                count: Be.length - Fe.length
              })
            })]
          })]
        }), (0, ie.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== ge && null !== Ue && (0, ie.jsxs)("li", {
            children: [(0, ie.jsx)(Ne.c, {
              name: "angles-up"
            }), ee("store:battlePassXp", {
              multiplier: ge,
              freeMultiplier: Ue
            })]
          }), (0, ie.jsxs)("li", {
            children: [(0, ie.jsx)(Ne.c, {
              name: "lock-open"
            }), ee("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  7744: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ge,
      f: () => we,
      h: () => Xe,
      i: () => oe,
      l: () => ae
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(651),
      Qe = Pe(1814),
      Fe = Pe(3419),
      ge = Pe(1355),
      Ue = Pe(3386),
      Ke = Pe(1702),
      ke = Pe(4286),
      ie = Pe(3491),
      de = Pe(3201),
      me = Pe(1585),
      Oe = Pe(3266),
      Re = Pe(3832),
      ue = Pe(5009),
      Ze = Pe(4171),
      Se = Pe(3206),
      re = Pe(4517),
      Ie = Pe(4526),
      De = Pe(4481),
      be = Pe(4470),
      ve = Pe(3416),
      ne = Pe(1456);
    const Ae = [Ne.q.yellow, Ne.q.green, Ne.q.aqua, Ne.q.blue, Ne.q.purple, Ne.q.red];

    function ae(ee) {
      return "needsRecipient" === ee || "lookingUp" === ee || "gift" === ee || "recipientOwns" === ee || "recipientSharesOwned" === ee || "recipientSubscribed" === ee
    }

    function oe(ee) {
      const {
        onKeyDown: Me,
        ...Pe
      } = (0, Ke.ab)();
      return {
        ...Pe,
        "aria-label": ee,
        onKeyDown: ee => {
          ee.target === ee.currentTarget && (null === Me || void 0 === Me || Me(ee))
        }
      }
    }

    function we(ee) {
      let {
        text: Me
      } = ee;
      return (0, ne.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(Me).map(((ee, Me) => (0, ne.jsx)("span", {
          style: {
            color: Ae[Me % Ae.length]
          },
          children: ee
        }, Me)))
      })
    }
    const Je = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function Xe(ee) {
      let {
        state: Me,
        item: Pe,
        price: Be,
        busy: fe,
        highlight: Ne = !1,
        secondary: Qe = !1,
        onAct: Fe,
        onNeedRecipient: ke,
        onLogin: de
      } = ee;
      const {
        t: Re
      } = (0, ge.A)(), ue = "superRank" === Pe ? (0, ve.t)(Date.now()).product.days : null, Ze = "superRank" === Pe && "hyper" === (0, ve.s)(Date.now()).look ? Ke.y : Ke.o, Se = Qe ? Ke.k : Ze, re = ee => null === ue ? Re(ee ? "general:gift" : "general:buy") : Re(ee ? "store:giftDays" : "store:buyDays", {
        days: ue
      }), Ie = (ee, Me) => {
        const Pe = (0, ne.jsxs)(ne.Fragment, {
          children: [null === ee && (0, ne.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== ee && (0, ne.jsx)("span", {
            className: "StoreCtaLabel",
            title: ee,
            children: ee
          })]
        });
        return null !== ue ? (0, ne.jsxs)(ne.Fragment, {
          children: [Me && (0, ne.jsx)("span", {
            className: "StoreCtaIcon",
            children: Me
          }), Pe, (0, ne.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, ne.jsx)(ie.b, {
              amount: Be
            })]
          })]
        }) : (0, ne.jsxs)(ne.Fragment, {
          children: [(0, ne.jsxs)("span", {
            className: "StoreCtaLead",
            children: [Pe, "\xb7"]
          }), (0, ne.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [Me, (0, ne.jsx)(ie.b, {
              amount: Be
            })]
          })]
        })
      };
      let De;
      switch (Me) {
        case "pending":
          De = (0, ne.jsx)(Ze, {
            className: "StoreCtaButton",
            disabled: !0,
            children: Ie(null)
          });
          break;
        case "login":
          De = (0, ne.jsx)(Se, {
            className: "StoreCtaButton",
            onClick: de,
            children: Ie(re(!1))
          });
          break;
        case "owned":
          De = (0, ne.jsx)(Ke.k, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, Ue.d)("store")
            },
            children: (0, ne.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, ne.jsx)(me.c, {
                name: "shirt"
              }), " ", Re("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          De = (0, ne.jsx)(Ze, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, ne.jsx)("span", {
              className: "StoreCtaLabel",
              children: Re(Je[Me])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          De = (0, ne.jsx)(Ze, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === Me || null === Be,
            loading: "lookingUp" === Me || fe,
            onClick: Fe,
            analyticsClick: {
              id: "store.gift",
              value: Pe
            },
            children: Ie(re(!0), Oe.b)
          });
          break;
        case "buy":
        case "recharge":
          De = (0, ne.jsx)(Se, {
            className: "StoreCtaButton",
            loading: fe,
            disabled: null === Be,
            onClick: Fe,
            analyticsClick: {
              id: "store.buy",
              value: Pe
            },
            children: Ie(re(!1))
          })
      }
      return (0, ne.jsx)("div", {
        className: Ee()("StoreCta", {
          StoreCtaHighlight: Ne,
          StoreCtaLabelFirst: null !== ue
        }),
        onClick: ee => {
          ee.stopPropagation(), "needsRecipient" === Me && ke()
        },
        children: De
      })
    }
    const le = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function Ge(ee) {
      var Me;
      let {
        pack: Pe,
        state: fe,
        busy: Ne,
        onOpen: Ue,
        onAct: Ke,
        onNeedRecipient: ie,
        onLogin: Oe
      } = ee;
      const {
        t: ve
      } = (0, ge.A)(), Ae = Qe.e[Pe], we = ke.j[Pe], Je = (0, de.s)(Pe), Ge = (0, Be.useRef)(null);
      (0, re.m)(Pe, Ge);
      const Ve = ae(fe),
        ye = null !== (Me = Ae.displayName) && void 0 !== Me ? Me : Pe,
        Le = (0, ue.e)((() => {
          (0, Re.d)();
          const ee = (0, re.g)(Pe);
          void 0 !== ee && (0, Se.g)((0, re.c)(ee))
        })),
        [Ce] = (0, Be.useState)(Ze.d);
      return (0, ne.jsxs)("div", {
        className: Ee()("StoreTile StorePackTile", le[Ae.tier], {
          StorePackTileOwned: "owned" === fe,
          StorePackTileRecipientOwns: "recipientOwns" === fe,
          StoreTileGift: Ve
        }),
        ...oe(ye),
        ref: Ge,
        "data-store-item": Pe,
        onClick: Ue,
        onPointerMove: ee => {
          "mouse" !== ee.pointerType || 0 === ee.movementX && 0 === ee.movementY || Ce || Le.start()
        },
        onPointerLeave: Le.cancel,
        children: [we && (0, ne.jsx)(we, {
          simple: !0
        }), (0, ne.jsx)("div", {
          className: "StorePackCharacters",
          children: Je.map((ee => (0, ne.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,de.l)(ee)})`
            }
          }, ee)))
        }), (0, ne.jsx)("div", {
          className: "StoreTileScrim"
        }), Ve && (0, ne.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, ne.jsx)(be.d, {
          pack: Pe,
          className: Ee()({
            PackAnimatedBadgeBesideRibbon: Ve
          })
        }), (0, ne.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, ne.jsx)("div", {
            className: "StoreTileTitle",
            children: ye
          }), (0, ne.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, ne.jsx)(Ie.c, {
              tier: Ae.tier
            }), " \xb7 ", (0, De.b)(ve, Pe), "owned" === fe && (0, ne.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, ne.jsx)(me.c, {
                name: "check"
              }), " ", ve("general:owned")]
            })]
          }), (0, ne.jsx)(Xe, {
            state: fe,
            item: Pe,
            price: (0, Fe.f)(Pe),
            busy: Ne,
            onAct: Ke,
            onNeedRecipient: ie,
            onLogin: Oe
          })]
        })]
      })
    }
  },
  7748: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Fe,
      f: () => Qe
    });
    var Be = Pe(1826),
      fe = Pe(638),
      Ee = Pe(5159);
    const Ne = ["snowmanSet", "skis", "reindeerPet"];

    function Qe(ee) {
      var Me;
      return null !== (Me = (0, Be.f)(ee)) && void 0 !== Me ? Me : Be.i[Be.i.length - 1]
    }

    function Fe() {
      const ee = Qe(Date.now()),
        Me = {};
      let Pe = 0;
      for (const fe of ee.tiers) {
        const ee = fe.hyper;
        var Be;
        if ("cosmetic" === (null === ee || void 0 === ee ? void 0 : ee.kind) && Ne.includes(ee.id)) Object.assign(Me, null === (Be = (0, Ee.u)(ee)) || void 0 === Be ? void 0 : Be.cosmetics), Pe++
      }
      return Pe < Ne.length && console.warn(`Hyper Rank's character wears ${Pe} of its ${Ne.length} rewards: ${ee.seasonId} lacks the others`), {
        ...Me,
        cape: fe.f.cape
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);