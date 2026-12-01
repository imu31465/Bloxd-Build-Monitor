export const id = 147;
export const ids = [147];
export const modules = {
  7820: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => fr,
      g: () => lr
    });
    var pr = tr(646),
      sr = tr(1317),
      Kr = tr(5281),
      Cr = tr(1554),
      br = tr(5287),
      kr = tr(7827),
      Sr = tr(1218),
      Rr = tr.n(Sr),
      Nr = tr(72),
      yr = tr(3227),
      qr = tr(1423);

    function Br(rr, Lr, tr) {
      return "times" === Lr.unit ? rr("store:benefitTimes", {
        count: tr
      }) : tr.toLocaleString()
    }
    const ar = {
      survival: {
        titleKey: "store:benefitGroupSurvival"
      },
      smp: {
        titleKey: "store:benefitGroupSmp",
        alsoKey: "store:benefitGroupSmpAlso"
      },
      other: {}
    };

    function er() {
      const {
        t: rr
      } = (0, sr.z)(), Lr = function() {
        const [rr, Lr] = (0, Nr.useState)(yr.r);
        return (0, Nr.useEffect)((() => (0, yr.t)(Lr)), []), rr
      }(), tr = (0, Nr.useRef)(null);
      return (0, Nr.useEffect)((() => {
        Lr && function(rr) {
          var Lr;
          let tr = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.parentElement) && void 0 !== Lr ? Lr : null;
          for (; tr && !(["auto", "scroll"].includes(getComputedStyle(tr).overflowY) && tr.scrollHeight > tr.clientHeight + 1);) tr = tr.parentElement;
          if (!rr || !tr) return;
          const pr = rr.getBoundingClientRect(),
            sr = tr.getBoundingClientRect(),
            Kr = tr.scrollTop + pr.top - sr.top - (tr.clientHeight - pr.height) / 2;
          tr.scrollTo({
            top: Kr,
            behavior: "smooth"
          })
        }(tr.current)
      }), [Lr]), (0, qr.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, qr.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: rr("store:benefitsTitle")
        }), (0, qr.jsx)("div", {
          className: "HyperRankGameBenefitGroups",
          children: yr.e.map((pr => {
            const {
              titleKey: sr,
              alsoKey: Kr
            } = ar[pr];
            return (0, qr.jsxs)("section", {
              "data-group": pr,
              className: Rr()("HyperRankGameBenefitGroup", {
                HyperRankGameBenefitGroupWide: !sr
              }),
              children: [sr && (0, qr.jsxs)("h4", {
                className: "HyperRankGameBenefitGroupTitle",
                children: [rr(sr), Kr && (0, qr.jsx)("small", {
                  children: rr(Kr)
                })]
              }), (0, qr.jsx)("ul", {
                children: yr.i.filter((rr => rr.group === pr)).map((pr => {
                  const sr = pr.id === (null === Lr || void 0 === Lr ? void 0 : Lr.id);
                  return (0, qr.jsxs)("li", {
                    ref: sr ? tr : void 0,
                    className: Rr()("HyperRankGameBenefit", {
                      HyperRankGameBenefitFocused: sr
                    }),
                    children: [(0, qr.jsx)("span", {
                      className: "HyperRankPerkIcon",
                      children: (0, qr.jsx)(Cr.d, {
                        name: pr.icon
                      })
                    }), (0, qr.jsxs)("span", {
                      className: "HyperRankGameBenefitText",
                      children: [(0, qr.jsx)("b", {
                        children: rr(pr.nameKey)
                      }), pr.whereKey && (0, qr.jsx)("small", {
                        children: rr(pr.whereKey)
                      })]
                    }), (0, qr.jsx)("span", {
                      className: "HyperRankGameBenefitFree",
                      children: Br(rr, pr, pr.free)
                    }), (0, qr.jsx)(Cr.d, {
                      className: "HyperRankGameBenefitArrow",
                      name: "arrow-right"
                    }), (0, qr.jsx)("span", {
                      className: "HyperRankGameBenefitHyper",
                      children: Br(rr, pr, pr.hyper)
                    })]
                  }, sr ? `${pr.id}-${Lr.seq}` : pr.id)
                }))
              })]
            }, pr)
          }))
        })]
      })
    }
    var Zr = tr(7832),
      vr = tr(3489);
    const wr = 4;

    function xr(rr, Lr) {
      return rr.tiers.flatMap((rr => {
        var tr;
        return null !== (tr = rr[Lr]) && void 0 !== tr ? tr : []
      }))
    }

    function jr(rr) {
      const Lr = xr(rr, "hyper");
      return Lr.filter((rr => "cosmetic" === rr.kind && !(0, Kr.C)(rr, Lr)))
    }

    function gr(rr, Lr) {
      const tr = xr(rr, Lr).find((rr => "xpBoost" === rr.kind));
      return "xpBoost" === (null === tr || void 0 === tr ? void 0 : tr.kind) ? tr.multiplier : null
    }

    function cr(rr) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, qr.jsx)(kr.e, {
          text: rr("store:colourfulNames")
        }),
        detail: rr("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: rr("store:perkCapes"),
        detail: rr("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: rr("store:perkNametag", {
          rank: rr((0, vr.l)(pr.f.id).nameKey)
        }),
        detail: rr("store:perkNametagDetail")
      }]
    }

    function lr() {
      const {
        t: rr
      } = (0, sr.z)(), Lr = yr.i.filter((rr => "homes" !== rr.id && "protectors" !== rr.id)).length, tr = [{
        id: "gameLimits",
        icon: "house",
        title: rr("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: rr("store:perkBattlePassTrack")
      }, ...cr(rr), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: rr("store:perkNoAdvertsAndMore", {
          count: Lr
        })
      }];
      return (0, qr.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: tr.map((rr => (0, qr.jsxs)("li", {
          children: [(0, qr.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, qr.jsx)(Cr.d, {
              name: rr.icon
            })
          }), rr.title]
        }, rr.id)))
      })
    }

    function fr() {
      const {
        t: rr
      } = (0, sr.z)(), Lr = [...cr(rr), {
        id: "noAdverts",
        icon: "eye-slash",
        title: rr("store:perkNoAdverts"),
        detail: rr("store:perkNoAdvertsDetail")
      }];
      return (0, qr.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, qr.jsx)(er, {}), (0, qr.jsx)(ur, {}), Lr.map((rr => (0, qr.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, qr.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, qr.jsx)(Cr.d, {
              name: rr.icon
            })
          }), (0, qr.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, qr.jsx)("b", {
              children: rr.title
            }), (0, qr.jsx)("small", {
              children: rr.detail
            })]
          })]
        }, rr.id)))]
      })
    }

    function ur() {
      const {
        t: rr,
        selectedLanguage: Lr
      } = (0, sr.z)(), tr = (0, Zr.f)(Date.now()), pr = jr(tr), kr = function(rr) {
        return jr(rr).filter((rr => null !== (0, Kr.u)(rr) || null !== (0, Kr.y)(rr))).reverse()
      }(tr).slice(0, wr), Sr = gr(tr, "hyper"), Rr = gr(tr, "free"), Nr = (0, sr.f)(Lr.code, "store:battlePassTiersEnds", tr.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, qr.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, qr.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, qr.jsx)(Cr.d, {
            name: "crown"
          })
        }), (0, qr.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, qr.jsx)("b", {
            children: rr("store:battlePassSeason", {
              season: (0, Kr.A)(rr, tr.seasonId)
            })
          }), (0, qr.jsx)("small", {
            children: rr("store:battlePassTiersEnds", {
              tiers: tr.tierCount,
              date: Nr
            })
          })]
        }), (0, qr.jsxs)("div", {
          className: "HyperRankBattlePassRewards",
          children: [(0, qr.jsx)("span", {
            className: "HyperRankBattlePassCount",
            children: 1 === pr.length ? rr("store:battlePassOneCosmetic") : rr("store:battlePassCosmetics", {
              count: pr.length
            })
          }), (0, qr.jsxs)("div", {
            className: "HyperRankBattlePassFeatured",
            children: [kr.map((Lr => (0, qr.jsx)("span", {
              className: "HyperRankBattlePassReward",
              title: (0, Kr.i)(Lr, rr),
              children: (0, qr.jsx)(br.e, {
                reward: Lr
              })
            }, Lr.id))), pr.length > kr.length && (0, qr.jsx)("span", {
              className: "HyperRankBattlePassReward HyperRankBattlePassMore",
              children: rr("store:battlePassMore", {
                count: pr.length - kr.length
              })
            })]
          })]
        }), (0, qr.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== Sr && null !== Rr && (0, qr.jsxs)("li", {
            children: [(0, qr.jsx)(Cr.d, {
              name: "angles-up"
            }), rr("store:battlePassXp", {
              multiplier: Sr,
              freeMultiplier: Rr
            })]
          }), (0, qr.jsxs)("li", {
            children: [(0, qr.jsx)(Cr.d, {
              name: "lock-open"
            }), rr("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  7827: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Tr,
      e: () => Fr,
      h: () => nr,
      j: () => Yr,
      m: () => Er
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(655),
      br = tr(1773),
      kr = tr(3493),
      Sr = tr(1317),
      Rr = tr(3462),
      Nr = tr(1678),
      yr = tr(4439),
      qr = tr(3592),
      Br = tr(3241),
      ar = tr(1554),
      er = tr(3318),
      Zr = tr(3955),
      vr = tr(5131),
      wr = tr(4306),
      xr = tr(3247),
      jr = tr(4628),
      gr = tr(4630),
      cr = tr(4596),
      lr = tr(4586),
      fr = tr(3489),
      ur = tr(1423);
    const Hr = [Cr.z.yellow, Cr.z.green, Cr.z.aqua, Cr.z.blue, Cr.z.purple, Cr.z.red];

    function Er(rr) {
      return "needsRecipient" === rr || "lookingUp" === rr || "gift" === rr || "recipientOwns" === rr || "recipientSharesOwned" === rr || "recipientSubscribed" === rr
    }

    function Yr(rr) {
      const {
        onKeyDown: Lr,
        ...tr
      } = (0, Nr.P)();
      return {
        ...tr,
        "aria-label": rr,
        onKeyDown: rr => {
          rr.target === rr.currentTarget && (null === Lr || void 0 === Lr || Lr(rr))
        }
      }
    }

    function Fr(rr) {
      let {
        text: Lr
      } = rr;
      return (0, ur.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(Lr).map(((rr, Lr) => (0, ur.jsx)("span", {
          style: {
            color: Hr[Lr % Hr.length]
          },
          children: rr
        }, Lr)))
      })
    }
    const ir = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function nr(rr) {
      let {
        state: Lr,
        item: tr,
        price: pr,
        busy: sr,
        highlight: Cr = !1,
        secondary: br = !1,
        onAct: kr,
        onNeedRecipient: yr,
        onLogin: Br
      } = rr;
      const {
        t: Zr
      } = (0, Sr.z)(), vr = "superRank" === tr ? (0, fr.x)(Date.now()).product.days : null, wr = "superRank" === tr && "hyper" === (0, fr.t)(Date.now()).look ? Nr.r : Nr.j, xr = br ? Nr.e : wr, jr = rr => null === vr ? Zr(rr ? "general:gift" : "general:buy") : Zr(rr ? "store:giftDays" : "store:buyDays", {
        days: vr
      }), gr = (rr, Lr) => {
        const tr = (0, ur.jsxs)(ur.Fragment, {
          children: [null === rr && (0, ur.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== rr && (0, ur.jsx)("span", {
            className: "StoreCtaLabel",
            title: rr,
            children: rr
          })]
        });
        return null !== vr ? (0, ur.jsxs)(ur.Fragment, {
          children: [Lr && (0, ur.jsx)("span", {
            className: "StoreCtaIcon",
            children: Lr
          }), tr, (0, ur.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, ur.jsx)(qr.b, {
              amount: pr
            })]
          })]
        }) : (0, ur.jsxs)(ur.Fragment, {
          children: [(0, ur.jsxs)("span", {
            className: "StoreCtaLead",
            children: [tr, "\xb7"]
          }), (0, ur.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [Lr, (0, ur.jsx)(qr.b, {
              amount: pr
            })]
          })]
        })
      };
      let cr;
      switch (Lr) {
        case "pending":
          cr = (0, ur.jsx)(wr, {
            className: "StoreCtaButton",
            disabled: !0,
            children: gr(null)
          });
          break;
        case "login":
          cr = (0, ur.jsx)(xr, {
            className: "StoreCtaButton",
            onClick: Br,
            children: gr(jr(!1))
          });
          break;
        case "owned":
          cr = (0, ur.jsx)(Nr.e, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, Rr.e)("store")
            },
            children: (0, ur.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, ur.jsx)(ar.d, {
                name: "shirt"
              }), " ", Zr("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          cr = (0, ur.jsx)(wr, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, ur.jsx)("span", {
              className: "StoreCtaLabel",
              children: Zr(ir[Lr])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          cr = (0, ur.jsx)(wr, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === Lr || null === pr,
            loading: "lookingUp" === Lr || sr,
            onClick: kr,
            analyticsClick: {
              id: "store.gift",
              value: tr
            },
            children: gr(jr(!0), er.b)
          });
          break;
        case "buy":
        case "recharge":
          cr = (0, ur.jsx)(xr, {
            className: "StoreCtaButton",
            loading: sr,
            disabled: null === pr,
            onClick: kr,
            analyticsClick: {
              id: "store.buy",
              value: tr
            },
            children: gr(jr(!1))
          })
      }
      return (0, ur.jsx)("div", {
        className: Kr()("StoreCta", {
          StoreCtaHighlight: Cr,
          StoreCtaLabelFirst: null !== vr
        }),
        onClick: rr => {
          rr.stopPropagation(), "needsRecipient" === Lr && yr()
        },
        children: cr
      })
    }
    const Dr = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function Tr(rr) {
      var Lr;
      let {
        pack: tr,
        state: sr,
        busy: Cr,
        onOpen: Rr,
        onAct: Nr,
        onNeedRecipient: qr,
        onLogin: er
      } = rr;
      const {
        t: fr
      } = (0, Sr.z)(), Hr = br.b[tr], Fr = yr.j[tr], ir = (0, Br.o)(tr), Tr = (0, pr.useRef)(null);
      (0, jr.g)(tr, Tr);
      const Jr = Er(sr),
        Wr = null !== (Lr = Hr.displayName) && void 0 !== Lr ? Lr : tr,
        Pr = (0, vr.c)((() => {
          (0, Zr.c)();
          const rr = (0, jr.e)(tr);
          void 0 !== rr && (0, xr.g)((0, jr.b)(rr))
        })),
        [or] = (0, pr.useState)(wr.h);
      return (0, ur.jsxs)("div", {
        className: Kr()("StoreTile StorePackTile", Dr[Hr.tier], {
          StorePackTileOwned: "owned" === sr,
          StorePackTileRecipientOwns: "recipientOwns" === sr,
          StoreTileGift: Jr
        }),
        ...Yr(Wr),
        ref: Tr,
        "data-store-item": tr,
        onClick: Rr,
        onPointerMove: rr => {
          "mouse" !== rr.pointerType || 0 === rr.movementX && 0 === rr.movementY || or || Pr.start()
        },
        onPointerLeave: Pr.cancel,
        children: [Fr && (0, ur.jsx)(Fr, {
          simple: !0
        }), (0, ur.jsx)("div", {
          className: "StorePackCharacters",
          children: ir.map((rr => (0, ur.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,Br.h)(rr)})`
            }
          }, rr)))
        }), (0, ur.jsx)("div", {
          className: "StoreTileScrim"
        }), Jr && (0, ur.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, ur.jsx)(lr.c, {
          pack: tr,
          className: Kr()({
            PackAnimatedBadgeBesideRibbon: Jr
          })
        }), (0, ur.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, ur.jsx)("div", {
            className: "StoreTileTitle",
            children: Wr
          }), (0, ur.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, ur.jsx)(gr.e, {
              tier: Hr.tier
            }), " \xb7 ", (0, cr.c)(fr, tr), "owned" === sr && (0, ur.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, ur.jsx)(ar.d, {
                name: "check"
              }), " ", fr("general:owned")]
            })]
          }), (0, ur.jsx)(nr, {
            state: sr,
            item: tr,
            price: (0, kr.i)(tr),
            busy: Cr,
            onAct: Nr,
            onNeedRecipient: qr,
            onLogin: er
          })]
        })]
      })
    }
  },
  7832: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr,
      f: () => br
    });
    var pr = tr(1793),
      sr = tr(646),
      Kr = tr(5281);
    const Cr = ["snowmanSet", "skis", "reindeerPet"];

    function br(rr) {
      var Lr;
      return null !== (Lr = (0, pr.f)(rr)) && void 0 !== Lr ? Lr : pr.n[pr.n.length - 1]
    }

    function kr() {
      const rr = br(Date.now()),
        Lr = {};
      let tr = 0;
      for (const sr of rr.tiers) {
        const rr = sr.hyper;
        var pr;
        if ("cosmetic" === (null === rr || void 0 === rr ? void 0 : rr.kind) && Cr.includes(rr.id)) Object.assign(Lr, null === (pr = (0, Kr.q)(rr)) || void 0 === pr ? void 0 : pr.cosmetics), tr++
      }
      return tr < Cr.length && console.warn(`Hyper Rank's character wears ${tr} of its ${Cr.length} rewards: ${rr.seasonId} lacks the others`), {
        ...Lr,
        cape: sr.f.cape
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);