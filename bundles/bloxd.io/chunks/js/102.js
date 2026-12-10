export const id = 102;
export const ids = [102, 247, 248];
export const modules = {
  37409: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(448),
      ON = eN(37414);

    function VN(NN, nN, eN) {
      const VN = Object.entries(nN).sort(((NN, nN) => nN[1] - NN[1])),
        uN = (0, tN.Lb)(NN);
      uN.push(NN ? "\n\n" : "\n");
      for (const [ON, BN] of VN) {
        var KN, HN, FN;
        const NN = null !== (KN = null === eN || void 0 === eN || null === (HN = eN[ON]) || void 0 === HN ? void 0 : HN.icon) && void 0 !== KN ? KN : `${ON} Enchantment`;
        uN.push({
          icon: NN,
          style: {
            fontSize: "1.5rem"
          }
        }), uN.push({
          str: `${ON} ${null!==(FN=(0,tN.Z)(BN))&&void 0!==FN?FN:BN}\n`
        })
      }
      uN.push({
        str: "\n"
      });
      for (const [tN, BN] of VN) {
        var fN, rN, dN, LN;
        const NN = null !== (fN = null === eN || void 0 === eN || null === (rN = eN[tN]) || void 0 === rN ? void 0 : rN.icon) && void 0 !== fN ? fN : `${tN} Enchantment`,
          nN = null !== (dN = null === eN || void 0 === eN || null === (LN = eN[tN]) || void 0 === LN ? void 0 : LN.description) && void 0 !== dN ? dN : (0, ON.k)(tN);
        uN.push({
          icon: NN,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), uN.push({
          str: nN,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), uN.push({
          str: "\n"
        })
      }
      return uN
    }
  },
  37419: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN,
      d: () => RN,
      h: () => TN,
      j: () => HN,
      k: () => hN,
      o: () => fN,
      r: () => dN,
      s: () => jN,
      t: () => rN
    });
    var tN = eN(435),
      ON = eN(742),
      VN = eN(448),
      uN = eN(3715),
      KN = eN(37409);

    function HN(NN, nN) {
      var eN;
      let {
        player: tN,
        chestOrCreative: ON
      } = NN;
      var VN;
      return nN < tN.length ? null !== (VN = tN[nN]) && void 0 !== VN ? VN : null : null !== (eN = ON[nN - tN.length]) && void 0 !== eN ? eN : null
    }

    function FN(NN) {
      var nN;
      return null !== (nN = NN.amount) && void 0 !== nN ? nN : 0
    }

    function fN(NN) {
      return 0 === NN.button || void 0 === NN.button
    }

    function rN(NN) {
      return !!NN.shiftKey
    }

    function dN(NN) {
      return "touches" in NN || "touch" === NN.pointerType || "pen" === NN.pointerType
    }
    const LN = new Set,
      BN = 50;

    function jN(NN, nN) {
      var eN;
      const tN = null === (eN = NN[nN]) || void 0 === eN ? void 0 : eN.displayName;
      return (0, ON.G)(tN) ? "string" !== typeof nN ? "" : (!LN.has(nN) && LN.size < BN && (LN.add(nN), console.warn(`No item called "${nN}", so its hover shows the name as given`)), nN) : tN
    }

    function TN(NN, nN, eN) {
      var HN, FN, fN, rN, dN, LN, BN, TN, hN, RN, XN, YN, gN, JN;
      const iN = NN.attributes,
        wN = null !== (HN = null === (FN = nN[NN.name]) || void 0 === FN ? void 0 : FN.rootName) && void 0 !== HN ? HN : NN.name,
        ZN = null !== (fN = null !== (rN = iN.customDisplayName) && void 0 !== rN ? rN : null === (dN = nN[NN.name]) || void 0 === dN ? void 0 : dN.displayName) && void 0 !== fN ? fN : jN(nN, wN);
      let bN = ZN;
      const GN = null === (LN = iN.customAttributes) || void 0 === LN ? void 0 : LN.enchantmentTier;
      GN && (bN = (0, VN.Lb)(ZN, {
        colour: VN.Cb[GN]
      }));
      const sN = null !== (BN = null !== (TN = null !== (hN = function(NN, nN) {
        var eN;
        if (void 0 === NN || null !== (eN = nN.customAttributes) && void 0 !== eN && eN.author) return NN;
        const ON = (0, tN.jc)(NN);
        return ON.every((NN => "string" === typeof NN)) ? NN : ON.map((NN => "string" === typeof NN ? NN : {
          icon: NN.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(iN.customDescription, iN)) && void 0 !== hN ? hN : null === (RN = nN[NN.name]) || void 0 === RN ? void 0 : RN.description) && void 0 !== TN ? TN : null === (XN = nN[wN]) || void 0 === XN ? void 0 : XN.description) && void 0 !== BN ? BN : "";
      let cN = sN;
      if (null !== (YN = iN.customAttributes) && void 0 !== YN && YN.enchantments) cN = (0, KN.b)(sN, iN.customAttributes.enchantments, iN.customAttributes.enchantmentData);
      else if (eN[wN]) cN = (0, VN.Lb)(sN), cN.push({
        str: "\n"
      }), cN.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (gN = iN.customAttributes) && void 0 !== gN && gN.mobSettings) {
        var oN, yN;
        const NN = iN.customAttributes.mobSettings;
        var CN, MN;
        if (cN = [], (0, ON.G)(iN.customAttributes.health) || (cN.push({
            str: "\n"
          }), cN.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), cN.push({
            str: " "
          }), cN.push({
            str: iN.customAttributes.health.toString()
          }), (0, ON.G)(NN.maxHealth) || (cN.push({
            str: "/"
          }), cN.push({
            str: NN.maxHealth.toString()
          }))), !(0, ON.G)(NN.attackDamage) && NN.attackDamage > 0 && (cN.push({
            str: "\n"
          }), cN.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), cN.push({
            str: " "
          }), cN.push({
            str: NN.attackDamage.toString()
          })), !(0, ON.G)(NN.secondaryAttackDamage) && NN.secondaryAttackDamage > 0 && (cN.push({
            str: "\n"
          }), cN.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), cN.push({
            str: " "
          }), cN.push({
            str: NN.secondaryAttackDamage.toString()
          })), (0, ON.G)(NN.baseRunningSpeed) || (cN.push({
            str: "\n"
          }), cN.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), cN.push({
            str: " "
          }), cN.push({
            str: NN.baseRunningSpeed.toFixed(2)
          })), "Saddled" === NN.metaInfo) cN.push({
          str: "\n"
        }), cN.push({
          str: {
            translationKey: "general:has"
          }
        }), cN.push({
          str: " "
        }), cN.push({
          icon: null !== (CN = null === (MN = NN.tameInfo) || void 0 === MN ? void 0 : MN.saddleItemName) && void 0 !== CN ? CN : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (cN.push({
            str: "\n"
          }), cN.push({
            str: "\n"
          }), NN.petInfo && null !== (oN = NN.tameInfo) && void 0 !== oN && oN.supportsFriendship) {
          const nN = uN.c.getIconsFromFriendshipPoints(NN.petInfo.friendshipPoints);
          for (const NN of nN) cN.push({
            icon: NN,
            style: {
              fontSize: "1.5em"
            }
          });
          cN.push({
            str: "\n"
          });
          const eN = uN.c.getMobHungerLevel(NN.petInfo.lastFedAt);
          for (const NN of uN.c.hungerLevelIcons[eN]) cN.push({
            icon: NN,
            style: {
              fontSize: "1.5em"
            }
          });
          cN.push({
            str: " "
          }), cN.push({
            str: uN.c.hungerLevelTranslations[eN],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (NN.tameInfo && null !== (yN = NN.tameInfo) && void 0 !== yN && yN.supportsFriendship) {
          var DN, pN;
          let nN = null !== (DN = NN.tameInfo.likedFoods) && void 0 !== DN ? DN : [];
          cN.push({
            str: "\n"
          }), cN.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uN.c.feedTextColours[uN.c.MobFoodType.Superliked]
            }
          }), cN.push({
            str: " "
          }), null !== (pN = NN.petInfo) && void 0 !== pN && pN.superlikedFoodKnown ? (cN.push({
            icon: NN.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), nN = nN.filter((nN => nN !== NN.petInfo.superlikedFood))) : cN.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), cN.push({
            str: "\n"
          }), cN.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uN.c.feedTextColours[uN.c.MobFoodType.Liked]
            }
          }), cN.push({
            str: " "
          });
          for (const NN of nN) cN.push({
            icon: NN,
            style: {
              fontSize: "1.5em"
            }
          });
          cN.push({
            str: "\n"
          }), cN.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uN.c.feedTextColours[uN.c.MobFoodType.Neutral]
            }
          }), cN.push({
            str: " "
          });
          for (const eN of null !== (vN = NN.tameInfo.neutralFoods) && void 0 !== vN ? vN : []) {
            var vN;
            cN.push({
              icon: eN,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          cN.push({
            str: "\n"
          }), cN.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: uN.c.feedTextColours[uN.c.MobFoodType.Disliked]
            }
          }), cN.push({
            str: " "
          });
          for (const eN of null !== (IN = NN.tameInfo.dislikedFoods) && void 0 !== IN ? IN : []) {
            var IN;
            cN.push({
              icon: eN,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        cN.length > 0 ? (cN.shift(), cN.unshift(...(0, VN.Lb)(sN))) : cN = (0, VN.Lb)(sN)
      }
      return {
        name: bN,
        desc: cN,
        fontStyle: null !== (JN = iN.customAttributes) && void 0 !== JN && JN.author ? "italic" : "normal"
      }
    }

    function hN(NN, nN, eN, tN) {
      const ON = HN(NN, eN),
        VN = HN(NN, tN);
      if (!ON) return !1;
      const uN = nN[ON.name].armourReduction,
        KN = nN[VN.name].armourReduction;
      if (KN === uN) {
        var FN, fN, rN, dN;
        const NN = null !== (FN = null === (fN = ON.attributes.customAttributes) || void 0 === fN ? void 0 : fN.enchantmentTier) && void 0 !== FN ? FN : "Tier 0",
          nN = null !== (rN = null === (dN = VN.attributes.customAttributes) || void 0 === dN ? void 0 : dN.enchantmentTier) && void 0 !== rN ? rN : "Tier 0";
        return parseInt(NN.replace("Tier ", "")) >= parseInt(nN.replace("Tier ", ""))
      }
      return uN > KN
    }

    function RN(NN) {
      let nN;
      if ("number" === typeof NN) {
        const eN = document.querySelector(`[data-inven-idx="${NN}"]`);
        if (!eN) return null;
        nN = eN.getBoundingClientRect()
      } else nN = NN.getBoundingClientRect();
      return {
        x: nN.left + nN.width / 2,
        y: nN.top + nN.height / 2
      }
    }
  },
  37289: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => dN,
      f: () => LN,
      h: () => BN
    });
    var tN = eN(77),
      ON = eN(37296),
      VN = eN(1635),
      uN = eN(6488),
      KN = eN(3950),
      HN = eN(125),
      FN = eN(2502),
      fN = eN(1811),
      rN = eN(1521);

    function dN(NN) {
      let {
        show: nN,
        onClose: eN
      } = NN;
      const {
        requestedGameNameWithVariation: tN,
        lobbyName: ON,
        shownLobbyName: VN
      } = (0, FN.k)("connectedGame"), dN = (0, KN.e)(tN, ON, !1);
      return HN.featureFlags.canUseInviteLinks && (0, rN.jsx)(uN.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: nN,
        close: eN,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, rN.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, rN.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, rN.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, rN.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === dN ? (0, rN.jsx)(fN.c, {}) : dN, (0, rN.jsx)("br", {}), "Lobby Name: ", VN, (0, rN.jsx)("br", {}), (0, rN.jsx)("br", {}), (0, rN.jsx)("br", {}), (0, rN.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, rN.jsx)(LN, {})]
        })
      })
    }

    function LN() {
      var NN;
      const nN = null !== (NN = BN(HN.featureFlags.canUseInviteLinks)) && void 0 !== NN ? NN : "Loading Link...";
      return HN.featureFlags.canUseInviteLinks && (0, rN.jsx)(ON.d, {
        text: nN
      })
    }

    function BN(NN) {
      const [nN, eN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        if (!NN) return;
        let nN = !0;
        return (0, VN.v)().then((NN => {
          nN && eN(NN)
        })).catch((NN => {
          console.error("Failed to get invite link:", NN)
        })), () => {
          nN = !1
        }
      }), [NN]), nN
    }
  },
  37384: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(2502),
      KN = eN(1521);

    function HN(NN) {
      const nN = Math.floor(NN / 3600),
        eN = Math.floor(NN % 3600 / 60),
        tN = Math.floor(NN % 60),
        ON = `${eN.toString().padStart(2,"0")}:${tN.toString().padStart(2,"0")}`;
      return nN > 0 ? `${nN}:${ON}` : ON
    }
    const FN = (0, tN.memo)((function(NN) {
      let {
        className: nN
      } = NN;
      const {
        recording: eN,
        seconds: tN
      } = (0, uN.k)("replayRecorder");
      return eN ? (0, KN.jsxs)("div", {
        className: VN()("RecordingIndicator", nN),
        "data-camera-keeper": "",
        children: [(0, KN.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, KN.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, KN.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: HN(tN)
        })]
      }) : null
    }))
  },
  37533: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1521);
    const uN = 21,
      KN = 2 * Math.PI * uN;

    function HN(NN) {
      let {
        tier: nN,
        state: eN,
        progress: tN,
        size: HN = "large"
      } = NN;
      const FN = ON()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === HN,
        SeasonPassTierNodeLarge: "large" === HN,
        SeasonPassTierNodeReached: "reached" === eN,
        SeasonPassTierNodeEarning: "earning" === eN
      });
      if ("earning" !== eN || "large" === HN) return (0, VN.jsx)("span", {
        className: FN,
        children: (0, VN.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: nN
        })
      });
      const fN = Math.max(0, Math.min(1, tN));
      return (0, VN.jsxs)("span", {
        className: FN,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * fN),
        children: [(0, VN.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, VN.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, VN.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: uN
          }), (0, VN.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: uN,
            strokeDasharray: `${fN*KN} ${KN}`,
            transform: "rotate(-90 28 28)"
          }), (0, VN.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, VN.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: nN
        })]
      })
    }
  },
  37296: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(4955),
      ON = eN(1441),
      VN = eN(4990),
      uN = eN(1797),
      KN = eN(1521);

    function HN(NN) {
      let {
        text: nN,
        shareLabel: eN
      } = NN;
      const {
        t: HN
      } = (0, ON.D)(), [FN, fN] = (0, VN.k)(), rN = void 0 !== eN && (0, VN.e)();
      return (0, KN.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, KN.jsx)("div", {
          className: "CopyTextRowText",
          children: nN
        }), (0, KN.jsx)(uN.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            rN ? (0, VN.i)(nN, {
              useShareSheet: !0,
              onOutcome: NN => {
                "copied" === NN && fN()
              }
            }) : ((0, tN.d)(nN).catch((NN => {
              console.error("Failed to copy text:", NN)
            })), fN())
          },
          disabled: FN,
          children: FN ? HN("general:copied") : rN ? eN : HN("general:copy")
        })]
      })
    }
  },
  37535: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    var tN = eN(77);

    function ON(NN, nN) {
      (0, tN.useLayoutEffect)((() => {
        let nN, eN;
        const tN = requestAnimationFrame((() => {
          eN = setTimeout((() => {
            eN = void 0;
            const tN = NN();
            nN = "function" === typeof tN ? tN : void 0
          }), 0)
        }));
        return () => {
          var NN;
          cancelAnimationFrame(tN), clearTimeout(eN), null === (NN = nN) || void 0 === NN || NN()
        }
      }), nN)
    }
  },
  9073: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(77),
      ON = eN(40);

    function VN(NN, nN) {
      var eN;
      const [VN, uN] = (0, tN.useState)(null !== (eN = ON.h.getItem(NN)) && void 0 !== eN ? eN : nN);
      return [VN, nN => {
        ON.h.setItem(NN, nN), uN(nN)
      }]
    }
  },
  37453: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      f: () => rN
    });
    var tN = eN(11578),
      ON = eN(27),
      VN = eN(1791),
      uN = eN(37431),
      KN = eN(37449);
    const HN = "bedwarsShopKey";
    let FN = null;

    function fN(NN, nN) {
      const eN = (0, KN.q)(NN, (NN => (0, uN.h)(nN, NN, (0, tN.c)(NN, null))));
      JSON.stringify(eN) !== JSON.stringify(FN) && (FN = eN, ON.k.dr(HN, eN, !0))
    }

    function rN() {
      return (0, VN.f)(HN, FN)
    }
  },
  37449: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      d: () => VN,
      g: () => HN,
      h: () => LN,
      k: () => FN,
      l: () => KN,
      n: () => BN,
      q: () => TN,
      u: () => dN,
      w: () => rN
    });
    var tN = eN(37451),
      ON = eN(37431);
    const VN = {
        columns: 6,
        maxRows: 3
      },
      uN = {
        columns: 4,
        maxRows: 4
      };

    function KN(NN) {
      return Object.keys(NN).some((nN => !!NN[nN].bedwars))
    }

    function HN(NN) {
      const nN = [],
        eN = [];
      for (const tN of (0, ON.t)(NN)) {
        const ON = NN[tN].bedwars;
        ON ? nN.push({
          categoryKey: tN,
          tab: ON.tab
        }) : eN.push({
          categoryKey: tN,
          tab: null
        })
      }
      return [...nN, ...eN]
    }

    function FN(NN) {
      return HN(NN).map((NN => {
        let {
          categoryKey: nN
        } = NN;
        return nN
      }))
    }

    function fN(NN, nN) {
      var eN, tN;
      return null !== (eN = null === (tN = HN(NN).find((NN => NN.tab === nN))) || void 0 === tN ? void 0 : tN.categoryKey) && void 0 !== eN ? eN : null
    }

    function rN(NN, nN) {
      const eN = NN.bedwars;
      return null !== eN && void 0 !== eN && eN.lost ? "lost" : !1 === NN.canBuy || null !== eN && void 0 !== eN && eN.tiers && eN.tiers.owned >= eN.tiers.total ? "done" : nN ? "buy" : "short"
    }

    function dN(NN) {
      return (0, ON.t)(NN).filter((nN => {
        var eN;
        return !(null !== (eN = NN[nN].bedwars) && void 0 !== eN && eN.board)
      }))
    }

    function LN(NN) {
      const nN = [];
      for (const ON of tN.d)
        for (const tN in NN) {
          var eN;
          (null === (eN = NN[tN].bedwars) || void 0 === eN ? void 0 : eN.board) === ON && nN.push({
            stat: ON,
            itemKey: tN
          })
        }
      return nN
    }

    function BN(NN, nN) {
      let {
        columns: eN
      } = nN, tN = 1;
      for (const {
          categoryKey: ON,
          tab: VN
        }
        of HN(NN)) {
        if (null === VN) continue;
        const nN = NN[ON].items,
          uN = Math.ceil(dN(nN).length / eN);
        tN = Math.max(tN, LN(nN).length > 0 ? uN + 1 : uN)
      }
      return tN
    }

    function jN(NN, nN) {
      const eN = fN(NN, "quickBuy");
      return null !== eN && Object.values(NN[eN].items).some(nN)
    }

    function TN(NN, nN) {
      if (!KN(NN)) return null;
      const eN = function(NN) {
        return null !== fN(NN, "quickBuy") ? "quickBuy" : null !== fN(NN, "upgrades") ? "upgrades" : null
      }(NN);
      return {
        opens: eN && fN(NN, eN),
        goldDot: jN(NN, nN)
      }
    }
  },
  37310: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      e: () => tN
    });
    const tN = "image/jpeg",
      ON = "jpg"
  },
  37313: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      g: () => FN,
      h: () => fN
    });
    var tN = eN(2103),
      ON = eN(5676),
      VN = eN(125),
      uN = eN(2169),
      KN = eN(37310);

    function HN() {
      return !(0, VN.isMobileApp)() || tN.appBridge.supports("photos")
    }
    async function FN(NN) {
      var nN, eN;
      if ((0, VN.isMobileApp)()) {
        const {
          saved: nN
        } = await tN.appBridge.request("photos.save", {
          data: await (0, ON.f)(NN),
          mimeType: KN.e
        });
        return nN ? "saved" : "denied"
      }
      return (0, VN.isIOS)() && null !== (nN = (eN = navigator).canShare) && void 0 !== nN && nN.call(eN, {
        files: [NN]
      }) ? fN(NN) : ((0, uN.d)(NN, NN.name), "saved")
    }
    async function fN(NN) {
      try {
        return await navigator.share({
          files: [NN]
        }), "shared"
      } catch (nN) {
        if (nN instanceof DOMException && "AbortError" === nN.name) return "HV";
        if (nN instanceof DOMException && "NotAllowedError" === nN.name) return "needsTap";
        throw nN
      }
    }
  },
  37305: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => BN,
      e: () => jN,
      g: () => TN,
      j: () => hN
    });
    var tN = eN(21),
      ON = eN(37270),
      VN = eN(2004),
      uN = eN(37307);
    const KN = 64,
      HN = 8;
    async function FN(NN) {
      try {
        const nN = await createImageBitmap(NN, {
          resizeWidth: KN,
          resizeHeight: KN,
          resizeQuality: "high"
        });
        try {
          const NN = document.createElement("canvas");
          NN.width = KN, NN.height = KN;
          const eN = NN.getContext("2d", {
            willReadFrequently: !0
          });
          return eN.drawImage(nN, 0, 0, KN, KN),
            function(NN) {
              for (let nN = 0; nN < NN.length; nN += 4)
                if (NN[nN] > HN || NN[nN + 1] > HN || NN[nN + 2] > HN) return !1;
              return !0
            }(eN.getImageData(0, 0, KN, KN).data)
        } finally {
          nN.close()
        }
      } catch (nN) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", nN), !1
      }
    }
    var fN = eN(37310);
    const rN = 8294400,
      dN = .92,
      LN = 3;
    class BN extends Error {
      constructor(NN) {
        super(`The photo came out blank ${NN} times`), this.name = "BlankPhotoError"
      }
    }

    function jN() {
      (0, VN.g)(), tN.d.set({
        screenshotMode: !0
      })
    }

    function TN() {
      tN.d.set({
        screenshotMode: !1
      })
    }
    async function hN() {
      const NN = performance.now(),
        nN = await async function(NN, nN) {
          let eN = 0;
          for (; eN < LN;) {
            let ON;
            try {
              ON = await NN()
            } catch (tN) {
              if (0 === eN) throw tN;
              return {
                outcome: "failed",
                error: tN,
                blanks: eN
              }
            }
            if (!await nN(ON)) return {
              outcome: "saved",
              blob: ON,
              blanks: eN
            };
            eN++
          }
          return {
            outcome: "refused",
            blanks: eN
          }
        }((async () => {
          const {
            width: NN,
            height: nN,
            scale: eN
          } = function(NN, nN, eN) {
            const tN = Math.max(1, NN),
              ON = Math.max(1, nN),
              VN = Math.min(Math.max(1, eN), Math.sqrt(rN / (tN * ON)));
            return {
              width: Math.round(tN * VN),
              height: Math.round(ON * VN),
              scale: VN
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await ON.devTools.capturePhoto(NN, nN, {
            scale: eN,
            type: fN.e,
            quality: dN
          })).blob
        }), FN);
      if (nN.blanks > 0) {
        const tN = (0, uN.d)();
        eN.e(353).then((() => eN(45780))).then((eN => {
          let {
            reportBlankPhoto: ON
          } = eN;
          ON(nN.blanks, nN.outcome, NN, tN)
        })).catch((NN => {
          console.warn("Screenshot mode: couldn't report a blank photo", NN)
        }))
      }
      switch (nN.outcome) {
        case "saved":
          return new File([nN.blob], function(NN) {
            const nN = NN => String(NN).padStart(2, "0"),
              eN = `${NN.getFullYear()}${nN(NN.getMonth()+1)}${nN(NN.getDate())}`,
              tN = `${nN(NN.getHours())}${nN(NN.getMinutes())}${nN(NN.getSeconds())}`;
            return `bloxd-${eN}-${tN}.${fN.c}`
          }(new Date), {
            type: fN.e
          });
        case "refused":
          throw new BN(nN.blanks);
        case "failed":
          throw nN.error
      }
    }
  },
  37431: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      h: () => VN,
      l: () => ON,
      p: () => HN,
      t: () => uN
    });
    var tN = eN(742);

    function ON(NN, nN) {
      return !(0, tN.G)(nN) && !(0, tN.G)(NN) && nN in NN
    }

    function VN(NN, nN, eN) {
      var ON, VN;
      return (isNaN(eN) || (0, tN.G)(nN.currency) || !(0, tN.G)(NN) && nN.currency in NN && eN <= NN[nN.currency].amount) && (null === (ON = nN.canBuy) || void 0 === ON || ON) && !(null !== (VN = nN.hidden) && void 0 !== VN && VN)
    }

    function uN(NN) {
      return NN ? Object.keys(NN).sort(((nN, eN) => {
        var tN, ON, VN, uN;
        const KN = (null !== (tN = null === (ON = NN[eN]) || void 0 === ON ? void 0 : ON.sortPriority) && void 0 !== tN ? tN : 0) - (null !== (VN = null === (uN = NN[nN]) || void 0 === uN ? void 0 : uN.sortPriority) && void 0 !== VN ? VN : 0);
        return 0 !== KN ? KN : nN.localeCompare(eN)
      })) : []
    }
    const KN = 3e3,
      HN = "openShopOnCategory"
  },
  37542: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      e: () => KN
    });
    var tN = eN(77),
      ON = eN(7059),
      VN = eN(125),
      uN = eN(2502);

    function KN(NN, nN, eN, uN) {
      (0, tN.useEffect)((() => {
        var tN;
        const KN = (0, ON.d)();
        if (!nN || null === KN || (0, VN.isMobileApp)()) return;
        const HN = null === (tN = NN.current) || void 0 === tN ? void 0 : tN.querySelector(eN);
        return HN ? KN(HN, uN) : void 0
      }), [NN, nN, eN, uN])
    }

    function HN(NN) {
      const nN = (0, tN.useRef)(null);
      return KN(nN, NN, ".InvenBody", (0, uN.g)("inventory", (NN => null !== NN.chest)) ? "chest" : "inventory"), nN
    }
  },
  7059: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;

    function ON(NN) {
      tN = NN
    }

    function VN() {
      return tN
    }
  },
  37495: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    const tN = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ON = {
        ...tN,
        radius: 33,
        target: [0, 3.9, 0]
      },
      VN = {
        player: tN,
        store: ON,
        showcase: {
          ...ON,
          target: [0, 1.9, 0]
        }
      }
  },
  37273: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = new Set(["chunkBorders"])
  },
  37270: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      ALL_DEV_TOOLS: () => uN,
      coreDevTools: () => FN,
      devTools: () => HN
    });
    var tN = eN(1060),
      ON = eN(1542),
      VN = eN(37273);
    const uN = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function KN() {
      const {
        noaDevTools: NN
      } = await eN.e(309).then((() => eN(45772)));
      return NN
    }
    const HN = new class {
        constructor() {
          this.loadHost = KN, this.tools = uN
        }
        setHost(NN) {
          this.tools = null === NN ? uN : NN.tools, this.loadHost = null === NN ? KN : async () => NN
        }
        supports(NN) {
          return this.tools.has(NN)
        }
        async downloadScene(NN, nN) {
          const eN = await this.loadHost();
          await eN.downloadScene(NN, nN)
        }
        async setAmbientLightIntensity(NN) {
          const nN = await this.loadHost();
          await nN.setAmbientLightIntensity(NN)
        }
        async capturePhoto(NN, nN, eN) {
          return (await this.loadHost()).capturePhoto(NN, nN, eN)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      FN = {
        tools: VN.b,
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
    tN.F && HN.setHost(FN), (0, ON.P)((() => {
      HN.setHost(FN)
    }))
  },
  37491: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      f: () => FN
    });
    var tN = eN(1918),
      ON = eN(37495);

    function VN(NN) {
      var nN;
      return {
        ...ON.e.store,
        yaw: ON.e.store.yaw + (null !== (nN = tN.c[NN].previewYaw) && void 0 !== nN ? nN : 0)
      }
    }

    function uN(NN, nN) {
      NN instanceof Promise ? NN.then(nN).catch((NN => {
        console.error("Couldn't open the preview", NN)
      })) : nN(NN)
    }
    class KN {
      constructor(NN) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uN(NN, (NN => {
          this.closed ? NN.close() : (this.opened = NN, null !== this.size && NN.resize(this.size.width, this.size.height), null !== this.view && NN.show(this.view))
        }))
      }
      show(NN) {
        var nN;
        this.view = NN, null === (nN = this.opened) || void 0 === nN || nN.show(NN)
      }
      resize(NN, nN) {
        var eN;
        this.size = {
          width: NN,
          height: nN
        }, null === (eN = this.opened) || void 0 === eN || eN.resize(NN, nN)
      }
      close() {
        var NN;
        this.closed = !0, null === (NN = this.opened) || void 0 === NN || NN.close(), this.opened = null
      }
    }
    class HN {
      constructor(NN) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(NN).then((NN => NN.ready)), uN(NN, (NN => {
          if (this.closed) NN.close();
          else {
            this.opened = NN, null !== this.size && NN.resize(...this.size);
            for (const [nN, eN] of this.cosmetics) NN.setCosmetic(nN, eN);
            null !== this.armour && NN.setArmour(this.armour), this.still && NN.setStill(!0), this.parked && NN.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var NN, nN;
        return null !== (NN = null === (nN = this.opened) || void 0 === nN ? void 0 : nN.isReady()) && void 0 !== NN && NN
      }
      setCosmetic(NN, nN) {
        var eN;
        this.cosmetics.set(NN, nN), null === (eN = this.opened) || void 0 === eN || eN.setCosmetic(NN, nN)
      }
      setNametag(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.setNametag(NN)
      }
      playEmote(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.playEmote(NN)
      }
      setArmour(NN) {
        var nN;
        this.armour = NN, null === (nN = this.opened) || void 0 === nN || nN.setArmour(NN)
      }
      setParked(NN) {
        var nN;
        this.parked = NN, null === (nN = this.opened) || void 0 === nN || nN.setParked(NN)
      }
      setStill(NN) {
        var nN;
        this.still = NN, null === (nN = this.opened) || void 0 === nN || nN.setStill(NN)
      }
      setOrbit(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.setOrbit(NN)
      }
      resetCamera() {
        var NN;
        null === (NN = this.opened) || void 0 === NN || NN.resetCamera()
      }
      async untilDrawn(NN) {
        var nN;
        await this.ready, await (null === (nN = this.opened) || void 0 === nN ? void 0 : nN.untilDrawn(NN))
      }
      resize() {
        for (var NN, nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        this.size = eN, null === (NN = this.opened) || void 0 === NN || NN.resize(...eN)
      }
      close() {
        var NN;
        this.closed = !0, null === (NN = this.opened) || void 0 === NN || NN.close(), this.opened = null
      }
    }
    const FN = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(NN) {
        this.host = NN
      }
      setDefaultHost(NN) {
        this.makeDefault = NN
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(NN) {
        return new KN(this.current().openMob(NN))
      }
      openPet(NN) {
        return new KN(this.current().openPet(NN))
      }
      openMobLineup(NN) {
        return new KN(this.current().openMobLineup(NN))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(NN, nN) {
        return new HN(this.current().openCharacter(NN, nN))
      }
    }
  },
  37488: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN.d,
      c: () => uN,
      g: () => tN.f
    });
    var tN = eN(37491);
    class ON {
      constructor(NN) {
        this.load = NN, this.loaded = null, this.loading = null
      }
      run(NN) {
        return null !== this.loaded ? NN(this.loaded) : (this.loading ??= this.load().then((NN => (this.loaded = NN, NN)), (NN => {
          throw this.loading = null, NN
        })), this.loading.then(NN))
      }
    }
    class VN {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new ON((() => Promise.all([eN.e(94), eN.e(127), eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(98), eN.e(95), eN.e(99), eN.e(326), eN.e(96), eN.e(97), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(325), eN.e(354), eN.e(301), eN.e(316), eN.e(331), eN.e(334), eN.e(101), eN.e(289), eN.e(292), eN.e(125), eN.e(229), eN.e(146), eN.e(100), eN.e(191)]).then((() => eN(45799))))), this.characterScene = new ON((() => Promise.all([eN.e(94), eN.e(127), eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(98), eN.e(95), eN.e(99), eN.e(326), eN.e(96), eN.e(97), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(180), eN.e(325), eN.e(354), eN.e(301), eN.e(316), eN.e(331), eN.e(334), eN.e(101), eN.e(251), eN.e(289), eN.e(292), eN.e(280), eN.e(125), eN.e(229), eN.e(146), eN.e(100), eN.e(317), eN.e(190)]).then((() => eN(45903)))))
      }
      openMob(NN) {
        return this.mobScene.run((nN => nN.openMobPreview(NN)))
      }
      openPet(NN) {
        return this.mobScene.run((nN => nN.openPetPreview(NN)))
      }
      openMobLineup(NN) {
        return this.mobScene.run((nN => nN.openMobLineupPreview(NN)))
      }
      openCharacter(NN, nN) {
        return this.characterScene.run((eN => eN.openCharacterPreview(NN, nN)))
      }
    }

    function uN(NN) {
      return tN.f.openMobLineup(NN)
    }
    tN.f.setDefaultHost((() => new VN))
  },
  37307: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      g: () => ON
    });
    let tN = null;

    function ON() {
      tN = performance.now()
    }

    function VN() {
      return tN
    }
  },
  37451: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      d: () => ON
    });
    const tN = "bedwarsQuickBuy",
      ON = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);