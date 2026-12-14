export const id = 201;
export const ids = [201];
export const modules = {
  37795: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      EverythingMenu: () => RO
    });
    var Zp = gp(64),
      Tp = gp(79),
      zp = gp(1437),
      Op = gp(1233),
      Dp = gp(4239),
      ap = gp(106),
      Bp = gp(1521),
      Ip = gp(2611),
      lp = gp(6611),
      bp = gp(1903),
      jp = gp(18),
      qp = gp(1401),
      Cp = gp(1415),
      ip = gp(1946),
      Up = gp(432),
      rp = gp(776),
      dp = gp(848),
      Vp = gp(37808),
      vp = gp(2550),
      Sp = gp(4961),
      Rp = gp(1894),
      Fp = gp(37802),
      Ap = gp(923),
      yp = gp(1981);
    const sp = /party\s*voice/i;
    let Jp = !1;

    function Lp(pp) {
      return Object.keys(pp).some((pp => pp.startsWith("__reactFiber$")))
    }
    const kp = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function Mp(pp) {
      var op;
      return (null !== (op = pp.textContent) && void 0 !== op ? op : "").replace(/\s+/g, " ").trim()
    }

    function np(pp) {
      for (const op of function(pp) {
          const op = new Set;
          for (const gp of pp.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) op.add(gp);
          for (const gp of [pp, ...pp.querySelectorAll(kp)])
            for (const pp of gp.children) op.add(pp);
          return [...op]
        }(pp))
        if (!Lp(op) || !op.matches(kp) && sp.test(Mp(op))) return op;
      return null
    }

    function Xp(pp) {
      return pp.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const mp = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Wp(pp) {
      const op = document.createTreeWalker(pp, NodeFilter.SHOW_TEXT, {
        acceptNode: pp => {
          var op, gp;
          return mp.has(null !== (op = null === (gp = pp.parentElement) || void 0 === gp ? void 0 : gp.tagName.toUpperCase()) && void 0 !== op ? op : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let zp = op.nextNode(); null !== zp; zp = op.nextNode()) {
        var gp;
        const pp = (null !== (gp = zp.textContent) && void 0 !== gp ? gp : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== pp) {
          var Zp, Tp;
          return (null !== (Zp = null === (Tp = pp.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Tp ? void 0 : Tp[0]) && void 0 !== Zp ? Zp : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function cp(pp, op) {
      const gp = Xp(op).slice(0, 40) || "blank";
      return `${(Xp(pp.toLowerCase())||"none").slice(0,Math.max(23,Ap.ob-1-gp.length))}:${gp}`.slice(0, Ap.ob)
    }
    var Gp = gp(37813),
      wp = gp(37845),
      Pp = gp(37850),
      Hp = gp(1954),
      Yp = gp(1875),
      xp = gp(5366),
      Qp = gp(2279),
      Ep = gp(1962),
      hp = gp(9338),
      tp = gp(37887),
      ep = gp(4432),
      fp = gp(1620);

    function Kp(pp) {
      let {
        setApplySettingsCallback: op
      } = pp;
      const {
        clientEscMenuOptions: gp
      } = (0, jp.m)(["clientEscMenuOptions"]), [Tp, zp] = (0, Zp.useState)(!1), [Op, Dp] = (0, Zp.useState)(!1), [ap, Bp] = (0, Zp.useState)(6400), [Ip, lp] = (0, Zp.useState)(3600), [bp, qp] = (0, Zp.useState)(!1), [Cp, ip] = (0, Zp.useState)(!1);

      function Up(pp) {
        const op = "screenshot" === pp ? Dp : zp;
        op(!0);
        const gp = bp ? "normals" : Cp ? "depth" : null;
        tp.devTools.downloadScene(pp, {
          width: ap,
          height: Ip,
          colouring: gp
        }).catch((pp => {
          console.error("Couldn't download the scene", pp)
        })).finally((() => {
          op(!1)
        }))
      }
      return (0, fp.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, fp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, fp.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, fp.jsx)(Hp.d, {
            onClick: ep.h,
            children: "Open Console"
          })]
        }), (0, fp.jsx)(hp.d, {
          label: "Disable Ambient Occlusion",
          checked: gp.disableAmbientOcclusion,
          onClick: pp => {
            jp.b.setClientEscMenuOptions({
              disableAmbientOcclusion: pp
            }), op(hp.m)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), tp.devTools.supports("ambientLight") && (0, fp.jsx)(hp.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: gp.ambientLightIntensity,
          onChange: pp => {
            tp.devTools.setAmbientLightIntensity(pp).then((() => {
              jp.b.setClientEscMenuOptions({
                ambientLightIntensity: pp
              })
            })).catch((pp => {
              console.error("Couldn't set the ambient light", pp)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), tp.devTools.supports("weaponRaycasts") && (0, fp.jsx)(hp.d, {
          label: "Show Weapon Raycasts",
          checked: gp.showWeaponRaycasts,
          onClick: pp => {
            jp.b.setClientEscMenuOptions({
              showWeaponRaycasts: pp
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, fp.jsx)(hp.d, {
          label: "Hide Nametags",
          checked: gp.hideNametags,
          onClick: pp => {
            jp.b.setClientEscMenuOptions({
              hideNametags: pp
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), tp.devTools.supports("sceneDownload") && (0, fp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, fp.jsx)(hp.d, {
            label: "Apply normal-based coloring",
            checked: bp,
            onClick: pp => {
              qp(pp), pp && ip(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, fp.jsx)(hp.d, {
            label: "Apply depth-based coloring",
            checked: Cp,
            onClick: pp => {
              ip(pp), pp && qp(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, fp.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, fp.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, fp.jsx)(Qp.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (pp, op) => {
                const gp = parseInt(pp) || 6400;
                Bp(gp)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: ap.toString()
            }), (0, fp.jsx)("span", {
              children: "X"
            }), (0, fp.jsx)(Qp.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (pp, op) => {
                const gp = parseInt(pp) || 3600;
                lp(gp)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: Ip.toString()
            }), (0, fp.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, fp.jsxs)(Hp.d, {
                onClick: () => {
                  Up("screenshot")
                },
                disabled: Op,
                children: [Op && (0, fp.jsx)(Ep.d, {}), "Download Screenshot"]
              }), (0, fp.jsxs)(Hp.d, {
                onClick: () => {
                  Up("glb")
                },
                disabled: Tp,
                children: [Tp && (0, fp.jsx)(Ep.d, {}), "Download GLB"]
              })]
            })]
          }), (0, fp.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    gp(37898);
    var Np = gp(3970),
      po = gp(5547),
      oo = gp(1446),
      go = gp(6889),
      Zo = gp(37906),
      To = gp(4733),
      zo = gp(4755),
      Oo = gp(2023),
      Do = gp(1597),
      ao = gp(804),
      Bo = gp(2792),
      Io = gp(2907),
      bo = gp(2011),
      jo = gp(441),
      qo = gp(738),
      Co = gp(4149),
      io = gp(2735),
      Uo = gp(6478),
      ro = gp(37912),
      Vo = gp(37921),
      vo = gp(6378),
      So = gp(4739),
      Ro = gp(37923),
      Fo = gp(3170),
      Ao = gp(4570),
      yo = gp(2707),
      so = gp(37945),
      Jo = gp(37953),
      Lo = gp(1396),
      ko = gp.n(Lo),
      Mo = gp(1607),
      no = gp(1556),
      Xo = gp(37959),
      mo = gp(5478),
      Wo = gp(4547),
      co = gp(4199);

    function Go() {
      const {
        t: pp
      } = (0, Bp.D)(), {
        data: op,
        failed: gp
      } = (0, Wo.l)(mo.f, !0);
      return 0 === (null === op || void 0 === op ? void 0 : op.length) || null === op && !gp ? null : (0, fp.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, fp.jsx)("div", {
          className: "AccountSettingsLabel",
          children: pp("paymentHistory:title")
        }), null === op && gp && (0, fp.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: pp("paymentHistory:loadFailed")
        }), null !== op && (0, fp.jsx)("ul", {
          className: "PaymentHistoryList",
          children: op.map((op => (0, fp.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, fp.jsx)(co.d, {
              entry: op
            }), (0, fp.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, fp.jsx)("div", {
                children: (0, co.g)(pp, op)
              }), (0, fp.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(op.at).toLocaleDateString(), "number" === typeof op.orderId && ` \xb7 ${pp("paymentHistory:order",{orderId:op.orderId})}`]
              })]
            })]
          }, (0, mo.b)(op))))
        })]
      })
    }
    var wo = gp(5136),
      Po = gp(1571),
      Ho = gp(1840),
      uo = gp(1190),
      Yo = gp(1531),
      xo = gp(1803),
      Qo = gp(2958),
      Eo = gp(37930),
      ho = gp(37961),
      to = gp(6917);

    function eo() {
      const {
        userContext: pp,
        isUserContextUpdating: op
      } = (0, zp.d)(), {
        t: gp
      } = (0, Bp.D)(), [Tp, Op] = (0, Zp.useState)(!1), [Dp, Ip] = (0, Zp.useState)(null), [lp, bp] = (0, Zp.useState)(null), qp = (0, Qo.d)(), Cp = op || Tp, ip = Tp || op && (null === lp || void 0 === lp ? void 0 : lp.account) === pp.whamm;
      return (0, fp.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, fp.jsxs)(Hp.T, {
          onClick: async function() {
            if (!Tp) {
              Op(!0);
              try {
                const op = await async function() {
                  const [op, Zp] = await Promise.all([(0, Eo.d)(), Ko(pp)]);
                  if (!qp.current) return Po.b.ok();
                  const Tp = (0, Do.d)(pp.getPlayerName(), !ap.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await Ho.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Tp
                        }
                      },
                      subtitle: (0, fp.jsx)(ho.f, {
                        warning: fo(pp.hasLogin(), Zp),
                        subscriptions: op
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Zp ? gp("auth:deleteAccountTypedConfirm", {
                        playerName: Tp
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return Po.b.ok();
                  const zp = await (0, oo.postJsonWithMetricsCookiesAndJsonResponse)(`${Yo.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: jp.b.get("gameState")
                  }, {
                    retries: 3
                  }, pp.getMetricsCookies());
                  if (zp.error) return Po.b.error(zp.error);
                  const {
                    deletion: Op
                  } = zp;
                  return await Ho.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, fp.jsx)(ho.b, {
                      deletion: Op
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, dp.isDiscordClient)() && (0, xo.q)("User deleted their account"), to.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), bp({
                    account: pp.whamm
                  }), (0, go.i)(pp.whamm, {
                    keepStoredGuest: !0
                  }), Po.b.ok()
                }(), Zp = op.isError() ? op.asError().message : null;
                Ip(Zp)
              } catch (op) {
                console.error("Failed to delete account:", op), Ip(gp("auth:genericDeleteAccountError"))
              }
              Op(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Cp,
          children: [ip && (0, fp.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, fp.jsx)(Ep.d, {})
          }), gp("auth:deleteAccount")]
        }), Dp && (0, fp.jsx)("div", {
          className: "DeleteAccountError",
          children: Dp
        })]
      })
    }

    function fo(pp, op) {
      return (0, dp.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : pp ? "auth:deleteAccountLossWarning" : op ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function Ko(pp) {
      try {
        const {
          accountCreatedAt: op
        } = await (0, uo.m)(bo.d.getPlayerProfile(pp, {
          lowerCaseName: pp.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== op && Date.now() - op >= 7 * jo.l
      } catch (op) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", op), !0
      }
    }
    gp(37967);
    var No = gp(5230),
      pg = gp(6346),
      og = gp(6339);

    function gg() {
      const {
        t: pp
      } = (0, Bp.D)(), {
        data: op,
        failed: gp
      } = (0, Wo.l)(No.e, !0), Zp = null === op ? null : (0, No.g)(op);
      return (0, fp.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, fp.jsx)("div", {
          className: "AccountSettingsLabel",
          children: pp("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Zp && !gp && (0, fp.jsx)(Ep.d, {}), null === Zp && gp && (0, fp.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [pp("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, fp.jsx)(Hp.d, {
            className: "SmallTextLight",
            onClick: () => {
              No.e.refresh()
            },
            children: pp("general:tryAgain")
          })]
        }), 0 === (null === Zp || void 0 === Zp ? void 0 : Zp.length) && (0, fp.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: pp("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Zp && Zp.length > 0 && (0, fp.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Zp.map((op => {
            let {
              name: gp,
              exclusion: Zp
            } = op;
            const Tp = og.h[Zp];
            return (0, fp.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, fp.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: gp
              }), (0, fp.jsx)(Hp.f, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, pg.i)(Tp, gp, {
                    chatMessage: null
                  })
                },
                children: pp(og.k[Tp].text)
              })]
            }, gp)
          }))
        })]
      })
    }
    const Zg = (0, Zp.memo)((function(pp) {
      var op, gp;
      let {
        inGame: Tp
      } = pp;
      const {
        t: Op,
        selectedLanguage: Dp
      } = (0, Bp.D)(), {
        hideSocialLocationFrom: Ip
      } = (0, jp.m)(["hideSocialLocationFrom"]), lp = (0, yo.usePurchasesAllowed)(), bp = (0, wo.i)();
      (0, So.f)();
      const Cp = (0, Np.d)(),
        {
          userContext: ip,
          isUserContextUpdating: Up
        } = (0, zp.d)(),
        [rp, Vp] = (0, Zp.useState)(null !== (op = ip.getPlayerName()) && void 0 !== op ? op : ""),
        [vp, Sp] = (0, Zp.useState)(null),
        Rp = (0, jo.mc)((0, Bp.o)(Dp.code, "general:timeLeft"), ip.superRankInfo),
        Fp = null === (gp = (0, so.b)(!0)) || void 0 === gp ? void 0 : gp.text,
        Ap = Date.now(),
        sp = (0, io.i)(Ap),
        Jp = (0, Co.u)(Ap),
        Lp = (0, io.e)(Ap),
        kp = (0, Co.n)(sp.id),
        {
          purchasing: Mp,
          error: np,
          purchase: Xp
        } = (0, To.d)(zo.c),
        mp = Lp && (0, fp.jsxs)(Hp.m, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, Ao.c)({
              productId: Jp.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, fp.jsx)(Co.h, {}), Op(kp.giftKey)]
        }),
        Wp = (0, Co.l)(ip.getPlayerRanks(), Ap),
        cp = (0, Co.r)(ip.superRankInfo, Ap),
        Gp = (0, Vo.d)(),
        wp = (0, vo.d)(null !== cp && void 0 !== cp ? cp : Ap, "superRankEnds:settingsLine"),
        Pp = sp.id !== qo.t.id || (0, jo.Dc)(ip.superRankInfo),
        xp = Pp && !Wp && (0, jo.Dc)(ip.superRankInfo) ? ip.superRankInfo : null,
        tp = Rp ? Op("general:timeLeft", {
          time: Rp
        }) : !(Pp && lp) && Fp,
        [ep, Kp] = (0, Zp.useState)(!1),
        [Lo, mo] = (0, Zp.useState)(!1),
        Wo = (0, Zp.useRef)(null),
        co = (0, Zp.useRef)(null);
      (0, po.b)(co, Tp);
      const Po = (0, Bo.e)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Ho = ip !== oo.NULL_USER_CONTEXT && !ip.isLoggedIn(),
        uo = Ho && 0 !== (null === Po || void 0 === Po ? void 0 : Po.length),
        Yo = Ho && !ip.hasLogin(),
        [xo, Qo] = (0, Zp.useState)([]),
        [Eo, ho] = (0, Zp.useState)(!1),
        to = ip.playerHasRank("youtuber"),
        fo = (0, Zp.useCallback)((() => bo.d.getPlayerProfile(ip, {
          lowerCaseName: ip.getPlayerName().toLowerCase()
        }).then((pp => {
          Qo(pp.socialLinks)
        })).catch((pp => {
          console.error("Failed to refresh social links", pp)
        }))), [ip]);

      function Ko(pp) {
        pp !== rp && ((0, Do.l)(pp) ? (pp = (0, Do.m)(pp), Sp(Op("homePage:nameCharacters"))) : Sp(null), Wo.current && (Wo.current.value = pp), Vp(pp))
      }
      return (0, Zp.useEffect)((() => {
        const pp = setInterval(Cp, 1e3);
        return () => {
          clearInterval(pp)
        }
      }), [Cp]), (0, Zp.useEffect)((() => {
        var pp;
        Vp(null !== (pp = ip.getPlayerName()) && void 0 !== pp ? pp : "")
      }), [ip]), (0, Zp.useEffect)((() => {
        if (!to || Up) return;
        let pp = !1;
        return ho(!0), Qo([]), bo.d.getPlayerProfile(ip, {
          lowerCaseName: ip.getPlayerName().toLowerCase()
        }).then((op => {
          pp || Qo(op.socialLinks)
        })).catch((pp => {
          console.error("Failed to load social links", pp)
        })).finally((() => {
          pp || ho(!1)
        })), () => {
          pp = !0
        }
      }), [to, Up, ip]), (0, fp.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Tp && (0, fp.jsx)(Mo.b, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: Op("settingsMenu:accountSettingsInGameWarning")
        }), (0, fp.jsxs)("div", {
          ref: co,
          className: ko()("AccountSettingsLockable", {
            AccountSettingsLocked: Tp
          }),
          "data-pad-ignore": Tp || void 0,
          children: [(0, fp.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, fp.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [Op("homePage:discordNamePopupTitle"), (0, fp.jsxs)(Oo.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, ao.i)({
                  name: ip.getPlayerName()
                }),
                onClick: () => {
                  qp.b.close()
                },
                children: [(0, fp.jsx)(Yp.e, {
                  name: "arrow-up-right-from-square"
                }), " ", Op("profileCard:viewProfile")]
              })]
            }), (0, fp.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, fp.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [ap.featureFlags.canChangeName && (0, fp.jsx)(Qp.b, {
                  className: "EnterName",
                  placeholderText: Op("homePage:enterName"),
                  maxLength: Do.i,
                  defaultValue: rp,
                  onValueChange: pp => {
                    Ko(pp)
                  },
                  forcedText: ep || !ap.featureFlags.canChangeName ? rp : null,
                  blurOnEnter: !0,
                  domRef: Wo
                }), (0, fp.jsx)(Hp.d, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    Ko((0, Do.h)())
                  },
                  children: (0, fp.jsx)(Yp.e, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !ap.featureFlags.canChangeName && (0, fp.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Do.d)(rp, !ap.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, fp.jsx)(Hp.d, {
                className: "ChooseNameButton",
                disabled: ep || rp === ip.getPlayerName(),
                onClick: () => {
                  rp.length < Do.k ? Sp(Op("homePage:changeNameMinLengthError", {
                    length: Do.k
                  })) : rp.length > Do.i ? Sp(Op("homePage:changeNameMaxLengthError", {
                    length: Do.i
                  })) : (Kp(!0), Sp(null), (0, Zo.h)(ip, rp).then((pp => {
                    Kp(!1), "taken" === pp.outcome ? Sp(Op("homePage:nameTaken")) : "refused" === pp.outcome ? Sp(pp.message) : "failed" === pp.outcome && Sp(Op((0, Zo.g)(pp.failure)))
                  })))
                },
                children: Op("general:choose")
              })]
            }), vp && (0, fp.jsx)("div", {
              className: "ChooseAccNameError",
              children: vp
            })]
          }), (0, fp.jsx)(hp.d, {
            label: (() => {
              if ((0, no.n)(Ip)) {
                const pp = (0, Bp.o)(Dp.code, "general:timeLeft"),
                  op = (0, jo.bb)(pp, Date.now(), Ip + no.l);
                return `${Op("settingsMenu:hideSocialLocation")} (${Op("general:timeLeft",{time:op})})`
              }
              return Op("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const pp = !(0, no.n)(Ip);
              (0, yp.reportAnalyticsClick)({
                id: "social.hide_location",
                value: pp ? "on" : "off"
              }), mo(!0), bo.d.setHideSocialLocation(ip, pp).then((() => {
                jp.b.set({
                  hideSocialLocationFrom: pp ? Date.now() : null
                })
              })).finally((() => {
                mo(!1)
              }))
            },
            checked: (0, no.n)(Ip),
            disabled: Lo
          }), to && (0, fp.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, fp.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Op("settingsMenu:socialLinks")
            }), Eo && (0, fp.jsx)(Ep.d, {}), !Eo && (0, fp.jsx)(Xo.e, {
              socialLinks: xo,
              editable: !0,
              userContext: ip,
              onLinksUpdated: fo
            })]
          }), (0, fp.jsxs)("div", {
            className: "SettingBox",
            children: [(0, fp.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Op(uo ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, fp.jsx)(Io.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), ap.featureFlags.useLogin && (null !== ip.loggedInInfo || ip.isLoggedIn()) && (0, fp.jsxs)(fp.Fragment, {
              children: [(0, fp.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, fp.jsxs)(Hp.T, {
                onClick: () => {
                  (0, go.i)(ip.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: ip.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, fp.jsx)(Yp.e, {
                  name: "right-from-bracket"
                }), Op("auth:signOut")]
              })]
            })]
          }), null !== xp && (0, fp.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, fp.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, fp.jsx)(Co.g, {
                tierId: xp.tier
              })
            }), (0, fp.jsx)(Ro.d, {})]
          }), !Wp && lp && (0, fp.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, fp.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, fp.jsx)(Co.g, {
                tierId: sp.id
              })
            }), null !== cp && (0, fp.jsx)(Uo.c, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: cp,
              timeLeft: Gp ? wp : void 0
            }), (0, fp.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, fp.jsxs)(Hp.m, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, Fo.l)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, fp.jsx)(Co.h, {}), Op(null !== cp ? "store:upgradeToHyperRank" : kp.getKey)]
              }), null !== cp && (0, fp.jsx)(ro.b, {
                className: "AccountSettingsHyperRankProlong"
              }), mp]
            }), (0, fp.jsx)(wo.c, {
              ...bp
            })]
          }), Wp && (0, fp.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, fp.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, fp.jsx)(Co.g, {
                tierId: sp.id
              }), tp && (0, fp.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", tp, ")"]
              })]
            }), Pp && (0, fp.jsx)(Ro.d, {}), lp && Lp && (0, fp.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, jo.Dc)(ip.superRankInfo) && (0, fp.jsx)(Jo.d, {
                subscribable: sp.id === qo.g.id,
                days: Jp.product.days,
                price: Jp.price,
                buying: Mp,
                onBuyDays: () => {
                  Xp(Jp.id, "accountSettings")
                }
              }), mp]
            }), np && (0, fp.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: Op(np)
            }), (0, fp.jsx)(wo.c, {
              ...bp
            })]
          }), (0, fp.jsx)(Go, {}), ap.featureFlags.useSocialFeatures && (0, fp.jsx)(gg, {}), (0, fp.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, fp.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, fp.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: Op(Tg(Yo, uo))
              }), (0, dp.isDiscordClient)() && (0, fp.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: Op("auth:discordActivityKickWarning")
              }), (0, fp.jsx)(eo, {})]
            }), (0, fp.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: Op(Yo ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function Tg(pp, op) {
      return pp ? op ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    gp(37973);
    var zg = gp(37975),
      Og = gp(5319),
      Dg = gp(1574),
      ag = gp(1941),
      Bg = gp(37991),
      Ig = gp(38010);
    const lg = [.8, .9, 1, 1.1, 1.25],
      bg = (0, Zp.memo)((function(pp) {
        let {
          inGame: op
        } = pp;
        const {
          t: gp,
          selectedLanguage: Zp
        } = (0, Bp.D)(), {
          clientEscMenuOptions: Tp,
          showDebugOverlay: zp,
          isTouchScreen: Op
        } = (0, jp.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Ip = (0, Dp.h)("hideCoordinates");
        let lp = "settingsMenu:showCoordinates",
          bp = "settingsMenu:showChunkCoordinates";

        function qp(pp) {
          const op = new Intl.DisplayNames([pp], {
            type: "language"
          }).of(pp);
          return op.charAt(0).toUpperCase() + op.slice(1)
        }
        return Ip && (lp = "settingsMenu:showCoordinatesHidden", bp = "settingsMenu:showChunkCoordinatesHidden"), (0, fp.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [op && ap.featureFlags.canUseInviteLinks && (0, fp.jsxs)("div", {
            className: "SettingBox",
            children: [(0, fp.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: gp("settingsMenu:inviteLink")
            }), (0, fp.jsx)(zg.h, {})]
          }), (0, fp.jsxs)("div", {
            className: "SettingBox",
            children: [(0, fp.jsx)("div", {
              className: "SliderText SettingsMenuLanguageLabel",
              children: gp("settingsMenu:language")
            }), (0, fp.jsx)(Og.d, {
              options: Object.entries(Bp.j).map((pp => {
                let [op, gp] = pp;
                return {
                  label: (0, fp.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, fp.jsx)("img", {
                      src: gp.flagImg,
                      alt: "flag"
                    }), (0, fp.jsxs)("span", {
                      children: [qp(op), " ", (0, fp.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", op, ")"]
                      })]
                    })]
                  }),
                  value: op
                }
              })),
              value: Zp.code,
              onChange: pp => {
                Dg.f.get().setCurrentLanguage(pp.value)
              }
            })]
          }), (0, fp.jsx)(hp.f, {
            label: gp("settingsMenu:uiSize"),
            options: lg.map((pp => ({
              value: String(pp),
              label: `${Math.round(100*pp)}%`
            }))),
            value: String(Tp.uiSize),
            onChange: pp => {
              jp.b.setClientEscMenuOptions({
                uiSize: Number(pp)
              })
            },
            circleInfoText: gp("settingsMenu:uiSizeInfo")
          }), op && Op && (0, Ig.c)() && (0, fp.jsx)(Bg.c, {}), !(0, ap.isMobileApp)() && (0, ag.h)() && ap.featureFlags.useForceRotateForceFullscreenOverlay && (0, fp.jsx)(hp.d, {
            label: gp("settingsMenu:disableFullscreenMode"),
            checked: Tp.disableFullscreen,
            onClick: pp => {
              jp.b.setClientEscMenuOptions({
                disableFullscreen: pp
              })
            }
          }), (0, fp.jsxs)("div", {
            className: "SettingBoxGroup",
            children: [(0, fp.jsx)(hp.d, {
              label: gp(lp),
              checked: Tp.showCoordinates,
              onClick: pp => {
                jp.b.setClientEscMenuOptions({
                  showCoordinates: pp
                })
              },
              disabled: Ip
            }), (0, fp.jsx)(hp.d, {
              label: gp(bp),
              checked: Tp.showChunkCoordinates,
              onClick: pp => {
                jp.b.setClientEscMenuOptions({
                  showChunkCoordinates: pp
                })
              },
              disabled: Ip
            }), (0, fp.jsx)(hp.d, {
              label: gp("settingsMenu:showFps"),
              checked: Tp.showFPS,
              onClick: pp => {
                jp.b.setClientEscMenuOptions({
                  showFPS: pp
                })
              }
            }), (0, xo.y)() && (0, fp.jsx)(hp.d, {
              label: gp("settingsMenu:showChat"),
              checked: Tp.showChat,
              onClick: pp => {
                jp.b.setClientEscMenuOptions({
                  showChat: pp
                })
              }
            }), (0, fp.jsx)(hp.d, {
              label: gp("settingsMenu:showDebugOverlay"),
              checked: zp,
              onClick: pp => {
                jp.b.set({
                  showDebugOverlay: pp
                })
              }
            }), (0, fp.jsx)(hp.d, {
              label: gp("settingsMenu:showNewItemIndicator"),
              checked: Tp.showNewItemIndicator,
              onClick: pp => {
                jp.b.setClientEscMenuOptions({
                  showNewItemIndicator: pp
                })
              }
            }), (0, fp.jsx)(hp.d, {
              label: gp("settingsMenu:showTeamSymbols"),
              checked: Tp.showTeamSymbols,
              onClick: pp => {
                jp.b.setClientEscMenuOptions({
                  showTeamSymbols: pp
                })
              },
              circleInfoText: gp("settingsMenu:showTeamSymbolsInfo")
            })]
          })]
        })
      }));

    function jg(pp) {
      return `${Math.round(100*pp)}%`
    }
    const qg = (0, Zp.memo)((function() {
      const {
        t: pp
      } = (0, Bp.D)(), {
        soundVolume: op,
        musicVolume: gp,
        clientEscMenuOptions: Zp
      } = (0, jp.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, fp.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, fp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, fp.jsx)(hp.i, {
            name: pp("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: gp,
            onChange: pp => {
              jp.b.set({
                musicVolume: Math.round(100 * pp) / 100
              })
            },
            format: jg
          }), (0, fp.jsx)(hp.i, {
            name: pp("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: op,
            onChange: pp => {
              jp.b.set({
                soundVolume: Math.round(100 * pp) / 100
              })
            },
            format: jg
          })]
        }), (0, fp.jsx)(hp.d, {
          label: pp("settingsMenu:showSoundDirections"),
          checked: Zp.showSoundDirections,
          onClick: pp => {
            jp.b.setClientEscMenuOptions({
              showSoundDirections: pp
            })
          },
          circleInfoText: pp("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var Cg = gp(1164),
      ig = gp(38012),
      Ug = gp(4467),
      rg = gp(38017),
      dg = gp(3123);
    const Vg = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      vg = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Sg(pp) {
      let {
        setting: op,
        value: gp
      } = pp;
      const {
        t: Tp
      } = (0, Bp.D)(), zp = (0, Qo.d)(), [Op, Dp] = (0, Zp.useState)(null), [ap, Ip] = (0, Zp.useState)(!1), [lp, bp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        "remindersOn" === op && (0, dg.f)().then((pp => {
          zp.current && bp((() => pp))
        }), (pp => {
          console.error("Couldn't tell whether this device can take push notifications:", pp)
        }))
      }), [op, zp]), (0, fp.jsx)(hp.d, {
        className: ko()({
          DailyDropSettingFailed: ap
        }),
        label: Tp(vg[op].label),
        checked: null !== Op && void 0 !== Op ? Op : gp,
        note: ap ? Tp("dailyDrop:settingFailed") : void 0,
        onClick: pp => {
          null === Op && (Dp(pp), Ip(!1), pp && null !== lp && lp().catch((pp => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", pp)
          })), (0, Ug.n)("daily_drop.setting", `${vg[op].reportAs}_${pp?"on":"off"}`), "remindersOn" === op && (0, rg.h)(), (0, Ug.r)("hidden" === op ? {
            hidden: pp
          } : {
            remindersOn: pp
          }).catch((pp => {
            console.error(`Failed to save the Lucky Skin Block's ${op} setting:`, pp), zp.current && Ip(!0)
          })).finally((() => {
            zp.current && Dp(null)
          })))
        }
      })
    }
    const Rg = (0, Zp.memo)((function() {
      const {
        t: pp
      } = (0, Bp.D)(), {
        clientEscMenuOptions: op
      } = (0, jp.m)(["clientEscMenuOptions"]), {
        userContext: gp
      } = (0, zp.d)(), Zp = gp.dailyDrop;
      return (0, fp.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [ap.featureFlags.useSocialFeatures && (0, fp.jsx)(hp.f, {
          label: pp("notificationSettings:friendRequests"),
          options: Cg.b.map((op => ({
            value: op,
            label: pp(Vg[op].label)
          }))),
          value: op.friendRequestNotifications,
          onChange: pp => {
            jp.b.setClientEscMenuOptions({
              friendRequestNotifications: pp
            })
          },
          circleInfoText: (0, fp.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Cg.b.map((op => (0, fp.jsxs)("div", {
              children: [(0, fp.jsx)("b", {
                children: pp(Vg[op].label)
              }), ": ", pp(Vg[op].info)]
            }, op)))
          })
        }), ap.featureFlags.useSocialFeatures && (0, fp.jsx)(hp.d, {
          label: pp("settingsMenu:showFriendOnlineToasts"),
          checked: op.showFriendOnlineToasts,
          onClick: pp => {
            jp.b.setClientEscMenuOptions({
              showFriendOnlineToasts: pp
            })
          }
        }), null !== Zp && (0, fp.jsxs)(fp.Fragment, {
          children: [(0, fp.jsx)(Sg, {
            setting: "remindersOn",
            value: Zp.remindersOn
          }), (0, fp.jsx)(Sg, {
            setting: "hidden",
            value: Zp.hidden
          })]
        }), (0, fp.jsx)(ig.d, {})]
      })
    }));
    var Fg = gp(937),
      Ag = gp(1064),
      yg = gp(1125),
      sg = gp(5617),
      Jg = gp(5614),
      Lg = gp(20),
      kg = gp(38024),
      Mg = gp(38027),
      ng = gp(38041),
      Xg = gp(6613),
      mg = gp(38057),
      Wg = gp(38066),
      cg = gp(38069),
      Gg = gp(33);

    function wg(pp) {
      var op, Tp, zp;
      let {
        minChunkAddDist: Op,
        getValue: Ip,
        onChange: lp,
        setApplySettingsCallback: bp
      } = pp;
      const {
        t: qp
      } = (0, Bp.D)(), {
        clientEscMenuOptions: Cp
      } = (0, jp.m)(["clientEscMenuOptions", "showDistantNametags"]), [, dp] = (0, Zp.useReducer)((pp => pp + 1), 0);
      (0, ip.f)("updatedChunkLoadDist", dp);
      const vp = (0, Zp.useRef)(Cp.antiAliasing),
        Sp = (0, Zp.useRef)(Cp.useWebGpu),
        [Rp, Ap] = (0, Zp.useState)(null),
        [yp, sp] = (0, Zp.useState)(!1),
        [Jp, Lp] = (0, Zp.useState)((() => (0, Jg.d)(ap.featureFlags.settings.canUseShaderPacks))),
        [kp] = (0, Zp.useState)((() => jp.b.isWebGpuDefaultOff())),
        [Mp] = (0, Zp.useState)(Ag.m),
        [np] = (0, Zp.useState)(yg.h),
        [Xp] = (0, Zp.useState)((() => !0 === Gg.j.getItem(Up.mc)));
      (0, Zp.useEffect)((() => {
        let pp = !1;
        return (0, ap.hasUsableWebGpuAdapter)().then((async op => {
          const gp = !op && await (0, cg.d)();
          pp || (Ap(op || gp), sp(gp))
        })), (0, Jg.j)(ap.featureFlags.settings.canUseShaderPacks) && (0, sg.c)().then((async op => {
          const Zp = null !== op && await async function(pp) {
            const [{
              isShaderPackActive: op
            }, {
              loadPageShaderPackCompiler: Zp
            }] = await Promise.all([gp.e(183).then((() => gp(9314))), Promise.all([gp.e(104), gp.e(176)]).then((() => gp(9287)))]);
            return op(pp, await Zp())
          }(op);
          pp || Lp(Zp)
        })), () => {
          pp = !0
        }
      }), []);
      const mp = (!(Jp && !Xp) || !yp) && Rp,
        Wp = (0, Mg.e)(Cp.useWebGpu, mp, Jp, kp, Mp, np),
        cp = (0, Dp.h)("lightingOverride"),
        Gp = !(0, rp.G)(cp);
      let wp = "settingsMenu:enableLighting";
      Gp && (wp = cp ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Pp = pp => {
          var op, gp;
          const Zp = null !== (op = pp.antiAliasing) && void 0 !== op ? op : Cp.antiAliasing,
            Tp = null !== (gp = pp.useWebGpu) && void 0 !== gp ? gp : Cp.useWebGpu,
            zp = Zp !== vp.current || Tp !== Sp.current;
          bp(zp ? hp.m : null)
        },
        Hp = (0, Dp.h)("fogChunkDistanceOverride"),
        Yp = (0, Dp.h)("fogBlockDistanceOverride"),
        xp = !(0, rp.G)(Hp) || !(0, rp.G)(Yp),
        Qp = xp ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [Ep, ep] = (0, Vp.b)(Op),
        [Kp, Np] = (0, Wg.d)(Op),
        po = qp("settingsMenu:chunkLoadDistanceDeviceLimit"),
        oo = Math.min(null !== (op = Ip("chunkHorizAddDist")) && void 0 !== op ? op : Op[0], Kp),
        [go] = (0, Zp.useState)((() => (0, Fp.i)("chunkHorizAddDist"))),
        [Zo] = (0, Zp.useState)((() => (0, Fp.i)("chunkVertAddDist"))),
        To = !xp && (0, Fp.d)(Cp, oo);
      return (0, fp.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, fp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, fp.jsx)(hp.i, {
            name: qp("settingsMenu:horizontalChunkLoadDistance"),
            min: Op[0],
            max: Ep,
            selectableMax: Kp,
            cappedNote: po,
            cappedNoteOnPush: !0,
            formatLabel: (0, Fp.h)(Kp, go, Op),
            step: 1,
            initValue: oo,
            onChange: pp => {
              !0 === Ip("showFog") && pp < Ip("fogChunkDistance") && lp("fogChunkDistance", pp), lp("chunkHorizAddDist", pp, go.toSave(pp, Kp, Op)), Lg.e.Zl("updatedChunkLoadDist")
            },
            circleInfoText: qp("settingsMenu:chunkLoadDistanceInfo")
          }), (0, fp.jsx)(hp.i, {
            name: qp("settingsMenu:verticalChunkLoadDistance"),
            min: Op[1],
            max: ep,
            selectableMax: Np,
            cappedNote: po,
            cappedNoteOnPush: !0,
            formatLabel: (0, Fp.h)(Np, Zo, Op),
            step: 1,
            initValue: Math.min(null !== (Tp = Ip("chunkVertAddDist")) && void 0 !== Tp ? Tp : Op[1], Np),
            onChange: pp => {
              lp("chunkVertAddDist", pp, Zo.toSave(pp, Np, Op)), Lg.e.Zl("updatedChunkLoadDist")
            },
            circleInfoText: qp("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, fp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, fp.jsx)(hp.d, {
            label: qp(Qp),
            checked: Cp.showFog,
            onClick: pp => {
              jp.b.setClientEscMenuOptions({
                showFog: pp
              })
            },
            disabled: xp,
            className: ko()({
              SettingBoxWarning: To
            })
          }), (0, fp.jsx)(hp.i, {
            name: qp("settingsMenu:fogChunkDistance"),
            min: Op[0],
            max: Fg.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (zp = Cp.fogChunkDistance) && void 0 !== zp ? zp : Op[0],
            onChange: pp => {
              jp.b.setClientEscMenuOptions({
                fogChunkDistance: pp
              }), Lg.e.Zl("fogChunkDistanceChanged", pp)
            },
            circleInfoText: qp("settingsMenu:fogChunkDistanceInfo"),
            disabled: xp || !1 === Ip("showFog"),
            className: ko()({
              SettingBoxWarning: To
            })
          }), To && (0, fp.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: qp("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, fp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, fp.jsx)(kg.e, {}), (0, fp.jsx)(ng.e, {})]
        }), (0, fp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, fp.jsx)(hp.d, {
            label: qp("settingsMenu:chunkFadeIn"),
            checked: Cp.chunkFadeIn,
            onClick: pp => {
              jp.b.setClientEscMenuOptions({
                chunkFadeIn: pp
              })
            },
            circleInfoText: qp("settingsMenu:chunkFadeInInfo")
          }), tp.devTools.supports("chunkBorders") && (0, fp.jsx)(hp.d, {
            label: qp("settingsMenu:showChunkBorders"),
            checked: Cp.showChunkBorders,
            onClick: pp => {
              jp.b.setClientEscMenuOptions({
                showChunkBorders: pp
              })
            },
            circleInfoText: qp("settingsMenu:showChunkBordersInfo")
          }), (0, fp.jsx)(hp.d, {
            label: qp(wp),
            checked: Cp.enableLighting,
            onClick: pp => {
              jp.b.setClientEscMenuOptions({
                enableLighting: pp
              })
            },
            disabled: Gp
          }), (0, fp.jsx)(hp.d, {
            label: qp("settingsMenu:disableViewBobbing"),
            checked: Cp.disableBobbing,
            onClick: pp => {
              jp.b.setClientEscMenuOptions({
                disableBobbing: pp
              })
            },
            circleInfoText: qp("settingsMenu:disableViewBobbingInfo")
          }), (0, fp.jsx)(hp.d, {
            label: qp("settingsMenu:antiAliasing"),
            checked: Cp.antiAliasing,
            onClick: pp => {
              Pp({
                antiAliasing: pp
              }), (0, Xg.g)("antiAliasing"), jp.b.setClientEscMenuOptions({
                antiAliasing: pp
              })
            },
            circleInfoText: qp("settingsMenu:antiAliasingInfo")
          }), (0, fp.jsx)(hp.d, {
            label: qp("settingsMenu:pixelSmoothing"),
            checked: Cp.pixelSmoothing,
            onClick: pp => {
              jp.b.setClientEscMenuOptions({
                pixelSmoothing: pp
              })
            },
            circleInfoText: qp("settingsMenu:pixelSmoothingInfo")
          }), (0, fp.jsx)(hp.d, {
            label: qp("settingsMenu:distantNametags"),
            checked: (0, mg.d)(),
            onClick: pp => {
              jp.b.set({
                showDistantNametags: pp
              })
            },
            circleInfoText: qp("settingsMenu:distantNametagsInfo")
          }), (0, fp.jsx)(hp.d, {
            label: qp(Wp.translationKey),
            checked: Wp.checked,
            onClick: pp => {
              Pp({
                useWebGpu: pp
              }), jp.b.setWebGpuSettingByToggle(pp)
            },
            circleInfoText: qp("settingsMenu:newWebGpuInfo"),
            disabled: Wp.disabled
          })]
        })]
      })
    }
    var Pg = gp(11833),
      Hg = (gp(38071), gp(38078)),
      ug = gp(11849),
      Yg = gp(38084),
      xg = gp(38096),
      Qg = gp(38108),
      Eg = gp(38121),
      hg = gp(38127),
      tg = gp(38140);
    let eg = "sky";

    function fg() {
      const {
        t: pp
      } = (0, Bp.D)(), {
        isTouchScreen: op,
        gameState: gp,
        clientEscMenuOptions: Tp
      } = (0, jp.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), zp = (0, tg.h)(), [Op, Dp] = (0, Zp.useState)(eg), ap = pp => {
        eg = pp, Dp(pp)
      }, [Ip, lp] = (0, Zp.useState)(!1);
      return (0, fp.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, fp.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, fp.jsx)(Eg.d, {
            className: "CrosshairPreviewStage",
            settings: zp,
            touch: op,
            backdrop: Op,
            label: pp("crosshairSettings:preview"),
            children: (0, fp.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, fp.jsx)(Qg.c, {
                backdrop: Op,
                onChange: ap
              }), (0, fp.jsxs)(Hp.Y, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  lp(!0)
                },
                children: [(0, fp.jsx)(Yp.e, {
                  name: "expand"
                }), " ", pp("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, fp.jsx)("div", {
          className: "SettingBox",
          children: (0, fp.jsx)(Qg.f, {
            settings: zp,
            touch: op,
            backdrop: Op,
            onChange: tg.c
          })
        }), (0, fp.jsx)(hg.e, {
          settings: zp,
          onChange: tg.c
        }), op && (0, fp.jsx)(ug.c, {
          note: (0, Hg.g)(op, Tp.touchActionButtons) ? pp("crosshairSettings:touchNote") : void 0
        }), (0, fp.jsx)(Yg.d, {
          settings: zp,
          onChange: tg.c
        }), Ip && (0, fp.jsx)(xg.b, {
          settings: zp,
          touch: op,
          backdrop: Op,
          onBackdrop: ap,
          inGame: "inGame" === gp,
          onChange: tg.c,
          onClose: () => {
            lp(!1)
          }
        })]
      })
    }
    var Kg = gp(11847),
      Ng = gp(7625),
      pZ = gp(38147),
      oZ = gp(37829),
      gZ = (gp(38161), gp(37822)),
      ZZ = gp(2167),
      TZ = gp(4904),
      zZ = gp(38166),
      OZ = gp(38172),
      DZ = gp(38176),
      aZ = gp(38185);

    function BZ(pp, op, gp) {
      return pp.attachmentsRefused && op > 0 ? "feedback:sentWithoutAttachments" : pp.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : OZ.w[gp]
    }

    function IZ(pp) {
      let {
        onSent: op
      } = pp;
      const {
        t: gp
      } = (0, Bp.D)(), {
        gameState: Tp
      } = (0, jp.m)(["gameState"]), zp = (0, gZ.l)(), [Op] = (0, Zp.useState)(zZ.l), {
        opened: Dp
      } = Op, [ap, Ip] = (0, Zp.useState)(Dp.kind), [lp, bp] = (0, Zp.useState)(Dp.categories), [qp, Cp] = (0, Zp.useState)(Dp.severities), [ip, Up] = (0, Zp.useState)(Dp.text), [rp, dp] = (0, Zp.useState)(Dp.game), [Vp, vp] = (0, Zp.useState)([]), [Sp, Rp] = (0, Zp.useState)(!1), [Fp, Ap] = (0, Zp.useState)(null), [yp, sp] = (0, Zp.useState)(0), Jp = (0, Zp.useRef)(!0), Lp = (0, Zp.useRef)(!1), kp = (0, Zp.useRef)(Dp);
      kp.current = {
        kind: ap,
        categories: lp,
        severities: qp,
        text: ip,
        game: rp
      }, (0, Zp.useEffect)((() => () => {
        Jp.current = !1, Lp.current || (0, zZ.p)(kp.current, Op)
      }), [Op]);
      const Mp = "bug" === ap,
        np = lp[ap],
        Xp = qp[ap],
        mp = ip.trim(),
        Wp = mp.length >= zp.minTextLength,
        cp = null !== np && Wp && !Sp,
        Gp = "inGame" !== Tp,
        wp = (0, DZ.d)(),
        Pp = (0, OZ.s)(zp),
        Yp = async () => {
          if (null === np || !cp) return;
          Rp(!0), Ap(null);
          const pp = rp.trim(),
            gp = {
              kind: ap,
              category: np,
              ...null === Xp ? {} : {
                severity: Xp
              },
              text: mp,
              files: Vp,
              ...Gp && "" !== pp ? {
                game: pp
              } : {}
            },
            Zp = kp.current;
          let Tp;
          Lp.current = !0, (0, zZ.s)(Zp, Op.owner);
          try {
            Tp = await (0, gZ.q)(gp)
          } catch (Bp) {
            console.warn("The feedback form's report threw", Bp), Tp = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Tp.ok) return (0, zZ.e)(Zp), ZZ.i.showMessage({
            translationKey: BZ(Tp, Vp.length, ap)
          }), void op();
          if (!Jp.current) {
            const pp = "disabled" === Tp.reason ? "feedback:disabled" : (0, zZ.h)(Zp) ? "feedback:failedKept" : "feedback:failed";
            return void ZZ.i.showMessage({
              translationKey: pp
            })
          }
          const Dp = function(pp, op) {
            switch (pp.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, OZ.u)(pp.refusal, op);
              default:
                return "feedback:failed"
            }
          }(Tp, zp);
          Lp.current = !1, Rp(!1), Ap(Dp)
        }, xp = Mp ? gZ.f.map((pp => ({
          value: pp,
          label: gp(OZ.f[pp])
        }))) : gZ.i.map((pp => ({
          value: pp,
          label: gp(OZ.k[pp])
        })));
      return (0, fp.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, fp.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Sp,
          children: (0, fp.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, fp.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, fp.jsx)(TZ.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: gp("feedback:title"),
                options: gZ.j.map((pp => ({
                  value: pp,
                  label: gp(OZ.o[pp])
                }))),
                value: ap,
                onChange: Ip
              })
            }), (0, fp.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, fp.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: gp("feedback:type")
              }), (0, fp.jsx)(Og.d, {
                options: xp,
                value: null !== np && void 0 !== np ? np : "",
                placeholder: gp("feedback:chooseType"),
                disabled: Sp,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: pp => {
                  if (Mp && "social" === pp.value) return sp(yp + 1), void(0, aZ.e)(Tp);
                  bp(Mp ? {
                    ...lp,
                    bug: pp.value
                  } : {
                    ...lp,
                    feedback: pp.value
                  })
                }
              }, `${ap}-${yp}`)]
            }), (0, fp.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, fp.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: gp(OZ.B[ap])
              }), (0, fp.jsx)(TZ.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: gp(OZ.B[ap]),
                options: gZ.n.map((pp => ({
                  value: pp,
                  label: gp(OZ.y[ap][pp])
                }))),
                value: Xp,
                onChange: pp => {
                  Cp({
                    ...qp,
                    [ap]: pp
                  })
                }
              })]
            }), Gp && (0, fp.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, fp.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: gp("general:game")
              }), (0, fp.jsx)(Qp.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Dp.game,
                placeholderText: gp("feedback:gamePlaceholder"),
                ariaLabel: gp("feedback:gamePlaceholder"),
                onValueChange: dp
              })]
            }), (0, fp.jsx)(Qp.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: zp.maxTextLength,
              defaultValue: Dp.text,
              placeholderText: gp(OZ.i[ap]),
              ariaLabel: gp(OZ.i[ap]),
              onValueChange: Up
            }), (0, fp.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, fp.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Wp && gp("feedback:tooShort", Pp), Wp && null === np && gp("feedback:chooseTypeToSend")]
              }), (0, fp.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${ip.length} / ${zp.maxTextLength}`
              })]
            }), wp && (0, fp.jsx)(DZ.c, {
              files: Vp,
              onChange: vp,
              limits: zp,
              disabled: Sp
            }), Mp && (0, fp.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: gp("feedback:playerReportNote")
            })]
          })
        }), null !== Fp && (0, fp.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: gp(Fp, Pp)
        }), (0, fp.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, fp.jsx)(Hp.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Yp()
            },
            disabled: !cp,
            loading: Sp,
            children: gp("feedback:send")
          })
        })]
      })
    }

    function lZ() {
      const [pp, op] = (0, Zp.useState)(0);
      return (0, Zp.useEffect)((() => {
        (0, oZ.b)()
      }), []), (0, fp.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, fp.jsx)(IZ, {
          onSent: () => {
            op((pp => pp + 1))
          }
        }, pp)
      })
    }

    function bZ() {
      return Promise.all([gp.e(104), gp.e(176), gp.e(175), gp.e(171), gp.e(341)]).then((() => gp(43456))).then((pp => ({
        default: pp.ShaderPackCategory
      })), (pp => (console.error("Failed to load the shader pack settings", pp), {
        default: jZ
      })))
    }

    function jZ() {
      const {
        t: pp
      } = (0, Bp.D)();
      return (0, fp.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: pp("shaderPack:tabLoadFailed")
      })
    }
    var qZ = gp(6290);
    const CZ = (0, Zp.lazy)((() => gp.e(339).then((() => gp(43445))).then((pp => ({
        default: pp.BloxdInformation
      }))))),
      iZ = (0, Zp.lazy)(bZ),
      UZ = "data-settings-section";

    function rZ() {
      const pp = new Date,
        op = 6 * (pp.getMonth() + pp.getDate()) % Up.E.length;
      return [...Up.E, ...Up.E].slice(op, op + 6)
    }

    function dZ() {
      const {
        t: pp
      } = (0, Bp.D)(), [op] = (0, Zp.useState)(rZ);
      return (0, fp.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, fp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, fp.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: pp("settingsMenu:unblockedDomainsDescription")
          }), (0, fp.jsx)("div", {
            className: "AlternativeDomainsList",
            children: op.map((pp => (0, fp.jsxs)(Hp.d, {
              onClick: () => {
                window.open(`https://${pp}`)
              },
              children: [(0, fp.jsx)(Yp.e, {
                name: "arrow-up-right-from-square"
              }), " ", pp]
            }, pp)))
          })]
        })
      })
    }

    function VZ(pp) {
      let {
        section: op,
        landing: gp,
        children: Tp
      } = pp;
      const {
        t: zp
      } = (0, Bp.D)(), [Op, Dp] = (0, Zp.useState)((() => (0, Sp.b)(gp)));
      !Op && (0, Sp.b)(gp) && Dp(!0);
      const [ap, Ip, lp] = (0, qZ.g)(Op, {
        rootSelector: ".SettingsMenu"
      });
      return (0, qZ.c)(lp, ap, !0), (0, fp.jsxs)("section", {
        ref: Ip,
        className: "SettingsSection",
        [UZ]: op,
        "data-pad-initial-area": gp === op || void 0,
        children: [(0, fp.jsx)(xp.f, {
          label: zp(Sp.h[op].displayName)
        }), ap && Tp, !ap && (0, fp.jsx)("div", {
          className: "SettingsSectionPending"
        })]
      })
    }
    const vZ = (0, Zp.memo)((function(pp) {
      let {
        tab: op,
        landing: gp,
        inGame: Tp,
        minChunkAddDist: zp,
        getApplySetter: Op
      } = pp;
      switch (op) {
        case "account":
          return (0, fp.jsx)(Zg, {
            inGame: Tp
          });
        case "general":
          return (0, fp.jsx)(bg, {
            inGame: Tp
          });
        case "audio":
          return (0, fp.jsx)(qg, {});
        case "notifications":
          return (0, fp.jsx)(Rg, {});
        case "graphics":
          return (0, fp.jsxs)("div", {
            className: "SettingsSections",
            children: [(0, fp.jsx)(wg, {
              minChunkAddDist: zp,
              getValue: Fp.g,
              onChange: Fp.j,
              setApplySettingsCallback: Op("graphics")
            }), Sp.h.texturePack.shown() && (0, fp.jsx)(VZ, {
              section: "texturePack",
              landing: gp,
              children: (0, fp.jsx)(Ng.c, {})
            }), Sp.h.jb.shown() && (0, fp.jsx)(VZ, {
              section: "jb",
              landing: gp,
              children: (0, fp.jsx)(Zp.Suspense, {
                fallback: (0, fp.jsx)("div", {
                  className: "SettingsSectionPending"
                }),
                children: (0, fp.jsx)(iZ, {
                  setApplySettingsCallback: Op("jb")
                })
              })
            })]
          });
        case "controls":
          return (0, fp.jsx)(Pg.g, {});
        case "crosshair":
          return (0, fp.jsx)(fg, {});
        case "controller":
          return (0, fp.jsx)(Kg.b, {});
        case "information":
          return (0, fp.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, fp.jsx)("div", {
              className: "SettingBox",
              children: (0, fp.jsx)(Zp.Suspense, {
                fallback: null,
                children: (0, fp.jsx)(CZ, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, fp.jsx)(dZ, {});
        case "replayViewer":
          return (0, fp.jsx)(pZ.b, {});
        case "developerTools":
          return (0, fp.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, fp.jsx)(Kp, {
              setApplySettingsCallback: Op("developerTools")
            })
          });
        case "feedback":
          return (0, fp.jsx)(lZ, {})
      }
    }));

    function SZ(pp) {
      return pp ? "general" : "account"
    }
    const RZ = new Map,
      FZ = [2, 2],
      AZ = new Map,
      yZ = (0, Zp.memo)((function(pp) {
        let {
          show: op
        } = pp;
        const {
          gameState: gp,
          openSettingsCategory: Tp
        } = (0, jp.m)(["gameState", "openSettingsCategory"]), {
          userContext: Ap
        } = (0, zp.d)(), {
          t: sp
        } = (0, Bp.D)(), Lp = (0, Gp.e)(), kp = (0, Zp.useContext)(wp.l).tabs, [Mp, Xp] = (0, Zp.useState)(null), mp = (0, Zp.useRef)(null), Yp = (0, Dp.h)("minChunkAddDist"), xp = "inGame" === gp, [Qp, Ep] = (0, Zp.useState)({
          category: SZ(xp),
          seq: 0
        }), hp = (0, Zp.useRef)(0), [tp, ep] = (0, Zp.useState)(AZ), Kp = (0, Zp.useRef)(tp);
        Kp.current = tp;
        const [Np, po] = (0, Zp.useState)(!1), oo = (0, Zp.useRef)(null), go = (0, ip.h)(bp.j, (0, bp.c)()), Zo = (pp, op, gp) => {
          switch (pp) {
            case "replayViewer":
              return xp;
            case "developerTools":
              return (0, Op.f)(Ap);
            case "texturePack":
            case "jb":
              return Sp.h[pp].shown();
            case "notifications":
              return ap.featureFlags.useSocialFeatures || null !== Ap.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== dp.siteUsed;
            case "controller":
              return ap.featureFlags.useControllerSupport && (go || "controller" === op);
            case "feedback":
              return gp;
            default:
              return !0
          }
        }, To = (0, Sp.i)(Qp.category), zo = Object.keys(Sp.e).filter((pp => Zo(pp, To, Lp || Np))), Oo = zo.includes(To) ? To : SZ(xp), [Do, ao] = (0, Zp.useState)(!1);
        if (Do !== op && (ao(op), hp.current++, op)) {
          const pp = jp.b.get("openSettingsCategory");
          oo.current = pp, po(Lp);
          const op = (0, Rp.j)() ? RZ.get(xp) : void 0,
            gp = null !== pp && void 0 !== pp ? pp : op;
          Ep({
            category: void 0 !== gp && Zo(gp, (0, Sp.i)(gp), Lp) ? gp : SZ(xp),
            seq: Qp.seq + 1
          }), ep(AZ)
        }(0, ip.f)("toggleFullCoordinateOverlay", (() => {
          const pp = (0, Fp.g)("showCoordinates") && (0, Fp.g)("showChunkCoordinates") && (0, Fp.g)("showFPS");
          (0, Fp.j)("showCoordinates", !pp), (0, Fp.j)("showChunkCoordinates", !pp), (0, Fp.j)("showFPS", !pp)
        }));
        const Bo = null !== Mp && void 0 !== Mp ? Mp : kp;
        (0, Zp.useEffect)((() => {
          if (op && null !== Bo) return function(pp) {
            if (Jp) return () => {};
            let op = null,
              gp = null;
            const Zp = () => {
                var pp;
                null !== gp && (clearTimeout(gp), gp = null), null === (pp = op) || void 0 === pp || pp.disconnect(), op = null
              },
              Tp = () => {
                const op = np(pp);
                null !== op && (Jp = !0, Zp(), (0, yp.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: cp(window.location.hostname, Wp(op))
                }))
              };
            return gp = setTimeout((() => {
              gp = null, Tp(), Jp || (op = new MutationObserver(Tp), op.observe(pp, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Zp
          }(Bo)
        }), [op, Bo]), (0, Zp.useLayoutEffect)((() => {
          const pp = mp.current;
          if (null === pp) return;
          const op = (0, Sp.b)(Qp.category) ? pp.querySelector(`[${UZ}="${Qp.category}"]`) : null;
          null !== op ? op.scrollIntoView({
            block: "start"
          }) : pp.scrollTop = 0
        }), [Qp.seq, Qp.category]), (0, Zp.useEffect)((() => {
          if ((0, rp.G)(Yp)) return;
          const [pp, op] = (0, lp.f)(), [gp, Zp] = (0, Vp.b)(Yp), Tp = (0, vp.c)(Yp[0], pp, gp), zp = (0, vp.c)(Yp[1], op, Zp);
          Ip.gameBridge.send("setChunkAddDistance", {
            horizontal: Tp,
            vertical: zp
          })
        }), [Yp]);
        const Io = (0, Zp.useRef)(new Map),
          bo = (0, Zp.useCallback)((pp => {
            let op = Io.current.get(pp);
            return void 0 === op && (op = op => {
              ep((gp => {
                const Zp = new Map(gp);
                return null === op ? Zp.delete(pp) : Zp.set(pp, op), Zp
              }))
            }, Io.current.set(pp, op)), op
          }), []),
          jo = (0, Zp.useRef)(!1),
          qo = (0, Zp.useCallback)((async () => {
            const pp = new Set(Kp.current.values());
            if (0 !== pp.size) {
              Kp.current = AZ, ep(AZ), jo.current = !0;
              try {
                for (const op of pp) await op()
              } finally {
                jo.current = !1
              }
            }
          }), []),
          Co = (0, Zp.useCallback)((async pp => {
            RZ.set(xp, (0, Sp.i)(pp));
            const op = ++hp.current;
            (0, Sp.i)(pp) !== Oo && await qo(), op === hp.current && Ep((op => ({
              category: pp,
              seq: op.seq + 1
            })))
          }), [xp, Oo, qo]);
        return (0, Zp.useEffect)((() => {
          if (null !== Tp) {
            if (jp.b.set({
                openSettingsCategory: null
              }), oo.current === Tp) return oo.current = null, void RZ.set(xp, (0, Sp.i)(Tp));
            Co(Tp)
          }
        }), [Tp, xp, Co]), (0, Zp.useEffect)((() => {
          if (op) return qp.b.registerStepBack((() => !!jo.current || 0 !== Kp.current.size && (qo().then((() => {
            (0, Cp.t)(qp.b.stack()) === Up.t.SETTINGS && qp.b.back()
          })), !0)))
        }), [op, qo]), op ? (0, fp.jsx)(Pp.h, {
          tabs: zo.map((pp => ({
            value: pp,
            icon: Sp.e[pp].icon,
            label: sp(Sp.e[pp].displayName)
          }))),
          value: Oo,
          ariaLabel: sp("general:settings"),
          swipeable: !0,
          tabsRef: Xp,
          onChange: pp => {
            Co(pp)
          },
          children: (0, fp.jsx)("div", {
            ref: mp,
            className: "SettingsMenu",
            children: (0, fp.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, fp.jsx)(vZ, {
                tab: Oo,
                landing: Qp.category,
                inGame: xp,
                minChunkAddDist: null !== Yp && void 0 !== Yp ? Yp : FZ,
                getApplySetter: bo
              }, Oo), tp.size > 0 && (0, fp.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, fp.jsx)(Hp.d, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    qo()
                  },
                  children: sp("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var sZ = gp(38190),
      JZ = gp(38201),
      LZ = gp(6654),
      kZ = gp(6177),
      MZ = gp(6254),
      nZ = gp(38207),
      XZ = gp(38299),
      mZ = (gp(38192), gp(38307)),
      WZ = gp(4253);
    const cZ = (0, Zp.lazy)((() => Promise.resolve().then((() => gp(6892))).then((pp => pp.inGameUiLoaded().then((() => ({
        default: pp.Lobbyleaderboard
      }))))))),
      GZ = (0, Zp.lazy)((() => Promise.all([gp.e(312), gp.e(342), gp.e(336)]).then((() => gp(43492))).then((pp => ({
        default: pp.LobbyManageView
      })))));

    function wZ(pp) {
      let {
        show: op
      } = pp;
      return op ? (0, fp.jsx)(PZ, {}) : null
    }

    function PZ() {
      const pp = (0, WZ.e)();
      return (0, fp.jsxs)(Zp.Suspense, {
        fallback: (0, fp.jsx)("div", {
          className: "CharacterCustomisationLoading",
          children: (0, fp.jsx)(Ep.d, {})
        }),
        children: [pp && (0, fp.jsx)(GZ, {
          leaderboard: (0, fp.jsx)(cZ, {})
        }), !pp && (0, fp.jsx)(Pp.d, {
          children: (0, fp.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, fp.jsx)(mZ.d, {}), (0, fp.jsx)(cZ, {})]
          })
        })]
      })
    }
    var HZ = gp(4415),
      uZ = gp(11817),
      YZ = gp(1662),
      xZ = gp(4976),
      QZ = gp(5181),
      EZ = gp(756),
      hZ = gp(4764),
      tZ = gp(5504),
      eZ = gp(4191),
      fZ = gp(1209),
      KZ = gp(38316);
    const NZ = {
      radius: 50,
      min: 36,
      max: 70
    };

    function pT() {
      const {
        userContext: pp
      } = (0, zp.d)(), op = (0, Zp.useRef)(null), gp = (0, tZ.i)("pauseMenu"), Tp = (0, fZ.h)("(max-aspect-ratio: 2/3)"), [Op, Dp] = (0, Zp.useState)(!1), [ap, Bp] = (0, Zp.useState)(!1), [Ip, lp] = (0, Zp.useState)(!1), bp = (0, Zp.useCallback)((pp => {
        op.current = pp, Dp(null !== pp), null === pp && Bp(!1)
      }), []), jp = (0, Zp.useMemo)((() => {
        var op;
        return {
          name: pp === oo.NULL_USER_CONTEXT ? "" : pp.getPlayerName(),
          ranks: pp.getPlayerRanks(),
          nameColour: null !== (op = pp.getPlayerCosmetics().nameColour) && void 0 !== op ? op : EZ.c
        }
      }), [pp]), qp = pp.getPlayerCosmetics(), Cp = JSON.stringify(qp);
      (0, Zp.useEffect)((() => {
        var pp;
        null !== (pp = op.current) && void 0 !== pp && pp.isReady() && op.current.setAllCosmetics(qp)
      }), [Cp]);
      const ip = (0, fp.jsx)("div", {
          className: "PauseMenuCharacterFallback",
          children: (0, fp.jsx)(eZ.d, {
            cosmetics: qp
          })
        }),
        Up = (0, fp.jsx)("div", {
          className: "PauseMenuCharacterLoading",
          children: (0, fp.jsx)(Ep.d, {})
        });
      if (gp || Ip) return (0, fp.jsx)("div", {
        className: "PauseMenuCharacter",
        children: ip
      });
      const rp = Op && !ap;
      return (0, fp.jsx)("div", {
        className: ko()("PauseMenuCharacter", {
          Undressed: rp
        }),
        children: (0, fp.jsxs)(Zp.Suspense, {
          fallback: Up,
          children: [(0, fp.jsx)(hZ.b, {
            ref: bp,
            owner: "pauseMenu",
            nametag: jp,
            zoom: Tp ? void 0 : NZ,
            still: !(0, KZ.w)(qp),
            onReady: () => {
              op.current.setAllCosmetics(qp)
            },
            onDrawn: () => {
              Bp(!0)
            },
            onSetupFailed: () => {
              lp(!0)
            }
          }), rp && Up]
        })
      })
    }
    var oT = gp(2670),
      gT = gp(4286),
      ZT = gp(38328);

    function TT(pp) {
      let {
        canInvite: op
      } = pp;
      const {
        t: gp
      } = (0, Bp.D)(), {
        shownLobbyName: Zp
      } = (0, oT.i)("connectedGame"), Tp = (0, ZT.b)();
      return (0, fp.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, fp.jsx)(zT, {
          gameTitle: Tp,
          lobbyName: Zp
        }), op && (0, fp.jsxs)(Hp.Y, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: gT.g,
          children: [(0, fp.jsx)(Yp.e, {
            name: "user-plus"
          }), gp("general:invite")]
        })]
      })
    }

    function zT(pp) {
      let {
        gameTitle: op,
        lobbyName: gp
      } = pp;
      const Tp = (0, Zp.useRef)(null),
        [zp, Op] = (0, Zp.useState)("closed"),
        [Dp, ap] = (0, Zp.useState)(!1);
      (0, Zp.useLayoutEffect)((() => {
        const pp = Tp.current,
          op = new ResizeObserver((() => {
            const op = Array.from(pp.children).some((pp => pp.scrollWidth > pp.clientWidth));
            ap(op), op || Op("closed")
          }));
        return op.observe(pp), () => {
          op.disconnect()
        }
      }), [op, gp]);
      const Bp = "closed" !== zp && Dp;
      return (0, fp.jsxs)("div", {
        className: ko()("PauseMenuGameNames", {
          Expandable: Dp
        }),
        ...Dp ? (0, Hp.fb)() : {},
        "aria-expanded": Dp ? "open" === zp : void 0,
        onClick: Dp ? () => {
          Op("open" === zp ? "closing" : "open")
        } : void 0,
        children: [(0, fp.jsxs)("div", {
          ref: Tp,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === zp || void 0,
          children: [(0, fp.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === op && (0, fp.jsx)(Ep.d, {}), op]
          }), gp && (0, fp.jsxs)(fp.Fragment, {
            children: [(0, fp.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, fp.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: gp
            })]
          })]
        }), Bp && (0, fp.jsxs)("div", {
          className: ko()("PauseMenuGameNamesFull", {
            Closing: "closing" === zp
          }),
          onAnimationEnd: () => {
            "closing" === zp && Op("closed")
          },
          children: [(0, fp.jsxs)("div", {
            children: [null === op && (0, fp.jsx)(Ep.d, {}), op]
          }), gp && (0, fp.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: gp
          })]
        })]
      })
    }

    function OT() {
      const {
        t: pp
      } = (0, Bp.D)();
      return (0, dp.isDiscordClient)() ? (0, fp.jsx)(Hp.T, {
        onClick: () => {
          (0, xo.q)()
        },
        children: (0, fp.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, fp.jsx)(Yp.e, {
            name: "right-from-bracket"
          }), pp("settingsMenu:exitGame")]
        })
      }) : null
    }

    function DT() {
      const {
        t: pp
      } = (0, Bp.D)(), {
        userContext: op,
        isUserContextUpdating: gp
      } = (0, zp.d)(), Zp = (0, Bo.g)({
        enabled: !gp && !op.isLoggedIn()
      });
      return null === Zp || 0 === Zp.length ? null : (0, fp.jsx)(Hp.d, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          qp.b.openAccountSettings()
        },
        children: (0, fp.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, fp.jsx)(Yp.e, {
            name: "triangle-exclamation"
          }), pp("auth:login")]
        })
      })
    }
    var aT = gp(2561),
      BT = gp(38335),
      IT = gp(4452),
      lT = gp(4227),
      bT = gp(11634);
    const jT = (0, HZ.c)() ? {
      Label: (0, Zp.lazy)((() => Promise.all([gp.e(303), gp.e(334), gp.e(302), gp.e(314), gp.e(337), gp.e(335), gp.e(333)]).then((() => gp(43281))).then((pp => ({
        default: pp.AchievementsTabLabel
      }))))),
      Shown: (0, Zp.lazy)((() => Promise.all([gp.e(303), gp.e(334), gp.e(302), gp.e(314), gp.e(337), gp.e(335), gp.e(333)]).then((() => gp(43281))).then((pp => ({
        default: pp.AchievementsTabShown
      })))))
    } : null;

    function qT(pp) {
      let {
        action: op
      } = pp;
      const {
        isTouchScreen: gp
      } = (0, jp.m)(["isTouchScreen"]), Zp = (0, Rp.w)();
      return gp && !Zp ? null : (0, fp.jsx)(aT.c, {
        className: "PauseMenuKey",
        noaAction: op,
        padHidesKey: !0
      })
    }

    function CT(pp) {
      let {
        page: op,
        icon: gp,
        Button: Zp = Hp.d,
        className: Tp,
        padDefaultFocus: zp,
        children: Op
      } = pp;
      return (0, fp.jsx)(Zp, {
        className: Tp,
        padDefaultFocus: zp,
        padKey: `pauseMenu-${op}`,
        touchPressOn: "pointerup",
        onClick: () => {
          qp.b.openPage(op)
        },
        children: (0, fp.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, fp.jsx)(Yp.e, {
            name: gp
          }), Op]
        })
      })
    }

    function iT(pp) {
      let {
        icon: op,
        name: gp,
        padKey: Zp,
        className: Tp,
        analyticsClick: zp,
        onClick: Op,
        children: Dp
      } = pp;
      return (0, fp.jsxs)(Hp.Y, {
        className: ko()("PauseMenuIconButton", Tp),
        title: gp,
        analyticsClick: zp,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: Zp,
        onClick: Op,
        children: [(0, fp.jsx)(Yp.e, {
          name: op
        }), gp && (0, fp.jsx)("span", {
          className: "VisuallyHidden",
          children: gp
        }), Dp && (0, fp.jsx)("span", {
          className: "PauseMenuIconBadges",
          children: Dp
        })]
      })
    }

    function UT(pp) {
      let {
        page: op,
        ...gp
      } = pp;
      return (0, fp.jsx)(iT, {
        ...gp,
        padKey: `pauseMenu-${op}`,
        onClick: () => {
          qp.b.openPage(op)
        }
      })
    }

    function rT(pp) {
      let {
        show: op
      } = pp;
      const {
        t: gp
      } = (0, Bp.D)(), {
        gameState: Tp
      } = (0, jp.m)(["gameState"]), zp = (0, QZ.g)(), Op = (0, Fo.D)(), {
        view: Ip
      } = (0, Ug.t)(), lp = (0, lT.z)().length > 0, bp = !!(0, Dp.h)("canCustomiseChar"), Cp = (0, lT.y)(), ip = (0, Dp.h)("lobbyLeaderboardInfo"), rp = (0, Dp.h)("lobbyManage"), dp = (0, lT.x)(), Vp = "dot" === Op || null === Op && "ready" === (null === Ip || void 0 === Ip ? void 0 : Ip.kind), vp = "inGame" === Tp, Sp = !vp || bp, Rp = jT && (0, fp.jsx)(UT, {
        page: Up.D,
        icon: "trophy",
        className: "PauseMenuAchievements",
        children: (0, fp.jsx)(Zp.Suspense, {
          fallback: null,
          children: (0, fp.jsx)(jT.Label, {})
        })
      });
      return (0, fp.jsx)("div", {
        className: ko()("PauseMenuScroll", {
          PauseMenuHub: !vp
        }),
        style: op ? void 0 : {
          display: "none"
        },
        children: (0, fp.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, fp.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, fp.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, fp.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, fp.jsx)(Ep.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), vp && (0, fp.jsx)(TT, {
                canInvite: lp
              })]
            }), vp && (0, fp.jsx)(Hp.m, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                qp.b.close(), (0, YZ.x)(YZ.c)
              },
              children: (0, fp.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, fp.jsx)(Yp.e, {
                  name: "play"
                }), gp("general:resume")]
              })
            }), (0, Ug.m)(Ip) && (0, fp.jsxs)(CT, {
              page: Up.t.COSMETIC_SHOP,
              icon: "store",
              Button: Hp.M,
              children: [gp("store:title"), "new" === Op && (0, fp.jsx)(BT.b, {}), Vp && (0, fp.jsx)("span", {
                className: "PauseMenuStoreDot"
              })]
            }), (0, fp.jsxs)(CT, {
              page: Up.t.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !vp,
              children: [gp("general:settings"), (0, fp.jsx)(qT, {
                action: "OpenSettings"
              })]
            }), vp && (0, fp.jsx)(Hp.T, {
              className: "PauseMenuLeave",
              touchPressOn: "pointerup",
              onClick: () => {
                (0, uZ.e)()
              },
              children: (0, fp.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, fp.jsx)(Yp.e, {
                  name: "right-from-bracket"
                }), gp("settingsMenu:exitGame")]
              })
            }), !vp && (0, fp.jsx)(DT, {}), !vp && (0, fp.jsx)(OT, {}), (0, fp.jsxs)("div", {
              className: "PauseMenuIconRow",
              children: [ap.featureFlags.useSocialFeatures && (0, fp.jsx)(UT, {
                page: Up.t.SOCIAL,
                icon: "user-group",
                name: gp("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                children: (0, fp.jsx)(IT.c, {})
              }), zp && (0, fp.jsx)(UT, {
                page: Up.t.SEASON_PASS,
                icon: "ticket-perforated",
                name: (0, xZ.F)(gp, zp.seasonId)
              }), Rp && jT && (0, fp.jsx)(Zp.Suspense, {
                fallback: Rp,
                children: (0, fp.jsx)(jT.Shown, {
                  children: Rp
                })
              }), vp && (0, bT.d)({
                lobbyLeaderboardInfo: ip,
                lobbyManage: rp
              }) && (0, fp.jsx)(iT, {
                icon: lT.n.icon,
                name: gp("general:lobby"),
                padKey: `pauseMenu-${Up.t.LOBBY_LEADERBOARD}`,
                onClick: lT.n.open
              }), vp && Cp && (0, fp.jsx)(iT, {
                icon: lT.t.icon,
                name: gp("general:tasksAndLeaderboards"),
                padKey: "pauseMenu-tasks",
                onClick: lT.t.open
              }), vp && dp && (0, fp.jsx)(iT, {
                icon: dp.icon,
                name: gp("general:codeEditor"),
                padKey: "pauseMenu-codeEditor",
                onClick: dp.open
              })]
            })]
          }), (0, fp.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [op && (0, fp.jsx)(pT, {}), Sp && (0, fp.jsxs)(CT, {
              page: Up.t.CUSTOMISATION,
              icon: "shirt",
              children: [gp("general:customize"), (0, fp.jsx)(qT, {
                action: "OpenCharacterCustomization"
              })]
            })]
          })]
        })
      })
    }
    gp(4572), gp(38338);
    var dT = gp(4870),
      VT = gp(2067),
      vT = gp(4157),
      ST = gp(4596),
      RT = gp(4613),
      FT = gp(4544),
      AT = gp(1958),
      yT = gp(4728),
      sT = gp(4604),
      JT = gp(4910),
      LT = gp(3279),
      kT = gp(5099),
      MT = gp(3273),
      nT = gp(38342),
      XT = gp(3176),
      mT = gp(5085),
      WT = gp(5112),
      cT = gp(5056),
      GT = gp(38345),
      wT = gp(38407),
      PT = gp(4747),
      HT = gp(38412),
      uT = gp(4515),
      YT = gp(38423),
      xT = gp(38447);
    const QT = {
        kind: "board"
      },
      ET = {
        display: "none"
      };
    let hT = !1;
    (0, Fo.q)(RT.prefetchBillingOfferings);
    const tT = (0, Zp.memo)((function(pp) {
      var op;
      let {
        show: gp
      } = pp;
      const {
        t: Tp
      } = (0, Bp.D)(), {
        userContext: Op
      } = (0, zp.d)(), Dp = (0, yo.usePurchasesAllowed)(), ap = Op !== oo.NULL_USER_CONTEXT, Ip = (0, kT.m)(Op, gp), [lp, bp] = (0, dT.c)(), {
        page: Cp,
        urlMode: ip,
        goTo: Up
      } = (0, MT.h)(), rp = function(pp) {
        return "superRank" === pp.kind ? "superRank" : "pack" === pp.kind ? pp.pack : null
      }(Cp), {
        gameState: dp
      } = (0, jp.m)(["gameState"]), Vp = (0, qp.f)(), vp = "landingPage" === dp;
      (0, nT.d)(gp && Vp && vp, "pack" === Cp.kind), (0, So.f)(gp), (0, Zp.useEffect)((() => {
        Vp && (0, RT.prefetchBillingOfferings)()
      }), [Vp]), (0, Zp.useEffect)((() => {
        Vp && !gp && vp && (0, XT.y)()
      }), [Vp, gp, vp]);
      const [Sp, Rp] = (0, Zp.useState)(0), Fp = (0, Zp.useRef)(0), [Ap, sp] = (0, Zp.useState)(null), [Jp, Lp] = (0, Zp.useState)(null), [kp, Mp] = (0, Zp.useState)(null), [np, Xp] = (0, Zp.useState)(null), [mp, Wp] = (0, Zp.useState)(0), cp = (0, Zp.useRef)(null), Gp = (0, Zp.useRef)(null), [Hp, Yp] = (0, Zp.useState)(!1), xp = (0, Zp.useRef)(null), Qp = (0, Zp.useRef)(null), Ep = (0, Zp.useRef)(null), hp = (0, Zp.useRef)(!1), tp = (0, Fo.C)(), ep = (0, Zp.useRef)(0);

      function Kp() {
        Rp((pp => pp + 1))
      }(0, Zp.useEffect)((() => {
        if (gp) {
          if (hT = !0, (0, Fo.k)(), tp && tp.seq !== ep.current) {
            var pp;
            ep.current = tp.seq, "loginResume" !== tp.source && (0, Fo.v)();
            const op = (0, Fo.c)(tp);
            ip || Up(op), Xp(null !== (pp = tp.highlight) && void 0 !== pp ? pp : null);
            const gp = "newPlayerDeal" === tp.source || "loginResume" === tp.source && void 0 !== tp.highlight && (0, uT.f)(Op).includes(tp.highlight);
            Wp((pp => gp ? pp + 1 : 0)), Lp(null), "gift" === tp.mode && tp.giftRecipientName ? Ip.choose(tp.giftRecipientName, "prefilled") : Ip.clear(), "gift" !== tp.mode || tp.giftRecipientName || Kp()
          }
        } else Wp(0)
      }), [gp, tp]), (0, Fo.z)(gp, tp, (pp => {
        (0, yp.reportAnalyticsClick)({
          id: "store.open",
          value: pp
        })
      }));
      const Np = (0, uT.T)(),
        po = null !== np && null === Np && null === (0, uT.g)((0, uT.c)(Op)) && (0, uT.f)(Op).includes(np);
      (0, Zp.useEffect)((() => {
        if (!np) return;
        const pp = setTimeout((() => {
          Xp(null)
        }), po ? 15e3 : 4e3);
        return () => {
          clearTimeout(pp)
        }
      }), [np, po]), (0, Zp.useLayoutEffect)((() => {
        if (!gp) return Qp.current = null, void(Ep.current = null);
        var pp, op;
        if (rp) return Qp.current = rp, void(null === (pp = Gp.current) || void 0 === pp || null === (op = pp.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === op || op.focus());
        const Zp = cp.current;
        if (Zp && Qp.current) {
          const pp = Ep.current;
          null !== pp && (Zp.scrollTop = pp);
          const op = Zp.querySelector(`[data-store-item="${Qp.current}"]`);
          if (op) {
            const gp = op.getBoundingClientRect(),
              Tp = Zp.getBoundingClientRect();
            op.focus({
              preventScroll: null !== pp && gp.bottom > Tp.top && gp.top < Tp.bottom
            })
          }
          Qp.current = null
        }
      }), [rp, gp]), (0, Zp.useEffect)((() => {
        Lp(null)
      }), [Ip.query, rp]), (0, Zp.useEffect)((() => {
        if (!kp) return;
        const pp = setTimeout((() => {
          Mp(null)
        }), 8e3);
        return () => {
          clearTimeout(pp)
        }
      }), [kp]);
      const go = Op.superRankInfo,
        Zo = Op.getOwnedCosmeticPacks(),
        To = (0, LT.o)(Ip.query),
        Oo = (0, LT.g)({
          mode: To,
          playerKnown: ap,
          superRankInfo: go,
          soldTierId: (0, Co.u)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Zo,
          packs: VT.v,
          recipient: Ip.recipient
        }),
        Do = Op.isLoggedIn();
      (0, Zp.useEffect)((() => {
        if (!Do || !gp) return;
        const pp = (0, uT.f)(Op),
          op = (0, Fo.v)((op => !0 !== op.newPlayerDeal && !pp.includes(op.item))),
          Zp = op && (0, LT.k)(op, VT.v);
        op && Zp && ((0, yp.reportAnalyticsClick)({
          id: "store.login_resume",
          value: op.item
        }), (0, Fo.l)(Zp))
      }), [Do, gp]);
      const ao = gp && "gift" === To,
        Bo = (0, Zp.useRef)(ao);
      Bo.current = ao;
      const Io = "none" !== Ip.recipient.status,
        bo = (0, Zp.useRef)(!1);
      (0, Zp.useEffect)((() => {
        ao ? Io && !bo.current && (bo.current = !0, (0, xT.d)((() => Bo.current))) : bo.current = !1
      }), [ao, Io]);
      const jo = (0, LT.s)({
        superRankDaysLeft: Oo.superRankDaysLeft,
        openedThisSession: hT || gp,
        seenNewItems: (0, Fo.j)()
      });
      (0, Zp.useEffect)((() => {
        (0, Fo.r)(jo)
      }), [jo]);
      const qo = "self" === To,
        io = (0, HT.d)(gp, gp && qo && "board" === Cp.kind);
      if (!gp || !Dp) return Hp && Yp(!1), null;
      const Uo = bp > lp,
        ro = Uo && lp <= 700,
        Vo = !ro && bp <= 420,
        vo = "gift" === To ? (0, LT.j)(Ip.recipient) : null,
        Ro = null !== Ap,
        Ao = "gift" === To ? {
          name: vo,
          cosmetics: Ip.recipientCosmetics,
          gift: !0
        } : {
          name: ap && Op.getPlayerName() || null,
          cosmetics: Op.getPlayerCosmetics(),
          gift: !1
        };

      function so(pp, op) {
        (0, yp.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${op?"gift":"self"}:${pp}`
        }), op && (Ip.recordGift(op.name, pp), Jo(op))
      }

      function Jo(pp) {
        (0, kT.i)({
          name: pp.name,
          cosmetics: pp.cosmetics
        }), Up(QT), Mp((op => {
          var gp;
          return {
            name: pp.name,
            seq: (null !== (gp = null === op || void 0 === op ? void 0 : op.seq) && void 0 !== gp ? gp : 0) + 1
          }
        }))
      }
      async function Lo(pp) {
        var op, gp;
        if (hp.current) return;
        Lp(null), Xp(null);
        const Zp = "gift" === To ? {
          name: (0, LT.j)(Ip.recipient),
          cosmetics: Ip.recipientCosmetics
        } : null;
        if (Zp && !Zp.name) return void Kp();
        const Tp = "superRank" === pp ? (0, Co.u)(Date.now()).id : (0, vT.c)(pp),
          zp = (0, Fo.i)();
        hp.current = !0;
        const Op = await (0, sT.h)(Tp, null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.name) && void 0 !== op ? op : null, zo.g, zp);
        if (hp.current = !1, !Op) return;
        sp(pp);
        const Dp = await FT.premiumCurrencyWalletStore.purchase(Tp, null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp.name) && void 0 !== gp ? gp : null, Op, zp);
        if (sp(null), Dp) return Dp === ST.d.rankTierNotSold && (0, So.c)(Tp), void Lp(Dp);
        so(pp, Zp), Zp ? (0, JT.g)(Op) : (0, PT.b)(Tp)
      }
      const no = ko()("Store", {
        StoreGift: "gift" === To,
        StorePortrait: ro,
        StoreCompact: Vo
      });
      let Xo = null;
      if ("pack" === Cp.kind) {
        const pp = Cp.pack,
          op = Oo.packs.find((op => op.pack === pp)),
          gp = "error" === Ip.recipient.status ? Ip.recipient.error : null,
          Zp = null !== Jp && void 0 !== Jp ? Jp : gp;
        Xo = (0, fp.jsx)(Pp.d, {
          ref: Gp,
          className: "CosmeticShopContainer",
          children: (0, fp.jsx)(yT.d, {
            pack: pp,
            onBack: () => {
              Up(QT)
            },
            onPurchased: () => {
              so(pp, null)
            },
            giftCta: op && (0, fp.jsx)(cT.f, {
              state: "gift" === To ? op.state : "needsRecipient",
              item: pp,
              price: (mo = pp, "superRank" === mo ? (0, Co.u)(Date.now()).price : (0, vT.g)(mo)),
              busy: Ro,
              onAct: () => {
                Lo(pp)
              },
              onNeedRecipient: () => {
                xp.current ? xp.current.focus() : (Up(QT), Kp())
              },
              highlight: np === pp
            }),
            giftNote: Zp && Tp(Zp),
            recipientInput: (0, fp.jsx)(WT.e, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Tp("socialBar:enterPlayerName"),
              giftRecipient: Ip,
              inputRef: xp,
              text: Ip.query
            }),
            onBuyForYourself: Ip.clear,
            ownedPacks: Zo,
            startAsGift: "gift" === To,
            highlightCta: np === pp
          }, pp)
        })
      }
      var mo;
      "superRank" === Cp.kind && null !== Oo.superRank && (Xo = (0, fp.jsx)(Pp.d, {
        ref: Gp,
        className: ko()(no, "StoreDetailView"),
        children: (0, fp.jsx)(wT.b, {
          state: Oo.superRank.state,
          daysLeft: Oo.superRankDaysLeft,
          wearer: Ao,
          mode: To,
          giftName: vo,
          busy: Ro,
          highlight: "superRank" === np,
          purchaseError: Jp,
          onBack: () => {
            Up(QT)
          },
          onChooseRecipient: () => {
            Up(QT), Kp()
          },
          onAct: () => {
            Lo("superRank")
          }
        })
      }));
      const Wo = null === Xo;
      if (Wo && !Hp && Yp(!0), !Wo && !Hp) return Xo;
      const co = (0, fp.jsx)(mT.b, {
        selfName: ap ? Op.getPlayerName() : "",
        giftRecipient: Ip,
        suggestionsVersion: null !== (op = null === kp || void 0 === kp ? void 0 : kp.seq) && void 0 !== op ? op : 0,
        pulseSignal: Wo ? Sp : 0,
        focusedSignalRef: Fp,
        disabled: Ro || !ap
      });
      return (0, fp.jsxs)(fp.Fragment, {
        children: [Xo, (0, fp.jsx)(Pp.d, {
          className: no,
          style: Wo ? void 0 : ET,
          children: (0, fp.jsxs)("div", {
            ref: cp,
            className: "StoreScroller",
            onScroll: pp => {
              Wo && (Ep.current = pp.currentTarget.scrollTop)
            },
            children: [Uo && co, !Uo && Wo && (0, fp.jsx)(wp.j, {
              children: (0, fp.jsx)("div", {
                className: ko()("StoreBarControls", {
                  StoreCompact: Vo
                }),
                children: co
              })
            }), kp && (0, fp.jsxs)(Mo.b, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                Mp(null)
              },
              children: [(0, fp.jsx)(AT.d, {
                showSignal: kp.seq
              }), LT.c, " ", Tp("store:giftSent", {
                name: kp.name
              })]
            }, kp.seq), !kp && Jp && (0, fp.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: Tp(Jp)
            }), qo && io.claimFailed, (0, fp.jsx)(GT.d, {
              layout: Oo,
              hidden: !Wo,
              mountAtOnce: null !== Qp.current,
              bundleGift: "gift" === To ? {
                recipientName: vo,
                lookingUp: "pending" === Ip.recipient.status,
                busy: Ro,
                onNeedRecipient: Kp,
                onSent: pp => {
                  (0, yp.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), Jo({
                    name: pp,
                    cosmetics: Ip.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, LT.t)(go),
              busy: Ro,
              highlightItem: np,
              onOpen: function(pp) {
                (0, yp.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: pp
                }), Up((0, Fo.g)(pp))
              },
              onAct: Lo,
              onNeedRecipient: Kp,
              dailyDropTile: qo && io.tile,
              rankWearer: Ao,
              portrait: ro,
              dealBanner: "self" === To && null !== Np && (0, fp.jsx)(YT.b, {
                view: Np,
                highlight: np,
                scrollSignal: mp,
                onScrolledIntoView: () => {
                  Wp(0)
                }
              })
            }), io.reveal]
          })
        })]
      })
    }));
    var eT = gp(11587),
      fT = gp(5540),
      KT = gp(3056),
      NT = gp(2153),
      pz = gp(1847),
      oz = gp(5213),
      gz = gp(5359),
      Zz = gp(5219),
      Tz = gp(5383),
      zz = gp(5465),
      Oz = gp(5412),
      Dz = gp(5237),
      az = gp(5364),
      Bz = gp(4181),
      Iz = gp(3007),
      lz = gp(3103),
      bz = gp(2678),
      jz = gp(5342),
      qz = gp(5336),
      Cz = gp(3154),
      iz = gp(1321),
      Uz = gp(5474);

    function rz(pp) {
      let {
        friends: op,
        loading: gp,
        followsLeader: Zp,
        showHiddenLocationWarning: Tp
      } = pp;
      const {
        t: Op
      } = (0, Bp.D)(), {
        userContext: Dp
      } = (0, zp.d)();
      return (0, fp.jsxs)(Uz.b, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, fp.jsx)(xp.f, {
          label: (0, fp.jsxs)(fp.Fragment, {
            children: [(0, fp.jsx)(Yp.e, {
              name: bz.b
            }), " ", Op("socialBar:friends")]
          }),
          meta: (0, fp.jsxs)(fp.Fragment, {
            children: [(0, fp.jsx)(xp.e, {
              count: op.length
            }), op.length >= (0, no.b)(Dp.getPlayerRanks()) && (0, fp.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: Op("socialBar:limitReached")
            })]
          })
        }), Tp && (0, fp.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, fp.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, fp.jsx)(Yp.e, {
              name: "info-circle"
            })
          }), (0, fp.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: Op("socialBar:locationIsHidden")
          })]
        }), gp && (0, fp.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, fp.jsx)(Ep.d, {})
        }), !gp && 0 === op.length && (0, fp.jsx)(zz.d, {
          icon: "user-plus",
          children: Op("socialBar:noFriends")
        }), !gp && op.length > 0 && (0, fp.jsx)("div", {
          className: "PlayerRows",
          children: (0, fp.jsx)(az.d, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [op],
            children: op.map(((pp, gp) => (0, fp.jsx)(Zz.i, {
              playerSocialPreview: pp,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: pp => {
                NT.e.removeFriendFromState(pp)
              },
              zIndex: op.length - gp,
              children: (0, fp.jsx)(Zz.e, {
                friend: pp,
                followsLeader: Zp,
                analyticsSurface: "social_menu"
              })
            }, `${pp.name}_${pp.isError}`)))
          })
        })]
      })
    }
    var dz = gp(5331);

    function Vz(pp) {
      let {
        show: op
      } = pp;
      return op ? (0, fp.jsx)(vz, {}) : null
    }

    function vz() {
      const {
        t: pp
      } = (0, Bp.D)(), {
        followsLeader: op,
        partyInformation: gp
      } = (0, KT.l)(), {
        loading: Tp,
        friends: zp,
        requests: Op,
        invites: Dp,
        sameNetwork: ap
      } = (0, NT.m)(), {
        hideSocialLocationFrom: Ip
      } = (0, jp.m)(["hideSocialLocationFrom"]), lp = iz.k && (0, no.n)(Ip), [bp, qp] = (0, Zp.useState)(Cz.j);
      (0, Zp.useEffect)((() => {
        (0, Cz.c)()
      }), []);
      const Cp = Op.map((pp => pp.name)),
        {
          state: ip,
          recentRequesters: Up
        } = (0, Dz.n)(),
        rp = new Map([...("loaded" === ip.status ? ip.recentPlayers : []).map((pp => [pp.preview.name, pp])), ...Up.map((pp => [pp.name, pp]))]);
      return (0, fp.jsx)(Pp.d, {
        children: (0, fp.jsxs)("div", {
          className: "SocialMenu",
          children: [(0, fp.jsxs)("div", {
            className: "SocialMenuSide",
            children: [(0, fp.jsxs)(Uz.b, {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, fp.jsx)(xp.f, {
                label: (0, fp.jsxs)(fp.Fragment, {
                  children: [(0, fp.jsx)(Yp.e, {
                    name: "user-group"
                  }), " ", pp("socialBar:party")]
                })
              }), (0, fp.jsx)(oz.c, {}), !(0, dz.c)() && (0, fp.jsx)(gz.b, {
                title: pp("socialBar:inviteFriendsToParty"),
                players: (0, gz.e)(zp, gp),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })]
            }), (0, fp.jsxs)(Uz.b, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, fp.jsx)(xp.f, {
                label: (0, fp.jsxs)(fp.Fragment, {
                  children: [(0, fp.jsx)(Yp.e, {
                    name: "user-plus"
                  }), " ", pp("socialBar:addFriend")]
                })
              }), (0, fp.jsx)(qz.c, {
                analyticsValue: "social_menu"
              }), (0, fp.jsx)(jz.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Dp.length > 0 && (0, fp.jsxs)(Uz.b, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, fp.jsx)(xp.f, {
                label: (0, fp.jsxs)(fp.Fragment, {
                  children: [(0, fp.jsx)(Yp.e, {
                    name: "bell"
                  }), " ", pp("socialBar:invites")]
                }),
                meta: (0, fp.jsx)(xp.e, {
                  count: Dp.length
                })
              }), Dp.map((op => (0, fp.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, fp.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, fp.jsx)(Bz.e, {
                    invite: op
                  })
                }), (0, fp.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, fp.jsx)(Bz.i, {
                    invite: op
                  })
                }), (0, fp.jsx)(Hp.m, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Iz.i)(op)
                  },
                  analyticsClick: (0, Iz.m)(op, !0, "social_menu"),
                  children: "playRequest" === op.destination.kind ? pp("general:accept") : pp("general:join")
                }), (0, fp.jsx)(pz.d, {
                  tooltipInner: (0, fp.jsx)(fp.Fragment, {
                    children: pp("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, fp.jsx)(Hp.f, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === bp || void 0 === bp ? void 0 : bp.kind) && bp.inviteId === op.id,
                    onClick: () => {
                      NT.e.declineInvite(op.id)
                    },
                    analyticsClick: (0, Iz.m)(op, !1, "social_menu"),
                    children: (0, fp.jsx)(Yp.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, op.id)))]
            }), (0, fp.jsxs)(Uz.b, {
              className: "SocialMenuBox SocialMenuRequests",
              children: [(0, fp.jsx)(xp.f, {
                label: (0, fp.jsxs)(fp.Fragment, {
                  children: [(0, fp.jsx)(Yp.e, {
                    name: bz.f
                  }), " ", pp("socialBar:requests")]
                }),
                meta: (0, fp.jsxs)(fp.Fragment, {
                  children: [(0, fp.jsx)(xp.e, {
                    count: Op.length
                  }), Op.length === no.s && (0, fp.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: pp("socialBar:limitReached")
                  })]
                })
              }), Tp && (0, fp.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, fp.jsx)(Ep.d, {})
              }), !Tp && 0 === Op.length && (0, fp.jsx)(zz.d, {
                icon: "user-check",
                children: pp("socialBar:noFriendRequests")
              }), !Tp && Op.length > 0 && (0, fp.jsx)("div", {
                className: "PlayerRows",
                children: (0, fp.jsx)(az.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Op],
                  children: Op.map(((op, gp) => {
                    const Zp = rp.get(op.name);
                    return (0, fp.jsxs)(Zz.i, {
                      playerSocialPreview: op,
                      zIndex: Op.length - gp,
                      padDefaultFocus: (0, Cz.f)(bp, op.name, gp),
                      status: Zp && (0, fp.jsx)(Oz.b, {
                        gameNameWithVariation: Zp.gameNameWithVariation,
                        isPrivateLobby: Zp.isPrivateLobby
                      }),
                      children: [(0, fp.jsx)(pz.d, {
                        tooltipInner: (0, fp.jsx)(fp.Fragment, {
                          children: pp("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, fp.jsx)(Hp.d, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            qp((0, Cz.d)(Cp, gp)), (0, lz.e)(op.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, fp.jsx)(Yp.e, {
                            name: "check"
                          })
                        })
                      }), (0, fp.jsx)(pz.d, {
                        tooltipInner: (0, fp.jsx)(fp.Fragment, {
                          children: pp("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, fp.jsx)(Hp.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            qp((0, Cz.d)(Cp, gp)), (0, lz.e)(op.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, fp.jsx)(Yp.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${op.name}_${op.isError}`)
                  }))
                })
              })]
            }), (0, fp.jsx)(Oz.i, {}), iz.k && !Tp && ap.length > 0 && (0, fp.jsxs)(Uz.b, {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, fp.jsx)(xp.f, {
                label: (0, fp.jsxs)(fp.Fragment, {
                  children: [(0, fp.jsx)(Yp.e, {
                    name: "wifi"
                  }), " ", pp("socialBar:sameNetwork")]
                }),
                meta: (0, fp.jsx)(xp.e, {
                  count: ap.length
                })
              }), (0, fp.jsx)(Tz.d, {
                players: ap,
                friends: zp,
                followsLeader: op
              })]
            })]
          }), (0, fp.jsx)("div", {
            className: "SocialMenuSide",
            children: (0, fp.jsx)(rz, {
              friends: zp,
              loading: Tp,
              followsLeader: op,
              showHiddenLocationWarning: lp
            })
          })]
        })
      })
    }
    var Sz = gp(5013),
      Rz = gp(3158),
      Fz = gp(5160),
      Az = gp(38449),
      yz = gp(38460),
      sz = gp(1235),
      Jz = gp(4981),
      Lz = gp(38451);

    function kz(pp) {
      let {
        view: op,
        claiming: gp
      } = pp;
      const {
        t: Zp
      } = (0, Bp.D)(), {
        userContext: Tp
      } = (0, zp.d)(), {
        config: Op,
        state: Dp,
        tier: ap,
        xpIntoTier: Ip,
        xpForNextTier: lp,
        placeholder: bp
      } = op, jp = Date.now(), qp = (0, Fz.o)(op, jp), Cp = ap >= Op.tierCount, ip = !bp && qp && !Cp && lp > 0, Up = lp > 0 && !Cp ? Math.min(100, Ip / lp * 100) : 100, rp = (0, Fz.g)(op, jp);
      return (0, fp.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, fp.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, fp.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, fp.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Zp("seasonPass:titleSeason", {
                season: (0, xZ.F)(Zp, Dp.seasonId)
              })
            }), (0, fp.jsx)(pz.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, fp.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, fp.jsx)("li", {
                  children: Zp("seasonPass:infoEarnXp", {
                    xp: yz.c
                  })
                }), (0, fp.jsx)("li", {
                  children: Zp("seasonPass:infoTiers", {
                    xp: Op.xpPerTier,
                    tiers: Op.tierCount
                  })
                }), (0, fp.jsx)("li", {
                  children: Zp("seasonPass:infoTracks")
                }), (0, fp.jsx)("li", {
                  children: Zp("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, fp.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, fp.jsx)(Yp.e, {
              name: "hourglass"
            }), " ", qp ? Zp("seasonPass:endsIn", {
              time: (0, Jz.c)((op.endsAtMs - jp) / 6e4)
            }) : (0, xZ.d)(op.claimEndsAtMs, Zp, jp)]
          })]
        }), (0, fp.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, fp.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, fp.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Zp("seasonPass:tier"),
              "aria-label": bp ? void 0 : `${Zp("seasonPass:tier")} ${ap}`,
              children: !bp && ap
            }), (0, fp.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": bp ? void 0 : Math.round(Up),
              "aria-busy": bp,
              children: [(0, fp.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Up}%`
                }
              }), (0, fp.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!bp && Cp && Zp("seasonPass:passComplete"), ip && Zp("seasonPass:xpProgress", {
                  xp: Ip,
                  xpForNextTier: lp
                })]
              })]
            }), ip && (0, fp.jsxs)(fp.Fragment, {
              children: [(0, fp.jsx)(Yp.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, fp.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: ap + 1
              })]
            })]
          }), (0, fp.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [qp && !Cp && rp && (0, fp.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, fp.jsx)(Yp.e, {
                name: "angles-up"
              }), " ", Zp("seasonPass:xpBoostActive", {
                multiplier: rp.multiplier,
                time: (0, Jz.c)(Math.ceil((rp.endsAtMs - jp) / 6e4))
              })]
            }), qp && !Cp && !rp && (0, fp.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Zp("seasonPass:playToEarn")
            }), Tp.type === sz.d.ANONYMOUS && (0, fp.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Zp("seasonPass:logInToKeep")
            })]
          })]
        }), (0, fp.jsx)(Lz.d, {
          count: op.claimable.length,
          claiming: gp
        })]
      })
    }
    var Mz = gp(5030),
      nz = gp(4888),
      Xz = gp(38462),
      mz = gp(38476),
      Wz = gp(4208),
      cz = gp(38472);

    function Gz(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Tp
      } = (0, Bp.D)(), {
        config: zp,
        state: Op
      } = op, Dp = zp.tierCount, ap = (0, Fz.o)(op) ? (0, Sz.f)(zp, Op.xp, Dp) : null, [Ip, lp] = (0, Zp.useState)(null), bp = (0, Zp.useRef)(!0);
      if ((0, Zp.useEffect)((() => (bp.current = !0, () => {
          bp.current = !1
        })), []), null === ap && null === Ip) return null;
      return (0, fp.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, fp.jsx)(pz.d, {
          tooltipInner: (0, fp.jsx)("div", {
            className: "CircleInfoTooltip",
            children: gp(Op.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, fp.jsx)(Hp.m, {
            loading: null !== Ip,
            onClick: () => {
              null !== ap && null === Ip && (async pp => {
                const op = (0, Sz.e)(zp, {
                  tier: Dp,
                  track: Op.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, cz.d)(gp, Tp.code, op, Dp, pp)) return;
                lp(pp);
                const Zp = await (0, cz.e)(Dp, pp);
                bp.current && lp(null), null !== Zp && ZZ.i.showMessage({
                  translationKey: Zp
                })
              })(ap)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Dp}:${ap}`
            },
            children: (0, fp.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [gp("seasonPass:unlockAll"), (0, fp.jsx)("span", {
                children: "\xb7"
              }), (0, fp.jsx)(Wz.b, {
                amount: null !== ap && void 0 !== ap ? ap : Ip
              })]
            })
          })
        })
      })
    }
    var wz = gp(38481),
      Pz = gp(1966),
      Hz = gp(37868),
      uz = gp(6818),
      Yz = gp(38487),
      xz = gp(38492);

    function Qz(pp) {
      var op, gp;
      let {
        view: Tp,
        claimingKeys: Op,
        hyperWaitingCount: Dp,
        onClaim: ap,
        hidden: Ip = !1
      } = pp;
      const {
        t: lp
      } = (0, Bp.D)(), bp = (0, Zp.useRef)(null), jp = (0, Zp.useRef)(null);
      (0, Pz.e)(jp);
      const {
        config: qp,
        tier: Cp,
        xpIntoTier: ip,
        xpForNextTier: Up,
        state: rp
      } = Tp, dp = (0, zp.d)().userContext.getOwnedCosmeticPacks(), Vp = (0, Fz.o)(Tp), vp = (0, mz.h)(rp.hasHyperRank, Vp), Sp = (0, Zp.useRef)(!1);
      (0, Zp.useLayoutEffect)((() => {
        Tp.placeholder || (Sp.current = !1)
      }), [Tp.placeholder]);
      const Rp = null !== (op = null === (gp = Tp.claimable[0]) || void 0 === gp ? void 0 : gp.tier) && void 0 !== op ? op : Math.min(Cp + 1, qp.tierCount),
        {
          drawn: Fp,
          allDrawn: Ap,
          show: yp,
          showAll: sp
        } = (0, uz.i)(qp.tierCount, Ez, Ip),
        Jp = (0, Zp.useRef)(null);
      (0, Zp.useLayoutEffect)((() => {
        const pp = bp.current;
        if (!Sp.current) {
          const op = pp.querySelector(`[data-tier="${Rp}"]`).getBoundingClientRect(),
            gp = pp.getBoundingClientRect();
          pp.scrollLeft += op.left - gp.left - .3 * pp.clientWidth, pp.scrollTop += op.top - gp.top - .3 * pp.clientHeight, Jp.current = {
            left: pp.scrollLeft,
            top: pp.scrollTop
          }
        }
        Ap || yp((0, uz.e)(pp, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [Rp, Tp.placeholder]), (0, Zp.useLayoutEffect)((() => {
        if (Ap) return;
        const pp = bp.current;
        return (0, uz.h)(pp, (() => {
          yp((0, uz.e)(pp, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [Ap, yp]), (0, Hz.e)(bp, {
        onWheel: () => {
          Sp.current = !0
        }
      });
      const Lp = Up > 0 ? ip / Up : 1;
      return (0, fp.jsxs)("div", {
        className: ko()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !rp.hasHyperRank
        }),
        style: Ip ? Yz.b : void 0,
        children: [(0, fp.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, fp.jsxs)("div", {
            className: ko()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !rp.hasHyperRank || vp
            }),
            ref: jp,
            children: [(0, fp.jsx)(nz.b, {
              track: "hyper",
              name: lp("seasonPass:hyperTrack"),
              locked: !rp.hasHyperRank
            }), (0, fp.jsx)(mz.e, {
              waitingCount: Dp,
              hasHyperRank: rp.hasHyperRank,
              accruing: Vp
            })]
          }), (0, fp.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, fp.jsx)(nz.b, {
              track: "free",
              name: lp("seasonPass:freeTrack")
            })
          })]
        }), (0, fp.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: bp,
          onPointerDown: () => {
            Sp.current = !0
          },
          onScroll: pp => {
            const op = Jp.current,
              {
                scrollLeft: gp,
                scrollTop: Zp
              } = pp.currentTarget;
            Ap || (null === op || void 0 === op ? void 0 : op.left) === gp && op.top === Zp || sp()
          },
          children: (0, fp.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [qp.tiers.map((pp => {
              const op = pp.tier,
                gp = function(pp, op, gp) {
                  if (pp <= op) return "reached";
                  return gp && pp === op + 1 ? "earning" : "locked"
                }(op, Cp, Vp),
                Zp = "earning" === gp,
                zp = op === qp.tierCount,
                Dp = (0, xz.c)(op, Cp, qp.tierCount, Vp, Lp);
              return (0, fp.jsx)(hz, {
                tierRewards: pp,
                final: zp,
                drawTiles: zp || op >= Fp.from && op <= Fp.to,
                nodeState: gp,
                roadFillLeft: Dp.left,
                roadFillRight: Dp.right,
                progress: Zp ? Lp : 0,
                freeState: Tp.tileState({
                  tier: op,
                  track: "free"
                }),
                hyperState: Tp.tileState({
                  tier: op,
                  track: "hyper"
                }),
                freeClaiming: Op.has((0, Fz.u)({
                  tier: op,
                  track: "free"
                })),
                hyperClaiming: Op.has((0, Fz.u)({
                  tier: op,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, xZ.f)(qp, {
                  tier: op,
                  track: "free"
                }, dp),
                hyperOwnedSuperGems: (0, xZ.f)(qp, {
                  tier: op,
                  track: "hyper"
                }, dp),
                hasHyperRank: rp.hasHyperRank,
                onClaim: ap
              }, op)
            })), !Tp.placeholder && (0, fp.jsx)(Gz, {
              view: Tp
            })]
          })
        })]
      })
    }
    const Ez = 2;
    const hz = (0, Zp.memo)((function(pp) {
      let {
        tierRewards: op,
        final: gp,
        drawTiles: Zp,
        nodeState: Tp,
        roadFillLeft: zp,
        roadFillRight: Op,
        progress: Dp,
        freeState: ap,
        hyperState: Bp,
        freeClaiming: Ip,
        hyperClaiming: lp,
        freeOwnedSuperGems: bp,
        hyperOwnedSuperGems: jp,
        hasHyperRank: qp,
        onClaim: Cp
      } = pp;
      const {
        tier: ip
      } = op;
      return (0, fp.jsxs)("div", {
        className: ko()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: gp
        }),
        "data-tier": ip,
        children: [(0, fp.jsx)(fz, {
          tier: ip,
          track: "hyper",
          reward: Zp ? op.hyper : null,
          tileState: Bp,
          claiming: lp,
          ownedSuperGems: jp,
          hyperMark: ez(qp, Bp),
          final: gp,
          onClaim: Cp
        }), (0, fp.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, fp.jsx)(tz, {
            side: "left",
            fill: zp
          }), (0, fp.jsx)(tz, {
            side: "right",
            fill: Op
          }), (0, fp.jsx)(wz.b, {
            tier: ip,
            state: Tp,
            progress: Dp
          })]
        }), (0, fp.jsx)(fz, {
          tier: ip,
          track: "free",
          reward: Zp ? op.free : null,
          tileState: ap,
          claiming: Ip,
          ownedSuperGems: bp,
          hyperMark: null,
          final: gp,
          onClaim: Cp
        })]
      })
    }));

    function tz(pp) {
      let {
        side: op,
        fill: gp
      } = pp;
      return (0, fp.jsx)("span", {
        className: ko()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === op,
          SeasonPassTrackRoadRight: "right" === op,
          SeasonPassTrackRoadFilled: gp >= 1
        }),
        children: gp > 0 && gp < 1 && (0, fp.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": gp
          }
        })
      })
    }

    function ez(pp, op) {
      return pp ? null : "claimed" === op ? "bolt" : "padlock"
    }

    function fz(pp) {
      let {
        tier: op,
        track: gp,
        reward: Zp,
        tileState: Tp,
        claiming: zp,
        ownedSuperGems: Op,
        hyperMark: Dp,
        final: ap,
        onClaim: Ip
      } = pp;
      const {
        t: lp
      } = (0, Bp.D)();
      return Zp ? (0, fp.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${gp}`,
        children: (0, fp.jsx)(Mz.g, {
          reward: Zp,
          tileState: Tp,
          track: gp,
          size: "large",
          onClaim: () => {
            Ip({
              tier: op,
              track: gp
            })
          },
          claiming: zp,
          hyperMark: Dp,
          ownedSuperGems: Op,
          onPreview: () => {
            (0, Xz.m)(Zp, {
              tier: op,
              track: gp
            })
          },
          children: ap && (0, fp.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: lp("seasonPass:finalReward")
          })
        })
      }) : (0, fp.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${gp}`
      })
    }
    var Kz = gp(5173),
      Nz = gp(38495),
      pO = gp(38516),
      oO = gp(37855);

    function gO(pp) {
      let {
        show: op
      } = pp;
      const {
        keys: gp,
        shownKey: Zp
      } = (0, Yz.d)(op);
      return (0, wp.o)(op), (0, fp.jsx)(fp.Fragment, {
        children: gp.map((pp => (0, fp.jsx)(ZO, {
          show: pp === Zp
        }, pp)))
      })
    }

    function ZO(pp) {
      let {
        show: op
      } = pp;
      const {
        t: gp
      } = (0, Bp.D)(), Tp = (0, QZ.d)();
      (0, Zp.useEffect)((() => op ? Xz.g : void 0), [op]);
      const [Op, Dp] = (0, Rz.f)((pp => {
        (0, yp.reportAnalyticsClick)({
          id: "season_pass.open",
          value: pp
        })
      })), {
        userContext: ap
      } = (0, zp.d)(), Ip = "loaded" === Tp.status ? Tp.view : "noSeason" === Tp.status ? null : (0, Az.e)(ap.getPlayerRanks().includes("hyper"));
      return (0, fp.jsxs)(Pp.d, {
        className: "SeasonPassScreen",
        style: op ? void 0 : Yz.b,
        bleed: !0,
        children: [null === Ip && "loading" === Tp.status && (0, fp.jsx)(Ep.d, {}), null === Ip && "error" === Tp.status && (0, fp.jsx)(TO, {}), "noSeason" === Tp.status && (0, fp.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, fp.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, xZ.e)(gp)
          })
        }), null !== Ip && (0, fp.jsx)(OO, {
          show: op,
          view: Ip,
          claimingKeys: "loaded" === Tp.status ? Tp.claimingKeys : zO,
          loadFailed: "error" === Tp.status,
          tab: Op,
          onTabChange: Dp
        })]
      })
    }

    function TO() {
      const {
        t: pp
      } = (0, Bp.D)();
      return (0, fp.jsx)(pO.d, {
        message: pp("seasonPass:errorLoad"),
        onRetry: () => {
          QZ.b.retry()
        }
      })
    }
    const zO = new Set;

    function OO(pp) {
      let {
        show: op,
        view: gp,
        claimingKeys: Tp,
        loadFailed: zp,
        tab: Op,
        onTabChange: Dp
      } = pp;
      const {
        t: ap
      } = (0, Bp.D)(), Ip = gp.config.gifting, lp = null !== Ip && "gifting" === Op, bp = gp.config.tiers.filter((pp => "needsHyper" === gp.tileState({
        tier: pp.tier,
        track: "hyper"
      }))).length, jp = Tp.size > 0, qp = (0, Kz.D)(), Cp = (0, Zp.useRef)({
        view: gp,
        itemsEnabled: qp
      });
      Cp.current = {
        view: gp,
        itemsEnabled: qp
      };
      const ip = (0, Zp.useCallback)((pp => {
          const {
            view: op,
            itemsEnabled: gp
          } = Cp.current, Zp = (0, Sz.e)(op.config, pp);
          null !== Zp && (0, Fz.s)(Zp, op, gp) ? (0, Xz.m)(Zp, pp) : function(pp) {
            QZ.b.claim(pp).catch((pp => {
              console.error("Failed to claim season pass reward", pp)
            }))
          }(pp)
        }), []),
        {
          keys: Up,
          shownKey: rp
        } = (0, Yz.d)(!lp && !zp);
      return (0, fp.jsxs)("div", {
        className: ko()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: lp,
          SeasonPassScreenPlaceholder: gp.placeholder
        }),
        children: [(0, fp.jsx)(kz, {
          view: gp,
          claiming: jp
        }), op && null !== Ip && (0, fp.jsx)(oO.b, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: ap("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: ap("seasonPass:giftingTab")
          }],
          value: Op,
          ariaLabel: ap("seasonPass:title"),
          onChange: Dp,
          swipeable: !0
        }), lp && (0, fp.jsx)(Nz.c, {
          seasonId: gp.state.seasonId,
          config: Ip,
          accruing: (0, Fz.o)(gp)
        }, gp.state.seasonId), !lp && zp && (0, fp.jsx)(TO, {}), Up.map((pp => {
          const zp = !op || pp !== rp;
          return (0, fp.jsxs)(Zp.Fragment, {
            children: [(0, fp.jsx)(Qz, {
              view: gp,
              claimingKeys: Tp,
              hyperWaitingCount: bp,
              onClaim: ip,
              hidden: zp
            }), (0, fp.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: zp ? Yz.b : void 0,
              children: [(0, fp.jsx)(Lz.d, {
                count: gp.claimable.length,
                claiming: jp
              }), (0, fp.jsx)(mz.e, {
                waitingCount: bp,
                hasHyperRank: gp.state.hasHyperRank,
                accruing: (0, Fz.o)(gp)
              })]
            })]
          }, pp)
        }))]
      })
    }
    var DO = gp(38261),
      aO = gp(4540),
      BO = gp(2552);

    function IO() {
      return (0, fp.jsx)(aO.b, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }

    function lO(pp) {
      let {
        wallet: op,
        bar: gp,
        page: Tp,
        tabs: Op
      } = pp;
      const {
        userContext: Dp,
        isUserContextUpdating: ap
      } = (0, zp.d)(), Bp = (0, Zp.useRef)(null), Ip = (0, Zp.useRef)(null), lp = (0, Zp.useRef)(null), bp = (0, Zp.useRef)(null), [jp, qp] = (0, Zp.useState)(0);
      return (0, Zp.useLayoutEffect)((() => {
        const pp = Bp.current,
          op = () => {
            pp.style.minWidth = "";
            const op = Tp.firstElementChild,
              gp = Tp.lastElementChild,
              Zp = null !== op && null !== gp ? gp.getBoundingClientRect().right - op.getBoundingClientRect().left : 0;
            let zp = pp.getBoundingClientRect().width + Math.max(0, Tp.getBoundingClientRect().width - Zp),
              Op = 0,
              Dp = 0;
            const ap = bp.current;
            let Bp = {
              least: 0,
              full: 0
            };
            if (null !== ap) {
              ap.style.maxWidth = "5rem";
              const pp = ap.getBoundingClientRect().width;
              ap.style.maxWidth = "", Bp = {
                least: pp,
                full: ap.getBoundingClientRect().width
              }
            }
            for (const pp of [Ip.current, lp.current, ap]) {
              if (null !== pp) {
                let op = pp.getBoundingClientRect().width;
                if (pp === ap && (op = Math.max(Bp.least, Math.min(Bp.full, zp)), ap.style.maxWidth = `${op}px`), zp -= op, zp < -.5) break;
                Op += op
              }
              Dp++
            }
            pp.style.minWidth = `${Op}px`, qp(Dp)
          };
        op();
        const Zp = new ResizeObserver(op);
        for (const Tp of [gp, Op, Ip.current, lp.current, bp.current]) null !== Tp && Zp.observe(Tp);
        return () => {
          Zp.disconnect()
        }
      }), [op, gp, Tp, Op, ap]), (0, fp.jsxs)("div", {
        ref: Bp,
        className: "MenuBarPlayer",
        children: [(0, fp.jsx)("div", {
          ref: lp,
          className: ko()("MenuBarPlayerPicture", {
            MenuBarPlayerPartHidden: jp < 2
          }),
          children: (0, fp.jsx)(eZ.d, {
            cosmetics: Dp.getPlayerCosmetics()
          })
        }), !ap && (0, fp.jsx)("div", {
          ref: bp,
          className: ko()("MenuBarPlayerName", {
            MenuBarPlayerPartHidden: jp < 3
          }),
          children: (0, fp.jsx)(BO.d, {
            text: Dp.getPlayerNameWithRanks()
          })
        }), op && (0, fp.jsx)("div", {
          ref: Ip,
          className: ko()("MenuBarPlayerWallet", {
            MenuBarPlayerPartHidden: jp < 1
          }),
          children: (0, fp.jsx)(IO, {})
        })]
      })
    }
    var bO = gp(4130),
      jO = gp(38522),
      qO = gp(38525),
      CO = gp(5773),
      iO = gp(38531),
      UO = gp(1421);
    const rO = (0, Zp.lazy)((() => Promise.all([gp.e(142), gp.e(251), gp.e(244)]).then((() => gp(41643))).then((pp => ({
      default: pp.CodeEditor
    })))));

    function dO() {
      qp.b.openPage(Up.t.WORLD_CODE)
    }

    function VO() {
      null === qp.b.topDialog() ? qp.b.close() : qp.b.closePage(Up.t.WORLD_CODE)
    }
    const vO = (0, Zp.memo)((function(pp) {
        let {
          show: op
        } = pp;
        const {
          gameState: gp
        } = (0, jp.m)(["gameState"]);
        return "inGame" === gp && (0, fp.jsx)(Zp.Suspense, {
          fallback: null,
          children: (0, fp.jsx)(rO, {
            show: op,
            onOpen: dO,
            onClose: VO,
            isLobbyCode: !0
          })
        })
      })),
      SO = (0, HZ.c)() ? (0, Zp.lazy)((() => Promise.all([gp.e(303), gp.e(334), gp.e(302), gp.e(314), gp.e(337), gp.e(335), gp.e(333)]).then((() => gp(43281))))) : null,
      RO = (0, Zp.memo)((function() {
        const {
          t: pp
        } = (0, Bp.D)(), {
          gameState: op,
          crosshairGameView: gp,
          everythingMenuOverLoadingScreen: Op,
          worldPanelHud: Dp
        } = (0, jp.m)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), Ip = (0, qp.h)(), lp = (0, UO.e)(Ip), bp = (0, Cp.t)(lp), ip = (0, Cp.o)(lp), rp = (0, Cp.j)(Ip), Vp = "inGame" === op, {
          userContext: vp
        } = (0, zp.d)(), Sp = (0, yo.usePurchasesAllowed)(), [Rp, Fp] = (0, Zp.useState)(null), Ap = (0, Zp.useRef)(null);
        (0, Zp.useEffect)((() => {
          bp === Up.t.CUSTOMISATION && (0, yp.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, bO.h)()
          })
        }), [bp]), (0, Zp.useEffect)((() => {
          !rp && jp.b.get("everythingMenuOverLoadingScreen") && jp.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [rp]);
        const sp = bp === Up.t.SHOP,
          Jp = (0, Zp.useRef)(null),
          Lp = (0, Zp.useCallback)((() => null !== Jp.current && (0, eT.h)(Jp.current)), []);
        (0, Zp.useEffect)((() => qp.b.registerStepBack(Lp)), [Lp]);
        const kp = rp && !gp && null === (0, Cp.z)(Ip),
          Mp = !(0, ap.isMobileApp)() && (0, CO.k)() && (0, MZ.h)(vp.getPlayerRanks()),
          np = Mp && kp && bp !== Up.t.COSMETIC_SHOP && bp !== Up.t.WORLD_CODE,
          Xp = !Vp,
          mp = kp && Xp;
        let Wp = Xp || bp === Up.D ? "1" : "0.85";
        null !== Dp && (Wp = "0"), (0, Zp.useLayoutEffect)((() => {
          if (mp) return jp.b.set({
            menuCoversPage: !0
          }), () => {
            jp.b.set({
              menuCoversPage: !1
            })
          }
        }), [mp]), (0, qO.d)("EverythingMenuShown", kp), (0, qO.d)("EverythingMenuCoversPage", mp);
        const cp = (0, Zp.useRef)(null),
          Gp = kp && Vp;
        (0, jO.f)(cp, Gp && ip, ".PauseMenuLeave", "leave"), (0, jO.f)(cp, Gp, ".EverythingMenuBody", "menu");
        const Pp = null !== bp && !sp,
          [Yp, xp] = (0, Zp.useState)(null),
          [Qp, Ep] = (0, Zp.useState)(null),
          hp = (0, Zp.useMemo)((() => ({
            page: Yp,
            tabs: Qp,
            body: Jp
          })), [Yp, Qp]),
          [tp, ep] = (0, Zp.useState)(null),
          [Kp, Np] = (0, Zp.useState)(0),
          po = Kp > 0,
          [oo, go] = (0, Zp.useState)(0),
          Zo = oo > 0,
          To = (0, fp.jsx)("div", {
            className: ko()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== Rp,
              EverythingMenuCloseButtonInBar: Pp
            }),
            onClick: () => {
              qp.b.back()
            },
            children: (0, fp.jsx)(Hp.i, {
              className: "EverythingMenuCloseButton",
              padBack: null === Rp
            })
          });
        return (0, fp.jsx)(JZ.e, {
          showing: rp,
          globallyUniqueKey: YZ.c,
          alwaysMountChildren: !0,
          keepsMovement: sp,
          doGameplayStartStopOnShow: Vp && bp !== Up.t.WORLD_CODE,
          children: (0, fp.jsx)(kZ.e, {
            className: ko()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Op,
              EverythingMenuWorldTouchControl: "touchControls" === Dp
            }),
            show: kp,
            children: (0, fp.jsx)(LZ.c, {
              close: () => {
                qp.b.back()
              },
              escDoesExit: bp !== Up.t.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== Rp ? XZ.c : void 0,
              closeOnPressBackground: XZ.g,
              children: (0, fp.jsxs)("div", {
                className: ko()("EverythingMenu", {
                  EverythingMenuWithBar: Pp && !Zo,
                  EverythingMenuWithAd: np
                }),
                ref: cp,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": Wp
                },
                children: [(null !== bp && !Pp || ip && !Vp) && null === Rp && To, null !== bp && null !== Rp && (0, Tp.createPortal)(To, Rp), (0, fp.jsx)("div", {
                  ref: Jp,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: (0, fp.jsx)(wp.l.Provider, {
                    value: hp,
                    children: (0, fp.jsx)(wp.f.Provider, {
                      value: Np,
                      children: (0, fp.jsxs)(wp.c.Provider, {
                        value: go,
                        children: [Ip.some((pp => "pause" === pp.kind)) && (0, fp.jsx)(rT, {
                          show: ip
                        }), (0, fp.jsx)(yZ, {
                          show: bp === Up.t.SETTINGS
                        }), (0, fp.jsx)(sZ.b, {
                          show: bp === Up.t.CUSTOMISATION
                        }), (0, fp.jsx)(DO.d.Provider, {
                          value: Fp,
                          children: (0, fp.jsx)(Zp.Suspense, {
                            fallback: null,
                            children: (0, fp.jsx)(nZ.d, {
                              show: sp
                            })
                          })
                        }), (0, fp.jsx)(wZ, {
                          show: bp === Up.t.LOBBY_LEADERBOARD
                        }), Sp && (0, fp.jsx)(tT, {
                          show: bp === Up.t.COSMETIC_SHOP
                        }), !Sp && (0, fp.jsx)(HT.b, {
                          show: bp === Up.t.COSMETIC_SHOP
                        }), (0, fp.jsx)(Vz, {
                          show: bp === Up.t.SOCIAL
                        }), (0, fp.jsx)(gO, {
                          show: bp === Up.t.SEASON_PASS
                        }), (0, fp.jsx)(vO, {
                          show: bp === Up.t.WORLD_CODE
                        }), SO && bp === Up.D && (0, fp.jsx)(Zp.Suspense, {
                          fallback: null,
                          children: (0, fp.jsx)(SO, {})
                        })]
                      })
                    })
                  })
                }), Pp && (0, fp.jsxs)("div", {
                  className: ko()("EverythingMenuBar", {
                    EverythingMenuBarWithPlayer: po,
                    EverythingMenuBarCornerOnly: Zo
                  }),
                  ref: ep,
                  "data-taps-while-playing": "touchControls" === Dp ? "" : void 0,
                  children: [(0, fp.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [po && rp && null !== tp && null !== Yp && null !== Qp && (0, fp.jsx)(lO, {
                      wallet: Sp,
                      bar: tp,
                      page: Yp,
                      tabs: Qp
                    }), (0, fp.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: xp
                    })]
                  }), (0, fp.jsx)("div", {
                    className: "EverythingMenuBarTabs",
                    ref: Ep
                  }), (0, fp.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!Vp && (0, dp.isDiscordClient)() && (0, fp.jsx)(Hp.T, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, xo.q)()
                      },
                      children: pp("settingsMenu:exitGame")
                    }), !po && rp && Sp && (0, fp.jsx)(IO, {}), null === Rp && To]
                  })]
                }), (0, fp.jsx)(Zp.Suspense, {
                  fallback: null,
                  children: (0, fp.jsx)(iO.g, {})
                }), Mp && (0, fp.jsx)(kZ.e, {
                  ref: Ap,
                  className: ko()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: sp
                  }),
                  show: np,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, fp.jsx)(fT.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Ap
                    },
                    showing: np,
                    verticalAlign: "center",
                    horizontalAlign: sp ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  38316: (pp, op, gp) => {
    gp.d(op, {
      e: () => qp,
      i: () => Ip,
      j: () => lp,
      n: () => Bp,
      p: () => Cp,
      t: () => jp,
      v: () => bp,
      w: () => ip
    });
    var Zp = gp(767),
      Tp = gp(812),
      zp = gp(3257),
      Op = gp(38319),
      Dp = gp(6216);
    const ap = 420,
      Bp = 200,
      Ip = .146,
      lp = 16;

    function bp(pp, op) {
      const gp = (pp - 2 * lp) / Dp.c,
        Zp = Math.floor(Math.min(op, ap, gp));
      return Zp >= Bp ? Zp : 0
    }

    function jp(pp, op) {
      const gp = pp.slice(-Zp.d.length),
        Tp = new Uint32Array(Zp.d.length);
      for (let Op = 0; Op < Zp.d.length; Op++) {
        var zp;
        const pp = null !== (zp = gp[Op]) && void 0 !== zp ? zp : null,
          Zp = null === pp ? void 0 : op(pp.name);
        void 0 !== Zp && (Tp[Op] = Zp | Up(pp) << 16)
      }
      return Tp
    }
    const qp = 15;

    function Cp(pp) {
      return pp.some((pp => pp >>> 16 > 0))
    }

    function ip(pp) {
      return Tp.n.some((op => {
        var gp, Zp;
        const Tp = pp[op],
          Dp = void 0 === Tp || null === (gp = (0, zp.j)(op, Tp)) || void 0 === gp ? void 0 : gp.attachments;
        return null !== (Zp = null === Dp || void 0 === Dp ? void 0 : Dp.some((pp => {
          var op;
          return void 0 !== pp.animation || void 0 !== (0, Op.c)(null !== (op = pp.texture) && void 0 !== op ? op : pp.modelGlb)
        }))) && void 0 !== Zp && Zp
      }))
    }

    function Up(pp) {
      var op, gp;
      const Zp = null === pp || void 0 === pp || null === (op = pp.attributes) || void 0 === op || null === (gp = op.customAttributes) || void 0 === gp ? void 0 : gp.enchantmentTier,
        Tp = "string" === typeof Zp ? /^Tier ([1-5])$/.exec(Zp) : null;
      return null === Tp ? 0 : Number(Tp[1])
    }
  },
  11634: (pp, op, gp) => {
    function Zp(pp) {
      return !(!pp.lobbyLeaderboardInfo && !pp.lobbyManage)
    }
    gp.d(op, {
      d: () => Zp
    })
  },
  38328: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp
    });
    var Zp = gp(792),
      Tp = gp(2670),
      zp = gp(4239),
      Op = gp(4185);

    function Dp() {
      const {
        requestedGameNameWithVariation: pp,
        gameNameWithVariation: op,
        lobbyName: gp
      } = (0, Tp.i)("connectedGame"), Dp = (0, Op.d)(pp, gp, !1), ap = (0, zp.h)("customVariationTitle") || (0, Zp.s)(op || pp || "");
      return null !== Dp && ap ? `${Dp} ${ap}` : Dp
    }
  },
  38525: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    var Zp = gp(64);

    function Tp(pp, op) {
      (0, Zp.useLayoutEffect)((() => {
        if (!op) return;
        const gp = document.documentElement.classList;
        return gp.add(pp), () => {
          gp.remove(pp)
        }
      }), [pp, op])
    }
  },
  38319: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(133);
    const Tp = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function zp(pp) {
      return (0, Zp.b)(Tp, pp)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);