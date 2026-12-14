export const id = 105;
export const ids = [105, 267, 268];
export const modules = {
  38383: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      f: () => qY,
      h: () => BY,
      i: () => vY
    });
    var lY = bY(446),
      HY = bY(38385);

    function vY(YY) {
      return Object.entries(YY).sort(((YY, QY) => QY[1] - YY[1]))
    }

    function qY(YY, QY) {
      var bY, lY;
      return null !== (bY = null === QY || void 0 === QY || null === (lY = QY[YY]) || void 0 === lY ? void 0 : lY.icon) && void 0 !== bY ? bY : `${YY} Enchantment`
    }

    function BY(YY, QY) {
      var bY;
      return `${YY}\xa0${null!==(bY=(0,lY.M)(QY))&&void 0!==bY?bY:QY}`
    }

    function VY(YY, QY, bY) {
      const VY = vY(QY),
        yY = (0, lY.vb)(YY);
      yY.push(YY ? "\n\n" : "\n");
      for (const [lY, HY] of VY) yY.push({
        icon: qY(lY, bY),
        style: {
          fontSize: "1.5rem"
        }
      }), yY.push({
        str: `${BY(lY,HY)}\n`
      });
      yY.push({
        str: "\n"
      });
      for (const [lY, vY] of VY) {
        var pY, ZY;
        const YY = qY(lY, bY),
          QY = null !== (pY = null === bY || void 0 === bY || null === (ZY = bY[lY]) || void 0 === ZY ? void 0 : ZY.description) && void 0 !== pY ? pY : (0, HY.i)(lY);
        yY.push({
          icon: YY,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), yY.push({
          str: QY,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), yY.push({
          str: "\n"
        })
      }
      return yY
    }
  },
  38394: (YY, QY, bY) => {
    bY.d(QY, {
      D: () => ZY,
      e: () => yY,
      f: () => eY,
      h: () => xY,
      l: () => VY,
      o: () => KY,
      s: () => pY,
      v: () => fY,
      z: () => FY
    });
    var lY = bY(438),
      HY = bY(739),
      vY = bY(446),
      qY = bY(3840),
      BY = bY(38383);

    function VY(YY, QY) {
      var bY;
      let {
        player: lY,
        chestOrCreative: HY
      } = YY;
      var vY;
      return QY < lY.length ? null !== (vY = lY[QY]) && void 0 !== vY ? vY : null : null !== (bY = HY[QY - lY.length]) && void 0 !== bY ? bY : null
    }

    function yY(YY) {
      var QY;
      return null !== (QY = YY.amount) && void 0 !== QY ? QY : 0
    }

    function pY(YY) {
      return 0 === YY.button || void 0 === YY.button
    }

    function ZY(YY) {
      return !!YY.shiftKey
    }

    function fY(YY) {
      return "touches" in YY || "touch" === YY.pointerType || "pen" === YY.pointerType
    }
    const CY = new Set,
      oY = 50;

    function FY(YY, QY) {
      var bY;
      const lY = null === (bY = YY[QY]) || void 0 === bY ? void 0 : bY.displayName;
      return (0, HY.E)(lY) ? "string" !== typeof QY ? "" : (!CY.has(QY) && CY.size < oY && (CY.add(QY), console.warn(`No item called "${QY}", so its hover shows the name as given`)), QY) : lY
    }

    function xY(YY, QY, bY) {
      var VY, yY, pY, ZY, fY, CY, oY, xY, KY, eY, DY, GY, AY, LY;
      const mY = YY.attributes,
        PY = null !== (VY = null === (yY = QY[YY.name]) || void 0 === yY ? void 0 : yY.rootName) && void 0 !== VY ? VY : YY.name,
        rY = null !== (pY = null !== (ZY = mY.customDisplayName) && void 0 !== ZY ? ZY : null === (fY = QY[YY.name]) || void 0 === fY ? void 0 : fY.displayName) && void 0 !== pY ? pY : FY(QY, PY);
      let jY = rY;
      const cY = null === (CY = mY.customAttributes) || void 0 === CY ? void 0 : CY.enchantmentTier;
      cY && (jY = (0, vY.vb)(rY, {
        colour: vY.mb[cY]
      }));
      const hY = null !== (oY = null !== (xY = null !== (KY = function(YY, QY) {
        var bY;
        if (void 0 === YY || null !== (bY = QY.customAttributes) && void 0 !== bY && bY.author) return YY;
        const HY = (0, lY.pc)(YY);
        return HY.every((YY => "string" === typeof YY)) ? YY : HY.map((YY => "string" === typeof YY ? YY : {
          icon: YY.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(mY.customDescription, mY)) && void 0 !== KY ? KY : null === (eY = QY[YY.name]) || void 0 === eY ? void 0 : eY.description) && void 0 !== xY ? xY : null === (DY = QY[PY]) || void 0 === DY ? void 0 : DY.description) && void 0 !== oY ? oY : "";
      let wY = hY;
      if (null !== (GY = mY.customAttributes) && void 0 !== GY && GY.enchantments) wY = (0, BY.c)(hY, mY.customAttributes.enchantments, mY.customAttributes.enchantmentData);
      else if (bY[PY]) wY = (0, vY.vb)(hY), wY.push({
        str: "\n"
      }), wY.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (AY = mY.customAttributes) && void 0 !== AY && AY.mobSettings) {
        var dY, gY;
        const YY = mY.customAttributes.mobSettings;
        var zY, iY;
        if (wY = [], (0, HY.E)(mY.customAttributes.health) || (wY.push({
            str: "\n"
          }), wY.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), wY.push({
            str: " "
          }), wY.push({
            str: mY.customAttributes.health.toString()
          }), (0, HY.E)(YY.maxHealth) || (wY.push({
            str: "/"
          }), wY.push({
            str: YY.maxHealth.toString()
          }))), !(0, HY.E)(YY.attackDamage) && YY.attackDamage > 0 && (wY.push({
            str: "\n"
          }), wY.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), wY.push({
            str: " "
          }), wY.push({
            str: YY.attackDamage.toString()
          })), !(0, HY.E)(YY.secondaryAttackDamage) && YY.secondaryAttackDamage > 0 && (wY.push({
            str: "\n"
          }), wY.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), wY.push({
            str: " "
          }), wY.push({
            str: YY.secondaryAttackDamage.toString()
          })), (0, HY.E)(YY.baseRunningSpeed) || (wY.push({
            str: "\n"
          }), wY.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), wY.push({
            str: " "
          }), wY.push({
            str: YY.baseRunningSpeed.toFixed(2)
          })), "Saddled" === YY.metaInfo) wY.push({
          str: "\n"
        }), wY.push({
          str: {
            translationKey: "general:has"
          }
        }), wY.push({
          str: " "
        }), wY.push({
          icon: null !== (zY = null === (iY = YY.tameInfo) || void 0 === iY ? void 0 : iY.saddleItemName) && void 0 !== zY ? zY : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (wY.push({
            str: "\n"
          }), wY.push({
            str: "\n"
          }), YY.petInfo && null !== (dY = YY.tameInfo) && void 0 !== dY && dY.supportsFriendship) {
          const QY = qY.b.getIconsFromFriendshipPoints(YY.petInfo.friendshipPoints);
          for (const YY of QY) wY.push({
            icon: YY,
            style: {
              fontSize: "1.5em"
            }
          });
          wY.push({
            str: "\n"
          });
          const bY = qY.b.getMobHungerLevel(YY.petInfo.lastFedAt);
          for (const YY of qY.b.hungerLevelIcons[bY]) wY.push({
            icon: YY,
            style: {
              fontSize: "1.5em"
            }
          });
          wY.push({
            str: " "
          }), wY.push({
            str: qY.b.hungerLevelTranslations[bY],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (YY.tameInfo && null !== (gY = YY.tameInfo) && void 0 !== gY && gY.supportsFriendship) {
          var uY, OY;
          let QY = null !== (uY = YY.tameInfo.likedFoods) && void 0 !== uY ? uY : [];
          wY.push({
            str: "\n"
          }), wY.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: qY.b.feedTextColours[qY.b.MobFoodType.Superliked]
            }
          }), wY.push({
            str: " "
          }), null !== (OY = YY.petInfo) && void 0 !== OY && OY.superlikedFoodKnown ? (wY.push({
            icon: YY.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), QY = QY.filter((QY => QY !== YY.petInfo.superlikedFood))) : wY.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), wY.push({
            str: "\n"
          }), wY.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: qY.b.feedTextColours[qY.b.MobFoodType.Liked]
            }
          }), wY.push({
            str: " "
          });
          for (const YY of QY) wY.push({
            icon: YY,
            style: {
              fontSize: "1.5em"
            }
          });
          wY.push({
            str: "\n"
          }), wY.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: qY.b.feedTextColours[qY.b.MobFoodType.Neutral]
            }
          }), wY.push({
            str: " "
          });
          for (const bY of null !== (WY = YY.tameInfo.neutralFoods) && void 0 !== WY ? WY : []) {
            var WY;
            wY.push({
              icon: bY,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          wY.push({
            str: "\n"
          }), wY.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: qY.b.feedTextColours[qY.b.MobFoodType.Disliked]
            }
          }), wY.push({
            str: " "
          });
          for (const bY of null !== (tY = YY.tameInfo.dislikedFoods) && void 0 !== tY ? tY : []) {
            var tY;
            wY.push({
              icon: bY,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        wY.length > 0 ? (wY.shift(), wY.unshift(...(0, vY.vb)(hY))) : wY = (0, vY.vb)(hY)
      }
      return {
        name: jY,
        desc: wY,
        fontStyle: null !== (LY = mY.customAttributes) && void 0 !== LY && LY.author ? "italic" : "normal"
      }
    }

    function KY(YY, QY, bY, lY) {
      const HY = VY(YY, bY),
        vY = VY(YY, lY);
      if (!HY) return !1;
      const qY = QY[HY.name].armourReduction,
        BY = QY[vY.name].armourReduction;
      if (BY === qY) {
        var yY, pY, ZY, fY;
        const YY = null !== (yY = null === (pY = HY.attributes.customAttributes) || void 0 === pY ? void 0 : pY.enchantmentTier) && void 0 !== yY ? yY : "Tier 0",
          QY = null !== (ZY = null === (fY = vY.attributes.customAttributes) || void 0 === fY ? void 0 : fY.enchantmentTier) && void 0 !== ZY ? ZY : "Tier 0";
        return parseInt(YY.replace("Tier ", "")) >= parseInt(QY.replace("Tier ", ""))
      }
      return qY > BY
    }

    function eY(YY) {
      let QY;
      if ("number" === typeof YY) {
        const bY = document.querySelector(`[data-inven-idx="${YY}"]`);
        if (!bY) return null;
        QY = bY.getBoundingClientRect()
      } else QY = YY.getBoundingClientRect();
      return {
        x: QY.left + QY.width / 2,
        y: QY.top + QY.height / 2
      }
    }
  },
  38144: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => CY,
      h: () => oY,
      j: () => FY
    });
    var lY = bY(1587),
      HY = bY(64),
      vY = bY(38152),
      qY = bY(1760),
      BY = bY(6682),
      VY = bY(4103),
      yY = bY(105),
      pY = bY(2596),
      ZY = bY(1914),
      fY = bY(1418);

    function CY(YY) {
      let {
        show: QY,
        onClose: bY
      } = YY;
      const {
        requestedGameNameWithVariation: HY,
        lobbyName: vY,
        shownLobbyName: qY
      } = (0, pY.k)("connectedGame"), CY = (0, VY.e)(HY, vY, !1);
      return yY.featureFlags.canUseInviteLinks && (0, fY.jsx)(BY.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: QY,
        close: bY,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, fY.jsxs)(lY.c, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, fY.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, fY.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, fY.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === CY ? (0, fY.jsx)(ZY.d, {}) : CY, (0, fY.jsx)("br", {}), "Lobby Name: ", qY, (0, fY.jsx)("br", {}), (0, fY.jsx)("br", {}), (0, fY.jsx)("br", {}), (0, fY.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, fY.jsx)(oY, {})]
        })
      })
    }

    function oY() {
      var YY;
      const QY = null !== (YY = FY(yY.featureFlags.canUseInviteLinks)) && void 0 !== YY ? YY : "Loading Link...";
      return yY.featureFlags.canUseInviteLinks && (0, fY.jsx)(vY.c, {
        text: QY
      })
    }

    function FY(YY) {
      const [QY, bY] = (0, HY.useState)(null);
      return (0, HY.useEffect)((() => {
        if (!YY) return;
        let QY = !0;
        return (0, qY.z)().then((YY => {
          QY && bY(YY)
        })).catch((YY => {
          console.error("Failed to get invite link:", YY)
        })), () => {
          QY = !1
        }
      }), [YY]), QY
    }
  },
  38046: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => KY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(84),
      BY = bY(38052),
      VY = bY(38036),
      yY = bY(9520),
      pY = bY(5223),
      ZY = bY(4846),
      fY = bY(1436),
      CY = bY(38055),
      oY = bY(1197),
      FY = bY(38064),
      xY = bY(1418);

    function KY(YY) {
      let {
        tabs: QY,
        value: bY,
        onChange: lY,
        ariaLabel: KY,
        reselectable: eY,
        rowRef: DY,
        swipeable: GY = !1,
        dropdown: AY = !1
      } = YY;
      const LY = (0, vY.useRef)(null),
        mY = null !== DY && void 0 !== DY ? DY : LY,
        {
          tabs: PY,
          body: rY
        } = (0, vY.useContext)(VY.m);
      (0, yY.g)(rY, GY && null !== PY, (YY => {
        const HY = QY.findIndex((YY => YY.value === bY)),
          vY = QY[HY + YY];
        void 0 !== vY && lY(vY.value)
      }));
      const jY = (0, oY.n)(fY.p) || AY;
      if ((0, CY.d)(mY, {
          attached: null !== PY
        }), (0, vY.useLayoutEffect)((() => {
          const YY = mY.current,
            QY = null === YY || void 0 === YY ? void 0 : YY.querySelector(".SegmentedToggleOptionSelected");
          YY && QY && (0, FY.c)(YY, QY, "x")
        }), [bY, PY, mY, jY]), null === PY) return null;
      const cY = QY.map((YY => ({
        value: YY.value,
        label: (0, xY.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": YY.value,
          children: [(0, xY.jsx)(BY.c, {
            icon: YY.icon
          }), (0, xY.jsx)("span", {
            className: "MenuBarTabLabel",
            children: YY.label
          })]
        }),
        ariaLabel: YY.label
      })));
      return (0, qY.createPortal)((0, xY.jsxs)("div", {
        ref: mY,
        className: HY()({
          MenuBarTabsDropdown: jY,
          MenuBarTabs: !jY
        }),
        children: [jY && (0, xY.jsx)(pY.d, {
          options: cY,
          value: bY,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: YY => {
            lY(YY.value)
          }
        }), !jY && (0, xY.jsx)(ZY.e, {
          options: cY,
          value: bY,
          padTabs: "2",
          ariaLabel: KY,
          reselectable: eY,
          onChange: lY
        })]
      }), PY)
    }
  },
  38038: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => CY,
      d: () => oY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(38036),
      BY = bY(38046),
      VY = bY(38068),
      yY = bY(1436),
      pY = bY(1197),
      ZY = bY(38064),
      fY = bY(1418);
    const CY = (0, vY.forwardRef)((function(YY, QY) {
      let {
        className: bY,
        bleed: lY = !1,
        ...vY
      } = YY;
      return (0, fY.jsx)("div", {
        ref: QY,
        className: HY()("FullScreenMenu", {
          FullScreenMenuBleed: lY
        }, bY),
        ...vY
      })
    }));

    function oY(YY) {
      let {
        tabs: QY,
        value: bY,
        onChange: lY,
        ariaLabel: CY,
        reselectable: oY = !1,
        swipeable: FY = !1,
        tabsRef: xY,
        children: KY
      } = YY;
      const eY = (0, pY.n)(yY.f);
      (0, qY.p)(!eY);
      const DY = (0, vY.useRef)(null),
        GY = (0, vY.useCallback)((YY => {
          DY.current = YY, null === xY || void 0 === xY || xY(YY)
        }), [xY]);
      return (0, vY.useLayoutEffect)((() => {
        const YY = DY.current,
          QY = null === YY || void 0 === YY ? void 0 : YY.querySelector(".ActiveMenuSideBarBodyTab");
        YY && QY && (0, ZY.c)(YY, QY, "y")
      }), [bY, eY]), (0, fY.jsxs)("div", {
        className: HY()("TabbedMenu", {
          TabbedMenuTabsInBar: eY
        }),
        children: [eY && (0, fY.jsx)(BY.c, {
          tabs: QY,
          value: bY,
          onChange: lY,
          ariaLabel: CY,
          reselectable: oY,
          swipeable: FY,
          dropdown: !0
        }), !eY && (0, fY.jsx)("div", {
          ref: GY,
          className: "TabbedMenuTabs",
          children: (0, fY.jsx)(VY.c, {
            items: QY.map((YY => ({
              id: YY.value,
              title: YY.label,
              icon: YY.icon,
              redDot: !1
            }))),
            selectedItemId: bY,
            ariaLabel: CY,
            onClick: YY => {
              (YY !== bY || oY) && lY(YY)
            }
          })
        }), (0, fY.jsx)("div", {
          className: "TabbedMenuContent",
          children: KY
        })]
      })
    }
  },
  38307: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => yY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(2596),
      BY = bY(1418);

    function VY(YY) {
      const QY = Math.floor(YY / 3600),
        bY = Math.floor(YY % 3600 / 60),
        lY = Math.floor(YY % 60),
        HY = `${bY.toString().padStart(2,"0")}:${lY.toString().padStart(2,"0")}`;
      return QY > 0 ? `${QY}:${HY}` : HY
    }
    const yY = (0, lY.memo)((function(YY) {
      let {
        className: QY
      } = YY;
      const {
        recording: bY,
        seconds: lY
      } = (0, qY.k)("replayRecorder");
      return bY ? (0, BY.jsxs)("div", {
        className: vY()("RecordingIndicator", QY),
        "data-camera-keeper": "",
        children: [(0, BY.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, BY.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, BY.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: VY(lY)
        })]
      }) : null
    }))
  },
  38620: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1418);
    const qY = 21,
      BY = 2 * Math.PI * qY;

    function VY(YY) {
      let {
        tier: QY,
        state: bY,
        progress: lY,
        size: VY = "large"
      } = YY;
      const yY = HY()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === VY,
        SeasonPassTierNodeLarge: "large" === VY,
        SeasonPassTierNodeReached: "reached" === bY,
        SeasonPassTierNodeEarning: "earning" === bY
      });
      if ("earning" !== bY || "large" === VY) return (0, vY.jsx)("span", {
        className: yY,
        children: (0, vY.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: QY
        })
      });
      const pY = Math.max(0, Math.min(1, lY));
      return (0, vY.jsxs)("span", {
        className: yY,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * pY),
        children: [(0, vY.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, vY.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, vY.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: qY
          }), (0, vY.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: qY,
            strokeDasharray: `${pY*BY} ${BY}`,
            transform: "rotate(-90 28 28)"
          }), (0, vY.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, vY.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: QY
        })]
      })
    }
  },
  7664: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => xY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(7630),
      BY = bY(1914),
      VY = bY(1517),
      yY = bY(5805),
      pY = bY(5929),
      ZY = bY(1813),
      fY = bY(5811),
      CY = bY(7667),
      oY = bY(7670),
      FY = bY(1418);

    function xY(YY) {
      let {
        folderName: QY,
        onTexturePackUpdated: HY,
        disabled: xY = !1,
        maxFileSizeMb: KY,
        packOwner: eY
      } = YY;
      const {
        t: DY
      } = (0, VY.B)(), [GY, AY] = (0, lY.useState)(!1), [LY, mY] = (0, lY.useState)(null), [PY, rY] = (0, lY.useState)(null), jY = (0, lY.useRef)(null);
      async function cY(YY) {
        AY(!0);
        try {
          const QY = await (0, yY.o)(YY);
          if ("customGame" === eY && (0, pY.p)(QY)) return void mY(DY(pY.e));
          if (void 0 !== KY) {
            const YY = JSON.stringify(QY).length / 1048576;
            if (YY > KY) return void mY(DY("customTexturePack:packTooBig", {
              size: YY.toFixed(1),
              max: KY
            }))
          }
          mY(null), rY(null), HY(QY), jY.current = QY,
            function(YY, QY) {
              const lY = YY.modelOverrides;
              lY && Promise.all([bY.e(287), bY.e(286)]).then((() => bY(38758))).then((bY => {
                let {
                  packDisplayName: HY,
                  refusedPackModels: vY,
                  packModelSummary: qY
                } = bY;
                const BY = HY(YY.metaData);
                QY(qY(BY, vY(BY, lY, !1)))
              })).catch((YY => {
                console.error("Checking the texture pack's models failed:", YY)
              }))
            }(QY, (YY => {
              jY.current === QY && rY(YY)
            }))
        } catch (QY) {
          if (QY instanceof fY.e) {
            const YY = "customTexturePack:invalidPack" !== QY.translationKey || (0, oY.f)() ? QY.translationKey : "customTexturePack:invalidPackZip";
            mY((0, CY.h)(DY, YY, QY.params))
          } else console.error("Couldn't read the texture pack", QY), mY(DY("customTexturePack:errorTitle"))
        } finally {
          AY(!1)
        }
      }
      const {
        getRootProps: hY,
        getInputProps: wY,
        isDragActive: dY,
        open: gY
      } = (0, qY.e)({
        onDrop: cY,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: xY
      });
      return (0, FY.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, FY.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [DY("settingsMenu:customTextureWarning"), ".", (0, FY.jsx)("br", {}), DY("settingsMenu:viewDocumentation"), ":", " ", (0, FY.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), LY && (0, FY.jsxs)("div", {
          className: "CustomTextureError",
          children: [DY("general:error"), ": ", LY]
        }), PY && (0, FY.jsx)("div", {
          className: "CustomTextureError",
          children: PY
        }), (0, FY.jsxs)("div", {
          ...hY({
            className: vY()("CustomTextureFolderUpload", {
              ActiveDrag: dY,
              Disabled: xY
            })
          }),
          children: [(0, FY.jsx)("input", {
            ...wY({
              webkitdirectory: "true"
            })
          }), GY && (0, FY.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, FY.jsx)(BY.d, {})
          }), !GY && !dY && QY && (0, FY.jsxs)(FY.Fragment, {
            children: [(0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, FY.jsx)(ZY.e, {
                name: "folder-image"
              })
            }), (0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: QY
            })]
          }), !GY && (dY || !QY) && (0, FY.jsxs)(FY.Fragment, {
            children: [(0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, FY.jsx)(ZY.e, {
                name: "up-from-bracket"
              })
            }), (0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: DY((0, oY.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !GY && (0, FY.jsx)(oY.d, {
            disabled: xY,
            openFolderPicker: gY,
            onFiles: YY => {
              cY(YY)
            }
          })]
        })]
      })
    }
  },
  7670: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => yY
    });
    var lY = bY(64),
      HY = bY(1900),
      vY = bY(1517),
      qY = bY(105),
      BY = bY(5767),
      VY = bY(1418);

    function yY() {
      return !(0, qY.isMobile)()
    }

    function pY(YY) {
      let {
        disabled: QY,
        openFolderPicker: bY,
        onFiles: qY
      } = YY;
      const {
        t: pY
      } = (0, vY.B)(), ZY = (0, lY.useRef)(null);
      return (0, VY.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, VY.jsx)("input", {
          ref: ZY,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(YY) {
            const QY = Array.from(YY.target.files);
            YY.target.value = "", qY(QY)
          }
        }), yY() && (0, VY.jsx)(HY.e, {
          disabled: QY,
          onClick: bY,
          children: pY("general:chooseFolder")
        }), (0, VY.jsx)(HY.e, {
          disabled: QY,
          onClick: () => {
            (0, BY.e)(ZY.current)
          },
          children: pY("general:chooseZip")
        })]
      })
    }
  },
  7660: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY,
      e: () => xY
    });
    var lY = bY(5805),
      HY = bY(2900),
      vY = bY(64),
      qY = bY(1391),
      BY = bY.n(qY),
      VY = bY(1587),
      yY = bY(1914),
      pY = bY(5796),
      ZY = bY(1776),
      fY = bY(7664),
      CY = bY(7674),
      oY = bY(1418);

    function FY() {
      var YY;
      const [, QY] = (0, vY.useReducer)((YY => YY + 1), 0);

      function bY(YY) {
        pY.e.setFromJson(YY, "player");
        const bY = pY.e.saveTexturePack(),
          lY = pY.e.toJson();
        bY.then((YY => {
          YY && (0, CY.e)(lY)
        })), QY()
      }
      async function qY(YY) {
        if (pY.e.getId() !== YY.metaData.id) {
          if (pY.e.getId() === HY.n.CUSTOM && pY.e.getFromFolderName()) {
            const YY = ZY.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await YY.getResult()) return
          }
          bY(YY)
        }
      }
      const BY = lY.c,
        VY = [BY, ...Object.values(HY.n).filter((YY => YY !== BY))];
      return (0, oY.jsx)(oY.Fragment, {
        children: (0, oY.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, oY.jsx)("div", {
            className: "TexturePackList",
            children: VY.map((YY => (0, oY.jsx)(xY, {
              id: YY,
              isSelected: YY === pY.e.getId(),
              setSelected: qY
            }, YY)))
          }), pY.e.getId() === HY.n.CUSTOM && (0, oY.jsx)(fY.b, {
            folderName: null !== (YY = pY.e.getFromFolderName()) && void 0 !== YY ? YY : null,
            onTexturePackUpdated: function(YY) {
              bY(YY)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function xY(YY) {
      let {
        id: QY,
        isSelected: bY,
        setSelected: qY,
        disabled: pY = !1
      } = YY;
      const [ZY, fY] = (0, vY.useState)(!0), [CY, FY] = (0, vY.useState)(""), [xY, KY] = (0, vY.useState)(""), [eY, DY] = (0, vY.useState)(""), GY = (0, vY.useRef)({});
      return (0, vY.useEffect)((() => {
        (0, lY.k)(QY).then((YY => {
          var QY;
          YY && (GY.current = YY, fY(!1), FY(GY.current.metaData.name), KY(GY.current.metaData.author), DY(null !== (QY = GY.current.metaData.previewImage) && void 0 !== QY ? QY : ""))
        })).catch((YY => {
          console.warn(`Failed to fetch texture pack ${QY}`, YY)
        }))
      }), [QY]), (0, oY.jsxs)(VY.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": pY || void 0,
        className: BY()("TexturePack", {
          Selected: bY,
          Custom: QY === HY.n.CUSTOM,
          Disabled: pY
        }),
        onClick: () => {
          ZY || pY || qY(GY.current)
        },
        children: [(0, oY.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: eY ? `url(${eY})` : void 0
          }
        }), ZY && (0, oY.jsx)("div", {
          className: "TexturePackName",
          children: (0, oY.jsx)(yY.d, {})
        }), !ZY && CY && (0, oY.jsx)("div", {
          className: "TexturePackName",
          children: CY
        }), !ZY && xY && (0, oY.jsx)("div", {
          className: "TexturePackAuthor",
          children: xY
        })]
      })
    }
  },
  7667: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY,
      e: () => qY,
      h: () => vY
    });
    var lY = bY(5517);
    const HY = [YY => YY.strict ? "strict" : "nonStrict", YY => YY.program];

    function vY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const lY = {};
      for (const HY in bY) lY[HY] = `\0${HY}\0`;
      return YY(QY, lY).replace(/\0(\w+)\0/g, ((YY, QY) => bY[QY]))
    }

    function qY(YY) {
      return null === YY.file ? null : YY.line > 0 ? `${YY.file}:${YY.line}` : YY.file
    }

    function BY(YY) {
      const QY = new Map(YY.map((YY => [VY(YY).join("."), YY])));
      if (0 === QY.size) return [];
      const bY = pY([...QY.values()]);
      return 0 === bY[0].length ? [] : bY
    }

    function VY(YY) {
      return HY.map((QY => QY(YY)))
    }
    const yY = HY.map((YY => new Set(lY.g.map(YY)).size));

    function pY(YY) {
      const QY = HY.map((QY => new Set(YY.map(QY)))),
        bY = QY.reduce(((YY, QY) => YY * QY.size), 1),
        lY = QY.every(((YY, QY) => 1 === YY.size || YY.size === yY[QY]));
      if (bY === YY.length && lY) return [HY.filter(((YY, bY) => 1 === QY[bY].size)).map((QY => QY(YY[0])))];
      let vY = null;
      for (let qY = 0; qY < HY.length; qY++) {
        if (1 === QY[qY].size) continue;
        const bY = ZY(YY, HY[qY]).flatMap(pY);
        (null === vY || bY.length < vY.length) && (vY = bY)
      }
      return vY
    }

    function ZY(YY, QY) {
      const bY = new Map;
      for (const HY of YY) {
        var lY;
        const YY = QY(HY);
        bY.set(YY, [...null !== (lY = bY.get(YY)) && void 0 !== lY ? lY : [], HY])
      }
      return [...bY.values()]
    }
  },
  38152: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY
    });
    var lY = bY(5126),
      HY = bY(1517),
      vY = bY(5163),
      qY = bY(1900),
      BY = bY(1418);

    function VY(YY) {
      let {
        text: QY,
        shareLabel: bY
      } = YY;
      const {
        t: VY
      } = (0, HY.B)(), [yY, pY] = (0, vY.j)(), ZY = void 0 !== bY && (0, vY.d)();
      return (0, BY.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, BY.jsx)("div", {
          className: "CopyTextRowText",
          children: QY
        }), (0, BY.jsx)(qY.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            ZY ? (0, vY.g)(QY, {
              useShareSheet: !0,
              onOutcome: YY => {
                "copied" === YY && pY()
              }
            }) : ((0, lY.k)(QY).catch((YY => {
              console.error("Failed to copy text:", YY)
            })), pY())
          },
          disabled: yY,
          children: yY ? VY("general:copied") : ZY ? bY : VY("general:copy")
        })]
      })
    }
  },
  38068: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1813),
      qY = bY(2750),
      BY = bY(1900),
      VY = bY(38052),
      yY = bY(1418);

    function pY(YY) {
      let {
        items: QY,
        link: bY,
        onClick: lY,
        selectedItemId: pY,
        padStartsOnTab: ZY = !0,
        ariaLabel: fY
      } = YY;
      return (0, yY.jsxs)("div", {
        className: "MenuSideBarBody",
        "data-pad-tabs": "2",
        children: [(0, yY.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": fY,
          children: QY.map((YY => (0, yY.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": YY.id,
            "data-pad-selected": pY === YY.id ? "true" : void 0,
            "data-pad-default-focus": ZY && pY === YY.id || void 0,
            "aria-pressed": pY === YY.id,
            className: HY()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: pY === YY.id
            }),
            onMouseDown: BY.db,
            onClick: () => {
              lY(YY.id)
            },
            children: [void 0 !== YY.icon && (0, yY.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, yY.jsx)(VY.c, {
                icon: YY.icon
              })
            }), (0, yY.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: YY.title
            }), YY.redDot && (0, yY.jsx)(qY.c, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, YY.id)))
        }), bY && (0, yY.jsxs)("div", {
          ...(0, BY.fb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: bY.onClick,
          children: [(0, yY.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, yY.jsx)(vY.e, {
              name: bY.faIcon
            })
          }), (0, yY.jsx)("div", {
            children: bY.title
          }), (0, yY.jsx)(vY.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  9403: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    var lY = bY(64),
      HY = bY(29);

    function vY(YY, QY) {
      var bY;
      const [vY, qY] = (0, lY.useState)(null !== (bY = HY.k.getItem(YY)) && void 0 !== bY ? bY : QY);
      return [vY, QY => {
        HY.k.setItem(YY, QY), qY(QY)
      }]
    }
  },
  38055: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(64);

    function HY(YY) {
      let {
        attached: QY = !0,
        onWheel: bY
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const HY = (0, lY.useRef)(bY);
      HY.current = bY, (0, lY.useEffect)((() => {
        if (!QY) return;
        const bY = YY.current;

        function lY(YY) {
          var QY;
          null === (QY = HY.current) || void 0 === QY || QY.call(HY), Math.abs(YY.deltaY) <= Math.abs(YY.deltaX) || bY.scrollWidth <= bY.clientWidth || (YY.preventDefault(), bY.scrollLeft += YY.deltaY)
        }
        return bY.addEventListener("wheel", lY, {
          passive: !1
        }), () => {
          bY.removeEventListener("wheel", lY)
        }
      }), [YY, QY])
    }
  },
  38430: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      e: () => ZY
    });
    var lY = bY(11898),
      HY = bY(18),
      vY = bY(1897),
      qY = bY(38403),
      BY = bY(38419);
    const VY = "bedwarsShopKey";
    let yY = null;

    function pY(YY, QY) {
      const bY = (0, BY.E)(YY, (YY => (0, qY.f)(QY, YY, (0, lY.e)(YY, null))));
      JSON.stringify(bY) !== JSON.stringify(yY) && (yY = bY, HY.n.Rp(VY, bY, !0))
    }

    function ZY() {
      return (0, vY.f)(VY, yY)
    }
  },
  38419: (YY, QY, bY) => {
    bY.d(QY, {
      C: () => xY,
      E: () => jY,
      I: () => GY,
      J: () => DY,
      N: () => KY,
      d: () => FY,
      g: () => VY,
      j: () => ZY,
      l: () => AY,
      p: () => fY,
      t: () => eY,
      x: () => pY,
      y: () => yY,
      z: () => mY
    });
    var lY = bY(38421),
      HY = bY(38403),
      vY = bY(1436);
    const qY = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      BY = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function VY(YY, QY) {
      return (0, vY.p)(YY, QY) ? "upright" : (0, vY.i)(YY, QY) ? "phone" : "wide"
    }

    function yY(YY) {
      return null === YY || "recycle" === YY
    }

    function pY(YY) {
      return Object.keys(YY).some((QY => !!YY[QY].bedwars))
    }

    function ZY(YY) {
      const QY = [],
        bY = [];
      for (const lY of (0, HY.r)(YY)) {
        const HY = YY[lY].bedwars;
        HY ? QY.push({
          categoryKey: lY,
          tab: HY.tab
        }) : bY.push({
          categoryKey: lY,
          tab: null
        })
      }
      return [...QY, ...bY]
    }

    function fY(YY) {
      return ZY(YY).map((YY => {
        let {
          categoryKey: QY
        } = YY;
        return QY
      }))
    }

    function CY(YY, QY) {
      var bY, lY;
      return null !== (bY = null === (lY = ZY(YY).find((YY => {
        let {
          tab: bY
        } = YY;
        return QY(bY)
      }))) || void 0 === lY ? void 0 : lY.categoryKey) && void 0 !== bY ? bY : null
    }

    function oY(YY) {
      for (const bY in YY) {
        var QY;
        const lY = null === (QY = YY[bY].bedwars) || void 0 === QY ? void 0 : QY.grid;
        if (lY) return lY
      }
      return null
    }

    function FY(YY, QY) {
      const bY = oY(YY);
      return bY ? "upright" === QY ? {
        ...BY,
        columns: bY.uprightColumns,
        fullTiles: !0
      } : "phone" === QY ? {
        columns: bY.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...qY,
        columns: bY.columns
      } : "upright" === QY ? BY : qY
    }

    function xY(YY, QY) {
      const bY = function(YY, QY) {
        let {
          columns: bY
        } = QY, lY = 1;
        for (const {
            categoryKey: HY,
            tab: vY
          }
          of ZY(YY)) {
          if (yY(vY)) continue;
          const QY = YY[HY].items,
            qY = Math.ceil(GY(QY).length / bY);
          lY = Math.max(lY, AY(QY).length > 0 ? qY + 1 : qY)
        }
        return lY
      }(YY, QY);
      return oY(YY) ? {
        rows: QY.maxRows,
        scrolls: QY.fullTiles || bY > QY.maxRows
      } : {
        rows: Math.min(QY.maxRows, bY),
        scrolls: bY > QY.maxRows
      }
    }

    function KY(YY, QY, bY) {
      var lY;
      const HY = oY(YY);
      return "upright" === bY && HY && null !== (lY = YY[QY].bedwars) && void 0 !== lY && lY.transposeUpright ? HY.columns : null
    }

    function eY(YY) {
      return Object.values(YY).some((YY => {
        var QY;
        return void 0 !== (null === (QY = YY.bedwars) || void 0 === QY ? void 0 : QY.chipIn)
      }))
    }

    function DY(YY, QY) {
      const bY = YY.bedwars;
      return null !== bY && void 0 !== bY && bY.lost ? "lost" : !1 === YY.canBuy || null !== bY && void 0 !== bY && bY.tiers && bY.tiers.owned >= bY.tiers.total ? "done" : QY ? "buy" : "short"
    }

    function GY(YY) {
      return (0, HY.r)(YY).filter((QY => {
        var bY;
        return !(null !== (bY = YY[QY].bedwars) && void 0 !== bY && bY.board)
      }))
    }

    function AY(YY) {
      const QY = [];
      for (const HY of lY.f)
        for (const lY in YY) {
          var bY;
          (null === (bY = YY[lY].bedwars) || void 0 === bY ? void 0 : bY.board) === HY && QY.push({
            stat: HY,
            itemKey: lY
          })
        }
      return QY
    }
    const LY = ["quickBuy", "luckyBlocks"];

    function mY(YY) {
      return null !== YY && LY.includes(YY)
    }

    function PY(YY) {
      var QY;
      return null !== (QY = CY(YY, mY)) && void 0 !== QY ? QY : CY(YY, (YY => "upgrades" === YY))
    }

    function rY(YY, QY) {
      const bY = CY(YY, mY);
      return null !== bY && Object.values(YY[bY].items).some(QY)
    }

    function jY(YY, QY) {
      return pY(YY) ? {
        opens: PY(YY),
        goldDot: rY(YY, QY)
      } : null
    }
  },
  38267: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => FY,
      g: () => oY
    });
    bY(38275);
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(38251);

    function BY(YY, QY) {
      return Math.max(1, Math.round(YY * QY))
    }

    function VY(YY, QY) {
      const bY = QY * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        lY = function(YY, QY) {
          if (YY.lines) return BY(YY.lineThickness, QY) % 2;
          if (YY.dot) return BY(YY.dotSize, QY) % 2;
          return yY(YY, QY) % 2
        }(YY, QY),
        HY = pY(YY.lineThickness * bY, lY),
        vY = BY(YY.lineLength, bY),
        qY = Math.round(YY.gap * bY),
        VY = YY.outline > 0 ? BY(YY.outline, bY) : 0,
        fY = [];
      if (YY.lines && (fY.push({
          x: HY + qY,
          y: 0,
          w: vY,
          h: HY,
          arm: "right"
        }), fY.push({
          x: -qY - vY,
          y: 0,
          w: vY,
          h: HY,
          arm: "left"
        }), fY.push({
          x: 0,
          y: HY + qY,
          w: HY,
          h: vY,
          arm: "down"
        }), YY.tStyle || fY.push({
          x: 0,
          y: -qY - vY,
          w: HY,
          h: vY,
          arm: "up"
        }), 0 === qY && fY.push({
          x: 0,
          y: 0,
          w: HY,
          h: HY
        })), YY.dot) {
        const QY = pY(YY.dotSize * bY, lY),
          vY = YY.lines && 0 === qY && YY.dotSize > YY.lineThickness ? Math.max(QY, HY + 2) : QY,
          BY = (HY - vY) / 2;
        fY.push({
          x: BY,
          y: BY,
          w: vY,
          h: vY
        })
      }
      const CY = fY.map((YY => ({
        ...YY,
        x: YY.x - VY,
        y: YY.y - VY,
        w: YY.w + 2 * VY,
        h: YY.h + 2 * VY
      })));
      let oY = null,
        FY = null;
      if (YY.circle) {
        const QY = BY(YY.circleThickness, bY),
          vY = function(YY, QY) {
            return YY + (YY % 2 === QY ? 0 : 1)
          }(yY(YY, bY), lY),
          qY = (HY - vY) / 2;
        oY = ZY(qY, vY, QY), VY > 0 && (FY = ZY(qY - VY, vY + 2 * VY, QY + 2 * VY))
      }
      return {
        cell: HY,
        fills: fY,
        outlines: VY > 0 ? CY : [],
        ring: oY,
        ringOutline: FY
      }
    }

    function yY(YY, QY) {
      return Math.round(YY.circleRadius * QY * 2 + BY(YY.circleThickness, QY))
    }

    function pY(YY, QY) {
      return Math.max(2 - QY, 2 * Math.round((YY - QY) / 2) + QY)
    }

    function ZY(YY, QY, bY) {
      const lY = 2 * bY >= QY - 1;
      return {
        x: YY,
        y: YY,
        size: QY,
        border: Math.min(bY, Math.floor(QY / 2)),
        filled: lY
      }
    }
    var fY = bY(1418);
    const CY = 1.4;

    function oY(YY, QY) {
      return YY && QY ? `scale(${CY})` : "scale(1)"
    }

    function FY(YY) {
      return "classic" === YY.settings.style ? (0, fY.jsx)(eY, {
        ...YY
      }) : (0, fY.jsx)(rY, {
        ...YY
      })
    }
    const xY = .125;

    function KY(YY, QY) {
      const bY = {};
      if (YY.color !== qY.g.color && (bY.color = (0, qY.l)(YY.color)), YY.opacity !== qY.g.opacity && (bY.opacity = YY.opacity / 100), YY.outline !== qY.g.outline || YY.outlineColor !== qY.g.outlineColor) {
        const QY = YY.outline,
          lY = (0, qY.l)(YY.outlineColor);
        bY.textShadow = QY > 0 ? `-${QY}px 0 ${lY}, 0 ${QY}px ${lY}, ${QY}px 0 ${lY}, 0 -${QY}px ${lY}` : "none"
      }
      if (YY.size !== qY.g.size) {
        const lY = YY.size / 100;
        bY.fontSize = QY ? `calc(max(1.3rem, 18px) * ${lY})` : `calc(1.3rem * ${lY})`, bY.marginTop = `-${xY}em`, bY.transformOrigin = `50% calc(50% + ${xY}em)`
      }
      return bY
    }

    function eY(YY) {
      let {
        settings: QY,
        touch: bY,
        inPreview: lY,
        inEditor: vY,
        pressed: qY = !1,
        pressRef: BY
      } = YY;
      return (0, fY.jsx)("div", {
        className: HY()("Crosshair", {
          Touch: bY,
          CrosshairInPreview: lY,
          CrosshairInEditor: vY || lY
        }),
        ref: BY,
        style: {
          transform: oY(qY, QY.growOnClick),
          ...KY(QY, bY)
        },
        children: "+"
      })
    }

    function DY(YY, QY) {
      return YY / QY + "px"
    }

    function GY(YY, QY, bY, lY) {
      return {
        ...mY(YY, QY, bY),
        width: DY(YY.w, bY),
        height: DY(YY.h, bY),
        background: lY
      }
    }

    function AY(YY, QY, bY) {
      return {
        left: DY(YY.x, QY),
        top: DY(YY.y, QY),
        width: DY(YY.size, QY),
        height: DY(YY.size, QY),
        borderWidth: DY(YY.border, QY),
        borderColor: bY,
        background: YY.filled ? bY : void 0
      }
    }
    const LY = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function mY(YY, QY, bY) {
      const [lY, HY] = YY.arm ? LY[YY.arm] : [0, 0], vY = Math.round(QY * bY);
      return {
        left: DY(YY.x + lY * vY, bY),
        top: DY(YY.y + HY * vY, bY)
      }
    }

    function PY(YY) {
      return YY.arm ? {
        "data-arm": YY.arm,
        "data-x": YY.x,
        "data-y": YY.y
      } : {}
    }

    function rY(YY) {
      let {
        settings: QY,
        inPreview: bY,
        inEditor: lY,
        pressed: BY = !1,
        spread: yY,
        spreadRef: pY
      } = YY;
      const ZY = (0, vY.useRef)(null),
        {
          box: oY,
          dpr: FY
        } = function(YY) {
          const [QY, bY] = (0, vY.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, vY.useLayoutEffect)((() => {
            const QY = YY.current;
            if (!QY) return;
            const lY = () => {
              const YY = QY.getBoundingClientRect(),
                lY = window.devicePixelRatio || 1;
              bY((QY => QY.dpr === lY && QY.box.left === YY.left && QY.box.top === YY.top && QY.box.width === YY.width && QY.box.height === YY.height ? QY : {
                box: {
                  left: YY.left,
                  top: YY.top,
                  width: YY.width,
                  height: YY.height
                },
                dpr: lY
              }))
            };
            lY();
            const HY = new ResizeObserver(lY);
            return HY.observe(QY), window.addEventListener("resize", lY), window.addEventListener("scroll", lY, !0), () => {
              HY.disconnect(), window.removeEventListener("resize", lY), window.removeEventListener("scroll", lY, !0)
            }
          }), [YY]), QY
        }(ZY),
        xY = (0, vY.useRef)(FY);
      xY.current = FY;
      const KY = VY(QY, FY, BY && QY.growOnClick ? CY : 1),
        eY = function(YY, QY, bY) {
          const lY = Math.round((YY.left + YY.width / 2) * bY - QY / 2),
            HY = Math.round((YY.top + YY.height / 2) * bY - QY / 2);
          return {
            x: lY / bY - YY.left,
            y: HY / bY - YY.top
          }
        }(oY, KY.cell, FY),
        DY = (0, qY.l)(QY.color),
        LY = (0, qY.l)(QY.outlineColor),
        rY = (0, vY.useRef)(0);
      (0, vY.useLayoutEffect)((() => {
        if (pY) return pY.current = YY => {
          var QY;
          rY.current = YY, null === (QY = ZY.current) || void 0 === QY || QY.querySelectorAll("[data-arm]").forEach((QY => {
            Object.assign(QY.style, mY(function(YY) {
              return {
                x: Number(YY.dataset.x),
                y: Number(YY.dataset.y),
                arm: YY.dataset.arm
              }
            }(QY), YY, xY.current))
          }))
        }, () => {
          pY.current = null
        }
      }), [pY]);
      const jY = null !== yY && void 0 !== yY ? yY : rY.current;
      return (0, fY.jsx)("div", {
        ref: ZY,
        className: HY()("CrosshairShapes", {
          CrosshairInPreview: bY,
          CrosshairInEditor: lY || bY,
          CrosshairSpreads: void 0 !== pY
        }),
        children: (0, fY.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: eY.x,
            top: eY.y,
            opacity: QY.opacity / 100
          },
          children: (0, fY.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [KY.ringOutline && (0, fY.jsx)("div", {
              className: "CrosshairRing",
              style: AY(KY.ringOutline, FY, LY)
            }), KY.outlines.map(((YY, QY) => (0, fY.jsx)("div", {
              className: "CrosshairPart",
              ...PY(YY),
              style: GY(YY, jY, FY, LY)
            }, `o${QY}`))), KY.ring && (0, fY.jsx)("div", {
              className: "CrosshairRing",
              style: AY(KY.ring, FY, DY)
            }), KY.fills.map(((YY, QY) => (0, fY.jsx)("div", {
              className: "CrosshairPart",
              ...PY(YY),
              style: GY(YY, jY, FY, DY)
            }, `f${QY}`)))]
          })
        })
      })
    }
  },
  38294: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      d: () => xY,
      f: () => FY
    });
    var lY = bY(38251);
    const HY = "XH1-",
      vY = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      qY = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      BY = ["color", "outlineColor"],
      VY = 1 + 3 * BY.length + qY.length + 1,
      yY = Math.ceil(8 * VY / Math.log2(62)),
      pY = HY.length + yY;

    function ZY(YY) {
      let QY = 90;
      for (const bY of YY) QY = 31 * QY + bY & 255;
      return QY
    }
    const fY = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      CY = BigInt(fY.length);

    function oY(YY, QY) {
      let bY = 0n;
      for (const HY of YY) {
        const YY = fY.indexOf(HY);
        if (YY < 0) return null;
        bY = bY * CY + BigInt(YY)
      }
      if (bY >> BigInt(8 * QY) !== 0n) return null;
      const lY = [];
      for (let HY = 0; HY < QY; HY++) lY.unshift(Number(0xffn & bY)), bY >>= 8n;
      return lY
    }

    function FY(YY) {
      let QY = "shapes" === YY.style ? 1 : 0;
      vY.forEach(((bY, lY) => {
        YY[bY] && (QY |= 1 << lY + 1)
      }));
      const bY = [QY];
      for (const HY of BY) {
        const QY = (0, lY.h)(HY, YY[HY]);
        bY.push(QY >> 16 & 255, QY >> 8 & 255, 255 & QY)
      }
      for (const HY of qY) {
        const {
          min: QY,
          step: vY
        } = lY.c[HY];
        bY.push(Math.round(((0, lY.h)(HY, YY[HY]) - QY) / vY))
      }
      return bY.push(ZY(bY)), HY + function(YY, QY) {
        let bY = 0n;
        for (const HY of YY) bY = bY << 8n | BigInt(HY);
        let lY = "";
        for (let HY = 0; HY < QY; HY++) lY = fY[Number(bY % CY)] + lY, bY /= CY;
        return lY
      }(bY, yY)
    }

    function xY(YY) {
      for (const QY of YY.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${yY}})`, "gi"))) {
        const YY = KY(oY(QY[1], VY));
        if (YY) return YY
      }
      return null
    }

    function KY(YY) {
      if (!YY || YY.length !== VY || ZY(YY.slice(0, -1)) !== YY[YY.length - 1]) return null;
      const QY = YY[0],
        bY = {
          ...lY.g,
          style: 1 & QY ? "shapes" : "classic"
        };
      vY.forEach(((YY, lY) => {
        bY[YY] = 0 !== (QY & 1 << lY + 1)
      }));
      let HY = 1;
      for (const lY of BY) bY[lY] = YY[HY] << 16 | YY[HY + 1] << 8 | YY[HY + 2], HY += 3;
      for (const vY of qY) {
        const {
          min: QY,
          step: qY
        } = lY.c[vY];
        bY[vY] = (0, lY.h)(vY, QY + YY[HY] * qY), HY++
      }
      return bY
    }
  },
  38251: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY,
      g: () => HY,
      h: () => vY,
      l: () => yY,
      m: () => VY,
      o: () => pY,
      s: () => BY,
      t: () => qY
    });
    const lY = {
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
      HY = Object.freeze({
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

    function vY(YY, QY) {
      var bY;
      const {
        min: vY,
        max: qY,
        step: BY
      } = lY[YY];
      if (!Number.isFinite(QY)) return HY[YY];
      const VY = (null !== (bY = String(BY).split(".")[1]) && void 0 !== bY ? bY : "").length,
        yY = Number((Math.round(QY / BY) * BY).toFixed(VY));
      return Math.min(qY, Math.max(vY, yY))
    }

    function qY(YY, QY, bY) {
      const lY = "number" === typeof bY ? vY(QY, bY) : bY;
      return {
        ...YY,
        [QY]: lY
      }
    }

    function BY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(HY).every((lY => bY.includes(lY) || YY[lY] === QY[lY]))
    }

    function VY(YY) {
      return BY(YY, HY)
    }

    function yY(YY) {
      return `#${YY.toString(16).padStart(6,"0")}`
    }

    function pY(YY) {
      const QY = /^#?([0-9a-f]{6})$/i.exec(YY.trim());
      return QY ? parseInt(QY[1], 16) : null
    }
  },
  38296: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      e: () => ZY,
      h: () => fY,
      l: () => CY
    });
    var lY = bY(64),
      HY = bY(29),
      vY = bY(38294),
      qY = bY(38251);
    const BY = "crosshairCode";
    let VY = null;
    const yY = new Set;

    function pY() {
      if (null === VY) {
        var YY;
        const QY = HY.k.getItem(BY);
        VY = null !== (YY = "string" === typeof QY ? (0, vY.d)(QY) : null) && void 0 !== YY ? YY : qY.g
      }
      return VY
    }

    function ZY(YY) {
      VY = YY, (0, qY.m)(YY) ? HY.k.removeItem(BY) : HY.k.setItem(BY, (0, vY.f)(YY));
      for (const QY of yY) QY()
    }

    function fY(YY) {
      return yY.add(YY), () => {
        yY.delete(YY)
      }
    }

    function CY() {
      const [YY, QY] = (0, lY.useState)(pY);
      return (0, lY.useEffect)((() => {
        const YY = () => {
          QY(pY())
        };
        return YY(), fY(YY)
      }), []), YY
    }
  },
  38036: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      f: () => qY,
      i: () => VY,
      m: () => vY,
      p: () => pY,
      q: () => yY
    });
    var lY = bY(64),
      HY = bY(84);
    const vY = (0, lY.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      qY = (0, lY.createContext)((() => {
        console.warn("useMenuBarPlayer outside EverythingMenu")
      })),
      BY = (0, lY.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function VY(YY) {
      let {
        children: QY
      } = YY;
      const bY = (0, lY.useContext)(vY).page;
      return null === bY ? null : (0, HY.createPortal)(QY, bY)
    }

    function yY(YY) {
      ZY((0, lY.useContext)(qY), YY)
    }

    function pY(YY) {
      ZY((0, lY.useContext)(BY), YY)
    }

    function ZY(YY, QY) {
      (0, lY.useLayoutEffect)((() => {
        if (QY) return YY((YY => YY + 1)), () => {
          YY((YY => YY - 1))
        }
      }), [QY, YY])
    }
  },
  38052: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    var lY = bY(1813),
      HY = bY(1418);

    function vY(YY) {
      let {
        icon: QY
      } = YY;
      return "string" === typeof QY ? (0, HY.jsx)(lY.e, {
        name: QY
      }) : (0, HY.jsx)(QY, {})
    }
  },
  38163: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      h: () => lY
    });
    const lY = "image/jpeg",
      HY = "jpg"
  },
  38169: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      i: () => yY,
      l: () => pY
    });
    var lY = bY(2235),
      HY = bY(5849),
      vY = bY(105),
      qY = bY(2310),
      BY = bY(38163);

    function VY() {
      return !(0, vY.isMobileApp)() || lY.appBridge.supports("photos")
    }
    async function yY(YY) {
      var QY, bY;
      if ((0, vY.isMobileApp)()) {
        const {
          saved: QY
        } = await lY.appBridge.request("photos.save", {
          data: await (0, HY.f)(YY),
          mimeType: BY.h
        });
        return QY ? "saved" : "denied"
      }
      return (0, vY.isIOS)() && null !== (QY = (bY = navigator).canShare) && void 0 !== QY && QY.call(bY, {
        files: [YY]
      }) ? pY(YY) : ((0, qY.b)(YY, YY.name), "saved")
    }
    async function pY(YY) {
      try {
        return await navigator.share({
          files: [YY]
        }), "shared"
      } catch (QY) {
        if (QY instanceof DOMException && "AbortError" === QY.name) return "iQ";
        if (QY instanceof DOMException && "NotAllowedError" === QY.name) return "needsTap";
        throw QY
      }
    }
  },
  38157: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => oY,
      g: () => FY,
      i: () => xY,
      j: () => KY
    });
    var lY = bY(16),
      HY = bY(38071),
      vY = bY(2092),
      qY = bY(11963);
    const BY = 64,
      VY = 8;
    async function yY(YY) {
      try {
        const QY = await createImageBitmap(YY, {
          resizeWidth: BY,
          resizeHeight: BY,
          resizeQuality: "high"
        });
        try {
          const YY = document.createElement("canvas");
          YY.width = BY, YY.height = BY;
          const bY = YY.getContext("2d", {
            willReadFrequently: !0
          });
          return bY.drawImage(QY, 0, 0, BY, BY),
            function(YY) {
              for (let QY = 0; QY < YY.length; QY += 4)
                if (YY[QY] > VY || YY[QY + 1] > VY || YY[QY + 2] > VY) return !1;
              return !0
            }(bY.getImageData(0, 0, BY, BY).data)
        } finally {
          QY.close()
        }
      } catch (QY) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", QY), !1
      }
    }
    var pY = bY(38163);
    const ZY = 8294400,
      fY = .92,
      CY = 3;
    class oY extends Error {
      constructor(YY) {
        super(`The photo came out blank ${YY} times`), this.name = "BlankPhotoError"
      }
    }

    function FY() {
      (0, vY.l)(), lY.d.set({
        screenshotMode: !0
      })
    }

    function xY() {
      lY.d.set({
        screenshotMode: !1
      })
    }
    async function KY() {
      const YY = performance.now(),
        QY = await async function(YY, QY) {
          let bY = 0;
          for (; bY < CY;) {
            let HY;
            try {
              HY = await YY()
            } catch (lY) {
              if (0 === bY) throw lY;
              return {
                outcome: "failed",
                error: lY,
                blanks: bY
              }
            }
            if (!await QY(HY)) return {
              outcome: "saved",
              blob: HY,
              blanks: bY
            };
            bY++
          }
          return {
            outcome: "refused",
            blanks: bY
          }
        }((async () => {
          const {
            width: YY,
            height: QY,
            scale: bY
          } = function(YY, QY, bY) {
            const lY = Math.max(1, YY),
              HY = Math.max(1, QY),
              vY = Math.min(Math.max(1, bY), Math.sqrt(ZY / (lY * HY)));
            return {
              width: Math.round(lY * vY),
              height: Math.round(HY * vY),
              scale: vY
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await HY.devTools.capturePhoto(YY, QY, {
            scale: bY,
            type: pY.h,
            quality: fY
          })).blob
        }), yY);
      if (QY.blanks > 0) {
        const lY = (0, qY.e)();
        bY.e(340).then((() => bY(43698))).then((bY => {
          let {
            reportBlankPhoto: HY
          } = bY;
          HY(QY.blanks, QY.outcome, YY, lY)
        })).catch((YY => {
          console.warn("Screenshot mode: couldn't report a blank photo", YY)
        }))
      }
      switch (QY.outcome) {
        case "saved":
          return new File([QY.blob], function(YY) {
            const QY = YY => String(YY).padStart(2, "0"),
              bY = `${YY.getFullYear()}${QY(YY.getMonth()+1)}${QY(YY.getDate())}`,
              lY = `${QY(YY.getHours())}${QY(YY.getMinutes())}${QY(YY.getSeconds())}`;
            return `bloxd-${bY}-${lY}.${pY.d}`
          }(new Date), {
            type: pY.h
          });
        case "refused":
          throw new oY(QY.blanks);
        case "failed":
          throw QY.error
      }
    }
  },
  38403: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      f: () => vY,
      j: () => HY,
      n: () => VY,
      r: () => qY
    });
    var lY = bY(739);

    function HY(YY, QY) {
      return !(0, lY.E)(QY) && !(0, lY.E)(YY) && QY in YY
    }

    function vY(YY, QY, bY) {
      var HY, vY;
      return (isNaN(bY) || (0, lY.E)(QY.currency) || !(0, lY.E)(YY) && QY.currency in YY && bY <= YY[QY.currency].amount) && (null === (HY = QY.canBuy) || void 0 === HY || HY) && !(null !== (vY = QY.hidden) && void 0 !== vY && vY)
    }

    function qY(YY) {
      return YY ? Object.keys(YY).sort(((QY, bY) => {
        var lY, HY, vY, qY;
        const BY = (null !== (lY = null === (HY = YY[bY]) || void 0 === HY ? void 0 : HY.sortPriority) && void 0 !== lY ? lY : 0) - (null !== (vY = null === (qY = YY[QY]) || void 0 === qY ? void 0 : qY.sortPriority) && void 0 !== vY ? vY : 0);
        return 0 !== BY ? BY : QY.localeCompare(bY)
      })) : []
    }
    const BY = 3e3,
      VY = "openShopOnCategory"
  },
  38660: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY,
      g: () => BY
    });
    var lY = bY(64),
      HY = bY(7315),
      vY = bY(105),
      qY = bY(2596);

    function BY(YY, QY, bY, qY) {
      (0, lY.useEffect)((() => {
        var lY;
        const BY = (0, HY.c)();
        if (!QY || null === BY || (0, vY.isMobileApp)()) return;
        const VY = null === (lY = YY.current) || void 0 === lY ? void 0 : lY.querySelector(bY);
        return VY ? BY(VY, qY) : void 0
      }), [YY, QY, bY, qY])
    }

    function VY(YY) {
      const QY = (0, lY.useRef)(null);
      return BY(QY, YY, ".InvenBody", (0, qY.h)("inventory", (YY => null !== YY.chest)) ? "chest" : "inventory"), QY
    }
  },
  38313: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      f: () => qY,
      j: () => VY,
      n: () => yY,
      q: () => BY
    });
    var lY = bY(105),
      HY = bY(2310);
    const vY = ".bloxdreplay",
      qY = "application/octet-stream";

    function BY() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${vY}`
    }

    function VY() {
      return !(0, lY.isMobileApp)()
    }

    function yY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BY();
      return (0, HY.b)(new Blob([YY], {
        type: qY
      }), QY), QY
    }
  },
  38686: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      g: () => vY
    });
    var lY = bY(12191);
    let HY = {
      open: async () => {
        throw new Error(lY.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function vY(YY) {
      HY = YY
    }

    function qY() {
      return HY
    }
  },
  12191: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      i: () => yY,
      k: () => pY,
      l: () => VY
    });
    var lY = bY(18);
    const HY = 1500,
      vY = 1e3,
      qY = {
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
      BY = new Set(Object.values(qY).filter((YY => "Error" === YY.type)).map((YY => YY.text)));

    function VY(YY) {
      return YY instanceof Error && BY.has(YY.message) ? YY.message : void 0
    }

    function yY(YY) {
      lY.n.Rp("hideBottomMessage", YY.text)
    }

    function pY(YY) {
      var QY;
      const bY = null !== (QY = YY.timeoutMs) && void 0 !== QY ? QY : "Error" === YY.type ? HY : vY;
      lY.n.Rp("showBottomMessage", {
        message: YY.text,
        timeoutLength: bY,
        type: YY.type
      })
    }
  },
  38244: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      e: () => HY
    });
    var lY = bY(16);

    function HY(YY, QY) {
      return YY && !QY
    }

    function vY() {
      return HY(lY.d.get("isTouchScreen"), lY.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  7315: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      e: () => HY
    });
    let lY = null;

    function HY(YY) {
      lY = YY
    }

    function vY() {
      return lY
    }
  },
  38525: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    const lY = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      HY = {
        ...lY,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vY = {
        player: lY,
        store: HY,
        showcase: {
          ...HY,
          target: [0, 1.9, 0]
        }
      }
  },
  38074: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY
    });
    const lY = new Set(["chunkBorders"])
  },
  38071: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      coreDevTools: () => HY,
      devTools: () => vY
    });
    var lY = bY(1636);
    const HY = {
      tools: bY(38074).e,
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
    const vY = new class {
      constructor() {
        this.host = HY
      }
      setHost(YY) {
        this.host = null !== YY && void 0 !== YY ? YY : HY
      }
      supports(YY) {
        return this.host.tools.has(YY)
      }
      downloadScene(YY, QY) {
        return this.host.downloadScene(YY, QY)
      }
      setAmbientLightIntensity(YY) {
        return this.host.setAmbientLightIntensity(YY)
      }
      capturePhoto(YY, QY, bY) {
        return this.host.capturePhoto(YY, QY, bY)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, lY.R)((() => {
      vY.setHost(HY)
    }))
  },
  38520: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => yY
    });
    var lY = bY(2004),
      HY = bY(38525);

    function vY(YY) {
      var QY;
      return {
        ...HY.b.store,
        yaw: HY.b.store.yaw + (null !== (QY = lY.e[YY].previewYaw) && void 0 !== QY ? QY : 0)
      }
    }

    function qY(YY, QY) {
      YY instanceof Promise ? YY.then(QY).catch((YY => {
        console.error("Couldn't open the preview", YY)
      })) : QY(YY)
    }
    class BY {
      constructor(YY) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, qY(YY, (YY => {
          this.closed ? YY.close() : (this.opened = YY, null !== this.size && YY.resize(this.size.width, this.size.height), null !== this.view && YY.show(this.view))
        }))
      }
      show(YY) {
        var QY;
        this.view = YY, null === (QY = this.opened) || void 0 === QY || QY.show(YY)
      }
      resize(YY, QY) {
        var bY;
        this.size = {
          width: YY,
          height: QY
        }, null === (bY = this.opened) || void 0 === bY || bY.resize(YY, QY)
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.opened) || void 0 === YY || YY.close(), this.opened = null
      }
    }
    class VY {
      constructor(YY) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(YY).then((YY => YY.ready)), qY(YY, (YY => {
          if (this.closed) YY.close();
          else {
            this.opened = YY, null !== this.size && YY.resize(...this.size);
            for (const [QY, bY] of this.cosmetics) YY.setCosmetic(QY, bY);
            null !== this.armour && YY.setArmour(this.armour), this.still && YY.setStill(!0), this.parked && YY.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var YY, QY;
        return null !== (YY = null === (QY = this.opened) || void 0 === QY ? void 0 : QY.isReady()) && void 0 !== YY && YY
      }
      setCosmetic(YY, QY) {
        var bY;
        this.cosmetics.set(YY, QY), null === (bY = this.opened) || void 0 === bY || bY.setCosmetic(YY, QY)
      }
      setNametag(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setNametag(YY)
      }
      playEmote(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.playEmote(YY)
      }
      setArmour(YY) {
        var QY;
        this.armour = YY, null === (QY = this.opened) || void 0 === QY || QY.setArmour(YY)
      }
      setParked(YY) {
        var QY;
        this.parked = YY, null === (QY = this.opened) || void 0 === QY || QY.setParked(YY)
      }
      setStill(YY) {
        var QY;
        this.still = YY, null === (QY = this.opened) || void 0 === QY || QY.setStill(YY)
      }
      setOrbit(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setOrbit(YY)
      }
      resetCamera() {
        var YY;
        null === (YY = this.opened) || void 0 === YY || YY.resetCamera()
      }
      setZoom(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setZoom(YY)
      }
      async untilDrawn(YY) {
        var QY;
        await this.ready, await (null === (QY = this.opened) || void 0 === QY ? void 0 : QY.untilDrawn(YY))
      }
      resize() {
        for (var YY, QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        this.size = bY, null === (YY = this.opened) || void 0 === YY || YY.resize(...bY)
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.opened) || void 0 === YY || YY.close(), this.opened = null
      }
    }
    const yY = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(YY) {
        this.host = YY
      }
      setDefaultHost(YY) {
        this.makeDefault = YY
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(YY) {
        return new BY(this.current().openMob(YY))
      }
      openPet(YY) {
        return new BY(this.current().openPet(YY))
      }
      openMobLineup(YY) {
        return new BY(this.current().openMobLineup(YY))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(YY, QY) {
        return new VY(this.current().openCharacter(YY, QY))
      }
    }
  },
  38514: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY.b,
      d: () => qY,
      f: () => lY.f
    });
    var lY = bY(38520);
    class HY {
      constructor(YY) {
        this.load = YY, this.loaded = null, this.loading = null
      }
      run(YY) {
        return null !== this.loaded ? YY(this.loaded) : (this.loading ??= this.load().then((YY => (this.loaded = YY, YY)), (YY => {
          throw this.loading = null, YY
        })), this.loading.then(YY))
      }
    }
    class vY {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new HY((() => Promise.all([bY.e(132), bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(344), bY.e(320), bY.e(319), bY.e(104), bY.e(241), bY.e(130), bY.e(308), bY.e(247), bY.e(155), bY.e(208), bY.e(103), bY.e(343), bY.e(121), bY.e(298)]).then((() => bY(43803))))), this.characterScene = new HY((() => Promise.all([bY.e(132), bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(199), bY.e(344), bY.e(320), bY.e(319), bY.e(104), bY.e(241), bY.e(273), bY.e(130), bY.e(308), bY.e(125), bY.e(247), bY.e(155), bY.e(208), bY.e(103), bY.e(343), bY.e(121), bY.e(206)]).then((() => bY(44786)))))
      }
      openMob(YY) {
        return this.mobScene.run((QY => QY.openMobPreview(YY)))
      }
      openPet(YY) {
        return this.mobScene.run((QY => QY.openPetPreview(YY)))
      }
      openMobLineup(YY) {
        return this.mobScene.run((QY => QY.openMobLineupPreview(YY)))
      }
      openCharacter(YY, QY) {
        return this.characterScene.run((bY => bY.openCharacterPreview(YY, QY)))
      }
    }

    function qY(YY) {
      return lY.f.openMobLineup(YY)
    }
    lY.f.setDefaultHost((() => new vY))
  },
  38064: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      "x" === bY ? YY.scrollLeft = Math.min(QY.offsetLeft, Math.max(YY.scrollLeft, QY.offsetLeft + QY.offsetWidth - YY.clientWidth)) : YY.scrollTop = Math.min(QY.offsetTop, Math.max(YY.scrollTop, QY.offsetTop + QY.offsetHeight - YY.clientHeight))
    }
    bY.d(QY, {
      c: () => lY
    })
  },
  7679: (YY, QY, bY) => {
    function lY(YY, QY) {
      return qY(YY, QY)
    }

    function HY(YY, QY) {
      return qY(vY(YY), vY(QY))
    }

    function vY(YY) {
      var QY, bY, lY, HY, vY;
      return {
        textureOverrides: null !== (QY = YY.textureOverrides) && void 0 !== QY ? QY : {},
        modelOverrides: null !== (bY = YY.modelOverrides) && void 0 !== bY ? bY : {},
        skyBoxes: null !== (lY = YY.skyBoxes) && void 0 !== lY ? lY : {},
        customCss: null !== (HY = YY.customCss) && void 0 !== HY ? HY : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (vY = YY.animations) && void 0 !== vY ? vY : {}
      }
    }

    function qY(YY, QY) {
      if (YY === QY) return !0;
      if ("object" !== typeof YY || "object" !== typeof QY || null === YY || null === QY || Array.isArray(YY) !== Array.isArray(QY)) return !1;
      const bY = YY,
        lY = QY,
        HY = Object.keys(bY);
      return HY.length === Object.keys(lY).length && HY.every((YY => Object.prototype.hasOwnProperty.call(lY, YY) && qY(bY[YY], lY[YY])))
    }
    bY.d(QY, {
      d: () => HY,
      h: () => lY
    })
  },
  7674: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      f: () => BY
    });
    var lY = bY(2900),
      HY = bY(7679);
    let vY = null;

    function qY(YY) {
      vY = {
        pack: YY.metaData.id === lY.c ? null : YY
      }
    }

    function BY(YY) {
      return !(null === vY || !(0, HY.h)(vY.pack, YY)) && (vY = null, !0)
    }
  },
  38385: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      i: () => qY,
      m: () => yY,
      p: () => VY
    });
    var lY = bY(446);
    const HY = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      vY = {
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

    function qY(YY) {
      var QY;
      return null !== (QY = vY[YY]) && void 0 !== QY ? QY : {
        translationKey: ""
      }
    }
    const BY = {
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

    function VY(YY) {
      return HY.includes(YY)
    }

    function yY(YY) {
      var QY;
      return !0 === (null === YY || void 0 === YY || null === (QY = YY.customAttributes) || void 0 === QY ? void 0 : QY.cannotEnchant)
    }

    function pY(YY) {
      const QY = Math.sin(YY / 80),
        bY = YY => {
          if (YY <= 0) return 0;
          if (YY > 1) return 1;
          let QY = 0;
          const bY = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let lY = 0; lY < bY.length; lY++) {
            QY += (lY % 2 === 0 ? 1 : -1) * bY[lY] * Math.pow(YY, 2 + lY) / (2 + lY)
          }
          return 72 * QY
        },
        lY = .3 - .78 * QY,
        HY = .5 - .78 * QY,
        vY = .6 - .7 * QY,
        qY = .8 - .6 * QY;
      let BY = bY(lY),
        VY = bY(HY) - BY,
        yY = bY(vY) - VY - BY,
        pY = bY(qY) - yY - VY - BY;
      lY < .041 && (VY /= 1 - BY, yY /= 1 - BY, pY /= 1 - BY, BY = 0), HY < .041 && (BY /= 1 - VY, yY /= 1 - VY, pY /= 1 - VY, VY = 0), vY < .041 && (BY /= 1 - yY, VY /= 1 - yY, pY /= 1 - yY, yY = 0), qY < .041 && (BY /= 1 - pY, VY /= 1 - pY, yY /= 1 - pY, pY = 0);
      return {
        commonProb: BY,
        uncommonProb: VY,
        rareProb: yY,
        epicProb: pY,
        legendaryProb: 1 - (pY + yY + VY + BY)
      }
    }

    function ZY(YY, QY) {
      const {
        min: bY,
        max: HY
      } = BY[YY][QY], vY = lY.d.sampleUniformIntDistribution(bY, HY, "includeMax");
      return {
        ...pY(vY),
        level: vY
      }
    }
  },
  38421: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY,
      f: () => HY
    });
    const lY = "bedwarsQuickBuy",
      HY = ["damage", "protection", "generator"]
  },
  38275: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);