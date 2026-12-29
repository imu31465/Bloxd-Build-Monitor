export const id = 163;
export const ids = [163, 296];
export const modules = {
  40198: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(62);
    const Sk = 2e3,
      Tk = 10;

    function wk(kk) {
      let {
        waiting: ek,
        store: Ck,
        data: wk,
        arrived: ik,
        onArrived: Gk,
        onGaveUp: Vk
      } = kk;
      const Yk = (0, Xk.useRef)({
        arrived: ik,
        onArrived: Gk,
        onGaveUp: Vk
      });
      Yk.current = {
        arrived: ik,
        onArrived: Gk,
        onGaveUp: Vk
      }, (0, Xk.useEffect)((() => {
        ek && Yk.current.arrived(wk) && Yk.current.onArrived()
      }), [ek, wk]), (0, Xk.useEffect)((() => {
        if (!ek) return;
        let kk, Xk = !1,
          wk = 0;
        const ik = () => {
            kk = setTimeout((() => {
              Gk()
            }), Sk)
          },
          Gk = async () => {
            wk++, await Ck.refresh(), Xk || Yk.current.arrived(Ck.getState().data) || (wk >= Tk ? Yk.current.onGaveUp() : ik())
          };
        return ik(), () => {
          Xk = !0, clearTimeout(kk)
        }
      }), [ek, Ck])
    }
  },
  39876: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      EverythingMenu: () => QJ
    });
    var Xk = Ck(62),
      Sk = Ck(83),
      Tk = Ck(1414),
      wk = Ck(1202),
      ik = Ck(4762),
      Gk = Ck(116),
      Vk = Ck(1510),
      Yk = Ck(2756),
      dk = Ck(7655),
      uk = Ck(1946),
      Kk = Ck(21),
      Qk = Ck(1369),
      Jk = Ck(1386),
      Pk = Ck(1994),
      xk = Ck(447),
      ck = Ck(435),
      Ak = Ck(814),
      yk = Ck(39878),
      Uk = Ck(2713),
      Rk = Ck(5765),
      lk = Ck(1935),
      pk = Ck(34),
      nk = Ck(7497);
    const fk = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function Zk(kk) {
      return fk.has(kk) ? Yk.gameBridge.lookup("hU", null) : null
    }

    function ak(kk) {
      if (!(0, ck.L)(Kk.b.get("clientEscMenuOptions")[kk])) return Kk.b.get("clientEscMenuOptions")[kk];
      const ek = Zk(kk);
      return null !== ek ? ek[fk.get(kk)] : pk.f.getItem(kk)
    }

    function qk(kk, ek, Ck) {
      return null !== Ck && kk >= ek && Ck > kk
    }

    function bk(kk) {
      let ek, Ck = null;
      const Xk = {
        own(Xk) {
          const Sk = function(kk, ek) {
            if ((0, ck.L)(pk.f.getItem(kk))) return null;
            const Ck = "vertical" === fk.get(kk) ? 1 : 0;
            return (0, Uk.b)((0, dk.f)()[Ck], ek[Ck], (0, yk.e)(ek)[Ck])
          }(kk, Xk);
          return void 0 !== ek && Sk === ek || (Ck = Sk), Ck
        },
        toSave(kk, Ck, Sk) {
          const Tk = Xk.own(Sk);
          return ek = qk(kk, Ck, Tk) ? Tk : kk, ek
        }
      };
      return Xk
    }

    function rk(kk, ek, Ck) {
      return Xk => {
        const Sk = ek.own(Ck);
        return qk(Xk, kk, Sk) ? `\u2066${`${Sk}\xa0\u2192\xa0${Xk}`}\u2069` : String(Xk)
      }
    }

    function Mk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek;
      if ("useTouchControls" === kk) return void(0, nk.e)(ek);
      kk in Kk.b.get("clientEscMenuOptions") && Kk.b.setClientEscMenuOptions({
        [kk]: ek
      });
      const Xk = Zk(kk);
      null !== Xk && Yk.gameBridge.send("setChunkAddDistance", {
        ...Xk,
        [fk.get(kk)]: ek
      }), pk.f.setItem(kk, Ck)
    }
    var jk = Ck(891),
      Lk = Ck(2043);
    const zk = /party\s*voice/i;
    let hk = !1;

    function Dk(kk) {
      return Object.keys(kk).some((kk => kk.startsWith("__reactFiber$")))
    }
    const Ek = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function sk(kk) {
      var ek;
      return (null !== (ek = kk.textContent) && void 0 !== ek ? ek : "").replace(/\s+/g, " ").trim()
    }

    function Ik(kk) {
      for (const ek of function(kk) {
          const ek = new Set;
          for (const Ck of kk.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) ek.add(Ck);
          for (const Ck of [kk, ...kk.querySelectorAll(Ek)])
            for (const kk of Ck.children) ek.add(kk);
          return [...ek]
        }(kk))
        if (!Dk(ek) || !ek.matches(Ek) && zk.test(sk(ek))) return ek;
      return null
    }

    function tk(kk) {
      return kk.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Wk = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Hk(kk) {
      const ek = document.createTreeWalker(kk, NodeFilter.SHOW_TEXT, {
        acceptNode: kk => {
          var ek, Ck;
          return Wk.has(null !== (ek = null === (Ck = kk.parentElement) || void 0 === Ck ? void 0 : Ck.tagName.toUpperCase()) && void 0 !== ek ? ek : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Tk = ek.nextNode(); null !== Tk; Tk = ek.nextNode()) {
        var Ck;
        const kk = (null !== (Ck = Tk.textContent) && void 0 !== Ck ? Ck : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== kk) {
          var Xk, Sk;
          return (null !== (Xk = null === (Sk = kk.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Sk ? void 0 : Sk[0]) && void 0 !== Xk ? Xk : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function vk(kk, ek) {
      const Ck = tk(ek).slice(0, 40) || "blank";
      return `${(tk(kk.toLowerCase())||"none").slice(0,Math.max(23,jk.zb-1-Ck.length))}:${Ck}`.slice(0, jk.zb)
    }
    var mk = Ck(7288),
      Ok = Ck(39881),
      gk = Ck(39883),
      Nk = Ck(2007),
      Bk = Ck(1917),
      Fk = Ck(7963),
      ke = Ck(2391),
      ee = Ck(2019),
      Ce = Ck(11241),
      Xe = Ck(39917),
      Se = Ck(5003),
      oe = Ck(1402);

    function Te(kk) {
      let {
        setApplySettingsCallback: ek
      } = kk;
      const {
        clientEscMenuOptions: Ck
      } = (0, Kk.r)(["clientEscMenuOptions"]), [Sk, Tk] = (0, Xk.useState)(!1), [wk, ik] = (0, Xk.useState)(!1), [Gk, Vk] = (0, Xk.useState)(6400), [Yk, dk] = (0, Xk.useState)(3600), [uk, Qk] = (0, Xk.useState)(!1), [Jk, Pk] = (0, Xk.useState)(!1);

      function xk(kk) {
        const ek = "screenshot" === kk ? ik : Tk;
        ek(!0);
        const Ck = uk ? "normals" : Jk ? "depth" : null;
        Xe.devTools.downloadScene(kk, {
          width: Gk,
          height: Yk,
          colouring: Ck
        }).catch((kk => {
          console.error("Couldn't download the scene", kk)
        })).finally((() => {
          ek(!1)
        }))
      }
      return (0, oe.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, oe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, oe.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, oe.jsx)(Nk.d, {
            onClick: Se.f,
            children: "Open Console"
          })]
        }), (0, oe.jsx)(Ce.d, {
          label: "Disable Ambient Occlusion",
          checked: Ck.disableAmbientOcclusion,
          onClick: kk => {
            Kk.b.setClientEscMenuOptions({
              disableAmbientOcclusion: kk
            }), ek(Ce.k)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Xe.devTools.supports("ambientLight") && (0, oe.jsx)(Ce.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Ck.ambientLightIntensity,
          onChange: kk => {
            Xe.devTools.setAmbientLightIntensity(kk).then((() => {
              Kk.b.setClientEscMenuOptions({
                ambientLightIntensity: kk
              })
            })).catch((kk => {
              console.error("Couldn't set the ambient light", kk)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Xe.devTools.supports("weaponRaycasts") && (0, oe.jsx)(Ce.d, {
          label: "Show Weapon Raycasts",
          checked: Ck.showWeaponRaycasts,
          onClick: kk => {
            Kk.b.setClientEscMenuOptions({
              showWeaponRaycasts: kk
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, oe.jsx)(Ce.d, {
          label: "Hide Nametags",
          checked: Ck.hideNametags,
          onClick: kk => {
            Kk.b.setClientEscMenuOptions({
              hideNametags: kk
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), Xe.devTools.supports("sceneDownload") && (0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, oe.jsx)(Ce.d, {
            label: "Apply normal-based coloring",
            checked: uk,
            onClick: kk => {
              Qk(kk), kk && Pk(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, oe.jsx)(Ce.d, {
            label: "Apply depth-based coloring",
            checked: Jk,
            onClick: kk => {
              Pk(kk), kk && Qk(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, oe.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, oe.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, oe.jsx)(ke.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (kk, ek) => {
                const Ck = parseInt(kk) || 6400;
                Vk(Ck)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: Gk.toString()
            }), (0, oe.jsx)("span", {
              children: "X"
            }), (0, oe.jsx)(ke.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (kk, ek) => {
                const Ck = parseInt(kk) || 3600;
                dk(Ck)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: Yk.toString()
            }), (0, oe.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, oe.jsxs)(Nk.d, {
                onClick: () => {
                  xk("screenshot")
                },
                disabled: wk,
                children: [wk && (0, oe.jsx)(ee.b, {}), "Download Screenshot"]
              }), (0, oe.jsxs)(Nk.d, {
                onClick: () => {
                  xk("glb")
                },
                disabled: Sk,
                children: [Sk && (0, oe.jsx)(ee.b, {}), "Download GLB"]
              })]
            })]
          }), (0, oe.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var we = Ck(4181),
      ie = Ck(6373),
      Ge = Ck(1420),
      Ve = Ck(39819),
      Ye = Ck(5501),
      de = Ck(5522),
      ue = Ck(1573),
      Ke = Ck(753),
      Qe = Ck(2079),
      Je = Ck(5067);

    function Pe() {
      const {
        t: kk
      } = (0, Vk.D)(), {
        userContext: ek
      } = (0, Tk.b)(), Ck = (0, Qe.useNavigatePreserveSearch)();
      return (0, oe.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, oe.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, ue.e)(ek.getPlayerName(), !Gk.featureFlags.canSeeRealPlayerNames)
        }), (0, oe.jsxs)(Nk._, {
          className: "AccountSettingsEditName",
          title: kk("playerProfile:changeName"),
          onClick: () => {
            (0, Je.g)(), Ck((0, Ke.h)({
              name: ek.getPlayerName()
            }), {
              state: Je.c
            })
          },
          children: [(0, oe.jsx)(Bk.c, {
            name: "pen"
          }), " ", kk("general:edit")]
        })]
      })
    }
    var xe = Ck(5011),
      ce = Ck(2984),
      Ae = Ck(3111),
      ye = Ck(39797),
      Ue = Ck(2058),
      Re = Ck(156),
      le = Ck(396),
      pe = Ck(4630),
      ne = Ck(2899),
      fe = Ck(7463),
      Ze = Ck(1546),
      ae = Ck(417),
      qe = Ck(5313),
      be = Ck(1874),
      re = Ck(5246),
      Me = Ck(5846),
      je = Ck(5758);

    function Le(kk) {
      let {
        preview: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), Xk = (0, Me.e)().retiredRankRefundTextKey, Sk = (0, je.i)(ek, Xk), Tk = ek.premiumCurrency.toLocaleString();
      return (0, oe.jsx)(oe.Fragment, {
        children: Ck(Xk, {
          time: Sk,
          amount: Tk,
          superFriendLimit: (0, Ze.e)([le.v.rank]),
          friendLimit: (0, Ze.e)([])
        })
      })
    }

    function ze(kk, ek) {
      be.NotificationProvider.showAlertPopup({
        title: kk,
        textOpts: ek,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function he(kk, ek, Ck) {
      const Xk = ek instanceof ae.b ? ek.errorMessageForUser : null;
      null === Xk && console.error(`Retired rank refund: ${kk} failed:`, ek), ze(null !== Xk && void 0 !== Xk ? Xk : Ck)
    }

    function De(kk) {
      let {
        className: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), [Sk, Tk] = (0, Xk.useState)(!1);
      return (0, oe.jsx)(Nk.g, {
        className: ek,
        loading: Sk,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Tk(!0), async function() {
            let kk;
            try {
              kk = await (0, qe.f)()
            } catch (ek) {
              return void he("loading the preview", ek, "store:rankCheckFailed")
            }
            if (!0 === await be.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, oe.jsx)(Le, {
                  preview: kk
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const kk = await (0, qe.j)();
              (await Ge.userContextManager.getCurrentUserContext()).setRanks(kk.ranks), re.premiumCurrencyWalletStore.refresh(), ze("store:retiredRankRefunded", {
                title: {
                  amount: kk.premiumCurrency.toLocaleString()
                }
              })
            } catch (ek) {
              he("refunding", ek, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Tk(!1)
          }))
        },
        children: Ck("store:retiredRankRefund")
      })
    }
    var Ee = Ck(1788),
      se = Ck(5330),
      Ie = Ck(7452),
      te = Ck(7457);
    var We = Ck(7305),
      He = Ck(5508),
      ve = Ck(5403),
      me = Ck(2886),
      Oe = Ck(10826);
    var ge = Ck(5741);

    function Ne(kk) {
      var ek;
      let {
        className: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), Sk = function() {
        const {
          userContext: kk
        } = (0, Tk.b)(), {
          superRankInfo: ek
        } = kk, Ck = (0, Re.nc)(ek) ? ek.tier : null, Xk = null === Ck ? null : (0, le.m)(Ck), Sk = null === Xk ? null : {
          entitlementId: Xk,
          placementId: (0, pe.j)(le.f.id).placementId,
          renewalPlacementIdOf: kk => (0, ve.c)({
            productId: kk
          }) ? me.v : null
        }, wk = (0, Oe.f)(Sk, null !== Ck || kk.ranksMayChange);
        return {
          ...wk,
          tierId: null === wk.subscription ? null : Ck
        }
      }(), wk = null === Sk.tierId ? "" : Xk((0, pe.j)(Sk.tierId).nameKey), ik = null === (ek = Sk.subscription) || void 0 === ek ? void 0 : ek.info, Gk = void 0 !== ik && (0, ve.c)({
        productId: (0, Oe.b)(ik)
      });
      return (0, oe.jsx)(ge.h, {
        management: Sk,
        name: wk,
        weeklyName: Gk ? Xk("store:weeklyPlan", {
          rank: wk
        }) : null,
        className: Ck
      })
    }
    var Be = Ck(5724),
      Fe = Ck(3398),
      kC = Ck(5287),
      eC = Ck(2856),
      CC = Ck(5369),
      XC = Ck(5248),
      SC = Ck(2261),
      oC = Ck(5419),
      TC = Ck(5727),
      wC = Ck(5716);

    function iC(kk) {
      const {
        t: ek,
        selectedLanguage: Ck
      } = (0, Vk.D)(), {
        userContext: Sk
      } = (0, Tk.b)(), {
        superRankInfo: wk
      } = Sk, ik = (0, eC.usePurchasesAllowed)(), Gk = kk && ((0, Re.nc)(wk) || Sk.ranksMayChange) && ik, {
        accountId: Yk,
        data: dk
      } = (0, XC.j)(oC.c, Gk);
      if ((0, Xk.useEffect)((() => {
          if (Gk) return oC.c.watchAccount(), oC.c.refreshOnPush(SC.e, "billing")
        }), [Gk]), !Gk || !(0, Re.nc)(wk) || null === dk || Yk !== Sk.whamm) return null;
      const uk = (0, le.m)(wk.tier),
        Kk = null === uk ? null : (0, wC.b)(dk, uk, Date.now());
      if (null === Kk) return null;
      const Qk = Kk.renews ? "store:renewsOn" : "store:endsOn",
        Jk = (0, Vk.g)(Ck.code, Qk, Kk.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Pk = (0, eC.getBillingStore)(),
        xk = null !== Pk && (0, CC.l)(Pk) ? (0, TC.r)(dk, Pk) : null;
      return {
        text: ek(Qk, {
          date: Jk
        }),
        manageUrl: xk
      }
    }
    var GC = Ck(5832),
      VC = Ck(5945),
      YC = Ck(1363),
      dC = Ck.n(YC);

    function uC(kk) {
      let {
        subscribable: ek,
        days: Ck,
        price: Sk,
        buying: Tk,
        onBuyDays: wk
      } = kk;
      const {
        t: ik
      } = (0, Vk.D)(), [Gk, Yk] = (0, Xk.useState)(eC.subscriptionsSold), dk = (0, GC.f)(ek && Gk), uk = ek && Gk && !dk;
      return (0, oe.jsxs)(oe.Fragment, {
        children: [ek && (0, oe.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, oe.jsx)(VC.b, {
            onOfferedChange: Yk,
            source: "accountSettings"
          })
        }), uk && (0, oe.jsx)(GC.b, {
          days: Ck,
          price: Sk,
          disabled: Tk,
          onClick: wk
        }), !uk && (0, oe.jsxs)(Nk.i, {
          className: dC()("AccountSettingsHyperRankProlong", {
            GemSalientB: dk
          }),
          loading: Tk,
          onClick: wk,
          children: [(0, oe.jsx)(pe.d, {}), ik("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Ck,
            price: Sk
          })]
        })]
      })
    }
    var KC = Ck(1579),
      QC = Ck(39826),
      JC = Ck(6296),
      PC = Ck(4695);

    function xC() {
      const {
        t: kk
      } = (0, Vk.D)(), {
        data: ek,
        failed: Ck
      } = (0, XC.j)(JC.i, !0);
      return 0 === (null === ek || void 0 === ek ? void 0 : ek.length) || null === ek && !Ck ? null : (0, oe.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, oe.jsx)("div", {
          className: "AccountSettingsLabel",
          children: kk("paymentHistory:title")
        }), null === ek && Ck && (0, oe.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: kk("paymentHistory:loadFailed")
        }), null !== ek && (0, oe.jsx)("ul", {
          className: "PaymentHistoryList",
          children: ek.map((ek => (0, oe.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, oe.jsx)(PC.e, {
              entry: ek
            }), (0, oe.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, oe.jsx)("div", {
                children: (0, PC.j)(kk, ek)
              }), (0, oe.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ek.at).toLocaleDateString(), "number" === typeof ek.orderId && ` \xb7 ${kk("paymentHistory:order",{orderId:ek.orderId})}`]
              })]
            })]
          }, (0, JC.e)(ek))))
        })]
      })
    }
    var cC = Ck(2882),
      AC = Ck(5707),
      yC = Ck(10804),
      UC = Ck(10813),
      RC = Ck(10820),
      lC = Ck(10852),
      pC = Ck(3352),
      nC = Ck(10832),
      fC = Ck(4702),
      ZC = Ck(10847);

    function aC() {
      return cC.j ? (0, oe.jsx)(qC, {}) : null
    }

    function qC() {
      var kk, ek;
      const {
        t: Ck
      } = (0, Vk.D)(), {
        data: Xk,
        failed: Sk
      } = (0, yC.g)(), Tk = (0, Oe.f)(UC.m, !0), wk = null !== (kk = null === Xk || void 0 === Xk ? void 0 : Xk.active) && void 0 !== kk ? kk : [], ik = (0, RC.e)(Tk), Gk = (0, UC.l)(Tk.subscription, null !== (ek = null === ik || void 0 === ik ? void 0 : ik.movingTo) && void 0 !== ek ? ek : null, wk), Yk = null !== Xk && (Xk.ownedCores > 0 || wk.length > 0) || null !== Tk.subscription && (null !== Xk || Sk), dk = null !== Xk && Tk.loaded && !Yk, uk = (0, ZC.i)(dk);
      return Yk || null !== uk ? (0, oe.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, oe.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, oe.jsx)(fC.d, {}), Ck("memberCores:planName"), null !== Xk && Xk.ownedCores > 0 && (0, oe.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", Ck("memberCores:freeCount", {
              free: String(Xk.freeCores),
              owned: String(Xk.ownedCores)
            }), ")"]
          })]
        }), null !== uk && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)("div", {
            className: "SettingNote",
            children: Ck("memberCores:getNote")
          }), (0, oe.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, oe.jsxs)(Nk.i, {
              className: "AccountSettingsMemberCoresAction",
              to: pC.g,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: Qk.c,
              children: [(0, oe.jsx)(fC.d, {}), Ck("memberCores:fromPrice", {
                price: (0, AC.f)(Ck, uk.smallestPlan, "long")
              })]
            })
          })]
        }), Yk && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(nC.d, {
            management: Tk,
            backsMemberships: null === Xk || wk.length > 0
          }), null === Xk && (0, oe.jsx)("div", {
            className: "SettingNote",
            children: Ck("memberCores:loadFailed")
          }), wk.length > 0 && (0, oe.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, yC.f)(Xk, Tk) && (0, oe.jsx)("div", {
              className: "SettingNote",
              children: Ck("memberCores:coresEnded")
            }), wk.map((kk => {
              var ek;
              return (0, oe.jsx)(lC.c, {
                delegation: kk,
                endsAt: null !== (ek = Gk.get(kk.delegationId)) && void 0 !== ek ? ek : null,
                compact: !0
              }, kk.delegationId)
            }))]
          }), (0, oe.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, oe.jsx)(Nk.g, {
              className: "AccountSettingsMemberCoresAction",
              to: pC.g,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: Qk.c,
              children: Ck("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var bC = Ck(3129),
      rC = Ck(39927),
      MC = Ck(39935);

    function jC() {
      be.NotificationProvider.showCustomPopup({
        body: kk => (0, oe.jsx)(MC.b, {
          initialCode: null,
          onSpend: () => {
            kk(), (0, Fe.t)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }

    function LC() {
      const {
        t: kk
      } = (0, Vk.D)();
      return (0, rC.g)() ? (0, oe.jsxs)("div", {
        className: "SettingBox",
        children: [(0, oe.jsx)("div", {
          className: "AccountSettingsLabel",
          children: kk("giftCardRedeem:settingsLabel")
        }), (0, oe.jsx)(bC.d, {
          onClick: jC,
          children: kk("giftCardRedeem:link")
        })]
      }) : null
    }
    var zC = Ck(5959),
      hC = Ck(1552),
      DC = Ck(7918),
      EC = Ck(1152),
      sC = Ck(1522),
      IC = Ck(1797),
      tC = Ck(3168),
      WC = Ck(4942);
    const HC = {
      appStore: {
        name: TC.y.appStore,
        ...xk.yc.appStore
      },
      googlePlay: {
        name: TC.y.googlePlay,
        ...xk.yc.googlePlay
      },
      discord: {
        name: TC.y.discord,
        ...xk.yc.discord
      }
    };

    function vC(kk) {
      let {
        warnings: ek,
        subscriptions: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return (0, oe.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [ek.map((kk => (0, oe.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: Xk(kk)
        }, kk))), null === Ck && (0, oe.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Xk("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Ck && Ck.length > 0 && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Xk("auth:deleteAccountStoreSubscriptions")
          }), (0, oe.jsx)(WC.d, {
            className: "DeleteAccountSubtitleLinks",
            links: Ck.map((kk => {
              let {
                store: ek,
                managementUrl: Ck
              } = kk;
              return {
                ...HC[ek],
                url: Ck
              }
            }))
          })]
        })]
      })
    }

    function mC(kk) {
      let {
        deletion: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Xk
      } = (0, Vk.D)(), Sk = kk => null === kk ? "" : (0, Vk.g)(Xk.code, ek.message, kk, {
        dateStyle: "medium"
      });
      return (0, oe.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Ck(ek.message, {
          date: Sk(ek.erasesAt),
          until: Sk(ek.keptUntil),
          reviewDate: Sk(ek.reviewAt)
        }), (0, oe.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Ck("auth:accountDeletionFooter")
        })]
      })
    }
    var OC = Ck(7977);

    function gC() {
      const {
        userContext: kk,
        isUserContextUpdating: ek
      } = (0, Tk.b)(), {
        t: Ck
      } = (0, Vk.D)(), [Sk, wk] = (0, Xk.useState)(!1), [ik, Yk] = (0, Xk.useState)(null), [dk, uk] = (0, Xk.useState)(null), Qk = (0, tC.b)(), Jk = ek || Sk, Pk = Sk || ek && (null === dk || void 0 === dk ? void 0 : dk.account) === kk.whamm;
      return (0, oe.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, oe.jsxs)(bC.d, {
          onClick: async function() {
            if (!Sk) {
              wk(!0);
              try {
                const ek = await async function() {
                  const [ek, Xk] = await Promise.all([(0, TC.e)(), BC(kk)]);
                  if (!Qk.current) return hC.d.ok();
                  const Sk = (0, ue.e)(kk.getPlayerName(), !Gk.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await be.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Sk
                        }
                      },
                      subtitle: (0, oe.jsx)(vC, {
                        warnings: NC(kk.hasLogin(), Xk),
                        subscriptions: ek
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: Xk ? Ck("auth:deleteAccountTypedConfirm", {
                        playerName: Sk
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return hC.d.ok();
                  const Tk = await (0, Ge.postJsonWithMetricsCookiesAndJsonResponse)(`${sC.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Kk.b.get("gameState")
                  }, {
                    retries: 3
                  }, kk.getMetricsCookies());
                  if (Tk.error) return hC.d.error(Tk.error);
                  const {
                    deletion: wk
                  } = Tk;
                  return await be.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, oe.jsx)(mC, {
                      deletion: wk
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, Ak.isDiscordClient)() && (0, IC.q)("User deleted their account"), OC.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), uk({
                    account: kk.whamm
                  }), (0, DC.c)(kk.whamm, {
                    keepStoredGuest: !0
                  }), hC.d.ok()
                }(), Xk = ek.isError() ? ek.asError().message : null;
                Yk(Xk)
              } catch (ek) {
                console.error("Failed to delete account:", ek), Yk(Ck("auth:genericDeleteAccountError"))
              }
              wk(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: Jk,
          children: [Ck("auth:deleteAccount"), Pk ? (0, oe.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, oe.jsx)(ee.b, {})
          }) : (0, oe.jsx)(Bk.c, {
            name: "arrow-up-right-from-square"
          })]
        }), ik && (0, oe.jsx)("div", {
          className: "DeleteAccountError",
          children: ik
        })]
      })
    }

    function NC(kk, ek) {
      const Ck = kk ? ["auth:deleteAccountPromptWarning"] : [ek ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, Ak.isDiscordClient)() ? [...Ck, "auth:discordActivityKickWarning"] : Ck
    }
    async function BC(kk) {
      try {
        const {
          accountCreatedAt: ek
        } = await (0, EC.g)(Ue.c.getPlayerProfile(kk, {
          lowerCaseName: kk.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== ek && Date.now() - ek >= 7 * Re.f
      } catch (ek) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", ek), !0
      }
    }
    var FC = Ck(6043),
      kX = Ck(7217),
      eX = Ck(7214);

    function CX() {
      const {
        t: kk
      } = (0, Vk.D)(), {
        blockNonFriends: ek
      } = (0, Kk.r)(["blockNonFriends"]), {
        userContext: Ck
      } = (0, Tk.b)(), [Sk, wk] = (0, Xk.useState)(!1), [ik, Gk] = (0, Xk.useState)(!1);
      return (0, oe.jsx)(Ce.d, {
        label: kk("settingsMenu:blockNonFriends"),
        circleInfoText: kk("settingsMenu:blockNonFriendsInfo"),
        note: ik ? kk("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: ek,
        disabled: Sk,
        onClick: kk => {
          (0, Lk.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: kk ? "on" : "off"
          }), wk(!0), Gk(!1), Ue.c.setBlockNonFriends(Ck, kk).then((() => {
            Kk.b.set({
              blockNonFriends: kk
            })
          })).catch((kk => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", kk), Gk(!0)
          })).finally((() => {
            wk(!1)
          }))
        }
      })
    }

    function XX() {
      const {
        t: kk
      } = (0, Vk.D)(), {
        data: ek,
        failed: Ck
      } = (0, XC.j)(FC.c, !0), Xk = null === ek ? null : (0, FC.d)(ek);
      return (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsx)(CX, {}), (0, oe.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, oe.jsx)("div", {
            className: "AccountSettingsLabel",
            children: kk("settingsMenu:blockedAndIgnoredPlayers")
          }), null === Xk && !Ck && (0, oe.jsx)(ee.b, {}), null === Xk && Ck && (0, oe.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [kk("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, oe.jsx)(Nk.d, {
              className: "SmallTextLight",
              onClick: () => {
                FC.c.refresh()
              },
              children: kk("general:tryAgain")
            })]
          }), 0 === (null === Xk || void 0 === Xk ? void 0 : Xk.length) && (0, oe.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: kk("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== Xk && Xk.length > 0 && (0, oe.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: Xk.map((ek => {
              let {
                name: Ck,
                exclusion: Xk
              } = ek;
              const Sk = eX.g[Xk];
              return (0, oe.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, oe.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: Ck
                }), (0, oe.jsx)(Nk.g, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, kX.d)(Sk, Ck, {
                      chatMessage: null
                    })
                  },
                  children: kk(eX.k[Sk].text)
                })]
              }, Ck)
            }))
          })]
        })]
      })
    }
    const SX = (0, Xk.memo)((function(kk) {
      var ek;
      let {
        inGame: Ck
      } = kk;
      const {
        t: Sk,
        selectedLanguage: wk
      } = (0, Vk.D)(), {
        hideSocialLocationFrom: ik
      } = (0, Kk.r)(["hideSocialLocationFrom"]), Yk = (0, eC.usePurchasesAllowed)(), dk = (0, zC.k)();
      (0, He.g)();
      const uk = (0, we.e)(),
        {
          userContext: Qk,
          isUserContextUpdating: Jk
        } = (0, Tk.b)();
      (0, xe.k)();
      const Pk = (0, Re.ac)((0, Vk.r)(wk.code, "general:timeLeft"), Qk.superRankInfo),
        xk = null === (ek = iC(!0)) || void 0 === ek ? void 0 : ek.text,
        ck = Date.now(),
        Ak = (0, ne.i)(ck),
        yk = (0, pe.t)(ck),
        Uk = (0, ne.e)(ck),
        Rk = (0, pe.j)(Ak.id),
        {
          purchasing: lk,
          error: pk,
          purchase: nk
        } = (0, Ye.e)(de.d),
        fk = Uk && (0, oe.jsxs)(Nk.i, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, kC.b)({
              productId: yk.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, oe.jsx)(pe.d, {}), Sk(Rk.giftKey)]
        }),
        Zk = (0, pe.f)(Qk.getPlayerRanks(), ck),
        ak = (0, pe.n)(Qk.superRankInfo, ck),
        qk = function() {
          var kk;
          return (0, se.b)(Ee.Kb, (null !== (kk = (0, te.f)()) && void 0 !== kk ? kk : Ie.j).settingsLine)
        }(),
        bk = (0, We.b)(null !== ak && void 0 !== ak ? ak : ck, "superRankEnds:settingsLine"),
        rk = Ak.id !== le.v.id || (0, Re.nc)(Qk.superRankInfo),
        Mk = rk && !Zk && (0, Re.nc)(Qk.superRankInfo) ? Qk.superRankInfo : null,
        jk = Pk ? Sk("general:timeLeft", {
          time: Pk
        }) : !(rk && Yk) && xk,
        [zk, hk] = (0, Xk.useState)(!1),
        Dk = (0, Xk.useRef)(null);
      (0, ie.d)(Dk, Ck);
      const Ek = (0, ce.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        sk = Qk !== Ge.NULL_USER_CONTEXT && !Qk.isLoggedIn() && 0 !== (null === Ek || void 0 === Ek ? void 0 : Ek.length),
        [Ik, tk] = (0, Xk.useState)([]),
        [Wk, Hk] = (0, Xk.useState)(!1),
        vk = Qk.playerHasRank("youtuber"),
        mk = (0, Xk.useCallback)((() => Ue.c.getPlayerProfile(Qk, {
          lowerCaseName: Qk.getPlayerName().toLowerCase()
        }).then((kk => {
          tk(kk.socialLinks)
        })).catch((kk => {
          console.error("Failed to refresh social links", kk)
        }))), [Qk]);
      (0, Xk.useEffect)((() => {
        const kk = setInterval(uk, 1e3);
        return () => {
          clearInterval(kk)
        }
      }), [uk]), (0, Xk.useEffect)((() => {
        if (!vk || Jk) return;
        let kk = !1;
        return Hk(!0), tk([]), Ue.c.getPlayerProfile(Qk, {
          lowerCaseName: Qk.getPlayerName().toLowerCase()
        }).then((ek => {
          kk || tk(ek.socialLinks)
        })).catch((kk => {
          console.error("Failed to load social links", kk)
        })).finally((() => {
          kk || Hk(!1)
        })), () => {
          kk = !0
        }
      }), [vk, Jk, Qk]);
      const Ok = (0, oe.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [Sk("homePage:discordNamePopupTitle"), (0, oe.jsxs)(Qe.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, Ke.h)({
            name: Qk.getPlayerName()
          }),
          showPress: !0,
          ...(0, xe.h)(Qk, {
            closeMenus: !Ck,
            plainClicksOnly: !0
          }),
          children: [(0, oe.jsx)(Bk.c, {
            name: "arrow-up-right-from-square"
          }), " ", Sk(Ck ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, oe.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Ck && (0, oe.jsx)(KC.e, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: Sk("settingsMenu:accountSettingsInGameWarning")
        }), Ck && (0, oe.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [Ok, (0, oe.jsx)(Pe, {})]
        }), (0, oe.jsxs)("div", {
          ref: Dk,
          className: dC()("AccountSettingsLockable", {
            AccountSettingsLocked: Ck
          }),
          "data-pad-ignore": Ck || void 0,
          children: [!Ck && (0, oe.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [Ok, (0, oe.jsx)(ye.d, {})]
          }), (0, oe.jsx)(Ce.d, {
            label: (() => {
              if ((0, Ze.m)(ik)) {
                const kk = (0, Vk.r)(wk.code, "general:timeLeft"),
                  ek = (0, Re.X)(kk, Date.now(), ik + Ze.l);
                return `${Sk("settingsMenu:hideSocialLocation")} (${Sk("general:timeLeft",{time:ek})})`
              }
              return Sk("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const kk = !(0, Ze.m)(ik);
              (0, Lk.reportAnalyticsClick)({
                id: "social.hide_location",
                value: kk ? "on" : "off"
              }), hk(!0), Ue.c.setHideSocialLocation(Qk, kk).then((() => {
                Kk.b.set({
                  hideSocialLocationFrom: kk ? Date.now() : null
                })
              })).finally((() => {
                hk(!1)
              }))
            },
            checked: (0, Ze.m)(ik),
            disabled: zk
          }), vk && (0, oe.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, oe.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Sk("settingsMenu:socialLinks")
            }), Wk && (0, oe.jsx)(ee.b, {}), !Wk && (0, oe.jsx)(QC.b, {
              socialLinks: Ik,
              editable: !0,
              userContext: Qk,
              onLinksUpdated: mk
            })]
          }), !Ck && (0, oe.jsxs)("div", {
            className: "SettingBox",
            children: [(0, oe.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Sk(sk ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, oe.jsx)(Ae.e, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, Ve.h)(Qk) && (0, oe.jsxs)(oe.Fragment, {
              children: [(0, oe.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, oe.jsx)(Ve.e, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, oe.jsx)(gC, {})]
          }), Ck && (0, oe.jsx)(gC, {}), null !== Mk && (0, oe.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, oe.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, oe.jsx)(pe.c, {
                tierId: Mk.tier
              })
            }), (0, oe.jsx)(Ne, {})]
          }), !Zk && Yk && (0, oe.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, oe.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, oe.jsx)(pe.c, {
                tierId: Ak.id
              })
            }), null !== ak && (0, oe.jsx)(fe.b, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: ak,
              timeLeft: qk ? bk : void 0
            }), (0, oe.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, oe.jsxs)(Nk.i, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, Fe.t)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, oe.jsx)(pe.d, {}), Sk(null !== ak ? "store:upgradeToHyperRank" : Rk.getKey)]
              }), null !== ak && (0, oe.jsx)(De, {
                className: "AccountSettingsHyperRankProlong"
              }), fk]
            }), (0, oe.jsx)(zC.e, {
              ...dk
            })]
          }), Zk && (0, oe.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, oe.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, oe.jsx)(pe.c, {
                tierId: Ak.id
              }), jk && (0, oe.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", jk, ")"]
              })]
            }), rk && (0, oe.jsx)(Ne, {}), Yk && Uk && (0, oe.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, Re.nc)(Qk.superRankInfo) && (0, oe.jsx)(uC, {
                subscribable: Ak.id === le.f.id,
                days: yk.product.days,
                price: yk.price,
                buying: lk,
                onBuyDays: () => {
                  nk(yk.id, "accountSettings")
                }
              }), fk]
            }), pk && (0, oe.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: Sk(pk)
            }), (0, oe.jsx)(zC.e, {
              ...dk
            })]
          }), (0, oe.jsx)(Be.d, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, oe.jsx)(aC, {}), (0, oe.jsx)(LC, {}), (0, oe.jsx)(xC, {}), Gk.featureFlags.useSocialFeatures && (0, oe.jsx)(XX, {})]
        })]
      })
    }));
    var oX = Ck(39969),
      TX = Ck(5887),
      wX = Ck(1554),
      iX = Ck(1988),
      GX = Ck(39980),
      VX = Ck(2816),
      YX = Ck(13854),
      dX = Ck(39985);

    function uX() {
      const {
        t: kk
      } = (0, Vk.D)();
      return (0, VX.i)("localPlayerAlive") ? (0, oe.jsx)(YX.d, {
        icon: "camera-alt",
        title: kk("screenshotMode:title"),
        sub: kk("screenshotMode:entrySub"),
        onClick: dX.i
      }) : null
    }
    var KX = Ck(4e4),
      QX = Ck(40006);
    const JX = [.8, .9, 1, 1.1, 1.25];

    function PX(kk, ek) {
      if (null !== kk && "site" !== kk) return ek("disableChat" === kk ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const xX = (0, Xk.memo)((function(kk) {
      let {
        inGame: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Xk
      } = (0, Vk.D)(), {
        clientEscMenuOptions: Sk,
        showDebugOverlay: Tk,
        isTouchScreen: wk
      } = (0, Kk.r)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Yk = (0, ik.i)("hideCoordinates"), dk = (0, GX.j)(), uk = (0, QX.f)(Sk, wk);
      let Qk = "settingsMenu:showCoordinates",
        Jk = "settingsMenu:showChunkCoordinates";

      function Pk(kk) {
        const ek = new Intl.DisplayNames([kk], {
          type: "language"
        }).of(kk);
        return ek.charAt(0).toUpperCase() + ek.slice(1)
      }
      return Yk && (Qk = "settingsMenu:showCoordinatesHidden", Jk = "settingsMenu:showChunkCoordinatesHidden"), (0, oe.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [ek && Gk.featureFlags.canUseInviteLinks && (0, oe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, oe.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: Ck("settingsMenu:inviteLink")
          }), (0, oe.jsx)(oX.g, {})]
        }), (0, oe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, oe.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: Ck("settingsMenu:language")
          }), (0, oe.jsx)(TX.c, {
            options: Object.entries(Vk.m).map((kk => {
              let [ek, Ck] = kk;
              return {
                label: (0, oe.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, oe.jsx)("img", {
                    src: Ck.flagImg,
                    alt: "flag"
                  }), (0, oe.jsxs)("span", {
                    children: [Pk(ek), " ", (0, oe.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", ek, ")"]
                    })]
                  })]
                }),
                value: ek
              }
            })),
            value: Xk.code,
            onChange: kk => {
              wX.e.get().setCurrentLanguage(kk.value)
            }
          })]
        }), (0, oe.jsx)(Ce.g, {
          label: Ck("settingsMenu:uiSize"),
          options: JX.map((kk => ({
            value: String(kk),
            label: `${Math.round(100*kk)}%`
          }))),
          value: String(Sk.uiSize),
          onChange: kk => {
            Kk.b.setClientEscMenuOptions({
              uiSize: Number(kk)
            })
          },
          circleInfoText: Ck("settingsMenu:uiSizeInfo")
        }), ek && wk && (0, KX.d)() && (0, oe.jsx)(uX, {}), !(0, Gk.isMobileApp)() && (0, iX.j)() && Gk.featureFlags.useForceRotateForceFullscreenOverlay && (0, oe.jsx)(Ce.d, {
          label: Ck("settingsMenu:disableFullscreenMode"),
          checked: Sk.disableFullscreen,
          onClick: kk => {
            Kk.b.setClientEscMenuOptions({
              disableFullscreen: kk
            })
          }
        }), (0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, oe.jsx)(Ce.d, {
            label: Ck(Qk),
            checked: Sk.showCoordinates,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                showCoordinates: kk
              })
            },
            disabled: Yk
          }), (0, oe.jsx)(Ce.d, {
            label: Ck(Jk),
            checked: Sk.showChunkCoordinates,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                showChunkCoordinates: kk
              })
            },
            disabled: Yk
          }), (0, oe.jsx)(Ce.d, {
            label: Ck("settingsMenu:showFps"),
            checked: Sk.showFPS,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                showFPS: kk
              })
            }
          }), Sk.experimentalNewHud && (0, oe.jsx)(Ce.g, {
            label: Ck("hudInfo:position"),
            options: xk.Lb.filter((kk => (0, QX.b)(kk, wk))).map((kk => ({
              value: kk,
              label: Ck(`hudInfo:${kk}`)
            }))),
            value: uk,
            onChange: kk => {
              !async function(kk) {
                if ("topRight" === kk) {
                  const kk = be.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await kk.getResult()) return
                }
                Kk.b.setClientEscMenuOptions({
                  hudInfoPosition: kk
                })
              }(kk)
            },
            circleInfoText: Ck("hudInfo:positionInfo"),
            note: "topRight" === uk ? Ck("hudInfo:topRightNote") : void 0
          }), "site" !== dk && (0, oe.jsx)(Ce.d, {
            label: Ck("settingsMenu:showChat"),
            checked: null === dk && Sk.showChat,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                showChat: kk
              })
            },
            disabled: null !== dk,
            note: PX(dk, Ck)
          }), (0, oe.jsx)(Ce.d, {
            label: Ck("settingsMenu:showDebugOverlay"),
            checked: Tk,
            onClick: kk => {
              Kk.b.set({
                showDebugOverlay: kk
              })
            }
          }), (0, oe.jsx)(Ce.d, {
            label: Ck("settingsMenu:showNewItemIndicator"),
            checked: Sk.showNewItemIndicator,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                showNewItemIndicator: kk
              })
            }
          }), (0, oe.jsx)(Ce.d, {
            label: Ck("settingsMenu:showTeamSymbols"),
            checked: Sk.showTeamSymbols,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                showTeamSymbols: kk
              })
            },
            circleInfoText: Ck("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, oe.jsx)(Ce.d, {
          label: Ck("settingsMenu:legacyNavigationBar"),
          checked: Sk.legacyNavigationBar,
          onClick: kk => {
            Kk.b.setClientEscMenuOptions({
              legacyNavigationBar: kk
            })
          },
          circleInfoText: Ck("settingsMenu:legacyNavigationBarInfo")
        }), (0, oe.jsx)(Ce.d, {
          label: Ck("newHud:setting"),
          checked: Sk.experimentalNewHud,
          onClick: kk => {
            Kk.b.setClientEscMenuOptions({
              experimentalNewHud: kk
            }), (0, Lk.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: kk ? "on" : "off"
            })
          },
          circleInfoText: Ck("newHud:settingInfo")
        })]
      })
    }));

    function cX(kk) {
      return `${Math.round(100*kk)}%`
    }
    const AX = (0, Xk.memo)((function() {
      const {
        t: kk
      } = (0, Vk.D)(), {
        soundVolume: ek,
        musicVolume: Ck,
        clientEscMenuOptions: Xk
      } = (0, Kk.r)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, oe.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, oe.jsx)(Ce.j, {
            name: kk("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Ck,
            onChange: kk => {
              Kk.b.set({
                musicVolume: Math.round(100 * kk) / 100
              })
            },
            format: cX
          }), (0, oe.jsx)(Ce.j, {
            name: kk("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: ek,
            onChange: kk => {
              Kk.b.set({
                soundVolume: Math.round(100 * kk) / 100
              })
            },
            format: cX
          })]
        }), (0, oe.jsx)(Ce.d, {
          label: kk("settingsMenu:showSoundDirections"),
          checked: Xk.showSoundDirections,
          onClick: kk => {
            Kk.b.setClientEscMenuOptions({
              showSoundDirections: kk
            })
          },
          circleInfoText: kk("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var yX = Ck(1128),
      UX = Ck(3367),
      RX = Ck(3356);
    const lX = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function pX() {
      const {
        t: kk
      } = (0, Vk.D)(), ek = (0, tC.b)(), {
        mobilePushNotificationsCanAsk: Ck
      } = (0, Kk.r)(["mobilePushNotificationsCanAsk"]), [Sk, Tk] = (0, Xk.useState)(null), [wk, ik] = (0, Xk.useState)(!1), [Gk, Yk] = (0, Xk.useState)(null), [dk, uk] = (0, Xk.useState)(!1), Qk = (0, Xk.useCallback)((() => {
        (0, UX.d)().then((kk => {
          ek.current && (Tk(kk), ik(!1))
        })).catch((kk => {
          console.error("Failed to load push notification targets:", kk), ek.current && ik(!0)
        }))
      }), [ek]), Jk = (0, Xk.useCallback)((() => {
        (0, RX.c)().then((kk => {
          ek.current && Yk((() => kk))
        }))
      }), [ek]);
      (0, Xk.useEffect)((() => {
        Qk()
      }), [Qk]), (0, Xk.useEffect)((() => {
        Jk()
      }), [Jk, Ck]), (0, Pk.h)(UX.g, Qk);
      const xk = null === Sk ? [] : Object.keys(lX).filter((kk => Sk[kk] > 0));
      return (0, oe.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, oe.jsx)("div", {
          className: "SliderText",
          children: kk("notificationSettings:pushNotifications")
        }), null === Sk && wk && (0, oe.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: kk("notificationSettings:pushTargetsLoadFailed")
        }), null !== Sk && 0 === xk.length && (0, oe.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: kk("notificationSettings:pushTargetsNone")
        }), xk.length > 0 && (0, oe.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: xk.map((ek => {
            var Ck;
            return (0, oe.jsx)("li", {
              children: kk(lX[ek], {
                count: null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk[ek]) && void 0 !== Ck ? Ck : 0
              })
            }, ek)
          }))
        }), null !== Gk && (0, oe.jsx)(Nk.d, {
          className: "PushNotificationSettingsButton",
          loading: dk,
          onClick: () => {
            uk(!0), Gk().catch((kk => {
              console.error("Failed to turn on push notifications:", kk)
            })).finally((() => {
              ek.current && (uk(!1), Jk())
            }))
          },
          children: kk("notificationSettings:pushTurnOn")
        })]
      })
    }
    var nX = Ck(5086),
      fX = Ck(3337),
      ZX = Ck(2278);
    async function aX() {
      return "dailyDropReminderAsked_" + (await Ge.userContextManager.getCurrentUserContext()).whamm
    }

    function qX(kk) {
      return async function(kk) {
        if (kk.remindersOn || (0, Kk.f)(Kk.b.get("gameState"))) return null;
        const ek = await aX();
        if (null !== pk.f.getItem(ek)) return null;
        const [Ck, Xk] = await Promise.all([(0, RX.c)().catch((kk => (console.error("Couldn't tell whether this device can take push notifications:", kk), null))), bX()]);
        if (null === Ck && !Xk) return null;
        if (null !== Ck && ((0, fX.c)() || (0, RX.e)())) return null;
        return {
          askedKey: ek,
          requester: Ck
        }
      }(kk).catch((kk => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", kk), null)))
    }

    function bX() {
      return (0, UX.d)().then((kk => kk.app + kk.browser + kk.msnPlay > 0), (kk => (console.error("Couldn't tell where push notifications reach this account:", kk), !0)))
    }
    async function rX(kk) {
      const ek = (0, nX.v)({
          remindersOn: !0
        }),
        Ck = null === kk ? Promise.resolve() : kk(),
        [Xk, Sk] = await Promise.allSettled([ek, Ck]);
      "rejected" === Xk.status && console.error("Failed to turn on Lucky Skin Block reminders:", Xk.reason), "rejected" === Sk.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Sk.reason), "rejected" !== Xk.status && "rejected" !== Sk.status || ZX.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const MX = {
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
      jX = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function LX(kk) {
      let {
        setting: ek,
        value: Ck
      } = kk;
      const {
        t: Sk
      } = (0, Vk.D)(), Tk = (0, tC.b)(), [wk, ik] = (0, Xk.useState)(null), [Gk, Yk] = (0, Xk.useState)(!1), [dk, uk] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        "remindersOn" === ek && (0, RX.c)().then((kk => {
          Tk.current && uk((() => kk))
        }), (kk => {
          console.error("Couldn't tell whether this device can take push notifications:", kk)
        }))
      }), [ek, Tk]), (0, oe.jsx)(Ce.d, {
        className: dC()({
          DailyDropSettingFailed: Gk
        }),
        label: Sk(jX[ek].label),
        checked: null !== wk && void 0 !== wk ? wk : Ck,
        note: Gk ? Sk("dailyDrop:settingFailed") : void 0,
        onClick: kk => {
          null === wk && (ik(kk), Yk(!1), kk && null !== dk && dk().catch((kk => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", kk)
          })), (0, nX.u)("daily_drop.setting", `${jX[ek].reportAs}_${kk?"on":"off"}`), "remindersOn" === ek && aX().then((kk => {
            pk.f.setItem(kk, !0)
          }), (kk => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", kk)
          })), (0, nX.v)("hidden" === ek ? {
            hidden: kk
          } : {
            remindersOn: kk
          }).catch((kk => {
            console.error(`Failed to save the Lucky Skin Block's ${ek} setting:`, kk), Tk.current && Yk(!0)
          })).finally((() => {
            Tk.current && ik(null)
          })))
        }
      })
    }
    const zX = (0, Xk.memo)((function() {
      const {
        t: kk
      } = (0, Vk.D)(), {
        clientEscMenuOptions: ek
      } = (0, Kk.r)(["clientEscMenuOptions"]), {
        userContext: Ck
      } = (0, Tk.b)(), Xk = Ck.dailyDrop;
      return (0, oe.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Gk.featureFlags.useSocialFeatures && (0, oe.jsx)(Ce.g, {
          label: kk("notificationSettings:friendRequests"),
          options: yX.c.map((ek => ({
            value: ek,
            label: kk(MX[ek].label)
          }))),
          value: ek.friendRequestNotifications,
          onChange: kk => {
            Kk.b.setClientEscMenuOptions({
              friendRequestNotifications: kk
            })
          },
          circleInfoText: (0, oe.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: yX.c.map((ek => (0, oe.jsxs)("div", {
              children: [(0, oe.jsx)("b", {
                children: kk(MX[ek].label)
              }), ": ", kk(MX[ek].info)]
            }, ek)))
          })
        }), Gk.featureFlags.useSocialFeatures && (0, oe.jsx)(Ce.d, {
          label: kk("settingsMenu:showFriendOnlineToasts"),
          checked: ek.showFriendOnlineToasts,
          onClick: kk => {
            Kk.b.setClientEscMenuOptions({
              showFriendOnlineToasts: kk
            })
          }
        }), null !== Xk && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(LX, {
            setting: "remindersOn",
            value: Xk.remindersOn
          }), (0, oe.jsx)(LX, {
            setting: "hidden",
            value: Xk.hidden
          })]
        }), (0, oe.jsx)(pX, {})]
      })
    }));
    var hX = Ck(900),
      DX = Ck(1004),
      EX = Ck(1077),
      sX = Ck(11207),
      IX = Ck(6450),
      tX = Ck(26),
      WX = Ck(1165),
      HX = Ck(1187),
      vX = Ck(1168);

    function mX() {
      const {
        t: kk
      } = (0, Vk.D)(), {
        clientEscMenuOptions: ek
      } = (0, Kk.r)(["clientEscMenuOptions"]), Ck = (0, vX.m)(WX.n), Sk = (0, Xk.useRef)({
        landscape: !1,
        portrait: !1
      });
      Sk.current.landscape ||= (0, HX.e)(), Sk.current.portrait ||= (0, HX.f)();
      const Tk = function(kk, ek, Ck) {
        return kk ? ek ? ["portrait", "landscape"] : ["portrait"] : Ck ? ["landscape", "portrait"] : ["landscape"]
      }(Ck, Sk.current.landscape, Sk.current.portrait);
      return (0, oe.jsx)(oe.Fragment, {
        children: Tk.map((Ck => {
          const Xk = function(kk) {
              return "portrait" === kk ? "cameraFOVPortrait" : "cameraFOV"
            }(Ck),
            Sk = "portrait" === Ck || Tk.length > 1,
            wk = kk("portrait" === Ck ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, oe.jsx)(Ce.j, {
            name: Sk ? `${kk("settingsMenu:fieldOfView")} (${wk})` : kk("settingsMenu:fieldOfView"),
            min: WX.h,
            max: WX.e,
            step: 1,
            initValue: ek[Xk],
            onChange: kk => {
              Kk.b.setClientEscMenuOptions("cameraFOVPortrait" === Xk ? {
                cameraFOVPortrait: kk
              } : {
                cameraFOV: kk
              })
            }
          }, Ck)
        }))
      })
    }
    var OX = Ck(6906),
      gX = Ck(40011);

    function NX() {
      var kk;
      const {
        t: ek
      } = (0, Vk.D)(), {
        clientEscMenuOptions: Ck
      } = (0, Kk.r)(["clientEscMenuOptions"]), [Sk, Tk] = (0, Xk.useState)(!1), [wk, ik] = (0, Xk.useState)(!1), Gk = () => {
        Tk((0, gX.z)()), ik((0, OX.h)("pixelScale"))
      };
      (0, Xk.useEffect)((() => (Gk(), (0, gX.E)(Gk))), []), (0, Pk.h)("appManagerUpdated|clientEscMenuOptions", Gk);
      const Yk = Ck.pixelSmoothing && (wk || Sk) ? (0, oe.jsx)(BX, {
        on: !wk
      }) : null;
      return (0, oe.jsx)(Ce.j, {
        name: ek("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (kk = Ck.pixelScale) && void 0 !== kk ? kk : 1,
        onChange: kk => {
          const ek = kk !== Kk.b.get("clientEscMenuOptions").pixelScale || (0, gX.y)();
          ek && (0, OX.i)("pixelScale"), Kk.b.setClientEscMenuOptions({
            pixelScale: kk
          }), ek && (0, gX.f)()
        },
        circleInfoText: ek("settingsMenu:pixelScaleInfo"),
        note: Sk ? ek("settingsMenu:pixelScaleLowered") : void 0,
        format: kk => `${kk}x`,
        labelAction: Yk
      })
    }

    function BX(kk) {
      let {
        on: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)();
      return (0, oe.jsx)(Nk._, {
        ariaLabel: Ck("settingsMenu:pixelScaleAutoLabel"),
        active: ek,
        pressed: ek,
        onClick: () => {
          ek ? (0, OX.i)("pixelScale") : ((0, OX.d)("pixelScale"), Kk.b.setClientEscMenuOptions({
            pixelScale: (0, Gk.getDeviceDefaultPixelScale)()
          })), (0, gX.f)()
        },
        children: Ck("settingsMenu:pixelScaleAuto")
      })
    }
    var FX = Ck(40029),
      kS = Ck(40034),
      eS = Ck(40038);

    function CS(kk) {
      var ek, Sk, Tk;
      let {
        minChunkAddDist: wk,
        getValue: Yk,
        onChange: dk,
        setApplySettingsCallback: uk
      } = kk;
      const {
        t: Qk
      } = (0, Vk.D)(), {
        clientEscMenuOptions: Jk
      } = (0, Kk.r)(["clientEscMenuOptions", "showDistantNametags"]), [, Ak] = (0, Xk.useReducer)((kk => kk + 1), 0);
      (0, Pk.h)("updatedChunkLoadDist", Ak);
      const Uk = (0, Xk.useRef)(Jk.antiAliasing),
        Rk = (0, Xk.useRef)(Jk.useWebGpu),
        [lk, nk] = (0, Xk.useState)(null),
        [fk, Zk] = (0, Xk.useState)(!1),
        [ak, qk] = (0, Xk.useState)((() => (0, IX.h)(Gk.featureFlags.settings.canUseShaderPacks))),
        [Mk] = (0, Xk.useState)((() => Kk.b.isWebGpuDefaultOff())),
        [jk] = (0, Xk.useState)(DX.e),
        [Lk] = (0, Xk.useState)(EX.i),
        [zk] = (0, Xk.useState)((() => !0 === pk.f.getItem(xk.Qc)));
      (0, Xk.useEffect)((() => {
        let kk = !1;
        return (0, Gk.hasUsableWebGpuAdapter)().then((async ek => {
          const Ck = !ek && await (0, eS.e)();
          kk || (nk(ek || Ck), Zk(Ck))
        })), (0, IX.l)(Gk.featureFlags.settings.canUseShaderPacks) && (0, sX.e)().then((async ek => {
          const Xk = null !== ek && await async function(kk) {
            const [{
              isShaderPackActive: ek
            }, {
              loadPageShaderPackCompiler: Xk
            }] = await Promise.all([Ck.e(207).then((() => Ck(11200))), Promise.all([Ck.e(106), Ck.e(203), Ck.e(206)]).then((() => Ck(11167)))]);
            return ek(kk, await Xk())
          }(ek);
          kk || qk(Xk)
        })), () => {
          kk = !0
        }
      }), []);
      const hk = (!(ak && !zk) || !fk) && lk,
        Dk = function(kk, ek, Ck, Xk, Sk, Tk) {
          return Tk ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(kk, ek) {
            return kk && !ek
          }(Ck, Xk) && !0 === ek ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== ek ? "settingsMenu:newWebGpu" : Sk ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: kk && !1 !== ek,
            disabled: !0 !== ek
          }
        }(Jk.useWebGpu, hk, ak, Mk, jk, Lk),
        Ek = (0, ik.i)("lightingOverride"),
        sk = !(0, ck.L)(Ek);
      let Ik = "settingsMenu:enableLighting";
      sk && (Ik = Ek ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const tk = kk => {
          var ek, Ck;
          const Xk = null !== (ek = kk.antiAliasing) && void 0 !== ek ? ek : Jk.antiAliasing,
            Sk = null !== (Ck = kk.useWebGpu) && void 0 !== Ck ? Ck : Jk.useWebGpu,
            Tk = Xk !== Uk.current || Sk !== Rk.current;
          uk(Tk ? Ce.k : null)
        },
        Wk = (0, ik.i)("fogChunkDistanceOverride"),
        Hk = (0, ik.i)("fogBlockDistanceOverride"),
        vk = !(0, ck.L)(Wk) || !(0, ck.L)(Hk),
        mk = vk ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [Ok, gk] = (0, yk.e)(wk),
        [Nk, Bk] = (0, kS.c)(wk),
        Fk = Qk("settingsMenu:chunkLoadDistanceDeviceLimit"),
        ke = Math.min(null !== (ek = Yk("chunkHorizAddDist")) && void 0 !== ek ? ek : wk[0], Nk),
        [ee] = (0, Xk.useState)((() => bk("chunkHorizAddDist"))),
        [Se] = (0, Xk.useState)((() => bk("chunkVertAddDist"))),
        Te = !vk && function(kk, ek) {
          return !0 === kk.showFog && kk.fogChunkDistance > ek
        }(Jk, ke);
      return (0, oe.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, oe.jsx)(Ce.j, {
            name: Qk("settingsMenu:horizontalChunkLoadDistance"),
            min: wk[0],
            max: Ok,
            selectableMax: Nk,
            cappedNote: Fk,
            cappedNoteOnPush: !0,
            formatLabel: rk(Nk, ee, wk),
            step: 1,
            initValue: ke,
            onChange: kk => {
              !0 === Yk("showFog") && kk < Yk("fogChunkDistance") && dk("fogChunkDistance", kk), dk("chunkHorizAddDist", kk, ee.toSave(kk, Nk, wk)), tX.k.Xd("updatedChunkLoadDist")
            },
            circleInfoText: Qk("settingsMenu:chunkLoadDistanceInfo")
          }), (0, oe.jsx)(Ce.j, {
            name: Qk("settingsMenu:verticalChunkLoadDistance"),
            min: wk[1],
            max: gk,
            selectableMax: Bk,
            cappedNote: Fk,
            cappedNoteOnPush: !0,
            formatLabel: rk(Bk, Se, wk),
            step: 1,
            initValue: Math.min(null !== (Sk = Yk("chunkVertAddDist")) && void 0 !== Sk ? Sk : wk[1], Bk),
            onChange: kk => {
              dk("chunkVertAddDist", kk, Se.toSave(kk, Bk, wk)), tX.k.Xd("updatedChunkLoadDist")
            },
            circleInfoText: Qk("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, oe.jsx)(Ce.d, {
            label: Qk(mk),
            checked: Jk.showFog,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                showFog: kk
              })
            },
            disabled: vk,
            className: dC()({
              SettingBoxWarning: Te
            })
          }), (0, oe.jsx)(Ce.j, {
            name: Qk("settingsMenu:fogChunkDistance"),
            min: wk[0],
            max: hX.k.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Tk = Jk.fogChunkDistance) && void 0 !== Tk ? Tk : wk[0],
            onChange: kk => {
              Kk.b.setClientEscMenuOptions({
                fogChunkDistance: kk
              }), tX.k.Xd("fogChunkDistanceChanged", kk)
            },
            circleInfoText: Qk("settingsMenu:fogChunkDistanceInfo"),
            disabled: vk || !1 === Yk("showFog"),
            className: dC()({
              SettingBoxWarning: Te
            })
          }), Te && (0, oe.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Qk("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, oe.jsx)(mX, {}), (0, oe.jsx)(NX, {})]
        }), (0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, oe.jsx)(Ce.d, {
            label: Qk("settingsMenu:chunkFadeIn"),
            checked: Jk.chunkFadeIn,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                chunkFadeIn: kk
              })
            },
            circleInfoText: Qk("settingsMenu:chunkFadeInInfo")
          }), Xe.devTools.supports("chunkBorders") && (0, oe.jsx)(Ce.d, {
            label: Qk("settingsMenu:showChunkBorders"),
            checked: Jk.showChunkBorders,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                showChunkBorders: kk
              })
            },
            circleInfoText: Qk("settingsMenu:showChunkBordersInfo")
          }), (0, oe.jsx)(Ce.d, {
            label: Qk(Ik),
            checked: Jk.enableLighting,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                enableLighting: kk
              })
            },
            disabled: sk
          }), (0, oe.jsx)(Ce.d, {
            label: Qk("settingsMenu:disableViewBobbing"),
            checked: Jk.disableBobbing,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                disableBobbing: kk
              })
            },
            circleInfoText: Qk("settingsMenu:disableViewBobbingInfo")
          }), (0, oe.jsx)(Ce.d, {
            label: Qk("settingsMenu:antiAliasing"),
            checked: Jk.antiAliasing,
            onClick: kk => {
              tk({
                antiAliasing: kk
              }), (0, OX.i)("antiAliasing"), Kk.b.setClientEscMenuOptions({
                antiAliasing: kk
              })
            },
            circleInfoText: Qk("settingsMenu:antiAliasingInfo")
          }), (0, oe.jsx)(Ce.d, {
            label: Qk("settingsMenu:pixelSmoothing"),
            checked: Jk.pixelSmoothing,
            onClick: kk => {
              Kk.b.setClientEscMenuOptions({
                pixelSmoothing: kk
              })
            },
            circleInfoText: Qk("settingsMenu:pixelSmoothingInfo")
          }), (0, oe.jsx)(Ce.d, {
            label: Qk("settingsMenu:distantNametags"),
            checked: (0, FX.d)(),
            onClick: kk => {
              Kk.b.set({
                showDistantNametags: kk
              })
            },
            circleInfoText: Qk("settingsMenu:distantNametagsInfo")
          }), (0, oe.jsx)(Ce.d, {
            label: Qk(Dk.translationKey),
            checked: Dk.checked,
            onClick: kk => {
              tk({
                useWebGpu: kk
              }), Kk.b.setWebGpuSettingByToggle(kk)
            },
            circleInfoText: Qk("settingsMenu:newWebGpuInfo"),
            disabled: Dk.disabled
          })]
        })]
      })
    }
    var XS = Ck(13825),
      SS = Ck(40043),
      oS = Ck(13836),
      TS = Ck(13863),
      wS = Ck(40045);
    const iS = {
        color: 16777215,
        name: "white"
      },
      GS = {
        color: 0,
        name: "black"
      },
      VS = [iS, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, GS],
      YS = [GS, iS];

    function dS(kk) {
      return `${kk} px`
    }

    function uS(kk) {
      return `${kk}%`
    }

    function KS(kk) {
      let {
        settings: ek,
        onChange: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), Sk = (kk, Xk) => {
        Ck((0, wS.u)(ek, kk, Xk))
      }, Tk = function(kk, Ck) {
        let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dS;
        const {
          min: Tk,
          max: wk,
          step: ik
        } = wS.c[kk];
        return (0, oe.jsx)(Ce.j, {
          name: Ck,
          min: Tk,
          max: wk,
          step: ik,
          initValue: ek[kk],
          format: Xk,
          onChange: ek => {
            Sk(kk, ek)
          }
        }, kk)
      }, wk = (kk, Ck, Tk) => (0, oe.jsx)(TS.e, {
        label: kk,
        value: (0, wS.k)(ek[Ck]),
        swatches: Tk.map((kk => {
          let {
            color: ek,
            name: Ck
          } = kk;
          return {
            colour: (0, wS.k)(ek),
            label: Xk(`crosshairSettings:color_${Ck}`)
          }
        })),
        customLabel: Xk("crosshairSettings:customColor"),
        onChange: kk => {
          const ek = (0, wS.q)(kk);
          null !== ek && Sk(Ck, ek)
        }
      }), ik = ["lines", "dot", "circle"].filter((kk => ek[kk])), Gk = (kk, Ck, Xk) => (0, oe.jsx)(Ce.d, {
        label: Ck,
        checked: ek[kk],
        disabled: 1 === ik.length && ik[0] === kk,
        circleInfoText: Xk,
        onClick: ek => {
          Sk(kk, ek)
        }
      }, kk), Yk = "shapes" === ek.style;
      return (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsx)(Ce.g, {
          label: Xk("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: Xk("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: Xk("crosshairSettings:styleShapes")
          }],
          value: ek.style,
          onChange: kk => {
            Sk("style", kk)
          }
        }), wk(Xk("crosshairSettings:color"), "color", VS), Tk("opacity", Xk("crosshairSettings:opacity"), uS), !Yk && Tk("size", Xk("crosshairSettings:size"), uS), Yk && (0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Gk("lines", Xk("crosshairSettings:lines")), ek.lines && Tk("lineLength", Xk("crosshairSettings:lineLength")), ek.lines && Tk("lineThickness", Xk("crosshairSettings:lineThickness")), ek.lines && Tk("gap", Xk("crosshairSettings:gap")), ek.lines && Gk("tStyle", Xk("crosshairSettings:tStyle"))]
        }), Yk && (0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Gk("dot", Xk("crosshairSettings:dot")), ek.dot && Tk("dotSize", Xk("crosshairSettings:dotSize"))]
        }), Yk && (0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Gk("circle", Xk("crosshairSettings:circle")), ek.circle && Tk("circleRadius", Xk("crosshairSettings:circleRadius")), ek.circle && Tk("circleThickness", Xk("crosshairSettings:circleThickness"))]
        }), (0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Tk("outline", Xk("crosshairSettings:outline"), (kk => kk > 0 ? dS(kk) : Xk("crosshairSettings:off"))), ek.outline > 0 && wk(Xk("crosshairSettings:outlineColor"), "outlineColor", YS)]
        }), Gk("growOnClick", Xk("crosshairSettings:growOnClick")), Yk && Gk("forGuns", Xk("crosshairSettings:forGuns"), Xk("crosshairSettings:forGunsInfo"))]
      })
    }
    var QS = Ck(1596),
      JS = Ck(8096),
      PS = Ck(8201),
      xS = Ck(8251),
      cS = Ck(8264);
    const AS = ["sky", "grass", "stone", "sand", "snow", "night"],
      yS = "4rem";

    function US(kk) {
      return {
        backgroundImage: `url(${kk})`,
        backgroundSize: `${yS} ${yS}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function RS(kk) {
      return {
        ...(() => {
          switch (kk) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return US(JS);
            case "stone":
              return US(PS);
            case "sand":
              return US(xS);
            case "snow":
              return US(cS);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function lS(kk) {
      return Object.freeze({
        ...wS.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...kk
      })
    }
    const pS = [{
        id: "default",
        settings: wS.e
      }, {
        id: "cross",
        settings: lS({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: lS({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: lS({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: lS({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: lS({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: lS({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: lS({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      nS = ["growOnClick", "forGuns"];
    var fS = Ck(40052);

    function ZS(kk) {
      let {
        label: ek,
        selected: Ck,
        onClick: Xk,
        className: Sk,
        style: Tk,
        children: wk
      } = kk;
      return (0, oe.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Ck,
        title: ek,
        "aria-label": ek,
        "data-pad-focusable": !0,
        className: dC()("CrosshairBackdropSwatch", Sk, {
          Selected: Ck
        }),
        style: Tk,
        onClick: Xk,
        children: wk
      })
    }

    function aS(kk) {
      let {
        backdrop: ek,
        onChange: Ck,
        game: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Vk.D)();
      return (0, oe.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Sk("crosshairSettings:background"),
        children: [Xk && (0, oe.jsx)(ZS, {
          label: Sk("crosshairSettings:bg_game"),
          selected: Xk.selected,
          onClick: Xk.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, oe.jsx)(Bk.c, {
            name: "cube"
          })
        }), AS.map((kk => (0, oe.jsx)(ZS, {
          label: Sk(`crosshairSettings:bg_${kk}`),
          selected: !(null !== Xk && void 0 !== Xk && Xk.selected) && kk === ek,
          style: RS(kk),
          onClick: () => {
            Ck(kk)
          }
        }, kk)))]
      })
    }

    function qS(kk) {
      let {
        settings: ek,
        touch: Ck,
        backdrop: Xk,
        onChange: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Vk.D)(), wk = function(kk) {
        var ek;
        return null !== (ek = pS.find((ek => (0, wS.s)(ek.settings, kk, nS)))) && void 0 !== ek ? ek : null
      }(ek);
      return (0, oe.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Tk("crosshairSettings:presets"),
        children: pS.map((kk => {
          const ik = (null === wk || void 0 === wk ? void 0 : wk.id) === kk.id;
          return (0, oe.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ik,
            "data-pad-focusable": !0,
            className: dC()("CrosshairPreset", {
              Selected: ik
            }),
            onClick: () => {
              Sk(function(kk, ek) {
                return {
                  ...ek.settings,
                  growOnClick: kk.growOnClick,
                  forGuns: kk.forGuns
                }
              }(ek, kk))
            },
            children: [(0, oe.jsx)("div", {
              className: "CrosshairPresetStage",
              style: RS(Xk),
              children: (0, oe.jsx)(fS.b, {
                settings: kk.settings,
                touch: Ck,
                inPreview: !0
              })
            }), (0, oe.jsx)("div", {
              className: "CrosshairPresetName",
              children: Tk(`crosshairSettings:preset_${kk.id}`)
            })]
          }, kk.id)
        }))
      })
    }
    var bS = Ck(2381);

    function rS(kk, ek) {
      const [Ck, Sk] = (0, Xk.useState)(!1), Tk = () => {
        Sk(!1)
      }, [wk, ik] = (0, Xk.useState)(!1), Gk = (0, Xk.useRef)({
        growOnClick: kk.growOnClick,
        forGuns: kk.forGuns
      });
      (0, Xk.useEffect)((() => {
        const ek = Gk.current;
        Gk.current = {
          growOnClick: kk.growOnClick,
          forGuns: kk.forGuns
        }, (kk.growOnClick && !ek.growOnClick || kk.forGuns && !ek.forGuns) && ik(!0)
      }), [kk.growOnClick, kk.forGuns]), (0, Xk.useEffect)((() => {
        if (!wk) return;
        const kk = setTimeout((() => {
          ik(!1)
        }), 600);
        return () => {
          clearTimeout(kk)
        }
      }), [wk]);
      const Vk = Ck || wk;
      return {
        view: {
          pressed: Vk,
          spread: Vk && kk.forGuns && !kk.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: kk => {
            !kk.target.closest(ek) && (0, bS.c)(kk.currentTarget, kk.pointerId) && Sk(!0)
          },
          onPointerUp: Tk,
          onPointerCancel: Tk,
          onLostPointerCapture: Tk
        }
      }
    }

    function MS(kk) {
      let {
        settings: ek,
        touch: Ck,
        backdrop: Xk,
        className: Sk,
        children: Tk,
        label: wk
      } = kk;
      const ik = rS(ek, ".CrosshairStageControls");
      return (0, oe.jsxs)(KC.e, {
        level: 2,
        className: dC()("CrosshairStage", Sk),
        style: RS(Xk),
        ...ik.handlers,
        children: [(0, oe.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": wk,
          children: (0, oe.jsx)(fS.b, {
            settings: ek,
            touch: Ck,
            inPreview: !0,
            ...ik.view
          })
        }), Tk]
      })
    }
    var jS = Ck(2002);
    const LS = "crosshairFullScreen";

    function zS(kk) {
      let {
        settings: ek,
        touch: Ck,
        backdrop: Tk,
        onBackdrop: wk,
        inGame: ik,
        onChange: Gk,
        onClose: Yk
      } = kk;
      const {
        t: dk
      } = (0, Vk.D)(), uk = (0, Xk.useRef)(null);
      (0, QS.n)("popup", uk, Yk),
      function(kk) {
        const ek = (0, Xk.useRef)(kk);
        ek.current = kk, (0, Xk.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [LS]: !0
          }, "");
          let kk = !1;
          const Ck = () => {
            kk = !0, ek.current()
          };
          return window.addEventListener("popstate", Ck), () => {
            var ek;
            window.removeEventListener("popstate", Ck), !kk && null !== (ek = window.history.state) && void 0 !== ek && ek[LS] && window.history.back()
          }
        }), [])
      }(Yk);
      const Qk = (0, Xk.useRef)(Yk);
      Qk.current = Yk, (0, Xk.useEffect)((() => {
        function kk(kk) {
          "Escape" === kk.key && (kk.stopPropagation(), Qk.current())
        }
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), []);
      const Jk = rS(ek, ".CrosshairFullScreenPanel"),
        [Pk, xk] = (0, Xk.useState)(!0),
        ck = Pk && ik;
      (0, Xk.useEffect)((() => {
        if (ck) return Kk.b.set({
          crosshairGameView: !0
        }), () => {
          Kk.b.set({
            crosshairGameView: !1
          })
        }
      }), [ck]);
      const [Ak, yk] = (0, Xk.useState)(!0);
      return (0, Sk.createPortal)((0, oe.jsxs)("div", {
        ref: uk,
        className: "CrosshairFullScreen",
        style: ck ? void 0 : RS(Tk),
        ...Jk.handlers,
        children: [(0, oe.jsx)(fS.b, {
          settings: ek,
          touch: Ck,
          inEditor: !0,
          ...Jk.view
        }), (0, oe.jsxs)(KC.e, {
          level: 2,
          className: dC()("CrosshairFullScreenPanel", {
            Collapsed: !Ak
          }),
          children: [(0, oe.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, oe.jsx)(aS, {
              backdrop: Tk,
              onChange: kk => {
                xk(!1), wk(kk)
              },
              game: ik ? {
                selected: ck,
                onSelect: () => {
                  xk(!0)
                }
              } : void 0
            }), (0, oe.jsx)(Nk._, {
              className: "CrosshairPanelToggle",
              ariaLabel: dk(Ak ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                yk(!Ak)
              },
              children: (0, oe.jsx)(Bk.c, {
                name: Ak ? "caret-up" : "pen"
              })
            }), (0, oe.jsx)(Nk.d, {
              className: "CrosshairFullScreenDone",
              onClick: Yk,
              padDefaultFocus: !0,
              children: dk("crosshairSettings:done")
            })]
          }), Ak && (0, oe.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, oe.jsx)(qS, {
              settings: ek,
              touch: Ck,
              backdrop: Tk,
              onChange: Gk
            }), (0, oe.jsx)(KS, {
              settings: ek,
              onChange: Gk
            })]
          })]
        })]
      }), (0, jS.d)())
    }
    var hS = Ck(6077),
      DS = Ck(40057);

    function ES(kk) {
      let {
        settings: ek,
        onChange: Ck
      } = kk;
      const {
        t: Sk
      } = (0, Vk.D)(), Tk = (0, DS.i)(ek), [wk, ik] = (0, hS.k)(), [Gk, Yk] = (0, Xk.useState)(!1), dk = (0, Xk.useRef)(null), [uk, Kk] = (0, hS.k)(), [Qk, Jk] = (0, Xk.useState)(!1);
      return (0, oe.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, oe.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, oe.jsxs)(Nk._, {
            className: dC()("CrosshairCopy", {
              ActiveSecondaryButton: wk
            }),
            onClick: () => {
              (0, hS.g)(Tk, {
                useShareSheet: !1,
                onOutcome: kk => {
                  Yk("failed" === kk), "copied" === kk && ik()
                }
              })
            },
            children: [(0, oe.jsx)(Bk.c, {
              name: wk ? "check" : "copy"
            }), " ", Sk(wk ? "general:copied" : "crosshairSettings:copy")]
          }), (0, oe.jsx)(ke.c, {
            className: "CrosshairPaste",
            domRef: dk,
            ariaLabel: Sk("crosshairSettings:paste"),
            placeholderText: Sk("crosshairSettings:paste"),
            onValueChange: kk => {
              const ek = (0, DS.f)(kk);
              Jk(!ek && kk.trim().length >= DS.d), ek && (Ck(ek), dk.current.value = "", Kk())
            }
          })]
        }), Gk && (0, oe.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Tk,
          "aria-label": Sk("crosshairSettings:copy"),
          onFocus: kk => {
            kk.currentTarget.select()
          }
        }), (0, oe.jsxs)("div", {
          "aria-live": "polite",
          children: [Qk && (0, oe.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Sk("crosshairSettings:pasteInvalid")
          }), uk && !Qk && (0, oe.jsx)("div", {
            className: "CrosshairShareNote",
            children: Sk("crosshairSettings:applied")
          })]
        })]
      })
    }
    var sS = Ck(40066);
    let IS = "sky";

    function tS() {
      const {
        t: kk
      } = (0, Vk.D)(), {
        isTouchScreen: ek,
        gameState: Ck,
        clientEscMenuOptions: Sk
      } = (0, Kk.r)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Tk = (0, sS.l)(), [wk, ik] = (0, Xk.useState)(IS), Gk = kk => {
        IS = kk, ik(kk)
      }, [Yk, dk] = (0, Xk.useState)(!1);
      return (0, oe.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, oe.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, oe.jsx)(MS, {
            className: "CrosshairPreviewStage",
            settings: Tk,
            touch: ek,
            backdrop: wk,
            label: kk("crosshairSettings:preview"),
            children: (0, oe.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, oe.jsx)(aS, {
                backdrop: wk,
                onChange: Gk
              }), (0, oe.jsxs)(Nk._, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  dk(!0)
                },
                children: [(0, oe.jsx)(Bk.c, {
                  name: "expand"
                }), " ", kk("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, oe.jsx)("div", {
          className: "SettingBox",
          children: (0, oe.jsx)(qS, {
            settings: Tk,
            touch: ek,
            backdrop: wk,
            onChange: sS.e
          })
        }), (0, oe.jsx)(ES, {
          settings: Tk,
          onChange: sS.e
        }), ek && (0, oe.jsx)(oS.d, {
          note: (0, SS.g)(ek, Sk.touchActionButtons) ? kk("crosshairSettings:touchNote") : void 0
        }), (0, oe.jsx)(KS, {
          settings: Tk,
          onChange: sS.e
        }), Yk && (0, oe.jsx)(zS, {
          settings: Tk,
          touch: ek,
          backdrop: wk,
          onBackdrop: Gk,
          inGame: "inGame" === Ck,
          onChange: sS.e,
          onClose: () => {
            dk(!1)
          }
        })]
      })
    }
    var WS = Ck(13828),
      HS = Ck(8844),
      vS = Ck(40069),
      mS = Ck(7246),
      OS = Ck(2725),
      gS = Ck(40073),
      NS = Ck(10969),
      BS = Ck(1133);
    const FS = (0, Xk.memo)((function() {
      const {
        clientEscMenuOptions: kk
      } = (0, Kk.r)(["clientEscMenuOptions"]), {
        recording: ek,
        clipping: Ck,
        hasClipBuffer: Sk
      } = (0, VX.i)("replayRecorder"), Tk = (0, VX.h)("connectedGame", (kk => kk.replay)), wk = (0, mS.o)(), Gk = !1 === (0, ik.i)("canRecordReplays"), Vk = !(0, gS.g)();
      (0, Xk.useEffect)((() => {
        Yk.gameBridge.send("setRecorderPrefs", {
          clipping: kk.enableClipping,
          clipSeconds: kk.clipDurationSeconds
        })
      }), [kk.enableClipping, kk.clipDurationSeconds]);
      const dk = wk || Tk,
        uk = !dk && !Gk && !Vk,
        Jk = ek || uk,
        Pk = uk,
        xk = Pk && Ck && !ek;

      function ck() {
        Jk && Yk.gameBridge.send("toggleRecording", null)
      }
      return (0, oe.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, oe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, oe.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: ek ? (0, oe.jsxs)(oe.Fragment, {
              children: [(0, oe.jsxs)(Nk.S, {
                className: "ReplayViewerCategoryButton",
                onClick: ck,
                disabled: !Jk,
                children: [(0, oe.jsx)("span", {
                  children: "Stop Recording"
                }), (0, oe.jsx)(OS.c, {
                  noaAction: "recordGame"
                })]
              }), (0, oe.jsx)(vS.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, oe.jsxs)(Nk.d, {
              className: "ReplayViewerCategoryButton",
              onClick: ck,
              disabled: !Jk,
              children: [(0, oe.jsx)("span", {
                children: "Start Recording"
              }), (0, oe.jsx)(OS.c, {
                noaAction: "recordGame"
              })]
            })
          }), Vk && (0, oe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: NS.d.appCantSave.text
          }), Gk && !Vk && (0, oe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), dk && !ek && !Vk && (0, oe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, oe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, oe.jsx)(Ce.d, {
            label: "Enable clipping",
            checked: kk.enableClipping,
            disabled: !Pk,
            onClick: function(kk) {
              Pk && Kk.b.setClientEscMenuOptions({
                enableClipping: kk
              })
            },
            className: dC()({
              SettingBoxDisabled: !Pk
            })
          }), (0, oe.jsx)(Ce.j, {
            name: "Clip duration (seconds)",
            min: BS.m,
            max: BS.l,
            step: BS.e,
            initValue: kk.clipDurationSeconds,
            onChange: function(kk) {
              Kk.b.setClientEscMenuOptions({
                clipDurationSeconds: kk
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Pk || !kk.enableClipping
          })]
        }), (0, oe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, oe.jsxs)(Nk.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              xk && Yk.gameBridge.send("saveClip", null)
            },
            disabled: !xk,
            children: [(0, oe.jsx)("span", {
              children: "Record clip"
            }), (0, oe.jsx)(OS.c, {
              noaAction: "recordClip"
            })]
          }), kk.enableClipping && !Sk && Pk && !ek && (0, oe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), ek && (0, oe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, oe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, oe.jsxs)(Nk.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, mS.k)(!0), Qk.g.close()
            },
            disabled: wk,
            children: [(0, oe.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, oe.jsx)(OS.c, {
              noaAction: "replayViewerOpen"
            })]
          }), wk && (0, oe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, oe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, oe.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, oe.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }));

    function ko(kk, ek) {
      const Ck = 10 ** ek;
      return Math.round(kk * Ck) / Ck
    }

    function eo(kk, ek) {
      return `${ko(kk,1)}x${ko(ek,1)}`
    }

    function Co(kk, ek, Ck, Xk) {
      return `${eo(kk,ek)}+${ko(Ck,1)}+${ko(Xk,1)}`
    }

    function Xo() {
      var kk, ek;
      const Ck = [`inner ${eo(window.innerWidth,window.innerHeight)}`, `screen ${eo(window.screen.width,window.screen.height)}`],
        Xk = window.visualViewport;
      Xk && Ck.push(`visual ${Co(Xk.width,Xk.height,Xk.offsetLeft,Xk.offsetTop)}@${ko(Xk.scale,2)}`), Ck.push(`dpr ${ko(window.devicePixelRatio,2)}`, "fullscreen " + ((0, iX.s)() ? "yes" : "no"));
      const Sk = null === (kk = window.screen.orientation) || void 0 === kk ? void 0 : kk.type;
      Sk && Ck.push(`orientation ${Sk}`);
      const Tk = null !== (ek = document.getElementById("wasm-game-canvas")) && void 0 !== ek ? ek : document.getElementById("noa-canvas");
      if (Tk) {
        const kk = Tk.getBoundingClientRect(),
          ek = "hidden" === getComputedStyle(Tk).visibility ? " hidden" : "";
        Ck.push(`canvas ${Co(kk.width,kk.height,kk.left,kk.top)}${ek}`)
      } else Ck.push("canvas none");
      return Ck.join(" ")
    }
    let So = null;
    const oo = ["bug", "feedback"],
      To = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      wo = ["idea", "balance", "like", "dislike", "other"],
      io = {
        bug: To,
        feedback: wo
      },
      Go = ["minor", "moderate", "urgent"];
    const Vo = ["image/png", "image/jpeg", "image/webp"],
      Yo = [...Vo, "video/mp4", "video/webm"];
    const uo = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        breakStateLength: 500,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      Ko = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Qo = Ck(40075),
      Jo = Ck(1541);
    const Po = 1024 * Number.parseInt("32KB", 10),
      xo = ["recentErrors", "deviceLines"];

    function co(kk) {
      var ek;
      return (new TextEncoder).encode(null !== (ek = JSON.stringify(kk)) && void 0 !== ek ? ek : "").length
    }

    function Ao(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var kk, ek;
          const Ck = null !== (kk = null === (ek = Ge.userContextManager.peekCurrentUserContext()) || void 0 === ek ? void 0 : ek.getMetricsCookies()) && void 0 !== kk ? kk : null;
          return Po - (null === Ck ? 4096 : co(Ck) + 512)
        }(),
        Ck = kk;
      for (const Xk of xo) {
        if (co(Ck) <= ek) break;
        const kk = {
          ...Ck.context
        };
        delete kk[Xk], Ck = {
          ...Ck,
          context: kk
        }
      }
      return Ck
    }
    var yo = Ck(438),
      Uo = Ck(745),
      Ro = Ck(2050),
      po = Ck(2421),
      no = Ck(8018),
      fo = Ck(2607),
      Zo = Ck(1808),
      ao = Ck(1244);
    async function qo(kk, ek) {
      let Ck;
      const Xk = new Promise((kk => {
        Ck = setTimeout((() => {
          kk(!1)
        }), ek)
      }));
      try {
        return await Promise.race([kk.then((() => !0)), Xk])
      } finally {
        clearTimeout(Ck)
      }
    }
    var bo = Ck(1227),
      ro = Ck(10567),
      Mo = Ck(1627),
      jo = Ck(8612),
      Lo = Ck(4728),
      zo = Ck(1817);
    const ho = [
      [Lo.x.Keyboard, "typing"],
      [Lo.x.KeysDisabled, "keys off"],
      [Lo.x.LookFrozen, "look frozen"],
      [Lo.x.ClicksSuppressed, "clicks swallowed"],
      [Lo.x.Qte, "qte"],
      [Lo.x.TouchControls, "touch controls"],
      [Lo.x.Menu, "menu"],
      [Lo.x.InventoryOpen, "inventory"],
      [Lo.x.ScreenshotMode, "screenshot mode"]
    ];

    function Do(kk) {
      return `${Math.max(0,Math.round(kk/1e3))}s`
    }

    function Eo(kk) {
      try {
        return (0, ro.f)(kk).slice(0, 60)
      } catch {
        return `block ${kk}`
      }
    }

    function so(kk, ek) {
      switch (kk[ek + jo.u.Rule]) {
        case jo._.Default:
          return "game default";
        case jo._.Cell:
          return "block rule";
        case jo._.Type:
          return "block type rule";
        case jo._.Area: {
          const Ck = ek + jo.u.Area,
            [Xk, Sk, Tk] = [kk[Ck], kk[Ck + 1], kk[Ck + 2]];
          return Sk >= 1e4 ? `area rule ${Xk}x${Tk} full height` : `area rule ${Xk}x${Sk}x${Tk}`
        }
        default:
          return `rule ${kk[ek+jo.u.Rule]}`
      }
    }

    function Io(kk) {
      const ek = kk[jo.u.Block];
      return 0 === ek ? "target none" : `target ${Eo(ek)}, ${1===kk[jo.u.CanChange]?"can":"can't"} change it (${so(kk,0)})`
    }

    function to() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: ek,
        uK: Ck,
        refusedAtMs: Xk
      } = (0, zo.s)();
      if (null === ek || ek.length < jo.u.Words) return;
      const Sk = [Io(ek)];
      if (null === Ck) Sk.push("pointer never locked");
      else {
        const ek = Do(kk - Ck.atMs),
          Xk = null === Ck.vy ? "" : ` after ${Do(Ck.vy)} on`;
        Sk.push(Ck.locked ? `pointer lock on ${ek}` : `pointer lock off ${ek}${Xk}`)
      }
      Sk.push(null === Xk ? "no refusal" : `last refusal ${Do(kk-Xk)} ago${function(kk){const ek=kk[jo.u.Refused+jo.u.Block],Ck=1===kk[jo.u.Refused+jo.u.CanChange]?", can change it now":"";return 0===ek?"":` on ${Eo(ek)} (${so(kk,jo.u.Refused)}${Ck})`}(ek)}`);
      const Tk = ek[jo.u.Undos];
      Sk.push(0 === Tk ? "no server undo" : `server undos ${Tk} in a minute, last ${Do(ek[jo.u.UndoAgeMs])} ago`), 1 === ek[jo.u.AltHeld] && Sk.push("alt held"), 1 === ek[jo.u.BreakHeld] && Sk.push("break held");
      const wk = ek[jo.u.Capture],
        ik = ho.filter((kk => {
          let [ek] = kk;
          return 0 !== (wk & ek)
        })).map((kk => {
          let [, ek] = kk;
          return ek
        }));
      Sk.push(`capture ${0===ik.length?"none":ik.join("+")}`);
      const Gk = (0, Mo.m)();
      return Sk.push(`open menus ${0===Gk.length?"none":Gk.join("+")}`), Sk.join("; ").slice(0, uo.breakStateLength)
    }
    var Wo = Ck(2554);
    async function Ho(kk) {
      const ek = uo,
        Xk = (0, ao.h)(),
        Sk = {
          build: "" === Xk ? String(yo.b) : `${yo.b}+${Xk}`,
          client: fo.l.client,
          site: Ak.siteUsed,
          userAgent: navigator.userAgent.slice(0, ek.userAgentLength),
          language: wX.e.get().getCurrentLanguageCode()
        },
        Tk = (0, bo.u)();
      null !== Tk && (Sk.visitSessionId = Tk);
      const wk = (0, Ro.b)().route.slice(0, ek.routeLength);
      "" !== wk && (Sk.route = wk), Sk.viewport = function() {
        var kk;
        return null !== (kk = So) && void 0 !== kk ? kk : Xo()
      }().slice(0, ek.stringLength);
      const ik = (0, no.j)();
      null !== ik && (Sk.replayRecordingId = ik);
      const Gk = po.appBridge.appHello;
      if (Gk) {
        Sk.app = {
          platform: Gk.platform
        };
        const kk = [Gk.appVersion, "" === Gk.build ? "" : `(${Gk.build})`].filter(Boolean).join(" ");
        "" !== kk && (Sk.app.version = kk.slice(0, ek.stringLength))
      }
      const Vk = (0, zo.u)();
      null !== Vk.renderBackend && (Sk.renderBackend = Vk.renderBackend.slice(0, ek.stringLength));
      const Yk = (0, Zo.c)();
      if (null !== Yk.gameNameWithVariation) {
        Sk.game = Yk.gameNameWithVariation, null !== Yk.lobbyName && (Sk.lobby = (0, Uo.B)(Yk.lobbyName) ? String(Yk.lobbyName) : "private");
        const kk = function(kk) {
          if (null !== kk) try {
            return new URL(kk).host || void 0
          } catch {
            return
          }
        }(Yk.websocketUrl);
        void 0 !== kk && (Sk.serverId = kk.slice(0, ek.stringLength)), null !== Vk.fps && (Sk.fps = Math.round(10 * Vk.fps) / 10), null !== Vk.pingMs && (Sk.pingMs = Math.round(Vk.pingMs));
        const Ck = to();
        void 0 !== Ck && (Sk.breakState = Ck)
      } else void 0 !== kk && "" !== kk && (Sk.game = kk.slice(0, ek.stringLength));
      const dk = function() {
        const kk = uo.recentErrorFieldLength;
        return (0, Wo.l)().slice(-uo.recentErrors).map((ek => {
          let {
            atMs: Ck,
            kind: Xk,
            code: Sk,
            message: Tk,
            fingerprint: wk
          } = ek;
          const ik = {
            atMs: Math.round(Ck),
            kind: Xk.slice(0, kk),
            code: Sk.slice(0, kk),
            message: Tk
          };
          return null !== wk && (ik.fingerprint = wk), ik
        }))
      }();
      dk.length > 0 && (Sk.recentErrors = dk);
      const uk = await async function() {
        let kk;
        return await qo((async () => {
          const ek = await Ck.e(38).then((() => Ck(14312)));
          await qo(ek.clientHintsRead, 300), kk = ek.debugDeviceLines().slice(0, uo.deviceLines).map((kk => kk.slice(0, uo.deviceLineLength)))
        })().catch((kk => {
          console.warn("The player report's device lines didn't load", kk)
        })), 1500), kk
      }();
      return void 0 !== uk && (Sk.deviceLines = uk), Sk
    }
    var vo = Ck(7294);

    function mo(kk) {
      const {
        maxAttachments: ek,
        contentTypes: Ck
      } = function(kk) {
        return kk ? {
          maxAttachments: 2,
          contentTypes: Vo
        } : {
          maxAttachments: 5,
          contentTypes: Yo
        }
      }(kk);
      return {
        maxFiles: ek,
        contentTypes: Ck,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function Oo() {
      return mo(function() {
        var kk;
        const ek = null === (kk = Ge.userContextManager.peekCurrentUserContext()) || void 0 === kk ? void 0 : kk.signedInAccountId();
        return void 0 === ek || null === ek
      }())
    }

    function go(kk, ek) {
      let {
        kind: Ck,
        category: Xk,
        severity: Sk,
        text: Tk,
        files: wk
      } = kk;
      if (!(Ck in io)) return "invalid";
      if (!io[Ck].includes(Xk)) return "badCategory";
      if (! function(kk, ek) {
          return void 0 === ek || null === ek ? "bug" !== kk : Go.includes(ek)
        }(Ck, Sk)) return "badSeverity";
      if (Tk.length < ek.minTextLength) return "textTooShort";
      if (Tk.length > ek.maxTextLength) return "textTooLong";
      if (wk.length > ek.maxFiles) return "tooManyAttachments";
      for (const ik of wk) {
        if (!ek.contentTypes.includes(ik.type)) return "attachmentTypeNotAllowed";
        if (ik.size < 1) return "invalid";
        if (ik.size > ek.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function No(kk, ek) {
      const Ck = new Set,
        Xk = new Set;
      return await Promise.all(kk.map((async kk => {
        const Sk = ek[kk.index];
        void 0 === Sk || Xk.has(kk.index) || (Xk.add(kk.index), await async function(kk, ek) {
          try {
            const Ck = await fetch(kk.uploadUrl, {
                method: "PUT",
                headers: kk.headers,
                body: ek,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Jo.z)(Qo.q + (0, Qo.t)(ek.size))
              }),
              Xk = Ck.ok || 412 === Ck.status;
            return Xk || console.warn(`A player report attachment's upload was answered ${Ck.status}`), Xk
          } catch (Ck) {
            return console.warn("A player report attachment didn't upload", Ck instanceof Error ? Ck.name : ""), !1
          }
        }(kk, Sk) && Ck.add(kk.index))
      }))), ek.flatMap(((kk, ek) => Ck.has(ek) ? [] : [ek]))
    }

    function Bo(kk) {
      if (!(kk instanceof ae.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === kk.httpCode) {
        const ek = kk.responseBody,
          Ck = function(kk) {
            return "string" === typeof kk && Ko.includes(kk)
          }(null === ek || void 0 === ek ? void 0 : ek.reason) ? ek.reason : "invalid";
        return "disabled" === Ck ? ((0, vo.d)(), {
          ok: !1,
          reason: Ck
        }) : "rateLimited" === Ck ? {
          ok: !1,
          reason: Ck
        } : {
          ok: !1,
          reason: "refused",
          refusal: Ck
        }
      }
      return 429 === kk.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === kk.httpCode || 400 === kk.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function Fo(kk) {
      return (0, Ge.postJsonWithMetricsCookiesAndJsonResponse)(`${sC.clientSideServerUrls.indexUrl}/index/player-report/submit`, kk, {
        retries: 0
      })
    }
    async function kT(kk) {
      try {
        if ((0, vo.j)()) return {
          ok: !1,
          reason: "disabled"
        };
        const Ck = {
            ...kk,
            text: kk.text.trim(),
            files: [...kk.files]
          },
          Xk = go(Ck, Oo());
        if (null !== Xk) return {
          ok: !1,
          reason: "refused",
          refusal: Xk
        };
        const Sk = Ck.files.map((kk => ({
            contentType: kk.type,
            byteLength: kk.size
          }))),
          Tk = await Ho(Ck.game).catch((kk => (console.warn("A player report's context couldn't be read", kk), {}))),
          wk = {
            kind: Ck.kind,
            category: Ck.category,
            text: Ck.text,
            attachments: Sk,
            context: Tk
          };
        let ik;
        void 0 !== Ck.severity && (wk.severity = Ck.severity);
        try {
          ik = await async function(kk) {
            const ek = Ao(kk);
            try {
              return await Fo(ek)
            } catch (Ck) {
              const Xk = Ao(kk, 0);
              if (!(Ck instanceof ae.b) || 413 !== Ck.httpCode || JSON.stringify(Xk) === JSON.stringify(ek)) throw Ck;
              return await Fo(Xk)
            }
          }(wk)
        } catch (ek) {
          return Bo(ek)
        }
        const Gk = !0 === ik.attachmentsRefused,
          Vk = Gk ? [] : await No(Array.isArray(ik.uploads) ? ik.uploads : [], Ck.files);
        return {
          ok: !0,
          reportId: String(ik.reportId),
          attachmentsFailed: Vk.length,
          attachmentsRefused: Gk
        }
      } catch (Ck) {
        return console.warn("A player report couldn't be sent", Ck instanceof Error ? Ck.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var eT = Ck(5670),
      CT = Ck(7297);
    const XT = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      ST = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      oT = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      TT = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      wT = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      iT = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      GT = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      VT = 1048576;

    function YT(kk) {
      return kk.contentTypes.some((kk => kk.startsWith("video/")))
    }

    function dT(kk) {
      return {
        min: String(kk.minTextLength),
        max: String(kk.maxFiles),
        size: String(Math.floor(kk.maxFileBytes / VT))
      }
    }
    const uT = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function KT(kk, ek) {
      return "attachmentTypeNotAllowed" !== kk || YT(ek) ? uT[kk] : "feedback:fileTypeImages"
    }
    var QT = Ck(6703);
    const JT = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function PT(kk) {
      var ek;
      const Ck = null === (ek = /\.([a-z0-9]+)$/i.exec(kk.name)) || void 0 === ek ? void 0 : ek[1].toLowerCase(),
        Xk = "" === kk.type && void 0 !== Ck ? JT[Ck] : void 0;
      return void 0 === Xk ? kk : new File([kk], kk.name, {
        type: Xk,
        lastModified: kk.lastModified
      })
    }

    function xT(kk, ek) {
      return kk.contentTypes.some((kk => kk === ek))
    }

    function cT(kk) {
      let {
        files: ek,
        onChange: Ck,
        limits: Sk,
        disabled: Tk
      } = kk;
      const {
        t: wk
      } = (0, Vk.D)(), ik = (0, Xk.useRef)(null), [Gk, Yk] = (0, Xk.useState)(null), dk = dT(Sk);
      return (0, oe.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, oe.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, oe.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [YT(Sk) && wk("feedback:attachHintClips", dk), !YT(Sk) && wk("feedback:attachHintImages", dk)]
          }), (0, oe.jsx)("input", {
            ref: ik,
            type: "file",
            accept: Sk.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: kk => {
              var Xk;
              const Tk = Array.from(null !== (Xk = kk.target.files) && void 0 !== Xk ? Xk : []);
              kk.target.value = "";
              const wk = function(kk, ek, Ck) {
                const Xk = [...kk];
                let Sk = null;
                for (const Tk of ek.map(PT)) {
                  let kk = null;
                  xT(Ck, Tk.type) ? 0 === Tk.size ? kk = "invalid" : Tk.size > Ck.maxFileBytes ? kk = "attachmentTooLarge" : Xk.length >= Ck.maxFiles && (kk = "tooManyAttachments") : kk = "attachmentTypeNotAllowed", null === kk ? Xk.push(Tk) : Sk ??= kk
                }
                return {
                  files: Xk,
                  refusal: Sk
                }
              }(ek, Tk, Sk);
              Yk(wk.refusal), Ck(wk.files)
            }
          }), (0, oe.jsx)(Nk.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: Tk || ek.length >= Sk.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, QT.g)(ik.current)
            },
            children: wk("feedback:attach")
          })]
        }), ek.length > 0 && (0, oe.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: ek.map(((kk, Xk) => {
            return (0, oe.jsxs)(KC.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, oe.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: kk.name
              }), (0, oe.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Sk = kk.size, Sk >= VT ? `${(Sk/VT).toFixed(1)} MB` : `${Math.max(1,Math.round(Sk/1024))} KB`)
              }), (0, oe.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": wk("feedback:removeFile", {
                  name: kk.name
                }),
                onClick: () => {
                  Yk(null), Ck(ek.filter(((kk, ek) => ek !== Xk)))
                },
                children: (0, oe.jsx)(Bk.c, {
                  name: "xmark"
                })
              })]
            }, `${Xk}:${kk.name}`);
            var Sk
          }))
        }), null !== Gk && (0, oe.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: wk(KT(Gk, Sk), dk)
        })]
      })
    }

    function AT(kk, ek, Ck) {
      return kk.attachmentsRefused && ek > 0 ? "feedback:sentWithoutAttachments" : kk.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : GT[Ck]
    }

    function yT(kk) {
      let {
        onSent: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), {
        gameState: Sk
      } = (0, Kk.r)(["gameState"]), Tk = Oo(), [wk] = (0, Xk.useState)(CT.g), {
        opened: ik
      } = wk, [Yk, dk] = (0, Xk.useState)(ik.kind), [uk, Jk] = (0, Xk.useState)(ik.categories), [Pk, ck] = (0, Xk.useState)(ik.severities), [Ak, yk] = (0, Xk.useState)(ik.text), [Uk, Rk] = (0, Xk.useState)(ik.game), [lk, pk] = (0, Xk.useState)([]), [nk, fk] = (0, Xk.useState)(!1), [Zk, ak] = (0, Xk.useState)(null), [qk, bk] = (0, Xk.useState)(0), rk = (0, Xk.useRef)(!0), Mk = (0, Xk.useRef)(!1), jk = (0, Xk.useRef)(ik);
      jk.current = {
        kind: Yk,
        categories: uk,
        severities: Pk,
        text: Ak,
        game: Uk
      }, (0, Xk.useEffect)((() => () => {
        rk.current = !1, Mk.current || (0, CT.k)(jk.current, wk)
      }), [wk]);
      const Lk = "bug" === Yk,
        zk = uk[Yk],
        hk = Pk[Yk],
        Dk = Ak.trim(),
        Ek = Dk.length >= Tk.minTextLength,
        sk = null !== zk && Ek && !nk,
        Ik = "inGame" !== Sk,
        tk = !(0, Gk.isMobileApp)(),
        Wk = dT(Tk),
        Hk = async () => {
          if (null === zk || !sk) return;
          fk(!0), ak(null);
          const kk = Uk.trim(),
            Ck = {
              kind: Yk,
              category: zk,
              ...null === hk ? {} : {
                severity: hk
              },
              text: Dk,
              files: lk,
              ...Ik && "" !== kk ? {
                game: kk
              } : {}
            },
            Xk = jk.current;
          let Sk;
          Mk.current = !0, (0, CT.o)(Xk, wk.owner);
          try {
            Sk = await kT(Ck)
          } catch (Gk) {
            console.warn("The feedback form's report threw", Gk), Sk = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Sk.ok) return (0, CT.d)(Xk), ZX.i.showMessage({
            translationKey: AT(Sk, lk.length, Yk)
          }), void ek();
          if (!rk.current) {
            const kk = "disabled" === Sk.reason ? "feedback:disabled" : (0, CT.f)(Xk) ? "feedback:failedKept" : "feedback:failed";
            return void ZX.i.showMessage({
              translationKey: kk
            })
          }
          const ik = function(kk, ek) {
            switch (kk.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return KT(kk.refusal, ek);
              default:
                return "feedback:failed"
            }
          }(Sk, Tk);
          Mk.current = !1, fk(!1), ak(ik)
        }, vk = Lk ? To.map((kk => ({
          value: kk,
          label: Ck(ST[kk])
        }))) : wo.map((kk => ({
          value: kk,
          label: Ck(oT[kk])
        })));
      return (0, oe.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, oe.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: nk,
          children: (0, oe.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, oe.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, oe.jsx)(eT.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: Ck("feedback:title"),
                options: oo.map((kk => ({
                  value: kk,
                  label: Ck(XT[kk])
                }))),
                value: Yk,
                onChange: dk
              })
            }), (0, oe.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, oe.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ck("feedback:type")
              }), (0, oe.jsx)(TX.c, {
                options: vk,
                value: null !== zk && void 0 !== zk ? zk : "",
                placeholder: Ck("feedback:chooseType"),
                disabled: nk,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: kk => {
                  if (Lk && "social" === kk.value) return bk(qk + 1), void
                  function(kk) {
                    "inGame" === kk ? (Qk.g.openPage(xk.q.LOBBY_LEADERBOARD), ZX.i.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Gk.featureFlags.useSocialFeatures ? (Qk.g.openPage(xk.q.SOCIAL), ZX.i.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : ZX.i.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(Sk);
                  Jk(Lk ? {
                    ...uk,
                    bug: kk.value
                  } : {
                    ...uk,
                    feedback: kk.value
                  })
                }
              }, `${Yk}-${qk}`)]
            }), (0, oe.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, oe.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ck(TT[Yk])
              }), (0, oe.jsx)(eT.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Ck(TT[Yk]),
                options: Go.map((kk => ({
                  value: kk,
                  label: Ck(wT[Yk][kk])
                }))),
                value: hk,
                onChange: kk => {
                  ck({
                    ...Pk,
                    [Yk]: kk
                  })
                }
              })]
            }), Ik && (0, oe.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, oe.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ck("general:game")
              }), (0, oe.jsx)(ke.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: ik.game,
                placeholderText: Ck("feedback:gamePlaceholder"),
                ariaLabel: Ck("feedback:gamePlaceholder"),
                onValueChange: Rk
              })]
            }), (0, oe.jsx)(ke.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Tk.maxTextLength,
              defaultValue: ik.text,
              placeholderText: Ck(iT[Yk]),
              ariaLabel: Ck(iT[Yk]),
              onValueChange: yk
            }), (0, oe.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, oe.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Ek && Ck("feedback:tooShort", Wk), Ek && null === zk && Ck("feedback:chooseTypeToSend")]
              }), (0, oe.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Ak.length} / ${Tk.maxTextLength}`
              })]
            }), tk && (0, oe.jsx)(cT, {
              files: lk,
              onChange: pk,
              limits: Tk,
              disabled: nk
            }), Lk && (0, oe.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Ck("feedback:playerReportNote")
            })]
          })
        }), null !== Zk && (0, oe.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Ck(Zk, Wk)
        }), (0, oe.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, oe.jsx)(Nk.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Hk()
            },
            disabled: !sk,
            loading: nk,
            children: Ck("feedback:send")
          })
        })]
      })
    }

    function UT() {
      const [kk, ek] = (0, Xk.useState)(0);
      return (0, Xk.useEffect)((() => {
        ! function() {
          try {
            So = Xo()
          } catch (kk) {
            So = null, console.warn("The player report's viewport wasn't read", kk)
          }
        }()
      }), []), (0, oe.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, oe.jsx)(yT, {
          onSent: () => {
            ek((kk => kk + 1))
          }
        }, kk)
      })
    }
    var RT = Ck(4624),
      lT = Ck(4616);

    function pT() {
      Qk.g.close()
    }

    function nT() {
      const [kk, ek] = (0, Xk.useState)([]);
      return (0, Xk.useEffect)((() => {
        let kk = !1;
        return (0, RT.e)().then((Ck => {
          kk || ek(Ck)
        })).catch((kk => {
          console.warn("Failed to load the update logs", kk)
        })), () => {
          kk = !0
        }
      }), []), (0, oe.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, oe.jsx)("div", {
          className: "UpdateLogsContainer",
          children: kk.map(((kk, ek) => (0, oe.jsx)(lT.e, {
            updateLog: kk,
            index: ek,
            close: pT
          }, ek)))
        })
      })
    }

    function fT() {
      return Promise.all([Ck.e(106), Ck.e(202), Ck.e(203), Ck.e(199)]).then((() => Ck(45322))).then((kk => ({
        default: kk.ShaderPackCategory
      })), (kk => (console.error("Failed to load the shader pack settings", kk), {
        default: ZT
      })))
    }

    function ZT() {
      const {
        t: kk
      } = (0, Vk.D)();
      return (0, oe.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: kk("shaderPack:tabLoadFailed")
      })
    }
    const aT = (0, Xk.lazy)((() => Ck.e(354).then((() => Ck(45307))).then((kk => ({
        default: kk.BloxdInformation
      }))))),
      qT = (0, Xk.lazy)(fT);

    function bT() {
      const kk = new Date,
        ek = 6 * (kk.getMonth() + kk.getDate()) % xk.K.length;
      return [...xk.K, ...xk.K].slice(ek, ek + 6)
    }

    function rT() {
      const {
        t: kk
      } = (0, Vk.D)(), [ek] = (0, Xk.useState)(bT);
      return (0, oe.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, oe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, oe.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: kk("settingsMenu:unblockedDomainsDescription")
          }), (0, oe.jsx)("div", {
            className: "AlternativeDomainsList",
            children: ek.map((kk => (0, oe.jsxs)(Nk.d, {
              onClick: () => {
                window.open(`https://${kk}`)
              },
              children: [(0, oe.jsx)(Bk.c, {
                name: "arrow-up-right-from-square"
              }), " ", kk]
            }, kk)))
          })]
        })
      })
    }
    const MT = (0, Xk.memo)((function(kk) {
      let {
        tab: ek,
        inGame: Ck,
        minChunkAddDist: Sk,
        setApplySettingsCallback: Tk
      } = kk;
      switch (ek) {
        case "account":
          return (0, oe.jsx)(SX, {
            inGame: Ck
          });
        case "general":
          return (0, oe.jsx)(xX, {
            inGame: Ck
          });
        case "audio":
          return (0, oe.jsx)(AX, {});
        case "notifications":
          return (0, oe.jsx)(zX, {});
        case "graphics":
          return (0, oe.jsx)(CS, {
            minChunkAddDist: Sk,
            getValue: ak,
            onChange: Mk,
            setApplySettingsCallback: Tk
          });
        case "texturePack":
          return (0, oe.jsx)(HS.e, {});
        case "Wu":
          return (0, oe.jsx)(Xk.Suspense, {
            fallback: (0, oe.jsx)(Fk.c, {}),
            children: (0, oe.jsx)(qT, {
              setApplySettingsCallback: Tk
            })
          });
        case "controls":
          return (0, oe.jsx)(XS.f, {});
        case "crosshair":
          return (0, oe.jsx)(tS, {});
        case "controller":
          return (0, oe.jsx)(WS.c, {});
        case "updateLog":
          return (0, oe.jsx)(nT, {});
        case "information":
          return (0, oe.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, oe.jsx)("div", {
              className: "SettingBox",
              children: (0, oe.jsx)(Xk.Suspense, {
                fallback: (0, oe.jsx)(Fk.c, {}),
                children: (0, oe.jsx)(aT, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, oe.jsx)(rT, {});
        case "replayViewer":
          return (0, oe.jsx)(FS, {});
        case "developerTools":
          return (0, oe.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, oe.jsx)(Te, {
              setApplySettingsCallback: Tk
            })
          });
        case "feedback":
          return (0, oe.jsx)(UT, {})
      }
    }));

    function jT(kk) {
      return kk ? "general" : "account"
    }
    const LT = new Map,
      zT = [2, 2],
      hT = (0, Xk.memo)((function(kk) {
        let {
          show: ek
        } = kk;
        const {
          gameState: Ck,
          openSettingsCategory: Sk
        } = (0, Kk.r)(["gameState", "openSettingsCategory"]), {
          userContext: pk
        } = (0, Tk.b)(), {
          t: nk
        } = (0, Vk.D)(), fk = (0, mk.e)(), Zk = (0, Xk.useContext)(Ok.h).tabs, [qk, bk] = (0, Xk.useState)(null), rk = (0, Xk.useRef)(null), jk = (0, ik.i)("minChunkAddDist"), zk = "inGame" === Ck, [Dk, Ek] = (0, Xk.useState)({
          tab: jT(zk),
          seq: 0
        }), sk = (0, Xk.useRef)(0), [tk, Wk] = (0, Xk.useState)(null), Bk = (0, Xk.useRef)(tk);
        Bk.current = tk;
        const [Fk, ke] = (0, Xk.useState)(!1), ee = (0, Xk.useRef)(null), Ce = (0, Pk.i)(uk.g, (0, uk.b)()), Xe = (kk, ek, Ck) => {
          switch (kk) {
            case "replayViewer":
              return zk;
            case "developerTools":
              return (0, wk.e)(pk);
            case "texturePack":
              return Gk.featureFlags.settings.canChangeTexturePack;
            case "Wu":
              return Gk.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Gk.featureFlags.useSocialFeatures || null !== pk.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== Ak.siteUsed;
            case "controller":
              return Gk.featureFlags.useControllerSupport && (Ce || "controller" === ek);
            case "feedback":
              return Ck;
            default:
              return !0
          }
        }, Se = Dk.tab, Te = Object.keys(Rk.e).filter((kk => Xe(kk, Se, fk || Fk))), we = Te.includes(Se) ? Se : jT(zk), [ie, Ge] = (0, Xk.useState)(!1), Ve = (0, Xk.useRef)(null);
        if (ie !== ek)
          if (Ge(ek), sk.current++, ek) {
            var Ye;
            const kk = Kk.b.get("openSettingsCategory");
            ee.current = kk, ke(fk);
            const ek = (0, lk.m)() ? LT.get(zk) : void 0,
              Ck = Ve.current,
              Xk = Ck && Qk.g.stack().includes(Ck.screen) ? Ck.tab : null,
              Sk = null !== (Ye = null !== kk && void 0 !== kk ? kk : Xk) && void 0 !== Ye ? Ye : ek;
            Ve.current = null, Ek({
              tab: void 0 !== Sk && Xe(Sk, Sk, fk) ? Sk : jT(zk),
              seq: Dk.seq + 1
            }), Wk(null)
          } else {
            const kk = Qk.g.stack().find((kk => "page" === kk.kind && kk.page === xk.q.SETTINGS));
            Ve.current = kk ? {
              tab: we,
              screen: kk
            } : null
          }(0, Pk.h)("toggleFullCoordinateOverlay", (() => {
            const kk = ak("showCoordinates") && ak("showChunkCoordinates") && ak("showFPS");
            Mk("showCoordinates", !kk), Mk("showChunkCoordinates", !kk), Mk("showFPS", !kk)
          }));
        const de = null !== qk && void 0 !== qk ? qk : Zk;
        (0, Xk.useEffect)((() => {
          if (ek && null !== de) return function(kk) {
            if (hk) return () => {};
            let ek = null,
              Ck = null;
            const Xk = () => {
                var kk;
                null !== Ck && (clearTimeout(Ck), Ck = null), null === (kk = ek) || void 0 === kk || kk.disconnect(), ek = null
              },
              Sk = () => {
                const ek = Ik(kk);
                null !== ek && (hk = !0, Xk(), (0, Lk.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: vk(window.location.hostname, Hk(ek))
                }))
              };
            return Ck = setTimeout((() => {
              Ck = null, Sk(), hk || (ek = new MutationObserver(Sk), ek.observe(kk, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Xk
          }(de)
        }), [ek, de]), (0, Xk.useLayoutEffect)((() => {
          null !== rk.current && (rk.current.scrollTop = 0)
        }), [Dk.seq]), (0, Xk.useEffect)((() => {
          if ((0, ck.L)(jk)) return;
          const [kk, ek] = (0, dk.f)(), [Ck, Xk] = (0, yk.e)(jk), Sk = (0, Uk.b)(jk[0], kk, Ck), Tk = (0, Uk.b)(jk[1], ek, Xk);
          Yk.gameBridge.send("setChunkAddDistance", {
            horizontal: Sk,
            vertical: Tk
          })
        }), [jk]);
        const ue = (0, Xk.useCallback)((kk => {
            Wk((() => kk))
          }), []),
          Ke = (0, Xk.useRef)(!1),
          Qe = (0, Xk.useRef)(null),
          Je = (0, Xk.useCallback)((async () => {
            const kk = Bk.current;
            if (null !== kk) {
              Bk.current = null, Wk(null), Ke.current = !0;
              try {
                await kk()
              } finally {
                Ke.current = !1;
                const kk = Qe.current;
                Qe.current = null, kk && (0, Jk.A)(Qk.g.stack()) === xk.q.SETTINGS && kk()
              }
            }
          }), []),
          Pe = (0, Xk.useCallback)((async kk => {
            LT.set(zk, kk);
            const ek = ++sk.current;
            kk !== we && await Je(), ek === sk.current && Ek((ek => ({
              tab: kk,
              seq: ek.seq + 1
            })))
          }), [zk, we, Je]);
        return (0, Xk.useEffect)((() => {
          if (null !== Sk) {
            if (Kk.b.set({
                openSettingsCategory: null
              }), ee.current === Sk) return ee.current = null, void LT.set(zk, Sk);
            Pe(Sk)
          }
        }), [Sk, zk, Pe]), (0, Xk.useEffect)((() => {
          if (!ek) return;
          const kk = Qk.g.registerHold((kk => Ke.current ? (Qe.current = kk, !0) : null !== Bk.current && (Qe.current = kk, Je(), !0)));
          return () => {
            kk(), Qe.current = null, Je()
          }
        }), [ek, Je]), ek ? (0, oe.jsx)(gk.e, {
          tabs: Te.map((kk => ({
            value: kk,
            icon: Rk.e[kk].icon,
            label: nk(Rk.e[kk].displayName)
          }))),
          value: we,
          ariaLabel: nk("general:settings"),
          swipeable: !0,
          tabsRef: bk,
          tallTabs: !0,
          onChange: kk => {
            Pe(kk)
          },
          children: (0, oe.jsx)("div", {
            ref: rk,
            className: "SettingsMenu",
            children: (0, oe.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, oe.jsx)(MT, {
                tab: we,
                inGame: zk,
                minChunkAddDist: null !== jk && void 0 !== jk ? jk : zT,
                setApplySettingsCallback: ue
              }, we), null !== tk && (0, oe.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, oe.jsx)(Nk.d, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    Je()
                  },
                  children: nk("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var DT = Ck(5018);

    function ET() {
      const {
        userContext: kk
      } = (0, Tk.b)();
      return (0, oe.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, oe.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, oe.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, oe.jsx)(DT.e, {
            outfit: kk.getPlayerCosmetics()
          })
        })]
      })
    }
    var sT = Ck(5046),
      IT = Ck(3495),
      tT = Ck(40085),
      WT = Ck(5093);
    const HT = (0, Xk.lazy)((() => (0, sT.c)((kk => kk.loadCharacterCustomisationUI()), (kk => kk.CharacterCustomisationUI)))),
      vT = "openCustomisationTab";

    function mT(kk) {
      var ek, Ck, Sk;
      let {
        show: wk
      } = kk;
      const {
        t: ik
      } = (0, Vk.D)(), {
        userContext: Gk
      } = (0, Tk.b)(), Yk = (0, eC.usePurchasesAllowed)(), dk = (0, Xk.useRef)(null);
      var uk, Kk;
      Gk !== Ge.NULL_USER_CONTEXT && (null === (ek = dk.current) || void 0 === ek ? void 0 : ek.whamm) !== Gk.whamm && (dk.current = {
        whamm: Gk.whamm,
        mountKey: (null !== (uk = null === (Kk = dk.current) || void 0 === Kk ? void 0 : Kk.mountKey) && void 0 !== uk ? uk : -1) + 1
      });
      const [Qk, Jk] = (0, Xk.useState)("characters"), [ck, Ak] = (0, Xk.useState)({
        tab: "characters",
        seq: 0
      }), yk = kk => {
        Ak((ek => ({
          tab: kk,
          seq: ek.seq + 1
        })))
      };
      (0, Pk.h)(vT, yk);
      const Uk = null !== (0, WT.q)(),
        Rk = Gk.getOwnedCosmeticPacks(),
        lk = xk.qc.filter((kk => "pet" === kk || "aura" === kk || "hands" === kk || "walk" === kk ? Uk || (0, IT.s)(kk).some((ek => ek !== `${kk}_none` && (0, IT.J)(kk, ek, Rk))) : "cape" !== kk && "nameColour" !== kk || ((0, le.c)(Gk.getPlayerRanks()) || Yk || "cape" === kk && (0, IT.s)(kk).some((ek => !(0, IT.y)(kk, ek) && (0, IT.J)(kk, ek, Rk)))))).join(),
        pk = (0, Xk.useMemo)((() => lk.split(",")), [lk]);
      return wk ? (0, oe.jsx)(gk.e, {
        tabs: pk.map((kk => ({
          value: kk,
          icon: xk.T[kk],
          label: ik(xk.V[kk])
        }))),
        value: Qk,
        ariaLabel: ik("general:customize"),
        reselectable: !0,
        onChange: yk,
        children: (0, oe.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, oe.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, oe.jsx)(Xk.Suspense, {
              fallback: (0, oe.jsx)(ET, {}),
              children: (0, oe.jsx)(HT, {
                sections: pk,
                jump: ck,
                onSectionShown: Jk
              }, null !== (Ck = null === (Sk = dk.current) || void 0 === Sk ? void 0 : Sk.mountKey) && void 0 !== Ck ? Ck : 0)
            })
          })
        })
      }) : null
    }
    var OT = Ck(40088),
      gT = Ck(7714),
      NT = Ck(7073),
      BT = Ck(13683),
      FT = Ck(40092),
      kw = Ck(40105),
      ew = Ck(10545),
      Cw = Ck(2921),
      Xw = Ck(8708);

    function Sw(kk) {
      let {
        item: ek,
        size: Ck
      } = kk;
      const {
        image: Xk,
        schematicId: Sk,
        imageColour: Tk
      } = ek;
      if (Sk) return (0, oe.jsx)("div", {
        className: "ShopSchematic",
        style: Ck && {
          width: `${Ck.width}rem`,
          height: `${Ck.height}rem`
        },
        children: (0, oe.jsx)(Xw.e, {
          game: {
            schematicId: Sk
          }
        })
      });
      if ((0, ew.k)(Xk)) {
        const kk = Ck && `${Ck.height}rem`;
        return (0, oe.jsx)("img", {
          src: fC.j[Xk],
          style: Ck && {
            width: kk,
            height: kk
          },
          alt: Xk,
          draggable: !1
        })
      }
      var wk, ik, Gk;
      if ((0, Cw.h)(Xk)) return Ck ? (0, oe.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Ck.width}rem`,
          height: "0",
          minHeight: `${Ck.height}rem`
        },
        children: (0, oe.jsx)(Cw.d, {
          itemName: Xk,
          amount: null !== (wk = ek.amount) && void 0 !== wk ? wk : 0,
          amountFontSize: Ck.height / 4 + "rem",
          enchantmentTier: null === (ik = ek.enchant) || void 0 === ik ? void 0 : ik.tier
        })
      }) : (0, oe.jsx)(Cw.d, {
        itemName: Xk,
        amount: 0,
        enchantmentTier: null === (Gk = ek.enchant) || void 0 === Gk ? void 0 : Gk.tier
      });
      const Vk = Xk.slice(-4);
      return ".jpg" === Vk || ".png" === Vk ? (0, oe.jsx)(ow, {
        image: Xk,
        width: null === Ck || void 0 === Ck ? void 0 : Ck.width
      }) : (0, oe.jsx)(Bk.c, {
        name: Xk,
        className: "SelectedItemImage",
        style: {
          color: Tk
        }
      })
    }

    function ow(kk) {
      let {
        image: ek,
        width: Ck
      } = kk;
      const {
        gameNameWithVariation: Xk
      } = (0, VX.i)("connectedGame"), Sk = ek.endsWith(".jpg");
      return (0, oe.jsx)("img", {
        className: dC()({
          ShopPixelImage: !Sk
        }),
        style: void 0 === Ck ? void 0 : {
          width: `${Sk?1.6*Ck:Ck}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Re.Kb)(Xk)}/${ek}`,
        alt: ek,
        draggable: !1
      })
    }
    var Tw = Ck(3036),
      ww = Ck(39910),
      iw = Ck(2721),
      Gw = Ck(40114),
      Vw = Ck(1566),
      Yw = Ck(2372),
      dw = Ck(13805),
      uw = Ck(4772),
      Kw = Ck(4780),
      Qw = Ck(40121);
    const Jw = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function Pw(kk) {
      for (const {
          threshold: ek,
          suffix: Ck
        }
        of Jw)
        if (kk >= ek) {
          const Xk = kk / ek;
          return Xk >= 100 ? `${Math.floor(Xk)}${Ck}` : Xk >= 10 ? `${Xk.toFixed(1).replace(/\.0$/,"")}${Ck}` : `${Xk.toFixed(2).replace(/\.?0+$/,"")}${Ck}`
        } return String(kk)
    }
    var xw = Ck(2384);
    const Aw = {
        normal: "0.8em",
        big: "1em"
      },
      yw = (0, Xk.memo)((function(kk) {
        let {
          item: ek,
          amount: Ck = 0,
          size: Xk = "normal",
          tier: Sk = null
        } = kk;
        return (0, oe.jsx)("div", {
          className: dC()("SmpSlot", `SmpSlot-${Xk}`),
          children: ek && (0, oe.jsx)(Cw.d, {
            itemName: ek,
            amount: Ck > 1 ? Ck : 0,
            amountFontSize: Aw[Xk],
            enchantmentTier: Sk
          })
        })
      }));

    function Uw(kk) {
      let {
        enchant: ek
      } = kk;
      const Ck = ek ? (0, FT.l)(ek.enchantments) : [];
      return 0 === Ck.length ? null : (0, oe.jsx)("small", {
        className: "SmpEnchantments",
        children: Ck.map((kk => {
          let [Ck, Xk] = kk;
          return (0, oe.jsxs)("span", {
            children: [(0, oe.jsx)(iw.c, {
              text: [{
                icon: (0, FT.g)(Ck, null === ek || void 0 === ek ? void 0 : ek.enchantmentData)
              }]
            }), (0, FT.h)(Ck, Xk)]
          }, Ck)
        }))
      })
    }

    function Rw(kk) {
      let {
        amount: ek,
        exact: Ck = !1,
        className: Xk
      } = kk;
      return (0, oe.jsxs)("span", {
        className: dC()("SmpGold", Xk),
        children: [(0, oe.jsx)("span", {
          className: "SmpCoin",
          children: (0, oe.jsx)(Cw.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Ck ? ek.toLocaleString("en-US") : Pw(ek)]
      })
    }

    function lw(kk) {
      let {
        className: ek,
        children: Ck
      } = kk;
      return (0, oe.jsx)(KC.e, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: ek,
        children: Ck
      })
    }

    function pw(kk) {
      let {
        className: ek,
        children: Ck,
        ...Xk
      } = kk;
      return (0, oe.jsx)(KC.e, {
        ...Xk,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: ek,
        children: Ck
      })
    }

    function nw(kk) {
      let {
        count: ek = 5,
        grid: Ck = !1
      } = kk;
      return (0, oe.jsx)("div", {
        className: Ck ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: ek
        }, ((kk, ek) => (0, oe.jsxs)(lw, {
          className: dC()(Ck ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, oe.jsx)("div", {
            className: dC()("SmpSlot", Ck ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, oe.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, oe.jsx)("b", {}), (0, oe.jsx)("small", {})]
          }), (0, oe.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, ek)))
      })
    }

    function fw(kk) {
      let {
        title: ek,
        children: Ck
      } = kk;
      return (0, oe.jsxs)(KC.e, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, oe.jsx)("b", {
          children: ek
        }), Ck && (0, oe.jsx)("small", {
          children: Ck
        })]
      })
    }

    function Zw(kk) {
      let {
        entry: ek
      } = kk;
      return (0, oe.jsx)(fw, {
        title: (0, oe.jsx)(iw.c, {
          text: ek.item.customTitle
        }),
        children: (0, oe.jsx)(iw.c, {
          text: ek.item.description
        })
      })
    }

    function aw(kk) {
      return 0 === kk.options.length ? null : (0, oe.jsx)(eT.e, {
        ...kk,
        className: dC()("SmpChoice", kk.className),
        reselectable: !0
      })
    }

    function qw() {
      return (0, oe.jsx)("span", {
        className: "SmpLoader",
        children: (0, oe.jsx)(ee.b, {})
      })
    }

    function bw(kk) {
      let {
        value: ek,
        onChange: Ck,
        min: Sk = 1,
        max: Tk,
        step: wk = 1,
        label: ik
      } = kk;
      const Gk = (0, Xk.useRef)(null),
        Vk = (0, Xk.useRef)(ek);
      Vk.current = ek;
      const [Yk, dk] = (0, Xk.useState)(null), uk = kk => Math.max(Sk, Math.min(Tk, Math.floor(kk))), Kk = kk => {
        const ek = Vk.current,
          Xk = "function" === typeof wk ? wk(ek, kk) : wk,
          Sk = uk(ek + Xk * kk);
        Vk.current = Sk, Ck(Sk)
      };
      (0, Xk.useEffect)((() => {
        if (null === Yk) return;
        let kk;
        const ek = () => {
            dk(null)
          },
          Ck = setTimeout((() => {
            kk = setInterval((() => {
              Kk(Yk);
              const kk = Vk.current;
              (Yk > 0 ? kk >= Tk : kk <= Sk) && ek()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", ek), window.addEventListener("pointercancel", ek), window.addEventListener("blur", ek), () => {
          clearTimeout(Ck), clearInterval(kk), window.removeEventListener("pointerup", ek), window.removeEventListener("pointercancel", ek), window.removeEventListener("blur", ek)
        }
      }), [Yk]), (0, Xk.useEffect)((() => {
        const kk = Gk.current;
        kk && document.activeElement !== kk && kk.value !== String(ek) && (kk.value = String(ek))
      }), [ek]), (0, Xk.useEffect)((() => {
        const kk = Gk.current;
        if (!kk) return;
        const ek = () => {
          kk.value = String(Vk.current)
        };
        return kk.addEventListener("blur", ek), () => {
          kk.removeEventListener("blur", ek)
        }
      }), []);
      const Qk = kk => (0, oe.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${kk>0?"More":"Less"} ${ik}`,
        disabled: kk > 0 ? ek >= Tk : ek <= Sk,
        onPointerDown: ek => {
          0 === ek.button && ((0, xw.m)(), Kk(kk), dk(kk))
        },
        onKeyDown: ek => {
          "Enter" !== ek.key && " " !== ek.key || Kk(kk)
        },
        onContextMenu: kk => {
          kk.preventDefault()
        },
        children: kk > 0 ? "+" : "\u2212"
      });
      return (0, oe.jsxs)("div", {
        className: "SmpStepper",
        children: [Qk(-1), (0, oe.jsx)(ke.c, {
          className: "SmpStepperInput",
          domRef: Gk,
          defaultValue: String(ek),
          ariaLabel: ik,
          type: "text",
          blurOnEnter: !0,
          onValueChange: kk => {
            const ek = kk.replace(/[^\d]/g, "");
            Gk.current && ek !== kk && (Gk.current.value = ek), "" !== ek && Ck(uk(Number(ek)))
          }
        }), Qk(1)]
      })
    }

    function rw(kk) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, kk))) - 1))
    }
    var Mw = Ck(40128),
      jw = Ck(758);
    const Lw = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    jw.v, Re.tc.length;
    new Map;
    var zw = Ck(6931);

    function hw(kk, ek) {
      var Ck;
      return ek && (null === (Ck = kk[ek]) || void 0 === Ck ? void 0 : Ck.smp) || null
    }

    function Dw(kk, ek) {
      const Ck = [];
      for (const Sk of (0, Qw.m)(kk)) {
        var Xk;
        const Tk = kk[Sk];
        (null === (Xk = Tk.smp) || void 0 === Xk ? void 0 : Xk.kind) === ek && Ck.push({
          key: Sk,
          item: Tk,
          meta: Tk.smp
        })
      }
      return Ck
    }

    function Ew(kk, ek) {
      var Ck;
      return null !== (Ck = Dw(kk, ek)[0]) && void 0 !== Ck ? Ck : null
    }
    const sw = "50% 0% 50% 0%",
      Iw = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function tw(kk) {
      const ek = kk - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Ck,
          suffix: Xk
        }
        of Iw)
        if (ek >= Ck) return `${Math.floor(ek/Ck)}${Xk}`;
      return "<1s"
    }

    function Ww(kk) {
      const ek = kk.map(BT.h),
        Ck = [];
      return ek.forEach(((kk, Xk) => {
        const Sk = function(kk) {
            const ek = kk.match(/\d+/);
            return ek ? Number(ek[0]) : 0
          }(kk),
          Tk = Xk === ek.length - 1;
        (Tk || 1 === Sk || 10 === Sk || 100 === Sk) && Ck.push({
          label: kk,
          quantity: Sk,
          isAll: Tk
        })
      })), Ck
    }
    let Hw = null;

    function vw(kk, ek) {
      const Ck = ek.trim().toLowerCase();
      if (!Ck) return [];
      const Xk = kk => {
          if (kk === Ck) return 0;
          if (kk.startsWith(Ck)) return 1;
          const ek = kk.indexOf(Ck);
          return -1 === ek ? -1 : 2 + ek
        },
        Sk = [];
      for (const ik of kk) {
        const kk = [Xk(ik.lowerLabel), Xk(ik.lowerName)].filter((kk => -1 !== kk));
        kk.length && Sk.push({
          item: ik,
          rank: Math.min(...kk)
        })
      }
      if (Sk.length > 0) return Sk.sort(((kk, ek) => kk.rank - ek.rank)).map((kk => kk.item));
      const Tk = [...Ck],
        wk = kk => {
          let ek = 0;
          for (const Ck of Tk) {
            if (ek = kk.indexOf(Ck, ek), -1 === ek) return !1;
            ek++
          }
          return !0
        };
      return kk.filter((kk => wk(kk.lowerLabel) || wk(kk.lowerName)))
    }

    function mw(kk, ek) {
      var Ck;
      return null !== (Ck = null === kk || void 0 === kk ? void 0 : kk[ek]) && void 0 !== Ck ? Ck : ek
    }

    function Ow(kk, ek) {
      const Ck = kk.userInput;
      return void 0 !== ek && "dropdown" === (null === Ck || void 0 === Ck ? void 0 : Ck.type) && Ck.dropdownOptions.map(BT.h).includes(ek) ? ek : function(kk) {
        const ek = kk.userInput;
        if ("dropdown" !== (null === ek || void 0 === ek ? void 0 : ek.type) || 0 === ek.dropdownOptions.length) return null;
        const Ck = ek.dropdownOptions.map(BT.h);
        return ek.initialValue && Ck.includes(ek.initialValue) ? ek.initialValue : Ck[Ck.length - 1]
      }(kk)
    }

    function gw(kk) {
      return void 0 === kk ? "" : JSON.stringify(kk)
    }
    const Nw = (0, Xk.createContext)(null);

    function Bw() {
      return (0, Xk.useContext)(Nw)
    }
    var Fw = Ck(6177);
    const ki = (0, Xk.memo)((function(kk) {
        let {
          name: ek,
          label: Ck,
          onPick: Xk
        } = kk;
        return (0, oe.jsxs)(pw, {
          className: "SmpCatalogueTile",
          title: Ck,
          onClick: () => {
            Xk(ek)
          },
          children: [(0, oe.jsx)(yw, {
            item: ek,
            size: "big"
          }), (0, oe.jsx)("span", {
            children: Ck
          })]
        })
      })),
      ei = (0, Xk.memo)((function(kk) {
        let {
          items: ek,
          query: Ck,
          onPick: Sk
        } = kk;
        const {
          t: Tk
        } = (0, Vk.D)(), [wk, ik] = (0, Xk.useState)(new Set), Gk = (0, Xk.useMemo)((() => function(kk) {
          const ek = new Map;
          for (const Ck of kk) {
            let kk = ek.get(Ck.category);
            kk || (kk = [], ek.set(Ck.category, kk)), kk.push(Ck)
          }
          return [...Lw, "other"].filter((kk => ek.has(kk))).map((kk => ({
            category: kk,
            items: ek.get(kk)
          })))
        }(ek)), [ek]), Yk = (0, Xk.useMemo)((() => vw(ek, Ck).slice(0, 60)), [ek, Ck]);
        return Ck.trim() ? 0 === Yk.length ? (0, oe.jsx)(fw, {
          title: Tk("smpShop:noItemsFound", {
            query: Ck.trim()
          }),
          children: Tk("smpShop:tryShorterName")
        }) : (0, oe.jsx)(Fw.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: sw,
          observerUpdateDeps: [Ck],
          children: Yk.map((kk => (0, oe.jsx)(ki, {
            name: kk.name,
            label: kk.label,
            onPick: Sk
          }, kk.name)))
        }) : (0, oe.jsx)(oe.Fragment, {
          children: Gk.map((kk => {
            let {
              category: ek,
              items: Ck
            } = kk;
            const Xk = wk.has(ek) || Ck.length <= 48,
              Gk = Xk ? Ck : Ck.slice(0, 48);
            return (0, oe.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, oe.jsxs)("h4", {
                children: [Tk("other" === ek ? "smpShop:otherItems" : `creativeInventory:${ek}`), !Xk && (0, oe.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    ik(new Set([...wk, ek]))
                  },
                  children: Tk("smpShop:showAll", {
                    count: Ck.length
                  })
                })]
              }), (0, oe.jsx)(Fw.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: sw,
                observerUpdateDeps: [Xk],
                children: Gk.map((kk => (0, oe.jsx)(ki, {
                  name: kk.name,
                  label: kk.label,
                  onPick: Sk
                }, kk.name)))
              })]
            }, ek)
          }))
        })
      }));

    function Ci(kk, ek) {
      const {
        searched: Ck,
        shown: Sk,
        searchFor: Tk,
        loading: wk
      } = function(kk, ek) {
        var Ck;
        const Sk = Bw(),
          [Tk, wk] = (0, Xk.useState)(void 0),
          ik = (0, Xk.useRef)(void 0),
          Gk = (0, Xk.useRef)(0),
          Vk = (0, Xk.useRef)(void 0),
          Yk = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.meta.item) && void 0 !== Ck ? Ck : null,
          dk = !!kk && Sk.isPending(kk.key);
        (0, Xk.useEffect)((() => {
          if (!kk || dk || !ek || void 0 === Tk || Tk === Yk) return;
          const Ck = Tk === ik.current && Sk.gaveUpAt(kk.key) > Gk.current && Vk.current !== Tk;
          (Tk !== ik.current || Ck) && Sk.act(kk.key, null !== Tk && void 0 !== Tk ? Tk : "*", Ck) && (Ck && (Vk.current = Tk), ik.current = Tk, Gk.current = Date.now())
        }), [kk, dk, ek, Tk, Yk, Sk]);
        const uk = (0, Xk.useCallback)((kk => {
            ik.current = void 0, Vk.current = void 0, wk(kk)
          }), []),
          Kk = void 0 !== Tk && Tk !== Yk && (dk || ik.current !== Tk);
        return {
          searched: Yk,
          shown: Kk ? Tk : Yk,
          searchFor: uk,
          loading: Kk || dk || null !== Yk && !ek
        }
      }(kk, ek), ik = (0, Xk.useMemo)((() => function() {
        var kk;
        let ek = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Sk = `${(0,zw.h)()}\x1f${ek.join("\x1e")}\x1f${Ck.join("\x1e")}\x1f${JSON.stringify(Xk)}`;
        if ((null === (kk = Hw) || void 0 === kk ? void 0 : kk.key) === Sk) return Hw.items;
        const Tk = new Set(Ck),
          wk = new Set,
          ik = [],
          Gk = (kk, ek) => {
            var Ck;
            if (!kk || wk.has(kk) || Tk.has(kk)) return;
            wk.add(kk);
            const Sk = null !== (Ck = Xk[kk]) && void 0 !== Ck ? Ck : kk;
            ik.push({
              name: kk,
              label: Sk,
              lowerLabel: Sk.toLowerCase(),
              lowerName: kk.toLowerCase(),
              category: ek
            })
          };
        for (const Yk of (0, Mw.creativeItemIds)()) {
          var Vk;
          (0, Mw.itemIsDisabled)(Yk, !0, !0, !1) || (0, Mw.showOnlyInCreativeSearch)(Yk) || Gk((0, zw.g)(Yk), null !== (Vk = (0, Mw.creativeCategoryOf)(Yk)) && void 0 !== Vk ? Vk : "other")
        }
        for (const Yk of ek) Gk(Yk, "other");
        return Hw = {
          key: Sk,
          items: ik
        }, ik
      }(null === kk || void 0 === kk ? void 0 : kk.meta.extra, null === kk || void 0 === kk ? void 0 : kk.meta.excluded, null === kk || void 0 === kk ? void 0 : kk.meta.names)), [null === kk || void 0 === kk ? void 0 : kk.meta.extra, null === kk || void 0 === kk ? void 0 : kk.meta.excluded, null === kk || void 0 === kk ? void 0 : kk.meta.names]), [Gk, Vk] = (0, Xk.useState)(""), [Yk, dk] = (0, Xk.useState)(0), [uk, Kk] = (0, Xk.useState)("recent"), Qk = (0, Xk.useCallback)((kk => {
        Vk(""), dk((kk => kk + 1)), Tk(kk)
      }), [Tk]), Jk = "browse" === uk || "" !== Gk.trim();
      return {
        searched: Ck,
        shown: Sk,
        searchFor: Tk,
        loading: wk,
        catalogue: ik,
        names: null === kk || void 0 === kk ? void 0 : kk.meta.names,
        query: Gk,
        setQuery: Vk,
        searchBoxKey: Yk,
        pickItem: Qk,
        setView: Kk,
        browsing: Jk
      }
    }

    function Xi(kk) {
      let {
        browser: ek,
        children: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), Sk = Bw();
      return (0, oe.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, oe.jsx)("div", {
          className: "SmpSearch",
          children: (0, oe.jsx)(ke.c, {
            className: "SmpSearchInput",
            placeholderText: Xk("smpShop:searchPlaceholder"),
            defaultValue: ek.query,
            onValueChange: kk => {
              ek.setQuery(kk), ek.searched && kk.trim() && ek.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const kk = vw(ek.catalogue, ek.query)[0];
              kk ? ek.pickItem(kk.name) : ek.query.trim() && Sk.notify(Xk("smpShop:noItemsFound", {
                query: ek.query.trim()
              }))
            }
          }, ek.searchBoxKey)
        }), Ck]
      })
    }

    function Si(kk) {
      let {
        browser: ek,
        recentLabel: Ck,
        children: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Vk.D)();
      return (0, oe.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, oe.jsx)(aw, {
          options: [{
            value: "recent",
            label: Ck
          }, {
            value: "browse",
            label: Sk("smpShop:browseItems")
          }],
          value: ek.browsing ? "browse" : "recent",
          onChange: ek.setView,
          ariaLabel: Sk("smpShop:show")
        }), !ek.browsing && Xk]
      })
    }

    function oi(kk) {
      let {
        item: ek,
        names: Ck,
        summary: Xk,
        onBack: Sk,
        children: Tk
      } = kk;
      const {
        t: wk
      } = (0, Vk.D)();
      return (0, oe.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, oe.jsx)(Nk.b, {
          className: "SmpBackButton",
          onClick: Sk,
          children: wk("general:back")
        }), (0, oe.jsx)(yw, {
          item: ek,
          size: "big"
        }), (0, oe.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, oe.jsx)("b", {
            children: mw(Ck, ek)
          }), Xk && (0, oe.jsx)("small", {
            children: Xk
          })]
        }), Tk]
      })
    }

    function Ti(kk) {
      let {
        browser: ek,
        className: Ck,
        action: Xk,
        above: Sk,
        list: Tk,
        summary: wk,
        recentLabel: ik,
        listControls: Gk,
        onBack: Vk
      } = kk;
      return (0, oe.jsxs)("div", {
        className: dC()("SmpScreen", Ck),
        children: [(0, oe.jsx)(Xi, {
          browser: ek,
          children: Xk
        }), ek.shown && (0, oe.jsx)(oi, {
          item: ek.shown,
          names: ek.names,
          summary: !ek.loading && wk,
          onBack: () => {
            null === Vk || void 0 === Vk || Vk(), ek.searchFor(null)
          },
          children: Gk
        }), Sk, ek.shown ? Tk : (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(Si, {
            browser: ek,
            recentLabel: ik,
            children: Gk
          }), ek.browsing ? (0, oe.jsx)(ei, {
            items: ek.catalogue,
            query: ek.query,
            onPick: ek.pickItem
          }) : Tk]
        })]
      })
    }

    function wi(kk, ek) {
      const Ck = kk.map((kk => {
        let {
          meta: ek
        } = kk;
        return ek.pricePerItem
      }));
      return "min" === ek ? Math.min(...Ck) : Math.max(...Ck)
    }
    var ii = Ck(11132);
    const Gi = (0, Xk.memo)((function(kk) {
      var ek, Ck, Xk;
      const {
        t: Sk
      } = (0, Vk.D)(), Tk = null === kk.seller, wk = kk.quantity * kk.pricePerItem;
      return (0, oe.jsxs)(lw, {
        className: kk.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, oe.jsx)(yw, {
          item: kk.item,
          amount: kk.quantity,
          size: kk.grid ? "big" : "normal",
          tier: null !== (ek = null === (Ck = kk.enchant) || void 0 === Ck ? void 0 : Ck.tier) && void 0 !== ek ? ek : null
        }), (0, oe.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, oe.jsx)("b", {
            children: (0, oe.jsx)(iw.c, {
              text: null !== (Xk = kk.title) && void 0 !== Xk ? Xk : `${kk.quantity}x ${kk.item}`
            })
          }), (0, oe.jsx)(Uw, {
            enchant: kk.enchant
          }), (0, oe.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, oe.jsx)("span", {
              children: Tk ? Sk("smpShop:you") : (0, oe.jsx)(iw.c, {
                text: [{
                  entityName: kk.seller
                }]
              })
            }), (0, oe.jsx)("span", {
              children: Sk("smpShop:timeLeft", {
                time: tw(kk.expiresAt)
              })
            })]
          })]
        }), (0, oe.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, oe.jsx)(Rw, {
            amount: kk.pricePerItem
          }), (0, oe.jsx)("small", {
            children: Sk("smpShop:each")
          })]
        }), (0, oe.jsx)(Nk.d, {
          className: "SmpBuyButton",
          disabled: Tk || !kk.canAfford && !kk.busy,
          loading: kk.busy,
          onClick: () => {
            kk.onBuy(kk.itemKey)
          },
          children: Tk ? Sk("smpShop:yours") : (0, oe.jsx)(Rw, {
            amount: wk
          })
        })]
      })
    }));

    function Vi(kk) {
      let {
        view: ek,
        onChange: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return (0, oe.jsx)(eT.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Xk("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, oe.jsx)(Bk.c, {
            name: "list"
          }),
          ariaLabel: Xk("smpShop:listView")
        }, {
          value: "grid",
          label: (0, oe.jsx)(Bk.c, {
            name: "grid-2"
          }),
          ariaLabel: Xk("smpShop:gridView")
        }],
        value: ek,
        onChange: Ck
      })
    }

    function Yi(kk) {
      let {
        entries: ek,
        view: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), Sk = Bw(), Tk = "grid" === Ck;
      return (0, oe.jsxs)(oe.Fragment, {
        children: [!Tk && (0, oe.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, oe.jsx)("span", {}), (0, oe.jsx)("span", {
            children: Xk("smpShop:columnItem")
          }), (0, oe.jsx)("span", {
            children: Xk("smpShop:columnPriceEach")
          }), (0, oe.jsx)("span", {
            children: Xk("smpShop:columnTotal")
          })]
        }), (0, oe.jsx)(Fw.b, {
          lazyLoadedClassName: Tk ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: sw,
          observerUpdateDeps: [ek.length],
          children: ek.map((kk => {
            let {
              key: ek,
              item: Ck,
              meta: Xk
            } = kk;
            const wk = Xk.quantity * Xk.pricePerItem;
            return (0, oe.jsx)(Gi, {
              itemKey: ek,
              item: Xk.item,
              title: Ck.customTitle,
              quantity: Xk.quantity,
              pricePerItem: Xk.pricePerItem,
              seller: Xk.seller,
              expiresAt: Xk.expiresAt,
              enchant: Ck.enchant,
              busy: Sk.isPending(ek) || null !== Xk.seller && !1 === Ck.canBuy,
              canAfford: Sk.canAfford(Ck, wk),
              grid: Tk,
              onBuy: Sk.act
            }, ek)
          }))
        }, Ck)]
      })
    }
    const di = [1, 10, 100],
      ui = [1, 10, 100, 999];

    function Ki(kk) {
      var ek, Ck, Sk, Tk, wk, ik, Gk, Yk, dk, uk;
      const {
        t: Kk
      } = (0, Vk.D)(), Qk = Bw(), {
        creator: Jk,
        mode: Pk
      } = kk, [xk, ck] = (0, Xk.useState)(null !== (ek = null === Jk || void 0 === Jk ? void 0 : Jk.meta.item) && void 0 !== ek ? ek : null), [Ak, yk] = (0, Xk.useState)(1), [Uk, Rk] = (0, Xk.useState)(0), [lk, pk] = (0, Xk.useState)(""), [nk, fk] = (0, Xk.useState)(0), Zk = (0, Xk.useRef)(xk), ak = (0, Xk.useRef)(!1), [qk, bk] = (0, Xk.useState)(!1), rk = null !== (Ck = null === Jk || void 0 === Jk ? void 0 : Jk.meta.item) && void 0 !== Ck ? Ck : null, Mk = null !== (Sk = null === Jk || void 0 === Jk ? void 0 : Jk.meta.owned) && void 0 !== Sk ? Sk : 0;
      (0, Xk.useEffect)((() => {
        kk.searching || null === rk || rk === Zk.current || (Zk.current = rk, ak.current = !1, ck(rk), Rk(0), yk("list" === Pk ? Math.max(1, Mk) : 1))
      }), [rk, kk.searching]);
      const jk = !!Jk && !!xk && Jk.meta.item === xk,
        Lk = jk ? Jk.meta.owned : null !== (Tk = null === (wk = kk.inventory) || void 0 === wk || null === (ik = wk.find((kk => kk.item === xk))) || void 0 === ik ? void 0 : ik.quantity) && void 0 !== Tk ? Tk : 0,
        zk = "list" === Pk ? Math.max(1, Lk) : 45954,
        hk = null !== (Gk = kk.prices[0]) && void 0 !== Gk ? Gk : null,
        Dk = kk.prices.length ? Math.round(kk.prices.reduce(((kk, ek) => kk + ek), 0) / kk.prices.length) : null,
        Ek = null === (Yk = kk.inventory) || void 0 === Yk || null === (dk = Yk.find((kk => kk.item === xk))) || void 0 === dk ? void 0 : dk.sellPrice;
      (0, Xk.useEffect)((() => {
        var kk;
        jk && (yk((kk => "list" === Pk ? Math.min(Math.max(1, kk), Math.max(1, Lk)) : kk)), ak.current || Rk(null !== (kk = null !== hk && void 0 !== hk ? hk : Dk) && void 0 !== kk ? kk : Math.max(1, null !== Ek && void 0 !== Ek ? Ek : 1)))
      }), [jk, Lk, xk, hk, Dk]);
      const sk = kk => {
          ak.current = !0, Rk(kk)
        },
        Ik = ek => {
          var Ck, Xk, Sk;
          Zk.current = ek, ak.current = !1, bk(!1), pk(""), fk((kk => kk + 1)), ck(ek), Rk(0), yk("list" === Pk && null !== (Ck = null === (Xk = kk.inventory) || void 0 === Xk || null === (Sk = Xk.find((kk => kk.item === ek))) || void 0 === Sk ? void 0 : Sk.quantity) && void 0 !== Ck ? Ck : 1), (null === Jk || void 0 === Jk ? void 0 : Jk.meta.item) !== ek && kk.onPickItem(ek)
        },
        tk = Ak * Uk,
        Wk = "list" === Pk && null !== Jk && void 0 !== Jk && Jk.meta.fee ? function(kk, ek) {
          const Ck = Math.max(0, ek - kk.taxFreeAllowance);
          return Math.ceil(Math.round(Ck * kk.rate * 1e6) / 1e6)
        }(Jk.meta.fee, tk) : 0,
        Hk = !!Jk && Qk.isPending(Jk.key),
        vk = jk && !kk.searching && Ak >= 1 && Uk >= 1 && ("order" === Pk || Lk >= Ak) && !Hk,
        mk = !!xk && !jk && !kk.searching && Ak >= 1 && Uk >= 1,
        Ok = () => {
          vk ? Qk.act(Jk.key, `${Ak}|${Uk}`) : mk && (kk.onPickItem(xk), bk(!0))
        };
      (0, Xk.useEffect)((() => {
        qk && jk && !kk.searching && (bk(!1), Ok())
      }), [qk, jk, kk.searching]);
      const gk = !!xk && !jk && (kk.searching || qk),
        Fk = xk ? mw(kk.names, xk) : "",
        ee = (0, Xk.useMemo)((() => vw(kk.catalogue, lk).slice(0, 8)), [kk.catalogue, lk]),
        Ce = ("list" === Pk ? di.filter((kk => kk < Lk)) : ui).map((kk => ({
          value: kk,
          label: String(kk)
        })));
      "list" === Pk && Lk > 0 && Ce.push({
        value: Lk,
        label: Kk("smpShop:all", {
          count: Lk
        })
      });
      const Xe = [];
      return null !== hk && (hk > 1 && Xe.push({
        value: hk - 1,
        label: Kk("smpShop:undercut", {
          price: Pw(hk - 1)
        })
      }), Xe.push({
        value: hk,
        label: Kk("smpShop:lowest", {
          price: Pw(hk)
        })
      })), null !== Dk && Dk !== hk && Xe.push({
        value: Dk,
        label: Kk("smpShop:average", {
          price: Pw(Dk)
        })
      }), (0, oe.jsxs)(KC.e, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, oe.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, oe.jsx)("b", {
            children: Kk("list" === Pk ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, oe.jsx)(pw, {
            className: "SmpIconButton",
            "aria-label": Kk("smpShop:close"),
            onClick: kk.onClose,
            children: (0, oe.jsx)(Bk.c, {
              name: "xmark"
            })
          })]
        }), "list" === Pk && (0, oe.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (uk = kk.inventory) && void 0 !== uk && uk.length ? kk.inventory.map((kk => {
            let {
              item: ek,
              quantity: Ck
            } = kk;
            return (0, oe.jsx)(pw, {
              title: ek,
              className: dC()("SmpPickerSlot", {
                SmpPickerSlotOn: ek === xk
              }),
              onClick: () => {
                Ik(ek)
              },
              children: (0, oe.jsx)(yw, {
                item: ek,
                amount: Ck
              })
            }, ek)
          })) : (0, oe.jsx)("span", {
            className: "SmpMuted",
            children: Kk("smpShop:nothingToList")
          })
        }), ("list" === Pk || !xk) && (0, oe.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, oe.jsx)(ke.c, {
            className: "SmpSearchInput",
            placeholderText: Kk("list" === Pk ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: lk,
            onValueChange: pk,
            blurOnEnter: !0,
            onEnter: () => {
              ee[0] && Ik(ee[0].name)
            }
          }, nk), ee.length > 0 && (0, oe.jsx)("div", {
            className: "SmpPicker",
            children: ee.map((kk => {
              let {
                name: ek
              } = kk;
              return (0, oe.jsx)(pw, {
                title: ek,
                className: dC()("SmpPickerSlot", {
                  SmpPickerSlotOn: ek === xk
                }),
                onClick: () => {
                  Ik(ek)
                },
                children: (0, oe.jsx)(yw, {
                  item: ek
                })
              }, ek)
            }))
          })]
        }), xk && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsxs)("div", {
            className: "SmpPickedName",
            children: [Fk, gk && (0, oe.jsx)(qw, {})]
          }), (0, oe.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, oe.jsxs)("div", {
              className: "SmpField",
              children: [(0, oe.jsxs)("span", {
                children: [Kk("smpShop:quantity"), "list" === Pk && jk && (0, oe.jsx)("small", {
                  children: Kk("smpShop:youHave", {
                    count: Lk
                  })
                })]
              }), (0, oe.jsx)(bw, {
                value: Ak,
                onChange: yk,
                max: zk,
                label: Kk("smpShop:quantity")
              }), (0, oe.jsx)(aw, {
                options: Ce,
                value: Ak,
                onChange: yk,
                ariaLabel: Kk("smpShop:quantity")
              })]
            }), (0, oe.jsxs)("div", {
              className: "SmpField",
              children: [(0, oe.jsx)("span", {
                children: Kk("smpShop:pricePerItem")
              }), (0, oe.jsx)(bw, {
                value: Math.max(1, Uk),
                onChange: sk,
                max: 9999999,
                step: rw,
                label: Kk("smpShop:pricePerItem")
              }), (0, oe.jsx)(aw, {
                options: Xe,
                value: Uk,
                onChange: sk,
                ariaLabel: Kk("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Pk && (0, oe.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, oe.jsxs)("span", {
              children: [Kk("smpShop:youGet"), " ", (0, oe.jsx)(Rw, {
                amount: Math.max(0, tk - Wk),
                exact: !0
              })]
            }), (0, oe.jsx)("small", {
              children: Wk > 0 ? Kk("smpShop:listingFee", {
                fee: Wk.toLocaleString("en-US")
              }) : Kk("smpShop:listingRules")
            })]
          }), (0, oe.jsx)(Nk.n, {
            className: "SmpSubmit",
            disabled: !vk && !mk && !Hk,
            loading: Hk || gk || jk && kk.searching,
            onClick: Ok,
            children: "list" === Pk ? Kk("smpShop:listButton", {
              count: Ak,
              item: Fk
            }) : (0, oe.jsxs)(oe.Fragment, {
              children: [Kk("smpShop:orderButton", {
                count: Ak,
                item: Fk
              }), " ", Uk >= 1 && (0, oe.jsx)(Rw, {
                amount: tk
              })]
            })
          })]
        })]
      })
    }

    function Qi() {
      var kk;
      const {
        t: ek
      } = (0, Vk.D)(), Ck = Bw(), Sk = null === (kk = Ck.shopInfo[Ck.categoryKey]) || void 0 === kk ? void 0 : kk.items, Tk = Ew(Sk, "search"), wk = Ew(Sk, "creator"), ik = Dw(Sk, "enchantedCreator"), Gk = Dw(Sk, "listing"), Yk = Ew(Sk, "empty"), dk = Ci(Tk, Gk.length > 0 || null !== Yk), {
        searched: uk,
        shown: Kk,
        loading: Qk
      } = dk, [Jk, Pk] = (0, Xk.useState)(!1), [xk, ck] = function() {
        const [kk, ek] = (0, ii.b)("smpMarketView", "list");
        return ["grid" === kk ? "grid" : "list", ek]
      }(), Ak = "grid" === xk, yk = (0, Xk.useMemo)((() => Gk.filter((kk => {
        let {
          meta: ek
        } = kk;
        return null !== ek.seller && ek.item === uk
      })).map((kk => {
        let {
          meta: ek
        } = kk;
        return ek.pricePerItem
      })).sort(((kk, ek) => kk - ek))), [Gk, uk]), Uk = (0, Xk.useMemo)((() => {
        const kk = new Set(dk.catalogue.map((kk => {
          let {
            name: ek
          } = kk;
          return ek
        })));
        return function(kk) {
          for (const ek in kk)
            if ("sell" === kk[ek].smp) return Dw(kk[ek].items, "sell").filter((kk => {
              let {
                item: ek
              } = kk;
              return !ek.enchant
            })).map((kk => {
              let {
                meta: ek
              } = kk;
              return {
                item: ek.item,
                quantity: ek.quantity,
                sellPrice: ek.pricePerItem
              }
            }));
          return []
        }(Ck.shopInfo).filter((ek => {
          let {
            item: Ck
          } = ek;
          return kk.has(Ck)
        }))
      }), [Ck.shopInfo, dk.catalogue]);
      return (0, oe.jsx)(Ti, {
        browser: dk,
        className: "SmpMarketTab",
        recentLabel: ek("smpShop:recentlyListed"),
        action: (0, oe.jsx)(Nk.n, {
          className: "SmpSellButton",
          onClick: () => {
            Pk((kk => !kk))
          },
          children: ek("smpShop:sell")
        }),
        above: Jk && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(Ki, {
            mode: "list",
            creator: wk,
            inventory: Uk,
            catalogue: dk.catalogue,
            names: dk.names,
            searching: Qk,
            prices: yk,
            onPickItem: dk.searchFor,
            onClose: () => {
              Pk(!1)
            }
          }), ik.length > 0 && (0, oe.jsx)(Ji, {
            entries: ik
          })]
        }),
        listControls: (0, oe.jsx)(Vi, {
          view: xk,
          onChange: ck
        }),
        summary: Kk && (Gk.length > 0 ? ek(1 === Gk.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Gk.length,
          price: Pw(wi(Gk, "min"))
        }) : ek("smpShop:noOneSelling", {
          item: mw(dk.names, Kk)
        })),
        list: Qk ? (0, oe.jsx)(nw, {
          grid: Ak
        }) : Gk.length > 0 ? (0, oe.jsx)(Yi, {
          entries: Gk,
          view: xk
        }) : Yk ? (0, oe.jsx)(Zw, {
          entry: Yk
        }) : (0, oe.jsx)(nw, {
          count: 3,
          grid: Ak
        })
      })
    }

    function Ji(kk) {
      let {
        entries: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), Sk = Bw(), [Tk, wk] = (0, Xk.useState)({});
      return (0, oe.jsx)("div", {
        className: "SmpList",
        children: ek.map((kk => {
          var ek, Xk, ik;
          let {
            key: Gk,
            item: Vk,
            meta: Yk
          } = kk;
          const dk = null !== (ek = Tk[Gk]) && void 0 !== ek ? ek : 1;
          return (0, oe.jsxs)(lw, {
            className: "SmpRow",
            children: [(0, oe.jsx)(yw, {
              item: Yk.item,
              amount: Yk.quantity,
              tier: null !== (Xk = null === (ik = Vk.enchant) || void 0 === ik ? void 0 : ik.tier) && void 0 !== Xk ? Xk : null
            }), (0, oe.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, oe.jsx)("b", {
                children: (0, oe.jsx)(iw.c, {
                  text: Vk.customTitle
                })
              }), (0, oe.jsx)(Uw, {
                enchant: Vk.enchant
              })]
            }), (0, oe.jsx)(bw, {
              value: dk,
              onChange: kk => {
                wk({
                  ...Tk,
                  [Gk]: kk
                })
              },
              max: 9999999,
              step: rw,
              label: Ck("smpShop:pricePerItem")
            }), (0, oe.jsxs)(Nk.n, {
              loading: Sk.isPending(Gk),
              onClick: () => {
                Sk.act(Gk, String(dk))
              },
              children: [Ck("smpShop:list"), " ", (0, oe.jsx)(Rw, {
                amount: dk
              })]
            })]
          }, Gk)
        }))
      })
    }
    const Pi = (0, Xk.memo)((function(kk) {
      let {
        itemKey: ek,
        item: Ck,
        quantity: Xk,
        pricePerItem: Sk,
        tier: Tk,
        selected: wk,
        onSelect: ik
      } = kk;
      return (0, oe.jsxs)(pw, {
        className: dC()("SmpInventorySlot", {
          SmpInventorySlotOn: wk
        }),
        title: Ck,
        onClick: () => {
          ik(ek)
        },
        children: [(0, oe.jsx)(yw, {
          item: Ck,
          amount: Xk,
          tier: Tk
        }), (0, oe.jsx)(Rw, {
          amount: Sk
        })]
      })
    }));

    function xi() {
      var kk;
      const {
        t: ek
      } = (0, Vk.D)(), Ck = Bw(), Sk = null === (kk = Ck.shopInfo[Ck.categoryKey]) || void 0 === kk ? void 0 : kk.items, Tk = Dw(Sk, "sell"), wk = Ew(Sk, "empty"), [ik, Gk] = (0, Xk.useState)(null), [Yk, dk] = (0, Xk.useState)({}), uk = Tk.find((kk => {
        let {
          key: ek
        } = kk;
        return ek === ik
      }));
      return 0 === Tk.length ? (0, oe.jsx)("div", {
        className: "SmpScreen",
        children: (0, oe.jsx)(fw, {
          title: wk ? (0, oe.jsx)(iw.c, {
            text: wk.item.customTitle
          }) : ek("smpShop:nothingToSell"),
          children: wk && (0, oe.jsx)(iw.c, {
            text: wk.item.description
          })
        })
      }) : (0, oe.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, oe.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Tk.map((kk => {
            var ek, Ck;
            let {
              key: Xk,
              item: Sk,
              meta: Tk
            } = kk;
            return (0, oe.jsx)(Pi, {
              itemKey: Xk,
              item: Tk.item,
              quantity: Tk.quantity,
              pricePerItem: Tk.pricePerItem,
              tier: null !== (ek = null === (Ck = Sk.enchant) || void 0 === Ck ? void 0 : Ck.tier) && void 0 !== ek ? ek : null,
              selected: Xk === ik,
              onSelect: Gk
            }, Xk)
          }))
        }), (0, oe.jsx)(KC.e, {
          level: 3,
          surface: "panel",
          className: dC()("SmpSellBar", {
            SmpSellBarIdle: !uk
          }),
          children: uk ? (0, oe.jsx)(ci, {
            entry: uk,
            choice: Ow(uk.item, Yk[uk.key]),
            onChoose: kk => {
              dk({
                ...Yk,
                [uk.key]: kk
              })
            }
          }) : (0, oe.jsx)("span", {
            className: "SmpMuted",
            children: ek("smpShop:tapToSell")
          })
        })]
      })
    }

    function ci(kk) {
      var ek, Ck, Xk, Sk;
      let {
        entry: Tk,
        choice: wk,
        onChoose: ik
      } = kk;
      const {
        t: Gk
      } = (0, Vk.D)(), Yk = Bw(), {
        key: dk,
        item: uk,
        meta: Kk
      } = Tk, Qk = Ww("dropdown" === (null === (ek = uk.userInput) || void 0 === ek ? void 0 : ek.type) ? uk.userInput.dropdownOptions : []), Jk = null === wk ? 0 : -(0, BT.d)(uk, wk);
      return (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsx)(yw, {
          item: Kk.item,
          amount: Kk.quantity,
          tier: null !== (Ck = null === (Xk = uk.enchant) || void 0 === Xk ? void 0 : Xk.tier) && void 0 !== Ck ? Ck : null
        }), (0, oe.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, oe.jsx)("b", {
            children: (0, oe.jsx)(iw.c, {
              text: null !== (Sk = uk.customTitle) && void 0 !== Sk ? Sk : Kk.item
            })
          }), (0, oe.jsx)(Uw, {
            enchant: uk.enchant
          }), (0, oe.jsx)("small", {
            children: Gk("smpShop:sellEach", {
              count: Kk.quantity
            })
          })]
        }), (0, oe.jsx)(aw, {
          options: Qk.map((kk => {
            let {
              label: ek,
              quantity: Ck,
              isAll: Xk
            } = kk;
            return {
              value: ek,
              label: Xk ? Gk("smpShop:all", {
                count: Ck
              }) : String(Ck)
            }
          })),
          value: wk,
          onChange: ik,
          ariaLabel: Gk("smpShop:quantity")
        }), (0, oe.jsxs)(Nk.n, {
          loading: Yk.isPending(dk),
          disabled: null === wk,
          onClick: () => {
            Yk.act(dk, wk)
          },
          children: [Gk("smpShop:sellButton"), " ", (0, oe.jsx)(Rw, {
            amount: Jk
          })]
        })]
      })
    }
    var Ai = Ck(4213),
      yi = Ck(2959),
      Ui = Ck(2848),
      Ri = Ck(4208);

    function li(kk) {
      let {
        count: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), Xk = (0, Tk.b)().userContext.getPlayerRanks().includes(le.f.rank), Sk = (0, Ui.c)(), wk = Xk ? Ai.n : Ai.h;
      return (0, oe.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Ck(ek > wk ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: ek,
          limit: wk
        }), !Xk && Sk && (0, oe.jsxs)(pw, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, Ri.n)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, oe.jsx)(yi.d, {}), " ", Ck("smpShop:hyperRankUpTo", {
            count: Ai.n
          })]
        })]
      })
    }

    function ni() {
      var kk;
      const {
        t: ek
      } = (0, Vk.D)(), Ck = Bw(), Xk = null === (kk = Ck.shopInfo[Ck.categoryKey]) || void 0 === kk ? void 0 : kk.items, Sk = Dw(Xk, "collect"), Tk = Dw(Xk, "myListing"), wk = (kk, ek) => Ck.isPending(kk) || !1 === ek.canBuy;
      return (0, oe.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, oe.jsx)("h3", {
          className: "SmpSectionTitle",
          children: ek("smpShop:readyToCollect")
        }), Sk.length > 0 ? (0, oe.jsx)("div", {
          className: "SmpList",
          children: Sk.map((kk => {
            var Xk, Sk;
            let {
              key: Tk,
              item: ik,
              meta: Gk
            } = kk;
            return (0, oe.jsxs)(lw, {
              className: "SmpRow",
              children: [(0, oe.jsx)(yw, {
                item: "sold" === Gk.type ? "Gold Coin" : Gk.item,
                amount: "sold" === Gk.type ? 0 : Gk.quantity,
                tier: null !== (Xk = null === (Sk = ik.enchant) || void 0 === Sk ? void 0 : Sk.tier) && void 0 !== Xk ? Xk : null
              }), (0, oe.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, oe.jsx)("b", {
                  children: (0, oe.jsx)(iw.c, {
                    text: ik.customTitle
                  })
                }), (0, oe.jsx)(Uw, {
                  enchant: ik.enchant
                }), (0, oe.jsx)("small", {
                  children: (0, oe.jsx)(iw.c, {
                    text: ik.description
                  })
                })]
              }), (0, oe.jsx)(Nk.i, {
                loading: wk(Tk, ik),
                onClick: () => {
                  Ck.act(Tk)
                },
                children: ek("smpShop:collect")
              })]
            }, Tk)
          }))
        }) : (0, oe.jsx)(fw, {
          title: ek("smpShop:nothingToCollect"),
          children: ek("smpShop:nothingToCollectHint")
        }), (0, oe.jsx)(li, {
          count: Tk.length
        }), Tk.length > 0 ? (0, oe.jsx)("div", {
          className: "SmpList",
          children: Tk.map((kk => {
            var Xk, Sk;
            let {
              key: Tk,
              item: ik,
              meta: Gk
            } = kk;
            return (0, oe.jsxs)(lw, {
              className: "SmpRow",
              children: [(0, oe.jsx)(yw, {
                item: Gk.item,
                amount: Gk.quantity,
                tier: null !== (Xk = null === (Sk = ik.enchant) || void 0 === Sk ? void 0 : Sk.tier) && void 0 !== Xk ? Xk : null
              }), (0, oe.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, oe.jsx)("b", {
                  children: (0, oe.jsx)(iw.c, {
                    text: ik.customTitle
                  })
                }), (0, oe.jsx)(Uw, {
                  enchant: ik.enchant
                }), (0, oe.jsx)("small", {
                  children: ek("smpShop:timeLeft", {
                    time: tw(Gk.expiresAt)
                  })
                })]
              }), (0, oe.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, oe.jsx)(Rw, {
                  amount: Gk.pricePerItem
                }), (0, oe.jsx)("small", {
                  children: ek("smpShop:each")
                })]
              }), (0, oe.jsx)(Nk.S, {
                loading: wk(Tk, ik),
                onClick: () => {
                  Ck.act(Tk)
                },
                children: ek("smpShop:cancel")
              })]
            }, Tk)
          }))
        }) : (0, oe.jsx)(fw, {
          title: ek("smpShop:noActiveListings"),
          children: ek("smpShop:noActiveListingsHint")
        })]
      })
    }

    function fi(kk) {
      let {
        done: ek,
        of: Ck
      } = kk;
      return (0, oe.jsx)("span", {
        className: "SmpProgress",
        children: (0, oe.jsx)("i", {
          style: {
            width: `${Math.min(100,ek/Math.max(1,Ck)*100)}%`
          }
        })
      })
    }

    function Zi(kk) {
      var ek, Ck, Xk;
      let {
        entry: Sk,
        choice: Tk,
        onChoose: wk
      } = kk;
      const {
        t: ik
      } = (0, Vk.D)(), Gk = Bw(), {
        key: Yk,
        item: dk,
        meta: uk
      } = Sk, Kk = "dropdown" === (null === (ek = dk.userInput) || void 0 === ek ? void 0 : ek.type) ? dk.userInput.dropdownOptions : [], Qk = !0 === uk.processing, Jk = null !== uk.creator && (uk.owned > 0 || Qk), Pk = Jk && uk.owned > 0 ? Ww(Kk) : [], xk = null === Tk ? 0 : null !== (Ck = null === (Xk = Pk.find((kk => kk.label === Tk))) || void 0 === Xk ? void 0 : Xk.quantity) && void 0 !== Ck ? Ck : 0;
      return (0, oe.jsxs)(lw, {
        className: "SmpRow SmpOrderRow",
        children: [(0, oe.jsx)(yw, {
          item: uk.item
        }), (0, oe.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, oe.jsx)("b", {
            children: (0, oe.jsx)(iw.c, {
              text: dk.customTitle
            })
          }), (0, oe.jsxs)("small", {
            children: [(0, oe.jsx)(Rw, {
              amount: uk.pricePerItem
            }), " ", ik("smpShop:each"), " \xb7", " ", null === uk.creator ? ik("smpShop:you") : (0, oe.jsx)(iw.c, {
              text: [{
                entityName: uk.creator
              }]
            })]
          }), (0, oe.jsx)(fi, {
            done: uk.delivered,
            of: uk.wanted
          })]
        }), Jk ? (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(aw, {
            options: Pk.map((kk => {
              let {
                label: ek,
                quantity: Ck,
                isAll: Xk
              } = kk;
              return {
                value: ek,
                label: Xk ? ik("smpShop:max", {
                  count: Ck
                }) : String(Ck)
              }
            })),
            value: Tk,
            onChange: wk,
            ariaLabel: ik("smpShop:quantity")
          }), (0, oe.jsxs)(Nk.n, {
            loading: Gk.isPending(Yk) || Qk,
            disabled: null === Tk,
            onClick: () => {
              Gk.act(Yk, Tk)
            },
            children: [ik("smpShop:deliver"), " ", (0, oe.jsx)(Rw, {
              amount: xk * uk.pricePerItem
            })]
          })]
        }) : (0, oe.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === uk.creator ? ik("smpShop:yourOrder") : ik("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function ai() {
      var kk;
      const {
        t: ek
      } = (0, Vk.D)(), Ck = Bw(), Sk = null === (kk = Ck.shopInfo[Ck.categoryKey]) || void 0 === kk ? void 0 : kk.items, Tk = Ew(Sk, "search"), wk = Ew(Sk, "creator"), ik = Dw(Sk, "order"), Gk = Ew(Sk, "empty"), Yk = Ci(Tk, ik.length > 0 || null !== Gk), [dk, uk] = (0, Xk.useState)(!1), [Kk, Qk] = (0, Xk.useState)({});
      return (0, oe.jsx)(Ti, {
        browser: Yk,
        recentLabel: ek("smpShop:recentOrders"),
        action: (0, oe.jsx)(Nk.n, {
          onClick: () => {
            uk((kk => !kk))
          },
          children: ek("smpShop:createOrder")
        }),
        above: dk && (0, oe.jsx)(Ki, {
          mode: "order",
          creator: wk,
          catalogue: Yk.catalogue,
          names: Yk.names,
          searching: Yk.loading,
          prices: [],
          onPickItem: Yk.searchFor,
          onClose: () => {
            uk(!1)
          }
        }),
        onBack: () => {
          uk(!1)
        },
        summary: ik.length > 0 && ek(1 === ik.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: ik.length,
          price: Pw(wi(ik, "max"))
        }),
        list: Yk.loading ? (0, oe.jsx)(nw, {}) : ik.length > 0 ? (0, oe.jsx)(Fw.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: sw,
          observerUpdateDeps: [ik.length],
          children: ik.map((kk => (0, oe.jsx)(Zi, {
            entry: kk,
            choice: Ow(kk.item, Kk[kk.key]),
            onChoose: ek => {
              Qk({
                ...Kk,
                [kk.key]: ek
              })
            }
          }, kk.key)))
        }) : Gk ? (0, oe.jsx)(Zw, {
          entry: Gk
        }) : (0, oe.jsx)(nw, {
          count: 3
        })
      })
    }

    function qi() {
      var kk;
      const {
        t: ek
      } = (0, Vk.D)(), Ck = Bw(), Xk = Dw(null === (kk = Ck.shopInfo[Ck.categoryKey]) || void 0 === kk ? void 0 : kk.items, "myOrder");
      return 0 === Xk.length ? (0, oe.jsx)("div", {
        className: "SmpScreen",
        children: (0, oe.jsx)(fw, {
          title: ek("smpShop:noOrders"),
          children: ek("smpShop:noOrdersHint")
        })
      }) : (0, oe.jsx)("div", {
        className: "SmpScreen",
        children: (0, oe.jsx)("div", {
          className: "SmpList",
          children: Xk.map((kk => {
            let {
              key: Xk,
              item: Sk,
              meta: Tk
            } = kk;
            const wk = Ck.isPending(Xk) || !1 === Sk.canBuy;
            return (0, oe.jsxs)(lw, {
              className: "SmpRow",
              children: [(0, oe.jsx)(yw, {
                item: Tk.item,
                amount: Tk.collectable
              }), (0, oe.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, oe.jsx)("b", {
                  children: (0, oe.jsx)(iw.c, {
                    text: Sk.customTitle
                  })
                }), (0, oe.jsxs)("small", {
                  children: [(0, oe.jsx)(Rw, {
                    amount: Tk.pricePerItem
                  }), " ", ek("smpShop:each"), Tk.collectable > 0 && ` \xb7 ${ek("smpShop:readyCount",{count:Tk.collectable})}`]
                }), (0, oe.jsx)(fi, {
                  done: Tk.delivered,
                  of: Tk.wanted
                })]
              }), Tk.collectable > 0 ? (0, oe.jsx)(Nk.i, {
                loading: wk,
                onClick: () => {
                  Ck.act(Xk)
                },
                children: ek("smpShop:collectCount", {
                  count: Tk.collectable
                })
              }) : (0, oe.jsx)(Nk.S, {
                loading: wk,
                onClick: () => {
                  Ck.act(Xk)
                },
                children: ek("smpShop:cancel")
              })]
            }, Xk)
          }))
        })
      })
    }
    const bi = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      ri = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Mi(kk, ek) {
      let Ck = !1;
      const Xk = {};
      for (const Sk in kk) ek(Sk, kk[Sk]) ? Xk[Sk] = kk[Sk] : Ck = !0;
      return Ck ? Xk : kk
    }

    function ji(kk) {
      var ek, Ck, Sk, Tk;
      const {
        show: wk,
        shopInfo: ik,
        selectedCategoryKey: Gk
      } = kk, {
        t: Yk
      } = (0, Vk.D)(), dk = null !== Gk && void 0 !== Gk ? Gk : "", uk = hw(ik, dk), Kk = null === (ek = ik[dk]) || void 0 === ek ? void 0 : ek.items, Qk = null !== uk, [Jk, Pk] = (0, Xk.useState)({}), [xk, ck] = (0, Xk.useState)([]), [Ak, yk] = (0, Xk.useState)(!1), [Uk, Rk] = (0, Xk.useState)(null), [, lk] = (0, Xk.useState)(0), pk = (0, Xk.useRef)(0), nk = (0, Xk.useRef)({}), fk = (0, Xk.useRef)({
        items: Kk,
        pending: Jk,
        shopInfo: ik,
        active: Qk,
        show: wk,
        canAfford: kk.canAfford,
        buy: kk.buy
      });
      fk.current = {
        items: Kk,
        pending: Jk,
        shopInfo: ik,
        active: Qk,
        show: wk,
        canAfford: kk.canAfford,
        buy: kk.buy
      };
      const Zk = (0, Xk.useCallback)((kk => {
        pk.current++;
        const ek = pk.current;
        ck((Ck => [{
          id: ek,
          text: kk
        }, ...Ck].slice(0, 8))), Rk(ek)
      }), []);
      (0, Xk.useEffect)((() => {
        if (null === Uk) return;
        const kk = setTimeout((() => {
          Rk(null)
        }), Qw.c);
        return () => {
          clearTimeout(kk)
        }
      }), [Uk]), (0, Xk.useEffect)((() => {
        const ek = kk.message;
        if (!ek) return;
        const {
          shopInfo: Ck,
          active: Xk,
          items: Sk
        } = fk.current, Tk = null !== ek.categoryKey ? null !== hw(Ck, ek.categoryKey) : Xk;
        (Tk || Xk) && Zk(ek.text), Tk && Pk((kk => Mi(kk, (kk => {
          var ek, Ck;
          return !bi.has(null === Sk || void 0 === Sk || null === (ek = Sk[kk]) || void 0 === ek || null === (Ck = ek.smp) || void 0 === Ck ? void 0 : Ck.kind)
        }))))
      }), [kk.message, Zk]), (0, Xk.useEffect)((() => {
        Pk((kk => Mi(kk, ((kk, ek) => gw(null === Kk || void 0 === Kk ? void 0 : Kk[kk]) === ek.snapshot))))
      }), [ik, Kk]);
      const ak = Object.keys(Jk).length > 0;
      (0, Xk.useEffect)((() => {
        if (!ak) return;
        const kk = setInterval((() => {
          const {
            pending: kk,
            items: ek,
            show: Ck
          } = fk.current;
          if (!Ck) return;
          lk((kk => kk + 1));
          const Xk = Date.now(),
            Sk = Object.keys(kk).filter((Ck => Xk - kk[Ck].at >= 12e3 && gw(null === ek || void 0 === ek ? void 0 : ek[Ck]) === kk[Ck].snapshot));
          if (0 === Sk.length) return;
          const Tk = Sk.some((Ck => {
            var Xk, Sk;
            return "search" !== (null === ek || void 0 === ek || null === (Xk = ek[Ck]) || void 0 === Xk || null === (Sk = Xk.smp) || void 0 === Sk ? void 0 : Sk.kind) || kk[Ck].resend
          }));
          for (const wk of Sk) nk.current[wk] = Xk;
          Pk((kk => Mi(kk, (kk => !Sk.includes(kk))))), Tk && Zk(Yk("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(kk)
        }
      }), [ak]), (0, Xk.useEffect)((() => {
        Pk({})
      }), [dk]), (0, Xk.useEffect)((() => {
        wk || yk(!1)
      }), [wk]);
      const qk = (0, Xk.useCallback)((function(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Xk,
            pending: Sk,
            canAfford: Tk,
            buy: wk
          } = fk.current, ik = null === Xk || void 0 === Xk ? void 0 : Xk[kk];
          if (!ik || kk in Sk || !1 === ik.canBuy) return !1;
          if (!Tk(ik, (0, BT.d)(ik, ek))) return !1;
          wk(kk, ik, ek);
          const Gk = {
            snapshot: gw(ik),
            at: Date.now(),
            resend: Ck
          };
          return fk.current.pending = {
            ...fk.current.pending,
            [kk]: Gk
          }, Pk((ek => ({
            ...ek,
            [kk]: Gk
          }))), !0
        }), []),
        bk = (0, Xk.useMemo)((() => ({
          shopInfo: ik,
          categoryKey: dk,
          canAfford: kk.canAfford,
          isPending: kk => kk in Jk,
          gaveUpAt: kk => {
            var ek;
            return null !== (ek = nk.current[kk]) && void 0 !== ek ? ek : 0
          },
          act: qk,
          notify: Zk
        })), [ik, dk, kk.canAfford, Jk, qk, Zk]),
        rk = Math.min(...Object.values(Jk).map((kk => kk.at))),
        Mk = ak && Date.now() - rk > 1500,
        jk = xk.length > 1,
        Lk = null !== (Ck = null === (Sk = ik[dk]) || void 0 === Sk ? void 0 : Sk.customTitle) && void 0 !== Ck ? Ck : dk,
        zk = null === (Tk = ik[dk]) || void 0 === Tk ? void 0 : Tk.description;
      let hk = null;
      return "market" === uk ? hk = (0, oe.jsx)(Qi, {}) : "sell" === uk ? hk = (0, oe.jsx)(xi, {}) : "collect" === uk ? hk = (0, oe.jsx)(ni, {}) : "orders" === uk ? hk = (0, oe.jsx)(ai, {}) : "myOrders" === uk && (hk = (0, oe.jsx)(qi, {})), (0, oe.jsx)(Nw.Provider, {
        value: bk,
        children: (0, oe.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Qk,
          children: (0, oe.jsxs)("div", {
            className: "SmpShop",
            children: [(0, oe.jsx)("header", {
              className: "SmpHeader",
              children: (0, oe.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, oe.jsxs)("h2", {
                  children: [uk && (0, oe.jsx)(Bk.c, {
                    name: ri[uk]
                  }), Yk(Lk)]
                }), zk && (0, oe.jsx)("p", {
                  children: (0, oe.jsx)(iw.c, {
                    text: zk
                  })
                })]
              })
            }), (0, oe.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: wk && hk
            }), (0, oe.jsxs)("button", {
              type: "button",
              className: dC()("SmpStatus", {
                SmpStatusWaiting: ak,
                SmpStatusFresh: !ak && null !== Uk,
                SmpStatusHasHistory: jk
              }),
              "aria-live": "polite",
              "aria-expanded": jk ? Ak : void 0,
              onClick: () => {
                jk && yk((kk => !kk))
              },
              children: [ak ? (0, oe.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, oe.jsx)(qw, {}), Yk(Mk ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : xk[0] ? (0, oe.jsx)("span", {
                className: "SmpStatusText",
                children: (0, oe.jsx)(iw.c, {
                  text: xk[0].text
                })
              }, xk[0].id) : (0, oe.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Yk("smpShop:ready")
              }), jk && (0, oe.jsx)("small", {
                children: Yk("smpShop:recentMessages", {
                  count: xk.length
                })
              })]
            }), Ak && jk && (0, oe.jsx)(KC.e, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: xk.map((kk => (0, oe.jsx)("div", {
                children: (0, oe.jsx)(iw.c, {
                  text: kk.text
                })
              }, kk.id)))
            })]
          })
        })
      })
    }
    var Li = Ck(2792),
      zi = Ck(10690);
    const Di = "\x1floadout";

    function Ei(kk) {
      const ek = [];
      for (const Ck in kk) {
        const Xk = kk[Ck].loadout;
        Xk && ek.push({
          categoryKey: Ck,
          config: Xk
        })
      }
      return ek.sort(((kk, ek) => si(kk.config) - si(ek.config)))
    }

    function si(kk) {
      return "gun" === kk.slot ? 0 : kk.tier
    }

    function Ii(kk) {
      const ek = [];
      for (const Ck of (0, Qw.m)(kk)) kk[Ck].loadout ? ek.includes(Di) || ek.push(Di) : ek.push(Ck);
      return ek
    }

    function ti(kk, ek) {
      const Ck = [];
      for (const Xk in kk) {
        const Sk = kk[Xk].loadout;
        (null === Sk || void 0 === Sk ? void 0 : Sk.kind) === ek && Ck.push({
          key: Xk,
          item: kk[Xk],
          meta: Sk
        })
      }
      return Ck.sort(((kk, ek) => {
        const Ck = Hi(kk.meta) - Hi(ek.meta);
        return 0 !== Ck ? Ck : kk.meta.free !== ek.meta.free ? kk.meta.free ? -1 : 1 : kk.key.localeCompare(ek.key)
      }))
    }
    const Wi = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Hi(kk) {
      return "gun" === kk.kind ? Wi.indexOf(kk.gunClass) : 0
    }
    const vi = ["damage", "fireRate", "accuracy"];

    function mi(kk, ek) {
      var Ck, Xk, Sk;
      const Tk = zi.c[kk];
      if (!Tk) return null;
      const wk = {
        ...Tk,
        ...ek
      };
      return {
        damage: wk.damage * (null !== (Ck = wk.shotPelletCount) && void 0 !== Ck ? Ck : 1),
        fireRate: Oi(wk.fireRate, null !== (Xk = wk.burstCount) && void 0 !== Xk ? Xk : 1, null !== (Sk = wk.burstDelay) && void 0 !== Sk ? Sk : 0),
        accuracy: -(wk.altInaccuracyStanding + wk.altInaccuracyFromShot),
        clipSize: wk.clipSize
      }
    }

    function Oi(kk, ek, Ck) {
      return 6e4 * ek / (6e4 / kk + (ek - 1) * Ck)
    }

    function gi(kk, ek, Ck, Xk) {
      if ("accuracy" !== kk) return Ck <= 0 ? 1 : ek / Ck;
      const Sk = Math.sqrt(-Xk) - Math.sqrt(-Ck);
      return Sk <= 0 ? 1 : 1 - (Math.sqrt(-ek) - Math.sqrt(-Ck)) / Sk * .94
    }

    function Ni(kk) {
      let {
        iconName: ek
      } = kk;
      return Yk.gameBridge.lookup("isItemName", ek) ? (0, oe.jsx)(Cw.d, {
        itemName: ek,
        amount: 1
      }) : (0, oe.jsx)(Bk.c, {
        name: ek,
        className: "2x"
      })
    }

    function Bi(kk) {
      let {
        currency: ek,
        className: Ck,
        iconRef: Xk
      } = kk;
      return (0, oe.jsx)("span", {
        ref: Xk,
        className: Ck,
        style: {
          color: ek.iconColour
        },
        children: (0, oe.jsx)(Ni, {
          iconName: ek.icon
        })
      })
    }
    const Fi = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function kG(kk) {
      let {
        entry: ek,
        stats: Ck,
        bars: Xk,
        compared: Sk,
        buy: Tk,
        canAfford: wk,
        currency: ik
      } = kk;
      const {
        t: Gk
      } = (0, Vk.D)(), {
        meta: Yk
      } = ek;
      return (0, oe.jsxs)("div", {
        className: dC()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Yk.equipped,
          LoadoutCardLocked: !Yk.unlocked
        }),
        children: [!Yk.unlocked && (0, oe.jsx)(Bk.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, oe.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, oe.jsx)(Cw.d, {
            itemName: Yk.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, oe.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, oe.jsx)("b", {
            children: ek.key
          }), (0, oe.jsxs)("small", {
            children: [Gk(Fi[Yk.gunClass]), Ck && (0, oe.jsxs)(oe.Fragment, {
              children: [" \xb7 ", Gk("loadoutShop:rounds", {
                count: Ck.clipSize
              })]
            })]
          })]
        }), Ck && Xk && (0, oe.jsx)("div", {
          className: "LoadoutStats",
          children: vi.map((kk => {
            const ek = Sk ? function(kk, ek) {
              const Ck = Math.max(Math.abs(kk), Math.abs(ek), 1);
              return Math.abs(kk - ek) / Ck < .05 ? null : kk > ek ? "better" : "worse"
            }(Ck[kk], Sk[kk]) : null;
            return (0, oe.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, oe.jsx)("span", {
                children: Gk(`loadoutShop:${kk}`)
              }), (0, oe.jsx)("div", {
                className: "LoadoutBar",
                children: (0, oe.jsx)("i", {
                  className: dC()({
                    LoadoutBarBetter: "better" === ek,
                    LoadoutBarWorse: "worse" === ek
                  }),
                  style: {
                    width: 100 * Xk[kk] + "%"
                  }
                })
              })]
            }, kk)
          }))
        }), (0, oe.jsx)(CG, {
          entry: ek,
          buy: Tk,
          canAfford: wk,
          currency: ik
        })]
      })
    }

    function eG(kk) {
      let {
        entry: ek,
        buy: Ck,
        canAfford: Xk,
        currency: Sk
      } = kk;
      const {
        meta: Tk
      } = ek;
      return (0, oe.jsxs)("div", {
        className: dC()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Tk.equipped,
          LoadoutCardLocked: !Tk.unlocked
        }),
        children: [!Tk.unlocked && (0, oe.jsx)(Bk.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, oe.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, oe.jsx)(Bk.c, {
            name: Tk.icon
          })
        }), (0, oe.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, oe.jsx)("b", {
            children: ek.key
          }), (0, oe.jsx)("small", {
            children: Tk.description
          })]
        }), (0, oe.jsx)(CG, {
          entry: ek,
          buy: Ck,
          canAfford: Xk,
          currency: Sk
        })]
      })
    }

    function CG(kk) {
      let {
        entry: ek,
        buy: Ck,
        canAfford: Xk,
        currency: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Vk.D)(), {
        meta: wk,
        item: ik
      } = ek, Gk = () => {
        Ck(ek.key, ik)
      };
      return (0, oe.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [wk.equipped && (0, oe.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, oe.jsx)(Bk.c, {
            name: "check"
          }), Tk("loadoutShop:equipped")]
        }), wk.unlocked && !wk.equipped && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)("span", {
            className: "LoadoutCardState",
            children: wk.free ? Tk("loadoutShop:free") : Tk("loadoutShop:owned")
          }), (0, oe.jsx)(Nk.d, {
            className: "LoadoutCardButton",
            disabled: !Xk,
            onClick: Gk,
            children: Tk("loadoutShop:equip")
          })]
        }), !wk.unlocked && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsxs)("span", {
            className: dC()("LoadoutPrice", {
              LoadoutPriceShort: !Xk
            }),
            children: [Sk && (0, oe.jsx)(Bi, {
              currency: Sk,
              className: "LoadoutPriceIcon"
            }), ik.cost]
          }), (0, oe.jsx)(Nk.i, {
            className: "LoadoutCardButton",
            disabled: !Xk,
            onClick: Gk,
            children: Tk("loadoutShop:unlock")
          })]
        })]
      })
    }

    function XG(kk) {
      let {
        shopInfo: ek,
        selectedCategoryKey: Ck,
        selectCategory: Sk,
        buy: Tk,
        canAfford: wk,
        currencyAmounts: ik
      } = kk;
      const {
        t: Gk
      } = (0, Vk.D)(), Yk = Ei(ek), {
        loadout: dk,
        items: uk
      } = ek[Ck], Kk = kk => wk(kk, (0, BT.d)(kk, null)), Qk = {
        buy: (kk, ek) => {
          Kk(ek) && Tk(kk, ek)
        },
        affordable: Kk,
        currencyAmounts: ik
      };
      return (0, oe.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, oe.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, oe.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, oe.jsx)("h2", {
              children: Gk("loadoutShop:title")
            }), (0, oe.jsx)("p", {
              children: Gk("loadoutShop:subtitle")
            })]
          }), (0, oe.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Yk.map((kk => {
              var Tk, wk;
              const {
                config: Gk
              } = kk;
              return (0, oe.jsxs)(Xk.Fragment, {
                children: ["perk" === Gk.slot && (0, oe.jsx)(oG, {
                  points: Gk.points,
                  reached: (null !== (Tk = null === ik || void 0 === ik || null === (wk = ik[Gk.pointsCurrency]) || void 0 === wk ? void 0 : wk.amount) && void 0 !== Tk ? Tk : 0) >= Gk.points
                }), (0, oe.jsx)(TG, {
                  slot: kk,
                  items: ek[kk.categoryKey].items,
                  selected: kk.categoryKey === Ck,
                  onClick: () => {
                    Sk(kk.categoryKey)
                  }
                })]
              }, kk.categoryKey)
            }))
          }), (0, oe.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === dk || void 0 === dk ? void 0 : dk.slot) && (0, oe.jsx)(iG, {
              items: uk,
              ...Qk
            }), "perk" === (null === dk || void 0 === dk ? void 0 : dk.slot) && (0, oe.jsxs)(oe.Fragment, {
              children: [(0, oe.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Gk("loadoutShop:tierPicker", {
                  tier: dk.tier,
                  points: dk.points
                })
              }), (0, oe.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: ti(uk, "perk").map((kk => (0, oe.jsx)(eG, {
                  entry: kk,
                  buy: Qk.buy,
                  canAfford: Kk(kk.item),
                  currency: SG(ik, kk.item)
                }, kk.key)))
              })]
            })]
          })]
        })
      })
    }

    function SG(kk, ek) {
      return ek.currency ? null === kk || void 0 === kk ? void 0 : kk[ek.currency] : void 0
    }

    function oG(kk) {
      let {
        points: ek,
        reached: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return (0, oe.jsxs)("div", {
        className: dC()("LoadoutStep", {
          LoadoutStepReached: Ck
        }),
        title: Xk("loadoutShop:pointsTooltip", {
          points: ek
        }),
        children: [(0, oe.jsx)(Bk.c, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, oe.jsxs)("span", {
          children: [Ck && (0, oe.jsx)(Bk.c, {
            name: "check"
          }), Xk("loadoutShop:points", {
            points: ek
          })]
        })]
      })
    }

    function TG(kk) {
      let {
        slot: ek,
        items: Ck,
        selected: Xk,
        onClick: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Vk.D)(), {
        config: wk
      } = ek, ik = "gun" === wk.slot ? wG(ti(Ck, "gun")) : wG(ti(Ck, "perk")), Gk = "gun" === wk.slot ? Tk("loadoutShop:gun") : Tk("loadoutShop:tier", {
        tier: wk.tier
      });
      return (0, oe.jsxs)("button", {
        type: "button",
        className: dC()("LoadoutSlot", {
          LoadoutSlotSelected: Xk,
          LoadoutSlotEmpty: !ik
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Xk ? "true" : void 0,
        "aria-pressed": Xk,
        onClick: Sk,
        children: [(0, oe.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === ik || void 0 === ik ? void 0 : ik.meta.kind) && (0, oe.jsx)(Cw.d, {
            itemName: ik.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === ik || void 0 === ik ? void 0 : ik.meta.kind) && (0, oe.jsx)(Bk.c, {
            name: ik.meta.icon
          }), !ik && (0, oe.jsx)(Bk.c, {
            name: "plus"
          })]
        }), (0, oe.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, oe.jsx)("small", {
            children: Gk
          }), (0, oe.jsx)("b", {
            children: ik ? ik.key : Tk("gun" === wk.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function wG(kk) {
      var ek;
      return null !== (ek = kk.find((kk => kk.meta.equipped))) && void 0 !== ek ? ek : null
    }

    function iG(kk) {
      let {
        items: ek,
        buy: Ck,
        affordable: Xk,
        currencyAmounts: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Vk.D)(), wk = ti(ek, "gun"), ik = wG(wk), Gk = {};
      for (const {
          meta: Vk
        }
        of wk) {
        const kk = Li.c.get(`${Vk.gun}GunStats`),
          ek = mi(Vk.gun, kk);
        ek && (Gk[Vk.gun] = ek)
      }
      const Yk = function(kk) {
          const ek = {},
            Ck = {};
          for (const Sk of vi) {
            ek[Sk] = -1 / 0, Ck[Sk] = 1 / 0;
            for (const Xk in kk) ek[Sk] = Math.max(ek[Sk], kk[Xk][Sk]), Ck[Sk] = Math.min(Ck[Sk], kk[Xk][Sk])
          }
          const Xk = {};
          for (const Sk in kk) {
            Xk[Sk] = {};
            for (const Tk of vi) Xk[Sk][Tk] = Math.max(.06, gi(Tk, kk[Sk][Tk], ek[Tk], Ck[Tk]))
          }
          return Xk
        }(Gk),
        dk = ik ? Gk[ik.meta.gun] : void 0,
        [uk, Kk] = Tk("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, oe.jsxs)(oe.Fragment, {
        children: [ik && (0, oe.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [uk, (0, oe.jsx)("b", {
            className: "LoadoutGold",
            children: ik.key
          }), Kk]
        }), (0, oe.jsx)("div", {
          className: "LoadoutGunGrid",
          children: wk.map((kk => (0, oe.jsx)(kG, {
            entry: kk,
            stats: Gk[kk.meta.gun],
            bars: Yk[kk.meta.gun],
            compared: kk.meta.equipped ? void 0 : dk,
            buy: Ck,
            canAfford: Xk(kk.item),
            currency: SG(Sk, kk.item)
          }, kk.key)))
        })]
      })
    }
    var GG = Ck(2501),
      VG = Ck(2388);
    const YG = (0, Xk.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var dG = Ck(6745),
      uG = Ck(40132);

    function KG(kk, ek, Ck) {
      const Xk = kk.filter((kk => kk !== ek));
      return Xk.splice(Ck, 0, ek), Xk
    }

    function QG(kk, ek) {
      return kk.length === ek.length && kk.every(((kk, Ck) => kk === ek[Ck]))
    }
    var JG = Ck(40145);

    function PG(kk) {
      let {
        count: ek,
        max: Ck,
        canReset: Sk,
        onReset: Tk,
        onDone: wk
      } = kk;
      const {
        t: ik
      } = (0, Vk.D)(), [Gk, Yk] = (0, Xk.useState)(!1);
      return (0, Xk.useEffect)((() => {
        if (!Gk) return;
        const kk = window.setTimeout((() => {
          Yk(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(kk)
        }
      }), [Gk]), (0, oe.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, oe.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: ik("bedwarsShop:editing")
        }), (0, oe.jsxs)(KC.e, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: dC()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: ek >= Ck
          }),
          title: ik("bedwarsShop:pinnedCount", {
            pinned: ek,
            max: Ck
          }),
          children: [(0, oe.jsx)(Bk.c, {
            name: "thumbs-up"
          }), ek, "/", Ck]
        }), (0, oe.jsxs)(KC.e, {
          level: 3,
          surface: "raised",
          interactive: Sk,
          as: "button",
          type: "button",
          className: dC()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Gk
          }),
          disabled: !Sk,
          "aria-label": ik("bedwarsShop:resetQuickBuy"),
          title: ik("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Gk ? (Yk(!1), Tk()) : Yk(!0)
          },
          children: [(0, oe.jsx)(Bk.c, {
            name: "rotate-left"
          }), Gk && ik("bedwarsShop:resetConfirm")]
        }), (0, oe.jsxs)(KC.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: wk,
          children: [(0, oe.jsx)(Bk.c, {
            name: "check"
          }), ik("bedwarsShop:done")]
        })]
      })
    }
    var xG = Ck(40147),
      cG = Ck(2036);

    function AG(kk) {
      let {
        item: ek,
        state: Ck,
        currency: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Vk.D)();
      if ((0, uG.v)(Ck)) {
        var Tk;
        const kk = null === (Tk = ek.bedwars) || void 0 === Tk ? void 0 : Tk.tiers,
          Xk = void 0 !== kk && kk.owned >= kk.total;
        return (0, oe.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, oe.jsx)(Bk.c, {
            name: "done" === Ck ? "check" : "xmark"
          }), Xk && Sk("bedwarsShop:max"), !Xk && ek.buyButtonText && (0, oe.jsx)(iw.c, {
            text: ek.buyButtonText
          })]
        })
      }
      return (0, oe.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Xk && (0, oe.jsx)(Bi, {
          currency: Xk,
          className: "BedwarsTilePriceIcon"
        }), (0, oe.jsx)("b", {
          children: (0, BT.d)(ek, null)
        }), "short" === Ck && (0, oe.jsx)(Bk.c, {
          name: "lock"
        })]
      })
    }

    function yG(kk) {
      let {
        paid: ek,
        price: Ck
      } = kk;
      return (0, oe.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, oe.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * ek / Ck + "%"
          }
        }), (0, oe.jsxs)("b", {
          children: [ek, "/", Ck]
        })]
      })
    }

    function UG(kk) {
      var ek;
      let {
        item: Ck
      } = kk;
      return (0, oe.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, oe.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Ck.image && (0, oe.jsx)(Sw, {
            item: Ck
          }), (null !== (ek = Ck.amount) && void 0 !== ek ? ek : 0) > 1 && (0, oe.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Ck.amount
          })]
        })
      })
    }

    function RG(kk) {
      var ek, Ck, Sk, Tk, wk, ik;
      let {
        itemKey: Gk,
        keyCode: Yk,
        touch: dk,
        item: uk,
        state: Kk,
        currency: Qk,
        waiting: Jk,
        actions: Pk
      } = kk;
      const {
        t: xk
      } = (0, Vk.D)(), ck = (0, Xk.useRef)(null), Ak = (0, Xk.useRef)({
        itemKey: Gk,
        state: Kk,
        actions: Pk
      });
      Ak.current = {
        itemKey: Gk,
        state: Kk,
        actions: Pk
      };
      const yk = (0, Xk.useRef)(null),
        Uk = (0, Xk.useRef)(0),
        Rk = (0, Xk.useRef)(0),
        lk = (0, Xk.useRef)(null),
        pk = (0, Xk.useRef)(!1),
        nk = !0 === (null === (ek = uk.bedwars) || void 0 === ek ? void 0 : ek.stackable),
        fk = null === (Ck = uk.bedwars) || void 0 === Ck ? void 0 : Ck.board,
        Zk = () => {
          var kk, ek;
          window.clearTimeout(Uk.current), window.clearInterval(Rk.current), null === (kk = lk.current) || void 0 === kk || kk.abort(), lk.current = null, yk.current = null, null === (ek = ck.current) || void 0 === ek || ek.classList.remove("BedwarsTileHolding")
        };
      (0, Xk.useEffect)((() => Zk), []);
      const ak = (0, uG.v)(Kk);
      return (0, oe.jsxs)(KC.e, {
        as: "button",
        level: 3,
        interactive: !ak,
        ref: ck,
        type: "button",
        className: dC()("BedwarsTile", `BedwarsTile-${Kk}`),
        "data-key-code": null !== Yk && void 0 !== Yk ? Yk : void 0,
        "aria-disabled": ak || void 0,
        "data-pad-repeat": null !== (Sk = (0, dw.b)(uk)) && void 0 !== Sk ? Sk : void 0,
        "data-pad-repeat-wait": Jk || void 0,
        onPointerDown: kk => {
          if (kk.button > 0 || (0, Yw.s)(kk.nativeEvent)) return;
          Zk(), pk.current = !1, yk.current = {
            x: kk.clientX,
            y: kk.clientY
          };
          const ek = "mouse" !== kk.pointerType;
          Uk.current = window.setTimeout((() => {
            (kk => {
              const ek = ck.current;
              if (!yk.current || !ek) return;
              const Ck = nk && "buy" === Ak.current.state;
              if ((Ck || kk) && (pk.current = !0, (0, xw.s)(), kk && Ak.current.actions.showTip(Ak.current.itemKey, ek), Ck && Ak.current.actions.attempt(Ak.current.itemKey, ek, !1))) {
                ek.classList.add("BedwarsTileHolding");
                const kk = new AbortController;
                window.addEventListener("pointerdown", Zk, {
                  capture: !0,
                  signal: kk.signal
                }), window.addEventListener("blur", Zk, {
                  signal: kk.signal
                }), document.addEventListener("visibilitychange", Zk, {
                  signal: kk.signal
                }), lk.current = kk;
                let Ck = 0;
                Rk.current = window.setInterval((() => {
                  (++Ck > 16 || !Ak.current.actions.attempt(Ak.current.itemKey, ek, !0)) && Zk()
                }), 250)
              }
            })(ek)
          }), 380)
        },
        onPointerMove: kk => {
          const ek = yk.current;
          !ek || pk.current || (0, cG.d)(ek, kk) || window.clearTimeout(Uk.current)
        },
        onPointerUp: Zk,
        onPointerCancel: Zk,
        onPointerLeave: kk => {
          Zk(), "mouse" === kk.pointerType && Pk.showTip(null, null)
        },
        onPointerEnter: kk => {
          "mouse" === kk.pointerType && ck.current && Pk.showTip(Gk, ck.current)
        },
        onContextMenu: kk => {
          kk.preventDefault()
        },
        onClick: kk => {
          const ek = pk.current && kk.detail > 0;
          kk.detail > 0 && (pk.current = !1), ek || ck.current && Pk.attempt(Gk, ck.current, !1)
        },
        children: [(Yk || dk || uk.badge) && (0, oe.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Yk && (0, oe.jsx)(OS.c, {
            keyCode: Yk,
            padHidesKey: !0
          }), dk && (0, oe.jsx)(KC.e, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "data-click-sound": "off",
            "aria-hidden": "true",
            onPointerDown: kk => {
              kk.stopPropagation()
            },
            onClick: kk => {
              kk.stopPropagation(), Pk.showTip(Gk, ck.current)
            },
            children: (0, oe.jsx)(Bk.c, {
              name: "circle-info"
            })
          }), uk.badge && (0, oe.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, oe.jsx)(iw.c, {
              text: uk.badge.text
            })
          })]
        }), (null === (Tk = uk.bedwars) || void 0 === Tk ? void 0 : Tk.tiers) && (0, oe.jsx)(xG.d, {
          owned: uk.bedwars.tiers.owned,
          total: uk.bedwars.tiers.total
        }), (0, oe.jsx)(UG, {
          item: uk
        }), (0, oe.jsxs)("span", {
          className: "BedwarsTileName",
          children: [fk && xk(`bedwarsShop:${fk}`), !fk && (0, oe.jsx)(iw.c, {
            text: null !== (wk = uk.customTitle) && void 0 !== wk ? wk : Gk
          })]
        }), fk && (0, oe.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, oe.jsx)(iw.c, {
            text: uk.description
          })
        }), (null === (ik = uk.bedwars) || void 0 === ik ? void 0 : ik.chipIn) && (0, oe.jsx)(yG, {
          paid: uk.bedwars.chipIn.paid,
          price: uk.bedwars.chipIn.price
        }), (0, oe.jsx)(AG, {
          item: uk,
          state: Kk,
          currency: Qk
        })]
      })
    }

    function lG(kk) {
      kk.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function pG(kk) {
      var ek, Ck;
      let {
        itemKey: Xk,
        item: Sk,
        className: Tk,
        corner: wk,
        extra: ik,
        bar: Gk,
        ...Vk
      } = kk;
      return (0, oe.jsxs)(KC.e, {
        as: "button",
        level: 3,
        type: "button",
        className: dC()("BedwarsTile", "BedwarsEditTile", Tk),
        onContextMenu: kk => {
          kk.preventDefault()
        },
        ...Vk,
        children: [(0, oe.jsx)("span", {
          className: "BedwarsTileCorner",
          children: wk
        }), ik, (null === (ek = Sk.bedwars) || void 0 === ek ? void 0 : ek.tiers) && (0, oe.jsx)(xG.d, {
          owned: Sk.bedwars.tiers.owned,
          total: Sk.bedwars.tiers.total
        }), (0, oe.jsx)(UG, {
          item: Sk
        }), (0, oe.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, oe.jsx)(iw.c, {
            text: null !== (Ck = Sk.customTitle) && void 0 !== Ck ? Ck : Xk
          })
        }), Gk]
      })
    }

    function nG(kk) {
      let {
        shopInfo: ek,
        categoryKey: Ck,
        editable: Sk,
        draft: Tk,
        setDraft: wk,
        touch: ik,
        tileStateOf: Gk,
        currencyOf: Yk,
        keyCodes: dk
      } = kk;
      const {
        t: uk
      } = (0, Vk.D)(), Kk = Sk.maxPins, [Qk, Jk] = (0, Xk.useState)(null), Pk = null !== Qk && Tk.includes(Qk) ? Qk : null, xk = function(kk) {
        const [ek, Ck] = (0, Xk.useState)(null), Sk = (0, Xk.useRef)(null), Tk = (0, Xk.useRef)(null), wk = (0, Xk.useRef)(!1), ik = (0, Xk.useRef)(kk);
        return ik.current = kk, (0, Xk.useEffect)((() => () => {
          var kk;
          null === (kk = Tk.current) || void 0 === kk || kk.abort()
        }), []), {
          dragging: ek,
          ghostRef: Sk,
          onPointerDown: (kk, ek) => {
            var Xk;
            if (wk.current = !1, ek.button > 0 || (0, Yw.s)(ek.nativeEvent)) return;
            null === (Xk = Tk.current) || void 0 === Xk || Xk.abort();
            const Gk = new AbortController;
            Tk.current = Gk;
            const Vk = {
                x: ek.clientX,
                y: ek.clientY
              },
              Yk = ek.pointerId;
            let dk = !1;
            window.addEventListener("pointermove", (ek => {
              if (ek.pointerId !== Yk || !dk && (0, cG.d)(Vk, ek)) return;
              dk || (dk = !0, (0, xw.s)(), Ck({
                pin: kk,
                x: ek.clientX,
                y: ek.clientY
              }));
              const Xk = Sk.current;
              Xk && (Xk.style.left = `${ek.clientX}px`, Xk.style.top = `${ek.clientY}px`), ik.current(kk, ek.clientX, ek.clientY)
            }), {
              signal: Gk.signal
            });
            const uk = kk => {
              kk.pointerId === Yk && (Gk.abort(), dk && (wk.current = !0, Ck(null)))
            };
            window.addEventListener("pointerup", uk, {
              signal: Gk.signal
            }), window.addEventListener("pointercancel", uk, {
              signal: Gk.signal
            })
          },
          endsDrag: () => {
            const kk = wk.current;
            return wk.current = !1, kk
          }
        }
      }(((kk, ek, Ck) => {
        var Xk;
        const Sk = null === (Xk = document.elementFromPoint(ek, Ck)) || void 0 === Xk ? void 0 : Xk.closest("[data-qb-slot]"),
          ik = Sk ? Math.min(Number(Sk.dataset.qbSlot), Tk.length - 1) : -1; - 1 !== ik && Tk[ik] !== kk && wk(KG(Tk, kk, ik))
      })), ck = ek[Ck].items;
      if (Ck !== Sk.categoryKey) return (0, oe.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, uG.B)(ck).map((kk => {
          var ek;
          const Ck = ck[kk],
            Xk = null === (ek = Ck.bedwars) || void 0 === ek ? void 0 : ek.pin,
            Sk = void 0 !== Xk && Tk.includes(Xk);
          return (0, oe.jsx)(pG, {
            itemKey: kk,
            item: Ck,
            className: dC()({
              BedwarsEditTilePinned: Sk,
              BedwarsEditTileOff: void 0 === Xk || !Sk && Tk.length >= Kk
            }),
            "aria-disabled": void 0 === Xk || void 0,
            "aria-pressed": Sk,
            corner: null,
            bar: (0, oe.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, oe.jsx)(Bk.c, {
                name: Sk ? "check" : "plus"
              }), uk(Sk ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: kk => {
              const ek = void 0 === Xk ? null : function(kk, ek, Ck) {
                return kk.includes(ek) ? kk.filter((kk => kk !== ek)) : kk.length < Ck ? [...kk, ek] : null
              }(Tk, Xk, Kk);
              ek ? wk(ek) : lG(kk.currentTarget)
            }
          }, kk)
        }))
      });
      const Ak = function(kk) {
          const ek = new Map;
          for (const {
              categoryKey: Xk,
              tab: Sk
            }
            of(0, uG.g)(kk)) {
            if (null === Sk || "quickBuy" === Sk) continue;
            const Tk = kk[Xk].items;
            for (const kk in Tk) {
              var Ck;
              const Sk = null === (Ck = Tk[kk].bedwars) || void 0 === Ck ? void 0 : Ck.pin;
              void 0 === Sk || ek.has(Sk) || ek.set(Sk, {
                categoryKey: Xk,
                itemKey: kk
              })
            }
          }
          return ek
        }(ek),
        yk = Tk.flatMap((kk => {
          const Ck = Ak.get(kk);
          return Ck ? [{
            pin: kk,
            ...Ck,
            item: ek[Ck.categoryKey].items[Ck.itemKey]
          }] : []
        })),
        Uk = function(kk) {
          return (0, uG.B)(kk).filter((ek => {
            var Ck;
            return void 0 === (null === (Ck = kk[ek].bedwars) || void 0 === Ck ? void 0 : Ck.pin)
          }))
        }(ck),
        Rk = Math.max(0, Kk - yk.length),
        lk = xk.dragging && Ak.get(xk.dragging.pin),
        pk = kk => {
          null !== Pk && wk(KG(Tk, Pk, Math.min(kk, Tk.length - 1))), Jk(null)
        };
      return (0, oe.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [yk.map(((kk, ek) => {
          var Ck, Xk;
          let {
            pin: Sk,
            itemKey: Vk,
            item: Kk
          } = kk;
          const Qk = ik ? null : null !== (Ck = dk[ek]) && void 0 !== Ck ? Ck : null;
          return (0, oe.jsx)(pG, {
            itemKey: Vk,
            item: Kk,
            className: dC()("BedwarsEditTileMovable", `BedwarsTile-${Gk(Kk)}`, {
              BedwarsEditTileSelected: Pk === Sk,
              BedwarsEditTileDragging: (null === (Xk = xk.dragging) || void 0 === Xk ? void 0 : Xk.pin) === Sk
            }),
            "data-qb-slot": ek,
            "data-pad-key": `quickBuy-${Sk}`,
            "aria-pressed": Pk === Sk,
            corner: (0, oe.jsxs)(oe.Fragment, {
              children: [Qk && (0, oe.jsx)(OS.c, {
                keyCode: Qk,
                padHidesKey: !0
              }), ik && (0, oe.jsx)(Bk.c, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, oe.jsx)(KC.e, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "data-click-sound": "on",
              "aria-label": uk("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: kk => {
                kk.stopPropagation()
              },
              onClick: kk => {
                kk.stopPropagation(), Jk(null), wk(Tk.filter((kk => kk !== Sk)))
              },
              children: (0, oe.jsx)(Bk.c, {
                name: "xmark"
              })
            }),
            bar: (0, oe.jsx)(AG, {
              item: Kk,
              state: Gk(Kk),
              currency: Yk(Kk)
            }),
            onPointerDown: kk => {
              xk.onPointerDown(Sk, kk)
            },
            onClick: () => {
              xk.endsDrag() || (null === Pk || Pk === Sk ? Jk(Pk === Sk ? null : Sk) : pk(ek))
            }
          }, Sk)
        })), Uk.map(((kk, ek) => {
          var Ck;
          const Xk = ck[kk],
            Sk = ik ? null : null !== (Ck = dk[yk.length + ek]) && void 0 !== Ck ? Ck : null;
          return (0, oe.jsx)(pG, {
            itemKey: kk,
            item: Xk,
            className: dC()("BedwarsEditTileLocked", `BedwarsTile-${Gk(Xk)}`),
            "data-qb-slot": yk.length + ek,
            title: uk("bedwarsShop:luckyLocked"),
            corner: (0, oe.jsxs)(oe.Fragment, {
              children: [Sk && (0, oe.jsx)(OS.c, {
                keyCode: Sk,
                padHidesKey: !0
              }), Xk.badge && (0, oe.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, oe.jsx)(iw.c, {
                  text: Xk.badge.text
                })
              })]
            }),
            extra: (0, oe.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, oe.jsx)(Bk.c, {
                name: "lock"
              })
            }),
            bar: (0, oe.jsx)(AG, {
              item: Xk,
              state: Gk(Xk),
              currency: Yk(Xk)
            }),
            onClick: kk => {
              null === Pk ? lG(kk.currentTarget) : pk(Tk.length - 1)
            }
          }, kk)
        })), Array.from({
          length: Rk
        }, ((kk, ek) => (0, oe.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": yk.length + Uk.length + ek,
          children: (0, oe.jsx)(Bk.c, {
            name: "plus"
          })
        }, ek))), xk.dragging && lk && (0, oe.jsx)("span", {
          ref: xk.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: xk.dragging.x,
            top: xk.dragging.y
          },
          children: (0, oe.jsx)(Sw, {
            item: ek[lk.categoryKey].items[lk.itemKey]
          })
        })]
      })
    }
    var fG = Ck(2794);
    const ZG = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      aG = new Map([
        [fG.k, "shield-halved"],
        [fG.n, "gavel"],
        [fG.o, "hammer"]
      ]);

    function qG(kk) {
      let {
        tabs: ek,
        labels: Ck,
        named: Xk,
        selectedCategoryKey: Sk,
        selectCategory: Tk,
        traderDot: wk,
        disabled: ik,
        editKey: Gk,
        manageLobby: Yk
      } = kk;
      const {
        t: dk
      } = (0, Vk.D)();
      return (0, oe.jsxs)("nav", {
        className: dC()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: Xk
        }),
        "data-pad-tabs": "2",
        children: [ek.map(((kk, ek) => {
          var Gk;
          const {
            categoryKey: Vk,
            tab: Yk
          } = kk, dk = Vk === Sk, uk = Ck[ek], Kk = ik(kk);
          return (0, oe.jsxs)(KC.e, {
            level: 3,
            surface: "raised",
            interactive: !Kk,
            as: "button",
            type: "button",
            className: dC()("BedwarsShopTab", {
              BedwarsShopTabSelected: dk
            }),
            "aria-label": Xk ? void 0 : uk,
            title: Xk ? void 0 : uk,
            "aria-pressed": dk,
            disabled: Kk,
            "data-pad-tab": !0,
            "data-pad-selected": dk ? "true" : void 0,
            "data-pad-default-focus": dk && (0, dw.d)(Vk) || void 0,
            onClick: () => {
              Tk(Vk)
            },
            children: [(0, oe.jsx)(Bk.c, {
              name: null === Yk ? null !== (Gk = aG.get(Vk)) && void 0 !== Gk ? Gk : "list" : ZG[Yk]
            }), Xk && (0, oe.jsx)("span", {
              className: "BedwarsShopTabName",
              children: uk
            }), (0, uG.w)(Yk) && !dk && wk && (0, oe.jsx)(Tw.b, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Vk)
        })), Gk && (0, oe.jsx)(KC.e, {
          level: 3,
          surface: "raised",
          interactive: !Gk.disabled,
          as: "button",
          type: "button",
          className: dC()("BedwarsShopTab", {
            "BedwarsShopTabSelected BedwarsShopTabDone": Gk.editing
          }),
          "aria-label": dk(Gk.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: dk(Gk.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Gk.editing,
          disabled: Gk.disabled,
          onClick: Gk.toggle,
          children: (0, oe.jsx)(Bk.c, {
            name: Gk.editing ? "check" : "pen"
          })
        }), Yk && (0, oe.jsx)(KC.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": dk("lobbyManageEntry:manageLobby"),
          title: dk("lobbyManageEntry:manageLobby"),
          onClick: Yk,
          "data-pad-destructive": !0,
          children: (0, oe.jsx)(Bk.c, {
            name: "users-gear"
          })
        })]
      })
    }

    function bG(kk) {
      var ek;
      const Ck = function(kk) {
          var ek;
          const Ck = (0, uG.g)(kk).find((kk => {
              let {
                tab: ek
              } = kk;
              return "quickBuy" === ek
            })),
            Xk = Ck && (null === (ek = kk[Ck.categoryKey].bedwars) || void 0 === ek ? void 0 : ek.quickBuy);
          return Ck && Xk ? {
            categoryKey: Ck.categoryKey,
            ...Xk
          } : null
        }(kk),
        [Sk, Tk] = (0, Xk.useState)(null),
        wk = (0, Xk.useRef)(Sk);
      wk.current = Sk;
      const ik = null === Ck || void 0 === Ck ? void 0 : Ck.pins,
        Gk = (0, Xk.useRef)(ik);
      Gk.current = ik;
      const [Vk, dk] = (0, Xk.useState)(null), uk = () => {
        var kk;
        const ek = wk.current;
        if (!ek) return null;
        const Ck = null !== (kk = Gk.current) && void 0 !== kk ? kk : ek.from;
        return QG(ek.pins, ek.from) || QG(ek.pins, Ck) ? null : (Yk.gameBridge.send("saveBedwarsQuickBuy", {
          pins: ek.pins
        }), Ck)
      }, Kk = () => {
        const kk = uk();
        kk && dk(kk), Tk(null)
      }, Qk = null !== Ck;
      (0, Xk.useEffect)((() => {
        !Qk && wk.current && Kk()
      }), [Qk]), (0, Xk.useEffect)((() => () => {
        uk()
      }), []);
      const Jk = null !== Vk && void 0 !== ik && QG(ik, Vk);
      return Vk && !Jk && dk(null), {
        editable: Ck,
        saving: Jk,
        draft: null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.pins) && void 0 !== ek ? ek : null,
        setDraft: kk => {
          Tk((ek => ek && {
            from: ek.from,
            pins: kk
          }))
        },
        start: () => {
          Ck && Tk({
            from: Ck.pins,
            pins: [...Ck.pins]
          })
        },
        finish: Kk
      }
    }

    function rG(kk) {
      let {
        scrollerRef: ek
      } = kk;
      const Ck = (0, Xk.useRef)(null),
        Sk = (0, Xk.useRef)(null);
      (0, Xk.useEffect)((() => {
        const kk = ek.current,
          Xk = Ck.current,
          Tk = Sk.current;
        if (!kk || !Xk || !Tk) return;
        const wk = () => {
          const ek = kk.clientHeight / Math.max(1, kk.scrollHeight);
          Xk.classList.toggle("BedwarsShopScrollbarIdle", kk.scrollHeight - kk.clientHeight <= 1);
          const Ck = Math.max(28, Math.round(Xk.clientHeight * Math.min(1, ek))),
            Sk = Math.max(1, kk.scrollHeight - kk.clientHeight);
          Tk.style.height = `${Ck}px`, Tk.style.transform = `translateY(${Math.round((Xk.clientHeight-Ck)*kk.scrollTop/Sk)}px)`
        };
        wk(), kk.addEventListener("scroll", wk, {
          passive: !0
        });
        const ik = new ResizeObserver(wk);
        return ik.observe(kk), kk.firstElementChild && ik.observe(kk.firstElementChild), () => {
          kk.removeEventListener("scroll", wk), ik.disconnect()
        }
      }), [ek]);
      return (0, oe.jsx)("div", {
        ref: Ck,
        className: "BedwarsShopScrollbar",
        onPointerDown: kk => {
          const Ck = ek.current,
            Xk = Sk.current;
          if (!Ck || !Xk || kk.target !== kk.currentTarget) return;
          const Tk = kk.clientY < Xk.getBoundingClientRect().top;
          Ck.scrollBy({
            top: (Tk ? -1 : 1) * Ck.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, oe.jsx)(KC.e, {
          level: 2,
          surface: "control",
          ref: Sk,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: kk => {
            const Xk = ek.current,
              Tk = Ck.current,
              wk = Sk.current;
            if (!Xk || !Tk || !wk) return;
            kk.preventDefault(), kk.stopPropagation(), wk.setPointerCapture(kk.pointerId);
            const ik = kk.clientY,
              Gk = Xk.scrollTop,
              Vk = (Xk.scrollHeight - Xk.clientHeight) / Math.max(1, Tk.clientHeight - wk.offsetHeight),
              Yk = kk => {
                Xk.scrollTop = Gk + (kk.clientY - ik) * Vk
              },
              dk = () => {
                wk.removeEventListener("pointermove", Yk), wk.removeEventListener("pointerup", dk), wk.removeEventListener("pointercancel", dk)
              };
            wk.addEventListener("pointermove", Yk), wk.addEventListener("pointerup", dk), wk.addEventListener("pointercancel", dk)
          }
        })
      })
    }
    var MG = Ck(10777),
      jG = Ck(5256),
      LG = Ck(40149);

    function zG(kk) {
      let {
        currencyAmounts: ek,
        fx: Ck,
        onFxEnd: Xk
      } = kk;
      return (0, oe.jsx)("div", {
        className: "BedwarsShopWallet",
        children: ek && hG(Object.keys(ek)).map((kk => {
          const Sk = ek[kk];
          return Sk.hidden ? null : (0, oe.jsx)(DG, {
            currency: kk,
            info: Sk,
            fx: Ck.filter((ek => ek.currency === kk)),
            onFxEnd: Xk
          }, kk)
        }))
      })
    }

    function hG(kk) {
      const ek = kk => {
        const ek = LG.b.indexOf(kk);
        return -1 === ek ? LG.b.length : ek
      };
      return [...kk].sort(((kk, Ck) => ek(kk) - ek(Ck)))
    }

    function DG(kk) {
      var ek;
      let {
        currency: Ck,
        info: Sk,
        fx: Tk,
        onFxEnd: wk
      } = kk;
      const ik = (0, Xk.useRef)(null),
        Gk = (0, Xk.useRef)(null);
      (0, jG.j)(Ck, Gk);
      const Vk = (0, jG.k)(Ck, Sk.amount),
        Yk = null === (ek = Tk.findLast((kk => null === kk.amount))) || void 0 === ek ? void 0 : ek.id;
      return (0, Xk.useEffect)((() => {
        var kk;
        void 0 !== Yk && (null === (kk = ik.current) || void 0 === kk || kk.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [Yk]), (0, oe.jsxs)(KC.e, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: ik,
        className: dC()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Vk
        }),
        title: Ck,
        children: [(0, oe.jsx)(Bi, {
          currency: Sk,
          className: "BedwarsShopChipIcon",
          iconRef: Gk
        }), (0, oe.jsx)("b", {
          children: (0, MG.e)(Vk, 4)
        }), Tk.map((kk => (0, oe.jsx)("i", {
          className: null === kk.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            wk(kk.id)
          },
          children: null !== kk.amount && `-${kk.amount}`
        }, kk.id)))]
      })
    }
    const EG = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const sG = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let IG = !1;

    function tG() {
      return !IG
    }
    const WG = ["upgrades", "luckyUpgrades"],
      HG = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function vG(kk) {
      var ek, Ck, Sk;
      const {
        shopInfo: Tk,
        selectedCategoryKey: wk,
        selectCategory: ik,
        canAfford: Gk,
        currencyAmounts: Yk,
        awaitingPurchase: dk,
        message: uk,
        renderCategoryRows: Qk,
        manageLobby: Jk
      } = kk, {
        t: Pk
      } = (0, Vk.D)(), {
        isTouchScreen: xk
      } = (0, Kk.r)(["isTouchScreen"]), ck = !0 === (null === (ek = (0, JG.h)()) || void 0 === ek ? void 0 : ek.goldDot), Ak = (0, Xk.useContext)(YG), yk = (0, vX.m)(uG.e), Uk = (0, uG.c)(Tk, yk), Rk = (0, uG.y)(Tk, Uk), lk = (0, uG.K)(Tk, Uk, yk), pk = (0, Xk.useRef)(null), nk = (0, Xk.useRef)(null), fk = (0, Xk.useRef)(null), Zk = (0, Xk.useRef)(0), [ak, qk] = (0, Xk.useState)(null), [bk, rk] = (0, Xk.useState)([]), [Mk, jk] = (0, Xk.useState)([]), Lk = bG(Tk), zk = Lk.draft, hk = (0, uG.g)(Tk), Dk = (0, Xk.useRef)(null), Ek = hk.map((kk => {
        var ek;
        let {
          categoryKey: Ck,
          tab: Xk
        } = kk;
        return Pk(null === Xk ? null !== (ek = Tk[Ck].customTitle) && void 0 !== ek ? ek : Ck : `bedwarsShop:${Xk}`)
      })), sk = [...Ek, Jk && "manageLobby", Lk.editable && "editQuickBuy", zk && "editing"].join(), Ik = function(kk, ek) {
        const [Ck, Sk] = (0, Xk.useState)(""), [Tk, wk] = (0, Xk.useState)("measureIcons"), ik = (0, Xk.useRef)(0), [Gk, Vk] = (0, Xk.useState)(""), Yk = `${Ck}|${ek}`, dk = (0, Xk.useRef)(null);
        return (0, Xk.useLayoutEffect)((() => {
          const ek = kk.current;
          if (!ek) return;
          const Ck = new ResizeObserver((() => {
            var kk, Ck;
            const Xk = ek.querySelector(EG);
            Sk(`${ek.offsetWidth}:${null!==(kk=null===Xk||void 0===Xk?void 0:Xk.offsetWidth)&&void 0!==kk?kk:0}x${null!==(Ck=null===Xk||void 0===Xk?void 0:Xk.offsetHeight)&&void 0!==Ck?Ck:0}`)
          }));
          return Ck.observe(ek), dk.current = Ck, () => {
            Ck.disconnect(), dk.current = null
          }
        }), [kk]), (0, Xk.useLayoutEffect)((() => {
          var ek;
          const Ck = dk.current,
            Xk = null === (ek = kk.current) || void 0 === ek ? void 0 : ek.querySelector(EG);
          if (Ck && Xk) return Ck.observe(Xk), () => {
            Ck.unobserve(Xk)
          }
        }), [kk, ek]), (0, Xk.useLayoutEffect)((() => {
          wk("measureIcons")
        }), [Ck, ek]), (0, Xk.useLayoutEffect)((() => {
          const ek = kk.current;
          if (ek && 0 !== ek.offsetWidth)
            if ("measureIcons" === Tk) ik.current = ek.offsetHeight, wk("measureNames");
            else if ("measureNames" === Tk) {
            Vk(Yk);
            const kk = ek.querySelector(".BedwarsShopTabs"),
              Ck = ek.getBoundingClientRect().right - parseFloat(getComputedStyle(ek).paddingRight),
              Xk = ek.scrollWidth > ek.clientWidth + 1 || null !== kk && kk.getBoundingClientRect().right > Ck + 1;
            wk(ek.offsetHeight > ik.current || Xk ? "icons" : "names")
          }
        }), [Tk, Ck, kk, Yk]), {
          named: "names" === Tk || "measureNames" === Tk,
          settled: ("names" === Tk || "icons" === Tk) && Gk === Yk
        }
      }(Dk, sk), tk = function(kk, ek, Ck, Sk, Tk) {
        const [wk, ik] = (0, Xk.useState)(""), [Gk, Vk] = (0, Xk.useState)(!1);
        return (0, Xk.useLayoutEffect)((() => {
          const ek = kk.current;
          if (!ek) return;
          const Ck = new ResizeObserver((() => {
            ik(`${ek.offsetWidth}x${ek.offsetHeight}`)
          }));
          return Ck.observe(ek), () => {
            Ck.disconnect()
          }
        }), [kk]), (0, Xk.useLayoutEffect)((() => {
          Vk(!1)
        }), [wk, Sk]), (0, Xk.useLayoutEffect)((() => {
          const kk = ek.current,
            Xk = Ck.current;
          !Gk && Tk && kk && Xk && kk.offsetHeight > 0 && Xk.offsetHeight > kk.offsetHeight + 1 && Vk(!0)
        }), [ek, Ck, Gk, Tk, wk, Sk]), Gk
      }(pk, nk, fk, `${lk}|${sk}`, Ik.settled), Wk = null === (Ck = hk.find((kk => kk.categoryKey === wk))) || void 0 === Ck ? void 0 : Ck.tab, Hk = (0, uG.u)(null !== Wk && void 0 !== Wk ? Wk : null), vk = Tk[wk].items, mk = (0, uG.k)(vk), Ok = (0, uG.B)(vk), gk = (0, uG.H)(Tk, wk, yk), Nk = kk => Gk(kk, (0, BT.d)(kk, null)), Bk = kk => kk.currency ? null === Yk || void 0 === Yk ? void 0 : Yk[kk.currency] : void 0, Fk = (0, Xk.useRef)({
        props: kk,
        items: vk,
        selectedTab: Wk
      });
      Fk.current = {
        props: kk,
        items: vk,
        selectedTab: Wk
      }, (0, Xk.useEffect)((() => {
        var kk;
        null === (kk = nk.current) || void 0 === kk || kk.scrollTo({
          top: 0
        }), qk(null)
      }), [wk]), (0, dG.d)((kk => !xk && HG.includes(kk.code) && !kk.ctrlKey && !kk.altKey && !kk.metaKey && !(0, GG.isTypingInInput)()), (kk => {
        if (kk.stopPropagation(), !kk.repeat) {
          var ek;
          const Ck = null === (ek = nk.current) || void 0 === ek ? void 0 : ek.querySelector(`.BedwarsTile[data-key-code="${kk.code}"]`);
          (0, VG.g)((() => {
            null === Ck || void 0 === Ck || Ck.click()
          }))
        }
      }));
      const ke = kk => {
          rk((ek => [...ek, kk]))
        },
        ee = {
          attempt: (kk, ek, Ck) => {
            const {
              props: Xk,
              items: Sk,
              selectedTab: Tk
            } = Fk.current, wk = Sk[kk];
            if (!wk) return !1;
            if (Ck && Xk.awaitingPurchase) return !0;
            const ik = (0, BT.d)(wk, null),
              Gk = (0, uG.E)(wk, Xk.canAfford(wk, ik));
            if ("buy" !== Gk) return ek.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === Gk && wk.currency && ke({
              id: Zk.current++,
              currency: wk.currency,
              amount: null
            }), !1;
            Xk.buy(kk, wk), ek.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), wk.currency && ik > 0 && ke({
              id: Zk.current++,
              currency: wk.currency,
              amount: ik
            });
            const Vk = ek.querySelector(".BedwarsTileArtBox");
            if (Vk && Tk && !WG.includes(Tk)) {
              const kk = Vk.getBoundingClientRect(),
                ek = {
                  id: Zk.current++,
                  item: wk,
                  left: kk.left,
                  top: kk.top,
                  size: kk.width,
                  drop: window.innerHeight - kk.top
                };
              jk((kk => [...kk, ek]))
            }
            return !0
          },
          showTip: (kk, ek) => {
            if (null === kk || null === ek) return void qk(null);
            const Ck = ek.getBoundingClientRect();
            qk({
              itemKey: kk,
              left: Ck.left + Ck.width / 2,
              top: Ck.top,
              bottom: Ck.bottom
            })
          }
        },
        Ce = (kk, ek, Ck) => {
          var Xk;
          const Sk = vk[ek];
          return (0, oe.jsx)(RG, {
            itemKey: ek,
            keyCode: null !== (Xk = HG[Ck]) && void 0 !== Xk ? Xk : null,
            touch: xk,
            item: Sk,
            state: (0, uG.E)(Sk, Nk(Sk)),
            currency: Bk(Sk),
            waiting: dk,
            actions: ee
          }, kk)
        },
        Xe = Lk.editable,
        Se = Xe && {
          editing: null !== zk,
          disabled: Lk.saving,
          toggle: () => {
            null === zk ? Lk.start() : Lk.finish(), ik(Xe.categoryKey)
          }
        },
        Te = ak ? vk[ak.itemKey] : void 0;
      ! function(kk, ek) {
        const Ck = (0, Xk.useRef)(kk);
        Ck.current = kk, (0, Xk.useEffect)((() => {
          const kk = () => {
            IG = Ck.current, ek(null)
          };
          return window.addEventListener("pointerdown", kk, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", kk, {
              capture: !0
            }), IG = !1
          }
        }), [ek])
      }(void 0 !== Te, qk);
      const we = {
        "--bwRows": Rk,
        "--bwCols": Uk.columns,
        "--bwTileMinW": `${Uk.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, oe.jsxs)("div", {
        ref: pk,
        className: dC()("BedwarsShopHost", {
          BedwarsShopTouch: xk,
          BedwarsShopScrolls: tk,
          BedwarsShopFullTiles: Uk.fullTiles
        }),
        style: we,
        children: [(0, oe.jsxs)(KC.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: dC()("BedwarsShop", {
            BedwarsShopEditing: zk
          }),
          children: [(0, oe.jsxs)("header", {
            ref: Dk,
            className: "BedwarsShopHead",
            children: [(0, oe.jsx)(qG, {
              tabs: hk,
              labels: Ek,
              named: Ik.named,
              selectedCategoryKey: wk,
              selectCategory: ik,
              traderDot: ck,
              disabled: kk => {
                let {
                  categoryKey: ek,
                  tab: Ck
                } = kk;
                return null !== zk && ! function(kk, ek) {
                  return "quickBuy" === kk || Object.values(ek).some((kk => {
                    var ek;
                    return void 0 !== (null === (ek = kk.bedwars) || void 0 === ek ? void 0 : ek.pin)
                  }))
                }(Ck, Tk[ek].items)
              },
              editKey: Se,
              manageLobby: Jk
            }), zk && Xe && Se && (0, oe.jsx)(PG, {
              count: zk.length,
              max: Xe.maxPins,
              canReset: !QG(zk, Xe.defaults),
              onReset: () => {
                Lk.setDraft([...Xe.defaults])
              },
              onDone: Se.toggle
            }), !zk && (0, oe.jsx)(zG, {
              currencyAmounts: Yk,
              fx: bk,
              onFxEnd: kk => {
                rk((ek => ek.filter((ek => ek.id !== kk))))
              }
            }), (0, oe.jsx)("div", {
              ref: Ak,
              className: "BedwarsShopClose"
            })]
          }), (0, oe.jsxs)(KC.e, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": lk
            },
            children: [(0, oe.jsx)("div", {
              ref: fk,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, oe.jsx)("div", {
              ref: nk,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                qk(null)
              },
              children: (0, oe.jsxs)("div", {
                className: dC()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, uG.r)(vk)
                }),
                children: [Hk && (0, oe.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Qk()
                }), mk.length > 0 && (0, oe.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": mk.length
                  },
                  children: mk.map(((kk, ek) => {
                    let {
                      stat: Ck,
                      itemKey: Xk
                    } = kk;
                    return Ce(Ck, Xk, ek)
                  }))
                }), zk && Xe && !Hk && (0, oe.jsx)(nG, {
                  shopInfo: Tk,
                  categoryKey: wk,
                  editable: Xe,
                  draft: zk,
                  setDraft: Lk.setDraft,
                  touch: xk,
                  tileStateOf: kk => (0, uG.E)(kk, Nk(kk)),
                  currencyOf: Bk,
                  keyCodes: HG
                }, wk), !zk && !Hk && (0, oe.jsx)("div", {
                  className: dC()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== gk
                  }),
                  style: null === gk ? void 0 : {
                    "--bwGridRows": gk
                  },
                  children: Ok.map(((kk, ek) => Ce(kk, kk, mk.length + ek)))
                })]
              })
            }), (0, oe.jsx)(rG, {
              scrollerRef: nk
            })]
          }), uk]
        }), ak && Te && (0, oe.jsxs)(KC.e, {
          level: 3,
          surface: "page",
          className: dC()("BedwarsShopTip", {
            BedwarsShopTipBelow: ak.top < 120
          }),
          style: {
            "--bwTipX": `${ak.left}px`,
            top: ak.top < 120 ? ak.bottom : ak.top
          },
          children: [(0, oe.jsx)("b", {
            children: (0, oe.jsx)(iw.c, {
              text: null !== (Sk = Te.customTitle) && void 0 !== Sk ? Sk : ak.itemKey
            })
          }), (0, oe.jsx)(iw.c, {
            text: Te.description
          })]
        }), Mk.map((kk => (0, oe.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: kk.left,
            top: kk.top,
            width: kk.size,
            height: kk.size,
            "--bwDrop": `${kk.drop}px`
          },
          onAnimationEnd: () => {
            jk((ek => ek.filter((ek => ek.id !== kk.id))))
          },
          children: kk.item.image && (0, oe.jsx)(Sw, {
            item: kk.item
          })
        }, kk.id)))]
      })
    }

    function mG(kk) {
      let {
        currency: ek,
        info: Ck,
        smaller: Sk,
        show: Tk
      } = kk;
      const wk = (0, Xk.useRef)(null);
      (0, jG.j)(ek, wk, Tk);
      const ik = (0, jG.k)(ek, Ck.amount);
      return (0, oe.jsxs)("div", {
        className: dC()("ShopCurrencyDiv", {
          SmallText: Sk
        }),
        children: [(0, oe.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, oe.jsx)("div", {
            ref: wk,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Ck.iconColour
            },
            children: (0, oe.jsx)(Ni, {
              iconName: Ck.icon
            })
          }), "\xa0", (0, MG.e)(ik, 6)]
        }), void 0 !== Ck.subtext && Ck.subtext.length > 0 && (0, oe.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, oe.jsx)(iw.c, {
            text: Ck.subtext
          })
        })]
      })
    }
    class OG {
      constructor(kk) {
        this.info = kk
      }
      static fromShopInfo(kk) {
        const ek = {};
        for (const Ck in kk) {
          const Xk = !0 === kk[Ck].redDot && !0 !== kk[Ck].forceRemoveRedDot;
          ek[Ck] = {
            redDot: Xk,
            items: {}
          };
          for (const Sk in kk[Ck].items) {
            const Xk = kk[Ck].items[Sk],
              Tk = !0 === Xk.redDot && !0 !== Xk.forceRemoveRedDot;
            ek[Ck].items[Sk] = {
              redDot: Tk
            }
          }
        }
        return new OG(ek)
      }
      anyCategoryHasRedDots() {
        for (const kk in this.info)
          if (this.categoryHasRedDot(kk)) return !0;
        return !1
      }
      doesCategoryExist(kk) {
        return !(0, ck.L)(this.info[kk])
      }
      categoryHasRedDot(kk) {
        return !0 === this.info[kk].redDot
      }
      updateCategoryRedDot(kk, ek) {
        this.info[kk].redDot = ek
      }
      doesItemExist(kk, ek) {
        return this.doesCategoryExist(kk) && !(0, ck.L)(this.info[kk].items[ek])
      }
      itemHasRedDot(kk, ek) {
        return !0 === this.info[kk].items[ek].redDot
      }
      updateItemRedDot(kk, ek, Ck) {
        this.info[kk].items[ek].redDot = Ck
      }
      shallowCopy() {
        return new OG(this.info)
      }
    }

    function gG(kk, ek) {
      return `${kk}\x1f${ek}`
    }

    function NG(kk, ek, Ck) {
      const Xk = OG.fromShopInfo(kk);
      for (const ik in kk) {
        var Sk;
        if (Ck.doesCategoryExist(ik)) {
          (null === (Sk = ek[ik]) || void 0 === Sk ? void 0 : Sk.redDot) === kk[ik].redDot && Xk.updateCategoryRedDot(ik, Ck.categoryHasRedDot(ik));
          for (const Sk in kk[ik].items) {
            var Tk, wk;
            Ck.doesItemExist(ik, Sk) && ((null === (Tk = ek[ik]) || void 0 === Tk || null === (wk = Tk.items[Sk]) || void 0 === wk ? void 0 : wk.redDot) === kk[ik].items[Sk].redDot && Xk.updateItemRedDot(ik, Sk, Ck.itemHasRedDot(ik, Sk)))
          }
        }
      }
      return Xk
    }

    function BG(kk, ek, Ck, Xk, Sk) {
      if (null !== ek && !Xk) return ek;
      if (null === Ck || !kk[Ck] || Sk && !Xk) {
        const ek = (0, uG.o)(kk);
        return ek.length > 0 ? ek[0] : null
      }
      return Ck
    }

    function FG(kk, ek, Ck) {
      if ((0, ck.L)(kk) || 0 === Object.keys(kk).length) return {
        shopInfo: {},
        redDotInfo: OG.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Xk,
        autoSelectCategory: Sk
      } = function(kk) {
        const ek = Ak.siteUsedData[Ak.siteUsed].adConfig.showRewardedAds,
          Ck = {};
        let Xk = null;
        for (const Sk in kk) {
          const Tk = kk[Sk],
            wk = {};
          let ik = !1;
          for (const kk in Tk.items) {
            const Ck = Tk.items[kk];
            (0, BT.m)(Ck, ek) && (wk[kk] = Ck, ik = !0)
          }
          ik && (Ck[Sk] = {
            ...Tk,
            items: wk
          }, !0 === Tk.autoSelectCategory && (Xk = Sk))
        }
        return {
          shopInfo: Ck,
          autoSelectCategory: Xk
        }
      }(kk);
      return {
        shopInfo: Xk,
        redDotInfo: NG(Xk, ek.shopInfo, ek.redDotInfo),
        selectedCategoryKey: BG(Xk, Sk, ek.selectedCategoryKey, Ck, (0, uG.t)(Xk) && !(0, uG.t)(ek.shopInfo))
      }
    }

    function kV(kk, ek, Ck, Xk, Sk) {
      const Tk = {},
        wk = (kk, ek, wk, ik) => {
          var Gk, Vk;
          const Yk = gG(kk, ek),
            dk = null !== (Gk = Ck[Yk]) && void 0 !== Gk ? Gk : Ck[ek];
          if (null !== (Vk = ik.userInput) && void 0 !== Vk && Vk.type) switch (ik.userInput.type) {
            case "dropdown": {
              var uk;
              const kk = !dk || !ik.userInput.dropdownOptions.some((kk => (0, BT.h)(kk) === dk)),
                ek = ik.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === wk || void 0 === wk || null === (uk = wk.userInput) || void 0 === uk ? void 0 : uk.type) || JSON.stringify(wk.userInput.dropdownOptions) !== JSON.stringify(ik.userInput.dropdownOptions)),
                Ck = ik.userInput,
                Xk = !(0, ck.L)(Ck.initialValue) && Ck.dropdownOptions.some((kk => (0, BT.h)(kk) === Ck.initialValue));
              var Kk;
              if (kk || ek)
                if (Xk) Tk[Yk] = null !== (Kk = ik.userInput.initialValue) && void 0 !== Kk ? Kk : null;
                else ik.userInput.dropdownOptions.length > 0 ? Tk[Yk] = (0, BT.h)(ik.userInput.dropdownOptions[0]) : Tk[Yk] = null;
              else Tk[Yk] = dk;
              return
            }
            case "text":
            case "number":
              var Qk, Jk, Pk;
              if ((null === wk || void 0 === wk ? void 0 : wk.userInput) !== ik.userInput) Tk[Yk] = null !== (Qk = null !== (Jk = ik.userInput.initialValue) && void 0 !== Jk ? Jk : dk) && void 0 !== Qk ? Qk : "";
              else Tk[Yk] = null !== (Pk = null !== dk && void 0 !== dk ? dk : ik.userInput.initialValue) && void 0 !== Pk ? Pk : "";
              return;
            case "color":
              var xk, Ak, yk;
              if ((null === wk || void 0 === wk ? void 0 : wk.userInput) !== ik.userInput) Tk[Yk] = null !== (xk = null !== (Ak = ik.userInput.initialValue) && void 0 !== Ak ? Ak : dk) && void 0 !== xk ? xk : "#000000";
              else Tk[Yk] = null !== (yk = null !== dk && void 0 !== dk ? dk : ik.userInput.initialValue) && void 0 !== yk ? yk : "#000000";
              return;
            case "player": {
              const kk = (0, BT.k)(Xk, Sk, ik.userInput);
              return void(dk && kk.includes(dk) ? Tk[Yk] = dk : Tk[Yk] = kk.length > 0 ? kk[0] : null)
            }
          }
        };
      for (const Gk in kk)
        for (const Ck in kk[Gk].items) {
          var ik;
          const Xk = kk[Gk].items[Ck];
          wk(Gk, Ck, null === (ik = ek[Gk]) || void 0 === ik ? void 0 : ik.items[Ck], Xk)
        }
      return Tk
    }
    var eV = Ck(931);
    const CV = (0, Xk.memo)((function(kk) {
      let {
        show: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), Sk = (0, VX.h)("players", TV), Tk = (0, VX.h)("players", wV), wk = (0, uw.b)(), [Gk, dk] = (0, Xk.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: OG.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), uk = (0, Xk.useRef)(""), Kk = (0, Xk.useRef)(null), Jk = (0, Xk.useRef)(0), ck = (0, Xk.useRef)(void 0), Ak = (0, Xk.useRef)(null), yk = (0, Xk.useRef)(Gk), Uk = (0, Xk.useRef)(null), Rk = (0, Xk.useRef)(!1), lk = Gk.redDotInfo.anyCategoryHasRedDots(), [pk, nk] = (0, Xk.useState)(null), fk = (0, Xk.useRef)(!1);
      let Zk = !1,
        ak = 0,
        qk = 0;
      if (Gk.currencyAmounts) {
        for (const kk in Gk.currencyAmounts) {
          var bk;
          const ek = Gk.currencyAmounts[kk];
          ek.hidden || (ak++, (null === (bk = ek.subtext) || void 0 === bk ? void 0 : bk.length) > 0 && qk++)
        }
        Zk = ak + qk > 4
      }(0, Xk.useEffect)((() => {
        tX.k.Xd("showShopIconRedDot", lk, !0)
      }), [lk]), (0, Xk.useEffect)((() => {
        Yk.gameBridge.send("setShopOpen", ek), ek || (clearTimeout(ck.current), dk((kk => kk.awaitingPurchase ? {
          ...kk,
          awaitingPurchase: !1
        } : kk)))
      }), [ek]), (0, Xk.useEffect)((() => () => {
        Yk.gameBridge.send("setShopOpen", !1), clearTimeout(ck.current)
      }), []), (0, Xk.useEffect)((() => {
        var kk;
        yk.current = Gk, (0, JG.e)((null !== (kk = Uk.current) && void 0 !== kk ? kk : Gk).shopInfo, Gk.currencyAmounts)
      }), [Gk]), (0, Xk.useEffect)((() => {
        if (null === pk) return;
        return (0, Yw.b)("pointerdown", (kk => {
          const ek = kk.target;
          null !== ek && void 0 !== ek && ek.closest(".ShopItem") || nk(null)
        }))
      }), [pk]);
      const rk = kk => {
          dk((ek => ({
            ...ek,
            ...kk
          })))
        },
        Mk = kk => {
          var ek;
          clearTimeout(null === (ek = Gk.onBoughtInfo) || void 0 === ek ? void 0 : ek.timeout);
          const Ck = setTimeout((() => {
            rk({
              onBoughtInfo: null
            })
          }), Qw.c);
          uk.current = kk, rk({
            onBoughtInfo: {
              text: kk,
              timeout: Ck,
              categoryKey: Kk.current
            }
          })
        },
        jk = kk => {
          const ek = FG(kk, Gk, !0);
          return (0 === Object.keys(ek.shopInfo).length || Rk.current && !(0, uG.t)(ek.shopInfo)) && Qk.g.closePage(xk.q.SHOP), {
            ...ek,
            userInputsPerItem: kV(ek.shopInfo, Gk.shopInfo, Gk.userInputsPerItem, Sk, Tk)
          }
        },
        Lk = () => {
          var kk;
          return null !== (kk = Uk.current) && void 0 !== kk ? kk : Gk
        },
        zk = kk => {
          const ek = Lk(),
            Ck = FG(kk, ek, !1);
          Uk.current = Ck, Dk(), (0, JG.e)(Ck.shopInfo, yk.current.currencyAmounts);
          const Xk = Ck.redDotInfo.anyCategoryHasRedDots();
          Xk !== ek.redDotInfo.anyCategoryHasRedDots() && tX.k.Xd("showShopIconRedDot", Xk, !0)
        },
        hk = () => {
          const kk = Uk.current;
          null !== kk && (Uk.current = null, dk((ek => {
            const Ck = kV(kk.shopInfo, ek.shopInfo, ek.userInputsPerItem, Sk, Tk);
            return {
              ...ek,
              ...kk,
              userInputsPerItem: Ck
            }
          })))
        },
        {
          schedulePremount: Dk,
          itemsToDraw: Ek
        } = function(kk, ek) {
          const Ck = (0, Xk.useRef)(null),
            Sk = (0, Xk.useRef)(null),
            Tk = (0, VX.h)("connectedGame", (kk => kk.gameNameWithVariation)),
            wk = (0, Xk.useRef)(Tk),
            ik = (0, Xk.useRef)(0),
            [Gk, Vk] = (0, Xk.useState)(null),
            Yk = (0, Xk.useRef)(null);
          var dk;
          wk.current !== Tk && (wk.current = Tk, ik.current++, Ck.current = null, null === (dk = Yk.current) || void 0 === dk || dk.call(Yk), Yk.current = null);
          const uk = Gk === ik.current;
          return (0, Xk.useEffect)((() => () => {
            var kk;
            null === (kk = Yk.current) || void 0 === kk || kk.call(Yk)
          }), []), (0, Xk.useEffect)((() => {
            const ek = Sk.current;
            if (kk || null === ek) return;
            (0, TX.e)(ek), document.activeElement instanceof HTMLElement && ek.contains(document.activeElement) && document.activeElement.blur();
            const Ck = ek.closest(".ShopItemsWrapper");
            null !== Ck && (Ck.scrollTop = 0)
          }), [kk]), (0, Xk.useLayoutEffect)((() => {
            uk && ek()
          }), [uk]), {
            schedulePremount: () => {
              if (uk || null !== Yk.current || !(0, eV.d)()) return;
              const kk = ik.current;
              Yk.current = (0, eV.h)((() => {
                Vk(kk)
              }))
            },
            itemsToDraw: (ek, Tk) => {
              if (null !== Ck.current && (!ek || !kk)) return Ck.current;
              if (!kk && (!ek || !uk)) return null;
              const wk = (0, Xk.cloneElement)(Tk(), {
                ref: Sk
              });
              return Ck.current = wk, wk
            }
          }
        }(ek, hk),
        sk = (kk, ek, Ck) => {
          const Xk = Gk.selectedCategoryKey,
            Sk = gG(Xk, kk),
            Tk = null !== Ck && void 0 !== Ck ? Ck : Gk.userInputsPerItem[Sk],
            wk = {
              categoryKey: Xk,
              itemKey: kk,
              userInput: Tk
            };
          if (Kk.current = Xk, ek.isRewardedAd) {
            if (Date.now() - Jk.current < 5e3) return;
            (0, IC.nb)((() => {
              var Ck, Xk, Tk;
              console.log("bought rewarded ad");
              const ik = Uk.current,
                Gk = (null !== ik && void 0 !== ik ? ik : yk.current).shopInfo,
                Vk = wk.categoryKey ? null === (Ck = Gk[wk.categoryKey]) || void 0 === Ck ? void 0 : Ck.items[kk] : null;
              if (!Vk || !Vk.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Xk = ek.userInput) || void 0 === Xk ? void 0 : Xk.type) === (null === Vk || void 0 === Vk || null === (Tk = Vk.userInput) || void 0 === Tk ? void 0 : Tk.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: dk,
                userInputsPerItem: uk
              } = yk.current, Kk = Wk.current;
              wk.userInput = (null === ik ? uk : kV(ik.shopInfo, dk, uk, Kk.playerIds, Kk.localPlayerId))[Sk], Yk.gameBridge.send("buyShopItem", wk), ek.onBoughtMessage && Mk(ek.onBoughtMessage)
            })), Jk.current = Date.now()
          } else {
            Yk.gameBridge.send("buyShopItem", wk), rk({
              awaitingPurchase: !0
            }), clearTimeout(ck.current), ck.current = setTimeout((() => {
              Ak.current = null, rk({
                awaitingPurchase: !1
              })
            }), 1e3);
            const kk = (0, BT.d)(ek, Tk);
            if (Ak.current = null, !isNaN(kk) && (0, Qw.h)(Gk.currencyAmounts, ek.currency)) {
              0 !== kk && (Ak.current = {
                currency: ek.currency,
                amountBefore: Gk.currencyAmounts[ek.currency].amount
              });
              const Ck = {
                ...Gk.currencyAmounts
              };
              Ck[ek.currency].amount -= kk, rk({
                currencyAmounts: Ck
              })
            }
            ek.onBoughtMessage && Mk(ek.onBoughtMessage)
          }
        },
        Ik = (kk, ek) => {
          if (null === ek || !kk.shopInfo[ek]) return kk;
          let Ck = kk.redDotInfo;
          return Ck.categoryHasRedDot(ek) && (Ck.updateCategoryRedDot(ek, !1), Ck = Ck.shallowCopy()), {
            ...kk,
            selectedCategoryKey: ek,
            redDotInfo: Ck
          }
        },
        tk = kk => {
          hk(), dk((ek => Ik(ek, kk)))
        };
      (0, Pk.h)(dw.i, (() => {
        hk(), dk((kk => {
          const ek = (0, dw.j)((0, uG.o)(kk.shopInfo), kk.selectedCategoryKey, (ek => (0, dw.f)(kk.shopInfo[ek].items)));
          return ek === kk.selectedCategoryKey ? kk : Ik(kk, ek)
        }))
      })), (0, Pk.h)("showShopFromServer", (kk => {
        let {
          toggle: Ck,
          Yk: Xk
        } = kk;
        const Sk = 0 !== Object.keys(Lk().shopInfo).length;
        Xk && tk(Xk), !Sk || Ck && ek ? Qk.g.closePage(xk.q.SHOP) : Qk.g.openPage(xk.q.SHOP)
      })), (0, Pk.h)(Qw.l, (kk => {
        tk(kk), Qk.g.openPage(xk.q.SHOP)
      })), (0, Pk.h)("closeShopOnDamaged", (() => {
        ek && Qk.g.close()
      })), (0, Pk.h)("overShopInfo", (kk => {
        Mk(kk)
      })), (0, ik.g)("currencyAmounts", (kk => {
        var ek;
        const Ck = Ak.current;
        Ck && (null === kk || void 0 === kk || null === (ek = kk[Ck.currency]) || void 0 === ek ? void 0 : ek.amount) === Ck.amountBefore ? rk({
          currencyAmounts: kk
        }) : (Ak.current = null, rk({
          currencyAmounts: kk,
          awaitingPurchase: !1
        }))
      })), (0, ik.g)("shopInfo", (kk => {
        ek ? rk({
          ...jk(kk),
          awaitingPurchase: !1
        }) : zk(kk)
      })), (0, Xk.useLayoutEffect)((() => {
        ek && (Rk.current = (0, uG.t)(Lk().shopInfo), hk())
      }), [ek]);
      const Wk = (0, Xk.useRef)({
        playerIds: Sk,
        localPlayerId: Tk
      });
      (0, Xk.useEffect)((() => {
        Wk.current.playerIds === Sk && Wk.current.localPlayerId === Tk || (Wk.current = {
          playerIds: Sk,
          localPlayerId: Tk
        }, ek ? dk((kk => {
          const ek = jk(kk.shopInfo);
          return {
            ...kk,
            ...ek
          }
        })) : zk(Lk().shopInfo))
      }), [Sk, Tk]);
      const Hk = Gk.selectedCategoryKey,
        vk = (0, Ui.c)(),
        mk = (kk, ek) => (0, Qw.d)(Gk.currencyAmounts, kk, ek),
        Ok = (kk, ek) => {
          var Ck, Xk, Sk;
          const Tk = gG(Hk, kk),
            wk = Gk.shopInfo[Hk].items[kk],
            ik = vk ? wk : function(kk) {
              var ek, Ck, Xk, Sk, Tk;
              const wk = kk.ifHyperRankUnsold;
              if (!wk) return kk;
              return {
                ...kk,
                canBuy: null !== (ek = wk.canBuy) && void 0 !== ek ? ek : kk.canBuy,
                buyButtonText: null !== (Ck = wk.buyButtonText) && void 0 !== Ck ? Ck : kk.buyButtonText,
                customTitle: null !== (Xk = wk.customTitle) && void 0 !== Xk ? Xk : kk.customTitle,
                description: null !== (Sk = wk.description) && void 0 !== Sk ? Sk : kk.description,
                hidden: null !== (Tk = wk.hidden) && void 0 !== Tk ? Tk : kk.hidden
              }
            }(wk);
          if (ik.hidden) return null;
          const Vk = Gk.userInputsPerItem[Tk],
            Yk = (0, BT.d)(ik, Vk),
            dk = mk(ik, Yk),
            uk = ik.enchant,
            Kk = uk ? (0, Re.pb)(null !== (Ck = ik.customTitle) && void 0 !== Ck ? Ck : kk, {
              colour: Re.jb[uk.tier]
            }) : null !== (Xk = ik.customTitle) && void 0 !== Xk ? Xk : kk,
            Qk = ek => {
              const Ck = null !== ek && void 0 !== ek ? ek : Vk,
                Xk = void 0 !== ek ? (0, BT.d)(ik, ek) : Yk;
              mk(ik, Xk) && null !== Ck && sk(kk, ik, ek);
              let Sk = Gk.redDotInfo;
              Sk.itemHasRedDot(Hk, kk) && (Sk.updateItemRedDot(Hk, kk, !1), Sk = Sk.shallowCopy()), rk({
                redDotInfo: Sk
              })
            };
          return ik.hyperRankOffer && !ik.userInput ? (0, oe.jsx)(Gw.b, {
            title: Kk,
            buttonText: ik.buyButtonText,
            onClick: () => {
              Qk()
            }
          }, Tk) : (0, oe.jsxs)(KC.e, {
            level: 3,
            size: "medium",
            interactive: !ik.userInput && dk,
            className: dC()("ShopItem", {
              ShopItemNoInput: !ik.userInput,
              ShopItemNoInputCanBuy: !ik.userInput && dk,
              ShopItemNoInputSelected: ik.isSelected,
              ShopItemEnchant: !!uk
            }),
            "data-pad-focusable": !ik.userInput || void 0,
            "data-pad-unavailable": !ik.userInput && !dk || void 0,
            "data-pad-repeat": null !== (Sk = (0, dw.b)(ik)) && void 0 !== Sk ? Sk : void 0,
            "data-pad-repeat-wait": Gk.awaitingPurchase || void 0,
            onClick: () => {
              if (uk && fk.current) {
                if (pk !== Tk) return void nk(Tk);
                nk(null)
              }
              ik.userInput || Qk()
            },
            onPointerDown: kk => {
              uk && (fk.current = (0, kw.t)(kk))
            },
            onPointerEnter: kk => {
              uk && !(0, kw.t)(kk) && nk(Tk)
            },
            onPointerLeave: kk => {
              uk && !(0, kw.t)(kk) && nk((kk => kk === Tk ? null : kk))
            },
            style: {
              zIndex: Object.keys(Gk.shopInfo[Hk].items).length - ek
            },
            children: [Gk.redDotInfo.itemHasRedDot(Hk, kk) && (0, oe.jsx)(Tw.b, {
              top: "-6px",
              right: "-6px"
            }), ik.badge && (0, oe.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, oe.jsx)("div", {
                className: dC()("ShopBadgeMain", ik.badge.type),
                children: (0, oe.jsx)(iw.c, {
                  text: ik.badge.text
                })
              })
            }), (0, oe.jsx)("div", {
              className: "ShopItemLeft",
              children: ik.image && (0, oe.jsx)(Sw, {
                item: ik,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, oe.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, oe.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, oe.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, oe.jsx)(iw.c, {
                    text: Kk
                  })
                }), (0, oe.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, oe.jsx)(iw.c, {
                    text: ik.description
                  })
                })]
              }), ik.userInput && (0, oe.jsxs)("div", {
                className: "ShopItemInputsContainer",
                "data-click-sound": "off",
                onClick: kk => {
                  kk.stopPropagation()
                },
                children: [(0, oe.jsx)(SV, {
                  item: ik,
                  currInput: Vk,
                  updateInput: ek => {
                    ((kk, ek, Ck) => {
                      const Xk = gG(kk, ek),
                        Sk = {
                          ...Gk.userInputsPerItem
                        };
                      Sk[Xk] = Ck, rk({
                        userInputsPerItem: Sk
                      })
                    })(Hk, kk, ek)
                  },
                  onSubmit: kk => {
                    Qk(kk)
                  }
                }), ("dropdown" !== ik.userInput.type || !ik.userInput.autoSubmit) && (0, oe.jsx)(Nk.d, {
                  className: "ItemCostButton",
                  disabled: !dk && null !== Vk,
                  onClick: () => {
                    Qk()
                  },
                  children: (0, oe.jsx)(XV, {
                    item: ik,
                    cost: Yk,
                    currencyAmounts: Gk.currencyAmounts
                  })
                })]
              })]
            }), !ik.userInput && (0, oe.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, oe.jsx)(XV, {
                item: ik,
                cost: Yk,
                currencyAmounts: Gk.currencyAmounts
              })
            }), uk && pk === Tk && (0, oe.jsxs)(KC.e, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, oe.jsx)(iw.c, {
                text: Kk
              }), (0, oe.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, oe.jsx)(iw.c, {
                  text: (0, FT.c)("", uk.enchantments, uk.enchantmentData)
                })
              })]
            })]
          }, Tk)
        },
        gk = function(kk) {
          for (const ek in kk)
            if (kk[ek].smp) return !0;
          return !1
        }(Gk.shopInfo),
        Bk = hw(Gk.shopInfo, Hk),
        Fk = function(kk, ek) {
          var Ck;
          return !!ek && !(null === (Ck = kk[ek]) || void 0 === Ck || !Ck.loadout)
        }(Gk.shopInfo, Hk),
        ke = () => {
          (0, Kw.d)({
            page: (0, Kw.c)(),
            source: "shop"
          })
        },
        ee = (0, uG.t)(Gk.shopInfo),
        Ce = ee && ek,
        Xe = () => {
          var kk;
          return (0, oe.jsxs)(oe.Fragment, {
            children: [(null === (kk = Gk.shopInfo[Hk]) || void 0 === kk ? void 0 : kk.description) && (0, oe.jsx)(KC.e, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, oe.jsx)(iw.c, {
                text: Gk.shopInfo[Hk].description
              })
            }), Ek(null === Uk.current, (() => {
              var kk;
              return (0, oe.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, Qw.m)(null === (kk = Gk.shopInfo[Hk]) || void 0 === kk ? void 0 : kk.items).map(((kk, ek) => Ok(kk, ek)))
              })
            }))]
          })
        },
        Se = (0, oe.jsx)("div", {
          className: dC()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Gk.onBoughtInfo
          }),
          children: (0, oe.jsx)(iw.c, {
            text: uk.current
          })
        });
      return (0, oe.jsxs)(NT.d, {
        className: dC()("Menu ShopBody", {
          ShopBodyBedwars: Ce
        }),
        show: ek,
        children: [Ce && Gk.shopInfo[Hk] && (0, oe.jsx)(vG, {
          shopInfo: Gk.shopInfo,
          selectedCategoryKey: Hk,
          selectCategory: tk,
          buy: sk,
          canAfford: mk,
          currencyAmounts: Gk.currencyAmounts,
          awaitingPurchase: Gk.awaitingPurchase,
          message: Se,
          renderCategoryRows: Xe,
          manageLobby: wk ? ke : null
        }), 0 !== Object.keys(Gk.shopInfo).length && !ee && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, oe.jsx)(ww.e, {
              items: Ii(Gk.shopInfo).map((kk => {
                var ek;
                return kk === Di ? {
                  id: kk,
                  title: Ck("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: kk,
                  title: Ck(null !== (ek = Gk.shopInfo[kk].customTitle) && void 0 !== ek ? ek : kk),
                  redDot: Gk.redDotInfo.categoryHasRedDot(kk)
                }
              })),
              link: wk ? {
                faIcon: "users-gear",
                title: Ck("lobbyManageEntry:manageLobby"),
                onClick: ke
              } : void 0,
              selectedItemId: Fk ? Di : Hk,
              onClick: kk => {
                kk !== Di ? tk(kk) : Fk || tk(Ei(Gk.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, dw.d)(Hk)
            }), (0, oe.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Gk.currencyAmounts && Object.keys(Gk.currencyAmounts).map((kk => {
                const Ck = Gk.currencyAmounts[kk];
                return Ck.hidden ? null : (0, oe.jsx)(mG, {
                  currency: kk,
                  info: Ck,
                  smaller: Zk,
                  show: ek
                }, kk)
              }))
            })]
          }), (0, oe.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [gk && (0, oe.jsx)(ji, {
              show: ek,
              shopInfo: Gk.shopInfo,
              selectedCategoryKey: Hk,
              buy: (kk, ek, Ck) => {
                sk(kk, ek, Ck)
              },
              canAfford: mk,
              message: Gk.onBoughtInfo
            }), Fk && ek && (0, oe.jsxs)(oe.Fragment, {
              children: [Se, (0, oe.jsx)(XG, {
                shopInfo: Gk.shopInfo,
                selectedCategoryKey: Hk,
                selectCategory: tk,
                buy: sk,
                canAfford: mk,
                currencyAmounts: Gk.currencyAmounts
              })]
            }), null === Bk && !Fk && (0, oe.jsxs)(oe.Fragment, {
              children: [Se, (0, oe.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, oe.jsx)("div", {
                  className: "ShopItemsInner",
                  children: Xe()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function XV(kk) {
      let {
        item: ek,
        cost: Ck,
        currencyAmounts: Xk
      } = kk;
      const Sk = !isNaN(Ck) && 0 !== Ck && (0, Qw.h)(Xk, ek.currency);
      let Tk = null;
      return ek.buyButtonText ? Tk = ek.buyButtonText : Sk ? (Tk = Ck, ek.sell && (Tk = -1 * Ck), Tk = Tk.toString()) : 0 === Ck ? Tk = "Free" : ek.isRewardedAd && (Tk = "Watch ad"), (0, ck.L)(Tk) || " " === Tk ? null : (0, oe.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Sk && (0, oe.jsx)("div", {
          style: {
            color: Xk[ek.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, oe.jsx)(Ni, {
            iconName: Xk[ek.currency].icon
          })
        }), (0, oe.jsx)("div", {
          className: "BuyItemCost",
          children: (0, oe.jsx)(iw.c, {
            text: Tk
          })
        })]
      })
    }

    function SV(kk) {
      let {
        item: ek,
        currInput: Ck,
        updateInput: Sk,
        onSubmit: Tk
      } = kk;
      const {
        t: wk
      } = (0, Vk.D)(), ik = (0, Xk.useRef)(null);
      if ((0, Xk.useEffect)((() => {
          const kk = ik.current;
          kk && kk.value !== Ck && document.activeElement !== kk && (kk.value = null !== Ck && void 0 !== Ck ? Ck : "")
        }), [Ck]), !ek.userInput) return null;
      let Yk = ek.userInput;
      if (Gk.featureFlags.sanitizeShopInput && "text" === ek.userInput.type && (Yk = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Yk.type || "number" === Yk.type) {
        var dk, uk;
        console.assert(void 0 !== Ck, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ek)}`);
        const kk = "text" === Yk.type && Yk.wordCharsOnly;
        return (0, oe.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, oe.jsx)(ke.c, {
            className: "ShopItemUserInputText",
            placeholderText: wk(Yk.placeholderText),
            defaultValue: Ck,
            domRef: ik,
            onValueChange: (ek, Ck) => {
              !0 === kk && (ek = (0, Uo.Y)(ek)), ik.current.value = ek, Sk(ek)
            },
            onEnter: Tk,
            type: Yk.type
          }, (null !== (dk = Yk.initialValue) && void 0 !== dk ? dk : "") + (null !== (uk = Yk.placeholderText) && void 0 !== uk ? uk : ""))
        })
      }
      if ("dropdown" === Yk.type) {
        console.assert(void 0 !== Ck, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ek)}`);
        const kk = Yk.autoSubmit;
        return (0, oe.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, oe.jsx)(TX.c, {
            revealOnOpen: !0,
            options: Yk.dropdownOptions.map((kk => (0, BT.h)(kk))),
            value: Ck,
            onChange: ek => {
              let {
                value: Ck
              } = ek;
              Sk(Ck), kk && Tk(Ck)
            }
          })
        })
      }
      return "player" === Yk.type ? (0, oe.jsx)(oV, {
        userInput: Yk,
        currInput: Ck,
        updateInput: Sk
      }) : "color" === Yk.type ? (0, oe.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, oe.jsx)("input", {
          type: "color",
          value: Ck,
          onChange: kk => {
            Sk(kk.target.value)
          }
        })
      }) : null
    }

    function oV(kk) {
      let {
        userInput: ek,
        currInput: Ck,
        updateInput: Xk
      } = kk;
      const Sk = (0, VX.i)("players"),
        Tk = (0, VX.i)("hiddenPlayerNames"),
        wk = (0, BT.k)(Sk.ids, Sk.localId, ek);
      return (0, oe.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, oe.jsx)(TX.c, {
          revealOnOpen: !0,
          options: wk.map((kk => {
            const {
              name: ek
            } = Sk.byId[kk];
            return {
              value: kk,
              label: null === ek ? "" : (0, Vw.e)(ek, Tk)
            }
          })),
          value: Ck,
          onChange: kk => {
            let {
              value: ek
            } = kk;
            Xk(ek)
          }
        })
      })
    }

    function TV(kk) {
      let {
        ids: ek
      } = kk;
      return ek
    }

    function wV(kk) {
      let {
        localId: ek
      } = kk;
      return ek
    }
    var iV = Ck(40152),
      GV = Ck(39885);
    const VV = (0, Xk.lazy)((() => Promise.resolve().then((() => Ck(7920))).then((kk => kk.inGameUiLoaded().then((() => ({
        default: kk.Lobbyleaderboard
      }))))))),
      YV = (0, Xk.lazy)((() => Ck.e(153).then((() => Ck(45324))).then((kk => ({
        default: kk.LobbyManageView
      })))));

    function dV(kk) {
      let {
        show: ek
      } = kk;
      return ek ? (0, oe.jsx)(uV, {}) : null
    }

    function uV() {
      const {
        t: kk
      } = (0, Vk.D)(), ek = (0, uw.b)(), Ck = (0, ik.i)("lobbyTeamColumns"), [Sk, Tk] = (0, Xk.useState)(Ck ? "teams" : "lobby"), wk = [{
        value: "lobby",
        icon: "trophy",
        label: kk(Ck ? "lobbyManage:allStats" : "general:lobby")
      }];
      return Ck && wk.unshift({
        value: "teams",
        icon: "user-group",
        label: kk("lobbyManage:teams")
      }), (0, oe.jsxs)(Xk.Suspense, {
        fallback: (0, oe.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, oe.jsx)(ee.b, {})
        }),
        children: [ek && (0, oe.jsx)(YV, {
          leaderboard: (0, oe.jsx)(VV, {})
        }), !ek && (0, oe.jsxs)(gk.b, {
          bleed: !0,
          children: [(0, oe.jsx)(GV.e, {
            tabs: wk,
            value: Sk,
            ariaLabel: kk("general:lobby"),
            onChange: Tk
          }), (0, oe.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, oe.jsx)(iV.c, {}), (0, oe.jsx)(VV, {
              fillsPage: !0,
              teamColumns: "teams" === Sk ? Ck : null
            })]
          })]
        })]
      })
    }
    var KV = Ck(4988);
    const QV = (0, KV.d)() ? {
      Count: (0, Xk.lazy)((() => Promise.all([Ck.e(319), Ck.e(314), Ck.e(317), Ck.e(321), Ck.e(352), Ck.e(353)]).then((() => Ck(45299))).then((kk => ({
        default: kk.AchievementsTabCount
      }))))),
      Shown: (0, Xk.lazy)((() => Promise.all([Ck.e(319), Ck.e(314), Ck.e(317), Ck.e(321), Ck.e(352), Ck.e(353)]).then((() => Ck(45299))).then((kk => ({
        default: kk.AchievementsTabShown
      })))))
    } : null;
    const JV = QV && {
      Label: function(kk) {
        let {
          nameClassName: ek,
          short: Ck = !1
        } = kk;
        const {
          t: Sk
        } = (0, Vk.D)(), {
          Count: Tk
        } = QV;
        return (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)("span", {
            className: ek,
            children: (0, oe.jsx)("span", {
              children: Sk(Ck ? "achievementsTab:short" : "achievementsTab:name")
            })
          }), (0, oe.jsx)(Xk.Suspense, {
            fallback: null,
            children: (0, oe.jsx)(Tk, {})
          })]
        })
      },
      Shown: function(kk) {
        let {
          children: ek
        } = kk;
        const {
          Shown: Ck
        } = QV;
        return (0, oe.jsx)(Xk.Suspense, {
          fallback: ek,
          children: (0, oe.jsx)(Ck, {
            children: ek
          })
        })
      }
    };
    var PV = Ck(6731),
      xV = Ck(39901),
      cV = Ck(413),
      AV = Ck(5035),
      yV = Ck(5016),
      UV = Ck(4689),
      RV = Ck(7897),
      lV = Ck(1179),
      pV = Ck(40158);
    const nV = {
      radius: 50,
      min: 36,
      max: 70
    };

    function fV() {
      const {
        userContext: kk
      } = (0, Tk.b)(), ek = (0, Xk.useRef)(null), Ck = (0, lV.d)("(max-aspect-ratio: 2/3)"), [Sk, wk] = (0, Xk.useState)(!1), ik = (0, RV.e)(), Gk = (0, Xk.useMemo)((() => {
        var ek;
        return {
          name: kk === Ge.NULL_USER_CONTEXT ? "" : kk.getPlayerName(),
          ranks: kk.getPlayerRanks(),
          nameColour: null !== (ek = kk.getPlayerCosmetics().nameColour) && void 0 !== ek ? ek : cV.d
        }
      }), [kk]), Vk = kk.getPlayerCosmetics(), Yk = JSON.stringify(Vk);
      (0, Xk.useEffect)((() => {
        var kk;
        null !== (kk = ek.current) && void 0 !== kk && kk.isReady() && ek.current.setAllCosmetics(Vk)
      }), [Yk]);
      const dk = (0, oe.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, oe.jsx)(UV.e, {
          cosmetics: Vk
        })
      });
      if (Sk) return (0, oe.jsx)("div", {
        className: "PauseMenuCharacter",
        children: dk
      });
      const uk = Ck ? void 0 : nV;
      return ik ? (0, oe.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, oe.jsx)(yV.e, {
          ref: ek,
          owner: "pauseMenu",
          nametag: Gk,
          zoom: uk,
          loadingOutfit: Vk,
          still: !(0, pV.x)(Vk),
          onReady: () => {
            ek.current.setAllCosmetics(Vk)
          },
          onSetupFailed: () => {
            wk(!0)
          }
        })
      }) : (0, oe.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, oe.jsx)(DT.e, {
          zoom: uk,
          outfit: (0, AV.t)(Vk, void 0)
        })
      })
    }
    var ZV = Ck(1398),
      aV = Ck(4277),
      qV = Ck(1409),
      bV = Ck(8305);

    function rV(kk, ek, Ck) {
      var Sk, Tk;
      let wk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ik = (0, Xk.useRef)(null);
      return ik.current = null !== (Sk = null !== (Tk = null !== ek && void 0 !== ek ? ek : ik.current) && void 0 !== Tk ? Tk : MV(kk)) && void 0 !== Sk ? Sk : Ck, (0, Xk.useEffect)((() => {
        null === ek || wk || MV(kk) === ek || pk.f.setItem(kk, ek)
      }), [kk, ek, wk]), ik.current
    }

    function MV(kk) {
      const ek = pk.f.getItem(kk);
      return "boolean" === typeof ek ? ek : null
    }

    function jV(kk, ek) {
      const Ck = (0, Xk.useRef)(ek);
      return kk || (Ck.current = ek), Ck.current
    }

    function LV() {
      const {
        t: kk
      } = (0, Vk.D)();
      return (0, Ak.isDiscordClient)() ? (0, oe.jsx)(Nk.S, {
        onClick: () => {
          (0, IC.q)()
        },
        children: (0, oe.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, oe.jsx)(Bk.c, {
            name: "right-from-bracket"
          }), kk("settingsMenu:exitGame")]
        })
      }) : null
    }

    function zV(kk) {
      let {
        shown: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), Xk = function() {
        const {
          userContext: kk
        } = (0, Tk.b)(), ek = kk !== Ge.NULL_USER_CONTEXT, Ck = ek && !kk.isLoggedIn(), Xk = (0, ce.k)({
          enabled: Ck
        });
        return !(ek && !Ck) && Xk && Xk.length > 0
      }();
      return jV(ek, rV("hubOffersLogin", Xk, (0, ce.d)())) ? (0, oe.jsx)(Nk.d, {
        disabled: !1 === Xk,
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          Qk.g.openAccountSettings()
        },
        children: (0, oe.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, oe.jsx)(Bk.c, {
            name: "triangle-exclamation"
          }), Ck("auth:login")]
        })
      }) : null
    }

    function hV(kk) {
      var ek;
      let {
        onPressEarly: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), {
        userContext: Sk,
        isUserContextUpdating: wk
      } = (0, Tk.b)();
      (0, xe.k)();
      const ik = wk ? null : (0, xe.h)(Sk, {
        holdsPress: !1
      });
      return (0, oe.jsx)(Nk.d, {
        padKey: "pauseMenu-profile",
        onPointerDown: null === ik || void 0 === ik ? void 0 : ik.onPointerDownCapture,
        touchPressOn: "pointerup",
        onClick: null !== (ek = null === ik || void 0 === ik ? void 0 : ik.onClick) && void 0 !== ek ? ek : Ck,
        children: (0, oe.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, oe.jsx)(Bk.c, {
            name: "user"
          }), (0, oe.jsx)("span", {
            className: "PauseMenuIconName",
            children: Xk("general:profile")
          })]
        })
      })
    }

    function DV(kk) {
      let {
        onBack: ek
      } = kk;
      const {
        userContext: Ck,
        isUserContextUpdating: Sk
      } = (0, Tk.b)();
      return (0, Xk.useEffect)((() => {
        Sk || (0, xe.b)(Ck)
      }), [Ck, Sk]), (0, oe.jsx)("div", {
        className: "PauseMenuHubProfileOpening",
        children: (0, oe.jsx)(bV.f, {
          onBack: ek
        })
      })
    }

    function EV() {
      const {
        userContext: kk
      } = (0, Tk.b)(), ek = kk.getPlayerCosmetics().profileEffect, Ck = ek ? aV.g[ek] : void 0;
      return (0, oe.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [Ck && (0, oe.jsx)(Ck, {
          simple: !0
        }), (0, qV.b)().motion && (0, oe.jsx)(ZV.b, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var sV = Ck(4801),
      IV = Ck(40173);

    function tV(kk) {
      let {
        canInvite: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), {
        shownLobbyName: Xk
      } = (0, VX.i)("connectedGame"), Sk = (0, IV.b)();
      return (0, oe.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, oe.jsx)(WV, {
          gameTitle: Sk,
          lobbyName: Xk
        }), ek && (0, oe.jsxs)(Nk._, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: sV.k,
          children: [(0, oe.jsx)(Bk.c, {
            name: "user-plus"
          }), Ck("general:invite")]
        })]
      })
    }

    function WV(kk) {
      let {
        gameTitle: ek,
        lobbyName: Ck
      } = kk;
      const Sk = (0, Xk.useRef)(null),
        [Tk, wk] = (0, Xk.useState)("closed"),
        [ik, Gk] = (0, Xk.useState)(!1);
      (0, Xk.useLayoutEffect)((() => {
        const kk = Sk.current,
          ek = new ResizeObserver((() => {
            const ek = Array.from(kk.children).some((kk => kk.scrollWidth > kk.clientWidth));
            Gk(ek), ek || wk("closed")
          }));
        return ek.observe(kk), () => {
          ek.disconnect()
        }
      }), [ek, Ck]);
      const Vk = "closed" !== Tk && ik;
      return (0, oe.jsxs)("div", {
        className: dC()("PauseMenuGameNames", {
          Expandable: ik
        }),
        ...ik ? (0, Nk.gb)() : {},
        "aria-expanded": ik ? "open" === Tk : void 0,
        onClick: ik ? () => {
          wk("open" === Tk ? "closing" : "open")
        } : void 0,
        children: [(0, oe.jsxs)("div", {
          ref: Sk,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === Tk || void 0,
          children: [(0, oe.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === ek && (0, oe.jsx)(ee.b, {}), ek]
          }), Ck && (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, oe.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: Ck
            })]
          })]
        }), Vk && (0, oe.jsxs)("div", {
          className: dC()("PauseMenuGameNamesFull", {
            Closing: "closing" === Tk
          }),
          onAnimationEnd: () => {
            "closing" === Tk && wk("closed")
          },
          children: [(0, oe.jsxs)("div", {
            children: [null === ek && (0, oe.jsx)(ee.b, {}), ek]
          }), Ck && (0, oe.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: Ck
          })]
        })]
      })
    }

    function HV(kk) {
      const ek = (0, eC.usePurchasesAnswer)(),
        {
          userContext: Ck
        } = (0, Tk.b)(),
        {
          storeAnswerOverdue: Sk
        } = (0, Kk.r)(["storeAnswerOverdue"]),
        wk = !0 === ek || null !== kk,
        ik = !wk && !Sk && (null === ek || Ck === Ge.NULL_USER_CONTEXT);
      return (0, Xk.useEffect)((() => {
        if (!ik) return;
        const kk = setTimeout((() => {
          Kk.b.set({
            storeAnswerOverdue: !0
          })
        }), 1e4);
        return () => {
          clearTimeout(kk)
        }
      }), [ik]), ik ? null : wk
    }

    function vV() {
      return (0, oe.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function mV() {
      const kk = (0, Fe.R)(),
        {
          view: ek
        } = (0, nX.z)(),
        {
          storeAnswerOverdue: Ck
        } = (0, Kk.r)(["storeAnswerOverdue"]),
        Xk = HV(ek);
      return {
        shown: rV("menuStoreShown", Xk, !(0, eC.isBillingStoreKnown)() || null !== (0, eC.getBillingStore)(), Ck && !1 === Xk),
        badge: null !== kk && void 0 !== kk ? kk : "ready" === (null === ek || void 0 === ek ? void 0 : ek.kind) ? "dot" : null
      }
    }

    function OV(kk) {
      let {
        badge: ek
      } = kk;
      return (0, oe.jsxs)(oe.Fragment, {
        children: ["new" === ek && (0, oe.jsx)(vV, {}), "dot" === ek && (0, oe.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var gV = Ck(4748),
      NV = Ck(4812),
      BV = Ck(5044),
      FV = Ck(8380);

    function kY(kk) {
      let {
        icon: ek,
        name: Ck,
        shortName: Xk = Ck,
        padKey: Sk,
        className: Tk,
        analyticsClick: wk,
        onClick: ik,
        badges: Gk,
        children: Vk
      } = kk;
      return (0, oe.jsx)(Nk._, {
        className: dC()("PauseMenuIconButton", Tk),
        title: Ck,
        analyticsClick: wk,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: Sk,
        onClick: ik,
        children: (0, oe.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, oe.jsx)(Bk.c, {
            name: ek
          }), Xk && (0, oe.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, oe.jsx)("span", {
              children: Xk
            })
          }), Vk, Gk && (0, oe.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: Gk
          })]
        })
      })
    }

    function eY(kk) {
      let {
        labelled: ek,
        open: Ck,
        children: Sk
      } = kk;
      const Tk = (0, Xk.useRef)(null);
      return (0, Xk.useLayoutEffect)((() => {
        if (ek || !Ck) return;
        const kk = Tk.current;
        let Xk = 1;
        const Sk = new ResizeObserver((() => {
            const ek = kk.querySelectorAll(".PauseMenuIconButton");
            if (0 === ek.length || 0 === kk.clientWidth) return;
            const Ck = getComputedStyle(ek[0]),
              Sk = parseFloat(Ck.fontSize),
              Tk = parseFloat(Ck.paddingLeft) + parseFloat(Ck.paddingRight),
              wk = parseFloat(getComputedStyle(ek[0].querySelector(".PauseMenuIconFace")).columnGap),
              ik = [];
            for (const kk of ek) {
              const ek = kk.querySelector(".PauseMenuIconName"),
                Ck = kk.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              ik.push({
                box: ek,
                width: ek.firstElementChild.getBoundingClientRect().width / Xk,
                room: kk.clientWidth - Tk - Ck - wk - 1
              })
            }
            let Gk = Math.max(Math.min(1, FV.d.minText / Sk), Math.min(1, ...ik.map((kk => kk.room / kk.width))));
            const Vk = (0, BV.b)() ? 1 : 4 / 3,
              Yk = ik.every((kk => kk.room / kk.width * Vk >= Gk));
            kk.dataset.iconWords = Yk ? "shown" : "none", Yk || (Gk = 1), Math.abs(Gk - Xk) > .001 && (Xk = Gk, kk.style.setProperty("--pauseMenuIconWordScale", String(Xk)));
            for (const kk of ik) {
              const ek = kk.width * Xk - kk.room,
                Ck = Yk && ek > .5;
              kk.box.toggleAttribute("data-scrolls", Ck), Ck && kk.box.style.setProperty("--pauseMenuIconWordShift", `${ek}px`)
            }
          })),
          wk = () => {
            Sk.disconnect(), Sk.observe(kk);
            for (const ek of kk.querySelectorAll(".PauseMenuIconFace > :first-child")) Sk.observe(ek)
          };
        wk();
        const ik = new MutationObserver(wk);
        return ik.observe(kk, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", wk), () => {
          Sk.disconnect(), ik.disconnect(), document.fonts.removeEventListener("loadingdone", wk), delete kk.dataset.iconWords, kk.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [ek, Ck]), (0, oe.jsx)("div", {
        ref: Tk,
        className: dC()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: ek
        }),
        children: Sk
      })
    }

    function CY(kk) {
      let {
        action: ek
      } = kk;
      const {
        isTouchScreen: Ck
      } = (0, Kk.r)(["isTouchScreen"]), Xk = (0, lk.y)();
      return Ck && !Xk ? null : (0, oe.jsx)(OS.c, {
        className: "PauseMenuKey",
        noaAction: ek,
        padHidesKey: !0
      })
    }

    function XY(kk) {
      let {
        page: ek,
        icon: Ck,
        Button: Xk = Nk.d,
        className: Sk,
        title: Tk,
        analyticsClick: wk,
        padDefaultFocus: ik,
        disabled: Gk,
        children: Vk
      } = kk;
      return (0, oe.jsx)(Xk, {
        className: Sk,
        title: Tk,
        analyticsClick: wk,
        padDefaultFocus: ik,
        disabled: Gk,
        padKey: `pauseMenu-${ek}`,
        touchPressOn: "pointerup",
        onClick: () => {
          Qk.g.openPage(ek)
        },
        children: (0, oe.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, oe.jsx)(Bk.c, {
            name: Ck
          }), Vk]
        })
      })
    }

    function SY(kk) {
      let {
        page: ek,
        labelled: Ck = !1,
        ...Xk
      } = kk;
      return Ck ? (0, oe.jsxs)(XY, {
        page: ek,
        icon: Xk.icon,
        className: Xk.className,
        title: Xk.name,
        analyticsClick: Xk.analyticsClick,
        children: [Xk.name && (0, oe.jsx)("span", {
          className: "PauseMenuIconName",
          children: Xk.name
        }), Xk.children, Xk.badges]
      }) : (0, oe.jsx)(kY, {
        ...Xk,
        padKey: `pauseMenu-${ek}`,
        onClick: () => {
          Qk.g.openPage(ek)
        }
      })
    }

    function oY(kk) {
      let {
        shown: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), Xk = mV();
      return jV(ek, Xk.shown) ? (0, oe.jsxs)(XY, {
        page: xk.q.COSMETIC_SHOP,
        icon: "store",
        className: "PauseMenuBadgedButton",
        Button: Nk.J,
        disabled: !Xk.shown,
        children: [Ck("store:title"), (0, oe.jsx)(OV, {
          badge: Xk.badge
        })]
      }) : null
    }

    function TY(kk) {
      let {
        inGame: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)();
      return (0, WT.q)() ? (0, oe.jsx)(SY, {
        page: xk.q.SEASON_PASS,
        icon: "ticket-perforated",
        name: Ck("seasonPass:title"),
        shortName: Ck("seasonPass:titleShort"),
        className: dC()({
          PauseMenuChristmasButton: !ek && (0, qV.b)().theme
        }),
        labelled: !ek
      }) : null
    }

    function wY() {
      const kk = (0, gV.t)().length > 0;
      return (0, oe.jsx)(tV, {
        canInvite: kk
      })
    }

    function iY(kk) {
      let {
        inGame: ek,
        keyBadge: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), Sk = !!(0, ik.i)("canCustomiseChar");
      return ek && !Sk ? null : (0, oe.jsxs)(XY, {
        page: xk.q.CUSTOMISATION,
        icon: "shirt",
        children: [Xk("general:customize"), Ck && (0, oe.jsx)(CY, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function GY() {
      const {
        t: kk
      } = (0, Vk.D)();
      return (0, NV.e)() ? (0, oe.jsx)(kY, {
        icon: gV.l.icon,
        name: kk("general:lobby"),
        padKey: `pauseMenu-${xk.q.LOBBY_LEADERBOARD}`,
        onClick: gV.l.open
      }) : null
    }

    function VY() {
      const {
        t: kk
      } = (0, Vk.D)(), ek = (0, gV.x)();
      return null === ek ? null : (0, oe.jsx)(kY, {
        icon: gV.m.icon,
        name: kk("general:tasksAndLeaderboards"),
        shortName: kk("tasks" === ek ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: gV.m.open
      })
    }

    function YY() {
      const {
        t: kk
      } = (0, Vk.D)(), ek = (0, gV.q)();
      return ek ? (0, oe.jsx)(kY, {
        icon: ek.icon,
        name: kk("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: ek.open
      }) : null
    }
    var dY = Ck(5075),
      uY = Ck(40178);

    function KY(kk) {
      let {
        show: ek,
        open: Ck
      } = kk;
      const {
        t: Sk
      } = (0, Vk.D)(), {
        gameState: Tk
      } = (0, Kk.r)(["gameState"]), wk = "inGame" === Tk, [ik, Yk] = (0, Xk.useState)(!1);
      (0, Xk.useEffect)((() => {
        ek || Yk(!1)
      }), [ek]);
      const dk = ek && !wk && ik,
        uk = ek && !dk,
        Jk = JV && (0, oe.jsx)(SY, {
          page: xk.G,
          icon: "trophy",
          className: dC()({
            PauseMenuBadgedButton: !wk
          }),
          labelled: !wk,
          children: (0, oe.jsx)(JV.Label, {
            nameClassName: "PauseMenuIconName",
            short: wk
          })
        }),
        Pk = Ck && Jk && JV && (0, oe.jsx)(JV.Shown, {
          children: Jk
        }),
        ck = (0, oe.jsxs)("div", {
          className: dC()("PauseMenuScroll", {
            PauseMenuHub: !wk
          }),
          style: uk ? void 0 : {
            display: "none"
          },
          children: [!wk && (0, oe.jsx)(EV, {}), (0, oe.jsxs)("div", {
            className: "PauseMenu",
            children: [(0, oe.jsxs)("div", {
              className: "PauseMenuMain",
              children: [(0, oe.jsxs)("div", {
                className: "PauseMenuHeader",
                children: [(0, oe.jsxs)("div", {
                  className: "PauseMenuHeaderLogo",
                  children: [(0, oe.jsx)(ee.b, {
                    showFace: !0,
                    loading: !1
                  }), "bloxd.io"]
                }), wk && Ck && (0, oe.jsx)(wY, {})]
              }), wk && (0, oe.jsx)(Nk.i, {
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Qk.g.close(), (0, Mo.n)(Mo.b), tX.k.Xd(PV.g)
                },
                children: (0, oe.jsxs)("span", {
                  className: "PauseMenuButtonLabel",
                  children: [(0, oe.jsx)(Bk.c, {
                    name: "play"
                  }), Sk("general:resume")]
                })
              }), Ck && (0, oe.jsx)(oY, {
                shown: ek
              }), (0, oe.jsxs)(XY, {
                page: xk.q.SETTINGS,
                icon: "gear",
                className: "PauseMenuSettings",
                padDefaultFocus: !wk,
                children: [Sk("general:settings"), Ck && (0, oe.jsx)(CY, {
                  action: "OpenSettingsPage"
                })]
              }), wk && (0, oe.jsx)(xV.b, {
                className: "PauseMenuLeave",
                labelClassName: "PauseMenuButtonLabel"
              }), !wk && (0, oe.jsx)(zV, {
                shown: ek
              }), !wk && (0, oe.jsx)(LV, {}), (0, oe.jsxs)(eY, {
                labelled: !wk,
                open: Ck,
                children: [!wk && Pk, wk && Gk.featureFlags.useSocialFeatures && (0, oe.jsx)(SY, {
                  page: xk.q.SOCIAL,
                  icon: "user-group",
                  name: Sk("socialBar:social"),
                  analyticsClick: {
                    id: "social.open_menu",
                    value: "menu_tab"
                  },
                  badges: Ck && (0, oe.jsx)(dY.d, {})
                }), Ck && (0, oe.jsx)(TY, {
                  inGame: wk
                }), wk && Pk, !wk && (0, oe.jsx)(hV, {
                  onPressEarly: () => {
                    Yk(!0)
                  }
                }), (0, oe.jsx)(GY, {}), wk && (0, oe.jsx)(VY, {}), wk && (0, oe.jsx)(YY, {})]
              })]
            }), (0, oe.jsxs)("div", {
              className: "PauseMenuPlayer",
              children: [uk && (0, oe.jsx)(fV, {}), (0, oe.jsx)(iY, {
                inGame: wk,
                keyBadge: Ck
              })]
            })]
          })]
        });
      return (0, oe.jsxs)(oe.Fragment, {
        children: [ck, dk && (0, oe.jsx)(DV, {
          onBack: () => {
            Yk(!1)
          }
        })]
      })
    }
    const QY = (0, Xk.memo)((function(kk) {
      let {
        open: ek,
        show: Ck
      } = kk;
      return (0, uY.b)(ek, {
        idleOnly: !0
      }) ? (0, oe.jsx)(KY, {
        show: Ck,
        open: ek
      }) : null
    }));
    Ck(5289);
    var JY = Ck(5620),
      PY = Ck(2114),
      xY = Ck(4639),
      cY = Ck(5316),
      AY = Ck(5306),
      yY = Ck(2013),
      UY = Ck(5492),
      RY = Ck(5321),
      lY = Ck(5676),
      pY = Ck(3521),
      nY = Ck(5921),
      fY = Ck(3517),
      ZY = Ck(3288),
      aY = Ck(7937),
      qY = Ck(5342);
    const bY = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function rY(kk, ek) {
      const [Sk] = (0, Xk.useState)(ZY.k), [Tk, wk] = (0, Xk.useState)(!1);
      Sk && ek && !Tk && wk(!0),
        function(kk) {
          const ek = (0, lk.y)(),
            Sk = kk && !ek;
          (0, Xk.useEffect)((() => {
            if (!Sk) return;
            let kk = null,
              ek = null,
              Xk = null;
            const Tk = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, qY.getBillingClient)().purchaseUnderWay,
              wk = () => {
                var Ck;
                null === (Ck = Xk) || void 0 === Ck || Ck(), Xk = null, null !== kk && (clearTimeout(kk), kk = null), null !== ek && (clearTimeout(ek), ek = null)
              },
              ik = () => {
                (0, aY.k)(!1), (0, aY.h)(!1), wk(), kk = setTimeout((() => {
                  kk = null, Xk = (0, eV.h)((() => {
                    Xk = null, Tk() ? ik() : ((0, aY.k)(!0), ek = setTimeout((() => {
                      ek = null, Xk = (0, eV.h)((() => {
                        Xk = null, Tk() ? ik() : (0, aY.h)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => Ck(7920))).then((kk => {
                      kk.startBackgroundGameSetup()
                    }), (kk => {
                      console.warn("Background game setup: its chunk failed to load", kk)
                    })))
                  }))
                }), 2e3)
              };
            for (const Ck of bY) window.addEventListener(Ck, ik, {
              capture: !0,
              passive: !0
            });
            return ik(), () => {
              for (const kk of bY) window.removeEventListener(kk, ik, {
                capture: !0
              });
              wk(), (0, aY.k)(!1), (0, aY.h)(!1)
            }
          }), [Sk])
        }(Sk && Tk && kk)
    }
    var MY = Ck(3402),
      jY = Ck(5853),
      LY = Ck(5881),
      zY = Ck(5908),
      hY = Ck(5912);

    function DY(kk) {
      let {
        giftRecipient: ek,
        selfName: Ck,
        inputRef: Xk,
        pickerRef: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Vk.D)(), wk = (0, hY.f)(), {
        suggestions: ik,
        loaded: Gk
      } = (0, hY.g)({
        selfName: Ck,
        max: wk ? void 0 : 0
      }), {
        query: Yk,
        via: dk,
        recipient: uk,
        recipientCosmetics: Kk
      } = ek, Qk = Yk.trim().toLowerCase(), Jk = "search" !== dk && Qk ? ik.find((kk => kk.name.toLowerCase() === Qk)) : void 0, Pk = "" !== Qk && !Jk, {
        showPicker: xk,
        showChooseFriendLink: ck,
        typeNameInstead: Ak,
        chooseFriendInstead: yk
      } = (0, hY.d)({
        pickerOn: wk,
        suggestions: ik,
        loaded: Gk,
        typedName: Pk,
        friendChosen: void 0 !== Jk,
        inputRef: Xk
      }), Uk = (0, oe.jsx)(LY.c, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: Tk("socialBar:enterPlayerName"),
        giftRecipient: ek,
        inputRef: Xk,
        text: Yk
      });
      return wk ? xk ? (0, oe.jsx)(zY.f, {
        className: "CosmeticShopGiftPicker",
        handleRef: Sk,
        suggestions: ik,
        loaded: Gk,
        chosenName: null !== (Rk = null === Jk || void 0 === Jk ? void 0 : Jk.name) && void 0 !== Rk ? Rk : null,
        chosenCosmetics: Jk ? Kk : null,
        pending: void 0 !== Jk && "pending" === uk.status,
        onChoose: kk => {
          "gift" !== (0, pY.o)(Yk) && (0, Lk.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), ek.choose(kk.name, kk.kind)
        },
        onTypeNameInstead: Ak
      }) : (0, oe.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [Uk, ck && (0, oe.jsx)(zY.e, {
          onClick: () => {
            yk(), Pk && ek.clear()
          }
        })]
      }) : Uk;
      var Rk
    }
    var EY = Ck(5822),
      sY = Ck(5624),
      IY = Ck(2121),
      tY = Ck(7206),
      WY = Ck(6675),
      HY = Ck(6305);

    function vY(kk) {
      let {
        wearer: ek
      } = kk;
      return (0, oe.jsx)(HY.d, {
        className: "HyperRankShowcase",
        wearer: ek,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var mY = Ck(5795),
      OY = Ck(3448);
    const gY = Ck.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function NY() {
      (0, OY.g)(gY, {
        lowPriority: !1
      })
    }

    function BY() {
      const {
        t: kk
      } = (0, Vk.D)(), [ek, Ck] = (0, Xk.useState)("starting"), Sk = (0, Xk.useRef)(null), Tk = (0, tC.b)(), wk = (0, Xk.useRef)(null), ik = (0, Xk.useCallback)((() => {
        const kk = Sk.current;
        null !== kk.error && kk.load();
        const ek = kk.play();
        wk.current = ek, ek.catch((kk => {
          (0, tY.b)("Failed to play Super Rank video", kk), Tk.current && wk.current === ek && Ck("failed")
        }))
      }), [Tk]);
      return (0, Xk.useEffect)((() => {
        const kk = Sk.current;
        let ek;

        function Ck() {
          clearTimeout(ek), ek = setTimeout(ik, 3e3)
        }
        return ik(), kk.addEventListener("ended", Ck), () => {
          clearTimeout(ek), kk.removeEventListener("ended", Ck)
        }
      }), [ik]), (0, oe.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, oe.jsx)("video", {
          ref: Sk,
          src: `${sC.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: gY,
          muted: !0,
          playsInline: !0,
          controls: "playing" === ek,
          onPlaying: () => {
            Ck("playing")
          },
          onError: () => {
            Ck("failed")
          }
        }), ("failed" === ek || "loading" === ek) && (0, oe.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, oe.jsx)(Nk.d, {
            ariaLabel: kk("general:play"),
            loading: "loading" === ek,
            onClick: () => {
              Ck("loading"), ik()
            },
            touchPressOn: "pointerup",
            children: (0, oe.jsx)(Bk.c, {
              name: "play"
            })
          })
        })]
      })
    }

    function FY(kk) {
      let {
        tierId: ek,
        wearer: Ck,
        onBack: Xk,
        cta: Sk,
        recipient: Tk,
        afterCta: wk
      } = kk;
      const {
        t: ik
      } = (0, Vk.D)(), Gk = "hyper" === (0, pe.j)(ek).look;
      return (0, oe.jsxs)("div", {
        className: dC()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Gk
        }),
        children: [(0, oe.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, oe.jsx)(Nk.b, {
            className: "StoreDetailBackButton",
            onClick: Xk,
            padBack: !0,
            showPress: !0,
            children: ik("general:back")
          }), (0, oe.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, oe.jsx)(pe.c, {
              tierId: ek
            })
          }), Tk]
        }), (0, oe.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Gk && (0, oe.jsx)(vY, {
            wearer: Ck
          }), !Gk && (0, oe.jsx)(BY, {}), (0, oe.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Gk && (0, oe.jsx)(mY.b, {}), !Gk && (0, oe.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, oe.jsx)(WY.d, {
                tierId: ek
              })
            }), (0, oe.jsxs)("div", {
              className: "StoreTileActions",
              children: [Sk, wk]
            })]
          })]
        })]
      })
    }
    var kd = Ck(5967),
      ed = Ck(5635);

    function Cd() {
      const {
        t: kk
      } = (0, Vk.D)();
      return (0, oe.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, oe.jsxs)("li", {
          children: [(0, oe.jsx)(Bk.c, {
            name: "check"
          }), (0, oe.jsx)(EY.h, {
            text: kk("store:colourfulNames")
          })]
        }), (0, oe.jsxs)("li", {
          children: [(0, oe.jsx)(Bk.c, {
            name: "check"
          }), kk("store:perkCapes")]
        }), (0, oe.jsxs)("li", {
          children: [(0, oe.jsx)(Bk.c, {
            name: "check"
          }), kk((0, Me.e)().key)]
        }), (0, oe.jsxs)("li", {
          children: [(0, oe.jsx)(Bk.c, {
            name: "check"
          }), kk("store:perkFriends", {
            count: (0, Ze.e)(["super"])
          })]
        })]
      })
    }

    function Xd(kk, ek) {
      return 1 === ek ? kk("store:oneDayLeft") : kk("store:daysLeft", {
        days: ek
      })
    }

    function Sd(kk) {
      let {
        daysLeft: ek,
        totalDays: Ck,
        urgent: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Vk.D)(), Tk = Ck > 0 ? Math.min(1, Math.max(.03, ek / Ck)) : 1;
      return (0, oe.jsxs)("div", {
        className: dC()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Xk
        }),
        children: [(0, oe.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Xd(Sk, ek)
        }), (0, oe.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, oe.jsx)("i", {
            style: {
              width: 100 * Tk + "%"
            }
          })
        })]
      })
    }

    function od(kk) {
      var ek;
      let {
        state: Ck,
        urgent: Sk,
        daysLeft: Tk,
        totalDays: wk,
        recipientHasSuperRank: ik,
        busy: Gk,
        highlight: Yk,
        onOpen: dk,
        onAct: uk,
        onNeedRecipient: Kk,
        wearer: Qk,
        live: Jk,
        portrait: Pk,
        half: xk = !1
      } = kk;
      const {
        t: ck
      } = (0, Vk.D)(), Ak = Date.now(), yk = (0, pe.p)(Ak), Uk = "hyper" === yk.look, Rk = (0, WT.h)(), lk = Uk ? void 0 : NY, pk = (0, EY.r)(Ck), nk = (0, pe.t)(Ak), {
        days: fk
      } = nk.product, Zk = ck("store:recipientHasSuperRank", {
        giftDays: fk
      }), ak = null === (ek = iC("subscribed" === Ck)) || void 0 === ek ? void 0 : ek.text, qk = Uk && !pk && "subscribed" !== Ck && "pending" !== Ck && (0, eC.subscriptionsSold)(), [bk, rk] = (0, Xk.useState)(!0), [Mk, jk] = (0, Xk.useState)(!1), Lk = (0, Xk.useContext)(kd.e), zk = (0, Xk.useRef)(null);
      return (0, ed.d)(zk), (0, oe.jsx)(KC.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: dC()("StoreTile StoreSuperRankTile", {
          StoreTileGift: pk,
          BoxLiftByOffset: pk,
          StoreSuperRankTileUrgent: Sk,
          StoreSuperRankTileWithChip: ik,
          StoreSuperRankTileGiftReady: "gift" === Ck,
          StoreHyperRankTile: Uk,
          StoreHyperRankTileHalf: xk,
          StoreHyperRankTileButtonsAside: xk || null === Rk,
          StoreHyperRankTileInGameAds: xk && (0, Me.f)(),
          StoreHyperRankTileWeekly: qk && Mk
        }),
        ...(0, EY.o)(ck(yk.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: lk,
        onFocus: lk,
        onClick: dk,
        children: (0, oe.jsxs)("div", {
          className: "StoreTileClip",
          children: [Uk && (0, oe.jsx)(HY.d, {
            className: "StoreHyperRankTileStage",
            wearer: Qk,
            active: Jk && !Lk,
            turnable: !0
          }), !Uk && (0, oe.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${yk.artUrl})`
            }
          }), pk && (0, oe.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, oe.jsxs)("div", {
            className: "StoreTileContent",
            children: [ik && (0, oe.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: Zk,
              children: Zk
            }), (0, oe.jsx)("div", {
              ref: zk,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, oe.jsx)(pe.c, {
                tierId: (0, ne.i)(Ak).id
              })
            }), pk && (0, oe.jsx)("div", {
              className: "StoreTilePitch",
              children: ck("store:giftPitch", {
                days: fk
              })
            }), "recharge" === Ck && (0, oe.jsx)(Sd, {
              daysLeft: Tk,
              totalDays: wk,
              urgent: Sk
            }), ak && (0, oe.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, oe.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: ak
              })
            }), Uk && (0, oe.jsx)(mY.d, {
              portrait: Pk,
              summary: xk
            }), !Uk && (0, oe.jsx)(Cd, {}), (0, oe.jsxs)("div", {
              className: "StoreTileActions",
              children: [qk && (0, oe.jsx)(VC.b, {
                onOfferedChange: rk,
                onWeeklyShownChange: jk,
                advertisesPass: !0
              }), (0, IY.h)(nk.product.tierId, Ak) && (0, oe.jsx)(EY.l, {
                state: Ck,
                item: "superRank",
                price: nk.price,
                busy: Gk,
                highlight: Yk,
                quiet: qk && bk,
                onAct: uk,
                onNeedRecipient: Kk
              }), "needsRecipient" === Ck && (0, oe.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: ck("store:pickRecipientFirst")
              }), Sk && (0, oe.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === Tk ? ck((0, Me.e)().endsInOneDayKey) : ck((0, Me.e)().endsInDaysKey, {
                  days: Tk
                })
              })]
            })]
          })]
        })
      })
    }
    var Td = Ck(2112),
      wd = Ck(1378),
      Gd = Ck(5771),
      Vd = Ck(2027),
      Yd = Ck(2116),
      dd = Ck(40190);

    function ud(kk) {
      let {
        character: ek,
        drawn: Ck,
        onDrawn: Sk
      } = kk;
      const Tk = (0, Xk.useRef)(null);
      if ((0, Xk.useContext)(kd.e)) return null;
      const wk = (0, dd.e)(ek);
      return (0, oe.jsx)("div", {
        className: dC()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Ck
        }),
        children: (0, oe.jsx)(yV.e, {
          ref: Tk,
          framing: "store",
          turntableFromYaw: Ck ? wk.yaw : null,
          loadingCover: Ck,
          onReady: () => {
            var kk, Ck;
            null === (kk = Tk.current) || void 0 === kk || kk.setOrbit(wk), null === (Ck = Tk.current) || void 0 === Ck || Ck.setAllCosmetics(Yd.b[ek].cosmetics)
          },
          onDrawn: Sk
        })
      })
    }
    var Kd = Ck(5601),
      Qd = Ck(5603);
    const Jd = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Pd = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function xd(kk) {
      var ek;
      let {
        tile: Ck,
        seasonPass: Sk,
        canGoLive: Tk,
        live: wk,
        busy: ik,
        highlight: Gk,
        onLiveStart: Yk,
        onLiveEnd: dk,
        onOpen: uk,
        onAct: Kk,
        onNeedRecipient: Qk
      } = kk;
      const {
        t: Jk
      } = (0, Vk.D)(), {
        pack: Pk,
        state: xk
      } = Ck, ck = PY.c[Pk], Ak = (0, PY.e)(Pk), yk = (0, MY.n)(Pk), Uk = UY.g[yk], Rk = Pd.has(yk), {
        tier: lk
      } = ck, pk = (0, Qd.g)(Pk), nk = "legendary" === lk || "mythic" === lk || "ultra" === lk, fk = (0, Xk.useRef)(null);
      (0, Vd.c)(fk, "epic" === lk || nk || Rk);
      const [Zk, ak] = (0, Xk.useState)(!1);
      return !wk && Zk && ak(!1), (0, oe.jsx)(KC.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: fk,
        className: dC()("StoreCharacterCard", Jd[lk], {
          StoreCharacterCardOwned: "owned" === xk || "recipientOwns" === xk,
          StoreCharacterCardGift: (0, EY.r)(xk),
          BoxLiftByOffset: (0, EY.r)(xk),
          StoreCharacterCardItem: void 0 === Ak
        }),
        onPointerMove: kk => {
          "mouse" !== kk.pointerType || 0 === kk.movementX && 0 === kk.movementY || !Tk || wk || void 0 === Ak || Yk()
        },
        onPointerLeave: dk,
        children: (0, oe.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, oe.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: Uk && (0, oe.jsx)(Uk, {
              simple: !0
            })
          }), nk && (0, oe.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, oe.jsxs)(Qe.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, Td.d)({
              kind: "pack",
              pack: Pk
            }, Date.now()),
            "data-store-item": Pk,
            onClick: kk => {
              (0, wd.c)(kk) && (kk.preventDefault(), uk())
            },
            children: [(0, oe.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, oe.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, oe.jsx)("div", {
                className: dC()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: Zk
                }),
                style: {
                  backgroundImage: `url(${(0,MY.v)(Pk)})`
                }
              }), wk && void 0 !== Ak && (0, oe.jsx)(ud, {
                character: Ak,
                drawn: Zk,
                onDrawn: () => {
                  ak(!0)
                }
              })]
            }), (0, oe.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (ek = ck.displayName) && void 0 !== ek ? ek : Pk
            }), (0, oe.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, oe.jsx)(Kd.b, {
                tier: lk
              }), pk.length > 0 && (0, oe.jsx)("span", {
                className: dC()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: pk.length > 1
                }),
                children: pk.map((kk => {
                  let {
                    icon: ek,
                    label: Ck
                  } = kk;
                  return (0, oe.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, oe.jsx)(Bk.c, {
                      name: ek,
                      className: "StoreCharacterAnimatedIcon"
                    }), Ck]
                  }, ek)
                }))
              }), null !== Sk && (0, Gd.z)(Sk, Pk) && (0, oe.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: Jk("store:inBlockPass", {
                  emoji: Sk.emoji
                })
              })]
            })]
          }), (0, oe.jsx)("div", {
            className: "StoreCharacterScrim"
          }), Rk && (0, oe.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, oe.jsx)(vV, {})
          }), (0, oe.jsx)(Qd.d, {
            labels: pk,
            iconOnly: !0,
            className: dC()({
              PackAnimationBadgesBelowOwned: "owned" === xk
            })
          }), "owned" === xk && (0, oe.jsx)("span", {
            className: "StoreCharacterOwned",
            title: Jk("general:owned"),
            "aria-label": Jk("general:owned"),
            children: (0, oe.jsx)(Bk.c, {
              name: "check"
            })
          }), (0, oe.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, oe.jsx)(EY.l, {
              state: xk,
              item: Pk,
              price: (0, xY.f)(Pk),
              busy: ik,
              highlight: Gk,
              onAct: Kk,
              onNeedRecipient: Qk
            })
          })]
        })
      })
    }

    function cd(kk) {
      let {
        tiles: ek,
        busy: Ck,
        highlightItem: Sk,
        onOpen: Tk,
        onAct: wk,
        onNeedRecipient: ik,
        livePack: Gk,
        setLivePack: Vk
      } = kk;
      const [Yk] = (0, Xk.useState)(ZY.k), dk = (0, WT.h)();
      return (0, oe.jsx)("div", {
        className: "StoreCharacterGrid",
        children: ek.map((kk => (0, oe.jsx)(xd, {
          tile: kk,
          seasonPass: dk,
          canGoLive: !Yk,
          live: Gk === kk.pack,
          busy: Ck,
          highlight: Sk === kk.pack,
          onLiveStart: () => {
            Vk(kk.pack)
          },
          onLiveEnd: () => {
            Vk((ek => ek === kk.pack ? null : ek))
          },
          onOpen: () => {
            Tk(kk.pack)
          },
          onAct: () => {
            wk(kk.pack)
          },
          onNeedRecipient: ik
        }, kk.pack)))
      })
    }
    const Ad = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      yd = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var Ud = Ck(795);
    const Rd = new URLSearchParams(window.location.search).has("storeFeatured"),
      ld = Rd || "featured" === Ud.c.store_featured_v1;
    var pd = Ck(40198),
      nd = Ck(10866),
      fd = Ck(10881),
      Zd = Ck(10863),
      qd = Ck(4706);
    const bd = [
      [1],
      [2],
      [1, 2],
      [1, 2, 1],
      [2, 3],
      [1, 2, 3],
      [3, 4],
      [3, 2, 3],
      [2, 3, 4],
      [1, 2, 3, 4]
    ];

    function rd(kk) {
      let {
        count: ek,
        lit: Ck = ek
      } = kk;
      const Xk = bd[Math.min(ek, 10) - 1];
      let Sk = 0;
      return (0, oe.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": Xk.length,
          "--clusterWidest": Math.max(...Xk)
        },
        "aria-hidden": !0,
        children: Xk.map(((kk, ek) => (0, oe.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: kk
          }, (() => {
            const kk = Sk++;
            return (0, oe.jsx)("img", {
              className: dC()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: kk >= Ck
              }),
              style: {
                "--coreIndex": kk
              },
              src: qd.d,
              alt: "",
              draggable: !1
            }, kk)
          }))
        }, ek)))
      })
    }

    function Md() {
      return (0, oe.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((kk, ek) => (0, oe.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * ek + 22.5 + "deg"
          }
        }, ek)))
      })
    }
    var jd = Ck(10838);

    function Ld(kk) {
      let {
        cluster: ek,
        burstFrom: Ck = null,
        children: Xk
      } = kk;
      return (0, oe.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, oe.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, oe.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== Ck && performance.now() - Ck < 1200 && (0, oe.jsx)(Md, {}, Ck), (0, oe.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((kk, ek) => (0, oe.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, ek)))
          }), ek]
        }), (0, oe.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: Xk
        })]
      })
    }

    function zd(kk, ek) {
      return Ck => {
        let {
          game: Xk,
          fewestCores: Sk
        } = Ck;
        return Sk <= kk && !ek.some((kk => {
          let {
            schematicId: ek
          } = kk;
          return ek === Xk.schematicId
        }))
      }
    }

    function hd(kk) {
      let {
        games: ek,
        joinable: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return 0 === ek.length ? null : (0, oe.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, oe.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: Xk("memberCores:storeGames")
        }), (0, oe.jsx)(jd.d, {
          games: ek,
          layout: "card",
          joinable: Ck,
          analyticsValue: "game",
          onClick: Qk.c
        })]
      })
    }

    function Dd(kk) {
      var ek, Ck;
      let {
        offer: {
          games: Sk,
          levels: Tk
        },
        active: wk,
        waiting: ik,
        onSubscribed: Gk,
        onNoneSold: Yk
      } = kk;
      const {
        t: dk
      } = (0, Vk.D)(), {
        plans: uk,
        loadFailed: Kk,
        retry: Qk,
        purchaseUnderWay: Jk,
        subscribeHeld: Pk,
        notice: xk,
        subscribePlan: ck
      } = (0, RC.c)(de.d), [Ak, yk] = (0, Xk.useState)(null), Uk = 0 === (null === uk || void 0 === uk ? void 0 : uk.length) && null === xk;
      (0, Xk.useEffect)((() => {
        Uk && Yk()
      }), [Uk, Yk]);
      const Rk = null !== (ek = null === (Ck = (0, nd.h)(uk, Ak)) || void 0 === Ck ? void 0 : Ck.cores) && void 0 !== ek ? ek : Tk[0];
      return (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsx)(Ld, {
          cluster: (0, oe.jsx)(rd, {
            count: Rk
          }, Rk),
          children: (0, me.I)(Rk)
        }), (0, oe.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [Kk && (0, oe.jsx)(nd.g, {
            retry: Qk
          }), !Kk && (0, oe.jsx)(nd.d, {
            plans: ik ? null : uk,
            loadingLevels: Tk,
            nK: {
              cores: Ak,
              set: yk
            },
            actionLabel: kk => dk("payments:subscribe", {
              price: kk
            }),
            busy: Jk,
            paymentPending: Pk,
            notice: xk,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: kk => {
              ck(kk, "memberCores").then((kk => {
                "completed" === (null === kk || void 0 === kk ? void 0 : kk.kind) && Gk()
              }))
            }
          })]
        }), (0, oe.jsx)(hd, {
          games: Sk,
          joinable: zd(Rk, wk)
        })]
      })
    }

    function Ed(kk) {
      var ek, Ck, Sk;
      let {
        games: Tk,
        mine: wk,
        subscription: ik,
        awaitingCores: Gk,
        arrivedAt: Yk,
        canJoin: dk
      } = kk;
      const {
        t: uk
      } = (0, Vk.D)(), Kk = (0, RC.f)(ik), [Jk, Pk] = (0, Xk.useState)(null), xk = null !== (ek = null === wk || void 0 === wk ? void 0 : wk.ownedCores) && void 0 !== ek ? ek : 0, ck = null !== (Ck = null === wk || void 0 === wk ? void 0 : wk.freeCores) && void 0 !== Ck ? Ck : 0, Ak = xk > 0 && null !== Jk && Jk > xk && null !== Kk && void 0 !== Kk && Kk.levels.includes(Jk) ? Jk : null, yk = null === Ak ? 0 : Ak - xk, Uk = null !== (Sk = null === wk || void 0 === wk ? void 0 : wk.active) && void 0 !== Sk ? Sk : [], Rk = (0, oe.jsx)(hd, {
        games: Tk,
        joinable: zd(ck + yk, Uk)
      }, "games");
      return (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsxs)(Ld, {
          burstFrom: Yk,
          cluster: (0, oe.jsx)(rd, {
            count: null !== Ak && void 0 !== Ak ? Ak : Math.max(xk, 1),
            lit: ck + yk
          }, `${xk}/${ck}/${Ak}`),
          children: [null !== Ak && (0, me.I)(Ak), null === Ak && null !== wk && xk > 0 && (0, oe.jsx)(Zd.c, {
            mine: wk,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === xk && Gk && uk("creatorPurchase:awaitingCores")]
        }), dk && Rk, (0, oe.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== Kk && (0, oe.jsx)(fd.c, {
            upgrading: Kk,
            quiet: dk,
            nK: {
              cores: Jk,
              set: Pk
            }
          }), (0, oe.jsx)(Nk.g, {
            className: "StoreMemberCoresMine",
            to: pC.g,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: Qk.c,
            children: uk("memberCores:title")
          })]
        }), !dk && Rk]
      })
    }
    const sd = (0, Xk.memo)((function(kk) {
      var ek, Ck, Sk, wk;
      let {
        offer: ik,
        onNoneSold: Gk
      } = kk;
      const {
        t: Yk
      } = (0, Vk.D)(), dk = (0, Xk.useRef)(null);
      (0, Vd.c)(dk);
      const {
        data: uk,
        failed: Kk
      } = (0, yC.g)(), Qk = function(kk) {
        const [ek, Ck] = (0, Xk.useState)(null), Sk = (0, Xk.useRef)(null);
        return (0, Xk.useEffect)((() => {
          null === kk ? Ck(null) : null !== Sk.current && kk > Sk.current && Ck(performance.now()), Sk.current = kk
        }), [kk]), ek
      }(null === uk ? null : uk.ownedCores), Jk = (0, Oe.f)(UC.m, !0), {
        userContext: Pk
      } = (0, Tk.b)(), xk = (0, Xk.useRef)(Pk.whamm);
      xk.current = Pk.whamm;
      const [ck, Ak] = (0, Xk.useState)(void 0), yk = ck === Pk.whamm;
      (0, pd.c)({
        waiting: yk,
        store: yC.e,
        data: uk,
        arrived: kk => {
          var ek;
          return (null !== (ek = null === kk || void 0 === kk ? void 0 : kk.ownedCores) && void 0 !== ek ? ek : 0) > 0
        },
        onArrived: () => {
          Ak(void 0)
        },
        onGaveUp: () => {
          Ak(void 0)
        }
      });
      const Uk = (null !== (ek = null === uk || void 0 === uk ? void 0 : uk.ownedCores) && void 0 !== ek ? ek : 0) > 0 || null !== Jk.subscription || yk,
        Rk = ik.games.some(zd(null !== (Ck = null === uk || void 0 === uk ? void 0 : uk.freeCores) && void 0 !== Ck ? Ck : 0, null !== (Sk = null === uk || void 0 === uk ? void 0 : uk.active) && void 0 !== Sk ? Sk : []));
      return (0, oe.jsxs)(KC.e, {
        ref: dk,
        level: 3,
        size: "medium",
        surface: "content",
        className: dC()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: Rk
        }),
        "data-store-item": "memberCores",
        children: [(0, oe.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, oe.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, oe.jsx)(Bk.c, {
              name: "gamepad"
            }), Yk("memberCores:stepJoin")]
          }), (0, oe.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, oe.jsx)(Bk.c, {
              name: "star"
            }), Yk("memberCores:stepPerks")]
          })]
        }), !Uk && (0, oe.jsx)(Dd, {
          offer: ik,
          active: null !== (wk = null === uk || void 0 === uk ? void 0 : uk.active) && void 0 !== wk ? wk : [],
          waiting: !Jk.loaded && !Jk.loadFailed || null === uk && !Kk,
          onSubscribed: () => {
            Ak(xk.current), Jk.reload()
          },
          onNoneSold: Gk
        }), Uk && (0, oe.jsx)(Ed, {
          games: ik.games,
          mine: uk,
          subscription: Jk,
          awaitingCores: yk,
          arrivedAt: Qk,
          canJoin: Rk
        })]
      })
    }));
    var Id = Ck(40207),
      td = Ck(4675),
      Wd = Ck(40215),
      Hd = Ck(4652),
      vd = Ck(4661);

    function md() {
      (0, vd.i)(), jC()
    }

    function Od() {
      const {
        t: kk
      } = (0, Vk.D)();
      return (0, oe.jsxs)(KC.e, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, oe.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, oe.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: Wd.g,
            alt: "",
            draggable: !1
          }), (0, oe.jsx)(Bk.c, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, oe.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: kk("giftCard:subline")
        }), (0, oe.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, oe.jsxs)(Nk.i, {
            className: "GiftCardStoreTileBuy",
            onClick: Hd.e,
            ariaLabel: kk("giftCard:storeTileBuyLabel"),
            children: [kk("general:buy"), " ", (0, oe.jsx)(Bk.c, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, oe.jsx)(Nk._, {
            className: "GiftCardStoreTileRedeem",
            onClick: md,
            children: kk("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var gd = Ck(3410);

    function Nd() {
      const {
        t: kk
      } = (0, Vk.D)(), ek = (0, ZC.i)(), [Ck, Sk] = (0, Xk.useState)(!1), Tk = (0, Xk.useCallback)((() => {
        Sk(!0)
      }), []);
      return null === ek || Ck ? null : (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsx)(Id.e, {
          title: kk("memberCores:planName")
        }), (0, oe.jsx)(sd, {
          offer: ek,
          onNoneSold: Tk
        })]
      })
    }

    function Bd(kk) {
      let {
        mountAtOnce: ek,
        children: Ck
      } = kk;
      const Sk = (0, Xk.useRef)(null),
        [Tk, wk] = (0, Xk.useState)(ek),
        ik = (0, RV.e)();
      return (0, Xk.useLayoutEffect)((() => {
        const kk = Sk.current;
        kk && kk.getBoundingClientRect().top < kk.parentElement.getBoundingClientRect().bottom && wk(!0)
      }), []), Tk || ik ? (0, oe.jsx)(oe.Fragment, {
        children: Ck
      }) : (0, oe.jsx)("div", {
        ref: Sk
      })
    }

    function Fd(kk) {
      const [ek, Ck] = (0, Xk.useState)(null), [Sk, Tk] = (0, Xk.useState)(kk.hidden);
      Sk !== kk.hidden && (Tk(kk.hidden), kk.hidden || Ck(null));
      const wk = (0, RV.e)(),
        ik = (0, Xk.useRef)(!1);
      return (wk || kk.mountAtOnce || kk.hidden) && (ik.current = !0), ik.current ? (0, oe.jsx)(kd.e.Provider, {
        value: kk.hidden,
        children: (0, oe.jsx)(Xu, {
          ...kk,
          livePack: ek,
          setLivePack: Ck
        })
      }) : (0, oe.jsx)(eu, {
        layout: kk.layout,
        portrait: kk.portrait,
        bundlesShown: null === kk.bundleGift || !(0, Gk.isMobileApp)(),
        dailyDrop: !!kk.dailyDropTile,
        dealBanner: kk.dealBanner ? kk.dealPackCount : 0
      })
    }

    function ku(kk) {
      let {
        count: ek,
        className: Ck
      } = kk;
      return (0, oe.jsx)(oe.Fragment, {
        children: Array.from({
          length: ek
        }, ((kk, ek) => (0, oe.jsx)("div", {
          className: dC()("StoreSkeletonBlock", Ck)
        }, ek)))
      })
    }

    function eu(kk) {
      let {
        layout: ek,
        portrait: Ck,
        bundlesShown: Xk,
        dailyDrop: Sk,
        dealBanner: Tk
      } = kk;
      const {
        t: wk
      } = (0, Vk.D)(), {
        packTiles: ik,
        featuredTiles: Gk,
        otherCharacterTiles: Yk,
        featuredBand: dk,
        rankHalf: uk
      } = Cu(ek, Ck), Kk = Xk ? (0, gd.b)().length : 0, Qk = null !== ek.superRank && (0, oe.jsx)("div", {
        className: dC()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, pe.p)(Date.now()).look,
          StoreSkeletonRankHalf: uk,
          StoreSkeletonRankEnding: !uk && ek.superRank.urgent && (0, eC.subscriptionsSold)()
        })
      }), Jk = (0, oe.jsx)(ku, {
        count: Tk > 0 ? 1 : 0,
        className: dC()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: Tk > 1
        })
      }), Pk = (0, oe.jsx)(ku, {
        count: Kk,
        className: "StoreSkeletonBundle"
      });
      return (0, oe.jsxs)(oe.Fragment, {
        children: [(Kk > 0 || Sk || Tk > 0) && (0, oe.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!Sk && Jk, (Kk > 0 || Sk) && (0, oe.jsxs)("div", {
            className: dC()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === Kk
            }),
            children: [Sk && (0, oe.jsx)(ku, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), Sk && Tk > 0 && (0, oe.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: Jk
            }), Kk > 0 && (0, oe.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: Pk
            })]
          })]
        }), Qk && !uk && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(Id.e, {
            title: wk("store:rank")
          }), Qk]
        }), dk && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(Id.e, {
            title: wk("store:featured")
          }), (0, oe.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, oe.jsxs)("div", {
              className: dC()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: uk
              }),
              style: {
                "--featuredCount": Gk.length
              },
              children: [uk && Qk, (0, oe.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, oe.jsx)(ku, {
                  count: Gk.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), ik.length > 0 && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(Id.e, {
            title: wk("store:bundles")
          }), (0, oe.jsx)("div", {
            className: "StorePackGrid",
            children: (0, oe.jsx)(ku, {
              count: ik.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, oe.jsx)(Id.e, {
          title: wk("store:characters")
        }), (0, oe.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, oe.jsx)(ku, {
            count: Yk.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function Cu(kk, ek) {
      const Ck = kk.packs.filter((kk => void 0 === (0, PY.e)(kk.pack) && !(0, PY.h)(kk.pack))),
        Xk = kk.packs.filter((kk => void 0 !== (0, PY.e)(kk.pack))),
        Sk = kk.packs.filter((kk => (0, PY.h)(kk.pack))),
        {
          featured: Tk,
          rest: wk
        } = ld ? function(kk, ek) {
          const Ck = new Map(kk.map((kk => [kk.pack, kk]))),
            Xk = kk => kk.flatMap((kk => {
              const ek = Ck.get(kk);
              return ek ? [ek] : []
            })),
            Sk = Xk(Ad),
            Tk = ek ? Sk.slice(0, Sk.length - Sk.length % 2) : Sk,
            wk = new Set([...Ad, ...yd]),
            ik = kk.filter((kk => !wk.has(kk.pack)));
          return {
            featured: Tk,
            rest: [...Sk.slice(Tk.length), ...Xk(yd), ...ik]
          }
        }(Xk, ek) : {
          featured: [],
          rest: Xk
        },
        ik = Tk.length > 0;
      return {
        packTiles: Ck,
        itemTiles: Sk,
        featuredTiles: Tk,
        otherCharacterTiles: wk,
        featuredBand: ik,
        rankHalf: ik && null !== kk.superRank && "hyper" === (0, pe.p)(Date.now()).look
      }
    }
    const Xu = (0, Xk.memo)(Su, ((kk, ek) => ek.hidden));

    function Su(kk) {
      let {
        layout: ek,
        livePack: Ck,
        setLivePack: Sk,
        mountAtOnce: Tk,
        bundleGift: wk,
        superRankTotalDays: ik,
        busy: Gk,
        highlightItem: Yk,
        onOpen: dk,
        onAct: uk,
        onNeedRecipient: Kk,
        dailyDropTile: Qk,
        dealBanner: Jk,
        rankWearer: Pk,
        portrait: xk,
        memberCoresShown: ck
      } = kk;
      const {
        t: Ak
      } = (0, Vk.D)(), yk = (0, td.h)(), {
        packTiles: Uk,
        itemTiles: Rk,
        featuredTiles: lk,
        otherCharacterTiles: pk,
        featuredBand: nk,
        rankHalf: fk
      } = Cu(ek, xk);
      (0, Xk.useEffect)((() => {
        !Rd && (0, Ud.i)("store_featured_v1") && (0, Ud.m)("store_featured_v1")
      }), []);
      const Zk = null === Ck,
        ak = null !== ek.superRank && (0, oe.jsx)(od, {
          state: ek.superRank.state,
          urgent: ek.superRank.urgent,
          daysLeft: ek.superRankDaysLeft,
          totalDays: ik,
          recipientHasSuperRank: ek.recipientHasSuperRank,
          wearer: Pk,
          live: Zk,
          portrait: xk,
          half: fk,
          busy: Gk,
          highlight: "superRank" === Yk,
          onOpen: () => {
            dk("superRank")
          },
          onAct: () => {
            uk("superRank")
          },
          onNeedRecipient: Kk
        });
      return (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsx)(sY.d, {
          className: "StoreSuperGems",
          gift: wk,
          highlightSku: Yk,
          leadingTile: Qk,
          afterLeadingTile: Jk
        }), ak && !fk && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(Id.e, {
            title: Ak("store:rank")
          }), ak]
        }), nk && (0, oe.jsxs)(oe.Fragment, {
          children: [(0, oe.jsx)(Id.e, {
            title: Ak("store:featured")
          }), (0, oe.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, oe.jsxs)("div", {
              className: dC()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: fk
              }),
              style: {
                "--featuredCount": lk.length
              },
              children: [fk && ak, (0, oe.jsx)(cd, {
                tiles: lk,
                busy: Gk,
                highlightItem: Yk,
                onOpen: dk,
                onAct: uk,
                onNeedRecipient: Kk,
                livePack: Ck,
                setLivePack: Sk
              })]
            })
          })]
        }), (0, oe.jsxs)(Bd, {
          mountAtOnce: Tk,
          children: [Uk.length > 0 && (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsx)(Id.e, {
              title: Ak("store:bundles")
            }), (0, oe.jsx)("div", {
              className: "StorePackGrid",
              children: Uk.map((kk => (0, oe.jsx)(EY.d, {
                pack: kk.pack,
                state: kk.state,
                busy: Gk,
                onOpen: () => {
                  dk(kk.pack)
                },
                onAct: () => {
                  uk(kk.pack)
                },
                onNeedRecipient: Kk
              }, kk.pack)))
            })]
          }), (0, oe.jsxs)(Bd, {
            mountAtOnce: Tk,
            children: [(0, oe.jsx)(Id.e, {
              title: Ak("store:characters")
            }), (0, oe.jsx)(cd, {
              tiles: pk,
              busy: Gk,
              highlightItem: Yk,
              onOpen: dk,
              onAct: uk,
              onNeedRecipient: Kk,
              livePack: Ck,
              setLivePack: Sk
            }), Rk.length > 0 && (0, oe.jsxs)(oe.Fragment, {
              children: [(0, oe.jsx)(Id.e, {
                title: Ak("store:premiumItems")
              }), (0, oe.jsx)(cd, {
                tiles: Rk,
                busy: Gk,
                highlightItem: Yk,
                onOpen: dk,
                onAct: uk,
                onNeedRecipient: Kk,
                livePack: Ck,
                setLivePack: Sk
              })]
            }), yk && (0, oe.jsxs)(oe.Fragment, {
              children: [(0, oe.jsx)(Id.e, {
                title: Ak("giftCard:storeTileTitle")
              }), (0, oe.jsx)(Od, {})]
            }), ck && (0, oe.jsx)(Nd, {})]
          })]
        })]
      })
    }
    var ou = Ck(39745),
      Tu = Ck(4654);

    function wu(kk) {
      let {
        giftName: ek,
        onChooseRecipient: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return ek ? (0, oe.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Xk("store:giftFor", {
          name: ek
        }),
        children: [pY.c, " ", Xk("store:giftFor", {
          name: ek
        })]
      }) : (0, oe.jsxs)("div", {
        ...(0, Nk.gb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Ck,
        children: [pY.c, " ", Xk("store:chooseRecipient")]
      })
    }

    function iu(kk) {
      return (0, ne.c)(Date.now()) ? (0, oe.jsx)(Vu, {
        ...kk
      }) : (0, oe.jsx)(Gu, {
        ...kk
      })
    }

    function Gu(kk) {
      let {
        state: ek,
        wearer: Ck,
        mode: Xk,
        giftName: Sk,
        busy: Tk,
        highlight: wk,
        purchaseError: ik,
        onBack: Gk,
        onChooseRecipient: Yk,
        onAct: dk
      } = kk;
      const {
        t: uk
      } = (0, Vk.D)(), Kk = iC("gift" !== Xk);
      return (0, oe.jsx)(FY, {
        tierId: le.v.id,
        wearer: Ck,
        onBack: Gk,
        recipient: "gift" === Xk && (0, oe.jsx)(wu, {
          giftName: Sk,
          onChooseRecipient: Yk
        }),
        cta: (0, oe.jsx)(EY.l, {
          state: ek,
          item: "superRank",
          price: (0, pe.t)(Date.now()).price,
          busy: Tk,
          highlight: wk,
          onAct: dk,
          onNeedRecipient: Yk
        }),
        afterCta: (0, oe.jsxs)(oe.Fragment, {
          children: [Kk && (0, oe.jsx)("span", {
            className: "StoreTileNote",
            children: Kk.text
          }), (null === Kk || void 0 === Kk ? void 0 : Kk.manageUrl) && (0, oe.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Kk.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: kk => {
              (0, Tu.f)(kk, Kk.manageUrl)
            },
            children: uk("payments:manageSubscription")
          }), ik && (0, oe.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: uk(ik)
          })]
        })
      })
    }

    function Vu(kk) {
      let {
        state: ek,
        daysLeft: Ck,
        wearer: Sk,
        mode: Tk,
        giftName: wk,
        busy: ik,
        highlight: Gk,
        purchaseError: Yk,
        onBack: dk,
        onChooseRecipient: uk,
        onAct: Kk
      } = kk;
      const {
        t: Qk
      } = (0, Vk.D)(), Jk = Date.now(), Pk = "gift" !== Tk, xk = Pk && "subscribed" === ek, ck = Pk && !xk && "pending" !== ek && (0, eC.subscriptionsSold)(), [Ak, yk] = (0, Xk.useState)(!0);
      return (0, oe.jsx)(FY, {
        tierId: le.f.id,
        wearer: Sk,
        onBack: dk,
        recipient: !Pk && (0, oe.jsx)(wu, {
          giftName: wk,
          onChooseRecipient: uk
        }),
        cta: (0, oe.jsxs)(oe.Fragment, {
          children: ["recharge" === ek && Ck > 0 && (0, oe.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Xd(Qk, Ck)
          }), ck && (0, oe.jsx)(VC.b, {
            onOfferedChange: yk,
            prefetch: !0,
            advertisesPass: !0
          }), Pk && (0, oe.jsx)(Ne, {}), !xk && (0, IY.h)(le.f.id, Jk) && (0, oe.jsx)(EY.l, {
            state: ek,
            item: "superRank",
            price: (0, pe.t)(Jk).price,
            busy: ik,
            highlight: Gk,
            quiet: ck && Ak,
            onAct: Kk,
            onNeedRecipient: uk
          })]
        }),
        afterCta: Yk && (0, oe.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Qk(Yk)
        })
      })
    }
    var Yu = Ck(5515);
    var du = Ck(5201);

    function uu(kk) {
      let {
        state: ek,
        view: Ck,
        claiming: Sk,
        onOpen: Tk
      } = kk;
      const {
        t: wk
      } = (0, Vk.D)(), ik = (0, Xk.useRef)(null), Gk = "ready" === Ck.kind;
      return (0, Vd.c)(ik, Gk), (0, oe.jsxs)(KC.e, {
        level: 3,
        ref: ik,
        className: dC()("DailyDropTile", {
          DailyDropTileReady: Gk
        }),
        children: [Gk && (0, oe.jsx)(Tw.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, oe.jsx)("div", {
          className: "DailyDropTileTitle",
          children: wk("dailyDrop:name")
        }), (0, oe.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, oe.jsx)(du.e, {
            className: "DailyDropTileBlock"
          }), (0, oe.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, oe.jsx)("span", {
              children: wk("dailyDrop:basicItems")
            }), " ", (0, oe.jsx)("span", {
              children: wk("dailyDrop:collected", {
                count: ek.collected.length,
                total: ek.total
              })
            })]
          })]
        }), "ready" === Ck.kind && (0, oe.jsx)(Nk.i, {
          className: "DailyDropTileOpen",
          onClick: Tk,
          loading: Sk,
          children: wk("dailyDrop:open")
        }), "waiting" === Ck.kind && (0, oe.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: wk("dailyDrop:nextIn", {
            count: Ck.hours
          })
        })]
      })
    }
    var Ku = Ck(3502);
    const Qu = Math.PI / 180;

    function Ju(kk) {
      return kk / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function Pu(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Xk = (kk / (2 * Math.PI / Ck) % Ck + Ck) % Ck;
      let Sk = null,
        Tk = 1 / 0;
      for (let wk = 0; wk < Ck; wk++) {
        if (!ek[wk]) continue;
        const kk = Math.abs(wk - Xk),
          ik = Math.min(kk, Ck - kk);
        ik < Tk && (Sk = wk, Tk = ik)
      }
      return Sk
    }

    function xu(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Xk = Pu(kk, ek, Ck);
      if (null === Xk) return kk;
      const Sk = Ju(Xk, Ck) - kk;
      return kk + Sk - 2 * Math.PI * Math.round(Sk / (2 * Math.PI))
    }
    const cu = 32;

    function Au(kk) {
      if (0 === kk.width || 0 === kk.height) return !0;
      const ek = document.createElement("canvas");
      ek.width = cu, ek.height = cu;
      const Ck = ek.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Ck) return !0;
      Ck.drawImage(kk, 0, 0, cu, cu);
      const {
        data: Xk
      } = Ck.getImageData(0, 0, cu, cu);
      for (let Sk = 3; Sk < Xk.length; Sk += 4)
        if (Xk[Sk] > 0) return !1;
      return !0
    }

    function yu(kk) {
      kk.width = 0, kk.height = 0
    }

    function Uu() {
      return "hidden" === document.visibilityState
    }
    async function Ru(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Uu() ? new Promise((kk => {
          const ek = () => {
            Uu() || (document.removeEventListener("visibilitychange", ek), kk())
          };
          document.addEventListener("visibilitychange", ek)
        })) : Promise.resolve());
        const Ck = Math.min(ek(), 1e3);
        if (Ck <= 0) return null;
        const Xk = await kk.captureFrame(Ck);
        if (null !== Xk || !Uu()) return null !== Xk && Au(Xk) ? (yu(Xk), null) : Xk
      }
    }
    async function lu(kk, ek) {
      const Ck = performance.now();
      let Xk = 0,
        Sk = Uu() ? Ck : null;
      const Tk = () => {
          Uu() ? Sk ??= performance.now() : null !== Sk && (Xk += performance.now() - Sk, Sk = null)
        },
        wk = () => {
          const kk = performance.now();
          return 3e3 - (kk - Ck - Xk - (null === Sk ? 0 : kk - Sk))
        };
      document.addEventListener("visibilitychange", Tk);
      try {
        let Ck = await Ru(kk);
        for (; null === Ck && ek() && wk() > 0;) Ck = await Ru(kk, wk);
        return Ck
      } finally {
        document.removeEventListener("visibilitychange", Tk)
      }
    }

    function pu(kk) {
      let {
        cosmetics: ek
      } = kk;
      return (0, oe.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, oe.jsx)(UV.e, {
          cosmetics: ek
        })
      })
    }

    function nu(kk) {
      let {
        worn: ek,
        CS: Ck,
        XS: Sk,
        prompting: Tk,
        className: wk
      } = kk;
      const {
        t: ik
      } = (0, Vk.D)(), Gk = (0, Xk.useRef)(null), [Yk, dk] = (0, Xk.useState)(null), [uk, Kk] = (0, Xk.useState)(!1), Qk = (0, Xk.useMemo)((() => ({
        ...ek,
        [Ck]: Sk
      })), [ek, Ck, Sk]), Jk = (0, Xk.useRef)([]), Pk = (0, Xk.useRef)(null), xk = (0, Xk.useRef)(0), ck = (0, Xk.useRef)(null), Ak = (0, Xk.useRef)(!0), yk = (0, Xk.useCallback)((() => {
        const kk = Pk.current,
          ek = Jk.current,
          Ck = Pu(xk.current, ek),
          Xk = null === Ck ? null : ek[Ck],
          Sk = null === kk || void 0 === kk ? void 0 : kk.getContext("2d");
        kk && Xk && Sk && (kk.width === Xk.width && kk.height === Xk.height || (kk.width = Xk.width, kk.height = Xk.height), Sk.clearRect(0, 0, kk.width, kk.height), Sk.drawImage(Xk, 0, 0))
      }), []);
      async function Uk(kk, ek) {
        const Ck = performance.now(),
          Xk = () => Gk.current === kk;
        let Sk = 0;
        for (const Tk of function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const ek = [],
              Ck = new Set;
            for (let Xk = kk / 2; Xk >= 1 && Number.isInteger(Xk); Xk /= 2)
              for (let Sk = 0; Sk < kk; Sk += Xk) Ck.has(Sk) || (Ck.add(Sk), ek.push(Sk));
            for (let Xk = 0; Xk < kk; Xk++) Ck.has(Xk) || ek.push(Xk);
            return ek
          }()) {
          if (!Xk()) break;
          kk.turnCamera(Ju(Tk));
          const Ck = 0 === Tk ? await lu(ek, Xk) : await Ru(ek);
          if (!Xk()) {
            null !== Ck && yu(Ck);
            break
          }
          if (null !== Ck) Jk.current[Tk] = Ck, Sk++, 0 === Tk && dk("stills");
          else if (0 === Tk) break
        }
        Sk > 0 && console.info(`Lucky Skin Block's Before: ${Sk} stills in ${Math.round(performance.now()-Ck)} ms`)
      }

      function Rk(kk) {
        var ek, Ck;
        (null === (ek = ck.current) || void 0 === ek ? void 0 : ek.pointerId) === kk.pointerId && (ck.current = null, Ak.current || (xk.current = xu(xk.current, Jk.current), yk(), null === (Ck = Gk.current) || void 0 === Ck || Ck.turnCamera(xk.current)))
      }(0, Xk.useEffect)((() => {
        "stills" === Yk && yk()
      }), [Yk, yk]), (0, Xk.useEffect)((() => () => {
        for (const kk of Jk.current) kk && yu(kk);
        Jk.current = []
      }), []);
      const lk = Tk,
        pk = lk ? {
          onPointerDown: kk => {
            null === ck.current && (kk.currentTarget.setPointerCapture(kk.pointerId), ck.current = {
              pointerId: kk.pointerId,
              startX: kk.clientX,
              startTurn: xk.current
            })
          },
          onPointerMove: kk => {
            const ek = ck.current;
            var Ck;
            null !== ek && ek.pointerId === kk.pointerId && (xk.current = ek.startTurn - (kk.clientX - ek.startX) * Qu, yk(), Ak.current || null === (Ck = Gk.current) || void 0 === Ck || Ck.turnCamera(xk.current))
          },
          onPointerUp: Rk,
          onPointerCancel: Rk
        } : {};
      return (0, oe.jsxs)("div", {
        className: dC()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: lk
        }, wk),
        children: [(0, oe.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, oe.jsxs)(KC.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...pk,
            children: ["stills" === Yk && (0, oe.jsx)("canvas", {
              ref: Pk,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Yk && (0, oe.jsx)(pu, {
              cosmetics: ek
            }), null === Yk && (0, oe.jsx)(DT.h, {
              outfit: ek
            })]
          }), (0, oe.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: ik("dailyDrop:before")
          })]
        }), (0, oe.jsx)(Bk.c, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, oe.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, oe.jsxs)(KC.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, oe.jsx)("div", {
              className: dC()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: uk
              }),
              children: (0, oe.jsx)(yV.e, {
                ref: Gk,
                loadingCover: !1,
                onReady: () => {
                  var kk, Ck;
                  null === (kk = Gk.current) || void 0 === kk || kk.resetCamera(), null === (Ck = Gk.current) || void 0 === Ck || Ck.setAllCosmetics(ek)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const kk = Gk.current;
                      if (!kk) return;
                      const ek = kk.getDevTools();
                      try {
                        ek && await Uk(kk, ek)
                      } catch (Tk) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Tk)
                      } finally {
                        Ak.current = !1
                      }
                      if (Gk.current !== kk) return;
                      Jk.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, nX.u)("daily_drop.before_head", "no_front_still"), dk("head")), null === ck.current && (xk.current = xu(xk.current, Jk.current)), kk.turnCamera(xk.current), yk(), kk.updateCosmetic(Ck, Sk);
                      const Xk = new Promise((kk => {
                        setTimeout(kk, 1e4)
                      }));
                      await Promise.race([kk.ensureReadyForCapture(Ck), Xk]).catch((kk => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", kk)
                      })), Gk.current === kk && Kk(!0)
                    }()
                  }))
                }
              })
            }), !uk && (0, oe.jsx)(DT.h, {
              outfit: Qk
            }), (0, oe.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...pk
            })]
          }), (0, oe.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: ik("dailyDrop:after")
          })]
        })]
      })
    }
    const fu = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Zu = {
        opening: 900,
        shrinking: 700
      };

    function au(kk) {
      let {
        drop: ek,
        onClose: Ck
      } = kk;
      const {
        t: Sk
      } = (0, Vk.D)(), {
        userContext: wk
      } = (0, Tk.b)(), {
        state: ik,
        view: Gk
      } = (0, nX.z)(), [Yk, dk] = (0, Xk.useState)("closed"), [uk] = (0, Xk.useState)((() => ({
        ...wk.getPlayerCosmetics()
      }))), [Jk] = (0, Xk.useState)((() => (0, nX.j)(ek, uk))), [Pk, ck] = (0, Xk.useState)(!1), [Ak, yk] = (0, Xk.useState)(!1), [Uk] = (0, Xk.useState)((() => null === ik ? Promise.resolve(null) : qX(ik))), [Rk, lk] = (0, Xk.useState)(null), nk = (0, tC.b)(), {
        gameState: fk
      } = (0, Kk.r)(["gameState"]);
      async function Zk() {
        const kk = await Uk;
        nk.current && (null === kk ? (Ck(), async function(kk) {
          let ek = null;
          try {
            const Ck = await aX();
            null === kk || kk.remindersOn || null !== pk.f.getItem(Ck) || (ek = Ck)
          } catch (Xk) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Xk)
          }
          if (null === ek) return void await (0, fX.j)("dailyDrop");
          const Ck = ek;
          await (0, fX.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              pk.f.setItem(Ck, !0), rX(null)
            }
          })
        }(ik)) : ((0, fX.e)(), lk(kk), dk("remind")))
      }

      function ak(kk) {
        null !== Rk && function(kk, ek) {
          pk.f.setItem(kk.askedKey, !0), (0, RX.f)(), (0, nX.u)("daily_drop.remind", ek ? "yes" : "no"), ek && rX(kk.requester)
        }(Rk, kk), Ck()
      }(0, Xk.useEffect)((() => {
        (0, nX.u)("daily_drop.reveal_step", Yk)
      }), [Yk]), (0, Xk.useEffect)((() => {
        const kk = Zu[Yk];
        if (void 0 === kk) return;
        const ek = setTimeout((() => {
          dk(fu[Yk])
        }), kk);
        return () => {
          clearTimeout(ek)
        }
      }), [Yk]);
      const qk = Sk(`dailyDrop:kind_${Jk.CS}`),
        bk = ik && Sk("dailyDrop:collected", {
          count: ik.collected.length,
          total: ik.total
        }),
        rk = "revealed" === Yk || "shrinking" === Yk,
        Mk = "equip" !== Yk && "remind" !== Yk;
      return (0, oe.jsx)(gT.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === Yk ? () => {
          ak(!1)
        } : Ck,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, oe.jsxs)(KC.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: dC()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Yk,
            DailyDropRevealShrinking: "shrinking" === Yk,
            DailyDropRevealFiguresShown: "shrinking" === Yk || "equip" === Yk || "remind" === Yk
          }),
          children: [(0, oe.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, oe.jsx)(nu, {
              className: "DailyDropRevealStageFigures",
              worn: uk,
              CS: Jk.CS,
              XS: Jk.XS,
              prompting: !Mk
            }), ("closed" === Yk || "opening" === Yk) && (0, oe.jsx)(du.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === Yk
            }), rk && (0, oe.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, oe.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Ku.g)(Jk.CS,Jk.XS).previewTex}.png`,
                alt: qk,
                draggable: !1
              })
            })]
          }), Mk && (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, oe.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: rk ? qk : Sk("dailyDrop:name")
              }), "closed" === Yk && (0, oe.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Sk("dailyDrop:tapToOpen")
              }), "revealed" === Yk && (0, oe.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Sk("dailyDrop:tapToContinue")
              })]
            }), (0, oe.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-click-sound": "off",
              "data-pad-default-focus": !0,
              "aria-label": Sk("closed" === Yk ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                dk(fu[Yk])
              }
            })]
          }), "equip" === Yk && (0, oe.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, oe.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: qk
            }), (0, oe.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Sk("dailyDrop:equipQuestion")
            }), (0, oe.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, oe.jsx)(Nk.d, {
                className: "DailyDropRevealButton",
                disabled: Pk,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, nX.u)("daily_drop.not_now", ek), Zk()
                },
                children: Sk("dailyDrop:notNow")
              }), (0, oe.jsx)(Nk.d, {
                className: "DailyDropRevealButton",
                loading: Pk,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, nX.u)("daily_drop.equip", ek), ck(!0), yk(!1);
                    try {
                      await (0, nX.f)(wk, Jk.CS, Jk.XS)
                    } catch (kk) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", kk), ck(!1), void yk(!0)
                    }
                    await Zk()
                  }()
                },
                children: Sk("dailyDrop:equip")
              })]
            }), Ak && (0, oe.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Sk("dailyDrop:equipFailed")
            }), !(0, Kk.f)(fk) && (0, oe.jsxs)(bC.d, {
              disabled: Pk,
              onClick: () => {
                var kk;
                (0, nX.u)("daily_drop.customise", ek), kk = Jk.CS, (0, tT.d)(), tX.k.Xd(vT, kk), Qk.g.openPage(xk.q.CUSTOMISATION), Ck()
              },
              children: [Sk("dailyDrop:customise"), " ", (0, oe.jsx)(Bk.c, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), bk && (0, oe.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [bk, "waiting" === (null === Gk || void 0 === Gk ? void 0 : Gk.kind) && ` \xb7 ${Sk("dailyDrop:nextInInline",{count:Gk.hours})}`]
            })]
          }), "remind" === Yk && (0, oe.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, oe.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Sk("dailyDrop:remindTitle")
            }), (0, oe.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Sk("dailyDrop:remindSubtitle")
            }), (0, oe.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, oe.jsx)(Nk.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  ak(!1)
                },
                children: Sk("dailyDrop:remindNo")
              }), (0, oe.jsx)(Nk.i, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  ak(!0)
                },
                children: Sk("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var qu = Ck(5992);

    function bu(kk, ek) {
      const {
        t: Ck
      } = (0, Vk.D)(), Sk = HV((0, nX.z)().view), Tk = function(kk, ek, Ck) {
        const {
          state: Sk,
          view: Tk
        } = (0, nX.z)(), [wk, ik] = (0, Xk.useState)(!1), [Gk, Vk] = (0, Xk.useState)(!1), [Yk, dk] = (0, Xk.useState)(null), uk = (0, Xk.useRef)(null), Kk = (0, Xk.useRef)(!1), Jk = ek && "ready" === (null === Tk || void 0 === Tk ? void 0 : Tk.kind);
        (0, Xk.useEffect)((() => {
          kk ? Jk && !Kk.current && (Kk.current = !0, (0, nX.u)("daily_drop.shown", "tile")) : Kk.current = !1
        }), [kk, Jk]), (0, Xk.useEffect)((() => {
          kk || (Uk(), Vk(!1))
        }), [kk]);
        const Pk = (0, Xk.useRef)(!1),
          ck = null !== Yk;
        (0, Xk.useEffect)((() => {
          kk && !1 === Ck ? Pk.current ? Qk.g.closePage(xk.q.COSMETIC_SHOP) : ck || Qk.g.openPage(xk.q.CUSTOMISATION) : Pk.current = kk && null === Ck
        }), [kk, Ck, ck]);
        const Ak = (0, Xk.useRef)(!1),
          yk = (0, Xk.useRef)(kk);

        function Uk() {
          null !== uk.current && (uk.current = null, dk(null))
        }
        return yk.current = kk, {
          state: Sk,
          view: Tk,
          claiming: wk,
          claimFailed: Gk,
          reveal: Yk,
          open: async function() {
            if (!Ak.current) {
              Ak.current = !0, ik(!0), Vk(!1);
              try {
                const {
                  state: kk,
                  drop: ek
                } = await (0, nX.c)();
                if (null === kk || null === ek) return;
                if (!yk.current) return;
                (0, nX.u)("daily_drop.open", ek), uk.current = {
                  state: kk,
                  drop: ek
                }, dk(uk.current)
              } catch (kk) {
                console.error("Failed to claim the Lucky Skin Block", kk), yk.current && Vk(!0)
              } finally {
                Ak.current = !1, ik(!1)
              }
            }
          },
          closeReveal: Uk
        }
      }(kk, ek, Sk), wk = null !== Tk.view || null !== Tk.reveal;
      return {
        shown: wk || null !== Sk ? wk : null,
        tile: Tk.state && Tk.view && (0, oe.jsx)(uu, {
          state: Tk.state,
          view: Tk.view,
          claiming: Tk.claiming,
          onOpen: Tk.open
        }),
        claimFailed: Tk.claimFailed && (0, oe.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Ck("dailyDrop:claimFailed")
        }),
        reveal: Tk.reveal && (0, oe.jsx)(au, {
          drop: Tk.reveal.drop,
          onClose: Tk.closeReveal
        })
      }
    }

    function ru(kk) {
      let {
        show: ek
      } = kk;
      const Ck = bu(ek, ek);
      return (0, Fe.M)(ek && !0 === Ck.shown, (0, Fe.P)(), (kk => {
        (0, nX.u)("daily_drop.store_only_open", kk)
      })), ek && !1 !== Ck.shown ? null === Ck.shown ? (0, oe.jsx)(Fk.c, {}) : (0, oe.jsx)(gk.b, {
        className: "Store",
        children: (0, oe.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [Ck.claimFailed, Ck.tile && (0, oe.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [Ck.tile, (0, oe.jsx)(qu.b, {})]
          }), Ck.reveal]
        })
      }) : null
    }
    var Mu = Ck(2181),
      ju = Ck(6073),
      Lu = Ck(7495),
      zu = Ck(1618);

    function hu(kk) {
      let {
        close: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), [Sk, Tk] = (0, Xk.useState)(!1), wk = (ik = window.location.origin, Gk = Ck("giftCard:heading"), {
        link: `${ik}${Mu.f}`,
        text: Gk
      });
      var ik, Gk;
      return (0, oe.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, oe.jsx)(zu.c, {
          children: Ck("giftCardExitPrompt:title")
        }), (0, oe.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: Ck("giftCardExitPrompt:text")
        }), (0, oe.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, oe.jsxs)(Nk.i, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, Hd.e)(), ek()
            },
            children: [Ck("giftCardExitPrompt:view"), " ", (0, oe.jsx)(Bk.c, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, oe.jsx)(ju.b, {
            getLink: () => wk.link,
            shareText: wk.text,
            label: kk => kk ? (0, oe.jsxs)(oe.Fragment, {
              children: [(0, oe.jsx)(Bk.c, {
                name: "up-from-bracket"
              }), " ", Ck("giftCardExitPrompt:share")]
            }) : (0, oe.jsxs)(oe.Fragment, {
              children: [(0, oe.jsx)(Bk.c, {
                name: "copy"
              }), " ", Ck("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, oe.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, oe.jsx)(Lu.b, {
            checked: Sk,
            onChange: kk => {
              var ek;
              ek = kk.target.checked, Tk(ek), (0, vd.l)(ek)
            }
          }), Ck("giftCardExitPrompt:neverAgain")]
        }), (0, oe.jsx)(Nk.S, {
          className: "GiftCardExitPromptCancel",
          onClick: ek,
          children: Ck("general:cancel")
        })]
      })
    }

    function Du(kk) {
      const ek = (0, td.h)(),
        Ck = (0, Xk.useRef)(null);
      (0, Xk.useEffect)((() => {
        if (kk) return void(Ck.current = (0, vd.g)());
        const Xk = Ck.current;
        if (null === Xk) return;
        Ck.current = null;
        const Sk = () => {
            var kk, ek;
            return "pause" === (null !== (kk = null === (ek = (0, Jk.M)(Kk.b.get("menuStack"))) || void 0 === ek ? void 0 : ek.kind) && void 0 !== kk ? kk : "pause")
          },
          Tk = () => (0, Kk.f)(Kk.b.get("gameState")),
          wk = (0, vd.q)(Date.now());
        (0, vd.e)({
          giftCardsInStore: ek,
          menuClosed: Sk(),
          inGame: Tk(),
          idleVisit: (0, vd.s)(Xk) && "giftCardRedeem" !== (0, Fe.j)(),
          ...(0, vd.k)(),
          today: wk
        }) && function(kk) {
          if (!(0, Td.h)(window.location.pathname)) return void kk();
          let ek = 0;
          const Ck = () => {
            ek++, (0, Td.h)(window.location.pathname) && ek < 60 ? requestAnimationFrame(Ck) : ((0, Td.h)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(kk))
          };
          requestAnimationFrame(Ck)
        }((() => {
          Sk() && !Tk() && (0, vd.k)().lastShownDay !== wk && ((0, vd.o)(wk), be.NotificationProvider.showCustomPopup({
            body: kk => (0, oe.jsx)(hu, {
              close: kk
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [kk])
    }
    var Eu = Ck(5215),
      su = Ck(5652),
      Iu = Ck(40262),
      tu = Ck(40277);

    function Wu(kk) {
      let {
        view: ek,
        highlight: Ck,
        scrollSignal: Sk,
        onScrolledIntoView: Tk
      } = kk;
      const {
        t: wk
      } = (0, Vk.D)(), {
        purchaseUnderWay: ik,
        notice: Gk,
        needsLogin: Yk,
        buyPack: dk
      } = (0, tu.g)("banner");
      (0, Eu.Q)(ek.arm, "banner");
      const uk = (0, Xk.useRef)(null);
      return (0, Xk.useEffect)((() => {
        var kk;
        Sk > 0 && (null === (kk = uk.current) || void 0 === kk || kk.scrollIntoView({
          block: "nearest"
        }), Tk())
      }), [Sk]), (0, oe.jsxs)(KC.e, {
        level: 3,
        size: "medium",
        ref: uk,
        className: "NewPlayerDealBanner",
        children: [(0, oe.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, oe.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: wk("newPlayerDeal:title")
          }), (0, oe.jsx)(Iu.e, {
            endsAt: ek.endsAt
          })]
        }), (0, oe.jsx)(Iu.i, {
          view: ek,
          needsLogin: Yk,
          busy: ik,
          highlight: Ck,
          onBuy: kk => {
            dk(ek, kk)
          }
        }), (0, oe.jsx)(su.b, {
          notice: Gk,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    Ck(40269);
    var Hu = Ck(5218);

    function vu(kk) {
      let {
        wallet: ek,
        close: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return (0, oe.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, oe.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, oe.jsx)("span", {
            children: Xk("newPlayerDeal:giftable")
          }), (0, oe.jsx)(fC.e, {
            amount: (0, re.getGiftableBalance)(ek)
          }), (0, oe.jsx)("span", {
            children: Xk("newPlayerDeal:ungiftable")
          }), (0, oe.jsx)(fC.e, {
            amount: ek.ungiftable
          })]
        }), (0, oe.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Xk("newPlayerDeal:ungiftableWhy")
        }), (0, oe.jsx)(Nk.i, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Ck,
          children: Xk("general:ok")
        })]
      })
    }

    function mu(kk) {
      be.NotificationProvider.showCustomPopup({
        body: ek => (0, oe.jsx)(vu, {
          wallet: kk,
          close: ek
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const Ou = {
        kind: "board"
      },
      gu = {
        display: "none"
      };
    let Nu = !1;

    function Bu(kk) {
      let {
        show: ek,
        onHomepage: Ck,
        onPackPage: Sk
      } = kk;
      const {
        userContext: wk
      } = (0, Tk.b)(), ik = (0, Qk.i)();
      rY(ek && ik && Ck, Sk), (0, Xk.useEffect)((() => {
        ik && (0, ou.prefetchStoreOffers)(Ck)
      }), [ik, Ck]), (0, Xk.useEffect)((() => {
        ik && !ek && Ck && (0, MY.z)()
      }), [ik, ek, Ck]);
      const Gk = Date.now(),
        Vk = (0, pY.q)({
          superRankDaysLeft: (0, pY.r)(wk.superRankInfo, (0, pe.t)(Gk).product.tierId, Gk),
          openedThisSession: Nu || ek,
          seenNewItems: (0, Fe.m)()
        });
      return (0, Xk.useEffect)((() => {
        (0, Fe.H)(Vk)
      }), [Vk]), null
    }(0, Fe.E)(ou.prefetchStoreOffers);
    const Fu = (0, Xk.memo)((function(kk) {
      var ek, Ck;
      let {
        show: Sk
      } = kk;
      const {
        t: wk
      } = (0, Vk.D)(), {
        userContext: ik
      } = (0, Tk.b)(), Gk = (0, eC.usePurchasesAllowed)(), Yk = ik !== Ge.NULL_USER_CONTEXT, dk = (0, nY.o)(ik, Sk), [uk, Qk] = (0, JY.d)(), {
        pageTabs: Jk
      } = (0, Xk.useContext)(Ok.h), {
        page: Pk,
        urlMode: xk,
        goTo: ck
      } = (0, fY.f)(), Ak = function(kk) {
        return "superRank" === kk.kind ? "superRank" : "pack" === kk.kind ? kk.pack : null
      }(Pk), {
        gameState: yk
      } = (0, Kk.r)(["gameState"]), Uk = "landingPage" === yk;
      (0, He.g)(Sk), Du(Sk);
      const Rk = (0, td.h)(),
        [lk, pk] = (0, Xk.useState)(0),
        nk = (0, Xk.useRef)(0),
        [fk, Zk] = (0, Xk.useState)(null),
        [ak, qk] = (0, Xk.useState)(null),
        [bk, rk] = (0, Xk.useState)(null),
        [Mk, jk] = (0, Xk.useState)(null),
        [zk, hk] = (0, Xk.useState)(0),
        Dk = (0, Xk.useRef)(null),
        Ek = (0, Xk.useRef)(null),
        [sk, Ik] = (0, Xk.useState)(!1),
        tk = (0, Xk.useRef)(null),
        Wk = (0, Xk.useRef)(null),
        Hk = (0, Xk.useRef)(null),
        vk = (0, Xk.useRef)(null),
        mk = (0, Xk.useRef)(!1),
        Nk = (0, Xk.useRef)(0);
      (0, Xk.useEffect)((() => () => {
        Nk.current++
      }), [Sk, Pk.kind]);
      const Bk = (0, Fe.P)(),
        Fk = (0, Xk.useRef)(0);

      function ke() {
        pk((kk => kk + 1))
      }(0, Xk.useEffect)((() => {
        if (Sk) {
          if (Nu = !0, (0, Fe.q)(), Bk && Bk.seq !== Fk.current) {
            var kk;
            Fk.current = Bk.seq, "loginResume" !== Bk.source && (0, Fe.J)();
            const ek = (0, Fe.e)(Bk);
            xk || ck(ek), jk(null !== (kk = Bk.highlight) && void 0 !== kk ? kk : null);
            const Ck = "newPlayerDeal" === Bk.source || "loginResume" === Bk.source && void 0 !== Bk.highlight && (0, Eu.h)(ik).includes(Bk.highlight);
            hk((kk => Ck ? kk + 1 : 0)), qk(null), "gift" === Bk.mode && Bk.giftRecipientName ? dk.choose(Bk.giftRecipientName, "prefilled") : dk.clear(), "gift" !== Bk.mode || Bk.giftRecipientName || ke()
          }
        } else hk(0)
      }), [Sk, Bk]), (0, Fe.M)(Sk, Bk, (kk => {
        (0, Lk.reportAnalyticsClick)({
          id: "store.open",
          value: kk
        })
      }));
      const ee = (0, Eu.N)(),
        Ce = null !== Mk && null === ee && null === (0, Eu.k)((0, Eu.e)(ik)) && (0, Eu.h)(ik).includes(Mk);
      (0, Xk.useEffect)((() => {
        if (!Mk) return;
        const kk = setTimeout((() => {
          jk(null)
        }), Ce ? 15e3 : 4e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Mk, Ce]), (0, Xk.useLayoutEffect)((() => {
        if (!Sk) return Hk.current = null, void(vk.current = null);
        var kk, ek;
        if (Ak) return Hk.current = Ak, void(null === (kk = Ek.current) || void 0 === kk || null === (ek = kk.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === ek || ek.focus());
        const Ck = Dk.current;
        if (Ck && Hk.current) {
          const kk = vk.current;
          null !== kk && (Ck.scrollTop = kk);
          const ek = Ck.querySelector(`[data-store-item="${Hk.current}"]`);
          if (ek) {
            const Xk = ek.getBoundingClientRect(),
              Sk = Ck.getBoundingClientRect();
            ek.focus({
              preventScroll: null !== kk && Xk.bottom > Sk.top && Xk.top < Sk.bottom
            })
          }
          Hk.current = null
        }
      }), [Ak, Sk]), (0, Xk.useEffect)((() => {
        qk(null)
      }), [dk.query, Ak]), (0, Xk.useEffect)((() => {
        if (!bk) return;
        const kk = setTimeout((() => {
          rk(null)
        }), 8e3);
        return () => {
          clearTimeout(kk)
        }
      }), [bk]);
      const Xe = ik.superRankInfo,
        Se = ik.getOwnedCosmeticPacks(),
        Te = (0, pY.o)(dk.query),
        we = (0, pY.e)({
          mode: Te,
          playerKnown: Yk,
          superRankInfo: Xe,
          soldTierId: (0, pe.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Se,
          packs: PY.o,
          recipient: dk.recipient
        }),
        ie = ik.isLoggedIn();
      (0, Xk.useEffect)((() => {
        if (!ie || !Sk) return;
        const kk = (0, Eu.h)(ik),
          ek = (0, Fe.J)((ek => !0 !== ek.newPlayerDeal && !kk.includes(ek.item))),
          Ck = ek && (0, pY.n)(ek, PY.o);
        ek && Ck && ((0, Lk.reportAnalyticsClick)({
          id: "store.login_resume",
          value: ek.item
        }), (0, Fe.t)(Ck))
      }), [ie, Sk]);
      const Ve = Sk && "gift" === Te,
        Ye = (0, Xk.useRef)(Ve);
      Ye.current = Ve;
      const ue = "none" !== dk.recipient.status,
        Ke = (0, Xk.useRef)(!1);
      (0, Xk.useEffect)((() => {
        Ve ? ue && !Ke.current && (Ke.current = !0, async function(kk) {
          var ek;
          if ("gift" === (null === (ek = (0, Hu.n)()) || void 0 === ek ? void 0 : ek.show)) return void mu(Hu.d);
          const Ck = await (0, re.getPremiumCurrencyWallet)();
          null !== Ck && Ck.ungiftable > 0 && kk() && mu(Ck)
        }((() => Ye.current))) : Ke.current = !1
      }), [Ve, ue]);
      const Qe = "self" === Te,
        Je = bu(Sk, Sk && Qe && "board" === Pk.kind),
        Pe = (0, oe.jsx)(Bu, {
          show: Sk,
          onHomepage: Uk,
          onPackPage: "pack" === Pk.kind
        });
      if (!Sk || !Gk) return sk && Ik(!1), (0, oe.jsx)(oe.Fragment, {
        children: Pe
      });
      const xe = Qk > uk,
        ce = xe && uk <= 700,
        Ae = !ce && Qk <= 420,
        ye = "gift" === Te ? (0, pY.j)(dk.recipient) : null,
        Ue = null !== fk,
        Re = "gift" === Te ? {
          name: ye,
          cosmetics: dk.recipientCosmetics,
          gift: !0
        } : {
          name: Yk && ik.getPlayerName() || null,
          cosmetics: ik.getPlayerCosmetics(),
          gift: !1
        };

      function le(kk, ek) {
        (0, Lk.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${ek?"gift":"self"}:${kk}`
        }), ek && (dk.recordGift(ek.name, kk), ne(ek))
      }

      function ne(kk) {
        (0, nY.m)({
          name: kk.name,
          cosmetics: kk.cosmetics
        }), ck(Ou), rk((ek => {
          var Ck;
          return {
            name: kk.name,
            seq: (null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.seq) && void 0 !== Ck ? Ck : 0) + 1
          }
        }))
      }
      async function fe(kk) {
        var ek, Ck;
        if (mk.current) return;
        qk(null), jk(null);
        const Xk = "gift" === Te ? {
          name: (0, pY.j)(dk.recipient),
          cosmetics: dk.recipientCosmetics
        } : null;
        if (Xk && !Xk.name) return void ke();
        const Sk = "superRank" === kk ? (0, pe.t)(Date.now()).id : (0, xY.d)(kk),
          Tk = (0, Fe.j)();
        mk.current = !0;
        const wk = "superRank" !== kk || (0, AY.c)();
        if (!0 !== wk) {
          Zk(kk);
          const ek = Nk.current,
            Ck = await wk;
          if (Zk(null), !Ck || Nk.current !== ek) return void(mk.current = !1)
        }
        const ik = await (0, RY.i)(Sk, null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk.name) && void 0 !== ek ? ek : null, de.e, Tk);
        if (mk.current = !1, !ik) return;
        Zk(kk);
        const Gk = await re.premiumCurrencyWalletStore.purchase(Sk, null !== (Ck = null === Xk || void 0 === Xk ? void 0 : Xk.name) && void 0 !== Ck ? Ck : null, ik, Tk);
        if (Zk(null), Gk) return Gk === cY.f.rankTierNotSold && (0, He.b)(Sk), void qk(Gk);
        le(kk, Xk), Xk ? (0, lY.h)(ik) : (0, Yu.d)(Sk)
      }
      const Ze = dC()("Store", {
        StoreGift: "gift" === Te,
        StorePortrait: ce,
        StoreCompact: Ae
      });
      let ae = null;
      if ("pack" === Pk.kind) {
        const kk = Pk.pack,
          ek = we.packs.find((ek => ek.pack === kk)),
          Ck = "error" === dk.recipient.status ? dk.recipient.error : null,
          Xk = null !== ak && void 0 !== ak ? ak : Ck;
        ae = (0, oe.jsx)(gk.b, {
          ref: Ek,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, oe.jsx)(UY.b, {
            pack: kk,
            onBack: () => {
              ck(Ou)
            },
            onPurchased: () => {
              le(kk, null)
            },
            giftCta: ek && (0, oe.jsx)(EY.l, {
              state: "gift" === Te ? ek.state : "needsRecipient",
              item: kk,
              price: (qe = kk, "superRank" === qe ? (0, pe.t)(Date.now()).price : (0, xY.f)(qe)),
              busy: Ue,
              onAct: () => {
                fe(kk)
              },
              onNeedRecipient: () => {
                tk.current ? tk.current.focus() : Wk.current ? Wk.current.open() : (ck(Ou), ke())
              },
              highlight: Mk === kk
            }),
            giftNote: Xk && wk(Xk),
            recipientInput: (0, oe.jsx)(DY, {
              giftRecipient: dk,
              selfName: Yk ? ik.getPlayerName() : "",
              inputRef: tk,
              pickerRef: Wk
            }),
            onBuyForYourself: dk.clear,
            ownedPacks: Se,
            startAsGift: "gift" === Te,
            highlightCta: Mk === kk
          }, kk)
        })
      }
      var qe;
      "superRank" === Pk.kind && null !== we.superRank && (ae = (0, oe.jsx)(gk.b, {
        ref: Ek,
        className: dC()(Ze, "StoreDetailView"),
        clearFoot: !0,
        children: (0, oe.jsx)(iu, {
          state: we.superRank.state,
          daysLeft: we.superRankDaysLeft,
          wearer: Re,
          mode: Te,
          giftName: ye,
          busy: Ue,
          highlight: "superRank" === Mk,
          purchaseError: ak,
          onBack: () => {
            ck(Ou)
          },
          onChooseRecipient: () => {
            ck(Ou), ke()
          },
          onAct: () => {
            fe("superRank")
          }
        })
      }));
      const be = null === ae;
      if (be && !sk && Ik(!0), !be && !sk) return (0, oe.jsxs)(oe.Fragment, {
        children: [Pe, ae]
      });
      const Me = (0, oe.jsx)(jY.d, {
        selfName: Yk ? ik.getPlayerName() : "",
        giftRecipient: dk,
        suggestionsVersion: null !== (ek = null === bk || void 0 === bk ? void 0 : bk.seq) && void 0 !== ek ? ek : 0,
        pulseSignal: be ? lk : 0,
        focusedSignalRef: nk,
        disabled: Ue || !Yk,
        self: Rk ? "menu" : "radio",
        onAskForName: ke
      });
      return (0, oe.jsxs)(oe.Fragment, {
        children: [Pe, ae, (0, oe.jsx)(gk.b, {
          className: Ze,
          style: be ? void 0 : gu,
          children: (0, oe.jsxs)("div", {
            ref: Dk,
            className: "StoreScroller",
            onScroll: kk => {
              be && (vk.current = kk.currentTarget.scrollTop)
            },
            children: [(xe || Jk) && Me, !xe && !Jk && be && (0, oe.jsx)(Ok.f, {
              children: (0, oe.jsx)("div", {
                className: dC()("StoreBarControls", {
                  StoreCompact: Ae
                }),
                children: Me
              })
            }), bk && (0, oe.jsxs)(KC.e, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              "data-click-sound": "on",
              onClick: () => {
                rk(null)
              },
              children: [(0, oe.jsx)(yY.d, {
                showSignal: bk.seq
              }), pY.c, " ", wk("store:giftSent", {
                name: bk.name
              })]
            }, bk.seq), !bk && ak && (0, oe.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: wk(ak)
            }), Qe && Je.claimFailed, (0, oe.jsx)(Fd, {
              layout: we,
              hidden: !be,
              mountAtOnce: null !== Hk.current,
              bundleGift: "gift" === Te ? {
                recipientName: ye,
                lookingUp: "pending" === dk.recipient.status,
                busy: Ue,
                onNeedRecipient: ke,
                onSent: kk => {
                  (0, Lk.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), ne({
                    name: kk,
                    cosmetics: dk.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, pY.v)(Xe),
              busy: Ue,
              highlightItem: Mk,
              onOpen: function(kk) {
                (0, Lk.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: kk
                }), ck((0, Fe.g)(kk))
              },
              onAct: fe,
              onNeedRecipient: ke,
              dailyDropTile: Qe && Je.tile,
              rankWearer: Re,
              portrait: ce,
              memberCoresShown: "self" === Te && Uk,
              dealPackCount: null !== (Ck = null === ee || void 0 === ee ? void 0 : ee.packs.length) && void 0 !== Ck ? Ck : 0,
              dealBanner: "self" === Te && null !== ee && (0, oe.jsx)(Wu, {
                view: ee,
                highlight: Mk,
                scrollSignal: zk,
                onScrolledIntoView: () => {
                  hk(0)
                }
              })
            }), Je.reveal]
          })
        })]
      })
    }));
    var kK = Ck(13551),
      eK = Ck(6363),
      CK = Ck(7135),
      XK = Ck(6539);
    var SK = Ck(3275),
      oK = Ck(5571),
      TK = Ck(1884),
      wK = Ck(6017),
      iK = Ck(6279),
      GK = Ck(6183);

    function VK(kk) {
      let {
        children: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)();
      return (0, oe.jsxs)(iK.b, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, oe.jsx)(GK.e, {
          label: (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsx)(Bk.c, {
              name: "user-group"
            }), " ", Ck("socialBar:party")]
          })
        }), (0, oe.jsx)(wK.e, {}), ek]
      })
    }
    var YK = Ck(6173),
      dK = Ck(6028),
      uK = Ck(6195),
      KK = Ck(6275),
      QK = Ck(6221),
      JK = Ck(6052),
      PK = Ck(4677),
      xK = Ck(3230),
      cK = Ck(3323),
      AK = Ck(2827),
      yK = Ck(6164),
      UK = Ck(6156),
      RK = Ck(3385),
      lK = Ck(1284);

    function pK(kk) {
      SC.e.removeFriendFromState(kk)
    }

    function nK(kk) {
      let {
        friends: ek,
        loading: Ck,
        followsLeader: Xk,
        showHiddenLocationWarning: Sk
      } = kk;
      const {
        t: wk
      } = (0, Vk.D)(), {
        userContext: ik
      } = (0, Tk.b)();
      return (0, oe.jsxs)(iK.b, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, oe.jsx)(GK.e, {
          label: (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsx)(Bk.c, {
              name: AK.c
            }), " ", wk("socialBar:friends")]
          }),
          meta: (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsx)(GK.c, {
              count: ek.length
            }), ek.length >= (0, Ze.e)(ik.getPlayerRanks()) && (0, oe.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: wk("socialBar:limitReached")
            })]
          })
        }), Sk && (0, oe.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, oe.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, oe.jsx)(Bk.c, {
              name: "info-circle"
            })
          }), (0, oe.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: wk("socialBar:locationIsHidden")
          })]
        }), Ck && (0, oe.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, oe.jsx)(ee.b, {})
        }), !Ck && 0 === ek.length && (0, oe.jsx)(KK.e, {
          icon: "user-plus",
          children: wk("socialBar:noFriends")
        }), !Ck && ek.length > 0 && (0, oe.jsx)("div", {
          className: "PlayerRows",
          children: (0, oe.jsx)(Fw.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [ek],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: ek.map(((kk, Ck) => (0, oe.jsx)(dK.g, {
              playerSocialPreview: kk,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: pK,
              zIndex: ek.length - Ck,
              children: (0, oe.jsx)(dK.d, {
                friend: kk,
                followsLeader: Xk,
                analyticsSurface: "social_menu"
              })
            }, `${kk.name}_${kk.isError}`)))
          })
        })]
      })
    }
    var fK = Ck(6137);

    function ZK(kk) {
      let {
        show: ek
      } = kk;
      return ek ? (0, oe.jsx)(aK, {}) : null
    }

    function aK() {
      const {
        t: kk
      } = (0, Vk.D)(), {
        followsLeader: ek,
        partyInformation: Ck
      } = (0, SK.m)(), {
        loading: Sk,
        friends: Tk,
        requests: wk,
        invites: ik,
        sameNetwork: Gk
      } = (0, SC.m)(), {
        hideSocialLocationFrom: Yk
      } = (0, Kk.r)(["hideSocialLocationFrom"]), dk = lK.m && (0, Ze.m)(Yk), [uk, Qk] = (0, Xk.useState)(RK.m);
      (0, Xk.useEffect)((() => {
        (0, RK.d)()
      }), []);
      const Jk = (0, oK.g)(),
        Pk = wk.map((kk => kk.name)),
        {
          state: xk,
          recentRequesters: ck
        } = (0, JK.j)(),
        Ak = new Map([...("loaded" === xk.status ? xk.recentPlayers : []).map((kk => [kk.preview.name, kk])), ...ck.map((kk => [kk.name, kk]))]);
      return (0, oe.jsx)(gk.b, {
        children: (0, oe.jsx)("div", {
          className: "SocialMenu",
          ref: Jk,
          children: (0, oe.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, oe.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, oe.jsx)(VK, {
                children: !(0, fK.c)() && (0, oe.jsx)(YK.b, {
                  title: kk("socialBar:inviteFriendsToParty"),
                  players: (0, YK.f)(Tk, Ck),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, oe.jsxs)(iK.b, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, oe.jsx)(GK.e, {
                  label: (0, oe.jsxs)(oe.Fragment, {
                    children: [(0, oe.jsx)(Bk.c, {
                      name: "user-plus"
                    }), " ", kk("socialBar:addFriend")]
                  })
                }), (0, oe.jsx)(UK.b, {
                  analyticsValue: "social_menu"
                }), (0, oe.jsx)(yK.b, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), ik.length > 0 && (0, oe.jsxs)(iK.b, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, oe.jsx)(GK.e, {
                  label: (0, oe.jsxs)(oe.Fragment, {
                    children: [(0, oe.jsx)(Bk.c, {
                      name: "bell"
                    }), " ", kk("socialBar:invites")]
                  }),
                  meta: (0, oe.jsx)(GK.c, {
                    count: ik.length
                  })
                }), ik.map((ek => (0, oe.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, oe.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, oe.jsx)(PK.c, {
                      invite: ek
                    })
                  }), (0, oe.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, oe.jsx)(PK.d, {
                      invite: ek
                    })
                  }), (0, oe.jsx)(Nk.i, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, xK.e)(ek)
                    },
                    analyticsClick: (0, xK.i)(ek, !0, "social_menu"),
                    children: "playRequest" === ek.destination.kind ? kk("general:accept") : kk("general:join")
                  }), (0, oe.jsx)(TK.g, {
                    tooltipInner: (0, oe.jsx)(oe.Fragment, {
                      children: kk("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, oe.jsx)(Nk.g, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === uk || void 0 === uk ? void 0 : uk.kind) && uk.inviteId === ek.id,
                      onClick: () => {
                        SC.e.declineInvite(ek.id)
                      },
                      analyticsClick: (0, xK.i)(ek, !1, "social_menu"),
                      children: (0, oe.jsx)(Bk.c, {
                        name: "xmark"
                      })
                    })
                  })]
                }, ek.id)))]
              }), (0, oe.jsxs)(iK.b, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, oe.jsx)(GK.e, {
                  label: (0, oe.jsxs)(oe.Fragment, {
                    children: [(0, oe.jsx)(Bk.c, {
                      name: AK.e
                    }), " ", kk("socialBar:requests")]
                  }),
                  meta: (0, oe.jsxs)(oe.Fragment, {
                    children: [(0, oe.jsx)(GK.c, {
                      count: wk.length
                    }), wk.length === Ze.u && (0, oe.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: kk("socialBar:limitReached")
                    })]
                  })
                }), Sk && (0, oe.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, oe.jsx)(ee.b, {})
                }), !Sk && 0 === wk.length && (0, oe.jsx)(KK.e, {
                  icon: "user-check",
                  children: kk("socialBar:noFriendRequests")
                }), !Sk && wk.length > 0 && (0, oe.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, oe.jsx)(Fw.b, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [wk],
                    children: wk.map(((ek, Ck) => {
                      const Xk = Ak.get(ek.name);
                      return (0, oe.jsxs)(dK.g, {
                        playerSocialPreview: ek,
                        zIndex: wk.length - Ck,
                        padDefaultFocus: (0, RK.l)(uk, ek.name, Ck),
                        status: Xk && (0, oe.jsx)(QK.b, {
                          gameNameWithVariation: Xk.gameNameWithVariation,
                          isPrivateLobby: Xk.isPrivateLobby
                        }),
                        children: [(0, oe.jsx)(TK.g, {
                          tooltipInner: (0, oe.jsx)(oe.Fragment, {
                            children: kk("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, oe.jsx)(Nk.d, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              Qk((0, RK.h)(Pk, Ck)), (0, cK.g)(ek.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, oe.jsx)(Bk.c, {
                              name: "check"
                            })
                          })
                        }), (0, oe.jsx)(TK.g, {
                          tooltipInner: (0, oe.jsx)(oe.Fragment, {
                            children: kk("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, oe.jsx)(Nk.g, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              Qk((0, RK.h)(Pk, Ck)), (0, cK.g)(ek.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, oe.jsx)(Bk.c, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${ek.name}_${ek.isError}`)
                    }))
                  })
                })]
              }), (0, oe.jsx)(QK.j, {}), lK.m && !Sk && Gk.length > 0 && (0, oe.jsxs)(iK.b, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, oe.jsx)(GK.e, {
                  label: (0, oe.jsxs)(oe.Fragment, {
                    children: [(0, oe.jsx)(Bk.c, {
                      name: "wifi"
                    }), " ", kk("socialBar:sameNetwork")]
                  }),
                  meta: (0, oe.jsx)(GK.c, {
                    count: Gk.length
                  })
                }), (0, oe.jsx)(uK.e, {
                  players: Gk,
                  friends: Tk,
                  followsLeader: ek
                })]
              })]
            }), (0, oe.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, oe.jsx)(nK, {
                friends: Tk,
                loading: Sk,
                followsLeader: ek,
                showHiddenLocationWarning: dk
              })
            })]
          })
        })
      })
    }
    var qK = Ck(5149),
      bK = Ck(3387),
      rK = Ck(5097),
      MK = Ck(2126),
      jK = Ck(5091);
    let LK = null,
      zK = 0;
    var hK = Ck(40283),
      DK = Ck(1205),
      EK = Ck(5780);

    function sK(kk) {
      let {
        count: ek,
        claiming: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return 0 === ek ? null : (0, oe.jsx)(Nk.i, {
        className: "SeasonPassClaimAllButton",
        loading: Ck,
        onClick: () => {
          WT.d.claimAll().catch((kk => {
            console.error("Failed to claim all season pass rewards", kk)
          }))
        },
        children: Xk("seasonPass:claimAll", {
          count: ek
        })
      })
    }

    function IK(kk) {
      let {
        view: ek,
        claiming: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), {
        userContext: Sk
      } = (0, Tk.b)(), {
        config: wk,
        state: ik,
        tier: Gk,
        xpIntoTier: Yk,
        xpForNextTier: dk,
        placeholder: uk
      } = ek, Kk = Date.now(), Qk = (0, rK.q)(ek, Kk), Jk = Gk >= wk.tierCount, Pk = !uk && Qk && !Jk && dk > 0, xk = dk > 0 && !Jk ? Math.min(100, Yk / dk * 100) : 100, ck = (0, rK.k)(ek, Kk);
      return (0, oe.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, oe.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, oe.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, oe.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Xk("seasonPass:titleSeason", {
                season: (0, Gd.w)(Xk, ik.seasonId)
              })
            }), (0, oe.jsx)(TK.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, oe.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, oe.jsx)("li", {
                  children: Xk("seasonPass:infoEarnXp", {
                    xp: hK.c
                  })
                }), (0, oe.jsx)("li", {
                  children: Xk("seasonPass:infoTiers", {
                    xp: wk.xpPerTier,
                    tiers: wk.tierCount
                  })
                }), (0, oe.jsx)("li", {
                  children: Xk("seasonPass:infoTracks")
                }), (0, oe.jsx)("li", {
                  children: Xk("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, oe.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, oe.jsx)(Bk.c, {
              name: "hourglass"
            }), " ", Qk ? Xk("seasonPass:endsIn", {
              time: (0, EK.e)((ek.endsAtMs - Kk) / 6e4)
            }) : (0, Gd.d)(ek.claimEndsAtMs, Xk, Kk)]
          })]
        }), (0, oe.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, oe.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, oe.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Xk("seasonPass:tier"),
              "aria-label": uk ? void 0 : `${Xk("seasonPass:tier")} ${Gk}`,
              children: !uk && Gk
            }), (0, oe.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": uk ? void 0 : Math.round(xk),
              "aria-busy": uk,
              children: [(0, oe.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${xk}%`
                }
              }), (0, oe.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!uk && Jk && Xk("seasonPass:passComplete"), Pk && Xk("seasonPass:xpProgress", {
                  xp: Yk,
                  xpForNextTier: dk
                })]
              })]
            }), Pk && (0, oe.jsxs)(oe.Fragment, {
              children: [(0, oe.jsx)(Bk.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, oe.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Gk + 1
              })]
            })]
          }), (0, oe.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Qk && !Jk && ck && (0, oe.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, oe.jsx)(Bk.c, {
                name: "angles-up"
              }), " ", Xk("seasonPass:xpBoostActive", {
                multiplier: ck.multiplier,
                time: (0, EK.e)(Math.ceil((ck.endsAtMs - Kk) / 6e4))
              })]
            }), Qk && !Jk && !ck && (0, oe.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Xk("seasonPass:playToEarn")
            }), Sk.type === DK.e.ANONYMOUS && (0, oe.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Xk("seasonPass:logInToKeep")
            })]
          })]
        }), (0, oe.jsx)(sK, {
          count: ek.claimable.length,
          claiming: Ck
        })]
      })
    }
    var tK = Ck(5803),
      WK = Ck(5644),
      HK = Ck(40288),
      vK = Ck(40300),
      mK = Ck(40294);

    function OK(kk) {
      let {
        view: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Sk
      } = (0, Vk.D)(), {
        config: Tk,
        state: wk
      } = ek, ik = Tk.tierCount, Gk = (0, rK.q)(ek) ? (0, qK.f)(Tk, wk.xp, ik) : null, [Yk, dk] = (0, Xk.useState)(null), uk = (0, Xk.useRef)(!0);
      if ((0, Xk.useEffect)((() => (uk.current = !0, () => {
          uk.current = !1
        })), []), null === Gk && null === Yk) return null;
      return (0, oe.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, oe.jsx)(TK.g, {
          tooltipInner: (0, oe.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Ck(wk.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, oe.jsx)(Nk.i, {
            loading: null !== Yk,
            onClick: () => {
              null !== Gk && null === Yk && (async kk => {
                const ek = (0, qK.c)(Tk, {
                  tier: ik,
                  track: wk.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, mK.b)(Ck, Sk.code, ek, ik, kk)) return;
                dk(kk);
                const Xk = await (0, mK.c)(ik, kk);
                uk.current && dk(null), null !== Xk && ZX.i.showMessage({
                  translationKey: Xk
                })
              })(Gk)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${ik}:${Gk}`
            },
            children: (0, oe.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Ck("seasonPass:unlockAll"), (0, oe.jsx)("span", {
                children: "\xb7"
              }), (0, oe.jsx)(fC.e, {
                amount: null !== Gk && void 0 !== Gk ? Gk : Yk
              })]
            })
          })
        })
      })
    }
    var gK = Ck(40305),
      NK = Ck(5860),
      BK = Ck(39896),
      FK = Ck(7859);
    const kQ = {
      display: "none"
    };

    function eQ(kk) {
      const [ek, Ck] = (0, Xk.useState)({
        show: kk,
        key: 0,
        hiddenKeys: []
      });
      ek.show !== kk && Ck(kk ? {
        ...ek,
        show: kk
      } : {
        show: kk,
        key: ek.key + 1,
        hiddenKeys: [...ek.hiddenKeys, ek.key]
      });
      const Sk = ek.hiddenKeys.length > 0;
      return (0, Xk.useEffect)((() => {
        if (Sk) return (0, eV.h)((() => {
          Ck((kk => ({
            ...kk,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [Sk]), kk ? {
        keys: [...ek.hiddenKeys, ek.key],
        shownKey: ek.key
      } : {
        keys: ek.hiddenKeys,
        shownKey: null
      }
    }
    const CQ = {
        left: 1,
        right: 1
      },
      XQ = {
        left: 0,
        right: 0
      };

    function SQ(kk) {
      var ek, Ck;
      let {
        view: Sk,
        claimingKeys: wk,
        hyperWaitingCount: ik,
        onClaim: Gk,
        hidden: Yk = !1
      } = kk;
      const {
        t: dk
      } = (0, Vk.D)(), uk = (0, Xk.useRef)(null), Kk = (0, Xk.useRef)(null);
      (0, Vd.c)(Kk);
      const {
        config: Qk,
        tier: Jk,
        xpIntoTier: Pk,
        xpForNextTier: xk,
        state: ck
      } = Sk, Ak = (0, Tk.b)().userContext.getOwnedCosmeticPacks(), yk = (0, rK.q)(Sk), Uk = (0, vK.h)(ck.hasHyperRank, yk), Rk = (0, Xk.useRef)(!1);
      (0, Xk.useLayoutEffect)((() => {
        Sk.placeholder || (Rk.current = !1)
      }), [Sk.placeholder]);
      const lk = null !== (ek = null === (Ck = Sk.claimable[0]) || void 0 === Ck ? void 0 : Ck.tier) && void 0 !== ek ? ek : Math.min(Jk + 1, Qk.tierCount),
        {
          drawn: pk,
          allDrawn: nk,
          show: fk,
          showAll: Zk
        } = (0, FK.h)(Qk.tierCount, oQ, Yk),
        ak = (0, Xk.useRef)(null);
      (0, Xk.useLayoutEffect)((() => {
        const kk = uk.current;
        if (!Rk.current) {
          const ek = kk.querySelector(`[data-tier="${lk}"]`).getBoundingClientRect(),
            Ck = kk.getBoundingClientRect();
          kk.scrollLeft += ek.left - Ck.left - .3 * kk.clientWidth, kk.scrollTop += ek.top - Ck.top - .3 * kk.clientHeight, ak.current = {
            left: kk.scrollLeft,
            top: kk.scrollTop
          }
        }
        nk || fk((0, FK.c)(kk, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [lk, Sk.placeholder]), (0, Xk.useLayoutEffect)((() => {
        if (nk) return;
        const kk = uk.current;
        return (0, FK.d)(kk, (() => {
          fk((0, FK.c)(kk, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [nk, fk]), (0, BK.e)(uk, {
        onWheel: () => {
          Rk.current = !0
        }
      });
      const qk = (0, NK.e)(),
        bk = xk > 0 ? Pk / xk : 1;
      return (0, oe.jsxs)("div", {
        className: dC()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !ck.hasHyperRank
        }),
        style: Yk ? kQ : void 0,
        children: [(0, oe.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, oe.jsxs)("div", {
            className: dC()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !ck.hasHyperRank || Uk
            }),
            ref: Kk,
            children: [(0, oe.jsx)(WK.d, {
              track: "hyper",
              name: dk("seasonPass:hyperTrack"),
              locked: !ck.hasHyperRank
            }), (0, oe.jsx)(vK.e, {
              waitingCount: ik,
              hasHyperRank: ck.hasHyperRank,
              accruing: yk
            })]
          }), (0, oe.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, oe.jsx)(WK.d, {
              track: "free",
              name: dk("seasonPass:freeTrack")
            })
          })]
        }), (0, oe.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: uk,
          ...qk,
          onPointerDown: kk => {
            Rk.current = !0, qk.onPointerDown(kk)
          },
          onScroll: kk => {
            const ek = ak.current,
              {
                scrollLeft: Ck,
                scrollTop: Xk
              } = kk.currentTarget;
            nk || (null === ek || void 0 === ek ? void 0 : ek.left) === Ck && ek.top === Xk || Zk()
          },
          children: (0, oe.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Qk.tiers.map((kk => {
              const ek = kk.tier,
                Ck = function(kk, ek, Ck) {
                  if (kk <= ek) return "reached";
                  return Ck && kk === ek + 1 ? "earning" : "locked"
                }(ek, Jk, yk),
                Xk = "earning" === Ck,
                Tk = ek === Qk.tierCount,
                ik = function(kk, ek, Ck, Xk, Sk) {
                  const Tk = Math.max(0, Math.min(1, Sk));
                  if (kk < ek) return CQ;
                  const wk = Xk && ek < Ck;
                  return kk === ek ? wk ? {
                    left: 1,
                    right: Math.min(1, 2 * Tk)
                  } : CQ : wk && kk === ek + 1 ? {
                    left: 0 === ek ? Tk : Math.max(0, 2 * Tk - 1),
                    right: 0
                  } : XQ
                }(ek, Jk, Qk.tierCount, yk, bk);
              return (0, oe.jsx)(TQ, {
                tierRewards: kk,
                final: Tk,
                drawTiles: Tk || ek >= pk.from && ek <= pk.to,
                nodeState: Ck,
                roadFillLeft: ik.left,
                roadFillRight: ik.right,
                progress: Xk ? bk : 0,
                freeState: Sk.tileState({
                  tier: ek,
                  track: "free"
                }),
                hyperState: Sk.tileState({
                  tier: ek,
                  track: "hyper"
                }),
                freeClaiming: wk.has((0, rK.v)({
                  tier: ek,
                  track: "free"
                })),
                hyperClaiming: wk.has((0, rK.v)({
                  tier: ek,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Gd.g)(Qk, {
                  tier: ek,
                  track: "free"
                }, Ak),
                hyperOwnedSuperGems: (0, Gd.g)(Qk, {
                  tier: ek,
                  track: "hyper"
                }, Ak),
                hasHyperRank: ck.hasHyperRank,
                onClaim: Gk
              }, ek)
            })), !Sk.placeholder && (0, oe.jsx)(OK, {
              view: Sk
            })]
          })
        })]
      })
    }
    const oQ = 2;
    const TQ = (0, Xk.memo)((function(kk) {
      let {
        tierRewards: ek,
        final: Ck,
        drawTiles: Xk,
        nodeState: Sk,
        roadFillLeft: Tk,
        roadFillRight: wk,
        progress: ik,
        freeState: Gk,
        hyperState: Vk,
        freeClaiming: Yk,
        hyperClaiming: dk,
        freeOwnedSuperGems: uk,
        hyperOwnedSuperGems: Kk,
        hasHyperRank: Qk,
        onClaim: Jk
      } = kk;
      const {
        tier: Pk
      } = ek;
      return (0, oe.jsxs)("div", {
        className: dC()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Ck
        }),
        "data-tier": Pk,
        children: [(0, oe.jsx)(GQ, {
          tier: Pk,
          track: "hyper",
          reward: Xk ? ek.hyper : null,
          tileState: Vk,
          claiming: dk,
          ownedSuperGems: Kk,
          hyperMark: iQ(Qk, Vk),
          final: Ck,
          onClaim: Jk
        }), (0, oe.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, oe.jsx)(wQ, {
            side: "left",
            fill: Tk
          }), (0, oe.jsx)(wQ, {
            side: "right",
            fill: wk
          }), (0, oe.jsx)(gK.d, {
            tier: Pk,
            state: Sk,
            progress: ik
          })]
        }), (0, oe.jsx)(GQ, {
          tier: Pk,
          track: "free",
          reward: Xk ? ek.free : null,
          tileState: Gk,
          claiming: Yk,
          ownedSuperGems: uk,
          hyperMark: null,
          final: Ck,
          onClaim: Jk
        })]
      })
    }));

    function wQ(kk) {
      let {
        side: ek,
        fill: Ck
      } = kk;
      return (0, oe.jsx)("span", {
        className: dC()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === ek,
          SeasonPassTrackRoadRight: "right" === ek,
          SeasonPassTrackRoadFilled: Ck >= 1
        }),
        children: Ck > 0 && Ck < 1 && (0, oe.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": Ck
          }
        })
      })
    }

    function iQ(kk, ek) {
      return kk ? null : "claimed" === ek ? "bolt" : "padlock"
    }

    function GQ(kk) {
      let {
        tier: ek,
        track: Ck,
        reward: Xk,
        tileState: Sk,
        claiming: Tk,
        ownedSuperGems: wk,
        hyperMark: ik,
        final: Gk,
        onClaim: Yk
      } = kk;
      const {
        t: dk
      } = (0, Vk.D)();
      return Xk ? (0, oe.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Ck}`,
        children: (0, oe.jsx)(tK.d, {
          reward: Xk,
          tileState: Sk,
          track: Ck,
          size: "large",
          onClaim: () => {
            Yk({
              tier: ek,
              track: Ck
            })
          },
          claiming: Tk,
          hyperMark: ik,
          ownedSuperGems: wk,
          onPreview: () => {
            (0, HK.j)(Xk, {
              tier: ek,
              track: Ck
            })
          },
          children: Gk && (0, oe.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: dk("seasonPass:finalReward")
          })
        })
      }) : (0, oe.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Ck}`
      })
    }
    var VQ = Ck(5155),
      YQ = (Ck(40309), Ck(7828)),
      dQ = Ck(5607);

    function uQ(kk, ek) {
      return null === kk ? {
        name: ek("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : KQ(kk)
    }

    function KQ(kk) {
      var ek;
      return {
        name: null !== (ek = PY.c[kk].displayName) && void 0 !== ek ? ek : kk,
        previewUrl: (0, dQ.d)(kk)
      }
    }

    function QQ(kk) {
      let {
        className: ek,
        onBeforeOpen: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return (0, eC.usePurchasesAllowed)() ? (0, oe.jsxs)(Nk.i, {
        className: ek,
        onClick: () => {
          null === Ck || void 0 === Ck || Ck(), (0, Fe.t)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, oe.jsx)(Bk.c, {
          name: "gift"
        }), " ", Xk("store:sendGift")]
      }) : null
    }

    function JQ(kk, ek, Ck) {
      let Xk = null;
      return null !== Ck && (Xk = Ck.unlocked[ek] ? 0 : kk.superGems - Ck.superGems), {
        pack: kk.pack,
        earnedBy: (0, oe.jsx)(fC.e, {
          amount: kk.superGems
        }),
        toGo: Xk
      }
    }

    function PQ(kk, ek) {
      (0, HK.i)((0, oe.jsx)(xQ, {
        prize: kk,
        accruing: ek
      }))
    }

    function xQ(kk) {
      let {
        prize: {
          pack: ek,
          earnedBy: Ck,
          toGo: Sk,
          topPlaces: Tk
        },
        accruing: wk
      } = kk;
      const {
        t: ik
      } = (0, Vk.D)(), Gk = null !== (0, WT.h)() && wk, Yk = uQ(ek, ik), dk = (0, Xk.useMemo)((() => null === ek ? null : (0, Gd.h)(ek)), [ek]), uk = function(kk, ek, Ck) {
        if (null === ek) return null;
        if (0 === ek) return kk("seasonPass:giftingUnlocked");
        return Ck ? kk("seasonPass:giftingPreviewLocked", {
          superGems: ek.toLocaleString()
        }) : kk("seasonPass:seasonOver")
      }(ik, Sk, Gk);
      return (0, oe.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, oe.jsx)(zu.c, {
          children: Yk.name
        }), (0, oe.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, oe.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Ck
          }), (0, oe.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, oe.jsx)(Bk.c, {
              name: "gift"
            }), ik("seasonPass:giftingTab")]
          })]
        }), (0, oe.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== dk && (0, oe.jsx)(HK.d, {
            outfit: dk
          }), null === dk && (0, oe.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, oe.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== Yk.previewUrl && (0, oe.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: Yk.previewUrl,
                alt: "",
                draggable: !1
              }), null === Yk.previewUrl && (0, oe.jsx)(Bk.c, {
                name: "crown"
              })]
            })
          })]
        }), null === ek && (0, oe.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: ik(Gk ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== ek && void 0 !== Tk && (0, oe.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, oe.jsx)(Kd.b, {
            tier: PY.c[ek].tier
          }), ik(Gk ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: Tk
          })]
        }), null !== uk && (0, oe.jsxs)("div", {
          className: dC()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Sk
          }),
          children: [(0, oe.jsx)(Bk.c, {
            name: 0 === Sk ? "check" : "lock"
          }), uk]
        }), 0 !== Sk && Gk && (0, oe.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, oe.jsx)(QQ, {
            onBeforeOpen: HK.g
          })
        })]
      })
    }
    var cQ = Ck(5975);

    function AQ(kk) {
      let {
        config: ek,
        own: Ck,
        accruing: Xk,
        endsAtMs: Sk
      } = kk;
      const {
        t: Tk,
        selectedLanguage: wk
      } = (0, Vk.D)(), ik = (0, eC.usePurchasesAllowed)(), Gk = (0, cQ.h)(Xk && ik), Yk = Sk + 1743e5;
      let dk = Tk("seasonPass:giftingExplainerText");
      if (!Xk && (0, jK.B)() < Yk + 21e5) {
        const kk = (0, Vk.g)(wk.code, "seasonPass:giftingOverResultsText", Yk, {
          day: "numeric",
          month: "short"
        });
        dk = Tk("seasonPass:giftingOverResultsText", {
          date: kk
        })
      } else Xk || (dk = Tk("seasonPass:giftingOverText"));
      return (0, oe.jsxs)(KC.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, oe.jsxs)("div", {
          children: [(0, oe.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, oe.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Tk("seasonPass:giftingExplainerTitle")
            }), (0, oe.jsx)(TK.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, oe.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, oe.jsx)("li", {
                  children: Tk(Xk ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, oe.jsx)("li", {
                  children: Tk("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, oe.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: dk
          })]
        }), (0, oe.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [ek.tiers.map(((kk, ek) => (0, oe.jsx)(yQ, {
            prize: JQ(kk, ek, Ck),
            accruing: Xk
          }, kk.pack))), (0, oe.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), ek.topPacks.map(((kk, ek) => {
            let {
              pack: Sk,
              places: wk
            } = kk;
            return (0, oe.jsx)(yQ, {
              prize: {
                pack: Sk,
                earnedBy: Tk("seasonPass:giftingTopPlaces", {
                  places: wk
                }),
                toGo: null !== Ck && void 0 !== Ck && Ck.topPacksOwned[ek] ? 0 : null,
                topPlaces: wk
              },
              accruing: Xk
            }, Sk)
          })), (0, oe.jsx)(yQ, {
            prize: {
              pack: null,
              earnedBy: Tk("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: Xk
          })]
        }), Xk && (0, oe.jsx)(QQ, {
          className: "SeasonGiftingExplainerCta"
        }), Gk && (0, oe.jsx)(cQ.d, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function yQ(kk) {
      let {
        prize: ek,
        accruing: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), Sk = uQ(ek.pack, Xk);
      return (0, oe.jsxs)("button", {
        type: "button",
        className: dC()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === ek.pack
        }),
        onClick: () => {
          PQ(ek, Ck)
        },
        children: [(0, oe.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Sk.previewUrl && (0, oe.jsx)("img", {
            src: Sk.previewUrl,
            alt: "",
            draggable: !1
          }), null === Sk.previewUrl && (0, oe.jsx)(Bk.c, {
            name: "crown"
          })]
        }), (0, oe.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Sk.name
        }), (0, oe.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: ek.earnedBy
        })]
      })
    }
    Ck(40316);
    var UQ = Ck(4718),
      RQ = Ck(5141),
      lQ = Ck(5535);

    function pQ(kk) {
      var ek, Ck;
      let {
        leaderboard: Xk,
        config: Sk,
        accruing: wk
      } = kk;
      const {
        t: ik
      } = (0, Vk.D)(), Gk = (0, YQ.d)(Xk), Yk = (0, dQ.d)((0, UQ.g)(Sk).pack), {
        userContext: dk
      } = (0, Tk.b)(), uk = (0, UQ.n)(Sk.tiers, Xk.own.superGems, dk.playerHasRank("developer"), !0 === Xk.totalsForAll) ? Xk.own.superGems : null, Kk = Sk.tiers.length, Qk = void 0 !== Xk.around && Xk.around.length > 0 ? Xk.around : null, Jk = null !== Qk && Qk[0].rank > (null !== (ek = null === (Ck = Xk.entries.at(-1)) || void 0 === Ck ? void 0 : Ck.rank) && void 0 !== ek ? ek : 0) + 1;
      return (0, oe.jsxs)(KC.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, oe.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: ik("seasonPass:giftingLeaderboard")
        }), 0 === Xk.entries.length && (0, oe.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: ik(wk ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), Xk.entries.length > 0 && (0, oe.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: Xk.entries.map((kk => (0, oe.jsx)(nQ, {
            entry: kk,
            totalsForAll: !0 === Xk.totalsForAll,
            config: Sk,
            accruing: wk,
            topPackUrl: Yk,
            lastTier: Kk
          }, kk.player.name)))
        }), null !== Qk && (0, oe.jsxs)("div", {
          className: dC()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === Xk.totalsForAll
          }),
          children: [Jk && (0, oe.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, oe.jsx)(Bk.c, {
              name: "ellipsis"
            })
          }), (0, oe.jsx)("ol", {
            className: dC()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !Jk
            }),
            role: "list",
            children: Qk.map((kk => (0, oe.jsx)(nQ, {
              entry: kk,
              totalsForAll: !0 === Xk.totalsForAll,
              config: Sk,
              accruing: wk,
              topPackUrl: Yk,
              lastTier: Kk
            }, kk.player.name)))
          })]
        }), null === Qk && null !== Gk && (0, oe.jsxs)("div", {
          className: dC()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === Xk.totalsForAll
          }),
          children: ["number" === typeof Gk && (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Gk.toLocaleString()
            }), (0, oe.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: ik("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Gk && (0, oe.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ik("seasonPass:giftingYou")
          }), "unranked" === Gk && (0, oe.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ik("seasonPass:giftingNotRanked", {
              places: RQ.h.toLocaleString()
            })
          }), (0, oe.jsx)(aQ, {
            superGems: uk,
            lastTier: Kk
          })]
        })]
      })
    }

    function nQ(kk) {
      let {
        entry: ek,
        totalsForAll: Ck,
        config: Xk,
        accruing: Sk,
        topPackUrl: Tk,
        lastTier: wk
      } = kk;
      const {
        t: ik
      } = (0, Vk.D)();
      return (0, oe.jsxs)("li", {
        className: dC()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: ek.isOwn,
          SeasonGiftingRowTop: null !== ek.topPlace
        }),
        children: [(0, oe.jsx)("span", {
          className: "SeasonGiftingRank",
          children: ek.rank.toLocaleString()
        }), (0, oe.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, oe.jsx)(lQ.g, {
            playerSocialPreview: {
              ...ek.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), Ck && (0, oe.jsx)(ZQ, {
          topPlace: ek.topPlace,
          config: Xk,
          accruing: Sk
        }), !Ck && (0, oe.jsxs)(oe.Fragment, {
          children: [1 === ek.topPlace && (0, oe.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: ik("seasonPass:giftingWinsCharacter"),
            "aria-label": ik("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, oe.jsx)(Bk.c, {
              name: "crown"
            })
          }), null !== ek.topPlace && null !== Tk && (0, oe.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: Tk,
            alt: ik("seasonPass:giftingWinsCape"),
            title: ik("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, oe.jsx)(aQ, {
          superGems: ek.superGems,
          lastTier: wk
        })]
      })
    }
    const fQ = {
      seasonGifting1GiftBot: "robot"
    };

    function ZQ(kk) {
      let {
        topPlace: ek,
        config: Ck,
        accruing: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Vk.D)(), wk = (0, Tk.b)().userContext.getOwnedCosmeticPacks();
      if (null === ek) return null;
      const ik = [];
      1 === ek && ik.push({
        key: "ultra",
        name: Sk("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: Sk("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Gk = [...Ck.topPacks].sort(((kk, ek) => kk.places - ek.places));
      for (const {
          pack: Tk,
          places: Vk
        }
        of Gk)
        if (ek <= Vk) {
          var Yk;
          const kk = KQ(Tk);
          ik.push({
            key: Tk,
            name: kk.name,
            previewUrl: kk.previewUrl,
            icon: null !== (Yk = fQ[Tk]) && void 0 !== Yk ? Yk : null,
            prize: {
              pack: Tk,
              earnedBy: Sk("seasonPass:giftingTopPlaces", {
                places: Vk
              }),
              toGo: wk.includes(Tk) ? 0 : null,
              topPlaces: Vk
            }
          })
        } return (0, oe.jsx)(oe.Fragment, {
        children: ik.map((kk => {
          let {
            key: ek,
            name: Ck,
            previewUrl: Sk,
            icon: Tk,
            prize: wk
          } = kk;
          return (0, oe.jsxs)("button", {
            type: "button",
            className: dC()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === Tk
            }),
            title: Ck,
            "aria-label": Ck,
            onClick: () => {
              PQ(wk, Xk)
            },
            children: [null !== Tk && (0, oe.jsx)(Bk.c, {
              name: Tk
            }), null === Tk && null !== Sk && (0, oe.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Sk,
              alt: "",
              draggable: !1
            })]
          }, ek)
        }))
      })
    }

    function aQ(kk) {
      let {
        superGems: ek,
        lastTier: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return null === ek ? (0, oe.jsx)(TK.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: Xk("seasonPass:giftingTotalsHidden", {
          tier: Ck
        })
      }) : (0, oe.jsx)(fC.e, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: ek
      })
    }

    function qQ(kk) {
      var ek, Ck;
      let {
        config: Sk,
        own: Tk,
        accruing: wk
      } = kk;
      const {
        t: ik
      } = (0, Vk.D)(), Gk = null !== (ek = null === Tk || void 0 === Tk ? void 0 : Tk.superGems) && void 0 !== ek ? ek : 0, Yk = null !== (Ck = null === Tk || void 0 === Tk ? void 0 : Tk.unlocked) && void 0 !== Ck ? Ck : [], dk = Sk.tiers[Sk.tiers.length - 1], uk = null !== Tk && Yk.every(Boolean), Kk = Math.min((0, UQ.c)(Sk.tiers, Gk), Sk.tiers.length - 1);
      return (0, oe.jsxs)(KC.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, oe.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, oe.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: ik("seasonPass:giftingYourGifts")
          }), uk && wk && (0, oe.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: ik("seasonPass:giftingAllUnlocked")
          }), !wk && (0, oe.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: ik("seasonPass:seasonOver")
          })]
        }), null !== Tk && (0, oe.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": ik("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": dk.superGems,
          "aria-valuenow": Math.min(Gk, dk.superGems),
          "aria-valuetext": ik("seasonPass:giftingTotalA11y", {
            superGems: Gk.toLocaleString()
          })
        }), (0, oe.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Sk.tiers.map(((kk, ek) => {
            const Ck = KQ(kk.pack),
              Vk = (0, YQ.c)(Sk.tiers, ek, Gk);
            return (0, oe.jsxs)(Xk.Fragment, {
              children: [(0, oe.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, oe.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Vk + "%"
                  }
                }), null !== Tk && ek === Kk && (0, oe.jsx)(KC.e, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Vk
                  },
                  children: (0, oe.jsx)(fC.e, {
                    amount: Gk
                  })
                })]
              }), (0, oe.jsxs)("button", {
                type: "button",
                className: dC()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Yk[ek]
                }),
                onClick: () => {
                  PQ(JQ(kk, ek, Tk), wk)
                },
                children: [(0, oe.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, oe.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: ik("seasonPass:previewTier", {
                      tier: ek + 1
                    })
                  }), null !== Ck.previewUrl && (0, oe.jsx)("img", {
                    src: Ck.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Yk[ek] && (0, oe.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: ik("seasonPass:giftingUnlocked"),
                    children: (0, oe.jsx)(Bk.c, {
                      name: "check"
                    })
                  })]
                }), (0, oe.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Ck.name
                }), (0, oe.jsx)(fC.e, {
                  className: "SeasonGiftingRoadAmount",
                  amount: kk.superGems
                })]
              })]
            }, kk.pack)
          }))
        })]
      })
    }

    function bQ(kk) {
      let {
        message: ek,
        onRetry: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return (0, oe.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, oe.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: ek
        }), (0, oe.jsx)(Nk.d, {
          className: "SeasonPassScreenRetry",
          onClick: Ck,
          children: Xk("seasonPass:retry")
        })]
      })
    }
    var rQ = Ck(7833);

    function MQ(kk) {
      let {
        seasonId: ek,
        config: Ck,
        accruing: Xk,
        endsAtMs: Sk
      } = kk;
      const {
        t: wk
      } = (0, Vk.D)(), {
        state: ik,
        retry: Gk
      } = (0, rQ.b)(ek, !0), Yk = (0, Tk.b)().userContext.getOwnedCosmeticPacks(), dk = "loaded" === ik.status ? {
        superGems: ik.leaderboard.own.superGems,
        unlocked: (0, YQ.g)(Ck.tiers, ik.leaderboard.own.superGems, Yk),
        topPacksOwned: Ck.topPacks.map((kk => {
          let {
            pack: ek
          } = kk;
          return Yk.includes(ek)
        }))
      } : null;
      return (0, oe.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, oe.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === ik.status && (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsx)(qQ, {
              config: Ck,
              own: null,
              accruing: Xk
            }), (0, oe.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, oe.jsx)(ee.b, {})
            })]
          }), "error" === ik.status && (0, oe.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, oe.jsx)(bQ, {
              message: wk("seasonPass:errorLoadGifting"),
              onRetry: Gk
            })
          }), "loaded" === ik.status && null !== dk && (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsx)(qQ, {
              config: Ck,
              own: dk,
              accruing: Xk
            }), (0, oe.jsx)(pQ, {
              leaderboard: ik.leaderboard,
              config: Ck,
              accruing: Xk
            })]
          })]
        }), (0, oe.jsx)(AQ, {
          config: Ck,
          own: dk,
          accruing: Xk,
          endsAtMs: Sk
        })]
      })
    }
    var jQ = Ck(11266);

    function LQ(kk) {
      let {
        show: ek
      } = kk;
      const {
        keys: Ck,
        shownKey: Xk
      } = eQ(ek);
      return (0, oe.jsx)(oe.Fragment, {
        children: Ck.map((kk => (0, oe.jsx)(zQ, {
          show: kk === Xk
        }, kk)))
      })
    }

    function zQ(kk) {
      let {
        show: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), Sk = (0, WT.n)();
      (0, Xk.useEffect)((() => ek ? HK.g : void 0), [ek]);
      const [wk, ik] = (0, bK.d)(ek, (kk => {
        (0, Lk.reportAnalyticsClick)({
          id: "season_pass.open",
          value: kk
        })
      })), {
        userContext: Gk
      } = (0, Tk.b)(), Yk = "loaded" === Sk.status ? Sk.view : "noSeason" === Sk.status ? null : function(kk) {
        var ek;
        let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Xk = (0, jK.B)(Ck),
          Sk = (0, MK.h)(Xk);
        if (null === Sk) return null;
        if ((null === (ek = LK) || void 0 === ek ? void 0 : ek.config) !== Sk || LK.state.hasHyperRank !== kk || zK !== (0, jK.f)()) {
          zK = (0, jK.f)();
          const ek = {
            seasonId: Sk.seasonId,
            seasonNumber: Sk.seasonNumber,
            xp: 0,
            endsInMs: Sk.endsAtMs - Xk,
            claimEndsInMs: Sk.endsAtMs + Sk.claimGraceMs - Xk,
            hasHyperRank: kk,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          LK = {
            ...(0, rK.g)(Sk, ek, Ck),
            claimable: [],
            placeholder: !0
          }
        }
        return LK
      }(Gk.getPlayerRanks().includes("hyper"));
      return (0, oe.jsxs)(gk.b, {
        className: "SeasonPassScreen",
        style: ek ? void 0 : kQ,
        bleed: !0,
        children: [null === Yk && "loading" === Sk.status && (0, oe.jsx)(ee.b, {}), null === Yk && "error" === Sk.status && (0, oe.jsx)(hQ, {}), "noSeason" === Sk.status && (0, oe.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, oe.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Gd.e)(Ck)
          })
        }), null !== Yk && (0, oe.jsx)(EQ, {
          show: ek,
          view: Yk,
          claimingKeys: "loaded" === Sk.status ? Sk.claimingKeys : DQ,
          loadFailed: "error" === Sk.status,
          tab: wk,
          onTabChange: ik
        })]
      })
    }

    function hQ() {
      const {
        t: kk
      } = (0, Vk.D)();
      return (0, oe.jsx)(bQ, {
        message: kk("seasonPass:errorLoad"),
        onRetry: () => {
          WT.d.retry()
        }
      })
    }
    const DQ = new Set;

    function EQ(kk) {
      let {
        show: ek,
        view: Ck,
        claimingKeys: Sk,
        loadFailed: Tk,
        tab: wk,
        onTabChange: ik
      } = kk;
      const {
        t: Gk
      } = (0, Vk.D)(), Yk = Ck.config.gifting, dk = null !== Yk && "gifting" === wk, uk = (0, rK.j)(Ck), Kk = Sk.size > 0, Qk = (0, VQ.B)(), Jk = (0, Xk.useRef)({
        view: Ck,
        itemsEnabled: Qk
      });
      Jk.current = {
        view: Ck,
        itemsEnabled: Qk
      };
      const Pk = (0, Xk.useCallback)((kk => {
          const {
            view: ek,
            itemsEnabled: Ck
          } = Jk.current, Xk = (0, qK.c)(ek.config, kk);
          null !== Xk && (0, rK.u)(Xk, ek, Ck) ? (0, HK.j)(Xk, kk) : function(kk) {
            WT.d.claim(kk).catch((kk => {
              console.error("Failed to claim season pass reward", kk)
            }))
          }(kk)
        }), []),
        {
          body: xk,
          pageTabs: ck
        } = (0, Xk.useContext)(Ok.h);
      (0, jQ.f)(xk, ek && null !== Yk && ck, (kk => {
        ik(1 === kk ? "gifting" : "pass")
      }));
      const {
        keys: Ak,
        shownKey: yk
      } = eQ(!dk && !Tk);
      return (0, oe.jsxs)("div", {
        className: dC()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: dk,
          SeasonPassScreenPlaceholder: Ck.placeholder
        }),
        children: [(0, oe.jsx)(IK, {
          view: Ck,
          claiming: Kk
        }), ek && null !== Yk && !ck && (0, oe.jsx)(GV.e, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: Gk("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: Gk("seasonPass:giftingTab")
          }],
          value: wk,
          ariaLabel: Gk("seasonPass:title"),
          onChange: ik,
          swipeable: !0
        }), dk && (0, oe.jsx)(MQ, {
          seasonId: Ck.state.seasonId,
          config: Yk,
          accruing: (0, rK.q)(Ck),
          endsAtMs: Ck.config.endsAtMs
        }, Ck.state.seasonId), !dk && Tk && (0, oe.jsx)(hQ, {}), Ak.map((kk => {
          const Tk = !ek || kk !== yk;
          return (0, oe.jsxs)(Xk.Fragment, {
            children: [(0, oe.jsx)(SQ, {
              view: Ck,
              claimingKeys: Sk,
              hyperWaitingCount: uk,
              onClaim: Pk,
              hidden: Tk
            }), (0, oe.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: Tk ? kQ : void 0,
              children: [(0, oe.jsx)(sK, {
                count: Ck.claimable.length,
                claiming: Kk
              }), (0, oe.jsx)(vK.e, {
                waitingCount: uk,
                hasHyperRank: Ck.state.hasHyperRank,
                accruing: (0, rK.q)(Ck)
              })]
            })]
          }, kk)
        }))]
      })
    }
    var sQ = Ck(5241);

    function IQ() {
      return (0, oe.jsx)(sQ.f, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var tQ = Ck(1588);

    function WQ(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Ck => (0, oe.jsxs)(oe.Fragment, {
        children: [(0, oe.jsx)("span", {
          className: Ck,
          children: kk
        }), ek]
      })
    }

    function HQ(kk) {
      return (0, Jk.r)((0, Jk.B)(kk))
    }

    function vQ() {
      const {
        t: kk
      } = (0, Vk.D)(), {
        gameState: ek
      } = (0, Kk.r)(["gameState"]), Ck = (0, WT.q)(), Xk = mV(), Sk = !!(0, ik.i)("canCustomiseChar"), Tk = (0, NV.e)(), wk = "inGame" === ek, Yk = kk => () => {
        Qk.g.openPage(kk)
      }, dk = [{
        key: HQ(xk.q.SETTINGS),
        page: xk.q.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: kk("general:settings"),
        name: WQ(kk("general:settings")),
        open: Yk(xk.q.SETTINGS),
        Shown: null
      }];
      if (wk && !Sk || dk.push({
          key: HQ(xk.q.CUSTOMISATION),
          page: xk.q.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: kk("general:customize"),
          name: WQ(kk("general:customize")),
          open: Yk(xk.q.CUSTOMISATION),
          Shown: null
        }), Gk.featureFlags.useSocialFeatures && dk.push({
          key: HQ(xk.q.SOCIAL),
          page: xk.q.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: kk("socialBar:social"),
          name: WQ(kk("socialBar:social"), (0, oe.jsx)(dY.d, {})),
          open: () => {
            (0, Lk.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), Qk.g.openPage(xk.q.SOCIAL)
          },
          Shown: null
        }), Ck) {
        const ek = null !== Ck.gifting;
        dk.push({
          key: HQ(xk.q.SEASON_PASS),
          page: xk.q.SEASON_PASS,
          seasonPassTab: ek ? "pass" : null,
          icon: "ticket-perforated",
          title: kk("seasonPass:title"),
          name: WQ(kk("seasonPass:title")),
          open: () => {
            (0, bK.c)("menuTab")
          },
          Shown: null
        }), ek && dk.push({
          key: `${HQ(xk.q.SEASON_PASS)}_gifting`,
          page: xk.q.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: kk("seasonPass:giftingTab"),
          name: WQ(kk("seasonPass:giftingTab")),
          open: () => {
            (0, bK.c)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (JV) {
        const {
          Label: kk,
          Shown: ek
        } = JV;
        dk.push({
          key: HQ(xk.G),
          page: xk.G,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: ek => (0, oe.jsx)(kk, {
            nameClassName: ek
          }),
          open: Yk(xk.G),
          Shown: ek
        })
      }
      return Xk.shown && dk.push({
        key: HQ(xk.q.COSMETIC_SHOP),
        page: xk.q.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: kk("store:title"),
        name: WQ(kk("store:title"), (0, oe.jsx)(OV, {
          badge: Xk.badge
        })),
        open: Yk(xk.q.COSMETIC_SHOP),
        Shown: null
      }), Tk && dk.push({
        key: HQ(xk.q.LOBBY_LEADERBOARD),
        page: xk.q.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: gV.l.icon,
        title: kk("general:lobby"),
        name: WQ(kk("general:lobby")),
        open: gV.l.open,
        Shown: null
      }), dk
    }

    function mQ(kk) {
      let {
        entry: ek,
        children: Ck
      } = kk;
      const {
        Shown: Xk
      } = ek;
      return null === Xk ? (0, oe.jsx)(oe.Fragment, {
        children: Ck
      }) : (0, oe.jsx)(Xk, {
        children: Ck
      })
    }

    function OQ(kk, ek, Ck) {
      return kk.page === ek && (null === kk.seasonPassTab || kk.seasonPassTab === Ck)
    }
    var gQ = Ck(1411);
    const NQ = ["full", "named", "compact", "icons"];

    function BQ(kk) {
      var ek;
      let {
        entry: Ck,
        open: Xk,
        joined: Sk,
        inGame: Tk
      } = kk;
      const wk = {
          ...Tk ? {
            role: "button"
          } : (0, Nk.gb)({
            focusOnClick: !1
          }),
          ...tQ.e
        },
        ik = (0, cG.f)((kk => {
          (0, Nk.db)(kk.currentTarget), Xk || Ck.open()
        }), "pointerup");
      return (0, oe.jsxs)("div", {
        ...wk,
        ...(0, Lk.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: Ck.key
        }, Xk),
        onPointerDown: kk => {
          wk.onPointerDown(kk), ik.onPointerDown(kk)
        },
        onPointerUp: kk => {
          wk.onPointerUp(kk), ik.onPointerUp(kk)
        },
        onClick: ik.onClick,
        title: null !== (ek = Ck.title) && void 0 !== ek ? ek : void 0,
        "aria-current": Xk ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": Xk ? "true" : void 0,
        className: dC()("MenuPageTab", {
          MenuPageTabOpen: Xk,
          MenuPageTabJoined: Sk
        }),
        children: [(0, oe.jsx)(Bk.c, {
          name: Ck.icon,
          fixedWidth: !0
        }), Ck.name("MenuPageTabName")]
      })
    }

    function FQ(kk) {
      let {
        page: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)(), {
        gameState: Sk
      } = (0, Kk.r)(["gameState"]), Tk = vQ(), wk = (0, bK.e)(), [ik, Gk] = (0, Xk.useState)(null), [Yk, dk] = (0, Xk.useState)(null);
      ! function(kk, ek) {
        (0, Xk.useLayoutEffect)((() => {
          if (!kk || !ek) return;
          const Ck = kk.parentElement,
            Xk = () => ek.offsetWidth <= kk.clientWidth + 1,
            Sk = new ResizeObserver((() => {
              var kk;
              if ((0, gQ.o)(window.innerWidth, window.innerHeight)) return void(Ck.dataset.pageTabs = "dropdown");
              let ek = NQ.indexOf(null !== (kk = Ck.dataset.pageTabs) && void 0 !== kk ? kk : "");
              if (-1 === ek && (ek = void 0 === Ck.dataset.pageTabs ? 0 : NQ.length - 1, Ck.dataset.pageTabs = NQ[ek]), Xk()) {
                for (; ek > 0; ek--)
                  if (Ck.dataset.pageTabs = NQ[ek - 1], !Xk()) return void(Ck.dataset.pageTabs = NQ[ek])
              } else {
                for (ek++; ek < NQ.length; ek++)
                  if (Ck.dataset.pageTabs = NQ[ek], Xk()) return;
                Ck.dataset.pageTabs = "dropdown"
              }
            }));
          Sk.observe(Ck), Sk.observe(kk), Sk.observe(ek);
          for (const ek of Ck.children)
            if (ek !== kk) {
              Sk.observe(ek);
              for (const kk of ek.children) Sk.observe(kk)
            } return () => {
            Sk.disconnect(), delete Ck.dataset.pageTabs
          }
        }), [kk, ek])
      }(ik, Yk);
      const uk = "inGame" === Sk;
      return (0, oe.jsx)("div", {
        ref: Gk,
        className: "MenuPageTabs",
        children: (0, oe.jsx)("div", {
          ref: dk,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": Ck("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: Tk.map(((kk, Ck) => (0, oe.jsx)(mQ, {
            entry: kk,
            children: (0, oe.jsx)(BQ, {
              entry: kk,
              open: OQ(kk, ek, wk),
              joined: Ck > 0 && Tk[Ck - 1].page === kk.page,
              inGame: uk
            })
          }, kk.key)))
        })
      })
    }
    var kJ = Ck(2251);

    function eJ(kk) {
      let {
        entryKey: ek,
        onCount: Ck
      } = kk;
      return (0, Xk.useEffect)((() => (Ck(ek, 1), () => {
        Ck(ek, -1)
      })), [ek, Ck]), null
    }

    function CJ(kk) {
      let {
        entry: ek,
        onTouchPick: Ck
      } = kk;
      const Xk = (0, cG.f)((() => {
        Ck(ek)
      }), "pointerup");
      return (0, oe.jsxs)("div", {
        ...tQ.e,
        onPointerDown: kk => {
          tQ.e.onPointerDown(kk), Xk.onPointerDown(kk)
        },
        onPointerUp: kk => {
          tQ.e.onPointerUp(kk), Xk.onPointerUp(kk)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, oe.jsx)(Bk.c, {
          name: ek.icon,
          fixedWidth: !0
        }), ek.name("MenuPageTabsDropdownRowName")]
      })
    }

    function XJ(kk) {
      var ek, Ck;
      let {
        page: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Vk.D)(), {
        gameState: wk
      } = (0, Kk.r)(["gameState"]), ik = vQ(), Gk = (0, bK.e)(), Yk = (0, Xk.useRef)(null), [dk, uk] = (0, Xk.useState)((() => new Map)), Qk = (0, Xk.useCallback)(((kk, ek) => {
        uk((Ck => {
          var Xk;
          return new Map(Ck).set(kk, (null !== (Xk = Ck.get(kk)) && void 0 !== Xk ? Xk : 0) + ek)
        }))
      }), []);
      (0, Xk.useEffect)((() => {
        const kk = Yk.current;
        return (0, kJ.d)((() => (0, kJ.u)() && (0, TX.e)(kk)))
      }), []), (0, Xk.useEffect)((() => {
        const kk = Yk.current,
          ek = new ResizeObserver((ek => {
            let [Ck] = ek;
            0 === Ck.contentRect.height && (0, TX.e)(kk)
          }));
        return ek.observe(kk), () => {
          ek.disconnect()
        }
      }), []);
      const Jk = ik.filter((kk => null !== kk.Shown)),
        Pk = ik.filter((kk => {
          var ek;
          return null === kk.Shown || (null !== (ek = dk.get(kk.key)) && void 0 !== ek ? ek : 0) > 0
        })),
        xk = ik.find((kk => OQ(kk, Sk, Gk))),
        ck = kk => {
          kk !== xk && ((0, Lk.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: kk.key
          }), kk.open())
        },
        Ak = kk => {
          (0, TX.e)(Yk.current), ck(kk)
        };
      return (0, oe.jsxs)("div", {
        ref: Yk,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: kk => {
          (0, Nk.db)(kk.currentTarget)
        },
        children: [Jk.map((kk => (0, oe.jsx)(mQ, {
          entry: kk,
          children: (0, oe.jsx)(eJ, {
            entryKey: kk.key,
            onCount: Qk
          })
        }, kk.key))), (0, oe.jsx)(TX.c, {
          options: Pk.map((kk => ({
            value: kk.key,
            label: (0, oe.jsx)(CJ, {
              entry: kk,
              onTouchPick: Ak
            })
          }))),
          value: null !== (ek = null === xk || void 0 === xk ? void 0 : xk.key) && void 0 !== ek ? ek : "",
          label: (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsx)(Bk.c, {
              name: null !== (Ck = null === xk || void 0 === xk ? void 0 : xk.icon) && void 0 !== Ck ? Ck : "layer-group",
              fixedWidth: !0
            }), (0, oe.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === xk || void 0 === xk ? void 0 : xk.name("MenuPageTabsDropdownName"), void 0 === xk && (0, oe.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: Tk("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== wk,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: kk => {
            const ek = Pk.find((ek => ek.key === kk.value));
            ck(ek)
          }
        })]
      })
    }
    var SJ = Ck(40318),
      oJ = Ck(4600),
      TJ = Ck(40326),
      wJ = Ck(40330),
      iJ = Ck(40339),
      GJ = Ck(1393);
    const VJ = (0, Xk.lazy)((() => Promise.all([Ck.e(148), Ck.e(269), Ck.e(270), Ck.e(150)]).then((() => Ck(43186))).then((kk => ({
      default: kk.CodeEditor
    })))));

    function YJ() {
      Qk.g.openPage(xk.q.WORLD_CODE)
    }

    function dJ() {
      null === Qk.g.topDialog() ? Qk.g.close() : Qk.g.closePage(xk.q.WORLD_CODE)
    }
    const uJ = (0, Xk.memo)((function(kk) {
        let {
          show: ek
        } = kk;
        const {
          gameState: Ck
        } = (0, Kk.r)(["gameState"]);
        return "inGame" === Ck && (0, oe.jsx)(Xk.Suspense, {
          fallback: null,
          children: (0, oe.jsx)(VJ, {
            show: ek,
            onOpen: YJ,
            onClose: dJ,
            isLobbyCode: !0
          })
        })
      })),
      KJ = (0, KV.d)() ? (0, Xk.lazy)((() => Promise.all([Ck.e(319), Ck.e(314), Ck.e(317), Ck.e(321), Ck.e(352), Ck.e(353)]).then((() => Ck(45299))))) : null,
      QJ = (0, Xk.memo)((function() {
        const {
          t: kk
        } = (0, Vk.D)(), {
          gameState: ek,
          crosshairGameView: Ck,
          everythingMenuOverLoadingScreen: wk,
          worldPanelHud: ik
        } = (0, Kk.r)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), Yk = (0, SJ.e)("legacyNavigationBar"), dk = (0, Qk.m)(), uk = (0, GJ.d)(dk), Pk = (0, Jk.A)(uk), ck = (0, Jk.o)(uk), yk = (0, Jk.n)(dk), Uk = (0, Jk.e)(dk), Rk = "inGame" === ek, lk = (0, eC.usePurchasesAllowed)(), [pk, nk] = (0, Xk.useState)(null), fk = (0, Xk.useRef)(null), Zk = (0, Jk.k)(dk, xk.q.CUSTOMISATION);
        (0, Xk.useEffect)((() => {
          Zk && (0, Lk.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, oJ.e)()
          })
        }), [Zk]), (0, Xk.useEffect)((() => {
          !Uk && Kk.b.get("everythingMenuOverLoadingScreen") && Kk.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Uk]);
        const ak = Pk === xk.q.SHOP,
          qk = (0, Xk.useRef)(null),
          bk = (0, Xk.useCallback)((() => null !== qk.current && (0, kK.f)(qk.current)), []);
        (0, Xk.useEffect)((() => Qk.g.registerStepBack(bk)), [bk]);
        const rk = Uk && !Ck && null === (0, Jk.L)(dk),
          Mk = function(kk) {
            const {
              userContext: ek
            } = (0, Tk.b)(), Ck = rV("menuAdForRanks", ek !== Ge.NULL_USER_CONTEXT ? (0, CK.d)(ek.getPlayerRanks()) : null, !0), Xk = !(0, Gk.isMobileApp)() && (0, XK.l)() && Ck;
            return {
              shown: jV(kk, Xk) && kk,
              mountsAd: Xk
            }
          }(rk && Pk !== xk.q.COSMETIC_SHOP && Pk !== xk.q.WORLD_CODE),
          jk = !Rk,
          zk = rk && jk;
        let hk = jk || Pk === xk.G ? "1" : "0.85";
        null !== ik && (hk = "0"), (0, Xk.useLayoutEffect)((() => {
          if (zk) return Kk.b.set({
            menuCoversPage: !0
          }), () => {
            Kk.b.set({
              menuCoversPage: !1
            })
          }
        }), [zk]), (0, wJ.e)("EverythingMenuShown", rk), (0, wJ.e)("EverythingMenuCoversPage", zk);
        const Dk = (0, Xk.useRef)(null),
          Ek = rk && Rk;
        (0, TJ.e)(Dk, Ek && ck, ".PauseMenuLeave", "leave"), (0, TJ.e)(Dk, Ek, ".EverythingMenuBody", "menu");
        const sk = null !== Pk && !ak,
          Ik = sk && Pk !== xk.q.WORLD_CODE && Yk,
          [tk, Wk] = (0, Xk.useState)(null),
          [Hk, vk] = (0, Xk.useState)(null),
          mk = (0, Xk.useMemo)((() => ({
            page: tk,
            tabs: Hk,
            body: qk,
            pageTabs: Ik
          })), [tk, Hk, Ik]),
          [gk, Bk] = (0, Xk.useState)(0),
          ke = gk > 0;
        (0, TJ.e)(Dk, Ek && sk, ke ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const ee = (0, oe.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: vk
          }),
          Ce = (0, oe.jsx)("div", {
            className: dC()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== pk,
              EverythingMenuCloseButtonInBar: sk
            }),
            "data-click-sound": "on",
            onClick: () => {
              Qk.g.closeTop()
            },
            children: (0, oe.jsx)(Nk.h, {
              className: "EverythingMenuCloseButton",
              padBack: null === pk
            })
          });
        return (0, oe.jsx)(OT.d, {
          showing: Uk,
          globallyUniqueKey: Mo.b,
          alwaysMountChildren: !0,
          keepsMovement: ak,
          doGameplayStartStopOnShow: Rk && Pk !== xk.q.WORLD_CODE,
          children: (0, oe.jsx)(NT.d, {
            className: dC()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: wk,
              EverythingMenuWorldTouchControl: "touchControls" === ik
            }),
            show: rk,
            children: (0, oe.jsx)(gT.e, {
              close: () => {
                Qk.g.back()
              },
              escDoesExit: Pk !== xk.q.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== pk ? sG : void 0,
              closeOnPressBackground: tG,
              children: (0, oe.jsxs)("div", {
                className: dC()("EverythingMenu", {
                  EverythingMenuWithBar: sk && !ke,
                  EverythingMenuWithAd: Mk.shown
                }),
                ref: Dk,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": hk
                },
                children: [(null !== Pk && !sk || ck && !Rk) && null === pk && Ce, null !== Pk && null !== pk && (0, Sk.createPortal)(Ce, pk), (0, oe.jsx)("div", {
                  ref: qk,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, oe.jsx)(Ok.h.Provider, {
                    value: mk,
                    children: (0, oe.jsxs)(Ok.c.Provider, {
                      value: Bk,
                      children: [(yk || Rk) && (0, oe.jsx)(QY, {
                        open: yk,
                        show: ck
                      }), (0, oe.jsx)(hT, {
                        show: Pk === xk.q.SETTINGS
                      }), (0, oe.jsx)(mT, {
                        show: Pk === xk.q.CUSTOMISATION
                      }), (0, oe.jsx)(YG.Provider, {
                        value: nk,
                        children: (0, oe.jsx)(Xk.Suspense, {
                          fallback: null,
                          children: (0, oe.jsx)(CV, {
                            show: ak
                          })
                        })
                      }), (0, oe.jsx)(dV, {
                        show: Pk === xk.q.LOBBY_LEADERBOARD
                      }), lk && (0, oe.jsx)(Fu, {
                        show: Pk === xk.q.COSMETIC_SHOP
                      }), !lk && (0, oe.jsx)(ru, {
                        show: Pk === xk.q.COSMETIC_SHOP
                      }), (0, oe.jsx)(ZK, {
                        show: Pk === xk.q.SOCIAL
                      }), (0, oe.jsx)(LQ, {
                        show: Pk === xk.q.SEASON_PASS
                      }), (0, oe.jsx)(uJ, {
                        show: Pk === xk.q.WORLD_CODE
                      }), KJ && Pk === xk.G && (0, oe.jsx)(Xk.Suspense, {
                        fallback: (0, oe.jsx)(Fk.c, {}),
                        children: (0, oe.jsx)(KJ, {})
                      })]
                    })
                  })
                }), sk && (0, oe.jsxs)("div", {
                  className: dC()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: ke,
                    EverythingMenuBarWithPageTabs: Ik
                  }),
                  "data-taps-while-playing": "touchControls" === ik ? "" : void 0,
                  children: [(0, oe.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!ke && (0, oe.jsx)(xV.d, {
                      place: "bar"
                    }), Ik && (0, oe.jsx)(XJ, {
                      page: Pk
                    }), Ik && ee, (0, oe.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: Wk
                    })]
                  }), !Ik && ee, Ik && (0, oe.jsx)(FQ, {
                    page: Pk
                  }), (0, oe.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!Rk && (0, Ak.isDiscordClient)() && (0, oe.jsx)(Nk.S, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, IC.q)()
                      },
                      children: kk("settingsMenu:exitGame")
                    }), lk && (0, oe.jsx)(IQ, {}), null === pk && Ce]
                  })]
                }), (0, oe.jsx)(Xk.Suspense, {
                  fallback: null,
                  children: (0, oe.jsx)(iJ.c, {})
                }), (Mk.mountsAd || Mk.shown) && (0, oe.jsx)(NT.d, {
                  ref: fk,
                  className: dC()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: ak
                  }),
                  show: Mk.shown,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: Mk.mountsAd && (0, oe.jsx)(eK.e, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: fk
                    },
                    showing: Mk.shown,
                    verticalAlign: "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  40215: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk,
      g: () => Yk
    });
    const Xk = Ck.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Sk = Ck.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Tk = Ck.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      wk = Ck.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      ik = Ck.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Gk = new Map([
        [2100, Xk],
        [5250, Tk],
        [11e3, wk],
        [22e3, ik]
      ]);

    function Vk(kk) {
      return Gk.get(kk)
    }
    const Yk = Sk
  },
  40262: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Jk,
      i: () => xk
    });
    Ck(40269);
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(1579),
      Gk = Ck(2007),
      Vk = Ck(5236),
      Yk = Ck(1917),
      dk = Ck(4702),
      uk = Ck(5624),
      Kk = Ck(3402),
      Qk = Ck(1402);

    function Jk(kk) {
      let {
        endsAt: ek,
        className: Ck,
        children: Xk
      } = kk;
      return (0, Qk.jsxs)(ik.e, {
        level: 2,
        as: "span",
        className: Tk()("NewPlayerDealClock", Ck),
        children: [(0, Qk.jsx)(Yk.c, {
          name: "hourglass"
        }), (0, Qk.jsx)(Vk.h, {
          toTime: ek
        }), Xk]
      })
    }

    function Pk(kk) {
      let {
        offered: ek,
        needsLogin: Ck,
        busy: Xk,
        highlight: Sk,
        lit: Vk,
        onBuy: Yk
      } = kk;
      const {
        t: Jk
      } = (0, wk.D)(), {
        pack: Pk
      } = ek, xk = (0, uk.e)(ek.package), ck = Jk("newPlayerDeal:split", {
        usual: Pk.usualGems.toLocaleString(),
        bonus: (Pk.gems - Pk.usualGems).toLocaleString()
      });
      return (0, Qk.jsxs)(ik.e, {
        level: 2,
        className: Tk()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Sk
        }),
        children: [(0, Qk.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Vk && (0, Qk.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Qk.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Qk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Qk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Qk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Qk.jsx)("img", {
            src: Kk.b[ek.tier],
            alt: "",
            draggable: !1
          }), (0, Qk.jsx)(ik.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Jk("newPlayerDeal:tag")
          })]
        }), (0, Qk.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Qk.jsx)(dk.e, {
            className: "NewPlayerDealPackAmount",
            amount: Pk.gems
          }), Vk && (0, Qk.jsx)(ik.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: ck
          }), !Vk && (0, Qk.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: ck
          })]
        }), (0, Qk.jsx)(Gk.i, {
          className: "NewPlayerDealBuy",
          loading: Xk,
          onClick: Yk,
          ariaLabel: Jk("newPlayerDeal:buyLabel", {
            amount: Pk.gems.toLocaleString(),
            price: xk
          }),
          children: Jk(Ck ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: xk
          })
        })]
      })
    }

    function xk(kk) {
      let {
        view: ek,
        needsLogin: Ck,
        busy: Sk,
        highlight: Gk,
        lit: Vk = !1,
        limitBelow: Yk = !0,
        onBuy: dk
      } = kk;
      const {
        t: uk
      } = (0, wk.D)();
      return (0, Qk.jsxs)("div", {
        className: Tk()("NewPlayerDealPacks", ek.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ek.packs.map(((kk, ek) => (0, Qk.jsxs)(Xk.Fragment, {
          children: [ek > 0 && (0, Qk.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Qk.jsx)("i", {})
          }), (0, Qk.jsx)(Pk, {
            offered: kk,
            needsLogin: Ck,
            busy: Sk,
            highlight: Gk === kk.pack.packageId,
            lit: Vk,
            onBuy: () => {
              dk(kk)
            }
          })]
        }, kk.pack.packageId))), Yk && (0, Qk.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Qk.jsx)(ik.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: uk("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40277: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Zk,
      g: () => qk,
      k: () => fk
    });
    Ck(40269);
    var Xk = Ck(5316),
      Sk = Ck(2043),
      Tk = Ck(5310),
      wk = Ck(5383),
      ik = Ck(5453),
      Gk = Ck(5433),
      Vk = Ck(5342),
      Yk = Ck(1510),
      dk = Ck(1874),
      uk = Ck(1414),
      Kk = Ck(2007),
      Qk = Ck(1917),
      Jk = Ck(4702),
      Pk = Ck(5246),
      xk = Ck(5396),
      ck = Ck(5215),
      Ak = Ck(5218),
      yk = Ck(5221),
      Uk = Ck(1402);
    const Rk = new ik.e(Vk.getBillingClient, Vk.addPurchaseRecordListener);

    function lk(kk, ek) {
      return (null === kk || !(0, ck.p)(kk)) && ((0, Sk.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ek.pack.packageId}`
      }), null !== kk && (0, ck.u)(kk), (0, xk.s)() || Zk(ek.pack.gems), !0)
    }
    const pk = "newPlayerDeal";

    function nk(kk, ek) {
      const Ck = kk.packs[ek];
      return void 0 === Ck ? null : {
        pkg: Ck.package,
        hostInput: (0, Gk.d)(pk, null)
      }
    }

    function fk(kk, ek) {
      const Ck = null === (0, Ak.n)() && !ek;
      (0, Gk.l)(Ck ? nk(kk, 0) : null), (0, Gk.l)(Ck ? nk(kk, 1) : null)
    }

    function Zk(kk) {
      dk.NotificationProvider.showCustomPopup({
        body: ek => (0, Uk.jsx)(ak, {
          gems: kk,
          close: ek
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ak(kk) {
      let {
        gems: ek,
        close: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Yk.D)();
      return (0, Uk.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Uk.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Uk.jsx)(Qk.c, {
            name: "circle-check"
          }), (0, Uk.jsx)(Jk.e, {
            amount: ek
          }), (0, Uk.jsx)("span", {
            children: Xk("newPlayerDeal:added")
          })]
        }), (0, Uk.jsx)(Kk.i, {
          className: "NewPlayerDealAddedOk",
          onClick: Ck,
          children: Xk("general:ok")
        })]
      })
    }

    function qk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Ck
      } = (0, uk.b)(), Sk = (kk, Ck) => {
        ek(), (0, Tk.e)(kk, Ck, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: ik,
        notice: Gk,
        buy: Yk
      } = (0, wk.c)(Sk), dk = (0, Vk.usePageBillingEligible)(Ck), Kk = (0, Ak.n)(), Qk = null === Kk ? !dk : Kk.guest && !Ck.isLoggedIn();
      return {
        purchaseUnderWay: ik,
        notice: Gk,
        needsLogin: Qk,
        buyPack: function(ek, Tk) {
          (0, ck.A)("new_player_deal.buy", (0, yk.e)(ek.arm, kk, Tk.pack.packageId)), null === Kk ? Yk(function(kk) {
            return {
              sku: kk.pack.packageId,
              tier: kk.tier,
              amount: kk.pack.gems,
              bonusPercent: 0,
              package: kk.package
            }
          }(Tk), null, pk, {
            followPending: !1
          }).then((kk => {
            ! function(kk, ek, Ck) {
              const Sk = (0, ck.e)(ek);
              switch (kk.kind) {
                case "completed":
                  lk(Sk, Ck);
                  break;
                case "pending":
                case "blocked":
                  Rk.followForPage(kk.intentId, (() => {
                    Pk.premiumCurrencyWalletStore.refresh(), lk(Sk, Ck)
                  }));
                  break;
                case "unknownPackage":
                  (0, ck.G)(ek, null);
                  break;
                case "failed":
                  kk.errorKey === Xk.f.newPlayerDealUnavailable && (0, ck.G)(ek, null)
              }
            }(kk, Ck, Tk)
          })) : Qk ? Sk(Tk.pack.packageId, null) : lk((0, ck.e)(Ck), Tk) && (0, xk.s)() && (0, xk.E)({
            amount: Tk.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Tk.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40339: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Rk,
      g: () => pk,
      j: () => lk
    });
    var Xk = Ck(62),
      Sk = Ck(447),
      Tk = Ck(4762),
      wk = Ck(1579),
      ik = Ck(2007),
      Gk = Ck(1917),
      Vk = Ck(1510),
      Yk = Ck(21),
      dk = Ck(1386),
      uk = Ck(40345),
      Kk = Ck(10958),
      Qk = Ck(40350);
    const Jk = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Pk(kk, ek) {
      const Ck = 0 === kk.kills ? null : ek(1 === kk.kills && kk.finalKill ? "postMatch:potgFinalKill" : Jk[Math.min(kk.kills, Jk.length - 1)]);
      if (0 === kk.beds) return null !== Ck && void 0 !== Ck ? Ck : "";
      if (null === Ck) return 1 === kk.beds ? ek("postMatch:potgBedBreak") : ek("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      const Xk = 1 === kk.beds ? ek("postMatch:potgBedBreakJoined") : ek("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      return ek("postMatch:potgKillsAndBeds", {
        kills: Ck,
        beds: Xk
      })
    }
    var xk = Ck(40356),
      ck = Ck(1402);
    let Ak = null;
    const yk = new Set;

    function Uk() {
      const kk = lk(),
        ek = function() {
          const [kk, ek] = (0, Xk.useState)(Ak);
          return (0, Xk.useEffect)((() => {
            const kk = () => {
              ek(Ak)
            };
            return yk.add(kk), kk(), () => {
              yk.delete(kk)
            }
          }), []), kk
        }(),
        Ck = (0, xk.j)(),
        Sk = (0, uk.e)(),
        {
          isUiHidden: Tk
        } = (0, Yk.r)(["isUiHidden"]);
      return null === kk || ek === kk.key || Ck || Sk || Tk ? null : kk
    }

    function Rk() {
      const kk = Uk(),
        ek = function() {
          const {
            isTouchScreen: kk,
            menuStack: ek
          } = (0, Yk.r)(["isTouchScreen", "menuStack"]);
          return !kk && (0, dk.e)(ek) && !(0, dk.k)(ek, Sk.q.SHOP) && !(0, dk.k)(ek, Sk.q.WORLD_CODE)
        }(),
        {
          crosshairGameView: Ck
        } = (0, Yk.r)(["crosshairGameView"]);
      return null === kk || !ek || Ck ? null : (0, ck.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, ck.jsx)(pk, {
          offer: kk,
          close: () => {
            ! function(kk) {
              Ak = kk;
              for (const ek of yk) ek()
            }(kk.key)
          }
        })
      })
    }

    function lk() {
      const kk = (0, Tk.i)("matchReplay");
      return null !== kk && (0, Kk.h)(kk.key) ? null : kk
    }

    function pk(kk) {
      let {
        offer: ek,
        close: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return (0, ck.jsxs)(wk.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== ek.play && (0, ck.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, ck.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Xk("postMatch:playOfTheGame", {
              name: ek.play.name
            })
          }), (0, ck.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Pk(ek.play, Xk)
          })]
        }), (0, ck.jsxs)(ik.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var kk, Ck;
            (0, Kk.l)(ek.key, null !== (kk = null === (Ck = ek.play) || void 0 === Ck ? void 0 : Ck.playerEntityId) && void 0 !== kk ? kk : null).catch(Qk.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, ck.jsx)(Gk.c, {
            name: "play"
          }), " ", null !== ek.play ? Xk("postMatch:watch") : Xk("postMatch:watchMatch")]
        }), void 0 !== Ck && (0, ck.jsx)(ik.h, {
          className: "MatchReplayCardClose",
          onClick: Ck,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39797: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(1573),
      Tk = Ck(1510),
      wk = Ck(116),
      ik = Ck(39801),
      Gk = Ck(1414),
      Vk = Ck(2007),
      Yk = Ck(2391),
      dk = Ck(1917),
      uk = Ck(1402);

    function Kk(kk) {
      var ek;
      let {
        onRenamed: Ck,
        passEscape: Kk = !1,
        autoFocus: Qk = !1
      } = kk;
      const {
        t: Jk
      } = (0, Tk.D)(), {
        userContext: Pk
      } = (0, Gk.b)(), [xk, ck] = (0, Xk.useState)(null !== (ek = Pk.getPlayerName()) && void 0 !== ek ? ek : ""), [Ak, yk] = (0, Xk.useState)(null), [Uk, Rk] = (0, Xk.useState)(!1), lk = (0, Xk.useRef)(null), pk = (0, Xk.useRef)(Ck);
      pk.current = Ck;
      const nk = (0, Xk.useRef)(!0);

      function fk(kk) {
        kk !== xk && ((0, Sk.m)(kk) ? (kk = (0, Sk.n)(kk), yk(Jk("homePage:nameCharacters"))) : yk(null), lk.current && (lk.current.value = kk), ck(kk))
      }
      return (0, Xk.useEffect)((() => (nk.current = !0, () => {
        nk.current = !1
      })), []), (0, Xk.useEffect)((() => {
        var kk;
        ck(null !== (kk = Pk.getPlayerName()) && void 0 !== kk ? kk : "")
      }), [Pk]), (0, Xk.useEffect)((() => {
        const kk = lk.current;
        Qk && kk && (kk.focus(), kk.setSelectionRange(kk.value.length, kk.value.length))
      }), []), (0, uk.jsxs)(uk.Fragment, {
        children: [(0, uk.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, uk.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [wk.featureFlags.canChangeName && (0, uk.jsx)(Yk.c, {
              className: "EnterName",
              placeholderText: Jk("homePage:enterName"),
              maxLength: Sk.g,
              defaultValue: xk,
              onValueChange: kk => {
                fk(kk)
              },
              forcedText: Uk || !wk.featureFlags.canChangeName ? xk : null,
              blurOnEnter: !0,
              passEscape: Kk,
              domRef: lk
            }), (0, uk.jsx)(Vk.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                fk((0, Sk.f)())
              },
              children: (0, uk.jsx)(dk.c, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !wk.featureFlags.canChangeName && (0, uk.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Sk.e)(xk, !wk.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, uk.jsx)(Vk.d, {
            className: "ChooseNameButton",
            disabled: Uk || xk === Pk.getPlayerName(),
            onClick: () => {
              xk.length < Sk.i ? yk(Jk("homePage:changeNameMinLengthError", {
                length: Sk.i
              })) : xk.length > Sk.g ? yk(Jk("homePage:changeNameMaxLengthError", {
                length: Sk.g
              })) : (Rk(!0), yk(null), (0, ik.g)(Pk, xk).then((kk => {
                var ek;
                "changed" === kk.outcome && (null === (ek = pk.current) || void 0 === ek || ek.call(pk, kk.name));
                nk.current && (Rk(!1), "taken" === kk.outcome ? yk(Jk("homePage:nameTaken")) : "refused" === kk.outcome ? yk(kk.message) : "failed" === kk.outcome && yk(Jk((0, ik.d)(kk.failure))))
              })))
            },
            children: Jk("general:choose")
          })]
        }), Ak && (0, uk.jsx)("div", {
          className: "ChooseAccNameError",
          children: Ak
        })]
      })
    }
  },
  40114: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => uk
    });
    var Xk = Ck(1579),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(2043),
      ik = Ck(2036),
      Gk = Ck(2959),
      Vk = Ck(2721),
      Yk = Ck(1402);

    function dk(kk) {
      return Array.isArray(kk) ? kk.map((kk => "object" === typeof kk && "style" in kk && kk.style ? {
        ...kk,
        style: {
          ...kk.style,
          colour: void 0,
          color: void 0
        }
      } : kk)) : kk
    }

    function uk(kk) {
      var ek, Ck;
      let {
        title: Sk,
        buttonText: uk,
        onClick: Kk,
        analyticsClick: Qk,
        touchPressOn: Jk,
        compact: Pk = !1
      } = kk;
      return (0, Yk.jsxs)(Xk.e, {
        level: 2,
        className: Tk()("ShopHyperOffer", {
          Compact: Pk
        }),
        "data-pad-focusable": !0,
        ...(0, wk.getAnalyticsClickAttributes)(Qk),
        ...Jk ? (0, ik.f)(Kk, Jk) : {
          onClick: Kk
        },
        children: [(0, Yk.jsx)(Gk.d, {
          className: "ShopHyperOfferLogo"
        }), (0, Yk.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Yk.jsx)(Vk.c, {
            text: null !== (ek = dk(Sk)) && void 0 !== ek ? ek : ""
          })
        }), !Pk && void 0 !== uk && (0, Yk.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Yk.jsx)(Vk.c, {
            text: null !== (Ck = dk(uk)) && void 0 !== Ck ? Ck : ""
          })
        })]
      })
    }
  },
  39819: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      h: () => Yk
    });
    var Xk = Ck(1510),
      Sk = Ck(116),
      Tk = Ck(7918),
      wk = Ck(1414),
      ik = Ck(2007),
      Gk = Ck(1917),
      Vk = Ck(1402);

    function Yk(kk) {
      return Sk.featureFlags.useLogin && (null !== kk.loggedInInfo || kk.isLoggedIn())
    }

    function dk(kk) {
      let {
        className: ek
      } = kk;
      const {
        t: Ck
      } = (0, Xk.D)(), {
        userContext: Sk
      } = (0, wk.b)();
      return Yk(Sk) ? (0, Vk.jsxs)(ik.S, {
        onClick: () => {
          (0, Tk.c)(Sk.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Sk.type
        },
        className: ek,
        children: [(0, Vk.jsx)(Gk.c, {
          name: "right-from-bracket"
        }), Ck("auth:signOut")]
      }) : null
    }
  },
  39826: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => xk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(7791),
      wk = Ck(1510),
      ik = Ck(1917),
      Gk = Ck(2007),
      Vk = Ck(2058),
      Yk = Ck(1874),
      dk = Ck(4949),
      uk = Ck(1579),
      Kk = Ck(1402);
    const Qk = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function Jk(kk) {
      let {
        platform: ek
      } = kk;
      const Ck = "youtube" === ek;
      return (0, Kk.jsxs)("span", {
        className: Sk()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Ck
        }),
        children: [Ck && (0, Kk.jsx)(dk.b, {
          variant: "white"
        }), !Ck && (0, Kk.jsx)(ik.c, {
          name: Qk[ek].icon,
          kit: "brands"
        })]
      })
    }

    function Pk(kk) {
      let {
        platform: ek,
        link: Ck,
        editable: Xk,
        userContext: Sk,
        onLinksUpdated: dk
      } = kk;
      const {
        t: Pk
      } = (0, wk.D)(), xk = Qk[ek];
      if (!Ck && !Xk) return null;

      function ck() {
        var kk;
        if (!Sk || !dk) return;
        Yk.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: xk.name
            }
          },
          prefixText: Tk.x[ek],
          placeholderText: "playBloxd",
          initialValue: null !== (kk = null === Ck || void 0 === Ck ? void 0 : Ck.handle) && void 0 !== kk ? kk : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Ck ? "general:remove" : void 0
        }).getResult().then((async kk => {
          if ("notificationTornDown" !== kk && null !== kk) try {
            "submit" === kk.type ? await Vk.c.setSocialLink(Sk, ek, kk.value) : await Vk.c.clearSocialLink(Sk, ek), dk()
          } catch (Ck) {
            console.error("Failed to update social link", Ck), Yk.NotificationProvider.showAlertPopup({
              title: Ck.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Ck) {
        const kk = `@${Ck.handle}`;
        return (0, Kk.jsxs)(uk.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": xk.color
          },
          href: Ck.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Kk.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Kk.jsx)(Jk, {
              platform: ek
            }), (0, Kk.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Kk.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: kk
              })
            })]
          }), Xk && (0, Kk.jsx)(uk.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Gk.gb)({
              stopPropagation: !0
            }),
            onClick: kk => {
              kk.stopPropagation(), kk.preventDefault(), ck()
            },
            children: (0, Kk.jsx)(ik.c, {
              name: "pen-to-square"
            })
          }), !Xk && (0, Kk.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Kk.jsx)(ik.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Kk.jsxs)(uk.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": xk.color
        },
        ...(0, Gk.gb)(),
        onClick: () => {
          ck()
        },
        children: [(0, Kk.jsx)(Jk, {
          platform: ek
        }), (0, Kk.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Kk.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: xk.name
          }), (0, Kk.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Pk("homePage:profileSocialLinkAdd")
          })]
        }), (0, Kk.jsx)(uk.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Kk.jsx)(ik.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function xk(kk) {
      let {
        socialLinks: ek,
        editable: Ck = !1,
        userContext: Xk,
        onLinksUpdated: Sk
      } = kk;
      if (!Ck && 0 === ek.length) return null;
      const wk = new Map(ek.map((kk => [kk.platform, kk]))),
        ik = Ck ? Tk.t : ek.map((kk => kk.platform));
      return (0, Kk.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Kk.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: ik.map((kk => (0, Kk.jsx)(Pk, {
            platform: kk,
            link: wk.get(kk),
            editable: Ck,
            userContext: Xk,
            onLinksUpdated: Sk
          }, kk)))
        })
      })
    }
  },
  40207: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(1402);

    function Sk(kk) {
      let {
        title: ek
      } = kk;
      return (0, Xk.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Xk.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: ek
        })
      })
    }
  },
  39745: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      prefetchStoreOffers: () => ik
    });
    var Xk = Ck(21),
      Sk = Ck(5333),
      Tk = Ck(2507),
      wk = Ck(10847);

    function ik(kk) {
      let ek = !1;
      (0, Tk.h)((() => {
        (0, Sk.m)();
        (ek || void 0 === kk ? "landingPage" === Xk.b.get("gameState") : kk) && (0, wk.b)()
      })), ek = !0
    }
  },
  40147: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1402);

    function wk(kk) {
      let {
        owned: ek,
        total: Ck
      } = kk;
      return Ck <= 1 ? null : (0, Tk.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Ck
        }, ((kk, Ck) => (0, Tk.jsx)("span", {
          className: Sk()("TierPip", {
            Filled: Ck < ek
          })
        }, Ck)))
      })
    }
  },
  40085: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk,
      h: () => Jk,
      j: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(447),
      Tk = Ck(21),
      wk = Ck(1386),
      ik = Ck(5171),
      Gk = Ck(5180),
      Vk = Ck(26);
    let Yk = null;

    function dk() {
      Yk = null
    }

    function uk(kk) {
      const ek = kk.getOwnedCosmeticPacks(),
        Ck = (0, Gk.e)(kk.dailyDrop, ek);
      return (kk, Xk) => (0, ik.D)(kk, Xk, ek) || (0, Gk.h)(Ck, kk, Xk)
    }

    function Kk(kk, ek) {
      const Ck = {};
      for (const Xk of Object.keys(kk)) {
        const Sk = kk[Xk];
        void 0 !== Sk && ek(Xk, Sk) && (Ck[Xk] = Sk)
      }
      return Ck
    }

    function Qk(kk, ek) {
      return null === Yk || (0, wk.A)(kk) !== Sk.q.CUSTOMISATION || Yk.account !== ek ? null : Yk
    }

    function Jk(kk) {
      (0, Xk.useEffect)((() => {
        dk()
      }), []);
      const [ek] = (0, Xk.useState)((() => {
        const ek = Qk(Tk.b.get("menuStack"), kk.whamm);
        if (null === ek) return null;
        const Ck = function(kk, ek, Ck, Xk, Sk) {
          const Tk = {},
            wk = {};
          let ik = !1,
            Gk = !1;
          for (const Yk of Object.keys(kk)) {
            const Vk = kk[Yk];
            if (void 0 === Vk || Ck[Yk] !== Xk[Yk]) continue;
            const dk = Sk(Yk, Vk);
            ek[Yk] !== Vk || dk ? (Tk[Yk] = Vk, wk[Yk] = dk, ik ||= dk) : Gk = !0
          }
          if (!ik) return {};
          if (!Gk) return Tk;
          const Vk = {};
          for (const Yk of Object.keys(Tk)) wk[Yk] && (Vk[Yk] = Tk[Yk]);
          return Vk
        }(ek.triedOn, ek.lockedThen, ek.worn, kk.getPlayerCosmetics(), uk(kk));
        return {
          ...ek,
          triedOn: Ck
        }
      }));
      return ek
    }

    function Pk(kk, ek, Ck) {
      const ik = (0, Xk.useRef)({
        userContext: kk,
        state: ek,
        scrollTop: Ck
      });
      ik.current = {
        userContext: kk,
        state: ek,
        scrollTop: Ck
      }, (0, Xk.useEffect)((() => () => {
        const kk = ik.current;
        ! function(kk, ek) {
          const Ck = (0, wk.k)(kk, Sk.q.CUSTOMISATION) && (0, wk.A)(kk) !== Sk.q.CUSTOMISATION;
          Yk = Ck ? ek : null
        }(Tk.b.get("menuStack"), function(kk, ek, Ck, Xk) {
          return {
            ...ek,
            account: kk.whamm,
            scrollTop: Ck,
            worn: {
              ...kk.getPlayerCosmetics()
            },
            lockedThen: Kk(ek.triedOn, Xk)
          }
        }(kk.userContext, kk.state, kk.scrollTop(), uk(kk.userContext)))
      }), [])
    }
    Vk.k.subscribe("appManagerUpdated|menuStack", (kk => {
      ! function(kk) {
        null === Yk || (0, wk.k)(kk, Sk.q.CUSTOMISATION) || (Yk = null)
      }(kk)
    }))
  },
  40164: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      h: () => Gk,
      i: () => ik
    });
    var Xk = Ck(145);
    const Sk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Tk = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      wk = Sk;
    new Map, new Map, new Map;

    function ik(kk) {
      var ek;
      return null !== (ek = (0, Xk.e)(Tk, kk)) && void 0 !== ek ? ek : null
    }

    function Gk(kk) {
      var ek;
      return null !== (ek = (0, Xk.e)(wk, kk)) && void 0 !== ek ? ek : null
    }

    function Vk(kk, ek) {
      const Ck = kk[ek];
      return void 0 === Ck || null === ("pet" === ek ? ik(Ck) : Gk(Ck)) ? null : Ck
    }
  },
  40073: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      f: () => wk,
      g: () => Gk,
      i: () => Vk,
      k: () => ik
    });
    var Xk = Ck(116),
      Sk = Ck(2504);
    const Tk = ".bloxdreplay",
      wk = "application/octet-stream";

    function ik() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Tk}`
    }

    function Gk() {
      return !(0, Xk.isMobileApp)()
    }

    function Vk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ik();
      return (0, Sk.c)(new Blob([kk], {
        type: wk
      }), ek), ek
    }
  },
  10993: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      g: () => Tk
    });
    var Xk = Ck(10969);
    let Sk = {
      open: async () => {
        throw new Error(Xk.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Tk(kk) {
      Sk = kk
    }

    function wk() {
      return Sk
    }
  },
  10969: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      h: () => Vk,
      l: () => Yk,
      o: () => Gk
    });
    var Xk = Ck(26);
    const Sk = 1500,
      Tk = 1e3,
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
      ik = new Set(Object.values(wk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Gk(kk) {
      return kk instanceof Error && ik.has(kk.message) ? kk.message : void 0
    }

    function Vk(kk) {
      Xk.k.Xd("hideBottomMessage", kk.text)
    }

    function Yk(kk) {
      var ek;
      const Ck = null !== (ek = kk.timeoutMs) && void 0 !== ek ? ek : "Error" === kk.type ? Sk : Tk;
      Xk.k.Xd("showBottomMessage", {
        message: kk.text,
        timeoutLength: Ck,
        type: kk.type
      })
    }
  },
  40043: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      g: () => Sk
    });
    var Xk = Ck(21);

    function Sk(kk, ek) {
      return kk && !ek
    }

    function Tk() {
      return Sk(Xk.b.get("isTouchScreen"), Xk.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40152: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = (0, Ck(1954).g)((kk => kk.PadLobbyShortcuts))
  },
  40149: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => uk,
      C: () => Gk,
      G: () => Yk,
      J: () => ck,
      b: () => Tk,
      e: () => Sk,
      g: () => ik,
      i: () => dk,
      j: () => Vk,
      n: () => wk,
      p: () => Jk,
      r: () => Pk,
      t: () => Ak,
      w: () => Kk
    });
    var Xk = Ck(156);
    const Sk = "bedwarsHud:",
      Tk = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function wk(kk) {
      if ("" !== kk) return {
        "--team": (0, Xk.L)(kk),
        "--teamText": (0, Xk.P)(kk)
      }
    }

    function ik(kk) {
      return `${(0,Xk.I)(kk)} Bed`
    }

    function Gk(kk) {
      const ek = /^_?(\w+) Bed$/.exec(kk);
      return ek ? (0, Xk.B)(ek[1]) : null
    }

    function Vk(kk, ek) {
      return kk(`${Sk}team_${ek}`)
    }

    function Yk(kk, ek) {
      return [...kk.filter((kk => {
        let [Ck] = kk;
        return Ck === ek
      })), ...kk.filter((kk => {
        let [Ck] = kk;
        return Ck !== ek
      }))]
    }

    function dk(kk, ek) {
      return kk(`${Sk}phase_${ek}`)
    }

    function uk(kk) {
      switch (kk) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function Kk(kk) {
      return "slowerRespawns" === kk ? "hourglass" : "shield-halved"
    }
    const Qk = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Jk(kk, ek, Ck) {
      return Qk.has(ek) ? kk(`${Sk}upgrade_${ek}`, {
        level: (0, Xk.C)(Ck)
      }) : kk("alarm" === ek && Ck >= 2 ? `${Sk}upgrade_recallAlarm` : `${Sk}upgrade_${ek}`)
    }

    function Pk(kk) {
      return kk.chest ? null : Tk.map((ek => {
        let Ck = 0;
        for (const Sk of kk.player) {
          var Xk;
          if ((null === Sk || void 0 === Sk ? void 0 : Sk.name) === ek) Ck += null !== (Xk = Sk.amount) && void 0 !== Xk ? Xk : 1
        }
        return Ck
      })).join(",")
    }

    function xk(kk) {
      return kk.split(",").map(Number)
    }

    function ck(kk, ek) {
      const Ck = null === ek ? void 0 : xk(ek);
      return Object.fromEntries(Tk.map(((ek, Xk) => {
        var Sk;
        const Tk = kk[ek],
          wk = null !== (Sk = null === Tk || void 0 === Tk ? void 0 : Tk.amount) && void 0 !== Sk ? Sk : 0,
          ik = null === Tk || void 0 === Tk ? void 0 : Tk.inventoryAmount;
        return [ek, Ck && void 0 !== ik ? Math.max(0, wk + Ck[Xk] - ik) : wk]
      })))
    }

    function Ak(kk, ek) {
      const Ck = xk(ek);
      return Tk.every(((ek, Xk) => {
        var Sk;
        return (null === (Sk = kk[ek]) || void 0 === Sk ? void 0 : Sk.inventoryAmount) === Ck[Xk]
      }))
    }
  },
  8856: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk.k,
      c: () => Sk,
      e: () => Xk.p
    });
    var Xk = Ck(8863);
    const Sk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((ek => ({
      strict: kk,
      program: ek
    })))))
  },
  11207: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      e: () => Tk
    });
    var Xk = Ck(34);
    const Sk = "shaderPack";
    async function Tk() {
      var kk;
      let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (kk = await Xk.d.getItem(Sk, ek)) && void 0 !== kk ? kk : null
    }
  },
  39801: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ck,
      d: () => Vk,
      g: () => Jk,
      j: () => Qk
    });
    var Xk = Ck(417),
      Sk = Ck(1573),
      Tk = Ck(1522),
      wk = Ck(1420),
      ik = Ck(2495);
    const Gk = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Vk(kk) {
      return Gk[kk]
    }

    function Yk(kk) {
      return (0, ik.d)(kk) ? "outdated" : kk instanceof Xk.b ? 429 === kk.httpCode ? "busy" : "server" : "offline"
    }

    function dk(kk, ek, Ck) {
      return (0, wk.postJsonWithMetricsCookiesAndJsonResponse)(`${Tk.clientSideServerUrls.indexUrl}${ek}`, Ck, {
        retries: 3
      }, kk.getMetricsCookies()).catch((kk => (console.error("Bad response from the server when trying to change name:", ek, kk), {
        outcome: "failed",
        failure: Yk(kk)
      })))
    }

    function uk(kk) {
      return "outcome" in kk && "failed" === kk.outcome
    }

    function Kk(kk) {
      return console.error("Error when trying to get with new name from DB", kk), {
        outcome: "refused",
        message: kk
      }
    }
    async function Qk(kk) {
      const ek = await dk(kk, "/index/name/random", {});
      return uk(ek) ? ek : "err" in ek ? Kk(ek.err) : (kk.setPlayerName(ek.name), {
        outcome: "changed",
        name: ek.name
      })
    }
    async function Jk(kk, ek) {
      const Ck = await dk(kk, "/index/name/update", {
        name: ek
      });
      return uk(Ck) ? Ck : "err" in Ck ? Kk(Ck.err) : Ck.nameExists ? {
        outcome: "taken"
      } : (kk.setPlayerName(ek), {
        outcome: "changed",
        name: ek
      })
    }

    function Pk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Xk = 1 === ek ? 1 : 10 ** (ek - 1),
        Tk = String(Xk + Math.floor(Ck() * (10 ** ek - Xk)));
      return `${kk.slice(0,Sk.g-ek)}${Tk}`
    }
    const xk = [1, 2, 3, 4];
    async function ck(kk, ek) {
      const Ck = await Jk(kk, ek);
      if ("taken" !== Ck.outcome) return Ck;
      for (const Xk of xk) {
        const Ck = Pk(ek, Xk),
          Sk = await Jk(kk, Ck);
        if ("taken" !== Sk.outcome) return Sk
      }
      return {
        outcome: "taken"
      }
    }
  },
  40034: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      g: () => Tk,
      h: () => wk
    });
    var Xk = Ck(39878);
    let Sk = null;

    function Tk(kk) {
      Sk = null === kk ? null : {
        ...kk
      }
    }

    function wk(kk) {
      return null === Sk ? kk : {
        horizontal: Math.min(kk.horizontal, Sk.horizontal),
        vertical: Math.min(kk.vertical, Sk.vertical)
      }
    }

    function ik(kk) {
      const [ek, Ck] = (0, Xk.e)(kk);
      return null === Sk ? [ek, Ck] : [Math.max(kk[0], Math.min(ek, Sk.horizontal)), Math.max(kk[1], Math.min(Ck, Sk.vertical))]
    }
  },
  40029: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      g: () => Gk
    });
    var Xk = Ck(21);
    const Sk = 24,
      Tk = "farNametags",
      wk = 1e5;

    function ik() {
      var kk;
      return null === (kk = Xk.b.get("showDistantNametags")) || void 0 === kk || kk
    }

    function Gk() {
      var kk;
      return null !== (kk = function() {
        const kk = new URLSearchParams(window.location.search).get(Tk),
          ek = null === kk || "" === kk ? NaN : Number(kk);
        return Number.isFinite(ek) && ek >= 0 ? Math.min(ek, wk) : null
      }()) && void 0 !== kk ? kk : ik() ? 0 : Sk
    }
  },
  10558: (kk, ek, Ck) => {
    function Xk(kk) {
      let ek = Tk[kk];
      const Ck = kk.split(" ");
      if (Ck.splice(Ck.length - 2, 2), Ck.length > 0) {
        const kk = Ck.join(" "),
          Xk = Sk[kk];
        Xk && (ek = Xk)
      }
      return ek
    }
    Ck.d(ek, {
      b: () => Tk,
      d: () => Xk
    });
    const Sk = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      Tk = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10709: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  10777: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      h: () => wk
    });
    const Xk = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function Sk(kk) {
      let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof kk) {
        if (!Number.isFinite(kk)) return "0";
        if (Math.abs(kk) < 100) {
          const ek = kk < 0 ? "-" : "",
            Ck = Math.abs(kk);
          return Ck >= 10 ? `${ek}${Ck.toFixed(1).replace(/\.0$/,"")}` : `${ek}${Ck.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ek = BigInt(Math.floor(kk))
      } else ek = kk;
      const Sk = ek < 0n ? -ek : ek,
        Tk = ek < 0n ? "-" : "",
        wk = Sk.toString();
      if (wk.length <= Ck) return `${Tk}${wk}`;
      const ik = 3 * Math.floor((wk.length - 1) / 3);
      if (ik < 3) return `${Tk}${wk}`;
      if (ik > 3 * Xk.length) {
        const kk = wk[0],
          ek = wk.slice(1, 3).replace(/0+$/, "");
        return `${Tk}${ek?`${kk}.${ek}`:kk}e${wk.length-1}`
      }
      const {
        threshold: Gk,
        suffix: Vk
      } = Xk[Xk.length - ik / 3], Yk = Sk / Gk, dk = Number(1000n * (Sk % Gk) / Gk), uk = Number(Yk) + dk / 1e3;
      let Kk;
      return Kk = uk >= 100 ? Math.floor(uk).toString() : uk >= 10 ? uk.toFixed(1).replace(/\.0$/, "") : uk.toFixed(2).replace(/\.?0+$/, ""), `${Tk}${Kk}${Vk}`
    }
    const Tk = Xk.map((kk => {
      let {
        threshold: ek,
        suffix: Ck
      } = kk;
      return {
        threshold: Number(ek),
        suffix: Ck
      }
    })).filter((kk => {
      let {
        threshold: ek
      } = kk;
      return Number.isFinite(ek)
    }));

    function wk(kk) {
      const ek = Math.abs(kk),
        Ck = kk < 0 ? "-" : "";
      for (const {
          threshold: Xk,
          suffix: Sk
        }
        of Tk)
        if (ek >= Xk) {
          const kk = ek / Xk;
          if (kk >= 1e3) return `${Ck}${ek.toExponential(2).replace("e+","e")}`;
          let Tk;
          return Tk = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Ck}${Tk}${Sk}`
        } return `${Ck}${ek}`
    }
  },
  39878: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(900);

    function Sk(kk) {
      return [Math.max(Xk.k.maxChunkHorizAddDistance, kk[0]), Math.max(Xk.k.maxChunkVertAddDistance, kk[1])]
    }
  },
  10545: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      i: () => xk,
      k: () => Qk,
      l: () => dk,
      m: () => uk
    });
    var Xk = Ck(10553),
      Sk = Ck(10561),
      Tk = Ck(10558),
      wk = Ck(145);
    const ik = new Set(["Air", "Unloaded", "temp"]),
      Gk = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Vk = new Set(Xk.f);

    function Yk(kk) {
      var ek;
      return !ik.has(kk) && !Gk.test(kk) && (null === (ek = (0, wk.e)(Sk.e, kk)) || void 0 === ek ? void 0 : ek.name) === kk
    }

    function dk(kk) {
      return Vk.has(kk)
    }

    function uk(kk) {
      return Yk(kk) || dk(kk)
    }
    const Kk = ["SuperGem", "MemberCore"];

    function Qk(kk) {
      return Kk.includes(kk)
    }
    let Jk = null;

    function Pk() {
      return null === Jk && (Sk.c.finish(), Jk = Object.keys(Sk.e).filter(Yk).sort(((kk, ek) => Number(void 0 === Sk.e[kk].type) - Number(void 0 === Sk.e[ek].type)))), Jk
    }

    function xk(kk) {
      var ek, Ck;
      return ("GrayscaleArmour" === (null === (ek = (0, wk.e)(Sk.e, kk)) || void 0 === ek ? void 0 : ek.type) || Object.hasOwn(Tk.b, kk)) && null !== (Ck = (0, Tk.d)(kk)) && void 0 !== Ck ? Ck : null
    }
  },
  10553: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk,
      f: () => Sk
    });
    const Xk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Sk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10682: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => Tk
    });
    var Xk = Ck(10602);
    const Sk = "Air",
      Tk = new Xk.h(Sk, 0, "", (0, Xk.u)(""))
  },
  40283: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = 10
  },
  40078: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk,
      f: () => Sk,
      h: () => ik,
      k: () => Tk,
      n: () => wk
    });
    const Xk = 4194304,
      Sk = 16777216,
      Tk = 25,
      wk = 4096,
      ik = 8192
  },
  40075: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      e: () => Gk,
      h: () => Sk,
      i: () => ik,
      m: () => wk,
      o: () => Yk,
      q: () => Vk,
      t: () => dk
    });
    var Xk = Ck(40078);
    const Sk = "/v1/part",
      Tk = "/v1/finish",
      wk = "/v1/release",
      ik = "/v1/relay",
      Gk = Xk.b,
      Vk = 6e4,
      Yk = 15e3;

    function dk(kk) {
      return Math.ceil(kk / 16384 * 1e3)
    }
  },
  40269: () => {},
  8863: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => uk,
      d: () => ik,
      h: () => wk,
      k: () => Xk,
      m: () => Jk,
      o: () => dk,
      p: () => Sk,
      t: () => Tk,
      w: () => Vk,
      z: () => Yk
    });
    const Xk = 5;

    function Sk(kk) {
      return kk === Xk
    }

    function Tk(kk) {
      return [...kk.features]
    }
    const wk = 262144,
      ik = 256,
      Gk = 256;

    function Vk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
      const ek = [];
      for (const [Ck, Xk] of Object.entries(kk)) {
        if ("string" !== typeof Xk) return `${Ck} isn't text.`;
        ek.push({
          path: Ck,
          source: Xk
        })
      }
      return ek.sort(((kk, ek) => dk(kk.path, ek.path))),
        function(kk) {
          if (0 === kk.length) return "The pack has no .wgsl files.";
          if (kk.length > ik) return `The pack has more than ${ik} .wgsl files.`;
          const ek = new Set;
          for (const {
              path: Ck
            }
            of kk) {
            const kk = Kk(Ck);
            if (null !== kk) return kk;
            if (ek.has(Ck)) return `The pack has two files at ${Ck}.`;
            ek.add(Ck)
          }
          return uk(kk) > wk ? `The pack's .wgsl files are over ${wk/1024} KB in total.` : null
        }(ek) ?? ek
    }

    function Yk(kk) {
      const ek = {};
      for (const Ck of kk) ek[Ck.path] = Ck.source;
      return ek
    }

    function dk(kk, ek) {
      return kk < ek ? -1 : kk > ek ? 1 : 0
    }

    function uk(kk) {
      const ek = new TextEncoder;
      let Ck = 0;
      for (const {
          source: Xk
        }
        of kk) Ck += ek.encode(Xk).byteLength;
      return Ck
    }

    function Kk(kk) {
      if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
      if (kk.length > Gk) return `A file path is over ${Gk} characters.`;
      if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
      return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
    }
    const Qk = /^(.*)\[rot\[([1-4])$/;

    function Jk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Xk = new Map;
      ek.forEach(((kk, ek) => {
        let {
          numAnimStates: Ck,
          animStartIdx: Sk
        } = kk;
        for (let Tk = 1; Tk < Ck; Tk++) Xk.set(Sk + Tk - 1, ek)
      }));
      const Sk = Object.entries(kk),
        Tk = new Map;
      for (const [Jk, Pk] of Sk) {
        const kk = Qk.exec(Jk);
        "1" === kk?.[2] && Tk.set(kk[1], Pk + 1)
      }
      const wk = kk => {
          const ek = Qk.exec(kk);
          return ek && Tk.has(ek[1]) ? {
            root: ek[1],
            rotation: Number(ek[2]) - 1
          } : null
        },
        ik = new Set(Sk.map((kk => {
          let [ek] = kk;
          return wk(ek)?.root ?? ek
        }))),
        Gk = (kk, Ck) => {
          const Xk = kk.replace(/_?0$/, "");
          return (ek[Ck]?.numAnimStates ?? 0) > 1 && !ik.has(Xk) ? Xk : kk
        },
        Vk = new Map;
      for (const [Qk, Jk] of Sk) Vk.set(Jk, Gk(wk(Qk)?.root ?? Qk, Jk));
      const Yk = Sk.reduce(((kk, ek) => {
          let [, Ck] = ek;
          return Math.max(kk, Ck + 1)
        }), 0),
        dk = Array.from({
          length: Yk
        }, ((kk, ek) => ({
          id: ek + 1,
          rotation: 0
        }))),
        uk = new Map,
        Kk = new Map;
      for (const [Qk, Jk] of Sk) {
        const kk = wk(Qk),
          ek = Xk.get(Jk);
        if (void 0 !== ek) {
          const Ck = Vk.get(ek);
          Kk.set(Qk, {
            name: Qk,
            texture: Ck,
            kind: "frame"
          }), kk && !Kk.has(kk.root) && Kk.set(kk.root, {
            name: kk.root,
            texture: Ck,
            kind: "frame"
          });
          continue
        }
        const Ck = Vk.get(Jk),
          Sk = kk?.root ?? Qk;
        if (Ck !== Sk && Kk.set(Sk, {
            name: Sk,
            texture: Ck,
            kind: "frame"
          }), kk) {
          const ek = Tk.get(kk.root);
          dk[Jk] = {
            id: ek,
            rotation: kk.rotation
          }, uk.set(Ck, ek), Kk.set(Qk, {
            name: Qk,
            texture: Ck,
            kind: "rotation"
          })
        } else uk.set(Ck, Jk + 1)
      }
      for (const Qk of uk.keys()) Kk.delete(Qk);
      for (const [Qk, Jk] of Ck) {
        const kk = uk.get(Jk);
        void 0 === kk || uk.has(Qk) || (uk.set(Qk, kk), Kk.delete(Qk))
      }
      return {
        named: [...uk].sort(((kk, ek) => {
          let [Ck] = kk, [Xk] = ek;
          return Ck < Xk ? -1 : Ck > Xk ? 1 : 0
        })).map((kk => {
          let [ek, Ck] = kk;
          return {
            name: ek,
            id: Ck
          }
        })),
        aliases: [...Kk.values()],
        layers: dk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);