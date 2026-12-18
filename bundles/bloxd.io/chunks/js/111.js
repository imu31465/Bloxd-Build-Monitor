export const id = 111;
export const ids = [111, 289, 290];
export const modules = {
  38890: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      e: () => Ye,
      g: () => te,
      k: () => ye
    });
    var Me = Ne(459),
      qe = Ne(38896);

    function ye(ee) {
      return Object.entries(ee).sort(((ee, Pe) => Pe[1] - ee[1]))
    }

    function Ye(ee, Pe) {
      var Ne, Me;
      return null !== (Ne = null === Pe || void 0 === Pe || null === (Me = Pe[ee]) || void 0 === Me ? void 0 : Me.icon) && void 0 !== Ne ? Ne : `${ee} Enchantment`
    }

    function te(ee, Pe) {
      var Ne;
      return `${ee}\xa0${null!==(Ne=(0,Me.H)(Pe))&&void 0!==Ne?Ne:Pe}`
    }

    function le(ee, Pe, Ne) {
      const le = ye(Pe),
        se = (0, Me.sb)(ee);
      se.push(ee ? "\n\n" : "\n");
      for (const [Me, qe] of le) se.push({
        icon: Ye(Me, Ne),
        style: {
          fontSize: "1.5rem"
        }
      }), se.push({
        str: `${te(Me,qe)}\n`
      });
      se.push({
        str: "\n"
      });
      for (const [Me, ye] of le) {
        var Qe, xe;
        const ee = Ye(Me, Ne),
          Pe = null !== (Qe = null === Ne || void 0 === Ne || null === (xe = Ne[Me]) || void 0 === xe ? void 0 : xe.description) && void 0 !== Qe ? Qe : (0, qe.f)(Me);
        se.push({
          icon: ee,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), se.push({
          str: Pe,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), se.push({
          str: "\n"
        })
      }
      return se
    }
  },
  38959: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => he,
      h: () => xe,
      l: () => Re,
      n: () => Qe,
      p: () => He,
      r: () => me,
      t: () => Le,
      x: () => ue,
      y: () => Xe
    });
    var Me = Ne(746),
      qe = Ne(792),
      ye = Ne(3302),
      Ye = Ne(38976),
      te = Ne(38968),
      le = Ne(6479);
    const se = 420,
      Qe = 200,
      xe = .146,
      Re = 16;

    function Le(ee, Pe) {
      const Ne = (ee - 2 * Re) / le.d,
        Me = Math.floor(Math.min(Pe, se, Ne));
      return Me >= Qe ? Me : 0
    }

    function me(ee, Pe) {
      const Ne = ee.slice(-Me.b.length),
        qe = new Uint32Array(Me.b.length);
      for (let Ye = 0; Ye < Me.b.length; Ye++) {
        var ye;
        const ee = null !== (ye = Ne[Ye]) && void 0 !== ye ? ye : null,
          Me = null === ee ? void 0 : Pe(ee.name);
        void 0 !== Me && (qe[Ye] = Me | de(ee) << 16)
      }
      return qe
    }
    const he = 15;

    function ue(ee, Pe, Ne) {
      return Ne || !ee && !Pe ? "still" : ee && Pe ? "glint_animated" : ee ? "glint" : "animated"
    }

    function He(ee) {
      return ee.some((ee => ee >>> 16 > 0))
    }

    function Xe(ee) {
      const Pe = void 0 !== ee.pet && null !== (0, te.g)(ee.pet),
        Ne = void 0 !== ee.aura && null !== (0, te.d)(ee.aura);
      return !(!Pe && !Ne) || qe.p.some((Pe => {
        var Ne, Me;
        const qe = ee[Pe],
          te = void 0 === qe || null === (Ne = (0, ye.j)(Pe, qe)) || void 0 === Ne ? void 0 : Ne.attachments;
        return null !== (Me = null === te || void 0 === te ? void 0 : te.some((ee => {
          var Pe;
          return void 0 !== ee.animation || void 0 !== (0, Ye.b)(null !== (Pe = ee.texture) && void 0 !== Pe ? Pe : ee.modelGlb)
        }))) && void 0 !== Me && Me
      }))
    }

    function de(ee) {
      var Pe, Ne;
      const Me = null === ee || void 0 === ee || null === (Pe = ee.attributes) || void 0 === Pe || null === (Ne = Pe.customAttributes) || void 0 === Ne ? void 0 : Ne.enchantmentTier,
        qe = "string" === typeof Me ? /^Tier ([1-5])$/.exec(Me) : null;
      return null === qe ? 0 : Number(qe[1])
    }
  },
  38901: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re,
      g: () => Fe,
      h: () => de,
      i: () => Qe,
      j: () => Ve,
      n: () => Le,
      r: () => he,
      t: () => Xe,
      w: () => xe,
      z: () => me
    });
    var Me = Ne(746),
      qe = Ne(449),
      ye = Ne(755),
      Ye = Ne(459),
      te = Ne(3946),
      le = Ne(38907),
      se = Ne(38890);

    function Qe(ee, Pe) {
      var Ne;
      let {
        player: Me,
        chestOrCreative: qe
      } = ee;
      var ye;
      return Pe < Me.length ? null !== (ye = Me[Pe]) && void 0 !== ye ? ye : null : null !== (Ne = qe[Pe - Me.length]) && void 0 !== Ne ? Ne : null
    }

    function xe(ee, Pe) {
      var Ne, qe;
      const ye = ee.player.length;
      if (Pe >= ye || !ee.chest) return [0, ye - Me.b.length];
      const [Ye, te] = null !== (Ne = null === (qe = (0, le.c)(ee.chest.type)) || void 0 === qe ? void 0 : qe.quickMoveRange) && void 0 !== Ne ? Ne : [0, ee.chest.numSlots];
      return [ye + Ye, ye + te]
    }

    function Re(ee) {
      var Pe;
      return null !== (Pe = ee.amount) && void 0 !== Pe ? Pe : 0
    }

    function Le(ee) {
      return 0 === ee.button || void 0 === ee.button
    }

    function me(ee) {
      return !!ee.shiftKey
    }

    function he(ee) {
      return "touches" in ee || "touch" === ee.pointerType || "pen" === ee.pointerType
    }
    const ue = new Set,
      He = 50;

    function Xe(ee, Pe) {
      var Ne;
      const Me = null === (Ne = ee[Pe]) || void 0 === Ne ? void 0 : Ne.displayName;
      return (0, ye.B)(Me) ? "string" !== typeof Pe ? "" : (!ue.has(Pe) && ue.size < He && (ue.add(Pe), console.warn(`No item called "${Pe}", so its hover shows the name as given`)), Pe) : Me
    }

    function de(ee, Pe, Ne) {
      var Me, le, Qe, xe, Re, Le, me, he, ue, He, de, Ve, Fe, Se;
      const Ze = ee.attributes,
        je = null !== (Me = null === (le = Pe[ee.name]) || void 0 === le ? void 0 : le.rootName) && void 0 !== Me ? Me : ee.name,
        Ke = null !== (Qe = null !== (xe = Ze.customDisplayName) && void 0 !== xe ? xe : null === (Re = Pe[ee.name]) || void 0 === Re ? void 0 : Re.displayName) && void 0 !== Qe ? Qe : Xe(Pe, je);
      let ze = Ke;
      const We = null === (Le = Ze.customAttributes) || void 0 === Le ? void 0 : Le.enchantmentTier;
      We && (ze = (0, Ye.sb)(Ke, {
        colour: Ye.lb[We]
      }));
      const ke = null !== (me = null !== (he = null !== (ue = function(ee, Pe) {
        var Ne;
        if (void 0 === ee || null !== (Ne = Pe.customAttributes) && void 0 !== Ne && Ne.author) return ee;
        const Me = (0, qe.dc)(ee);
        return Me.every((ee => "string" === typeof ee)) ? ee : Me.map((ee => "string" === typeof ee ? ee : {
          icon: ee.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Ze.customDescription, Ze)) && void 0 !== ue ? ue : null === (He = Pe[ee.name]) || void 0 === He ? void 0 : He.description) && void 0 !== he ? he : null === (de = Pe[je]) || void 0 === de ? void 0 : de.description) && void 0 !== me ? me : "";
      let De = ke;
      if (null !== (Ve = Ze.customAttributes) && void 0 !== Ve && Ve.enchantments) De = (0, se.b)(ke, Ze.customAttributes.enchantments, Ze.customAttributes.enchantmentData);
      else if (Ne[je]) De = (0, Ye.sb)(ke), De.push({
        str: "\n"
      }), De.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (Fe = Ze.customAttributes) && void 0 !== Fe && Fe.mobSettings) {
        var Je, ve;
        const ee = Ze.customAttributes.mobSettings;
        var pe, Ae;
        if (De = [], (0, ye.B)(Ze.customAttributes.health) || (De.push({
            str: "\n"
          }), De.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), De.push({
            str: " "
          }), De.push({
            str: Ze.customAttributes.health.toString()
          }), (0, ye.B)(ee.maxHealth) || (De.push({
            str: "/"
          }), De.push({
            str: ee.maxHealth.toString()
          }))), !(0, ye.B)(ee.attackDamage) && ee.attackDamage > 0 && (De.push({
            str: "\n"
          }), De.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), De.push({
            str: " "
          }), De.push({
            str: ee.attackDamage.toString()
          })), !(0, ye.B)(ee.secondaryAttackDamage) && ee.secondaryAttackDamage > 0 && (De.push({
            str: "\n"
          }), De.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), De.push({
            str: " "
          }), De.push({
            str: ee.secondaryAttackDamage.toString()
          })), (0, ye.B)(ee.baseRunningSpeed) || (De.push({
            str: "\n"
          }), De.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), De.push({
            str: " "
          }), De.push({
            str: ee.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ee.metaInfo) De.push({
          str: "\n"
        }), De.push({
          str: {
            translationKey: "general:has"
          }
        }), De.push({
          str: " "
        }), De.push({
          icon: null !== (pe = null === (Ae = ee.tameInfo) || void 0 === Ae ? void 0 : Ae.saddleItemName) && void 0 !== pe ? pe : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (De.push({
            str: "\n"
          }), De.push({
            str: "\n"
          }), ee.petInfo && null !== (Je = ee.tameInfo) && void 0 !== Je && Je.supportsFriendship) {
          const Pe = te.c.getIconsFromFriendshipPoints(ee.petInfo.friendshipPoints);
          for (const ee of Pe) De.push({
            icon: ee,
            style: {
              fontSize: "1.5em"
            }
          });
          De.push({
            str: "\n"
          });
          const Ne = te.c.getMobHungerLevel(ee.petInfo.lastFedAt);
          for (const ee of te.c.hungerLevelIcons[Ne]) De.push({
            icon: ee,
            style: {
              fontSize: "1.5em"
            }
          });
          De.push({
            str: " "
          }), De.push({
            str: te.c.hungerLevelTranslations[Ne],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ee.tameInfo && null !== (ve = ee.tameInfo) && void 0 !== ve && ve.supportsFriendship) {
          var ne, Ue;
          let Pe = null !== (ne = ee.tameInfo.likedFoods) && void 0 !== ne ? ne : [];
          De.push({
            str: "\n"
          }), De.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: te.c.feedTextColours[te.c.MobFoodType.Superliked]
            }
          }), De.push({
            str: " "
          }), null !== (Ue = ee.petInfo) && void 0 !== Ue && Ue.superlikedFoodKnown ? (De.push({
            icon: ee.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Pe = Pe.filter((Pe => Pe !== ee.petInfo.superlikedFood))) : De.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), De.push({
            str: "\n"
          }), De.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: te.c.feedTextColours[te.c.MobFoodType.Liked]
            }
          }), De.push({
            str: " "
          });
          for (const ee of Pe) De.push({
            icon: ee,
            style: {
              fontSize: "1.5em"
            }
          });
          De.push({
            str: "\n"
          }), De.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: te.c.feedTextColours[te.c.MobFoodType.Neutral]
            }
          }), De.push({
            str: " "
          });
          for (const Ne of null !== (we = ee.tameInfo.neutralFoods) && void 0 !== we ? we : []) {
            var we;
            De.push({
              icon: Ne,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          De.push({
            str: "\n"
          }), De.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: te.c.feedTextColours[te.c.MobFoodType.Disliked]
            }
          }), De.push({
            str: " "
          });
          for (const Ne of null !== (Ee = ee.tameInfo.dislikedFoods) && void 0 !== Ee ? Ee : []) {
            var Ee;
            De.push({
              icon: Ne,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        De.length > 0 ? (De.shift(), De.unshift(...(0, Ye.sb)(ke))) : De = (0, Ye.sb)(ke)
      }
      return {
        name: ze,
        desc: De,
        fontStyle: null !== (Se = Ze.customAttributes) && void 0 !== Se && Se.author ? "italic" : "normal"
      }
    }

    function Ve(ee, Pe, Ne, Me) {
      const qe = Qe(ee, Ne),
        ye = Qe(ee, Me);
      if (!qe) return !1;
      const Ye = Pe[qe.name].armourReduction,
        te = Pe[ye.name].armourReduction;
      if (te === Ye) {
        var le, se, xe, Re;
        const ee = null !== (le = null === (se = qe.attributes.customAttributes) || void 0 === se ? void 0 : se.enchantmentTier) && void 0 !== le ? le : "Tier 0",
          Pe = null !== (xe = null === (Re = ye.attributes.customAttributes) || void 0 === Re ? void 0 : Re.enchantmentTier) && void 0 !== xe ? xe : "Tier 0";
        return parseInt(ee.replace("Tier ", "")) >= parseInt(Pe.replace("Tier ", ""))
      }
      return Ye > te
    }

    function Fe(ee) {
      let Pe;
      if ("number" === typeof ee) {
        const Ne = document.querySelector(`[data-inven-idx="${ee}"]`);
        if (!Ne) return null;
        Pe = Ne.getBoundingClientRect()
      } else Pe = ee.getBoundingClientRect();
      return {
        x: Pe.left + Pe.width / 2,
        y: Pe.top + Pe.height / 2
      }
    }
  },
  38777: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Le,
      h: () => me,
      i: () => he
    });
    var Me = Ne(1623),
      qe = Ne(64),
      ye = Ne(38783),
      Ye = Ne(1802),
      te = Ne(7031),
      le = Ne(4200),
      se = Ne(99),
      Qe = Ne(2705),
      xe = Ne(1982),
      Re = Ne(1411);

    function Le(ee) {
      let {
        show: Pe,
        onClose: Ne
      } = ee;
      const {
        requestedGameNameWithVariation: qe,
        lobbyName: ye,
        shownLobbyName: Ye
      } = (0, Qe.m)("connectedGame"), Le = (0, le.d)(qe, ye, !1);
      return se.featureFlags.canUseInviteLinks && (0, Re.jsx)(te.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Pe,
        close: Ne,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Re.jsxs)(Me.e, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Re.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Re.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Re.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Le ? (0, Re.jsx)(xe.b, {}) : Le, (0, Re.jsx)("br", {}), "Lobby Name: ", Ye, (0, Re.jsx)("br", {}), (0, Re.jsx)("br", {}), (0, Re.jsx)("br", {}), (0, Re.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Re.jsx)(me, {})]
        })
      })
    }

    function me() {
      var ee;
      const Pe = null !== (ee = he(se.featureFlags.canUseInviteLinks)) && void 0 !== ee ? ee : "Loading Link...";
      return se.featureFlags.canUseInviteLinks && (0, Re.jsx)(ye.b, {
        text: Pe
      })
    }

    function he(ee) {
      const [Pe, Ne] = (0, qe.useState)(null);
      return (0, qe.useEffect)((() => {
        if (!ee) return;
        let Pe = !0;
        return (0, Ye.D)().then((ee => {
          Pe && Ne(ee)
        })).catch((ee => {
          console.error("Failed to get invite link:", ee)
        })), () => {
          Pe = !1
        }
      }), [ee]), Pe
    }
  },
  38682: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => He
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(80),
      te = Ne(38687),
      le = Ne(38667),
      se = Ne(10322),
      Qe = Ne(5255),
      xe = Ne(5060),
      Re = Ne(1449),
      Le = Ne(38695),
      me = Ne(1159),
      he = Ne(5260),
      ue = Ne(1411);

    function He(ee) {
      let {
        tabs: Pe,
        value: Ne,
        onChange: Me,
        ariaLabel: He,
        reselectable: Xe,
        rowRef: de,
        swipeable: Ve = !1,
        dropdown: Fe = !1
      } = ee;
      const Se = (0, ye.useRef)(null),
        Ze = null !== de && void 0 !== de ? de : Se,
        {
          tabs: je,
          body: Ke,
          pageTabs: ze
        } = (0, ye.useContext)(le.j);
      (0, se.d)(Ke, Ve && null !== je, (ee => {
        const qe = Pe.findIndex((ee => ee.value === Ne)),
          ye = Pe[qe + ee];
        void 0 !== ye && Me(ye.value)
      }));
      const We = (0, me.l)(Re.m) || Fe || ze,
        ke = ze && Pe.length < 2;
      if ((0, Le.d)(Ze, {
          attached: null !== je && !ke
        }), (0, ye.useLayoutEffect)((() => {
          const ee = Ze.current,
            Pe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".SegmentedToggleOptionSelected");
          ee && Pe && (0, he.b)(ee, Pe, "x")
        }), [Ne, je, Ze, We]), null === je || ke) return null;
      const De = Pe.map((ee => ({
        value: ee.value,
        label: (0, ue.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": ee.value,
          children: [(0, ue.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, ue.jsx)(te.e, {
              icon: ee.icon
            })
          }), (0, ue.jsx)("span", {
            className: "MenuBarTabLabel",
            children: ee.label
          })]
        }),
        ariaLabel: ee.label
      })));
      return (0, Ye.createPortal)((0, ue.jsxs)("div", {
        ref: Ze,
        className: qe()({
          MenuBarTabsDropdown: We,
          MenuBarTabs: !We
        }),
        children: [We && (0, ue.jsx)(Qe.d, {
          options: De,
          value: Ne,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: ee => {
            Me(ee.value)
          }
        }), !We && (0, ue.jsx)(xe.d, {
          options: De,
          value: Ne,
          padTabs: "2",
          ariaLabel: He,
          reselectable: Xe,
          onChange: Me
        })]
      }), je)
    }
  },
  38675: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ue,
      d: () => Xe,
      f: () => He
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(38667),
      te = Ne(38682),
      le = Ne(38704),
      se = Ne(38707),
      Qe = Ne(1449),
      xe = Ne(1159),
      Re = Ne(5260),
      Le = Ne(23),
      me = Ne(4525),
      he = Ne(1411);
    const ue = (0, ye.forwardRef)((function(ee, Pe) {
      let {
        className: Ne,
        bleed: Me = !1,
        clearFoot: ye = !1,
        ...Ye
      } = ee;
      return (0, he.jsx)("div", {
        ref: Pe,
        className: qe()("FullScreenMenu", {
          FullScreenMenuBleed: Me,
          FullScreenMenuClearFoot: ye
        }, Ne),
        ...Ye
      })
    }));

    function He() {
      const {
        gameState: ee
      } = (0, Le.m)(["gameState"]);
      return (0, xe.l)(Qe.e) ? "upright" : !(0, Le.h)(ee) && (0, me.l)() ? "sideways" : null
    }

    function Xe(ee) {
      let {
        tabs: Pe,
        value: Ne,
        onChange: Me,
        ariaLabel: Qe,
        reselectable: xe = !1,
        swipeable: Le = !1,
        tabsRef: me,
        tallTabs: ue = !1,
        children: Xe
      } = ee;
      const de = null !== He(),
        {
          pageTabs: Ve
        } = (0, ye.useContext)(Ye.j);
      (0, Ye.l)(!de && !Ve);
      const Fe = (0, ye.useRef)(null),
        Se = (0, ye.useCallback)((ee => {
          Fe.current = ee, null === me || void 0 === me || me(ee)
        }), [me]);
      return (0, ye.useLayoutEffect)((() => {
        const ee = Fe.current,
          Pe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".ActiveMenuSideBarBodyTab");
        ee && Pe && (0, Re.b)(ee, Pe, "y")
      }), [Ne, de]), (0, he.jsxs)("div", {
        className: qe()("TabbedMenu", {
          TabbedMenuTabsInBar: de,
          TabbedMenuUnderBar: Ve && !de
        }),
        children: [de && (0, he.jsx)(te.d, {
          tabs: Pe,
          value: Ne,
          onChange: Me,
          ariaLabel: Qe,
          reselectable: xe,
          swipeable: Le,
          dropdown: !0
        }), !de && (0, he.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!Ve && (0, he.jsx)(le.h, {
            place: "tabs"
          }), (0, he.jsx)("div", {
            ref: Se,
            className: "TabbedMenuTabs",
            children: (0, he.jsx)(se.e, {
              items: Pe.map((ee => ({
                id: ee.value,
                title: ee.label,
                icon: ee.icon,
                redDot: !1
              }))),
              selectedItemId: Ne,
              ariaLabel: Qe,
              onClick: ee => {
                (ee !== Ne || xe) && Me(ee)
              },
              tall: ue
            })
          })]
        }), (0, he.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: Xe
        })]
      })
    }
  },
  38704: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => he,
      h: () => ue
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(23),
      te = Ne(12851),
      le = Ne(1381),
      se = Ne(1394),
      Qe = Ne(1389),
      xe = Ne(1535),
      Re = Ne(1874),
      Le = Ne(1974),
      me = Ne(1411);

    function he(ee) {
      let {
        className: Pe,
        labelClassName: Ne,
        quiet: Me,
        titled: qe,
        analyticsClick: ye
      } = ee;
      const {
        t: Ye
      } = (0, xe.D)(), le = Ye("settingsMenu:exitGame");
      return (0, me.jsx)(Le.R, {
        quiet: Me,
        className: Pe,
        analyticsClick: ye,
        title: qe ? le : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, te.b)()
        },
        children: (0, me.jsxs)("span", {
          className: Ne,
          children: [(0, me.jsx)(Re.b, {
            name: "right-from-bracket"
          }), (0, me.jsx)("span", {
            className: "LeaveLobbyText",
            children: le
          })]
        })
      })
    }
    const ue = (0, Me.memo)((function(ee) {
      let {
        place: Pe
      } = ee;
      const {
        gameState: Ne
      } = (0, Ye.m)(["gameState"]), Me = (0, Qe.L)((0, se.e)((0, le.n)()));
      return "inGame" !== Ne || "page" !== (null === Me || void 0 === Me ? void 0 : Me.kind) ? null : (0, me.jsx)(he, {
        quiet: !0,
        className: ye()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === Pe,
          MenuPageLeaveOnTabs: "tabs" === Pe
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === Pe,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, Qe.q)(Me)
        }
      })
    }))
  },
  38875: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(2705),
      te = Ne(1411);

    function le(ee) {
      const Pe = Math.floor(ee / 3600),
        Ne = Math.floor(ee % 3600 / 60),
        Me = Math.floor(ee % 60),
        qe = `${Ne.toString().padStart(2,"0")}:${Me.toString().padStart(2,"0")}`;
      return Pe > 0 ? `${Pe}:${qe}` : qe
    }
    const se = (0, Me.memo)((function(ee) {
      let {
        className: Pe
      } = ee;
      const {
        recording: Ne,
        seconds: Me
      } = (0, Ye.m)("replayRecorder");
      return Ne ? (0, te.jsxs)("div", {
        className: ye()("RecordingIndicator", Pe),
        "data-camera-keeper": "",
        children: [(0, te.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, te.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, te.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: le(Me)
        })]
      }) : null
    }))
  },
  39076: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1411);
    const Ye = 21,
      te = 2 * Math.PI * Ye;

    function le(ee) {
      let {
        tier: Pe,
        state: Ne,
        progress: Me,
        size: le = "large"
      } = ee;
      const se = qe()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === le,
        SeasonPassTierNodeLarge: "large" === le,
        SeasonPassTierNodeReached: "reached" === Ne,
        SeasonPassTierNodeEarning: "earning" === Ne
      });
      if ("earning" !== Ne || "large" === le) return (0, ye.jsx)("span", {
        className: se,
        children: (0, ye.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Pe
        })
      });
      const Qe = Math.max(0, Math.min(1, Me));
      return (0, ye.jsxs)("span", {
        className: se,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Qe),
        children: [(0, ye.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, ye.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, ye.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Ye
          }), (0, ye.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Ye,
            strokeDasharray: `${Qe*te} ${te}`,
            transform: "rotate(-90 28 28)"
          }), (0, ye.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, ye.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Pe
        })]
      })
    }
  },
  8110: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ue
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(8062),
      te = Ne(1982),
      le = Ne(1535),
      se = Ne(6199),
      Qe = Ne(6324),
      xe = Ne(1874),
      Re = Ne(6202),
      Le = Ne(8114),
      me = Ne(8117),
      he = Ne(1411);

    function ue(ee) {
      let {
        folderName: Pe,
        onTexturePackUpdated: qe,
        disabled: ue = !1,
        maxFileSizeMb: He,
        packOwner: Xe
      } = ee;
      const {
        t: de
      } = (0, le.D)(), [Ve, Fe] = (0, Me.useState)(!1), [Se, Ze] = (0, Me.useState)(null), [je, Ke] = (0, Me.useState)(null), ze = (0, Me.useRef)(null);
      async function We(ee) {
        Fe(!0);
        try {
          const Pe = await (0, se.l)(ee);
          if ("customGame" === Xe && (0, Qe.j)(Pe)) return void Ze(de(Qe.d));
          if (void 0 !== He) {
            const ee = JSON.stringify(Pe).length / 1048576;
            if (ee > He) return void Ze(de("customTexturePack:packTooBig", {
              size: ee.toFixed(1),
              max: He
            }))
          }
          Ze(null), Ke(null), qe(Pe), ze.current = Pe,
            function(ee, Pe) {
              const Me = ee.modelOverrides;
              Me && Ne.e(309).then((() => Ne(39166))).then((Ne => {
                let {
                  packDisplayName: qe,
                  refusedPackModels: ye,
                  packModelSummary: Ye
                } = Ne;
                const te = qe(ee.metaData);
                Pe(Ye(te, ye(te, Me, !1)))
              })).catch((ee => {
                console.error("Checking the texture pack's models failed:", ee)
              }))
            }(Pe, (ee => {
              ze.current === Pe && Ke(ee)
            }))
        } catch (Pe) {
          if (Pe instanceof Re.d) {
            const ee = "customTexturePack:invalidPack" !== Pe.translationKey || (0, me.e)() ? Pe.translationKey : "customTexturePack:invalidPackZip";
            Ze((0, Le.i)(de, ee, Pe.params))
          } else console.error("Couldn't read the texture pack", Pe), Ze(de("customTexturePack:errorTitle"))
        } finally {
          Fe(!1)
        }
      }
      const {
        getRootProps: ke,
        getInputProps: De,
        isDragActive: Je,
        open: ve
      } = (0, Ye.e)({
        onDrop: We,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ue
      });
      return (0, he.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, he.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [de("settingsMenu:customTextureWarning"), ".", (0, he.jsx)("br", {}), de("settingsMenu:viewDocumentation"), ":", " ", (0, he.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Se && (0, he.jsxs)("div", {
          className: "CustomTextureError",
          children: [de("general:error"), ": ", Se]
        }), je && (0, he.jsx)("div", {
          className: "CustomTextureError",
          children: je
        }), (0, he.jsxs)("div", {
          ...ke({
            className: ye()("CustomTextureFolderUpload", {
              ActiveDrag: Je,
              Disabled: ue
            })
          }),
          children: [(0, he.jsx)("input", {
            ...De({
              webkitdirectory: "true"
            })
          }), Ve && (0, he.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, he.jsx)(te.b, {})
          }), !Ve && !Je && Pe && (0, he.jsxs)(he.Fragment, {
            children: [(0, he.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, he.jsx)(xe.b, {
                name: "folder-image"
              })
            }), (0, he.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Pe
            })]
          }), !Ve && (Je || !Pe) && (0, he.jsxs)(he.Fragment, {
            children: [(0, he.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, he.jsx)(xe.b, {
                name: "up-from-bracket"
              })
            }), (0, he.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: de((0, me.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Ve && (0, he.jsx)(me.c, {
            disabled: ue,
            openFolderPicker: ve,
            onFiles: ee => {
              We(ee)
            }
          })]
        })]
      })
    }
  },
  8117: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe,
      e: () => se
    });
    var Me = Ne(64),
      qe = Ne(1974),
      ye = Ne(1535),
      Ye = Ne(99),
      te = Ne(6143),
      le = Ne(1411);

    function se() {
      return !(0, Ye.isMobile)()
    }

    function Qe(ee) {
      let {
        disabled: Pe,
        openFolderPicker: Ne,
        onFiles: Ye
      } = ee;
      const {
        t: Qe
      } = (0, ye.D)(), xe = (0, Me.useRef)(null);
      return (0, le.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, le.jsx)("input", {
          ref: xe,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ee) {
            const Pe = Array.from(ee.target.files);
            ee.target.value = "", Ye(Pe)
          }
        }), se() && (0, le.jsx)(qe.e, {
          disabled: Pe,
          onClick: Ne,
          children: Qe("general:chooseFolder")
        }), (0, le.jsx)(qe.e, {
          disabled: Pe,
          onClick: () => {
            (0, te.g)(xe.current)
          },
          children: Qe("general:chooseZip")
        })]
      })
    }
  },
  8105: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => he,
      f: () => ue
    });
    var Me = Ne(6199),
      qe = Ne(3070),
      ye = Ne(64),
      Ye = Ne(1373),
      te = Ne.n(Ye),
      le = Ne(1623),
      se = Ne(1982),
      Qe = Ne(6197),
      xe = Ne(1834),
      Re = Ne(8110),
      Le = Ne(8119),
      me = Ne(1411);

    function he() {
      var ee;
      const [, Pe] = (0, ye.useReducer)((ee => ee + 1), 0);

      function Ne(ee) {
        Qe.d.setFromJson(ee, "player");
        const Ne = Qe.d.saveTexturePack(),
          Me = Qe.d.toJson();
        Ne.then((ee => {
          ee && (0, Le.e)(Me)
        })), Pe()
      }
      async function Ye(ee) {
        if (Qe.d.getId() !== ee.metaData.id) {
          if (Qe.d.getId() === qe.p.CUSTOM && Qe.d.getFromFolderName()) {
            const ee = xe.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ee.getResult()) return
          }
          Ne(ee)
        }
      }
      const te = Me.c,
        le = [te, ...Object.values(qe.p).filter((ee => ee !== te))];
      return (0, me.jsx)(me.Fragment, {
        children: (0, me.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, me.jsx)("div", {
            className: "TexturePackList",
            children: le.map((ee => (0, me.jsx)(ue, {
              id: ee,
              isSelected: ee === Qe.d.getId(),
              setSelected: Ye
            }, ee)))
          }), Qe.d.getId() === qe.p.CUSTOM && (0, me.jsx)(Re.d, {
            folderName: null !== (ee = Qe.d.getFromFolderName()) && void 0 !== ee ? ee : null,
            onTexturePackUpdated: function(ee) {
              Ne(ee)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function ue(ee) {
      let {
        id: Pe,
        isSelected: Ne,
        setSelected: Ye,
        disabled: Qe = !1
      } = ee;
      const [xe, Re] = (0, ye.useState)(!0), [Le, he] = (0, ye.useState)(""), [ue, He] = (0, ye.useState)(""), [Xe, de] = (0, ye.useState)(""), Ve = (0, ye.useRef)({});
      return (0, ye.useEffect)((() => {
        (0, Me.k)(Pe).then((ee => {
          var Pe;
          ee && (Ve.current = ee, Re(!1), he(Ve.current.metaData.name), He(Ve.current.metaData.author), de(null !== (Pe = Ve.current.metaData.previewImage) && void 0 !== Pe ? Pe : ""))
        })).catch((ee => {
          console.warn(`Failed to fetch texture pack ${Pe}`, ee)
        }))
      }), [Pe]), (0, me.jsxs)(le.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Qe || void 0,
        className: te()("TexturePack", {
          Selected: Ne,
          Custom: Pe === qe.p.CUSTOM,
          Disabled: Qe
        }),
        onClick: () => {
          xe || Qe || Ye(Ve.current)
        },
        children: [(0, me.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Xe ? `url(${Xe})` : void 0
          }
        }), xe && (0, me.jsx)("div", {
          className: "TexturePackName",
          children: (0, me.jsx)(se.b, {})
        }), !xe && Le && (0, me.jsx)("div", {
          className: "TexturePackName",
          children: Le
        }), !xe && ue && (0, me.jsx)("div", {
          className: "TexturePackAuthor",
          children: ue
        })]
      })
    }
  },
  8114: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      f: () => Ye,
      i: () => ye
    });
    var Me = Ne(5808);
    const qe = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];

    function ye(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Me = {};
      for (const qe in Ne) Me[qe] = `\0${qe}\0`;
      return ee(Pe, Me).replace(/\0(\w+)\0/g, ((ee, Pe) => Ne[Pe]))
    }

    function Ye(ee) {
      return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
    }

    function te(ee) {
      const Pe = new Map(ee.map((ee => [le(ee).join("."), ee])));
      if (0 === Pe.size) return [];
      const Ne = Qe([...Pe.values()]);
      return 0 === Ne[0].length ? [] : Ne
    }

    function le(ee) {
      return qe.map((Pe => Pe(ee)))
    }
    const se = qe.map((ee => new Set(Me.g.map(ee)).size));

    function Qe(ee) {
      const Pe = qe.map((Pe => new Set(ee.map(Pe)))),
        Ne = Pe.reduce(((ee, Pe) => ee * Pe.size), 1),
        Me = Pe.every(((ee, Pe) => 1 === ee.size || ee.size === se[Pe]));
      if (Ne === ee.length && Me) return [qe.filter(((ee, Ne) => 1 === Pe[Ne].size)).map((Pe => Pe(ee[0])))];
      let ye = null;
      for (let Ye = 0; Ye < qe.length; Ye++) {
        if (1 === Pe[Ye].size) continue;
        const Ne = xe(ee, qe[Ye]).flatMap(Qe);
        (null === ye || Ne.length < ye.length) && (ye = Ne)
      }
      return ye
    }

    function xe(ee, Pe) {
      const Ne = new Map;
      for (const qe of ee) {
        var Me;
        const ee = Pe(qe);
        Ne.set(ee, [...null !== (Me = Ne.get(ee)) && void 0 !== Me ? Me : [], qe])
      }
      return [...Ne.values()]
    }
  },
  38783: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le
    });
    var Me = Ne(5398),
      qe = Ne(1535),
      ye = Ne(5437),
      Ye = Ne(1974),
      te = Ne(1411);

    function le(ee) {
      let {
        text: Pe,
        shareLabel: Ne
      } = ee;
      const {
        t: le
      } = (0, qe.D)(), [se, Qe] = (0, ye.k)(), xe = void 0 !== Ne && (0, ye.f)();
      return (0, te.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, te.jsx)("div", {
          className: "CopyTextRowText",
          children: Pe
        }), (0, te.jsx)(Ye.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            xe ? (0, ye.h)(Pe, {
              useShareSheet: !0,
              onOutcome: ee => {
                "copied" === ee && Qe()
              }
            }) : ((0, Me.h)(Pe).catch((ee => {
              console.error("Failed to copy text:", ee)
            })), Qe())
          },
          disabled: se,
          children: se ? le("general:copied") : xe ? Ne : le("general:copy")
        })]
      })
    }
  },
  38707: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1874),
      Ye = Ne(2897),
      te = Ne(1974),
      le = Ne(38687),
      se = Ne(1411);

    function Qe(ee) {
      let {
        items: Pe,
        link: Ne,
        onClick: Me,
        selectedItemId: Qe,
        padStartsOnTab: xe = !0,
        ariaLabel: Re,
        tall: Le = !1
      } = ee;
      return (0, se.jsxs)("div", {
        className: qe()("MenuSideBarBody", {
          MenuSideBarBodyTall: Le
        }),
        "data-pad-tabs": "2",
        children: [(0, se.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": Re,
          children: Pe.map((ee => (0, se.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": ee.id,
            "data-pad-selected": Qe === ee.id ? "true" : void 0,
            "data-pad-default-focus": xe && Qe === ee.id || void 0,
            "aria-pressed": Qe === ee.id,
            className: qe()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: Qe === ee.id
            }),
            onMouseDown: te.fb,
            onClick: () => {
              Me(ee.id)
            },
            children: [void 0 !== ee.icon && (0, se.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, se.jsx)(le.e, {
                icon: ee.icon
              })
            }), (0, se.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: ee.title
            }), ee.redDot && (0, se.jsx)(Ye.d, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, ee.id)))
        }), Ne && (0, se.jsxs)("div", {
          ...(0, te.jb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: Ne.onClick,
          children: [(0, se.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, se.jsx)(ye.b, {
              name: Ne.faIcon
            })
          }), (0, se.jsx)("div", {
            children: Ne.title
          }), (0, se.jsx)(ye.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  38980: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te
    });
    var Me = Ne(767),
      qe = Ne(2705),
      ye = Ne(4262),
      Ye = Ne(4200);

    function te() {
      const {
        requestedGameNameWithVariation: ee,
        gameNameWithVariation: Pe,
        lobbyName: Ne
      } = (0, qe.m)("connectedGame"), te = (0, Ye.d)(ee, Ne, !1), le = (0, ye.j)("customVariationTitle") || (0, Me.t)(Pe || ee || "");
      return null !== te && le ? `${te} ${le}` : te
    }
  },
  10182: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye
    });
    var Me = Ne(64),
      qe = Ne(37);

    function ye(ee, Pe) {
      var Ne;
      const [ye, Ye] = (0, Me.useState)(null !== (Ne = qe.k.getItem(ee)) && void 0 !== Ne ? Ne : Pe);
      return [ye, Pe => {
        qe.k.setItem(ee, Pe), Ye(Pe)
      }]
    }
  },
  38695: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe
    });
    var Me = Ne(64);

    function qe(ee) {
      let {
        attached: Pe = !0,
        onWheel: Ne
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const qe = (0, Me.useRef)(Ne);
      qe.current = Ne, (0, Me.useEffect)((() => {
        if (!Pe) return;
        const Ne = ee.current;

        function Me(ee) {
          var Pe;
          null === (Pe = qe.current) || void 0 === Pe || Pe.call(qe), Math.abs(ee.deltaY) <= Math.abs(ee.deltaX) || Ne.scrollWidth <= Ne.clientWidth || (ee.preventDefault(), Ne.scrollLeft += ee.deltaY)
        }
        return Ne.addEventListener("wheel", Me, {
          passive: !1
        }), () => {
          Ne.removeEventListener("wheel", Me)
        }
      }), [ee, Pe])
    }
  },
  38942: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe,
      f: () => xe
    });
    var Me = Ne(12764),
      qe = Ne(29),
      ye = Ne(1966),
      Ye = Ne(38918),
      te = Ne(38930);
    const le = "bedwarsShopKey";
    let se = null;

    function Qe(ee, Pe) {
      const Ne = (0, te.G)(ee, (ee => (0, Ye.g)(Pe, ee, (0, Me.c)(ee, null))));
      JSON.stringify(Ne) !== JSON.stringify(se) && (se = Ne, qe.l.Dx(le, Ne, !0))
    }

    function xe() {
      return (0, ye.k)(le, se)
    }
  },
  38930: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => We,
      D: () => He,
      G: () => Je,
      J: () => je,
      N: () => Ze,
      Q: () => Fe,
      R: () => de,
      b: () => ue,
      d: () => le,
      h: () => Re,
      l: () => Ke,
      n: () => Le,
      q: () => Se,
      r: () => xe,
      v: () => se,
      y: () => Qe
    });
    var Me = Ne(38934),
      qe = Ne(38918),
      ye = Ne(1449);
    const Ye = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      te = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function le(ee, Pe) {
      return (0, ye.m)(ee, Pe) ? "upright" : (0, ye.f)(ee, Pe) ? "phone" : "wide"
    }

    function se(ee) {
      return null === ee || "recycle" === ee
    }

    function Qe(ee) {
      return "done" === ee || "lost" === ee
    }

    function xe(ee) {
      return Object.keys(ee).some((Pe => !!ee[Pe].bedwars))
    }

    function Re(ee) {
      const Pe = [],
        Ne = [];
      for (const Me of (0, qe.m)(ee)) {
        const qe = ee[Me].bedwars;
        qe ? Pe.push({
          categoryKey: Me,
          tab: qe.tab
        }) : Ne.push({
          categoryKey: Me,
          tab: null
        })
      }
      return [...Pe, ...Ne]
    }

    function Le(ee) {
      return Re(ee).map((ee => {
        let {
          categoryKey: Pe
        } = ee;
        return Pe
      }))
    }

    function me(ee, Pe) {
      var Ne, Me;
      return null !== (Ne = null === (Me = Re(ee).find((ee => {
        let {
          tab: Ne
        } = ee;
        return Pe(Ne)
      }))) || void 0 === Me ? void 0 : Me.categoryKey) && void 0 !== Ne ? Ne : null
    }

    function he(ee) {
      for (const Ne in ee) {
        var Pe;
        const Me = null === (Pe = ee[Ne].bedwars) || void 0 === Pe ? void 0 : Pe.grid;
        if (Me) return Me
      }
      return null
    }

    function ue(ee, Pe) {
      const Ne = he(ee);
      return Ne ? "upright" === Pe ? {
        ...te,
        columns: Ne.uprightColumns,
        fullTiles: !0
      } : "phone" === Pe ? {
        columns: Ne.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...Ye,
        columns: Ne.columns
      } : "upright" === Pe ? te : Ye
    }

    function He(ee, Pe) {
      return he(ee) ? Pe.maxRows : Math.min(Pe.maxRows, function(ee, Pe) {
        let {
          columns: Ne
        } = Pe, Me = 1;
        for (const {
            categoryKey: qe,
            tab: ye
          }
          of Re(ee)) se(ye) || (Me = Math.max(Me, Ve(ee[qe].items, Ne)));
        return Me
      }(ee, Pe))
    }

    function Xe(ee, Pe, Ne) {
      const Me = new Map;
      for (const {
          categoryKey: qe,
          tab: ye
        }
        of Re(ee)) {
        if (se(ye)) continue;
        const Ye = ee[qe].items,
          te = Math.max(1, Ve(Ye, Pe.columns, Fe(ee, qe, Ne))),
          le = Se(Ye) ? te : 0;
        Me.set(`${te}:${le}`, {
          rows: te,
          chipRows: le
        })
      }
      return [...Me.values()]
    }

    function de(ee, Pe, Ne) {
      return `max(${[{rows:He(ee,Pe),chipRows:0},...Xe(ee,Pe,Ne)].map((ee=>{let{rows:Pe,chipRows:Ne}=ee;return`
      $ {
        Pe
      }*
      var (--bwTileH) + $ {
        Ne
      }*
      var (--bwChipH) + $ {
        Pe - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function Ve(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Me = null !== Ne && void 0 !== Ne ? Ne : Math.ceil(je(ee).length / Pe);
      return Ke(ee).length > 0 ? Me + 1 : Me
    }

    function Fe(ee, Pe, Ne) {
      var Me;
      const qe = he(ee);
      return "upright" === Ne && qe && null !== (Me = ee[Pe].bedwars) && void 0 !== Me && Me.transposeUpright ? qe.columns : null
    }

    function Se(ee) {
      return Object.values(ee).some((ee => {
        var Pe;
        return void 0 !== (null === (Pe = ee.bedwars) || void 0 === Pe ? void 0 : Pe.chipIn)
      }))
    }

    function Ze(ee, Pe) {
      const Ne = ee.bedwars;
      return null !== Ne && void 0 !== Ne && Ne.lost ? "lost" : !1 === ee.canBuy || null !== Ne && void 0 !== Ne && Ne.tiers && Ne.tiers.owned >= Ne.tiers.total ? "done" : Pe ? "buy" : "short"
    }

    function je(ee) {
      return (0, qe.m)(ee).filter((Pe => {
        var Ne;
        return !(null !== (Ne = ee[Pe].bedwars) && void 0 !== Ne && Ne.board)
      }))
    }

    function Ke(ee) {
      const Pe = [];
      for (const qe of Me.e)
        for (const Me in ee) {
          var Ne;
          (null === (Ne = ee[Me].bedwars) || void 0 === Ne ? void 0 : Ne.board) === qe && Pe.push({
            stat: qe,
            itemKey: Me
          })
        }
      return Pe
    }
    const ze = ["quickBuy", "luckyBlocks"];

    function We(ee) {
      return null !== ee && ze.includes(ee)
    }

    function ke(ee) {
      var Pe;
      return null !== (Pe = me(ee, We)) && void 0 !== Pe ? Pe : me(ee, (ee => "upgrades" === ee))
    }

    function De(ee, Pe) {
      const Ne = me(ee, We);
      return null !== Ne && Object.values(ee[Ne].items).some(Pe)
    }

    function Je(ee, Pe) {
      return xe(ee) ? {
        opens: ke(ee),
        goldDot: De(ee, Pe)
      } : null
    }
  },
  38667: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => te,
      j: () => ye,
      l: () => le
    });
    var Me = Ne(64),
      qe = Ne(80);
    const ye = (0, Me.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      Ye = (0, Me.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function te(ee) {
      let {
        children: Pe
      } = ee;
      const Ne = (0, Me.useContext)(ye).page;
      return null === Ne ? null : (0, qe.createPortal)(Pe, Ne)
    }

    function le(ee) {
      const Pe = (0, Me.useContext)(Ye);
      (0, Me.useLayoutEffect)((() => {
        if (ee) return Pe((ee => ee + 1)), () => {
          Pe((ee => ee - 1))
        }
      }), [ee, Pe])
    }
  },
  38687: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye
    });
    var Me = Ne(1874),
      qe = Ne(1411);

    function ye(ee) {
      let {
        icon: Pe
      } = ee;
      return "string" === typeof Pe ? (0, qe.jsx)(Me.b, {
        name: Pe
      }) : (0, qe.jsx)(Pe, {})
    }
  },
  38801: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      h: () => Me
    });
    const Me = "image/jpeg",
      qe = "jpg"
  },
  38809: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      d: () => se,
      g: () => Qe
    });
    var Me = Ne(2351),
      qe = Ne(6260),
      ye = Ne(99),
      Ye = Ne(2408),
      te = Ne(38801);

    function le() {
      return !(0, ye.isMobileApp)() || Me.appBridge.supports("photos")
    }
    async function se(ee) {
      var Pe, Ne;
      if ((0, ye.isMobileApp)()) {
        const {
          saved: Pe
        } = await Me.appBridge.request("photos.save", {
          data: await (0, qe.e)(ee),
          mimeType: te.h
        });
        return Pe ? "saved" : "denied"
      }
      return (0, ye.isIOS)() && null !== (Pe = (Ne = navigator).canShare) && void 0 !== Pe && Pe.call(Ne, {
        files: [ee]
      }) ? Qe(ee) : ((0, Ye.b)(ee, ee.name), "saved")
    }
    async function Qe(ee) {
      try {
        return await navigator.share({
          files: [ee]
        }), "shared"
      } catch (Pe) {
        if (Pe instanceof DOMException && "AbortError" === Pe.name) return "fN";
        if (Pe instanceof DOMException && "NotAllowedError" === Pe.name) return "needsTap";
        throw Pe
      }
    }
  },
  38795: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => me,
      d: () => he,
      h: () => ue,
      k: () => He
    });
    var Me = Ne(23),
      qe = Ne(38716),
      ye = Ne(2197),
      Ye = Ne(12835);
    const te = 64,
      le = 8;
    async function se(ee) {
      try {
        const Pe = await createImageBitmap(ee, {
          resizeWidth: te,
          resizeHeight: te,
          resizeQuality: "high"
        });
        try {
          const ee = document.createElement("canvas");
          ee.width = te, ee.height = te;
          const Ne = ee.getContext("2d", {
            willReadFrequently: !0
          });
          return Ne.drawImage(Pe, 0, 0, te, te),
            function(ee) {
              for (let Pe = 0; Pe < ee.length; Pe += 4)
                if (ee[Pe] > le || ee[Pe + 1] > le || ee[Pe + 2] > le) return !1;
              return !0
            }(Ne.getImageData(0, 0, te, te).data)
        } finally {
          Pe.close()
        }
      } catch (Pe) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Pe), !1
      }
    }
    var Qe = Ne(38801);
    const xe = 8294400,
      Re = .92,
      Le = 3;
    class me extends Error {
      constructor(ee) {
        super(`The photo came out blank ${ee} times`), this.name = "BlankPhotoError"
      }
    }

    function he() {
      (0, ye.e)(), Me.d.set({
        screenshotMode: !0
      })
    }

    function ue() {
      Me.d.set({
        screenshotMode: !1
      })
    }
    async function He() {
      const ee = performance.now(),
        Pe = await async function(ee, Pe) {
          let Ne = 0;
          for (; Ne < Le;) {
            let qe;
            try {
              qe = await ee()
            } catch (Me) {
              if (0 === Ne) throw Me;
              return {
                outcome: "failed",
                error: Me,
                blanks: Ne
              }
            }
            if (!await Pe(qe)) return {
              outcome: "saved",
              blob: qe,
              blanks: Ne
            };
            Ne++
          }
          return {
            outcome: "refused",
            blanks: Ne
          }
        }((async () => {
          const {
            width: ee,
            height: Pe,
            scale: Ne
          } = function(ee, Pe, Ne) {
            const Me = Math.max(1, ee),
              qe = Math.max(1, Pe),
              ye = Math.min(Math.max(1, Ne), Math.sqrt(xe / (Me * qe)));
            return {
              width: Math.round(Me * ye),
              height: Math.round(qe * ye),
              scale: ye
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await qe.devTools.capturePhoto(ee, Pe, {
            scale: Ne,
            type: Qe.h,
            quality: Re
          })).blob
        }), se);
      if (Pe.blanks > 0) {
        const Me = (0, Ye.e)();
        Ne.e(362).then((() => Ne(44582))).then((Ne => {
          let {
            reportBlankPhoto: qe
          } = Ne;
          qe(Pe.blanks, Pe.outcome, ee, Me)
        })).catch((ee => {
          console.warn("Screenshot mode: couldn't report a blank photo", ee)
        }))
      }
      switch (Pe.outcome) {
        case "saved":
          return new File([Pe.blob], function(ee) {
            const Pe = ee => String(ee).padStart(2, "0"),
              Ne = `${ee.getFullYear()}${Pe(ee.getMonth()+1)}${Pe(ee.getDate())}`,
              Me = `${Pe(ee.getHours())}${Pe(ee.getMinutes())}${Pe(ee.getSeconds())}`;
            return `bloxd-${Ne}-${Me}.${Qe.d}`
          }(new Date), {
            type: Qe.h
          });
        case "refused":
          throw new me(Pe.blanks);
        case "failed":
          throw Pe.error
      }
    }
  },
  38918: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      g: () => ye,
      k: () => qe,
      l: () => le,
      m: () => Ye
    });
    var Me = Ne(755);

    function qe(ee, Pe) {
      return !(0, Me.B)(Pe) && !(0, Me.B)(ee) && Pe in ee
    }

    function ye(ee, Pe, Ne) {
      var qe, ye;
      return (isNaN(Ne) || (0, Me.B)(Pe.currency) || !(0, Me.B)(ee) && Pe.currency in ee && Ne <= ee[Pe.currency].amount) && (null === (qe = Pe.canBuy) || void 0 === qe || qe) && !(null !== (ye = Pe.hidden) && void 0 !== ye && ye)
    }

    function Ye(ee) {
      return ee ? Object.keys(ee).sort(((Pe, Ne) => {
        var Me, qe, ye, Ye;
        const te = (null !== (Me = null === (qe = ee[Ne]) || void 0 === qe ? void 0 : qe.sortPriority) && void 0 !== Me ? Me : 0) - (null !== (ye = null === (Ye = ee[Pe]) || void 0 === Ye ? void 0 : Ye.sortPriority) && void 0 !== ye ? ye : 0);
        return 0 !== te ? te : Pe.localeCompare(Ne)
      })) : []
    }
    const te = 3e3,
      le = "openShopOnCategory"
  },
  38792: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      h: () => te
    });
    var Me = Ne(64),
      qe = Ne(23),
      ye = Ne(1802),
      Ye = Ne(1830);

    function te() {
      const [ee, Pe] = (0, Me.useState)(ye.A);
      return (0, Me.useEffect)((() => {
        const ee = () => {
          Pe((0, ye.A)())
        };
        return ee(), (0, Ye.d)(ee)
      }), []), ee
    }

    function le() {
      const {
        clientEscMenuOptions: ee
      } = (0, qe.m)(["clientEscMenuOptions"]);
      return null === te() && ee.showChat
    }
  },
  39093: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      g: () => te
    });
    var Me = Ne(64),
      qe = Ne(7682),
      ye = Ne(99),
      Ye = Ne(2705);

    function te(ee, Pe, Ne, Ye) {
      (0, Me.useEffect)((() => {
        var Me;
        const te = (0, qe.e)();
        if (!Pe || null === te || (0, ye.isMobileApp)()) return;
        const le = null === (Me = ee.current) || void 0 === Me ? void 0 : Me.querySelector(Ne);
        return le ? te(le, Ye) : void 0
      }), [ee, Pe, Ne, Ye])
    }

    function le(ee) {
      const Pe = (0, Me.useRef)(null);
      return te(Pe, ee, ".InvenBody", (0, Ye.i)("inventory", (ee => null !== ee.chest)) ? "chest" : "inventory"), Pe
    }
  },
  38880: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      f: () => Ye,
      g: () => le,
      i: () => se,
      j: () => te
    });
    var Me = Ne(99),
      qe = Ne(2408);
    const ye = ".bloxdreplay",
      Ye = "application/octet-stream";

    function te() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ye}`
    }

    function le() {
      return !(0, Me.isMobileApp)()
    }

    function se(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : te();
      return (0, qe.b)(new Blob([ee], {
        type: Ye
      }), Pe), Pe
    }
  },
  39121: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      e: () => ye
    });
    var Me = Ne(12995);
    let qe = {
      open: async () => {
        throw new Error(Me.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ye(ee) {
      qe = ee
    }

    function Ye() {
      return qe
    }
  },
  12995: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => se,
      k: () => Qe,
      m: () => le
    });
    var Me = Ne(29);
    const qe = 1500,
      ye = 1e3,
      Ye = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      te = new Set(Object.values(Ye).filter((ee => "Error" === ee.type)).map((ee => ee.text)));

    function le(ee) {
      return ee instanceof Error && te.has(ee.message) ? ee.message : void 0
    }

    function se(ee) {
      Me.l.Dx("hideBottomMessage", ee.text)
    }

    function Qe(ee) {
      var Pe;
      const Ne = null !== (Pe = ee.timeoutMs) && void 0 !== Pe ? Pe : "Error" === ee.type ? qe : ye;
      Me.l.Dx("showBottomMessage", {
        message: ee.text,
        timeoutLength: Ne,
        type: ee.type
      })
    }
  },
  7682: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      f: () => qe
    });
    let Me = null;

    function qe(ee) {
      Me = ee
    }

    function ye() {
      return Me
    }
  },
  38724: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = new Set(["chunkBorders"])
  },
  38716: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      coreDevTools: () => qe,
      devTools: () => ye
    });
    var Me = Ne(1668);
    const qe = {
      tools: Ne(38724).e,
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
    const ye = new class {
      constructor() {
        this.host = qe
      }
      setHost(ee) {
        this.host = null !== ee && void 0 !== ee ? ee : qe
      }
      supports(ee) {
        return this.host.tools.has(ee)
      }
      downloadScene(ee, Pe) {
        return this.host.downloadScene(ee, Pe)
      }
      setAmbientLightIntensity(ee) {
        return this.host.setAmbientLightIntensity(ee)
      }
      capturePhoto(ee, Pe, Ne) {
        return this.host.capturePhoto(ee, Pe, Ne)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Me.ab)((() => {
      ye.setHost(qe)
    }))
  },
  39e3: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      f: () => Qe
    });
    var Me = Ne(2080),
      qe = Ne(4885),
      ye = Ne(4900);

    function Ye(ee) {
      var Pe;
      return {
        ...qe.d.store,
        yaw: qe.d.store.yaw + (null !== (Pe = Me.e[ee].previewYaw) && void 0 !== Pe ? Pe : 0)
      }
    }

    function te(ee, Pe) {
      ee instanceof Promise ? ee.then(Pe).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Pe(ee)
    }
    class le {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, te(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Pe;
        this.view = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.show(ee)
      }
      resize(ee, Pe) {
        var Ne;
        this.size = {
          width: ee,
          height: Pe
        }, null === (Ne = this.opened) || void 0 === Ne || Ne.resize(ee, Pe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class se {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), te(ee, (ee => {
          if (this.closed) ee.close();
          else {
            this.opened = ee, null !== this.size && ee.resize(...this.size);
            for (const [Pe, Ne] of this.cosmetics) ee.setCosmetic(Pe, Ne);
            null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.sceneShown && ee.showScene(!0), this.parked && ee.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.opened) || void 0 === Pe ? void 0 : Pe.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Pe) {
        var Ne;
        this.cosmetics.set(ee, Pe), null === (Ne = this.opened) || void 0 === Ne || Ne.setCosmetic(ee, Pe)
      }
      setNametag(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setNametag(ee)
      }
      playEmote(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.playEmote(ee)
      }
      setArmour(ee) {
        var Pe;
        this.armour = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setArmour(ee)
      }
      showScene(ee) {
        var Pe;
        this.sceneShown = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.showScene(ee)
      }
      setParked(ee) {
        var Pe;
        this.parked = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setParked(ee)
      }
      setStill(ee) {
        var Pe;
        this.still = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setStill(ee)
      }
      setOrbit(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      setZoom(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setZoom(ee)
      }
      async untilDrawn(ee) {
        var Pe;
        await this.ready, await (null === (Pe = this.opened) || void 0 === Pe ? void 0 : Pe.untilDrawn(ee))
      }
      drawWaitState() {
        var ee, Pe, Ne;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ee = null === (Pe = (Ne = this.opened).drawWaitState) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : {}
      }
      cantDraw() {
        var ee, Pe, Ne;
        return null !== (ee = null === (Pe = this.opened) || void 0 === Pe || null === (Ne = Pe.cantDraw) || void 0 === Ne ? void 0 : Ne.call(Pe)) && void 0 !== ee && ee
      }
      resize() {
        for (var ee, Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        this.size = Ne, null === (ee = this.opened) || void 0 === ee || ee.resize(...Ne)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const Qe = new class {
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
        return new le(this.current().openMob(ee))
      }
      openPet(ee) {
        return new le(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new le(this.current().openMobLineup(ee))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Pe) {
        return new se(this.current().openCharacter(ee, Pe))
      }
    };
    (0, ye.f)((() => Qe.client()))
  },
  38992: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me.d,
      e: () => Ye,
      f: () => Me.f
    });
    var Me = Ne(39e3);
    class qe {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class ye {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new qe((() => Promise.all([Ne.e(104), Ne.e(139), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(366), Ne.e(341), Ne.e(340), Ne.e(110), Ne.e(260), Ne.e(137), Ne.e(227), Ne.e(328), Ne.e(178), Ne.e(169), Ne.e(365), Ne.e(363), Ne.e(109), Ne.e(364), Ne.e(127), Ne.e(177)]).then((() => Ne(44603))))), this.characterScene = new qe((() => Promise.all([Ne.e(104), Ne.e(139), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(219), Ne.e(366), Ne.e(341), Ne.e(340), Ne.e(110), Ne.e(260), Ne.e(296), Ne.e(137), Ne.e(227), Ne.e(328), Ne.e(132), Ne.e(178), Ne.e(169), Ne.e(365), Ne.e(363), Ne.e(109), Ne.e(364), Ne.e(127), Ne.e(226)]).then((() => Ne(45513)))))
      }
      openMob(ee) {
        return this.mobScene.run((Pe => Pe.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Pe => Pe.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Pe => Pe.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Pe) {
        return this.characterScene.run((Ne => Ne.openCharacterPreview(ee, Pe)))
      }
    }

    function Ye(ee) {
      return Me.f.openMobLineup(ee)
    }
    Me.f.setDefaultHost((() => new ye))
  },
  38907: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      e: () => ye
    });
    const Me = new Map;

    function qe(ee) {
      var Pe;
      return null === ee ? null : null !== (Pe = Me.get(ee)) && void 0 !== Pe ? Pe : null
    }

    function ye(ee, Pe) {
      return Me.set(ee, Pe), () => {
        Me.get(ee) === Pe && Me.delete(ee)
      }
    }
  },
  8125: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return Ye(ee, Pe)
    }

    function qe(ee, Pe) {
      return Ye(ye(ee), ye(Pe))
    }

    function ye(ee) {
      var Pe, Ne, Me, qe, ye;
      return {
        textureOverrides: null !== (Pe = ee.textureOverrides) && void 0 !== Pe ? Pe : {},
        modelOverrides: null !== (Ne = ee.modelOverrides) && void 0 !== Ne ? Ne : {},
        skyBoxes: null !== (Me = ee.skyBoxes) && void 0 !== Me ? Me : {},
        customCss: null !== (qe = ee.customCss) && void 0 !== qe ? qe : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ye = ee.animations) && void 0 !== ye ? ye : {}
      }
    }

    function Ye(ee, Pe) {
      if (ee === Pe) return !0;
      if ("object" !== typeof ee || "object" !== typeof Pe || null === ee || null === Pe || Array.isArray(ee) !== Array.isArray(Pe)) return !1;
      const Ne = ee,
        Me = Pe,
        qe = Object.keys(Ne);
      return qe.length === Object.keys(Me).length && qe.every((ee => Object.prototype.hasOwnProperty.call(Me, ee) && Ye(Ne[ee], Me[ee])))
    }
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me
    })
  },
  8119: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      h: () => te
    });
    var Me = Ne(3070),
      qe = Ne(8125);
    let ye = null;

    function Ye(ee) {
      ye = {
        pack: ee.metaData.id === Me.e ? null : ee
      }
    }

    function te(ee) {
      return !(null === ye || !(0, qe.h)(ye.pack, ee)) && (ye = null, !0)
    }
  },
  38896: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => xe,
      f: () => Ye,
      h: () => se,
      j: () => le
    });
    var Me = Ne(459);
    const qe = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      ye = {
        Damage: {
          translationKey: "enchantments:damageDescription"
        },
        "Attack Speed": {
          translationKey: "enchantments:attackSpeedDescription"
        },
        "Critical Damage": {
          translationKey: "enchantments:criticalDamageDescription"
        },
        Protection: {
          translationKey: "enchantments:protectionDescription"
        },
        Health: {
          translationKey: "enchantments:healthDescription"
        },
        "Health Regen": {
          translationKey: "enchantments:healthRegenDescription"
        },
        "Stomp Damage": {
          translationKey: "enchantments:stompDamageDescription"
        },
        "Knockback Resist": {
          translationKey: "enchantments:knockbackResistDescription"
        },
        "Arrow Speed": {
          translationKey: "enchantments:arrowSpeedDescription"
        },
        "Arrow Damage": {
          translationKey: "enchantments:arrowDamageDescription"
        },
        "Quick Charge": {
          translationKey: "enchantments:quickChargeDescription"
        },
        "Break Speed": {
          translationKey: "enchantments:breakSpeedDescription"
        },
        Momentum: {
          translationKey: "enchantments:momentumDescription"
        },
        "Mining Yield": {
          translationKey: "enchantments:miningYieldDescription"
        },
        "Farming Yield": {
          translationKey: "enchantments:farmingYieldDescription"
        },
        "Mining Aura": {
          translationKey: "enchantments:miningAuraDescription"
        },
        "Digging Aura": {
          translationKey: "enchantments:diggingAuraDescription"
        },
        "Lumber Aura": {
          translationKey: "enchantments:lumberAuraDescription"
        },
        "Farming Aura": {
          translationKey: "enchantments:farmingAuraDescription"
        },
        "Horizontal Knockback": {
          translationKey: "enchantments:horizontalKnockbackDescription"
        },
        "Vertical Knockback": {
          translationKey: "enchantments:verticalKnockbackDescription"
        },
        "Firecracker Cooldown": {
          translationKey: "enchantments:firecrackerCooldownDescription"
        },
        "Firecracker Boost": {
          translationKey: "enchantments:firecrackerBoostDescription"
        },
        "Gliding Speed": {
          translationKey: "enchantments:glidingSpeedDescription"
        }
      };

    function Ye(ee) {
      var Pe;
      return null !== (Pe = ye[ee]) && void 0 !== Pe ? Pe : {
        translationKey: ""
      }
    }
    const te = {
      "Wood Enchanting Table": [{
        min: 1,
        max: 2
      }, {
        min: 3,
        max: 4
      }, {
        min: 5,
        max: 6
      }],
      "Stone Enchanting Table": [{
        min: 2,
        max: 4
      }, {
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 15
      }],
      "Iron Enchanting Table": [{
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 20
      }, {
        min: 21,
        max: 30
      }],
      "Gold Enchanting Table": [{
        min: 20,
        max: 30
      }, {
        min: 31,
        max: 40
      }, {
        min: 41,
        max: 50
      }],
      "Diamond Enchanting Table": [{
        min: 40,
        max: 50
      }, {
        min: 50,
        max: 70
      }, {
        min: 71,
        max: 80
      }]
    };

    function le(ee) {
      return qe.includes(ee)
    }

    function se(ee) {
      var Pe;
      return !0 === (null === ee || void 0 === ee || null === (Pe = ee.customAttributes) || void 0 === Pe ? void 0 : Pe.cannotEnchant)
    }

    function Qe(ee) {
      const Pe = Math.sin(ee / 80),
        Ne = ee => {
          if (ee <= 0) return 0;
          if (ee > 1) return 1;
          let Pe = 0;
          const Ne = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Me = 0; Me < Ne.length; Me++) {
            Pe += (Me % 2 === 0 ? 1 : -1) * Ne[Me] * Math.pow(ee, 2 + Me) / (2 + Me)
          }
          return 72 * Pe
        },
        Me = .3 - .78 * Pe,
        qe = .5 - .78 * Pe,
        ye = .6 - .7 * Pe,
        Ye = .8 - .6 * Pe;
      let te = Ne(Me),
        le = Ne(qe) - te,
        se = Ne(ye) - le - te,
        Qe = Ne(Ye) - se - le - te;
      Me < .041 && (le /= 1 - te, se /= 1 - te, Qe /= 1 - te, te = 0), qe < .041 && (te /= 1 - le, se /= 1 - le, Qe /= 1 - le, le = 0), ye < .041 && (te /= 1 - se, le /= 1 - se, Qe /= 1 - se, se = 0), Ye < .041 && (te /= 1 - Qe, le /= 1 - Qe, se /= 1 - Qe, Qe = 0);
      return {
        commonProb: te,
        uncommonProb: le,
        rareProb: se,
        epicProb: Qe,
        legendaryProb: 1 - (Qe + se + le + te)
      }
    }

    function xe(ee, Pe) {
      const {
        min: Ne,
        max: qe
      } = te[ee][Pe], ye = Me.c.sampleUniformIntDistribution(Ne, qe, "includeMax");
      return {
        ...Qe(ye),
        level: ye
      }
    }
  },
  38934: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      e: () => qe
    });
    const Me = "bedwarsQuickBuy",
      qe = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);