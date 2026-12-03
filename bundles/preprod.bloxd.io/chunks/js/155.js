export const id = 155;
export const ids = [155, 238, 239];
export const modules = {
  36597: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(421),
      QI = sI(36604);

    function TI(II, RI, sI) {
      const TI = Object.entries(RI).sort(((II, RI) => RI[1] - II[1])),
        eI = (0, WI.Hb)(II);
      eI.push(II ? "\n\n" : "\n");
      for (const [QI, JI] of TI) {
        var gI, MI, OI;
        const II = null !== (gI = null === sI || void 0 === sI || null === (MI = sI[QI]) || void 0 === MI ? void 0 : MI.icon) && void 0 !== gI ? gI : `${QI} Enchantment`;
        eI.push({
          icon: II,
          style: {
            fontSize: "1.5rem"
          }
        }), eI.push({
          str: `${QI} ${null!==(OI=(0,WI.Z)(JI))&&void 0!==OI?OI:JI}\n`
        })
      }
      eI.push({
        str: "\n"
      });
      for (const [WI, JI] of TI) {
        var lI, AI, cI, zI;
        const II = null !== (lI = null === sI || void 0 === sI || null === (AI = sI[WI]) || void 0 === AI ? void 0 : AI.icon) && void 0 !== lI ? lI : `${WI} Enchantment`,
          RI = null !== (cI = null === sI || void 0 === sI || null === (zI = sI[WI]) || void 0 === zI ? void 0 : zI.description) && void 0 !== cI ? cI : (0, QI.n)(WI);
        eI.push({
          icon: II,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), eI.push({
          str: RI,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), eI.push({
          str: "\n"
        })
      }
      return eI
    }
  },
  36609: (II, RI, sI) => {
    sI.d(RI, {
      A: () => qI,
      B: () => AI,
      d: () => OI,
      h: () => EI,
      j: () => XI,
      m: () => MI,
      p: () => wI,
      t: () => lI,
      x: () => cI
    });
    var WI = sI(406),
      QI = sI(744),
      TI = sI(421),
      eI = sI(3424),
      gI = sI(36597);

    function MI(II, RI) {
      var sI;
      let {
        player: WI,
        chestOrCreative: QI
      } = II;
      var TI;
      return RI < WI.length ? null !== (TI = WI[RI]) && void 0 !== TI ? TI : null : null !== (sI = QI[RI - WI.length]) && void 0 !== sI ? sI : null
    }

    function OI(II) {
      var RI;
      return null !== (RI = II.amount) && void 0 !== RI ? RI : 0
    }

    function lI(II) {
      return 0 === II.button || void 0 === II.button
    }

    function AI(II) {
      return !!II.shiftKey
    }

    function cI(II) {
      return "touches" in II || "touch" === II.pointerType || "pen" === II.pointerType
    }
    const zI = new Set,
      JI = 50;

    function qI(II, RI) {
      var sI;
      const WI = null === (sI = II[RI]) || void 0 === sI ? void 0 : sI.displayName;
      return (0, QI.L)(WI) ? "string" !== typeof RI ? "" : (!zI.has(RI) && zI.size < JI && (zI.add(RI), console.warn(`No item called "${RI}", so its hover shows the name as given`)), RI) : WI
    }

    function XI(II, RI, sI) {
      var MI, OI, lI, AI, cI, zI, JI, XI, wI, EI, kI, bI, xI, SI;
      const HI = II.attributes,
        pI = null !== (MI = null === (OI = RI[II.name]) || void 0 === OI ? void 0 : OI.rootName) && void 0 !== MI ? MI : II.name,
        vI = null !== (lI = null !== (AI = HI.customDisplayName) && void 0 !== AI ? AI : null === (cI = RI[II.name]) || void 0 === cI ? void 0 : cI.displayName) && void 0 !== lI ? lI : qI(RI, pI);
      let KI = vI;
      const rI = null === (zI = HI.customAttributes) || void 0 === zI ? void 0 : zI.enchantmentTier;
      rI && (KI = (0, TI.Hb)(vI, {
        colour: TI.yb[rI]
      }));
      const dI = null !== (JI = null !== (XI = null !== (wI = function(II, RI) {
        var sI;
        if (void 0 === II || null !== (sI = RI.customAttributes) && void 0 !== sI && sI.author) return II;
        const QI = (0, WI.yc)(II);
        return QI.every((II => "string" === typeof II)) ? II : QI.map((II => "string" === typeof II ? II : {
          icon: II.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(HI.customDescription, HI)) && void 0 !== wI ? wI : null === (EI = RI[II.name]) || void 0 === EI ? void 0 : EI.description) && void 0 !== XI ? XI : null === (kI = RI[pI]) || void 0 === kI ? void 0 : kI.description) && void 0 !== JI ? JI : "";
      let jI = dI;
      if (null !== (bI = HI.customAttributes) && void 0 !== bI && bI.enchantments) jI = (0, gI.d)(dI, HI.customAttributes.enchantments, HI.customAttributes.enchantmentData);
      else if (sI[pI]) jI = (0, TI.Hb)(dI), jI.push({
        str: "\n"
      }), jI.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (xI = HI.customAttributes) && void 0 !== xI && xI.mobSettings) {
        var nI, ZI;
        const II = HI.customAttributes.mobSettings;
        var LI, CI;
        if (jI = [], (0, QI.L)(HI.customAttributes.health) || (jI.push({
            str: "\n"
          }), jI.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), jI.push({
            str: " "
          }), jI.push({
            str: HI.customAttributes.health.toString()
          }), (0, QI.L)(II.maxHealth) || (jI.push({
            str: "/"
          }), jI.push({
            str: II.maxHealth.toString()
          }))), !(0, QI.L)(II.attackDamage) && II.attackDamage > 0 && (jI.push({
            str: "\n"
          }), jI.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), jI.push({
            str: " "
          }), jI.push({
            str: II.attackDamage.toString()
          })), !(0, QI.L)(II.secondaryAttackDamage) && II.secondaryAttackDamage > 0 && (jI.push({
            str: "\n"
          }), jI.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), jI.push({
            str: " "
          }), jI.push({
            str: II.secondaryAttackDamage.toString()
          })), (0, QI.L)(II.baseRunningSpeed) || (jI.push({
            str: "\n"
          }), jI.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), jI.push({
            str: " "
          }), jI.push({
            str: II.baseRunningSpeed.toFixed(2)
          })), "Saddled" === II.metaInfo) jI.push({
          str: "\n"
        }), jI.push({
          str: {
            translationKey: "general:has"
          }
        }), jI.push({
          str: " "
        }), jI.push({
          icon: null !== (LI = null === (CI = II.tameInfo) || void 0 === CI ? void 0 : CI.saddleItemName) && void 0 !== LI ? LI : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (jI.push({
            str: "\n"
          }), jI.push({
            str: "\n"
          }), II.petInfo && null !== (nI = II.tameInfo) && void 0 !== nI && nI.supportsFriendship) {
          const RI = eI.d.getIconsFromFriendshipPoints(II.petInfo.friendshipPoints);
          for (const II of RI) jI.push({
            icon: II,
            style: {
              fontSize: "1.5em"
            }
          });
          jI.push({
            str: "\n"
          });
          const sI = eI.d.getMobHungerLevel(II.petInfo.lastFedAt);
          for (const II of eI.d.hungerLevelIcons[sI]) jI.push({
            icon: II,
            style: {
              fontSize: "1.5em"
            }
          });
          jI.push({
            str: " "
          }), jI.push({
            str: eI.d.hungerLevelTranslations[sI],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (II.tameInfo && null !== (ZI = II.tameInfo) && void 0 !== ZI && ZI.supportsFriendship) {
          var FI, iI;
          let RI = null !== (FI = II.tameInfo.likedFoods) && void 0 !== FI ? FI : [];
          jI.push({
            str: "\n"
          }), jI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: eI.d.feedTextColours[eI.d.MobFoodType.Superliked]
            }
          }), jI.push({
            str: " "
          }), null !== (iI = II.petInfo) && void 0 !== iI && iI.superlikedFoodKnown ? (jI.push({
            icon: II.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), RI = RI.filter((RI => RI !== II.petInfo.superlikedFood))) : jI.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), jI.push({
            str: "\n"
          }), jI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: eI.d.feedTextColours[eI.d.MobFoodType.Liked]
            }
          }), jI.push({
            str: " "
          });
          for (const II of RI) jI.push({
            icon: II,
            style: {
              fontSize: "1.5em"
            }
          });
          jI.push({
            str: "\n"
          }), jI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: eI.d.feedTextColours[eI.d.MobFoodType.Neutral]
            }
          }), jI.push({
            str: " "
          });
          for (const sI of null !== (mI = II.tameInfo.neutralFoods) && void 0 !== mI ? mI : []) {
            var mI;
            jI.push({
              icon: sI,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          jI.push({
            str: "\n"
          }), jI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: eI.d.feedTextColours[eI.d.MobFoodType.Disliked]
            }
          }), jI.push({
            str: " "
          });
          for (const sI of null !== (VI = II.tameInfo.dislikedFoods) && void 0 !== VI ? VI : []) {
            var VI;
            jI.push({
              icon: sI,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        jI.length > 0 ? (jI.shift(), jI.unshift(...(0, TI.Hb)(dI))) : jI = (0, TI.Hb)(dI)
      }
      return {
        name: KI,
        desc: jI,
        fontStyle: null !== (SI = HI.customAttributes) && void 0 !== SI && SI.author ? "italic" : "normal"
      }
    }

    function wI(II, RI, sI, WI) {
      const QI = MI(II, sI),
        TI = MI(II, WI);
      if (!QI) return !1;
      const eI = RI[QI.name].armourReduction,
        gI = RI[TI.name].armourReduction;
      if (gI === eI) {
        var OI, lI, AI, cI;
        const II = null !== (OI = null === (lI = QI.attributes.customAttributes) || void 0 === lI ? void 0 : lI.enchantmentTier) && void 0 !== OI ? OI : "Tier 0",
          RI = null !== (AI = null === (cI = TI.attributes.customAttributes) || void 0 === cI ? void 0 : cI.enchantmentTier) && void 0 !== AI ? AI : "Tier 0";
        return parseInt(II.replace("Tier ", "")) >= parseInt(RI.replace("Tier ", ""))
      }
      return eI > gI
    }

    function EI(II) {
      let RI;
      if ("number" === typeof II) {
        const sI = document.querySelector(`[data-inven-idx="${II}"]`);
        if (!sI) return null;
        RI = sI.getBoundingClientRect()
      } else RI = II.getBoundingClientRect();
      return {
        x: RI.left + RI.width / 2,
        y: RI.top + RI.height / 2
      }
    }
  },
  36472: (II, RI, sI) => {
    sI.d(RI, {
      c: () => XI,
      g: () => wI,
      i: () => EI
    });
    var WI = sI(73),
      QI = sI(5776),
      TI = sI(1468),
      eI = sI(4252),
      gI = sI(1829),
      MI = sI(1575);

    function OI(II) {
      let {
        text: RI
      } = II;
      const {
        t: sI
      } = (0, TI.H)(), [WI, OI] = (0, eI.i)();
      return (0, MI.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, MI.jsx)("div", {
          className: "CopyTextRowText",
          children: RI
        }), (0, MI.jsx)(gI.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, QI.e)(RI).catch((II => {
              console.error("Failed to copy text:", II)
            })), OI()
          },
          disabled: WI,
          children: sI(WI ? "general:copied" : "general:copy")
        })]
      })
    }
    var lI = sI(1672),
      AI = sI(6030),
      cI = sI(3733),
      zI = sI(117),
      JI = sI(2488),
      qI = sI(1845);

    function XI(II) {
      let {
        show: RI,
        onClose: sI
      } = II;
      const {
        requestedGameNameWithVariation: WI,
        lobbyName: QI,
        shownLobbyName: TI
      } = (0, JI.g)("connectedGame"), eI = (0, cI.e)(WI, QI, !1);
      return zI.featureFlags.canUseInviteLinks && (0, MI.jsx)(AI.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: RI,
        close: sI,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, MI.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, MI.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, MI.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, MI.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === eI ? (0, MI.jsx)(qI.b, {}) : eI, (0, MI.jsx)("br", {}), "Lobby Name: ", TI, (0, MI.jsx)("br", {}), (0, MI.jsx)("br", {}), (0, MI.jsx)("br", {}), (0, MI.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, MI.jsx)(wI, {})]
        })
      })
    }

    function wI() {
      var II;
      const RI = null !== (II = EI(zI.featureFlags.canUseInviteLinks)) && void 0 !== II ? II : "Loading Link...";
      return zI.featureFlags.canUseInviteLinks && (0, MI.jsx)(OI, {
        text: RI
      })
    }

    function EI(II) {
      const [RI, sI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        if (!II) return;
        let RI = !0;
        return (0, lI.v)().then((II => {
          RI && sI(II)
        })).catch((II => {
          console.error("Failed to get invite link:", II)
        })), () => {
          RI = !1
        }
      }), [II]), RI
    }
  },
  36573: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(2488),
      gI = sI(1575);

    function MI(II) {
      const RI = Math.floor(II / 3600),
        sI = Math.floor(II % 3600 / 60),
        WI = Math.floor(II % 60),
        QI = `${sI.toString().padStart(2,"0")}:${WI.toString().padStart(2,"0")}`;
      return RI > 0 ? `${RI}:${QI}` : QI
    }
    const OI = (0, WI.memo)((function(II) {
      let {
        className: RI
      } = II;
      const {
        recording: sI,
        clipping: WI,
        seconds: QI
      } = (0, eI.g)("replayRecorder");
      return sI || WI ? (0, gI.jsxs)("div", {
        className: TI()("RecordingIndicator", {
          RecordingIndicatorClipping: !sI
        }, RI),
        "data-camera-keeper": "",
        children: [(0, gI.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, gI.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: sI ? "REC" : "CLIP"
        }), sI && (0, gI.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: MI(QI)
        })]
      }) : null
    }))
  },
  36734: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1575);
    const eI = 21,
      gI = 2 * Math.PI * eI;

    function MI(II) {
      let {
        tier: RI,
        state: sI,
        progress: WI,
        size: MI = "large"
      } = II;
      const OI = QI()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === MI,
        SeasonPassTierNodeLarge: "large" === MI,
        SeasonPassTierNodeReached: "reached" === sI,
        SeasonPassTierNodeEarning: "earning" === sI
      });
      if ("earning" !== sI || "large" === MI) return (0, TI.jsx)("span", {
        className: OI,
        children: (0, TI.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: RI
        })
      });
      const lI = Math.max(0, Math.min(1, WI));
      return (0, TI.jsxs)("span", {
        className: OI,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * lI),
        children: [(0, TI.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, TI.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, TI.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: eI
          }), (0, TI.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: eI,
            strokeDasharray: `${lI*gI} ${gI}`,
            transform: "rotate(-90 28 28)"
          }), (0, TI.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, TI.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: RI
        })]
      })
    }
  },
  8346: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(73),
      QI = sI(43);

    function TI(II, RI) {
      var sI;
      const [TI, eI] = (0, WI.useState)(null !== (sI = QI.j.getItem(II)) && void 0 !== sI ? sI : RI);
      return [TI, RI => {
        QI.j.setItem(II, RI), eI(RI)
      }]
    }
  },
  36638: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      f: () => AI
    });
    var WI = sI(10795),
      QI = sI(35),
      TI = sI(1825),
      eI = sI(36619),
      gI = sI(36636);
    const MI = "bedwarsShopKey";
    let OI = null;

    function lI(II, RI) {
      const sI = (0, gI.x)(II, (II => (0, eI.e)(RI, II, (0, WI.d)(II, null))));
      JSON.stringify(sI) !== JSON.stringify(OI) && (OI = sI, QI.m.QA(MI, sI, !0))
    }

    function AI() {
      return (0, TI.i)(MI, OI)
    }
  },
  36636: (II, RI, sI) => {
    sI.d(RI, {
      h: () => TI,
      d: () => eI,
      l: () => MI,
      n: () => zI,
      p: () => OI,
      q: () => gI,
      t: () => JI,
      x: () => XI,
      A: () => cI,
      E: () => AI
    });
    const WI = ["damage", "protection", "generator"];
    var QI = sI(36619);
    const TI = {
        columns: 6,
        boardRows: 1,
        maxRows: 3
      },
      eI = {
        columns: 4,
        boardRows: 2,
        maxRows: 4
      };

    function gI(II) {
      return Object.keys(II).some((RI => !!II[RI].bedwars))
    }

    function MI(II) {
      const RI = [],
        sI = [];
      for (const WI of (0, QI.j)(II)) {
        const QI = II[WI].bedwars;
        QI ? RI.push({
          categoryKey: WI,
          tab: QI.tab
        }) : sI.push({
          categoryKey: WI,
          tab: null
        })
      }
      return [...RI, ...sI]
    }

    function OI(II) {
      return MI(II).map((II => {
        let {
          categoryKey: RI
        } = II;
        return RI
      }))
    }

    function lI(II, RI) {
      var sI, WI;
      return null !== (sI = null === (WI = MI(II).find((II => II.tab === RI))) || void 0 === WI ? void 0 : WI.categoryKey) && void 0 !== sI ? sI : null
    }

    function AI(II, RI) {
      const sI = II.bedwars;
      return null !== sI && void 0 !== sI && sI.lost ? "lost" : !1 === II.canBuy || null !== sI && void 0 !== sI && sI.tiers && sI.tiers.owned >= sI.tiers.total ? "done" : RI ? "buy" : "short"
    }

    function cI(II) {
      return (0, QI.j)(II).filter((RI => {
        var sI;
        return !(null !== (sI = II[RI].bedwars) && void 0 !== sI && sI.board)
      }))
    }

    function zI(II) {
      const RI = [];
      for (const QI of WI)
        for (const WI in II) {
          var sI;
          const TI = II[WI].bedwars;
          (null === TI || void 0 === TI || null === (sI = TI.board) || void 0 === sI ? void 0 : sI.stat) === QI && TI.tiers && RI.push({
            stat: QI,
            itemKey: WI,
            prices: TI.board.prices,
            owned: TI.tiers.owned
          })
        }
      return RI
    }

    function JI(II, RI) {
      let {
        columns: sI,
        boardRows: WI
      } = RI, QI = 1;
      for (const {
          categoryKey: TI,
          tab: eI
        }
        of MI(II)) {
        if (null === eI) continue;
        const RI = II[TI].items,
          gI = Math.ceil(cI(RI).length / sI);
        QI = Math.max(QI, zI(RI).length > 0 ? gI + WI : gI)
      }
      return QI
    }

    function qI(II, RI) {
      const sI = lI(II, "quickBuy");
      return null !== sI && Object.values(II[sI].items).some(RI)
    }

    function XI(II, RI) {
      if (!gI(II)) return null;
      const sI = function(II) {
        return null !== lI(II, "quickBuy") ? "quickBuy" : null !== lI(II, "upgrades") ? "upgrades" : null
      }(II);
      return {
        opens: sI && lI(II, sI),
        goldDot: qI(II, RI)
      }
    }
  },
  36489: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      c: () => WI
    });
    const WI = "image/jpeg",
      QI = "jpg"
  },
  36492: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      f: () => OI,
      j: () => lI
    });
    var WI = sI(2134),
      QI = sI(5149),
      TI = sI(117),
      eI = sI(2212),
      gI = sI(36489);

    function MI() {
      return !(0, TI.isMobileApp)() || WI.appBridge.supports("photos")
    }
    async function OI(II) {
      var RI, sI;
      if ((0, TI.isMobileApp)()) {
        const {
          saved: RI
        } = await WI.appBridge.request("photos.save", {
          data: await (0, QI.e)(II),
          mimeType: gI.c
        });
        return RI ? "saved" : "denied"
      }
      return (0, TI.isIOS)() && null !== (RI = (sI = navigator).canShare) && void 0 !== RI && RI.call(sI, {
        files: [II]
      }) ? lI(II) : ((0, eI.d)(II, II.name), "saved")
    }
    async function lI(II) {
      try {
        return await navigator.share({
          files: [II]
        }), "shared"
      } catch (RI) {
        if (RI instanceof DOMException && "AbortError" === RI.name) return "AI";
        if (RI instanceof DOMException && "NotAllowedError" === RI.name) return "needsTap";
        throw RI
      }
    }
  },
  36476: (II, RI, sI) => {
    sI.d(RI, {
      e: () => JI,
      i: () => qI,
      m: () => XI,
      o: () => wI
    });
    var WI = sI(30),
      QI = sI(36452),
      TI = sI(2068),
      eI = sI(36484);
    const gI = 64,
      MI = 8;
    async function OI(II) {
      try {
        const RI = await createImageBitmap(II, {
          resizeWidth: gI,
          resizeHeight: gI,
          resizeQuality: "high"
        });
        try {
          const II = document.createElement("canvas");
          II.width = gI, II.height = gI;
          const sI = II.getContext("2d", {
            willReadFrequently: !0
          });
          return sI.drawImage(RI, 0, 0, gI, gI),
            function(II) {
              for (let RI = 0; RI < II.length; RI += 4)
                if (II[RI] > MI || II[RI + 1] > MI || II[RI + 2] > MI) return !1;
              return !0
            }(sI.getImageData(0, 0, gI, gI).data)
        } finally {
          RI.close()
        }
      } catch (RI) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", RI), !1
      }
    }
    var lI = sI(36489);
    const AI = 8294400,
      cI = .92,
      zI = 3;
    class JI extends Error {
      constructor(II) {
        super(`The photo came out blank ${II} times`), this.name = "BlankPhotoError"
      }
    }

    function qI() {
      (0, TI.c)(), WI.b.set({
        screenshotMode: !0
      })
    }

    function XI() {
      WI.b.set({
        screenshotMode: !1
      })
    }
    async function wI() {
      const II = performance.now(),
        RI = await async function(II, RI) {
          let sI = 0;
          for (; sI < zI;) {
            let QI;
            try {
              QI = await II()
            } catch (WI) {
              if (0 === sI) throw WI;
              return {
                outcome: "failed",
                error: WI,
                blanks: sI
              }
            }
            if (!await RI(QI)) return {
              outcome: "saved",
              blob: QI,
              blanks: sI
            };
            sI++
          }
          return {
            outcome: "refused",
            blanks: sI
          }
        }((async () => {
          const {
            width: II,
            height: RI,
            scale: sI
          } = function(II, RI, sI) {
            const WI = Math.max(1, II),
              QI = Math.max(1, RI),
              TI = Math.min(Math.max(1, sI), Math.sqrt(AI / (WI * QI)));
            return {
              width: Math.round(WI * TI),
              height: Math.round(QI * TI),
              scale: TI
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await QI.devTools.capturePhoto(II, RI, {
            scale: sI,
            type: lI.c,
            quality: cI
          })).blob
        }), OI);
      if (RI.blanks > 0) {
        const WI = (0, eI.d)();
        sI.e(340).then((() => sI(44659))).then((sI => {
          let {
            reportBlankPhoto: QI
          } = sI;
          QI(RI.blanks, RI.outcome, II, WI)
        })).catch((II => {
          console.warn("Screenshot mode: couldn't report a blank photo", II)
        }))
      }
      switch (RI.outcome) {
        case "saved":
          return new File([RI.blob], function(II) {
            const RI = II => String(II).padStart(2, "0"),
              sI = `${II.getFullYear()}${RI(II.getMonth()+1)}${RI(II.getDate())}`,
              WI = `${RI(II.getHours())}${RI(II.getMinutes())}${RI(II.getSeconds())}`;
            return `bloxd-${sI}-${WI}.${lI.b}`
          }(new Date), {
            type: lI.c
          });
        case "refused":
          throw new JI(RI.blanks);
        case "failed":
          throw RI.error
      }
    }
  },
  36619: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      e: () => TI,
      f: () => QI,
      i: () => MI,
      j: () => eI
    });
    var WI = sI(744);

    function QI(II, RI) {
      return !(0, WI.L)(RI) && !(0, WI.L)(II) && RI in II
    }

    function TI(II, RI, sI) {
      var QI, TI;
      return (isNaN(sI) || (0, WI.L)(RI.currency) || !(0, WI.L)(II) && RI.currency in II && sI <= II[RI.currency].amount) && (null === (QI = RI.canBuy) || void 0 === QI || QI) && !(null !== (TI = RI.hidden) && void 0 !== TI && TI)
    }

    function eI(II) {
      return II ? Object.keys(II).sort(((RI, sI) => {
        var WI, QI, TI, eI;
        const gI = (null !== (WI = null === (QI = II[sI]) || void 0 === QI ? void 0 : QI.sortPriority) && void 0 !== WI ? WI : 0) - (null !== (TI = null === (eI = II[RI]) || void 0 === eI ? void 0 : eI.sortPriority) && void 0 !== TI ? TI : 0);
        return 0 !== gI ? gI : RI.localeCompare(sI)
      })) : []
    }
    const gI = 3e3,
      MI = "openShopOnCategory"
  },
  36454: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = new Set(["chunkBorders"])
  },
  36452: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      ALL_DEV_TOOLS: () => eI,
      coreDevTools: () => OI,
      devTools: () => MI
    });
    var WI = sI(777),
      QI = sI(1605),
      TI = sI(36454);
    const eI = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function gI() {
      const {
        noaDevTools: II
      } = await sI.e(297).then((() => sI(44655)));
      return II
    }
    const MI = new class {
        constructor() {
          this.loadHost = gI, this.tools = eI
        }
        setHost(II) {
          this.tools = null === II ? eI : II.tools, this.loadHost = null === II ? gI : async () => II
        }
        supports(II) {
          return this.tools.has(II)
        }
        async downloadScene(II, RI) {
          const sI = await this.loadHost();
          await sI.downloadScene(II, RI)
        }
        async setAmbientLightIntensity(II) {
          const RI = await this.loadHost();
          await RI.setAmbientLightIntensity(II)
        }
        async capturePhoto(II, RI, sI) {
          return (await this.loadHost()).capturePhoto(II, RI, sI)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      OI = {
        tools: TI.c,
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
    WI.H && MI.setHost(OI), (0, QI.U)((() => {
      MI.setHost(OI)
    }))
  },
  36669: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      h: () => QI,
      j: () => AI
    });
    var WI = sI(1976);

    function QI(II) {
      var RI;
      return {
        ...gI.store,
        yaw: gI.store.yaw + (null !== (RI = WI.d[II].previewYaw) && void 0 !== RI ? RI : 0)
      }
    }
    const TI = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      eI = {
        ...TI,
        radius: 33,
        target: [0, 3.9, 0]
      },
      gI = {
        player: TI,
        store: eI,
        showcase: {
          ...eI,
          target: [0, 1.9, 0]
        }
      };

    function MI(II, RI) {
      II instanceof Promise ? II.then(RI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : RI(II)
    }
    class OI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, MI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var RI;
        this.view = II, null === (RI = this.opened) || void 0 === RI || RI.show(II)
      }
      resize(II, RI) {
        var sI;
        this.size = {
          width: II,
          height: RI
        }, null === (sI = this.opened) || void 0 === sI || sI.resize(II, RI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class lI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), MI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, RI;
        return null !== (II = null === (RI = this.opened) || void 0 === RI ? void 0 : RI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, RI) {
        var sI;
        null === (sI = this.opened) || void 0 === sI || sI.setCosmetic(II, RI)
      }
      setNametag(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.setNametag(II)
      }
      playEmote(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.playEmote(II)
      }
      setOrbit(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      async untilDrawn(II) {
        var RI;
        await this.ready, await (null === (RI = this.opened) || void 0 === RI ? void 0 : RI.untilDrawn(II))
      }
      resize() {
        for (var II, RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        this.size = sI, null === (II = this.opened) || void 0 === II || II.resize(...sI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const AI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(II) {
        return new OI(this.current().openMob(II))
      }
      openPet(II) {
        return new OI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new OI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(II, RI) {
        return new lI(this.current().openCharacter(II, RI))
      }
    }
  },
  36667: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI.d,
      e: () => WI.h,
      i: () => WI.j
    });
    var WI = sI(36669);
    class QI {
      constructor(II) {
        this.load = II, this.loaded = null, this.loading = null
      }
      run(II) {
        return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
          throw this.loading = null, II
        })), this.loading.then(II))
      }
    }
    class TI {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new QI((() => Promise.all([sI.e(92), sI.e(292), sI.e(291), sI.e(316), sI.e(123), sI.e(317), sI.e(96), sI.e(93), sI.e(97), sI.e(314), sI.e(94), sI.e(95), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(341), sI.e(288), sI.e(304), sI.e(319), sI.e(322), sI.e(99), sI.e(281), sI.e(122), sI.e(294), sI.e(224), sI.e(140), sI.e(98), sI.e(186)]).then((() => sI(44679))))), this.characterScene = new QI((() => Promise.all([sI.e(92), sI.e(292), sI.e(291), sI.e(316), sI.e(123), sI.e(317), sI.e(96), sI.e(93), sI.e(97), sI.e(314), sI.e(94), sI.e(95), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(341), sI.e(176), sI.e(288), sI.e(304), sI.e(319), sI.e(322), sI.e(99), sI.e(242), sI.e(281), sI.e(122), sI.e(294), sI.e(224), sI.e(140), sI.e(269), sI.e(98), sI.e(305), sI.e(184)]).then((() => sI(44795)))))
      }
      openMob(II) {
        return this.mobScene.run((RI => RI.openMobPreview(II)))
      }
      openPet(II) {
        return this.mobScene.run((RI => RI.openPetPreview(II)))
      }
      openMobLineup(II) {
        return this.mobScene.run((RI => RI.openMobLineupPreview(II)))
      }
      openCharacter(II, RI) {
        return this.characterScene.run((sI => sI.openCharacterPreview(II, RI)))
      }
    }
    WI.j.setDefaultHost((() => new TI))
  },
  36484: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      h: () => QI
    });
    let WI = null;

    function QI() {
      WI = performance.now()
    }

    function TI() {
      return WI
    }
  },
  36719: (II, RI, sI) => {
    sI.d(RI, {
      c: () => cI,
      d: () => lI,
      h: () => AI,
      i: () => OI,
      j: () => MI
    });
    var WI = sI(1511),
      QI = sI(4055),
      TI = sI(1976);
    const eI = WI.s.filter((II => !TI.i.includes(II)));

    function gI(II, RI) {
      return eI.includes(II) && "string" === typeof RI && (0, QI.g)(II, RI)
    }

    function MI(II) {
      const RI = {};
      for (const sI of eI) {
        const WI = II[sI];
        void 0 !== WI && gI(sI, WI) && (RI[sI] = WI)
      }
      return RI
    }

    function OI(II) {
      return 0 === Object.keys(II).length
    }

    function lI(II, RI) {
      return Object.entries(II).every((II => {
        let [sI, WI] = II;
        return RI[sI] === WI
      }))
    }

    function AI(II, RI) {
      return lI(II, RI) && lI(RI, II)
    }

    function cI(II, RI, sI) {
      return II.some(((II, WI) => WI !== sI && !OI(II) && AI(II, RI)))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);