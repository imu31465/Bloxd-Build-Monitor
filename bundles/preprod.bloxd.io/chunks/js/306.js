export const id = 306;
export const ids = [306];
export const modules = {
  39130: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => CO,
      e: () => ZO,
      h: () => wO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(2056),
      IO = MO(647),
      uO = MO(4133),
      kO = MO(1489),
      aO = MO(2685),
      QO = MO(1940),
      LO = MO(2768),
      gO = MO(3204),
      zO = MO(3286),
      EO = MO(4607),
      PO = MO(3936),
      xO = MO(4780),
      XO = MO(5230),
      pO = MO(1386);

    function wO(OO, DO) {
      (0, aO.usePurchasesAllowed)(), (0, xO.d)();
      const MO = DO && (0, HO.i)(IO.d.id, Date.now());
      return (0, PO.i)() && (!OO || MO)
    }

    function CO(OO) {
      let {
        waitingCount: DO,
        hasHyperRank: MO,
        accruing: TO
      } = OO;
      const {
        t: aO
      } = (0, kO.E)(), gO = wO(MO, TO), PO = TO && (0, HO.i)(IO.d.id, Date.now()), xO = (0, XO.h)(gO && PO);
      if (!gO) return null;
      const CO = () => {
          (0, EO.d)({
            productId: uO.l.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        KO = SO()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: xO
        });
      return MO ? (0, pO.jsxs)("div", {
        className: KO,
        children: [(0, pO.jsxs)(QO.t, {
          className: "SeasonPassHyperUpsellButton",
          onClick: CO,
          children: [zO.b, " ", aO("homePage:giftHyperRank")]
        }), xO && (0, pO.jsx)(XO.e, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, pO.jsxs)("div", {
        className: KO,
        children: [DO > 0 && (0, pO.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === DO ? aO("seasonPass:hyperRewardWaiting") : aO("seasonPass:hyperRewardsWaiting", {
            count: DO
          })
        }), (0, pO.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, pO.jsxs)(QO.t, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              ZO("seasonPass")
            },
            children: [(0, pO.jsx)(LO.e, {}), " ", aO("homePage:getHyperRank")]
          }), DO > 0 && (0, pO.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: DO
          })]
        }), PO && (0, pO.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, pO.jsxs)(QO.X, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: aO("homePage:giftHyperRank"),
            onClick: CO,
            children: [zO.b, xO ? (0, pO.jsxs)(pO.Fragment, {
              children: [(0, pO.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", aO("homePage:giftHyperRank")]
              }), (0, pO.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", aO("general:gift")]
              })]
            }) : (0, pO.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", aO("general:gift")]
            })]
          }), xO && (0, pO.jsx)(XO.e, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function ZO(OO) {
      (0, HO.i)(IO.d.id, Date.now()) ? (0, EO.d)({
        productId: uO.l.id,
        start: "me",
        source: OO
      }) : (0, gO.s)({
        mode: "self",
        source: OO,
        openItem: "superRank"
      })
    }
  },
  39106: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => bO,
      f: () => FO,
      g: () => mO,
      h: () => BO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(5064),
      uO = MO(4811),
      kO = MO(654);
    var aO = MO(1489),
      QO = MO(1804),
      LO = MO(5034),
      gO = MO(5237),
      zO = MO(5257),
      EO = MO(5102),
      PO = MO(1844),
      xO = MO(1602),
      XO = MO(4798),
      pO = MO(4840),
      wO = MO(1410),
      CO = MO(4887),
      ZO = MO(2768),
      KO = MO(5086),
      UO = MO(2685),
      sO = MO(2160),
      AO = MO(4203),
      RO = MO(1940),
      jO = MO(2918),
      eO = MO(6648),
      yO = MO(39115),
      iO = MO(4486),
      YO = MO(4488),
      WO = MO(3928),
      fO = MO(1386);

    function NO(OO) {
      let {
        reward: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), {
        userContext: TO
      } = (0, wO.d)(), SO = (0, WO.e)(), HO = TO.getOwnedCosmeticPacks(), IO = (0, LO.w)(DO);
      if ("cosmetic" !== DO.kind || null === DO.pack || !HO.includes(DO.pack) || null === IO) return null;
      const uO = function(OO, DO, MO) {
        if (0 === Object.keys(MO.cosmetics).length) return null === MO.emote ? null : (0, iO.v)(OO).includes(MO.emote) ? [] : [
          ["emote", (0, iO.k)(OO, MO.emote)]
        ];
        const TO = (0, YO.c)(OO.dailyDrop, DO);
        return (0, iO.n)(MO.cosmetics, OO.getPlayerCosmetics(), DO, ((OO, DO) => (0, YO.g)(TO, OO, DO)))
      }(TO, HO, IO);
      if (null === uO) return null;
      const kO = 0 === uO.length;
      return (0, fO.jsxs)(RO.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: kO,
        onClick: () => {
          (0, yO.c)(TO, uO), SO()
        },
        children: [kO && (0, fO.jsx)(PO.b, {
          name: "check"
        }), MO(kO ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var lO = MO(39121),
      dO = MO(39130),
      qO = MO(5093);

    function hO(OO) {
      let {
        reward: DO,
        rewardKey: MO,
        tileState: SO,
        claiming: HO,
        hasHyperRank: IO,
        skipPrice: uO,
        confirmedSkipPrice: kO,
        boostChoice: QO,
        onClaim: LO,
        closePreview: gO,
        reopenPreview: zO
      } = OO;
      const {
        t: EO,
        selectedLanguage: xO
      } = (0, aO.E)(), XO = (0, UO.usePurchasesAllowed)(), [pO, wO] = (0, TO.useState)(!1), [CO, KO] = (0, TO.useState)(null), yO = (0, TO.useRef)(!1), iO = (0, TO.useRef)(!0), YO = (0, TO.useRef)(MO);
      YO.current = MO;
      const {
        tier: WO
      } = MO, hO = (0, qO.c)(DO);
      (0, TO.useEffect)((() => (iO.current = !0, () => {
        iO.current = !1
      })), []), (0, TO.useEffect)((() => {
        null === kO || yO.current || (yO.current = !0, wO(!0), (0, lO.e)(WO, kO).then((OO => {
          iO.current ? (wO(!1), KO(OO)) : null !== OO && sO.g.showMessage({
            translationKey: OO
          })
        })))
      }), [kO, WO]);
      return (0, fO.jsxs)(fO.Fragment, {
        children: [(0, fO.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === SO && (0, fO.jsx)(NO, {
            reward: DO
          }), "claimable" === SO && (0, fO.jsx)(RO.m, {
            loading: HO,
            padDefaultFocus: !0,
            onClick: () => {
              LO(QO ? "use" : void 0)
            },
            children: EO(QO ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== uO || pO) && (0, fO.jsx)(RO.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: pO,
            padDefaultFocus: !0,
            onClick: () => {
              null !== uO && (async OO => {
                gO();
                const MO = await (0, lO.b)(EO, xO.code, DO, WO, OO);
                zO(MO ? OO : null)
              })(uO)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${WO}:${uO}`
            },
            children: (0, fO.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [EO("seasonPass:skipToTier", {
                tier: WO
              }), (0, fO.jsx)("span", {
                children: "\xb7"
              }), (0, fO.jsx)(AO.j, {
                amount: null !== uO && void 0 !== uO ? uO : kO
              })]
            })
          }), !IO && XO && (0, fO.jsxs)(RO.t, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              gO(), (0, dO.e)(`seasonPassLocked:${hO}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: hO
            },
            children: [(0, fO.jsx)(ZO.e, {}), " ", EO("homePage:getHyperRank")]
          })]
        }), "claimable" === SO && QO && (0, fO.jsxs)(jO.b, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: HO,
          onClick: () => {
            const OO = MO;
            LO("save").then((DO => {
              const MO = YO.current;
              DO && iO.current && MO.tier === OO.tier && MO.track === OO.track && gO()
            }))
          },
          children: [(0, fO.jsx)(eO.c, {}), EO("seasonPass:saveForLater")]
        }), null !== CO && (0, fO.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, fO.jsx)(PO.b, {
            name: "triangle-exclamation"
          }), " ", EO(CO)]
        })]
      })
    }
    var rO = MO(5254),
      cO = MO(4760);
    let JO = null;

    function BO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      mO((0, fO.jsx)(oO, {
        reward: OO,
        rewardKey: DO,
        confirmedSkipPrice: MO
      }))
    }

    function mO(OO) {
      const DO = QO.NotificationProvider.showCustomPopup({
        body: OO
      });
      JO = DO, DO.getResult().finally((() => {
        JO === DO && (JO = null)
      }))
    }

    function FO() {
      var OO;
      null === (OO = JO) || void 0 === OO || OO.tearDownNotification()
    }
    const tO = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function oO(OO) {
      var DO;
      let {
        reward: MO,
        rewardKey: SO,
        confirmedSkipPrice: uO
      } = OO;
      const {
        t: kO,
        selectedLanguage: QO
      } = (0, aO.E)(), {
        userContext: XO
      } = (0, wO.d)(), CO = (0, zO.g)("listen"), UO = "loaded" === CO.status ? CO.view : null, sO = (0, LO.B)(MO), AO = (0, TO.useMemo)((() => null === sO ? (0, LO.w)(MO) : null), [MO, sO]), {
        tier: RO,
        track: jO
      } = SO, eO = null !== UO && RO === UO.config.tierCount, yO = null !== (DO = null === UO || void 0 === UO ? void 0 : UO.tileState(SO)) && void 0 !== DO ? DO : null, iO = (0, EO.h)((0, LO.q)(MO)), YO = (0, rO.y)(), WO = "superGemBonus" === MO.kind && "claimed" === yO ? MO.bundleSku : null, {
        bonuses: NO,
        loading: lO
      } = (0, cO.c)(null !== WO), dO = null === WO ? void 0 : NO.get(WO), qO = (null === dO || void 0 === dO ? void 0 : dO.track) === jO ? "held" : yO;
      return (0, fO.jsxs)("div", {
        className: HO()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${jO}`, {
          SeasonPassRewardPreviewFinal: eO
        }),
        children: [(0, fO.jsx)(xO.b, {
          children: (0, LO.o)(MO, kO, QO.code)
        }), (0, fO.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, fO.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: kO("seasonPass:previewTier", {
              tier: RO
            })
          }), (0, fO.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === jO ? (0, fO.jsx)(ZO.e, {}) : (0, fO.jsx)(PO.b, {
              name: "star"
            }), kO("hyper" === jO ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), eO && (0, fO.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: kO("seasonPass:finalReward")
          })]
        }), (0, fO.jsxs)("div", {
          className: HO()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== iO.src
          }),
          style: null !== iO.src ? {
            "--previewGameArt": `url("${iO.src}")`
          } : void 0,
          children: [null !== sO && (0, fO.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, fO.jsx)(pO.b, {
              profileEffect: sO,
              name: XO.getPlayerName(),
              cosmetics: XO.getPlayerCosmetics()
            })
          }), null !== AO && (0, fO.jsx)(bO, {
            outfit: AO
          }), null === sO && null === AO && (0, fO.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, fO.jsx)(KO.c, {
              reward: MO
            })
          })]
        }), null !== UO && null !== yO && "empty" !== yO && (0, fO.jsxs)(fO.Fragment, {
          children: [!lO && null !== qO && "empty" !== qO && (0, fO.jsxs)("div", {
            className: HO()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${qO}`),
            children: [(0, fO.jsx)(PO.b, {
              name: tO[qO]
            }), vO(kO, UO, SO, qO, MO)]
          }), (0, fO.jsx)(hO, {
            reward: MO,
            rewardKey: SO,
            tileState: yO,
            claiming: "loaded" === CO.status && CO.claimingKeys.has((0, gO.s)(SO)),
            hasHyperRank: UO.state.hasHyperRank,
            skipPrice: (0, gO.p)(UO) && ("free" === jO || UO.state.hasHyperRank) ? (0, IO.e)(UO.config, UO.state.xp, RO) : null,
            confirmedSkipPrice: uO,
            boostChoice: (0, gO.r)(MO, UO, YO),
            onClaim: OO => zO.c.claim(SO, OO),
            closePreview: FO,
            reopenPreview: OO => {
              BO(MO, SO, OO)
            }
          })]
        })]
      })
    }

    function vO(OO, DO, MO, TO, SO) {
      let {
        tier: HO,
        track: IO
      } = MO;
      const uO = "hyper" === IO && !DO.state.hasHyperRank;
      switch (TO) {
        case "held":
          return "superGemBonus" === SO.kind ? OO("superGemBonuses:previewHeld", {
            bonus: SO.bonusGems.toLocaleString()
          }) : OO("seasonPass:claimed");
        case "claimed":
          return OO("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === SO.kind ? OO("superGemBonuses:previewClaimable") : OO("seasonPass:previewClaimable");
        case "needsHyper":
          return OO("seasonPass:previewNeedsHyper");
        default:
          return (0, gO.p)(DO) ? OO(uO ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: HO
          }) : OO("seasonPass:seasonOver")
      }
    }

    function VO(OO) {
      return void 0 !== OO && !((DO = OO).endsWith("_none") || DO === kO.f);
      var DO
    }

    function bO(OO) {
      let {
        outfit: DO,
        fallback: MO
      } = OO;
      const {
        userContext: SO
      } = (0, wO.d)(), HO = (0, TO.useRef)(null), {
        previewEmote: IO,
        playEmote: kO
      } = (0, CO.e)(), [aO, QO] = (0, TO.useState)(!1), LO = DO.emote, gO = VO(DO.cosmetics.cape) || VO(DO.cosmetics.back) ? uO.e.showcase.yaw : null;
      return aO && void 0 !== MO ? MO : (0, fO.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, fO.jsx)(XO.e, {
          ref: HO,
          framing: "showcase",
          forcedCosmetics: DO.cosmetics,
          turntableFromYaw: gO,
          sa: IO.id,
          emotePlaySeq: IO.seq,
          onReady: () => {
            var OO, DO;
            null === (OO = HO.current) || void 0 === OO || OO.resetCamera(), null === (DO = HO.current) || void 0 === DO || DO.setAllCosmetics(SO.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== LO && kO(LO)
          },
          onSetupFailed: () => {
            QO(!0)
          }
        })
      })
    }
  },
  39121: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      e: () => LO
    });
    MO(5234);
    var TO = MO(1960),
      SO = MO(4571),
      HO = MO(5034),
      IO = MO(5257),
      uO = MO(4645),
      kO = MO(5086),
      aO = MO(1386);

    function QO(OO, DO, MO, TO, SO) {
      const IO = (0, aO.jsxs)(aO.Fragment, {
        children: [(0, aO.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, aO.jsx)(kO.c, {
            reward: MO
          })
        }), (0, aO.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, aO.jsx)("b", {
            children: OO("seasonPass:skipCardTitle", {
              tier: TO
            })
          }), (0, aO.jsx)("span", {
            children: OO("seasonPass:skipCardDetail", {
              reward: (0, HO.o)(MO, OO, DO)
            })
          })]
        })]
      });
      return (0, uO.j)(OO("seasonPass:skipTitle"), IO, SO, "seasonPassSkip")
    }
    async function LO(OO, DO) {
      const MO = await IO.c.skipToTier(OO, DO);
      return SO.premiumCurrencyWalletStore.refresh(), null === MO && (0, TO.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${OO}:${DO}`
      }), MO
    }
  },
  39115: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      f: () => IO
    });
    var TO = MO(2601),
      SO = MO(1989);
    const HO = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(OO, DO) {
        OO !== this.userContext && this.sendHeld(), this.userContext = OO;
        for (const [TO, SO] of DO) this.pending.set(TO, SO);
        if (null !== this.timer) return;
        const MO = this.lastSentAt + 1100 - Date.now();
        MO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), MO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(OO) {
        const DO = Array.from(this.pending, (OO => {
          let [DO, MO] = OO;
          return {
            lD: DO,
            dD: MO
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const MO = this.heldWaiters;
        this.heldWaiters = [];
        const TO = SO.d.updateCosmetics(OO, DO).then((() => !0), (OO => (console.error("Failed to update cosmetics", OO), !1))),
          HO = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([HO, TO]).then((OO => {
          let [DO, MO] = OO;
          return this.sendsInFlight--, DO && MO
        })), this.inFlight.then((OO => {
          for (const DO of MO) DO(OO)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((OO => {
          this.heldWaiters.push(OO)
        }))
      }
    };

    function IO() {
      return HO.whenSaved()
    }

    function uO(OO, DO) {
      for (const [MO, TO] of DO) OO.setPlayerCosmetics(MO, TO);
      if (null === TO.gameBridge.latest("connectedGame").websocketUrl) HO.save(OO, DO);
      else
        for (const [MO, SO] of DO) TO.gameBridge.send("updateMyCosmetic", {
          lD: MO,
          dD: SO
        })
    }
  },
  39140: () => {},
  39148: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);