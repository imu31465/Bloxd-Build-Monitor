export const id = 105;
export const ids = [105, 260, 261];
export const modules = {
  37348: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      f: () => xT,
      i: () => YT,
      j: () => rT
    });
    var dT = NT(433),
      yT = NT(37355);

    function rT(TT) {
      return Object.entries(TT).sort(((TT, wT) => wT[1] - TT[1]))
    }

    function xT(TT, wT) {
      var NT, dT;
      return null !== (NT = null === wT || void 0 === wT || null === (dT = wT[TT]) || void 0 === dT ? void 0 : dT.icon) && void 0 !== NT ? NT : `${TT} Enchantment`
    }

    function YT(TT, wT) {
      var NT;
      return `${TT}\xa0${null!==(NT=(0,dT.L)(wT))&&void 0!==NT?NT:wT}`
    }

    function GT(TT, wT, NT) {
      const GT = rT(wT),
        oT = (0, dT.Db)(TT);
      oT.push(TT ? "\n\n" : "\n");
      for (const [dT, yT] of GT) oT.push({
        icon: xT(dT, NT),
        style: {
          fontSize: "1.5rem"
        }
      }), oT.push({
        str: `${YT(dT,yT)}\n`
      });
      oT.push({
        str: "\n"
      });
      for (const [dT, rT] of GT) {
        var VT, hT;
        const TT = xT(dT, NT),
          wT = null !== (VT = null === NT || void 0 === NT || null === (hT = NT[dT]) || void 0 === hT ? void 0 : hT.description) && void 0 !== VT ? VT : (0, yT.h)(dT);
        oT.push({
          icon: TT,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), oT.push({
          str: wT,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), oT.push({
          str: "\n"
        })
      }
      return oT
    }
  },
  37359: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      f: () => AT,
      h: () => RT,
      i: () => GT,
      l: () => ST,
      o: () => VT,
      q: () => mT,
      s: () => FT,
      u: () => hT
    });
    var dT = NT(425),
      yT = NT(727),
      rT = NT(433),
      xT = NT(3768),
      YT = NT(37348);

    function GT(TT, wT) {
      var NT;
      let {
        player: dT,
        chestOrCreative: yT
      } = TT;
      var rT;
      return wT < dT.length ? null !== (rT = dT[wT]) && void 0 !== rT ? rT : null : null !== (NT = yT[wT - dT.length]) && void 0 !== NT ? NT : null
    }

    function oT(TT) {
      var wT;
      return null !== (wT = TT.amount) && void 0 !== wT ? wT : 0
    }

    function VT(TT) {
      return 0 === TT.button || void 0 === TT.button
    }

    function hT(TT) {
      return !!TT.shiftKey
    }

    function mT(TT) {
      return "touches" in TT || "touch" === TT.pointerType || "pen" === TT.pointerType
    }
    const WT = new Set,
      BT = 50;

    function FT(TT, wT) {
      var NT;
      const dT = null === (NT = TT[wT]) || void 0 === NT ? void 0 : NT.displayName;
      return (0, yT.s)(dT) ? "string" !== typeof wT ? "" : (!WT.has(wT) && WT.size < BT && (WT.add(wT), console.warn(`No item called "${wT}", so its hover shows the name as given`)), wT) : dT
    }

    function RT(TT, wT, NT) {
      var GT, oT, VT, hT, mT, WT, BT, RT, ST, AT, DT, MT, uT, fT;
      const kT = TT.attributes,
        XT = null !== (GT = null === (oT = wT[TT.name]) || void 0 === oT ? void 0 : oT.rootName) && void 0 !== GT ? GT : TT.name,
        UT = null !== (VT = null !== (hT = kT.customDisplayName) && void 0 !== hT ? hT : null === (mT = wT[TT.name]) || void 0 === mT ? void 0 : mT.displayName) && void 0 !== VT ? VT : FT(wT, XT);
      let lT = UT;
      const bT = null === (WT = kT.customAttributes) || void 0 === WT ? void 0 : WT.enchantmentTier;
      bT && (lT = (0, rT.Db)(UT, {
        colour: rT.xb[bT]
      }));
      const gT = null !== (BT = null !== (RT = null !== (ST = function(TT, wT) {
        var NT;
        if (void 0 === TT || null !== (NT = wT.customAttributes) && void 0 !== NT && NT.author) return TT;
        const yT = (0, dT.ec)(TT);
        return yT.every((TT => "string" === typeof TT)) ? TT : yT.map((TT => "string" === typeof TT ? TT : {
          icon: TT.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(kT.customDescription, kT)) && void 0 !== ST ? ST : null === (AT = wT[TT.name]) || void 0 === AT ? void 0 : AT.description) && void 0 !== RT ? RT : null === (DT = wT[XT]) || void 0 === DT ? void 0 : DT.description) && void 0 !== BT ? BT : "";
      let eT = gT;
      if (null !== (MT = kT.customAttributes) && void 0 !== MT && MT.enchantments) eT = (0, YT.b)(gT, kT.customAttributes.enchantments, kT.customAttributes.enchantmentData);
      else if (NT[XT]) eT = (0, rT.Db)(gT), eT.push({
        str: "\n"
      }), eT.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (uT = kT.customAttributes) && void 0 !== uT && uT.mobSettings) {
        var LT, ET;
        const TT = kT.customAttributes.mobSettings;
        var iT, cT;
        if (eT = [], (0, yT.s)(kT.customAttributes.health) || (eT.push({
            str: "\n"
          }), eT.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), eT.push({
            str: " "
          }), eT.push({
            str: kT.customAttributes.health.toString()
          }), (0, yT.s)(TT.maxHealth) || (eT.push({
            str: "/"
          }), eT.push({
            str: TT.maxHealth.toString()
          }))), !(0, yT.s)(TT.attackDamage) && TT.attackDamage > 0 && (eT.push({
            str: "\n"
          }), eT.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), eT.push({
            str: " "
          }), eT.push({
            str: TT.attackDamage.toString()
          })), !(0, yT.s)(TT.secondaryAttackDamage) && TT.secondaryAttackDamage > 0 && (eT.push({
            str: "\n"
          }), eT.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), eT.push({
            str: " "
          }), eT.push({
            str: TT.secondaryAttackDamage.toString()
          })), (0, yT.s)(TT.baseRunningSpeed) || (eT.push({
            str: "\n"
          }), eT.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), eT.push({
            str: " "
          }), eT.push({
            str: TT.baseRunningSpeed.toFixed(2)
          })), "Saddled" === TT.metaInfo) eT.push({
          str: "\n"
        }), eT.push({
          str: {
            translationKey: "general:has"
          }
        }), eT.push({
          str: " "
        }), eT.push({
          icon: null !== (iT = null === (cT = TT.tameInfo) || void 0 === cT ? void 0 : cT.saddleItemName) && void 0 !== iT ? iT : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (eT.push({
            str: "\n"
          }), eT.push({
            str: "\n"
          }), TT.petInfo && null !== (LT = TT.tameInfo) && void 0 !== LT && LT.supportsFriendship) {
          const wT = xT.d.getIconsFromFriendshipPoints(TT.petInfo.friendshipPoints);
          for (const TT of wT) eT.push({
            icon: TT,
            style: {
              fontSize: "1.5em"
            }
          });
          eT.push({
            str: "\n"
          });
          const NT = xT.d.getMobHungerLevel(TT.petInfo.lastFedAt);
          for (const TT of xT.d.hungerLevelIcons[NT]) eT.push({
            icon: TT,
            style: {
              fontSize: "1.5em"
            }
          });
          eT.push({
            str: " "
          }), eT.push({
            str: xT.d.hungerLevelTranslations[NT],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (TT.tameInfo && null !== (ET = TT.tameInfo) && void 0 !== ET && ET.supportsFriendship) {
          var KT, jT;
          let wT = null !== (KT = TT.tameInfo.likedFoods) && void 0 !== KT ? KT : [];
          eT.push({
            str: "\n"
          }), eT.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: xT.d.feedTextColours[xT.d.MobFoodType.Superliked]
            }
          }), eT.push({
            str: " "
          }), null !== (jT = TT.petInfo) && void 0 !== jT && jT.superlikedFoodKnown ? (eT.push({
            icon: TT.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), wT = wT.filter((wT => wT !== TT.petInfo.superlikedFood))) : eT.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), eT.push({
            str: "\n"
          }), eT.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: xT.d.feedTextColours[xT.d.MobFoodType.Liked]
            }
          }), eT.push({
            str: " "
          });
          for (const TT of wT) eT.push({
            icon: TT,
            style: {
              fontSize: "1.5em"
            }
          });
          eT.push({
            str: "\n"
          }), eT.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: xT.d.feedTextColours[xT.d.MobFoodType.Neutral]
            }
          }), eT.push({
            str: " "
          });
          for (const NT of null !== (PT = TT.tameInfo.neutralFoods) && void 0 !== PT ? PT : []) {
            var PT;
            eT.push({
              icon: NT,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          eT.push({
            str: "\n"
          }), eT.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: xT.d.feedTextColours[xT.d.MobFoodType.Disliked]
            }
          }), eT.push({
            str: " "
          });
          for (const NT of null !== (qT = TT.tameInfo.dislikedFoods) && void 0 !== qT ? qT : []) {
            var qT;
            eT.push({
              icon: NT,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        eT.length > 0 ? (eT.shift(), eT.unshift(...(0, rT.Db)(gT))) : eT = (0, rT.Db)(gT)
      }
      return {
        name: lT,
        desc: eT,
        fontStyle: null !== (fT = kT.customAttributes) && void 0 !== fT && fT.author ? "italic" : "normal"
      }
    }

    function ST(TT, wT, NT, dT) {
      const yT = GT(TT, NT),
        rT = GT(TT, dT);
      if (!yT) return !1;
      const xT = wT[yT.name].armourReduction,
        YT = wT[rT.name].armourReduction;
      if (YT === xT) {
        var oT, VT, hT, mT;
        const TT = null !== (oT = null === (VT = yT.attributes.customAttributes) || void 0 === VT ? void 0 : VT.enchantmentTier) && void 0 !== oT ? oT : "Tier 0",
          wT = null !== (hT = null === (mT = rT.attributes.customAttributes) || void 0 === mT ? void 0 : mT.enchantmentTier) && void 0 !== hT ? hT : "Tier 0";
        return parseInt(TT.replace("Tier ", "")) >= parseInt(wT.replace("Tier ", ""))
      }
      return xT > YT
    }

    function AT(TT) {
      let wT;
      if ("number" === typeof TT) {
        const NT = document.querySelector(`[data-inven-idx="${TT}"]`);
        if (!NT) return null;
        wT = NT.getBoundingClientRect()
      } else wT = TT.getBoundingClientRect();
      return {
        x: wT.left + wT.width / 2,
        y: wT.top + wT.height / 2
      }
    }
  },
  37216: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => WT,
      f: () => BT,
      g: () => FT
    });
    var dT = NT(1501),
      yT = NT(78),
      rT = NT(37223),
      xT = NT(1693),
      YT = NT(6490),
      GT = NT(4017),
      oT = NT(120),
      VT = NT(2541),
      hT = NT(1842),
      mT = NT(1513);

    function WT(TT) {
      let {
        show: wT,
        onClose: NT
      } = TT;
      const {
        requestedGameNameWithVariation: yT,
        lobbyName: rT,
        shownLobbyName: xT
      } = (0, VT.m)("connectedGame"), WT = (0, GT.e)(yT, rT, !1);
      return oT.featureFlags.canUseInviteLinks && (0, mT.jsx)(YT.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: wT,
        close: NT,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, mT.jsxs)(dT.d, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, mT.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, mT.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, mT.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === WT ? (0, mT.jsx)(hT.b, {}) : WT, (0, mT.jsx)("br", {}), "Lobby Name: ", xT, (0, mT.jsx)("br", {}), (0, mT.jsx)("br", {}), (0, mT.jsx)("br", {}), (0, mT.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, mT.jsx)(BT, {})]
        })
      })
    }

    function BT() {
      var TT;
      const wT = null !== (TT = FT(oT.featureFlags.canUseInviteLinks)) && void 0 !== TT ? TT : "Loading Link...";
      return oT.featureFlags.canUseInviteLinks && (0, mT.jsx)(rT.d, {
        text: wT
      })
    }

    function FT(TT) {
      const [wT, NT] = (0, yT.useState)(null);
      return (0, yT.useEffect)((() => {
        if (!TT) return;
        let wT = !0;
        return (0, xT.w)().then((TT => {
          wT && NT(TT)
        })).catch((TT => {
          console.error("Failed to get invite link:", TT)
        })), () => {
          wT = !1
        }
      }), [TT]), wT
    }
  },
  37330: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(2541),
      YT = NT(1513);

    function GT(TT) {
      const wT = Math.floor(TT / 3600),
        NT = Math.floor(TT % 3600 / 60),
        dT = Math.floor(TT % 60),
        yT = `${NT.toString().padStart(2,"0")}:${dT.toString().padStart(2,"0")}`;
      return wT > 0 ? `${wT}:${yT}` : yT
    }
    const oT = (0, dT.memo)((function(TT) {
      let {
        className: wT
      } = TT;
      const {
        recording: NT,
        seconds: dT
      } = (0, xT.m)("replayRecorder");
      return NT ? (0, YT.jsxs)("div", {
        className: rT()("RecordingIndicator", wT),
        "data-camera-keeper": "",
        children: [(0, YT.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, YT.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, YT.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: GT(dT)
        })]
      }) : null
    }))
  },
  37493: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1513);
    const xT = 21,
      YT = 2 * Math.PI * xT;

    function GT(TT) {
      let {
        tier: wT,
        state: NT,
        progress: dT,
        size: GT = "large"
      } = TT;
      const oT = yT()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === GT,
        SeasonPassTierNodeLarge: "large" === GT,
        SeasonPassTierNodeReached: "reached" === NT,
        SeasonPassTierNodeEarning: "earning" === NT
      });
      if ("earning" !== NT || "large" === GT) return (0, rT.jsx)("span", {
        className: oT,
        children: (0, rT.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: wT
        })
      });
      const VT = Math.max(0, Math.min(1, dT));
      return (0, rT.jsxs)("span", {
        className: oT,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * VT),
        children: [(0, rT.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, rT.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, rT.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: xT
          }), (0, rT.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: xT,
            strokeDasharray: `${VT*YT} ${YT}`,
            transform: "rotate(-90 28 28)"
          }), (0, rT.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, rT.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: wT
        })]
      })
    }
  },
  37223: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT
    });
    var dT = NT(5037),
      yT = NT(1414),
      rT = NT(5072),
      xT = NT(1828),
      YT = NT(1513);

    function GT(TT) {
      let {
        text: wT,
        shareLabel: NT
      } = TT;
      const {
        t: GT
      } = (0, yT.G)(), [oT, VT] = (0, rT.i)(), hT = void 0 !== NT && (0, rT.e)();
      return (0, YT.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, YT.jsx)("div", {
          className: "CopyTextRowText",
          children: wT
        }), (0, YT.jsx)(xT.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            hT ? (0, rT.h)(wT, {
              useShareSheet: !0,
              onOutcome: TT => {
                "copied" === TT && VT()
              }
            }) : ((0, dT.g)(wT).catch((TT => {
              console.error("Failed to copy text:", TT)
            })), VT())
          },
          disabled: oT,
          children: oT ? GT("general:copied") : hT ? NT : GT("general:copy")
        })]
      })
    }
  },
  8997: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    var dT = NT(78),
      yT = NT(46);

    function rT(TT, wT) {
      var NT;
      const [rT, xT] = (0, dT.useState)(null !== (NT = yT.i.getItem(TT)) && void 0 !== NT ? NT : wT);
      return [rT, wT => {
        yT.i.setItem(TT, wT), xT(wT)
      }]
    }
  },
  37384: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => VT,
      e: () => hT
    });
    var dT = NT(11462),
      yT = NT(32),
      rT = NT(1826),
      xT = NT(37365),
      YT = NT(37377);
    const GT = "bedwarsShopKey";
    let oT = null;

    function VT(TT, wT) {
      const NT = (0, YT.J)(TT, (TT => (0, xT.g)(wT, TT, (0, dT.d)(TT, null))));
      JSON.stringify(NT) !== JSON.stringify(oT) && (oT = NT, yT.h.Xh(GT, NT, !0))
    }

    function hT() {
      return (0, rT.j)(GT, oT)
    }
  },
  37377: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => kT,
      F: () => RT,
      J: () => lT,
      L: () => MT,
      N: () => DT,
      O: () => ST,
      e: () => FT,
      i: () => GT,
      k: () => hT,
      o: () => uT,
      s: () => mT,
      t: () => AT,
      x: () => VT,
      y: () => oT
    });
    var dT = NT(37381),
      yT = NT(37365),
      rT = NT(1332);
    const xT = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      YT = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function GT(TT, wT) {
      return (0, rT.k)(TT, wT) ? "upright" : (0, rT.g)(TT, wT) ? "phone" : "wide"
    }

    function oT(TT) {
      return null === TT || "recycle" === TT
    }

    function VT(TT) {
      return Object.keys(TT).some((wT => !!TT[wT].bedwars))
    }

    function hT(TT) {
      const wT = [],
        NT = [];
      for (const dT of (0, yT.m)(TT)) {
        const yT = TT[dT].bedwars;
        yT ? wT.push({
          categoryKey: dT,
          tab: yT.tab
        }) : NT.push({
          categoryKey: dT,
          tab: null
        })
      }
      return [...wT, ...NT]
    }

    function mT(TT) {
      return hT(TT).map((TT => {
        let {
          categoryKey: wT
        } = TT;
        return wT
      }))
    }

    function WT(TT, wT) {
      var NT, dT;
      return null !== (NT = null === (dT = hT(TT).find((TT => {
        let {
          tab: NT
        } = TT;
        return wT(NT)
      }))) || void 0 === dT ? void 0 : dT.categoryKey) && void 0 !== NT ? NT : null
    }

    function BT(TT) {
      for (const NT in TT) {
        var wT;
        const dT = null === (wT = TT[NT].bedwars) || void 0 === wT ? void 0 : wT.grid;
        if (dT) return dT
      }
      return null
    }

    function FT(TT, wT) {
      const NT = BT(TT);
      return NT ? "upright" === wT ? {
        ...YT,
        columns: NT.uprightColumns,
        fullTiles: !0
      } : "phone" === wT ? {
        columns: NT.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...xT,
        columns: NT.columns
      } : "upright" === wT ? YT : xT
    }

    function RT(TT, wT) {
      const NT = function(TT, wT) {
        let {
          columns: NT
        } = wT, dT = 1;
        for (const {
            categoryKey: yT,
            tab: rT
          }
          of hT(TT)) {
          if (oT(rT)) continue;
          const wT = TT[yT].items,
            xT = Math.ceil(MT(wT).length / NT);
          dT = Math.max(dT, uT(wT).length > 0 ? xT + 1 : xT)
        }
        return dT
      }(TT, wT);
      return BT(TT) ? {
        rows: wT.maxRows,
        scrolls: wT.fullTiles || NT > wT.maxRows
      } : {
        rows: Math.min(wT.maxRows, NT),
        scrolls: NT > wT.maxRows
      }
    }

    function ST(TT, wT, NT) {
      var dT;
      const yT = BT(TT);
      return "upright" === NT && yT && null !== (dT = TT[wT].bedwars) && void 0 !== dT && dT.transposeUpright ? yT.columns : null
    }

    function AT(TT) {
      return Object.values(TT).some((TT => {
        var wT;
        return void 0 !== (null === (wT = TT.bedwars) || void 0 === wT ? void 0 : wT.chipIn)
      }))
    }

    function DT(TT, wT) {
      const NT = TT.bedwars;
      return null !== NT && void 0 !== NT && NT.lost ? "lost" : !1 === TT.canBuy || null !== NT && void 0 !== NT && NT.tiers && NT.tiers.owned >= NT.tiers.total ? "done" : wT ? "buy" : "short"
    }

    function MT(TT) {
      return (0, yT.m)(TT).filter((wT => {
        var NT;
        return !(null !== (NT = TT[wT].bedwars) && void 0 !== NT && NT.board)
      }))
    }

    function uT(TT) {
      const wT = [];
      for (const yT of dT.d)
        for (const dT in TT) {
          var NT;
          (null === (NT = TT[dT].bedwars) || void 0 === NT ? void 0 : NT.board) === yT && wT.push({
            stat: yT,
            itemKey: dT
          })
        }
      return wT
    }
    const fT = ["quickBuy", "luckyBlocks"];

    function kT(TT) {
      return null !== TT && fT.includes(TT)
    }

    function XT(TT) {
      var wT;
      return null !== (wT = WT(TT, kT)) && void 0 !== wT ? wT : WT(TT, (TT => "upgrades" === TT))
    }

    function UT(TT, wT) {
      const NT = WT(TT, kT);
      return null !== NT && Object.values(TT[NT].items).some(wT)
    }

    function lT(TT, wT) {
      return VT(TT) ? {
        opens: XT(TT),
        goldDot: UT(TT, wT)
      } : null
    }
  },
  37234: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      h: () => dT
    });
    const dT = "image/jpeg",
      yT = "jpg"
  },
  37242: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      e: () => oT,
      f: () => VT
    });
    var dT = NT(2164),
      yT = NT(5755),
      rT = NT(120),
      xT = NT(2242),
      YT = NT(37234);

    function GT() {
      return !(0, rT.isMobileApp)() || dT.appBridge.supports("photos")
    }
    async function oT(TT) {
      var wT, NT;
      if ((0, rT.isMobileApp)()) {
        const {
          saved: wT
        } = await dT.appBridge.request("photos.save", {
          data: await (0, yT.f)(TT),
          mimeType: YT.h
        });
        return wT ? "saved" : "denied"
      }
      return (0, rT.isIOS)() && null !== (wT = (NT = navigator).canShare) && void 0 !== wT && wT.call(NT, {
        files: [TT]
      }) ? VT(TT) : ((0, xT.d)(TT, TT.name), "saved")
    }
    async function VT(TT) {
      try {
        return await navigator.share({
          files: [TT]
        }), "shared"
      } catch (wT) {
        if (wT instanceof DOMException && "AbortError" === wT.name) return "Vd";
        if (wT instanceof DOMException && "NotAllowedError" === wT.name) return "needsTap";
        throw wT
      }
    }
  },
  37228: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => BT,
      e: () => FT,
      f: () => RT,
      j: () => ST
    });
    var dT = NT(26),
      yT = NT(37190),
      rT = NT(2026),
      xT = NT(11534);
    const YT = 64,
      GT = 8;
    async function oT(TT) {
      try {
        const wT = await createImageBitmap(TT, {
          resizeWidth: YT,
          resizeHeight: YT,
          resizeQuality: "high"
        });
        try {
          const TT = document.createElement("canvas");
          TT.width = YT, TT.height = YT;
          const NT = TT.getContext("2d", {
            willReadFrequently: !0
          });
          return NT.drawImage(wT, 0, 0, YT, YT),
            function(TT) {
              for (let wT = 0; wT < TT.length; wT += 4)
                if (TT[wT] > GT || TT[wT + 1] > GT || TT[wT + 2] > GT) return !1;
              return !0
            }(NT.getImageData(0, 0, YT, YT).data)
        } finally {
          wT.close()
        }
      } catch (wT) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", wT), !1
      }
    }
    var VT = NT(37234);
    const hT = 8294400,
      mT = .92,
      WT = 3;
    class BT extends Error {
      constructor(TT) {
        super(`The photo came out blank ${TT} times`), this.name = "BlankPhotoError"
      }
    }

    function FT() {
      (0, rT.i)(), dT.b.set({
        screenshotMode: !0
      })
    }

    function RT() {
      dT.b.set({
        screenshotMode: !1
      })
    }
    async function ST() {
      const TT = performance.now(),
        wT = await async function(TT, wT) {
          let NT = 0;
          for (; NT < WT;) {
            let yT;
            try {
              yT = await TT()
            } catch (dT) {
              if (0 === NT) throw dT;
              return {
                outcome: "failed",
                error: dT,
                blanks: NT
              }
            }
            if (!await wT(yT)) return {
              outcome: "saved",
              blob: yT,
              blanks: NT
            };
            NT++
          }
          return {
            outcome: "refused",
            blanks: NT
          }
        }((async () => {
          const {
            width: TT,
            height: wT,
            scale: NT
          } = function(TT, wT, NT) {
            const dT = Math.max(1, TT),
              yT = Math.max(1, wT),
              rT = Math.min(Math.max(1, NT), Math.sqrt(hT / (dT * yT)));
            return {
              width: Math.round(dT * rT),
              height: Math.round(yT * rT),
              scale: rT
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await yT.devTools.capturePhoto(TT, wT, {
            scale: NT,
            type: VT.h,
            quality: mT
          })).blob
        }), oT);
      if (wT.blanks > 0) {
        const dT = (0, xT.e)();
        NT.e(330).then((() => NT(42379))).then((NT => {
          let {
            reportBlankPhoto: yT
          } = NT;
          yT(wT.blanks, wT.outcome, TT, dT)
        })).catch((TT => {
          console.warn("Screenshot mode: couldn't report a blank photo", TT)
        }))
      }
      switch (wT.outcome) {
        case "saved":
          return new File([wT.blob], function(TT) {
            const wT = TT => String(TT).padStart(2, "0"),
              NT = `${TT.getFullYear()}${wT(TT.getMonth()+1)}${wT(TT.getDate())}`,
              dT = `${wT(TT.getHours())}${wT(TT.getMinutes())}${wT(TT.getSeconds())}`;
            return `bloxd-${NT}-${dT}.${VT.e}`
          }(new Date), {
            type: VT.h
          });
        case "refused":
          throw new BT(wT.blanks);
        case "failed":
          throw wT.error
      }
    }
  },
  37365: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT,
      g: () => rT,
      h: () => yT,
      k: () => GT,
      m: () => xT
    });
    var dT = NT(727);

    function yT(TT, wT) {
      return !(0, dT.s)(wT) && !(0, dT.s)(TT) && wT in TT
    }

    function rT(TT, wT, NT) {
      var yT, rT;
      return (isNaN(NT) || (0, dT.s)(wT.currency) || !(0, dT.s)(TT) && wT.currency in TT && NT <= TT[wT.currency].amount) && (null === (yT = wT.canBuy) || void 0 === yT || yT) && !(null !== (rT = wT.hidden) && void 0 !== rT && rT)
    }

    function xT(TT) {
      return TT ? Object.keys(TT).sort(((wT, NT) => {
        var dT, yT, rT, xT;
        const YT = (null !== (dT = null === (yT = TT[NT]) || void 0 === yT ? void 0 : yT.sortPriority) && void 0 !== dT ? dT : 0) - (null !== (rT = null === (xT = TT[wT]) || void 0 === xT ? void 0 : xT.sortPriority) && void 0 !== rT ? rT : 0);
        return 0 !== YT ? YT : wT.localeCompare(NT)
      })) : []
    }
    const YT = 3e3,
      GT = "openShopOnCategory"
  },
  37512: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      g: () => YT
    });
    var dT = NT(78),
      yT = NT(7109),
      rT = NT(120),
      xT = NT(2541);

    function YT(TT, wT, NT, xT) {
      (0, dT.useEffect)((() => {
        var dT;
        const YT = (0, yT.c)();
        if (!wT || null === YT || (0, rT.isMobileApp)()) return;
        const GT = null === (dT = TT.current) || void 0 === dT ? void 0 : dT.querySelector(NT);
        return GT ? YT(GT, xT) : void 0
      }), [TT, wT, NT, xT])
    }

    function GT(TT) {
      const wT = (0, dT.useRef)(null);
      return YT(wT, TT, ".InvenBody", (0, xT.i)("inventory", (TT => null !== TT.chest)) ? "chest" : "inventory"), wT
    }
  },
  7109: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      g: () => yT
    });
    let dT = null;

    function yT(TT) {
      dT = TT
    }

    function rT() {
      return dT
    }
  },
  37431: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    const dT = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      yT = {
        ...dT,
        radius: 33,
        target: [0, 3.9, 0]
      },
      rT = {
        player: dT,
        store: yT,
        showcase: {
          ...yT,
          target: [0, 1.9, 0]
        }
      }
  },
  37196: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = new Set(["chunkBorders"])
  },
  37190: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      coreDevTools: () => yT,
      devTools: () => rT
    });
    var dT = NT(1553);
    const yT = {
      tools: NT(37196).d,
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
    const rT = new class {
      constructor() {
        this.host = yT
      }
      setHost(TT) {
        this.host = null !== TT && void 0 !== TT ? TT : yT
      }
      supports(TT) {
        return this.host.tools.has(TT)
      }
      downloadScene(TT, wT) {
        return this.host.downloadScene(TT, wT)
      }
      setAmbientLightIntensity(TT) {
        return this.host.setAmbientLightIntensity(TT)
      }
      capturePhoto(TT, wT, NT) {
        return this.host.capturePhoto(TT, wT, NT)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, dT.U)((() => {
      rT.setHost(yT)
    }))
  },
  37422: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      g: () => oT
    });
    var dT = NT(1944),
      yT = NT(37431);

    function rT(TT) {
      var wT;
      return {
        ...yT.c.store,
        yaw: yT.c.store.yaw + (null !== (wT = dT.c[TT].previewYaw) && void 0 !== wT ? wT : 0)
      }
    }

    function xT(TT, wT) {
      TT instanceof Promise ? TT.then(wT).catch((TT => {
        console.error("Couldn't open the preview", TT)
      })) : wT(TT)
    }
    class YT {
      constructor(TT) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xT(TT, (TT => {
          this.closed ? TT.close() : (this.opened = TT, null !== this.size && TT.resize(this.size.width, this.size.height), null !== this.view && TT.show(this.view))
        }))
      }
      show(TT) {
        var wT;
        this.view = TT, null === (wT = this.opened) || void 0 === wT || wT.show(TT)
      }
      resize(TT, wT) {
        var NT;
        this.size = {
          width: TT,
          height: wT
        }, null === (NT = this.opened) || void 0 === NT || NT.resize(TT, wT)
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
      }
    }
    class GT {
      constructor(TT) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(TT).then((TT => TT.ready)), xT(TT, (TT => {
          if (this.closed) TT.close();
          else {
            this.opened = TT, null !== this.size && TT.resize(...this.size);
            for (const [wT, NT] of this.cosmetics) TT.setCosmetic(wT, NT);
            null !== this.armour && TT.setArmour(this.armour), this.still && TT.setStill(!0), this.parked && TT.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var TT, wT;
        return null !== (TT = null === (wT = this.opened) || void 0 === wT ? void 0 : wT.isReady()) && void 0 !== TT && TT
      }
      setCosmetic(TT, wT) {
        var NT;
        this.cosmetics.set(TT, wT), null === (NT = this.opened) || void 0 === NT || NT.setCosmetic(TT, wT)
      }
      setNametag(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.setNametag(TT)
      }
      playEmote(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.playEmote(TT)
      }
      setArmour(TT) {
        var wT;
        this.armour = TT, null === (wT = this.opened) || void 0 === wT || wT.setArmour(TT)
      }
      setParked(TT) {
        var wT;
        this.parked = TT, null === (wT = this.opened) || void 0 === wT || wT.setParked(TT)
      }
      setStill(TT) {
        var wT;
        this.still = TT, null === (wT = this.opened) || void 0 === wT || wT.setStill(TT)
      }
      setOrbit(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.setOrbit(TT)
      }
      resetCamera() {
        var TT;
        null === (TT = this.opened) || void 0 === TT || TT.resetCamera()
      }
      async untilDrawn(TT) {
        var wT;
        await this.ready, await (null === (wT = this.opened) || void 0 === wT ? void 0 : wT.untilDrawn(TT))
      }
      resize() {
        for (var TT, wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        this.size = NT, null === (TT = this.opened) || void 0 === TT || TT.resize(...NT)
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
      }
    }
    const oT = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(TT) {
        this.host = TT
      }
      setDefaultHost(TT) {
        this.makeDefault = TT
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(TT) {
        return new YT(this.current().openMob(TT))
      }
      openPet(TT) {
        return new YT(this.current().openPet(TT))
      }
      openMobLineup(TT) {
        return new YT(this.current().openMobLineup(TT))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(TT, wT) {
        return new GT(this.current().openCharacter(TT, wT))
      }
    }
  },
  37413: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT.c,
      f: () => xT,
      j: () => dT.g
    });
    var dT = NT(37422);
    class yT {
      constructor(TT) {
        this.load = TT, this.loaded = null, this.loading = null
      }
      run(TT) {
        return null !== this.loaded ? TT(this.loaded) : (this.loading ??= this.load().then((TT => (this.loaded = TT, TT)), (TT => {
          throw this.loading = null, TT
        })), this.loading.then(TT))
      }
    }
    class rT {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(130), NT.e(301), NT.e(242), NT.e(154), NT.e(205), NT.e(103), NT.e(332), NT.e(121), NT.e(291)]).then((() => NT(42392))))), this.characterScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(196), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(266), NT.e(130), NT.e(301), NT.e(125), NT.e(242), NT.e(154), NT.e(205), NT.e(103), NT.e(332), NT.e(121), NT.e(203)]).then((() => NT(43332)))))
      }
      openMob(TT) {
        return this.mobScene.run((wT => wT.openMobPreview(TT)))
      }
      openPet(TT) {
        return this.mobScene.run((wT => wT.openPetPreview(TT)))
      }
      openMobLineup(TT) {
        return this.mobScene.run((wT => wT.openMobLineupPreview(TT)))
      }
      openCharacter(TT, wT) {
        return this.characterScene.run((NT => NT.openCharacterPreview(TT, wT)))
      }
    }

    function xT(TT) {
      return dT.g.openMobLineup(TT)
    }
    dT.g.setDefaultHost((() => new rT))
  },
  37381: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      d: () => yT
    });
    const dT = "bedwarsQuickBuy",
      yT = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);