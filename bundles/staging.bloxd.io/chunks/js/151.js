export const id = 151;
export const ids = [151, 223, 224];
export const modules = {
  35825: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(382),
      aC = lC(35833);

    function PC(CC, DC, lC) {
      const PC = Object.entries(DC).sort(((CC, DC) => DC[1] - CC[1])),
        AC = (0, oC.xb)(CC);
      AC.push(CC ? "\n\n" : "\n");
      for (const [aC, QC] of PC) {
        var KC, LC, vC;
        const CC = null !== (KC = null === lC || void 0 === lC || null === (LC = lC[aC]) || void 0 === LC ? void 0 : LC.icon) && void 0 !== KC ? KC : `${aC} Enchantment`;
        AC.push({
          icon: CC,
          style: {
            fontSize: "1.5rem"
          }
        }), AC.push({
          str: `${aC} ${null!==(vC=(0,oC.P)(QC))&&void 0!==vC?vC:QC}\n`
        })
      }
      AC.push({
        str: "\n"
      });
      for (const [oC, QC] of PC) {
        var bC, cC, hC, kC;
        const CC = null !== (bC = null === lC || void 0 === lC || null === (cC = lC[oC]) || void 0 === cC ? void 0 : cC.icon) && void 0 !== bC ? bC : `${oC} Enchantment`,
          DC = null !== (hC = null === lC || void 0 === lC || null === (kC = lC[oC]) || void 0 === kC ? void 0 : kC.description) && void 0 !== hC ? hC : (0, aC.l)(oC);
        AC.push({
          icon: CC,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), AC.push({
          str: DC,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), AC.push({
          str: "\n"
        })
      }
      return AC
    }
  },
  35840: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC,
      c: () => XC,
      d: () => yC,
      h: () => LC,
      k: () => iC,
      m: () => bC,
      q: () => hC,
      s: () => rC,
      t: () => cC
    });
    var oC = lC(368),
      aC = lC(702),
      PC = lC(382),
      AC = lC(3167),
      KC = lC(35825);

    function LC(CC, DC) {
      var lC;
      let {
        player: oC,
        chestOrCreative: aC
      } = CC;
      var PC;
      return DC < oC.length ? null !== (PC = oC[DC]) && void 0 !== PC ? PC : null : null !== (lC = aC[DC - oC.length]) && void 0 !== lC ? lC : null
    }

    function vC(CC) {
      var DC;
      return null !== (DC = CC.amount) && void 0 !== DC ? DC : 0
    }

    function bC(CC) {
      return 0 === CC.button || void 0 === CC.button
    }

    function cC(CC) {
      return !!CC.shiftKey
    }

    function hC(CC) {
      return "touches" in CC || "touch" === CC.pointerType || "pen" === CC.pointerType
    }
    const kC = new Set,
      QC = 50;

    function rC(CC, DC) {
      var lC;
      const oC = null === (lC = CC[DC]) || void 0 === lC ? void 0 : lC.displayName;
      return (0, aC.O)(oC) ? "string" !== typeof DC ? "" : (!kC.has(DC) && kC.size < QC && (kC.add(DC), console.warn(`No item called "${DC}", so its hover shows the name as given`)), DC) : oC
    }

    function yC(CC, DC, lC) {
      var LC, vC, bC, cC, hC, kC, QC, yC, iC, XC, RC, EC, xC, nC;
      const wC = CC.attributes,
        uC = null !== (LC = null === (vC = DC[CC.name]) || void 0 === vC ? void 0 : vC.rootName) && void 0 !== LC ? LC : CC.name,
        jC = null !== (bC = null !== (cC = wC.customDisplayName) && void 0 !== cC ? cC : null === (hC = DC[CC.name]) || void 0 === hC ? void 0 : hC.displayName) && void 0 !== bC ? bC : rC(DC, uC);
      let SC = jC;
      const BC = null === (kC = wC.customAttributes) || void 0 === kC ? void 0 : kC.enchantmentTier;
      BC && (SC = (0, PC.xb)(jC, {
        colour: PC.qb[BC]
      }));
      const sC = null !== (QC = null !== (yC = null !== (iC = function(CC, DC) {
        var lC;
        if (void 0 === CC || null !== (lC = DC.customAttributes) && void 0 !== lC && lC.author) return CC;
        const aC = (0, oC.fc)(CC);
        return aC.every((CC => "string" === typeof CC)) ? CC : aC.map((CC => "string" === typeof CC ? CC : {
          icon: CC.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(wC.customDescription, wC)) && void 0 !== iC ? iC : null === (XC = DC[CC.name]) || void 0 === XC ? void 0 : XC.description) && void 0 !== yC ? yC : null === (RC = DC[uC]) || void 0 === RC ? void 0 : RC.description) && void 0 !== QC ? QC : "";
      let ZC = sC;
      if (null !== (EC = wC.customAttributes) && void 0 !== EC && EC.enchantments) ZC = (0, KC.e)(sC, wC.customAttributes.enchantments, wC.customAttributes.enchantmentData);
      else if (lC[uC]) ZC = (0, PC.xb)(sC), ZC.push({
        str: "\n"
      }), ZC.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (xC = wC.customAttributes) && void 0 !== xC && xC.mobSettings) {
        var UC, TC;
        const CC = wC.customAttributes.mobSettings;
        var dC, MC;
        if (ZC = [], (0, aC.O)(wC.customAttributes.health) || (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: wC.customAttributes.health.toString()
          }), (0, aC.O)(CC.maxHealth) || (ZC.push({
            str: "/"
          }), ZC.push({
            str: CC.maxHealth.toString()
          }))), !(0, aC.O)(CC.attackDamage) && CC.attackDamage > 0 && (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: CC.attackDamage.toString()
          })), !(0, aC.O)(CC.secondaryAttackDamage) && CC.secondaryAttackDamage > 0 && (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: CC.secondaryAttackDamage.toString()
          })), (0, aC.O)(CC.baseRunningSpeed) || (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: CC.baseRunningSpeed.toFixed(2)
          })), "Saddled" === CC.metaInfo) ZC.push({
          str: "\n"
        }), ZC.push({
          str: {
            translationKey: "general:has"
          }
        }), ZC.push({
          str: " "
        }), ZC.push({
          icon: null !== (dC = null === (MC = CC.tameInfo) || void 0 === MC ? void 0 : MC.saddleItemName) && void 0 !== dC ? dC : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (ZC.push({
            str: "\n"
          }), ZC.push({
            str: "\n"
          }), CC.petInfo && null !== (UC = CC.tameInfo) && void 0 !== UC && UC.supportsFriendship) {
          const DC = AC.e.getIconsFromFriendshipPoints(CC.petInfo.friendshipPoints);
          for (const CC of DC) ZC.push({
            icon: CC,
            style: {
              fontSize: "1.5em"
            }
          });
          ZC.push({
            str: "\n"
          });
          const lC = AC.e.getMobHungerLevel(CC.petInfo.lastFedAt);
          for (const CC of AC.e.hungerLevelIcons[lC]) ZC.push({
            icon: CC,
            style: {
              fontSize: "1.5em"
            }
          });
          ZC.push({
            str: " "
          }), ZC.push({
            str: AC.e.hungerLevelTranslations[lC],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (CC.tameInfo && null !== (TC = CC.tameInfo) && void 0 !== TC && TC.supportsFriendship) {
          var IC, eC;
          let DC = null !== (IC = CC.tameInfo.likedFoods) && void 0 !== IC ? IC : [];
          ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: AC.e.feedTextColours[AC.e.MobFoodType.Superliked]
            }
          }), ZC.push({
            str: " "
          }), null !== (eC = CC.petInfo) && void 0 !== eC && eC.superlikedFoodKnown ? (ZC.push({
            icon: CC.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), DC = DC.filter((DC => DC !== CC.petInfo.superlikedFood))) : ZC.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: AC.e.feedTextColours[AC.e.MobFoodType.Liked]
            }
          }), ZC.push({
            str: " "
          });
          for (const CC of DC) ZC.push({
            icon: CC,
            style: {
              fontSize: "1.5em"
            }
          });
          ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: AC.e.feedTextColours[AC.e.MobFoodType.Neutral]
            }
          }), ZC.push({
            str: " "
          });
          for (const lC of null !== (qC = CC.tameInfo.neutralFoods) && void 0 !== qC ? qC : []) {
            var qC;
            ZC.push({
              icon: lC,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: AC.e.feedTextColours[AC.e.MobFoodType.Disliked]
            }
          }), ZC.push({
            str: " "
          });
          for (const lC of null !== (tC = CC.tameInfo.dislikedFoods) && void 0 !== tC ? tC : []) {
            var tC;
            ZC.push({
              icon: lC,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        ZC.length > 0 ? (ZC.shift(), ZC.unshift(...(0, PC.xb)(sC))) : ZC = (0, PC.xb)(sC)
      }
      return {
        name: SC,
        desc: ZC,
        fontStyle: null !== (nC = wC.customAttributes) && void 0 !== nC && nC.author ? "italic" : "normal"
      }
    }

    function iC(CC, DC, lC, oC) {
      const aC = LC(CC, lC),
        PC = LC(CC, oC);
      if (!aC) return !1;
      const AC = DC[aC.name].armourReduction,
        KC = DC[PC.name].armourReduction;
      if (KC === AC) {
        var vC, bC, cC, hC;
        const CC = null !== (vC = null === (bC = aC.attributes.customAttributes) || void 0 === bC ? void 0 : bC.enchantmentTier) && void 0 !== vC ? vC : "Tier 0",
          DC = null !== (cC = null === (hC = PC.attributes.customAttributes) || void 0 === hC ? void 0 : hC.enchantmentTier) && void 0 !== cC ? cC : "Tier 0";
        return parseInt(CC.replace("Tier ", "")) >= parseInt(DC.replace("Tier ", ""))
      }
      return AC > KC
    }

    function XC(CC) {
      let DC;
      if ("number" === typeof CC) {
        const lC = document.querySelector(`[data-inven-idx="${CC}"]`);
        if (!lC) return null;
        DC = lC.getBoundingClientRect()
      } else DC = CC.getBoundingClientRect();
      return {
        x: DC.left + DC.width / 2,
        y: DC.top + DC.height / 2
      }
    }
  },
  35711: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      e: () => iC,
      h: () => XC
    });
    var oC = lC(81),
      aC = lC(5376),
      PC = lC(1312),
      AC = lC(3963),
      KC = lC(1700),
      LC = lC(1431);

    function vC(CC) {
      let {
        text: DC
      } = CC;
      const {
        t: lC
      } = (0, PC.E)(), [oC, vC] = (0, AC.g)();
      return (0, LC.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, LC.jsx)("div", {
          className: "CopyTextRowText",
          children: DC
        }), (0, LC.jsx)(KC.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, aC.b)(DC).catch((CC => {
              console.error("Failed to copy text:", CC)
            })), vC()
          },
          disabled: oC,
          children: lC(oC ? "general:copied" : "general:copy")
        })]
      })
    }
    var bC = lC(1523),
      cC = lC(5584),
      hC = lC(3462),
      kC = lC(125),
      QC = lC(2256),
      rC = lC(1572);

    function yC(CC) {
      let {
        show: DC,
        onClose: lC
      } = CC;
      const {
        requestedGameNameWithVariation: oC,
        lobbyName: aC,
        shownLobbyName: PC
      } = (0, QC.g)("connectedGame"), AC = (0, hC.d)(oC, aC, !1);
      return kC.featureFlags.canUseInviteLinks && (0, LC.jsx)(cC.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: DC,
        close: lC,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, LC.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, LC.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, LC.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, LC.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === AC ? (0, LC.jsx)(rC.e, {}) : AC, (0, LC.jsx)("br", {}), "Lobby Name: ", PC, (0, LC.jsx)("br", {}), (0, LC.jsx)("br", {}), (0, LC.jsx)("br", {}), (0, LC.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, LC.jsx)(iC, {})]
        })
      })
    }

    function iC() {
      var CC;
      const DC = null !== (CC = XC(kC.featureFlags.canUseInviteLinks)) && void 0 !== CC ? CC : "Loading Link...";
      return kC.featureFlags.canUseInviteLinks && (0, LC.jsx)(vC, {
        text: DC
      })
    }

    function XC(CC) {
      const [DC, lC] = (0, oC.useState)(null);
      return (0, oC.useEffect)((() => {
        if (!CC) return;
        let DC = !0;
        return (0, bC.A)().then((CC => {
          DC && lC(CC)
        })).catch((CC => {
          console.error("Failed to get invite link:", CC)
        })), () => {
          DC = !1
        }
      }), [CC]), DC
    }
  },
  35923: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => IC,
      f: () => eC,
      h: () => tC,
      j: () => qC
    });
    var oC = lC(81),
      aC = lC(368),
      PC = lC(3564),
      AC = lC(1700),
      KC = lC(1581),
      LC = lC(1312),
      vC = lC(22),
      bC = lC(2256),
      cC = lC(5218),
      hC = lC(35926),
      kC = lC(35955);
    const QC = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function rC(CC, DC) {
      const lC = 0 === CC.kills ? null : DC(1 === CC.kills && CC.finalKill ? "postMatch:potgFinalKill" : QC[Math.min(CC.kills, QC.length - 1)]);
      if (0 === CC.beds) return null !== lC && void 0 !== lC ? lC : "";
      if (null === lC) return 1 === CC.beds ? DC("postMatch:potgBedBreak") : DC("postMatch:potgBedBreaks", {
        count: String(CC.beds)
      });
      const oC = 1 === CC.beds ? DC("postMatch:potgBedBreakJoined") : DC("postMatch:potgBedBreaks", {
        count: String(CC.beds)
      });
      return DC("postMatch:potgKillsAndBeds", {
        kills: lC,
        beds: oC
      })
    }
    var yC = lC(35960),
      iC = lC(1692),
      XC = lC(35967),
      RC = lC(3691),
      EC = lC(5256),
      xC = lC(29);
    const nC = "--below-hud",
      wC = `.InGameUi .${XC.j}`,
      uC = [`${wC} .UiRequests`, `${wC} .${EC.d}`, ".InGameUi .ChatInputWrapper"],
      jC = [".InGameUi .Chat"],
      SC = "data-hidden-under-hud";

    function BC(CC, DC) {
      (0, oC.useLayoutEffect)((() => {
        const lC = CC.current;
        if (!DC || null === lC) return;
        const oC = new ResizeObserver((() => {
          AC()
        }));
        let aC = [];

        function PC(CC) {
          return CC.map((CC => document.querySelector(CC))).filter((CC => null !== CC))
        }

        function AC() {
          var CC;
          const DC = function() {
              const CC = PC(uC),
                DC = [...CC, ...PC(jC)];
              for (const lC of DC) aC.includes(lC) || oC.observe(lC);
              for (const lC of aC) DC.includes(lC) || oC.unobserve(lC);
              return aC = DC, CC
            }(),
            AC = lC.offsetParent;
          if (lC.style.removeProperty(nC), lC.removeAttribute(SC), null === AC) return;
          const KC = lC.getBoundingClientRect(),
            LC = AC.getBoundingClientRect(),
            vC = function(CC, DC, lC) {
              const oC = DC.filter((DC => DC.height > 0 && DC.left < CC.right && DC.right > CC.left));
              let aC = CC.top,
                PC = !1;
              for (let AC = 0; AC <= oC.length; AC++) {
                const DC = aC + CC.height,
                  lC = oC.filter((CC => CC.top < DC && CC.bottom + XC.e > aC));
                if (0 === lC.length) break;
                aC = Math.max(...lC.map((CC => CC.bottom + XC.e))), PC = !0
              }
              return PC ? Math.ceil(aC - lC.top) : null
            }(KC, DC.map((CC => CC.getBoundingClientRect())), LC);
          if (null === vC) return;
          lC.style.setProperty(nC, `${vC}px`);
          const bC = null === (CC = document.querySelector(".InGameUi .JoystickBase")) || void 0 === CC ? void 0 : CC.getBoundingClientRect(),
            cC = LC.top + vC;
          (void 0 !== bC && bC.height > 0 && bC.left < KC.right && bC.right > KC.left && bC.top < cC + KC.height && bC.bottom > cC || vC + KC.height > .5 * LC.height + XC.e) && lC.setAttribute(SC, "")
        }
        oC.observe(lC);
        const KC = document.querySelector(wC);
        null !== KC && oC.observe(KC), AC();
        const LC = setInterval(AC, 1e3);
        window.addEventListener("resize", AC);
        const vC = (0, xC.j)(RC.f, AC);
        return () => {
          oC.disconnect(), clearInterval(LC), window.removeEventListener("resize", AC), vC(), lC.style.removeProperty(nC), lC.removeAttribute(SC)
        }
      }), [CC, DC])
    }
    lC(2274);
    var sC = lC(1431);
    let ZC = null;
    const UC = new Set;

    function TC(CC) {
      ZC = CC;
      for (const DC of UC) DC()
    }

    function dC() {
      const CC = qC(),
        DC = function() {
          const [CC, DC] = (0, oC.useState)(ZC);
          return (0, oC.useEffect)((() => {
            const CC = () => {
              DC(ZC)
            };
            return UC.add(CC), CC(), () => {
              UC.delete(CC)
            }
          }), []), CC
        }(),
        lC = (0, yC.h)(),
        aC = (0, cC.l)(),
        PC = null !== (0, bC.g)("replay"),
        {
          isUiHidden: AC
        } = (0, vC.n)(["isUiHidden"]);
      return null === CC || DC === CC.key || lC || aC || PC || AC ? null : CC
    }

    function MC() {
      const {
        isTouchScreen: CC,
        openEverythingMenuName: DC
      } = (0, vC.n)(["isTouchScreen", "openEverythingMenuName"]);
      return !CC && null !== DC && DC !== aC.n.SHOP
    }
    const IC = (0, oC.memo)((function() {
      const CC = dC(),
        DC = MC(),
        lC = null !== CC && !DC,
        aC = (0, oC.useRef)(null);
      return BC(aC, lC), lC ? (0, sC.jsx)("div", {
        ref: aC,
        className: "MatchReplayCardStandalone",
        children: (0, sC.jsx)(tC, {
          offer: CC,
          escHint: !0,
          close: () => {
            TC(CC.key)
          }
        })
      }) : null
    }));

    function eC() {
      const CC = dC(),
        DC = MC(),
        {
          crosshairGameView: lC
        } = (0, vC.n)(["crosshairGameView"]);
      return null === CC || !DC || lC ? null : (0, sC.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, sC.jsx)(tC, {
          offer: CC,
          close: () => {
            TC(CC.key)
          }
        })
      })
    }

    function qC() {
      const CC = (0, PC.h)("matchReplay");
      return null !== CC && (0, hC.b)(CC.key) ? null : CC
    }

    function tC(CC) {
      let {
        offer: DC,
        close: lC,
        escHint: oC = !1
      } = CC;
      const {
        t: aC
      } = (0, LC.E)(), PC = (0, iC.k)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: bC
      } = (0, vC.n)(["isTouchScreen"]);
      return (0, sC.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== DC.play && (0, sC.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, sC.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: aC("postMatch:playOfTheGame", {
              name: DC.play.name
            })
          }), (0, sC.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: rC(DC.play, aC)
          })]
        }), (0, sC.jsxs)(AC.h, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, hC.g)(DC.key).catch(kC.e)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [oC && PC && !bC && (0, sC.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, sC.jsx)(KC.b, {
            name: "play"
          }), " ", null !== DC.play ? aC("postMatch:watch") : aC("postMatch:watchMatch")]
        }), void 0 !== lC && (0, sC.jsx)(AC.i, {
          className: "MatchReplayCardClose",
          onClick: lC,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  35960: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC,
      h: () => KC
    });
    var oC = lC(81),
      aC = lC(1442);
    let PC = !1;
    const AC = new aC.b;

    function KC() {
      const [CC, DC] = (0, oC.useState)(PC);
      return (0, oC.useEffect)((() => (DC(PC), AC.add(DC))), []), CC
    }

    function LC(CC) {
      CC !== PC && (PC = CC, AC.forEach((DC => {
        DC(CC)
      })))
    }
  },
  35802: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(2256),
      KC = lC(1431);

    function LC(CC) {
      const DC = Math.floor(CC / 3600),
        lC = Math.floor(CC % 3600 / 60),
        oC = Math.floor(CC % 60),
        aC = `${lC.toString().padStart(2,"0")}:${oC.toString().padStart(2,"0")}`;
      return DC > 0 ? `${DC}:${aC}` : aC
    }
    const vC = (0, oC.memo)((function(CC) {
      let {
        className: DC
      } = CC;
      const {
        recording: lC,
        clipping: oC,
        seconds: aC
      } = (0, AC.g)("replayRecorder");
      return lC || oC ? (0, KC.jsxs)("div", {
        className: PC()("RecordingIndicator", {
          RecordingIndicatorClipping: !lC
        }, DC),
        "data-camera-keeper": "",
        children: [(0, KC.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, KC.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: lC ? "REC" : "CLIP"
        }), lC && (0, KC.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: LC(aC)
        })]
      }) : null
    }))
  },
  35943: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC
    });
    var oC = lC(2215),
      aC = lC(1607);
    async function PC() {
      if (null === oC.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await aC.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  35955: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      e: () => KC,
      i: () => AC
    });
    var oC = lC(1607),
      aC = lC(10340);
    const PC = "Failed to load recording";

    function AC(CC, DC, lC) {
      var PC;
      console.error(DC), oC.NotificationProvider.showAlertPopup({
        title: CC,
        subtitle: null !== (PC = (0, aC.n)(DC)) && void 0 !== PC ? PC : lC,
        confirmText: "OK"
      })
    }

    function KC(CC) {
      AC(PC, CC, aC.d.cantOpen.text)
    }
  },
  35930: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => hC,
      c: () => cC,
      e: () => kC
    });
    var oC = lC(81),
      aC = lC(2215),
      PC = lC(35934),
      AC = lC(382);
    const KC = "Someone";
    class LC {
      constructor(CC, DC) {
        this.found = CC, this.scope = DC, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = CC.me, this.myTeam = null === CC.me ? void 0 : CC.teams.get(CC.me), this.subject = CC.ownRecording || "me" === DC ? CC.me : null
      }
      shows(CC) {
        const {
          me: DC,
          myTeam: lC
        } = this, oC = "me" === this.scope;
        switch (CC.kind) {
          case "kill":
            return !oC || CC.killer === DC || CC.victim === DC;
          case "death":
            return !oC || CC.victim === DC;
          case "bed":
            return !oC || CC.breaker === DC || CC.team === lC;
          case "feed":
            return !oC || CC.actor === DC || CC.targetId === DC;
          case "armour":
            return !oC && !this.found.ownRecording || CC.player === DC;
          case "upgrade":
            return !oC && !this.found.ownRecording || CC.team === lC
        }
      }
      marker(CC) {
        const {
          subject: DC
        } = this, lC = null === DC ? void 0 : this.myTeam;
        switch (CC.kind) {
          case "kill": {
            const lC = CC.streak > 0 ? ` \xb7 ${CC.streak} kill streak` : "",
              oC = `${CC.finalKill?"Final kill: ":""}${this.name(CC.killer)} eliminated ${this.name(CC.victim,"you")}${lC}`;
            if (CC.victim === DC) return {
              jc: CC.jc,
              icon: "skull",
              tone: "bad",
              label: oC
            };
            const aC = CC.finalKill ? "star" : CC.streak > 0 ? "fire" : "swords";
            return {
              jc: CC.jc,
              icon: aC,
              tone: CC.killer === DC ? "good" : "neutral",
              label: oC
            }
          }
          case "death":
            return {
              jc: CC.jc, icon: "skull", tone: CC.victim === DC ? "bad" : "neutral", label: `${this.name(CC.victim)} died`
            };
          case "bed": {
            var oC;
            const aC = null === CC.breaker ? null !== (oC = CC.breakerName) && void 0 !== oC ? oC : "Something" : this.name(CC.breaker),
              PC = CC.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,AC.N)(CC.team)} bed`,
              KC = CC.team === lC ? "bad" : CC.breaker === DC && null !== DC ? "good" : "neutral";
            return {
              jc: CC.jc,
              icon: "hammer",
              tone: KC,
              label: `${aC} broke ${PC}`
            }
          }
          case "feed": {
            const DC = null === CC.targetId ? CC.targetName : this.name(CC.targetId, "you"),
              lC = null === DC ? "" : ` \u2192 ${DC}`,
              oC = "" === CC.withItem ? "" : ` (${CC.withItem})`;
            return {
              jc: CC.jc,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(CC.actor)}${lC}${oC}`
            }
          }
          case "armour":
            return {
              jc: CC.jc, icon: "shield", tone: CC.player === DC ? "good" : "neutral", label: `${this.name(CC.player)} got ${CC.material} armour`
            };
          case "upgrade": {
            const DC = CC.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,AC.N)(CC.team)} team`;
            return {
              jc: CC.jc,
              icon: "angles-up",
              tone: CC.team === lC ? "good" : "neutral",
              label: `${DC} upgraded armour to ${CC.tier}`
            }
          }
        }
      }
      name(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return CC === this.me && this.found.ownRecording ? DC : this.found.names.get(CC) || KC
      }
    }
    var vC = lC(1442);
    const bC = new class {
      constructor(CC, DC, lC) {
        this.scan = CC, this.replayId = DC, this.playbackMark = lC, this.listeners = new vC.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(CC, DC) {
        var lC, oC;
        const aC = ++this.opens;
        this.opening.add(aC), this.crop = null;
        const PC = this.startScan(CC, aC);
        try {
          await DC()
        } catch (vC) {
          var AC;
          throw this.opening.delete(aC), null === (AC = this.scanning.get(aC)) || void 0 === AC || AC.abort(), this.showSettled(), vC
        }
        this.opening.delete(aC);
        const KC = this.replayId(),
          LC = this.playbackMark();
        null !== KC && aC > (null !== (lC = null === (oC = this.settled) || void 0 === oC ? void 0 : oC.open) && void 0 !== lC ? lC : this.shownOpen) && (this.settled = {
          open: aC,
          replayId: KC,
          scan: PC,
          openedMark: LC
        }), this.showSettled()
      }
      noteCrop(CC, DC, lC) {
        var oC;
        const aC = (null === (oC = this.shown) || void 0 === oC ? void 0 : oC.replayId) === CC ? this.shown : null;
        this.crop = aC && {
          fromId: CC,
          scan: aC.scan,
          crops: [...aC.crops, {
            start: DC,
            end: lC
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(CC) {
        const {
          crop: DC
        } = this;
        null !== DC && null !== CC && CC !== DC.fromId && (this.crop = null, this.show(CC, DC.scan, DC.crops, null))
      }
      momentsFor(CC) {
        return null !== this.shown && this.shown.replayId === CC ? this.shown.moments : null
      }
      scopeFor(CC) {
        return null !== this.shown && this.shown.replayId === CC ? this.shown.scan.scope : null
      }
      openedMarkFor(CC) {
        return null !== this.shown && this.shown.replayId === CC ? this.shown.openedMark : null
      }
      chooseScope(CC, DC) {
        var lC;
        (null === (lC = this.shown) || void 0 === lC ? void 0 : lC.replayId) === CC && (this.shown.scan.scope = DC, this.changed())
      }
      subscribe(CC) {
        return this.listeners.add(CC)
      }
      startScan(CC, DC) {
        const lC = {
            found: null,
            scope: null
          },
          oC = new AbortController;
        return this.scanning.set(DC, oC), this.scan(CC, oC.signal).then((CC => {
          var DC;
          lC.found = CC, (null === (DC = this.shown) || void 0 === DC ? void 0 : DC.scan) === lC && this.show(this.shown.replayId, lC, this.shown.crops, this.shown.openedMark)
        }), (CC => {
          console.error(CC)
        })).finally((() => {
          this.scanning.delete(DC)
        })), lC
      }
      showSettled() {
        const {
          settled: CC
        } = this;
        if (null !== CC && ![...this.opening].some((DC => DC > CC.open)) && (this.settled = null, this.replayId() === CC.replayId)) {
          for (const [DC, lC] of this.scanning) DC < CC.open && lC.abort();
          this.shownOpen = CC.open, this.show(CC.replayId, CC.scan, [], CC.openedMark)
        }
      }
      show(CC, DC, lC, oC) {
        const aC = DC.found && lC.reduce(((CC, DC) => function(CC, DC, lC) {
          const oC = CC.moments.filter((CC => CC.jc >= DC && CC.jc <= lC)).map((CC => ({
            ...CC,
            jc: CC.jc - DC
          })));
          return {
            ...CC,
            moments: oC
          }
        }(CC, DC.start, DC.end)), DC.found);
        this.shown = {
          replayId: CC,
          scan: DC,
          crops: lC,
          moments: aC,
          openedMark: oC
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((CC => {
          CC()
        }))
      }
    }((async function(CC, DC) {
      var oC;
      if (CC.byteLength > (null !== (oC = (0, PC.c)().maxBytes) && void 0 !== oC ? oC : 1 / 0)) return null;
      const aC = CC.slice(),
        AC = await lC.e(242).then((() => lC(43534)));
      if (DC.aborted) return null;
      const KC = new AC.default;
      return new Promise(((CC, lC) => {
        DC.addEventListener("abort", (() => {
          KC.terminate(), CC(null)
        })), KC.onmessage = DC => {
          KC.terminate(), CC(DC.data)
        }, KC.onerror = CC => {
          KC.terminate(), lC(new Error(`Reading the replay's moments failed: ${CC.message}`))
        }, KC.postMessage(aC, [aC.buffer])
      }))
    }), (() => {
      var CC, DC;
      return null !== (CC = null === (DC = aC.gameBridge.latest("replay")) || void 0 === DC ? void 0 : DC.id) && void 0 !== CC ? CC : null
    }), (() => {
      var CC, DC;
      return null !== (CC = null === (DC = aC.gameBridge.latest("replayEdits")) || void 0 === DC ? void 0 : DC.playbackMark) && void 0 !== CC ? CC : null
    }));

    function cC(CC, DC) {
      return bC.open(CC, (() => (0, PC.c)().open(CC, DC)))
    }

    function hC(CC, DC, lC) {
      bC.noteCrop(CC, DC, lC)
    }

    function kC(CC) {
      const [, DC] = (0, oC.useReducer)((CC => CC + 1), 0);
      (0, oC.useEffect)((() => (DC(), bC.subscribe(DC))), []), (0, oC.useEffect)((() => {
        bC.noteReplayId(CC)
      }), [CC]);
      const lC = bC.momentsFor(CC),
        aC = bC.openedMarkFor(CC),
        PC = bC.scopeFor(CC),
        AC = null === lC || null === lC.me ? "all" : null !== PC && void 0 !== PC ? PC : lC.ownRecording ? "me" : "all",
        vC = (0, oC.useMemo)((() => null === lC ? [] : function(CC, DC) {
          const lC = new LC(CC, null === CC.me ? "all" : DC);
          return CC.moments.filter((CC => lC.shows(CC))).map((CC => lC.marker(CC)))
        }(lC, AC)), [lC, AC]),
        cC = (0, oC.useCallback)((DC => {
          null !== CC && bC.chooseScope(CC, DC)
        }), [CC]);
      return (0, oC.useMemo)((() => {
        if (null === lC || 0 === lC.moments.length) return null;
        const CC = null === lC.me ? null : lC.ownRecording ? "Me" : lC.names.get(lC.me) || KC,
          DC = lC.ownRecording ? null : aC;
        return {
          markers: vC,
          followed: CC,
          scope: AC,
          onScopeChange: cC,
          gameMark: DC
        }
      }), [lC, vC, cC, aC, AC])
    }
  },
  35926: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => QC,
      d: () => rC,
      g: () => yC
    });
    var oC = lC(2215),
      aC = lC(2238),
      PC = lC(10337),
      AC = lC(10340),
      KC = lC(5218),
      LC = lC(35930),
      vC = lC(35943),
      bC = lC(35948),
      cC = lC(1885);
    let hC = !1;
    const kC = new Set;

    function QC(CC) {
      return kC.has(CC)
    }
    async function rC(CC) {
      await RC(await (0, PC.d)(CC))
    }
    async function yC(CC) {
      if (!hC && iC(CC)) {
        hC = !0;
        try {
          if (!await (0, vC.d)() || !iC(CC)) return;
          const lC = await (0, PC.d)(CC).catch((DC => {
            var lC;
            DC instanceof Error && DC.message === AC.d.matchNotKept.text && (kC.add(CC), (null === (lC = aC.d.values.matchReplay) || void 0 === lC ? void 0 : lC.key) === CC && aC.d.apply({
              matchReplay: null
            }));
            throw DC
          }));
          if (!iC(CC)) return;
          (0, cC.e)();
          const {
            pathname: oC,
            search: KC
          } = window.location;
          oC.startsWith("/play/") && (0, bC.f)(oC + KC);
          try {
            await RC(lC)
          } catch (DC) {
            throw XC() && (0, bC.f)("/"), DC
          }
        } finally {
          hC = !1
        }
      }
    }

    function iC(CC) {
      var DC;
      return (null === (DC = aC.d.values.matchReplay) || void 0 === DC ? void 0 : DC.key) === CC && XC() && !(0, KC.g)()
    }

    function XC() {
      const {
        websocketUrl: CC,
        replay: DC
      } = oC.gameBridge.latest("connectedGame");
      return null !== CC && !DC
    }
    async function RC(CC) {
      (0, KC.i)(!0), await (0, LC.c)(CC.bytes, CC.source), oC.gameBridge.send("setReplayPlaying", !0)
    }
  },
  35919: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(1431);
    const AC = 21,
      KC = 2 * Math.PI * AC;

    function LC(CC) {
      let {
        tier: DC,
        state: lC,
        progress: oC,
        size: LC = "large"
      } = CC;
      const vC = aC()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === LC,
        SeasonPassTierNodeLarge: "large" === LC,
        SeasonPassTierNodeReached: "reached" === lC,
        SeasonPassTierNodeEarning: "earning" === lC
      });
      if ("earning" !== lC || "large" === LC) return (0, PC.jsx)("span", {
        className: vC,
        children: (0, PC.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: DC
        })
      });
      const bC = Math.max(0, Math.min(1, oC));
      return (0, PC.jsxs)("span", {
        className: vC,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * bC),
        children: [(0, PC.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, PC.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, PC.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: AC
          }), (0, PC.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: AC,
            strokeDasharray: `${bC*KC} ${KC}`,
            transform: "rotate(-90 28 28)"
          }), (0, PC.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, PC.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: DC
        })]
      })
    }
  },
  35823: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(5590),
      aC = lC(5593);

    function PC(CC) {
      let {
        children: DC,
        showing: lC,
        globallyUniqueKey: PC,
        alwaysMountChildren: AC = !1,
        doGameplayStartStopOnShow: KC = !0,
        keepsMovement: LC = !1
      } = CC;
      return (0, aC.c)(!0, lC, PC, LC), (0, oC.c)(KC, lC), lC || AC ? DC : null
    }
  },
  35967: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => LC,
      j: () => vC,
      k: () => bC,
      o: () => QC
    });
    var oC = lC(81),
      aC = lC(4542),
      PC = lC(3691),
      AC = lC(29);
    const KC = 8,
      LC = "InGameHeaderContainer",
      vC = "TopRightElements";

    function bC(CC) {
      const [DC] = (0, aC.b)(), [lC, PC] = (0, oC.useState)(!1);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const DC = document.querySelector(`.${LC}`),
          lC = document.querySelector(`.${vC}`),
          oC = () => {
            const oC = CC.getBoundingClientRect(),
              aC = DC ? DC.getBoundingClientRect().right : 0,
              AC = lC ? lC.getBoundingClientRect().left : window.innerWidth,
              LC = oC.left < aC + KC,
              vC = oC.right > AC - KC;
            PC(LC || vC)
          };
        oC();
        const aC = new ResizeObserver(oC);
        return aC.observe(CC), DC && aC.observe(DC), lC && aC.observe(lC), () => {
          aC.disconnect()
        }
      }), [CC, DC]), lC
    }
    const cC = `.InGameUi .${LC}`,
      hC = [cC, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kC = 1e3;

    function QC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC,
        lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aC, LC] = (0, oC.useState)(null);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const oC = new ResizeObserver((() => {
          vC()
        }));
        oC.observe(CC), DC && DC !== CC && oC.observe(DC);
        let aC = [];

        function vC() {
          var PC, AC, vC;
          const bC = CC.getBoundingClientRect(),
            kC = function() {
              const CC = hC.map((CC => document.querySelector(CC))).filter((CC => null !== CC));
              for (const DC of CC) aC.includes(DC) || oC.observe(DC);
              for (const DC of aC) CC.includes(DC) || oC.unobserve(DC);
              return aC = CC, CC
            }(),
            QC = kC.filter((CC => {
              const DC = CC.getBoundingClientRect();
              return DC.width > 0 && DC.height > 0 && bC.left < DC.right + KC && bC.right > DC.left - KC
            }));
          if (0 === QC.length && !lC) return void LC(null);
          const rC = kC.find((CC => CC.matches(cC))),
            yC = Math.max(null !== (PC = null === rC || void 0 === rC ? void 0 : rC.getBoundingClientRect().bottom) && void 0 !== PC ? PC : 0, ...QC.map((CC => CC.getBoundingClientRect().bottom))),
            iC = null !== (AC = null === DC || void 0 === DC || null === (vC = DC.offsetParent) || void 0 === vC ? void 0 : vC.getBoundingClientRect().top) && void 0 !== AC ? AC : 0;
          LC(Math.ceil(yC + KC / 2) - Math.round(iC))
        }
        const bC = setInterval(vC, kC);
        vC(), window.addEventListener("resize", vC);
        const QC = (0, AC.j)(PC.f, vC);
        return () => {
          oC.disconnect(), clearInterval(bC), window.removeEventListener("resize", vC), QC()
        }
      }), [CC, DC, lC]), aC
    }
  },
  7811: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(81),
      aC = lC(46);

    function PC(CC, DC) {
      var lC;
      const [PC, AC] = (0, oC.useState)(null !== (lC = aC.i.getItem(CC)) && void 0 !== lC ? lC : DC);
      return [PC, DC => {
        aC.i.setItem(CC, DC), AC(DC)
      }]
    }
  },
  35729: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      e: () => oC
    });
    const oC = "image/jpeg",
      aC = "jpg"
  },
  35737: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC,
      e: () => vC,
      h: () => bC
    });
    var oC = lC(1941),
      aC = lC(4656),
      PC = lC(125),
      AC = lC(2022),
      KC = lC(35729);

    function LC() {
      return !(0, PC.isMobileApp)() || oC.d.supports("photos")
    }
    async function vC(CC) {
      var DC, lC;
      if ((0, PC.isMobileApp)()) {
        const {
          saved: DC
        } = await oC.d.request("photos.save", {
          data: await (0, aC.c)(CC),
          mimeType: KC.e
        });
        return DC ? "saved" : "denied"
      }
      return (0, PC.isIOS)() && null !== (DC = (lC = navigator).canShare) && void 0 !== DC && DC.call(lC, {
        files: [CC]
      }) ? bC(CC) : ((0, AC.d)(CC, CC.name), "saved")
    }
    async function bC(CC) {
      try {
        return await navigator.share({
          files: [CC]
        }), "shared"
      } catch (DC) {
        if (DC instanceof DOMException && "AbortError" === DC.name) return "NC";
        if (DC instanceof DOMException && "NotAllowedError" === DC.name) return "needsTap";
        throw DC
      }
    }
  },
  35718: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => QC,
      e: () => rC,
      h: () => yC,
      k: () => iC
    });
    var oC = lC(22),
      aC = lC(35694),
      PC = lC(1885),
      AC = lC(35722);
    const KC = 64,
      LC = 8;
    async function vC(CC) {
      try {
        const DC = await createImageBitmap(CC, {
          resizeWidth: KC,
          resizeHeight: KC,
          resizeQuality: "high"
        });
        try {
          const CC = document.createElement("canvas");
          CC.width = KC, CC.height = KC;
          const lC = CC.getContext("2d", {
            willReadFrequently: !0
          });
          return lC.drawImage(DC, 0, 0, KC, KC),
            function(CC) {
              for (let DC = 0; DC < CC.length; DC += 4)
                if (CC[DC] > LC || CC[DC + 1] > LC || CC[DC + 2] > LC) return !1;
              return !0
            }(lC.getImageData(0, 0, KC, KC).data)
        } finally {
          DC.close()
        }
      } catch (DC) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", DC), !1
      }
    }
    var bC = lC(35729);
    const cC = 8294400,
      hC = .92,
      kC = 3;
    class QC extends Error {
      constructor(CC) {
        super(`The photo came out blank ${CC} times`), this.name = "BlankPhotoError"
      }
    }

    function rC() {
      (0, PC.e)(), oC.e.set({
        screenshotMode: !0
      })
    }

    function yC() {
      oC.e.set({
        screenshotMode: !1
      })
    }
    async function iC() {
      const CC = performance.now(),
        DC = await async function(CC, DC) {
          let lC = 0;
          for (; lC < kC;) {
            let aC;
            try {
              aC = await CC()
            } catch (oC) {
              if (0 === lC) throw oC;
              return {
                outcome: "failed",
                error: oC,
                blanks: lC
              }
            }
            if (!await DC(aC)) return {
              outcome: "saved",
              blob: aC,
              blanks: lC
            };
            lC++
          }
          return {
            outcome: "refused",
            blanks: lC
          }
        }((async () => {
          const {
            width: CC,
            height: DC,
            scale: lC
          } = function(CC, DC, lC) {
            const oC = Math.max(1, CC),
              aC = Math.max(1, DC),
              PC = Math.min(Math.max(1, lC), Math.sqrt(cC / (oC * aC)));
            return {
              width: Math.round(oC * PC),
              height: Math.round(aC * PC),
              scale: PC
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await aC.devTools.capturePhoto(CC, DC, {
            scale: lC,
            type: bC.e,
            quality: hC
          })).blob
        }), vC);
      if (DC.blanks > 0) {
        const oC = (0, AC.d)();
        lC.e(315).then((() => lC(43401))).then((lC => {
          let {
            reportBlankPhoto: aC
          } = lC;
          aC(DC.blanks, DC.outcome, CC, oC)
        })).catch((CC => {
          console.warn("Screenshot mode: couldn't report a blank photo", CC)
        }))
      }
      switch (DC.outcome) {
        case "saved":
          return new File([DC.blob], function(CC) {
            const DC = CC => String(CC).padStart(2, "0"),
              lC = `${CC.getFullYear()}${DC(CC.getMonth()+1)}${DC(CC.getDate())}`,
              oC = `${DC(CC.getHours())}${DC(CC.getMinutes())}${DC(CC.getSeconds())}`;
            return `bloxd-${lC}-${oC}.${bC.b}`
          }(new Date), {
            type: bC.e
          });
        case "refused":
          throw new QC(DC.blanks);
        case "failed":
          throw DC.error
      }
    }
  },
  10337: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => rC,
      g: () => QC,
      i: () => kC,
      j: () => hC
    });
    const oC = {
      reason: "matchNotKept"
    };
    const aC = "replays/m/",
      PC = "A-Za-z0-9_",
      AC = new RegExp(`^${aC.replace(/\//g,"\\/")}\\d{8}\\/[${PC}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var KC = lC(191),
      LC = lC(1750),
      vC = lC(137),
      bC = lC(1237),
      cC = lC(10340);

    function hC() {
      const CC = vC.currentUrl.getSearchParam(vC.MATCH_REPLAY_PARAM);
      return null === CC ? null : (vC.currentUrl.removeSearchParam(vC.MATCH_REPLAY_PARAM), function(CC) {
        return "string" === typeof CC && AC.test(CC)
      }(CC) ? CC : null)
    }

    function kC() {
      return vC.currentUrl.getSearchParam(vC.MATCH_REPLAY_PARAM)
    }

    function QC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kC();
      if (null === DC) return CC;
      const lC = new URL(CC, window.location.origin);
      return lC.searchParams.set(vC.MATCH_REPLAY_PARAM, DC), lC.pathname + lC.search + lC.hash
    }
    async function rC(CC) {
      (0, cC.k)(cC.d.matchDownloading);
      try {
        return {
          bytes: await LC.e.getMatchReplay(await bC.userContextManager.getCurrentUserContext(), CC),
          source: {
            fileName: CC.slice(CC.lastIndexOf("/") + 1)
          }
        }
      } catch (lC) {
        const CC = lC instanceof KC.e && 435 === lC.httpCode && ("object" === typeof(DC = lC.responseBody) && null !== DC && DC.reason === oC.reason) ? cC.d.matchNotKept : cC.d.matchDownloadFailed;
        throw new Error(CC.text, {
          cause: lC
        })
      } finally {
        (0, cC.h)(cC.d.matchDownloading)
      }
      var DC
    }
  },
  35696: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    const oC = new Set(["chunkBorders"])
  },
  35694: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      ALL_DEV_TOOLS: () => AC,
      coreDevTools: () => vC,
      devTools: () => LC
    });
    var oC = lC(728),
      aC = lC(1450),
      PC = lC(35696);
    const AC = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function KC() {
      const {
        noaDevTools: CC
      } = await lC.e(277).then((() => lC(43395)));
      return CC
    }
    const LC = new class {
        constructor() {
          this.loadHost = KC, this.tools = AC
        }
        setHost(CC) {
          this.tools = null === CC ? AC : CC.tools, this.loadHost = null === CC ? KC : async () => CC
        }
        supports(CC) {
          return this.tools.has(CC)
        }
        async downloadScene(CC, DC) {
          const lC = await this.loadHost();
          await lC.downloadScene(CC, DC)
        }
        async setAmbientLightIntensity(CC) {
          const DC = await this.loadHost();
          await DC.setAmbientLightIntensity(CC)
        }
        async capturePhoto(CC, DC, lC) {
          return (await this.loadHost()).capturePhoto(CC, DC, lC)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      vC = {
        tools: PC.b,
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
    oC.I && LC.setHost(vC), (0, aC.M)((() => {
      LC.setHost(vC)
    }))
  },
  35903: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      d: () => aC,
      h: () => cC
    });
    var oC = lC(1811);

    function aC(CC) {
      var DC;
      return {
        ...KC.store,
        yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
      }
    }
    const PC = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      AC = {
        ...PC,
        radius: 33,
        target: [0, 3.9, 0]
      },
      KC = {
        player: PC,
        store: AC,
        showcase: {
          ...AC,
          target: [0, 1.9, 0]
        }
      };

    function LC(CC, DC) {
      CC instanceof Promise ? CC.then(DC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : DC(CC)
    }
    class vC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var DC;
        this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
      }
      resize(CC, DC) {
        var lC;
        this.size = {
          width: CC,
          height: DC
        }, null === (lC = this.opened) || void 0 === lC || lC.resize(CC, DC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class bC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), LC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, DC;
        return null !== (CC = null === (DC = this.opened) || void 0 === DC ? void 0 : DC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, DC) {
        var lC;
        null === (lC = this.opened) || void 0 === lC || lC.setCosmetic(CC, DC)
      }
      setNametag(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.setNametag(CC)
      }
      playEmote(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.playEmote(CC)
      }
      setOrbit(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      async untilDrawn(CC) {
        var DC;
        await this.ready, await (null === (DC = this.opened) || void 0 === DC ? void 0 : DC.untilDrawn(CC))
      }
      resize() {
        for (var CC, DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        this.size = lC, null === (CC = this.opened) || void 0 === CC || CC.resize(...lC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const cC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(CC) {
        return new vC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new vC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new vC(this.current().openMobLineup(CC))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(CC, DC) {
        return new bC(this.current().openCharacter(CC, DC))
      }
    }
  },
  35897: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC.c,
      g: () => oC.d,
      i: () => oC.h
    });
    var oC = lC(35903);
    class aC {
      constructor(CC) {
        this.load = CC, this.loaded = null, this.loading = null
      }
      run(CC) {
        return null !== this.loaded ? CC(this.loaded) : (this.loading ??= this.load().then((CC => (this.loaded = CC, CC)), (CC => {
          throw this.loading = null, CC
        })), this.loading.then(CC))
      }
    }
    class PC {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(268), lC.e(285), lC.e(299), lC.e(302), lC.e(92), lC.e(261), lC.e(113), lC.e(274), lC.e(213), lC.e(265), lC.e(137), lC.e(91), lC.e(181)]).then((() => lC(43420))))), this.characterScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(173), lC.e(268), lC.e(285), lC.e(299), lC.e(302), lC.e(92), lC.e(227), lC.e(261), lC.e(113), lC.e(274), lC.e(213), lC.e(265), lC.e(137), lC.e(91), lC.e(286), lC.e(180)]).then((() => lC(43520)))))
      }
      openMob(CC) {
        return this.mobScene.run((DC => DC.openMobPreview(CC)))
      }
      openPet(CC) {
        return this.mobScene.run((DC => DC.openPetPreview(CC)))
      }
      openMobLineup(CC) {
        return this.mobScene.run((DC => DC.openMobLineupPreview(CC)))
      }
      openCharacter(CC, DC) {
        return this.characterScene.run((lC => lC.openCharacterPreview(CC, DC)))
      }
    }
    oC.h.setDefaultHost((() => new PC))
  },
  7893: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      h: () => PC
    });
    var oC = lC(46);
    const aC = "shaderPack";
    async function PC() {
      var CC;
      let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
    }
  },
  35948: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      d: () => PC,
      f: () => aC
    });
    let oC = "/";

    function aC(CC) {
      oC = CC
    }

    function PC() {
      return oC
    }
    let AC = !1;
    async function KC(CC, DC) {
      if (!AC) {
        AC = !0;
        try {
          const [{
            reloadBloxd: oC
          }, {
            NotificationProvider: aC
          }] = await Promise.all([Promise.resolve().then((() => lC(2004))), Promise.resolve().then((() => lC(1607)))]);
          if (!CC || !0 === await aC.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void oC(DC)
        } catch (oC) {
          console.error("Leaving the replay failed", oC)
        }
        AC = !1
      }
    }
  },
  35722: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      g: () => aC
    });
    let oC = null;

    function aC() {
      oC = performance.now()
    }

    function PC() {
      return oC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);