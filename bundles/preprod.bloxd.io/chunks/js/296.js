export const id = 296;
export const ids = [296];
export const modules = {
  38972: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => SD,
      e: () => fD,
      h: () => LD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1988),
      xD = FD(693),
      dD = FD(4090),
      uD = FD(1447),
      pD = FD(2227),
      zD = FD(1862),
      jD = FD(2845),
      tD = FD(2342),
      eD = FD(2445),
      yD = FD(4494),
      hD = FD(3881),
      rD = FD(4664),
      GD = FD(5112),
      BD = FD(1349);

    function LD(DD, JD) {
      (0, pD.usePurchasesAllowed)(), (0, rD.k)();
      const FD = JD && (0, UD.g)(xD.d.id, Date.now());
      return (0, hD.o)() && (!DD || FD)
    }

    function SD(DD) {
      let {
        waitingCount: JD,
        hasHyperRank: FD,
        accruing: kD
      } = DD;
      const {
        t: pD
      } = (0, uD.I)(), tD = LD(FD, kD), hD = kD && (0, UD.g)(xD.d.id, Date.now()), rD = (0, GD.i)(tD && hD);
      if (!tD) return null;
      const SD = () => {
          (0, yD.e)({
            productId: dD.h.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        nD = sD()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: rD
        });
      return FD ? (0, BD.jsxs)("div", {
        className: nD,
        children: [(0, BD.jsxs)(zD.w, {
          className: "SeasonPassHyperUpsellButton",
          onClick: SD,
          children: [eD.e, " ", pD("homePage:giftHyperRank")]
        }), rD && (0, BD.jsx)(GD.e, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, BD.jsxs)("div", {
        className: nD,
        children: [JD > 0 && (0, BD.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === JD ? pD("seasonPass:hyperRewardWaiting") : pD("seasonPass:hyperRewardsWaiting", {
            count: JD
          })
        }), (0, BD.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, BD.jsxs)(zD.w, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              fD("seasonPass")
            },
            children: [(0, BD.jsx)(jD.e, {}), " ", pD("homePage:getHyperRank")]
          }), JD > 0 && (0, BD.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: JD
          })]
        }), hD && (0, BD.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, BD.jsxs)(zD.X, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: pD("homePage:giftHyperRank"),
            onClick: SD,
            children: [eD.e, rD ? (0, BD.jsxs)(BD.Fragment, {
              children: [(0, BD.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", pD("homePage:giftHyperRank")]
              }), (0, BD.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", pD("general:gift")]
              })]
            }) : (0, BD.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", pD("general:gift")]
            })]
          }), rD && (0, BD.jsx)(GD.e, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function fD(DD) {
      (0, UD.g)(xD.d.id, Date.now()) ? (0, yD.e)({
        productId: dD.h.id,
        start: "me",
        source: DD
      }) : (0, tD.m)({
        mode: "self",
        source: DD,
        openItem: "superRank"
      })
    }
  },
  38955: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => WD,
      h: () => lD,
      l: () => PD,
      m: () => vD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(4956),
      dD = FD(4706),
      uD = FD(702);
    var pD = FD(1447),
      zD = FD(1748),
      jD = FD(4915),
      tD = FD(5123),
      eD = FD(5147),
      yD = FD(4987),
      hD = FD(1788),
      rD = FD(1558),
      GD = FD(4682),
      BD = FD(4701),
      LD = FD(4720),
      SD = FD(1385),
      fD = FD(4766),
      nD = FD(2845),
      qD = FD(4975),
      ID = FD(2227),
      cD = FD(2114),
      CD = FD(2449),
      ZD = FD(1862),
      VD = FD(2983),
      bD = FD(6440),
      TD = FD(38963),
      iD = FD(4401),
      mD = FD(4407),
      KD = FD(3876),
      ED = FD(1349);

    function YD(DD) {
      let {
        reward: JD
      } = DD;
      const {
        t: FD
      } = (0, pD.I)(), {
        userContext: kD
      } = (0, SD.b)(), sD = (0, KD.d)(), UD = kD.getOwnedCosmeticPacks(), xD = (0, jD.p)(JD);
      if ("cosmetic" !== JD.kind || null === JD.pack || !UD.includes(JD.pack) || null === xD) return null;
      const dD = function(DD, JD, FD) {
        if (0 === Object.keys(FD.cosmetics).length) return null === FD.emote ? null : (0, iD.x)(DD).includes(FD.emote) ? [] : [
          ["emote", (0, iD.h)(DD, FD.emote)]
        ];
        const kD = (0, mD.b)(DD.dailyDrop, JD);
        return (0, iD.l)(FD.cosmetics, DD.getPlayerCosmetics(), JD, ((DD, JD) => (0, mD.e)(kD, DD, JD)))
      }(kD, UD, xD);
      if (null === dD) return null;
      const uD = 0 === dD.length;
      return (0, ED.jsxs)(ZD.h, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: uD,
        onClick: () => {
          (0, TD.c)(kD, dD), sD()
        },
        children: [uD && (0, ED.jsx)(hD.e, {
          name: "check"
        }), FD(uD ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var MD = FD(38968),
      ND = FD(38972),
      aD = FD(4983);

    function RD(DD) {
      let {
        reward: JD,
        rewardKey: FD,
        tileState: sD,
        claiming: UD,
        hasHyperRank: xD,
        skipPrice: dD,
        confirmedSkipPrice: uD,
        boostChoice: zD,
        onClaim: jD,
        closePreview: tD,
        reopenPreview: eD
      } = DD;
      const {
        t: yD,
        selectedLanguage: rD
      } = (0, pD.I)(), GD = (0, ID.usePurchasesAllowed)(), [BD, LD] = (0, kD.useState)(!1), [SD, fD] = (0, kD.useState)(null), qD = (0, kD.useRef)(!1), TD = (0, kD.useRef)(!0), iD = (0, kD.useRef)(FD);
      iD.current = FD;
      const {
        tier: mD
      } = FD, KD = (0, aD.b)(JD);
      (0, kD.useEffect)((() => (TD.current = !0, () => {
        TD.current = !1
      })), []), (0, kD.useEffect)((() => {
        null === uD || qD.current || (qD.current = !0, LD(!0), (0, MD.d)(mD, uD).then((DD => {
          TD.current ? (LD(!1), fD(DD)) : null !== DD && cD.h.showMessage({
            translationKey: DD
          })
        })))
      }), [uD, mD]);
      return (0, ED.jsxs)(ED.Fragment, {
        children: [(0, ED.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === sD && (0, ED.jsx)(YD, {
            reward: JD
          }), "claimable" === sD && (0, ED.jsx)(ZD.q, {
            loading: UD,
            padDefaultFocus: !0,
            onClick: () => {
              jD(zD ? "use" : void 0)
            },
            children: yD(zD ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== dD || BD) && (0, ED.jsx)(ZD.q, {
            className: "SeasonPassRewardPreviewSkip",
            loading: BD,
            padDefaultFocus: !0,
            onClick: () => {
              null !== dD && (async DD => {
                tD();
                const FD = await (0, MD.b)(yD, rD.code, JD, mD, DD);
                eD(FD ? DD : null)
              })(dD)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${mD}:${dD}`
            },
            children: (0, ED.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [yD("seasonPass:skipToTier", {
                tier: mD
              }), (0, ED.jsx)("span", {
                children: "\xb7"
              }), (0, ED.jsx)(CD.d, {
                amount: null !== dD && void 0 !== dD ? dD : uD
              })]
            })
          }), !xD && GD && (0, ED.jsxs)(ZD.w, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              tD(), (0, ND.e)(`seasonPassLocked:${KD}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: KD
            },
            children: [(0, ED.jsx)(nD.e, {}), " ", yD("homePage:getHyperRank")]
          })]
        }), "claimable" === sD && zD && (0, ED.jsxs)(VD.c, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: UD,
          onClick: () => {
            const DD = FD;
            jD("save").then((JD => {
              const FD = iD.current;
              JD && TD.current && FD.tier === DD.tier && FD.track === DD.track && tD()
            }))
          },
          children: [(0, ED.jsx)(bD.b, {}), yD("seasonPass:saveForLater")]
        }), null !== SD && (0, ED.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, ED.jsx)(hD.e, {
            name: "triangle-exclamation"
          }), " ", yD(SD)]
        })]
      })
    }
    var HD = FD(5141),
      oD = FD(4632);
    let gD = null;

    function vD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      PD((0, ED.jsx)(QD, {
        reward: DD,
        rewardKey: JD,
        confirmedSkipPrice: FD
      }))
    }

    function PD(DD) {
      const JD = zD.NotificationProvider.showCustomPopup({
        body: DD
      });
      gD = JD, JD.getResult().finally((() => {
        gD === JD && (gD = null)
      }))
    }

    function lD() {
      var DD;
      null === (DD = gD) || void 0 === DD || DD.tearDownNotification()
    }
    const OD = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function QD(DD) {
      var JD;
      let {
        reward: FD,
        rewardKey: sD,
        confirmedSkipPrice: dD
      } = DD;
      const {
        t: uD,
        selectedLanguage: zD
      } = (0, pD.I)(), {
        userContext: GD
      } = (0, SD.b)(), BD = (0, eD.d)("listen"), fD = "loaded" === BD.status ? BD.view : null, ID = (0, jD.v)(FD), cD = (0, kD.useMemo)((() => null === ID ? (0, jD.p)(FD) : null), [FD, ID]), {
        tier: CD,
        track: ZD
      } = sD, VD = null !== fD && CD === fD.config.tierCount, bD = null !== (JD = null === fD || void 0 === fD ? void 0 : fD.tileState(sD)) && void 0 !== JD ? JD : null, TD = (0, yD.e)((0, jD.k)(FD)), iD = (0, HD.y)(), mD = "superGemBonus" === FD.kind && "claimed" === bD ? FD.bundleSku : null, {
        bonuses: KD,
        loading: YD
      } = (0, oD.c)(null !== mD), MD = null === mD ? void 0 : KD.get(mD), ND = (null === MD || void 0 === MD ? void 0 : MD.track) === ZD ? "held" : bD;
      return (0, ED.jsxs)("div", {
        className: UD()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${ZD}`, {
          SeasonPassRewardPreviewFinal: VD
        }),
        children: [(0, ED.jsx)(rD.c, {
          children: (0, jD.j)(FD, uD, zD.code)
        }), (0, ED.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, ED.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: uD("seasonPass:previewTier", {
              tier: CD
            })
          }), (0, ED.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === ZD ? (0, ED.jsx)(nD.e, {}) : (0, ED.jsx)(hD.e, {
              name: "star"
            }), uD("hyper" === ZD ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), VD && (0, ED.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: uD("seasonPass:finalReward")
          })]
        }), (0, ED.jsxs)("div", {
          className: UD()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== TD.src
          }),
          style: null !== TD.src ? {
            "--previewGameArt": `url("${TD.src}")`
          } : void 0,
          children: [null !== ID && (0, ED.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, ED.jsx)(LD.d, {
              profileEffect: ID,
              name: GD.getPlayerName(),
              cosmetics: GD.getPlayerCosmetics()
            })
          }), null !== cD && (0, ED.jsx)(WD, {
            outfit: cD
          }), null === ID && null === cD && (0, ED.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, ED.jsx)(qD.d, {
              reward: FD
            })
          })]
        }), null !== fD && null !== bD && "empty" !== bD && (0, ED.jsxs)(ED.Fragment, {
          children: [!YD && null !== ND && "empty" !== ND && (0, ED.jsxs)("div", {
            className: UD()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${ND}`),
            children: [(0, ED.jsx)(hD.e, {
              name: OD[ND]
            }), XD(uD, fD, sD, ND, FD)]
          }), (0, ED.jsx)(RD, {
            reward: FD,
            rewardKey: sD,
            tileState: bD,
            claiming: "loaded" === BD.status && BD.claimingKeys.has((0, tD.s)(sD)),
            hasHyperRank: fD.state.hasHyperRank,
            skipPrice: (0, tD.o)(fD) && ("free" === ZD || fD.state.hasHyperRank) ? (0, xD.j)(fD.config, fD.state.xp, CD) : null,
            confirmedSkipPrice: dD,
            boostChoice: (0, tD.p)(FD, fD, iD),
            onClaim: DD => eD.b.claim(sD, DD),
            closePreview: lD,
            reopenPreview: DD => {
              vD(FD, sD, DD)
            }
          })]
        })]
      })
    }

    function XD(DD, JD, FD, kD, sD) {
      let {
        tier: UD,
        track: xD
      } = FD;
      const dD = "hyper" === xD && !JD.state.hasHyperRank;
      switch (kD) {
        case "held":
          return "superGemBonus" === sD.kind ? DD("superGemBonuses:previewHeld", {
            bonus: sD.bonusGems.toLocaleString()
          }) : DD("seasonPass:claimed");
        case "claimed":
          return DD("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === sD.kind ? DD("superGemBonuses:previewClaimable") : DD("seasonPass:previewClaimable");
        case "needsHyper":
          return DD("seasonPass:previewNeedsHyper");
        default:
          return (0, tD.o)(JD) ? DD(dD ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: UD
          }) : DD("seasonPass:seasonOver")
      }
    }

    function wD(DD) {
      return void 0 !== DD && !((JD = DD).endsWith("_none") || JD === uD.f);
      var JD
    }

    function WD(DD) {
      let {
        outfit: JD,
        fallback: FD
      } = DD;
      const {
        userContext: sD
      } = (0, SD.b)(), UD = (0, kD.useRef)(null), {
        previewEmote: xD,
        playEmote: uD
      } = (0, fD.e)(), [pD, zD] = (0, kD.useState)(!1), jD = JD.emote, tD = wD(JD.cosmetics.cape) || wD(JD.cosmetics.back) ? dD.c.showcase.yaw : null;
      return pD && void 0 !== FD ? FD : (0, ED.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, ED.jsx)(kD.Suspense, {
          fallback: null !== FD && void 0 !== FD ? FD : (0, ED.jsx)(BD.e, {
            framing: "showcase",
            turntableFromYaw: tD
          }),
          children: (0, ED.jsx)(GD.b, {
            ref: UD,
            framing: "showcase",
            forcedCosmetics: JD.cosmetics,
            turntableFromYaw: tD,
            Qp: xD.id,
            emotePlaySeq: xD.seq,
            onReady: () => {
              var DD, JD;
              null === (DD = UD.current) || void 0 === DD || DD.resetCamera(), null === (JD = UD.current) || void 0 === JD || JD.setAllCosmetics(sD.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== jD && uD(jD)
            },
            onSetupFailed: () => {
              zD(!0)
            }
          })
        })
      })
    }
  },
  38968: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      d: () => jD
    });
    FD(5120);
    var kD = FD(1902),
      sD = FD(2326),
      UD = FD(4915),
      xD = FD(5147),
      dD = FD(4518),
      uD = FD(4975),
      pD = FD(1349);

    function zD(DD, JD, FD, kD, sD) {
      const xD = (0, pD.jsxs)(pD.Fragment, {
        children: [(0, pD.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, pD.jsx)(uD.d, {
            reward: FD
          })
        }), (0, pD.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, pD.jsx)("b", {
            children: DD("seasonPass:skipCardTitle", {
              tier: kD
            })
          }), (0, pD.jsx)("span", {
            children: DD("seasonPass:skipCardDetail", {
              reward: (0, UD.j)(FD, DD, JD)
            })
          })]
        })]
      });
      return (0, dD.j)(DD("seasonPass:skipTitle"), xD, sD, "seasonPassSkip")
    }
    async function jD(DD, JD) {
      const FD = await xD.b.skipToTier(DD, JD);
      return sD.premiumCurrencyWalletStore.refresh(), null === FD && (0, kD.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${DD}:${JD}`
      }), FD
    }
  },
  38963: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      e: () => xD
    });
    var kD = FD(2711),
      sD = FD(1927);
    const UD = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(DD, JD) {
        DD !== this.userContext && this.sendHeld(), this.userContext = DD;
        for (const [kD, sD] of JD) this.pending.set(kD, sD);
        if (null !== this.timer) return;
        const FD = this.lastSentAt + 1100 - Date.now();
        FD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(DD) {
        const JD = Array.from(this.pending, (DD => {
          let [JD, FD] = DD;
          return {
            BD: JD,
            LD: FD
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const FD = this.heldWaiters;
        this.heldWaiters = [];
        const kD = sD.b.updateCosmetics(DD, JD).then((() => !0), (DD => (console.error("Failed to update cosmetics", DD), !1))),
          UD = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([UD, kD]).then((DD => {
          let [JD, FD] = DD;
          return this.sendsInFlight--, JD && FD
        })), this.inFlight.then((DD => {
          for (const JD of FD) JD(DD)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((DD => {
          this.heldWaiters.push(DD)
        }))
      }
    };

    function xD() {
      return UD.whenSaved()
    }

    function dD(DD, JD) {
      for (const [FD, kD] of JD) DD.setPlayerCosmetics(FD, kD);
      if (null === kD.gameBridge.latest("connectedGame").websocketUrl) UD.save(DD, JD);
      else
        for (const [FD, sD] of JD) kD.gameBridge.send("updateMyCosmetic", {
          BD: FD,
          LD: sD
        })
    }
  },
  38993: () => {},
  39001: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);