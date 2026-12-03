export const id = 155;
export const ids = [155, 238, 239];
export const modules = {
  36739: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(384),
      aU = FU(36743);

    function gU(UU, uU, FU) {
      const gU = Object.entries(uU).sort(((UU, uU) => uU[1] - UU[1])),
        pU = (0, tU.sb)(UU);
      pU.push(UU ? "\n\n" : "\n");
      for (const [aU, xU] of gU) {
        var nU, NU, dU;
        const UU = null !== (nU = null === FU || void 0 === FU || null === (NU = FU[aU]) || void 0 === NU ? void 0 : NU.icon) && void 0 !== nU ? nU : `${aU} Enchantment`;
        pU.push({
          icon: UU,
          style: {
            fontSize: "1.5rem"
          }
        }), pU.push({
          str: `${aU} ${null!==(dU=(0,tU.P)(xU))&&void 0!==dU?dU:xU}\n`
        })
      }
      pU.push({
        str: "\n"
      });
      for (const [tU, xU] of gU) {
        var AU, oU, WU, KU;
        const UU = null !== (AU = null === FU || void 0 === FU || null === (oU = FU[tU]) || void 0 === oU ? void 0 : oU.icon) && void 0 !== AU ? AU : `${tU} Enchantment`,
          uU = null !== (WU = null === FU || void 0 === FU || null === (KU = FU[tU]) || void 0 === KU ? void 0 : KU.description) && void 0 !== WU ? WU : (0, aU.j)(tU);
        pU.push({
          icon: UU,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), pU.push({
          str: uU,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), pU.push({
          str: "\n"
        })
      }
      return pU
    }
  },
  36745: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => oU,
      e: () => dU,
      h: () => qU,
      j: () => eU,
      k: () => NU,
      o: () => bU,
      s: () => AU,
      t: () => WU,
      x: () => LU
    });
    var tU = FU(371),
      aU = FU(721),
      gU = FU(384),
      pU = FU(3421),
      nU = FU(36739);

    function NU(UU, uU) {
      var FU;
      let {
        player: tU,
        chestOrCreative: aU
      } = UU;
      var gU;
      return uU < tU.length ? null !== (gU = tU[uU]) && void 0 !== gU ? gU : null : null !== (FU = aU[uU - tU.length]) && void 0 !== FU ? FU : null
    }

    function dU(UU) {
      var uU;
      return null !== (uU = UU.amount) && void 0 !== uU ? uU : 0
    }

    function AU(UU) {
      return 0 === UU.button || void 0 === UU.button
    }

    function oU(UU) {
      return !!UU.shiftKey
    }

    function WU(UU) {
      return "touches" in UU || "touch" === UU.pointerType || "pen" === UU.pointerType
    }
    const KU = new Set,
      xU = 50;

    function LU(UU, uU) {
      var FU;
      const tU = null === (FU = UU[uU]) || void 0 === FU ? void 0 : FU.displayName;
      return (0, aU.Q)(tU) ? "string" !== typeof uU ? "" : (!KU.has(uU) && KU.size < xU && (KU.add(uU), console.warn(`No item called "${uU}", so its hover shows the name as given`)), uU) : tU
    }

    function eU(UU, uU, FU) {
      var NU, dU, AU, oU, WU, KU, xU, eU, bU, qU, CU, vU, iU, sU;
      const GU = UU.attributes,
        PU = null !== (NU = null === (dU = uU[UU.name]) || void 0 === dU ? void 0 : dU.rootName) && void 0 !== NU ? NU : UU.name,
        hU = null !== (AU = null !== (oU = GU.customDisplayName) && void 0 !== oU ? oU : null === (WU = uU[UU.name]) || void 0 === WU ? void 0 : WU.displayName) && void 0 !== AU ? AU : LU(uU, PU);
      let EU = hU;
      const yU = null === (KU = GU.customAttributes) || void 0 === KU ? void 0 : KU.enchantmentTier;
      yU && (EU = (0, gU.sb)(hU, {
        colour: gU.nb[yU]
      }));
      const cU = null !== (xU = null !== (eU = null !== (bU = function(UU, uU) {
        var FU;
        if (void 0 === UU || null !== (FU = uU.customAttributes) && void 0 !== FU && FU.author) return UU;
        const aU = (0, tU.qc)(UU);
        return aU.every((UU => "string" === typeof UU)) ? UU : aU.map((UU => "string" === typeof UU ? UU : {
          icon: UU.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(GU.customDescription, GU)) && void 0 !== bU ? bU : null === (qU = uU[UU.name]) || void 0 === qU ? void 0 : qU.description) && void 0 !== eU ? eU : null === (CU = uU[PU]) || void 0 === CU ? void 0 : CU.description) && void 0 !== xU ? xU : "";
      let zU = cU;
      if (null !== (vU = GU.customAttributes) && void 0 !== vU && vU.enchantments) zU = (0, nU.e)(cU, GU.customAttributes.enchantments, GU.customAttributes.enchantmentData);
      else if (FU[PU]) zU = (0, gU.sb)(cU), zU.push({
        str: "\n"
      }), zU.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (iU = GU.customAttributes) && void 0 !== iU && iU.mobSettings) {
        var JU, SU;
        const UU = GU.customAttributes.mobSettings;
        var ZU, jU;
        if (zU = [], (0, aU.Q)(GU.customAttributes.health) || (zU.push({
            str: "\n"
          }), zU.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), zU.push({
            str: " "
          }), zU.push({
            str: GU.customAttributes.health.toString()
          }), (0, aU.Q)(UU.maxHealth) || (zU.push({
            str: "/"
          }), zU.push({
            str: UU.maxHealth.toString()
          }))), !(0, aU.Q)(UU.attackDamage) && UU.attackDamage > 0 && (zU.push({
            str: "\n"
          }), zU.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), zU.push({
            str: " "
          }), zU.push({
            str: UU.attackDamage.toString()
          })), !(0, aU.Q)(UU.secondaryAttackDamage) && UU.secondaryAttackDamage > 0 && (zU.push({
            str: "\n"
          }), zU.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), zU.push({
            str: " "
          }), zU.push({
            str: UU.secondaryAttackDamage.toString()
          })), (0, aU.Q)(UU.baseRunningSpeed) || (zU.push({
            str: "\n"
          }), zU.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), zU.push({
            str: " "
          }), zU.push({
            str: UU.baseRunningSpeed.toFixed(2)
          })), "Saddled" === UU.metaInfo) zU.push({
          str: "\n"
        }), zU.push({
          str: {
            translationKey: "general:has"
          }
        }), zU.push({
          str: " "
        }), zU.push({
          icon: null !== (ZU = null === (jU = UU.tameInfo) || void 0 === jU ? void 0 : jU.saddleItemName) && void 0 !== ZU ? ZU : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (zU.push({
            str: "\n"
          }), zU.push({
            str: "\n"
          }), UU.petInfo && null !== (JU = UU.tameInfo) && void 0 !== JU && JU.supportsFriendship) {
          const uU = pU.d.getIconsFromFriendshipPoints(UU.petInfo.friendshipPoints);
          for (const UU of uU) zU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          zU.push({
            str: "\n"
          });
          const FU = pU.d.getMobHungerLevel(UU.petInfo.lastFedAt);
          for (const UU of pU.d.hungerLevelIcons[FU]) zU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          zU.push({
            str: " "
          }), zU.push({
            str: pU.d.hungerLevelTranslations[FU],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (UU.tameInfo && null !== (SU = UU.tameInfo) && void 0 !== SU && SU.supportsFriendship) {
          var QU, rU;
          let uU = null !== (QU = UU.tameInfo.likedFoods) && void 0 !== QU ? QU : [];
          zU.push({
            str: "\n"
          }), zU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pU.d.feedTextColours[pU.d.MobFoodType.Superliked]
            }
          }), zU.push({
            str: " "
          }), null !== (rU = UU.petInfo) && void 0 !== rU && rU.superlikedFoodKnown ? (zU.push({
            icon: UU.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), uU = uU.filter((uU => uU !== UU.petInfo.superlikedFood))) : zU.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), zU.push({
            str: "\n"
          }), zU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pU.d.feedTextColours[pU.d.MobFoodType.Liked]
            }
          }), zU.push({
            str: " "
          });
          for (const UU of uU) zU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          zU.push({
            str: "\n"
          }), zU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pU.d.feedTextColours[pU.d.MobFoodType.Neutral]
            }
          }), zU.push({
            str: " "
          });
          for (const FU of null !== (IU = UU.tameInfo.neutralFoods) && void 0 !== IU ? IU : []) {
            var IU;
            zU.push({
              icon: FU,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          zU.push({
            str: "\n"
          }), zU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pU.d.feedTextColours[pU.d.MobFoodType.Disliked]
            }
          }), zU.push({
            str: " "
          });
          for (const FU of null !== (kU = UU.tameInfo.dislikedFoods) && void 0 !== kU ? kU : []) {
            var kU;
            zU.push({
              icon: FU,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        zU.length > 0 ? (zU.shift(), zU.unshift(...(0, gU.sb)(cU))) : zU = (0, gU.sb)(cU)
      }
      return {
        name: EU,
        desc: zU,
        fontStyle: null !== (sU = GU.customAttributes) && void 0 !== sU && sU.author ? "italic" : "normal"
      }
    }

    function bU(UU, uU, FU, tU) {
      const aU = NU(UU, FU),
        gU = NU(UU, tU);
      if (!aU) return !1;
      const pU = uU[aU.name].armourReduction,
        nU = uU[gU.name].armourReduction;
      if (nU === pU) {
        var dU, AU, oU, WU;
        const UU = null !== (dU = null === (AU = aU.attributes.customAttributes) || void 0 === AU ? void 0 : AU.enchantmentTier) && void 0 !== dU ? dU : "Tier 0",
          uU = null !== (oU = null === (WU = gU.attributes.customAttributes) || void 0 === WU ? void 0 : WU.enchantmentTier) && void 0 !== oU ? oU : "Tier 0";
        return parseInt(UU.replace("Tier ", "")) >= parseInt(uU.replace("Tier ", ""))
      }
      return pU > nU
    }

    function qU(UU) {
      let uU;
      if ("number" === typeof UU) {
        const FU = document.querySelector(`[data-inven-idx="${UU}"]`);
        if (!FU) return null;
        uU = FU.getBoundingClientRect()
      } else uU = UU.getBoundingClientRect();
      return {
        x: uU.left + uU.width / 2,
        y: uU.top + uU.height / 2
      }
    }
  },
  36621: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => eU,
      g: () => bU,
      k: () => qU
    });
    var tU = FU(55),
      aU = FU(5830),
      gU = FU(1424),
      pU = FU(4308),
      nU = FU(1796),
      NU = FU(1548);

    function dU(UU) {
      let {
        text: uU
      } = UU;
      const {
        t: FU
      } = (0, gU.C)(), [tU, dU] = (0, pU.h)();
      return (0, NU.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, NU.jsx)("div", {
          className: "CopyTextRowText",
          children: uU
        }), (0, NU.jsx)(nU.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, aU.e)(uU).catch((UU => {
              console.error("Failed to copy text:", UU)
            })), dU()
          },
          disabled: tU,
          children: FU(tU ? "general:copied" : "general:copy")
        })]
      })
    }
    var AU = FU(1640),
      oU = FU(6043),
      WU = FU(3751),
      KU = FU(101),
      xU = FU(2453),
      LU = FU(1811);

    function eU(UU) {
      let {
        show: uU,
        onClose: FU
      } = UU;
      const {
        requestedGameNameWithVariation: tU,
        lobbyName: aU,
        shownLobbyName: gU
      } = (0, xU.h)("connectedGame"), pU = (0, WU.e)(tU, aU, !1);
      return KU.featureFlags.canUseInviteLinks && (0, NU.jsx)(oU.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: uU,
        close: FU,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, NU.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, NU.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, NU.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, NU.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === pU ? (0, NU.jsx)(LU.d, {}) : pU, (0, NU.jsx)("br", {}), "Lobby Name: ", gU, (0, NU.jsx)("br", {}), (0, NU.jsx)("br", {}), (0, NU.jsx)("br", {}), (0, NU.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, NU.jsx)(bU, {})]
        })
      })
    }

    function bU() {
      var UU;
      const uU = null !== (UU = qU(KU.featureFlags.canUseInviteLinks)) && void 0 !== UU ? UU : "Loading Link...";
      return KU.featureFlags.canUseInviteLinks && (0, NU.jsx)(dU, {
        text: uU
      })
    }

    function qU(UU) {
      const [uU, FU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        if (!UU) return;
        let uU = !0;
        return (0, AU.x)().then((UU => {
          uU && FU(UU)
        })).catch((UU => {
          console.error("Failed to get invite link:", UU)
        })), () => {
          uU = !1
        }
      }), [UU]), uU
    }
  },
  36710: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(2453),
      nU = FU(1548);

    function NU(UU) {
      const uU = Math.floor(UU / 3600),
        FU = Math.floor(UU % 3600 / 60),
        tU = Math.floor(UU % 60),
        aU = `${FU.toString().padStart(2,"0")}:${tU.toString().padStart(2,"0")}`;
      return uU > 0 ? `${uU}:${aU}` : aU
    }
    const dU = (0, tU.memo)((function(UU) {
      let {
        className: uU
      } = UU;
      const {
        recording: FU,
        clipping: tU,
        seconds: aU
      } = (0, pU.h)("replayRecorder");
      return FU || tU ? (0, nU.jsxs)("div", {
        className: gU()("RecordingIndicator", {
          RecordingIndicatorClipping: !FU
        }, uU),
        "data-camera-keeper": "",
        children: [(0, nU.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, nU.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: FU ? "REC" : "CLIP"
        }), FU && (0, nU.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: NU(aU)
        })]
      }) : null
    }))
  },
  36873: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => NU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1548);
    const pU = 21,
      nU = 2 * Math.PI * pU;

    function NU(UU) {
      let {
        tier: uU,
        state: FU,
        progress: tU,
        size: NU = "large"
      } = UU;
      const dU = aU()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === NU,
        SeasonPassTierNodeLarge: "large" === NU,
        SeasonPassTierNodeReached: "reached" === FU,
        SeasonPassTierNodeEarning: "earning" === FU
      });
      if ("earning" !== FU || "large" === NU) return (0, gU.jsx)("span", {
        className: dU,
        children: (0, gU.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: uU
        })
      });
      const AU = Math.max(0, Math.min(1, tU));
      return (0, gU.jsxs)("span", {
        className: dU,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * AU),
        children: [(0, gU.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, gU.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, gU.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: pU
          }), (0, gU.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: pU,
            strokeDasharray: `${AU*nU} ${nU}`,
            transform: "rotate(-90 28 28)"
          }), (0, gU.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, gU.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: uU
        })]
      })
    }
  },
  8262: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = FU(55),
      aU = FU(34);

    function gU(UU, uU) {
      var FU;
      const [gU, pU] = (0, tU.useState)(null !== (FU = aU.g.getItem(UU)) && void 0 !== FU ? FU : uU);
      return [gU, uU => {
        aU.g.setItem(UU, uU), pU(uU)
      }]
    }
  },
  36776: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => AU,
      f: () => oU
    });
    var tU = FU(10783),
      aU = FU(25),
      gU = FU(1789),
      pU = FU(36760),
      nU = FU(36771);
    const NU = "bedwarsShopKey";
    let dU = null;

    function AU(UU, uU) {
      const FU = (0, nU.x)(UU, (UU => (0, pU.f)(uU, UU, (0, tU.b)(UU, null))));
      JSON.stringify(FU) !== JSON.stringify(dU) && (dU = FU, aU.h.ao(NU, FU, !0))
    }

    function oU() {
      return (0, gU.h)(NU, dU)
    }
  },
  36771: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      c: () => pU,
      i: () => NU,
      k: () => KU,
      o: () => dU,
      q: () => nU,
      u: () => xU,
      x: () => eU,
      z: () => WU,
      A: () => oU
    });
    const tU = ["damage", "protection", "generator"];
    var aU = FU(36760);
    const gU = {
        columns: 6,
        boardRows: 1,
        maxRows: 3
      },
      pU = {
        columns: 4,
        boardRows: 2,
        maxRows: 4
      };

    function nU(UU) {
      return Object.keys(UU).some((uU => !!UU[uU].bedwars))
    }

    function NU(UU) {
      const uU = [],
        FU = [];
      for (const tU of (0, aU.n)(UU)) {
        const aU = UU[tU].bedwars;
        aU ? uU.push({
          categoryKey: tU,
          tab: aU.tab
        }) : FU.push({
          categoryKey: tU,
          tab: null
        })
      }
      return [...uU, ...FU]
    }

    function dU(UU) {
      return NU(UU).map((UU => {
        let {
          categoryKey: uU
        } = UU;
        return uU
      }))
    }

    function AU(UU, uU) {
      var FU, tU;
      return null !== (FU = null === (tU = NU(UU).find((UU => UU.tab === uU))) || void 0 === tU ? void 0 : tU.categoryKey) && void 0 !== FU ? FU : null
    }

    function oU(UU, uU) {
      const FU = UU.bedwars;
      return null !== FU && void 0 !== FU && FU.lost ? "lost" : !1 === UU.canBuy || null !== FU && void 0 !== FU && FU.tiers && FU.tiers.owned >= FU.tiers.total ? "done" : uU ? "buy" : "short"
    }

    function WU(UU) {
      return (0, aU.n)(UU).filter((uU => {
        var FU;
        return !(null !== (FU = UU[uU].bedwars) && void 0 !== FU && FU.board)
      }))
    }

    function KU(UU) {
      const uU = [];
      for (const aU of tU)
        for (const tU in UU) {
          var FU;
          const gU = UU[tU].bedwars;
          (null === gU || void 0 === gU || null === (FU = gU.board) || void 0 === FU ? void 0 : FU.stat) === aU && gU.tiers && uU.push({
            stat: aU,
            itemKey: tU,
            prices: gU.board.prices,
            owned: gU.tiers.owned
          })
        }
      return uU
    }

    function xU(UU, uU) {
      let {
        columns: FU,
        boardRows: tU
      } = uU, aU = 1;
      for (const {
          categoryKey: gU,
          tab: pU
        }
        of NU(UU)) {
        if (null === pU) continue;
        const uU = UU[gU].items,
          nU = Math.ceil(WU(uU).length / FU);
        aU = Math.max(aU, KU(uU).length > 0 ? nU + tU : nU)
      }
      return aU
    }

    function LU(UU, uU) {
      const FU = AU(UU, "quickBuy");
      return null !== FU && Object.values(UU[FU].items).some(uU)
    }

    function eU(UU, uU) {
      if (!nU(UU)) return null;
      const FU = function(UU) {
        return null !== AU(UU, "quickBuy") ? "quickBuy" : null !== AU(UU, "upgrades") ? "upgrades" : null
      }(UU);
      return {
        opens: FU && AU(UU, FU),
        goldDot: LU(UU, uU)
      }
    }
  },
  36636: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      e: () => tU
    });
    const tU = "image/jpeg",
      aU = "jpg"
  },
  36641: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => NU,
      i: () => dU,
      l: () => AU
    });
    var tU = FU(2085),
      aU = FU(5196),
      gU = FU(101),
      pU = FU(2170),
      nU = FU(36636);

    function NU() {
      return !(0, gU.isMobileApp)() || tU.appBridge.supports("photos")
    }
    async function dU(UU) {
      var uU, FU;
      if ((0, gU.isMobileApp)()) {
        const {
          saved: uU
        } = await tU.appBridge.request("photos.save", {
          data: await (0, aU.f)(UU),
          mimeType: nU.e
        });
        return uU ? "saved" : "denied"
      }
      return (0, gU.isIOS)() && null !== (uU = (FU = navigator).canShare) && void 0 !== uU && uU.call(FU, {
        files: [UU]
      }) ? AU(UU) : ((0, pU.e)(UU, UU.name), "saved")
    }
    async function AU(UU) {
      try {
        return await navigator.share({
          files: [UU]
        }), "shared"
      } catch (uU) {
        if (uU instanceof DOMException && "AbortError" === uU.name) return "oU";
        if (uU instanceof DOMException && "NotAllowedError" === uU.name) return "needsTap";
        throw uU
      }
    }
  },
  36626: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => xU,
      f: () => LU,
      j: () => eU,
      m: () => bU
    });
    var tU = FU(22),
      aU = FU(36597),
      gU = FU(1999),
      pU = FU(36631);
    const nU = 64,
      NU = 8;
    async function dU(UU) {
      try {
        const uU = await createImageBitmap(UU, {
          resizeWidth: nU,
          resizeHeight: nU,
          resizeQuality: "high"
        });
        try {
          const UU = document.createElement("canvas");
          UU.width = nU, UU.height = nU;
          const FU = UU.getContext("2d", {
            willReadFrequently: !0
          });
          return FU.drawImage(uU, 0, 0, nU, nU),
            function(UU) {
              for (let uU = 0; uU < UU.length; uU += 4)
                if (UU[uU] > NU || UU[uU + 1] > NU || UU[uU + 2] > NU) return !1;
              return !0
            }(FU.getImageData(0, 0, nU, nU).data)
        } finally {
          uU.close()
        }
      } catch (uU) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", uU), !1
      }
    }
    var AU = FU(36636);
    const oU = 8294400,
      WU = .92,
      KU = 3;
    class xU extends Error {
      constructor(UU) {
        super(`The photo came out blank ${UU} times`), this.name = "BlankPhotoError"
      }
    }

    function LU() {
      (0, gU.d)(), tU.d.set({
        screenshotMode: !0
      })
    }

    function eU() {
      tU.d.set({
        screenshotMode: !1
      })
    }
    async function bU() {
      const UU = performance.now(),
        uU = await async function(UU, uU) {
          let FU = 0;
          for (; FU < KU;) {
            let aU;
            try {
              aU = await UU()
            } catch (tU) {
              if (0 === FU) throw tU;
              return {
                outcome: "failed",
                error: tU,
                blanks: FU
              }
            }
            if (!await uU(aU)) return {
              outcome: "saved",
              blob: aU,
              blanks: FU
            };
            FU++
          }
          return {
            outcome: "refused",
            blanks: FU
          }
        }((async () => {
          const {
            width: UU,
            height: uU,
            scale: FU
          } = function(UU, uU, FU) {
            const tU = Math.max(1, UU),
              aU = Math.max(1, uU),
              gU = Math.min(Math.max(1, FU), Math.sqrt(oU / (tU * aU)));
            return {
              width: Math.round(tU * gU),
              height: Math.round(aU * gU),
              scale: gU
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await aU.devTools.capturePhoto(UU, uU, {
            scale: FU,
            type: AU.e,
            quality: WU
          })).blob
        }), dU);
      if (uU.blanks > 0) {
        const tU = (0, pU.d)();
        FU.e(340).then((() => FU(44831))).then((FU => {
          let {
            reportBlankPhoto: aU
          } = FU;
          aU(uU.blanks, uU.outcome, UU, tU)
        })).catch((UU => {
          console.warn("Screenshot mode: couldn't report a blank photo", UU)
        }))
      }
      switch (uU.outcome) {
        case "saved":
          return new File([uU.blob], function(UU) {
            const uU = UU => String(UU).padStart(2, "0"),
              FU = `${UU.getFullYear()}${uU(UU.getMonth()+1)}${uU(UU.getDate())}`,
              tU = `${uU(UU.getHours())}${uU(UU.getMinutes())}${uU(UU.getSeconds())}`;
            return `bloxd-${FU}-${tU}.${AU.d}`
          }(new Date), {
            type: AU.e
          });
        case "refused":
          throw new xU(uU.blanks);
        case "failed":
          throw uU.error
      }
    }
  },
  36760: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      f: () => gU,
      g: () => aU,
      j: () => NU,
      n: () => pU
    });
    var tU = FU(721);

    function aU(UU, uU) {
      return !(0, tU.Q)(uU) && !(0, tU.Q)(UU) && uU in UU
    }

    function gU(UU, uU, FU) {
      var aU, gU;
      return (isNaN(FU) || (0, tU.Q)(uU.currency) || !(0, tU.Q)(UU) && uU.currency in UU && FU <= UU[uU.currency].amount) && (null === (aU = uU.canBuy) || void 0 === aU || aU) && !(null !== (gU = uU.hidden) && void 0 !== gU && gU)
    }

    function pU(UU) {
      return UU ? Object.keys(UU).sort(((uU, FU) => {
        var tU, aU, gU, pU;
        const nU = (null !== (tU = null === (aU = UU[FU]) || void 0 === aU ? void 0 : aU.sortPriority) && void 0 !== tU ? tU : 0) - (null !== (gU = null === (pU = UU[uU]) || void 0 === pU ? void 0 : pU.sortPriority) && void 0 !== gU ? gU : 0);
        return 0 !== nU ? nU : uU.localeCompare(FU)
      })) : []
    }
    const nU = 3e3,
      NU = "openShopOnCategory"
  },
  36599: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = new Set(["chunkBorders"])
  },
  36597: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      ALL_DEV_TOOLS: () => pU,
      coreDevTools: () => dU,
      devTools: () => NU
    });
    var tU = FU(755),
      aU = FU(1576),
      gU = FU(36599);
    const pU = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function nU() {
      const {
        noaDevTools: UU
      } = await FU.e(297).then((() => FU(44826)));
      return UU
    }
    const NU = new class {
        constructor() {
          this.loadHost = nU, this.tools = pU
        }
        setHost(UU) {
          this.tools = null === UU ? pU : UU.tools, this.loadHost = null === UU ? nU : async () => UU
        }
        supports(UU) {
          return this.tools.has(UU)
        }
        async downloadScene(UU, uU) {
          const FU = await this.loadHost();
          await FU.downloadScene(UU, uU)
        }
        async setAmbientLightIntensity(UU) {
          const uU = await this.loadHost();
          await uU.setAmbientLightIntensity(UU)
        }
        async capturePhoto(UU, uU, FU) {
          return (await this.loadHost()).capturePhoto(UU, uU, FU)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      dU = {
        tools: gU.c,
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
    tU.H && NU.setHost(dU), (0, aU.J)((() => {
      NU.setHost(dU)
    }))
  },
  36814: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => aU,
      i: () => oU
    });
    var tU = FU(1906);

    function aU(UU) {
      var uU;
      return {
        ...nU.store,
        yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
      }
    }
    const gU = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      pU = {
        ...gU,
        radius: 33,
        target: [0, 3.9, 0]
      },
      nU = {
        player: gU,
        store: pU,
        showcase: {
          ...pU,
          target: [0, 1.9, 0]
        }
      };

    function NU(UU, uU) {
      UU instanceof Promise ? UU.then(uU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : uU(UU)
    }
    class dU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, NU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var uU;
        this.view = UU, null === (uU = this.opened) || void 0 === uU || uU.show(UU)
      }
      resize(UU, uU) {
        var FU;
        this.size = {
          width: UU,
          height: uU
        }, null === (FU = this.opened) || void 0 === FU || FU.resize(UU, uU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class AU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), NU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, uU;
        return null !== (UU = null === (uU = this.opened) || void 0 === uU ? void 0 : uU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, uU) {
        var FU;
        null === (FU = this.opened) || void 0 === FU || FU.setCosmetic(UU, uU)
      }
      setNametag(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.setNametag(UU)
      }
      playEmote(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.playEmote(UU)
      }
      setOrbit(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      async untilDrawn(UU) {
        var uU;
        await this.ready, await (null === (uU = this.opened) || void 0 === uU ? void 0 : uU.untilDrawn(UU))
      }
      resize() {
        for (var UU, uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        this.size = FU, null === (UU = this.opened) || void 0 === UU || UU.resize(...FU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const oU = new class {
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
        return new dU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new dU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new dU(this.current().openMobLineup(UU))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, uU) {
        return new AU(this.current().openCharacter(UU, uU))
      }
    }
  },
  36805: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU.e,
      g: () => tU.h,
      i: () => tU.i
    });
    var tU = FU(36814);
    class aU {
      constructor(UU) {
        this.load = UU, this.loaded = null, this.loading = null
      }
      run(UU) {
        return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
          throw this.loading = null, UU
        })), this.loading.then(UU))
      }
    }
    class gU {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aU((() => Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(316), FU.e(123), FU.e(317), FU.e(96), FU.e(93), FU.e(97), FU.e(314), FU.e(94), FU.e(95), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(341), FU.e(288), FU.e(304), FU.e(319), FU.e(322), FU.e(99), FU.e(281), FU.e(122), FU.e(294), FU.e(224), FU.e(140), FU.e(98), FU.e(186)]).then((() => FU(44853))))), this.characterScene = new aU((() => Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(316), FU.e(123), FU.e(317), FU.e(96), FU.e(93), FU.e(97), FU.e(314), FU.e(94), FU.e(95), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(341), FU.e(176), FU.e(288), FU.e(304), FU.e(319), FU.e(322), FU.e(99), FU.e(242), FU.e(281), FU.e(122), FU.e(294), FU.e(224), FU.e(140), FU.e(269), FU.e(98), FU.e(305), FU.e(184)]).then((() => FU(44934)))))
      }
      openMob(UU) {
        return this.mobScene.run((uU => uU.openMobPreview(UU)))
      }
      openPet(UU) {
        return this.mobScene.run((uU => uU.openPetPreview(UU)))
      }
      openMobLineup(UU) {
        return this.mobScene.run((uU => uU.openMobLineupPreview(UU)))
      }
      openCharacter(UU, uU) {
        return this.characterScene.run((FU => FU.openCharacterPreview(UU, uU)))
      }
    }
    tU.i.setDefaultHost((() => new gU))
  },
  36631: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;

    function aU() {
      tU = performance.now()
    }

    function gU() {
      return tU
    }
  },
  36857: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => WU,
      f: () => AU,
      g: () => oU,
      h: () => dU,
      j: () => NU
    });
    var tU = FU(1487),
      aU = FU(4089),
      gU = FU(1906);
    const pU = tU.r.filter((UU => !gU.j.includes(UU)));

    function nU(UU, uU) {
      return pU.includes(UU) && "string" === typeof uU && (0, aU.i)(UU, uU)
    }

    function NU(UU) {
      const uU = {};
      for (const FU of pU) {
        const tU = UU[FU];
        void 0 !== tU && nU(FU, tU) && (uU[FU] = tU)
      }
      return uU
    }

    function dU(UU) {
      return 0 === Object.keys(UU).length
    }

    function AU(UU, uU) {
      return Object.entries(UU).every((UU => {
        let [FU, tU] = UU;
        return uU[FU] === tU
      }))
    }

    function oU(UU, uU) {
      return AU(UU, uU) && AU(uU, UU)
    }

    function WU(UU, uU, FU) {
      return UU.some(((UU, tU) => tU !== FU && !dU(UU) && oU(UU, uU)))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);