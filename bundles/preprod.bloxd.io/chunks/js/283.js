export const id = 283;
export const ids = [283];
export const modules = {
  38476: (pp, op, gp) => {
    gp.d(op, {
      e: () => Vp,
      f: () => vp,
      h: () => dp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(2082),
      Op = gp(738),
      Dp = gp(4157),
      ap = gp(1521),
      Bp = gp(2707),
      Ip = gp(1954),
      lp = gp(2784),
      bp = gp(3170),
      jp = gp(3279),
      qp = gp(4570),
      Cp = gp(3978),
      ip = gp(4739),
      Up = gp(5153),
      rp = gp(1620);

    function dp(pp, op) {
      (0, Bp.usePurchasesAllowed)(), (0, ip.f)();
      const gp = op && (0, zp.f)(Op.g.id, Date.now());
      return (0, Cp.l)() && (!pp || gp)
    }

    function Vp(pp) {
      let {
        waitingCount: op,
        hasHyperRank: gp,
        accruing: Zp
      } = pp;
      const {
        t: Bp
      } = (0, ap.D)(), bp = dp(gp, Zp), Cp = Zp && (0, zp.f)(Op.g.id, Date.now()), ip = (0, Up.g)(bp && Cp);
      if (!bp) return null;
      const Vp = () => {
          (0, qp.c)({
            productId: Dp.n.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Sp = Tp()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: ip
        });
      return gp ? (0, rp.jsxs)("div", {
        className: Sp,
        children: [(0, rp.jsxs)(Ip.w, {
          className: "SeasonPassHyperUpsellButton",
          onClick: Vp,
          children: [jp.c, " ", Bp("homePage:giftHyperRank")]
        }), ip && (0, rp.jsx)(Up.c, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, rp.jsxs)("div", {
        className: Sp,
        children: [op > 0 && (0, rp.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === op ? Bp("seasonPass:hyperRewardWaiting") : Bp("seasonPass:hyperRewardsWaiting", {
            count: op
          })
        }), (0, rp.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, rp.jsxs)(Ip.w, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              vp("seasonPass")
            },
            children: [(0, rp.jsx)(lp.b, {}), " ", Bp("homePage:getHyperRank")]
          }), op > 0 && (0, rp.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: op
          })]
        }), Cp && (0, rp.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, rp.jsxs)(Ip.Y, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: Bp("homePage:giftHyperRank"),
            onClick: Vp,
            children: [jp.c, ip ? (0, rp.jsxs)(rp.Fragment, {
              children: [(0, rp.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", Bp("homePage:giftHyperRank")]
              }), (0, rp.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", Bp("general:gift")]
              })]
            }) : (0, rp.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", Bp("general:gift")]
            })]
          }), ip && (0, rp.jsx)(Up.c, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function vp(pp) {
      (0, zp.f)(Op.g.id, Date.now()) ? (0, qp.c)({
        productId: Dp.n.id,
        start: "me",
        source: pp
      }) : (0, bp.l)({
        mode: "self",
        source: pp,
        openItem: "superRank"
      })
    }
  },
  38462: (pp, op, gp) => {
    gp.d(op, {
      c: () => Np,
      g: () => hp,
      i: () => Ep,
      m: () => Qp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(5013),
      Dp = gp(38399),
      ap = gp(756);
    var Bp = gp(1521),
      Ip = gp(1840),
      lp = gp(4976),
      bp = gp(5160),
      jp = gp(5181),
      qp = gp(5043),
      Cp = gp(1875),
      ip = gp(1655),
      Up = gp(4764),
      rp = gp(1962),
      dp = gp(4777),
      Vp = gp(1437),
      vp = gp(4825),
      Sp = gp(2784),
      Rp = gp(5030),
      Fp = gp(2707),
      Ap = gp(2167),
      yp = gp(4208),
      sp = gp(1954),
      Jp = gp(2913),
      Lp = gp(6398),
      kp = gp(38470),
      Mp = gp(4471),
      np = gp(4480),
      Xp = gp(3970),
      mp = gp(1620);

    function Wp(pp) {
      let {
        reward: op
      } = pp;
      const {
        t: gp
      } = (0, Bp.D)(), {
        userContext: Zp
      } = (0, Vp.d)(), Tp = (0, Xp.d)(), zp = Zp.getOwnedCosmeticPacks(), Op = (0, lp.q)(op);
      if ("cosmetic" !== op.kind || null === op.pack || !zp.includes(op.pack) || null === Op) return null;
      const Dp = function(pp, op, gp) {
        if (0 === Object.keys(gp.cosmetics).length) return null === gp.emote ? null : (0, Mp.u)(pp).includes(gp.emote) ? [] : [
          ["emote", (0, Mp.k)(pp, gp.emote)]
        ];
        const Zp = (0, np.e)(pp.dailyDrop, op);
        return (0, Mp.l)(gp.cosmetics, pp.getPlayerCosmetics(), op, ((pp, op) => (0, np.g)(Zp, pp, op)))
      }(Zp, zp, Op);
      if (null === Dp) return null;
      const ap = 0 === Dp.length;
      return (0, mp.jsxs)(sp.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: ap,
        onClick: () => {
          (0, kp.c)(Zp, Dp), Tp()
        },
        children: [ap && (0, mp.jsx)(Cp.e, {
          name: "check"
        }), gp(ap ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var cp = gp(38472),
      Gp = gp(38476),
      wp = gp(5035);

    function Pp(pp) {
      let {
        reward: op,
        rewardKey: gp,
        tileState: Tp,
        claiming: zp,
        hasHyperRank: Op,
        skipPrice: Dp,
        confirmedSkipPrice: ap,
        boostChoice: Ip,
        onClaim: lp,
        closePreview: bp,
        reopenPreview: jp
      } = pp;
      const {
        t: qp,
        selectedLanguage: ip
      } = (0, Bp.D)(), Up = (0, Fp.usePurchasesAllowed)(), [rp, dp] = (0, Zp.useState)(!1), [Vp, vp] = (0, Zp.useState)(null), Rp = (0, Zp.useRef)(!1), kp = (0, Zp.useRef)(!0), Mp = (0, Zp.useRef)(gp);
      Mp.current = gp;
      const {
        tier: np
      } = gp, Xp = (0, wp.d)(op);
      (0, Zp.useEffect)((() => (kp.current = !0, () => {
        kp.current = !1
      })), []), (0, Zp.useEffect)((() => {
        null === ap || Rp.current || (Rp.current = !0, dp(!0), (0, cp.e)(np, ap).then((pp => {
          kp.current ? (dp(!1), vp(pp)) : null !== pp && Ap.i.showMessage({
            translationKey: pp
          })
        })))
      }), [ap, np]);
      return (0, mp.jsxs)(mp.Fragment, {
        children: [(0, mp.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Tp && (0, mp.jsx)(Wp, {
            reward: op
          }), "claimable" === Tp && (0, mp.jsx)(sp.m, {
            loading: zp,
            padDefaultFocus: !0,
            onClick: () => {
              lp(Ip ? "use" : void 0)
            },
            children: qp(Ip ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== Dp || rp) && (0, mp.jsx)(sp.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: rp,
            padDefaultFocus: !0,
            onClick: () => {
              null !== Dp && (async pp => {
                bp();
                const gp = await (0, cp.d)(qp, ip.code, op, np, pp);
                jp(gp ? pp : null)
              })(Dp)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${np}:${Dp}`
            },
            children: (0, mp.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [qp("seasonPass:skipToTier", {
                tier: np
              }), (0, mp.jsx)("span", {
                children: "\xb7"
              }), (0, mp.jsx)(yp.b, {
                amount: null !== Dp && void 0 !== Dp ? Dp : ap
              })]
            })
          }), !Op && Up && (0, mp.jsxs)(sp.w, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              bp(), (0, Gp.f)(`seasonPassLocked:${Xp}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: Xp
            },
            children: [(0, mp.jsx)(Sp.b, {}), " ", qp("homePage:getHyperRank")]
          })]
        }), "claimable" === Tp && Ip && (0, mp.jsxs)(Jp.c, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: zp,
          onClick: () => {
            const pp = gp;
            lp("save").then((op => {
              const gp = Mp.current;
              op && kp.current && gp.tier === pp.tier && gp.track === pp.track && bp()
            }))
          },
          children: [(0, mp.jsx)(Lp.e, {}), qp("seasonPass:saveForLater")]
        }), null !== Vp && (0, mp.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, mp.jsx)(Cp.e, {
            name: "triangle-exclamation"
          }), " ", qp(Vp)]
        })]
      })
    }
    var Hp = gp(5173),
      Yp = gp(4713);
    let xp = null;

    function Qp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Ep((0, mp.jsx)(ep, {
        reward: pp,
        rewardKey: op,
        confirmedSkipPrice: gp
      }))
    }

    function Ep(pp) {
      const op = Ip.NotificationProvider.showCustomPopup({
        body: pp
      });
      xp = op, op.getResult().finally((() => {
        xp === op && (xp = null)
      }))
    }

    function hp() {
      var pp;
      null === (pp = xp) || void 0 === pp || pp.tearDownNotification()
    }
    const tp = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function ep(pp) {
      var op;
      let {
        reward: gp,
        rewardKey: Tp,
        confirmedSkipPrice: Dp
      } = pp;
      const {
        t: ap,
        selectedLanguage: Ip
      } = (0, Bp.D)(), {
        userContext: Up
      } = (0, Vp.d)(), rp = (0, jp.d)("listen"), vp = "loaded" === rp.status ? rp.view : null, Fp = (0, lp.w)(gp), Ap = (0, Zp.useMemo)((() => null === Fp ? (0, lp.q)(gp) : null), [gp, Fp]), {
        tier: yp,
        track: sp
      } = Tp, Jp = null !== vp && yp === vp.config.tierCount, Lp = null !== (op = null === vp || void 0 === vp ? void 0 : vp.tileState(Tp)) && void 0 !== op ? op : null, kp = (0, qp.c)((0, lp.m)(gp)), Mp = (0, Hp.D)(), np = "superGemBonus" === gp.kind && "claimed" === Lp ? gp.bundleSku : null, {
        bonuses: Xp,
        loading: Wp
      } = (0, Yp.e)(null !== np), cp = null === np ? void 0 : Xp.get(np), Gp = (null === cp || void 0 === cp ? void 0 : cp.track) === sp ? "held" : Lp;
      return (0, mp.jsxs)("div", {
        className: zp()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${sp}`, {
          SeasonPassRewardPreviewFinal: Jp
        }),
        children: [(0, mp.jsx)(ip.b, {
          children: (0, lp.i)(gp, ap, Ip.code)
        }), (0, mp.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, mp.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: ap("seasonPass:previewTier", {
              tier: yp
            })
          }), (0, mp.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === sp ? (0, mp.jsx)(Sp.b, {}) : (0, mp.jsx)(Cp.e, {
              name: "star"
            }), ap("hyper" === sp ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), Jp && (0, mp.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: ap("seasonPass:finalReward")
          })]
        }), (0, mp.jsxs)("div", {
          className: zp()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== kp.src
          }),
          style: null !== kp.src ? {
            "--previewGameArt": `url("${kp.src}")`
          } : void 0,
          children: [null !== Fp && (0, mp.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, mp.jsx)(dp.d, {
              profileEffect: Fp,
              name: Up.getPlayerName(),
              cosmetics: Up.getPlayerCosmetics()
            })
          }), null !== Ap && (0, mp.jsx)(Np, {
            outfit: Ap
          }), null === Fp && null === Ap && (0, mp.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, mp.jsx)(Rp.c, {
              reward: gp
            })
          })]
        }), null !== vp && null !== Lp && "empty" !== Lp && (0, mp.jsxs)(mp.Fragment, {
          children: [!Wp && null !== Gp && "empty" !== Gp && (0, mp.jsxs)("div", {
            className: zp()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Gp}`),
            children: [(0, mp.jsx)(Cp.e, {
              name: tp[Gp]
            }), fp(ap, vp, Tp, Gp, gp)]
          }), (0, mp.jsx)(Pp, {
            reward: gp,
            rewardKey: Tp,
            tileState: Lp,
            claiming: "loaded" === rp.status && rp.claimingKeys.has((0, bp.u)(Tp)),
            hasHyperRank: vp.state.hasHyperRank,
            skipPrice: (0, bp.o)(vp) && ("free" === sp || vp.state.hasHyperRank) ? (0, Op.f)(vp.config, vp.state.xp, yp) : null,
            confirmedSkipPrice: Dp,
            boostChoice: (0, bp.s)(gp, vp, Mp),
            onClaim: pp => jp.b.claim(Tp, pp),
            closePreview: hp,
            reopenPreview: pp => {
              Qp(gp, Tp, pp)
            }
          })]
        })]
      })
    }

    function fp(pp, op, gp, Zp, Tp) {
      let {
        tier: zp,
        track: Op
      } = gp;
      const Dp = "hyper" === Op && !op.state.hasHyperRank;
      switch (Zp) {
        case "held":
          return "superGemBonus" === Tp.kind ? pp("superGemBonuses:previewHeld", {
            bonus: Tp.bonusGems.toLocaleString()
          }) : pp("seasonPass:claimed");
        case "claimed":
          return pp("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === Tp.kind ? pp("superGemBonuses:previewClaimable") : pp("seasonPass:previewClaimable");
        case "needsHyper":
          return pp("seasonPass:previewNeedsHyper");
        default:
          return (0, bp.o)(op) ? pp(Dp ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: zp
          }) : pp("seasonPass:seasonOver")
      }
    }

    function Kp(pp) {
      return void 0 !== pp && !((op = pp).endsWith("_none") || op === ap.f);
      var op
    }

    function Np(pp) {
      let {
        outfit: op,
        fallback: gp
      } = pp;
      const {
        userContext: Tp
      } = (0, Vp.d)(), zp = (0, Zp.useRef)(null), {
        previewEmote: Op,
        playEmote: ap
      } = (0, vp.g)(), [Bp, Ip] = (0, Zp.useState)(!1), lp = op.emote;
      return Bp && void 0 !== gp ? gp : (0, mp.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, mp.jsx)(Zp.Suspense, {
          fallback: null !== gp && void 0 !== gp ? gp : (0, mp.jsx)(rp.d, {}),
          children: (0, mp.jsx)(Up.b, {
            ref: zp,
            framing: "showcase",
            forcedCosmetics: op.cosmetics,
            turntableFromYaw: Kp(op.cosmetics.cape) || Kp(op.cosmetics.back) ? Dp.c.showcase.yaw : null,
            vD: Op.id,
            emotePlaySeq: Op.seq,
            onReady: () => {
              var pp, op;
              null === (pp = zp.current) || void 0 === pp || pp.resetCamera(), null === (op = zp.current) || void 0 === op || op.setAllCosmetics(Tp.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== lp && ap(lp)
            },
            onSetupFailed: () => {
              Ip(!0)
            }
          })
        })
      })
    }
  },
  38472: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      e: () => lp
    });
    gp(5155);
    var Zp = gp(1981),
      Tp = gp(4544),
      zp = gp(4976),
      Op = gp(5181),
      Dp = gp(4604),
      ap = gp(5030),
      Bp = gp(1620);

    function Ip(pp, op, gp, Zp, Tp) {
      const Op = (0, Bp.jsxs)(Bp.Fragment, {
        children: [(0, Bp.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Bp.jsx)(ap.c, {
            reward: gp
          })
        }), (0, Bp.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Bp.jsx)("b", {
            children: pp("seasonPass:skipCardTitle", {
              tier: Zp
            })
          }), (0, Bp.jsx)("span", {
            children: pp("seasonPass:skipCardDetail", {
              reward: (0, zp.i)(gp, pp, op)
            })
          })]
        })]
      });
      return (0, Dp.k)(pp("seasonPass:skipTitle"), Op, Tp, "seasonPassSkip")
    }
    async function lp(pp, op) {
      const gp = await Op.b.skipToTier(pp, op);
      return Tp.premiumCurrencyWalletStore.refresh(), null === gp && (0, Zp.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${pp}:${op}`
      }), gp
    }
  },
  38470: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(2611),
      Tp = gp(2011);
    const zp = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(pp, op) {
        pp !== this.userContext && this.sendHeld(), this.userContext = pp;
        for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
        if (null !== this.timer) return;
        const gp = this.lastSentAt + 1100 - Date.now();
        gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), gp), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(pp) {
        const op = Array.from(this.pending, (pp => {
          let [op, gp] = pp;
          return {
            bZ: op,
            jZ: gp
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Tp.d.updateCosmetics(pp, op).catch((pp => {
          console.error("Failed to update cosmetics", pp)
        }))
      }
    };

    function Op(pp, op) {
      for (const [gp, Zp] of op) pp.setPlayerCosmetics(gp, Zp);
      if (null === Zp.gameBridge.latest("connectedGame").websocketUrl) zp.save(pp, op);
      else
        for (const [gp, Tp] of op) Zp.gameBridge.send("updateMyCosmetic", {
          bZ: gp,
          jZ: Tp
        })
    }
  },
  38502: () => {},
  38507: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);