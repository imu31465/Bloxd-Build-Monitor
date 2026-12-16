export const id = 111;
export const ids = [111, 286, 287];
export const modules = {
  39048: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI,
      g: () => EI,
      k: () => gI,
      n: () => mI
    });
    var pI = iI(468),
      rI = iI(39057);

    function mI(II) {
      return Object.entries(II).sort(((II, JI) => JI[1] - II[1]))
    }

    function EI(II, JI) {
      var iI, pI;
      return null !== (iI = null === JI || void 0 === JI || null === (pI = JI[II]) || void 0 === pI ? void 0 : pI.icon) && void 0 !== iI ? iI : `${II} Enchantment`
    }

    function gI(II, JI) {
      var iI;
      return `${II}\xa0${null!==(iI=(0,pI.M)(JI))&&void 0!==iI?iI:JI}`
    }

    function wI(II, JI, iI) {
      const wI = mI(JI),
        MI = (0, pI.Eb)(II);
      MI.push(II ? "\n\n" : "\n");
      for (const [pI, rI] of wI) MI.push({
        icon: EI(pI, iI),
        style: {
          fontSize: "1.5rem"
        }
      }), MI.push({
        str: `${gI(pI,rI)}\n`
      });
      MI.push({
        str: "\n"
      });
      for (const [pI, mI] of wI) {
        var uI, xI;
        const II = EI(pI, iI),
          JI = null !== (uI = null === iI || void 0 === iI || null === (xI = iI[pI]) || void 0 === xI ? void 0 : xI.description) && void 0 !== uI ? uI : (0, rI.d)(pI);
        MI.push({
          icon: II,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), MI.push({
          str: JI,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), MI.push({
          str: "\n"
        })
      }
      return MI
    }
  },
  39059: (II, JI, iI) => {
    iI.d(JI, {
      A: () => PI,
      b: () => kI,
      f: () => ZI,
      h: () => qI,
      i: () => uI,
      l: () => hI,
      n: () => eI,
      p: () => DI,
      t: () => HI,
      x: () => xI
    });
    var pI = iI(773),
      rI = iI(453),
      mI = iI(784),
      EI = iI(468),
      gI = iI(4018),
      wI = iI(39066),
      MI = iI(39048);

    function uI(II, JI) {
      var iI;
      let {
        player: pI,
        chestOrCreative: rI
      } = II;
      var mI;
      return JI < pI.length ? null !== (mI = pI[JI]) && void 0 !== mI ? mI : null : null !== (iI = rI[JI - pI.length]) && void 0 !== iI ? iI : null
    }

    function xI(II, JI) {
      var iI, rI;
      const mI = II.player.length;
      if (JI >= mI || !II.chest) return [0, mI - pI.b.length];
      const [EI, gI] = null !== (iI = null === (rI = (0, wI.d)(II.chest.type)) || void 0 === rI ? void 0 : rI.quickMoveRange) && void 0 !== iI ? iI : [0, II.chest.numSlots];
      return [mI + EI, mI + gI]
    }

    function kI(II) {
      var JI;
      return null !== (JI = II.amount) && void 0 !== JI ? JI : 0
    }

    function eI(II) {
      return 0 === II.button || void 0 === II.button
    }

    function PI(II) {
      return !!II.shiftKey
    }

    function DI(II) {
      return "touches" in II || "touch" === II.pointerType || "pen" === II.pointerType
    }
    const LI = new Set,
      XI = 50;

    function HI(II, JI) {
      var iI;
      const pI = null === (iI = II[JI]) || void 0 === iI ? void 0 : iI.displayName;
      return (0, mI.G)(pI) ? "string" !== typeof JI ? "" : (!LI.has(JI) && LI.size < XI && (LI.add(JI), console.warn(`No item called "${JI}", so its hover shows the name as given`)), JI) : pI
    }

    function qI(II, JI, iI) {
      var pI, wI, uI, xI, kI, eI, PI, DI, LI, XI, qI, hI, ZI, KI;
      const yI = II.attributes,
        cI = null !== (pI = null === (wI = JI[II.name]) || void 0 === wI ? void 0 : wI.rootName) && void 0 !== pI ? pI : II.name,
        nI = null !== (uI = null !== (xI = yI.customDisplayName) && void 0 !== xI ? xI : null === (kI = JI[II.name]) || void 0 === kI ? void 0 : kI.displayName) && void 0 !== uI ? uI : HI(JI, cI);
      let CI = nI;
      const FI = null === (eI = yI.customAttributes) || void 0 === eI ? void 0 : eI.enchantmentTier;
      FI && (CI = (0, EI.Eb)(nI, {
        colour: EI.vb[FI]
      }));
      const NI = null !== (PI = null !== (DI = null !== (LI = function(II, JI) {
        var iI;
        if (void 0 === II || null !== (iI = JI.customAttributes) && void 0 !== iI && iI.author) return II;
        const pI = (0, rI.Jc)(II);
        return pI.every((II => "string" === typeof II)) ? II : pI.map((II => "string" === typeof II ? II : {
          icon: II.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(yI.customDescription, yI)) && void 0 !== LI ? LI : null === (XI = JI[II.name]) || void 0 === XI ? void 0 : XI.description) && void 0 !== DI ? DI : null === (qI = JI[cI]) || void 0 === qI ? void 0 : qI.description) && void 0 !== PI ? PI : "";
      let AI = NI;
      if (null !== (hI = yI.customAttributes) && void 0 !== hI && hI.enchantments) AI = (0, MI.d)(NI, yI.customAttributes.enchantments, yI.customAttributes.enchantmentData);
      else if (iI[cI]) AI = (0, EI.Eb)(NI), AI.push({
        str: "\n"
      }), AI.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (ZI = yI.customAttributes) && void 0 !== ZI && ZI.mobSettings) {
        var VI, bI;
        const II = yI.customAttributes.mobSettings;
        var WI, GI;
        if (AI = [], (0, mI.G)(yI.customAttributes.health) || (AI.push({
            str: "\n"
          }), AI.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), AI.push({
            str: " "
          }), AI.push({
            str: yI.customAttributes.health.toString()
          }), (0, mI.G)(II.maxHealth) || (AI.push({
            str: "/"
          }), AI.push({
            str: II.maxHealth.toString()
          }))), !(0, mI.G)(II.attackDamage) && II.attackDamage > 0 && (AI.push({
            str: "\n"
          }), AI.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), AI.push({
            str: " "
          }), AI.push({
            str: II.attackDamage.toString()
          })), !(0, mI.G)(II.secondaryAttackDamage) && II.secondaryAttackDamage > 0 && (AI.push({
            str: "\n"
          }), AI.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), AI.push({
            str: " "
          }), AI.push({
            str: II.secondaryAttackDamage.toString()
          })), (0, mI.G)(II.baseRunningSpeed) || (AI.push({
            str: "\n"
          }), AI.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), AI.push({
            str: " "
          }), AI.push({
            str: II.baseRunningSpeed.toFixed(2)
          })), "Saddled" === II.metaInfo) AI.push({
          str: "\n"
        }), AI.push({
          str: {
            translationKey: "general:has"
          }
        }), AI.push({
          str: " "
        }), AI.push({
          icon: null !== (WI = null === (GI = II.tameInfo) || void 0 === GI ? void 0 : GI.saddleItemName) && void 0 !== WI ? WI : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (AI.push({
            str: "\n"
          }), AI.push({
            str: "\n"
          }), II.petInfo && null !== (VI = II.tameInfo) && void 0 !== VI && VI.supportsFriendship) {
          const JI = gI.d.getIconsFromFriendshipPoints(II.petInfo.friendshipPoints);
          for (const II of JI) AI.push({
            icon: II,
            style: {
              fontSize: "1.5em"
            }
          });
          AI.push({
            str: "\n"
          });
          const iI = gI.d.getMobHungerLevel(II.petInfo.lastFedAt);
          for (const II of gI.d.hungerLevelIcons[iI]) AI.push({
            icon: II,
            style: {
              fontSize: "1.5em"
            }
          });
          AI.push({
            str: " "
          }), AI.push({
            str: gI.d.hungerLevelTranslations[iI],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (II.tameInfo && null !== (bI = II.tameInfo) && void 0 !== bI && bI.supportsFriendship) {
          var jI, oI;
          let JI = null !== (jI = II.tameInfo.likedFoods) && void 0 !== jI ? jI : [];
          AI.push({
            str: "\n"
          }), AI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: gI.d.feedTextColours[gI.d.MobFoodType.Superliked]
            }
          }), AI.push({
            str: " "
          }), null !== (oI = II.petInfo) && void 0 !== oI && oI.superlikedFoodKnown ? (AI.push({
            icon: II.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), JI = JI.filter((JI => JI !== II.petInfo.superlikedFood))) : AI.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), AI.push({
            str: "\n"
          }), AI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: gI.d.feedTextColours[gI.d.MobFoodType.Liked]
            }
          }), AI.push({
            str: " "
          });
          for (const II of JI) AI.push({
            icon: II,
            style: {
              fontSize: "1.5em"
            }
          });
          AI.push({
            str: "\n"
          }), AI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: gI.d.feedTextColours[gI.d.MobFoodType.Neutral]
            }
          }), AI.push({
            str: " "
          });
          for (const iI of null !== (fI = II.tameInfo.neutralFoods) && void 0 !== fI ? fI : []) {
            var fI;
            AI.push({
              icon: iI,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          AI.push({
            str: "\n"
          }), AI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: gI.d.feedTextColours[gI.d.MobFoodType.Disliked]
            }
          }), AI.push({
            str: " "
          });
          for (const iI of null !== (sI = II.tameInfo.dislikedFoods) && void 0 !== sI ? sI : []) {
            var sI;
            AI.push({
              icon: iI,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        AI.length > 0 ? (AI.shift(), AI.unshift(...(0, EI.Eb)(NI))) : AI = (0, EI.Eb)(NI)
      }
      return {
        name: CI,
        desc: AI,
        fontStyle: null !== (KI = yI.customAttributes) && void 0 !== KI && KI.author ? "italic" : "normal"
      }
    }

    function hI(II, JI, iI, pI) {
      const rI = uI(II, iI),
        mI = uI(II, pI);
      if (!rI) return !1;
      const EI = JI[rI.name].armourReduction,
        gI = JI[mI.name].armourReduction;
      if (gI === EI) {
        var wI, MI, xI, kI;
        const II = null !== (wI = null === (MI = rI.attributes.customAttributes) || void 0 === MI ? void 0 : MI.enchantmentTier) && void 0 !== wI ? wI : "Tier 0",
          JI = null !== (xI = null === (kI = mI.attributes.customAttributes) || void 0 === kI ? void 0 : kI.enchantmentTier) && void 0 !== xI ? xI : "Tier 0";
        return parseInt(II.replace("Tier ", "")) >= parseInt(JI.replace("Tier ", ""))
      }
      return EI > gI
    }

    function ZI(II) {
      let JI;
      if ("number" === typeof II) {
        const iI = document.querySelector(`[data-inven-idx="${II}"]`);
        if (!iI) return null;
        JI = iI.getBoundingClientRect()
      } else JI = II.getBoundingClientRect();
      return {
        x: JI.left + JI.width / 2,
        y: JI.top + JI.height / 2
      }
    }
  },
  38810: (II, JI, iI) => {
    iI.d(JI, {
      e: () => eI,
      f: () => PI,
      g: () => DI
    });
    var pI = iI(1639),
      rI = iI(66),
      mI = iI(38817),
      EI = iI(1821),
      gI = iI(7080),
      wI = iI(4317),
      MI = iI(114),
      uI = iI(2734),
      xI = iI(2021),
      kI = iI(1453);

    function eI(II) {
      let {
        show: JI,
        onClose: iI
      } = II;
      const {
        requestedGameNameWithVariation: rI,
        lobbyName: mI,
        shownLobbyName: EI
      } = (0, uI.n)("connectedGame"), eI = (0, wI.d)(rI, mI, !1);
      return MI.featureFlags.canUseInviteLinks && (0, kI.jsx)(gI.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: JI,
        close: iI,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, kI.jsxs)(pI.d, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, kI.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, kI.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, kI.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === eI ? (0, kI.jsx)(xI.d, {}) : eI, (0, kI.jsx)("br", {}), "Lobby Name: ", EI, (0, kI.jsx)("br", {}), (0, kI.jsx)("br", {}), (0, kI.jsx)("br", {}), (0, kI.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, kI.jsx)(PI, {})]
        })
      })
    }

    function PI() {
      var II;
      const JI = null !== (II = DI(MI.featureFlags.canUseInviteLinks)) && void 0 !== II ? II : "Loading Link...";
      return MI.featureFlags.canUseInviteLinks && (0, kI.jsx)(mI.d, {
        text: JI
      })
    }

    function DI(II) {
      const [JI, iI] = (0, rI.useState)(null);
      return (0, rI.useEffect)((() => {
        if (!II) return;
        let JI = !0;
        return (0, EI.z)().then((II => {
          JI && iI(II)
        })).catch((II => {
          console.error("Failed to get invite link:", II)
        })), () => {
          JI = !1
        }
      }), [II]), JI
    }
  },
  38629: (II, JI, iI) => {
    iI.d(JI, {
      c: () => XI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(88),
      gI = iI(38638),
      wI = iI(38617),
      MI = iI(9951),
      uI = iI(5349),
      xI = iI(5158),
      kI = iI(1477),
      eI = iI(38647),
      PI = iI(1182),
      DI = iI(5361),
      LI = iI(1453);

    function XI(II) {
      let {
        tabs: JI,
        value: iI,
        onChange: pI,
        ariaLabel: XI,
        reselectable: HI,
        rowRef: qI,
        swipeable: hI = !1,
        dropdown: ZI = !1
      } = II;
      const KI = (0, mI.useRef)(null),
        yI = null !== qI && void 0 !== qI ? qI : KI,
        {
          tabs: cI,
          body: nI
        } = (0, mI.useContext)(wI.g);
      (0, MI.e)(nI, hI && null !== cI, (II => {
        const rI = JI.findIndex((II => II.value === iI)),
          mI = JI[rI + II];
        void 0 !== mI && pI(mI.value)
      }));
      const CI = (0, PI.n)(kI.t) || ZI;
      if ((0, eI.b)(yI, {
          attached: null !== cI
        }), (0, mI.useLayoutEffect)((() => {
          const II = yI.current,
            JI = null === II || void 0 === II ? void 0 : II.querySelector(".SegmentedToggleOptionSelected");
          II && JI && (0, DI.c)(II, JI, "x")
        }), [iI, cI, yI, CI]), null === cI) return null;
      const FI = JI.map((II => ({
        value: II.value,
        label: (0, LI.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": II.value,
          children: [(0, LI.jsx)(gI.b, {
            icon: II.icon
          }), (0, LI.jsx)("span", {
            className: "MenuBarTabLabel",
            children: II.label
          })]
        }),
        ariaLabel: II.label
      })));
      return (0, EI.createPortal)((0, LI.jsxs)("div", {
        ref: yI,
        className: rI()({
          MenuBarTabsDropdown: CI,
          MenuBarTabs: !CI
        }),
        children: [CI && (0, LI.jsx)(uI.e, {
          options: FI,
          value: iI,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: II => {
            pI(II.value)
          }
        }), !CI && (0, LI.jsx)(xI.c, {
          options: FI,
          value: iI,
          padTabs: "2",
          ariaLabel: XI,
          reselectable: HI,
          onChange: pI
        })]
      }), cI)
    }
  },
  38624: (II, JI, iI) => {
    iI.d(JI, {
      e: () => LI,
      f: () => HI,
      g: () => XI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(38617),
      gI = iI(38629),
      wI = iI(38654),
      MI = iI(38661),
      uI = iI(1477),
      xI = iI(1182),
      kI = iI(5361),
      eI = iI(12),
      PI = iI(4646),
      DI = iI(1453);
    const LI = (0, mI.forwardRef)((function(II, JI) {
      let {
        className: iI,
        bleed: pI = !1,
        ...mI
      } = II;
      return (0, DI.jsx)("div", {
        ref: JI,
        className: rI()("FullScreenMenu", {
          FullScreenMenuBleed: pI
        }, iI),
        ...mI
      })
    }));

    function XI() {
      const {
        gameState: II
      } = (0, eI.o)(["gameState"]);
      return (0, xI.n)(uI.j) ? "upright" : !(0, eI.e)(II) && (0, PI.n)() ? "sideways" : null
    }

    function HI(II) {
      let {
        tabs: JI,
        value: iI,
        onChange: pI,
        ariaLabel: uI,
        reselectable: xI = !1,
        swipeable: eI = !1,
        tabsRef: PI,
        tallTabs: LI = !1,
        children: HI
      } = II;
      const qI = null !== XI();
      (0, EI.h)(!qI);
      const hI = (0, mI.useRef)(null),
        ZI = (0, mI.useCallback)((II => {
          hI.current = II, null === PI || void 0 === PI || PI(II)
        }), [PI]);
      return (0, mI.useLayoutEffect)((() => {
        const II = hI.current,
          JI = null === II || void 0 === II ? void 0 : II.querySelector(".ActiveMenuSideBarBodyTab");
        II && JI && (0, kI.c)(II, JI, "y")
      }), [iI, qI]), (0, DI.jsxs)("div", {
        className: rI()("TabbedMenu", {
          TabbedMenuTabsInBar: qI
        }),
        children: [qI && (0, DI.jsx)(gI.c, {
          tabs: JI,
          value: iI,
          onChange: pI,
          ariaLabel: uI,
          reselectable: xI,
          swipeable: eI,
          dropdown: !0
        }), !qI && (0, DI.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [(0, DI.jsx)(wI.d, {
            place: "tabs"
          }), (0, DI.jsx)("div", {
            ref: ZI,
            className: "TabbedMenuTabs",
            children: (0, DI.jsx)(MI.d, {
              items: JI.map((II => ({
                id: II.value,
                title: II.label,
                icon: II.icon,
                redDot: !1
              }))),
              selectedItemId: iI,
              ariaLabel: uI,
              onClick: II => {
                (II !== iI || xI) && pI(II)
              },
              tall: LI
            })
          })]
        }), (0, DI.jsx)("div", {
          className: "TabbedMenuContent",
          children: HI
        })]
      })
    }
  },
  38654: (II, JI, iI) => {
    iI.d(JI, {
      b: () => DI,
      d: () => LI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(12),
      gI = iI(12451),
      wI = iI(1429),
      MI = iI(1445),
      uI = iI(1441),
      xI = iI(1566),
      kI = iI(1908),
      eI = iI(2008),
      PI = iI(1453);

    function DI(II) {
      let {
        className: JI,
        labelClassName: iI,
        quiet: pI,
        analyticsClick: rI
      } = II;
      const {
        t: mI
      } = (0, xI.D)();
      return (0, PI.jsx)(eI.Q, {
        quiet: pI,
        className: JI,
        analyticsClick: rI,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, gI.b)()
        },
        children: (0, PI.jsxs)("span", {
          className: iI,
          children: [(0, PI.jsx)(kI.d, {
            name: "right-from-bracket"
          }), (0, PI.jsx)("span", {
            className: "LeaveLobbyText",
            children: mI("settingsMenu:exitGame")
          })]
        })
      })
    }
    const LI = (0, pI.memo)((function(II) {
      let {
        place: JI
      } = II;
      const {
        gameState: iI
      } = (0, EI.o)(["gameState"]), pI = (0, uI.D)((0, MI.d)((0, wI.f)()));
      return "inGame" !== iI || "page" !== (null === pI || void 0 === pI ? void 0 : pI.kind) ? null : (0, PI.jsx)(DI, {
        quiet: !0,
        className: mI()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === JI,
          MenuPageLeaveOnTabs: "tabs" === JI
        }),
        labelClassName: "MenuPageLeaveLabel",
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, uI.m)(pI).toLowerCase()
        }
      })
    }))
  },
  38983: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(2734),
      gI = iI(1453);

    function wI(II) {
      const JI = Math.floor(II / 3600),
        iI = Math.floor(II % 3600 / 60),
        pI = Math.floor(II % 60),
        rI = `${iI.toString().padStart(2,"0")}:${pI.toString().padStart(2,"0")}`;
      return JI > 0 ? `${JI}:${rI}` : rI
    }
    const MI = (0, pI.memo)((function(II) {
      let {
        className: JI
      } = II;
      const {
        recording: iI,
        seconds: pI
      } = (0, EI.n)("replayRecorder");
      return iI ? (0, gI.jsxs)("div", {
        className: mI()("RecordingIndicator", JI),
        "data-camera-keeper": "",
        children: [(0, gI.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, gI.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, gI.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: wI(pI)
        })]
      }) : null
    }))
  },
  39366: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1453);
    const EI = 21,
      gI = 2 * Math.PI * EI;

    function wI(II) {
      let {
        tier: JI,
        state: iI,
        progress: pI,
        size: wI = "large"
      } = II;
      const MI = rI()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === wI,
        SeasonPassTierNodeLarge: "large" === wI,
        SeasonPassTierNodeReached: "reached" === iI,
        SeasonPassTierNodeEarning: "earning" === iI
      });
      if ("earning" !== iI || "large" === wI) return (0, mI.jsx)("span", {
        className: MI,
        children: (0, mI.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: JI
        })
      });
      const uI = Math.max(0, Math.min(1, pI));
      return (0, mI.jsxs)("span", {
        className: MI,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * uI),
        children: [(0, mI.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, mI.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, mI.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: EI
          }), (0, mI.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: EI,
            strokeDasharray: `${uI*gI} ${gI}`,
            transform: "rotate(-90 28 28)"
          }), (0, mI.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, mI.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: JI
        })]
      })
    }
  },
  8070: (II, JI, iI) => {
    iI.d(JI, {
      c: () => LI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(8028),
      gI = iI(2021),
      wI = iI(1566),
      MI = iI(6179),
      uI = iI(6345),
      xI = iI(1908),
      kI = iI(6187),
      eI = iI(8077),
      PI = iI(8083),
      DI = iI(1453);

    function LI(II) {
      let {
        folderName: JI,
        onTexturePackUpdated: rI,
        disabled: LI = !1,
        maxFileSizeMb: XI,
        packOwner: HI
      } = II;
      const {
        t: qI
      } = (0, wI.D)(), [hI, ZI] = (0, pI.useState)(!1), [KI, yI] = (0, pI.useState)(null), [cI, nI] = (0, pI.useState)(null), CI = (0, pI.useRef)(null);
      async function FI(II) {
        ZI(!0);
        try {
          const JI = await (0, MI.n)(II);
          if ("customGame" === HI && (0, uI.n)(JI)) return void yI(qI(uI.e));
          if (void 0 !== XI) {
            const II = JSON.stringify(JI).length / 1048576;
            if (II > XI) return void yI(qI("customTexturePack:packTooBig", {
              size: II.toFixed(1),
              max: XI
            }))
          }
          yI(null), nI(null), rI(JI), CI.current = JI,
            function(II, JI) {
              const pI = II.modelOverrides;
              pI && iI.e(305).then((() => iI(39511))).then((iI => {
                let {
                  packDisplayName: rI,
                  refusedPackModels: mI,
                  packModelSummary: EI
                } = iI;
                const gI = rI(II.metaData);
                JI(EI(gI, mI(gI, pI, !1)))
              })).catch((II => {
                console.error("Checking the texture pack's models failed:", II)
              }))
            }(JI, (II => {
              CI.current === JI && nI(II)
            }))
        } catch (JI) {
          if (JI instanceof kI.e) {
            const II = "customTexturePack:invalidPack" !== JI.translationKey || (0, PI.e)() ? JI.translationKey : "customTexturePack:invalidPackZip";
            yI((0, eI.j)(qI, II, JI.params))
          } else console.error("Couldn't read the texture pack", JI), yI(qI("customTexturePack:errorTitle"))
        } finally {
          ZI(!1)
        }
      }
      const {
        getRootProps: NI,
        getInputProps: AI,
        isDragActive: VI,
        open: bI
      } = (0, EI.d)({
        onDrop: FI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: LI
      });
      return (0, DI.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, DI.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [qI("settingsMenu:customTextureWarning"), ".", (0, DI.jsx)("br", {}), qI("settingsMenu:viewDocumentation"), ":", " ", (0, DI.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), KI && (0, DI.jsxs)("div", {
          className: "CustomTextureError",
          children: [qI("general:error"), ": ", KI]
        }), cI && (0, DI.jsx)("div", {
          className: "CustomTextureError",
          children: cI
        }), (0, DI.jsxs)("div", {
          ...NI({
            className: mI()("CustomTextureFolderUpload", {
              ActiveDrag: VI,
              Disabled: LI
            })
          }),
          children: [(0, DI.jsx)("input", {
            ...AI({
              webkitdirectory: "true"
            })
          }), hI && (0, DI.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, DI.jsx)(gI.d, {})
          }), !hI && !VI && JI && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, DI.jsx)(xI.d, {
                name: "folder-image"
              })
            }), (0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: JI
            })]
          }), !hI && (VI || !JI) && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, DI.jsx)(xI.d, {
                name: "up-from-bracket"
              })
            }), (0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: qI((0, PI.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !hI && (0, DI.jsx)(PI.c, {
            disabled: LI,
            openFolderPicker: bI,
            onFiles: II => {
              FI(II)
            }
          })]
        })]
      })
    }
  },
  8083: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI,
      e: () => MI
    });
    var pI = iI(66),
      rI = iI(2008),
      mI = iI(1566),
      EI = iI(114),
      gI = iI(6138),
      wI = iI(1453);

    function MI() {
      return !(0, EI.isMobile)()
    }

    function uI(II) {
      let {
        disabled: JI,
        openFolderPicker: iI,
        onFiles: EI
      } = II;
      const {
        t: uI
      } = (0, mI.D)(), xI = (0, pI.useRef)(null);
      return (0, wI.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, wI.jsx)("input", {
          ref: xI,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(II) {
            const JI = Array.from(II.target.files);
            II.target.value = "", EI(JI)
          }
        }), MI() && (0, wI.jsx)(rI.g, {
          disabled: JI,
          onClick: iI,
          children: uI("general:chooseFolder")
        }), (0, wI.jsx)(rI.g, {
          disabled: JI,
          onClick: () => {
            (0, gI.f)(xI.current)
          },
          children: uI("general:chooseZip")
        })]
      })
    }
  },
  8065: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      h: () => LI
    });
    var pI = iI(6179),
      rI = iI(3070),
      mI = iI(66),
      EI = iI(1427),
      gI = iI.n(EI),
      wI = iI(1639),
      MI = iI(2021),
      uI = iI(6171),
      xI = iI(1857),
      kI = iI(8070),
      eI = iI(8092),
      PI = iI(1453);

    function DI() {
      var II;
      const [, JI] = (0, mI.useReducer)((II => II + 1), 0);

      function iI(II) {
        uI.c.setFromJson(II, "player");
        const iI = uI.c.saveTexturePack(),
          pI = uI.c.toJson();
        iI.then((II => {
          II && (0, eI.c)(pI)
        })), JI()
      }
      async function EI(II) {
        if (uI.c.getId() !== II.metaData.id) {
          if (uI.c.getId() === rI.o.CUSTOM && uI.c.getFromFolderName()) {
            const II = xI.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await II.getResult()) return
          }
          iI(II)
        }
      }
      const gI = pI.b,
        wI = [gI, ...Object.values(rI.o).filter((II => II !== gI))];
      return (0, PI.jsx)(PI.Fragment, {
        children: (0, PI.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, PI.jsx)("div", {
            className: "TexturePackList",
            children: wI.map((II => (0, PI.jsx)(LI, {
              id: II,
              isSelected: II === uI.c.getId(),
              setSelected: EI
            }, II)))
          }), uI.c.getId() === rI.o.CUSTOM && (0, PI.jsx)(kI.c, {
            folderName: null !== (II = uI.c.getFromFolderName()) && void 0 !== II ? II : null,
            onTexturePackUpdated: function(II) {
              iI(II)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function LI(II) {
      let {
        id: JI,
        isSelected: iI,
        setSelected: EI,
        disabled: uI = !1
      } = II;
      const [xI, kI] = (0, mI.useState)(!0), [eI, DI] = (0, mI.useState)(""), [LI, XI] = (0, mI.useState)(""), [HI, qI] = (0, mI.useState)(""), hI = (0, mI.useRef)({});
      return (0, mI.useEffect)((() => {
        (0, pI.l)(JI).then((II => {
          var JI;
          II && (hI.current = II, kI(!1), DI(hI.current.metaData.name), XI(hI.current.metaData.author), qI(null !== (JI = hI.current.metaData.previewImage) && void 0 !== JI ? JI : ""))
        })).catch((II => {
          console.warn(`Failed to fetch texture pack ${JI}`, II)
        }))
      }), [JI]), (0, PI.jsxs)(wI.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": uI || void 0,
        className: gI()("TexturePack", {
          Selected: iI,
          Custom: JI === rI.o.CUSTOM,
          Disabled: uI
        }),
        onClick: () => {
          xI || uI || EI(hI.current)
        },
        children: [(0, PI.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: HI ? `url(${HI})` : void 0
          }
        }), xI && (0, PI.jsx)("div", {
          className: "TexturePackName",
          children: (0, PI.jsx)(MI.d, {})
        }), !xI && eI && (0, PI.jsx)("div", {
          className: "TexturePackName",
          children: eI
        }), !xI && LI && (0, PI.jsx)("div", {
          className: "TexturePackAuthor",
          children: LI
        })]
      })
    }
  },
  8077: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      g: () => EI,
      j: () => mI
    });
    var pI = iI(5837);
    const rI = [II => II.strict ? "strict" : "nonStrict", II => II.program];

    function mI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pI = {};
      for (const rI in iI) pI[rI] = `\0${rI}\0`;
      return II(JI, pI).replace(/\0(\w+)\0/g, ((II, JI) => iI[JI]))
    }

    function EI(II) {
      return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
    }

    function gI(II) {
      const JI = new Map(II.map((II => [wI(II).join("."), II])));
      if (0 === JI.size) return [];
      const iI = uI([...JI.values()]);
      return 0 === iI[0].length ? [] : iI
    }

    function wI(II) {
      return rI.map((JI => JI(II)))
    }
    const MI = rI.map((II => new Set(pI.g.map(II)).size));

    function uI(II) {
      const JI = rI.map((JI => new Set(II.map(JI)))),
        iI = JI.reduce(((II, JI) => II * JI.size), 1),
        pI = JI.every(((II, JI) => 1 === II.size || II.size === MI[JI]));
      if (iI === II.length && pI) return [rI.filter(((II, iI) => 1 === JI[iI].size)).map((JI => JI(II[0])))];
      let mI = null;
      for (let EI = 0; EI < rI.length; EI++) {
        if (1 === JI[EI].size) continue;
        const iI = xI(II, rI[EI]).flatMap(uI);
        (null === mI || iI.length < mI.length) && (mI = iI)
      }
      return mI
    }

    function xI(II, JI) {
      const iI = new Map;
      for (const rI of II) {
        var pI;
        const II = JI(rI);
        iI.set(II, [...null !== (pI = iI.get(II)) && void 0 !== pI ? pI : [], rI])
      }
      return [...iI.values()]
    }
  },
  38817: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI
    });
    var pI = iI(5483),
      rI = iI(1566),
      mI = iI(5520),
      EI = iI(2008),
      gI = iI(1453);

    function wI(II) {
      let {
        text: JI,
        shareLabel: iI
      } = II;
      const {
        t: wI
      } = (0, rI.D)(), [MI, uI] = (0, mI.g)(), xI = void 0 !== iI && (0, mI.b)();
      return (0, gI.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, gI.jsx)("div", {
          className: "CopyTextRowText",
          children: JI
        }), (0, gI.jsx)(EI.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            xI ? (0, mI.f)(JI, {
              useShareSheet: !0,
              onOutcome: II => {
                "copied" === II && uI()
              }
            }) : ((0, pI.f)(JI).catch((II => {
              console.error("Failed to copy text:", II)
            })), uI())
          },
          disabled: MI,
          children: MI ? wI("general:copied") : xI ? iI : wI("general:copy")
        })]
      })
    }
  },
  38661: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1908),
      EI = iI(2904),
      gI = iI(2008),
      wI = iI(38638),
      MI = iI(1453);

    function uI(II) {
      let {
        items: JI,
        link: iI,
        onClick: pI,
        selectedItemId: uI,
        padStartsOnTab: xI = !0,
        ariaLabel: kI,
        tall: eI = !1
      } = II;
      return (0, MI.jsxs)("div", {
        className: rI()("MenuSideBarBody", {
          MenuSideBarBodyTall: eI
        }),
        "data-pad-tabs": "2",
        children: [(0, MI.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": kI,
          children: JI.map((II => (0, MI.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": II.id,
            "data-pad-selected": uI === II.id ? "true" : void 0,
            "data-pad-default-focus": xI && uI === II.id || void 0,
            "aria-pressed": uI === II.id,
            className: rI()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: uI === II.id
            }),
            onMouseDown: gI.cb,
            onClick: () => {
              pI(II.id)
            },
            children: [void 0 !== II.icon && (0, MI.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, MI.jsx)(wI.b, {
                icon: II.icon
              })
            }), (0, MI.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: II.title
            }), II.redDot && (0, MI.jsx)(EI.e, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, II.id)))
        }), iI && (0, MI.jsxs)("div", {
          ...(0, gI.fb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: iI.onClick,
          children: [(0, MI.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, MI.jsx)(mI.d, {
              name: iI.faIcon
            })
          }), (0, MI.jsx)("div", {
            children: iI.title
          }), (0, MI.jsx)(mI.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  9826: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI
    });
    var pI = iI(66),
      rI = iI(32);

    function mI(II, JI) {
      var iI;
      const [mI, EI] = (0, pI.useState)(null !== (iI = rI.g.getItem(II)) && void 0 !== iI ? iI : JI);
      return [mI, JI => {
        rI.g.setItem(II, JI), EI(JI)
      }]
    }
  },
  38647: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    var pI = iI(66);

    function rI(II) {
      let {
        attached: JI = !0,
        onWheel: iI
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const rI = (0, pI.useRef)(iI);
      rI.current = iI, (0, pI.useEffect)((() => {
        if (!JI) return;
        const iI = II.current;

        function pI(II) {
          var JI;
          null === (JI = rI.current) || void 0 === JI || JI.call(rI), Math.abs(II.deltaY) <= Math.abs(II.deltaX) || iI.scrollWidth <= iI.clientWidth || (II.preventDefault(), iI.scrollLeft += II.deltaY)
        }
        return iI.addEventListener("wheel", pI, {
          passive: !1
        }), () => {
          iI.removeEventListener("wheel", pI)
        }
      }), [II, JI])
    }
  },
  39109: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      h: () => xI
    });
    var pI = iI(12343),
      rI = iI(19),
      mI = iI(2002),
      EI = iI(39075),
      gI = iI(39101);
    const wI = "bedwarsShopKey";
    let MI = null;

    function uI(II, JI) {
      const iI = (0, gI.E)(II, (II => (0, EI.f)(JI, II, (0, pI.d)(II, null))));
      JSON.stringify(iI) !== JSON.stringify(MI) && (MI = iI, rI.p.Mx(wI, iI, !0))
    }

    function xI() {
      return (0, mI.h)(wI, MI)
    }
  },
  39101: (II, JI, iI) => {
    iI.d(JI, {
      B: () => XI,
      E: () => VI,
      F: () => cI,
      I: () => yI,
      J: () => ZI,
      N: () => qI,
      d: () => LI,
      g: () => wI,
      k: () => kI,
      l: () => nI,
      m: () => eI,
      q: () => KI,
      r: () => xI,
      s: () => MI,
      v: () => uI,
      y: () => FI
    });
    var pI = iI(39107),
      rI = iI(39075),
      mI = iI(1477);
    const EI = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      gI = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function wI(II, JI) {
      return (0, mI.t)(II, JI) ? "upright" : (0, mI.m)(II, JI) ? "phone" : "wide"
    }

    function MI(II) {
      return null === II || "recycle" === II
    }

    function uI(II) {
      return "done" === II || "lost" === II
    }

    function xI(II) {
      return Object.keys(II).some((JI => !!II[JI].bedwars))
    }

    function kI(II) {
      const JI = [],
        iI = [];
      for (const pI of (0, rI.m)(II)) {
        const rI = II[pI].bedwars;
        rI ? JI.push({
          categoryKey: pI,
          tab: rI.tab
        }) : iI.push({
          categoryKey: pI,
          tab: null
        })
      }
      return [...JI, ...iI]
    }

    function eI(II) {
      return kI(II).map((II => {
        let {
          categoryKey: JI
        } = II;
        return JI
      }))
    }

    function PI(II, JI) {
      var iI, pI;
      return null !== (iI = null === (pI = kI(II).find((II => {
        let {
          tab: iI
        } = II;
        return JI(iI)
      }))) || void 0 === pI ? void 0 : pI.categoryKey) && void 0 !== iI ? iI : null
    }

    function DI(II) {
      for (const iI in II) {
        var JI;
        const pI = null === (JI = II[iI].bedwars) || void 0 === JI ? void 0 : JI.grid;
        if (pI) return pI
      }
      return null
    }

    function LI(II, JI) {
      const iI = DI(II);
      return iI ? "upright" === JI ? {
        ...gI,
        columns: iI.uprightColumns,
        fullTiles: !0
      } : "phone" === JI ? {
        columns: iI.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...EI,
        columns: iI.columns
      } : "upright" === JI ? gI : EI
    }

    function XI(II, JI) {
      return DI(II) ? JI.maxRows : Math.min(JI.maxRows, function(II, JI) {
        let {
          columns: iI
        } = JI, pI = 1;
        for (const {
            categoryKey: rI,
            tab: mI
          }
          of kI(II)) MI(mI) || (pI = Math.max(pI, hI(II[rI].items, iI)));
        return pI
      }(II, JI))
    }

    function HI(II, JI, iI) {
      const pI = new Map;
      for (const {
          categoryKey: rI,
          tab: mI
        }
        of kI(II)) {
        if (MI(mI)) continue;
        const EI = II[rI].items,
          gI = Math.max(1, hI(EI, JI.columns, ZI(II, rI, iI))),
          wI = KI(EI) ? gI : 0;
        pI.set(`${gI}:${wI}`, {
          rows: gI,
          chipRows: wI
        })
      }
      return [...pI.values()]
    }

    function qI(II, JI, iI) {
      return `max(${[{rows:XI(II,JI),chipRows:0},...HI(II,JI,iI)].map((II=>{let{rows:JI,chipRows:iI}=II;return`
      $ {
        JI
      }*
      var (--bwTileH) + $ {
        iI
      }*
      var (--bwChipH) + $ {
        JI - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function hI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pI = null !== iI && void 0 !== iI ? iI : Math.ceil(cI(II).length / JI);
      return nI(II).length > 0 ? pI + 1 : pI
    }

    function ZI(II, JI, iI) {
      var pI;
      const rI = DI(II);
      return "upright" === iI && rI && null !== (pI = II[JI].bedwars) && void 0 !== pI && pI.transposeUpright ? rI.columns : null
    }

    function KI(II) {
      return Object.values(II).some((II => {
        var JI;
        return void 0 !== (null === (JI = II.bedwars) || void 0 === JI ? void 0 : JI.chipIn)
      }))
    }

    function yI(II, JI) {
      const iI = II.bedwars;
      return null !== iI && void 0 !== iI && iI.lost ? "lost" : !1 === II.canBuy || null !== iI && void 0 !== iI && iI.tiers && iI.tiers.owned >= iI.tiers.total ? "done" : JI ? "buy" : "short"
    }

    function cI(II) {
      return (0, rI.m)(II).filter((JI => {
        var iI;
        return !(null !== (iI = II[JI].bedwars) && void 0 !== iI && iI.board)
      }))
    }

    function nI(II) {
      const JI = [];
      for (const rI of pI.g)
        for (const pI in II) {
          var iI;
          (null === (iI = II[pI].bedwars) || void 0 === iI ? void 0 : iI.board) === rI && JI.push({
            stat: rI,
            itemKey: pI
          })
        }
      return JI
    }
    const CI = ["quickBuy", "luckyBlocks"];

    function FI(II) {
      return null !== II && CI.includes(II)
    }

    function NI(II) {
      var JI;
      return null !== (JI = PI(II, FI)) && void 0 !== JI ? JI : PI(II, (II => "upgrades" === II))
    }

    function AI(II, JI) {
      const iI = PI(II, FI);
      return null !== iI && Object.values(II[iI].items).some(JI)
    }

    function VI(II, JI) {
      return xI(II) ? {
        opens: NI(II),
        goldDot: AI(II, JI)
      } : null
    }
  },
  38948: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      f: () => PI
    });
    iI(38956);
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(38927);

    function gI(II, JI) {
      return Math.max(1, Math.round(II * JI))
    }

    function wI(II, JI) {
      const iI = JI * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        pI = function(II, JI) {
          if (II.lines) return gI(II.lineThickness, JI) % 2;
          if (II.dot) return gI(II.dotSize, JI) % 2;
          return MI(II, JI) % 2
        }(II, JI),
        rI = uI(II.lineThickness * iI, pI),
        mI = gI(II.lineLength, iI),
        EI = Math.round(II.gap * iI),
        wI = II.outline > 0 ? gI(II.outline, iI) : 0,
        kI = [];
      if (II.lines && (kI.push({
          x: rI + EI,
          y: 0,
          w: mI,
          h: rI,
          arm: "right"
        }), kI.push({
          x: -EI - mI,
          y: 0,
          w: mI,
          h: rI,
          arm: "left"
        }), kI.push({
          x: 0,
          y: rI + EI,
          w: rI,
          h: mI,
          arm: "down"
        }), II.tStyle || kI.push({
          x: 0,
          y: -EI - mI,
          w: rI,
          h: mI,
          arm: "up"
        }), 0 === EI && kI.push({
          x: 0,
          y: 0,
          w: rI,
          h: rI
        })), II.dot) {
        const JI = uI(II.dotSize * iI, pI),
          mI = II.lines && 0 === EI && II.dotSize > II.lineThickness ? Math.max(JI, rI + 2) : JI,
          gI = (rI - mI) / 2;
        kI.push({
          x: gI,
          y: gI,
          w: mI,
          h: mI
        })
      }
      const eI = kI.map((II => ({
        ...II,
        x: II.x - wI,
        y: II.y - wI,
        w: II.w + 2 * wI,
        h: II.h + 2 * wI
      })));
      let PI = null,
        DI = null;
      if (II.circle) {
        const JI = gI(II.circleThickness, iI),
          mI = function(II, JI) {
            return II + (II % 2 === JI ? 0 : 1)
          }(MI(II, iI), pI),
          EI = (rI - mI) / 2;
        PI = xI(EI, mI, JI), wI > 0 && (DI = xI(EI - wI, mI + 2 * wI, JI + 2 * wI))
      }
      return {
        cell: rI,
        fills: kI,
        outlines: wI > 0 ? eI : [],
        ring: PI,
        ringOutline: DI
      }
    }

    function MI(II, JI) {
      return Math.round(II.circleRadius * JI * 2 + gI(II.circleThickness, JI))
    }

    function uI(II, JI) {
      return Math.max(2 - JI, 2 * Math.round((II - JI) / 2) + JI)
    }

    function xI(II, JI, iI) {
      const pI = 2 * iI >= JI - 1;
      return {
        x: II,
        y: II,
        size: JI,
        border: Math.min(iI, Math.floor(JI / 2)),
        filled: pI
      }
    }
    var kI = iI(1453);
    const eI = 1.4;

    function PI(II, JI) {
      return II && JI ? `scale(${eI})` : "scale(1)"
    }

    function DI(II) {
      return "classic" === II.settings.style ? (0, kI.jsx)(HI, {
        ...II
      }) : (0, kI.jsx)(nI, {
        ...II
      })
    }
    const LI = .125;

    function XI(II, JI) {
      const iI = {};
      if (II.color !== EI.e.color && (iI.color = (0, EI.k)(II.color)), II.opacity !== EI.e.opacity && (iI.opacity = II.opacity / 100), II.outline !== EI.e.outline || II.outlineColor !== EI.e.outlineColor) {
        const JI = II.outline,
          pI = (0, EI.k)(II.outlineColor);
        iI.textShadow = JI > 0 ? `-${JI}px 0 ${pI}, 0 ${JI}px ${pI}, ${JI}px 0 ${pI}, 0 -${JI}px ${pI}` : "none"
      }
      if (II.size !== EI.e.size) {
        const pI = II.size / 100;
        iI.fontSize = JI ? `calc(max(1.3rem, 18px) * ${pI})` : `calc(1.3rem * ${pI})`, iI.marginTop = `-${LI}em`, iI.transformOrigin = `50% calc(50% + ${LI}em)`
      }
      return iI
    }

    function HI(II) {
      let {
        settings: JI,
        touch: iI,
        inPreview: pI,
        inEditor: mI,
        pressed: EI = !1,
        pressRef: gI
      } = II;
      return (0, kI.jsx)("div", {
        className: rI()("Crosshair", {
          Touch: iI,
          CrosshairInPreview: pI,
          CrosshairInEditor: mI || pI
        }),
        ref: gI,
        style: {
          transform: PI(EI, JI.growOnClick),
          ...XI(JI, iI)
        },
        children: "+"
      })
    }

    function qI(II, JI) {
      return II / JI + "px"
    }

    function hI(II, JI, iI, pI) {
      return {
        ...yI(II, JI, iI),
        width: qI(II.w, iI),
        height: qI(II.h, iI),
        background: pI
      }
    }

    function ZI(II, JI, iI) {
      return {
        left: qI(II.x, JI),
        top: qI(II.y, JI),
        width: qI(II.size, JI),
        height: qI(II.size, JI),
        borderWidth: qI(II.border, JI),
        borderColor: iI,
        background: II.filled ? iI : void 0
      }
    }
    const KI = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function yI(II, JI, iI) {
      const [pI, rI] = II.arm ? KI[II.arm] : [0, 0], mI = Math.round(JI * iI);
      return {
        left: qI(II.x + pI * mI, iI),
        top: qI(II.y + rI * mI, iI)
      }
    }

    function cI(II) {
      return II.arm ? {
        "data-arm": II.arm,
        "data-x": II.x,
        "data-y": II.y
      } : {}
    }

    function nI(II) {
      let {
        settings: JI,
        inPreview: iI,
        inEditor: pI,
        pressed: gI = !1,
        spread: MI,
        spreadRef: uI
      } = II;
      const xI = (0, mI.useRef)(null),
        {
          box: PI,
          dpr: DI
        } = function(II) {
          const [JI, iI] = (0, mI.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, mI.useLayoutEffect)((() => {
            const JI = II.current;
            if (!JI) return;
            const pI = () => {
              const II = JI.getBoundingClientRect(),
                pI = window.devicePixelRatio || 1;
              iI((JI => JI.dpr === pI && JI.box.left === II.left && JI.box.top === II.top && JI.box.width === II.width && JI.box.height === II.height ? JI : {
                box: {
                  left: II.left,
                  top: II.top,
                  width: II.width,
                  height: II.height
                },
                dpr: pI
              }))
            };
            pI();
            const rI = new ResizeObserver(pI);
            return rI.observe(JI), window.addEventListener("resize", pI), window.addEventListener("scroll", pI, !0), () => {
              rI.disconnect(), window.removeEventListener("resize", pI), window.removeEventListener("scroll", pI, !0)
            }
          }), [II]), JI
        }(xI),
        LI = (0, mI.useRef)(DI);
      LI.current = DI;
      const XI = wI(JI, DI, gI && JI.growOnClick ? eI : 1),
        HI = function(II, JI, iI) {
          const pI = Math.round((II.left + II.width / 2) * iI - JI / 2),
            rI = Math.round((II.top + II.height / 2) * iI - JI / 2);
          return {
            x: pI / iI - II.left,
            y: rI / iI - II.top
          }
        }(PI, XI.cell, DI),
        qI = (0, EI.k)(JI.color),
        KI = (0, EI.k)(JI.outlineColor),
        nI = (0, mI.useRef)(0);
      (0, mI.useLayoutEffect)((() => {
        if (uI) return uI.current = II => {
          var JI;
          nI.current = II, null === (JI = xI.current) || void 0 === JI || JI.querySelectorAll("[data-arm]").forEach((JI => {
            Object.assign(JI.style, yI(function(II) {
              return {
                x: Number(II.dataset.x),
                y: Number(II.dataset.y),
                arm: II.dataset.arm
              }
            }(JI), II, LI.current))
          }))
        }, () => {
          uI.current = null
        }
      }), [uI]);
      const CI = null !== MI && void 0 !== MI ? MI : nI.current;
      return (0, kI.jsx)("div", {
        ref: xI,
        className: rI()("CrosshairShapes", {
          CrosshairInPreview: iI,
          CrosshairInEditor: pI || iI,
          CrosshairSpreads: void 0 !== uI
        }),
        children: (0, kI.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: HI.x,
            top: HI.y,
            opacity: JI.opacity / 100
          },
          children: (0, kI.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [XI.ringOutline && (0, kI.jsx)("div", {
              className: "CrosshairRing",
              style: ZI(XI.ringOutline, DI, KI)
            }), XI.outlines.map(((II, JI) => (0, kI.jsx)("div", {
              className: "CrosshairPart",
              ...cI(II),
              style: hI(II, CI, DI, KI)
            }, `o${JI}`))), XI.ring && (0, kI.jsx)("div", {
              className: "CrosshairRing",
              style: ZI(XI.ring, DI, qI)
            }), XI.fills.map(((II, JI) => (0, kI.jsx)("div", {
              className: "CrosshairPart",
              ...cI(II),
              style: hI(II, CI, DI, qI)
            }, `f${JI}`)))]
          })
        })
      })
    }
  },
  38968: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      g: () => LI,
      i: () => DI
    });
    var pI = iI(38927);
    const rI = "XH1-",
      mI = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      EI = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      gI = ["color", "outlineColor"],
      wI = 1 + 3 * gI.length + EI.length + 1,
      MI = Math.ceil(8 * wI / Math.log2(62)),
      uI = rI.length + MI;

    function xI(II) {
      let JI = 90;
      for (const iI of II) JI = 31 * JI + iI & 255;
      return JI
    }
    const kI = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      eI = BigInt(kI.length);

    function PI(II, JI) {
      let iI = 0n;
      for (const rI of II) {
        const II = kI.indexOf(rI);
        if (II < 0) return null;
        iI = iI * eI + BigInt(II)
      }
      if (iI >> BigInt(8 * JI) !== 0n) return null;
      const pI = [];
      for (let rI = 0; rI < JI; rI++) pI.unshift(Number(0xffn & iI)), iI >>= 8n;
      return pI
    }

    function DI(II) {
      let JI = "shapes" === II.style ? 1 : 0;
      mI.forEach(((iI, pI) => {
        II[iI] && (JI |= 1 << pI + 1)
      }));
      const iI = [JI];
      for (const rI of gI) {
        const JI = (0, pI.g)(rI, II[rI]);
        iI.push(JI >> 16 & 255, JI >> 8 & 255, 255 & JI)
      }
      for (const rI of EI) {
        const {
          min: JI,
          step: mI
        } = pI.b[rI];
        iI.push(Math.round(((0, pI.g)(rI, II[rI]) - JI) / mI))
      }
      return iI.push(xI(iI)), rI + function(II, JI) {
        let iI = 0n;
        for (const rI of II) iI = iI << 8n | BigInt(rI);
        let pI = "";
        for (let rI = 0; rI < JI; rI++) pI = kI[Number(iI % eI)] + pI, iI /= eI;
        return pI
      }(iI, MI)
    }

    function LI(II) {
      for (const JI of II.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${MI}})`, "gi"))) {
        const II = XI(PI(JI[1], wI));
        if (II) return II
      }
      return null
    }

    function XI(II) {
      if (!II || II.length !== wI || xI(II.slice(0, -1)) !== II[II.length - 1]) return null;
      const JI = II[0],
        iI = {
          ...pI.e,
          style: 1 & JI ? "shapes" : "classic"
        };
      mI.forEach(((II, pI) => {
        iI[II] = 0 !== (JI & 1 << pI + 1)
      }));
      let rI = 1;
      for (const pI of gI) iI[pI] = II[rI] << 16 | II[rI + 1] << 8 | II[rI + 2], rI += 3;
      for (const mI of EI) {
        const {
          min: JI,
          step: EI
        } = pI.b[mI];
        iI[mI] = (0, pI.g)(mI, JI + II[rI] * EI), rI++
      }
      return iI
    }
  },
  38927: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      e: () => rI,
      g: () => mI,
      k: () => MI,
      o: () => wI,
      p: () => uI,
      q: () => gI,
      s: () => EI
    });
    const pI = {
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
      rI = Object.freeze({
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

    function mI(II, JI) {
      var iI;
      const {
        min: mI,
        max: EI,
        step: gI
      } = pI[II];
      if (!Number.isFinite(JI)) return rI[II];
      const wI = (null !== (iI = String(gI).split(".")[1]) && void 0 !== iI ? iI : "").length,
        MI = Number((Math.round(JI / gI) * gI).toFixed(wI));
      return Math.min(EI, Math.max(mI, MI))
    }

    function EI(II, JI, iI) {
      const pI = "number" === typeof iI ? mI(JI, iI) : iI;
      return {
        ...II,
        [JI]: pI
      }
    }

    function gI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(rI).every((pI => iI.includes(pI) || II[pI] === JI[pI]))
    }

    function wI(II) {
      return gI(II, rI)
    }

    function MI(II) {
      return `#${II.toString(16).padStart(6,"0")}`
    }

    function uI(II) {
      const JI = /^#?([0-9a-f]{6})$/i.exec(II.trim());
      return JI ? parseInt(JI[1], 16) : null
    }
  },
  38971: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI,
      e: () => xI,
      f: () => kI,
      j: () => eI
    });
    var pI = iI(66),
      rI = iI(32),
      mI = iI(38968),
      EI = iI(38927);
    const gI = "crosshairCode";
    let wI = null;
    const MI = new Set;

    function uI() {
      if (null === wI) {
        var II;
        const JI = rI.g.getItem(gI);
        wI = null !== (II = "string" === typeof JI ? (0, mI.g)(JI) : null) && void 0 !== II ? II : EI.e
      }
      return wI
    }

    function xI(II) {
      wI = II, (0, EI.o)(II) ? rI.g.removeItem(gI) : rI.g.setItem(gI, (0, mI.i)(II));
      for (const JI of MI) JI()
    }

    function kI(II) {
      return MI.add(II), () => {
        MI.delete(II)
      }
    }

    function eI() {
      const [II, JI] = (0, pI.useState)(uI);
      return (0, pI.useEffect)((() => {
        const II = () => {
          JI(uI())
        };
        return II(), kI(II)
      }), []), II
    }
  },
  38617: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      e: () => gI,
      g: () => mI,
      h: () => wI
    });
    var pI = iI(66),
      rI = iI(88);
    const mI = (0, pI.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      EI = (0, pI.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function gI(II) {
      let {
        children: JI
      } = II;
      const iI = (0, pI.useContext)(mI).page;
      return null === iI ? null : (0, rI.createPortal)(JI, iI)
    }

    function wI(II) {
      const JI = (0, pI.useContext)(EI);
      (0, pI.useLayoutEffect)((() => {
        if (II) return JI((II => II + 1)), () => {
          JI((II => II - 1))
        }
      }), [II, JI])
    }
  },
  38638: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI
    });
    var pI = iI(1908),
      rI = iI(1453);

    function mI(II) {
      let {
        icon: JI
      } = II;
      return "string" === typeof JI ? (0, rI.jsx)(pI.d, {
        name: JI
      }) : (0, rI.jsx)(JI, {})
    }
  },
  38838: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      d: () => pI
    });
    const pI = "image/jpeg",
      rI = "jpg"
  },
  38844: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      c: () => MI,
      g: () => uI
    });
    var pI = iI(2358),
      rI = iI(6252),
      mI = iI(114),
      EI = iI(2428),
      gI = iI(38838);

    function wI() {
      return !(0, mI.isMobileApp)() || pI.appBridge.supports("photos")
    }
    async function MI(II) {
      var JI, iI;
      if ((0, mI.isMobileApp)()) {
        const {
          saved: JI
        } = await pI.appBridge.request("photos.save", {
          data: await (0, rI.h)(II),
          mimeType: gI.d
        });
        return JI ? "saved" : "denied"
      }
      return (0, mI.isIOS)() && null !== (JI = (iI = navigator).canShare) && void 0 !== JI && JI.call(iI, {
        files: [II]
      }) ? uI(II) : ((0, EI.e)(II, II.name), "saved")
    }
    async function uI(II) {
      try {
        return await navigator.share({
          files: [II]
        }), "shared"
      } catch (JI) {
        if (JI instanceof DOMException && "AbortError" === JI.name) return "lJ";
        if (JI instanceof DOMException && "NotAllowedError" === JI.name) return "needsTap";
        throw JI
      }
    }
  },
  38835: (II, JI, iI) => {
    iI.d(JI, {
      c: () => PI,
      d: () => DI,
      e: () => LI,
      f: () => XI
    });
    var pI = iI(12),
      rI = iI(38668),
      mI = iI(2228),
      EI = iI(12414);
    const gI = 64,
      wI = 8;
    async function MI(II) {
      try {
        const JI = await createImageBitmap(II, {
          resizeWidth: gI,
          resizeHeight: gI,
          resizeQuality: "high"
        });
        try {
          const II = document.createElement("canvas");
          II.width = gI, II.height = gI;
          const iI = II.getContext("2d", {
            willReadFrequently: !0
          });
          return iI.drawImage(JI, 0, 0, gI, gI),
            function(II) {
              for (let JI = 0; JI < II.length; JI += 4)
                if (II[JI] > wI || II[JI + 1] > wI || II[JI + 2] > wI) return !1;
              return !0
            }(iI.getImageData(0, 0, gI, gI).data)
        } finally {
          JI.close()
        }
      } catch (JI) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", JI), !1
      }
    }
    var uI = iI(38838);
    const xI = 8294400,
      kI = .92,
      eI = 3;
    class PI extends Error {
      constructor(II) {
        super(`The photo came out blank ${II} times`), this.name = "BlankPhotoError"
      }
    }

    function DI() {
      (0, mI.e)(), pI.d.set({
        screenshotMode: !0
      })
    }

    function LI() {
      pI.d.set({
        screenshotMode: !1
      })
    }
    async function XI() {
      const II = performance.now(),
        JI = await async function(II, JI) {
          let iI = 0;
          for (; iI < eI;) {
            let rI;
            try {
              rI = await II()
            } catch (pI) {
              if (0 === iI) throw pI;
              return {
                outcome: "failed",
                error: pI,
                blanks: iI
              }
            }
            if (!await JI(rI)) return {
              outcome: "saved",
              blob: rI,
              blanks: iI
            };
            iI++
          }
          return {
            outcome: "refused",
            blanks: iI
          }
        }((async () => {
          const {
            width: II,
            height: JI,
            scale: iI
          } = function(II, JI, iI) {
            const pI = Math.max(1, II),
              rI = Math.max(1, JI),
              mI = Math.min(Math.max(1, iI), Math.sqrt(xI / (pI * rI)));
            return {
              width: Math.round(pI * mI),
              height: Math.round(rI * mI),
              scale: mI
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await rI.devTools.capturePhoto(II, JI, {
            scale: iI,
            type: uI.d,
            quality: kI
          })).blob
        }), MI);
      if (JI.blanks > 0) {
        const pI = (0, EI.d)();
        iI.e(361).then((() => iI(45140))).then((iI => {
          let {
            reportBlankPhoto: rI
          } = iI;
          rI(JI.blanks, JI.outcome, II, pI)
        })).catch((II => {
          console.warn("Screenshot mode: couldn't report a blank photo", II)
        }))
      }
      switch (JI.outcome) {
        case "saved":
          return new File([JI.blob], function(II) {
            const JI = II => String(II).padStart(2, "0"),
              iI = `${II.getFullYear()}${JI(II.getMonth()+1)}${JI(II.getDate())}`,
              pI = `${JI(II.getHours())}${JI(II.getMinutes())}${JI(II.getSeconds())}`;
            return `bloxd-${iI}-${pI}.${uI.b}`
          }(new Date), {
            type: uI.d
          });
        case "refused":
          throw new PI(JI.blanks);
        case "failed":
          throw JI.error
      }
    }
  },
  39075: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      f: () => mI,
      i: () => rI,
      k: () => wI,
      m: () => EI
    });
    var pI = iI(784);

    function rI(II, JI) {
      return !(0, pI.G)(JI) && !(0, pI.G)(II) && JI in II
    }

    function mI(II, JI, iI) {
      var rI, mI;
      return (isNaN(iI) || (0, pI.G)(JI.currency) || !(0, pI.G)(II) && JI.currency in II && iI <= II[JI.currency].amount) && (null === (rI = JI.canBuy) || void 0 === rI || rI) && !(null !== (mI = JI.hidden) && void 0 !== mI && mI)
    }

    function EI(II) {
      return II ? Object.keys(II).sort(((JI, iI) => {
        var pI, rI, mI, EI;
        const gI = (null !== (pI = null === (rI = II[iI]) || void 0 === rI ? void 0 : rI.sortPriority) && void 0 !== pI ? pI : 0) - (null !== (mI = null === (EI = II[JI]) || void 0 === EI ? void 0 : EI.sortPriority) && void 0 !== mI ? mI : 0);
        return 0 !== gI ? gI : JI.localeCompare(iI)
      })) : []
    }
    const gI = 3e3,
      wI = "openShopOnCategory"
  },
  38822: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      g: () => gI
    });
    var pI = iI(66),
      rI = iI(12),
      mI = iI(1821),
      EI = iI(1853);

    function gI() {
      const [II, JI] = (0, pI.useState)(mI.x);
      return (0, pI.useEffect)((() => {
        const II = () => {
          JI((0, mI.x)())
        };
        return II(), (0, EI.g)(II)
      }), []), II
    }

    function wI() {
      const {
        clientEscMenuOptions: II
      } = (0, rI.o)(["clientEscMenuOptions"]);
      return null === gI() && II.showChat
    }
  },
  39406: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI,
      g: () => gI
    });
    var pI = iI(66),
      rI = iI(7686),
      mI = iI(114),
      EI = iI(2734);

    function gI(II, JI, iI, EI) {
      (0, pI.useEffect)((() => {
        var pI;
        const gI = (0, rI.e)();
        if (!JI || null === gI || (0, mI.isMobileApp)()) return;
        const wI = null === (pI = II.current) || void 0 === pI ? void 0 : pI.querySelector(iI);
        return wI ? gI(wI, EI) : void 0
      }), [II, JI, iI, EI])
    }

    function wI(II) {
      const JI = (0, pI.useRef)(null);
      return gI(JI, II, ".InvenBody", (0, EI.l)("inventory", (II => null !== II.chest)) ? "chest" : "inventory"), JI
    }
  },
  38988: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      i: () => EI,
      l: () => wI,
      n: () => MI,
      o: () => gI
    });
    var pI = iI(114),
      rI = iI(2428);
    const mI = ".bloxdreplay",
      EI = "application/octet-stream";

    function gI() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${mI}`
    }

    function wI() {
      return !(0, pI.isMobileApp)()
    }

    function MI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gI();
      return (0, rI.e)(new Blob([II], {
        type: EI
      }), JI), JI
    }
  },
  39440: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      i: () => mI
    });
    var pI = iI(12644);
    let rI = {
      open: async () => {
        throw new Error(pI.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function mI(II) {
      rI = II
    }

    function EI() {
      return rI
    }
  },
  12644: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      f: () => MI,
      i: () => uI,
      m: () => wI
    });
    var pI = iI(19);
    const rI = 1500,
      mI = 1e3,
      EI = {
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
      gI = new Set(Object.values(EI).filter((II => "Error" === II.type)).map((II => II.text)));

    function wI(II) {
      return II instanceof Error && gI.has(II.message) ? II.message : void 0
    }

    function MI(II) {
      pI.p.Mx("hideBottomMessage", II.text)
    }

    function uI(II) {
      var JI;
      const iI = null !== (JI = II.timeoutMs) && void 0 !== JI ? JI : "Error" === II.type ? rI : mI;
      pI.p.Mx("showBottomMessage", {
        message: II.text,
        timeoutLength: iI,
        type: II.type
      })
    }
  },
  38920: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      g: () => rI
    });
    var pI = iI(12);

    function rI(II, JI) {
      return II && !JI
    }

    function mI() {
      return rI(pI.d.get("isTouchScreen"), pI.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  7686: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      i: () => rI
    });
    let pI = null;

    function rI(II) {
      pI = II
    }

    function mI() {
      return pI
    }
  },
  38673: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = new Set(["chunkBorders"])
  },
  38668: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      coreDevTools: () => rI,
      devTools: () => mI
    });
    var pI = iI(1689);
    const rI = {
      tools: iI(38673).d,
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
    const mI = new class {
      constructor() {
        this.host = rI
      }
      setHost(II) {
        this.host = null !== II && void 0 !== II ? II : rI
      }
      supports(II) {
        return this.host.tools.has(II)
      }
      downloadScene(II, JI) {
        return this.host.downloadScene(II, JI)
      }
      setAmbientLightIntensity(II) {
        return this.host.setAmbientLightIntensity(II)
      }
      capturePhoto(II, JI, iI) {
        return this.host.capturePhoto(II, JI, iI)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, pI.Q)((() => {
      mI.setHost(rI)
    }))
  },
  39205: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      f: () => uI
    });
    var pI = iI(2129),
      rI = iI(4984),
      mI = iI(5007);

    function EI(II) {
      var JI;
      return {
        ...rI.e.store,
        yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
      }
    }

    function gI(II, JI) {
      II instanceof Promise ? II.then(JI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : JI(II)
    }
    class wI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var JI;
        this.view = II, null === (JI = this.opened) || void 0 === JI || JI.show(II)
      }
      resize(II, JI) {
        var iI;
        this.size = {
          width: II,
          height: JI
        }, null === (iI = this.opened) || void 0 === iI || iI.resize(II, JI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class MI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), gI(II, (II => {
          if (this.closed) II.close();
          else {
            this.opened = II, null !== this.size && II.resize(...this.size);
            for (const [JI, iI] of this.cosmetics) II.setCosmetic(JI, iI);
            null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.parked && II.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, JI;
        return null !== (II = null === (JI = this.opened) || void 0 === JI ? void 0 : JI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, JI) {
        var iI;
        this.cosmetics.set(II, JI), null === (iI = this.opened) || void 0 === iI || iI.setCosmetic(II, JI)
      }
      setNametag(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setNametag(II)
      }
      playEmote(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.playEmote(II)
      }
      setArmour(II) {
        var JI;
        this.armour = II, null === (JI = this.opened) || void 0 === JI || JI.setArmour(II)
      }
      setParked(II) {
        var JI;
        this.parked = II, null === (JI = this.opened) || void 0 === JI || JI.setParked(II)
      }
      setStill(II) {
        var JI;
        this.still = II, null === (JI = this.opened) || void 0 === JI || JI.setStill(II)
      }
      setOrbit(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      setZoom(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setZoom(II)
      }
      async untilDrawn(II) {
        var JI;
        await this.ready, await (null === (JI = this.opened) || void 0 === JI ? void 0 : JI.untilDrawn(II))
      }
      drawWaitState() {
        var II, JI, iI;
        return null === this.opened ? {
          opened: "false"
        } : null !== (II = null === (JI = (iI = this.opened).drawWaitState) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : {}
      }
      cantDraw() {
        var II, JI, iI;
        return null !== (II = null === (JI = this.opened) || void 0 === JI || null === (iI = JI.cantDraw) || void 0 === iI ? void 0 : iI.call(JI)) && void 0 !== II && II
      }
      resize() {
        for (var II, JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        this.size = iI, null === (II = this.opened) || void 0 === II || II.resize(...iI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const uI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(II) {
        return new wI(this.current().openMob(II))
      }
      openPet(II) {
        return new wI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new wI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(II, JI) {
        return new MI(this.current().openCharacter(II, JI))
      }
    };
    (0, mI.e)((() => uI.client()))
  },
  39196: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI.c,
      c: () => EI,
      g: () => pI.f
    });
    var pI = iI(39205);
    class rI {
      constructor(II) {
        this.load = II, this.loaded = null, this.loading = null
      }
      run(II) {
        return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
          throw this.loading = null, II
        })), this.loading.then(II))
      }
    }
    class mI {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(135), iI.e(325), iI.e(259), iI.e(167), iI.e(364), iI.e(220), iI.e(109), iI.e(363), iI.e(127), iI.e(317)]).then((() => iI(45225))))), this.characterScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(211), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(292), iI.e(135), iI.e(325), iI.e(130), iI.e(259), iI.e(167), iI.e(364), iI.e(220), iI.e(109), iI.e(363), iI.e(127), iI.e(219)]).then((() => iI(46239)))))
      }
      openMob(II) {
        return this.mobScene.run((JI => JI.openMobPreview(II)))
      }
      openPet(II) {
        return this.mobScene.run((JI => JI.openPetPreview(II)))
      }
      openMobLineup(II) {
        return this.mobScene.run((JI => JI.openMobLineupPreview(II)))
      }
      openCharacter(II, JI) {
        return this.characterScene.run((iI => iI.openCharacterPreview(II, JI)))
      }
    }

    function EI(II) {
      return pI.f.openMobLineup(II)
    }
    pI.f.setDefaultHost((() => new mI))
  },
  39066: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      f: () => mI
    });
    const pI = new Map;

    function rI(II) {
      var JI;
      return null === II ? null : null !== (JI = pI.get(II)) && void 0 !== JI ? JI : null
    }

    function mI(II, JI) {
      return pI.set(II, JI), () => {
        pI.get(II) === JI && pI.delete(II)
      }
    }
  },
  8096: (II, JI, iI) => {
    function pI(II, JI) {
      return EI(II, JI)
    }

    function rI(II, JI) {
      return EI(mI(II), mI(JI))
    }

    function mI(II) {
      var JI, iI, pI, rI, mI;
      return {
        textureOverrides: null !== (JI = II.textureOverrides) && void 0 !== JI ? JI : {},
        modelOverrides: null !== (iI = II.modelOverrides) && void 0 !== iI ? iI : {},
        skyBoxes: null !== (pI = II.skyBoxes) && void 0 !== pI ? pI : {},
        customCss: null !== (rI = II.customCss) && void 0 !== rI ? rI : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (mI = II.animations) && void 0 !== mI ? mI : {}
      }
    }

    function EI(II, JI) {
      if (II === JI) return !0;
      if ("object" !== typeof II || "object" !== typeof JI || null === II || null === JI || Array.isArray(II) !== Array.isArray(JI)) return !1;
      const iI = II,
        pI = JI,
        rI = Object.keys(iI);
      return rI.length === Object.keys(pI).length && rI.every((II => Object.prototype.hasOwnProperty.call(pI, II) && EI(iI[II], pI[II])))
    }
    iI.d(JI, {
      c: () => rI,
      f: () => pI
    })
  },
  8092: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => gI
    });
    var pI = iI(3070),
      rI = iI(8096);
    let mI = null;

    function EI(II) {
      mI = {
        pack: II.metaData.id === pI.b ? null : II
      }
    }

    function gI(II) {
      return !(null === mI || !(0, rI.f)(mI.pack, II)) && (mI = null, !0)
    }
  },
  39057: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      d: () => EI,
      g: () => MI,
      j: () => wI
    });
    var pI = iI(468);
    const rI = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      mI = {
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

    function EI(II) {
      var JI;
      return null !== (JI = mI[II]) && void 0 !== JI ? JI : {
        translationKey: ""
      }
    }
    const gI = {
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

    function wI(II) {
      return rI.includes(II)
    }

    function MI(II) {
      var JI;
      return !0 === (null === II || void 0 === II || null === (JI = II.customAttributes) || void 0 === JI ? void 0 : JI.cannotEnchant)
    }

    function uI(II) {
      const JI = Math.sin(II / 80),
        iI = II => {
          if (II <= 0) return 0;
          if (II > 1) return 1;
          let JI = 0;
          const iI = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let pI = 0; pI < iI.length; pI++) {
            JI += (pI % 2 === 0 ? 1 : -1) * iI[pI] * Math.pow(II, 2 + pI) / (2 + pI)
          }
          return 72 * JI
        },
        pI = .3 - .78 * JI,
        rI = .5 - .78 * JI,
        mI = .6 - .7 * JI,
        EI = .8 - .6 * JI;
      let gI = iI(pI),
        wI = iI(rI) - gI,
        MI = iI(mI) - wI - gI,
        uI = iI(EI) - MI - wI - gI;
      pI < .041 && (wI /= 1 - gI, MI /= 1 - gI, uI /= 1 - gI, gI = 0), rI < .041 && (gI /= 1 - wI, MI /= 1 - wI, uI /= 1 - wI, wI = 0), mI < .041 && (gI /= 1 - MI, wI /= 1 - MI, uI /= 1 - MI, MI = 0), EI < .041 && (gI /= 1 - uI, wI /= 1 - uI, MI /= 1 - uI, uI = 0);
      return {
        commonProb: gI,
        uncommonProb: wI,
        rareProb: MI,
        epicProb: uI,
        legendaryProb: 1 - (uI + MI + wI + gI)
      }
    }

    function xI(II, JI) {
      const {
        min: iI,
        max: rI
      } = gI[II][JI], mI = pI.d.sampleUniformIntDistribution(iI, rI, "includeMax");
      return {
        ...uI(mI),
        level: mI
      }
    }
  },
  39107: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      g: () => rI
    });
    const pI = "bedwarsQuickBuy",
      rI = ["damage", "protection", "generator"]
  },
  38956: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);