export const id = 161;
export const ids = [161, 241, 242];
export const modules = {
  37100: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP
    });
    var AP = RP(457),
      fP = RP(37107);

    function sP(PP, JP, RP) {
      const sP = Object.entries(JP).sort(((PP, JP) => JP[1] - PP[1])),
        SP = (0, AP.Eb)(PP);
      SP.push(PP ? "\n\n" : "\n");
      for (const [fP, yP] of sP) {
        var GP, lP, wP;
        const PP = null !== (GP = null === RP || void 0 === RP || null === (lP = RP[fP]) || void 0 === lP ? void 0 : lP.icon) && void 0 !== GP ? GP : `${fP} Enchantment`;
        SP.push({
          icon: PP,
          style: {
            fontSize: "1.5rem"
          }
        }), SP.push({
          str: `${fP} ${null!==(wP=(0,AP.W)(yP))&&void 0!==wP?wP:yP}\n`
        })
      }
      SP.push({
        str: "\n"
      });
      for (const [AP, yP] of sP) {
        var IP, gP, jP, vP;
        const PP = null !== (IP = null === RP || void 0 === RP || null === (gP = RP[AP]) || void 0 === gP ? void 0 : gP.icon) && void 0 !== IP ? IP : `${AP} Enchantment`,
          JP = null !== (jP = null === RP || void 0 === RP || null === (vP = RP[AP]) || void 0 === vP ? void 0 : vP.description) && void 0 !== jP ? jP : (0, fP.j)(AP);
        SP.push({
          icon: PP,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), SP.push({
          str: JP,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), SP.push({
          str: "\n"
        })
      }
      return SP
    }
  },
  37110: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP,
      f: () => LP,
      i: () => pP,
      k: () => lP,
      o: () => xP,
      p: () => IP,
      r: () => jP,
      s: () => zP,
      u: () => gP
    });
    var AP = RP(445),
      fP = RP(766),
      sP = RP(457),
      SP = RP(3578),
      GP = RP(37100);

    function lP(PP, JP) {
      var RP;
      let {
        player: AP,
        chestOrCreative: fP
      } = PP;
      var sP;
      return JP < AP.length ? null !== (sP = AP[JP]) && void 0 !== sP ? sP : null : null !== (RP = fP[JP - AP.length]) && void 0 !== RP ? RP : null
    }

    function wP(PP) {
      var JP;
      return null !== (JP = PP.amount) && void 0 !== JP ? JP : 0
    }

    function IP(PP) {
      return 0 === PP.button || void 0 === PP.button
    }

    function gP(PP) {
      return !!PP.shiftKey
    }

    function jP(PP) {
      return "touches" in PP || "touch" === PP.pointerType || "pen" === PP.pointerType
    }
    const vP = new Set,
      yP = 50;

    function zP(PP, JP) {
      var RP;
      const AP = null === (RP = PP[JP]) || void 0 === RP ? void 0 : RP.displayName;
      return (0, fP.J)(AP) ? "string" !== typeof JP ? "" : (!vP.has(JP) && vP.size < yP && (vP.add(JP), console.warn(`No item called "${JP}", so its hover shows the name as given`)), JP) : AP
    }

    function pP(PP, JP, RP) {
      var lP, wP, IP, gP, jP, vP, yP, pP, xP, LP, HP, ZP, nP, DP;
      const TP = PP.attributes,
        hP = null !== (lP = null === (wP = JP[PP.name]) || void 0 === wP ? void 0 : wP.rootName) && void 0 !== lP ? lP : PP.name,
        aP = null !== (IP = null !== (gP = TP.customDisplayName) && void 0 !== gP ? gP : null === (jP = JP[PP.name]) || void 0 === jP ? void 0 : jP.displayName) && void 0 !== IP ? IP : zP(JP, hP);
      let YP = aP;
      const iP = null === (vP = TP.customAttributes) || void 0 === vP ? void 0 : vP.enchantmentTier;
      iP && (YP = (0, sP.Eb)(aP, {
        colour: sP.wb[iP]
      }));
      const WP = null !== (yP = null !== (pP = null !== (xP = function(PP, JP) {
        var RP;
        if (void 0 === PP || null !== (RP = JP.customAttributes) && void 0 !== RP && RP.author) return PP;
        const fP = (0, AP.nc)(PP);
        return fP.every((PP => "string" === typeof PP)) ? PP : fP.map((PP => "string" === typeof PP ? PP : {
          icon: PP.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(TP.customDescription, TP)) && void 0 !== xP ? xP : null === (LP = JP[PP.name]) || void 0 === LP ? void 0 : LP.description) && void 0 !== pP ? pP : null === (HP = JP[hP]) || void 0 === HP ? void 0 : HP.description) && void 0 !== yP ? yP : "";
      let mP = WP;
      if (null !== (ZP = TP.customAttributes) && void 0 !== ZP && ZP.enchantments) mP = (0, GP.c)(WP, TP.customAttributes.enchantments, TP.customAttributes.enchantmentData);
      else if (RP[hP]) mP = (0, sP.Eb)(WP), mP.push({
        str: "\n"
      }), mP.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (nP = TP.customAttributes) && void 0 !== nP && nP.mobSettings) {
        var OP, rP;
        const PP = TP.customAttributes.mobSettings;
        var XP, oP;
        if (mP = [], (0, fP.J)(TP.customAttributes.health) || (mP.push({
            str: "\n"
          }), mP.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), mP.push({
            str: " "
          }), mP.push({
            str: TP.customAttributes.health.toString()
          }), (0, fP.J)(PP.maxHealth) || (mP.push({
            str: "/"
          }), mP.push({
            str: PP.maxHealth.toString()
          }))), !(0, fP.J)(PP.attackDamage) && PP.attackDamage > 0 && (mP.push({
            str: "\n"
          }), mP.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), mP.push({
            str: " "
          }), mP.push({
            str: PP.attackDamage.toString()
          })), !(0, fP.J)(PP.secondaryAttackDamage) && PP.secondaryAttackDamage > 0 && (mP.push({
            str: "\n"
          }), mP.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), mP.push({
            str: " "
          }), mP.push({
            str: PP.secondaryAttackDamage.toString()
          })), (0, fP.J)(PP.baseRunningSpeed) || (mP.push({
            str: "\n"
          }), mP.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), mP.push({
            str: " "
          }), mP.push({
            str: PP.baseRunningSpeed.toFixed(2)
          })), "Saddled" === PP.metaInfo) mP.push({
          str: "\n"
        }), mP.push({
          str: {
            translationKey: "general:has"
          }
        }), mP.push({
          str: " "
        }), mP.push({
          icon: null !== (XP = null === (oP = PP.tameInfo) || void 0 === oP ? void 0 : oP.saddleItemName) && void 0 !== XP ? XP : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (mP.push({
            str: "\n"
          }), mP.push({
            str: "\n"
          }), PP.petInfo && null !== (OP = PP.tameInfo) && void 0 !== OP && OP.supportsFriendship) {
          const JP = SP.e.getIconsFromFriendshipPoints(PP.petInfo.friendshipPoints);
          for (const PP of JP) mP.push({
            icon: PP,
            style: {
              fontSize: "1.5em"
            }
          });
          mP.push({
            str: "\n"
          });
          const RP = SP.e.getMobHungerLevel(PP.petInfo.lastFedAt);
          for (const PP of SP.e.hungerLevelIcons[RP]) mP.push({
            icon: PP,
            style: {
              fontSize: "1.5em"
            }
          });
          mP.push({
            str: " "
          }), mP.push({
            str: SP.e.hungerLevelTranslations[RP],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (PP.tameInfo && null !== (rP = PP.tameInfo) && void 0 !== rP && rP.supportsFriendship) {
          var NP, cP;
          let JP = null !== (NP = PP.tameInfo.likedFoods) && void 0 !== NP ? NP : [];
          mP.push({
            str: "\n"
          }), mP.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: SP.e.feedTextColours[SP.e.MobFoodType.Superliked]
            }
          }), mP.push({
            str: " "
          }), null !== (cP = PP.petInfo) && void 0 !== cP && cP.superlikedFoodKnown ? (mP.push({
            icon: PP.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), JP = JP.filter((JP => JP !== PP.petInfo.superlikedFood))) : mP.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), mP.push({
            str: "\n"
          }), mP.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: SP.e.feedTextColours[SP.e.MobFoodType.Liked]
            }
          }), mP.push({
            str: " "
          });
          for (const PP of JP) mP.push({
            icon: PP,
            style: {
              fontSize: "1.5em"
            }
          });
          mP.push({
            str: "\n"
          }), mP.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: SP.e.feedTextColours[SP.e.MobFoodType.Neutral]
            }
          }), mP.push({
            str: " "
          });
          for (const RP of null !== (FP = PP.tameInfo.neutralFoods) && void 0 !== FP ? FP : []) {
            var FP;
            mP.push({
              icon: RP,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          mP.push({
            str: "\n"
          }), mP.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: SP.e.feedTextColours[SP.e.MobFoodType.Disliked]
            }
          }), mP.push({
            str: " "
          });
          for (const RP of null !== (kP = PP.tameInfo.dislikedFoods) && void 0 !== kP ? kP : []) {
            var kP;
            mP.push({
              icon: RP,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        mP.length > 0 ? (mP.shift(), mP.unshift(...(0, sP.Eb)(WP))) : mP = (0, sP.Eb)(WP)
      }
      return {
        name: YP,
        desc: mP,
        fontStyle: null !== (DP = TP.customAttributes) && void 0 !== DP && DP.author ? "italic" : "normal"
      }
    }

    function xP(PP, JP, RP, AP) {
      const fP = lP(PP, RP),
        sP = lP(PP, AP);
      if (!fP) return !1;
      const SP = JP[fP.name].armourReduction,
        GP = JP[sP.name].armourReduction;
      if (GP === SP) {
        var wP, IP, gP, jP;
        const PP = null !== (wP = null === (IP = fP.attributes.customAttributes) || void 0 === IP ? void 0 : IP.enchantmentTier) && void 0 !== wP ? wP : "Tier 0",
          JP = null !== (gP = null === (jP = sP.attributes.customAttributes) || void 0 === jP ? void 0 : jP.enchantmentTier) && void 0 !== gP ? gP : "Tier 0";
        return parseInt(PP.replace("Tier ", "")) >= parseInt(JP.replace("Tier ", ""))
      }
      return SP > GP
    }

    function LP(PP) {
      let JP;
      if ("number" === typeof PP) {
        const RP = document.querySelector(`[data-inven-idx="${PP}"]`);
        if (!RP) return null;
        JP = RP.getBoundingClientRect()
      } else JP = PP.getBoundingClientRect();
      return {
        x: JP.left + JP.width / 2,
        y: JP.top + JP.height / 2
      }
    }
  },
  36965: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      f: () => vP,
      j: () => yP
    });
    var AP = RP(71),
      fP = RP(36971),
      sP = RP(1630),
      SP = RP(6166),
      GP = RP(3803),
      lP = RP(115),
      wP = RP(2460),
      IP = RP(1797),
      gP = RP(1536);

    function jP(PP) {
      let {
        show: JP,
        onClose: RP
      } = PP;
      const {
        requestedGameNameWithVariation: AP,
        lobbyName: fP,
        shownLobbyName: sP
      } = (0, wP.l)("connectedGame"), jP = (0, GP.d)(AP, fP, !1);
      return lP.featureFlags.canUseInviteLinks && (0, gP.jsx)(SP.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: JP,
        close: RP,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, gP.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, gP.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, gP.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, gP.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === jP ? (0, gP.jsx)(IP.b, {}) : jP, (0, gP.jsx)("br", {}), "Lobby Name: ", sP, (0, gP.jsx)("br", {}), (0, gP.jsx)("br", {}), (0, gP.jsx)("br", {}), (0, gP.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, gP.jsx)(vP, {})]
        })
      })
    }

    function vP() {
      var PP;
      const JP = null !== (PP = yP(lP.featureFlags.canUseInviteLinks)) && void 0 !== PP ? PP : "Loading Link...";
      return lP.featureFlags.canUseInviteLinks && (0, gP.jsx)(fP.b, {
        text: JP
      })
    }

    function yP(PP) {
      const [JP, RP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        if (!PP) return;
        let JP = !0;
        return (0, sP.n)().then((PP => {
          JP && RP(PP)
        })).catch((PP => {
          console.error("Failed to get invite link:", PP)
        })), () => {
          JP = !1
        }
      }), [PP]), JP
    }
  },
  37070: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(2460),
      GP = RP(1536);

    function lP(PP) {
      const JP = Math.floor(PP / 3600),
        RP = Math.floor(PP % 3600 / 60),
        AP = Math.floor(PP % 60),
        fP = `${RP.toString().padStart(2,"0")}:${AP.toString().padStart(2,"0")}`;
      return JP > 0 ? `${JP}:${fP}` : fP
    }
    const wP = (0, AP.memo)((function(PP) {
      let {
        className: JP
      } = PP;
      const {
        recording: RP,
        seconds: AP
      } = (0, SP.l)("replayRecorder");
      return RP ? (0, GP.jsxs)("div", {
        className: sP()("RecordingIndicator", JP),
        "data-camera-keeper": "",
        children: [(0, GP.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, GP.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, GP.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: lP(AP)
        })]
      }) : null
    }))
  },
  37236: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1536);
    const SP = 21,
      GP = 2 * Math.PI * SP;

    function lP(PP) {
      let {
        tier: JP,
        state: RP,
        progress: AP,
        size: lP = "large"
      } = PP;
      const wP = fP()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === lP,
        SeasonPassTierNodeLarge: "large" === lP,
        SeasonPassTierNodeReached: "reached" === RP,
        SeasonPassTierNodeEarning: "earning" === RP
      });
      if ("earning" !== RP || "large" === lP) return (0, sP.jsx)("span", {
        className: wP,
        children: (0, sP.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: JP
        })
      });
      const IP = Math.max(0, Math.min(1, AP));
      return (0, sP.jsxs)("span", {
        className: wP,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * IP),
        children: [(0, sP.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, sP.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, sP.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: SP
          }), (0, sP.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: SP,
            strokeDasharray: `${IP*GP} ${GP}`,
            transform: "rotate(-90 28 28)"
          }), (0, sP.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, sP.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: JP
        })]
      })
    }
  },
  36971: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP
    });
    var AP = RP(5934),
      fP = RP(1442),
      sP = RP(4801),
      SP = RP(1784),
      GP = RP(1536);

    function lP(PP) {
      let {
        text: JP,
        shareLabel: RP
      } = PP;
      const {
        t: lP
      } = (0, fP.A)(), [wP, IP] = (0, sP.k)(), gP = void 0 !== RP && (0, sP.d)();
      return (0, GP.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, GP.jsx)("div", {
          className: "CopyTextRowText",
          children: JP
        }), (0, GP.jsx)(SP.c, {
          className: "CopyTextRowButton",
          onClick: () => {
            gP ? (0, sP.g)(JP, {
              useShareSheet: !0,
              onOutcome: PP => {
                "copied" === PP && IP()
              }
            }) : ((0, AP.b)(JP).catch((PP => {
              console.error("Failed to copy text:", PP)
            })), IP())
          },
          disabled: wP,
          children: wP ? lP("general:copied") : gP ? RP : lP("general:copy")
        })]
      })
    }
  },
  37244: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP
    });
    var AP = RP(71);

    function fP(PP, JP) {
      (0, AP.useLayoutEffect)((() => {
        let JP, RP;
        const AP = requestAnimationFrame((() => {
          RP = setTimeout((() => {
            RP = void 0;
            const AP = PP();
            JP = "function" === typeof AP ? AP : void 0
          }), 0)
        }));
        return () => {
          var PP;
          cancelAnimationFrame(AP), clearTimeout(RP), null === (PP = JP) || void 0 === PP || PP()
        }
      }), JP)
    }
  },
  8666: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(71),
      fP = RP(36);

    function sP(PP, JP) {
      var RP;
      const [sP, SP] = (0, AP.useState)(null !== (RP = fP.h.getItem(PP)) && void 0 !== RP ? RP : JP);
      return [sP, JP => {
        fP.h.setItem(PP, JP), SP(JP)
      }]
    }
  },
  37152: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => IP,
      c: () => gP
    });
    var AP = RP(11119),
      fP = RP(23),
      sP = RP(1781),
      SP = RP(37118),
      GP = RP(37138);
    const lP = "bedwarsShopKey";
    let wP = null;

    function IP(PP, JP) {
      const RP = (0, GP.v)(PP, (PP => (0, SP.e)(JP, PP, (0, AP.b)(PP, null))));
      JSON.stringify(RP) !== JSON.stringify(wP) && (wP = RP, fP.m.lg(lP, RP, !0))
    }

    function gP() {
      return (0, sP.l)(lP, wP)
    }
  },
  37138: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => sP,
      i: () => lP,
      m: () => vP,
      p: () => wP,
      r: () => GP,
      u: () => yP,
      v: () => pP,
      y: () => jP,
      z: () => gP
    });
    var AP = RP(37145),
      fP = RP(37118);
    const sP = {
        columns: 6,
        maxRows: 3
      },
      SP = {
        columns: 4,
        maxRows: 4
      };

    function GP(PP) {
      return Object.keys(PP).some((JP => !!PP[JP].bedwars))
    }

    function lP(PP) {
      const JP = [],
        RP = [];
      for (const AP of (0, fP.l)(PP)) {
        const fP = PP[AP].bedwars;
        fP ? JP.push({
          categoryKey: AP,
          tab: fP.tab
        }) : RP.push({
          categoryKey: AP,
          tab: null
        })
      }
      return [...JP, ...RP]
    }

    function wP(PP) {
      return lP(PP).map((PP => {
        let {
          categoryKey: JP
        } = PP;
        return JP
      }))
    }

    function IP(PP, JP) {
      var RP, AP;
      return null !== (RP = null === (AP = lP(PP).find((PP => PP.tab === JP))) || void 0 === AP ? void 0 : AP.categoryKey) && void 0 !== RP ? RP : null
    }

    function gP(PP, JP) {
      const RP = PP.bedwars;
      return null !== RP && void 0 !== RP && RP.lost ? "lost" : !1 === PP.canBuy || null !== RP && void 0 !== RP && RP.tiers && RP.tiers.owned >= RP.tiers.total ? "done" : JP ? "buy" : "short"
    }

    function jP(PP) {
      return (0, fP.l)(PP).filter((JP => {
        var RP;
        return !(null !== (RP = PP[JP].bedwars) && void 0 !== RP && RP.board)
      }))
    }

    function vP(PP) {
      const JP = [];
      for (const fP of AP.f)
        for (const AP in PP) {
          var RP;
          (null === (RP = PP[AP].bedwars) || void 0 === RP ? void 0 : RP.board) === fP && JP.push({
            stat: fP,
            itemKey: AP
          })
        }
      return JP
    }

    function yP(PP, JP) {
      let {
        columns: RP
      } = JP, AP = 1;
      for (const {
          categoryKey: fP,
          tab: sP
        }
        of lP(PP)) {
        if (null === sP) continue;
        const JP = PP[fP].items,
          SP = Math.ceil(jP(JP).length / RP);
        AP = Math.max(AP, vP(JP).length > 0 ? SP + 1 : SP)
      }
      return AP
    }

    function zP(PP, JP) {
      const RP = IP(PP, "quickBuy");
      return null !== RP && Object.values(PP[RP].items).some(JP)
    }

    function pP(PP, JP) {
      if (!GP(PP)) return null;
      const RP = function(PP) {
        return null !== IP(PP, "quickBuy") ? "quickBuy" : null !== IP(PP, "upgrades") ? "upgrades" : null
      }(PP);
      return {
        opens: RP && IP(PP, RP),
        goldDot: zP(PP, JP)
      }
    }
  },
  36987: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      f: () => AP
    });
    const AP = "image/jpeg",
      fP = "jpg"
  },
  36992: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP,
      f: () => wP,
      h: () => IP
    });
    var AP = RP(2084),
      fP = RP(5370),
      sP = RP(115),
      SP = RP(2179),
      GP = RP(36987);

    function lP() {
      return !(0, sP.isMobileApp)() || AP.appBridge.supports("photos")
    }
    async function wP(PP) {
      var JP, RP;
      if ((0, sP.isMobileApp)()) {
        const {
          saved: JP
        } = await AP.appBridge.request("photos.save", {
          data: await (0, fP.f)(PP),
          mimeType: GP.f
        });
        return JP ? "saved" : "denied"
      }
      return (0, sP.isIOS)() && null !== (JP = (RP = navigator).canShare) && void 0 !== JP && JP.call(RP, {
        files: [PP]
      }) ? IP(PP) : ((0, SP.e)(PP, PP.name), "saved")
    }
    async function IP(PP) {
      try {
        return await navigator.share({
          files: [PP]
        }), "shared"
      } catch (JP) {
        if (JP instanceof DOMException && "AbortError" === JP.name) return "NR";
        if (JP instanceof DOMException && "NotAllowedError" === JP.name) return "needsTap";
        throw JP
      }
    }
  },
  36978: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => yP,
      e: () => zP,
      g: () => pP,
      h: () => xP
    });
    var AP = RP(16),
      fP = RP(36940),
      sP = RP(1993),
      SP = RP(36983);
    const GP = 64,
      lP = 8;
    async function wP(PP) {
      try {
        const JP = await createImageBitmap(PP, {
          resizeWidth: GP,
          resizeHeight: GP,
          resizeQuality: "high"
        });
        try {
          const PP = document.createElement("canvas");
          PP.width = GP, PP.height = GP;
          const RP = PP.getContext("2d", {
            willReadFrequently: !0
          });
          return RP.drawImage(JP, 0, 0, GP, GP),
            function(PP) {
              for (let JP = 0; JP < PP.length; JP += 4)
                if (PP[JP] > lP || PP[JP + 1] > lP || PP[JP + 2] > lP) return !1;
              return !0
            }(RP.getImageData(0, 0, GP, GP).data)
        } finally {
          JP.close()
        }
      } catch (JP) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", JP), !1
      }
    }
    var IP = RP(36987);
    const gP = 8294400,
      jP = .92,
      vP = 3;
    class yP extends Error {
      constructor(PP) {
        super(`The photo came out blank ${PP} times`), this.name = "BlankPhotoError"
      }
    }

    function zP() {
      (0, sP.f)(), AP.e.set({
        screenshotMode: !0
      })
    }

    function pP() {
      AP.e.set({
        screenshotMode: !1
      })
    }
    async function xP() {
      const PP = performance.now(),
        JP = await async function(PP, JP) {
          let RP = 0;
          for (; RP < vP;) {
            let fP;
            try {
              fP = await PP()
            } catch (AP) {
              if (0 === RP) throw AP;
              return {
                outcome: "failed",
                error: AP,
                blanks: RP
              }
            }
            if (!await JP(fP)) return {
              outcome: "saved",
              blob: fP,
              blanks: RP
            };
            RP++
          }
          return {
            outcome: "refused",
            blanks: RP
          }
        }((async () => {
          const {
            width: PP,
            height: JP,
            scale: RP
          } = function(PP, JP, RP) {
            const AP = Math.max(1, PP),
              fP = Math.max(1, JP),
              sP = Math.min(Math.max(1, RP), Math.sqrt(gP / (AP * fP)));
            return {
              width: Math.round(AP * sP),
              height: Math.round(fP * sP),
              scale: sP
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await fP.devTools.capturePhoto(PP, JP, {
            scale: RP,
            type: IP.f,
            quality: jP
          })).blob
        }), wP);
      if (JP.blanks > 0) {
        const AP = (0, SP.b)();
        RP.e(349).then((() => RP(45577))).then((RP => {
          let {
            reportBlankPhoto: fP
          } = RP;
          fP(JP.blanks, JP.outcome, PP, AP)
        })).catch((PP => {
          console.warn("Screenshot mode: couldn't report a blank photo", PP)
        }))
      }
      switch (JP.outcome) {
        case "saved":
          return new File([JP.blob], function(PP) {
            const JP = PP => String(PP).padStart(2, "0"),
              RP = `${PP.getFullYear()}${JP(PP.getMonth()+1)}${JP(PP.getDate())}`,
              AP = `${JP(PP.getHours())}${JP(PP.getMinutes())}${JP(PP.getSeconds())}`;
            return `bloxd-${RP}-${AP}.${IP.c}`
          }(new Date), {
            type: IP.f
          });
        case "refused":
          throw new yP(JP.blanks);
        case "failed":
          throw JP.error
      }
    }
  },
  37118: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      e: () => sP,
      g: () => fP,
      h: () => lP,
      l: () => SP
    });
    var AP = RP(766);

    function fP(PP, JP) {
      return !(0, AP.J)(JP) && !(0, AP.J)(PP) && JP in PP
    }

    function sP(PP, JP, RP) {
      var fP, sP;
      return (isNaN(RP) || (0, AP.J)(JP.currency) || !(0, AP.J)(PP) && JP.currency in PP && RP <= PP[JP.currency].amount) && (null === (fP = JP.canBuy) || void 0 === fP || fP) && !(null !== (sP = JP.hidden) && void 0 !== sP && sP)
    }

    function SP(PP) {
      return PP ? Object.keys(PP).sort(((JP, RP) => {
        var AP, fP, sP, SP;
        const GP = (null !== (AP = null === (fP = PP[RP]) || void 0 === fP ? void 0 : fP.sortPriority) && void 0 !== AP ? AP : 0) - (null !== (sP = null === (SP = PP[JP]) || void 0 === SP ? void 0 : SP.sortPriority) && void 0 !== sP ? sP : 0);
        return 0 !== GP ? GP : JP.localeCompare(RP)
      })) : []
    }
    const GP = 3e3,
      lP = "openShopOnCategory"
  },
  37190: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    const AP = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      fP = {
        ...AP,
        radius: 33,
        target: [0, 3.9, 0]
      },
      sP = {
        player: AP,
        store: fP,
        showcase: {
          ...fP,
          target: [0, 1.9, 0]
        }
      }
  },
  36947: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = new Set(["chunkBorders"])
  },
  36940: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      ALL_DEV_TOOLS: () => SP,
      coreDevTools: () => wP,
      devTools: () => lP
    });
    var AP = RP(1054),
      fP = RP(1554),
      sP = RP(36947);
    const SP = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function GP() {
      const {
        noaDevTools: PP
      } = await RP.e(304).then((() => RP(45569)));
      return PP
    }
    const lP = new class {
        constructor() {
          this.loadHost = GP, this.tools = SP
        }
        setHost(PP) {
          this.tools = null === PP ? SP : PP.tools, this.loadHost = null === PP ? GP : async () => PP
        }
        supports(PP) {
          return this.tools.has(PP)
        }
        async downloadScene(PP, JP) {
          const RP = await this.loadHost();
          await RP.downloadScene(PP, JP)
        }
        async setAmbientLightIntensity(PP) {
          const JP = await this.loadHost();
          await JP.setAmbientLightIntensity(PP)
        }
        async capturePhoto(PP, JP, RP) {
          return (await this.loadHost()).capturePhoto(PP, JP, RP)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      wP = {
        tools: sP.e,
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
    AP.B && lP.setHost(wP), (0, fP.M)((() => {
      lP.setHost(wP)
    }))
  },
  37188: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => wP
    });
    var AP = RP(1918),
      fP = RP(37190);

    function sP(PP) {
      var JP;
      return {
        ...fP.d.store,
        yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
      }
    }

    function SP(PP, JP) {
      PP instanceof Promise ? PP.then(JP).catch((PP => {
        console.error("Couldn't open the preview", PP)
      })) : JP(PP)
    }
    class GP {
      constructor(PP) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, SP(PP, (PP => {
          this.closed ? PP.close() : (this.opened = PP, null !== this.size && PP.resize(this.size.width, this.size.height), null !== this.view && PP.show(this.view))
        }))
      }
      show(PP) {
        var JP;
        this.view = PP, null === (JP = this.opened) || void 0 === JP || JP.show(PP)
      }
      resize(PP, JP) {
        var RP;
        this.size = {
          width: PP,
          height: JP
        }, null === (RP = this.opened) || void 0 === RP || RP.resize(PP, JP)
      }
      close() {
        var PP;
        this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
      }
    }
    class lP {
      constructor(PP) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(PP).then((PP => PP.ready)), SP(PP, (PP => {
          if (this.closed) PP.close();
          else {
            this.opened = PP, null !== this.size && PP.resize(...this.size);
            for (const [JP, RP] of this.cosmetics) PP.setCosmetic(JP, RP);
            null !== this.armour && PP.setArmour(this.armour), this.still && PP.setStill(!0), this.parked && PP.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var PP, JP;
        return null !== (PP = null === (JP = this.opened) || void 0 === JP ? void 0 : JP.isReady()) && void 0 !== PP && PP
      }
      setCosmetic(PP, JP) {
        var RP;
        this.cosmetics.set(PP, JP), null === (RP = this.opened) || void 0 === RP || RP.setCosmetic(PP, JP)
      }
      setNametag(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.setNametag(PP)
      }
      playEmote(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.playEmote(PP)
      }
      setArmour(PP) {
        var JP;
        this.armour = PP, null === (JP = this.opened) || void 0 === JP || JP.setArmour(PP)
      }
      setParked(PP) {
        var JP;
        this.parked = PP, null === (JP = this.opened) || void 0 === JP || JP.setParked(PP)
      }
      setStill(PP) {
        var JP;
        this.still = PP, null === (JP = this.opened) || void 0 === JP || JP.setStill(PP)
      }
      setOrbit(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.setOrbit(PP)
      }
      resetCamera() {
        var PP;
        null === (PP = this.opened) || void 0 === PP || PP.resetCamera()
      }
      async untilDrawn(PP) {
        var JP;
        await this.ready, await (null === (JP = this.opened) || void 0 === JP ? void 0 : JP.untilDrawn(PP))
      }
      resize() {
        for (var PP, JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        this.size = RP, null === (PP = this.opened) || void 0 === PP || PP.resize(...RP)
      }
      close() {
        var PP;
        this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
      }
    }
    const wP = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(PP) {
        this.host = PP
      }
      setDefaultHost(PP) {
        this.makeDefault = PP
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(PP) {
        return new GP(this.current().openMob(PP))
      }
      openPet(PP) {
        return new GP(this.current().openPet(PP))
      }
      openMobLineup(PP) {
        return new GP(this.current().openMobLineup(PP))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(PP, JP) {
        return new lP(this.current().openCharacter(PP, JP))
      }
    }
  },
  37184: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP.d,
      i: () => AP.e
    });
    var AP = RP(37188);
    class fP {
      constructor(PP) {
        this.load = PP, this.loaded = null, this.loading = null
      }
      run(PP) {
        return null !== this.loaded ? PP(this.loaded) : (this.loading ??= this.load().then((PP => (this.loaded = PP, PP)), (PP => {
          throw this.loading = null, PP
        })), this.loading.then(PP))
      }
    }
    class sP {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(350), RP.e(295), RP.e(312), RP.e(327), RP.e(330), RP.e(101), RP.e(286), RP.e(125), RP.e(301), RP.e(228), RP.e(146), RP.e(100), RP.e(192)]).then((() => RP(45590))))), this.characterScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(181), RP.e(350), RP.e(295), RP.e(312), RP.e(327), RP.e(330), RP.e(101), RP.e(286), RP.e(125), RP.e(301), RP.e(228), RP.e(274), RP.e(146), RP.e(100), RP.e(313), RP.e(190)]).then((() => RP(45700)))))
      }
      openMob(PP) {
        return this.mobScene.run((JP => JP.openMobPreview(PP)))
      }
      openPet(PP) {
        return this.mobScene.run((JP => JP.openPetPreview(PP)))
      }
      openMobLineup(PP) {
        return this.mobScene.run((JP => JP.openMobLineupPreview(PP)))
      }
      openCharacter(PP, JP) {
        return this.characterScene.run((RP => RP.openCharacterPreview(PP, JP)))
      }
    }
    AP.e.setDefaultHost((() => new sP))
  },
  36983: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      f: () => fP
    });
    let AP = null;

    function fP() {
      AP = performance.now()
    }

    function sP() {
      return AP
    }
  },
  37145: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      f: () => fP
    });
    const AP = "bedwarsQuickBuy",
      fP = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);