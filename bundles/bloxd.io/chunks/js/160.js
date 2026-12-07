export const id = 160;
export const ids = [160, 240, 241];
export const modules = {
  36928: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux
    });
    var Zx = gx(488),
      Px = gx(36930);

    function Ux(xx, px, gx) {
      const Ux = Object.entries(px).sort(((xx, px) => px[1] - xx[1])),
        bx = (0, Zx.yb)(xx);
      bx.push(xx ? "\n\n" : "\n");
      for (const [Px, Nx] of Ux) {
        var Fx, fx, zx;
        const xx = null !== (Fx = null === gx || void 0 === gx || null === (fx = gx[Px]) || void 0 === fx ? void 0 : fx.icon) && void 0 !== Fx ? Fx : `${Px} Enchantment`;
        bx.push({
          icon: xx,
          style: {
            fontSize: "1.5rem"
          }
        }), bx.push({
          str: `${Px} ${null!==(zx=(0,Zx.O)(Nx))&&void 0!==zx?zx:Nx}\n`
        })
      }
      bx.push({
        str: "\n"
      });
      for (const [Zx, Nx] of Ux) {
        var kx, sx, ax, wx;
        const xx = null !== (kx = null === gx || void 0 === gx || null === (sx = gx[Zx]) || void 0 === sx ? void 0 : sx.icon) && void 0 !== kx ? kx : `${Zx} Enchantment`,
          px = null !== (ax = null === gx || void 0 === gx || null === (wx = gx[Zx]) || void 0 === wx ? void 0 : wx.description) && void 0 !== ax ? ax : (0, Px.m)(Zx);
        bx.push({
          icon: xx,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), bx.push({
          str: px,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), bx.push({
          str: "\n"
        })
      }
      return bx
    }
  },
  36939: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx,
      d: () => vx,
      h: () => Ix,
      k: () => fx,
      m: () => cx,
      q: () => kx,
      r: () => ax,
      t: () => lx,
      x: () => sx
    });
    var Zx = gx(475),
      Px = gx(757),
      Ux = gx(488),
      bx = gx(3583),
      Fx = gx(36928);

    function fx(xx, px) {
      var gx;
      let {
        player: Zx,
        chestOrCreative: Px
      } = xx;
      var Ux;
      return px < Zx.length ? null !== (Ux = Zx[px]) && void 0 !== Ux ? Ux : null : null !== (gx = Px[px - Zx.length]) && void 0 !== gx ? gx : null
    }

    function zx(xx) {
      var px;
      return null !== (px = xx.amount) && void 0 !== px ? px : 0
    }

    function kx(xx) {
      return 0 === xx.button || void 0 === xx.button
    }

    function sx(xx) {
      return !!xx.shiftKey
    }

    function ax(xx) {
      return "touches" in xx || "touch" === xx.pointerType || "pen" === xx.pointerType
    }
    const wx = new Set,
      Nx = 50;

    function lx(xx, px) {
      var gx;
      const Zx = null === (gx = xx[px]) || void 0 === gx ? void 0 : gx.displayName;
      return (0, Px.P)(Zx) ? "string" !== typeof px ? "" : (!wx.has(px) && wx.size < Nx && (wx.add(px), console.warn(`No item called "${px}", so its hover shows the name as given`)), px) : Zx
    }

    function Ix(xx, px, gx) {
      var fx, zx, kx, sx, ax, wx, Nx, Ix, cx, vx, dx, Yx, qx, hx;
      const nx = xx.attributes,
        ox = null !== (fx = null === (zx = px[xx.name]) || void 0 === zx ? void 0 : zx.rootName) && void 0 !== fx ? fx : xx.name,
        Lx = null !== (kx = null !== (sx = nx.customDisplayName) && void 0 !== sx ? sx : null === (ax = px[xx.name]) || void 0 === ax ? void 0 : ax.displayName) && void 0 !== kx ? kx : lx(px, ox);
      let Tx = Lx;
      const Cx = null === (wx = nx.customAttributes) || void 0 === wx ? void 0 : wx.enchantmentTier;
      Cx && (Tx = (0, Ux.yb)(Lx, {
        colour: Ux.qb[Cx]
      }));
      const Hx = null !== (Nx = null !== (Ix = null !== (cx = function(xx, px) {
        var gx;
        if (void 0 === xx || null !== (gx = px.customAttributes) && void 0 !== gx && gx.author) return xx;
        const Px = (0, Zx.bc)(xx);
        return Px.every((xx => "string" === typeof xx)) ? xx : Px.map((xx => "string" === typeof xx ? xx : {
          icon: xx.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(nx.customDescription, nx)) && void 0 !== cx ? cx : null === (vx = px[xx.name]) || void 0 === vx ? void 0 : vx.description) && void 0 !== Ix ? Ix : null === (dx = px[ox]) || void 0 === dx ? void 0 : dx.description) && void 0 !== Nx ? Nx : "";
      let Bx = Hx;
      if (null !== (Yx = nx.customAttributes) && void 0 !== Yx && Yx.enchantments) Bx = (0, Fx.c)(Hx, nx.customAttributes.enchantments, nx.customAttributes.enchantmentData);
      else if (gx[ox]) Bx = (0, Ux.yb)(Hx), Bx.push({
        str: "\n"
      }), Bx.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (qx = nx.customAttributes) && void 0 !== qx && qx.mobSettings) {
        var ex, Xx;
        const xx = nx.customAttributes.mobSettings;
        var yx, Dx;
        if (Bx = [], (0, Px.P)(nx.customAttributes.health) || (Bx.push({
            str: "\n"
          }), Bx.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Bx.push({
            str: " "
          }), Bx.push({
            str: nx.customAttributes.health.toString()
          }), (0, Px.P)(xx.maxHealth) || (Bx.push({
            str: "/"
          }), Bx.push({
            str: xx.maxHealth.toString()
          }))), !(0, Px.P)(xx.attackDamage) && xx.attackDamage > 0 && (Bx.push({
            str: "\n"
          }), Bx.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Bx.push({
            str: " "
          }), Bx.push({
            str: xx.attackDamage.toString()
          })), !(0, Px.P)(xx.secondaryAttackDamage) && xx.secondaryAttackDamage > 0 && (Bx.push({
            str: "\n"
          }), Bx.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Bx.push({
            str: " "
          }), Bx.push({
            str: xx.secondaryAttackDamage.toString()
          })), (0, Px.P)(xx.baseRunningSpeed) || (Bx.push({
            str: "\n"
          }), Bx.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Bx.push({
            str: " "
          }), Bx.push({
            str: xx.baseRunningSpeed.toFixed(2)
          })), "Saddled" === xx.metaInfo) Bx.push({
          str: "\n"
        }), Bx.push({
          str: {
            translationKey: "general:has"
          }
        }), Bx.push({
          str: " "
        }), Bx.push({
          icon: null !== (yx = null === (Dx = xx.tameInfo) || void 0 === Dx ? void 0 : Dx.saddleItemName) && void 0 !== yx ? yx : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Bx.push({
            str: "\n"
          }), Bx.push({
            str: "\n"
          }), xx.petInfo && null !== (ex = xx.tameInfo) && void 0 !== ex && ex.supportsFriendship) {
          const px = bx.c.getIconsFromFriendshipPoints(xx.petInfo.friendshipPoints);
          for (const xx of px) Bx.push({
            icon: xx,
            style: {
              fontSize: "1.5em"
            }
          });
          Bx.push({
            str: "\n"
          });
          const gx = bx.c.getMobHungerLevel(xx.petInfo.lastFedAt);
          for (const xx of bx.c.hungerLevelIcons[gx]) Bx.push({
            icon: xx,
            style: {
              fontSize: "1.5em"
            }
          });
          Bx.push({
            str: " "
          }), Bx.push({
            str: bx.c.hungerLevelTranslations[gx],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (xx.tameInfo && null !== (Xx = xx.tameInfo) && void 0 !== Xx && Xx.supportsFriendship) {
          var Jx, Qx;
          let px = null !== (Jx = xx.tameInfo.likedFoods) && void 0 !== Jx ? Jx : [];
          Bx.push({
            str: "\n"
          }), Bx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bx.c.feedTextColours[bx.c.MobFoodType.Superliked]
            }
          }), Bx.push({
            str: " "
          }), null !== (Qx = xx.petInfo) && void 0 !== Qx && Qx.superlikedFoodKnown ? (Bx.push({
            icon: xx.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), px = px.filter((px => px !== xx.petInfo.superlikedFood))) : Bx.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Bx.push({
            str: "\n"
          }), Bx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bx.c.feedTextColours[bx.c.MobFoodType.Liked]
            }
          }), Bx.push({
            str: " "
          });
          for (const xx of px) Bx.push({
            icon: xx,
            style: {
              fontSize: "1.5em"
            }
          });
          Bx.push({
            str: "\n"
          }), Bx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bx.c.feedTextColours[bx.c.MobFoodType.Neutral]
            }
          }), Bx.push({
            str: " "
          });
          for (const gx of null !== (Kx = xx.tameInfo.neutralFoods) && void 0 !== Kx ? Kx : []) {
            var Kx;
            Bx.push({
              icon: gx,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Bx.push({
            str: "\n"
          }), Bx.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: bx.c.feedTextColours[bx.c.MobFoodType.Disliked]
            }
          }), Bx.push({
            str: " "
          });
          for (const gx of null !== (Wx = xx.tameInfo.dislikedFoods) && void 0 !== Wx ? Wx : []) {
            var Wx;
            Bx.push({
              icon: gx,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Bx.length > 0 ? (Bx.shift(), Bx.unshift(...(0, Ux.yb)(Hx))) : Bx = (0, Ux.yb)(Hx)
      }
      return {
        name: Tx,
        desc: Bx,
        fontStyle: null !== (hx = nx.customAttributes) && void 0 !== hx && hx.author ? "italic" : "normal"
      }
    }

    function cx(xx, px, gx, Zx) {
      const Px = fx(xx, gx),
        Ux = fx(xx, Zx);
      if (!Px) return !1;
      const bx = px[Px.name].armourReduction,
        Fx = px[Ux.name].armourReduction;
      if (Fx === bx) {
        var zx, kx, sx, ax;
        const xx = null !== (zx = null === (kx = Px.attributes.customAttributes) || void 0 === kx ? void 0 : kx.enchantmentTier) && void 0 !== zx ? zx : "Tier 0",
          px = null !== (sx = null === (ax = Ux.attributes.customAttributes) || void 0 === ax ? void 0 : ax.enchantmentTier) && void 0 !== sx ? sx : "Tier 0";
        return parseInt(xx.replace("Tier ", "")) >= parseInt(px.replace("Tier ", ""))
      }
      return bx > Fx
    }

    function vx(xx) {
      let px;
      if ("number" === typeof xx) {
        const gx = document.querySelector(`[data-inven-idx="${xx}"]`);
        if (!gx) return null;
        px = gx.getBoundingClientRect()
      } else px = xx.getBoundingClientRect();
      return {
        x: px.left + px.width / 2,
        y: px.top + px.height / 2
      }
    }
  },
  36821: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      g: () => wx,
      i: () => Nx
    });
    var Zx = gx(74),
      Px = gx(36823),
      Ux = gx(1620),
      bx = gx(6090),
      Fx = gx(3824),
      fx = gx(110),
      zx = gx(2473),
      kx = gx(1780),
      sx = gx(1526);

    function ax(xx) {
      let {
        show: px,
        onClose: gx
      } = xx;
      const {
        requestedGameNameWithVariation: Zx,
        lobbyName: Px,
        shownLobbyName: Ux
      } = (0, zx.g)("connectedGame"), ax = (0, Fx.b)(Zx, Px, !1);
      return fx.featureFlags.canUseInviteLinks && (0, sx.jsx)(bx.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: px,
        close: gx,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, sx.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, sx.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, sx.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, sx.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === ax ? (0, sx.jsx)(kx.e, {}) : ax, (0, sx.jsx)("br", {}), "Lobby Name: ", Ux, (0, sx.jsx)("br", {}), (0, sx.jsx)("br", {}), (0, sx.jsx)("br", {}), (0, sx.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, sx.jsx)(wx, {})]
        })
      })
    }

    function wx() {
      var xx;
      const px = null !== (xx = Nx(fx.featureFlags.canUseInviteLinks)) && void 0 !== xx ? xx : "Loading Link...";
      return fx.featureFlags.canUseInviteLinks && (0, sx.jsx)(Px.e, {
        text: px
      })
    }

    function Nx(xx) {
      const [px, gx] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        if (!xx) return;
        let px = !0;
        return (0, Ux.u)().then((xx => {
          px && gx(xx)
        })).catch((xx => {
          console.error("Failed to get invite link:", xx)
        })), () => {
          px = !1
        }
      }), [xx]), px
    }
  },
  36904: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(2473),
      Fx = gx(1526);

    function fx(xx) {
      const px = Math.floor(xx / 3600),
        gx = Math.floor(xx % 3600 / 60),
        Zx = Math.floor(xx % 60),
        Px = `${gx.toString().padStart(2,"0")}:${Zx.toString().padStart(2,"0")}`;
      return px > 0 ? `${px}:${Px}` : Px
    }
    const zx = (0, Zx.memo)((function(xx) {
      let {
        className: px
      } = xx;
      const {
        recording: gx,
        clipping: Zx,
        seconds: Px
      } = (0, bx.g)("replayRecorder");
      return gx || Zx ? (0, Fx.jsxs)("div", {
        className: Ux()("RecordingIndicator", {
          RecordingIndicatorClipping: !gx
        }, px),
        "data-camera-keeper": "",
        children: [(0, Fx.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Fx.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: gx ? "REC" : "CLIP"
        }), gx && (0, Fx.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: fx(Px)
        })]
      }) : null
    }))
  },
  37058: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1526);
    const bx = 21,
      Fx = 2 * Math.PI * bx;

    function fx(xx) {
      let {
        tier: px,
        state: gx,
        progress: Zx,
        size: fx = "large"
      } = xx;
      const zx = Px()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === fx,
        SeasonPassTierNodeLarge: "large" === fx,
        SeasonPassTierNodeReached: "reached" === gx,
        SeasonPassTierNodeEarning: "earning" === gx
      });
      if ("earning" !== gx || "large" === fx) return (0, Ux.jsx)("span", {
        className: zx,
        children: (0, Ux.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: px
        })
      });
      const kx = Math.max(0, Math.min(1, Zx));
      return (0, Ux.jsxs)("span", {
        className: zx,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * kx),
        children: [(0, Ux.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Ux.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Ux.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: bx
          }), (0, Ux.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: bx,
            strokeDasharray: `${kx*Fx} ${Fx}`,
            transform: "rotate(-90 28 28)"
          }), (0, Ux.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Ux.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: px
        })]
      })
    }
  },
  36823: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx
    });
    var Zx = gx(5864),
      Px = gx(1429),
      Ux = gx(4719),
      bx = gx(1770),
      Fx = gx(1526);

    function fx(xx) {
      let {
        text: px,
        shareLabel: gx
      } = xx;
      const {
        t: fx
      } = (0, Px.D)(), [zx, kx] = (0, Ux.f)(), sx = void 0 !== gx && (0, Ux.d)();
      return (0, Fx.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Fx.jsx)("div", {
          className: "CopyTextRowText",
          children: px
        }), (0, Fx.jsx)(bx.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            sx ? (0, Ux.e)(px, {
              useShareSheet: !0,
              onOutcome: xx => {
                "copied" === xx && kx()
              }
            }) : ((0, Zx.c)(px).catch((xx => {
              console.error("Failed to copy text:", xx)
            })), kx())
          },
          disabled: zx,
          children: zx ? fx("general:copied") : sx ? gx : fx("general:copy")
        })]
      })
    }
  },
  37063: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px
    });
    var Zx = gx(74);

    function Px(xx, px) {
      (0, Zx.useLayoutEffect)((() => {
        let px, gx;
        const Zx = requestAnimationFrame((() => {
          gx = setTimeout((() => {
            gx = void 0;
            const Zx = xx();
            px = "function" === typeof Zx ? Zx : void 0
          }), 0)
        }));
        return () => {
          var xx;
          cancelAnimationFrame(Zx), clearTimeout(gx), null === (xx = px) || void 0 === xx || xx()
        }
      }), px)
    }
  },
  8656: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(74),
      Px = gx(47);

    function Ux(xx, px) {
      var gx;
      const [Ux, bx] = (0, Zx.useState)(null !== (gx = Px.e.getItem(xx)) && void 0 !== gx ? gx : px);
      return [Ux, px => {
        Px.e.setItem(xx, px), bx(px)
      }]
    }
  },
  36965: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      h: () => sx
    });
    var Zx = gx(11123),
      Px = gx(32),
      Ux = gx(1764),
      bx = gx(36946),
      Fx = gx(36958);
    const fx = "bedwarsShopKey";
    let zx = null;

    function kx(xx, px) {
      const gx = (0, Fx.q)(xx, (xx => (0, bx.c)(px, xx, (0, Zx.e)(xx, null))));
      JSON.stringify(gx) !== JSON.stringify(zx) && (zx = gx, Px.m.Ak(fx, gx, !0))
    }

    function sx() {
      return (0, Ux.h)(fx, zx)
    }
  },
  36958: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      e: () => Ux,
      h: () => fx,
      j: () => wx,
      k: () => zx,
      l: () => Fx,
      o: () => Nx,
      q: () => Ix,
      u: () => ax,
      v: () => sx
    });
    var Zx = gx(36962),
      Px = gx(36946);
    const Ux = {
        columns: 6,
        maxRows: 3
      },
      bx = {
        columns: 4,
        maxRows: 4
      };

    function Fx(xx) {
      return Object.keys(xx).some((px => !!xx[px].bedwars))
    }

    function fx(xx) {
      const px = [],
        gx = [];
      for (const Zx of (0, Px.k)(xx)) {
        const Px = xx[Zx].bedwars;
        Px ? px.push({
          categoryKey: Zx,
          tab: Px.tab
        }) : gx.push({
          categoryKey: Zx,
          tab: null
        })
      }
      return [...px, ...gx]
    }

    function zx(xx) {
      return fx(xx).map((xx => {
        let {
          categoryKey: px
        } = xx;
        return px
      }))
    }

    function kx(xx, px) {
      var gx, Zx;
      return null !== (gx = null === (Zx = fx(xx).find((xx => xx.tab === px))) || void 0 === Zx ? void 0 : Zx.categoryKey) && void 0 !== gx ? gx : null
    }

    function sx(xx, px) {
      const gx = xx.bedwars;
      return null !== gx && void 0 !== gx && gx.lost ? "lost" : !1 === xx.canBuy || null !== gx && void 0 !== gx && gx.tiers && gx.tiers.owned >= gx.tiers.total ? "done" : px ? "buy" : "short"
    }

    function ax(xx) {
      return (0, Px.k)(xx).filter((px => {
        var gx;
        return !(null !== (gx = xx[px].bedwars) && void 0 !== gx && gx.board)
      }))
    }

    function wx(xx) {
      const px = [];
      for (const Px of Zx.f)
        for (const Zx in xx) {
          var gx;
          (null === (gx = xx[Zx].bedwars) || void 0 === gx ? void 0 : gx.board) === Px && px.push({
            stat: Px,
            itemKey: Zx
          })
        }
      return px
    }

    function Nx(xx, px) {
      let {
        columns: gx
      } = px, Zx = 1;
      for (const {
          categoryKey: Px,
          tab: Ux
        }
        of fx(xx)) {
        if (null === Ux) continue;
        const px = xx[Px].items,
          bx = Math.ceil(ax(px).length / gx);
        Zx = Math.max(Zx, wx(px).length > 0 ? bx + 1 : bx)
      }
      return Zx
    }

    function lx(xx, px) {
      const gx = kx(xx, "quickBuy");
      return null !== gx && Object.values(xx[gx].items).some(px)
    }

    function Ix(xx, px) {
      if (!Fx(xx)) return null;
      const gx = function(xx) {
        return null !== kx(xx, "quickBuy") ? "quickBuy" : null !== kx(xx, "upgrades") ? "upgrades" : null
      }(xx);
      return {
        opens: gx && kx(xx, gx),
        goldDot: lx(xx, px)
      }
    }
  },
  36839: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Zx
    });
    const Zx = "image/jpeg",
      Px = "jpg"
  },
  36842: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx,
      i: () => zx,
      l: () => kx
    });
    var Zx = gx(2087),
      Px = gx(5253),
      Ux = gx(110),
      bx = gx(2176),
      Fx = gx(36839);

    function fx() {
      return !(0, Ux.isMobileApp)() || Zx.appBridge.supports("photos")
    }
    async function zx(xx) {
      var px, gx;
      if ((0, Ux.isMobileApp)()) {
        const {
          saved: px
        } = await Zx.appBridge.request("photos.save", {
          data: await (0, Px.h)(xx),
          mimeType: Fx.g
        });
        return px ? "saved" : "denied"
      }
      return (0, Ux.isIOS)() && null !== (px = (gx = navigator).canShare) && void 0 !== px && px.call(gx, {
        files: [xx]
      }) ? kx(xx) : ((0, bx.d)(xx, xx.name), "saved")
    }
    async function kx(xx) {
      try {
        return await navigator.share({
          files: [xx]
        }), "shared"
      } catch (px) {
        if (px instanceof DOMException && "AbortError" === px.name) return "Fx";
        if (px instanceof DOMException && "NotAllowedError" === px.name) return "needsTap";
        throw px
      }
    }
  },
  36827: (xx, px, gx) => {
    gx.d(px, {
      d: () => Nx,
      e: () => lx,
      f: () => Ix,
      i: () => cx
    });
    var Zx = gx(24),
      Px = gx(36796),
      Ux = gx(1980),
      bx = gx(36835);
    const Fx = 64,
      fx = 8;
    async function zx(xx) {
      try {
        const px = await createImageBitmap(xx, {
          resizeWidth: Fx,
          resizeHeight: Fx,
          resizeQuality: "high"
        });
        try {
          const xx = document.createElement("canvas");
          xx.width = Fx, xx.height = Fx;
          const gx = xx.getContext("2d", {
            willReadFrequently: !0
          });
          return gx.drawImage(px, 0, 0, Fx, Fx),
            function(xx) {
              for (let px = 0; px < xx.length; px += 4)
                if (xx[px] > fx || xx[px + 1] > fx || xx[px + 2] > fx) return !1;
              return !0
            }(gx.getImageData(0, 0, Fx, Fx).data)
        } finally {
          px.close()
        }
      } catch (px) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", px), !1
      }
    }
    var kx = gx(36839);
    const sx = 8294400,
      ax = .92,
      wx = 3;
    class Nx extends Error {
      constructor(xx) {
        super(`The photo came out blank ${xx} times`), this.name = "BlankPhotoError"
      }
    }

    function lx() {
      (0, Ux.g)(), Zx.e.set({
        screenshotMode: !0
      })
    }

    function Ix() {
      Zx.e.set({
        screenshotMode: !1
      })
    }
    async function cx() {
      const xx = performance.now(),
        px = await async function(xx, px) {
          let gx = 0;
          for (; gx < wx;) {
            let Px;
            try {
              Px = await xx()
            } catch (Zx) {
              if (0 === gx) throw Zx;
              return {
                outcome: "failed",
                error: Zx,
                blanks: gx
              }
            }
            if (!await px(Px)) return {
              outcome: "saved",
              blob: Px,
              blanks: gx
            };
            gx++
          }
          return {
            outcome: "refused",
            blanks: gx
          }
        }((async () => {
          const {
            width: xx,
            height: px,
            scale: gx
          } = function(xx, px, gx) {
            const Zx = Math.max(1, xx),
              Px = Math.max(1, px),
              Ux = Math.min(Math.max(1, gx), Math.sqrt(sx / (Zx * Px)));
            return {
              width: Math.round(Zx * Ux),
              height: Math.round(Px * Ux),
              scale: Ux
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Px.devTools.capturePhoto(xx, px, {
            scale: gx,
            type: kx.g,
            quality: ax
          })).blob
        }), zx);
      if (px.blanks > 0) {
        const Zx = (0, bx.d)();
        gx.e(347).then((() => gx(45135))).then((gx => {
          let {
            reportBlankPhoto: Px
          } = gx;
          Px(px.blanks, px.outcome, xx, Zx)
        })).catch((xx => {
          console.warn("Screenshot mode: couldn't report a blank photo", xx)
        }))
      }
      switch (px.outcome) {
        case "saved":
          return new File([px.blob], function(xx) {
            const px = xx => String(xx).padStart(2, "0"),
              gx = `${xx.getFullYear()}${px(xx.getMonth()+1)}${px(xx.getDate())}`,
              Zx = `${px(xx.getHours())}${px(xx.getMinutes())}${px(xx.getSeconds())}`;
            return `bloxd-${gx}-${Zx}.${kx.d}`
          }(new Date), {
            type: kx.g
          });
        case "refused":
          throw new Nx(px.blanks);
        case "failed":
          throw px.error
      }
    }
  },
  36946: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      c: () => Ux,
      d: () => Px,
      h: () => fx,
      k: () => bx
    });
    var Zx = gx(757);

    function Px(xx, px) {
      return !(0, Zx.P)(px) && !(0, Zx.P)(xx) && px in xx
    }

    function Ux(xx, px, gx) {
      var Px, Ux;
      return (isNaN(gx) || (0, Zx.P)(px.currency) || !(0, Zx.P)(xx) && px.currency in xx && gx <= xx[px.currency].amount) && (null === (Px = px.canBuy) || void 0 === Px || Px) && !(null !== (Ux = px.hidden) && void 0 !== Ux && Ux)
    }

    function bx(xx) {
      return xx ? Object.keys(xx).sort(((px, gx) => {
        var Zx, Px, Ux, bx;
        const Fx = (null !== (Zx = null === (Px = xx[gx]) || void 0 === Px ? void 0 : Px.sortPriority) && void 0 !== Zx ? Zx : 0) - (null !== (Ux = null === (bx = xx[px]) || void 0 === bx ? void 0 : bx.sortPriority) && void 0 !== Ux ? Ux : 0);
        return 0 !== Fx ? Fx : px.localeCompare(gx)
      })) : []
    }
    const Fx = 3e3,
      fx = "openShopOnCategory"
  },
  37019: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    const Zx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Px = {
        ...Zx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Ux = {
        player: Zx,
        store: Px,
        showcase: {
          ...Px,
          target: [0, 1.9, 0]
        }
      }
  },
  36803: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    const Zx = new Set(["chunkBorders"])
  },
  36796: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      ALL_DEV_TOOLS: () => bx,
      coreDevTools: () => zx,
      devTools: () => fx
    });
    var Zx = gx(1046),
      Px = gx(1547),
      Ux = gx(36803);
    const bx = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Fx() {
      const {
        noaDevTools: xx
      } = await gx.e(303).then((() => gx(45126)));
      return xx
    }
    const fx = new class {
        constructor() {
          this.loadHost = Fx, this.tools = bx
        }
        setHost(xx) {
          this.tools = null === xx ? bx : xx.tools, this.loadHost = null === xx ? Fx : async () => xx
        }
        supports(xx) {
          return this.tools.has(xx)
        }
        async downloadScene(xx, px) {
          const gx = await this.loadHost();
          await gx.downloadScene(xx, px)
        }
        async setAmbientLightIntensity(xx) {
          const px = await this.loadHost();
          await px.setAmbientLightIntensity(xx)
        }
        async capturePhoto(xx, px, gx) {
          return (await this.loadHost()).capturePhoto(xx, px, gx)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      zx = {
        tools: Ux.c,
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
    Zx.E && fx.setHost(zx), (0, Px.J)((() => {
      fx.setHost(zx)
    }))
  },
  37012: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      e: () => zx
    });
    var Zx = gx(1887),
      Px = gx(37019);

    function Ux(xx) {
      var px;
      return {
        ...Px.d.store,
        yaw: Px.d.store.yaw + (null !== (px = Zx.d[xx].previewYaw) && void 0 !== px ? px : 0)
      }
    }

    function bx(xx, px) {
      xx instanceof Promise ? xx.then(px).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : px(xx)
    }
    class Fx {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var px;
        this.view = xx, null === (px = this.opened) || void 0 === px || px.show(xx)
      }
      resize(xx, px) {
        var gx;
        this.size = {
          width: xx,
          height: px
        }, null === (gx = this.opened) || void 0 === gx || gx.resize(xx, px)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class fx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), bx(xx, (xx => {
          if (this.closed) xx.close();
          else {
            this.opened = xx, null !== this.size && xx.resize(...this.size);
            for (const [px, gx] of this.cosmetics) xx.setCosmetic(px, gx);
            null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, px;
        return null !== (xx = null === (px = this.opened) || void 0 === px ? void 0 : px.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, px) {
        var gx;
        this.cosmetics.set(xx, px), null === (gx = this.opened) || void 0 === gx || gx.setCosmetic(xx, px)
      }
      setNametag(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.setNametag(xx)
      }
      playEmote(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.playEmote(xx)
      }
      setArmour(xx) {
        var px;
        this.armour = xx, null === (px = this.opened) || void 0 === px || px.setArmour(xx)
      }
      setParked(xx) {
        var px;
        this.parked = xx, null === (px = this.opened) || void 0 === px || px.setParked(xx)
      }
      setStill(xx) {
        var px;
        this.still = xx, null === (px = this.opened) || void 0 === px || px.setStill(xx)
      }
      setOrbit(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var px;
        await this.ready, await (null === (px = this.opened) || void 0 === px ? void 0 : px.untilDrawn(xx))
      }
      resize() {
        for (var xx, px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        this.size = gx, null === (xx = this.opened) || void 0 === xx || xx.resize(...gx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const zx = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(xx) {
        this.host = xx
      }
      setDefaultHost(xx) {
        this.makeDefault = xx
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(xx) {
        return new Fx(this.current().openMob(xx))
      }
      openPet(xx) {
        return new Fx(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new Fx(this.current().openMobLineup(xx))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, px) {
        return new fx(this.current().openCharacter(xx, px))
      }
    }
  },
  37004: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.b,
      g: () => Zx.e
    });
    var Zx = gx(37012);
    class Px {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class Ux {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Px((() => Promise.all([gx.e(93), gx.e(126), gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(97), gx.e(94), gx.e(98), gx.e(320), gx.e(95), gx.e(96), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(348), gx.e(294), gx.e(311), gx.e(325), gx.e(328), gx.e(100), gx.e(285), gx.e(124), gx.e(300), gx.e(227), gx.e(145), gx.e(99), gx.e(191)]).then((() => gx(45152))))), this.characterScene = new Px((() => Promise.all([gx.e(93), gx.e(126), gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(97), gx.e(94), gx.e(98), gx.e(320), gx.e(95), gx.e(96), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(180), gx.e(348), gx.e(294), gx.e(311), gx.e(325), gx.e(328), gx.e(100), gx.e(285), gx.e(124), gx.e(300), gx.e(227), gx.e(273), gx.e(145), gx.e(99), gx.e(312), gx.e(189)]).then((() => gx(45266)))))
      }
      openMob(xx) {
        return this.mobScene.run((px => px.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((px => px.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((px => px.openMobLineupPreview(xx)))
      }
      openCharacter(xx, px) {
        return this.characterScene.run((gx => gx.openCharacterPreview(xx, px)))
      }
    }
    Zx.e.setDefaultHost((() => new Ux))
  },
  36835: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      g: () => Px
    });
    let Zx = null;

    function Px() {
      Zx = performance.now()
    }

    function Ux() {
      return Zx
    }
  },
  36962: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      f: () => Px
    });
    const Zx = "bedwarsQuickBuy",
      Px = ["damage", "protection", "generator"]
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);