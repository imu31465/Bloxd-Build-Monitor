export const id = 161;
export const ids = [161, 241, 242];
export const modules = {
  37097: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(450),
      Me = je(37105);

    function ae(ee, Qe, je) {
      const ae = Object.entries(Qe).sort(((ee, Qe) => Qe[1] - ee[1])),
        Re = (0, le.Bb)(ee);
      Re.push(ee ? "\n\n" : "\n");
      for (const [Me, we] of ae) {
        var ne, Ye, re;
        const ee = null !== (ne = null === je || void 0 === je || null === (Ye = je[Me]) || void 0 === Ye ? void 0 : Ye.icon) && void 0 !== ne ? ne : `${Me} Enchantment`;
        Re.push({
          icon: ee,
          style: {
            fontSize: "1.5rem"
          }
        }), Re.push({
          str: `${Me} ${null!==(re=(0,le.T)(we))&&void 0!==re?re:we}\n`
        })
      }
      Re.push({
        str: "\n"
      });
      for (const [le, we] of ae) {
        var oe, Ke, ie, Ae;
        const ee = null !== (oe = null === je || void 0 === je || null === (Ke = je[le]) || void 0 === Ke ? void 0 : Ke.icon) && void 0 !== oe ? oe : `${le} Enchantment`,
          Qe = null !== (ie = null === je || void 0 === je || null === (Ae = je[le]) || void 0 === Ae ? void 0 : Ae.description) && void 0 !== ie ? ie : (0, Me.l)(le);
        Re.push({
          icon: ee,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Re.push({
          str: Qe,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Re.push({
          str: "\n"
        })
      }
      return Re
    }
  },
  37111: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re,
      g: () => me,
      j: () => Ne,
      l: () => Ye,
      o: () => Pe,
      r: () => oe,
      s: () => ie,
      u: () => fe,
      y: () => Ke
    });
    var le = je(439),
      Me = je(735),
      ae = je(450),
      Re = je(3588),
      ne = je(37097);

    function Ye(ee, Qe) {
      var je;
      let {
        player: le,
        chestOrCreative: Me
      } = ee;
      var ae;
      return Qe < le.length ? null !== (ae = le[Qe]) && void 0 !== ae ? ae : null : null !== (je = Me[Qe - le.length]) && void 0 !== je ? je : null
    }

    function re(ee) {
      var Qe;
      return null !== (Qe = ee.amount) && void 0 !== Qe ? Qe : 0
    }

    function oe(ee) {
      return 0 === ee.button || void 0 === ee.button
    }

    function Ke(ee) {
      return !!ee.shiftKey
    }

    function ie(ee) {
      return "touches" in ee || "touch" === ee.pointerType || "pen" === ee.pointerType
    }
    const Ae = new Set,
      we = 50;

    function fe(ee, Qe) {
      var je;
      const le = null === (je = ee[Qe]) || void 0 === je ? void 0 : je.displayName;
      return (0, Me.F)(le) ? "string" !== typeof Qe ? "" : (!Ae.has(Qe) && Ae.size < we && (Ae.add(Qe), console.warn(`No item called "${Qe}", so its hover shows the name as given`)), Qe) : le
    }

    function Ne(ee, Qe, je) {
      var Ye, re, oe, Ke, ie, Ae, we, Ne, Pe, me, pe, ce, ve, Se;
      const he = ee.attributes,
        Ge = null !== (Ye = null === (re = Qe[ee.name]) || void 0 === re ? void 0 : re.rootName) && void 0 !== Ye ? Ye : ee.name,
        Fe = null !== (oe = null !== (Ke = he.customDisplayName) && void 0 !== Ke ? Ke : null === (ie = Qe[ee.name]) || void 0 === ie ? void 0 : ie.displayName) && void 0 !== oe ? oe : fe(Qe, Ge);
      let ge = Fe;
      const te = null === (Ae = he.customAttributes) || void 0 === Ae ? void 0 : Ae.enchantmentTier;
      te && (ge = (0, ae.Bb)(Fe, {
        colour: ae.ub[te]
      }));
      const Be = null !== (we = null !== (Ne = null !== (Pe = function(ee, Qe) {
        var je;
        if (void 0 === ee || null !== (je = Qe.customAttributes) && void 0 !== je && je.author) return ee;
        const Me = (0, le.ec)(ee);
        return Me.every((ee => "string" === typeof ee)) ? ee : Me.map((ee => "string" === typeof ee ? ee : {
          icon: ee.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(he.customDescription, he)) && void 0 !== Pe ? Pe : null === (me = Qe[ee.name]) || void 0 === me ? void 0 : me.description) && void 0 !== Ne ? Ne : null === (pe = Qe[Ge]) || void 0 === pe ? void 0 : pe.description) && void 0 !== we ? we : "";
      let ze = Be;
      if (null !== (ce = he.customAttributes) && void 0 !== ce && ce.enchantments) ze = (0, ne.e)(Be, he.customAttributes.enchantments, he.customAttributes.enchantmentData);
      else if (je[Ge]) ze = (0, ae.Bb)(Be), ze.push({
        str: "\n"
      }), ze.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (ve = he.customAttributes) && void 0 !== ve && ve.mobSettings) {
        var Le, Te;
        const ee = he.customAttributes.mobSettings;
        var Ue, qe;
        if (ze = [], (0, Me.F)(he.customAttributes.health) || (ze.push({
            str: "\n"
          }), ze.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), ze.push({
            str: " "
          }), ze.push({
            str: he.customAttributes.health.toString()
          }), (0, Me.F)(ee.maxHealth) || (ze.push({
            str: "/"
          }), ze.push({
            str: ee.maxHealth.toString()
          }))), !(0, Me.F)(ee.attackDamage) && ee.attackDamage > 0 && (ze.push({
            str: "\n"
          }), ze.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), ze.push({
            str: " "
          }), ze.push({
            str: ee.attackDamage.toString()
          })), !(0, Me.F)(ee.secondaryAttackDamage) && ee.secondaryAttackDamage > 0 && (ze.push({
            str: "\n"
          }), ze.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), ze.push({
            str: " "
          }), ze.push({
            str: ee.secondaryAttackDamage.toString()
          })), (0, Me.F)(ee.baseRunningSpeed) || (ze.push({
            str: "\n"
          }), ze.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), ze.push({
            str: " "
          }), ze.push({
            str: ee.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ee.metaInfo) ze.push({
          str: "\n"
        }), ze.push({
          str: {
            translationKey: "general:has"
          }
        }), ze.push({
          str: " "
        }), ze.push({
          icon: null !== (Ue = null === (qe = ee.tameInfo) || void 0 === qe ? void 0 : qe.saddleItemName) && void 0 !== Ue ? Ue : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (ze.push({
            str: "\n"
          }), ze.push({
            str: "\n"
          }), ee.petInfo && null !== (Le = ee.tameInfo) && void 0 !== Le && Le.supportsFriendship) {
          const Qe = Re.d.getIconsFromFriendshipPoints(ee.petInfo.friendshipPoints);
          for (const ee of Qe) ze.push({
            icon: ee,
            style: {
              fontSize: "1.5em"
            }
          });
          ze.push({
            str: "\n"
          });
          const je = Re.d.getMobHungerLevel(ee.petInfo.lastFedAt);
          for (const ee of Re.d.hungerLevelIcons[je]) ze.push({
            icon: ee,
            style: {
              fontSize: "1.5em"
            }
          });
          ze.push({
            str: " "
          }), ze.push({
            str: Re.d.hungerLevelTranslations[je],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ee.tameInfo && null !== (Te = ee.tameInfo) && void 0 !== Te && Te.supportsFriendship) {
          var Je, We;
          let Qe = null !== (Je = ee.tameInfo.likedFoods) && void 0 !== Je ? Je : [];
          ze.push({
            str: "\n"
          }), ze.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Re.d.feedTextColours[Re.d.MobFoodType.Superliked]
            }
          }), ze.push({
            str: " "
          }), null !== (We = ee.petInfo) && void 0 !== We && We.superlikedFoodKnown ? (ze.push({
            icon: ee.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Qe = Qe.filter((Qe => Qe !== ee.petInfo.superlikedFood))) : ze.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), ze.push({
            str: "\n"
          }), ze.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Re.d.feedTextColours[Re.d.MobFoodType.Liked]
            }
          }), ze.push({
            str: " "
          });
          for (const ee of Qe) ze.push({
            icon: ee,
            style: {
              fontSize: "1.5em"
            }
          });
          ze.push({
            str: "\n"
          }), ze.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Re.d.feedTextColours[Re.d.MobFoodType.Neutral]
            }
          }), ze.push({
            str: " "
          });
          for (const je of null !== (Ce = ee.tameInfo.neutralFoods) && void 0 !== Ce ? Ce : []) {
            var Ce;
            ze.push({
              icon: je,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          ze.push({
            str: "\n"
          }), ze.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Re.d.feedTextColours[Re.d.MobFoodType.Disliked]
            }
          }), ze.push({
            str: " "
          });
          for (const je of null !== (ye = ee.tameInfo.dislikedFoods) && void 0 !== ye ? ye : []) {
            var ye;
            ze.push({
              icon: je,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        ze.length > 0 ? (ze.shift(), ze.unshift(...(0, ae.Bb)(Be))) : ze = (0, ae.Bb)(Be)
      }
      return {
        name: ge,
        desc: ze,
        fontStyle: null !== (Se = he.customAttributes) && void 0 !== Se && Se.author ? "italic" : "normal"
      }
    }

    function Pe(ee, Qe, je, le) {
      const Me = Ye(ee, je),
        ae = Ye(ee, le);
      if (!Me) return !1;
      const Re = Qe[Me.name].armourReduction,
        ne = Qe[ae.name].armourReduction;
      if (ne === Re) {
        var re, oe, Ke, ie;
        const ee = null !== (re = null === (oe = Me.attributes.customAttributes) || void 0 === oe ? void 0 : oe.enchantmentTier) && void 0 !== re ? re : "Tier 0",
          Qe = null !== (Ke = null === (ie = ae.attributes.customAttributes) || void 0 === ie ? void 0 : ie.enchantmentTier) && void 0 !== Ke ? Ke : "Tier 0";
        return parseInt(ee.replace("Tier ", "")) >= parseInt(Qe.replace("Tier ", ""))
      }
      return Re > ne
    }

    function me(ee) {
      let Qe;
      if ("number" === typeof ee) {
        const je = document.querySelector(`[data-inven-idx="${ee}"]`);
        if (!je) return null;
        Qe = je.getBoundingClientRect()
      } else Qe = ee.getBoundingClientRect();
      return {
        x: Qe.left + Qe.width / 2,
        y: Qe.top + Qe.height / 2
      }
    }
  },
  36975: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie,
      d: () => Ae,
      g: () => we
    });
    var le = je(69),
      Me = je(36980),
      ae = je(1616),
      Re = je(6152),
      ne = je(3826),
      Ye = je(117),
      re = je(2434),
      oe = je(1782),
      Ke = je(1515);

    function ie(ee) {
      let {
        show: Qe,
        onClose: je
      } = ee;
      const {
        requestedGameNameWithVariation: le,
        lobbyName: Me,
        shownLobbyName: ae
      } = (0, re.m)("connectedGame"), ie = (0, ne.e)(le, Me, !1);
      return Ye.featureFlags.canUseInviteLinks && (0, Ke.jsx)(Re.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Qe,
        close: je,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Ke.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Ke.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Ke.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Ke.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === ie ? (0, Ke.jsx)(oe.d, {}) : ie, (0, Ke.jsx)("br", {}), "Lobby Name: ", ae, (0, Ke.jsx)("br", {}), (0, Ke.jsx)("br", {}), (0, Ke.jsx)("br", {}), (0, Ke.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Ke.jsx)(Ae, {})]
        })
      })
    }

    function Ae() {
      var ee;
      const Qe = null !== (ee = we(Ye.featureFlags.canUseInviteLinks)) && void 0 !== ee ? ee : "Loading Link...";
      return Ye.featureFlags.canUseInviteLinks && (0, Ke.jsx)(Me.d, {
        text: Qe
      })
    }

    function we(ee) {
      const [Qe, je] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        if (!ee) return;
        let Qe = !0;
        return (0, ae.t)().then((ee => {
          Qe && je(ee)
        })).catch((ee => {
          console.error("Failed to get invite link:", ee)
        })), () => {
          Qe = !1
        }
      }), [ee]), Qe
    }
  },
  37063: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(2434),
      ne = je(1515);

    function Ye(ee) {
      const Qe = Math.floor(ee / 3600),
        je = Math.floor(ee % 3600 / 60),
        le = Math.floor(ee % 60),
        Me = `${je.toString().padStart(2,"0")}:${le.toString().padStart(2,"0")}`;
      return Qe > 0 ? `${Qe}:${Me}` : Me
    }
    const re = (0, le.memo)((function(ee) {
      let {
        className: Qe
      } = ee;
      const {
        recording: je,
        seconds: le
      } = (0, Re.m)("replayRecorder");
      return je ? (0, ne.jsxs)("div", {
        className: ae()("RecordingIndicator", Qe),
        "data-camera-keeper": "",
        children: [(0, ne.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, ne.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, ne.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Ye(le)
        })]
      }) : null
    }))
  },
  37226: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1515);
    const Re = 21,
      ne = 2 * Math.PI * Re;

    function Ye(ee) {
      let {
        tier: Qe,
        state: je,
        progress: le,
        size: Ye = "large"
      } = ee;
      const re = Me()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Ye,
        SeasonPassTierNodeLarge: "large" === Ye,
        SeasonPassTierNodeReached: "reached" === je,
        SeasonPassTierNodeEarning: "earning" === je
      });
      if ("earning" !== je || "large" === Ye) return (0, ae.jsx)("span", {
        className: re,
        children: (0, ae.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Qe
        })
      });
      const oe = Math.max(0, Math.min(1, le));
      return (0, ae.jsxs)("span", {
        className: re,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * oe),
        children: [(0, ae.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, ae.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, ae.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Re
          }), (0, ae.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Re,
            strokeDasharray: `${oe*ne} ${ne}`,
            transform: "rotate(-90 28 28)"
          }), (0, ae.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, ae.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Qe
        })]
      })
    }
  },
  36980: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye
    });
    var le = je(5899),
      Me = je(1412),
      ae = je(4811),
      Re = je(1768),
      ne = je(1515);

    function Ye(ee) {
      let {
        text: Qe,
        shareLabel: je
      } = ee;
      const {
        t: Ye
      } = (0, Me.F)(), [re, oe] = (0, ae.g)(), Ke = void 0 !== je && (0, ae.d)();
      return (0, ne.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, ne.jsx)("div", {
          className: "CopyTextRowText",
          children: Qe
        }), (0, ne.jsx)(Re.i, {
          className: "CopyTextRowButton",
          onClick: () => {
            Ke ? (0, ae.f)(Qe, {
              useShareSheet: !0,
              onOutcome: ee => {
                "copied" === ee && oe()
              }
            }) : ((0, le.d)(Qe).catch((ee => {
              console.error("Failed to copy text:", ee)
            })), oe())
          },
          disabled: re,
          children: re ? Ye("general:copied") : Ke ? je : Ye("general:copy")
        })]
      })
    }
  },
  37233: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(69);

    function Me(ee, Qe) {
      (0, le.useLayoutEffect)((() => {
        let Qe, je;
        const le = requestAnimationFrame((() => {
          je = setTimeout((() => {
            je = void 0;
            const le = ee();
            Qe = "function" === typeof le ? le : void 0
          }), 0)
        }));
        return () => {
          var ee;
          cancelAnimationFrame(le), clearTimeout(je), null === (ee = Qe) || void 0 === ee || ee()
        }
      }), Qe)
    }
  },
  8608: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    var le = je(69),
      Me = je(42);

    function ae(ee, Qe) {
      var je;
      const [ae, Re] = (0, le.useState)(null !== (je = Me.i.getItem(ee)) && void 0 !== je ? je : Qe);
      return [ae, Qe => {
        Me.i.setItem(ee, Qe), Re(Qe)
      }]
    }
  },
  37150: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      i: () => Ke
    });
    var le = je(11099),
      Me = je(28),
      ae = je(1765),
      Re = je(37123),
      ne = je(37143);
    const Ye = "bedwarsShopKey";
    let re = null;

    function oe(ee, Qe) {
      const je = (0, ne.r)(ee, (ee => (0, Re.e)(Qe, ee, (0, le.d)(ee, null))));
      JSON.stringify(je) !== JSON.stringify(re) && (re = je, Me.i.iK(Ye, je, !0))
    }

    function Ke() {
      return (0, ae.f)(Ye, re)
    }
  },
  37143: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      f: () => ae,
      i: () => Ye,
      j: () => Ae,
      m: () => re,
      p: () => ne,
      q: () => we,
      r: () => Ne,
      u: () => ie,
      v: () => Ke
    });
    var le = je(37148),
      Me = je(37123);
    const ae = {
        columns: 6,
        maxRows: 3
      },
      Re = {
        columns: 4,
        maxRows: 4
      };

    function ne(ee) {
      return Object.keys(ee).some((Qe => !!ee[Qe].bedwars))
    }

    function Ye(ee) {
      const Qe = [],
        je = [];
      for (const le of (0, Me.l)(ee)) {
        const Me = ee[le].bedwars;
        Me ? Qe.push({
          categoryKey: le,
          tab: Me.tab
        }) : je.push({
          categoryKey: le,
          tab: null
        })
      }
      return [...Qe, ...je]
    }

    function re(ee) {
      return Ye(ee).map((ee => {
        let {
          categoryKey: Qe
        } = ee;
        return Qe
      }))
    }

    function oe(ee, Qe) {
      var je, le;
      return null !== (je = null === (le = Ye(ee).find((ee => ee.tab === Qe))) || void 0 === le ? void 0 : le.categoryKey) && void 0 !== je ? je : null
    }

    function Ke(ee, Qe) {
      const je = ee.bedwars;
      return null !== je && void 0 !== je && je.lost ? "lost" : !1 === ee.canBuy || null !== je && void 0 !== je && je.tiers && je.tiers.owned >= je.tiers.total ? "done" : Qe ? "buy" : "short"
    }

    function ie(ee) {
      return (0, Me.l)(ee).filter((Qe => {
        var je;
        return !(null !== (je = ee[Qe].bedwars) && void 0 !== je && je.board)
      }))
    }

    function Ae(ee) {
      const Qe = [];
      for (const Me of le.g)
        for (const le in ee) {
          var je;
          (null === (je = ee[le].bedwars) || void 0 === je ? void 0 : je.board) === Me && Qe.push({
            stat: Me,
            itemKey: le
          })
        }
      return Qe
    }

    function we(ee, Qe) {
      let {
        columns: je
      } = Qe, le = 1;
      for (const {
          categoryKey: Me,
          tab: ae
        }
        of Ye(ee)) {
        if (null === ae) continue;
        const Qe = ee[Me].items,
          Re = Math.ceil(ie(Qe).length / je);
        le = Math.max(le, Ae(Qe).length > 0 ? Re + 1 : Re)
      }
      return le
    }

    function fe(ee, Qe) {
      const je = oe(ee, "quickBuy");
      return null !== je && Object.values(ee[je].items).some(Qe)
    }

    function Ne(ee, Qe) {
      if (!ne(ee)) return null;
      const je = function(ee) {
        return null !== oe(ee, "quickBuy") ? "quickBuy" : null !== oe(ee, "upgrades") ? "upgrades" : null
      }(ee);
      return {
        opens: je && oe(ee, je),
        goldDot: fe(ee, Qe)
      }
    }
  },
  36997: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => le
    });
    const le = "image/jpeg",
      Me = "jpg"
  },
  37e3: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye,
      f: () => re,
      h: () => oe
    });
    var le = je(2060),
      Me = je(5354),
      ae = je(117),
      Re = je(2132),
      ne = je(36997);

    function Ye() {
      return !(0, ae.isMobileApp)() || le.appBridge.supports("photos")
    }
    async function re(ee) {
      var Qe, je;
      if ((0, ae.isMobileApp)()) {
        const {
          saved: Qe
        } = await le.appBridge.request("photos.save", {
          data: await (0, Me.f)(ee),
          mimeType: ne.h
        });
        return Qe ? "saved" : "denied"
      }
      return (0, ae.isIOS)() && null !== (Qe = (je = navigator).canShare) && void 0 !== Qe && Qe.call(je, {
        files: [ee]
      }) ? oe(ee) : ((0, Re.c)(ee, ee.name), "saved")
    }
    async function oe(ee) {
      try {
        return await navigator.share({
          files: [ee]
        }), "shared"
      } catch (Qe) {
        if (Qe instanceof DOMException && "AbortError" === Qe.name) return "sj";
        if (Qe instanceof DOMException && "NotAllowedError" === Qe.name) return "needsTap";
        throw Qe
      }
    }
  },
  36983: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => we,
      c: () => fe,
      d: () => Ne,
      e: () => Pe
    });
    var le = je(20),
      Me = je(36955),
      ae = je(1974),
      Re = je(36992);
    const ne = 64,
      Ye = 8;
    async function re(ee) {
      try {
        const Qe = await createImageBitmap(ee, {
          resizeWidth: ne,
          resizeHeight: ne,
          resizeQuality: "high"
        });
        try {
          const ee = document.createElement("canvas");
          ee.width = ne, ee.height = ne;
          const je = ee.getContext("2d", {
            willReadFrequently: !0
          });
          return je.drawImage(Qe, 0, 0, ne, ne),
            function(ee) {
              for (let Qe = 0; Qe < ee.length; Qe += 4)
                if (ee[Qe] > Ye || ee[Qe + 1] > Ye || ee[Qe + 2] > Ye) return !1;
              return !0
            }(je.getImageData(0, 0, ne, ne).data)
        } finally {
          Qe.close()
        }
      } catch (Qe) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Qe), !1
      }
    }
    var oe = je(36997);
    const Ke = 8294400,
      ie = .92,
      Ae = 3;
    class we extends Error {
      constructor(ee) {
        super(`The photo came out blank ${ee} times`), this.name = "BlankPhotoError"
      }
    }

    function fe() {
      (0, ae.f)(), le.d.set({
        screenshotMode: !0
      })
    }

    function Ne() {
      le.d.set({
        screenshotMode: !1
      })
    }
    async function Pe() {
      const ee = performance.now(),
        Qe = await async function(ee, Qe) {
          let je = 0;
          for (; je < Ae;) {
            let Me;
            try {
              Me = await ee()
            } catch (le) {
              if (0 === je) throw le;
              return {
                outcome: "failed",
                error: le,
                blanks: je
              }
            }
            if (!await Qe(Me)) return {
              outcome: "saved",
              blob: Me,
              blanks: je
            };
            je++
          }
          return {
            outcome: "refused",
            blanks: je
          }
        }((async () => {
          const {
            width: ee,
            height: Qe,
            scale: je
          } = function(ee, Qe, je) {
            const le = Math.max(1, ee),
              Me = Math.max(1, Qe),
              ae = Math.min(Math.max(1, je), Math.sqrt(Ke / (le * Me)));
            return {
              width: Math.round(le * ae),
              height: Math.round(Me * ae),
              scale: ae
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Me.devTools.capturePhoto(ee, Qe, {
            scale: je,
            type: oe.h,
            quality: ie
          })).blob
        }), re);
      if (Qe.blanks > 0) {
        const le = (0, Re.e)();
        je.e(349).then((() => je(45487))).then((je => {
          let {
            reportBlankPhoto: Me
          } = je;
          Me(Qe.blanks, Qe.outcome, ee, le)
        })).catch((ee => {
          console.warn("Screenshot mode: couldn't report a blank photo", ee)
        }))
      }
      switch (Qe.outcome) {
        case "saved":
          return new File([Qe.blob], function(ee) {
            const Qe = ee => String(ee).padStart(2, "0"),
              je = `${ee.getFullYear()}${Qe(ee.getMonth()+1)}${Qe(ee.getDate())}`,
              le = `${Qe(ee.getHours())}${Qe(ee.getMinutes())}${Qe(ee.getSeconds())}`;
            return `bloxd-${je}-${le}.${oe.d}`
          }(new Date), {
            type: oe.h
          });
        case "refused":
          throw new we(Qe.blanks);
        case "failed":
          throw Qe.error
      }
    }
  },
  37123: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      e: () => ae,
      g: () => Me,
      k: () => Ye,
      l: () => Re
    });
    var le = je(735);

    function Me(ee, Qe) {
      return !(0, le.F)(Qe) && !(0, le.F)(ee) && Qe in ee
    }

    function ae(ee, Qe, je) {
      var Me, ae;
      return (isNaN(je) || (0, le.F)(Qe.currency) || !(0, le.F)(ee) && Qe.currency in ee && je <= ee[Qe.currency].amount) && (null === (Me = Qe.canBuy) || void 0 === Me || Me) && !(null !== (ae = Qe.hidden) && void 0 !== ae && ae)
    }

    function Re(ee) {
      return ee ? Object.keys(ee).sort(((Qe, je) => {
        var le, Me, ae, Re;
        const ne = (null !== (le = null === (Me = ee[je]) || void 0 === Me ? void 0 : Me.sortPriority) && void 0 !== le ? le : 0) - (null !== (ae = null === (Re = ee[Qe]) || void 0 === Re ? void 0 : Re.sortPriority) && void 0 !== ae ? ae : 0);
        return 0 !== ne ? ne : Qe.localeCompare(je)
      })) : []
    }
    const ne = 3e3,
      Ye = "openShopOnCategory"
  },
  37185: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    const le = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Me = {
        ...le,
        radius: 33,
        target: [0, 3.9, 0]
      },
      ae = {
        player: le,
        store: Me,
        showcase: {
          ...Me,
          target: [0, 1.9, 0]
        }
      }
  },
  36959: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = new Set(["chunkBorders"])
  },
  36955: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      ALL_DEV_TOOLS: () => Re,
      coreDevTools: () => re,
      devTools: () => Ye
    });
    var le = je(1019),
      Me = je(1532),
      ae = je(36959);
    const Re = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function ne() {
      const {
        noaDevTools: ee
      } = await je.e(304).then((() => je(45481)));
      return ee
    }
    const Ye = new class {
        constructor() {
          this.loadHost = ne, this.tools = Re
        }
        setHost(ee) {
          this.tools = null === ee ? Re : ee.tools, this.loadHost = null === ee ? ne : async () => ee
        }
        supports(ee) {
          return this.tools.has(ee)
        }
        async downloadScene(ee, Qe) {
          const je = await this.loadHost();
          await je.downloadScene(ee, Qe)
        }
        async setAmbientLightIntensity(ee) {
          const Qe = await this.loadHost();
          await Qe.setAmbientLightIntensity(ee)
        }
        async capturePhoto(ee, Qe, je) {
          return (await this.loadHost()).capturePhoto(ee, Qe, je)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      re = {
        tools: ae.d,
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
    le.t && Ye.setHost(re), (0, Me.W)((() => {
      Ye.setHost(re)
    }))
  },
  37182: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      f: () => re
    });
    var le = je(1902),
      Me = je(37185);

    function ae(ee) {
      var Qe;
      return {
        ...Me.d.store,
        yaw: Me.d.store.yaw + (null !== (Qe = le.d[ee].previewYaw) && void 0 !== Qe ? Qe : 0)
      }
    }

    function Re(ee, Qe) {
      ee instanceof Promise ? ee.then(Qe).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Qe(ee)
    }
    class ne {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Re(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Qe;
        this.view = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.show(ee)
      }
      resize(ee, Qe) {
        var je;
        this.size = {
          width: ee,
          height: Qe
        }, null === (je = this.opened) || void 0 === je || je.resize(ee, Qe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class Ye {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Re(ee, (ee => {
          if (this.closed) ee.close();
          else {
            this.opened = ee, null !== this.size && ee.resize(...this.size);
            for (const [Qe, je] of this.cosmetics) ee.setCosmetic(Qe, je);
            null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.parked && ee.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.opened) || void 0 === Qe ? void 0 : Qe.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Qe) {
        var je;
        this.cosmetics.set(ee, Qe), null === (je = this.opened) || void 0 === je || je.setCosmetic(ee, Qe)
      }
      setNametag(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.setNametag(ee)
      }
      playEmote(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.playEmote(ee)
      }
      setArmour(ee) {
        var Qe;
        this.armour = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setArmour(ee)
      }
      setParked(ee) {
        var Qe;
        this.parked = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setParked(ee)
      }
      setStill(ee) {
        var Qe;
        this.still = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setStill(ee)
      }
      setOrbit(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      async untilDrawn(ee) {
        var Qe;
        await this.ready, await (null === (Qe = this.opened) || void 0 === Qe ? void 0 : Qe.untilDrawn(ee))
      }
      resize() {
        for (var ee, Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        this.size = je, null === (ee = this.opened) || void 0 === ee || ee.resize(...je)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const re = new class {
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
        return new ne(this.current().openMob(ee))
      }
      openPet(ee) {
        return new ne(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new ne(this.current().openMobLineup(ee))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Qe) {
        return new Ye(this.current().openCharacter(ee, Qe))
      }
    }
  },
  37179: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le.c,
      f: () => le.f
    });
    var le = je(37182);
    class Me {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class ae {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Me((() => Promise.all([je.e(94), je.e(127), je.e(299), je.e(298), je.e(324), je.e(325), je.e(98), je.e(95), je.e(99), je.e(322), je.e(96), je.e(97), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(350), je.e(295), je.e(312), je.e(327), je.e(330), je.e(101), je.e(286), je.e(125), je.e(301), je.e(228), je.e(146), je.e(100), je.e(192)]).then((() => je(45497))))), this.characterScene = new Me((() => Promise.all([je.e(94), je.e(127), je.e(299), je.e(298), je.e(324), je.e(325), je.e(98), je.e(95), je.e(99), je.e(322), je.e(96), je.e(97), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(181), je.e(350), je.e(295), je.e(312), je.e(327), je.e(330), je.e(101), je.e(286), je.e(125), je.e(301), je.e(228), je.e(274), je.e(146), je.e(100), je.e(313), je.e(190)]).then((() => je(45594)))))
      }
      openMob(ee) {
        return this.mobScene.run((Qe => Qe.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Qe => Qe.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Qe => Qe.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Qe) {
        return this.characterScene.run((je => je.openCharacterPreview(ee, Qe)))
      }
    }
    le.f.setDefaultHost((() => new ae))
  },
  36992: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      h: () => Me
    });
    let le = null;

    function Me() {
      le = performance.now()
    }

    function ae() {
      return le
    }
  },
  37148: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      g: () => Me
    });
    const le = "bedwarsQuickBuy",
      Me = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);