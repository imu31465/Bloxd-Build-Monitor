export const id = 154;
export const ids = [154, 232, 233];
export const modules = {
  36113: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(349),
      fe = Pe(36120);

    function Ee(ee, Me, Pe) {
      const Ee = Object.entries(Me).sort(((ee, Me) => Me[1] - ee[1])),
        Ne = (0, Be.rb)(ee);
      Ne.push(ee ? "\n\n" : "\n");
      for (const [fe, de] of Ee) {
        var Qe, Fe, ge;
        const ee = null !== (Qe = null === Pe || void 0 === Pe || null === (Fe = Pe[fe]) || void 0 === Fe ? void 0 : Fe.icon) && void 0 !== Qe ? Qe : `${fe} Enchantment`;
        Ne.push({
          icon: ee,
          style: {
            fontSize: "1.5rem"
          }
        }), Ne.push({
          str: `${fe} ${null!==(ge=(0,Be.N)(de))&&void 0!==ge?ge:de}\n`
        })
      }
      Ne.push({
        str: "\n"
      });
      for (const [Be, de] of Ee) {
        var Ue, Ke, ke, ie;
        const ee = null !== (Ue = null === Pe || void 0 === Pe || null === (Ke = Pe[Be]) || void 0 === Ke ? void 0 : Ke.icon) && void 0 !== Ue ? Ue : `${Be} Enchantment`,
          Me = null !== (ke = null === Pe || void 0 === Pe || null === (ie = Pe[Be]) || void 0 === ie ? void 0 : ie.description) && void 0 !== ke ? ke : (0, fe.n)(Be);
        Ne.push({
          icon: ee,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Ne.push({
          str: Me,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Ne.push({
          str: "\n"
        })
      }
      return Ne
    }
  },
  36124: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge,
      h: () => ue,
      l: () => Oe,
      m: () => Fe,
      p: () => Re,
      q: () => Ue,
      t: () => ke,
      w: () => me,
      x: () => Ke
    });
    var Be = Pe(340),
      fe = Pe(666),
      Ee = Pe(349),
      Ne = Pe(3122),
      Qe = Pe(36113);

    function Fe(ee, Me) {
      var Pe;
      let {
        player: Be,
        chestOrCreative: fe
      } = ee;
      var Ee;
      return Me < Be.length ? null !== (Ee = Be[Me]) && void 0 !== Ee ? Ee : null : null !== (Pe = fe[Me - Be.length]) && void 0 !== Pe ? Pe : null
    }

    function ge(ee) {
      var Me;
      return null !== (Me = ee.amount) && void 0 !== Me ? Me : 0
    }

    function Ue(ee) {
      return 0 === ee.button || void 0 === ee.button
    }

    function Ke(ee) {
      return !!ee.shiftKey
    }

    function ke(ee) {
      return "touches" in ee || "touch" === ee.pointerType || "pen" === ee.pointerType
    }
    const ie = new Set,
      de = 50;

    function me(ee, Me) {
      var Pe;
      const Be = null === (Pe = ee[Me]) || void 0 === Pe ? void 0 : Pe.displayName;
      return (0, fe.M)(Be) ? "string" !== typeof Me ? "" : (!ie.has(Me) && ie.size < de && (ie.add(Me), console.warn(`No item called "${Me}", so its hover shows the name as given`)), Me) : Be
    }

    function Oe(ee, Me, Pe) {
      var Fe, ge, Ue, Ke, ke, ie, de, Oe, Re, ue, Ze, Se, re, Ie;
      const De = ee.attributes,
        be = null !== (Fe = null === (ge = Me[ee.name]) || void 0 === ge ? void 0 : ge.rootName) && void 0 !== Fe ? Fe : ee.name,
        ve = null !== (Ue = null !== (Ke = De.customDisplayName) && void 0 !== Ke ? Ke : null === (ke = Me[ee.name]) || void 0 === ke ? void 0 : ke.displayName) && void 0 !== Ue ? Ue : me(Me, be);
      let ne = ve;
      const Ae = null === (ie = De.customAttributes) || void 0 === ie ? void 0 : ie.enchantmentTier;
      Ae && (ne = (0, Ee.rb)(ve, {
        colour: Ee.nb[Ae]
      }));
      const ae = null !== (de = null !== (Oe = null !== (Re = function(ee, Me) {
        var Pe;
        if (void 0 === ee || null !== (Pe = Me.customAttributes) && void 0 !== Pe && Pe.author) return ee;
        const fe = (0, Be.xc)(ee);
        return fe.every((ee => "string" === typeof ee)) ? ee : fe.map((ee => "string" === typeof ee ? ee : {
          icon: ee.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(De.customDescription, De)) && void 0 !== Re ? Re : null === (ue = Me[ee.name]) || void 0 === ue ? void 0 : ue.description) && void 0 !== Oe ? Oe : null === (Ze = Me[be]) || void 0 === Ze ? void 0 : Ze.description) && void 0 !== de ? de : "";
      let oe = ae;
      if (null !== (Se = De.customAttributes) && void 0 !== Se && Se.enchantments) oe = (0, Qe.c)(ae, De.customAttributes.enchantments, De.customAttributes.enchantmentData);
      else if (Pe[be]) oe = (0, Ee.rb)(ae), oe.push({
        str: "\n"
      }), oe.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (re = De.customAttributes) && void 0 !== re && re.mobSettings) {
        var we, Je;
        const ee = De.customAttributes.mobSettings;
        var Xe, le;
        if (oe = [], (0, fe.M)(De.customAttributes.health) || (oe.push({
            str: "\n"
          }), oe.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), oe.push({
            str: " "
          }), oe.push({
            str: De.customAttributes.health.toString()
          }), (0, fe.M)(ee.maxHealth) || (oe.push({
            str: "/"
          }), oe.push({
            str: ee.maxHealth.toString()
          }))), !(0, fe.M)(ee.attackDamage) && ee.attackDamage > 0 && (oe.push({
            str: "\n"
          }), oe.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), oe.push({
            str: " "
          }), oe.push({
            str: ee.attackDamage.toString()
          })), !(0, fe.M)(ee.secondaryAttackDamage) && ee.secondaryAttackDamage > 0 && (oe.push({
            str: "\n"
          }), oe.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), oe.push({
            str: " "
          }), oe.push({
            str: ee.secondaryAttackDamage.toString()
          })), (0, fe.M)(ee.baseRunningSpeed) || (oe.push({
            str: "\n"
          }), oe.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), oe.push({
            str: " "
          }), oe.push({
            str: ee.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ee.metaInfo) oe.push({
          str: "\n"
        }), oe.push({
          str: {
            translationKey: "general:has"
          }
        }), oe.push({
          str: " "
        }), oe.push({
          icon: null !== (Xe = null === (le = ee.tameInfo) || void 0 === le ? void 0 : le.saddleItemName) && void 0 !== Xe ? Xe : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (oe.push({
            str: "\n"
          }), oe.push({
            str: "\n"
          }), ee.petInfo && null !== (we = ee.tameInfo) && void 0 !== we && we.supportsFriendship) {
          const Me = Ne.b.getIconsFromFriendshipPoints(ee.petInfo.friendshipPoints);
          for (const ee of Me) oe.push({
            icon: ee,
            style: {
              fontSize: "1.5em"
            }
          });
          oe.push({
            str: "\n"
          });
          const Pe = Ne.b.getMobHungerLevel(ee.petInfo.lastFedAt);
          for (const ee of Ne.b.hungerLevelIcons[Pe]) oe.push({
            icon: ee,
            style: {
              fontSize: "1.5em"
            }
          });
          oe.push({
            str: " "
          }), oe.push({
            str: Ne.b.hungerLevelTranslations[Pe],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ee.tameInfo && null !== (Je = ee.tameInfo) && void 0 !== Je && Je.supportsFriendship) {
          var Ge, Ve;
          let Me = null !== (Ge = ee.tameInfo.likedFoods) && void 0 !== Ge ? Ge : [];
          oe.push({
            str: "\n"
          }), oe.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ne.b.feedTextColours[Ne.b.MobFoodType.Superliked]
            }
          }), oe.push({
            str: " "
          }), null !== (Ve = ee.petInfo) && void 0 !== Ve && Ve.superlikedFoodKnown ? (oe.push({
            icon: ee.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Me = Me.filter((Me => Me !== ee.petInfo.superlikedFood))) : oe.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), oe.push({
            str: "\n"
          }), oe.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ne.b.feedTextColours[Ne.b.MobFoodType.Liked]
            }
          }), oe.push({
            str: " "
          });
          for (const ee of Me) oe.push({
            icon: ee,
            style: {
              fontSize: "1.5em"
            }
          });
          oe.push({
            str: "\n"
          }), oe.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ne.b.feedTextColours[Ne.b.MobFoodType.Neutral]
            }
          }), oe.push({
            str: " "
          });
          for (const Pe of null !== (ye = ee.tameInfo.neutralFoods) && void 0 !== ye ? ye : []) {
            var ye;
            oe.push({
              icon: Pe,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          oe.push({
            str: "\n"
          }), oe.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ne.b.feedTextColours[Ne.b.MobFoodType.Disliked]
            }
          }), oe.push({
            str: " "
          });
          for (const Pe of null !== (Le = ee.tameInfo.dislikedFoods) && void 0 !== Le ? Le : []) {
            var Le;
            oe.push({
              icon: Pe,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        oe.length > 0 ? (oe.shift(), oe.unshift(...(0, Ee.rb)(ae))) : oe = (0, Ee.rb)(ae)
      }
      return {
        name: ne,
        desc: oe,
        fontStyle: null !== (Ie = De.customAttributes) && void 0 !== Ie && Ie.author ? "italic" : "normal"
      }
    }

    function Re(ee, Me, Pe, Be) {
      const fe = Fe(ee, Pe),
        Ee = Fe(ee, Be);
      if (!fe) return !1;
      const Ne = Me[fe.name].armourReduction,
        Qe = Me[Ee.name].armourReduction;
      if (Qe === Ne) {
        var ge, Ue, Ke, ke;
        const ee = null !== (ge = null === (Ue = fe.attributes.customAttributes) || void 0 === Ue ? void 0 : Ue.enchantmentTier) && void 0 !== ge ? ge : "Tier 0",
          Me = null !== (Ke = null === (ke = Ee.attributes.customAttributes) || void 0 === ke ? void 0 : ke.enchantmentTier) && void 0 !== Ke ? Ke : "Tier 0";
        return parseInt(ee.replace("Tier ", "")) >= parseInt(Me.replace("Tier ", ""))
      }
      return Ne > Qe
    }

    function ue(ee) {
      let Me;
      if ("number" === typeof ee) {
        const Pe = document.querySelector(`[data-inven-idx="${ee}"]`);
        if (!Pe) return null;
        Me = Pe.getBoundingClientRect()
      } else Me = ee.getBoundingClientRect();
      return {
        x: Me.left + Me.width / 2,
        y: Me.top + Me.height / 2
      }
    }
  },
  35996: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Oe,
      g: () => Re,
      i: () => ue
    });
    var Be = Pe(59),
      fe = Pe(5289),
      Ee = Pe(1355),
      Ne = Pe(3913),
      Qe = Pe(1702),
      Fe = Pe(1456);

    function ge(ee) {
      let {
        text: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ee.A)(), [Be, ge] = (0, Ne.g)();
      return (0, Fe.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Fe.jsx)("div", {
          className: "CopyTextRowText",
          children: Me
        }), (0, Fe.jsx)(Qe.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, fe.d)(Me).catch((ee => {
              console.error("Failed to copy text:", ee)
            })), ge()
          },
          disabled: Be,
          children: Pe(Be ? "general:copied" : "general:copy")
        })]
      })
    }
    var Ue = Pe(1540),
      Ke = Pe(5522),
      ke = Pe(3440),
      ie = Pe(105),
      de = Pe(2306),
      me = Pe(1576);

    function Oe(ee) {
      let {
        show: Me,
        onClose: Pe
      } = ee;
      const {
        requestedGameNameWithVariation: Be,
        lobbyName: fe,
        shownLobbyName: Ee
      } = (0, de.h)("connectedGame"), Ne = (0, ke.b)(Be, fe, !1);
      return ie.featureFlags.canUseInviteLinks && (0, Fe.jsx)(Ke.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Me,
        close: Pe,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Fe.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Fe.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Fe.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Fe.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Ne ? (0, Fe.jsx)(me.d, {}) : Ne, (0, Fe.jsx)("br", {}), "Lobby Name: ", Ee, (0, Fe.jsx)("br", {}), (0, Fe.jsx)("br", {}), (0, Fe.jsx)("br", {}), (0, Fe.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Fe.jsx)(Re, {})]
        })
      })
    }

    function Re() {
      var ee;
      const Me = null !== (ee = ue(ie.featureFlags.canUseInviteLinks)) && void 0 !== ee ? ee : "Loading Link...";
      return ie.featureFlags.canUseInviteLinks && (0, Fe.jsx)(ge, {
        text: Me
      })
    }

    function ue(ee) {
      const [Me, Pe] = (0, Be.useState)(null);
      return (0, Be.useEffect)((() => {
        if (!ee) return;
        let Me = !0;
        return (0, Ue.z)().then((ee => {
          Me && Pe(ee)
        })).catch((ee => {
          console.error("Failed to get invite link:", ee)
        })), () => {
          Me = !1
        }
      }), [ee]), Me
    }
  },
  36087: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(2306),
      Qe = Pe(1456);

    function Fe(ee) {
      const Me = Math.floor(ee / 3600),
        Pe = Math.floor(ee % 3600 / 60),
        Be = Math.floor(ee % 60),
        fe = `${Pe.toString().padStart(2,"0")}:${Be.toString().padStart(2,"0")}`;
      return Me > 0 ? `${Me}:${fe}` : fe
    }
    const ge = (0, Be.memo)((function(ee) {
      let {
        className: Me
      } = ee;
      const {
        recording: Pe,
        clipping: Be,
        seconds: fe
      } = (0, Ne.h)("replayRecorder");
      return Pe || Be ? (0, Qe.jsxs)("div", {
        className: Ee()("RecordingIndicator", {
          RecordingIndicatorClipping: !Pe
        }, Me),
        "data-camera-keeper": "",
        children: [(0, Qe.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Qe.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: Pe ? "REC" : "CLIP"
        }), Pe && (0, Qe.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Fe(fe)
        })]
      }) : null
    }))
  },
  36254: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1456);
    const Ne = 21,
      Qe = 2 * Math.PI * Ne;

    function Fe(ee) {
      let {
        tier: Me,
        state: Pe,
        progress: Be,
        size: Fe = "large"
      } = ee;
      const ge = fe()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Fe,
        SeasonPassTierNodeLarge: "large" === Fe,
        SeasonPassTierNodeReached: "reached" === Pe,
        SeasonPassTierNodeEarning: "earning" === Pe
      });
      if ("earning" !== Pe || "large" === Fe) return (0, Ee.jsx)("span", {
        className: ge,
        children: (0, Ee.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Me
        })
      });
      const Ue = Math.max(0, Math.min(1, Be));
      return (0, Ee.jsxs)("span", {
        className: ge,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Ue),
        children: [(0, Ee.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Ee.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Ee.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Ne
          }), (0, Ee.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Ne,
            strokeDasharray: `${Ue*Qe} ${Qe}`,
            transform: "rotate(-90 28 28)"
          }), (0, Ee.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Ee.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Me
        })]
      })
    }
  },
  7783: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(36);

    function Ee(ee, Me) {
      var Pe;
      const [Ee, Ne] = (0, Be.useState)(null !== (Pe = fe.k.getItem(ee)) && void 0 !== Pe ? Pe : Me);
      return [Ee, Me => {
        fe.k.setItem(ee, Me), Ne(Me)
      }]
    }
  },
  36157: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ue,
      h: () => Ke
    });
    var Be = Pe(10215),
      fe = Pe(26),
      Ee = Pe(1697),
      Ne = Pe(36127),
      Qe = Pe(36149);
    const Fe = "bedwarsShopKey";
    let ge = null;

    function Ue(ee, Me) {
      const Pe = (0, Qe.u)(ee, (ee => (0, Ne.g)(Me, ee, (0, Be.d)(ee, null))));
      JSON.stringify(Pe) !== JSON.stringify(ge) && (ge = Pe, fe.i.cU(Fe, Pe, !0))
    }

    function Ke() {
      return (0, Ee.i)(Fe, ge)
    }
  },
  36149: (ee, Me, Pe) => {
    Pe.d(Me, {
      i: () => Ee,
      e: () => Ne,
      m: () => Fe,
      p: () => ke,
      q: () => Qe,
      r: () => ie,
      u: () => me,
      v: () => Ke,
      x: () => Ue
    });
    const Be = ["damage", "protection", "generator"];
    var fe = Pe(36127);
    const Ee = {
        columns: 6,
        boardRows: 1,
        maxRows: 3
      },
      Ne = {
        columns: 4,
        boardRows: 2,
        maxRows: 4
      };

    function Qe(ee) {
      const Me = Object.keys(ee);
      return Me.length > 0 && Me.every((Me => !!ee[Me].bedwars))
    }

    function Fe(ee) {
      const Me = [];
      for (const Pe of (0, fe.n)(ee)) {
        const Be = ee[Pe].bedwars;
        Be && Me.push({
          categoryKey: Pe,
          tab: Be.tab
        })
      }
      return Me
    }

    function ge(ee, Me) {
      var Pe, Be;
      return null !== (Pe = null === (Be = Fe(ee).find((ee => ee.tab === Me))) || void 0 === Be ? void 0 : Be.categoryKey) && void 0 !== Pe ? Pe : null
    }

    function Ue(ee, Me) {
      const Pe = ee.bedwars;
      return null !== Pe && void 0 !== Pe && Pe.lost ? "lost" : !1 === ee.canBuy || null !== Pe && void 0 !== Pe && Pe.tiers && Pe.tiers.owned >= Pe.tiers.total ? "done" : Me ? "buy" : "short"
    }

    function Ke(ee) {
      return (0, fe.n)(ee).filter((Me => {
        var Pe;
        return !(null !== (Pe = ee[Me].bedwars) && void 0 !== Pe && Pe.board)
      }))
    }

    function ke(ee) {
      const Me = [];
      for (const fe of Be)
        for (const Be in ee) {
          var Pe;
          const Ee = ee[Be].bedwars;
          (null === Ee || void 0 === Ee || null === (Pe = Ee.board) || void 0 === Pe ? void 0 : Pe.stat) === fe && Ee.tiers && Me.push({
            stat: fe,
            itemKey: Be,
            prices: Ee.board.prices,
            owned: Ee.tiers.owned
          })
        }
      return Me
    }

    function ie(ee, Me) {
      let {
        columns: Pe,
        boardRows: Be
      } = Me, fe = 1;
      for (const {
          categoryKey: Ee
        }
        of Fe(ee)) {
        const Me = ee[Ee].items,
          Ne = Math.ceil(Ke(Me).length / Pe);
        fe = Math.max(fe, ke(Me).length > 0 ? Ne + Be : Ne)
      }
      return fe
    }

    function de(ee, Me) {
      const Pe = ge(ee, "quickBuy");
      return null !== Pe && Object.values(ee[Pe].items).some(Me)
    }

    function me(ee, Me) {
      if (!Qe(ee)) return null;
      const Pe = function(ee) {
        return null !== ge(ee, "quickBuy") ? "quickBuy" : null !== ge(ee, "upgrades") ? "upgrades" : null
      }(ee);
      return {
        opens: Pe && ge(ee, Pe),
        goldDot: de(ee, Me)
      }
    }
  },
  36017: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Be
    });
    const Be = "image/jpeg",
      fe = "jpg"
  },
  36021: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Fe,
      e: () => ge,
      f: () => Ue
    });
    var Be = Pe(1962),
      fe = Pe(4656),
      Ee = Pe(105),
      Ne = Pe(2047),
      Qe = Pe(36017);

    function Fe() {
      return !(0, Ee.isMobileApp)() || Be.e.supports("photos")
    }
    async function ge(ee) {
      var Me, Pe;
      if ((0, Ee.isMobileApp)()) {
        const {
          saved: Me
        } = await Be.e.request("photos.save", {
          data: await (0, fe.f)(ee),
          mimeType: Qe.d
        });
        return Me ? "saved" : "denied"
      }
      return (0, Ee.isIOS)() && null !== (Me = (Pe = navigator).canShare) && void 0 !== Me && Me.call(Pe, {
        files: [ee]
      }) ? Ue(ee) : ((0, Ne.d)(ee, ee.name), "saved")
    }
    async function Ue(ee) {
      try {
        return await navigator.share({
          files: [ee]
        }), "shared"
      } catch (Me) {
        if (Me instanceof DOMException && "AbortError" === Me.name) return "Le";
        if (Me instanceof DOMException && "NotAllowedError" === Me.name) return "needsTap";
        throw Me
      }
    }
  },
  36005: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => de,
      c: () => me,
      d: () => Oe,
      e: () => Re
    });
    var Be = Pe(24),
      fe = Pe(35973),
      Ee = Pe(1901),
      Ne = Pe(36013);
    const Qe = 64,
      Fe = 8;
    async function ge(ee) {
      try {
        const Me = await createImageBitmap(ee, {
          resizeWidth: Qe,
          resizeHeight: Qe,
          resizeQuality: "high"
        });
        try {
          const ee = document.createElement("canvas");
          ee.width = Qe, ee.height = Qe;
          const Pe = ee.getContext("2d", {
            willReadFrequently: !0
          });
          return Pe.drawImage(Me, 0, 0, Qe, Qe),
            function(ee) {
              for (let Me = 0; Me < ee.length; Me += 4)
                if (ee[Me] > Fe || ee[Me + 1] > Fe || ee[Me + 2] > Fe) return !1;
              return !0
            }(Pe.getImageData(0, 0, Qe, Qe).data)
        } finally {
          Me.close()
        }
      } catch (Me) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Me), !1
      }
    }
    var Ue = Pe(36017);
    const Ke = 8294400,
      ke = .92,
      ie = 3;
    class de extends Error {
      constructor(ee) {
        super(`The photo came out blank ${ee} times`), this.name = "BlankPhotoError"
      }
    }

    function me() {
      (0, Ee.g)(), Be.d.set({
        screenshotMode: !0
      })
    }

    function Oe() {
      Be.d.set({
        screenshotMode: !1
      })
    }
    async function Re() {
      const ee = performance.now(),
        Me = await async function(ee, Me) {
          let Pe = 0;
          for (; Pe < ie;) {
            let fe;
            try {
              fe = await ee()
            } catch (Be) {
              if (0 === Pe) throw Be;
              return {
                outcome: "failed",
                error: Be,
                blanks: Pe
              }
            }
            if (!await Me(fe)) return {
              outcome: "saved",
              blob: fe,
              blanks: Pe
            };
            Pe++
          }
          return {
            outcome: "refused",
            blanks: Pe
          }
        }((async () => {
          const {
            width: ee,
            height: Me,
            scale: Pe
          } = function(ee, Me, Pe) {
            const Be = Math.max(1, ee),
              fe = Math.max(1, Me),
              Ee = Math.min(Math.max(1, Pe), Math.sqrt(Ke / (Be * fe)));
            return {
              width: Math.round(Be * Ee),
              height: Math.round(fe * Ee),
              scale: Ee
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await fe.devTools.capturePhoto(ee, Me, {
            scale: Pe,
            type: Ue.d,
            quality: ke
          })).blob
        }), ge);
      if (Me.blanks > 0) {
        const Be = (0, Ne.e)();
        Pe.e(321).then((() => Pe(43869))).then((Pe => {
          let {
            reportBlankPhoto: fe
          } = Pe;
          fe(Me.blanks, Me.outcome, ee, Be)
        })).catch((ee => {
          console.warn("Screenshot mode: couldn't report a blank photo", ee)
        }))
      }
      switch (Me.outcome) {
        case "saved":
          return new File([Me.blob], function(ee) {
            const Me = ee => String(ee).padStart(2, "0"),
              Pe = `${ee.getFullYear()}${Me(ee.getMonth()+1)}${Me(ee.getDate())}`,
              Be = `${Me(ee.getHours())}${Me(ee.getMinutes())}${Me(ee.getSeconds())}`;
            return `bloxd-${Pe}-${Be}.${Ue.c}`
          }(new Date), {
            type: Ue.d
          });
        case "refused":
          throw new de(Me.blanks);
        case "failed":
          throw Me.error
      }
    }
  },
  36127: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      g: () => Ee,
      j: () => fe,
      l: () => Fe,
      n: () => Ne
    });
    var Be = Pe(666);

    function fe(ee, Me) {
      return !(0, Be.M)(Me) && !(0, Be.M)(ee) && Me in ee
    }

    function Ee(ee, Me, Pe) {
      var fe, Ee;
      return (isNaN(Pe) || (0, Be.M)(Me.currency) || !(0, Be.M)(ee) && Me.currency in ee && Pe <= ee[Me.currency].amount) && (null === (fe = Me.canBuy) || void 0 === fe || fe) && !(null !== (Ee = Me.hidden) && void 0 !== Ee && Ee)
    }

    function Ne(ee) {
      return ee ? Object.keys(ee).sort(((Me, Pe) => {
        var Be, fe, Ee, Ne;
        const Qe = (null !== (Be = null === (fe = ee[Pe]) || void 0 === fe ? void 0 : fe.sortPriority) && void 0 !== Be ? Be : 0) - (null !== (Ee = null === (Ne = ee[Me]) || void 0 === Ne ? void 0 : Ne.sortPriority) && void 0 !== Ee ? Ee : 0);
        return 0 !== Qe ? Qe : Me.localeCompare(Pe)
      })) : []
    }
    const Qe = 3e3,
      Fe = "openShopOnCategory"
  },
  35977: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    const Be = new Set(["chunkBorders"])
  },
  35973: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      ALL_DEV_TOOLS: () => Ne,
      coreDevTools: () => ge,
      devTools: () => Fe
    });
    var Be = Pe(696),
      fe = Pe(1471),
      Ee = Pe(35977);
    const Ne = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Qe() {
      const {
        noaDevTools: ee
      } = await Pe.e(283).then((() => Pe(43867)));
      return ee
    }
    const Fe = new class {
        constructor() {
          this.loadHost = Qe, this.tools = Ne
        }
        setHost(ee) {
          this.tools = null === ee ? Ne : ee.tools, this.loadHost = null === ee ? Qe : async () => ee
        }
        supports(ee) {
          return this.tools.has(ee)
        }
        async downloadScene(ee, Me) {
          const Pe = await this.loadHost();
          await Pe.downloadScene(ee, Me)
        }
        async setAmbientLightIntensity(ee) {
          const Me = await this.loadHost();
          await Me.setAmbientLightIntensity(ee)
        }
        async capturePhoto(ee, Me, Pe) {
          return (await this.loadHost()).capturePhoto(ee, Me, Pe)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      ge = {
        tools: Ee.e,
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
    Be.E && Fe.setHost(ge), (0, fe.S)((() => {
      Fe.setHost(ge)
    }))
  },
  36202: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      f: () => fe,
      j: () => Ke
    });
    var Be = Pe(1820);

    function fe(ee) {
      var Me;
      return {
        ...Qe.store,
        yaw: Qe.store.yaw + (null !== (Me = Be.e[ee].previewYaw) && void 0 !== Me ? Me : 0)
      }
    }
    const Ee = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Ne = {
        ...Ee,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Qe = {
        player: Ee,
        store: Ne,
        showcase: {
          ...Ne,
          target: [0, 1.9, 0]
        }
      };

    function Fe(ee, Me) {
      ee instanceof Promise ? ee.then(Me).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Me(ee)
    }
    class ge {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Fe(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Me;
        this.view = ee, null === (Me = this.opened) || void 0 === Me || Me.show(ee)
      }
      resize(ee, Me) {
        var Pe;
        this.size = {
          width: ee,
          height: Me
        }, null === (Pe = this.opened) || void 0 === Pe || Pe.resize(ee, Me)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class Ue {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Fe(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Me;
        return null !== (ee = null === (Me = this.opened) || void 0 === Me ? void 0 : Me.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Me) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setCosmetic(ee, Me)
      }
      setNametag(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.setNametag(ee)
      }
      playEmote(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.playEmote(ee)
      }
      setOrbit(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      async untilDrawn(ee) {
        var Me;
        await this.ready, await (null === (Me = this.opened) || void 0 === Me ? void 0 : Me.untilDrawn(ee))
      }
      resize() {
        for (var ee, Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        this.size = Pe, null === (ee = this.opened) || void 0 === ee || ee.resize(...Pe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const Ke = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ee) {
        this.host = ee
      }
      setDefaultHost(ee) {
        this.makeDefault = ee
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ee) {
        return new ge(this.current().openMob(ee))
      }
      openPet(ee) {
        return new ge(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new ge(this.current().openMobLineup(ee))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Me) {
        return new Ue(this.current().openCharacter(ee, Me))
      }
    }
  },
  36198: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be.e,
      g: () => Be.f,
      i: () => Be.j
    });
    var Be = Pe(36202);
    class fe {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class Ee {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(274), Pe.e(290), Pe.e(305), Pe.e(308), Pe.e(95), Pe.e(267), Pe.e(118), Pe.e(280), Pe.e(219), Pe.e(271), Pe.e(136), Pe.e(94), Pe.e(186)]).then((() => Pe(43880))))), this.characterScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(177), Pe.e(274), Pe.e(290), Pe.e(305), Pe.e(308), Pe.e(95), Pe.e(236), Pe.e(267), Pe.e(118), Pe.e(280), Pe.e(219), Pe.e(271), Pe.e(136), Pe.e(94), Pe.e(291), Pe.e(185)]).then((() => Pe(43973)))))
      }
      openMob(ee) {
        return this.mobScene.run((Me => Me.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Me => Me.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Me => Me.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Me) {
        return this.characterScene.run((Pe => Pe.openCharacterPreview(ee, Me)))
      }
    }
    Be.j.setDefaultHost((() => new Ee))
  },
  36013: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => fe
    });
    let Be = null;

    function fe() {
      Be = performance.now()
    }

    function Ee() {
      return Be
    }
  },
  36244: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke,
      i: () => Ue,
      j: () => Ke,
      n: () => ge,
      r: () => Fe
    });
    var Be = Pe(1408),
      fe = Pe(3738),
      Ee = Pe(1820);
    const Ne = Be.u.filter((ee => !Ee.m.includes(ee)));

    function Qe(ee, Me) {
      return Ne.includes(ee) && "string" === typeof Me && (0, fe.f)(ee, Me)
    }

    function Fe(ee) {
      const Me = {};
      for (const Pe of Ne) {
        const Be = ee[Pe];
        void 0 !== Be && Qe(Pe, Be) && (Me[Pe] = Be)
      }
      return Me
    }

    function ge(ee) {
      return 0 === Object.keys(ee).length
    }

    function Ue(ee, Me) {
      return Object.entries(ee).every((ee => {
        let [Pe, Be] = ee;
        return Me[Pe] === Be
      }))
    }

    function Ke(ee, Me) {
      return Ue(ee, Me) && Ue(Me, ee)
    }

    function ke(ee, Me, Pe) {
      return ee.some(((ee, Be) => Be !== Pe && !ge(ee) && Ke(ee, Me)))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);