export const id = 302;
export const ids = [302];
export const modules = {
  39357: (II, JI, iI) => {
    iI.d(JI, {
      e: () => hI,
      i: () => ZI,
      l: () => qI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(2135),
      EI = iI(749),
      gI = iI(4268),
      wI = iI(1566),
      MI = iI(2771),
      uI = iI(2008),
      xI = iI(2845),
      kI = iI(3274),
      eI = iI(3386),
      PI = iI(4797),
      DI = iI(4063),
      LI = iI(4961),
      XI = iI(5396),
      HI = iI(1453);

    function qI(II, JI) {
      (0, MI.usePurchasesAllowed)(), (0, LI.j)();
      const iI = JI && (0, mI.i)(EI.g.id, Date.now());
      return (0, DI.j)() && (!II || iI)
    }

    function hI(II) {
      let {
        waitingCount: JI,
        hasHyperRank: iI,
        accruing: pI
      } = II;
      const {
        t: MI
      } = (0, wI.D)(), kI = qI(iI, pI), DI = pI && (0, mI.i)(EI.g.id, Date.now()), LI = (0, XI.c)(kI && DI);
      if (!kI) return null;
      const hI = () => {
          (0, PI.c)({
            productId: gI.j.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        KI = rI()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: LI
        });
      return iI ? (0, HI.jsxs)("div", {
        className: KI,
        children: [(0, HI.jsxs)(uI.w, {
          className: "SeasonPassHyperUpsellButton",
          onClick: hI,
          children: [eI.e, " ", MI("homePage:giftHyperRank")]
        }), LI && (0, HI.jsx)(XI.b, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, HI.jsxs)("div", {
        className: KI,
        children: [JI > 0 && (0, HI.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === JI ? MI("seasonPass:hyperRewardWaiting") : MI("seasonPass:hyperRewardsWaiting", {
            count: JI
          })
        }), (0, HI.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, HI.jsxs)(uI.w, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              ZI("seasonPass")
            },
            children: [(0, HI.jsx)(xI.c, {}), " ", MI("homePage:getHyperRank")]
          }), JI > 0 && (0, HI.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: JI
          })]
        }), DI && (0, HI.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, HI.jsxs)(uI.V, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: MI("homePage:giftHyperRank"),
            onClick: hI,
            children: [eI.e, LI ? (0, HI.jsxs)(HI.Fragment, {
              children: [(0, HI.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", MI("homePage:giftHyperRank")]
              }), (0, HI.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", MI("general:gift")]
              })]
            }) : (0, HI.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", MI("general:gift")]
            })]
          }), LI && (0, HI.jsx)(XI.b, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function ZI(II) {
      (0, mI.i)(EI.g.id, Date.now()) ? (0, PI.c)({
        productId: gI.j.id,
        start: "me",
        source: II
      }) : (0, kI.j)({
        mode: "self",
        source: II,
        openItem: "superRank"
      })
    }
  },
  39336: (II, JI, iI) => {
    iI.d(JI, {
      d: () => vI,
      h: () => YI,
      j: () => OI,
      n: () => aI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(5251),
      gI = iI(4984),
      wI = iI(756);
    var MI = iI(1566),
      uI = iI(1857),
      xI = iI(5218),
      kI = iI(5405),
      eI = iI(5426),
      PI = iI(5288),
      DI = iI(1908),
      LI = iI(1674),
      XI = iI(4975),
      HI = iI(5024),
      qI = iI(1481),
      hI = iI(5072),
      ZI = iI(2845),
      KI = iI(5273),
      yI = iI(2771),
      cI = iI(2253),
      nI = iI(4334),
      CI = iI(2008),
      FI = iI(2987),
      NI = iI(6729),
      AI = iI(39341),
      VI = iI(4672),
      bI = iI(4680),
      WI = iI(4056),
      GI = iI(1453);

    function jI(II) {
      let {
        reward: JI
      } = II;
      const {
        t: iI
      } = (0, MI.D)(), {
        userContext: pI
      } = (0, qI.b)(), rI = (0, WI.b)(), mI = pI.getOwnedCosmeticPacks(), EI = (0, xI.u)(JI);
      if ("cosmetic" !== JI.kind || null === JI.pack || !mI.includes(JI.pack) || null === EI) return null;
      const gI = function(II, JI, iI) {
        if (0 === Object.keys(iI.cosmetics).length) return null === iI.emote ? null : (0, VI.y)(II).includes(iI.emote) ? [] : [
          ["emote", (0, VI.j)(II, iI.emote)]
        ];
        const pI = (0, bI.d)(II.dailyDrop, JI);
        return (0, VI.n)(iI.cosmetics, II.getPlayerCosmetics(), JI, ((II, JI) => (0, bI.e)(pI, II, JI)))
      }(pI, mI, EI);
      if (null === gI) return null;
      const wI = 0 === gI.length;
      return (0, GI.jsxs)(CI.g, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: wI,
        onClick: () => {
          (0, AI.d)(pI, gI), rI()
        },
        children: [wI && (0, GI.jsx)(DI.d, {
          name: "check"
        }), iI(wI ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var oI = iI(39349),
      fI = iI(39357),
      sI = iI(5279);

    function tI(II) {
      let {
        reward: JI,
        rewardKey: iI,
        tileState: rI,
        claiming: mI,
        hasHyperRank: EI,
        skipPrice: gI,
        confirmedSkipPrice: wI,
        boostChoice: uI,
        onClaim: xI,
        closePreview: kI,
        reopenPreview: eI
      } = II;
      const {
        t: PI,
        selectedLanguage: LI
      } = (0, MI.D)(), XI = (0, yI.usePurchasesAllowed)(), [HI, qI] = (0, pI.useState)(!1), [hI, KI] = (0, pI.useState)(null), AI = (0, pI.useRef)(!1), VI = (0, pI.useRef)(!0), bI = (0, pI.useRef)(iI);
      bI.current = iI;
      const {
        tier: WI
      } = iI, tI = (0, sI.d)(JI);
      (0, pI.useEffect)((() => (VI.current = !0, () => {
        VI.current = !1
      })), []), (0, pI.useEffect)((() => {
        null === wI || AI.current || (AI.current = !0, qI(!0), (0, oI.e)(WI, wI).then((II => {
          VI.current ? (qI(!1), KI(II)) : null !== II && cI.k.showMessage({
            translationKey: II
          })
        })))
      }), [wI, WI]);
      return (0, GI.jsxs)(GI.Fragment, {
        children: [(0, GI.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === rI && (0, GI.jsx)(jI, {
            reward: JI
          }), "claimable" === rI && (0, GI.jsx)(CI.p, {
            loading: mI,
            padDefaultFocus: !0,
            onClick: () => {
              xI(uI ? "use" : void 0)
            },
            children: PI(uI ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== gI || HI) && (0, GI.jsx)(CI.p, {
            className: "SeasonPassRewardPreviewSkip",
            loading: HI,
            padDefaultFocus: !0,
            onClick: () => {
              null !== gI && (async II => {
                kI();
                const iI = await (0, oI.d)(PI, LI.code, JI, WI, II);
                eI(iI ? II : null)
              })(gI)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${WI}:${gI}`
            },
            children: (0, GI.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [PI("seasonPass:skipToTier", {
                tier: WI
              }), (0, GI.jsx)("span", {
                children: "\xb7"
              }), (0, GI.jsx)(nI.b, {
                amount: null !== gI && void 0 !== gI ? gI : wI
              })]
            })
          }), !EI && XI && (0, GI.jsxs)(CI.w, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              kI(), (0, fI.i)(`seasonPassLocked:${tI}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: tI
            },
            children: [(0, GI.jsx)(ZI.c, {}), " ", PI("homePage:getHyperRank")]
          })]
        }), "claimable" === rI && uI && (0, GI.jsxs)(FI.c, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: mI,
          onClick: () => {
            const II = iI;
            xI("save").then((JI => {
              const iI = bI.current;
              JI && VI.current && iI.tier === II.tier && iI.track === II.track && kI()
            }))
          },
          children: [(0, GI.jsx)(NI.c, {}), PI("seasonPass:saveForLater")]
        }), null !== hI && (0, GI.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, GI.jsx)(DI.d, {
            name: "triangle-exclamation"
          }), " ", PI(hI)]
        })]
      })
    }
    var SI = iI(5422),
      TI = iI(4927);
    let dI = null;

    function aI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      OI((0, GI.jsx)(QI, {
        reward: II,
        rewardKey: JI,
        confirmedSkipPrice: iI
      }))
    }

    function OI(II) {
      const JI = uI.NotificationProvider.showCustomPopup({
        body: II
      });
      dI = JI, JI.getResult().finally((() => {
        dI === JI && (dI = null)
      }))
    }

    function YI() {
      var II;
      null === (II = dI) || void 0 === II || II.tearDownNotification()
    }
    const RI = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function QI(II) {
      var JI;
      let {
        reward: iI,
        rewardKey: rI,
        confirmedSkipPrice: gI
      } = II;
      const {
        t: wI,
        selectedLanguage: uI
      } = (0, MI.D)(), {
        userContext: XI
      } = (0, qI.b)(), hI = (0, eI.d)("listen"), yI = "loaded" === hI.status ? hI.view : null, cI = (0, xI.B)(iI), nI = (0, pI.useMemo)((() => null === cI ? (0, xI.u)(iI) : null), [iI, cI]), {
        tier: CI,
        track: FI
      } = rI, NI = null !== yI && CI === yI.config.tierCount, AI = null !== (JI = null === yI || void 0 === yI ? void 0 : yI.tileState(rI)) && void 0 !== JI ? JI : null, VI = (0, PI.c)((0, xI.p)(iI)), bI = (0, SI.x)(), WI = "superGemBonus" === iI.kind && "claimed" === AI ? iI.bundleSku : null, {
        bonuses: jI,
        loading: oI
      } = (0, TI.e)(null !== WI), fI = null === WI ? void 0 : jI.get(WI), sI = (null === fI || void 0 === fI ? void 0 : fI.track) === FI ? "held" : AI;
      return (0, GI.jsxs)("div", {
        className: mI()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${FI}`, {
          SeasonPassRewardPreviewFinal: NI
        }),
        children: [(0, GI.jsx)(LI.b, {
          children: (0, xI.o)(iI, wI, uI.code)
        }), (0, GI.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, GI.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: wI("seasonPass:previewTier", {
              tier: CI
            })
          }), (0, GI.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === FI ? (0, GI.jsx)(ZI.c, {}) : (0, GI.jsx)(DI.d, {
              name: "star"
            }), wI("hyper" === FI ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), NI && (0, GI.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: wI("seasonPass:finalReward")
          })]
        }), (0, GI.jsxs)("div", {
          className: mI()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== VI.src
          }),
          style: null !== VI.src ? {
            "--previewGameArt": `url("${VI.src}")`
          } : void 0,
          children: [null !== cI && (0, GI.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, GI.jsx)(HI.e, {
              profileEffect: cI,
              name: XI.getPlayerName(),
              cosmetics: XI.getPlayerCosmetics()
            })
          }), null !== nI && (0, GI.jsx)(vI, {
            outfit: nI
          }), null === cI && null === nI && (0, GI.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, GI.jsx)(KI.b, {
              reward: iI
            })
          })]
        }), null !== yI && null !== AI && "empty" !== AI && (0, GI.jsxs)(GI.Fragment, {
          children: [!oI && null !== sI && "empty" !== sI && (0, GI.jsxs)("div", {
            className: mI()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${sI}`),
            children: [(0, GI.jsx)(DI.d, {
              name: RI[sI]
            }), UI(wI, yI, rI, sI, iI)]
          }), (0, GI.jsx)(tI, {
            reward: iI,
            rewardKey: rI,
            tileState: AI,
            claiming: "loaded" === hI.status && hI.claimingKeys.has((0, kI.v)(rI)),
            hasHyperRank: yI.state.hasHyperRank,
            skipPrice: (0, kI.s)(yI) && ("free" === FI || yI.state.hasHyperRank) ? (0, EI.h)(yI.config, yI.state.xp, CI) : null,
            confirmedSkipPrice: gI,
            boostChoice: (0, kI.t)(iI, yI, bI),
            onClaim: II => eI.c.claim(rI, II),
            closePreview: YI,
            reopenPreview: II => {
              aI(iI, rI, II)
            }
          })]
        })]
      })
    }

    function UI(II, JI, iI, pI, rI) {
      let {
        tier: mI,
        track: EI
      } = iI;
      const gI = "hyper" === EI && !JI.state.hasHyperRank;
      switch (pI) {
        case "held":
          return "superGemBonus" === rI.kind ? II("superGemBonuses:previewHeld", {
            bonus: rI.bonusGems.toLocaleString()
          }) : II("seasonPass:claimed");
        case "claimed":
          return II("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === rI.kind ? II("superGemBonuses:previewClaimable") : II("seasonPass:previewClaimable");
        case "needsHyper":
          return II("seasonPass:previewNeedsHyper");
        default:
          return (0, kI.s)(JI) ? II(gI ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: mI
          }) : II("seasonPass:seasonOver")
      }
    }

    function lI(II) {
      return void 0 !== II && !((JI = II).endsWith("_none") || JI === wI.i);
      var JI
    }

    function vI(II) {
      let {
        outfit: JI,
        fallback: iI
      } = II;
      const {
        userContext: rI
      } = (0, qI.b)(), mI = (0, pI.useRef)(null), {
        previewEmote: EI,
        playEmote: wI
      } = (0, hI.c)(), [MI, uI] = (0, pI.useState)(!1), xI = JI.emote, kI = lI(JI.cosmetics.cape) || lI(JI.cosmetics.back) ? gI.e.showcase.yaw : null;
      return MI && void 0 !== iI ? iI : (0, GI.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, GI.jsx)(XI.d, {
          ref: mI,
          framing: "showcase",
          forcedCosmetics: JI.cosmetics,
          turntableFromYaw: kI,
          ag: EI.id,
          emotePlaySeq: EI.seq,
          onReady: () => {
            var II, JI;
            null === (II = mI.current) || void 0 === II || II.resetCamera(), null === (JI = mI.current) || void 0 === JI || JI.setAllCosmetics(rI.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== xI && wI(xI)
          },
          onSetupFailed: () => {
            uI(!0)
          }
        })
      })
    }
  },
  39349: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      e: () => xI
    });
    iI(5399);
    var pI = iI(2048),
      rI = iI(4752),
      mI = iI(5218),
      EI = iI(5426),
      gI = iI(4832),
      wI = iI(5273),
      MI = iI(1453);

    function uI(II, JI, iI, pI, rI) {
      const EI = (0, MI.jsxs)(MI.Fragment, {
        children: [(0, MI.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, MI.jsx)(wI.b, {
            reward: iI
          })
        }), (0, MI.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, MI.jsx)("b", {
            children: II("seasonPass:skipCardTitle", {
              tier: pI
            })
          }), (0, MI.jsx)("span", {
            children: II("seasonPass:skipCardDetail", {
              reward: (0, mI.o)(iI, II, JI)
            })
          })]
        })]
      });
      return (0, gI.i)(II("seasonPass:skipTitle"), EI, rI, "seasonPassSkip")
    }
    async function xI(II, JI) {
      const iI = await EI.c.skipToTier(II, JI);
      return rI.premiumCurrencyWalletStore.refresh(), null === iI && (0, pI.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${II}:${JI}`
      }), iI
    }
  },
  39341: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      h: () => EI
    });
    var pI = iI(2679),
      rI = iI(2066);
    const mI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(II, JI) {
        II !== this.userContext && this.sendHeld(), this.userContext = II;
        for (const [pI, rI] of JI) this.pending.set(pI, rI);
        if (null !== this.timer) return;
        const iI = this.lastSentAt + 1100 - Date.now();
        iI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), iI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const JI = Array.from(this.pending, (II => {
          let [JI, iI] = II;
          return {
            EI: JI,
            gI: iI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const iI = this.heldWaiters;
        this.heldWaiters = [];
        const pI = rI.e.updateCosmetics(II, JI).then((() => !0), (II => (console.error("Failed to update cosmetics", II), !1))),
          mI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([mI, pI]).then((II => {
          let [JI, iI] = II;
          return this.sendsInFlight--, JI && iI
        })), this.inFlight.then((II => {
          for (const JI of iI) JI(II)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((II => {
          this.heldWaiters.push(II)
        }))
      }
    };

    function EI() {
      return mI.whenSaved()
    }

    function gI(II, JI) {
      for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
      if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
      else
        for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
          EI: iI,
          gI: rI
        })
    }
  },
  39393: () => {},
  39401: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);