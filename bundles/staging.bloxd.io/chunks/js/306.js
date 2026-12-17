export const id = 306;
export const ids = [306];
export const modules = {
  39560: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => HU,
      g: () => DU,
      i: () => tU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(2105),
      pU = eU(752),
      KU = eU(4242),
      TU = eU(1527),
      wU = eU(2776),
      qU = eU(1979),
      uU = eU(2869),
      AU = eU(3319),
      lU = eU(3387),
      JU = eU(4732),
      WU = eU(4040),
      aU = eU(4929),
      zU = eU(5387),
      fU = eU(1435);

    function tU(UU, jU) {
      (0, wU.usePurchasesAllowed)(), (0, aU.k)();
      const eU = jU && (0, OU.d)(pU.h.id, Date.now());
      return (0, WU.l)() && (!UU || eU)
    }

    function HU(UU) {
      let {
        waitingCount: jU,
        hasHyperRank: eU,
        accruing: nU
      } = UU;
      const {
        t: wU
      } = (0, TU.P)(), AU = tU(eU, nU), WU = nU && (0, OU.d)(pU.h.id, Date.now()), aU = (0, zU.g)(AU && WU);
      if (!AU) return null;
      const HU = () => {
          (0, JU.e)({
            productId: KU.j.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        RU = FU()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: aU
        });
      return eU ? (0, fU.jsxs)("div", {
        className: RU,
        children: [(0, fU.jsxs)(qU.v, {
          className: "SeasonPassHyperUpsellButton",
          onClick: HU,
          children: [lU.d, " ", wU("homePage:giftHyperRank")]
        }), aU && (0, fU.jsx)(zU.e, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, fU.jsxs)("div", {
        className: RU,
        children: [jU > 0 && (0, fU.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === jU ? wU("seasonPass:hyperRewardWaiting") : wU("seasonPass:hyperRewardsWaiting", {
            count: jU
          })
        }), (0, fU.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, fU.jsxs)(qU.v, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              DU("seasonPass")
            },
            children: [(0, fU.jsx)(uU.d, {}), " ", wU("homePage:getHyperRank")]
          }), jU > 0 && (0, fU.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: jU
          })]
        }), WU && (0, fU.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, fU.jsxs)(qU.Z, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: wU("homePage:giftHyperRank"),
            onClick: HU,
            children: [lU.d, aU ? (0, fU.jsxs)(fU.Fragment, {
              children: [(0, fU.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", wU("homePage:giftHyperRank")]
              }), (0, fU.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", wU("general:gift")]
              })]
            }) : (0, fU.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", wU("general:gift")]
            })]
          }), aU && (0, fU.jsx)(zU.e, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function DU(UU) {
      (0, OU.d)(pU.h.id, Date.now()) ? (0, JU.e)({
        productId: KU.j.id,
        start: "me",
        source: UU
      }) : (0, AU.s)({
        mode: "self",
        source: UU,
        openItem: "superRank"
      })
    }
  },
  39542: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => vU,
      f: () => kU,
      i: () => mU,
      j: () => CU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(5263),
      KU = eU(4964),
      TU = eU(763);
    var wU = eU(1527),
      qU = eU(1853),
      uU = eU(5228),
      AU = eU(5400),
      lU = eU(5421),
      JU = eU(5281),
      WU = eU(1899),
      aU = eU(1662),
      zU = eU(4954),
      fU = eU(5002),
      tU = eU(1468),
      HU = eU(5053),
      DU = eU(2869),
      RU = eU(5275),
      LU = eU(2776),
      SU = eU(2246),
      cU = eU(4297),
      NU = eU(1979),
      XU = eU(3039),
      oU = eU(6826),
      EU = eU(39551),
      BU = eU(4630),
      ZU = eU(4632),
      rU = eU(4031),
      YU = eU(1435);

    function IU(UU) {
      let {
        reward: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), {
        userContext: nU
      } = (0, tU.b)(), FU = (0, rU.c)(), OU = nU.getOwnedCosmeticPacks(), pU = (0, uU.x)(jU);
      if ("cosmetic" !== jU.kind || null === jU.pack || !OU.includes(jU.pack) || null === pU) return null;
      const KU = function(UU, jU, eU) {
        if (0 === Object.keys(eU.cosmetics).length) return null === eU.emote ? null : (0, BU.p)(UU).includes(eU.emote) ? [] : [
          ["emote", (0, BU.h)(UU, eU.emote)]
        ];
        const nU = (0, ZU.b)(UU.dailyDrop, jU);
        return (0, BU.k)(eU.cosmetics, UU.getPlayerCosmetics(), jU, ((UU, jU) => (0, ZU.f)(nU, UU, jU)))
      }(nU, OU, pU);
      if (null === KU) return null;
      const TU = 0 === KU.length;
      return (0, YU.jsxs)(NU.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: TU,
        onClick: () => {
          (0, EU.e)(nU, KU), FU()
        },
        children: [TU && (0, YU.jsx)(WU.c, {
          name: "check"
        }), eU(TU ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var GU = eU(39555),
      hU = eU(39560),
      VU = eU(5279);

    function yU(UU) {
      let {
        reward: jU,
        rewardKey: eU,
        tileState: FU,
        claiming: OU,
        hasHyperRank: pU,
        skipPrice: KU,
        confirmedSkipPrice: TU,
        boostChoice: qU,
        onClaim: uU,
        closePreview: AU,
        reopenPreview: lU
      } = UU;
      const {
        t: JU,
        selectedLanguage: aU
      } = (0, wU.P)(), zU = (0, LU.usePurchasesAllowed)(), [fU, tU] = (0, nU.useState)(!1), [HU, RU] = (0, nU.useState)(null), EU = (0, nU.useRef)(!1), BU = (0, nU.useRef)(!0), ZU = (0, nU.useRef)(eU);
      ZU.current = eU;
      const {
        tier: rU
      } = eU, yU = (0, VU.b)(jU);
      (0, nU.useEffect)((() => (BU.current = !0, () => {
        BU.current = !1
      })), []), (0, nU.useEffect)((() => {
        null === TU || EU.current || (EU.current = !0, tU(!0), (0, GU.i)(rU, TU).then((UU => {
          BU.current ? (tU(!1), RU(UU)) : null !== UU && SU.h.showMessage({
            translationKey: UU
          })
        })))
      }), [TU, rU]);
      return (0, YU.jsxs)(YU.Fragment, {
        children: [(0, YU.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === FU && (0, YU.jsx)(IU, {
            reward: jU
          }), "claimable" === FU && (0, YU.jsx)(NU.o, {
            loading: OU,
            padDefaultFocus: !0,
            onClick: () => {
              uU(qU ? "use" : void 0)
            },
            children: JU(qU ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== KU || fU) && (0, YU.jsx)(NU.o, {
            className: "SeasonPassRewardPreviewSkip",
            loading: fU,
            padDefaultFocus: !0,
            onClick: () => {
              null !== KU && (async UU => {
                AU();
                const eU = await (0, GU.e)(JU, aU.code, jU, rU, UU);
                lU(eU ? UU : null)
              })(KU)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${rU}:${KU}`
            },
            children: (0, YU.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [JU("seasonPass:skipToTier", {
                tier: rU
              }), (0, YU.jsx)("span", {
                children: "\xb7"
              }), (0, YU.jsx)(cU.f, {
                amount: null !== KU && void 0 !== KU ? KU : TU
              })]
            })
          }), !pU && zU && (0, YU.jsxs)(NU.v, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              AU(), (0, hU.g)(`seasonPassLocked:${yU}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: yU
            },
            children: [(0, YU.jsx)(DU.d, {}), " ", JU("homePage:getHyperRank")]
          })]
        }), "claimable" === FU && qU && (0, YU.jsxs)(XU.e, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: OU,
          onClick: () => {
            const UU = eU;
            uU("save").then((jU => {
              const eU = ZU.current;
              jU && BU.current && eU.tier === UU.tier && eU.track === UU.track && AU()
            }))
          },
          children: [(0, YU.jsx)(oU.b, {}), JU("seasonPass:saveForLater")]
        }), null !== HU && (0, YU.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, YU.jsx)(WU.c, {
            name: "triangle-exclamation"
          }), " ", JU(HU)]
        })]
      })
    }
    var iU = eU(5417),
      gU = eU(4907);
    let QU = null;

    function CU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      mU((0, YU.jsx)(bU, {
        reward: UU,
        rewardKey: jU,
        confirmedSkipPrice: eU
      }))
    }

    function mU(UU) {
      const jU = qU.NotificationProvider.showCustomPopup({
        body: UU
      });
      QU = jU, jU.getResult().finally((() => {
        QU === jU && (QU = null)
      }))
    }

    function kU() {
      var UU;
      null === (UU = QU) || void 0 === UU || UU.tearDownNotification()
    }
    const sU = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function bU(UU) {
      var jU;
      let {
        reward: eU,
        rewardKey: FU,
        confirmedSkipPrice: KU
      } = UU;
      const {
        t: TU,
        selectedLanguage: qU
      } = (0, wU.P)(), {
        userContext: zU
      } = (0, tU.b)(), HU = (0, lU.h)("listen"), LU = "loaded" === HU.status ? HU.view : null, SU = (0, uU.E)(eU), cU = (0, nU.useMemo)((() => null === SU ? (0, uU.x)(eU) : null), [eU, SU]), {
        tier: NU,
        track: XU
      } = FU, oU = null !== LU && NU === LU.config.tierCount, EU = null !== (jU = null === LU || void 0 === LU ? void 0 : LU.tileState(FU)) && void 0 !== jU ? jU : null, BU = (0, JU.i)((0, uU.q)(eU)), ZU = (0, iU.z)(), rU = "superGemBonus" === eU.kind && "claimed" === EU ? eU.bundleSku : null, {
        bonuses: IU,
        loading: GU
      } = (0, gU.d)(null !== rU), hU = null === rU ? void 0 : IU.get(rU), VU = (null === hU || void 0 === hU ? void 0 : hU.track) === XU ? "held" : EU;
      return (0, YU.jsxs)("div", {
        className: OU()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${XU}`, {
          SeasonPassRewardPreviewFinal: oU
        }),
        children: [(0, YU.jsx)(aU.c, {
          children: (0, uU.m)(eU, TU, qU.code)
        }), (0, YU.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, YU.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: TU("seasonPass:previewTier", {
              tier: NU
            })
          }), (0, YU.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === XU ? (0, YU.jsx)(DU.d, {}) : (0, YU.jsx)(WU.c, {
              name: "star"
            }), TU("hyper" === XU ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), oU && (0, YU.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: TU("seasonPass:finalReward")
          })]
        }), (0, YU.jsxs)("div", {
          className: OU()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== BU.src
          }),
          style: null !== BU.src ? {
            "--previewGameArt": `url("${BU.src}")`
          } : void 0,
          children: [null !== SU && (0, YU.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, YU.jsx)(fU.c, {
              profileEffect: SU,
              name: zU.getPlayerName(),
              cosmetics: zU.getPlayerCosmetics()
            })
          }), null !== cU && (0, YU.jsx)(vU, {
            outfit: cU
          }), null === SU && null === cU && (0, YU.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, YU.jsx)(RU.d, {
              reward: eU
            })
          })]
        }), null !== LU && null !== EU && "empty" !== EU && (0, YU.jsxs)(YU.Fragment, {
          children: [!GU && null !== VU && "empty" !== VU && (0, YU.jsxs)("div", {
            className: OU()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${VU}`),
            children: [(0, YU.jsx)(WU.c, {
              name: sU[VU]
            }), MU(TU, LU, FU, VU, eU)]
          }), (0, YU.jsx)(yU, {
            reward: eU,
            rewardKey: FU,
            tileState: EU,
            claiming: "loaded" === HU.status && HU.claimingKeys.has((0, AU.u)(FU)),
            hasHyperRank: LU.state.hasHyperRank,
            skipPrice: (0, AU.p)(LU) && ("free" === XU || LU.state.hasHyperRank) ? (0, pU.j)(LU.config, LU.state.xp, NU) : null,
            confirmedSkipPrice: KU,
            boostChoice: (0, AU.r)(eU, LU, ZU),
            onClaim: UU => lU.e.claim(FU, UU),
            closePreview: kU,
            reopenPreview: UU => {
              CU(eU, FU, UU)
            }
          })]
        })]
      })
    }

    function MU(UU, jU, eU, nU, FU) {
      let {
        tier: OU,
        track: pU
      } = eU;
      const KU = "hyper" === pU && !jU.state.hasHyperRank;
      switch (nU) {
        case "held":
          return "superGemBonus" === FU.kind ? UU("superGemBonuses:previewHeld", {
            bonus: FU.bonusGems.toLocaleString()
          }) : UU("seasonPass:claimed");
        case "claimed":
          return UU("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === FU.kind ? UU("superGemBonuses:previewClaimable") : UU("seasonPass:previewClaimable");
        case "needsHyper":
          return UU("seasonPass:previewNeedsHyper");
        default:
          return (0, AU.p)(jU) ? UU(KU ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: OU
          }) : UU("seasonPass:seasonOver")
      }
    }

    function xU(UU) {
      return void 0 !== UU && !((jU = UU).endsWith("_none") || jU === TU.f);
      var jU
    }

    function vU(UU) {
      let {
        outfit: jU,
        fallback: eU
      } = UU;
      const {
        userContext: FU
      } = (0, tU.b)(), OU = (0, nU.useRef)(null), {
        previewEmote: pU,
        playEmote: TU
      } = (0, HU.g)(), [wU, qU] = (0, nU.useState)(!1), uU = jU.emote, AU = xU(jU.cosmetics.cape) || xU(jU.cosmetics.back) ? KU.b.showcase.yaw : null;
      return wU && void 0 !== eU ? eU : (0, YU.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, YU.jsx)(zU.b, {
          ref: OU,
          framing: "showcase",
          forcedCosmetics: jU.cosmetics,
          turntableFromYaw: AU,
          Ew: pU.id,
          emotePlaySeq: pU.seq,
          onReady: () => {
            var UU, jU;
            null === (UU = OU.current) || void 0 === UU || UU.resetCamera(), null === (jU = OU.current) || void 0 === jU || jU.setAllCosmetics(FU.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== uU && TU(uU)
          },
          onSetupFailed: () => {
            qU(!0)
          }
        })
      })
    }
  },
  39555: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU,
      i: () => uU
    });
    eU(5392);
    var nU = eU(2004),
      FU = eU(4702),
      OU = eU(5228),
      pU = eU(5421),
      KU = eU(4772),
      TU = eU(5275),
      wU = eU(1435);

    function qU(UU, jU, eU, nU, FU) {
      const pU = (0, wU.jsxs)(wU.Fragment, {
        children: [(0, wU.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, wU.jsx)(TU.d, {
            reward: eU
          })
        }), (0, wU.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, wU.jsx)("b", {
            children: UU("seasonPass:skipCardTitle", {
              tier: nU
            })
          }), (0, wU.jsx)("span", {
            children: UU("seasonPass:skipCardDetail", {
              reward: (0, OU.m)(eU, UU, jU)
            })
          })]
        })]
      });
      return (0, KU.n)(UU("seasonPass:skipTitle"), pU, FU, "seasonPassSkip")
    }
    async function uU(UU, jU) {
      const eU = await pU.e.skipToTier(UU, jU);
      return FU.premiumCurrencyWalletStore.refresh(), null === eU && (0, nU.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${UU}:${jU}`
      }), eU
    }
  },
  39551: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      g: () => pU
    });
    var nU = eU(2690),
      FU = eU(2020);
    const OU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(UU, jU) {
        UU !== this.userContext && this.sendHeld(), this.userContext = UU;
        for (const [nU, FU] of jU) this.pending.set(nU, FU);
        if (null !== this.timer) return;
        const eU = this.lastSentAt + 1100 - Date.now();
        eU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const jU = Array.from(this.pending, (UU => {
          let [jU, eU] = UU;
          return {
            Zj: jU,
            rj: eU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const eU = this.heldWaiters;
        this.heldWaiters = [];
        const nU = FU.e.updateCosmetics(UU, jU).then((() => !0), (UU => (console.error("Failed to update cosmetics", UU), !1))),
          OU = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([OU, nU]).then((UU => {
          let [jU, eU] = UU;
          return this.sendsInFlight--, jU && eU
        })), this.inFlight.then((UU => {
          for (const jU of eU) jU(UU)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((UU => {
          this.heldWaiters.push(UU)
        }))
      }
    };

    function pU() {
      return OU.whenSaved()
    }

    function KU(UU, jU) {
      for (const [eU, nU] of jU) UU.setPlayerCosmetics(eU, nU);
      if (null === nU.gameBridge.latest("connectedGame").websocketUrl) OU.save(UU, jU);
      else
        for (const [eU, FU] of jU) nU.gameBridge.send("updateMyCosmetic", {
          Zj: eU,
          rj: FU
        })
    }
  },
  39565: () => {},
  39567: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);