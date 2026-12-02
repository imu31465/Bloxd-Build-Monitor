export const id = 151;
export const ids = [151, 232, 233];
export const modules = {
  36431: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV
    });
    var tV = PV(411),
      pV = PV(36440);

    function fV(VV, XV, PV) {
      const fV = Object.entries(XV).sort(((VV, XV) => XV[1] - VV[1])),
        IV = (0, tV.Cb)(VV);
      IV.push(VV ? "\n\n" : "\n");
      for (const [pV, LV] of fV) {
        var SV, gV, jV;
        const VV = null !== (SV = null === PV || void 0 === PV || null === (gV = PV[pV]) || void 0 === gV ? void 0 : gV.icon) && void 0 !== SV ? SV : `${pV} Enchantment`;
        IV.push({
          icon: VV,
          style: {
            fontSize: "1.5rem"
          }
        }), IV.push({
          str: `${pV} ${null!==(jV=(0,tV.U)(LV))&&void 0!==jV?jV:LV}\n`
        })
      }
      IV.push({
        str: "\n"
      });
      for (const [tV, LV] of fV) {
        var ZV, cV, bV, kV;
        const VV = null !== (ZV = null === PV || void 0 === PV || null === (cV = PV[tV]) || void 0 === cV ? void 0 : cV.icon) && void 0 !== ZV ? ZV : `${tV} Enchantment`,
          XV = null !== (bV = null === PV || void 0 === PV || null === (kV = PV[tV]) || void 0 === kV ? void 0 : kV.description) && void 0 !== bV ? bV : (0, pV.i)(tV);
        IV.push({
          icon: VV,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), IV.push({
          str: XV,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), IV.push({
          str: "\n"
        })
      }
      return IV
    }
  },
  36445: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      f: () => eV,
      g: () => wV,
      i: () => gV,
      m: () => nV,
      o: () => ZV,
      p: () => bV,
      t: () => TV,
      x: () => cV
    });
    var tV = PV(396),
      pV = PV(674),
      fV = PV(411),
      IV = PV(3325),
      SV = PV(36431);

    function gV(VV, XV) {
      var PV;
      let {
        player: tV,
        chestOrCreative: pV
      } = VV;
      var fV;
      return XV < tV.length ? null !== (fV = tV[XV]) && void 0 !== fV ? fV : null : null !== (PV = pV[XV - tV.length]) && void 0 !== PV ? PV : null
    }

    function jV(VV) {
      var XV;
      return null !== (XV = VV.amount) && void 0 !== XV ? XV : 0
    }

    function ZV(VV) {
      return 0 === VV.button || void 0 === VV.button
    }

    function cV(VV) {
      return !!VV.shiftKey
    }

    function bV(VV) {
      return "touches" in VV || "touch" === VV.pointerType || "pen" === VV.pointerType
    }
    const kV = new Set,
      LV = 50;

    function TV(VV, XV) {
      var PV;
      const tV = null === (PV = VV[XV]) || void 0 === PV ? void 0 : PV.displayName;
      return (0, pV.K)(tV) ? "string" !== typeof XV ? "" : (!kV.has(XV) && kV.size < LV && (kV.add(XV), console.warn(`No item called "${XV}", so its hover shows the name as given`)), XV) : tV
    }

    function wV(VV, XV, PV) {
      var gV, jV, ZV, cV, bV, kV, LV, wV, nV, eV, sV, YV, UV, CV;
      const lV = VV.attributes,
        EV = null !== (gV = null === (jV = XV[VV.name]) || void 0 === jV ? void 0 : jV.rootName) && void 0 !== gV ? gV : VV.name,
        OV = null !== (ZV = null !== (cV = lV.customDisplayName) && void 0 !== cV ? cV : null === (bV = XV[VV.name]) || void 0 === bV ? void 0 : bV.displayName) && void 0 !== ZV ? ZV : TV(XV, EV);
      let FV = OV;
      const KV = null === (kV = lV.customAttributes) || void 0 === kV ? void 0 : kV.enchantmentTier;
      KV && (FV = (0, fV.Cb)(OV, {
        colour: fV.vb[KV]
      }));
      const rV = null !== (LV = null !== (wV = null !== (nV = function(VV, XV) {
        var PV;
        if (void 0 === VV || null !== (PV = XV.customAttributes) && void 0 !== PV && PV.author) return VV;
        const pV = (0, tV.cc)(VV);
        return pV.every((VV => "string" === typeof VV)) ? VV : pV.map((VV => "string" === typeof VV ? VV : {
          icon: VV.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(lV.customDescription, lV)) && void 0 !== nV ? nV : null === (eV = XV[VV.name]) || void 0 === eV ? void 0 : eV.description) && void 0 !== wV ? wV : null === (sV = XV[EV]) || void 0 === sV ? void 0 : sV.description) && void 0 !== LV ? LV : "";
      let WV = rV;
      if (null !== (YV = lV.customAttributes) && void 0 !== YV && YV.enchantments) WV = (0, SV.e)(rV, lV.customAttributes.enchantments, lV.customAttributes.enchantmentData);
      else if (PV[EV]) WV = (0, fV.Cb)(rV), WV.push({
        str: "\n"
      }), WV.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (UV = lV.customAttributes) && void 0 !== UV && UV.mobSettings) {
        var dV, aV;
        const VV = lV.customAttributes.mobSettings;
        var iV, zV;
        if (WV = [], (0, pV.K)(lV.customAttributes.health) || (WV.push({
            str: "\n"
          }), WV.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), WV.push({
            str: " "
          }), WV.push({
            str: lV.customAttributes.health.toString()
          }), (0, pV.K)(VV.maxHealth) || (WV.push({
            str: "/"
          }), WV.push({
            str: VV.maxHealth.toString()
          }))), !(0, pV.K)(VV.attackDamage) && VV.attackDamage > 0 && (WV.push({
            str: "\n"
          }), WV.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), WV.push({
            str: " "
          }), WV.push({
            str: VV.attackDamage.toString()
          })), !(0, pV.K)(VV.secondaryAttackDamage) && VV.secondaryAttackDamage > 0 && (WV.push({
            str: "\n"
          }), WV.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), WV.push({
            str: " "
          }), WV.push({
            str: VV.secondaryAttackDamage.toString()
          })), (0, pV.K)(VV.baseRunningSpeed) || (WV.push({
            str: "\n"
          }), WV.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), WV.push({
            str: " "
          }), WV.push({
            str: VV.baseRunningSpeed.toFixed(2)
          })), "Saddled" === VV.metaInfo) WV.push({
          str: "\n"
        }), WV.push({
          str: {
            translationKey: "general:has"
          }
        }), WV.push({
          str: " "
        }), WV.push({
          icon: null !== (iV = null === (zV = VV.tameInfo) || void 0 === zV ? void 0 : zV.saddleItemName) && void 0 !== iV ? iV : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (WV.push({
            str: "\n"
          }), WV.push({
            str: "\n"
          }), VV.petInfo && null !== (dV = VV.tameInfo) && void 0 !== dV && dV.supportsFriendship) {
          const XV = IV.e.getIconsFromFriendshipPoints(VV.petInfo.friendshipPoints);
          for (const VV of XV) WV.push({
            icon: VV,
            style: {
              fontSize: "1.5em"
            }
          });
          WV.push({
            str: "\n"
          });
          const PV = IV.e.getMobHungerLevel(VV.petInfo.lastFedAt);
          for (const VV of IV.e.hungerLevelIcons[PV]) WV.push({
            icon: VV,
            style: {
              fontSize: "1.5em"
            }
          });
          WV.push({
            str: " "
          }), WV.push({
            str: IV.e.hungerLevelTranslations[PV],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (VV.tameInfo && null !== (aV = VV.tameInfo) && void 0 !== aV && aV.supportsFriendship) {
          var uV, vV;
          let XV = null !== (uV = VV.tameInfo.likedFoods) && void 0 !== uV ? uV : [];
          WV.push({
            str: "\n"
          }), WV.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: IV.e.feedTextColours[IV.e.MobFoodType.Superliked]
            }
          }), WV.push({
            str: " "
          }), null !== (vV = VV.petInfo) && void 0 !== vV && vV.superlikedFoodKnown ? (WV.push({
            icon: VV.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), XV = XV.filter((XV => XV !== VV.petInfo.superlikedFood))) : WV.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), WV.push({
            str: "\n"
          }), WV.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: IV.e.feedTextColours[IV.e.MobFoodType.Liked]
            }
          }), WV.push({
            str: " "
          });
          for (const VV of XV) WV.push({
            icon: VV,
            style: {
              fontSize: "1.5em"
            }
          });
          WV.push({
            str: "\n"
          }), WV.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: IV.e.feedTextColours[IV.e.MobFoodType.Neutral]
            }
          }), WV.push({
            str: " "
          });
          for (const PV of null !== (DV = VV.tameInfo.neutralFoods) && void 0 !== DV ? DV : []) {
            var DV;
            WV.push({
              icon: PV,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          WV.push({
            str: "\n"
          }), WV.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: IV.e.feedTextColours[IV.e.MobFoodType.Disliked]
            }
          }), WV.push({
            str: " "
          });
          for (const PV of null !== (BV = VV.tameInfo.dislikedFoods) && void 0 !== BV ? BV : []) {
            var BV;
            WV.push({
              icon: PV,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        WV.length > 0 ? (WV.shift(), WV.unshift(...(0, fV.Cb)(rV))) : WV = (0, fV.Cb)(rV)
      }
      return {
        name: FV,
        desc: WV,
        fontStyle: null !== (CV = lV.customAttributes) && void 0 !== CV && CV.author ? "italic" : "normal"
      }
    }

    function nV(VV, XV, PV, tV) {
      const pV = gV(VV, PV),
        fV = gV(VV, tV);
      if (!pV) return !1;
      const IV = XV[pV.name].armourReduction,
        SV = XV[fV.name].armourReduction;
      if (SV === IV) {
        var jV, ZV, cV, bV;
        const VV = null !== (jV = null === (ZV = pV.attributes.customAttributes) || void 0 === ZV ? void 0 : ZV.enchantmentTier) && void 0 !== jV ? jV : "Tier 0",
          XV = null !== (cV = null === (bV = fV.attributes.customAttributes) || void 0 === bV ? void 0 : bV.enchantmentTier) && void 0 !== cV ? cV : "Tier 0";
        return parseInt(VV.replace("Tier ", "")) >= parseInt(XV.replace("Tier ", ""))
      }
      return IV > SV
    }

    function eV(VV) {
      let XV;
      if ("number" === typeof VV) {
        const PV = document.querySelector(`[data-inven-idx="${VV}"]`);
        if (!PV) return null;
        XV = PV.getBoundingClientRect()
      } else XV = VV.getBoundingClientRect();
      return {
        x: XV.left + XV.width / 2,
        y: XV.top + XV.height / 2
      }
    }
  },
  36313: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => wV,
      d: () => nV,
      g: () => eV
    });
    var tV = PV(70),
      pV = PV(5601),
      fV = PV(1338),
      IV = PV(4132),
      SV = PV(1736),
      gV = PV(1452);

    function jV(VV) {
      let {
        text: XV
      } = VV;
      const {
        t: PV
      } = (0, fV.F)(), [tV, jV] = (0, IV.h)();
      return (0, gV.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, gV.jsx)("div", {
          className: "CopyTextRowText",
          children: XV
        }), (0, gV.jsx)(SV.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, pV.e)(XV).catch((VV => {
              console.error("Failed to copy text:", VV)
            })), jV()
          },
          disabled: tV,
          children: PV(tV ? "general:copied" : "general:copy")
        })]
      })
    }
    var ZV = PV(1551),
      cV = PV(5843),
      bV = PV(3625),
      kV = PV(112),
      LV = PV(2337),
      TV = PV(1593);

    function wV(VV) {
      let {
        show: XV,
        onClose: PV
      } = VV;
      const {
        requestedGameNameWithVariation: tV,
        lobbyName: pV,
        shownLobbyName: fV
      } = (0, LV.h)("connectedGame"), IV = (0, bV.d)(tV, pV, !1);
      return kV.featureFlags.canUseInviteLinks && (0, gV.jsx)(cV.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: XV,
        close: PV,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, gV.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, gV.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, gV.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, gV.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === IV ? (0, gV.jsx)(TV.d, {}) : IV, (0, gV.jsx)("br", {}), "Lobby Name: ", fV, (0, gV.jsx)("br", {}), (0, gV.jsx)("br", {}), (0, gV.jsx)("br", {}), (0, gV.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, gV.jsx)(nV, {})]
        })
      })
    }

    function nV() {
      var VV;
      const XV = null !== (VV = eV(kV.featureFlags.canUseInviteLinks)) && void 0 !== VV ? VV : "Loading Link...";
      return kV.featureFlags.canUseInviteLinks && (0, gV.jsx)(jV, {
        text: XV
      })
    }

    function eV(VV) {
      const [XV, PV] = (0, tV.useState)(null);
      return (0, tV.useEffect)((() => {
        if (!VV) return;
        let XV = !0;
        return (0, ZV.A)().then((VV => {
          XV && PV(VV)
        })).catch((VV => {
          console.error("Failed to get invite link:", VV)
        })), () => {
          XV = !1
        }
      }), [VV]), XV
    }
  },
  36410: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(2337),
      SV = PV(1452);

    function gV(VV) {
      const XV = Math.floor(VV / 3600),
        PV = Math.floor(VV % 3600 / 60),
        tV = Math.floor(VV % 60),
        pV = `${PV.toString().padStart(2,"0")}:${tV.toString().padStart(2,"0")}`;
      return XV > 0 ? `${XV}:${pV}` : pV
    }
    const jV = (0, tV.memo)((function(VV) {
      let {
        className: XV
      } = VV;
      const {
        recording: PV,
        clipping: tV,
        seconds: pV
      } = (0, IV.h)("replayRecorder");
      return PV || tV ? (0, SV.jsxs)("div", {
        className: fV()("RecordingIndicator", {
          RecordingIndicatorClipping: !PV
        }, XV),
        "data-camera-keeper": "",
        children: [(0, SV.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, SV.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: PV ? "REC" : "CLIP"
        }), PV && (0, SV.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: gV(pV)
        })]
      }) : null
    }))
  },
  36563: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1452);
    const IV = 21,
      SV = 2 * Math.PI * IV;

    function gV(VV) {
      let {
        tier: XV,
        state: PV,
        progress: tV,
        size: gV = "large"
      } = VV;
      const jV = pV()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === gV,
        SeasonPassTierNodeLarge: "large" === gV,
        SeasonPassTierNodeReached: "reached" === PV,
        SeasonPassTierNodeEarning: "earning" === PV
      });
      if ("earning" !== PV || "large" === gV) return (0, fV.jsx)("span", {
        className: jV,
        children: (0, fV.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: XV
        })
      });
      const ZV = Math.max(0, Math.min(1, tV));
      return (0, fV.jsxs)("span", {
        className: jV,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * ZV),
        children: [(0, fV.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, fV.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, fV.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: IV
          }), (0, fV.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: IV,
            strokeDasharray: `${ZV*SV} ${SV}`,
            transform: "rotate(-90 28 28)"
          }), (0, fV.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, fV.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: XV
        })]
      })
    }
  },
  8062: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(70),
      pV = PV(42);

    function fV(VV, XV) {
      var PV;
      const [fV, IV] = (0, tV.useState)(null !== (PV = pV.l.getItem(VV)) && void 0 !== PV ? PV : XV);
      return [fV, XV => {
        pV.l.setItem(VV, XV), IV(XV)
      }]
    }
  },
  36471: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      f: () => cV
    });
    var tV = PV(10516),
      pV = PV(32),
      fV = PV(1728),
      IV = PV(36448),
      SV = PV(36463);
    const gV = "bedwarsShopKey";
    let jV = null;

    function ZV(VV, XV) {
      const PV = (0, SV.r)(VV, (VV => (0, IV.h)(XV, VV, (0, tV.b)(VV, null))));
      JSON.stringify(PV) !== JSON.stringify(jV) && (jV = PV, pV.j.mZ(gV, PV, !0))
    }

    function cV() {
      return (0, fV.j)(gV, jV)
    }
  },
  36463: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      d: () => IV,
      h: () => gV,
      i: () => kV,
      j: () => jV,
      l: () => SV,
      p: () => LV,
      r: () => wV,
      v: () => bV,
      w: () => cV
    });
    const tV = ["damage", "protection", "generator"];
    var pV = PV(36448);
    const fV = {
        columns: 6,
        boardRows: 1,
        maxRows: 3
      },
      IV = {
        columns: 4,
        boardRows: 2,
        maxRows: 4
      };

    function SV(VV) {
      return Object.keys(VV).some((XV => !!VV[XV].bedwars))
    }

    function gV(VV) {
      const XV = [],
        PV = [];
      for (const tV of (0, pV.q)(VV)) {
        const pV = VV[tV].bedwars;
        pV ? XV.push({
          categoryKey: tV,
          tab: pV.tab
        }) : PV.push({
          categoryKey: tV,
          tab: null
        })
      }
      return [...XV, ...PV]
    }

    function jV(VV) {
      return gV(VV).map((VV => {
        let {
          categoryKey: XV
        } = VV;
        return XV
      }))
    }

    function ZV(VV, XV) {
      var PV, tV;
      return null !== (PV = null === (tV = gV(VV).find((VV => VV.tab === XV))) || void 0 === tV ? void 0 : tV.categoryKey) && void 0 !== PV ? PV : null
    }

    function cV(VV, XV) {
      const PV = VV.bedwars;
      return null !== PV && void 0 !== PV && PV.lost ? "lost" : !1 === VV.canBuy || null !== PV && void 0 !== PV && PV.tiers && PV.tiers.owned >= PV.tiers.total ? "done" : XV ? "buy" : "short"
    }

    function bV(VV) {
      return (0, pV.q)(VV).filter((XV => {
        var PV;
        return !(null !== (PV = VV[XV].bedwars) && void 0 !== PV && PV.board)
      }))
    }

    function kV(VV) {
      const XV = [];
      for (const pV of tV)
        for (const tV in VV) {
          var PV;
          const fV = VV[tV].bedwars;
          (null === fV || void 0 === fV || null === (PV = fV.board) || void 0 === PV ? void 0 : PV.stat) === pV && fV.tiers && XV.push({
            stat: pV,
            itemKey: tV,
            prices: fV.board.prices,
            owned: fV.tiers.owned
          })
        }
      return XV
    }

    function LV(VV, XV) {
      let {
        columns: PV,
        boardRows: tV
      } = XV, pV = 1;
      for (const {
          categoryKey: fV,
          tab: IV
        }
        of gV(VV)) {
        if (null === IV) continue;
        const XV = VV[fV].items,
          SV = Math.ceil(bV(XV).length / PV);
        pV = Math.max(pV, kV(XV).length > 0 ? SV + tV : SV)
      }
      return pV
    }

    function TV(VV, XV) {
      const PV = ZV(VV, "quickBuy");
      return null !== PV && Object.values(VV[PV].items).some(XV)
    }

    function wV(VV, XV) {
      if (!SV(VV)) return null;
      const PV = function(VV) {
        return null !== ZV(VV, "quickBuy") ? "quickBuy" : null !== ZV(VV, "upgrades") ? "upgrades" : null
      }(VV);
      return {
        opens: PV && ZV(VV, PV),
        goldDot: TV(VV, XV)
      }
    }
  },
  36336: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV,
      e: () => tV
    });
    const tV = "image/jpeg",
      pV = "jpg"
  },
  36341: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV,
      f: () => jV,
      g: () => ZV
    });
    var tV = PV(1999),
      pV = PV(5034),
      fV = PV(112),
      IV = PV(2082),
      SV = PV(36336);

    function gV() {
      return !(0, fV.isMobileApp)() || tV.appBridge.supports("photos")
    }
    async function jV(VV) {
      var XV, PV;
      if ((0, fV.isMobileApp)()) {
        const {
          saved: XV
        } = await tV.appBridge.request("photos.save", {
          data: await (0, pV.h)(VV),
          mimeType: SV.e
        });
        return XV ? "saved" : "denied"
      }
      return (0, fV.isIOS)() && null !== (XV = (PV = navigator).canShare) && void 0 !== XV && XV.call(PV, {
        files: [VV]
      }) ? ZV(VV) : ((0, IV.d)(VV, VV.name), "saved")
    }
    async function ZV(VV) {
      try {
        return await navigator.share({
          files: [VV]
        }), "shared"
      } catch (XV) {
        if (XV instanceof DOMException && "AbortError" === XV.name) return "iV";
        if (XV instanceof DOMException && "NotAllowedError" === XV.name) return "needsTap";
        throw XV
      }
    }
  },
  36322: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => LV,
      d: () => TV,
      g: () => wV,
      i: () => nV
    });
    var tV = PV(24),
      pV = PV(36286),
      fV = PV(1949),
      IV = PV(36328);
    const SV = 64,
      gV = 8;
    async function jV(VV) {
      try {
        const XV = await createImageBitmap(VV, {
          resizeWidth: SV,
          resizeHeight: SV,
          resizeQuality: "high"
        });
        try {
          const VV = document.createElement("canvas");
          VV.width = SV, VV.height = SV;
          const PV = VV.getContext("2d", {
            willReadFrequently: !0
          });
          return PV.drawImage(XV, 0, 0, SV, SV),
            function(VV) {
              for (let XV = 0; XV < VV.length; XV += 4)
                if (VV[XV] > gV || VV[XV + 1] > gV || VV[XV + 2] > gV) return !1;
              return !0
            }(PV.getImageData(0, 0, SV, SV).data)
        } finally {
          XV.close()
        }
      } catch (XV) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", XV), !1
      }
    }
    var ZV = PV(36336);
    const cV = 8294400,
      bV = .92,
      kV = 3;
    class LV extends Error {
      constructor(VV) {
        super(`The photo came out blank ${VV} times`), this.name = "BlankPhotoError"
      }
    }

    function TV() {
      (0, fV.d)(), tV.b.set({
        screenshotMode: !0
      })
    }

    function wV() {
      tV.b.set({
        screenshotMode: !1
      })
    }
    async function nV() {
      const VV = performance.now(),
        XV = await async function(VV, XV) {
          let PV = 0;
          for (; PV < kV;) {
            let pV;
            try {
              pV = await VV()
            } catch (tV) {
              if (0 === PV) throw tV;
              return {
                outcome: "failed",
                error: tV,
                blanks: PV
              }
            }
            if (!await XV(pV)) return {
              outcome: "saved",
              blob: pV,
              blanks: PV
            };
            PV++
          }
          return {
            outcome: "refused",
            blanks: PV
          }
        }((async () => {
          const {
            width: VV,
            height: XV,
            scale: PV
          } = function(VV, XV, PV) {
            const tV = Math.max(1, VV),
              pV = Math.max(1, XV),
              fV = Math.min(Math.max(1, PV), Math.sqrt(cV / (tV * pV)));
            return {
              width: Math.round(tV * fV),
              height: Math.round(pV * fV),
              scale: fV
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await pV.devTools.capturePhoto(VV, XV, {
            scale: PV,
            type: ZV.e,
            quality: bV
          })).blob
        }), jV);
      if (XV.blanks > 0) {
        const tV = (0, IV.d)();
        PV.e(324).then((() => PV(44158))).then((PV => {
          let {
            reportBlankPhoto: pV
          } = PV;
          pV(XV.blanks, XV.outcome, VV, tV)
        })).catch((VV => {
          console.warn("Screenshot mode: couldn't report a blank photo", VV)
        }))
      }
      switch (XV.outcome) {
        case "saved":
          return new File([XV.blob], function(VV) {
            const XV = VV => String(VV).padStart(2, "0"),
              PV = `${VV.getFullYear()}${XV(VV.getMonth()+1)}${XV(VV.getDate())}`,
              tV = `${XV(VV.getHours())}${XV(VV.getMinutes())}${XV(VV.getSeconds())}`;
            return `bloxd-${PV}-${tV}.${ZV.d}`
          }(new Date), {
            type: ZV.e
          });
        case "refused":
          throw new LV(XV.blanks);
        case "failed":
          throw XV.error
      }
    }
  },
  36448: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      h: () => fV,
      l: () => pV,
      o: () => gV,
      q: () => IV
    });
    var tV = PV(674);

    function pV(VV, XV) {
      return !(0, tV.K)(XV) && !(0, tV.K)(VV) && XV in VV
    }

    function fV(VV, XV, PV) {
      var pV, fV;
      return (isNaN(PV) || (0, tV.K)(XV.currency) || !(0, tV.K)(VV) && XV.currency in VV && PV <= VV[XV.currency].amount) && (null === (pV = XV.canBuy) || void 0 === pV || pV) && !(null !== (fV = XV.hidden) && void 0 !== fV && fV)
    }

    function IV(VV) {
      return VV ? Object.keys(VV).sort(((XV, PV) => {
        var tV, pV, fV, IV;
        const SV = (null !== (tV = null === (pV = VV[PV]) || void 0 === pV ? void 0 : pV.sortPriority) && void 0 !== tV ? tV : 0) - (null !== (fV = null === (IV = VV[XV]) || void 0 === IV ? void 0 : IV.sortPriority) && void 0 !== fV ? fV : 0);
        return 0 !== SV ? SV : XV.localeCompare(PV)
      })) : []
    }
    const SV = 3e3,
      gV = "openShopOnCategory"
  },
  36290: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    const tV = new Set(["chunkBorders"])
  },
  36286: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      ALL_DEV_TOOLS: () => IV,
      coreDevTools: () => jV,
      devTools: () => gV
    });
    var tV = PV(701),
      pV = PV(1470),
      fV = PV(36290);
    const IV = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function SV() {
      const {
        noaDevTools: VV
      } = await PV.e(284).then((() => PV(44155)));
      return VV
    }
    const gV = new class {
        constructor() {
          this.loadHost = SV, this.tools = IV
        }
        setHost(VV) {
          this.tools = null === VV ? IV : VV.tools, this.loadHost = null === VV ? SV : async () => VV
        }
        supports(VV) {
          return this.tools.has(VV)
        }
        async downloadScene(VV, XV) {
          const PV = await this.loadHost();
          await PV.downloadScene(VV, XV)
        }
        async setAmbientLightIntensity(VV) {
          const XV = await this.loadHost();
          await XV.setAmbientLightIntensity(VV)
        }
        async capturePhoto(VV, XV, PV) {
          return (await this.loadHost()).capturePhoto(VV, XV, PV)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      jV = {
        tools: fV.b,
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
    tV.F && gV.setHost(jV), (0, pV.L)((() => {
      gV.setHost(jV)
    }))
  },
  36499: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      g: () => pV,
      j: () => cV
    });
    var tV = PV(1850);

    function pV(VV) {
      var XV;
      return {
        ...SV.store,
        yaw: SV.store.yaw + (null !== (XV = tV.c[VV].previewYaw) && void 0 !== XV ? XV : 0)
      }
    }
    const fV = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      IV = {
        ...fV,
        radius: 33,
        target: [0, 3.9, 0]
      },
      SV = {
        player: fV,
        store: IV,
        showcase: {
          ...IV,
          target: [0, 1.9, 0]
        }
      };

    function gV(VV, XV) {
      VV instanceof Promise ? VV.then(XV).catch((VV => {
        console.error("Couldn't open the preview", VV)
      })) : XV(VV)
    }
    class jV {
      constructor(VV) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
        }))
      }
      show(VV) {
        var XV;
        this.view = VV, null === (XV = this.opened) || void 0 === XV || XV.show(VV)
      }
      resize(VV, XV) {
        var PV;
        this.size = {
          width: VV,
          height: XV
        }, null === (PV = this.opened) || void 0 === PV || PV.resize(VV, XV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    class ZV {
      constructor(VV) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), gV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var VV, XV;
        return null !== (VV = null === (XV = this.opened) || void 0 === XV ? void 0 : XV.isReady()) && void 0 !== VV && VV
      }
      setCosmetic(VV, XV) {
        var PV;
        null === (PV = this.opened) || void 0 === PV || PV.setCosmetic(VV, XV)
      }
      setNametag(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.setNametag(VV)
      }
      playEmote(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.playEmote(VV)
      }
      setOrbit(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.setOrbit(VV)
      }
      resetCamera() {
        var VV;
        null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
      }
      async untilDrawn(VV) {
        var XV;
        await this.ready, await (null === (XV = this.opened) || void 0 === XV ? void 0 : XV.untilDrawn(VV))
      }
      resize() {
        for (var VV, XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        this.size = PV, null === (VV = this.opened) || void 0 === VV || VV.resize(...PV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    const cV = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(VV) {
        this.host = VV
      }
      setDefaultHost(VV) {
        this.makeDefault = VV
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(VV) {
        return new jV(this.current().openMob(VV))
      }
      openPet(VV) {
        return new jV(this.current().openPet(VV))
      }
      openMobLineup(VV) {
        return new jV(this.current().openMobLineup(VV))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(VV, XV) {
        return new ZV(this.current().openCharacter(VV, XV))
      }
    }
  },
  36497: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV.e,
      f: () => tV.g,
      h: () => tV.j
    });
    var tV = PV(36499);
    class pV {
      constructor(VV) {
        this.load = VV, this.loaded = null, this.loading = null
      }
      run(VV) {
        return null !== this.loaded ? VV(this.loaded) : (this.loading ??= this.load().then((VV => (this.loaded = VV, VV)), (VV => {
          throw this.loading = null, VV
        })), this.loading.then(VV))
      }
    }
    class fV {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(275), PV.e(292), PV.e(308), PV.e(311), PV.e(95), PV.e(268), PV.e(118), PV.e(281), PV.e(219), PV.e(272), PV.e(136), PV.e(94), PV.e(182)]).then((() => PV(44177))))), this.characterScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(174), PV.e(275), PV.e(292), PV.e(308), PV.e(311), PV.e(95), PV.e(236), PV.e(268), PV.e(118), PV.e(281), PV.e(219), PV.e(272), PV.e(136), PV.e(259), PV.e(94), PV.e(293), PV.e(181)]).then((() => PV(44277)))))
      }
      openMob(VV) {
        return this.mobScene.run((XV => XV.openMobPreview(VV)))
      }
      openPet(VV) {
        return this.mobScene.run((XV => XV.openPetPreview(VV)))
      }
      openMobLineup(VV) {
        return this.mobScene.run((XV => XV.openMobLineupPreview(VV)))
      }
      openCharacter(VV, XV) {
        return this.characterScene.run((PV => PV.openCharacterPreview(VV, XV)))
      }
    }
    tV.j.setDefaultHost((() => new fV))
  },
  36328: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      e: () => pV
    });
    let tV = null;

    function pV() {
      tV = performance.now()
    }

    function fV() {
      return tV
    }
  },
  36548: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => bV,
      c: () => ZV,
      f: () => cV,
      h: () => jV,
      l: () => gV
    });
    var tV = PV(1400),
      pV = PV(3929),
      fV = PV(1850);
    const IV = tV.y.filter((VV => !fV.i.includes(VV)));

    function SV(VV, XV) {
      return IV.includes(VV) && "string" === typeof XV && (0, pV.f)(VV, XV)
    }

    function gV(VV) {
      const XV = {};
      for (const PV of IV) {
        const tV = VV[PV];
        void 0 !== tV && SV(PV, tV) && (XV[PV] = tV)
      }
      return XV
    }

    function jV(VV) {
      return 0 === Object.keys(VV).length
    }

    function ZV(VV, XV) {
      return Object.entries(VV).every((VV => {
        let [PV, tV] = VV;
        return XV[PV] === tV
      }))
    }

    function cV(VV, XV) {
      return ZV(VV, XV) && ZV(XV, VV)
    }

    function bV(VV, XV, PV) {
      return VV.some(((VV, tV) => tV !== PV && !jV(VV) && cV(VV, XV)))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);