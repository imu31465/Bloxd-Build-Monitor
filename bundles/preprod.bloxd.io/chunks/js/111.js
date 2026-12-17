export const id = 111;
export const ids = [111, 289, 290];
export const modules = {
  38948: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      e: () => IO,
      i: () => uO,
      j: () => HO
    });
    var TO = MO(390),
      SO = MO(38950);

    function HO(OO) {
      return Object.entries(OO).sort(((OO, DO) => DO[1] - OO[1]))
    }

    function IO(OO, DO) {
      var MO, TO;
      return null !== (MO = null === DO || void 0 === DO || null === (TO = DO[OO]) || void 0 === TO ? void 0 : TO.icon) && void 0 !== MO ? MO : `${OO} Enchantment`
    }

    function uO(OO, DO) {
      var MO;
      return `${OO}\xa0${null!==(MO=(0,TO.R)(DO))&&void 0!==MO?MO:DO}`
    }

    function kO(OO, DO, MO) {
      const kO = HO(DO),
        aO = (0, TO.zb)(OO);
      aO.push(OO ? "\n\n" : "\n");
      for (const [TO, SO] of kO) aO.push({
        icon: IO(TO, MO),
        style: {
          fontSize: "1.5rem"
        }
      }), aO.push({
        str: `${uO(TO,SO)}\n`
      });
      aO.push({
        str: "\n"
      });
      for (const [TO, HO] of kO) {
        var QO, LO;
        const OO = IO(TO, MO),
          DO = null !== (QO = null === MO || void 0 === MO || null === (LO = MO[TO]) || void 0 === LO ? void 0 : LO.description) && void 0 !== QO ? QO : (0, SO.i)(TO);
        aO.push({
          icon: OO,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), aO.push({
          str: DO,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), aO.push({
          str: "\n"
        })
      }
      return aO
    }
  },
  39030: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => EO,
      e: () => QO,
      h: () => LO,
      i: () => aO,
      m: () => xO,
      o: () => zO,
      r: () => gO,
      u: () => PO,
      w: () => XO
    });
    var TO = MO(664),
      SO = MO(706),
      HO = MO(3269),
      IO = MO(39032),
      uO = MO(6402);
    const kO = 420,
      aO = 200,
      QO = .146,
      LO = 16;

    function gO(OO, DO) {
      const MO = (OO - 2 * LO) / uO.b,
        TO = Math.floor(Math.min(DO, kO, MO));
      return TO >= aO ? TO : 0
    }

    function zO(OO, DO) {
      const MO = OO.slice(-TO.e.length),
        SO = new Uint32Array(TO.e.length);
      for (let IO = 0; IO < TO.e.length; IO++) {
        var HO;
        const OO = null !== (HO = MO[IO]) && void 0 !== HO ? HO : null,
          TO = null === OO ? void 0 : DO(OO.name);
        void 0 !== TO && (SO[IO] = TO | pO(OO) << 16)
      }
      return SO
    }
    const EO = 15;

    function PO(OO, DO, MO) {
      return MO || !OO && !DO ? "still" : OO && DO ? "glint_animated" : OO ? "glint" : "animated"
    }

    function xO(OO) {
      return OO.some((OO => OO >>> 16 > 0))
    }

    function XO(OO) {
      return SO.s.some((DO => {
        var MO, TO;
        const SO = OO[DO],
          uO = void 0 === SO || null === (MO = (0, HO.e)(DO, SO)) || void 0 === MO ? void 0 : MO.attachments;
        return null !== (TO = null === uO || void 0 === uO ? void 0 : uO.some((OO => {
          var DO;
          return void 0 !== OO.animation || void 0 !== (0, IO.e)(null !== (DO = OO.texture) && void 0 !== DO ? DO : OO.modelGlb)
        }))) && void 0 !== TO && TO
      }))
    }

    function pO(OO) {
      var DO, MO;
      const TO = null === OO || void 0 === OO || null === (DO = OO.attributes) || void 0 === DO || null === (MO = DO.customAttributes) || void 0 === MO ? void 0 : MO.enchantmentTier,
        SO = "string" === typeof TO ? /^Tier ([1-5])$/.exec(TO) : null;
      return null === SO ? 0 : Number(SO[1])
    }
  },
  38958: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => gO,
      c: () => ZO,
      g: () => wO,
      j: () => QO,
      l: () => CO,
      p: () => zO,
      r: () => PO,
      u: () => pO,
      x: () => LO,
      z: () => EO
    });
    var TO = MO(664),
      SO = MO(383),
      HO = MO(675),
      IO = MO(390),
      uO = MO(3901),
      kO = MO(38963),
      aO = MO(38948);

    function QO(OO, DO) {
      var MO;
      let {
        player: TO,
        chestOrCreative: SO
      } = OO;
      var HO;
      return DO < TO.length ? null !== (HO = TO[DO]) && void 0 !== HO ? HO : null : null !== (MO = SO[DO - TO.length]) && void 0 !== MO ? MO : null
    }

    function LO(OO, DO) {
      var MO, SO;
      const HO = OO.player.length;
      if (DO >= HO || !OO.chest) return [0, HO - TO.e.length];
      const [IO, uO] = null !== (MO = null === (SO = (0, kO.c)(OO.chest.type)) || void 0 === SO ? void 0 : SO.quickMoveRange) && void 0 !== MO ? MO : [0, OO.chest.numSlots];
      return [HO + IO, HO + uO]
    }

    function gO(OO) {
      var DO;
      return null !== (DO = OO.amount) && void 0 !== DO ? DO : 0
    }

    function zO(OO) {
      return 0 === OO.button || void 0 === OO.button
    }

    function EO(OO) {
      return !!OO.shiftKey
    }

    function PO(OO) {
      return "touches" in OO || "touch" === OO.pointerType || "pen" === OO.pointerType
    }
    const xO = new Set,
      XO = 50;

    function pO(OO, DO) {
      var MO;
      const TO = null === (MO = OO[DO]) || void 0 === MO ? void 0 : MO.displayName;
      return (0, HO.B)(TO) ? "string" !== typeof DO ? "" : (!xO.has(DO) && xO.size < XO && (xO.add(DO), console.warn(`No item called "${DO}", so its hover shows the name as given`)), DO) : TO
    }

    function wO(OO, DO, MO) {
      var TO, kO, QO, LO, gO, zO, EO, PO, xO, XO, wO, CO, ZO, KO;
      const UO = OO.attributes,
        sO = null !== (TO = null === (kO = DO[OO.name]) || void 0 === kO ? void 0 : kO.rootName) && void 0 !== TO ? TO : OO.name,
        AO = null !== (QO = null !== (LO = UO.customDisplayName) && void 0 !== LO ? LO : null === (gO = DO[OO.name]) || void 0 === gO ? void 0 : gO.displayName) && void 0 !== QO ? QO : pO(DO, sO);
      let RO = AO;
      const jO = null === (zO = UO.customAttributes) || void 0 === zO ? void 0 : zO.enchantmentTier;
      jO && (RO = (0, IO.zb)(AO, {
        colour: IO.sb[jO]
      }));
      const eO = null !== (EO = null !== (PO = null !== (xO = function(OO, DO) {
        var MO;
        if (void 0 === OO || null !== (MO = DO.customAttributes) && void 0 !== MO && MO.author) return OO;
        const TO = (0, SO.zc)(OO);
        return TO.every((OO => "string" === typeof OO)) ? OO : TO.map((OO => "string" === typeof OO ? OO : {
          icon: OO.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(UO.customDescription, UO)) && void 0 !== xO ? xO : null === (XO = DO[OO.name]) || void 0 === XO ? void 0 : XO.description) && void 0 !== PO ? PO : null === (wO = DO[sO]) || void 0 === wO ? void 0 : wO.description) && void 0 !== EO ? EO : "";
      let yO = eO;
      if (null !== (CO = UO.customAttributes) && void 0 !== CO && CO.enchantments) yO = (0, aO.d)(eO, UO.customAttributes.enchantments, UO.customAttributes.enchantmentData);
      else if (MO[sO]) yO = (0, IO.zb)(eO), yO.push({
        str: "\n"
      }), yO.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (ZO = UO.customAttributes) && void 0 !== ZO && ZO.mobSettings) {
        var iO, YO;
        const OO = UO.customAttributes.mobSettings;
        var WO, fO;
        if (yO = [], (0, HO.B)(UO.customAttributes.health) || (yO.push({
            str: "\n"
          }), yO.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), yO.push({
            str: " "
          }), yO.push({
            str: UO.customAttributes.health.toString()
          }), (0, HO.B)(OO.maxHealth) || (yO.push({
            str: "/"
          }), yO.push({
            str: OO.maxHealth.toString()
          }))), !(0, HO.B)(OO.attackDamage) && OO.attackDamage > 0 && (yO.push({
            str: "\n"
          }), yO.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), yO.push({
            str: " "
          }), yO.push({
            str: OO.attackDamage.toString()
          })), !(0, HO.B)(OO.secondaryAttackDamage) && OO.secondaryAttackDamage > 0 && (yO.push({
            str: "\n"
          }), yO.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), yO.push({
            str: " "
          }), yO.push({
            str: OO.secondaryAttackDamage.toString()
          })), (0, HO.B)(OO.baseRunningSpeed) || (yO.push({
            str: "\n"
          }), yO.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), yO.push({
            str: " "
          }), yO.push({
            str: OO.baseRunningSpeed.toFixed(2)
          })), "Saddled" === OO.metaInfo) yO.push({
          str: "\n"
        }), yO.push({
          str: {
            translationKey: "general:has"
          }
        }), yO.push({
          str: " "
        }), yO.push({
          icon: null !== (WO = null === (fO = OO.tameInfo) || void 0 === fO ? void 0 : fO.saddleItemName) && void 0 !== WO ? WO : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (yO.push({
            str: "\n"
          }), yO.push({
            str: "\n"
          }), OO.petInfo && null !== (iO = OO.tameInfo) && void 0 !== iO && iO.supportsFriendship) {
          const DO = uO.b.getIconsFromFriendshipPoints(OO.petInfo.friendshipPoints);
          for (const OO of DO) yO.push({
            icon: OO,
            style: {
              fontSize: "1.5em"
            }
          });
          yO.push({
            str: "\n"
          });
          const MO = uO.b.getMobHungerLevel(OO.petInfo.lastFedAt);
          for (const OO of uO.b.hungerLevelIcons[MO]) yO.push({
            icon: OO,
            style: {
              fontSize: "1.5em"
            }
          });
          yO.push({
            str: " "
          }), yO.push({
            str: uO.b.hungerLevelTranslations[MO],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (OO.tameInfo && null !== (YO = OO.tameInfo) && void 0 !== YO && YO.supportsFriendship) {
          var NO, lO;
          let DO = null !== (NO = OO.tameInfo.likedFoods) && void 0 !== NO ? NO : [];
          yO.push({
            str: "\n"
          }), yO.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uO.b.feedTextColours[uO.b.MobFoodType.Superliked]
            }
          }), yO.push({
            str: " "
          }), null !== (lO = OO.petInfo) && void 0 !== lO && lO.superlikedFoodKnown ? (yO.push({
            icon: OO.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), DO = DO.filter((DO => DO !== OO.petInfo.superlikedFood))) : yO.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), yO.push({
            str: "\n"
          }), yO.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uO.b.feedTextColours[uO.b.MobFoodType.Liked]
            }
          }), yO.push({
            str: " "
          });
          for (const OO of DO) yO.push({
            icon: OO,
            style: {
              fontSize: "1.5em"
            }
          });
          yO.push({
            str: "\n"
          }), yO.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uO.b.feedTextColours[uO.b.MobFoodType.Neutral]
            }
          }), yO.push({
            str: " "
          });
          for (const MO of null !== (dO = OO.tameInfo.neutralFoods) && void 0 !== dO ? dO : []) {
            var dO;
            yO.push({
              icon: MO,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          yO.push({
            str: "\n"
          }), yO.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uO.b.feedTextColours[uO.b.MobFoodType.Disliked]
            }
          }), yO.push({
            str: " "
          });
          for (const MO of null !== (qO = OO.tameInfo.dislikedFoods) && void 0 !== qO ? qO : []) {
            var qO;
            yO.push({
              icon: MO,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        yO.length > 0 ? (yO.shift(), yO.unshift(...(0, IO.zb)(eO))) : yO = (0, IO.zb)(eO)
      }
      return {
        name: RO,
        desc: yO,
        fontStyle: null !== (KO = UO.customAttributes) && void 0 !== KO && KO.author ? "italic" : "normal"
      }
    }

    function CO(OO, DO, MO, TO) {
      const SO = QO(OO, MO),
        HO = QO(OO, TO);
      if (!SO) return !1;
      const IO = DO[SO.name].armourReduction,
        uO = DO[HO.name].armourReduction;
      if (uO === IO) {
        var kO, aO, LO, gO;
        const OO = null !== (kO = null === (aO = SO.attributes.customAttributes) || void 0 === aO ? void 0 : aO.enchantmentTier) && void 0 !== kO ? kO : "Tier 0",
          DO = null !== (LO = null === (gO = HO.attributes.customAttributes) || void 0 === gO ? void 0 : gO.enchantmentTier) && void 0 !== LO ? LO : "Tier 0";
        return parseInt(OO.replace("Tier ", "")) >= parseInt(DO.replace("Tier ", ""))
      }
      return IO > uO
    }

    function ZO(OO) {
      let DO;
      if ("number" === typeof OO) {
        const MO = document.querySelector(`[data-inven-idx="${OO}"]`);
        if (!MO) return null;
        DO = MO.getBoundingClientRect()
      } else DO = OO.getBoundingClientRect();
      return {
        x: DO.left + DO.width / 2,
        y: DO.top + DO.height / 2
      }
    }
  },
  38822: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => zO,
      f: () => EO,
      i: () => PO
    });
    var TO = MO(1564),
      SO = MO(63),
      HO = MO(38828),
      IO = MO(1770),
      uO = MO(6974),
      kO = MO(4184),
      aO = MO(96),
      QO = MO(2654),
      LO = MO(1951),
      gO = MO(1386);

    function zO(OO) {
      let {
        show: DO,
        onClose: MO
      } = OO;
      const {
        requestedGameNameWithVariation: SO,
        lobbyName: HO,
        shownLobbyName: IO
      } = (0, QO.i)("connectedGame"), zO = (0, kO.d)(SO, HO, !1);
      return aO.featureFlags.canUseInviteLinks && (0, gO.jsx)(uO.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: DO,
        close: MO,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, gO.jsxs)(TO.b, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, gO.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, gO.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, gO.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === zO ? (0, gO.jsx)(LO.c, {}) : zO, (0, gO.jsx)("br", {}), "Lobby Name: ", IO, (0, gO.jsx)("br", {}), (0, gO.jsx)("br", {}), (0, gO.jsx)("br", {}), (0, gO.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, gO.jsx)(EO, {})]
        })
      })
    }

    function EO() {
      var OO;
      const DO = null !== (OO = PO(aO.featureFlags.canUseInviteLinks)) && void 0 !== OO ? OO : "Loading Link...";
      return aO.featureFlags.canUseInviteLinks && (0, gO.jsx)(HO.b, {
        text: DO
      })
    }

    function PO(OO) {
      const [DO, MO] = (0, SO.useState)(null);
      return (0, SO.useEffect)((() => {
        if (!OO) return;
        let DO = !0;
        return (0, IO.D)().then((OO => {
          DO && MO(OO)
        })).catch((OO => {
          console.error("Failed to get invite link:", OO)
        })), () => {
          DO = !1
        }
      }), [OO]), DO
    }
  },
  38733: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => XO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(80),
      uO = MO(38739),
      kO = MO(38719),
      aO = MO(10151),
      QO = MO(5173),
      LO = MO(4987),
      gO = MO(1407),
      zO = MO(38746),
      EO = MO(1109),
      PO = MO(5182),
      xO = MO(1386);

    function XO(OO) {
      let {
        tabs: DO,
        value: MO,
        onChange: TO,
        ariaLabel: XO,
        reselectable: pO,
        rowRef: wO,
        swipeable: CO = !1,
        dropdown: ZO = !1
      } = OO;
      const KO = (0, HO.useRef)(null),
        UO = null !== wO && void 0 !== wO ? wO : KO,
        {
          tabs: sO,
          body: AO,
          pageTabs: RO
        } = (0, HO.useContext)(kO.f);
      (0, aO.f)(AO, CO && null !== sO, (OO => {
        const SO = DO.findIndex((OO => OO.value === MO)),
          HO = DO[SO + OO];
        void 0 !== HO && TO(HO.value)
      }));
      const jO = (0, EO.r)(gO.y) || ZO || RO,
        eO = RO && DO.length < 2;
      if ((0, zO.d)(UO, {
          attached: null !== sO && !eO
        }), (0, HO.useLayoutEffect)((() => {
          const OO = UO.current,
            DO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".SegmentedToggleOptionSelected");
          OO && DO && (0, PO.b)(OO, DO, "x")
        }), [MO, sO, UO, jO]), null === sO || eO) return null;
      const yO = DO.map((OO => ({
        value: OO.value,
        label: (0, xO.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": OO.value,
          children: [(0, xO.jsx)(uO.b, {
            icon: OO.icon
          }), (0, xO.jsx)("span", {
            className: "MenuBarTabLabel",
            children: OO.label
          })]
        }),
        ariaLabel: OO.label
      })));
      return (0, IO.createPortal)((0, xO.jsxs)("div", {
        ref: UO,
        className: SO()({
          MenuBarTabsDropdown: jO,
          MenuBarTabs: !jO
        }),
        children: [jO && (0, xO.jsx)(QO.d, {
          options: yO,
          value: MO,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: OO => {
            TO(OO.value)
          }
        }), !jO && (0, xO.jsx)(LO.c, {
          options: yO,
          value: MO,
          padTabs: "2",
          ariaLabel: XO,
          reselectable: pO,
          onChange: TO
        })]
      }), sO)
    }
  },
  38727: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => xO,
      d: () => pO,
      h: () => XO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(38719),
      uO = MO(38733),
      kO = MO(38749),
      aO = MO(38755),
      QO = MO(1407),
      LO = MO(1109),
      gO = MO(5182),
      zO = MO(13),
      EO = MO(4464),
      PO = MO(1386);
    const xO = (0, HO.forwardRef)((function(OO, DO) {
      let {
        className: MO,
        bleed: TO = !1,
        clearFoot: HO = !1,
        ...IO
      } = OO;
      return (0, PO.jsx)("div", {
        ref: DO,
        className: SO()("FullScreenMenu", {
          FullScreenMenuBleed: TO,
          FullScreenMenuClearFoot: HO
        }, MO),
        ...IO
      })
    }));

    function XO() {
      const {
        gameState: OO
      } = (0, zO.n)(["gameState"]);
      return (0, LO.r)(QO.k) ? "upright" : !(0, zO.g)(OO) && (0, EO.k)() ? "sideways" : null
    }

    function pO(OO) {
      let {
        tabs: DO,
        value: MO,
        onChange: TO,
        ariaLabel: QO,
        reselectable: LO = !1,
        swipeable: zO = !1,
        tabsRef: EO,
        tallTabs: xO = !1,
        children: pO
      } = OO;
      const wO = null !== XO(),
        {
          pageTabs: CO
        } = (0, HO.useContext)(IO.f);
      (0, IO.g)(!wO && !CO);
      const ZO = (0, HO.useRef)(null),
        KO = (0, HO.useCallback)((OO => {
          ZO.current = OO, null === EO || void 0 === EO || EO(OO)
        }), [EO]);
      return (0, HO.useLayoutEffect)((() => {
        const OO = ZO.current,
          DO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".ActiveMenuSideBarBodyTab");
        OO && DO && (0, gO.b)(OO, DO, "y")
      }), [MO, wO]), (0, PO.jsxs)("div", {
        className: SO()("TabbedMenu", {
          TabbedMenuTabsInBar: wO,
          TabbedMenuUnderBar: CO && !wO
        }),
        children: [wO && (0, PO.jsx)(uO.b, {
          tabs: DO,
          value: MO,
          onChange: TO,
          ariaLabel: QO,
          reselectable: LO,
          swipeable: zO,
          dropdown: !0
        }), !wO && (0, PO.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!CO && (0, PO.jsx)(kO.e, {
            place: "tabs"
          }), (0, PO.jsx)("div", {
            ref: KO,
            className: "TabbedMenuTabs",
            children: (0, PO.jsx)(aO.b, {
              items: DO.map((OO => ({
                id: OO.value,
                title: OO.label,
                icon: OO.icon,
                redDot: !1
              }))),
              selectedItemId: MO,
              ariaLabel: QO,
              onClick: OO => {
                (OO !== MO || LO) && TO(OO)
              },
              tall: xO
            })
          })]
        }), (0, PO.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: pO
        })]
      })
    }
  },
  38749: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => PO,
      e: () => xO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(13),
      uO = MO(12731),
      kO = MO(1357),
      aO = MO(1381),
      QO = MO(1372),
      LO = MO(1489),
      gO = MO(1844),
      zO = MO(1940),
      EO = MO(1386);

    function PO(OO) {
      let {
        className: DO,
        labelClassName: MO,
        quiet: TO,
        titled: SO,
        analyticsClick: HO
      } = OO;
      const {
        t: IO
      } = (0, LO.E)(), kO = IO("settingsMenu:exitGame");
      return (0, EO.jsx)(zO.R, {
        quiet: TO,
        className: DO,
        analyticsClick: HO,
        title: SO ? kO : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, uO.b)()
        },
        children: (0, EO.jsxs)("span", {
          className: MO,
          children: [(0, EO.jsx)(gO.b, {
            name: "right-from-bracket"
          }), (0, EO.jsx)("span", {
            className: "LeaveLobbyText",
            children: kO
          })]
        })
      })
    }
    const xO = (0, TO.memo)((function(OO) {
      let {
        place: DO
      } = OO;
      const {
        gameState: MO
      } = (0, IO.n)(["gameState"]), TO = (0, QO.z)((0, aO.b)((0, kO.n)()));
      return "inGame" !== MO || "page" !== (null === TO || void 0 === TO ? void 0 : TO.kind) ? null : (0, EO.jsx)(PO, {
        quiet: !0,
        className: HO()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === DO,
          MenuPageLeaveOnTabs: "tabs" === DO
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === DO,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, QO.m)(TO)
        }
      })
    }))
  },
  38931: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(2654),
      uO = MO(1386);

    function kO(OO) {
      const DO = Math.floor(OO / 3600),
        MO = Math.floor(OO % 3600 / 60),
        TO = Math.floor(OO % 60),
        SO = `${MO.toString().padStart(2,"0")}:${TO.toString().padStart(2,"0")}`;
      return DO > 0 ? `${DO}:${SO}` : SO
    }
    const aO = (0, TO.memo)((function(OO) {
      let {
        className: DO
      } = OO;
      const {
        recording: MO,
        seconds: TO
      } = (0, IO.i)("replayRecorder");
      return MO ? (0, uO.jsxs)("div", {
        className: HO()("RecordingIndicator", DO),
        "data-camera-keeper": "",
        children: [(0, uO.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, uO.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, uO.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: kO(TO)
        })]
      }) : null
    }))
  },
  39132: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1386);
    const IO = 21,
      uO = 2 * Math.PI * IO;

    function kO(OO) {
      let {
        tier: DO,
        state: MO,
        progress: TO,
        size: kO = "large"
      } = OO;
      const aO = SO()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === kO,
        SeasonPassTierNodeLarge: "large" === kO,
        SeasonPassTierNodeReached: "reached" === MO,
        SeasonPassTierNodeEarning: "earning" === MO
      });
      if ("earning" !== MO || "large" === kO) return (0, HO.jsx)("span", {
        className: aO,
        children: (0, HO.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: DO
        })
      });
      const QO = Math.max(0, Math.min(1, TO));
      return (0, HO.jsxs)("span", {
        className: aO,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * QO),
        children: [(0, HO.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, HO.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, HO.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: IO
          }), (0, HO.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: IO,
            strokeDasharray: `${QO*uO} ${uO}`,
            transform: "rotate(-90 28 28)"
          }), (0, HO.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, HO.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: DO
        })]
      })
    }
  },
  7933: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => xO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(7900),
      uO = MO(1951),
      kO = MO(1489),
      aO = MO(6067),
      QO = MO(6211),
      LO = MO(1844),
      gO = MO(6073),
      zO = MO(7937),
      EO = MO(7944),
      PO = MO(1386);

    function xO(OO) {
      let {
        folderName: DO,
        onTexturePackUpdated: SO,
        disabled: xO = !1,
        maxFileSizeMb: XO,
        packOwner: pO
      } = OO;
      const {
        t: wO
      } = (0, kO.E)(), [CO, ZO] = (0, TO.useState)(!1), [KO, UO] = (0, TO.useState)(null), [sO, AO] = (0, TO.useState)(null), RO = (0, TO.useRef)(null);
      async function jO(OO) {
        ZO(!0);
        try {
          const DO = await (0, aO.t)(OO);
          if ("customGame" === pO && (0, QO.m)(DO)) return void UO(wO(QO.e));
          if (void 0 !== XO) {
            const OO = JSON.stringify(DO).length / 1048576;
            if (OO > XO) return void UO(wO("customTexturePack:packTooBig", {
              size: OO.toFixed(1),
              max: XO
            }))
          }
          UO(null), AO(null), SO(DO), RO.current = DO,
            function(OO, DO) {
              const TO = OO.modelOverrides;
              TO && MO.e(309).then((() => MO(39233))).then((MO => {
                let {
                  packDisplayName: SO,
                  refusedPackModels: HO,
                  packModelSummary: IO
                } = MO;
                const uO = SO(OO.metaData);
                DO(IO(uO, HO(uO, TO, !1)))
              })).catch((OO => {
                console.error("Checking the texture pack's models failed:", OO)
              }))
            }(DO, (OO => {
              RO.current === DO && AO(OO)
            }))
        } catch (DO) {
          if (DO instanceof gO.b) {
            const OO = "customTexturePack:invalidPack" !== DO.translationKey || (0, EO.d)() ? DO.translationKey : "customTexturePack:invalidPackZip";
            UO((0, zO.g)(wO, OO, DO.params))
          } else console.error("Couldn't read the texture pack", DO), UO(wO("customTexturePack:errorTitle"))
        } finally {
          ZO(!1)
        }
      }
      const {
        getRootProps: eO,
        getInputProps: yO,
        isDragActive: iO,
        open: YO
      } = (0, IO.c)({
        onDrop: jO,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: xO
      });
      return (0, PO.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, PO.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [wO("settingsMenu:customTextureWarning"), ".", (0, PO.jsx)("br", {}), wO("settingsMenu:viewDocumentation"), ":", " ", (0, PO.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), KO && (0, PO.jsxs)("div", {
          className: "CustomTextureError",
          children: [wO("general:error"), ": ", KO]
        }), sO && (0, PO.jsx)("div", {
          className: "CustomTextureError",
          children: sO
        }), (0, PO.jsxs)("div", {
          ...eO({
            className: HO()("CustomTextureFolderUpload", {
              ActiveDrag: iO,
              Disabled: xO
            })
          }),
          children: [(0, PO.jsx)("input", {
            ...yO({
              webkitdirectory: "true"
            })
          }), CO && (0, PO.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, PO.jsx)(uO.c, {})
          }), !CO && !iO && DO && (0, PO.jsxs)(PO.Fragment, {
            children: [(0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, PO.jsx)(LO.b, {
                name: "folder-image"
              })
            }), (0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: DO
            })]
          }), !CO && (iO || !DO) && (0, PO.jsxs)(PO.Fragment, {
            children: [(0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, PO.jsx)(LO.b, {
                name: "up-from-bracket"
              })
            }), (0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: wO((0, EO.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !CO && (0, PO.jsx)(EO.b, {
            disabled: xO,
            openFolderPicker: YO,
            onFiles: OO => {
              jO(OO)
            }
          })]
        })]
      })
    }
  },
  7944: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      d: () => aO
    });
    var TO = MO(63),
      SO = MO(1940),
      HO = MO(1489),
      IO = MO(96),
      uO = MO(6020),
      kO = MO(1386);

    function aO() {
      return !(0, IO.isMobile)()
    }

    function QO(OO) {
      let {
        disabled: DO,
        openFolderPicker: MO,
        onFiles: IO
      } = OO;
      const {
        t: QO
      } = (0, HO.E)(), LO = (0, TO.useRef)(null);
      return (0, kO.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kO.jsx)("input", {
          ref: LO,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(OO) {
            const DO = Array.from(OO.target.files);
            OO.target.value = "", IO(DO)
          }
        }), aO() && (0, kO.jsx)(SO.f, {
          disabled: DO,
          onClick: MO,
          children: QO("general:chooseFolder")
        }), (0, kO.jsx)(SO.f, {
          disabled: DO,
          onClick: () => {
            (0, uO.e)(LO.current)
          },
          children: QO("general:chooseZip")
        })]
      })
    }
  },
  7931: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => PO,
      h: () => xO
    });
    var TO = MO(6067),
      SO = MO(2988),
      HO = MO(63),
      IO = MO(1348),
      uO = MO.n(IO),
      kO = MO(1564),
      aO = MO(1951),
      QO = MO(6065),
      LO = MO(1804),
      gO = MO(7933),
      zO = MO(7950),
      EO = MO(1386);

    function PO() {
      var OO;
      const [, DO] = (0, HO.useReducer)((OO => OO + 1), 0);

      function MO(OO) {
        QO.b.setFromJson(OO, "player");
        const MO = QO.b.saveTexturePack(),
          TO = QO.b.toJson();
        MO.then((OO => {
          OO && (0, zO.c)(TO)
        })), DO()
      }
      async function IO(OO) {
        if (QO.b.getId() !== OO.metaData.id) {
          if (QO.b.getId() === SO.n.CUSTOM && QO.b.getFromFolderName()) {
            const OO = LO.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await OO.getResult()) return
          }
          MO(OO)
        }
      }
      const uO = TO.d,
        kO = [uO, ...Object.values(SO.n).filter((OO => OO !== uO))];
      return (0, EO.jsx)(EO.Fragment, {
        children: (0, EO.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, EO.jsx)("div", {
            className: "TexturePackList",
            children: kO.map((OO => (0, EO.jsx)(xO, {
              id: OO,
              isSelected: OO === QO.b.getId(),
              setSelected: IO
            }, OO)))
          }), QO.b.getId() === SO.n.CUSTOM && (0, EO.jsx)(gO.c, {
            folderName: null !== (OO = QO.b.getFromFolderName()) && void 0 !== OO ? OO : null,
            onTexturePackUpdated: function(OO) {
              MO(OO)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function xO(OO) {
      let {
        id: DO,
        isSelected: MO,
        setSelected: IO,
        disabled: QO = !1
      } = OO;
      const [LO, gO] = (0, HO.useState)(!0), [zO, PO] = (0, HO.useState)(""), [xO, XO] = (0, HO.useState)(""), [pO, wO] = (0, HO.useState)(""), CO = (0, HO.useRef)({});
      return (0, HO.useEffect)((() => {
        (0, TO.q)(DO).then((OO => {
          var DO;
          OO && (CO.current = OO, gO(!1), PO(CO.current.metaData.name), XO(CO.current.metaData.author), wO(null !== (DO = CO.current.metaData.previewImage) && void 0 !== DO ? DO : ""))
        })).catch((OO => {
          console.warn(`Failed to fetch texture pack ${DO}`, OO)
        }))
      }), [DO]), (0, EO.jsxs)(kO.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": QO || void 0,
        className: uO()("TexturePack", {
          Selected: MO,
          Custom: DO === SO.n.CUSTOM,
          Disabled: QO
        }),
        onClick: () => {
          LO || QO || IO(CO.current)
        },
        children: [(0, EO.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: pO ? `url(${pO})` : void 0
          }
        }), LO && (0, EO.jsx)("div", {
          className: "TexturePackName",
          children: (0, EO.jsx)(aO.c, {})
        }), !LO && zO && (0, EO.jsx)("div", {
          className: "TexturePackName",
          children: zO
        }), !LO && xO && (0, EO.jsx)("div", {
          className: "TexturePackAuthor",
          children: xO
        })]
      })
    }
  },
  7937: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      d: () => IO,
      g: () => HO
    });
    var TO = MO(5672);
    const SO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];

    function HO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const TO = {};
      for (const SO in MO) TO[SO] = `\0${SO}\0`;
      return OO(DO, TO).replace(/\0(\w+)\0/g, ((OO, DO) => MO[DO]))
    }

    function IO(OO) {
      return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
    }

    function uO(OO) {
      const DO = new Map(OO.map((OO => [kO(OO).join("."), OO])));
      if (0 === DO.size) return [];
      const MO = QO([...DO.values()]);
      return 0 === MO[0].length ? [] : MO
    }

    function kO(OO) {
      return SO.map((DO => DO(OO)))
    }
    const aO = SO.map((OO => new Set(TO.g.map(OO)).size));

    function QO(OO) {
      const DO = SO.map((DO => new Set(OO.map(DO)))),
        MO = DO.reduce(((OO, DO) => OO * DO.size), 1),
        TO = DO.every(((OO, DO) => 1 === OO.size || OO.size === aO[DO]));
      if (MO === OO.length && TO) return [SO.filter(((OO, MO) => 1 === DO[MO].size)).map((DO => DO(OO[0])))];
      let HO = null;
      for (let IO = 0; IO < SO.length; IO++) {
        if (1 === DO[IO].size) continue;
        const MO = LO(OO, SO[IO]).flatMap(QO);
        (null === HO || MO.length < HO.length) && (HO = MO)
      }
      return HO
    }

    function LO(OO, DO) {
      const MO = new Map;
      for (const SO of OO) {
        var TO;
        const OO = DO(SO);
        MO.set(OO, [...null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [], SO])
      }
      return [...MO.values()]
    }
  },
  38828: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO
    });
    var TO = MO(5307),
      SO = MO(1489),
      HO = MO(5342),
      IO = MO(1940),
      uO = MO(1386);

    function kO(OO) {
      let {
        text: DO,
        shareLabel: MO
      } = OO;
      const {
        t: kO
      } = (0, SO.E)(), [aO, QO] = (0, HO.k)(), LO = void 0 !== MO && (0, HO.e)();
      return (0, uO.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, uO.jsx)("div", {
          className: "CopyTextRowText",
          children: DO
        }), (0, uO.jsx)(IO.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            LO ? (0, HO.i)(DO, {
              useShareSheet: !0,
              onOutcome: OO => {
                "copied" === OO && QO()
              }
            }) : ((0, TO.l)(DO).catch((OO => {
              console.error("Failed to copy text:", OO)
            })), QO())
          },
          disabled: aO,
          children: aO ? kO("general:copied") : LO ? MO : kO("general:copy")
        })]
      })
    }
  },
  38755: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1844),
      IO = MO(2828),
      uO = MO(1940),
      kO = MO(38739),
      aO = MO(1386);

    function QO(OO) {
      let {
        items: DO,
        link: MO,
        onClick: TO,
        selectedItemId: QO,
        padStartsOnTab: LO = !0,
        ariaLabel: gO,
        tall: zO = !1
      } = OO;
      return (0, aO.jsxs)("div", {
        className: SO()("MenuSideBarBody", {
          MenuSideBarBodyTall: zO
        }),
        "data-pad-tabs": "2",
        children: [(0, aO.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": gO,
          children: DO.map((OO => (0, aO.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": OO.id,
            "data-pad-selected": QO === OO.id ? "true" : void 0,
            "data-pad-default-focus": LO && QO === OO.id || void 0,
            "aria-pressed": QO === OO.id,
            className: SO()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: QO === OO.id
            }),
            onMouseDown: uO.gb,
            onClick: () => {
              TO(OO.id)
            },
            children: [void 0 !== OO.icon && (0, aO.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, aO.jsx)(kO.b, {
                icon: OO.icon
              })
            }), (0, aO.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: OO.title
            }), OO.redDot && (0, aO.jsx)(IO.c, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, OO.id)))
        }), MO && (0, aO.jsxs)("div", {
          ...(0, uO.kb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: MO.onClick,
          children: [(0, aO.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, aO.jsx)(HO.b, {
              name: MO.faIcon
            })
          }), (0, aO.jsx)("div", {
            children: MO.title
          }), (0, aO.jsx)(HO.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39039: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO
    });
    var TO = MO(685),
      SO = MO(2654),
      HO = MO(4238),
      IO = MO(4184);

    function uO() {
      const {
        requestedGameNameWithVariation: OO,
        gameNameWithVariation: DO,
        lobbyName: MO
      } = (0, SO.i)("connectedGame"), uO = (0, IO.d)(OO, MO, !1), kO = (0, HO.i)("customVariationTitle") || (0, TO.t)(DO || OO || "");
      return null !== uO && kO ? `${uO} ${kO}` : uO
    }
  },
  10020: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO
    });
    var TO = MO(63),
      SO = MO(27);

    function HO(OO, DO) {
      var MO;
      const [HO, IO] = (0, TO.useState)(null !== (MO = SO.g.getItem(OO)) && void 0 !== MO ? MO : DO);
      return [HO, DO => {
        SO.g.setItem(OO, DO), IO(DO)
      }]
    }
  },
  38746: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO
    });
    var TO = MO(63);

    function SO(OO) {
      let {
        attached: DO = !0,
        onWheel: MO
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const SO = (0, TO.useRef)(MO);
      SO.current = MO, (0, TO.useEffect)((() => {
        if (!DO) return;
        const MO = OO.current;

        function TO(OO) {
          var DO;
          null === (DO = SO.current) || void 0 === DO || DO.call(SO), Math.abs(OO.deltaY) <= Math.abs(OO.deltaX) || MO.scrollWidth <= MO.clientWidth || (OO.preventDefault(), MO.scrollLeft += OO.deltaY)
        }
        return MO.addEventListener("wheel", TO, {
          passive: !1
        }), () => {
          MO.removeEventListener("wheel", TO)
        }
      }), [OO, DO])
    }
  },
  39e3: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      c: () => LO
    });
    var TO = MO(12615),
      SO = MO(18),
      HO = MO(1926),
      IO = MO(38976),
      uO = MO(38985);
    const kO = "bedwarsShopKey";
    let aO = null;

    function QO(OO, DO) {
      const MO = (0, uO.J)(OO, (OO => (0, IO.g)(DO, OO, (0, TO.e)(OO, null))));
      JSON.stringify(MO) !== JSON.stringify(aO) && (aO = MO, SO.k.kL(kO, MO, !0))
    }

    function LO() {
      return (0, HO.g)(kO, aO)
    }
  },
  38985: (OO, DO, MO) => {
    MO.d(DO, {
      C: () => QO,
      D: () => jO,
      H: () => XO,
      J: () => iO,
      K: () => sO,
      O: () => UO,
      S: () => ZO,
      W: () => wO,
      b: () => xO,
      f: () => kO,
      h: () => gO,
      k: () => AO,
      n: () => zO,
      r: () => KO,
      v: () => LO,
      z: () => aO
    });
    var TO = MO(38994),
      SO = MO(38976),
      HO = MO(1407);
    const IO = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      uO = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function kO(OO, DO) {
      return (0, HO.y)(OO, DO) ? "upright" : (0, HO.n)(OO, DO) ? "phone" : "wide"
    }

    function aO(OO) {
      return null === OO || "recycle" === OO
    }

    function QO(OO) {
      return "done" === OO || "lost" === OO
    }

    function LO(OO) {
      return Object.keys(OO).some((DO => !!OO[DO].bedwars))
    }

    function gO(OO) {
      const DO = [],
        MO = [];
      for (const TO of (0, SO.q)(OO)) {
        const SO = OO[TO].bedwars;
        SO ? DO.push({
          categoryKey: TO,
          tab: SO.tab
        }) : MO.push({
          categoryKey: TO,
          tab: null
        })
      }
      return [...DO, ...MO]
    }

    function zO(OO) {
      return gO(OO).map((OO => {
        let {
          categoryKey: DO
        } = OO;
        return DO
      }))
    }

    function EO(OO, DO) {
      var MO, TO;
      return null !== (MO = null === (TO = gO(OO).find((OO => {
        let {
          tab: MO
        } = OO;
        return DO(MO)
      }))) || void 0 === TO ? void 0 : TO.categoryKey) && void 0 !== MO ? MO : null
    }

    function PO(OO) {
      for (const MO in OO) {
        var DO;
        const TO = null === (DO = OO[MO].bedwars) || void 0 === DO ? void 0 : DO.grid;
        if (TO) return TO
      }
      return null
    }

    function xO(OO, DO) {
      const MO = PO(OO);
      return MO ? "upright" === DO ? {
        ...uO,
        columns: MO.uprightColumns,
        fullTiles: !0
      } : "phone" === DO ? {
        columns: MO.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...IO,
        columns: MO.columns
      } : "upright" === DO ? uO : IO
    }

    function XO(OO, DO) {
      return PO(OO) ? DO.maxRows : Math.min(DO.maxRows, function(OO, DO) {
        let {
          columns: MO
        } = DO, TO = 1;
        for (const {
            categoryKey: SO,
            tab: HO
          }
          of gO(OO)) aO(HO) || (TO = Math.max(TO, CO(OO[SO].items, MO)));
        return TO
      }(OO, DO))
    }

    function pO(OO, DO, MO) {
      const TO = new Map;
      for (const {
          categoryKey: SO,
          tab: HO
        }
        of gO(OO)) {
        if (aO(HO)) continue;
        const IO = OO[SO].items,
          uO = Math.max(1, CO(IO, DO.columns, ZO(OO, SO, MO))),
          kO = KO(IO) ? uO : 0;
        TO.set(`${uO}:${kO}`, {
          rows: uO,
          chipRows: kO
        })
      }
      return [...TO.values()]
    }

    function wO(OO, DO, MO) {
      return `max(${[{rows:XO(OO,DO),chipRows:0},...pO(OO,DO,MO)].map((OO=>{let{rows:DO,chipRows:MO}=OO;return`
      $ {
        DO
      }*
      var (--bwTileH) + $ {
        MO
      }*
      var (--bwChipH) + $ {
        DO - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function CO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const TO = null !== MO && void 0 !== MO ? MO : Math.ceil(sO(OO).length / DO);
      return AO(OO).length > 0 ? TO + 1 : TO
    }

    function ZO(OO, DO, MO) {
      var TO;
      const SO = PO(OO);
      return "upright" === MO && SO && null !== (TO = OO[DO].bedwars) && void 0 !== TO && TO.transposeUpright ? SO.columns : null
    }

    function KO(OO) {
      return Object.values(OO).some((OO => {
        var DO;
        return void 0 !== (null === (DO = OO.bedwars) || void 0 === DO ? void 0 : DO.chipIn)
      }))
    }

    function UO(OO, DO) {
      const MO = OO.bedwars;
      return null !== MO && void 0 !== MO && MO.lost ? "lost" : !1 === OO.canBuy || null !== MO && void 0 !== MO && MO.tiers && MO.tiers.owned >= MO.tiers.total ? "done" : DO ? "buy" : "short"
    }

    function sO(OO) {
      return (0, SO.q)(OO).filter((DO => {
        var MO;
        return !(null !== (MO = OO[DO].bedwars) && void 0 !== MO && MO.board)
      }))
    }

    function AO(OO) {
      const DO = [];
      for (const SO of TO.h)
        for (const TO in OO) {
          var MO;
          (null === (MO = OO[TO].bedwars) || void 0 === MO ? void 0 : MO.board) === SO && DO.push({
            stat: SO,
            itemKey: TO
          })
        }
      return DO
    }
    const RO = ["quickBuy", "luckyBlocks"];

    function jO(OO) {
      return null !== OO && RO.includes(OO)
    }

    function eO(OO) {
      var DO;
      return null !== (DO = EO(OO, jO)) && void 0 !== DO ? DO : EO(OO, (OO => "upgrades" === OO))
    }

    function yO(OO, DO) {
      const MO = EO(OO, jO);
      return null !== MO && Object.values(OO[MO].items).some(DO)
    }

    function iO(OO, DO) {
      return LO(OO) ? {
        opens: eO(OO),
        goldDot: yO(OO, DO)
      } : null
    }
  },
  38719: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      e: () => uO,
      f: () => HO,
      g: () => kO
    });
    var TO = MO(63),
      SO = MO(80);
    const HO = (0, TO.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      IO = (0, TO.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function uO(OO) {
      let {
        children: DO
      } = OO;
      const MO = (0, TO.useContext)(HO).page;
      return null === MO ? null : (0, SO.createPortal)(DO, MO)
    }

    function kO(OO) {
      const DO = (0, TO.useContext)(IO);
      (0, TO.useLayoutEffect)((() => {
        if (OO) return DO((OO => OO + 1)), () => {
          DO((OO => OO - 1))
        }
      }), [OO, DO])
    }
  },
  38739: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(1844),
      SO = MO(1386);

    function HO(OO) {
      let {
        icon: DO
      } = OO;
      return "string" === typeof DO ? (0, SO.jsx)(TO.b, {
        name: DO
      }) : (0, SO.jsx)(DO, {})
    }
  },
  38849: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      g: () => TO
    });
    const TO = "image/jpeg",
      SO = "jpg"
  },
  38853: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      e: () => aO,
      i: () => QO
    });
    var TO = MO(2256),
      SO = MO(6120),
      HO = MO(96),
      IO = MO(2349),
      uO = MO(38849);

    function kO() {
      return !(0, HO.isMobileApp)() || TO.appBridge.supports("photos")
    }
    async function aO(OO) {
      var DO, MO;
      if ((0, HO.isMobileApp)()) {
        const {
          saved: DO
        } = await TO.appBridge.request("photos.save", {
          data: await (0, SO.g)(OO),
          mimeType: uO.g
        });
        return DO ? "saved" : "denied"
      }
      return (0, HO.isIOS)() && null !== (DO = (MO = navigator).canShare) && void 0 !== DO && DO.call(MO, {
        files: [OO]
      }) ? QO(OO) : ((0, IO.d)(OO, OO.name), "saved")
    }
    async function QO(OO) {
      try {
        return await navigator.share({
          files: [OO]
        }), "shared"
      } catch (DO) {
        if (DO instanceof DOMException && "AbortError" === DO.name) return "WO";
        if (DO instanceof DOMException && "NotAllowedError" === DO.name) return "needsTap";
        throw DO
      }
    }
  },
  38842: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => EO,
      e: () => PO,
      f: () => xO,
      j: () => XO
    });
    var TO = MO(13),
      SO = MO(38762),
      HO = MO(2146),
      IO = MO(12694);
    const uO = 64,
      kO = 8;
    async function aO(OO) {
      try {
        const DO = await createImageBitmap(OO, {
          resizeWidth: uO,
          resizeHeight: uO,
          resizeQuality: "high"
        });
        try {
          const OO = document.createElement("canvas");
          OO.width = uO, OO.height = uO;
          const MO = OO.getContext("2d", {
            willReadFrequently: !0
          });
          return MO.drawImage(DO, 0, 0, uO, uO),
            function(OO) {
              for (let DO = 0; DO < OO.length; DO += 4)
                if (OO[DO] > kO || OO[DO + 1] > kO || OO[DO + 2] > kO) return !1;
              return !0
            }(MO.getImageData(0, 0, uO, uO).data)
        } finally {
          DO.close()
        }
      } catch (DO) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", DO), !1
      }
    }
    var QO = MO(38849);
    const LO = 8294400,
      gO = .92,
      zO = 3;
    class EO extends Error {
      constructor(OO) {
        super(`The photo came out blank ${OO} times`), this.name = "BlankPhotoError"
      }
    }

    function PO() {
      (0, HO.i)(), TO.e.set({
        screenshotMode: !0
      })
    }

    function xO() {
      TO.e.set({
        screenshotMode: !1
      })
    }
    async function XO() {
      const OO = performance.now(),
        DO = await async function(OO, DO) {
          let MO = 0;
          for (; MO < zO;) {
            let SO;
            try {
              SO = await OO()
            } catch (TO) {
              if (0 === MO) throw TO;
              return {
                outcome: "failed",
                error: TO,
                blanks: MO
              }
            }
            if (!await DO(SO)) return {
              outcome: "saved",
              blob: SO,
              blanks: MO
            };
            MO++
          }
          return {
            outcome: "refused",
            blanks: MO
          }
        }((async () => {
          const {
            width: OO,
            height: DO,
            scale: MO
          } = function(OO, DO, MO) {
            const TO = Math.max(1, OO),
              SO = Math.max(1, DO),
              HO = Math.min(Math.max(1, MO), Math.sqrt(LO / (TO * SO)));
            return {
              width: Math.round(TO * HO),
              height: Math.round(SO * HO),
              scale: HO
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await SO.devTools.capturePhoto(OO, DO, {
            scale: MO,
            type: QO.g,
            quality: gO
          })).blob
        }), aO);
      if (DO.blanks > 0) {
        const TO = (0, IO.c)();
        MO.e(360).then((() => MO(44707))).then((MO => {
          let {
            reportBlankPhoto: SO
          } = MO;
          SO(DO.blanks, DO.outcome, OO, TO)
        })).catch((OO => {
          console.warn("Screenshot mode: couldn't report a blank photo", OO)
        }))
      }
      switch (DO.outcome) {
        case "saved":
          return new File([DO.blob], function(OO) {
            const DO = OO => String(OO).padStart(2, "0"),
              MO = `${OO.getFullYear()}${DO(OO.getMonth()+1)}${DO(OO.getDate())}`,
              TO = `${DO(OO.getHours())}${DO(OO.getMinutes())}${DO(OO.getSeconds())}`;
            return `bloxd-${MO}-${TO}.${QO.d}`
          }(new Date), {
            type: QO.g
          });
        case "refused":
          throw new EO(DO.blanks);
        case "failed":
          throw DO.error
      }
    }
  },
  38976: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      g: () => HO,
      j: () => SO,
      m: () => kO,
      q: () => IO
    });
    var TO = MO(675);

    function SO(OO, DO) {
      return !(0, TO.B)(DO) && !(0, TO.B)(OO) && DO in OO
    }

    function HO(OO, DO, MO) {
      var SO, HO;
      return (isNaN(MO) || (0, TO.B)(DO.currency) || !(0, TO.B)(OO) && DO.currency in OO && MO <= OO[DO.currency].amount) && (null === (SO = DO.canBuy) || void 0 === SO || SO) && !(null !== (HO = DO.hidden) && void 0 !== HO && HO)
    }

    function IO(OO) {
      return OO ? Object.keys(OO).sort(((DO, MO) => {
        var TO, SO, HO, IO;
        const uO = (null !== (TO = null === (SO = OO[MO]) || void 0 === SO ? void 0 : SO.sortPriority) && void 0 !== TO ? TO : 0) - (null !== (HO = null === (IO = OO[DO]) || void 0 === IO ? void 0 : IO.sortPriority) && void 0 !== HO ? HO : 0);
        return 0 !== uO ? uO : DO.localeCompare(MO)
      })) : []
    }
    const uO = 3e3,
      kO = "openShopOnCategory"
  },
  38834: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      e: () => uO
    });
    var TO = MO(63),
      SO = MO(13),
      HO = MO(1770),
      IO = MO(1797);

    function uO() {
      const [OO, DO] = (0, TO.useState)(HO.A);
      return (0, TO.useEffect)((() => {
        const OO = () => {
          DO((0, HO.A)())
        };
        return OO(), (0, IO.f)(OO)
      }), []), OO
    }

    function kO() {
      const {
        clientEscMenuOptions: OO
      } = (0, SO.n)(["clientEscMenuOptions"]);
      return null === uO() && OO.showChat
    }
  },
  39155: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      f: () => uO
    });
    var TO = MO(63),
      SO = MO(7575),
      HO = MO(96),
      IO = MO(2654);

    function uO(OO, DO, MO, IO) {
      (0, TO.useEffect)((() => {
        var TO;
        const uO = (0, SO.e)();
        if (!DO || null === uO || (0, HO.isMobileApp)()) return;
        const kO = null === (TO = OO.current) || void 0 === TO ? void 0 : TO.querySelector(MO);
        return kO ? uO(kO, IO) : void 0
      }), [OO, DO, MO, IO])
    }

    function kO(OO) {
      const DO = (0, TO.useRef)(null);
      return uO(DO, OO, ".InvenBody", (0, IO.e)("inventory", (OO => null !== OO.chest)) ? "chest" : "inventory"), DO
    }
  },
  38938: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => IO,
      h: () => kO,
      k: () => aO,
      m: () => uO
    });
    var TO = MO(96),
      SO = MO(2349);
    const HO = ".bloxdreplay",
      IO = "application/octet-stream";

    function uO() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${HO}`
    }

    function kO() {
      return !(0, TO.isMobileApp)()
    }

    function aO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO();
      return (0, SO.d)(new Blob([OO], {
        type: IO
      }), DO), DO
    }
  },
  39177: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      f: () => HO
    });
    var TO = MO(12899);
    let SO = {
      open: async () => {
        throw new Error(TO.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function HO(OO) {
      SO = OO
    }

    function IO() {
      return SO
    }
  },
  12899: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      h: () => aO,
      l: () => QO,
      p: () => kO
    });
    var TO = MO(18);
    const SO = 1500,
      HO = 1e3,
      IO = {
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
      uO = new Set(Object.values(IO).filter((OO => "Error" === OO.type)).map((OO => OO.text)));

    function kO(OO) {
      return OO instanceof Error && uO.has(OO.message) ? OO.message : void 0
    }

    function aO(OO) {
      TO.k.kL("hideBottomMessage", OO.text)
    }

    function QO(OO) {
      var DO;
      const MO = null !== (DO = OO.timeoutMs) && void 0 !== DO ? DO : "Error" === OO.type ? SO : HO;
      TO.k.kL("showBottomMessage", {
        message: OO.text,
        timeoutLength: MO,
        type: OO.type
      })
    }
  },
  7575: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      g: () => SO
    });
    let TO = null;

    function SO(OO) {
      TO = OO
    }

    function HO() {
      return TO
    }
  },
  38766: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = new Set(["chunkBorders"])
  },
  38762: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      coreDevTools: () => SO,
      devTools: () => HO
    });
    var TO = MO(1624);
    const SO = {
      tools: MO(38766).c,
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
    const HO = new class {
      constructor() {
        this.host = SO
      }
      setHost(OO) {
        this.host = null !== OO && void 0 !== OO ? OO : SO
      }
      supports(OO) {
        return this.host.tools.has(OO)
      }
      downloadScene(OO, DO) {
        return this.host.downloadScene(OO, DO)
      }
      setAmbientLightIntensity(OO) {
        return this.host.setAmbientLightIntensity(OO)
      }
      capturePhoto(OO, DO, MO) {
        return this.host.capturePhoto(OO, DO, MO)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, TO.Z)((() => {
      HO.setHost(SO)
    }))
  },
  39049: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      e: () => QO
    });
    var TO = MO(2048),
      SO = MO(4811),
      HO = MO(4823);

    function IO(OO) {
      var DO;
      return {
        ...SO.e.store,
        yaw: SO.e.store.yaw + (null !== (DO = TO.e[OO].previewYaw) && void 0 !== DO ? DO : 0)
      }
    }

    function uO(OO, DO) {
      OO instanceof Promise ? OO.then(DO).catch((OO => {
        console.error("Couldn't open the preview", OO)
      })) : DO(OO)
    }
    class kO {
      constructor(OO) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uO(OO, (OO => {
          this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
        }))
      }
      show(OO) {
        var DO;
        this.view = OO, null === (DO = this.opened) || void 0 === DO || DO.show(OO)
      }
      resize(OO, DO) {
        var MO;
        this.size = {
          width: OO,
          height: DO
        }, null === (MO = this.opened) || void 0 === MO || MO.resize(OO, DO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    class aO {
      constructor(OO) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), uO(OO, (OO => {
          if (this.closed) OO.close();
          else {
            this.opened = OO, null !== this.size && OO.resize(...this.size);
            for (const [DO, MO] of this.cosmetics) OO.setCosmetic(DO, MO);
            null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var OO, DO;
        return null !== (OO = null === (DO = this.opened) || void 0 === DO ? void 0 : DO.isReady()) && void 0 !== OO && OO
      }
      setCosmetic(OO, DO) {
        var MO;
        this.cosmetics.set(OO, DO), null === (MO = this.opened) || void 0 === MO || MO.setCosmetic(OO, DO)
      }
      setNametag(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setNametag(OO)
      }
      playEmote(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.playEmote(OO)
      }
      setArmour(OO) {
        var DO;
        this.armour = OO, null === (DO = this.opened) || void 0 === DO || DO.setArmour(OO)
      }
      setParked(OO) {
        var DO;
        this.parked = OO, null === (DO = this.opened) || void 0 === DO || DO.setParked(OO)
      }
      setStill(OO) {
        var DO;
        this.still = OO, null === (DO = this.opened) || void 0 === DO || DO.setStill(OO)
      }
      setOrbit(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setOrbit(OO)
      }
      resetCamera() {
        var OO;
        null === (OO = this.opened) || void 0 === OO || OO.resetCamera()
      }
      setZoom(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setZoom(OO)
      }
      async untilDrawn(OO) {
        var DO;
        await this.ready, await (null === (DO = this.opened) || void 0 === DO ? void 0 : DO.untilDrawn(OO))
      }
      drawWaitState() {
        var OO, DO, MO;
        return null === this.opened ? {
          opened: "false"
        } : null !== (OO = null === (DO = (MO = this.opened).drawWaitState) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : {}
      }
      cantDraw() {
        var OO, DO, MO;
        return null !== (OO = null === (DO = this.opened) || void 0 === DO || null === (MO = DO.cantDraw) || void 0 === MO ? void 0 : MO.call(DO)) && void 0 !== OO && OO
      }
      resize() {
        for (var OO, DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        this.size = MO, null === (OO = this.opened) || void 0 === OO || OO.resize(...MO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    const QO = new class {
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
        return new kO(this.current().openMob(OO))
      }
      openPet(OO) {
        return new kO(this.current().openPet(OO))
      }
      openMobLineup(OO) {
        return new kO(this.current().openMobLineup(OO))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(OO, DO) {
        return new aO(this.current().openCharacter(OO, DO))
      }
    };
    (0, HO.e)((() => QO.client()))
  },
  39046: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO.b,
      h: () => IO,
      i: () => TO.e
    });
    var TO = MO(39049);
    class SO {
      constructor(OO) {
        this.load = OO, this.loaded = null, this.loading = null
      }
      run(OO) {
        return null !== this.loaded ? OO(this.loaded) : (this.loading ??= this.load().then((OO => (this.loaded = OO, OO)), (OO => {
          throw this.loading = null, OO
        })), this.loading.then(OO))
      }
    }
    class HO {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(137), MO.e(328), MO.e(227), MO.e(178), MO.e(169), MO.e(363), MO.e(361), MO.e(109), MO.e(362), MO.e(127), MO.e(177)]).then((() => MO(44725))))), this.characterScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(219), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(296), MO.e(137), MO.e(328), MO.e(227), MO.e(132), MO.e(178), MO.e(169), MO.e(363), MO.e(361), MO.e(109), MO.e(362), MO.e(127), MO.e(226)]).then((() => MO(45725)))))
      }
      openMob(OO) {
        return this.mobScene.run((DO => DO.openMobPreview(OO)))
      }
      openPet(OO) {
        return this.mobScene.run((DO => DO.openPetPreview(OO)))
      }
      openMobLineup(OO) {
        return this.mobScene.run((DO => DO.openMobLineupPreview(OO)))
      }
      openCharacter(OO, DO) {
        return this.characterScene.run((MO => MO.openCharacterPreview(OO, DO)))
      }
    }

    function IO(OO) {
      return TO.e.openMobLineup(OO)
    }
    TO.e.setDefaultHost((() => new HO))
  },
  38963: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO,
      g: () => HO
    });
    const TO = new Map;

    function SO(OO) {
      var DO;
      return null === OO ? null : null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
    }

    function HO(OO, DO) {
      return TO.set(OO, DO), () => {
        TO.get(OO) === DO && TO.delete(OO)
      }
    }
  },
  7954: (OO, DO, MO) => {
    function TO(OO, DO) {
      return IO(OO, DO)
    }

    function SO(OO, DO) {
      return IO(HO(OO), HO(DO))
    }

    function HO(OO) {
      var DO, MO, TO, SO, HO;
      return {
        textureOverrides: null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {},
        modelOverrides: null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {},
        skyBoxes: null !== (TO = OO.skyBoxes) && void 0 !== TO ? TO : {},
        customCss: null !== (SO = OO.customCss) && void 0 !== SO ? SO : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (HO = OO.animations) && void 0 !== HO ? HO : {}
      }
    }

    function IO(OO, DO) {
      if (OO === DO) return !0;
      if ("object" !== typeof OO || "object" !== typeof DO || null === OO || null === DO || Array.isArray(OO) !== Array.isArray(DO)) return !1;
      const MO = OO,
        TO = DO,
        SO = Object.keys(MO);
      return SO.length === Object.keys(TO).length && SO.every((OO => Object.prototype.hasOwnProperty.call(TO, OO) && IO(MO[OO], TO[OO])))
    }
    MO.d(DO, {
      e: () => SO,
      h: () => TO
    })
  },
  7950: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      f: () => uO
    });
    var TO = MO(2988),
      SO = MO(7954);
    let HO = null;

    function IO(OO) {
      HO = {
        pack: OO.metaData.id === TO.d ? null : OO
      }
    }

    function uO(OO) {
      return !(null === HO || !(0, SO.h)(HO.pack, OO)) && (HO = null, !0)
    }
  },
  38950: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      i: () => IO,
      k: () => aO,
      l: () => kO
    });
    var TO = MO(390);
    const SO = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      HO = {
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

    function IO(OO) {
      var DO;
      return null !== (DO = HO[OO]) && void 0 !== DO ? DO : {
        translationKey: ""
      }
    }
    const uO = {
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

    function kO(OO) {
      return SO.includes(OO)
    }

    function aO(OO) {
      var DO;
      return !0 === (null === OO || void 0 === OO || null === (DO = OO.customAttributes) || void 0 === DO ? void 0 : DO.cannotEnchant)
    }

    function QO(OO) {
      const DO = Math.sin(OO / 80),
        MO = OO => {
          if (OO <= 0) return 0;
          if (OO > 1) return 1;
          let DO = 0;
          const MO = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let TO = 0; TO < MO.length; TO++) {
            DO += (TO % 2 === 0 ? 1 : -1) * MO[TO] * Math.pow(OO, 2 + TO) / (2 + TO)
          }
          return 72 * DO
        },
        TO = .3 - .78 * DO,
        SO = .5 - .78 * DO,
        HO = .6 - .7 * DO,
        IO = .8 - .6 * DO;
      let uO = MO(TO),
        kO = MO(SO) - uO,
        aO = MO(HO) - kO - uO,
        QO = MO(IO) - aO - kO - uO;
      TO < .041 && (kO /= 1 - uO, aO /= 1 - uO, QO /= 1 - uO, uO = 0), SO < .041 && (uO /= 1 - kO, aO /= 1 - kO, QO /= 1 - kO, kO = 0), HO < .041 && (uO /= 1 - aO, kO /= 1 - aO, QO /= 1 - aO, aO = 0), IO < .041 && (uO /= 1 - QO, kO /= 1 - QO, aO /= 1 - QO, QO = 0);
      return {
        commonProb: uO,
        uncommonProb: kO,
        rareProb: aO,
        epicProb: QO,
        legendaryProb: 1 - (QO + aO + kO + uO)
      }
    }

    function LO(OO, DO) {
      const {
        min: MO,
        max: SO
      } = uO[OO][DO], HO = TO.e.sampleUniformIntDistribution(MO, SO, "includeMax");
      return {
        ...QO(HO),
        level: HO
      }
    }
  },
  38994: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      h: () => SO
    });
    const TO = "bedwarsQuickBuy",
      SO = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);