export const id = 154;
export const ids = [154, 232, 233];
export const modules = {
  36032: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(362),
      oF = pF(36040);

    function vF(FF, jF, pF) {
      const vF = Object.entries(jF).sort(((FF, jF) => jF[1] - FF[1])),
        WF = (0, HF.Ab)(FF);
      WF.push(FF ? "\n\n" : "\n");
      for (const [oF, lF] of vF) {
        var tF, KF, zF;
        const FF = null !== (tF = null === pF || void 0 === pF || null === (KF = pF[oF]) || void 0 === KF ? void 0 : KF.icon) && void 0 !== tF ? tF : `${oF} Enchantment`;
        WF.push({
          icon: FF,
          style: {
            fontSize: "1.5rem"
          }
        }), WF.push({
          str: `${oF} ${null!==(zF=(0,HF.O)(lF))&&void 0!==zF?zF:lF}\n`
        })
      }
      WF.push({
        str: "\n"
      });
      for (const [HF, lF] of vF) {
        var CF, qF, gF, iF;
        const FF = null !== (CF = null === pF || void 0 === pF || null === (qF = pF[HF]) || void 0 === qF ? void 0 : qF.icon) && void 0 !== CF ? CF : `${HF} Enchantment`,
          jF = null !== (gF = null === pF || void 0 === pF || null === (iF = pF[HF]) || void 0 === iF ? void 0 : iF.description) && void 0 !== gF ? gF : (0, oF.m)(HF);
        WF.push({
          icon: FF,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), WF.push({
          str: jF,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), WF.push({
          str: "\n"
        })
      }
      return WF
    }
  },
  36044: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => zF,
      f: () => JF,
      j: () => ZF,
      l: () => KF,
      n: () => yF,
      p: () => CF,
      r: () => gF,
      s: () => sF,
      u: () => qF
    });
    var HF = pF(344),
      oF = pF(654),
      vF = pF(362),
      WF = pF(3114),
      tF = pF(36032);

    function KF(FF, jF) {
      var pF;
      let {
        player: HF,
        chestOrCreative: oF
      } = FF;
      var vF;
      return jF < HF.length ? null !== (vF = HF[jF]) && void 0 !== vF ? vF : null : null !== (pF = oF[jF - HF.length]) && void 0 !== pF ? pF : null
    }

    function zF(FF) {
      var jF;
      return null !== (jF = FF.amount) && void 0 !== jF ? jF : 0
    }

    function CF(FF) {
      return 0 === FF.button || void 0 === FF.button
    }

    function qF(FF) {
      return !!FF.shiftKey
    }

    function gF(FF) {
      return "touches" in FF || "touch" === FF.pointerType || "pen" === FF.pointerType
    }
    const iF = new Set,
      lF = 50;

    function sF(FF, jF) {
      var pF;
      const HF = null === (pF = FF[jF]) || void 0 === pF ? void 0 : pF.displayName;
      return (0, oF.P)(HF) ? "string" !== typeof jF ? "" : (!iF.has(jF) && iF.size < lF && (iF.add(jF), console.warn(`No item called "${jF}", so its hover shows the name as given`)), jF) : HF
    }

    function ZF(FF, jF, pF) {
      var KF, zF, CF, qF, gF, iF, lF, ZF, yF, JF, RF, DF, hF, bF;
      const OF = FF.attributes,
        YF = null !== (KF = null === (zF = jF[FF.name]) || void 0 === zF ? void 0 : zF.rootName) && void 0 !== KF ? KF : FF.name,
        XF = null !== (CF = null !== (qF = OF.customDisplayName) && void 0 !== qF ? qF : null === (gF = jF[FF.name]) || void 0 === gF ? void 0 : gF.displayName) && void 0 !== CF ? CF : sF(jF, YF);
      let QF = XF;
      const mF = null === (iF = OF.customAttributes) || void 0 === iF ? void 0 : iF.enchantmentTier;
      mF && (QF = (0, vF.Ab)(XF, {
        colour: vF.sb[mF]
      }));
      const IF = null !== (lF = null !== (ZF = null !== (yF = function(FF, jF) {
        var pF;
        if (void 0 === FF || null !== (pF = jF.customAttributes) && void 0 !== pF && pF.author) return FF;
        const oF = (0, HF.ec)(FF);
        return oF.every((FF => "string" === typeof FF)) ? FF : oF.map((FF => "string" === typeof FF ? FF : {
          icon: FF.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(OF.customDescription, OF)) && void 0 !== yF ? yF : null === (JF = jF[FF.name]) || void 0 === JF ? void 0 : JF.description) && void 0 !== ZF ? ZF : null === (RF = jF[YF]) || void 0 === RF ? void 0 : RF.description) && void 0 !== lF ? lF : "";
      let MF = IF;
      if (null !== (DF = OF.customAttributes) && void 0 !== DF && DF.enchantments) MF = (0, tF.d)(IF, OF.customAttributes.enchantments, OF.customAttributes.enchantmentData);
      else if (pF[YF]) MF = (0, vF.Ab)(IF), MF.push({
        str: "\n"
      }), MF.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (hF = OF.customAttributes) && void 0 !== hF && hF.mobSettings) {
        var TF, LF;
        const FF = OF.customAttributes.mobSettings;
        var xF, fF;
        if (MF = [], (0, oF.P)(OF.customAttributes.health) || (MF.push({
            str: "\n"
          }), MF.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), MF.push({
            str: " "
          }), MF.push({
            str: OF.customAttributes.health.toString()
          }), (0, oF.P)(FF.maxHealth) || (MF.push({
            str: "/"
          }), MF.push({
            str: FF.maxHealth.toString()
          }))), !(0, oF.P)(FF.attackDamage) && FF.attackDamage > 0 && (MF.push({
            str: "\n"
          }), MF.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), MF.push({
            str: " "
          }), MF.push({
            str: FF.attackDamage.toString()
          })), !(0, oF.P)(FF.secondaryAttackDamage) && FF.secondaryAttackDamage > 0 && (MF.push({
            str: "\n"
          }), MF.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), MF.push({
            str: " "
          }), MF.push({
            str: FF.secondaryAttackDamage.toString()
          })), (0, oF.P)(FF.baseRunningSpeed) || (MF.push({
            str: "\n"
          }), MF.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), MF.push({
            str: " "
          }), MF.push({
            str: FF.baseRunningSpeed.toFixed(2)
          })), "Saddled" === FF.metaInfo) MF.push({
          str: "\n"
        }), MF.push({
          str: {
            translationKey: "general:has"
          }
        }), MF.push({
          str: " "
        }), MF.push({
          icon: null !== (xF = null === (fF = FF.tameInfo) || void 0 === fF ? void 0 : fF.saddleItemName) && void 0 !== xF ? xF : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (MF.push({
            str: "\n"
          }), MF.push({
            str: "\n"
          }), FF.petInfo && null !== (TF = FF.tameInfo) && void 0 !== TF && TF.supportsFriendship) {
          const jF = WF.c.getIconsFromFriendshipPoints(FF.petInfo.friendshipPoints);
          for (const FF of jF) MF.push({
            icon: FF,
            style: {
              fontSize: "1.5em"
            }
          });
          MF.push({
            str: "\n"
          });
          const pF = WF.c.getMobHungerLevel(FF.petInfo.lastFedAt);
          for (const FF of WF.c.hungerLevelIcons[pF]) MF.push({
            icon: FF,
            style: {
              fontSize: "1.5em"
            }
          });
          MF.push({
            str: " "
          }), MF.push({
            str: WF.c.hungerLevelTranslations[pF],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (FF.tameInfo && null !== (LF = FF.tameInfo) && void 0 !== LF && LF.supportsFriendship) {
          var aF, VF;
          let jF = null !== (aF = FF.tameInfo.likedFoods) && void 0 !== aF ? aF : [];
          MF.push({
            str: "\n"
          }), MF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: WF.c.feedTextColours[WF.c.MobFoodType.Superliked]
            }
          }), MF.push({
            str: " "
          }), null !== (VF = FF.petInfo) && void 0 !== VF && VF.superlikedFoodKnown ? (MF.push({
            icon: FF.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), jF = jF.filter((jF => jF !== FF.petInfo.superlikedFood))) : MF.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), MF.push({
            str: "\n"
          }), MF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: WF.c.feedTextColours[WF.c.MobFoodType.Liked]
            }
          }), MF.push({
            str: " "
          });
          for (const FF of jF) MF.push({
            icon: FF,
            style: {
              fontSize: "1.5em"
            }
          });
          MF.push({
            str: "\n"
          }), MF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: WF.c.feedTextColours[WF.c.MobFoodType.Neutral]
            }
          }), MF.push({
            str: " "
          });
          for (const pF of null !== (EF = FF.tameInfo.neutralFoods) && void 0 !== EF ? EF : []) {
            var EF;
            MF.push({
              icon: pF,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          MF.push({
            str: "\n"
          }), MF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: WF.c.feedTextColours[WF.c.MobFoodType.Disliked]
            }
          }), MF.push({
            str: " "
          });
          for (const pF of null !== (dF = FF.tameInfo.dislikedFoods) && void 0 !== dF ? dF : []) {
            var dF;
            MF.push({
              icon: pF,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        MF.length > 0 ? (MF.shift(), MF.unshift(...(0, vF.Ab)(IF))) : MF = (0, vF.Ab)(IF)
      }
      return {
        name: QF,
        desc: MF,
        fontStyle: null !== (bF = OF.customAttributes) && void 0 !== bF && bF.author ? "italic" : "normal"
      }
    }

    function yF(FF, jF, pF, HF) {
      const oF = KF(FF, pF),
        vF = KF(FF, HF);
      if (!oF) return !1;
      const WF = jF[oF.name].armourReduction,
        tF = jF[vF.name].armourReduction;
      if (tF === WF) {
        var zF, CF, qF, gF;
        const FF = null !== (zF = null === (CF = oF.attributes.customAttributes) || void 0 === CF ? void 0 : CF.enchantmentTier) && void 0 !== zF ? zF : "Tier 0",
          jF = null !== (qF = null === (gF = vF.attributes.customAttributes) || void 0 === gF ? void 0 : gF.enchantmentTier) && void 0 !== qF ? qF : "Tier 0";
        return parseInt(FF.replace("Tier ", "")) >= parseInt(jF.replace("Tier ", ""))
      }
      return WF > tF
    }

    function JF(FF) {
      let jF;
      if ("number" === typeof FF) {
        const pF = document.querySelector(`[data-inven-idx="${FF}"]`);
        if (!pF) return null;
        jF = pF.getBoundingClientRect()
      } else jF = FF.getBoundingClientRect();
      return {
        x: jF.left + jF.width / 2,
        y: jF.top + jF.height / 2
      }
    }
  },
  35932: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => ZF,
      g: () => yF,
      k: () => JF
    });
    var HF = pF(51),
      oF = pF(5460),
      vF = pF(1314),
      WF = pF(3941),
      tF = pF(1665),
      KF = pF(1429);

    function zF(FF) {
      let {
        text: jF
      } = FF;
      const {
        t: pF
      } = (0, vF.C)(), [HF, zF] = (0, WF.h)();
      return (0, KF.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, KF.jsx)("div", {
          className: "CopyTextRowText",
          children: jF
        }), (0, KF.jsx)(tF.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, oF.d)(jF).catch((FF => {
              console.error("Failed to copy text:", FF)
            })), zF()
          },
          disabled: HF,
          children: pF(HF ? "general:copied" : "general:copy")
        })]
      })
    }
    var CF = pF(1508),
      qF = pF(5687),
      gF = pF(3433),
      iF = pF(84),
      lF = pF(2259),
      sF = pF(1545);

    function ZF(FF) {
      let {
        show: jF,
        onClose: pF
      } = FF;
      const {
        requestedGameNameWithVariation: HF,
        lobbyName: oF,
        shownLobbyName: vF
      } = (0, lF.h)("connectedGame"), WF = (0, gF.e)(HF, oF, !1);
      return iF.featureFlags.canUseInviteLinks && (0, KF.jsx)(qF.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: jF,
        close: pF,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, KF.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, KF.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, KF.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, KF.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === WF ? (0, KF.jsx)(sF.b, {}) : WF, (0, KF.jsx)("br", {}), "Lobby Name: ", vF, (0, KF.jsx)("br", {}), (0, KF.jsx)("br", {}), (0, KF.jsx)("br", {}), (0, KF.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, KF.jsx)(yF, {})]
        })
      })
    }

    function yF() {
      var FF;
      const jF = null !== (FF = JF(iF.featureFlags.canUseInviteLinks)) && void 0 !== FF ? FF : "Loading Link...";
      return iF.featureFlags.canUseInviteLinks && (0, KF.jsx)(zF, {
        text: jF
      })
    }

    function JF(FF) {
      const [jF, pF] = (0, HF.useState)(null);
      return (0, HF.useEffect)((() => {
        if (!FF) return;
        let jF = !0;
        return (0, CF.w)().then((FF => {
          jF && pF(FF)
        })).catch((FF => {
          console.error("Failed to get invite link:", FF)
        })), () => {
          jF = !1
        }
      }), [FF]), jF
    }
  },
  36015: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(2259),
      tF = pF(1429);

    function KF(FF) {
      const jF = Math.floor(FF / 3600),
        pF = Math.floor(FF % 3600 / 60),
        HF = Math.floor(FF % 60),
        oF = `${pF.toString().padStart(2,"0")}:${HF.toString().padStart(2,"0")}`;
      return jF > 0 ? `${jF}:${oF}` : oF
    }
    const zF = (0, HF.memo)((function(FF) {
      let {
        className: jF
      } = FF;
      const {
        recording: pF,
        clipping: HF,
        seconds: oF
      } = (0, WF.h)("replayRecorder");
      return pF || HF ? (0, tF.jsxs)("div", {
        className: vF()("RecordingIndicator", {
          RecordingIndicatorClipping: !pF
        }, jF),
        "data-camera-keeper": "",
        children: [(0, tF.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, tF.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: pF ? "REC" : "CLIP"
        }), pF && (0, tF.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: KF(oF)
        })]
      }) : null
    }))
  },
  36171: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1429);
    const WF = 21,
      tF = 2 * Math.PI * WF;

    function KF(FF) {
      let {
        tier: jF,
        state: pF,
        progress: HF,
        size: KF = "large"
      } = FF;
      const zF = oF()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === KF,
        SeasonPassTierNodeLarge: "large" === KF,
        SeasonPassTierNodeReached: "reached" === pF,
        SeasonPassTierNodeEarning: "earning" === pF
      });
      if ("earning" !== pF || "large" === KF) return (0, vF.jsx)("span", {
        className: zF,
        children: (0, vF.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: jF
        })
      });
      const CF = Math.max(0, Math.min(1, HF));
      return (0, vF.jsxs)("span", {
        className: zF,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * CF),
        children: [(0, vF.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, vF.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, vF.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: WF
          }), (0, vF.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: WF,
            strokeDasharray: `${CF*tF} ${tF}`,
            transform: "rotate(-90 28 28)"
          }), (0, vF.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, vF.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: jF
        })]
      })
    }
  },
  7928: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF
    });
    var HF = pF(51),
      oF = pF(29);

    function vF(FF, jF) {
      var pF;
      const [vF, WF] = (0, HF.useState)(null !== (pF = oF.j.getItem(FF)) && void 0 !== pF ? pF : jF);
      return [vF, jF => {
        oF.j.setItem(FF, jF), WF(jF)
      }]
    }
  },
  36075: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      e: () => qF
    });
    var HF = pF(10313),
      oF = pF(23),
      vF = pF(1659),
      WF = pF(36049),
      tF = pF(36071);
    const KF = "bedwarsShopKey";
    let zF = null;

    function CF(FF, jF) {
      const pF = (0, tF.s)(FF, (FF => (0, WF.e)(jF, FF, (0, HF.e)(FF, null))));
      JSON.stringify(pF) !== JSON.stringify(zF) && (zF = pF, oF.l.Hq(KF, pF, !0))
    }

    function qF() {
      return (0, vF.j)(KF, zF)
    }
  },
  36071: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      d: () => WF,
      f: () => KF,
      j: () => gF,
      n: () => tF,
      q: () => iF,
      s: () => sF,
      v: () => qF,
      w: () => CF
    });
    const HF = ["damage", "protection", "generator"];
    var oF = pF(36049);
    const vF = {
        columns: 6,
        boardRows: 1,
        maxRows: 3
      },
      WF = {
        columns: 4,
        boardRows: 2,
        maxRows: 4
      };

    function tF(FF) {
      const jF = Object.keys(FF);
      return jF.length > 0 && jF.every((jF => !!FF[jF].bedwars))
    }

    function KF(FF) {
      const jF = [];
      for (const pF of (0, oF.i)(FF)) {
        const HF = FF[pF].bedwars;
        HF && jF.push({
          categoryKey: pF,
          tab: HF.tab
        })
      }
      return jF
    }

    function zF(FF, jF) {
      var pF, HF;
      return null !== (pF = null === (HF = KF(FF).find((FF => FF.tab === jF))) || void 0 === HF ? void 0 : HF.categoryKey) && void 0 !== pF ? pF : null
    }

    function CF(FF, jF) {
      const pF = FF.bedwars;
      return null !== pF && void 0 !== pF && pF.lost ? "lost" : !1 === FF.canBuy || null !== pF && void 0 !== pF && pF.tiers && pF.tiers.owned >= pF.tiers.total ? "done" : jF ? "buy" : "short"
    }

    function qF(FF) {
      return (0, oF.i)(FF).filter((jF => {
        var pF;
        return !(null !== (pF = FF[jF].bedwars) && void 0 !== pF && pF.board)
      }))
    }

    function gF(FF) {
      const jF = [];
      for (const oF of HF)
        for (const HF in FF) {
          var pF;
          const vF = FF[HF].bedwars;
          (null === vF || void 0 === vF || null === (pF = vF.board) || void 0 === pF ? void 0 : pF.stat) === oF && vF.tiers && jF.push({
            stat: oF,
            itemKey: HF,
            prices: vF.board.prices,
            owned: vF.tiers.owned
          })
        }
      return jF
    }

    function iF(FF, jF) {
      let {
        columns: pF,
        boardRows: HF
      } = jF, oF = 1;
      for (const {
          categoryKey: vF
        }
        of KF(FF)) {
        const jF = FF[vF].items,
          WF = Math.ceil(qF(jF).length / pF);
        oF = Math.max(oF, gF(jF).length > 0 ? WF + HF : WF)
      }
      return oF
    }

    function lF(FF, jF) {
      const pF = zF(FF, "quickBuy");
      return null !== pF && Object.values(FF[pF].items).some(jF)
    }

    function sF(FF, jF) {
      if (!tF(FF)) return null;
      const pF = function(FF) {
        return null !== zF(FF, "quickBuy") ? "quickBuy" : null !== zF(FF, "upgrades") ? "upgrades" : null
      }(FF);
      return {
        opens: pF && zF(FF, pF),
        goldDot: lF(FF, jF)
      }
    }
  },
  35948: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      f: () => HF
    });
    const HF = "image/jpeg",
      oF = "jpg"
  },
  35952: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      f: () => zF,
      h: () => CF
    });
    var HF = pF(1937),
      oF = pF(4744),
      vF = pF(84),
      WF = pF(2021),
      tF = pF(35948);

    function KF() {
      return !(0, vF.isMobileApp)() || HF.c.supports("photos")
    }
    async function zF(FF) {
      var jF, pF;
      if ((0, vF.isMobileApp)()) {
        const {
          saved: jF
        } = await HF.c.request("photos.save", {
          data: await (0, oF.e)(FF),
          mimeType: tF.f
        });
        return jF ? "saved" : "denied"
      }
      return (0, vF.isIOS)() && null !== (jF = (pF = navigator).canShare) && void 0 !== jF && jF.call(pF, {
        files: [FF]
      }) ? CF(FF) : ((0, WF.d)(FF, FF.name), "saved")
    }
    async function CF(FF) {
      try {
        return await navigator.share({
          files: [FF]
        }), "shared"
      } catch (jF) {
        if (jF instanceof DOMException && "AbortError" === jF.name) return "xF";
        if (jF instanceof DOMException && "NotAllowedError" === jF.name) return "needsTap";
        throw jF
      }
    }
  },
  35936: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => lF,
      e: () => sF,
      i: () => ZF,
      m: () => yF
    });
    var HF = pF(20),
      oF = pF(35911),
      vF = pF(1866),
      WF = pF(35945);
    const tF = 64,
      KF = 8;
    async function zF(FF) {
      try {
        const jF = await createImageBitmap(FF, {
          resizeWidth: tF,
          resizeHeight: tF,
          resizeQuality: "high"
        });
        try {
          const FF = document.createElement("canvas");
          FF.width = tF, FF.height = tF;
          const pF = FF.getContext("2d", {
            willReadFrequently: !0
          });
          return pF.drawImage(jF, 0, 0, tF, tF),
            function(FF) {
              for (let jF = 0; jF < FF.length; jF += 4)
                if (FF[jF] > KF || FF[jF + 1] > KF || FF[jF + 2] > KF) return !1;
              return !0
            }(pF.getImageData(0, 0, tF, tF).data)
        } finally {
          jF.close()
        }
      } catch (jF) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", jF), !1
      }
    }
    var CF = pF(35948);
    const qF = 8294400,
      gF = .92,
      iF = 3;
    class lF extends Error {
      constructor(FF) {
        super(`The photo came out blank ${FF} times`), this.name = "BlankPhotoError"
      }
    }

    function sF() {
      (0, vF.c)(), HF.e.set({
        screenshotMode: !0
      })
    }

    function ZF() {
      HF.e.set({
        screenshotMode: !1
      })
    }
    async function yF() {
      const FF = performance.now(),
        jF = await async function(FF, jF) {
          let pF = 0;
          for (; pF < iF;) {
            let oF;
            try {
              oF = await FF()
            } catch (HF) {
              if (0 === pF) throw HF;
              return {
                outcome: "failed",
                error: HF,
                blanks: pF
              }
            }
            if (!await jF(oF)) return {
              outcome: "saved",
              blob: oF,
              blanks: pF
            };
            pF++
          }
          return {
            outcome: "refused",
            blanks: pF
          }
        }((async () => {
          const {
            width: FF,
            height: jF,
            scale: pF
          } = function(FF, jF, pF) {
            const HF = Math.max(1, FF),
              oF = Math.max(1, jF),
              vF = Math.min(Math.max(1, pF), Math.sqrt(qF / (HF * oF)));
            return {
              width: Math.round(HF * vF),
              height: Math.round(oF * vF),
              scale: vF
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await oF.devTools.capturePhoto(FF, jF, {
            scale: pF,
            type: CF.f,
            quality: gF
          })).blob
        }), zF);
      if (jF.blanks > 0) {
        const HF = (0, WF.c)();
        pF.e(321).then((() => pF(43675))).then((pF => {
          let {
            reportBlankPhoto: oF
          } = pF;
          oF(jF.blanks, jF.outcome, FF, HF)
        })).catch((FF => {
          console.warn("Screenshot mode: couldn't report a blank photo", FF)
        }))
      }
      switch (jF.outcome) {
        case "saved":
          return new File([jF.blob], function(FF) {
            const jF = FF => String(FF).padStart(2, "0"),
              pF = `${FF.getFullYear()}${jF(FF.getMonth()+1)}${jF(FF.getDate())}`,
              HF = `${jF(FF.getHours())}${jF(FF.getMinutes())}${jF(FF.getSeconds())}`;
            return `bloxd-${pF}-${HF}.${CF.b}`
          }(new Date), {
            type: CF.f
          });
        case "refused":
          throw new lF(jF.blanks);
        case "failed":
          throw jF.error
      }
    }
  },
  36049: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      e: () => vF,
      f: () => oF,
      g: () => KF,
      i: () => WF
    });
    var HF = pF(654);

    function oF(FF, jF) {
      return !(0, HF.P)(jF) && !(0, HF.P)(FF) && jF in FF
    }

    function vF(FF, jF, pF) {
      var oF, vF;
      return (isNaN(pF) || (0, HF.P)(jF.currency) || !(0, HF.P)(FF) && jF.currency in FF && pF <= FF[jF.currency].amount) && (null === (oF = jF.canBuy) || void 0 === oF || oF) && !(null !== (vF = jF.hidden) && void 0 !== vF && vF)
    }

    function WF(FF) {
      return FF ? Object.keys(FF).sort(((jF, pF) => {
        var HF, oF, vF, WF;
        const tF = (null !== (HF = null === (oF = FF[pF]) || void 0 === oF ? void 0 : oF.sortPriority) && void 0 !== HF ? HF : 0) - (null !== (vF = null === (WF = FF[jF]) || void 0 === WF ? void 0 : WF.sortPriority) && void 0 !== vF ? vF : 0);
        return 0 !== tF ? tF : jF.localeCompare(pF)
      })) : []
    }
    const tF = 3e3,
      KF = "openShopOnCategory"
  },
  35919: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    const HF = new Set(["chunkBorders"])
  },
  35911: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      ALL_DEV_TOOLS: () => WF,
      coreDevTools: () => zF,
      devTools: () => KF
    });
    var HF = pF(691),
      oF = pF(1446),
      vF = pF(35919);
    const WF = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function tF() {
      const {
        noaDevTools: FF
      } = await pF.e(283).then((() => pF(43673)));
      return FF
    }
    const KF = new class {
        constructor() {
          this.loadHost = tF, this.tools = WF
        }
        setHost(FF) {
          this.tools = null === FF ? WF : FF.tools, this.loadHost = null === FF ? tF : async () => FF
        }
        supports(FF) {
          return this.tools.has(FF)
        }
        async downloadScene(FF, jF) {
          const pF = await this.loadHost();
          await pF.downloadScene(FF, jF)
        }
        async setAmbientLightIntensity(FF) {
          const jF = await this.loadHost();
          await jF.setAmbientLightIntensity(FF)
        }
        async capturePhoto(FF, jF, pF) {
          return (await this.loadHost()).capturePhoto(FF, jF, pF)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      zF = {
        tools: vF.b,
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
    HF.G && KF.setHost(zF), (0, oF.L)((() => {
      KF.setHost(zF)
    }))
  },
  36108: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      f: () => oF,
      i: () => qF
    });
    var HF = pF(1777);

    function oF(FF) {
      var jF;
      return {
        ...tF.store,
        yaw: tF.store.yaw + (null !== (jF = HF.c[FF].previewYaw) && void 0 !== jF ? jF : 0)
      }
    }
    const vF = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      WF = {
        ...vF,
        radius: 33,
        target: [0, 3.9, 0]
      },
      tF = {
        player: vF,
        store: WF,
        showcase: {
          ...WF,
          target: [0, 1.9, 0]
        }
      };

    function KF(FF, jF) {
      FF instanceof Promise ? FF.then(jF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : jF(FF)
    }
    class zF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var jF;
        this.view = FF, null === (jF = this.opened) || void 0 === jF || jF.show(FF)
      }
      resize(FF, jF) {
        var pF;
        this.size = {
          width: FF,
          height: jF
        }, null === (pF = this.opened) || void 0 === pF || pF.resize(FF, jF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class CF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), KF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, jF;
        return null !== (FF = null === (jF = this.opened) || void 0 === jF ? void 0 : jF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, jF) {
        var pF;
        null === (pF = this.opened) || void 0 === pF || pF.setCosmetic(FF, jF)
      }
      setNametag(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.setNametag(FF)
      }
      playEmote(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.playEmote(FF)
      }
      setOrbit(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      async untilDrawn(FF) {
        var jF;
        await this.ready, await (null === (jF = this.opened) || void 0 === jF ? void 0 : jF.untilDrawn(FF))
      }
      resize() {
        for (var FF, jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        this.size = pF, null === (FF = this.opened) || void 0 === FF || FF.resize(...pF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const qF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(FF) {
        return new zF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new zF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new zF(this.current().openMobLineup(FF))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(FF, jF) {
        return new CF(this.current().openCharacter(FF, jF))
      }
    }
  },
  36104: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF.c,
      e: () => HF.f,
      f: () => HF.i
    });
    var HF = pF(36108);
    class oF {
      constructor(FF) {
        this.load = FF, this.loaded = null, this.loading = null
      }
      run(FF) {
        return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
          throw this.loading = null, FF
        })), this.loading.then(FF))
      }
    }
    class vF {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new oF((() => Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(302), pF.e(119), pF.e(303), pF.e(93), pF.e(90), pF.e(300), pF.e(91), pF.e(92), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(322), pF.e(274), pF.e(290), pF.e(305), pF.e(308), pF.e(95), pF.e(267), pF.e(118), pF.e(280), pF.e(219), pF.e(271), pF.e(136), pF.e(94), pF.e(186)]).then((() => pF(43693))))), this.characterScene = new oF((() => Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(302), pF.e(119), pF.e(303), pF.e(93), pF.e(90), pF.e(300), pF.e(91), pF.e(92), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(322), pF.e(177), pF.e(274), pF.e(290), pF.e(305), pF.e(308), pF.e(95), pF.e(236), pF.e(267), pF.e(118), pF.e(280), pF.e(219), pF.e(271), pF.e(136), pF.e(94), pF.e(291), pF.e(185)]).then((() => pF(43790)))))
      }
      openMob(FF) {
        return this.mobScene.run((jF => jF.openMobPreview(FF)))
      }
      openPet(FF) {
        return this.mobScene.run((jF => jF.openPetPreview(FF)))
      }
      openMobLineup(FF) {
        return this.mobScene.run((jF => jF.openMobLineupPreview(FF)))
      }
      openCharacter(FF, jF) {
        return this.characterScene.run((pF => pF.openCharacterPreview(FF, jF)))
      }
    }
    HF.i.setDefaultHost((() => new vF))
  },
  35945: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => oF
    });
    let HF = null;

    function oF() {
      HF = performance.now()
    }

    function vF() {
      return HF
    }
  },
  36155: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => gF,
      d: () => CF,
      h: () => qF,
      j: () => zF,
      m: () => KF
    });
    var HF = pF(1371),
      oF = pF(3761),
      vF = pF(1777);
    const WF = HF.r.filter((FF => !vF.f.includes(FF)));

    function tF(FF, jF) {
      return WF.includes(FF) && "string" === typeof jF && (0, oF.f)(FF, jF)
    }

    function KF(FF) {
      const jF = {};
      for (const pF of WF) {
        const HF = FF[pF];
        void 0 !== HF && tF(pF, HF) && (jF[pF] = HF)
      }
      return jF
    }

    function zF(FF) {
      return 0 === Object.keys(FF).length
    }

    function CF(FF, jF) {
      return Object.entries(FF).every((FF => {
        let [pF, HF] = FF;
        return jF[pF] === HF
      }))
    }

    function qF(FF, jF) {
      return CF(FF, jF) && CF(jF, FF)
    }

    function gF(FF, jF, pF) {
      return FF.some(((FF, HF) => HF !== pF && !zF(FF) && qF(FF, jF)))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);