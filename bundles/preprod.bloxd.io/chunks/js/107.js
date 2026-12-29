export const id = 107;
export const ids = [107, 286, 287];
export const modules = {
  40092: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      g: () => wk,
      h: () => ik,
      l: () => Tk
    });
    var Xk = Ck(156),
      Sk = Ck(40101);

    function Tk(kk) {
      return Object.entries(kk).sort(((kk, ek) => ek[1] - kk[1]))
    }

    function wk(kk, ek) {
      var Ck, Xk;
      return null !== (Ck = null === ek || void 0 === ek || null === (Xk = ek[kk]) || void 0 === Xk ? void 0 : Xk.icon) && void 0 !== Ck ? Ck : `${kk} Enchantment`
    }

    function ik(kk, ek) {
      var Ck;
      return `${kk}\xa0${null!==(Ck=(0,Xk.C)(ek))&&void 0!==Ck?Ck:ek}`
    }

    function Gk(kk, ek, Ck) {
      const Gk = Tk(ek),
        Vk = (0, Xk.pb)(kk);
      Vk.push(kk ? "\n\n" : "\n");
      for (const [Xk, Sk] of Gk) Vk.push({
        icon: wk(Xk, Ck),
        style: {
          fontSize: "1.5rem"
        }
      }), Vk.push({
        str: `${ik(Xk,Sk)}\n`
      });
      Vk.push({
        str: "\n"
      });
      for (const [Xk, Tk] of Gk) {
        var Yk, dk;
        const kk = wk(Xk, Ck),
          ek = null !== (Yk = null === Ck || void 0 === Ck || null === (dk = Ck[Xk]) || void 0 === dk ? void 0 : dk.description) && void 0 !== Yk ? Yk : (0, Sk.d)(Xk);
        Vk.push({
          icon: kk,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Vk.push({
          str: ek,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Vk.push({
          str: "\n"
        })
      }
      return Vk
    }
  },
  40158: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Jk,
      g: () => dk,
      h: () => uk,
      l: () => Yk,
      o: () => xk,
      r: () => Qk,
      v: () => Kk,
      w: () => Pk,
      x: () => ck
    });
    var Xk = Ck(422),
      Sk = Ck(758),
      Tk = Ck(3502),
      wk = Ck(5605),
      ik = Ck(40164),
      Gk = Ck(7119);
    const Vk = 420,
      Yk = 200,
      dk = .146,
      uk = 16;

    function Kk(kk, ek) {
      const Ck = (kk - 2 * uk) / Gk.c,
        Xk = Math.floor(Math.min(ek, Vk, Ck));
      return Xk >= Yk ? Xk : 0
    }

    function Qk(kk, ek) {
      const Ck = kk.slice(-Xk.c.length),
        Sk = new Uint32Array(Xk.c.length);
      for (let wk = 0; wk < Xk.c.length; wk++) {
        var Tk;
        const kk = null !== (Tk = Ck[wk]) && void 0 !== Tk ? Tk : null,
          Xk = null === kk ? void 0 : ek(kk.name);
        void 0 !== Xk && (Sk[wk] = Xk | Ak(kk) << 16)
      }
      return Sk
    }
    const Jk = 15;

    function Pk(kk, ek, Ck) {
      return Ck || !kk && !ek ? "still" : kk && ek ? "glint_animated" : kk ? "glint" : "animated"
    }

    function xk(kk) {
      return kk.some((kk => kk >>> 16 > 0))
    }

    function ck(kk) {
      const ek = void 0 !== kk.pet && null !== (0, ik.i)(kk.pet),
        Ck = void 0 !== kk.aura && null !== (0, ik.h)(kk.aura);
      return !(!ek && !Ck) || Sk.s.some((ek => {
        var Ck, Xk;
        const Sk = kk[ek],
          ik = void 0 === Sk || null === (Ck = (0, Tk.g)(ek, Sk)) || void 0 === Ck ? void 0 : Ck.attachments;
        return null !== (Xk = null === ik || void 0 === ik ? void 0 : ik.some((kk => {
          var ek;
          return void 0 !== kk.animation || void 0 !== (0, wk.d)(null !== (ek = kk.texture) && void 0 !== ek ? ek : kk.modelGlb)
        }))) && void 0 !== Xk && Xk
      }))
    }

    function Ak(kk) {
      var ek, Ck;
      const Xk = null === kk || void 0 === kk || null === (ek = kk.attributes) || void 0 === ek || null === (Ck = ek.customAttributes) || void 0 === Ck ? void 0 : Ck.enchantmentTier,
        Sk = "string" === typeof Xk ? /^Tier ([1-5])$/.exec(Xk) : null;
      return null === Sk ? 0 : Number(Sk[1])
    }
  },
  40105: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Qk,
      f: () => lk,
      g: () => Uk,
      j: () => dk,
      k: () => uk,
      o: () => Rk,
      s: () => Jk,
      t: () => xk,
      x: () => yk,
      y: () => Kk,
      z: () => Pk
    });
    var Xk = Ck(422),
      Sk = Ck(447),
      Tk = Ck(435),
      wk = Ck(156),
      ik = Ck(4152),
      Gk = Ck(40108),
      Vk = Ck(5091),
      Yk = Ck(40092);

    function dk(kk, ek) {
      var Ck;
      let {
        player: Xk,
        chestOrCreative: Sk
      } = kk;
      var Tk;
      return ek < Xk.length ? null !== (Tk = Xk[ek]) && void 0 !== Tk ? Tk : null : null !== (Ck = Sk[ek - Xk.length]) && void 0 !== Ck ? Ck : null
    }

    function uk(kk, ek) {
      return kk.creative && !kk.chest && ek >= kk.player.length
    }

    function Kk(kk, ek) {
      var Ck, Sk;
      const Tk = kk.player.length;
      if (ek >= Tk || !kk.chest) return [0, Tk - Xk.c.length];
      const [wk, ik] = null !== (Ck = null === (Sk = (0, Gk.b)(kk.chest.type)) || void 0 === Sk ? void 0 : Sk.quickMoveRange) && void 0 !== Ck ? Ck : [0, kk.chest.numSlots];
      return [Tk + wk, Tk + ik]
    }

    function Qk(kk) {
      var ek;
      return null !== (ek = kk.amount) && void 0 !== ek ? ek : 0
    }

    function Jk(kk) {
      return 0 === kk.button || void 0 === kk.button
    }

    function Pk(kk) {
      return !!kk.shiftKey
    }

    function xk(kk) {
      return "touches" in kk || "touch" === kk.pointerType || "pen" === kk.pointerType
    }
    const ck = new Set,
      Ak = 50;

    function yk(kk, ek) {
      var Ck;
      const Xk = null === (Ck = kk[ek]) || void 0 === Ck ? void 0 : Ck.displayName;
      return (0, Tk.L)(Xk) ? "string" !== typeof ek ? "" : (!ck.has(ek) && ck.size < Ak && (ck.add(ek), console.warn(`No item called "${ek}", so its hover shows the name as given`)), ek) : Xk
    }

    function Uk(kk, ek, Ck) {
      var Xk, Gk, dk, uk, Kk, Qk, Jk, Pk, xk, ck, Ak, Uk, Rk, lk;
      const pk = kk.attributes,
        nk = null !== (Xk = null === (Gk = ek[kk.name]) || void 0 === Gk ? void 0 : Gk.rootName) && void 0 !== Xk ? Xk : kk.name,
        fk = null !== (dk = null !== (uk = pk.customDisplayName) && void 0 !== uk ? uk : null === (Kk = ek[kk.name]) || void 0 === Kk ? void 0 : Kk.displayName) && void 0 !== dk ? dk : yk(ek, nk);
      let Zk = fk;
      const ak = null === (Qk = pk.customAttributes) || void 0 === Qk ? void 0 : Qk.enchantmentTier;
      ak && (Zk = (0, wk.pb)(fk, {
        colour: wk.jb[ak]
      }));
      const qk = null !== (Jk = null !== (Pk = null !== (xk = function(kk, ek) {
        var Ck;
        if (void 0 === kk || null !== (Ck = ek.customAttributes) && void 0 !== Ck && Ck.author) return kk;
        const Xk = (0, Sk.Lc)(kk);
        return Xk.every((kk => "string" === typeof kk)) ? kk : Xk.map((kk => "string" === typeof kk ? kk : {
          icon: kk.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(pk.customDescription, pk)) && void 0 !== xk ? xk : null === (ck = ek[kk.name]) || void 0 === ck ? void 0 : ck.description) && void 0 !== Pk ? Pk : null === (Ak = ek[nk]) || void 0 === Ak ? void 0 : Ak.description) && void 0 !== Jk ? Jk : "";
      let bk = qk;
      if (null !== (Uk = pk.customAttributes) && void 0 !== Uk && Uk.enchantments) bk = (0, Yk.c)(qk, pk.customAttributes.enchantments, pk.customAttributes.enchantmentData);
      else if (Ck[nk]) bk = (0, wk.pb)(qk), bk.push({
        str: "\n"
      }), bk.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (Rk = pk.customAttributes) && void 0 !== Rk && Rk.mobSettings) {
        var rk, Mk;
        const kk = pk.customAttributes.mobSettings;
        var jk, Lk;
        if (bk = [], (0, Tk.L)(pk.customAttributes.health) || (bk.push({
            str: "\n"
          }), bk.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), bk.push({
            str: " "
          }), bk.push({
            str: pk.customAttributes.health.toString()
          }), (0, Tk.L)(kk.maxHealth) || (bk.push({
            str: "/"
          }), bk.push({
            str: kk.maxHealth.toString()
          }))), !(0, Tk.L)(kk.attackDamage) && kk.attackDamage > 0 && (bk.push({
            str: "\n"
          }), bk.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), bk.push({
            str: " "
          }), bk.push({
            str: kk.attackDamage.toString()
          })), !(0, Tk.L)(kk.secondaryAttackDamage) && kk.secondaryAttackDamage > 0 && (bk.push({
            str: "\n"
          }), bk.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), bk.push({
            str: " "
          }), bk.push({
            str: kk.secondaryAttackDamage.toString()
          })), (0, Tk.L)(kk.baseRunningSpeed) || (bk.push({
            str: "\n"
          }), bk.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), bk.push({
            str: " "
          }), bk.push({
            str: kk.baseRunningSpeed.toFixed(2)
          })), "Saddled" === kk.metaInfo) bk.push({
          str: "\n"
        }), bk.push({
          str: {
            translationKey: "general:has"
          }
        }), bk.push({
          str: " "
        }), bk.push({
          icon: null !== (jk = null === (Lk = kk.tameInfo) || void 0 === Lk ? void 0 : Lk.saddleItemName) && void 0 !== jk ? jk : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (bk.push({
            str: "\n"
          }), bk.push({
            str: "\n"
          }), kk.petInfo && null !== (rk = kk.tameInfo) && void 0 !== rk && rk.supportsFriendship) {
          const ek = ik.b.getIconsFromFriendshipPoints(kk.petInfo.friendshipPoints);
          for (const kk of ek) bk.push({
            icon: kk,
            style: {
              fontSize: "1.5em"
            }
          });
          bk.push({
            str: "\n"
          });
          const Ck = ik.b.getMobHungerLevel(kk.petInfo.lastFedAt, (0, Vk.B)());
          for (const kk of ik.b.hungerLevelIcons[Ck]) bk.push({
            icon: kk,
            style: {
              fontSize: "1.5em"
            }
          });
          bk.push({
            str: " "
          }), bk.push({
            str: ik.b.hungerLevelTranslations[Ck],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (kk.tameInfo && null !== (Mk = kk.tameInfo) && void 0 !== Mk && Mk.supportsFriendship) {
          var zk, hk;
          let ek = null !== (zk = kk.tameInfo.likedFoods) && void 0 !== zk ? zk : [];
          bk.push({
            str: "\n"
          }), bk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: ik.b.feedTextColours[ik.b.MobFoodType.Superliked]
            }
          }), bk.push({
            str: " "
          }), null !== (hk = kk.petInfo) && void 0 !== hk && hk.superlikedFoodKnown ? (bk.push({
            icon: kk.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), ek = ek.filter((ek => ek !== kk.petInfo.superlikedFood))) : bk.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), bk.push({
            str: "\n"
          }), bk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: ik.b.feedTextColours[ik.b.MobFoodType.Liked]
            }
          }), bk.push({
            str: " "
          });
          for (const kk of ek) bk.push({
            icon: kk,
            style: {
              fontSize: "1.5em"
            }
          });
          bk.push({
            str: "\n"
          }), bk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: ik.b.feedTextColours[ik.b.MobFoodType.Neutral]
            }
          }), bk.push({
            str: " "
          });
          for (const Ck of null !== (Dk = kk.tameInfo.neutralFoods) && void 0 !== Dk ? Dk : []) {
            var Dk;
            bk.push({
              icon: Ck,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          bk.push({
            str: "\n"
          }), bk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: ik.b.feedTextColours[ik.b.MobFoodType.Disliked]
            }
          }), bk.push({
            str: " "
          });
          for (const Ck of null !== (Ek = kk.tameInfo.dislikedFoods) && void 0 !== Ek ? Ek : []) {
            var Ek;
            bk.push({
              icon: Ck,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        bk.length > 0 ? (bk.shift(), bk.unshift(...(0, wk.pb)(qk))) : bk = (0, wk.pb)(qk)
      }
      return {
        name: Zk,
        desc: bk,
        fontStyle: null !== (lk = pk.customAttributes) && void 0 !== lk && lk.author ? "italic" : "normal"
      }
    }

    function Rk(kk, ek, Ck, Xk) {
      const Sk = dk(kk, Ck),
        Tk = dk(kk, Xk);
      if (!Sk) return !1;
      const wk = ek[Sk.name].armourReduction,
        ik = ek[Tk.name].armourReduction;
      if (ik === wk) {
        var Gk, Vk, Yk, uk;
        const kk = null !== (Gk = null === (Vk = Sk.attributes.customAttributes) || void 0 === Vk ? void 0 : Vk.enchantmentTier) && void 0 !== Gk ? Gk : "Tier 0",
          ek = null !== (Yk = null === (uk = Tk.attributes.customAttributes) || void 0 === uk ? void 0 : uk.enchantmentTier) && void 0 !== Yk ? Yk : "Tier 0";
        return parseInt(kk.replace("Tier ", "")) >= parseInt(ek.replace("Tier ", ""))
      }
      return wk > ik
    }

    function lk(kk) {
      let ek;
      if ("number" === typeof kk) {
        const Ck = document.querySelector(`[data-inven-idx="${kk}"]`);
        if (!Ck) return null;
        ek = Ck.getBoundingClientRect()
      } else ek = kk.getBoundingClientRect();
      return {
        x: ek.left + ek.width / 2,
        y: ek.top + ek.height / 2
      }
    }
  },
  39969: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Kk,
      g: () => Qk,
      j: () => Jk
    });
    var Xk = Ck(1579),
      Sk = Ck(62),
      Tk = Ck(39974),
      wk = Ck(1797),
      ik = Ck(7714),
      Gk = Ck(4681),
      Vk = Ck(116),
      Yk = Ck(2816),
      dk = Ck(2019),
      uk = Ck(1402);

    function Kk(kk) {
      let {
        show: ek,
        onClose: Ck
      } = kk;
      const {
        requestedGameNameWithVariation: Sk,
        lobbyName: Tk,
        shownLobbyName: wk
      } = (0, Yk.i)("connectedGame"), Kk = (0, Gk.b)(Sk, Tk, !1);
      return Vk.featureFlags.canUseInviteLinks && (0, uk.jsx)(ik.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: ek,
        close: Ck,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, uk.jsxs)(Xk.e, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, uk.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, uk.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, uk.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Kk ? (0, uk.jsx)(dk.b, {}) : Kk, (0, uk.jsx)("br", {}), "Lobby Name: ", wk, (0, uk.jsx)("br", {}), (0, uk.jsx)("br", {}), (0, uk.jsx)("br", {}), (0, uk.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, uk.jsx)(Qk, {})]
        })
      })
    }

    function Qk() {
      var kk;
      const ek = null !== (kk = Jk(Vk.featureFlags.canUseInviteLinks)) && void 0 !== kk ? kk : "Loading Link...";
      return Vk.featureFlags.canUseInviteLinks && (0, uk.jsx)(Tk.c, {
        text: ek
      })
    }

    function Jk(kk) {
      const [ek, Ck] = (0, Sk.useState)(null);
      return (0, Sk.useEffect)((() => {
        if (!kk) return;
        let ek = !0;
        return (0, wk.y)().then((kk => {
          ek && Ck(kk)
        })).catch((kk => {
          console.error("Failed to get invite link:", kk)
        })), () => {
          ek = !1
        }
      }), [kk]), ek
    }
  },
  39885: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => xk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(83),
      ik = Ck(39894),
      Gk = Ck(39881),
      Vk = Ck(11266),
      Yk = Ck(5887),
      dk = Ck(5670),
      uk = Ck(1411),
      Kk = Ck(39896),
      Qk = Ck(1168),
      Jk = Ck(5900),
      Pk = Ck(1402);

    function xk(kk) {
      let {
        tabs: ek,
        value: Ck,
        onChange: Xk,
        ariaLabel: xk,
        reselectable: ck,
        rowRef: Ak,
        swipeable: yk = !1,
        dropdown: Uk = !1
      } = kk;
      const Rk = (0, Tk.useRef)(null),
        lk = null !== Ak && void 0 !== Ak ? Ak : Rk,
        {
          tabs: pk,
          body: nk,
          pageTabs: fk
        } = (0, Tk.useContext)(Gk.h);
      (0, Vk.f)(nk, yk && null !== pk, (kk => {
        const Sk = ek.findIndex((kk => kk.value === Ck)),
          Tk = ek[Sk + kk];
        void 0 !== Tk && Xk(Tk.value)
      }));
      const Zk = (0, Qk.m)(uk.o),
        ak = ek.length > 1 && (Zk || Uk || fk),
        qk = fk && ek.length < 2;
      if ((0, Kk.e)(lk, {
          attached: null !== pk && !qk
        }), (0, Tk.useLayoutEffect)((() => {
          const kk = lk.current,
            ek = null === kk || void 0 === kk ? void 0 : kk.querySelector(".SegmentedToggleOptionSelected");
          kk && ek && (0, Jk.e)(kk, ek, "x")
        }), [Ck, pk, lk, ak]), null === pk || qk) return null;
      const bk = ek.map((kk => ({
        value: kk.value,
        label: (0, Pk.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": kk.value,
          children: [(0, Pk.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Pk.jsx)(ik.d, {
              icon: kk.icon
            })
          }), (0, Pk.jsx)("span", {
            className: "MenuBarTabLabel",
            children: kk.label
          })]
        }),
        ariaLabel: kk.label
      })));
      return (0, wk.createPortal)((0, Pk.jsxs)("div", {
        ref: lk,
        className: Sk()({
          MenuBarTabsDropdown: ak,
          MenuBarTabs: !ak
        }),
        children: [ak && (0, Pk.jsx)(Yk.c, {
          options: bk,
          value: Ck,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: kk => {
            Xk(kk.value)
          }
        }), !ak && (0, Pk.jsx)(dk.e, {
          options: bk,
          value: Ck,
          padTabs: "2",
          ariaLabel: xk,
          reselectable: ck,
          onChange: Xk
        })]
      }), pk)
    }
  },
  39883: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Qk,
      e: () => Jk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(39881),
      ik = Ck(39885),
      Gk = Ck(39901),
      Vk = Ck(39910),
      Yk = Ck(1411),
      dk = Ck(1168),
      uk = Ck(5900),
      Kk = Ck(1402);
    const Qk = (0, Tk.forwardRef)((function(kk, ek) {
      let {
        className: Ck,
        bleed: Xk = !1,
        clearFoot: Tk = !1,
        ...wk
      } = kk;
      return (0, Kk.jsx)("div", {
        ref: ek,
        className: Sk()("FullScreenMenu", {
          FullScreenMenuBleed: Xk,
          FullScreenMenuClearFoot: Tk
        }, Ck),
        ...wk
      })
    }));

    function Jk(kk) {
      let {
        tabs: ek,
        value: Ck,
        onChange: Xk,
        ariaLabel: Qk,
        reselectable: Jk = !1,
        swipeable: Pk = !1,
        tabsRef: xk,
        tallTabs: ck = !1,
        children: Ak
      } = kk;
      const yk = (0, dk.m)(Yk.f),
        {
          pageTabs: Uk
        } = (0, Tk.useContext)(wk.h);
      (0, wk.l)(!yk && !Uk);
      const Rk = (0, Tk.useRef)(null),
        lk = (0, Tk.useCallback)((kk => {
          Rk.current = kk, null === xk || void 0 === xk || xk(kk)
        }), [xk]);
      return (0, Tk.useLayoutEffect)((() => {
        const kk = Rk.current,
          ek = null === kk || void 0 === kk ? void 0 : kk.querySelector(".ActiveMenuSideBarBodyTab");
        kk && ek && (0, uk.e)(kk, ek, "y")
      }), [Ck, yk]), (0, Kk.jsxs)("div", {
        className: Sk()("TabbedMenu", {
          TabbedMenuTabsInBar: yk,
          TabbedMenuUnderBar: Uk && !yk
        }),
        children: [yk && (0, Kk.jsx)(ik.e, {
          tabs: ek,
          value: Ck,
          onChange: Xk,
          ariaLabel: Qk,
          reselectable: Jk,
          swipeable: Pk,
          dropdown: !0
        }), !yk && (0, Kk.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!Uk && (0, Kk.jsx)(Gk.d, {
            place: "tabs"
          }), (0, Kk.jsx)("div", {
            ref: lk,
            className: "TabbedMenuTabs",
            children: (0, Kk.jsx)(Vk.e, {
              items: ek.map((kk => ({
                id: kk.value,
                title: kk.label,
                icon: kk.icon,
                redDot: !1
              }))),
              selectedItemId: Ck,
              ariaLabel: Qk,
              onClick: kk => {
                (kk !== Ck || Jk) && Xk(kk)
              },
              tall: ck
            })
          })]
        }), (0, Kk.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: Ak
        })]
      })
    }
  },
  39901: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      d: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(21),
      ik = Ck(13799),
      Gk = Ck(1369),
      Vk = Ck(1393),
      Yk = Ck(1386),
      dk = Ck(1510),
      uk = Ck(1917),
      Kk = Ck(2007),
      Qk = Ck(1402);

    function Jk(kk) {
      let {
        className: ek,
        labelClassName: Ck,
        quiet: Xk,
        titled: Sk,
        analyticsClick: Tk
      } = kk;
      const {
        t: wk
      } = (0, dk.D)(), Gk = wk("settingsMenu:exitGame");
      return (0, Qk.jsx)(Kk.S, {
        quiet: Xk,
        className: ek,
        analyticsClick: Tk,
        title: Sk ? Gk : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, ik.e)()
        },
        children: (0, Qk.jsxs)("span", {
          className: Ck,
          children: [(0, Qk.jsx)(uk.c, {
            name: "right-from-bracket"
          }), (0, Qk.jsx)("span", {
            className: "LeaveLobbyText",
            children: Gk
          })]
        })
      })
    }
    const Pk = (0, Xk.memo)((function(kk) {
      let {
        place: ek
      } = kk;
      const {
        gameState: Ck
      } = (0, wk.r)(["gameState"]), Xk = (0, Yk.M)((0, Vk.d)((0, Gk.m)()));
      return "inGame" !== Ck || "page" !== (null === Xk || void 0 === Xk ? void 0 : Xk.kind) ? null : (0, Qk.jsx)(Jk, {
        quiet: !0,
        className: Tk()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === ek,
          MenuPageLeaveOnTabs: "tabs" === ek
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === ek,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, Yk.r)(Xk)
        }
      })
    }))
  },
  40356: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Pk,
      f: () => xk,
      j: () => Gk,
      n: () => Yk,
      q: () => uk,
      s: () => Jk
    });
    var Xk = Ck(62),
      Sk = Ck(1631),
      Tk = Ck(21);
    let wk = !1;
    const ik = new Sk.d;

    function Gk() {
      const [kk, ek] = (0, Xk.useState)(wk);
      return (0, Xk.useEffect)((() => (ek(wk), ik.add(ek))), []), kk
    }
    const Vk = 800;

    function Yk(kk) {
      return Ak(kk + Vk)
    }
    const dk = 600;

    function uk(kk) {
      return Ak(kk + dk)
    }
    let Kk = 0,
      Qk = 0;

    function Jk(kk) {
      (0, Xk.useEffect)((() => {
        if (kk) return ck(Kk + 1, Qk), () => {
          ck(Kk - 1, Qk)
        }
      }), [kk])
    }

    function Pk(kk) {
      (0, Xk.useEffect)((() => {
        if (kk) return Tk.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Tk.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [kk])
    }

    function xk(kk) {
      (0, Xk.useEffect)((() => {
        if (kk) return ck(Kk, Qk + 1), () => {
          ck(Kk, Qk - 1)
        }
      }), [kk])
    }

    function ck(kk, ek) {
      Kk = kk, Qk = ek, Tk.b.set({
        isUiHiddenByPostMatch: kk > 0
      });
      const Ck = kk + ek > 0;
      Ck !== wk && (wk = Ck, ik.forEach((kk => {
        kk(Ck)
      })))
    }

    function Ak(kk) {
      const [ek, Ck] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        const ek = kk - performance.now();
        if (ek <= 0) return void Ck(kk);
        const Xk = window.setTimeout((() => {
          Ck(kk)
        }), ek);
        return () => {
          window.clearTimeout(Xk)
        }
      }), [kk]), ek === kk || performance.now() >= kk
    }
  },
  40069: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(2816),
      ik = Ck(1402);

    function Gk(kk) {
      const ek = Math.floor(kk / 3600),
        Ck = Math.floor(kk % 3600 / 60),
        Xk = Math.floor(kk % 60),
        Sk = `${Ck.toString().padStart(2,"0")}:${Xk.toString().padStart(2,"0")}`;
      return ek > 0 ? `${ek}:${Sk}` : Sk
    }
    const Vk = (0, Xk.memo)((function(kk) {
      let {
        className: ek
      } = kk;
      const {
        recording: Ck,
        seconds: Xk
      } = (0, wk.i)("replayRecorder");
      return Ck ? (0, ik.jsxs)("div", {
        className: Tk()("RecordingIndicator", ek),
        "data-camera-keeper": "",
        children: [(0, ik.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, ik.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, ik.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Gk(Xk)
        })]
      }) : null
    }))
  },
  40350: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      d: () => ik,
      f: () => wk
    });
    var Xk = Ck(1874),
      Sk = Ck(10969);
    const Tk = "Failed to load recording";

    function wk(kk, ek, Ck) {
      var Tk;
      console.error(ek), Xk.NotificationProvider.showAlertPopup({
        title: kk,
        subtitle: null !== (Tk = (0, Sk.o)(ek)) && void 0 !== Tk ? Tk : Ck,
        confirmText: "OK"
      })
    }

    function ik(kk) {
      wk(Tk, kk, Sk.d.cantOpen.text)
    }
  },
  40345: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk
    });
    var Xk = Ck(2816),
      Sk = Ck(7246);

    function Tk() {
      const kk = (0, Sk.o)(),
        ek = (0, Xk.h)("replay", (kk => null !== kk));
      return kk || ek
    }
  },
  8708: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1917),
      wk = Ck(2019),
      ik = Ck(5812),
      Gk = Ck(814),
      Vk = Ck(5784),
      Yk = Ck(7178),
      dk = Ck(1402);

    function uk(kk) {
      let {
        game: ek,
        defer: Ck = !1
      } = kk;
      const Xk = (0, Gk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uk = (0, Vk.g)(ek, Xk),
        Kk = (0, ik.e)(uk, {
          defer: Ck
        }),
        Qk = void 0 !== Kk.blurhash;
      return (0, dk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Kk.isLoading && !Qk && (0, dk.jsx)(wk.b, {
          loaderType: "Secondary"
        }), !Kk.failed && (null !== Kk.src || Qk) && (0, dk.jsx)("div", {
          className: Sk()("SchematicImage", Yk.j, {
            SchematicImageFadeIn: Kk.fadeIn && !Qk
          }),
          style: (0, Yk.h)(Kk),
          children: (0, dk.jsx)(Yk.d, {
            image: Kk
          })
        }), Kk.failed && (0, dk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dk.jsx)(Tk.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40305: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1402);
    const wk = 21,
      ik = 2 * Math.PI * wk;

    function Gk(kk) {
      let {
        tier: ek,
        state: Ck,
        progress: Xk,
        size: Gk = "large"
      } = kk;
      const Vk = Sk()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Gk,
        SeasonPassTierNodeLarge: "large" === Gk,
        SeasonPassTierNodeReached: "reached" === Ck,
        SeasonPassTierNodeEarning: "earning" === Ck
      });
      if ("earning" !== Ck || "large" === Gk) return (0, Tk.jsx)("span", {
        className: Vk,
        children: (0, Tk.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ek
        })
      });
      const Yk = Math.max(0, Math.min(1, Xk));
      return (0, Tk.jsxs)("span", {
        className: Vk,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Yk),
        children: [(0, Tk.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Tk.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Tk.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: wk
          }), (0, Tk.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: wk,
            strokeDasharray: `${Yk*ik} ${ik}`,
            transform: "rotate(-90 28 28)"
          }), (0, Tk.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Tk.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ek
        })]
      })
    }
  },
  8851: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(8803),
      ik = Ck(2019),
      Gk = Ck(1510),
      Vk = Ck(6779),
      Yk = Ck(6944),
      dk = Ck(1917),
      uk = Ck(6782),
      Kk = Ck(8853),
      Qk = Ck(8867),
      Jk = Ck(1402);

    function Pk(kk) {
      let {
        folderName: ek,
        onTexturePackUpdated: Sk,
        disabled: Pk = !1,
        maxFileSizeMb: xk,
        packOwner: ck
      } = kk;
      const {
        t: Ak
      } = (0, Gk.D)(), [yk, Uk] = (0, Xk.useState)(!1), [Rk, lk] = (0, Xk.useState)(null), [pk, nk] = (0, Xk.useState)([]), fk = (0, Xk.useRef)(null);
      async function Zk(kk) {
        Uk(!0), nk([]), fk.current = null;
        try {
          const {
            texturePackJson: ek,
            warnings: Xk
          } = await (0, Vk.h)(kk);
          if ("customGame" === ck && (0, Yk.i)(ek)) return void lk(Ak(Yk.b));
          if (void 0 !== xk) {
            const kk = JSON.stringify(ek).length / 1048576;
            if (kk > xk) return void lk(Ak("customTexturePack:packTooBig", {
              size: kk.toFixed(1),
              max: xk
            }))
          }
          lk(null);
          const Tk = Xk.map((kk => {
            let {
              translationKey: ek,
              params: Ck
            } = kk;
            return (0, Kk.i)(Ak, ek, Ck)
          }));
          nk(Tk), Sk(ek), fk.current = ek,
            function(kk, ek) {
              const Xk = kk.modelOverrides;
              Xk && Ck.e(301).then((() => Ck(40378))).then((Ck => {
                let {
                  packDisplayName: Sk,
                  refusedPackModels: Tk,
                  packModelSummary: wk
                } = Ck;
                const ik = Sk(kk.metaData),
                  Gk = wk(ik, Tk(ik, Xk, !1));
                Gk && ek(Gk)
              })).catch((kk => {
                console.error("Checking the texture pack's models failed:", kk)
              }))
            }(ek, (kk => {
              fk.current === ek && nk([...Tk, kk])
            }))
        } catch (ek) {
          if (ek instanceof uk.c) {
            const kk = "customTexturePack:invalidPack" !== ek.translationKey || (0, Qk.f)() ? ek.translationKey : "customTexturePack:invalidPackZip";
            lk((0, Kk.i)(Ak, kk, ek.params))
          } else console.error("Couldn't read the texture pack", ek), lk(Ak("customTexturePack:errorTitle"))
        } finally {
          Uk(!1)
        }
      }
      const {
        getRootProps: ak,
        getInputProps: qk,
        isDragActive: bk,
        open: rk
      } = (0, wk.c)({
        onDrop: Zk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Pk
      });
      return (0, Jk.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Jk.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Ak("settingsMenu:customTextureWarning"), ".", (0, Jk.jsx)("br", {}), Ak("settingsMenu:viewDocumentation"), ":", " ", (0, Jk.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Rk && (0, Jk.jsxs)("div", {
          className: "CustomTextureError",
          children: [Ak("general:error"), ": ", Rk]
        }), pk.length > 0 && (0, Jk.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Jk.jsx)("div", {
            children: Ak("customTexturePack:loadedWithSkips")
          }), pk.map((kk => (0, Jk.jsx)("div", {
            children: kk
          }, kk)))]
        }), (0, Jk.jsxs)("div", {
          ...ak({
            className: Tk()("CustomTextureFolderUpload", {
              ActiveDrag: bk,
              Disabled: Pk
            })
          }),
          children: [(0, Jk.jsx)("input", {
            ...qk({
              webkitdirectory: "true"
            })
          }), yk && (0, Jk.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Jk.jsx)(ik.b, {})
          }), !yk && !bk && ek && (0, Jk.jsxs)(Jk.Fragment, {
            children: [(0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Jk.jsx)(dk.c, {
                name: "folder-image"
              })
            }), (0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: ek
            })]
          }), !yk && (bk || !ek) && (0, Jk.jsxs)(Jk.Fragment, {
            children: [(0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Jk.jsx)(dk.c, {
                name: "up-from-bracket"
              })
            }), (0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Ak((0, Qk.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !yk && (0, Jk.jsx)(Qk.e, {
            disabled: Pk,
            openFolderPicker: rk,
            onFiles: kk => {
              Zk(kk)
            }
          })]
        })]
      })
    }
  },
  8867: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      f: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(2007),
      Tk = Ck(1510),
      wk = Ck(116),
      ik = Ck(6703),
      Gk = Ck(1402);

    function Vk() {
      return !(0, wk.isMobile)()
    }

    function Yk(kk) {
      let {
        disabled: ek,
        openFolderPicker: Ck,
        onFiles: wk
      } = kk;
      const {
        t: Yk
      } = (0, Tk.D)(), dk = (0, Xk.useRef)(null);
      return (0, Gk.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Gk.jsx)("input", {
          ref: dk,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const ek = Array.from(kk.target.files);
            kk.target.value = "", wk(ek)
          }
        }), Vk() && (0, Gk.jsx)(Sk.d, {
          disabled: ek,
          onClick: Ck,
          children: Yk("general:chooseFolder")
        }), (0, Gk.jsx)(Sk.d, {
          disabled: ek,
          onClick: () => {
            (0, ik.g)(dk.current)
          },
          children: Yk("general:chooseZip")
        })]
      })
    }
  },
  8844: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Jk,
      h: () => Pk
    });
    var Xk = Ck(6779),
      Sk = Ck(3209),
      Tk = Ck(62),
      wk = Ck(1363),
      ik = Ck.n(wk),
      Gk = Ck(1579),
      Vk = Ck(2019),
      Yk = Ck(6772),
      dk = Ck(1874),
      uk = Ck(8851),
      Kk = Ck(8875),
      Qk = Ck(1402);

    function Jk() {
      var kk;
      const [, ek] = (0, Tk.useReducer)((kk => kk + 1), 0);

      function Ck(kk) {
        Yk.c.setFromJson(kk, "player");
        const Ck = Yk.c.saveTexturePack(),
          Xk = Yk.c.toJson();
        Ck.then((kk => {
          kk && (0, Kk.c)(Xk)
        })), ek()
      }
      async function wk(kk) {
        if (Yk.c.getId() !== kk.metaData.id) {
          if (Yk.c.getId() === Sk.s.CUSTOM && Yk.c.getFromFolderName()) {
            const kk = dk.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await kk.getResult()) return
          }
          Ck(kk)
        }
      }
      const ik = Xk.b,
        Gk = [ik, ...Object.values(Sk.s).filter((kk => kk !== ik))];
      return (0, Qk.jsx)(Qk.Fragment, {
        children: (0, Qk.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Qk.jsx)("div", {
            className: "TexturePackList",
            children: Gk.map((kk => (0, Qk.jsx)(Pk, {
              id: kk,
              isSelected: kk === Yk.c.getId(),
              setSelected: wk
            }, kk)))
          }), Yk.c.getId() === Sk.s.CUSTOM && (0, Qk.jsx)(uk.d, {
            folderName: null !== (kk = Yk.c.getFromFolderName()) && void 0 !== kk ? kk : null,
            onTexturePackUpdated: function(kk) {
              Ck(kk)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Pk(kk) {
      let {
        id: ek,
        isSelected: Ck,
        setSelected: wk,
        disabled: Yk = !1
      } = kk;
      const [dk, uk] = (0, Tk.useState)(!0), [Kk, Jk] = (0, Tk.useState)(""), [Pk, xk] = (0, Tk.useState)(""), [ck, Ak] = (0, Tk.useState)(""), yk = (0, Tk.useRef)({});
      return (0, Tk.useEffect)((() => {
        (0, Xk.f)(ek).then((kk => {
          var ek;
          kk && (yk.current = kk, uk(!1), Jk(yk.current.metaData.name), xk(yk.current.metaData.author), Ak(null !== (ek = yk.current.metaData.previewImage) && void 0 !== ek ? ek : ""))
        })).catch((kk => {
          console.warn(`Failed to fetch texture pack ${ek}`, kk)
        }))
      }), [ek]), (0, Qk.jsxs)(Gk.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Yk || void 0,
        className: ik()("TexturePack", {
          Selected: Ck,
          Custom: ek === Sk.s.CUSTOM,
          Disabled: Yk
        }),
        onClick: () => {
          dk || Yk || wk(yk.current)
        },
        children: [(0, Qk.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: ck ? `url(${ck})` : void 0
          }
        }), dk && (0, Qk.jsx)("div", {
          className: "TexturePackName",
          children: (0, Qk.jsx)(Vk.b, {})
        }), !dk && Kk && (0, Qk.jsx)("div", {
          className: "TexturePackName",
          children: Kk
        }), !dk && Pk && (0, Qk.jsx)("div", {
          className: "TexturePackAuthor",
          children: Pk
        })]
      })
    }
  },
  8853: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      f: () => wk,
      i: () => Tk
    });
    var Xk = Ck(8856);
    const Sk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function Tk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Xk = {};
      for (const Sk in Ck) Xk[Sk] = `\0${Sk}\0`;
      return kk(ek, Xk).replace(/\0(\w+)\0/g, ((kk, ek) => Ck[ek]))
    }

    function wk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function ik(kk) {
      const ek = new Map(kk.map((kk => [Gk(kk).join("."), kk])));
      if (0 === ek.size) return [];
      const Ck = Yk([...ek.values()]);
      return 0 === Ck[0].length ? [] : Ck
    }

    function Gk(kk) {
      return Sk.map((ek => ek(kk)))
    }
    const Vk = Sk.map((kk => new Set(Xk.c.map(kk)).size));

    function Yk(kk) {
      const ek = Sk.map((ek => new Set(kk.map(ek)))),
        Ck = ek.reduce(((kk, ek) => kk * ek.size), 1),
        Xk = ek.every(((kk, ek) => 1 === kk.size || kk.size === Vk[ek]));
      if (Ck === kk.length && Xk) return [Sk.filter(((kk, Ck) => 1 === ek[Ck].size)).map((ek => ek(kk[0])))];
      let Tk = null;
      for (let wk = 0; wk < Sk.length; wk++) {
        if (1 === ek[wk].size) continue;
        const Ck = dk(kk, Sk[wk]).flatMap(Yk);
        (null === Tk || Ck.length < Tk.length) && (Tk = Ck)
      }
      return Tk
    }

    function dk(kk, ek) {
      const Ck = new Map;
      for (const Sk of kk) {
        var Xk;
        const kk = ek(Sk);
        Ck.set(kk, [...null !== (Xk = Ck.get(kk)) && void 0 !== Xk ? Xk : [], Sk])
      }
      return [...Ck.values()]
    }
  },
  39974: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk
    });
    var Xk = Ck(6025),
      Sk = Ck(1510),
      Tk = Ck(6077),
      wk = Ck(2007),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        text: ek,
        shareLabel: Ck
      } = kk;
      const {
        t: Gk
      } = (0, Sk.D)(), [Vk, Yk] = (0, Tk.k)(), dk = void 0 !== Ck && (0, Tk.e)();
      return (0, ik.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, ik.jsx)("div", {
          className: "CopyTextRowText",
          children: ek
        }), (0, ik.jsx)(wk.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            dk ? (0, Tk.g)(ek, {
              useShareSheet: !0,
              onOutcome: kk => {
                "copied" === kk && Yk()
              }
            }) : (0, Xk.k)(ek).then(Yk, (kk => {
              console.error("Failed to copy text:", kk)
            }))
          },
          disabled: Vk,
          children: Vk ? Gk("general:copied") : dk ? Ck : Gk("general:copy")
        })]
      })
    }
  },
  40088: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk
    });
    var Xk = Ck(7716),
      Sk = Ck(7706);

    function Tk(kk) {
      let {
        children: ek,
        showing: Ck,
        globallyUniqueKey: Tk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: ik = !0,
        keepsMovement: Gk = !1
      } = kk;
      return (0, Sk.e)(!0, Ck, Tk, Gk), (0, Xk.e)(ik, Ck), Ck || wk ? ek : null
    }
  },
  39910: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1917),
      wk = Ck(3036),
      ik = Ck(2007),
      Gk = Ck(39894),
      Vk = Ck(1402);

    function Yk(kk) {
      let {
        items: ek,
        link: Ck,
        onClick: Xk,
        selectedItemId: Yk,
        padStartsOnTab: dk = !0,
        ariaLabel: uk,
        tall: Kk = !1
      } = kk;
      return (0, Vk.jsxs)("div", {
        className: Sk()("MenuSideBarBody", {
          MenuSideBarBodyTall: Kk
        }),
        "data-pad-tabs": "2",
        children: [(0, Vk.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": uk,
          children: ek.map((kk => (0, Vk.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": kk.id,
            "data-pad-selected": Yk === kk.id ? "true" : void 0,
            "data-pad-default-focus": dk && Yk === kk.id || void 0,
            "aria-pressed": Yk === kk.id,
            className: Sk()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: Yk === kk.id
            }),
            onMouseDown: ik.eb,
            onClick: () => {
              Xk(kk.id)
            },
            children: [void 0 !== kk.icon && (0, Vk.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, Vk.jsx)(Gk.d, {
                icon: kk.icon
              })
            }), (0, Vk.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: kk.title
            }), kk.redDot && (0, Vk.jsx)(wk.b, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, kk.id)))
        }), Ck && (0, Vk.jsxs)("div", {
          ...(0, ik.gb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: Ck.onClick,
          children: [(0, Vk.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Vk.jsx)(Tk.c, {
              name: Ck.faIcon
            })
          }), (0, Vk.jsx)("div", {
            children: Ck.title
          }), (0, Vk.jsx)(Tk.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  40173: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik
    });
    var Xk = Ck(149),
      Sk = Ck(2816),
      Tk = Ck(4762),
      wk = Ck(4681);

    function ik() {
      const {
        requestedGameNameWithVariation: kk,
        gameNameWithVariation: ek,
        lobbyName: Ck
      } = (0, Sk.i)("connectedGame"), ik = (0, wk.b)(kk, Ck, !1), Gk = (0, Tk.i)("customVariationTitle") || (0, Xk.r)(ek || kk || "");
      return null !== ik && Gk ? `${ik} ${Gk}` : ik
    }
  },
  40318: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(62),
      Sk = Ck(21),
      Tk = Ck(1994);

    function wk(kk) {
      const [ek, Ck] = (0, Xk.useState)((() => Sk.b.get("clientEscMenuOptions")[kk]));
      return (0, Tk.h)("appManagerUpdated|clientEscMenuOptions", (ek => {
        Ck(ek[kk])
      })), ek
    }
  },
  11132: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk
    });
    var Xk = Ck(62),
      Sk = Ck(34);

    function Tk(kk, ek) {
      var Ck;
      const [Tk, wk] = (0, Xk.useState)(null !== (Ck = Sk.f.getItem(kk)) && void 0 !== Ck ? Ck : ek);
      return [Tk, ek => {
        Sk.f.setItem(kk, ek), wk(ek)
      }]
    }
  },
  40178: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik
    });
    var Xk = Ck(62),
      Sk = Ck(931);
    const Tk = 2e3,
      wk = 1e3;

    function ik(kk) {
      let {
        idleOnly: ek = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [Ck, ik] = (0, Xk.useState)(kk);
      return kk && !Ck && ik(!0), (0, Xk.useEffect)((() => {
        if (Ck) return;
        if (ek) return (0, Sk.d)() ? (0, Sk.h)((() => {
          ik(!0)
        })) : void 0;
        let kk = !0;
        const Xk = () => {
            kk && (kk = !1, ik(!0))
          },
          Gk = "function" === typeof window.requestIdleCallback,
          Vk = Gk ? window.requestIdleCallback(Xk, {
            timeout: Tk
          }) : void 0,
          Yk = setTimeout(Xk, Gk ? Tk : wk);
        return () => {
          kk = !1, clearTimeout(Yk), void 0 !== Vk && window.cancelIdleCallback(Vk)
        }
      }), [Ck, ek]), Ck
    }
  },
  40330: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(62);

    function Sk(kk, ek) {
      (0, Xk.useLayoutEffect)((() => {
        if (!ek) return;
        const Ck = document.documentElement.classList;
        return Ck.add(kk), () => {
          Ck.remove(kk)
        }
      }), [kk, ek])
    }
  },
  39896: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(62);

    function Sk(kk) {
      let {
        attached: ek = !0,
        onWheel: Ck
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Sk = (0, Xk.useRef)(Ck);
      Sk.current = Ck, (0, Xk.useEffect)((() => {
        if (!ek) return;
        const Ck = kk.current;

        function Xk(kk) {
          var ek;
          null === (ek = Sk.current) || void 0 === ek || ek.call(Sk), Math.abs(kk.deltaY) <= Math.abs(kk.deltaX) || Ck.scrollWidth <= Ck.clientWidth || (kk.preventDefault(), Ck.scrollLeft += kk.deltaY)
        }
        return Ck.addEventListener("wheel", Xk, {
          passive: !1
        }), () => {
          Ck.removeEventListener("wheel", Xk)
        }
      }), [kk, ek])
    }
  },
  40145: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      h: () => dk
    });
    var Xk = Ck(13683),
      Sk = Ck(26),
      Tk = Ck(1994),
      wk = Ck(40121),
      ik = Ck(40132);
    const Gk = "bedwarsShopKey";
    let Vk = null;

    function Yk(kk, ek) {
      const Ck = (0, ik.A)(kk, (kk => (0, wk.d)(ek, kk, (0, Xk.d)(kk, null))));
      JSON.stringify(Ck) !== JSON.stringify(Vk) && (Vk = Ck, Sk.k.Xd(Gk, Ck, !0))
    }

    function dk() {
      return (0, Tk.i)(Gk, Vk)
    }
  },
  40132: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => bk,
      B: () => pk,
      E: () => lk,
      H: () => Uk,
      K: () => Ak,
      c: () => Pk,
      e: () => Gk,
      g: () => uk,
      k: () => nk,
      o: () => Kk,
      r: () => Rk,
      t: () => dk,
      u: () => Vk,
      v: () => Yk,
      w: () => Zk,
      y: () => xk
    });
    var Xk = Ck(40139),
      Sk = Ck(40121),
      Tk = Ck(1411);
    const wk = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      ik = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function Gk(kk, ek) {
      return (0, Tk.o)(kk, ek) ? "upright" : (0, Tk.g)(kk, ek) ? "phone" : "wide"
    }

    function Vk(kk) {
      return null === kk || "recycle" === kk
    }

    function Yk(kk) {
      return "done" === kk || "lost" === kk
    }

    function dk(kk) {
      return Object.keys(kk).some((ek => !!kk[ek].bedwars))
    }

    function uk(kk) {
      const ek = [],
        Ck = [];
      for (const Xk of (0, Sk.m)(kk)) {
        const Sk = kk[Xk].bedwars;
        Sk ? ek.push({
          categoryKey: Xk,
          tab: Sk.tab
        }) : Ck.push({
          categoryKey: Xk,
          tab: null
        })
      }
      return [...ek, ...Ck]
    }

    function Kk(kk) {
      return uk(kk).map((kk => {
        let {
          categoryKey: ek
        } = kk;
        return ek
      }))
    }

    function Qk(kk, ek) {
      var Ck, Xk;
      return null !== (Ck = null === (Xk = uk(kk).find((kk => {
        let {
          tab: Ck
        } = kk;
        return ek(Ck)
      }))) || void 0 === Xk ? void 0 : Xk.categoryKey) && void 0 !== Ck ? Ck : null
    }

    function Jk(kk) {
      for (const Ck in kk) {
        var ek;
        const Xk = null === (ek = kk[Ck].bedwars) || void 0 === ek ? void 0 : ek.grid;
        if (Xk) return Xk
      }
      return null
    }

    function Pk(kk, ek) {
      const Ck = Jk(kk);
      return Ck ? "upright" === ek ? {
        ...ik,
        columns: Ck.uprightColumns,
        fullTiles: !0
      } : "phone" === ek ? {
        columns: Ck.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...wk,
        columns: Ck.columns
      } : "upright" === ek ? ik : wk
    }

    function xk(kk, ek) {
      return Jk(kk) ? ek.maxRows : Math.min(ek.maxRows, function(kk, ek) {
        let {
          columns: Ck
        } = ek, Xk = 1;
        for (const {
            categoryKey: Sk,
            tab: Tk
          }
          of uk(kk)) Vk(Tk) || (Xk = Math.max(Xk, yk(kk[Sk].items, Ck)));
        return Xk
      }(kk, ek))
    }

    function ck(kk, ek, Ck) {
      const Xk = new Map;
      for (const {
          categoryKey: Sk,
          tab: Tk
        }
        of uk(kk)) {
        if (Vk(Tk)) continue;
        const wk = kk[Sk].items,
          ik = Math.max(1, yk(wk, ek.columns, Uk(kk, Sk, Ck))),
          Gk = Rk(wk) ? ik : 0;
        Xk.set(`${ik}:${Gk}`, {
          rows: ik,
          chipRows: Gk
        })
      }
      return [...Xk.values()]
    }

    function Ak(kk, ek, Ck) {
      return `max(${[{rows:xk(kk,ek),chipRows:0},...ck(kk,ek,Ck)].map((kk=>{let{rows:ek,chipRows:Ck}=kk;return`
      $ {
        ek
      }*
      var (--bwTileH) + $ {
        Ck
      }*
      var (--bwChipH) + $ {
        ek - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function yk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Xk = null !== Ck && void 0 !== Ck ? Ck : Math.ceil(pk(kk).length / ek);
      return nk(kk).length > 0 ? Xk + 1 : Xk
    }

    function Uk(kk, ek, Ck) {
      var Xk;
      const Sk = Jk(kk);
      return "upright" === Ck && Sk && null !== (Xk = kk[ek].bedwars) && void 0 !== Xk && Xk.transposeUpright ? Sk.columns : null
    }

    function Rk(kk) {
      return Object.values(kk).some((kk => {
        var ek;
        return void 0 !== (null === (ek = kk.bedwars) || void 0 === ek ? void 0 : ek.chipIn)
      }))
    }

    function lk(kk, ek) {
      const Ck = kk.bedwars;
      return null !== Ck && void 0 !== Ck && Ck.lost ? "lost" : !1 === kk.canBuy || null !== Ck && void 0 !== Ck && Ck.tiers && Ck.tiers.owned >= Ck.tiers.total ? "done" : ek ? "buy" : "short"
    }

    function pk(kk) {
      return (0, Sk.m)(kk).filter((ek => {
        var Ck;
        return !(null !== (Ck = kk[ek].bedwars) && void 0 !== Ck && Ck.board)
      }))
    }

    function nk(kk) {
      const ek = [];
      for (const Sk of Xk.h)
        for (const Xk in kk) {
          var Ck;
          (null === (Ck = kk[Xk].bedwars) || void 0 === Ck ? void 0 : Ck.board) === Sk && ek.push({
            stat: Sk,
            itemKey: Xk
          })
        }
      return ek
    }
    const fk = ["quickBuy", "luckyBlocks"];

    function Zk(kk) {
      return null !== kk && fk.includes(kk)
    }

    function ak(kk) {
      var ek;
      return null !== (ek = Qk(kk, Zk)) && void 0 !== ek ? ek : Qk(kk, (kk => "upgrades" === kk))
    }

    function qk(kk, ek) {
      const Ck = Qk(kk, Zk);
      return null !== Ck && Object.values(kk[Ck].items).some(ek)
    }

    function bk(kk, ek) {
      return dk(kk) ? {
        opens: ak(kk),
        goldDot: qk(kk, ek)
      } : null
    }
  },
  40052: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => xk
    });
    Ck(40054);
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(40045);

    function ik(kk, ek) {
      return Math.max(1, Math.round(kk * ek))
    }

    function Gk(kk, ek) {
      const Ck = ek * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Xk = function(kk, ek) {
          if (kk.lines) return ik(kk.lineThickness, ek) % 2;
          if (kk.dot) return ik(kk.dotSize, ek) % 2;
          return Vk(kk, ek) % 2
        }(kk, ek),
        Sk = Yk(kk.lineThickness * Ck, Xk),
        Tk = ik(kk.lineLength, Ck),
        wk = Math.round(kk.gap * Ck),
        Gk = kk.outline > 0 ? ik(kk.outline, Ck) : 0,
        uk = [];
      if (kk.lines && (uk.push({
          x: Sk + wk,
          y: 0,
          w: Tk,
          h: Sk,
          arm: "right"
        }), uk.push({
          x: -wk - Tk,
          y: 0,
          w: Tk,
          h: Sk,
          arm: "left"
        }), uk.push({
          x: 0,
          y: Sk + wk,
          w: Sk,
          h: Tk,
          arm: "down"
        }), kk.tStyle || uk.push({
          x: 0,
          y: -wk - Tk,
          w: Sk,
          h: Tk,
          arm: "up"
        }), 0 === wk && uk.push({
          x: 0,
          y: 0,
          w: Sk,
          h: Sk
        })), kk.dot) {
        const ek = Yk(kk.dotSize * Ck, Xk),
          Tk = kk.lines && 0 === wk && kk.dotSize > kk.lineThickness ? Math.max(ek, Sk + 2) : ek,
          ik = (Sk - Tk) / 2;
        uk.push({
          x: ik,
          y: ik,
          w: Tk,
          h: Tk
        })
      }
      const Kk = uk.map((kk => ({
        ...kk,
        x: kk.x - Gk,
        y: kk.y - Gk,
        w: kk.w + 2 * Gk,
        h: kk.h + 2 * Gk
      })));
      let Qk = null,
        Jk = null;
      if (kk.circle) {
        const ek = ik(kk.circleThickness, Ck),
          Tk = function(kk, ek) {
            return kk + (kk % 2 === ek ? 0 : 1)
          }(Vk(kk, Ck), Xk),
          wk = (Sk - Tk) / 2;
        Qk = dk(wk, Tk, ek), Gk > 0 && (Jk = dk(wk - Gk, Tk + 2 * Gk, ek + 2 * Gk))
      }
      return {
        cell: Sk,
        fills: uk,
        outlines: Gk > 0 ? Kk : [],
        ring: Qk,
        ringOutline: Jk
      }
    }

    function Vk(kk, ek) {
      return Math.round(kk.circleRadius * ek * 2 + ik(kk.circleThickness, ek))
    }

    function Yk(kk, ek) {
      return Math.max(2 - ek, 2 * Math.round((kk - ek) / 2) + ek)
    }

    function dk(kk, ek, Ck) {
      const Xk = 2 * Ck >= ek - 1;
      return {
        x: kk,
        y: kk,
        size: ek,
        border: Math.min(Ck, Math.floor(ek / 2)),
        filled: Xk
      }
    }
    var uk = Ck(1402);
    const Kk = 1.4,
      Qk = .999,
      Jk = .001;

    function Pk(kk) {
      return String(kk ? Qk : Jk)
    }

    function xk(kk) {
      return "classic" === kk.settings.style ? (0, uk.jsx)(yk, {
        ...kk
      }) : (0, uk.jsx)(Zk, {
        ...kk
      })
    }
    const ck = .125;

    function Ak(kk, ek) {
      const Ck = {};
      if (kk.color !== wk.e.color && (Ck.color = (0, wk.k)(kk.color)), kk.opacity !== wk.e.opacity && (Ck.opacity = kk.opacity / 100), kk.outline !== wk.e.outline || kk.outlineColor !== wk.e.outlineColor) {
        const ek = kk.outline,
          Xk = (0, wk.k)(kk.outlineColor);
        Ck.textShadow = ek > 0 ? `-${ek}px 0 ${Xk}, 0 ${ek}px ${Xk}, ${ek}px 0 ${Xk}, 0 -${ek}px ${Xk}` : "none"
      }
      if (kk.size !== wk.e.size) {
        const Xk = kk.size / 100;
        Ck.fontSize = ek ? `calc(max(1.3rem, 18px) * ${Xk})` : `calc(1.3rem * ${Xk})`, Ck.marginTop = `-${ck}em`, Ck.transformOrigin = `50% calc(50% + ${ck}em)`
      }
      return Ck
    }

    function yk(kk) {
      let {
        settings: ek,
        touch: Ck,
        inPreview: Xk,
        inEditor: wk,
        pressed: ik = !1,
        pressRef: Gk
      } = kk;
      const Vk = (0, Tk.useRef)(null),
        Yk = (0, Tk.useRef)(null),
        dk = void 0 !== Gk && ek.growOnClick;
      (0, Tk.useLayoutEffect)((() => {
        if (Gk && dk) return Gk.current = kk => {
          Vk.current && Yk.current && (Vk.current.style.opacity = Pk(!kk), Yk.current.style.opacity = Pk(kk))
        }, () => {
          Gk.current = null
        }
      }), [Gk, dk]);
      const Qk = kk => (0, uk.jsx)("div", {
        className: Sk()("Crosshair", {
          Touch: Ck,
          CrosshairInPreview: Xk,
          CrosshairInEditor: wk || Xk
        }),
        style: {
          transform: kk ? `scale(${Kk})` : "scale(1)",
          ...Ak(ek, Ck)
        },
        children: "+"
      });
      return dk ? (0, uk.jsxs)(uk.Fragment, {
        children: [(0, uk.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Vk,
          style: {
            opacity: Pk(!ik)
          },
          children: Qk(!1)
        }), (0, uk.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Yk,
          style: {
            opacity: Pk(ik)
          },
          children: Qk(!0)
        })]
      }) : Qk(ik && ek.growOnClick)
    }

    function Uk(kk, ek) {
      return kk / ek + "px"
    }

    function Rk(kk, ek, Ck, Xk) {
      return {
        ...nk(kk, ek, Ck),
        width: Uk(kk.w, Ck),
        height: Uk(kk.h, Ck),
        background: Xk
      }
    }

    function lk(kk, ek, Ck) {
      return {
        left: Uk(kk.x, ek),
        top: Uk(kk.y, ek),
        width: Uk(kk.size, ek),
        height: Uk(kk.size, ek),
        borderWidth: Uk(kk.border, ek),
        borderColor: Ck,
        background: kk.filled ? Ck : void 0
      }
    }
    const pk = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function nk(kk, ek, Ck) {
      const [Xk, Sk] = kk.arm ? pk[kk.arm] : [0, 0], Tk = Math.round(ek * Ck);
      return {
        left: Uk(kk.x + Xk * Tk, Ck),
        top: Uk(kk.y + Sk * Tk, Ck)
      }
    }

    function fk(kk) {
      return kk.arm ? {
        "data-arm": kk.arm,
        "data-x": kk.x,
        "data-y": kk.y
      } : {}
    }

    function Zk(kk) {
      let {
        settings: ek,
        inPreview: Ck,
        inEditor: Xk,
        pressed: ik = !1,
        spread: Vk,
        spreadRef: Yk
      } = kk;
      const dk = (0, Tk.useRef)(null),
        {
          box: Qk,
          dpr: Jk
        } = function(kk) {
          const [ek, Ck] = (0, Tk.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Tk.useLayoutEffect)((() => {
            const ek = kk.current;
            if (!ek) return;
            const Xk = () => {
              const kk = ek.getBoundingClientRect(),
                Xk = window.devicePixelRatio || 1;
              Ck((ek => ek.dpr === Xk && ek.box.left === kk.left && ek.box.top === kk.top && ek.box.width === kk.width && ek.box.height === kk.height ? ek : {
                box: {
                  left: kk.left,
                  top: kk.top,
                  width: kk.width,
                  height: kk.height
                },
                dpr: Xk
              }))
            };
            Xk();
            const Sk = new ResizeObserver(Xk);
            return Sk.observe(ek), window.addEventListener("resize", Xk), window.addEventListener("scroll", Xk, !0), () => {
              Sk.disconnect(), window.removeEventListener("resize", Xk), window.removeEventListener("scroll", Xk, !0)
            }
          }), [kk]), ek
        }(dk),
        Pk = (0, Tk.useRef)(Jk);
      Pk.current = Jk;
      const xk = Gk(ek, Jk, ik && ek.growOnClick ? Kk : 1),
        ck = function(kk, ek, Ck) {
          const Xk = Math.round((kk.left + kk.width / 2) * Ck - ek / 2),
            Sk = Math.round((kk.top + kk.height / 2) * Ck - ek / 2);
          return {
            x: Xk / Ck - kk.left,
            y: Sk / Ck - kk.top
          }
        }(Qk, xk.cell, Jk),
        Ak = (0, wk.k)(ek.color),
        yk = (0, wk.k)(ek.outlineColor),
        Uk = (0, Tk.useRef)(0);
      (0, Tk.useLayoutEffect)((() => {
        if (Yk) return Yk.current = kk => {
          var ek;
          Uk.current = kk, null === (ek = dk.current) || void 0 === ek || ek.querySelectorAll("[data-arm]").forEach((ek => {
            Object.assign(ek.style, nk(function(kk) {
              return {
                x: Number(kk.dataset.x),
                y: Number(kk.dataset.y),
                arm: kk.dataset.arm
              }
            }(ek), kk, Pk.current))
          }))
        }, () => {
          Yk.current = null
        }
      }), [Yk]);
      const pk = null !== Vk && void 0 !== Vk ? Vk : Uk.current;
      return (0, uk.jsx)("div", {
        ref: dk,
        className: Sk()("CrosshairShapes", {
          CrosshairInPreview: Ck,
          CrosshairInEditor: Xk || Ck,
          CrosshairSpreads: void 0 !== Yk
        }),
        children: (0, uk.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ck.x,
            top: ck.y,
            opacity: ek.opacity / 100
          },
          children: (0, uk.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [xk.ringOutline && (0, uk.jsx)("div", {
              className: "CrosshairRing",
              style: lk(xk.ringOutline, Jk, yk)
            }), xk.outlines.map(((kk, ek) => (0, uk.jsx)("div", {
              className: "CrosshairPart",
              ...fk(kk),
              style: Rk(kk, pk, Jk, yk)
            }, `o${ek}`))), xk.ring && (0, uk.jsx)("div", {
              className: "CrosshairRing",
              style: lk(xk.ring, Jk, Ak)
            }), xk.fills.map(((kk, ek) => (0, uk.jsx)("div", {
              className: "CrosshairPart",
              ...fk(kk),
              style: Rk(kk, pk, Jk, Ak)
            }, `f${ek}`)))]
          })
        })
      })
    }
  },
  40057: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk,
      f: () => Pk,
      i: () => Jk
    });
    var Xk = Ck(40045);
    const Sk = "XH1-",
      Tk = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      wk = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      ik = ["color", "outlineColor"],
      Gk = 1 + 3 * ik.length + wk.length + 1,
      Vk = Math.ceil(8 * Gk / Math.log2(62)),
      Yk = Sk.length + Vk;

    function dk(kk) {
      let ek = 90;
      for (const Ck of kk) ek = 31 * ek + Ck & 255;
      return ek
    }
    const uk = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Kk = BigInt(uk.length);

    function Qk(kk, ek) {
      let Ck = 0n;
      for (const Sk of kk) {
        const kk = uk.indexOf(Sk);
        if (kk < 0) return null;
        Ck = Ck * Kk + BigInt(kk)
      }
      if (Ck >> BigInt(8 * ek) !== 0n) return null;
      const Xk = [];
      for (let Sk = 0; Sk < ek; Sk++) Xk.unshift(Number(0xffn & Ck)), Ck >>= 8n;
      return Xk
    }

    function Jk(kk) {
      let ek = "shapes" === kk.style ? 1 : 0;
      Tk.forEach(((Ck, Xk) => {
        kk[Ck] && (ek |= 1 << Xk + 1)
      }));
      const Ck = [ek];
      for (const Sk of ik) {
        const ek = (0, Xk.i)(Sk, kk[Sk]);
        Ck.push(ek >> 16 & 255, ek >> 8 & 255, 255 & ek)
      }
      for (const Sk of wk) {
        const {
          min: ek,
          step: Tk
        } = Xk.c[Sk];
        Ck.push(Math.round(((0, Xk.i)(Sk, kk[Sk]) - ek) / Tk))
      }
      return Ck.push(dk(Ck)), Sk + function(kk, ek) {
        let Ck = 0n;
        for (const Sk of kk) Ck = Ck << 8n | BigInt(Sk);
        let Xk = "";
        for (let Sk = 0; Sk < ek; Sk++) Xk = uk[Number(Ck % Kk)] + Xk, Ck /= Kk;
        return Xk
      }(Ck, Vk)
    }

    function Pk(kk) {
      for (const ek of kk.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Vk}})`, "gi"))) {
        const kk = xk(Qk(ek[1], Gk));
        if (kk) return kk
      }
      return null
    }

    function xk(kk) {
      if (!kk || kk.length !== Gk || dk(kk.slice(0, -1)) !== kk[kk.length - 1]) return null;
      const ek = kk[0],
        Ck = {
          ...Xk.e,
          style: 1 & ek ? "shapes" : "classic"
        };
      Tk.forEach(((kk, Xk) => {
        Ck[kk] = 0 !== (ek & 1 << Xk + 1)
      }));
      let Sk = 1;
      for (const Xk of ik) Ck[Xk] = kk[Sk] << 16 | kk[Sk + 1] << 8 | kk[Sk + 2], Sk += 3;
      for (const Tk of wk) {
        const {
          min: ek,
          step: wk
        } = Xk.c[Tk];
        Ck[Tk] = (0, Xk.i)(Tk, ek + kk[Sk] * wk), Sk++
      }
      return Ck
    }
  },
  40045: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      e: () => Sk,
      i: () => Tk,
      k: () => Vk,
      n: () => Gk,
      q: () => Yk,
      s: () => ik,
      u: () => wk
    });
    const Xk = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      Sk = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function Tk(kk, ek) {
      var Ck;
      const {
        min: Tk,
        max: wk,
        step: ik
      } = Xk[kk];
      if (!Number.isFinite(ek)) return Sk[kk];
      const Gk = (null !== (Ck = String(ik).split(".")[1]) && void 0 !== Ck ? Ck : "").length,
        Vk = Number((Math.round(ek / ik) * ik).toFixed(Gk));
      return Math.min(wk, Math.max(Tk, Vk))
    }

    function wk(kk, ek, Ck) {
      const Xk = "number" === typeof Ck ? Tk(ek, Ck) : Ck;
      return {
        ...kk,
        [ek]: Xk
      }
    }

    function ik(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Sk).every((Xk => Ck.includes(Xk) || kk[Xk] === ek[Xk]))
    }

    function Gk(kk) {
      return ik(kk, Sk)
    }

    function Vk(kk) {
      return `#${kk.toString(16).padStart(6,"0")}`
    }

    function Yk(kk) {
      const ek = /^#?([0-9a-f]{6})$/i.exec(kk.trim());
      return ek ? parseInt(ek[1], 16) : null
    }
  },
  40066: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk,
      e: () => dk,
      i: () => uk,
      l: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(34),
      Tk = Ck(40057),
      wk = Ck(40045);
    const ik = "crosshairCode";
    let Gk = null;
    const Vk = new Set;

    function Yk() {
      if (null === Gk) {
        var kk;
        const ek = Sk.f.getItem(ik);
        Gk = null !== (kk = "string" === typeof ek ? (0, Tk.f)(ek) : null) && void 0 !== kk ? kk : wk.e
      }
      return Gk
    }

    function dk(kk) {
      Gk = kk, (0, wk.n)(kk) ? Sk.f.removeItem(ik) : Sk.f.setItem(ik, (0, Tk.i)(kk));
      for (const ek of Vk) ek()
    }

    function uk(kk) {
      return Vk.add(kk), () => {
        Vk.delete(kk)
      }
    }

    function Kk() {
      const [kk, ek] = (0, Xk.useState)(Yk);
      return (0, Xk.useEffect)((() => {
        const kk = () => {
          ek(Yk())
        };
        return kk(), uk(kk)
      }), []), kk
    }
  },
  40006: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return ek || "hotbar" !== kk
    }

    function Sk(kk, ek) {
      const Ck = kk.hudInfoPosition;
      return null !== Ck && Xk(Ck, ek) ? Ck : "bottomLeft"
    }
    Ck.d(ek, {
      b: () => Xk,
      f: () => Sk
    })
  },
  39881: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      f: () => ik,
      h: () => Tk,
      l: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(83);
    const Tk = (0, Xk.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      wk = (0, Xk.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function ik(kk) {
      let {
        children: ek
      } = kk;
      const Ck = (0, Xk.useContext)(Tk).page;
      return null === Ck ? null : (0, Sk.createPortal)(ek, Ck)
    }

    function Gk(kk) {
      const ek = (0, Xk.useContext)(wk);
      (0, Xk.useLayoutEffect)((() => {
        if (kk) return ek((kk => kk + 1)), () => {
          ek((kk => kk - 1))
        }
      }), [kk, ek])
    }
  },
  39894: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk
    });
    var Xk = Ck(1917),
      Sk = Ck(1402);

    function Tk(kk) {
      let {
        icon: ek
      } = kk;
      return "string" === typeof ek ? (0, Sk.jsx)(Xk.c, {
        name: ek
      }) : (0, Sk.jsx)(ek, {})
    }
  },
  11266: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      f: () => dk
    });
    var Xk = Ck(62);
    const Sk = "data-tab-swipe-ignore",
      Tk = {
        [Sk]: ""
      },
      wk = 60,
      ik = 2.5,
      Gk = 700,
      Vk = 24,
      Yk = `input, textarea, select, [contenteditable], [${Sk}]`;

    function dk(kk, ek, Ck) {
      const Sk = (0, Xk.useRef)(Ck);
      Sk.current = Ck, (0, Xk.useEffect)((() => {
        const Ck = kk.current;
        if (!ek || null === Ck) return;
        let Xk = null;
        const Tk = kk => {
            Xk = null;
            const ek = kk.touches[0];
            1 !== kk.touches.length || !(kk.target instanceof Element) || ek.clientX < Vk || ek.clientX > window.innerWidth - Vk || null !== kk.target.closest(Yk) || (Xk = {
              x: ek.clientX,
              y: ek.clientY,
              time: kk.timeStamp,
              target: kk.target
            })
          },
          dk = kk => {
            const ek = Xk;
            if (Xk = null, null === ek || kk.touches.length > 0 || kk.timeStamp - ek.time > Gk) return;
            const Tk = kk.changedTouches[0],
              Vk = Tk.clientX - ek.x,
              Yk = Tk.clientY - ek.y;
            Math.abs(Vk) >= wk && Math.abs(Vk) >= ik * Math.abs(Yk) && ! function(kk, ek) {
              for (let Ck = kk; null !== Ck && Ck !== ek; Ck = Ck.parentElement)
                if (Ck.scrollWidth > Ck.clientWidth + 1) {
                  const kk = getComputedStyle(Ck).overflowX;
                  if ("auto" === kk || "scroll" === kk) return !0
                } return !1
            }(ek.target, Ck) && Sk.current(Vk < 0 ? 1 : -1)
          },
          uk = () => {
            Xk = null
          };
        return Ck.addEventListener("touchstart", Tk, {
          passive: !0
        }), Ck.addEventListener("touchend", dk, {
          passive: !0
        }), Ck.addEventListener("touchcancel", uk, {
          passive: !0
        }), () => {
          Ck.removeEventListener("touchstart", Tk), Ck.removeEventListener("touchend", dk), Ck.removeEventListener("touchcancel", uk)
        }
      }), [kk, ek])
    }
  },
  39991: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      g: () => Xk
    });
    const Xk = "image/jpeg",
      Sk = "jpg"
  },
  4e4: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk,
      f: () => Vk,
      i: () => Yk
    });
    var Xk = Ck(2421),
      Sk = Ck(6832),
      Tk = Ck(116),
      wk = Ck(2504),
      ik = Ck(39991);

    function Gk() {
      return !(0, Tk.isMobileApp)() || Xk.appBridge.supports("photos")
    }
    async function Vk(kk) {
      var ek, Ck;
      if ((0, Tk.isMobileApp)()) {
        const {
          saved: ek
        } = await Xk.appBridge.request("photos.save", {
          data: await (0, Sk.g)(kk),
          mimeType: ik.g
        });
        return ek ? "saved" : "denied"
      }
      return (0, Tk.isIOS)() && null !== (ek = (Ck = navigator).canShare) && void 0 !== ek && ek.call(Ck, {
        files: [kk]
      }) ? Yk(kk) : ((0, wk.c)(kk, kk.name), "saved")
    }
    async function Yk(kk) {
      try {
        return await navigator.share({
          files: [kk]
        }), "shared"
      } catch (ek) {
        if (ek instanceof DOMException && "AbortError" === ek.name) return "ik";
        if (ek instanceof DOMException && "NotAllowedError" === ek.name) return "needsTap";
        throw ek
      }
    }
  },
  39985: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Qk,
      i: () => Jk,
      l: () => Pk,
      m: () => xk
    });
    var Xk = Ck(21),
      Sk = Ck(39917),
      Tk = Ck(2251),
      wk = Ck(13770);
    const ik = 64,
      Gk = 8;
    async function Vk(kk) {
      try {
        const ek = await createImageBitmap(kk, {
          resizeWidth: ik,
          resizeHeight: ik,
          resizeQuality: "high"
        });
        try {
          const kk = document.createElement("canvas");
          kk.width = ik, kk.height = ik;
          const Ck = kk.getContext("2d", {
            willReadFrequently: !0
          });
          return Ck.drawImage(ek, 0, 0, ik, ik),
            function(kk) {
              for (let ek = 0; ek < kk.length; ek += 4)
                if (kk[ek] > Gk || kk[ek + 1] > Gk || kk[ek + 2] > Gk) return !1;
              return !0
            }(Ck.getImageData(0, 0, ik, ik).data)
        } finally {
          ek.close()
        }
      } catch (ek) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", ek), !1
      }
    }
    var Yk = Ck(39991);
    const dk = 8294400,
      uk = .92,
      Kk = 3;
    class Qk extends Error {
      constructor(kk) {
        super(`The photo came out blank ${kk} times`), this.name = "BlankPhotoError"
      }
    }

    function Jk() {
      (0, Tk.i)(), Xk.b.set({
        screenshotMode: !0
      })
    }

    function Pk() {
      Xk.b.set({
        screenshotMode: !1
      })
    }
    async function xk() {
      const kk = performance.now(),
        ek = await async function(kk, ek) {
          let Ck = 0;
          for (; Ck < Kk;) {
            let Sk;
            try {
              Sk = await kk()
            } catch (Xk) {
              if (0 === Ck) throw Xk;
              return {
                outcome: "failed",
                error: Xk,
                blanks: Ck
              }
            }
            if (!await ek(Sk)) return {
              outcome: "saved",
              blob: Sk,
              blanks: Ck
            };
            Ck++
          }
          return {
            outcome: "refused",
            blanks: Ck
          }
        }((async () => {
          const {
            width: kk,
            height: ek,
            scale: Ck
          } = function(kk, ek, Ck) {
            const Xk = Math.max(1, kk),
              Sk = Math.max(1, ek),
              Tk = Math.min(Math.max(1, Ck), Math.sqrt(dk / (Xk * Sk)));
            return {
              width: Math.round(Xk * Tk),
              height: Math.round(Sk * Tk),
              scale: Tk
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Sk.devTools.capturePhoto(kk, ek, {
            scale: Ck,
            type: Yk.g,
            quality: uk
          })).blob
        }), Vk);
      if (ek.blanks > 0) {
        const Xk = (0, wk.e)();
        Ck.e(355).then((() => Ck(45315))).then((Ck => {
          let {
            reportBlankPhoto: Sk
          } = Ck;
          Sk(ek.blanks, ek.outcome, kk, Xk)
        })).catch((kk => {
          console.warn("Screenshot mode: couldn't report a blank photo", kk)
        }))
      }
      switch (ek.outcome) {
        case "saved":
          return new File([ek.blob], function(kk) {
            const ek = kk => String(kk).padStart(2, "0"),
              Ck = `${kk.getFullYear()}${ek(kk.getMonth()+1)}${ek(kk.getDate())}`,
              Xk = `${ek(kk.getHours())}${ek(kk.getMinutes())}${ek(kk.getSeconds())}`;
            return `bloxd-${Ck}-${Xk}.${Yk.e}`
          }(new Date), {
            type: Yk.g
          });
        case "refused":
          throw new Qk(ek.blanks);
        case "failed":
          throw ek.error
      }
    }
  },
  40121: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      d: () => Tk,
      h: () => Sk,
      l: () => Gk,
      m: () => wk
    });
    var Xk = Ck(435);

    function Sk(kk, ek) {
      return !(0, Xk.L)(ek) && !(0, Xk.L)(kk) && ek in kk
    }

    function Tk(kk, ek, Ck) {
      var Sk, Tk;
      return (isNaN(Ck) || (0, Xk.L)(ek.currency) || !(0, Xk.L)(kk) && ek.currency in kk && Ck <= kk[ek.currency].amount) && (null === (Sk = ek.canBuy) || void 0 === Sk || Sk) && !(null !== (Tk = ek.hidden) && void 0 !== Tk && Tk)
    }

    function wk(kk) {
      return kk ? Object.keys(kk).sort(((ek, Ck) => {
        var Xk, Sk, Tk, wk;
        const ik = (null !== (Xk = null === (Sk = kk[Ck]) || void 0 === Sk ? void 0 : Sk.sortPriority) && void 0 !== Xk ? Xk : 0) - (null !== (Tk = null === (wk = kk[ek]) || void 0 === wk ? void 0 : wk.sortPriority) && void 0 !== Tk ? Tk : 0);
        return 0 !== ik ? ik : ek.localeCompare(Ck)
      })) : []
    }
    const ik = 3e3,
      Gk = "openShopOnCategory"
  },
  39980: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      h: () => uk,
      j: () => Yk,
      k: () => Qk
    });
    var Xk = Ck(62),
      Sk = Ck(6262),
      Tk = Ck(21),
      wk = Ck(2756),
      ik = Ck(1797),
      Gk = Ck(1843),
      Vk = Ck(1994);

    function Yk() {
      const [kk, ek] = (0, Xk.useState)(ik.w);
      return (0, Xk.useEffect)((() => {
        const kk = () => {
          ek((0, ik.w)())
        };
        return kk(), (0, Gk.e)(kk)
      }), []), kk
    }

    function dk() {
      return null === (0, ik.w)() && Tk.b.get("clientEscMenuOptions").showChat
    }

    function uk() {
      return (0, Tk.r)(["clientEscMenuOptions"]), Yk(), dk()
    }

    function Kk(kk) {
      wk.gameBridge.send("setServerCookie", {
        key: Sk.c,
        value: String(kk)
      })
    }

    function Qk() {
      const kk = !uk();
      (0, Xk.useEffect)((() => {
        Kk(kk)
      }), [kk]), (0, Vk.h)("gameConnectionResumed", (() => {
        Kk(kk)
      }))
    }
  },
  40326: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      e: () => ik
    });
    var Xk = Ck(62),
      Sk = Ck(8358),
      Tk = Ck(116),
      wk = Ck(2816);

    function ik(kk, ek, Ck, wk) {
      (0, Xk.useEffect)((() => {
        var Xk;
        const ik = (0, Sk.b)();
        if (!ek || null === ik || (0, Tk.isMobileApp)()) return;
        const Gk = null === (Xk = kk.current) || void 0 === Xk ? void 0 : Xk.querySelector(Ck);
        return Gk ? ik(Gk, wk) : void 0
      }), [kk, ek, Ck, wk])
    }

    function Gk(kk) {
      const ek = (0, Xk.useRef)(null);
      return ik(ek, kk, ".InvenBody", (0, wk.h)("inventory", (kk => null !== kk.chest)) ? "chest" : "inventory"), ek
    }
  },
  13559: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      c: () => Xk
    });
    const Xk = "controllerOpenKeyboard",
      Sk = "controllerKeyboardVisible"
  },
  13700: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => xk,
      h: () => Uk,
      i: () => yk,
      l: () => Ak,
      o: () => Rk,
      s: () => lk
    });
    var Xk = Ck(156),
      Sk = Ck(62),
      Tk = Ck(1994),
      wk = Ck(1510),
      ik = Ck(26),
      Gk = Ck(34),
      Vk = Ck(13692);
    const Yk = "quickChatPhrases",
      dk = "quickChatCustomPhrasesChanged",
      uk = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Kk = kk => {
        if ("string" !== typeof kk) return null;
        const ek = kk.trim().slice(0, Xk.Gc).trim();
        return "" === ek || ek.startsWith("/") ? null : ek
      },
      Qk = kk => {
        const ek = {};
        if (!Array.isArray(kk)) return ek;
        for (const Ck of kk) {
          if (!Array.isArray(Ck)) continue;
          const kk = Vk.f.find((kk => uk[kk] === Ck[0])),
            Xk = Kk(Ck[1]);
          void 0 !== kk && null !== Xk && (ek[kk] = Xk)
        }
        return ek
      };
    let Jk = Qk(Gk.f.getItem(Yk));
    const Pk = () => {
      Jk = Qk(Gk.f.getItem(Yk))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (kk => {
      kk.key !== Gk.f.userKeyToStorageKey(Yk) && null !== kk.key || (Pk(), ik.k.Xd(dk, Jk))
    }));
    const xk = () => Jk,
      ck = kk => {
        Jk = kk;
        const ek = (kk => Vk.f.flatMap((ek => {
          const Ck = kk[ek];
          return void 0 === Ck ? [] : [
            [uk[ek], Ck]
          ]
        })))(kk);
        0 === ek.length ? Gk.f.removeItem(Yk) : Gk.f.setItem(Yk, ek), ik.k.Xd(dk, kk)
      },
      Ak = (kk, ek, Ck) => {
        const Xk = Kk(ek),
          Sk = {
            ...Jk
          };
        null === Xk || Xk === Ck ? delete Sk[kk] : Sk[kk] = Xk, Sk[kk] !== Jk[kk] && ck(Sk)
      },
      yk = kk => {
        if (void 0 !== Jk[kk]) {
          const ek = {
            ...Jk
          };
          delete ek[kk], ck(ek)
        }
      },
      Uk = () => {
        Object.keys(Jk).length > 0 && ck({})
      },
      Rk = () => (0, Tk.i)(dk, Jk),
      lk = () => {
        const {
          t: kk
        } = (0, wk.D)(), ek = Rk();
        return (0, Sk.useMemo)((() => Vk.f.map((Ck => {
          var Xk;
          return null !== (Xk = ek[Ck]) && void 0 !== Xk ? Xk : kk(Ck)
        }))), [kk, ek])
      }
  },
  13692: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => Xk,
      g: () => Sk
    });
    const Xk = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Sk = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(kk) {
          return !(kk - this.lastSendMs < 2e3) && (this.lastSendMs = kk, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Tk = (kk, ek, Ck) => {
        if (!kk.startsWith("/")) return [];
        const Xk = [];
        for (let Sk = ek.length - 1; Sk >= 0 && Xk.length < Ck; Sk--) {
          const Ck = ek[Sk].trim();
          Ck.startsWith(kk) && Ck !== kk && !Xk.includes(Ck) && Xk.push(Ck)
        }
        return Xk
      }
  },
  13799: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk
    });
    var Xk = Ck(21),
      Sk = Ck(3187),
      Tk = Ck(1874),
      wk = Ck(1935),
      ik = Ck(7372);
    const Gk = async () => {
      if ((0, wk.m)()) {
        if (!0 !== await Tk.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== Xk.b.get("gameState")) return
      }
      const kk = await (0, ik.c)();
      "stay" !== kk && "inGame" === Xk.b.get("gameState") && ("save" === kk && (0, ik.g)(), (0, Sk.f)())
    }
  },
  8358: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      c: () => Sk
    });
    let Xk = null;

    function Sk(kk) {
      Xk = kk
    }

    function Tk() {
      return Xk
    }
  },
  39924: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk
    });
    const Xk = new Set(["chunkBorders"])
  },
  39917: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      coreDevTools: () => Sk,
      devTools: () => Tk
    });
    var Xk = Ck(1635);
    const Sk = {
      tools: Ck(39924).e,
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
    const Tk = new class {
      constructor() {
        this.host = Sk
      }
      setHost(kk) {
        this.host = null !== kk && void 0 !== kk ? kk : Sk
      }
      supports(kk) {
        return this.host.tools.has(kk)
      }
      downloadScene(kk, ek) {
        return this.host.downloadScene(kk, ek)
      }
      setAmbientLightIntensity(kk) {
        return this.host.setAmbientLightIntensity(kk)
      }
      capturePhoto(kk, ek, Ck) {
        return this.host.capturePhoto(kk, ek, Ck)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Xk.mb)((() => {
      Tk.setHost(Sk)
    }))
  },
  40195: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      e: () => Vk
    });
    var Xk = Ck(2116),
      Sk = Ck(5027);

    function Tk(kk) {
      var ek;
      return {
        ...Sk.d.store,
        yaw: Sk.d.store.yaw + (null !== (ek = Xk.b[kk].previewYaw) && void 0 !== ek ? ek : 0)
      }
    }

    function wk(kk, ek) {
      kk instanceof Promise ? kk.then(ek).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : ek(kk)
    }
    class ik {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, wk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var ek;
        this.view = kk, null === (ek = this.opened) || void 0 === ek || ek.show(kk)
      }
      resize(kk, ek) {
        var Ck;
        this.size = {
          width: kk,
          height: ek
        }, null === (Ck = this.opened) || void 0 === Ck || Ck.resize(kk, ek)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class Gk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), wk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [ek, Ck] of this.cosmetics) kk.setCosmetic(ek, Ck);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, ek;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, ek) {
        var Ck;
        this.cosmetics.set(kk, ek), null === (Ck = this.opened) || void 0 === Ck || Ck.setCosmetic(kk, ek)
      }
      setNametag(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setNametag(kk)
      }
      playEmote(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.playEmote(kk)
      }
      setArmour(kk) {
        var ek;
        this.armour = kk, null === (ek = this.opened) || void 0 === ek || ek.setArmour(kk)
      }
      showScene(kk) {
        var ek;
        this.sceneShown = kk, null === (ek = this.opened) || void 0 === ek || ek.showScene(kk)
      }
      setParked(kk) {
        var ek;
        this.parked = kk, null === (ek = this.opened) || void 0 === ek || ek.setParked(kk)
      }
      setStill(kk) {
        var ek;
        this.still = kk, null === (ek = this.opened) || void 0 === ek || ek.setStill(kk)
      }
      setOrbit(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setZoom(kk)
      }
      async untilDrawn(kk) {
        var ek;
        await this.ready, await (null === (ek = this.opened) || void 0 === ek ? void 0 : ek.untilDrawn(kk))
      }
      async untilShown() {
        var kk, ek;
        await this.ready, await (null === (kk = this.opened) || void 0 === kk || null === (ek = kk.untilShown) || void 0 === ek ? void 0 : ek.call(kk))
      }
      lastShown() {
        var kk, ek;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.lastShown()) && void 0 !== kk ? kk : null
      }
      drawWaitState() {
        var kk, ek, Ck;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (ek = (Ck = this.opened).drawWaitState) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, ek, Ck;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek || null === (Ck = ek.cantDraw) || void 0 === Ck ? void 0 : Ck.call(ek)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        this.size = Ck, null === (kk = this.opened) || void 0 === kk || kk.resize(...Ck)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const Vk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new ik(this.current().openMob(kk))
      }
      openPet(kk) {
        return new ik(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new ik(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      openCharacter(kk, ek) {
        return new Gk(this.current().openCharacter(kk, ek))
      }
    }
  },
  40190: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk.b,
      f: () => Tk,
      h: () => Xk.e
    });
    var Xk = Ck(40195);
    class Sk {
      constructor() {
        this.client = "wasm"
      }
      open(kk) {
        return Ck.e(234).then((() => Ck(13898))).then((kk => kk.loadWasmPreviews())).then((() => {
          const ek = Xk.e.hostNow();
          if (ek === this) throw new Error("the wasm client's previews set no host");
          return kk(ek)
        }))
      }
      openMob(kk) {
        return this.open((ek => ek.openMob(kk)))
      }
      openPet(kk) {
        return this.open((ek => ek.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((ek => ek.openMobLineup(kk)))
      }
      openCharacter(kk, ek) {
        return this.open((Ck => Ck.openCharacter(kk, ek)))
      }
    }

    function Tk(kk) {
      return Xk.e.openMobLineup(kk)
    }
    Xk.e.setDefaultHost((() => new Sk))
  },
  40108: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      d: () => Tk
    });
    const Xk = new Map;

    function Sk(kk) {
      var ek;
      return null === kk ? null : null !== (ek = Xk.get(kk)) && void 0 !== ek ? ek : null
    }

    function Tk(kk, ek) {
      return Xk.set(kk, ek), () => {
        Xk.get(kk) === ek && Xk.delete(kk)
      }
    }
  },
  13848: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      h: () => Gk
    });
    var Xk = Ck(21),
      Sk = Ck(1808),
      Tk = Ck(116);
    const wk = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function ik() {
      return (0, Tk.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Gk = new class {
      constructor(kk) {
        this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(kk, ek) {
        var Ck;
        if (!this.deps.enabled()) return;
        const Xk = wk[kk],
          Sk = null !== ek && void 0 !== ek ? ek : Xk.pattern;
        if (null === Sk) return void console.warn("No vibration pattern for", kk);
        const Tk = this.deps.now();
        Tk - this.lastAnyAt < 40 && Xk.priority < this.playingPriority || Tk - (null !== (Ck = this.lastAt.get(kk)) && void 0 !== Ck ? Ck : -1 / 0) < Xk.minGapMs || Tk < this.playingUntil && Xk.priority < this.playingPriority || (this.lastAt.set(kk, Tk), this.lastAnyAt = Tk, this.playingUntil = Tk + Sk.reduce(((kk, ek) => kk + ek), 0), this.playingPriority = Xk.priority, this.deps.vibrate(Sk))
      }
    }({
      vibrate: kk => {
        navigator.vibrate([...kk])
      },
      now: () => performance.now(),
      enabled: () => ik() && Xk.b.get("isTouchScreen") && Xk.b.get("clientEscMenuOptions").vibration && !(0, Sk.d)()
    })
  },
  8881: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return wk(kk, ek)
    }

    function Sk(kk, ek) {
      return wk(Tk(kk), Tk(ek))
    }

    function Tk(kk) {
      var ek, Ck, Xk, Sk, Tk;
      return {
        textureOverrides: null !== (ek = kk.textureOverrides) && void 0 !== ek ? ek : {},
        modelOverrides: null !== (Ck = kk.modelOverrides) && void 0 !== Ck ? Ck : {},
        skyBoxes: null !== (Xk = kk.skyBoxes) && void 0 !== Xk ? Xk : {},
        customCss: null !== (Sk = kk.customCss) && void 0 !== Sk ? Sk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Tk = kk.animations) && void 0 !== Tk ? Tk : {}
      }
    }

    function wk(kk, ek) {
      if (kk === ek) return !0;
      if ("object" !== typeof kk || "object" !== typeof ek || null === kk || null === ek || Array.isArray(kk) !== Array.isArray(ek)) return !1;
      const Ck = kk,
        Xk = ek,
        Sk = Object.keys(Ck);
      return Sk.length === Object.keys(Xk).length && Sk.every((kk => Object.prototype.hasOwnProperty.call(Xk, kk) && wk(Ck[kk], Xk[kk])))
    }
    Ck.d(ek, {
      c: () => Sk,
      f: () => Xk
    })
  },
  8875: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      g: () => ik
    });
    var Xk = Ck(3209),
      Sk = Ck(8881);
    let Tk = null;

    function wk(kk) {
      Tk = {
        pack: kk.metaData.id === Xk.d ? null : kk
      }
    }

    function ik(kk) {
      return !(null === Tk || !(0, Sk.f)(Tk.pack, kk)) && (Tk = null, !0)
    }
  },
  13683: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return !kk.hidden && (ek || !kk.isRewardedAd)
    }

    function Sk(kk) {
      return "object" === typeof kk ? kk.option : kk
    }

    function Tk(kk, ek) {
      var Ck;
      if ("dropdown" === (null === (Ck = kk.userInput) || void 0 === Ck ? void 0 : Ck.type) && "object" === typeof kk.userInput.dropdownOptions[0]) {
        for (const Ck of kk.userInput.dropdownOptions)
          if (Sk(Ck) === ek) return "object" === typeof Ck ? Ck.cost : kk.cost;
        console.error("Didn't find matching option for dropdown item. Item:", kk, "input:", ek)
      }
      return kk.cost
    }

    function wk(kk, ek, Ck) {
      var Xk;
      const Sk = null !== (Xk = Ck.excludedPlayers) && void 0 !== Xk ? Xk : [ek];
      return kk.filter((kk => !Sk.includes(kk)))
    }
    Ck.d(ek, {
      d: () => Tk,
      h: () => Sk,
      k: () => wk,
      m: () => Xk
    })
  },
  40139: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      h: () => Sk
    });
    const Xk = "bedwarsQuickBuy",
      Sk = ["damage", "protection", "generator"]
  },
  40054: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);