export const id = 105;
export const ids = [105, 248, 249];
export const modules = {
  37384: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf
    });
    var bf = If(452),
      ef = If(37386);

    function Lf(ff, tf, If) {
      const Lf = Object.entries(tf).sort(((ff, tf) => tf[1] - ff[1])),
        nf = (0, bf.wb)(ff);
      nf.push(ff ? "\n\n" : "\n");
      for (const [ef, Xf] of Lf) {
        var Ef, af, df;
        const ff = null !== (Ef = null === If || void 0 === If || null === (af = If[ef]) || void 0 === af ? void 0 : af.icon) && void 0 !== Ef ? Ef : `${ef} Enchantment`;
        nf.push({
          icon: ff,
          style: {
            fontSize: "1.5rem"
          }
        }), nf.push({
          str: `${ef} ${null!==(df=(0,bf.L)(Xf))&&void 0!==df?df:Xf}\n`
        })
      }
      nf.push({
        str: "\n"
      });
      for (const [bf, Xf] of Lf) {
        var sf, Df, zf, uf;
        const ff = null !== (sf = null === If || void 0 === If || null === (Df = If[bf]) || void 0 === Df ? void 0 : Df.icon) && void 0 !== sf ? sf : `${bf} Enchantment`,
          tf = null !== (zf = null === If || void 0 === If || null === (uf = If[bf]) || void 0 === uf ? void 0 : uf.description) && void 0 !== zf ? zf : (0, ef.g)(bf);
        nf.push({
          icon: ff,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), nf.push({
          str: tf,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), nf.push({
          str: "\n"
        })
      }
      return nf
    }
  },
  37395: (ff, tf, If) => {
    If.d(tf, {
      d: () => df,
      g: () => Uf,
      j: () => Cf,
      l: () => af,
      n: () => wf,
      o: () => sf,
      r: () => zf,
      v: () => of,
      y: () => Df
    });
    var bf = If(440),
      ef = If(730),
      Lf = If(452),
      nf = If(3651),
      Ef = If(37384);

    function af(ff, tf) {
      var If;
      let {
        player: bf,
        chestOrCreative: ef
      } = ff;
      var Lf;
      return tf < bf.length ? null !== (Lf = bf[tf]) && void 0 !== Lf ? Lf : null : null !== (If = ef[tf - bf.length]) && void 0 !== If ? If : null
    }

    function df(ff) {
      var tf;
      return null !== (tf = ff.amount) && void 0 !== tf ? tf : 0
    }

    function sf(ff) {
      return 0 === ff.button || void 0 === ff.button
    }

    function Df(ff) {
      return !!ff.shiftKey
    }

    function zf(ff) {
      return "touches" in ff || "touch" === ff.pointerType || "pen" === ff.pointerType
    }
    const uf = new Set,
      Xf = 50;

    function of(ff, tf) {
      var If;
      const bf = null === (If = ff[tf]) || void 0 === If ? void 0 : If.displayName;
      return (0, ef.D)(bf) ? "string" !== typeof tf ? "" : (!uf.has(tf) && uf.size < Xf && (uf.add(tf), console.warn(`No item called "${tf}", so its hover shows the name as given`)), tf) : bf
    }

    function Cf(ff, tf, If) {
      var af, df, sf, Df, zf, uf, Xf, Cf, wf, Uf, Jf, rf, Tf, Of;
      const kf = ff.attributes,
        Kf = null !== (af = null === (df = tf[ff.name]) || void 0 === df ? void 0 : df.rootName) && void 0 !== af ? af : ff.name,
        lf = null !== (sf = null !== (Df = kf.customDisplayName) && void 0 !== Df ? Df : null === (zf = tf[ff.name]) || void 0 === zf ? void 0 : zf.displayName) && void 0 !== sf ? sf : of(tf, Kf);
      let Bf = lf;
      const Qf = null === (uf = kf.customAttributes) || void 0 === uf ? void 0 : uf.enchantmentTier;
      Qf && (Bf = (0, Lf.wb)(lf, {
        colour: Lf.nb[Qf]
      }));
      const Yf = null !== (Xf = null !== (Cf = null !== (wf = function(ff, tf) {
        var If;
        if (void 0 === ff || null !== (If = tf.customAttributes) && void 0 !== If && If.author) return ff;
        const ef = (0, bf.rc)(ff);
        return ef.every((ff => "string" === typeof ff)) ? ff : ef.map((ff => "string" === typeof ff ? ff : {
          icon: ff.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(kf.customDescription, kf)) && void 0 !== wf ? wf : null === (Uf = tf[ff.name]) || void 0 === Uf ? void 0 : Uf.description) && void 0 !== Cf ? Cf : null === (Jf = tf[Kf]) || void 0 === Jf ? void 0 : Jf.description) && void 0 !== Xf ? Xf : "";
      let Af = Yf;
      if (null !== (rf = kf.customAttributes) && void 0 !== rf && rf.enchantments) Af = (0, Ef.b)(Yf, kf.customAttributes.enchantments, kf.customAttributes.enchantmentData);
      else if (If[Kf]) Af = (0, Lf.wb)(Yf), Af.push({
        str: "\n"
      }), Af.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (Tf = kf.customAttributes) && void 0 !== Tf && Tf.mobSettings) {
        var Sf, Vf;
        const ff = kf.customAttributes.mobSettings;
        var jf, Rf;
        if (Af = [], (0, ef.D)(kf.customAttributes.health) || (Af.push({
            str: "\n"
          }), Af.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Af.push({
            str: " "
          }), Af.push({
            str: kf.customAttributes.health.toString()
          }), (0, ef.D)(ff.maxHealth) || (Af.push({
            str: "/"
          }), Af.push({
            str: ff.maxHealth.toString()
          }))), !(0, ef.D)(ff.attackDamage) && ff.attackDamage > 0 && (Af.push({
            str: "\n"
          }), Af.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Af.push({
            str: " "
          }), Af.push({
            str: ff.attackDamage.toString()
          })), !(0, ef.D)(ff.secondaryAttackDamage) && ff.secondaryAttackDamage > 0 && (Af.push({
            str: "\n"
          }), Af.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Af.push({
            str: " "
          }), Af.push({
            str: ff.secondaryAttackDamage.toString()
          })), (0, ef.D)(ff.baseRunningSpeed) || (Af.push({
            str: "\n"
          }), Af.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Af.push({
            str: " "
          }), Af.push({
            str: ff.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ff.metaInfo) Af.push({
          str: "\n"
        }), Af.push({
          str: {
            translationKey: "general:has"
          }
        }), Af.push({
          str: " "
        }), Af.push({
          icon: null !== (jf = null === (Rf = ff.tameInfo) || void 0 === Rf ? void 0 : Rf.saddleItemName) && void 0 !== jf ? jf : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Af.push({
            str: "\n"
          }), Af.push({
            str: "\n"
          }), ff.petInfo && null !== (Sf = ff.tameInfo) && void 0 !== Sf && Sf.supportsFriendship) {
          const tf = nf.b.getIconsFromFriendshipPoints(ff.petInfo.friendshipPoints);
          for (const ff of tf) Af.push({
            icon: ff,
            style: {
              fontSize: "1.5em"
            }
          });
          Af.push({
            str: "\n"
          });
          const If = nf.b.getMobHungerLevel(ff.petInfo.lastFedAt);
          for (const ff of nf.b.hungerLevelIcons[If]) Af.push({
            icon: ff,
            style: {
              fontSize: "1.5em"
            }
          });
          Af.push({
            str: " "
          }), Af.push({
            str: nf.b.hungerLevelTranslations[If],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ff.tameInfo && null !== (Vf = ff.tameInfo) && void 0 !== Vf && Vf.supportsFriendship) {
          var Pf, yf;
          let tf = null !== (Pf = ff.tameInfo.likedFoods) && void 0 !== Pf ? Pf : [];
          Af.push({
            str: "\n"
          }), Af.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: nf.b.feedTextColours[nf.b.MobFoodType.Superliked]
            }
          }), Af.push({
            str: " "
          }), null !== (yf = ff.petInfo) && void 0 !== yf && yf.superlikedFoodKnown ? (Af.push({
            icon: ff.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), tf = tf.filter((tf => tf !== ff.petInfo.superlikedFood))) : Af.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Af.push({
            str: "\n"
          }), Af.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: nf.b.feedTextColours[nf.b.MobFoodType.Liked]
            }
          }), Af.push({
            str: " "
          });
          for (const ff of tf) Af.push({
            icon: ff,
            style: {
              fontSize: "1.5em"
            }
          });
          Af.push({
            str: "\n"
          }), Af.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: nf.b.feedTextColours[nf.b.MobFoodType.Neutral]
            }
          }), Af.push({
            str: " "
          });
          for (const If of null !== (mf = ff.tameInfo.neutralFoods) && void 0 !== mf ? mf : []) {
            var mf;
            Af.push({
              icon: If,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Af.push({
            str: "\n"
          }), Af.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: nf.b.feedTextColours[nf.b.MobFoodType.Disliked]
            }
          }), Af.push({
            str: " "
          });
          for (const If of null !== (hf = ff.tameInfo.dislikedFoods) && void 0 !== hf ? hf : []) {
            var hf;
            Af.push({
              icon: If,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Af.length > 0 ? (Af.shift(), Af.unshift(...(0, Lf.wb)(Yf))) : Af = (0, Lf.wb)(Yf)
      }
      return {
        name: Bf,
        desc: Af,
        fontStyle: null !== (Of = kf.customAttributes) && void 0 !== Of && Of.author ? "italic" : "normal"
      }
    }

    function wf(ff, tf, If, bf) {
      const ef = af(ff, If),
        Lf = af(ff, bf);
      if (!ef) return !1;
      const nf = tf[ef.name].armourReduction,
        Ef = tf[Lf.name].armourReduction;
      if (Ef === nf) {
        var df, sf, Df, zf;
        const ff = null !== (df = null === (sf = ef.attributes.customAttributes) || void 0 === sf ? void 0 : sf.enchantmentTier) && void 0 !== df ? df : "Tier 0",
          tf = null !== (Df = null === (zf = Lf.attributes.customAttributes) || void 0 === zf ? void 0 : zf.enchantmentTier) && void 0 !== Df ? Df : "Tier 0";
        return parseInt(ff.replace("Tier ", "")) >= parseInt(tf.replace("Tier ", ""))
      }
      return nf > Ef
    }

    function Uf(ff) {
      let tf;
      if ("number" === typeof ff) {
        const If = document.querySelector(`[data-inven-idx="${ff}"]`);
        if (!If) return null;
        tf = If.getBoundingClientRect()
      } else tf = ff.getBoundingClientRect();
      return {
        x: tf.left + tf.width / 2,
        y: tf.top + tf.height / 2
      }
    }
  },
  37238: (ff, tf, If) => {
    If.d(tf, {
      c: () => zf,
      f: () => uf,
      i: () => Xf
    });
    var bf = If(77),
      ef = If(37245),
      Lf = If(1622),
      nf = If(6271),
      Ef = If(3910),
      af = If(99),
      df = If(2455),
      sf = If(1776),
      Df = If(1474);

    function zf(ff) {
      let {
        show: tf,
        onClose: If
      } = ff;
      const {
        requestedGameNameWithVariation: bf,
        lobbyName: ef,
        shownLobbyName: Lf
      } = (0, df.i)("connectedGame"), zf = (0, Ef.c)(bf, ef, !1);
      return af.featureFlags.canUseInviteLinks && (0, Df.jsx)(nf.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: tf,
        close: If,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Df.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Df.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Df.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Df.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === zf ? (0, Df.jsx)(sf.d, {}) : zf, (0, Df.jsx)("br", {}), "Lobby Name: ", Lf, (0, Df.jsx)("br", {}), (0, Df.jsx)("br", {}), (0, Df.jsx)("br", {}), (0, Df.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Df.jsx)(uf, {})]
        })
      })
    }

    function uf() {
      var ff;
      const tf = null !== (ff = Xf(af.featureFlags.canUseInviteLinks)) && void 0 !== ff ? ff : "Loading Link...";
      return af.featureFlags.canUseInviteLinks && (0, Df.jsx)(ef.c, {
        text: tf
      })
    }

    function Xf(ff) {
      const [tf, If] = (0, bf.useState)(null);
      return (0, bf.useEffect)((() => {
        if (!ff) return;
        let tf = !0;
        return (0, Lf.A)().then((ff => {
          tf && If(ff)
        })).catch((ff => {
          console.error("Failed to get invite link:", ff)
        })), () => {
          tf = !1
        }
      }), [ff]), tf
    }
  },
  37348: (ff, tf, If) => {
    If.d(tf, {
      b: () => df
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(2455),
      Ef = If(1474);

    function af(ff) {
      const tf = Math.floor(ff / 3600),
        If = Math.floor(ff % 3600 / 60),
        bf = Math.floor(ff % 60),
        ef = `${If.toString().padStart(2,"0")}:${bf.toString().padStart(2,"0")}`;
      return tf > 0 ? `${tf}:${ef}` : ef
    }
    const df = (0, bf.memo)((function(ff) {
      let {
        className: tf
      } = ff;
      const {
        recording: If,
        seconds: bf
      } = (0, nf.i)("replayRecorder");
      return If ? (0, Ef.jsxs)("div", {
        className: Lf()("RecordingIndicator", tf),
        "data-camera-keeper": "",
        children: [(0, Ef.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Ef.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, Ef.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: af(bf)
        })]
      }) : null
    }))
  },
  37508: (ff, tf, If) => {
    If.d(tf, {
      e: () => af
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1474);
    const nf = 21,
      Ef = 2 * Math.PI * nf;

    function af(ff) {
      let {
        tier: tf,
        state: If,
        progress: bf,
        size: af = "large"
      } = ff;
      const df = ef()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === af,
        SeasonPassTierNodeLarge: "large" === af,
        SeasonPassTierNodeReached: "reached" === If,
        SeasonPassTierNodeEarning: "earning" === If
      });
      if ("earning" !== If || "large" === af) return (0, Lf.jsx)("span", {
        className: df,
        children: (0, Lf.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: tf
        })
      });
      const sf = Math.max(0, Math.min(1, bf));
      return (0, Lf.jsxs)("span", {
        className: df,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * sf),
        children: [(0, Lf.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Lf.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Lf.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: nf
          }), (0, Lf.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: nf,
            strokeDasharray: `${sf*Ef} ${Ef}`,
            transform: "rotate(-90 28 28)"
          }), (0, Lf.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Lf.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: tf
        })]
      })
    }
  },
  37245: (ff, tf, If) => {
    If.d(tf, {
      c: () => af
    });
    var bf = If(4856),
      ef = If(1379),
      Lf = If(4901),
      nf = If(1768),
      Ef = If(1474);

    function af(ff) {
      let {
        text: tf,
        shareLabel: If
      } = ff;
      const {
        t: af
      } = (0, ef.B)(), [df, sf] = (0, Lf.g)(), Df = void 0 !== If && (0, Lf.c)();
      return (0, Ef.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Ef.jsx)("div", {
          className: "CopyTextRowText",
          children: tf
        }), (0, Ef.jsx)(nf.i, {
          className: "CopyTextRowButton",
          onClick: () => {
            Df ? (0, Lf.e)(tf, {
              useShareSheet: !0,
              onOutcome: ff => {
                "copied" === ff && sf()
              }
            }) : ((0, bf.f)(tf).catch((ff => {
              console.error("Failed to copy text:", ff)
            })), sf())
          },
          disabled: df,
          children: df ? af("general:copied") : Df ? If : af("general:copy")
        })]
      })
    }
  },
  8710: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf
    });
    var bf = If(77),
      ef = If(36);

    function Lf(ff, tf) {
      var If;
      const [Lf, nf] = (0, bf.useState)(null !== (If = ef.l.getItem(ff)) && void 0 !== If ? If : tf);
      return [Lf, tf => {
        ef.l.setItem(ff, tf), nf(tf)
      }]
    }
  },
  37430: (ff, tf, If) => {
    If.d(tf, {
      c: () => sf,
      g: () => Df
    });
    var bf = If(11267),
      ef = If(28),
      Lf = If(1761),
      nf = If(37405),
      Ef = If(37421);
    const af = "bedwarsShopKey";
    let df = null;

    function sf(ff, tf) {
      const If = (0, Ef.C)(ff, (ff => (0, nf.f)(tf, ff, (0, bf.d)(ff, null))));
      JSON.stringify(If) !== JSON.stringify(df) && (df = If, ef.f.Os(af, If, !0))
    }

    function Df() {
      return (0, Lf.f)(af, df)
    }
  },
  37421: (ff, tf, If) => {
    If.d(tf, {
      C: () => Cf,
      E: () => zf,
      G: () => Df,
      e: () => nf,
      i: () => Lf,
      l: () => af,
      p: () => uf,
      t: () => df,
      w: () => Ef,
      z: () => Xf
    });
    var bf = If(37428),
      ef = If(37405);
    const Lf = {
        columns: 6,
        maxRows: 3
      },
      nf = {
        columns: 4,
        maxRows: 4
      };

    function Ef(ff) {
      return Object.keys(ff).some((tf => !!ff[tf].bedwars))
    }

    function af(ff) {
      const tf = [],
        If = [];
      for (const bf of (0, ef.n)(ff)) {
        const ef = ff[bf].bedwars;
        ef ? tf.push({
          categoryKey: bf,
          tab: ef.tab
        }) : If.push({
          categoryKey: bf,
          tab: null
        })
      }
      return [...tf, ...If]
    }

    function df(ff) {
      return af(ff).map((ff => {
        let {
          categoryKey: tf
        } = ff;
        return tf
      }))
    }

    function sf(ff, tf) {
      var If, bf;
      return null !== (If = null === (bf = af(ff).find((ff => ff.tab === tf))) || void 0 === bf ? void 0 : bf.categoryKey) && void 0 !== If ? If : null
    }

    function Df(ff, tf) {
      const If = ff.bedwars;
      return null !== If && void 0 !== If && If.lost ? "lost" : !1 === ff.canBuy || null !== If && void 0 !== If && If.tiers && If.tiers.owned >= If.tiers.total ? "done" : tf ? "buy" : "short"
    }

    function zf(ff) {
      return (0, ef.n)(ff).filter((tf => {
        var If;
        return !(null !== (If = ff[tf].bedwars) && void 0 !== If && If.board)
      }))
    }

    function uf(ff) {
      const tf = [];
      for (const ef of bf.g)
        for (const bf in ff) {
          var If;
          (null === (If = ff[bf].bedwars) || void 0 === If ? void 0 : If.board) === ef && tf.push({
            stat: ef,
            itemKey: bf
          })
        }
      return tf
    }

    function Xf(ff, tf) {
      let {
        columns: If
      } = tf, bf = 1;
      for (const {
          categoryKey: ef,
          tab: Lf
        }
        of af(ff)) {
        if (null === Lf) continue;
        const tf = ff[ef].items,
          nf = Math.ceil(zf(tf).length / If);
        bf = Math.max(bf, uf(tf).length > 0 ? nf + 1 : nf)
      }
      return bf
    }

    function of(ff, tf) {
      const If = sf(ff, "quickBuy");
      return null !== If && Object.values(ff[If].items).some(tf)
    }

    function Cf(ff, tf) {
      if (!Ef(ff)) return null;
      const If = function(ff) {
        return null !== sf(ff, "quickBuy") ? "quickBuy" : null !== sf(ff, "upgrades") ? "upgrades" : null
      }(ff);
      return {
        opens: If && sf(ff, If),
        goldDot: of(ff, tf)
      }
    }
  },
  37261: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      g: () => bf
    });
    const bf = "image/jpeg",
      ef = "jpg"
  },
  37265: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      e: () => df,
      f: () => sf
    });
    var bf = If(2078),
      ef = If(5509),
      Lf = If(99),
      nf = If(2164),
      Ef = If(37261);

    function af() {
      return !(0, Lf.isMobileApp)() || bf.appBridge.supports("photos")
    }
    async function df(ff) {
      var tf, If;
      if ((0, Lf.isMobileApp)()) {
        const {
          saved: tf
        } = await bf.appBridge.request("photos.save", {
          data: await (0, ef.f)(ff),
          mimeType: Ef.g
        });
        return tf ? "saved" : "denied"
      }
      return (0, Lf.isIOS)() && null !== (tf = (If = navigator).canShare) && void 0 !== tf && tf.call(If, {
        files: [ff]
      }) ? sf(ff) : ((0, nf.c)(ff, ff.name), "saved")
    }
    async function sf(ff) {
      try {
        return await navigator.share({
          files: [ff]
        }), "shared"
      } catch (tf) {
        if (tf instanceof DOMException && "AbortError" === tf.name) return "Ht";
        if (tf instanceof DOMException && "NotAllowedError" === tf.name) return "needsTap";
        throw tf
      }
    }
  },
  37252: (ff, tf, If) => {
    If.d(tf, {
      b: () => Xf,
      e: () => of,
      g: () => Cf,
      k: () => wf
    });
    var bf = If(22),
      ef = If(37213),
      Lf = If(1975),
      nf = If(37255);
    const Ef = 64,
      af = 8;
    async function df(ff) {
      try {
        const tf = await createImageBitmap(ff, {
          resizeWidth: Ef,
          resizeHeight: Ef,
          resizeQuality: "high"
        });
        try {
          const ff = document.createElement("canvas");
          ff.width = Ef, ff.height = Ef;
          const If = ff.getContext("2d", {
            willReadFrequently: !0
          });
          return If.drawImage(tf, 0, 0, Ef, Ef),
            function(ff) {
              for (let tf = 0; tf < ff.length; tf += 4)
                if (ff[tf] > af || ff[tf + 1] > af || ff[tf + 2] > af) return !1;
              return !0
            }(If.getImageData(0, 0, Ef, Ef).data)
        } finally {
          tf.close()
        }
      } catch (tf) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", tf), !1
      }
    }
    var sf = If(37261);
    const Df = 8294400,
      zf = .92,
      uf = 3;
    class Xf extends Error {
      constructor(ff) {
        super(`The photo came out blank ${ff} times`), this.name = "BlankPhotoError"
      }
    }

    function of() {
      (0, Lf.d)(), bf.c.set({
        screenshotMode: !0
      })
    }

    function Cf() {
      bf.c.set({
        screenshotMode: !1
      })
    }
    async function wf() {
      const ff = performance.now(),
        tf = await async function(ff, tf) {
          let If = 0;
          for (; If < uf;) {
            let ef;
            try {
              ef = await ff()
            } catch (bf) {
              if (0 === If) throw bf;
              return {
                outcome: "failed",
                error: bf,
                blanks: If
              }
            }
            if (!await tf(ef)) return {
              outcome: "saved",
              blob: ef,
              blanks: If
            };
            If++
          }
          return {
            outcome: "refused",
            blanks: If
          }
        }((async () => {
          const {
            width: ff,
            height: tf,
            scale: If
          } = function(ff, tf, If) {
            const bf = Math.max(1, ff),
              ef = Math.max(1, tf),
              Lf = Math.min(Math.max(1, If), Math.sqrt(Df / (bf * ef)));
            return {
              width: Math.round(bf * Lf),
              height: Math.round(ef * Lf),
              scale: Lf
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await ef.devTools.capturePhoto(ff, tf, {
            scale: If,
            type: sf.g,
            quality: zf
          })).blob
        }), df);
      if (tf.blanks > 0) {
        const bf = (0, nf.d)();
        If.e(316).then((() => If(42419))).then((If => {
          let {
            reportBlankPhoto: ef
          } = If;
          ef(tf.blanks, tf.outcome, ff, bf)
        })).catch((ff => {
          console.warn("Screenshot mode: couldn't report a blank photo", ff)
        }))
      }
      switch (tf.outcome) {
        case "saved":
          return new File([tf.blob], function(ff) {
            const tf = ff => String(ff).padStart(2, "0"),
              If = `${ff.getFullYear()}${tf(ff.getMonth()+1)}${tf(ff.getDate())}`,
              bf = `${tf(ff.getHours())}${tf(ff.getMinutes())}${tf(ff.getSeconds())}`;
            return `bloxd-${If}-${bf}.${sf.c}`
          }(new Date), {
            type: sf.g
          });
        case "refused":
          throw new Xf(tf.blanks);
        case "failed":
          throw tf.error
      }
    }
  },
  37405: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      f: () => Lf,
      i: () => ef,
      j: () => af,
      n: () => nf
    });
    var bf = If(730);

    function ef(ff, tf) {
      return !(0, bf.D)(tf) && !(0, bf.D)(ff) && tf in ff
    }

    function Lf(ff, tf, If) {
      var ef, Lf;
      return (isNaN(If) || (0, bf.D)(tf.currency) || !(0, bf.D)(ff) && tf.currency in ff && If <= ff[tf.currency].amount) && (null === (ef = tf.canBuy) || void 0 === ef || ef) && !(null !== (Lf = tf.hidden) && void 0 !== Lf && Lf)
    }

    function nf(ff) {
      return ff ? Object.keys(ff).sort(((tf, If) => {
        var bf, ef, Lf, nf;
        const Ef = (null !== (bf = null === (ef = ff[If]) || void 0 === ef ? void 0 : ef.sortPriority) && void 0 !== bf ? bf : 0) - (null !== (Lf = null === (nf = ff[tf]) || void 0 === nf ? void 0 : nf.sortPriority) && void 0 !== Lf ? Lf : 0);
        return 0 !== Ef ? Ef : tf.localeCompare(If)
      })) : []
    }
    const Ef = 3e3,
      af = "openShopOnCategory"
  },
  37513: (ff, tf, If) => {
    If.d(tf, {
      d: () => af,
      f: () => Ef
    });
    var bf = If(77),
      ef = If(6836),
      Lf = If(99),
      nf = If(2455);

    function Ef(ff, tf, If, nf) {
      (0, bf.useEffect)((() => {
        var bf;
        const Ef = (0, ef.c)();
        if (!tf || null === Ef || (0, Lf.isMobileApp)()) return;
        const af = null === (bf = ff.current) || void 0 === bf ? void 0 : bf.querySelector(If);
        return af ? Ef(af, nf) : void 0
      }), [ff, tf, If, nf])
    }

    function af(ff) {
      const tf = (0, bf.useRef)(null);
      return Ef(tf, ff, ".InvenBody", (0, nf.g)("inventory", (ff => null !== ff.chest)) ? "chest" : "inventory"), tf
    }
  },
  6836: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      e: () => ef
    });
    let bf = null;

    function ef(ff) {
      bf = ff
    }

    function Lf() {
      return bf
    }
  },
  37471: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf
    });
    const bf = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ef = {
        ...bf,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Lf = {
        player: bf,
        store: ef,
        showcase: {
          ...ef,
          target: [0, 1.9, 0]
        }
      }
  },
  37222: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf
    });
    const bf = new Set(["chunkBorders"])
  },
  37213: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      coreDevTools: () => ef,
      devTools: () => Lf
    });
    var bf = If(1490);
    const ef = {
      tools: If(37222).d,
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
    const Lf = new class {
      constructor() {
        this.host = ef
      }
      setHost(ff) {
        this.host = null !== ff && void 0 !== ff ? ff : ef
      }
      supports(ff) {
        return this.host.tools.has(ff)
      }
      downloadScene(ff, tf) {
        return this.host.downloadScene(ff, tf)
      }
      setAmbientLightIntensity(ff) {
        return this.host.setAmbientLightIntensity(ff)
      }
      capturePhoto(ff, tf, If) {
        return this.host.capturePhoto(ff, tf, If)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, bf.K)((() => {
      Lf.setHost(ef)
    }))
  },
  37467: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      d: () => df
    });
    var bf = If(1903),
      ef = If(37471);

    function Lf(ff) {
      var tf;
      return {
        ...ef.e.store,
        yaw: ef.e.store.yaw + (null !== (tf = bf.b[ff].previewYaw) && void 0 !== tf ? tf : 0)
      }
    }

    function nf(ff, tf) {
      ff instanceof Promise ? ff.then(tf).catch((ff => {
        console.error("Couldn't open the preview", ff)
      })) : tf(ff)
    }
    class Ef {
      constructor(ff) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nf(ff, (ff => {
          this.closed ? ff.close() : (this.opened = ff, null !== this.size && ff.resize(this.size.width, this.size.height), null !== this.view && ff.show(this.view))
        }))
      }
      show(ff) {
        var tf;
        this.view = ff, null === (tf = this.opened) || void 0 === tf || tf.show(ff)
      }
      resize(ff, tf) {
        var If;
        this.size = {
          width: ff,
          height: tf
        }, null === (If = this.opened) || void 0 === If || If.resize(ff, tf)
      }
      close() {
        var ff;
        this.closed = !0, null === (ff = this.opened) || void 0 === ff || ff.close(), this.opened = null
      }
    }
    class af {
      constructor(ff) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ff).then((ff => ff.ready)), nf(ff, (ff => {
          if (this.closed) ff.close();
          else {
            this.opened = ff, null !== this.size && ff.resize(...this.size);
            for (const [tf, If] of this.cosmetics) ff.setCosmetic(tf, If);
            null !== this.armour && ff.setArmour(this.armour), this.still && ff.setStill(!0), this.parked && ff.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ff, tf;
        return null !== (ff = null === (tf = this.opened) || void 0 === tf ? void 0 : tf.isReady()) && void 0 !== ff && ff
      }
      setCosmetic(ff, tf) {
        var If;
        this.cosmetics.set(ff, tf), null === (If = this.opened) || void 0 === If || If.setCosmetic(ff, tf)
      }
      setNametag(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.setNametag(ff)
      }
      playEmote(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.playEmote(ff)
      }
      setArmour(ff) {
        var tf;
        this.armour = ff, null === (tf = this.opened) || void 0 === tf || tf.setArmour(ff)
      }
      setParked(ff) {
        var tf;
        this.parked = ff, null === (tf = this.opened) || void 0 === tf || tf.setParked(ff)
      }
      setStill(ff) {
        var tf;
        this.still = ff, null === (tf = this.opened) || void 0 === tf || tf.setStill(ff)
      }
      setOrbit(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.setOrbit(ff)
      }
      resetCamera() {
        var ff;
        null === (ff = this.opened) || void 0 === ff || ff.resetCamera()
      }
      async untilDrawn(ff) {
        var tf;
        await this.ready, await (null === (tf = this.opened) || void 0 === tf ? void 0 : tf.untilDrawn(ff))
      }
      resize() {
        for (var ff, tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        this.size = If, null === (ff = this.opened) || void 0 === ff || ff.resize(...If)
      }
      close() {
        var ff;
        this.closed = !0, null === (ff = this.opened) || void 0 === ff || ff.close(), this.opened = null
      }
    }
    const df = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ff) {
        this.host = ff
      }
      setDefaultHost(ff) {
        this.makeDefault = ff
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ff) {
        return new Ef(this.current().openMob(ff))
      }
      openPet(ff) {
        return new Ef(this.current().openPet(ff))
      }
      openMobLineup(ff) {
        return new Ef(this.current().openMobLineup(ff))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ff, tf) {
        return new af(this.current().openCharacter(ff, tf))
      }
    }
  },
  37459: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf.b,
      c: () => nf,
      e: () => bf.d
    });
    var bf = If(37467);
    class ef {
      constructor(ff) {
        this.load = ff, this.loaded = null, this.loading = null
      }
      run(ff) {
        return null !== this.loaded ? ff(this.loaded) : (this.loading ??= this.load().then((ff => (this.loaded = ff, ff)), (ff => {
          throw this.loading = null, ff
        })), this.loading.then(ff))
      }
    }
    class Lf {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new ef((() => Promise.all([If.e(97), If.e(131), If.e(101), If.e(98), If.e(100), If.e(102), If.e(99), If.e(319), If.e(299), If.e(298), If.e(104), If.e(284), If.e(129), If.e(287), If.e(233), If.e(153), If.e(198), If.e(103), If.e(318), If.e(121), If.e(277)]).then((() => If(42441))))), this.characterScene = new ef((() => Promise.all([If.e(97), If.e(131), If.e(101), If.e(98), If.e(100), If.e(102), If.e(99), If.e(190), If.e(319), If.e(299), If.e(298), If.e(104), If.e(253), If.e(284), If.e(129), If.e(287), If.e(125), If.e(233), If.e(153), If.e(198), If.e(103), If.e(318), If.e(121), If.e(197)]).then((() => If(43457)))))
      }
      openMob(ff) {
        return this.mobScene.run((tf => tf.openMobPreview(ff)))
      }
      openPet(ff) {
        return this.mobScene.run((tf => tf.openPetPreview(ff)))
      }
      openMobLineup(ff) {
        return this.mobScene.run((tf => tf.openMobLineupPreview(ff)))
      }
      openCharacter(ff, tf) {
        return this.characterScene.run((If => If.openCharacterPreview(ff, tf)))
      }
    }

    function nf(ff) {
      return bf.d.openMobLineup(ff)
    }
    bf.d.setDefaultHost((() => new Lf))
  },
  37255: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      g: () => ef
    });
    let bf = null;

    function ef() {
      bf = performance.now()
    }

    function Lf() {
      return bf
    }
  },
  37428: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf,
      g: () => ef
    });
    const bf = "bedwarsQuickBuy",
      ef = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);