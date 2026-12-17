export const id = 111;
export const ids = [111, 289, 290];
export const modules = {
  39374: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      e: () => pU,
      h: () => KU,
      i: () => OU
    });
    var nU = eU(474),
      FU = eU(39383);

    function OU(UU) {
      return Object.entries(UU).sort(((UU, jU) => jU[1] - UU[1]))
    }

    function pU(UU, jU) {
      var eU, nU;
      return null !== (eU = null === jU || void 0 === jU || null === (nU = jU[UU]) || void 0 === nU ? void 0 : nU.icon) && void 0 !== eU ? eU : `${UU} Enchantment`
    }

    function KU(UU, jU) {
      var eU;
      return `${UU}\xa0${null!==(eU=(0,nU.N)(jU))&&void 0!==eU?eU:jU}`
    }

    function TU(UU, jU, eU) {
      const TU = OU(jU),
        wU = (0, nU.sb)(UU);
      wU.push(UU ? "\n\n" : "\n");
      for (const [nU, FU] of TU) wU.push({
        icon: pU(nU, eU),
        style: {
          fontSize: "1.5rem"
        }
      }), wU.push({
        str: `${KU(nU,FU)}\n`
      });
      wU.push({
        str: "\n"
      });
      for (const [nU, OU] of TU) {
        var qU, uU;
        const UU = pU(nU, eU),
          jU = null !== (qU = null === eU || void 0 === eU || null === (uU = eU[nU]) || void 0 === uU ? void 0 : uU.description) && void 0 !== qU ? qU : (0, FU.i)(nU);
        wU.push({
          icon: UU,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), wU.push({
          str: jU,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), wU.push({
          str: "\n"
        })
      }
      return wU
    }
  },
  39456: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => zU,
      e: () => JU,
      f: () => qU,
      j: () => uU,
      l: () => wU,
      o: () => aU,
      p: () => lU,
      t: () => AU,
      w: () => WU
    });
    var nU = eU(773),
      FU = eU(811),
      OU = eU(3368),
      pU = eU(39458),
      KU = eU(6614);
    const TU = 420,
      wU = 200,
      qU = .146,
      uU = 16;

    function AU(UU, jU) {
      const eU = (UU - 2 * uU) / KU.e,
        nU = Math.floor(Math.min(jU, TU, eU));
      return nU >= wU ? nU : 0
    }

    function lU(UU, jU) {
      const eU = UU.slice(-nU.c.length),
        FU = new Uint32Array(nU.c.length);
      for (let pU = 0; pU < nU.c.length; pU++) {
        var OU;
        const UU = null !== (OU = eU[pU]) && void 0 !== OU ? OU : null,
          nU = null === UU ? void 0 : jU(UU.name);
        void 0 !== nU && (FU[pU] = nU | fU(UU) << 16)
      }
      return FU
    }
    const JU = 15;

    function WU(UU, jU, eU) {
      return eU || !UU && !jU ? "still" : UU && jU ? "glint_animated" : UU ? "glint" : "animated"
    }

    function aU(UU) {
      return UU.some((UU => UU >>> 16 > 0))
    }

    function zU(UU) {
      return FU.o.some((jU => {
        var eU, nU;
        const FU = UU[jU],
          KU = void 0 === FU || null === (eU = (0, OU.l)(jU, FU)) || void 0 === eU ? void 0 : eU.attachments;
        return null !== (nU = null === KU || void 0 === KU ? void 0 : KU.some((UU => {
          var jU;
          return void 0 !== UU.animation || void 0 !== (0, pU.e)(null !== (jU = UU.texture) && void 0 !== jU ? jU : UU.modelGlb)
        }))) && void 0 !== nU && nU
      }))
    }

    function fU(UU) {
      var jU, eU;
      const nU = null === UU || void 0 === UU || null === (jU = UU.attributes) || void 0 === jU || null === (eU = jU.customAttributes) || void 0 === eU ? void 0 : eU.enchantmentTier,
        FU = "string" === typeof nU ? /^Tier ([1-5])$/.exec(nU) : null;
      return null === FU ? 0 : Number(FU[1])
    }
  },
  39390: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU,
      f: () => DU,
      j: () => tU,
      k: () => qU,
      l: () => HU,
      m: () => lU,
      n: () => WU,
      q: () => fU,
      s: () => uU,
      u: () => JU
    });
    var nU = eU(773),
      FU = eU(460),
      OU = eU(783),
      pU = eU(474),
      KU = eU(3994),
      TU = eU(39397),
      wU = eU(39374);

    function qU(UU, jU) {
      var eU;
      let {
        player: nU,
        chestOrCreative: FU
      } = UU;
      var OU;
      return jU < nU.length ? null !== (OU = nU[jU]) && void 0 !== OU ? OU : null : null !== (eU = FU[jU - nU.length]) && void 0 !== eU ? eU : null
    }

    function uU(UU, jU) {
      var eU, FU;
      const OU = UU.player.length;
      if (jU >= OU || !UU.chest) return [0, OU - nU.c.length];
      const [pU, KU] = null !== (eU = null === (FU = (0, TU.b)(UU.chest.type)) || void 0 === FU ? void 0 : FU.quickMoveRange) && void 0 !== eU ? eU : [0, UU.chest.numSlots];
      return [OU + pU, OU + KU]
    }

    function AU(UU) {
      var jU;
      return null !== (jU = UU.amount) && void 0 !== jU ? jU : 0
    }

    function lU(UU) {
      return 0 === UU.button || void 0 === UU.button
    }

    function JU(UU) {
      return !!UU.shiftKey
    }

    function WU(UU) {
      return "touches" in UU || "touch" === UU.pointerType || "pen" === UU.pointerType
    }
    const aU = new Set,
      zU = 50;

    function fU(UU, jU) {
      var eU;
      const nU = null === (eU = UU[jU]) || void 0 === eU ? void 0 : eU.displayName;
      return (0, OU.I)(nU) ? "string" !== typeof jU ? "" : (!aU.has(jU) && aU.size < zU && (aU.add(jU), console.warn(`No item called "${jU}", so its hover shows the name as given`)), jU) : nU
    }

    function tU(UU, jU, eU) {
      var nU, TU, qU, uU, AU, lU, JU, WU, aU, zU, tU, HU, DU, RU;
      const LU = UU.attributes,
        SU = null !== (nU = null === (TU = jU[UU.name]) || void 0 === TU ? void 0 : TU.rootName) && void 0 !== nU ? nU : UU.name,
        cU = null !== (qU = null !== (uU = LU.customDisplayName) && void 0 !== uU ? uU : null === (AU = jU[UU.name]) || void 0 === AU ? void 0 : AU.displayName) && void 0 !== qU ? qU : fU(jU, SU);
      let NU = cU;
      const XU = null === (lU = LU.customAttributes) || void 0 === lU ? void 0 : lU.enchantmentTier;
      XU && (NU = (0, pU.sb)(cU, {
        colour: pU.mb[XU]
      }));
      const oU = null !== (JU = null !== (WU = null !== (aU = function(UU, jU) {
        var eU;
        if (void 0 === UU || null !== (eU = jU.customAttributes) && void 0 !== eU && eU.author) return UU;
        const nU = (0, FU.sc)(UU);
        return nU.every((UU => "string" === typeof UU)) ? UU : nU.map((UU => "string" === typeof UU ? UU : {
          icon: UU.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(LU.customDescription, LU)) && void 0 !== aU ? aU : null === (zU = jU[UU.name]) || void 0 === zU ? void 0 : zU.description) && void 0 !== WU ? WU : null === (tU = jU[SU]) || void 0 === tU ? void 0 : tU.description) && void 0 !== JU ? JU : "";
      let EU = oU;
      if (null !== (HU = LU.customAttributes) && void 0 !== HU && HU.enchantments) EU = (0, wU.b)(oU, LU.customAttributes.enchantments, LU.customAttributes.enchantmentData);
      else if (eU[SU]) EU = (0, pU.sb)(oU), EU.push({
        str: "\n"
      }), EU.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (DU = LU.customAttributes) && void 0 !== DU && DU.mobSettings) {
        var BU, ZU;
        const UU = LU.customAttributes.mobSettings;
        var rU, YU;
        if (EU = [], (0, OU.I)(LU.customAttributes.health) || (EU.push({
            str: "\n"
          }), EU.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), EU.push({
            str: " "
          }), EU.push({
            str: LU.customAttributes.health.toString()
          }), (0, OU.I)(UU.maxHealth) || (EU.push({
            str: "/"
          }), EU.push({
            str: UU.maxHealth.toString()
          }))), !(0, OU.I)(UU.attackDamage) && UU.attackDamage > 0 && (EU.push({
            str: "\n"
          }), EU.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), EU.push({
            str: " "
          }), EU.push({
            str: UU.attackDamage.toString()
          })), !(0, OU.I)(UU.secondaryAttackDamage) && UU.secondaryAttackDamage > 0 && (EU.push({
            str: "\n"
          }), EU.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), EU.push({
            str: " "
          }), EU.push({
            str: UU.secondaryAttackDamage.toString()
          })), (0, OU.I)(UU.baseRunningSpeed) || (EU.push({
            str: "\n"
          }), EU.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), EU.push({
            str: " "
          }), EU.push({
            str: UU.baseRunningSpeed.toFixed(2)
          })), "Saddled" === UU.metaInfo) EU.push({
          str: "\n"
        }), EU.push({
          str: {
            translationKey: "general:has"
          }
        }), EU.push({
          str: " "
        }), EU.push({
          icon: null !== (rU = null === (YU = UU.tameInfo) || void 0 === YU ? void 0 : YU.saddleItemName) && void 0 !== rU ? rU : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (EU.push({
            str: "\n"
          }), EU.push({
            str: "\n"
          }), UU.petInfo && null !== (BU = UU.tameInfo) && void 0 !== BU && BU.supportsFriendship) {
          const jU = KU.e.getIconsFromFriendshipPoints(UU.petInfo.friendshipPoints);
          for (const UU of jU) EU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          EU.push({
            str: "\n"
          });
          const eU = KU.e.getMobHungerLevel(UU.petInfo.lastFedAt);
          for (const UU of KU.e.hungerLevelIcons[eU]) EU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          EU.push({
            str: " "
          }), EU.push({
            str: KU.e.hungerLevelTranslations[eU],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (UU.tameInfo && null !== (ZU = UU.tameInfo) && void 0 !== ZU && ZU.supportsFriendship) {
          var IU, GU;
          let jU = null !== (IU = UU.tameInfo.likedFoods) && void 0 !== IU ? IU : [];
          EU.push({
            str: "\n"
          }), EU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: KU.e.feedTextColours[KU.e.MobFoodType.Superliked]
            }
          }), EU.push({
            str: " "
          }), null !== (GU = UU.petInfo) && void 0 !== GU && GU.superlikedFoodKnown ? (EU.push({
            icon: UU.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), jU = jU.filter((jU => jU !== UU.petInfo.superlikedFood))) : EU.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), EU.push({
            str: "\n"
          }), EU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: KU.e.feedTextColours[KU.e.MobFoodType.Liked]
            }
          }), EU.push({
            str: " "
          });
          for (const UU of jU) EU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          EU.push({
            str: "\n"
          }), EU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: KU.e.feedTextColours[KU.e.MobFoodType.Neutral]
            }
          }), EU.push({
            str: " "
          });
          for (const eU of null !== (hU = UU.tameInfo.neutralFoods) && void 0 !== hU ? hU : []) {
            var hU;
            EU.push({
              icon: eU,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          EU.push({
            str: "\n"
          }), EU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: KU.e.feedTextColours[KU.e.MobFoodType.Disliked]
            }
          }), EU.push({
            str: " "
          });
          for (const eU of null !== (VU = UU.tameInfo.dislikedFoods) && void 0 !== VU ? VU : []) {
            var VU;
            EU.push({
              icon: eU,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        EU.length > 0 ? (EU.shift(), EU.unshift(...(0, pU.sb)(oU))) : EU = (0, pU.sb)(oU)
      }
      return {
        name: NU,
        desc: EU,
        fontStyle: null !== (RU = LU.customAttributes) && void 0 !== RU && RU.author ? "italic" : "normal"
      }
    }

    function HU(UU, jU, eU, nU) {
      const FU = qU(UU, eU),
        OU = qU(UU, nU);
      if (!FU) return !1;
      const pU = jU[FU.name].armourReduction,
        KU = jU[OU.name].armourReduction;
      if (KU === pU) {
        var TU, wU, uU, AU;
        const UU = null !== (TU = null === (wU = FU.attributes.customAttributes) || void 0 === wU ? void 0 : wU.enchantmentTier) && void 0 !== TU ? TU : "Tier 0",
          jU = null !== (uU = null === (AU = OU.attributes.customAttributes) || void 0 === AU ? void 0 : AU.enchantmentTier) && void 0 !== uU ? uU : "Tier 0";
        return parseInt(UU.replace("Tier ", "")) >= parseInt(jU.replace("Tier ", ""))
      }
      return pU > KU
    }

    function DU(UU) {
      let jU;
      if ("number" === typeof UU) {
        const eU = document.querySelector(`[data-inven-idx="${UU}"]`);
        if (!eU) return null;
        jU = eU.getBoundingClientRect()
      } else jU = UU.getBoundingClientRect();
      return {
        x: jU.left + jU.width / 2,
        y: jU.top + jU.height / 2
      }
    }
  },
  39255: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => lU,
      d: () => JU,
      e: () => WU
    });
    var nU = eU(1621),
      FU = eU(70),
      OU = eU(39260),
      pU = eU(1812),
      KU = eU(7146),
      TU = eU(4288),
      wU = eU(113),
      qU = eU(2742),
      uU = eU(1985),
      AU = eU(1435);

    function lU(UU) {
      let {
        show: jU,
        onClose: eU
      } = UU;
      const {
        requestedGameNameWithVariation: FU,
        lobbyName: OU,
        shownLobbyName: pU
      } = (0, qU.j)("connectedGame"), lU = (0, TU.d)(FU, OU, !1);
      return wU.featureFlags.canUseInviteLinks && (0, AU.jsx)(KU.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: jU,
        close: eU,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, AU.jsxs)(nU.c, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, AU.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, AU.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, AU.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === lU ? (0, AU.jsx)(uU.e, {}) : lU, (0, AU.jsx)("br", {}), "Lobby Name: ", pU, (0, AU.jsx)("br", {}), (0, AU.jsx)("br", {}), (0, AU.jsx)("br", {}), (0, AU.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, AU.jsx)(JU, {})]
        })
      })
    }

    function JU() {
      var UU;
      const jU = null !== (UU = WU(wU.featureFlags.canUseInviteLinks)) && void 0 !== UU ? UU : "Loading Link...";
      return wU.featureFlags.canUseInviteLinks && (0, AU.jsx)(OU.b, {
        text: jU
      })
    }

    function WU(UU) {
      const [jU, eU] = (0, FU.useState)(null);
      return (0, FU.useEffect)((() => {
        if (!UU) return;
        let jU = !0;
        return (0, pU.C)().then((UU => {
          jU && eU(UU)
        })).catch((UU => {
          console.error("Failed to get invite link:", UU)
        })), () => {
          jU = !1
        }
      }), [UU]), jU
    }
  },
  39164: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => zU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(91),
      KU = eU(39166),
      TU = eU(39153),
      wU = eU(10477),
      qU = eU(5339),
      uU = eU(5158),
      AU = eU(1466),
      lU = eU(39168),
      JU = eU(1173),
      WU = eU(5351),
      aU = eU(1435);

    function zU(UU) {
      let {
        tabs: jU,
        value: eU,
        onChange: nU,
        ariaLabel: zU,
        reselectable: fU,
        rowRef: tU,
        swipeable: HU = !1,
        dropdown: DU = !1
      } = UU;
      const RU = (0, OU.useRef)(null),
        LU = null !== tU && void 0 !== tU ? tU : RU,
        {
          tabs: SU,
          body: cU,
          pageTabs: NU
        } = (0, OU.useContext)(TU.f);
      (0, wU.d)(cU, HU && null !== SU, (UU => {
        const FU = jU.findIndex((UU => UU.value === eU)),
          OU = jU[FU + UU];
        void 0 !== OU && nU(OU.value)
      }));
      const XU = (0, JU.o)(AU.s) || DU || NU,
        oU = NU && jU.length < 2;
      if ((0, lU.c)(LU, {
          attached: null !== SU && !oU
        }), (0, OU.useLayoutEffect)((() => {
          const UU = LU.current,
            jU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SegmentedToggleOptionSelected");
          UU && jU && (0, WU.c)(UU, jU, "x")
        }), [eU, SU, LU, XU]), null === SU || oU) return null;
      const EU = jU.map((UU => ({
        value: UU.value,
        label: (0, aU.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": UU.value,
          children: [(0, aU.jsx)(KU.d, {
            icon: UU.icon
          }), (0, aU.jsx)("span", {
            className: "MenuBarTabLabel",
            children: UU.label
          })]
        }),
        ariaLabel: UU.label
      })));
      return (0, pU.createPortal)((0, aU.jsxs)("div", {
        ref: LU,
        className: FU()({
          MenuBarTabsDropdown: XU,
          MenuBarTabs: !XU
        }),
        children: [XU && (0, aU.jsx)(qU.e, {
          options: EU,
          value: eU,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: UU => {
            nU(UU.value)
          }
        }), !XU && (0, aU.jsx)(uU.b, {
          options: EU,
          value: eU,
          padTabs: "2",
          ariaLabel: zU,
          reselectable: fU,
          onChange: nU
        })]
      }), SU)
    }
  },
  39160: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => aU,
      g: () => fU,
      i: () => zU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(39153),
      KU = eU(39164),
      TU = eU(39175),
      wU = eU(39181),
      qU = eU(1466),
      uU = eU(1173),
      AU = eU(5351),
      lU = eU(15),
      JU = eU(4599),
      WU = eU(1435);
    const aU = (0, OU.forwardRef)((function(UU, jU) {
      let {
        className: eU,
        bleed: nU = !1,
        clearFoot: OU = !1,
        ...pU
      } = UU;
      return (0, WU.jsx)("div", {
        ref: jU,
        className: FU()("FullScreenMenu", {
          FullScreenMenuBleed: nU,
          FullScreenMenuClearFoot: OU
        }, eU),
        ...pU
      })
    }));

    function zU() {
      const {
        gameState: UU
      } = (0, lU.p)(["gameState"]);
      return (0, uU.o)(qU.h) ? "upright" : !(0, lU.h)(UU) && (0, JU.k)() ? "sideways" : null
    }

    function fU(UU) {
      let {
        tabs: jU,
        value: eU,
        onChange: nU,
        ariaLabel: qU,
        reselectable: uU = !1,
        swipeable: lU = !1,
        tabsRef: JU,
        tallTabs: aU = !1,
        children: fU
      } = UU;
      const tU = null !== zU(),
        {
          pageTabs: HU
        } = (0, OU.useContext)(pU.f);
      (0, pU.i)(!tU && !HU);
      const DU = (0, OU.useRef)(null),
        RU = (0, OU.useCallback)((UU => {
          DU.current = UU, null === JU || void 0 === JU || JU(UU)
        }), [JU]);
      return (0, OU.useLayoutEffect)((() => {
        const UU = DU.current,
          jU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".ActiveMenuSideBarBodyTab");
        UU && jU && (0, AU.c)(UU, jU, "y")
      }), [eU, tU]), (0, WU.jsxs)("div", {
        className: FU()("TabbedMenu", {
          TabbedMenuTabsInBar: tU,
          TabbedMenuUnderBar: HU && !tU
        }),
        children: [tU && (0, WU.jsx)(KU.d, {
          tabs: jU,
          value: eU,
          onChange: nU,
          ariaLabel: qU,
          reselectable: uU,
          swipeable: lU,
          dropdown: !0
        }), !tU && (0, WU.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!HU && (0, WU.jsx)(TU.f, {
            place: "tabs"
          }), (0, WU.jsx)("div", {
            ref: RU,
            className: "TabbedMenuTabs",
            children: (0, WU.jsx)(wU.b, {
              items: jU.map((UU => ({
                id: UU.value,
                title: UU.label,
                icon: UU.icon,
                redDot: !1
              }))),
              selectedItemId: eU,
              ariaLabel: qU,
              onClick: UU => {
                (UU !== eU || uU) && nU(UU)
              },
              tall: aU
            })
          })]
        }), (0, WU.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: fU
        })]
      })
    }
  },
  39175: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => WU,
      f: () => aU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(15),
      KU = eU(13052),
      TU = eU(1414),
      wU = eU(1427),
      qU = eU(1424),
      uU = eU(1527),
      AU = eU(1899),
      lU = eU(1979),
      JU = eU(1435);

    function WU(UU) {
      let {
        className: jU,
        labelClassName: eU,
        quiet: nU,
        titled: FU,
        analyticsClick: OU
      } = UU;
      const {
        t: pU
      } = (0, uU.P)(), TU = pU("settingsMenu:exitGame");
      return (0, JU.jsx)(lU.T, {
        quiet: nU,
        className: jU,
        analyticsClick: OU,
        title: FU ? TU : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, KU.c)()
        },
        children: (0, JU.jsxs)("span", {
          className: eU,
          children: [(0, JU.jsx)(AU.c, {
            name: "right-from-bracket"
          }), (0, JU.jsx)("span", {
            className: "LeaveLobbyText",
            children: TU
          })]
        })
      })
    }
    const aU = (0, nU.memo)((function(UU) {
      let {
        place: jU
      } = UU;
      const {
        gameState: eU
      } = (0, pU.p)(["gameState"]), nU = (0, qU.z)((0, wU.b)((0, TU.i)()));
      return "inGame" !== eU || "page" !== (null === nU || void 0 === nU ? void 0 : nU.kind) ? null : (0, JU.jsx)(WU, {
        quiet: !0,
        className: OU()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === jU,
          MenuPageLeaveOnTabs: "tabs" === jU
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === jU,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, qU.l)(nU)
        }
      })
    }))
  },
  39354: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(2742),
      KU = eU(1435);

    function TU(UU) {
      const jU = Math.floor(UU / 3600),
        eU = Math.floor(UU % 3600 / 60),
        nU = Math.floor(UU % 60),
        FU = `${eU.toString().padStart(2,"0")}:${nU.toString().padStart(2,"0")}`;
      return jU > 0 ? `${jU}:${FU}` : FU
    }
    const wU = (0, nU.memo)((function(UU) {
      let {
        className: jU
      } = UU;
      const {
        recording: eU,
        seconds: nU
      } = (0, pU.j)("replayRecorder");
      return eU ? (0, KU.jsxs)("div", {
        className: OU()("RecordingIndicator", jU),
        "data-camera-keeper": "",
        children: [(0, KU.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, KU.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, KU.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: TU(nU)
        })]
      }) : null
    }))
  },
  39563: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1435);
    const pU = 21,
      KU = 2 * Math.PI * pU;

    function TU(UU) {
      let {
        tier: jU,
        state: eU,
        progress: nU,
        size: TU = "large"
      } = UU;
      const wU = FU()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === TU,
        SeasonPassTierNodeLarge: "large" === TU,
        SeasonPassTierNodeReached: "reached" === eU,
        SeasonPassTierNodeEarning: "earning" === eU
      });
      if ("earning" !== eU || "large" === TU) return (0, OU.jsx)("span", {
        className: wU,
        children: (0, OU.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: jU
        })
      });
      const qU = Math.max(0, Math.min(1, nU));
      return (0, OU.jsxs)("span", {
        className: wU,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * qU),
        children: [(0, OU.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, OU.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, OU.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: pU
          }), (0, OU.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: pU,
            strokeDasharray: `${qU*KU} ${KU}`,
            transform: "rotate(-90 28 28)"
          }), (0, OU.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, OU.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: jU
        })]
      })
    }
  },
  8211: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => aU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(8174),
      KU = eU(1985),
      TU = eU(1527),
      wU = eU(6260),
      qU = eU(6443),
      uU = eU(1899),
      AU = eU(6262),
      lU = eU(8219),
      JU = eU(8228),
      WU = eU(1435);

    function aU(UU) {
      let {
        folderName: jU,
        onTexturePackUpdated: FU,
        disabled: aU = !1,
        maxFileSizeMb: zU,
        packOwner: fU
      } = UU;
      const {
        t: tU
      } = (0, TU.P)(), [HU, DU] = (0, nU.useState)(!1), [RU, LU] = (0, nU.useState)(null), [SU, cU] = (0, nU.useState)(null), NU = (0, nU.useRef)(null);
      async function XU(UU) {
        DU(!0);
        try {
          const jU = await (0, wU.p)(UU);
          if ("customGame" === fU && (0, qU.g)(jU)) return void LU(tU(qU.b));
          if (void 0 !== zU) {
            const UU = JSON.stringify(jU).length / 1048576;
            if (UU > zU) return void LU(tU("customTexturePack:packTooBig", {
              size: UU.toFixed(1),
              max: zU
            }))
          }
          LU(null), cU(null), FU(jU), NU.current = jU,
            function(UU, jU) {
              const nU = UU.modelOverrides;
              nU && eU.e(309).then((() => eU(39667))).then((eU => {
                let {
                  packDisplayName: FU,
                  refusedPackModels: OU,
                  packModelSummary: pU
                } = eU;
                const KU = FU(UU.metaData);
                jU(pU(KU, OU(KU, nU, !1)))
              })).catch((UU => {
                console.error("Checking the texture pack's models failed:", UU)
              }))
            }(jU, (UU => {
              NU.current === jU && cU(UU)
            }))
        } catch (jU) {
          if (jU instanceof AU.b) {
            const UU = "customTexturePack:invalidPack" !== jU.translationKey || (0, JU.f)() ? jU.translationKey : "customTexturePack:invalidPackZip";
            LU((0, lU.f)(tU, UU, jU.params))
          } else console.error("Couldn't read the texture pack", jU), LU(tU("customTexturePack:errorTitle"))
        } finally {
          DU(!1)
        }
      }
      const {
        getRootProps: oU,
        getInputProps: EU,
        isDragActive: BU,
        open: ZU
      } = (0, pU.d)({
        onDrop: XU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: aU
      });
      return (0, WU.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, WU.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [tU("settingsMenu:customTextureWarning"), ".", (0, WU.jsx)("br", {}), tU("settingsMenu:viewDocumentation"), ":", " ", (0, WU.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), RU && (0, WU.jsxs)("div", {
          className: "CustomTextureError",
          children: [tU("general:error"), ": ", RU]
        }), SU && (0, WU.jsx)("div", {
          className: "CustomTextureError",
          children: SU
        }), (0, WU.jsxs)("div", {
          ...oU({
            className: OU()("CustomTextureFolderUpload", {
              ActiveDrag: BU,
              Disabled: aU
            })
          }),
          children: [(0, WU.jsx)("input", {
            ...EU({
              webkitdirectory: "true"
            })
          }), HU && (0, WU.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, WU.jsx)(KU.e, {})
          }), !HU && !BU && jU && (0, WU.jsxs)(WU.Fragment, {
            children: [(0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, WU.jsx)(uU.c, {
                name: "folder-image"
              })
            }), (0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: jU
            })]
          }), !HU && (BU || !jU) && (0, WU.jsxs)(WU.Fragment, {
            children: [(0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, WU.jsx)(uU.c, {
                name: "up-from-bracket"
              })
            }), (0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: tU((0, JU.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !HU && (0, WU.jsx)(JU.b, {
            disabled: aU,
            openFolderPicker: ZU,
            onFiles: UU => {
              XU(UU)
            }
          })]
        })]
      })
    }
  },
  8228: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      f: () => wU
    });
    var nU = eU(70),
      FU = eU(1979),
      OU = eU(1527),
      pU = eU(113),
      KU = eU(6202),
      TU = eU(1435);

    function wU() {
      return !(0, pU.isMobile)()
    }

    function qU(UU) {
      let {
        disabled: jU,
        openFolderPicker: eU,
        onFiles: pU
      } = UU;
      const {
        t: qU
      } = (0, OU.P)(), uU = (0, nU.useRef)(null);
      return (0, TU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, TU.jsx)("input", {
          ref: uU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const jU = Array.from(UU.target.files);
            UU.target.value = "", pU(jU)
          }
        }), wU() && (0, TU.jsx)(FU.f, {
          disabled: jU,
          onClick: eU,
          children: qU("general:chooseFolder")
        }), (0, TU.jsx)(FU.f, {
          disabled: jU,
          onClick: () => {
            (0, KU.e)(uU.current)
          },
          children: qU("general:chooseZip")
        })]
      })
    }
  },
  8207: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      g: () => aU
    });
    var nU = eU(6260),
      FU = eU(3115),
      OU = eU(70),
      pU = eU(1406),
      KU = eU.n(pU),
      TU = eU(1621),
      wU = eU(1985),
      qU = eU(6252),
      uU = eU(1853),
      AU = eU(8211),
      lU = eU(8236),
      JU = eU(1435);

    function WU() {
      var UU;
      const [, jU] = (0, OU.useReducer)((UU => UU + 1), 0);

      function eU(UU) {
        qU.e.setFromJson(UU, "player");
        const eU = qU.e.saveTexturePack(),
          nU = qU.e.toJson();
        eU.then((UU => {
          UU && (0, lU.e)(nU)
        })), jU()
      }
      async function pU(UU) {
        if (qU.e.getId() !== UU.metaData.id) {
          if (qU.e.getId() === FU.r.CUSTOM && qU.e.getFromFolderName()) {
            const UU = uU.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await UU.getResult()) return
          }
          eU(UU)
        }
      }
      const KU = nU.c,
        TU = [KU, ...Object.values(FU.r).filter((UU => UU !== KU))];
      return (0, JU.jsx)(JU.Fragment, {
        children: (0, JU.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, JU.jsx)("div", {
            className: "TexturePackList",
            children: TU.map((UU => (0, JU.jsx)(aU, {
              id: UU,
              isSelected: UU === qU.e.getId(),
              setSelected: pU
            }, UU)))
          }), qU.e.getId() === FU.r.CUSTOM && (0, JU.jsx)(AU.d, {
            folderName: null !== (UU = qU.e.getFromFolderName()) && void 0 !== UU ? UU : null,
            onTexturePackUpdated: function(UU) {
              eU(UU)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function aU(UU) {
      let {
        id: jU,
        isSelected: eU,
        setSelected: pU,
        disabled: qU = !1
      } = UU;
      const [uU, AU] = (0, OU.useState)(!0), [lU, WU] = (0, OU.useState)(""), [aU, zU] = (0, OU.useState)(""), [fU, tU] = (0, OU.useState)(""), HU = (0, OU.useRef)({});
      return (0, OU.useEffect)((() => {
        (0, nU.m)(jU).then((UU => {
          var jU;
          UU && (HU.current = UU, AU(!1), WU(HU.current.metaData.name), zU(HU.current.metaData.author), tU(null !== (jU = HU.current.metaData.previewImage) && void 0 !== jU ? jU : ""))
        })).catch((UU => {
          console.warn(`Failed to fetch texture pack ${jU}`, UU)
        }))
      }), [jU]), (0, JU.jsxs)(TU.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": qU || void 0,
        className: KU()("TexturePack", {
          Selected: eU,
          Custom: jU === FU.r.CUSTOM,
          Disabled: qU
        }),
        onClick: () => {
          uU || qU || pU(HU.current)
        },
        children: [(0, JU.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: fU ? `url(${fU})` : void 0
          }
        }), uU && (0, JU.jsx)("div", {
          className: "TexturePackName",
          children: (0, JU.jsx)(wU.e, {})
        }), !uU && lU && (0, JU.jsx)("div", {
          className: "TexturePackName",
          children: lU
        }), !uU && aU && (0, JU.jsx)("div", {
          className: "TexturePackAuthor",
          children: aU
        })]
      })
    }
  },
  8219: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      c: () => pU,
      f: () => OU
    });
    var nU = eU(5860);
    const FU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function OU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const nU = {};
      for (const FU in eU) nU[FU] = `\0${FU}\0`;
      return UU(jU, nU).replace(/\0(\w+)\0/g, ((UU, jU) => eU[jU]))
    }

    function pU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function KU(UU) {
      const jU = new Map(UU.map((UU => [TU(UU).join("."), UU])));
      if (0 === jU.size) return [];
      const eU = qU([...jU.values()]);
      return 0 === eU[0].length ? [] : eU
    }

    function TU(UU) {
      return FU.map((jU => jU(UU)))
    }
    const wU = FU.map((UU => new Set(nU.g.map(UU)).size));

    function qU(UU) {
      const jU = FU.map((jU => new Set(UU.map(jU)))),
        eU = jU.reduce(((UU, jU) => UU * jU.size), 1),
        nU = jU.every(((UU, jU) => 1 === UU.size || UU.size === wU[jU]));
      if (eU === UU.length && nU) return [FU.filter(((UU, eU) => 1 === jU[eU].size)).map((jU => jU(UU[0])))];
      let OU = null;
      for (let pU = 0; pU < FU.length; pU++) {
        if (1 === jU[pU].size) continue;
        const eU = uU(UU, FU[pU]).flatMap(qU);
        (null === OU || eU.length < OU.length) && (OU = eU)
      }
      return OU
    }

    function uU(UU, jU) {
      const eU = new Map;
      for (const FU of UU) {
        var nU;
        const UU = jU(FU);
        eU.set(UU, [...null !== (nU = eU.get(UU)) && void 0 !== nU ? nU : [], FU])
      }
      return [...eU.values()]
    }
  },
  39260: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU
    });
    var nU = eU(5479),
      FU = eU(1527),
      OU = eU(5520),
      pU = eU(1979),
      KU = eU(1435);

    function TU(UU) {
      let {
        text: jU,
        shareLabel: eU
      } = UU;
      const {
        t: TU
      } = (0, FU.P)(), [wU, qU] = (0, OU.h)(), uU = void 0 !== eU && (0, OU.c)();
      return (0, KU.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, KU.jsx)("div", {
          className: "CopyTextRowText",
          children: jU
        }), (0, KU.jsx)(pU.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            uU ? (0, OU.d)(jU, {
              useShareSheet: !0,
              onOutcome: UU => {
                "copied" === UU && qU()
              }
            }) : ((0, nU.i)(jU).catch((UU => {
              console.error("Failed to copy text:", UU)
            })), qU())
          },
          disabled: wU,
          children: wU ? TU("general:copied") : uU ? eU : TU("general:copy")
        })]
      })
    }
  },
  39181: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1899),
      pU = eU(2941),
      KU = eU(1979),
      TU = eU(39166),
      wU = eU(1435);

    function qU(UU) {
      let {
        items: jU,
        link: eU,
        onClick: nU,
        selectedItemId: qU,
        padStartsOnTab: uU = !0,
        ariaLabel: AU,
        tall: lU = !1
      } = UU;
      return (0, wU.jsxs)("div", {
        className: FU()("MenuSideBarBody", {
          MenuSideBarBodyTall: lU
        }),
        "data-pad-tabs": "2",
        children: [(0, wU.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": AU,
          children: jU.map((UU => (0, wU.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": UU.id,
            "data-pad-selected": qU === UU.id ? "true" : void 0,
            "data-pad-default-focus": uU && qU === UU.id || void 0,
            "aria-pressed": qU === UU.id,
            className: FU()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: qU === UU.id
            }),
            onMouseDown: KU.fb,
            onClick: () => {
              nU(UU.id)
            },
            children: [void 0 !== UU.icon && (0, wU.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, wU.jsx)(TU.d, {
                icon: UU.icon
              })
            }), (0, wU.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: UU.title
            }), UU.redDot && (0, wU.jsx)(pU.b, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, UU.id)))
        }), eU && (0, wU.jsxs)("div", {
          ...(0, KU.jb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: eU.onClick,
          children: [(0, wU.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, wU.jsx)(OU.c, {
              name: eU.faIcon
            })
          }), (0, wU.jsx)("div", {
            children: eU.title
          }), (0, wU.jsx)(OU.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39461: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU
    });
    var nU = eU(789),
      FU = eU(2742),
      OU = eU(4340),
      pU = eU(4288);

    function KU() {
      const {
        requestedGameNameWithVariation: UU,
        gameNameWithVariation: jU,
        lobbyName: eU
      } = (0, FU.j)("connectedGame"), KU = (0, pU.d)(UU, eU, !1), TU = (0, OU.h)("customVariationTitle") || (0, nU.s)(jU || UU || "");
      return null !== KU && TU ? `${KU} ${TU}` : KU
    }
  },
  10352: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU
    });
    var nU = eU(70),
      FU = eU(32);

    function OU(UU, jU) {
      var eU;
      const [OU, pU] = (0, nU.useState)(null !== (eU = FU.g.getItem(UU)) && void 0 !== eU ? eU : jU);
      return [OU, jU => {
        FU.g.setItem(UU, jU), pU(jU)
      }]
    }
  },
  39168: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    var nU = eU(70);

    function FU(UU) {
      let {
        attached: jU = !0,
        onWheel: eU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FU = (0, nU.useRef)(eU);
      FU.current = eU, (0, nU.useEffect)((() => {
        if (!jU) return;
        const eU = UU.current;

        function nU(UU) {
          var jU;
          null === (jU = FU.current) || void 0 === jU || jU.call(FU), Math.abs(UU.deltaY) <= Math.abs(UU.deltaX) || eU.scrollWidth <= eU.clientWidth || (UU.preventDefault(), eU.scrollLeft += UU.deltaY)
        }
        return eU.addEventListener("wheel", nU, {
          passive: !1
        }), () => {
          eU.removeEventListener("wheel", nU)
        }
      }), [UU, jU])
    }
  },
  39429: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => qU,
      f: () => uU
    });
    var nU = eU(12952),
      FU = eU(22),
      OU = eU(1970),
      pU = eU(39405),
      KU = eU(39415);
    const TU = "bedwarsShopKey";
    let wU = null;

    function qU(UU, jU) {
      const eU = (0, KU.I)(UU, (UU => (0, pU.e)(jU, UU, (0, nU.b)(UU, null))));
      JSON.stringify(eU) !== JSON.stringify(wU) && (wU = eU, FU.m.Au(TU, eU, !0))
    }

    function uU() {
      return (0, OU.i)(TU, wU)
    }
  },
  39415: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => XU,
      E: () => zU,
      I: () => BU,
      K: () => SU,
      N: () => LU,
      P: () => DU,
      Q: () => tU,
      b: () => aU,
      d: () => TU,
      g: () => AU,
      j: () => cU,
      l: () => lU,
      m: () => RU,
      q: () => uU,
      u: () => wU,
      y: () => qU
    });
    var nU = eU(39423),
      FU = eU(39405),
      OU = eU(1466);
    const pU = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      KU = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function TU(UU, jU) {
      return (0, OU.s)(UU, jU) ? "upright" : (0, OU.j)(UU, jU) ? "phone" : "wide"
    }

    function wU(UU) {
      return null === UU || "recycle" === UU
    }

    function qU(UU) {
      return "done" === UU || "lost" === UU
    }

    function uU(UU) {
      return Object.keys(UU).some((jU => !!UU[jU].bedwars))
    }

    function AU(UU) {
      const jU = [],
        eU = [];
      for (const nU of (0, FU.m)(UU)) {
        const FU = UU[nU].bedwars;
        FU ? jU.push({
          categoryKey: nU,
          tab: FU.tab
        }) : eU.push({
          categoryKey: nU,
          tab: null
        })
      }
      return [...jU, ...eU]
    }

    function lU(UU) {
      return AU(UU).map((UU => {
        let {
          categoryKey: jU
        } = UU;
        return jU
      }))
    }

    function JU(UU, jU) {
      var eU, nU;
      return null !== (eU = null === (nU = AU(UU).find((UU => {
        let {
          tab: eU
        } = UU;
        return jU(eU)
      }))) || void 0 === nU ? void 0 : nU.categoryKey) && void 0 !== eU ? eU : null
    }

    function WU(UU) {
      for (const eU in UU) {
        var jU;
        const nU = null === (jU = UU[eU].bedwars) || void 0 === jU ? void 0 : jU.grid;
        if (nU) return nU
      }
      return null
    }

    function aU(UU, jU) {
      const eU = WU(UU);
      return eU ? "upright" === jU ? {
        ...KU,
        columns: eU.uprightColumns,
        fullTiles: !0
      } : "phone" === jU ? {
        columns: eU.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...pU,
        columns: eU.columns
      } : "upright" === jU ? KU : pU
    }

    function zU(UU, jU) {
      return WU(UU) ? jU.maxRows : Math.min(jU.maxRows, function(UU, jU) {
        let {
          columns: eU
        } = jU, nU = 1;
        for (const {
            categoryKey: FU,
            tab: OU
          }
          of AU(UU)) wU(OU) || (nU = Math.max(nU, HU(UU[FU].items, eU)));
        return nU
      }(UU, jU))
    }

    function fU(UU, jU, eU) {
      const nU = new Map;
      for (const {
          categoryKey: FU,
          tab: OU
        }
        of AU(UU)) {
        if (wU(OU)) continue;
        const pU = UU[FU].items,
          KU = Math.max(1, HU(pU, jU.columns, DU(UU, FU, eU))),
          TU = RU(pU) ? KU : 0;
        nU.set(`${KU}:${TU}`, {
          rows: KU,
          chipRows: TU
        })
      }
      return [...nU.values()]
    }

    function tU(UU, jU, eU) {
      return `max(${[{rows:zU(UU,jU),chipRows:0},...fU(UU,jU,eU)].map((UU=>{let{rows:jU,chipRows:eU}=UU;return`
      $ {
        jU
      }*
      var (--bwTileH) + $ {
        eU
      }*
      var (--bwChipH) + $ {
        jU - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function HU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const nU = null !== eU && void 0 !== eU ? eU : Math.ceil(SU(UU).length / jU);
      return cU(UU).length > 0 ? nU + 1 : nU
    }

    function DU(UU, jU, eU) {
      var nU;
      const FU = WU(UU);
      return "upright" === eU && FU && null !== (nU = UU[jU].bedwars) && void 0 !== nU && nU.transposeUpright ? FU.columns : null
    }

    function RU(UU) {
      return Object.values(UU).some((UU => {
        var jU;
        return void 0 !== (null === (jU = UU.bedwars) || void 0 === jU ? void 0 : jU.chipIn)
      }))
    }

    function LU(UU, jU) {
      const eU = UU.bedwars;
      return null !== eU && void 0 !== eU && eU.lost ? "lost" : !1 === UU.canBuy || null !== eU && void 0 !== eU && eU.tiers && eU.tiers.owned >= eU.tiers.total ? "done" : jU ? "buy" : "short"
    }

    function SU(UU) {
      return (0, FU.m)(UU).filter((jU => {
        var eU;
        return !(null !== (eU = UU[jU].bedwars) && void 0 !== eU && eU.board)
      }))
    }

    function cU(UU) {
      const jU = [];
      for (const FU of nU.g)
        for (const nU in UU) {
          var eU;
          (null === (eU = UU[nU].bedwars) || void 0 === eU ? void 0 : eU.board) === FU && jU.push({
            stat: FU,
            itemKey: nU
          })
        }
      return jU
    }
    const NU = ["quickBuy", "luckyBlocks"];

    function XU(UU) {
      return null !== UU && NU.includes(UU)
    }

    function oU(UU) {
      var jU;
      return null !== (jU = JU(UU, XU)) && void 0 !== jU ? jU : JU(UU, (UU => "upgrades" === UU))
    }

    function EU(UU, jU) {
      const eU = JU(UU, XU);
      return null !== eU && Object.values(UU[eU].items).some(jU)
    }

    function BU(UU, jU) {
      return uU(UU) ? {
        opens: oU(UU),
        goldDot: EU(UU, jU)
      } : null
    }
  },
  39153: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => KU,
      f: () => OU,
      i: () => TU
    });
    var nU = eU(70),
      FU = eU(91);
    const OU = (0, nU.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      pU = (0, nU.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function KU(UU) {
      let {
        children: jU
      } = UU;
      const eU = (0, nU.useContext)(OU).page;
      return null === eU ? null : (0, FU.createPortal)(jU, eU)
    }

    function TU(UU) {
      const jU = (0, nU.useContext)(pU);
      (0, nU.useLayoutEffect)((() => {
        if (UU) return jU((UU => UU + 1)), () => {
          jU((UU => UU - 1))
        }
      }), [UU, jU])
    }
  },
  39166: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU
    });
    var nU = eU(1899),
      FU = eU(1435);

    function OU(UU) {
      let {
        icon: jU
      } = UU;
      return "string" === typeof jU ? (0, FU.jsx)(nU.c, {
        name: jU
      }) : (0, FU.jsx)(jU, {})
    }
  },
  39274: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU,
      f: () => nU
    });
    const nU = "image/jpeg",
      FU = "jpg"
  },
  39276: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      i: () => wU,
      m: () => qU
    });
    var nU = eU(2367),
      FU = eU(6323),
      OU = eU(113),
      pU = eU(2440),
      KU = eU(39274);

    function TU() {
      return !(0, OU.isMobileApp)() || nU.appBridge.supports("photos")
    }
    async function wU(UU) {
      var jU, eU;
      if ((0, OU.isMobileApp)()) {
        const {
          saved: jU
        } = await nU.appBridge.request("photos.save", {
          data: await (0, FU.e)(UU),
          mimeType: KU.f
        });
        return jU ? "saved" : "denied"
      }
      return (0, OU.isIOS)() && null !== (jU = (eU = navigator).canShare) && void 0 !== jU && jU.call(eU, {
        files: [UU]
      }) ? qU(UU) : ((0, pU.e)(UU, UU.name), "saved")
    }
    async function qU(UU) {
      try {
        return await navigator.share({
          files: [UU]
        }), "shared"
      } catch (jU) {
        if (jU instanceof DOMException && "AbortError" === jU.name) return "ZU";
        if (jU instanceof DOMException && "NotAllowedError" === jU.name) return "needsTap";
        throw jU
      }
    }
  },
  39270: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => JU,
      e: () => WU,
      g: () => aU,
      k: () => zU
    });
    var nU = eU(15),
      FU = eU(39188),
      OU = eU(2228),
      pU = eU(13024);
    const KU = 64,
      TU = 8;
    async function wU(UU) {
      try {
        const jU = await createImageBitmap(UU, {
          resizeWidth: KU,
          resizeHeight: KU,
          resizeQuality: "high"
        });
        try {
          const UU = document.createElement("canvas");
          UU.width = KU, UU.height = KU;
          const eU = UU.getContext("2d", {
            willReadFrequently: !0
          });
          return eU.drawImage(jU, 0, 0, KU, KU),
            function(UU) {
              for (let jU = 0; jU < UU.length; jU += 4)
                if (UU[jU] > TU || UU[jU + 1] > TU || UU[jU + 2] > TU) return !1;
              return !0
            }(eU.getImageData(0, 0, KU, KU).data)
        } finally {
          jU.close()
        }
      } catch (jU) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", jU), !1
      }
    }
    var qU = eU(39274);
    const uU = 8294400,
      AU = .92,
      lU = 3;
    class JU extends Error {
      constructor(UU) {
        super(`The photo came out blank ${UU} times`), this.name = "BlankPhotoError"
      }
    }

    function WU() {
      (0, OU.h)(), nU.e.set({
        screenshotMode: !0
      })
    }

    function aU() {
      nU.e.set({
        screenshotMode: !1
      })
    }
    async function zU() {
      const UU = performance.now(),
        jU = await async function(UU, jU) {
          let eU = 0;
          for (; eU < lU;) {
            let FU;
            try {
              FU = await UU()
            } catch (nU) {
              if (0 === eU) throw nU;
              return {
                outcome: "failed",
                error: nU,
                blanks: eU
              }
            }
            if (!await jU(FU)) return {
              outcome: "saved",
              blob: FU,
              blanks: eU
            };
            eU++
          }
          return {
            outcome: "refused",
            blanks: eU
          }
        }((async () => {
          const {
            width: UU,
            height: jU,
            scale: eU
          } = function(UU, jU, eU) {
            const nU = Math.max(1, UU),
              FU = Math.max(1, jU),
              OU = Math.min(Math.max(1, eU), Math.sqrt(uU / (nU * FU)));
            return {
              width: Math.round(nU * OU),
              height: Math.round(FU * OU),
              scale: OU
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await FU.devTools.capturePhoto(UU, jU, {
            scale: eU,
            type: qU.f,
            quality: AU
          })).blob
        }), wU);
      if (jU.blanks > 0) {
        const nU = (0, pU.b)();
        eU.e(360).then((() => eU(45048))).then((eU => {
          let {
            reportBlankPhoto: FU
          } = eU;
          FU(jU.blanks, jU.outcome, UU, nU)
        })).catch((UU => {
          console.warn("Screenshot mode: couldn't report a blank photo", UU)
        }))
      }
      switch (jU.outcome) {
        case "saved":
          return new File([jU.blob], function(UU) {
            const jU = UU => String(UU).padStart(2, "0"),
              eU = `${UU.getFullYear()}${jU(UU.getMonth()+1)}${jU(UU.getDate())}`,
              nU = `${jU(UU.getHours())}${jU(UU.getMinutes())}${jU(UU.getSeconds())}`;
            return `bloxd-${eU}-${nU}.${qU.e}`
          }(new Date), {
            type: qU.f
          });
        case "refused":
          throw new JU(jU.blanks);
        case "failed":
          throw jU.error
      }
    }
  },
  39405: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      e: () => OU,
      h: () => FU,
      j: () => TU,
      m: () => pU
    });
    var nU = eU(783);

    function FU(UU, jU) {
      return !(0, nU.I)(jU) && !(0, nU.I)(UU) && jU in UU
    }

    function OU(UU, jU, eU) {
      var FU, OU;
      return (isNaN(eU) || (0, nU.I)(jU.currency) || !(0, nU.I)(UU) && jU.currency in UU && eU <= UU[jU.currency].amount) && (null === (FU = jU.canBuy) || void 0 === FU || FU) && !(null !== (OU = jU.hidden) && void 0 !== OU && OU)
    }

    function pU(UU) {
      return UU ? Object.keys(UU).sort(((jU, eU) => {
        var nU, FU, OU, pU;
        const KU = (null !== (nU = null === (FU = UU[eU]) || void 0 === FU ? void 0 : FU.sortPriority) && void 0 !== nU ? nU : 0) - (null !== (OU = null === (pU = UU[jU]) || void 0 === pU ? void 0 : pU.sortPriority) && void 0 !== OU ? OU : 0);
        return 0 !== KU ? KU : jU.localeCompare(eU)
      })) : []
    }
    const KU = 3e3,
      TU = "openShopOnCategory"
  },
  39262: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      f: () => KU
    });
    var nU = eU(70),
      FU = eU(15),
      OU = eU(1812),
      pU = eU(1850);

    function KU() {
      const [UU, jU] = (0, nU.useState)(OU.B);
      return (0, nU.useEffect)((() => {
        const UU = () => {
          jU((0, OU.B)())
        };
        return UU(), (0, pU.h)(UU)
      }), []), UU
    }

    function TU() {
      const {
        clientEscMenuOptions: UU
      } = (0, FU.p)(["clientEscMenuOptions"]);
      return null === KU() && UU.showChat
    }
  },
  39576: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      d: () => KU
    });
    var nU = eU(70),
      FU = eU(7796),
      OU = eU(113),
      pU = eU(2742);

    function KU(UU, jU, eU, pU) {
      (0, nU.useEffect)((() => {
        var nU;
        const KU = (0, FU.c)();
        if (!jU || null === KU || (0, OU.isMobileApp)()) return;
        const TU = null === (nU = UU.current) || void 0 === nU ? void 0 : nU.querySelector(eU);
        return TU ? KU(TU, pU) : void 0
      }), [UU, jU, eU, pU])
    }

    function TU(UU) {
      const jU = (0, nU.useRef)(null);
      return KU(jU, UU, ".InvenBody", (0, pU.h)("inventory", (UU => null !== UU.chest)) ? "chest" : "inventory"), jU
    }
  },
  39361: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      f: () => pU,
      g: () => TU,
      j: () => wU,
      k: () => KU
    });
    var nU = eU(113),
      FU = eU(2440);
    const OU = ".bloxdreplay",
      pU = "application/octet-stream";

    function KU() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${OU}`
    }

    function TU() {
      return !(0, nU.isMobileApp)()
    }

    function wU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU();
      return (0, FU.e)(new Blob([UU], {
        type: pU
      }), jU), jU
    }
  },
  39615: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      g: () => OU
    });
    var nU = eU(13204);
    let FU = {
      open: async () => {
        throw new Error(nU.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function OU(UU) {
      FU = UU
    }

    function pU() {
      return FU
    }
  },
  13204: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      e: () => wU,
      f: () => qU,
      h: () => TU
    });
    var nU = eU(22);
    const FU = 1500,
      OU = 1e3,
      pU = {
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
      KU = new Set(Object.values(pU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function TU(UU) {
      return UU instanceof Error && KU.has(UU.message) ? UU.message : void 0
    }

    function wU(UU) {
      nU.m.Au("hideBottomMessage", UU.text)
    }

    function qU(UU) {
      var jU;
      const eU = null !== (jU = UU.timeoutMs) && void 0 !== jU ? jU : "Error" === UU.type ? FU : OU;
      nU.m.Au("showBottomMessage", {
        message: UU.text,
        timeoutLength: eU,
        type: UU.type
      })
    }
  },
  7796: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      g: () => FU
    });
    let nU = null;

    function FU(UU) {
      nU = UU
    }

    function OU() {
      return nU
    }
  },
  39196: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    const nU = new Set(["chunkBorders"])
  },
  39188: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      coreDevTools: () => FU,
      devTools: () => OU
    });
    var nU = eU(1679);
    const FU = {
      tools: eU(39196).c,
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
    const OU = new class {
      constructor() {
        this.host = FU
      }
      setHost(UU) {
        this.host = null !== UU && void 0 !== UU ? UU : FU
      }
      supports(UU) {
        return this.host.tools.has(UU)
      }
      downloadScene(UU, jU) {
        return this.host.downloadScene(UU, jU)
      }
      setAmbientLightIntensity(UU) {
        return this.host.setAmbientLightIntensity(UU)
      }
      capturePhoto(UU, jU, eU) {
        return this.host.capturePhoto(UU, jU, eU)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, nU.S)((() => {
      OU.setHost(FU)
    }))
  },
  39477: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      i: () => qU
    });
    var nU = eU(2098),
      FU = eU(4964),
      OU = eU(4985);

    function pU(UU) {
      var jU;
      return {
        ...FU.b.store,
        yaw: FU.b.store.yaw + (null !== (jU = nU.e[UU].previewYaw) && void 0 !== jU ? jU : 0)
      }
    }

    function KU(UU, jU) {
      UU instanceof Promise ? UU.then(jU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : jU(UU)
    }
    class TU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var jU;
        this.view = UU, null === (jU = this.opened) || void 0 === jU || jU.show(UU)
      }
      resize(UU, jU) {
        var eU;
        this.size = {
          width: UU,
          height: jU
        }, null === (eU = this.opened) || void 0 === eU || eU.resize(UU, jU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class wU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), KU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [jU, eU] of this.cosmetics) UU.setCosmetic(jU, eU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, jU;
        return null !== (UU = null === (jU = this.opened) || void 0 === jU ? void 0 : jU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, jU) {
        var eU;
        this.cosmetics.set(UU, jU), null === (eU = this.opened) || void 0 === eU || eU.setCosmetic(UU, jU)
      }
      setNametag(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setNametag(UU)
      }
      playEmote(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.playEmote(UU)
      }
      setArmour(UU) {
        var jU;
        this.armour = UU, null === (jU = this.opened) || void 0 === jU || jU.setArmour(UU)
      }
      setParked(UU) {
        var jU;
        this.parked = UU, null === (jU = this.opened) || void 0 === jU || jU.setParked(UU)
      }
      setStill(UU) {
        var jU;
        this.still = UU, null === (jU = this.opened) || void 0 === jU || jU.setStill(UU)
      }
      setOrbit(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var jU;
        await this.ready, await (null === (jU = this.opened) || void 0 === jU ? void 0 : jU.untilDrawn(UU))
      }
      drawWaitState() {
        var UU, jU, eU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (jU = (eU = this.opened).drawWaitState) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, jU, eU;
        return null !== (UU = null === (jU = this.opened) || void 0 === jU || null === (eU = jU.cantDraw) || void 0 === eU ? void 0 : eU.call(jU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        this.size = eU, null === (UU = this.opened) || void 0 === UU || UU.resize(...eU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const qU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new TU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new TU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new TU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, jU) {
        return new wU(this.current().openCharacter(UU, jU))
      }
    };
    (0, OU.e)((() => qU.client()))
  },
  39472: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU.e,
      d: () => pU,
      g: () => nU.i
    });
    var nU = eU(39477);
    class FU {
      constructor(UU) {
        this.load = UU, this.loaded = null, this.loading = null
      }
      run(UU) {
        return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
          throw this.loading = null, UU
        })), this.loading.then(UU))
      }
    }
    class OU {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new FU((() => Promise.all([eU.e(104), eU.e(139), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(364), eU.e(341), eU.e(340), eU.e(110), eU.e(262), eU.e(137), eU.e(328), eU.e(227), eU.e(178), eU.e(169), eU.e(363), eU.e(361), eU.e(109), eU.e(362), eU.e(127), eU.e(177)]).then((() => eU(45066))))), this.characterScene = new FU((() => Promise.all([eU.e(104), eU.e(139), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(219), eU.e(364), eU.e(341), eU.e(340), eU.e(110), eU.e(262), eU.e(296), eU.e(137), eU.e(328), eU.e(227), eU.e(132), eU.e(178), eU.e(169), eU.e(363), eU.e(361), eU.e(109), eU.e(362), eU.e(127), eU.e(226)]).then((() => eU(46021)))))
      }
      openMob(UU) {
        return this.mobScene.run((jU => jU.openMobPreview(UU)))
      }
      openPet(UU) {
        return this.mobScene.run((jU => jU.openPetPreview(UU)))
      }
      openMobLineup(UU) {
        return this.mobScene.run((jU => jU.openMobLineupPreview(UU)))
      }
      openCharacter(UU, jU) {
        return this.characterScene.run((eU => eU.openCharacterPreview(UU, jU)))
      }
    }

    function pU(UU) {
      return nU.i.openMobLineup(UU)
    }
    nU.i.setDefaultHost((() => new OU))
  },
  39397: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      d: () => OU
    });
    const nU = new Map;

    function FU(UU) {
      var jU;
      return null === UU ? null : null !== (jU = nU.get(UU)) && void 0 !== jU ? jU : null
    }

    function OU(UU, jU) {
      return nU.set(UU, jU), () => {
        nU.get(UU) === jU && nU.delete(UU)
      }
    }
  },
  8245: (UU, jU, eU) => {
    function nU(UU, jU) {
      return pU(UU, jU)
    }

    function FU(UU, jU) {
      return pU(OU(UU), OU(jU))
    }

    function OU(UU) {
      var jU, eU, nU, FU, OU;
      return {
        textureOverrides: null !== (jU = UU.textureOverrides) && void 0 !== jU ? jU : {},
        modelOverrides: null !== (eU = UU.modelOverrides) && void 0 !== eU ? eU : {},
        skyBoxes: null !== (nU = UU.skyBoxes) && void 0 !== nU ? nU : {},
        customCss: null !== (FU = UU.customCss) && void 0 !== FU ? FU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (OU = UU.animations) && void 0 !== OU ? OU : {}
      }
    }

    function pU(UU, jU) {
      if (UU === jU) return !0;
      if ("object" !== typeof UU || "object" !== typeof jU || null === UU || null === jU || Array.isArray(UU) !== Array.isArray(jU)) return !1;
      const eU = UU,
        nU = jU,
        FU = Object.keys(eU);
      return FU.length === Object.keys(nU).length && FU.every((UU => Object.prototype.hasOwnProperty.call(nU, UU) && pU(eU[UU], nU[UU])))
    }
    eU.d(jU, {
      e: () => FU,
      f: () => nU
    })
  },
  8236: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => KU
    });
    var nU = eU(3115),
      FU = eU(8245);
    let OU = null;

    function pU(UU) {
      OU = {
        pack: UU.metaData.id === nU.e ? null : UU
      }
    }

    function KU(UU) {
      return !(null === OU || !(0, FU.f)(OU.pack, UU)) && (OU = null, !0)
    }
  },
  39383: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => uU,
      i: () => pU,
      l: () => wU,
      m: () => TU
    });
    var nU = eU(474);
    const FU = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      OU = {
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

    function pU(UU) {
      var jU;
      return null !== (jU = OU[UU]) && void 0 !== jU ? jU : {
        translationKey: ""
      }
    }
    const KU = {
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

    function TU(UU) {
      return FU.includes(UU)
    }

    function wU(UU) {
      var jU;
      return !0 === (null === UU || void 0 === UU || null === (jU = UU.customAttributes) || void 0 === jU ? void 0 : jU.cannotEnchant)
    }

    function qU(UU) {
      const jU = Math.sin(UU / 80),
        eU = UU => {
          if (UU <= 0) return 0;
          if (UU > 1) return 1;
          let jU = 0;
          const eU = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let nU = 0; nU < eU.length; nU++) {
            jU += (nU % 2 === 0 ? 1 : -1) * eU[nU] * Math.pow(UU, 2 + nU) / (2 + nU)
          }
          return 72 * jU
        },
        nU = .3 - .78 * jU,
        FU = .5 - .78 * jU,
        OU = .6 - .7 * jU,
        pU = .8 - .6 * jU;
      let KU = eU(nU),
        TU = eU(FU) - KU,
        wU = eU(OU) - TU - KU,
        qU = eU(pU) - wU - TU - KU;
      nU < .041 && (TU /= 1 - KU, wU /= 1 - KU, qU /= 1 - KU, KU = 0), FU < .041 && (KU /= 1 - TU, wU /= 1 - TU, qU /= 1 - TU, TU = 0), OU < .041 && (KU /= 1 - wU, TU /= 1 - wU, qU /= 1 - wU, wU = 0), pU < .041 && (KU /= 1 - qU, TU /= 1 - qU, wU /= 1 - qU, qU = 0);
      return {
        commonProb: KU,
        uncommonProb: TU,
        rareProb: wU,
        epicProb: qU,
        legendaryProb: 1 - (qU + wU + TU + KU)
      }
    }

    function uU(UU, jU) {
      const {
        min: eU,
        max: FU
      } = KU[UU][jU], OU = nU.e.sampleUniformIntDistribution(eU, FU, "includeMax");
      return {
        ...qU(OU),
        level: OU
      }
    }
  },
  39423: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU,
      g: () => FU
    });
    const nU = "bedwarsQuickBuy",
      FU = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);