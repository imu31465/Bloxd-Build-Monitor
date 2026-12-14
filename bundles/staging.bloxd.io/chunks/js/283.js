export const id = 283;
export const ids = [283];
export const modules = {
  38612: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => GY,
      g: () => AY,
      j: () => DY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(2007),
      qY = bY(700),
      BY = bY(4084),
      VY = bY(1517),
      yY = bY(2623),
      pY = bY(1900),
      ZY = bY(2693),
      fY = bY(3059),
      CY = bY(3172),
      oY = bY(4515),
      FY = bY(3874),
      xY = bY(4701),
      KY = bY(5056),
      eY = bY(1418);

    function DY(YY, QY) {
      (0, yY.usePurchasesAllowed)(), (0, xY.j)();
      const bY = QY && (0, vY.h)(qY.g.id, Date.now());
      return (0, FY.j)() && (!YY || bY)
    }

    function GY(YY) {
      let {
        waitingCount: QY,
        hasHyperRank: bY,
        accruing: lY
      } = YY;
      const {
        t: yY
      } = (0, VY.B)(), fY = DY(bY, lY), FY = lY && (0, vY.h)(qY.g.id, Date.now()), xY = (0, KY.d)(fY && FY);
      if (!fY) return null;
      const GY = () => {
          (0, oY.d)({
            productId: BY.i.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        LY = HY()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: xY
        });
      return bY ? (0, eY.jsxs)("div", {
        className: LY,
        children: [(0, eY.jsxs)(pY.v, {
          className: "SeasonPassHyperUpsellButton",
          onClick: GY,
          children: [CY.c, " ", yY("homePage:giftHyperRank")]
        }), xY && (0, eY.jsx)(KY.c, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, eY.jsxs)("div", {
        className: LY,
        children: [QY > 0 && (0, eY.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === QY ? yY("seasonPass:hyperRewardWaiting") : yY("seasonPass:hyperRewardsWaiting", {
            count: QY
          })
        }), (0, eY.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, eY.jsxs)(pY.v, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              AY("seasonPass")
            },
            children: [(0, eY.jsx)(ZY.d, {}), " ", yY("homePage:getHyperRank")]
          }), QY > 0 && (0, eY.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: QY
          })]
        }), FY && (0, eY.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, eY.jsxs)(pY.Y, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: yY("homePage:giftHyperRank"),
            onClick: GY,
            children: [CY.c, xY ? (0, eY.jsxs)(eY.Fragment, {
              children: [(0, eY.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", yY("homePage:giftHyperRank")]
              }), (0, eY.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", yY("general:gift")]
              })]
            }) : (0, eY.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", yY("general:gift")]
            })]
          }), xY && (0, eY.jsx)(KY.c, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function AY(YY) {
      (0, vY.h)(qY.g.id, Date.now()) ? (0, oY.d)({
        productId: BY.i.id,
        start: "me",
        source: YY
      }) : (0, fY.o)({
        mode: "self",
        source: YY,
        openItem: "superRank"
      })
    }
  },
  38596: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => JY,
      f: () => aY,
      i: () => MY,
      k: () => nY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(4944),
      BY = bY(38525),
      VY = bY(717);
    var yY = bY(1517),
      pY = bY(1776),
      ZY = bY(4904),
      fY = bY(5068),
      CY = bY(5085),
      oY = bY(4969),
      FY = bY(1813),
      xY = bY(1621),
      KY = bY(4710),
      eY = bY(1914),
      DY = bY(4729),
      GY = bY(1440),
      AY = bY(4779),
      LY = bY(2693),
      mY = bY(4960),
      PY = bY(2623),
      rY = bY(2116),
      jY = bY(4120),
      cY = bY(1900),
      hY = bY(2827),
      wY = bY(6342),
      dY = bY(38605),
      gY = bY(4419),
      zY = bY(4428),
      iY = bY(3865),
      uY = bY(1418);

    function OY(YY) {
      let {
        reward: QY
      } = YY;
      const {
        t: bY
      } = (0, yY.B)(), {
        userContext: lY
      } = (0, GY.c)(), HY = (0, iY.c)(), vY = lY.getOwnedCosmeticPacks(), qY = (0, ZY.u)(QY);
      if ("cosmetic" !== QY.kind || null === QY.pack || !vY.includes(QY.pack) || null === qY) return null;
      const BY = function(YY, QY, bY) {
        if (0 === Object.keys(bY.cosmetics).length) return null === bY.emote ? null : (0, gY.z)(YY).includes(bY.emote) ? [] : [
          ["emote", (0, gY.l)(YY, bY.emote)]
        ];
        const lY = (0, zY.d)(YY.dailyDrop, QY);
        return (0, gY.p)(bY.cosmetics, YY.getPlayerCosmetics(), QY, ((YY, QY) => (0, zY.f)(lY, YY, QY)))
      }(lY, vY, qY);
      if (null === BY) return null;
      const VY = 0 === BY.length;
      return (0, uY.jsxs)(cY.e, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: VY,
        onClick: () => {
          (0, dY.b)(lY, BY), HY()
        },
        children: [VY && (0, uY.jsx)(FY.e, {
          name: "check"
        }), bY(VY ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var WY = bY(38608),
      tY = bY(38612),
      EY = bY(4965);

    function UY(YY) {
      let {
        reward: QY,
        rewardKey: bY,
        tileState: HY,
        claiming: vY,
        hasHyperRank: qY,
        skipPrice: BY,
        confirmedSkipPrice: VY,
        boostChoice: pY,
        onClaim: ZY,
        closePreview: fY,
        reopenPreview: CY
      } = YY;
      const {
        t: oY,
        selectedLanguage: xY
      } = (0, yY.B)(), KY = (0, PY.usePurchasesAllowed)(), [eY, DY] = (0, lY.useState)(!1), [GY, AY] = (0, lY.useState)(null), mY = (0, lY.useRef)(!1), dY = (0, lY.useRef)(!0), gY = (0, lY.useRef)(bY);
      gY.current = bY;
      const {
        tier: zY
      } = bY, iY = (0, EY.c)(QY);
      (0, lY.useEffect)((() => (dY.current = !0, () => {
        dY.current = !1
      })), []), (0, lY.useEffect)((() => {
        null === VY || mY.current || (mY.current = !0, DY(!0), (0, WY.f)(zY, VY).then((YY => {
          dY.current ? (DY(!1), AY(YY)) : null !== YY && rY.j.showMessage({
            translationKey: YY
          })
        })))
      }), [VY, zY]);
      return (0, uY.jsxs)(uY.Fragment, {
        children: [(0, uY.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === HY && (0, uY.jsx)(OY, {
            reward: QY
          }), "claimable" === HY && (0, uY.jsx)(cY.n, {
            loading: vY,
            padDefaultFocus: !0,
            onClick: () => {
              ZY(pY ? "use" : void 0)
            },
            children: oY(pY ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== BY || eY) && (0, uY.jsx)(cY.n, {
            className: "SeasonPassRewardPreviewSkip",
            loading: eY,
            padDefaultFocus: !0,
            onClick: () => {
              null !== BY && (async YY => {
                fY();
                const bY = await (0, WY.c)(oY, xY.code, QY, zY, YY);
                CY(bY ? YY : null)
              })(BY)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${zY}:${BY}`
            },
            children: (0, uY.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [oY("seasonPass:skipToTier", {
                tier: zY
              }), (0, uY.jsx)("span", {
                children: "\xb7"
              }), (0, uY.jsx)(jY.c, {
                amount: null !== BY && void 0 !== BY ? BY : VY
              })]
            })
          }), !qY && KY && (0, uY.jsxs)(cY.v, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              fY(), (0, tY.g)(`seasonPassLocked:${iY}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: iY
            },
            children: [(0, uY.jsx)(LY.d, {}), " ", oY("homePage:getHyperRank")]
          })]
        }), "claimable" === HY && pY && (0, uY.jsxs)(hY.e, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: vY,
          onClick: () => {
            const YY = bY;
            ZY("save").then((QY => {
              const bY = gY.current;
              QY && dY.current && bY.tier === YY.tier && bY.track === YY.track && fY()
            }))
          },
          children: [(0, uY.jsx)(wY.d, {}), oY("seasonPass:saveForLater")]
        }), null !== GY && (0, uY.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, uY.jsx)(FY.e, {
            name: "triangle-exclamation"
          }), " ", oY(GY)]
        })]
      })
    }
    var NY = bY(5083),
      IY = bY(4670);
    let sY = null;

    function nY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      MY((0, uY.jsx)(TY, {
        reward: YY,
        rewardKey: QY,
        confirmedSkipPrice: bY
      }))
    }

    function MY(YY) {
      const QY = pY.NotificationProvider.showCustomPopup({
        body: YY
      });
      sY = QY, QY.getResult().finally((() => {
        sY === QY && (sY = null)
      }))
    }

    function aY() {
      var YY;
      null === (YY = sY) || void 0 === YY || YY.tearDownNotification()
    }
    const XY = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function TY(YY) {
      var QY;
      let {
        reward: bY,
        rewardKey: HY,
        confirmedSkipPrice: BY
      } = YY;
      const {
        t: VY,
        selectedLanguage: pY
      } = (0, yY.B)(), {
        userContext: KY
      } = (0, GY.c)(), eY = (0, CY.f)("listen"), AY = "loaded" === eY.status ? eY.view : null, PY = (0, ZY.x)(bY), rY = (0, lY.useMemo)((() => null === PY ? (0, ZY.u)(bY) : null), [bY, PY]), {
        tier: jY,
        track: cY
      } = HY, hY = null !== AY && jY === AY.config.tierCount, wY = null !== (QY = null === AY || void 0 === AY ? void 0 : AY.tileState(HY)) && void 0 !== QY ? QY : null, dY = (0, oY.e)((0, ZY.o)(bY)), gY = (0, NY.x)(), zY = "superGemBonus" === bY.kind && "claimed" === wY ? bY.bundleSku : null, {
        bonuses: iY,
        loading: OY
      } = (0, IY.c)(null !== zY), WY = null === zY ? void 0 : iY.get(zY), tY = (null === WY || void 0 === WY ? void 0 : WY.track) === cY ? "held" : wY;
      return (0, uY.jsxs)("div", {
        className: vY()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${cY}`, {
          SeasonPassRewardPreviewFinal: hY
        }),
        children: [(0, uY.jsx)(xY.e, {
          children: (0, ZY.n)(bY, VY, pY.code)
        }), (0, uY.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, uY.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: VY("seasonPass:previewTier", {
              tier: jY
            })
          }), (0, uY.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === cY ? (0, uY.jsx)(LY.d, {}) : (0, uY.jsx)(FY.e, {
              name: "star"
            }), VY("hyper" === cY ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), hY && (0, uY.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: VY("seasonPass:finalReward")
          })]
        }), (0, uY.jsxs)("div", {
          className: vY()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== dY.src
          }),
          style: null !== dY.src ? {
            "--previewGameArt": `url("${dY.src}")`
          } : void 0,
          children: [null !== PY && (0, uY.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, uY.jsx)(DY.d, {
              profileEffect: PY,
              name: KY.getPlayerName(),
              cosmetics: KY.getPlayerCosmetics()
            })
          }), null !== rY && (0, uY.jsx)(JY, {
            outfit: rY
          }), null === PY && null === rY && (0, uY.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, uY.jsx)(mY.c, {
              reward: bY
            })
          })]
        }), null !== AY && null !== wY && "empty" !== wY && (0, uY.jsxs)(uY.Fragment, {
          children: [!OY && null !== tY && "empty" !== tY && (0, uY.jsxs)("div", {
            className: vY()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${tY}`),
            children: [(0, uY.jsx)(FY.e, {
              name: XY[tY]
            }), RY(VY, AY, HY, tY, bY)]
          }), (0, uY.jsx)(UY, {
            reward: bY,
            rewardKey: HY,
            tileState: wY,
            claiming: "loaded" === eY.status && eY.claimingKeys.has((0, fY.p)(HY)),
            hasHyperRank: AY.state.hasHyperRank,
            skipPrice: (0, fY.k)(AY) && ("free" === cY || AY.state.hasHyperRank) ? (0, qY.h)(AY.config, AY.state.xp, jY) : null,
            confirmedSkipPrice: BY,
            boostChoice: (0, fY.m)(bY, AY, gY),
            onClaim: YY => CY.d.claim(HY, YY),
            closePreview: aY,
            reopenPreview: YY => {
              nY(bY, HY, YY)
            }
          })]
        })]
      })
    }

    function RY(YY, QY, bY, lY, HY) {
      let {
        tier: vY,
        track: qY
      } = bY;
      const BY = "hyper" === qY && !QY.state.hasHyperRank;
      switch (lY) {
        case "held":
          return "superGemBonus" === HY.kind ? YY("superGemBonuses:previewHeld", {
            bonus: HY.bonusGems.toLocaleString()
          }) : YY("seasonPass:claimed");
        case "claimed":
          return YY("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === HY.kind ? YY("superGemBonuses:previewClaimable") : YY("seasonPass:previewClaimable");
        case "needsHyper":
          return YY("seasonPass:previewNeedsHyper");
        default:
          return (0, fY.k)(QY) ? YY(BY ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: vY
          }) : YY("seasonPass:seasonOver")
      }
    }

    function SY(YY) {
      return void 0 !== YY && !((QY = YY).endsWith("_none") || QY === VY.i);
      var QY
    }

    function JY(YY) {
      let {
        outfit: QY,
        fallback: bY
      } = YY;
      const {
        userContext: HY
      } = (0, GY.c)(), vY = (0, lY.useRef)(null), {
        previewEmote: qY,
        playEmote: VY
      } = (0, AY.f)(), [yY, pY] = (0, lY.useState)(!1), ZY = QY.emote;
      return yY && void 0 !== bY ? bY : (0, uY.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, uY.jsx)(lY.Suspense, {
          fallback: null !== bY && void 0 !== bY ? bY : (0, uY.jsx)(eY.d, {}),
          children: (0, uY.jsx)(KY.e, {
            ref: vY,
            framing: "showcase",
            forcedCosmetics: QY.cosmetics,
            turntableFromYaw: SY(QY.cosmetics.cape) || SY(QY.cosmetics.back) ? BY.b.showcase.yaw : null,
            BB: qY.id,
            emotePlaySeq: qY.seq,
            onReady: () => {
              var YY, QY;
              null === (YY = vY.current) || void 0 === YY || YY.resetCamera(), null === (QY = vY.current) || void 0 === QY || QY.setAllCosmetics(HY.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== ZY && VY(ZY)
            },
            onSetupFailed: () => {
              pY(!0)
            }
          })
        })
      })
    }
  },
  38608: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      f: () => ZY
    });
    bY(5060);
    var lY = bY(1932),
      HY = bY(4492),
      vY = bY(4904),
      qY = bY(5085),
      BY = bY(4558),
      VY = bY(4960),
      yY = bY(1418);

    function pY(YY, QY, bY, lY, HY) {
      const qY = (0, yY.jsxs)(yY.Fragment, {
        children: [(0, yY.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, yY.jsx)(VY.c, {
            reward: bY
          })
        }), (0, yY.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, yY.jsx)("b", {
            children: YY("seasonPass:skipCardTitle", {
              tier: lY
            })
          }), (0, yY.jsx)("span", {
            children: YY("seasonPass:skipCardDetail", {
              reward: (0, vY.n)(bY, YY, QY)
            })
          })]
        })]
      });
      return (0, BY.h)(YY("seasonPass:skipTitle"), qY, HY, "seasonPassSkip")
    }
    async function ZY(YY, QY) {
      const bY = await qY.d.skipToTier(YY, QY);
      return HY.premiumCurrencyWalletStore.refresh(), null === bY && (0, lY.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${YY}:${QY}`
      }), bY
    }
  },
  38605: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(2547),
      HY = bY(1956);
    const vY = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(YY, QY) {
        YY !== this.userContext && this.sendHeld(), this.userContext = YY;
        for (const [lY, HY] of QY) this.pending.set(lY, HY);
        if (null !== this.timer) return;
        const bY = this.lastSentAt + 1100 - Date.now();
        bY <= 0 ? this.send(YY) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), bY), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(YY) {
        const QY = Array.from(this.pending, (YY => {
          let [QY, bY] = YY;
          return {
            Yl: QY,
            Ql: bY
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), HY.c.updateCosmetics(YY, QY).catch((YY => {
          console.error("Failed to update cosmetics", YY)
        }))
      }
    };

    function qY(YY, QY) {
      for (const [bY, lY] of QY) YY.setPlayerCosmetics(bY, lY);
      if (null === lY.gameBridge.latest("connectedGame").websocketUrl) vY.save(YY, QY);
      else
        for (const [bY, HY] of QY) lY.gameBridge.send("updateMyCosmetic", {
          Yl: bY,
          Ql: HY
        })
    }
  },
  38644: () => {},
  38649: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);