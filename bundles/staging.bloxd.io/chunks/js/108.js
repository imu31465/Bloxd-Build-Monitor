export const id = 108;
export const ids = [108, 280, 281];
export const modules = {
  38717: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      e: () => xD,
      h: () => dD,
      j: () => UD
    });
    var kD = FD(424),
      sD = FD(38720);

    function UD(DD) {
      return Object.entries(DD).sort(((DD, JD) => JD[1] - DD[1]))
    }

    function xD(DD, JD) {
      var FD, kD;
      return null !== (FD = null === JD || void 0 === JD || null === (kD = JD[DD]) || void 0 === kD ? void 0 : kD.icon) && void 0 !== FD ? FD : `${DD} Enchantment`
    }

    function dD(DD, JD) {
      var FD;
      return `${DD}\xa0${null!==(FD=(0,kD.O)(JD))&&void 0!==FD?FD:JD}`
    }

    function uD(DD, JD, FD) {
      const uD = UD(JD),
        pD = (0, kD.Cb)(DD);
      pD.push(DD ? "\n\n" : "\n");
      for (const [kD, sD] of uD) pD.push({
        icon: xD(kD, FD),
        style: {
          fontSize: "1.5rem"
        }
      }), pD.push({
        str: `${dD(kD,sD)}\n`
      });
      pD.push({
        str: "\n"
      });
      for (const [kD, UD] of uD) {
        var zD, jD;
        const DD = xD(kD, FD),
          JD = null !== (zD = null === FD || void 0 === FD || null === (jD = FD[kD]) || void 0 === jD ? void 0 : jD.description) && void 0 !== zD ? zD : (0, sD.f)(kD);
        pD.push({
          icon: DD,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), pD.push({
          str: JD,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), pD.push({
          str: "\n"
        })
      }
      return pD
    }
  },
  38723: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => pD,
      g: () => BD,
      i: () => rD,
      k: () => uD,
      m: () => GD,
      q: () => zD,
      t: () => tD,
      u: () => hD,
      w: () => jD
    });
    var kD = FD(414),
      sD = FD(723),
      UD = FD(424),
      xD = FD(3840),
      dD = FD(38717);

    function uD(DD, JD) {
      var FD;
      let {
        player: kD,
        chestOrCreative: sD
      } = DD;
      var UD;
      return JD < kD.length ? null !== (UD = kD[JD]) && void 0 !== UD ? UD : null : null !== (FD = sD[JD - kD.length]) && void 0 !== FD ? FD : null
    }

    function pD(DD) {
      var JD;
      return null !== (JD = DD.amount) && void 0 !== JD ? JD : 0
    }

    function zD(DD) {
      return 0 === DD.button || void 0 === DD.button
    }

    function jD(DD) {
      return !!DD.shiftKey
    }

    function tD(DD) {
      return "touches" in DD || "touch" === DD.pointerType || "pen" === DD.pointerType
    }
    const eD = new Set,
      yD = 50;

    function hD(DD, JD) {
      var FD;
      const kD = null === (FD = DD[JD]) || void 0 === FD ? void 0 : FD.displayName;
      return (0, sD.B)(kD) ? "string" !== typeof JD ? "" : (!eD.has(JD) && eD.size < yD && (eD.add(JD), console.warn(`No item called "${JD}", so its hover shows the name as given`)), JD) : kD
    }

    function rD(DD, JD, FD) {
      var uD, pD, zD, jD, tD, eD, yD, rD, GD, BD, LD, SD, fD, nD;
      const qD = DD.attributes,
        ID = null !== (uD = null === (pD = JD[DD.name]) || void 0 === pD ? void 0 : pD.rootName) && void 0 !== uD ? uD : DD.name,
        cD = null !== (zD = null !== (jD = qD.customDisplayName) && void 0 !== jD ? jD : null === (tD = JD[DD.name]) || void 0 === tD ? void 0 : tD.displayName) && void 0 !== zD ? zD : hD(JD, ID);
      let CD = cD;
      const ZD = null === (eD = qD.customAttributes) || void 0 === eD ? void 0 : eD.enchantmentTier;
      ZD && (CD = (0, UD.Cb)(cD, {
        colour: UD.xb[ZD]
      }));
      const VD = null !== (yD = null !== (rD = null !== (GD = function(DD, JD) {
        var FD;
        if (void 0 === DD || null !== (FD = JD.customAttributes) && void 0 !== FD && FD.author) return DD;
        const sD = (0, kD.oc)(DD);
        return sD.every((DD => "string" === typeof DD)) ? DD : sD.map((DD => "string" === typeof DD ? DD : {
          icon: DD.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(qD.customDescription, qD)) && void 0 !== GD ? GD : null === (BD = JD[DD.name]) || void 0 === BD ? void 0 : BD.description) && void 0 !== rD ? rD : null === (LD = JD[ID]) || void 0 === LD ? void 0 : LD.description) && void 0 !== yD ? yD : "";
      let bD = VD;
      if (null !== (SD = qD.customAttributes) && void 0 !== SD && SD.enchantments) bD = (0, dD.c)(VD, qD.customAttributes.enchantments, qD.customAttributes.enchantmentData);
      else if (FD[ID]) bD = (0, UD.Cb)(VD), bD.push({
        str: "\n"
      }), bD.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (fD = qD.customAttributes) && void 0 !== fD && fD.mobSettings) {
        var TD, iD;
        const DD = qD.customAttributes.mobSettings;
        var mD, KD;
        if (bD = [], (0, sD.B)(qD.customAttributes.health) || (bD.push({
            str: "\n"
          }), bD.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), bD.push({
            str: " "
          }), bD.push({
            str: qD.customAttributes.health.toString()
          }), (0, sD.B)(DD.maxHealth) || (bD.push({
            str: "/"
          }), bD.push({
            str: DD.maxHealth.toString()
          }))), !(0, sD.B)(DD.attackDamage) && DD.attackDamage > 0 && (bD.push({
            str: "\n"
          }), bD.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), bD.push({
            str: " "
          }), bD.push({
            str: DD.attackDamage.toString()
          })), !(0, sD.B)(DD.secondaryAttackDamage) && DD.secondaryAttackDamage > 0 && (bD.push({
            str: "\n"
          }), bD.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), bD.push({
            str: " "
          }), bD.push({
            str: DD.secondaryAttackDamage.toString()
          })), (0, sD.B)(DD.baseRunningSpeed) || (bD.push({
            str: "\n"
          }), bD.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), bD.push({
            str: " "
          }), bD.push({
            str: DD.baseRunningSpeed.toFixed(2)
          })), "Saddled" === DD.metaInfo) bD.push({
          str: "\n"
        }), bD.push({
          str: {
            translationKey: "general:has"
          }
        }), bD.push({
          str: " "
        }), bD.push({
          icon: null !== (mD = null === (KD = DD.tameInfo) || void 0 === KD ? void 0 : KD.saddleItemName) && void 0 !== mD ? mD : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (bD.push({
            str: "\n"
          }), bD.push({
            str: "\n"
          }), DD.petInfo && null !== (TD = DD.tameInfo) && void 0 !== TD && TD.supportsFriendship) {
          const JD = xD.e.getIconsFromFriendshipPoints(DD.petInfo.friendshipPoints);
          for (const DD of JD) bD.push({
            icon: DD,
            style: {
              fontSize: "1.5em"
            }
          });
          bD.push({
            str: "\n"
          });
          const FD = xD.e.getMobHungerLevel(DD.petInfo.lastFedAt);
          for (const DD of xD.e.hungerLevelIcons[FD]) bD.push({
            icon: DD,
            style: {
              fontSize: "1.5em"
            }
          });
          bD.push({
            str: " "
          }), bD.push({
            str: xD.e.hungerLevelTranslations[FD],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (DD.tameInfo && null !== (iD = DD.tameInfo) && void 0 !== iD && iD.supportsFriendship) {
          var ED, YD;
          let JD = null !== (ED = DD.tameInfo.likedFoods) && void 0 !== ED ? ED : [];
          bD.push({
            str: "\n"
          }), bD.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: xD.e.feedTextColours[xD.e.MobFoodType.Superliked]
            }
          }), bD.push({
            str: " "
          }), null !== (YD = DD.petInfo) && void 0 !== YD && YD.superlikedFoodKnown ? (bD.push({
            icon: DD.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), JD = JD.filter((JD => JD !== DD.petInfo.superlikedFood))) : bD.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), bD.push({
            str: "\n"
          }), bD.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: xD.e.feedTextColours[xD.e.MobFoodType.Liked]
            }
          }), bD.push({
            str: " "
          });
          for (const DD of JD) bD.push({
            icon: DD,
            style: {
              fontSize: "1.5em"
            }
          });
          bD.push({
            str: "\n"
          }), bD.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: xD.e.feedTextColours[xD.e.MobFoodType.Neutral]
            }
          }), bD.push({
            str: " "
          });
          for (const FD of null !== (MD = DD.tameInfo.neutralFoods) && void 0 !== MD ? MD : []) {
            var MD;
            bD.push({
              icon: FD,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          bD.push({
            str: "\n"
          }), bD.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: xD.e.feedTextColours[xD.e.MobFoodType.Disliked]
            }
          }), bD.push({
            str: " "
          });
          for (const FD of null !== (ND = DD.tameInfo.dislikedFoods) && void 0 !== ND ? ND : []) {
            var ND;
            bD.push({
              icon: FD,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        bD.length > 0 ? (bD.shift(), bD.unshift(...(0, UD.Cb)(VD))) : bD = (0, UD.Cb)(VD)
      }
      return {
        name: CD,
        desc: bD,
        fontStyle: null !== (nD = qD.customAttributes) && void 0 !== nD && nD.author ? "italic" : "normal"
      }
    }

    function GD(DD, JD, FD, kD) {
      const sD = uD(DD, FD),
        UD = uD(DD, kD);
      if (!sD) return !1;
      const xD = JD[sD.name].armourReduction,
        dD = JD[UD.name].armourReduction;
      if (dD === xD) {
        var pD, zD, jD, tD;
        const DD = null !== (pD = null === (zD = sD.attributes.customAttributes) || void 0 === zD ? void 0 : zD.enchantmentTier) && void 0 !== pD ? pD : "Tier 0",
          JD = null !== (jD = null === (tD = UD.attributes.customAttributes) || void 0 === tD ? void 0 : tD.enchantmentTier) && void 0 !== jD ? jD : "Tier 0";
        return parseInt(DD.replace("Tier ", "")) >= parseInt(JD.replace("Tier ", ""))
      }
      return xD > dD
    }

    function BD(DD) {
      let JD;
      if ("number" === typeof DD) {
        const FD = document.querySelector(`[data-inven-idx="${DD}"]`);
        if (!FD) return null;
        JD = FD.getBoundingClientRect()
      } else JD = DD.getBoundingClientRect();
      return {
        x: JD.left + JD.width / 2,
        y: JD.top + JD.height / 2
      }
    }
  },
  38470: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => eD,
      d: () => yD,
      f: () => hD
    });
    var kD = FD(1530),
      sD = FD(66),
      UD = FD(38478),
      xD = FD(1710),
      dD = FD(6738),
      uD = FD(4106),
      pD = FD(105),
      zD = FD(2772),
      jD = FD(1875),
      tD = FD(1349);

    function eD(DD) {
      let {
        show: JD,
        onClose: FD
      } = DD;
      const {
        requestedGameNameWithVariation: sD,
        lobbyName: UD,
        shownLobbyName: xD
      } = (0, zD.l)("connectedGame"), eD = (0, uD.d)(sD, UD, !1);
      return pD.featureFlags.canUseInviteLinks && (0, tD.jsx)(dD.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: JD,
        close: FD,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, tD.jsxs)(kD.e, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, tD.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, tD.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, tD.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === eD ? (0, tD.jsx)(jD.c, {}) : eD, (0, tD.jsx)("br", {}), "Lobby Name: ", xD, (0, tD.jsx)("br", {}), (0, tD.jsx)("br", {}), (0, tD.jsx)("br", {}), (0, tD.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, tD.jsx)(yD, {})]
        })
      })
    }

    function yD() {
      var DD;
      const JD = null !== (DD = hD(pD.featureFlags.canUseInviteLinks)) && void 0 !== DD ? DD : "Loading Link...";
      return pD.featureFlags.canUseInviteLinks && (0, tD.jsx)(UD.c, {
        text: JD
      })
    }

    function hD(DD) {
      const [JD, FD] = (0, sD.useState)(null);
      return (0, sD.useEffect)((() => {
        if (!DD) return;
        let JD = !0;
        return (0, xD.t)().then((DD => {
          JD && FD(DD)
        })).catch((DD => {
          console.error("Failed to get invite link:", DD)
        })), () => {
          JD = !1
        }
      }), [DD]), JD
    }
  },
  38277: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => GD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(84),
      dD = FD(38283),
      uD = FD(38268),
      pD = FD(9577),
      zD = FD(5051),
      jD = FD(4850),
      tD = FD(1377),
      eD = FD(38292),
      yD = FD(1127),
      hD = FD(38299),
      rD = FD(1349);

    function GD(DD) {
      let {
        tabs: JD,
        value: FD,
        onChange: kD,
        ariaLabel: GD,
        reselectable: BD,
        rowRef: LD,
        swipeable: SD = !1,
        dropdown: fD = !1
      } = DD;
      const nD = (0, UD.useRef)(null),
        qD = null !== LD && void 0 !== LD ? LD : nD,
        {
          tabs: ID,
          body: cD
        } = (0, UD.useContext)(uD.i);
      (0, pD.h)(cD, SD && null !== ID, (DD => {
        const sD = JD.findIndex((DD => DD.value === FD)),
          UD = JD[sD + DD];
        void 0 !== UD && kD(UD.value)
      }));
      const CD = (0, yD.n)(tD.i) || fD;
      if ((0, eD.c)(qD, {
          attached: null !== ID
        }), (0, UD.useLayoutEffect)((() => {
          const DD = qD.current,
            JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".SegmentedToggleOptionSelected");
          DD && JD && (0, hD.d)(DD, JD, "x")
        }), [FD, ID, qD, CD]), null === ID) return null;
      const ZD = JD.map((DD => ({
        value: DD.value,
        label: (0, rD.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": DD.value,
          children: [(0, rD.jsx)(dD.b, {
            icon: DD.icon
          }), (0, rD.jsx)("span", {
            className: "MenuBarTabLabel",
            children: DD.label
          })]
        }),
        ariaLabel: DD.label
      })));
      return (0, xD.createPortal)((0, rD.jsxs)("div", {
        ref: qD,
        className: sD()({
          MenuBarTabsDropdown: CD,
          MenuBarTabs: !CD
        }),
        children: [CD && (0, rD.jsx)(zD.e, {
          options: ZD,
          value: FD,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: DD => {
            kD(DD.value)
          }
        }), !CD && (0, rD.jsx)(jD.c, {
          options: ZD,
          value: FD,
          padTabs: "2",
          ariaLabel: GD,
          reselectable: BD,
          onChange: kD
        })]
      }), ID)
    }
  },
  38275: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => yD,
      g: () => hD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(38268),
      dD = FD(38277),
      uD = FD(38306),
      pD = FD(38313),
      zD = FD(1377),
      jD = FD(1127),
      tD = FD(38299),
      eD = FD(1349);
    const yD = (0, UD.forwardRef)((function(DD, JD) {
      let {
        className: FD,
        bleed: kD = !1,
        ...UD
      } = DD;
      return (0, eD.jsx)("div", {
        ref: JD,
        className: sD()("FullScreenMenu", {
          FullScreenMenuBleed: kD
        }, FD),
        ...UD
      })
    }));

    function hD(DD) {
      let {
        tabs: JD,
        value: FD,
        onChange: kD,
        ariaLabel: yD,
        reselectable: hD = !1,
        swipeable: rD = !1,
        tabsRef: GD,
        tallTabs: BD = !1,
        children: LD
      } = DD;
      const SD = (0, jD.n)(zD.c);
      (0, xD.l)(!SD);
      const fD = (0, UD.useRef)(null),
        nD = (0, UD.useCallback)((DD => {
          fD.current = DD, null === GD || void 0 === GD || GD(DD)
        }), [GD]);
      return (0, UD.useLayoutEffect)((() => {
        const DD = fD.current,
          JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".ActiveMenuSideBarBodyTab");
        DD && JD && (0, tD.d)(DD, JD, "y")
      }), [FD, SD]), (0, eD.jsxs)("div", {
        className: sD()("TabbedMenu", {
          TabbedMenuTabsInBar: SD
        }),
        children: [SD && (0, eD.jsx)(dD.b, {
          tabs: JD,
          value: FD,
          onChange: kD,
          ariaLabel: yD,
          reselectable: hD,
          swipeable: rD,
          dropdown: !0
        }), !SD && (0, eD.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [(0, eD.jsx)(uD.d, {
            place: "tabs"
          }), (0, eD.jsx)("div", {
            ref: nD,
            className: "TabbedMenuTabs",
            children: (0, eD.jsx)(pD.b, {
              items: JD.map((DD => ({
                id: DD.value,
                title: DD.label,
                icon: DD.icon,
                redDot: !1
              }))),
              selectedItemId: FD,
              ariaLabel: yD,
              onClick: DD => {
                (DD !== FD || hD) && kD(DD)
              },
              tall: BD
            })
          })]
        }), (0, eD.jsx)("div", {
          className: "TabbedMenuContent",
          children: LD
        })]
      })
    }
  },
  38306: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => hD,
      d: () => rD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(18),
      dD = FD(12098),
      uD = FD(1324),
      pD = FD(1339),
      zD = FD(1334),
      jD = FD(1447),
      tD = FD(1788),
      eD = FD(1862),
      yD = FD(1349);

    function hD(DD) {
      let {
        className: JD,
        labelClassName: FD,
        quiet: kD,
        analyticsClick: sD
      } = DD;
      const {
        t: UD
      } = (0, jD.I)();
      return (0, yD.jsx)(eD.S, {
        quiet: kD,
        className: JD,
        analyticsClick: sD,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, dD.e)()
        },
        children: (0, yD.jsxs)("span", {
          className: FD,
          children: [(0, yD.jsx)(tD.e, {
            name: "right-from-bracket"
          }), (0, yD.jsx)("span", {
            className: "LeaveLobbyText",
            children: UD("settingsMenu:exitGame")
          })]
        })
      })
    }
    const rD = (0, kD.memo)((function(DD) {
      let {
        place: JD
      } = DD;
      const {
        gameState: FD
      } = (0, xD.p)(["gameState"]), kD = (0, zD.F)((0, pD.b)((0, uD.h)()));
      return "inGame" !== FD || "page" !== (null === kD || void 0 === kD ? void 0 : kD.kind) ? null : (0, yD.jsx)(hD, {
        quiet: !0,
        className: UD()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === JD,
          MenuPageLeaveOnTabs: "tabs" === JD
        }),
        labelClassName: "MenuPageLeaveLabel",
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, zD.r)(kD).toLowerCase()
        }
      })
    }))
  },
  38657: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => pD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(2772),
      dD = FD(1349);

    function uD(DD) {
      const JD = Math.floor(DD / 3600),
        FD = Math.floor(DD % 3600 / 60),
        kD = Math.floor(DD % 60),
        sD = `${FD.toString().padStart(2,"0")}:${kD.toString().padStart(2,"0")}`;
      return JD > 0 ? `${JD}:${sD}` : sD
    }
    const pD = (0, kD.memo)((function(DD) {
      let {
        className: JD
      } = DD;
      const {
        recording: FD,
        seconds: kD
      } = (0, xD.l)("replayRecorder");
      return FD ? (0, dD.jsxs)("div", {
        className: UD()("RecordingIndicator", JD),
        "data-camera-keeper": "",
        children: [(0, dD.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, dD.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, dD.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: uD(kD)
        })]
      }) : null
    }))
  },
  38975: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1349);
    const xD = 21,
      dD = 2 * Math.PI * xD;

    function uD(DD) {
      let {
        tier: JD,
        state: FD,
        progress: kD,
        size: uD = "large"
      } = DD;
      const pD = sD()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === uD,
        SeasonPassTierNodeLarge: "large" === uD,
        SeasonPassTierNodeReached: "reached" === FD,
        SeasonPassTierNodeEarning: "earning" === FD
      });
      if ("earning" !== FD || "large" === uD) return (0, UD.jsx)("span", {
        className: pD,
        children: (0, UD.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: JD
        })
      });
      const zD = Math.max(0, Math.min(1, kD));
      return (0, UD.jsxs)("span", {
        className: pD,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * zD),
        children: [(0, UD.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, UD.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, UD.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: xD
          }), (0, UD.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: xD,
            strokeDasharray: `${zD*dD} ${dD}`,
            transform: "rotate(-90 28 28)"
          }), (0, UD.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, UD.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: JD
        })]
      })
    }
  },
  7763: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => rD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(7723),
      dD = FD(1875),
      uD = FD(1447),
      pD = FD(5916),
      zD = FD(6033),
      jD = FD(1788),
      tD = FD(5924),
      eD = FD(7772),
      yD = FD(7781),
      hD = FD(1349);

    function rD(DD) {
      let {
        folderName: JD,
        onTexturePackUpdated: sD,
        disabled: rD = !1,
        maxFileSizeMb: GD,
        packOwner: BD
      } = DD;
      const {
        t: LD
      } = (0, uD.I)(), [SD, fD] = (0, kD.useState)(!1), [nD, qD] = (0, kD.useState)(null), [ID, cD] = (0, kD.useState)(null), CD = (0, kD.useRef)(null);
      async function ZD(DD) {
        fD(!0);
        try {
          const JD = await (0, pD.k)(DD);
          if ("customGame" === BD && (0, zD.k)(JD)) return void qD(LD(zD.d));
          if (void 0 !== GD) {
            const DD = JSON.stringify(JD).length / 1048576;
            if (DD > GD) return void qD(LD("customTexturePack:packTooBig", {
              size: DD.toFixed(1),
              max: GD
            }))
          }
          qD(null), cD(null), sD(JD), CD.current = JD,
            function(DD, JD) {
              const kD = DD.modelOverrides;
              kD && Promise.all([FD.e(300), FD.e(299)]).then((() => FD(39096))).then((FD => {
                let {
                  packDisplayName: sD,
                  refusedPackModels: UD,
                  packModelSummary: xD
                } = FD;
                const dD = sD(DD.metaData);
                JD(xD(dD, UD(dD, kD, !1)))
              })).catch((DD => {
                console.error("Checking the texture pack's models failed:", DD)
              }))
            }(JD, (DD => {
              CD.current === JD && cD(DD)
            }))
        } catch (JD) {
          if (JD instanceof tD.d) {
            const DD = "customTexturePack:invalidPack" !== JD.translationKey || (0, yD.f)() ? JD.translationKey : "customTexturePack:invalidPackZip";
            qD((0, eD.f)(LD, DD, JD.params))
          } else console.error("Couldn't read the texture pack", JD), qD(LD("customTexturePack:errorTitle"))
        } finally {
          fD(!1)
        }
      }
      const {
        getRootProps: VD,
        getInputProps: bD,
        isDragActive: TD,
        open: iD
      } = (0, xD.d)({
        onDrop: ZD,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: rD
      });
      return (0, hD.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, hD.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [LD("settingsMenu:customTextureWarning"), ".", (0, hD.jsx)("br", {}), LD("settingsMenu:viewDocumentation"), ":", " ", (0, hD.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), nD && (0, hD.jsxs)("div", {
          className: "CustomTextureError",
          children: [LD("general:error"), ": ", nD]
        }), ID && (0, hD.jsx)("div", {
          className: "CustomTextureError",
          children: ID
        }), (0, hD.jsxs)("div", {
          ...VD({
            className: UD()("CustomTextureFolderUpload", {
              ActiveDrag: TD,
              Disabled: rD
            })
          }),
          children: [(0, hD.jsx)("input", {
            ...bD({
              webkitdirectory: "true"
            })
          }), SD && (0, hD.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, hD.jsx)(dD.c, {})
          }), !SD && !TD && JD && (0, hD.jsxs)(hD.Fragment, {
            children: [(0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, hD.jsx)(jD.e, {
                name: "folder-image"
              })
            }), (0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: JD
            })]
          }), !SD && (TD || !JD) && (0, hD.jsxs)(hD.Fragment, {
            children: [(0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, hD.jsx)(jD.e, {
                name: "up-from-bracket"
              })
            }), (0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: LD((0, yD.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !SD && (0, hD.jsx)(yD.e, {
            disabled: rD,
            openFolderPicker: iD,
            onFiles: DD => {
              ZD(DD)
            }
          })]
        })]
      })
    }
  },
  7781: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      f: () => pD
    });
    var kD = FD(66),
      sD = FD(1862),
      UD = FD(1447),
      xD = FD(105),
      dD = FD(5864),
      uD = FD(1349);

    function pD() {
      return !(0, xD.isMobile)()
    }

    function zD(DD) {
      let {
        disabled: JD,
        openFolderPicker: FD,
        onFiles: xD
      } = DD;
      const {
        t: zD
      } = (0, UD.I)(), jD = (0, kD.useRef)(null);
      return (0, uD.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, uD.jsx)("input", {
          ref: jD,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(DD) {
            const JD = Array.from(DD.target.files);
            DD.target.value = "", xD(JD)
          }
        }), pD() && (0, uD.jsx)(sD.h, {
          disabled: JD,
          onClick: FD,
          children: zD("general:chooseFolder")
        }), (0, uD.jsx)(sD.h, {
          disabled: JD,
          onClick: () => {
            (0, dD.e)(jD.current)
          },
          children: zD("general:chooseZip")
        })]
      })
    }
  },
  7757: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      g: () => rD
    });
    var kD = FD(5916),
      sD = FD(3047),
      UD = FD(66),
      xD = FD(1319),
      dD = FD.n(xD),
      uD = FD(1530),
      pD = FD(1875),
      zD = FD(5913),
      jD = FD(1748),
      tD = FD(7763),
      eD = FD(7784),
      yD = FD(1349);

    function hD() {
      var DD;
      const [, JD] = (0, UD.useReducer)((DD => DD + 1), 0);

      function FD(DD) {
        zD.c.setFromJson(DD, "player");
        const FD = zD.c.saveTexturePack(),
          kD = zD.c.toJson();
        FD.then((DD => {
          DD && (0, eD.d)(kD)
        })), JD()
      }
      async function xD(DD) {
        if (zD.c.getId() !== DD.metaData.id) {
          if (zD.c.getId() === sD.p.CUSTOM && zD.c.getFromFolderName()) {
            const DD = jD.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await DD.getResult()) return
          }
          FD(DD)
        }
      }
      const dD = kD.c,
        uD = [dD, ...Object.values(sD.p).filter((DD => DD !== dD))];
      return (0, yD.jsx)(yD.Fragment, {
        children: (0, yD.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, yD.jsx)("div", {
            className: "TexturePackList",
            children: uD.map((DD => (0, yD.jsx)(rD, {
              id: DD,
              isSelected: DD === zD.c.getId(),
              setSelected: xD
            }, DD)))
          }), zD.c.getId() === sD.p.CUSTOM && (0, yD.jsx)(tD.d, {
            folderName: null !== (DD = zD.c.getFromFolderName()) && void 0 !== DD ? DD : null,
            onTexturePackUpdated: function(DD) {
              FD(DD)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function rD(DD) {
      let {
        id: JD,
        isSelected: FD,
        setSelected: xD,
        disabled: zD = !1
      } = DD;
      const [jD, tD] = (0, UD.useState)(!0), [eD, hD] = (0, UD.useState)(""), [rD, GD] = (0, UD.useState)(""), [BD, LD] = (0, UD.useState)(""), SD = (0, UD.useRef)({});
      return (0, UD.useEffect)((() => {
        (0, kD.j)(JD).then((DD => {
          var JD;
          DD && (SD.current = DD, tD(!1), hD(SD.current.metaData.name), GD(SD.current.metaData.author), LD(null !== (JD = SD.current.metaData.previewImage) && void 0 !== JD ? JD : ""))
        })).catch((DD => {
          console.warn(`Failed to fetch texture pack ${JD}`, DD)
        }))
      }), [JD]), (0, yD.jsxs)(uD.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": zD || void 0,
        className: dD()("TexturePack", {
          Selected: FD,
          Custom: JD === sD.p.CUSTOM,
          Disabled: zD
        }),
        onClick: () => {
          jD || zD || xD(SD.current)
        },
        children: [(0, yD.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: BD ? `url(${BD})` : void 0
          }
        }), jD && (0, yD.jsx)("div", {
          className: "TexturePackName",
          children: (0, yD.jsx)(pD.c, {})
        }), !jD && eD && (0, yD.jsx)("div", {
          className: "TexturePackName",
          children: eD
        }), !jD && rD && (0, yD.jsx)("div", {
          className: "TexturePackAuthor",
          children: rD
        })]
      })
    }
  },
  7772: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      d: () => xD,
      f: () => UD
    });
    var kD = FD(5579);
    const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];

    function UD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kD = {};
      for (const sD in FD) kD[sD] = `\0${sD}\0`;
      return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
    }

    function xD(DD) {
      return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
    }

    function dD(DD) {
      const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
      if (0 === JD.size) return [];
      const FD = zD([...JD.values()]);
      return 0 === FD[0].length ? [] : FD
    }

    function uD(DD) {
      return sD.map((JD => JD(DD)))
    }
    const pD = sD.map((DD => new Set(kD.e.map(DD)).size));

    function zD(DD) {
      const JD = sD.map((JD => new Set(DD.map(JD)))),
        FD = JD.reduce(((DD, JD) => DD * JD.size), 1),
        kD = JD.every(((DD, JD) => 1 === DD.size || DD.size === pD[JD]));
      if (FD === DD.length && kD) return [sD.filter(((DD, FD) => 1 === JD[FD].size)).map((JD => JD(DD[0])))];
      let UD = null;
      for (let xD = 0; xD < sD.length; xD++) {
        if (1 === JD[xD].size) continue;
        const FD = jD(DD, sD[xD]).flatMap(zD);
        (null === UD || FD.length < UD.length) && (UD = FD)
      }
      return UD
    }

    function jD(DD, JD) {
      const FD = new Map;
      for (const sD of DD) {
        var kD;
        const DD = JD(sD);
        FD.set(DD, [...null !== (kD = FD.get(DD)) && void 0 !== kD ? kD : [], sD])
      }
      return [...FD.values()]
    }
  },
  38478: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD
    });
    var kD = FD(5199),
      sD = FD(1447),
      UD = FD(5229),
      xD = FD(1862),
      dD = FD(1349);

    function uD(DD) {
      let {
        text: JD,
        shareLabel: FD
      } = DD;
      const {
        t: uD
      } = (0, sD.I)(), [pD, zD] = (0, UD.g)(), jD = void 0 !== FD && (0, UD.c)();
      return (0, dD.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, dD.jsx)("div", {
          className: "CopyTextRowText",
          children: JD
        }), (0, dD.jsx)(xD.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            jD ? (0, UD.f)(JD, {
              useShareSheet: !0,
              onOutcome: DD => {
                "copied" === DD && zD()
              }
            }) : ((0, kD.j)(JD).catch((DD => {
              console.error("Failed to copy text:", DD)
            })), zD())
          },
          disabled: pD,
          children: pD ? uD("general:copied") : jD ? FD : uD("general:copy")
        })]
      })
    }
  },
  38313: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1788),
      xD = FD(2894),
      dD = FD(1862),
      uD = FD(38283),
      pD = FD(1349);

    function zD(DD) {
      let {
        items: JD,
        link: FD,
        onClick: kD,
        selectedItemId: zD,
        padStartsOnTab: jD = !0,
        ariaLabel: tD,
        tall: eD = !1
      } = DD;
      return (0, pD.jsxs)("div", {
        className: sD()("MenuSideBarBody", {
          MenuSideBarBodyTall: eD
        }),
        "data-pad-tabs": "2",
        children: [(0, pD.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": tD,
          children: JD.map((DD => (0, pD.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": DD.id,
            "data-pad-selected": zD === DD.id ? "true" : void 0,
            "data-pad-default-focus": jD && zD === DD.id || void 0,
            "aria-pressed": zD === DD.id,
            className: sD()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: zD === DD.id
            }),
            onMouseDown: dD.eb,
            onClick: () => {
              kD(DD.id)
            },
            children: [void 0 !== DD.icon && (0, pD.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, pD.jsx)(uD.b, {
                icon: DD.icon
              })
            }), (0, pD.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: DD.title
            }), DD.redDot && (0, pD.jsx)(xD.d, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, DD.id)))
        }), FD && (0, pD.jsxs)("div", {
          ...(0, dD.gb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: FD.onClick,
          children: [(0, pD.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, pD.jsx)(UD.e, {
              name: FD.faIcon
            })
          }), (0, pD.jsx)("div", {
            children: FD.title
          }), (0, pD.jsx)(UD.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  9440: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD
    });
    var kD = FD(66),
      sD = FD(27);

    function UD(DD, JD) {
      var FD;
      const [UD, xD] = (0, kD.useState)(null !== (FD = sD.h.getItem(DD)) && void 0 !== FD ? FD : JD);
      return [UD, JD => {
        sD.h.setItem(DD, JD), xD(JD)
      }]
    }
  },
  38292: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    var kD = FD(66);

    function sD(DD) {
      let {
        attached: JD = !0,
        onWheel: FD
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const sD = (0, kD.useRef)(FD);
      sD.current = FD, (0, kD.useEffect)((() => {
        if (!JD) return;
        const FD = DD.current;

        function kD(DD) {
          var JD;
          null === (JD = sD.current) || void 0 === JD || JD.call(sD), Math.abs(DD.deltaY) <= Math.abs(DD.deltaX) || FD.scrollWidth <= FD.clientWidth || (DD.preventDefault(), FD.scrollLeft += DD.deltaY)
        }
        return FD.addEventListener("wheel", kD, {
          passive: !1
        }), () => {
          FD.removeEventListener("wheel", kD)
        }
      }), [DD, JD])
    }
  },
  38767: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      h: () => jD
    });
    var kD = FD(11994),
      sD = FD(22),
      UD = FD(1855),
      xD = FD(38736),
      dD = FD(38756);
    const uD = "bedwarsShopKey";
    let pD = null;

    function zD(DD, JD) {
      const FD = (0, dD.D)(DD, (DD => (0, xD.f)(JD, DD, (0, kD.d)(DD, null))));
      JSON.stringify(FD) !== JSON.stringify(pD) && (pD = FD, sD.h.zj(uD, FD, !0))
    }

    function jD() {
      return (0, UD.i)(uD, pD)
    }
  },
  38756: (DD, JD, FD) => {
    FD.d(JD, {
      D: () => CD,
      G: () => SD,
      K: () => LD,
      N: () => GD,
      c: () => hD,
      g: () => uD,
      k: () => jD,
      m: () => fD,
      p: () => tD,
      r: () => BD,
      t: () => zD,
      v: () => pD,
      y: () => qD,
      z: () => rD
    });
    var kD = FD(38759),
      sD = FD(38736),
      UD = FD(1377);
    const xD = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      dD = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function uD(DD, JD) {
      return (0, UD.i)(DD, JD) ? "upright" : (0, UD.e)(DD, JD) ? "phone" : "wide"
    }

    function pD(DD) {
      return null === DD || "recycle" === DD
    }

    function zD(DD) {
      return Object.keys(DD).some((JD => !!DD[JD].bedwars))
    }

    function jD(DD) {
      const JD = [],
        FD = [];
      for (const kD of (0, sD.o)(DD)) {
        const sD = DD[kD].bedwars;
        sD ? JD.push({
          categoryKey: kD,
          tab: sD.tab
        }) : FD.push({
          categoryKey: kD,
          tab: null
        })
      }
      return [...JD, ...FD]
    }

    function tD(DD) {
      return jD(DD).map((DD => {
        let {
          categoryKey: JD
        } = DD;
        return JD
      }))
    }

    function eD(DD, JD) {
      var FD, kD;
      return null !== (FD = null === (kD = jD(DD).find((DD => {
        let {
          tab: FD
        } = DD;
        return JD(FD)
      }))) || void 0 === kD ? void 0 : kD.categoryKey) && void 0 !== FD ? FD : null
    }

    function yD(DD) {
      for (const FD in DD) {
        var JD;
        const kD = null === (JD = DD[FD].bedwars) || void 0 === JD ? void 0 : JD.grid;
        if (kD) return kD
      }
      return null
    }

    function hD(DD, JD) {
      const FD = yD(DD);
      return FD ? "upright" === JD ? {
        ...dD,
        columns: FD.uprightColumns,
        fullTiles: !0
      } : "phone" === JD ? {
        columns: FD.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...xD,
        columns: FD.columns
      } : "upright" === JD ? dD : xD
    }

    function rD(DD, JD) {
      const FD = function(DD, JD) {
        let {
          columns: FD
        } = JD, kD = 1;
        for (const {
            categoryKey: sD,
            tab: UD
          }
          of jD(DD)) {
          if (pD(UD)) continue;
          const JD = DD[sD].items,
            xD = Math.ceil(SD(JD).length / FD);
          kD = Math.max(kD, fD(JD).length > 0 ? xD + 1 : xD)
        }
        return kD
      }(DD, JD);
      return yD(DD) ? {
        rows: JD.maxRows,
        scrolls: JD.fullTiles || FD > JD.maxRows
      } : {
        rows: Math.min(JD.maxRows, FD),
        scrolls: FD > JD.maxRows
      }
    }

    function GD(DD, JD, FD) {
      var kD;
      const sD = yD(DD);
      return "upright" === FD && sD && null !== (kD = DD[JD].bedwars) && void 0 !== kD && kD.transposeUpright ? sD.columns : null
    }

    function BD(DD) {
      return Object.values(DD).some((DD => {
        var JD;
        return void 0 !== (null === (JD = DD.bedwars) || void 0 === JD ? void 0 : JD.chipIn)
      }))
    }

    function LD(DD, JD) {
      const FD = DD.bedwars;
      return null !== FD && void 0 !== FD && FD.lost ? "lost" : !1 === DD.canBuy || null !== FD && void 0 !== FD && FD.tiers && FD.tiers.owned >= FD.tiers.total ? "done" : JD ? "buy" : "short"
    }

    function SD(DD) {
      return (0, sD.o)(DD).filter((JD => {
        var FD;
        return !(null !== (FD = DD[JD].bedwars) && void 0 !== FD && FD.board)
      }))
    }

    function fD(DD) {
      const JD = [];
      for (const sD of kD.g)
        for (const kD in DD) {
          var FD;
          (null === (FD = DD[kD].bedwars) || void 0 === FD ? void 0 : FD.board) === sD && JD.push({
            stat: sD,
            itemKey: kD
          })
        }
      return JD
    }
    const nD = ["quickBuy", "luckyBlocks"];

    function qD(DD) {
      return null !== DD && nD.includes(DD)
    }

    function ID(DD) {
      var JD;
      return null !== (JD = eD(DD, qD)) && void 0 !== JD ? JD : eD(DD, (DD => "upgrades" === DD))
    }

    function cD(DD, JD) {
      const FD = eD(DD, qD);
      return null !== FD && Object.values(DD[FD].items).some(JD)
    }

    function CD(DD, JD) {
      return zD(DD) ? {
        opens: ID(DD),
        goldDot: cD(DD, JD)
      } : null
    }
  },
  38617: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => hD,
      g: () => yD
    });
    FD(38623);
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(38592);

    function dD(DD, JD) {
      return Math.max(1, Math.round(DD * JD))
    }

    function uD(DD, JD) {
      const FD = JD * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        kD = function(DD, JD) {
          if (DD.lines) return dD(DD.lineThickness, JD) % 2;
          if (DD.dot) return dD(DD.dotSize, JD) % 2;
          return pD(DD, JD) % 2
        }(DD, JD),
        sD = zD(DD.lineThickness * FD, kD),
        UD = dD(DD.lineLength, FD),
        xD = Math.round(DD.gap * FD),
        uD = DD.outline > 0 ? dD(DD.outline, FD) : 0,
        tD = [];
      if (DD.lines && (tD.push({
          x: sD + xD,
          y: 0,
          w: UD,
          h: sD,
          arm: "right"
        }), tD.push({
          x: -xD - UD,
          y: 0,
          w: UD,
          h: sD,
          arm: "left"
        }), tD.push({
          x: 0,
          y: sD + xD,
          w: sD,
          h: UD,
          arm: "down"
        }), DD.tStyle || tD.push({
          x: 0,
          y: -xD - UD,
          w: sD,
          h: UD,
          arm: "up"
        }), 0 === xD && tD.push({
          x: 0,
          y: 0,
          w: sD,
          h: sD
        })), DD.dot) {
        const JD = zD(DD.dotSize * FD, kD),
          UD = DD.lines && 0 === xD && DD.dotSize > DD.lineThickness ? Math.max(JD, sD + 2) : JD,
          dD = (sD - UD) / 2;
        tD.push({
          x: dD,
          y: dD,
          w: UD,
          h: UD
        })
      }
      const eD = tD.map((DD => ({
        ...DD,
        x: DD.x - uD,
        y: DD.y - uD,
        w: DD.w + 2 * uD,
        h: DD.h + 2 * uD
      })));
      let yD = null,
        hD = null;
      if (DD.circle) {
        const JD = dD(DD.circleThickness, FD),
          UD = function(DD, JD) {
            return DD + (DD % 2 === JD ? 0 : 1)
          }(pD(DD, FD), kD),
          xD = (sD - UD) / 2;
        yD = jD(xD, UD, JD), uD > 0 && (hD = jD(xD - uD, UD + 2 * uD, JD + 2 * uD))
      }
      return {
        cell: sD,
        fills: tD,
        outlines: uD > 0 ? eD : [],
        ring: yD,
        ringOutline: hD
      }
    }

    function pD(DD, JD) {
      return Math.round(DD.circleRadius * JD * 2 + dD(DD.circleThickness, JD))
    }

    function zD(DD, JD) {
      return Math.max(2 - JD, 2 * Math.round((DD - JD) / 2) + JD)
    }

    function jD(DD, JD, FD) {
      const kD = 2 * FD >= JD - 1;
      return {
        x: DD,
        y: DD,
        size: JD,
        border: Math.min(FD, Math.floor(JD / 2)),
        filled: kD
      }
    }
    var tD = FD(1349);
    const eD = 1.4;

    function yD(DD, JD) {
      return DD && JD ? `scale(${eD})` : "scale(1)"
    }

    function hD(DD) {
      return "classic" === DD.settings.style ? (0, tD.jsx)(BD, {
        ...DD
      }) : (0, tD.jsx)(cD, {
        ...DD
      })
    }
    const rD = .125;

    function GD(DD, JD) {
      const FD = {};
      if (DD.color !== xD.e.color && (FD.color = (0, xD.j)(DD.color)), DD.opacity !== xD.e.opacity && (FD.opacity = DD.opacity / 100), DD.outline !== xD.e.outline || DD.outlineColor !== xD.e.outlineColor) {
        const JD = DD.outline,
          kD = (0, xD.j)(DD.outlineColor);
        FD.textShadow = JD > 0 ? `-${JD}px 0 ${kD}, 0 ${JD}px ${kD}, ${JD}px 0 ${kD}, 0 -${JD}px ${kD}` : "none"
      }
      if (DD.size !== xD.e.size) {
        const kD = DD.size / 100;
        FD.fontSize = JD ? `calc(max(1.3rem, 18px) * ${kD})` : `calc(1.3rem * ${kD})`, FD.marginTop = `-${rD}em`, FD.transformOrigin = `50% calc(50% + ${rD}em)`
      }
      return FD
    }

    function BD(DD) {
      let {
        settings: JD,
        touch: FD,
        inPreview: kD,
        inEditor: UD,
        pressed: xD = !1,
        pressRef: dD
      } = DD;
      return (0, tD.jsx)("div", {
        className: sD()("Crosshair", {
          Touch: FD,
          CrosshairInPreview: kD,
          CrosshairInEditor: UD || kD
        }),
        ref: dD,
        style: {
          transform: yD(xD, JD.growOnClick),
          ...GD(JD, FD)
        },
        children: "+"
      })
    }

    function LD(DD, JD) {
      return DD / JD + "px"
    }

    function SD(DD, JD, FD, kD) {
      return {
        ...qD(DD, JD, FD),
        width: LD(DD.w, FD),
        height: LD(DD.h, FD),
        background: kD
      }
    }

    function fD(DD, JD, FD) {
      return {
        left: LD(DD.x, JD),
        top: LD(DD.y, JD),
        width: LD(DD.size, JD),
        height: LD(DD.size, JD),
        borderWidth: LD(DD.border, JD),
        borderColor: FD,
        background: DD.filled ? FD : void 0
      }
    }
    const nD = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function qD(DD, JD, FD) {
      const [kD, sD] = DD.arm ? nD[DD.arm] : [0, 0], UD = Math.round(JD * FD);
      return {
        left: LD(DD.x + kD * UD, FD),
        top: LD(DD.y + sD * UD, FD)
      }
    }

    function ID(DD) {
      return DD.arm ? {
        "data-arm": DD.arm,
        "data-x": DD.x,
        "data-y": DD.y
      } : {}
    }

    function cD(DD) {
      let {
        settings: JD,
        inPreview: FD,
        inEditor: kD,
        pressed: dD = !1,
        spread: pD,
        spreadRef: zD
      } = DD;
      const jD = (0, UD.useRef)(null),
        {
          box: yD,
          dpr: hD
        } = function(DD) {
          const [JD, FD] = (0, UD.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, UD.useLayoutEffect)((() => {
            const JD = DD.current;
            if (!JD) return;
            const kD = () => {
              const DD = JD.getBoundingClientRect(),
                kD = window.devicePixelRatio || 1;
              FD((JD => JD.dpr === kD && JD.box.left === DD.left && JD.box.top === DD.top && JD.box.width === DD.width && JD.box.height === DD.height ? JD : {
                box: {
                  left: DD.left,
                  top: DD.top,
                  width: DD.width,
                  height: DD.height
                },
                dpr: kD
              }))
            };
            kD();
            const sD = new ResizeObserver(kD);
            return sD.observe(JD), window.addEventListener("resize", kD), window.addEventListener("scroll", kD, !0), () => {
              sD.disconnect(), window.removeEventListener("resize", kD), window.removeEventListener("scroll", kD, !0)
            }
          }), [DD]), JD
        }(jD),
        rD = (0, UD.useRef)(hD);
      rD.current = hD;
      const GD = uD(JD, hD, dD && JD.growOnClick ? eD : 1),
        BD = function(DD, JD, FD) {
          const kD = Math.round((DD.left + DD.width / 2) * FD - JD / 2),
            sD = Math.round((DD.top + DD.height / 2) * FD - JD / 2);
          return {
            x: kD / FD - DD.left,
            y: sD / FD - DD.top
          }
        }(yD, GD.cell, hD),
        LD = (0, xD.j)(JD.color),
        nD = (0, xD.j)(JD.outlineColor),
        cD = (0, UD.useRef)(0);
      (0, UD.useLayoutEffect)((() => {
        if (zD) return zD.current = DD => {
          var JD;
          cD.current = DD, null === (JD = jD.current) || void 0 === JD || JD.querySelectorAll("[data-arm]").forEach((JD => {
            Object.assign(JD.style, qD(function(DD) {
              return {
                x: Number(DD.dataset.x),
                y: Number(DD.dataset.y),
                arm: DD.dataset.arm
              }
            }(JD), DD, rD.current))
          }))
        }, () => {
          zD.current = null
        }
      }), [zD]);
      const CD = null !== pD && void 0 !== pD ? pD : cD.current;
      return (0, tD.jsx)("div", {
        ref: jD,
        className: sD()("CrosshairShapes", {
          CrosshairInPreview: FD,
          CrosshairInEditor: kD || FD,
          CrosshairSpreads: void 0 !== zD
        }),
        children: (0, tD.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: BD.x,
            top: BD.y,
            opacity: JD.opacity / 100
          },
          children: (0, tD.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [GD.ringOutline && (0, tD.jsx)("div", {
              className: "CrosshairRing",
              style: fD(GD.ringOutline, hD, nD)
            }), GD.outlines.map(((DD, JD) => (0, tD.jsx)("div", {
              className: "CrosshairPart",
              ...ID(DD),
              style: SD(DD, CD, hD, nD)
            }, `o${JD}`))), GD.ring && (0, tD.jsx)("div", {
              className: "CrosshairRing",
              style: fD(GD.ring, hD, LD)
            }), GD.fills.map(((DD, JD) => (0, tD.jsx)("div", {
              className: "CrosshairPart",
              ...ID(DD),
              style: SD(DD, CD, hD, LD)
            }, `f${JD}`)))]
          })
        })
      })
    }
  },
  38644: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      f: () => rD,
      g: () => hD
    });
    var kD = FD(38592);
    const sD = "XH1-",
      UD = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      xD = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      dD = ["color", "outlineColor"],
      uD = 1 + 3 * dD.length + xD.length + 1,
      pD = Math.ceil(8 * uD / Math.log2(62)),
      zD = sD.length + pD;

    function jD(DD) {
      let JD = 90;
      for (const FD of DD) JD = 31 * JD + FD & 255;
      return JD
    }
    const tD = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      eD = BigInt(tD.length);

    function yD(DD, JD) {
      let FD = 0n;
      for (const sD of DD) {
        const DD = tD.indexOf(sD);
        if (DD < 0) return null;
        FD = FD * eD + BigInt(DD)
      }
      if (FD >> BigInt(8 * JD) !== 0n) return null;
      const kD = [];
      for (let sD = 0; sD < JD; sD++) kD.unshift(Number(0xffn & FD)), FD >>= 8n;
      return kD
    }

    function hD(DD) {
      let JD = "shapes" === DD.style ? 1 : 0;
      UD.forEach(((FD, kD) => {
        DD[FD] && (JD |= 1 << kD + 1)
      }));
      const FD = [JD];
      for (const sD of dD) {
        const JD = (0, kD.f)(sD, DD[sD]);
        FD.push(JD >> 16 & 255, JD >> 8 & 255, 255 & JD)
      }
      for (const sD of xD) {
        const {
          min: JD,
          step: UD
        } = kD.d[sD];
        FD.push(Math.round(((0, kD.f)(sD, DD[sD]) - JD) / UD))
      }
      return FD.push(jD(FD)), sD + function(DD, JD) {
        let FD = 0n;
        for (const sD of DD) FD = FD << 8n | BigInt(sD);
        let kD = "";
        for (let sD = 0; sD < JD; sD++) kD = tD[Number(FD % eD)] + kD, FD /= eD;
        return kD
      }(FD, pD)
    }

    function rD(DD) {
      for (const JD of DD.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${pD}})`, "gi"))) {
        const DD = GD(yD(JD[1], uD));
        if (DD) return DD
      }
      return null
    }

    function GD(DD) {
      if (!DD || DD.length !== uD || jD(DD.slice(0, -1)) !== DD[DD.length - 1]) return null;
      const JD = DD[0],
        FD = {
          ...kD.e,
          style: 1 & JD ? "shapes" : "classic"
        };
      UD.forEach(((DD, kD) => {
        FD[DD] = 0 !== (JD & 1 << kD + 1)
      }));
      let sD = 1;
      for (const kD of dD) FD[kD] = DD[sD] << 16 | DD[sD + 1] << 8 | DD[sD + 2], sD += 3;
      for (const UD of xD) {
        const {
          min: JD,
          step: xD
        } = kD.d[UD];
        FD[UD] = (0, kD.f)(UD, JD + DD[sD] * xD), sD++
      }
      return FD
    }
  },
  38592: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD,
      e: () => sD,
      f: () => UD,
      j: () => pD,
      m: () => uD,
      n: () => zD,
      o: () => dD,
      q: () => xD
    });
    const kD = {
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
      sD = Object.freeze({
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

    function UD(DD, JD) {
      var FD;
      const {
        min: UD,
        max: xD,
        step: dD
      } = kD[DD];
      if (!Number.isFinite(JD)) return sD[DD];
      const uD = (null !== (FD = String(dD).split(".")[1]) && void 0 !== FD ? FD : "").length,
        pD = Number((Math.round(JD / dD) * dD).toFixed(uD));
      return Math.min(xD, Math.max(UD, pD))
    }

    function xD(DD, JD, FD) {
      const kD = "number" === typeof FD ? UD(JD, FD) : FD;
      return {
        ...DD,
        [JD]: kD
      }
    }

    function dD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(sD).every((kD => FD.includes(kD) || DD[kD] === JD[kD]))
    }

    function uD(DD) {
      return dD(DD, sD)
    }

    function pD(DD) {
      return `#${DD.toString(16).padStart(6,"0")}`
    }

    function zD(DD) {
      const JD = /^#?([0-9a-f]{6})$/i.exec(DD.trim());
      return JD ? parseInt(JD[1], 16) : null
    }
  },
  38652: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      f: () => jD,
      g: () => tD,
      k: () => eD
    });
    var kD = FD(66),
      sD = FD(27),
      UD = FD(38644),
      xD = FD(38592);
    const dD = "crosshairCode";
    let uD = null;
    const pD = new Set;

    function zD() {
      if (null === uD) {
        var DD;
        const JD = sD.h.getItem(dD);
        uD = null !== (DD = "string" === typeof JD ? (0, UD.f)(JD) : null) && void 0 !== DD ? DD : xD.e
      }
      return uD
    }

    function jD(DD) {
      uD = DD, (0, xD.m)(DD) ? sD.h.removeItem(dD) : sD.h.setItem(dD, (0, UD.g)(DD));
      for (const JD of pD) JD()
    }

    function tD(DD) {
      return pD.add(DD), () => {
        pD.delete(DD)
      }
    }

    function eD() {
      const [DD, JD] = (0, kD.useState)(zD);
      return (0, kD.useEffect)((() => {
        const DD = () => {
          JD(zD())
        };
        return DD(), tD(DD)
      }), []), DD
    }
  },
  38268: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      e: () => dD,
      i: () => UD,
      l: () => uD
    });
    var kD = FD(66),
      sD = FD(84);
    const UD = (0, kD.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      xD = (0, kD.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function dD(DD) {
      let {
        children: JD
      } = DD;
      const FD = (0, kD.useContext)(UD).page;
      return null === FD ? null : (0, sD.createPortal)(JD, FD)
    }

    function uD(DD) {
      const JD = (0, kD.useContext)(xD);
      (0, kD.useLayoutEffect)((() => {
        if (DD) return JD((DD => DD + 1)), () => {
          JD((DD => DD - 1))
        }
      }), [DD, JD])
    }
  },
  38283: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD
    });
    var kD = FD(1788),
      sD = FD(1349);

    function UD(DD) {
      let {
        icon: JD
      } = DD;
      return "string" === typeof JD ? (0, sD.jsx)(kD.e, {
        name: JD
      }) : (0, sD.jsx)(JD, {})
    }
  },
  38503: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      g: () => kD
    });
    const kD = "image/jpeg",
      sD = "jpg"
  },
  38511: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD,
      e: () => pD,
      i: () => zD
    });
    var kD = FD(2235),
      sD = FD(5965),
      UD = FD(105),
      xD = FD(2493),
      dD = FD(38503);

    function uD() {
      return !(0, UD.isMobileApp)() || kD.appBridge.supports("photos")
    }
    async function pD(DD) {
      var JD, FD;
      if ((0, UD.isMobileApp)()) {
        const {
          saved: JD
        } = await kD.appBridge.request("photos.save", {
          data: await (0, sD.d)(DD),
          mimeType: dD.g
        });
        return JD ? "saved" : "denied"
      }
      return (0, UD.isIOS)() && null !== (JD = (FD = navigator).canShare) && void 0 !== JD && JD.call(FD, {
        files: [DD]
      }) ? zD(DD) : ((0, xD.c)(DD, DD.name), "saved")
    }
    async function zD(DD) {
      try {
        return await navigator.share({
          files: [DD]
        }), "shared"
      } catch (JD) {
        if (JD instanceof DOMException && "AbortError" === JD.name) return "yD";
        if (JD instanceof DOMException && "NotAllowedError" === JD.name) return "needsTap";
        throw JD
      }
    }
  },
  38497: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => yD,
      h: () => hD,
      j: () => rD,
      m: () => GD
    });
    var kD = FD(18),
      sD = FD(38320),
      UD = FD(2088),
      xD = FD(12067);
    const dD = 64,
      uD = 8;
    async function pD(DD) {
      try {
        const JD = await createImageBitmap(DD, {
          resizeWidth: dD,
          resizeHeight: dD,
          resizeQuality: "high"
        });
        try {
          const DD = document.createElement("canvas");
          DD.width = dD, DD.height = dD;
          const FD = DD.getContext("2d", {
            willReadFrequently: !0
          });
          return FD.drawImage(JD, 0, 0, dD, dD),
            function(DD) {
              for (let JD = 0; JD < DD.length; JD += 4)
                if (DD[JD] > uD || DD[JD + 1] > uD || DD[JD + 2] > uD) return !1;
              return !0
            }(FD.getImageData(0, 0, dD, dD).data)
        } finally {
          JD.close()
        }
      } catch (JD) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", JD), !1
      }
    }
    var zD = FD(38503);
    const jD = 8294400,
      tD = .92,
      eD = 3;
    class yD extends Error {
      constructor(DD) {
        super(`The photo came out blank ${DD} times`), this.name = "BlankPhotoError"
      }
    }

    function hD() {
      (0, UD.i)(), kD.e.set({
        screenshotMode: !0
      })
    }

    function rD() {
      kD.e.set({
        screenshotMode: !1
      })
    }
    async function GD() {
      const DD = performance.now(),
        JD = await async function(DD, JD) {
          let FD = 0;
          for (; FD < eD;) {
            let sD;
            try {
              sD = await DD()
            } catch (kD) {
              if (0 === FD) throw kD;
              return {
                outcome: "failed",
                error: kD,
                blanks: FD
              }
            }
            if (!await JD(sD)) return {
              outcome: "saved",
              blob: sD,
              blanks: FD
            };
            FD++
          }
          return {
            outcome: "refused",
            blanks: FD
          }
        }((async () => {
          const {
            width: DD,
            height: JD,
            scale: FD
          } = function(DD, JD, FD) {
            const kD = Math.max(1, DD),
              sD = Math.max(1, JD),
              UD = Math.min(Math.max(1, FD), Math.sqrt(jD / (kD * sD)));
            return {
              width: Math.round(kD * UD),
              height: Math.round(sD * UD),
              scale: UD
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await sD.devTools.capturePhoto(DD, JD, {
            scale: FD,
            type: zD.g,
            quality: tD
          })).blob
        }), pD);
      if (JD.blanks > 0) {
        const kD = (0, xD.c)();
        FD.e(355).then((() => FD(44728))).then((FD => {
          let {
            reportBlankPhoto: sD
          } = FD;
          sD(JD.blanks, JD.outcome, DD, kD)
        })).catch((DD => {
          console.warn("Screenshot mode: couldn't report a blank photo", DD)
        }))
      }
      switch (JD.outcome) {
        case "saved":
          return new File([JD.blob], function(DD) {
            const JD = DD => String(DD).padStart(2, "0"),
              FD = `${DD.getFullYear()}${JD(DD.getMonth()+1)}${JD(DD.getDate())}`,
              kD = `${JD(DD.getHours())}${JD(DD.getMinutes())}${JD(DD.getSeconds())}`;
            return `bloxd-${FD}-${kD}.${zD.c}`
          }(new Date), {
            type: zD.g
          });
        case "refused":
          throw new yD(JD.blanks);
        case "failed":
          throw JD.error
      }
    }
  },
  38736: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      f: () => UD,
      j: () => sD,
      k: () => uD,
      o: () => xD
    });
    var kD = FD(723);

    function sD(DD, JD) {
      return !(0, kD.B)(JD) && !(0, kD.B)(DD) && JD in DD
    }

    function UD(DD, JD, FD) {
      var sD, UD;
      return (isNaN(FD) || (0, kD.B)(JD.currency) || !(0, kD.B)(DD) && JD.currency in DD && FD <= DD[JD.currency].amount) && (null === (sD = JD.canBuy) || void 0 === sD || sD) && !(null !== (UD = JD.hidden) && void 0 !== UD && UD)
    }

    function xD(DD) {
      return DD ? Object.keys(DD).sort(((JD, FD) => {
        var kD, sD, UD, xD;
        const dD = (null !== (kD = null === (sD = DD[FD]) || void 0 === sD ? void 0 : sD.sortPriority) && void 0 !== kD ? kD : 0) - (null !== (UD = null === (xD = DD[JD]) || void 0 === xD ? void 0 : xD.sortPriority) && void 0 !== UD ? UD : 0);
        return 0 !== dD ? dD : JD.localeCompare(FD)
      })) : []
    }
    const dD = 3e3,
      uD = "openShopOnCategory"
  },
  38486: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      h: () => dD
    });
    var kD = FD(66),
      sD = FD(18),
      UD = FD(1710),
      xD = FD(1742);

    function dD() {
      const [DD, JD] = (0, kD.useState)(UD.r);
      return (0, kD.useEffect)((() => {
        const DD = () => {
          JD((0, UD.r)())
        };
        return DD(), (0, xD.g)(DD)
      }), []), DD
    }

    function uD() {
      const {
        clientEscMenuOptions: DD
      } = (0, sD.p)(["clientEscMenuOptions"]);
      return null === dD() && DD.showChat
    }
  },
  39006: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD,
      e: () => dD
    });
    var kD = FD(66),
      sD = FD(7380),
      UD = FD(105),
      xD = FD(2772);

    function dD(DD, JD, FD, xD) {
      (0, kD.useEffect)((() => {
        var kD;
        const dD = (0, sD.b)();
        if (!JD || null === dD || (0, UD.isMobileApp)()) return;
        const uD = null === (kD = DD.current) || void 0 === kD ? void 0 : kD.querySelector(FD);
        return uD ? dD(uD, xD) : void 0
      }), [DD, JD, FD, xD])
    }

    function uD(DD) {
      const JD = (0, kD.useRef)(null);
      return dD(JD, DD, ".InvenBody", (0, xD.h)("inventory", (DD => null !== DD.chest)) ? "chest" : "inventory"), JD
    }
  },
  38665: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      i: () => xD,
      m: () => uD,
      n: () => pD,
      r: () => dD
    });
    var kD = FD(105),
      sD = FD(2493);
    const UD = ".bloxdreplay",
      xD = "application/octet-stream";

    function dD() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${UD}`
    }

    function uD() {
      return !(0, kD.isMobileApp)()
    }

    function pD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dD();
      return (0, sD.c)(new Blob([DD], {
        type: xD
      }), JD), JD
    }
  },
  39038: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      d: () => UD
    });
    var kD = FD(12289);
    let sD = {
      open: async () => {
        throw new Error(kD.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function UD(DD) {
      sD = DD
    }

    function xD() {
      return sD
    }
  },
  12289: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      g: () => pD,
      i: () => zD,
      m: () => uD
    });
    var kD = FD(22);
    const sD = 1500,
      UD = 1e3,
      xD = {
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
      dD = new Set(Object.values(xD).filter((DD => "Error" === DD.type)).map((DD => DD.text)));

    function uD(DD) {
      return DD instanceof Error && dD.has(DD.message) ? DD.message : void 0
    }

    function pD(DD) {
      kD.h.zj("hideBottomMessage", DD.text)
    }

    function zD(DD) {
      var JD;
      const FD = null !== (JD = DD.timeoutMs) && void 0 !== JD ? JD : "Error" === DD.type ? sD : UD;
      kD.h.zj("showBottomMessage", {
        message: DD.text,
        timeoutLength: FD,
        type: DD.type
      })
    }
  },
  38585: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      d: () => sD
    });
    var kD = FD(18);

    function sD(DD, JD) {
      return DD && !JD
    }

    function UD() {
      return sD(kD.e.get("isTouchScreen"), kD.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  7380: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      e: () => sD
    });
    let kD = null;

    function sD(DD) {
      kD = DD
    }

    function UD() {
      return kD
    }
  },
  38322: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    const kD = new Set(["chunkBorders"])
  },
  38320: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      coreDevTools: () => sD,
      devTools: () => UD
    });
    var kD = FD(1578);
    const sD = {
      tools: FD(38322).b,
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
    const UD = new class {
      constructor() {
        this.host = sD
      }
      setHost(DD) {
        this.host = null !== DD && void 0 !== DD ? DD : sD
      }
      supports(DD) {
        return this.host.tools.has(DD)
      }
      downloadScene(DD, JD) {
        return this.host.downloadScene(DD, JD)
      }
      setAmbientLightIntensity(DD) {
        return this.host.setAmbientLightIntensity(DD)
      }
      capturePhoto(DD, JD, FD) {
        return this.host.capturePhoto(DD, JD, FD)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, kD.U)((() => {
      UD.setHost(sD)
    }))
  },
  38869: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      i: () => pD
    });
    var kD = FD(1984),
      sD = FD(4706);

    function UD(DD) {
      var JD;
      return {
        ...sD.c.store,
        yaw: sD.c.store.yaw + (null !== (JD = kD.d[DD].previewYaw) && void 0 !== JD ? JD : 0)
      }
    }

    function xD(DD, JD) {
      DD instanceof Promise ? DD.then(JD).catch((DD => {
        console.error("Couldn't open the preview", DD)
      })) : JD(DD)
    }
    class dD {
      constructor(DD) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xD(DD, (DD => {
          this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
        }))
      }
      show(DD) {
        var JD;
        this.view = DD, null === (JD = this.opened) || void 0 === JD || JD.show(DD)
      }
      resize(DD, JD) {
        var FD;
        this.size = {
          width: DD,
          height: JD
        }, null === (FD = this.opened) || void 0 === FD || FD.resize(DD, JD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    class uD {
      constructor(DD) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), xD(DD, (DD => {
          if (this.closed) DD.close();
          else {
            this.opened = DD, null !== this.size && DD.resize(...this.size);
            for (const [JD, FD] of this.cosmetics) DD.setCosmetic(JD, FD);
            null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.parked && DD.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var DD, JD;
        return null !== (DD = null === (JD = this.opened) || void 0 === JD ? void 0 : JD.isReady()) && void 0 !== DD && DD
      }
      setCosmetic(DD, JD) {
        var FD;
        this.cosmetics.set(DD, JD), null === (FD = this.opened) || void 0 === FD || FD.setCosmetic(DD, JD)
      }
      setNametag(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setNametag(DD)
      }
      playEmote(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.playEmote(DD)
      }
      setArmour(DD) {
        var JD;
        this.armour = DD, null === (JD = this.opened) || void 0 === JD || JD.setArmour(DD)
      }
      setParked(DD) {
        var JD;
        this.parked = DD, null === (JD = this.opened) || void 0 === JD || JD.setParked(DD)
      }
      setStill(DD) {
        var JD;
        this.still = DD, null === (JD = this.opened) || void 0 === JD || JD.setStill(DD)
      }
      setOrbit(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setOrbit(DD)
      }
      resetCamera() {
        var DD;
        null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
      }
      setZoom(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setZoom(DD)
      }
      async untilDrawn(DD) {
        var JD;
        await this.ready, await (null === (JD = this.opened) || void 0 === JD ? void 0 : JD.untilDrawn(DD))
      }
      drawWaitState() {
        var DD, JD, FD;
        return null === this.opened ? {
          opened: "false"
        } : null !== (DD = null === (JD = (FD = this.opened).drawWaitState) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : {}
      }
      cantDraw() {
        var DD, JD, FD;
        return null !== (DD = null === (JD = this.opened) || void 0 === JD || null === (FD = JD.cantDraw) || void 0 === FD ? void 0 : FD.call(JD)) && void 0 !== DD && DD
      }
      resize() {
        for (var DD, JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        this.size = FD, null === (DD = this.opened) || void 0 === DD || DD.resize(...FD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    const pD = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(DD) {
        this.host = DD
      }
      setDefaultHost(DD) {
        this.makeDefault = DD
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(DD) {
        return new dD(this.current().openMob(DD))
      }
      openPet(DD) {
        return new dD(this.current().openPet(DD))
      }
      openMobLineup(DD) {
        return new dD(this.current().openMobLineup(DD))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(DD, JD) {
        return new uD(this.current().openCharacter(DD, JD))
      }
    }
  },
  38865: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD.e,
      g: () => xD,
      j: () => kD.i
    });
    var kD = FD(38869);
    class sD {
      constructor(DD) {
        this.load = DD, this.loaded = null, this.loading = null
      }
      run(DD) {
        return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
          throw this.loading = null, DD
        })), this.loading.then(DD))
      }
    }
    class UD {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(132), FD.e(319), FD.e(257), FD.e(164), FD.e(358), FD.e(214), FD.e(106), FD.e(357), FD.e(124), FD.e(311)]).then((() => FD(44802))))), this.characterScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(206), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(287), FD.e(132), FD.e(319), FD.e(127), FD.e(257), FD.e(164), FD.e(358), FD.e(214), FD.e(106), FD.e(357), FD.e(124), FD.e(213)]).then((() => FD(45759)))))
      }
      openMob(DD) {
        return this.mobScene.run((JD => JD.openMobPreview(DD)))
      }
      openPet(DD) {
        return this.mobScene.run((JD => JD.openPetPreview(DD)))
      }
      openMobLineup(DD) {
        return this.mobScene.run((JD => JD.openMobLineupPreview(DD)))
      }
      openCharacter(DD, JD) {
        return this.characterScene.run((FD => FD.openCharacterPreview(DD, JD)))
      }
    }

    function xD(DD) {
      return kD.i.openMobLineup(DD)
    }
    kD.i.setDefaultHost((() => new UD))
  },
  38299: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      "x" === FD ? DD.scrollLeft = Math.min(JD.offsetLeft, Math.max(DD.scrollLeft, JD.offsetLeft + JD.offsetWidth - DD.clientWidth)) : DD.scrollTop = Math.min(JD.offsetTop, Math.max(DD.scrollTop, JD.offsetTop + JD.offsetHeight - DD.clientHeight))
    }
    FD.d(JD, {
      d: () => kD
    })
  },
  7788: (DD, JD, FD) => {
    function kD(DD, JD) {
      return xD(DD, JD)
    }

    function sD(DD, JD) {
      return xD(UD(DD), UD(JD))
    }

    function UD(DD) {
      var JD, FD, kD, sD, UD;
      return {
        textureOverrides: null !== (JD = DD.textureOverrides) && void 0 !== JD ? JD : {},
        modelOverrides: null !== (FD = DD.modelOverrides) && void 0 !== FD ? FD : {},
        skyBoxes: null !== (kD = DD.skyBoxes) && void 0 !== kD ? kD : {},
        customCss: null !== (sD = DD.customCss) && void 0 !== sD ? sD : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (UD = DD.animations) && void 0 !== UD ? UD : {}
      }
    }

    function xD(DD, JD) {
      if (DD === JD) return !0;
      if ("object" !== typeof DD || "object" !== typeof JD || null === DD || null === JD || Array.isArray(DD) !== Array.isArray(JD)) return !1;
      const FD = DD,
        kD = JD,
        sD = Object.keys(FD);
      return sD.length === Object.keys(kD).length && sD.every((DD => Object.prototype.hasOwnProperty.call(kD, DD) && xD(FD[DD], kD[DD])))
    }
    FD.d(JD, {
      e: () => sD,
      g: () => kD
    })
  },
  7784: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      h: () => dD
    });
    var kD = FD(3047),
      sD = FD(7788);
    let UD = null;

    function xD(DD) {
      UD = {
        pack: DD.metaData.id === kD.c ? null : DD
      }
    }

    function dD(DD) {
      return !(null === UD || !(0, sD.g)(UD.pack, DD)) && (UD = null, !0)
    }
  },
  38720: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => jD,
      f: () => xD,
      i: () => pD,
      k: () => uD
    });
    var kD = FD(424);
    const sD = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      UD = {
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

    function xD(DD) {
      var JD;
      return null !== (JD = UD[DD]) && void 0 !== JD ? JD : {
        translationKey: ""
      }
    }
    const dD = {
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

    function uD(DD) {
      return sD.includes(DD)
    }

    function pD(DD) {
      var JD;
      return !0 === (null === DD || void 0 === DD || null === (JD = DD.customAttributes) || void 0 === JD ? void 0 : JD.cannotEnchant)
    }

    function zD(DD) {
      const JD = Math.sin(DD / 80),
        FD = DD => {
          if (DD <= 0) return 0;
          if (DD > 1) return 1;
          let JD = 0;
          const FD = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let kD = 0; kD < FD.length; kD++) {
            JD += (kD % 2 === 0 ? 1 : -1) * FD[kD] * Math.pow(DD, 2 + kD) / (2 + kD)
          }
          return 72 * JD
        },
        kD = .3 - .78 * JD,
        sD = .5 - .78 * JD,
        UD = .6 - .7 * JD,
        xD = .8 - .6 * JD;
      let dD = FD(kD),
        uD = FD(sD) - dD,
        pD = FD(UD) - uD - dD,
        zD = FD(xD) - pD - uD - dD;
      kD < .041 && (uD /= 1 - dD, pD /= 1 - dD, zD /= 1 - dD, dD = 0), sD < .041 && (dD /= 1 - uD, pD /= 1 - uD, zD /= 1 - uD, uD = 0), UD < .041 && (dD /= 1 - pD, uD /= 1 - pD, zD /= 1 - pD, pD = 0), xD < .041 && (dD /= 1 - zD, uD /= 1 - zD, pD /= 1 - zD, zD = 0);
      return {
        commonProb: dD,
        uncommonProb: uD,
        rareProb: pD,
        epicProb: zD,
        legendaryProb: 1 - (zD + pD + uD + dD)
      }
    }

    function jD(DD, JD) {
      const {
        min: FD,
        max: sD
      } = dD[DD][JD], UD = kD.d.sampleUniformIntDistribution(FD, sD, "includeMax");
      return {
        ...zD(UD),
        level: UD
      }
    }
  },
  38759: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      g: () => sD
    });
    const kD = "bedwarsQuickBuy",
      sD = ["damage", "protection", "generator"]
  },
  38623: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);