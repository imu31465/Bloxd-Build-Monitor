export const id = 283;
export const ids = [283];
export const modules = {
  38318: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => KO,
      g: () => cO,
      i: () => RO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1885),
      nO = EO(672),
      dO = EO(3998),
      BO = EO(1358),
      HO = EO(2531),
      QO = EO(1768),
      hO = EO(2593),
      VO = EO(2992),
      tO = EO(3104),
      gO = EO(4407),
      wO = EO(3811),
      bO = EO(4592),
      DO = EO(4945),
      UO = EO(1265);

    function RO(OO, yO) {
      (0, HO.usePurchasesAllowed)(), (0, bO.f)();
      const EO = yO && (0, zO.e)(nO.g.id, Date.now());
      return (0, wO.f)() && (!OO || EO)
    }

    function KO(OO) {
      let {
        waitingCount: yO,
        hasHyperRank: EO,
        accruing: kO
      } = OO;
      const {
        t: HO
      } = (0, BO.B)(), VO = RO(EO, kO), wO = kO && (0, zO.e)(nO.g.id, Date.now()), bO = (0, DO.i)(VO && wO);
      if (!VO) return null;
      const KO = () => {
          (0, gO.e)({
            productId: dO.p.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        FO = LO()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: bO
        });
      return EO ? (0, UO.jsxs)("div", {
        className: FO,
        children: [(0, UO.jsxs)(QO.r, {
          className: "SeasonPassHyperUpsellButton",
          onClick: KO,
          children: [tO.c, " ", HO("homePage:giftHyperRank")]
        }), bO && (0, UO.jsx)(DO.e, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, UO.jsxs)("div", {
        className: FO,
        children: [yO > 0 && (0, UO.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === yO ? HO("seasonPass:hyperRewardWaiting") : HO("seasonPass:hyperRewardsWaiting", {
            count: yO
          })
        }), (0, UO.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, UO.jsxs)(QO.r, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              cO("seasonPass")
            },
            children: [(0, UO.jsx)(hO.b, {}), " ", HO("homePage:getHyperRank")]
          }), yO > 0 && (0, UO.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: yO
          })]
        }), wO && (0, UO.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, UO.jsxs)(QO.X, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: HO("homePage:giftHyperRank"),
            onClick: KO,
            children: [tO.c, bO ? (0, UO.jsxs)(UO.Fragment, {
              children: [(0, UO.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", HO("homePage:giftHyperRank")]
              }), (0, UO.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", HO("general:gift")]
              })]
            }) : (0, UO.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", HO("general:gift")]
            })]
          }), bO && (0, UO.jsx)(DO.e, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function cO(OO) {
      (0, zO.e)(nO.g.id, Date.now()) ? (0, gO.e)({
        productId: dO.p.id,
        start: "me",
        source: OO
      }) : (0, VO.r)({
        mode: "self",
        source: OO,
        openItem: "superRank"
      })
    }
  },
  38304: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => SO,
      e: () => PO,
      h: () => CO,
      k: () => aO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(4833),
      dO = EO(38235),
      BO = EO(681);
    var HO = EO(1358),
      QO = EO(1631),
      hO = EO(4794),
      VO = EO(4960),
      tO = EO(4978),
      gO = EO(4856),
      wO = EO(1674),
      bO = EO(1461),
      DO = EO(4606),
      UO = EO(1772),
      RO = EO(4621),
      KO = EO(1284),
      cO = EO(4661),
      FO = EO(2593),
      fO = EO(4849),
      GO = EO(2531),
      ZO = EO(1986),
      vO = EO(4038),
      JO = EO(1768),
      pO = EO(2730),
      mO = EO(6180),
      jO = EO(38308),
      sO = EO(4288),
      oO = EO(4296),
      iO = EO(3806),
      lO = EO(1265);

    function TO(OO) {
      let {
        reward: yO
      } = OO;
      const {
        t: EO
      } = (0, HO.B)(), {
        userContext: kO
      } = (0, KO.d)(), LO = (0, iO.d)(), zO = kO.getOwnedCosmeticPacks(), nO = (0, hO.u)(yO);
      if ("cosmetic" !== yO.kind || null === yO.pack || !zO.includes(yO.pack) || null === nO) return null;
      const dO = function(OO, yO, EO) {
        if (0 === Object.keys(EO.cosmetics).length) return null === EO.emote ? null : (0, sO.u)(OO).includes(EO.emote) ? [] : [
          ["emote", (0, sO.k)(OO, EO.emote)]
        ];
        const kO = (0, oO.d)(OO.dailyDrop, yO);
        return (0, sO.o)(EO.cosmetics, OO.getPlayerCosmetics(), yO, ((OO, yO) => (0, oO.h)(kO, OO, yO)))
      }(kO, zO, nO);
      if (null === dO) return null;
      const BO = 0 === dO.length;
      return (0, lO.jsxs)(JO.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: BO,
        onClick: () => {
          (0, jO.b)(kO, dO), LO()
        },
        children: [BO && (0, lO.jsx)(wO.c, {
          name: "check"
        }), EO(BO ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var uO = EO(38316),
      qO = EO(38318),
      xO = EO(4851);

    function NO(OO) {
      let {
        reward: yO,
        rewardKey: EO,
        tileState: LO,
        claiming: zO,
        hasHyperRank: nO,
        skipPrice: dO,
        confirmedSkipPrice: BO,
        boostChoice: QO,
        onClaim: hO,
        closePreview: VO,
        reopenPreview: tO
      } = OO;
      const {
        t: gO,
        selectedLanguage: bO
      } = (0, HO.B)(), DO = (0, GO.usePurchasesAllowed)(), [UO, RO] = (0, kO.useState)(!1), [KO, cO] = (0, kO.useState)(null), fO = (0, kO.useRef)(!1), jO = (0, kO.useRef)(!0), sO = (0, kO.useRef)(EO);
      sO.current = EO;
      const {
        tier: oO
      } = EO, iO = (0, xO.d)(yO);
      (0, kO.useEffect)((() => (jO.current = !0, () => {
        jO.current = !1
      })), []), (0, kO.useEffect)((() => {
        null === BO || fO.current || (fO.current = !0, RO(!0), (0, uO.f)(oO, BO).then((OO => {
          jO.current ? (RO(!1), cO(OO)) : null !== OO && ZO.k.showMessage({
            translationKey: OO
          })
        })))
      }), [BO, oO]);
      return (0, lO.jsxs)(lO.Fragment, {
        children: [(0, lO.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === LO && (0, lO.jsx)(TO, {
            reward: yO
          }), "claimable" === LO && (0, lO.jsx)(JO.j, {
            loading: zO,
            padDefaultFocus: !0,
            onClick: () => {
              hO(QO ? "use" : void 0)
            },
            children: gO(QO ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== dO || UO) && (0, lO.jsx)(JO.j, {
            className: "SeasonPassRewardPreviewSkip",
            loading: UO,
            padDefaultFocus: !0,
            onClick: () => {
              null !== dO && (async OO => {
                VO();
                const EO = await (0, uO.e)(gO, bO.code, yO, oO, OO);
                tO(EO ? OO : null)
              })(dO)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${oO}:${dO}`
            },
            children: (0, lO.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [gO("seasonPass:skipToTier", {
                tier: oO
              }), (0, lO.jsx)("span", {
                children: "\xb7"
              }), (0, lO.jsx)(vO.b, {
                amount: null !== dO && void 0 !== dO ? dO : BO
              })]
            })
          }), !nO && DO && (0, lO.jsxs)(JO.r, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              VO(), (0, qO.g)(`seasonPassLocked:${iO}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: iO
            },
            children: [(0, lO.jsx)(FO.b, {}), " ", gO("homePage:getHyperRank")]
          })]
        }), "claimable" === LO && QO && (0, lO.jsxs)(pO.e, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: zO,
          onClick: () => {
            const OO = EO;
            hO("save").then((yO => {
              const EO = sO.current;
              yO && jO.current && EO.tier === OO.tier && EO.track === OO.track && VO()
            }))
          },
          children: [(0, lO.jsx)(mO.d, {}), gO("seasonPass:saveForLater")]
        }), null !== KO && (0, lO.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, lO.jsx)(wO.c, {
            name: "triangle-exclamation"
          }), " ", gO(KO)]
        })]
      })
    }
    var IO = EO(4976),
      YO = EO(4567);
    let XO = null;

    function aO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      CO((0, lO.jsx)(WO, {
        reward: OO,
        rewardKey: yO,
        confirmedSkipPrice: EO
      }))
    }

    function CO(OO) {
      const yO = QO.NotificationProvider.showCustomPopup({
        body: OO
      });
      XO = yO, yO.getResult().finally((() => {
        XO === yO && (XO = null)
      }))
    }

    function PO() {
      var OO;
      null === (OO = XO) || void 0 === OO || OO.tearDownNotification()
    }
    const rO = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function WO(OO) {
      var yO;
      let {
        reward: EO,
        rewardKey: LO,
        confirmedSkipPrice: dO
      } = OO;
      const {
        t: BO,
        selectedLanguage: QO
      } = (0, HO.B)(), {
        userContext: DO
      } = (0, KO.d)(), UO = (0, tO.i)("listen"), cO = "loaded" === UO.status ? UO.view : null, GO = (0, hO.A)(EO), ZO = (0, kO.useMemo)((() => null === GO ? (0, hO.u)(EO) : null), [EO, GO]), {
        tier: vO,
        track: JO
      } = LO, pO = null !== cO && vO === cO.config.tierCount, mO = null !== (yO = null === cO || void 0 === cO ? void 0 : cO.tileState(LO)) && void 0 !== yO ? yO : null, jO = (0, gO.f)((0, hO.p)(EO)), sO = (0, IO.A)(), oO = "superGemBonus" === EO.kind && "claimed" === mO ? EO.bundleSku : null, {
        bonuses: iO,
        loading: TO
      } = (0, YO.c)(null !== oO), uO = null === oO ? void 0 : iO.get(oO), qO = (null === uO || void 0 === uO ? void 0 : uO.track) === JO ? "held" : mO;
      return (0, lO.jsxs)("div", {
        className: zO()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${JO}`, {
          SeasonPassRewardPreviewFinal: pO
        }),
        children: [(0, lO.jsx)(bO.c, {
          children: (0, hO.m)(EO, BO, QO.code)
        }), (0, lO.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, lO.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: BO("seasonPass:previewTier", {
              tier: vO
            })
          }), (0, lO.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === JO ? (0, lO.jsx)(FO.b, {}) : (0, lO.jsx)(wO.c, {
              name: "star"
            }), BO("hyper" === JO ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), pO && (0, lO.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: BO("seasonPass:finalReward")
          })]
        }), (0, lO.jsxs)("div", {
          className: zO()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== jO.src
          }),
          style: null !== jO.src ? {
            "--previewGameArt": `url("${jO.src}")`
          } : void 0,
          children: [null !== GO && (0, lO.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, lO.jsx)(RO.c, {
              profileEffect: GO,
              name: DO.getPlayerName(),
              cosmetics: DO.getPlayerCosmetics()
            })
          }), null !== ZO && (0, lO.jsx)(SO, {
            outfit: ZO
          }), null === GO && null === ZO && (0, lO.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, lO.jsx)(fO.b, {
              reward: EO
            })
          })]
        }), null !== cO && null !== mO && "empty" !== mO && (0, lO.jsxs)(lO.Fragment, {
          children: [!TO && null !== qO && "empty" !== qO && (0, lO.jsxs)("div", {
            className: zO()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${qO}`),
            children: [(0, lO.jsx)(wO.c, {
              name: rO[qO]
            }), AO(BO, cO, LO, qO, EO)]
          }), (0, lO.jsx)(NO, {
            reward: EO,
            rewardKey: LO,
            tileState: mO,
            claiming: "loaded" === UO.status && UO.claimingKeys.has((0, VO.w)(LO)),
            hasHyperRank: cO.state.hasHyperRank,
            skipPrice: (0, VO.q)(cO) && ("free" === JO || cO.state.hasHyperRank) ? (0, nO.j)(cO.config, cO.state.xp, vO) : null,
            confirmedSkipPrice: dO,
            boostChoice: (0, VO.t)(EO, cO, sO),
            onClaim: OO => tO.e.claim(LO, OO),
            closePreview: PO,
            reopenPreview: OO => {
              aO(EO, LO, OO)
            }
          })]
        })]
      })
    }

    function AO(OO, yO, EO, kO, LO) {
      let {
        tier: zO,
        track: nO
      } = EO;
      const dO = "hyper" === nO && !yO.state.hasHyperRank;
      switch (kO) {
        case "held":
          return "superGemBonus" === LO.kind ? OO("superGemBonuses:previewHeld", {
            bonus: LO.bonusGems.toLocaleString()
          }) : OO("seasonPass:claimed");
        case "claimed":
          return OO("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === LO.kind ? OO("superGemBonuses:previewClaimable") : OO("seasonPass:previewClaimable");
        case "needsHyper":
          return OO("seasonPass:previewNeedsHyper");
        default:
          return (0, VO.q)(yO) ? OO(dO ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: zO
          }) : OO("seasonPass:seasonOver")
      }
    }

    function eO(OO) {
      return void 0 !== OO && !((yO = OO).endsWith("_none") || yO === BO.f);
      var yO
    }

    function SO(OO) {
      let {
        outfit: yO,
        fallback: EO
      } = OO;
      const {
        userContext: LO
      } = (0, KO.d)(), zO = (0, kO.useRef)(null), {
        previewEmote: nO,
        playEmote: BO
      } = (0, cO.h)(), [HO, QO] = (0, kO.useState)(!1), hO = yO.emote;
      return HO && void 0 !== EO ? EO : (0, lO.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, lO.jsx)(kO.Suspense, {
          fallback: null !== EO && void 0 !== EO ? EO : (0, lO.jsx)(UO.d, {}),
          children: (0, lO.jsx)(DO.b, {
            ref: zO,
            framing: "showcase",
            forcedCosmetics: yO.cosmetics,
            turntableFromYaw: eO(yO.cosmetics.cape) || eO(yO.cosmetics.back) ? dO.d.showcase.yaw : null,
            Fd: nO.id,
            emotePlaySeq: nO.seq,
            onReady: () => {
              var OO, yO;
              null === (OO = zO.current) || void 0 === OO || OO.resetCamera(), null === (yO = zO.current) || void 0 === yO || yO.setAllCosmetics(LO.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== hO && BO(hO)
            },
            onSetupFailed: () => {
              QO(!0)
            }
          })
        })
      })
    }
  },
  38316: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO,
      f: () => hO
    });
    EO(4953);
    var kO = EO(1787),
      LO = EO(4374),
      zO = EO(4794),
      nO = EO(4978),
      dO = EO(4455),
      BO = EO(4849),
      HO = EO(1265);

    function QO(OO, yO, EO, kO, LO) {
      const nO = (0, HO.jsxs)(HO.Fragment, {
        children: [(0, HO.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, HO.jsx)(BO.b, {
            reward: EO
          })
        }), (0, HO.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, HO.jsx)("b", {
            children: OO("seasonPass:skipCardTitle", {
              tier: kO
            })
          }), (0, HO.jsx)("span", {
            children: OO("seasonPass:skipCardDetail", {
              reward: (0, zO.m)(EO, OO, yO)
            })
          })]
        })]
      });
      return (0, dO.l)(OO("seasonPass:skipTitle"), nO, LO, "seasonPassSkip")
    }
    async function hO(OO, yO) {
      const EO = await nO.e.skipToTier(OO, yO);
      return LO.premiumCurrencyWalletStore.refresh(), null === EO && (0, kO.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${OO}:${yO}`
      }), EO
    }
  },
  38308: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(2436),
      LO = EO(1812);
    const zO = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(OO, yO) {
        OO !== this.userContext && this.sendHeld(), this.userContext = OO;
        for (const [kO, LO] of yO) this.pending.set(kO, LO);
        if (null !== this.timer) return;
        const EO = this.lastSentAt + 1100 - Date.now();
        EO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), EO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(OO) {
        const yO = Array.from(this.pending, (OO => {
          let [yO, EO] = OO;
          return {
            nk: yO,
            dk: EO
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), LO.d.updateCosmetics(OO, yO).catch((OO => {
          console.error("Failed to update cosmetics", OO)
        }))
      }
    };

    function nO(OO, yO) {
      for (const [EO, kO] of yO) OO.setPlayerCosmetics(EO, kO);
      if (null === kO.gameBridge.latest("connectedGame").websocketUrl) zO.save(OO, yO);
      else
        for (const [EO, LO] of yO) kO.gameBridge.send("updateMyCosmetic", {
          nk: EO,
          dk: LO
        })
    }
  },
  38353: () => {},
  38356: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);