export const id = 146;
export const ids = [146];
export const modules = {
  7870: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => ZF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(619),
      WF = pF(1314),
      tF = pF(1665),
      KF = pF(2301),
      zF = pF(1730),
      CF = pF(1247),
      qF = pF(1239),
      gF = pF(1550),
      iF = pF(7879),
      lF = pF(3412),
      sF = pF(1429);

    function ZF() {
      const {
        t: FF
      } = (0, WF.C)(), {
        userContext: jF
      } = (0, CF.c)(), pF = (0, qF.g)(), HF = FF((0, lF.j)(vF.h.id).nameKey), ZF = jF.getPlayerRanks().includes(vF.h.rank);
      return (0, sF.jsx)("div", {
        className: oF()("HyperRankWelcome AnimFadeInScaleUp", {
          StorePortrait: pF
        }),
        children: (0, sF.jsxs)("div", {
          className: "HyperRankWelcomeBody",
          children: [(0, sF.jsx)(KF.e, {
            className: "HyperRankWelcomeLogo"
          }), (0, sF.jsx)("div", {
            className: "HyperRankWelcomeTitle FullyFancyText",
            children: FF("hyperRankWelcome:title", {
              rank: HF
            })
          }), !ZF && (0, sF.jsxs)("div", {
            className: "HyperRankWelcomeWarning",
            children: [(0, sF.jsx)(gF.e, {
              name: "circle-info"
            }), (0, sF.jsx)("div", {
              children: FF("hyperRankWelcome:pending", {
                rank: HF
              })
            })]
          }), (0, sF.jsx)(iF.e, {}), (0, sF.jsx)(zF.LinkPreserveSearch, {
            to: "/",
            children: (0, sF.jsx)(tF.q, {
              className: "HyperRankWelcomeContinue",
              children: FF("general:continue")
            })
          })]
        })
      })
    }
  },
  7879: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => YF,
      i: () => OF
    });
    var HF = pF(619),
      oF = pF(1314),
      vF = pF(5303),
      WF = pF(1550),
      tF = pF(5310),
      KF = pF(7887),
      zF = pF(1233),
      CF = pF.n(zF),
      qF = pF(51),
      gF = pF(3160),
      iF = pF(1429);

    function lF(FF, jF, pF) {
      return "times" === jF.unit ? FF("store:benefitTimes", {
        count: pF
      }) : pF.toLocaleString()
    }

    function sF() {
      const {
        t: FF
      } = (0, oF.C)(), jF = function() {
        const [FF, jF] = (0, qF.useState)(gF.i);
        return (0, qF.useEffect)((() => (0, gF.k)(jF)), []), FF
      }(), pF = (0, qF.useRef)(null);
      return (0, qF.useEffect)((() => {
        jF && function(FF) {
          var jF;
          let pF = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.parentElement) && void 0 !== jF ? jF : null;
          for (; pF && !(["auto", "scroll"].includes(getComputedStyle(pF).overflowY) && pF.scrollHeight > pF.clientHeight + 1);) pF = pF.parentElement;
          if (!FF || !pF) return;
          const HF = FF.getBoundingClientRect(),
            oF = pF.getBoundingClientRect(),
            vF = pF.scrollTop + HF.top - oF.top - (pF.clientHeight - HF.height) / 2;
          pF.scrollTo({
            top: vF,
            behavior: "smooth"
          })
        }(pF.current)
      }), [jF]), (0, iF.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, iF.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: FF("store:benefitsTitle")
        }), (0, iF.jsx)("ul", {
          children: gF.b.map((HF => {
            const oF = HF.id === (null === jF || void 0 === jF ? void 0 : jF.id);
            return (0, iF.jsxs)("li", {
              ref: oF ? pF : void 0,
              className: CF()("HyperRankGameBenefit", {
                HyperRankGameBenefitFocused: oF
              }),
              children: [(0, iF.jsx)("span", {
                className: "HyperRankPerkIcon",
                children: (0, iF.jsx)(WF.e, {
                  name: HF.icon
                })
              }), (0, iF.jsxs)("span", {
                className: "HyperRankGameBenefitText",
                children: [(0, iF.jsx)("b", {
                  children: FF(HF.nameKey)
                }), HF.whereKey && (0, iF.jsx)("small", {
                  children: FF(HF.whereKey)
                })]
              }), (0, iF.jsx)("span", {
                className: "HyperRankGameBenefitFree",
                children: lF(FF, HF, HF.free)
              }), (0, iF.jsx)(WF.e, {
                className: "HyperRankGameBenefitArrow",
                name: "arrow-right"
              }), (0, iF.jsx)("span", {
                className: "HyperRankGameBenefitHyper",
                children: lF(FF, HF, HF.hyper)
              })]
            }, oF ? `${HF.id}-${jF.seq}` : HF.id)
          }))
        })]
      })
    }
    var ZF = pF(7892),
      yF = pF(3412);
    const JF = 4;

    function RF(FF, jF) {
      return FF.tiers.flatMap((FF => {
        var pF;
        return null !== (pF = FF[jF]) && void 0 !== pF ? pF : []
      }))
    }

    function DF(FF) {
      const jF = RF(FF, "hyper");
      return jF.filter((FF => "cosmetic" === FF.kind && !(0, vF.E)(FF, jF)))
    }

    function hF(FF, jF) {
      const pF = RF(FF, jF).find((FF => "xpBoost" === FF.kind));
      return "xpBoost" === (null === pF || void 0 === pF ? void 0 : pF.kind) ? pF.multiplier : null
    }

    function bF(FF) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, iF.jsx)(KF.f, {
          text: FF("store:colourfulNames")
        }),
        detail: FF("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: FF("store:perkCapes"),
        detail: FF("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: FF("store:perkNametag", {
          rank: FF((0, yF.j)(HF.h.id).nameKey)
        }),
        detail: FF("store:perkNametagDetail")
      }]
    }

    function OF() {
      const {
        t: FF
      } = (0, oF.C)(), jF = gF.b.filter((FF => "homes" !== FF.id && "protectors" !== FF.id)).length, pF = [{
        id: "gameLimits",
        icon: "house",
        title: FF("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: FF("store:perkBattlePassTrack")
      }, ...bF(FF), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: FF("store:perkNoAdvertsAndMore", {
          count: jF
        })
      }];
      return (0, iF.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: pF.map((FF => (0, iF.jsxs)("li", {
          children: [(0, iF.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, iF.jsx)(WF.e, {
              name: FF.icon
            })
          }), FF.title]
        }, FF.id)))
      })
    }

    function YF() {
      const {
        t: FF
      } = (0, oF.C)(), jF = [...bF(FF), {
        id: "noAdverts",
        icon: "eye-slash",
        title: FF("store:perkNoAdverts"),
        detail: FF("store:perkNoAdvertsDetail")
      }];
      return (0, iF.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, iF.jsx)(sF, {}), (0, iF.jsx)(XF, {}), jF.map((FF => (0, iF.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, iF.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, iF.jsx)(WF.e, {
              name: FF.icon
            })
          }), (0, iF.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, iF.jsx)("b", {
              children: FF.title
            }), (0, iF.jsx)("small", {
              children: FF.detail
            })]
          })]
        }, FF.id)))]
      })
    }

    function XF() {
      const {
        t: FF,
        selectedLanguage: jF
      } = (0, oF.C)(), pF = (0, ZF.g)(Date.now()), HF = DF(pF), KF = function(FF) {
        return DF(FF).filter((FF => null !== (0, vF.y)(FF) || null !== (0, vF.A)(FF))).reverse()
      }(pF).slice(0, JF), zF = hF(pF, "hyper"), CF = hF(pF, "free"), qF = (0, oF.g)(jF.code, "store:battlePassTiersEnds", pF.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, iF.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, iF.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, iF.jsx)(WF.e, {
            name: "crown"
          })
        }), (0, iF.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, iF.jsx)("b", {
            children: FF("store:battlePassSeason", {
              season: (0, vF.B)(FF, pF.seasonId)
            })
          }), (0, iF.jsx)("small", {
            children: FF("store:battlePassTiersEnds", {
              tiers: pF.tierCount,
              date: qF
            })
          })]
        }), (0, iF.jsxs)("div", {
          className: "HyperRankBattlePassRewards",
          children: [(0, iF.jsx)("span", {
            className: "HyperRankBattlePassCount",
            children: 1 === HF.length ? FF("store:battlePassOneCosmetic") : FF("store:battlePassCosmetics", {
              count: HF.length
            })
          }), (0, iF.jsxs)("div", {
            className: "HyperRankBattlePassFeatured",
            children: [KF.map((jF => (0, iF.jsx)("span", {
              className: "HyperRankBattlePassReward",
              title: (0, vF.k)(jF, FF),
              children: (0, iF.jsx)(tF.e, {
                reward: jF
              })
            }, jF.id))), HF.length > KF.length && (0, iF.jsx)("span", {
              className: "HyperRankBattlePassReward HyperRankBattlePassMore",
              children: FF("store:battlePassMore", {
                count: HF.length - KF.length
              })
            })]
          })]
        }), (0, iF.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== zF && null !== CF && (0, iF.jsxs)("li", {
            children: [(0, iF.jsx)(WF.e, {
              name: "angles-up"
            }), FF("store:battlePassXp", {
              multiplier: zF,
              freeMultiplier: CF
            })]
          }), (0, iF.jsxs)("li", {
            children: [(0, iF.jsx)(WF.e, {
              name: "lock-open"
            }), FF("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  7887: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => aF,
      f: () => TF,
      i: () => xF,
      l: () => MF,
      n: () => IF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(632),
      tF = pF(1775),
      KF = pF(3414),
      zF = pF(1314),
      CF = pF(3393),
      qF = pF(1665),
      gF = pF(4362),
      iF = pF(3492),
      lF = pF(3173),
      sF = pF(1550),
      ZF = pF(3251),
      yF = pF(3861),
      JF = pF(5163),
      RF = pF(4231),
      DF = pF(3177),
      hF = pF(4575),
      bF = pF(4582),
      OF = pF(4538),
      YF = pF(4530),
      XF = pF(3412),
      QF = pF(1429);
    const mF = [WF.w.yellow, WF.w.green, WF.w.aqua, WF.w.blue, WF.w.purple, WF.w.red];

    function IF(FF) {
      return "needsRecipient" === FF || "lookingUp" === FF || "gift" === FF || "recipientOwns" === FF || "recipientSharesOwned" === FF || "recipientSubscribed" === FF
    }

    function MF(FF) {
      const {
        onKeyDown: jF,
        ...pF
      } = (0, qF.U)();
      return {
        ...pF,
        "aria-label": FF,
        onKeyDown: FF => {
          FF.target === FF.currentTarget && (null === jF || void 0 === jF || jF(FF))
        }
      }
    }

    function TF(FF) {
      let {
        text: jF
      } = FF;
      return (0, QF.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(jF).map(((FF, jF) => (0, QF.jsx)("span", {
          style: {
            color: mF[jF % mF.length]
          },
          children: FF
        }, jF)))
      })
    }
    const LF = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function xF(FF) {
      let {
        state: jF,
        item: pF,
        price: HF,
        busy: oF,
        highlight: WF = !1,
        secondary: tF = !1,
        onAct: KF,
        onNeedRecipient: gF,
        onLogin: lF
      } = FF;
      const {
        t: yF
      } = (0, zF.C)(), JF = "superRank" === pF ? (0, XF.o)(Date.now()).product.days : null, RF = "superRank" === pF && "hyper" === (0, XF.n)(Date.now()).look ? qF.q : qF.l, DF = tF ? qF.g : RF, hF = FF => null === JF ? yF(FF ? "general:gift" : "general:buy") : yF(FF ? "store:giftDays" : "store:buyDays", {
        days: JF
      }), bF = (FF, jF) => {
        const pF = (0, QF.jsxs)(QF.Fragment, {
          children: [null === FF && (0, QF.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== FF && (0, QF.jsx)("span", {
            className: "StoreCtaLabel",
            title: FF,
            children: FF
          })]
        });
        return null !== JF ? (0, QF.jsxs)(QF.Fragment, {
          children: [jF && (0, QF.jsx)("span", {
            className: "StoreCtaIcon",
            children: jF
          }), pF, (0, QF.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, QF.jsx)(iF.c, {
              amount: HF
            })]
          })]
        }) : (0, QF.jsxs)(QF.Fragment, {
          children: [(0, QF.jsxs)("span", {
            className: "StoreCtaLead",
            children: [pF, "\xb7"]
          }), (0, QF.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [jF, (0, QF.jsx)(iF.c, {
              amount: HF
            })]
          })]
        })
      };
      let OF;
      switch (jF) {
        case "pending":
          OF = (0, QF.jsx)(RF, {
            className: "StoreCtaButton",
            disabled: !0,
            children: bF(null)
          });
          break;
        case "login":
          OF = (0, QF.jsx)(DF, {
            className: "StoreCtaButton",
            onClick: lF,
            children: bF(hF(!1))
          });
          break;
        case "owned":
          OF = (0, QF.jsx)(qF.g, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, CF.b)("store")
            },
            children: (0, QF.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, QF.jsx)(sF.e, {
                name: "shirt"
              }), " ", yF("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          OF = (0, QF.jsx)(RF, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, QF.jsx)("span", {
              className: "StoreCtaLabel",
              children: yF(LF[jF])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          OF = (0, QF.jsx)(RF, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === jF || null === HF,
            loading: "lookingUp" === jF || oF,
            onClick: KF,
            analyticsClick: {
              id: "store.gift",
              value: pF
            },
            children: bF(hF(!0), ZF.d)
          });
          break;
        case "buy":
        case "recharge":
          OF = (0, QF.jsx)(DF, {
            className: "StoreCtaButton",
            loading: oF,
            disabled: null === HF,
            onClick: KF,
            analyticsClick: {
              id: "store.buy",
              value: pF
            },
            children: bF(hF(!1))
          })
      }
      return (0, QF.jsx)("div", {
        className: vF()("StoreCta", {
          StoreCtaHighlight: WF,
          StoreCtaLabelFirst: null !== JF
        }),
        onClick: FF => {
          FF.stopPropagation(), "needsRecipient" === jF && gF()
        },
        children: OF
      })
    }
    const fF = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function aF(FF) {
      var jF;
      let {
        pack: pF,
        state: oF,
        busy: WF,
        onOpen: CF,
        onAct: qF,
        onNeedRecipient: iF,
        onLogin: ZF
      } = FF;
      const {
        t: XF
      } = (0, zF.C)(), mF = tF.c[pF], TF = gF.k[pF], LF = (0, lF.p)(pF), aF = (0, HF.useRef)(null);
      (0, hF.k)(pF, aF);
      const VF = IF(oF),
        EF = null !== (jF = mF.displayName) && void 0 !== jF ? jF : pF,
        dF = (0, JF.b)((() => {
          (0, yF.g)();
          const FF = (0, hF.f)(pF);
          void 0 !== FF && (0, DF.g)((0, hF.c)(FF))
        })),
        [nF] = (0, HF.useState)(RF.k);
      return (0, QF.jsxs)("div", {
        className: vF()("StoreTile StorePackTile", fF[mF.tier], {
          StorePackTileOwned: "owned" === oF,
          StorePackTileRecipientOwns: "recipientOwns" === oF,
          StoreTileGift: VF
        }),
        ...MF(EF),
        ref: aF,
        "data-store-item": pF,
        onClick: CF,
        onPointerMove: FF => {
          "mouse" !== FF.pointerType || 0 === FF.movementX && 0 === FF.movementY || nF || dF.start()
        },
        onPointerLeave: dF.cancel,
        children: [TF && (0, QF.jsx)(TF, {
          simple: !0
        }), (0, QF.jsx)("div", {
          className: "StorePackCharacters",
          children: LF.map((FF => (0, QF.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,lF.j)(FF)})`
            }
          }, FF)))
        }), (0, QF.jsx)("div", {
          className: "StoreTileScrim"
        }), VF && (0, QF.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, QF.jsx)(YF.d, {
          pack: pF,
          className: vF()({
            PackAnimatedBadgeBesideRibbon: VF
          })
        }), (0, QF.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, QF.jsx)("div", {
            className: "StoreTileTitle",
            children: EF
          }), (0, QF.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, QF.jsx)(bF.d, {
              tier: mF.tier
            }), " \xb7 ", (0, OF.c)(XF, pF), "owned" === oF && (0, QF.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, QF.jsx)(sF.e, {
                name: "check"
              }), " ", XF("general:owned")]
            })]
          }), (0, QF.jsx)(xF, {
            state: oF,
            item: pF,
            price: (0, KF.i)(pF),
            busy: WF,
            onAct: qF,
            onNeedRecipient: iF,
            onLogin: ZF
          })]
        })]
      })
    }
  },
  7892: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      g: () => tF
    });
    var HF = pF(1784),
      oF = pF(619),
      vF = pF(5303);
    const WF = ["snowmanSet", "skis", "reindeerPet"];

    function tF(FF) {
      var jF;
      return null !== (jF = (0, HF.k)(FF)) && void 0 !== jF ? jF : HF.p[HF.p.length - 1]
    }

    function KF() {
      const FF = tF(Date.now()),
        jF = {};
      let pF = 0;
      for (const oF of FF.tiers) {
        const FF = oF.hyper;
        var HF;
        if ("cosmetic" === (null === FF || void 0 === FF ? void 0 : FF.kind) && WF.includes(FF.id)) Object.assign(jF, null === (HF = (0, vF.v)(FF)) || void 0 === HF ? void 0 : HF.cosmetics), pF++
      }
      return pF < WF.length && console.warn(`Hyper Rank's character wears ${pF} of its ${WF.length} rewards: ${FF.seasonId} lacks the others`), {
        ...jF,
        cape: oF.h.cape
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);