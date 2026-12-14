export const id = 276;
export const ids = [276];
export const modules = {
  37487: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => MT,
      e: () => uT,
      f: () => DT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1947),
      xT = NT(695),
      YT = NT(3995),
      GT = NT(1414),
      oT = NT(2581),
      VT = NT(1828),
      hT = NT(2646),
      mT = NT(3040),
      WT = NT(3146),
      BT = NT(4428),
      FT = NT(3799),
      RT = NT(4603),
      ST = NT(4961),
      AT = NT(1513);

    function DT(TT, wT) {
      (0, oT.usePurchasesAllowed)(), (0, RT.j)();
      const NT = wT && (0, rT.e)(xT.c.id, Date.now());
      return (0, FT.k)() && (!TT || NT)
    }

    function MT(TT) {
      let {
        waitingCount: wT,
        hasHyperRank: NT,
        accruing: dT
      } = TT;
      const {
        t: oT
      } = (0, GT.G)(), mT = DT(NT, dT), FT = dT && (0, rT.e)(xT.c.id, Date.now()), RT = (0, ST.f)(mT && FT);
      if (!mT) return null;
      const MT = () => {
          (0, BT.e)({
            productId: YT.g.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        fT = yT()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: RT
        });
      return NT ? (0, AT.jsxs)("div", {
        className: fT,
        children: [(0, AT.jsxs)(VT.s, {
          className: "SeasonPassHyperUpsellButton",
          onClick: MT,
          children: [WT.c, " ", oT("homePage:giftHyperRank")]
        }), RT && (0, AT.jsx)(ST.c, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, AT.jsxs)("div", {
        className: fT,
        children: [wT > 0 && (0, AT.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === wT ? oT("seasonPass:hyperRewardWaiting") : oT("seasonPass:hyperRewardsWaiting", {
            count: wT
          })
        }), (0, AT.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, AT.jsxs)(VT.s, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              uT("seasonPass")
            },
            children: [(0, AT.jsx)(hT.c, {}), " ", oT("homePage:getHyperRank")]
          }), wT > 0 && (0, AT.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: wT
          })]
        }), FT && (0, AT.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, AT.jsxs)(VT.W, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: oT("homePage:giftHyperRank"),
            onClick: MT,
            children: [WT.c, RT ? (0, AT.jsxs)(AT.Fragment, {
              children: [(0, AT.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", oT("homePage:giftHyperRank")]
              }), (0, AT.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", oT("general:gift")]
              })]
            }) : (0, AT.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", oT("general:gift")]
            })]
          }), RT && (0, AT.jsx)(ST.c, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function uT(TT) {
      (0, rT.e)(xT.c.id, Date.now()) ? (0, BT.e)({
        productId: YT.g.id,
        start: "me",
        source: TT
      }) : (0, mT.j)({
        mode: "self",
        source: TT,
        openItem: "superRank"
      })
    }
  },
  37470: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => tT,
      f: () => JT,
      j: () => vT,
      m: () => nT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(4848),
      YT = NT(37431),
      GT = NT(706);
    var oT = NT(1414),
      VT = NT(1720),
      hT = NT(4814),
      mT = NT(4979),
      WT = NT(4994),
      BT = NT(4863),
      FT = NT(1763),
      RT = NT(1535),
      ST = NT(4619),
      AT = NT(1842),
      DT = NT(4640),
      MT = NT(1337),
      uT = NT(4687),
      fT = NT(2646),
      kT = NT(4861),
      XT = NT(2581),
      UT = NT(2051),
      lT = NT(4044),
      bT = NT(1828),
      gT = NT(2779),
      eT = NT(6188),
      LT = NT(37475),
      ET = NT(4314),
      iT = NT(4318),
      cT = NT(3792),
      KT = NT(1513);

    function jT(TT) {
      let {
        reward: wT
      } = TT;
      const {
        t: NT
      } = (0, oT.G)(), {
        userContext: dT
      } = (0, MT.b)(), yT = (0, cT.c)(), rT = dT.getOwnedCosmeticPacks(), xT = (0, hT.u)(wT);
      if ("cosmetic" !== wT.kind || null === wT.pack || !rT.includes(wT.pack) || null === xT) return null;
      const YT = function(TT, wT, NT) {
        if (0 === Object.keys(NT.cosmetics).length) return null === NT.emote ? null : (0, ET.s)(TT).includes(NT.emote) ? [] : [
          ["emote", (0, ET.m)(TT, NT.emote)]
        ];
        const dT = (0, iT.c)(TT.dailyDrop, wT);
        return (0, ET.q)(NT.cosmetics, TT.getPlayerCosmetics(), wT, ((TT, wT) => (0, iT.g)(dT, TT, wT)))
      }(dT, rT, xT);
      if (null === YT) return null;
      const GT = 0 === YT.length;
      return (0, KT.jsxs)(bT.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: GT,
        onClick: () => {
          (0, LT.b)(dT, YT), yT()
        },
        children: [GT && (0, KT.jsx)(FT.d, {
          name: "check"
        }), NT(GT ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var PT = NT(37479),
      qT = NT(37487);

    function zT(TT) {
      let {
        reward: wT,
        rewardKey: NT,
        tileState: yT,
        claiming: rT,
        hasHyperRank: xT,
        skipPrice: YT,
        confirmedSkipPrice: GT,
        boostChoice: VT,
        onClaim: hT,
        closePreview: mT,
        reopenPreview: WT
      } = TT;
      const {
        t: BT,
        selectedLanguage: RT
      } = (0, oT.G)(), ST = (0, XT.usePurchasesAllowed)(), [AT, DT] = (0, dT.useState)(!1), [MT, uT] = (0, dT.useState)(null), kT = (0, dT.useRef)(!1), LT = (0, dT.useRef)(!0), ET = (0, dT.useRef)(NT);
      ET.current = NT;
      const {
        tier: iT
      } = NT;
      (0, dT.useEffect)((() => (LT.current = !0, () => {
        LT.current = !1
      })), []), (0, dT.useEffect)((() => {
        null === GT || kT.current || (kT.current = !0, DT(!0), (0, PT.e)(iT, GT).then((TT => {
          LT.current ? (DT(!1), uT(TT)) : null !== TT && UT.f.showMessage({
            translationKey: TT
          })
        })))
      }), [GT, iT]);
      return (0, KT.jsxs)(KT.Fragment, {
        children: [(0, KT.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === yT && (0, KT.jsx)(jT, {
            reward: wT
          }), "claimable" === yT && (0, KT.jsx)(bT.m, {
            loading: rT,
            padDefaultFocus: !0,
            onClick: () => {
              hT(VT ? "use" : void 0)
            },
            children: BT(VT ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== YT || AT) && (0, KT.jsx)(bT.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: AT,
            padDefaultFocus: !0,
            onClick: () => {
              null !== YT && (async TT => {
                mT();
                const NT = await (0, PT.d)(BT, RT.code, wT, iT, TT);
                WT(NT ? TT : null)
              })(YT)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${iT}:${YT}`
            },
            children: (0, KT.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [BT("seasonPass:skipToTier", {
                tier: iT
              }), (0, KT.jsx)("span", {
                children: "\xb7"
              }), (0, KT.jsx)(lT.d, {
                amount: null !== YT && void 0 !== YT ? YT : GT
              })]
            })
          }), !xT && ST && (0, KT.jsxs)(bT.s, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              mT(), (0, qT.e)("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === wT.kind ? wT.id : wT.kind
            },
            children: [(0, KT.jsx)(fT.c, {}), " ", BT("homePage:getHyperRank")]
          })]
        }), "claimable" === yT && VT && (0, KT.jsxs)(gT.b, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: rT,
          onClick: () => {
            const TT = NT;
            hT("save").then((wT => {
              const NT = ET.current;
              wT && LT.current && NT.tier === TT.tier && NT.track === TT.track && mT()
            }))
          },
          children: [(0, KT.jsx)(eT.c, {}), BT("seasonPass:saveForLater")]
        }), null !== MT && (0, KT.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, KT.jsx)(FT.d, {
            name: "triangle-exclamation"
          }), " ", BT(MT)]
        })]
      })
    }
    var sT = NT(4991),
      aT = NT(4583);
    let pT = null;

    function nT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      vT((0, KT.jsx)(CT, {
        reward: TT,
        rewardKey: wT,
        confirmedSkipPrice: NT
      }))
    }

    function vT(TT) {
      const wT = VT.NotificationProvider.showCustomPopup({
        body: TT
      });
      pT = wT, wT.getResult().finally((() => {
        pT === wT && (pT = null)
      }))
    }

    function JT() {
      var TT;
      null === (TT = pT) || void 0 === TT || TT.tearDownNotification()
    }
    const OT = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function CT(TT) {
      var wT;
      let {
        reward: NT,
        rewardKey: yT,
        confirmedSkipPrice: YT
      } = TT;
      const {
        t: GT,
        selectedLanguage: VT
      } = (0, oT.G)(), {
        userContext: ST
      } = (0, MT.b)(), AT = (0, WT.d)("listen"), uT = "loaded" === AT.status ? AT.view : null, XT = (0, hT.C)(NT), UT = (0, dT.useMemo)((() => null === XT ? (0, hT.u)(NT) : null), [NT, XT]), {
        tier: lT,
        track: bT
      } = yT, gT = null !== uT && lT === uT.config.tierCount, eT = null !== (wT = null === uT || void 0 === uT ? void 0 : uT.tileState(yT)) && void 0 !== wT ? wT : null, LT = (0, BT.f)((0, hT.o)(NT)), ET = (0, sT.v)(), iT = "superGemBonus" === NT.kind && "claimed" === eT ? NT.bundleSku : null, {
        bonuses: cT,
        loading: jT
      } = (0, aT.b)(null !== iT), PT = null === iT ? void 0 : cT.get(iT), qT = (null === PT || void 0 === PT ? void 0 : PT.track) === bT ? "held" : eT;
      return (0, KT.jsxs)("div", {
        className: rT()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${bT}`, {
          SeasonPassRewardPreviewFinal: gT
        }),
        children: [(0, KT.jsx)(RT.b, {
          children: (0, hT.m)(NT, GT, VT.code)
        }), (0, KT.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, KT.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: GT("seasonPass:previewTier", {
              tier: lT
            })
          }), (0, KT.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === bT ? (0, KT.jsx)(fT.c, {}) : (0, KT.jsx)(FT.d, {
              name: "star"
            }), GT("hyper" === bT ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), gT && (0, KT.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: GT("seasonPass:finalReward")
          })]
        }), (0, KT.jsxs)("div", {
          className: rT()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== LT.src
          }),
          style: null !== LT.src ? {
            "--previewGameArt": `url("${LT.src}")`
          } : void 0,
          children: [null !== XT && (0, KT.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, KT.jsx)(DT.d, {
              profileEffect: XT,
              name: ST.getPlayerName(),
              cosmetics: ST.getPlayerCosmetics()
            })
          }), null !== UT && (0, KT.jsx)(tT, {
            outfit: UT
          }), null === XT && null === UT && (0, KT.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, KT.jsx)(kT.d, {
              reward: NT
            })
          })]
        }), null !== uT && null !== eT && "empty" !== eT && (0, KT.jsxs)(KT.Fragment, {
          children: [!jT && null !== qT && "empty" !== qT && (0, KT.jsxs)("div", {
            className: rT()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${qT}`),
            children: [(0, KT.jsx)(FT.d, {
              name: OT[qT]
            }), ZT(GT, uT, yT, qT, NT)]
          }), (0, KT.jsx)(zT, {
            reward: NT,
            rewardKey: yT,
            tileState: eT,
            claiming: "loaded" === AT.status && AT.claimingKeys.has((0, mT.u)(yT)),
            hasHyperRank: uT.state.hasHyperRank,
            skipPrice: (0, mT.p)(uT) && ("free" === bT || uT.state.hasHyperRank) ? (0, xT.g)(uT.config, uT.state.xp, lT) : null,
            confirmedSkipPrice: YT,
            boostChoice: (0, mT.s)(NT, uT, ET),
            onClaim: TT => WT.b.claim(yT, TT),
            closePreview: JT,
            reopenPreview: TT => {
              nT(NT, yT, TT)
            }
          })]
        })]
      })
    }

    function ZT(TT, wT, NT, dT, yT) {
      let {
        tier: rT,
        track: xT
      } = NT;
      const YT = "hyper" === xT && !wT.state.hasHyperRank;
      switch (dT) {
        case "held":
          return "superGemBonus" === yT.kind ? TT("superGemBonuses:previewHeld", {
            bonus: yT.bonusGems.toLocaleString()
          }) : TT("seasonPass:claimed");
        case "claimed":
          return TT("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === yT.kind ? TT("superGemBonuses:previewClaimable") : TT("seasonPass:previewClaimable");
        case "needsHyper":
          return TT("seasonPass:previewNeedsHyper");
        default:
          return (0, mT.p)(wT) ? TT(YT ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: rT
          }) : TT("seasonPass:seasonOver")
      }
    }

    function IT(TT) {
      return void 0 !== TT && !((wT = TT).endsWith("_none") || wT === GT.f);
      var wT
    }

    function tT(TT) {
      let {
        outfit: wT,
        fallback: NT
      } = TT;
      const {
        userContext: yT
      } = (0, MT.b)(), rT = (0, dT.useRef)(null), {
        previewEmote: xT,
        playEmote: GT
      } = (0, uT.h)(), [oT, VT] = (0, dT.useState)(!1), hT = wT.emote;
      return oT && void 0 !== NT ? NT : (0, KT.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, KT.jsx)(dT.Suspense, {
          fallback: null !== NT && void 0 !== NT ? NT : (0, KT.jsx)(AT.b, {}),
          children: (0, KT.jsx)(ST.d, {
            ref: rT,
            framing: "showcase",
            forcedCosmetics: wT.cosmetics,
            turntableFromYaw: IT(wT.cosmetics.cape) || IT(wT.cosmetics.back) ? YT.c.showcase.yaw : null,
            wY: xT.id,
            emotePlaySeq: xT.seq,
            onReady: () => {
              var TT, wT;
              null === (TT = rT.current) || void 0 === TT || TT.resetCamera(), null === (wT = rT.current) || void 0 === wT || wT.setAllCosmetics(yT.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== hT && GT(hT)
            },
            onSetupFailed: () => {
              VT(!0)
            }
          })
        })
      })
    }
  },
  37479: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT,
      e: () => hT
    });
    NT(4970);
    var dT = NT(1860),
      yT = NT(4393),
      rT = NT(4814),
      xT = NT(4994),
      YT = NT(4474),
      GT = NT(4861),
      oT = NT(1513);

    function VT(TT, wT, NT, dT, yT) {
      const xT = (0, oT.jsxs)(oT.Fragment, {
        children: [(0, oT.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, oT.jsx)(GT.d, {
            reward: NT
          })
        }), (0, oT.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, oT.jsx)("b", {
            children: TT("seasonPass:skipCardTitle", {
              tier: dT
            })
          }), (0, oT.jsx)("span", {
            children: TT("seasonPass:skipCardDetail", {
              reward: (0, rT.m)(NT, TT, wT)
            })
          })]
        })]
      });
      return (0, YT.g)(TT("seasonPass:skipTitle"), xT, yT, "seasonPassSkip")
    }
    async function hT(TT, wT) {
      const NT = await xT.b.skipToTier(TT, wT);
      return yT.premiumCurrencyWalletStore.refresh(), null === NT && (0, dT.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${TT}:${wT}`
      }), NT
    }
  },
  37475: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(2496),
      yT = NT(1876);
    const rT = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(TT, wT) {
        TT !== this.userContext && this.sendHeld(), this.userContext = TT;
        for (const [dT, yT] of wT) this.pending.set(dT, yT);
        if (null !== this.timer) return;
        const NT = this.lastSentAt + 1100 - Date.now();
        NT <= 0 ? this.send(TT) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), NT), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(TT) {
        const wT = Array.from(this.pending, (TT => {
          let [wT, NT] = TT;
          return {
            uN: wT,
            fN: NT
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), yT.e.updateCosmetics(TT, wT).catch((TT => {
          console.error("Failed to update cosmetics", TT)
        }))
      }
    };

    function xT(TT, wT) {
      for (const [NT, dT] of wT) TT.setPlayerCosmetics(NT, dT);
      if (null === dT.gameBridge.latest("connectedGame").websocketUrl) rT.save(TT, wT);
      else
        for (const [NT, yT] of wT) dT.gameBridge.send("updateMyCosmetic", {
          uN: NT,
          fN: yT
        })
    }
  },
  37498: () => {},
  37504: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);