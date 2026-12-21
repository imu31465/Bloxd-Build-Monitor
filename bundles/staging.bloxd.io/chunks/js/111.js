export const id = 111;
export const ids = [111, 289, 290];
export const modules = {
  39084: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      f: () => wk,
      h: () => Tk,
      k: () => Qk
    });
    var rk = jk(472),
      Yk = jk(39090);

    function Qk(kk) {
      return Object.entries(kk).sort(((kk, Rk) => Rk[1] - kk[1]))
    }

    function wk(kk, Rk) {
      var jk, rk;
      return null !== (jk = null === Rk || void 0 === Rk || null === (rk = Rk[kk]) || void 0 === rk ? void 0 : rk.icon) && void 0 !== jk ? jk : `${kk} Enchantment`
    }

    function Tk(kk, Rk) {
      var jk;
      return `${kk}\xa0${null!==(jk=(0,rk.K)(Rk))&&void 0!==jk?jk:Rk}`
    }

    function ck(kk, Rk, jk) {
      const ck = Qk(Rk),
        yk = (0, rk.Ab)(kk);
      yk.push(kk ? "\n\n" : "\n");
      for (const [rk, Yk] of ck) yk.push({
        icon: wk(rk, jk),
        style: {
          fontSize: "1.5rem"
        }
      }), yk.push({
        str: `${Tk(rk,Yk)}\n`
      });
      yk.push({
        str: "\n"
      });
      for (const [rk, Qk] of ck) {
        var Uk, Ak;
        const kk = wk(rk, jk),
          Rk = null !== (Uk = null === jk || void 0 === jk || null === (Ak = jk[rk]) || void 0 === Ak ? void 0 : Ak.description) && void 0 !== Uk ? Uk : (0, Yk.h)(rk);
        yk.push({
          icon: kk,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), yk.push({
          str: Rk,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), yk.push({
          str: "\n"
        })
      }
      return yk
    }
  },
  39149: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Lk,
      d: () => Ak,
      e: () => Ck,
      i: () => Uk,
      m: () => bk,
      q: () => Gk,
      r: () => Ek,
      v: () => Dk,
      w: () => Bk
    });
    var rk = jk(768),
      Yk = jk(791),
      Qk = jk(3284),
      wk = jk(39156),
      Tk = jk(39153),
      ck = jk(6469);
    const yk = 420,
      Uk = 200,
      Ak = .146,
      Ck = 16;

    function Ek(kk, Rk) {
      const jk = (kk - 2 * Ck) / ck.c,
        rk = Math.floor(Math.min(Rk, yk, jk));
      return rk >= Uk ? rk : 0
    }

    function Gk(kk, Rk) {
      const jk = kk.slice(-rk.b.length),
        Yk = new Uint32Array(rk.b.length);
      for (let wk = 0; wk < rk.b.length; wk++) {
        var Qk;
        const kk = null !== (Qk = jk[wk]) && void 0 !== Qk ? Qk : null,
          rk = null === kk ? void 0 : Rk(kk.name);
        void 0 !== rk && (Yk[wk] = rk | Ik(kk) << 16)
      }
      return Yk
    }
    const Lk = 15;

    function Dk(kk, Rk, jk) {
      return jk || !kk && !Rk ? "still" : kk && Rk ? "glint_animated" : kk ? "glint" : "animated"
    }

    function bk(kk) {
      return kk.some((kk => kk >>> 16 > 0))
    }

    function Bk(kk) {
      const Rk = void 0 !== kk.pet && null !== (0, Tk.i)(kk.pet),
        jk = void 0 !== kk.aura && null !== (0, Tk.e)(kk.aura);
      return !(!Rk && !jk) || Yk.u.some((Rk => {
        var jk, rk;
        const Yk = kk[Rk],
          Tk = void 0 === Yk || null === (jk = (0, Qk.l)(Rk, Yk)) || void 0 === jk ? void 0 : jk.attachments;
        return null !== (rk = null === Tk || void 0 === Tk ? void 0 : Tk.some((kk => {
          var Rk;
          return void 0 !== kk.animation || void 0 !== (0, wk.e)(null !== (Rk = kk.texture) && void 0 !== Rk ? Rk : kk.modelGlb)
        }))) && void 0 !== rk && rk
      }))
    }

    function Ik(kk) {
      var Rk, jk;
      const rk = null === kk || void 0 === kk || null === (Rk = kk.attributes) || void 0 === Rk || null === (jk = Rk.customAttributes) || void 0 === jk ? void 0 : jk.enchantmentTier,
        Yk = "string" === typeof rk ? /^Tier ([1-5])$/.exec(rk) : null;
      return null === Yk ? 0 : Number(Yk[1])
    }
  },
  39092: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ck,
      f: () => lk,
      h: () => Ik,
      j: () => Uk,
      m: () => dk,
      o: () => Ek,
      p: () => Lk,
      q: () => Bk,
      r: () => Ak,
      t: () => Gk
    });
    var rk = jk(768),
      Yk = jk(460),
      Qk = jk(776),
      wk = jk(472),
      Tk = jk(3986),
      ck = jk(39096),
      yk = jk(39084);

    function Uk(kk, Rk) {
      var jk;
      let {
        player: rk,
        chestOrCreative: Yk
      } = kk;
      var Qk;
      return Rk < rk.length ? null !== (Qk = rk[Rk]) && void 0 !== Qk ? Qk : null : null !== (jk = Yk[Rk - rk.length]) && void 0 !== jk ? jk : null
    }

    function Ak(kk, Rk) {
      var jk, Yk;
      const Qk = kk.player.length;
      if (Rk >= Qk || !kk.chest) return [0, Qk - rk.b.length];
      const [wk, Tk] = null !== (jk = null === (Yk = (0, ck.e)(kk.chest.type)) || void 0 === Yk ? void 0 : Yk.quickMoveRange) && void 0 !== jk ? jk : [0, kk.chest.numSlots];
      return [Qk + wk, Qk + Tk]
    }

    function Ck(kk) {
      var Rk;
      return null !== (Rk = kk.amount) && void 0 !== Rk ? Rk : 0
    }

    function Ek(kk) {
      return 0 === kk.button || void 0 === kk.button
    }

    function Gk(kk) {
      return !!kk.shiftKey
    }

    function Lk(kk) {
      return "touches" in kk || "touch" === kk.pointerType || "pen" === kk.pointerType
    }
    const Dk = new Set,
      bk = 50;

    function Bk(kk, Rk) {
      var jk;
      const rk = null === (jk = kk[Rk]) || void 0 === jk ? void 0 : jk.displayName;
      return (0, Qk.B)(rk) ? "string" !== typeof Rk ? "" : (!Dk.has(Rk) && Dk.size < bk && (Dk.add(Rk), console.warn(`No item called "${Rk}", so its hover shows the name as given`)), Rk) : rk
    }

    function Ik(kk, Rk, jk) {
      var rk, ck, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk, Ik, dk, lk, Sk;
      const qk = kk.attributes,
        nk = null !== (rk = null === (ck = Rk[kk.name]) || void 0 === ck ? void 0 : ck.rootName) && void 0 !== rk ? rk : kk.name,
        Kk = null !== (Uk = null !== (Ak = qk.customDisplayName) && void 0 !== Ak ? Ak : null === (Ck = Rk[kk.name]) || void 0 === Ck ? void 0 : Ck.displayName) && void 0 !== Uk ? Uk : Bk(Rk, nk);
      let ak = Kk;
      const pk = null === (Ek = qk.customAttributes) || void 0 === Ek ? void 0 : Ek.enchantmentTier;
      pk && (ak = (0, wk.Ab)(Kk, {
        colour: wk.qb[pk]
      }));
      const zk = null !== (Gk = null !== (Lk = null !== (Dk = function(kk, Rk) {
        var jk;
        if (void 0 === kk || null !== (jk = Rk.customAttributes) && void 0 !== jk && jk.author) return kk;
        const rk = (0, Yk.sc)(kk);
        return rk.every((kk => "string" === typeof kk)) ? kk : rk.map((kk => "string" === typeof kk ? kk : {
          icon: kk.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(qk.customDescription, qk)) && void 0 !== Dk ? Dk : null === (bk = Rk[kk.name]) || void 0 === bk ? void 0 : bk.description) && void 0 !== Lk ? Lk : null === (Ik = Rk[nk]) || void 0 === Ik ? void 0 : Ik.description) && void 0 !== Gk ? Gk : "";
      let Fk = zk;
      if (null !== (dk = qk.customAttributes) && void 0 !== dk && dk.enchantments) Fk = (0, yk.c)(zk, qk.customAttributes.enchantments, qk.customAttributes.enchantmentData);
      else if (jk[nk]) Fk = (0, wk.Ab)(zk), Fk.push({
        str: "\n"
      }), Fk.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (lk = qk.customAttributes) && void 0 !== lk && lk.mobSettings) {
        var Hk, Zk;
        const kk = qk.customAttributes.mobSettings;
        var tk, Xk;
        if (Fk = [], (0, Qk.B)(qk.customAttributes.health) || (Fk.push({
            str: "\n"
          }), Fk.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Fk.push({
            str: " "
          }), Fk.push({
            str: qk.customAttributes.health.toString()
          }), (0, Qk.B)(kk.maxHealth) || (Fk.push({
            str: "/"
          }), Fk.push({
            str: kk.maxHealth.toString()
          }))), !(0, Qk.B)(kk.attackDamage) && kk.attackDamage > 0 && (Fk.push({
            str: "\n"
          }), Fk.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Fk.push({
            str: " "
          }), Fk.push({
            str: kk.attackDamage.toString()
          })), !(0, Qk.B)(kk.secondaryAttackDamage) && kk.secondaryAttackDamage > 0 && (Fk.push({
            str: "\n"
          }), Fk.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Fk.push({
            str: " "
          }), Fk.push({
            str: kk.secondaryAttackDamage.toString()
          })), (0, Qk.B)(kk.baseRunningSpeed) || (Fk.push({
            str: "\n"
          }), Fk.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Fk.push({
            str: " "
          }), Fk.push({
            str: kk.baseRunningSpeed.toFixed(2)
          })), "Saddled" === kk.metaInfo) Fk.push({
          str: "\n"
        }), Fk.push({
          str: {
            translationKey: "general:has"
          }
        }), Fk.push({
          str: " "
        }), Fk.push({
          icon: null !== (tk = null === (Xk = kk.tameInfo) || void 0 === Xk ? void 0 : Xk.saddleItemName) && void 0 !== tk ? tk : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Fk.push({
            str: "\n"
          }), Fk.push({
            str: "\n"
          }), kk.petInfo && null !== (Hk = kk.tameInfo) && void 0 !== Hk && Hk.supportsFriendship) {
          const Rk = Tk.c.getIconsFromFriendshipPoints(kk.petInfo.friendshipPoints);
          for (const kk of Rk) Fk.push({
            icon: kk,
            style: {
              fontSize: "1.5em"
            }
          });
          Fk.push({
            str: "\n"
          });
          const jk = Tk.c.getMobHungerLevel(kk.petInfo.lastFedAt);
          for (const kk of Tk.c.hungerLevelIcons[jk]) Fk.push({
            icon: kk,
            style: {
              fontSize: "1.5em"
            }
          });
          Fk.push({
            str: " "
          }), Fk.push({
            str: Tk.c.hungerLevelTranslations[jk],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (kk.tameInfo && null !== (Zk = kk.tameInfo) && void 0 !== Zk && Zk.supportsFriendship) {
          var xk, Jk;
          let Rk = null !== (xk = kk.tameInfo.likedFoods) && void 0 !== xk ? xk : [];
          Fk.push({
            str: "\n"
          }), Fk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Tk.c.feedTextColours[Tk.c.MobFoodType.Superliked]
            }
          }), Fk.push({
            str: " "
          }), null !== (Jk = kk.petInfo) && void 0 !== Jk && Jk.superlikedFoodKnown ? (Fk.push({
            icon: kk.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Rk = Rk.filter((Rk => Rk !== kk.petInfo.superlikedFood))) : Fk.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Fk.push({
            str: "\n"
          }), Fk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Tk.c.feedTextColours[Tk.c.MobFoodType.Liked]
            }
          }), Fk.push({
            str: " "
          });
          for (const kk of Rk) Fk.push({
            icon: kk,
            style: {
              fontSize: "1.5em"
            }
          });
          Fk.push({
            str: "\n"
          }), Fk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Tk.c.feedTextColours[Tk.c.MobFoodType.Neutral]
            }
          }), Fk.push({
            str: " "
          });
          for (const jk of null !== (Nk = kk.tameInfo.neutralFoods) && void 0 !== Nk ? Nk : []) {
            var Nk;
            Fk.push({
              icon: jk,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Fk.push({
            str: "\n"
          }), Fk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Tk.c.feedTextColours[Tk.c.MobFoodType.Disliked]
            }
          }), Fk.push({
            str: " "
          });
          for (const jk of null !== (vk = kk.tameInfo.dislikedFoods) && void 0 !== vk ? vk : []) {
            var vk;
            Fk.push({
              icon: jk,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Fk.length > 0 ? (Fk.shift(), Fk.unshift(...(0, wk.Ab)(zk))) : Fk = (0, wk.Ab)(zk)
      }
      return {
        name: ak,
        desc: Fk,
        fontStyle: null !== (Sk = qk.customAttributes) && void 0 !== Sk && Sk.author ? "italic" : "normal"
      }
    }

    function dk(kk, Rk, jk, rk) {
      const Yk = Uk(kk, jk),
        Qk = Uk(kk, rk);
      if (!Yk) return !1;
      const wk = Rk[Yk.name].armourReduction,
        Tk = Rk[Qk.name].armourReduction;
      if (Tk === wk) {
        var ck, yk, Ak, Ck;
        const kk = null !== (ck = null === (yk = Yk.attributes.customAttributes) || void 0 === yk ? void 0 : yk.enchantmentTier) && void 0 !== ck ? ck : "Tier 0",
          Rk = null !== (Ak = null === (Ck = Qk.attributes.customAttributes) || void 0 === Ck ? void 0 : Ck.enchantmentTier) && void 0 !== Ak ? Ak : "Tier 0";
        return parseInt(kk.replace("Tier ", "")) >= parseInt(Rk.replace("Tier ", ""))
      }
      return wk > Tk
    }

    function lk(kk) {
      let Rk;
      if ("number" === typeof kk) {
        const jk = document.querySelector(`[data-inven-idx="${kk}"]`);
        if (!jk) return null;
        Rk = jk.getBoundingClientRect()
      } else Rk = kk.getBoundingClientRect();
      return {
        x: Rk.left + Rk.width / 2,
        y: Rk.top + Rk.height / 2
      }
    }
  },
  38977: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ek,
      e: () => Gk,
      g: () => Lk
    });
    var rk = jk(1606),
      Yk = jk(76),
      Qk = jk(38983),
      wk = jk(1787),
      Tk = jk(6988),
      ck = jk(4253),
      yk = jk(117),
      Uk = jk(2663),
      Ak = jk(1982),
      Ck = jk(1413);

    function Ek(kk) {
      let {
        show: Rk,
        onClose: jk
      } = kk;
      const {
        requestedGameNameWithVariation: Yk,
        lobbyName: Qk,
        shownLobbyName: wk
      } = (0, Uk.i)("connectedGame"), Ek = (0, ck.b)(Yk, Qk, !1);
      return yk.featureFlags.canUseInviteLinks && (0, Ck.jsx)(Tk.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Rk,
        close: jk,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Ck.jsxs)(rk.b, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Ck.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Ck.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Ck.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Ek ? (0, Ck.jsx)(Ak.c, {}) : Ek, (0, Ck.jsx)("br", {}), "Lobby Name: ", wk, (0, Ck.jsx)("br", {}), (0, Ck.jsx)("br", {}), (0, Ck.jsx)("br", {}), (0, Ck.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Ck.jsx)(Gk, {})]
        })
      })
    }

    function Gk() {
      var kk;
      const Rk = null !== (kk = Lk(yk.featureFlags.canUseInviteLinks)) && void 0 !== kk ? kk : "Loading Link...";
      return yk.featureFlags.canUseInviteLinks && (0, Ck.jsx)(Qk.e, {
        text: Rk
      })
    }

    function Lk(kk) {
      const [Rk, jk] = (0, Yk.useState)(null);
      return (0, Yk.useEffect)((() => {
        if (!kk) return;
        let Rk = !0;
        return (0, wk.y)().then((kk => {
          Rk && jk(kk)
        })).catch((kk => {
          console.error("Failed to get invite link:", kk)
        })), () => {
          Rk = !1
        }
      }), [kk]), Rk
    }
  },
  38898: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => bk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(94),
      Tk = jk(38907),
      ck = jk(38885),
      yk = jk(10195),
      Uk = jk(5237),
      Ak = jk(5055),
      Ck = jk(1445),
      Ek = jk(38915),
      Gk = jk(1178),
      Lk = jk(5249),
      Dk = jk(1413);

    function bk(kk) {
      let {
        tabs: Rk,
        value: jk,
        onChange: rk,
        ariaLabel: bk,
        reselectable: Bk,
        rowRef: Ik,
        swipeable: dk = !1,
        dropdown: lk = !1
      } = kk;
      const Sk = (0, Qk.useRef)(null),
        qk = null !== Ik && void 0 !== Ik ? Ik : Sk,
        {
          tabs: nk,
          body: Kk,
          pageTabs: ak
        } = (0, Qk.useContext)(ck.h);
      (0, yk.f)(Kk, dk && null !== nk, (kk => {
        const Yk = Rk.findIndex((kk => kk.value === jk)),
          Qk = Rk[Yk + kk];
        void 0 !== Qk && rk(Qk.value)
      }));
      const pk = (0, Gk.o)(Ck.q) || lk || ak,
        zk = ak && Rk.length < 2;
      if ((0, Ek.e)(qk, {
          attached: null !== nk && !zk
        }), (0, Qk.useLayoutEffect)((() => {
          const kk = qk.current,
            Rk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".SegmentedToggleOptionSelected");
          kk && Rk && (0, Lk.d)(kk, Rk, "x")
        }), [jk, nk, qk, pk]), null === nk || zk) return null;
      const Fk = Rk.map((kk => ({
        value: kk.value,
        label: (0, Dk.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": kk.value,
          children: [(0, Dk.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Dk.jsx)(Tk.e, {
              icon: kk.icon
            })
          }), (0, Dk.jsx)("span", {
            className: "MenuBarTabLabel",
            children: kk.label
          })]
        }),
        ariaLabel: kk.label
      })));
      return (0, wk.createPortal)((0, Dk.jsxs)("div", {
        ref: qk,
        className: Yk()({
          MenuBarTabsDropdown: pk,
          MenuBarTabs: !pk
        }),
        children: [pk && (0, Dk.jsx)(Uk.c, {
          options: Fk,
          value: jk,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: kk => {
            rk(kk.value)
          }
        }), !pk && (0, Dk.jsx)(Ak.c, {
          options: Fk,
          value: jk,
          padTabs: "2",
          ariaLabel: bk,
          reselectable: Bk,
          onChange: rk
        })]
      }), nk)
    }
  },
  38891: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Dk,
      c: () => Bk,
      e: () => bk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(38885),
      Tk = jk(38898),
      ck = jk(38918),
      yk = jk(38920),
      Uk = jk(1445),
      Ak = jk(1178),
      Ck = jk(5249),
      Ek = jk(21),
      Gk = jk(4553),
      Lk = jk(1413);
    const Dk = (0, Qk.forwardRef)((function(kk, Rk) {
      let {
        className: jk,
        bleed: rk = !1,
        clearFoot: Qk = !1,
        ...wk
      } = kk;
      return (0, Lk.jsx)("div", {
        ref: Rk,
        className: Yk()("FullScreenMenu", {
          FullScreenMenuBleed: rk,
          FullScreenMenuClearFoot: Qk
        }, jk),
        ...wk
      })
    }));

    function bk() {
      const {
        gameState: kk
      } = (0, Ek.p)(["gameState"]);
      return (0, Ak.o)(Uk.g) ? "upright" : !(0, Ek.f)(kk) && (0, Gk.l)() ? "sideways" : null
    }

    function Bk(kk) {
      let {
        tabs: Rk,
        value: jk,
        onChange: rk,
        ariaLabel: Uk,
        reselectable: Ak = !1,
        swipeable: Ek = !1,
        tabsRef: Gk,
        tallTabs: Dk = !1,
        children: Bk
      } = kk;
      const Ik = null !== bk(),
        {
          pageTabs: dk
        } = (0, Qk.useContext)(wk.h);
      (0, wk.l)(!Ik && !dk);
      const lk = (0, Qk.useRef)(null),
        Sk = (0, Qk.useCallback)((kk => {
          lk.current = kk, null === Gk || void 0 === Gk || Gk(kk)
        }), [Gk]);
      return (0, Qk.useLayoutEffect)((() => {
        const kk = lk.current,
          Rk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".ActiveMenuSideBarBodyTab");
        kk && Rk && (0, Ck.d)(kk, Rk, "y")
      }), [jk, Ik]), (0, Lk.jsxs)("div", {
        className: Yk()("TabbedMenu", {
          TabbedMenuTabsInBar: Ik,
          TabbedMenuUnderBar: dk && !Ik
        }),
        children: [Ik && (0, Lk.jsx)(Tk.e, {
          tabs: Rk,
          value: jk,
          onChange: rk,
          ariaLabel: Uk,
          reselectable: Ak,
          swipeable: Ek,
          dropdown: !0
        }), !Ik && (0, Lk.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!dk && (0, Lk.jsx)(ck.g, {
            place: "tabs"
          }), (0, Lk.jsx)("div", {
            ref: Sk,
            className: "TabbedMenuTabs",
            children: (0, Lk.jsx)(yk.d, {
              items: Rk.map((kk => ({
                id: kk.value,
                title: kk.label,
                icon: kk.icon,
                redDot: !1
              }))),
              selectedItemId: jk,
              ariaLabel: Uk,
              onClick: kk => {
                (kk !== jk || Ak) && rk(kk)
              },
              tall: Dk
            })
          })]
        }), (0, Lk.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: Bk
        })]
      })
    }
  },
  38918: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Lk,
      g: () => Dk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(21),
      Tk = jk(12762),
      ck = jk(1386),
      yk = jk(1403),
      Uk = jk(1397),
      Ak = jk(1528),
      Ck = jk(1867),
      Ek = jk(1970),
      Gk = jk(1413);

    function Lk(kk) {
      let {
        className: Rk,
        labelClassName: jk,
        quiet: rk,
        titled: Yk,
        analyticsClick: Qk
      } = kk;
      const {
        t: wk
      } = (0, Ak.D)(), ck = wk("settingsMenu:exitGame");
      return (0, Gk.jsx)(Ek.T, {
        quiet: rk,
        className: Rk,
        analyticsClick: Qk,
        title: Yk ? ck : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, Tk.c)()
        },
        children: (0, Gk.jsxs)("span", {
          className: jk,
          children: [(0, Gk.jsx)(Ck.e, {
            name: "right-from-bracket"
          }), (0, Gk.jsx)("span", {
            className: "LeaveLobbyText",
            children: ck
          })]
        })
      })
    }
    const Dk = (0, rk.memo)((function(kk) {
      let {
        place: Rk
      } = kk;
      const {
        gameState: jk
      } = (0, wk.p)(["gameState"]), rk = (0, Uk.z)((0, yk.b)((0, ck.l)()));
      return "inGame" !== jk || "page" !== (null === rk || void 0 === rk ? void 0 : rk.kind) ? null : (0, Gk.jsx)(Lk, {
        quiet: !0,
        className: Qk()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === Rk,
          MenuPageLeaveOnTabs: "tabs" === Rk
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === Rk,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, Uk.l)(rk)
        }
      })
    }))
  },
  39072: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(2663),
      Tk = jk(1413);

    function ck(kk) {
      const Rk = Math.floor(kk / 3600),
        jk = Math.floor(kk % 3600 / 60),
        rk = Math.floor(kk % 60),
        Yk = `${jk.toString().padStart(2,"0")}:${rk.toString().padStart(2,"0")}`;
      return Rk > 0 ? `${Rk}:${Yk}` : Yk
    }
    const yk = (0, rk.memo)((function(kk) {
      let {
        className: Rk
      } = kk;
      const {
        recording: jk,
        seconds: rk
      } = (0, wk.i)("replayRecorder");
      return jk ? (0, Tk.jsxs)("div", {
        className: Qk()("RecordingIndicator", Rk),
        "data-camera-keeper": "",
        children: [(0, Tk.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Tk.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, Tk.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: ck(rk)
        })]
      }) : null
    }))
  },
  39257: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1413);
    const wk = 21,
      Tk = 2 * Math.PI * wk;

    function ck(kk) {
      let {
        tier: Rk,
        state: jk,
        progress: rk,
        size: ck = "large"
      } = kk;
      const yk = Yk()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === ck,
        SeasonPassTierNodeLarge: "large" === ck,
        SeasonPassTierNodeReached: "reached" === jk,
        SeasonPassTierNodeEarning: "earning" === jk
      });
      if ("earning" !== jk || "large" === ck) return (0, Qk.jsx)("span", {
        className: yk,
        children: (0, Qk.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Rk
        })
      });
      const Uk = Math.max(0, Math.min(1, rk));
      return (0, Qk.jsxs)("span", {
        className: yk,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Uk),
        children: [(0, Qk.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Qk.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Qk.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: wk
          }), (0, Qk.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: wk,
            strokeDasharray: `${Uk*Tk} ${Tk}`,
            transform: "rotate(-90 28 28)"
          }), (0, Qk.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Qk.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Rk
        })]
      })
    }
  },
  8035: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Dk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(7986),
      Tk = jk(1982),
      ck = jk(1528),
      yk = jk(6173),
      Uk = jk(6316),
      Ak = jk(1867),
      Ck = jk(6178),
      Ek = jk(8041),
      Gk = jk(8048),
      Lk = jk(1413);

    function Dk(kk) {
      let {
        folderName: Rk,
        onTexturePackUpdated: Yk,
        disabled: Dk = !1,
        maxFileSizeMb: bk,
        packOwner: Bk
      } = kk;
      const {
        t: Ik
      } = (0, ck.D)(), [dk, lk] = (0, rk.useState)(!1), [Sk, qk] = (0, rk.useState)(null), [nk, Kk] = (0, rk.useState)(null), ak = (0, rk.useRef)(null);
      async function pk(kk) {
        lk(!0);
        try {
          const Rk = await (0, yk.q)(kk);
          if ("customGame" === Bk && (0, Uk.i)(Rk)) return void qk(Ik(Uk.d));
          if (void 0 !== bk) {
            const kk = JSON.stringify(Rk).length / 1048576;
            if (kk > bk) return void qk(Ik("customTexturePack:packTooBig", {
              size: kk.toFixed(1),
              max: bk
            }))
          }
          qk(null), Kk(null), Yk(Rk), ak.current = Rk,
            function(kk, Rk) {
              const rk = kk.modelOverrides;
              rk && jk.e(309).then((() => jk(39368))).then((jk => {
                let {
                  packDisplayName: Yk,
                  refusedPackModels: Qk,
                  packModelSummary: wk
                } = jk;
                const Tk = Yk(kk.metaData);
                Rk(wk(Tk, Qk(Tk, rk, !1)))
              })).catch((kk => {
                console.error("Checking the texture pack's models failed:", kk)
              }))
            }(Rk, (kk => {
              ak.current === Rk && Kk(kk)
            }))
        } catch (Rk) {
          if (Rk instanceof Ck.b) {
            const kk = "customTexturePack:invalidPack" !== Rk.translationKey || (0, Gk.e)() ? Rk.translationKey : "customTexturePack:invalidPackZip";
            qk((0, Ek.k)(Ik, kk, Rk.params))
          } else console.error("Couldn't read the texture pack", Rk), qk(Ik("customTexturePack:errorTitle"))
        } finally {
          lk(!1)
        }
      }
      const {
        getRootProps: zk,
        getInputProps: Fk,
        isDragActive: Hk,
        open: Zk
      } = (0, wk.e)({
        onDrop: pk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Dk
      });
      return (0, Lk.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Lk.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Ik("settingsMenu:customTextureWarning"), ".", (0, Lk.jsx)("br", {}), Ik("settingsMenu:viewDocumentation"), ":", " ", (0, Lk.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Sk && (0, Lk.jsxs)("div", {
          className: "CustomTextureError",
          children: [Ik("general:error"), ": ", Sk]
        }), nk && (0, Lk.jsx)("div", {
          className: "CustomTextureError",
          children: nk
        }), (0, Lk.jsxs)("div", {
          ...zk({
            className: Qk()("CustomTextureFolderUpload", {
              ActiveDrag: Hk,
              Disabled: Dk
            })
          }),
          children: [(0, Lk.jsx)("input", {
            ...Fk({
              webkitdirectory: "true"
            })
          }), dk && (0, Lk.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Lk.jsx)(Tk.c, {})
          }), !dk && !Hk && Rk && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Lk.jsx)(Ak.e, {
                name: "folder-image"
              })
            }), (0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Rk
            })]
          }), !dk && (Hk || !Rk) && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Lk.jsx)(Ak.e, {
                name: "up-from-bracket"
              })
            }), (0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Ik((0, Gk.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !dk && (0, Lk.jsx)(Gk.c, {
            disabled: Dk,
            openFolderPicker: Zk,
            onFiles: kk => {
              pk(kk)
            }
          })]
        })]
      })
    }
  },
  8048: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      e: () => yk
    });
    var rk = jk(76),
      Yk = jk(1970),
      Qk = jk(1528),
      wk = jk(117),
      Tk = jk(6111),
      ck = jk(1413);

    function yk() {
      return !(0, wk.isMobile)()
    }

    function Uk(kk) {
      let {
        disabled: Rk,
        openFolderPicker: jk,
        onFiles: wk
      } = kk;
      const {
        t: Uk
      } = (0, Qk.D)(), Ak = (0, rk.useRef)(null);
      return (0, ck.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ck.jsx)("input", {
          ref: Ak,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const Rk = Array.from(kk.target.files);
            kk.target.value = "", wk(Rk)
          }
        }), yk() && (0, ck.jsx)(Yk.d, {
          disabled: Rk,
          onClick: jk,
          children: Uk("general:chooseFolder")
        }), (0, ck.jsx)(Yk.d, {
          disabled: Rk,
          onClick: () => {
            (0, Tk.e)(Ak.current)
          },
          children: Uk("general:chooseZip")
        })]
      })
    }
  },
  8030: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Lk,
      i: () => Dk
    });
    var rk = jk(6173),
      Yk = jk(3046),
      Qk = jk(76),
      wk = jk(1383),
      Tk = jk.n(wk),
      ck = jk(1606),
      yk = jk(1982),
      Uk = jk(6164),
      Ak = jk(1828),
      Ck = jk(8035),
      Ek = jk(8056),
      Gk = jk(1413);

    function Lk() {
      var kk;
      const [, Rk] = (0, Qk.useReducer)((kk => kk + 1), 0);

      function jk(kk) {
        Uk.c.setFromJson(kk, "player");
        const jk = Uk.c.saveTexturePack(),
          rk = Uk.c.toJson();
        jk.then((kk => {
          kk && (0, Ek.d)(rk)
        })), Rk()
      }
      async function wk(kk) {
        if (Uk.c.getId() !== kk.metaData.id) {
          if (Uk.c.getId() === Yk.r.CUSTOM && Uk.c.getFromFolderName()) {
            const kk = Ak.NotificationProvider.showPromptPopup({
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
          jk(kk)
        }
      }
      const Tk = rk.e,
        ck = [Tk, ...Object.values(Yk.r).filter((kk => kk !== Tk))];
      return (0, Gk.jsx)(Gk.Fragment, {
        children: (0, Gk.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Gk.jsx)("div", {
            className: "TexturePackList",
            children: ck.map((kk => (0, Gk.jsx)(Dk, {
              id: kk,
              isSelected: kk === Uk.c.getId(),
              setSelected: wk
            }, kk)))
          }), Uk.c.getId() === Yk.r.CUSTOM && (0, Gk.jsx)(Ck.d, {
            folderName: null !== (kk = Uk.c.getFromFolderName()) && void 0 !== kk ? kk : null,
            onTexturePackUpdated: function(kk) {
              jk(kk)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Dk(kk) {
      let {
        id: Rk,
        isSelected: jk,
        setSelected: wk,
        disabled: Uk = !1
      } = kk;
      const [Ak, Ck] = (0, Qk.useState)(!0), [Ek, Lk] = (0, Qk.useState)(""), [Dk, bk] = (0, Qk.useState)(""), [Bk, Ik] = (0, Qk.useState)(""), dk = (0, Qk.useRef)({});
      return (0, Qk.useEffect)((() => {
        (0, rk.n)(Rk).then((kk => {
          var Rk;
          kk && (dk.current = kk, Ck(!1), Lk(dk.current.metaData.name), bk(dk.current.metaData.author), Ik(null !== (Rk = dk.current.metaData.previewImage) && void 0 !== Rk ? Rk : ""))
        })).catch((kk => {
          console.warn(`Failed to fetch texture pack ${Rk}`, kk)
        }))
      }), [Rk]), (0, Gk.jsxs)(ck.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Uk || void 0,
        className: Tk()("TexturePack", {
          Selected: jk,
          Custom: Rk === Yk.r.CUSTOM,
          Disabled: Uk
        }),
        onClick: () => {
          Ak || Uk || wk(dk.current)
        },
        children: [(0, Gk.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Bk ? `url(${Bk})` : void 0
          }
        }), Ak && (0, Gk.jsx)("div", {
          className: "TexturePackName",
          children: (0, Gk.jsx)(yk.c, {})
        }), !Ak && Ek && (0, Gk.jsx)("div", {
          className: "TexturePackName",
          children: Ek
        }), !Ak && Dk && (0, Gk.jsx)("div", {
          className: "TexturePackAuthor",
          children: Dk
        })]
      })
    }
  },
  8041: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => wk,
      k: () => Qk
    });
    var rk = jk(5754);
    const Yk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function Qk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rk = {};
      for (const Yk in jk) rk[Yk] = `\0${Yk}\0`;
      return kk(Rk, rk).replace(/\0(\w+)\0/g, ((kk, Rk) => jk[Rk]))
    }

    function wk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function Tk(kk) {
      const Rk = new Map(kk.map((kk => [ck(kk).join("."), kk])));
      if (0 === Rk.size) return [];
      const jk = Uk([...Rk.values()]);
      return 0 === jk[0].length ? [] : jk
    }

    function ck(kk) {
      return Yk.map((Rk => Rk(kk)))
    }
    const yk = Yk.map((kk => new Set(rk.i.map(kk)).size));

    function Uk(kk) {
      const Rk = Yk.map((Rk => new Set(kk.map(Rk)))),
        jk = Rk.reduce(((kk, Rk) => kk * Rk.size), 1),
        rk = Rk.every(((kk, Rk) => 1 === kk.size || kk.size === yk[Rk]));
      if (jk === kk.length && rk) return [Yk.filter(((kk, jk) => 1 === Rk[jk].size)).map((Rk => Rk(kk[0])))];
      let Qk = null;
      for (let wk = 0; wk < Yk.length; wk++) {
        if (1 === Rk[wk].size) continue;
        const jk = Ak(kk, Yk[wk]).flatMap(Uk);
        (null === Qk || jk.length < Qk.length) && (Qk = jk)
      }
      return Qk
    }

    function Ak(kk, Rk) {
      const jk = new Map;
      for (const Yk of kk) {
        var rk;
        const kk = Rk(Yk);
        jk.set(kk, [...null !== (rk = jk.get(kk)) && void 0 !== rk ? rk : [], Yk])
      }
      return [...jk.values()]
    }
  },
  38983: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck
    });
    var rk = jk(5378),
      Yk = jk(1528),
      Qk = jk(5415),
      wk = jk(1970),
      Tk = jk(1413);

    function ck(kk) {
      let {
        text: Rk,
        shareLabel: jk
      } = kk;
      const {
        t: ck
      } = (0, Yk.D)(), [yk, Uk] = (0, Qk.j)(), Ak = void 0 !== jk && (0, Qk.e)();
      return (0, Tk.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Tk.jsx)("div", {
          className: "CopyTextRowText",
          children: Rk
        }), (0, Tk.jsx)(wk.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            Ak ? (0, Qk.g)(Rk, {
              useShareSheet: !0,
              onOutcome: kk => {
                "copied" === kk && Uk()
              }
            }) : ((0, rk.j)(Rk).catch((kk => {
              console.error("Failed to copy text:", kk)
            })), Uk())
          },
          disabled: yk,
          children: yk ? ck("general:copied") : Ak ? jk : ck("general:copy")
        })]
      })
    }
  },
  38920: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Uk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1867),
      wk = jk(2852),
      Tk = jk(1970),
      ck = jk(38907),
      yk = jk(1413);

    function Uk(kk) {
      let {
        items: Rk,
        link: jk,
        onClick: rk,
        selectedItemId: Uk,
        padStartsOnTab: Ak = !0,
        ariaLabel: Ck,
        tall: Ek = !1
      } = kk;
      return (0, yk.jsxs)("div", {
        className: Yk()("MenuSideBarBody", {
          MenuSideBarBodyTall: Ek
        }),
        "data-pad-tabs": "2",
        children: [(0, yk.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": Ck,
          children: Rk.map((kk => (0, yk.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": kk.id,
            "data-pad-selected": Uk === kk.id ? "true" : void 0,
            "data-pad-default-focus": Ak && Uk === kk.id || void 0,
            "aria-pressed": Uk === kk.id,
            className: Yk()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: Uk === kk.id
            }),
            onMouseDown: Tk.db,
            onClick: () => {
              rk(kk.id)
            },
            children: [void 0 !== kk.icon && (0, yk.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, yk.jsx)(ck.e, {
                icon: kk.icon
              })
            }), (0, yk.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: kk.title
            }), kk.redDot && (0, yk.jsx)(wk.d, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, kk.id)))
        }), jk && (0, yk.jsxs)("div", {
          ...(0, Tk.hb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: jk.onClick,
          children: [(0, yk.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, yk.jsx)(Qk.e, {
              name: jk.faIcon
            })
          }), (0, yk.jsx)("div", {
            children: jk.title
          }), (0, yk.jsx)(Qk.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39162: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk
    });
    var rk = jk(782),
      Yk = jk(2663),
      Qk = jk(4311),
      wk = jk(4253);

    function Tk() {
      const {
        requestedGameNameWithVariation: kk,
        gameNameWithVariation: Rk,
        lobbyName: jk
      } = (0, Yk.i)("connectedGame"), Tk = (0, wk.b)(kk, jk, !1), ck = (0, Qk.i)("customVariationTitle") || (0, rk.q)(Rk || kk || "");
      return null !== Tk && ck ? `${Tk} ${ck}` : Tk
    }
  },
  10076: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk
    });
    var rk = jk(76),
      Yk = jk(39);

    function Qk(kk, Rk) {
      var jk;
      const [Qk, wk] = (0, rk.useState)(null !== (jk = Yk.k.getItem(kk)) && void 0 !== jk ? jk : Rk);
      return [Qk, Rk => {
        Yk.k.setItem(kk, Rk), wk(Rk)
      }]
    }
  },
  38915: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(76);

    function Yk(kk) {
      let {
        attached: Rk = !0,
        onWheel: jk
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Yk = (0, rk.useRef)(jk);
      Yk.current = jk, (0, rk.useEffect)((() => {
        if (!Rk) return;
        const jk = kk.current;

        function rk(kk) {
          var Rk;
          null === (Rk = Yk.current) || void 0 === Rk || Rk.call(Yk), Math.abs(kk.deltaY) <= Math.abs(kk.deltaX) || jk.scrollWidth <= jk.clientWidth || (kk.preventDefault(), jk.scrollLeft += kk.deltaY)
        }
        return jk.addEventListener("wheel", rk, {
          passive: !1
        }), () => {
          jk.removeEventListener("wheel", rk)
        }
      }), [kk, Rk])
    }
  },
  39127: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Uk,
      g: () => Ak
    });
    var rk = jk(12647),
      Yk = jk(29),
      Qk = jk(1963),
      wk = jk(39109),
      Tk = jk(39115);
    const ck = "bedwarsShopKey";
    let yk = null;

    function Uk(kk, Rk) {
      const jk = (0, Tk.K)(kk, (kk => (0, wk.i)(Rk, kk, (0, rk.d)(kk, null))));
      JSON.stringify(jk) !== JSON.stringify(yk) && (yk = jk, Yk.l.EA(ck, jk, !0))
    }

    function Ak() {
      return (0, Qk.h)(ck, yk)
    }
  },
  39115: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Uk,
      D: () => pk,
      H: () => bk,
      K: () => Hk,
      O: () => nk,
      P: () => qk,
      Q: () => lk,
      T: () => Ik,
      d: () => Dk,
      g: () => ck,
      k: () => Ck,
      l: () => Kk,
      p: () => Ek,
      t: () => Sk,
      x: () => Ak,
      y: () => yk
    });
    var rk = jk(39119),
      Yk = jk(39109),
      Qk = jk(1445);
    const wk = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      Tk = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function ck(kk, Rk) {
      return (0, Qk.q)(kk, Rk) ? "upright" : (0, Qk.j)(kk, Rk) ? "phone" : "wide"
    }

    function yk(kk) {
      return null === kk || "recycle" === kk
    }

    function Uk(kk) {
      return "done" === kk || "lost" === kk
    }

    function Ak(kk) {
      return Object.keys(kk).some((Rk => !!kk[Rk].bedwars))
    }

    function Ck(kk) {
      const Rk = [],
        jk = [];
      for (const rk of (0, Yk.n)(kk)) {
        const Yk = kk[rk].bedwars;
        Yk ? Rk.push({
          categoryKey: rk,
          tab: Yk.tab
        }) : jk.push({
          categoryKey: rk,
          tab: null
        })
      }
      return [...Rk, ...jk]
    }

    function Ek(kk) {
      return Ck(kk).map((kk => {
        let {
          categoryKey: Rk
        } = kk;
        return Rk
      }))
    }

    function Gk(kk, Rk) {
      var jk, rk;
      return null !== (jk = null === (rk = Ck(kk).find((kk => {
        let {
          tab: jk
        } = kk;
        return Rk(jk)
      }))) || void 0 === rk ? void 0 : rk.categoryKey) && void 0 !== jk ? jk : null
    }

    function Lk(kk) {
      for (const jk in kk) {
        var Rk;
        const rk = null === (Rk = kk[jk].bedwars) || void 0 === Rk ? void 0 : Rk.grid;
        if (rk) return rk
      }
      return null
    }

    function Dk(kk, Rk) {
      const jk = Lk(kk);
      return jk ? "upright" === Rk ? {
        ...Tk,
        columns: jk.uprightColumns,
        fullTiles: !0
      } : "phone" === Rk ? {
        columns: jk.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...wk,
        columns: jk.columns
      } : "upright" === Rk ? Tk : wk
    }

    function bk(kk, Rk) {
      return Lk(kk) ? Rk.maxRows : Math.min(Rk.maxRows, function(kk, Rk) {
        let {
          columns: jk
        } = Rk, rk = 1;
        for (const {
            categoryKey: Yk,
            tab: Qk
          }
          of Ck(kk)) yk(Qk) || (rk = Math.max(rk, dk(kk[Yk].items, jk)));
        return rk
      }(kk, Rk))
    }

    function Bk(kk, Rk, jk) {
      const rk = new Map;
      for (const {
          categoryKey: Yk,
          tab: Qk
        }
        of Ck(kk)) {
        if (yk(Qk)) continue;
        const wk = kk[Yk].items,
          Tk = Math.max(1, dk(wk, Rk.columns, lk(kk, Yk, jk))),
          ck = Sk(wk) ? Tk : 0;
        rk.set(`${Tk}:${ck}`, {
          rows: Tk,
          chipRows: ck
        })
      }
      return [...rk.values()]
    }

    function Ik(kk, Rk, jk) {
      return `max(${[{rows:bk(kk,Rk),chipRows:0},...Bk(kk,Rk,jk)].map((kk=>{let{rows:Rk,chipRows:jk}=kk;return`
      $ {
        Rk
      }*
      var (--bwTileH) + $ {
        jk
      }*
      var (--bwChipH) + $ {
        Rk - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function dk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const rk = null !== jk && void 0 !== jk ? jk : Math.ceil(nk(kk).length / Rk);
      return Kk(kk).length > 0 ? rk + 1 : rk
    }

    function lk(kk, Rk, jk) {
      var rk;
      const Yk = Lk(kk);
      return "upright" === jk && Yk && null !== (rk = kk[Rk].bedwars) && void 0 !== rk && rk.transposeUpright ? Yk.columns : null
    }

    function Sk(kk) {
      return Object.values(kk).some((kk => {
        var Rk;
        return void 0 !== (null === (Rk = kk.bedwars) || void 0 === Rk ? void 0 : Rk.chipIn)
      }))
    }

    function qk(kk, Rk) {
      const jk = kk.bedwars;
      return null !== jk && void 0 !== jk && jk.lost ? "lost" : !1 === kk.canBuy || null !== jk && void 0 !== jk && jk.tiers && jk.tiers.owned >= jk.tiers.total ? "done" : Rk ? "buy" : "short"
    }

    function nk(kk) {
      return (0, Yk.n)(kk).filter((Rk => {
        var jk;
        return !(null !== (jk = kk[Rk].bedwars) && void 0 !== jk && jk.board)
      }))
    }

    function Kk(kk) {
      const Rk = [];
      for (const Yk of rk.f)
        for (const rk in kk) {
          var jk;
          (null === (jk = kk[rk].bedwars) || void 0 === jk ? void 0 : jk.board) === Yk && Rk.push({
            stat: Yk,
            itemKey: rk
          })
        }
      return Rk
    }
    const ak = ["quickBuy", "luckyBlocks"];

    function pk(kk) {
      return null !== kk && ak.includes(kk)
    }

    function zk(kk) {
      var Rk;
      return null !== (Rk = Gk(kk, pk)) && void 0 !== Rk ? Rk : Gk(kk, (kk => "upgrades" === kk))
    }

    function Fk(kk, Rk) {
      const jk = Gk(kk, pk);
      return null !== jk && Object.values(kk[jk].items).some(Rk)
    }

    function Hk(kk, Rk) {
      return Ak(kk) ? {
        opens: zk(kk),
        goldDot: Fk(kk, Rk)
      } : null
    }
  },
  38885: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => Tk,
      h: () => Qk,
      l: () => ck
    });
    var rk = jk(76),
      Yk = jk(94);
    const Qk = (0, rk.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      wk = (0, rk.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function Tk(kk) {
      let {
        children: Rk
      } = kk;
      const jk = (0, rk.useContext)(Qk).page;
      return null === jk ? null : (0, Yk.createPortal)(Rk, jk)
    }

    function ck(kk) {
      const Rk = (0, rk.useContext)(wk);
      (0, rk.useLayoutEffect)((() => {
        if (kk) return Rk((kk => kk + 1)), () => {
          Rk((kk => kk - 1))
        }
      }), [kk, Rk])
    }
  },
  38907: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk
    });
    var rk = jk(1867),
      Yk = jk(1413);

    function Qk(kk) {
      let {
        icon: Rk
      } = kk;
      return "string" === typeof Rk ? (0, Yk.jsx)(rk.e, {
        name: Rk
      }) : (0, Yk.jsx)(Rk, {})
    }
  },
  38997: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      f: () => rk
    });
    const rk = "image/jpeg",
      Yk = "jpg"
  },
  39006: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      h: () => yk,
      i: () => Uk
    });
    var rk = jk(2324),
      Yk = jk(6239),
      Qk = jk(117),
      wk = jk(2385),
      Tk = jk(38997);

    function ck() {
      return !(0, Qk.isMobileApp)() || rk.appBridge.supports("photos")
    }
    async function yk(kk) {
      var Rk, jk;
      if ((0, Qk.isMobileApp)()) {
        const {
          saved: Rk
        } = await rk.appBridge.request("photos.save", {
          data: await (0, Yk.h)(kk),
          mimeType: Tk.f
        });
        return Rk ? "saved" : "denied"
      }
      return (0, Qk.isIOS)() && null !== (Rk = (jk = navigator).canShare) && void 0 !== Rk && Rk.call(jk, {
        files: [kk]
      }) ? Uk(kk) : ((0, wk.c)(kk, kk.name), "saved")
    }
    async function Uk(kk) {
      try {
        return await navigator.share({
          files: [kk]
        }), "shared"
      } catch (Rk) {
        if (Rk instanceof DOMException && "AbortError" === Rk.name) return "ij";
        if (Rk instanceof DOMException && "NotAllowedError" === Rk.name) return "needsTap";
        throw Rk
      }
    }
  },
  38993: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Gk,
      e: () => Lk,
      g: () => Dk,
      h: () => bk
    });
    var rk = jk(21),
      Yk = jk(38923),
      Qk = jk(2194),
      wk = jk(12719);
    const Tk = 64,
      ck = 8;
    async function yk(kk) {
      try {
        const Rk = await createImageBitmap(kk, {
          resizeWidth: Tk,
          resizeHeight: Tk,
          resizeQuality: "high"
        });
        try {
          const kk = document.createElement("canvas");
          kk.width = Tk, kk.height = Tk;
          const jk = kk.getContext("2d", {
            willReadFrequently: !0
          });
          return jk.drawImage(Rk, 0, 0, Tk, Tk),
            function(kk) {
              for (let Rk = 0; Rk < kk.length; Rk += 4)
                if (kk[Rk] > ck || kk[Rk + 1] > ck || kk[Rk + 2] > ck) return !1;
              return !0
            }(jk.getImageData(0, 0, Tk, Tk).data)
        } finally {
          Rk.close()
        }
      } catch (Rk) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Rk), !1
      }
    }
    var Uk = jk(38997);
    const Ak = 8294400,
      Ck = .92,
      Ek = 3;
    class Gk extends Error {
      constructor(kk) {
        super(`The photo came out blank ${kk} times`), this.name = "BlankPhotoError"
      }
    }

    function Lk() {
      (0, Qk.k)(), rk.c.set({
        screenshotMode: !0
      })
    }

    function Dk() {
      rk.c.set({
        screenshotMode: !1
      })
    }
    async function bk() {
      const kk = performance.now(),
        Rk = await async function(kk, Rk) {
          let jk = 0;
          for (; jk < Ek;) {
            let Yk;
            try {
              Yk = await kk()
            } catch (rk) {
              if (0 === jk) throw rk;
              return {
                outcome: "failed",
                error: rk,
                blanks: jk
              }
            }
            if (!await Rk(Yk)) return {
              outcome: "saved",
              blob: Yk,
              blanks: jk
            };
            jk++
          }
          return {
            outcome: "refused",
            blanks: jk
          }
        }((async () => {
          const {
            width: kk,
            height: Rk,
            scale: jk
          } = function(kk, Rk, jk) {
            const rk = Math.max(1, kk),
              Yk = Math.max(1, Rk),
              Qk = Math.min(Math.max(1, jk), Math.sqrt(Ak / (rk * Yk)));
            return {
              width: Math.round(rk * Qk),
              height: Math.round(Yk * Qk),
              scale: Qk
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Yk.devTools.capturePhoto(kk, Rk, {
            scale: jk,
            type: Uk.f,
            quality: Ck
          })).blob
        }), yk);
      if (Rk.blanks > 0) {
        const rk = (0, wk.b)();
        jk.e(362).then((() => jk(44746))).then((jk => {
          let {
            reportBlankPhoto: Yk
          } = jk;
          Yk(Rk.blanks, Rk.outcome, kk, rk)
        })).catch((kk => {
          console.warn("Screenshot mode: couldn't report a blank photo", kk)
        }))
      }
      switch (Rk.outcome) {
        case "saved":
          return new File([Rk.blob], function(kk) {
            const Rk = kk => String(kk).padStart(2, "0"),
              jk = `${kk.getFullYear()}${Rk(kk.getMonth()+1)}${Rk(kk.getDate())}`,
              rk = `${Rk(kk.getHours())}${Rk(kk.getMinutes())}${Rk(kk.getSeconds())}`;
            return `bloxd-${jk}-${rk}.${Uk.c}`
          }(new Date), {
            type: Uk.f
          });
        case "refused":
          throw new Gk(Rk.blanks);
        case "failed":
          throw Rk.error
      }
    }
  },
  39109: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      i: () => Qk,
      j: () => Yk,
      m: () => ck,
      n: () => wk
    });
    var rk = jk(776);

    function Yk(kk, Rk) {
      return !(0, rk.B)(Rk) && !(0, rk.B)(kk) && Rk in kk
    }

    function Qk(kk, Rk, jk) {
      var Yk, Qk;
      return (isNaN(jk) || (0, rk.B)(Rk.currency) || !(0, rk.B)(kk) && Rk.currency in kk && jk <= kk[Rk.currency].amount) && (null === (Yk = Rk.canBuy) || void 0 === Yk || Yk) && !(null !== (Qk = Rk.hidden) && void 0 !== Qk && Qk)
    }

    function wk(kk) {
      return kk ? Object.keys(kk).sort(((Rk, jk) => {
        var rk, Yk, Qk, wk;
        const Tk = (null !== (rk = null === (Yk = kk[jk]) || void 0 === Yk ? void 0 : Yk.sortPriority) && void 0 !== rk ? rk : 0) - (null !== (Qk = null === (wk = kk[Rk]) || void 0 === wk ? void 0 : wk.sortPriority) && void 0 !== Qk ? Qk : 0);
        return 0 !== Tk ? Tk : Rk.localeCompare(jk)
      })) : []
    }
    const Tk = 3e3,
      ck = "openShopOnCategory"
  },
  38991: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      g: () => Tk
    });
    var rk = jk(76),
      Yk = jk(21),
      Qk = jk(1787),
      wk = jk(1823);

    function Tk() {
      const [kk, Rk] = (0, rk.useState)(Qk.x);
      return (0, rk.useEffect)((() => {
        const kk = () => {
          Rk((0, Qk.x)())
        };
        return kk(), (0, wk.f)(kk)
      }), []), kk
    }

    function ck() {
      const {
        clientEscMenuOptions: kk
      } = (0, Yk.p)(["clientEscMenuOptions"]);
      return null === Tk() && kk.showChat
    }
  },
  39271: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      e: () => Tk
    });
    var rk = jk(76),
      Yk = jk(7646),
      Qk = jk(117),
      wk = jk(2663);

    function Tk(kk, Rk, jk, wk) {
      (0, rk.useEffect)((() => {
        var rk;
        const Tk = (0, Yk.e)();
        if (!Rk || null === Tk || (0, Qk.isMobileApp)()) return;
        const ck = null === (rk = kk.current) || void 0 === rk ? void 0 : rk.querySelector(jk);
        return ck ? Tk(ck, wk) : void 0
      }), [kk, Rk, jk, wk])
    }

    function ck(kk) {
      const Rk = (0, rk.useRef)(null);
      return Tk(Rk, kk, ".InvenBody", (0, wk.h)("inventory", (kk => null !== kk.chest)) ? "chest" : "inventory"), Rk
    }
  },
  39074: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk,
      l: () => ck,
      n: () => yk,
      r: () => Tk
    });
    var rk = jk(117),
      Yk = jk(2385);
    const Qk = ".bloxdreplay",
      wk = "application/octet-stream";

    function Tk() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Qk}`
    }

    function ck() {
      return !(0, rk.isMobileApp)()
    }

    function yk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk();
      return (0, Yk.c)(new Blob([kk], {
        type: wk
      }), Rk), Rk
    }
  },
  39299: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      g: () => Qk
    });
    var rk = jk(12916);
    let Yk = {
      open: async () => {
        throw new Error(rk.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Qk(kk) {
      Yk = kk
    }

    function wk() {
      return Yk
    }
  },
  12916: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      c: () => yk,
      f: () => Uk,
      i: () => ck
    });
    var rk = jk(29);
    const Yk = 1500,
      Qk = 1e3,
      wk = {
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
      Tk = new Set(Object.values(wk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function ck(kk) {
      return kk instanceof Error && Tk.has(kk.message) ? kk.message : void 0
    }

    function yk(kk) {
      rk.l.EA("hideBottomMessage", kk.text)
    }

    function Uk(kk) {
      var Rk;
      const jk = null !== (Rk = kk.timeoutMs) && void 0 !== Rk ? Rk : "Error" === kk.type ? Yk : Qk;
      rk.l.EA("showBottomMessage", {
        message: kk.text,
        timeoutLength: jk,
        type: kk.type
      })
    }
  },
  7646: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      f: () => Yk
    });
    let rk = null;

    function Yk(kk) {
      rk = kk
    }

    function Qk() {
      return rk
    }
  },
  38925: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk
    });
    const rk = new Set(["chunkBorders"])
  },
  38923: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      coreDevTools: () => Yk,
      devTools: () => Qk
    });
    var rk = jk(1663);
    const Yk = {
      tools: jk(38925).c,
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
    const Qk = new class {
      constructor() {
        this.host = Yk
      }
      setHost(kk) {
        this.host = null !== kk && void 0 !== kk ? kk : Yk
      }
      supports(kk) {
        return this.host.tools.has(kk)
      }
      downloadScene(kk, Rk) {
        return this.host.downloadScene(kk, Rk)
      }
      setAmbientLightIntensity(kk) {
        return this.host.setAmbientLightIntensity(kk)
      }
      capturePhoto(kk, Rk, jk) {
        return this.host.capturePhoto(kk, Rk, jk)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, rk.cb)((() => {
      Qk.setHost(Yk)
    }))
  },
  39181: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      g: () => Uk
    });
    var rk = jk(2082),
      Yk = jk(4904),
      Qk = jk(4921);

    function wk(kk) {
      var Rk;
      return {
        ...Yk.e.store,
        yaw: Yk.e.store.yaw + (null !== (Rk = rk.d[kk].previewYaw) && void 0 !== Rk ? Rk : 0)
      }
    }

    function Tk(kk, Rk) {
      kk instanceof Promise ? kk.then(Rk).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : Rk(kk)
    }
    class ck {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Tk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var Rk;
        this.view = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.show(kk)
      }
      resize(kk, Rk) {
        var jk;
        this.size = {
          width: kk,
          height: Rk
        }, null === (jk = this.opened) || void 0 === jk || jk.resize(kk, Rk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class yk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), Tk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [Rk, jk] of this.cosmetics) kk.setCosmetic(Rk, jk);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, Rk) {
        var jk;
        this.cosmetics.set(kk, Rk), null === (jk = this.opened) || void 0 === jk || jk.setCosmetic(kk, Rk)
      }
      setNametag(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setNametag(kk)
      }
      playEmote(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.playEmote(kk)
      }
      setArmour(kk) {
        var Rk;
        this.armour = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setArmour(kk)
      }
      showScene(kk) {
        var Rk;
        this.sceneShown = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.showScene(kk)
      }
      setParked(kk) {
        var Rk;
        this.parked = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setParked(kk)
      }
      setStill(kk) {
        var Rk;
        this.still = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setStill(kk)
      }
      setOrbit(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setZoom(kk)
      }
      async untilDrawn(kk) {
        var Rk;
        await this.ready, await (null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.untilDrawn(kk))
      }
      drawWaitState() {
        var kk, Rk, jk;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (Rk = (jk = this.opened).drawWaitState) || void 0 === Rk ? void 0 : Rk.call(jk)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, Rk, jk;
        return null !== (kk = null === (Rk = this.opened) || void 0 === Rk || null === (jk = Rk.cantDraw) || void 0 === jk ? void 0 : jk.call(Rk)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        this.size = jk, null === (kk = this.opened) || void 0 === kk || kk.resize(...jk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const Uk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new ck(this.current().openMob(kk))
      }
      openPet(kk) {
        return new ck(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new ck(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(kk, Rk) {
        return new yk(this.current().openCharacter(kk, Rk))
      }
    };
    (0, Qk.e)((() => Uk.client()))
  },
  39173: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk.e,
      e: () => wk,
      f: () => rk.g
    });
    var rk = jk(39181);
    class Yk {
      constructor(kk) {
        this.load = kk, this.loaded = null, this.loading = null
      }
      run(kk) {
        return null !== this.loaded ? kk(this.loaded) : (this.loading ??= this.load().then((kk => (this.loaded = kk, kk)), (kk => {
          throw this.loading = null, kk
        })), this.loading.then(kk))
      }
    }
    class Qk {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Yk((() => Promise.all([jk.e(104), jk.e(139), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(366), jk.e(341), jk.e(340), jk.e(110), jk.e(260), jk.e(137), jk.e(227), jk.e(328), jk.e(178), jk.e(169), jk.e(365), jk.e(363), jk.e(109), jk.e(364), jk.e(127), jk.e(177)]).then((() => jk(44757))))), this.characterScene = new Yk((() => Promise.all([jk.e(104), jk.e(139), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(219), jk.e(366), jk.e(341), jk.e(340), jk.e(110), jk.e(260), jk.e(296), jk.e(137), jk.e(227), jk.e(328), jk.e(132), jk.e(178), jk.e(169), jk.e(365), jk.e(363), jk.e(109), jk.e(364), jk.e(127), jk.e(226)]).then((() => jk(45660)))))
      }
      openMob(kk) {
        return this.mobScene.run((Rk => Rk.openMobPreview(kk)))
      }
      openPet(kk) {
        return this.mobScene.run((Rk => Rk.openPetPreview(kk)))
      }
      openMobLineup(kk) {
        return this.mobScene.run((Rk => Rk.openMobLineupPreview(kk)))
      }
      openCharacter(kk, Rk) {
        return this.characterScene.run((jk => jk.openCharacterPreview(kk, Rk)))
      }
    }

    function wk(kk) {
      return rk.g.openMobLineup(kk)
    }
    rk.g.setDefaultHost((() => new Qk))
  },
  39096: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      g: () => Qk
    });
    const rk = new Map;

    function Yk(kk) {
      var Rk;
      return null === kk ? null : null !== (Rk = rk.get(kk)) && void 0 !== Rk ? Rk : null
    }

    function Qk(kk, Rk) {
      return rk.set(kk, Rk), () => {
        rk.get(kk) === Rk && rk.delete(kk)
      }
    }
  },
  8059: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return wk(kk, Rk)
    }

    function Yk(kk, Rk) {
      return wk(Qk(kk), Qk(Rk))
    }

    function Qk(kk) {
      var Rk, jk, rk, Yk, Qk;
      return {
        textureOverrides: null !== (Rk = kk.textureOverrides) && void 0 !== Rk ? Rk : {},
        modelOverrides: null !== (jk = kk.modelOverrides) && void 0 !== jk ? jk : {},
        skyBoxes: null !== (rk = kk.skyBoxes) && void 0 !== rk ? rk : {},
        customCss: null !== (Yk = kk.customCss) && void 0 !== Yk ? Yk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Qk = kk.animations) && void 0 !== Qk ? Qk : {}
      }
    }

    function wk(kk, Rk) {
      if (kk === Rk) return !0;
      if ("object" !== typeof kk || "object" !== typeof Rk || null === kk || null === Rk || Array.isArray(kk) !== Array.isArray(Rk)) return !1;
      const jk = kk,
        rk = Rk,
        Yk = Object.keys(jk);
      return Yk.length === Object.keys(rk).length && Yk.every((kk => Object.prototype.hasOwnProperty.call(rk, kk) && wk(jk[kk], rk[kk])))
    }
    jk.d(Rk, {
      b: () => Yk,
      c: () => rk
    })
  },
  8056: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      f: () => Tk
    });
    var rk = jk(3046),
      Yk = jk(8059);
    let Qk = null;

    function wk(kk) {
      Qk = {
        pack: kk.metaData.id === rk.e ? null : kk
      }
    }

    function Tk(kk) {
      return !(null === Qk || !(0, Yk.c)(Qk.pack, kk)) && (Qk = null, !0)
    }
  },
  39090: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak,
      h: () => wk,
      j: () => yk,
      m: () => ck
    });
    var rk = jk(472);
    const Yk = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Qk = {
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

    function wk(kk) {
      var Rk;
      return null !== (Rk = Qk[kk]) && void 0 !== Rk ? Rk : {
        translationKey: ""
      }
    }
    const Tk = {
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

    function ck(kk) {
      return Yk.includes(kk)
    }

    function yk(kk) {
      var Rk;
      return !0 === (null === kk || void 0 === kk || null === (Rk = kk.customAttributes) || void 0 === Rk ? void 0 : Rk.cannotEnchant)
    }

    function Uk(kk) {
      const Rk = Math.sin(kk / 80),
        jk = kk => {
          if (kk <= 0) return 0;
          if (kk > 1) return 1;
          let Rk = 0;
          const jk = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let rk = 0; rk < jk.length; rk++) {
            Rk += (rk % 2 === 0 ? 1 : -1) * jk[rk] * Math.pow(kk, 2 + rk) / (2 + rk)
          }
          return 72 * Rk
        },
        rk = .3 - .78 * Rk,
        Yk = .5 - .78 * Rk,
        Qk = .6 - .7 * Rk,
        wk = .8 - .6 * Rk;
      let Tk = jk(rk),
        ck = jk(Yk) - Tk,
        yk = jk(Qk) - ck - Tk,
        Uk = jk(wk) - yk - ck - Tk;
      rk < .041 && (ck /= 1 - Tk, yk /= 1 - Tk, Uk /= 1 - Tk, Tk = 0), Yk < .041 && (Tk /= 1 - ck, yk /= 1 - ck, Uk /= 1 - ck, ck = 0), Qk < .041 && (Tk /= 1 - yk, ck /= 1 - yk, Uk /= 1 - yk, yk = 0), wk < .041 && (Tk /= 1 - Uk, ck /= 1 - Uk, yk /= 1 - Uk, Uk = 0);
      return {
        commonProb: Tk,
        uncommonProb: ck,
        rareProb: yk,
        epicProb: Uk,
        legendaryProb: 1 - (Uk + yk + ck + Tk)
      }
    }

    function Ak(kk, Rk) {
      const {
        min: jk,
        max: Yk
      } = Tk[kk][Rk], Qk = rk.e.sampleUniformIntDistribution(jk, Yk, "includeMax");
      return {
        ...Uk(Qk),
        level: Qk
      }
    }
  },
  39119: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk,
      f: () => Yk
    });
    const rk = "bedwarsQuickBuy",
      Yk = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);