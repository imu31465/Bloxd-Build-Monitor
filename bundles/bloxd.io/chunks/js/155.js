export const id = 155;
export const ids = [155, 238, 239];
export const modules = {
  36441: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF
    });
    var KF = IF(450),
      sF = IF(36450);

    function AF(FF, cF, IF) {
      const AF = Object.entries(cF).sort(((FF, cF) => cF[1] - FF[1])),
        uF = (0, KF.Hb)(FF);
      uF.push(FF ? "\n\n" : "\n");
      for (const [sF, YF] of AF) {
        var iF, bF, oF;
        const FF = null !== (iF = null === IF || void 0 === IF || null === (bF = IF[sF]) || void 0 === bF ? void 0 : bF.icon) && void 0 !== iF ? iF : `${sF} Enchantment`;
        uF.push({
          icon: FF,
          style: {
            fontSize: "1.5rem"
          }
        }), uF.push({
          str: `${sF} ${null!==(oF=(0,KF.R)(YF))&&void 0!==oF?oF:YF}\n`
        })
      }
      uF.push({
        str: "\n"
      });
      for (const [KF, YF] of AF) {
        var rF, GF, kF, QF;
        const FF = null !== (rF = null === IF || void 0 === IF || null === (GF = IF[KF]) || void 0 === GF ? void 0 : GF.icon) && void 0 !== rF ? rF : `${KF} Enchantment`,
          cF = null !== (kF = null === IF || void 0 === IF || null === (QF = IF[KF]) || void 0 === QF ? void 0 : QF.description) && void 0 !== kF ? kF : (0, sF.m)(KF);
        uF.push({
          icon: FF,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), uF.push({
          str: cF,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), uF.push({
          str: "\n"
        })
      }
      return uF
    }
  },
  36453: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF,
      g: () => SF,
      j: () => BF,
      m: () => bF,
      o: () => JF,
      r: () => rF,
      v: () => kF,
      w: () => zF,
      z: () => GF
    });
    var KF = IF(440),
      sF = IF(741),
      AF = IF(450),
      uF = IF(3324),
      iF = IF(36441);

    function bF(FF, cF) {
      var IF;
      let {
        player: KF,
        chestOrCreative: sF
      } = FF;
      var AF;
      return cF < KF.length ? null !== (AF = KF[cF]) && void 0 !== AF ? AF : null : null !== (IF = sF[cF - KF.length]) && void 0 !== IF ? IF : null
    }

    function oF(FF) {
      var cF;
      return null !== (cF = FF.amount) && void 0 !== cF ? cF : 0
    }

    function rF(FF) {
      return 0 === FF.button || void 0 === FF.button
    }

    function GF(FF) {
      return !!FF.shiftKey
    }

    function kF(FF) {
      return "touches" in FF || "touch" === FF.pointerType || "pen" === FF.pointerType
    }
    const QF = new Set,
      YF = 50;

    function zF(FF, cF) {
      var IF;
      const KF = null === (IF = FF[cF]) || void 0 === IF ? void 0 : IF.displayName;
      return (0, sF.y)(KF) ? "string" !== typeof cF ? "" : (!QF.has(cF) && QF.size < YF && (QF.add(cF), console.warn(`No item called "${cF}", so its hover shows the name as given`)), cF) : KF
    }

    function BF(FF, cF, IF) {
      var bF, oF, rF, GF, kF, QF, YF, BF, JF, SF, VF, tF, RF, pF;
      const fF = FF.attributes,
        MF = null !== (bF = null === (oF = cF[FF.name]) || void 0 === oF ? void 0 : oF.rootName) && void 0 !== bF ? bF : FF.name,
        eF = null !== (rF = null !== (GF = fF.customDisplayName) && void 0 !== GF ? GF : null === (kF = cF[FF.name]) || void 0 === kF ? void 0 : kF.displayName) && void 0 !== rF ? rF : zF(cF, MF);
      let DF = eF;
      const LF = null === (QF = fF.customAttributes) || void 0 === QF ? void 0 : QF.enchantmentTier;
      LF && (DF = (0, AF.Hb)(eF, {
        colour: AF.yb[LF]
      }));
      const CF = null !== (YF = null !== (BF = null !== (JF = function(FF, cF) {
        var IF;
        if (void 0 === FF || null !== (IF = cF.customAttributes) && void 0 !== IF && IF.author) return FF;
        const sF = (0, KF.oc)(FF);
        return sF.every((FF => "string" === typeof FF)) ? FF : sF.map((FF => "string" === typeof FF ? FF : {
          icon: FF.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(fF.customDescription, fF)) && void 0 !== JF ? JF : null === (SF = cF[FF.name]) || void 0 === SF ? void 0 : SF.description) && void 0 !== BF ? BF : null === (VF = cF[MF]) || void 0 === VF ? void 0 : VF.description) && void 0 !== YF ? YF : "";
      let xF = CF;
      if (null !== (tF = fF.customAttributes) && void 0 !== tF && tF.enchantments) xF = (0, iF.c)(CF, fF.customAttributes.enchantments, fF.customAttributes.enchantmentData);
      else if (IF[MF]) xF = (0, AF.Hb)(CF), xF.push({
        str: "\n"
      }), xF.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (RF = fF.customAttributes) && void 0 !== RF && RF.mobSettings) {
        var aF, qF;
        const FF = fF.customAttributes.mobSettings;
        var PF, TF;
        if (xF = [], (0, sF.y)(fF.customAttributes.health) || (xF.push({
            str: "\n"
          }), xF.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), xF.push({
            str: " "
          }), xF.push({
            str: fF.customAttributes.health.toString()
          }), (0, sF.y)(FF.maxHealth) || (xF.push({
            str: "/"
          }), xF.push({
            str: FF.maxHealth.toString()
          }))), !(0, sF.y)(FF.attackDamage) && FF.attackDamage > 0 && (xF.push({
            str: "\n"
          }), xF.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), xF.push({
            str: " "
          }), xF.push({
            str: FF.attackDamage.toString()
          })), !(0, sF.y)(FF.secondaryAttackDamage) && FF.secondaryAttackDamage > 0 && (xF.push({
            str: "\n"
          }), xF.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), xF.push({
            str: " "
          }), xF.push({
            str: FF.secondaryAttackDamage.toString()
          })), (0, sF.y)(FF.baseRunningSpeed) || (xF.push({
            str: "\n"
          }), xF.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), xF.push({
            str: " "
          }), xF.push({
            str: FF.baseRunningSpeed.toFixed(2)
          })), "Saddled" === FF.metaInfo) xF.push({
          str: "\n"
        }), xF.push({
          str: {
            translationKey: "general:has"
          }
        }), xF.push({
          str: " "
        }), xF.push({
          icon: null !== (PF = null === (TF = FF.tameInfo) || void 0 === TF ? void 0 : TF.saddleItemName) && void 0 !== PF ? PF : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (xF.push({
            str: "\n"
          }), xF.push({
            str: "\n"
          }), FF.petInfo && null !== (aF = FF.tameInfo) && void 0 !== aF && aF.supportsFriendship) {
          const cF = uF.e.getIconsFromFriendshipPoints(FF.petInfo.friendshipPoints);
          for (const FF of cF) xF.push({
            icon: FF,
            style: {
              fontSize: "1.5em"
            }
          });
          xF.push({
            str: "\n"
          });
          const IF = uF.e.getMobHungerLevel(FF.petInfo.lastFedAt);
          for (const FF of uF.e.hungerLevelIcons[IF]) xF.push({
            icon: FF,
            style: {
              fontSize: "1.5em"
            }
          });
          xF.push({
            str: " "
          }), xF.push({
            str: uF.e.hungerLevelTranslations[IF],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (FF.tameInfo && null !== (qF = FF.tameInfo) && void 0 !== qF && qF.supportsFriendship) {
          var dF, XF;
          let cF = null !== (dF = FF.tameInfo.likedFoods) && void 0 !== dF ? dF : [];
          xF.push({
            str: "\n"
          }), xF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uF.e.feedTextColours[uF.e.MobFoodType.Superliked]
            }
          }), xF.push({
            str: " "
          }), null !== (XF = FF.petInfo) && void 0 !== XF && XF.superlikedFoodKnown ? (xF.push({
            icon: FF.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), cF = cF.filter((cF => cF !== FF.petInfo.superlikedFood))) : xF.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), xF.push({
            str: "\n"
          }), xF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uF.e.feedTextColours[uF.e.MobFoodType.Liked]
            }
          }), xF.push({
            str: " "
          });
          for (const FF of cF) xF.push({
            icon: FF,
            style: {
              fontSize: "1.5em"
            }
          });
          xF.push({
            str: "\n"
          }), xF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uF.e.feedTextColours[uF.e.MobFoodType.Neutral]
            }
          }), xF.push({
            str: " "
          });
          for (const IF of null !== (yF = FF.tameInfo.neutralFoods) && void 0 !== yF ? yF : []) {
            var yF;
            xF.push({
              icon: IF,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          xF.push({
            str: "\n"
          }), xF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uF.e.feedTextColours[uF.e.MobFoodType.Disliked]
            }
          }), xF.push({
            str: " "
          });
          for (const IF of null !== (lF = FF.tameInfo.dislikedFoods) && void 0 !== lF ? lF : []) {
            var lF;
            xF.push({
              icon: IF,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        xF.length > 0 ? (xF.shift(), xF.unshift(...(0, AF.Hb)(CF))) : xF = (0, AF.Hb)(CF)
      }
      return {
        name: DF,
        desc: xF,
        fontStyle: null !== (pF = fF.customAttributes) && void 0 !== pF && pF.author ? "italic" : "normal"
      }
    }

    function JF(FF, cF, IF, KF) {
      const sF = bF(FF, IF),
        AF = bF(FF, KF);
      if (!sF) return !1;
      const uF = cF[sF.name].armourReduction,
        iF = cF[AF.name].armourReduction;
      if (iF === uF) {
        var oF, rF, GF, kF;
        const FF = null !== (oF = null === (rF = sF.attributes.customAttributes) || void 0 === rF ? void 0 : rF.enchantmentTier) && void 0 !== oF ? oF : "Tier 0",
          cF = null !== (GF = null === (kF = AF.attributes.customAttributes) || void 0 === kF ? void 0 : kF.enchantmentTier) && void 0 !== GF ? GF : "Tier 0";
        return parseInt(FF.replace("Tier ", "")) >= parseInt(cF.replace("Tier ", ""))
      }
      return uF > iF
    }

    function SF(FF) {
      let cF;
      if ("number" === typeof FF) {
        const IF = document.querySelector(`[data-inven-idx="${FF}"]`);
        if (!IF) return null;
        cF = IF.getBoundingClientRect()
      } else cF = FF.getBoundingClientRect();
      return {
        x: cF.left + cF.width / 2,
        y: cF.top + cF.height / 2
      }
    }
  },
  36318: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => BF,
      f: () => JF,
      j: () => SF
    });
    var KF = IF(83),
      sF = IF(5626),
      AF = IF(1393),
      uF = IF(4160),
      iF = IF(1714),
      bF = IF(1490);

    function oF(FF) {
      let {
        text: cF
      } = FF;
      const {
        t: IF
      } = (0, AF.F)(), [KF, oF] = (0, uF.j)();
      return (0, bF.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, bF.jsx)("div", {
          className: "CopyTextRowText",
          children: cF
        }), (0, bF.jsx)(iF.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, sF.b)(cF).catch((FF => {
              console.error("Failed to copy text:", FF)
            })), oF()
          },
          disabled: KF,
          children: IF(KF ? "general:copied" : "general:copy")
        })]
      })
    }
    var rF = IF(1576),
      GF = IF(5858),
      kF = IF(3662),
      QF = IF(120),
      YF = IF(2361),
      zF = IF(1722);

    function BF(FF) {
      let {
        show: cF,
        onClose: IF
      } = FF;
      const {
        requestedGameNameWithVariation: KF,
        lobbyName: sF,
        shownLobbyName: AF
      } = (0, YF.h)("connectedGame"), uF = (0, kF.c)(KF, sF, !1);
      return QF.featureFlags.canUseInviteLinks && (0, bF.jsx)(GF.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: cF,
        close: IF,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, bF.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, bF.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, bF.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, bF.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === uF ? (0, bF.jsx)(zF.b, {}) : uF, (0, bF.jsx)("br", {}), "Lobby Name: ", AF, (0, bF.jsx)("br", {}), (0, bF.jsx)("br", {}), (0, bF.jsx)("br", {}), (0, bF.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, bF.jsx)(JF, {})]
        })
      })
    }

    function JF() {
      var FF;
      const cF = null !== (FF = SF(QF.featureFlags.canUseInviteLinks)) && void 0 !== FF ? FF : "Loading Link...";
      return QF.featureFlags.canUseInviteLinks && (0, bF.jsx)(oF, {
        text: cF
      })
    }

    function SF(FF) {
      const [cF, IF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        if (!FF) return;
        let cF = !0;
        return (0, rF.A)().then((FF => {
          cF && IF(FF)
        })).catch((FF => {
          console.error("Failed to get invite link:", FF)
        })), () => {
          cF = !1
        }
      }), [FF]), cF
    }
  },
  36422: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(2361),
      iF = IF(1490);

    function bF(FF) {
      const cF = Math.floor(FF / 3600),
        IF = Math.floor(FF % 3600 / 60),
        KF = Math.floor(FF % 60),
        sF = `${IF.toString().padStart(2,"0")}:${KF.toString().padStart(2,"0")}`;
      return cF > 0 ? `${cF}:${sF}` : sF
    }
    const oF = (0, KF.memo)((function(FF) {
      let {
        className: cF
      } = FF;
      const {
        recording: IF,
        clipping: KF,
        seconds: sF
      } = (0, uF.h)("replayRecorder");
      return IF || KF ? (0, iF.jsxs)("div", {
        className: AF()("RecordingIndicator", {
          RecordingIndicatorClipping: !IF
        }, cF),
        "data-camera-keeper": "",
        children: [(0, iF.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, iF.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: IF ? "REC" : "CLIP"
        }), IF && (0, iF.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: bF(sF)
        })]
      }) : null
    }))
  },
  36597: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1490);
    const uF = 21,
      iF = 2 * Math.PI * uF;

    function bF(FF) {
      let {
        tier: cF,
        state: IF,
        progress: KF,
        size: bF = "large"
      } = FF;
      const oF = sF()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === bF,
        SeasonPassTierNodeLarge: "large" === bF,
        SeasonPassTierNodeReached: "reached" === IF,
        SeasonPassTierNodeEarning: "earning" === IF
      });
      if ("earning" !== IF || "large" === bF) return (0, AF.jsx)("span", {
        className: oF,
        children: (0, AF.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: cF
        })
      });
      const rF = Math.max(0, Math.min(1, KF));
      return (0, AF.jsxs)("span", {
        className: oF,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * rF),
        children: [(0, AF.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, AF.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, AF.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: uF
          }), (0, AF.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: uF,
            strokeDasharray: `${rF*iF} ${iF}`,
            transform: "rotate(-90 28 28)"
          }), (0, AF.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, AF.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: cF
        })]
      })
    }
  },
  8393: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF
    });
    var KF = IF(83),
      sF = IF(49);

    function AF(FF, cF) {
      var IF;
      const [AF, uF] = (0, KF.useState)(null !== (IF = sF.g.getItem(FF)) && void 0 !== IF ? IF : cF);
      return [AF, cF => {
        sF.g.setItem(FF, cF), uF(cF)
      }]
    }
  },
  36494: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      f: () => GF
    });
    var KF = IF(10763),
      sF = IF(34),
      AF = IF(1710),
      uF = IF(36466),
      iF = IF(36489);
    const bF = "bedwarsShopKey";
    let oF = null;

    function rF(FF, cF) {
      const IF = (0, iF.v)(FF, (FF => (0, uF.h)(cF, FF, (0, KF.c)(FF, null))));
      JSON.stringify(IF) !== JSON.stringify(oF) && (oF = IF, sF.k.YG(bF, IF, !0))
    }

    function GF() {
      return (0, AF.g)(bF, oF)
    }
  },
  36489: (FF, cF, IF) => {
    IF.d(cF, {
      D: () => GF,
      d: () => uF,
      g: () => AF,
      j: () => bF,
      n: () => QF,
      o: () => oF,
      p: () => iF,
      r: () => YF,
      v: () => BF,
      z: () => kF
    });
    var KF = IF(36492),
      sF = IF(36466);
    const AF = {
        columns: 6,
        boardRows: 1,
        maxRows: 3
      },
      uF = {
        columns: 4,
        boardRows: 2,
        maxRows: 4
      };

    function iF(FF) {
      return Object.keys(FF).some((cF => !!FF[cF].bedwars))
    }

    function bF(FF) {
      const cF = [],
        IF = [];
      for (const KF of (0, sF.p)(FF)) {
        const sF = FF[KF].bedwars;
        sF ? cF.push({
          categoryKey: KF,
          tab: sF.tab
        }) : IF.push({
          categoryKey: KF,
          tab: null
        })
      }
      return [...cF, ...IF]
    }

    function oF(FF) {
      return bF(FF).map((FF => {
        let {
          categoryKey: cF
        } = FF;
        return cF
      }))
    }

    function rF(FF, cF) {
      var IF, KF;
      return null !== (IF = null === (KF = bF(FF).find((FF => FF.tab === cF))) || void 0 === KF ? void 0 : KF.categoryKey) && void 0 !== IF ? IF : null
    }

    function GF(FF, cF) {
      const IF = FF.bedwars;
      return null !== IF && void 0 !== IF && IF.lost ? "lost" : !1 === FF.canBuy || null !== IF && void 0 !== IF && IF.tiers && IF.tiers.owned >= IF.tiers.total ? "done" : cF ? "buy" : "short"
    }

    function kF(FF) {
      return (0, sF.p)(FF).filter((cF => {
        var IF;
        return !(null !== (IF = FF[cF].bedwars) && void 0 !== IF && IF.board)
      }))
    }

    function QF(FF) {
      const cF = [];
      for (const sF of KF.h)
        for (const KF in FF) {
          var IF;
          (null === (IF = FF[KF].bedwars) || void 0 === IF ? void 0 : IF.board) === sF && cF.push({
            stat: sF,
            itemKey: KF
          })
        }
      return cF
    }

    function YF(FF, cF) {
      let {
        columns: IF,
        boardRows: KF
      } = cF, sF = 1;
      for (const {
          categoryKey: AF,
          tab: uF
        }
        of bF(FF)) {
        if (null === uF) continue;
        const cF = FF[AF].items,
          iF = Math.ceil(kF(cF).length / IF);
        sF = Math.max(sF, QF(cF).length > 0 ? iF + KF : iF)
      }
      return sF
    }

    function zF(FF, cF) {
      const IF = rF(FF, "quickBuy");
      return null !== IF && Object.values(FF[IF].items).some(cF)
    }

    function BF(FF, cF) {
      if (!iF(FF)) return null;
      const IF = function(FF) {
        return null !== rF(FF, "quickBuy") ? "quickBuy" : null !== rF(FF, "upgrades") ? "upgrades" : null
      }(FF);
      return {
        opens: IF && rF(FF, IF),
        goldDot: zF(FF, cF)
      }
    }
  },
  36341: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      e: () => KF
    });
    const KF = "image/jpeg",
      sF = "jpg"
  },
  36344: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF,
      g: () => oF,
      k: () => rF
    });
    var KF = IF(1967),
      sF = IF(5021),
      AF = IF(120),
      uF = IF(2044),
      iF = IF(36341);

    function bF() {
      return !(0, AF.isMobileApp)() || KF.appBridge.supports("photos")
    }
    async function oF(FF) {
      var cF, IF;
      if ((0, AF.isMobileApp)()) {
        const {
          saved: cF
        } = await KF.appBridge.request("photos.save", {
          data: await (0, sF.e)(FF),
          mimeType: iF.e
        });
        return cF ? "saved" : "denied"
      }
      return (0, AF.isIOS)() && null !== (cF = (IF = navigator).canShare) && void 0 !== cF && cF.call(IF, {
        files: [FF]
      }) ? rF(FF) : ((0, uF.d)(FF, FF.name), "saved")
    }
    async function rF(FF) {
      try {
        return await navigator.share({
          files: [FF]
        }), "shared"
      } catch (cF) {
        if (cF instanceof DOMException && "AbortError" === cF.name) return "NF";
        if (cF instanceof DOMException && "NotAllowedError" === cF.name) return "needsTap";
        throw cF
      }
    }
  },
  36325: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => YF,
      d: () => zF,
      g: () => BF,
      i: () => JF
    });
    var KF = IF(26),
      sF = IF(36289),
      AF = IF(1905),
      uF = IF(36334);
    const iF = 64,
      bF = 8;
    async function oF(FF) {
      try {
        const cF = await createImageBitmap(FF, {
          resizeWidth: iF,
          resizeHeight: iF,
          resizeQuality: "high"
        });
        try {
          const FF = document.createElement("canvas");
          FF.width = iF, FF.height = iF;
          const IF = FF.getContext("2d", {
            willReadFrequently: !0
          });
          return IF.drawImage(cF, 0, 0, iF, iF),
            function(FF) {
              for (let cF = 0; cF < FF.length; cF += 4)
                if (FF[cF] > bF || FF[cF + 1] > bF || FF[cF + 2] > bF) return !1;
              return !0
            }(IF.getImageData(0, 0, iF, iF).data)
        } finally {
          cF.close()
        }
      } catch (cF) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", cF), !1
      }
    }
    var rF = IF(36341);
    const GF = 8294400,
      kF = .92,
      QF = 3;
    class YF extends Error {
      constructor(FF) {
        super(`The photo came out blank ${FF} times`), this.name = "BlankPhotoError"
      }
    }

    function zF() {
      (0, AF.d)(), KF.c.set({
        screenshotMode: !0
      })
    }

    function BF() {
      KF.c.set({
        screenshotMode: !1
      })
    }
    async function JF() {
      const FF = performance.now(),
        cF = await async function(FF, cF) {
          let IF = 0;
          for (; IF < QF;) {
            let sF;
            try {
              sF = await FF()
            } catch (KF) {
              if (0 === IF) throw KF;
              return {
                outcome: "failed",
                error: KF,
                blanks: IF
              }
            }
            if (!await cF(sF)) return {
              outcome: "saved",
              blob: sF,
              blanks: IF
            };
            IF++
          }
          return {
            outcome: "refused",
            blanks: IF
          }
        }((async () => {
          const {
            width: FF,
            height: cF,
            scale: IF
          } = function(FF, cF, IF) {
            const KF = Math.max(1, FF),
              sF = Math.max(1, cF),
              AF = Math.min(Math.max(1, IF), Math.sqrt(GF / (KF * sF)));
            return {
              width: Math.round(KF * AF),
              height: Math.round(sF * AF),
              scale: AF
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await sF.devTools.capturePhoto(FF, cF, {
            scale: IF,
            type: rF.e,
            quality: kF
          })).blob
        }), oF);
      if (cF.blanks > 0) {
        const KF = (0, uF.d)();
        IF.e(339).then((() => IF(44432))).then((IF => {
          let {
            reportBlankPhoto: sF
          } = IF;
          sF(cF.blanks, cF.outcome, FF, KF)
        })).catch((FF => {
          console.warn("Screenshot mode: couldn't report a blank photo", FF)
        }))
      }
      switch (cF.outcome) {
        case "saved":
          return new File([cF.blob], function(FF) {
            const cF = FF => String(FF).padStart(2, "0"),
              IF = `${FF.getFullYear()}${cF(FF.getMonth()+1)}${cF(FF.getDate())}`,
              KF = `${cF(FF.getHours())}${cF(FF.getMinutes())}${cF(FF.getSeconds())}`;
            return `bloxd-${IF}-${KF}.${rF.d}`
          }(new Date), {
            type: rF.e
          });
        case "refused":
          throw new YF(cF.blanks);
        case "failed":
          throw cF.error
      }
    }
  },
  36466: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      h: () => AF,
      k: () => sF,
      m: () => bF,
      p: () => uF
    });
    var KF = IF(741);

    function sF(FF, cF) {
      return !(0, KF.y)(cF) && !(0, KF.y)(FF) && cF in FF
    }

    function AF(FF, cF, IF) {
      var sF, AF;
      return (isNaN(IF) || (0, KF.y)(cF.currency) || !(0, KF.y)(FF) && cF.currency in FF && IF <= FF[cF.currency].amount) && (null === (sF = cF.canBuy) || void 0 === sF || sF) && !(null !== (AF = cF.hidden) && void 0 !== AF && AF)
    }

    function uF(FF) {
      return FF ? Object.keys(FF).sort(((cF, IF) => {
        var KF, sF, AF, uF;
        const iF = (null !== (KF = null === (sF = FF[IF]) || void 0 === sF ? void 0 : sF.sortPriority) && void 0 !== KF ? KF : 0) - (null !== (AF = null === (uF = FF[cF]) || void 0 === uF ? void 0 : uF.sortPriority) && void 0 !== AF ? AF : 0);
        return 0 !== iF ? iF : cF.localeCompare(IF)
      })) : []
    }
    const iF = 3e3,
      bF = "openShopOnCategory"
  },
  36544: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    const KF = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      sF = {
        ...KF,
        radius: 33,
        target: [0, 3.9, 0]
      },
      AF = {
        player: KF,
        store: sF,
        showcase: {
          ...sF,
          target: [0, 1.9, 0]
        }
      }
  },
  36296: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    const KF = new Set(["chunkBorders"])
  },
  36289: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      ALL_DEV_TOOLS: () => uF,
      coreDevTools: () => oF,
      devTools: () => bF
    });
    var KF = IF(1032),
      sF = IF(1509),
      AF = IF(36296);
    const uF = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function iF() {
      const {
        noaDevTools: FF
      } = await IF.e(296).then((() => IF(44424)));
      return FF
    }
    const bF = new class {
        constructor() {
          this.loadHost = iF, this.tools = uF
        }
        setHost(FF) {
          this.tools = null === FF ? uF : FF.tools, this.loadHost = null === FF ? iF : async () => FF
        }
        supports(FF) {
          return this.tools.has(FF)
        }
        async downloadScene(FF, cF) {
          const IF = await this.loadHost();
          await IF.downloadScene(FF, cF)
        }
        async setAmbientLightIntensity(FF) {
          const cF = await this.loadHost();
          await cF.setAmbientLightIntensity(FF)
        }
        async capturePhoto(FF, cF, IF) {
          return (await this.loadHost()).capturePhoto(FF, cF, IF)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      oF = {
        tools: AF.d,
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
    KF.D && bF.setHost(oF), (0, sF.O)((() => {
      bF.setHost(oF)
    }))
  },
  36538: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF.d,
      g: () => AF,
      j: () => oF
    });
    var KF = IF(1826),
      sF = IF(36544);

    function AF(FF) {
      var cF;
      return {
        ...sF.d.store,
        yaw: sF.d.store.yaw + (null !== (cF = KF.c[FF].previewYaw) && void 0 !== cF ? cF : 0)
      }
    }

    function uF(FF, cF) {
      FF instanceof Promise ? FF.then(cF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : cF(FF)
    }
    class iF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var cF;
        this.view = FF, null === (cF = this.opened) || void 0 === cF || cF.show(FF)
      }
      resize(FF, cF) {
        var IF;
        this.size = {
          width: FF,
          height: cF
        }, null === (IF = this.opened) || void 0 === IF || IF.resize(FF, cF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class bF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), uF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, cF;
        return null !== (FF = null === (cF = this.opened) || void 0 === cF ? void 0 : cF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, cF) {
        var IF;
        null === (IF = this.opened) || void 0 === IF || IF.setCosmetic(FF, cF)
      }
      setNametag(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.setNametag(FF)
      }
      playEmote(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.playEmote(FF)
      }
      setOrbit(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      async untilDrawn(FF) {
        var cF;
        await this.ready, await (null === (cF = this.opened) || void 0 === cF ? void 0 : cF.untilDrawn(FF))
      }
      resize() {
        for (var FF, cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        this.size = IF, null === (FF = this.opened) || void 0 === FF || FF.resize(...IF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const oF = new class {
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
        return new iF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new iF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new iF(this.current().openMobLineup(FF))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(FF, cF) {
        return new bF(this.current().openCharacter(FF, cF))
      }
    }
  },
  36535: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF.e,
      f: () => KF.g,
      i: () => KF.j
    });
    var KF = IF(36538);
    class sF {
      constructor(FF) {
        this.load = FF, this.loaded = null, this.loading = null
      }
      run(FF) {
        return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
          throw this.loading = null, FF
        })), this.loading.then(FF))
      }
    }
    class AF {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new sF((() => Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(315), IF.e(123), IF.e(316), IF.e(96), IF.e(93), IF.e(97), IF.e(313), IF.e(94), IF.e(95), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(340), IF.e(287), IF.e(303), IF.e(318), IF.e(321), IF.e(99), IF.e(280), IF.e(122), IF.e(293), IF.e(224), IF.e(140), IF.e(98), IF.e(186)]).then((() => IF(44450))))), this.characterScene = new sF((() => Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(315), IF.e(123), IF.e(316), IF.e(96), IF.e(93), IF.e(97), IF.e(313), IF.e(94), IF.e(95), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(340), IF.e(176), IF.e(287), IF.e(303), IF.e(318), IF.e(321), IF.e(99), IF.e(242), IF.e(280), IF.e(122), IF.e(293), IF.e(224), IF.e(140), IF.e(269), IF.e(98), IF.e(304), IF.e(184)]).then((() => IF(44559)))))
      }
      openMob(FF) {
        return this.mobScene.run((cF => cF.openMobPreview(FF)))
      }
      openPet(FF) {
        return this.mobScene.run((cF => cF.openPetPreview(FF)))
      }
      openMobLineup(FF) {
        return this.mobScene.run((cF => cF.openMobLineupPreview(FF)))
      }
      openCharacter(FF, cF) {
        return this.characterScene.run((IF => IF.openCharacterPreview(FF, cF)))
      }
    }
    KF.j.setDefaultHost((() => new AF))
  },
  36334: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      f: () => sF
    });
    let KF = null;

    function sF() {
      KF = performance.now()
    }

    function AF() {
      return KF
    }
  },
  36585: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => kF,
      f: () => rF,
      i: () => GF,
      k: () => oF,
      n: () => bF
    });
    var KF = IF(771),
      sF = IF(3961),
      AF = IF(1826);
    const uF = KF.w.filter((FF => !AF.g.includes(FF)));

    function iF(FF, cF) {
      return uF.includes(FF) && "string" === typeof cF && (0, sF.g)(FF, cF)
    }

    function bF(FF) {
      const cF = {};
      for (const IF of uF) {
        const KF = FF[IF];
        void 0 !== KF && iF(IF, KF) && (cF[IF] = KF)
      }
      return cF
    }

    function oF(FF) {
      return 0 === Object.keys(FF).length
    }

    function rF(FF, cF) {
      return Object.entries(FF).every((FF => {
        let [IF, KF] = FF;
        return cF[IF] === KF
      }))
    }

    function GF(FF, cF) {
      return rF(FF, cF) && rF(cF, FF)
    }

    function kF(FF, cF, IF) {
      return FF.some(((FF, KF) => KF !== IF && !oF(FF) && GF(FF, cF)))
    }
  },
  36492: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      h: () => sF
    });
    const KF = "bedwarsQuickBuy",
      sF = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);