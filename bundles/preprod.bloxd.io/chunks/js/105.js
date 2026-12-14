export const id = 105;
export const ids = [105, 267, 268];
export const modules = {
  38214: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      h: () => Op,
      l: () => Dp,
      p: () => zp
    });
    var Zp = gp(441),
      Tp = gp(38223);

    function zp(pp) {
      return Object.entries(pp).sort(((pp, op) => op[1] - pp[1]))
    }

    function Op(pp, op) {
      var gp, Zp;
      return null !== (gp = null === op || void 0 === op || null === (Zp = op[pp]) || void 0 === Zp ? void 0 : Zp.icon) && void 0 !== gp ? gp : `${pp} Enchantment`
    }

    function Dp(pp, op) {
      var gp;
      return `${pp}\xa0${null!==(gp=(0,Zp.O)(op))&&void 0!==gp?gp:op}`
    }

    function ap(pp, op, gp) {
      const ap = zp(op),
        Bp = (0, Zp.xb)(pp);
      Bp.push(pp ? "\n\n" : "\n");
      for (const [Zp, Tp] of ap) Bp.push({
        icon: Op(Zp, gp),
        style: {
          fontSize: "1.5rem"
        }
      }), Bp.push({
        str: `${Dp(Zp,Tp)}\n`
      });
      Bp.push({
        str: "\n"
      });
      for (const [Zp, zp] of ap) {
        var Ip, lp;
        const pp = Op(Zp, gp),
          op = null !== (Ip = null === gp || void 0 === gp || null === (lp = gp[Zp]) || void 0 === lp ? void 0 : lp.description) && void 0 !== Ip ? Ip : (0, Tp.g)(Zp);
        Bp.push({
          icon: pp,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Bp.push({
          str: op,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Bp.push({
          str: "\n"
        })
      }
      return Bp
    }
  },
  38231: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp,
      g: () => rp,
      h: () => ip,
      l: () => ap,
      m: () => Up,
      o: () => Ip,
      p: () => bp,
      s: () => Cp,
      v: () => lp
    });
    var Zp = gp(432),
      Tp = gp(776),
      zp = gp(441),
      Op = gp(3929),
      Dp = gp(38214);

    function ap(pp, op) {
      var gp;
      let {
        player: Zp,
        chestOrCreative: Tp
      } = pp;
      var zp;
      return op < Zp.length ? null !== (zp = Zp[op]) && void 0 !== zp ? zp : null : null !== (gp = Tp[op - Zp.length]) && void 0 !== gp ? gp : null
    }

    function Bp(pp) {
      var op;
      return null !== (op = pp.amount) && void 0 !== op ? op : 0
    }

    function Ip(pp) {
      return 0 === pp.button || void 0 === pp.button
    }

    function lp(pp) {
      return !!pp.shiftKey
    }

    function bp(pp) {
      return "touches" in pp || "touch" === pp.pointerType || "pen" === pp.pointerType
    }
    const jp = new Set,
      qp = 50;

    function Cp(pp, op) {
      var gp;
      const Zp = null === (gp = pp[op]) || void 0 === gp ? void 0 : gp.displayName;
      return (0, Tp.G)(Zp) ? "string" !== typeof op ? "" : (!jp.has(op) && jp.size < qp && (jp.add(op), console.warn(`No item called "${op}", so its hover shows the name as given`)), op) : Zp
    }

    function ip(pp, op, gp) {
      var ap, Bp, Ip, lp, bp, jp, qp, ip, Up, rp, dp, Vp, vp, Sp;
      const Rp = pp.attributes,
        Fp = null !== (ap = null === (Bp = op[pp.name]) || void 0 === Bp ? void 0 : Bp.rootName) && void 0 !== ap ? ap : pp.name,
        Ap = null !== (Ip = null !== (lp = Rp.customDisplayName) && void 0 !== lp ? lp : null === (bp = op[pp.name]) || void 0 === bp ? void 0 : bp.displayName) && void 0 !== Ip ? Ip : Cp(op, Fp);
      let yp = Ap;
      const sp = null === (jp = Rp.customAttributes) || void 0 === jp ? void 0 : jp.enchantmentTier;
      sp && (yp = (0, zp.xb)(Ap, {
        colour: zp.ob[sp]
      }));
      const Jp = null !== (qp = null !== (ip = null !== (Up = function(pp, op) {
        var gp;
        if (void 0 === pp || null !== (gp = op.customAttributes) && void 0 !== gp && gp.author) return pp;
        const Tp = (0, Zp.gc)(pp);
        return Tp.every((pp => "string" === typeof pp)) ? pp : Tp.map((pp => "string" === typeof pp ? pp : {
          icon: pp.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Rp.customDescription, Rp)) && void 0 !== Up ? Up : null === (rp = op[pp.name]) || void 0 === rp ? void 0 : rp.description) && void 0 !== ip ? ip : null === (dp = op[Fp]) || void 0 === dp ? void 0 : dp.description) && void 0 !== qp ? qp : "";
      let Lp = Jp;
      if (null !== (Vp = Rp.customAttributes) && void 0 !== Vp && Vp.enchantments) Lp = (0, Dp.e)(Jp, Rp.customAttributes.enchantments, Rp.customAttributes.enchantmentData);
      else if (gp[Fp]) Lp = (0, zp.xb)(Jp), Lp.push({
        str: "\n"
      }), Lp.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (vp = Rp.customAttributes) && void 0 !== vp && vp.mobSettings) {
        var kp, Mp;
        const pp = Rp.customAttributes.mobSettings;
        var np, Xp;
        if (Lp = [], (0, Tp.G)(Rp.customAttributes.health) || (Lp.push({
            str: "\n"
          }), Lp.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Lp.push({
            str: " "
          }), Lp.push({
            str: Rp.customAttributes.health.toString()
          }), (0, Tp.G)(pp.maxHealth) || (Lp.push({
            str: "/"
          }), Lp.push({
            str: pp.maxHealth.toString()
          }))), !(0, Tp.G)(pp.attackDamage) && pp.attackDamage > 0 && (Lp.push({
            str: "\n"
          }), Lp.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Lp.push({
            str: " "
          }), Lp.push({
            str: pp.attackDamage.toString()
          })), !(0, Tp.G)(pp.secondaryAttackDamage) && pp.secondaryAttackDamage > 0 && (Lp.push({
            str: "\n"
          }), Lp.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Lp.push({
            str: " "
          }), Lp.push({
            str: pp.secondaryAttackDamage.toString()
          })), (0, Tp.G)(pp.baseRunningSpeed) || (Lp.push({
            str: "\n"
          }), Lp.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Lp.push({
            str: " "
          }), Lp.push({
            str: pp.baseRunningSpeed.toFixed(2)
          })), "Saddled" === pp.metaInfo) Lp.push({
          str: "\n"
        }), Lp.push({
          str: {
            translationKey: "general:has"
          }
        }), Lp.push({
          str: " "
        }), Lp.push({
          icon: null !== (np = null === (Xp = pp.tameInfo) || void 0 === Xp ? void 0 : Xp.saddleItemName) && void 0 !== np ? np : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Lp.push({
            str: "\n"
          }), Lp.push({
            str: "\n"
          }), pp.petInfo && null !== (kp = pp.tameInfo) && void 0 !== kp && kp.supportsFriendship) {
          const op = Op.c.getIconsFromFriendshipPoints(pp.petInfo.friendshipPoints);
          for (const pp of op) Lp.push({
            icon: pp,
            style: {
              fontSize: "1.5em"
            }
          });
          Lp.push({
            str: "\n"
          });
          const gp = Op.c.getMobHungerLevel(pp.petInfo.lastFedAt);
          for (const pp of Op.c.hungerLevelIcons[gp]) Lp.push({
            icon: pp,
            style: {
              fontSize: "1.5em"
            }
          });
          Lp.push({
            str: " "
          }), Lp.push({
            str: Op.c.hungerLevelTranslations[gp],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (pp.tameInfo && null !== (Mp = pp.tameInfo) && void 0 !== Mp && Mp.supportsFriendship) {
          var mp, Wp;
          let op = null !== (mp = pp.tameInfo.likedFoods) && void 0 !== mp ? mp : [];
          Lp.push({
            str: "\n"
          }), Lp.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Op.c.feedTextColours[Op.c.MobFoodType.Superliked]
            }
          }), Lp.push({
            str: " "
          }), null !== (Wp = pp.petInfo) && void 0 !== Wp && Wp.superlikedFoodKnown ? (Lp.push({
            icon: pp.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), op = op.filter((op => op !== pp.petInfo.superlikedFood))) : Lp.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Lp.push({
            str: "\n"
          }), Lp.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Op.c.feedTextColours[Op.c.MobFoodType.Liked]
            }
          }), Lp.push({
            str: " "
          });
          for (const pp of op) Lp.push({
            icon: pp,
            style: {
              fontSize: "1.5em"
            }
          });
          Lp.push({
            str: "\n"
          }), Lp.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Op.c.feedTextColours[Op.c.MobFoodType.Neutral]
            }
          }), Lp.push({
            str: " "
          });
          for (const gp of null !== (cp = pp.tameInfo.neutralFoods) && void 0 !== cp ? cp : []) {
            var cp;
            Lp.push({
              icon: gp,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Lp.push({
            str: "\n"
          }), Lp.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Op.c.feedTextColours[Op.c.MobFoodType.Disliked]
            }
          }), Lp.push({
            str: " "
          });
          for (const gp of null !== (Gp = pp.tameInfo.dislikedFoods) && void 0 !== Gp ? Gp : []) {
            var Gp;
            Lp.push({
              icon: gp,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Lp.length > 0 ? (Lp.shift(), Lp.unshift(...(0, zp.xb)(Jp))) : Lp = (0, zp.xb)(Jp)
      }
      return {
        name: yp,
        desc: Lp,
        fontStyle: null !== (Sp = Rp.customAttributes) && void 0 !== Sp && Sp.author ? "italic" : "normal"
      }
    }

    function Up(pp, op, gp, Zp) {
      const Tp = ap(pp, gp),
        zp = ap(pp, Zp);
      if (!Tp) return !1;
      const Op = op[Tp.name].armourReduction,
        Dp = op[zp.name].armourReduction;
      if (Dp === Op) {
        var Bp, Ip, lp, bp;
        const pp = null !== (Bp = null === (Ip = Tp.attributes.customAttributes) || void 0 === Ip ? void 0 : Ip.enchantmentTier) && void 0 !== Bp ? Bp : "Tier 0",
          op = null !== (lp = null === (bp = zp.attributes.customAttributes) || void 0 === bp ? void 0 : bp.enchantmentTier) && void 0 !== lp ? lp : "Tier 0";
        return parseInt(pp.replace("Tier ", "")) >= parseInt(op.replace("Tier ", ""))
      }
      return Op > Dp
    }

    function rp(pp) {
      let op;
      if ("number" === typeof pp) {
        const gp = document.querySelector(`[data-inven-idx="${pp}"]`);
        if (!gp) return null;
        op = gp.getBoundingClientRect()
      } else op = pp.getBoundingClientRect();
      return {
        x: op.left + op.width / 2,
        y: op.top + op.height / 2
      }
    }
  },
  37975: (pp, op, gp) => {
    gp.d(op, {
      e: () => jp,
      h: () => qp,
      l: () => Cp
    });
    var Zp = gp(1607),
      Tp = gp(64),
      zp = gp(37983),
      Op = gp(1803),
      Dp = gp(6654),
      ap = gp(4185),
      Bp = gp(106),
      Ip = gp(2670),
      lp = gp(1962),
      bp = gp(1620);

    function jp(pp) {
      let {
        show: op,
        onClose: gp
      } = pp;
      const {
        requestedGameNameWithVariation: Tp,
        lobbyName: zp,
        shownLobbyName: Op
      } = (0, Ip.i)("connectedGame"), jp = (0, ap.d)(Tp, zp, !1);
      return Bp.featureFlags.canUseInviteLinks && (0, bp.jsx)(Dp.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: op,
        close: gp,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, bp.jsxs)(Zp.b, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, bp.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, bp.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, bp.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === jp ? (0, bp.jsx)(lp.d, {}) : jp, (0, bp.jsx)("br", {}), "Lobby Name: ", Op, (0, bp.jsx)("br", {}), (0, bp.jsx)("br", {}), (0, bp.jsx)("br", {}), (0, bp.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, bp.jsx)(qp, {})]
        })
      })
    }

    function qp() {
      var pp;
      const op = null !== (pp = Cp(Bp.featureFlags.canUseInviteLinks)) && void 0 !== pp ? pp : "Loading Link...";
      return Bp.featureFlags.canUseInviteLinks && (0, bp.jsx)(zp.c, {
        text: op
      })
    }

    function Cp(pp) {
      const [op, gp] = (0, Tp.useState)(null);
      return (0, Tp.useEffect)((() => {
        if (!pp) return;
        let op = !0;
        return (0, Op.z)().then((pp => {
          op && gp(pp)
        })).catch((pp => {
          console.error("Failed to get invite link:", pp)
        })), () => {
          op = !1
        }
      }), [pp]), op
    }
  },
  37855: (pp, op, gp) => {
    gp.d(op, {
      b: () => Up
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(79),
      Dp = gp(37864),
      ap = gp(37845),
      Bp = gp(9364),
      Ip = gp(5319),
      lp = gp(4904),
      bp = gp(1432),
      jp = gp(37868),
      qp = gp(1205),
      Cp = gp(37874),
      ip = gp(1620);

    function Up(pp) {
      let {
        tabs: op,
        value: gp,
        onChange: Zp,
        ariaLabel: Up,
        reselectable: rp,
        rowRef: dp,
        swipeable: Vp = !1,
        dropdown: vp = !1
      } = pp;
      const Sp = (0, zp.useRef)(null),
        Rp = null !== dp && void 0 !== dp ? dp : Sp,
        {
          tabs: Fp,
          body: Ap
        } = (0, zp.useContext)(ap.l);
      (0, Bp.h)(Ap, Vp && null !== Fp, (pp => {
        const Tp = op.findIndex((pp => pp.value === gp)),
          zp = op[Tp + pp];
        void 0 !== zp && Zp(zp.value)
      }));
      const yp = (0, qp.p)(bp.g) || vp;
      if ((0, jp.e)(Rp, {
          attached: null !== Fp
        }), (0, zp.useLayoutEffect)((() => {
          const pp = Rp.current,
            op = null === pp || void 0 === pp ? void 0 : pp.querySelector(".SegmentedToggleOptionSelected");
          pp && op && (0, Cp.d)(pp, op, "x")
        }), [gp, Fp, Rp, yp]), null === Fp) return null;
      const sp = op.map((pp => ({
        value: pp.value,
        label: (0, ip.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": pp.value,
          children: [(0, ip.jsx)(Dp.c, {
            icon: pp.icon
          }), (0, ip.jsx)("span", {
            className: "MenuBarTabLabel",
            children: pp.label
          })]
        }),
        ariaLabel: pp.label
      })));
      return (0, Op.createPortal)((0, ip.jsxs)("div", {
        ref: Rp,
        className: Tp()({
          MenuBarTabsDropdown: yp,
          MenuBarTabs: !yp
        }),
        children: [yp && (0, ip.jsx)(Ip.d, {
          options: sp,
          value: gp,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: pp => {
            Zp(pp.value)
          }
        }), !yp && (0, ip.jsx)(lp.d, {
          options: sp,
          value: gp,
          padTabs: "2",
          ariaLabel: Up,
          reselectable: rp,
          onChange: Zp
        })]
      }), Fp)
    }
  },
  37850: (pp, op, gp) => {
    gp.d(op, {
      d: () => jp,
      h: () => qp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(37845),
      Dp = gp(37855),
      ap = gp(37878),
      Bp = gp(1432),
      Ip = gp(1205),
      lp = gp(37874),
      bp = gp(1620);
    const jp = (0, zp.forwardRef)((function(pp, op) {
      let {
        className: gp,
        bleed: Zp = !1,
        ...zp
      } = pp;
      return (0, bp.jsx)("div", {
        ref: op,
        className: Tp()("FullScreenMenu", {
          FullScreenMenuBleed: Zp
        }, gp),
        ...zp
      })
    }));

    function qp(pp) {
      let {
        tabs: op,
        value: gp,
        onChange: Zp,
        ariaLabel: jp,
        reselectable: qp = !1,
        swipeable: Cp = !1,
        tabsRef: ip,
        children: Up
      } = pp;
      const rp = (0, Ip.p)(Bp.c);
      (0, Op.m)(!rp);
      const dp = (0, zp.useRef)(null),
        Vp = (0, zp.useCallback)((pp => {
          dp.current = pp, null === ip || void 0 === ip || ip(pp)
        }), [ip]);
      return (0, zp.useLayoutEffect)((() => {
        const pp = dp.current,
          op = null === pp || void 0 === pp ? void 0 : pp.querySelector(".ActiveMenuSideBarBodyTab");
        pp && op && (0, lp.d)(pp, op, "y")
      }), [gp, rp]), (0, bp.jsxs)("div", {
        className: Tp()("TabbedMenu", {
          TabbedMenuTabsInBar: rp
        }),
        children: [rp && (0, bp.jsx)(Dp.b, {
          tabs: op,
          value: gp,
          onChange: Zp,
          ariaLabel: jp,
          reselectable: qp,
          swipeable: Cp,
          dropdown: !0
        }), !rp && (0, bp.jsx)("div", {
          ref: Vp,
          className: "TabbedMenuTabs",
          children: (0, bp.jsx)(ap.b, {
            items: op.map((pp => ({
              id: pp.value,
              title: pp.label,
              icon: pp.icon,
              redDot: !1
            }))),
            selectedItemId: gp,
            ariaLabel: jp,
            onClick: pp => {
              (pp !== gp || qp) && Zp(pp)
            }
          })
        }), (0, bp.jsx)("div", {
          className: "TabbedMenuContent",
          children: Up
        })]
      })
    }
  },
  38151: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(2670),
      Dp = gp(1620);

    function ap(pp) {
      const op = Math.floor(pp / 3600),
        gp = Math.floor(pp % 3600 / 60),
        Zp = Math.floor(pp % 60),
        Tp = `${gp.toString().padStart(2,"0")}:${Zp.toString().padStart(2,"0")}`;
      return op > 0 ? `${op}:${Tp}` : Tp
    }
    const Bp = (0, Zp.memo)((function(pp) {
      let {
        className: op
      } = pp;
      const {
        recording: gp,
        seconds: Zp
      } = (0, Op.i)("replayRecorder");
      return gp ? (0, Dp.jsxs)("div", {
        className: zp()("RecordingIndicator", op),
        "data-camera-keeper": "",
        children: [(0, Dp.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Dp.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, Dp.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: ap(Zp)
        })]
      }) : null
    }))
  },
  38481: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1620);
    const Op = 21,
      Dp = 2 * Math.PI * Op;

    function ap(pp) {
      let {
        tier: op,
        state: gp,
        progress: Zp,
        size: ap = "large"
      } = pp;
      const Bp = Tp()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === ap,
        SeasonPassTierNodeLarge: "large" === ap,
        SeasonPassTierNodeReached: "reached" === gp,
        SeasonPassTierNodeEarning: "earning" === gp
      });
      if ("earning" !== gp || "large" === ap) return (0, zp.jsx)("span", {
        className: Bp,
        children: (0, zp.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: op
        })
      });
      const Ip = Math.max(0, Math.min(1, Zp));
      return (0, zp.jsxs)("span", {
        className: Bp,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Ip),
        children: [(0, zp.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, zp.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, zp.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Op
          }), (0, zp.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Op,
            strokeDasharray: `${Ip*Dp} ${Dp}`,
            transform: "rotate(-90 28 28)"
          }), (0, zp.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, zp.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: op
        })]
      })
    }
  },
  7631: (pp, op, gp) => {
    gp.d(op, {
      d: () => ip
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(7593),
      Dp = gp(1962),
      ap = gp(1521),
      Bp = gp(5936),
      Ip = gp(6059),
      lp = gp(1875),
      bp = gp(5942),
      jp = gp(7634),
      qp = gp(7642),
      Cp = gp(1620);

    function ip(pp) {
      let {
        folderName: op,
        onTexturePackUpdated: Tp,
        disabled: ip = !1,
        maxFileSizeMb: Up,
        packOwner: rp
      } = pp;
      const {
        t: dp
      } = (0, ap.D)(), [Vp, vp] = (0, Zp.useState)(!1), [Sp, Rp] = (0, Zp.useState)(null), [Fp, Ap] = (0, Zp.useState)(null), yp = (0, Zp.useRef)(null);
      async function sp(pp) {
        vp(!0);
        try {
          const op = await (0, Bp.o)(pp);
          if ("customGame" === rp && (0, Ip.h)(op)) return void Rp(dp(Ip.c));
          if (void 0 !== Up) {
            const pp = JSON.stringify(op).length / 1048576;
            if (pp > Up) return void Rp(dp("customTexturePack:packTooBig", {
              size: pp.toFixed(1),
              max: Up
            }))
          }
          Rp(null), Ap(null), Tp(op), yp.current = op,
            function(pp, op) {
              const Zp = pp.modelOverrides;
              Zp && Promise.all([gp.e(287), gp.e(286)]).then((() => gp(38626))).then((gp => {
                let {
                  packDisplayName: Tp,
                  refusedPackModels: zp,
                  packModelSummary: Op
                } = gp;
                const Dp = Tp(pp.metaData);
                op(Op(Dp, zp(Dp, Zp, !1)))
              })).catch((pp => {
                console.error("Checking the texture pack's models failed:", pp)
              }))
            }(op, (pp => {
              yp.current === op && Ap(pp)
            }))
        } catch (op) {
          if (op instanceof bp.d) {
            const pp = "customTexturePack:invalidPack" !== op.translationKey || (0, qp.d)() ? op.translationKey : "customTexturePack:invalidPackZip";
            Rp((0, jp.m)(dp, pp, op.params))
          } else console.error("Couldn't read the texture pack", op), Rp(dp("customTexturePack:errorTitle"))
        } finally {
          vp(!1)
        }
      }
      const {
        getRootProps: Jp,
        getInputProps: Lp,
        isDragActive: kp,
        open: Mp
      } = (0, Op.d)({
        onDrop: sp,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ip
      });
      return (0, Cp.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Cp.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [dp("settingsMenu:customTextureWarning"), ".", (0, Cp.jsx)("br", {}), dp("settingsMenu:viewDocumentation"), ":", " ", (0, Cp.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Sp && (0, Cp.jsxs)("div", {
          className: "CustomTextureError",
          children: [dp("general:error"), ": ", Sp]
        }), Fp && (0, Cp.jsx)("div", {
          className: "CustomTextureError",
          children: Fp
        }), (0, Cp.jsxs)("div", {
          ...Jp({
            className: zp()("CustomTextureFolderUpload", {
              ActiveDrag: kp,
              Disabled: ip
            })
          }),
          children: [(0, Cp.jsx)("input", {
            ...Lp({
              webkitdirectory: "true"
            })
          }), Vp && (0, Cp.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Cp.jsx)(Dp.d, {})
          }), !Vp && !kp && op && (0, Cp.jsxs)(Cp.Fragment, {
            children: [(0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Cp.jsx)(lp.e, {
                name: "folder-image"
              })
            }), (0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: op
            })]
          }), !Vp && (kp || !op) && (0, Cp.jsxs)(Cp.Fragment, {
            children: [(0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Cp.jsx)(lp.e, {
                name: "up-from-bracket"
              })
            }), (0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: dp((0, qp.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Vp && (0, Cp.jsx)(qp.b, {
            disabled: ip,
            openFolderPicker: Mp,
            onFiles: pp => {
              sp(pp)
            }
          })]
        })]
      })
    }
  },
  7642: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip,
      d: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(1954),
      zp = gp(1521),
      Op = gp(106),
      Dp = gp(5889),
      ap = gp(1620);

    function Bp() {
      return !(0, Op.isMobile)()
    }

    function Ip(pp) {
      let {
        disabled: op,
        openFolderPicker: gp,
        onFiles: Op
      } = pp;
      const {
        t: Ip
      } = (0, zp.D)(), lp = (0, Zp.useRef)(null);
      return (0, ap.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ap.jsx)("input", {
          ref: lp,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(pp) {
            const op = Array.from(pp.target.files);
            pp.target.value = "", Op(op)
          }
        }), Bp() && (0, ap.jsx)(Tp.d, {
          disabled: op,
          onClick: gp,
          children: Ip("general:chooseFolder")
        }), (0, ap.jsx)(Tp.d, {
          disabled: op,
          onClick: () => {
            (0, Dp.f)(lp.current)
          },
          children: Ip("general:chooseZip")
        })]
      })
    }
  },
  7625: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      f: () => ip
    });
    var Zp = gp(5936),
      Tp = gp(2994),
      zp = gp(64),
      Op = gp(1396),
      Dp = gp.n(Op),
      ap = gp(1607),
      Bp = gp(1962),
      Ip = gp(5932),
      lp = gp(1840),
      bp = gp(7631),
      jp = gp(7646),
      qp = gp(1620);

    function Cp() {
      var pp;
      const [, op] = (0, zp.useReducer)((pp => pp + 1), 0);

      function gp(pp) {
        Ip.c.setFromJson(pp, "player");
        const gp = Ip.c.saveTexturePack(),
          Zp = Ip.c.toJson();
        gp.then((pp => {
          pp && (0, jp.b)(Zp)
        })), op()
      }
      async function Op(pp) {
        if (Ip.c.getId() !== pp.metaData.id) {
          if (Ip.c.getId() === Tp.o.CUSTOM && Ip.c.getFromFolderName()) {
            const pp = lp.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await pp.getResult()) return
          }
          gp(pp)
        }
      }
      const Dp = Zp.b,
        ap = [Dp, ...Object.values(Tp.o).filter((pp => pp !== Dp))];
      return (0, qp.jsx)(qp.Fragment, {
        children: (0, qp.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, qp.jsx)("div", {
            className: "TexturePackList",
            children: ap.map((pp => (0, qp.jsx)(ip, {
              id: pp,
              isSelected: pp === Ip.c.getId(),
              setSelected: Op
            }, pp)))
          }), Ip.c.getId() === Tp.o.CUSTOM && (0, qp.jsx)(bp.d, {
            folderName: null !== (pp = Ip.c.getFromFolderName()) && void 0 !== pp ? pp : null,
            onTexturePackUpdated: function(pp) {
              gp(pp)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function ip(pp) {
      let {
        id: op,
        isSelected: gp,
        setSelected: Op,
        disabled: Ip = !1
      } = pp;
      const [lp, bp] = (0, zp.useState)(!0), [jp, Cp] = (0, zp.useState)(""), [ip, Up] = (0, zp.useState)(""), [rp, dp] = (0, zp.useState)(""), Vp = (0, zp.useRef)({});
      return (0, zp.useEffect)((() => {
        (0, Zp.l)(op).then((pp => {
          var op;
          pp && (Vp.current = pp, bp(!1), Cp(Vp.current.metaData.name), Up(Vp.current.metaData.author), dp(null !== (op = Vp.current.metaData.previewImage) && void 0 !== op ? op : ""))
        })).catch((pp => {
          console.warn(`Failed to fetch texture pack ${op}`, pp)
        }))
      }), [op]), (0, qp.jsxs)(ap.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Ip || void 0,
        className: Dp()("TexturePack", {
          Selected: gp,
          Custom: op === Tp.o.CUSTOM,
          Disabled: Ip
        }),
        onClick: () => {
          lp || Ip || Op(Vp.current)
        },
        children: [(0, qp.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: rp ? `url(${rp})` : void 0
          }
        }), lp && (0, qp.jsx)("div", {
          className: "TexturePackName",
          children: (0, qp.jsx)(Bp.d, {})
        }), !lp && jp && (0, qp.jsx)("div", {
          className: "TexturePackName",
          children: jp
        }), !lp && ip && (0, qp.jsx)("div", {
          className: "TexturePackAuthor",
          children: ip
        })]
      })
    }
  },
  7634: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      i: () => Op,
      m: () => zp
    });
    var Zp = gp(5607);
    const Tp = [pp => pp.strict ? "strict" : "nonStrict", pp => pp.program];

    function zp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zp = {};
      for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
      return pp(op, Zp).replace(/\0(\w+)\0/g, ((pp, op) => gp[op]))
    }

    function Op(pp) {
      return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
    }

    function Dp(pp) {
      const op = new Map(pp.map((pp => [ap(pp).join("."), pp])));
      if (0 === op.size) return [];
      const gp = Ip([...op.values()]);
      return 0 === gp[0].length ? [] : gp
    }

    function ap(pp) {
      return Tp.map((op => op(pp)))
    }
    const Bp = Tp.map((pp => new Set(Zp.d.map(pp)).size));

    function Ip(pp) {
      const op = Tp.map((op => new Set(pp.map(op)))),
        gp = op.reduce(((pp, op) => pp * op.size), 1),
        Zp = op.every(((pp, op) => 1 === pp.size || pp.size === Bp[op]));
      if (gp === pp.length && Zp) return [Tp.filter(((pp, gp) => 1 === op[gp].size)).map((op => op(pp[0])))];
      let zp = null;
      for (let Op = 0; Op < Tp.length; Op++) {
        if (1 === op[Op].size) continue;
        const gp = lp(pp, Tp[Op]).flatMap(Ip);
        (null === zp || gp.length < zp.length) && (zp = gp)
      }
      return zp
    }

    function lp(pp, op) {
      const gp = new Map;
      for (const Tp of pp) {
        var Zp;
        const pp = op(Tp);
        gp.set(pp, [...null !== (Zp = gp.get(pp)) && void 0 !== Zp ? Zp : [], Tp])
      }
      return [...gp.values()]
    }
  },
  37983: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap
    });
    var Zp = gp(5225),
      Tp = gp(1521),
      zp = gp(5257),
      Op = gp(1954),
      Dp = gp(1620);

    function ap(pp) {
      let {
        text: op,
        shareLabel: gp
      } = pp;
      const {
        t: ap
      } = (0, Tp.D)(), [Bp, Ip] = (0, zp.g)(), lp = void 0 !== gp && (0, zp.b)();
      return (0, Dp.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Dp.jsx)("div", {
          className: "CopyTextRowText",
          children: op
        }), (0, Dp.jsx)(Op.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            lp ? (0, zp.f)(op, {
              useShareSheet: !0,
              onOutcome: pp => {
                "copied" === pp && Ip()
              }
            }) : ((0, Zp.h)(op).catch((pp => {
              console.error("Failed to copy text:", pp)
            })), Ip())
          },
          disabled: Bp,
          children: Bp ? ap("general:copied") : lp ? gp : ap("general:copy")
        })]
      })
    }
  },
  37878: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1875),
      Op = gp(2823),
      Dp = gp(1954),
      ap = gp(37864),
      Bp = gp(1620);

    function Ip(pp) {
      let {
        items: op,
        link: gp,
        onClick: Zp,
        selectedItemId: Ip,
        padStartsOnTab: lp = !0,
        ariaLabel: bp
      } = pp;
      return (0, Bp.jsxs)("div", {
        className: "MenuSideBarBody",
        "data-pad-tabs": "2",
        children: [(0, Bp.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": bp,
          children: op.map((pp => (0, Bp.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": pp.id,
            "data-pad-selected": Ip === pp.id ? "true" : void 0,
            "data-pad-default-focus": lp && Ip === pp.id || void 0,
            "aria-pressed": Ip === pp.id,
            className: Tp()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: Ip === pp.id
            }),
            onMouseDown: Dp.db,
            onClick: () => {
              Zp(pp.id)
            },
            children: [void 0 !== pp.icon && (0, Bp.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, Bp.jsx)(ap.c, {
                icon: pp.icon
              })
            }), (0, Bp.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: pp.title
            }), pp.redDot && (0, Bp.jsx)(Op.e, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, pp.id)))
        }), gp && (0, Bp.jsxs)("div", {
          ...(0, Dp.fb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: gp.onClick,
          children: [(0, Bp.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Bp.jsx)(zp.e, {
              name: gp.faIcon
            })
          }), (0, Bp.jsx)("div", {
            children: gp.title
          }), (0, Bp.jsx)(zp.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  9249: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(64),
      Tp = gp(33);

    function zp(pp, op) {
      var gp;
      const [zp, Op] = (0, Zp.useState)(null !== (gp = Tp.j.getItem(pp)) && void 0 !== gp ? gp : op);
      return [zp, op => {
        Tp.j.setItem(pp, op), Op(op)
      }]
    }
  },
  37868: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(64);

    function Tp(pp) {
      let {
        attached: op = !0,
        onWheel: gp
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Tp = (0, Zp.useRef)(gp);
      Tp.current = gp, (0, Zp.useEffect)((() => {
        if (!op) return;
        const gp = pp.current;

        function Zp(pp) {
          var op;
          null === (op = Tp.current) || void 0 === op || op.call(Tp), Math.abs(pp.deltaY) <= Math.abs(pp.deltaX) || gp.scrollWidth <= gp.clientWidth || (pp.preventDefault(), gp.scrollLeft += pp.deltaY)
        }
        return gp.addEventListener("wheel", Zp, {
          passive: !1
        }), () => {
          gp.removeEventListener("wheel", Zp)
        }
      }), [pp, op])
    }
  },
  38272: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      g: () => lp
    });
    var Zp = gp(11718),
      Tp = gp(20),
      zp = gp(1946),
      Op = gp(38244),
      Dp = gp(38265);
    const ap = "bedwarsShopKey";
    let Bp = null;

    function Ip(pp, op) {
      const gp = (0, Dp.C)(pp, (pp => (0, Op.g)(op, pp, (0, Zp.c)(pp, null))));
      JSON.stringify(gp) !== JSON.stringify(Bp) && (Bp = gp, Tp.e.Zl(ap, gp, !0))
    }

    function lp() {
      return (0, zp.h)(ap, Bp)
    }
  },
  38265: (pp, op, gp) => {
    gp.d(op, {
      C: () => yp,
      E: () => Vp,
      H: () => dp,
      J: () => Up,
      b: () => Cp,
      d: () => ap,
      g: () => lp,
      h: () => vp,
      j: () => bp,
      l: () => rp,
      o: () => Ip,
      s: () => Bp,
      u: () => Rp,
      y: () => ip
    });
    var Zp = gp(38270),
      Tp = gp(38244),
      zp = gp(1432);
    const Op = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      Dp = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function ap(pp, op) {
      return (0, zp.g)(pp, op) ? "upright" : (0, zp.d)(pp, op) ? "phone" : "wide"
    }

    function Bp(pp) {
      return null === pp || "recycle" === pp
    }

    function Ip(pp) {
      return Object.keys(pp).some((op => !!pp[op].bedwars))
    }

    function lp(pp) {
      const op = [],
        gp = [];
      for (const Zp of (0, Tp.o)(pp)) {
        const Tp = pp[Zp].bedwars;
        Tp ? op.push({
          categoryKey: Zp,
          tab: Tp.tab
        }) : gp.push({
          categoryKey: Zp,
          tab: null
        })
      }
      return [...op, ...gp]
    }

    function bp(pp) {
      return lp(pp).map((pp => {
        let {
          categoryKey: op
        } = pp;
        return op
      }))
    }

    function jp(pp, op) {
      var gp, Zp;
      return null !== (gp = null === (Zp = lp(pp).find((pp => {
        let {
          tab: gp
        } = pp;
        return op(gp)
      }))) || void 0 === Zp ? void 0 : Zp.categoryKey) && void 0 !== gp ? gp : null
    }

    function qp(pp) {
      for (const gp in pp) {
        var op;
        const Zp = null === (op = pp[gp].bedwars) || void 0 === op ? void 0 : op.grid;
        if (Zp) return Zp
      }
      return null
    }

    function Cp(pp, op) {
      const gp = qp(pp);
      return gp ? "upright" === op ? {
        ...Dp,
        columns: gp.uprightColumns,
        fullTiles: !0
      } : "phone" === op ? {
        columns: gp.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...Op,
        columns: gp.columns
      } : "upright" === op ? Dp : Op
    }

    function ip(pp, op) {
      const gp = function(pp, op) {
        let {
          columns: gp
        } = op, Zp = 1;
        for (const {
            categoryKey: Tp,
            tab: zp
          }
          of lp(pp)) {
          if (Bp(zp)) continue;
          const op = pp[Tp].items,
            Op = Math.ceil(Vp(op).length / gp);
          Zp = Math.max(Zp, vp(op).length > 0 ? Op + 1 : Op)
        }
        return Zp
      }(pp, op);
      return qp(pp) ? {
        rows: op.maxRows,
        scrolls: op.fullTiles || gp > op.maxRows
      } : {
        rows: Math.min(op.maxRows, gp),
        scrolls: gp > op.maxRows
      }
    }

    function Up(pp, op, gp) {
      var Zp;
      const Tp = qp(pp);
      return "upright" === gp && Tp && null !== (Zp = pp[op].bedwars) && void 0 !== Zp && Zp.transposeUpright ? Tp.columns : null
    }

    function rp(pp) {
      return Object.values(pp).some((pp => {
        var op;
        return void 0 !== (null === (op = pp.bedwars) || void 0 === op ? void 0 : op.chipIn)
      }))
    }

    function dp(pp, op) {
      const gp = pp.bedwars;
      return null !== gp && void 0 !== gp && gp.lost ? "lost" : !1 === pp.canBuy || null !== gp && void 0 !== gp && gp.tiers && gp.tiers.owned >= gp.tiers.total ? "done" : op ? "buy" : "short"
    }

    function Vp(pp) {
      return (0, Tp.o)(pp).filter((op => {
        var gp;
        return !(null !== (gp = pp[op].bedwars) && void 0 !== gp && gp.board)
      }))
    }

    function vp(pp) {
      const op = [];
      for (const Tp of Zp.e)
        for (const Zp in pp) {
          var gp;
          (null === (gp = pp[Zp].bedwars) || void 0 === gp ? void 0 : gp.board) === Tp && op.push({
            stat: Tp,
            itemKey: Zp
          })
        }
      return op
    }
    const Sp = ["quickBuy", "luckyBlocks"];

    function Rp(pp) {
      return null !== pp && Sp.includes(pp)
    }

    function Fp(pp) {
      var op;
      return null !== (op = jp(pp, Rp)) && void 0 !== op ? op : jp(pp, (pp => "upgrades" === pp))
    }

    function Ap(pp, op) {
      const gp = jp(pp, Rp);
      return null !== gp && Object.values(pp[gp].items).some(op)
    }

    function yp(pp, op) {
      return Ip(pp) ? {
        opens: Fp(pp),
        goldDot: Ap(pp, op)
      } : null
    }
  },
  38111: (pp, op, gp) => {
    gp.d(op, {
      d: () => Cp,
      g: () => qp
    });
    gp(38115);
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(38088);

    function Dp(pp, op) {
      return Math.max(1, Math.round(pp * op))
    }

    function ap(pp, op) {
      const gp = op * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Zp = function(pp, op) {
          if (pp.lines) return Dp(pp.lineThickness, op) % 2;
          if (pp.dot) return Dp(pp.dotSize, op) % 2;
          return Bp(pp, op) % 2
        }(pp, op),
        Tp = Ip(pp.lineThickness * gp, Zp),
        zp = Dp(pp.lineLength, gp),
        Op = Math.round(pp.gap * gp),
        ap = pp.outline > 0 ? Dp(pp.outline, gp) : 0,
        bp = [];
      if (pp.lines && (bp.push({
          x: Tp + Op,
          y: 0,
          w: zp,
          h: Tp,
          arm: "right"
        }), bp.push({
          x: -Op - zp,
          y: 0,
          w: zp,
          h: Tp,
          arm: "left"
        }), bp.push({
          x: 0,
          y: Tp + Op,
          w: Tp,
          h: zp,
          arm: "down"
        }), pp.tStyle || bp.push({
          x: 0,
          y: -Op - zp,
          w: Tp,
          h: zp,
          arm: "up"
        }), 0 === Op && bp.push({
          x: 0,
          y: 0,
          w: Tp,
          h: Tp
        })), pp.dot) {
        const op = Ip(pp.dotSize * gp, Zp),
          zp = pp.lines && 0 === Op && pp.dotSize > pp.lineThickness ? Math.max(op, Tp + 2) : op,
          Dp = (Tp - zp) / 2;
        bp.push({
          x: Dp,
          y: Dp,
          w: zp,
          h: zp
        })
      }
      const jp = bp.map((pp => ({
        ...pp,
        x: pp.x - ap,
        y: pp.y - ap,
        w: pp.w + 2 * ap,
        h: pp.h + 2 * ap
      })));
      let qp = null,
        Cp = null;
      if (pp.circle) {
        const op = Dp(pp.circleThickness, gp),
          zp = function(pp, op) {
            return pp + (pp % 2 === op ? 0 : 1)
          }(Bp(pp, gp), Zp),
          Op = (Tp - zp) / 2;
        qp = lp(Op, zp, op), ap > 0 && (Cp = lp(Op - ap, zp + 2 * ap, op + 2 * ap))
      }
      return {
        cell: Tp,
        fills: bp,
        outlines: ap > 0 ? jp : [],
        ring: qp,
        ringOutline: Cp
      }
    }

    function Bp(pp, op) {
      return Math.round(pp.circleRadius * op * 2 + Dp(pp.circleThickness, op))
    }

    function Ip(pp, op) {
      return Math.max(2 - op, 2 * Math.round((pp - op) / 2) + op)
    }

    function lp(pp, op, gp) {
      const Zp = 2 * gp >= op - 1;
      return {
        x: pp,
        y: pp,
        size: op,
        border: Math.min(gp, Math.floor(op / 2)),
        filled: Zp
      }
    }
    var bp = gp(1620);
    const jp = 1.4;

    function qp(pp, op) {
      return pp && op ? `scale(${jp})` : "scale(1)"
    }

    function Cp(pp) {
      return "classic" === pp.settings.style ? (0, bp.jsx)(rp, {
        ...pp
      }) : (0, bp.jsx)(Ap, {
        ...pp
      })
    }
    const ip = .125;

    function Up(pp, op) {
      const gp = {};
      if (pp.color !== Op.f.color && (gp.color = (0, Op.m)(pp.color)), pp.opacity !== Op.f.opacity && (gp.opacity = pp.opacity / 100), pp.outline !== Op.f.outline || pp.outlineColor !== Op.f.outlineColor) {
        const op = pp.outline,
          Zp = (0, Op.m)(pp.outlineColor);
        gp.textShadow = op > 0 ? `-${op}px 0 ${Zp}, 0 ${op}px ${Zp}, ${op}px 0 ${Zp}, 0 -${op}px ${Zp}` : "none"
      }
      if (pp.size !== Op.f.size) {
        const Zp = pp.size / 100;
        gp.fontSize = op ? `calc(max(1.3rem, 18px) * ${Zp})` : `calc(1.3rem * ${Zp})`, gp.marginTop = `-${ip}em`, gp.transformOrigin = `50% calc(50% + ${ip}em)`
      }
      return gp
    }

    function rp(pp) {
      let {
        settings: op,
        touch: gp,
        inPreview: Zp,
        inEditor: zp,
        pressed: Op = !1,
        pressRef: Dp
      } = pp;
      return (0, bp.jsx)("div", {
        className: Tp()("Crosshair", {
          Touch: gp,
          CrosshairInPreview: Zp,
          CrosshairInEditor: zp || Zp
        }),
        ref: Dp,
        style: {
          transform: qp(Op, op.growOnClick),
          ...Up(op, gp)
        },
        children: "+"
      })
    }

    function dp(pp, op) {
      return pp / op + "px"
    }

    function Vp(pp, op, gp, Zp) {
      return {
        ...Rp(pp, op, gp),
        width: dp(pp.w, gp),
        height: dp(pp.h, gp),
        background: Zp
      }
    }

    function vp(pp, op, gp) {
      return {
        left: dp(pp.x, op),
        top: dp(pp.y, op),
        width: dp(pp.size, op),
        height: dp(pp.size, op),
        borderWidth: dp(pp.border, op),
        borderColor: gp,
        background: pp.filled ? gp : void 0
      }
    }
    const Sp = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Rp(pp, op, gp) {
      const [Zp, Tp] = pp.arm ? Sp[pp.arm] : [0, 0], zp = Math.round(op * gp);
      return {
        left: dp(pp.x + Zp * zp, gp),
        top: dp(pp.y + Tp * zp, gp)
      }
    }

    function Fp(pp) {
      return pp.arm ? {
        "data-arm": pp.arm,
        "data-x": pp.x,
        "data-y": pp.y
      } : {}
    }

    function Ap(pp) {
      let {
        settings: op,
        inPreview: gp,
        inEditor: Zp,
        pressed: Dp = !1,
        spread: Bp,
        spreadRef: Ip
      } = pp;
      const lp = (0, zp.useRef)(null),
        {
          box: qp,
          dpr: Cp
        } = function(pp) {
          const [op, gp] = (0, zp.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, zp.useLayoutEffect)((() => {
            const op = pp.current;
            if (!op) return;
            const Zp = () => {
              const pp = op.getBoundingClientRect(),
                Zp = window.devicePixelRatio || 1;
              gp((op => op.dpr === Zp && op.box.left === pp.left && op.box.top === pp.top && op.box.width === pp.width && op.box.height === pp.height ? op : {
                box: {
                  left: pp.left,
                  top: pp.top,
                  width: pp.width,
                  height: pp.height
                },
                dpr: Zp
              }))
            };
            Zp();
            const Tp = new ResizeObserver(Zp);
            return Tp.observe(op), window.addEventListener("resize", Zp), window.addEventListener("scroll", Zp, !0), () => {
              Tp.disconnect(), window.removeEventListener("resize", Zp), window.removeEventListener("scroll", Zp, !0)
            }
          }), [pp]), op
        }(lp),
        ip = (0, zp.useRef)(Cp);
      ip.current = Cp;
      const Up = ap(op, Cp, Dp && op.growOnClick ? jp : 1),
        rp = function(pp, op, gp) {
          const Zp = Math.round((pp.left + pp.width / 2) * gp - op / 2),
            Tp = Math.round((pp.top + pp.height / 2) * gp - op / 2);
          return {
            x: Zp / gp - pp.left,
            y: Tp / gp - pp.top
          }
        }(qp, Up.cell, Cp),
        dp = (0, Op.m)(op.color),
        Sp = (0, Op.m)(op.outlineColor),
        Ap = (0, zp.useRef)(0);
      (0, zp.useLayoutEffect)((() => {
        if (Ip) return Ip.current = pp => {
          var op;
          Ap.current = pp, null === (op = lp.current) || void 0 === op || op.querySelectorAll("[data-arm]").forEach((op => {
            Object.assign(op.style, Rp(function(pp) {
              return {
                x: Number(pp.dataset.x),
                y: Number(pp.dataset.y),
                arm: pp.dataset.arm
              }
            }(op), pp, ip.current))
          }))
        }, () => {
          Ip.current = null
        }
      }), [Ip]);
      const yp = null !== Bp && void 0 !== Bp ? Bp : Ap.current;
      return (0, bp.jsx)("div", {
        ref: lp,
        className: Tp()("CrosshairShapes", {
          CrosshairInPreview: gp,
          CrosshairInEditor: Zp || gp,
          CrosshairSpreads: void 0 !== Ip
        }),
        children: (0, bp.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: rp.x,
            top: rp.y,
            opacity: op.opacity / 100
          },
          children: (0, bp.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Up.ringOutline && (0, bp.jsx)("div", {
              className: "CrosshairRing",
              style: vp(Up.ringOutline, Cp, Sp)
            }), Up.outlines.map(((pp, op) => (0, bp.jsx)("div", {
              className: "CrosshairPart",
              ...Fp(pp),
              style: Vp(pp, yp, Cp, Sp)
            }, `o${op}`))), Up.ring && (0, bp.jsx)("div", {
              className: "CrosshairRing",
              style: vp(Up.ring, Cp, dp)
            }), Up.fills.map(((pp, op) => (0, bp.jsx)("div", {
              className: "CrosshairPart",
              ...Fp(pp),
              style: Vp(pp, yp, Cp, dp)
            }, `f${op}`)))]
          })
        })
      })
    }
  },
  38132: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      g: () => ip,
      j: () => Cp
    });
    var Zp = gp(38088);
    const Tp = "XH1-",
      zp = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Op = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Dp = ["color", "outlineColor"],
      ap = 1 + 3 * Dp.length + Op.length + 1,
      Bp = Math.ceil(8 * ap / Math.log2(62)),
      Ip = Tp.length + Bp;

    function lp(pp) {
      let op = 90;
      for (const gp of pp) op = 31 * op + gp & 255;
      return op
    }
    const bp = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      jp = BigInt(bp.length);

    function qp(pp, op) {
      let gp = 0n;
      for (const Tp of pp) {
        const pp = bp.indexOf(Tp);
        if (pp < 0) return null;
        gp = gp * jp + BigInt(pp)
      }
      if (gp >> BigInt(8 * op) !== 0n) return null;
      const Zp = [];
      for (let Tp = 0; Tp < op; Tp++) Zp.unshift(Number(0xffn & gp)), gp >>= 8n;
      return Zp
    }

    function Cp(pp) {
      let op = "shapes" === pp.style ? 1 : 0;
      zp.forEach(((gp, Zp) => {
        pp[gp] && (op |= 1 << Zp + 1)
      }));
      const gp = [op];
      for (const Tp of Dp) {
        const op = (0, Zp.j)(Tp, pp[Tp]);
        gp.push(op >> 16 & 255, op >> 8 & 255, 255 & op)
      }
      for (const Tp of Op) {
        const {
          min: op,
          step: zp
        } = Zp.e[Tp];
        gp.push(Math.round(((0, Zp.j)(Tp, pp[Tp]) - op) / zp))
      }
      return gp.push(lp(gp)), Tp + function(pp, op) {
        let gp = 0n;
        for (const Tp of pp) gp = gp << 8n | BigInt(Tp);
        let Zp = "";
        for (let Tp = 0; Tp < op; Tp++) Zp = bp[Number(gp % jp)] + Zp, gp /= jp;
        return Zp
      }(gp, Bp)
    }

    function ip(pp) {
      for (const op of pp.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Bp}})`, "gi"))) {
        const pp = Up(qp(op[1], ap));
        if (pp) return pp
      }
      return null
    }

    function Up(pp) {
      if (!pp || pp.length !== ap || lp(pp.slice(0, -1)) !== pp[pp.length - 1]) return null;
      const op = pp[0],
        gp = {
          ...Zp.f,
          style: 1 & op ? "shapes" : "classic"
        };
      zp.forEach(((pp, Zp) => {
        gp[pp] = 0 !== (op & 1 << Zp + 1)
      }));
      let Tp = 1;
      for (const Zp of Dp) gp[Zp] = pp[Tp] << 16 | pp[Tp + 1] << 8 | pp[Tp + 2], Tp += 3;
      for (const zp of Op) {
        const {
          min: op,
          step: Op
        } = Zp.e[zp];
        gp[zp] = (0, Zp.j)(zp, op + pp[Tp] * Op), Tp++
      }
      return gp
    }
  },
  38088: (pp, op, gp) => {
    gp.d(op, {
      A: () => Op,
      e: () => Zp,
      f: () => Tp,
      j: () => zp,
      m: () => Bp,
      q: () => ap,
      t: () => Ip,
      x: () => Dp
    });
    const Zp = {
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
      Tp = Object.freeze({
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

    function zp(pp, op) {
      var gp;
      const {
        min: zp,
        max: Op,
        step: Dp
      } = Zp[pp];
      if (!Number.isFinite(op)) return Tp[pp];
      const ap = (null !== (gp = String(Dp).split(".")[1]) && void 0 !== gp ? gp : "").length,
        Bp = Number((Math.round(op / Dp) * Dp).toFixed(ap));
      return Math.min(Op, Math.max(zp, Bp))
    }

    function Op(pp, op, gp) {
      const Zp = "number" === typeof gp ? zp(op, gp) : gp;
      return {
        ...pp,
        [op]: Zp
      }
    }

    function Dp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Tp).every((Zp => gp.includes(Zp) || pp[Zp] === op[Zp]))
    }

    function ap(pp) {
      return Dp(pp, Tp)
    }

    function Bp(pp) {
      return `#${pp.toString(16).padStart(6,"0")}`
    }

    function Ip(pp) {
      const op = /^#?([0-9a-f]{6})$/i.exec(pp.trim());
      return op ? parseInt(op[1], 16) : null
    }
  },
  38140: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip,
      c: () => lp,
      e: () => bp,
      h: () => jp
    });
    var Zp = gp(64),
      Tp = gp(33),
      zp = gp(38132),
      Op = gp(38088);
    const Dp = "crosshairCode";
    let ap = null;
    const Bp = new Set;

    function Ip() {
      if (null === ap) {
        var pp;
        const op = Tp.j.getItem(Dp);
        ap = null !== (pp = "string" === typeof op ? (0, zp.g)(op) : null) && void 0 !== pp ? pp : Op.f
      }
      return ap
    }

    function lp(pp) {
      ap = pp, (0, Op.q)(pp) ? Tp.j.removeItem(Dp) : Tp.j.setItem(Dp, (0, zp.j)(pp));
      for (const op of Bp) op()
    }

    function bp(pp) {
      return Bp.add(pp), () => {
        Bp.delete(pp)
      }
    }

    function jp() {
      const [pp, op] = (0, Zp.useState)(Ip);
      return (0, Zp.useEffect)((() => {
        const pp = () => {
          op(Ip())
        };
        return pp(), bp(pp)
      }), []), pp
    }
  },
  37845: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      f: () => Op,
      j: () => ap,
      l: () => zp,
      m: () => Ip,
      o: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(79);
    const zp = (0, Zp.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      Op = (0, Zp.createContext)((() => {
        console.warn("useMenuBarPlayer outside EverythingMenu")
      })),
      Dp = (0, Zp.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function ap(pp) {
      let {
        children: op
      } = pp;
      const gp = (0, Zp.useContext)(zp).page;
      return null === gp ? null : (0, Tp.createPortal)(op, gp)
    }

    function Bp(pp) {
      lp((0, Zp.useContext)(Op), pp)
    }

    function Ip(pp) {
      lp((0, Zp.useContext)(Dp), pp)
    }

    function lp(pp, op) {
      (0, Zp.useLayoutEffect)((() => {
        if (op) return pp((pp => pp + 1)), () => {
          pp((pp => pp - 1))
        }
      }), [op, pp])
    }
  },
  37864: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(1875),
      Tp = gp(1620);

    function zp(pp) {
      let {
        icon: op
      } = pp;
      return "string" === typeof op ? (0, Tp.jsx)(Zp.e, {
        name: op
      }) : (0, Tp.jsx)(op, {})
    }
  },
  38005: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      e: () => Zp
    });
    const Zp = "image/jpeg",
      Tp = "jpg"
  },
  38010: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap,
      f: () => Bp,
      h: () => Ip
    });
    var Zp = gp(2287),
      Tp = gp(5979),
      zp = gp(106),
      Op = gp(2360),
      Dp = gp(38005);

    function ap() {
      return !(0, zp.isMobileApp)() || Zp.appBridge.supports("photos")
    }
    async function Bp(pp) {
      var op, gp;
      if ((0, zp.isMobileApp)()) {
        const {
          saved: op
        } = await Zp.appBridge.request("photos.save", {
          data: await (0, Tp.c)(pp),
          mimeType: Dp.e
        });
        return op ? "saved" : "denied"
      }
      return (0, zp.isIOS)() && null !== (op = (gp = navigator).canShare) && void 0 !== op && op.call(gp, {
        files: [pp]
      }) ? Ip(pp) : ((0, Op.b)(pp, pp.name), "saved")
    }
    async function Ip(pp) {
      try {
        return await navigator.share({
          files: [pp]
        }), "shared"
      } catch (op) {
        if (op instanceof DOMException && "AbortError" === op.name) return "Qo";
        if (op instanceof DOMException && "NotAllowedError" === op.name) return "needsTap";
        throw op
      }
    }
  },
  37997: (pp, op, gp) => {
    gp.d(op, {
      d: () => qp,
      e: () => Cp,
      i: () => ip,
      m: () => Up
    });
    var Zp = gp(18),
      Tp = gp(37887),
      zp = gp(2147),
      Op = gp(11791);
    const Dp = 64,
      ap = 8;
    async function Bp(pp) {
      try {
        const op = await createImageBitmap(pp, {
          resizeWidth: Dp,
          resizeHeight: Dp,
          resizeQuality: "high"
        });
        try {
          const pp = document.createElement("canvas");
          pp.width = Dp, pp.height = Dp;
          const gp = pp.getContext("2d", {
            willReadFrequently: !0
          });
          return gp.drawImage(op, 0, 0, Dp, Dp),
            function(pp) {
              for (let op = 0; op < pp.length; op += 4)
                if (pp[op] > ap || pp[op + 1] > ap || pp[op + 2] > ap) return !1;
              return !0
            }(gp.getImageData(0, 0, Dp, Dp).data)
        } finally {
          op.close()
        }
      } catch (op) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", op), !1
      }
    }
    var Ip = gp(38005);
    const lp = 8294400,
      bp = .92,
      jp = 3;
    class qp extends Error {
      constructor(pp) {
        super(`The photo came out blank ${pp} times`), this.name = "BlankPhotoError"
      }
    }

    function Cp() {
      (0, zp.j)(), Zp.b.set({
        screenshotMode: !0
      })
    }

    function ip() {
      Zp.b.set({
        screenshotMode: !1
      })
    }
    async function Up() {
      const pp = performance.now(),
        op = await async function(pp, op) {
          let gp = 0;
          for (; gp < jp;) {
            let Tp;
            try {
              Tp = await pp()
            } catch (Zp) {
              if (0 === gp) throw Zp;
              return {
                outcome: "failed",
                error: Zp,
                blanks: gp
              }
            }
            if (!await op(Tp)) return {
              outcome: "saved",
              blob: Tp,
              blanks: gp
            };
            gp++
          }
          return {
            outcome: "refused",
            blanks: gp
          }
        }((async () => {
          const {
            width: pp,
            height: op,
            scale: gp
          } = function(pp, op, gp) {
            const Zp = Math.max(1, pp),
              Tp = Math.max(1, op),
              zp = Math.min(Math.max(1, gp), Math.sqrt(lp / (Zp * Tp)));
            return {
              width: Math.round(Zp * zp),
              height: Math.round(Tp * zp),
              scale: zp
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Tp.devTools.capturePhoto(pp, op, {
            scale: gp,
            type: Ip.e,
            quality: bp
          })).blob
        }), Bp);
      if (op.blanks > 0) {
        const Zp = (0, Op.b)();
        gp.e(340).then((() => gp(43449))).then((gp => {
          let {
            reportBlankPhoto: Tp
          } = gp;
          Tp(op.blanks, op.outcome, pp, Zp)
        })).catch((pp => {
          console.warn("Screenshot mode: couldn't report a blank photo", pp)
        }))
      }
      switch (op.outcome) {
        case "saved":
          return new File([op.blob], function(pp) {
            const op = pp => String(pp).padStart(2, "0"),
              gp = `${pp.getFullYear()}${op(pp.getMonth()+1)}${op(pp.getDate())}`,
              Zp = `${op(pp.getHours())}${op(pp.getMinutes())}${op(pp.getSeconds())}`;
            return `bloxd-${gp}-${Zp}.${Ip.c}`
          }(new Date), {
            type: Ip.e
          });
        case "refused":
          throw new qp(op.blanks);
        case "failed":
          throw op.error
      }
    }
  },
  38244: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      g: () => zp,
      j: () => Tp,
      n: () => ap,
      o: () => Op
    });
    var Zp = gp(776);

    function Tp(pp, op) {
      return !(0, Zp.G)(op) && !(0, Zp.G)(pp) && op in pp
    }

    function zp(pp, op, gp) {
      var Tp, zp;
      return (isNaN(gp) || (0, Zp.G)(op.currency) || !(0, Zp.G)(pp) && op.currency in pp && gp <= pp[op.currency].amount) && (null === (Tp = op.canBuy) || void 0 === Tp || Tp) && !(null !== (zp = op.hidden) && void 0 !== zp && zp)
    }

    function Op(pp) {
      return pp ? Object.keys(pp).sort(((op, gp) => {
        var Zp, Tp, zp, Op;
        const Dp = (null !== (Zp = null === (Tp = pp[gp]) || void 0 === Tp ? void 0 : Tp.sortPriority) && void 0 !== Zp ? Zp : 0) - (null !== (zp = null === (Op = pp[op]) || void 0 === Op ? void 0 : Op.sortPriority) && void 0 !== zp ? zp : 0);
        return 0 !== Dp ? Dp : op.localeCompare(gp)
      })) : []
    }
    const Dp = 3e3,
      ap = "openShopOnCategory"
  },
  38522: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      f: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(7268),
      zp = gp(106),
      Op = gp(2670);

    function Dp(pp, op, gp, Op) {
      (0, Zp.useEffect)((() => {
        var Zp;
        const Dp = (0, Tp.c)();
        if (!op || null === Dp || (0, zp.isMobileApp)()) return;
        const ap = null === (Zp = pp.current) || void 0 === Zp ? void 0 : Zp.querySelector(gp);
        return ap ? Dp(ap, Op) : void 0
      }), [pp, op, gp, Op])
    }

    function ap(pp) {
      const op = (0, Zp.useRef)(null);
      return Dp(op, pp, ".InvenBody", (0, Op.h)("inventory", (pp => null !== pp.chest)) ? "chest" : "inventory"), op
    }
  },
  38154: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      g: () => Op,
      i: () => ap,
      k: () => Bp,
      m: () => Dp
    });
    var Zp = gp(106),
      Tp = gp(2360);
    const zp = ".bloxdreplay",
      Op = "application/octet-stream";

    function Dp() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${zp}`
    }

    function ap() {
      return !(0, Zp.isMobileApp)()
    }

    function Bp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dp();
      return (0, Tp.b)(new Blob([pp], {
        type: Op
      }), op), op
    }
  },
  38556: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      f: () => zp
    });
    var Zp = gp(11990);
    let Tp = {
      open: async () => {
        throw new Error(Zp.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function zp(pp) {
      Tp = pp
    }

    function Op() {
      return Tp
    }
  },
  11990: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => Bp,
      h: () => Ip,
      k: () => ap
    });
    var Zp = gp(20);
    const Tp = 1500,
      zp = 1e3,
      Op = {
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
      Dp = new Set(Object.values(Op).filter((pp => "Error" === pp.type)).map((pp => pp.text)));

    function ap(pp) {
      return pp instanceof Error && Dp.has(pp.message) ? pp.message : void 0
    }

    function Bp(pp) {
      Zp.e.Zl("hideBottomMessage", pp.text)
    }

    function Ip(pp) {
      var op;
      const gp = null !== (op = pp.timeoutMs) && void 0 !== op ? op : "Error" === pp.type ? Tp : zp;
      Zp.e.Zl("showBottomMessage", {
        message: pp.text,
        timeoutLength: gp,
        type: pp.type
      })
    }
  },
  38078: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => Tp
    });
    var Zp = gp(18);

    function Tp(pp, op) {
      return pp && !op
    }

    function zp() {
      return Tp(Zp.b.get("isTouchScreen"), Zp.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  7268: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => Tp
    });
    let Zp = null;

    function Tp(pp) {
      Zp = pp
    }

    function zp() {
      return Zp
    }
  },
  38399: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    const Zp = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Tp = {
        ...Zp,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zp = {
        player: Zp,
        store: Tp,
        showcase: {
          ...Tp,
          target: [0, 1.9, 0]
        }
      }
  },
  37892: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    const Zp = new Set(["chunkBorders"])
  },
  37887: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      coreDevTools: () => Tp,
      devTools: () => zp
    });
    var Zp = gp(1678);
    const Tp = {
      tools: gp(37892).d,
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
    const zp = new class {
      constructor() {
        this.host = Tp
      }
      setHost(pp) {
        this.host = null !== pp && void 0 !== pp ? pp : Tp
      }
      supports(pp) {
        return this.host.tools.has(pp)
      }
      downloadScene(pp, op) {
        return this.host.downloadScene(pp, op)
      }
      setAmbientLightIntensity(pp) {
        return this.host.setAmbientLightIntensity(pp)
      }
      capturePhoto(pp, op, gp) {
        return this.host.capturePhoto(pp, op, gp)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Zp.G)((() => {
      zp.setHost(Tp)
    }))
  },
  38390: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      f: () => Bp
    });
    var Zp = gp(2073),
      Tp = gp(38399);

    function zp(pp) {
      var op;
      return {
        ...Tp.c.store,
        yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
      }
    }

    function Op(pp, op) {
      pp instanceof Promise ? pp.then(op).catch((pp => {
        console.error("Couldn't open the preview", pp)
      })) : op(pp)
    }
    class Dp {
      constructor(pp) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
          this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
        }))
      }
      show(pp) {
        var op;
        this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
      }
      resize(pp, op) {
        var gp;
        this.size = {
          width: pp,
          height: op
        }, null === (gp = this.opened) || void 0 === gp || gp.resize(pp, op)
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
      }
    }
    class ap {
      constructor(pp) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(pp).then((pp => pp.ready)), Op(pp, (pp => {
          if (this.closed) pp.close();
          else {
            this.opened = pp, null !== this.size && pp.resize(...this.size);
            for (const [op, gp] of this.cosmetics) pp.setCosmetic(op, gp);
            null !== this.armour && pp.setArmour(this.armour), this.still && pp.setStill(!0), this.parked && pp.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var pp, op;
        return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
      }
      setCosmetic(pp, op) {
        var gp;
        this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
      }
      setNametag(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setNametag(pp)
      }
      playEmote(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.playEmote(pp)
      }
      setArmour(pp) {
        var op;
        this.armour = pp, null === (op = this.opened) || void 0 === op || op.setArmour(pp)
      }
      setParked(pp) {
        var op;
        this.parked = pp, null === (op = this.opened) || void 0 === op || op.setParked(pp)
      }
      setStill(pp) {
        var op;
        this.still = pp, null === (op = this.opened) || void 0 === op || op.setStill(pp)
      }
      setOrbit(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setOrbit(pp)
      }
      resetCamera() {
        var pp;
        null === (pp = this.opened) || void 0 === pp || pp.resetCamera()
      }
      setZoom(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setZoom(pp)
      }
      async untilDrawn(pp) {
        var op;
        await this.ready, await (null === (op = this.opened) || void 0 === op ? void 0 : op.untilDrawn(pp))
      }
      resize() {
        for (var pp, op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        this.size = gp, null === (pp = this.opened) || void 0 === pp || pp.resize(...gp)
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
      }
    }
    const Bp = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(pp) {
        this.host = pp
      }
      setDefaultHost(pp) {
        this.makeDefault = pp
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(pp) {
        return new Dp(this.current().openMob(pp))
      }
      openPet(pp) {
        return new Dp(this.current().openPet(pp))
      }
      openMobLineup(pp) {
        return new Dp(this.current().openMobLineup(pp))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(pp, op) {
        return new ap(this.current().openCharacter(pp, op))
      }
    }
  },
  38382: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp.d,
      f: () => Op,
      j: () => Zp.f
    });
    var Zp = gp(38390);
    class Tp {
      constructor(pp) {
        this.load = pp, this.loaded = null, this.loading = null
      }
      run(pp) {
        return null !== this.loaded ? pp(this.loaded) : (this.loading ??= this.load().then((pp => (this.loaded = pp, pp)), (pp => {
          throw this.loading = null, pp
        })), this.loading.then(pp))
      }
    }
    class zp {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(130), gp.e(308), gp.e(247), gp.e(155), gp.e(208), gp.e(103), gp.e(343), gp.e(121), gp.e(298)]).then((() => gp(43549))))), this.characterScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(199), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(273), gp.e(130), gp.e(308), gp.e(125), gp.e(247), gp.e(155), gp.e(208), gp.e(103), gp.e(343), gp.e(121), gp.e(206)]).then((() => gp(44543)))))
      }
      openMob(pp) {
        return this.mobScene.run((op => op.openMobPreview(pp)))
      }
      openPet(pp) {
        return this.mobScene.run((op => op.openPetPreview(pp)))
      }
      openMobLineup(pp) {
        return this.mobScene.run((op => op.openMobLineupPreview(pp)))
      }
      openCharacter(pp, op) {
        return this.characterScene.run((gp => gp.openCharacterPreview(pp, op)))
      }
    }

    function Op(pp) {
      return Zp.f.openMobLineup(pp)
    }
    Zp.f.setDefaultHost((() => new zp))
  },
  37874: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      "x" === gp ? pp.scrollLeft = Math.min(op.offsetLeft, Math.max(pp.scrollLeft, op.offsetLeft + op.offsetWidth - pp.clientWidth)) : pp.scrollTop = Math.min(op.offsetTop, Math.max(pp.scrollTop, op.offsetTop + op.offsetHeight - pp.clientHeight))
    }
    gp.d(op, {
      d: () => Zp
    })
  },
  7649: (pp, op, gp) => {
    function Zp(pp, op) {
      return Op(pp, op)
    }

    function Tp(pp, op) {
      return Op(zp(pp), zp(op))
    }

    function zp(pp) {
      var op, gp, Zp, Tp, zp;
      return {
        textureOverrides: null !== (op = pp.textureOverrides) && void 0 !== op ? op : {},
        modelOverrides: null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {},
        skyBoxes: null !== (Zp = pp.skyBoxes) && void 0 !== Zp ? Zp : {},
        customCss: null !== (Tp = pp.customCss) && void 0 !== Tp ? Tp : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (zp = pp.animations) && void 0 !== zp ? zp : {}
      }
    }

    function Op(pp, op) {
      if (pp === op) return !0;
      if ("object" !== typeof pp || "object" !== typeof op || null === pp || null === op || Array.isArray(pp) !== Array.isArray(op)) return !1;
      const gp = pp,
        Zp = op,
        Tp = Object.keys(gp);
      return Tp.length === Object.keys(Zp).length && Tp.every((pp => Object.prototype.hasOwnProperty.call(Zp, pp) && Op(gp[pp], Zp[pp])))
    }
    gp.d(op, {
      b: () => Tp,
      c: () => Zp
    })
  },
  7646: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      e: () => Dp
    });
    var Zp = gp(2994),
      Tp = gp(7649);
    let zp = null;

    function Op(pp) {
      zp = {
        pack: pp.metaData.id === Zp.e ? null : pp
      }
    }

    function Dp(pp) {
      return !(null === zp || !(0, Tp.c)(zp.pack, pp)) && (zp = null, !0)
    }
  },
  38223: (pp, op, gp) => {
    gp.d(op, {
      e: () => lp,
      g: () => Op,
      j: () => Bp,
      n: () => ap
    });
    var Zp = gp(441);
    const Tp = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      zp = {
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

    function Op(pp) {
      var op;
      return null !== (op = zp[pp]) && void 0 !== op ? op : {
        translationKey: ""
      }
    }
    const Dp = {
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

    function ap(pp) {
      return Tp.includes(pp)
    }

    function Bp(pp) {
      var op;
      return !0 === (null === pp || void 0 === pp || null === (op = pp.customAttributes) || void 0 === op ? void 0 : op.cannotEnchant)
    }

    function Ip(pp) {
      const op = Math.sin(pp / 80),
        gp = pp => {
          if (pp <= 0) return 0;
          if (pp > 1) return 1;
          let op = 0;
          const gp = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Zp = 0; Zp < gp.length; Zp++) {
            op += (Zp % 2 === 0 ? 1 : -1) * gp[Zp] * Math.pow(pp, 2 + Zp) / (2 + Zp)
          }
          return 72 * op
        },
        Zp = .3 - .78 * op,
        Tp = .5 - .78 * op,
        zp = .6 - .7 * op,
        Op = .8 - .6 * op;
      let Dp = gp(Zp),
        ap = gp(Tp) - Dp,
        Bp = gp(zp) - ap - Dp,
        Ip = gp(Op) - Bp - ap - Dp;
      Zp < .041 && (ap /= 1 - Dp, Bp /= 1 - Dp, Ip /= 1 - Dp, Dp = 0), Tp < .041 && (Dp /= 1 - ap, Bp /= 1 - ap, Ip /= 1 - ap, ap = 0), zp < .041 && (Dp /= 1 - Bp, ap /= 1 - Bp, Ip /= 1 - Bp, Bp = 0), Op < .041 && (Dp /= 1 - Ip, ap /= 1 - Ip, Bp /= 1 - Ip, Ip = 0);
      return {
        commonProb: Dp,
        uncommonProb: ap,
        rareProb: Bp,
        epicProb: Ip,
        legendaryProb: 1 - (Ip + Bp + ap + Dp)
      }
    }

    function lp(pp, op) {
      const {
        min: gp,
        max: Tp
      } = Dp[pp][op], zp = Zp.d.sampleUniformIntDistribution(gp, Tp, "includeMax");
      return {
        ...Ip(zp),
        level: zp
      }
    }
  },
  38270: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp,
      e: () => Tp
    });
    const Zp = "bedwarsQuickBuy",
      Tp = ["damage", "protection", "generator"]
  },
  38115: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);