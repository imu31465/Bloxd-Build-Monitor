export const id = 111;
export const ids = [111, 286, 287];
export const modules = {
  38678: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      i: () => jw,
      l: () => pw,
      m: () => uw
    });
    var Fw = Uw(472),
      Dw = Uw(38686);

    function uw(ww) {
      return Object.entries(ww).sort(((ww, Pw) => Pw[1] - ww[1]))
    }

    function jw(ww, Pw) {
      var Uw, Fw;
      return null !== (Uw = null === Pw || void 0 === Pw || null === (Fw = Pw[ww]) || void 0 === Fw ? void 0 : Fw.icon) && void 0 !== Uw ? Uw : `${ww} Enchantment`
    }

    function pw(ww, Pw) {
      var Uw;
      return `${ww}\xa0${null!==(Uw=(0,Fw.I)(Pw))&&void 0!==Uw?Uw:Pw}`
    }

    function ow(ww, Pw, Uw) {
      const ow = uw(Pw),
        Lw = (0, Fw.Ab)(ww);
      Lw.push(ww ? "\n\n" : "\n");
      for (const [Fw, Dw] of ow) Lw.push({
        icon: jw(Fw, Uw),
        style: {
          fontSize: "1.5rem"
        }
      }), Lw.push({
        str: `${pw(Fw,Dw)}\n`
      });
      Lw.push({
        str: "\n"
      });
      for (const [Fw, uw] of ow) {
        var Kw, tw;
        const ww = jw(Fw, Uw),
          Pw = null !== (Kw = null === Uw || void 0 === Uw || null === (tw = Uw[Fw]) || void 0 === tw ? void 0 : tw.description) && void 0 !== Kw ? Kw : (0, Dw.f)(Fw);
        Lw.push({
          icon: ww,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Lw.push({
          str: Pw,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Lw.push({
          str: "\n"
        })
      }
      return Lw
    }
  },
  38692: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ew,
      d: () => aw,
      f: () => nw,
      i: () => Kw,
      k: () => sw,
      m: () => Qw,
      o: () => Ew,
      p: () => Ww,
      t: () => tw,
      v: () => hw
    });
    var Fw = Uw(785),
      Dw = Uw(459),
      uw = Uw(797),
      jw = Uw(472),
      pw = Uw(4e3),
      ow = Uw(38694),
      Lw = Uw(38678);

    function Kw(ww, Pw) {
      var Uw;
      let {
        player: Fw,
        chestOrCreative: Dw
      } = ww;
      var uw;
      return Pw < Fw.length ? null !== (uw = Fw[Pw]) && void 0 !== uw ? uw : null : null !== (Uw = Dw[Pw - Fw.length]) && void 0 !== Uw ? Uw : null
    }

    function tw(ww, Pw) {
      var Uw, Dw;
      const uw = ww.player.length;
      if (Pw >= uw || !ww.chest) return [0, uw - Fw.b.length];
      const [jw, pw] = null !== (Uw = null === (Dw = (0, ow.c)(ww.chest.type)) || void 0 === Dw ? void 0 : Dw.quickMoveRange) && void 0 !== Uw ? Uw : [0, ww.chest.numSlots];
      return [uw + jw, uw + pw]
    }

    function ew(ww) {
      var Pw;
      return null !== (Pw = ww.amount) && void 0 !== Pw ? Pw : 0
    }

    function Qw(ww) {
      return 0 === ww.button || void 0 === ww.button
    }

    function hw(ww) {
      return !!ww.shiftKey
    }

    function Ew(ww) {
      return "touches" in ww || "touch" === ww.pointerType || "pen" === ww.pointerType
    }
    const Zw = new Set,
      gw = 50;

    function Ww(ww, Pw) {
      var Uw;
      const Fw = null === (Uw = ww[Pw]) || void 0 === Uw ? void 0 : Uw.displayName;
      return (0, uw.C)(Fw) ? "string" !== typeof Pw ? "" : (!Zw.has(Pw) && Zw.size < gw && (Zw.add(Pw), console.warn(`No item called "${Pw}", so its hover shows the name as given`)), Pw) : Fw
    }

    function nw(ww, Pw, Uw) {
      var Fw, ow, Kw, tw, ew, Qw, hw, Ew, Zw, gw, nw, sw, aw, Aw;
      const lw = ww.attributes,
        dw = null !== (Fw = null === (ow = Pw[ww.name]) || void 0 === ow ? void 0 : ow.rootName) && void 0 !== Fw ? Fw : ww.name,
        Hw = null !== (Kw = null !== (tw = lw.customDisplayName) && void 0 !== tw ? tw : null === (ew = Pw[ww.name]) || void 0 === ew ? void 0 : ew.displayName) && void 0 !== Kw ? Kw : Ww(Pw, dw);
      let qw = Hw;
      const Mw = null === (Qw = lw.customAttributes) || void 0 === Qw ? void 0 : Qw.enchantmentTier;
      Mw && (qw = (0, jw.Ab)(Hw, {
        colour: jw.tb[Mw]
      }));
      const mw = null !== (hw = null !== (Ew = null !== (Zw = function(ww, Pw) {
        var Uw;
        if (void 0 === ww || null !== (Uw = Pw.customAttributes) && void 0 !== Uw && Uw.author) return ww;
        const Fw = (0, Dw.xc)(ww);
        return Fw.every((ww => "string" === typeof ww)) ? ww : Fw.map((ww => "string" === typeof ww ? ww : {
          icon: ww.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(lw.customDescription, lw)) && void 0 !== Zw ? Zw : null === (gw = Pw[ww.name]) || void 0 === gw ? void 0 : gw.description) && void 0 !== Ew ? Ew : null === (nw = Pw[dw]) || void 0 === nw ? void 0 : nw.description) && void 0 !== hw ? hw : "";
      let fw = mw;
      if (null !== (sw = lw.customAttributes) && void 0 !== sw && sw.enchantments) fw = (0, Lw.e)(mw, lw.customAttributes.enchantments, lw.customAttributes.enchantmentData);
      else if (Uw[dw]) fw = (0, jw.Ab)(mw), fw.push({
        str: "\n"
      }), fw.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (aw = lw.customAttributes) && void 0 !== aw && aw.mobSettings) {
        var Bw, zw;
        const ww = lw.customAttributes.mobSettings;
        var Yw, Sw;
        if (fw = [], (0, uw.C)(lw.customAttributes.health) || (fw.push({
            str: "\n"
          }), fw.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), fw.push({
            str: " "
          }), fw.push({
            str: lw.customAttributes.health.toString()
          }), (0, uw.C)(ww.maxHealth) || (fw.push({
            str: "/"
          }), fw.push({
            str: ww.maxHealth.toString()
          }))), !(0, uw.C)(ww.attackDamage) && ww.attackDamage > 0 && (fw.push({
            str: "\n"
          }), fw.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), fw.push({
            str: " "
          }), fw.push({
            str: ww.attackDamage.toString()
          })), !(0, uw.C)(ww.secondaryAttackDamage) && ww.secondaryAttackDamage > 0 && (fw.push({
            str: "\n"
          }), fw.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), fw.push({
            str: " "
          }), fw.push({
            str: ww.secondaryAttackDamage.toString()
          })), (0, uw.C)(ww.baseRunningSpeed) || (fw.push({
            str: "\n"
          }), fw.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), fw.push({
            str: " "
          }), fw.push({
            str: ww.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ww.metaInfo) fw.push({
          str: "\n"
        }), fw.push({
          str: {
            translationKey: "general:has"
          }
        }), fw.push({
          str: " "
        }), fw.push({
          icon: null !== (Yw = null === (Sw = ww.tameInfo) || void 0 === Sw ? void 0 : Sw.saddleItemName) && void 0 !== Yw ? Yw : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (fw.push({
            str: "\n"
          }), fw.push({
            str: "\n"
          }), ww.petInfo && null !== (Bw = ww.tameInfo) && void 0 !== Bw && Bw.supportsFriendship) {
          const Pw = pw.c.getIconsFromFriendshipPoints(ww.petInfo.friendshipPoints);
          for (const ww of Pw) fw.push({
            icon: ww,
            style: {
              fontSize: "1.5em"
            }
          });
          fw.push({
            str: "\n"
          });
          const Uw = pw.c.getMobHungerLevel(ww.petInfo.lastFedAt);
          for (const ww of pw.c.hungerLevelIcons[Uw]) fw.push({
            icon: ww,
            style: {
              fontSize: "1.5em"
            }
          });
          fw.push({
            str: " "
          }), fw.push({
            str: pw.c.hungerLevelTranslations[Uw],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ww.tameInfo && null !== (zw = ww.tameInfo) && void 0 !== zw && zw.supportsFriendship) {
          var iw, kw;
          let Pw = null !== (iw = ww.tameInfo.likedFoods) && void 0 !== iw ? iw : [];
          fw.push({
            str: "\n"
          }), fw.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pw.c.feedTextColours[pw.c.MobFoodType.Superliked]
            }
          }), fw.push({
            str: " "
          }), null !== (kw = ww.petInfo) && void 0 !== kw && kw.superlikedFoodKnown ? (fw.push({
            icon: ww.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Pw = Pw.filter((Pw => Pw !== ww.petInfo.superlikedFood))) : fw.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), fw.push({
            str: "\n"
          }), fw.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pw.c.feedTextColours[pw.c.MobFoodType.Liked]
            }
          }), fw.push({
            str: " "
          });
          for (const ww of Pw) fw.push({
            icon: ww,
            style: {
              fontSize: "1.5em"
            }
          });
          fw.push({
            str: "\n"
          }), fw.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pw.c.feedTextColours[pw.c.MobFoodType.Neutral]
            }
          }), fw.push({
            str: " "
          });
          for (const Uw of null !== (xw = ww.tameInfo.neutralFoods) && void 0 !== xw ? xw : []) {
            var xw;
            fw.push({
              icon: Uw,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          fw.push({
            str: "\n"
          }), fw.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pw.c.feedTextColours[pw.c.MobFoodType.Disliked]
            }
          }), fw.push({
            str: " "
          });
          for (const Uw of null !== (Gw = ww.tameInfo.dislikedFoods) && void 0 !== Gw ? Gw : []) {
            var Gw;
            fw.push({
              icon: Uw,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        fw.length > 0 ? (fw.shift(), fw.unshift(...(0, jw.Ab)(mw))) : fw = (0, jw.Ab)(mw)
      }
      return {
        name: qw,
        desc: fw,
        fontStyle: null !== (Aw = lw.customAttributes) && void 0 !== Aw && Aw.author ? "italic" : "normal"
      }
    }

    function sw(ww, Pw, Uw, Fw) {
      const Dw = Kw(ww, Uw),
        uw = Kw(ww, Fw);
      if (!Dw) return !1;
      const jw = Pw[Dw.name].armourReduction,
        pw = Pw[uw.name].armourReduction;
      if (pw === jw) {
        var ow, Lw, tw, ew;
        const ww = null !== (ow = null === (Lw = Dw.attributes.customAttributes) || void 0 === Lw ? void 0 : Lw.enchantmentTier) && void 0 !== ow ? ow : "Tier 0",
          Pw = null !== (tw = null === (ew = uw.attributes.customAttributes) || void 0 === ew ? void 0 : ew.enchantmentTier) && void 0 !== tw ? tw : "Tier 0";
        return parseInt(ww.replace("Tier ", "")) >= parseInt(Pw.replace("Tier ", ""))
      }
      return jw > pw
    }

    function aw(ww) {
      let Pw;
      if ("number" === typeof ww) {
        const Uw = document.querySelector(`[data-inven-idx="${ww}"]`);
        if (!Uw) return null;
        Pw = Uw.getBoundingClientRect()
      } else Pw = ww.getBoundingClientRect();
      return {
        x: Pw.left + Pw.width / 2,
        y: Pw.top + Pw.height / 2
      }
    }
  },
  38438: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Qw,
      d: () => hw,
      e: () => Ew
    });
    var Fw = Uw(1597),
      Dw = Uw(76),
      uw = Uw(38441),
      jw = Uw(1768),
      pw = Uw(6985),
      ow = Uw(4282),
      Lw = Uw(127),
      Kw = Uw(2683),
      tw = Uw(1951),
      ew = Uw(1428);

    function Qw(ww) {
      let {
        show: Pw,
        onClose: Uw
      } = ww;
      const {
        requestedGameNameWithVariation: Dw,
        lobbyName: uw,
        shownLobbyName: jw
      } = (0, Kw.i)("connectedGame"), Qw = (0, ow.b)(Dw, uw, !1);
      return Lw.featureFlags.canUseInviteLinks && (0, ew.jsx)(pw.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Pw,
        close: Uw,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, ew.jsxs)(Fw.d, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, ew.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, ew.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, ew.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Qw ? (0, ew.jsx)(tw.d, {}) : Qw, (0, ew.jsx)("br", {}), "Lobby Name: ", jw, (0, ew.jsx)("br", {}), (0, ew.jsx)("br", {}), (0, ew.jsx)("br", {}), (0, ew.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, ew.jsx)(hw, {})]
        })
      })
    }

    function hw() {
      var ww;
      const Pw = null !== (ww = Ew(Lw.featureFlags.canUseInviteLinks)) && void 0 !== ww ? ww : "Loading Link...";
      return Lw.featureFlags.canUseInviteLinks && (0, ew.jsx)(uw.b, {
        text: Pw
      })
    }

    function Ew(ww) {
      const [Pw, Uw] = (0, Dw.useState)(null);
      return (0, Dw.useEffect)((() => {
        if (!ww) return;
        let Pw = !0;
        return (0, jw.r)().then((ww => {
          Pw && Uw(ww)
        })).catch((ww => {
          console.error("Failed to get invite link:", ww)
        })), () => {
          Pw = !1
        }
      }), [ww]), Pw
    }
  },
  38293: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => gw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(97),
      pw = Uw(38300),
      ow = Uw(38281),
      Lw = Uw(9719),
      Kw = Uw(5241),
      tw = Uw(5074),
      ew = Uw(1448),
      Qw = Uw(38305),
      hw = Uw(1182),
      Ew = Uw(5247),
      Zw = Uw(1428);

    function gw(ww) {
      let {
        tabs: Pw,
        value: Uw,
        onChange: Fw,
        ariaLabel: gw,
        reselectable: Ww,
        rowRef: nw,
        swipeable: sw = !1,
        dropdown: aw = !1
      } = ww;
      const Aw = (0, uw.useRef)(null),
        lw = null !== nw && void 0 !== nw ? nw : Aw,
        {
          tabs: dw,
          body: Hw
        } = (0, uw.useContext)(ow.k);
      (0, Lw.g)(Hw, sw && null !== dw, (ww => {
        const Dw = Pw.findIndex((ww => ww.value === Uw)),
          uw = Pw[Dw + ww];
        void 0 !== uw && Fw(uw.value)
      }));
      const qw = (0, hw.k)(ew.s) || aw;
      if ((0, Qw.d)(lw, {
          attached: null !== dw
        }), (0, uw.useLayoutEffect)((() => {
          const ww = lw.current,
            Pw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".SegmentedToggleOptionSelected");
          ww && Pw && (0, Ew.d)(ww, Pw, "x")
        }), [Uw, dw, lw, qw]), null === dw) return null;
      const Mw = Pw.map((ww => ({
        value: ww.value,
        label: (0, Zw.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": ww.value,
          children: [(0, Zw.jsx)(pw.c, {
            icon: ww.icon
          }), (0, Zw.jsx)("span", {
            className: "MenuBarTabLabel",
            children: ww.label
          })]
        }),
        ariaLabel: ww.label
      })));
      return (0, jw.createPortal)((0, Zw.jsxs)("div", {
        ref: lw,
        className: Dw()({
          MenuBarTabsDropdown: qw,
          MenuBarTabs: !qw
        }),
        children: [qw && (0, Zw.jsx)(Kw.b, {
          options: Mw,
          value: Uw,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: ww => {
            Fw(ww.value)
          }
        }), !qw && (0, Zw.jsx)(tw.c, {
          options: Mw,
          value: Uw,
          padTabs: "2",
          ariaLabel: gw,
          reselectable: Ww,
          onChange: Fw
        })]
      }), dw)
    }
  },
  38285: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Zw,
      e: () => Ww,
      g: () => gw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(38281),
      pw = Uw(38293),
      ow = Uw(38307),
      Lw = Uw(38311),
      Kw = Uw(1448),
      tw = Uw(1182),
      ew = Uw(5247),
      Qw = Uw(18),
      hw = Uw(4564),
      Ew = Uw(1428);
    const Zw = (0, uw.forwardRef)((function(ww, Pw) {
      let {
        className: Uw,
        bleed: Fw = !1,
        ...uw
      } = ww;
      return (0, Ew.jsx)("div", {
        ref: Pw,
        className: Dw()("FullScreenMenu", {
          FullScreenMenuBleed: Fw
        }, Uw),
        ...uw
      })
    }));

    function gw() {
      const {
        gameState: ww
      } = (0, Qw.p)(["gameState"]);
      return (0, tw.k)(Kw.k) ? "upright" : !(0, Qw.g)(ww) && (0, hw.g)() ? "sideways" : null
    }

    function Ww(ww) {
      let {
        tabs: Pw,
        value: Uw,
        onChange: Fw,
        ariaLabel: Kw,
        reselectable: tw = !1,
        swipeable: Qw = !1,
        tabsRef: hw,
        tallTabs: Zw = !1,
        children: Ww
      } = ww;
      const nw = null !== gw();
      (0, jw.o)(!nw);
      const sw = (0, uw.useRef)(null),
        aw = (0, uw.useCallback)((ww => {
          sw.current = ww, null === hw || void 0 === hw || hw(ww)
        }), [hw]);
      return (0, uw.useLayoutEffect)((() => {
        const ww = sw.current,
          Pw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".ActiveMenuSideBarBodyTab");
        ww && Pw && (0, ew.d)(ww, Pw, "y")
      }), [Uw, nw]), (0, Ew.jsxs)("div", {
        className: Dw()("TabbedMenu", {
          TabbedMenuTabsInBar: nw
        }),
        children: [nw && (0, Ew.jsx)(pw.e, {
          tabs: Pw,
          value: Uw,
          onChange: Fw,
          ariaLabel: Kw,
          reselectable: tw,
          swipeable: Qw,
          dropdown: !0
        }), !nw && (0, Ew.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [(0, Ew.jsx)(ow.d, {
            place: "tabs"
          }), (0, Ew.jsx)("div", {
            ref: aw,
            className: "TabbedMenuTabs",
            children: (0, Ew.jsx)(Lw.e, {
              items: Pw.map((ww => ({
                id: ww.value,
                title: ww.label,
                icon: ww.icon,
                redDot: !1
              }))),
              selectedItemId: Uw,
              ariaLabel: Kw,
              onClick: ww => {
                (ww !== Uw || tw) && Fw(ww)
              },
              tall: Zw
            })
          })]
        }), (0, Ew.jsx)("div", {
          className: "TabbedMenuContent",
          children: Ww
        })]
      })
    }
  },
  38307: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ew,
      d: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(18),
      pw = Uw(12235),
      ow = Uw(1392),
      Lw = Uw(1416),
      Kw = Uw(1409),
      tw = Uw(1527),
      ew = Uw(1853),
      Qw = Uw(1943),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        className: Pw,
        labelClassName: Uw,
        quiet: Fw,
        analyticsClick: Dw
      } = ww;
      const {
        t: uw
      } = (0, tw.F)();
      return (0, hw.jsx)(Qw.P, {
        quiet: Fw,
        className: Pw,
        analyticsClick: Dw,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, pw.b)()
        },
        children: (0, hw.jsxs)("span", {
          className: Uw,
          children: [(0, hw.jsx)(ew.b, {
            name: "right-from-bracket"
          }), (0, hw.jsx)("span", {
            className: "LeaveLobbyText",
            children: uw("settingsMenu:exitGame")
          })]
        })
      })
    }
    const Zw = (0, Fw.memo)((function(ww) {
      let {
        place: Pw
      } = ww;
      const {
        gameState: Uw
      } = (0, jw.p)(["gameState"]), Fw = (0, Kw.z)((0, Lw.c)((0, ow.i)()));
      return "inGame" !== Uw || "page" !== (null === Fw || void 0 === Fw ? void 0 : Fw.kind) ? null : (0, hw.jsx)(Ew, {
        quiet: !0,
        className: uw()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === Pw,
          MenuPageLeaveOnTabs: "tabs" === Pw
        }),
        labelClassName: "MenuPageLeaveLabel",
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, Kw.l)(Fw).toLowerCase()
        }
      })
    }))
  },
  38612: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(2683),
      pw = Uw(1428);

    function ow(ww) {
      const Pw = Math.floor(ww / 3600),
        Uw = Math.floor(ww % 3600 / 60),
        Fw = Math.floor(ww % 60),
        Dw = `${Uw.toString().padStart(2,"0")}:${Fw.toString().padStart(2,"0")}`;
      return Pw > 0 ? `${Pw}:${Dw}` : Dw
    }
    const Lw = (0, Fw.memo)((function(ww) {
      let {
        className: Pw
      } = ww;
      const {
        recording: Uw,
        seconds: Fw
      } = (0, jw.i)("replayRecorder");
      return Uw ? (0, pw.jsxs)("div", {
        className: uw()("RecordingIndicator", Pw),
        "data-camera-keeper": "",
        children: [(0, pw.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, pw.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, pw.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: ow(Fw)
        })]
      }) : null
    }))
  },
  38981: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1428);
    const jw = 21,
      pw = 2 * Math.PI * jw;

    function ow(ww) {
      let {
        tier: Pw,
        state: Uw,
        progress: Fw,
        size: ow = "large"
      } = ww;
      const Lw = Dw()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === ow,
        SeasonPassTierNodeLarge: "large" === ow,
        SeasonPassTierNodeReached: "reached" === Uw,
        SeasonPassTierNodeEarning: "earning" === Uw
      });
      if ("earning" !== Uw || "large" === ow) return (0, uw.jsx)("span", {
        className: Lw,
        children: (0, uw.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Pw
        })
      });
      const Kw = Math.max(0, Math.min(1, Fw));
      return (0, uw.jsxs)("span", {
        className: Lw,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Kw),
        children: [(0, uw.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, uw.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, uw.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: jw
          }), (0, uw.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: jw,
            strokeDasharray: `${Kw*pw} ${pw}`,
            transform: "rotate(-90 28 28)"
          }), (0, uw.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, uw.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Pw
        })]
      })
    }
  },
  8003: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(7963),
      pw = Uw(1951),
      ow = Uw(1527),
      Lw = Uw(6063),
      Kw = Uw(6193),
      tw = Uw(1853),
      ew = Uw(6067),
      Qw = Uw(8007),
      hw = Uw(8010),
      Ew = Uw(1428);

    function Zw(ww) {
      let {
        folderName: Pw,
        onTexturePackUpdated: Dw,
        disabled: Zw = !1,
        maxFileSizeMb: gw,
        packOwner: Ww
      } = ww;
      const {
        t: nw
      } = (0, ow.F)(), [sw, aw] = (0, Fw.useState)(!1), [Aw, lw] = (0, Fw.useState)(null), [dw, Hw] = (0, Fw.useState)(null), qw = (0, Fw.useRef)(null);
      async function Mw(ww) {
        aw(!0);
        try {
          const Pw = await (0, Lw.o)(ww);
          if ("customGame" === Ww && (0, Kw.n)(Pw)) return void lw(nw(Kw.d));
          if (void 0 !== gw) {
            const ww = JSON.stringify(Pw).length / 1048576;
            if (ww > gw) return void lw(nw("customTexturePack:packTooBig", {
              size: ww.toFixed(1),
              max: gw
            }))
          }
          lw(null), Hw(null), Dw(Pw), qw.current = Pw,
            function(ww, Pw) {
              const Fw = ww.modelOverrides;
              Fw && Uw.e(305).then((() => Uw(39113))).then((Uw => {
                let {
                  packDisplayName: Dw,
                  refusedPackModels: uw,
                  packModelSummary: jw
                } = Uw;
                const pw = Dw(ww.metaData);
                Pw(jw(pw, uw(pw, Fw, !1)))
              })).catch((ww => {
                console.error("Checking the texture pack's models failed:", ww)
              }))
            }(Pw, (ww => {
              qw.current === Pw && Hw(ww)
            }))
        } catch (Pw) {
          if (Pw instanceof ew.c) {
            const ww = "customTexturePack:invalidPack" !== Pw.translationKey || (0, hw.h)() ? Pw.translationKey : "customTexturePack:invalidPackZip";
            lw((0, Qw.j)(nw, ww, Pw.params))
          } else console.error("Couldn't read the texture pack", Pw), lw(nw("customTexturePack:errorTitle"))
        } finally {
          aw(!1)
        }
      }
      const {
        getRootProps: mw,
        getInputProps: fw,
        isDragActive: Bw,
        open: zw
      } = (0, jw.b)({
        onDrop: Mw,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Zw
      });
      return (0, Ew.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Ew.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [nw("settingsMenu:customTextureWarning"), ".", (0, Ew.jsx)("br", {}), nw("settingsMenu:viewDocumentation"), ":", " ", (0, Ew.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Aw && (0, Ew.jsxs)("div", {
          className: "CustomTextureError",
          children: [nw("general:error"), ": ", Aw]
        }), dw && (0, Ew.jsx)("div", {
          className: "CustomTextureError",
          children: dw
        }), (0, Ew.jsxs)("div", {
          ...mw({
            className: uw()("CustomTextureFolderUpload", {
              ActiveDrag: Bw,
              Disabled: Zw
            })
          }),
          children: [(0, Ew.jsx)("input", {
            ...fw({
              webkitdirectory: "true"
            })
          }), sw && (0, Ew.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Ew.jsx)(pw.d, {})
          }), !sw && !Bw && Pw && (0, Ew.jsxs)(Ew.Fragment, {
            children: [(0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Ew.jsx)(tw.b, {
                name: "folder-image"
              })
            }), (0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Pw
            })]
          }), !sw && (Bw || !Pw) && (0, Ew.jsxs)(Ew.Fragment, {
            children: [(0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Ew.jsx)(tw.b, {
                name: "up-from-bracket"
              })
            }), (0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: nw((0, hw.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !sw && (0, Ew.jsx)(hw.e, {
            disabled: Zw,
            openFolderPicker: zw,
            onFiles: ww => {
              Mw(ww)
            }
          })]
        })]
      })
    }
  },
  8010: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      h: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(1943),
      uw = Uw(1527),
      jw = Uw(127),
      pw = Uw(6022),
      ow = Uw(1428);

    function Lw() {
      return !(0, jw.isMobile)()
    }

    function Kw(ww) {
      let {
        disabled: Pw,
        openFolderPicker: Uw,
        onFiles: jw
      } = ww;
      const {
        t: Kw
      } = (0, uw.F)(), tw = (0, Fw.useRef)(null);
      return (0, ow.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ow.jsx)("input", {
          ref: tw,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ww) {
            const Pw = Array.from(ww.target.files);
            ww.target.value = "", jw(Pw)
          }
        }), Lw() && (0, ow.jsx)(Dw.g, {
          disabled: Pw,
          onClick: Uw,
          children: Kw("general:chooseFolder")
        }), (0, ow.jsx)(Dw.g, {
          disabled: Pw,
          onClick: () => {
            (0, pw.f)(tw.current)
          },
          children: Kw("general:chooseZip")
        })]
      })
    }
  },
  7994: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Ew,
      d: () => Zw
    });
    var Fw = Uw(6063),
      Dw = Uw(3040),
      uw = Uw(76),
      jw = Uw(1390),
      pw = Uw.n(jw),
      ow = Uw(1597),
      Lw = Uw(1951),
      Kw = Uw(6061),
      tw = Uw(1813),
      ew = Uw(8003),
      Qw = Uw(8012),
      hw = Uw(1428);

    function Ew() {
      var ww;
      const [, Pw] = (0, uw.useReducer)((ww => ww + 1), 0);

      function Uw(ww) {
        Kw.c.setFromJson(ww, "player");
        const Uw = Kw.c.saveTexturePack(),
          Fw = Kw.c.toJson();
        Uw.then((ww => {
          ww && (0, Qw.e)(Fw)
        })), Pw()
      }
      async function jw(ww) {
        if (Kw.c.getId() !== ww.metaData.id) {
          if (Kw.c.getId() === Dw.o.CUSTOM && Kw.c.getFromFolderName()) {
            const ww = tw.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ww.getResult()) return
          }
          Uw(ww)
        }
      }
      const pw = Fw.c,
        ow = [pw, ...Object.values(Dw.o).filter((ww => ww !== pw))];
      return (0, hw.jsx)(hw.Fragment, {
        children: (0, hw.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, hw.jsx)("div", {
            className: "TexturePackList",
            children: ow.map((ww => (0, hw.jsx)(Zw, {
              id: ww,
              isSelected: ww === Kw.c.getId(),
              setSelected: jw
            }, ww)))
          }), Kw.c.getId() === Dw.o.CUSTOM && (0, hw.jsx)(ew.d, {
            folderName: null !== (ww = Kw.c.getFromFolderName()) && void 0 !== ww ? ww : null,
            onTexturePackUpdated: function(ww) {
              Uw(ww)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Zw(ww) {
      let {
        id: Pw,
        isSelected: Uw,
        setSelected: jw,
        disabled: Kw = !1
      } = ww;
      const [tw, ew] = (0, uw.useState)(!0), [Qw, Ew] = (0, uw.useState)(""), [Zw, gw] = (0, uw.useState)(""), [Ww, nw] = (0, uw.useState)(""), sw = (0, uw.useRef)({});
      return (0, uw.useEffect)((() => {
        (0, Fw.m)(Pw).then((ww => {
          var Pw;
          ww && (sw.current = ww, ew(!1), Ew(sw.current.metaData.name), gw(sw.current.metaData.author), nw(null !== (Pw = sw.current.metaData.previewImage) && void 0 !== Pw ? Pw : ""))
        })).catch((ww => {
          console.warn(`Failed to fetch texture pack ${Pw}`, ww)
        }))
      }), [Pw]), (0, hw.jsxs)(ow.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Kw || void 0,
        className: pw()("TexturePack", {
          Selected: Uw,
          Custom: Pw === Dw.o.CUSTOM,
          Disabled: Kw
        }),
        onClick: () => {
          tw || Kw || jw(sw.current)
        },
        children: [(0, hw.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Ww ? `url(${Ww})` : void 0
          }
        }), tw && (0, hw.jsx)("div", {
          className: "TexturePackName",
          children: (0, hw.jsx)(Lw.d, {})
        }), !tw && Qw && (0, hw.jsx)("div", {
          className: "TexturePackName",
          children: Qw
        }), !tw && Zw && (0, hw.jsx)("div", {
          className: "TexturePackAuthor",
          children: Zw
        })]
      })
    }
  },
  8007: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      g: () => jw,
      j: () => uw
    });
    var Fw = Uw(5732);
    const Dw = [ww => ww.strict ? "strict" : "nonStrict", ww => ww.program];

    function uw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Fw = {};
      for (const Dw in Uw) Fw[Dw] = `\0${Dw}\0`;
      return ww(Pw, Fw).replace(/\0(\w+)\0/g, ((ww, Pw) => Uw[Pw]))
    }

    function jw(ww) {
      return null === ww.file ? null : ww.line > 0 ? `${ww.file}:${ww.line}` : ww.file
    }

    function pw(ww) {
      const Pw = new Map(ww.map((ww => [ow(ww).join("."), ww])));
      if (0 === Pw.size) return [];
      const Uw = Kw([...Pw.values()]);
      return 0 === Uw[0].length ? [] : Uw
    }

    function ow(ww) {
      return Dw.map((Pw => Pw(ww)))
    }
    const Lw = Dw.map((ww => new Set(Fw.f.map(ww)).size));

    function Kw(ww) {
      const Pw = Dw.map((Pw => new Set(ww.map(Pw)))),
        Uw = Pw.reduce(((ww, Pw) => ww * Pw.size), 1),
        Fw = Pw.every(((ww, Pw) => 1 === ww.size || ww.size === Lw[Pw]));
      if (Uw === ww.length && Fw) return [Dw.filter(((ww, Uw) => 1 === Pw[Uw].size)).map((Pw => Pw(ww[0])))];
      let uw = null;
      for (let jw = 0; jw < Dw.length; jw++) {
        if (1 === Pw[jw].size) continue;
        const Uw = tw(ww, Dw[jw]).flatMap(Kw);
        (null === uw || Uw.length < uw.length) && (uw = Uw)
      }
      return uw
    }

    function tw(ww, Pw) {
      const Uw = new Map;
      for (const Dw of ww) {
        var Fw;
        const ww = Pw(Dw);
        Uw.set(ww, [...null !== (Fw = Uw.get(ww)) && void 0 !== Fw ? Fw : [], Dw])
      }
      return [...Uw.values()]
    }
  },
  38441: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow
    });
    var Fw = Uw(5363),
      Dw = Uw(1527),
      uw = Uw(5399),
      jw = Uw(1943),
      pw = Uw(1428);

    function ow(ww) {
      let {
        text: Pw,
        shareLabel: Uw
      } = ww;
      const {
        t: ow
      } = (0, Dw.F)(), [Lw, Kw] = (0, uw.h)(), tw = void 0 !== Uw && (0, uw.b)();
      return (0, pw.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, pw.jsx)("div", {
          className: "CopyTextRowText",
          children: Pw
        }), (0, pw.jsx)(jw.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            tw ? (0, uw.e)(Pw, {
              useShareSheet: !0,
              onOutcome: ww => {
                "copied" === ww && Kw()
              }
            }) : ((0, Fw.g)(Pw).catch((ww => {
              console.error("Failed to copy text:", ww)
            })), Kw())
          },
          disabled: Lw,
          children: Lw ? ow("general:copied") : tw ? Uw : ow("general:copy")
        })]
      })
    }
  },
  38311: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1853),
      jw = Uw(2873),
      pw = Uw(1943),
      ow = Uw(38300),
      Lw = Uw(1428);

    function Kw(ww) {
      let {
        items: Pw,
        link: Uw,
        onClick: Fw,
        selectedItemId: Kw,
        padStartsOnTab: tw = !0,
        ariaLabel: ew,
        tall: Qw = !1
      } = ww;
      return (0, Lw.jsxs)("div", {
        className: Dw()("MenuSideBarBody", {
          MenuSideBarBodyTall: Qw
        }),
        "data-pad-tabs": "2",
        children: [(0, Lw.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": ew,
          children: Pw.map((ww => (0, Lw.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": ww.id,
            "data-pad-selected": Kw === ww.id ? "true" : void 0,
            "data-pad-default-focus": tw && Kw === ww.id || void 0,
            "aria-pressed": Kw === ww.id,
            className: Dw()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: Kw === ww.id
            }),
            onMouseDown: pw.fb,
            onClick: () => {
              Fw(ww.id)
            },
            children: [void 0 !== ww.icon && (0, Lw.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, Lw.jsx)(ow.c, {
                icon: ww.icon
              })
            }), (0, Lw.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: ww.title
            }), ww.redDot && (0, Lw.jsx)(jw.b, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, ww.id)))
        }), Uw && (0, Lw.jsxs)("div", {
          ...(0, pw.ib)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: Uw.onClick,
          children: [(0, Lw.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Lw.jsx)(uw.b, {
              name: Uw.faIcon
            })
          }), (0, Lw.jsx)("div", {
            children: Uw.title
          }), (0, Lw.jsx)(uw.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  9593: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(36);

    function uw(ww, Pw) {
      var Uw;
      const [uw, jw] = (0, Fw.useState)(null !== (Uw = Dw.h.getItem(ww)) && void 0 !== Uw ? Uw : Pw);
      return [uw, Pw => {
        Dw.h.setItem(ww, Pw), jw(Pw)
      }]
    }
  },
  38305: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(76);

    function Dw(ww) {
      let {
        attached: Pw = !0,
        onWheel: Uw
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Dw = (0, Fw.useRef)(Uw);
      Dw.current = Uw, (0, Fw.useEffect)((() => {
        if (!Pw) return;
        const Uw = ww.current;

        function Fw(ww) {
          var Pw;
          null === (Pw = Dw.current) || void 0 === Pw || Pw.call(Dw), Math.abs(ww.deltaY) <= Math.abs(ww.deltaX) || Uw.scrollWidth <= Uw.clientWidth || (ww.preventDefault(), Uw.scrollLeft += ww.deltaY)
        }
        return Uw.addEventListener("wheel", Fw, {
          passive: !1
        }), () => {
          Uw.removeEventListener("wheel", Fw)
        }
      }), [ww, Pw])
    }
  },
  38736: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw,
      e: () => tw
    });
    var Fw = Uw(12138),
      Dw = Uw(25),
      uw = Uw(1938),
      jw = Uw(38704),
      pw = Uw(38720);
    const ow = "bedwarsShopKey";
    let Lw = null;

    function Kw(ww, Pw) {
      const Uw = (0, pw.H)(ww, (ww => (0, jw.d)(Pw, ww, (0, Fw.c)(ww, null))));
      JSON.stringify(Uw) !== JSON.stringify(Lw) && (Lw = Uw, Dw.l.Kt(ow, Uw, !0))
    }

    function tw() {
      return (0, uw.m)(ow, Lw)
    }
  },
  38720: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => Mw,
      D: () => gw,
      H: () => Bw,
      J: () => dw,
      N: () => lw,
      Q: () => aw,
      R: () => nw,
      d: () => Zw,
      h: () => ow,
      k: () => ew,
      m: () => Hw,
      p: () => Qw,
      q: () => Aw,
      u: () => tw,
      v: () => Lw,
      z: () => Kw
    });
    var Fw = Uw(38729),
      Dw = Uw(38704),
      uw = Uw(1448);
    const jw = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      pw = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function ow(ww, Pw) {
      return (0, uw.s)(ww, Pw) ? "upright" : (0, uw.o)(ww, Pw) ? "phone" : "wide"
    }

    function Lw(ww) {
      return null === ww || "recycle" === ww
    }

    function Kw(ww) {
      return "done" === ww || "lost" === ww
    }

    function tw(ww) {
      return Object.keys(ww).some((Pw => !!ww[Pw].bedwars))
    }

    function ew(ww) {
      const Pw = [],
        Uw = [];
      for (const Fw of (0, Dw.j)(ww)) {
        const Dw = ww[Fw].bedwars;
        Dw ? Pw.push({
          categoryKey: Fw,
          tab: Dw.tab
        }) : Uw.push({
          categoryKey: Fw,
          tab: null
        })
      }
      return [...Pw, ...Uw]
    }

    function Qw(ww) {
      return ew(ww).map((ww => {
        let {
          categoryKey: Pw
        } = ww;
        return Pw
      }))
    }

    function hw(ww, Pw) {
      var Uw, Fw;
      return null !== (Uw = null === (Fw = ew(ww).find((ww => {
        let {
          tab: Uw
        } = ww;
        return Pw(Uw)
      }))) || void 0 === Fw ? void 0 : Fw.categoryKey) && void 0 !== Uw ? Uw : null
    }

    function Ew(ww) {
      for (const Uw in ww) {
        var Pw;
        const Fw = null === (Pw = ww[Uw].bedwars) || void 0 === Pw ? void 0 : Pw.grid;
        if (Fw) return Fw
      }
      return null
    }

    function Zw(ww, Pw) {
      const Uw = Ew(ww);
      return Uw ? "upright" === Pw ? {
        ...pw,
        columns: Uw.uprightColumns,
        fullTiles: !0
      } : "phone" === Pw ? {
        columns: Uw.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...jw,
        columns: Uw.columns
      } : "upright" === Pw ? pw : jw
    }

    function gw(ww, Pw) {
      return Ew(ww) ? Pw.maxRows : Math.min(Pw.maxRows, function(ww, Pw) {
        let {
          columns: Uw
        } = Pw, Fw = 1;
        for (const {
            categoryKey: Dw,
            tab: uw
          }
          of ew(ww)) Lw(uw) || (Fw = Math.max(Fw, sw(ww[Dw].items, Uw)));
        return Fw
      }(ww, Pw))
    }

    function Ww(ww, Pw, Uw) {
      const Fw = new Map;
      for (const {
          categoryKey: Dw,
          tab: uw
        }
        of ew(ww)) {
        if (Lw(uw)) continue;
        const jw = ww[Dw].items,
          pw = Math.max(1, sw(jw, Pw.columns, aw(ww, Dw, Uw))),
          ow = Aw(jw) ? pw : 0;
        Fw.set(`${pw}:${ow}`, {
          rows: pw,
          chipRows: ow
        })
      }
      return [...Fw.values()]
    }

    function nw(ww, Pw, Uw) {
      return `max(${[{rows:gw(ww,Pw),chipRows:0},...Ww(ww,Pw,Uw)].map((ww=>{let{rows:Pw,chipRows:Uw}=ww;return`
      $ {
        Pw
      }*
      var (--bwTileH) + $ {
        Uw
      }*
      var (--bwChipH) + $ {
        Pw - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function sw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Fw = null !== Uw && void 0 !== Uw ? Uw : Math.ceil(dw(ww).length / Pw);
      return Hw(ww).length > 0 ? Fw + 1 : Fw
    }

    function aw(ww, Pw, Uw) {
      var Fw;
      const Dw = Ew(ww);
      return "upright" === Uw && Dw && null !== (Fw = ww[Pw].bedwars) && void 0 !== Fw && Fw.transposeUpright ? Dw.columns : null
    }

    function Aw(ww) {
      return Object.values(ww).some((ww => {
        var Pw;
        return void 0 !== (null === (Pw = ww.bedwars) || void 0 === Pw ? void 0 : Pw.chipIn)
      }))
    }

    function lw(ww, Pw) {
      const Uw = ww.bedwars;
      return null !== Uw && void 0 !== Uw && Uw.lost ? "lost" : !1 === ww.canBuy || null !== Uw && void 0 !== Uw && Uw.tiers && Uw.tiers.owned >= Uw.tiers.total ? "done" : Pw ? "buy" : "short"
    }

    function dw(ww) {
      return (0, Dw.j)(ww).filter((Pw => {
        var Uw;
        return !(null !== (Uw = ww[Pw].bedwars) && void 0 !== Uw && Uw.board)
      }))
    }

    function Hw(ww) {
      const Pw = [];
      for (const Dw of Fw.f)
        for (const Fw in ww) {
          var Uw;
          (null === (Uw = ww[Fw].bedwars) || void 0 === Uw ? void 0 : Uw.board) === Dw && Pw.push({
            stat: Dw,
            itemKey: Fw
          })
        }
      return Pw
    }
    const qw = ["quickBuy", "luckyBlocks"];

    function Mw(ww) {
      return null !== ww && qw.includes(ww)
    }

    function mw(ww) {
      var Pw;
      return null !== (Pw = hw(ww, Mw)) && void 0 !== Pw ? Pw : hw(ww, (ww => "upgrades" === ww))
    }

    function fw(ww, Pw) {
      const Uw = hw(ww, Mw);
      return null !== Uw && Object.values(ww[Uw].items).some(Pw)
    }

    function Bw(ww, Pw) {
      return tw(ww) ? {
        opens: mw(ww),
        goldDot: fw(ww, Pw)
      } : null
    }
  },
  38574: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ew,
      e: () => hw
    });
    Uw(38579);
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(38552);

    function pw(ww, Pw) {
      return Math.max(1, Math.round(ww * Pw))
    }

    function ow(ww, Pw) {
      const Uw = Pw * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Fw = function(ww, Pw) {
          if (ww.lines) return pw(ww.lineThickness, Pw) % 2;
          if (ww.dot) return pw(ww.dotSize, Pw) % 2;
          return Lw(ww, Pw) % 2
        }(ww, Pw),
        Dw = Kw(ww.lineThickness * Uw, Fw),
        uw = pw(ww.lineLength, Uw),
        jw = Math.round(ww.gap * Uw),
        ow = ww.outline > 0 ? pw(ww.outline, Uw) : 0,
        ew = [];
      if (ww.lines && (ew.push({
          x: Dw + jw,
          y: 0,
          w: uw,
          h: Dw,
          arm: "right"
        }), ew.push({
          x: -jw - uw,
          y: 0,
          w: uw,
          h: Dw,
          arm: "left"
        }), ew.push({
          x: 0,
          y: Dw + jw,
          w: Dw,
          h: uw,
          arm: "down"
        }), ww.tStyle || ew.push({
          x: 0,
          y: -jw - uw,
          w: Dw,
          h: uw,
          arm: "up"
        }), 0 === jw && ew.push({
          x: 0,
          y: 0,
          w: Dw,
          h: Dw
        })), ww.dot) {
        const Pw = Kw(ww.dotSize * Uw, Fw),
          uw = ww.lines && 0 === jw && ww.dotSize > ww.lineThickness ? Math.max(Pw, Dw + 2) : Pw,
          pw = (Dw - uw) / 2;
        ew.push({
          x: pw,
          y: pw,
          w: uw,
          h: uw
        })
      }
      const Qw = ew.map((ww => ({
        ...ww,
        x: ww.x - ow,
        y: ww.y - ow,
        w: ww.w + 2 * ow,
        h: ww.h + 2 * ow
      })));
      let hw = null,
        Ew = null;
      if (ww.circle) {
        const Pw = pw(ww.circleThickness, Uw),
          uw = function(ww, Pw) {
            return ww + (ww % 2 === Pw ? 0 : 1)
          }(Lw(ww, Uw), Fw),
          jw = (Dw - uw) / 2;
        hw = tw(jw, uw, Pw), ow > 0 && (Ew = tw(jw - ow, uw + 2 * ow, Pw + 2 * ow))
      }
      return {
        cell: Dw,
        fills: ew,
        outlines: ow > 0 ? Qw : [],
        ring: hw,
        ringOutline: Ew
      }
    }

    function Lw(ww, Pw) {
      return Math.round(ww.circleRadius * Pw * 2 + pw(ww.circleThickness, Pw))
    }

    function Kw(ww, Pw) {
      return Math.max(2 - Pw, 2 * Math.round((ww - Pw) / 2) + Pw)
    }

    function tw(ww, Pw, Uw) {
      const Fw = 2 * Uw >= Pw - 1;
      return {
        x: ww,
        y: ww,
        size: Pw,
        border: Math.min(Uw, Math.floor(Pw / 2)),
        filled: Fw
      }
    }
    var ew = Uw(1428);
    const Qw = 1.4;

    function hw(ww, Pw) {
      return ww && Pw ? `scale(${Qw})` : "scale(1)"
    }

    function Ew(ww) {
      return "classic" === ww.settings.style ? (0, ew.jsx)(Ww, {
        ...ww
      }) : (0, ew.jsx)(Hw, {
        ...ww
      })
    }
    const Zw = .125;

    function gw(ww, Pw) {
      const Uw = {};
      if (ww.color !== jw.h.color && (Uw.color = (0, jw.m)(ww.color)), ww.opacity !== jw.h.opacity && (Uw.opacity = ww.opacity / 100), ww.outline !== jw.h.outline || ww.outlineColor !== jw.h.outlineColor) {
        const Pw = ww.outline,
          Fw = (0, jw.m)(ww.outlineColor);
        Uw.textShadow = Pw > 0 ? `-${Pw}px 0 ${Fw}, 0 ${Pw}px ${Fw}, ${Pw}px 0 ${Fw}, 0 -${Pw}px ${Fw}` : "none"
      }
      if (ww.size !== jw.h.size) {
        const Fw = ww.size / 100;
        Uw.fontSize = Pw ? `calc(max(1.3rem, 18px) * ${Fw})` : `calc(1.3rem * ${Fw})`, Uw.marginTop = `-${Zw}em`, Uw.transformOrigin = `50% calc(50% + ${Zw}em)`
      }
      return Uw
    }

    function Ww(ww) {
      let {
        settings: Pw,
        touch: Uw,
        inPreview: Fw,
        inEditor: uw,
        pressed: jw = !1,
        pressRef: pw
      } = ww;
      return (0, ew.jsx)("div", {
        className: Dw()("Crosshair", {
          Touch: Uw,
          CrosshairInPreview: Fw,
          CrosshairInEditor: uw || Fw
        }),
        ref: pw,
        style: {
          transform: hw(jw, Pw.growOnClick),
          ...gw(Pw, Uw)
        },
        children: "+"
      })
    }

    function nw(ww, Pw) {
      return ww / Pw + "px"
    }

    function sw(ww, Pw, Uw, Fw) {
      return {
        ...lw(ww, Pw, Uw),
        width: nw(ww.w, Uw),
        height: nw(ww.h, Uw),
        background: Fw
      }
    }

    function aw(ww, Pw, Uw) {
      return {
        left: nw(ww.x, Pw),
        top: nw(ww.y, Pw),
        width: nw(ww.size, Pw),
        height: nw(ww.size, Pw),
        borderWidth: nw(ww.border, Pw),
        borderColor: Uw,
        background: ww.filled ? Uw : void 0
      }
    }
    const Aw = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function lw(ww, Pw, Uw) {
      const [Fw, Dw] = ww.arm ? Aw[ww.arm] : [0, 0], uw = Math.round(Pw * Uw);
      return {
        left: nw(ww.x + Fw * uw, Uw),
        top: nw(ww.y + Dw * uw, Uw)
      }
    }

    function dw(ww) {
      return ww.arm ? {
        "data-arm": ww.arm,
        "data-x": ww.x,
        "data-y": ww.y
      } : {}
    }

    function Hw(ww) {
      let {
        settings: Pw,
        inPreview: Uw,
        inEditor: Fw,
        pressed: pw = !1,
        spread: Lw,
        spreadRef: Kw
      } = ww;
      const tw = (0, uw.useRef)(null),
        {
          box: hw,
          dpr: Ew
        } = function(ww) {
          const [Pw, Uw] = (0, uw.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, uw.useLayoutEffect)((() => {
            const Pw = ww.current;
            if (!Pw) return;
            const Fw = () => {
              const ww = Pw.getBoundingClientRect(),
                Fw = window.devicePixelRatio || 1;
              Uw((Pw => Pw.dpr === Fw && Pw.box.left === ww.left && Pw.box.top === ww.top && Pw.box.width === ww.width && Pw.box.height === ww.height ? Pw : {
                box: {
                  left: ww.left,
                  top: ww.top,
                  width: ww.width,
                  height: ww.height
                },
                dpr: Fw
              }))
            };
            Fw();
            const Dw = new ResizeObserver(Fw);
            return Dw.observe(Pw), window.addEventListener("resize", Fw), window.addEventListener("scroll", Fw, !0), () => {
              Dw.disconnect(), window.removeEventListener("resize", Fw), window.removeEventListener("scroll", Fw, !0)
            }
          }), [ww]), Pw
        }(tw),
        Zw = (0, uw.useRef)(Ew);
      Zw.current = Ew;
      const gw = ow(Pw, Ew, pw && Pw.growOnClick ? Qw : 1),
        Ww = function(ww, Pw, Uw) {
          const Fw = Math.round((ww.left + ww.width / 2) * Uw - Pw / 2),
            Dw = Math.round((ww.top + ww.height / 2) * Uw - Pw / 2);
          return {
            x: Fw / Uw - ww.left,
            y: Dw / Uw - ww.top
          }
        }(hw, gw.cell, Ew),
        nw = (0, jw.m)(Pw.color),
        Aw = (0, jw.m)(Pw.outlineColor),
        Hw = (0, uw.useRef)(0);
      (0, uw.useLayoutEffect)((() => {
        if (Kw) return Kw.current = ww => {
          var Pw;
          Hw.current = ww, null === (Pw = tw.current) || void 0 === Pw || Pw.querySelectorAll("[data-arm]").forEach((Pw => {
            Object.assign(Pw.style, lw(function(ww) {
              return {
                x: Number(ww.dataset.x),
                y: Number(ww.dataset.y),
                arm: ww.dataset.arm
              }
            }(Pw), ww, Zw.current))
          }))
        }, () => {
          Kw.current = null
        }
      }), [Kw]);
      const qw = null !== Lw && void 0 !== Lw ? Lw : Hw.current;
      return (0, ew.jsx)("div", {
        ref: tw,
        className: Dw()("CrosshairShapes", {
          CrosshairInPreview: Uw,
          CrosshairInEditor: Fw || Uw,
          CrosshairSpreads: void 0 !== Kw
        }),
        children: (0, ew.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Ww.x,
            top: Ww.y,
            opacity: Pw.opacity / 100
          },
          children: (0, ew.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [gw.ringOutline && (0, ew.jsx)("div", {
              className: "CrosshairRing",
              style: aw(gw.ringOutline, Ew, Aw)
            }), gw.outlines.map(((ww, Pw) => (0, ew.jsx)("div", {
              className: "CrosshairPart",
              ...dw(ww),
              style: sw(ww, qw, Ew, Aw)
            }, `o${Pw}`))), gw.ring && (0, ew.jsx)("div", {
              className: "CrosshairRing",
              style: aw(gw.ring, Ew, nw)
            }), gw.fills.map(((ww, Pw) => (0, ew.jsx)("div", {
              className: "CrosshairPart",
              ...dw(ww),
              style: sw(ww, qw, Ew, nw)
            }, `f${Pw}`)))]
          })
        })
      })
    }
  },
  38599: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      c: () => Zw,
      d: () => Ew
    });
    var Fw = Uw(38552);
    const Dw = "XH1-",
      uw = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      jw = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      pw = ["color", "outlineColor"],
      ow = 1 + 3 * pw.length + jw.length + 1,
      Lw = Math.ceil(8 * ow / Math.log2(62)),
      Kw = Dw.length + Lw;

    function tw(ww) {
      let Pw = 90;
      for (const Uw of ww) Pw = 31 * Pw + Uw & 255;
      return Pw
    }
    const ew = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Qw = BigInt(ew.length);

    function hw(ww, Pw) {
      let Uw = 0n;
      for (const Dw of ww) {
        const ww = ew.indexOf(Dw);
        if (ww < 0) return null;
        Uw = Uw * Qw + BigInt(ww)
      }
      if (Uw >> BigInt(8 * Pw) !== 0n) return null;
      const Fw = [];
      for (let Dw = 0; Dw < Pw; Dw++) Fw.unshift(Number(0xffn & Uw)), Uw >>= 8n;
      return Fw
    }

    function Ew(ww) {
      let Pw = "shapes" === ww.style ? 1 : 0;
      uw.forEach(((Uw, Fw) => {
        ww[Uw] && (Pw |= 1 << Fw + 1)
      }));
      const Uw = [Pw];
      for (const Dw of pw) {
        const Pw = (0, Fw.k)(Dw, ww[Dw]);
        Uw.push(Pw >> 16 & 255, Pw >> 8 & 255, 255 & Pw)
      }
      for (const Dw of jw) {
        const {
          min: Pw,
          step: uw
        } = Fw.d[Dw];
        Uw.push(Math.round(((0, Fw.k)(Dw, ww[Dw]) - Pw) / uw))
      }
      return Uw.push(tw(Uw)), Dw + function(ww, Pw) {
        let Uw = 0n;
        for (const Dw of ww) Uw = Uw << 8n | BigInt(Dw);
        let Fw = "";
        for (let Dw = 0; Dw < Pw; Dw++) Fw = ew[Number(Uw % Qw)] + Fw, Uw /= Qw;
        return Fw
      }(Uw, Lw)
    }

    function Zw(ww) {
      for (const Pw of ww.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Lw}})`, "gi"))) {
        const ww = gw(hw(Pw[1], ow));
        if (ww) return ww
      }
      return null
    }

    function gw(ww) {
      if (!ww || ww.length !== ow || tw(ww.slice(0, -1)) !== ww[ww.length - 1]) return null;
      const Pw = ww[0],
        Uw = {
          ...Fw.h,
          style: 1 & Pw ? "shapes" : "classic"
        };
      uw.forEach(((ww, Fw) => {
        Uw[ww] = 0 !== (Pw & 1 << Fw + 1)
      }));
      let Dw = 1;
      for (const Fw of pw) Uw[Fw] = ww[Dw] << 16 | ww[Dw + 1] << 8 | ww[Dw + 2], Dw += 3;
      for (const uw of jw) {
        const {
          min: Pw,
          step: jw
        } = Fw.d[uw];
        Uw[uw] = (0, Fw.k)(uw, Pw + ww[Dw] * jw), Dw++
      }
      return Uw
    }
  },
  38552: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw,
      h: () => Dw,
      k: () => uw,
      m: () => Lw,
      o: () => ow,
      r: () => Kw,
      t: () => pw,
      w: () => jw
    });
    const Fw = {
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
      Dw = Object.freeze({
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

    function uw(ww, Pw) {
      var Uw;
      const {
        min: uw,
        max: jw,
        step: pw
      } = Fw[ww];
      if (!Number.isFinite(Pw)) return Dw[ww];
      const ow = (null !== (Uw = String(pw).split(".")[1]) && void 0 !== Uw ? Uw : "").length,
        Lw = Number((Math.round(Pw / pw) * pw).toFixed(ow));
      return Math.min(jw, Math.max(uw, Lw))
    }

    function jw(ww, Pw, Uw) {
      const Fw = "number" === typeof Uw ? uw(Pw, Uw) : Uw;
      return {
        ...ww,
        [Pw]: Fw
      }
    }

    function pw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Dw).every((Fw => Uw.includes(Fw) || ww[Fw] === Pw[Fw]))
    }

    function ow(ww) {
      return pw(ww, Dw)
    }

    function Lw(ww) {
      return `#${ww.toString(16).padStart(6,"0")}`
    }

    function Kw(ww) {
      const Pw = /^#?([0-9a-f]{6})$/i.exec(ww.trim());
      return Pw ? parseInt(Pw[1], 16) : null
    }
  },
  38601: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw,
      h: () => tw,
      j: () => ew,
      n: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(36),
      uw = Uw(38599),
      jw = Uw(38552);
    const pw = "crosshairCode";
    let ow = null;
    const Lw = new Set;

    function Kw() {
      if (null === ow) {
        var ww;
        const Pw = Dw.h.getItem(pw);
        ow = null !== (ww = "string" === typeof Pw ? (0, uw.c)(Pw) : null) && void 0 !== ww ? ww : jw.h
      }
      return ow
    }

    function tw(ww) {
      ow = ww, (0, jw.o)(ww) ? Dw.h.removeItem(pw) : Dw.h.setItem(pw, (0, uw.d)(ww));
      for (const Pw of Lw) Pw()
    }

    function ew(ww) {
      return Lw.add(ww), () => {
        Lw.delete(ww)
      }
    }

    function Qw() {
      const [ww, Pw] = (0, Fw.useState)(Kw);
      return (0, Fw.useEffect)((() => {
        const ww = () => {
          Pw(Kw())
        };
        return ww(), ew(ww)
      }), []), ww
    }
  },
  38281: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      g: () => pw,
      k: () => uw,
      o: () => ow
    });
    var Fw = Uw(76),
      Dw = Uw(97);
    const uw = (0, Fw.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      jw = (0, Fw.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function pw(ww) {
      let {
        children: Pw
      } = ww;
      const Uw = (0, Fw.useContext)(uw).page;
      return null === Uw ? null : (0, Dw.createPortal)(Pw, Uw)
    }

    function ow(ww) {
      const Pw = (0, Fw.useContext)(jw);
      (0, Fw.useLayoutEffect)((() => {
        if (ww) return Pw((ww => ww + 1)), () => {
          Pw((ww => ww - 1))
        }
      }), [ww, Pw])
    }
  },
  38300: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(1853),
      Dw = Uw(1428);

    function uw(ww) {
      let {
        icon: Pw
      } = ww;
      return "string" === typeof Pw ? (0, Dw.jsx)(Fw.b, {
        name: Pw
      }) : (0, Dw.jsx)(Pw, {})
    }
  },
  38462: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw,
      i: () => Fw
    });
    const Fw = "image/jpeg",
      Dw = "jpg"
  },
  38470: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      i: () => Lw,
      k: () => Kw
    });
    var Fw = Uw(2308),
      Dw = Uw(6114),
      uw = Uw(127),
      jw = Uw(2372),
      pw = Uw(38462);

    function ow() {
      return !(0, uw.isMobileApp)() || Fw.appBridge.supports("photos")
    }
    async function Lw(ww) {
      var Pw, Uw;
      if ((0, uw.isMobileApp)()) {
        const {
          saved: Pw
        } = await Fw.appBridge.request("photos.save", {
          data: await (0, Dw.f)(ww),
          mimeType: pw.i
        });
        return Pw ? "saved" : "denied"
      }
      return (0, uw.isIOS)() && null !== (Pw = (Uw = navigator).canShare) && void 0 !== Pw && Pw.call(Uw, {
        files: [ww]
      }) ? Kw(ww) : ((0, jw.d)(ww, ww.name), "saved")
    }
    async function Kw(ww) {
      try {
        return await navigator.share({
          files: [ww]
        }), "shared"
      } catch (Pw) {
        if (Pw instanceof DOMException && "AbortError" === Pw.name) return "bP";
        if (Pw instanceof DOMException && "NotAllowedError" === Pw.name) return "needsTap";
        throw Pw
      }
    }
  },
  38459: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => hw,
      f: () => Ew,
      h: () => Zw,
      l: () => gw
    });
    var Fw = Uw(18),
      Dw = Uw(38318),
      uw = Uw(2162),
      jw = Uw(12199);
    const pw = 64,
      ow = 8;
    async function Lw(ww) {
      try {
        const Pw = await createImageBitmap(ww, {
          resizeWidth: pw,
          resizeHeight: pw,
          resizeQuality: "high"
        });
        try {
          const ww = document.createElement("canvas");
          ww.width = pw, ww.height = pw;
          const Uw = ww.getContext("2d", {
            willReadFrequently: !0
          });
          return Uw.drawImage(Pw, 0, 0, pw, pw),
            function(ww) {
              for (let Pw = 0; Pw < ww.length; Pw += 4)
                if (ww[Pw] > ow || ww[Pw + 1] > ow || ww[Pw + 2] > ow) return !1;
              return !0
            }(Uw.getImageData(0, 0, pw, pw).data)
        } finally {
          Pw.close()
        }
      } catch (Pw) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Pw), !1
      }
    }
    var Kw = Uw(38462);
    const tw = 8294400,
      ew = .92,
      Qw = 3;
    class hw extends Error {
      constructor(ww) {
        super(`The photo came out blank ${ww} times`), this.name = "BlankPhotoError"
      }
    }

    function Ew() {
      (0, uw.i)(), Fw.d.set({
        screenshotMode: !0
      })
    }

    function Zw() {
      Fw.d.set({
        screenshotMode: !1
      })
    }
    async function gw() {
      const ww = performance.now(),
        Pw = await async function(ww, Pw) {
          let Uw = 0;
          for (; Uw < Qw;) {
            let Dw;
            try {
              Dw = await ww()
            } catch (Fw) {
              if (0 === Uw) throw Fw;
              return {
                outcome: "failed",
                error: Fw,
                blanks: Uw
              }
            }
            if (!await Pw(Dw)) return {
              outcome: "saved",
              blob: Dw,
              blanks: Uw
            };
            Uw++
          }
          return {
            outcome: "refused",
            blanks: Uw
          }
        }((async () => {
          const {
            width: ww,
            height: Pw,
            scale: Uw
          } = function(ww, Pw, Uw) {
            const Fw = Math.max(1, ww),
              Dw = Math.max(1, Pw),
              uw = Math.min(Math.max(1, Uw), Math.sqrt(tw / (Fw * Dw)));
            return {
              width: Math.round(Fw * uw),
              height: Math.round(Dw * uw),
              scale: uw
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Dw.devTools.capturePhoto(ww, Pw, {
            scale: Uw,
            type: Kw.i,
            quality: ew
          })).blob
        }), Lw);
      if (Pw.blanks > 0) {
        const Fw = (0, jw.c)();
        Uw.e(361).then((() => Uw(44586))).then((Uw => {
          let {
            reportBlankPhoto: Dw
          } = Uw;
          Dw(Pw.blanks, Pw.outcome, ww, Fw)
        })).catch((ww => {
          console.warn("Screenshot mode: couldn't report a blank photo", ww)
        }))
      }
      switch (Pw.outcome) {
        case "saved":
          return new File([Pw.blob], function(ww) {
            const Pw = ww => String(ww).padStart(2, "0"),
              Uw = `${ww.getFullYear()}${Pw(ww.getMonth()+1)}${Pw(ww.getDate())}`,
              Fw = `${Pw(ww.getHours())}${Pw(ww.getMinutes())}${Pw(ww.getSeconds())}`;
            return `bloxd-${Uw}-${Fw}.${Kw.e}`
          }(new Date), {
            type: Kw.i
          });
        case "refused":
          throw new hw(Pw.blanks);
        case "failed":
          throw Pw.error
      }
    }
  },
  38704: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      d: () => uw,
      g: () => Dw,
      h: () => ow,
      j: () => jw
    });
    var Fw = Uw(797);

    function Dw(ww, Pw) {
      return !(0, Fw.C)(Pw) && !(0, Fw.C)(ww) && Pw in ww
    }

    function uw(ww, Pw, Uw) {
      var Dw, uw;
      return (isNaN(Uw) || (0, Fw.C)(Pw.currency) || !(0, Fw.C)(ww) && Pw.currency in ww && Uw <= ww[Pw.currency].amount) && (null === (Dw = Pw.canBuy) || void 0 === Dw || Dw) && !(null !== (uw = Pw.hidden) && void 0 !== uw && uw)
    }

    function jw(ww) {
      return ww ? Object.keys(ww).sort(((Pw, Uw) => {
        var Fw, Dw, uw, jw;
        const pw = (null !== (Fw = null === (Dw = ww[Uw]) || void 0 === Dw ? void 0 : Dw.sortPriority) && void 0 !== Fw ? Fw : 0) - (null !== (uw = null === (jw = ww[Pw]) || void 0 === jw ? void 0 : jw.sortPriority) && void 0 !== uw ? uw : 0);
        return 0 !== pw ? pw : Pw.localeCompare(Uw)
      })) : []
    }
    const pw = 3e3,
      ow = "openShopOnCategory"
  },
  38447: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow,
      e: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(18),
      uw = Uw(1768),
      jw = Uw(1807);

    function pw() {
      const [ww, Pw] = (0, Fw.useState)(uw.q);
      return (0, Fw.useEffect)((() => {
        const ww = () => {
          Pw((0, uw.q)())
        };
        return ww(), (0, jw.f)(ww)
      }), []), ww
    }

    function ow() {
      const {
        clientEscMenuOptions: ww
      } = (0, Dw.p)(["clientEscMenuOptions"]);
      return null === pw() && ww.showChat
    }
  },
  39015: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      f: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(7608),
      uw = Uw(127),
      jw = Uw(2683);

    function pw(ww, Pw, Uw, jw) {
      (0, Fw.useEffect)((() => {
        var Fw;
        const pw = (0, Dw.e)();
        if (!Pw || null === pw || (0, uw.isMobileApp)()) return;
        const ow = null === (Fw = ww.current) || void 0 === Fw ? void 0 : Fw.querySelector(Uw);
        return ow ? pw(ow, jw) : void 0
      }), [ww, Pw, Uw, jw])
    }

    function ow(ww) {
      const Pw = (0, Fw.useRef)(null);
      return pw(Pw, ww, ".InvenBody", (0, jw.h)("inventory", (ww => null !== ww.chest)) ? "chest" : "inventory"), Pw
    }
  },
  38617: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => jw,
      g: () => ow,
      j: () => Lw,
      l: () => pw
    });
    var Fw = Uw(127),
      Dw = Uw(2372);
    const uw = ".bloxdreplay",
      jw = "application/octet-stream";

    function pw() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${uw}`
    }

    function ow() {
      return !(0, Fw.isMobileApp)()
    }

    function Lw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pw();
      return (0, Dw.d)(new Blob([ww], {
        type: jw
      }), Pw), Pw
    }
  },
  39051: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      c: () => uw
    });
    var Fw = Uw(12450);
    let Dw = {
      open: async () => {
        throw new Error(Fw.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function uw(ww) {
      Dw = ww
    }

    function jw() {
      return Dw
    }
  },
  12450: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      g: () => Lw,
      j: () => Kw,
      m: () => ow
    });
    var Fw = Uw(25);
    const Dw = 1500,
      uw = 1e3,
      jw = {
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
      pw = new Set(Object.values(jw).filter((ww => "Error" === ww.type)).map((ww => ww.text)));

    function ow(ww) {
      return ww instanceof Error && pw.has(ww.message) ? ww.message : void 0
    }

    function Lw(ww) {
      Fw.l.Kt("hideBottomMessage", ww.text)
    }

    function Kw(ww) {
      var Pw;
      const Uw = null !== (Pw = ww.timeoutMs) && void 0 !== Pw ? Pw : "Error" === ww.type ? Dw : uw;
      Fw.l.Kt("showBottomMessage", {
        message: ww.text,
        timeoutLength: Uw,
        type: ww.type
      })
    }
  },
  38538: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      h: () => Dw
    });
    var Fw = Uw(18);

    function Dw(ww, Pw) {
      return ww && !Pw
    }

    function uw() {
      return Dw(Fw.d.get("isTouchScreen"), Fw.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  7608: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      f: () => Dw
    });
    let Fw = null;

    function Dw(ww) {
      Fw = ww
    }

    function uw() {
      return Fw
    }
  },
  38320: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = new Set(["chunkBorders"])
  },
  38318: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      coreDevTools: () => Dw,
      devTools: () => uw
    });
    var Fw = Uw(1644);
    const Dw = {
      tools: Uw(38320).b,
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
    const uw = new class {
      constructor() {
        this.host = Dw
      }
      setHost(ww) {
        this.host = null !== ww && void 0 !== ww ? ww : Dw
      }
      supports(ww) {
        return this.host.tools.has(ww)
      }
      downloadScene(ww, Pw) {
        return this.host.downloadScene(ww, Pw)
      }
      setAmbientLightIntensity(ww) {
        return this.host.setAmbientLightIntensity(ww)
      }
      capturePhoto(ww, Pw, Uw) {
        return this.host.capturePhoto(ww, Pw, Uw)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Fw.$)((() => {
      uw.setHost(Dw)
    }))
  },
  38838: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => Kw
    });
    var Fw = Uw(2069),
      Dw = Uw(4905),
      uw = Uw(4920);

    function jw(ww) {
      var Pw;
      return {
        ...Dw.c.store,
        yaw: Dw.c.store.yaw + (null !== (Pw = Fw.c[ww].previewYaw) && void 0 !== Pw ? Pw : 0)
      }
    }

    function pw(ww, Pw) {
      ww instanceof Promise ? ww.then(Pw).catch((ww => {
        console.error("Couldn't open the preview", ww)
      })) : Pw(ww)
    }
    class ow {
      constructor(ww) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, pw(ww, (ww => {
          this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
        }))
      }
      show(ww) {
        var Pw;
        this.view = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.show(ww)
      }
      resize(ww, Pw) {
        var Uw;
        this.size = {
          width: ww,
          height: Pw
        }, null === (Uw = this.opened) || void 0 === Uw || Uw.resize(ww, Pw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    class Lw {
      constructor(ww) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), pw(ww, (ww => {
          if (this.closed) ww.close();
          else {
            this.opened = ww, null !== this.size && ww.resize(...this.size);
            for (const [Pw, Uw] of this.cosmetics) ww.setCosmetic(Pw, Uw);
            null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.parked && ww.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.isReady()) && void 0 !== ww && ww
      }
      setCosmetic(ww, Pw) {
        var Uw;
        this.cosmetics.set(ww, Pw), null === (Uw = this.opened) || void 0 === Uw || Uw.setCosmetic(ww, Pw)
      }
      setNametag(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setNametag(ww)
      }
      playEmote(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.playEmote(ww)
      }
      setArmour(ww) {
        var Pw;
        this.armour = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setArmour(ww)
      }
      setParked(ww) {
        var Pw;
        this.parked = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setParked(ww)
      }
      setStill(ww) {
        var Pw;
        this.still = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setStill(ww)
      }
      setOrbit(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setOrbit(ww)
      }
      resetCamera() {
        var ww;
        null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
      }
      setZoom(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setZoom(ww)
      }
      async untilDrawn(ww) {
        var Pw;
        await this.ready, await (null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.untilDrawn(ww))
      }
      drawWaitState() {
        var ww, Pw, Uw;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ww = null === (Pw = (Uw = this.opened).drawWaitState) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : {}
      }
      cantDraw() {
        var ww, Pw, Uw;
        return null !== (ww = null === (Pw = this.opened) || void 0 === Pw || null === (Uw = Pw.cantDraw) || void 0 === Uw ? void 0 : Uw.call(Pw)) && void 0 !== ww && ww
      }
      resize() {
        for (var ww, Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        this.size = Uw, null === (ww = this.opened) || void 0 === ww || ww.resize(...Uw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    const Kw = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ww) {
        this.host = ww
      }
      setDefaultHost(ww) {
        this.makeDefault = ww
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ww) {
        return new ow(this.current().openMob(ww))
      }
      openPet(ww) {
        return new ow(this.current().openPet(ww))
      }
      openMobLineup(ww) {
        return new ow(this.current().openMobLineup(ww))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ww, Pw) {
        return new Lw(this.current().openCharacter(ww, Pw))
      }
    };
    (0, uw.e)((() => Kw.client()))
  },
  38831: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw.e,
      d: () => jw,
      e: () => Fw.f
    });
    var Fw = Uw(38838);
    class Dw {
      constructor(ww) {
        this.load = ww, this.loaded = null, this.loading = null
      }
      run(ww) {
        return null !== this.loaded ? ww(this.loaded) : (this.loading ??= this.load().then((ww => (this.loaded = ww, ww)), (ww => {
          throw this.loading = null, ww
        })), this.loading.then(ww))
      }
    }
    class uw {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(135), Uw.e(325), Uw.e(259), Uw.e(167), Uw.e(364), Uw.e(220), Uw.e(109), Uw.e(363), Uw.e(127), Uw.e(317)]).then((() => Uw(44683))))), this.characterScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(211), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(292), Uw.e(135), Uw.e(325), Uw.e(130), Uw.e(259), Uw.e(167), Uw.e(364), Uw.e(220), Uw.e(109), Uw.e(363), Uw.e(127), Uw.e(219)]).then((() => Uw(45661)))))
      }
      openMob(ww) {
        return this.mobScene.run((Pw => Pw.openMobPreview(ww)))
      }
      openPet(ww) {
        return this.mobScene.run((Pw => Pw.openPetPreview(ww)))
      }
      openMobLineup(ww) {
        return this.mobScene.run((Pw => Pw.openMobLineupPreview(ww)))
      }
      openCharacter(ww, Pw) {
        return this.characterScene.run((Uw => Uw.openCharacterPreview(ww, Pw)))
      }
    }

    function jw(ww) {
      return Fw.f.openMobLineup(ww)
    }
    Fw.f.setDefaultHost((() => new uw))
  },
  38694: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      f: () => uw
    });
    const Fw = new Map;

    function Dw(ww) {
      var Pw;
      return null === ww ? null : null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
    }

    function uw(ww, Pw) {
      return Fw.set(ww, Pw), () => {
        Fw.get(ww) === Pw && Fw.delete(ww)
      }
    }
  },
  8017: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return jw(ww, Pw)
    }

    function Dw(ww, Pw) {
      return jw(uw(ww), uw(Pw))
    }

    function uw(ww) {
      var Pw, Uw, Fw, Dw, uw;
      return {
        textureOverrides: null !== (Pw = ww.textureOverrides) && void 0 !== Pw ? Pw : {},
        modelOverrides: null !== (Uw = ww.modelOverrides) && void 0 !== Uw ? Uw : {},
        skyBoxes: null !== (Fw = ww.skyBoxes) && void 0 !== Fw ? Fw : {},
        customCss: null !== (Dw = ww.customCss) && void 0 !== Dw ? Dw : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (uw = ww.animations) && void 0 !== uw ? uw : {}
      }
    }

    function jw(ww, Pw) {
      if (ww === Pw) return !0;
      if ("object" !== typeof ww || "object" !== typeof Pw || null === ww || null === Pw || Array.isArray(ww) !== Array.isArray(Pw)) return !1;
      const Uw = ww,
        Fw = Pw,
        Dw = Object.keys(Uw);
      return Dw.length === Object.keys(Fw).length && Dw.every((ww => Object.prototype.hasOwnProperty.call(Fw, ww) && jw(Uw[ww], Fw[ww])))
    }
    Uw.d(Pw, {
      c: () => Dw,
      f: () => Fw
    })
  },
  8012: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      h: () => pw
    });
    var Fw = Uw(3040),
      Dw = Uw(8017);
    let uw = null;

    function jw(ww) {
      uw = {
        pack: ww.metaData.id === Fw.c ? null : ww
      }
    }

    function pw(ww) {
      return !(null === uw || !(0, Dw.f)(uw.pack, ww)) && (uw = null, !0)
    }
  },
  38686: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => tw,
      f: () => jw,
      j: () => Lw,
      m: () => ow
    });
    var Fw = Uw(472);
    const Dw = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      uw = {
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

    function jw(ww) {
      var Pw;
      return null !== (Pw = uw[ww]) && void 0 !== Pw ? Pw : {
        translationKey: ""
      }
    }
    const pw = {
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

    function ow(ww) {
      return Dw.includes(ww)
    }

    function Lw(ww) {
      var Pw;
      return !0 === (null === ww || void 0 === ww || null === (Pw = ww.customAttributes) || void 0 === Pw ? void 0 : Pw.cannotEnchant)
    }

    function Kw(ww) {
      const Pw = Math.sin(ww / 80),
        Uw = ww => {
          if (ww <= 0) return 0;
          if (ww > 1) return 1;
          let Pw = 0;
          const Uw = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Fw = 0; Fw < Uw.length; Fw++) {
            Pw += (Fw % 2 === 0 ? 1 : -1) * Uw[Fw] * Math.pow(ww, 2 + Fw) / (2 + Fw)
          }
          return 72 * Pw
        },
        Fw = .3 - .78 * Pw,
        Dw = .5 - .78 * Pw,
        uw = .6 - .7 * Pw,
        jw = .8 - .6 * Pw;
      let pw = Uw(Fw),
        ow = Uw(Dw) - pw,
        Lw = Uw(uw) - ow - pw,
        Kw = Uw(jw) - Lw - ow - pw;
      Fw < .041 && (ow /= 1 - pw, Lw /= 1 - pw, Kw /= 1 - pw, pw = 0), Dw < .041 && (pw /= 1 - ow, Lw /= 1 - ow, Kw /= 1 - ow, ow = 0), uw < .041 && (pw /= 1 - Lw, ow /= 1 - Lw, Kw /= 1 - Lw, Lw = 0), jw < .041 && (pw /= 1 - Kw, ow /= 1 - Kw, Lw /= 1 - Kw, Kw = 0);
      return {
        commonProb: pw,
        uncommonProb: ow,
        rareProb: Lw,
        epicProb: Kw,
        legendaryProb: 1 - (Kw + Lw + ow + pw)
      }
    }

    function tw(ww, Pw) {
      const {
        min: Uw,
        max: Dw
      } = pw[ww][Pw], uw = Fw.c.sampleUniformIntDistribution(Uw, Dw, "includeMax");
      return {
        ...Kw(uw),
        level: uw
      }
    }
  },
  38729: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      f: () => Dw
    });
    const Fw = "bedwarsQuickBuy",
      Dw = ["damage", "protection", "generator"]
  },
  38579: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);