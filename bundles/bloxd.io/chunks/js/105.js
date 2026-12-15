export const id = 105;
export const ids = [105, 267, 268];
export const modules = {
  38077: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      d: () => nO,
      e: () => dO,
      f: () => zO
    });
    var kO = EO(404),
      LO = EO(38079);

    function zO(OO) {
      return Object.entries(OO).sort(((OO, yO) => yO[1] - OO[1]))
    }

    function nO(OO, yO) {
      var EO, kO;
      return null !== (EO = null === yO || void 0 === yO || null === (kO = yO[OO]) || void 0 === kO ? void 0 : kO.icon) && void 0 !== EO ? EO : `${OO} Enchantment`
    }

    function dO(OO, yO) {
      var EO;
      return `${OO}\xa0${null!==(EO=(0,kO.F)(yO))&&void 0!==EO?EO:yO}`
    }

    function BO(OO, yO, EO) {
      const BO = zO(yO),
        HO = (0, kO.kb)(OO);
      HO.push(OO ? "\n\n" : "\n");
      for (const [kO, LO] of BO) HO.push({
        icon: nO(kO, EO),
        style: {
          fontSize: "1.5rem"
        }
      }), HO.push({
        str: `${dO(kO,LO)}\n`
      });
      HO.push({
        str: "\n"
      });
      for (const [kO, zO] of BO) {
        var QO, hO;
        const OO = nO(kO, EO),
          yO = null !== (QO = null === EO || void 0 === EO || null === (hO = EO[kO]) || void 0 === hO ? void 0 : hO.description) && void 0 !== QO ? QO : (0, LO.f)(kO);
        HO.push({
          icon: OO,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), HO.push({
          str: yO,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), HO.push({
          str: "\n"
        })
      }
      return HO
    }
  },
  38087: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO,
      i: () => UO,
      l: () => bO,
      p: () => BO,
      r: () => DO,
      u: () => QO,
      v: () => VO,
      w: () => wO,
      x: () => hO
    });
    var kO = EO(399),
      LO = EO(692),
      zO = EO(404),
      nO = EO(3775),
      dO = EO(38077);

    function BO(OO, yO) {
      var EO;
      let {
        player: kO,
        chestOrCreative: LO
      } = OO;
      var zO;
      return yO < kO.length ? null !== (zO = kO[yO]) && void 0 !== zO ? zO : null : null !== (EO = LO[yO - kO.length]) && void 0 !== EO ? EO : null
    }

    function HO(OO) {
      var yO;
      return null !== (yO = OO.amount) && void 0 !== yO ? yO : 0
    }

    function QO(OO) {
      return 0 === OO.button || void 0 === OO.button
    }

    function hO(OO) {
      return !!OO.shiftKey
    }

    function VO(OO) {
      return "touches" in OO || "touch" === OO.pointerType || "pen" === OO.pointerType
    }
    const tO = new Set,
      gO = 50;

    function wO(OO, yO) {
      var EO;
      const kO = null === (EO = OO[yO]) || void 0 === EO ? void 0 : EO.displayName;
      return (0, LO.C)(kO) ? "string" !== typeof yO ? "" : (!tO.has(yO) && tO.size < gO && (tO.add(yO), console.warn(`No item called "${yO}", so its hover shows the name as given`)), yO) : kO
    }

    function bO(OO, yO, EO) {
      var BO, HO, QO, hO, VO, tO, gO, bO, DO, UO, RO, KO, cO, FO;
      const fO = OO.attributes,
        GO = null !== (BO = null === (HO = yO[OO.name]) || void 0 === HO ? void 0 : HO.rootName) && void 0 !== BO ? BO : OO.name,
        ZO = null !== (QO = null !== (hO = fO.customDisplayName) && void 0 !== hO ? hO : null === (VO = yO[OO.name]) || void 0 === VO ? void 0 : VO.displayName) && void 0 !== QO ? QO : wO(yO, GO);
      let vO = ZO;
      const JO = null === (tO = fO.customAttributes) || void 0 === tO ? void 0 : tO.enchantmentTier;
      JO && (vO = (0, zO.kb)(ZO, {
        colour: zO.cb[JO]
      }));
      const pO = null !== (gO = null !== (bO = null !== (DO = function(OO, yO) {
        var EO;
        if (void 0 === OO || null !== (EO = yO.customAttributes) && void 0 !== EO && EO.author) return OO;
        const LO = (0, kO.Rb)(OO);
        return LO.every((OO => "string" === typeof OO)) ? OO : LO.map((OO => "string" === typeof OO ? OO : {
          icon: OO.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(fO.customDescription, fO)) && void 0 !== DO ? DO : null === (UO = yO[OO.name]) || void 0 === UO ? void 0 : UO.description) && void 0 !== bO ? bO : null === (RO = yO[GO]) || void 0 === RO ? void 0 : RO.description) && void 0 !== gO ? gO : "";
      let mO = pO;
      if (null !== (KO = fO.customAttributes) && void 0 !== KO && KO.enchantments) mO = (0, dO.b)(pO, fO.customAttributes.enchantments, fO.customAttributes.enchantmentData);
      else if (EO[GO]) mO = (0, zO.kb)(pO), mO.push({
        str: "\n"
      }), mO.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (cO = fO.customAttributes) && void 0 !== cO && cO.mobSettings) {
        var jO, sO;
        const OO = fO.customAttributes.mobSettings;
        var oO, iO;
        if (mO = [], (0, LO.C)(fO.customAttributes.health) || (mO.push({
            str: "\n"
          }), mO.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), mO.push({
            str: " "
          }), mO.push({
            str: fO.customAttributes.health.toString()
          }), (0, LO.C)(OO.maxHealth) || (mO.push({
            str: "/"
          }), mO.push({
            str: OO.maxHealth.toString()
          }))), !(0, LO.C)(OO.attackDamage) && OO.attackDamage > 0 && (mO.push({
            str: "\n"
          }), mO.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), mO.push({
            str: " "
          }), mO.push({
            str: OO.attackDamage.toString()
          })), !(0, LO.C)(OO.secondaryAttackDamage) && OO.secondaryAttackDamage > 0 && (mO.push({
            str: "\n"
          }), mO.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), mO.push({
            str: " "
          }), mO.push({
            str: OO.secondaryAttackDamage.toString()
          })), (0, LO.C)(OO.baseRunningSpeed) || (mO.push({
            str: "\n"
          }), mO.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), mO.push({
            str: " "
          }), mO.push({
            str: OO.baseRunningSpeed.toFixed(2)
          })), "Saddled" === OO.metaInfo) mO.push({
          str: "\n"
        }), mO.push({
          str: {
            translationKey: "general:has"
          }
        }), mO.push({
          str: " "
        }), mO.push({
          icon: null !== (oO = null === (iO = OO.tameInfo) || void 0 === iO ? void 0 : iO.saddleItemName) && void 0 !== oO ? oO : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (mO.push({
            str: "\n"
          }), mO.push({
            str: "\n"
          }), OO.petInfo && null !== (jO = OO.tameInfo) && void 0 !== jO && jO.supportsFriendship) {
          const yO = nO.d.getIconsFromFriendshipPoints(OO.petInfo.friendshipPoints);
          for (const OO of yO) mO.push({
            icon: OO,
            style: {
              fontSize: "1.5em"
            }
          });
          mO.push({
            str: "\n"
          });
          const EO = nO.d.getMobHungerLevel(OO.petInfo.lastFedAt);
          for (const OO of nO.d.hungerLevelIcons[EO]) mO.push({
            icon: OO,
            style: {
              fontSize: "1.5em"
            }
          });
          mO.push({
            str: " "
          }), mO.push({
            str: nO.d.hungerLevelTranslations[EO],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (OO.tameInfo && null !== (sO = OO.tameInfo) && void 0 !== sO && sO.supportsFriendship) {
          var lO, TO;
          let yO = null !== (lO = OO.tameInfo.likedFoods) && void 0 !== lO ? lO : [];
          mO.push({
            str: "\n"
          }), mO.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: nO.d.feedTextColours[nO.d.MobFoodType.Superliked]
            }
          }), mO.push({
            str: " "
          }), null !== (TO = OO.petInfo) && void 0 !== TO && TO.superlikedFoodKnown ? (mO.push({
            icon: OO.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), yO = yO.filter((yO => yO !== OO.petInfo.superlikedFood))) : mO.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), mO.push({
            str: "\n"
          }), mO.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: nO.d.feedTextColours[nO.d.MobFoodType.Liked]
            }
          }), mO.push({
            str: " "
          });
          for (const OO of yO) mO.push({
            icon: OO,
            style: {
              fontSize: "1.5em"
            }
          });
          mO.push({
            str: "\n"
          }), mO.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: nO.d.feedTextColours[nO.d.MobFoodType.Neutral]
            }
          }), mO.push({
            str: " "
          });
          for (const EO of null !== (uO = OO.tameInfo.neutralFoods) && void 0 !== uO ? uO : []) {
            var uO;
            mO.push({
              icon: EO,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          mO.push({
            str: "\n"
          }), mO.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: nO.d.feedTextColours[nO.d.MobFoodType.Disliked]
            }
          }), mO.push({
            str: " "
          });
          for (const EO of null !== (qO = OO.tameInfo.dislikedFoods) && void 0 !== qO ? qO : []) {
            var qO;
            mO.push({
              icon: EO,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        mO.length > 0 ? (mO.shift(), mO.unshift(...(0, zO.kb)(pO))) : mO = (0, zO.kb)(pO)
      }
      return {
        name: vO,
        desc: mO,
        fontStyle: null !== (FO = fO.customAttributes) && void 0 !== FO && FO.author ? "italic" : "normal"
      }
    }

    function DO(OO, yO, EO, kO) {
      const LO = BO(OO, EO),
        zO = BO(OO, kO);
      if (!LO) return !1;
      const nO = yO[LO.name].armourReduction,
        dO = yO[zO.name].armourReduction;
      if (dO === nO) {
        var HO, QO, hO, VO;
        const OO = null !== (HO = null === (QO = LO.attributes.customAttributes) || void 0 === QO ? void 0 : QO.enchantmentTier) && void 0 !== HO ? HO : "Tier 0",
          yO = null !== (hO = null === (VO = zO.attributes.customAttributes) || void 0 === VO ? void 0 : VO.enchantmentTier) && void 0 !== hO ? hO : "Tier 0";
        return parseInt(OO.replace("Tier ", "")) >= parseInt(yO.replace("Tier ", ""))
      }
      return nO > dO
    }

    function UO(OO) {
      let yO;
      if ("number" === typeof OO) {
        const EO = document.querySelector(`[data-inven-idx="${OO}"]`);
        if (!EO) return null;
        yO = EO.getBoundingClientRect()
      } else yO = OO.getBoundingClientRect();
      return {
        x: yO.left + yO.width / 2,
        y: yO.top + yO.height / 2
      }
    }
  },
  37829: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => tO,
      c: () => gO,
      e: () => wO
    });
    var kO = EO(1431),
      LO = EO(58),
      zO = EO(37834),
      nO = EO(1603),
      dO = EO(6501),
      BO = EO(4023),
      HO = EO(92),
      QO = EO(2498),
      hO = EO(1772),
      VO = EO(1265);

    function tO(OO) {
      let {
        show: yO,
        onClose: EO
      } = OO;
      const {
        requestedGameNameWithVariation: LO,
        lobbyName: zO,
        shownLobbyName: nO
      } = (0, QO.k)("connectedGame"), tO = (0, BO.e)(LO, zO, !1);
      return HO.featureFlags.canUseInviteLinks && (0, VO.jsx)(dO.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: yO,
        close: EO,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, VO.jsxs)(kO.b, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, VO.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, VO.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, VO.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === tO ? (0, VO.jsx)(hO.d, {}) : tO, (0, VO.jsx)("br", {}), "Lobby Name: ", nO, (0, VO.jsx)("br", {}), (0, VO.jsx)("br", {}), (0, VO.jsx)("br", {}), (0, VO.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, VO.jsx)(gO, {})]
        })
      })
    }

    function gO() {
      var OO;
      const yO = null !== (OO = wO(HO.featureFlags.canUseInviteLinks)) && void 0 !== OO ? OO : "Loading Link...";
      return HO.featureFlags.canUseInviteLinks && (0, VO.jsx)(zO.d, {
        text: yO
      })
    }

    function wO(OO) {
      const [yO, EO] = (0, LO.useState)(null);
      return (0, LO.useEffect)((() => {
        if (!OO) return;
        let yO = !0;
        return (0, nO.z)().then((OO => {
          yO && EO(OO)
        })).catch((OO => {
          console.error("Failed to get invite link:", OO)
        })), () => {
          yO = !1
        }
      }), [OO]), yO
    }
  },
  37724: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => DO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(74),
      dO = EO(37732),
      BO = EO(37712),
      HO = EO(9256),
      QO = EO(5107),
      hO = EO(4740),
      VO = EO(1280),
      tO = EO(37736),
      gO = EO(1077),
      wO = EO(37738),
      bO = EO(1265);

    function DO(OO) {
      let {
        tabs: yO,
        value: EO,
        onChange: kO,
        ariaLabel: DO,
        reselectable: UO,
        rowRef: RO,
        swipeable: KO = !1,
        dropdown: cO = !1
      } = OO;
      const FO = (0, zO.useRef)(null),
        fO = null !== RO && void 0 !== RO ? RO : FO,
        {
          tabs: GO,
          body: ZO
        } = (0, zO.useContext)(BO.l);
      (0, HO.e)(ZO, KO && null !== GO, (OO => {
        const LO = yO.findIndex((OO => OO.value === EO)),
          zO = yO[LO + OO];
        void 0 !== zO && kO(zO.value)
      }));
      const vO = (0, gO.p)(VO.j) || cO;
      if ((0, tO.e)(fO, {
          attached: null !== GO
        }), (0, zO.useLayoutEffect)((() => {
          const OO = fO.current,
            yO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".SegmentedToggleOptionSelected");
          OO && yO && (0, wO.b)(OO, yO, "x")
        }), [EO, GO, fO, vO]), null === GO) return null;
      const JO = yO.map((OO => ({
        value: OO.value,
        label: (0, bO.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": OO.value,
          children: [(0, bO.jsx)(dO.e, {
            icon: OO.icon
          }), (0, bO.jsx)("span", {
            className: "MenuBarTabLabel",
            children: OO.label
          })]
        }),
        ariaLabel: OO.label
      })));
      return (0, nO.createPortal)((0, bO.jsxs)("div", {
        ref: fO,
        className: LO()({
          MenuBarTabsDropdown: vO,
          MenuBarTabs: !vO
        }),
        children: [vO && (0, bO.jsx)(QO.c, {
          options: JO,
          value: EO,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: OO => {
            kO(OO.value)
          }
        }), !vO && (0, bO.jsx)(hO.c, {
          options: JO,
          value: EO,
          padTabs: "2",
          ariaLabel: DO,
          reselectable: UO,
          onChange: kO
        })]
      }), GO)
    }
  },
  37715: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => tO,
      g: () => gO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(37712),
      dO = EO(37724),
      BO = EO(37742),
      HO = EO(1280),
      QO = EO(1077),
      hO = EO(37738),
      VO = EO(1265);
    const tO = (0, zO.forwardRef)((function(OO, yO) {
      let {
        className: EO,
        bleed: kO = !1,
        ...zO
      } = OO;
      return (0, VO.jsx)("div", {
        ref: yO,
        className: LO()("FullScreenMenu", {
          FullScreenMenuBleed: kO
        }, EO),
        ...zO
      })
    }));

    function gO(OO) {
      let {
        tabs: yO,
        value: EO,
        onChange: kO,
        ariaLabel: tO,
        reselectable: gO = !1,
        swipeable: wO = !1,
        tabsRef: bO,
        children: DO
      } = OO;
      const UO = (0, QO.p)(HO.f);
      (0, nO.n)(!UO);
      const RO = (0, zO.useRef)(null),
        KO = (0, zO.useCallback)((OO => {
          RO.current = OO, null === bO || void 0 === bO || bO(OO)
        }), [bO]);
      return (0, zO.useLayoutEffect)((() => {
        const OO = RO.current,
          yO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".ActiveMenuSideBarBodyTab");
        OO && yO && (0, hO.b)(OO, yO, "y")
      }), [EO, UO]), (0, VO.jsxs)("div", {
        className: LO()("TabbedMenu", {
          TabbedMenuTabsInBar: UO
        }),
        children: [UO && (0, VO.jsx)(dO.e, {
          tabs: yO,
          value: EO,
          onChange: kO,
          ariaLabel: tO,
          reselectable: gO,
          swipeable: wO,
          dropdown: !0
        }), !UO && (0, VO.jsx)("div", {
          ref: KO,
          className: "TabbedMenuTabs",
          children: (0, VO.jsx)(BO.d, {
            items: yO.map((OO => ({
              id: OO.value,
              title: OO.label,
              icon: OO.icon,
              redDot: !1
            }))),
            selectedItemId: EO,
            ariaLabel: tO,
            onClick: OO => {
              (OO !== EO || gO) && kO(OO)
            }
          })
        }), (0, VO.jsx)("div", {
          className: "TabbedMenuContent",
          children: DO
        })]
      })
    }
  },
  38018: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(2498),
      dO = EO(1265);

    function BO(OO) {
      const yO = Math.floor(OO / 3600),
        EO = Math.floor(OO % 3600 / 60),
        kO = Math.floor(OO % 60),
        LO = `${EO.toString().padStart(2,"0")}:${kO.toString().padStart(2,"0")}`;
      return yO > 0 ? `${yO}:${LO}` : LO
    }
    const HO = (0, kO.memo)((function(OO) {
      let {
        className: yO
      } = OO;
      const {
        recording: EO,
        seconds: kO
      } = (0, nO.k)("replayRecorder");
      return EO ? (0, dO.jsxs)("div", {
        className: zO()("RecordingIndicator", yO),
        "data-camera-keeper": "",
        children: [(0, dO.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, dO.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, dO.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: BO(kO)
        })]
      }) : null
    }))
  },
  38327: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1265);
    const nO = 21,
      dO = 2 * Math.PI * nO;

    function BO(OO) {
      let {
        tier: yO,
        state: EO,
        progress: kO,
        size: BO = "large"
      } = OO;
      const HO = LO()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === BO,
        SeasonPassTierNodeLarge: "large" === BO,
        SeasonPassTierNodeReached: "reached" === EO,
        SeasonPassTierNodeEarning: "earning" === EO
      });
      if ("earning" !== EO || "large" === BO) return (0, zO.jsx)("span", {
        className: HO,
        children: (0, zO.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: yO
        })
      });
      const QO = Math.max(0, Math.min(1, kO));
      return (0, zO.jsxs)("span", {
        className: HO,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * QO),
        children: [(0, zO.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, zO.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, zO.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: nO
          }), (0, zO.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: nO,
            strokeDasharray: `${QO*dO} ${dO}`,
            transform: "rotate(-90 28 28)"
          }), (0, zO.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, zO.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: yO
        })]
      })
    }
  },
  7479: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => bO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(7438),
      dO = EO(1772),
      BO = EO(1358),
      HO = EO(5698),
      QO = EO(5813),
      hO = EO(1674),
      VO = EO(5700),
      tO = EO(7483),
      gO = EO(7491),
      wO = EO(1265);

    function bO(OO) {
      let {
        folderName: yO,
        onTexturePackUpdated: LO,
        disabled: bO = !1,
        maxFileSizeMb: DO,
        packOwner: UO
      } = OO;
      const {
        t: RO
      } = (0, BO.B)(), [KO, cO] = (0, kO.useState)(!1), [FO, fO] = (0, kO.useState)(null), [GO, ZO] = (0, kO.useState)(null), vO = (0, kO.useRef)(null);
      async function JO(OO) {
        cO(!0);
        try {
          const yO = await (0, HO.m)(OO);
          if ("customGame" === UO && (0, QO.f)(yO)) return void fO(RO(QO.b));
          if (void 0 !== DO) {
            const OO = JSON.stringify(yO).length / 1048576;
            if (OO > DO) return void fO(RO("customTexturePack:packTooBig", {
              size: OO.toFixed(1),
              max: DO
            }))
          }
          fO(null), ZO(null), LO(yO), vO.current = yO,
            function(OO, yO) {
              const kO = OO.modelOverrides;
              kO && Promise.all([EO.e(287), EO.e(286)]).then((() => EO(38447))).then((EO => {
                let {
                  packDisplayName: LO,
                  refusedPackModels: zO,
                  packModelSummary: nO
                } = EO;
                const dO = LO(OO.metaData);
                yO(nO(dO, zO(dO, kO, !1)))
              })).catch((OO => {
                console.error("Checking the texture pack's models failed:", OO)
              }))
            }(yO, (OO => {
              vO.current === yO && ZO(OO)
            }))
        } catch (yO) {
          if (yO instanceof VO.d) {
            const OO = "customTexturePack:invalidPack" !== yO.translationKey || (0, gO.c)() ? yO.translationKey : "customTexturePack:invalidPackZip";
            fO((0, tO.i)(RO, OO, yO.params))
          } else console.error("Couldn't read the texture pack", yO), fO(RO("customTexturePack:errorTitle"))
        } finally {
          cO(!1)
        }
      }
      const {
        getRootProps: pO,
        getInputProps: mO,
        isDragActive: jO,
        open: sO
      } = (0, nO.b)({
        onDrop: JO,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: bO
      });
      return (0, wO.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, wO.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [RO("settingsMenu:customTextureWarning"), ".", (0, wO.jsx)("br", {}), RO("settingsMenu:viewDocumentation"), ":", " ", (0, wO.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), FO && (0, wO.jsxs)("div", {
          className: "CustomTextureError",
          children: [RO("general:error"), ": ", FO]
        }), GO && (0, wO.jsx)("div", {
          className: "CustomTextureError",
          children: GO
        }), (0, wO.jsxs)("div", {
          ...pO({
            className: zO()("CustomTextureFolderUpload", {
              ActiveDrag: jO,
              Disabled: bO
            })
          }),
          children: [(0, wO.jsx)("input", {
            ...mO({
              webkitdirectory: "true"
            })
          }), KO && (0, wO.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, wO.jsx)(dO.d, {})
          }), !KO && !jO && yO && (0, wO.jsxs)(wO.Fragment, {
            children: [(0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, wO.jsx)(hO.c, {
                name: "folder-image"
              })
            }), (0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: yO
            })]
          }), !KO && (jO || !yO) && (0, wO.jsxs)(wO.Fragment, {
            children: [(0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, wO.jsx)(hO.c, {
                name: "up-from-bracket"
              })
            }), (0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: RO((0, gO.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !KO && (0, wO.jsx)(gO.b, {
            disabled: bO,
            openFolderPicker: sO,
            onFiles: OO => {
              JO(OO)
            }
          })]
        })]
      })
    }
  },
  7491: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      c: () => HO
    });
    var kO = EO(58),
      LO = EO(1768),
      zO = EO(1358),
      nO = EO(92),
      dO = EO(5651),
      BO = EO(1265);

    function HO() {
      return !(0, nO.isMobile)()
    }

    function QO(OO) {
      let {
        disabled: yO,
        openFolderPicker: EO,
        onFiles: nO
      } = OO;
      const {
        t: QO
      } = (0, zO.B)(), hO = (0, kO.useRef)(null);
      return (0, BO.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, BO.jsx)("input", {
          ref: hO,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(OO) {
            const yO = Array.from(OO.target.files);
            OO.target.value = "", nO(yO)
          }
        }), HO() && (0, BO.jsx)(LO.d, {
          disabled: yO,
          onClick: EO,
          children: QO("general:chooseFolder")
        }), (0, BO.jsx)(LO.d, {
          disabled: yO,
          onClick: () => {
            (0, dO.f)(hO.current)
          },
          children: QO("general:chooseZip")
        })]
      })
    }
  },
  7470: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      f: () => bO
    });
    var kO = EO(5698),
      LO = EO(2799),
      zO = EO(58),
      nO = EO(1230),
      dO = EO.n(nO),
      BO = EO(1431),
      HO = EO(1772),
      QO = EO(5689),
      hO = EO(1631),
      VO = EO(7479),
      tO = EO(7499),
      gO = EO(1265);

    function wO() {
      var OO;
      const [, yO] = (0, zO.useReducer)((OO => OO + 1), 0);

      function EO(OO) {
        QO.c.setFromJson(OO, "player");
        const EO = QO.c.saveTexturePack(),
          kO = QO.c.toJson();
        EO.then((OO => {
          OO && (0, tO.d)(kO)
        })), yO()
      }
      async function nO(OO) {
        if (QO.c.getId() !== OO.metaData.id) {
          if (QO.c.getId() === LO.n.CUSTOM && QO.c.getFromFolderName()) {
            const OO = hO.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await OO.getResult()) return
          }
          EO(OO)
        }
      }
      const dO = kO.e,
        BO = [dO, ...Object.values(LO.n).filter((OO => OO !== dO))];
      return (0, gO.jsx)(gO.Fragment, {
        children: (0, gO.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, gO.jsx)("div", {
            className: "TexturePackList",
            children: BO.map((OO => (0, gO.jsx)(bO, {
              id: OO,
              isSelected: OO === QO.c.getId(),
              setSelected: nO
            }, OO)))
          }), QO.c.getId() === LO.n.CUSTOM && (0, gO.jsx)(VO.e, {
            folderName: null !== (OO = QO.c.getFromFolderName()) && void 0 !== OO ? OO : null,
            onTexturePackUpdated: function(OO) {
              EO(OO)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function bO(OO) {
      let {
        id: yO,
        isSelected: EO,
        setSelected: nO,
        disabled: QO = !1
      } = OO;
      const [hO, VO] = (0, zO.useState)(!0), [tO, wO] = (0, zO.useState)(""), [bO, DO] = (0, zO.useState)(""), [UO, RO] = (0, zO.useState)(""), KO = (0, zO.useRef)({});
      return (0, zO.useEffect)((() => {
        (0, kO.l)(yO).then((OO => {
          var yO;
          OO && (KO.current = OO, VO(!1), wO(KO.current.metaData.name), DO(KO.current.metaData.author), RO(null !== (yO = KO.current.metaData.previewImage) && void 0 !== yO ? yO : ""))
        })).catch((OO => {
          console.warn(`Failed to fetch texture pack ${yO}`, OO)
        }))
      }), [yO]), (0, gO.jsxs)(BO.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": QO || void 0,
        className: dO()("TexturePack", {
          Selected: EO,
          Custom: yO === LO.n.CUSTOM,
          Disabled: QO
        }),
        onClick: () => {
          hO || QO || nO(KO.current)
        },
        children: [(0, gO.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: UO ? `url(${UO})` : void 0
          }
        }), hO && (0, gO.jsx)("div", {
          className: "TexturePackName",
          children: (0, gO.jsx)(HO.d, {})
        }), !hO && tO && (0, gO.jsx)("div", {
          className: "TexturePackName",
          children: tO
        }), !hO && bO && (0, gO.jsx)("div", {
          className: "TexturePackAuthor",
          children: bO
        })]
      })
    }
  },
  7483: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      f: () => nO,
      i: () => zO
    });
    var kO = EO(5394);
    const LO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];

    function zO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kO = {};
      for (const LO in EO) kO[LO] = `\0${LO}\0`;
      return OO(yO, kO).replace(/\0(\w+)\0/g, ((OO, yO) => EO[yO]))
    }

    function nO(OO) {
      return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
    }

    function dO(OO) {
      const yO = new Map(OO.map((OO => [BO(OO).join("."), OO])));
      if (0 === yO.size) return [];
      const EO = QO([...yO.values()]);
      return 0 === EO[0].length ? [] : EO
    }

    function BO(OO) {
      return LO.map((yO => yO(OO)))
    }
    const HO = LO.map((OO => new Set(kO.f.map(OO)).size));

    function QO(OO) {
      const yO = LO.map((yO => new Set(OO.map(yO)))),
        EO = yO.reduce(((OO, yO) => OO * yO.size), 1),
        kO = yO.every(((OO, yO) => 1 === OO.size || OO.size === HO[yO]));
      if (EO === OO.length && kO) return [LO.filter(((OO, EO) => 1 === yO[EO].size)).map((yO => yO(OO[0])))];
      let zO = null;
      for (let nO = 0; nO < LO.length; nO++) {
        if (1 === yO[nO].size) continue;
        const EO = hO(OO, LO[nO]).flatMap(QO);
        (null === zO || EO.length < zO.length) && (zO = EO)
      }
      return zO
    }

    function hO(OO, yO) {
      const EO = new Map;
      for (const LO of OO) {
        var kO;
        const OO = yO(LO);
        EO.set(OO, [...null !== (kO = EO.get(OO)) && void 0 !== kO ? kO : [], LO])
      }
      return [...EO.values()]
    }
  },
  37834: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO
    });
    var kO = EO(5019),
      LO = EO(1358),
      zO = EO(5056),
      nO = EO(1768),
      dO = EO(1265);

    function BO(OO) {
      let {
        text: yO,
        shareLabel: EO
      } = OO;
      const {
        t: BO
      } = (0, LO.B)(), [HO, QO] = (0, zO.h)(), hO = void 0 !== EO && (0, zO.e)();
      return (0, dO.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, dO.jsx)("div", {
          className: "CopyTextRowText",
          children: yO
        }), (0, dO.jsx)(nO.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            hO ? (0, zO.g)(yO, {
              useShareSheet: !0,
              onOutcome: OO => {
                "copied" === OO && QO()
              }
            }) : ((0, kO.g)(yO).catch((OO => {
              console.error("Failed to copy text:", OO)
            })), QO())
          },
          disabled: HO,
          children: HO ? BO("general:copied") : hO ? EO : BO("general:copy")
        })]
      })
    }
  },
  37742: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1674),
      nO = EO(2648),
      dO = EO(1768),
      BO = EO(37732),
      HO = EO(1265);

    function QO(OO) {
      let {
        items: yO,
        link: EO,
        onClick: kO,
        selectedItemId: QO,
        padStartsOnTab: hO = !0,
        ariaLabel: VO
      } = OO;
      return (0, HO.jsxs)("div", {
        className: "MenuSideBarBody",
        "data-pad-tabs": "2",
        children: [(0, HO.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": VO,
          children: yO.map((OO => (0, HO.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": OO.id,
            "data-pad-selected": QO === OO.id ? "true" : void 0,
            "data-pad-default-focus": hO && QO === OO.id || void 0,
            "aria-pressed": QO === OO.id,
            className: LO()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: QO === OO.id
            }),
            onMouseDown: dO.db,
            onClick: () => {
              kO(OO.id)
            },
            children: [void 0 !== OO.icon && (0, HO.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, HO.jsx)(BO.e, {
                icon: OO.icon
              })
            }), (0, HO.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: OO.title
            }), OO.redDot && (0, HO.jsx)(nO.c, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, OO.id)))
        }), EO && (0, HO.jsxs)("div", {
          ...(0, dO.gb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: EO.onClick,
          children: [(0, HO.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, HO.jsx)(zO.c, {
              name: EO.faIcon
            })
          }), (0, HO.jsx)("div", {
            children: EO.title
          }), (0, HO.jsx)(zO.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  9128: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(58),
      LO = EO(32);

    function zO(OO, yO) {
      var EO;
      const [zO, nO] = (0, kO.useState)(null !== (EO = LO.i.getItem(OO)) && void 0 !== EO ? EO : yO);
      return [zO, yO => {
        LO.i.setItem(OO, yO), nO(yO)
      }]
    }
  },
  37736: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO
    });
    var kO = EO(58);

    function LO(OO) {
      let {
        attached: yO = !0,
        onWheel: EO
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const LO = (0, kO.useRef)(EO);
      LO.current = EO, (0, kO.useEffect)((() => {
        if (!yO) return;
        const EO = OO.current;

        function kO(OO) {
          var yO;
          null === (yO = LO.current) || void 0 === yO || yO.call(LO), Math.abs(OO.deltaY) <= Math.abs(OO.deltaX) || EO.scrollWidth <= EO.clientWidth || (OO.preventDefault(), EO.scrollLeft += OO.deltaY)
        }
        return EO.addEventListener("wheel", kO, {
          passive: !1
        }), () => {
          EO.removeEventListener("wheel", kO)
        }
      }), [OO, yO])
    }
  },
  38124: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => QO,
      g: () => hO
    });
    var kO = EO(11658),
      LO = EO(24),
      zO = EO(1759),
      nO = EO(38092),
      dO = EO(38111);
    const BO = "bedwarsShopKey";
    let HO = null;

    function QO(OO, yO) {
      const EO = (0, dO.F)(OO, (OO => (0, nO.d)(yO, OO, (0, kO.b)(OO, null))));
      JSON.stringify(EO) !== JSON.stringify(HO) && (HO = EO, LO.l.Bh(BO, EO, !0))
    }

    function hO() {
      return (0, zO.k)(BO, HO)
    }
  },
  38111: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => bO,
      F: () => vO,
      H: () => KO,
      J: () => RO,
      K: () => DO,
      b: () => wO,
      d: () => BO,
      h: () => hO,
      i: () => cO,
      k: () => VO,
      o: () => UO,
      q: () => QO,
      t: () => HO,
      x: () => fO
    });
    var kO = EO(38120),
      LO = EO(38092),
      zO = EO(1280);
    const nO = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      dO = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function BO(OO, yO) {
      return (0, zO.j)(OO, yO) ? "upright" : (0, zO.h)(OO, yO) ? "phone" : "wide"
    }

    function HO(OO) {
      return null === OO || "recycle" === OO
    }

    function QO(OO) {
      return Object.keys(OO).some((yO => !!OO[yO].bedwars))
    }

    function hO(OO) {
      const yO = [],
        EO = [];
      for (const kO of (0, LO.j)(OO)) {
        const LO = OO[kO].bedwars;
        LO ? yO.push({
          categoryKey: kO,
          tab: LO.tab
        }) : EO.push({
          categoryKey: kO,
          tab: null
        })
      }
      return [...yO, ...EO]
    }

    function VO(OO) {
      return hO(OO).map((OO => {
        let {
          categoryKey: yO
        } = OO;
        return yO
      }))
    }

    function tO(OO, yO) {
      var EO, kO;
      return null !== (EO = null === (kO = hO(OO).find((OO => {
        let {
          tab: EO
        } = OO;
        return yO(EO)
      }))) || void 0 === kO ? void 0 : kO.categoryKey) && void 0 !== EO ? EO : null
    }

    function gO(OO) {
      for (const EO in OO) {
        var yO;
        const kO = null === (yO = OO[EO].bedwars) || void 0 === yO ? void 0 : yO.grid;
        if (kO) return kO
      }
      return null
    }

    function wO(OO, yO) {
      const EO = gO(OO);
      return EO ? "upright" === yO ? {
        ...dO,
        columns: EO.uprightColumns,
        fullTiles: !0
      } : "phone" === yO ? {
        columns: EO.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...nO,
        columns: EO.columns
      } : "upright" === yO ? dO : nO
    }

    function bO(OO, yO) {
      const EO = function(OO, yO) {
        let {
          columns: EO
        } = yO, kO = 1;
        for (const {
            categoryKey: LO,
            tab: zO
          }
          of hO(OO)) {
          if (HO(zO)) continue;
          const yO = OO[LO].items,
            nO = Math.ceil(KO(yO).length / EO);
          kO = Math.max(kO, cO(yO).length > 0 ? nO + 1 : nO)
        }
        return kO
      }(OO, yO);
      return gO(OO) ? {
        rows: yO.maxRows,
        scrolls: yO.fullTiles || EO > yO.maxRows
      } : {
        rows: Math.min(yO.maxRows, EO),
        scrolls: EO > yO.maxRows
      }
    }

    function DO(OO, yO, EO) {
      var kO;
      const LO = gO(OO);
      return "upright" === EO && LO && null !== (kO = OO[yO].bedwars) && void 0 !== kO && kO.transposeUpright ? LO.columns : null
    }

    function UO(OO) {
      return Object.values(OO).some((OO => {
        var yO;
        return void 0 !== (null === (yO = OO.bedwars) || void 0 === yO ? void 0 : yO.chipIn)
      }))
    }

    function RO(OO, yO) {
      const EO = OO.bedwars;
      return null !== EO && void 0 !== EO && EO.lost ? "lost" : !1 === OO.canBuy || null !== EO && void 0 !== EO && EO.tiers && EO.tiers.owned >= EO.tiers.total ? "done" : yO ? "buy" : "short"
    }

    function KO(OO) {
      return (0, LO.j)(OO).filter((yO => {
        var EO;
        return !(null !== (EO = OO[yO].bedwars) && void 0 !== EO && EO.board)
      }))
    }

    function cO(OO) {
      const yO = [];
      for (const LO of kO.e)
        for (const kO in OO) {
          var EO;
          (null === (EO = OO[kO].bedwars) || void 0 === EO ? void 0 : EO.board) === LO && yO.push({
            stat: LO,
            itemKey: kO
          })
        }
      return yO
    }
    const FO = ["quickBuy", "luckyBlocks"];

    function fO(OO) {
      return null !== OO && FO.includes(OO)
    }

    function GO(OO) {
      var yO;
      return null !== (yO = tO(OO, fO)) && void 0 !== yO ? yO : tO(OO, (OO => "upgrades" === OO))
    }

    function ZO(OO, yO) {
      const EO = tO(OO, fO);
      return null !== EO && Object.values(OO[EO].items).some(yO)
    }

    function vO(OO, yO) {
      return QO(OO) ? {
        opens: GO(OO),
        goldDot: ZO(OO, yO)
      } : null
    }
  },
  37983: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      h: () => gO
    });
    EO(37986);
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(37959);

    function dO(OO, yO) {
      return Math.max(1, Math.round(OO * yO))
    }

    function BO(OO, yO) {
      const EO = yO * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        kO = function(OO, yO) {
          if (OO.lines) return dO(OO.lineThickness, yO) % 2;
          if (OO.dot) return dO(OO.dotSize, yO) % 2;
          return HO(OO, yO) % 2
        }(OO, yO),
        LO = QO(OO.lineThickness * EO, kO),
        zO = dO(OO.lineLength, EO),
        nO = Math.round(OO.gap * EO),
        BO = OO.outline > 0 ? dO(OO.outline, EO) : 0,
        VO = [];
      if (OO.lines && (VO.push({
          x: LO + nO,
          y: 0,
          w: zO,
          h: LO,
          arm: "right"
        }), VO.push({
          x: -nO - zO,
          y: 0,
          w: zO,
          h: LO,
          arm: "left"
        }), VO.push({
          x: 0,
          y: LO + nO,
          w: LO,
          h: zO,
          arm: "down"
        }), OO.tStyle || VO.push({
          x: 0,
          y: -nO - zO,
          w: LO,
          h: zO,
          arm: "up"
        }), 0 === nO && VO.push({
          x: 0,
          y: 0,
          w: LO,
          h: LO
        })), OO.dot) {
        const yO = QO(OO.dotSize * EO, kO),
          zO = OO.lines && 0 === nO && OO.dotSize > OO.lineThickness ? Math.max(yO, LO + 2) : yO,
          dO = (LO - zO) / 2;
        VO.push({
          x: dO,
          y: dO,
          w: zO,
          h: zO
        })
      }
      const tO = VO.map((OO => ({
        ...OO,
        x: OO.x - BO,
        y: OO.y - BO,
        w: OO.w + 2 * BO,
        h: OO.h + 2 * BO
      })));
      let gO = null,
        wO = null;
      if (OO.circle) {
        const yO = dO(OO.circleThickness, EO),
          zO = function(OO, yO) {
            return OO + (OO % 2 === yO ? 0 : 1)
          }(HO(OO, EO), kO),
          nO = (LO - zO) / 2;
        gO = hO(nO, zO, yO), BO > 0 && (wO = hO(nO - BO, zO + 2 * BO, yO + 2 * BO))
      }
      return {
        cell: LO,
        fills: VO,
        outlines: BO > 0 ? tO : [],
        ring: gO,
        ringOutline: wO
      }
    }

    function HO(OO, yO) {
      return Math.round(OO.circleRadius * yO * 2 + dO(OO.circleThickness, yO))
    }

    function QO(OO, yO) {
      return Math.max(2 - yO, 2 * Math.round((OO - yO) / 2) + yO)
    }

    function hO(OO, yO, EO) {
      const kO = 2 * EO >= yO - 1;
      return {
        x: OO,
        y: OO,
        size: yO,
        border: Math.min(EO, Math.floor(yO / 2)),
        filled: kO
      }
    }
    var VO = EO(1265);
    const tO = 1.4;

    function gO(OO, yO) {
      return OO && yO ? `scale(${tO})` : "scale(1)"
    }

    function wO(OO) {
      return "classic" === OO.settings.style ? (0, VO.jsx)(UO, {
        ...OO
      }) : (0, VO.jsx)(ZO, {
        ...OO
      })
    }
    const bO = .125;

    function DO(OO, yO) {
      const EO = {};
      if (OO.color !== nO.d.color && (EO.color = (0, nO.j)(OO.color)), OO.opacity !== nO.d.opacity && (EO.opacity = OO.opacity / 100), OO.outline !== nO.d.outline || OO.outlineColor !== nO.d.outlineColor) {
        const yO = OO.outline,
          kO = (0, nO.j)(OO.outlineColor);
        EO.textShadow = yO > 0 ? `-${yO}px 0 ${kO}, 0 ${yO}px ${kO}, ${yO}px 0 ${kO}, 0 -${yO}px ${kO}` : "none"
      }
      if (OO.size !== nO.d.size) {
        const kO = OO.size / 100;
        EO.fontSize = yO ? `calc(max(1.3rem, 18px) * ${kO})` : `calc(1.3rem * ${kO})`, EO.marginTop = `-${bO}em`, EO.transformOrigin = `50% calc(50% + ${bO}em)`
      }
      return EO
    }

    function UO(OO) {
      let {
        settings: yO,
        touch: EO,
        inPreview: kO,
        inEditor: zO,
        pressed: nO = !1,
        pressRef: dO
      } = OO;
      return (0, VO.jsx)("div", {
        className: LO()("Crosshair", {
          Touch: EO,
          CrosshairInPreview: kO,
          CrosshairInEditor: zO || kO
        }),
        ref: dO,
        style: {
          transform: gO(nO, yO.growOnClick),
          ...DO(yO, EO)
        },
        children: "+"
      })
    }

    function RO(OO, yO) {
      return OO / yO + "px"
    }

    function KO(OO, yO, EO, kO) {
      return {
        ...fO(OO, yO, EO),
        width: RO(OO.w, EO),
        height: RO(OO.h, EO),
        background: kO
      }
    }

    function cO(OO, yO, EO) {
      return {
        left: RO(OO.x, yO),
        top: RO(OO.y, yO),
        width: RO(OO.size, yO),
        height: RO(OO.size, yO),
        borderWidth: RO(OO.border, yO),
        borderColor: EO,
        background: OO.filled ? EO : void 0
      }
    }
    const FO = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function fO(OO, yO, EO) {
      const [kO, LO] = OO.arm ? FO[OO.arm] : [0, 0], zO = Math.round(yO * EO);
      return {
        left: RO(OO.x + kO * zO, EO),
        top: RO(OO.y + LO * zO, EO)
      }
    }

    function GO(OO) {
      return OO.arm ? {
        "data-arm": OO.arm,
        "data-x": OO.x,
        "data-y": OO.y
      } : {}
    }

    function ZO(OO) {
      let {
        settings: yO,
        inPreview: EO,
        inEditor: kO,
        pressed: dO = !1,
        spread: HO,
        spreadRef: QO
      } = OO;
      const hO = (0, zO.useRef)(null),
        {
          box: gO,
          dpr: wO
        } = function(OO) {
          const [yO, EO] = (0, zO.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, zO.useLayoutEffect)((() => {
            const yO = OO.current;
            if (!yO) return;
            const kO = () => {
              const OO = yO.getBoundingClientRect(),
                kO = window.devicePixelRatio || 1;
              EO((yO => yO.dpr === kO && yO.box.left === OO.left && yO.box.top === OO.top && yO.box.width === OO.width && yO.box.height === OO.height ? yO : {
                box: {
                  left: OO.left,
                  top: OO.top,
                  width: OO.width,
                  height: OO.height
                },
                dpr: kO
              }))
            };
            kO();
            const LO = new ResizeObserver(kO);
            return LO.observe(yO), window.addEventListener("resize", kO), window.addEventListener("scroll", kO, !0), () => {
              LO.disconnect(), window.removeEventListener("resize", kO), window.removeEventListener("scroll", kO, !0)
            }
          }), [OO]), yO
        }(hO),
        bO = (0, zO.useRef)(wO);
      bO.current = wO;
      const DO = BO(yO, wO, dO && yO.growOnClick ? tO : 1),
        UO = function(OO, yO, EO) {
          const kO = Math.round((OO.left + OO.width / 2) * EO - yO / 2),
            LO = Math.round((OO.top + OO.height / 2) * EO - yO / 2);
          return {
            x: kO / EO - OO.left,
            y: LO / EO - OO.top
          }
        }(gO, DO.cell, wO),
        RO = (0, nO.j)(yO.color),
        FO = (0, nO.j)(yO.outlineColor),
        ZO = (0, zO.useRef)(0);
      (0, zO.useLayoutEffect)((() => {
        if (QO) return QO.current = OO => {
          var yO;
          ZO.current = OO, null === (yO = hO.current) || void 0 === yO || yO.querySelectorAll("[data-arm]").forEach((yO => {
            Object.assign(yO.style, fO(function(OO) {
              return {
                x: Number(OO.dataset.x),
                y: Number(OO.dataset.y),
                arm: OO.dataset.arm
              }
            }(yO), OO, bO.current))
          }))
        }, () => {
          QO.current = null
        }
      }), [QO]);
      const vO = null !== HO && void 0 !== HO ? HO : ZO.current;
      return (0, VO.jsx)("div", {
        ref: hO,
        className: LO()("CrosshairShapes", {
          CrosshairInPreview: EO,
          CrosshairInEditor: kO || EO,
          CrosshairSpreads: void 0 !== QO
        }),
        children: (0, VO.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: UO.x,
            top: UO.y,
            opacity: yO.opacity / 100
          },
          children: (0, VO.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [DO.ringOutline && (0, VO.jsx)("div", {
              className: "CrosshairRing",
              style: cO(DO.ringOutline, wO, FO)
            }), DO.outlines.map(((OO, yO) => (0, VO.jsx)("div", {
              className: "CrosshairPart",
              ...GO(OO),
              style: KO(OO, vO, wO, FO)
            }, `o${yO}`))), DO.ring && (0, VO.jsx)("div", {
              className: "CrosshairRing",
              style: cO(DO.ring, wO, RO)
            }), DO.fills.map(((OO, yO) => (0, VO.jsx)("div", {
              className: "CrosshairPart",
              ...GO(OO),
              style: KO(OO, vO, wO, RO)
            }, `f${yO}`)))]
          })
        })
      })
    }
  },
  38001: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => QO,
      g: () => bO,
      j: () => wO
    });
    var kO = EO(37959);
    const LO = "XH1-",
      zO = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      nO = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      dO = ["color", "outlineColor"],
      BO = 1 + 3 * dO.length + nO.length + 1,
      HO = Math.ceil(8 * BO / Math.log2(62)),
      QO = LO.length + HO;

    function hO(OO) {
      let yO = 90;
      for (const EO of OO) yO = 31 * yO + EO & 255;
      return yO
    }
    const VO = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      tO = BigInt(VO.length);

    function gO(OO, yO) {
      let EO = 0n;
      for (const LO of OO) {
        const OO = VO.indexOf(LO);
        if (OO < 0) return null;
        EO = EO * tO + BigInt(OO)
      }
      if (EO >> BigInt(8 * yO) !== 0n) return null;
      const kO = [];
      for (let LO = 0; LO < yO; LO++) kO.unshift(Number(0xffn & EO)), EO >>= 8n;
      return kO
    }

    function wO(OO) {
      let yO = "shapes" === OO.style ? 1 : 0;
      zO.forEach(((EO, kO) => {
        OO[EO] && (yO |= 1 << kO + 1)
      }));
      const EO = [yO];
      for (const LO of dO) {
        const yO = (0, kO.h)(LO, OO[LO]);
        EO.push(yO >> 16 & 255, yO >> 8 & 255, 255 & yO)
      }
      for (const LO of nO) {
        const {
          min: yO,
          step: zO
        } = kO.c[LO];
        EO.push(Math.round(((0, kO.h)(LO, OO[LO]) - yO) / zO))
      }
      return EO.push(hO(EO)), LO + function(OO, yO) {
        let EO = 0n;
        for (const LO of OO) EO = EO << 8n | BigInt(LO);
        let kO = "";
        for (let LO = 0; LO < yO; LO++) kO = VO[Number(EO % tO)] + kO, EO /= tO;
        return kO
      }(EO, HO)
    }

    function bO(OO) {
      for (const yO of OO.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${HO}})`, "gi"))) {
        const OO = DO(gO(yO[1], BO));
        if (OO) return OO
      }
      return null
    }

    function DO(OO) {
      if (!OO || OO.length !== BO || hO(OO.slice(0, -1)) !== OO[OO.length - 1]) return null;
      const yO = OO[0],
        EO = {
          ...kO.d,
          style: 1 & yO ? "shapes" : "classic"
        };
      zO.forEach(((OO, kO) => {
        EO[OO] = 0 !== (yO & 1 << kO + 1)
      }));
      let LO = 1;
      for (const kO of dO) EO[kO] = OO[LO] << 16 | OO[LO + 1] << 8 | OO[LO + 2], LO += 3;
      for (const zO of nO) {
        const {
          min: yO,
          step: nO
        } = kO.c[zO];
        EO[zO] = (0, kO.h)(zO, yO + OO[LO] * nO), LO++
      }
      return EO
    }
  },
  37959: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      d: () => LO,
      h: () => zO,
      j: () => HO,
      k: () => BO,
      l: () => QO,
      p: () => dO,
      r: () => nO
    });
    const kO = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      LO = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function zO(OO, yO) {
      var EO;
      const {
        min: zO,
        max: nO,
        step: dO
      } = kO[OO];
      if (!Number.isFinite(yO)) return LO[OO];
      const BO = (null !== (EO = String(dO).split(".")[1]) && void 0 !== EO ? EO : "").length,
        HO = Number((Math.round(yO / dO) * dO).toFixed(BO));
      return Math.min(nO, Math.max(zO, HO))
    }

    function nO(OO, yO, EO) {
      const kO = "number" === typeof EO ? zO(yO, EO) : EO;
      return {
        ...OO,
        [yO]: kO
      }
    }

    function dO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(LO).every((kO => EO.includes(kO) || OO[kO] === yO[kO]))
    }

    function BO(OO) {
      return dO(OO, LO)
    }

    function HO(OO) {
      return `#${OO.toString(16).padStart(6,"0")}`
    }

    function QO(OO) {
      const yO = /^#?([0-9a-f]{6})$/i.exec(OO.trim());
      return yO ? parseInt(yO[1], 16) : null
    }
  },
  38003: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      d: () => hO,
      f: () => VO,
      i: () => tO
    });
    var kO = EO(58),
      LO = EO(32),
      zO = EO(38001),
      nO = EO(37959);
    const dO = "crosshairCode";
    let BO = null;
    const HO = new Set;

    function QO() {
      if (null === BO) {
        var OO;
        const yO = LO.i.getItem(dO);
        BO = null !== (OO = "string" === typeof yO ? (0, zO.g)(yO) : null) && void 0 !== OO ? OO : nO.d
      }
      return BO
    }

    function hO(OO) {
      BO = OO, (0, nO.k)(OO) ? LO.i.removeItem(dO) : LO.i.setItem(dO, (0, zO.j)(OO));
      for (const yO of HO) yO()
    }

    function VO(OO) {
      return HO.add(OO), () => {
        HO.delete(OO)
      }
    }

    function tO() {
      const [OO, yO] = (0, kO.useState)(QO);
      return (0, kO.useEffect)((() => {
        const OO = () => {
          yO(QO())
        };
        return OO(), VO(OO)
      }), []), OO
    }
  },
  37712: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      f: () => nO,
      j: () => BO,
      l: () => zO,
      n: () => QO,
      o: () => HO
    });
    var kO = EO(58),
      LO = EO(74);
    const zO = (0, kO.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      nO = (0, kO.createContext)((() => {
        console.warn("useMenuBarPlayer outside EverythingMenu")
      })),
      dO = (0, kO.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function BO(OO) {
      let {
        children: yO
      } = OO;
      const EO = (0, kO.useContext)(zO).page;
      return null === EO ? null : (0, LO.createPortal)(yO, EO)
    }

    function HO(OO) {
      hO((0, kO.useContext)(nO), OO)
    }

    function QO(OO) {
      hO((0, kO.useContext)(dO), OO)
    }

    function hO(OO, yO) {
      (0, kO.useLayoutEffect)((() => {
        if (yO) return OO((OO => OO + 1)), () => {
          OO((OO => OO - 1))
        }
      }), [yO, OO])
    }
  },
  37732: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO
    });
    var kO = EO(1674),
      LO = EO(1265);

    function zO(OO) {
      let {
        icon: yO
      } = OO;
      return "string" === typeof yO ? (0, LO.jsx)(kO.c, {
        name: yO
      }) : (0, LO.jsx)(yO, {})
    }
  },
  37849: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => kO
    });
    const kO = "image/jpeg",
      LO = "jpg"
  },
  37858: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      d: () => HO,
      g: () => QO
    });
    var kO = EO(2096),
      LO = EO(5745),
      zO = EO(92),
      nO = EO(2175),
      dO = EO(37849);

    function BO() {
      return !(0, zO.isMobileApp)() || kO.appBridge.supports("photos")
    }
    async function HO(OO) {
      var yO, EO;
      if ((0, zO.isMobileApp)()) {
        const {
          saved: yO
        } = await kO.appBridge.request("photos.save", {
          data: await (0, LO.f)(OO),
          mimeType: dO.f
        });
        return yO ? "saved" : "denied"
      }
      return (0, zO.isIOS)() && null !== (yO = (EO = navigator).canShare) && void 0 !== yO && yO.call(EO, {
        files: [OO]
      }) ? QO(OO) : ((0, nO.e)(OO, OO.name), "saved")
    }
    async function QO(OO) {
      try {
        return await navigator.share({
          files: [OO]
        }), "shared"
      } catch (yO) {
        if (yO instanceof DOMException && "AbortError" === yO.name) return "xy";
        if (yO instanceof DOMException && "NotAllowedError" === yO.name) return "needsTap";
        throw yO
      }
    }
  },
  37843: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => gO,
      g: () => wO,
      h: () => bO,
      k: () => DO
    });
    var kO = EO(21),
      LO = EO(37744),
      zO = EO(1962),
      nO = EO(11721);
    const dO = 64,
      BO = 8;
    async function HO(OO) {
      try {
        const yO = await createImageBitmap(OO, {
          resizeWidth: dO,
          resizeHeight: dO,
          resizeQuality: "high"
        });
        try {
          const OO = document.createElement("canvas");
          OO.width = dO, OO.height = dO;
          const EO = OO.getContext("2d", {
            willReadFrequently: !0
          });
          return EO.drawImage(yO, 0, 0, dO, dO),
            function(OO) {
              for (let yO = 0; yO < OO.length; yO += 4)
                if (OO[yO] > BO || OO[yO + 1] > BO || OO[yO + 2] > BO) return !1;
              return !0
            }(EO.getImageData(0, 0, dO, dO).data)
        } finally {
          yO.close()
        }
      } catch (yO) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", yO), !1
      }
    }
    var QO = EO(37849);
    const hO = 8294400,
      VO = .92,
      tO = 3;
    class gO extends Error {
      constructor(OO) {
        super(`The photo came out blank ${OO} times`), this.name = "BlankPhotoError"
      }
    }

    function wO() {
      (0, zO.i)(), kO.e.set({
        screenshotMode: !0
      })
    }

    function bO() {
      kO.e.set({
        screenshotMode: !1
      })
    }
    async function DO() {
      const OO = performance.now(),
        yO = await async function(OO, yO) {
          let EO = 0;
          for (; EO < tO;) {
            let LO;
            try {
              LO = await OO()
            } catch (kO) {
              if (0 === EO) throw kO;
              return {
                outcome: "failed",
                error: kO,
                blanks: EO
              }
            }
            if (!await yO(LO)) return {
              outcome: "saved",
              blob: LO,
              blanks: EO
            };
            EO++
          }
          return {
            outcome: "refused",
            blanks: EO
          }
        }((async () => {
          const {
            width: OO,
            height: yO,
            scale: EO
          } = function(OO, yO, EO) {
            const kO = Math.max(1, OO),
              LO = Math.max(1, yO),
              zO = Math.min(Math.max(1, EO), Math.sqrt(hO / (kO * LO)));
            return {
              width: Math.round(kO * zO),
              height: Math.round(LO * zO),
              scale: zO
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await LO.devTools.capturePhoto(OO, yO, {
            scale: EO,
            type: QO.f,
            quality: VO
          })).blob
        }), HO);
      if (yO.blanks > 0) {
        const kO = (0, nO.e)();
        EO.e(340).then((() => EO(43393))).then((EO => {
          let {
            reportBlankPhoto: LO
          } = EO;
          LO(yO.blanks, yO.outcome, OO, kO)
        })).catch((OO => {
          console.warn("Screenshot mode: couldn't report a blank photo", OO)
        }))
      }
      switch (yO.outcome) {
        case "saved":
          return new File([yO.blob], function(OO) {
            const yO = OO => String(OO).padStart(2, "0"),
              EO = `${OO.getFullYear()}${yO(OO.getMonth()+1)}${yO(OO.getDate())}`,
              kO = `${yO(OO.getHours())}${yO(OO.getMinutes())}${yO(OO.getSeconds())}`;
            return `bloxd-${EO}-${kO}.${QO.e}`
          }(new Date), {
            type: QO.f
          });
        case "refused":
          throw new gO(yO.blanks);
        case "failed":
          throw yO.error
      }
    }
  },
  38092: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      d: () => zO,
      e: () => LO,
      h: () => BO,
      j: () => nO
    });
    var kO = EO(692);

    function LO(OO, yO) {
      return !(0, kO.C)(yO) && !(0, kO.C)(OO) && yO in OO
    }

    function zO(OO, yO, EO) {
      var LO, zO;
      return (isNaN(EO) || (0, kO.C)(yO.currency) || !(0, kO.C)(OO) && yO.currency in OO && EO <= OO[yO.currency].amount) && (null === (LO = yO.canBuy) || void 0 === LO || LO) && !(null !== (zO = yO.hidden) && void 0 !== zO && zO)
    }

    function nO(OO) {
      return OO ? Object.keys(OO).sort(((yO, EO) => {
        var kO, LO, zO, nO;
        const dO = (null !== (kO = null === (LO = OO[EO]) || void 0 === LO ? void 0 : LO.sortPriority) && void 0 !== kO ? kO : 0) - (null !== (zO = null === (nO = OO[yO]) || void 0 === nO ? void 0 : nO.sortPriority) && void 0 !== zO ? zO : 0);
        return 0 !== dO ? dO : yO.localeCompare(EO)
      })) : []
    }
    const dO = 3e3,
      BO = "openShopOnCategory"
  },
  38366: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      f: () => dO
    });
    var kO = EO(58),
      LO = EO(7114),
      zO = EO(92),
      nO = EO(2498);

    function dO(OO, yO, EO, nO) {
      (0, kO.useEffect)((() => {
        var kO;
        const dO = (0, LO.b)();
        if (!yO || null === dO || (0, zO.isMobileApp)()) return;
        const BO = null === (kO = OO.current) || void 0 === kO ? void 0 : kO.querySelector(EO);
        return BO ? dO(BO, nO) : void 0
      }), [OO, yO, EO, nO])
    }

    function BO(OO) {
      const yO = (0, kO.useRef)(null);
      return dO(yO, OO, ".InvenBody", (0, nO.h)("inventory", (OO => null !== OO.chest)) ? "chest" : "inventory"), yO
    }
  },
  38027: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      h: () => nO,
      j: () => BO,
      k: () => HO,
      l: () => dO
    });
    var kO = EO(92),
      LO = EO(2175);
    const zO = ".bloxdreplay",
      nO = "application/octet-stream";

    function dO() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${zO}`
    }

    function BO() {
      return !(0, kO.isMobileApp)()
    }

    function HO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dO();
      return (0, LO.e)(new Blob([OO], {
        type: nO
      }), yO), yO
    }
  },
  38398: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO
    });
    var kO = EO(11939);
    let LO = {
      open: async () => {
        throw new Error(kO.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function zO(OO) {
      LO = OO
    }

    function nO() {
      return LO
    }
  },
  11939: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      f: () => HO,
      i: () => QO,
      k: () => BO
    });
    var kO = EO(24);
    const LO = 1500,
      zO = 1e3,
      nO = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      dO = new Set(Object.values(nO).filter((OO => "Error" === OO.type)).map((OO => OO.text)));

    function BO(OO) {
      return OO instanceof Error && dO.has(OO.message) ? OO.message : void 0
    }

    function HO(OO) {
      kO.l.Bh("hideBottomMessage", OO.text)
    }

    function QO(OO) {
      var yO;
      const EO = null !== (yO = OO.timeoutMs) && void 0 !== yO ? yO : "Error" === OO.type ? LO : zO;
      kO.l.Bh("showBottomMessage", {
        message: OO.text,
        timeoutLength: EO,
        type: OO.type
      })
    }
  },
  37946: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      g: () => LO
    });
    var kO = EO(21);

    function LO(OO, yO) {
      return OO && !yO
    }

    function zO() {
      return LO(kO.e.get("isTouchScreen"), kO.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  7114: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      c: () => LO
    });
    let kO = null;

    function LO(OO) {
      kO = OO
    }

    function zO() {
      return kO
    }
  },
  38235: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    const kO = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      LO = {
        ...kO,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zO = {
        player: kO,
        store: LO,
        showcase: {
          ...LO,
          target: [0, 1.9, 0]
        }
      }
  },
  37750: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO
    });
    const kO = new Set(["chunkBorders"])
  },
  37744: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      coreDevTools: () => LO,
      devTools: () => zO
    });
    var kO = EO(1478);
    const LO = {
      tools: EO(37750).c,
      downloadScene: async () => {
        throw new Error("This client can't download the scene")
      },
      setAmbientLightIntensity: async () => {
        throw new Error("This client can't set the ambient light")
      },
      capturePhoto: async () => {
        throw new Error("No game is drawing yet")
      },
      snapshotNextFrame: async () => {
        throw new Error("No game is drawing yet")
      }
    };
    const zO = new class {
      constructor() {
        this.host = LO
      }
      setHost(OO) {
        this.host = null !== OO && void 0 !== OO ? OO : LO
      }
      supports(OO) {
        return this.host.tools.has(OO)
      }
      downloadScene(OO, yO) {
        return this.host.downloadScene(OO, yO)
      }
      setAmbientLightIntensity(OO) {
        return this.host.setAmbientLightIntensity(OO)
      }
      capturePhoto(OO, yO, EO) {
        return this.host.capturePhoto(OO, yO, EO)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, kO.O)((() => {
      zO.setHost(LO)
    }))
  },
  38230: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      g: () => HO
    });
    var kO = EO(1877),
      LO = EO(38235);

    function zO(OO) {
      var yO;
      return {
        ...LO.d.store,
        yaw: LO.d.store.yaw + (null !== (yO = kO.b[OO].previewYaw) && void 0 !== yO ? yO : 0)
      }
    }

    function nO(OO, yO) {
      OO instanceof Promise ? OO.then(yO).catch((OO => {
        console.error("Couldn't open the preview", OO)
      })) : yO(OO)
    }
    class dO {
      constructor(OO) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nO(OO, (OO => {
          this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
        }))
      }
      show(OO) {
        var yO;
        this.view = OO, null === (yO = this.opened) || void 0 === yO || yO.show(OO)
      }
      resize(OO, yO) {
        var EO;
        this.size = {
          width: OO,
          height: yO
        }, null === (EO = this.opened) || void 0 === EO || EO.resize(OO, yO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    class BO {
      constructor(OO) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), nO(OO, (OO => {
          if (this.closed) OO.close();
          else {
            this.opened = OO, null !== this.size && OO.resize(...this.size);
            for (const [yO, EO] of this.cosmetics) OO.setCosmetic(yO, EO);
            null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var OO, yO;
        return null !== (OO = null === (yO = this.opened) || void 0 === yO ? void 0 : yO.isReady()) && void 0 !== OO && OO
      }
      setCosmetic(OO, yO) {
        var EO;
        this.cosmetics.set(OO, yO), null === (EO = this.opened) || void 0 === EO || EO.setCosmetic(OO, yO)
      }
      setNametag(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setNametag(OO)
      }
      playEmote(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.playEmote(OO)
      }
      setArmour(OO) {
        var yO;
        this.armour = OO, null === (yO = this.opened) || void 0 === yO || yO.setArmour(OO)
      }
      setParked(OO) {
        var yO;
        this.parked = OO, null === (yO = this.opened) || void 0 === yO || yO.setParked(OO)
      }
      setStill(OO) {
        var yO;
        this.still = OO, null === (yO = this.opened) || void 0 === yO || yO.setStill(OO)
      }
      setOrbit(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setOrbit(OO)
      }
      resetCamera() {
        var OO;
        null === (OO = this.opened) || void 0 === OO || OO.resetCamera()
      }
      setZoom(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setZoom(OO)
      }
      async untilDrawn(OO) {
        var yO;
        await this.ready, await (null === (yO = this.opened) || void 0 === yO ? void 0 : yO.untilDrawn(OO))
      }
      resize() {
        for (var OO, yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        this.size = EO, null === (OO = this.opened) || void 0 === OO || OO.resize(...EO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    const HO = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(OO) {
        this.host = OO
      }
      setDefaultHost(OO) {
        this.makeDefault = OO
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(OO) {
        return new dO(this.current().openMob(OO))
      }
      openPet(OO) {
        return new dO(this.current().openPet(OO))
      }
      openMobLineup(OO) {
        return new dO(this.current().openMobLineup(OO))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(OO, yO) {
        return new BO(this.current().openCharacter(OO, yO))
      }
    }
  },
  38226: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO.d,
      f: () => nO,
      h: () => kO.g
    });
    var kO = EO(38230);
    class LO {
      constructor(OO) {
        this.load = OO, this.loaded = null, this.loading = null
      }
      run(OO) {
        return null !== this.loaded ? OO(this.loaded) : (this.loading ??= this.load().then((OO => (this.loaded = OO, OO)), (OO => {
          throw this.loading = null, OO
        })), this.loading.then(OO))
      }
    }
    class zO {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new LO((() => Promise.all([EO.e(132), EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(344), EO.e(320), EO.e(319), EO.e(104), EO.e(241), EO.e(130), EO.e(308), EO.e(247), EO.e(155), EO.e(208), EO.e(103), EO.e(343), EO.e(121), EO.e(298)]).then((() => EO(43487))))), this.characterScene = new LO((() => Promise.all([EO.e(132), EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(199), EO.e(344), EO.e(320), EO.e(319), EO.e(104), EO.e(241), EO.e(273), EO.e(130), EO.e(308), EO.e(125), EO.e(247), EO.e(155), EO.e(208), EO.e(103), EO.e(343), EO.e(121), EO.e(206)]).then((() => EO(44444)))))
      }
      openMob(OO) {
        return this.mobScene.run((yO => yO.openMobPreview(OO)))
      }
      openPet(OO) {
        return this.mobScene.run((yO => yO.openPetPreview(OO)))
      }
      openMobLineup(OO) {
        return this.mobScene.run((yO => yO.openMobLineupPreview(OO)))
      }
      openCharacter(OO, yO) {
        return this.characterScene.run((EO => EO.openCharacterPreview(OO, yO)))
      }
    }

    function nO(OO) {
      return kO.g.openMobLineup(OO)
    }
    kO.g.setDefaultHost((() => new zO))
  },
  37738: (OO, yO, EO) => {
    function kO(OO, yO, EO) {
      "x" === EO ? OO.scrollLeft = Math.min(yO.offsetLeft, Math.max(OO.scrollLeft, yO.offsetLeft + yO.offsetWidth - OO.clientWidth)) : OO.scrollTop = Math.min(yO.offsetTop, Math.max(OO.scrollTop, yO.offsetTop + yO.offsetHeight - OO.clientHeight))
    }
    EO.d(yO, {
      b: () => kO
    })
  },
  7505: (OO, yO, EO) => {
    function kO(OO, yO) {
      return nO(OO, yO)
    }

    function LO(OO, yO) {
      return nO(zO(OO), zO(yO))
    }

    function zO(OO) {
      var yO, EO, kO, LO, zO;
      return {
        textureOverrides: null !== (yO = OO.textureOverrides) && void 0 !== yO ? yO : {},
        modelOverrides: null !== (EO = OO.modelOverrides) && void 0 !== EO ? EO : {},
        skyBoxes: null !== (kO = OO.skyBoxes) && void 0 !== kO ? kO : {},
        customCss: null !== (LO = OO.customCss) && void 0 !== LO ? LO : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (zO = OO.animations) && void 0 !== zO ? zO : {}
      }
    }

    function nO(OO, yO) {
      if (OO === yO) return !0;
      if ("object" !== typeof OO || "object" !== typeof yO || null === OO || null === yO || Array.isArray(OO) !== Array.isArray(yO)) return !1;
      const EO = OO,
        kO = yO,
        LO = Object.keys(EO);
      return LO.length === Object.keys(kO).length && LO.every((OO => Object.prototype.hasOwnProperty.call(kO, OO) && nO(EO[OO], kO[OO])))
    }
    EO.d(yO, {
      d: () => LO,
      f: () => kO
    })
  },
  7499: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      g: () => dO
    });
    var kO = EO(2799),
      LO = EO(7505);
    let zO = null;

    function nO(OO) {
      zO = {
        pack: OO.metaData.id === kO.b ? null : OO
      }
    }

    function dO(OO) {
      return !(null === zO || !(0, LO.f)(zO.pack, OO)) && (zO = null, !0)
    }
  },
  38079: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => hO,
      f: () => nO,
      j: () => HO,
      l: () => BO
    });
    var kO = EO(404);
    const LO = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      zO = {
        Damage: {
          translationKey: "enchantments:damageDescription"
        },
        "Attack Speed": {
          translationKey: "enchantments:attackSpeedDescription"
        },
        "Critical Damage": {
          translationKey: "enchantments:criticalDamageDescription"
        },
        Protection: {
          translationKey: "enchantments:protectionDescription"
        },
        Health: {
          translationKey: "enchantments:healthDescription"
        },
        "Health Regen": {
          translationKey: "enchantments:healthRegenDescription"
        },
        "Stomp Damage": {
          translationKey: "enchantments:stompDamageDescription"
        },
        "Knockback Resist": {
          translationKey: "enchantments:knockbackResistDescription"
        },
        "Arrow Speed": {
          translationKey: "enchantments:arrowSpeedDescription"
        },
        "Arrow Damage": {
          translationKey: "enchantments:arrowDamageDescription"
        },
        "Quick Charge": {
          translationKey: "enchantments:quickChargeDescription"
        },
        "Break Speed": {
          translationKey: "enchantments:breakSpeedDescription"
        },
        Momentum: {
          translationKey: "enchantments:momentumDescription"
        },
        "Mining Yield": {
          translationKey: "enchantments:miningYieldDescription"
        },
        "Farming Yield": {
          translationKey: "enchantments:farmingYieldDescription"
        },
        "Mining Aura": {
          translationKey: "enchantments:miningAuraDescription"
        },
        "Digging Aura": {
          translationKey: "enchantments:diggingAuraDescription"
        },
        "Lumber Aura": {
          translationKey: "enchantments:lumberAuraDescription"
        },
        "Farming Aura": {
          translationKey: "enchantments:farmingAuraDescription"
        },
        "Horizontal Knockback": {
          translationKey: "enchantments:horizontalKnockbackDescription"
        },
        "Vertical Knockback": {
          translationKey: "enchantments:verticalKnockbackDescription"
        },
        "Firecracker Cooldown": {
          translationKey: "enchantments:firecrackerCooldownDescription"
        },
        "Firecracker Boost": {
          translationKey: "enchantments:firecrackerBoostDescription"
        },
        "Gliding Speed": {
          translationKey: "enchantments:glidingSpeedDescription"
        }
      };

    function nO(OO) {
      var yO;
      return null !== (yO = zO[OO]) && void 0 !== yO ? yO : {
        translationKey: ""
      }
    }
    const dO = {
      "Wood Enchanting Table": [{
        min: 1,
        max: 2
      }, {
        min: 3,
        max: 4
      }, {
        min: 5,
        max: 6
      }],
      "Stone Enchanting Table": [{
        min: 2,
        max: 4
      }, {
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 15
      }],
      "Iron Enchanting Table": [{
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 20
      }, {
        min: 21,
        max: 30
      }],
      "Gold Enchanting Table": [{
        min: 20,
        max: 30
      }, {
        min: 31,
        max: 40
      }, {
        min: 41,
        max: 50
      }],
      "Diamond Enchanting Table": [{
        min: 40,
        max: 50
      }, {
        min: 50,
        max: 70
      }, {
        min: 71,
        max: 80
      }]
    };

    function BO(OO) {
      return LO.includes(OO)
    }

    function HO(OO) {
      var yO;
      return !0 === (null === OO || void 0 === OO || null === (yO = OO.customAttributes) || void 0 === yO ? void 0 : yO.cannotEnchant)
    }

    function QO(OO) {
      const yO = Math.sin(OO / 80),
        EO = OO => {
          if (OO <= 0) return 0;
          if (OO > 1) return 1;
          let yO = 0;
          const EO = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let kO = 0; kO < EO.length; kO++) {
            yO += (kO % 2 === 0 ? 1 : -1) * EO[kO] * Math.pow(OO, 2 + kO) / (2 + kO)
          }
          return 72 * yO
        },
        kO = .3 - .78 * yO,
        LO = .5 - .78 * yO,
        zO = .6 - .7 * yO,
        nO = .8 - .6 * yO;
      let dO = EO(kO),
        BO = EO(LO) - dO,
        HO = EO(zO) - BO - dO,
        QO = EO(nO) - HO - BO - dO;
      kO < .041 && (BO /= 1 - dO, HO /= 1 - dO, QO /= 1 - dO, dO = 0), LO < .041 && (dO /= 1 - BO, HO /= 1 - BO, QO /= 1 - BO, BO = 0), zO < .041 && (dO /= 1 - HO, BO /= 1 - HO, QO /= 1 - HO, HO = 0), nO < .041 && (dO /= 1 - QO, BO /= 1 - QO, HO /= 1 - QO, QO = 0);
      return {
        commonProb: dO,
        uncommonProb: BO,
        rareProb: HO,
        epicProb: QO,
        legendaryProb: 1 - (QO + HO + BO + dO)
      }
    }

    function hO(OO, yO) {
      const {
        min: EO,
        max: LO
      } = dO[OO][yO], zO = kO.c.sampleUniformIntDistribution(EO, LO, "includeMax");
      return {
        ...QO(zO),
        level: zO
      }
    }
  },
  38120: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      e: () => LO
    });
    const kO = "bedwarsQuickBuy",
      LO = ["damage", "protection", "generator"]
  },
  37986: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);